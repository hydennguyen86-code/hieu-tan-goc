/* Model, answer, figure and widget checks for the m6-divisibility lesson (Quan hệ chia hết; dấu hiệu chia hết cho 2, 5, 3, 9).
 * Every expected value below is worked out from the mathematics (n % m, brute force, counting), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm6-divisibility';
const WIDGET = 'm6-divisibility/row-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const plain = (x) => JSON.parse(JSON.stringify(x));
const L = plain(KL.lessons[ID]);   // plain data: avoids cross-realm deepEqual trouble
const DIV = '⋮', NDIV = '⋮̸';

/* ---------- independent helpers (do not use the model) ---------- */
const sumDigits = (n) => { let s = 0; for (let x = n; x > 0; x = Math.floor(x / 10)) s += x % 10; return s; };
const bruteDivisors = (n) => { const out = []; for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d); return out; };
const num = (s) => Number(String(s).replace(/ /g, ''));
const correctIdx = (q) => q.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
const count = (s, re) => (s.match(re) || []).length;
const textOf = (svg) => svg.replace(/<[^>]+>/g, '\n').split('\n').map((x) => x.trim()).filter(Boolean);

const steps = L.steps;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const chains = steps.why.blocks.filter((b) => b.type === 'chain');
const Q = {};
checks.concat(steps.practice.questions, steps.apply.questions).forEach((q) => { Q[q.id] = q; });
const allQuestions = checks.concat(steps.practice.questions, steps.apply.questions);

/* all {vi, en} pairs in the lesson (and the strings of the figures) */
function walk(o, fn, path) {
  path = path || 'lesson';
  if (Array.isArray(o)) { o.forEach((x, i) => walk(x, fn, path + '[' + i + ']')); return; }
  if (o && typeof o === 'object') {
    if ('vi' in o || 'en' in o) { fn(o, path); return; }
    Object.keys(o).forEach((k) => walk(o[k], fn, path + '.' + k));
  }
}
const pairs = [];
walk(L, (p, path) => pairs.push([p, path]));
const allSvgs = [];
(function gather(o, path) {
  if (Array.isArray(o)) o.forEach((x, i) => gather(x, path + '[' + i + ']'));
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => {
    if (k === 'svg' && typeof o[k] === 'string') allSvgs.push([o[k], path + '.svg']); else gather(o[k], path + '.' + k);
  });
})(L, 'lesson');

/* ===================================================================== model */

test('model: the four tests agree with n % m for every n in 0..5000', () => {
  for (let n = 0; n <= 5000; n++) {
    const t = m.test(n);
    assert.equal(t.by2, n % 2 === 0, n + ' by 2');
    assert.equal(t.by5, n % 5 === 0, n + ' by 5');
    assert.equal(t.by3, n % 3 === 0, n + ' by 3');
    assert.equal(t.by9, n % 9 === 0, n + ' by 9');
    assert.equal(t.last, n % 10, n + ' last digit');
    assert.equal(t.sum, sumDigits(n), n + ' digit sum');
    if (t.by9) assert.ok(t.by3, n + ': by 9 implies by 3');
  }
});

test('model: the four tests agree with n % m for big numbers (up to 9 digits)', () => {
  let seed = 12345;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed; };
  const big = [999999999, 100000000, 123456789, 987654321, 111111111, 888888888, 100000005, 99999999, 1000000];
  for (let i = 0; i < 3000; i++) big.push(rnd() % 1000000000);
  big.forEach((n) => {
    const t = m.test(n);
    assert.equal(t.by2, n % 2 === 0, n);
    assert.equal(t.by5, n % 5 === 0, n);
    assert.equal(t.by3, n % 3 === 0, n);
    assert.equal(t.by9, n % 9 === 0, n);
    assert.equal(t.sum, sumDigits(n), n);
  });
});

test('model: test(133) says none of 2, 3, 5, 9; test(4302) says 2, 3, 9 but not 5', () => {
  const a = m.test(133);
  assert.deepEqual([a.by2, a.by3, a.by5, a.by9], [false, false, false, false]);
  assert.equal(a.last, 3); assert.equal(a.sum, 7);        // 1 + 3 + 3 = 7
  const b = m.test(4302);
  assert.deepEqual([b.by2, b.by3, b.by5, b.by9], [true, true, false, true]);
  assert.equal(b.last, 2); assert.equal(b.sum, 9);        // 4 + 3 + 0 + 2 = 9
});

test('model: digits and digit sums of the worked examples', () => {
  assert.deepEqual(plain(m.digits(234)), [2, 3, 4]);
  assert.deepEqual(plain(m.digits(0)), [0]);
  assert.deepEqual(plain(m.digits(4302)), [4, 3, 0, 2]);
  assert.equal(m.digitSum(234), 9);
  assert.equal(m.digitSum(4302), 9);
  assert.equal(m.digitSum(133), 7);
  assert.equal(m.digitSum(7290), 18);                     // 7 + 2 + 9 + 0
  assert.equal(m.digitSum(0), 0);
  assert.equal(m.lastDigit(133), 3);
  assert.equal(m.lastDigit(0), 0);
  for (let n = 0; n <= 3000; n++) {
    assert.equal(m.digitSum(n), sumDigits(n));
    assert.equal(m.digits(n).length, String(n).length);
    assert.equal(m.digits(n).reduce((a, d) => a * 10 + d, 0), n, 'digits rebuild ' + n);
  }
});

test('model: divides(b, a) is a % b === 0 for b >= 1 and false for b = 0', () => {
  for (let a = 0; a <= 120; a++) {
    assert.equal(m.divides(0, a), false, '0 is never a divisor (a = ' + a + ')');
    for (let b = 1; b <= 130; b++) assert.equal(m.divides(b, a), a % b === 0, b + ' | ' + a);
  }
  assert.equal(m.divides(1, 17), true);                    // 1 divides everything
  assert.equal(m.divides(17, 17), true);                   // a number divides itself
  assert.equal(m.divides(7, 0), true);                     // 0 = 7 · 0
  assert.equal(m.divides(40, 20), false);                  // a divisor is never bigger than the number (a > 0)
  assert.equal(m.divides(3, 12), true);
  assert.equal(m.divides(5, 12), false);
});

test('model: divisors(n) equals brute force for n in 1..100 and is ascending, from 1 to n', () => {
  for (let n = 1; n <= 100; n++) {
    const d = plain(m.divisors(n));
    assert.deepEqual(d, bruteDivisors(n), 'divisors of ' + n);
    assert.equal(d[0], 1);
    assert.equal(d[d.length - 1], n);
    d.forEach((x) => assert.equal(n % x, 0));
    d.forEach((x) => assert.ok(d.includes(n / x), 'divisors come in pairs: ' + x + ' of ' + n));
  }
  assert.equal(m.divisors(0), null);                       // every number divides 0: no finite list
});

test('model: the divisor lists used in the lesson', () => {
  assert.deepEqual(plain(m.divisors(12)), [1, 2, 3, 4, 6, 12]);
  assert.deepEqual(plain(m.divisors(18)), [1, 2, 3, 6, 9, 18]);
  assert.deepEqual(plain(m.divisors(20)), [1, 2, 4, 5, 10, 20]);
  assert.deepEqual(plain(m.divisors(36)), [1, 2, 3, 4, 6, 9, 12, 18, 36]);
  assert.deepEqual(plain(m.divisors(1)), [1]);
  assert.deepEqual(plain(m.divisors(7)), [1, 7]);          // a number with exactly two divisors
  assert.deepEqual(plain(m.divisors(24)), [1, 2, 3, 4, 6, 8, 12, 24]);   // the mission: 24 beans
});

test('model: pairs(n) are the rectangles d x (n / d) with d <= n / d', () => {
  assert.deepEqual(plain(m.pairs(12)), [[1, 12], [2, 6], [3, 4]]);
  assert.deepEqual(plain(m.pairs(36)), [[1, 36], [2, 18], [3, 12], [4, 9], [6, 6]]);
  assert.deepEqual(plain(m.pairs(7)), [[1, 7]]);
  for (let n = 1; n <= 100; n++) {
    const p = plain(m.pairs(n));
    p.forEach(([a, b]) => { assert.equal(a * b, n); assert.ok(a <= b); });
    const all = [];
    p.forEach(([a, b]) => { all.push(a); if (b !== a) all.push(b); });
    assert.deepEqual(all.sort((x, y) => x - y), bruteDivisors(n), 'pairs cover every divisor once: ' + n);
  }
});

test('model: multiples(n, max) lists 0, n, 2n, ... up to and including max', () => {
  assert.equal(m.multiples(4, 40).length, 11);             // 0, 4, ..., 40
  assert.deepEqual(plain(m.multiples(4, 40)), [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40]);
  assert.equal(m.multiples(6, 39).length, 7);              // 0, 6, 12, 18, 24, 30, 36
  assert.deepEqual(plain(m.multiples(6, 39)), [0, 6, 12, 18, 24, 30, 36]);
  assert.deepEqual(plain(m.multiples(7, 28)), [0, 7, 14, 21, 28]);
  assert.deepEqual(plain(m.multiples(5, 4)), [0]);
  assert.deepEqual(plain(m.multiples(0, 50)), [0]);
  for (let n = 1; n <= 20; n++) for (let max = 0; max <= 100; max++) {
    const brute = []; for (let x = 0; x <= max; x++) if (x % n === 0) brute.push(x);
    assert.deepEqual(plain(m.multiples(n, max)), brute, 'multiples of ' + n + ' up to ' + max);
  }
});

test('model: a is a multiple of b exactly when b is a divisor of a (both views agree)', () => {
  for (let b = 1; b <= 15; b++) {
    const mult = plain(m.multiples(b, 150));
    for (let a = 0; a <= 150; a++) assert.equal(mult.includes(a), m.divides(b, a), a + ' and ' + b);
  }
});

test('model: arrange keeps rows * cols + rest = n with rest < rows', () => {
  for (let n = 0; n <= 60; n++) for (let rows = 1; rows <= 65; rows++) {
    const a = m.arrange(n, rows);
    assert.equal(a.rows, rows);
    assert.equal(a.rows * a.cols + a.rest, n, n + ' in ' + rows + ' rows');
    assert.ok(a.rest >= 0 && a.rest < rows, 'rest ' + a.rest + ' < rows ' + rows);
    assert.ok(Number.isInteger(a.cols) && a.cols >= 0);
    assert.equal(a.exact, a.rest === 0);
    assert.equal(a.exact, n % rows === 0);
  }
});

