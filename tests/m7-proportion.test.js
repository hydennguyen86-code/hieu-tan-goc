/* Model, answer cross-checks and picture counts for the m7-proportion lesson (Toán 7: tỉ lệ thức, dãy tỉ số bằng nhau).
 * Expected values are worked out here from the maths, not copied from the lesson; pictures are rendered and their shapes counted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-proportion';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets['m7-proportion/ratio-lab'].model;
const L = KL.lessons[ID];
const S = L.steps;
const plain = (x) => JSON.parse(JSON.stringify(x));
const P = (id) => S.practice.questions.find((q) => q.id === id);
const A = (id) => S.apply.questions.find((q) => q.id === id);
const C = (id) => S.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chain = (prefix) => S.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const correct = (q) => q.options.filter((o) => o.correct);
const count = (svg, re) => (svg.match(re) || []).length;
const num = (s) => parseFloat(String(s).match(/\d[\d.,]*/)[0].replace(',', '.'));
const fr = (n, d) => ({ n, d });

/* tiny SVG readers */
const attrs = (s) => { const o = {}; s.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { o[k] = v; return ''; }); return o; };
const rects = (svg) => [...svg.matchAll(/<rect ([^>]*)\/>/g)].map((x) => attrs(x[1]));
const spoons = (svg) => [...svg.matchAll(/<ellipse cx="([\d.]+)" cy="[\d.]+" rx="10" ry="13"/g)].map((x) => Number(x[1]));
const cups = (svg) => [...svg.matchAll(/<path d="M([\d.]+),[\d.]+ L[^"]*" fill="#f0f9ff"/g)].map((x) => Number(x[1]) + 14);
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((x) => x[1]);
const between = (xs, lo, hi) => xs.filter((x) => x >= lo && x < hi).length;

/* ============================================================ model */
test('isProportion: equal cross products, false when b or d is 0', () => {
  assert.equal(m.isProportion(2, 3, 4, 6), true);
  assert.equal(m.isProportion(10, 15, 4, 6), true);
  assert.equal(m.isProportion(2, 6, 3, 4), false);       // 2/6 vs 3/4
  assert.equal(m.isProportion(3, 2, 4, 6), false);
  assert.equal(m.isProportion(0, 5, 0, 3), true);        // 0 = 0
  assert.equal(m.isProportion(2, 0, 4, 6), false);       // b = 0
  assert.equal(m.isProportion(2, 3, 4, 0), false);       // d = 0
  assert.equal(m.isProportion(0, 0, 0, 0), false);
  assert.equal(m.isProportion(1.5, 3, 1, 2), false);     // whole numbers only
});

test('isProportion agrees with comparing the reduced fractions (exhaustive 0..8)', () => {
  for (let a = 0; a <= 8; a++) for (let b = 0; b <= 8; b++) for (let c = 0; c <= 8; c++) for (let d = 0; d <= 8; d++) {
    const exp = b !== 0 && d !== 0 && a * d === b * c && Math.abs(a / b - c / d) < 1e-12;
    assert.equal(m.isProportion(a, b, c, d), exp, [a, b, c, d].join());
  }
});

test('cross: a·d and b·c', () => {
  assert.deepEqual(plain(m.cross(2, 3, 4, 6)), { ad: 12, bc: 12 });
  assert.deepEqual(plain(m.cross(2, 6, 3, 4)), { ad: 8, bc: 18 });
  assert.deepEqual(plain(m.cross(3, 2, 4, 6)), { ad: 18, bc: 8 });
  assert.deepEqual(plain(m.cross(3, 4, 15, 20)), { ad: 60, bc: 60 });
  assert.deepEqual(plain(m.cross(0, 5, 7, 0)), { ad: 0, bc: 35 });
});

test('frac / fracStr: reduced, positive denominator, null for d = 0', () => {
  assert.deepEqual(plain(m.frac(6, 4)), fr(3, 2));
  assert.deepEqual(plain(m.frac(-6, -4)), fr(3, 2));
  assert.deepEqual(plain(m.frac(6, -4)), fr(-3, 2));
  assert.deepEqual(plain(m.frac(0, 7)), fr(0, 1));
  assert.equal(m.frac(1, 0), null);
  assert.equal(m.frac(1.5, 2), null);
  assert.equal(m.fracStr(m.frac(24, 8)), '3');
  assert.equal(m.fracStr(m.frac(100, 7)), '100/7');
  assert.equal(m.fracStr(null), '');
});

test('solveX: all four positions, reduced {n,d}', () => {
  // pos 1: x/p = q/r     x/4 = 6/8 -> 3
  assert.deepEqual(plain(m.solveX(1, 4, 6, 8)), fr(3, 1));
  // pos 2: p/x = q/r     6/x = 9/12 -> 8
  assert.deepEqual(plain(m.solveX(2, 6, 9, 12)), fr(8, 1));
  // pos 3: p/q = x/r     2/3 = x/6 -> 4
  assert.deepEqual(plain(m.solveX(3, 2, 3, 6)), fr(4, 1));
  // pos 4: p/q = r/x     2/3 = 20/x -> 30
  assert.deepEqual(plain(m.solveX(4, 2, 3, 20)), fr(30, 1));
  // non-whole answers come back as exact fractions
  assert.deepEqual(plain(m.solveX(1, 3, 2, 4)), fr(3, 2));      // x/3 = 2/4
  assert.deepEqual(plain(m.solveX(2, 5, 3, 7)), fr(35, 3));     // 5/x = 3/7
  assert.deepEqual(plain(m.solveX(3, 2, 6, 5)), fr(5, 3));      // 2/6 = x/5
  assert.deepEqual(plain(m.solveX(4, 4, 6, 10)), fr(15, 1));    // 4/6 = 10/x
  // invalid position / input
  assert.equal(m.solveX(0, 1, 2, 3), null);
  assert.equal(m.solveX(5, 1, 2, 3), null);
  assert.equal(m.solveX(1, 1.5, 2, 3), null);
  assert.equal(m.solveX(1, 1, 2, 0), null);   // x/1 = 2/0
});

test('solveX: the answer, put back into the proportion, gives equal cross products (all positions, many inputs)', () => {
  for (let p = 1; p <= 9; p++) for (let q = 1; q <= 9; q++) for (let r = 1; r <= 9; r++) {
    const slot = (pos, v) => [[v, p, q, r], [p, v, q, r], [p, q, v, r], [p, q, r, v]][pos - 1];   // [a,b,c,d] with x at pos
    for (let pos = 1; pos <= 4; pos++) {
      const x = m.solveX(pos, p, q, r);
      assert.ok(x, [pos, p, q, r].join());
      const [a, b, c, d] = slot(pos, 0);
      // cross products with x = n/d, multiplied through by x.d, stay integers
      const k = x.d, xs = x.n, A_ = [a, b, c, d].map((v, i) => (i === pos - 1 ? xs : v * k));
      // scale: a/b = c/d is unchanged if every known term is multiplied by k and x replaced by x*k
      assert.equal(A_[0] * A_[3], A_[1] * A_[2], [pos, p, q, r].join());
      assert.equal(m.fracStr(x) === String(x.n) ? x.d === 1 : x.d > 1, true);
    }
  }
});

test('solveX: zero edge cases for x in the numerator are fine, zero denominators give null', () => {
  assert.deepEqual(plain(m.solveX(1, 4, 0, 8)), fr(0, 1));     // x/4 = 0/8
  assert.deepEqual(plain(m.solveX(3, 0, 5, 7)), fr(0, 1));     // 0/5 = x/7
  assert.equal(m.solveX(2, 6, 0, 12), null);                   // 6/x = 0/12 has no solution
  assert.equal(m.solveX(3, 2, 0, 6), null);                    // 2/0 = x/6
  assert.equal(m.solveX(4, 0, 3, 6), null);                    // 0/3 = 6/x has no solution
});

test('solveX: a known number that sits in a denominator must not be 0', () => {
  assert.equal(m.solveX(1, 0, 3, 5), null);
  assert.equal(m.solveX(2, 6, 3, 0), null);
  assert.equal(m.solveX(3, 2, 3, 0), null);
  assert.equal(m.solveX(4, 2, 3, 0), null);
});

test('fromProduct: the four proportions in textbook order, each one is a proportion', () => {
  assert.deepEqual(plain(m.fromProduct(2, 3, 4, 6)), [[2, 3, 4, 6], [2, 4, 3, 6], [6, 3, 4, 2], [6, 4, 3, 2]]);
  assert.deepEqual(plain(m.fromProduct(3, 4, 15, 20)), [[3, 4, 15, 20], [3, 15, 4, 20], [20, 4, 15, 3], [20, 15, 4, 3]]);
  m.fromProduct(2, 3, 4, 6).forEach((p) => assert.equal(m.isProportion(p[0], p[1], p[2], p[3]), true, p.join()));
  assert.equal(m.fromProduct(2, 6, 3, 4), null);            // 8 != 18
  assert.equal(m.fromProduct(0, 3, 0, 6), null);            // zeros not allowed
  assert.equal(m.fromProduct(2, 3, 4, 0), null);
  assert.equal(m.fromProduct(1.5, 2, 3, 4), null);
});

test('split: whole parts or null', () => {
  assert.deepEqual(plain(m.split(120, [3, 5])), { sum: 8, unit: 15, parts: [45, 75] });
  assert.deepEqual(plain(m.split(54, [2, 3, 4])), { sum: 9, unit: 6, parts: [12, 18, 24] });
  assert.deepEqual(plain(m.split(96, [3, 5])), { sum: 8, unit: 12, parts: [36, 60] });
  assert.deepEqual(plain(m.split(150, [4, 5, 6])), { sum: 15, unit: 10, parts: [40, 50, 60] });
  assert.deepEqual(plain(m.split(72, [2, 3, 4])), { sum: 9, unit: 8, parts: [16, 24, 32] });
  assert.equal(m.split(100, [3, 4]), null);                 // 100 / 7
  assert.equal(m.split(100, [2, 3, 4]), null);              // 100 / 9
  assert.deepEqual(plain(m.split(0, [1, 2])), { sum: 3, unit: 0, parts: [0, 0] });
  assert.equal(m.split(-12, [1, 2]), null);
  assert.equal(m.split(12, [1]), null);                     // needs 2+ numbers
  assert.equal(m.split(12, [0, 3]), null);                  // ratio numbers must be positive
  assert.equal(m.split(12.5, [1, 4]), null);
  assert.equal(m.split(12, 'x'), null);
});

test('split: parts add up to the total and keep the ratio (every widget total and ratio)', () => {
  let divisible = 0;
  m.TOTALS.forEach((t) => {
    for (let a = m.RATIO_MIN; a <= m.RATIO_MAX; a++) for (let b = m.RATIO_MIN; b <= m.RATIO_MAX; b++) for (const ratios of [[a, b], [a, b, 3]]) {
      const res = m.split(t, ratios), sum = ratios.reduce((s, r) => s + r, 0);
      assert.equal(res === null, t % sum !== 0, t + ' in ' + ratios.join(':'));
      if (!res) continue;
      divisible++;
      assert.equal(res.sum, sum);
      assert.equal(res.parts.reduce((s, r) => s + r, 0), t);
      res.parts.forEach((p, i) => assert.equal(p, ratios[i] * res.unit));
      for (let i = 1; i < ratios.length; i++) assert.equal(res.parts[i] * ratios[0], res.parts[0] * ratios[i]);   // x/r1 = y/r2
    }
  });
  assert.ok(divisible > 100);
});

test('unitExact: one part as an exact fraction, also when split is null', () => {
  assert.deepEqual(plain(m.unitExact(120, [3, 5])), fr(15, 1));
  assert.deepEqual(plain(m.unitExact(100, [3, 4])), fr(100, 7));
  assert.deepEqual(plain(m.unitExact(100, [2, 3, 4])), fr(100, 9));
  assert.deepEqual(plain(m.unitExact(24, [1, 5])), fr(4, 1));
  assert.deepEqual(plain(m.unitExact(40, [3, 7])), fr(4, 1));
  assert.deepEqual(plain(m.unitExact(0, [1, 2])), fr(0, 1));
  assert.equal(m.fracStr(m.unitExact(100, [3, 4])), '100/7');
});

test('equalRatioSum: sums, flags allEqual and holds', () => {
  const r = plain(m.equalRatioSum([[2, 3], [4, 6]]));
  assert.deepEqual(r, { num: 6, den: 9, value: fr(2, 3), allEqual: true, holds: true });
  const r2 = plain(m.equalRatioSum([[1, 2], [3, 6]]));        // (1+3)/(2+6) = 1/2
  assert.deepEqual(r2, { num: 4, den: 8, value: fr(1, 2), allEqual: true, holds: true });
  // three ratios
  const r3 = plain(m.equalRatioSum([[1, 2], [2, 4], [3, 6]]));
  assert.deepEqual(r3, { num: 6, den: 12, value: fr(1, 2), allEqual: true, holds: true });
  const r4 = plain(m.equalRatioSum([[4, 6], [10, 15], [2, 3]]));
  assert.deepEqual(r4, { num: 16, den: 24, value: fr(2, 3), allEqual: true, holds: true });
  // not equal ratios: the rule does not apply
  const bad = plain(m.equalRatioSum([[1, 2], [1, 3]]));
  assert.equal(bad.allEqual, false); assert.equal(bad.holds, false);
  assert.deepEqual(bad.value, fr(2, 5));
  // zero denominators
  const z = plain(m.equalRatioSum([[1, 0], [2, 0]]));
  assert.equal(z.allEqual, false); assert.equal(z.holds, false); assert.equal(z.value, null);
  // bad input
  assert.equal(m.equalRatioSum([[1, 2]]), null);
  assert.equal(m.equalRatioSum('no'), null);
});

test('equalRatioSum: property holds for random equal ratios; difference rule and the "add the fractions" myth', () => {
  for (let k1 = 1; k1 <= 6; k1++) for (let k2 = 1; k2 <= 6; k2++) for (const [a, b] of [[2, 3], [1, 5], [7, 4]]) {
    const r = m.equalRatioSum([[a * k1, b * k1], [a * k2, b * k2]]);
    assert.equal(r.allEqual, true); assert.equal(r.holds, true);
    assert.deepEqual(plain(r.value), plain(m.frac(a, b)));
    if (k1 !== k2) assert.deepEqual(plain(m.equalRatioDiff([a * k1, b * k1], [a * k2, b * k2])), plain(m.frac(a, b)));
  }
  assert.deepEqual(plain(m.equalRatioDiff([4, 6], [2, 3])), fr(2, 3));     // (4-2)/(6-3)
  assert.equal(m.equalRatioDiff([2, 3], [4, 3]), null);                     // b = d
  assert.deepEqual(plain(m.addFractions([2, 3], [4, 6])), fr(4, 3));        // 2/3 + 4/6
  assert.deepEqual(plain(m.addFractions([1, 2], [3, 6])), fr(1, 1));
  // the myth is really false: (a+c)/(b+d) != a/b + c/d
  assert.notDeepEqual(plain(m.equalRatioSum([[2, 3], [4, 6]]).value), plain(m.addFractions([2, 3], [4, 6])));
});

/* ============================================================ the facts in the lesson text */
test('facts: 2/3 = 4/6, 2·6 = 3·4 = 12, two wrong rearrangements', () => {
  assert.ok(m.isProportion(2, 3, 4, 6));
  assert.deepEqual(plain(m.frac(4, 6)), plain(m.frac(2, 3)));
  const c = m.cross(2, 3, 4, 6); assert.equal(c.ad, 12); assert.equal(c.bc, 12);
  assert.equal(m.cross(2, 3, 4, 6).ad, 2 * 6); assert.equal(m.cross(2, 3, 4, 6).bc, 3 * 4);
  assert.equal(m.fromProduct(2, 3, 4, 6).length, 4);
  assert.equal(m.isProportion(2, 6, 3, 4), false);
  assert.deepEqual(plain(m.cross(2, 6, 3, 4)), { ad: 8, bc: 18 });
  assert.equal(m.isProportion(3, 2, 4, 6), false);
  assert.deepEqual(plain(m.cross(3, 2, 4, 6)), { ad: 18, bc: 8 });
});

test('facts: 3·20 = 4·15 = 60 and its four proportions (review card "four")', () => {
  assert.ok(3 * 20 === 60 && 4 * 15 === 60);
  const four = m.fromProduct(3, 4, 15, 20).map((p) => p[0] + '/' + p[1] + ' = ' + p[2] + '/' + p[3]);
  assert.deepEqual(plain(four), ['3/4 = 15/20', '3/15 = 4/20', '20/4 = 15/3', '20/15 = 4/3']);
  const card = S.review.cards.find((c) => c.id === 'four');
  four.forEach((s) => { assert.ok(card.back.vi.includes(s), s); assert.ok(card.back.en.includes(s), s); });
});

test('facts: x/4 = 6/8 -> 3 (not 2 by subtracting), 6/x = 9/12 -> 8', () => {
  assert.deepEqual(plain(m.solveX(1, 4, 6, 8)), fr(3, 1));
  assert.ok(m.isProportion(3, 4, 6, 8));
  assert.equal(m.isProportion(2, 4, 6, 8), false);                 // the subtraction myth: x = 4 - 2
  assert.deepEqual(plain(m.frac(2, 4)), fr(1, 2)); assert.deepEqual(plain(m.frac(6, 8)), fr(3, 4));
  assert.deepEqual(plain(m.solveX(2, 6, 9, 12)), fr(8, 1));
  assert.ok(m.isProportion(6, 8, 9, 12));
  assert.deepEqual(plain(m.frac(6, 8)), fr(3, 4)); assert.deepEqual(plain(m.frac(9, 12)), fr(3, 4));
});

test('facts: equal-ratio sums and the "add the fractions" myth', () => {
  const r = m.equalRatioSum([[2, 3], [4, 6]]);
  assert.deepEqual([r.num, r.den], [6, 9]);                         // 6 spoons, 9 cups
  assert.deepEqual(plain(r.value), fr(2, 3));
  assert.deepEqual(plain(m.equalRatioDiff([4, 6], [2, 3])), fr(2, 3));
  assert.deepEqual(plain(m.addFractions([2, 3], [4, 6])), fr(4, 3));
  assert.deepEqual(plain(m.equalRatioSum([[1, 2], [3, 6]]).value), fr(1, 2));
  assert.deepEqual(plain(m.addFractions([1, 2], [3, 6])), fr(1, 1)); // Ha's wrong answer
});

test('facts: sharing 120 in 3:5, 54 in 2:3:4, 96 in 3:5, 150 in 4:5:6', () => {
  assert.deepEqual(plain(m.split(120, [3, 5])).parts, [45, 75]);
  assert.equal(m.split(120, [3, 5]).unit, 15);
  assert.deepEqual(plain(m.split(54, [2, 3, 4])), { sum: 9, unit: 6, parts: [12, 18, 24] });
  assert.deepEqual(plain(m.split(96, [3, 5])).parts, [36, 60]);
  assert.deepEqual(plain(m.split(150, [4, 5, 6])), { sum: 15, unit: 10, parts: [40, 50, 60] });
  // the lesson sentence "4 + 5 + 6 = 15 parts, 10 each" and "54 : 9 = 6"
  assert.equal(4 + 5 + 6, 15); assert.equal(150 / 15, 10); assert.equal(54 / 9, 6);
});

test('facts: flag 20 cm -> 30 cm, lemonade 15 cups -> 10 spoons, photo 4x6 widened to 10 -> 15, 3/5 = 6/10', () => {
  assert.deepEqual(plain(m.solveX(4, 2, 3, 20)), fr(30, 1));        // 2/3 = 20/x
  assert.deepEqual(plain(m.solveX(1, 15, 2, 3)), fr(10, 1));        // x/15 = 2/3
  assert.deepEqual(plain(m.solveX(4, 4, 6, 10)), fr(15, 1));        // 4/6 = 10/x
  assert.ok(m.isProportion(3, 5, 6, 10));
  assert.deepEqual(plain(m.cross(3, 5, 6, 10)), { ad: 30, bc: 30 });
  assert.equal(10 / 4, 2.5);                                        // "the width grew only 2.5 times"
  // 1 spoon : 2 cups, jug three times bigger: 3 spoons : 6 cups (mission)
  assert.ok(m.isProportion(1, 2, 3, 6));
});

/* ============================================================ answers agree with the model */
test('hook: the two jugs have equal ratios; the marked answer is "just as sweet" and the others are not', () => {
  assert.ok(m.isProportion(2, 3, 4, 6));
  const h = S.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 2);
  assert.match(h.options[h.answer].text.en, /just as sweet/i);
  assert.match(h.options[h.answer].text.vi, /như nhau/);
  assert.match(h.reveal.vi, /2 : 3 = 4 : 6/); assert.match(h.reveal.en, /2 : 3 = 4 : 6/);
});

