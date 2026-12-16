'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p8-thermal-energy';
const WIDGET = 'p8-thermal-energy/heat-lab';

test('p8-thermal-energy: model tốc độ chuyển động nhiệt, năng lượng nhiệt và độ tăng nhiệt độ', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;

  assert.ok(m.speedAt(80) > m.speedAt(25), 'Nước nóng hơn phải có tốc độ phân tử lớn hơn');
  assert.equal(m.heat(1, 21), 1260);
  assert.equal(m.heat(3, 21), 3780);
  assert.equal(m.tempRise(1260, 100), 3);
  assert.equal(m.tempRise(1260, 200), 1.5);

  const done = m.tasksDone({ heatedOnce: true, heatedMax: true, comparedDoubleMass: true });
  assert.deepEqual(Object.keys(done).sort(), ['t-heat', 't-hot', 't-mass']);
});

test('p8-thermal-energy: số phân tử cốc lạnh = cốc nóng, có cảnh báo an toàn, summary.links và connect SVG', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const hasWarn = L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning');
  assert.equal(hasWarn, true, 'Phải có callout cảnh báo an toàn nước nóng / dây đốt trong bước why');

  const motionSvg = L.steps.why.blocks[0].items[0].svg;
  const coldCount = (motionSvg.match(/class="mol-cold"/g) || []).length;
  const hotCount = (motionSvg.match(/class="mol-hot"/g) || []).length;
  assert.equal(coldCount, 6);
  assert.equal(hotCount, 6, 'Số phân tử cốc lạnh và cốc nóng phải bằng nhau');

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c7-molecules'));
  const connects = L.steps.practice.questions.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 1);
  assert.ok(connects[0].figure && connects[0].figure.svg.includes('<svg'));
});
