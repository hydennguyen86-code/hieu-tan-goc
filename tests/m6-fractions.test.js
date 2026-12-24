/* Pure model, bar/circle/number-line figures, every answer, wording and the widget run for the m6-fractions lesson (Toán 6 Bài 23–24).
 * Expected values are worked out here from the maths (own gcd, own value comparison with floats and cross products), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers');

const ID = 'm6-fractions';
const WIDGET = 'm6-fractions/fraction-bars';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const plain = (x) => JSON.parse(JSON.stringify(x));
const MINUS = '\u2212';
const sameData = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);   // lesson data lives in another realm: compare as plain data

/* ---- independent reference maths ---- */
const refGcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const val = (a, b) => a / b + 0;  // correctly rounded; + 0 turns -0 into 0:: equal fractions give the same double
const refCmp = (a, b, c, d) => { const x = val(a, b), y = val(c, d); return x < y ? -1 : x > y ? 1 : 0; };
const NUMS = Array.from({ length: 25 }, (_, i) => i - 12);
const DENS = NUMS.filter((d) => d !== 0 && Math.abs(d) <= 12);
const ALL = []; NUMS.forEach((a) => DENS.forEach((b) => ALL.push([a, b])));
/** "−2/5", "2/−5", "7", "2 1/3" -> [a, b] (or [w*d+n, d] for a mixed number) */
const unminus = (s) => s.replace(/−/g, '-');
function frac(s) {
  s = unminus(s.trim());
  let mm = s.match(/^(-?\d+) (\d+)\/(\d+)$/);
  if (mm) return [Number(mm[1]) * Number(mm[3]) + Number(mm[2]), Number(mm[3])];
  mm = s.match(/^(-?\d+)\/(-?\d+)$/);
  assert.ok(mm, 'a fraction: ' + s);
  return [Number(mm[1]), Number(mm[2])];
}
const eq = (f, g) => f[0] * g[1] === f[1] * g[0];
const correct = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has exactly one correct option'); return q.options.indexOf(c[0]); };

const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');   // 0 equal, 1 integers, 2 simplify, 3 compare, 4 mixed
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);

