/* Pure model, factor-tree and column figures, answer facts and the widget run for the m6-primes lesson (Toán 6, Số nguyên tố).
 * Expected values are worked out here from the maths (own trial division, own factor trees), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm6-primes';
const WIDGET = 'm6-primes/prime-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const plain = (x) => JSON.parse(JSON.stringify(x));

/* ---- independent reference maths ---- */
const refDivisors = (n) => { const o = []; for (let d = 1; d <= n; d++) if (n % d === 0) o.push(d); return o; };
const refPrime = (n) => n >= 2 && refDivisors(n).length === 2;
const refPrimes = (max) => { const o = []; for (let n = 2; n <= max; n++) if (refPrime(n)) o.push(n); return o; };
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const toSup = (k) => String(k).split('').map((c) => SUPS[Number(c)]).join('');
/** "2³ · 3²" -> [[2,3],[3,2]] */
function parseFactors(s) {
  return s.split('·').map((t) => {
    const mm = t.trim().match(/^(\d+)([⁰¹²³⁴⁵⁶⁷⁸⁹]*)$/);
    assert.ok(mm, 'factor text ' + t);
    const k = mm[2] ? Number([...mm[2]].map((c) => SUPS.indexOf(c)).join('')) : 1;
    return [Number(mm[1]), k];
  });
}
const valueOf = (list) => list.reduce((a, [p, k]) => a * p ** k, 1);
const P = {}; steps.practice.questions.forEach((q) => { P[q.id] = q; });
const A = {}; steps.apply.questions.forEach((q) => { A[q.id] = q; });
const blocks = steps.why.blocks;
const C = {}; blocks.forEach((b) => { if (b.type === 'check') C[b.question.id] = b.question; });
const chains = blocks.filter((b) => b.type === 'chain');
const correctOf = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has exactly one correct option'); return c[0]; };

/* ============================================================ model */
test('model: isPrime agrees with trial division for 0..200 (and rejects non-integers)', () => {
  for (let n = 0; n <= 200; n++) assert.equal(m.isPrime(n), refPrime(n), 'isPrime(' + n + ')');
  assert.equal(m.isPrime(-7), false);
  assert.equal(m.isPrime(2.5), false);
  assert.equal(m.isPrime('7'), false);
  assert.equal(m.isPrime(97), true);
  assert.equal(m.isPrime(91), false);
});

test('model: kind is neither for 0 and 1, prime for 2 and 97, composite for 9, 51, 91, 111', () => {
  assert.equal(m.kind(0), 'neither');
  assert.equal(m.kind(1), 'neither');
  assert.equal(m.kind(2), 'prime');
  assert.equal(m.kind(97), 'prime');
  for (const n of [4, 9, 51, 91, 111]) assert.equal(m.kind(n), 'composite', String(n));
  for (let n = 0; n <= 200; n++) {
    const expected = n < 2 ? 'neither' : refDivisors(n).length === 2 ? 'prime' : 'composite';
    assert.equal(m.kind(n), expected, 'kind(' + n + ')');
  }
});

