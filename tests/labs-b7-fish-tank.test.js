'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-fish-tank'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-fish-tank.js');
  return e.KL;
}

const DO_ON = { 20: 9.1, 25: 8.3, 30: 7.6, 35: 7.0 };
const DO_OFF = { 20: 6.6, 25: 5.8, 30: 5.1, 35: 4.5 };

test('b7-fish-tank: đủ 8 tổ hợp khớp bảng USGS/giả sử, cột O2 tỉ lệ và cá chỉ ngoi thở khi < 5 mg/L', () => {
  const lab = env().labs.get('b7-fish-tank');
  const baseSvg = lab.base.draw();
  assert.ok(!baseSvg.includes('data-o2-bar='), 'base.draw must not spoil O2 bar outcome');
  assert.ok(baseSvg.includes('data-gasp="0"'));

  const temps = lab.model.controls.find((c) => c.id === 'temp').values;
  const pumps = lab.model.controls.find((c) => c.id === 'pump').values;
  assert.deepEqual(temps, [20, 25, 30, 35]);
  assert.deepEqual(pumps, ['on', 'off']);

  const seen = new Set();
  const gaspingStates = [];
  for (const temp of temps) {
    for (const pump of pumps) {
      const svg = lab.model.draw({ temp, pump });
      seen.add(svg);
      const expDO = pump === 'on' ? DO_ON[temp] : DO_OFF[temp];
      const mBar = svg.match(/data-o2-bar="1" data-o2="([\d.]+)" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/);
      const mThresh = svg.match(/data-threshold="5" x1="[\d.]+" y1="([\d.]+)"/);
      assert.ok(mBar && mThresh, `missing O2 bar or threshold for ${temp}/${pump}`);
      assert.ok(Math.abs(+mBar[1] - expDO) < 0.01);
      assert.ok(Math.abs(+mBar[3] - expDO * 10) < 0.2);
      const barTopY = +mBar[2];
      const threshY = +mThresh[1];
      if (expDO > 5) {
        assert.ok(barTopY < threshY, `bar top (${barTopY}) must be above 5 mg/L line (${threshY}) for ${expDO}`);
      } else {
        assert.ok(barTopY > threshY, `bar top (${barTopY}) must be below 5 mg/L line (${threshY}) for ${expDO}`);
      }
      if (svg.includes('data-gasp="1"')) gaspingStates.push(`${temp}/${pump}`);
    }
  }
  assert.equal(seen.size, 8);
  assert.deepEqual(gaspingStates, ['35/off']);
});

test('b7-fish-tank: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('b7-fish-tank');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  assert.ok(Math.abs((9.1 - 7.0) - 2.1) < 1e-9);
  assert.ok(byId['xp-ft-drop'].options[byId['xp-ft-drop'].correct].text.vi.includes('2,1 mg/L'));
  assert.ok(byId['xp-ft-night'].options[byId['xp-ft-night'].correct].text.vi.includes('5 mg/L'));
  assert.ok(byId['xp-ft-chart'].options[byId['xp-ft-chart'].correct].text.vi.includes('35 °C'));
});