/* ============================================================ the lesson as a whole */
test('the lesson passes the shared validator and has the six learning steps in order', () => {
  sameData(Array.from(KL.validate.lesson(lesson)), []);
  sameData(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  sameData([...steps.explore.tasks.map((t) => t.id)], ['equal', 'reduce', 'same-num', 'sign']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
});

/* ============================================================ the model */
test('model: equal(a, b, c, d) agrees with a·d = b·c and with the real values, for all fractions', () => {
  let equalPairs = 0;
  for (const [a, b] of ALL) for (const [c, d] of ALL) {
    const byCross = a * d === b * c;
    assert.equal(m.equal(a, b, c, d), byCross, `${a}/${b} ~ ${c}/${d}`);
    assert.equal(byCross, val(a, b) === val(c, d), `${a}/${b} = ${c}/${d} as values`);
    if (byCross) equalPairs++;
  }
  assert.ok(equalPairs > 1000, 'the loop covers many equal pairs');
  assert.equal(m.equal(2, 3, 4, 6), true);
  assert.equal(m.equal(-2, 5, 2, -5), true);
  assert.equal(m.equal(2, 3, 3, 4), false);
  assert.equal(m.equal(1, 2, 2, 3), false);                        // "add 1 to both" myth
  assert.equal(m.equal(12, 24, 1, 4), false);                      // "cross out the 2s" myth
  assert.equal(m.equal(12, 24, 1, 2), true);
  assert.equal(m.equal(-2, 5, 4, -10), true);
  assert.equal(m.equal(-2, -3, 2, 3), true);
});

test('model: compare agrees with the real values (−1, 0, 1) for all fractions, any signs', () => {
  for (const [a, b] of ALL) for (const [c, d] of ALL) {
    assert.equal(m.compare(a, b, c, d) + 0, refCmp(a, b, c, d), `${a}/${b} vs ${c}/${d}`);
    assert.equal(m.compare(a, b, c, d) + 0, -m.compare(c, d, a, b) + 0, `antisymmetric ${a}/${b} vs ${c}/${d}`);
  }
  assert.equal(m.compare(2, 3, 2, 5), 1);
  assert.equal(m.compare(-3, 4, -2, 3), -1);
  assert.equal(m.compare(3, 8, 1, 3), 1);
  assert.equal(m.compare(2, 3, 3, 4), -1);
  assert.equal(m.compare(2, -5, -2, 5) + 0, 0);
  assert.equal(m.compare(-1, -2, 1, 2) + 0, 0);
  assert.equal(m.compare(5, 3, 7, 4), -1);
  assert.equal(m.compare(1, -2, 1, 3), -1);
  assert.equal(m.compare(-1, 3, 1, -2), 1);
});

test('model: sign gives the matching comparison symbol', () => {
  assert.equal(m.sign(-1), '<');
  assert.equal(m.sign(0), '=');
  assert.equal(m.sign(1), '>');
});

test('model: simplify gives lowest terms, positive denominator, same value, for all fractions', () => {
  for (const [a, b] of ALL) {
    const r = m.simplify(a, b);
    const label = `${a}/${b}`;
    assert.ok(r.den > 0, `${label} has a positive denominator`);
    assert.equal(refGcd(r.num, r.den), 1, `${label} is in lowest terms`);   // gcd(0, 1) = 1
    assert.equal(val(r.num, r.den), val(a, b), `${label} keeps its value`);
    assert.ok(m.equal(a, b, r.num, r.den), label + ' equals its simplification');
    assert.equal(r.by, refGcd(a, b) || 1, `${label} divided by the GCD`);
    assert.equal(Math.abs(a), Math.abs(r.num) * r.by, `${label}: |numerator| = |new numerator| · GCD`);
    assert.equal(Math.abs(b), r.den * r.by, `${label}: |denominator| = new denominator · GCD`);
    assert.ok(!Object.is(r.num, -0), 'no negative zero');
    assert.equal(m.isLowest(a, b), refGcd(a, b) === 1, `${label} isLowest`);
  }
  const f = (a, b) => plain(m.simplify(a, b));
  sameData(f(12, 18), { num: 2, den: 3, by: 6 });
  sameData(f(18, 24), { num: 3, den: 4, by: 6 });
  sameData(f(4, -6), { num: -2, den: 3, by: 2 });
  sameData(f(12, 24), { num: 1, den: 2, by: 12 });
  sameData(f(0, 7), { num: 0, den: 1, by: 7 });
  sameData(f(2, -5), { num: -2, den: 5, by: 1 });
  sameData(f(-9, -12), { num: 3, den: 4, by: 3 });
  assert.equal(m.isLowest(-3, 7), true);
  assert.equal(m.isLowest(12, 18), false);
  assert.equal(m.isLowest(2, 3), true);
});

test('model: gcd and lcm', () => {
  for (const a of NUMS) for (const b of NUMS) {
    assert.equal(m.gcd(a, b), refGcd(a, b), `gcd(${a}, ${b})`);
    if (a && b) {
      const l = m.lcm(a, b);
      assert.ok(l > 0 && l % Math.abs(a) === 0 && l % Math.abs(b) === 0, `lcm(${a}, ${b}) is a positive common multiple`);
      assert.equal(l * refGcd(a, b), Math.abs(a * b), `lcm(${a}, ${b}) · gcd = |a · b|`);
    }
  }
  assert.equal(m.lcm(3, 4), 12);
  assert.equal(m.lcm(8, 3), 24);
  assert.equal(m.lcm(-4, 6), 12);
  assert.equal(m.lcm(0, 5), 0);
});

test('model: reduceStep divides by the GCD and keeps the signs as they are', () => {
  sameData([...m.reduceStep(4, -6)], [2, -3, 2]);
  sameData([...m.reduceStep(12, 18)], [2, 3, 6]);
  sameData([...m.reduceStep(2, 3)], [2, 3, 1]);
  sameData([...m.reduceStep(-9, -12)], [-3, -4, 3]);
  for (const [a, b] of ALL) {
    const [x, y, g] = m.reduceStep(a, b);
    assert.equal(g, refGcd(a, b) || 1);
    assert.equal(x * g, a); assert.equal(y * g, b);
    assert.equal(val(x, y), val(a, b));
  }
});

test('model: toCommon uses the positive LCM of the denominators and the multiplying factors', () => {
  const t = plain(m.toCommon([[2, 3], [3, 4]]));
  assert.equal(t.den, 12);
  sameData(t.factors, [4, 3]);
  sameData(t.fracs, [[8, 12], [9, 12]]);
  const u = plain(m.toCommon([[5, 6], [3, -8]]));
  assert.equal(u.den, 24);
  sameData(u.factors, [4, 3]);
  sameData(u.fracs, [[20, 24], [-9, 24]]);
  sameData(plain(m.toCommon([[3, 8], [1, 3]])), { den: 24, factors: [3, 8], fracs: [[9, 24], [8, 24]] });
  sameData(plain(m.toCommon([[2, 3], [2, 5]])), { den: 15, factors: [5, 3], fracs: [[10, 15], [6, 15]] });
  for (const [a, b] of ALL) for (const [c, d] of [[1, 2], [-3, 4], [5, -6], [7, 12], [-1, -9]]) {
    const r = m.toCommon([[a, b], [c, d]]);
    const l = Math.abs(b * d) / refGcd(b, d);
    assert.equal(r.den, l, `common denominator of ${b} and ${d}`);
    assert.equal(val(r.fracs[0][0], r.den), val(a, b), `${a}/${b} keeps its value`);
    assert.equal(val(r.fracs[1][0], r.den), val(c, d), `${c}/${d} keeps its value`);
    assert.equal(r.fracs[0][1], r.den); assert.equal(r.fracs[1][1], r.den);
    assert.equal(Math.sign(r.fracs[0][0] - r.fracs[1][0]), refCmp(a, b, c, d), 'the tops order the fractions');
  }
});

test('model: toMixed and fromMixed are inverses for positive improper fractions', () => {
  sameData(plain(m.toMixed(7, 3)), { whole: 2, num: 1, den: 3 });
  sameData(plain(m.toMixed(11, 4)), { whole: 2, num: 3, den: 4 });
  assert.equal(m.toMixed(-7, 3), null);
  assert.equal(m.toMixed(0, 5), null);
  assert.equal(m.toMixed(7, -3), null);                              // 7/−3 is negative
  sameData(plain(m.toMixed(-7, -3)), { whole: 2, num: 1, den: 3 });
  sameData([...m.fromMixed(3, 2, 5)], [17, 5]);
  sameData([...m.fromMixed(2, 1, 3)], [7, 3]);
  for (const [a, b] of ALL) {
    const r = m.toMixed(a, b);
    if (a / b <= 0) { assert.equal(r, null, `${a}/${b} is not positive`); continue; }
    const p = b < 0 ? [-a, -b] : [a, b];
    sameData(plain(r), { whole: Math.floor(p[0] / p[1]), num: p[0] % p[1], den: p[1] }, `${a}/${b}`);
    assert.ok(r.num >= 0 && r.num < r.den, `${a}/${b}: fraction part below 1`);
    const back = m.fromMixed(r.whole, r.num, r.den);
    assert.ok(m.equal(back[0], back[1], a, b), `${a}/${b} -> mixed -> fraction`);
    sameData([...back], p, `${a}/${b} comes back as the same top and positive bottom`);
    if (a / b > 1) assert.ok(r.whole >= 1, `${a}/${b} is improper`);
  }
  for (let w = 0; w <= 5; w++) for (let d = 2; d <= 12; d++) for (let n = 1; n < d; n++) {
    const [a, b] = m.fromMixed(w, n, d);
    assert.equal(a, w * d + n); assert.equal(b, d);
    sameData(plain(m.toMixed(a, b)), { whole: w, num: n, den: d }, `${w} ${n}/${d}`);
  }
  assert.equal(m.mixedText({ whole: 2, num: 1, den: 3 }), '2 1/3');
  assert.equal(m.mixedText({ whole: 3, num: 0, den: 4 }), '3');
  assert.equal(m.mixedText({ whole: 0, num: 3, den: 4 }), '3/4');
});

test('model: text helpers use the minus sign U+2212', () => {
  assert.equal(m.MINUS, MINUS);
  assert.equal(m.num(-3), MINUS + '3');
  assert.equal(m.num(5), '5');
  assert.equal(m.num(0), '0');
  assert.equal(m.par(-3), '(' + MINUS + '3)');
  assert.equal(m.par(4), '4');
  assert.equal(m.fmt(2, -5), '2/' + MINUS + '5');
  assert.equal(m.fmt(-2, 5), MINUS + '2/5');
  assert.equal(m.fmt(-2, -3), MINUS + '2/' + MINUS + '3');
  sameData([...m.positive(2, -5)], [-2, 5]);
  sameData([...m.positive(2, 5)], [2, 5]);
  sameData([...m.positive(-3, -4)], [3, 4]);
  assert.equal(m.value(3, -4), -0.75);
  const x = m.cross(-2, 5, 4, -10);
  assert.equal(x.ad, 20); assert.equal(x.bc, 20); assert.equal(x.equal, true);
  assert.equal(x.adText, '(' + MINUS + '2) · (' + MINUS + '10) = 20');
  assert.equal(x.bcText, '5 · 4 = 20');
  const y = m.cross(2, 3, 3, 4);
  sameData([y.ad, y.bc, y.equal, y.adText, y.bcText], [8, 9, false, '2 · 4 = 8', '3 · 3 = 9']);
  const z = m.cross(-3, 4, -2, 3);
  sameData([z.ad, z.bc], [-9, -8]);
  assert.equal(z.adText, '(' + MINUS + '3) · 3 = ' + MINUS + '9');
  assert.equal(z.bcText, '4 · (' + MINUS + '2) = ' + MINUS + '8');
});

test('model: fits allows |b| up to 12 and |a/b| up to 2, never b = 0', () => {
  assert.equal(m.MAX_DEN, 12);
  assert.equal(m.MAX_VALUE, 2);
  for (let a = -30; a <= 30; a++) for (let b = -14; b <= 14; b++) {
    const expected = b !== 0 && Math.abs(b) <= 12 && Math.abs(a / b) <= 2;
    assert.equal(m.fits(a, b), expected, `${a}/${b}`);
  }
});

test('model: cells cut the unit into |b| equal cells and shade exactly |a| of them (a/b of the unit)', () => {
  assert.equal(m.cells(5, 3).length, 6);
  assert.equal(m.cells(5, 3).filter((c) => c.on).length, 5);
  const neg = m.cells(-2, 5);
  assert.equal(neg.length, 5);
  assert.equal(neg.filter((c) => c.on).length, 2);
  assert.ok(neg.every((c) => c.from >= -0.4 - 1e-9 - 0.6 && c.to <= 1e-9), 'cells lie in [−1, 0]');
  sameData(neg.filter((c) => c.on).map((c) => [+c.from.toFixed(6), +c.to.toFixed(6)]).sort((p, q) => p[0] - q[0]), [[-0.4, -0.2], [-0.2, 0]]);
  for (const [a, b] of ALL) {
    if (!m.fits(a, b)) continue;
    const cs = m.cells(a, b);
    const d = Math.abs(b), n = b < 0 ? -a : a;
    const units = Math.min(2, Math.max(1, Math.ceil(Math.abs(n) / d)));
    assert.equal(cs.length, units * d, `${a}/${b}: cell count`);
    const on = cs.filter((c) => c.on);
    assert.equal(on.length, Math.abs(a), `${a}/${b}: shaded cells`);
    cs.forEach((c) => assert.ok(Math.abs(c.to - c.from - 1 / d) < 1e-9, `${a}/${b}: cell width 1/${d}`));
    const span = on.reduce((s, c) => s + (c.to - c.from), 0);
    assert.ok(Math.abs(span - Math.abs(a / b)) < 1e-9, `${a}/${b}: shaded length = |a/b|`);
    const reach = n < 0 ? Math.min(...on.map((c) => c.from), 0) : Math.max(...on.map((c) => c.to), 0);
    assert.ok(Math.abs(reach - n / d) < 1e-9, `${a}/${b}: the shading ends at a/b`);
    cs.slice(1).forEach((c, i) => assert.ok(Math.abs(c.from - cs[i].from) > 0, 'cells are distinct'));
    assert.equal(cs.filter((c) => c.unitEdge).length, units, `${a}/${b}: one unit edge per unit`);
  }
});

test('model: lab actions keep what they promise and stay inside the lab', () => {
  sameData([...m.act.negate(2, 3)], [-2, -3]);
  sameData([...m.act.reduce(4, 6)], [2, 3]);
  assert.equal(m.act.reduce(2, 3), null);
  assert.equal(m.act.times2(7, 12), null);
  sameData([...m.act.times2(2, 3)], [4, 6]);
  sameData([...m.act.reduce(4, -6)], [2, -3]);
  sameData([...m.act.denUp(2, -1)], [2, 1]);                 // the denominator jumps over 0
  sameData([...m.act.denDown(2, 1)], [2, -1]);
  sameData([...m.act.numUp(2, 3)], [3, 3]);
  sameData([...m.act.numDown(2, 3)], [1, 3]);
  assert.equal(m.act.numUp(6, 3), null);                              // 7/3 > 2
  for (const [a, b] of ALL) {
    if (!m.fits(a, b)) continue;
    const label = `${a}/${b}`;
    const neg = m.act.negate(a, b);
    assert.equal(val(neg[0], neg[1]), val(a, b), `negate keeps ${label}`);
    assert.ok(!Object.is(neg[0], -0), 'no negative zero');
    const t2 = m.act.times2(a, b);
    assert.equal(t2 !== null, m.fits(2 * a, 2 * b), `times2 of ${label}`);
    if (t2) assert.equal(val(t2[0], t2[1]), val(a, b));
    const r = m.act.reduce(a, b);
    assert.equal(r !== null, refGcd(a, b) > 1, `reduce of ${label}`);
    if (r) { assert.equal(val(r[0], r[1]), val(a, b)); assert.equal(refGcd(r[0], r[1]), 1); }
    ['numUp', 'numDown', 'denUp', 'denDown'].forEach((k) => {
      const nf = m.act[k](a, b);
      if (nf) { assert.ok(m.fits(nf[0], nf[1]), `${k} of ${label} fits`); assert.notEqual(nf[1], 0, 'denominator never 0'); }
    });
  }
});

/* ============================================================ the pictures */
/** every svg in the lesson with the path where it sits */
function allSvgs() {
  const out = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push({ path: p, svg: o.svg, alt: o.alt });
    for (const k of Object.keys(o)) walk(o[k], p ? p + '.' + k : k);
  })(lesson, '');
  return out;
}
const SVGS = allSvgs();
const attr = (s, n) => { const mm = s.match(new RegExp(' ' + n + '="([^"]*)"')); return mm ? mm[1] : null; };
/** the fraction bars of one svg: cells (x, width, on) and the outline rectangle */
function bars(svg) {
  const out = [];
  svg.replace(/<g class="fbar" data-a="(-?\d+)" data-b="(\d+)">([\s\S]*?)<\/g>/g, (_, a, b, inner) => {
    const rects = inner.match(/<rect [^>]*\/>/g) || [];
    const cells = rects.filter((r) => /class="cell/.test(r)).map((r) => ({ x: +attr(r, 'x'), w: +attr(r, 'width'), on: /class="cell on"/.test(r), y: +attr(r, 'y') }));
    const outline = rects.filter((r) => !/class="/.test(r)).map((r) => ({ x: +attr(r, 'x'), w: +attr(r, 'width'), y: +attr(r, 'y') }));
    out.push({ a: +a, b: +b, cells, outline });
  });
  return out;
}
/** text and bars of a figure in drawing order */
function sequence(svg) {
  const seq = [];
  const re = /<g class="fbar" data-a="(\d+)" data-b="(\d+)">|<text[^>]*>([^<]*)<\/text>/g;
  let mm;
  while ((mm = re.exec(svg))) seq.push(mm[1] !== undefined ? { bar: [+mm[1], +mm[2]] } : { text: mm[3] });
  return seq;
}
const NUMERIC = /^\d+$/;
/** [numerator label, denominator label] written right before each bar (only when both are plain numbers) */
function labelsBeforeBars(svg) {
  const seq = sequence(svg), out = [];
  seq.forEach((e, i) => {
    if (!e.bar) return;
    const d = seq[i - 1], n = seq[i - 2];
    out.push(d && n && d.text !== undefined && n.text !== undefined && NUMERIC.test(d.text) && NUMERIC.test(n.text) ? [+n.text, +d.text] : null);
  });
  return out;
}
const barsAt = (path) => bars(SVGS.find((s) => s.path === path).svg).map((b) => [b.a, b.b]);

test('figures: there are 19 fraction bars in the lesson body (plus 6 repeated in the key points), in the places the lesson says', () => {
  const total = SVGS.reduce((s, f) => s + bars(f.svg).length, 0);
  const inKeyPoints = SVGS.filter((f) => f.path.startsWith('steps.summary.keyPoints')).reduce((s, f) => s + bars(f.svg).length, 0);
  assert.equal(inKeyPoints, 6);
  assert.equal(total - inKeyPoints, 19);
  sameData(barsAt('steps.hook.figure'), [[0, 3], [0, 6]]);                       // cut but not yet shaded: the question is who gets more
  sameData(barsAt('steps.why.blocks.0.items.0'), [[2, 5], [4, 10]]);
  sameData(barsAt('steps.why.blocks.0.items.1'), [[2, 5], [4, 10]]);
  sameData(barsAt('steps.why.blocks.1.question.figure'), [[3, 4]]);
  sameData(barsAt('steps.why.blocks.3'), [[1, 2], [2, 3]]);
  sameData(barsAt('steps.why.blocks.6.items.0'), [[12, 18], [2, 3]]);
  sameData(barsAt('steps.why.blocks.8.items.1'), [[5, 20], [8, 20]]);
  sameData(barsAt('steps.why.blocks.8.items.2'), [[2, 3], [2, 5]]);
  sameData(barsAt('steps.summary.figure'), [[2, 5], [4, 10], [5, 20], [8, 20]]);
});

test('figures: every fbar has data-b cells, data-a shaded, the first data-a ones; shading is a/b of the bar', () => {
  let seen = 0;
  for (const f of SVGS) {
    for (const b of bars(f.svg)) {
      seen++;
      const label = `${f.path} bar ${b.a}/${b.b}`;
      assert.equal(b.cells.length, b.b, label + ': cell count');
      assert.equal(b.cells.filter((c) => c.on).length, b.a, label + ': shaded cells');
      b.cells.forEach((c, i) => assert.equal(c.on, i < b.a, `${label}: cell ${i} shading (the first ${b.a} are shaded)`));
      assert.equal(b.outline.length, 1, label + ': one outline');
      const W = b.outline[0].w;
      b.cells.forEach((c, i) => {
        assert.ok(Math.abs(c.w - W / b.b) < 0.011, `${label}: cell ${i} width ${c.w} of ${W}/${b.b}`);
        assert.ok(Math.abs(c.x - (b.outline[0].x + i * W / b.b)) < 0.011, `${label}: cell ${i} starts in place`);
        assert.equal(c.y, b.outline[0].y, label + ': cells in one row');
      });
      const shaded = b.cells.filter((c) => c.on).reduce((s, c) => s + c.w, 0);
      assert.ok(Math.abs(shaded - W * b.a / b.b) < 0.12, `${label}: shaded length ${shaded} is ${b.a}/${b.b} of ${W}`);
      const total = b.cells.reduce((s, c) => s + c.w, 0);
      assert.ok(Math.abs(total - W) < 0.12, `${label}: the cells add up to the bar`);
    }
  }
  assert.equal(seen, 25);
});

test('figures: bars drawn in one figure have equal total length (and the same left end)', () => {
  const lengths = new Set();
  for (const f of SVGS) {
    const bs = bars(f.svg);
    if (bs.length < 2) continue;
    bs.forEach((b, i) => {
      assert.equal(b.outline[0].w, bs[0].outline[0].w, `${f.path}: ${b.a}/${b.b} is as long as ${bs[0].a}/${bs[0].b}`);
      const mate = bs[i - (i % 2)];                                // the summary map holds two pairs, each pair shares its left end
      assert.equal(b.outline[0].x, mate.outline[0].x, `${f.path}: ${b.a}/${b.b} starts where ${mate.a}/${mate.b} starts`);
      lengths.add(b.outline[0].w);
    });
  }
  sameData([...lengths].sort((x, y) => x - y), [150, 200, 260, 270]);
});

test('figures: the fraction written beside each bar is the bar (denominator always, numerator once shaded)', () => {
  const figs = ['steps.hook.figure', 'steps.why.blocks.0.items.0', 'steps.why.blocks.3', 'steps.why.blocks.6.items.0',
    'steps.why.blocks.8.items.2', 'steps.summary.keyPoints.2'];
  for (const p of figs) {
    const labels = labelsBeforeBars(SVGS.find((s) => s.path === p).svg);
    barsAt(p).forEach(([a, b], i) => {
      assert.ok(labels[i], `${p}: bar ${i} has a written fraction`);
      assert.equal(labels[i][1], b, `${p}: bar ${i} written denominator`);
      if (p !== 'steps.hook.figure') assert.equal(labels[i][0], a, `${p}: bar ${i} written numerator`);
    });
  }
  // the hook shows the bars cut and labelled 2/3 and 4/6, shading left out on purpose
  sameData(labelsBeforeBars(SVGS.find((s) => s.path === 'steps.hook.figure').svg), [[2, 3], [4, 6]]);
  // the 5/20, 8/20 picture writes 1/4 = 5/20 and 2/5 = 8/20
  for (const p of ['steps.why.blocks.8.items.1', 'steps.summary.keyPoints.4']) {
    const t = sequence(SVGS.find((s) => s.path === p).svg).filter((e) => e.text !== undefined).map((e) => e.text).slice(0, 10);
    sameData(t, ['1', '4', '=', '5', '20', '2', '5', '=', '8', '20'], p);
  }
});

test('figures: bar ends line up: equal fractions stop at the same place, 1/2 and 2/3 do not', () => {
  const end = (f, i) => { const b = bars(SVGS.find((s) => s.path === f).svg)[i]; return b.cells.filter((c) => c.on).reduce((s, c) => s + c.w, 0) / b.outline[0].w; };
  assert.ok(Math.abs(end('steps.why.blocks.0.items.0', 0) - end('steps.why.blocks.0.items.0', 1)) < 1e-3, '2/5 and 4/10');
  assert.ok(Math.abs(end('steps.why.blocks.6.items.0', 0) - end('steps.why.blocks.6.items.0', 1)) < 1e-3, '12/18 and 2/3');
  assert.ok(Math.abs(end('steps.why.blocks.3', 1) - end('steps.why.blocks.3', 0) - 1 / 6) < 1e-3, '2/3 is 1/6 longer than 1/2');
  assert.ok(end('steps.why.blocks.8.items.1', 0) < end('steps.why.blocks.8.items.1', 1), '5/20 < 8/20');
  assert.ok(Math.abs(end('steps.why.blocks.8.items.1', 1) - end('steps.why.blocks.8.items.1', 0) - 3 / 20) < 1e-3, 'differ by three twentieths');
  assert.ok(end('steps.why.blocks.8.items.2', 1) < end('steps.why.blocks.8.items.2', 0), '2/5 < 2/3');
});

test('figures: the dashed marker lines sit at the end of the shading', () => {
  const marker = (svg, colour) => { const l = svg.match(new RegExp('<line x1="([\\d.]+)" y1="\\d+" x2="\\1"[^>]*stroke="' + colour + '"[^>]*stroke-dasharray')); return l ? +l[1] : null; };
  // 2/5 vs 4/10: one green line where both stop (x = 100 + 270 · 2/5 = 208)
  assert.equal(marker(SVGS.find((s) => s.path === 'steps.why.blocks.0.items.0').svg, '#15803d'), 208);
  // 12/18 and 2/3: 110 + 270 · 2/3 = 290
  assert.equal(marker(SVGS.find((s) => s.path === 'steps.why.blocks.6.items.0').svg, '#15803d'), 290);
  // 1/2 (blue) at 100 + 135 = 235 and 2/3 (orange) at 280
  const plus = SVGS.find((s) => s.path === 'steps.why.blocks.3').svg;
  assert.equal(marker(plus, '#1d4ed8'), 235);
  assert.equal(marker(plus, '#c2410c'), 280);
  // 2/3 at 280 and 2/5 at 100 + 108 = 208
  const same = SVGS.find((s) => s.path === 'steps.why.blocks.8.items.2').svg;
  assert.equal(marker(same, '#1d4ed8'), 280);
  assert.equal(marker(same, '#c2410c'), 208);
  // 5/20: 130 + 260 · 5/20 = 195 ; 8/20: 130 + 104 = 234
  const common = SVGS.find((s) => s.path === 'steps.why.blocks.8.items.1').svg;
  assert.equal(marker(common, '#1d4ed8'), 195);
  assert.equal(marker(common, '#c2410c'), 234);
});

/** round shapes: group slices by their centre */
function pies(svg) {
  const groups = new Map();
  (svg.match(/<path class="slice[^"]*" d="M[^"]*"/g) || []).forEach((p) => {
    const centre = p.match(/ d="M([-\d.]+,[-\d.]+) /)[1];
    const g = groups.get(centre) || { n: 0, on: 0 };
    g.n++; if (/class="slice on"/.test(p)) g.on++;
    groups.set(centre, g);
  });
  return [...groups.values()];
}

test('figures: circles are cut into equal slices and shaded as the words say', () => {
  const at = (p) => pies(SVGS.find((s) => s.path === p).svg);
  // 7/3 = 2 + 1/3: three circles of 3 slices; two fully shaded, one with a single slice
  sameData(at('steps.why.blocks.11.items.0'), [{ n: 3, on: 3 }, { n: 3, on: 3 }, { n: 3, on: 1 }]);
  sameData(at('steps.summary.keyPoints.5'), [{ n: 3, on: 3 }, { n: 3, on: 3 }, { n: 3, on: 1 }]);
  sameData(at('steps.review.cards.6.figure'), [{ n: 3, on: 3 }, { n: 3, on: 3 }, { n: 3, on: 1 }]);
  sameData(at('steps.summary.figure'), [{ n: 3, on: 3 }, { n: 3, on: 3 }, { n: 3, on: 1 }]);
  const tot = at('steps.why.blocks.11.items.0').reduce((s, g) => s + g.on, 0);
  assert.equal(tot, 7);                                                                   // 7 thirds
  // pizzas: An's pizza cut in 8 with 3 left, Binh's cut in 3 with 1 left (3/8 and 1/3)
  sameData(at('steps.apply.figure'), [{ n: 8, on: 3 }, { n: 3, on: 1 }]);
  // every slice of a circle spans the same angle
  for (const p of ['steps.apply.figure', 'steps.why.blocks.11.items.0']) {
    const svg = SVGS.find((s) => s.path === p).svg;
    const arcs = [...svg.matchAll(/<path class="slice[^"]*" d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) A([\d.]+),[\d.]+ 0 0 1 ([-\d.]+),([-\d.]+) Z"/g)];
    const byCentre = new Map();
    arcs.forEach((a) => {
      const [cx, cy, x1, y1, r, x2, y2] = [a[1], a[2], a[3], a[4], a[5], a[6], a[7]].map(Number);
      const ang = (Math.atan2(y2 - cy, x2 - cx) - Math.atan2(y1 - cy, x1 - cx) + 2 * Math.PI) % (2 * Math.PI);
      assert.ok(Math.abs(Math.hypot(x1 - cx, y1 - cy) - r) < 0.02 && Math.abs(Math.hypot(x2 - cx, y2 - cy) - r) < 0.02, 'slice edges are on the circle');
      const key = cx + ',' + cy;
      byCentre.set(key, (byCentre.get(key) || []).concat(ang));
    });
    byCentre.forEach((angles) => {
      angles.forEach((g) => assert.ok(Math.abs(g - 2 * Math.PI / angles.length) < 0.01 || angles.length === 2, `${p}: equal slices`));
    });
  }
});

test('figures: number-line points sit on tick marks at the right value', () => {
  /* nline(x0 = 40, x1 = 360, y, v0, v1, sub): X(v) = 40 + (v − v0) · 320 / (v1 − v0) */
  const dots = (svg) => [...svg.matchAll(/<circle cx="([-\d.]+)" cy="(\d+)" r="7"/g)].map((d) => ({ x: +d[1], y: +d[2] }));
  const ticks = (svg, y) => [...svg.matchAll(/<line x1="([-\d.]+)" y1="([-\d.]+)" x2="\1" y2="([-\d.]+)"/g)].filter((l) => +l[2] < y && +l[3] > y).map((l) => +l[1]);
  const cases = [
    ['steps.why.blocks.4.items.0', -1, 1, 5, [-2 / 5], 11],
    ['steps.why.blocks.8.items.0', -1, 1, 7, [-4 / 7, -1 / 7, 3 / 7], 15]
  ];
  for (const [p, v0, v1, sub, values, tickCount] of cases) {
    const svg = SVGS.find((s) => s.path === p).svg;
    const d = dots(svg);
    assert.equal(d.length, values.length, p + ': dots');
    const ts = ticks(svg, d[0].y);
    assert.equal(ts.length, tickCount, p + ': tick marks');
    assert.equal(Math.round((v1 - v0) * sub) + 1, tickCount, p + ': ticks are 1/' + sub + ' apart');
    values.forEach((v, i) => {
      const x = 40 + (v - v0) * 320 / (v1 - v0);
      assert.ok(Math.abs(d[i].x - x) < 0.01, `${p}: dot ${i} at x = ${x}, found ${d[i].x}`);
      assert.ok(ts.some((t) => Math.abs(t - x) < 0.01), `${p}: dot ${i} on a tick`);
    });
  }
  // c-compare: 13 marks one twelfth of the unit apart, from −1 (x = 40) to 0 (x = 352); no point is placed and neither fraction is written, so the picture does not answer
  const empty = SVGS.find((s) => s.path === 'steps.why.blocks.9.question.figure');
  assert.equal(dots(empty.svg).length, 0);
  assert.doesNotMatch(empty.svg, /<circle|3\/4|2\/3/);
  const marks = ticks(empty.svg, 66);
  sameData(marks, Array.from({ length: 13 }, (_, i) => 40 + i * 26));
  assert.equal(marks.indexOf(40 + 312 * (1 - 3 / 4)), 3, '−3/4 has its own mark');
  assert.equal(marks.indexOf(40 + 312 * (1 - 2 / 3)), 4, '−2/3 is the next mark to the right');
  assert.equal(empty.alt.vi, 'Trục số từ −1 đến 0 chia 12 vạch nhỏ, chưa đặt điểm nào.');
  assert.equal(empty.alt.en, 'A number line from −1 to 0 in 12 small steps, with no points marked.');
  const s7 = dots(SVGS.find((s) => s.path === 'steps.why.blocks.8.items.0').svg);
  assert.ok(s7[0].x < s7[1].x && s7[1].x < s7[2].x);
});

test('figures: every figure has a bilingual alt text and every SVG label has a Vietnamese and an English line', () => {
  assert.ok(SVGS.length >= 28);
  for (const f of SVGS) {
    assert.ok(f.alt && f.alt.vi && f.alt.en, f.path + ' has alt vi and en');
    const vi = (f.svg.match(/<text class="vi"/g) || []).length, en = (f.svg.match(/<text class="en"/g) || []).length;
    assert.equal(vi, en, `${f.path}: ${vi} Vietnamese labels, ${en} English labels`);
    assert.doesNotMatch(f.svg, /undefined|NaN/, f.path);
  }
});

/* ============================================================ answers */
test('every question has bilingual feedback, exactly one correct option, and no distractor repeats the correct answer', () => {
  const qs = [...blocks.filter((b) => b.type === 'check').map((b) => b.question), ...steps.practice.questions, ...steps.apply.questions];
  sameData(qs.map((q) => q.id), ['c-equal', 'c-compare', 'c-mixed', 'p-equal', 'p-error', 'p-whatif', 'p-order', 'p-simplify', 'p-sign', 'p-mixed', 'a-pizza', 'a-time', 'a-share']);
  for (const q of qs) {
    if (q.type !== 'mcq') continue;
    assert.equal(q.options.length, 3, q.id + ': three options');
    const c = correct(q);
    q.options.forEach((o, i) => {
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, `${q.id} option ${i} has feedback`);
      if (i !== c) {
        assert.notEqual(o.text.vi, q.options[c].text.vi, `${q.id}: distractor ${i} (vi) differs from the answer`);
        assert.notEqual(o.text.en, q.options[c].text.en, `${q.id}: distractor ${i} (en) differs from the answer`);
        assert.ok(!o.correct, q.id + ' distractor not marked correct');
      }
    });
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3, q.id + ': options are all different');
  }
});