test('model: divisors lists every divisor smallest first (12 has six, 13 has two)', () => {
  assert.deepEqual(plain(m.divisors(12)), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(plain(m.divisors(13)), [1, 13]);
  assert.deepEqual(plain(m.divisors(1)), [1]);
  for (let n = 1; n <= 120; n++) assert.deepEqual(plain(m.divisors(n)), refDivisors(n), 'divisors(' + n + ')');
});

test('model: sieve(n) is the list of primes <= n for many n', () => {
  for (const n of [0, 1, 2, 3, 4, 10, 19, 20, 49, 50, 97, 100, 121]) {
    assert.deepEqual(plain(m.sieve(n)), refPrimes(n), 'sieve(' + n + ')');
  }
  assert.equal(m.sieve(100).length, 25);
  assert.equal(m.sieve(50).length, 15);
  assert.equal(m.sieve(19).length, 8);
  assert.deepEqual(plain(m.sieve(20)), [2, 3, 5, 7, 11, 13, 17, 19]);
  assert.deepEqual(plain(m.sieve(100)).slice(-4), [79, 83, 89, 97]);
});

test('model: factorize multiplies back to n and uses only primes in increasing order (2..300)', () => {
  for (let n = 2; n <= 300; n++) {
    const f = plain(m.factorize(n));
    assert.equal(valueOf(f), n, 'product of factorize(' + n + ')');
    f.forEach(([p, k], i) => {
      assert.ok(refPrime(p), p + ' is prime in factorize(' + n + ')');
      assert.ok(Number.isInteger(k) && k >= 1, 'exponent of ' + p + ' in ' + n);
      if (i > 0) assert.ok(f[i - 1][0] < p, 'strictly increasing primes for ' + n);
    });
    if (refPrime(n)) assert.deepEqual(f, [[n, 1]], 'a prime is its own factorization');
  }
  assert.deepEqual(plain(m.factorize(60)), [[2, 2], [3, 1], [5, 1]]);
  assert.deepEqual(plain(m.factorize(72)), [[2, 3], [3, 2]]);
  assert.deepEqual(plain(m.factorize(90)), [[2, 1], [3, 2], [5, 1]]);
  assert.deepEqual(plain(m.factorize(97)), [[97, 1]]);
  assert.deepEqual(plain(m.factorize(1)), []);
  assert.deepEqual(plain(m.factorize(0)), []);
  assert.deepEqual(plain(m.factorize(36)), [[2, 2], [3, 2]]);
});

test('model: formatFactors writes Unicode superscripts joined by " · "', () => {
  assert.equal(m.formatFactors(m.factorize(60)), '2² · 3 · 5');
  assert.equal(m.formatFactors(m.factorize(72)), '2³ · 3²');
  assert.equal(m.formatFactors(m.factorize(90)), '2 · 3² · 5');
  assert.equal(m.formatFactors(m.factorize(97)), '97');
  assert.equal(m.formatFactors([[2, 10], [3, 12]]), '2¹⁰ · 3¹²');
  assert.equal(m.formatFactors([5, 2, 3, 2]), '2² · 3 · 5', 'a flat list is grouped and sorted');
  for (let n = 2; n <= 300; n++) {
    const f = plain(m.factorize(n));
    const expected = f.map(([p, k]) => (k > 1 ? p + toSup(k) : String(p))).join(' · ');
    assert.equal(m.formatFactors(f), expected, 'formatFactors(' + n + ')');
    assert.equal(valueOf(parseFactors(m.formatFactors(f))), n, 'the text of ' + n + ' parses back');
  }
});

test('model: expand, group, product and sup are consistent', () => {
  assert.deepEqual(plain(m.expand([[2, 2], [3, 1]])), [2, 2, 3]);
  assert.deepEqual(plain(m.group([3, 2, 2])), [[2, 2], [3, 1]]);
  assert.equal(m.product([[2, 2], [3, 1], [5, 1]]), 60);
  assert.equal(m.sup(2), '²');
  assert.equal(m.sup(10), '¹⁰');
  for (let n = 2; n <= 200; n++) {
    const f = plain(m.factorize(n));
    assert.deepEqual(plain(m.group(m.expand(f))), f, 'group(expand) of ' + n);
    assert.equal(m.product(f), n);
  }
});

test('model: treeStep reasons are right for many (n, p) pairs', () => {
  assert.deepEqual(plain(m.treeStep(60, 7)), { ok: false, reason: 'not-divisor', rem: 4 });
  assert.equal(m.treeStep(7, 7).reason, 'leaf');
  assert.equal(m.treeStep(60, 4).reason, 'not-prime');
  assert.deepEqual(plain(m.treeStep(60, 2)), { ok: true, left: 2, right: 30, rightPrime: false });
  assert.deepEqual(plain(m.treeStep(6, 3)), { ok: true, left: 3, right: 2, rightPrime: true });
  for (let n = 0; n <= 120; n++) {
    for (const p of [0, 1, 2, 3, 4, 5, 6, 7, 9, 11]) {
      const r = m.treeStep(n, p);
      if (n < 2 || refPrime(n)) { assert.equal(r.ok, false); assert.equal(r.reason, 'leaf', 'leaf ' + n + ',' + p); }
      else if (!refPrime(p)) { assert.equal(r.ok, false); assert.equal(r.reason, 'not-prime', n + ',' + p); }
      else if (n % p !== 0) { assert.equal(r.ok, false); assert.equal(r.reason, 'not-divisor', n + ',' + p); assert.equal(r.rem, n % p, 'remainder ' + n + ',' + p); }
      else {
        assert.equal(r.ok, true, n + ',' + p);
        assert.equal(r.left, p);
        assert.equal(r.right, n / p);
        assert.equal(r.left * r.right, n);
        assert.equal(r.rightPrime, refPrime(n / p), 'rightPrime ' + n + ',' + p);
      }
    }
  }
});

test('model: grow follows presses, stops at the first bad press, and builds the column rows', () => {
  const g = plain(m.grow(60, [5, 3, 2, 2]));
  assert.equal(g.done, true);
  assert.equal(g.rest, 2);
  assert.deepEqual(g.primes, [5, 3, 2]);   // after 5, 3, 2 the rest is 2 (prime): the last press 2 is not needed
  assert.deepEqual(g.rows, [[60, 5], [12, 3], [4, 2], [2, 2], [1, null]]);
  const g2 = plain(m.grow(60, [2, 2, 3, 5]));
  assert.equal(g2.done, true);
  assert.deepEqual(g2.rows, [[60, 2], [30, 2], [15, 3], [5, 5], [1, null]]);
  const g3 = plain(m.grow(60, [7, 2]));
  assert.equal(g3.rest, 60, 'the press 7 does not split 60, so growing stops');
  assert.deepEqual(g3.primes, []);
  assert.equal(g3.done, false);
  const g4 = plain(m.grow(60, [2]));
  assert.equal(g4.rest, 30); assert.equal(g4.done, false);
  assert.equal(plain(m.grow(97, [])).done, true);
  // every order of the primes of n reaches the same grouped result
  for (const n of [24, 36, 48, 54, 60, 72, 84, 90, 100, 105]) {
    const flat = m.expand(m.factorize(n));
    const orders = [flat.slice(), flat.slice().reverse()];
    for (const seq of orders) {
      const r = plain(m.grow(n, seq));
      assert.equal(r.done, true, n + ' ' + seq);
      assert.deepEqual(plain(m.group(r.primes.concat([r.rest]))), plain(m.factorize(n)), n + ' ' + seq);
      assert.equal(r.rows[r.rows.length - 1][0], 1);
      r.rows.slice(0, -2).forEach(([v, p], i) => assert.equal(v / p, r.rows[i + 1][0], 'column row ' + i + ' of ' + n));
    }
  }
});

/* ---- sieve state machine ---- */
test('sieveClick: refuses 1, an already circled prime, a crossed number and an out-of-order number', () => {
  let st = m.sieveStart(100);
  assert.deepEqual(plain(st), { max: 100, circled: [], crossed: {} });
  assert.equal(m.sieveNext(st), 2);
  assert.equal(m.sieveClick(st, 1).result, 'one');
  const early = m.sieveClick(st, 5);
  assert.equal(early.result, 'not-next');
  assert.equal(early.next, 2);
  assert.deepEqual(plain(early.state), plain(st), 'state unchanged by a refused click');
  const r2 = m.sieveClick(st, 2);
  assert.equal(r2.result, 'circle');
  assert.equal(r2.p, 2);
  assert.equal(r2.added.length, 49);
  assert.equal(r2.finished, false);
  st = r2.state;
  assert.equal(m.sieveClick(st, 2).result, 'prime');
  const c = m.sieveClick(st, 4);
  assert.equal(c.result, 'crossed'); assert.equal(c.by, 2);
  assert.equal(m.sieveClick(st, 99).result, 'not-next');
  assert.equal(m.sieveClick(st, 99).next, 3);
  assert.equal(m.sieveClick(st, 9).result, 'not-next', '9 is not crossed yet and is not the smallest');
  assert.equal(m.sieveClick(st, 100).result, 'crossed');
  assert.equal(m.sieveClick(st, 100).by, 2);
  assert.deepEqual(plain(m.sieveStart(100)), { max: 100, circled: [], crossed: {} }, 'a fresh start is independent');
  assert.equal(m.sieveNext(st), 3);
});

test('sieveClick: the full run 2, 3, 5, 7 circles exactly the primes <= 100 and crosses 74 numbers', () => {
  let st = m.sieveStart(100);
  const added = [], finished = [];
  for (const p of [2, 3, 5, 7]) {
    const r = m.sieveClick(st, p);
    assert.equal(r.result, 'circle', 'press ' + p);
    added.push(r.added.length); finished.push(r.finished);
    st = r.state;
  }
  assert.deepEqual(added, [49, 16, 6, 3]);
  assert.deepEqual(finished, [false, false, false, true]);
  assert.ok(m.sieveDone(st));
  assert.equal(m.sieveNext(st), null);
  assert.deepEqual(plain(st.circled).sort((a, b) => a - b), refPrimes(100));
  assert.equal(st.circled.length, 25);
  const keys = Object.keys(st.crossed).map(Number).sort((a, b) => a - b);
  assert.equal(keys.length, 74);
  assert.deepEqual(keys, Array.from({ length: 99 }, (_, i) => i + 2).filter((n) => !refPrime(n)));
  // each number is crossed by its smallest prime factor
  keys.forEach((n) => assert.equal(st.crossed[n], refDivisors(n)[1], 'crossed by ' + n));
  assert.equal(st.crossed[1], undefined, '1 is never crossed by the machine');
  // clicking after the end changes nothing
  assert.equal(m.sieveClick(st, 11).result, 'prime');
  assert.equal(m.sieveClick(st, 91).result, 'crossed');
  assert.equal(m.sieveClick(st, 91).by, 7);
});

test('sieveClick: stops when next^2 > max, for several boards', () => {
  for (const max of [10, 30, 50, 100, 121, 150]) {
    let st = m.sieveStart(max), steps = 0;
    while (!m.sieveDone(st)) {
      const nx = m.sieveNext(st);
      assert.ok(refPrime(nx), 'next number is prime: ' + nx + ' (max ' + max + ')');
      const r = m.sieveClick(st, nx);
      st = r.state; steps++;
      assert.ok(steps < 30);
      if (r.finished) assert.ok(r.after === null || r.after * r.after > max, 'finished only when after^2 > max');
      else assert.ok(r.after * r.after <= max, 'not finished while after^2 <= max');
    }
    assert.deepEqual(plain(st.circled).sort((a, b) => a - b), refPrimes(max), 'board ' + max);
    const usedPrimes = refPrimes(max).filter((p) => p * p <= max);
    assert.equal(steps, usedPrimes.length, 'only primes with p*p <= max are pressed (max ' + max + ')');
  }
});

/* ============================================================ figures */
function allSvgs() {
  const out = [];
  (function walk(o, p) {
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (k === 'svg' && typeof o[k] === 'string') out.push({ path: p, svg: o[k] }); else walk(o[k], p + '.' + k); });
  })(lesson, 'lesson');
  return out;
}
const circlesOf = (svg) => [...svg.matchAll(/<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)" fill="([^"]+)" stroke="([^"]+)"/g)].map((x) => ({ x: +x[1], y: +x[2], r: +x[3], fill: x[4], stroke: x[5] }));
const plainTexts = (svg) => [...svg.matchAll(/<text x="([-\d.]+)" y="([-\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)<\/text>/g)].map((x) => ({ x: +x[1], y: +x[2], anchor: x[3], text: x[4] }));
const linesOf = (svg) => [...svg.matchAll(/<line (?:class="strike" )?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" stroke="([^"]+)" stroke-width="([\d.]+)"/g)].map((x) => ({ x1: +x[1], y1: +x[2], x2: +x[3], y2: +x[4], stroke: x[5], w: +x[6] }));
const PRIME_FILL = '#dcfce7', COMP_FILL = '#ffedd5', RED = '#dc2626';

/** Reads a factor tree drawn by the lesson: nodes (circle + number), edges (grey lines of width 2.5). Returns root + checks. */
function readTree(svg, R) {
  const texts = plainTexts(svg);
  const nodes = circlesOf(svg).filter((c) => c.r === R).map((c) => {
    const t = texts.find((x) => x.x === c.x && x.y > c.y && x.y - c.y <= 10 && /^\d+$/.test(x.text));
    assert.ok(t, 'number inside the circle at ' + c.x + ',' + c.y);
    return Object.assign({ v: Number(t.text), kids: [] }, c);
  });
  const edges = linesOf(svg).filter((l) => l.w === 2.5);
  edges.forEach((l) => {
    const parent = nodes.find((n) => n.x === l.x1 && n.y + R === l.y1);
    const kid = nodes.find((n) => n.x === l.x2 && n.y - R === l.y2);
    assert.ok(parent && kid, 'edge joins two nodes');
    parent.kids.push(kid); kid.parent = parent;
  });
  const roots = nodes.filter((n) => !n.parent);
  assert.equal(roots.length, 1, 'exactly one root');
  return { root: roots[0], nodes, leaves: nodes.filter((n) => !n.kids.length), internal: nodes.filter((n) => n.kids.length), edges };
}
/** Asserts the tree is right: every internal node has two kids that multiply to it, colours match primality, leaves prime except `badLeaf`. */
function checkTree(svg, R, rootValue, leafValues, badLeaf) {
  const t = readTree(svg, R);
  assert.equal(t.root.v, rootValue, 'root');
  t.internal.forEach((n) => {
    assert.equal(n.kids.length, 2, 'node ' + n.v + ' has two children');
    assert.equal(n.kids[0].v * n.kids[1].v, n.v, n.v + ' = ' + n.kids[0].v + ' x ' + n.kids[1].v);
    assert.ok(!refPrime(n.v), 'a split node is composite: ' + n.v);
  });
  t.nodes.forEach((n) => assert.equal(n.fill, refPrime(n.v) ? PRIME_FILL : COMP_FILL, 'colour of ' + n.v));
  t.leaves.forEach((n) => { if (n.v !== badLeaf) assert.ok(refPrime(n.v), 'leaf ' + n.v + ' is prime'); });
  assert.deepEqual(t.leaves.map((n) => n.v).sort((a, b) => a - b), leafValues.slice().sort((a, b) => a - b), 'leaves of ' + rootValue);
  assert.equal(t.leaves.reduce((a, n) => a * n.v, 1), rootValue, 'leaves multiply back to the root');
  assert.equal(t.edges.length, 2 * t.internal.length);
  assert.equal(t.leaves.length, t.internal.length + 1, 'binary tree');
  if (badLeaf !== undefined) {
    const bad = t.leaves.filter((n) => n.v === badLeaf);
    assert.equal(bad.length, 1);
    assert.equal(bad[0].stroke, RED, 'the error leaf has a red outline');
    assert.equal(bad[0].fill, COMP_FILL);
  } else t.nodes.forEach((n) => assert.notEqual(n.stroke, RED, 'no red outline on ' + n.v));
  return t;
}

test('figures: the hook draws 12 dots as 3 x 4 and 2 x 6, and 13 dots in a single row', () => {
  const cs = circlesOf(steps.hook.figure.svg);
  const twelve = cs.filter((c) => c.fill === '#a78bfa'), thirteen = cs.filter((c) => c.fill === '#fdba74');
  assert.equal(twelve.length, 24);
  assert.equal(thirteen.length, 13);
  assert.equal(new Set(thirteen.map((c) => c.y)).size, 1, '13 dots on one row');
  assert.equal(new Set(thirteen.map((c) => c.x)).size, 13);
  const cluster = (arr, lo, hi) => arr.filter((c) => c.x >= lo && c.x < hi);
  const left = cluster(twelve, 0, 200), right = cluster(twelve, 200, 400);
  assert.equal(left.length, 12); assert.equal(right.length, 12);
  assert.equal(new Set(left.map((c) => c.y)).size, 3); assert.equal(new Set(left.map((c) => c.x)).size, 4);
  assert.equal(new Set(right.map((c) => c.y)).size, 2); assert.equal(new Set(right.map((c) => c.x)).size, 6);
  assert.equal(cs.length, 37);
  const labels = plainTexts(steps.hook.figure.svg).map((t) => t.text);
  assert.ok(labels.includes('12 = 3 · 4')); assert.ok(labels.includes('12 = 2 · 6')); assert.ok(labels.includes('13 = ? · ?'));
  assert.equal(3 * 4, 12); assert.equal(2 * 6, 12);
});

test('figures: chain 1 draws 7 dots in one row, 4 + 3 dots with one missing, and 12 dots as 2 x 6 and 3 x 4', () => {
  const [seven, twelve, houses, zeroOne] = chains[0].items.map((it) => it.svg);
  const c7 = circlesOf(seven);
  assert.equal(c7.filter((c) => c.fill === '#86efac' && c.y === 44).length, 7);
  assert.equal(c7.filter((c) => c.fill === '#86efac' && c.y === 140).length, 4);
  assert.equal(c7.filter((c) => c.fill === '#86efac' && c.y === 174).length, 3);
  assert.equal(c7.filter((c) => c.fill === '#86efac').length, 14, '7 dots in each of the two layouts');
  assert.ok(/stroke-dasharray="4 4"/.test(seven), 'the missing 8th dot is a dashed ring');
  assert.deepEqual(plainTexts(seven).map((t) => t.text), []);
  const c12 = circlesOf(twelve).filter((c) => c.fill === '#fdba74');
  assert.equal(c12.length, 24);
  assert.equal(c12.filter((c) => c.x < 200).length, 12);
  assert.equal(new Set(c12.filter((c) => c.x < 200).map((c) => c.y)).size, 2);
  assert.equal(new Set(c12.filter((c) => c.x < 200).map((c) => c.x)).size, 6);
  assert.equal(new Set(c12.filter((c) => c.x > 200).map((c) => c.y)).size, 3);
  assert.equal(new Set(c12.filter((c) => c.x > 200).map((c) => c.x)).size, 4);
  const t12 = plainTexts(twelve).map((t) => t.text);
  assert.ok(t12.includes('1; 2; 3; 4; 6; 12'));
  assert.deepEqual(t12.find((t) => t.includes(';')).split('; ').map(Number), refDivisors(12));
  const th = plainTexts(houses).map((t) => t.text);
  assert.ok(th.includes('2; 3; 5; 7; 11'));
  assert.ok(th.includes('4; 6; 8; 15'));
  assert.ok(!th.join(' ').includes('9'), 'the house does not answer c-nine');
  th.find((t) => t === '2; 3; 5; 7; 11').split('; ').forEach((s) => assert.ok(refPrime(Number(s)), s));
  th.find((t) => t === '4; 6; 8; 15').split('; ').forEach((s) => { assert.ok(!refPrime(Number(s)) && Number(s) > 1, s); assert.ok(refDivisors(Number(s)).length > 2); });
  assert.equal(circlesOf(zeroOne).length, 2);
  const tz = plainTexts(zeroOne).map((t) => t.text);
  assert.ok(tz.includes('1')); assert.ok(tz.includes('0'));
});

/** reads the 1–50 sieve card: returns { circled: [n], crossed: {n: stroke}, plain: [n] } */
function readSieve(svg) {
  const x0 = 15, y0 = 14, cw = 37, ch = 38, out = { circled: [], crossed: {}, bare: [] };
  const circles = circlesOf(svg).filter((c) => c.r === 16), lines = linesOf(svg), texts = plainTexts(svg);
  for (let n = 1; n <= 50; n++) {
    const cx = x0 + ((n - 1) % 10) * cw + cw / 2, cy = y0 + Math.floor((n - 1) / 10) * ch + ch / 2;
    const txt = texts.filter((t) => t.x === cx && t.y === cy + 6);
    assert.equal(txt.length, 1, 'one label for ' + n);
    assert.equal(txt[0].text, String(n), 'label at the grid position of ' + n);
    const circ = circles.find((c) => c.x === cx && c.y === cy);
    const ln = lines.find((l) => Math.abs((l.x1 + l.x2) / 2 - cx) < 0.01 && Math.abs((l.y1 + l.y2) / 2 - cy) < 0.01);
    if (circ) out.circled.push(n); else if (ln) out.crossed[n] = ln.stroke; else out.bare.push(n);
  }
  return out;
}
const CROSS = { 2: '#2563eb', 3: '#ea580c', 5: '#9333ea', 7: '#db2777' };
test('figures: the 1-50 sieve cards circle and cross exactly the numbers the method gives', () => {
  const [s1, s2, s3] = chains[1].items.map((it) => it.svg);
  const smallest = (n, used) => used.find((p) => n > p && n % p === 0);
  const one = readSieve(s1);
  assert.deepEqual(one.circled, [2]);
  assert.equal(one.crossed[1], '#64748b', '1 is crossed in grey');
  const evens = []; for (let n = 4; n <= 50; n += 2) evens.push(n);
  assert.deepEqual(Object.keys(one.crossed).map(Number).filter((n) => n !== 1), evens);
  evens.forEach((n) => assert.equal(one.crossed[n], CROSS[2]));
  const two = readSieve(s2);
  assert.deepEqual(two.circled, [2, 3, 5, 7]);
  for (let n = 2; n <= 50; n++) {
    const by = smallest(n, [2, 3, 5, 7]);
    if (n === 2 || n === 3 || n === 5 || n === 7) continue;
    if (by) assert.equal(two.crossed[n], CROSS[by], 'cross colour of ' + n); else assert.ok(two.bare.includes(n), n + ' stays bare');
  }
  const three = readSieve(s3);
  assert.deepEqual(three.circled, refPrimes(50));
  assert.equal(three.circled.length, 15);
  assert.deepEqual(three.bare, []);
  assert.deepEqual(Object.keys(three.crossed).map(Number), [1].concat(Array.from({ length: 49 }, (_, i) => i + 2).filter((n) => !refPrime(n))));
  assert.equal(Object.keys(three.crossed).length, 35, '1 plus 34 composites');
  Object.keys(three.crossed).map(Number).filter((n) => n > 1).forEach((n) => assert.equal(three.crossed[n], CROSS[smallest(n, [2, 3, 5, 7])], 'colour of ' + n));
});

test('figures: every factor tree of the lesson has prime leaves that multiply back to the root', () => {
  const t60a = chains[2].items[1].svg, t60b = chains[2].items[2].svg;
  checkTree(t60a, 21, 60, [2, 3, 2, 5]);
  checkTree(t60b, 21, 60, [2, 2, 3, 5]);
  // tree 60 = 6 x 10 and 60 = 2 x 30, as in the author's list
  const a = readTree(t60a, 21);
  assert.deepEqual(a.root.kids.map((n) => n.v).sort((x, y) => x - y), [6, 10]);
  const b = readTree(t60b, 21);
  assert.deepEqual(b.root.kids.map((n) => n.v).sort((x, y) => x - y), [2, 30]);
  [t60a, t60b].forEach((svg) => { assert.ok(!svg.includes('×')); assert.equal(plainTexts(svg).filter((t) => t.text === '·').length, 3, 'a "·" between the two branches of each split'); });
  assert.deepEqual(b.internal.map((n) => n.v).sort((x, y) => x - y), [15, 30, 60]);
  const t72 = checkTree(C['c-tree72'].figure.svg, 21, 72, [2, 2, 2, 3, 3]);
  assert.deepEqual(t72.root.kids.map((n) => n.v).sort((x, y) => x - y), [8, 9]);
  assert.deepEqual(m.formatFactors(t72.leaves.map((n) => n.v)), '2³ · 3²');
  const t90 = checkTree(P['p-error'].figure.svg, 21, 90, [2, 3, 3, 5]);
  assert.deepEqual(t90.root.kids.map((n) => n.v).sort((x, y) => x - y), [2, 45]);
  assert.equal(2 * 3 * 3 * 5, 90, 'complete prime tree of 90 has leaves 2, 3, 3, 5');
  // review card and summary reuse the 72 and 60 trees
  checkTree(steps.review.cards.find((c) => c.id === 'tree-stop').figure.svg, 21, 72, [2, 2, 2, 3, 3]);
  checkTree(steps.summary.keyPoints[3].svg, 21, 60, [2, 3, 2, 5]);
  checkTree(steps.summary.keyPoints[4].svg, 21, 60, [2, 2, 3, 5]);
});

test('figures: the column diagram for 60 divides exactly row by row', () => {
  const fig = blocks.find((b) => b.type === 'figure');
  const texts = plainTexts(fig.svg);
  const left = texts.filter((t) => t.anchor === 'end').sort((a, b) => a.y - b.y).map((t) => Number(t.text));
  const right = texts.filter((t) => t.anchor === 'start').sort((a, b) => a.y - b.y).map((t) => Number(t.text));
  assert.deepEqual(left, [60, 30, 15, 5, 1]);
  assert.deepEqual(right, [2, 2, 3, 5]);
  right.forEach((p, i) => { assert.ok(refPrime(p), 'divisor ' + p + ' is prime'); assert.equal(left[i] % p, 0, left[i] + ' divisible by ' + p); assert.equal(left[i] / p, left[i + 1]); });
  assert.deepEqual(right, right.slice().sort((a, b) => a - b), 'smallest prime first');
  assert.equal(left[left.length - 1], 1, 'ends at 1');
  assert.ok(texts.some((t) => t.text === '60 = 2² · 3 · 5'));
  assert.equal(valueOf(parseFactors('2² · 3 · 5')), 60);
  assert.equal(m.formatFactors(m.factorize(60)), '2² · 3 · 5');
  assert.deepEqual(plain(m.grow(60, right).rows), [[60, 2], [30, 2], [15, 3], [5, 5], [1, null]]);
  const lines = linesOf(fig.svg);
  assert.equal(lines.filter((l) => l.x1 === 96 && l.x2 === 96).length, 1, 'one vertical bar');
});

test('figures: 30 loose cakes and closed boxes with "?", no box of 6; the summary bands count right', () => {
  const svg = steps.apply.figure.svg, cs = circlesOf(svg).filter((c) => c.fill === '#fbbf24');
  assert.equal(cs.length, 30);
  assert.equal(new Set(cs.map((c) => c.y)).size, 3); assert.equal(new Set(cs.map((c) => c.x)).size, 10);
  assert.equal(3 * 10, 30);
  assert.deepEqual(plainTexts(svg).map((t) => t.text), ['?', '?', '?'], 'the boxes keep their number secret');
  const said = svg.replace(/<[^>]+>/g, ' ') + steps.apply.figure.alt.vi + steps.apply.figure.alt.en + steps.apply.figure.caption.vi + steps.apply.figure.caption.en;
  assert.deepEqual([...new Set(said.match(/\d+/g))], ['30'], 'picture, alt and caption name no number of cakes per box and no factors');
  const sm = circlesOf(steps.summary.figure.svg);
  assert.equal(sm.filter((c) => c.fill === '#86efac').length, 7, '7 green dots for primes');
  assert.equal(new Set(sm.filter((c) => c.fill === '#86efac').map((c) => c.y)).size, 1, 'in one row');
  assert.equal(sm.filter((c) => c.fill === '#fdba74').length, 8, '2 x 4 dots for composites');
  assert.equal(sm.filter((c) => c.r === 22).length, 2, 'the 0 and the 1');
  assert.equal(sm.length, 17);
  const labels = plainTexts(steps.summary.figure.svg).map((t) => t.text);
  assert.deepEqual(labels, ['0', '1', '60 = 2² · 3 · 5']);
  assert.equal(valueOf(parseFactors('2² · 3 · 5')), 60);
  assert.equal(2 * 3 * 5, 30);
});

test('figures: every svg of the lesson is well formed and has no NaN or undefined', () => {
  const list = allSvgs();
  assert.ok(list.length >= 20, 'many figures: ' + list.length);
  list.forEach(({ path, svg }) => {
    assert.ok(/^<svg [^>]*viewBox="0 0 \d+ \d+"/.test(svg), path);
    assert.ok(/<\/svg>\s*$/.test(svg), path);
    assert.doesNotMatch(svg, /NaN|undefined|null/, path);
  });
});

/* ============================================================ answers */
test('hook: 13 has only the divisors 1 and 13, so no rectangle with 2 or more rows of 2 or more', () => {
  assert.deepEqual(refDivisors(13), [1, 13]);
  assert.deepEqual(refDivisors(12).filter((d) => d > 1 && d < 12), [2, 3, 4, 6]);
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 2);
  assert.match(steps.hook.options[2].text.en, /No way|None|cannot|no /i);
  assert.ok(!/\b[0-9]+ ways\b/.test(steps.hook.options[2].text.en));
  assert.match(steps.hook.reveal.vi, /13 chỉ có hai ước là 1 và 13/);
  assert.match(steps.hook.reveal.vi, /12 có sáu ước/);
  assert.equal(refDivisors(12).length, 6);
});

test('check c-nine: 9 has the three divisors 1, 3, 9, so it is composite', () => {
  assert.deepEqual(refDivisors(9), [1, 3, 9]);
  assert.equal(m.kind(9), 'composite');
  const q = C['c-nine'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /Hợp số.*1, 3, 9/);
  assert.match(q.options[1].text.vi, /Số nguyên tố/);
  assert.match(q.options[2].text.vi, /1/);
  assert.match(q.options[2].text.en, /number 1$/);
});

test('check c-tree72: 72 = 2³ · 3²; the wrong options are not 72 = 2³ · 3²', () => {
  const q = C['c-tree72'];
  const right = correctOf(q).text.en.replace(/^72 = /, '');
  assert.equal(valueOf(parseFactors(right)), 72);
  assert.deepEqual(parseFactors(right), [[2, 3], [3, 2]]);
  assert.equal(right, m.formatFactors(m.factorize(72)));
  assert.equal(correctOf(q).text.vi, '72 = 2³ · 3²');
  const eight = q.options.find((o) => /8 · 9/.test(o.text.en));
  assert.ok(eight && !refPrime(8) && !refPrime(9) && 8 * 9 === 72);
  const swapped = q.options.find((o) => /2² · 3³/.test(o.text.en));
  assert.ok(swapped);
  assert.equal(2 ** 2 * 3 ** 3, 108);
  assert.match(swapped.feedback.vi, /108/);
  assert.match(swapped.feedback.vi, /ba lá 2 và hai lá 3/);
  assert.equal(2 ** 3 * 3 ** 2, 72);
});

test('practice p-sort: every number is in the bucket its divisors give', () => {
  const q = P['p-sort'];
  assert.equal(q.type, 'classify');
  assert.deepEqual(plain(q.buckets.map((b) => b.id)), ['prime', 'comp', 'neither']);
  assert.deepEqual(plain(q.items.map((i) => i.text.vi)), ['2', '1', '0', '15', '17', '21', '23', '51']);
  q.items.forEach((it) => {
    const n = Number(it.text.vi);
    const expected = n < 2 ? 'neither' : refDivisors(n).length === 2 ? 'prime' : 'comp';
    assert.equal(it.bucket, expected, 'bucket of ' + n);
    assert.equal(it.text.vi, it.text.en);
  });
  assert.equal(15, 3 * 5); assert.equal(21, 3 * 7); assert.equal(51, 3 * 17);
  assert.equal((5 + 1) % 3, 0, 'digit sum of 51');
  assert.ok(refPrime(17) && refPrime(23) && refPrime(2));
  ['prime', 'comp', 'neither'].forEach((b) => assert.ok(q.items.some((i) => i.bucket === b), 'bucket ' + b + ' is used'));
});

test('practice p-error: 90 = 2 · 3 · 5 misses one leaf 3 (gives 30); right answer is 2 · 3² · 5', () => {
  const q = P['p-error'];
  assert.equal(2 * 3 * 5, 30);
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /Bỏ sót một lá 3/);
  assert.match(correctOf(q).feedback.vi, /90 = 2 · 3² · 5/);
  assert.equal(m.formatFactors(m.factorize(90)), '2 · 3² · 5');
  assert.equal(2 * 3 ** 2 * 5, 90);
  assert.match(q.options[2].text.vi, /9 · 10/);
  assert.equal(9 * 10, 90); assert.equal(2 * 45, 90); assert.ok(!refPrime(9), '9 is not prime');
  assert.equal(valueOf(parseFactors('2 · 3² · 5')), 90, 'the product is still 90');
  q.options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /3²|3 · 3|= 30|hai lần|hai số|twice|two/, 'a wrong option does not tell the mistake'));
  assert.equal(lesson.version, 4);
});

test('practice p-two: two primes with sum 21 are always 2 and 19, because 2 is the only even prime', () => {
  assert.deepEqual(refDivisors(2), [1, 2]);
  for (let n = 3; n <= 200; n++) if (n % 2 === 0) assert.ok(!refPrime(n), n + ' is even and > 2');
  const pairs = refPrimes(21).filter((p) => refPrime(21 - p) && p <= 21 - p).map((p) => [p, 21 - p]);
  assert.deepEqual(pairs, [[2, 19]]);
  const q = P['p-two'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.equal(correctOf(q).text.vi, 'Số 2, vì lẻ cộng lẻ ra số chẵn');
  assert.match(correctOf(q).feedback.vi, /21 = 2 \+ 19/);
  [[1, 3, 18], [2, 7, 14]].forEach(([i, p, r]) => {
    assert.equal(21 % p, 0, 'the claim "21 is divisible by ' + p + '" is true'); assert.equal(21 - p, r); assert.ok(!refPrime(r));
    assert.match(q.options[i].feedback.vi, new RegExp('^21 − ' + p + ' = ' + r + ', mà ' + r + ' không là số nguyên tố'));
    assert.doesNotMatch(q.options[i].feedback.vi + q.options[i].feedback.en, /19|chẵn|even/);
  });
});

test('practice p-connect: 111 = 3 · 37 is composite because the digit sum 3 is divisible by 3', () => {
  assert.equal(1 + 1 + 1, 3);
  assert.equal(111 % 3, 0);
  assert.equal(3 * 37, 111);
  assert.ok(refPrime(37));
  assert.equal(m.kind(111), 'composite');
  assert.equal(m.formatFactors(m.factorize(111)), '3 · 37');
  const q = P['p-connect'];
  assert.equal(q.kind, 'connect');
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /Hợp số/);
  assert.match(correctOf(q).feedback.vi, /111 = 3 · 37/);
  assert.equal(111 % 2 === 1 && 111 % 5 !== 0, true, 'distractor claims: odd and not divisible by 2, 5 (true but not enough)');
  q.options.slice(1).forEach((o) => { assert.match(o.text.vi, /Số nguyên tố/); assert.doesNotMatch(o.feedback.vi + o.feedback.en, /111|cho 3|by 3|tổng|sum/); });
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /cho 3|by 3/, 'the prompt does not name the test');
  assert.deepEqual(plainTexts(q.figure.svg).map((t) => t.text), ['1', '1', '1'], 'three digit cards, no plus sign');
  assert.equal(35, 5 * 7);
});