test('model: arrange worked examples (12 candies in 3 rows and in 5 rows)', () => {
  const a = m.arrange(12, 3);
  assert.deepEqual([a.cols, a.rest, a.exact], [4, 0, true]);
  const b = m.arrange(12, 5);
  assert.deepEqual([b.cols, b.rest, b.exact], [2, 2, false]);   // 12 = 2 · 5 + 2
  const c = m.arrange(7, 12);                                   // more rows than candies
  assert.deepEqual([c.cols, c.rest], [0, 7]);
  const d = m.arrange(36, 9);
  assert.deepEqual([d.cols, d.rest], [4, 0]);
  assert.throws(() => m.arrange(12, 0));                        // zero rows is not allowed
});

test('model: arrange has no remainder exactly for the divisors of n (the rows strip)', () => {
  for (let n = 1; n <= 40; n++) {
    const exactRows = []; for (let r = 1; r <= n; r++) if (m.arrange(n, r).exact) exactRows.push(r);
    assert.deepEqual(exactRows, bruteDivisors(n), 'n = ' + n);
  }
});

test('model: sumRule counts the terms that are not divisible', () => {
  for (let mm = 1; mm <= 9; mm++) {
    [[12, 18], [12, 7], [7, 5], [6, 10], [35, 20, 3], [0], [0, 0, 5], [4, 8, 12, 16], [5, 5, 5, 5]].forEach((terms) => {
      const r = m.sumRule(terms, mm);
      const notDiv = terms.filter((t) => t % mm !== 0).length;
      const total = terms.reduce((a, b) => a + b, 0);
      assert.equal(r.notCount, notDiv);
      assert.equal(r.total, total);
      assert.equal(r.actual, total % mm === 0);
    });
  }
});

test('model: sumRule verdicts are logically right (yes / no / unknown)', () => {
  let seen = { yes: 0, no: 0, unknown: 0 }, unknownTrue = 0, unknownFalse = 0;
  for (let mm = 1; mm <= 12; mm++) for (let a = 0; a <= 30; a++) for (let b = 0; b <= 30; b++) for (const c of [0, 3, 12, 25]) {
    const terms = [a, b, c];
    const r = m.sumRule(terms, mm);
    const notDiv = terms.filter((t) => t % mm !== 0).length;
    const truth = (a + b + c) % mm === 0;
    if (notDiv === 0) assert.equal(r.verdict, 'yes');
    else if (notDiv === 1) assert.equal(r.verdict, 'no');
    else assert.equal(r.verdict, 'unknown');
    seen[r.verdict]++;
    /* soundness: a definite verdict is never contradicted by the real answer */
    if (r.verdict === 'yes') assert.equal(truth, true, terms + ' mod ' + mm);
    if (r.verdict === 'no') assert.equal(truth, false, terms + ' mod ' + mm);
    if (r.verdict === 'unknown') { if (truth) unknownTrue++; else unknownFalse++; }
  }
  assert.ok(seen.yes > 0 && seen.no > 0 && seen.unknown > 0, 'all three verdicts occur');
  assert.ok(unknownTrue > 0 && unknownFalse > 0, '"unknown" really is unknown: both real answers happen');
});

test('model: sumRule worked examples of the lesson', () => {
  assert.equal(m.sumRule([12, 18], 3).verdict, 'yes');            // 30 = 3 · 10
  assert.equal(m.sumRule([12, 7], 3).verdict, 'no');              // 19 = 3 · 6 + 1
  const s = m.sumRule([35, 20, 3], 5);
  assert.deepEqual([s.verdict, s.notCount, s.total, s.actual], ['no', 1, 58, false]);
  const u = m.sumRule([7, 5], 3);
  assert.deepEqual([u.verdict, u.notCount, u.total, u.actual], ['unknown', 2, 12, true]);
  const w = m.sumRule([6, 10], 4);
  assert.deepEqual([w.verdict, w.notCount, w.total, w.actual], ['unknown', 2, 16, true]);
  assert.equal(m.sumRule([7, 4], 3).verdict, 'unknown');          // 7 and 4 both leave 1; 11 leaves 2: still "unknown"
  assert.equal(m.sumRule([7, 4], 3).actual, false);
  assert.throws(() => m.sumRule([1, 2], 0));                      // divisor 0 is not allowed
});

test('model: fmt groups thousands with a plain space', () => {
  assert.equal(m.fmt(0), '0');
  assert.equal(m.fmt(999), '999');
  assert.equal(m.fmt(1000), '1 000');
  assert.equal(m.fmt(1002), '1 002');
  assert.equal(m.fmt(2340), '2 340');
  assert.equal(m.fmt(4302), '4 302');
  assert.equal(m.fmt(12345), '12 345');
  assert.equal(m.fmt(100000), '100 000');
  assert.equal(m.fmt(1234567), '1 234 567');
  assert.equal(m.fmt(999999999), '999 999 999');
  for (let n = 0; n <= 20000; n += 7) {
    const f = m.fmt(n);
    assert.equal(f.replace(/ /g, ''), String(n));
    assert.ok(/^\d{1,3}( \d{3})*$/.test(f), f);
  }
});

test('model: setText writes sets like SGK (vi: "; " en: ", ")', () => {
  assert.equal(m.setText([1, 2, 3], 'vi'), '{1; 2; 3}');
  assert.equal(m.setText([1, 2, 3], 'en'), '{1, 2, 3}');
  assert.equal(m.setText([1, 2, 4, 5, 10, 20], 'vi'), '{1; 2; 4; 5; 10; 20}');
  assert.equal(m.setText([1002, 4302], 'vi'), '{1 002; 4 302}');
  assert.equal(m.setText([], 'vi'), '{}');
});

test('model: parse reads what a child types', () => {
  assert.equal(m.parse('4 302'), 4302);
  assert.equal(m.parse('4.302'), 4302);                     // a dot between groups
  assert.equal(m.parse('4302'), 4302);
  assert.equal(m.parse('  133 '), 133);
  assert.equal(m.parse('0'), 0);
  assert.equal(m.parse('007'), 7);
  assert.equal(m.parse('000'), 0);
  assert.equal(m.parse('123456789'), 123456789);            // 9 digits is the limit
  assert.equal(m.parse('12a'), null);
  assert.equal(m.parse(''), null);
  assert.equal(m.parse('   '), null);
  assert.equal(m.parse(null), null);
  assert.equal(m.parse(undefined), null);
  assert.equal(m.parse('-5'), null);
  assert.equal(m.parse('1234567890'), null);                // 10 digits: too long
  assert.equal(m.parse('abc'), null);
  assert.equal(m.parse('12,5'), null);
  for (let n = 0; n <= 999999999; n = n * 3 + 1) assert.equal(m.parse(m.fmt(n)), n, 'round trip ' + n);
});

test('model: constants and bad input', () => {
  assert.equal(m.MAX_N, 40);
  assert.equal(m.MAX_DIGITS, 9);
  assert.equal(m.DIV, DIV);
  assert.equal(m.NDIV, NDIV);
  [-1, 1.5, NaN, '3', null].forEach((bad) => {
    assert.throws(() => m.divides(3, bad), undefined, 'divides(3, ' + bad + ')');
    assert.throws(() => m.divisors(bad), undefined, 'divisors(' + bad + ')');
    assert.throws(() => m.digitSum(bad), undefined, 'digitSum(' + bad + ')');
  });
});

/* ===================================================================== lesson structure */

test('lesson: registered with the right id and all the steps', () => {
  assert.equal(L.id, ID);
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(L.steps[k], 'step ' + k));
  assert.equal(L.steps.explore.widget, WIDGET);
  assert.ok(KL.widgets[WIDGET], 'widget registered');
  const node = KL.nodes && (Array.isArray(KL.nodes) ? KL.nodes.find((n) => n.id === ID) : KL.nodes[ID]);
  assert.ok(node, 'in the manifest');
  assert.equal(node.grade, 6);
  assert.equal(node.subject, 'math');
});

test('lesson: the four explore tasks are the ones the widget can complete', () => {
  assert.deepEqual(L.steps.explore.tasks.map((t) => t.id), ['all12', 'rest', 'last3', 'by3not9']);
  L.steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' is ticked by the widget'));
});

test('lesson: question ids are the expected ones and unique', () => {
  const ids = allQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  assert.deepEqual(ids.slice().sort(), ['dv-a-money', 'dv-a-pack9', 'dv-a-teams', 'dv-c-4302', 'dv-c-u18', 'dv-p-25x', 'dv-p-349', 'dv-p-39', 'dv-p-grade3', 'dv-p-mult6', 'dv-p-sum5', 'dv-p-twonot', 'dv-p-u20']);
});

test('lesson: the summary links to earlier knowledge and the next lesson, and a "connect" question exists', () => {
  const links = L.steps.summary.links.map((l) => l.lesson);
  assert.deepEqual(links.sort(), ['m3-mul-div', 'm6-primes']);
  links.forEach((id) => assert.ok(KL.nodes.find ? KL.nodes.find((n) => n.id === id) : KL.nodes[id], id + ' exists in the manifest'));
  assert.ok(steps.practice.questions.some((q) => q.kind === 'connect'));
  const next = (KL.nodes.find ? KL.nodes.find((n) => n.id === 'm6-primes') : KL.nodes['m6-primes']);
  assert.ok(next.prerequisites.includes(ID), 'm6-primes needs this lesson');
});

/* ===================================================================== bilingual text */

