'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm9-circum-incircle', NAME = ID + '/drag-vertex';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const m = load({ lessons: [ID] }).KL.widgets[NAME].model;
const LANGS = ['vi', 'en'];

function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
function tris(svg, cls) { return Array.from(svg.matchAll(new RegExp('<polygon class="' + (cls || 'tri') + '" points="([^"]+)"', 'g')), (x) => x[1].split(' ').map((s) => s.split(',').map(Number))); }
function rings(svg, cls) { return Array.from(svg.matchAll(new RegExp('<circle class="' + cls + '" cx="([\\d.]+)" cy="([\\d.]+)" r="([\\d.]+)"', 'g')), (x) => ({ c: [+x[1], +x[2]], r: +x[3] })); }
function lines(svg, cls) { return Array.from(svg.matchAll(new RegExp('<path class="' + cls + '" d="M([\\d.]+),([\\d.]+) L([\\d.]+),([\\d.]+)"', 'g')), (x) => [[+x[1], +x[2]], [+x[3], +x[4]]]); }
/** Angles of a triangle in degrees, from its corners. */
function angles(t) {
  return t.map((p, i) => { const a = t[(i + 1) % 3], b = t[(i + 2) % 3]; return Math.acos(((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) / dist(p, a) / dist(p, b)) * 180 / Math.PI; });
}
function toLine(p, a, b) { return Math.abs((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / dist(a, b); }
function inside(p, t) { const s = t.map((a, i) => { const b = t[(i + 1) % 3]; return Math.sign((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])); }); return s.every((x) => x === s[0]); }
function throughCorners(t, o, eps) { t.forEach((p) => near(dist(p, o.c), o.r, eps || 0.3, 'circle through a corner')); }
function touchesSides(t, o, eps) { t.forEach((p, i) => near(toLine(o.c, p, t[(i + 1) % 3]), o.r, eps || 0.3, 'circle touches a side')); assert.ok(inside(o.c, t)); }
const chains = S.why.blocks.filter((b) => b.type === 'chain'), fig = { bis: chains[0].items[0].svg, circ: chains[0].items[1].svg, right: chains[0].items[2].svg, where: chains[0].items[3].svg, ang: chains[1].items[0].svg, inc: chains[1].items[1].svg, equi: chains[1].items[2].svg };

/* ===== Checks kept from the first version ===== */
test('model: exact radii for 6-8-10 and the equilateral triangle, place of O', () => {
  near(m.circumR(6, 8, 10), 5, 1e-9); near(m.inR(6, 8, 10), 2, 1e-9); assert.equal(m.circumcenterPos(6, 8, 10), 'on');
  const R = m.circumR(6, 6, 6), r = m.inR(6, 6, 6);
  near(R, 2 * Math.sqrt(3), 1e-9); near(r, Math.sqrt(3), 1e-9); near(R, 2 * r, 1e-9); assert.equal(m.circumcenterPos(6, 6, 6), 'inside');
  assert.equal(m.circumcenterPos(5, 6, 9), 'outside'); assert.ok(Number.isNaN(m.circumR(1, 2, 5))); assert.ok(Number.isNaN(m.inR(0, 3, 4)));
});
test('hook figure is not one of the why figures', () => { chains.forEach((c) => c.items.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg))); });

test('lesson: version 2, valid', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
});