test('practice p-whatif: a number > 5 ending in 5 is always composite', () => {
  for (let n = 6; n <= 2000; n++) if (n % 10 === 5) assert.ok(!refPrime(n) && n % 5 === 0, n + ' ends in 5');
  assert.ok(refPrime(5), '5 itself is the exception, so the question says greater than 5');
  const q = P['p-whatif'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.equal(correctOf(q).text.vi, 'Hợp số, vì luôn có ước 5');
  assert.equal(refDivisors(15).length, 4, 'counting the divisors of 15 shows it is no prime');
  assert.match(q.options[1].feedback.vi, /đếm ước của 15/);
  [15, 25, 35, 95].forEach((n) => assert.ok(n % 5 === 0 && !refPrime(n)));
  assert.deepEqual([1, 2, 3, 5, 7].filter((d) => [15, 25, 35].every((n) => n % d === 0)), [1, 5], 'the divisor 15, 25 and 35 share');
  assert.equal(25, 5 * 5);
  assert.ok(!q.options[1].correct && !q.options[2].correct);
});

test('practice p-same: Lan’s leaves (2,2,3,3) multiply to 36 while Minh’s (2,2,2,3) multiply to 24', () => {
  assert.equal(2 * 2 * 3 * 3, 36); assert.equal(2 * 2 * 2 * 3, 24);
  assert.equal(m.formatFactors(m.factorize(36)), '2² · 3²');
  const q = P['p-same'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /Lan đúng.*24/);
  assert.equal(36 / 2, 18); assert.equal(18 / 2, 9); assert.equal(9 % 2, 1, '36 cannot be halved three times');
  const f = [[4, 9], [6, 6], [2, 18], [3, 12]].map(([a, b]) => { assert.equal(a * b, 36); return m.formatFactors(m.expand(m.factorize(a)).concat(m.expand(m.factorize(b)))); });
  assert.equal(new Set(f).size, 1, 'every tree of 36 has the same leaves');
  q.options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /24|Lan/));
});

