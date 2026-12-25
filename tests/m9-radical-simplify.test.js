'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const ID = 'm9-radical-simplify', W = ID + '/step-simplifier';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, LANGS = ['vi', 'en'];
const env = load({ lessons: [ID] }), m = env.KL.widgets[W].model;
const items = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const KINDS = ['out', 'in', 'rat', 'mult'];
const OK = { out: [2, 2, 1, 1, 0, 0], in: [1, 0, 0, 2, 2, 1], rat: [1, 1, 0, 0, 2, 2], mult: [2, 0, 0, 1, 1, 2] };
const TASK = { out: 'out-step', in: 'out-second', rat: 'rat-simple', mult: 'rat-conj' };

function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
/** Value of a printed expression such as "−2√7", "2√5/5", "(√11 + 3)/10", "√(5x²)"; · : ² √ are read as in the book. */
function val(s, x) {
  let t = s.replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').replace(/·/g, '*').replace(/ : /g, '/').replace(/x/g, '(X)').replace(/²/g, '**2').replace(/ (cm|m|dm)$/, '');
  t = t.replace(/√(\d+(?:\.\d+)?)/g, 'Math.sqrt($1)').replace(/√\(/g, 'Math.sqrt(').replace(/([\d)])(?=Math|\()/g, '$1*').replace(/(\*\*2)(?=Math|\()/g, '$1*');
  assert.match(t, /^[\d.\s*/+()X-]*(?:Math\.sqrt[\d.\s*/+()X-]*)*$/, t);
  return Function('X', 'return ' + t)(x);
}
function rects(svg, cls) { return Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '" ([^>]*)/>', 'g')), (x) => ['x', 'y', 'width', 'height'].map((k) => H.num(x[1], k))); }
function opts(id, l) { return Q[id].options.map((o) => o.text[l || 'vi']); }
const area = (r) => r[2] * r[3];

/* ===== Kept from the first version ===== */
test('model: pure functions', () => {
  assert.deepEqual([12, 72, 75, 7, -4].map(m.largestSquareFactor), [2, 6, 5, 1, null]);
  const o12 = m.outside(12); assert.deepEqual([o12.out, o12.inside], [2, 3]); near(o12.value, 2 * Math.sqrt(3), 1e-9);
  const r1 = m.rationalize(1, 2, 0); assert.equal(r1.denom, 2); near(r1.valueBefore, r1.valueAfter, 1e-9);
  const r3 = m.rationalize(1, 3, -1); assert.equal(r3.denom, 2); near(r3.valueBefore, r3.valueAfter, 1e-9);
  assert.equal(m.check({ type: 'outside', n: 48 }).ok, true); assert.equal(m.check({ type: 'rat', num: 2, a: 5, b: 1 }).ok, true);
});
test('version, schema, hook figure differs from the chain, connect has a figure', () => {
  assert.equal(lesson.version, 2);
  const all = load({ lessons: true }).KL;
  assert.equal(JSON.stringify(all.validate.lesson(all.lessons[ID])), '[]');
  items.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg));
  assert.equal(Q['m9rs-p5'].kind, 'connect'); assert.ok(Q['m9rs-p5'].figure.svg);
});

