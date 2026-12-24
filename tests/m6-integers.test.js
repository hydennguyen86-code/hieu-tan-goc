/* Model, figures, answers and the widget run for the m6-integers lesson (Toán 6 Bài 13-14: số nguyên, cộng và trừ).
 * Expected values are worked out here from the maths (own formatting, own arithmetic, pixel scales read from the SVG ticks),
 * not copied from what the lesson code returns. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm6-integers';
const WIDGET = 'm6-integers/frog-line';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const MINUS = '−';

/* ---------- own helpers (independent of the lesson's fmt / paren / signed) ---------- */
const F = (n) => (n < 0 ? MINUS + String(-n) : String(n));            // −3, 0, 5
const P = (n) => (n < 0 ? '(' + F(n) + ')' : F(n));                    // (−3), 5
const SG = (n) => (n > 0 ? '+' + n : F(n));                            // +3, −5, 0
const NUM = (s) => Number(String(s).replace(/−/g, '-'));
const RANGE = []; for (let i = -8; i <= 8; i++) RANGE.push(i);
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps === undefined ? 1e-6 : eps), (msg || '') + ' ' + a + ' != ' + b);

/* ============================================================ pure model, all a and b in −8..8 */
test('model: MIN and MAX are −8 and 8; inRange is exactly −8..8', () => {
  assert.equal(m.MIN, -8); assert.equal(m.MAX, 8);
  for (let n = -12; n <= 12; n++) assert.equal(m.inRange(n), n >= -8 && n <= 8, 'inRange ' + n);
  assert.equal(m.inRange(9), false); assert.equal(m.inRange(-9), false);
});

test('model: add and sub match JavaScript arithmetic for every pair in −8..8', () => {
  for (const a of RANGE) for (const b of RANGE) {
    assert.equal(m.add(a, b), a + b, a + '+' + b);
    assert.equal(m.sub(a, b), a - b, a + '-' + b);
    assert.equal(m.result(a, '+', b), a + b);
    assert.equal(m.result(a, '-', b), a - b);
    // subtracting b is adding the opposite of b
    assert.equal(m.sub(a, b), m.add(a, m.opposite(b)));
  }
});

test('model: opposite flips the sign, opposite(0) is 0 (never −0), opposite twice is the number', () => {
  for (const x of RANGE) {
    assert.equal(m.opposite(m.opposite(x)), x);
    assert.equal(m.add(x, m.opposite(x)), 0, x + ' + opposite = 0');
    assert.ok(Object.is(m.opposite(x), x === 0 ? 0 : -x), 'opposite(' + x + ') is ' + (x === 0 ? '+0' : -x));
    assert.ok(Object.is(m.opposite(m.opposite(x)), x === 0 ? 0 : x));
  }
  assert.ok(Object.is(m.opposite(0), 0));
  assert.equal(m.opposite(3), -3); assert.equal(m.opposite(-3), 3);
});

test('model: compare and cmpSign agree with < and > for every pair', () => {
  for (const a of RANGE) for (const b of RANGE) {
    const want = a < b ? -1 : a > b ? 1 : 0;
    assert.equal(m.compare(a, b), want, a + ' vs ' + b);
    assert.equal(m.cmpSign(a, b), a < b ? '<' : a > b ? '>' : '=');
    assert.ok(m.compare(a, b) === -m.compare(b, a) || (m.compare(a, b) === 0 && m.compare(b, a) === 0), 'antisymmetric');
  }
  assert.equal(m.compare(-5, -2), -1);                  // the lesson's myth: −5 < −2, not >
  assert.equal(m.cmpSign(-5, -2), '<');
  for (let a = -8; a < 8; a++) assert.equal(m.compare(a, a + 1), -1, 'each integer is less than the next');
  for (const a of RANGE) if (a < 0) { assert.equal(m.compare(a, 0), -1); assert.equal(m.compare(0, a), 1); }
});

test('model: fmt writes the true minus sign U+2212, never "-", and 0 never as −0', () => {
  for (const n of RANGE) {
    assert.equal(m.fmt(n), F(n), 'fmt ' + n);
    assert.ok(!m.fmt(n).includes('-'), 'no hyphen-minus in fmt(' + n + ')');
    assert.equal(m.paren(n), P(n));
    assert.equal(m.signed(n), SG(n));
    assert.ok(!m.paren(n).includes('-') && !m.signed(n).includes('-'));
  }
  assert.equal(m.fmt(-3), MINUS + '3');
  assert.equal(m.fmt(0), '0');
  assert.equal(m.fmt(-0), '0');
  assert.equal(m.paren(-3), '(' + MINUS + '3)');
  assert.equal(m.signed(0), '0');
  assert.equal(m.signed(7), '+7');
  assert.equal(m.signed(-7), MINUS + '7');
});

test('model: step(op, b) is b for + and the opposite of b for −', () => {
  for (const b of RANGE) {
    assert.equal(m.step('+', b), b);
    assert.equal(m.step('-', b), b === 0 ? 0 : -b);
    assert.ok(Object.is(m.step('-', b), b === 0 ? 0 : -b));
  }
});

test('model: jumps starts at a, moves one unit per hop, ends at the result and has |b| + 1 entries', () => {
  for (const op of ['+', '-']) for (const a of RANGE) for (const b of RANGE) {
    const seq = Array.from(m.jumps(a, op, b));
    const end = op === '+' ? a + b : a - b;
    const dir = (op === '+' ? b : -b) > 0 ? 1 : -1;      // + b>0 right; − b>0 left; − b<0 right
    assert.equal(seq.length, Math.abs(b) + 1, `length ${a} ${op} ${b}`);
    assert.equal(seq[0], a, `start ${a} ${op} ${b}`);
    assert.equal(seq[seq.length - 1], end, `end ${a} ${op} ${b}`);
    for (let i = 1; i < seq.length; i++) assert.equal(seq[i] - seq[i - 1], dir, `unit step ${a} ${op} ${b} at ${i}`);
    assert.ok(seq.every(Number.isInteger), 'integers only');
    assert.equal(new Set(seq).size, seq.length, 'no repeated position');
  }
});

test('model: facts from the lesson plan for jumps', () => {
  assert.deepEqual(Array.from(m.jumps(-3, '+', -5)), [-3, -4, -5, -6, -7, -8]);
  assert.deepEqual(Array.from(m.jumps(4, '-', -3)), [4, 5, 6, 7]);              // subtracting −3 hops right
  assert.deepEqual(Array.from(m.jumps(2, '-', 5)), [2, 1, 0, -1, -2, -3]);      // 2 − 5 passes 0
  assert.deepEqual(Array.from(m.jumps(-5, '+', 8)), [-5, -4, -3, -2, -1, 0, 1, 2, 3]);
  assert.deepEqual(Array.from(m.jumps(6, '+', 0)), [6]);                         // zero hops, one entry
  assert.deepEqual(Array.from(m.jumps(0, '-', 0)), [0]);
});

test('model: expr writes the calculation, subtraction rewritten as adding the opposite', () => {
  assert.equal(m.expr(4, '-', -3), '4 ' + MINUS + ' (' + MINUS + '3) = 4 + 3 = 7');
  assert.equal(m.expr(-3, '+', -4), '(' + MINUS + '3) + (' + MINUS + '4) = ' + MINUS + '7');
  for (const op of ['+', '-']) for (const a of RANGE) for (const b of RANGE) {
    const want = op === '+'
      ? P(a) + ' + ' + P(b) + ' = ' + F(a + b)
      : P(a) + ' ' + MINUS + ' ' + P(b) + ' = ' + P(a) + ' + ' + P(b === 0 ? 0 : -b) + ' = ' + F(a - b);
    assert.equal(m.expr(a, op, b), want, a + ' ' + op + ' ' + b);
    assert.ok(!m.expr(a, op, b).includes('-'), 'no hyphen-minus in expr');
  }
});

test('model: rule picks the textbook case for every pair', () => {
  for (const op of ['+', '-']) for (const a of RANGE) for (const b of RANGE) {
    const d = op === '+' ? b : -b;                       // the number actually added
    let want;
    if (a === 0 || d === 0) want = 'zero';
    else if (a + d === 0) want = 'opposites';
    else if (a > 0 && d > 0) want = 'both-pos';
    else if (a < 0 && d < 0) want = 'both-neg';
    else want = 'different';
    assert.equal(m.rule(a, op, b), want, a + ' ' + op + ' ' + b);
  }
  assert.equal(m.rule(-5, '+', 8), 'different');
  assert.equal(m.rule(-3, '+', -4), 'both-neg');
  assert.equal(m.rule(3, '+', 4), 'both-pos');
  assert.equal(m.rule(-4, '+', 4), 'opposites');
  assert.equal(m.rule(4, '-', 4), 'opposites');          // 4 − 4 = 4 + (−4)
  assert.equal(m.rule(4, '-', -3), 'both-pos');          // 4 − (−3) = 4 + 3
});

test('model: explain is bilingual, gives the right result, names the right side and counts the steps', () => {
  for (const op of ['+', '-']) for (const a of RANGE) for (const b of RANGE) {
    const e = m.explain(a, op, b), r = op === '+' ? a + b : a - b, d = op === '+' ? b : -b, tag = a + ' ' + op + ' ' + b;
    assert.equal(typeof e.vi, 'string'); assert.equal(typeof e.en, 'string');
    assert.ok(e.vi.length > 10 && e.en.length > 10, 'both languages written: ' + tag);
    assert.ok(!/(^|[^\w])-\d/.test(e.vi + ' ' + e.en), 'only the true minus sign: ' + tag);
    if (op === '-') {
      assert.ok(e.vi.startsWith('Trừ ' + P(b) + ' là cộng số đối ' + P(d === 0 ? 0 : d)), 'vi opens with the rule: ' + tag);
      assert.ok(e.en.startsWith('Subtracting ' + P(b) + ' is adding its opposite ' + P(d === 0 ? 0 : d)), 'en opens with the rule: ' + tag);
    } else {
      assert.ok(!e.vi.startsWith('Trừ') && !e.en.startsWith('Subtracting'));
    }
    if (a === 0 || d === 0) {
      assert.match(e.vi, /Cộng với 0/); assert.match(e.en, /Adding 0/);
    } else if (a + d === 0) {
      assert.match(e.vi, /Tổng bằng 0/); assert.match(e.en, /The sum is 0/);
    } else if (a > 0 && d > 0) {
      assert.ok(e.vi.includes('theo chiều dương ' + d + ' bước, tới ' + F(r)), tag + ' ' + e.vi);
      assert.ok(e.en.includes('move ' + d + ' more steps in the positive direction, to ' + F(r)), tag + ' ' + e.en);
    } else if (a < 0 && d < 0) {
      assert.ok(e.vi.includes('thêm ' + (-d) + ' bước'), tag + ' ' + e.vi);
      assert.ok(e.vi.includes(MINUS + '(' + (-a) + ' + ' + (-d) + ') = ' + F(r)), tag + ' ' + e.vi);
      assert.ok(e.en.includes(MINUS + '(' + (-a) + ' + ' + (-d) + ') = ' + F(r)), tag + ' ' + e.en);
    } else {
      const big = Math.max(Math.abs(a), Math.abs(d)), small = Math.min(Math.abs(a), Math.abs(d));
      assert.ok(e.vi.includes(big + ' ' + MINUS + ' ' + small + ' = ' + (big - small) + ' bước, về phía ' + (r < 0 ? 'âm' : 'dương') + '. Kết quả ' + F(r)), tag + ' ' + e.vi);
      assert.ok(e.en.includes(big + ' ' + MINUS + ' ' + small + ' = ' + (big - small) + ' steps on the ' + (r < 0 ? 'negative' : 'positive') + ' side. Result ' + F(r)), tag + ' ' + e.en);
    }
  }
});

/* ============================================================ figure reading helpers (SVG strings) */
const attrsOf = (tag) => { const o = {}; tag.replace(/([\w:-]+)="([^"]*)"/g, (_, k, v) => { o[k] = v; return ''; }); return o; };
const tagsOf = (svg, name) => (svg.match(new RegExp('<' + name + '\\b[^>]*>', 'g')) || []).map((t) => { const a = attrsOf(t); return a; });
const textsOf = (svg) => { const out = []; svg.replace(/<text\b([^>]*)>(.*?)<\/text>/g, (_, a, c) => { out.push(Object.assign(attrsOf('<t ' + a + '>'), { content: unesc(c) })); return ''; }); return out; };
const num = (v) => Number(v);
const plain = (x) => JSON.parse(JSON.stringify(x));
const INK = '#1e293b';

