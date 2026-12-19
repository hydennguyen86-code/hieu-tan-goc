'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-midpoint'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-midpoint.js');
  return e.KL;
}

test('m3-midpoint: 16 tổ hợp có vị trí M đúng, |AM - MB| < 0.5 px và không che vạch thước', () => {
  const lab = env().labs.get('m3-midpoint');
  const baseSvg = lab.base.draw();
  assert.ok(!baseSvg.includes('data-pt="M"'), 'base.draw must not show M');

  const starts = lab.model.controls.find((c) => c.id === 'start').values;
  const lens = lab.model.controls.find((c) => c.id === 'len').values;
  assert.deepEqual(starts, [0, 2, 3, 6]);
  assert.deepEqual(lens, [4, 6, 8, 10]);

  const seen = new Set();
  for (const start of starts) {
    for (const len of lens) {
      const b = start + len;
      assert.ok(b <= 16, `B exceeds 16 for ${start}+${len}`);
      const svg = lab.model.draw({ start, len });
      seen.add(svg);

      const mA = svg.match(/<circle data-pt="A" cx="([\d.]+)" cy="([\d.]+)"/);
      const mM = svg.match(/<circle data-pt="M" cx="([\d.]+)" cy="([\d.]+)"/);
      const mB = svg.match(/<circle data-pt="B" cx="([\d.]+)" cy="([\d.]+)"/);
      assert.ok(mA && mM && mB, `missing points for ${start}/${len}`);

      const ax = +mA[1], mx = +mM[1], bx = +mB[1];
      const am = mx - ax;
      const mb = bx - mx;
      assert.ok(Math.abs(am - mb) < 0.5, `|AM - MB| >= 0.5 for ${start}/${len}`);
      assert.ok(Math.abs(mx - (24 + (start + len / 2) * 22)) < 0.5);

      // Segment y (94) is strictly above ruler top (122), so no ruler tick is covered
      assert.ok(+mM[2] < 122);
      assert.equal((svg.match(/data-tick="/g) || []).length, 17);
    }
  }
  assert.equal(seen.size, 16);
});

test('m3-midpoint: đáp án 3 câu tự giải tính lại độc lập và câu 3 chưa vẽ M', () => {
  const lab = env().labs.get('m3-midpoint');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  assert.equal(4 + (14 - 4) / 2, 9);
  assert.ok(byId['xp-mp-shift'].options[byId['xp-mp-shift'].correct].text.vi.includes('Vạch 9'));

  assert.equal(9 + (9 - 5), 13);
  assert.ok(byId['xp-mp-end'].options[byId['xp-mp-end'].correct].text.vi.includes('Vạch 13'));

  assert.equal(6 + (12 - 6) / 2, 9);
  assert.ok(byId['xp-mp-ruler'].options[byId['xp-mp-ruler'].correct].text.vi.includes('Vạch 9'));
  assert.ok(!byId['xp-mp-ruler'].draw().includes('data-pt="M"'));
});
