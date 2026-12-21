/* Model, answer cross-checks and picture counts for the m7-proportional lesson (Toán 7: đại lượng tỉ lệ thuận, tỉ lệ nghịch).
 * Expected values are worked out here from the maths, not copied from the lesson; pictures are rendered and their shapes counted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-proportional';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets['m7-proportional/table-lab'].model;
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
const pairsOf = (xs, ys) => xs.map((x, i) => [x, ys[i]]);

/* tiny SVG readers */
const attrs = (s) => { const o = {}; s.replace(/([\w-]+)="([^"]*)"/g, (_, k, v) => { o[k] = v; return ''; }); return o; };
const rects = (svg) => [...svg.matchAll(/<rect ([^>]*)\/>/g)].map((x) => attrs(x[1]));
const lines = (svg) => [...svg.matchAll(/<line ([^>]*)\/>/g)].map((x) => attrs(x[1]));
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((x) => x[1]);
const withFill = (svg, fill) => rects(svg).filter((r) => r.fill === fill);
/* a grid rectangle (filled rect + inner unit lines) -> { w, h, cells } counted from the drawn lines */
const gridCells = (svg, fill) => withFill(svg, fill).map((r) => {
  const x0 = Number(r.x), y0 = Number(r.y), x1 = x0 + Number(r.width), y1 = y0 + Number(r.height);
  const inside = lines(svg).filter((l) => l.stroke === '#c2410c' || l.stroke === '#ea580c' || l.stroke === '#c2410c');
  const vert = inside.filter((l) => l.x1 === l.x2 && Number(l.x1) > x0 + 0.01 && Number(l.x1) < x1 - 0.01 && Number(l.y1) >= y0 - 0.01 && Number(l.y2) <= y1 + 0.01);
  const horiz = inside.filter((l) => l.y1 === l.y2 && Number(l.y1) > y0 + 0.01 && Number(l.y1) < y1 - 0.01 && Number(l.x1) >= x0 - 0.01 && Number(l.x2) <= x1 + 0.01);
  return { w: vert.length + 1, h: horiz.length + 1, cells: (vert.length + 1) * (horiz.length + 1), px: [Number(r.width), Number(r.height)] };
});

/* ============================================================ model */
test('constants: x values, coefficients and the 8 guess tables', () => {
  assert.deepEqual(plain(m.X_VALUES), [1, 2, 3, 4, 6, 8, 12]);
  assert.deepEqual(plain(m.DIRECT_A), [0.5, 2, 3]);
  assert.deepEqual(plain(m.INVERSE_A), [6, 12, 24]);
  assert.equal(m.GUESS.length, 8);
  const kinds = m.GUESS.map((g) => g.kind);
  assert.equal(kinds.filter((k) => k === 'direct').length, 2);
  assert.equal(kinds.filter((k) => k === 'inverse').length, 3);
  assert.equal(kinds.filter((k) => k === 'neither').length, 3);
  m.X_VALUES.forEach((x, i) => { if (i) assert.ok(x > m.X_VALUES[i - 1]); });
});

test('directY / inverseY: y = kx and y = a/x, null at x = 0, no float noise', () => {
  assert.equal(m.directY(2, 3), 6);
  assert.equal(m.directY(0.5, 3), 1.5);
  assert.equal(m.directY(3, 0), 0);
  assert.equal(m.directY(0.1, 3), 0.3);                      // not 0.30000000000000004
  assert.equal(m.directY(-2, 4), -8);
  assert.equal(m.inverseY(12, 4), 3);
  assert.equal(m.inverseY(6, 8), 0.75);
  assert.equal(m.inverseY(24, 12), 2);
  assert.equal(m.inverseY(12, 0), null);
  assert.equal(m.inverseY(0, 5), 0);
  assert.equal(m.inverseY(1, 3), 0.333333);                  // rounded to 6 places
  assert.equal(m.inverseY(-12, 4), -3);
});

test('classify: direct, inverse, neither, and direct is checked first', () => {
  assert.equal(m.classify([[1, 6], [2, 12], [3, 18]]), 'direct');
  assert.equal(m.classify([[1, 12], [2, 6], [3, 4]]), 'inverse');
  assert.equal(m.classify([[1, 9], [2, 8], [3, 7], [4, 6]]), 'neither');
  assert.equal(m.classify([[1, 3], [2, 4], [3, 5]]), 'neither');
  // a table that is both (the same pair repeated): direct wins
  assert.equal(m.classify([[2, 4], [2, 4]]), 'direct');
  assert.equal(m.isInverse([[2, 4], [2, 4]]), true);
});

test('classify: edge cases (zero, single pair, empty, non-integer, negative, float noise)', () => {
  assert.equal(m.classify([[1, 6]]), 'neither');             // one pair proves nothing
  assert.equal(m.classify([]), 'neither');
  assert.equal(m.classify(null), 'neither');
  assert.equal(m.classify(undefined), 'neither');
  assert.equal(m.classify([[0, 0], [1, 0]]), 'neither');     // x = 0 and constant 0 are both excluded
  assert.equal(m.classify([[1, 0], [2, 0]]), 'neither');     // y = 0x is not a proportion (a != 0)
  assert.equal(m.classify([[0, 3], [1, 3]]), 'neither');
  assert.equal(m.classify([[0, 5], [0, 5]]), 'neither');
  assert.equal(m.classify([[0.5, 1], [1, 2], [1.5, 3]]), 'direct');
  assert.equal(m.classify([[0.1, 0.3], [0.2, 0.6], [0.3, 0.9]]), 'direct');   // float noise tolerated
  assert.equal(m.classify([[5, 2], [10, 1], [20, 0.5], [25, 0.4]]), 'inverse');
  assert.equal(m.classify([[0.2, 5], [0.5, 2], [2, 0.5]]), 'inverse');
  assert.equal(m.classify([[-1, -2], [2, 4]]), 'direct');
  assert.equal(m.classify([[-2, 3], [3, -2]]), 'inverse');
  assert.equal(m.classify([[1, 2], [2, 4.0001]]), 'neither');
  assert.equal(m.classify([[1, 12], [2, 6], [3, 5]]), 'neither');            // last column breaks xy = 12
  assert.equal(m.classify([[1, 6], [2, 12], [3, 19]]), 'neither');
});

test('classify: the lab tables always classify as their own kind (every a, every subset of two or more x)', () => {
  const xs = m.X_VALUES;
  for (let mask = 0; mask < 1 << xs.length; mask++) {
    const chosen = xs.filter((_, i) => mask & (1 << i));
    if (chosen.length < 2) continue;
    m.DIRECT_A.forEach((a) => {
      const rows = m.table('direct', a, chosen);
      assert.equal(m.classify(rows.map((r) => [r.x, r.y])), 'direct', 'direct a=' + a + ' xs=' + chosen);
    });
    m.INVERSE_A.forEach((a) => {
      const rows = m.table('inverse', a, chosen);
      assert.equal(m.classify(rows.map((r) => [r.x, r.y])), 'inverse', 'inverse a=' + a + ' xs=' + chosen);
    });
  }
});