test('text: every string has a non-empty vi and en', () => {
  assert.ok(pairs.length > 150, 'found ' + pairs.length + ' texts');
  pairs.forEach(([p, path]) => {
    assert.equal(typeof p.vi, 'string', path + '.vi');
    assert.equal(typeof p.en, 'string', path + '.en');
    assert.ok(p.vi.trim().length > 0, path + '.vi is empty');
    assert.ok(p.en.trim().length > 0, path + '.en is empty');
    assert.doesNotMatch(p.vi + p.en, /undefined|NaN|\[object/, path);
  });
});

test('text: figure alt texts and card faces are bilingual too', () => {
  const figs = [];
  (function g(o, path) {
    if (Array.isArray(o)) o.forEach((x, i) => g(x, path + '[' + i + ']'));
    else if (o && typeof o === 'object') {
      if (typeof o.svg === 'string') figs.push([o, path]);
      Object.keys(o).forEach((k) => { if (k !== 'svg') g(o[k], path + '.' + k); });
    }
  })(L, 'lesson');
  assert.ok(figs.length >= 20);
  figs.forEach(([f, path]) => {
    assert.ok(f.alt && f.alt.vi && f.alt.en, path + ' has alt in both languages');
    assert.ok(f.svg.startsWith('<svg'), path);
  });
  L.steps.review.cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id); });
});

test('text: numbers of 1 000 or more use a space as thousands separator (vi, en and figures)', () => {
  const bad = [];
  const scan = (s, where) => {
    if (/\d{4,}/.test(s)) bad.push(where + ': 4+ digits stuck together in "' + s + '"');
    if (/\d[.,]\d{3}(?!\d)/.test(s)) bad.push(where + ': "." or "," as thousands separator in "' + s + '"');
    if (/\d \d{3}/.test(s)) bad.push(where + ': non-breaking space in "' + s + '"');
  };
  pairs.forEach(([p, path]) => { scan(p.vi, path + '.vi'); scan(p.en, path + '.en'); });
  allSvgs.forEach(([svg, path]) => textOf(svg).forEach((t) => scan(t, path)));
  assert.deepEqual(bad, []);
  /* and the big numbers of the lesson really appear written with the space */
  const all = pairs.map(([p]) => p.vi + ' ' + p.en).join(' ');
  ['4 302', '2 340', '1 002', '1 001'].forEach((s) => assert.ok(all.includes(s), s + ' is used'));
});

/* sentences like "a = k · b + r" and "15 ⋮ 3" in the text must be true */
const evalSide = (s) => {
  const t = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/·/g, '*');
  if (!/^[\d\s+*()\-]+$/.test(t)) return NaN;
  try { return Function('return (' + t + ')')(); } catch (e) { return NaN; }
};
const unquote = (s) => s.replace(/\u201c[^\u201d]*\u201d/g, ' ');   // what a child says in quotes may be false on purpose
function equationsIn(s) {
  const out = [];
  const re = /(?<!\d [:÷] )[\d(][\d ·+=()\-]*[\d)]/g;
  let mt;
  while ((mt = re.exec(s))) if (mt[0].includes('=')) out.push(mt[0].trim());
  return out;
}
const claimsIn = (s, lang) => {
  const out = [];
  let mt;
  const sym = /(\d+(?: \d{3})*) (⋮̸?) (\d+)/g;
  while ((mt = sym.exec(s))) out.push([num(mt[1]), num(mt[3]), mt[2] === DIV, mt[0]]);
  const re = lang === 'vi' ? /(\d+(?: \d{3})*) (không )?chia hết cho (\d+)/g : /(\d+(?: \d{3})*) is (not )?divisible by (\d+)/g;
  while ((mt = re.exec(s))) out.push([num(mt[1]), num(mt[3]), !mt[2], mt[0]]);
  const div = lang === 'vi' ? /(\d+(?: \d{3})*) (không )?phải là ước của (\d+)/g : /(\d+(?: \d{3})*) is (not )?a divisor of (\d+)/g;
  while ((mt = div.exec(s))) out.push([num(mt[3]), num(mt[1]), !mt[2], mt[0]]);
  return out;
};

test('text: every equation written in vi and en text is arithmetically true', () => {
  const bad = []; let n = 0;
  const scan = (s, where) => equationsIn(unquote(s)).forEach((eq) => {
    const sides = eq.split('=').map(evalSide);
    n++;
    if (sides.some((x) => Number.isNaN(x)) || sides.some((x) => x !== sides[0])) bad.push(where + ': ' + eq + ' -> ' + sides);
  });
  pairs.forEach(([p, path]) => { scan(p.vi, path + '.vi'); scan(p.en, path + '.en'); });
  allSvgs.forEach(([svg, path]) => textOf(svg).forEach((t) => scan(t, path)));
  assert.ok(n > 100, 'checked ' + n + ' equations');
  assert.deepEqual(bad, []);
});

test('text: every "a ⋮ b", "a chia hết cho b", "a is divisible by b" claim is true', () => {
  const bad = []; let n = 0;
  const scan = (s, lang, where) => claimsIn(unquote(s), lang).forEach(([a, b, yes, txt]) => {
    n++;
    if ((a % b === 0) !== yes) bad.push(where + ': "' + txt + '" is ' + (a % b === 0 ? 'true' : 'false') + ' for ' + a + ' and ' + b);
  });
  pairs.forEach(([p, path]) => { scan(p.vi, 'vi', path + '.vi'); scan(p.en, 'en', path + '.en'); });
  allSvgs.forEach(([svg, path]) => textOf(svg).forEach((t) => scan(t, 'vi', path)));
  assert.ok(n > 40, 'checked ' + n + ' claims');
  assert.deepEqual(bad, []);
});

/* ===================================================================== questions */

test('questions: single choice has exactly one correct option, and all options differ', () => {
  allQuestions.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(correctIdx(q).length, 1, q.id + ' has exactly one correct option');
    assert.ok(q.options.length >= 3, q.id);
    const vi = q.options.map((o) => o.text.vi), en = q.options.map((o) => o.text.en);
    assert.equal(new Set(vi).size, vi.length, q.id + ' distinct vi options');
    assert.equal(new Set(en).size, en.length, q.id + ' distinct en options');
    q.options.forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' every option has feedback'));
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain');
  });
  assert.equal(allQuestions.filter((q) => q.type === 'mcq').length, 9);
});

test('hook: 133 books cannot be shared on 3 shelves (133 = 3 · 44 + 1); the answer is index 1', () => {
  const h = steps.hook;
  assert.equal(133 % 3, 1);
  assert.equal(3 * 44 + 1, 133);
  assert.equal(sumDigits(133), 7);
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.match(h.options[h.answer].text.vi, /Không được, còn thừa 1 cuốn/);
  assert.match(h.options[h.answer].text.en, /No, 1 book is left over/);
  assert.match(h.options[0].text.vi, /Được/);             // "yes, because it ends in 3": wrong
  assert.match(h.options[2].text.vi, /lẻ/);               // "no, because odd": right verdict, wrong reason
  assert.match(h.reveal.vi, /133 = 3 · 44 \+ 1/);
  assert.match(h.reveal.vi, /1 \+ 3 \+ 3 = 7/);
  assert.match(h.reveal.en, /133 = 3 · 44 \+ 1/);
  assert.match(h.prompt.vi, /133/);
  assert.match(h.scenario.vi, /133/);
  assert.equal(correctIdx({ options: h.options.map((o, i) => ({ correct: i === h.answer })) }).length, 1);
});

test('check dv-c-u18: the options are Ư(18), Ư(18) without 1 and 18, and Ư(18) plus 36', () => {
  const q = Q['dv-c-u18'];
  const truth = bruteDivisors(18);
  assert.deepEqual(truth, [1, 2, 3, 6, 9, 18]);
  const sets = q.options.map((o) => (o.text.vi.match(/\d+/g) || []).map(Number));
  const en = q.options.map((o) => (o.text.en.match(/\d+/g) || []).map(Number));
  assert.deepEqual(sets, en, 'vi and en list the same numbers');
  assert.deepEqual(correctIdx(q), [0]);
  assert.deepEqual(sets[0], truth);
  sets.forEach((s, i) => { if (i !== 0) assert.notDeepEqual(s, truth, 'distractor ' + i + ' is not Ư(18)'); });
  assert.deepEqual(sets[1], truth.filter((d) => d !== 1 && d !== 18));
  assert.deepEqual(sets[2], truth.concat([36]));
  assert.equal(m.setText(truth, 'vi'), q.options[0].text.vi);
  assert.equal(m.setText(truth, 'en'), q.options[0].text.en);
});

test('check dv-c-4302: 4 302 is divisible by 2, 3, 9 and not by 5', () => {
  const q = Q['dv-c-4302'];
  assert.equal(4302 % 2, 0); assert.equal(4302 % 5, 2); assert.equal(4302 % 3, 0); assert.equal(4302 % 9, 0);
  assert.equal(4 + 3 + 0 + 2, 9);
  assert.deepEqual(correctIdx(q), [0]);
  assert.equal(q.options[0].text.vi, '2, 3 và 9');
  assert.match(q.options[0].feedback.vi, /4 \+ 3 \+ 0 \+ 2 = 9/);
  assert.equal(q.options[1].text.vi, 'Chỉ 2');            // forgets 3 and 9 (false: 3 and 9 divide it)
  assert.equal(q.options[2].text.vi, '2 và 3, không có 9'); // false: 9 divides it
});

test('practice dv-p-u20: classify into divisors of 20 and non-divisors', () => {
  const q = Q['dv-p-u20'];
  assert.deepEqual(q.buckets.map((b) => b.id), ['yes', 'no']);
  const truth = bruteDivisors(20);
  assert.deepEqual(truth, [1, 2, 4, 5, 10, 20]);
  const bucketIds = q.buckets.map((b) => b.id);
  const seen = [];
  q.items.forEach((it) => {
    assert.ok(bucketIds.includes(it.bucket), it.text.vi + ' uses a real bucket');
    assert.equal(it.text.vi, it.text.en);
    const v = num(it.text.vi);
    seen.push(v);
    assert.equal(it.bucket, 20 % v === 0 ? 'yes' : 'no', v + ' is ' + (20 % v === 0 ? '' : 'not ') + 'a divisor of 20');
    assert.ok(it.feedback.vi && it.feedback.en);
  });
  assert.equal(new Set(seen).size, seen.length, 'no number twice');
  seen.filter((v) => 20 % v === 0).forEach((v) => assert.ok(truth.includes(v)));
  assert.deepEqual(seen.filter((v) => 20 % v === 0).sort((a, b) => a - b), [1, 4, 5, 20], 'the divisors offered (a sample of the six)');
  assert.ok(q.items.some((it) => it.bucket === 'no'));
  assert.ok(seen.includes(40), 'the multiple 40 is a distractor');
  assert.ok(seen.includes(1) && seen.includes(20), '1 and 20 are included');
  /* remainders quoted in the feedback */
  const fb = (v) => q.items.find((it) => num(it.text.vi) === v).feedback.vi;
  assert.match(fb(3), /20 = 3 · 6 \+ 2/); assert.equal(3 * 6 + 2, 20);
  assert.match(fb(8), /20 = 8 · 2 \+ 4/); assert.equal(8 * 2 + 4, 20);
  assert.match(fb(40), /40 = 20 · 2/);
  assert.match(q.explain.vi, /\{1; 2; 4; 5; 10; 20\}/);
});