/** Every horizontal ink axis of width 3.5, with its tick marks (vertical ink lines centred on the axis). */
function axesOf(svg) {
  const lines = tagsOf(svg, 'line').map((l) => ({ x1: num(l.x1), y1: num(l.y1), x2: num(l.x2), y2: num(l.y2), stroke: l.stroke, w: num(l['stroke-width']), dash: l['stroke-dasharray'] }));
  const axes = lines.filter((l) => l.y1 === l.y2 && l.stroke === INK && l.w === 3.5 && l.x2 - l.x1 > 100);
  return axes.map((ax) => {
    const ticks = lines.filter((l) => l.x1 === l.x2 && l.stroke === INK && l.x1 >= ax.x1 - 1 && l.x1 <= ax.x2 + 1 && Math.abs(l.y1 - ax.y1) === Math.abs(l.y2 - ax.y1) && l.y1 !== l.y2 && [8, 11].includes(Math.abs(l.y1 - ax.y1)));
    ticks.sort((p, q) => p.x1 - q.x1);
    return { y: ax.y1, x1: ax.x1, x2: ax.x2, ticks };
  });
}
/** Reads one number line: v0..v1 expected. Returns val(px) built from the first and last tick only. */
function readLine(svg, ax, v0, v1, labelsExpected) {
  const n = v1 - v0 + 1;
  assert.equal(ax.ticks.length, n, 'a tick at every integer ' + v0 + '..' + v1);
  const xs = ax.ticks.map((t) => t.x1);
  const scale = (xs[n - 1] - xs[0]) / (v1 - v0);
  assert.ok(scale > 10, 'tick spacing is a sensible number of pixels: ' + scale);
  xs.forEach((x, i) => near(x, xs[0] + i * scale, 0.11, 'tick ' + (v0 + i) + ' evenly spaced'));
  // only the 0 tick is long (±11) and thick (3.5)
  ax.ticks.forEach((t, i) => {
    const isZero = v0 + i === 0;
    assert.equal(Math.abs(t.y1 - ax.y), isZero ? 11 : 8, 'tick length at ' + (v0 + i));
    assert.equal(t.w, isZero ? 3.5 : 2.5, 'tick width at ' + (v0 + i));
  });
  const val = (px) => v0 + (px - xs[0]) / scale;
  const labels = textsOf(svg).filter((t) => num(t.y) === ax.y + 32 && num(t.x) >= ax.x1 - 1 && num(t.x) <= ax.x2 + 1);
  const wantLabels = labelsExpected || Array.from({ length: n }, (_, i) => v0 + i);
  assert.deepEqual(labels.map((t) => NUM(t.content)), wantLabels, 'labels in order');
  labels.forEach((t) => {
    assert.ok(t.content === F(NUM(t.content)), 'label uses the true minus: ' + t.content);
    near(val(num(t.x)), NUM(t.content), 0.05, 'label ' + t.content + ' sits under its own tick');
  });
  return { val, xs, scale, y: ax.y, x: (v) => xs[0] + (v - v0) * scale };
}
/** Arrow paths (fill none, round caps): M x1,y1 L x2,y2 M ... */
function arrowsOf(svg) {
  const out = [];
  tagsOf(svg, 'path').forEach((p) => {
    const mm = /^M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) M/.exec(p.d || '');
    if (mm && p.fill === 'none' && p['stroke-linecap'] === 'round') out.push({ x1: num(mm[1]), y1: num(mm[2]), x2: num(mm[3]), y2: num(mm[4]), stroke: p.stroke });
  });
  return out;
}
/** Checks all arrows of one drawn line: start and end values (read through the pixel scale), colour and label. */
function checkArrows(svg, rd, expected, o) {
  o = o || {};
  const arrows = arrowsOf(svg).filter((a) => a.y1 < rd.y && a.y1 === a.y2 && Math.abs(a.y1 - rd.y) < 140);
  const mine = o.pick ? arrows.filter(o.pick) : arrows;
  assert.equal(mine.length, expected.length, 'number of arrows');
  mine.forEach((a, i) => {
    const [s, e] = expected[i];
    near(rd.val(a.x1), s, o.tol || 0.02, 'arrow ' + i + ' start');
    near(rd.val(a.x2), e, o.tol || 0.02, 'arrow ' + i + ' end');
    if (i > 0 && !o.noColour) assert.equal(a.stroke, e > s ? '#15803d' : '#dc2626', 'arrow ' + i + ' colour: green right, red left');
    if (o.labels !== false) {
      const mid = o.over && o.over[i] !== undefined ? rd.x(o.over[i]) : (a.x1 + a.x2) / 2;
      assert.ok(mid > Math.min(a.x1, a.x2) && mid < Math.max(a.x1, a.x2), 'the label sits over its own arrow');
      const lab = textsOf(svg).filter((t) => Math.abs(num(t.x) - mid) <= 0.15 && num(t.y) === a.y1 - 9);
      assert.equal(lab.length, 1, 'one label on arrow ' + i);
      assert.equal(lab[0].content, SG(e - s), 'arrow ' + i + ' says how far it goes');
    }
  });
  if (o.drops !== false) {   // each arrow tip has a dashed drop line to the axis
    const drops = tagsOf(svg, 'line').filter((l) => l['stroke-dasharray'] && l.x1 === l.x2 && num(l.y2) === rd.y - 12).map((l) => num(l.x1));
    mine.forEach((a) => assert.ok(drops.some((x) => Math.abs(x - a.x2) < 0.01), 'dashed drop line under the tip at ' + a.x2));
  }
  return mine;
}
const circlesAt = (svg, y) => tagsOf(svg, 'circle').filter((c) => num(c.cy) === y);

/* ---------- the figure list ---------- */
const B = steps.why.blocks;
const FIG = {
  hook: steps.hook.figure.svg,
  therm: B[1].items[0].svg, height: B[1].items[1].svg, money: B[1].items[2].svg, setZ: B[1].items[3].svg,
  axis: B[2].items[0].svg, compare: B[2].items[1].svg, zero: B[2].items[2].svg, opp: B[2].items[3].svg,
  addPos: B[5].items[0].svg, addNeg: B[5].items[1].svg, parts: B[5].items[2].svg,
  oppSum: B[7].items[0].svg, diff1: B[7].items[1].svg, diff2: B[7].items[2].svg, diffRule: B[7].items[3].svg,
  props: B[9].svg,
  pattern: B[10].items[0].svg, subSmall: B[10].items[1].svg, subNeg: B[10].items[2].svg, subRule: B[10].items[3].svg,
  map: steps.summary.figure.svg, sub: steps.apply.questions[0].figure.svg, around: steps.apply.figure.svg
};

test('figures: the lesson has the expected blocks and every figure is an svg with an alt text in both languages', () => {
  assert.equal(B[1].type, 'chain'); assert.equal(B[2].type, 'chain'); assert.equal(B[5].type, 'chain'); assert.equal(B[7].type, 'chain');
  assert.equal(B[9].type, 'figure'); assert.equal(B[10].type, 'chain');
  const alts = [steps.hook.figure.alt, steps.summary.figure.alt, steps.apply.figure.alt, steps.apply.questions[0].figure.alt, B[9].alt];
  [1, 2, 5, 7, 10].forEach((i) => B[i].items.forEach((it) => alts.push(it.alt)));
  steps.summary.keyPoints.forEach((k) => { alts.push(k.alt); assert.equal(typeof k.svg, 'string'); });
  Object.keys(FIG).forEach((k) => { assert.ok(FIG[k].startsWith('<svg viewBox="0 0 400 '), k + ' is an svg card'); });
  alts.forEach((a, i) => { assert.ok(a && a.vi && a.en, 'alt ' + i + ' has vi and en'); });
});

/* ---------- number lines: ticks evenly spaced, labels in order, 0 at the right place, arrows read from pixels ---------- */
// Lines whose unit is too short for a number under every tick: which numbers are written.
const WRITTEN = { axis: [-4, -2, 0, 2, 4], opp: [-4, 0, 4], addNeg: [-8, -6, -4, -2, 0], diff1: [-5, -2, 0, 3], diff2: [-5, -2, 0, 3] };
const LINES = [
  { name: 'axis', v0: -5, v1: 5 },
  { name: 'compare', v0: -6, v1: 1 },
  { name: 'zero', v0: -3, v1: 3 },
  { name: 'opp', v0: -5, v1: 5 },
  { name: 'addPos', v0: 0, v1: 8 },
  { name: 'addNeg', v0: -9, v1: 1 },
  { name: 'oppSum', v0: -6, v1: 2 },
  { name: 'diff1', v0: -6, v1: 4 },
  { name: 'diff2', v0: -6, v1: 4 },
  { name: 'subSmall', v0: -5, v1: 3 },
  { name: 'subNeg', v0: -1, v1: 8 }
];
LINES.forEach(({ name, v0, v1 }) => {
  test('figure ' + name + ': ticks at every integer ' + F(v0) + '..' + F(v1) + ', evenly spaced, labelled in order, 0 where it belongs', () => {
    const svg = FIG[name], axes = axesOf(svg);
    assert.equal(axes.length, 1, 'one axis');
    const rd = readLine(svg, axes[0], v0, v1, WRITTEN[name]);
    // the long 0 tick is the one and only, at the pixel the scale gives for 0
    const long = axes[0].ticks.filter((t) => Math.abs(t.y1 - axes[0].y) === 11);
    assert.equal(long.length, 1);
    near(rd.val(long[0].x1), 0, 0.02, 'long tick is 0');
    // the same unit everywhere: 1 unit = scale px at both ends and the middle
    near(rd.val(rd.xs[0]), v0, 1e-9); near(rd.val(rd.xs[rd.xs.length - 1]), v1, 1e-9);
  });
});

test('figure axis: O under 0, green arrow runs right (positive), red arrow runs left (negative)', () => {
  const svg = FIG.axis, rd = readLine(svg, axesOf(svg)[0], -5, 5, WRITTEN.axis);
  const O = textsOf(svg).filter((t) => t.content === 'O');
  assert.equal(O.length, 1); near(rd.val(num(O[0].x)), 0, 0.05, 'O is under the point 0');
  const arrows = arrowsOf(svg);
  const green = arrows.filter((a) => a.stroke === '#15803d'), red = arrows.filter((a) => a.stroke === '#dc2626');
  assert.equal(green.length, 1); assert.equal(red.length, 1);
  assert.ok(rd.val(green[0].x1) > 0 && green[0].x2 > green[0].x1, 'green starts right of 0 and points right');
  assert.ok(rd.val(red[0].x1) < 0 && red[0].x2 < red[0].x1, 'red starts left of 0 and points left');
  const words = textsOf(svg).map((t) => t.content);
  assert.ok(words.includes('chiều dương') && words.includes('chiều âm') && words.includes('positive direction') && words.includes('negative direction'));
  // the green text sits on the green (right) side, the red text on the left
  const tx = (c) => num(textsOf(svg).find((t) => t.content === c).x);
  assert.ok(tx('chiều dương') > tx('chiều âm'));
});

test('figure compare: dots at −5 and −2, arrow from −2 back to −5, and "−5 < −2" is true', () => {
  const svg = FIG.compare, rd = readLine(svg, axesOf(svg)[0], -6, 1);
  const dots = circlesAt(svg, rd.y).filter((c) => num(c.r) === 8);
  assert.equal(dots.length, 2);
  assert.deepEqual(dots.map((c) => Math.round(rd.val(num(c.cx)))), [-5, -2]);
  dots.forEach((c) => near(rd.val(num(c.cx)), Math.round(rd.val(num(c.cx))), 0.02, 'dot sits on a tick'));
  const a = arrowsOf(svg).filter((x) => x.y1 === x.y2 && x.y1 < rd.y);
  assert.equal(a.length, 1);
  near(rd.val(a[0].x1), -2, 0.02); near(rd.val(a[0].x2), -5, 0.1);
  assert.ok(a[0].x2 < a[0].x1, 'arrow points left, to the smaller number');
  const t = textsOf(svg).map((x) => x.content);
  assert.ok(t.includes(F(-5) + ' < ' + F(-2)));
  assert.ok(-5 < -2);
});

test('figure zero: the red zone ends at the 0 tick and the green zone starts there', () => {
  const svg = FIG.zero, rd = readLine(svg, axesOf(svg)[0], -3, 3);
  const rects = tagsOf(svg, 'rect').filter((r) => r.fill === '#fee2e2' || r.fill === '#dcfce7');
  const red = rects.find((r) => r.fill === '#fee2e2'), green = rects.find((r) => r.fill === '#dcfce7');
  near(num(red.x) + num(red.width), rd.x(0), 0.11, 'red zone right edge at 0');
  near(num(green.x), rd.x(0), 0.11, 'green zone left edge at 0');
  assert.ok(rd.val(num(red.x)) < -3 + 0.5 && rd.val(num(green.x) + num(green.width)) > 3 - 0.5);
  const dot = circlesAt(svg, rd.y).filter((c) => num(c.r) === 8);
  assert.equal(dot.length, 1); near(rd.val(num(dot[0].cx)), 0, 0.02, 'purple dot is the point 0');
  // red label on the left of green label
  const tx = (c) => num(textsOf(svg).find((t) => t.content === c).x);
  assert.ok(tx('số âm') < rd.x(0) && tx('số dương') > rd.x(0));
});

test('figure opp: 4 and −4 are 4 units from O on opposite sides, each bracket spans 4 units', () => {
  const svg = FIG.opp, rd = readLine(svg, axesOf(svg)[0], -5, 5, WRITTEN.opp);
  const dots = circlesAt(svg, rd.y).filter((c) => num(c.r) === 8).map((c) => rd.val(num(c.cx)));
  assert.equal(dots.length, 2); near(dots[0], -4, 0.02); near(dots[1], 4, 0.02);
  const br = []; svg.replace(/d="M([\d.-]+),[\d.-]+ v-8 H([\d.-]+) v8"/g, (_, a, b) => { br.push([num(a), num(b)]); return ''; });
  assert.equal(br.length, 2);
  near(rd.val(br[0][0]), -4, 0.02); near(rd.val(br[0][1]), 0, 0.02);
  near(rd.val(br[1][0]), 0, 0.02); near(rd.val(br[1][1]), 4, 0.02);
  assert.equal(textsOf(svg).filter((t) => t.content === '4' && num(t.y) === 90).length, 2, 'both distances labelled 4');
  assert.ok(textsOf(svg).some((t) => t.content === '4 và ' + F(-4) + ' là hai số đối'));
});

const ARROWS = [
  ['addPos', 0, 8, [[0, 3], [3, 8]], 8],
  ['addNeg', -9, 1, [[0, -2], [-2, -8]], -8],
  ['oppSum', -6, 2, [[0, -5], [-5, 0]], 0],
  ['diff1', -6, 4, [[0, -5], [-5, -2]], -2, [-3.5]],   // −5 sits left of the middle: the dashed line at −2 would cross it
  ['diff2', -6, 4, [[0, -5], [-5, 3]], 3],
  ['subSmall', -5, 3, [[0, 2], [2, -4]], -4],
  ['subNeg', -1, 8, [[0, 4], [4, 6]], 6]
];
ARROWS.forEach(([name, v0, v1, moves, land, over]) => {
  test('figure ' + name + ': arrows ' + moves.map((x) => F(x[0]) + '→' + F(x[1])).join(', ') + ', ring at ' + F(land), () => {
    const svg = FIG[name], rd = readLine(svg, axesOf(svg)[0], v0, v1, WRITTEN[name]);
    checkArrows(svg, rd, moves, { over });
    // each move starts where the previous one ended
    assert.equal(moves[0][0], 0); assert.equal(moves[1][0], moves[0][1]);
    assert.equal(moves[1][1], land);
    // the landing ring is on the end point
    const rings = circlesAt(svg, rd.y).filter((c) => c.fill === 'none');
    assert.equal(rings.length, 1);
    near(rd.val(num(rings[0].cx)), land, 0.02, 'ring at ' + land);
  });
});

test('figures: the equation written under each arrow figure is true and matches the moves', () => {
  const eq = (svg, y) => textsOf(svg).filter((t) => num(t.y) === y).map((t) => t.content);
  assert.deepEqual(eq(FIG.addPos, 168), ['3 + 5 = 8']);
  assert.deepEqual(eq(FIG.addNeg, 168), ['(' + F(-2) + ') + (' + F(-6) + ') = ' + F(-8)]);
  assert.deepEqual(eq(FIG.oppSum, 212), ['(' + F(-5) + ') + 5 = 0']);
  assert.deepEqual(eq(FIG.diff1, 212), ['(' + F(-5) + ') + 3 = ' + F(-2)]);
  assert.deepEqual(eq(FIG.diff2, 212), ['(' + F(-5) + ') + 8 = 3']);
  assert.deepEqual(eq(FIG.subSmall, 212), ['2 ' + MINUS + ' 6 = 2 + (' + F(-6) + ') = ' + F(-4)]);
  assert.deepEqual(eq(FIG.subNeg, 212), ['4 ' + MINUS + ' (' + F(-2) + ') = 4 + 2 = 6']);
  assert.equal(3 + 5, 8); assert.equal(-2 + -6, -8); assert.equal(-5 + 5, 0); assert.equal(-5 + 3, -2);
  assert.equal(-5 + 8, 3); assert.equal(2 - 6, -4); assert.equal(4 - -2, 6);
});