test('practice p-sieve: the five steps are in the order of the sieve, starting with crossing out 1', () => {
  const q = P['p-sieve'];
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 5);
  const en = q.items.map((i) => i.text.en);
  assert.match(en[0], /^Cross out 1$/);
  assert.match(en[1], /^Circle 2.*multiples of 2/);
  assert.match(en[2], /^Circle 3.*multiples of 3/);
  assert.match(en[3], /5.*7/);
  assert.match(en[4], /left are the primes|not crossed out/);
  assert.equal(new Set(en).size, 5);
  assert.doesNotMatch(q.wrongFeedback.vi + q.wrongFeedback.en, /số 1|\b1\b|bội|multiple/, 'the hint does not read out the order');
});

test('practice p-count: 8 primes below 20, and the common errors 9 and 7 are not 8', () => {
  const q = P['p-count'];
  assert.equal(q.type, 'numeric');
  assert.equal(refPrimes(19).length, 8);
  assert.equal(m.sieve(19).length, 8);
  assert.equal(q.answer, 8);
  assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)).sort((a, b) => a - b), [7, 9]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer));
  assert.equal(refPrimes(19).length + 1, 9, 'counting the 1 gives 9');
  assert.equal(refPrimes(19).length - 1, 7, 'forgetting 2 gives 7');
  assert.match(q.explain.vi, /2, 3, 5, 7, 11, 13, 17, 19/);
});