test('practice dv-p-349: 349 is not divisible by 9 (digit sum 16), and 19 / 27 / 45 in the feedback are right', () => {
  const q = Q['dv-p-349'];
  assert.equal(3 + 4 + 9, 16);
  assert.notEqual(349 % 9, 0);
  assert.equal(349 % 10, 9);
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /3 \+ 4 \+ 9 = 16/);
  assert.equal(19 % 9, 1); assert.equal(Math.floor(19 / 9), 2);        // "19 : 9 = 2 dư 1"
  assert.match(q.options[1].feedback.vi, /19 : 9 = 2 dư 1/);
  assert.ok(27 % 2 === 1 && 27 % 9 === 0 && 45 % 2 === 1 && 45 % 9 === 0);   // odd but divisible by 9
  assert.match(q.options[2].feedback.vi, /27 và 45/);
  assert.equal(349 % 2, 1);                                            // 349 is odd, so "odd" is a true fact but not the reason
});

test('practice dv-p-sum5: 35 + 20 + 3 = 58 is not divisible by 5 (exactly one term is not)', () => {
  const q = Q['dv-p-sum5'];
  const terms = [35, 20, 3];
  assert.equal(35 % 5, 0); assert.equal(20 % 5, 0); assert.notEqual(3 % 5, 0);
  assert.equal(35 + 20 + 3, 58);
  assert.notEqual(58 % 5, 0);
  assert.equal(m.sumRule(terms, 5).verdict, 'no');
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /^Không/);
  assert.match(q.options[1].text.vi, /^Có/);                           // "yes" is wrong
  assert.match(q.options[0].feedback.vi, /58 tận cùng là 8/);
  assert.match(q.options[2].text.vi, /58/);
});

test('practice dv-p-twonot: two terms not divisible by 4 can still have a divisible sum (6 + 10 = 16)', () => {
  const q = Q['dv-p-twonot'];
  assert.notEqual(6 % 4, 0); assert.notEqual(10 % 4, 0);
  assert.equal((6 + 10) % 4, 0);
  assert.equal(m.sumRule([6, 10], 4).verdict, 'unknown');
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /^Sai.*6 \+ 10 = 16/);
  assert.match(q.options[0].text.en, /^False/);
  assert.equal(6 % 4, 2); assert.equal(10 % 4, 2); assert.equal(2 + 2, 4);   // "6 dư 2, 10 dư 2, ghép thành 4"
  assert.match(q.options[0].feedback.vi, /6 dư 2, 10 dư 2/);
  assert.ok(q.options.slice(1).every((o) => /^Đúng/.test(o.text.vi)), 'both distractors claim the (false) statement');
  assert.equal((7 + 5) % 3, 0);                                         // the picture it recalls
});

test('practice dv-p-39: every number goes in the box that its digit sum says', () => {
  const q = Q['dv-p-39'];
  assert.deepEqual(q.buckets.map((b) => b.id), ['nine', 'three', 'none']);
  const want = (n) => (sumDigits(n) % 9 === 0 ? 'nine' : sumDigits(n) % 3 === 0 ? 'three' : 'none');
  const vals = [];
  q.items.forEach((it) => {
    assert.equal(it.text.vi, it.text.en);
    const v = num(it.text.vi);
    vals.push(v);
    assert.equal(it.bucket, want(v), v);
    assert.equal(it.bucket, v % 9 === 0 ? 'nine' : v % 3 === 0 ? 'three' : 'none', v + ' by real division');
    /* the feedback quotes the digit sum */
    const digits = String(v).split('').join(' + ');
    assert.ok(it.feedback.vi.includes(digits + ' = ' + sumDigits(v)), v + ' feedback shows ' + digits + ' = ' + sumDigits(v));
  });
  assert.deepEqual(vals, [405, 738, 123, 1002, 233, 1001]);
  ['nine', 'three', 'none'].forEach((b) => assert.ok(q.items.filter((it) => it.bucket === b).length >= 2, b + ' has at least two numbers'));
  assert.equal(q.items.filter((it) => it.text.vi.length >= 5).every((it) => / /.test(it.text.vi)), true, 'numbers over 999 carry the space');
  assert.equal(q.items.find((it) => num(it.text.vi) === 1002).text.vi, '1 002');
  assert.equal(q.items.find((it) => num(it.text.vi) === 1001).text.vi, '1 001');
  assert.ok(vals.includes(233) && 233 % 10 === 3, '233 ends in 3 but is not divisible by 3');
});

test('practice dv-p-mult6: there are 7 multiples of 6 below 40 (0 included)', () => {
  const q = Q['dv-p-mult6'];
  const list = []; for (let k = 0; 6 * k < 40; k++) list.push(6 * k);
  assert.deepEqual(list, [0, 6, 12, 18, 24, 30, 36]);
  assert.equal(q.answer, list.length);
  assert.equal(q.answer, 7);
  assert.equal(q.tolerance, 0);
  const errs = q.commonErrors.map((e) => e.value);
  assert.deepEqual(errs.slice().sort(), [6, 8]);
  errs.forEach((e) => assert.notEqual(e, q.answer));
  assert.equal(list.length - 1, 6, 'forgetting 0 gives 6');
  assert.equal(list.concat([42]).length, 8, 'counting 42 gives 8');
  assert.ok(42 > 40);
  assert.match(q.explain.vi, /0; 6; 12; 18; 24; 30; 36/);
  assert.match(q.explain.vi, /7 số/);
  assert.equal(q.commonErrors.find((e) => e.value === 8).feedback.vi.includes('6 · 7 = 42'), true);
});

test('practice dv-p-25x: the digit * in 25* with 2 | 25* and 9 | 25* is 2 only (252)', () => {
  const q = Q['dv-p-25x'];
  const fits = []; for (let d = 0; d <= 9; d++) { const n = 250 + d; if (n % 2 === 0 && n % 9 === 0) fits.push(d); }
  assert.deepEqual(fits, [2]);
  assert.equal(252 % 18, 0);
  assert.equal(q.answer, fits[0]);
  assert.equal(q.tolerance, 0);
  q.commonErrors.forEach((e) => {
    assert.notEqual(e.value, q.answer);
    const n = 250 + e.value;
    assert.equal(n % 2, 0, '25' + e.value + ' is even (the error is plausible)');
    assert.notEqual(n % 9, 0, '25' + e.value + ' is not divisible by 9');
    assert.ok(e.feedback.vi.includes(String(2 + 5 + e.value)), 'feedback shows the digit sum ' + (2 + 5 + e.value));
  });
  assert.deepEqual(q.commonErrors.map((e) => e.value).sort(), [0, 4]);
  assert.equal(2 + 5 + 0, 7); assert.equal(2 + 5 + 4, 11);
});

test('practice dv-p-grade3: 13 is not divisible by 4 (13 = 4 · 3 + 1)', () => {
  const q = Q['dv-p-grade3'];
  assert.equal(13 % 4, 1); assert.equal(Math.floor(13 / 4), 3); assert.equal(4 * 3 + 1, 13);
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /^Không/);
  assert.match(q.options[0].feedback.vi, /13 = 4 · 3 \+ 1/);
  assert.equal(q.kind, 'connect');
});

test('apply dv-a-teams: teams of 5 to 10 out of 36 children have 6 or 9 children', () => {
  const q = Q['dv-a-teams'];
  const sizes = bruteDivisors(36).filter((d) => d >= 5 && d <= 10);
  assert.deepEqual(sizes, [6, 9]);
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /6 bạn hoặc 9 bạn/);
  assert.match(q.options[0].text.en, /6 or 9/);
  assert.equal(36 / 6, 6); assert.equal(36 / 9, 4);                      // 6 teams of 6, 4 teams of 9
  assert.match(q.options[0].feedback.vi, /6 đội 6 bạn hoặc 4 đội 9 bạn/);
  assert.match(q.options[0].feedback.vi, /\{1; 2; 3; 4; 6; 9; 12; 18; 36\}/);
  /* distractors: 8 is not a divisor of 36 (36 = 8 · 4 + 4); "only 6" misses 9 */
  assert.equal(36 % 8, 4);
  assert.match(q.options[1].text.vi, /8/);
  assert.match(q.options[1].feedback.vi, /36 = 8 · 4 \+ 4/);
  assert.match(q.options[2].text.vi, /Chỉ 6/);
  assert.match(q.options[2].feedback.vi, /36 = 9 · 4/);
});

test('apply dv-a-pack9: 2 340 sweets in bags of 9 leave none (digit sum 9, 2 340 = 9 · 260)', () => {
  const q = Q['dv-a-pack9'];
  assert.equal(2 + 3 + 4 + 0, 9);
  assert.equal(2340 % 9, 0);
  assert.equal(9 * 260, 2340);
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /Không thừa, vì 2 \+ 3 \+ 4 \+ 0 = 9/);
  assert.match(q.options[0].feedback.vi, /260 gói/);
  assert.match(q.prompt.vi, /2 340/);
  assert.match(q.prompt.en, /2 340/);
  assert.equal(2340 % 10, 0);                                             // ends in 0, not 9: the wrong reason in option 2
});

test('apply dv-a-money: 132 thousand is not a multiple of 5 thousand (so the count is wrong)', () => {
  const q = Q['dv-a-money'];
  assert.equal(132 % 5, 2);
  assert.equal(132 % 2, 0);                                               // distractor: divisible by 2
  assert.equal(1 + 3 + 2, 6);
  assert.equal(6 % 3, 0);                                                 // distractor: digit sum is divisible by 3 (true but irrelevant)
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /^Không, vì 132 không chia hết cho 5/);
  assert.match(q.options[1].text.vi, /132 chia hết cho 2/);
  assert.match(q.options[2].text.vi, /1 \+ 3 \+ 2 = 6/);
});