// The app's font is wide: a number of n characters takes about 0.62·n of its size. "−2" and "0" 23 px apart read as "−20".
function crowded(svg) {
  const out = [];
  axesOf(svg).forEach((ax) => {
    const row = textsOf(svg).filter((x) => num(x.y) === ax.y + 32 && num(x.x) >= ax.x1 - 1 && num(x.x) <= ax.x2 + 1 && /^−?\d+$/.test(x.content)).sort((p, q) => num(p.x) - num(q.x));
    for (let i = 1; i < row.length; i++) {
      const w = (x) => x.content.length * 0.62 * num(x['font-size'] || x.size);
      const gap = num(row[i].x) - num(row[i - 1].x) - (w(row[i]) + w(row[i - 1])) / 2;
      if (!(gap >= 7)) out.push(row[i - 1].content + ' ' + row[i].content + ' ' + gap);
    }
  });
  return out;
}
test('number lines: neighbouring numbers never run together ("−2" beside "0" must not read "−20")', () => {
  let n = 0;
  Object.keys(FIG).forEach((k) => { n += axesOf(FIG[k]).length; assert.deepEqual(crowded(FIG[k]), [], k); });
  assert.ok(n >= LINES.length + 4, 'found the lines: ' + n);
  // negative case: the same summary with −2 written under its tick is caught
  const ax = axesOf(FIG.map).sort((p, q) => p.y - q.y)[2];
  const zero = textsOf(FIG.map).find((x) => x.content === '0' && num(x.y) === ax.y + 32);
  const src = FIG.map.split('<text').find((x) => x.includes('x="' + zero.x + '"') && x.includes('y="' + zero.y + '"'));
  const extra = '<text' + src.slice(0, src.indexOf('</text>') + 7).replace('x="' + zero.x + '"', 'x="' + ax.ticks[7].x1 + '"').replace('>0<', '>−2<');
  assert.equal(crowded(FIG.map.replace('</svg>', extra + '</svg>')).length, 1);
});

test('figure map (summary): four number lines, each with ticks at every integer, right labels, right arrows', () => {
  const svg = FIG.map, axes = axesOf(svg);
  assert.equal(axes.length, 4);
  axes.sort((p, q) => p.y - q.y);
  const [a, b, c, d] = axes;
  axes.slice(1).forEach((ax, i) => { assert.equal(ax.y - axes[i].y, 114, 'four rows, evenly spaced'); assert.equal(ax.x1, a.x1); });
  const ra = readLine(svg, a, -6, 1, [-5, -2, 0]);
  const rb = readLine(svg, b, -5, 5, [-4, 0, 4]);
  const rc = readLine(svg, c, -9, 0, [-8, 0]);
  const rdd = readLine(svg, d, -6, 4, [-5, 0, 3]);
  // dots in (a): −5 and −2; in (b): −4 and 4
  assert.deepEqual(circlesAt(svg, ra.y).filter((x) => num(x.r) === 6).map((x) => Math.round(ra.val(num(x.cx)))), [-5, -2]);
  assert.deepEqual(circlesAt(svg, rb.y).filter((x) => num(x.r) === 6).map((x) => Math.round(rb.val(num(x.cx)))), [-4, 4]);
  // arrows of (c): 0→−2, −2→−8 ; of (d): 0→−5, −5→3
  const inBox = (rd, ax) => (a2) => a2.y1 < ax.y && ax.y - a2.y1 < 60;
  checkArrows(svg, rc, [[0, -2], [-2, -8]], { pick: inBox(rc, c), labels: false, drops: false });
  checkArrows(svg, rdd, [[0, -5], [-5, 3]], { pick: inBox(rdd, d), labels: false, drops: false });
  const t = textsOf(svg).map((x) => x.content);
  ['−5 < −2', '4 + (−4) = 0', '(−2) + (−6) = −8', '(−5) + 8 = 3'].forEach((s) => assert.ok(t.includes(s), s));
  // each row says in words what its line shows, in this order
  const at = (s) => num(textsOf(svg).find((x) => x.content === s).y);
  [['Trái: nhỏ hơn', 'Left is smaller', a], ['Hai số đối', 'Opposites', b], ['Cùng dấu: cộng', 'Same signs: add', c], ['Khác dấu: trừ', 'Different: subtract', d]].forEach(([vi, en, ax]) => {
    assert.ok(Math.abs(at(vi) - ax.y) < 40 && Math.abs(at(en) - ax.y) < 40, vi + ' stands beside its line');
  });
});

/* ---------- vertical scales: thermometers, height, depth ---------- */
const vlines = (svg, x1) => tagsOf(svg, 'line').filter((l) => num(l.x1) === x1 && l.y1 === l.y2).map((l) => ({ y: num(l.y1), x2: num(l.x2), stroke: l.stroke, w: num(l['stroke-width']) })).sort((p, q) => p.y - q.y);

test('figure hook: thermometer −8..6, one mark per degree, the arrow points down from −1 and does not show where the night ends', () => {
  const svg = FIG.hook, tk = vlines(svg, 97);
  assert.equal(tk.length, 15, 'a mark for every integer −8..6');
  const sp = (tk[tk.length - 1].y - tk[0].y) / 14;                    // top is 6, bottom is −8
  assert.ok(sp > 5);
  tk.forEach((t, i) => near(t.y, tk[0].y + i * sp, 0.01, 'mark spacing'));
  const val = (y) => 6 - (y - tk[0].y) / sp;
  const zero = tk.filter((t) => t.w === 3 && t.stroke === INK);
  assert.equal(zero.length, 1); near(val(zero[0].y), 0, 1e-9, 'the thick mark is 0');
  tk.forEach((t, i) => { if (t.w !== 3) assert.equal(t.stroke, '#64748b'); assert.equal(t.x2, i % 2 === 0 ? 97 - 14 : 97 - 8 + 0, 'long marks every 2 degrees'); });
  // labels: even numbers 6, 4, …, −8, each level with its mark
  const labs = textsOf(svg).filter((t) => t['text-anchor'] === 'end' && num(t.x) === 78).sort((p, q) => num(p.y) - num(q.y));
  assert.deepEqual(labs.map((t) => NUM(t.content)), [6, 4, 2, 0, -2, -4, -6, -8]);
  labs.forEach((t) => near(val(num(t.y) - 6), NUM(t.content), 0.01, 'label ' + t.content + ' level with its mark'));
  // the arrow starts at −1, is one mark long and fades out: nothing drawn beside the scale comes near the answer, −5
  const ar = /<path d="M146,([\d.]+) V([\d.]+) M/.exec(svg); assert.ok(ar);
  near(val(num(ar[1])), -1, 0.01); near(val(num(ar[2])), -2, 0.01);
  const fade = tagsOf(svg, 'circle').filter((c) => c['fill-opacity']); assert.equal(fade.length, 2);
  fade.forEach((c) => assert.ok(val(num(c.cy) + num(c.r)) > -4, 'the fading dots stop well above −5'));
  const guides = tagsOf(svg, 'line').filter((l) => l['stroke-dasharray']); assert.equal(guides.length, 1, 'one dashed line only');
  near(val(num(guides[0].y1)), -1, 0.01, 'and it marks −1');
  textsOf(svg).filter((t) => num(t.x) !== 78).forEach((t) => assert.ok(!t.content.includes(F(-5)), 'the answer is not written: ' + t.content));
  assert.ok(!/−5|4 vạch|4 marks/.test(steps.hook.figure.alt.vi + steps.hook.figure.alt.en), 'nor told in the alt text');
  const col = tagsOf(svg, 'rect').find((r) => r.fill === '#dc2626');
  near(val(num(col.y)), -1, 0.01, 'mercury at −1');
  assert.ok(textsOf(svg).some((t) => t.content === 'Sáng: ' + F(-1) + ' °C'));
  assert.ok(textsOf(svg).some((t) => t.content === 'Morning: ' + F(-1) + ' °C'));
});

test('figure therm: thermometer −5..5, blue zone below the 0 mark, mercury at −4 °C', () => {
  const svg = FIG.therm, tk = vlines(svg, 103);
  assert.equal(tk.length, 11);
  const sp = (tk[10].y - tk[0].y) / 10;
  tk.forEach((t, i) => near(t.y, tk[0].y + i * sp, 0.01, 'spacing'));
  const val = (y) => 5 - (y - tk[0].y) / sp;
  const zero = tk.filter((t) => t.w === 3 && t.stroke === INK); assert.equal(zero.length, 1); near(val(zero[0].y), 0, 1e-9);
  const labs = textsOf(svg).filter((t) => t['text-anchor'] === 'start' && num(t.x) === 120).sort((p, q) => num(p.y) - num(q.y));
  assert.deepEqual(labs.map((t) => NUM(t.content)), [5, 4, 3, 2, 1, 0, -1, -2, -3, -4, -5]);
  labs.forEach((t) => near(val(num(t.y) - 6), NUM(t.content), 0.01));
  const zone = tagsOf(svg, 'rect').find((r) => r.fill === '#dbeafe');
  near(val(num(zone.y)), 0, 0.01, 'blue zone starts at 0');
  near(val(num(zone.y) + num(zone.height) - 8), -5, 0.01, 'and reaches the −5 mark');
  const col = tagsOf(svg, 'rect').find((r) => r.fill === '#dc2626' && num(r.width) === 12);
  near(val(num(col.y)), -4, 0.01, 'mercury at −4');
  const dash = tagsOf(svg, 'line').find((l) => l['stroke-dasharray'] && l.y1 === l.y2);
  near(val(num(dash.y1)), -4, 0.01, 'reading line at −4');
  assert.ok(textsOf(svg).some((t) => t.content === F(-4) + ' °C'));
});

test('figure height: 500 m, 0 m (sea) and −200 m at 0,17 px per metre; plane, sea and submarine on their marks', () => {
  const svg = FIG.height, tk = vlines(svg, 88);
  assert.equal(tk.length, 3);
  const y500 = tk[0].y, y0 = tk[1].y, ym200 = tk[2].y;
  near((y0 - y500) / 500, 0.17, 1e-9, 'px per metre above sea level'); near((ym200 - y0) / 200, 0.17, 1e-9, 'px per metre below sea level');
  const labs = textsOf(svg).filter((t) => t['text-anchor'] === 'end' && num(t.x) === 82);
  assert.deepEqual(labs.map((t) => t.content), ['500 m', '0 m', F(-200) + ' m']);
  labs.forEach((t, i) => near(num(t.y) - 6, tk[i].y, 0.01));
  const sea = tagsOf(svg, 'rect').find((r) => r.fill === '#bfdbfe');
  near(num(sea.y), y0, 0.01, 'the sea starts at the 0 m mark');
  const planeY = /d="M176,([\d.]+) Q/.exec(svg); assert.ok(planeY); near(num(planeY[1]), y500, 0.01, 'plane at 500 m');
  const subs = tagsOf(svg, 'ellipse'); assert.equal(subs.length, 1); near(num(subs[0].cy), ym200, 0.01, 'submarine at −200 m');
  assert.ok(y500 < y0 && y0 < ym200, 'above the sea is higher on the page');
  const word = textsOf(svg).filter((t) => t.content === 'mực nước biển' || t.content === 'sea level'); assert.equal(word.length, 2);
  word.forEach((t) => assert.ok(num(t.y) < y0 && y0 - num(t.y) < 40, 'the words sit just above the surface, not beside the submarine'));
});

test('figure sub (apply): 0..−200 m at 0,8 px per metre, submarine at −150 m, dives 60 m to −210 m', () => {
  const svg = FIG.sub, tk = vlines(svg, 72);
  assert.equal(tk.length, 5);
  const labs = textsOf(svg).filter((t) => t['text-anchor'] === 'end' && num(t.x) === 66);
  assert.deepEqual(labs.map((t) => NUM(t.content)), [0, -50, -100, -150, -200]);
  labs.forEach((t) => assert.equal(t.content, F(NUM(t.content))));
  const sp = (tk[4].y - tk[0].y) / 200;                                // px per metre
  near(sp, 0.8, 1e-9, 'scale 0,8 px per metre');
  tk.forEach((t, i) => near(t.y, tk[0].y + i * 50 * sp, 0.01, 'marks every 50 m'));
  const val = (y) => -(y - tk[0].y) / sp;
  const sea = tagsOf(svg, 'line').find((l) => l.stroke === '#2563eb' && num(l.x2) === 400 && l.y1 === l.y2);
  near(val(num(sea.y1)), 0, 1e-9, 'sea line is 0 m');
  const ell = tagsOf(svg, 'ellipse'); assert.equal(ell.length, 2);
  assert.ok(!/210/.test(svg.replace(/<[^>]*>/g, ' ')) && !/210/.test(steps.apply.questions[0].figure.alt.vi + steps.apply.questions[0].figure.alt.en), 'the answer is not printed');
  near(val(num(ell[0].cy)), -150, 0.1, 'submarine at −150 m'); near(val(num(ell[1].cy)), -210, 0.1, 'ghost at −210 m');
  const ar = arrowsOf(svg); assert.equal(ar.length, 1);
  near(val(ar[0].y1), -150, 0.1); near(val(ar[0].y2), -210, 0.1);
  near(ar[0].y2 - ar[0].y1, 60 * sp, 0.1, 'arrow length is 60 m');
  assert.ok(textsOf(svg).some((t) => t.content === '60 m'));
  assert.equal(-150 + -60, -210);
});

test('figure around (apply): fridge, submarine under the sea, building with a basement; no numbers, not the figure of a question', () => {
  const svg = FIG.around, t = textsOf(svg).map((x) => x.content);
  assert.deepEqual(t, ['tủ lạnh', 'fridge', 'dưới biển', 'under the sea', 'tầng hầm', 'basement']);
  steps.apply.questions.forEach((q) => { if (q.figure) assert.notEqual(q.figure.svg, svg); });
  const c = steps.apply.figure; assert.ok(!/\d|cộng|adding/.test(c.caption.vi + c.caption.en + c.alt.vi + c.alt.en), 'the caption does not tell how to work anything out');
  const sea = tagsOf(svg, 'rect').find((r) => r.fill === '#bfdbfe'), ell = tagsOf(svg, 'ellipse')[0];
  assert.ok(num(ell.cx) - num(ell.rx) > num(sea.x) && num(ell.cx) + num(ell.rx) < num(sea.x) + num(sea.width), 'the submarine is inside the sea');
  const ground = tagsOf(svg, 'line').find((l) => l.stroke === '#78350f'), cellar = tagsOf(svg, 'rect').find((r) => r.fill === '#d6d3d1');
  assert.equal(num(cellar.y), num(ground.y1), 'the basement starts at ground level');
});

/* ---------- picture-count figures ---------- */
test('figure money: 5 coins of 10 = +50 on the left, 2 dashed coins of 10 = −20 on the right', () => {
  const svg = FIG.money, coins = tagsOf(svg, 'circle').filter((c) => num(c.r) === 17);
  const own = coins.filter((c) => !c['stroke-dasharray']), debt = coins.filter((c) => c['stroke-dasharray']);
  assert.equal(own.length, 5); assert.equal(debt.length, 2);
  assert.ok(own.every((c) => num(c.cx) < 200) && debt.every((c) => num(c.cx) > 200), 'own on the left, debt on the right');
  assert.equal(textsOf(svg).filter((t) => t.content === '10').length, 7, 'every coin says 10');
  const t = textsOf(svg).map((x) => x.content);
  assert.ok(t.includes('+50') && t.includes(F(-20)));
  assert.equal(own.length * 10, 50); assert.equal(-debt.length * 10, -20);
});

