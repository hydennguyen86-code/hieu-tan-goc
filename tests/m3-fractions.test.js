/* [Sonnet-B] Pure model of the m3-fractions slice-lab widget. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m3-mul-div', 'm3-fractions'] });
const m = KL.widgets['m3-fractions/slice-lab'].model;
const sum = (a) => a.reduce((x, y) => x + y, 0);

test('every cut covers the whole cake exactly once', () => {
  m.PARTS.forEach((n) => ['equal', 'uneven'].forEach((k) => {
    const s = m.sizes(n, k);
    assert.equal(s.length, n);
    assert.ok(Math.abs(sum(s) - 1) < 1e-9, n + ' ' + k);
    assert.ok(s.every((z) => z > 0));
  }));
});

test('equal cuts: all pieces 1/n, and the piece may be named "one n-th"', () => {
  m.PARTS.forEach((n) => {
    const s = m.sizes(n, 'equal');
    assert.ok(s.every((z) => Math.abs(z - 1 / n) < 1e-9));
    assert.equal(m.unitName(s), n);
    assert.ok(m.WORDS[n] && m.WORDS[n].vi && m.WORDS[n].en);
  });
});

test('uneven cuts are never equal, so they get no name', () => {
  m.PARTS.forEach((n) => { const s = m.sizes(n, 'uneven'); assert.equal(m.allEqual(s), false); assert.equal(m.unitName(s), null); });
});

test('more pieces means smaller pieces (same whole)', () => {
  const ps = m.PARTS;
  for (let i = 0; i < ps.length; i++) for (let j = 0; j < ps.length; j++) {
    const r = m.bigger(ps[i], ps[j]);
    if (ps[i] === ps[j]) assert.equal(r, 'same');
    else assert.equal(r, ps[i] < ps[j] ? 'a' : 'b');
  }
  assert.equal(m.bigger(4, 2), 'b');   // 1/4 is smaller than 1/2 although 4 > 2
});

test('1/n of a group is total : n, only when the groups can be equal', () => {
  m.GROUP_TOTALS.forEach((t) => m.GROUP_PARTS.forEach((n) => {
    const g = m.groupShare(t, n);
    if (t % n === 0) { assert.equal(g, t / n); assert.equal(g * n, t); } else assert.equal(g, null);
  }));
  assert.equal(m.groupShare(12, 3), 4);
  assert.equal(m.groupShare(8, 3), null);
  // agrees with the division of the previous lesson
  const d = load({ lessons: ['m3-mul-div'] }).KL.widgets['m3-mul-div/share-lab'].model.divide;
  assert.equal(m.groupShare(12, 4), d(12, 4).q);
});

/* Ideas from IM K–12 Math grade 3 unit 5 (own words and pictures, 2026-12): the numbers in the words must match what is DRAWN.
 * Every marble and orange is one <circle>; the bars are <rect> pieces, the shaded piece is filled #f59e0b. */
test('new IM-idea items: ids exist, one right answer, pictures draw exactly what the words count', () => {
  const s = load({ lessons: ['m3-mul-div', 'm3-fractions'] }).KL.lessons['m3-fractions'].steps;
  const circles = (svg) => (svg.match(/<circle/g) || []).length;
  const rects = (svg) => [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*fill="([^"]+)"/g)]
    .map((m) => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4], fill: m[5] }));
  const checks = s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  const all = checks.concat(s.practice.questions, s.apply.questions);
  const byId = (id) => all.find((q) => q.id === id);
  const right = (q) => q.options.filter((o) => o.correct);

  // 1. same quarter, two shapes: a why figure right after the "any shape" picture
  const fi = s.why.blocks.findIndex((b) => b.id === 'm3-frac-same-quarter');
  assert.ok(fi > 0, 'm3-frac-same-quarter figure exists');
  assert.equal(s.why.blocks[fi + 1].kind, 'model', 'placed before the closing model callout');
  assert.ok(s.why.blocks.length <= 14);
  const paper = rects(s.why.blocks[fi].svg).filter((r) => r.w < 400);
  const strips = paper.filter((r) => r.x < 200), squares = paper.filter((r) => r.x > 200);
  assert.equal(strips.length, 4); assert.equal(squares.length, 4);
  const area = (rs) => rs.reduce((a, r) => a + r.w * r.h, 0);
  assert.equal(area(strips), 112 * 112, 'left paper 112 × 112'); assert.equal(area(squares), 112 * 112, 'right paper is the same size');
  const shaded = (rs) => rs.filter((r) => r.fill === '#f59e0b');
  assert.equal(shaded(strips).length, 1); assert.equal(shaded(squares).length, 1);
  assert.equal(area(shaded(strips)), area(strips) / 4, '1 strip is 1/4');
  assert.equal(area(shaded(squares)), area(squares) / 4, '1 small square is 1/4, the same amount');

  // 2. 1/2 of a small cake against 1/4 of a cake 3 times as long
  const w = byId('m3-frac-whatif-whole');
  assert.ok(w && w.kind === 'what-if'); assert.equal(right(w).length, 1);
  assert.equal(right(w)[0].text.vi, '1/4 bánh to nhiều hơn');
  const ai = s.apply.questions.findIndex((q) => q.id === 'a-size');
  assert.equal(s.apply.questions[ai + 1].id, 'm3-frac-whatif-whole', 'placed right after a-size');
  const bars = rects(w.figure.svg).filter((r) => r.w < 400);
  const row = (y) => bars.filter((r) => r.y === y);
  const len = (rs) => Math.round(rs.reduce((a, r) => a + r.w, 0));
  const small = row(30), big = row(114);
  assert.equal(small.length, 2); assert.equal(big.length, 4);
  assert.equal(len(small), 112); assert.equal(len(big), 336);
  assert.equal(len(big) / len(small), 3, 'big cake is exactly 3 times as long');
  assert.equal(len(shaded(small)), 56); assert.equal(len(shaded(big)), 84);
  assert.ok(len(shaded(big)) > len(shaded(small)), '1/4 of the big cake is more than 1/2 of the small one');

  // 3. 1/4 of 12 marbles: 4 bags of 3
  const m = byId('m3-frac-apply-12marbles');
  assert.ok(m); assert.equal(right(m).length, 1);
  assert.equal(circles(m.figure.svg), 12, '12 marbles drawn'); assert.equal(circles(m.figure.svg), 4 * 3, '4 bags of 3');
  assert.equal((m.figure.svg.match(/fill="#f59e0b"/g) || []).length, 3, 'the orange bag holds 3');
  assert.equal(12 / 4, 3); assert.equal(right(m)[0].text.vi, (12 / 4) + ' viên bi');

  // 4. 1/5 of 15 oranges: 5 plates of 3
  const o = byId('m3-frac-apply-15oranges-fifth');
  assert.ok(o); assert.equal(right(o).length, 1);
  assert.equal(circles(o.figure.svg), 15, '15 oranges drawn'); assert.equal(circles(o.figure.svg), 5 * 3, '5 plates of 3');
  assert.equal(15 / 5, 3); assert.equal(right(o)[0].text.vi, (15 / 5) + ' quả cam');

  // the old checked items keep their ids and answers
  assert.equal(right(byId('a-size'))[0].text.vi, 'Mai, vì nửa bánh to thì to hơn');
  assert.equal(byId('p-number').answer, 5);
});
