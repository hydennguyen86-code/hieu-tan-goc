/* Pure model, bar/circle/number-line figures, every answer, wording and the widget run for the m6-fractions lesson (Toán 6 Bài 23–24).
 * Expected values are worked out here from the maths (own gcd, own value comparison with floats and cross products), not copied from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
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
  sameData(barsAt('steps.why.blocks.0.items.0'), [[2, 3], [4, 6]]);
  sameData(barsAt('steps.why.blocks.0.items.1'), [[2, 3], [4, 6]]);
  sameData(barsAt('steps.why.blocks.1.question.figure'), [[3, 4]]);
  sameData(barsAt('steps.why.blocks.3'), [[1, 2], [2, 3]]);
  sameData(barsAt('steps.why.blocks.6.items.0'), [[12, 18], [2, 3]]);
  sameData(barsAt('steps.why.blocks.8.items.1'), [[8, 12], [9, 12]]);
  sameData(barsAt('steps.why.blocks.8.items.2'), [[2, 3], [2, 5]]);
  sameData(barsAt('steps.summary.figure'), [[2, 3], [4, 6], [8, 12], [9, 12]]);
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
  sameData([...lengths].sort((x, y) => x - y), [150, 200, 264, 270]);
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
  // the 8/12, 9/12 picture writes 2/3 = 8/12 and 3/4 = 9/12
  for (const p of ['steps.why.blocks.8.items.1', 'steps.summary.keyPoints.4']) {
    const t = sequence(SVGS.find((s) => s.path === p).svg).filter((e) => e.text !== undefined).map((e) => e.text).slice(0, 10);
    sameData(t, ['2', '3', '=', '8', '12', '3', '4', '=', '9', '12'], p);
  }
});

test('figures: bar ends line up: equal fractions stop at the same place, 1/2 and 2/3 do not', () => {
  const end = (f, i) => { const b = bars(SVGS.find((s) => s.path === f).svg)[i]; return b.cells.filter((c) => c.on).reduce((s, c) => s + c.w, 0) / b.outline[0].w; };
  assert.ok(Math.abs(end('steps.why.blocks.0.items.0', 0) - end('steps.why.blocks.0.items.0', 1)) < 1e-3, '2/3 and 4/6');
  assert.ok(Math.abs(end('steps.why.blocks.6.items.0', 0) - end('steps.why.blocks.6.items.0', 1)) < 1e-3, '12/18 and 2/3');
  assert.ok(Math.abs(end('steps.why.blocks.3', 1) - end('steps.why.blocks.3', 0) - 1 / 6) < 1e-3, '2/3 is 1/6 longer than 1/2');
  assert.ok(end('steps.why.blocks.8.items.1', 0) < end('steps.why.blocks.8.items.1', 1), '8/12 < 9/12');
  assert.ok(Math.abs(end('steps.why.blocks.8.items.1', 1) - end('steps.why.blocks.8.items.1', 0) - 1 / 12) < 1e-3, 'differ by one twelfth');
  assert.ok(end('steps.why.blocks.8.items.2', 1) < end('steps.why.blocks.8.items.2', 0), '2/5 < 2/3');
});

test('figures: the dashed marker lines sit at the end of the shading', () => {
  const marker = (svg, colour) => { const l = svg.match(new RegExp('<line x1="([\\d.]+)" y1="\\d+" x2="\\1"[^>]*stroke="' + colour + '"[^>]*stroke-dasharray')); return l ? +l[1] : null; };
  // 2/3 vs 4/6: one green line where both stop (x = 100 + 270 · 2/3 = 280)
  assert.equal(marker(SVGS.find((s) => s.path === 'steps.why.blocks.0.items.0').svg, '#15803d'), 280);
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
  // 8/12: 130 + 264 · 8/12 = 306 ; 9/12: 130 + 198 = 328
  const common = SVGS.find((s) => s.path === 'steps.why.blocks.8.items.1').svg;
  assert.equal(marker(common, '#1d4ed8'), 306);
  assert.equal(marker(common, '#c2410c'), 328);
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
    ['steps.why.blocks.8.items.0', -1, 1, 7, [-4 / 7, -1 / 7, 3 / 7], 15],
    ['steps.why.blocks.9.question.figure', -1, 0, 12, [-3 / 4, -2 / 3], 13]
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
  // −3/4 is further left than −2/3, and the figure's three points are ordered −4/7 < −1/7 < 3/7
  const c = dots(SVGS.find((s) => s.path === 'steps.why.blocks.9.question.figure').svg);
  assert.ok(c[0].x < c[1].x);
  assert.ok(Math.abs((c[1].x - c[0].x) - 320 / 12) < 0.01, 'one twelfth apart');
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
  const expected = { '4/6': 'eq', '10/15': 'eq', [MINUS + '2/' + MINUS + '3']: 'eq', '3/4': 'ne', '2/5': 'ne', [MINUS + '2/3']: 'ne' };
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
});

test('p-error: 12/24 = 1/2 (GCD 12), not 1/4; the correct option says to divide by a common divisor', () => {
  const q = practiceOf('p-error');
  assert.equal(m.gcd(12, 24), 12);
  sameData(plain(m.simplify(12, 24)), { num: 1, den: 2, by: 12 });
  assert.equal(m.equal(12, 24, 1, 4), false);
  assert.equal(1 * 24, 24); assert.equal(4 * 12, 48);
  assert.equal(correct(q), 0);
  assert.match(q.options[0].text.en, /divided by a common divisor/);
  assert.match(q.options[0].feedback.vi, /1 · 24 = 24 còn 4 · 12 = 48/);
  assert.equal(12 / 12, 1); assert.equal(12 / 24 / (1 / 24), 12);   // dividing only the top gives 1/24, twelve times smaller
  assert.match(q.options[2].feedback.en, /1\/24/);
});

test('p-whatif: adding 1 to top and bottom of 2/3 gives 3/4, which is not equal (8 vs 9)', () => {
  const q = practiceOf('p-whatif');
  sameData([2 + 1, 3 + 1], [3, 4]);
  assert.equal(m.equal(2, 3, 3, 4), false);
  assert.equal(2 * 4, 8); assert.equal(3 * 3, 9);
  assert.equal(correct(q), 0);
  assert.match(q.options[0].text.en, /^No/);
  assert.match(q.options[1].text.en, /^Yes/);
  assert.match(q.options[2].text.en, /^Yes/);
  assert.equal(m.compare(2, 3, 3, 4), -1);                           // "2/3 is further from 1: 2/3 < 3/4"
  assert.ok(1 - 2 / 3 > 1 - 3 / 4);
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
  const joined = q.wrongFeedback.en + ' ' + q.explain.en;
  assert.ok(joined.includes(['−10/12', '−6/12', '4/12', '9/12', '15/12'].join(', ')));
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
  assert.equal(refGcd(9, 12), 3); assert.equal(refGcd(6, 8), 2);    // the feedback "still share 3 / 2"
});

test('p-sign: 3/−4 = −3/4; −3/−4 = 3/4 and −4/3 are different', () => {
  const q = practiceOf('p-sign');
  const opts = q.options.map((o) => frac(o.text.en));
  sameData(opts, [[3, -4], [-3, -4], [-4, 3]]);
  sameData(opts.map((f) => eq(f, [-3, 4])), [true, false, false]);
  sameData(opts.map((f) => val(f[0], f[1]) === -0.75), [true, false, false]);
  assert.equal(correct(q), 0);
  assert.equal(3 * 4, 12); assert.equal((-4) * (-3), 12);
  assert.ok(-4 / 3 < -1 && -3 / 4 > -1 && -3 / 4 < 0);              // "−4/3 is below −1, −3/4 between −1 and 0"
  assert.equal(val(-3, -4), 0.75);
});

test('p-mixed: 3 2/5 = 17/5, numerator 17; the common errors 32 and 11 are the typical slips', () => {
  const q = practiceOf('p-mixed');
  sameData([...m.fromMixed(3, 2, 5)], [17, 5]);
  assert.equal(3 * 5 + 2, 17);
  assert.equal(q.answer, 17);
  assert.equal(q.tolerance, 0);
  sameData(q.commonErrors.map((e) => e.value).sort((x, y) => x - y), [11, 32]);
  q.commonErrors.forEach((e) => assert.notEqual(e.value, 17));
  assert.equal(3 * 2 + 5, 11);                                       // "3 · 2 + 5"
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

test('a-share: 7 cakes for 2 friends = 7/2 = 3 1/2 each', () => {
  const q = applyOf('a-share');
  sameData(plain(m.toMixed(7, 2)), { whole: 3, num: 1, den: 2 });
  assert.equal(correct(q), 0);
  assert.equal(q.options[0].text.en, '3 1/2 cakes');
  sameData(frac(q.options[0].text.en.replace(/ cakes$/, '')), [7, 2]);
  sameData(frac(q.options[1].text.en.replace(/ cake$/, '')), [2, 7]);
  assert.notEqual(val(2, 7), val(7, 2));
  assert.match(q.options[2].text.en, /3 each, 1 left over/);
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
  assert.equal((-3) / 4, -0.75);
});

test('the why-chains: worked equations are true', () => {
  const t = (b, i) => chains[b].items[i].text.en;
  assert.equal(chains.length, 5);
  sameData(chains.map((c) => c.items.length), [3, 3, 2, 3, 2]);
  assert.equal(2 * 6, 3 * 4);
  assert.ok(t(0, 2).includes('2 · 6 = 3 · 4 = 12'));
  sameData([...m.act.negate(2, -5)], [-2, 5]);
  assert.ok(t(1, 1).includes('2/−5 = −2/5'));
  assert.ok(m.equal(-2, 5, 4, -10)); assert.equal(-2 * -10, 20); assert.equal(5 * 4, 20);
  assert.ok(t(1, 2).includes('(−2) · (−10) = 5 · 4 = 20'));
  sameData(plain(m.simplify(12, 18)), { num: 2, den: 3, by: 6 });
  assert.ok(t(2, 0).includes('12/18 = 2/3'));
  sameData(plain(m.toCommon([[2, 3], [3, 4]])).fracs, [[8, 12], [9, 12]]);
  assert.equal(m.lcm(3, 4), 12);
  assert.ok(t(3, 1).includes('12 = LCM(3, 4). 2/3 = 8/12, 3/4 = 9/12'));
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
  assert.equal(m.equal(12, 24, 1, 4), false);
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
  assert.equal(practiceOf('p-sign').options[1].text.vi, '−3/−4');
  assert.equal(practiceOf('p-sign').options[0].text.en, '3/−4');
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
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

/** Mounts the widget in a fresh fake DOM. */
function mount() {
  const { load: loadAgain } = require('./helpers');
  const env = loadAgain({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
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
    enabled: (r) => !role(r).disabled,
    /** drawn bars: for row A or B, the cells as {x, w, on} */
    cells: (row) => findAll(host, (n) => n.tag === 'rect' && n.attrs['data-row'] === row).map((n) => ({ x: +n.attrs.x, w: +n.attrs.width, on: n.attrs['data-role'] === 'cell-on' })),
    end: (row) => +role('end-' + row).attrs.x1
  };
  return w;
}
const ZERO = 320, U = 140;

test('widget: mounts with A = 2/3 and B = 1/6, no task done yet, and says so in both languages', () => {
  const w = mount();
  assert.equal(w.text('val-A'), 'A = 2/3');
  assert.equal(w.text('val-B'), 'B = 1/6');
  sameData(w.done, []);
  assert.equal(w.cells('A').length, 3); assert.equal(w.cells('A').filter((c) => c.on).length, 2);
  assert.equal(w.cells('B').length, 6); assert.equal(w.cells('B').filter((c) => c.on).length, 1);
  assert.equal(w.text('cmp').replace(/\s+/g, ' '), '2/3 > 1/6');
  const readout = w.text('readout');
  assert.match(readout, /Nhân chéo: 2 · 6 = 12 và 3 · 1 = 3 \(khác nhau\)/);
  assert.match(readout, /Cross products: 2 · 6 = 12 and 3 · 1 = 3 \(different\)/);
  assert.match(readout, /mẫu chung 6: 4\/6 và 1\/6, so hai tử 4 và 1/);
  assert.match(readout, /Common positive denominator 6: 4\/6 and 1\/6, compare the tops 4 and 1/);
  assert.doesNotMatch(readout, /hỗn số/, '2/3 and 1/6 are below 1: no mixed number');
});

test('widget: buttons are disabled exactly when the action is not allowed', () => {
  const w = mount();
  const expected = (f) => ({ numUp: m.fits(f[0] + 1, f[1]), numDown: m.fits(f[0] - 1, f[1]), times2: m.fits(2 * f[0], 2 * f[1]), reduce: refGcd(f[0], f[1]) > 1 });
  const check = (tag, f) => Object.entries(expected(f)).forEach(([k, ok]) => assert.equal(w.enabled(k + '-' + tag), ok, `${tag} = ${f[0]}/${f[1]}: ${k}`));
  check('A', [2, 3]); check('B', [1, 6]);
  assert.equal(w.enabled('reduce-A'), false);
  assert.equal(w.enabled('negate-A'), true);
  // 2/6 -> reduce enabled
  w.press('numUp-B');
  assert.equal(w.text('val-B'), 'B = 2/6');
  check('B', [2, 6]);
  assert.equal(w.enabled('reduce-B'), true);
  // the denominator is never 0: 2/1 -> denDown -> 2/−1
  w.press('reduce-B');
  assert.equal(w.text('val-B'), 'B = 1/3');
});

test('widget: the four tasks tick through ctx.done when the child does what the task says', () => {
  const w = mount();
  // B = 1/6 -> 2/6 has the same top 2 as A = 2/3: that is already the "same-num" task
  w.press('numUp-B');
  assert.equal(w.text('val-B'), 'B = 2/6');
  sameData(w.done, ['same-num']);
  // task "equal": B must stop where A = 2/3 stops, with B not written 2/3 itself
  w.press('numUp-B');                                              // 3/6 = 1/2
  assert.equal(w.text('cmp').replace(/\s+/g, ' '), '2/3 > 3/6');
  sameData(w.done, ['same-num']);
  w.press('numUp-B');                                              // 4/6
  assert.equal(w.text('val-B'), 'B = 4/6');
  sameData(w.done, ['same-num', 'equal']);
  assert.equal(w.text('cmp').replace(/\s+/g, ' '), '2/3 = 4/6');
  assert.match(w.text('readout'), /Nhân chéo: 2 · 6 = 12 và 3 · 4 = 12 \(bằng nhau\)/);
  assert.match(w.text('readout'), /Cross products: 2 · 6 = 12 and 3 · 4 = 12 \(equal\)/);
  assert.equal(w.end('A'), w.end('B'), 'both shaded parts stop at the same place');
  // task "reduce": press Simplify on 4/6
  w.press('reduce-B');
  assert.equal(w.text('val-B'), 'B = 2/3');
  sameData(w.done, ['same-num', 'equal', 'reduce']);
  assert.match(w.text('msg'), /ƯCLN = 2: 4\/6 = 2\/3/);
  assert.match(w.text('msg'), /GCD 2: 4\/6 = 2\/3/);
  assert.match(w.text('msg'), /Đây là phân số tối giản/);
  // task "sign": top and bottom times −1
  w.press('negate-A');
  assert.equal(w.text('val-A'), 'A = ' + MINUS + '2/' + MINUS + '3');
  sameData([...new Set(w.done)], ['same-num', 'equal', 'reduce', 'sign']);   // −2/−3 is written differently from 2/3 and equal to it: "equal" repeats, harmlessly
  assert.match(w.text('msg'), /Nhân cả tử và mẫu với −1: 2\/3 = −2\/−3/);
  assert.equal(w.end('A'), w.end('B'), 'the bar does not move');
  // task "same-num": A = 2/3, B = 2/5 (preset)
  w.press('preset-1');
  assert.equal(w.text('val-A'), 'A = 2/3'); assert.equal(w.text('val-B'), 'B = 2/5');
  sameData([...new Set(w.done)].sort(), ['equal', 'reduce', 'same-num', 'sign']);
  steps.explore.tasks.forEach((t) => assert.ok(w.done.includes(t.id), 'task ' + t.id + ' ticked'));
});

test('widget: each task can also be done on its own, and not by accident', () => {
  const fresh = (...pressed) => { const w = mount(); pressed.forEach((p) => w.press(p)); return w.done; };
  sameData(fresh('negate-B'), ['sign']);
  sameData(fresh('times2-B'), ['same-num']);                // 1/6 -> 2/12: top 2 like A, still not equal to 2/3
  sameData(fresh('preset-0'), ['equal']);                   // 2/3 ; 4/6
  sameData(fresh('preset-1'), ['same-num']);
  sameData(fresh('preset-2'), []);                          // 2/3 ; 3/4
  sameData(fresh('preset-3'), ['equal']);                   // −2/5 ; 2/−5
  sameData(fresh('preset-4'), []);
  sameData(fresh('times2-A', 'reduce-A'), ['reduce']);      // A: 2/3 -> 4/6 -> 2/3
  // reduce on a fraction already in lowest terms does nothing
  sameData(fresh('reduce-A'), []);
  // identical fractions are not an "equal" success: B = 2/3 written the same as A
  const w = mount();
  w.press('numUp-B'); w.press('numUp-B'); w.press('numUp-B'); w.press('reduce-B');
  sameData(w.done.filter((x) => x === 'equal').length, 1);
  const v = mount();
  v.press('preset-2'); v.press('numUp-B');                          // 2/3 ; 4/4: nothing to tick
  sameData(v.done, []);
});

test('widget: the quick pairs, the bars on the number line and the readout agree with the maths', () => {
  const presets = [[[2, 3], [4, 6]], [[2, 3], [2, 5]], [[2, 3], [3, 4]], [[-2, 5], [2, -5]], [[5, 3], [7, 4]]];
  presets.forEach(([A, B], i) => {
    const w = mount();
    w.press('preset-' + i);
    assert.equal(w.text('val-A'), 'A = ' + m.fmt(A[0], A[1]));
    assert.equal(w.text('val-B'), 'B = ' + m.fmt(B[0], B[1]));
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
    assert.equal(w.text('cmp').replace(/\s+/g, ' '), `${m.fmt(A[0], A[1])} ${c < 0 ? '<' : c > 0 ? '>' : '='} ${m.fmt(B[0], B[1])}`);
    assert.equal(c === 0, Math.abs(w.end('A') - w.end('B')) < 0.01, 'equal exactly when the bars end at the same place');
  });
});

test('widget: the readout for −2/5 ; 2/−5 and 5/3 ; 7/4 (negatives, common denominator, mixed numbers)', () => {
  const w = mount();
  w.press('preset-3');
  let r = w.text('readout');
  assert.match(r, /Nhân chéo: \(−2\) · \(−5\) = 10 và 5 · 2 = 10 \(bằng nhau\)/);
  assert.match(r, /Cross products: \(−2\) · \(−5\) = 10 and 5 · 2 = 10 \(equal\)/);
  assert.match(r, /mẫu chung 5: −2\/5 và −2\/5, so hai tử −2 và −2/);
  assert.match(w.text('msg'), /bằng nhau/);
  assert.match(w.text('msg'), /fractions are equal/);
  w.press('preset-4');
  r = w.text('readout');
  assert.match(r, /mẫu chung 12: 20\/12 và 21\/12, so hai tử 20 và 21/);
  assert.match(r, /A = 5\/3 = 1 2\/3 \(hỗn số: 1 và 2\/3\)/);
  assert.match(r, /B = 7\/4 = 1 3\/4 \(hỗn số: 1 và 3\/4\)/);
  assert.match(r, /A = 5\/3 = 1 2\/3 \(mixed number: 1 and 2\/3\)/);
  assert.match(w.text('msg'), /B lớn hơn/);
  assert.match(w.text('msg'), /B is greater/);
  assert.equal(w.text('cmp').replace(/\s+/g, ' '), '5/3 < 7/4');
  w.press('preset-1');
  assert.match(w.text('msg'), /Cùng tử 2.*A lớn hơn/);
  assert.match(w.text('msg'), /Same top 2.*A is greater/);
  w.press('preset-2');
  assert.match(w.text('readout'), /mẫu chung 12: 8\/12 và 9\/12, so hai tử 8 và 9/);
  assert.match(w.text('msg'), /B lớn hơn.*Quy đồng/);
  // Simplify message for 4/6 and the text after times 2
  w.press('preset-0');
  w.press('times2-A');
  assert.equal(w.text('val-A'), 'A = 4/6');
  assert.match(w.text('msg'), /Mỗi ô bị cắt đôi/);
  assert.match(w.text('msg'), /Each cell is cut in two/);
});

test('widget: every shown text uses the minus sign U+2212 for negative numbers, in both languages', () => {
  const w = mount();
  for (const p of ['preset-3', 'preset-4']) w.press(p);
  w.press('preset-3');
  w.press('negate-A');
  const everything = [w.text('val-A'), w.text('val-B'), w.text('cmp'), w.text('readout'), w.text('msg')].join(' | ');
  assert.match(everything, /−/);
  assert.doesNotMatch(everything, /(^|[\s(\/])-\d/, 'no hyphen used as a minus sign');
  assert.doesNotMatch(everything, /undefined|NaN/);
  // every text node of the whole widget (labels, buttons, quick pairs)
  const texts = findAll(w.host, () => true).filter((n) => n.tag !== 'svg').map((n) => n.attrs['aria-label'] || '').join(' ');
  assert.doesNotMatch(texts, /(^|[\s(\/])-\d/);
  const buttons = findAll(w.host, (n) => n.tag === 'button').map((b) => b.textContent);
  assert.ok(buttons.some((t) => t.includes('× (−1) cả hai')) && buttons.some((t) => t.includes('× (−1) both')));
  assert.ok(buttons.some((t) => t.includes('Rút gọn')) && buttons.some((t) => t.includes('Simplify')));
  assert.ok(buttons.includes(MINUS + '2/5 ; 2/' + MINUS + '5'), 'quick pair −2/5 ; 2/−5');
  assert.equal(buttons.filter((t) => / ; /.test(t)).length, 5, 'five quick pairs');
});

test('widget: the number line labels run from −2 to 2 with the minus sign', () => {
  const w = mount();
  const labels = findAll(w.host, (n) => n.tag === 'text' && /^[−]?\d$/.test(n.textContent)).map((n) => n.textContent).filter((t) => t !== 'A' && t !== 'B');
  sameData(labels, [MINUS + '2', MINUS + '1', '0', '1', '2']);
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
    w.press(mv + '-' + tag);
    const after = frac(w.text('val-' + tag).replace(/^[AB] = /, ''));
    const label = `${p} ${tag} ${mv} from ${before}`;
    if (!allowed) { sameData(after, f0, label + ': disabled button does nothing'); continue; }
    assert.ok(m.fits(after[0], after[1]), label + ': still inside the lab');
    if (['times2', 'negate', 'reduce'].includes(mv)) assert.ok(eq(f0, after), label + ': same value');
    const cells = w.cells(tag);
    assert.equal(cells.filter((c) => c.on).length, Math.abs(after[0]), label + ': shaded cells');
    assert.ok(Math.abs(w.end(tag) - (ZERO + U * after[0] / after[1])) < 0.01, label + ': marker');
  }
});