test('table(kind, a, X_VALUES): rows, ratios and products for the full x range', () => {
  const d = m.table('direct', 0.5, m.X_VALUES);
  assert.deepEqual(plain(d.map((r) => r.y)), [0.5, 1, 1.5, 2, 3, 4, 6]);
  d.forEach((r) => assert.equal(r.q, 0.5));
  const i24 = m.table('inverse', 24, m.X_VALUES);
  assert.deepEqual(plain(i24.map((r) => r.y)), [24, 12, 8, 6, 4, 3, 2]);
  i24.forEach((r) => assert.equal(r.q, 24));
  const i6 = m.table('inverse', 6, m.X_VALUES);
  assert.deepEqual(plain(i6.map((r) => r.y)), [6, 3, 2, 1.5, 1, 0.75, 0.5]);
  i6.forEach((r) => assert.equal(r.q, 6));
  m.DIRECT_A.forEach((a) => m.table('direct', a, m.X_VALUES).forEach((r) => assert.equal(r.y, r.x * a)));
});

test('table: sorts xs, does not change the caller\'s array, empty input gives no rows', () => {
  const xs = [8, 2, 4];
  const rows = m.table('direct', 3, xs);
  assert.deepEqual(plain(rows.map((r) => r.x)), [2, 4, 8]);
  assert.deepEqual(xs, [8, 2, 4]);
  assert.deepEqual(plain(m.table('inverse', 12, [])), []);
  assert.deepEqual(plain(m.table('direct', 2, [3])), [{ x: 3, y: 6, q: 2 }]);
  assert.deepEqual(plain(m.table('inverse', 12, [3, 1])), [{ x: 1, y: 12, q: 12 }, { x: 3, y: 4, q: 12 }]);
});

test('coefficient: y/x for direct, x·y for inverse, null for the wrong kind', () => {
  assert.equal(m.coefficient([[1, 6], [2, 12], [3, 18]], 'direct'), 6);
  assert.equal(m.coefficient([[1, 6], [2, 12], [3, 18]], 'inverse'), null);
  assert.equal(m.coefficient([[1, 12], [2, 6], [3, 4]], 'inverse'), 12);
  assert.equal(m.coefficient([[1, 12], [2, 6], [3, 4]], 'direct'), null);
  assert.equal(m.coefficient([[2, 1], [4, 2], [6, 3]], 'direct'), 0.5);
  assert.equal(m.coefficient([[5, 2], [10, 1], [20, 0.5], [25, 0.4]], 'inverse'), 10);
  assert.equal(m.coefficient([[1, 9], [2, 8]], 'direct'), null);
  assert.equal(m.coefficient([[1, 9], [2, 8]], 'inverse'), null);
  assert.equal(m.coefficient([[1, 6]], 'direct'), null);
  assert.equal(m.coefficient([[1, 6], [2, 12]], 'other'), null);
  m.DIRECT_A.forEach((a) => assert.equal(m.coefficient(m.table('direct', a, [1, 2, 3]).map((r) => [r.x, r.y]), 'direct'), a));
  m.INVERSE_A.forEach((a) => assert.equal(m.coefficient(m.table('inverse', a, [1, 2, 3]).map((r) => [r.x, r.y]), 'inverse'), a));
});

test('isInverse: constant nonzero product', () => {
  assert.equal(m.isInverse([[1, 12], [2, 6], [3, 4]]), true);
  assert.equal(m.isInverse([[1, 6], [2, 12]]), false);
  assert.equal(m.isInverse([[1, 0], [2, 0]]), false);
  assert.equal(m.isInverse([[1, 12]]), false);
  assert.equal(m.isInverse(null), false);
  assert.equal(m.isInverse([[5, 2], [10, 1], [20, 0.5], [25, 0.4]]), true);
});

test('solveDirect / solveInverse: formulas, zero guards, non-integer results', () => {
  assert.equal(m.solveDirect(5, 30, 8), 48);
  assert.equal(m.solveDirect(3, 12, 5), 20);
  assert.equal(m.solveDirect(2, 3, 6), 9);
  assert.equal(m.solveDirect(4, 10, 1), 2.5);
  assert.equal(m.solveDirect(3, 1, 1), 0.333333);
  assert.equal(m.solveDirect(0, 5, 2), null);
  assert.equal(m.solveDirect(5, 30, 0), 0);
  assert.equal(m.solveInverse(4, 6, 8), 3);
  assert.equal(m.solveInverse(40, 3, 60), 2);
  assert.equal(m.solveInverse(3, 12, 5), 7.2);
  assert.equal(m.solveInverse(6, 20, 4), 30);
  assert.equal(m.solveInverse(4, 6, 0), null);
  assert.equal(m.solveInverse(0, 6, 3), 0);
});

test('solveDirect / solveInverse give a table the classifier accepts (many inputs)', () => {
  for (let x1 = 1; x1 <= 9; x1++) for (let y1 = 1; y1 <= 9; y1++) for (let x2 = 1; x2 <= 9; x2++) {
    if (x1 === x2) continue;
    const yd = m.solveDirect(x1, y1, x2), yi = m.solveInverse(x1, y1, x2);
    assert.ok(Math.abs(yd / x2 - y1 / x1) < 1e-4); assert.ok(Math.abs(x2 * yi - x1 * y1) < 1e-4);   // within the 6-place rounding
    if ((y1 * x2) % x1 === 0) assert.equal(m.classify([[x1, y1], [x2, yd]]), 'direct', [x1, y1, x2].join());   // exact results only
    if ((x1 * y1) % x2 === 0) assert.equal(m.classify([[x1, y1], [x2, yi]]), 'inverse', [x1, y1, x2].join());
  }
});

test('hasDouble: some x together with 2x', () => {
  assert.equal(m.hasDouble([1, 2]), true);
  assert.equal(m.hasDouble([2, 4]), true);
  assert.equal(m.hasDouble([3, 6]), true);
  assert.equal(m.hasDouble([6, 12]), true);
  assert.equal(m.hasDouble([4, 8, 12]), true);
  assert.equal(m.hasDouble([1, 3]), false);
  assert.equal(m.hasDouble([3, 4, 12]), false);
  assert.equal(m.hasDouble([8, 12]), false);
  assert.equal(m.hasDouble([1, 3, 4, 12]), false);
  assert.equal(m.hasDouble([]), false);
  assert.equal(m.hasDouble([4]), false);
});

test('guess tables: every stored answer equals classify() of its pairs, with matching shape', () => {
  m.GUESS.forEach((g, i) => {
    assert.equal(g.xs.length, g.ys.length, 'table ' + i);
    assert.ok(g.xs.length >= 3);
    assert.equal(m.classify(pairsOf(g.xs, g.ys)), g.kind, 'table ' + i);
    assert.ok(['direct', 'inverse', 'neither'].includes(g.kind));
    assert.equal(new Set(g.xs).size, g.xs.length, 'xs distinct in table ' + i);
    assert.ok(g.xs.every((x, j) => !j || x > g.xs[j - 1]), 'xs increase in table ' + i);
  });
});

