'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-congruent-triangles'], now: '2026-12-19T10:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-congruent-enough.js');
  return e.KL;
}
function parseTri(svg, id) {
  const m = svg.match(new RegExp(`data-tri="${id}" data-scale="([\\d.]+)" points="([^"]+)"`));
  assert.ok(m, `missing data-tri="${id}"`);
  const scale = Number(m[1]);
  const pts = m[2].trim().split(/\s+/).map(p => p.split(',').map(Number));
  assert.equal(pts.length, 3);
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) / scale;
  const sides = [dist(pts[0], pts[1]), dist(pts[1], pts[2]), dist(pts[0], pts[2])]; // AB, BC, AC
  const ang = (v, u, w) => {
    const ux = u[0] - v[0], uy = u[1] - v[1], wx = w[0] - v[0], wy = w[1] - v[1];
    const cos = (ux * wx + uy * wy) / (Math.hypot(ux, uy) * Math.hypot(wx, wy));
    return Math.acos(Math.max(-1, Math.min(1, cos))) * 180 / Math.PI;
  };
  const angles = [ang(pts[0], pts[1], pts[2]), ang(pts[1], pts[0], pts[2]), ang(pts[2], pts[0], pts[1])]; // A, B, C
  return { scale, sides, angles };
}
const lab = env().labs.get('m7-congruent-enough');

test('m7-congruent-enough: 5 combos, exact geometry from SVG coordinates, AAA ratio 2, SSA BC = 5.34 & 11.98, Grade 7 rules', () => {
  const vals = Array.from(lab.model.controls[0].values);
  assert.deepEqual(vals, ['sss', 'sas', 'asa', 'aaa', 'ssa']);

  for (const known of vals) {
    const svg = lab.model.draw({ known });
    const t1 = parseTri(svg, 1);
    const t2 = parseTri(svg, 2);
    assert.equal(t1.scale, t2.scale, `scale mismatch in ${known}`);

    const roVi = Array.from(lab.model.readout({ known })).map(x => x.vi).join(' ');
    if (known === 'sss') {
      assert.ok(roVi.includes('Đủ'));
      for (const t of [t1, t2]) {
        const s = [...t.sides].sort((a, b) => a - b);
        assert.ok(Math.abs(s[0] - 3) <= 0.05 && Math.abs(s[1] - 4) <= 0.05 && Math.abs(s[2] - 5) <= 0.05);
      }
    } else if (known === 'sas') {
      assert.ok(roVi.includes('Đủ'));
      for (const t of [t1, t2]) {
        assert.ok(Math.abs(t.sides[0] - 4) <= 0.05); // AB
        assert.ok(Math.abs(t.sides[1] - 5) <= 0.05); // BC
        assert.ok(Math.abs(t.angles[1] - 60) <= 0.5); // angle B
      }
    } else if (known === 'asa') {
      assert.ok(roVi.includes('Đủ'));
      for (const t of [t1, t2]) {
        assert.ok(Math.abs(t.sides[1] - 5) <= 0.05); // BC
        assert.ok(Math.abs(t.angles[1] - 40) <= 0.5); // angle B
        assert.ok(Math.abs(t.angles[2] - 60) <= 0.5); // angle C
      }
    } else if (known === 'aaa') {
      assert.ok(roVi.includes('Chưa đủ'));
      // Both 30-60-90; side ratio = 2
      for (const t of [t1, t2]) {
        const a = [...t.angles].sort((x, y) => x - y);
        assert.ok(Math.abs(a[0] - 30) <= 0.5 && Math.abs(a[1] - 60) <= 0.5 && Math.abs(a[2] - 90) <= 0.5);
      }
      assert.ok(Math.abs(t1.sides[0] - 4) <= 0.05); // hypotenuse AB = 4
      assert.ok(Math.abs(t2.sides[0] - 8) <= 0.05); // hypotenuse AB = 8
      assert.ok(Math.abs((t2.sides[0] / t1.sides[0]) - 2) <= 0.02);
    } else if (known === 'ssa') {
      assert.ok(roVi.includes('Chưa đủ'));
      assert.ok(roVi.includes('5,34') && roVi.includes('11,98'));
      for (const t of [t1, t2]) {
        assert.ok(Math.abs(t.sides[0] - 10) <= 0.05); // AB = 10
        assert.ok(Math.abs(t.sides[2] - 6) <= 0.05);  // AC = 6
        assert.ok(Math.abs(t.angles[1] - 30) <= 0.5); // angle B = 30
      }
      assert.ok(Math.abs(t1.sides[1] - 5.34) <= 0.05, `BC1=${t1.sides[1]}`);
      assert.ok(Math.abs(t2.sides[1] - 11.98) <= 0.05, `BC2=${t2.sides[1]}`);
    }

    // Grade 7 font-size >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);
  }
});

test('m7-congruent-enough: 3 transfer questions, independent math, clear direction of implication', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ce-calc', 'xp-ce-error', 'xp-ce-more']);
  assert.equal(lab.predict.answer, 0);

  // Independent angle-sum check
  assert.equal(180 - 40 - 60, 80);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '80°');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('khác cỡ'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('cặp cạnh tương ứng bằng nhau'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.done.vi].join(' ');
  assert.ok(ruleBlob.includes('chiều ngược lại sai'));
});
