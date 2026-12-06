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
  same([...seen.ruler].sort(), ['0/10/0.2/1', '0/10/0.5/1', '0/15/0.5/1', '0/20/0.5/2', '0/20/1/2', '0/30/1/5']);
  same([...seen.scale].sort(), ['0/1000/20/200', '0/1000/50/200', '0/2000/50/500', '0/500/10/100', '0/500/20/100']);
  same([...seen.thermo].sort(), ['-10/110/2/10', '-20/50/1/10', '0/100/2/10', '35/42/0.1/1']);
  same(m.KINDS, KINDS);
  assert.equal(m.TOOLS.ruler.unit, 'cm'); assert.equal(m.TOOLS.scale.unit, 'g'); assert.equal(m.TOOLS.thermo.unit, '°C');
  KINDS.forEach((k) => { assert.ok(m.TOOLS[k].name.vi && m.TOOLS[k].name.en && m.TOOLS[k].end.vi && m.TOOLS[k].end.en, k); });
});

test('scale(): known seeds', () => {
  const r0 = m.scale('ruler', 0), s0 = m.scale('scale', 0), t1 = m.scale('thermo', 1), t11 = m.scale('thermo', 11);
  [r0.min, r0.max, r0.step, r0.value, r0.unit].forEach((x, i) => assert.equal(x, [0, 20, 1, 15, 'cm'][i]));
  [s0.min, s0.max, s0.step, s0.value, s0.unit].forEach((x, i) => assert.equal(x, [0, 1000, 20, 660, 'g'][i]));
  [t1.min, t1.max, t1.step, t1.value, t1.unit, t1.medical].forEach((x, i) => assert.equal(x, [35, 42, 0.1, 41.1, '°C', true][i]));
  [t11.min, t11.max, t11.step, t11.value].forEach((x, i) => assert.equal(x, [-20, 50, 1, -9][i]));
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
  assert.ok(neg.length > 10, 'about 1 in 5 thermometers reads below 0');
  neg.forEach((c) => { assert.ok(c.min < 0); assert.ok(c.value > c.min); });
  assert.ok(SEEDS.some((s) => m.scale('thermo', s).medical), 'medical thermometer is reachable');
});

test('readsAs: reading as text, vi comma / en point, − for negatives', () => {
  assert.equal(m.readsAs(m.scale('ruler', 0)).vi, '15 cm');
  assert.equal(m.readsAs(m.scale('scale', 0)).vi, '660 g');
  const t1 = m.readsAs(m.scale('thermo', 1)); assert.equal(t1.value, 41.1); assert.equal(t1.vi, '41,1 °C'); assert.equal(t1.en, '41.1 °C');
  const t11 = m.readsAs(m.scale('thermo', 11)); assert.equal(t11.vi, MINUS + '9 °C'); assert.equal(t11.en, MINUS + '9 °C');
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
  same(m.countFrom(m.scale('ruler', 0)), { base: 14, marks: 1 });
  same(m.countFrom(m.scale('scale', 0)), { base: 600, marks: 3 });
  same(m.countFrom(m.scale('thermo', 1)), { base: 41, marks: 1 });
  same(m.countFrom(m.scale('thermo', 11)), { base: -10, marks: 1 });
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
    vi: 'GHĐ = 50 °C. ĐCNN = 10 °C : 10 = 1 °C. Số đo = ' + MINUS + '10 + 1 × 1 = ' + MINUS + '9 °C.',
    en: 'Max reading = 50 °C. Smallest division = 10 °C ÷ 10 = 1 °C. Reading = ' + MINUS + '10 + 1 × 1 = ' + MINUS + '9 °C.' });
  const r0 = m.solution(m.scale('ruler', 0));
  assert.equal(r0.vi, 'GHĐ = 20 cm. ĐCNN = 2 cm : 2 = 1 cm. Số đo = 14 + 1 × 1 = 15 cm.');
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
  const a = m.scale('thermo', 11);  // -20..50
  assert.equal(m.checkReading(a, { max: MINUS + '20', step: '1', value: MINUS + '9' }).max.why, 'min');
  assert.equal(m.checkReading(a, { max: '70', step: '1', value: MINUS + '9' }).max.why, 'span');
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
  const t = m.scale('thermo', 11);   // -9 in -20..50
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: '9' }).value.why, 'sign');
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: '-9' }).ok, true, 'ASCII hyphen is accepted as minus');
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: MINUS + '9' }).ok, true);
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: MINUS + '8' }).value.why, 'near');
  assert.equal(m.checkReading(t, { max: '50', step: '1', value: MINUS + '10' }).value.why, 'near', '-10 is the written number and one mark away');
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

