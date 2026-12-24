/* Pure model (scale / readsAs / checkReading ...), every drawn figure read back from its SVG (tick marks, needles, liquid,
 * sight lines), the widget run in a tiny fake DOM, answers and safety for the p6-measuring lesson.
 * Expected numbers are worked out here from the lesson's own claims (stated GHĐ, ĐCNN, readings) and from the geometry
 * (two ticks give the scale), not copied from what the code returns. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p6-measuring'] });
const WIDGET = 'p6-measuring/read-tool';
const m = KL.widgets[WIDGET].model;
const lesson = KL.lessons['p6-measuring'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const callouts = blocks.filter((b) => b.type === 'callout');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps == null ? 1e-6 : eps), (msg || '') + ' ' + a + ' != ' + b);
const KINDS = ['ruler', 'scale', 'thermo'];
const SEEDS = Array.from({ length: 300 }, (_, i) => i);

/* ---- number text, written here on purpose (not taken from the lesson) ---- */
const MINUS = '−';
const decs = (x) => { const s = String(x), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; };
function numText(x, lang) {   // typed number: decimal comma (vi) / point (en), real minus sign
  const s = String(Math.abs(x)).replace('.', lang === 'en' ? '.' : ',');
  return (x < 0 ? MINUS : '') + s;
}
const toNum = (s) => parseFloat(String(s).replace(MINUS, '-').replace(/\s/g, '').replace(',', '.'));

/* ---- reading figures ---- */
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tags = (svg, name) => svg.match(new RegExp('<' + name + '\\b[^>]*>', 'g')) || [];
const N = (v) => (v == null ? NaN : +v);
const lines = (svg) => tags(svg, 'line').map((t) => ({ x1: N(attr(t, 'x1')), y1: N(attr(t, 'y1')), x2: N(attr(t, 'x2')), y2: N(attr(t, 'y2')), stroke: attr(t, 'stroke'), dash: attr(t, 'stroke-dasharray'), cls: attr(t, 'class'), v: attr(t, 'data-v') }));
const rects = (svg) => tags(svg, 'rect').map((t) => ({ x: N(attr(t, 'x')), y: N(attr(t, 'y')), w: N(attr(t, 'width')), h: N(attr(t, 'height')), fill: attr(t, 'fill'), stroke: attr(t, 'stroke'), dash: attr(t, 'stroke-dasharray'), cls: attr(t, 'class'), v: attr(t, 'data-v'), rx: attr(t, 'rx') }));
const circles = (svg) => tags(svg, 'circle').map((t) => ({ cx: N(attr(t, 'cx')), cy: N(attr(t, 'cy')), r: N(attr(t, 'r')), fill: attr(t, 'fill'), stroke: attr(t, 'stroke') }));
const ellipses = (svg) => tags(svg, 'ellipse').map((t) => ({ cx: N(attr(t, 'cx')), cy: N(attr(t, 'cy')), rx: N(attr(t, 'rx')), fill: attr(t, 'fill') }));
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
function texts(svg) {
  const out = [], re = /<text\b([^>]*)>([^<]*)<\/text>/g; let r;
  while ((r = re.exec(svg))) out.push({ x: N(attr(' ' + r[1], 'x')), y: N(attr(' ' + r[1], 'y')), cls: attr(' ' + r[1], 'class'), fill: attr(' ' + r[1], 'fill'), s: unesc(r[2]) });
  return out;
}
const textsVi = (svg) => texts(svg).filter((t) => t.cls !== 'en');
const textsEn = (svg) => texts(svg).filter((t) => t.cls === 'en');
const hasVi = (svg, s) => textsVi(svg).some((t) => t.s === s);
const tickLines = (svg) => lines(svg).filter((l) => l.cls === 'tick').map((l) => Object.assign({}, l, { val: +l.v }));
const needleLine = (svg) => lines(svg).filter((l) => l.cls === 'needle');
const intLabels = (svg) => textsVi(svg).filter((t) => t.cls == null && /^[−-]?\d+$/.test(t.s));   // numbers written on a scale
const pathTip = (svg, fill) => { const p = tags(svg, 'path').find((t) => attr(t, 'fill') === fill); const r = p && attr(p, 'd').match(/L([\d.]+),([\d.]+)/); return r ? { x: +r[1], y: +r[2] } : null; };
const pure = (s) => +s.replace(MINUS, '-').replace(/\s/g, '');
const angleOf = (cx, cy, x, y) => Math.atan2(x - cx, cy - y) * 180 / Math.PI;   // clockwise from 12 o'clock
const dist = (cx, cy, x, y) => Math.hypot(x - cx, y - cy);
const frac = (v, lo, hi) => (v - lo) / (hi - lo);

/* figures, found by position in the lesson (the structure itself is asserted in the first test) */
const F = {
  units: chains[0].items[0].svg, ghd: chains[0].items[1].svg, dcnn: chains[0].items[2].svg,
  checkRuler: checkOf('c-ruler').figure.svg,
  choose: chains[1].items[0].svg, zero: chains[1].items[1].svg, eye: chains[1].items[2].svg, read: chains[1].items[3].svg,
  dial: chains[2].items[0].svg, zeroScale: chains[2].items[1].svg, readScale: chains[2].items[2].svg,
  checkDial: checkOf('c-dial').figure.svg,
  hands: chains[3].items[0].svg, celsius: chains[3].items[1].svg, expand: chains[3].items[2].svg, types: chains[3].items[3].svg,
  dcnnThermo: practiceOf('p-dcnn').figure.svg, hook: steps.hook.figure.svg, map: steps.summary.figure.svg
};

/* ================= 0. structure ================= */
test('structure: the lesson validates, four chains of 3/4/3/4 pictures, three tasks, one registered widget', () => {
  same(KL.validate.lesson(lesson), []);
  assert.equal(lesson.version, 5);
  same(chains.map((c) => c.items.length), [3, 4, 3, 4]);
  assert.equal(typeof KL.widgets[WIDGET], 'function');
  assert.equal(steps.explore.widget, WIDGET);
  same(steps.explore.tasks.map((t) => t.id), ['ruler', 'scale', 'thermo']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true));
  Object.keys(F).forEach((k) => assert.ok(/^<svg /.test(F[k]) && /<\/svg>$/.test(F[k]), k));
});

