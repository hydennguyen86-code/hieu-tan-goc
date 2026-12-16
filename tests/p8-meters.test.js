'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p8-meters';
const WIDGET = 'p8-meters/meter-lab';

test('p8-meters: model góc kim đồng hồ, đổi mA/mV và kiểm tra cách mắc', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;

  assert.equal(m.reading(1, 0.1, 0.48), 0.5);
  assert.equal(m.reading(6, 0.5, 3), 3);
  assert.equal(m.needleAngle(1, 0), -150);
  assert.equal(m.needleAngle(1, 0.5), -90);
  assert.equal(m.needleAngle(1, 1), -30);
  assert.equal(m.toMilli(0.25), 250);
  assert.equal(m.toMilli(1.5), 1500);

  assert.equal(m.placeOk('ammeter', 'series'), true);
  assert.equal(m.placeOk('ammeter', 'parallel'), false);
  assert.equal(m.placeOk('voltmeter', 'parallel'), true);
  assert.equal(m.placeOk('voltmeter', 'series'), false);

  const done = m.tasksDone({
    testedAmmeterSeries: true,
    testedVoltmeterParallel: true,
    testedVoltage6: true,
    testedWrong: true
  });
  assert.deepEqual(Object.keys(done).sort(), ['t-ammeter-series', 't-voltage-6', 't-voltmeter-parallel', 't-wrong-place']);
});

test('p8-meters: có cảnh báo an toàn điện < 40 V, summary.links và câu connect có hình', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true, 'Phải có callout cảnh báo an toàn điện < 40 V / 220 V trong bước why');

  const linkIds = L.steps.summary.links.map((x) => x.lesson);
  assert.ok(linkIds.includes('p8-circuits'));
  assert.ok(linkIds.includes('p8-current-effects'));

  const connects = L.steps.practice.questions.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
});