test('apply a-rows: 29 is prime, so no equal rows; the wrong options leave a remainder', () => {
  const q = A['a-rows'];
  assert.ok(refPrime(29));
  assert.equal(correctOf(q).text.vi, 'Không ai, vì 29 là số nguyên tố');
  assert.match(q.prompt.vi, /nhiều hơn 1 bạn, không ai thừa/); assert.match(q.prompt.en, /more than 1 per row, nobody left out/);
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.equal(3 * 9, 27); assert.equal(29 - 27, 2); assert.equal(29 % 3, 2);
  assert.equal(2 * 14, 28); assert.equal(29 - 28, 1);
  assert.match(q.options[1].feedback.vi, /27.*thừa 2/);
  assert.match(q.options[2].feedback.vi, /28.*thừa 1/);
});

test('apply a-boxes: the correct amounts are exactly the options that divide 30 (2, 6, 15)', () => {
  const q = A['a-boxes'];
  assert.equal(q.type, 'multi');
  const nums = q.options.map((o) => parseInt(o.text.vi, 10));
  assert.deepEqual(plain(nums), [2, 4, 6, 7, 15]);
  assert.deepEqual(plain(nums.map((n) => n > 1 && 30 % n === 0)), plain(q.options.map((o) => o.correct === true)));
  assert.deepEqual(plain(nums.filter((n, i) => q.options[i].correct)), [2, 6, 15]);
  assert.deepEqual(refDivisors(30), [1, 2, 3, 5, 6, 10, 15, 30]);
  assert.equal(30 % 4, 2); assert.match(q.options[1].feedback.vi, /dư 2/);
  q.options.forEach((o, i) => assert.equal(parseInt(o.text.en, 10), nums[i], 'en matches vi: ' + i));
  assert.equal(m.formatFactors(m.factorize(30)), '2 · 3 · 5');
  assert.match(q.prompt.vi, /^Xếp hết 30 cái bánh.*Mỗi hộp có thể có mấy cái\?/);
  assert.match(q.prompt.en, /^All 30 cakes.*How many can a box hold\?/);
});

test('apply a-code: 91 = 7 · 13 is a product of two primes; 3 · 31 = 93, not 91', () => {
  const q = A['a-code'];
  assert.equal(7 * 13, 91); assert.ok(refPrime(7) && refPrime(13));
  assert.equal(m.kind(91), 'composite');
  assert.deepEqual(plain(m.factorize(91)), [[7, 1], [13, 1]]);
  assert.equal(3 * 31, 93);
  assert.equal(9 + 1, 10); assert.notEqual(10 % 3, 0);
  assert.equal(1 * 91, 91); assert.ok(!refPrime(1) && !refPrime(91));
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /^7 và 13$/);
  assert.match(q.options[2].feedback.vi, /93/);
});

test('review cards: the facts on the cards are true (9, 72, 60, 1 235)', () => {
  const card = (id) => steps.review.cards.find((c) => c.id === id);
  assert.equal(3 * 3, 9);
  assert.deepEqual(refDivisors(9), [1, 3, 9]);
  assert.match(card('odd-nine').back.vi, /1, 3, 9/);
  assert.match(card('tree-stop').back.vi, /72 = 2³ · 3²/);
  assert.match(card('same-result').back.vi, /60 = 2² · 3 · 5/);
  assert.match(card('not-done').back.vi, /60 = 2² · 3 · 5/);
  assert.equal(4 * 15, 60); assert.ok(!refPrime(4) && !refPrime(15));
  assert.equal(1235 % 5, 0); assert.ok(!refPrime(1235));
  assert.match(card('link-tests').back.vi, /1\s?235/);
  assert.match(card('prime-def').back.vi, /2, 3, 5, 7, 11, 13/);
  [2, 3, 5, 7, 11, 13].forEach((p) => assert.ok(refPrime(p)));
  assert.equal(new Set(steps.review.cards.map((c) => c.id)).size, steps.review.cards.length, 'card ids are unique');
});

test('why text facts: 9, 15, 21 are odd composites; 15 primes are below 50', () => {
  [9, 15, 21].forEach((n) => assert.ok(n % 2 === 1 && !refPrime(n)));
  assert.equal(refPrimes(49).length, 15);
  assert.deepEqual(refPrimes(49), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47]);
  const alt = chains[1].items[2].alt.vi || chains[1].items[2].alt;
  assert.match(String(alt), /2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47/);
  assert.equal(0 * 2, 0); assert.equal(0 * 3, 0);
  assert.equal(121 > 100 && 11 * 11, 121);
});

/* ============================================================ structure and language */
test('structure: all single-choice questions have exactly one correct option and no duplicate options', () => {
  const qs = [steps.hook].concat(Object.values(C), steps.practice.questions, steps.apply.questions);
  let mcq = 0;
  qs.forEach((q) => {
    if (q.type === 'mcq' || q === steps.hook) {
      mcq++;
      if (q === steps.hook) { assert.ok(q.answer >= 0 && q.answer < q.options.length); return; }
      correctOf(q);
      const texts = q.options.map((o) => o.text.vi);
      assert.equal(new Set(texts).size, texts.length, q.id + ' options are distinct');
      assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' English options are distinct');
      q.options.forEach((o) => { assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' option feedback'); });
    }
  });
  assert.ok(mcq >= 9);
  assert.ok(qs.filter((q) => q.type === 'multi').every((q) => q.options.filter((o) => o.correct).length >= 2));
  const ids = qs.map((q) => q.id).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
});

test('structure: summary links to m6-divisibility and a connect question exists', () => {
  assert.ok(steps.summary.links.some((l) => l.lesson === 'm6-divisibility'));
  assert.ok(KL.lessons['m6-divisibility'] === undefined || KL.lessons['m6-divisibility'].id === 'm6-divisibility');
  const kinds = steps.practice.questions.concat(steps.apply.questions).map((q) => q.kind);
  assert.ok(kinds.includes('connect'));
  assert.equal(lesson.id, ID);
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual(plain(steps.explore.tasks.map((t) => t.id)), ['sieve-2', 'sieve-all', 'tree-60', 'tree-again']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  const node = KL.nodes && KL.nodes[ID];
  if (node && node.requires) assert.ok([].concat(node.requires).includes('m6-divisibility'));
});

test('language: every string has both Vietnamese and English', () => {
  let n = 0;
  (function walk(o, p) {
    if (Array.isArray(o)) o.forEach((x, i) => walk(x, p + '[' + i + ']'));
    else if (o && typeof o === 'object') {
      if ('vi' in o || 'en' in o) {
        n++;
        assert.equal(typeof o.vi, 'string', p + '.vi'); assert.equal(typeof o.en, 'string', p + '.en');
        assert.ok(o.vi.trim() && o.en.trim(), p + ' not empty');
        assert.doesNotMatch(o.vi + o.en, /undefined|NaN|\[object/, p);
      }
      Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '.' + k); });
    }
  })(lesson, 'lesson');
  assert.ok(n > 150, 'bilingual strings found: ' + n);
  // prompts and feedback of every question exist in both languages
  steps.practice.questions.concat(steps.apply.questions).forEach((q) => { assert.ok(q.prompt.vi && q.prompt.en, q.id); assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain'); });
  assert.ok(lesson.videos.length >= 3);
  lesson.videos.forEach((v) => assert.match(v.url, /^https:\/\//));
});

test('language: decimals use a comma in Vietnamese and a point in English (the lesson has none)', () => {
  const vi = [], en = [];
  (function walk(o) {
    if (Array.isArray(o)) o.forEach(walk);
    else if (o && typeof o === 'object') {
      if (typeof o.vi === 'string') vi.push(o.vi);
      if (typeof o.en === 'string') en.push(o.en);
      Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k]); });
    }
  })(lesson);
  vi.forEach((s) => assert.doesNotMatch(s, /\d\.\d/, 'Vietnamese text with a decimal point: ' + s));
  en.forEach((s) => assert.doesNotMatch(s, /\d,\d/, 'English text with a decimal comma: ' + s));
  // no decimal number appears at all in the lesson, so no decimal comma either
  vi.concat(en).forEach((s) => assert.doesNotMatch(s, /\d[.,]\d/, s));
});