/* ===== Answers, worked out again ===== */
test('hook: same total area, the row of three is longer', () => {
  LANGS.forEach((l) => assert.deepEqual(H.numbersIn(S.hook.scenario[l]).filter((n) => n !== 1), [3, 2, 2, 3, 6]));
  assert.equal(3 * 2, 2 * 3); assert.ok(val('3√2') > val('2√3')); near(val('3√2'), val('√18'), 1e-9); near(val('2√3'), val('√12'), 1e-9); assert.equal(S.hook.answer, 0);
});
test('answers: checks and practice', () => {
  /* c1: only the right option is in increasing order */
  assert.deepEqual(opts('m9rs-c1').map((o) => { const v = o.split(' < ').map((s) => val(s)); return v[0] < v[1] && v[1] < v[2]; }), [true, false, false, false]);
  LANGS.forEach((l) => opts('m9rs-c1', l).forEach((o) => assert.deepEqual(o.split(' < ').sort(), ['−2√7', '−3√3', '−5'])));
  /* c2: one kind of root is left only in the right option */
  const kinds = (o) => new Set(o.split(' + ').map((s) => m.outside(Number(s.slice(1))).inside)).size;
  assert.deepEqual(opts('m9rs-c2').map(kinds), [1, 2, 2, 2]); near(val('√8 + √50'), val('7√2'), 1e-9);
  /* p1: every step but the last keeps the value */
  const steps = Q['m9rs-p1'].prompt.vi.match(/2\/.*√7 \+ 3(?=\.)/)[0].split(' = ').map((s) => val(s));
  assert.equal(steps.length, 4); near(steps[0], steps[1], 1e-9); near(steps[1], steps[2], 1e-9); near(steps[3], -steps[2], 1e-9); near(steps[0], val('−√7 − 3'), 1e-9);
  /* p2: b as small as possible */
  const o = m.outside(180); assert.deepEqual([o.out, o.inside], [6, Q['m9rs-p2'].answer]); assert.deepEqual(Q['m9rs-p2'].commonErrors.map((e) => e.value), [180 / 4, 180 / 9, o.out]);
  /* p3: for negative x only the right option equals x√5 */
  [-1, -2, -0.3].forEach((x) => assert.deepEqual(opts('m9rs-p3').map((t) => Math.abs(val(t, x) - x * Math.sqrt(5)) < 1e-9), [true, false, false, false]));
  /* p4 */
  near(val('√245 − √45'), Q['m9rs-p4'].answer * Math.sqrt(5), 1e-9); assert.match(Q['m9rs-p4'].prompt.vi, /√245 − √45 = k√5/); assert.deepEqual(Q['m9rs-p4'].commonErrors.map((e) => e.value), [49 - 9, 7 + 3, 7]);
  /* p5 */
  const side = val('2/(√11 − 3)'); assert.deepEqual(opts('m9rs-p5').map((t) => Math.abs(val(t) - side) < 1e-9), [true, false, false, false]); near(side, 6.3, 0.05); near(val('√11 − 3'), 0.3, 0.05);
  LANGS.forEach((l) => assert.deepEqual(H.numbersIn(Q['m9rs-p5'].prompt[l]).slice(-3), [2, 11, 3]));
  /* p6: exactly one step changes the value */
  const p6 = Q['m9rs-p6'].prompt.vi.match(/√72.*16/)[0].split(' = ').map((s) => val(s)); near(p6[0], p6[1], 1e-9); assert.ok(Math.abs(p6[1] - p6[2]) > 4); near(p6[2], p6[3], 1e-9); near(val('8√2'), 11.3, 0.05); near(val('√72'), val('6√2'), 1e-9); near(val('√8'), val('2√2'), 1e-9);
});
test('answers: real situations', () => {
  LANGS.forEach((l) => {
    assert.deepEqual(H.numbersIn(Q['m9rs-a1'].prompt[l]), [1800, 800, 70, 2, 1.41]);
    const h = H.numbersIn(Q['m9rs-a2'].prompt[l]); assert.deepEqual(h, [20, 4, 1.5]);
    const v = (x) => Math.sqrt(h[0] * x); assert.deepEqual(opts('m9rs-a2', l).map((t) => Math.abs(v(H.numbersIn(t)[0]) / v(h[1]) - h[2]) < 1e-9), [true, false, false, false]);
    const w = 21 / Math.SQRT2; near(w, 14.85, 0.005); assert.deepEqual(H.numbersIn(Q['m9rs-a3'].prompt[l]).slice(-4), [21, 2, 2, 1.41]);
    const fits = opts('m9rs-a3', l).map((t) => H.numbersIn(t)[0]).filter((x) => x >= w); assert.equal(Math.min(...fits), H.numbersIn(opts('m9rs-a3', l)[0])[0]);
  });
  const over = val('√1800') + val('√800') - 70; assert.ok(over > 0 && over < 1); near(val('√1800'), val('30√2'), 1e-9); near(val('√800'), val('20√2'), 1e-9); near(50 * 1.41, 70.5, 1e-9); near(21 * 1.41 / 2, 14.8, 0.01);
  assert.deepEqual([Math.round(val('√1800')), Math.round(val('√800'))], [42, 28]); assert.ok(70 - val('√2600') > 18 && 70 - val('√2600') < 20); assert.ok(val('60√2') - 70 > 10); assert.ok(14 * 1.41 < 21);
});
test('learning part: rules with their conditions; the old slip a² − b² for a root is gone', () => {
  LANGS.forEach((l) => {
    const all = JSON.stringify([lesson.terms, S.why, S.summary].map((x) => JSON.parse(JSON.stringify(x), (k, v) => (v && typeof v === 'object' && v[l] !== undefined ? v[l] : v))));
    assert.match(all, /√\(A²B\) = \|A\|√B/); assert.match(all, /B ≥ 0/); assert.match(all, /A\/√B = A√B\/B, (với|for) B > 0/); assert.match(all, /AB ≥ 0 (và|and) B ≠ 0/); assert.match(all, /A ≥ 0 (và|and) A ≠ B²/); assert.match(all, /\(√A − B\)\(√A \+ B\) = A − B²/);
    assert.doesNotMatch(all, /a² − b²/);
  });
  [['√12', '2√3'], ['3√2', '√18'], ['−2√3', '−√12'], ['√48', '2√12'], ['1/√2', '√2/2'], ['√(3/5)', '√15/5'], ['1/(√3 − 1)', '(√3 + 1)/2'], ['√12 + √27', '5√3']].forEach((p) => near(val(p[0]), val(p[1]), 1e-9, p[0]));
  [-2, 2].forEach((x) => near(Math.sqrt(x * x * 5), val('2√5'), 1e-9)); assert.ok(val('√2 + √3') > val('√5') + 0.8);
  [[7, 2], [11, 3], [2, 5]].forEach(([A, B]) => near(1 / (Math.sqrt(A) - B), (Math.sqrt(A) + B) / (A - B * B), 1e-9));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Figures, measured ===== */
test('figures are drawn to scale', () => {
  const pic = (i) => items[i].svg, dots = (s) => Array.from(s.matchAll(/class="pt" cx="([\d.]+)"/g), (x) => +x[1]);
  let a = rects(S.hook.figure.svg, 'matA'), b = rects(S.hook.figure.svg, 'matB'); assert.deepEqual([a.length, b.length], [3, 2]); near(area(a[0]) / area(b[0]), 2 / 3, 0.01);
  assert.equal(rects(pic(0), 'c3').length, 4);
  let d = dots(pic(1)); near((d[2] - 150) / 48, 2 * Math.sqrt(5), 0.01); assert.deepEqual([d[0], d[1]], [150 + 96, 150 - 96]);
  a = rects(pic(2), 'matA'); b = rects(pic(2), 'matB'); near((a[2][0] + a[2][2] - a[0][0]) / 60, val('√18'), 0.01); near((b[1][0] + b[1][2] - b[0][0]) / 60, val('√12'), 0.01);
  d = dots(pic(3)); near((d[0] - 200) / 44, val('−√12'), 0.01); near((d[1] - 200) / 44, val('√12'), 0.01);
  near(area(rects(pic(4), 'half')[0]) / area(rects(pic(4), 'whole')[0]), 0.5, 0.002);
  assert.deepEqual([rects(pic(6), 'on').length, rects(pic(6), 'off').length], [15, 10]);
  near(area(rects(pic(7), 'prod')[0]) / 4900, 2, 0.01); const ell = pic(7).match(/class="ell" d="M138,14 h([\d.]+) v70 h70 v([\d.]+) h-([\d.]+)/).slice(1).map(Number); near((ell[2] * ell[2] - 4900) / 4900, 2, 0.01); near(ell[0], ell[1], 1e-9);
  assert.deepEqual([rects(pic(8), 'b12').length, rects(pic(8), 'b27').length], [4, 9]);
  const len = Array.from(pic(9).matchAll(/ h([\d.]+)"/g), (x) => +x[1]); [2, 3, 5].forEach((n, i) => near(len[i], 100 * Math.sqrt(n), 0.06));
  const strip = rects(Q['m9rs-p5'].figure.svg, 'strip')[0]; near(area(strip) / 1600, 2, 0.02);
  near(area(rects(S.apply.figure.svg, 'f18')[0]) / 5.76, 1800, 3); near(area(rects(S.apply.figure.svg, 'f8')[0]) / 5.76, 800, 3); assert.match(S.apply.figure.svg, /M116,193 H284/); near(284 - 116, 70 * 2.4, 1e-9);
  const sheet = rects(Q['m9rs-a3'].figure.svg, 'sheet')[0]; assert.equal(sheet[2] / 8, 21); near(sheet[2] / sheet[3], Math.SQRT2, 0.001);
});

/* ===== Widget ===== */
function but(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = but(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, kind, i, k) { press(w, kind + '-case', i); if (but(w, kind + '-case', i).getAttribute('data-mark') === 'lock') return; press(w, kind + '-pick', k); }
function open(kind) { const w = H.mount(); press(w, 'mode', kind); return w; }

test('widget data: one right option in every case', () => {
  const rational = (a, b) => { // (p√a + q√b)(r√c + s√d) has no root left?
    const left = {}; [[a[0], a[1]], [a[2], a[3]]].forEach((u) => [[b[0], b[1]], [b[2], b[3]]].forEach((v) => { const o = m.outside(u[1] * v[1]), k = u[0] * v[0] * o.out; left[o.inside] = (left[o.inside] || 0) + k; }));
    return Object.keys(left).every((k) => k === '1' || left[k] === 0); };
  const parse = (s) => { const t = s.split(' '), one = (u) => (u[0] === '√' ? [1, +u.slice(1)] : [+u, 1]); return t.length === 1 ? one(t[0]).concat([0, 1]) : one(t[0]).concat(one(t[2])).map((v, i) => (i === 2 && t[1] === '−' ? -v : v)); };
  KINDS.forEach((kind) => m.CASES[kind].forEach((c, i) => {
    assert.equal(c.answer, OK[kind][i]); assert.equal(new Set(c.options).size, 3);
    if (kind === 'mult') { near(m.surd(c.d), val(c.text), 1e-9); near(m.surd(c.f), val(c.options[c.answer]), 1e-9); near(m.surd(c.d) * m.surd(c.f), c.area, 1e-9); assert.equal(String(c.options.map((o) => rational(c.d, parse(o)))), String([0, 1, 2].map((k) => k === c.answer)), c.id); return; }
    const want = { out: () => Math.sqrt(c.n), in: () => c.k * Math.sqrt(c.b), rat: () => c.a / Math.sqrt(c.b) }[kind]();
    c.options.forEach((o, k) => { const good = Math.abs(val(o) - want) < 1e-9 && (kind !== 'out' || m.outside(+o.split('√')[1]).out === 1); assert.equal(good, k === c.answer, c.id + ' ' + o); });
  }));
});
test('widget: nothing done at the start, no result before the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  KINDS.forEach((kind) => { press(w, 'mode', kind); m.CASES[kind].forEach((c, i) => { press(w, kind + '-case', i); assert.doesNotMatch(w.svg(), /class="(cell|prod)"/); assert.ok(!H.svgWords(w.svg(), 'vi').split(/ · | = /).includes(c.options[c.answer]) || kind === 'mult' && c.id === 'm2', c.id); assert.match(w.says('vi'), /Con bấm một câu trả lời/); }); });
  assert.deepEqual(w.calls, []);
});
test('widget: the tasks can be done as their texts say, one question counts once', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /đúng ngay lần đầu.* ở 4 câu/); assert.match(t.text.en, /right the first time.* in 4 /); });
  const w = H.mount();
  KINDS.forEach((kind) => {
    press(w, 'mode', kind); [0, 1, 1, 2].forEach((i) => play(w, kind, i, OK[kind][i])); assert.ok(!w.calls.includes(TASK[kind]));
    play(w, kind, 3, OK[kind][3]); assert.ok(w.calls.includes(TASK[kind]));
  });
  assert.deepEqual([...new Set(w.calls)], S.explore.tasks.map((t) => t.id));
});
test('widget: a wrong guess shows why and is locked until a new right one', () => {
  KINDS.forEach((kind) => {
    const ok = OK[kind], w = open(kind); play(w, kind, 0, (ok[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng\./); assert.match(w.says('en'), /Not yet\./);
    press(w, kind + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(but(w, kind + '-case', 0).getAttribute('data-mark'), 'lock');
    [1, 2, 3].forEach((i) => play(w, kind, i, ok[i])); assert.deepEqual(w.calls, [], 'the second guess did not count');
    play(w, kind, 0, ok[0]); assert.deepEqual(w.calls, [TASK[kind]]);
  });
});
test('widget: all wrong completes nothing, is never stuck, and keeps what was right', () => {
  KINDS.forEach((kind) => {
    const ok = OK[kind], w = open(kind); play(w, kind, 0, ok[0]); [1, 2, 3, 4, 5].forEach((i) => play(w, kind, i, (ok[i] + 1) % 3)); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
    assert.equal(but(w, kind + '-case', 0).getAttribute('data-mark'), 'ok'); [1, 2, 3].forEach((i) => play(w, kind, i, ok[i])); assert.deepEqual(w.calls, [TASK[kind]]);
  });
});
test('widget: one fixed place or every button once does not finish a task', () => {
  KINDS.forEach((kind) => {
    [0, 1, 2].forEach((p) => { const w = open(kind); for (let k = 0; k < 30; k++) play(w, kind, k % 6, p); assert.deepEqual(w.calls, [], kind + ' always ' + p); });
    const w = open(kind); w.buttons().forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); play(x, 'out', 0, 0); press(x, 'out-pick', 2); [1, 2, 3].forEach((i) => play(x, 'out', i, OK.out[i]));
  assert.deepEqual(x.calls, ['out-step'], 'the lock is what stops a second try');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  assert.equal(new Set(Object.values(OK).map(String)).size, 4);
  Object.values(OK).forEach((a) => assert.ok(most(a, 3) < m.NEED, String(a))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: controls are made once and are 46 px high', () => {
  const w = H.mount(), before = w.buttons(); play(w, 'out', 0, 0); press(w, 'mode', 'rat'); play(w, 'rat', 1, 0);
  assert.equal(w.buttons().length, before.length); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /min-height:46px/);
});
test('widget pictures are to scale', () => {
  const show = (kind, i) => { const w = open(kind); play(w, kind, i, OK[kind][i]); return w.svg(); };
  m.CASES.out.forEach((c, i) => { const r = rects(show('out', i), 'cell'), k = m.outside(c.n); assert.equal(r.length, k.out * k.out); assert.equal(r.length * k.inside, c.n); near(r[0][2] * k.out, 160, 0.1); });
  m.CASES.in.forEach((c, i) => { const s = show('in', i), x = +s.match(/class="end" cx="([\d.]+)"/)[1]; assert.equal(s.match(/class="hop"/g).length, Math.abs(c.k)); near((x - (c.k < 0 ? 380 : 20)) / 40, val(c.options[c.answer]), 0.01); });
  m.CASES.rat.forEach((c, i) => { const r = rects(show('rat', i), 'rect')[0]; near(r[2] / r[3], c.a / c.b, 0.001); near(r[2] * Math.sqrt(c.b) / 78, val(c.options[c.answer]), 0.01); });
  m.CASES.mult.forEach((c, i) => { const s = show('mult', i), p = rects(s, 'prod')[0], r = rects(s, 'cell'); assert.equal(r.length, c.area); near(area(p) / 1600, c.area, 0.02); });
});
function states() {
  const out = [];
  KINDS.forEach((kind) => OK[kind].forEach((_, i) => [null, 0, 1, 2].forEach((k) => {
    const w = open(kind); if (k === null) press(w, kind + '-case', i); else play(w, kind, i, k);
    out.push({ svg: w.svg(), told: ['ask-', 'msg-'].flatMap((r) => LANGS.map((l) => w.role(r + kind).text(l))), name: kind + i + '/' + k, vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives(); const bad = [];
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  figs.map((f) => [f[1], f[0]]).concat(states().map((s) => [s.svg, 'widget ' + s.name])).forEach((f) => { try { H.checkRule91Svg(f[0], f[1]); } catch (e) { bad.push(e.message.split('\n')[0]); } });
  assert.deepEqual(bad, []);
});

/* ===== Words ===== */
test('wording: places, limits, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9rs-c1': 0, 'm9rs-c2': 0, 'm9rs-p1': 0, 'm9rs-p3': 0, 'm9rs-p5': 0, 'm9rs-p6': 0, 'm9rs-a1': 0, 'm9rs-a2': 0, 'm9rs-a3': 0 });
  H.checkBalance(lesson);
  /* Allowed: single digits. The shared rule reads "= 5√6" as the number 5, and the axis 0-8 or formulas hold every small number.
     Instead, no expression of these questions, and no form of their answers, may be printed anywhere before them. */
  H.checkSeenBefore(lesson, states(), 'm9rs-c2', null, /m9rs-(c1|p3): data|m9rs-(p2: "5"|p4: "4") already|m9rs-p4: data [^\n]*5 already in/);
  const before = (id) => { let out = JSON.stringify([S.hook, S.explore, m.CASES, states().map((s) => [s.told, s.svg])]); for (const b of S.why.blocks) { if (b.question && b.question.id === id) return out; out += JSON.stringify(b); }
    out += JSON.stringify(S.summary); for (const q of S.practice.questions.concat(S.apply.questions)) { if (q.id === id) return out; out += JSON.stringify(q); } return out; };
  const secret = { 'm9rs-c1': ['2√7', '√28', '3√3', '√27'], 'm9rs-c2': ['√8 + √50', '7√2'], 'm9rs-p1': ['√7 − 3', '√7 + 3'], 'm9rs-p2': ['180', '6√5'], 'm9rs-p3': ['5x²', 'x√5'], 'm9rs-p4': ['4√5', '√245', '7√5'], 'm9rs-p5': ['√11 + 3', '√11 − 3'], 'm9rs-p6': ['√72', '8√4'], 'm9rs-a1': ['30√2', '50√2', '70,5'], 'm9rs-a2': ['20h', '2,25'], 'm9rs-a3': ['21√2', '14,8', '21/√2'] };
  const early = [];
  Object.keys(secret).forEach((id) => { const t = before(id).replace(/<[^>]*>/g, ' '); secret[id].forEach((s) => { if (t.includes(s)) early.push(id + ' ' + s); }); });
  assert.deepEqual(early, []);
  assert.ok(LANGS.every((l) => H.wordCount(S.hook.reveal[l]) <= 60), LANGS.map((l) => H.wordCount(S.hook.reveal[l])).join('/'));
  S.why.blocks.forEach((b) => { if (b.type === 'callout') { assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); LANGS.forEach((l) => assert.ok(H.wordCount(b.text[l]) <= 45)); } });
  S.summary.keyPoints.forEach((k) => LANGS.forEach((l) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('feedback for a wrong answer never states the answer', () => {
  Object.keys(Q).forEach((id) => LANGS.forEach((l) => {
    const q = Q[id];
    (q.options || []).forEach((o) => { if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), id + ' ' + o.feedback[l]); });
    if (q.type === 'numeric') [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((f) => { if (id !== 'm9rs-p2' ) assert.ok(!H.numbersIn(f[l].replace(/√5/g, '')).includes(q.answer), id + ' ' + f[l]); });
  }));
});
test('both languages everywhere, decimal comma and point, "·" for times', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at); assert.doesNotMatch(o.vi, /\d\.\d|½|×|\b(SGK|KNTT)\b|Bài \d/, at); assert.doesNotMatch(o.en, /\d,\d(?!\d\d(?!\d))|×|Lesson \d|[ăđơư]/, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