test('figGHD: ruler 0-10 cm, a mark every mm (101 marks, 3,2 px apart), written 0..10, the largest (10) circled = GHĐ 10 cm', () => {
  const tk = tickLines(F.ghd);
  straightScale(tk, { name: 'figGHD', from: 0, to: 10, step: 0.1, x0: 26, origin: 0, px: 32, label: 1 });
  assert.equal(tk.length, 101); close(tk[1].x1 - tk[0].x1, 3.2, 0.011);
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
  assert.ok(hasVi(F.dcnn, '10 khoảng') && hasVi(F.dcnn, 'ĐCNN = 1 cm : 10 = 0,1 cm = 1 mm'));
  assert.ok(textsEn(F.dcnn).some((t) => t.s === 'division = 1 cm ÷ 10 = 0.1 cm = 1 mm'));
});

test('c-ruler figure: ruler 0-20 cm, a mark every 0,5 cm (41 marks), numbers every 2 cm; the answer GHĐ 20 cm, ĐCNN 0,5 cm', () => {
  const tk = tickLines(F.checkRuler);
  straightScale(tk, { name: 'c-ruler', from: 0, to: 20, step: 0.5, x0: 26, origin: 0, px: 16.5, label: 2 });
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
  const pieces = R.filter((r) => r.h === 16 && r.w === 48 && r.y === 132);
  assert.equal(pieces.length, 4); pieces.forEach((r, i) => close(r.x, desk.x + 48 * i, 1e-9, 'end to end'));
  close(pieces[0].w / pxPerCm, 30); assert.equal(pieces.length, 120 / 30);
  close(pieces.reduce((s, r) => s + r.w, 0), desk.w);
  close(tape.w / pxPerCm, 150); assert.ok(tape.w >= desk.w, 'one measurement is enough'); assert.ok(pieces[0].w < desk.w);
  const mark = lines(F.choose).find((l) => l.dash === '4 3'); close(mark.x1, desk.x + desk.w, 1e-9, 'the dashed line marks the end of the desk on the tape');
  assert.ok(hasVi(F.choose, 'Bàn học dài khoảng 120 cm') && hasVi(F.choose, 'Thước GHĐ 30 cm: đặt 4 lần') && hasVi(F.choose, 'Thước dây GHĐ 150 cm: đo 1 lần'));
});

test('figZero: pencil 7 cm = 210 px; from the ruler edge its tip reads 6,5 (zero is 0,5 cm in); from the 0 mark it reads 7', () => {
  const tk = tickLines(F.zero), ys = [...new Set(tk.map((t) => t.y1))].sort((a, b) => a - b);
  assert.equal(ys.length, 2, 'two rulers');
  const rulers = ys.map((y) => tk.filter((t) => t.y1 === y));
  rulers.forEach((r, i) => { straightScale(r, { name: 'figZero ruler ' + i, from: 0, to: 10, step: 0.5, x0: 50, origin: 0, px: 30, label: 1 }); assert.equal(r.length, 21); });
  const bodies = rects(F.zero).filter((r) => r.fill === '#facc15'), tips = tags(F.zero, 'path').filter((t) => attr(t, 'fill') === '#fde7c4').map((t) => +attr(t, 'd').match(/L([\d.]+),/)[1]);
  assert.equal(bodies.length, 2); assert.equal(tips.length, 2);
  const edges = rects(F.zero).filter((r) => r.fill === '#fde68a').map((r) => r.x);
  [[0, 6.5], [1, 7]].forEach(([i, want]) => {
    const r = rulers[i], len = (tips[i] - bodies[i].x) / 30;
    close(len, 7, 1e-9, 'the pencil is 7 cm long both times');
    close(frac(tips[i], r[0].x1, r[r.length - 1].x1) * 10, want, 1e-9, 'reading at the tip, panel ' + i);
    close(edges[i], 35, 1e-9);
  });
  close(bodies[0].x, edges[0], 1e-9, 'top: the pencil starts at the edge'); close(bodies[1].x, rulers[1][0].x1, 1e-9, 'bottom: the pencil starts on mark 0');
  close((rulers[0][0].x1 - edges[0]) / 30, 0.5, 1e-9, 'mark 0 is 0,5 cm from the edge');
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
  // slanted view over-reads by 0,3 cm, and p-eye says "6,8 thay vì 6,5"
  close(6.8 - 6.5, 0.3, 1e-9); assert.match(practiceOf('p-eye').options.find((o) => o.correct).feedback.vi, /6,8 cm thay vì 6,5 cm/);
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
  assert.ok(hasVi(F.read, 'Ghi: 6,4 cm') && hasVi(F.read, 'Đầu vật gần vạch 6,4 hơn vạch 6,3'));
  assert.ok(textsEn(F.read).some((t) => t.s === 'Write: 6.4 cm') && textsEn(F.read).some((t) => t.s === 'The end is closer to 6.4 than to 6.3'));
});