/* ============================================================ shared tools: rule 91 measure, the app's real KL.ui on a small DOM, reading order */
const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Lines with class "strike" cross a number out on purpose: they may run over a bare number, never over words. ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  assert.equal(v[0], v[1], 'only round arcs are measured');
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, strike: attr(tok[3], 'class') === 'strike', kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && !(s.strike && /^\d+$/.test(t.txt)) && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 15, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  checkRule91Svg(svg(text(200, 56, '42') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), 'strike');
  bad(svg(text(200, 56, 'AB') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), /over a drawn line/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; this.style = {}; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    focus: function () { El.focused = this; },
    dispatch: function (type) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); },
    getElementById: function () { return null; }, head: new El('head'), body: new El('body'), documentElement: new El('html')
  };
}
/** Any node built with KL.svg.el, as markup (for the rule-91 measure of widget states). */
function markup(n) {
  if (n.tag === '#text') return esc(n.own);
  var a = Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + esc(n.attrs[k]) + '"'; }).join(''), inner = esc(n.own) + n.children.map(markup).join('');
  return '<' + n.tag + a + (inner || n.tag === 'g' || n.tag === 'text' ? '>' + inner + '</' + n.tag + '>' : '/>');
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
/** The lesson as plain data of this realm. */
function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL, calls = [];
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
    buttons: function () { return byTag('button'); },
    slider: function () { return byTag('input')[0]; },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    role: function (r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; },
    shown: function (e) { for (; e; e = e.parentNode) if (e.hidden) return false; return true; },
    /** the picture on screen, as an svg string */
    svg: function () { var me = this, p = root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture' && me.shown(e); })[0]; return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; },
    says: function (lang) { return root.children.map(function (e) { return e.text(lang); }).filter(Boolean).join(' | '); }
  };
}
/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function wordsIn(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callout, check, summary, practice, apply. */
function scenes(lesson, states, lang) {
  var S = lesson.steps, out = [];
  function add(name, v, q) { out.push({ name: name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null }); }
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach(function (s, i) { add('widget state ' + i, s[lang]); });
  S.why.blocks.forEach(function (b, i) {
    if (b.type === 'chain') b.items.forEach(function (it, j) { add('chain ' + (j + 1), it); });
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach(function (k, i) { add('key point ' + (i + 1), k); });
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach(function (q) { add(q.id, q, q); });
  return out;
}
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: '%', en: '%' };
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !(q.type === 'mcq' || q.type === 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + (q.unit || UNIT)[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !(allowed && allowed.test(m)); }), []);   // allowed: a named coincidence of numbers
  /* negative cases: a result in a widget line, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(s.replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(Boolean).length; }
/** One correct option at its fixed place, options all different, numbers equal in VI and EN, prompts and lines short. */
function checkQuestions(lesson, places) {
  var Q = questions(lesson);
  Object.keys(places).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(q.options.map(function (o) { return !!o.correct; }), q.options.map(function (_, i) { return i === places[id]; }), id + ' correct place');
    ['vi', 'en'].forEach(function (l) { assert.equal(new Set(q.options.map(function (o) { return o.text[l]; })).size, q.options.length, id + ' options differ'); });
  });
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(clocks(o.text.vi), clocks(o.text.en), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 26, 'chain line: ' + it.text.vi); }); });
  return Q;
}
/** Correct option the only longest in at most half of the questions, the only shortest in at most a third, in each language. */
function checkBalance(lesson) {
  var Q = questions(lesson), qs = Object.keys(Q).map(function (k) { return Q[k]; }).filter(function (q) { return q.type === 'mcq'; });
  ['vi', 'en'].forEach(function (l) {
    var long = 0, short = 0;
    qs.forEach(function (q) {
      var len = right(q, l).length, rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[l].length; });
      if (rest.every(function (r) { return r < len; })) long++;
      if (rest.every(function (r) { return r > len; })) short++;
    });
    assert.ok(long <= qs.length / 2 && short <= qs.length / 3, l + ' option lengths: longest ' + long + ', shortest ' + short + ' of ' + qs.length);
  });
}


  return { attr, num, checkRule91Svg, rule91Negatives, allSvgs, markup, readLesson, mount, seenBefore, checkSeenBefore, checkQuestions, checkBalance, questions, wordCount, numbersIn, plain, svgWords, right };
}());
const ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

/* ============================================================ the widget, with real click events */
const norm = (s) => s.replace(/ /g, ' ');
function lab(edit) {
  const w = H.mount(edit), done = w.calls;
  const api = {
    w, done, role: w.role,
    text: (r, l) => norm(w.role(r).text(l || 'vi')),
    cell: (n) => w.role('sieve-grid').children.find((b) => b.getAttribute('data-n') === String(n)),
    pressCell: (n) => api.cell(n).dispatch('click'),
    cls: (n) => api.cell(n).className,
    go: (r) => { assert.ok(w.shown(w.role(r)), r + ' is on screen'); w.role(r).dispatch('click'); },
    view: (v) => pick('view', v), start: (v) => pick('start', v),
    asks: () => w.shown(w.role('ask')),
    choices: () => w.role('guess').children.map((b) => Number(b.getAttribute('data-value'))),
    guess: (v) => { assert.ok(api.asks(), 'the board asks'); const b = w.role('guess').children[api.choices().indexOf(v)]; assert.ok(b, 'guess ' + v); b.dispatch('click'); },
    guessAt: (i) => { assert.ok(api.asks()); w.role('guess').children[i].dispatch('click'); },
    prime: (p) => w.role('primes').children.find((b) => b.getAttribute('data-p') === String(p)).dispatch('click'),
    grow: (...ps) => { ps.forEach(api.prime); api.go('tree-close'); },
    nodes: () => w.role('tree-svg').children.filter((x) => x.getAttribute('data-role') === 'node').map((x) => Number(x.getAttribute('data-v'))),
    svg: () => H.markup(w.role('tree-svg'))
  };
  function pick(r, v) { const b = w.role(r).children.find((x) => x.getAttribute('data-value') === String(v)); assert.ok(b, r + ' ' + v); b.dispatch('click'); }
  return api;
}
/** First number newly crossed out at p, found by running the sieve by hand. */
function firstNew(p) {
  const gone = new Set();
  refPrimes(p - 1).forEach((q) => { for (let k = 2 * q; k <= 100; k += q) gone.add(k); });
  for (let k = 2 * p; k <= 100; k += p) if (!gone.has(k)) return k;
  return null;
}
const TABLE = { 3: [9, 6, 12], 5: [10, 15, 25], 7: [14, 49, 21] };

test('model: guesses for 3, 5, 7 - three different multiples, the first newly crossed one among them, its place changes', () => {
  assert.deepEqual(plain(m.GUESSES), TABLE);
  const places = [3, 5, 7].map((p) => {
    assert.equal(m.firstNew(p), firstNew(p)); assert.equal(new Set(TABLE[p]).size, 3);
    TABLE[p].forEach((v) => assert.ok(v > p && v % p === 0, v + ' is a multiple of ' + p));
    return TABLE[p].indexOf(firstNew(p));
  });
  assert.deepEqual(places.slice().sort(), [0, 1, 2], 'three different places');
  assert.deepEqual(plain(m.STARTS), [48, 54, 60, 84, 100, 105, 97]);
  const asked = JSON.stringify([C, P, A], (k, v) => (k === 'svg' ? '' : v));
  m.STARTS.filter((n) => n !== 60).forEach((n) => assert.doesNotMatch(asked, new RegExp('(?<!\\d)' + n + '(?!\\d)'), n + ' is in no question'));
  [36, 72, 90].forEach((n) => assert.ok(!m.STARTS.includes(n)));
});

test('model: the book of first guesses - later guesses change nothing, a missed case opens only after ANOTHER one is right', () => {
  const b = m.book([3, 5, 7]);
  assert.ok(m.bookOpen(b, 3)); assert.equal(m.bookPut(b, 3, false), true); assert.ok(!m.bookOpen(b, 3));
  assert.equal(m.bookPut(b, 3, true), false, 'a second guess is refused'); assert.equal(m.bookRight(b), 0);
  assert.equal(m.bookPut(b, 5, false), true); assert.ok(!m.bookOpen(b, 3), 'another miss does not open it');
  assert.equal(m.bookPut(b, 7, true), true); assert.ok(m.bookOpen(b, 3) && m.bookOpen(b, 5) && !m.bookOpen(b, 7)); assert.equal(m.bookRight(b), 1);
  m.bookPut(b, 3, false); m.bookPut(b, 5, false); assert.ok(m.bookSpent(b));
});

