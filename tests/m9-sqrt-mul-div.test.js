'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const ID = 'm9-sqrt-mul-div', W = ID + '/root-calc';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, LANGS = ['vi', 'en'];
const env = load({ lessons: [ID] }), m = env.KL.widgets[W].model;
const items = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const KINDS = ['split', 'join', 'div', 'sign'];
const OK = { split: [1, 0, 0, 2, 2], join: [2, 1, 1, 0, 1], div: [0, 2, 1, 1, 0], sign: [1, 0, 0, 2, 2] };
const TASK = { split: 'mul-split', join: 'mul-join', div: 'div-rule', sign: 'neg-trap' };

function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
/** "√34", "12,5", "−7", "x = −3" → number */
function value(s) { const t = s.replace('−', '-').replace(',', '.').replace(/[^\d.√-]/g, ''); return t[0] === '√' ? Math.sqrt(Number(t.slice(1))) : Number(t); }
function rects(svg, cls) { return Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '" ([^>]*)/>', 'g')), (x) => ['x', 'y', 'width', 'height'].map((k) => H.num(x[1], k))); }
function opts(id, l) { return Q[id].options.map((o) => o.text[l]); }

/* ===== Kept from the first version ===== */
test('model: both rules and their domains', () => {
  assert.equal(m.sqrt(36), 6); assert.equal(m.sqrt(-4), null);
  const p1 = m.productRule(4, 9); assert.deepEqual([p1.lhs, p1.rhs, p1.equal, p1.defined.both], [6, 6, true, true]);
  const p2 = m.productRule(2, 8); assert.equal(p2.lhs, 4); assert.equal(p2.equal, true);
  const neg = m.productRule(-4, -9); assert.deepEqual([neg.lhs, neg.rhs, neg.defined.lhs, neg.defined.rhs, neg.equal], [6, null, true, false, false]);
  const q1 = m.quotientRule(50, 2); assert.equal(q1.lhs, 5); assert.equal(q1.equal, true); near(q1.rhs, 5, 1e-9);
  const q0 = m.quotientRule(9, 0); assert.deepEqual([q0.defined.lhs, q0.defined.rhs, q0.equal], [false, false, false]);
  const qn = m.quotientRule(-16, -4); assert.deepEqual([qn.lhs, qn.rhs, qn.defined.lhs, qn.defined.rhs], [2, null, true, false]);
  /* one negative number: neither side exists (the old widget said the left side did) */
  assert.deepEqual([m.productRule(4, -9).defined.lhs, m.quotientRule(4, -4).defined.lhs], [false, false]);
});
test('version, schema, hook figure differs from the chain, connect has a figure', () => {
  assert.equal(lesson.version, 2);
  const all = load({ lessons: true }).KL;
  assert.equal(JSON.stringify(all.validate.lesson(all.lessons[ID])), '[]');
  items.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg));
  assert.equal(Q['m9sm-p6'].kind, 'connect'); assert.ok(Q['m9sm-p6'].figure.svg);
});

