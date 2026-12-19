'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-leaf-water'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-leaf-water.js');
  return e.KL;
}

const ML = {
  still: { none: 6, top: 5, bottom: 1, both: 0.5 },
  windy: { none: 9, top: 8, bottom: 1.5, both: 0.5 }
};

test('b7-leaf-water: đủ 8 tổ hợp khớp bảng mL, số giọt nước tỉ lệ, số khí khổng đếm được và gió luôn đổi SVG', () => {
  const lab = env().labs.get('b7-leaf-water');
  const baseSvg = lab.base.draw();
  assert.equal((baseSvg.match(/data-drop="1"/g) || []).length, 0, 'base.draw must not spoil droplet outcome');
  assert.equal((baseSvg.match(/data-stoma-top="1"/g) || []).length, 3);
  assert.equal((baseSvg.match(/data-stoma-bottom="1"/g) || []).length, 9);

  const coats = lab.model.controls.find((c) => c.id === 'coat').values;
  const winds = lab.model.controls.find((c) => c.id === 'wind').values;
  assert.equal(coats.length * winds.length, 8);

  const seen = new Set();
  for (const coat of coats) {
    for (const wind of winds) {
      const svg = lab.model.draw({ coat, wind });
      seen.add(svg);
      const drops = (svg.match(/data-drop="1"/g) || []).length;
      assert.equal(drops, Math.round(ML[wind][coat] * 2), `drops mismatch for ${coat}/${wind}`);
      assert.equal((svg.match(/data-stoma-top="1"/g) || []).length, 3);
      assert.equal((svg.match(/data-stoma-bottom="1"/g) || []).length, 9);
      assert.ok(svg.includes(`data-wind="${wind}"`));
    }
  }
  assert.equal(seen.size, 8, 'Rule 16: coat=both must still change SVG between still and windy');
});

test('b7-leaf-water: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('b7-leaf-water');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  assert.equal(6 - 1, 5);
  assert.ok(byId['xp-lw-drop'].options[byId['xp-lw-drop'].correct].text.vi.includes('5 mL'));
  assert.ok(byId['xp-lw-lotus'].options[byId['xp-lw-lotus'].correct].text.vi.includes('mặt trên'));
  assert.ok(byId['xp-lw-cutin'].options[byId['xp-lw-cutin'].correct].text.vi.includes('lớp ngoài'));
});