test('check c-ratio: 10:15 and 4:6 form a proportion (index 0), the "no" options are wrong', () => {
  const q = C('c-ratio');
  assert.ok(m.isProportion(10, 15, 4, 6));
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /^Yes/); assert.match(correct(q)[0].text.vi, /^Có/);
  q.options.filter((o) => !o.correct).forEach((o) => { assert.match(o.text.en, /^No/); assert.match(o.text.vi, /^Không/); });
  assert.ok(15 - 10 !== 6 - 4);                                      // "the gaps differ" is true, but irrelevant: subtraction is the wrong tool
  assert.deepEqual(plain(m.frac(10, 15)), fr(2, 3));
});

test('check c-share: 54 in 2:3:4, the friend with 4 parts gets 24; distractors differ from 24 and match their explanation', () => {
  const q = C('c-share');
  const res = m.split(54, [2, 3, 4]);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.en), res.parts[2]);
  assert.equal(num(correct(q)[0].text.vi), res.parts[2]);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), res.parts[2]));
  const vals = q.options.map((o) => num(o.text.en));
  assert.deepEqual(plain(vals).sort((a, b) => a - b), [4, 13.5, 18, 24]);
  assert.equal(54 / 4, 13.5); assert.equal(54 / 3, 18);
});

test('practice p-cross: only 3·10 = 5·6 is a cross product of 3/5 = 6/10', () => {
  const q = P('p-cross');
  assert.ok(m.isProportion(3, 5, 6, 10));
  const parse = (t) => t.match(/(\d+) · (\d+) = (\d+) · (\d+)/).slice(1).map(Number);
  const good = q.options.filter((o) => { const [w, x, y, z] = parse(o.text.en); return w * x === y * z; });
  assert.equal(good.length, 1);
  assert.equal(correct(q).length, 1);
  assert.equal(correct(q)[0], good[0]);
  const c = m.cross(3, 5, 6, 10);
  assert.deepEqual(parse(correct(q)[0].text.en), [3, 10, 5, 6]);       // a·d = b·c
  assert.equal(c.ad, c.bc);
  assert.deepEqual(q.options.map((o) => o.text.vi), q.options.map((o) => o.text.en));
});