/* ================= 1. pure model ================= */
test('rng: mulberry32, same seed same stream, values in [0, 1)', () => {
  const ref = (seed) => { let s = seed >>> 0; return () => { s += 0x6D2B79F5; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  [0, 1, 42, 12345, 4294967295].forEach((seed) => {
    const a = m.rng(seed), b = m.rng(seed), r = ref(seed);
    for (let i = 0; i < 20; i++) { const x = a(); assert.equal(x, b()); assert.equal(x, r()); assert.ok(x >= 0 && x < 1); }
  });
  const x = m.rng(1)(), y = m.rng(2)();
  assert.notEqual(x, y);
});

test('parse: decimal comma or point, − or -, thousands space, trailing unit; anything else is NaN', () => {
  const eq = (s, v) => assert.equal(m.parse(s), v, JSON.stringify(s));
  eq('12', 12); eq('12,5', 12.5); eq('12.5', 12.5); eq('12.5 cm', 12.5); eq('12,5cm', 12.5); eq('  7 ', 7);
  eq('−3,5', -3.5); eq('-3,5', -3.5); eq(MINUS + '9', -9); eq('1 000', 1000); eq('1000 g', 1000); eq('36,6 °C', 36.6); eq('36.6°C', 36.6);
  eq('500 G', 500); eq('0', 0); eq('0,5', 0.5); eq(12.5, 12.5); eq(-9, -9);
  ['', '  ', 'abc', 'cm', '1,2,3', '1..2', '--3', '3-', MINUS, ',5', '5,', null, undefined].forEach((s) => assert.ok(Number.isNaN(m.parse(s)), JSON.stringify(s)));
});

test('fmt: decimal comma in vi and point in en, a real minus sign, groups of three from 1 000', () => {
  assert.equal(m.fmt(0.5, 'vi', 1), '0,5'); assert.equal(m.fmt(0.5, 'en', 1), '0.5');
  assert.equal(m.fmt(41.1, 'vi', 1), '41,1'); assert.equal(m.fmt(41.1, 'en', 1), '41.1');
  assert.equal(m.fmt(-9, 'vi'), MINUS + '9'); assert.equal(m.fmt(-9, 'en'), MINUS + '9');
  assert.equal(m.fmt(-0.5, 'vi', 1), MINUS + '0,5'); assert.equal(m.fmt(-0.5, 'en', 1), MINUS + '0.5');
  assert.equal(m.fmt(15, 'vi', 0), '15'); assert.equal(m.fmt(1, 'vi', 1), '1,0');
  assert.match(m.fmt(1000, 'vi'), /^1\s000$/); assert.match(m.fmt(1500, 'en'), /^1\s500$/); assert.equal(m.fmt(999, 'vi'), '999');
  assert.equal(m.fmt(0.1 + 0.2, 'vi'), '0,3', 'no float noise');
  [-20, -9.5, 0, 3.25, 41.1].forEach((x) => { assert.equal(m.parse(m.fmt(x, 'vi')), x); assert.equal(m.parse(m.fmt(x, 'en')), x); });
  assert.ok(!/-/.test(m.fmt(-3, 'vi')), 'never a hyphen');
});

test('gaps / ticks / labels / frac / angle on hand-made scales', () => {
  const med = { min: 35, max: 42, step: 0.1, label: 1 };
  assert.equal(m.gaps(med), 70);
  const t = m.ticks(med);
  assert.equal(t.length, 71); t.forEach((v, i) => assert.equal(v, +(35 + i / 10).toFixed(1), 'tick ' + i));
  same(m.labels(med), [35, 36, 37, 38, 39, 40, 41, 42]);
  const alc = { min: -20, max: 50, step: 1, label: 10 };
  assert.equal(m.gaps(alc), 70); same(m.labels(alc), [-20, -10, 0, 10, 20, 30, 40, 50]);
  same(m.ticks(alc).slice(0, 3), [-20, -19, -18]);
  const dial = { min: 0, max: 500, step: 10, label: 100 };
  assert.equal(m.gaps(dial), 50); same(m.labels(dial), [0, 100, 200, 300, 400, 500]);
  const r = { min: 0, max: 10, step: 0.2, label: 1 };
  assert.equal(m.gaps(r), 50); same(m.ticks(r).slice(0, 4), [0, 0.2, 0.4, 0.6]);
  close(m.frac(dial, 0), 0); close(m.frac(dial, 500), 1); close(m.frac(dial, 125), 0.25); close(m.frac(alc, -20), 0); close(m.frac(alc, 15), 0.5);
  close(m.angle(dial, 0), -135); close(m.angle(dial, 500), 135); close(m.angle(dial, 250), 0); close(m.angle(dial, 125), -67.5); close(m.angle(dial, 340), 48.6);
});

test('tools: the possible ranges are exactly the ones the lesson text promises (rulers in cm, dials in g, thermometers in °C)', () => {
  const seen = { ruler: new Set(), scale: new Set(), thermo: new Set() };
  KINDS.forEach((k) => SEEDS.forEach((s) => { const c = m.scale(k, s); seen[k].add([c.min, c.max, c.step, c.label].join('/')); }));
  same([...seen.ruler].sort(), ['0/10/0.2/1', '0/10/0.5/1', '0/15/0.5/5', '0/20/1/5', '0/25/0.5/5', '0/30/1/5']);
  same([...seen.scale].sort(), ['0/1000/20/200', '0/1000/50/200', '0/2000/50/500', '0/3000/100/500', '0/500/20/100']);
  same([...seen.thermo].sort(), ['-10/50/1/10', '-20/100/5/20', '0/100/5/20', '35/42/0.1/1']);
  // no tool of the game is the ruler, the dial or the thermometer that a later question asks about
  const all = KINDS.flatMap((k) => m.TOOLS[k].options.map((o) => [k, o.min, o.max, o.step, o.label].join('/')));
  ['ruler/0/20/0.5/2', 'scale/0/500/10/100'].forEach((t) => assert.ok(!all.includes(t), t));
  m.TOOLS.thermo.options.forEach((o) => { assert.notEqual(o.step, 2); assert.notEqual(Math.round(o.label / o.step), 5, 'p-dcnn has 5 gaps of 2 °C'); assert.ok(!(o.min === 0 && o.max === 100 && o.step === 1), 'thermometer B of a-fever'); });
  same(m.KINDS, KINDS);
  assert.equal(m.TOOLS.ruler.unit, 'cm'); assert.equal(m.TOOLS.scale.unit, 'g'); assert.equal(m.TOOLS.thermo.unit, '°C');
  KINDS.forEach((k) => { assert.ok(m.TOOLS[k].name.vi && m.TOOLS[k].name.en && m.TOOLS[k].end.vi && m.TOOLS[k].end.en, k); });
});

test('scale(): known seeds', () => {
  const r0 = m.scale('ruler', 0), s0 = m.scale('scale', 0), t1 = m.scale('thermo', 1), t11 = m.scale('thermo', 11);
  [r0.min, r0.max, r0.step, r0.value, r0.unit].forEach((x, i) => assert.equal(x, [0, 20, 1, 16, 'cm'][i]));
  [s0.min, s0.max, s0.step, s0.value, s0.unit].forEach((x, i) => assert.equal(x, [0, 1000, 20, 660, 'g'][i]));
  [t1.min, t1.max, t1.step, t1.value, t1.unit, t1.medical].forEach((x, i) => assert.equal(x, [35, 42, 0.1, 41.1, '°C', true][i]));
  [t11.min, t11.max, t11.step, t11.value].forEach((x, i) => assert.equal(x, [-10, 50, 1, -2][i]));
  assert.equal(r0.medical, false); assert.equal(t11.medical, false);
  same(m.scale('ruler', 7), m.scale('ruler', 7), 'deterministic');
  assert.equal(m.scale('nonsense', 3).kind, 'ruler', 'unknown kind falls back to a ruler');
});

test('scale() invariants for 300 seeds of every kind', () => {
  KINDS.forEach((kind) => {
    const values = new Set();
    SEEDS.forEach((seed) => {
      const sc = m.scale(kind, seed), at = kind + ' #' + seed, per = Math.round(sc.label / sc.step), n = Math.round((sc.max - sc.min) / sc.step);
      assert.equal(sc.kind, kind, at); assert.equal(sc.unit, kind === 'ruler' ? 'cm' : kind === 'scale' ? 'g' : '°C', at);
      // the reading sits on mark `mark`: value = min + mark x step, written with the step's own decimals
      close(sc.value, sc.min + sc.mark * sc.step, 1e-9, at);
      assert.equal(sc.value, +(sc.min + sc.mark * sc.step).toFixed(decs(sc.step)), at + ' no float noise');
      assert.ok(Number.isInteger(sc.mark) && sc.mark > 0 && sc.mark < n, at + ' strictly inside the scale');
      assert.ok(sc.value > sc.min && sc.value < sc.max, at);
      // never exactly on a written number: the child has to count marks
      assert.ok(sc.mark % per !== 0, at + ' on a written number'); assert.ok(sc.value !== sc.min && sc.value !== sc.max);
      assert.ok(Math.abs((sc.value - sc.min) / sc.label - Math.round((sc.value - sc.min) / sc.label)) > 1e-9, at + ' value is not a multiple of the label gap');
      // geometry of the tool
      assert.ok(n <= 70 && n >= 10, at + ' ' + n + ' gaps'); assert.equal(m.gaps(sc), n, at);
      assert.ok(per >= 2 && Math.abs(per * sc.step - sc.label) < 1e-9, at + ' the label gap is a whole number of steps');
      const t = m.ticks(sc); assert.equal(t.length, n + 1, at);
      for (let i = 1; i < t.length; i++) close(t[i] - t[i - 1], sc.step, 1e-9, at + ' even steps');
      assert.equal(t[0], sc.min); assert.equal(t[n], sc.max); assert.ok(t.includes(sc.value), at + ' reading is a tick');
      const L = m.labels(sc);
      assert.equal(L[0], sc.min, at); assert.equal(L[L.length - 1], sc.max, at + ' last written number = GHĐ'); assert.equal(L.length, n / per + 1, at);
      for (let i = 1; i < L.length; i++) close(L[i] - L[i - 1], sc.label, 1e-9, at);
      L.forEach((v) => assert.ok(t.includes(v), at + ' a written number sits on a tick'));
      assert.ok(m.frac(sc, sc.value) > 0 && m.frac(sc, sc.value) < 1, at);
      close(m.angle(sc, sc.value), -135 + 270 * (sc.value - sc.min) / (sc.max - sc.min), 1e-9, at);
      assert.equal(sc.medical, kind === 'thermo' && sc.min === 35, at + ' only the 35-42 thermometer is medical');
      values.add(sc.value);
    });
    assert.ok(values.size > 25, kind + ' gives many different readings');
  });
});

test('scale(): the three kinds and different seeds are not the same tool; seeds reach negative thermometer readings', () => {
  assert.notDeepEqual(JSON.parse(JSON.stringify(m.scale('ruler', 0))), JSON.parse(JSON.stringify(m.scale('ruler', 1))));
  const neg = SEEDS.map((s) => m.scale('thermo', s)).filter((c) => c.value < 0);
  assert.ok(neg.length > 10, 'enough thermometers read below 0: ' + neg.length);
  neg.forEach((c) => { assert.ok(c.min < 0); assert.ok(c.value > c.min); });
  assert.ok(SEEDS.some((s) => m.scale('thermo', s).medical), 'medical thermometer is reachable');
});

test('readsAs: reading as text, vi comma / en point, − for negatives', () => {
  assert.equal(m.readsAs(m.scale('ruler', 0)).vi, '16 cm');
  assert.equal(m.readsAs(m.scale('scale', 0)).vi, '660 g');
  const t1 = m.readsAs(m.scale('thermo', 1)); assert.equal(t1.value, 41.1); assert.equal(t1.vi, '41,1 °C'); assert.equal(t1.en, '41.1 °C');
  const t11 = m.readsAs(m.scale('thermo', 11)); assert.equal(t11.vi, MINUS + '2 °C'); assert.equal(t11.en, MINUS + '2 °C');
  KINDS.forEach((k) => SEEDS.forEach((s) => {
    const sc = m.scale(k, s), R = m.readsAs(sc);
    assert.equal(R.value, sc.value);
    const shown = Math.abs(sc.value).toFixed(decs(sc.step)).replace(/^(\d{1,3})(\d{3})(?=\D|$)/, '$1 $2'), sign = sc.value < 0 ? MINUS : '';   // written with as many decimals as the ĐCNN: 17,0 cm on a 0,5 cm ruler
    assert.equal(R.vi, sign + shown.replace('.', ',') + ' ' + sc.unit);
    assert.equal(R.en, sign + shown + ' ' + sc.unit);
    assert.ok(!/\./.test(R.vi) && !/,/.test(R.en), 'decimal mark per language');
    assert.ok(!/-/.test(R.vi + R.en), 'no hyphen minus');
  }));
});

test('countFrom: the written number just below the reading and the marks after it', () => {
  same(m.countFrom(m.scale('ruler', 0)), { base: 15, marks: 1 });
  same(m.countFrom(m.scale('scale', 0)), { base: 600, marks: 3 });
  same(m.countFrom(m.scale('thermo', 1)), { base: 41, marks: 1 });
  same(m.countFrom(m.scale('thermo', 11)), { base: -10, marks: 8 });
  KINDS.forEach((k) => SEEDS.forEach((s) => {
    const sc = m.scale(k, s), cf = m.countFrom(sc), per = Math.round(sc.label / sc.step);
    const base = sc.min + Math.floor((sc.value - sc.min) / sc.label + 1e-9) * sc.label;
    close(cf.base, base, 1e-9); assert.ok(m.labels(sc).includes(cf.base));
    assert.ok(Number.isInteger(cf.marks) && cf.marks >= 1 && cf.marks < per, 'marks after the number: 1..' + (per - 1));
    close(cf.base + cf.marks * sc.step, sc.value, 1e-9);
  }));
});

test('solution(): the worked answer states GHĐ, ĐCNN = gap : number of gaps, and base + marks x ĐCNN = reading', () => {
  same(m.solution(m.scale('thermo', 1)), {
    vi: 'GHĐ = 42 °C. ĐCNN = 1 °C : 10 = 0,1 °C. Số đo = 41 + 1 × 0,1 = 41,1 °C.',
    en: 'Max reading = 42 °C. Smallest division = 1 °C ÷ 10 = 0.1 °C. Reading = 41 + 1 × 0.1 = 41.1 °C.' });
  same(m.solution(m.scale('thermo', 11)), {
    vi: 'GHĐ = 50 °C. ĐCNN = 10 °C : 10 = 1 °C. Số đo = ' + MINUS + '10 + 8 × 1 = ' + MINUS + '2 °C.',
    en: 'Max reading = 50 °C. Smallest division = 10 °C ÷ 10 = 1 °C. Reading = ' + MINUS + '10 + 8 × 1 = ' + MINUS + '2 °C.' });
  const r0 = m.solution(m.scale('ruler', 0));
  assert.equal(r0.vi, 'GHĐ = 20 cm. ĐCNN = 5 cm : 5 = 1 cm. Số đo = 15 + 1 × 1 = 16 cm.');
  assert.match(m.solution(m.scale('scale', 0)).vi, /^GHĐ = 1\s000 g\. ĐCNN = 200 g : 10 = 20 g\. Số đo = 600 \+ 3 × 20 = 660 g\.$/);
  KINDS.forEach((k) => SEEDS.slice(0, 120).forEach((s) => {
    const sc = m.scale(k, s), sol = m.solution(sc);
    ['vi', 'en'].forEach((lang) => {
      const text = sol[lang], nums = text.match(/[−]?\d[\d\s]*(?:[.,]\d+)?/g).map(toNum);
      // GHĐ, label, per, step, base, marks, step again, value
      const per = Math.round(sc.label / sc.step), cf = m.countFrom(sc);
      close(nums[0], sc.max, 1e-9); close(nums[1], sc.label, 1e-9); close(nums[2], per, 1e-9); close(nums[3], sc.step, 1e-9);
      close(nums[4], cf.base, 1e-9); close(nums[5], cf.marks, 1e-9); close(nums[6], sc.step, 1e-9); close(nums[7], sc.value, 1e-9);
      assert.ok(!/-\d/.test(text), 'no hyphen minus');
      if (decs(sc.step) > 0) assert.ok(lang === 'vi' ? /\d,\d/.test(text) && !/\d\.\d/.test(text) : /\d\.\d/.test(text) && !/\d,\d/.test(text), lang + ' decimal mark in ' + text);
    });
  }));
});

/* ---- checkReading ---- */
const typed = (sc) => ({ max: numText(sc.max, 'vi'), step: numText(sc.step, 'vi'), value: numText(sc.value, 'vi') });

test('checkReading accepts the correct triple in every way a child may type it', () => {
  KINDS.forEach((k) => SEEDS.forEach((s) => {
    const sc = m.scale(k, s), at = k + ' #' + s;
    const variants = [
      { max: sc.max, step: sc.step, value: sc.value },
      typed(sc),
      { max: numText(sc.max, 'en'), step: numText(sc.step, 'en'), value: numText(sc.value, 'en') },
      { max: ' ' + sc.max + ' ' + sc.unit, step: numText(sc.step, 'vi') + ' ' + sc.unit, value: numText(sc.value, 'vi') + sc.unit }
    ];
    variants.forEach((inp, i) => {
      const r = m.checkReading(sc, inp);
      assert.equal(r.ok, true, at + ' variant ' + i + ' ' + JSON.stringify(inp));
      ['max', 'step', 'value'].forEach((p) => { assert.equal(r[p].ok, true, at + p); assert.equal(r[p].why, 'ok'); });
    });
  }));
  const t1 = m.scale('thermo', 1);   // 35-42, step 0,1, 41,1
  assert.equal(m.checkReading(t1, { max: '42', step: '0,1', value: '41,10' }).ok, true);
  assert.equal(m.checkReading(m.scale('scale', 0), { max: '1 000', step: '20', value: '660 g' }).ok, true);
});

test('checkReading: empty or non-numeric answers give "empty" and are never ok', () => {
  KINDS.forEach((k) => SEEDS.slice(0, 40).forEach((s) => {
    const sc = m.scale(k, s);
    ['max', 'step', 'value'].forEach((p) => {
      ['', '   ', 'abc', 'm', undefined].forEach((bad) => {
        const inp = typed(sc); inp[p] = bad;
        const r = m.checkReading(sc, inp);
        assert.equal(r.ok, false); assert.equal(r[p].ok, false); assert.equal(r[p].why, 'empty');
        ['max', 'step', 'value'].filter((q) => q !== p).forEach((q) => assert.equal(r[q].ok, true, 'the other parts are judged on their own'));
      });
    });
    const none = m.checkReading(sc, {}), none2 = m.checkReading(sc);
    [none, none2].forEach((r) => { assert.equal(r.ok, false); ['max', 'step', 'value'].forEach((p) => assert.equal(r[p].why, 'empty')); });
  }));
});

test('checkReading GHĐ: smallest number -> min, largest minus smallest -> span (only when the scale does not start at 0), anything else -> off', () => {
  KINDS.forEach((k) => SEEDS.forEach((s) => {
    const sc = m.scale(k, s), at = k + ' #' + s;
    let r = m.checkReading(sc, Object.assign(typed(sc), { max: numText(sc.min, 'vi') }));
    assert.equal(r.max.why, 'min', at); assert.equal(r.max.ok, false); assert.equal(r.ok, false);
    r = m.checkReading(sc, Object.assign(typed(sc), { max: numText(sc.max - sc.min, 'vi') }));
    if (sc.min === 0) assert.equal(r.max.why, 'ok', at + ' max - min IS the max when the scale starts at 0');
    else { assert.equal(r.max.why, 'span', at); assert.equal(r.ok, false); }
    r = m.checkReading(sc, Object.assign(typed(sc), { max: numText(sc.max * 3 + 7, 'vi') }));
    assert.equal(r.max.why, 'off', at); assert.equal(r.max.ok, false);
    r = m.checkReading(sc, Object.assign(typed(sc), { max: numText(sc.max / 2 + 0.25, 'vi') }));
    assert.equal(r.max.ok, false, at);
  }));
  const t = m.scale('thermo', 1);   // 35..42
  assert.equal(m.checkReading(t, { max: '35', step: '0,1', value: '41,1' }).max.why, 'min');
  assert.equal(m.checkReading(t, { max: '7', step: '0,1', value: '41,1' }).max.why, 'span');
  const a = m.scale('thermo', 11);  // -10..50
  assert.equal(m.checkReading(a, { max: MINUS + '10', step: '1', value: MINUS + '2' }).max.why, 'min');
  assert.equal(m.checkReading(a, { max: '60', step: '1', value: MINUS + '2' }).max.why, 'span');
});

test('checkReading ĐCNN: the gap between written numbers -> label, the number of gaps -> count, anything else -> off', () => {
  KINDS.forEach((k) => SEEDS.forEach((s) => {
    const sc = m.scale(k, s), at = k + ' #' + s, per = Math.round(sc.label / sc.step);
    let r = m.checkReading(sc, Object.assign(typed(sc), { step: numText(sc.label, 'vi') }));
    assert.equal(r.step.ok, false, at); assert.equal(r.step.why, 'label', at); assert.equal(r.ok, false);
    r = m.checkReading(sc, Object.assign(typed(sc), { step: String(per) }));
    if (per === sc.step) { assert.equal(r.step.ok, true, at + ' the number of gaps happens to equal the ĐCNN'); } else {
    assert.equal(r.step.ok, false, at);
    // when the label gap and the number of gaps are the same number (-20..50 step 1, rulers 0..20 / 0..30 step 1) the child's answer fits both stories
    assert.equal(r.step.why, per === sc.label ? 'label' : 'count', at); }
    r = m.checkReading(sc, Object.assign(typed(sc), { step: '12345,678' }));
    assert.equal(r.step.why, 'off', at);
    r = m.checkReading(sc, Object.assign(typed(sc), { step: numText(sc.step * 2, 'vi') }));
    assert.equal(r.step.ok, false, at + ' double the step is wrong');
    assert.ok(sc.label !== sc.step, at);
  }));
  const r = m.checkReading(m.scale('ruler', 0), { max: '20', step: '2', value: '15' });   // 0-20 cm, step 1, label 2
  assert.equal(r.step.ok, false);
  assert.equal(m.checkReading(m.scale('scale', 0), { max: '1000', step: '10', value: '660' }).step.why, 'count', '1000 g dial: 200 g / 20 g = 10 gaps');
  assert.equal(m.checkReading(m.scale('scale', 0), { max: '1000', step: '200', value: '660' }).step.why, 'label');
});

test('checkReading value: one mark off -> near, stopped at the written number -> label, forgot − -> sign, else off', () => {
  KINDS.forEach((k) => SEEDS.forEach((s) => {
    const sc = m.scale(k, s), at = k + ' #' + s, dec = decs(sc.step), cf = m.countFrom(sc), per = Math.round(sc.label / sc.step);
    const ask = (v) => m.checkReading(sc, Object.assign(typed(sc), { value: numText(+v.toFixed(dec), 'vi') }));
    let r = ask(sc.value + sc.step); assert.equal(r.value.why, 'near', at + ' up'); assert.equal(r.value.ok, false); assert.equal(r.ok, false); assert.equal(r.max.ok, true);
    r = ask(sc.value - sc.step); assert.equal(r.value.why, 'near', at + ' down');
    r = ask(cf.base);
    if (cf.marks === 1) assert.equal(r.value.why, 'near', at + ': the written number is also exactly one mark away');
    else assert.equal(r.value.why, 'label', at + ' base ' + cf.base);
    assert.equal(r.value.ok, false);
    r = ask(sc.value + 3 * sc.step); assert.equal(r.value.why, 'off', at); assert.equal(r.value.ok, false);
    r = m.checkReading(sc, Object.assign(typed(sc), { value: numText(+(sc.value + sc.step / 2).toFixed(dec + 2), 'vi') })); assert.equal(r.value.ok, false, at + ' half a mark is not a reading'); assert.equal(r.value.why, 'off');
    if (sc.value < 0) { r = ask(-sc.value); assert.equal(r.value.why, 'sign', at); assert.equal(r.value.ok, false); }
    else { r = ask(-sc.value); assert.notEqual(r.value.why, 'sign', at + ' sign only for negative readings'); assert.equal(r.value.ok, false); }
    assert.ok(per >= 2);
  }));
  const t = m.scale('thermo', 11);   // -2 in -10..50
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: '2' }).value.why, 'sign');
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: '-2' }).ok, true, 'ASCII hyphen is accepted as minus');
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: MINUS + '2' }).ok, true);
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: MINUS + '3' }).value.why, 'near');
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: MINUS + '10' }).value.why, 'label', 'stopped at the written number −10');
  assert.equal(m.checkReading(m.scale('scale', 0), { max: '1000', step: '20', value: '600' }).value.why, 'label');   // 660: stopped at 600
  assert.equal(m.checkReading(m.scale('scale', 0), { max: '1000', step: '20', value: '680' }).value.why, 'near');
  assert.equal(m.checkReading(m.scale('scale', 0), { max: '1000', step: '20', value: '663' }).value.why, 'off');
});

test('checkReading: ok only when all three are right; each part is judged separately', () => {
  const sc = m.scale('scale', 0);   // 1000 g, 20 g, 660 g
  const all = (r) => ['max', 'step', 'value'].map((p) => r[p].ok);
  same(all(m.checkReading(sc, { max: '1000', step: '20', value: '660' })), [true, true, true]);
  same(all(m.checkReading(sc, { max: '500', step: '20', value: '660' })), [false, true, true]);
  same(all(m.checkReading(sc, { max: '1000', step: '200', value: '660' })), [true, false, true]);
  same(all(m.checkReading(sc, { max: '1000', step: '20', value: '640' })), [true, true, false]);
  same(all(m.checkReading(sc, { max: '500', step: '200', value: '640' })), [false, false, false]);
  assert.equal(m.checkReading(sc, { max: '500', step: '20', value: '660' }).ok, false);
  assert.equal(m.checkReading(sc, { max: '1000', step: '20', value: '660' }).ok, true);
});

