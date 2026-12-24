/* Model, answer, figure and widget checks for the m6-divisibility lesson (Quan hệ chia hết; dấu hiệu chia hết cho 2, 5, 3, 9).
 * Every expected value below is worked out from the mathematics (n % m, brute force, counting), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), vm = require('vm');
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
  assert.deepEqual(plain(m.CANDIES), [7, 12, 15, 16, 28, 30]);
  assert.deepEqual(plain(m.PRESETS), [234, 3216, 7290, 1115, 98]);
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
  ['4 302', '3 708', '1 002', '1 001'].forEach((s) => assert.ok(all.includes(s), s + ' is used'));
});

/* sentences like "a = k · b + r" and "15 ⋮ 3" in the text must be true */
const evalSide = (s) => {
  const t = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/·/g, '*').replace(/−/g, '-');
  if (!/^[\d\s+*()\-]+$/.test(t)) return NaN;
  try { return Function('return (' + t + ')')(); } catch (e) { return NaN; }
};
const unquote = (s) => s.replace(/\u201c[^\u201d]*\u201d/g, ' ');   // what a child says in quotes may be false on purpose
function equationsIn(s) {
  const out = [];
  const re = /(?<!\d [:÷] )[\d(][\d ·+=()\-−]*[\d)]/g;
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
  assert.equal(q.options[1].text.vi, 'Chỉ có 2');         // forgets 3 and 9 (false: 3 and 9 divide it)
  assert.equal(q.options[2].text.vi, 'Chỉ 2 và 3');       // false: 9 divides it
  assert.equal(q.options[1].feedback.vi, 'Con mới xem chữ số tận cùng. Với 3 và 9 còn phải làm gì?');
  assert.equal(q.options[2].feedback.vi, 'Con cộng lại các chữ số rồi xét tổng ấy với từng số.');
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

test('practice dv-p-349: 349 is not divisible by 2 (last digit 9) although its digit sum 16 is; word for word', () => {
  const q = Q['dv-p-349'];
  assert.equal(3 + 4 + 9, 16);
  assert.equal(sumDigits(349), 16);
  assert.notEqual(349 % 9, 0);
  assert.equal(349 % 10, 9);
  assert.equal(349 % 2, 1);
  assert.equal(16 % 2, 0, 'the digit sum is even: that is what misleads');
  assert.deepEqual(correctIdx(q), [0]);
  assert.equal(q.prompt.vi, 'Lan nói: “3 + 4 + 9 = 16, mà 16 chia hết cho 2, nên 349 chia hết cho 2.” Lan sai ở đâu?');
  assert.match(q.prompt.en, /“3 \+ 4 \+ 9 = 16 and 16 is divisible by 2, so 349 is divisible by 2\.”/);
  assert.equal(q.options[0].text.vi, 'Xét cho 2 phải xem chữ số tận cùng');
  assert.match(q.options[0].feedback.vi, /349 tận cùng là 9 nên không chia hết cho 2/);
  assert.match(q.options[1].text.vi, /17/); assert.notEqual(3 + 4 + 9, 17);
  assert.match(q.options[1].feedback.vi, /3 \+ 4 \+ 9 = 16, Lan cộng đúng/);
  assert.match(q.options[2].feedback.vi, /349 : 2 = 174 \(dư 1\)/);
  assert.equal(2 * 174 + 1, 349);
  assert.equal(q.kind, 'find-error');
  assert.equal(L.version, 4);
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
  assert.match(q.options[0].feedback.vi, /riêng 3 thì không, nên tổng 58 không chia hết cho 5/);
  assert.equal(58 % 10, 8);
  assert.equal(q.options[1].text.en, 'Yes, both 35 and 20 are divisible by 5');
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
  assert.match(q.options[0].feedback.vi, /6 và 10 đều dư 2, hai phần dư ghép thành 4/);
  /* every option gives a true example; only (6, 10) has two terms not divisible by 4 and a sum that is */
  const ex = q.options.map((o) => o.text.vi.match(/(\d+) \+ (\d+) = (\d+) (⋮̸?) 4/));
  assert.deepEqual(ex.map((e) => [+e[1], +e[2], +e[3]]), [[6, 10, 16], [8, 12, 20], [5, 6, 11]]);
  ex.forEach((e) => { assert.equal(+e[1] + +e[2], +e[3]); assert.equal(+e[3] % 4 === 0, e[4] === DIV); });
  assert.deepEqual(ex.map((e) => +e[1] % 4 !== 0 && +e[2] % 4 !== 0 && +e[3] % 4 === 0), [true, false, false]);
  assert.deepEqual(q.options.map((o) => o.text.vi.split(',')[0]), ['Sai', 'Sai', 'Đúng']);
  assert.equal((7 + 5) % 3, 0);                                         // the picture of the chain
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

test('practice dv-p-grade3: 17 = 4 · 4 + 1, so 3 more fill a box; remainder, answer and row length all differ; the picture has 16 + 1 candies', () => {
  const q = Q['dv-p-grade3'];
  const add = [0, 1, 2, 3, 4, 5].filter((k) => (17 + k) % 4 === 0);
  assert.equal(17 % 4, 1); assert.equal(Math.floor(17 / 4), 4); assert.equal(4 * 4 + 1, 17);
  assert.equal(add[0], 3, 'the fewest to add');
  assert.equal(4 - 17 % 4, 3);
  assert.notEqual(17 % 4, add[0], '"the same as the remainder" must be wrong');
  assert.deepEqual(correctIdx(q), [0]);
  assert.deepEqual(q.options.map((o) => +o.text.vi.match(/^\d+/)[0]), [3, 1, 4]);
  assert.deepEqual(q.options.map((o) => +o.text.en.match(/^\d+/)[0]), [3, 1, 4]);
  assert.match(q.prompt.vi, /17 : 4 = 4 \(dư 1\)/); assert.match(q.prompt.en, /17 ÷ 4 = 4 remainder 1/);
  assert.match(q.options[0].feedback.vi, /17 \+ 3 = 20 = 4 · 5/);
  assert.match(q.options[1].feedback.vi, /17 \+ 1 = 18 = 4 · 4 \+ 2/); assert.equal(18 % 4, 2);
  assert.match(q.options[2].feedback.vi, /17 \+ 4 = 21 = 4 · 5 \+ 1/); assert.equal(21 % 4, 1);
  assert.equal(q.kind, 'connect');
  const c = tagsOf(q.figure.svg, /<circle class="candy"[^>]*>/g).map((t) => +attr(t, 'cx'));
  assert.equal(c.length, 16);
  assert.equal(count(q.figure.svg, /class="candy left"/g), 1);
  assert.deepEqual([0, 1, 2, 3].map((i) => c.filter((x) => x > 16 + i * 74 && x < 80 + i * 74).length), [4, 4, 4, 4], 'four boxes of 4');
  assert.equal(q.figure.alt.vi, '4 hộp, mỗi hộp 4 viên kẹo, và 1 viên kẹo lẻ. Hỏi thêm mấy viên thì đủ hộp.');
  textOf(q.figure.svg).concat(q.figure.alt.vi, q.figure.alt.en).forEach((t) => assert.doesNotMatch(t, /3|ba\b|three/, t));
  assert.doesNotMatch(q.prompt.vi.replace('lớp 3', ''), /3/); assert.doesNotMatch(q.prompt.en.replace('grade 3', ''), /3/);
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
  assert.equal(q.options[2].text.vi, 'Mỗi đội chỉ có thể 6 bạn');
  assert.doesNotMatch(q.options[2].feedback.vi + q.options[2].feedback.en, /9/, 'the second size is not given away');
  assert.equal(36, 9 * 4);
});

test('apply dv-a-pack9: 3 708 candies in bags of 9 leave none (digit sum 18, 3 708 = 9 · 412)', () => {
  const q = Q['dv-a-pack9'];
  assert.equal(3 + 7 + 0 + 8, 18);
  assert.equal(18 % 9, 0);
  assert.equal(3708 % 9, 0);
  assert.equal(9 * 412, 3708);
  assert.deepEqual(correctIdx(q), [0]);
  assert.equal(q.options[0].text.vi, 'Không thừa, vì 3 + 7 + 0 + 8 = 18 ⋮ 9');
  assert.equal(q.options[0].text.en, 'None left, as 3 + 7 + 0 + 8 = 18 ⋮ 9');
  assert.match(q.options[0].feedback.vi, /412 gói/);
  assert.match(q.prompt.vi, /^Giả sử .*3 708/);
  assert.match(q.prompt.en, /^Suppose .*3 708/);
  assert.equal(3708 % 10, 8);                                             // ends in 8, not 9: the wrong reason in option 2
  assert.match(q.options[1].text.vi, /tận cùng là 8/);
});

test('apply dv-a-money: 132 thousand is not a multiple of 5 thousand (so the count is wrong)', () => {
  const q = Q['dv-a-money'];
  assert.equal(132 % 5, 2);
  assert.equal(132 % 2, 0);                                               // distractor: divisible by 2
  assert.equal(1 + 3 + 2, 6);
  assert.equal(6 % 3, 0);                                                 // distractor: digit sum is divisible by 3 (true but irrelevant)
  assert.deepEqual(correctIdx(q), [0]);
  assert.match(q.options[0].text.vi, /^Không, vì 132 không chia hết cho 5/);
  assert.equal(q.options[1].text.vi, 'Có, vì 132 là số chẵn, chia hết cho 2');
  assert.match(q.prompt.vi, /^Giả sử/); assert.match(q.prompt.en, /^Suppose/);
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
  const t = textOf(picRows5);
  assert.deepEqual(t.slice(-3), ['12', DIV, '5'], '12 ⋮ 5 crossed out by the drawn slash');
  assert.equal(count(picRows5, /<line [^>]*stroke="#dc2626"/g), 1, 'one slash');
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

test('figure: 234 (sum 9, divisible by 9 and 3) and 143 (sum 8, by neither)', () => {
  assert.equal(count(picSum9, /class="digit"/g), 6);
  assert.deepEqual(tagsOf(picSum9, /<text class="digit"[^>]*>\d<\/text>/g).map((t) => Number(t.match(/>(\d)</)[1])), [2, 3, 4, 1, 4, 3]);
  const t = textOf(picSum9);
  assert.ok(t.includes('2 + 3 + 4 = 9') && t.includes('1 + 4 + 3 = 8'));
  assert.ok(t.includes('234 ' + DIV + ' 9,  234 ' + DIV + ' 3'));
  assert.ok(t.includes('143 ' + NDIV + ' 3,  143 ' + NDIV + ' 9'));
  assert.ok(234 % 9 === 0 && 234 % 3 === 0 && 143 % 3 !== 0 && 143 % 9 !== 0);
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
  ['12 ' + DIV + ' 3', 'a ' + DIV + ' m, b ' + DIV + ' m → (a + b) ' + DIV + ' m', '2 + 3 + 4', 'ước và bội', 'cho 2, 5: số tận cùng', 'cho 3, 9: cộng lại', 'by 2, 5: last digit', 'by 3, 9: add digits'].forEach((s) => assert.ok(t.includes(s), s));
  assert.match(f, />23<tspan [^>]*underline">4<\/tspan>/, '234 with its last digit marked');
  assert.match(f, /viewBox="0 0 400 /);
  assert.equal(2 + 3 + 4, 9);
  assert.equal(steps.summary.keyPoints[1].text.vi, 'Số a khác 0 luôn có ước 1 và a.');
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
    focus() { doc.focused = this; }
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
const WIDGETS_SRC = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
/** edit(source) lets a negative case break the widget file first */
function mount(edit) {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach((f) => env.run(f));
  const src = edit ? edit(WIDGETS_SRC) : WIDGETS_SRC;
  if (edit) assert.notEqual(src, WIDGETS_SRC, 'the negative case edits the file');
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const now = () => +findAll(host, (n) => /\bnow\b/.test(n.className))[0].attrs['data-d'];
  const w = {
    host, done, warnings: env.warnings, focused: () => env.ctx.document.focused,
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
    type: (s) => { role('num').value = s; click(role('check')); },
    visible: (r) => { for (let n = role(r); n; n = n.parent) if (n.hidden) return false; return true; },
    choices: (r) => findAll(role(r), (n) => n.tag === 'button').map((n) => +n.attrs['data-value']),
    /** go to a number of rows by the two buttons */
    rows: (k) => { for (let g = 0; g < 80 && now() !== k; g++) click(role(now() < k ? 'rows-plus' : 'rows-minus')); assert.equal(now(), k); },
    /** predict the true remainder of the arrangement on screen when it is asked */
    right: (n, k) => { if (w.visible('rest-guess')) w.press('rest-guess', n % k); }
  };
  return w;
}
const circles = (html) => count(html, /<circle /g);
const badgeColours = (html) => tagsOf(html, /<rect x="[^"]*" y="210"[^>]*>/g).map((t) => attr(t, 'fill'));
const GREEN_BADGE = '#dcfce7', RED_BADGE = '#fee2e2';
const rowsPaneHtml = (w) => findAll(w.host, (n) => n._html && /stroke-dasharray/.test(n._html))[0]._html;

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

test('widget (rows): 5 rows stay covered until the remainder is predicted; "2" at the first try completes "rest"', () => {
  const w = mount();
  w.rows(5);
  assert.equal(w.visible('rest-guess'), true);
  assert.equal(w.role('eq'), undefined, 'no equation yet');
  assert.equal(w.role('sign'), undefined, 'no sign yet');
  assert.match(w.text('rest-guess-box'), /Xếp 12 viên kẹo thành 5 hàng bằng nhau, nhiều nhất có thể\. Còn dư mấy viên\?/);
  assert.match(w.text('rest-guess-box'), /Put 12 candies in 5 equal rows, as many in each as possible\. How many are left over\?/);
  assert.match(w.text('rows-out'), /^12 viên kẹo, 5 hàng/);
  assert.doesNotMatch(w.text('rows-out') + w.text('rows-msg'), /dư 2|2 left|chia hết|divisible/);
  assert.ok(!/\b(yes|no)\b/.test(w.chips()[4].className), 'the chip 5 says nothing');
  let html = rowsPaneHtml(w);
  assert.equal(circles(html), 12, '12 candies in one heap'); assert.equal(count(html, /class="left"/g), 0); assert.match(html, />\?</);
  assert.deepEqual(w.done, [], 'looking is not enough');
  w.press('rest-guess', 2);
  assert.equal(w.text('eq'), '12 = 2 · 5 + 2');
  assert.equal(w.text('sign'), '12 ' + NDIV + ' 5');
  assert.match(w.text('rows-out'), /5 hàng, mỗi hàng 2 kẹo, dư 2/);
  assert.match(w.text('rows-msg'), /Đoán đúng! Còn dư 2 viên, không đủ chia thêm mỗi hàng 1 viên\. 12 không chia hết cho 5, nên 5 không phải là ước của 12\./);
  assert.match(w.text('rows-msg'), /Right prediction! 2 left over, not enough to give every row one more\. 12 is not divisible by 5, so 5 is not a divisor of 12/);
  html = rowsPaneHtml(w);
  assert.equal(circles(html), 12, '10 in rows + 2 left');
  assert.equal(count(html, /class="left"/g), 2, '2 leftover candies in the red box');
  assert.equal(count(html, /class="in"/g), 10, '10 candies in full rows');
  assert.ok(textOf(html).includes('dư 2') && textOf(html).includes('2 left'));
  assert.deepEqual(w.done, ['rest']);
  assert.equal(w.visible('rest-guess'), false);
  assert.equal(w.focused(), w.role('rows-plus'), 'the keyboard goes on from the next button');
});

test('widget (rows): an exact arrangement is asked like the others; right there does not complete "rest"', () => {
  const w = mount();
  w.press('rows-plus');
  assert.equal(w.visible('rest-guess'), true, 'nothing tells that 4 rows come out exactly');
  w.press('rest-guess', 0);
  assert.equal(w.text('eq'), '12 = 3 · 4');
  assert.deepEqual(w.done, []);
  const html = rowsPaneHtml(w);
  assert.equal(circles(html), 12);
  assert.equal(count(html, /class="left"/g), 0);
  assert.match(html, /<path d="M314,166/, 'a green tick when nothing is left');
});

test('widget (rows): every number of candies and every number of rows gives n = cols · rows + rest', () => {
  const w = mount();
  [7, 12, 15, 16, 28, 30].forEach((n) => {
    w.press('n', n);
    assert.deepEqual(w.pressed('n'), [String(n)]);
    w.rows(1);
    for (let rows = 1; rows <= n; rows++) {
      const cols = Math.floor(n / rows), rest = n % rows;
      assert.equal(cols * rows + rest, n);
      if (w.visible('rest-guess')) { const c = w.choices('rest-guess'); assert.equal(new Set(c).size, 3); assert.equal(c.filter((v) => v === rest).length, 1, n + ':' + rows + ' one right button'); w.press('rest-guess', rest); }
      else assert.equal(n + ':' + rows, '12:3', 'only the opening picture is not asked');
      assert.equal(w.text('eq'), n + ' = ' + cols + ' · ' + rows + (rest ? ' + ' + rest : ''), n + ' in ' + rows + ' rows');
      assert.equal(w.text('sign'), n + ' ' + (rest ? NDIV : DIV) + ' ' + rows);
      const html = rowsPaneHtml(w);
      assert.equal(circles(html), n, 'candies drawn');
      assert.equal(count(html, /class="left"/g), rest, 'leftover candies drawn');
      if (rows < n) w.press('rows-plus');
    }
    assert.equal(w.role('rows-plus').disabled, true, 'cannot pass n rows');
    w.press('rows-plus');
    assert.equal(w.text('eq'), n + ' = 1 · ' + n);
  });
  w.press('n', 7);
  assert.match(w.text('rows-out'), /^7 hàng/, 'fewer candies: at most one row for each');
});

test('widget (rows): the strip of chips colours exactly the divisors green after "try every number of rows"', () => {
  [7, 12, 15, 16, 28, 30].forEach((n) => {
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
    assert.deepEqual(w.done, []);
  });
});

test('widget (rows): trying all numbers for 12 completes "all12" only after predicting 6 first', () => {
  const w = mount();
  assert.match(w.text('guess-box'), /Đoán trước: 12 có mấy cách xếp đều \(mấy ước\)\? Chỉ lần đoán đầu được tính\./);
  w.press('guess', 6);
  assert.deepEqual(w.done, [], 'the prediction alone is not enough');
  w.press('try-all');
  assert.deepEqual(w.done, ['all12']);
  assert.match(w.text('set'), /Ư\(12\) = \{1; 2; 3; 4; 6; 12\}/);
  assert.match(w.text('rows-msg'), /^Đoán đúng! 12 có 6 ước, trong đó có 1 và chính số 12\./);
  assert.match(w.text('rows-msg'), /Right prediction! 12 has 6 divisors, including 1 and 12 itself/);
  assert.equal(w.visible('guess-box'), false);
  const v = mount();
  v.press('n', 28); v.press('guess', 6); v.press('try-all');
  assert.deepEqual(v.done, [], 'only n = 12 counts');
});

test('widget (rows): the count cases are the approved table; the right button stands at a different place', () => {
  const want = { 12: [3, 6, 12], 15: [4, 3, 5], 16: [4, 8, 5], 28: [14, 4, 6] };
  const w = mount(), at = [];
  [7, 12, 15, 16, 28, 30].forEach((n) => {
    w.press('n', n);
    assert.equal(w.visible('guess-box'), n in want, String(n));
    if (!(n in want)) return;
    assert.deepEqual(w.choices('guess'), want[n]);
    at.push(want[n].indexOf(bruteDivisors(n).length));
  });
  assert.deepEqual(at, [1, 0, 2, 2]);
});

/* the review's table of wrong plays: none of them may finish a task */
test('widget (rows), wrong plays: a wrong first prediction of the count locks 12 until another number is right first time', () => {
  const w = mount();
  w.press('guess', 3); w.press('guess', 6);
  assert.deepEqual(w.pressed('guess'), ['3'], 'the second press does nothing');
  w.press('try-all');
  assert.deepEqual(w.done, []);
  assert.match(w.text('rows-msg'), /Con đoán 3, thật ra có 6 ước\. Con thử đoán với một số kẹo khác\./);
  assert.match(w.text('rows-msg'), /You predicted 3, but there are 6 divisors\. Try predicting for another number of candies\./);
  assert.doesNotMatch(w.text('rows-msg'), /bấm lại số 12|press 12/);
  const locked = () => { assert.equal(w.visible('guess'), false); assert.match(w.text('guess-box'), /Ô đoán số ước của 12 tạm khoá/); };
  locked();
  w.press('n', 12); locked();                                           // the same number again
  w.press('n', 7); w.press('n', 12); locked();                          // away and back
  w.press('try-all'); assert.deepEqual(w.done, []);
  w.press('n', 15); w.press('guess', 3); w.press('try-all'); w.press('n', 12); locked();   // another wrong one opens nothing
  w.press('n', 28); w.press('guess', 6); w.press('try-all');
  assert.deepEqual(w.done, []);
  w.press('n', 12);
  assert.equal(w.visible('guess'), true, 'open again');
  assert.doesNotMatch(w.text('set'), /12\}/, 'the old list is gone');
  w.press('guess', 6); w.press('try-all');
  assert.deepEqual(w.done, ['all12']);
});

test('widget (rows), wrong plays: seeing the result before predicting uses the case up', () => {
  const w = mount();
  w.press('try-all');
  assert.match(w.text('rows-msg'), /12 có 6 ước.*Con xem kết quả trước khi đoán nên lần này chưa tính\. Con thử đoán với một số kẹo khác\./);
  assert.equal(w.visible('guess'), false);
  w.press('guess', 6); w.press('try-all'); w.press('n', 12); w.press('guess', 6); w.press('try-all');
  assert.deepEqual(w.done, []);
  const v = mount();                                                     // the same by hand, one row after another
  for (let k = 1; k <= 12; k++) { v.rows(k); v.right(12, k); }
  assert.match(v.text('set'), /Ư\(12\)/);
  assert.equal(v.visible('guess'), false);
  assert.ok(!v.done.includes('all12'));
});

test('widget (rows), wrong plays: a wrong remainder does not count, and the same arrangement is not asked again', () => {
  const w = mount();
  w.rows(5); w.press('rest-guess', 3);
  assert.match(w.text('rows-msg'), /^Con đoán dư 3, thật ra dư 2\. .*Con thử đoán với một số hàng khác\./);
  assert.match(w.text('rows-msg'), /You predicted 3 left over, but it is 2\..*Try predicting for another number of rows\./);
  assert.deepEqual(w.done, []);
  w.rows(4); w.rows(5);
  assert.equal(w.visible('rest-guess'), false); assert.equal(w.text('eq'), '12 = 2 · 5 + 2');
  findAll(w.role('rest-guess'), (n) => n.tag === 'button').forEach(click);   // hidden buttons do nothing
  w.press('n', 15); w.press('n', 12);
  assert.equal(w.visible('rest-guess'), false, 'away and back');
  assert.deepEqual(w.done, []);
  w.rows(7); w.press('rest-guess', 5);
  assert.deepEqual(w.done, ['rest'], 'another arrangement at the first try');
});

test('widget (rows): all four count cases used up: "Đoán lại từ đầu" is the way on', () => {
  const w = mount(), wrong = { 12: 3, 15: 3, 16: 4, 28: 14 };
  assert.equal(w.visible('again'), false);
  [15, 16, 28, 12].forEach((n) => { w.press('n', n); w.press('guess', wrong[n]); w.press('try-all'); });
  assert.equal(w.visible('again'), true);
  assert.match(w.text('rows-msg'), /Con bấm “Đoán lại từ đầu” để đoán tiếp\./);
  assert.match(w.text('rows-msg'), /Press “Predict all again” to go on\./);
  assert.doesNotMatch(w.text('rows-msg'), /một số kẹo khác/, 'no advice to use a number that is not free');
  click(w.role('again'));
  assert.equal(w.visible('again'), false);
  assert.doesNotMatch(w.text('set'), /12\}/, 'the list of divisors is hidden again');
  w.press('guess', 6); w.press('try-all');
  assert.deepEqual(w.done, ['all12']);
});

test('widget (rows): all remainders used up: the same button is the way on', () => {
  const w = mount();
  [7, 12, 15, 16, 28, 30].forEach((n) => { w.press('n', n); for (let k = 1; k <= n; k++) { w.rows(k); if (w.visible('rest-guess')) w.press('rest-guess', w.choices('rest-guess').find((v) => v !== n % k)); } });
  assert.deepEqual(w.done, []);
  assert.equal(w.visible('again'), true);
  click(w.role('again'));
  w.rows(29);
  assert.equal(w.visible('rest-guess'), true);
  w.press('rest-guess', 1);
  assert.deepEqual(w.done, ['rest']);
});

/** a child who never thinks: on every question press the buttons in one fixed order (only the first press counts), and press every other button too */
function fixedOrders(edit) {
  return [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0], [0, 0, 0], [1, 1, 1], [2, 2, 2]].map((o) => {
    const w = mount(edit), blind = (r) => o.forEach((k) => { if (w.visible(r)) click(findAll(w.role(r), (n) => n.tag === 'button')[k]); });
    for (let round = 0; round < 3; round++) {
      [7, 12, 15, 16, 28, 30].forEach((n) => { w.press('n', n); blind('guess'); w.press('try-all'); w.rows(1); for (let k = 1; k <= n; k++) { blind('rest-guess'); w.press('rows-plus'); } });
      if (w.visible('again')) click(w.role('again'));
    }
    w.press('view', 'rules');
    [234, 3216, 7290, 1115, 98].forEach((n) => { w.press('preset', n); click(w.role('check')); });
    for (let i = 0; i < 150; i++) { click(w.role('random')); click(w.role('check')); }
    return [...new Set(w.done)].sort();
  });
}
test('widget: no fixed order of buttons, nor always the same button, finishes both prediction tasks; the number tasks never come from buttons', () => {
  fixedOrders().forEach((d, i) => assert.ok(d.length < 2 && !d.includes('last3') && !d.includes('by3not9'), 'order ' + i + ': ' + d));
  const same = fixedOrders((s) => s.replace('choices: [3, 6, 12]', 'choices: [6, 3, 12]'));
  assert.ok(same.some((d) => d.length === 2), 'negative case: both right answers under the first button');
  const places = [0, 0, 0];
  [7, 12, 15, 16, 28, 30].forEach((n) => { for (let k = 1; k <= n; k++) if (n % k) places[m.restChoices(n, k).indexOf(n % k)]++; });
  assert.ok(places[0] > 25 && places[2] > 25 && places[1] === 0, 'first or last, never the middle button (that is the one for 12): ' + places);
});

test('widget: random play never gets stuck: after it, both prediction tasks can still be finished', () => {
  let seed = 20261224; const rnd = (k) => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed % k; };
  for (let run = 0; run < 12; run++) {
    const w = mount();
    for (let i = 0; i < 160; i++) {
      const k = rnd(6);
      if (k === 0) w.press('n', [7, 12, 15, 16, 28, 30][rnd(6)]);
      else if (k === 1) w.press('try-all');
      else if (k === 2 && w.visible('guess')) click(findAll(w.role('guess'), (n) => n.tag === 'button')[rnd(3)]);
      else if (k === 3 && w.visible('rest-guess')) click(findAll(w.role('rest-guess'), (n) => n.tag === 'button')[rnd(3)]);
      else if (k === 4) w.press('rows-plus'); else w.press('rows-minus');
    }
    for (let round = 0; round < 3; round++) {
      if (w.visible('again')) click(w.role('again'));
      [15, 16, 28, 12].forEach((n) => { w.press('n', n); if (w.visible('guess')) w.press('guess', bruteDivisors(n).length); w.press('try-all'); });
    }
    assert.ok(w.done.includes('all12'), 'run ' + run);
    [7, 12, 15, 16, 28, 30].forEach((n) => { w.press('n', n); for (let k = 1; k <= n; k++) { w.rows(k); w.right(n, k); } });
    assert.ok(w.done.includes('rest'), 'run ' + run);
  }
});

test('widget (rows): walking through 1..12 rows by hand completes "all12" only at the last row after predicting 6', () => {
  const w = mount();
  w.press('guess', 6);
  for (let rows = 1; rows <= 11; rows++) { w.rows(rows); w.right(12, rows); assert.ok(!w.done.includes('all12'), 'not yet at ' + rows); }
  assert.match(w.text('set'), /Ước của 12 đã tìm được: 1; 2; 3; 4; 6/);
  w.press('rows-plus');                                          // 12 rows
  assert.ok(!w.done.includes('all12'));
  w.press('rest-guess', 0);
  assert.ok(w.done.includes('all12'));
  assert.match(w.text('set'), /Ư\(12\) = \{1; 2; 3; 4; 6; 12\}/);
});

test('widget (rows): changing the number of candies forgets the rows already tried', () => {
  const w = mount();
  w.press('try-all');
  assert.equal(w.chips().filter((c) => /\byes\b/.test(c.className)).length, 6);
  w.press('n', 15);
  assert.equal(w.chips().length, 15);
  assert.equal(w.chips().filter((c) => /\b(yes|no)\b/.test(c.className)).length, 0, 'nothing is known about 15 yet');
  assert.match(w.text('set'), /Ước của 15 đã tìm được: chưa có/);
});

test('widget: buttons are repainted, not rebuilt, so the keyboard focus stays', () => {
  const w = mount(), list = (r) => findAll(w.role(r), (n) => n.tag === 'button');
  const n = list('n'), g = list('guess'), v = list('view'), p = list('preset');
  w.press('guess', 6); w.press('n', 15); w.press('view', 'rules'); w.press('preset', 98);
  [['n', n], ['guess', g], ['view', v], ['preset', p]].forEach(([r, old]) => list(r).forEach((b, i) => assert.equal(b, old[i], r)));
});

test('widget (rules): only a number the child typed counts: not a preset, not a random one, not after "Kiểm tra"', () => {
  const w = mount();
  w.press('view', 'rules');
  w.press('preset', 3216);                                              // sum 12: by 3, not by 9
  assert.match(w.text('rules-msg'), /Số này máy cho sẵn\. Con tự nghĩ rồi gõ một số khác như thế nhé\./);
  assert.match(w.text('rules-msg'), /The machine gave you this one\. Now think of another such number and type it\./);
  click(w.role('check')); w.type('3216');
  assert.deepEqual(w.done, []);
  let hit = 0;
  for (let i = 0; i < 300; i++) {
    click(w.role('random')); const v = m.parse(w.role('num').value);
    assert.ok(![349, 4302, 3708, 132, 405, 738, 123, 1002, 233, 1001, 252, 17, 18, 20, 36].includes(v), v + ' belongs to a later question');
    if ((v % 3 === 0 && v % 9) || (v % 10 === 3 && v % 3)) { hit++; click(w.role('check')); w.press('preset', 98); w.type(String(v)); }
  }
  assert.ok(hit > 30, 'the random button did hit suitable numbers: ' + hit);
  assert.deepEqual(w.done, []);
  w.type('111111'); assert.deepEqual(w.done, ['by3not9']);
  w.type('100003'); assert.deepEqual(w.done, ['by3not9', 'last3']);
  assert.doesNotMatch(w.text('rules-msg'), /máy cho sẵn/);
  const broken = mount((s) => s.replace('if (st.typed) {', 'if (true) {'));
  broken.press('view', 'rules'); broken.press('preset', 3216);
  assert.deepEqual(broken.done, ['by3not9'], 'negative case: without the condition a preset ticks the task');
});

test('widget, the four tasks, each played by its own words', () => {
  const t = Object.fromEntries(steps.explore.tasks.map((x) => [x.id, x.text]));
  assert.match(t.all12.vi, /Chọn 12 viên kẹo, đoán trước .*rồi thử hết số hàng từ 1 đến 12/);
  assert.equal(t.rest.vi, 'Chọn một cách xếp còn dư kẹo và đoán trước dư mấy viên. Số dư có nhỏ hơn số hàng không?');
  assert.equal(t.rest.en, 'Choose rows that leave candies over and predict how many. Is it smaller than the number of rows?');
  const w = mount();
  w.press('n', 12); w.press('guess', 6); w.press('try-all'); assert.deepEqual(w.done, ['all12']);
  w.press('n', 7); w.rows(4); w.press('rest-guess', 3); assert.deepEqual(w.done, ['all12', 'rest']);
  w.press('view', 'rules');
  w.type('53'); assert.deepEqual(w.done, ['all12', 'rest', 'last3']);
  w.role('num').value = '15'; w.role('num').listeners.keydown.forEach((f) => f({ key: 'Enter' }));
  assert.deepEqual(w.done, ['all12', 'rest', 'last3', 'by3not9']);
  const deaf = mount((s) => s.replace(/onclick:/g, 'onClick:'));        // the app's h() listens to the name after "on", case-sensitive
  deaf.press('n', 7);
  assert.deepEqual(deaf.pressed('n'), ['12'], 'negative case: onClick is deaf');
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
  const html = w.svgs().find((s) => /y="210"/.test(s));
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
  numbers.push(1000, 1001, 1002, 2340, 4302, 3216, 7290, 99999, 123456789, 999999999, 100000005);
  numbers.forEach((n) => {
    w.type(String(n));
    const html = w.svgs().find((s) => /y="210"/.test(s));
    const want = [n % 2 === 0, n % 5 === 0, n % 3 === 0, n % 9 === 0].map((b) => (b ? GREEN_BADGE : RED_BADGE));
    assert.deepEqual(badgeColours(html), want, 'badges for ' + n);
    assert.match(w.text('rules-out'), new RegExp('Chữ số tận cùng: ' + (n % 10) + '(?!\\d)'));
    assert.match(w.text('rules-out'), new RegExp('Tổng các chữ số: ' + sumDigits(n) + '(?!\\d)'));
    assert.equal(count(html, /fill="#ffedd5"/g), 1, 'exactly one orange digit for ' + n);
    assert.equal(count(html, /fill="#ede9fe"/g), String(n).length - 1, 'other digits for ' + n);
    assert.ok(textOf(html).join(' ').includes(String(n).split('').join(' + ') + ' = ' + sumDigits(n)), 'digit sum for ' + n);
    assert.equal(count(html, /class="slash"/g), want.filter((c) => c === RED_BADGE).length, 'a slash on every "not divisible" badge for ' + n);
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
  assert.match(w.text('rules-msg'), /Tổng 3 chia hết cho 3 mà không chia hết cho 9, nên 12 cũng vậy\./);
  assert.match(w.text('rules-msg'), /The digit sum 3 is divisible by 3 but not by 9, and so is 12\./);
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
  w.press('guess', 6);
  w.rows(5); w.press('rest-guess', 2);               // 5 rows, 2 left over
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
    assert.ok(!w.svgs().some((x) => /y="210"/.test(x)), 'no badges for ' + JSON.stringify(s));
  });
  assert.deepEqual(w.done, []);
  w.type('4 302');                                    // a good number again
  assert.match(w.text('rules-msg'), /Tận cùng là 2, nên 4 302 chia hết cho 2 và không chia hết cho 5/);
  assert.match(w.text('rules-out'), /Tổng các chữ số: 9/);
});

test('widget (rules): the presets are written with the space (3 216, 7 290) and each one reads back correctly', () => {
  const w = mount();
  w.press('view', 'rules');
  const labels = findAll(w.role('preset'), (n) => n.tag === 'button').map((b) => b.textContent);
  assert.deepEqual(labels, ['234', '3 216', '7 290', '1 115', '98']);
  [234, 3216, 7290, 1115, 98].forEach((n) => {
    w.press('preset', n);
    assert.deepEqual(w.pressed('preset'), [String(n)]);
    assert.equal(w.role('num').value, m.fmt(n), 'the input shows ' + m.fmt(n));
    const html = w.svgs().find((s) => /y="210"/.test(s));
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
    const html = w.svgs().find((s) => /y="210"/.test(s));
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

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise). ===== */
const { checkRule91Svg, rule91Negatives } = (function () {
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
/** Width of a label in px and how far its raised exponents reach above the baseline: every tspan with its own font-size and dy. */
function measureLabel(inner, size) {
  var w = 0, up = 0.76 * size, dy = 0, txt = '', runs = [], sizes = [size], pat = /<tspan([^>]*)>|<\/tspan>|([^<]+)/g, m;
  while ((m = pat.exec(inner))) {
    if (m[0] === '</tspan>') { sizes.pop(); continue; }
    if (m[1] !== undefined) { sizes.push(num(m[1], 'font-size', sizes[sizes.length - 1])); dy += num(m[1], 'dy', 0); assert.equal(attr(m[1], 'x'), null, 'a tspan with its own x is not measured'); continue; }
    var s = m[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
    var fs = sizes[sizes.length - 1];
    if (s.trim()) { assert.ok(fs === size || fs >= 14, 'raised text too small: ' + fs + ' in ' + inner); up = Math.max(up, 0.76 * fs - dy); }
    w += s.length * 0.55 * fs; txt += s; runs.push(s);
  }
  return { w: w, up: up, txt: txt.trim(), runs: runs.join(' ') };
}
/** strike: a label that is crossed out on purpose, e.g. /^2$/; it must really be crossed. */
function checkRule91Svg(svg, where, strike) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;/, where + ': broken or unmeasured markup');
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
      shapes.push({ order: order, kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), lab = measureLabel(tok[5], size), txt = lab.txt, w = lab.w;
    if (!txt) return;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - lab.up, runs: lab.runs, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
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
    else { var same = t.runs.replace(/(?<![a-zà-ỹ])[ckm]?m(?![a-zà-ỹ])/g, '');   // mm, cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    if (strike && strike.test(t.txt)) return;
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
  bad(svg(text(200, 22, '2<tspan font-size="14" dy="-10">5</tspan>')), /vertical overflow/);   // the raised exponent leaves the top edge
  bad(svg(text(200, 56, '2<tspan font-size="11" dy="-10">5</tspan>')), /raised text too small/);
  bad(svg(text(385, 56, 'A<tspan>BCD</tspan>')), /canvas overflow/);
}

return { checkRule91Svg: checkRule91Svg, rule91Negatives: rule91Negatives };
})();
test('Rule 91: every figure of the lesson fits and is readable; a negative case for each kind of defect', () => {
  rule91Negatives();
  allSvgs.forEach(([svg, p]) => checkRule91Svg(svg, p, svg === picRows5 ? /^⋮$/ : null));
  assert.throws(() => checkRule91Svg(picRows5, 'du2'), /over a drawn line/, 'the crossed sign is the only label under a stroke');
});
test('Rule 91: the pictures of the widget, before and after a prediction, and for numbers of 1 to 9 digits', () => {
  const w = mount(), wrapSvg = (r, h) => '<svg viewBox="0 0 400 ' + h + '">' + r + '</svg>';
  let n = 0;
  [7, 12, 15, 16, 28, 30].forEach((c) => { w.press('n', c); for (let k = 1; k <= c; k++) { w.rows(k); checkRule91Svg(wrapSvg(rowsPaneHtml(w), 300), c + ':' + k + ' covered'); w.right(c, k);
    const html = rowsPaneHtml(w); checkRule91Svg(wrapSvg(html, 300), c + ':' + k);
    const all = tagsOf(html, /<circle [^>]*>/g).map((t) => [+attr(t, 'cx'), +attr(t, 'cy'), +attr(t, 'r'), attr(t, 'class')]); n++;
    all.forEach((a, i) => { assert.ok(a[0] - a[2] > 3 && a[0] + a[2] < 397 && a[1] - a[2] > 3 && a[1] + a[2] < 297, c + ':' + k + ' inside'); if (a[3] === 'left') assert.ok(a[0] - a[2] > 285 && a[0] + a[2] < 390 && a[1] > 95 && a[1] + a[2] < 286, 'in the box');
      all.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > a[2] + b[2] + 0.5, c + ':' + k + ' candies apart')); }); } });
  assert.equal(n, 108);
  w.press('view', 'rules');
  ['0', '3', '10', '98', '234', '3216', '99999', '999999', '8888888', '99999999', '999999999', '100000005'].forEach((s) => { w.type(s); checkRule91Svg(wrapSvg(w.svgs().find((x) => /y="210"/.test(x)), 290), s, /^⋮ \d$/); });
  w.type('x'); checkRule91Svg(wrapSvg(findAll(w.panes()[1], (x) => x._html)[0]._html, 290), 'bad input');
});

/* ================= nothing gives an answer away ================= */
const has = (s, a) => new RegExp('(?<![\\d.,])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\d]| ?[·:+−] ?\\d)').test(s);
/** what the child reads before answering again: prompt, picture, alt, hints, feedback of wrong options */
const seenFirst = (q) => [q.prompt, ...(q.figure ? [q.figure.alt] : []), ...(q.wrongFeedback ? [q.wrongFeedback] : []), ...(q.commonErrors || []).map((c) => c.feedback), ...(q.options || []).filter((o) => !o.correct).map((o) => o.feedback)]
  .flatMap((x) => [x.vi, x.en]).concat(q.figure ? textOf(q.figure.svg) : []);
function leaks(list) {
  const key = { 'dv-c-u18': ['{1; 2; 3; 6; 9; 18}', '1 và 18', '1 and 18'], 'dv-c-4302': ['= 9', 'chia hết cho 9', 'divisible by 9', '2, 3 và 9'], 'dv-p-349': ['chữ số tận cùng', 'last digit', 'tận cùng là 9'],
    'dv-p-sum5': ['không chia hết', 'not divisible', '58 '], 'dv-p-twonot': ['6 + 10', '2 + 2', '7 + 5'], 'dv-p-grade3': ['3 viên', 'add 3', '= 20'], 'dv-a-teams': ['9 bạn', '9 children', 'teams of 9', '9'],
    'dv-a-pack9': ['= 18', 'cộng các chữ số', 'add the digits', '412'], 'dv-a-money': ['tận cùng', 'last digit', 'chia hết cho 5', 'for 5', 'multiple of 5'] };
  const bad = [];
  list.forEach((q) => {
    const answers = q.type === 'mcq' ? [q.options.find((o) => o.correct).text.vi, q.options.find((o) => o.correct).text.en, ...key[q.id]] : [];
    if (q.type === 'mcq') assert.ok(key[q.id], q.id);
    seenFirst(q).forEach((s) => answers.forEach((a) => { if (s.includes(a) && !(q.id === 'dv-p-twonot' && s === q.prompt.vi) && !(q.id === 'dv-p-sum5' && s === q.prompt.en)) bad.push(q.id + ': ' + a + ' in ' + s); }));
  });
  return bad;
}
test('prompts, pictures, hints and feedback of wrong options do not print the answer (the child answers again after reading them)', () => {
  assert.deepEqual(leaks(allQuestions), []);
  const old = plain(allQuestions);
  old.find((q) => q.id === 'dv-a-teams').options[2].feedback.vi = 'Còn 9 nữa: 36 = 9 · 4, chia được 4 đội 9 bạn.';
  old.find((q) => q.id === 'dv-c-4302').options[1].feedback.vi = 'Với 3 và 9 phải cộng các chữ số: 4 + 3 + 0 + 2 = 9.';
  assert.deepEqual([...new Set(leaks(old).map((x) => x.split(':')[0]))].sort(), ['dv-a-teams', 'dv-c-4302']);
});
test('the numbers of the questions are not worked out in the chains, callouts, summary, presets or candy buttons', () => {
  const taught = steps.why.blocks.filter((b) => b.type !== 'check').flatMap((b) => (b.type === 'chain' ? b.items.flatMap((i) => [i.text.vi, i.alt.vi, ...textOf(i.svg)]) : [b.text.vi])).concat(steps.summary.figure.alt.vi, textOf(steps.summary.figure.svg), steps.hook.reveal.vi);
  ['349', '348', '4 302', '3 708', '2 340', '132', '17', '36 =', '6 + 10', '8 + 12', '5 + 6', '58', '252', '405', '738', '123', '1 002', '233', '1 001', 'Ư(18)', 'Ư(36)', 'Ư(20)', 'Ư(24)'].forEach((a) => taught.forEach((s) => assert.ok(!has(s, a), a + ' in: ' + s)));
  [17, 18, 20, 24, 36].forEach((n) => assert.ok(!m.CANDIES.includes(n)));
  [349, 4302, 3708, 132, 2340].forEach((n) => assert.ok(!m.PRESETS.includes(n)));
  const used = { 'dv-c-u18': 18, 'dv-c-4302': 4302, 'dv-p-u20': 20, 'dv-p-349': 349, 'dv-p-grade3': 17, 'dv-a-teams': 36, 'dv-a-pack9': 3708, 'dv-a-money': 132 };
  assert.equal(new Set(Object.values(used)).size, Object.keys(used).length);
  Object.keys(used).forEach((id) => assert.ok(Q[id].prompt.vi.includes(m.fmt(used[id])), id));
});
test('EN never says "divides by" for "is divisible by"', () => {
  pairs.forEach(([p, path]) => assert.doesNotMatch(p.en, /\bdivides? by\b|always divides/, path));
});
test('option lengths: the correct one is the only longest in at most half, the only shortest in at most a third of the questions', () => {
  const all = allQuestions.filter((q) => q.type === 'mcq'), late = all.filter((q) => !checks.includes(q));
  assert.deepEqual([all.length, late.length], [9, 7]);
  [[all, 'vi'], [all, 'en'], [late, 'vi'], [late, 'en']].forEach(([qs, l]) => {
    const n = { long: 0, short: 0 };
    qs.forEach((q) => { const c = q.options.find((o) => o.correct).text[l].length, rest = q.options.filter((o) => !o.correct).map((o) => o.text[l].length); if (rest.every((x) => x < c)) n.long++; if (rest.every((x) => x > c)) n.short++; });
    assert.ok(n.long <= qs.length / 2 && n.short <= qs.length / 3, l + JSON.stringify(n));
  });
});
test('lengths for grades 6–9: chain line 24 words, callout 45, check prompt 35, key point 14, practice prompt 35', () => {
  const words = (s) => s.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length, max = (list, n) => list.forEach((x) => assert.ok(words(x.vi) <= n, words(x.vi) + ' > ' + n + ': ' + x.vi));
  max(chains.flatMap((c) => c.items.map((i) => i.text)), 24); max(steps.why.blocks.filter((b) => b.type === 'callout').map((b) => b.text), 45); max(checks.map((q) => q.prompt), 35);
  max(steps.summary.keyPoints.map((k) => k.text), 14); max(steps.practice.questions.concat(steps.apply.questions).map((q) => q.prompt), 35);
});