test('hook: 2/3 = 4/6, so the answer is "the same" (index 1) and the other two options are wrong', () => {
  assert.ok(m.equal(2, 3, 4, 6));
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 1);
  assert.match(steps.hook.options[1].text.en, /same/);
  assert.doesNotMatch(steps.hook.options[0].text.en + steps.hook.options[2].text.en, /same/);
  assert.match(steps.hook.reveal.vi, /2\/3 = 4\/6/);
});

test('c-equal: 6/8 equals 3/4 and 4/5, 3/8 do not; the feedback cross products are right', () => {
  const q = checkOf('c-equal');
  const opts = q.options.map((o) => frac(o.text.en));
  sameData(opts, [[6, 8], [4, 5], [3, 8]]);
  sameData(opts.map((f) => eq(f, [3, 4])), [true, false, false]);
  assert.equal(correct(q), 0);
  assert.equal(3 * 8, 4 * 6);                                       // the feedback: 3 · 8 = 4 · 6 = 24
  assert.equal(3 * 5, 15); assert.equal(4 * 4, 16);                 // 4/5: 15 vs 16
  assert.match(q.options[0].feedback.en, /24/);
  assert.match(q.options[1].feedback.en, /15.*16/);
  // 3/8 is half of 3/4 ... "double only the bottom halves it"
  assert.equal(3 / 8, (3 / 4) / 2);
});

test('c-compare: −3/4 < −2/3 (−9/12 < −8/12); only the "<" option is true, the others are not', () => {
  const q = checkOf('c-compare');
  const sym = q.options.map((o) => unminus(o.text.en).match(/^(-?\d+\/\d+) ([<>=]) (-?\d+\/\d+)$/));
  sym.forEach((s) => assert.ok(s));
  const truth = sym.map((s) => { const c = refCmp(...frac(s[1]), ...frac(s[3])); return s[2] === '<' ? c < 0 : s[2] === '>' ? c > 0 : c === 0; });
  sameData(truth, [true, false, false]);
  assert.equal(correct(q), 0);
  assert.equal(-3 * 12 / 4, -9); assert.equal(-2 * 12 / 3, -8);
  sameData(plain(m.toCommon([[-3, 4], [-2, 3]])).fracs, [[-9, 12], [-8, 12]]);
  assert.match(q.options[0].feedback.vi, /−9\/12/); assert.match(q.options[0].feedback.vi, /−8\/12/);
  assert.equal(-3 * 3, -9); assert.equal(4 * -2, -8);               // "(−3) · 3 = −9, 4 · (−2) = −8"
  assert.match(q.options[2].feedback.en, /\(−3\) · 3 = −9/);
});

test('c-mixed: 11/4 = 2 3/4; of the three options only one is a proper mixed number equal to 11/4', () => {
  const q = checkOf('c-mixed');
  sameData(plain(m.toMixed(11, 4)), { whole: 2, num: 3, den: 4 });
  const opts = q.options.map((o) => { const [, w, n, d] = o.text.en.match(/^(\d+) (\d+)\/(\d+)$/); return { w: +w, n: +n, d: +d }; });
  const proper = opts.map((o) => o.n < o.d);
  const equalTo = opts.map((o) => (o.w * o.d + o.n) * 4 === 11 * o.d);
  sameData(equalTo, [true, false, true]);                  // 1 7/4 has the right value but is not a mixed number
  sameData(proper, [true, true, false]);
  sameData(opts.map((o, i) => proper[i] && equalTo[i]), [true, false, false]);
  assert.equal(correct(q), 0);
  assert.equal(2 * 4 + 3, 11);
});

