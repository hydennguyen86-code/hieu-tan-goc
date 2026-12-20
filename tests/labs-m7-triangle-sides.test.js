'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-triangle-sides'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-triangle-sides.js');
  return e.KL;
}

function sideLen(svg, name) {
  const re = new RegExp('<line data-side="' + name + '" x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)"');
  const m = svg.match(re);
  assert.ok(m, `missing side ${name}`);
  return Math.hypot(+m[3] - +m[1], +m[4] - +m[2]);
}

test('m7-triangle-sides: trạng thái (triangle/flat/gap) và độ dài 3 cạnh (< 0.5 px) đúng cho cả 16 tổ hợp', () => {
  const lab = env().labs.get('m7-triangle-sides');
  const a = 3, SCALE = 32;
  const cVals = lab.model.controls.find((x) => x.id === 'c').values;
  const bVals = lab.model.controls.find((x) => x.id === 'b').values;
  assert.deepEqual(cVals, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(bVals, [4, 5]);

  for (const b of bVals) {
    for (const c of cVals) {
      const svg = lab.model.draw({ b, c });
      const diff = Math.abs(a - b), sum = a + b;
      const expState = (c > diff && c < sum) ? 'triangle' : ((c === diff || c === sum) ? 'flat' : 'gap');
      assert.ok(svg.includes(`data-state="${expState}"`), `b=${b}, c=${c} expected ${expState}`);

      assert.ok(Math.abs(sideLen(svg, 'a') - a * SCALE) < 0.5, `side a length for b=${b}, c=${c}`);
      assert.ok(Math.abs(sideLen(svg, 'b') - b * SCALE) < 0.5, `side b length for b=${b}, c=${c}`);
      assert.ok(Math.abs(sideLen(svg, 'c') - c * SCALE) < 0.5, `side c length for b=${b}, c=${c}`);
    }
  }
});

test('m7-triangle-sides: đáp án 3 câu tự giải tính lại độc lập và không dùng định lí Pythagore', () => {
  const lab = env().labs.get('m7-triangle-sides');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));
  const okTri = (x, y, z) => x + y > z && x + z > y && y + z > x;

  // 1. 5, 6, 10 valid; 5, 6, 11 flat; 4, 5, 10 and 3, 4, 9 fail
  assert.equal(okTri(5, 6, 10), true);
  assert.equal(okTri(5, 6, 11), false);
  assert.equal(okTri(4, 5, 10), false);
  assert.equal(okTri(3, 4, 9), false);
  assert.ok(byId['xp-ti-valid'].options[byId['xp-ti-valid'].correct].text.vi.includes('5 cm, 6 cm và 10 cm'));

  // 2. Sides 4 and 9: 5 < c < 13 -> 8 works, 5/13/15 fail
  assert.equal(okTri(4, 9, 8), true);
  assert.equal(okTri(4, 9, 5), false);
  assert.equal(okTri(4, 9, 13), false);
  assert.equal(okTri(4, 9, 15), false);
  assert.ok(byId['xp-ti-range'].options[byId['xp-ti-range'].correct].text.vi.includes('8 cm'));

  // 3. Counterexample: distinct, all < 10, fails triangle inequality
  assert.equal(okTri(2, 3, 8), false);
  assert.ok([2, 3, 8].every((n) => n < 10));
  assert.equal(okTri(4, 5, 7), true);
  assert.equal(okTri(5, 6, 8), true);
  assert.ok(byId['xp-ti-counter'].options[byId['xp-ti-counter'].correct].text.vi.includes('2 cm, 3 cm và 8 cm'));

  // No Pythagoras mentioned anywhere
  const dump = JSON.stringify(lab).toLowerCase();
  assert.ok(!dump.includes('pythagor'));
});