test('practice p-error: x/4 = 6/8 is 3, Minh\'s 2 is wrong, the marked option is the division/cross rule', () => {
  const q = P('p-error');
  const x = m.solveX(1, 4, 6, 8);
  assert.deepEqual(plain(x), fr(3, 1));
  assert.equal(m.isProportion(2, 4, 6, 8), false);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /4 · 6 ÷ 8/);
  assert.equal(4 * 6 / 8, x.n);
  assert.equal(2 / 4, 0.5); assert.equal(6 / 8, 0.75);                 // the feedback decimals
  assert.ok(6 / 4 > 1 && 6 / 8 < 1);
});

test('practice p-sum: (1+3)/(2+6) = 1/2, Ha\'s 1 and 4/12 are wrong', () => {
  const q = P('p-sum');
  const r = m.equalRatioSum([[1, 2], [3, 6]]);
  assert.deepEqual(plain(r.value), fr(1, 2));
  assert.equal(correct(q).length, 1);
  assert.match(correct(q)[0].text.en, /4\/8 = 1\/2/);
  assert.equal(r.num + '/' + r.den, '4/8');
  const ha = m.addFractions([1, 2], [3, 6]);
  assert.deepEqual(plain(ha), fr(1, 1));
  assert.notDeepEqual(plain(r.value), plain(ha));
  assert.deepEqual(plain(m.frac(4, 12)), fr(1, 3));
  assert.notDeepEqual(plain(m.frac(4, 12)), plain(r.value));
  assert.equal(2 + 6, 8);
});

