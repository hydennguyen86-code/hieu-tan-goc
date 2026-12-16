'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p8-current-effects';
const WIDGET = 'p8-current-effects/device-lab';

test('p8-current-effects: model tác dụng chính và phân biệt có ích', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;

  assert.deepEqual(Array.from(m.EFFECTS), ['thermal', 'light', 'chemical', 'physiological']);
  assert.equal(m.devices().length, 4);
  assert.equal(m.mainEffect('kettle'), 'thermal');
  assert.equal(m.mainEffect('led'), 'light');
  assert.equal(m.mainEffect('plating'), 'chemical');
  assert.equal(m.mainEffect('defib'), 'physiological');
  assert.equal(m.isUseful('kettle', 'thermal'), true);
  assert.equal(m.isUseful('led', 'light'), true);
  assert.equal(m.isUseful('led', 'thermal'), false);
  assert.equal(m.isUseful('plating', 'chemical'), true);

  const done = m.tasksDone({ tested: { kettle: true, led: true, plating: true, defib: true } });
  assert.deepEqual(Object.keys(done).sort(), ['t-chemical', 't-light', 't-physio', 't-thermal']);
});

test('p8-current-effects: có cảnh báo an toàn điện, summary.links và câu connect có hình', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true, 'Phải có callout cảnh báo an toàn điện trong bước why');

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'p8-circuits'));
  const connects = L.steps.practice.questions.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
});