/* ================= 2. the lesson figures (read back from the SVG strings) ================= */
/* a straight ruler or thermometer: every tick at x0 + (v - origin) x px, evenly spaced, data-v stepping by the stated ĐCNN */
function straightScale(tk, o) {
  const n = Math.round((o.to - o.from) / o.step);
  assert.equal(tk.length, n + 1, o.name + ' tick count');
  tk.forEach((t, i) => {
    close(t.val, o.from + i * o.step, 1e-6, o.name + ' data-v #' + i);
    close(t.x1, t.x2, 1e-9, 'vertical mark'); assert.equal(t.y1, tk[0].y1, o.name + ' all marks start on one line');
    close(t.x1, o.x0 + (t.val - o.origin) * o.px, 0.011, o.name + ' x of ' + t.val);
  });
  for (let i = 1; i < tk.length; i++) close(tk[i].x1 - tk[i - 1].x1, o.step * o.px, 0.02, o.name + ' even gap #' + i);
  // the position of any value is fixed by two ticks (first and last): interpolate and compare with the middle ticks
  tk.forEach((t) => close(t.x1, tk[0].x1 + frac(t.val, tk[0].val, tk[tk.length - 1].val) * (tk[tk.length - 1].x1 - tk[0].x1), 0.02, o.name + ' interpolated ' + t.val));
  // big marks are longer than small ones: the written numbers sit on the longest marks
  const len = (t) => t.y2 - t.y1, longest = Math.max.apply(null, tk.map(len));
  tk.forEach((t) => { if (Math.abs((t.val / o.label) - Math.round(t.val / o.label)) < 1e-6) assert.equal(len(t), longest, o.name + ' ' + t.val + ' is a written number so it has the long mark'); else assert.ok(len(t) < longest, o.name + ' ' + t.val); });
  return n;
}
const xOfValue = (tk, v) => tk[0].x1 + frac(v, tk[0].val, tk[tk.length - 1].val) * (tk[tk.length - 1].x1 - tk[0].x1);
function writtenNumbers(svg, tk, y) {   // numbers written on the scale line y: they sit under their own tick
  const L = textsVi(svg).filter((t) => t.cls == null && /^[−-]?\d+$/.test(t.s) && (y == null || Math.abs(t.y - y) < 1));
  L.forEach((t) => { const tick = tk.find((k) => Math.abs(k.val - pure(t.s)) < 1e-9); assert.ok(tick, 'a tick for the number ' + t.s); close(t.x, tick.x1, 0.011, 'label ' + t.s + ' under its tick'); });
  return L.map((t) => pure(t.s));
}

test('figGHD: ruler 0-10 cm, a mark every mm (101 marks, 3,1 px apart), written 0..10, the largest (10) circled = GHĐ 10 cm', () => {
  const tk = tickLines(F.ghd);
  straightScale(tk, { name: 'figGHD', from: 0, to: 10, step: 0.1, x0: 26, origin: 0, px: 31, label: 1 });
  assert.equal(tk.length, 101); close(tk[1].x1 - tk[0].x1, 3.1, 0.011);
  const nums = writtenNumbers(F.ghd, tk);
  same(nums, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const ghd = Math.max.apply(null, nums); assert.equal(ghd, 10);
  const ring = circles(F.ghd).find((c) => c.fill === 'none' && c.stroke === '#dc2626');
  assert.ok(ring, 'red ring'); close(ring.cx, xOfValue(tk, ghd), 0.011, 'the ring is on the largest written number'); assert.ok(ring.r > 10);
  assert.ok(hasVi(F.ghd, 'GHĐ = 10 cm') && textsEn(F.ghd).some((t) => t.s === 'max reading = 10 cm'));
  // 1 cm = 10 marks, so one mark = 1 mm
  assert.equal(tk.filter((t) => t.val >= 3 - 1e-9 && t.val <= 4 + 1e-9).length, 11);
});

test('figDCNN: 2 cm to 4 cm enlarged, 11 marks from 2 to 3 = 10 gaps of 1 mm; ĐCNN = 1 cm : 10 = 0,1 cm', () => {
  const tk = tickLines(F.dcnn);
  straightScale(tk, { name: 'figDCNN', from: 2, to: 4, step: 0.1, x0: 40, origin: 2, px: 160, label: 1 });
  assert.equal(tk.length, 21); close(tk[1].x1 - tk[0].x1, 16, 0.011, '16 px per mm');
  same(writtenNumbers(F.dcnn, tk), [2, 3, 4]);
  const between = tk.filter((t) => t.val >= 2 - 1e-9 && t.val <= 3 + 1e-9);
  assert.equal(between.length - 1, 10, '10 gaps between 2 and 3');
  close((3 - 2) / (between.length - 1), 0.1, 1e-9);
  // the ten shaded blocks sit one in each gap
  const blocks10 = rects(F.dcnn).filter((r) => r.h === 10 && r.w === 13);
  assert.equal(blocks10.length, 10);
  blocks10.forEach((r, i) => { assert.ok(r.x > between[i].x1 && r.x + r.w < between[i + 1].x1, 'block ' + i + ' inside gap ' + i); });
  assert.ok(hasVi(F.dcnn, '10 khoảng') && hasVi(F.dcnn, 'ĐCNN = 1 cm : 10 = 1 mm'));
  assert.ok(textsEn(F.dcnn).some((t) => t.s === 'division = 1 cm ÷ 10 = 1 mm'));
});

test('c-ruler figure: ruler 0-20 cm, a mark every 0,5 cm (41 marks), numbers every 2 cm; the answer GHĐ 20 cm, ĐCNN 0,5 cm', () => {
  const tk = tickLines(F.checkRuler);
  straightScale(tk, { name: 'c-ruler', from: 0, to: 20, step: 0.5, x0: 20, origin: 0, px: 17.8, label: 2 });
  assert.equal(tk.length, 41);
  const nums = writtenNumbers(F.checkRuler, tk);
  same(nums, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]);
  const ghd = Math.max.apply(null, nums);
  const inFirstGap = tk.filter((t) => t.val >= 0 && t.val <= 2 + 1e-9).length - 1;
  assert.equal(inFirstGap, 4); const dcnn = (nums[1] - nums[0]) / inFirstGap;
  assert.equal(ghd, 20); assert.equal(dcnn, 0.5);
  const q = checkOf('c-ruler'), right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  const mm = right[0].text.vi.match(/^GHĐ ([\d,]+) cm, ĐCNN ([\d,]+) cm$/); assert.ok(mm);
  assert.equal(toNum(mm[1]), ghd); assert.equal(toNum(mm[2]), dcnn);
  // each wrong option really is different from the figure
  q.options.filter((o) => !o.correct).forEach((o) => { const w = o.text.vi.match(/^GHĐ ([\d,]+) cm, ĐCNN ([\d,]+) cm$/); assert.ok(w, o.text.vi); assert.ok(toNum(w[1]) !== ghd || toNum(w[2]) !== dcnn, o.text.vi); });
  const labelGap = nums[1] - nums[0];
  assert.ok(q.options.some((o) => o.text.vi === 'GHĐ 20 cm, ĐCNN ' + numText(labelGap, 'vi') + ' cm'), 'distractor: the gap between numbers');
  assert.ok(q.options.some((o) => o.text.vi === 'GHĐ 20 cm, ĐCNN ' + numText(1, 'vi') + ' cm'), 'distractor: assume 1 cm');
  assert.ok(q.options.some((o) => o.text.vi === 'GHĐ 0,5 cm, ĐCNN 20 cm'), 'distractor: swapped');
});

test('figUnits: a 1 m bar of 10 equal parts of 1 dm, labelled 1 m = 10 dm = 100 cm = 1 000 mm', () => {
  const parts = rects(F.units).filter((r) => r.w === 30 && r.h === 26);
  assert.equal(parts.length, 10);
  parts.forEach((r, i) => close(r.x, 50 + 30 * i)); assert.equal(parts[9].x + parts[9].w - parts[0].x, 300);
  assert.ok(hasVi(F.units, '1 m = 10 dm = 100 cm = 1 000 mm') && hasVi(F.units, '1 km = 1 000 m'));
  assert.ok(hasVi(F.units, '10 phần, mỗi phần 1 dm') && textsEn(F.units).some((t) => t.s === '10 parts, 1 dm each'));
  assert.ok(10 * 1 === 10 && 1 * 10 === 10, '10 dm = 1 m'); // 1 m = 10 dm = 100 cm = 1000 mm: each step x10
  assert.equal(1 * 10 * 10 * 10, 1000);
});

test('figChoose: 1,6 px per cm; desk 120 cm = 192 px = 4 placements of a 30 cm ruler; a 150 cm tape reaches it in one go', () => {
  const R = rects(F.choose), desk = R.find((r) => r.fill === '#b45309'), tape = R.find((r) => r.fill === '#bbf7d0');
  const pxPerCm = desk.w / 120; close(pxPerCm, 1.6);
  const pieces = R.filter((r) => r.h === 16 && r.w === 48 && r.y === 158);
  assert.equal(pieces.length, 4); pieces.forEach((r, i) => close(r.x, desk.x + 48 * i, 1e-9, 'end to end'));
  close(pieces[0].w / pxPerCm, 30); assert.equal(pieces.length, 120 / 30);
  close(pieces.reduce((s, r) => s + r.w, 0), desk.w);
  close(tape.w / pxPerCm, 150); assert.ok(tape.w >= desk.w, 'one measurement is enough'); assert.ok(pieces[0].w < desk.w);
  const mark = lines(F.choose).find((l) => l.dash === '4 3'); close(mark.x1, desk.x + desk.w, 1e-9, 'the dashed line marks the end of the desk on the tape');
  assert.ok(hasVi(F.choose, 'Bàn học dài khoảng 120 cm') && hasVi(F.choose, 'Thước GHĐ 30 cm: đặt 4 lần') && hasVi(F.choose, 'Thước dây 150 cm: đo 1 lần'));
});

test('figZero: pencil 7 cm = 203 px; from the ruler edge its tip reads 6,5 (zero is 0,5 cm in); from the 0 mark it reads 7', () => {
  const tk = tickLines(F.zero), ys = [...new Set(tk.map((t) => t.y1))].sort((a, b) => a - b);
  assert.equal(ys.length, 2, 'two rulers');
  const rulers = ys.map((y) => tk.filter((t) => t.y1 === y));
  rulers.forEach((r, i) => { straightScale(r, { name: 'figZero ruler ' + i, from: 0, to: 10, step: 0.5, x0: 50, origin: 0, px: 29, label: 1 }); assert.equal(r.length, 21); });
  const bodies = rects(F.zero).filter((r) => r.fill === '#facc15'), tips = tags(F.zero, 'path').filter((t) => attr(t, 'fill') === '#fde7c4').map((t) => +attr(t, 'd').match(/L([\d.]+),/)[1]);
  assert.equal(bodies.length, 2); assert.equal(tips.length, 2);
  const edges = rects(F.zero).filter((r) => r.fill === '#fde68a').map((r) => r.x);
  [[0, 6.5], [1, 7]].forEach(([i, want]) => {
    const r = rulers[i], len = (tips[i] - bodies[i].x) / 29;
    close(len, 7, 1e-9, 'the pencil is 7 cm long both times');
    close(frac(tips[i], r[0].x1, r[r.length - 1].x1) * 10, want, 1e-9, 'reading at the tip, panel ' + i);
    close(edges[i], 35.5, 1e-9);
  });
  close(bodies[0].x, edges[0], 1e-9, 'top: the pencil starts at the edge'); close(bodies[1].x, rulers[1][0].x1, 1e-9, 'bottom: the pencil starts on mark 0');
  close((rulers[0][0].x1 - edges[0]) / 29, 0.5, 1e-9, 'mark 0 is 0,5 cm from the edge');
  assert.ok(hasVi(F.zero, 'đọc 6,5 cm') && hasVi(F.zero, '7 cm') && textsEn(F.zero).some((t) => t.s === 'reads 6.5 cm'));
  // p-error uses the same 0,5 cm: edge reading + offset = true length
  close(6.5 + 0.5, 7);
});

test('figEye: the sight line from the eye through the pen tip (200,110) meets the ruler at 6,8 cm when slanted and 6,5 straight', () => {
  const tk = tickLines(F.eye);
  straightScale(tk, { name: 'figEye', from: 5, to: 8, step: 0.1, x0: 50, origin: 5, px: 100, label: 1 });
  assert.equal(tk.length, 31); same(writtenNumbers(F.eye, tk), [5, 6, 7, 8]);
  const tip = pathTip(F.eye, '#fde7c4'); assert.deepEqual(tip, { x: 200, y: 110 });
  const markY = tk[0].y1;
  assert.equal(markY, 150);
  close(frac(tip.x, tk[0].x1, tk[30].x1) * 3 + 5, 6.5, 1e-9, 'the tip is above 6,5');
  const pupils = circles(F.eye).filter((c) => c.r === 6), green = pupils.find((c) => c.fill === '#15803d'), red = pupils.find((c) => c.fill === '#dc2626');
  assert.deepEqual([green.cx, green.cy, red.cx, red.cy], [200, 30, 140, 30]);
  const meet = (eye) => { const k = (markY - eye.cy) / (tip.y - eye.cy); return eye.cx + k * (tip.x - eye.cx); };   // sight line eye -> tip, extended to the marks
  const read = (x) => 5 + (x - tk[0].x1) / (tk[30].x1 - tk[0].x1) * 3;
  close(meet(green), 200, 1e-9); close(read(meet(green)), 6.5, 1e-9, 'straight eye');
  close(meet(red), 230, 1e-9); close(read(meet(red)), 6.8, 1e-9, 'slanted eye');
  // the drawn lines are those sight lines
  const drawnLines = lines(F.eye).filter((l) => l.dash === '6 5'), gL = drawnLines.find((l) => l.stroke === '#15803d'), rL = drawnLines.find((l) => l.stroke === '#dc2626');
  [[gL, green], [rL, red]].forEach(([l, eye]) => {
    close(l.x2, meet(eye), 1e-9, 'line ends where the sight line meets the marks'); assert.equal(l.y2, markY);
    const cross = (l.x2 - l.x1) * (tip.y - l.y1) - (l.y2 - l.y1) * (tip.x - l.x1); close(cross, 0, 1e-6, 'the drawn line passes through the pen tip');
    const cross2 = (l.x2 - eye.cx) * (l.y1 - eye.cy) - (l.y2 - eye.cy) * (l.x1 - eye.cx); close(cross2, 0, 1e-6, 'and points back to the eye');
  });
  const dots = circles(F.eye).filter((c) => c.r === 5);
  assert.deepEqual(dots.map((c) => [c.cx, c.cy, c.fill]), [[200, 150, '#15803d'], [230, 150, '#dc2626']]);
  // the two readings are marks of the scale: ticks at exactly those x
  assert.ok(tk.some((t) => Math.abs(t.val - 6.8) < 1e-9 && Math.abs(t.x1 - 230) < 0.011)); assert.ok(tk.some((t) => Math.abs(t.val - 6.5) < 1e-9 && Math.abs(t.x1 - 200) < 0.011));
  assert.ok(hasVi(F.eye, 'nhìn xiên: 6,8 cm') && hasVi(F.eye, 'nhìn thẳng: 6,5 cm'));
  assert.ok(textsEn(F.eye).some((t) => t.s === 'slanted: 6.8 cm') && textsEn(F.eye).some((t) => t.s === 'straight: 6.5 cm'));
  close(6.8 - 6.5, 0.3, 1e-9); assert.ok(read(meet(red)) > read(meet(green)), 'from the left you read too much, as p-eye explains');
});

test('figRead: the eraser ends at 6,37 cm; the nearest mark is 6,4 (7,5 px) not 6,3 (17,5 px); written 6,4 cm', () => {
  const tk = tickLines(F.read);
  straightScale(tk, { name: 'figRead', from: 5.9, to: 7.1, step: 0.1, x0: 75, origin: 6, px: 250, label: 1 });
  assert.equal(tk.length, 13); same(writtenNumbers(F.read, tk), [6, 7]);
  const eraser = rects(F.read).find((r) => r.fill === '#f9a8d4'), end = eraser.x + eraser.w;
  const at = tk[0].val + (end - tk[0].x1) / (tk[12].x1 - tk[0].x1) * (tk[12].val - tk[0].val);
  close(at, 6.37, 1e-9);
  const sorted = tk.slice().sort((a, b) => Math.abs(a.x1 - end) - Math.abs(b.x1 - end));
  assert.equal(sorted[0].val.toFixed(1), '6.4'); close(Math.abs(sorted[0].x1 - end), 7.5, 1e-9); assert.equal(sorted[1].val.toFixed(1), '6.3'); close(Math.abs(sorted[1].x1 - end), 17.5, 1e-9);
  assert.ok(Math.abs(sorted[0].x1 - end) < Math.abs(sorted[1].x1 - end));
  const marker = lines(F.read).find((l) => l.stroke === '#15803d'); close(marker.x1, sorted[0].x1, 1e-9, 'green mark on 6,4');
  assert.ok(hasVi(F.read, 'Ghi: 6,4 cm') && hasVi(F.read, 'Gần vạch 6,4 hơn vạch 6,3'));
  assert.ok(textsEn(F.read).some((t) => t.s === 'Write: 6.4 cm') && textsEn(F.read).some((t) => t.s === 'Closer to 6.4 than to 6.3'));
});