test('guess tables: the "neither" tables are the traps the lesson names', () => {
  // y = 12 - x: x goes up, y goes down, sum fixed (not the lesson's own 11 - x table)
  const t3 = m.GUESS[2];
  assert.ok(t3.xs.every((x, j) => x + t3.ys[j] === 12));
  assert.notDeepEqual(plain(t3.xs), [1, 2, 3, 4], 'the guess table is not the c-neither table');
  assert.ok(t3.ys.every((y, j) => !j || y < t3.ys[j - 1]));
  // y = x + 2: both go up
  const t4 = m.GUESS[3];
  assert.ok(t4.xs.every((x, j) => x + 2 === t4.ys[j]));
  assert.ok(t4.ys.every((y, j) => !j || y > t4.ys[j - 1]));
  // almost direct: breaks only in the last column
  const t7 = m.GUESS[6];
  assert.equal(m.classify(pairsOf(t7.xs.slice(0, 3), t7.ys.slice(0, 3))), 'direct');
  assert.equal(m.classify(pairsOf(t7.xs, t7.ys)), 'neither');
  // direct tables rise, inverse tables fall
  m.GUESS.filter((g) => g.kind === 'direct').forEach((g) => assert.ok(g.ys.every((y, j) => !j || y > g.ys[j - 1])));
  m.GUESS.filter((g) => g.kind === 'inverse').forEach((g) => assert.ok(g.ys.every((y, j) => !j || y < g.ys[j - 1])));
  // coefficients: y = 3x, xy = 24, xy = 10, y = 0.5x, xy = 12
  assert.equal(m.coefficient(pairsOf(m.GUESS[0].xs, m.GUESS[0].ys), 'direct'), 3);
  assert.equal(m.coefficient(pairsOf(m.GUESS[1].xs, m.GUESS[1].ys), 'inverse'), 24);
  assert.equal(m.coefficient(pairsOf(m.GUESS[4].xs, m.GUESS[4].ys), 'inverse'), 10);
  assert.equal(m.coefficient(pairsOf(m.GUESS[5].xs, m.GUESS[5].ys), 'direct'), 0.5);
  assert.equal(m.coefficient(pairsOf(m.GUESS[7].xs, m.GUESS[7].ys), 'inverse'), 12);
});

test('checkGuess: right / wrong answer, computed kind, ratios and products', () => {
  m.GUESS.forEach((g, i) => {
    ['direct', 'inverse', 'neither'].forEach((ans) => {
      const r = m.checkGuess(i, ans);
      assert.equal(r.right, ans === g.kind, i + ' ' + ans);
      assert.equal(r.kind, g.kind);
      assert.equal(r.computed, g.kind);
      assert.equal(r.ratios.length, g.xs.length); assert.equal(r.products.length, g.xs.length);
      g.xs.forEach((x, j) => { assert.ok(Math.abs(r.ratios[j] - g.ys[j] / x) < 1e-6); assert.ok(Math.abs(r.products[j] - x * g.ys[j]) < 1e-6); });
      if (g.kind === 'direct') assert.ok(new Set(r.ratios).size === 1);
      if (g.kind === 'inverse') assert.ok(new Set(r.products).size === 1);
      if (g.kind === 'neither') { assert.ok(new Set(r.ratios).size > 1); assert.ok(new Set(r.products).size > 1); }
    });
  });
  assert.equal(m.checkGuess(0, 'direct').right, true);
  assert.equal(m.checkGuess(0, 'inverse').right, false);
  assert.equal(m.checkGuess(0, undefined).right, false);
  assert.deepEqual(plain(m.checkGuess(2, 'neither').products), [20, 27, 35, 36]);
  assert.deepEqual(plain(m.checkGuess(2, 'neither').ratios), [5, 3, 1.4, 1]);
  assert.deepEqual(plain(m.checkGuess(4, 'inverse').products), [10, 10, 10, 10]);
});

test('fmt: Vietnamese decimal comma, English decimal point, null dash, minus sign, 3 decimals', () => {
  assert.equal(m.fmt(2.5, 'vi'), '2,5'); assert.equal(m.fmt(2.5, 'en'), '2.5');
  assert.equal(m.fmt(0.75, 'vi'), '0,75'); assert.equal(m.fmt(0.75, 'en'), '0.75');
  assert.equal(m.fmt(12, 'vi'), '12'); assert.equal(m.fmt(12, 'en'), '12');
  assert.equal(m.fmt(0, 'vi'), '0');
  assert.equal(m.fmt(40 / 3, 'vi'), '13,333'); assert.equal(m.fmt(40 / 3, 'en'), '13.333');
  assert.equal(m.fmt(1 / 3, 'en'), '0.333');
  assert.equal(m.fmt(-1.5, 'vi'), '−1,5'); assert.equal(m.fmt(-1.5, 'en'), '−1.5');
  assert.equal(m.fmt(null, 'vi'), '–'); assert.equal(m.fmt(undefined, 'en'), '–');
  assert.equal(m.fmt(2.5), '2,5');                        // default is Vietnamese
  m.DIRECT_A.concat(m.INVERSE_A).forEach((a) => { assert.ok(!/\./.test(m.fmt(a, 'vi'))); assert.ok(!/,/.test(m.fmt(a, 'en'))); });
});

/* ============================================================ the facts in the lesson text */
test('facts: notebooks at 6 thousand each, 5 books 30 thousand -> 8 books 48 thousand', () => {
  const rows = m.table('direct', 6, [1, 2, 3]);
  assert.deepEqual(plain(rows.map((r) => r.y)), [6, 12, 18]);
  assert.equal(m.coefficient(pairsOf([1, 2, 3], [6, 12, 18]), 'direct'), 6);
  assert.equal(m.solveDirect(5, 30, 8), 48);
  assert.ok(30 / 5 === 48 / 8);
  assert.equal(5 * 48, 30 * 8);
});

test('facts: rectangles of 12 squares (1×12, 2×6, 3×4) and the swapped constants (6 becomes 1/6, 12 stays 12)', () => {
  const rows = m.table('inverse', 12, [1, 2, 3]);
  assert.deepEqual(plain(rows.map((r) => r.y)), [12, 6, 4]);
  rows.forEach((r) => assert.equal(r.x * r.y, 12));
  // direct: y = 6x gives x = y/6
  const swapped = pairsOf([6, 12, 18], [1, 2, 3]);
  assert.equal(m.classify(swapped), 'direct');
  assert.ok(Math.abs(m.coefficient(swapped, 'direct') - 1 / 6) < 1e-6);
  // inverse: swapping x and y keeps xy = 12
  assert.equal(m.coefficient(pairsOf([12, 6, 4], [1, 2, 3]), 'inverse'), 12);
});

test('facts: 4 painters 6 days -> 8 painters 3 days (not 12); 4·6 = 8·3 = 24 person-days', () => {
  assert.equal(m.solveInverse(4, 6, 8), 3);
  assert.equal(4 * 6, 24); assert.equal(8 * 3, 24);
  assert.equal(m.solveDirect(4, 6, 8), 12);                      // the wrong (direct) answer
  assert.notEqual(m.solveDirect(4, 6, 8), m.solveInverse(4, 6, 8));
});

test('facts: the two myths, y = x + 2 and y = 11 - x are neither', () => {
  const plus2 = [1, 2, 3, 4].map((x) => [x, x + 2]);
  const eleven = [1, 2, 3, 4].map((x) => [x, 11 - x]);
  assert.equal(m.classify(plus2), 'neither');
  assert.equal(m.classify(eleven), 'neither');
  assert.ok(3 / 1 !== 4 / 2);                                     // picTrap "3/1 ≠ 4/2"
  assert.ok(1 * 10 !== 2 * 9);                                    // picTrap "1 · 10 ≠ 2 · 9"
  assert.equal(10 / 1, 10); assert.equal(9 / 2, 4.5);             // check c-neither: y/x is 10, 4.5, ...
  assert.deepEqual(eleven.map((p) => p[0] * p[1]), [10, 18, 24, 28]);
});