test('p-equal: every item sits in the bucket of its value against 2/3', () => {
  const q = practiceOf('p-equal');
  sameData(q.buckets.map((b) => b.id), ['eq', 'ne']);
  const expected = { '6/9': 'eq', '14/21': 'eq', [MINUS + '2/' + MINUS + '3']: 'eq', '3/4': 'ne', '4/9': 'ne', [MINUS + '2/3']: 'ne' };
  assert.equal(q.items.length, 6);
  q.items.forEach((it) => {
    const f = frac(it.text.en);
    assert.equal(it.text.vi, it.text.en, 'a plain fraction reads the same in both languages');
    assert.equal(it.bucket, eq(f, [2, 3]) ? 'eq' : 'ne', it.text.en + ': bucket by cross products');
    assert.equal(it.bucket, val(f[0], f[1]) === val(2, 3) ? 'eq' : 'ne', it.text.en + ': bucket by value');
    assert.equal(it.bucket, expected[it.text.en], it.text.en + ': expected bucket');
    assert.ok(it.feedback.vi && it.feedback.en);
  });
  assert.equal(q.items.filter((i) => i.bucket === 'eq').length, 3);
  assert.equal(q.items.filter((i) => i.bucket === 'ne').length, 3);
  assert.equal(2 * 4, 8); assert.equal(3 * 3, 9);                   // the 3/4 feedback
  sameData([2 * 7, 3 * 7], [14, 21]);
  assert.equal(q.items[1].feedback.vi, 'Nhân cả tử và mẫu của 2/3 với 7 được 14/21.');
  sameData([2 * 2, 3 * 3], [4, 9]); assert.equal(2 * 9, 18); assert.equal(3 * 4, 12);
  assert.equal(q.items[4].feedback.vi, 'Tử nhân 2 mà mẫu nhân 3. Nhân chéo: 2 · 9 = 18 nhưng 3 · 4 = 12.');
});

test('p-error: 12/24 = 1/2 (GCD 12), not 1/4; the sign of the mistake is the size, not the smaller numbers', () => {
  const q = practiceOf('p-error');
  assert.equal(q.prompt.vi, 'Bình rút gọn 12/24 bằng cách gạch chữ số 2 ở cả tử và mẫu, được 1/4. Điều nào cho thấy ngay kết quả ấy sai?');
  assert.equal(m.gcd(12, 24), 12);
  sameData(plain(m.simplify(12, 24)), { num: 1, den: 2, by: 12 });
  assert.equal(m.equal(12, 24, 1, 4), false);
  assert.equal(1 * 24, 24); assert.equal(4 * 12, 48);
  sameData(['12', '24'].map((x) => x.replace('2', '')), ['1', '4']);  // crossing out the digit 2 gives 1/4
  assert.equal(correct(q), 0);
  assert.ok(2 * 12 === 24 && 2 * 1 !== 4);                          // option 1: 12 is half of 24, 1 is not half of 4
  assert.equal(q.options[0].text.vi, '12 bằng nửa 24, còn 1 không bằng nửa 4');
  assert.equal(q.options[0].text.en, '12 is half of 24, but 1 is not half of 4');
  assert.match(q.options[0].feedback.vi, /Chia cả tử và mẫu cho 12 mới được 1\/2/);
  assert.ok(1 < 12 && 4 < 24);                                       // option 2 is true, but so it is for the right answer 1/2: it shows nothing
  assert.ok(1 < 12 && 2 < 24);
  assert.equal(m.isLowest(1, 4), true);                              // option 3 is false
  q.options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /1\/2/, 'a wrong option does not print 1/2'));
});

test('p-whatif: adding 1 to top and bottom of 5/3 gives 6/4, which is less than 5/3 (18/12 < 20/12)', () => {
  const q = practiceOf('p-whatif');
  sameData([5 + 1, 3 + 1], [6, 4]);
  assert.equal(m.equal(5, 3, 6, 4), false);
  assert.equal(5 * 4, 20); assert.equal(6 * 3, 18);
  assert.equal(correct(q), 0);
  sameData(q.options.map((o) => o.text.vi), ['Bé hơn 5/3', 'Bằng 5/3', 'Lớn hơn 5/3']);
  sameData(q.options.map((o) => o.text.en), ['Less than 5/3', 'Equal to 5/3', 'Greater than 5/3']);
  assert.equal(m.compare(6, 4, 5, 3), -1);
  sameData(plain(m.toCommon([[6, 4], [5, 3]])).fracs, [[18, 12], [20, 12]]);
  assert.match(q.options[0].feedback.vi, /6\/4 = 18\/12 và 5\/3 = 20\/12/);
  assert.ok(5 / 3 - 1 > 6 / 4 - 1 && 6 / 4 > 1, 'both above 1, and 6/4 is nearer to 1');
  sameData([m.mixedText(m.toMixed(5, 3)), m.mixedText(m.toMixed(6, 4))], ['1 2/3', '1 2/4']);
  assert.match(q.explain.vi, /5\/3 = 1 2\/3 và 6\/4 = 1 2\/4/);
  // "pulls towards 1": true for every positive fraction, both below and above 1
  for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (a !== b) assert.ok(Math.abs((a + 1) / (b + 1) - 1) < Math.abs(a / b - 1));
  q.options.slice(1).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /18\/12|bé hơn 5\/3|less than 5\/3/i));
});

test('p-order: the five numbers are listed from smallest to largest, in common denominator 12', () => {
  const q = practiceOf('p-order');
  const fs = q.items.map((i) => frac(i.text.en));
  sameData(fs, [[-5, 6], [-1, 2], [1, 3], [3, 4], [5, 4]]);
  for (let i = 1; i < fs.length; i++) {
    assert.equal(refCmp(...fs[i - 1], ...fs[i]), -1, `${q.items[i - 1].text.en} < ${q.items[i].text.en}`);
    assert.equal(m.compare(...fs[i - 1], ...fs[i]), -1);
  }
  q.items.forEach((i) => assert.equal(i.text.vi, i.text.en));
  const t = plain(m.toCommon(fs));
  assert.equal(t.den, 12);
  sameData(t.fracs.map((f) => f[0]), [-10, -6, 4, 9, 15]);
  assert.equal(q.wrongFeedback.vi, 'Số âm luôn nhỏ hơn số dương. Với các số cùng dấu, con quy đồng về mẫu dương 12 rồi so tử.');
  assert.doesNotMatch(q.wrongFeedback.vi + q.wrongFeedback.en, /\/|−\d/, 'the hint lists none of the five numbers');
  assert.ok(q.explain.en.includes('−10 < −6 < 4 < 9 < 15'));
  assert.ok(q.explain.vi.includes('−10 < −6 < 4 < 9 < 15'));
});

test('p-simplify: 18/24 = 3/4, numerator 3; the common errors 9 and 6 are not yet in lowest terms', () => {
  const q = practiceOf('p-simplify');
  assert.equal(m.simplify(18, 24).num, 3);
  assert.equal(q.answer, 3);
  assert.equal(q.tolerance, 0);
  assert.equal(refGcd(18, 24), 6);
  sameData(q.commonErrors.map((e) => e.value).sort((x, y) => x - y), [6, 9]);
  const step = { 9: [9, 12], 6: [6, 8] };
  q.commonErrors.forEach((e) => {
    assert.notEqual(e.value, q.answer);
    const [a, b] = step[e.value];
    assert.ok(m.equal(18, 24, a, b), `${a}/${b} equals 18/24`);
    assert.equal(m.isLowest(a, b), false, `${a}/${b} can be simplified further`);
    assert.ok(e.feedback.vi && e.feedback.en);
  });
  assert.equal(q.wrongFeedback.vi, 'Con tìm ƯCLN của 18 và 24, rồi chia cả tử và mẫu cho số đó.');
  assert.doesNotMatch(q.wrongFeedback.vi + q.wrongFeedback.en, /(?<!\d)[36](?!\d)/, 'the hint gives neither the GCD nor the answer');
  assert.equal(refGcd(9, 12), 3); assert.equal(refGcd(6, 8), 2);    // the feedback "still share 3 / 2"
});

test('p-sign: 6/−8 = −6/8; −6/−8 = 6/8 and −8/6 are different', () => {
  const q = practiceOf('p-sign');
  const opts = q.options.map((o) => frac(o.text.en));
  sameData(opts, [[6, -8], [-6, -8], [-8, 6]]);
  sameData(opts.map((f) => eq(f, [-6, 8])), [true, false, false]);
  sameData(opts.map((f) => val(f[0], f[1]) === -0.75), [true, false, false]);
  assert.equal(correct(q), 0);
  assert.equal(6 * 8, 48); assert.equal((-8) * (-6), 48);
  assert.ok(-8 / 6 < -1 && -6 / 8 > -1 && -6 / 8 < 0);
  assert.equal(val(-6, -8), 0.75);
});

test('p-mixed: 3 2/5 = 17/5, numerator 17; the common errors 32 and 11 are the typical slips', () => {
  const q = practiceOf('p-mixed');
  sameData([...m.fromMixed(3, 2, 5)], [17, 5]);
  assert.equal(3 * 5 + 2, 17);
  assert.equal(q.answer, 17);
  assert.equal(q.tolerance, 0);
  sameData(q.commonErrors.map((e) => e.value).sort((x, y) => x - y), [11, 32]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, 17));
  assert.equal(3 * 2 + 5, 11);                                       // the whole part times the top, plus 5
  assert.equal(q.commonErrors.find((e) => e.value === 11).feedback.vi, 'Con nhân phần nguyên 3 với tử 2. Mỗi đơn vị có mấy phần năm?');
  assert.equal(q.wrongFeedback.vi, 'Mỗi đơn vị có mấy phần năm? Con đổi 3 đơn vị trước, rồi thêm 2 phần năm.');
  q.commonErrors.map((e) => e.feedback).concat([q.wrongFeedback]).forEach((f) => assert.doesNotMatch(f.vi + f.en, /15|17|3 · 5/));
  assert.equal(Number('3' + '2'), 32);                               // "32/5"
  assert.equal(m.mixedText({ whole: 3, num: 2, den: 5 }), '3 2/5');
  sameData(plain(m.toMixed(17, 5)), { whole: 3, num: 2, den: 5 });
});

test('a-pizza: 3/8 > 1/3 (9/24 > 8/24), so An\'s group (index 0) has more', () => {
  const q = applyOf('a-pizza');
  assert.equal(m.compare(3, 8, 1, 3), 1);
  sameData(plain(m.toCommon([[3, 8], [1, 3]])).fracs, [[9, 24], [8, 24]]);
  assert.equal(correct(q), 0);
  assert.match(q.options[0].text.en, /An/); assert.match(q.options[1].text.en, /Binh/); assert.match(q.options[2].text.en, /same/);
  assert.equal(3 * 3, 9); assert.equal(8 * 1, 8);
  assert.doesNotMatch(q.options[1].feedback.vi + q.options[1].feedback.en, /24/, 'the wrong option leaves the common denominator to the child');
  assert.ok(1 / 3 > 1 / 8);                                          // "a third is bigger than an eighth"
});

test('a-time: 20 minutes = 20/60 = 1/3 hour; 1/5 hour is 12 minutes and 2/6 is equal but not in lowest terms', () => {
  const q = applyOf('a-time');
  sameData(plain(m.simplify(20, 60)), { num: 1, den: 3, by: 20 });
  assert.equal(correct(q), 0);
  const opts = q.options.map((o) => frac(o.text.en.replace(/ hour$/, '')));
  sameData(opts, [[1, 3], [1, 5], [2, 6]]);
  sameData(opts.map((f) => eq(f, [20, 60])), [true, false, true]);
  sameData(opts.map((f) => m.isLowest(f[0], f[1])), [true, true, false]);
  const valid = opts.filter((f) => eq(f, [20, 60]) && m.isLowest(f[0], f[1]));
  assert.equal(valid.length, 1, 'only one option is 20/60 in lowest terms');
  assert.equal(60 / 5, 12);                                          // 1/5 hour = 12 minutes
  assert.equal(20 / 100, 1 / 5);                                     // treating an hour as 100 minutes
});

