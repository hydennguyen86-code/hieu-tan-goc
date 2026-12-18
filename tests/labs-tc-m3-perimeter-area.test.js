/* Con thử làm thầy cô · m3-perimeter-area: squares drawn = area, the counterexample and special case recomputed on their own,
 * and the answers of the new questions worked out again. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function lab() {
  const e = load({ lessons: ['m3-perimeter-area'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js'); e.run('js/labs/tc-m3-perimeter-area.js');
  return e.KL.labs.get('tc-m3-perimeter-area');
}
const cellsOf = (svg, name) => {
  const g = svg.split('data-garden="' + name + '"')[1].split('</g>')[0];
  return (g.match(/data-cell="1"/g) || []).length;
};

test('every garden A from 4–8 m by 1–4 m: squares drawn = length × width, garden B always 16', () => {
  const L = lab();
  for (const d of [4, 5, 6, 7, 8]) for (const r of [1, 2, 3, 4]) {
    const svg = L.model.draw({ d, r });
    assert.equal(cellsOf(svg, 'A'), d * r, d + '×' + r);
    assert.equal(cellsOf(svg, 'B'), 16);
    assert.ok(svg.includes('>' + d + ' m<') && svg.includes('>' + r + ' m<'), 'sizes written ' + d + '×' + r);
  }
});

test('counterexample to "always larger" = larger fence and NOT more squares than 4 m × 4 m (fewer OR equal); all 20 pairs recomputed here', () => {
  const L = lab();
  const found = [], both = [];
  for (const d of [4, 5, 6, 7, 8]) for (const r of [1, 2, 3, 4]) {
    // independent rule, written differently from the lab: the claim "P_A > P_B ⇒ S_A > S_B" fails exactly when P_A > P_B and not S_A > S_B
    const P = 2 * d + 2 * r, S = d * r, claimFails = P > 16 && !(S > 16);
    assert.equal(L.model.counter({ d, r }), claimFails, 'counter ' + d + '×' + r);
    assert.equal(L.model.special({ d, r }), P > 16 && S > 16, 'special ' + d + '×' + r);
    assert.ok(!(L.model.counter({ d, r }) && L.model.special({ d, r })), 'never both ' + d + '×' + r);
    if (claimFails) found.push(d + '×' + r);
    if (P > 16 && S > 16) both.push(d + '×' + r);
  }
  assert.deepEqual(found, ['7×2', '8×1', '8×2']);
  // Codex 18/12: 8 × 2 (20 m, 16 m² = 16 m²) already refutes "always larger"; so does 8 × 1; 5 × 4 (18 m, 20 m²) does not
  assert.ok(L.model.counter({ d: 8, r: 2 }) && L.model.counter({ d: 8, r: 1 }) && !L.model.counter({ d: 5, r: 4 }));
  assert.ok(L.model.counter(L.model.example), 'the "show me" example is a counterexample');
  // what the child reads says "not larger", not only "smaller", wherever it states the rule
  assert.match(L.predict.options[L.predict.answer].vi, /không lớn hơn/);
  assert.match(L.predict.options[L.predict.answer].en, /no larger/);
  assert.ok(L.explain.lines.some((x) => /8 m × 2 m/.test(x.vi) && /8 m × 2 m/.test(x.en)), 'the equal case is explained in both languages');
  assert.deepEqual(both, ['5×4', '6×3', '6×4', '7×3', '7×4', '8×3', '8×4']);
  // "only when one side stays 4 m" would be false: 6 × 3 beats 4 × 4 on both with no side in common
  assert.ok(L.model.special({ d: 6, r: 3 }));
  assert.ok(!/chỉ khi|only when/i.test(L.explain.limit.vi + ' ' + L.explain.limit.en), 'no false "only when" in the limit');
});

test('new questions: the explanation that holds, and bed 2 (5 × 3 = 15 m²) beats bed 1 (7 × 2 = 14 m²)', () => {
  const L = lab();
  const [explain, squares, beds] = L.transfer;
  // squares: side = perimeter : 4, so a larger perimeter always means a larger area
  for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (4 * a > 4 * b) assert.ok(a * a > b * b);
  assert.equal(squares.correct, 0);
  assert.equal(explain.correct, 0);
  assert.ok(5 * 3 > 7 * 2 && 2 * (7 + 2) > 2 * (5 + 3), 'bed 1 has the longer fence, bed 2 the larger area');
  assert.match(beds.options[beds.correct].text.vi, /Luống 2/);
  assert.match(beds.options[beds.correct].text.vi, /15 m²/);
  // the proof of the first question is the model's own counterexample
  assert.ok(L.model.counter({ d: 8, r: 1 }) && /8 m × 1 m/.test(explain.proof.vi));
});