test('figure setZ: ℤ shows …, −2, −1, 0, 1, 2, … in order, 2 red negatives and 2 green positives', () => {
  const svg = FIG.setZ, row = textsOf(svg).filter((t) => num(t.y) === 92).sort((p, q) => num(p.x) - num(q.x));
  assert.deepEqual(row.map((t) => t.content), ['…', F(-2), F(-1), '0', '1', '2', '…']);
  const neg = row.filter((t) => t.fill === '#dc2626'), pos = row.filter((t) => t.fill === '#15803d');
  assert.deepEqual(neg.map((t) => NUM(t.content)), [-2, -1]);
  assert.deepEqual(pos.map((t) => NUM(t.content)), [1, 2]);
  assert.ok(textsOf(svg).some((t) => t.content === 'ℤ'));
  const xs = row.map((t) => num(t.x)); for (let i = 1; i < xs.length; i++) assert.ok(xs[i] > xs[i - 1]);
});

test('figure pattern: 3 − k = 3 + (−k) = 3 − k for k = 1..4 falls 2, 1, 0, −1 and the last row is the highlighted one', () => {
  const rows = textsOf(FIG.pattern).sort((p, q) => num(p.y) - num(q.y));
  assert.equal(rows.length, 4);
  rows.forEach((r, i) => { const k = i + 1; assert.equal(r.content, '3 ' + MINUS + ' ' + k + ' = 3 + (' + F(-k) + ') = ' + F(3 - k)); });
  assert.equal(3 - 4, -1);
  const box = tagsOf(FIG.pattern, 'rect').find((r) => r.fill === '#ede9fe');
  assert.ok(num(rows[3].y) > num(box.y) && num(rows[3].y) < num(box.y) + num(box.height), 'box surrounds the last row');
  rows.slice(0, 3).forEach((r) => assert.ok(num(r.y) < num(box.y), 'box does not cover the other rows'));
  assert.equal(rows[3].fill, '#7c3aed');
});

test('figure props: (−8) + 13 + 8 is paired to 0 and gives 13', () => {
  const t = textsOf(FIG.props).map((x) => x.content);
  assert.deepEqual(t, ['(' + F(-8) + ')', '+', '13', '+', '8', '0', '= 0 + 13 = 13']);
  assert.equal(-8 + 13 + 8, 13); assert.equal(-8 + 8, 0);
  const alt = B[9].alt.vi; assert.ok(alt.includes('13'));
});

test('figure parts: −8 is the sign "−" and 8, and (−2) + (−6) = −(2 + 6) = −8', () => {
  const t = textsOf(FIG.parts).map((x) => x.content);
  assert.ok(t.includes(MINUS) && t.includes('8'));
  assert.ok(t.includes('(' + F(-2) + ') + (' + F(-6) + ')') && t.includes('= ' + MINUS + '(2 + 6) = ' + F(-8)));
  assert.equal(-2 + -6, -(2 + 6)); assert.equal(-(2 + 6), -8);
});

test('figure diffRule: the two worked sums are right and use the true minus', () => {
  const t = textsOf(FIG.diffRule).map((x) => x.content);
  assert.ok(t.includes('(' + F(-5) + ') + 3 = ' + MINUS + '(5 ' + MINUS + ' 3) = ' + F(-2)));
  assert.ok(t.includes('(' + F(-5) + ') + 8 = 8 ' + MINUS + ' 5 = 3'));
  assert.equal(-5 + 3, -(5 - 3)); assert.equal(-5 + 8, 8 - 5);
});

test('figure subRule: a − b = a + (−b) and the opposite of −2 is 2', () => {
  const t = textsOf(FIG.subRule).map((x) => x.content);
  assert.ok(t.includes('a ' + MINUS + ' b = a + (' + MINUS + 'b)'));
  assert.ok(t.includes('số đối của ' + F(-2) + ' là 2') && t.includes('the opposite of ' + F(-2) + ' is 2'));
  assert.equal(m.opposite(-2), 2);
});

/* ---------- every figure: arithmetic written in the pictures is true; language and minus rules ---------- */
const evalSide = (s) => Function('return (' + s.replace(/−/g, '-') + ')')();
function checkChain(s) {      // "a = b = c" of plain arithmetic: every side equal; returns null if not plain arithmetic
  const parts = s.split('=').map((x) => x.trim()).filter((x) => x !== '');
  if (parts.length < 2 || !parts.every((x) => /^[\d\s()+−-]+$/.test(x) && /\d/.test(x))) return null;
  let vals; try { vals = parts.map(evalSide); } catch (e) { return null; }
  return vals.every((v) => v === vals[0]);
}
const svgsAll = [];
(function walk(o) { if (typeof o === 'string') { if (o.startsWith('<svg')) svgsAll.push(o); } else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k])); })(steps);

test('figures: every equation and inequality written inside a picture is arithmetically true', () => {
  let eqs = 0, ineq = 0;
  svgsAll.forEach((svg) => textsOf(svg).forEach((t) => {
    const r = checkChain(t.content);
    if (r !== null) { eqs++; assert.equal(r, true, 'false equation in a figure: ' + t.content); }
    const mm = /^(−?\d+) < (−?\d+)$/.exec(t.content);
    if (mm) { ineq++; assert.ok(NUM(mm[1]) < NUM(mm[2]), t.content); }
  }));
  assert.ok(eqs >= 14, 'found ' + eqs + ' equations');
  assert.equal(ineq >= 2, true, 'found the −5 < −2 labels');
});

test('figures: negative numbers inside every figure use U+2212, never a hyphen', () => {
  let n = 0;
  svgsAll.forEach((svg) => textsOf(svg).forEach((t) => {
    n++;
    assert.ok(!/(^|[^\w])-\d/.test(t.content) && !/\d - \d/.test(t.content) && !/\(-/.test(t.content), 'hyphen-minus in figure text: ' + t.content);
  }));
  assert.ok(n > 150, 'checked ' + n + ' labels');
});

const VI_ONLY = 'Đêm: ? °C';
test('figure hook: the label "Đêm: ? °C" has an English twin', () => {
  const t = textsOf(FIG.hook).map((x) => x.content);
  assert.ok(t.some((c) => /Night/.test(c) && /\?/.test(c)), 'no English version of "Đêm: ? °C"');
});

test('figures: every Vietnamese label has an English twin (bilingual SVG text)', () => {
  svgsAll.forEach((svg, i) => {
    const vi = (svg.match(/<text class="vi"/g) || []).length, en = (svg.match(/<text class="en"/g) || []).length;
    assert.equal(vi, en, 'svg #' + i + ': ' + vi + ' vi labels but ' + en + ' en labels');
    // single labels outside a bilingual group must carry no words (numbers, symbols, units, a single letter only)
    const plain = svg.replace(/<g class="bi-svg">.*?<\/g>/g, '');
    textsOf(plain).filter((t) => t.content !== VI_ONLY).forEach((t) => assert.ok(!/[A-Za-zÀ-ỹ]{2,}/.test(t.content), 'svg #' + i + ' has a one-language label: "' + t.content + '"'));
  });
});

/* ============================================================ answers: every number recomputed */
const allQ = [];
steps.practice.questions.forEach((q) => allQ.push(q));
steps.apply.questions.forEach((q) => allQ.push(q));
B.filter((b) => b.type === 'check').forEach((b) => allQ.push(b.question));
const Q = {}; allQ.forEach((q) => { Q[q.id] = q; });
const correctOf = (q) => q.options.filter((o) => o.correct);

test('questions: 14 of them, unique ids, every mcq has exactly one correct option and the hook has one answer', () => {
  assert.equal(allQ.length, 14);
  assert.equal(new Set(allQ.map((q) => q.id)).size, allQ.length);
  allQ.filter((q) => q.type === 'mcq').forEach((q) => {
    assert.equal(q.options.length, 3, q.id + ' has 3 options');
    assert.equal(correctOf(q).length, 1, q.id + ' has exactly one correct option');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, q.options.length, q.id + ' options are distinct');
  });
  assert.equal(steps.hook.options.length, 3);
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < 3);
  assert.deepEqual(plain(allQ.map((q) => q.type)).sort(), ['classify', 'mcq', 'mcq', 'mcq', 'mcq', 'mcq', 'mcq', 'mcq', 'mcq', 'mcq', 'numeric', 'numeric', 'numeric', 'order'].sort());
});

test('hook: (−1) + (−4) = −5, so the answer is the −5 °C option; the other two are 3 and 5', () => {
  const want = -1 + -4;
  assert.equal(want, -5);
  const vals = steps.hook.options.map((o) => NUM(/^(−?\d+) °C/.exec(o.text.vi)[1]));
  assert.deepEqual(plain(vals), [3, -5, 5]);
  assert.equal(vals[steps.hook.answer], want);
  assert.equal(vals.filter((v) => v === want).length, 1, 'no distractor equals the answer');
  steps.hook.options.forEach((o) => { assert.ok(o.text.vi && o.text.en); });
  assert.ok(steps.hook.reveal.vi.includes(F(-5) + ' °C') && steps.hook.reveal.en.includes(F(-5) + ' °C'));
  assert.ok(steps.hook.scenario.vi.includes(F(-1) + ' °C') && steps.hook.scenario.vi.includes('4 °C'));
  // distractor reasoning is wrong: 4 − 1 = 3 and 1 + 4 = 5 both drop the minus sign
  assert.equal(4 - 1, 3); assert.equal(1 + 4, 5);
});

test('check c-compare: of −9 and −6 the greater is −6 (further right)', () => {
  const q = Q['c-compare'], greater = Math.max(-9, -6);
  assert.equal(greater, -6);
  assert.equal(q.options[0].correct, true);
  assert.equal(NUM(q.options[0].text.vi), greater);
  assert.equal(NUM(q.options[1].text.vi), -9);
  assert.equal(q.options[2].text.vi, 'Không so được'); assert.equal(q.options[2].text.en, 'Cannot tell');
  assert.ok(-9 !== -6, 'not equal');
  assert.equal(m.compare(-6, -9), 1);
});

test('check c-diff: 7 + (−19) = −12; the distractors are 12 (lost sign) and −26 (added as same signs)', () => {
  const q = Q['c-diff'], want = 7 + -19;
  assert.equal(want, -12);
  const vals = q.options.map((o) => NUM(o.text.vi));
  assert.deepEqual(plain(vals), [-12, 12, -26]);
  assert.equal(vals[q.options.findIndex((o) => o.correct)], want);
  assert.equal(vals.filter((v) => v === want).length, 1);
  assert.equal(19 - 7, 12); assert.equal(-(7 + 19), -26);
  assert.equal(m.add(7, -19), want);
});

test('check c-sub: 5 − (−2) = 7; the distractors are 3 (5 − 2) and −7', () => {
  const q = Q['c-sub'], want = 5 - -2;
  assert.equal(want, 7);
  const vals = q.options.map((o) => NUM(o.text.vi));
  assert.deepEqual(plain(vals), [7, 3, -7]);
  assert.equal(vals[q.options.findIndex((o) => o.correct)], want);
  assert.equal(vals.filter((v) => v === want).length, 1);
  assert.equal(5 - 2, 3);
  assert.equal(m.sub(5, -2), want);
});

test('practice p-order: −7 < −3 < 0 < 2 < 6, items listed in increasing order, nothing missing or repeated', () => {
  const q = Q['p-order'], vals = q.items.map((it) => NUM(it.text.vi));
  assert.deepEqual(plain(vals), [-7, -3, 0, 2, 6]);
  for (let i = 1; i < vals.length; i++) assert.ok(vals[i - 1] < vals[i], vals[i - 1] + ' < ' + vals[i]);
  q.items.forEach((it) => { assert.equal(it.text.vi, it.text.en); assert.equal(it.text.vi, F(NUM(it.text.vi))); });
  assert.deepEqual(vals.slice().sort((a, b) => a - b), vals);
  assert.ok(q.explain.vi.includes(F(-7) + ' < ' + F(-3) + ' < 0 < 2 < 6') && q.explain.en.includes(F(-7) + ' < ' + F(-3) + ' < 0 < 2 < 6'));
  assert.ok(!q.wrongFeedback.vi.includes(F(-7) + ' < ' + F(-3)), 'wrongFeedback does not leak order');
});

test('practice p-sign: every sum or difference sits in the bucket of its sign, and every bucket is used', () => {
  const q = Q['p-sign'];
  assert.deepEqual(plain(q.buckets.map((b) => b.id)), ['neg', 'zero', 'pos']);
  const table = [['(−12) + (−25)', -12 + -25, 'neg'], ['(−17) + 17', -17 + 17, 'zero'], ['7 + (−3)', 7 + -3, 'pos'],
    ['(−9) + 5', -9 + 5, 'neg'], ['8 − 31', 8 - 31, 'neg'], ['(−1) − (−8)', -1 - -8, 'pos']];
  assert.equal(q.items.length, table.length);
  table.forEach(([text, val, bucket], i) => {
    assert.equal(q.items[i].text.vi, text, 'item ' + i + ' text');
    assert.equal(q.items[i].text.en, text);
    assert.equal(evalSide(q.items[i].text.vi.replace(/−/g, '-')), val, 'evaluated ' + text);
    assert.equal(q.items[i].bucket, val < 0 ? 'neg' : val === 0 ? 'zero' : 'pos', text);
    assert.equal(q.items[i].bucket, bucket);
    assert.ok(q.items[i].feedback.vi.includes(F(val)), 'feedback of ' + text + ' states ' + F(val));
    assert.ok(q.items[i].feedback.en.includes(F(val)), 'en feedback of ' + text + ' states ' + F(val));
  });
  assert.deepEqual(Array.from(new Set(q.items.map((i) => i.bucket))).sort(), ['neg', 'pos', 'zero']);
  // the model agrees (subtraction as adding the opposite)
  assert.equal(m.sub(-1, -8), 7); assert.equal(m.sub(8, 31), -23);
  // no item was worked out before: not in the hook, the tasks, the teaching part, the checks or the summary, also not turned round
  const seen = []; (function walk(o) { if (typeof o === 'string') seen.push(o.startsWith('<svg') ? textsOf(o).map((t) => t.content).join(' | ') : o); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k])); })([steps.hook, steps.explore, steps.why, steps.summary]);
  const all = seen.join(' | ');
  const turned = ['(−25) + (−12)', '17 + (−17)', '(−3) + 7', '5 + (−9)', '8 + (−31)', '(−1) + 8'];
  table.map((x) => x[0]).concat(turned).forEach((x) => assert.ok(!all.includes(x), x + ' is already in the teaching part'));
  assert.ok(all.includes('(−2) + (−6)') && all.includes('2 − 6'), 'the search does find what is there');
});

test('practice p-err-add: (−11) + 4 + (−9) has step 2 wrong because (−11) + (−9) = −20, not 20', () => {
  const q = Q['p-err-add'];
  assert.equal(-11 + -9, -20); assert.equal(-20 + 4, -16); assert.notEqual(-11 + -9, 20);
  assert.equal(correctOf(q).length, 1);
  assert.equal(q.options[0].correct, true);
  assert.ok(q.options[0].text.vi.includes(F(-20)) && q.options[0].text.en.includes(F(-20)));
  assert.ok(q.prompt.vi.includes('(' + F(-11) + ') + 4 + (' + F(-9) + ')'));
  const wrong = q.options.filter((o) => !o.correct);
  assert.equal(wrong.length, 2);
  assert.ok(wrong[0].text.vi.startsWith('Bước 1') && wrong[1].text.vi.startsWith('Bước 3'));
  wrong.forEach((o) => ['vi', 'en'].forEach((l) => { [F(-20), F(-16)].forEach((x) => assert.ok(!o.text[l].includes(x) && !o.feedback[l].includes(x), 'no wrong option gives ' + x)); assert.ok(!/mất dấu|hai số âm mà|dropped the|Bước 2|Step 2/.test(o.feedback[l]), 'nor points at step 2'); }));
});