test('a-share: 9 m of ribbon and 9 balloons for 4 friends: 9/4 = 2 1/4 m can be cut, 9 = 4 · 2 + 1 balloons cannot', () => {
  const q = applyOf('a-share');
  sameData(plain(m.toMixed(9, 4)), { whole: 2, num: 1, den: 4 });
  assert.equal(correct(q), 0);
  const opts = q.options.map((o) => o.text.en.match(/^(.+) m of ribbon, (.+) balloons$/).slice(1));
  sameData(opts, [['2 1/4', '2'], ['2', '2'], ['2 1/4', '2 1/4']]);
  sameData(q.options.map((o) => o.text.vi), ['2 1/4 m dây và 2 quả bóng', '2 m dây và 2 quả bóng', '2 1/4 m dây và 2 1/4 quả bóng']);
  const size = (t) => (/\//.test(t) ? frac(t) : [Number(t), 1]);
  const all = opts.map(([r]) => eq(size(r), [9, 4])), whole = opts.map(([, b]) => size(b)[1] === 1 && 4 * size(b)[0] <= 9 && 4 * (size(b)[0] + 1) > 9);
  sameData(all, [true, false, true]); sameData(whole, [true, true, false]);
  sameData(all.map((x, i) => x && whole[i]), [true, false, false]);
  assert.equal(4 * 2 + 1, 9); assert.ok(eq([4 * 1, 4], [1, 1]));     // 1 m left = four pieces of 1/4 m
  assert.match(q.prompt.vi, /9 m dây ruy băng và 9 quả bóng bay.*Dây thì cắt được, bóng thì không/);
  assert.doesNotMatch(q.prompt.vi + q.prompt.en, /hỗn số|mixed/, 'the prompt does not say which form to use');
});

test('review cards: the worked numbers are right', () => {
  const card = (id) => steps.review.cards.find((c) => c.id === id);
  sameData(steps.review.cards.map((c) => c.id), ['equal-rule', 'plus-one', 'lowest', 'sign', 'same-top', 'compare-steps', 'mixed', 'from-grade4']);
  assert.ok(m.equal(6, 9, 2, 3)); assert.equal(6 * 3, 18); assert.equal(9 * 2, 18);
  assert.equal(m.equal(1, 2, 2, 3), false); assert.equal(1 * 3, 3); assert.equal(2 * 2, 4);
  assert.equal(m.isLowest(2, 3), true); assert.equal(m.isLowest(-3, 7), true);
  sameData(plain(m.simplify(2, -5)), { num: -2, den: 5, by: 1 });
  assert.equal(m.compare(2, 5, 2, 3), -1);
  sameData(plain(m.toCommon([[3, 8], [1, 3]])), { den: 24, factors: [3, 8], fracs: [[9, 24], [8, 24]] });
  assert.equal(m.compare(3, 8, 1, 3), 1);
  sameData(plain(m.toMixed(7, 3)), { whole: 2, num: 1, den: 3 });
  assert.match(card('equal-rule').back.en, /6 · 3 = 18 and 9 · 2 = 18/);
  assert.match(card('compare-steps').back.en, /9\/24 and 8\/24/);
  assert.equal(card('equal-rule').figure.alt.vi, 'Nhân chéo 2/5 và 4/10: 2 · 10 = 5 · 4 = 20.');   // the picture shows these two fractions
  assert.match(card('equal-rule').figure.svg, />2\/5 = 4\/10</);
  assert.equal((-3) / 4, -0.75);
});

test('the why-chains: worked equations are true', () => {
  const t = (b, i) => chains[b].items[i].text.en;
  assert.equal(chains.length, 5);
  sameData(chains.map((c) => c.items.length), [3, 3, 2, 3, 2]);
  assert.equal(2 * 10, 5 * 4);
  assert.ok(t(0, 2).includes('2 · 10 = 5 · 4 = 20'));
  sameData([...m.act.negate(2, -5)], [-2, 5]);
  assert.ok(t(1, 1).includes('2/−5 = −2/5'));
  assert.ok(m.equal(-2, 5, 4, -10)); assert.equal(-2 * -10, 20); assert.equal(5 * 4, 20);
  assert.ok(t(1, 2).includes('(−2) · (−10) = 5 · 4 = 20'));
  sameData(plain(m.simplify(12, 18)), { num: 2, den: 3, by: 6 });
  assert.ok(t(2, 0).includes('12/18 = 2/3'));
  sameData(plain(m.toCommon([[1, 4], [2, 5]])).fracs, [[5, 20], [8, 20]]);
  assert.equal(m.lcm(4, 5), 20);
  assert.ok(t(3, 1).includes('20 = LCM(4, 5). 1/4 = 5/20, 2/5 = 8/20'));
  sameData(plain(m.toCommon([[2, 3], [2, 5]])).fracs, [[10, 15], [6, 15]]);
  assert.ok(t(3, 2).includes('2/5 = 6/15 < 10/15 = 2/3'));
  assert.ok(-4 < -1 && -1 < 3);
  assert.ok(t(3, 0).includes('−4/7 < −1/7 < 3/7'));
  sameData([...m.fromMixed(2, 1, 3)], [7, 3]);
  assert.ok(t(4, 1).includes('2 1/3 = (2 · 3 + 1)/3'));
  // the myths
  assert.equal(m.equal(1, 2, 1 + 1, 2 + 1), false);
  assert.equal(m.compare(2, 3, 1, 2), 1);                            // "2/3 is greater than 1/2"
  assert.equal(m.equal(-2, 5, 2, -5), true);
  assert.equal((-2) * (-5), 10); assert.equal(5 * 2, 10);
  assert.equal(m.compare(2, 3, 2, 5), 1);                            // 2/5 < 2/3
  const simplify = blocks[7].text;                                   // smaller numbers, same value; the digit mistake is left to p-error
  assert.ok(simplify.vi.startsWith('**“Rút gọn xong thì phân số bé đi.”** Sai. 12/18 = 2/3: tử và mẫu bé đi, nhưng phần tô trên thanh vẫn dài như cũ.'));
  assert.ok(m.equal(12, 18, 2, 3)); assert.ok(2 < 12 && 3 < 18);
  assert.doesNotMatch(JSON.stringify(blocks), /gạch chữ số|crossing out/);
  assert.ok(chains[0].items[2].text.vi.startsWith('Hai tích 2 · 10 = 5 · 4 = 20 (nhân chéo).'));
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 4);
});

/* ============================================================ wording */
/** every string in the lesson that is shown to a child (links, ids and kinds are not) */
function shownStrings() {
  const out = [];
  (function walk(o, p) {
    if (typeof o === 'string') { out.push([p, o]); return; }
    if (!o || typeof o !== 'object') return;
    for (const k of Object.keys(o)) {
      if (['id', 'kind', 'type', 'widget', 'lesson', 'url', 'lang', 'source', 'bucket'].includes(k) && typeof o[k] === 'string') continue;
      walk(o[k], p ? p + '.' + k : k);
    }
  })(lesson, '');
  return out;
}

test('wording: every Vietnamese string has an English twin and the other way round', () => {
  let pairs = 0;
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) {
      assert.equal(typeof o.vi, 'string', p + ' has vi');
      assert.equal(typeof o.en, 'string', p + ' has en');
      assert.ok(o.vi.trim() !== '' && o.en.trim() !== '', p + ' is not empty');
      assert.doesNotMatch(o.vi + o.en, /undefined|NaN|\[object|TODO/, p);
      pairs++;
      return;
    }
    for (const k of Object.keys(o)) walk(o[k], p ? p + '.' + k : k);
  })(lesson, '');
  assert.ok(pairs > 200, 'checked ' + pairs + ' bilingual strings');
  assert.ok(lesson.summary.vi && lesson.summary.en);
  assert.ok(lesson.terms.length >= 10);
  lesson.terms.forEach((t) => assert.ok(t.vi && t.en, 'term ' + t.vi));
  lesson.videos.forEach((v) => assert.ok(v.title.vi && v.title.en && /^https:\/\//.test(v.url), 'video ' + v.url));
});

test('wording: English strings have no Vietnamese letters, Vietnamese prose has no English-only words', () => {
  const VI = /[àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.en === 'string' && typeof o.vi === 'string') {
      assert.doesNotMatch(o.en, VI, p + ' (en) has a Vietnamese letter');
      if (/[a-z]{4,}/i.test(o.vi.replace(/\b(GCD|LCM)\b/g, ''))) assert.match(o.vi, /[ ]|^\S{0,12}$/);
      return;
    }
    for (const k of Object.keys(o)) walk(o[k], p ? p + '.' + k : k);
  })(lesson, '');
  SVGS.forEach((f) => {
    [...f.svg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].forEach((t) => assert.doesNotMatch(t[1], VI, f.path + ': ' + t[1]));
    [...f.svg.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].forEach((t) => assert.match(t[1], /\S/, f.path));
  });
});