test('facts: the ratio rule, direct 2/3 = 6/9 and inverse 2/3 = 4/6', () => {
  assert.equal(m.solveDirect(2, 6, 3), 9);
  assert.equal(m.solveInverse(2, 6, 3), 4);
  assert.ok(Math.abs(2 / 3 - 4 / 6) < 1e-12);
  assert.ok(Math.abs(2 / 3 - 6 / 9) < 1e-12);
  assert.equal(m.classify([[2, 6], [3, 9]]), 'direct');
  assert.equal(m.classify([[2, 6], [3, 4]]), 'inverse');
});

test('facts: sharing 60 in 4 : 6 gives x = 24, y = 36 (one part is 60 : 10 = 6)', () => {
  const unit = 60 / (4 + 6);
  assert.equal(unit, 6);
  assert.equal(4 * unit, 24); assert.equal(6 * unit, 36);
  assert.equal(24 / 4, 36 / 6);
  assert.equal(24 + 36, 60);
});

/* ============================================================ answers agree with the model */
test('hook: 3 days (index 1) is the inverse answer; the other options are the direct / unchanged answers', () => {
  const h = S.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  const days = h.options.map((o) => num(o.text.vi));
  assert.deepEqual(plain(days), [m.solveDirect(4, 6, 8), m.solveInverse(4, 6, 8), 6]);
  assert.equal(days[h.answer], 3);
  assert.deepEqual(plain(days.map((d, i) => i === h.answer ? 0 : d)), [12, 0, 6]);
  assert.deepEqual(plain(h.options.map((o) => num(o.text.en))), plain(days));
  assert.match(h.reveal.vi, /4 × 6 = 24/); assert.match(h.reveal.vi, /8 × 3 = 24/);
  assert.match(h.reveal.en, /4 × 6 = 24/); assert.match(h.reveal.en, /8 × 3 = 24/);
});

test('check c-coef: x = 4, y = 10 gives a = 2.5 (not 0.4 or 40)', () => {
  const q = C('c-coef');
  const a = m.coefficient([[4, 10], [8, 20]], 'direct');
  assert.equal(a, 2.5);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(num(correct(q)[0].text.vi), a); assert.equal(num(correct(q)[0].text.en), a);
  assert.equal(correct(q)[0].text.vi, 'a = 2,5'); assert.equal(correct(q)[0].text.en, 'a = 2.5');
  const wrong = q.options.filter((o) => !o.correct).map((o) => num(o.text.en)).sort((x, y) => x - y);
  assert.deepEqual(plain(wrong), [4 / 10, 4 * 10]);
  wrong.forEach((v) => assert.notEqual(v, a));
  assert.equal(2.5 * 4, 10);
});

test('check c-neither: the table figure is x 1-4, y 10-7, products 10, 18, 24, 28, answer "neither" (index 0)', () => {
  const q = C('c-neither');
  const pairs = pairsOf([1, 2, 3, 4], [10, 9, 8, 7]);
  assert.equal(m.classify(pairs), 'neither');
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /^Neither/); assert.match(correct(q)[0].text.vi, /^Không phải cả hai/);
  assert.match(correct(q)[0].feedback.vi, /10, 18, 24, 28/); assert.match(correct(q)[0].feedback.en, /10, 18, 24, 28/);
  assert.deepEqual(plain(pairs.map((p) => p[0] * p[1])), [10, 18, 24, 28]);
  assert.deepEqual(plain(q.options.map((o) => o.text.en).sort()), ['Directly proportional', 'Inversely proportional', 'Neither']);
});

test('check c-speed: 40 km/h for 3 h, at 60 km/h it takes 2 h; distractors are the direct answer and a subtraction', () => {
  const q = C('c-speed');
  const t = m.solveInverse(40, 3, 60);
  assert.equal(t, 2);
  assert.equal(correct(q).length, 1);
  assert.equal(num(correct(q)[0].text.vi), t); assert.equal(num(correct(q)[0].text.en), t);
  const wrong = q.options.filter((o) => !o.correct).map((o) => num(o.text.en)).sort((x, y) => x - y);
  assert.deepEqual(plain(wrong), [1, m.solveDirect(40, 3, 60)]);
  assert.equal(m.solveDirect(40, 3, 60), 4.5);
  wrong.forEach((v) => assert.notEqual(v, t));
  assert.equal(40 * 3, 60 * t);
  assert.equal(correct(q)[0].text.vi, '2 giờ');
  assert.ok(q.options.some((o) => o.text.vi === '4,5 giờ' && o.text.en === '4.5 hours'));
});

test('practice p-error: 3 pumps in 8 h, 6 pumps take 4 h (Minh\'s 16 and 8 + 3 = 11 are wrong)', () => {
  const q = P('p-error');
  assert.equal(m.solveInverse(3, 8, 6), 4);
  assert.equal(m.solveDirect(3, 8, 6), 16);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(num(correct(q)[0].text.en), 4); assert.equal(num(correct(q)[0].text.vi), 4);
  assert.match(correct(q)[0].feedback.vi, /t = 4 giờ/);
  assert.match(q.prompt.vi, /16 giờ/);
  assert.equal(8 + 3, 11); assert.match(q.options[2].text.vi, /11 giờ/);
  assert.match(q.options[1].text.vi, /đúng/);
  assert.notEqual(m.solveInverse(3, 8, 6), 16); assert.notEqual(m.solveInverse(3, 8, 6), 11);
});

test('practice p-connect: x = 3, y = 12, find y at x = 5 -> 20 by 12/3 = y/5', () => {
  const q = P('p-connect');
  assert.equal(m.solveDirect(3, 12, 5), 20);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.vi, /3y = 60, y = 20/);
  assert.match(correct(q)[0].text.en, /3y = 60, y = 20/);
  assert.equal(3 * 20, 12 * 5);
  // the wrong option is the inverse rule: 3 · 12 = 5 · y -> 7.2
  assert.equal(m.solveInverse(3, 12, 5), 7.2);
  assert.match(q.options[1].text.vi, /y = 7,2/); assert.match(q.options[1].text.en, /y = 7\.2/);
  assert.notEqual(m.solveInverse(3, 12, 5), 20);
  // the third option's equation: 12/3 = 5/y gives 12y = 15
  assert.match(q.options[2].text.vi, /12y = 15/);
});

test('practice p-share: 90 sweets in 4 : 5, group B gets 50; common errors 40, 45, 10 are not 50', () => {
  const q = P('p-share');
  const b = m.solveDirect(9, 90, 5);
  assert.equal(b, 50);
  assert.equal(q.answer, b);
  assert.equal(q.tolerance, 0);
  assert.equal(b + m.solveDirect(9, 90, 4), 90);
  const vals = q.commonErrors.map((e) => e.value).sort((x, y) => x - y);
  assert.deepEqual(plain(vals), [10, 40, 45]);
  assert.equal(m.solveDirect(9, 90, 4), 40);                 // group A's share
  assert.equal(90 / 2, 45); assert.equal(90 / 9, 10);
  vals.forEach((v) => assert.notEqual(v, q.answer));
  assert.equal(m.classify([[4, 40], [5, 50]]), 'direct');
  assert.match(q.explain.vi, /40 cái, nhóm B được 50/);
});