test('practice p-whatif: swapping 2 and 6 in 2/3 = 4/6 gives 6/3 = 4/2, still a proportion', () => {
  const q = P('p-whatif');
  assert.ok(m.isProportion(6, 3, 4, 2));
  assert.equal(6 / 3, 2); assert.equal(4 / 2, 2);
  assert.ok(m.isProportion(6, 4, 3, 2));                               // swapping both pairs, third option's claim
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /Still a proportion/);
  assert.deepEqual(plain(m.cross(6, 3, 4, 2)), { ad: 12, bc: 12 });
});

test('practice p-four: each item sits in the right bucket; the "yes" items are exactly fromProduct(2,3,4,6)', () => {
  const q = P('p-four');
  const parse = (t) => t.match(/(\d+)\/(\d+) = (\d+)\/(\d+)/).slice(1).map(Number);
  q.items.forEach((it) => {
    const [a, b, c, d] = parse(it.text.en);
    assert.equal(it.bucket, m.isProportion(a, b, c, d) ? 'yes' : 'no', it.text.en);
    assert.deepEqual(it.text.vi, it.text.en);
  });
  const yes = q.items.filter((i) => i.bucket === 'yes').map((i) => parse(i.text.en));
  assert.deepEqual(plain(yes), plain(m.fromProduct(2, 3, 4, 6)));
  const no = q.items.filter((i) => i.bucket === 'no').map((i) => parse(i.text.en));
  assert.deepEqual(plain(no), [[2, 6, 3, 4], [3, 2, 4, 6]]);
  assert.deepEqual(plain(m.cross(2, 6, 3, 4)), { ad: 8, bc: 18 });
  assert.equal(q.items.length, 6);
  assert.deepEqual(plain(q.buckets.map((b) => b.id)), ['yes', 'no']);
});