test('widget: starts on the sieve board with 100 cells, 1 already crossed, no question on screen and no task done', () => {
  const w = lab();
  const cells = w.role('sieve-grid').children;
  assert.deepEqual(cells.map((c) => Number(c.getAttribute('data-n'))), Array.from({ length: 100 }, (_, i) => i + 1));
  assert.match(w.cls(1), /is-one/);
  for (let n = 2; n <= 100; n++) assert.doesNotMatch(w.cls(n), /is-prime|is-crossed/, 'cell ' + n);
  assert.deepEqual(w.done, []); assert.ok(!w.asks());
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 0/); assert.match(w.text('sieve-out', 'en'), /Primes circled: 0/);
  assert.match(w.text('sieve-out'), /Hợp số đã gạch: 0/);
  assert.match(w.text('sieve-msg'), /1 đã bị gạch/);
});

test('widget sieve: pressing 5 first is refused with the reason; pressing 2 ticks "sieve-2"', () => {
  const w = lab();
  w.pressCell(5);
  assert.match(w.text('sieve-msg'), /Khoan đã.*số 2/); assert.match(w.text('sieve-msg', 'en'), /Wait.*2/);
  assert.doesNotMatch(w.cls(5), /is-prime/); assert.deepEqual(w.done, []);
  w.pressCell(1); assert.match(w.text('sieve-msg'), /1 chỉ có một ước là 1/); assert.deepEqual(w.done, []);
  w.pressCell(2);
  assert.deepEqual(w.done, ['sieve-2']); assert.ok(!w.asks());
  assert.match(w.cls(2), /is-prime/); assert.match(w.cls(4), /is-crossed/); assert.match(w.cls(100), /is-crossed/); assert.doesNotMatch(w.cls(9), /is-crossed/);
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 1/); assert.match(w.text('sieve-out'), /Hợp số đã gạch: 49/);
  assert.match(w.text('sieve-msg'), /49 bội khác của 2/);
  w.pressCell(4); assert.match(w.text('sieve-msg'), /4 đã bị gạch vì 4 = 2 · 2/);
  w.pressCell(2); assert.match(w.text('sieve-msg'), /2 là số nguyên tố: chỉ có hai ước là 1 và 2/);
});

test('widget sieve: the helper button never ticks "sieve-2" nor "sieve-all", however often it is used', () => {
  const w = lab();
  for (let round = 0; round < 4; round++) {
    [2, 3, 5, 7].forEach((p) => { w.go('sieve-next'); assert.match(w.cls(p), /is-prime/, 'helper circles ' + p); });
    w.pressCell(2); w.pressCell(3);
    assert.equal(w.role('sieve-next').disabled, true, '"next" is disabled when finished');
    assert.deepEqual(w.done, []);
    w.go('sieve-reset');
  }
  w.go('sieve-next'); assert.match(w.text('sieve-msg'), /chưa tính.*tự bấm số 2/);
  w.go('sieve-reset'); w.pressCell(2); assert.deepEqual(w.done, ['sieve-2'], 'the child presses 2: done');
});

test('widget sieve: played by its text - predict before 3, 5, 7; the board shows nothing before the prediction', () => {
  const w = lab();
  w.pressCell(2);
  [3, 5, 7].forEach((p, i) => {
    const before = w.text('sieve-out'); w.pressCell(p);
    assert.ok(w.asks()); assert.equal(w.text('sieve-out'), before, 'nothing crossed out yet'); assert.doesNotMatch(w.cls(p), /is-prime/); assert.doesNotMatch(w.cls(firstNew(p)), /is-crossed/);
    assert.equal(w.text('ask-text'), 'Con sắp khoanh ' + p + '. Số đầu tiên bị gạch thêm là số nào?');
    assert.doesNotMatch(w.text('sieve-msg') + w.text('sieve-msg', 'en'), /\d/, 'no hint');
    w.guess(firstNew(p));
    assert.match(w.text('sieve-msg'), new RegExp('^Con đoán đúng: số đầu tiên bị gạch thêm là ' + p * p + '\\.')); assert.match(w.text('sieve-msg', 'en'), /^Your prediction is right/);
    assert.equal(w.done.includes('sieve-all'), i === 2, 'ticked when the board is finished');
  });
  assert.deepEqual(w.done, ['sieve-2', 'sieve-all']);
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 25/); assert.match(w.text('sieve-out'), /Hợp số đã gạch: 74/);
  assert.match(w.text('sieve-msg'), /121 lớn hơn 100/); assert.match(w.text('sieve-msg'), /có 25 số nguyên tố/);
  for (let n = 2; n <= 100; n++) { assert.equal(/is-prime/.test(w.cls(n)), refPrime(n), 'circled ' + n); assert.equal(/is-crossed/.test(w.cls(n)), !refPrime(n), 'crossed ' + n); }
  w.go('sieve-reset');
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 0/); assert.equal(w.role('sieve-next').disabled, false); assert.doesNotMatch(w.cls(2), /is-prime/);
});

test('widget sieve: the message says what was wrong, with true numbers, for every wrong guess', () => {
  [3, 5, 7].forEach((p) => TABLE[p].filter((v) => v !== p * p).forEach((v) => {
    const w = lab(); w.pressCell(2); [3, 5, 7].filter((x) => x < p).forEach((x) => { w.pressCell(x); w.guess(x * x); });
    w.pressCell(p); w.guess(v);
    const early = []; for (let k = 2 * p; k < p * p; k += p) early.push(k);
    assert.ok(w.text('sieve-msg').startsWith('Chưa khớp: con đoán ' + v + ', còn số đầu tiên bị gạch thêm là ' + firstNew(p) + '. ' + early.join(', ') + ' đã bị gạch từ trước.'), w.text('sieve-msg'));
    early.forEach((k) => assert.ok(refPrimes(p - 1).some((q) => k % q === 0)));
  }));
});

test('widget sieve: only the first guess counts; a miss stays closed through "Làm lại" until another number is right', () => {
  const w = lab();
  w.pressCell(2); w.pressCell(3); w.guess(6); w.guessAt(0);
  assert.match(w.text('sieve-msg'), /con đoán 6/, 'no second guess'); assert.equal(w.role('guess').children[0].getAttribute('aria-disabled'), 'true');
  w.go('sieve-reset'); w.pressCell(2); w.pressCell(3);
  assert.ok(!w.asks(), 'Reset does not open 3 again'); assert.match(w.text('sieve-msg'), /đã dùng rồi/); assert.match(w.cls(3), /is-prime/);
  w.pressCell(5); w.guess(25);                       // right at another number: 3 opens again
  w.pressCell(7); w.guess(14); assert.ok(!w.done.includes('sieve-all'), 'one right guess is not enough');
  assert.match(w.text('sieve-msg'), /đoán tiếp số chưa đúng/);
  w.go('sieve-reset'); w.pressCell(2); w.pressCell(3); w.guess(9);
  w.pressCell(5); assert.ok(!w.asks()); assert.match(w.text('sieve-msg'), /đã đoán đúng rồi/);
  w.pressCell(7); assert.ok(w.asks(), 'right at 3 opened 7 again'); w.guess(21);
  assert.deepEqual(w.done, ['sieve-2', 'sieve-all'], 'right at 5 and at 3');
});

test('widget sieve: seeing the result first uses the guess up; when all are used up a new round starts, never stuck', () => {
  const w = lab();
  w.pressCell(2); w.go('sieve-next'); assert.match(w.text('sieve-msg'), /chưa đoán nên lượt ở số 3 không tính/);
  w.go('sieve-reset'); w.pressCell(2); w.pressCell(3); assert.ok(!w.asks());
  w.pressCell(5); w.guess(10); w.pressCell(7); w.guess(14);
  assert.match(w.text('sieve-msg'), /đoán một lượt mới/); assert.ok(!w.done.includes('sieve-all'));
  w.go('sieve-reset'); w.pressCell(2);
  [3, 5, 7].forEach((p) => { w.pressCell(p); assert.ok(w.asks(), p + ' is open in the new round'); w.guess(p * p); });
  assert.ok(w.done.includes('sieve-all'));
});

test('widget sieve: no fixed order of the three buttons inside a case and no single button finishes "sieve-all"', () => {
  function run(press, edit) {
    const w = lab(edit);
    for (let round = 0; round < 12; round++) { w.pressCell(2); [3, 5, 7].forEach((p) => { w.pressCell(p); if (w.asks()) press(w); }); w.go('sieve-reset'); }
    return w.done.includes('sieve-all');
  }
  ORDERS.forEach((o) => assert.ok(!run((w) => o.forEach((i) => w.guessAt(i))), 'order ' + o));
  [0, 1, 2].forEach((i) => assert.ok(!run((w) => w.guessAt(i)), 'always button ' + i));
  /* the order carried on from case to case: finished only where first presses really were right twice in a round */
  ORDERS.forEach((o) => {
    let k = 0; const right = [3, 5, 7].filter((p, i) => TABLE[p][o[i]] === firstNew(p)).length, w = lab();
    w.pressCell(2); [3, 5, 7].forEach((p) => { w.pressCell(p); w.guessAt(o[k++]); });
    assert.equal(w.done.includes('sieve-all'), right >= 2, 'carried order ' + o);
  });
  const same = (s) => s.replace('3: [9, 6, 12], 5: [10, 15, 25], 7: [14, 49, 21]', '3: [9, 6, 12], 5: [25, 10, 15], 7: [49, 14, 21]');
  assert.ok(run((w) => w.guessAt(0), same), 'negative: with the right button always first, one button would be enough');
  const loose = (s) => s.replace('if (b.state[key]) return false;', '').replace('return !b.state[key]; }', 'return true; }'), all = lab(loose);
  all.pressCell(2); all.pressCell(3); all.guess(6); all.go('sieve-reset'); all.pressCell(2); all.pressCell(3); assert.ok(all.asks(), 'negative: without the rule a missed case asks again at once');
});