/* a dial: ticks at -135 + 270 v / max degrees around (cx, cy); numbers written outside the ring, each on the ray of its mark; the needle at its own value */
function dialCheck(svg, o) {
  const circ = circles(svg).filter((c) => c.stroke === '#475569' && c.r >= 30).find((c) => Math.abs(c.cx - o.cx) < 0.5 && Math.abs(c.cy - o.cy) < 0.5);
  assert.ok(circ, o.name + ' dial face');
  const all = tickLines(svg), tk = all.filter((t) => dist(o.cx, o.cy, t.x1, t.y1) < circ.r + 0.1 && Math.abs(dist(o.cx, o.cy, t.x1, t.y1) - o.r) < 0.1);
  assert.equal(tk.length, Math.round(o.max / o.step) + 1, o.name + ' tick count');
  tk.forEach((t, i) => {
    close(t.val, i * o.step, 1e-9, o.name + ' data-v #' + i);
    close(dist(o.cx, o.cy, t.x1, t.y1), o.r, 0.02, 'outer end on the rim');
    close(angleOf(o.cx, o.cy, t.x1, t.y1), -135 + 270 * t.val / o.max, 0.05, o.name + ' angle of ' + t.val);
    assert.ok(dist(o.cx, o.cy, t.x2, t.y2) < o.r - 5, 'mark points inward'); assert.ok(o.r < circ.r);
  });
  for (let i = 1; i < tk.length; i++) close(angleOf(o.cx, o.cy, tk[i].x1, tk[i].y1) - angleOf(o.cx, o.cy, tk[i - 1].x1, tk[i - 1].y1), 270 * o.step / o.max, 0.1, o.name + ' even angle step');
  const written = textsVi(svg).filter((t) => t.cls == null && /^\d[\d ]*$/.test(t.s) && dist(o.cx, o.cy, t.x, t.y - 0.27 * 23) < o.r + 60);
  const nums = written.map((t) => pure(t.s));
  same(nums, o.labels, o.name + ' written numbers');
  written.forEach((t) => {
    close(angleOf(o.cx, o.cy, t.x, t.y - 0.27 * 23), -135 + 270 * pure(t.s) / o.max, 0.1, o.name + ' number ' + t.s + ' sits on the ray of its mark');
    assert.ok(dist(o.cx, o.cy, t.x, t.y - 0.27 * 23) > circ.r + 10, 'the number is outside, so the needle never covers it');
  });
  return { circ, tk, nums };
}
function needleAt(svg, o) {
  const needles = needleLine(svg).filter((l) => Math.min(dist(o.cx, o.cy, l.x1, l.y1), dist(o.cx, o.cy, l.x2, l.y2)) < 20 && Math.max(dist(o.cx, o.cy, l.x1, l.y1), dist(o.cx, o.cy, l.x2, l.y2)) > o.r - 8);
  const n = needles.find((l) => { const a = dist(o.cx, o.cy, l.x1, l.y1) > dist(o.cx, o.cy, l.x2, l.y2) ? [l.x1, l.y1] : [l.x2, l.y2]; return Math.abs(dist(o.cx, o.cy, a[0], a[1]) - (o.r - 4)) < 0.1; });
  assert.ok(n, o.name + ' needle');
  const far = dist(o.cx, o.cy, n.x1, n.y1) > dist(o.cx, o.cy, n.x2, n.y2) ? [n.x1, n.y1] : [n.x2, n.y2], near = far[0] === n.x1 && far[1] === n.y1 ? [n.x2, n.y2] : [n.x1, n.y1];
  const angle = angleOf(o.cx, o.cy, far[0], far[1]);
  close(angle, -135 + 270 * +n.v / o.max, 0.05, o.name + ' needle angle matches its data-v');
  close(angleOf(o.cx, o.cy, near[0], near[1]), angle + (angle > 0 ? -180 : 180), 0.2, 'the short tail is opposite the tip');
  return { value: +n.v, angle };
}

test('figDial: dial 0-1 000 g, 51 marks every 20 g, numbers every 200 g, the needle at 0; GHĐ 1 000 g, ĐCNN 200 g : 10 = 20 g', () => {
  const o = { name: 'figDial', cx: 200, cy: 132, r: 88, max: 1000, step: 20, labels: [0, 200, 400, 600, 800, 1000] };
  const d = dialCheck(F.dial, o);
  const ghd = Math.max.apply(null, d.nums); assert.equal(ghd, 1000);
  const perGap = d.tk.filter((t) => t.val >= 0 && t.val <= 200).length - 1; assert.equal(perGap, 10);
  assert.equal((d.nums[1] - d.nums[0]) / perGap, 20);
  const nd = needleAt(F.dial, o); assert.equal(nd.value, 0); close(nd.angle, -135, 0.05);
  assert.ok(hasVi(F.dial, 'GHĐ = 1 000 g') && hasVi(F.dial, 'ĐCNN = 200 g : 10 = 20 g'));
  assert.ok(textsEn(F.dial).some((t) => t.s === 'division = 200 g ÷ 10 = 20 g'));
  assert.ok(F.dial.indexOf('class="needle"') >= 0);
  // the scale taught here is not the one c-dial asks about
  const asked = dialCheck(F.checkDial, { name: 'c-dial', cx: 200, cy: 138, r: 88, max: 500, step: 10, labels: [0, 100, 200, 300, 400, 500] });
  assert.notEqual(Math.max.apply(null, asked.nums), ghd); assert.match(chains[2].items[0].text.vi, /GHĐ 1 000 g, ĐCNN 20 g/);
});

test('figZeroScale: two dials with an empty pan, left needle at 40 g (not zeroed), right needle at 0 after the knob', () => {
  const left = { name: 'left dial', cx: 100, cy: 112, r: 35, max: 1000, step: 20, labels: [0, 200, 400, 600, 800] };
  const right = Object.assign({}, left, { name: 'right dial', cx: 300 });
  [left, right].forEach((o) => dialCheck(F.zeroScale, o));
  const a = needleAt(F.zeroScale, left), b = needleAt(F.zeroScale, right);
  assert.equal(a.value, 40); close(a.angle, -135 + 270 * 40 / 1000, 0.05); close(a.angle, -124.2, 0.05);
  assert.equal(b.value, 0); close(b.angle, -135, 0.05);
  assert.equal(tickLines(F.zeroScale).length, 102);
  assert.equal(needleLine(F.zeroScale).length, 2);
  assert.ok(hasVi(F.zeroScale, 'đĩa trống: 40 g') && hasVi(F.zeroScale, 'vặn ốc: về 0'));
  // wrong needle is red, right one green
  const cols = lines(F.zeroScale).filter((l) => l.cls === 'needle').map((l) => [l.v, l.stroke]);
  same(cols.sort(), [['0', '#15803d'], ['40', '#dc2626']]);
});

test('figReadScale: needle at 480 g = 400 g + 4 marks of 20 g', () => {
  const o = { name: 'figReadScale', cx: 200, cy: 176, r: 88, max: 1000, step: 20, labels: [0, 200, 400, 600, 800, 1000] };
  const d = dialCheck(F.readScale, o), nd = needleAt(F.readScale, o);
  assert.equal(nd.value, 480); close(nd.angle, -135 + 270 * 480 / 1000, 0.05); close(nd.angle, -5.4, 0.05);
  const base = Math.max.apply(null, d.nums.filter((n) => n <= nd.value)), marks = d.tk.filter((t) => t.val > base && t.val <= nd.value).length;
  assert.equal(base, 400); assert.equal(marks, 4); assert.equal(base + marks * 20, nd.value);
  const tick = d.tk.find((t) => t.val === 480); close(angleOf(o.cx, o.cy, tick.x1, tick.y1), nd.angle, 0.05, 'needle tip is on the 480 mark');
  assert.ok(hasVi(F.readScale, '400 g + 4 × 20 g = 480 g') && hasVi(F.readScale, 'nhìn vuông góc'));
  assert.equal(circles(F.readScale).filter((c) => c.fill === '#ef4444' || c.fill === '#f87171').length, 3, 'three apples');
});

test('c-dial figure: needle at 260 g = 200 g + 6 marks of 10 g; the four options are 260 / 206 / 320 / 300 for the stated reasons', () => {
  const o = { name: 'c-dial', cx: 200, cy: 138, r: 88, max: 500, step: 10, labels: [0, 100, 200, 300, 400, 500] };
  const d = dialCheck(F.checkDial, o), nd = needleAt(F.checkDial, o);
  assert.equal(nd.value, 260);
  const base = Math.max.apply(null, d.nums.filter((n) => n <= nd.value)), marks = d.tk.filter((t) => t.val > base && t.val <= nd.value).length;
  assert.equal(base, 200); assert.equal(marks, 6); assert.equal(base + marks * 10, 260);
  const q = checkOf('c-dial'), val = (o2) => toNum(o2.text.vi);
  assert.equal(q.options.length, 4); assert.equal(q.options.filter((x) => x.correct).length, 1);
  assert.equal(val(q.options.find((x) => x.correct)), 260);
  same(q.options.filter((x) => !x.correct).map(val).sort((a, b) => a - b), [206, 300, 320].sort((a, b) => a - b));
  assert.equal(base + marks * 1, 206, 'distractor: each mark as 1 g'); assert.equal(base + marks * 20 - 0, 320, 'distractor: each mark as 20 g'); assert.equal(base + 100, 300, 'distractor: the next written number');
  assert.match(q.prompt.vi, /GHĐ 500 g, ĐCNN 10 g/);
});