test('numeric questions: answers are numbers, tolerance 0, feedback present, error values never equal the answer', () => {
  allQuestions.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.equal(typeof q.answer, 'number', q.id);
    assert.ok(Number.isInteger(q.answer));
    assert.equal(q.tolerance, 0, q.id);
    assert.ok(q.commonErrors.length >= 2, q.id);
    q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer, q.id + ' error value equals the answer'); assert.ok(e.feedback.vi && e.feedback.en, q.id); });
    assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length, q.id + ' distinct error values');
    assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en && q.explain.vi && q.explain.en, q.id);
  });
  assert.equal(allQuestions.filter((q) => q.type === 'numeric').length, 2);
});

test('classify questions: items sit in real buckets, every bucket is used, no duplicate items', () => {
  allQuestions.filter((q) => q.type === 'classify').forEach((q) => {
    const ids = q.buckets.map((b) => b.id);
    assert.equal(new Set(ids).size, ids.length, q.id);
    q.buckets.forEach((b) => assert.ok(b.label.vi && b.label.en, q.id + ' bucket label'));
    q.items.forEach((it) => { assert.ok(ids.includes(it.bucket), q.id + ': bucket "' + it.bucket + '" exists'); assert.ok(it.feedback.vi && it.feedback.en, q.id); });
    ids.forEach((id) => assert.ok(q.items.some((it) => it.bucket === id), q.id + ': bucket ' + id + ' is used'));
    const texts = q.items.map((it) => it.text.vi);
    assert.equal(new Set(texts).size, texts.length, q.id + ' no duplicate items');
    assert.ok(q.explain.vi && q.explain.en);
  });
  assert.equal(allQuestions.filter((q) => q.type === 'classify').length, 2);
});

test('questions: each question kind from the course design is covered (explain, find-error, what-if, compute, connect, real-world)', () => {
  const kinds = new Set(steps.practice.questions.map((q) => q.kind));
  ['explain', 'find-error', 'what-if', 'compute', 'connect'].forEach((k) => assert.ok(kinds.has(k), k));
  assert.ok(steps.apply.questions.every((q) => q.kind === 'real-world'));
});

/* ===================================================================== review cards */

test('review cards: the facts on the back are true', () => {
  const cards = {}; L.steps.review.cards.forEach((c) => { cards[c.id] = c; });
  assert.equal(L.steps.review.cards.length, 9);
  assert.match(cards['dv-find-u'].back.vi, /\{1; 2; 3; 6; 9; 18\}/);
  assert.equal(m.setText(m.divisors(18), 'vi'), '{1; 2; 3; 6; 9; 18}');
  assert.match(cards['dv-find-b'].back.vi, /\{0; 7; 14; 21; …\}/);
  assert.deepEqual(plain(m.multiples(7, 21)), [0, 7, 14, 21]);
  assert.match(cards['dv-sum-myth'].back.vi, /7 \+ 5 = 12 ⋮ 3/);
  assert.match(cards['dv-3-9'].back.vi, /12 ⋮ 3 mà 12 ⋮̸ 9/);
  assert.equal(12 % 3, 0); assert.notEqual(12 % 9, 0);
  assert.match(cards['dv-last3'].back.vi, /1 \+ 3 \+ 3 = 7/);
  assert.equal(10, 2 * 5);                                                // "10 = 2 · 5"
  assert.match(cards['dv-last-digit'].back.vi, /10 = 2 · 5/);
});

/* ===================================================================== figures: counted */

const svgOf = (x) => x.svg;
const hookSvg = steps.hook.figure.svg;
const [chRows, chDiv, , chSum, chTen, chNine] = [chains[0], chains[1], null, chains[2], chains[3], chains[4]];
const picRows34 = svgOf(chRows.items[0]), picRows5 = svgOf(chRows.items[1]), picGroups = svgOf(chRows.items[2]);
const picUocBoi = svgOf(chDiv.items[0]), picDivisors12 = svgOf(chDiv.items[1]), picMultiples4 = svgOf(chDiv.items[2]);
const picSumYes = svgOf(chSum.items[0]), picSumNo = svgOf(chSum.items[1]), picSumTwo = svgOf(chSum.items[2]);
const picTen = svgOf(chTen.items[0]), picSplit = svgOf(chTen.items[1]), picDigits = svgOf(chTen.items[2]);
const picNines = svgOf(chNine.items[0]), picBreak = svgOf(chNine.items[1]), picSum9 = svgOf(chNine.items[2]);
const attr = (tag, name) => { const mt = tag.match(new RegExp(' ' + name + '="([^"]*)"')); return mt ? mt[1] : null; };
const tagsOf = (svg, re) => svg.match(re) || [];
const distinct = (arr) => Array.from(new Set(arr)).sort((a, b) => a - b);

test('figures: the lesson has the expected five chains of three figures', () => {
  assert.equal(chains.length, 5);
  chains.forEach((c) => assert.equal(c.items.length, 3));
  assert.equal(chains[0].items[0].svg, picRows34);
});

test('figure hook: three digit tiles 1, 3, 3 (the last in orange) and three shelves of 7 books', () => {
  assert.equal(count(hookSvg, /class="digit"/g), 3);
  const ds = tagsOf(hookSvg, /<text class="digit"[^>]*>\d<\/text>/g).map((t) => Number(t.match(/>(\d)</)[1]));
  assert.deepEqual(ds, [1, 3, 3]);
  assert.equal(count(hookSvg, /fill="#ffedd5"/g), 1, 'one orange (last-digit) tile');
  assert.equal(count(hookSvg, /stroke="#92400e" stroke-width="5"/g), 3, 'three shelf boards');
  assert.equal(count(hookSvg, /rx="1.5"/g), 3 * 7, '7 books on each of 3 shelves');
});

test('figure: 12 candies in 3 rows of 4 with nothing left', () => {
  const c = tagsOf(picRows34, /<circle class="candy"[^>]*>/g);
  assert.equal(c.length, 12);
  assert.equal(count(picRows34, /class="candy left"/g), 0);
  assert.equal(distinct(c.map((t) => attr(t, 'cy'))).length, 3, '3 rows');
  assert.equal(distinct(c.map((t) => attr(t, 'cx'))).length, 4, '4 columns');
  assert.ok(textOf(picRows34).includes('12 = 4 · 3'));
  assert.ok(textOf(picRows34).includes('12 ' + DIV + ' 3'));
});

test('figure: 12 candies in 5 rows of 2 leave 2 (10 in the rows + 2 left over)', () => {
  const full = tagsOf(picRows5, /<circle class="candy"[^>]*>/g);
  const left = tagsOf(picRows5, /<circle class="candy left"[^>]*>/g);
  assert.equal(full.length, 10);
  assert.equal(left.length, 2);
  assert.equal(full.length + left.length, 12);
  assert.equal(distinct(full.map((t) => attr(t, 'cy'))).length, 5, '5 rows');
  assert.equal(distinct(full.map((t) => attr(t, 'cx'))).length, 2, '2 columns');
  assert.equal(left.length, 12 % 5);
  assert.ok(textOf(picRows5).includes('12 = 2 · 5 + 2'));
  assert.ok(textOf(picRows5).includes('12 ' + NDIV + ' 5'));
});

test('figure: 4 bags of 3 candies make 12', () => {
  assert.equal(count(picGroups, /fill="#fde68a"/g), 4, '4 bags');
  const c = tagsOf(picGroups, /<circle class="candy"[^>]*>/g);
  assert.equal(c.length, 12);
  assert.equal(4 * 3, 12);
  /* each bag holds 3 candies: group the candies by the bag they sit in (bags are 90 apart in x) */
  const bags = {}; c.forEach((t) => { const k = [55, 145, 235, 325].reduce((best, cx) => (Math.abs(Number(attr(t, 'cx')) - cx) < Math.abs(Number(attr(t, 'cx')) - best) ? cx : best)); bags[k] = (bags[k] || 0) + 1; });
  assert.deepEqual(Object.values(bags), [3, 3, 3, 3]);
  assert.equal(Object.keys(bags).length, 4);
});

test('figure: 3 is a divisor of 12 and 12 is a multiple of 3 (text matches 12 ⋮ 3)', () => {
  const t = textOf(picUocBoi);
  assert.ok(t.includes('12 ' + DIV + ' 3'));
  assert.ok(t.includes('3 là ước của 12') && t.includes('12 là bội của 3'));
  assert.ok(t.includes('3 is a divisor of 12') && t.includes('12 is a multiple of 3'));
  assert.ok(m.divides(3, 12));
});

test('figure: the 12 candies fit as 1 x 12, 2 x 6, 3 x 4 (36 drawn, 3 ways = number of pairs)', () => {
  assert.equal(count(picDivisors12, /class="candy"/g), 36);
  assert.equal(count(picDivisors12, /class="candy"/g), 12 * bruteDivisors(12).filter((d) => d * d <= 12).length);
  const t = textOf(picDivisors12);
  ['1 · 12', '2 · 6', '3 · 4'].forEach((s) => { assert.ok(t.includes(s), s); const [a, b] = s.split(' · ').map(Number); assert.equal(a * b, 12); });
  assert.ok(t.some((x) => x.includes('{1; 2; 3; 4; 6; 12}')));
  assert.equal(m.setText(bruteDivisors(12), 'vi'), '{1; 2; 3; 4; 6; 12}');
  /* rows of candies in each block: block 1 has one row of 12, block 2 two rows of 6, block 3 three rows of 4 */
  const c = tagsOf(picDivisors12, /<circle class="candy"[^>]*>/g).map((x) => [Number(attr(x, 'cx')), Number(attr(x, 'cy'))]);
  const row1 = c.filter(([, y]) => y < 40);
  assert.equal(row1.length, 12);
  const lower = c.filter(([, y]) => y >= 40);
  assert.equal(lower.length, 24);
  assert.equal(lower.filter(([x]) => x < 220).length, 12, '2 x 6 block');
  assert.equal(lower.filter(([x]) => x >= 220).length, 12, '3 x 4 block');
  assert.equal(distinct(lower.filter(([x]) => x < 220).map(([, y]) => y)).length, 2);
  assert.equal(distinct(lower.filter(([x]) => x < 220).map(([x]) => x)).length, 6);
  assert.equal(distinct(lower.filter(([x]) => x >= 220).map(([, y]) => y)).length, 3);
  assert.equal(distinct(lower.filter(([x]) => x >= 220).map(([x]) => x)).length, 4);
});