test('practice p-x: 6/x = 9/12 -> 8; the common errors are other wrong pairings and none equals 8', () => {
  const q = P('p-x');
  const x = m.solveX(2, 6, 9, 12);
  assert.deepEqual(plain(x), fr(8, 1));
  assert.equal(q.answer, x.n);
  assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)).sort((a, b) => a - b), [4.5, 9, 18]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(6 * 9 / 12, 4.5); assert.equal(9 * 12 / 6, 18);
  assert.equal(6 + (12 - 9), 9);                                      // the subtraction error
  assert.ok(m.isProportion(6, q.answer, 9, 12));
});

test('practice p-split: 96 in 3:5, the smaller share is 36; common errors are not 36', () => {
  const q = P('p-split');
  const res = m.split(96, [3, 5]);
  assert.equal(q.answer, Math.min(...res.parts));
  assert.equal(q.answer, 36);
  const vals = q.commonErrors.map((e) => e.value).sort((a, b) => a - b);
  assert.deepEqual(plain(vals), [3, 12, 32, 48, 60]);
  assert.ok(!vals.includes(q.answer));
  assert.equal(res.unit, 12); assert.equal(96 / 3, 32); assert.equal(96 / 2, 48); assert.equal(Math.max(...res.parts), 60);
  assert.equal(P('p-split').explain.vi.includes('36'), true);
});

test('apply a-flag: width 20 in 2:3 -> length 30; options 21 and 13.3 are the "add" and "flipped" errors', () => {
  const q = A('a-flag');
  const x = m.solveX(4, 2, 3, 20);
  assert.deepEqual(plain(x), fr(30, 1));
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.en), x.n);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notEqual(num(o.text.en), x.n));
  assert.deepEqual(plain(q.options.map((o) => num(o.text.en))), [30, 21, 13.3]);
  assert.equal(Math.round(20 * 2 / 3 * 10) / 10, 13.3);                // 20·2/3: the flipped ratio
  assert.ok(13.3 < 20);
  assert.equal(20 + 1, 21);
});

test('apply a-lemon: 15 cups need 10 spoons; errors 14, 22.5, 5', () => {
  const q = A('a-lemon');
  const x = m.solveX(1, 15, 2, 3);
  assert.deepEqual(plain(x), fr(10, 1));
  assert.equal(q.answer, 10);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)).sort((a, b) => a - b), [5, 14, 22.5]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(15 * 3 / 2, 22.5); assert.equal(15 / 3, 5); assert.equal(15 - 1, 14);
  assert.ok(m.isProportion(2, 3, q.answer, 15));
});

test('apply a-trees: 150 in 4:5:6 -> 40, 50, 60; the other options are not that', () => {
  const q = A('a-trees');
  const res = m.split(150, [4, 5, 6]);
  assert.deepEqual(res.parts, [40, 50, 60]);
  assert.equal(correct(q).length, 1);
  const listOf = (t) => t.match(/\d+/g).map(Number);
  assert.deepEqual(listOf(correct(q)[0].text.en), res.parts);
  q.options.filter((o) => !o.correct).forEach((o) => assert.notDeepEqual(listOf(o.text.en), res.parts));
  assert.equal(150 / 3, 50);
  assert.equal(4 + 5 + 6, 15);
});

test('apply a-photo: 4 x 6 widened to 10 -> 15; 12 and 24 are wrong', () => {
  const q = A('a-photo');
  assert.deepEqual(plain(m.solveX(4, 4, 6, 10)), fr(15, 1));            // 4/6 = 10/x
  assert.ok(m.isProportion(4, 6, 10, 15));
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.en), 15);
  q.options.filter((o) => !o.correct).forEach((o) => { assert.notEqual(num(o.text.en), 15); assert.equal(m.isProportion(4, 6, 10, num(o.text.en)), false); });
});

test('every multiple-choice question has exactly one correct option and no two options share a text', () => {
  const all = [];
  S.why.blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  S.practice.questions.concat(S.apply.questions).forEach((q) => all.push(q));
  all.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(correct(q).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' vi');
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' en');
    q.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' feedback'));
  });
  assert.ok(all.length >= 10);
});

test('no numeric distractor or common error equals the correct value', () => {
  [P('p-x'), P('p-split'), A('a-lemon')].forEach((q) => {
    assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length, q.id);
    q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer, q.id));
  });
});

test('hook answer index points at the right option for each of the three sweetness claims', () => {
  assert.ok(m.isProportion(2, 3, 4, 6));
  // "sweeter" and "less sweet" would need the sugar:water ratio to change; it does not
  assert.deepEqual(plain(m.frac(2, 3)), plain(m.frac(4, 6)));
  assert.equal(S.hook.options.filter((_, i) => i === S.hook.answer).length, 1);
});

/* ============================================================ pictures: render and count */
test('hook figure: Lan\'s jug 2 spoons + 3 cups, Mum\'s jug 4 + 6', () => {
  const svg = S.hook.figure.svg;
  const sp = spoons(svg), cu = cups(svg);
  assert.equal(between(sp, 0, 320), 2, 'Lan spoons'); assert.equal(between(sp, 320, 640), 4, 'Mum spoons');
  assert.equal(between(cu, 0, 320), 3, 'Lan cups'); assert.equal(between(cu, 320, 640), 6, 'Mum cups');
  assert.equal(sp.length, 6); assert.equal(cu.length, 9);
  assert.ok(texts(svg).includes('2 thìa đường, 3 cốc nước')); assert.ok(texts(svg).includes('4 thìa đường, 6 cốc nước'));
  assert.ok(texts(svg).includes('2 spoons of sugar, 3 cups of water')); assert.ok(texts(svg).includes('4 spoons of sugar, 6 cups of water'));
  // the numbers in the picture are the numbers of the proportion
  assert.ok(m.isProportion(between(sp, 0, 320), between(cu, 0, 320), between(sp, 320, 640), between(cu, 320, 640)));
});

test('doubling figure: Lan 2 + 3, Mum two frames of 2 + 3 (so 4 + 6 in all)', () => {
  const svg = chain('Vì sao hai bình')[0].svg;
  const frames = rects(svg).filter((r) => r['stroke-dasharray']).map((r) => ({ x0: Number(r.x), x1: Number(r.x) + Number(r.width) }));
  assert.equal(frames.length, 2);
  const sp = spoons(svg), cu = cups(svg);
  assert.equal(between(sp, 0, frames[0].x0), 2, 'Lan spoons'); assert.equal(between(cu, 0, frames[0].x0), 3, 'Lan cups');
  frames.forEach((f, i) => { assert.equal(between(sp, f.x0, f.x1), 2, 'frame ' + i + ' spoons'); assert.equal(between(cu, f.x0, f.x1), 3, 'frame ' + i + ' cups'); });
  assert.equal(sp.length, 6); assert.equal(cu.length, 9);
  assert.ok(texts(svg).includes('2 : 3')); assert.ok(texts(svg).includes('4 : 6'));
  // Mum's two frames together are 4 spoons : 6 cups
  assert.ok(m.isProportion(2, 3, 2 * 2, 2 * 3));
});