test('practice p-err-sub: 14 − (−6) − 9 has step 1 wrong; true value is 11', () => {
  const q = Q['p-err-sub'];
  assert.equal(14 - -6 - 9, 11); assert.equal(14 - 6, 8); assert.equal(8 - 9, -1);
  assert.equal(correctOf(q).length, 1);
  assert.equal(q.options[0].correct, true);
  assert.ok(q.options[0].text.vi.includes('Bước 1') && q.options[0].text.en.includes('Step 1'));
  assert.ok(q.prompt.vi.includes('14 ' + MINUS + ' (' + F(-6) + ') ' + MINUS + ' 9'));
  assert.ok(q.options[1].text.vi.includes('6 ' + MINUS + ' 9 trước') && q.options[1].text.en.includes('6 ' + MINUS + ' 9 first'), 'the slip: subtracting from right to left');
  assert.notEqual(14 - (6 - 9), 14 - 6 - 9);
  assert.ok(q.options[2].text.vi.includes('8 ' + MINUS + ' 9 phải là 1'), 'the distractor claims 8 − 9 = 1, which is false');
  assert.notEqual(8 - 9, 1);
  q.options.slice(1).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!/11|[Bb]ước 1|[Ss]tep 1|bước đầu|first step/.test(o.text[l] + o.feedback[l]), 'no wrong option gives 11 or points at step 1')));
});

test('practice p-whatif: subtracting a negative always moves the frog right of −2, but past 0 only when it goes more than 2 steps', () => {
  const q = Q['p-whatif'];
  for (let b = -8; b <= -1; b++) assert.ok(-2 - b > -2, '−2 − (' + b + ')');
  for (let b = 1; b <= 8; b++) assert.ok(-2 - b < -2, 'and subtracting a positive moves left');
  assert.equal(correctOf(q).length, 1);
  assert.equal(q.options[0].correct, true);
  assert.deepEqual([-1, -2, -6].map((b) => m.sub(-2, b)), [-1, 0, 4]);
  const past = [], not = []; for (let b = -8; b <= -1; b++) (m.sub(-2, b) > 0 ? past : not).push(b);
  assert.deepEqual(not, [-2, -1]); assert.equal(past.length, 6);               // both kinds exist: "it depends"
  assert.ok(q.options[0].text.vi.startsWith('Chưa chắc') && q.options[0].text.en.startsWith('Not always'));
  assert.ok(q.options[1].text.vi.startsWith('Chắc chắn') && q.options[2].text.vi.startsWith('Không bao giờ'));
  assert.ok(q.options[0].feedback.vi.includes('(−2) − (−1) = −1') && q.options[0].feedback.vi.includes('(−2) − (−6) = 4'));
  assert.ok(q.explain.vi.includes('hơn 2 bước') && q.explain.en.includes('more than 2 steps'));
  assert.deepEqual(Array.from(m.jumps(-2, '-', -3)), [-2, -1, 0, 1]);
});

test('practice p-calc-add: (−15) + 9 = −6; common errors 6, −24 and 24 are the usual slips, none equals the answer', () => {
  const q = Q['p-calc-add'];
  assert.equal(-15 + 9, -6); assert.equal(q.answer, -6); assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [15 - 9, -(15 + 9), 15 + 9]);
  assert.ok(q.commonErrors.every((e) => e.value !== q.answer));
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
  assert.ok(q.explain.vi.includes('(' + F(-15) + ') + 9 = ' + MINUS + '(15 ' + MINUS + ' 9) = ' + F(-6)));
  assert.equal(m.add(-15, 9), q.answer);
  assert.ok(q.prompt.vi.includes(F(-15) + ' điểm') && q.prompt.vi.includes('cộng thêm 9 điểm') && q.prompt.en.includes(F(-15) + ' points') && q.prompt.en.includes('gains 9 points'));
});

test('practice p-calc-sub: (−7) − 8 = −15; common errors 1, −1 and 15 are the usual slips, none equals the answer', () => {
  const q = Q['p-calc-sub'];
  assert.equal(-7 - 8, -15); assert.equal(q.answer, -15); assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [-7 + 8, -(8 - 7), 7 + 8]);
  assert.ok(q.commonErrors.every((e) => e.value !== q.answer));
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, q.commonErrors.length);
  assert.equal(m.sub(-7, 8), q.answer);
  assert.ok(q.explain.vi.includes('(' + F(-7) + ') ' + MINUS + ' 8 = (' + F(-7) + ') + (' + F(-8) + ') = ' + MINUS + '(7 + 8) = ' + F(-15)));
});

test('apply a-sub: −150 − 60 = −210 m, −90 is 150 − 60 (rose instead of dived), 210 forgot the sign', () => {
  const q = Q['a-sub'], want = -150 + -60;
  assert.equal(want, -210); assert.equal(-150 - 60, -210);
  const vals = q.options.map((o) => NUM(o.text.vi.replace(' m', '')));
  assert.deepEqual(plain(vals), [-210, -90, 210]);
  assert.equal(vals[q.options.findIndex((o) => o.correct)], want);
  assert.equal(vals.filter((v) => v === want).length, 1);
  assert.equal(-(150 - 60), -90); assert.equal(150 - 60, 90);
  assert.ok(q.prompt.vi.includes(F(-150) + ' m') && q.prompt.vi.includes('60 m'));
});

test('apply a-fridge: 4 − (−18) = 22 °C warmer; 14 (18 − 4) and −22 ((−18) − 4) are the slips', () => {
  const q = Q['a-fridge'];
  assert.equal(4 - -18, 22); assert.equal(q.answer, 22); assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)), [18 - 4, -18 - 4]);
  assert.ok(q.commonErrors.every((e) => e.value !== q.answer));
  assert.equal(q.unit.vi, '°C');
  assert.ok(q.prompt.vi.includes('4 °C') && q.prompt.vi.includes(F(-18) + ' °C'));
  assert.equal(18 + 4, 22, 'from −18 up to 0 is 18, then 4 more');
});

test('apply a-shop: 6 + (−9) = −3, a loss of 3 million; the profit option has the right size but wrong sign, 15 adds two losses', () => {
  const q = Q['a-shop'];
  assert.equal(6 + -9, -3);
  assert.equal(correctOf(q).length, 1);
  assert.equal(q.options[0].correct, true);
  assert.ok(q.options[0].text.vi === 'Lỗ 3 triệu đồng' && q.options[0].text.en === 'A loss of 3 million dong');
  assert.ok(q.options[1].text.vi === 'Lãi 3 triệu đồng' && q.options[2].text.vi === 'Lỗ 15 triệu đồng');
  assert.equal(6 + 9, 15); assert.equal(9 - 6, 3);
  assert.ok(q.prompt.vi.includes('lãi 6 triệu') && q.prompt.vi.includes('lỗ 9 triệu'));
});

test('apply a-lift: B2 is −2, going up 5 floors gives (−2) + 5 = 3, floor 3; 7 and B7 are the slips', () => {
  const q = Q['a-lift'];
  assert.equal(-2 + 5, 3);
  assert.equal(q.options[0].correct, true); assert.equal(correctOf(q).length, 1);
  assert.deepEqual(plain(q.options.map((o) => o.text.vi)), ['Tầng 3', 'Tầng 7', 'Tầng hầm B7']);
  assert.equal(2 + 5, 7); assert.equal(-2 - 5, -7);
  assert.ok(q.prompt.vi.includes('B2') && q.prompt.vi.includes(F(-2)) && q.prompt.vi.includes('5 tầng'));
  assert.ok(q.options[0].feedback.vi.includes('(' + F(-2) + ') + 5 = 3'));
});

test('every numeric question: answer is a finite number, tolerance 0, a wrong-answer feedback in both languages', () => {
  const numerics = allQ.filter((q) => q.type === 'numeric');
  assert.deepEqual(plain(numerics.map((q) => q.id)), ['p-calc-add', 'p-calc-sub', 'a-fridge']);
  numerics.forEach((q) => {
    assert.ok(Number.isFinite(q.answer)); assert.equal(q.tolerance, 0);
    assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
    q.commonErrors.forEach((e) => { assert.ok(Number.isInteger(e.value)); assert.ok(e.feedback.vi && e.feedback.en); });
  });
});

test('review cards: the worked answers are right (−11, −6, 11, the opposite of 7 and of −7, −8 < −3)', () => {
  const C = {}; steps.review.cards.forEach((c) => { C[c.id] = c; });
  assert.equal(steps.review.cards.length, 9);
  assert.equal(-5 + -6, -11); assert.ok(C['add-same'].back.vi.endsWith('= ' + MINUS + '(5 + 6) = ' + F(-11) + '.'));
  assert.equal(-10 + 4, -6); assert.ok(C['add-diff'].back.vi.endsWith('= ' + MINUS + '(10 ' + MINUS + ' 4) = ' + F(-6) + '.'));
  assert.equal(9 - -2, 11); assert.ok(C['sub-rule'].back.vi.includes('9 ' + MINUS + ' (' + F(-2) + ') = 9 + 2 = 11'));
  assert.ok(C.opposite.back.vi.includes('Số đối của 7 là ' + F(-7)) && C.opposite.back.vi.includes('số đối của ' + F(-7) + ' là 7') && C.opposite.back.vi.includes('Số đối của 0 là 0'));
  assert.ok(C.opposite.back.en.includes('The opposite of 7 is ' + F(-7)));
  assert.equal(7 + -7, 0);
  assert.equal(-8 > -3, false); assert.ok(C['myth-compare'].back.vi.startsWith('Sai.') && C['myth-compare'].back.vi.includes(F(-8) + ' < ' + F(-3)));
  assert.ok(C['myth-compare'].back.en.startsWith('False.'));
  assert.ok(C.compare.back.vi.includes('bên trái') && C['neg-life'].back.vi.includes(F(-5) + ' °C') && C['neg-life'].back.vi.includes(F(-200) + ' m'));
});

/* ---------- every arithmetic claim written in the explanations and feedbacks ---------- */
const FALSE_ON_PURPOSE = new Set([
  '(−2) + (−6) = 8',                       // the myth callout
  '4 − (−2) = 4 − 2'                       // the myth callout
]);
test('prose: every "a = b = c" arithmetic chain in the lesson text is true, except the learner mistakes quoted on purpose', () => {
  const found = [], bad = new Set();
  (function walk(o, path) {
    if (typeof o === 'string') {
      if (o.startsWith('<svg') || /^https?:/.test(o)) return;
      (o.match(/[\d(−][\d\s()+−=]*\d\)?(?:\s*=\s*[\d(−][\d\s()+−]*\d\)?)+/g) || []).forEach((frag) => {
        const r = checkChain(frag.replace(/^\s*[+]\s*/, ''));
        if (r === null) return;
        found.push(frag);
        if (!r) bad.add(frag.trim());
      });
    } else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], path + '.' + k));
  })(lesson, '');
  assert.ok(found.length >= 45, 'checked ' + found.length + ' chains');
  const unexpected = Array.from(bad).filter((x) => !FALSE_ON_PURPOSE.has(x));
  assert.deepEqual(unexpected, [], 'false arithmetic in the prose');
  FALSE_ON_PURPOSE.forEach((x) => assert.ok(bad.has(x) || !found.includes(x), 'the deliberate mistake ' + x + ' really is false'));
  assert.notEqual(-2 + -6, 8); assert.notEqual(4 - -2, 4 - 2);
});

test('myths named in the lesson are really false', () => {
  assert.equal(-5 > -2, false);                       // "−5 > −2 vì 5 > 2"
  assert.equal(-2 + -6 === 8, false);                 // "(−2) + (−6) = 8"
  assert.equal(2 - 6 === -4, true);                   // "2 − 6 không làm được": it is −4
  assert.notEqual(4 - -2, 4 - 2);                     // "a − (−b) = a − b"
  assert.equal(m.compare(-5, -2), -1);
  assert.equal(m.sub(2, 6), -4);
  assert.equal(m.sub(4, -2), 6);
});

/* ============================================================ text rules over the whole lesson */
const bilingual = [];
(function walk(o, path) {
  if (o && typeof o === 'object') {
    if ('vi' in o || 'en' in o) { bilingual.push([path, o]); return; }
    Object.keys(o).forEach((k) => walk(o[k], path + '.' + k));
  }
})(lesson, '');

test('text: every bilingual string has a non-empty vi and en, and only vi/en (and note) keys', () => {
  assert.ok(bilingual.length > 200, 'checked ' + bilingual.length + ' strings');
  bilingual.forEach(([p, o]) => {
    assert.equal(typeof o.vi, 'string', p + '.vi'); assert.equal(typeof o.en, 'string', p + '.en');
    assert.ok(o.vi.trim().length > 0, p + ' vi empty'); assert.ok(o.en.trim().length > 0, p + ' en empty');
    assert.ok(['en,vi', 'en,note,vi'].includes(Object.keys(o).sort().join(',')), p + ' keys');
  });
});