test('figure: the number line shows 11 multiples of 4 from 0 to 40, labelled 0, 4, ..., 40', () => {
  const dots = tagsOf(picMultiples4, /<circle class="mult"[^>]*>/g);
  assert.equal(dots.length, 11);
  assert.equal(dots.length, 40 / 4 + 1);
  const xs = dots.map((t) => Number(attr(t, 'cx')));
  for (let i = 1; i < xs.length; i++) assert.ok(Math.abs(xs[i] - xs[i - 1] - 4 * 8.5) < 1e-9, 'equal jumps of 4');
  const labels = tagsOf(picMultiples4, /<text x="[^"]*" y="142"[^>]*>\d+<\/text>/g).map((t) => Number(t.match(/>(\d+)</)[1]));
  assert.deepEqual(labels, [0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40]);
  assert.deepEqual(labels, plain(m.multiples(4, 40)));
  assert.equal(count(picMultiples4, /<path d="M[\d.]+,104 Q/g), 10, '10 jumps between 11 dots');
});

/* the squares of one strip, grouped by row (y) */
function strips(svg) {
  const rows = {};
  tagsOf(svg, /<rect class="unit[^"]*"[^>]*>/g).forEach((t) => {
    const y = attr(t, 'y'); rows[y] = rows[y] || { n: 0, rest: 0, orange: 0 };
    rows[y].n++; if (/class="unit rest"/.test(t)) rows[y].rest++; if (attr(t, 'fill') === '#fed7aa') rows[y].orange++;
  });
  return Object.keys(rows).sort((a, b) => a - b).map((y) => rows[y]);
}

test('figure sum (yes): 12 + 18 = 30 squares, every row splits into groups of 3 with none left', () => {
  const s = strips(picSumYes);
  assert.deepEqual(s.map((r) => r.n), [12, 18, 30]);
  assert.equal(12 + 18, 30);
  assert.deepEqual(s.map((r) => r.rest), [0, 0, 0]);
  assert.equal(count(picSumYes, /class="unit"/g), 60);
  assert.equal(count(picSumYes, /class="unit rest"/g), 0);
  assert.ok(textOf(picSumYes).includes('(12 + 18) ' + DIV + ' 3'));
  assert.equal(m.sumRule([12, 18], 3).verdict, 'yes');
});

test('figure sum (no): 12 + 7 = 19 squares, 7 and 19 each leave 1 red square', () => {
  const s = strips(picSumNo);
  assert.deepEqual(s.map((r) => r.n), [12, 7, 19]);
  assert.equal(12 + 7, 19);
  assert.deepEqual(s.map((r) => r.rest), [0, 7 % 3, 19 % 3]);
  assert.deepEqual(s.map((r) => r.rest), [0, 1, 1]);
  assert.equal(count(picSumNo, /class="unit"/g) + count(picSumNo, /class="unit rest"/g), 38);
  assert.equal(count(picSumNo, /class="unit rest"/g), 2);
  assert.ok(textOf(picSumNo).includes('(12 + 7) ' + NDIV + ' 3'));
  assert.equal(m.sumRule([12, 7], 3).verdict, 'no');
});

test('figure sum (two): 7 leaves 1 and 5 leaves 2; together the 12 squares form one more group of 3 (orange)', () => {
  const s = strips(picSumTwo);
  assert.deepEqual(s.map((r) => r.n), [7, 5, 12]);
  assert.equal(7 + 5, 12);
  assert.deepEqual(s.map((r) => r.rest), [7 % 3, 5 % 3, 12 % 3]);
  assert.deepEqual(s.map((r) => r.rest), [1, 2, 0]);
  assert.equal(count(picSumTwo, /class="unit"/g) + count(picSumTwo, /class="unit rest"/g), 24);
  assert.equal(count(picSumTwo, /class="unit rest"/g), 3);
  assert.deepEqual(s.map((r) => r.orange), [0, 0, 3], 'the regrouped last group of 3 is orange');
  assert.equal(1 + 2, 3, 'the leftovers add up to one group');
  assert.ok(textOf(picSumTwo).includes('(7 + 5) ' + DIV + ' 3'));
  assert.ok(textOf(picSumTwo).includes('7 ' + NDIV + ' 3') && textOf(picSumTwo).includes('5 ' + NDIV + ' 3'));
  assert.equal(m.sumRule([7, 5], 3).verdict, 'unknown');
});

test('figure: 10 dots in 2 rows of 5 (10 = 2 · 5), and 230 = 23 · 10', () => {
  const d = tagsOf(picTen, /<circle class="ten-dot"[^>]*>/g);
  assert.equal(d.length, 10);
  assert.equal(distinct(d.map((t) => attr(t, 'cy'))).length, 2);
  assert.equal(distinct(d.map((t) => attr(t, 'cx'))).length, 5);
  const t = textOf(picTen);
  ['10 = 2 · 5', '230 = 23 · 10', '23 chục'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(23 * 10, 230);
  assert.ok(230 % 2 === 0 && 230 % 5 === 0);
  assert.ok(t.includes('230 ' + DIV + ' 2') && t.includes('230 ' + DIV + ' 5'));
});

test('figure: 234 = 230 + 4, with 230 divisible by 2 and 5 and 4 the last digit', () => {
  const t = textOf(picSplit);
  assert.ok(t.includes('234 = 230 + 4'));
  assert.equal(230 + 4, 234);
  assert.ok(t.includes('230') && t.includes('4'));
  assert.ok(t.includes(DIV + ' 2, ' + DIV + ' 5'));
  assert.equal(234 % 10, 4);
});

test('figure: the table of last digits marks 0,2,4,6,8 for 2 and 0,5 for 5', () => {
  assert.equal(count(picDigits, /class="yes2"/g), 5);
  assert.equal(count(picDigits, /class="no2"/g), 5);
  assert.equal(count(picDigits, /class="yes5"/g), 2);
  assert.equal(count(picDigits, /class="no5"/g), 8);
  const digitOf = (r) => tagsOf(picDigits, new RegExp('<rect class="' + r + '"[^>]*>', 'g')).map((t) => (Number(attr(t, 'x')) - 74) / 31);
  const wantBy = (k) => Array.from({ length: 10 }, (_, d) => d).filter((d) => d % k === 0);
  assert.deepEqual(digitOf('yes2'), wantBy(2));
  assert.deepEqual(digitOf('yes2'), [0, 2, 4, 6, 8]);
  assert.deepEqual(digitOf('yes5'), wantBy(5));
  assert.deepEqual(digitOf('yes5'), [0, 5]);
  assert.deepEqual(digitOf('no2'), [1, 3, 5, 7, 9]);
  assert.deepEqual(tagsOf(picDigits, /<text class="digit"[^>]*>\d<\/text>/g).map((t) => Number(t.match(/>(\d)</)[1])), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(count(picDigits, /<path d="M[\d.]+,[\d.]+ l7,8 l14,-16"/g), 5 + 2, 'one tick per marked cell');
});

test('figure: 10 = 9 + 1 as 9 purple dots and 1 red dot; 100 = 99 + 1; 1 000 = 999 + 1', () => {
  assert.equal(count(picNines, /class="nine"/g), 9);
  assert.equal(count(picNines, /class="one"/g), 1);
  assert.equal(9 + 1, 10);
  const t = textOf(picNines);
  ['10 = 9 + 1', '100 = 99 + 1', '1 000 = 999 + 1'].forEach((s) => assert.ok(t.includes(s), s));
  [10, 100, 1000].forEach((p) => assert.equal(p % 9, 1, p + ' leaves 1 on division by 9'));
  assert.equal(999 + 1, 1000);
});

test('figure: 234 = 2 · 99 + 3 · 9 + (2 + 3 + 4) and its parts', () => {
  const t = textOf(picBreak);
  assert.ok(t.includes('234 = 2 · 100 + 3 · 10 + 4'));
  assert.ok(t.includes('= 2 · 99 + 3 · 9') && t.includes('(2 + 3 + 4)'));
  assert.equal(2 * 100 + 3 * 10 + 4, 234);
  assert.equal(2 * 99 + 3 * 9 + (2 + 3 + 4), 234);
  assert.equal((2 * 99 + 3 * 9) % 9, 0, 'the first part is divisible by 9');
  assert.ok(t.includes(DIV + ' 9'));
});

test('figure: 234 (sum 9, divisible by 9 and 3) and 133 (sum 7, by neither)', () => {
  assert.equal(count(picSum9, /class="digit"/g), 6);
  assert.deepEqual(tagsOf(picSum9, /<text class="digit"[^>]*>\d<\/text>/g).map((t) => Number(t.match(/>(\d)</)[1])), [2, 3, 4, 1, 3, 3]);
  const t = textOf(picSum9);
  assert.ok(t.includes('2 + 3 + 4 = 9') && t.includes('1 + 3 + 3 = 7'));
  assert.ok(t.includes('234 ' + DIV + ' 9,  234 ' + DIV + ' 3'));
  assert.ok(t.includes('133 ' + NDIV + ' 3,  133 ' + NDIV + ' 9'));
  assert.ok(234 % 9 === 0 && 234 % 3 === 0 && 133 % 3 !== 0 && 133 % 9 !== 0);
});

test('figure: the teams picture draws 36 children', () => {
  const f = steps.apply.figure.svg;
  assert.equal(count(f, /class="kid"/g), 36);
  assert.ok(textOf(f).includes('36 bạn, đội 5 đến 10 bạn'));
  assert.ok(textOf(f).includes('36 children, teams of 5 to 10'));
});

test('figure: the summary map has 12 candies in 3 rows of 4, and the four rules', () => {
  const f = steps.summary.figure.svg;
  const c = tagsOf(f, /<circle class="candy"[^>]*>/g);
  assert.equal(c.length, 12);
  assert.equal(distinct(c.map((t) => attr(t, 'cy'))).length, 3);
  assert.equal(distinct(c.map((t) => attr(t, 'cx'))).length, 4);
  const t = textOf(f);
  ['12 ' + DIV + ' 3', 'a ' + DIV + ' b', '= 9', '→ (a + b) ' + DIV + ' m'].forEach((s) => assert.ok(t.includes(s), s));
  assert.equal(count(f, /class="digit"/g), 3 + 3, 'tiles for 2, 3, 4 (twice)');
  assert.equal(2 + 3 + 4, 9);
  assert.ok(steps.summary.keyPoints.length === 6);
  steps.summary.keyPoints.forEach((k) => assert.ok(k.svg.startsWith('<svg') && k.text.vi && k.text.en && k.alt.vi && k.alt.en));
});

test('figures: no leftover "undefined" or "NaN" in any picture and every picture is a balanced svg', () => {
  assert.ok(allSvgs.length >= 20);
  allSvgs.forEach(([svg, path]) => {
    assert.doesNotMatch(svg, /undefined|NaN|\[object/, path);
    assert.equal(count(svg, /<svg\b/g), 1, path);
    assert.equal(count(svg, /<\/svg>/g), 1, path);
    assert.ok(svg.endsWith('</svg>'), path);
  });
});

/* ===================================================================== widget in a fake DOM */

function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; this.hidden = false; this.disabled = false; }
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
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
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
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

/** Mounts the widget in a fresh fake DOM. */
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
  const w = {
    host, done, warnings: env.warnings,
    role,
    text: (r) => role(r).textContent.replace(/ /g, ' '),
    svgs: () => findAll(host, (n) => n._html).map((n) => n._html),
    rowsSvg: () => findAll(host, (n) => n._html && /candy|<circle/.test(n._html) && !/font-size="40"/.test(n._html))[0],
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, 'button ' + r + '/' + value + ' exists');
      click(btn);
    },
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value']),
    panes: () => findAll(host, (n) => /dv6-pane/.test(n.className)),
    chips: () => findAll(role('chips'), (n) => n !== role('chips') && /dv6-chip/.test(n.className)),
    type: (s) => { role('num').value = s; click(role('check')); }
  };
  return w;
}
const circles = (html) => count(html, /<circle /g);
const badgeColours = (html) => tagsOf(html, /<rect x="[^"]*" y="256"[^>]*>/g).map((t) => attr(t, 'fill'));
const GREEN_BADGE = '#dcfce7', RED_BADGE = '#fee2e2';
const rowsPaneHtml = (w) => findAll(w.host, (n) => n._html && /dashed|stroke-dasharray/.test(n._html) && /<circle|font-size="28"/.test(n._html))[0]._html;