test('figCelsius: 0 °C at y 220, 100 °C at y 60 (1,6 px per °C), a mark every 5 °C, written every 20; liquid up to 30 °C', () => {
  const tk = tickLines(F.celsius);
  assert.equal(tk.length, 21);
  tk.forEach((t, i) => {
    close(t.val, 5 * i, 1e-9); close(t.y1, 220 - 1.6 * t.val, 0.011, 'y of ' + t.val); close(t.y1, t.y2, 1e-9, 'horizontal mark');
    if (i) close(tk[i - 1].y1 - t.y1, 8, 0.011, 'even gap');
  });
  same(tk.map((t) => t.val).filter((v, i) => tk[i].x2 - tk[i].x1 === 12), [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 'long marks every 10');
  const nums = textsVi(F.celsius).filter((t) => t.cls == null && /^\d+$/.test(t.s));
  same(nums.map((t) => +t.s), [0, 20, 40, 60, 80, 100]);
  nums.forEach((t) => close(t.y - 6.2, 220 - 1.6 * +t.s, 0.011, 'number ' + t.s + ' level with its mark'));
  const liquid = rects(F.celsius).find((r) => r.fill === '#dc2626' && r.w === 8), top = liquid.y;
  close((220 - top) / 1.6, 30, 1e-9, 'liquid top is the 30 mark'); assert.ok(tk.some((t) => t.val === 30 && Math.abs(t.y1 - top) < 0.011));
  const tube = rects(F.celsius).find((r) => r.fill === '#f1f5f9');
  assert.ok(liquid.y + liquid.h === tube.y + tube.h && liquid.y > tube.y, 'liquid fills from the bulb up, below the top of the tube');
  const arrows = lines(F.celsius).filter((l) => l.stroke === '#dc2626' || l.stroke === '#2563eb').filter((l) => l.x1 > 200 && l.x1 < 220);
  assert.deepEqual(arrows.map((l) => [l.y1, l.stroke]).sort(), [[220, '#2563eb'], [60, '#dc2626']].sort());
  assert.ok(hasVi(F.celsius, 'nước đá đang tan') && hasVi(F.celsius, 'nước đang sôi') && hasVi(F.celsius, '0 °C') && hasVi(F.celsius, '100 °C'));
  assert.ok(hasVi(F.celsius, 'chia 100 phần, mỗi phần 1 °C'));
  assert.equal((100 - 0) / 100, 1, '100 parts of 1 °C');
  // boiling water is 100 °C only at normal pressure: said in the chain, its alt, the °F tip and the card
  const it = chains[3].items[1], card = steps.review.cards.find((c) => c.id === 'celsius').back, tip = callouts.find((c) => c.kind === 'tip').text;
  [it.text, it.alt, card, tip].forEach((t) => { assert.match(t.vi, /áp suất thường/i); assert.match(t.en, /normal pressure/); assert.match(t.vi, /(^|[^i]) nước đang sôi/); });
  assert.ok(!JSON.stringify(lesson).includes('hơi nước đang sôi'));
  close(0 * 9 / 5 + 32, 32); close(100 * 9 / 5 + 32, 212); assert.match(tip.vi, /32 °F.*212 °F/);
});

test('figExpand: the coloured column is higher in the hot flask than in the cold one', () => {
  const cols = rects(F.expand).filter((r) => r.cls === 'column'), tubes = rects(F.expand).filter((r) => r.w === 10 && r.h === 106);
  assert.equal(cols.length, 2); assert.equal(tubes.length, 2);
  const cold = cols.find((c) => c.x < 200), hot = cols.find((c) => c.x > 200);
  assert.ok(hot.y < cold.y, 'smaller y = higher on the page'); assert.equal(hot.y, +hot.v); assert.equal(cold.y, +cold.v);
  assert.ok(cold.y - hot.y === 50);
  [cold, hot].forEach((c) => { const tube = tubes.find((t) => Math.abs(t.x + 5 - (c.x + 3)) < 0.01); assert.ok(tube, 'column inside a tube'); assert.ok(c.y > tube.y && c.y < tube.y + tube.h, 'column top is inside its tube'); assert.ok(c.y + c.h >= tube.y + tube.h && c.y + c.h <= 150 + 0.01, 'column runs down into the bulb'); });
  const bowls = ellipses(F.expand); assert.equal(bowls.length, 2);
  assert.equal(bowls.find((b) => b.cx < 200).fill, '#bfdbfe', 'cold bowl is blue'); assert.equal(bowls.find((b) => b.cx > 200).fill, '#fecaca', 'hot bowl is red');
  const up = lines(F.expand).find((l) => l.x1 === 330 && l.x2 === 330); assert.ok(up.y2 > 0 && up.y1 === 120, 'arrow starts at the cold level');
  assert.ok(hasVi(F.expand, 'nước lạnh') && hasVi(F.expand, 'nước nóng'));
  assert.equal(textsVi(F.expand).find((t) => t.s === 'nước lạnh').x, 100); assert.equal(textsVi(F.expand).find((t) => t.s === 'nước nóng').x, 300);
});

test('figTypes: medical 35-42 °C (71 marks, 0,1 °C, liquid 37) and alcohol -10-50 °C (61 marks, 1 °C, liquid 25)', () => {
  const all = tickLines(F.types), ys = [...new Set(all.map((t) => t.y1))].sort((a, b) => a - b);
  assert.equal(ys.length, 2); assert.equal(all.length, 132);
  const [med, alc] = ys.map((y) => all.filter((t) => t.y1 === y));
  assert.equal(med.length, 71); assert.equal(alc.length, 61);
  straightScale(med, { name: 'medical', from: 35, to: 42, step: 0.1, x0: 70, origin: 35, px: 42, label: 1 });
  straightScale(alc, { name: 'alcohol', from: -10, to: 50, step: 1, x0: 70, origin: -10, px: 4.9, label: 10 });
  const medNums = writtenNumbers(F.types, med, med[0].y1 + 42), alcNums = writtenNumbers(F.types, alc, alc[0].y1 + 42);
  same(medNums, [35, 36, 37, 38, 39, 40, 41, 42]); same(alcNums, [-10, 0, 10, 20, 30, 40, 50]);
  const liquids = rects(F.types).filter((r) => r.cls === 'liquid').sort((a, b) => a.y - b.y);
  assert.equal(liquids.length, 2);
  [[liquids[0], med, 37], [liquids[1], alc, 25]].forEach(([l, tk, v]) => {
    assert.equal(+l.v, v); close(l.x + l.w, xOfValue(tk, v), 0.011, 'liquid top on the ' + v + ' mark');
    assert.ok(tk.some((t) => Math.abs(t.val - v) < 1e-9 && Math.abs(t.x1 - (l.x + l.w)) < 0.011));
  });
  // stated GHĐ and ĐCNN are the figure's: largest written number and one gap
  const stated = textsVi(F.types).filter((t) => /^GHĐ /.test(t.s)).map((t) => t.s);
  same(stated, ['GHĐ 42 °C, ĐCNN 0,1 °C', 'GHĐ 50 °C, ĐCNN 1 °C']);
  assert.equal(Math.max.apply(null, medNums), 42); assert.equal(Math.max.apply(null, alcNums), 50);
  close(med[1].val - med[0].val, 0.1, 1e-9); close(alc[1].val - alc[0].val, 1, 1e-9);
  assert.ok(textsEn(F.types).some((t) => t.s === 'max 42 °C, division 0.1 °C') && textsEn(F.types).some((t) => t.s === 'max 50 °C, division 1 °C'));
  textsVi(F.types).filter((t) => t.cls == null && /^[−-]/.test(t.s)).forEach((t) => assert.ok(t.s[0] === MINUS, 'a real minus sign: ' + t.s));
  assert.ok(textsVi(F.types).some((t) => t.s === MINUS + '10'), 'the alcohol thermometer writes −10');
});

test('p-dcnn figure: 20 to 30 °C with marks at 20, 22, ..., 30 (5 gaps), liquid on 26; ĐCNN = 10 °C : 5 = 2 °C', () => {
  const tk = tickLines(F.dcnnThermo);
  same(tk.map((t) => t.val), [20, 22, 24, 26, 28, 30]);
  tk.forEach((t, i) => { close(t.x1, 60 + 28 * (t.val - 20), 0.011); if (i) close(t.x1 - tk[i - 1].x1, 56, 0.011, 'even'); });
  assert.equal(tk.length - 1, 5);
  const liquid = rects(F.dcnnThermo).find((r) => r.cls === 'liquid'); assert.equal(+liquid.v, 26);
  close(liquid.x + liquid.w, xOfValue(tk, 26), 0.011, 'liquid top on the 26 mark');
  const dcnn = (tk[5].val - tk[0].val) / (tk.length - 1); assert.equal(dcnn, 2);
  const q = practiceOf('p-dcnn'), right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.equal(toNum(right[0].text.vi), dcnn);
  same(q.options.filter((o) => !o.correct).map((o) => toNum(o.text.vi)).sort((a, b) => a - b), [1, 5, 10]);
  assert.match(q.prompt.vi, /20 °C và 30 °C/); assert.match(q.prompt.vi, /5 khoảng/);
  assert.deepEqual(textsVi(F.dcnnThermo).filter((t) => /^\d+$/.test(t.s)).map((t) => +t.s), [20, 30]);
});

test('figHook: three bowls (cold with ice, room, warm); two real fingers in the outer bowls, two dashed in the middle one', () => {
  const R = rects(F.hook), solid = R.filter((r) => r.fill === '#fcd9b6'), dashed = R.filter((r) => r.dash === '5 4' && r.fill === 'none'), ice = R.filter((r) => r.fill === '#eff6ff' && r.w === 14);
  assert.equal(solid.length, 2); assert.equal(dashed.length, 2); assert.equal(ice.length, 2);
  const bowls = ellipses(F.hook).sort((a, b) => a.cx - b.cx); assert.equal(bowls.length, 3);
  same(bowls.map((b) => b.fill), ['#bfdbfe', '#e2e8f0', '#fed7aa']);
  const inside = (r, b) => r.x >= b.cx - b.rx && r.x + r.w <= b.cx + b.rx && r.y + r.h > b.cy;   // the fingertip is below the water surface
  assert.ok(inside(solid[0], bowls[0]) && inside(solid[1], bowls[2]), 'solid fingers in the cold and warm bowls');
  dashed.forEach((r) => assert.ok(inside(r, bowls[1]), 'dashed fingers go to the middle bowl'));
  ice.forEach((r) => assert.ok(r.x >= bowls[0].cx - bowls[0].rx && r.x + r.w <= bowls[0].cx + bowls[0].rx, 'ice in the cold bowl'));
  assert.deepEqual(textsVi(F.hook).filter((t) => t.y === 236).sort((a, b) => a.x - b.x).map((t) => [t.s, t.x]), [['lạnh', 70], ['nguội', 200], ['ấm', 330]]);
  assert.deepEqual(textsVi(F.hook).filter((t) => /^tay/.test(t.s)).sort((a, b) => a.x - b.x).map((t) => [t.s, t.x]), [['tay trái', 70], ['tay phải', 330]]);
  // the left hand is in the cold bowl (x 70), the right hand in the warm one (x 330)
  assert.ok(solid[0].x < 200 && solid[1].x > 200);
  const arrowLines = lines(F.hook).filter((l) => l.stroke === '#64748b' && l.y1 === 112);
  assert.ok(arrowLines.some((l) => l.x1 < l.x2) && arrowLines.some((l) => l.x1 > l.x2), 'one arrow from each side to the middle');
});

test('figHands: two fingers in ONE bowl of room-temperature water; left feels warm, right feels cold', () => {
  const solid = rects(F.hands).filter((r) => r.fill === '#fcd9b6'), bowls = ellipses(F.hands);
  assert.equal(solid.length, 2); assert.equal(bowls.length, 1);
  solid.forEach((r) => assert.ok(r.x >= bowls[0].cx - bowls[0].rx && r.x + r.w <= bowls[0].cx + bowls[0].rx && r.y + r.h > bowls[0].cy));
  assert.equal(bowls[0].fill, '#e2e8f0');
  const left = textsVi(F.hands).find((t) => t.s === 'ngón trái: ấm'), right = textsVi(F.hands).find((t) => t.s === 'ngón phải: lạnh');
  assert.ok(left && right && left.x < right.x && left.fill !== right.fill);
  assert.ok(hasVi(F.hands, 'cùng một bát nước nguội'));
});

test('figMap: the summary ruler shows GHĐ (the circled largest number) and ĐCNN (one highlighted gap); the pencil starts on 0 and the eye is over its tip', () => {
  const tk = tickLines(F.map);
  const ruler = tk.filter((t) => t.y1 === 354), small = tk.filter((t) => t.y1 === 602);
  assert.equal(ruler.length, 11); assert.equal(small.length, 17);
  straightScale(ruler, { name: 'map ruler', from: 0, to: 5, step: 0.5, x0: 40, origin: 0, px: 64, label: 1 });
  straightScale(small, { name: 'map small ruler', from: 0, to: 8, step: 0.5, x0: 34, origin: 0, px: 18, label: 2 });
  const nums = writtenNumbers(F.map, ruler, 401); same(nums, [0, 1, 2, 3, 4, 5]);
  const ring = circles(F.map).find((c) => c.fill === 'none' && c.stroke === '#dc2626'); close(ring.cx, xOfValue(ruler, Math.max.apply(null, nums)), 0.011, 'ring on the largest number');
  const hi = rects(F.map).find((r) => r.fill === '#60a5fa' && r.h === 8);
  const gap = ruler[1].x1 - ruler[0].x1; close(hi.w, gap, 0.011, 'the highlight is exactly one gap');
  assert.ok(ruler.some((t) => Math.abs(t.x1 - hi.x) < 0.011) && ruler.some((t) => Math.abs(t.x1 - (hi.x + hi.w)) < 0.011), 'between two neighbouring marks');
  const body = rects(F.map).find((r) => r.fill === '#facc15'), tip = pathTip(F.map, '#fde7c4'), eyeBall = circles(F.map).find((c) => c.r === 6 && c.fill === '#15803d');
  close(body.x, small[0].x1, 0.011, 'pencil starts at mark 0'); close(tip.x, eyeBall.cx, 0.011, 'eye straight above the tip');
  assert.ok(small.some((t) => Math.abs(t.x1 - tip.x) < 0.011 && t.val === 5), 'the tip is on a mark (5 cm)');
  ['GHĐ: số lớn nhất', 'ĐCNN: một khoảng', 'Chiều dài', 'Khối lượng', 'Nhiệt độ', 'CÁC PHÉP ĐO', 'Tay dễ nhầm'].forEach((s) => assert.ok(hasVi(F.map, s), s));
  ['m', 'kg', '°C'].forEach((u) => assert.ok(texts(F.map).some((t) => t.cls == null && t.s === u), u));
});

test('keyPoints and review cards reuse the same figures (so their numbers are the checked ones)', () => {
  assert.equal(steps.summary.keyPoints[1].svg, F.ghd);
  assert.equal(steps.summary.keyPoints[2].svg, F.dcnn);
  assert.equal(steps.summary.keyPoints[3].svg, F.eye);
  assert.equal(steps.summary.keyPoints[4].svg, F.hands);
  assert.equal(steps.review.cards.find((c) => c.id === 'dcnn').figure.svg, F.dcnn);
  const u = steps.summary.keyPoints[0].svg;
  ['m', 'kg', '°C'].forEach((x) => assert.ok(texts(u).some((t) => t.s === x), x));
});

/* ================= 3. answers ================= */
test('answers: every question has exactly one correct option (mcq), distinct options, a reason for each wrong one', () => {
  const all = [{ id: 'hook', q: steps.hook }].concat(blocks.filter((b) => b.type === 'check').map((b) => ({ id: b.question.id, q: b.question })),
    steps.practice.questions.map((q) => ({ id: q.id, q })), steps.apply.questions.map((q) => ({ id: q.id, q })));
  assert.equal(all.filter((x) => x.q.type === 'mcq').length, 12, 'hook not counted: 3 checks + 5 practice + 4 apply');
  const seenIds = new Set();
  all.forEach(({ id, q }) => {
    assert.ok(!seenIds.has(id), 'unique id ' + id); seenIds.add(id);
    if (id === 'hook') {
      assert.equal(q.options.length, 3); assert.equal(q.answer, 1);
      assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3);
      assert.equal(new Set(q.options.map((o) => o.text.en)).size, 3);
      return;
    }
    if (q.type !== 'mcq') return;
    assert.ok(q.options.length >= 3 && q.options.length <= 4, id);
    const right = q.options.filter((o) => o.correct); assert.equal(right.length, 1, id + ' exactly one correct');
    const texts_ = q.options.map((o) => o.text.vi.trim().toLowerCase()); assert.equal(new Set(texts_).size, texts_.length, id + ' distinct options');
    const en = q.options.map((o) => o.text.en.trim().toLowerCase()); assert.equal(new Set(en).size, en.length, id + ' distinct options (en)');
    q.options.forEach((o) => { assert.ok(o.feedback && o.feedback.vi && o.feedback.en, id + ' feedback for every option'); if (!o.correct) assert.notEqual(o.text.vi, right[0].text.vi); });
  });
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Ngón trái thấy ấm, ngón phải thấy lạnh');
  // the left finger came from the cold bowl: warm; the right came from the warm bowl: cold. The other two options are the opposite and "the same".
  assert.equal(steps.hook.options.length, 3);
});

test('p-zero: kim lệch 30 g khi trống; kim chỉ 380 g, vậy túi nặng 380 − 30 = 350 g; the traps are 380 (no correction) and 410 (added)', () => {
  const q = practiceOf('p-zero');
  const shown = q.prompt.vi.match(/\d+/g).map(Number); same(shown, [30, 380]);
  const [zero, reading] = shown;
  assert.equal(q.answer, reading - zero); assert.equal(q.answer, 350);
  same(q.commonErrors.map((c) => c.value).sort(), [reading, reading + zero].sort());
  q.commonErrors.forEach((c) => { assert.notEqual(c.value, q.answer); assert.ok(c.feedback.vi && c.feedback.en); });
  assert.equal(q.unit.vi, 'g'); assert.match(q.explain.vi, /380 − 30 = 350 g/);
  // the hints ask, they do not give the subtraction or the result
  q.commonErrors.map((c) => c.feedback).concat([q.wrongFeedback]).forEach((f) => { assert.ok(!/350|trừ|−/.test(f.vi), f.vi); assert.ok(!/350|subtract|take away|−/i.test(f.en), f.en); });
});

test('p-error: bút đặt ở vạch 0,5 cm, đầu kia ở vạch 12 cm, nên chiều dài thật là 12 − 0,5 = 11,5 cm', () => {
  const q = practiceOf('p-error');
  assert.match(q.prompt.vi, /vạch 12 cm/); assert.match(q.prompt.vi, /0,5 cm/);
  const trueLength = 12 - 0.5; assert.equal(trueLength, 11.5);
  const [from, to] = q.prompt.vi.match(/vạch ([\d,]+) cm/g).map((x) => toNum(x.slice(5))); assert.equal(to - from, trueLength, 'from the numbers of the prompt');
  const right = q.options.find((o) => o.correct); assert.match(right.feedback.vi, new RegExp('chiều dài thật là 12 − 0,5 = ' + numText(trueLength, 'vi') + ' cm'));
  assert.match(right.feedback.en, new RegExp('11\\.5 cm')); assert.ok(!/11,5/.test(right.feedback.en));
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(right.text.vi, 'Chưa trừ 0,5 cm vì không đặt từ vạch 0'); assert.equal(right.text.en, 'Forgot to subtract 0.5 cm past mark 0');
  q.options.filter((o) => !o.correct).forEach((o) => { assert.ok(!/11,5|trừ/.test(o.feedback.vi), o.feedback.vi); assert.ok(!/11\.5|subtract/.test(o.feedback.en), o.feedback.en); });
});

test('p-short-ruler: 8 m = 800 cm, 800 : 30 = 26,67, so 27 placements and 26 joins; 26 gaps of 1 mm = 26 mm = 2,6 cm', () => {
  const q = practiceOf('p-short-ruler'), [room, ruler, joins, gap] = q.prompt.vi.match(/\d+/g).map(Number);
  same([room, ruler, joins, gap], [8, 30, 26, 1]); assert.match(q.prompt.vi, /8 m bằng thước 30 cm.*26 lần.*Giả sử.*1 mm/); assert.match(q.prompt.en, /Suppose/);
  close(room * 100 / ruler, 26.667, 0.001); assert.equal(Math.ceil(room * 100 / ruler) - 1, joins);
  const off = joins * gap / 10; assert.equal(off, 2.6);
  same(q.options.map((o) => o.text.vi), ['Khoảng ' + numText(off, 'vi') + ' cm, vì các lần lệch cộng lại', 'Khoảng 1 mm, vì mỗi lần chỉ hở 1 mm', 'Không lệch, vì thước ngắn đọc rất kĩ']);
  assert.ok(q.options[0].correct); assert.match(q.options[0].feedback.vi, /26 × 1 mm = 26 mm = 2,6 cm/); assert.match(q.options[0].feedback.en, /26 × 1 mm = 26 mm = 2\.6 cm/);
  q.options.slice(1).forEach((o) => assert.ok(!/2[.,]6|cộng|add/.test(o.feedback.vi + o.feedback.en), o.feedback.vi));
});

test('a-fever: 37,8 − 37 = 0,8 °C, less than 1 °C, so ĐCNN 0,1 °C is needed; A is 35-42 °C, B is 0-100 °C; no name gives it away', () => {
  const q = applyOf('a-fever'); close(37.8 - 37, 0.8, 1e-9); assert.ok(37.8 - 37 < 1);
  assert.match(q.prompt.vi, /nhiệt kế A đo từ 35 °C đến 42 °C, ĐCNN 0,1 °C, và nhiệt kế B đo từ 0 °C đến 100 °C, ĐCNN 1 °C/); assert.ok(!/y tế|medical|clinical/i.test(q.prompt.vi + q.prompt.en));
  assert.equal(q.options[0].text.vi, 'Nhiệt kế A, vì thấy được mức tăng dưới 1 °C'); assert.ok(q.options[0].correct);
  assert.match(q.options[0].feedback.vi, /37 °C và 37,8 °C khác nhau chưa tới 1 °C/); assert.match(q.options[0].feedback.en, /37\.8 °C/);
  assert.ok(37.8 >= 35 && 37.8 <= 42, 'a fever is on the scale of A');
  assert.match(q.explain.vi, /báo người lớn/); assert.match(q.explain.en, /tell an adult/);
  q.options.slice(1).forEach((o) => assert.ok(!/0,1|0\.1/.test(o.feedback.vi + o.feedback.en)));
});

test('c-thermo: nước sôi khoảng 100 °C > GHĐ 42 °C của nhiệt kế y tế, nên không đo được', () => {
  const q = checkOf('c-thermo'), right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.ok(100 > 42); assert.match(right[0].text.vi, /100 °C vượt quá GHĐ/);
  assert.match(q.prompt.vi, /GHĐ 42 °C/);
  same(q.options.filter((o) => !o.correct).map((o) => o.text.vi), ['Được, vì ĐCNN 0,1 °C rất chính xác', 'Được, đo vài lần rồi cộng lại như thước']);
  assert.match(right[0].feedback.vi, /áp suất thường/);
});