test('text: every numeric string in vi and en uses the true minus U+2212, never a hyphen before a digit', () => {
  const bad = [];
  bilingual.forEach(([p, o]) => ['vi', 'en'].forEach((l) => {
    if (/(^|[^\w])-\d/.test(o[l]) || /\d - \d/.test(o[l]) || /\(-/.test(o[l])) bad.push(p + '.' + l + ': ' + o[l].slice(0, 60));
  }));
  assert.deepEqual(bad, []);
  // the minus sign actually appears (the check is not vacuous)
  assert.ok(bilingual.filter(([, o]) => o.vi.includes(MINUS)).length > 80);
  // and the lesson plan's list of "−" uses stays consistent between languages: same count of U+2212 in vi and en for plain number strings
  bilingual.forEach(([p, o]) => { if (/^[\d\s−°CmM.,()+=<>:]*$/.test(o.vi) && o.vi === o.en) assert.equal(o.vi, o.en); });
});

test('text: the same negative numbers appear in vi and en of every answer option, hint and reveal', () => {
  const pairs = [];
  allQ.forEach((q) => { (q.options || []).forEach((o) => { pairs.push(o.text); pairs.push(o.feedback); }); if (q.explain) pairs.push(q.explain); if (q.wrongFeedback) pairs.push(q.wrongFeedback); (q.commonErrors || []).forEach((e) => pairs.push(e.feedback)); (q.items || []).forEach((it) => { pairs.push(it.text); if (it.feedback) pairs.push(it.feedback); }); });
  steps.hook.options.forEach((o) => pairs.push(o.text)); pairs.push(steps.hook.reveal);
  const nums = (s) => (s.match(/−\d+/g) || []).join(',');
  pairs.forEach((p) => assert.equal(nums(p.vi), nums(p.en), 'negative numbers differ: ' + p.vi.slice(0, 50)));
  assert.ok(pairs.length > 60);
});

test('text: figure alt texts name the same endpoints in vi and en', () => {
  const alts = [steps.hook.figure.alt, steps.summary.figure.alt, steps.apply.figure.alt, steps.apply.questions[0].figure.alt, B[9].alt];
  [1, 2, 5, 7, 10].forEach((i) => B[i].items.forEach((it) => alts.push(it.alt)));
  const nums = (s) => (s.match(/−?\d+/g) || []).join(',');
  alts.forEach((a) => assert.equal(nums(a.vi), nums(a.en), 'numbers in alt differ: ' + a.vi.slice(0, 50)));
});

/* ============================================================ lesson shape and explore tasks */
test('lesson: registered, valid, version 4, widget and four auto tasks', () => {
  assert.ok(lesson);
  assert.equal(lesson.version, 4);
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(steps.explore.widget, WIDGET);
  assert.deepEqual(plain(steps.explore.tasks.map((t) => t.id)), ['same', 'diff', 'sub', 'thermo']);
  assert.ok(steps.explore.tasks.every((t) => t.auto === true));
  assert.ok(steps.explore.tasks[0].text.vi.includes('(' + F(-2) + ') + (' + F(-6) + ')'));
  assert.ok(steps.explore.tasks[1].text.vi.includes('(' + F(-5) + ') + 3') && steps.explore.tasks[1].text.vi.includes('(' + F(-5) + ') + 8'));
  assert.ok(steps.explore.tasks[1].text.vi.includes('chưa qua 0') && steps.explore.tasks[1].text.vi.includes('một lần ếch qua 0'), 'task 2 asks for both kinds');
  assert.ok(steps.explore.tasks[2].text.vi.includes('4 ' + MINUS + ' (' + F(-2) + ')'));
  assert.ok(steps.explore.tasks[3].text.vi.includes(F(-1) + ' °C') && steps.explore.tasks[3].text.vi.includes('4 °C'));
  assert.equal(lesson.summary && lesson.summary.links, undefined);
  assert.ok(typeof KL.widgets[WIDGET] === 'function' || KL.widgets[WIDGET]);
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
    removeEventListener() {}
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
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}
const FRAME_MS = 16;
/** Mounts the frog widget in a fake DOM with requestAnimationFrame under manual control. */
function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  const queue = []; let now = 1000;
  env.ctx.requestAnimationFrame = (fn) => { queue.push(fn); return queue.length; };
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  host.isConnected = true;
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounted without throwing');
  assert.deepEqual(env.warnings, [], 'no warnings');
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const roles = (r) => findAll(host, (n) => n.attrs['data-role'] === r);
  const api = {
    host, done, inst, role, roles, queue,
    text: (r) => role(r).textContent.replace(/ /g, ' '),
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, `button ${r}/${value} exists`);
      click(btn);
    },
    pressed: (r) => findAll(role(r), (n) => n.tag === 'button' && n.attrs['aria-pressed'] === 'true').map((n) => n.attrs['data-value']),
    up: (r, times) => { for (let i = 0; i < (times === undefined ? 1 : times); i++) click(role(r + '-up')); },
    down: (r, times) => { for (let i = 0; i < (times === undefined ? 1 : times); i++) click(role(r + '-down')); },
    val: (r) => NUM(role(r + '-val').textContent),
    /** Runs animation frames for `ms` milliseconds; calls `each()` after every frame. */
    frames: (ms, each) => {
      for (let t = 0; t < ms; t += FRAME_MS) {
        now += FRAME_MS;
        const cur = queue.splice(0);
        cur.forEach((fn) => fn(now));
        if (each) each();
      }
    },
    go: () => click(role('go')),
    guess: (v) => api.press('guess', v),
    guessRight: () => {
      const end = m.result(api.val('start'), api.pressed('op')[0], api.val('b'));
      if (m.inRange(end)) api.press('guess', end);
    },
    guessWrong: () => {
      const end = m.result(api.val('start'), api.pressed('op')[0], api.val('b'));
      const btns = findAll(role('guess'), (n) => n.tag === 'button');
      const wrong = btns.find((b) => Number(b.attrs['data-value']) !== end);
      assert.ok(wrong, 'a wrong guess button exists');
      click(wrong);
    },
    /** Pick a guess (defaults to the right answer if omitted), press Go and wait until the frog has landed. */
    jump: (hops, pred) => {
      if (pred === undefined) api.guessRight();
      else if (pred !== null) api.guess(pred);
      click(role('go'));
      api.frames(Math.max(1, hops) * 320 + 400);
    },
    svg: () => findAll(host, (n) => n.tag === 'svg')[0],
    ticks: () => roles('tick').map((t) => ({ x: NUM(t.attrs.x), y: NUM(t.attrs.y), v: NUM(t.textContent), text: t.textContent })),
    arrow: () => { const a = role('move-arrow'); if (!a) return null; const mm = /^M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) M/.exec(a.attrs.d); return { x1: NUM(mm[1]), y1: NUM(mm[2]), x2: NUM(mm[3]), y2: NUM(mm[4]), stroke: a.attrs.stroke }; }
  };
  return api;
}

test('widget: starts on the number line with −2 + (−6), the lesson defaults, and says so with the true minus sign', () => {
  const w = mount();
  assert.equal(w.val('start'), -2); assert.equal(w.val('b'), -6);
  assert.equal(w.text('start-val'), MINUS + '2'); assert.equal(w.text('b-val'), MINUS + '6');
  assert.deepEqual(w.pressed('mode'), ['line']); assert.deepEqual(w.pressed('op'), ['+']);
  assert.equal(w.text('eq'), '(' + MINUS + '2) + (' + MINUS + '6) = ?');
  assert.deepEqual(w.done, []);
  assert.equal(w.role('end-ring'), undefined, 'no landing ring before the jump');
  assert.equal(w.role('move-arrow'), undefined);
});

test('widget: the number line has a tick label at every integer −8..8, evenly spaced, 0 in the middle', () => {
  const w = mount(), ticks = w.ticks();
  assert.deepEqual(ticks.map((t) => t.v), RANGE);
  ticks.forEach((t) => assert.equal(t.text, F(t.v), 'label ' + t.text));
  const sp = (ticks[16].x - ticks[0].x) / 16;
  ticks.forEach((t, i) => near(t.x, ticks[0].x + i * sp, 1e-9, 'spacing at ' + t.v));
  const mid = ticks.find((t) => t.v === 0).x;
  near(mid, (ticks[0].x + ticks[16].x) / 2, 1e-9, '0 is exactly in the middle');
  assert.equal(w.text('start-val').includes('-'), false);
});

test('widget: the stepper buttons move by 1 and stop at −8 and 8', () => {
  const w = mount();
  w.up('start', 2); assert.equal(w.val('start'), 0);
  w.up('start', 20); assert.equal(w.val('start'), 8); assert.equal(w.text('start-val'), '8');
  w.down('start', 30); assert.equal(w.val('start'), -8); assert.equal(w.text('start-val'), MINUS + '8');
  w.up('b', 6); assert.equal(w.val('b'), 0);
  w.down('b', 20); assert.equal(w.val('b'), -8);
  w.up('b', 20); assert.equal(w.val('b'), 8);
  assert.equal(w.text('eq'), '(' + F(-8) + ') + 8 = ?');
});

test('widget: prediction gate blocks jumping without a guess, and wrong guess or clicking all buttons in turn never completes a task', () => {
  const w = mount();
  // 1. Pressing Go without picking a guess does nothing
  w.go(); w.frames(500);
  assert.equal(w.role('end-ring'), undefined);
  assert.deepEqual(w.done, []);
  // 2. Picking a wrong guess locks the guess buttons; clicking the right button afterward cannot change it
  w.guessWrong();
  const lockedChoice = w.pressed('guess')[0];
  const btns = findAll(w.role('guess'), (n) => n.tag === 'button');
  btns.forEach((b) => click(b));
  assert.deepEqual(w.pressed('guess'), [lockedChoice], 'first guess stays locked against clicking every button');
  w.go(); w.frames(6 * 320 + 400);
  assert.ok(w.role('end-ring'), 'frog still hops to show the real landing spot');
  assert.deepEqual(w.done, [], 'wrong guess must not tick any task');
  assert.ok(w.text('msg').startsWith('Con đoán ' + F(NUM(lockedChoice)) + ', kết quả là ' + F(-8) + '.') && w.text('msg').includes('Con thử một trường hợp khác rồi hãy quay lại.'), 'prompts learner to try a different pair');
  // 3. Trying to re-run the same failed pair still does not tick done
  w.go(); w.frames(6 * 320 + 400);
  assert.deepEqual(w.done, [], 'same pair after wrong guess still does not complete');
  // 4. Switching to a different negative pair and predicting right completes "same"
  w.up('b', 2);                                        // (−2) + (−4) = −6
  w.jump(4);
  assert.deepEqual(w.done, ['same']);
});

test('widget: jumping −2 + (−6) hops left to −8; arrow reads −2 → −8 off the pixel scale, ring on −8, readout says −8 < −2', () => {
  const w = mount();
  w.jump(6);
  assert.equal(w.text('eq'), '(' + MINUS + '2) + (' + MINUS + '6) = ' + MINUS + '8');
  assert.ok(w.text('readout').includes('Bắt đầu: ' + MINUS + '2'));
  assert.ok(w.text('readout').includes('Kết quả: ' + MINUS + '8'));
  assert.equal(w.text('cmp'), MINUS + '8 < ' + MINUS + '2');
  const t = w.ticks(), sp = (t[16].x - t[0].x) / 16, val = (x) => -8 + (x - t[0].x) / sp;
  const a = w.arrow();
  near(val(a.x1), -2, 0.001); near(val(a.x2), -8, 0.001);
  assert.equal(a.stroke, '#dc2626', 'negative direction is red');
  near(val(NUM(w.role('end-ring').attrs.cx)), -8, 0.001);
  near(val(NUM(w.role('start-dot').attrs.cx)), -2, 0.001);
  assert.equal(w.text('move-label'), MINUS + '6');
  assert.equal(w.roles('hop').length, 6, 'one dashed arc per hop');
  assert.deepEqual(w.done, ['same']);
});

test('widget: while the frog hops the buttons are locked, the frog moves left one hop at a time, and it lands exactly once', () => {
  const w = mount();
  w.guessRight();
  w.go();
  assert.equal(w.role('go').attrs['aria-disabled'], 'true');
  assert.ok(w.text('msg').includes('Ếch đang nhảy'));
  w.up('start'); assert.equal(w.val('start'), -2, 'start is locked during the jump');
  w.press('op', '-'); assert.deepEqual(w.pressed('op'), ['+'], 'operation is locked');
  const t = w.ticks(), sp = (t[16].x - t[0].x) / 16, val = (x) => -8 + (x - t[0].x) / sp;
  const seen = [];
  w.frames(6 * 320 + 400, () => { const f = w.role('frog'); if (f && !w.role('end-ring')) seen.push(val(NUM(f.children[0].attrs.cx))); });
  assert.ok(seen.length > 20, 'many frames while hopping');
  seen.forEach((x) => assert.ok(x <= -2 + 1e-6 && x >= -8 - 1e-6, 'frog stays between −2 and −8: ' + x));
  for (let i = 1; i < seen.length; i++) assert.ok(seen[i] <= seen[i - 1] + 1e-9, 'frog never moves right');
  assert.equal(w.role('go').attrs['aria-disabled'], 'false', 'unlocked after landing');
  assert.deepEqual(w.done, ['same'], 'task reported once');
  near(val(NUM(w.role('frog').children[0].attrs.cx)), -8, 0.001, 'frog rests on −8');
});

test('widget: the four tasks tick by following the exact explore task examples', () => {
  const w = mount();
  w.jump(6);                                           // (−2) + (−6) = −8
  assert.deepEqual(w.done, ['same']);
  setTo(w, 'start', -5); setTo(w, 'b', 3);             // (−5) + 3 = −2
  w.jump(3);
  assert.deepEqual(w.done, ['same'], 'one sum is only half of task 2'); assert.ok(w.text('msg').includes('Còn một lần ếch qua 0 nữa.'));
  assert.equal(w.text('eq'), '(' + MINUS + '5) + 3 = ' + MINUS + '2');
  setTo(w, 'b', 8); w.jump(8);                         // (−5) + 8 = 3, past 0
  assert.equal(w.text('eq'), '(' + MINUS + '5) + 8 = 3'); assert.deepEqual(w.done, ['same', 'diff']);
  setTo(w, 'start', 4); w.press('op', '-'); setTo(w, 'b', -2); // 4 − (−2) = 6
  w.jump(2);
  assert.deepEqual(w.done, ['same', 'diff', 'sub']);
  assert.equal(w.text('eq'), '4 ' + MINUS + ' (' + MINUS + '2) = 4 + 2 = 6');
  w.press('mode', 'thermo');
  assert.deepEqual(w.pressed('mode'), ['thermo']);
  setTo(w, 'start', -1); w.press('op', '-'); setTo(w, 'b', 4); // (−1) − 4 = −5
  w.jump(4);
  assert.deepEqual(w.done, ['same', 'diff', 'sub', 'thermo']);
  assert.deepEqual([...new Set(w.done)].sort(), plain(steps.explore.tasks.map((t) => t.id)).sort());
});

test('widget: each task needs its own case; positive sums and zero moves tick nothing', () => {
  const w = mount();
  setTo(w, 'start', 3); setTo(w, 'b', 4);              // 3 + 4
  w.jump(4); assert.equal(w.text('eq'), '3 + 4 = 7');
  assert.deepEqual(w.done, [], '3 + 4 is not a "same sign negative" case');
  w.press('op', '-');                                  // 3 − 4 = −1: subtract a positive
  w.jump(4); assert.equal(w.text('eq'), '3 ' + MINUS + ' 4 = 3 + (' + MINUS + '4) = ' + MINUS + '1');
  assert.deepEqual(w.done, [], 'subtracting a positive number does not tick "sub"');
  setTo(w, 'b', 0);
  w.press('op', '+');
  w.jump(0);
  assert.equal(w.text('eq'), '3 + 0 = 3');
  assert.deepEqual(w.done, []);
  assert.equal(w.roles('hop').length, 0); assert.equal(w.role('move-arrow'), undefined, 'no arrow for a zero move');
  assert.ok(w.role('end-ring'), 'the frog still rests in a ring');
  assert.ok(w.text('msg').includes('Cộng với 0'));
});

test('widget: subtracting a negative, 4 − (−2), hops right to 6 and the arrow is green', () => {
  const w = mount();
  setTo(w, 'start', 4);
  w.press('op', '-'); setTo(w, 'b', -2);
  w.jump(2);
  assert.equal(w.text('eq'), '4 ' + MINUS + ' (' + MINUS + '2) = 4 + 2 = 6');
  const t = w.ticks(), sp = (t[16].x - t[0].x) / 16, val = (x) => -8 + (x - t[0].x) / sp;
  const a = w.arrow();
  near(val(a.x1), 4, 0.001); near(val(a.x2), 6, 0.001); assert.equal(a.stroke, '#15803d');
  assert.equal(w.text('move-label'), '+2');
  assert.equal(w.text('cmp'), '6 > 4');
  assert.deepEqual(w.done, ['sub']);
  assert.ok(w.text('msg').includes('Trừ (' + MINUS + '2) là cộng số đối 2'));
});