/* a dial: ticks at -135 + 270 v / max degrees around (cx, cy); numbers written inside the ticks; the needle at its own value */
function dialCheck(svg, o) {
  const circ = circles(svg).filter((c) => c.stroke === '#475569' && c.r >= 60).find((c) => Math.abs(c.cx - o.cx) < 0.5 && Math.abs(c.cy - o.cy) < 0.5);
  assert.ok(circ, o.name + ' dial face');
  const all = tickLines(svg), tk = all.filter((t) => dist(o.cx, o.cy, t.x1, t.y1) > circ.r - 8 - 0.1 && dist(o.cx, o.cy, t.x1, t.y1) < circ.r + 0.1 && Math.abs(dist(o.cx, o.cy, t.x1, t.y1) - o.r) < 0.1);
  assert.equal(tk.length, Math.round(o.max / o.step) + 1, o.name + ' tick count');
  tk.forEach((t, i) => {
    close(t.val, i * o.step, 1e-9, o.name + ' data-v #' + i);
    close(dist(o.cx, o.cy, t.x1, t.y1), o.r, 0.02, 'outer end on the rim');
    close(angleOf(o.cx, o.cy, t.x1, t.y1), -135 + 270 * t.val / o.max, 0.05, o.name + ' angle of ' + t.val);
    assert.ok(dist(o.cx, o.cy, t.x2, t.y2) < o.r - 5, 'mark points inward');
  });
  for (let i = 1; i < tk.length; i++) close(angleOf(o.cx, o.cy, tk[i].x1, tk[i].y1) - angleOf(o.cx, o.cy, tk[i - 1].x1, tk[i - 1].y1), 270 * o.step / o.max, 0.1, o.name + ' even angle step');
  const written = textsVi(svg).filter((t) => t.cls == null && /^\d+$/.test(t.s) && Math.abs(dist(o.cx, o.cy, t.x, t.y - 6) - (o.r - o.lr)) < 1);
  const nums = written.map((t) => +t.s);
  same(nums, o.labels, o.name + ' written numbers');
  written.forEach((t) => close(angleOf(o.cx, o.cy, t.x, t.y - 6), -135 + 270 * +t.s / o.max, 0.6, o.name + ' number ' + t.s + ' sits on its mark'));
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

test('figDial: dial 0-500 g, 51 marks every 10 g, numbers every 100 g, the needle at 0; GHĐ 500 g, ĐCNN 100 g : 10 = 10 g', () => {
  const o = { name: 'figDial', cx: 120, cy: 128, r: 100, max: 500, step: 10, labels: [0, 100, 200, 300, 400, 500], lr: 34 };
  const d = dialCheck(F.dial, o);
  const ghd = Math.max.apply(null, d.nums); assert.equal(ghd, 500);
  const perGap = d.tk.filter((t) => t.val >= 0 && t.val <= 100).length - 1; assert.equal(perGap, 10);
  assert.equal((d.nums[1] - d.nums[0]) / perGap, 10);
  const nd = needleAt(F.dial, o); assert.equal(nd.value, 0); close(nd.angle, -135, 0.05);
  assert.ok(hasVi(F.dial, 'GHĐ = 500 g') && hasVi(F.dial, 'ĐCNN = 10 g') && hasVi(F.dial, '100 g : 10 khoảng'));
  assert.ok(textsEn(F.dial).some((t) => t.s === '100 g ÷ 10 gaps'));
  assert.ok(F.dial.indexOf('class="needle"') >= 0);
});

test('figZeroScale: two dials with an empty pan, left needle at 30 g (not zeroed), right needle at 0 after the knob', () => {
  const left = { name: 'left dial', cx: 100, cy: 118, r: 72, max: 500, step: 10, labels: [0, 100, 200, 300, 400, 500], lr: 30 };
  const right = Object.assign({}, left, { name: 'right dial', cx: 300 });
  [left, right].forEach((o) => dialCheck(F.zeroScale, o));
  const a = needleAt(F.zeroScale, left), b = needleAt(F.zeroScale, right);
  assert.equal(a.value, 30); close(a.angle, -135 + 270 * 30 / 500, 0.05); close(a.angle, -118.8, 0.05);
  assert.equal(b.value, 0); close(b.angle, -135, 0.05);
  assert.equal(tickLines(F.zeroScale).length, 102);
  assert.equal(needleLine(F.zeroScale).length, 2);
  assert.ok(hasVi(F.zeroScale, 'đĩa trống, kim ở 30 g') && hasVi(F.zeroScale, 'vặn ốc: kim về 0'));
  // wrong needle is red, right one green
  const cols = lines(F.zeroScale).filter((l) => l.cls === 'needle').map((l) => [l.v, l.stroke]);
  same(cols.sort(), [['0', '#15803d'], ['30', '#dc2626']]);
});

test('figReadScale: needle at 340 g = 300 g + 4 marks of 10 g', () => {
  const o = { name: 'figReadScale', cx: 130, cy: 152, r: 96, max: 500, step: 10, labels: [0, 100, 200, 300, 400, 500], lr: 34 };
  const d = dialCheck(F.readScale, o), nd = needleAt(F.readScale, o);
  assert.equal(nd.value, 340); close(nd.angle, -135 + 270 * 340 / 500, 0.05); close(nd.angle, 48.6, 0.05);
  const base = Math.max.apply(null, d.nums.filter((n) => n <= nd.value)), marks = d.tk.filter((t) => t.val > base && t.val <= nd.value).length;
  assert.equal(base, 300); assert.equal(marks, 4); assert.equal(base + marks * 10, nd.value);
  const tick340 = d.tk.find((t) => t.val === 340); close(angleOf(o.cx, o.cy, tick340.x1, tick340.y1), nd.angle, 0.05, 'needle tip is on the 340 mark');
  assert.ok(hasVi(F.readScale, '300 g + 4 × 10 g') && hasVi(F.readScale, '= 340 g') && hasVi(F.readScale, 'nhìn vuông góc'));
  assert.equal(circles(F.readScale).filter((c) => c.fill === '#ef4444' || c.fill === '#f87171').length, 3, 'three apples');
});

test('c-dial figure: needle at 260 g = 200 g + 6 marks of 10 g; the four options are 260 / 206 / 320 / 300 for the stated reasons', () => {
  const o = { name: 'c-dial', cx: 200, cy: 116, r: 92, max: 500, step: 10, labels: [0, 100, 200, 300, 400, 500], lr: 34 };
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
  nums.forEach((t) => close(t.y - 6, 220 - 1.6 * +t.s, 0.011, 'number ' + t.s + ' level with its mark'));
  const liquid = rects(F.celsius).find((r) => r.fill === '#dc2626' && r.w === 8), top = liquid.y;
  close((220 - top) / 1.6, 30, 1e-9, 'liquid top is the 30 mark'); assert.ok(tk.some((t) => t.val === 30 && Math.abs(t.y1 - top) < 0.011));
  const tube = rects(F.celsius).find((r) => r.fill === '#f1f5f9');
  assert.ok(liquid.y + liquid.h === tube.y + tube.h && liquid.y > tube.y, 'liquid fills from the bulb up, below the top of the tube');
  const arrows = lines(F.celsius).filter((l) => l.stroke === '#dc2626' || l.stroke === '#2563eb').filter((l) => l.x1 === 160);
  assert.deepEqual(arrows.map((l) => [l.y1, l.stroke]).sort(), [[220, '#2563eb'], [60, '#dc2626']].sort());
  assert.ok(hasVi(F.celsius, 'nước đá đang tan') && hasVi(F.celsius, 'hơi nước đang sôi') && hasVi(F.celsius, '0 °C') && hasVi(F.celsius, '100 °C'));
  assert.ok(hasVi(F.celsius, 'chia 100 phần') && hasVi(F.celsius, 'mỗi phần 1 °C'));
  assert.equal((100 - 0) / 100, 1, '100 parts of 1 °C');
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

test('figTypes: medical 35-42 °C (71 marks, 0,1 °C, liquid 37) and alcohol -20-50 °C (71 marks, 1 °C, liquid 25)', () => {
  const all = tickLines(F.types), ys = [...new Set(all.map((t) => t.y1))].sort((a, b) => a - b);
  assert.equal(ys.length, 2); assert.equal(all.length, 142);
  const [med, alc] = ys.map((y) => all.filter((t) => t.y1 === y));
  assert.equal(med.length, 71); assert.equal(alc.length, 71);
  straightScale(med, { name: 'medical', from: 35, to: 42, step: 0.1, x0: 70, origin: 35, px: 42, label: 1 });
  straightScale(alc, { name: 'alcohol', from: -20, to: 50, step: 1, x0: 70, origin: -20, px: 4.2, label: 10 });
  const medNums = writtenNumbers(F.types, med, med[0].y1 + 38), alcNums = writtenNumbers(F.types, alc, alc[0].y1 + 38);
  same(medNums, [35, 36, 37, 38, 39, 40, 41, 42]); same(alcNums, [-20, -10, 0, 10, 20, 30, 40, 50]);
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
  assert.ok(textsVi(F.types).some((t) => t.s === MINUS + '20'), 'the alcohol thermometer writes −20');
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
  assert.deepEqual(textsVi(F.hook).filter((t) => /^nước/.test(t.s)).sort((a, b) => a.x - b.x).map((t) => [t.s, t.x]), [['nước lạnh', 70], ['nước nguội', 200], ['nước ấm', 330]]);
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
  const left = textsVi(F.hands).find((t) => t.s === 'ngón trái: thấy ấm'), right = textsVi(F.hands).find((t) => t.s === 'ngón phải: thấy lạnh');
  assert.ok(left && right && left.x < right.x && left.fill !== right.fill);
  assert.ok(hasVi(F.hands, 'cùng một bát nước nguội'));
});

test('figMap: the summary ruler shows GHĐ (the circled largest number) and ĐCNN (one highlighted gap); the pencil starts on 0 and the eye is over its tip', () => {
  const tk = tickLines(F.map);
  const ruler = tk.filter((t) => t.y1 === 306), small = tk.filter((t) => t.y1 === 512);
  assert.equal(ruler.length, 11); assert.equal(small.length, 17);
  straightScale(ruler, { name: 'map ruler', from: 0, to: 5, step: 0.5, x0: 40, origin: 0, px: 66, label: 1 });
  straightScale(small, { name: 'map small ruler', from: 0, to: 8, step: 0.5, x0: 30, origin: 0, px: 18, label: 2 });
  const nums = writtenNumbers(F.map, ruler, 346); same(nums, [0, 1, 2, 3, 4, 5]);
  const ring = circles(F.map).find((c) => c.fill === 'none' && c.stroke === '#dc2626'); close(ring.cx, xOfValue(ruler, Math.max.apply(null, nums)), 0.011, 'ring on the largest number');
  const hi = rects(F.map).find((r) => r.fill === '#60a5fa' && r.h === 8);
  const gap = ruler[1].x1 - ruler[0].x1; close(hi.w, gap, 0.011, 'the highlight is exactly one gap');
  assert.ok(ruler.some((t) => Math.abs(t.x1 - hi.x) < 0.011) && ruler.some((t) => Math.abs(t.x1 - (hi.x + hi.w)) < 0.011), 'between two neighbouring marks');
  const body = rects(F.map).find((r) => r.fill === '#facc15'), tip = pathTip(F.map, '#fde7c4'), eyeBall = circles(F.map).find((c) => c.r === 6 && c.fill === '#15803d');
  close(body.x, small[0].x1, 0.011, 'pencil starts at mark 0'); close(tip.x, eyeBall.cx, 0.011, 'eye straight above the tip');
  assert.ok(small.some((t) => Math.abs(t.x1 - tip.x) < 0.011 && t.val === 5), 'the tip is on a mark (5 cm)');
  ['GHĐ: số lớn nhất', 'ĐCNN: một khoảng', 'Chiều dài', 'Khối lượng', 'Nhiệt độ', 'CÁC PHÉP ĐO'].forEach((s) => assert.ok(hasVi(F.map, s), s));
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
});

test('p-error: bút từ mép (0,5 cm trước vạch 0), đầu kia ở vạch 12 cm, nên dài 12 + 0,5 = 12,5 cm', () => {
  const q = practiceOf('p-error');
  assert.match(q.prompt.vi, /vạch 12 cm/); assert.match(q.prompt.vi, /0,5 cm/);
  const trueLength = 12 + 0.5; assert.equal(trueLength, 12.5);
  const right = q.options.find((o) => o.correct); assert.match(right.feedback.vi, new RegExp('dài ' + numText(trueLength, 'vi') + ' cm'));
  assert.match(right.feedback.en, new RegExp('12\\.5 cm')); assert.ok(!/12,5/.test(right.feedback.en));
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(right.text.vi, 'Đầu bút không ngang vạch 0');
});

test('p-short-ruler: 8 m = 800 cm and 800 : 30 = 26,67 so about 27 placements', () => {
  const q = practiceOf('p-short-ruler'), cm = 8 * 100, placements = cm / 30;
  close(placements, 26.667, 0.001); assert.equal(Math.round(placements), 27); assert.equal(Math.ceil(placements), 27);
  const right = q.options.find((o) => o.correct); assert.match(right.feedback.vi, /8 m = 800 cm/); assert.match(right.feedback.vi, /27 lần/);
  assert.match(right.feedback.en, /27 moves/);
  assert.match(q.prompt.vi, /30 cm/); assert.match(q.prompt.vi, /8 m/);
});

test('a-fever: 37,8 − 37 = 0,8 °C, less than 1 °C, so ĐCNN 0,1 °C is needed; the medical thermometer is 35-42 °C', () => {
  const q = applyOf('a-fever'); close(37.8 - 37, 0.8, 1e-9); assert.ok(37.8 - 37 < 1);
  const right = q.options.find((o) => o.correct); assert.match(right.text.vi, /y tế/); assert.match(right.feedback.vi, /chưa tới 1 °C/);
  assert.match(right.feedback.vi, /37,8 °C/); assert.match(right.feedback.en, /37\.8 °C/);
  assert.match(q.prompt.vi, /GHĐ 42 °C, ĐCNN 0,1 °C/); assert.match(q.prompt.vi, /GHĐ 50 °C, ĐCNN 1 °C/);
  assert.ok(37.8 <= 42, 'a fever is inside the GHĐ of the medical thermometer');
});

test('c-thermo: nước sôi khoảng 100 °C > GHĐ 42 °C của nhiệt kế y tế, nên không đo được', () => {
  const q = checkOf('c-thermo'), right = q.options.filter((o) => o.correct);
  assert.equal(right.length, 1); assert.ok(100 > 42); assert.match(right[0].text.vi, /100 °C vượt quá GHĐ/);
  assert.match(q.prompt.vi, /GHĐ 42 °C/);
  q.options.filter((o) => !o.correct).forEach((o) => assert.match(o.text.vi, /^Được/));
});

test('a-egg: an egg (about 60 g) is weighed with the scale whose ĐCNN is small compared with it; the others have ĐCNN 500 g and 10 000 g', () => {
  const q = applyOf('a-egg'), egg = 60;
  const info = q.options.map((o) => {
    const r = o.text.vi.match(/GHĐ ([\d,]+) (kg|tấn), ĐCNN ([\d,]+) (g|kg)/), toG = (v, u) => v * (u === 'tấn' ? 1e6 : u === 'kg' ? 1000 : 1);
    return { correct: !!o.correct, ghd: toG(toNum(r[1]), r[2]), dcnn: toG(toNum(r[3]), r[4]) };
  });
  same(info.map((i) => i.dcnn), [5, 500, 10000]); same(info.map((i) => i.ghd), [1000, 120000, 30000000]);
  info.forEach((i) => assert.ok(i.ghd > egg, 'every GHĐ is above an egg'));
  assert.equal(info.filter((i) => i.dcnn < egg / 5).length, 1, 'only one scale can show a 60 g egg with detail'); assert.ok(info[0].correct);
  info.slice(1).forEach((i) => assert.ok(i.dcnn > egg, 'the other ĐCNN is bigger than the egg'));
  assert.match(q.options[1].feedback.vi, /0,5 kg = 500 g/);
});

test('c-ruler / p-units / a-door / a-tape / p-hand / p-eye: the single right answer and the classify buckets are physically sensible', () => {
  const q = practiceOf('p-units');
  const buckets = q.buckets.map((b) => b.id); same(buckets, ['mm', 'cm', 'm', 'km']);
  q.items.forEach((it) => assert.ok(buckets.includes(it.bucket), it.text.vi));
  same(q.items.map((it) => [it.text.vi, it.bucket]), [['Độ dày một đồng xu', 'mm'], ['Chiều dài cục tẩy', 'cm'], ['Chiều cao cửa ra vào', 'm'], ['Chiều dài sân trường', 'm'], ['Quãng đường đi ô tô về quê', 'km']]);
  assert.equal(new Set(q.items.map((i) => i.text.vi)).size, q.items.length);
  assert.equal(applyOf('a-door').options.find((o) => o.correct).text.vi, 'Khoảng 2 m');
  assert.equal(applyOf('a-tape').options.find((o) => o.correct).text.vi, 'Thước dây');
  assert.match(practiceOf('p-hand').options.find((o) => o.correct).text.vi, /vừa ở trong nước lạnh/);
  assert.equal(practiceOf('p-eye').options.find((o) => o.correct).text.vi, 'Số đọc lệch khỏi vạch đúng');
  // door: 2 m = 200 cm, the wrong estimates are 10 times too small / too large
  same(applyOf('a-door').options.map((o) => o.text.vi), ['Khoảng 2 m', 'Khoảng 20 cm', 'Khoảng 20 m']);
  assert.equal(0.2 / 2, 0.1); assert.equal(20 / 2, 10);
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
  assert.ok(F.types.includes(MINUS + '20'));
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
const goSeed = (host, n) => { for (let i = 0; i < n; i++) press(host, 'new'); };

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
    const face = findAll(svg, (e) => e.tagName === 'circle' && A(e, 'r') > 100)[0], cx = A(face, 'cx'), cy = A(face, 'cy'), r = A(face, 'r') - 6;
    tk.forEach((t) => { close(dist(cx, cy, t.x1, t.y1), r, 0.02, at + ' rim'); close(angleOf(cx, cy, t.x1, t.y1), -135 + 270 * (t.v - sc.min) / (sc.max - sc.min), 0.05, at + ' dial angle of ' + t.v); });
    for (let i = 1; i < tk.length; i++) close(angleOf(cx, cy, tk[i].x1, tk[i].y1) - angleOf(cx, cy, tk[i - 1].x1, tk[i - 1].y1), 270 * sc.step / (sc.max - sc.min), 0.1, at + ' even dial step');
    nums.forEach((t) => close(angleOf(cx, cy, t.x, t.y - 6), -135 + 270 * (pure(t.s) - sc.min) / (sc.max - sc.min), 0.8, at + ' number ' + t.s + ' sits on its mark'));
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
    for (let s = 1; s <= 40; s++) { press(host, 'new'); checkDrawing(host, m.scale(k, s)); }
  });
});

test('widget: the tools keep their own seed when you switch (back to the ruler after the others: seed 41)', () => {
  const { host } = mount();
  goSeed(host, 2); pick(host, 'scale'); goSeed(host, 3); pick(host, 'ruler');
  checkDrawing(host, m.scale('ruler', 2)); pick(host, 'scale'); checkDrawing(host, m.scale('scale', 3));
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
  const sc = m.scale('ruler', 0);   // 0-20, step 1, 15
  fill(host, { max: '20', step: '2', value: '14' }); role(host, 'value').key('a'); same(done, []); assert.equal(role(host, 'max').className, '');
  role(host, 'value').key('Enter');
  same(done, []); assert.equal(role(host, 'max').className, 'ok'); assert.equal(role(host, 'step').className, 'bad'); assert.equal(role(host, 'value').className, 'bad');
  const L = msgLines(host); assert.equal(L.length, 3);
  assert.match(L[0], /GHĐ đúng\./); assert.match(L[1], /khoảng giữa hai số ghi/); assert.match(L[2], /lệch đúng một vạch/);
  assert.match(L[1], /\|\| .*gap between two numbers/); assert.match(L[2], /\|\| .*one mark off/);
  fill(host, { step: '1', value: '15' }); role(host, 'step').key('Enter'); same(done, ['ruler']);
  assert.equal(sc.value, 15);
});

test('widget messages: every mistake gets the matching sentence (both languages), for max / step / value', () => {
  const { host } = mount();
  const say = (vals) => { fill(host, vals); press(host, 'check'); return msgLines(host); };
  // ruler 0-20 cm, step 1 (label 2): 15 cm
  let L = say({ max: '', step: '', value: '' }); assert.equal(L.length, 3);
  assert.match(L[0], /chưa nhập GHĐ.*not typed the max reading/); assert.match(L[1], /chưa nhập ĐCNN.*not typed the smallest division/); assert.match(L[2], /chưa nhập số đo.*not typed the reading/);
  L = say({ max: '0', step: '20', value: '16' });
  assert.match(L[0], /số nhỏ nhất.*smallest number/); assert.match(L[1], /số khoảng\.|khoảng giữa|Lấy hiệu|ĐCNN chưa đúng/); assert.match(L[2], /lệch đúng một vạch/);
  L = say({ max: '12345', step: '999', value: '3' });
  assert.match(L[0], /GHĐ chưa đúng\. Con tìm số lớn nhất.*Max reading: not yet/); assert.match(L[1], /Lấy hiệu hai số ghi liền nhau.*Take the difference/); assert.match(L[2], /Bắt đầu từ số ghi ngay trước.*Start from the number just before/);
  L = say({ max: '20', step: '1', value: '14' });   // 15 cm: 14 is also the written number below it, one mark off: "near"
  assert.match(L[2], /lệch đúng một vạch/);
  // scale 1000 g step 20 label 200: 660 g
  pick(host, 'scale');
  L = say({ max: '1000', step: '10', value: '600' });
  assert.match(L[1], /số khoảng\. ĐCNN là độ lớn của một khoảng.*number of gaps/); assert.match(L[2], /mới đọc số ghi gần nhất.*stopped at the nearest number/);
  L = say({ max: '1000', step: '200', value: '660' }); assert.match(L[1], /giữa hai số ghi\. Con chia.*Divide it by the number of small gaps/); assert.equal(role(host, 'value').className, 'ok');
  // thermometer -20..50, step 1, seed 11 -> -9: the forgot-the-minus message
  pick(host, 'thermo'); goSeed(host, 11); checkDrawing(host, m.scale('thermo', 11));
  L = say({ max: '50', step: '1', value: '9' });
  assert.match(L[2], /dưới vạch 0.*số âm, có dấu −/); assert.match(L[2], /below 0.*negative and needs a minus sign/); assert.equal(role(host, 'value').className, 'bad');
  L = say({ max: '70', step: '1', value: MINUS + '9' }); assert.match(L[0], /lấy số lớn trừ số nhỏ.*largest minus the smallest/); assert.equal(role(host, 'value').className, 'ok');
  L = say({ max: MINUS + '20', step: '1', value: MINUS + '9' }); assert.match(L[0], /số nhỏ nhất.*smallest number/);
  const { host: h2, done } = mount();
  pick(h2, 'thermo'); goSeed(h2, 11); fill(h2, { max: '50', step: '1', value: MINUS + '9' }); press(h2, 'check'); same(done, ['thermo']);
  assert.match(msgLines(h2)[0], new RegExp('Số đo là ' + MINUS + '9 °C')); assert.match(msgLines(h2)[0], new RegExp('The reading is ' + MINUS + '9 °C'));
});

test('widget: every message line is "vi || en", with a decimal comma in vi and a point in en, for the medical thermometer too', () => {
  const { host } = mount();
  pick(host, 'thermo');   // seed 0 thermo; walk seeds until the medical one (35-42, 0,1)
  let found = null;
  for (let s = 0; s < 60 && !found; s++) { const sc = m.scale('thermo', s); if (sc.medical) found = s; else press(host, 'new'); }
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

test('widget: "Xem cách đọc" gives the worked answer in both languages and the eye-position tip, and ticks nothing', () => {
  const { host, done } = mount();
  KINDS.forEach((k) => {
    pick(host, k); press(host, 'show');
    const L = msgLines(host), sol = m.solution(m.scale(k, 0)); assert.equal(L.length, 2);
    assert.equal(L[0], sol.vi + ' || ' + sol.en); assert.match(L[1], /vuông góc.*square/);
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