test('a-egg: 60 g needs a GHĐ of at least 60 g and an ĐCNN well below 60 g: one scale only; the picture gives neither', () => {
  const q = applyOf('a-egg'), egg = +q.prompt.vi.match(/khoảng (\d+) g/)[1]; assert.equal(egg, 60);
  const info = q.options.map((o) => {
    const r = o.text.vi.match(/GHĐ ([\d,]+) (kg|g), ĐCNN ([\d,]+) (g|kg)/), toG = (v, u) => v * (u === 'kg' ? 1000 : 1);
    return { correct: !!o.correct, ghd: toG(toNum(r[1]), r[2]), dcnn: toG(toNum(r[3]), r[4]) };
  });
  same(info.map((i) => i.dcnn), [5, 500, 0.1]); same(info.map((i) => i.ghd), [1000, 120000, 50]);
  same(info.map((i) => i.ghd >= egg && i.dcnn < egg), info.map((i) => i.correct)); assert.ok(info[0].correct);
  assert.ok(info[1].dcnn > egg && info[2].ghd < egg, 'one is too coarse, one too small');
  assert.match(q.options[1].feedback.vi, /0,5 kg = 500 g/);
  assert.ok(!/GHĐ|ĐCNN|max|division|kg/.test(texts(q.figure.svg).map((t) => t.s).join(' ')), 'nothing about range or division in the picture');
  same(textsVi(q.figure.svg).map((t) => t.s), ['khoảng 60 g', 'Đặt lên cân nào?']);
});

test('c-ruler / p-units / a-door / a-tape / p-hand / p-eye: the single right answer and the classify buckets are physically sensible', () => {
  const q = practiceOf('p-units');
  const buckets = q.buckets.map((b) => b.id); same(buckets, ['mm', 'cm', 'm', 'km']);
  q.items.forEach((it) => assert.ok(buckets.includes(it.bucket), it.text.vi));
  same(q.items.map((it) => [it.text.vi, it.bucket]), [['Độ dày một đồng xu', 'mm'], ['Chiều dài cục tẩy', 'cm'], ['Chiều cao cửa ra vào', 'm'], ['Chiều dài sân trường', 'm'], ['Quãng đường đi ô tô về quê', 'km']]);
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, q.items.length);
  assert.equal(applyOf('a-door').options.find((o) => o.correct).text.vi, 'Khoảng 2 m');
  assert.equal(applyOf('a-tape').options.find((o) => o.correct).text.vi, 'Thước dây');
  assert.ok(!/\d/.test(q.items[2].feedback.vi + q.items[2].feedback.en), 'p-units does not tell the height asked in a-door');
  // door: 2 m vs 1 m (shorter than a 6th-grader) and 5 m (nearly 2 storeys)
  same(applyOf('a-door').options.map((o) => o.text.vi), ['Khoảng 2 m', 'Khoảng 1 m', 'Khoảng 5 m']);
  const hs = applyOf('a-door').options.map((o) => +o.text.vi.match(/\d+/)[0]); hs.slice(1).forEach((x) => assert.ok(x <= hs[0] / 2 || x >= hs[0] * 2, 'a wrong height is far from 2 m'));
});

test('p-hand: both thermometers read the same in the prompt and in the picture, so the spoons have one temperature', () => {
  const q = practiceOf('p-hand'); assert.match(q.prompt.vi, /đều chỉ 22 °C \(giả sử\)/); assert.match(q.prompt.en, /22 °C on both \(assumed\)/);
  assert.equal(q.options[0].text.vi, 'Hai thìa cùng nhiệt độ, chỉ cảm giác của tay khác'); assert.ok(q.options[0].correct);
  const cols = rects(q.figure.svg).filter((x) => x.cls === 'column'); assert.equal(cols.length, 2);
  assert.ok(cols[0].y === cols[1].y && cols[0].h === cols[1].h && cols[0].v === '22' && cols[1].v === '22', 'columns equally high');
  assert.equal(textsVi(q.figure.svg).filter((t) => t.s === '22 °C').length, 2);
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', 'p6-measuring', 'lesson.js'), 'utf8');
  assert.ok(!src.includes('three-water-bowls')); ['thermometer-and-boiling-pot', 'classroom-wooden-door', 'mother-child-sunhat'].forEach((x) => assert.ok(src.includes(x), x));
});

test('p-eye: from the eye (330, 38) through the tip (222, 110) the line meets the ruler at x = 183, left of the tip: a smaller number', () => {
  const q = practiceOf('p-eye'), svg = q.figure.svg, tip = pathTip(svg, '#fde7c4'), eye = circles(svg).find((c) => c.r === 6), tk = tickLines(svg), y = tk[0].y1;
  same([tip.x, tip.y, eye.cx, eye.cy, y], [222, 110, 330, 38, 136]);
  const meet = eye.cx + (y - eye.cy) / (tip.y - eye.cy) * (tip.x - eye.cx); close(meet, 183, 1e-9);
  for (let i = 1; i < tk.length; i++) assert.ok(tk[i].val > tk[i - 1].val && tk[i].x1 > tk[i - 1].x1, 'numbers grow to the right');
  const read = (x) => tk[0].val + (x - tk[0].x1) / 70; assert.ok(read(meet) < read(tip.x));
  assert.equal(q.options[0].text.vi, 'Nhỏ hơn số đúng, vì tia nhìn lệch sang trái'); assert.ok(q.options[0].correct);
  const ray = lines(svg).find((l) => l.dash === '8 7'); assert.ok(ray.x2 >= tip.x && ray.y2 <= tip.y, 'the drawn ray stops at the tip: the child extends it');
  close((ray.x2 - ray.x1) * (tip.y - ray.y1) - (ray.y2 - ray.y1) * (tip.x - ray.x1), 0, 1e-6, 'and points at the tip');
});

test('p-steps: the order is estimate, zero the needle, put the object on, look square on, read', () => {
  const q = practiceOf('p-steps'), t = q.items.map((i) => i.text.vi);
  assert.equal(t.length, 5);
  [/^Ước lượng/, /^Vặn ốc/, /^Đặt vật/, /vuông góc/, /^Đọc và ghi/].forEach((re, i) => assert.match(t[i], re, 'step ' + (i + 1)));
  // zeroing comes before the object goes on the pan (an empty pan is what shows the offset)
  assert.ok(t.findIndex((x) => /Vặn ốc/.test(x)) < t.findIndex((x) => /Đặt vật/.test(x)));
});

/* ================= 4. safety ================= */
const everyString = (() => {
  const out = [];
  (function walk(o, path) {
    if (typeof o === 'string') { out.push({ path, s: o }); return; }
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, path + '[' + i + ']')); return; }
    if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], path + '.' + k));
  })(JSON.parse(JSON.stringify(lesson)), 'lesson');
  return out;
})();
const prose = everyString.filter((x) => !/\.url$|\.svg$|\.id$|\.type$|\.kind$|\.lang$|\.source$|\.bucket$|\.widget$/.test(x.path));

test('safety: step 3 has a warning callout, "làm cùng bố mẹ hoặc thầy cô", warm (not hot) water only, no heating, nothing to touch if glass breaks', () => {
  const w = callouts.filter((c) => c.kind === 'warning'); assert.equal(w.length, 1);
  assert.ok(steps.why.blocks.includes(w[0]), 'the warning is in step 3 (why)');
  assert.match(w[0].text.vi, /làm cùng bố mẹ hoặc thầy cô/); assert.match(w[0].text.vi, /nước ấm vừa tay/); assert.match(w[0].text.vi, /không tự đun nước/);
  assert.match(w[0].text.vi, /đừng chạm vào, báo ngay người lớn/);
  assert.match(w[0].text.en, /with (a )?parent/i); assert.match(w[0].text.en, /teacher/i); assert.match(w[0].text.en, /comfortably warm|just warm|only/i);
  assert.ok(/boil|heat/i.test(w[0].text.en), 'the English warning also says not to heat water yourself');
  // it comes after the experiment with warm water (hands, thermometer) and before the practice
  assert.ok(blocks.indexOf(w[0]) > blocks.findIndex((b) => b.type === 'chain' && b.title.vi === 'Nhiệt độ và nhiệt kế'));
  // the hook uses only pleasantly warm water, and the mission says to use an electronic thermometer with the parents
  assert.match(steps.hook.scenario.vi, /chỉ ấm vừa tay/); assert.match(steps.hook.scenario.en, /pleasantly warm/);
  assert.match(steps.apply.mission.vi, /làm cùng bố mẹ/); assert.match(steps.apply.mission.vi, /nhiệt kế điện tử/);
  assert.match(steps.apply.mission.en, /parent/i); assert.match(steps.apply.mission.en, /electronic thermometer/i);
});

test('safety: no mercury (thuỷ ngân / thủy ngân / mercury) and no flames or heating instructions anywhere in the lesson text or figures', () => {
  const bad = /thu[ỷy]\s*ng[âa]n|mercury|\bHg\b/i;
  everyString.forEach((x) => assert.ok(!bad.test(x.s), x.path));
  const fire = /ngọn lửa|\blửa\b|nến|đèn cồn|\bcồn\b|bật lửa|diêm|bếp ga|bếp lửa|đốt|flame|\bfire\b|candle|burner|alcohol lamp|matches|stove|lighter/i;
  everyString.forEach((x) => assert.ok(!fire.test(x.s), x.path + ': ' + (x.s.match(fire) || [''])[0]));
  // "đun" appears only inside the prohibition; "bếp" only in "cân nhà bếp"
  const dun = prose.filter((x) => /đun/i.test(x.s)); assert.equal(dun.length, 1); assert.match(dun[0].s, /không tự đun nước/);
  prose.filter((x) => /bếp/.test(x.s)).forEach((x) => assert.match(x.s, /Cân nhà bếp/));
  // the water in every drawn bowl is a water colour: blue, grey, orange, light red - and no flame-coloured fill anywhere
  const FLAME = /#(f97316|ea580c|fb923c|ef4444|b91c1c|fbbf24|f59e0b)\b/i;
  [F.hook, F.hands, F.expand, F.celsius].forEach((svg) => assert.ok(!ellipses(svg).some((e) => FLAME.test(e.fill)), 'bowl colour'));
  // the boiling-water picture is a thermometer scale with a label, not a heat source
  assert.ok(!/<path[^>]*d="[^"]*C[^"]*"[^>]*fill="#f97316"/.test(F.celsius));
});

test('safety: the lesson never tells the child to put a body part into hot water; the hands experiment is cold / warm / room only', () => {
  const myths = callouts.filter((c) => c.kind === 'myth').map((c) => c.text.vi);
  const hot = prose.filter((x) => /nước (nóng|sôi)/i.test(x.s) && !myths.includes(x.s));
  hot.forEach((x) => assert.ok(!/(nhúng|cho|đặt) (ngón )?(tay|chân)[^.]*nước (nóng|sôi)/i.test(x.s), x.path));
  assert.ok(!/nhúng[^.]*(nước sôi|nước nóng)/i.test(steps.hook.scenario.vi));
  assert.ok(prose.some((x) => /đang sôi/.test(x.s)), 'boiling is only described as a fixed point of the scale');
});

/* ================= 5. language: every string has vi and en; decimal marks; minus ================= */
test('every bilingual text has both vi and en (non-empty), and the English has no Vietnamese words', () => {
  let leaves = 0;
  (function walk(o, path) {
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, path + '[' + i + ']')); return; }
    if (!o || typeof o !== 'object') return;
    const hasVi = 'vi' in o && typeof o.vi === 'string', hasEn = 'en' in o && typeof o.en === 'string';
    if ('vi' in o || 'en' in o) {
      assert.ok(hasVi && hasEn, path + ' needs both vi and en'); assert.ok(o.vi.trim() && o.en.trim(), path + ' non-empty');
      assert.ok(!/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/i.test(o.en), path + '.en has Vietnamese letters: ' + o.en);
      leaves++;
    }
    Object.keys(o).forEach((k) => { if (k !== 'vi' && k !== 'en') walk(o[k], path + '.' + k); else if (typeof o[k] === 'object') walk(o[k], path + '.' + k); });
  })(JSON.parse(JSON.stringify(lesson)), 'lesson');
  assert.ok(leaves > 200, 'walked ' + leaves + ' bilingual strings');
  // the two languages carry the same numbers
  (function walk(o, path) {
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, path + '[' + i + ']')); return; }
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') {
      const nums = (s) => (s.match(/\d+(?:[.,]\d+)?/g) || []).map((x) => String(toNum(x))).filter((x) => x !== '1').sort().join(' ');   // a lone 1 may be the word 'one' in English
      if (!/Ba bát|ba bát/.test(o.vi)) assert.equal(nums(o.en.replace(/\b1 cm ÷\b/, '1 cm ÷')), nums(o.vi), path + ': same numbers in vi and en\n' + o.vi + '\n' + o.en);
    }
    Object.keys(o).forEach((k) => walk(o[k], path + '.' + k));
  })(JSON.parse(JSON.stringify(lesson)), 'lesson');
});

test('decimals: comma in vi, point in en, and a real minus sign, in every text of the lesson', () => {
  const dm = (s) => /\d,\d/.test(s) && !/\d,\d{3}(?!\d)/.test(s) ? 'comma' : /\d\.\d/.test(s) ? 'point' : null;
  (function walk(o, path) {
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, path + '[' + i + ']')); return; }
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') assert.ok(!/\d\.\d/.test(o.vi), path + '.vi has a decimal point: ' + o.vi);
    if (typeof o.en === 'string') assert.ok(!/\d,\d/.test(o.en), path + '.en has a decimal comma: ' + o.en);
    Object.keys(o).forEach((k) => { if (typeof o[k] === 'string' && k !== 'vi' && k !== 'en' && !/svg|url|id|type|kind|lang|source|bucket|widget/.test(k)) assert.ok(!dm(o[k]), path + '.' + k); walk(o[k], path + '.' + k); });
  })(JSON.parse(JSON.stringify(lesson)), 'lesson');
  everyString.filter((x) => !/\.svg$|\.url$/.test(x.path)).forEach((x) => {
    assert.ok(!/(^|[\s(=:×÷])-\d/.test(x.s), x.path + ' uses a hyphen as minus: ' + x.s);
    assert.ok(!/(^|\s)–\d/.test(x.s), x.path + ' uses an en dash as minus');
  });
  // there IS a negative number in the lesson, and it uses the minus sign
  assert.ok(everyString.some((x) => /−\d/.test(x.s) && !/\.svg$/.test(x.path)), 'a negative number is written in the text');
  assert.ok(F.types.includes(MINUS + '10'));
});

test('every figure: the two languages come as vi / en pairs with the same numbers; bare labels carry no words; decimals follow the language', () => {
  const svgs = [];
  (function walk(o, path) {
    if (Array.isArray(o)) { o.forEach((x, i) => walk(x, path + '[' + i + ']')); return; }
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push({ path, svg: o.svg });
    Object.keys(o).forEach((k) => walk(o[k], path + '.' + k));
  })(JSON.parse(JSON.stringify(lesson)), 'lesson');
  assert.ok(svgs.length >= 20, svgs.length + ' figures');
  const ALL = svgs.concat([{ path: 'c-ruler', svg: F.checkRuler }, { path: 'c-dial', svg: F.checkDial }, { path: 'p-dcnn', svg: F.dcnnThermo }, { path: 'hook', svg: F.hook }]);
  ALL.forEach(({ path, svg }) => {
    const vi = texts(svg).filter((t) => t.cls === 'vi'), en = textsEn(svg), bare = texts(svg).filter((t) => t.cls == null);
    assert.equal(vi.length, en.length, path + ': as many English as Vietnamese labels');
    assert.equal((svg.match(/<g class="bi-svg">/g) || []).length, vi.length, path);
    vi.forEach((t, i) => {
      assert.ok(!/\d\.\d/.test(t.s), path + ' vi decimal point: ' + t.s); assert.ok(!/\d,\d/.test(en[i].s), path + ' en decimal comma: ' + en[i].s);
      assert.ok(!/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđĐ]/i.test(en[i].s), path + ' Vietnamese in en: ' + en[i].s);
      const nums = (s) => (s.match(/\d+(?:[.,]\d+)?/g) || []).map((x) => String(toNum(x))).join(' ');
      assert.equal(nums(en[i].s), nums(t.s), path + ': ' + t.s + ' / ' + en[i].s);
    });
    bare.forEach((t) => {
      assert.ok(!/[A-Za-zÀ-ỹ]{3,}/.test(t.s), path + ': a bare label must be a number or unit, not a word: ' + t.s);
      assert.ok(!/\d[.,]\d/.test(t.s), path + ': a bare label has no decimal mark (it would be wrong in one language): ' + t.s);
      assert.ok(!/(^|[\s(=:×÷])-\d/.test(t.s), path + ' hyphen as minus: ' + t.s);
    });
  });
});

