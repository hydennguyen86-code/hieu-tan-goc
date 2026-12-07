/* Pure model, factor-tree and column figures, answer facts and the widget run for the m6-primes lesson (Toán 6, Số nguyên tố).
 * Expected values are worked out here from the maths (own trial division, own factor trees), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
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
  for (const n of [24, 36, 60, 72, 90, 100, 105]) {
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
const linesOf = (svg) => [...svg.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)" stroke="([^"]+)" stroke-width="([\d.]+)"/g)].map((x) => ({ x1: +x[1], y1: +x[2], x2: +x[3], y2: +x[4], stroke: x[5], w: +x[6] }));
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
  assert.equal(c7.filter((c) => c.fill === '#86efac' && c.y === 128).length, 4);
  assert.equal(c7.filter((c) => c.fill === '#86efac' && c.y === 162).length, 3);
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
  assert.ok(th.includes('4; 6; 8; 9; 10'));
  th.find((t) => t === '2; 3; 5; 7; 11').split('; ').forEach((s) => assert.ok(refPrime(Number(s)), s));
  th.find((t) => t === '4; 6; 8; 9; 10').split('; ').forEach((s) => { assert.ok(!refPrime(Number(s)) && Number(s) > 1, s); assert.ok(refDivisors(Number(s)).length > 2); });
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
  checkTree(t60a, 19, 60, [2, 3, 2, 5]);
  checkTree(t60b, 19, 60, [2, 2, 3, 5]);
  // tree 60 = 6 x 10 and 60 = 2 x 30, as in the author's list
  const a = readTree(t60a, 19);
  assert.deepEqual(a.root.kids.map((n) => n.v).sort((x, y) => x - y), [6, 10]);
  const b = readTree(t60b, 19);
  assert.deepEqual(b.root.kids.map((n) => n.v).sort((x, y) => x - y), [2, 30]);
  assert.deepEqual(b.internal.map((n) => n.v).sort((x, y) => x - y), [15, 30, 60]);
  const t72 = checkTree(C['c-tree72'].figure.svg, 19, 72, [2, 2, 2, 3, 3]);
  assert.deepEqual(t72.root.kids.map((n) => n.v).sort((x, y) => x - y), [8, 9]);
  assert.deepEqual(m.formatFactors(t72.leaves.map((n) => n.v)), '2³ · 3²');
  const t90 = checkTree(P['p-error'].figure.svg, 19, 90, [2, 5, 9], 9);
  assert.deepEqual(t90.root.kids.map((n) => n.v).sort((x, y) => x - y), [2, 45]);
  assert.equal(2 * 5 * 9, 90, 'the product is right; only the leaf 9 is not prime');
  // review card and summary reuse the 72 and 60 trees
  checkTree(steps.review.cards.find((c) => c.id === 'tree-stop').figure.svg, 19, 72, [2, 2, 2, 3, 3]);
  checkTree(steps.summary.figure.svg, 17, 60, [2, 3, 2, 5]);
  checkTree(steps.summary.keyPoints[3].svg, 19, 60, [2, 3, 2, 5]);
  checkTree(steps.summary.keyPoints[4].svg, 19, 60, [2, 2, 3, 5]);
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
  assert.equal(lines.filter((l) => l.x1 === 150 && l.x2 === 150).length, 1, 'one vertical bar');
});

test('figures: the 30 cakes sit in 5 boxes of 6; the summary map counts match its labels', () => {
  const cs = circlesOf(steps.apply.figure.svg).filter((c) => c.fill === '#fbbf24');
  assert.equal(cs.length, 30);
  assert.equal(new Set(cs.map((c) => c.y)).size, 5, '5 boxes');
  assert.equal(new Set(cs.map((c) => c.x)).size, 6, '6 cakes per box');
  assert.equal(5 * 6, 30);
  assert.ok(plainTexts(steps.apply.figure.svg).some((t) => t.text === '30 = 2 · 3 · 5'));
  assert.equal(2 * 3 * 5, 30);
  const sm = circlesOf(steps.summary.figure.svg);
  assert.equal(sm.filter((c) => c.fill === '#86efac').length, 7, '7 green dots for primes');
  assert.equal(sm.filter((c) => c.fill === '#fdba74').length, 8, '2 x 4 dots for composites');
  assert.equal(sm.filter((c) => c.r === 28).length, 2, 'the 0 and the 1');
  assert.equal(sm.length, 25);
  const labels = plainTexts(steps.summary.figure.svg).map((t) => t.text);
  assert.ok(labels.includes('2; 3; 5; 7; 11')); assert.ok(labels.includes('4; 6; 8; 9; 10')); assert.ok(labels.includes('2² · 3 · 5'));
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

test('practice p-error: 90 = 2 · 5 · 9 has the right product but 9 is not prime; the right answer is 2 · 3² · 5', () => {
  const q = P['p-error'];
  assert.equal(2 * 5 * 9, 90);
  assert.ok(!refPrime(9));
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /9 chưa là số nguyên tố/);
  assert.match(correctOf(q).feedback.vi, /90 = 2 · 3² · 5/);
  assert.equal(m.formatFactors(m.factorize(90)), '2 · 3² · 5');
  assert.equal(2 * 3 ** 2 * 5, 90);
  assert.match(q.options[1].text.vi, /2 · 5 · 9 đúng bằng 90/);
  assert.match(q.options[2].text.vi, /9 · 10/);
  assert.equal(9 * 10, 90, 'starting from 9 x 10 is fine, as the feedback says');
});

test('practice p-two: 2 is prime (divisors 1 and 2) and the only even prime', () => {
  assert.deepEqual(refDivisors(2), [1, 2]);
  for (let n = 3; n <= 200; n++) if (n % 2 === 0) assert.ok(!refPrime(n), n + ' is even and > 2');
  const q = P['p-two'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /2 chỉ có hai ước là 1 và 2/);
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
  q.options.slice(1).forEach((o) => assert.match(o.text.vi, /Số nguyên tố/));
});

test('practice p-whatif: a number > 5 ending in 5 is always composite', () => {
  for (let n = 6; n <= 2000; n++) if (n % 10 === 5) assert.ok(!refPrime(n) && n % 5 === 0, n + ' ends in 5');
  assert.ok(refPrime(5), '5 itself is the exception, so the question says greater than 5');
  const q = P['p-whatif'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /hợp số/);
  assert.equal(refDivisors(15).length, 4, '15 has four divisors (feedback says bốn ước)');
  assert.match(q.options[1].feedback.vi, /bốn ước/);
  assert.equal(25, 5 * 5);
  assert.ok(!q.options[1].correct && !q.options[2].correct);
});

test('practice p-same: 36 = 4 · 9 = 6 · 6, both give 2² · 3²', () => {
  assert.equal(4 * 9, 36); assert.equal(6 * 6, 36);
  assert.equal(m.formatFactors(m.factorize(36)), '2² · 3²');
  assert.equal(m.formatFactors([2, 2, 3, 3]), m.formatFactors([2, 3, 2, 3]));
  const q = P['p-same'];
  assert.equal(q.options.indexOf(correctOf(q)), 0);
  assert.match(correctOf(q).text.vi, /2² · 3²/);
  assert.match(q.options[2].text.vi, /6²/);
  assert.equal(6 ** 2, 36);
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

/* ============================================================ the widget runs in a small fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join('') ; }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node, target) {
  if (node.disabled) return;
  const ev = { target: target || node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const api = {
    host, done, role,
    text: (r) => role(r).textContent.replace(/ /g, ' '),
    cell: (n) => findAll(role('sieve-grid'), (x) => x.tag === 'button' && x.attrs['data-n'] === String(n))[0],
    pressCell: (n) => { const c = api.cell(n); assert.ok(c, 'cell ' + n); click(c); },
    cls: (n) => api.cell(n).className,
    view: (v) => { const b = findAll(role('view'), (x) => x.tag === 'button' && x.attrs['data-value'] === v)[0]; assert.ok(b); click(b); },
    start: (v) => { const b = findAll(role('start'), (x) => x.tag === 'button' && x.attrs['data-value'] === String(v))[0]; assert.ok(b, 'start ' + v); click(b); },
    prime: (p) => { const b = findAll(role('primes'), (x) => x.tag === 'button' && x.attrs['data-p'] === String(p))[0]; assert.ok(b, 'prime ' + p); click(b); },
    nodes: () => findAll(host, (x) => x.attrs['data-role'] === 'node').map((x) => Number(x.attrs['data-v']))
  };
  return api;
}

test('widget: starts on the sieve board with 100 cells, 1 already crossed, and no task done', () => {
  const w = mount();
  const cells = findAll(w.role('sieve-grid'), (x) => x.tag === 'button' && x.attrs['data-n']);
  assert.equal(cells.length, 100);
  assert.deepEqual(cells.map((c) => Number(c.attrs['data-n'])), Array.from({ length: 100 }, (_, i) => i + 1));
  assert.match(w.cls(1), /is-one/);
  for (let n = 2; n <= 100; n++) assert.doesNotMatch(w.cls(n), /is-prime|is-crossed/, 'cell ' + n);
  assert.deepEqual(w.done, []);
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 0/);
  assert.match(w.text('sieve-out'), /Primes circled: 0/);
  assert.match(w.text('sieve-out'), /Hợp số đã gạch: 0/);
  assert.match(w.text('sieve-msg'), /1 đã bị gạch/);
});

test('widget sieve: pressing 5 first is refused with the reason; pressing 2 ticks "sieve-2"', () => {
  const w = mount();
  w.pressCell(5);
  assert.match(w.text('sieve-msg'), /Khoan đã.*số 2/);
  assert.match(w.text('sieve-msg'), /Wait.*2/);
  assert.doesNotMatch(w.cls(5), /is-prime/);
  assert.deepEqual(w.done, []);
  w.pressCell(1);
  assert.match(w.text('sieve-msg'), /1 chỉ có một ước là 1/);
  assert.deepEqual(w.done, []);
  w.pressCell(2);
  assert.deepEqual(w.done, ['sieve-2']);
  assert.match(w.cls(2), /is-prime/);
  assert.match(w.cls(4), /is-crossed/);
  assert.match(w.cls(100), /is-crossed/);
  assert.doesNotMatch(w.cls(9), /is-crossed/);
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 1/);
  assert.match(w.text('sieve-out'), /Hợp số đã gạch: 49/);
  assert.match(w.text('sieve-msg'), /49 bội khác của 2/);
  w.pressCell(4);
  assert.match(w.text('sieve-msg'), /4 đã bị gạch vì 4 = 2 · 2/);
  w.pressCell(2);
  assert.match(w.text('sieve-msg'), /2 là số nguyên tố: chỉ có hai ước là 1 và 2/);
});

test('widget sieve: pressing 2, 3, 5, 7 finishes, ticks "sieve-all", circles 25 and crosses 74', () => {
  const w = mount();
  [2, 3, 5].forEach((p) => { w.pressCell(p); assert.ok(!w.done.includes('sieve-all'), 'not done after ' + p); });
  assert.match(w.text('sieve-out'), /Hợp số đã gạch: 71/, '49 + 16 + 6');
  w.pressCell(7);
  assert.ok(w.done.includes('sieve-all'));
  assert.ok(w.done.includes('sieve-2'));
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 25/);
  assert.match(w.text('sieve-out'), /Hợp số đã gạch: 74/);
  assert.match(w.text('sieve-msg'), /121 lớn hơn 100/);
  assert.match(w.text('sieve-msg'), /có 25 số nguyên tố/);
  for (let n = 2; n <= 100; n++) {
    assert.equal(/is-prime/.test(w.cls(n)), refPrime(n), 'circled ' + n);
    assert.equal(/is-crossed/.test(w.cls(n)), !refPrime(n), 'crossed ' + n);
  }
  assert.equal(w.role('sieve-next').disabled, true, '"next" is disabled when finished');
  // reset
  click(w.role('sieve-reset'));
  assert.match(w.text('sieve-out'), /Số nguyên tố đã khoanh: 0/);
  assert.equal(w.role('sieve-next').disabled, false);
  assert.doesNotMatch(w.cls(2), /is-prime/);
});

test('widget sieve: the "do the next step" button circles the smallest uncrossed number each time', () => {
  const w = mount();
  const order = [];
  for (let i = 0; i < 4; i++) { click(w.role('sieve-next')); order.push(w.cls([2, 3, 5, 7][i])); }
  order.forEach((c) => assert.match(c, /is-prime/));
  assert.ok(w.done.includes('sieve-all'));
});

test('widget tree: 60 with 2, 2, 3, 5 ticks "tree-60" and shows 60 = 2 · 2 · 3 · 5 = 2² · 3 · 5', () => {
  const w = mount();
  w.view('tree');
  assert.match(w.text('tree-eq'), /^60 = \?$/);
  assert.match(w.text('tree-msg'), /Số 60 có viền nét đứt là hợp số/);
  w.prime(7);
  assert.match(w.text('tree-msg'), /60 không chia hết cho 7 \(60 : 7 dư 4\)/);
  assert.match(w.text('tree-msg'), /60 ÷ 7 leaves 4/);
  w.prime(2); w.prime(2);
  assert.deepEqual(w.done, []);
  assert.equal(w.text('tree-eq'), '60 = 2 · 2 · 15');
  assert.deepEqual(w.nodes().sort((a, b) => a - b), [2, 2, 15, 30, 60], 'tree 60 = 2 x 30, 30 = 2 x 15');
  w.prime(3);   // 15 = 3 x 5: the rest 5 is prime, so the tree is finished after three presses
  assert.deepEqual(w.done, ['tree-60']);
  assert.equal(w.text('tree-eq'), '60 = 2 · 2 · 3 · 5 = 2² · 3 · 5');
  assert.match(w.text('tree-msg'), /Xong!.*2² · 3 · 5/);
  w.prime(5);
  assert.deepEqual(w.done, ['tree-60'], 'a press on a finished tree changes nothing');
  assert.deepEqual(w.nodes().sort((a, b) => a - b), [2, 2, 3, 5, 15, 30, 60].sort((a, b) => a - b).filter((v) => v !== 15 || true), 'nodes of the finished tree: 60, 2, 30, 2, 15, 3, 5');
  w.prime(2);
  assert.match(w.text('tree-msg'), /Cây đã xong: 5 là số nguyên tố/);
});

test('widget tree: same number in a different order ticks "tree-again" only for a new order', () => {
  const w = mount();
  w.view('tree');
  [2, 2, 3, 5].forEach((p) => w.prime(p));
  assert.deepEqual(w.done, ['tree-60']);
  click(w.role('tree-reset'));
  assert.equal(w.text('tree-eq'), '60 = ?');
  [2, 2, 3, 5].forEach((p) => w.prime(p));
  assert.ok(!w.done.includes('tree-again'), 'the same order twice is not "another order"');
  click(w.role('tree-reset'));
  [5, 3, 2, 2].forEach((p) => w.prime(p));
  assert.ok(w.done.includes('tree-again'));
  assert.equal(w.text('tree-eq'), '60 = 5 · 3 · 2 · 2 = 2² · 3 · 5');
});

test('widget tree: prime starts and undo', () => {
  const w = mount();
  w.view('tree');
  w.start(97);
  assert.equal(w.text('tree-eq'), '97 = 97');
  assert.match(w.text('tree-msg'), /97 là số nguyên tố, nên cây không mọc được/);
  w.start(72);
  [2, 2, 2, 3, 3].forEach((p) => w.prime(p));
  assert.equal(w.text('tree-eq'), '72 = 2 · 2 · 2 · 3 · 3 = 2³ · 3²');
  click(w.role('tree-undo'));
  assert.equal(w.text('tree-eq'), '72 = 2 · 2 · 2 · 9', 'after undo of the last split the rest is 9');
  w.start(36);
  w.prime(5);
  assert.match(w.text('tree-msg'), /36 không chia hết cho 5 \(36 : 5 dư 1\)/);
  assert.deepEqual(w.done, [], 'no task ticked by these presses');
});