test('practice p-pumps: 6 children in 20 minutes, 4 children take 30; common errors 40/3 and 22 are not 30', () => {
  const q = P('p-pumps');
  const t = m.solveInverse(6, 20, 4);
  assert.equal(t, 30);
  assert.equal(q.answer, t);
  assert.equal(q.tolerance, 0);
  assert.equal(6 * 20, 120);
  assert.equal(q.commonErrors.length, 2);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  const direct = m.solveDirect(6, 20, 4);                    // 20 · 4/6, the direct-rule mistake
  assert.ok(q.commonErrors.some((e) => Math.abs(e.value - direct) < 1e-3));
  assert.ok(q.commonErrors.some((e) => e.value === 20 + 2));
  assert.ok(q.answer > 20);                                  // fewer people take longer
});

test('practice p-ratio: inverse with x1/x2 = 2/5 gives y1/y2 = 5/2 (checked on real tables)', () => {
  const q = P('p-ratio');
  [6, 12, 30].forEach((a) => {
    const x1 = 2, x2 = 5;
    const y1 = a / x1, y2 = a / x2;
    assert.ok(Math.abs(y1 / y2 - 5 / 2) < 1e-9, 'a=' + a);
    assert.equal(m.classify([[x1, y1], [x2, y2]]), 'inverse');
  });
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(correct(q)[0].text.vi, '5/2'); assert.equal(correct(q)[0].text.en, '5/2');
  const wrong = q.options.filter((o) => !o.correct);
  assert.equal(wrong[0].text.vi, '2/5');                      // the direct ratio
  assert.match(wrong[1].text.vi, /Chưa tính được/);
});

test('practice p-swap: y = 4x gives x = (1/4)y; the inverse swap would keep 4', () => {
  const q = P('p-swap');
  const direct = m.table('direct', 4, [1, 2, 3]).map((r) => [r.y, r.x]);     // roles swapped
  assert.equal(m.classify(direct), 'direct');
  assert.equal(m.coefficient(direct, 'direct'), 0.25);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(correct(q)[0].text.vi, '1/4'); assert.equal(correct(q)[0].text.en, '1/4');
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(['4', '−4', '-4'].includes(o.text.vi) || ['4', '-4'].includes(o.text.en)));
  // for inverse proportion the constant really is unchanged under a swap
  const inv = m.table('inverse', 12, [1, 2, 3]);
  assert.equal(m.coefficient(inv.map((r) => [r.y, r.x]), 'inverse'), m.coefficient(inv.map((r) => [r.x, r.y]), 'inverse'));
});

test('practice p-whatif: x tripled in an inverse table, y is divided by 3', () => {
  const q = P('p-whatif');
  [6, 12, 24].forEach((a) => {
    const y1 = m.inverseY(a, 1), y3 = m.inverseY(a, 3);
    assert.ok(Math.abs(y1 / y3 - 3) < 1e-4);
  });
  assert.equal(m.inverseY(12, 1), 12); assert.equal(m.inverseY(12, 3), 4);      // the feedback example
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /divided by 3/);
});

test('practice p-classify: each item sits in the bucket the model gives for a matching table', () => {
  const q = P('p-classify');
  assert.deepEqual(plain(q.buckets.map((b) => b.id)), ['direct', 'inverse', 'neither']);
  assert.equal(q.items.length, 6);
  const xs = [1, 2, 3, 4];
  const table = {
    'notebooks': xs.map((x) => [x, 6 * x]),                 // money = price · number
    'perimeter': xs.map((x) => [x, 4 * x]),                 // P = 4 · side
    'speed': xs.map((x) => [x, 12 / x]),                    // v · t = distance
    'people': xs.map((x) => [x, 24 / x]),                   // people · days = job
    'age': [[7, 120], [10, 140], [14, 165]],                // grows, but not in proportion
    'pages': xs.map((x) => [x, 11 - x])                     // pages read + left = 11
  };
  const want = { notebooks: 'direct', perimeter: 'direct', speed: 'inverse', people: 'inverse', age: 'neither', pages: 'neither' };
  const key = ['notebooks', 'perimeter', 'speed', 'people', 'age', 'pages'];
  q.items.forEach((it, i) => {
    assert.equal(it.bucket, want[key[i]], key[i]);
    assert.equal(m.classify(table[key[i]]), it.bucket, key[i]);
    assert.ok(it.feedback.vi && it.feedback.en);
  });
  ['direct', 'inverse', 'neither'].forEach((b) => assert.ok(q.items.filter((i) => i.bucket === b).length >= 2));
});

test('apply a-beans: 24 kg, 2 kg bags give 12 bags, 3 kg bags give 8 (18 and 11 are wrong)', () => {
  const q = A('a-beans');
  assert.equal(2 * 12, 24);
  assert.equal(m.solveInverse(2, 12, 3), 8);
  assert.equal(m.solveDirect(2, 12, 3), 18);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(num(correct(q)[0].text.vi), 8); assert.equal(num(correct(q)[0].text.en), 8);
  const wrong = q.options.filter((o) => !o.correct).map((o) => num(o.text.en));
  assert.deepEqual(plain(wrong), [18, 11]);
  assert.equal(12 - 1, 11); assert.ok(3 * 11 > 24);
  wrong.forEach((v) => assert.notEqual(v, 8));
});

test('apply a-bike: 4 km/h for 45 min, 12 km/h takes 15 min (135 and 37 are wrong)', () => {
  const q = A('a-bike');
  assert.equal(m.solveInverse(4, 45, 12), 15);
  assert.equal(m.solveDirect(4, 45, 12), 135);
  assert.equal(45 - (12 - 4) , 37);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.equal(num(correct(q)[0].text.vi), 15); assert.equal(num(correct(q)[0].text.en), 15);
  const wrong = q.options.filter((o) => !o.correct).map((o) => num(o.text.en));
  assert.deepEqual(plain(wrong), [135, 37]);
  wrong.forEach((v) => assert.notEqual(v, 15));
  assert.equal(45 / 15, 3);
});

test('apply a-lemon: 3 lemons per 2 litres, 6 litres need 9; errors 7 (adding) and 4 (flipped) are not 9', () => {
  const q = A('a-lemon');
  const y = m.solveDirect(2, 3, 6);
  assert.equal(y, 9);
  assert.equal(q.answer, y);
  assert.equal(q.tolerance, 0);
  assert.equal(m.classify([[2, 3], [6, y]]), 'direct');
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value).sort((a, b) => a - b)), [4, 7]);
  assert.equal(3 + (6 - 2), 7); assert.equal(6 * 2 / 3, 4);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
});