/* ===== Answers, worked out again from the numbers in the prompt ===== */
test('answers: numbers', () => {
  LANGS.forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]);
    let g = H.numbersIn(S.hook.scenario[l]); assert.deepEqual(g, [25, 4]);
    assert.deepEqual(S.hook.options.map((o) => H.numbersIn(o.text[l])[0]), [Math.sqrt(g[0] * g[1]), (g[0] + g[1]) / 2, 25]); assert.equal(S.hook.answer, 0); assert.ok(14.5 * 14.5 > 210 && 14.5 * 14.5 < 211);
    g = n('m9sm-c1'); assert.deepEqual(g, [5, 45]); near(value(opts('m9sm-c1', l)[0]), Math.sqrt(g[0]) * Math.sqrt(g[1]), 1e-9);
    assert.deepEqual(H.numbersIn(opts('m9sm-c1', l).join(' | ')), [15, 5 + 45, 5 * 45, 14.7]); near(2.2 * 6.7, 14.7, 0.05);
    g = n('m9sm-p2'); assert.deepEqual(g, [0.25, 64]); assert.equal(Q['m9sm-p2'].answer, Math.sqrt(g[0] * g[1])); assert.deepEqual(Q['m9sm-p2'].commonErrors.map((e) => e.value), [0.25 * 64, 5 * 8, 0.5 + 8]);
    g = n('m9sm-p4'); assert.deepEqual(g, [7.2, 0.2]); near(Q['m9sm-p4'].answer, Math.sqrt(g[0]) / Math.sqrt(g[1]), 1e-9); near(Q['m9sm-p4'].commonErrors[0].value, g[0] / g[1], 1e-9);
    g = n('m9sm-p6').filter((x) => x !== 8); assert.deepEqual(g, [7, 63]); near(value(opts('m9sm-p6', l)[0].replace('²', '')), Math.sqrt(g[0]) * Math.sqrt(g[1]) / 2, 1e-9);
    assert.deepEqual(opts('m9sm-p6', l).map((t) => H.numbersIn(t)[0]), [10.5, 21, (7 + 63) / 2, 7 * 63 / 2]);
    g = n('m9sm-a1'); assert.deepEqual(g, [16, 25, 60]); const v = Math.sqrt(g[0] * g[1]); assert.equal(v, H.numbersIn(opts('m9sm-a1', l)[0])[0]); assert.equal(v * 3.6, 72); assert.ok(v * 3.6 > g[2] && v < g[2]);
    assert.deepEqual(opts('m9sm-a1', l).map((t) => H.numbersIn(t)[0]), [20, 20, 4 + 5, 400 / 2]); near(v * v / (2 * 25), 8, 1e-9, 'deceleration'); assert.ok(200 * 3.6 > 700);
    g = n('m9sm-a2'); assert.deepEqual(g, [5, 80]); near(4 * Math.sqrt(g[1]) / (4 * Math.sqrt(g[0])), Q['m9sm-a2'].answer, 1e-9); assert.deepEqual(Q['m9sm-a2'].commonErrors.map((e) => e.value), [80 / 5, 8]);
    g = n('m9sm-a3'); assert.deepEqual(g, [24, 4, 9]);
    const people = opts('m9sm-a3', l).map((t) => g[1] * Math.pow(H.numbersIn(t)[0] / g[0], 2)); assert.deepEqual([people[0], people[1], people[3]], [9, 20.25, 16]); assert.ok(people[2] > 5 && people[2] < 6);
  });
});
test('answers: conditions and letters', () => {
  /* c2: only x > −8 gives exactly the numbers for which both roots and the quotient exist */
  const xs = [-12, -10, -8.5, -8, -7.5, 0, 1, 8, 8.5, 12], want = xs.filter((x) => m.defined(13, x + 8, 'div').rhs);
  const tests = [(x) => x > -8, (x) => x >= -8, (x) => x !== -8, (x) => x > 8];
  assert.deepEqual(opts('m9sm-c2', 'vi'), ['x > −8', 'x ≥ −8', 'x ≠ −8', 'x > 8']);
  assert.deepEqual(tests.map((t) => JSON.stringify(xs.filter(t)) === JSON.stringify(want)), [true, false, false, false]);
  /* p1: the only number with a left side but no right side */
  assert.deepEqual(opts('m9sm-p1', 'vi').map(value).map((x) => { const d = m.defined(x, x - 5, 'mul'); return d.lhs && !d.rhs; }), [true, false, false, false]);
  assert.equal(-3 * (-3 - 5), 24);
  /* p3 */
  [[-1, 1], [-2, 5], [-0.5, 3]].forEach(([a, b]) => { const r = Math.sqrt(121 * a * a * b * b); near(r, -11 * a * b, 1e-9); [11, -121].forEach((k) => assert.notEqual(r, k * a * b)); });
  LANGS.forEach((l) => assert.deepEqual(H.numbersIn(Q['m9sm-p3'].prompt[l]), [0, 0, 121]));
  /* p5: only the last change of value is wrong */
  near(Math.sqrt(8.1), Math.sqrt(81) / Math.sqrt(10), 1e-9); assert.ok(Math.abs(Math.sqrt(8.1) - 0.9) > 1.9); near(9 / Math.sqrt(10), 2.85, 0.005);
  /* p7 */
  const data = [[7, 11, 'mul'], [0, 5, 'div'], [36, 3, 'mul'], [-8, -2, 'mul'], null, [-12, -3, 'div']];
  assert.deepEqual(Q['m9sm-p7'].items.map((i) => i.bucket === 'yes'), data.map((d) => !!d && m.defined(...d).rhs)); assert.notEqual(Math.sqrt(100 - 36), 10 - 6);
});
test('learning part: every rule is written with its condition, √(A²) = |A|', () => {
  LANGS.forEach((l) => {
    const all = JSON.stringify([S.why, S.summary].map((x) => JSON.parse(JSON.stringify(x), (k, v) => (v && typeof v === 'object' && v[l] !== undefined ? v[l] : v))));
    assert.match(all, /A ≥ 0 (và|and) B ≥ 0/); assert.match(all, /A ≥ 0 (và|and) B > 0/); assert.match(all, /√\(A²\) = \|A\|/); assert.match(all, /√\(9x²\) = √9 · √\(x²\) = 3\|x\|/);
    assert.match(S.summary.keyPoints[0].text[l], /A ≥ 0 (và|and) B ≥ 0/); assert.match(S.summary.keyPoints[2].text[l], /A ≥ 0 (và|and) B > 0/);
  });
  assert.equal(Math.sqrt(900), 30); near(Math.sqrt(2) * Math.sqrt(50), 10, 1e-9); near(Math.sqrt(50) / Math.sqrt(2), 5, 1e-9); near(Math.sqrt(9 / 49), 3 / 7, 1e-9);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Figures, measured ===== */
test('figures are drawn to scale', () => {
  let r = rects(S.hook.figure.svg, 'bed')[0]; assert.equal(r[2] / r[3], 25 / 4);
  const pic = (i) => items[i].svg, area = (q) => q[2] * q[3];
  assert.equal(rects(pic(2), 'block').length, 9); assert.equal(rects(pic(5), 'block').length, 9);
  r = rects(pic(3), 'rect')[0]; const cells = rects(pic(3), 'cell'); assert.equal(cells.length, 10); near(area(r) / area(cells[0]), 10, 0.02); near(r[2] / 36, Math.sqrt(50), 0.01); near(r[3] / 36, Math.SQRT2, 0.01);
  const on = rects(pic(7), 'on'), off = rects(pic(7), 'off'); assert.deepEqual([on.length, on.length + off.length], [9, 49]);
  const big = rects(pic(8), 'big')[0], small = rects(pic(8), 'small'); assert.equal(small.length, 5); near(area(big) / area(small[0]), 25, 0.2); near(small[4][0] + small[4][2], big[0] + big[2], 0.2);
  assert.match(pic(9), /class="closed"[\s\S]*class="open"/); assert.doesNotMatch(pic(4), /class="open"/);
  const p = Q['m9sm-p6'].figure.svg.match(/class="tri" points="([^"]+)"/)[1].split(' ').map((s) => s.split(',').map(Number));
  near((p[1][0] - p[0][0]) / 26, Math.sqrt(63), 0.01); near((p[0][1] - p[2][1]) / 26, Math.sqrt(7), 0.01);
  assert.equal(rects(S.apply.figure.svg, 'skid')[0][2], 250); assert.match(S.apply.figure.svg, />25 m</);
});

/* ===== Widget ===== */
function but(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = but(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, kind, i, k) { press(w, kind + '-case', i); if (but(w, kind + '-case', i).getAttribute('data-mark') === 'lock') return; press(w, kind + '-pick', k); }
function open(kind) { const w = H.mount(); press(w, 'mode', kind); return w; }

test('widget data: the right option follows from the numbers, the others are wrong', () => {
  KINDS.forEach((kind) => m.CASES[kind].forEach((c, i) => {
    assert.equal(c.answer, OK[kind][i]);
    if (kind === 'sign') {
      const d = m.defined(c.a, c.b, c.op), want = d.rhs ? 'Cả hai vế' : d.lhs ? 'Chỉ vế trái' : 'Không vế nào';
      assert.equal(c.options[c.answer].vi, want, c.id); assert.equal(new Set(c.options.map((o) => o.vi)).size, 3); return;
    }
    const r = { split: Math.sqrt(c.a * c.b), join: Math.sqrt(c.a) * Math.sqrt(c.b), div: Math.sqrt(c.a) / Math.sqrt(c.b) }[kind];
    c.options.forEach((o, k) => assert.equal(Math.abs(value(o) - r) < 1e-9, k === c.answer, c.id + ' ' + o));
  }));
});
test('widget: nothing done at the start, no result before the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  KINDS.forEach((kind) => { press(w, 'mode', kind); m.CASES[kind].forEach((c, i) => { press(w, kind + '-case', i); assert.doesNotMatch(w.svg(), /class="(square|cell|fit|yes|nope)"/); assert.match(w.says('vi'), /Con bấm một câu trả lời/); assert.doesNotMatch(w.role('ask-' + kind).text('vi'), /=/); }); });
  assert.deepEqual(w.calls, []);
});
test('widget: the tasks can be done as their texts say, one question counts once', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /đúng ngay lần đầu.* ở 4 câu/); assert.match(t.text.en, /right the first time.* in 4 /); });
  const w = H.mount();
  KINDS.forEach((kind) => {
    press(w, 'mode', kind); play(w, kind, 0, OK[kind][0]); play(w, kind, 1, OK[kind][1]); play(w, kind, 1, OK[kind][1]); assert.ok(!w.calls.includes(TASK[kind]));
    play(w, kind, 2, OK[kind][2]); assert.ok(!w.calls.includes(TASK[kind])); play(w, kind, 3, OK[kind][3]); assert.ok(w.calls.includes(TASK[kind]));
  });
  assert.deepEqual([...new Set(w.calls)], S.explore.tasks.map((t) => t.id));
});
test('widget: a wrong guess shows why and is locked until a new right one', () => {
  KINDS.forEach((kind) => {
    const ok = OK[kind], w = open(kind); play(w, kind, 0, (ok[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng\./); assert.match(w.says('en'), /Not yet\./);
    press(w, kind + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(but(w, kind + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, kind, 1, ok[1]); play(w, kind, 2, ok[2]); play(w, kind, 3, ok[3]); assert.deepEqual(w.calls, [], 'the second guess did not count');
    play(w, kind, 0, ok[0]); assert.deepEqual(w.calls, [TASK[kind]]);
  });
});
test('widget: all wrong completes nothing and is never stuck', () => {
  KINDS.forEach((kind) => {
    const ok = OK[kind], w = open(kind); ok.forEach((k, i) => play(w, kind, i, (k + 1) % 3)); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
    ok.forEach((k, i) => play(w, kind, i, k)); assert.ok(w.calls.includes(TASK[kind]));
  });
});
test('widget: one fixed place, left to right, or every button once does not finish a task', () => {
  KINDS.forEach((kind) => {
    [0, 1, 2].forEach((p) => {
      let w = open(kind); for (let k = 0; k < 25; k++) play(w, kind, k % 5, p); assert.deepEqual(w.calls, [], kind + ' always ' + p);
      w = open(kind); for (let k = 0; k < 5; k++) play(w, kind, k, (k + p) % 3); assert.deepEqual(w.calls, [], kind + ' in turn from ' + p);
    });
    [[0, 1], [0, 2], [1, 2], [1, 0], [2, 0], [2, 1], [2, 1, 0], [1, 0, 2], [0, 2, 1], [0, 1, 2, 1], [2, 1, 0, 1], [1, 2, 1, 0], [1, 0, 1, 2]].forEach((seq) => {
      const v = open(kind); for (let k = 0; k < 5; k++) play(v, kind, k, seq[k % seq.length]); assert.deepEqual(v.calls, [], kind + ' ' + seq);
    });
    const w = open(kind); w.buttons().forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); play(x, 'split', 0, 0); press(x, 'split-pick', 1); [1, 2, 3].forEach((i) => play(x, 'split', i, OK.split[i]));
  assert.deepEqual(x.calls, ['mul-split'], 'the lock is what stops a second try');
});
test('widget: controls are made once and are 46 px high', () => {
  const w = H.mount(), before = w.buttons(); play(w, 'split', 0, 0); press(w, 'mode', 'div'); play(w, 'div', 1, 0);
  assert.equal(w.buttons().length, before.length); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /min-height:46px/);
});
test('widget pictures: equal areas, small squares fill the side, marks follow the signs', () => {
  const show = (kind, i) => { const w = open(kind); play(w, kind, i, OK[kind][i]); return w.svg(); }, area = (r) => r[2] * r[3];
  m.CASES.split.forEach((c, i) => { const s = show('split', i), a = rects(s, 'rect')[0], b = rects(s, 'square')[0]; near(area(a) / area(b), 1, 0.005); near(a[2] / a[3], c.b / c.a, 0.02); near(b[2], b[3], 1e-9); });
  m.CASES.join.forEach((c, i) => { const s = show('join', i), a = rects(s, 'rect')[0], sum = rects(s, 'cell').reduce((t, r) => t + area(r), 0); near(area(a) / 676, Math.sqrt(c.a * c.b), 0.02); near(sum / 676, Math.sqrt(c.a * c.b), 0.02); });
  m.CASES.div.forEach((c, i) => { const s = show('div', i), a = rects(s, 'big')[0], b = rects(s, 'small')[0], f = rects(s, 'fit'); near(area(a) / area(b), c.a / c.b, 0.05); near(f.reduce((t, r) => t + r[2], 0), a[2], 0.05); });
  m.CASES.sign.forEach((c, i) => { const d = m.defined(c.a, c.b, c.op), got = Array.from(show('sign', i).matchAll(/class="(yes|nope)"/g), (x) => x[1] === 'yes'); assert.deepEqual(got, [d.lhs, d.rhs]); });
});
function states() {
  const out = [];
  KINDS.forEach((kind) => OK[kind].forEach((_, i) => [null, 0, 1, 2].forEach((k) => {
    const w = open(kind); if (k === null) press(w, kind + '-case', i); else play(w, kind, i, k);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 18); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: places, limits, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9sm-c1': 0, 'm9sm-c2': 0, 'm9sm-p1': 0, 'm9sm-p3': 0, 'm9sm-p5': 0, 'm9sm-p6': 0, 'm9sm-a1': 0, 'm9sm-a3': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9sm-c2');
  assert.ok(LANGS.every((l) => H.wordCount(S.hook.reveal[l]) <= 60), LANGS.map((l) => H.wordCount(S.hook.reveal[l])).join('/'));
  S.why.blocks.forEach((b) => { if (b.type === 'callout') { assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); LANGS.forEach((l) => assert.ok(H.wordCount(b.text[l]) <= 45)); } });
  S.summary.keyPoints.forEach((k) => LANGS.forEach((l) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('feedback for a wrong answer never states the answer', () => {
  Object.keys(Q).forEach((id) => LANGS.forEach((l) => {
    const q = Q[id];
    (q.options || []).forEach((o) => { if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), id + ' ' + o.feedback[l]); });
    if (q.type === 'numeric') [q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback)).forEach((f) => { assert.ok(!H.numbersIn(f[l]).includes(q.answer), id + ' ' + f[l]); assert.doesNotMatch(f[l], /√(16|36)\b/, id); });
  }));
});
test('both languages everywhere, decimal comma and point, "·" for times', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at); assert.doesNotMatch(o.vi, /\d\.\d|½|\b(SGK|KNTT)\b|Bài \d/, at); assert.doesNotMatch(o.en, /\d,\d|Lesson \d|[ăđơư]/, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  Object.values(OK).forEach((a) => assert.ok(most(a, 3) < m.NEED)); assert.ok(most([1, 0, 2, 1, 0], 3) >= 4, 'negative');
});