test('widget (rows): starts with 12 candies in 3 rows, no remainder, 12 ⋮ 3, and no task done', () => {
  const w = mount();
  assert.deepEqual(w.pressed('view'), ['rows']);
  assert.deepEqual(w.pressed('n'), ['12']);
  assert.equal(w.text('eq'), '12 = 4 · 3');
  assert.equal(w.text('sign'), '12 ' + DIV + ' 3');
  assert.match(w.text('rows-out'), /3 hàng, mỗi hàng 4 kẹo, dư 0/);
  assert.match(w.text('rows-out'), /3 rows, 4 in each, 0 left over/);
  assert.match(w.text('rows-msg'), /Xếp đều, không dư\. 12 = 4 · 3 nên 12 ⋮ 3: 3 là ước của 12, 12 là bội của 3\./);
  assert.match(w.text('rows-msg'), /3 is a divisor of 12 and 12 is a multiple of 3/);
  assert.equal(circles(rowsPaneHtml(w)), 12, '12 candies drawn');
  assert.deepEqual(w.done, []);
  assert.deepEqual(w.panes().map((p) => p.hidden), [false, true]);
});

test('widget (rows): 5 rows leave 2, which completes "rest"; the picture shows 10 + 2 candies', () => {
  const w = mount();
  w.press('rows-plus'); w.press('rows-plus');
  assert.equal(w.text('eq'), '12 = 2 · 5 + 2');
  assert.equal(w.text('sign'), '12 ' + NDIV + ' 5');
  assert.match(w.text('rows-out'), /5 hàng, mỗi hàng 2 kẹo, dư 2/);
  assert.match(w.text('rows-msg'), /Còn dư 2 viên, chưa đủ thêm một cột\. 12 không chia hết cho 5, nên 5 không phải là ước của 12\./);
  assert.match(w.text('rows-msg'), /12 is not divisible by 5, so 5 is not a divisor of 12/);
  const html = rowsPaneHtml(w);
  assert.equal(circles(html), 12, '10 in rows + 2 left');
  assert.equal(count(html, /fill="#fecaca"/g), 2, '2 leftover candies in the red box');
  assert.equal(count(html, /fill="#f472b6"/g), 10, '10 candies in full rows');
  assert.match(html, />\+2</, 'the box says +2');
  assert.deepEqual(w.done, ['rest']);
});

test('widget (rows): the first press of "+1 row" (4 rows) leaves nothing, so "rest" is not yet done', () => {
  const w = mount();
  w.press('rows-plus');
  assert.equal(w.text('eq'), '12 = 3 · 4');
  assert.deepEqual(w.done, []);
  const html = rowsPaneHtml(w);
  assert.equal(circles(html), 12);
  assert.equal(count(html, /fill="#fecaca"/g), 0);
  assert.match(html, /<path d="M500,190/, 'a green tick when nothing is left');
});

test('widget (rows): every n in the presets and every number of rows gives n = cols · rows + rest', () => {
  const w = mount();
  [7, 12, 15, 18, 24, 36].forEach((n) => {
    w.press('n', n);
    assert.deepEqual(w.pressed('n'), [String(n)]);
    for (let k = 0; k < 40; k++) w.press('rows-minus');          // down to 1 row
    assert.equal(w.text('eq'), n + ' = ' + n + ' · 1', 'one row holds all ' + n);
    for (let rows = 1; rows <= n; rows++) {
      const cols = Math.floor(n / rows), rest = n % rows;
      assert.equal(cols * rows + rest, n);
      assert.equal(w.text('eq'), n + ' = ' + cols + ' · ' + rows + (rest ? ' + ' + rest : ''), n + ' in ' + rows + ' rows');
      assert.equal(w.text('sign'), n + ' ' + (rest ? NDIV : DIV) + ' ' + rows);
      const html = rowsPaneHtml(w);
      assert.equal(circles(html), cols * rows + rest, 'candies drawn');
      assert.equal(count(html, /fill="#fecaca"/g), rest, 'leftover candies drawn');
      if (rows < n) w.press('rows-plus');
    }
    w.press('rows-plus'); w.press('rows-plus');                  // cannot pass n rows
    assert.equal(w.text('eq'), n + ' = 1 · ' + n);
  });
});

test('widget (rows): the strip of chips colours exactly the divisors green after "try every number of rows"', () => {
  [7, 12, 18, 24, 36].forEach((n) => {
    const w = mount();
    w.press('n', n);
    w.press('try-all');
    const chips = w.chips();
    assert.equal(chips.length, n, 'one chip per number of rows');
    const yes = chips.filter((c) => /\byes\b/.test(c.className)).map((c) => Number(c.textContent));
    const no = chips.filter((c) => /\bno\b/.test(c.className)).map((c) => Number(c.textContent));
    assert.deepEqual(yes, bruteDivisors(n), 'green chips for n = ' + n);
    assert.equal(yes.length + no.length, n);
    assert.deepEqual(no, Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d !== 0));
    assert.match(w.text('set'), new RegExp('Ư\\(' + n + '\\) = ' + m.setText(bruteDivisors(n), 'vi').replace(/[{}]/g, '\\$&')));
    assert.match(w.text('set'), new RegExp('Divisors of ' + n + ': ' + m.setText(bruteDivisors(n), 'en').replace(/[{}]/g, '\\$&')));
    assert.match(w.text('rows-msg'), new RegExp('Con đã thử hết: ' + n + ' có ' + bruteDivisors(n).length + ' ước'));
  });
});

test('widget (rows): trying all numbers for 12 completes "all12" but 18 does not', () => {
  const w = mount();
  w.press('try-all');
  assert.ok(w.done.includes('all12'));
  assert.match(w.text('set'), /Ư\(12\) = \{1; 2; 3; 4; 6; 12\}/);
  assert.match(w.text('rows-msg'), /12 có 6 ước, trong đó có 1 và chính số 12/);
  assert.match(w.text('rows-msg'), /12 has 6 divisors, always including 1 and 12 itself/);
  const v = mount();
  v.press('n', 18);
  v.press('try-all');
  assert.ok(!v.done.includes('all12'), 'only n = 12 counts');
  assert.match(v.text('set'), /Ư\(18\) = \{1; 2; 3; 6; 9; 18\}/);
});

test('widget (rows): walking through 1..12 rows by hand completes "all12" only at the last row', () => {
  const w = mount();
  for (let i = 0; i < 5; i++) w.press('rows-minus');             // 1 row
  for (let rows = 2; rows <= 11; rows++) { w.press('rows-plus'); assert.ok(!w.done.includes('all12'), 'not yet at ' + rows); }
  assert.match(w.text('set'), /Ước của 12 đã tìm được: 1; 2; 3; 4; 6/);
  w.press('rows-plus');                                          // 12 rows
  assert.ok(w.done.includes('all12'));
  assert.match(w.text('set'), /Ư\(12\) = \{1; 2; 3; 4; 6; 12\}/);
});

test('widget (rows): changing the number of candies forgets the rows already tried', () => {
  const w = mount();
  w.press('try-all');
  assert.equal(w.chips().filter((c) => /\byes\b/.test(c.className)).length, 6);
  w.press('n', 15);
  assert.equal(w.chips().length, 15);
  assert.equal(w.chips().filter((c) => /\b(yes|no)\b/.test(c.className)).length, 1, 'only the row count now shown is marked');
  assert.match(w.text('set'), /Ước của 15 đã tìm được/);
});

test('widget (rows): +1 / -1 candy stay between 1 and 40; rows never pass the number of candies', () => {
  const w = mount();
  for (let i = 0; i < 100; i++) w.press('n-plus');
  assert.equal(w.text('eq').split(' = ')[0], '40');
  assert.equal(m.MAX_N, 40);
  for (let i = 0; i < 100; i++) w.press('n-minus');
  assert.equal(w.text('eq'), '1 = 1 · 1');
  assert.equal(w.text('sign'), '1 ' + DIV + ' 1');
  w.press('rows-plus');
  assert.equal(w.text('eq'), '1 = 1 · 1', 'one candy cannot go in two rows');
  w.press('n', 7);
  assert.equal(w.text('eq').split(' = ')[0], '7');
});