test('apply a-taxi: fare 15x + 10 is not proportional, 25/1 != 40/2', () => {
  const q = A('a-taxi');
  const fare = (x) => 15 * x + 10;
  assert.equal(fare(1), 25); assert.equal(fare(2), 40);
  assert.equal(m.classify([[1, fare(1)], [2, fare(2)], [3, fare(3)]]), 'neither');
  assert.notEqual(fare(1) / 1, fare(2) / 2);
  assert.notEqual(fare(1) * 1, fare(2) * 2);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.en, /^No/); assert.match(correct(q)[0].text.vi, /^Không/);
  q.options.filter((o) => !o.correct).forEach((o) => { assert.match(o.text.en, /^Yes/); assert.match(o.text.vi, /^Có/); });
  assert.match(correct(q)[0].feedback.vi, /25\/1 khác 40\/2/);
  // with constant 15 the fare for 1 km would be only 15
  assert.equal(15 * 1, 15); assert.notEqual(15, fare(1));
});

test('every mcq in the lesson has exactly one correct option, three options, and feedback in both languages on each', () => {
  const qs = [C('c-coef'), C('c-neither'), C('c-speed')];
  S.practice.questions.concat(S.apply.questions).filter((q) => q.type === 'mcq').forEach((q) => qs.push(q));
  assert.ok(qs.length >= 11);
  qs.forEach((q) => {
    assert.equal(correct(q).length, 1, q.id);
    assert.equal(q.options.length, 3, q.id);
    q.options.forEach((o) => { assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id); assert.ok(o.text.vi && o.text.en, q.id); });
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3, q.id);
  });
});

test('numeric questions: the answer is not among the common errors, and each error has feedback', () => {
  ['p-share', 'p-pumps'].forEach((id) => { const q = P(id); check(q); });
  check(A('a-lemon'));
  function check(q) {
    assert.equal(q.type, 'numeric');
    q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer, q.id); assert.ok(e.feedback.vi && e.feedback.en, q.id); });
    assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length, q.id);
    assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en && q.explain.vi && q.explain.en);
  }
});

/* ============================================================ pictures: rendered and counted */
test('hook figure: 4 workers over 6 calendar sheets, 8 workers over a "?"', () => {
  const svg = S.hook.figure.svg;
  assert.equal(count(svg, /fill="#f59e0b" stroke="#92400e"/g), 12);               // helmets
  const bodies = rects(svg).filter((r) => r.width === '14' && r.height === '15');
  assert.equal(bodies.length, 12);
  const blue = bodies.filter((r) => r.fill === '#2563eb'), orange = bodies.filter((r) => r.fill === '#ea580c');
  assert.equal(blue.length, 4); assert.equal(orange.length, 8);
  blue.forEach((r) => assert.ok(Number(r.y) < 100)); orange.forEach((r) => assert.ok(Number(r.y) > 150));
  const days = rects(svg).filter((r) => r.fill === '#dc2626' && r.width === '24' && r.height === '7');
  assert.equal(days.length, 6);
  const t = texts(svg);
  ['4', '8', '6 ngày', '6 days', '?', 'ngày', 'days'].forEach((s) => assert.ok(t.includes(s), s));
  // the numbers in the picture are the numbers of the problem: 4 workers, 6 days, 8 workers -> 3 days
  assert.equal(m.solveInverse(blue.length, days.length, orange.length), 3);
  assert.equal(blue.length * days.length, 24);
  assert.equal(orange.length * m.solveInverse(blue.length, days.length, orange.length), 24);
  assert.equal(S.hook.options[S.hook.answer].text.vi.match(/\d+/)[0], '3');
});