/* ================= 6. the widget in a tiny fake DOM ================= */
class El {
  constructor(tag) { this.tagName = tag; this.attrs = {}; this.children = []; this.listeners = {}; this.parentNode = null; this.className = ''; this.hidden = false; this.disabled = false; this.style = {}; this._text = ''; this.value = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.push(c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parentNode = null; return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }
  click() { if (this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this })); }
  key(k) { (this.listeners.keydown || []).forEach((f) => f({ key: k, target: this })); }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
}
const walkEl = (el, f) => { f(el); el.children.forEach((c) => walkEl(c, f)); };
const findAll = (el, pred) => { const o = []; walkEl(el, (e) => { if (pred(e)) o.push(e); }); return o; };
const role = (host, r) => findAll(host, (e) => e.attrs['data-role'] === r)[0] || null;
const A = (e, k) => +e.attrs[k];

function mount() {
  const h = (spec, attrs, children) => {
    const parts = spec.split('.'), el = new El(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    Object.keys(attrs || {}).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el._text = v;
      else el.setAttribute(k, v === true ? '' : v);
    });
    [].concat(children == null ? [] : children).forEach((c) => { if (c) el.appendChild(c); });
    return el;
  };
  const bi = (text, tag, cls) => { const el = new El(tag || 'span'); el.className = cls || ''; el._text = text.vi + ' || ' + text.en; return el; };
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  KL.ui = { h, bi, clear, addStyle() {} };
  KL.svg.el = (tag, attrs, children) => {
    const n = new El(tag);
    Object.keys(attrs || {}).forEach((k) => { const v = attrs[k]; if (v == null || v === false) return; if (k === 'text') n._text = String(v); else n.setAttribute(k, v); });
    (children || []).forEach((c) => c && n.appendChild(c));
    return n;
  };
  KL.svg.create = () => new El('svg');
  KL.svg.clear = clear;
  const host = new El('div'), done = [];
  KL.widgets[WIDGET](host, { done: (id) => done.push(id) });
  return { host, done };
}
const svgOf = (host) => findAll(host, (e) => e.tagName === 'svg')[0];
const pick = (host, value) => { const b = role(host, 'kind').children.find((c) => c.attrs['data-value'] === value); assert.ok(b, 'button ' + value); b.click(); };
const press = (host, r) => { const b = role(host, r); assert.ok(b, 'button ' + r); b.click(); };
const fill = (host, vals) => { ['max', 'step', 'value'].forEach((k) => { if (k in vals) role(host, k).value = vals[k]; }); };
const msgLines = (host) => role(host, 'msg').children.map((c) => c._text);
const pressedKind = (host) => role(host, 'kind').children.filter((c) => c.attrs['aria-pressed'] === 'true').map((c) => c.attrs['data-value']);
// "Dụng cụ khác" skips seeds that give the same range and division again: the seeds it visits, worked out here on its own
const visits = (kind, last) => { const out = [0], id = (s) => { const c = m.scale(kind, s); return [c.min, c.max, c.step].join('/'); }; for (let s = 1; s <= last; s++) if (id(s) !== id(out[out.length - 1])) out.push(s); return out; };
const goSeed = (host, kind, seed) => { const v = visits(kind, seed); assert.equal(v[v.length - 1], seed, 'seed ' + seed + ' is visited'); v.slice(1).forEach(() => press(host, 'new')); };

/* the drawing of one widget state, checked against the scale object (model) by position only */
function checkDrawing(host, sc) {
  const svg = svgOf(host), tk = findAll(svg, (e) => e.attrs.class === 'tick').map((e) => ({ e, v: A(e, 'data-v'), x1: A(e, 'x1'), y1: A(e, 'y1'), x2: A(e, 'x2'), y2: A(e, 'y2') }));
  const n = Math.round((sc.max - sc.min) / sc.step), at = sc.kind + ' ' + sc.min + '-' + sc.max + ' step ' + sc.step;
  assert.equal(tk.length, n + 1, at + ' tick count');
  tk.forEach((t, i) => close(t.v, sc.min + i * sc.step, 1e-6, at + ' data-v #' + i));
  assert.equal(tk[0].v, sc.min); assert.equal(tk[n].v, sc.max);
  // numbers written on the tool
  const unitTexts = new Set(['cm', 'g', '°C']);
  const nums = findAll(svg, (e) => e.tagName === 'text' && !unitTexts.has(e._text)).map((e) => ({ s: e._text, x: A(e, 'x'), y: A(e, 'y') }));
  const wantNums = []; for (let v = sc.min; v <= sc.max + 1e-9; v += sc.label) wantNums.push(Math.round(v * 1e6) / 1e6);
  assert.equal(nums.length, wantNums.length, at + ' written numbers');
  nums.forEach((t, i) => { assert.equal(t.s, (wantNums[i] < 0 ? MINUS : '') + String(Math.abs(wantNums[i])).replace(/\B(?=(\d{3})+$)/g, ' '), at + ' number ' + i); });
  assert.equal(pure(nums[nums.length - 1].s), sc.max, at + ' the largest written number is the GHĐ'); assert.equal(pure(nums[0].s), sc.min);
  if (sc.kind === 'scale') {
    const face = findAll(svg, (e) => e.tagName === 'circle' && A(e, 'r') > 80)[0], cx = A(face, 'cx'), cy = A(face, 'cy'), r = A(face, 'r') - 3;
    tk.forEach((t) => { close(dist(cx, cy, t.x1, t.y1), r, 0.02, at + ' rim'); close(angleOf(cx, cy, t.x1, t.y1), -135 + 270 * (t.v - sc.min) / (sc.max - sc.min), 0.05, at + ' dial angle of ' + t.v); });
    for (let i = 1; i < tk.length; i++) close(angleOf(cx, cy, tk[i].x1, tk[i].y1) - angleOf(cx, cy, tk[i - 1].x1, tk[i - 1].y1), 270 * sc.step / (sc.max - sc.min), 0.1, at + ' even dial step');
    nums.forEach((t) => close(angleOf(cx, cy, t.x, t.y - 0.27 * 23), -135 + 270 * (pure(t.s) - sc.min) / (sc.max - sc.min), 0.8, at + ' number ' + t.s + ' sits on its mark'));
    const needle = findAll(svg, (e) => e.attrs['data-role'] === 'needle')[0];
    assert.ok(needle, at + ' needle'); assert.equal(A(needle, 'data-v'), sc.value);
    const ends = [[A(needle, 'x1'), A(needle, 'y1')], [A(needle, 'x2'), A(needle, 'y2')]].sort((a, b) => dist(cx, cy, b[0], b[1]) - dist(cx, cy, a[0], a[1]));
    close(angleOf(cx, cy, ends[0][0], ends[0][1]), -135 + 270 * (sc.value - sc.min) / (sc.max - sc.min), 0.05, at + ' needle angle');
    const hit = tk.find((t) => Math.abs(t.v - sc.value) < 1e-9); close(angleOf(cx, cy, ends[0][0], ends[0][1]), angleOf(cx, cy, hit.x1, hit.y1), 0.05, at + ' needle on the tick with its own value');
    assert.ok(dist(cx, cy, ends[1][0], ends[1][1]) < 20, 'the tail is near the pivot');
    return;
  }
  // straight scales: x(v) linear in v, even gaps, and the end of the strip / liquid is on the tick of the reading
  const gap = (tk[n].x1 - tk[0].x1) / n; assert.ok(gap > 4, at + ' marks at least 4 px apart');
  tk.forEach((t, i) => { close(t.x1, tk[0].x1 + i * gap, 0.02, at + ' even gap at #' + i); close(t.x1, t.x2, 1e-9); });
  nums.forEach((t) => { const tick = tk.find((k) => Math.abs(k.v - pure(t.s)) < 1e-9); close(t.x, tick.x1, 0.011, at + ' number ' + t.s + ' under its tick'); });
  const xOf = (v) => tk[0].x1 + (v - sc.min) / (sc.max - sc.min) * (tk[n].x1 - tk[0].x1);
  const tag = sc.kind === 'ruler' ? 'strip' : 'liquid', body = findAll(svg, (e) => e.attrs['data-role'] === tag)[0];
  assert.ok(body, at + ' ' + tag); assert.equal(A(body, 'data-v'), sc.value);
  const right = A(body, 'x') + A(body, 'width');
  close(right, xOf(sc.value), 0.02, at + ' the ' + tag + ' ends on the reading');
  assert.ok(tk.some((t) => Math.abs(t.v - sc.value) < 1e-9 && Math.abs(t.x1 - right) < 0.02), at + ' ... which is a tick');
  if (sc.kind === 'ruler') close(A(body, 'x'), tk[0].x1, 0.02, 'the paper strip starts on mark 0');
  return;
}

test('widget: starts on the ruler (seed 0), empty fields, units shown, one hint line; three tool buttons with one pressed', () => {
  const { host, done } = mount();
  same(pressedKind(host), ['ruler']); assert.equal(role(host, 'kind').children.length, 3);
  assert.equal(role(host, 'max-unit').textContent, 'cm'); assert.equal(role(host, 'value-unit').textContent, 'cm');
  ['max', 'step', 'value'].forEach((r) => assert.equal(role(host, r).value, ''));
  assert.equal(msgLines(host).length, 1); assert.match(msgLines(host)[0], /thước/); assert.match(msgLines(host)[0], /\|\| .*ruler/);
  same(done, []);
  checkDrawing(host, m.scale('ruler', 0));
  ['check', 'show', 'new'].forEach((r) => assert.ok(role(host, r), r));
});

test('widget draws every kind and many seeds exactly as the model describes (ticks, labels, strip / needle / liquid on the reading)', () => {
  const { host } = mount();
  KINDS.forEach((k) => {
    pick(host, k); same(pressedKind(host), [k]); checkDrawing(host, m.scale(k, 0));
    const v = visits(k, 60); assert.ok(v.length > 35); v.slice(1).forEach((s) => { press(host, 'new'); checkDrawing(host, m.scale(k, s)); });
  });
});

test('widget: the tools keep their own seed when you switch', () => {
  const { host } = mount();
  goSeed(host, 'ruler', 3); pick(host, 'scale'); goSeed(host, 'scale', 3); pick(host, 'ruler');
  checkDrawing(host, m.scale('ruler', 3)); pick(host, 'scale'); checkDrawing(host, m.scale('scale', 3));
  assert.equal(role(host, 'max-unit').textContent, 'g'); pick(host, 'thermo'); assert.equal(role(host, 'step-unit').textContent, '°C'); checkDrawing(host, m.scale('thermo', 0));
});

test('widget: correct answers on each tool tick ruler, scale, thermo (all three tasks), once each, and say the reading in both languages', () => {
  const { host, done } = mount();
  KINDS.forEach((k) => {
    pick(host, k); const sc = m.scale(k, 0);
    fill(host, typed(sc)); press(host, 'check');
    assert.ok(done.includes(k), k + ' ticked');
    ['max', 'step', 'value'].forEach((r) => assert.equal(role(host, r).className, 'ok'));
    const said = msgLines(host); assert.equal(said.length, 1);
    assert.match(said[0], new RegExp('Đúng cả ba! Số đo là ' + numText(sc.value, 'vi').replace(/\s/g, '\\s') + ' ' + sc.unit));
    assert.match(said[0], new RegExp('All three right! The reading is ' + numText(sc.value, 'en') + ' ' + sc.unit));
    const before = done.length; press(host, 'check'); assert.equal(done.length, before, 'pressing Check again does not tick twice');
  });
  same(done.slice().sort(), ['ruler', 'scale', 'thermo']);
  same(done.slice().sort(), steps.explore.tasks.map((t) => t.id).sort(), 'exactly the explore task ids');
  assert.equal(done.length, 3);
});

test('widget: the Enter key checks like the button; wrong answers tick nothing and mark the wrong fields', () => {
  const { host, done } = mount();
  const sc = m.scale('ruler', 0);   // 0-20, step 1, 16
  fill(host, { max: '20', step: '5', value: '15' }); role(host, 'value').key('a'); same(done, []); assert.equal(role(host, 'max').className, '');
  role(host, 'value').key('Enter');
  same(done, []); assert.equal(role(host, 'max').className, 'ok'); assert.equal(role(host, 'step').className, 'bad'); assert.equal(role(host, 'value').className, 'bad');
  const L = msgLines(host); assert.equal(L.length, 3);
  assert.match(L[0], /GHĐ đúng\./); assert.match(L[1], /khoảng giữa hai số ghi/); assert.match(L[2], /lệch đúng một vạch/);
  assert.match(L[1], /\|\| .*gap between two numbers/); assert.match(L[2], /\|\| .*one mark off/);
  fill(host, { step: '1', value: '16' }); role(host, 'step').key('Enter'); same(done, ['ruler']);
  assert.equal(sc.value, 16);
});

test('widget messages: every mistake gets the matching sentence (both languages), for max / step / value', () => {
  const { host } = mount();
  const say = (vals) => { fill(host, vals); press(host, 'check'); return msgLines(host); };
  // ruler 0-20 cm, step 1 (label 5): 16 cm
  let L = say({ max: '', step: '', value: '' }); assert.equal(L.length, 3);
  assert.match(L[0], /chưa nhập GHĐ.*not typed the max reading/); assert.match(L[1], /chưa nhập ĐCNN.*not typed the smallest division/); assert.match(L[2], /chưa nhập số đo.*not typed the reading/);
  L = say({ max: '0', step: '5', value: '17' });
  assert.match(L[0], /số nhỏ nhất.*smallest number/); assert.match(L[1], /khoảng giữa hai số ghi.*gap between two numbers/); assert.match(L[2], /lệch đúng một vạch/);
  L = say({ max: '12345', step: '999', value: '3' });
  assert.match(L[0], /GHĐ chưa đúng\. Con tìm số lớn nhất.*Max reading: not yet/); assert.match(L[1], /Lấy hiệu hai số ghi liền nhau.*Take the difference/); assert.match(L[2], /Bắt đầu từ số ghi ngay trước.*Start from the number just before/);
  L = say({ max: '20', step: '1', value: '15' });   // 16 cm: 15 is also the written number below it, one mark off: "near"
  assert.match(L[2], /lệch đúng một vạch/);
  // scale 1000 g step 20 label 200: 660 g
  pick(host, 'scale');
  L = say({ max: '1000', step: '10', value: '600' });
  assert.match(L[1], /số khoảng\. ĐCNN là độ lớn của một khoảng.*number of gaps/); assert.match(L[2], /mới đọc số ghi gần nhất.*stopped at the nearest number/);
  L = say({ max: '1000', step: '200', value: '660' }); assert.match(L[1], /giữa hai số ghi\. Con chia.*Divide it by the number of small gaps/); assert.equal(role(host, 'value').className, 'ok');
  // thermometer -10..50, step 1, seed 11 -> -2: the forgot-the-minus message
  pick(host, 'thermo'); goSeed(host, 'thermo', 11); checkDrawing(host, m.scale('thermo', 11));
  L = say({ max: '50', step: '1', value: '2' });
  assert.match(L[2], /dưới vạch 0.*số âm, có dấu −/); assert.match(L[2], /below 0.*negative and needs a minus sign/); assert.equal(role(host, 'value').className, 'bad');
  L = say({ max: '60', step: '1', value: MINUS + '2' }); assert.match(L[0], /lấy số lớn trừ số nhỏ.*largest minus the smallest/); assert.equal(role(host, 'value').className, 'ok');
  L = say({ max: MINUS + '10', step: '1', value: MINUS + '2' }); assert.match(L[0], /số nhỏ nhất.*smallest number/);
  const { host: h2, done } = mount();
  pick(h2, 'thermo'); goSeed(h2, 'thermo', 11); fill(h2, { max: '50', step: '1', value: MINUS + '2' }); press(h2, 'check'); same(done, ['thermo']);
  assert.match(msgLines(h2)[0], new RegExp('Số đo là ' + MINUS + '2 °C')); assert.match(msgLines(h2)[0], new RegExp('The reading is ' + MINUS + '2 °C'));
});

