'use strict';
const test = require('node:test');
const { describe, it } = test;
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const ID = 'm9-cyclic-quad';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson);

/* ===== Checks kept from the first version ===== */
describe('m9-cyclic-quad widget model & lesson', () => {
  const m = load({ lessons: [ID] }).KL.widgets['m9-cyclic-quad/drag-d'].model;

  it('identifies cyclic quadrilaterals from 4 angles', () => {
    [[90, 90, 90, 90], [70, 130, 110, 50], [85, 110, 95, 70], [68, 112, 112, 68]].forEach((a) => assert.equal(m.isCyclic(a), true));
  });
  it('rejects non-cyclic quadrilaterals and invalid angle arrays', () => {
    [[60, 120, 60, 120], [80, 100, 80, 100], [90, 90, 90], [100, 100, 100, 100]].forEach((a) => assert.equal(m.isCyclic(a), false));
  });
  it('computes B+D = 180 when D lies on circle, >180 inside, <180 outside', () => {
    const onC = m.computeQuad(1.0), inside = m.computeQuad(0.75), outside = m.computeQuad(1.25);
    assert.equal(onC.pos, 'on'); assert.ok(Math.abs(onC.sumBD - 180) < 0.01); assert.equal(onC.cyclic, true);
    assert.equal(inside.pos, 'inside'); assert.ok(inside.sumBD > 180);
    assert.equal(outside.pos, 'outside'); assert.ok(outside.sumBD < 180);
  });
  it('keeps hook figure distinct from all why figures', () => {
    chains().forEach((it2) => assert.notEqual(lesson.steps.hook.figure.svg, it2.svg));
  });
});
function chains() { return lesson.steps.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items); }