test('widget tree: 60 with 2, 2, 3 and "Cây đã xong" ticks "tree-60" and shows 60 = 2 · 2 · 3 · 5 = 2² · 3 · 5', () => {
  const w = lab();
  w.view('tree');
  assert.equal(w.text('tree-eq'), '60 = ?');
  w.prime(2); w.prime(2);
  assert.equal(w.text('tree-eq'), '60 = 2 · 2 · 15'); assert.deepEqual(w.nodes().sort((a, b) => a - b), [2, 2, 15, 30, 60]);
  w.prime(3);
  assert.deepEqual(w.done, [], 'the child still has to see that the tree is finished');
  assert.match(w.text('tree-msg'), /^Con xét số 5: còn tách được thì/); assert.doesNotMatch(w.text('tree-msg'), /5 là số nguyên tố|Xong!/);
  const open = w.svg().match(/<circle[^>]*data-open="yes"[^>]*>/g); assert.equal(open.length, 1); assert.match(open[0], /data-v="5"/); assert.match(open[0], /fill="#ffffff"/, 'no prime / composite colour before the child decides');
  w.go('tree-close');
  assert.deepEqual(w.done, ['tree-60']);
  assert.equal(w.text('tree-eq'), '60 = 2 · 2 · 3 · 5 = 2² · 3 · 5');
  assert.match(w.text('tree-msg'), /^Xong! Mọi lá đều là số nguyên tố\./);
  assert.deepEqual(w.nodes().sort((a, b) => a - b), [2, 2, 3, 5, 15, 30, 60]);
  w.prime(5); assert.match(w.text('tree-msg'), /Cây này đã xong/); assert.deepEqual(w.done, ['tree-60'], 'a press on a finished tree changes nothing');
});

test('widget tree: a wrong press or an early "Cây đã xong" spoils the run; "Làm lại" gives a new one', () => {
  const w = lab(); w.view('tree');
  w.prime(7); assert.equal(w.text('tree-msg'), '60 không chia hết cho 7 (60 : 7 dư 4).'); assert.match(w.text('tree-msg', 'en'), /60 ÷ 7 leaves 4/);
  w.grow(2, 2, 3); assert.deepEqual(w.done, []); assert.match(w.text('tree-msg'), /bấm nhầm nên chưa tính/);
  w.go('tree-reset'); w.prime(2); w.go('tree-close'); assert.equal(w.text('tree-msg'), 'Chưa xong: 30 còn có ước khác 1 và chính nó.');
  w.prime(2); w.prime(3); w.go('tree-close'); assert.deepEqual(w.done, []);
  w.go('tree-reset'); w.prime(2); w.prime(2); w.prime(3); w.prime(5); assert.match(w.text('tree-msg'), /^5 là số nguyên tố, không tách được nữa/); w.go('tree-close'); assert.deepEqual(w.done, []);
  w.go('tree-undo'); w.go('tree-undo'); w.prime(3); w.go('tree-close'); assert.deepEqual(w.done, [], 'undo does not wash a wrong press away');
  w.go('tree-reset'); w.grow(3, 5, 2); assert.deepEqual(w.done, ['tree-60']);
});

test('widget tree: pressing 2, 3, 5, 7 in turn, in any order, then "Cây đã xong" does not finish the tree of 60', () => {
  const perms = (a) => (a.length ? a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map((r) => [x].concat(r))) : [[]]);
  perms([2, 3, 5, 7]).forEach((o) => {
    const w = lab(); w.view('tree');
    for (let k = 0; k < 5; k++) { o.forEach(w.prime); w.go('tree-close'); w.go('tree-reset'); }
    o.concat(o).forEach(w.prime); w.go('tree-close');
    assert.deepEqual(w.done, [], 'order ' + o);
  });
  [2, 3, 5, 7].forEach((p) => { const w = lab(); w.view('tree'); for (let k = 0; k < 8; k++) w.prime(p); w.go('tree-close'); assert.deepEqual(w.done, []); });
  const old = lab((s) => s.replace('      st.clean = false;\n      if (rest % p === 0)', '      if (rest % p === 0)')); old.view('tree'); old.grow(2, 3, 5, 7); assert.deepEqual(old.done, ['tree-60'], 'negative: without the rule the four buttons are enough');
});

test('widget tree: same number in a different order ticks "tree-again" only for a new order', () => {
  const w = lab(); w.view('tree');
  w.grow(2, 2, 3); assert.deepEqual(w.done, ['tree-60']); assert.match(w.text('tree-msg'), /thứ tự khác xem kết quả có đổi không/);
  w.go('tree-reset'); assert.equal(w.text('tree-eq'), '60 = ?');
  w.grow(2, 2, 3); assert.ok(!w.done.includes('tree-again'), 'the same order twice is not "another order"');
  w.go('tree-reset'); w.start(84); w.grow(2, 2, 3); assert.ok(!w.done.includes('tree-again'), 'another number is not the same number');
  w.start(60); w.grow(5, 3, 2);
  assert.deepEqual(w.done, ['tree-60', 'tree-again']); assert.equal(w.text('tree-eq'), '60 = 5 · 3 · 2 · 2 = 2² · 3 · 5');
  assert.match(w.text('tree-msg'), /Thứ tự khác mà kết quả vẫn là 2² · 3 · 5\./);
});

test('widget tree: a prime start and undo', () => {
  const w = lab(); w.view('tree');
  w.start(97); assert.equal(w.text('tree-eq'), '97 = ?'); assert.doesNotMatch(w.text('tree-msg'), /97 là số nguyên tố/, 'the child decides first');
  w.go('tree-close'); assert.equal(w.text('tree-eq'), '97 = 97'); assert.match(w.text('tree-msg'), /97 là số nguyên tố, nên cây không mọc được/);
  w.start(54); w.grow(2, 3, 3); assert.equal(w.text('tree-eq'), '54 = 2 · 3 · 3 · 3 = 2 · 3³');
  w.go('tree-undo'); assert.equal(w.text('tree-eq'), '54 = 2 · 3 · 3 · 3', 'first undo opens the tree again');
  w.go('tree-undo'); assert.equal(w.text('tree-eq'), '54 = 2 · 3 · 9');
  w.start(48); w.prime(5); assert.match(w.text('tree-msg'), /48 không chia hết cho 5 \(48 : 5 dư 3\)/);
  assert.deepEqual(w.done, []);
});

test('widget: button groups, steady buttons that keep the focus, real event names', () => {
  const w = lab();
  ['view', 'guess', 'start', 'primes'].forEach((r) => { assert.equal(w.role(r).tag, 'div'); assert.match(w.role(r).className, /(^| )wk-seg/, r); assert.ok(w.role(r).getAttribute('aria-label'), r + ' has a name'); });
  const b = w.role('view').children[1]; b.dispatch('click'); assert.equal(w.role('view').children[1], b); assert.equal(b.getAttribute('aria-pressed'), 'true'); assert.equal(w.role('view').children[0].getAttribute('aria-pressed'), 'false');
  assert.ok(!w.w.shown(w.role('sieve-grid')) && w.w.shown(w.role('tree-svg')));
  const dead = lab((s) => s.replace("'data-n': String(k), onclick:", "'data-n': String(k), onClick:")); dead.pressCell(2); assert.deepEqual(dead.done, [], 'negative: a wrong event name is noticed');
});

/* ============================================================ rule 91 and reading order */
function treeStates(visit) {
  m.STARTS.forEach((n) => {
    const flat = m.expand(m.factorize(n)), w = lab(); w.view('tree'); w.start(n); visit(w, n + ' start');
    [flat.slice(0, -1), flat.slice(1).reverse()].forEach((seq) => { if (seq.some((p) => p > 7)) return; w.go('tree-reset'); seq.forEach((p, i) => { w.prime(p); visit(w, n + ' step ' + i); }); w.go('tree-close'); visit(w, n + ' closed'); });
  });
}
test('rule 91: every figure and every state of the tree picture, with a negative case for each defect', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps); assert.ok(figs.length >= 20);
  figs.forEach(([p, svg]) => H.checkRule91Svg(svg, p));
  let seen = 0; treeStates((w, name) => { H.checkRule91Svg(w.svg(), name); seen++; }); assert.ok(seen > 40);
  figs.forEach(([p, svg]) => { if (/class="strike"/.test(svg)) assert.match(p, /items/, 'only the sieve cards strike numbers out'); });
});

test('nothing read before a question gives it away: hook, tasks, chain, callouts, widget lines, earlier questions', () => {
  const L = H.readLesson(), lines = [];
  { const w = lab(), add = (r) => lines.push({ vi: w.text(r), en: w.text(r, 'en') });
    add('sieve-msg'); w.pressCell(2); add('sieve-msg'); [3, 5, 7].forEach((p) => { w.pressCell(p); add('ask-text'); w.guess(p * p); add('sieve-msg'); }); }
  treeStates((w) => { const eq = w.text('tree-eq'); lines.push({ vi: eq + ' | ' + w.text('tree-msg'), en: eq + ' | ' + w.text('tree-msg', 'en') }); });
  /* the sieve cards (chain 1-3) print every number up to 50; "72 = 8 · 9" in c-tree72 says nothing about how many primes there are */
  H.checkSeenBefore(L, lines, 'a-code', (scene, id) => /^chain [123]$/.test(scene) && ['p-same', 'a-rows'].includes(id), /p-count: "8" already in c-tree72$/);
});

test('every question: fixed place of the right option, same numbers in both languages, balanced lengths, no answer in wrong feedback', () => {
  const L = H.readLesson(), Q = H.checkQuestions(L, { 'c-nine': 0, 'c-tree72': 0, 'p-error': 0, 'p-two': 0, 'p-connect': 0, 'p-whatif': 0, 'p-same': 0, 'a-rows': 0, 'a-code': 0 });
  H.checkBalance(L);
  Object.values(Q).forEach((q) => {
    if (q.type === 'mcq') ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ': ' + o.feedback[l])));
    if (q.type === 'numeric') ['vi', 'en'].forEach((l) => [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((f) => assert.ok(!H.numbersIn(f[l]).includes(q.answer), q.id + ': ' + f[l])));
  });
});