test('widget: every message line is "vi || en", with a decimal comma in vi and a point in en, for the medical thermometer too', () => {
  const { host } = mount();
  pick(host, 'thermo');   // seed 0 thermo; walk seeds until the medical one (35-42, 0,1)
  let found = null;
  for (const s of visits('thermo', 60)) { if (s) press(host, 'new'); if (m.scale('thermo', s).medical) { found = s; break; } }
  assert.ok(found != null, 'a medical thermometer is reachable by "Dụng cụ khác"');
  const sc = m.scale('thermo', found); checkDrawing(host, sc);
  fill(host, { max: '42', step: '0,1', value: numText(+(sc.value + 0.1).toFixed(1), 'vi') }); press(host, 'check');
  const L = msgLines(host); assert.equal(L.length, 3);
  L.forEach((line) => { const [vi, en] = line.split(' || '); assert.ok(vi && en, line); assert.ok(!/\d\.\d/.test(vi) && !/\d,\d/.test(en), line); });
  assert.match(L[2], /lệch đúng một vạch/);
  fill(host, { max: '42', step: '0.1', value: numText(sc.value, 'en') }); press(host, 'check');
  assert.equal(role(host, 'value').className, 'ok'); assert.equal(role(host, 'step').className, 'ok', 'a decimal point is accepted too');
  const R = m.readsAs(sc); assert.match(msgLines(host)[0], new RegExp(R.vi.replace(/\s/g, '\\s'))); assert.ok(msgLines(host)[0].includes(R.en));
});

test('widget: "Xem cách đọc" says it is a worked example, gives the worked answer and the eye-position tip, and ticks nothing', () => {
  const { host, done } = mount();
  KINDS.forEach((k) => {
    pick(host, k); press(host, 'show');
    const L = msgLines(host), sol = m.solution(m.scale(k, 0)); assert.equal(L.length, 3);
    assert.equal(L[0], 'Đây là lời giải mẫu. Bấm “Dụng cụ khác” rồi tự đọc nhé. || This is a worked example. Press “Another tool” and read that one yourself.');
    assert.equal(L[1], sol.vi + ' || ' + sol.en); assert.match(L[2], /vuông góc.*square/);
  });
  same(done, []);
});

test('widget: "Dụng cụ khác" clears the fields and colours, brings a new tool of the same kind, and a new right answer ticks again', () => {
  const { host, done } = mount();
  fill(host, typed(m.scale('ruler', 0))); press(host, 'check'); same(done, ['ruler']);
  press(host, 'new');
  ['max', 'step', 'value'].forEach((r) => { assert.equal(role(host, r).value, ''); assert.equal(role(host, r).className, ''); });
  checkDrawing(host, m.scale('ruler', 1)); assert.equal(msgLines(host).length, 1);
  fill(host, typed(m.scale('ruler', 1))); press(host, 'check');
  assert.equal(done.filter((x) => x === 'ruler').length, 2); assert.ok(!done.includes('scale'));
  // a wrong answer on the next tool does not tick
  press(host, 'new'); fill(host, { max: '1', step: '1', value: '1' }); press(host, 'check'); assert.equal(done.length, 2);
});

test('widget: each tool is read right with the answer a child would type from the picture alone (labels, counting marks)', () => {
  // from the drawn picture: GHĐ = largest written number, ĐCNN = gap between two written numbers / marks between them, reading = number below + marks x ĐCNN
  const { host, done } = mount();
  KINDS.forEach((k) => {
    pick(host, k);
    for (let s = 0; s < 6; s++) {
      const svg = svgOf(host), tk = findAll(svg, (e) => e.attrs.class === 'tick').map((e) => A(e, 'data-v'));
      const written = findAll(svg, (e) => e.tagName === 'text' && !['cm', 'g', '°C'].includes(e._text)).map((e) => pure(e._text));
      const ghd = Math.max.apply(null, written), between = tk.filter((v) => v >= written[0] - 1e-9 && v <= written[1] + 1e-9).length - 1;
      const step = (written[1] - written[0]) / between;
      const needle = findAll(svg, (e) => e.attrs['data-role'] === 'needle' || e.attrs['data-role'] === 'strip' || e.attrs['data-role'] === 'liquid')[0], value = A(needle, 'data-v');
      const below = Math.max.apply(null, written.filter((w) => w <= value)), marks = tk.filter((v) => v > below + 1e-9 && v <= value + 1e-9).length;
      const text = (x) => numText(+x.toFixed(6), 'vi');
      fill(host, { max: text(ghd), step: text(step), value: text(below + marks * step) }); press(host, 'check');
      assert.equal(role(host, 'value').className, 'ok', k + ' #' + s); assert.equal(role(host, 'max').className, 'ok'); assert.equal(role(host, 'step').className, 'ok');
      press(host, 'new');
    }
  });
  same([...new Set(done)].sort(), ['ruler', 'scale', 'thermo']);
});

test('widget: wrong input never leaks the answer and never ticks done', () => {
  const { host, done } = mount();
  KINDS.forEach((k) => {
    pick(host, k);
    const sc = m.scale(k, 0);
    fill(host, { max: '9999', step: '777', value: '8888' });
    press(host, 'check');
    assert.ok(!done.includes(k), k + ' must not tick on wrong input');
    const joined = msgLines(host).join(' ');
    assert.ok(!joined.includes(m.readsAs(sc).vi), 'wrong feedback must not leak reading');
  });
});

/* ================= 7. the running app: real js/svg.js, real js/components.js, real click events ================= */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ID = 'p6-measuring';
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
    texts.push({ txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, anchor: anchor });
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
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])(?:[mcdk]?m|kg|min)(?![a-zà-ỹ])/g, '');   // mm, cm, dm, m, km, kg, min are the same in both languages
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
  crowded(texts, shapes, W, where);
  return texts;
}
/** The app's bold font is wide: a number or short label takes about 0.62 of its size per character. Two of them side by side, or one beside
 *  the frame around it, need 7 px ("−2" beside "0" must not read "−20"). */
function crowded(texts, shapes, W, where) {
  var wide = texts.filter(function (t) { return t.txt.length <= 6; }).map(function (t) { var w = t.txt.length * 0.035 * t.fs, k = t.anchor === 'start' ? 0 : t.anchor === 'end' ? 2 : 1; return { o: t, l: t.l - w * k, r: t.r + w * (2 - k) }; });
  wide.forEach(function (a, i) {
    var name = where + ' "' + a.o.txt + '"';
    assert.ok(a.l >= 7 && a.r <= W - 7, name + ': too near the side of the picture');
    wide.slice(i + 1).forEach(function (b) {
      if (Math.min(a.o.b, b.o.b) - Math.max(a.o.t, b.o.t) <= 3 || (a.o.vi && b.o.en) || (a.o.en && b.o.vi)) return;
      var gap = Math.max(a.l, b.l) - Math.min(a.r, b.r);
      assert.ok(gap >= 7, name + ': runs together with "' + b.o.txt + '", gap ' + gap.toFixed(1));
    });
    shapes.forEach(function (s) {
      if (s.kind === 'rect' && s.l <= a.o.l && s.r >= a.o.r && s.t <= a.o.t && s.b >= a.o.b) assert.ok(a.l - s.l >= 7 && s.r - a.r >= 7, name + ': too near its frame ' + [a.l - s.l, s.r - a.r].map(Math.round));
    });
  });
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
  checkRule91Svg(svg(text(200, 56, '−2') + text(230, 56, '0')), 'numbers 30 px apart');
  bad(svg(text(200, 56, '−2') + text(224, 56, '0')), /runs together/);
  bad(svg(text(100, 56, '10') + text(131.5, 56, '12')), /runs together/);
  bad(svg('<rect x="170" y="20" width="50" height="60" fill="#fff"/>' + text(200, 56, '10')), /too near its frame/);
  bad(svg(text(17, 56, '10')), /side of the picture/);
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

const live = (w) => ({ w, click: (x) => w.role(x).dispatch('click'), kind: (k) => w.press({ value: k }), type: (o) => Object.keys(o).forEach((k) => { w.role(k).value = o[k]; }) });
const picture = (w) => H.markup(w.root.all((e) => e.tag === 'svg')[0]);
/** what a child reads off the drawn picture (as tests/e2e/drivers-6.js does) */
function readPicture(w) {
  const svg = picture(w), t = [...svg.matchAll(/data-v="([^"]+)" class="tick"/g)].map((x) => +x[1]);
  const end = svg.match(/data-role="(?:strip|needle|liquid)" data-v="([^"]+)"/)[1];
  return { max: numText(t[t.length - 1], 'vi'), step: numText(+(t[1] - t[0]).toFixed(3), 'vi'), value: numText(+end, 'vi') };
}

test('real app widget: each task is done by what its text says, and only on a tool the child reads alone', () => {
  same(steps.explore.tasks.map((t) => t.text.vi), ['Đọc đúng GHĐ, ĐCNN và chiều dài băng giấy trên một cây thước.', 'Đọc đúng một cân đồng hồ: GHĐ, ĐCNN và khối lượng kim đang chỉ.', 'Đọc đúng một nhiệt kế: GHĐ, ĐCNN và nhiệt độ đang chỉ.']);
  KINDS.forEach((k) => { const a = live(H.mount()); a.kind(k); same(a.w.calls, []); a.type(readPicture(a.w)); same(a.w.calls, [], 'typing alone does nothing'); a.click('check'); same(a.w.calls, [k]); });
  // two of the three numbers are not enough
  const b = live(H.mount()), ok = readPicture(b.w);
  ['max', 'step', 'value'].forEach((part) => { b.type(Object.assign({}, ok, { [part]: '3,3' })); b.click('check'); same(b.w.calls, [], 'wrong ' + part); });
});

function copyAfterShow(edit) {   // "Xem cách đọc", copy the three numbers, Check: also after leaving the tool and coming back
  const got = [];
  KINDS.forEach((k) => {
    const a = live(H.mount(edit)); a.kind(k); a.click('show'); const ok = readPicture(a.w); a.type(ok); a.click('check');
    assert.match(a.w.says('vi'), edit ? /./ : /chưa tính/); assert.match(a.w.says('en'), edit ? /./ : /does not count/);
    KINDS.filter((x) => x !== k).forEach((x) => { a.kind(x); a.kind(k); same(readPicture(a.w), ok, 'the same tool is back'); a.type(ok); a.click('check'); });
    got.push(...a.w.calls.filter((x) => x === k));
    if (!edit) {   // the next tool has another range or division, and counts when read alone
      a.click('new'); const next = readPicture(a.w); assert.ok(next.max !== ok.max || next.step !== ok.step, k + ' another scale'); a.type(next); a.click('check'); same(a.w.calls, [k]);
    }
  });
  return got;
}
test('real app widget: a tool whose worked answer was opened never counts; the next one does', () => {
  same(copyAfterShow(), []);
  same(copyAfterShow((src) => src.replace("st.shown[model.toolKey(sc)] = true;", '')).filter((x, i, a) => a.indexOf(x) === i), KINDS, 'negative: without the lock copying would count');
});

test('real app widget: pressing the buttons in any fixed order without reading ticks nothing', () => {
  const B = ['ruler', 'scale', 'thermo', 'check', 'show', 'new'];
  B.forEach((x) => B.forEach((y) => B.forEach((z) => {
    const a = live(H.mount()); for (let i = 0; i < 6; i++) [x, y, z].forEach((b) => (KINDS.includes(b) ? a.kind(b) : a.click(b))); same(a.w.calls, [], [x, y, z].join(' '));
  })));
});

test('rule 91: every figure and every tool of the game: size, four edges, overlaps, strokes, numbers 7 px apart in the wide app font', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(H.readLesson().steps).filter(([, svg]) => !/<image/.test(svg)); assert.ok(new Set(figs.map((f) => f[1])).size >= 23, String(figs.length));
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const look = (edit) => KINDS.forEach((k) => { const a = live(H.mount(edit)), ranges = new Set(); a.kind(k); for (let i = 0; i < 40; i++) { const p = readPicture(a.w); ranges.add(picture(a.w).match(/data-v="([^"]+)" class="tick"/)[1] + '/' + p.max + '/' + p.step); H.checkRule91Svg(picture(a.w), 'widget ' + k + ' ' + p.max + '/' + p.step); a.click('new'); } if (!edit) assert.equal(ranges.size, m.TOOLS[k].options.length, k + ' every tool measured'); });
  look();
  assert.throws(() => look((src) => src.replace('{ min: 0, max: 20, step: 1, label: 5 }', '{ min: 0, max: 20, step: 1, label: 2 }')), /runs together/, 'negative: too many numbers on a ruler');
  assert.throws(() => look((src) => src.replace("opts.size || 23", 'opts.size || 18')), /font-size/, 'negative: small type');
});

test('reading order: nothing before a question gives its answer; hints do not print it; wording limits; option balance', () => {
  const Ls = H.readLesson(), states = [];
  KINDS.forEach((k) => { const a = live(H.mount()); a.kind(k); for (let i = 0; i < 25; i++) { a.click('show'); states.push({ vi: a.w.says('vi'), en: a.w.says('en') }); a.click('new'); } });
  const words = (x) => JSON.stringify(x, (k, v) => (typeof v === 'string' && v.startsWith('<svg') ? H.svgWords(v, 'vi') : v));   // of a picture only its labels
  // readings of the game are drawn at random: these bare numbers may turn up there, never in the fixed text
  const RANDOM = ['260 g', '12 cm', '350', '380'];
  const NEW = { 'c-ruler': ['GHĐ 20 cm, ĐCNN 0,5', '2 cm : 4'], 'c-dial': ['260 g', '200 + 60'], 'c-thermo': ['vượt quá GHĐ'], 'p-units': ['đồng xu', 'cục tẩy dài', 'sân trường'], 'p-dcnn': ['10 °C : 5', 'ĐCNN 2 °C', '= 2 °C'], 'p-error': ['11,5', 'trừ 0,5', '12 cm'], 'p-eye': ['nhìn từ bên phải', 'bên phải đầu bút', 'đọc thiếu'],
    'p-zero': ['350', '380', '30 g'], 'p-steps': ['chỉnh kim về 0 →'], 'p-hand': ['thìa', '22 °C', 'cùng nhiệt độ'], 'p-short-ruler': ['2,6', '26 lần', 'phòng học'], 'a-egg': ['trứng', '60 g', '1 kg'], 'a-fever': ['37,8', 'sốt'], 'a-door': ['2 m ', '2 m"', '5 m '.concat('cao')], 'a-tape': ['quanh đầu', 'vòng đầu'] };
  const early = (extra) => {
    const S = Ls.steps, qs = [...S.practice.questions, ...S.apply.questions], order = [S.hook, S.explore, extra, ...S.why.blocks.map((b) => b.question || b), S.summary, ...qs], bad = [];
    order.forEach((x, i) => { if (!x || !NEW[x.id]) return; NEW[x.id].forEach((t) => { const before = words(order.slice(0, i).filter((y) => !(RANDOM.includes(t) && y === extra))); if (new RegExp((/^\d/.test(t) ? '(?<![\\d,])' : '') + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(before)) bad.push(x.id + ' ' + t); }); });
    return bad;
  };
  same(Object.keys(NEW).sort(), Object.keys(H.questions(Ls)).sort());
  same(early(states), []);
  same(early([{ vi: 'Cửa cao khoảng 2 m, dùng mét cho gọn.' }, { vi: 'ĐCNN = 10 °C : 5 = 2 °C.' }]), ['p-dcnn 10 °C : 5', 'p-dcnn = 2 °C'].concat([]), 'negative: the old thermometer of the game is caught');
  // wrong answers never print the right one
  Object.values(H.questions(Ls)).forEach((q) => {
    const ans = { 'c-ruler': /0[,.]5 cm/, 'c-dial': /260/, 'p-dcnn': /(?<!\d)2 °C/, 'p-zero': /350/, 'p-error': /11[,.]5/, 'p-short-ruler': /2[,.]6/, 'a-door': /(?<!\d)2 m/ }[q.id]; if (!ans) return;
    (q.commonErrors || []).map((e) => e.feedback).concat(q.wrongFeedback || [], (q.options || []).filter((o) => !o.correct).map((o) => o.feedback)).forEach((f) => { assert.doesNotMatch(f.vi, ans, q.id); assert.doesNotMatch(f.en, ans, q.id); });
  });
  const places = {}; ['c-ruler', 'c-dial', 'c-thermo', 'p-dcnn', 'p-error', 'p-eye', 'p-hand', 'p-short-ruler', 'a-egg', 'a-fever', 'a-door', 'a-tape'].forEach((id) => { places[id] = 0; });
  const Q = H.checkQuestions(Ls, places); H.checkBalance(Ls);
  ['c-ruler', 'c-dial', 'c-thermo'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35));
  Ls.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text.vi) <= 45, H.wordCount(b.text.vi) + ' ' + b.text.vi); if (b.type === 'text') assert.ok(H.wordCount(b.text.vi) <= 40); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
});