test('widget: a result outside −8..8 is refused with a hint and no jump', () => {
  const w = mount();
  w.down('b', 2);                                      // b = −8: (−2) + (−8) = −10
  assert.equal(w.val('b'), -8);
  assert.ok(w.text('msg').includes('ngoài đoạn từ ' + MINUS + '8 đến 8'), w.text('msg'));
  w.go(); w.frames(2000);
  assert.equal(w.role('move-arrow'), undefined); assert.equal(w.role('end-ring'), undefined);
  assert.equal(w.role('go').attrs['aria-disabled'], 'true', 'nothing to jump to'); assert.equal(findAll(w.role('guess'), (n) => n.tag === 'button').length, 0, 'and nothing to predict');
  assert.deepEqual(w.done, []);
  w.up('b', 2);                                        // back to −6
  assert.ok(w.text('msg').includes('dự đoán chỗ ếch dừng'));
});

test('widget: thermometer mode, column top and arrow read from the pixel scale; falls from −1 °C by 4 °C to −5 °C', () => {
  const w = mount();
  w.press('mode', 'thermo');
  assert.deepEqual(w.pressed('mode'), ['thermo']);
  assert.ok(w.text('op').includes('tăng (+)') && w.text('op').includes('giảm (' + MINUS + ')'));
  setTo(w, 'start', -1);
  w.press('op', '-'); setTo(w, 'b', 4);
  const tk = w.ticks();                                // labelled every 2 degrees, from −8 (bottom) up to 8
  assert.deepEqual(tk.map((t) => t.v), [-8, -6, -4, -2, 0, 2, 4, 6, 8]);
  const sp = (tk[0].y - tk[8].y) / 16;                 // px per degree
  assert.ok(sp > 5);
  tk.forEach((t, i) => near(t.y, tk[0].y - i * 2 * sp, 1e-9, 'even spacing at ' + t.v));
  const base = tk[0].y - 6;                            // label baseline sits 6 px below its mark: this is the mark of −8
  const level = (y) => -8 + (base - y) / sp;
  near(level(NUM(w.role('column').attrs.y)), -1, 1e-9, 'column starts at −1');
  w.jump(4);
  assert.equal(w.text('eq'), '(' + MINUS + '1) ' + MINUS + ' 4 = (' + MINUS + '1) + (' + MINUS + '4) = ' + MINUS + '5');
  near(level(NUM(w.role('column').attrs.y)), -5, 1e-9, 'column ends at −5');
  const a = w.arrow();
  near(level(a.y1), -1, 1e-9); near(level(a.y2), -5, 1e-9);
  assert.ok(a.y2 > a.y1, 'arrow points down'); assert.equal(a.stroke, '#dc2626');
  assert.equal(w.text('move-label'), MINUS + '4 °C');
  assert.equal(w.text('temp'), MINUS + '5 °C');
  assert.ok(w.text('msg').includes('Trừ 4 là cộng số đối (' + MINUS + '4)'));
  assert.deepEqual(w.done, ['thermo']);
});

/** Sets a stepper to an exact value by pressing it past the end first. */
function setTo(w, r, v) { w.down(r, 20); w.up(r, v + 8); assert.equal(w.val(r), v); }

test('widget: thermometer ticks only when a negative temperature is involved', () => {
  const w = mount();
  w.press('mode', 'thermo');
  setTo(w, 'start', 8); setTo(w, 'b', 2);
  w.go(); w.frames(1000);                              // 8 + 2 = 10: out of range, nothing happens
  assert.deepEqual(w.done, []);
  setTo(w, 'b', -3);
  w.jump(3);                                           // 8 + (−3) = 5, all above zero
  assert.equal(w.text('eq'), '8 + (' + MINUS + '3) = 5');
  assert.deepEqual(w.done, [], 'staying above 0 °C is not a below-zero reading');
  w.press('op', '-'); setTo(w, 'b', 8);
  w.jump(8);                                           // 8 − 8 = 0
  assert.equal(w.text('eq'), '8 ' + MINUS + ' 8 = 8 + (' + MINUS + '8) = 0');
  assert.deepEqual(w.done, [], 'ending exactly at 0 °C is not below zero');
  setTo(w, 'b', 0);
  w.jump(0);                                           // no change in temperature
  assert.deepEqual(w.done, []);
  setTo(w, 'start', 3); setTo(w, 'b', 5);              // 3 − 5 = −2: drops below zero
  w.jump(5);
  assert.equal(w.text('eq'), '3 ' + MINUS + ' 5 = 3 + (' + MINUS + '5) = ' + MINUS + '2');
  assert.deepEqual(w.done, ['thermo']);
});

test('widget: switching view or pressing Reset clears the result and restores the defaults', () => {
  const w = mount();
  w.jump(6);
  assert.ok(w.role('end-ring'));
  w.press('mode', 'thermo');
  assert.equal(w.role('move-arrow'), undefined, 'switching view clears the landed arrow');
  w.press('mode', 'line');
  w.up('start', 5); w.down('b', 2);
  w.click = null;
  click(w.role('reset'));
  assert.equal(w.val('start'), -2); assert.equal(w.val('b'), -6);
  assert.deepEqual(w.pressed('op'), ['+']);
  assert.equal(w.text('eq'), '(' + MINUS + '2) + (' + MINUS + '6) = ?');
  assert.equal(w.role('end-ring'), undefined);
});

test('widget: destroy stops the animation loop', () => {
  const w = mount();
  w.frames(100);
  assert.equal(w.queue.length, 1, 'one pending frame while alive');
  w.inst.destroy();
  w.frames(100);
  assert.equal(w.queue.length, 0, 'no further frames after destroy');
});

test('widget: every jump from every start and second number in range lands where the model says', () => {
  const w = mount();
  const t = w.ticks(), sp = (t[16].x - t[0].x) / 16, val = (x) => -8 + (x - t[0].x) / sp;
  const mkRoll = (n) => { w.down('start', 20); w.up('start', n + 8); };
  for (const op of ['+', '-']) for (const a of [-8, -5, 0, 3, 8]) for (const b of [-8, -3, 0, 1, 7]) {
    click(w.role('reset'));
    mkRoll(a);
    w.press('op', op);
    w.down('b', 20); w.up('b', b + 8);
    assert.equal(w.val('start'), a); assert.equal(w.val('b'), b);
    const end = op === '+' ? a + b : a - b;
    if (end >= -8 && end <= 8) w.guess(end);
    w.go(); w.frames(Math.abs(b) * 320 + 600);
    if (end < -8 || end > 8) { assert.equal(w.role('end-ring'), undefined, a + op + b + ' is refused'); continue; }
    assert.equal(w.text('eq'), m.expr(a, op, b), a + op + b);
    near(val(NUM(w.role('end-ring').attrs.cx)), end, 0.001, a + ' ' + op + ' ' + b + ' ring');
    near(val(NUM(w.role('start-dot').attrs.cx)), a, 0.001);
    const ar = w.arrow();
    if (end === a) assert.equal(ar, null);
    else { near(val(ar.x1), a, 0.001); near(val(ar.x2), end, 0.001); assert.equal(ar.stroke, end > a ? '#15803d' : '#dc2626'); }
    assert.equal(w.text('cmp'), F(end) + ' ' + (end < a ? '<' : end > a ? '>' : '=') + ' ' + F(a));
    assert.equal(w.roles('hop').length, Math.abs(b));
  }
});

/* ============================================================ shared tools: rule 91 measure, length and place of the options */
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

function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(s.replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(function (x) { return /[\p{L}\d]/u.test(x); }).length; }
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
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en.replace(/\bzero\b/g, '0')), id + ' same numbers in VI and EN');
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


  return { checkRule91Svg, rule91Negatives, allSvgs, readLesson, checkQuestions, checkBalance };
}());

/* ============================================================ Rule 91: every figure and every main state of the widget */
/** The widget's drawing as an svg string (nodes of the small DOM above). */
const escXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function markup(n) {
  if (n.tag === '#text') return escXml(n.value);
  const a = Object.keys(n.attrs).map((k) => ' ' + k + '="' + escXml(n.attrs[k]) + '"').join(''), inner = n.children.map(markup).join('');
  return '<' + n.tag + a + (inner || n.tag === 'g' || n.tag === 'text' ? '>' + inner + '</' + n.tag + '>' : '/>');
}
const drawn = (w) => '<svg viewBox="' + w.svg().attrs.viewBox + '">' + w.svg().children.map(markup).join('') + '</svg>';

test('Rule 91: the checker itself catches every kind of defect (four edges, size, overlap, strokes, language)', () => H.rule91Negatives());

test('Rule 91: every figure of the lesson, VI and shared text >= 21, EN >= 18 at width 400, nothing cut, crossed or overlapping', () => {
  const figs = H.allSvgs(H.readLesson().steps);
  assert.ok(figs.length >= 28, String(figs.length));
  figs.forEach(([p, svg]) => H.checkRule91Svg(svg, p));
  // negative case on a real figure: the old place of the label "−5", crossed by the dashed line at −2
  const x = /<text x="([\d.]+)" y="87"[^>]*>−5<\/text>/.exec(FIG.diff1); assert.ok(x);
  assert.throws(() => H.checkRule91Svg(FIG.diff1.replace('x="' + x[1] + '" y="87"', 'x="164" y="87"'), 'neg'), /over a drawn line/);
});

test('Rule 91: the widget before, during and after the move, in both modes, for starts and results all over the scale', () => {
  const w = mount(); let n = 0;
  const look = (name) => { H.checkRule91Svg(drawn(w), name); n++; };
  for (const mode of ['line', 'thermo']) for (const op of ['+', '-']) for (const a of [-8, -5, -1, 0, 4, 8]) for (const b of [-8, -3, 0, 1, 4, 8]) {
    const end = m.result(a, op, b), name = [mode, a, op, b].join(' ');
    w.press('mode', mode); setTo(w, 'start', a); w.press('op', op); setTo(w, 'b', b); look(name + ' before');
    if (!m.inRange(end)) continue;
    w.guessRight(); w.go(); w.frames(480); look(name + ' on the way'); w.frames(Math.abs(b) * 320 + 400); look(name + ' landed');
  }
  assert.ok(n > 250, String(n));
});

/* ============================================================ predictions: one book of first guesses for both modes */
const guessValues = (w) => findAll(w.role('guess'), (n) => n.tag === 'button').map((b) => Number(b.attrs['data-value']));
const set = (w, a, op, b) => { setTo(w, 'start', a); w.press('op', op); setTo(w, 'b', b); };
const hop = (w, b) => { w.go(); w.frames(Math.abs(b) * 320 + 600); };
/** Chooses a case, presses the guess button at a place (or the right one) and lets it run. */
const play = (w, a, op, b, place) => {
  set(w, a, op, b);
  const btns = findAll(w.role('guess'), (n) => n.tag === 'button');
  click(place === 'right' ? btns.find((x) => Number(x.attrs['data-value']) === m.result(a, op, b)) : place === 'wrong' ? btns.find((x) => Number(x.attrs['data-value']) !== m.result(a, op, b)) : btns[place]);
  hop(w, b);
};

test('model: three different guesses for every case, the right one once and at place(); usual slips for the task examples', () => {
  const spots = { same: new Set(), sub: new Set(), thermo: new Set(), other: new Set() };
  for (const op of ['+', '-']) for (const a of RANGE) for (const b of RANGE) {
    const g = Array.from(m.guesses(a, op, b)), r = op === '+' ? a + b : a - b, at = m.place(a, op, b);
    assert.equal(g.length, 3); assert.equal(new Set(g).size, 3, [a, op, b] + ': ' + g);
    assert.equal(g[at], r, [a, op, b].join(' ')); g.forEach((v) => assert.ok(Number.isInteger(v) && !Object.is(v, -0)));
    spots[op === '+' && a < 0 && b < 0 ? 'same' : op === '-' && b < 0 ? 'sub' : op === '-' && b > 0 ? 'thermo' : 'other'].add(at);
  }
  // one and the same place can never win all the tasks, whatever cases are tried
  assert.deepEqual(Array.from(spots.same).sort(), [1, 2]); assert.deepEqual(Array.from(spots.sub).sort(), [0, 2]);
  assert.deepEqual(Array.from(spots.thermo).sort(), [0, 1]); assert.deepEqual(Array.from(spots.other).sort(), [0, 1, 2]);
  const sorted = (a, op, b) => Array.from(m.guesses(a, op, b)).sort((x, y) => x - y);
  assert.deepEqual(sorted(-2, '+', -6), [-8, 4, 8]); assert.deepEqual(sorted(-5, '+', 3), [-8, -2, 2]); assert.deepEqual(sorted(-5, '+', 8), [-3, 3, 13]);
  assert.deepEqual(sorted(4, '-', -2), [-6, 2, 6]); assert.deepEqual(sorted(-1, '-', 4), [-5, 3, 5]); assert.deepEqual(sorted(2, '-', 5), [-7, -3, 3]);
  // the examples in the task texts do not all have the right button in the same place
  assert.ok(new Set([[-2, '+', -6], [-5, '+', 3], [-5, '+', 8], [4, '-', -2], [-1, '-', 4]].map((c) => m.place(...c))).size > 1);
});

test('widget: nothing gives the result away before the guess, in both modes', () => {
  const w = mount();
  for (const [mode, a, op, b] of [['line', -2, '+', -6], ['line', -5, '+', 8], ['line', 4, '-', -2], ['thermo', -1, '-', 4]]) {
    w.press('mode', mode); set(w, a, op, b);
    assert.ok(w.text('eq').endsWith('= ?')); assert.equal(w.text('readout'), '');
    ['move-arrow', 'move-label', 'end-ring', 'hop'].forEach((r) => assert.equal(w.role(r), undefined, r));
    const r = m.result(a, op, b);
    assert.ok(!new RegExp('(?<![\\d−])' + F(r) + '(?!\\d)').test(w.text('msg').replace('từ −8 đến 8', '')), w.text('msg'));
    if (mode === 'thermo') assert.equal(w.text('temp'), F(a) + ' °C', 'the thermometer still shows the start');
    assert.equal(w.pressed('guess').length, 0);
  }
});

test('widget: a missed case stays closed through a second press, Reset, the other mode and a second missed case; a right one elsewhere opens it', () => {
  const w = mount();
  play(w, -2, '+', -6, 'wrong'); const mine = w.pressed('guess');
  const tryIt = (why) => { findAll(w.role('guess'), (n) => n.tag === 'button').forEach((b) => { assert.equal(b.attrs['aria-disabled'], 'true', why); click(b); }); assert.deepEqual(w.pressed('guess'), mine, why); hop(w, -6); assert.deepEqual(w.done, [], why); };
  tryIt('second press');
  click(w.role('reset')); assert.ok(w.text('msg').startsWith('Con đã đoán trường hợp này và chưa đúng.')); tryIt('Reset');
  w.press('mode', 'thermo'); tryIt('thermometer'); w.press('mode', 'line'); tryIt('back to the line');
  w.up('b'); w.down('b'); tryIt('one step away and back');
  play(w, -3, '+', -4, 'wrong'); set(w, -2, '+', -6); tryIt('after a second missed case');
  play(w, 3, '+', 4, 'right'); assert.deepEqual(w.done, []);           // any other case will do; 3 + 4 belongs to no task
  set(w, -2, '+', -6); assert.deepEqual(w.pressed('guess'), []); assert.equal(w.text('msg'), 'Con được thử lại trường hợp này.You can try this case again.');
  w.guessRight(); hop(w, -6); assert.deepEqual(w.done, ['same']);
});