/* ===== Answers worked out again from the prompts ===== */
test('answers', () => {
  LANGS.forEach((l) => {
    const g = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.right(Q[id], l), v = (s) => Number(s.replace(',', '.').match(/[\d.]+/)[0]);
    const w = g('m9cic-w1'); assert.deepEqual(w, [10, 6]); near(v(r('m9cic-w1')), m.circumR(w[0], w[1], Math.sqrt(w[0] ** 2 - w[1] ** 2)), 1e-9);
    const a2 = g('m9cic-a2'); assert.deepEqual(a2, [9, 12]); near(v(r('m9cic-a2')), Math.hypot(a2[0], a2[1]) / 2, 1e-9);
    assert.deepEqual(g('m9cic-p1'), [6]);
    const p1 = r('m9cic-p1').match(/R = (\d)√3 cm, r = √3 cm/); near(p1[1] * Math.sqrt(3), m.circumR(6, 6, 6), 1e-9); near(Math.sqrt(3), m.inR(6, 6, 6), 1e-9);
    const p2 = g('m9cic-p2'); assert.deepEqual(p2, [40, 76]); assert.equal(v(r('m9cic-p2')), 180 - p2[1] / 2 - (180 - p2[0] - p2[1]) / 2);
    const kinds = Q['m9cic-p3'].options.map((o) => { const s = H.numbersIn(o.text[l]); assert.ok(s[0] + s[1] > s[2]); return m.circumcenterPos(s[0], s[1], s[2]); });
    assert.deepEqual(kinds, ['outside', 'inside', 'on', 'inside']);
    assert.match(r('m9cic-p4'), /R√3/); const side = 7 * Math.sqrt(3); near(m.circumR(side, side, side), 7, 1e-9); near(side, 12.1, 0.05);
    near(m.inR(15, 18, 27), 3 * m.inR(5, 6, 9), 1e-9); assert.equal(r('m9cic-p5'), '3r');
    const a1 = g('m9cic-a1'); assert.deepEqual(a1, [12]); near(m.inR(12, 12, 12), 3.46, 0.005); assert.equal(v(r('m9cic-a1')), Math.floor(m.inR(12, 12, 12)));
  });
});

/* ===== Pictures, measured from their points ===== */
test('hook: angle B is obtuse, so the right guess is outside; the answer is not drawn', () => {
  const t = tris(S.hook.figure.svg, 'village')[0], s = m.solveTriangleCircles(...t.flat()), O = [s.Ox, s.Oy];
  assert.ok(angles(t)[1] > 115); assert.equal(inside(O, t), false); assert.ok(toLine(O, t[0], t[2]) > 20); assert.equal(S.hook.answer, 1);
  assert.ok(toLine(O, t[0], t[2]) < toLine(O, [0, t[1][1]], [400, t[1][1]]), 'O is across AC from B');
  assert.doesNotMatch(S.hook.figure.svg, /<circle/); assert.equal((S.hook.figure.svg.match(/class="house"/g) || []).length, 3);
});
test('perpendicular bisector and angle bisector: equal distances, right angles', () => {
  const b = lines(fig.bis, 'far'), ab = lines(fig.bis, 'ab')[0], d = lines(fig.bis, 'd')[0];
  near(dist(...b[0]), dist(...b[1]), 0.1); assert.equal((ab[0][0] + ab[1][0]) / 2, d[0][0]); assert.equal(d[0][0], d[1][0]); assert.equal(ab[0][1], ab[1][1]);
  const f = lines(fig.ang, 'far'), s = lines(fig.ang, 'side'), M = f[0][0];
  near(dist(...f[0]), dist(...f[1]), 0.2); s.forEach((x, i) => near(toLine(M, x[0], x[1]), dist(...f[i]), 0.2)); s.forEach((x) => assert.ok(dist(x[0], x[1]) >= Math.sqrt(dist(x[0], M) ** 2 - dist(...f[0]) ** 2)));
});
test('circumcircle, right triangle, three kinds of triangle, incircle, equilateral triangle', () => {
  const t = tris(fig.circ)[0], o = rings(fig.circ, 'circum')[0]; throughCorners(t, o); assert.ok(inside(o.c, t));
  lines(fig.circ, 'bisector').forEach((x, i) => near(toLine([(t[i][0] + t[(i + 1) % 3][0]) / 2, (t[i][1] + t[(i + 1) % 3][1]) / 2], x[0], x[1]), 0, 0.3));
  const rt = tris(fig.right)[0], ro = rings(fig.right, 'circum')[0]; throughCorners(rt, ro); near(angles(rt)[0], 90, 0.01); near(dist(rt[1], rt[2]) / 2, ro.r, 0.1);
  const w = tris(fig.where), wo = rings(fig.where, 'circum'); assert.equal(w.length, 3);
  w.forEach((x, i) => throughCorners(x, wo[i])); assert.deepEqual(w.map((x) => { const a = Math.max(...angles(x)); return a < 89 ? 'acute' : a > 91 ? 'obtuse' : 'right'; }), ['acute', 'right', 'obtuse']);
  assert.equal(inside(wo[0].c, w[0]), true); assert.equal(inside(wo[2].c, w[2]), false);
  touchesSides(tris(fig.inc)[0], rings(fig.inc, 'in')[0]);
  const e = tris(fig.equi)[0], R = rings(fig.equi, 'circum')[0], r = rings(fig.equi, 'in')[0], a = dist(e[0], e[1]);
  throughCorners(e, R); touchesSides(e, r); angles(e).forEach((x) => near(x, 60, 0.1)); assert.equal(R.r, 2 * r.r); near(R.r, a * Math.sqrt(3) / 3, 0.1); near(r.r, a * Math.sqrt(3) / 6, 0.1);
  near(dist(...lines(fig.equi, 'R')[0]), 100, 0.1); near(dist(...lines(fig.equi, 'r')[0]), 50, 0.1);
});
test('question pictures: true angles, no answer drawn; summary map to scale', () => {
  const p = Q['m9cic-p2'].figure.svg, t = tris(p)[0], i = rings(p, 'in')[0]; angles(t).forEach((x, k) => near(x, [40, 76, 64][k], 0.2)); touchesSides(t, i);
  const bi = lines(p, 'bisector'); near(angles([i.c, bi[0][0], bi[1][0]])[0], 110, 0.3); assert.doesNotMatch(p, /110|64|38|32/);
  const l = Q['m9cic-w2'].figure.svg, lt = tris(l)[0], c = rings(l, 'lan')[0]; near(dist(c.c, lt[0]), c.r, 0.2); const d = lt.map((x, k) => toLine(c.c, x, lt[(k + 1) % 3])); near(d[0], d[1], 0.3); near(d[1], d[2], 0.3); assert.ok(c.r > 1.5 * d[0]);
  const lm = [(lt[1][0] + lt[2][0]) / 2, (lt[1][1] + lt[2][1]) / 2]; assert.ok(dist(c.c, lm) > d[1] + 1, 'the midpoint of BC is not the touching point');
  const b = Q['m9cic-a1'].figure.svg; angles(tris(b, 'board')[0]).forEach((x) => near(x, 60, 0.1)); assert.doesNotMatch(b, /<circle/);
  const s = S.summary.figure.svg, st = tris(s), so = rings(s, 'circum'), si = rings(s, 'in'); throughCorners(st[0], so[0]); touchesSides(st[1], si[0]); throughCorners(st[2], so[1]); touchesSides(st[2], si[1]);
});