test('reduce and definition figures show 4/6 = 2/3 and 2 : 3 = 4 : 6', () => {
  const red = texts(chain('Vì sao hai bình')[1].svg);
  ['4', '6', '4 : 2', '6 : 2', '2', '3'].forEach((s) => assert.ok(red.includes(s), s));
  assert.equal(4 / 2, 2); assert.equal(6 / 2, 3);
  const def = texts(chain('Vì sao hai bình')[2].svg);
  assert.ok(def.includes('a : b = c : d')); assert.ok(def.includes('2 : 3 = 4 : 6'));
});

test('cross-product figure: 2/3 = 4/6, 2 · 6 = 12 and 3 · 4 = 12', () => {
  const t = texts(chain('Tính chất')[0].svg);
  ['2', '3', '4', '6', '2 · 6 = 12', '3 · 4 = 12'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(count(chain('Tính chất')[0].svg, /<ellipse /g), 2);       // the two crossing bands
  const c = m.cross(2, 3, 4, 6);
  assert.ok(t.includes('2 · 6 = ' + c.ad)); assert.ok(t.includes('3 · 4 = ' + c.bc));
});

test('four-proportions figure draws exactly the four proportions of fromProduct(2,3,4,6)', () => {
  const svg = chain('Tính chất')[2].svg;
  const t = texts(svg);
  assert.ok(t.includes('2 · 6 = 3 · 4'));
  assert.equal(count(svg, /<line /g), 8, 'one fraction bar per fraction: 4 proportions x 2');
  ['3', '4', '6'].forEach((s) => assert.ok(t.includes(s)));
});

test('find-x bars: 8 cells with 6 shaded and 4 cells with 3 shaded, shaded lengths equal', () => {
  const svg = chain('Tìm số hạng')[0].svg;
  const cells = rects(svg).filter((r) => r.stroke === '#15803d');
  assert.equal(cells.length, 12);
  const rowOf = (y) => cells.filter((r) => Number(r.y) === y);
  const rows = [...new Set(cells.map((r) => Number(r.y)))].sort((a, b) => a - b);
  assert.equal(rows.length, 2);
  const top = rowOf(rows[0]), bottom = rowOf(rows[1]);
  const shaded = (row) => row.filter((r) => r.fill === '#bbf7d0');
  assert.equal(top.length, 8); assert.equal(shaded(top).length, 6);
  assert.equal(bottom.length, 4); assert.equal(shaded(bottom).length, 3);
  const len = (row) => shaded(row).reduce((s, r) => s + Number(r.width), 0);
  assert.ok(Math.abs(len(top) - len(bottom)) < 1e-9, len(top) + ' vs ' + len(bottom));
  // both bars have the same full length
  const full = (row) => row.reduce((s, r) => s + Number(r.width), 0);
  assert.ok(Math.abs(full(top) - full(bottom)) < 1e-9);
  // the picture agrees with the model: 6/8 of the bar = x/4 of the bar -> x = 3
  assert.deepEqual(plain(m.solveX(1, bottom.length, shaded(top).length, top.length)), fr(shaded(bottom).length, 1));
  const t = texts(svg);
  assert.ok(t.includes('6') && t.includes('8') && t.includes('x') && t.includes('4'));
  assert.ok(t.includes('Phần tô dài bằng nhau: x = 3')); assert.ok(t.includes('Same shaded length: x = 3'));
});

test('solve-x figures: cross products 4 · 6 = 24 and x = 24 : 8 = 3', () => {
  const t1 = texts(chain('Tìm số hạng')[1].svg), t2 = texts(chain('Tìm số hạng')[2].svg);
  assert.ok(t1.includes('x · 8 = 4 · 6')); assert.ok(t1.includes('x · 8 = 24'));
  assert.ok(t2.includes('x = 24 : 8 = 3'));
  assert.equal(4 * 6, 24); assert.equal(24 / 8, 3);
  assert.ok(texts(chain('Tìm số hạng')[2].svg).includes('Check: 3 · 8 = 4 · 6 = 24'));
});

test('equal-ratio figures: pouring 2:3 and 4:6 gives 6:9 = 2:3; the rule figure lists the sums and differences', () => {
  const merge = chain('Dãy tỉ số')[0].svg, sub = chain('Dãy tỉ số')[1].svg, rule = chain('Dãy tỉ số')[2].svg;
  const tm = texts(merge), ts = texts(sub), tr = texts(rule);
  ['2 : 3', '4 : 6', '6 : 9', '2 + 4', '3 + 6'].forEach((s) => assert.ok(tm.includes(s), s));
  assert.equal(count(merge, /fill="#fef9c3"/g), 3, 'three jugs');
  const r = m.equalRatioSum([[2, 3], [4, 6]]);
  assert.ok(tm.includes(r.num + ' : ' + r.den));
  ['4 : 6', '2 : 3', '4 − 2', '6 − 3'].forEach((s) => assert.ok(ts.includes(s), s));
  assert.equal(count(sub, /fill="#fef9c3"/g), 3);
  ['a + c', 'b + d', 'a − c', 'b − d', 'a + c + e', 'b + d + f'].forEach((s) => assert.ok(tr.includes(s), s));
});

function bar8(svg, y) {
  const cells = rects(svg).filter((r) => (r.fill === '#dbeafe' || r.fill === '#ffedd5') && (y === undefined || Number(r.y) === y));
  return { blue: cells.filter((r) => r.fill === '#dbeafe'), orange: cells.filter((r) => r.fill === '#ffedd5') };
}

test('120-notebook bar: 8 cells, 3 of one colour and 5 of the other, each labelled 15', () => {
  const [parts, unit, shares] = chain('Chia 120');
  [parts.svg, unit.svg, shares.svg].forEach((svg, i) => {
    const b = bar8(svg);
    assert.equal(b.blue.length, 3, 'figure ' + i + ' blue'); assert.equal(b.orange.length, 5, 'figure ' + i + ' orange');
    const w = new Set(b.blue.concat(b.orange).map((r) => r.width)); assert.equal(w.size, 1, 'equal cells');
  });
  const res = m.split(120, [3, 5]);
  // all cells are the same size and labelled with the unit (15)
  [unit.svg, shares.svg].forEach((svg) => { assert.equal(count(svg, new RegExp('>' + res.unit + '</text>', 'g')), 8, 'eight cells labelled ' + res.unit); });
  assert.equal(count(parts.svg, new RegExp('>' + res.unit + '</text>', 'g')), 0, 'unlabelled bar comes first');
  assert.ok(texts(unit.svg).includes('120 : 8 = 15'));
  assert.ok(texts(parts.svg).includes('An: 3 phần')); assert.ok(texts(parts.svg).includes('Bình: 5 phần'));
  assert.ok(texts(parts.svg).includes('Binh: 5 parts'));
  const t = texts(shares.svg);
  assert.ok(t.includes('3 · 15 = ' + res.parts[0])); assert.ok(t.includes('5 · 15 = ' + res.parts[1]));
  assert.ok(t.includes(res.parts[0] + ' + ' + res.parts[1] + ' = 120'));
  // the colour order is 3 blue cells first, then 5 orange cells (An then Binh)
  const all = rects(shares.svg).filter((r) => r.fill === '#dbeafe' || r.fill === '#ffedd5').sort((a, b) => Number(a.x) - Number(b.x));
  assert.deepEqual(all.map((r) => r.fill === '#dbeafe' ? 'A' : 'B').join(''), 'AAABBBBB');
});

test('summary figure: the 3:5 bar has 8 cells (3 + 5) and the map shows 45 and 75', () => {
  const svg = S.summary.figure.svg;
  const b = bar8(svg);
  assert.equal(b.blue.length, 3); assert.equal(b.orange.length, 5);
  assert.equal(new Set(b.blue.concat(b.orange).map((r) => r.width)).size, 1);
  assert.equal(b.blue.length + b.orange.length, m.split(120, [3, 5]).sum);
  const t = texts(svg);
  ['120 : 8 = 15', '45 và 75', '45 and 75', 'a · d = b · c', 'x = 3', 'x = 4 · 6 : 8'].forEach((s) => assert.ok(t.includes(s), s));
  // the key-point cards reuse the same pictures
  assert.equal(S.summary.keyPoints.length, 6);
  S.summary.keyPoints.forEach((k) => { assert.match(k.svg, /^<svg /); assert.ok(k.alt.vi && k.alt.en); });
});

test('flag figure: 160 x 240 (ratio 2:3), 20 cm wide, length unknown, star with 10 points', () => {
  const svg = S.apply.figure.svg;
  const flag = rects(svg).find((r) => r.fill === '#da251d');
  assert.equal(Number(flag.width), 240); assert.equal(Number(flag.height), 160);
  assert.deepEqual(plain(m.frac(Number(flag.height), Number(flag.width))), fr(2, 3));
  assert.ok(m.isProportion(Number(flag.height), Number(flag.width), 2, 3));
  const t = texts(svg);
  assert.ok(t.includes('20 cm')); assert.ok(t.includes('? cm')); assert.ok(t.includes('2 : 3'));
  const star = svg.match(/<polygon points="([^"]*)"/)[1].trim().split(/\s+/);
  assert.equal(star.length, 10);
  // the picture and the answer: 20 cm wide -> 30 cm long keeps 2:3
  assert.ok(m.isProportion(20, 30, 2, 3));
});

