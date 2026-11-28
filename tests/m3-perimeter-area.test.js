/* [Sonnet-B] Pure model of the m3-perimeter-area rect-lab widget. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-mul-div', 'm3-perimeter-area'] });
const m = KL.widgets['m3-perimeter-area/rect-lab'].model;

test('perimeter and area for every size 1..10', () => {
  for (let w = 1; w <= 10; w++) for (let h = 1; h <= 10; h++) {
    assert.equal(m.perimeter(w, h), 2 * w + 2 * h);
    assert.equal(m.perimeter(w, h), m.borderEdges(w, h));
    assert.equal(m.area(w, h), w * h);
    assert.equal(m.cells(w, h).length, m.area(w, h), 'counting the squares gives the area');
    assert.equal(m.perimeter(w, h), m.perimeter(h, w));
    assert.equal(m.area(w, h), m.area(h, w));
  }
});

test('a square is a rectangle: perimeter 4s and area s x s', () => {
  for (let s = 1; s <= 10; s++) { assert.ok(m.isSquare(s, s)); assert.equal(m.perimeter(s, s), 4 * s); assert.equal(m.area(s, s), s * s); }
  assert.equal(m.isSquare(4, 3), false);
});

test('the 12 cm rope: same perimeter, different areas, the square is biggest', () => {
  const shapes = m.sameBorder(12);
  assert.equal(JSON.stringify(shapes.map((s) => [s.w, s.h, s.area])), JSON.stringify([[1, 5, 5], [2, 4, 8], [3, 3, 9]]));
  shapes.forEach((s) => assert.equal(m.perimeter(s.w, s.h), 12));
  assert.equal(new Set(shapes.map((s) => s.area)).size, shapes.length);
  assert.equal(JSON.stringify(m.ropeWidths()), '[1,2,3,4,5]');
  // for every even perimeter the squarest shape has the largest area
  for (let P = 4; P <= 20; P += 2) {
    const sh = m.sameBorder(P), best = sh.reduce((a, b) => (b.area > a.area ? b : a));
    assert.ok(Math.abs(best.w - best.h) <= 1, 'P=' + P);
  }
});

test('the reverse misconception: a bigger perimeter does not always mean a bigger area', () => {
  assert.ok(m.perimeter(1, 7) > m.perimeter(3, 3));
  assert.ok(m.area(1, 7) < m.area(3, 3));
});

test('same area, different perimeter', () => {
  const s = m.sameArea(12);
  assert.ok(s.length >= 2);
  s.forEach((x) => assert.equal(m.area(x.w, x.h), 12));
  assert.ok(new Set(s.map((x) => x.perimeter)).size > 1);
});

test('lesson worked numbers', () => {
  assert.equal(m.perimeter(4, 3), 14); assert.equal(m.area(4, 3), 12);
  assert.equal(m.perimeter(5, 2), 14); assert.equal(m.perimeter(7, 3), 20); assert.equal(m.perimeter(20, 10), 60);
  assert.equal(m.area(6, 2), 12); assert.equal(m.area(3, 2) * 2, m.area(6, 2));
});