test('notebook figure: bars 6, 12, 18 (heights 36·n), 6 notebooks drawn', () => {
  const svg = chain('Tỉ lệ thuận')[0].svg;
  const bars = withFill(svg, '#bfdbfe');
  assert.equal(bars.length, 3);
  assert.deepEqual(plain(bars.map((b) => Number(b.height))), [36, 72, 108]);
  bars.forEach((b, i) => assert.equal(Number(b.height), 36 * (i + 1)));
  bars.forEach((b) => assert.equal(Number(b.y) + Number(b.height), 150));         // all stand on the axis
  const t = texts(svg);
  ['6', '12', '18'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(t.includes('1 quyển') && t.includes('2 quyển') && t.includes('3 quyển'));
  assert.ok(t.includes('1 book') && t.includes('2 books') && t.includes('3 books'));
  const books = rects(svg).filter((r) => r.width === '16' && r.height === '21');
  assert.equal(books.length, 6);                                                  // 1 + 2 + 3
  // bar height / price: the heights are proportional to the labels
  assert.deepEqual(plain(bars.map((b) => Number(b.height) / 6)), [6, 12, 18]);
  // dashed marks cut each bar into n pieces of 36 (0 + 1 + 2 lines)
  assert.equal(lines(svg).filter((l) => l['stroke-dasharray'] === '5 4').length, 3);
});

test('direct table figures: x 1, 2, 3 and y 6, 12, 18, arrows x2 and x3 on both rows; ratio row 6, 6, 6', () => {
  const tab = chain('Tỉ lệ thuận')[1].svg;
  const t = texts(tab);
  ['1', '2', '3', '6', '12', '18'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(t.filter((s) => s === '×2').length, 2); assert.equal(t.filter((s) => s === '×3').length, 2);
  assert.ok(t.includes('x (quyển)') && t.includes('x (books)'));
  const rows = m.table('direct', 6, [1, 2, 3]);
  assert.deepEqual(plain(rows.map((r) => r.y)), [6, 12, 18]);
  // same-way arrows on the y row: the two lower arrow paths end to the right of where they start
  const ratio = chain('Tỉ lệ thuận')[2].svg;
  const tr = texts(ratio);
  assert.equal(tr.filter((s) => s === '6').length, 4);   // y row cell "6" + three ratio cells
  assert.ok(tr.includes('y/x') && tr.includes('6/1 = 12/2 = 18/3 = 6') && tr.includes('y = 6x'));
  assert.equal(tr.filter((s) => s === '12').length, 1); assert.equal(tr.filter((s) => s === '18').length, 1);
  assert.equal(6 / 1, 12 / 2); assert.equal(12 / 2, 18 / 3);
  const def = chain('Tỉ lệ thuận')[3].svg;
  const td = texts(def);
  assert.ok(td.includes('y = a · x') && td.includes('x = (1/a) · y') && td.includes('y = 6x  ⇔  x = (1/6) · y'));
});

test('inverse rectangle figure: 12×1, 6×2, 4×3, each exactly 12 unit squares, drawn to scale', () => {
  const svg = chain('Tỉ lệ nghịch')[0].svg;
  const cells = gridCells(svg, '#fed7aa');
  assert.equal(cells.length, 3);
  assert.deepEqual(plain(cells.map((c) => [c.w, c.h])), [[12, 1], [6, 2], [4, 3]]);
  cells.forEach((c) => assert.equal(c.cells, 12));
  cells.forEach((c) => { assert.equal(c.px[0] / c.w, 20); assert.equal(c.px[1] / c.h, 20); });   // the same unit square (20 px)
  cells.forEach((c) => assert.equal(c.px[0] * c.px[1], 12 * 400));
  const t = texts(svg);
  ['1 × 12', '2 × 6', '3 × 4'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(t.includes('cả ba hình đều có 12 ô vuông') && t.includes('each shape has 12 unit squares'));
  // as (width, length): the shapes have widths 1, 2, 3 and lengths 12, 6, 4 -> product 12
  [[1, 12], [2, 6], [3, 4]].forEach((p) => assert.equal(p[0] * p[1], 12));
});

test('inverse table figures: x 1, 2, 3 and y 12, 6, 4; x·y row 12, 12, 12', () => {
  const tab = chain('Tỉ lệ nghịch')[1].svg;
  const t = texts(tab);
  ['1', '2', '3', '12', '6', '4'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(t.filter((s) => s === '×2').length, 2); assert.equal(t.filter((s) => s === '×3').length, 2);
  const rows = m.table('inverse', 12, [1, 2, 3]);
  assert.deepEqual(plain(rows.map((r) => r.y)), [12, 6, 4]);
  const prod = chain('Tỉ lệ nghịch')[2].svg;
  const tp = texts(prod);
  assert.equal(tp.filter((s) => s === '12').length, 4);  // y row 12 plus three product cells
  assert.ok(tp.includes('x · y') && tp.includes('2 · 6 = 3 · 4 = 1 · 12 = 12') && tp.includes('xy = 12'));
  const def = chain('Tỉ lệ nghịch')[3].svg;
  const td = texts(def);
  assert.ok(td.includes('y = a/x') && td.includes('x = a/y') && td.includes('y = 12/x  ⇔  xy = 12'));
});

test('check figure: x 1-4, y 10-7, arrows up (green) and down (red); the products are 10, 18, 24, 28', () => {
  const svg = C('c-neither').figure.svg;
  const t = texts(svg);
  ['1', '2', '3', '4', '10', '9', '8', '7', 'tăng', 'goes up', 'giảm', 'goes down'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(svg.includes('stroke="#15803d"') && svg.includes('stroke="#dc2626"'));
  assert.ok(C('c-neither').figure.alt.vi && C('c-neither').figure.alt.en);
  assert.equal(m.classify([[1, 10], [2, 9], [3, 8], [4, 7]]), 'neither');
});

test('solve figures: 30/5 = y/8 -> 48; 8 · y = 4 · 6 -> 3; 60 in 4 : 6 -> 10 parts of 6 -> 24 and 36', () => {
  const items = chain('Giải toán');
  const dir = texts(items[0].svg);
  ['5', '8', '30', '?', 'y', '5 · y = 30 · 8', 'y = 240 : 5 = 48'].forEach((s) => assert.ok(dir.includes(s), s));
  assert.equal(m.solveDirect(5, 30, 8), 48); assert.equal(30 * 8, 240); assert.equal(240 / 5, 48);

  const inv = texts(items[1].svg);
  ['4', '8', '6', '?', '8 · y = 4 · 6', '8 · y = 24', 'y = 24 : 8 = 3'].forEach((s) => assert.ok(inv.includes(s), s));
  assert.equal(m.solveInverse(4, 6, 8), 3); assert.equal(4 * 6, 24);

  const sh = items[2].svg;
  const cells = rects(sh).filter((r) => r.width === '30' && r.height === '40');
  assert.equal(cells.length, 10);
  assert.equal(cells.filter((r) => r.fill === '#bfdbfe').length, 4);
  assert.equal(cells.filter((r) => r.fill === '#fed7aa').length, 6);
  const ts = texts(sh);
  assert.equal(ts.filter((s) => s === '6').length, 10);                         // 6 in every part
  ['x/4 = y/6 = 60/10 = 6', 'x = 4 · 6 = 24', 'y = 6 · 6 = 36'].forEach((s) => assert.ok(ts.includes(s), s));
  assert.equal(60 / 10, 6); assert.equal(4 * 6 + 6 * 6, 60);
  assert.equal(m.solveDirect(10, 60, 4), 24); assert.equal(m.solveDirect(10, 60, 6), 36);

  const rat = texts(items[3].svg);
  ['x₁/x₂ = y₁/y₂', 'x₁/x₂ = y₂/y₁', '2/3 = 6/9', '2/3 = 4/6', 'thuận', 'nghịch', 'direct', 'inverse'].forEach((s) => assert.ok(rat.includes(s), s));
  assert.equal(m.solveDirect(2, 6, 3), 9); assert.equal(m.solveInverse(2, 6, 3), 4);
});

test('key-point figures: ratio rows, product rows, both-arrow tables, the traps and the two formulas', () => {
  const kp = S.summary.keyPoints;
  assert.equal(kp.length, 5);
  assert.ok(texts(kp[0].svg).includes('y = 6x'));
  assert.ok(texts(kp[1].svg).includes('xy = 12'));
  const both = texts(kp[2].svg);
  assert.equal(both.filter((s) => s === '×2').length, 4);
  ['thuận: cùng chiều', 'direct: same way', 'nghịch: ngược chiều', 'inverse: opposite way'].forEach((s) => assert.ok(both.includes(s), s));
  assert.ok(m.classify([[1, 3], [2, 6]]) === 'direct' && m.classify([[1, 6], [2, 3]]) === 'inverse');
  const trap = texts(kp[3].svg);
  ['y = x + 2', '3/1 ≠ 4/2', 'y = 11 − x', '1 · 10 ≠ 2 · 9'].forEach((s) => assert.ok(trap.includes(s), s));
  assert.equal(m.classify([[1, 3], [2, 4]]), 'neither'); assert.equal(m.classify([[1, 10], [2, 9]]), 'neither');
  const both2 = texts(kp[4].svg);
  ['x₁y₁ = x₂y₂', 'y₁', 'y₂', 'x₁', 'x₂'].forEach((s) => assert.ok(both2.includes(s), s));
});

test('summary figure: three bars 1:2:3 on the left, rectangles 12×1, 6×2, 4×3 on the right, two crossed traps', () => {
  const svg = S.summary.figure.svg;
  const bars = withFill(svg, '#bfdbfe');
  assert.equal(bars.length, 3);
  assert.deepEqual(plain(bars.map((b) => Number(b.height) / Number(bars[0].height))), [1, 2, 3]);
  const cells = gridCells(svg, '#fed7aa');
  assert.equal(cells.length, 3);
  assert.deepEqual(plain(cells.map((c) => [c.w, c.h])), [[12, 1], [6, 2], [4, 3]]);
  cells.forEach((c) => assert.equal(c.cells, 12));
  const t = texts(svg);
  ['y = ax', 'y/x = a', 'y = a/x', 'xy = a', 'y = x + 2', 'y = 11 − x'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(count(svg, /stroke="#dc2626" stroke-width="5"/g), 2);
  assert.ok(svg.includes('TỈ LỆ THUẬN') && svg.includes('TỈ LỆ NGHỊCH') && svg.includes('DIRECT PROPORTION') && svg.includes('INVERSE PROPORTION'));
});

test('apply figure: 24 kg in 12 bags of 2 kg, then ? bags of 3 kg -> 8', () => {
  const svg = S.apply.figure.svg;
  assert.equal(count(svg, /fill="#fcd34d" stroke="#92400e"/g), 12);
  assert.equal(count(svg, /fill="#fdba74" stroke="#92400e"/g), 1);
  const t = texts(svg);
  ['12 túi × 2 kg', '12 bags × 2 kg', '? túi × 3 kg', '? bags × 3 kg', '× ?'].forEach((s) => assert.ok(t.includes(s), s));
  assert.ok(t.some((s) => /24 kg/.test(s)));
  assert.equal(12 * 2, 24);
  assert.equal(m.solveInverse(2, 12, 3), 8);
  assert.equal(num(correct(A('a-beans'))[0].text.vi), 8);
});

test('every picture in the lesson is a well-formed svg with an alt text in both languages', () => {
  const figs = [S.hook.figure, S.summary.figure, S.apply.figure, C('c-neither').figure];
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => b.items.forEach((i) => figs.push(i)));
  S.summary.keyPoints.forEach((k) => figs.push(k));
  assert.ok(figs.length >= 17);
  figs.forEach((f) => {
    assert.match(f.svg, /^<svg viewBox="0 0 \d+ \d+" xmlns=/);
    assert.ok(f.svg.endsWith('</svg>'));
    assert.equal(count(f.svg, /<svg/g), 1);
    assert.ok(!/NaN|undefined|Infinity/.test(f.svg), 'bad number in svg');
    assert.ok(f.alt && f.alt.vi && f.alt.en);
  });
});

/* ============================================================ both languages and structure */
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
  assert.ok(seen >= 6, 'decimals found: ' + seen);
});

test('decimals in the answers: 2,5 / 2.5, 4,5 / 4.5, 7,2 / 7.2 and the model formats them the same way', () => {
  assert.equal(C('c-coef').options[0].text.vi, 'a = 2,5'); assert.equal(C('c-coef').options[0].text.en, 'a = 2.5');
  assert.equal(C('c-coef').options[1].text.vi, 'a = 0,4'); assert.equal(C('c-coef').options[1].text.en, 'a = 0.4');
  assert.equal(C('c-speed').options[1].text.vi, '4,5 giờ'); assert.equal(C('c-speed').options[1].text.en, '4.5 hours');
  assert.equal(m.fmt(2.5, 'vi'), '2,5'); assert.equal(m.fmt(2.5, 'en'), '2.5');
  assert.equal(m.fmt(m.solveDirect(40, 3, 60), 'vi'), '4,5'); assert.equal(m.fmt(m.solveDirect(40, 3, 60), 'en'), '4.5');
  assert.equal(m.fmt(m.solveInverse(3, 12, 5), 'vi'), '7,2'); assert.equal(m.fmt(m.solveInverse(3, 12, 5), 'en'), '7.2');
  assert.equal(m.fmt(m.coefficient([[4, 10], [8, 20]], 'direct'), 'vi'), '2,5');
  assert.equal(m.fmt(4 / 10, 'vi'), '0,4'); assert.equal(m.fmt(4 / 10, 'en'), '0.4');
  assert.ok(P('p-connect').options[1].text.vi.includes('7,2') && P('p-connect').options[1].text.en.includes('7.2'));
});

test('lesson structure: id, prerequisite link to m7-proportion, a connect question, widget id, tasks', () => {
  assert.equal(L.id, ID);
  assert.ok(L.summary.vi && L.summary.en);
  assert.equal(S.summary.links[0].lesson, 'm7-proportion');
  assert.ok(S.summary.links[0].note.vi && S.summary.links[0].note.en);
  assert.ok(S.practice.questions.some((q) => q.kind === 'connect'));
  assert.equal(S.explore.widget, 'm7-proportional/table-lab');
  assert.ok(KL.widgets[S.explore.widget]);
  assert.deepEqual(plain(S.explore.tasks.map((t) => t.id)), ['direct', 'inverse', 'double', 'guess']);
  assert.ok(S.review.cards.length >= 8);
  const ids = S.practice.questions.map((q) => q.id).concat(S.apply.questions.map((q) => q.id));
  assert.equal(new Set(ids).size, ids.length);
});

test('review cards: the facts on the cards agree with the model', () => {
  const card = (id) => S.review.cards.find((c) => c.id === id);
  assert.match(card('def-direct').back.vi, /y = 6x/); assert.match(card('def-inverse').back.vi, /12 ô vuông/);
  assert.match(card('swap').back.vi, /1\/a/); assert.match(card('swap').back.en, /1\/a/);
  assert.match(card('myth-workers').back.vi, /4 · 6 = 8 · y/); assert.match(card('myth-workers').back.vi, /3 ngày/);
  assert.equal(m.solveInverse(4, 6, 8), 3);
  S.review.cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
});

/* ---- open-source ideas, batch 2 (08/12/2026): two apple price lists, only one keeps y : x constant ---- */
test('lesson version 6; apply has 5 questions with m7-prop-apply-apple-table after a-lemon, then the own-words a-own', () => {
  assert.equal(L.version, 6);
  const ids = S.apply.questions.map((q) => q.id);
  assert.deepEqual(plain(ids), ['a-beans', 'a-bike', 'a-lemon', 'm7-prop-apply-apple-table', 'a-taxi', 'a-own']);
  assert.equal(S.practice.questions.length, 8);
});

test('apply m7-prop-apply-apple-table: stall A is 35k/kg in every column, stall B is not', () => {
  const q = A('m7-prop-apply-apple-table');
  const a = [[2, 70], [4, 140], [6, 210]], b = [[2, 70], [4, 130], [6, 190]];
  assert.equal(m.classify(a), 'direct');
  assert.equal(m.classify(b), 'neither');
  a.forEach(([x, y]) => assert.equal(y / x, 35));
  assert.equal(130 / 4, 32.5);
  assert.equal(correct(q).length, 1);
  assert.equal(q.options.indexOf(correct(q)[0]), 0);
  assert.match(correct(q)[0].text.vi, /35/);
  const svg = q.figure.svg;
  ['2 kg → 70k', '4 kg → 140k', '6 kg → 210k', '4 kg → 130k', '6 kg → 190k'].forEach((t) => assert.ok(texts(svg).includes(t), t));
  assert.ok(/Minh hoạ/.test(svg));
  assert.match(svg, /viewBox="0 0 400 /);
});

test('luật 91: chữ trong các ô SVG không tràn chiều rộng khung', () => {
  const numA = (t, k) => { const m2 = new RegExp(k + '="([\\d.]+)"').exec(t); return m2 ? parseFloat(m2[1]) : null; };
  const svgs = [];
  (function walk(o, p) {
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) svgs.push({ p, svg: o }); }
    else if (o && typeof o === 'object') for (const k in o) walk(o[k], p + '.' + k);
  })(L, 'L');
  svgs.forEach(({ p, svg }) => {
    const rs = (svg.match(/<rect\b[^>]*>/g) || []).map((t) => ({
      x: numA(t, 'x') || 0, y: numA(t, 'y') || 0, w: numA(t, 'width') || 0, h: numA(t, 'height') || 0
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 390);
    const re = /<text\b([^>]*)>([^<]*)<\/text>/g;
    let m2;
    while ((m2 = re.exec(svg)) !== null) {
      const attrs2 = m2[1], content = m2[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      if (!content) continue;
      const x = numA(attrs2, 'x'), y = numA(attrs2, 'y'), fs = numA(attrs2, 'font-size') || 18;
      if (x === null || y === null) continue;
      const box = rs.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 8)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) continue;
      const est = content.length * 0.55 * fs * (/class="en"/.test(attrs2) ? 0.8 : 1);
      assert.ok(est < box.w - 10, `${p}: "${content}" (${est.toFixed(1)}px) >= ${box.w - 10}px`);
    }
  });
});