test('every picture in the lesson is a well-formed svg with an alt text in both languages', () => {
  const figs = [S.hook.figure, S.summary.figure, S.apply.figure];
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => b.items.forEach((i) => figs.push(i)));
  S.summary.keyPoints.forEach((k) => figs.push(k));
  S.review.cards.filter((c) => c.figure).forEach((c) => figs.push(c.figure));
  assert.ok(figs.length >= 20);
  figs.forEach((f) => {
    assert.match(f.svg, /^<svg viewBox="0 0 \d+ \d+" xmlns=/);
    assert.ok(f.svg.endsWith('</svg>'));
    assert.equal(count(f.svg, /<svg/g), 1);
    assert.ok(!/NaN|undefined|Infinity/.test(f.svg), 'bad number in svg');
    assert.ok(f.alt && f.alt.vi && f.alt.en);
  });
});

/* ============================================================ both languages */
test('decimals: Vietnamese uses a comma, English a point (every bilingual string in the lesson)', () => {
  let seen = 0;
  (function walk(x, path) {
    if (x && typeof x === 'object' && typeof x.vi === 'string' && typeof x.en === 'string') {
      assert.ok(!/\d\.\d/.test(x.vi), 'point in vi: ' + path + ' ' + x.vi);
      assert.ok(!/\d,\d/.test(x.en), 'comma in en: ' + path + ' ' + x.en);
      if (/\d,\d/.test(x.vi)) { seen++; assert.ok(/\d\.\d/.test(x.en), 'vi has a decimal but en has none: ' + path); }
      return;
    }
    if (Array.isArray(x)) x.forEach((v, i) => walk(v, path + '[' + i + ']'));
    else if (x && typeof x === 'object') Object.keys(x).forEach((k) => { if (k !== 'svg' && k !== 'url') walk(x[k], path + '.' + k); });
  })(L, 'lesson');
  assert.ok(seen >= 4, 'decimals found: ' + seen);
});

test('decimals in the answers: 13,5 / 13.5 sweets, 4,5 / 4.5, 22,5 / 22.5, 13,3 / 13.3, 0,5 and 0,75', () => {
  const cs = C('c-share').options.find((o) => o.text.vi.startsWith('13'));
  assert.equal(cs.text.vi, '13,5 cái'); assert.equal(cs.text.en, '13.5 sweets');
  assert.equal(54 / 4, 13.5);
  const fl = A('a-flag').options.find((o) => /13/.test(o.text.vi));
  assert.equal(fl.text.vi, 'Khoảng 13,3 cm'); assert.equal(fl.text.en, 'About 13.3 cm');
  const x = P('p-x').commonErrors.find((e) => e.value === 4.5);
  assert.match(x.feedback.vi, /4,5/); assert.match(x.feedback.en, /4\.5/);
  const lm = A('a-lemon').commonErrors.find((e) => e.value === 22.5);
  assert.match(lm.feedback.vi, /22,5/); assert.match(lm.feedback.en, /22\.5/);
  const er = P('p-error').options[1].feedback;
  assert.match(er.vi, /0,5/); assert.match(er.vi, /0,75/); assert.match(er.en, /0\.5/); assert.match(er.en, /0\.75/);
  assert.match(A('a-photo').options[2].feedback.vi, /2,5/); assert.match(A('a-photo').options[2].feedback.en, /2\.5/);
});