test('widget (rules): switching to "Dấu hiệu chia hết" shows 234 with digit sum 9 and three green badges', () => {
  const w = mount();
  w.press('view', 'rules');
  assert.deepEqual(w.pressed('view'), ['rules']);
  assert.deepEqual(w.panes().map((p) => p.hidden), [true, false]);
  assert.match(w.text('rules-out'), /Chữ số tận cùng: 4/);
  assert.match(w.text('rules-out'), /Tổng các chữ số: 9/);
  assert.match(w.text('rules-out'), /Last digit: 4/);
  assert.match(w.text('rules-out'), /Digit sum: 9/);
  assert.match(w.text('rules-msg'), /Tận cùng là 4, nên 234 chia hết cho 2 và không chia hết cho 5\. Tổng các chữ số là 9, nên 234 chia hết cho 3 và chia hết cho 9\./);
  assert.match(w.text('rules-msg'), /The digit sum is 9, so 234 is divisible by 3 and divisible by 9/);
  const html = w.svgs().find((s) => /y="256"/.test(s));
  assert.deepEqual(badgeColours(html), [GREEN_BADGE, RED_BADGE, GREEN_BADGE, GREEN_BADGE], '2 yes, 5 no, 3 yes, 9 yes');
  assert.equal(count(html, /fill="#ede9fe"/g), 2, 'digits 2 and 3 in purple');
  assert.equal(count(html, /fill="#ffedd5"/g), 1, 'the last digit in orange');
  assert.match(html, /2 \+ 3 \+ 4 = 9/);
  assert.deepEqual(w.done, [], '234 completes no task');
});

test('widget (rules): the badges agree with n % m for every number typed from 0 to 400 and a few big ones', () => {
  const w = mount();
  w.press('view', 'rules');
  const numbers = [];
  for (let n = 0; n <= 400; n++) numbers.push(n);
  numbers.push(1000, 1001, 1002, 2340, 4302, 7290, 99999, 123456789, 999999999, 100000005);
  numbers.forEach((n) => {
    w.type(String(n));
    const html = w.svgs().find((s) => /y="256"/.test(s));
    const want = [n % 2 === 0, n % 5 === 0, n % 3 === 0, n % 9 === 0].map((b) => (b ? GREEN_BADGE : RED_BADGE));
    assert.deepEqual(badgeColours(html), want, 'badges for ' + n);
    assert.match(w.text('rules-out'), new RegExp('Chữ số tận cùng: ' + (n % 10) + '(?!\\d)'));
    assert.match(w.text('rules-out'), new RegExp('Tổng các chữ số: ' + sumDigits(n) + '(?!\\d)'));
    assert.equal(count(html, /fill="#ffedd5"/g), 1, 'exactly one orange digit for ' + n);
    assert.equal(count(html, /fill="#ede9fe"/g), String(n).length - 1, 'other digits for ' + n);
    assert.ok(html.includes(String(n).split('').join(' + ') + ' = ' + sumDigits(n)), 'digit sum line for ' + n);
  });
});

test('widget (rules): 133 (ends in 3, not divisible by 3) completes "last3"; 123 and 13 behave correctly', () => {
  const w = mount();
  w.press('view', 'rules');
  w.type('123');                       // ends in 3 and 1 + 2 + 3 = 6 is divisible by 3: not a counter-example
  assert.ok(!w.done.includes('last3'), '123 is divisible by 3');
  w.type('133');
  assert.deepEqual(w.done.filter((x) => x === 'last3'), ['last3']);
  assert.match(w.text('rules-msg'), /Tận cùng là 3 mà vẫn không chia hết cho 3: với 3 phải cộng các chữ số\./);
  assert.match(w.text('rules-msg'), /It ends in 3 but is not divisible by 3/);
  assert.match(w.text('rules-msg'), /Tận cùng là 3, nên 133 không chia hết cho 2 và không chia hết cho 5\. Tổng các chữ số là 7, nên 133 không chia hết cho 3 và không chia hết cho 9\./);
  const v = mount();
  v.press('view', 'rules');
  v.type('13');
  assert.deepEqual(v.done, ['last3']);
  const x = mount();
  x.press('view', 'rules');
  x.type('4 303');                     // ends in 3, digit sum 10: not divisible by 3 (counter-example, spaced input)
  assert.deepEqual(x.done, ['last3']);
  const y = mount();
  y.press('view', 'rules');
  y.type('1233');                      // ends in 3, digit sum 9: divisible by 3
  assert.ok(!y.done.includes('last3'));
});

test('widget (rules): a number divisible by 3 but not by 9 completes "by3not9"; one divisible by 9 does not', () => {
  const w = mount();
  w.press('view', 'rules');
  w.type('4302');                      // 9 | 4302
  w.type('7290');                      // sum 18
  w.type('405');
  assert.deepEqual(w.done, []);
  w.type('12');                        // sum 3
  assert.deepEqual(w.done, ['by3not9']);
  assert.match(w.text('rules-msg'), /Chia hết cho 3 nhưng không chia hết cho 9: 3 chia hết cho 3, không chia hết cho 9\./);
  assert.match(w.text('rules-msg'), /Divisible by 3 but not by 9: 3 is divisible by 3, not by 9/);
  const v = mount();
  v.press('view', 'rules');
  v.type('123');                       // sum 6: by 3, not by 9; it also ends in 3 but is divisible by 3
  assert.deepEqual(v.done, ['by3not9']);
  v.type('133');
  assert.deepEqual(v.done, ['by3not9', 'last3']);
});

test('widget (rules): all four explore tasks can be completed (ctx.done) and nothing else is reported', () => {
  const w = mount();
  w.press('view', 'rows');
  w.press('rows-plus'); w.press('rows-plus');        // 5 rows, 2 left over
  w.press('try-all');                                 // all numbers of rows for 12
  w.press('view', 'rules');
  w.type('133');
  w.type('12');
  assert.deepEqual(new Set(w.done), new Set(L.steps.explore.tasks.map((t) => t.id)));
  w.done.forEach((id) => assert.ok(L.steps.explore.tasks.some((t) => t.id === id), id + ' is a real task'));
  assert.equal(w.warnings.length, 0);
});

test('widget (rules): wrong input is refused with a message and leaves the old picture off the screen', () => {
  const w = mount();
  w.press('view', 'rules');
  ['12a', '', '1234567890', '-5', 'abc', '1,5'].forEach((s) => {
    w.type(s);
    assert.match(w.text('rules-msg'), /Con chỉ gõ chữ số thôi nhé \(tối đa 9 chữ số\)/, JSON.stringify(s));
    assert.match(w.text('rules-msg'), /Type digits only \(up to 9\)/);
    assert.equal(w.text('rules-out'), '');
    assert.ok(!w.svgs().some((x) => /y="256"/.test(x)), 'no badges for ' + JSON.stringify(s));
  });
  assert.deepEqual(w.done, []);
  w.type('4 302');                                    // a good number again
  assert.match(w.text('rules-msg'), /Tận cùng là 2, nên 4 302 chia hết cho 2 và không chia hết cho 5/);
  assert.match(w.text('rules-out'), /Tổng các chữ số: 9/);
});

test('widget (rules): the presets are written with the space (4 302, 7 290) and each one reads back correctly', () => {
  const w = mount();
  w.press('view', 'rules');
  const labels = findAll(w.role('preset'), (n) => n.tag === 'button').map((b) => b.textContent);
  assert.deepEqual(labels, ['234', '4 302', '7 290', '1 115', '98']);
  [234, 4302, 7290, 1115, 98].forEach((n) => {
    w.press('preset', n);
    assert.deepEqual(w.pressed('preset'), [String(n)]);
    assert.equal(w.role('num').value, m.fmt(n), 'the input shows ' + m.fmt(n));
    const html = w.svgs().find((s) => /y="256"/.test(s));
    assert.deepEqual(badgeColours(html), [n % 2 === 0, n % 5 === 0, n % 3 === 0, n % 9 === 0].map((b) => (b ? GREEN_BADGE : RED_BADGE)), String(n));
    assert.match(w.text('rules-msg'), new RegExp(m.fmt(n) + ' (không )?chia hết cho 2'));
  });
  w.press('preset', 7290);
  assert.match(w.text('rules-out'), /Tổng các chữ số: 18/);
  w.press('preset', 1115);
  assert.match(w.text('rules-out'), /Chữ số tận cùng: 5/);
  assert.match(w.text('rules-msg'), /1 115 không chia hết cho 2 và chia hết cho 5\. Tổng các chữ số là 8, nên 1 115 không chia hết cho 3 và không chia hết cho 9/);
});

test('widget (rules): the random button always produces a valid 2 to 5 digit number that is then analysed', () => {
  const w = mount();
  w.press('view', 'rules');
  for (let i = 0; i < 60; i++) {
    click(w.role('random'));
    const n = m.parse(w.role('num').value);
    assert.ok(n !== null && n >= 10 && n <= 99999, 'random number ' + w.role('num').value);
    assert.match(w.text('rules-out'), new RegExp('Chữ số tận cùng: ' + (n % 10) + '(?!\\d)'));
    assert.match(w.text('rules-out'), new RegExp('Tổng các chữ số: ' + sumDigits(n) + '(?!\\d)'));
    const html = w.svgs().find((s) => /y="256"/.test(s));
    assert.deepEqual(badgeColours(html), [n % 2 === 0, n % 5 === 0, n % 3 === 0, n % 9 === 0].map((b) => (b ? GREEN_BADGE : RED_BADGE)), String(n));
  }
});

test('widget: both modes carry Vietnamese and English labels and the alt text of the pictures', () => {
  const w = mount();
  const all = w.host.textContent;
  ['Xếp hàng đều', 'Equal rows', 'Dấu hiệu chia hết', 'Divisibility rules', 'Thử hết số hàng', 'Try every number of rows', 'Kiểm tra', 'Check', 'Số ngẫu nhiên', 'Random number'].forEach((s) => assert.ok(all.includes(s), s));
  assert.match(all, /Nhập một số \(tối đa 9 chữ số\)/);
  assert.match(all, /Type a number \(up to 9 digits\)/);
});
