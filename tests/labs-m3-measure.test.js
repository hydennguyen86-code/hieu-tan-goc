'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-measure'], now: '2026-12-18T08:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-measure.js');
  return e.KL;
}

test('m3-measure: mực nước tỉ lệ đúng, 10 vạch chia và vũng tràn chỉ xuất hiện khi n * cup > 1000', () => {
  const lab = env().labs.get('m3-measure');
  const cups = lab.model.controls.find((c) => c.id === 'cup').values;
  const ns = lab.model.controls.find((c) => c.id === 'n').values;
  assert.deepEqual(cups, [100, 200, 250]);
  assert.deepEqual(ns, [1, 2, 3, 4, 5, 6]);
  const BOTTLE_H = 160;

  for (const cup of cups) {
    for (const n of ns) {
      const svg = lab.model.draw({ cup, n });
      const total = cup * n;
      const ticks = (svg.match(/data-tick="/g) || []).length;
      assert.equal(ticks, 10, `expected 10 ticks for cup=${cup}, n=${n}`);

      const wm = svg.match(/<rect data-water="bottle"[^>]*\sheight="([\d.]+)"/);
      assert.ok(wm, 'missing water rect');
      const expH = (Math.min(total, 1000) / 1000) * BOTTLE_H;
      assert.ok(Math.abs(+wm[1] - expH) < 0.2, `water height ${wm[1]} vs ${expH}`);

      const om = svg.match(/data-overflow="(\d+)"/);
      if (total > 1000) {
        assert.ok(om, `expected overflow puddle for ${total}`);
        assert.equal(+om[1], total - 1000);
      } else {
        assert.equal(om, null, `unexpected overflow puddle for ${total}`);
      }
    }
  }
});

test('m3-measure: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-measure');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 2 l = 2000 ml -> 2000 / 200 = 10 cups
  assert.equal(2000 / 200, 10);
  assert.ok(byId['xp-ms-fill2l'].options[byId['xp-ms-fill2l'].correct].text.vi.includes('10 cốc'));

  // 2. 3 * 400 ml = 1200 ml (not 1200 l)
  assert.equal(3 * 400, 1200);
  assert.ok(byId['xp-ms-error'].options[byId['xp-ms-error'].correct].text.vi.includes('1 200 ml'));

  // 3. 1000 - 350 = 650 ml
  assert.equal(1000 - 350, 650);
  assert.ok(byId['xp-ms-topup'].options[byId['xp-ms-topup'].correct].text.vi.includes('650 ml'));
});
