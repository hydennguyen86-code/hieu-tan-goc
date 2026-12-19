/* Con thử làm thầy cô · m7-triangle-sides: every drawn segment measured in px (= cm * 34),
 * counterexamples (including all equality / flat cases) and special cases recomputed independently,
 * and transfer answers verified. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function lab() {
  const e = load({ lessons: ['m7-triangle-sides'], now: '2026-12-18T12:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js'); e.run('js/labs/tc-m7-triangle-sides.js');
  return e.KL.labs.get('tc-m7-triangle-sides');
}

function segLen(svg, side) {
  const m = svg.match(new RegExp('data-side="' + side + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"'));
  assert.ok(m, 'side ' + side + ' drawn');
  return Math.hypot(+m[3] - +m[1], +m[4] - +m[2]);
}

test('every (a, b) in {2..5} × {3..5} with c = 8: drawn segment lengths match scale 34 px/cm and state matches', () => {
  const L = lab();
  for (const a of [2, 3, 4, 5]) for (const b of [3, 4, 5]) {
    const svg = L.model.draw({ a, b });
    assert.ok(Math.abs(segLen(svg, 'a') - a * 34) < 0.5, 'side a for ' + a + ',' + b);
    assert.ok(Math.abs(segLen(svg, 'b') - b * 34) < 0.5, 'side b for ' + a + ',' + b);
    assert.ok(Math.abs(segLen(svg, 'c') - 8 * 34) < 0.5, 'side c for ' + a + ',' + b);
    const expected = a + b > 8 ? 'triangle' : (a + b === 8 ? 'flat' : 'gap');
    assert.ok(svg.includes('data-state="' + expected + '"'), expected + ' for ' + a + ',' + b);
  }
});

test('counterexamples include both gap (a + b < 8) and flat equality (a + b = 8); special = triangle (a + b > 8)', () => {
  const L = lab();
  const gaps = [], flats = [], tris = [];
  for (const a of [2, 3, 4, 5]) for (const b of [3, 4, 5]) {
    const maxS = Math.max(a, b, 8), sumOther = a + b + 8 - maxS;
    const formsTri = sumOther > maxS;
    assert.equal(L.model.counter({ a, b }), !formsTri, 'counter ' + a + ',' + b);
    assert.equal(L.model.special({ a, b }), formsTri, 'special ' + a + ',' + b);
    if (a + b < 8) gaps.push(a + '+' + b);
    else if (a + b === 8) flats.push(a + '+' + b);
    else tris.push(a + '+' + b);
  }
  assert.deepEqual(gaps, ['2+3', '2+4', '2+5', '3+3', '3+4', '4+3']);
  assert.deepEqual(flats, ['3+5', '4+4', '5+3']);
  assert.deepEqual(tris, ['4+5', '5+4', '5+5']);
  for (const [a, b] of [[3, 5], [4, 4], [5, 3]]) {
    assert.equal(L.model.counter({ a, b }), true, 'equality ' + a + '+' + b + '=8 must be counterexample');
    assert.equal(L.model.special({ a, b }), false, 'equality ' + a + '+' + b + '=8 is not special');
  }
});

test('transfer questions: necessary-and-sufficient condition a + b > c, and Lan (5, 8, 11) vs Hung (5, 8, 13)', () => {
  const L = lab();
  const [explain, cond, wood] = L.transfer;
  assert.equal(explain.correct, 0);
  assert.equal(cond.correct, 0);
  assert.ok(5 + 8 > 11 && !(5 + 8 > 13), 'Lan forms a triangle, Hung lies collinearly');
  assert.match(wood.options[wood.correct].text.vi, /Chỉ Lan/);
});