test('every question, option and card has both a Vietnamese and an English text', () => {
  const qs = S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(S.practice.questions, S.apply.questions);
  qs.forEach((q) => {
    assert.ok(q.prompt.vi && q.prompt.en, q.id); assert.ok(q.explain.vi && q.explain.en, q.id);
    (q.options || []).forEach((o) => { assert.ok(o.text.vi && o.text.en, q.id); });
  });
  S.review.cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
  assert.equal(L.id, ID);
  assert.ok(L.terms.every((t) => t.vi && t.en));
});

test('lesson shape: prerequisite links and the lab widget registration', () => {
  assert.equal(S.explore.widget, 'm7-proportion/ratio-lab');
  assert.equal(typeof KL.widgets['m7-proportion/ratio-lab'], 'function');
  assert.deepEqual(plain(S.explore.tasks.map((t) => t.id)), ['split', 'three', 'nodiv', 'check']);
  const links = S.summary.links.map((l) => l.lesson);
  assert.ok(links.includes('m7-rational')); assert.ok(links.includes('m7-proportional'));
  // the explore tasks name numbers the model can check
  assert.deepEqual(m.split(120, [3, 5]).parts, [45, 75]);
  assert.equal(m.split(100, [3, 4]), null);
  assert.deepEqual(m.split(72, [2, 3, 4]).parts, [16, 24, 32]);
});

/* ---- open-source ideas, batch 2 (08/12/2026): tape diagrams, adding vs scaling, paint mix ---- */
const fillCount = (svg, fill) => rects(svg).filter((r) => r.fill === fill).length;
test('version 5; new ids in place; why <= 14 blocks, practice 8, apply 5', () => {
  assert.equal(L.version, 5);
  assert.ok(S.why.blocks.length <= 14);
  assert.equal(S.why.blocks[2].id, 'm7-prp-tape-scale');
  const p = plain(S.practice.questions.map((q) => q.id)), a = plain(S.apply.questions.map((q) => q.id));
  assert.equal(p.length, 8); assert.equal(p[p.indexOf('p-whatif') + 1], 'm7-prp-whatif-add-same');
  assert.equal(a.length, 6); assert.equal(a[4], 'm7-prp-apply-paint-tape'); assert.equal(a[5], 'a-own');   // + own-words question
});

test('m7-prp-tape-scale: 2 sugar cells, 3 water cells, table 2:3 = 4:6 = 6:9', () => {
  const svg = S.why.blocks[2].svg;
  assert.equal(fillCount(svg, '#fde68a'), 2 + 1);    // 2 tape cells + 1 legend square
  assert.equal(fillCount(svg, '#bae6fd'), 3 + 1);
  [1, 2, 3].forEach((k) => { assert.equal((2 * k) * 3, (3 * k) * 2); assert.ok(svg.includes('>' + 2 * k + '<') && svg.includes('>' + 3 * k + '<')); });
});

test('m7-prp-whatif-add-same: 4/5 > 2/3, 4 : 6 drawn as 4 + 6 cells, 4 : 5 with one dashed gap', () => {
  const q = P('m7-prp-whatif-add-same');
  assert.equal(correct(q).length, 1); assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.ok(4 * 3 > 5 * 2); assert.equal(2 * 2 * 3, 3 * 2 * 2);
  const svg = q.figure.svg;
  assert.equal(fillCount(svg, '#fde68a'), 8); assert.equal(fillCount(svg, '#bae6fd'), 11);
  assert.equal(count(svg, /class="missing"/g), 1);
});

test('m7-prp-apply-paint-tape: 15 : 5 = 3 per part, 3 parts = 9 L; 3 blue and 5 yellow cells', () => {
  const q = A('m7-prp-apply-paint-tape');
  assert.equal(correct(q).length, 1); assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(15 / 5 * 3, 9); assert.equal(9 / 15, 3 / 5);
  assert.match(correct(q)[0].text.vi, /^9 lít/);
  const svg = q.figure.svg;
  assert.equal(fillCount(svg, '#dbeafe'), 3); assert.equal(fillCount(svg, '#fde68a'), 5);
});

test('figures: text fits its canvas and enclosing box (luật 91)', () => {
  const allFigs = [];
  const add = (w, f) => { if (f && f.svg) allFigs.push({ w, svg: f.svg }); };
  add('hook', S.hook.figure);
  S.why.blocks.forEach((b, i) => {
    if (b.type === 'chain') b.items.forEach((it, j) => add('why' + i + '.' + j, it));
    if (b.type === 'figure') add('why' + i, b);
    if (b.type === 'check') add(b.question.id, b.question.figure);
  });
  add('map', S.summary.figure);
  S.summary.keyPoints.forEach((k, i) => add('kp' + i, k));
  S.practice.questions.forEach((q) => add(q.id, q.figure));
  add('apply', S.apply.figure);
  S.apply.questions.forEach((q) => add(q.id, q.figure));
  S.review.cards.forEach((c) => add(c.id, c.figure));

  allFigs.forEach((f) => {
    const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(f.svg);
    assert.ok(vb, f.w + ' has viewBox');
    const W = +vb[1];
    const boxes = [...f.svg.matchAll(/<rect\b([^>]*)\/>/g)].map((mm) => {
      const a = mm[1];
      const val = (k) => { const r = new RegExp('\\b' + k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      return { x: val('x'), y: val('y'), w: val('width'), h: val('height') };
    }).filter((r) => r.w > 0 && r.w < W - 1);
    [...f.svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((mm) => {
      const attrsStr = mm[1];
      const fsM = /font-size="([\d.]+)"/.exec(attrsStr);
      const xM = /\bx="([\d.]+)"/.exec(attrsStr);
      const yM = /\by="([\d.]+)"/.exec(attrsStr);
      if (!fsM) return;
      const fs = +fsM[1], x = xM ? +xM[1] : 0, y = yM ? +yM[1] : 0;
      const raw = mm[2];
      const lines = raw.includes('<tspan') ? [...raw.matchAll(/<tspan[^>]*>([^<]*)<\/tspan>/g)].map((t) => t[1]) : [raw];
      lines.forEach((txt) => {
        const clean = txt.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
        if (!clean) return;
        const est = clean.length * 0.55 * fs;
        assert.ok(est < W - 16, f.w + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds canvas ' + (W - 16));
        const box = boxes.filter((r) => x > r.x && x < r.x + r.w && y > r.y && y < r.y + r.h).sort((a, b) => a.w - b.w)[0];
        if (box) assert.ok(est < box.w - 16, f.w + ': "' + clean + '" (' + est.toFixed(1) + ') exceeds box ' + (box.w - 16));
      });
    });
  });
});