test('wording: negative numbers use the minus sign U+2212, never a hyphen or en dash, in vi and en, text and pictures', () => {
  const all = shownStrings().concat(SVGS.map((f) => [f.path + ' (svg text)', [...f.svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((t) => t[1]).join(' | ')]));
  const hyphenMinus = /(^|[\s(\/=<>:|·])[-–—]\s?\d/;
  let withMinus = 0;
  for (const [p, s] of all) {
    assert.doesNotMatch(s, hyphenMinus, `${p}: hyphen used as a minus sign in "${s.slice(0, 80)}"`);
    assert.doesNotMatch(s, /\d[–—]\d/, `${p}: dash between digits`);
    if (s.includes(MINUS)) withMinus++;
    // a minus sign must stand before a digit or a bracket, never after another number with no operator
    assert.doesNotMatch(s, /\d−\d(?!\/)/, `${p}: minus glued between digits in "${s.slice(0, 80)}"`);
  }
  assert.ok(withMinus >= 40, 'many strings carry a real minus sign: ' + withMinus);
  // both languages of the key negative examples
  assert.match(checkOf('c-compare').prompt.vi, /−3\/4 và −2\/3/);
  assert.match(checkOf('c-compare').prompt.en, /−3\/4 and −2\/3/);
  assert.equal(practiceOf('p-order').items[0].text.vi, '−5/6');
  assert.equal(practiceOf('p-order').items[0].text.en, '−5/6');
  assert.equal(practiceOf('p-sign').options[1].text.vi, '−6/−8');
  assert.equal(practiceOf('p-sign').options[0].text.en, '6/−8');
  assert.match(blocks.filter((b) => b.type === 'callout' && b.kind === 'myth')[1].text.vi, /−2\/5 và 2\/−5/);
  assert.match(blocks.filter((b) => b.type === 'callout' && b.kind === 'myth')[1].text.en, /−2\/5 and 2\/−5/);
});

test('wording: every "x · y = z" product written in the lesson is true (vi and en, with negatives)', () => {
  const term = '\\(?[\\u2212-]?\\d+\\)?(?: · \\(?[\\u2212-]?\\d+\\)?)*';
  const re = new RegExp('(?<![\\d/+\\u2212.,])(' + term + '(?: = ' + term + ')+)(?![\\d/(])', 'g');
  const evalTerm = (t) => t.split(' · ').map((x) => Number(unminus(x).replace(/[()]/g, ''))).reduce((p, q) => p * q, 1);
  let checked = 0, withProduct = 0;
  const texts = shownStrings().concat(SVGS.map((f) => [f.path + ' (svg)', [...f.svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((t) => t[1]).join(' | ')]));
  for (const [p, s] of texts) {
    for (const mm of s.matchAll(re)) {
      const sides = mm[1].split(' = ');
      if (!sides.some((x) => x.includes(' · '))) continue;      // "7 = 7" style: no product to check
      withProduct++;
      const vals = sides.map(evalTerm);
      assert.ok(vals.every((v) => v === vals[0]), `${p}: "${mm[1]}" is not true (${vals.join(', ')})`);
      checked++;
    }
  }
  assert.ok(checked >= 40, 'checked ' + checked + ' written products');
  assert.equal(withProduct, checked);
});

/* ============================================================ the widget runs in a small fake DOM */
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
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function shown(node) { for (let n = node; n; n = n.parent) if (n.hidden) return false; return true; }
function click(node) {
  assert.ok(shown(node), 'the button is on screen');
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

/** Mounts the widget in a fresh fake DOM. */
function mount(edit) {   // edit(source): a negative case breaks the file first
  const { load: loadAgain } = require('./helpers');
  const env = loadAgain({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach((f) => env.run(f));
  const source = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), used = edit ? edit(source) : source;
  if (edit) assert.notEqual(used, source, 'the negative case edits the file');
  vm.runInContext(used, env.ctx, { filename: 'widgets.js' });
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  sameData(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const norm = (s) => s.replace(/ /g, ' ');
  const w = {
    host, done, role, warnings: env.warnings,
    text: (r) => norm(role(r).textContent),
    press: (r) => { const b = role(r); assert.ok(b, 'button ' + r + ' exists'); click(b); },
    /** seg: guess (which is longer), guess-top, guess-both; v: A, B, same, short, long, left, right */
    guess: (v, seg) => { const b = findAll(role(seg || 'guess'), (n) => n.tag === 'button' && n.attrs['data-guess'] === v)[0]; assert.ok(b, 'guess ' + v + ' exists'); click(b); },
    /** the i-th button of a row of guesses, whatever is written on it */
    place: (i, seg) => click(findAll(role(seg || 'guess'), (n) => n.tag === 'button')[i]),
    words: (seg) => findAll(role(seg || 'guess'), (n) => n.tag === 'button').map((b) => b.attrs['data-guess']),
    pressed: (seg) => findAll(role(seg || 'guess'), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((b) => b.attrs['data-guess']),
    open: () => role('check').attrs['aria-disabled'] === 'false',
    check: () => { const b = role('check'); assert.ok(b, 'check button exists'); click(b); },
    /** both predictions for Simplify or × (−1), then the check */
    act: (r, top, both) => { w.press(r); w.guess(top, 'guess-top'); w.guess(both, 'guess-both'); w.check(); },
    ends: () => findAll(host, (n) => /^end-/.test(n.attrs['data-role'] || '')).length,
    enabled: (r) => !role(r).disabled,
    /** drawn bars: for row A or B, the cells as {x, w, on} */
    cells: (row) => findAll(host, (n) => n.tag === 'rect' && n.attrs['data-row'] === row).map((n) => ({ x: +n.attrs.x, w: +n.attrs.width, on: n.attrs['data-role'] === 'cell-on' })),
    end: (row) => +role('end-' + row).attrs.x1
  };
  return w;
}
const ZERO = 228, U = 74;

const one = (s) => s.replace(/\s+/g, ' ');
const PRESETS = [[[2, 5], [4, 10]], [[2, 3], [2, 5]], [[2, 7], [2, 5]], [[-2, 5], [2, -5]], [[7, 5], [4, 3]]];
const RIGHT = 'Dự đoán của con đúng.', AGAIN = 'Con được thử lại trường hợp này.', OTHER = 'Con thử một trường hợp khác rồi hãy quay lại.';
/** the longer shaded part, worked out from the real values */
const refLonger = (A, B) => { const x = Math.abs(val(...A)), y = Math.abs(val(...B)); return x > y ? 'A' : x < y ? 'B' : 'same'; };
const fractionOf = (w, tag) => frac(w.text('val-' + tag).replace(/^[AB] = /, ''));
/** nothing on screen tells the result: no shading, no end marker, no comparison, no products, no common denominator */
function nothingShown(w, label) {
  ['A', 'B'].forEach((t) => assert.equal(w.cells(t).filter((c) => c.on).length, 0, label + ': bar ' + t + ' is not shaded'));
  assert.equal(w.ends(), 0, label + ': no end marker');
  assert.equal(w.text('cmp'), '', label + ': no comparison'); assert.equal(w.text('readout'), '', label + ': no products');
  assert.doesNotMatch(w.text('msg'), /lớn hơn|bé hơn|greater|smaller|tối giản|equal|mẫu chung| = /, label + ': the message keeps the secret');
}

test('widget: mounts with A = 2/5 and B = 1/10, no task done yet, and shows no result in either language', () => {
  const w = mount();
  assert.equal(w.text('val-A'), 'A = 2/5');
  assert.equal(w.text('val-B'), 'B = 1/10');
  sameData(w.done, []);
  assert.equal(w.cells('A').length, 5);
  assert.equal(w.cells('B').length, 10);
  nothingShown(w, 'start');
  assert.match(w.text('msg'), /Con đoán trước\. Phần tô chỉ hiện sau khi kiểm tra\./);
  assert.match(w.text('msg'), /Predict first\. The shading appears only after the check\./);
  // a check without a guess does nothing
  w.check();
  nothingShown(w, 'no guess'); sameData(w.done, []);
  assert.match(w.text('msg'), /Con chọn một dự đoán rồi hãy kiểm tra\./);
  // choosing alone shows nothing either, and the choice may still change
  w.guess('B'); nothingShown(w, 'chosen'); w.guess('A'); sameData(w.pressed(), ['A']); nothingShown(w, 'chosen again');
  w.check();
  assert.equal(w.cells('A').filter((c) => c.on).length, 2);
  assert.equal(w.cells('B').filter((c) => c.on).length, 1);
  assert.equal(one(w.text('cmp')), '2/5 > 1/10');
  const readout = w.text('readout');
  assert.match(readout, /Nhân chéo: 2 · 10 = 20 và 5 · 1 = 5 \(khác nhau\)/);
  assert.match(readout, /Cross products: 2 · 10 = 20 and 5 · 1 = 5 \(different\)/);
  assert.match(readout, /mẫu chung 10: 4\/10 và 1\/10, so hai tử 4 và 1/);
  assert.match(readout, /Common positive denominator 10: 4\/10 and 1\/10, compare the tops 4 and 1/);
  assert.doesNotMatch(readout, /hỗn số/, '2/5 and 1/10 are below 1: no mixed number');
  sameData(w.done, []);
});

test('widget: buttons are disabled exactly when the action is not allowed', () => {
  const w = mount();
  const expected = (f) => ({ numUp: m.fits(f[0] + 1, f[1]), numDown: m.fits(f[0] - 1, f[1]), times2: m.fits(2 * f[0], 2 * f[1]), reduce: refGcd(f[0], f[1]) > 1 });
  const check = (tag, f) => Object.entries(expected(f)).forEach(([k, ok]) => assert.equal(w.enabled(k + '-' + tag), ok, `${tag} = ${f[0]}/${f[1]}: ${k}`));
  check('A', [2, 5]); check('B', [1, 10]);
  assert.equal(w.enabled('reduce-A'), false);
  assert.equal(w.enabled('negate-A'), true);
  // 2/10 -> reduce enabled
  w.press('numUp-B');
  assert.equal(w.text('val-B'), 'B = 2/10');
  check('B', [2, 10]);
  assert.equal(w.enabled('reduce-B'), true);
  w.press('reduce-B');
  assert.equal(w.text('val-B'), 'B = 2/10', 'Simplify asks first');
  w.guess('short', 'guess-top'); w.guess('same', 'guess-both'); w.check();
  assert.equal(w.text('val-B'), 'B = 1/5');
});

test('widget: the four tasks tick through ctx.done when the child does what the task says', () => {
  const w = mount();
  // task "equal": A is 2/5; change B to 4/10 with the buttons
  w.press('numUp-B'); w.press('numUp-B');                          // 3/10
  assert.equal(w.text('val-B'), 'B = 3/10');
  w.press('numUp-B');                                              // 4/10
  assert.equal(w.text('val-B'), 'B = 4/10');
  nothingShown(w, '4/10'); sameData(w.done, []);
  w.guess('same'); w.check();
  sameData(w.done, ['equal']);
  assert.equal(one(w.text('cmp')), '2/5 = 4/10');
  assert.match(w.text('msg'), /^Dự đoán của con đúng\. Hai phần tô dừng ở cùng một chỗ: hai phân số bằng nhau\./);
  assert.match(w.text('msg'), /Your prediction is right\. Both shaded parts stop at the same place: the fractions are equal\./);
  assert.match(w.text('readout'), /Nhân chéo: 2 · 10 = 20 và 5 · 4 = 20 \(bằng nhau\)/);
  assert.match(w.text('readout'), /Cross products: 2 · 10 = 20 and 5 · 4 = 20 \(equal\)/);
  assert.equal(w.end('A'), w.end('B'), 'both shaded parts stop at the same place');
  // task "reduce": 6/10, both predictions
  w.press('numUp-B'); w.press('numUp-B');
  assert.equal(w.text('val-B'), 'B = 6/10');
  w.press('reduce-B');
  assert.match(one(w.text('ask')), /Thanh B: chỉ chia tử cho 2, 6\/10 thành 3\/10\. Phần tô sẽ thế nào\?/);
  assert.match(one(w.text('ask')), /Chia cả tử và mẫu cho 2, 6\/10 thành 3\/5\. Phần tô sẽ thế nào\?/);
  assert.equal(w.ends(), 0);
  w.guess('short', 'guess-top'); w.check();
  assert.match(w.text('msg'), /Con chọn một dự đoán ở mỗi dòng rồi hãy kiểm tra\./); sameData(w.done, ['equal']);
  w.guess('same', 'guess-both'); w.check();
  assert.equal(w.text('val-B'), 'B = 3/5');
  sameData(w.done, ['equal', 'reduce']);
  assert.match(w.text('msg'), /^Dự đoán của con đúng\. Chỉ chia tử: 3\/10, phần tô ngắn lại\. Chia cả tử và mẫu cho ƯCLN là 2: 6\/10 = 3\/5, phần tô như cũ\. Đây là phân số tối giản\./);
  assert.match(w.text('msg'), /Top and bottom divided by the GCD 2: 6\/10 = 3\/5, the shaded part stays the same\. It is in lowest terms\./);
  assert.equal(w.end('was'), w.end('both'), 'dividing both keeps the length');
  assert.ok(Math.abs((w.end('was') - ZERO) - 2 * (w.end('top') - ZERO)) < 0.02, 'dividing only the top by 2 halves it');
  // task "same-num": the pair of the task text
  w.press('preset-1');
  assert.equal(w.text('val-A'), 'A = 2/3'); assert.equal(w.text('val-B'), 'B = 2/5');
  w.guess('A'); w.check();
  sameData(w.done, ['equal', 'reduce', 'same-num']);
  // task "sign": × (−1) on a bar
  w.act('negate-A', 'left', 'same');
  assert.equal(w.text('val-A'), 'A = ' + MINUS + '2/' + MINUS + '3');
  sameData(w.done, ['equal', 'reduce', 'same-num', 'sign']);
  assert.match(w.text('msg'), /Chỉ nhân tử với −1: −2\/3, phần tô đổi sang bên trái 0\. Nhân cả tử và mẫu với −1: 2\/3 = −2\/−3, phần tô như cũ\./);
  assert.equal(w.end('was'), w.end('both'), 'the bar does not move');
  assert.ok(Math.abs(w.end('top') + w.end('was') - 2 * ZERO) < 0.02, 'only the top: the mirror image on the other side of 0');
  steps.explore.tasks.forEach((t) => assert.ok(w.done.includes(t.id), 'task ' + t.id + ' ticked'));
  // the texts name exactly these buttons and numbers
  const T = steps.explore.tasks.map((t) => t.text.vi);
  assert.equal(T[0], 'Thanh A là 2/5. Đổi thanh B (khác 2/5) để hai phần tô sẽ dài bằng nhau. Con đoán phần tô nào dài hơn rồi bấm “Kiểm tra dự đoán”.');
  assert.equal(T[1], 'Đặt một phân số chưa tối giản, ví dụ 6/10, rồi bấm “Rút gọn”. Con đoán phần tô khi chỉ chia tử và khi chia cả tử lẫn mẫu, rồi kiểm tra.');
  assert.equal(T[2], 'Đặt hai phân số dương cùng tử, khác mẫu, ví dụ A = 2/3 và B = 2/5. Con đoán phần tô nào dài hơn rồi kiểm tra.');
  assert.equal(T[3], 'Bấm “× (−1)” ở một thanh. Con đoán phần tô khi chỉ nhân tử và khi nhân cả tử lẫn mẫu với −1, rồi kiểm tra.');
});

test('widget: each task can also be done on its own, and not by accident', () => {
  /** moves with right predictions only: 'x' = check the pair on screen, 'reduce-…' and 'negate-…' = both predictions */
  const fresh = (...moves) => {
    const w = mount();
    moves.forEach((p) => {
      if (p === 'x') { w.guess(refLonger(fractionOf(w, 'A'), fractionOf(w, 'B'))); w.check(); } else if (/^reduce/.test(p)) { if (w.enabled(p)) w.act(p, 'short', 'same'); else w.press(p); } else if (/^negate/.test(p)) w.act(p, val(...fractionOf(w, p.slice(-1))) < 0 ? 'right' : 'left', 'same');
      else w.press(p);
    });
    return w.done;
  };
  sameData(fresh('negate-B'), ['sign']);
  sameData(fresh('times2-A', 'x'), []);                     // 4/10 and 1/10
  sameData(fresh('numUp-B', 'x'), ['same-num']);            // 2/5 and 2/10: top 2 like A, not equal
  sameData(fresh('preset-0', 'x'), ['equal']);              // 2/5 ; 4/10
  sameData(fresh('preset-1', 'x'), ['same-num']);
  sameData(fresh('preset-2', 'x'), ['same-num']);           // 2/7 ; 2/5
  sameData(fresh('preset-3', 'x'), ['equal']);              // −2/5 ; 2/−5
  sameData(fresh('preset-4', 'x'), []);                     // 7/5 ; 4/3
  sameData(fresh('times2-A', 'reduce-A'), ['reduce']);      // A: 2/5 -> 4/10 -> 2/5
  // nothing is ticked without a check: presets and changes alone
  sameData(fresh('preset-0', 'preset-1', 'preset-3', 'numUp-B', 'times2-A'), []);
  // reduce on a fraction already in lowest terms does nothing
  sameData(fresh('reduce-A'), []);
  // identical fractions are not an "equal" success: B = 2/5 written the same as A
  const w = mount();
  ['numUp-B', 'numUp-B', 'numUp-B'].forEach((p) => w.press(p));
  w.act('reduce-B', 'short', 'same');
  w.press('two-bars');
  assert.equal(w.text('val-A').slice(4), w.text('val-B').slice(4));
  assert.equal(w.open(), false, 'nothing to predict for twins');
  assert.match(w.text('msg'), /Hai phân số viết giống hệt nhau nên không có gì để đoán\./);
  sameData(w.done, ['reduce']);
  // 2/3 with 4/4: nothing to tick, whatever is predicted
  for (const g of ['A', 'B', 'same']) {
    const v = mount();
    v.press('preset-1'); ['numUp-B', 'numUp-B', 'denDown-B'].forEach((p) => v.press(p));
    assert.equal(v.text('val-A') + ' ' + v.text('val-B'), 'A = 2/3 B = 4/4');
    v.guess(g); v.check();
    sameData(v.done, []);
  }
  // the same lengths on the two sides of 0 are not equal fractions: −2/5 and 2/5
  const s = mount();
  s.press('preset-3'); while (fractionOf(s, 'B')[1] < 5) s.press('denUp-B');
  assert.equal(s.text('val-A') + ' ' + s.text('val-B'), 'A = −2/5 B = 2/5');
  s.guess('same'); s.check();
  sameData(s.done, []);
  assert.match(s.text('msg'), /Dự đoán của con đúng\. Hai phần tô nằm ở hai bên số 0\. B ở bên phải nên B lớn hơn\./);
  assert.equal(one(s.text('cmp')), '−2/5 < 2/5');
});

test('widget: only the first prediction of a case counts; another case must be right before it opens again', () => {
  const w = mount();
  const locked = (label) => { assert.equal(w.open(), false, label + ': locked'); };
  // the pair, missed
  w.press('preset-0'); w.guess('A'); w.check();
  sameData(w.done, []);
  assert.match(w.text('msg'), /^Con đoán “A dài hơn”, kết quả là “dài bằng nhau”\. Con thử một trường hợp khác rồi hãy quay lại\. Hai phần tô dừng ở cùng một chỗ/);
  assert.match(w.text('msg'), /You predicted “A is longer”; the result is “the same length”\. Try another case, then come back\./);
  locked('missed'); sameData(w.pressed(), ['A']);
  w.guess('same'); w.check(); sameData(w.done, []); sameData(w.pressed(), ['A']);
  // choosing the same pair again, building it by hand or swapping the bars does not clear the mark
  w.press('preset-0'); locked('same preset'); w.guess('same'); w.check(); sameData(w.done, []);
  w.press('numUp-B'); assert.equal(w.open(), true); w.press('numDown-B'); locked('changed and back');
  w.press('times2-A'); ['numDown-B', 'numDown-B'].forEach((p) => w.press(p)); while (fractionOf(w, 'B')[1] > 5) w.press('denDown-B');
  assert.equal(w.text('val-A') + ' ' + w.text('val-B'), 'A = 4/10 B = 2/5'); locked('bars swapped');
  sameData(w.pressed(), ['B'], 'the guess still names 2/5');
  assert.match(w.text('msg'), /Con đoán “B dài hơn”/);
  // wrong at another pair, then back: still locked
  w.press('preset-1'); w.guess('B'); w.check(); w.press('preset-0'); locked('wrong at another pair too'); w.guess('same'); w.check(); sameData(w.done, []);
  // right at a third pair: both open again
  w.press('preset-4'); w.guess('A'); w.check(); assert.ok(w.text('msg').startsWith(RIGHT)); sameData(w.done, []);
  w.press('preset-0'); assert.equal(w.open(), true); assert.ok(w.text('msg').startsWith(AGAIN)); nothingShown(w, 'opened again');
  w.guess('same'); w.check(); sameData(w.done, ['equal']); assert.ok(w.text('msg').startsWith(RIGHT));
  // coming back to a case that was right shows it again and stays true
  w.press('preset-1'); w.press('preset-0'); assert.ok(w.text('msg').startsWith(RIGHT)); locked('right before'); sameData(w.done, ['equal']);

  // × (−1): wrong, then the same button again and again on the same number
  const s = mount();
  for (let i = 0; i < 4; i++) {
    s.press('negate-A');
    if (i) assert.equal(s.open(), false, 'seen before'); else { s.guess('same', 'guess-top'); s.guess('same', 'guess-both'); s.check(); }
    assert.match(s.text('msg'), /Con đoán “như cũ” và “như cũ”, kết quả là “đổi sang bên trái 0” và “như cũ”\. Con thử một trường hợp khác rồi hãy quay lại\./);
  }
  sameData(s.done, []);
  s.act('negate-B', 'left', 'same'); sameData(s.done, ['sign']);
  // Simplify: wrong at 6/10; the same number on the other bar is the same case
  const r = mount();
  r.press('preset-0'); ['numUp-B', 'numUp-B'].forEach((p) => r.press(p));
  r.act('reduce-B', 'same', 'same'); sameData(r.done, []);
  assert.match(r.text('msg'), /Con đoán “như cũ” và “như cũ”, kết quả là “ngắn lại” và “như cũ”\./);
  r.press('numUp-A'); r.press('times2-A'); assert.equal(r.text('val-A'), 'A = 6/10');
  r.press('reduce-A'); assert.equal(r.open(), false); assert.ok(r.text('msg').includes(OTHER)); sameData(r.done, []);
  // a prediction that is not checked is dropped with the next move and costs nothing
  const d = mount();
  d.press('negate-A'); d.guess('left', 'guess-top'); d.press('two-bars'); assert.equal(d.text('val-A'), 'A = 2/5');
  d.press('negate-A'); sameData(d.pressed('guess-top'), []); d.guess('left', 'guess-top'); d.guess('same', 'guess-both'); d.check(); sameData(d.done, ['sign']);
});

test('widget: a result seen before predicting uses the case up', () => {
  // Simplify writes 4/10 = 2/5, so the pair 2/5 ; 4/10 is no longer a prediction
  const w = mount();
  w.press('times2-A'); w.act('reduce-A', 'short', 'same');
  assert.match(w.text('msg'), /4\/10 = 2\/5/);
  w.press('preset-0');
  assert.equal(w.open(), false);
  assert.match(w.text('msg'), /^Con đã xem kết quả của trường hợp này trước khi đoán nên nó không tính\. Con thử một trường hợp khác rồi hãy quay lại\./);
  w.guess('same'); w.check(); sameData(w.done, ['reduce']);
  w.press('preset-3'); w.guess('same'); w.check(); sameData(w.done, ['reduce', 'equal']);
  // so does × (−1): 2/−5 = −2/5
  const s = mount();
  s.press('preset-3'); s.act('negate-B', 'right', 'same'); s.press('preset-3'); assert.equal(s.open(), false); sameData(s.done, ['sign']);
  // × 2 does not say whether the value changes
  const t = mount();
  t.press('times2-A');
  assert.match(t.text('msg'), /Đã nhân cả tử và mẫu với 2: 2\/5 thành 4\/10\. Phần tô có thay đổi không\?/);
  nothingShown(t, '× 2'); assert.equal(t.open(), true);
  // zero has no shaded part: no question and no tick
  const z = mount();
  z.press('numDown-B'); z.press('negate-B'); assert.equal(z.text('val-B'), 'B = 0/−10'); sameData(z.done, []);
  assert.match(z.text('msg'), /Tử bằng 0 nên thanh không có phần tô nào để đoán\./);
});

/** Plays every quick pair, then × (−1) and Simplify on several numbers; choose(words, slot, turn) names the guess. */
function playAll(choose, edit) {
  const w = mount(edit); let turn = 0;
  const pair = () => { if (w.open()) { w.guess(choose(w.words(), 'pair', turn++)); w.check(); } };
  const act = (r) => { w.press(r); if (w.open()) { w.guess(choose(w.words('guess-top'), 'top', turn), 'guess-top'); w.guess(choose(w.words('guess-both'), 'both', turn++), 'guess-both'); w.check(); } w.press('two-bars'); };
  for (let round = 0; round < 2; round++) {
    PRESETS.forEach((_, i) => { w.press('preset-' + i); pair(); });
    PRESETS.forEach((_, i) => { w.press('preset-' + i); act('negate-A'); act('negate-B'); });
    [[4, 10], [6, 10], [9, 12], [8, 12], [2, 4], [3, 9]].forEach((f) => {
      w.press('preset-0'); let g = fractionOf(w, 'B');
      while (g[0] !== f[0] || g[1] !== f[1]) {
        const step = g[1] > f[1] && m.fits(g[0], g[1] - 1) ? 'denDown-B' : g[1] < f[1] ? 'denUp-B' : g[0] < f[0] ? 'numUp-B' : 'numDown-B';
        w.press(step); g = fractionOf(w, 'B');
      }
      act('reduce-B');
    });
  }
  return [...new Set(w.done)].sort();
}
test('widget: one fixed button or one fixed word never finishes all tasks', () => {
  for (const i of [0, 1, 2]) {
    const done = playAll((words) => words[i]);
    assert.ok(!done.includes('reduce') && !done.includes('sign') && done.length < 4, 'always button ' + (i + 1) + ': ' + done);
  }
  // always "như cũ / dài bằng nhau": two answers out of three rows, but neither Simplify nor × (−1)
  sameData(playAll(() => 'same'), ['equal']);
  // predicting well finishes everything
  const well = (words, slot) => (slot === 'both' ? 'same' : slot === 'top' ? words.find((x) => ['short', 'left', 'right'].includes(x) && !(x === 'short' && words.some((y) => y === 'left' || y === 'right'))) : null);
  assert.equal(well(['short', 'right', 'same'], 'top'), 'right');
  // negative case: with a single question about "both", the fixed word would finish Simplify and × (−1)
  const loose = playAll(() => 'same', (src) => src.replace("ok = st.pick.top === a.c.effects.top && st.pick.both === a.c.effects.both;", 'ok = st.pick.both === a.c.effects.both;'));
  sameData(loose, ['equal', 'reduce', 'sign']);
  // negative case: without the book a second try at the same pair would count
  const v = mount((src) => src.replace("if (b.state[key]) return false;\n      b.state[key] = ok", "b.state[key] = ok").replace("bookOpen: function (b, key) { return !b.state[key]; }", "bookOpen: function (b, key) { return b.state[key] !== 'right'; }"));
  v.press('preset-0'); v.guess('A'); v.check(); v.guess('same'); v.check(); sameData(v.done, ['equal']);
  // negative case: a spelling the app's h() does not listen to leaves the buttons dead
  const dead = mount((src) => src.replace(/onclick:/g, 'onClick:'));
  dead.press('preset-0'); assert.equal(dead.text('val-B'), 'B = 1/10');
});

test('model: the guesses hold the right one once, at the places of the plan, and the place changes between cases', () => {
  const at = (A, B) => { const g = [...m.pairGuesses(...A, ...B)]; assert.equal(new Set(g).size, 3); return [g.join(' '), g.indexOf(refLonger(A, B))]; };
  sameData(at([2, 5], [4, 10]), ['A B same', 2]);
  sameData(at([-2, 5], [2, -5]), ['A same B', 1]);
  sameData(at([2, 3], [2, 5]), ['A B same', 0]);
  sameData(at([2, 7], [2, 5]), ['A B same', 1]);
  const seen = [0, 0, 0];
  ALL.filter(([a, b]) => m.fits(a, b)).forEach(([a, b], i, L) => { const f = L[(i * 7 + 3) % L.length]; assert.equal(m.longer(a, b, ...f), refLonger([a, b], f)); seen[at([a, b], f)[1]]++; });
  assert.ok(seen.every((n) => n > 40), 'places used: ' + seen);
  const act = (k, a, b) => { const c = m.actCase(k, a, b); return [[...c.guesses].join(' '), c.effects.top, c.effects.both]; };
  sameData(act('reduce', 4, 10), ['same short long', 'short', 'same']);
  sameData(act('reduce', 6, 10), ['short long same', 'short', 'same']);
  sameData(act('negate', 2, -5), ['right same long', 'right', 'same']);
  sameData(act('negate', -1, 3), ['same right short', 'right', 'same']);
  // the effects are true for every fraction of the lab, and the two rows never share a button place
  ALL.filter(([a, b]) => a !== 0 && m.fits(a, b)).forEach(([a, b]) => ['reduce', 'negate'].forEach((k) => {
    if (k === 'reduce' && refGcd(a, b) === 1) return;
    const c = m.actCase(k, a, b), v = val(a, b), t = val(...c.top);
    assert.equal(val(...c.both), v);
    const what = Math.sign(t) !== Math.sign(v) ? (t > 0 ? 'right' : 'left') : Math.abs(t) < Math.abs(v) ? 'short' : Math.abs(t) > Math.abs(v) ? 'long' : 'same';
    assert.equal(c.effects.top, what, `${k} ${a}/${b}`);
    assert.equal(c.effects.both, 'same');
    assert.equal(new Set(c.guesses).size, 3); assert.ok(c.guesses.includes(what) && c.guesses.includes('same') && what !== 'same');
    assert.equal(m.actKey(a, b), m.actKey(-a, -b));
  }));
});

test('widget: the quick pairs, the bars on the number line and the readout agree with the maths', () => {
  PRESETS.forEach(([A, B], i) => {
    const w = mount();
    w.press('preset-' + i);
    assert.equal(w.text('val-A'), 'A = ' + m.fmt(A[0], A[1]));
    assert.equal(w.text('val-B'), 'B = ' + m.fmt(B[0], B[1]));
    nothingShown(w, 'preset ' + i);
    w.guess(refLonger(A, B)); w.check();
    [['A', A], ['B', B]].forEach(([tag, f]) => {
      const cells = w.cells(tag);
      const d = Math.abs(f[1]), n = f[1] < 0 ? -f[0] : f[0];
      const units = Math.min(2, Math.max(1, Math.ceil(Math.abs(n) / d)));
      assert.equal(cells.length, units * d, `${tag} ${f}: cells`);
      assert.equal(cells.filter((c) => c.on).length, Math.abs(f[0]), `${tag} ${f}: shaded cells`);
      cells.forEach((c) => assert.ok(Math.abs(c.w - U / d) < 0.02, `${tag} ${f}: cell width ${c.w} = ${U}/${d}`));
      const on = cells.filter((c) => c.on);
      const length = on.reduce((s, c) => s + c.w, 0);
      assert.ok(Math.abs(length - U * Math.abs(f[0] / f[1])) < 0.1 * cells.length, `${tag} ${f}: shaded length ${length}`);
      const xs = on.map((c) => c.x), xe = on.map((c) => c.x + c.w);
      const reach = n < 0 ? Math.min(...xs) : Math.max(...xe);
      assert.ok(Math.abs(reach - (ZERO + U * f[0] / f[1])) < 0.1, `${tag} ${f}: the shading ends at 0 + (a/b) · ${U}`);
      assert.ok(Math.abs(w.end(tag) - (ZERO + U * f[0] / f[1])) < 0.01, `${tag} ${f}: end marker`);
      // the bar starts at 0 and runs towards the sign of the value
      assert.ok(Math.abs((n < 0 ? Math.max(...xe) : Math.min(...xs)) - ZERO) < 0.1, `${tag} ${f}: starts at 0`);
    });
    const c = refCmp(A[0], A[1], B[0], B[1]);
    assert.equal(one(w.text('cmp')), `${m.fmt(A[0], A[1])} ${c < 0 ? '<' : c > 0 ? '>' : '='} ${m.fmt(B[0], B[1])}`);
    assert.equal(c === 0, Math.abs(w.end('A') - w.end('B')) < 0.01, 'equal exactly when the bars end at the same place');
  });
  // before the prediction a fraction with a minus sign has cells on both sides of 0, so the empty bar does not tell the side
  const w = mount();
  w.press('preset-3');
  ['A', 'B'].forEach((t) => { const c = w.cells(t); assert.equal(c.length, 10); assert.equal(c.filter((x) => x.x < ZERO - 0.1).length, 5); });
});

test('widget: the readout for −2/5 ; 2/−5 and 7/5 ; 4/3 (negatives, common denominator, mixed numbers)', () => {
  const play = (p, g) => { const w = mount(); w.press(p); w.guess(g); w.check(); return w; };
  let w = play('preset-3', 'same'), r = w.text('readout');
  assert.match(r, /Nhân chéo: \(−2\) · \(−5\) = 10 và 5 · 2 = 10 \(bằng nhau\)/);
  assert.match(r, /Cross products: \(−2\) · \(−5\) = 10 and 5 · 2 = 10 \(equal\)/);
  assert.match(r, /mẫu chung 5: −2\/5 và −2\/5, so hai tử −2 và −2/);
  assert.match(w.text('msg'), /bằng nhau/);
  assert.match(w.text('msg'), /fractions are equal/);
  w = play('preset-4', 'A'); r = w.text('readout');
  assert.match(r, /mẫu chung 15: 21\/15 và 20\/15, so hai tử 21 và 20/);
  assert.match(r, /A = 7\/5 = 1 2\/5 \(hỗn số: 1 và 2\/5\)/);
  assert.match(r, /B = 4\/3 = 1 1\/3 \(hỗn số: 1 và 1\/3\)/);
  assert.match(r, /A = 7\/5 = 1 2\/5 \(mixed number: 1 and 2\/5\)/);
  assert.match(w.text('msg'), /A lớn hơn/);
  assert.match(w.text('msg'), /A is greater/);
  assert.equal(one(w.text('cmp')), '7/5 > 4/3');
  w = play('preset-1', 'A');
  assert.match(w.text('msg'), /Cùng tử 2.*A lớn hơn/);
  assert.match(w.text('msg'), /Same top 2.*A is greater/);
  w = play('preset-2', 'B');
  assert.match(w.text('readout'), /mẫu chung 35: 10\/35 và 14\/35, so hai tử 10 và 14/);
  assert.match(w.text('msg'), /Cùng tử 2.*B lớn hơn/);
});

test('widget: for every pair of a wide sample the message after the check is true, with a right and with a wrong guess', () => {
  const list = [[0, 4], [2, 5], [4, 10], [3, 4], [-3, 4], [3, -4], [-2, -3], [-1, 3], [7, 5], [2, -5]];
  const setTo = (w, tag, f) => {
    let g = fractionOf(w, tag);
    for (let i = 0; g[0] !== 0 && i < 40; i++) { w.press((g[0] > 0 ? 'numDown-' : 'numUp-') + tag); g = fractionOf(w, tag); }
    for (let i = 0; g[1] !== f[1] && i < 40; i++) { w.press((g[1] < f[1] ? 'denUp-' : 'denDown-') + tag); g = fractionOf(w, tag); }
    for (let i = 0; g[0] !== f[0] && i < 40; i++) { w.press((g[0] < f[0] ? 'numUp-' : 'numDown-') + tag); g = fractionOf(w, tag); }
    sameData(g, f);
  };
  list.forEach((A, i) => list.forEach((B, j) => {
    if (i >= j) return;
    const w = mount(); setTo(w, 'A', A); setTo(w, 'B', B);
    nothingShown(w, A + ' ' + B);
    const long = refLonger(A, B), wrong = (i + j) % 2 === 1, g = wrong ? ['A', 'B', 'same'].find((x) => x !== long) : long, c = refCmp(...A, ...B), t = `${A} ; ${B}`;
    w.guess(g); w.check();
    const msg = w.text('msg'), name = { A: 'A dài hơn', B: 'B dài hơn', same: 'dài bằng nhau' };
    if (wrong) assert.ok(msg.startsWith(`Con đoán “${name[g]}”, kết quả là “${name[long]}”. ${OTHER}`), t + msg); else assert.ok(msg.startsWith(RIGHT), t);
    const big = c > 0 ? 'A' : 'B', small = c > 0 ? 'B' : 'A';
    if (c === 0) assert.match(msg, /hai phân số bằng nhau/, t);
    else { assert.ok(msg.includes(big + ' lớn hơn') || msg.includes(small + ' bé hơn'), t + ': ' + msg); assert.ok(!msg.includes(small + ' lớn hơn') && !msg.includes(big + ' bé hơn'), t + ': ' + msg); }
    if (/Phần tô của ([AB]) dài hơn/.test(msg)) assert.equal(RegExp.$1, long, t);
    if (/([AB]) bằng 0/.test(msg)) assert.equal((RegExp.$1 === 'A' ? A : B)[0], 0, t);
  }));
});

test('widget: every shown text uses the minus sign U+2212 for negative numbers, in both languages', () => {
  const w = mount();
  w.press('preset-3'); w.guess('same'); w.check();
  const pair = [w.text('val-A'), w.text('val-B'), w.text('cmp'), w.text('readout'), w.text('msg')].join(' | ');
  w.act('negate-A', 'right', 'same');
  const everything = pair + ' | ' + [w.text('val-A'), w.text('ask'), w.text('msg')].join(' | ');
  assert.match(everything, /−/);
  assert.doesNotMatch(everything, /(^|[\s(\/])-\d/, 'no hyphen used as a minus sign');
  assert.doesNotMatch(everything, /undefined|NaN/);
  // every text node of the whole widget (labels, buttons, quick pairs)
  const texts = findAll(w.host, () => true).filter((n) => n.tag !== 'svg').map((n) => n.attrs['aria-label'] || '').join(' ');
  assert.doesNotMatch(texts, /(^|[\s(\/])-\d/);
  const buttons = findAll(w.host, (n) => n.tag === 'button').map((b) => b.textContent);
  assert.equal(buttons.filter((t) => t === '× (' + MINUS + '1)').length, 2, 'one × (−1) button for each bar');
  assert.ok(buttons.some((t) => t.includes('Rút gọn')) && buttons.some((t) => t.includes('Simplify')));
  assert.ok(buttons.includes(MINUS + '2/5 ; 2/' + MINUS + '5'), 'quick pair −2/5 ; 2/−5');
  assert.equal(buttons.filter((t) => / ; /.test(t)).length, 5, 'five quick pairs');
});

test('widget: the number line labels run from −2 to 2 with the minus sign', () => {
  const w = mount();
  const axis = findAll(w.host, (n) => n.tag === 'text' && +n.attrs.y > 208);
  sameData(axis.map((n) => n.textContent), [MINUS + '2', MINUS + '1', '0', '1', '2']);
  axis.forEach((n, i) => assert.equal(+n.attrs.x, ZERO + U * (i - 2)));
  const text = findAll(w.host, (n) => n.tag === 'svg')[0];
  assert.ok(text.attrs['aria-label'].includes('−2') && text.attrs['aria-label'].includes('2'));
});

test('widget: after any button the picture still matches the fractions (all single moves from every quick pair)', () => {
  const presets = ['preset-0', 'preset-1', 'preset-2', 'preset-3', 'preset-4'];
  const moves = ['numUp', 'numDown', 'denUp', 'denDown', 'times2', 'negate', 'reduce'];
  for (const p of presets) for (const tag of ['A', 'B']) for (const mv of moves) {
    const w = mount();
    w.press(p);
    const before = w.text('val-' + tag).replace(/^[AB] = /, '');
    const f0 = frac(before);
    const allowed = w.enabled(mv + '-' + tag);
    const ask = allowed && (mv === 'negate' || mv === 'reduce');
    if (ask) { w.act(mv + '-' + tag, mv === 'reduce' ? 'short' : val(...f0) < 0 ? 'right' : 'left', 'same'); } else w.press(mv + '-' + tag);
    const after = frac(w.text('val-' + tag).replace(/^[AB] = /, ''));
    const label = `${p} ${tag} ${mv} from ${before}`;
    if (!allowed) { sameData(after, f0, label + ': disabled button does nothing'); continue; }
    assert.ok(m.fits(after[0], after[1]), label + ': still inside the lab');
    if (['times2', 'negate', 'reduce'].includes(mv)) assert.ok(eq(f0, after), label + ': same value');
    if (ask) assert.ok(Math.abs(w.end('both') - (ZERO + U * after[0] / after[1])) < 0.01, label + ': marker of the new fraction');
    if (ask) w.press('two-bars');
    if (w.open()) { w.guess(refLonger(fractionOf(w, 'A'), fractionOf(w, 'B'))); w.check(); }
    if (w.ends() === 0) continue;                                    // the two bars are written alike now
    const cells = w.cells(tag);
    assert.equal(cells.filter((c) => c.on).length, Math.abs(after[0]), label + ': shaded cells');
    assert.ok(Math.abs(w.end(tag) - (ZERO + U * after[0] / after[1])) < 0.01, label + ': marker');
  }
});

/* ============================================================ rule 91 and reading order */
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
test('rule 91: version 4; every figure and the widget pictures fit, at 21 / 18 units or more, with no label over a label, frame or stroke', () => {
  assert.equal(lesson.version, 4);
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps);
  assert.equal(figs.length, SVGS.length);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  // the widget: before and after the check for every quick pair, the widest numbers, and the three bars after Simplify and × (−1)
  const states = [];
  const shot = (w, name) => { const s = H.markup(w.role('bars-svg')); states.push(s); H.checkRule91Svg(s, 'widget ' + name); };
  const go = (w, r) => w.role(r).dispatch('click'), pickG = (w, r, v) => w.role(r).children.find((b) => b.getAttribute('data-guess') === v).dispatch('click');
  PRESETS.forEach(([A, B], i) => {
    const w = H.mount(); go(w, 'preset-' + i); shot(w, 'preset ' + i + ' before');
    pickG(w, 'guess', refLonger(A, B)); go(w, 'check'); shot(w, 'preset ' + i + ' after');
    go(w, 'negate-B'); shot(w, 'preset ' + i + ' asking'); pickG(w, 'guess-top', 'same'); pickG(w, 'guess-both', 'same'); go(w, 'check'); shot(w, 'preset ' + i + ' × (−1)');
  });
  const w = H.mount();
  for (let i = 0; i < 9; i++) { go(w, 'numUp-B'); } go(w, 'denUp-B'); go(w, 'denUp-B'); shot(w, '10/12');
  go(w, 'reduce-B'); pickG(w, 'guess-top', 'short'); pickG(w, 'guess-both', 'same'); go(w, 'check'); shot(w, '10/12 simplified');
  assert.equal(new Set(states).size > 15, true);
  // negative case: the end markers drawn through the column of the fractions are caught
  assert.throws(() => { const b = H.mount((src) => src.replace('x: tag ? 47 : 40', 'x: tag ? 47 : 40').replace("x = tag ? 47 : 40", 'x = tag ? 250 : 40')); go(b, 'preset-0'); shot(b, 'broken'); }, /over a drawn|overlap/);
});

test('reading order: no question is answered by the widget, the chain, a callout or an earlier question; wording limits; option balance', () => {
  const L = H.readLesson(), states = [];
  const look = (w) => states.push({ vi: w.says('vi'), en: w.says('en') });
  const go = (w, r) => w.role(r).dispatch('click'), pickG = (w, r, v) => w.role(r).children.find((b) => b.getAttribute('data-guess') === v).dispatch('click');
  PRESETS.forEach(([A, B], i) => { const w = H.mount(); go(w, 'preset-' + i); look(w); pickG(w, 'guess', refLonger(A, B)); go(w, 'check'); look(w); go(w, 'negate-A'); look(w); pickG(w, 'guess-top', 'same'); pickG(w, 'guess-both', 'same'); go(w, 'check'); look(w); });
  // single digits meet everywhere in this lesson, so given data are compared as whole fractions below. Named coincidences: the groups are named in the prompt, "3 · 3 = 9" is a product
  H.checkSeenBefore(L, states, 'p-whatif', () => true, /a-pizza prints its own answer|p-simplify: "3" already in p-equal/);
  /* the fractions of a question (given or worked out) appear nowhere before it */
  const NEW = { 'c-equal': ['6/8'], 'c-compare': ['−3/4', '−9/12', '−8/12'], 'c-mixed': ['11/4', '2 3/4'], 'p-equal': ['6/9', '14/21', '4/9'], 'p-error': ['12/24'], 'p-whatif': ['5/3', '6/4', '18/12', '20/12', '1 2/3', '1 2/4'],
    'p-order': ['−5/6', '−10/12', '−6/12', '15/12', '5/4'], 'p-simplify': ['18/24', '9/12'], 'p-sign': ['6/−8', '−6/−8', '−8/6'], 'p-mixed': ['3 2/5', '17/5', '32/5'], 'a-pizza': ['3/8 chiếc', '9/24', '8/24'], 'a-time': ['20/60', '1/3 giờ', '20 phút'], 'a-share': ['9/4', '2 1/4'] };
  const early = (lesson2, extra) => {
    const S2 = lesson2.steps, bad = [], qs = [...S2.practice.questions, ...S2.apply.questions], order = [S2.hook, S2.explore, extra, ...S2.why.blocks.map((b) => b.question || b), S2.summary, ...qs], pic = (x) => JSON.stringify(x).replace(/ (?:d|points|viewBox)=\\"[^"]*"/g, '');
    order.forEach((x, i) => { if (x && NEW[x.id]) { const before = pic(order.slice(0, i)); NEW[x.id].forEach((t) => { if (new RegExp('(?<![\\d/−.,])(?<!\\d )' + t + '(?![\\d/])').test(before)) bad.push(x.id + ' ' + t); }); } });
    return bad;
  };
  sameData(Object.keys(NEW), Object.keys(H.questions(L)));
  sameData(early(L, states), []);
  assert.ok(early(L, [{ vi: 'A = 5/3', en: 'A = 5/3' }]).includes('p-whatif 5/3'), 'negative: a widget state with 5/3 is caught');
  const Q = H.checkQuestions(L, { 'c-equal': 0, 'c-compare': 0, 'c-mixed': 0, 'p-error': 0, 'p-whatif': 0, 'p-sign': 0, 'a-pizza': 0, 'a-time': 0, 'a-share': 0 });
  H.checkBalance(L);
  ['c-equal', 'c-compare', 'c-mixed'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35));
  L.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, b.text.vi); });
  L.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  L.steps.explore.tasks.concat([{ text: L.steps.explore.intro }]).forEach((t) => assert.ok(H.wordCount(t.text.vi) <= 40, t.text.vi));
});