/* ===== Widget ===== */
const LIST = { where: m.WHERE, lines: m.LINES }, TASK = { where: 'hit-right', lines: 'hit-obtuse' };
const pos = (k, key) => k.order.indexOf(key), ok = (k) => pos(k, k.answer), bad = (k) => (ok(k) + 1) % 3;
function btn(w, role, v) { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b && w.shown(b), role + ' ' + v); return b; }
function press(w, role, v) { btn(w, role, v).dispatch('click'); }
function open(mode) { const w = H.mount(); if (mode === 'lines') press(w, 'mode', 'lines'); return w; }
function go(w, mode, i, p) { press(w, mode + '-case', i); press(w, mode + '-pick', p); }

test('widget: the data give their own answers, pictures true to the angles', () => {
  assert.equal(m.WHERE.length, 6); assert.equal(m.LINES.length, 6);
  m.WHERE.concat(m.LINES).forEach((k) => angles(m.place(k)).forEach((x, i) => near(x, [k.A, k.B, 180 - k.A - k.B][i], 1e-6)));
  m.WHERE.forEach((k) => { const C = 180 - k.A - k.B; assert.equal(k.answer, C === 90 ? 'on' : C > 90 ? 'out' : 'in'); assert.ok(Math.max(k.A, k.B) < 90); });
  m.LINES.forEach((k) => {
    ['perp', 'bisector', 'median'].forEach((x) => { const f = m.meet(k, x).far, gap = Math.max(...f) - Math.min(...f); if (x === k.answer) near(gap, 0, 1e-6); else assert.ok(gap > 5, k.id + ' ' + x + ' looks different: ' + gap); });
  });
  Object.values(LIST).forEach((l) => { [0, 1, 2].forEach((p) => assert.equal(l.filter((k) => ok(k) === p).length, 2)); l.forEach((k, i) => { if (i) assert.notDeepEqual(k.order.slice(), l[i - 1].order.slice()); }); });
});
test('widget: opens with nothing done, no circle and no centre before the guess', () => {
  ['where', 'lines'].forEach((mode) => {
    const w = open(mode); LIST[mode].forEach((k, i) => { press(w, mode + '-case', i); assert.doesNotMatch(w.svg(), /<circle|<path/); }); assert.deepEqual(w.calls, []);
    press(w, mode + '-pick', 0); assert.match(w.svg(), /class="point"/);
  });
});
test('widget: the tasks can be done as their texts say; the same picture does not count twice', () => {
  const [a, b] = S.explore.tasks; assert.match(a.text.vi, /O nằm đâu\?.*4 tam giác/); assert.match(a.text.en, /Where is O\?.*4 triangles/); assert.match(b.text.vi, /Vẽ đường nào\?.*4 việc/); assert.match(b.text.en, /Which lines\?.*4 jobs/); assert.deepEqual({ ...m.NEED }, { where: 4, lines: 4 });
  const w = H.mount(); [0, 1, 3].forEach((i) => go(w, 'where', i, ok(m.WHERE[i]))); go(w, 'where', 0, ok(m.WHERE[0])); assert.deepEqual(w.calls, []); go(w, 'where', 2, ok(m.WHERE[2])); assert.deepEqual(w.calls, ['hit-right']);
  press(w, 'mode', 'lines'); [0, 1, 2].forEach((i) => go(w, 'lines', i, ok(m.LINES[i]))); assert.equal(w.calls.length, 1); go(w, 'lines', 3, ok(m.LINES[3])); assert.deepEqual(w.calls, ['hit-right', 'hit-obtuse']);
});
test('widget: a miss shows why and locks the case until a new one is right', () => {
  ['where', 'lines'].forEach((mode) => {
    const L = LIST[mode], w = open(mode); go(w, mode, 0, bad(L[0])); assert.match(w.says('vi'), /Chưa đúng/); assert.equal(btn(w, mode + '-case', 0).getAttribute('data-mark'), 'lock');
    press(w, mode + '-pick', ok(L[0])); assert.match(w.says('vi'), /để sau/); assert.match(w.says('en'), /waiting/); go(w, mode, 0, ok(L[0])); assert.match(w.says('vi'), /để sau/);
    go(w, mode, 1, ok(L[1])); assert.match(w.says('vi'), /đã mở lại/); assert.equal(btn(w, mode + '-case', 0).getAttribute('data-mark'), '');
    press(w, mode + '-case', 0); assert.doesNotMatch(w.svg(), /<circle/, 'opened again: a fresh picture'); assert.deepEqual(w.calls, []);
  });
});
test('widget: all wrong finishes nothing and is never stuck', () => {
  ['where', 'lines'].forEach((mode) => {
    const L = LIST[mode], w = open(mode); L.forEach((k, i) => go(w, mode, i, bad(k))); assert.match(w.says('vi'), /mở lại/); assert.deepEqual(w.calls, []);
    L.forEach((k, i) => { if (i < m.NEED[mode]) go(w, mode, i, ok(k)); }); assert.deepEqual(w.calls, [TASK[mode]]);
  });
});
test('widget: no blind pressing finishes a task', () => {
  ['where', 'lines'].forEach((mode) => {
    const L = LIST[mode], n = L.length;
    [0, 1, 2].forEach((p) => { const w = open(mode); for (let k = 0; k < 4 * n; k++) go(w, mode, k % n, p); assert.deepEqual(w.calls, [], mode + ' always place ' + p); });
    L[0].order.forEach((key) => { const w = open(mode); for (let k = 0; k < 4 * n; k++) go(w, mode, k % n, pos(L[k % n], key)); assert.deepEqual(w.calls, [], mode + ' always ' + key); });
    const w = open(mode); L.forEach((k, i) => { press(w, mode + '-case', i); [0, 1, 2].forEach((p) => press(w, mode + '-pick', p)); }); assert.deepEqual(w.calls, [], 'every button once in order');
    const x = open(mode); L.forEach((k, i) => go(x, mode, i, i % 3)); assert.deepEqual(x.calls, [], 'one after the other');
  });
});
test('widget: buttons are made once; the lock is what stops a second try; app colours stay', () => {
  const w = H.mount(), before = w.buttons(); go(w, 'where', 0, 0); press(w, 'mode', 'lines'); go(w, 'lines', 2, 1); w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.equal(w.buttons().length, before.length);
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { go(x, 'where', i, bad(m.WHERE[i])); go(x, 'where', i, ok(m.WHERE[i])); }); assert.deepEqual(x.calls, ['hit-right']);
  const css = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-circum-incircle-w',([^\n]*)\);/)[1]; assert.match(css, /min-height:46px/); assert.doesNotMatch(css, /[;{]color|background/);
});
function states() {
  const out = [];
  ['where', 'lines'].forEach((mode) => LIST[mode].forEach((k, i) => [null, 0, 1, 2].forEach((p) => {
    const w = open(mode); press(w, mode + '-case', i); if (p !== null) press(w, mode + '-pick', p);
    out.push({ mode, k, p, svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('widget pictures: circle and bars agree with the triangle and stay on the card', () => {
  states().filter((s) => s.p !== null).forEach((s) => {
    const t = tris(s.svg, 'shape')[0], h = +s.svg.match(/viewBox="0 0 400 (\d+)"/)[1], c = rings(s.svg, s.mode === 'where' ? 'circum' : 'try')[0];
    assert.ok(c.c[0] - c.r > 4 && c.c[0] + c.r < 396 && c.c[1] - c.r > 4 && c.c[1] + c.r < h - 4, s.k.id + ' ring on the card');
    if (s.mode === 'where') { throughCorners(t, c); return; }
    const bars = lines(s.svg, 'bar'), far = lines(s.svg, 'far'); assert.equal(bars.length, 3); assert.ok(bars[0][0][1] - c.c[1] - c.r > 8, s.k.id + ' bars below the ring'); bars.forEach((b, i) => { near(dist(...b), 2 * dist(...far[i]), 0.4); assert.ok(b[1][0] < 390); });
    t.forEach((p) => assert.ok(p[1] < 226));
    if (s.k.order[s.p] === s.k.answer) (s.k.to === 'corner' ? throughCorners : touchesSides)(t, c);
  });
});

/* ===== Pictures and words, general rules ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();   // "dm" is the same in both languages, like cm; the shared rule only knows cm, m, km
  const figs = H.allSvgs(S); assert.ok(figs.length >= 18); const errs = [];
  figs.concat(states().map((s) => ['widget ' + s.k.id + ' ' + s.p, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1].replace(/12 dm/g, '12 cm'), f[0]); } catch (e) { errs.push(e.message); } });
  assert.deepEqual(errs, []);
});
test('wording: places of the right options, balance, nothing seen before its question, limits', () => {
  H.checkQuestions(lesson, { 'm9cic-w1': 0, 'm9cic-w2': 0, 'm9cic-p1': 0, 'm9cic-p2': 0, 'm9cic-p3': 0, 'm9cic-p4': 0, 'm9cic-p5': 0, 'm9cic-p6': 0, 'm9cic-a1': 0, 'm9cic-a2': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9cic-w1');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  LANGS.forEach((l) => {
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch([S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], S.explore.intro[l], lesson.summary[l]].join(' '), /ngoài|outside|tù\b|obtuse/, 'the hook does not give its answer');
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Right|Correct)/);
  });
});
test('feedback of a wrong option never states the answer', () => {
  Object.values(Q).forEach((q) => (q.options || []).forEach((o) => { if (!o.correct) LANGS.forEach((l) => { assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + l); }); }));
});
test('both languages everywhere, decimal marks, no shouting', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at); if (/videos/.test(at)) return;
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi, /\d\.\d|×|!/, at); assert.doesNotMatch(o.en, /\d,\d|×|!/, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = Object.keys(LIST).map((g) => [g, Array.from(LIST[g], ok), 3, m.NEED[g]]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 2, 1, 0], 3) >= 4, 'negative: the old places can be beaten');
});