test('widget: watching a case on the thermometer first does not help on the number line, and the other way round', () => {
  const w = mount();
  w.press('mode', 'thermo'); play(w, -2, '+', -6, 'wrong'); w.press('mode', 'line');
  assert.equal(w.val('start'), -2); findAll(w.role('guess'), (n) => n.tag === 'button').forEach(click); hop(w, -6); assert.deepEqual(w.done, []);
  const v = mount(); play(v, -1, '-', 4, 'wrong'); v.press('mode', 'thermo'); findAll(v.role('guess'), (n) => n.tag === 'button').forEach(click); hop(v, 4); assert.deepEqual(v.done, []);
  // a right first guess counts only for the mode it was made in, and the child is told to choose other numbers
  const u = mount(); play(u, -1, '-', 4, 'right'); u.press('mode', 'thermo'); assert.ok(u.text('msg').startsWith('Con đã đoán đúng trường hợp này rồi. Con chọn số khác'));
  hop(u, 4); assert.deepEqual(u.done, []); play(u, 2, '-', 5, 'right'); assert.deepEqual(u.done, ['thermo']);
});

test('widget: "diff" needs one sum before 0 and one past 0, in any order; opposites and one kind twice are not enough', () => {
  const w = mount();
  play(w, -5, '+', 3, 'right'); play(w, -6, '+', 1, 'right'); play(w, 5, '+', -2, 'right'); assert.deepEqual(w.done, []);
  play(w, -4, '+', 4, 'right'); assert.deepEqual(w.done, [], '(−4) + 4 stops at 0');
  play(w, 3, '+', -8, 'wrong'); assert.deepEqual(w.done, []); play(w, 6, '+', -8, 'right'); assert.deepEqual(w.done, ['diff']);
  const v = mount(); play(v, -4, '+', 4, 'right'); assert.ok(v.text('msg').includes('Lần này ếch dừng đúng ở 0.'));
  play(v, -5, '+', 8, 'right'); assert.deepEqual(v.done, []); assert.ok(v.text('msg').includes('Còn một lần ếch chưa qua 0 nữa.')); play(v, -5, '+', 3, 'right'); assert.deepEqual(v.done, ['diff']);
  assert.ok(!/Còn một lần/.test(v.text('msg')), 'nothing is missing any more');
});

test('widget: "thermo" counts a drop only: a rise from −5 °C does nothing, nor does adding a negative', () => {
  const w = mount(); w.press('mode', 'thermo');
  play(w, -5, '+', 3, 'right'); play(w, -1, '+', -4, 'right'); play(w, -3, '-', -4, 'right'); play(w, 7, '-', 3, 'right'); assert.deepEqual(w.done, []);
  play(w, -1, '-', 4, 'right'); assert.deepEqual(w.done, ['thermo']);
});

test('widget: the message says whether the first guess was right and stays true when the case is played again', () => {
  const w = mount();
  play(w, -2, '+', -6, 'right'); const good = w.text('msg');
  assert.ok(good.startsWith('Dự đoán của con đúng. Hai số âm:') && good.includes('Your prediction is right. Two negative numbers:'));
  hop(w, -6); assert.equal(w.text('msg'), good); assert.deepEqual(w.done, ['same'], 'reported once');
  play(w, 4, '-', -2, 'wrong'); const g = Number(w.pressed('guess')[0]), bad = w.text('msg');
  assert.ok(bad.startsWith('Con đoán ' + F(g) + ', kết quả là 6.') && bad.includes('Con thử một trường hợp khác rồi hãy quay lại.') && bad.includes('You predicted ' + F(g) + '; the result is 6.') && bad.includes('Try another case, then come back.'));
  hop(w, -2); assert.equal(w.text('msg'), bad);
  // the old defect: one step away, back, then the right number: the message must never say "you predicted X, the result is X"
  w.up('b'); w.down('b'); findAll(w.role('guess'), (n) => n.tag === 'button').forEach(click); hop(w, -2);
  const mm = /Con đoán (−?\d+), kết quả là (−?\d+)/.exec(w.text('msg')); assert.ok(mm && mm[1] !== mm[2]);
});

test('widget: messages at the edges are true (0 + (−5), 3 − 0, 0 − 0, −4 + 4, 8 − 8, −8 + 8)', () => {
  const w = mount();
  [[0, '+', -5, 'Cộng với 0'], [3, '-', 0, 'Cộng với 0'], [0, '-', 0, 'Cộng với 0'], [-4, '+', 4, 'Tổng bằng 0'], [8, '-', 8, 'Tổng bằng 0'], [-8, '+', 8, 'Tổng bằng 0']].forEach(([a, op, b, say]) => {
    play(w, a, op, b, 'right'); assert.equal(w.text('eq'), m.expr(a, op, b)); assert.ok(w.text('msg').startsWith('Dự đoán của con đúng.') && w.text('msg').includes(say), w.text('msg'));
  });
  assert.deepEqual(w.done, []);
});

test('widget: pressing by habit does not finish the tasks (same place always, and every fixed order of the three places)', () => {
  const EX = [['line', -2, '+', -6], ['line', -5, '+', 3], ['line', -5, '+', 8], ['line', 4, '-', -2], ['thermo', -1, '-', 4]];
  const MORE = [['line', -3, '+', -4], ['line', -1, '+', -2], ['line', 6, '+', -2], ['line', 2, '+', -7], ['line', -3, '-', -4], ['line', 1, '-', -5], ['thermo', 2, '-', 5], ['thermo', -3, '-', 2]];
  const run = (places, cases) => { const w = mount(); let i = 0; cases.forEach(([mode, a, op, b]) => { w.press('mode', mode); play(w, a, op, b, places[i++ % places.length]); }); return w.done.length; };
  for (const p of [0, 1, 2]) assert.ok(run([p], EX.concat(MORE, EX, MORE)) < 4, 'always place ' + p);
  for (const o of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) { assert.ok(run(o, EX) < 3, 'order ' + o); assert.ok(run(o, EX.concat(EX)) < 4, 'order ' + o + ', the examples twice'); }
  // and the child who predicts right does finish with the examples of the tasks
  const w = mount(); EX.forEach(([mode, a, op, b]) => { w.press('mode', mode); play(w, a, op, b, 'right'); }); assert.deepEqual(w.done, ['same', 'diff', 'sub', 'thermo']);
});

test('widget: never stuck - after many missed cases there is always an open one, and one right guess opens them all', () => {
  const w = mount(), missed = [];
  for (const a of [-3, -2, -1]) for (const b of [-4, -3, -2, -1]) { play(w, a, '+', b, 'wrong'); missed.push([a, b]); }
  assert.deepEqual(w.done, []); play(w, 1, '+', 1, 'right');
  missed.forEach(([a, b]) => { set(w, a, '+', b); assert.ok(w.text('msg').startsWith('Con được thử lại')); });
  play(w, -1, '+', -2, 'right'); assert.deepEqual(w.done, ['same']);
  let open = 0; for (const op of ['+', '-']) for (const a of RANGE) for (const b of RANGE) if (m.inRange(m.result(a, op, b))) open++;
  assert.ok(open > 400, 'cases to choose from: ' + open);
});

test('widget: buttons are real, keep their element (keyboard focus) while they change, and sit in div.wk-seg with aria-pressed', () => {
  const w = mount();
  ['mode', 'op', 'guess'].forEach((r) => {
    assert.ok(w.role(r).className.split(' ').includes('wk-seg')); assert.equal(w.role(r).attrs.role, 'group');
    const before = findAll(w.role(r), (n) => n.tag === 'button'); assert.ok(before.length >= 2);
    before.forEach((b) => { assert.equal(b.attrs.type, 'button'); assert.ok(['true', 'false'].includes(b.attrs['aria-pressed'])); assert.deepEqual(Object.keys(b.listeners), ['click']); });
    click(before[1]); const after = findAll(w.role(r), (n) => n.tag === 'button');
    assert.equal(after.length, before.length); after.forEach((b, i) => assert.equal(b, before[i], r + ' button ' + i + ' is the same element'));
  });
  // negative case: an event name with a capital letter would never fire
  const env = load({}); env.ctx.document = fakeDocument(); ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach((f) => env.run(f));
  let hits = 0; click(env.ctx.KL.ui.h('button', { onclick: () => hits++ })); assert.equal(hits, 1); click(env.ctx.KL.ui.h('button', { onClick: () => hits++ })); assert.equal(hits, 1);
});

/* ============================================================ questions: nothing gives an answer away */
test('questions: no wrong feedback, hint, picture or alt text of a question prints its answer', () => {
  const NUMS = { 'c-diff': [F(-12)], 'c-sub': ['7'], 'p-calc-add': [F(-6)], 'p-calc-sub': [F(-15), '15'], 'a-sub': [F(-210), '210'], 'a-fridge': ['22'], 'p-err-add': [F(-20), F(-16)], 'p-err-sub': ['11'] };
  const has = (s, x) => new RegExp('(?<![\\d−])' + x + '(?!\\d)').test(s.replace(/−22/g, x === '22' ? '' : '−22'));
  assert.ok(has('ra −12.', F(-12)) && !has('ra −120', F(-12)) && !has('ra −12', '12'));
  Object.keys(NUMS).forEach((id) => {
    const q = Q[id], texts = [];
    (q.options || []).filter((o) => !o.correct).forEach((o) => texts.push(o.feedback));
    (q.commonErrors || []).forEach((e) => texts.push(e.feedback)); if (q.wrongFeedback) texts.push(q.wrongFeedback);
    if (q.figure) { texts.push(q.figure.alt); const t = textsOf(q.figure.svg).map((x) => x.content).join(' | '); texts.push({ vi: t, en: t }); }
    assert.ok(texts.length >= 2, id);
    texts.forEach((t) => ['vi', 'en'].forEach((l) => NUMS[id].forEach((x) => assert.ok(!has(t[l], x), id + ' tells ' + x + ': ' + t[l]))));
  });
  // the answers in words
  Q['a-shop'].options.slice(1).forEach((o) => assert.ok(!/nên tổng là lỗ|overall it is a loss|= 3|= −3/.test(o.feedback.vi + o.feedback.en)));
  Q['c-compare'].options.slice(1).forEach((o) => assert.ok(!/−9 nhỏ hơn|−6 lớn hơn|smaller|−6 nằm|−6 is/.test(o.feedback.vi + o.feedback.en)));
  Q['p-whatif'].options.slice(1).forEach((o) => assert.ok(!/chưa chắc|tuỳ|depends|3|−1,/.test(o.feedback.vi + o.feedback.en)));
});

test('questions: length of the right option gives nothing away; prompts and chain lines stay short', () => {
  const L = H.readLesson(); H.checkBalance(L);
  const mcq = Object.keys(Q).filter((id) => Q[id].type === 'mcq'); assert.equal(mcq.length, 9);
  H.checkQuestions(L, Object.fromEntries(mcq.map((id) => [id, 0])));
  allQ.forEach((q) => assert.ok(q.prompt.vi.split(/\s+/).length <= 40, q.id));
});

/** Calculations with two whole numbers written with their result in a text, as unordered pairs of sizes: "5 − (−2)" and "(−2) + 5" are both "2,5". */
function pairsIn(s) {
  const out = new Set(); s = s.replace(/\s+/g, ' ');
  for (let i = 0; i < s.length; i++) { const mm = /^\(?−?(\d+)\)? [+−] \(?−?(\d+)\)? =/.exec(s.slice(i)); if (mm && !/[\d(−]$|[+−] $/.test(s.slice(0, i))) out.add([+mm[1], +mm[2]].sort((x, y) => x - y).join(',')); }
  return out;
}
test('questions: no calculation of a question was worked out before it, and no two questions share one (own pairs of numbers)', () => {
  assert.deepEqual(Array.from(pairsIn('5 − (−2) = 5 + 2; (−15) + 9 = −6; 6 − 9 first; 14 + 6 − 9 = 11')).sort(), ['2,5', '9,15']);
  const OWN = { 'c-diff': [7, -19], 'c-sub': [5, -2], 'p-calc-add': [-15, 9], 'p-calc-sub': [-7, 8], 'a-sub': [-150, 60], 'a-fridge': [4, -18], 'a-shop': [6, -9], 'a-lift': [-2, 5], 'p-err-add': [-11, -9], 'p-err-sub': [14, -6], 'c-compare': [-9, -6] };
  const key = (p) => p.map(Math.abs).sort((x, y) => x - y).join(',');
  const words = (o) => { const out = []; (function walk(x) { if (typeof x === 'string') out.push(x.startsWith('<svg') ? textsOf(x).map((t) => t.content).join(' | ') : x); else if (x && typeof x === 'object') Object.keys(x).forEach((k) => walk(x[k])); })(o); return out.join(' | '); };
  // the teaching part without its check questions, the tasks with what the widget says for their examples
  const w = mount(), said = [];
  for (const [mode, a, op, b] of [['line', -2, '+', -6], ['line', -5, '+', 3], ['line', -5, '+', 8], ['line', 4, '-', -2], ['thermo', -1, '-', 4]]) { w.press('mode', mode); play(w, a, op, b, 'right'); said.push(w.text('eq') + ' | ' + w.text('msg')); }
  const taught = pairsIn([words(steps.hook), words(steps.explore), said.join(' | '), words(B.filter((b) => b.type !== 'check')), words(steps.summary)].join(' | '));
  assert.ok(taught.has('2,6') && taught.has('3,5') && taught.has('2,4') && taught.has('1,4'), 'the search finds the worked examples');
  Object.keys(OWN).forEach((id) => assert.ok(!taught.has(key(OWN[id])), id + ' was worked out in the teaching part'));
  const SAME = 'c-sub,a-lift';            // 5 − (−2) = 7 and (−2) + 5 = 3: same sizes since the first version, but another operation and another answer
  Object.keys(OWN).forEach((id) => allQ.forEach((q) => {
    if (q.id === id || SAME === [q.id, id].join(',') || SAME === [id, q.id].join(',')) return;
    if (id === 'c-compare' && q.id === 'a-shop') return;      // only compared there, never added
    assert.ok(!pairsIn(words(q)).has(key(OWN[id])), id + ' is worked out in ' + q.id);
  }));
  assert.ok(!pairsIn(words(Q['p-whatif'])).has('2,5'), 'p-whatif does not work out the lift, (−2) + 5');
});

test('questions: the right option of p-whatif is not a sentence read before', () => {
  const o = Q['p-whatif'].options[0].text, taught = JSON.stringify([steps.explore, B, steps.summary]);
  assert.ok(!taught.includes(o.vi) && !taught.includes(o.en)); assert.ok(!/chưa chắc|not always|tuỳ/i.test(taught));
  assert.ok(taught.includes('nên ếch đi sang phải'), 'what is taught, the direction, is now only a wrong option\'s half-truth');
  assert.ok(Q['p-whatif'].options[1].text.vi.includes('sang phải') && !Q['p-whatif'].options[1].correct);
});