/* ===== Measuring the pictures: angles and circles worked out from the coordinates in the SVG ===== */
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function polys(svg, cls) { return Array.from(svg.matchAll(new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g')), (m) => m[1].split(' ').map((s) => s.split(',').map(Number))); }
function rings(svg) { return Array.from(svg.matchAll(/<circle class="ring" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g), (m) => m.slice(1).map(Number)); }
function lines(svg, cls) { return Array.from(svg.matchAll(new RegExp('<line class="' + cls + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"', 'g')), (m) => m.slice(1).map(Number)); }
function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function angle(v, p, w) {
  const a = [p[0] - v[0], p[1] - v[1]], b = [w[0] - v[0], w[1] - v[1]];
  return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180 / Math.PI;
}
function corners(p) { return p.map((v, i) => angle(v, p[(i + p.length - 1) % p.length], p[(i + 1) % p.length])); }
/** Which vertices of p are on the circle k = [cx, cy, r]? */
function onRing(p, k, eps) { return p.map((v) => Math.abs(dist(v, k) - k[2]) <= (eps || 0.02)); }
function fig(id) { return Q[id].figure.svg; }

test('p1, p4, p5 pictures: every angle on the drawing equals its label', () => {
  let p = polys(fig('m9cq-p1'), 'quad')[0], k = rings(fig('m9cq-p1'))[0], a = corners(p);
  assert.deepEqual(onRing(p, k), [true, true, true, true]);
  [76, 118, 104, 62].forEach((x, i) => near(a[i], x, 0.05, 'p1'));
  assert.deepEqual(H.numbersIn(H.svgWords(fig('m9cq-p1'), 'vi')), [76, 118]);
  p = polys(fig('m9cq-p4'), 'quad')[0]; k = rings(fig('m9cq-p4'))[0]; a = corners(p);
  assert.deepEqual(onRing(p, k), [true, true, true, false]); assert.ok(dist(p[3], k) < k[2] - 20, 'D is clearly inside');
  near(a[1], 65, 0.05, 'p4 B'); assert.ok(a[3] > 115 + 10);
  assert.deepEqual(H.numbersIn(H.svgWords(fig('m9cq-p4'), 'vi')), [65]);
  [fig('m9cq-p5'), lesson.steps.review.cards[4].figure.svg].forEach((svg) => {
    p = polys(svg, 'quad')[0]; k = rings(svg)[0]; const be = lines(svg, 'BE')[0];
    assert.deepEqual(onRing(p, k), [true, true, true, true]);
    near(p[0][1], p[1][1], 0.01, 'AB level'); near(be[1], p[1][1], 0.01); near(be[3], p[1][1], 0.01); assert.ok(be[2] > p[1][0], 'E is beyond B');
    near(angle(p[1], p[2], [be[2], be[3]]), corners(p)[3], 0.05, 'exterior angle equals the opposite angle');
  });
  assert.throws(() => near(corners([[91, 102], [90, 173], [165, 146], [128, 68]])[0], 70, 0.5), 'negative: a wrong drawing is noticed');
});

test('hook and key point pictures: a real 60° rhombus; the circle through A, B, C is centred at D', () => {
  const r = polys(lesson.steps.hook.figure.svg, 'frame')[0], c = corners(r);
  [60, 120, 60, 120].forEach((x, i) => near(c[i], x, 0.05)); r.forEach((v, i) => near(dist(v, r[(i + 1) % 4]), 104, 0.02));
  const svg = lesson.steps.summary.keyPoints[3].svg, k = rings(svg), t = polys(svg, 'trap')[0], h = polys(svg, 'rhombus')[0];
  assert.deepEqual(onRing(t, k[0]), [true, true, true, true]); near(t[0][1], t[3][1], 0.01); near(t[1][1], t[2][1], 0.01); near(dist(t[0], t[1]), dist(t[2], t[3]), 0.02);
  assert.deepEqual(onRing(h, k[1]), [true, true, true, false]); near(dist(h[3], k[1]), 0, 0.01); near(corners(h)[0], 60, 0.05); near(corners(h)[1], 120, 0.05);
});

test('chain pictures: arcs and angles, unrolled lengths, D inside / on / outside, centres', () => {
  const c = chains(); let p = polys(c[0].svg, 'quad')[0];
  assert.deepEqual(onRing(p, rings(c[0].svg)[0]), [true, true, true, true]);
  p = polys(c[1].svg, 'quad')[0]; const a = corners(p); near(a[0] + a[2], 180, 0.05); near(a[1] + a[3], 180, 0.05);
  const bars = Array.from(c[2].svg.matchAll(/class="bar"[^>]* width="([\d.]+)"/g), (m) => Number(m[1]));
  near(bars[0], 2 * a[0], 0.1, 'arc BCD'); near(bars[1], 2 * a[2], 0.1, 'arc BAD'); assert.equal(bars[0] + bars[1], 360); assert.deepEqual([bars[2] * 2, bars[3] * 2], [bars[0], bars[1]]);
  /* the drawn arcs start and end at B and D */
  [['arcBCD', 1, 3], ['arcBAD', 3, 1]].forEach((x) => { const n = c[1].svg.match(new RegExp('class="' + x[0] + '" d="M([\\d.]+),([\\d.]+) A[^"]* ([\\d.]+),([\\d.]+)"')).slice(1).map(Number); near(dist(n.slice(0, 2), p[x[1]]), 0, 0.02); near(dist(n.slice(2), p[x[2]]), 0, 0.02); });
  const w = polys(c[3].svg, 'quad'), k = rings(c[3].svg), sum = w.map((q) => corners(q)[1] + corners(q)[3]);
  w.forEach((q, i) => near(corners(q)[1], 80, 0.05, 'same angle B')); assert.ok(sum[0] > 185); near(sum[1], 180, 0.05); assert.ok(sum[2] < 175);
  assert.ok(dist(w[0][3], k[0]) < k[0][2] && dist(w[2][3], k[2]) > k[2][2]);
  const b = polys(c[4].svg, 'box'), kr = rings(c[4].svg);
  b.forEach((q, i) => { assert.deepEqual(onRing(q, kr[i]), [true, true, true, true]); corners(q).forEach((x) => near(x, 90, 0.05)); }); near(dist(b[1][0], b[1][1]), dist(b[1][1], b[1][2]), 0.02, 'square');
  const s = polys(c[5].svg, 'tri'); s.forEach((q) => { near(corners(q)[1], 90, 0.05); assert.deepEqual(onRing(q, rings(c[5].svg)[0]), [true, true, true]); }); near(corners(s[0])[2], 30, 0.05); near(corners(s[1])[0], 45, 0.05);
});

test('other question pictures: true proportions, right angles where marked', () => {
  let p = polys(fig('m9cq-p2'), 'box')[0]; near(dist(p[1], p[2]) / dist(p[0], p[1]), 12 / 5, 1e-6); assert.deepEqual(onRing(p, rings(fig('m9cq-p2'))[0]), [true, true, true, true]);
  p = polys(fig('m9cq-p3'), 'box')[0]; const k = rings(fig('m9cq-p3'))[0], r = lines(fig('m9cq-p3'), 'radius')[0];
  assert.deepEqual(onRing(p, k), [true, true, true, true]); near(dist(p[0], p[1]) / (k[2] / 4), 4 * Math.SQRT2, 0.01); near(r[2] - r[0], k[2], 0.01);
  const t = polys(fig('m9cq-p6'), 'tri')[0], be = lines(fig('m9cq-p6'), 'BE')[0], cf = lines(fig('m9cq-p6'), 'CF')[0], E = be.slice(2), F = cf.slice(2);
  corners(t).forEach((x) => assert.ok(x < 90, 'acute')); near(angle(E, t[1], t[2]), 90, 0.05); near(angle(F, t[1], t[2]), 90, 0.05); near(angle(E, t[0], t[2]), 180, 0.1); near(angle(F, t[0], t[1]), 180, 0.1);
  const M = [(t[1][0] + t[2][0]) / 2, (t[1][1] + t[2][1]) / 2]; [E, F].forEach((z) => near(dist(z, M), dist(t[1], M), 0.02, 'explain of p6'));
  const tr = fig('m9cq-a1').match(/class="tray"[^>]*width="(\d+)" height="(\d+)"/); assert.equal(tr[1] / tr[2], 48 / 36);
  const o = polys(fig('m9cq-w1'), 'opt'), a = o.map(corners); near(a[0][0], a[0][1], 0.05); near(a[1][0], a[1][2], 0.05); near(a[2][0], a[2][2], 0.05); near(a[3][0], 90, 0.05); near(a[3][3], 90, 0.05);
  a.forEach((x, i) => assert.equal(Math.abs(x[0] + x[2] - 180) < 0.05, i === 0, 'only the first shape is cyclic'));
  const d = corners(polys(fig('m9cq-w2'), 'para')[0]); near(d[0] + d[1], 180, 0.05); assert.ok(Math.abs(d[0] - 90) > 15);
});

test('answers worked out again from the numbers of the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.numbersIn(H.right(Q[id], l));
    let g = n('m9cq-p1'); assert.deepEqual(r('m9cq-p1'), [180 - g[0], 180 - g[1]]); assert.deepEqual(H.numbersIn(Q['m9cq-p1'].options[3].text[l]), [83, 83]); assert.equal((360 - g[0] - g[1]) / 2, 83);
    g = n('m9cq-p2'); assert.deepEqual(g, [5, 12]); assert.deepEqual(r('m9cq-p2'), [Math.hypot(g[0], g[1]) / 2]);
    g = n('m9cq-p3'); assert.deepEqual(g, [4]); assert.equal(H.right(Q['m9cq-p3'], l), '4√2 cm'); near(2 * Math.pow(4 * Math.SQRT2, 2), Math.pow(2 * g[0], 2), 1e-9);
    g = n('m9cq-p4'); assert.deepEqual(g, [65, 180, 65, 115]); assert.equal(180 - 65, 115);
    g = n('m9cq-a1'); assert.deepEqual(g, [48, 36]); const D = Math.hypot(g[0], g[1]), sizes = Q['m9cq-a1'].options.map((o) => H.numbersIn(o.text[l])[0]);
    assert.deepEqual(r('m9cq-a1'), [Math.min(...sizes.filter((s) => s >= D))]); assert.equal(D, 60);
    Q['m9cq-a2'].options.forEach((o) => { const a = H.numbersIn(o.text[l]); assert.equal(a.reduce((x, y) => x + y), 360); assert.equal(a[0] + a[2] === 180 && a[1] + a[3] === 180, !!o.correct); });
    assert.match(Q['m9cq-a3'].model[l], /84° .* 96°/); assert.equal(84 + 96, 180);
  });
  /* p5: angle ABC goes down by 10°, angle ADC goes up by 10° */
  [80, 65, 110].forEach((e) => assert.equal((180 - (180 - (e + 10))) - (180 - (180 - e)), 10));
});

/* ===== Widget ===== */
const GAMES = { sum: 'SUMS', place: 'PLACES' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); }
function pressAt(w, k) { w.role('pick').all((x) => x.tag === 'button')[k].dispatch('click'); }
function truth(c) { const s = c.b + c.d; return s > 180 ? 'in' : s < 180 ? 'out' : 'on'; }
function other(c) { return c.order.find((x) => x !== truth(c)); }
function play(w, mode, i, v) { press(w, 'case', i); press(w, 'pick', v === undefined ? truth(w.model[GAMES[mode]][i]) : v); }

test('widget: each case is drawn with its own angles, D is where the sum says', () => {
  const m = H.mount().model;
  [...m.SUMS, ...m.PLACES].forEach((c) => {
    const svg = m.draw(c, true), p = polys(svg, 'quad')[0], a = corners(p), k = rings(svg)[0], gap = dist(p[3], k) - k[2];
    near(a[1], c.b, 0.05, c.id + ' B'); near(a[3], c.d, 0.1, c.id + ' D'); near(a.reduce((x, y) => x + y), 360, 0.01, c.id + ' convex');
    assert.deepEqual(onRing(p.slice(0, 3), k), [true, true, true]);
    assert.equal(m.place(c), truth(c)); assert.ok(truth(c) === 'on' ? Math.abs(gap) < 0.05 : truth(c) === 'in' ? gap < -15 : gap > 15, c.id + ' ' + gap);
    assert.deepEqual([...c.order].sort(), ['in', 'on', 'out']);
  });
  Object.values(GAMES).forEach((g) => { ['in', 'on', 'out'].forEach((v) => assert.equal(m[g].filter((c) => truth(c) === v).length, 2)); [0, 1, 2].forEach((k) => assert.equal(m[g].filter((c) => c.order[k] === truth(c)).length, 2)); });
});

test('widget: opens with nothing done and shows no sum and no circle before the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.says('vi'), /202|138/); assert.equal(rings(w.svg()).length, 1);
  press(w, 'mode', 'place'); assert.equal(rings(w.svg()).length, 0); assert.doesNotMatch(w.says('vi'), /161/); assert.deepEqual(w.calls, []);
  press(w, 'pick', 'out'); assert.equal(rings(w.svg()).length, 1); assert.match(w.says('vi'), /74° \+ 87° = 161°, chưa tới 180°/); assert.match(w.says('en'), /161°, less than 180°/);
  for (let i = 0; i < 6; i++) press(w, 'case', i); assert.deepEqual(w.calls, [], 'opening the cases does nothing');
});

test('widget: the tasks can be done exactly as their texts say, a second guess never counts', () => {
  const w = H.mount(), t = lesson.steps.explore.tasks;
  t.forEach((x) => { assert.match(x.text.vi, /ngay lần đầu ở 4 hình/); assert.match(x.text.en, /first time in 4/); });
  assert.ok(t[0].text.vi.includes(find(w, 'mode', 'sum').text('vi')) && t[1].text.vi.includes(find(w, 'mode', 'place').text('vi')));
  assert.ok(t[0].text.en.includes(find(w, 'mode', 'sum').text('en')) && t[1].text.en.includes(find(w, 'mode', 'place').text('en')));
  play(w, 'sum', 0); play(w, 'sum', 0); play(w, 'sum', 1); play(w, 'sum', 1); play(w, 'sum', 2); assert.deepEqual(w.calls, []);
  play(w, 'sum', 4); assert.deepEqual([...new Set(w.calls)], ['hit-in']);
  press(w, 'mode', 'place'); play(w, 'place', 5); play(w, 'place', 3); play(w, 'place', 0); assert.deepEqual([...new Set(w.calls)], ['hit-in']); play(w, 'place', 2);
  assert.deepEqual([...new Set(w.calls)].sort(), t.map((x) => x.id).sort());
});

test('widget: a miss shows why and waits for a NEW right case; all wrong opens everything again', () => {
  Object.keys(GAMES).forEach((mode) => {
    const w = H.mount(), cs = w.model[GAMES[mode]]; press(w, 'mode', mode);
    play(w, mode, 0, other(cs[0])); assert.match(w.says('vi'), /Chưa đúng\./); assert.ok(w.says('vi').includes((cs[0].b + cs[0].d) + '°'));
    press(w, 'pick', truth(cs[0])); assert.match(w.says('vi'), /đang để sau/); play(w, mode, 0); assert.match(w.says('vi'), /đang để sau/);
    play(w, mode, 1); assert.match(w.says('vi'), /đã mở lại/); play(w, mode, 2); play(w, mode, 3); assert.deepEqual(w.calls, []); play(w, mode, 0); assert.equal(w.calls.length, 1);
    const z = H.mount(); press(z, 'mode', mode); cs.forEach((c, i) => play(z, mode, i, other(c)));
    assert.match(z.says('vi'), /mở lại cho con thử/); assert.deepEqual(z.calls, []); [0, 1, 2, 3].forEach((i) => play(z, mode, i)); assert.equal(z.calls.length, 1);
  });
});

test('widget: no fixed button, fixed word or left-to-right rhythm finishes a task', () => {
  Object.keys(GAMES).forEach((mode) => {
    const run = (pick) => { const w = H.mount(); press(w, 'mode', mode); for (let k = 0; k < 24; k++) { press(w, 'case', k % 6); pick(w, k % 6); } assert.deepEqual(w.calls, [], mode); };
    [0, 1, 2].forEach((p) => { run((w) => pressAt(w, p)); run((w, i) => pressAt(w, (i + p) % 3)); });
    ['in', 'on', 'out'].forEach((v) => run((w) => press(w, 'pick', v)));
    run((w) => [0, 1, 2].forEach((p) => pressAt(w, p)));
  });
});

test('widget: buttons are made once; negative: a file that never locks', () => {
  const w = H.mount(), before = w.buttons(); play(w, 'sum', 0, 'on'); press(w, 'mode', 'place'); play(w, 'place', 3);
  assert.equal(w.buttons().length, before.length); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { play(x, 'sum', i, other(x.model.SUMS[i])); play(x, 'sum', i); });
  assert.deepEqual(x.calls, ['hit-in'], 'the lock is what stops a second try');
  const src = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), css = src.match(/addStyle\('m9-cq-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /[;{]color|background|aria-pressed/); assert.match(css, /min-height:46px/);
});

function states() {
  const out = [];
  Object.keys(GAMES).forEach((mode) => { for (let i = 0; i < 6; i++) {
    const w = H.mount(), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'mode', mode); press(w, 'case', i); snap(); play(w, mode, i); snap();
  } });
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps); assert.ok(figs.length >= 25); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: version, limits, places of the right options, balance, nothing seen before its question', () => {
  assert.equal(lesson.version, 2);
  const L = load({ lessons: [ID] }).KL; assert.equal(JSON.stringify(L.validate.lesson(L.lessons[ID])), '[]');
  const places = {}; Object.keys(Q).filter((id) => Q[id].type === 'mcq').forEach((id) => { places[id] = 0; }); assert.equal(Object.keys(places).length, 10);
  H.checkQuestions(lesson, places); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9cq-p1');
  const S = lesson.steps; assert.equal(S.hook.answer, 1);
  ['vi', 'en'].forEach((l) => {
    S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => { assert.ok(H.wordCount(b.text[l]) <= 45); assert.ok(b.text.vi.length <= 140); assert.equal(b.kind, 'myth'); });
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 16, k.text[l]));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 62, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Right|Correct)/);
  });
  /* w1 is a prediction: its answer is not named before it */
  const early = JSON.stringify([lesson.summary, lesson.terms, S.hook, S.explore, S.why.blocks.slice(0, 2)]);
  assert.doesNotMatch(early, /thang cân|trapezoid/);
});

test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
    assert.doesNotMatch(o.feedback[l], /=/, id); assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ': ' + o.feedback[l]);
  })));
});

test('both languages everywhere, decimal comma and point, no shortened words', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at); if (/videos/.test(at)) return;
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\b(HS|GV|SGK|HCN|HBH)\b|×|\d\.\d|m9-/, at); assert.doesNotMatch(o.en, /\d,\d|×/, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = H.mount().model, games = Object.keys(GAMES).map((g) => [g, Array.from(m[GAMES[g]], (c) => c.order.indexOf(truth(c))), 3, m.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 0, 2, 1, 2], 3) >= 3, 'negative: the old places can be beaten');
});
