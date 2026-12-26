'use strict';
/* m8-hypotenuse-median: every answer is worked out again from coordinates or from the numbers of its prompt, the figures are
 * measured, the widget is pressed like a child would, and nothing gives an answer away before its question. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm8-hypotenuse-median';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const m = load({ lessons: [ID] }).KL.widgets[ID + '/sliding-ladder'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
/** Angle at p between a and b, in degrees. */
const ang = (p, a, b) => Math.acos(((a[0] - p[0]) * (b[0] - p[0]) + (a[1] - p[1]) * (b[1] - p[1])) / D(p, a) / D(p, b)) * 180 / Math.PI;
/** Triangle with a right angle at A, from the angle at C and the hypotenuse; M is the midpoint of BC. */
function right(c, bc) { const t = c * Math.PI / 180, B = [bc * Math.sin(t), 0], C = [0, bc * Math.cos(t)]; return { A: [0, 0], B, C, M: mid(B, C) }; }
/** Triangle from its three sides (AB, AC, BC): length of the median AM. */
function median(ab, ac, bc) { const x = (ab * ab + bc * bc - ac * ac) / (2 * bc); return D([x, Math.sqrt(ab * ab - x * x)], [bc / 2, 0]); }
const isRight = (a, b, c) => a * a + b * b === c * c;
const rightNums = (id, l) => H.numbersIn(H.right(Q[id], l));

test('version and schema', () => {
  assert.equal(lesson.version, 1);
  const env = load({ lessons: [ID] });
  assert.equal(JSON.stringify(env.KL.validate.lesson(env.KL.lessons[ID])), '[]');
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  assert.equal(Object.keys(Q).length, 12); assert.equal(Object.values(Q).filter((q) => q.type !== 'open').length, 11);
  lesson.videos.forEach((v) => assert.ok(v.kind === 'search' || (v.kind === 'video' && v.verified && /watch\?v=[\w-]{11}$/.test(v.url)), v.url));
});

test('model: the ladder keeps its length; OM is constant only for a right angle', () => {
  for (const L of m.LENGTHS) for (const angle of [90, m.TILT, 110]) for (let x = m.XMIN; x <= m.xMax(L); x += m.STEP) {
    const p = m.place(L, x, angle);
    near(Math.hypot(p.top.x - p.foot.x, p.top.y - p.foot.y), L, 1e-9); near(Math.atan2(p.top.y, p.top.x) * 180 / Math.PI, angle, 1e-9);
    near(p.mid.x, (p.top.x + p.foot.x) / 2, 1e-12); near(p.mid.y, p.top.y / 2, 1e-12);
    const om = m.midDistance(L, x, angle);
    near(om * om, L * L / 4 + x * m.reach(L, x, angle) * Math.cos(angle * Math.PI / 180), 1e-9);
    if (angle === 90) near(om, L / 2, 1e-9); else assert.ok(angle < 90 ? om > L / 2 : om < L / 2);
  }
  for (const L of m.LENGTHS) { assert.equal(m.shapeOf(L, 90), 'out'); assert.equal(m.partOf(L, 1), 'half'); }
  near(m.midDistance(4, 1, 90), 2, 1e-9);   // the "2 m" of the reveal
  assert.equal(S.hook.answer, 2); assert.match(S.hook.reveal.vi, /bằng 2 m/);
});

test('every answer is worked out again', () => {
  /* c1: each median against half of its side, on the figure itself */
  const f = pts(Q['m8hm-c1'].figure.svg), ratio = { EK: D(f.E, f.K) / D(f.D, f.F), DH: D(f.D, f.H) / D(f.E, f.F), FI: D(f.F, f.I) / D(f.D, f.E) };
  assert.deepEqual(Object.keys(ratio).filter((k) => Math.abs(ratio[k] - 0.5) < 1e-3), ['EK']); assert.match(H.right(Q['m8hm-c1'], 'vi'), /EK/);
  for (const l of ['vi', 'en']) {
    const n = (id) => H.numbersIn(Q[id].prompt[l]);
    assert.deepEqual(n('m8hm-c2'), [4.5, 9]); assert.equal(4.5 * 2, 9);
    /* p1: 7, 11, 12 is not right-angled, and the true median is 7 */
    assert.deepEqual(n('m8hm-p1'), [12, 2, 6]); assert.ok(!isRight(7, 11, 12)); near(median(7, 11, 12), 7, 1e-9);
    assert.deepEqual(n('m8hm-p2'), [12.5, 7]);
    /* p3: angle HAM from coordinates */
    const t = right(25, 10), k = D(t.A, t.B) ** 2 / D(t.B, t.C), foot = [t.B[0] + (t.C[0] - t.B[0]) * k / 10, t.B[1] + (t.C[1] - t.B[1]) * k / 10];
    near(ang(foot, t.A, t.C), 90, 1e-9);
    assert.deepEqual(Q['m8hm-p3'].options.map((o) => H.numbersIn(o.text[l])[0]), [ang(t.A, foot, t.M), ang(t.A, t.M, t.C), ang(t.A, t.B, t.M), 45].map((v) => Math.round(v * 1e6) / 1e6));
    assert.ok(n('m8hm-p3').includes(25)); assert.deepEqual(n('m8hm-p4'), [30, 9]);
    /* p5: angle AMC gains twice as much, whatever B is */
    assert.deepEqual(n('m8hm-p5'), [12]);
    for (const b of [20, 35, 50, 70]) { const u = right(90 - b, 10), v = right(90 - b - 12, 10); near(ang(v.M, v.A, v.C) - ang(u.M, u.A, u.C), rightNums('m8hm-p5', l)[0], 1e-6); }
    /* a1 */
    assert.deepEqual(n('m8hm-a1'), [18, 24, 30]); assert.ok(isRight(18, 24, 30)); assert.deepEqual(rightNums('m8hm-a1', l), [30, Math.round(median(18, 24, 30) * 1e6) / 1e6]);
    assert.ok(median(18, 30, 24) > 12 && median(24, 30, 18) > 9, 'the other two places are not equidistant');
    /* a2: a right angle would need 48; 2 cm is far beyond the error of 1 mm */
    assert.deepEqual(n('m8hm-a2'), [96, 50, 1]); assert.ok(Math.abs(50 - 96 / 2) > 0.1 * 1.5); assert.match(H.right(Q['m8hm-a2'], l), /^(Không|No)/);
    assert.deepEqual(n('m8hm-a3'), [35, 70]); assert.equal(35 * 2, 70);
  }
  near(Q['m8hm-p2'].answer, Math.sqrt((2 * 12.5) ** 2 - 7 ** 2), 1e-9); near(median(7, Q['m8hm-p2'].answer, 25), 12.5, 1e-9);
  assert.deepEqual(Q['m8hm-p2'].commonErrors.map((e) => e.value), [2 * 12.5, 2 * 12.5 - 7, 12.5 - 7, Math.round(Math.sqrt(12.5 ** 2 - 49) * 100) / 100]);
  const t = right(30, 18); near(D(t.A, t.M), 9, 1e-9); near(D(t.A, t.B) + D(t.B, t.M) + D(t.M, t.A), Q['m8hm-p4'].answer, 1e-9);
  /* a3: only "B + C = 90" forces BC = 2 AM; the other facts leave counterexamples */
  for (const b of [20, 45, 63]) { const u = right(90 - b, 7); near(D(u.B, u.C), 2 * D(u.A, u.M), 1e-9); }
  near(D([0, 3], [0, 0]), 3, 0); assert.notEqual(2 * 3, D([-2, 0], [2, 0]));   // AM perpendicular to BC, MB = MC, A the largest or not: AM = 3, BC = 4
  assert.ok(median(7, 11, 12) !== 6 && 12 > 11);                                // A largest (opposite the longest side), AM not half of BC
});

test('classify: each fact is tried on triangles built from it', () => {
  const items = Q['m8hm-p6'].items; assert.deepEqual(items.map((i) => i.bucket), ['fwd', 'conv', 'none', 'conv', 'none', 'fwd']);
  /* facts 2 and 4: MA = MB = MC always gives 90 degrees at A */
  for (const d of [25, 80, 140]) { const a = d * Math.PI / 180; near(ang([Math.cos(a), Math.sin(a)], [-1, 0], [1, 0]), 90, 1e-6); }
  /* fact 3: right angle at B, AM is longer than half of BC; fact 5: angle A depends on the height */
  assert.ok(D([0, 3], [2, 0]) > 2); assert.ok(Math.abs(ang([0, 1], [-2, 0], [2, 0]) - ang([0, 5], [-2, 0], [2, 0])) > 50);
});

/* ===== figures ===== */
function pts(svg) { const o = {}; for (const x of svg.matchAll(/<circle class="pt-(\w)" cx="([\d.]+)" cy="([\d.]+)"/g)) o[x[1]] = [Number(x[2]), Number(x[3])]; return o; }
const chain1 = S.why.blocks[0].items, chain2 = S.why.blocks[2].items, fig = (id) => Q[id].figure.svg;
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
/** Tick groups: how many strokes, and the middle of the marked segment. */
const ticks = (svg) => Array.from(svg.matchAll(/class="tick" d="([^"]+)"/g), (x) => { const v = x[1].match(/[\d.]+/g).map(Number), xs = v.filter((_, i) => i % 2 === 0), ys = v.filter((_, i) => i % 2); const av = (a) => a.reduce((s, z) => s + z, 0) / a.length; return { n: v.length / 4, at: [av(xs), av(ys)] }; });

test('figures: midpoints, right angles, lengths and marks are exact', () => {
  const abcm = [...chain1.map((c) => c.svg), chain2[0].svg, chain2[1].svg, S.summary.figure.svg, ...S.summary.keyPoints.slice(0, 3).map((k) => k.svg), fig('m8hm-p3'), fig('m8hm-p4'), fig('m8hm-p5')];
  abcm.forEach((svg, i) => { const p = pts(svg); assert.ok(D(mid(p.B, p.C), p.M) < 0.02, 'M in figure ' + i); near(ang(p.A, p.B, p.C), 90, 0.05); near(D(p.A, p.M), D(p.B, p.M), 0.05); if (p.D) assert.ok(D(mid(p.A, p.D), p.M) < 0.02); });
  /* the given-equal figure of the converse does not show the right angle yet; the next one does */
  assert.deepEqual([count(chain2[0].svg, 'right'), count(chain2[1].svg, 'right')], [0, 1]);
  /* equal numbers of strokes stand on equal segments */
  [...abcm, fig('m8hm-c1'), fig('m8hm-p1'), fig('m8hm-a2')].forEach((svg, i) => {
    const P = pts(svg), names = Object.keys(P), by = {};
    ticks(svg).forEach((t) => { let best = null; names.forEach((a, x) => names.slice(x + 1).forEach((b) => { const d = D(mid(P[a], P[b]), t.at); if (a !== b && (P.M || P.K) && d < 0.1 && (best === null || D(P[a], P[b]) < best)) best = D(P[a], P[b]); })); assert.ok(best !== null, 'tick on a segment, figure ' + i); (by[t.n] = by[t.n] || []).push(best); });
    Object.values(by).forEach((l) => { assert.ok(l.length >= 2); l.forEach((v) => near(v, l[0], 0.05)); });
  });
  let p = pts(fig('m8hm-c1')); near(ang(p.E, p.D, p.F), 90, 1e-6); [['D', 'F', 'K'], ['E', 'F', 'H'], ['D', 'E', 'I']].forEach((s) => assert.ok(D(mid(p[s[0]], p[s[1]]), p[s[2]]) < 0.02));
  p = pts(fig('m8hm-p1')); [['A', 'B', 7], ['A', 'C', 11], ['B', 'C', 12], ['A', 'M', 7]].forEach((s) => near(D(p[s[0]], p[s[1]]) / 24, s[2], 0.01)); assert.equal(count(fig('m8hm-p1'), 'right'), 0);
  p = pts(fig('m8hm-p3')); near(ang(p.C, p.A, p.B), 25, 0.05); near(ang(p.H, p.A, p.C), 90, 0.05); near(ang(p.A, p.H, p.M), 40, 0.05); assert.equal(count(fig('m8hm-p3'), 'right'), 2); assert.doesNotMatch(H.svgWords(fig('m8hm-p3'), 'vi'), /40/);
  p = pts(fig('m8hm-p4')); near(ang(p.C, p.A, p.B), 30, 0.05);
  p = pts(fig('m8hm-p5')); near(ang(p.M, p.A, p.C), 2 * ang(p.B, p.A, p.C), 0.05); assert.doesNotMatch(H.svgWords(fig('m8hm-p5'), 'vi'), /\d/);
  p = pts(fig('m8hm-a1')); near(D(p.P, p.R) / 10, 18, 0.01); near(D(p.Q, p.R) / 10, 24, 0.01); near(D(p.P, p.Q) / 10, 30, 0.01); assert.equal(count(fig('m8hm-a1'), 'right'), 0);
  p = pts(fig('m8hm-a2')); near(D(p.A, p.B) / 3, 96, 0.01); near(D(p.C, p.M) / 3, 50, 0.01); assert.ok(D(mid(p.A, p.B), p.M) < 0.02);
  p = pts(fig('m8hm-a3')); assert.ok(D(mid(p.B, p.C), p.M) < 0.02); assert.ok(Math.abs(ang(p.A, p.B, p.C) - 90) > 3, 'no right angle is hinted at'); assert.equal(count(fig('m8hm-a3'), 'right'), 0);
  p = pts(S.hook.figure.svg); near(D(p.F, p.T), 200, 0.02); assert.ok(D(mid(p.F, p.T), p.M) < 0.02); assert.match(H.svgWords(S.hook.figure.svg, 'vi'), /OM = \?/); assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /\d/);
});

/* ===== widget ===== */
const btn = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => btn(w, role, v).dispatch('click');
const hit = (w, role, times = 1) => { for (let i = 0; i < times; i++) w.role(role).dispatch('click'); };
const slide = (w, x) => { const s = w.role('foot'); s.value = String(x); s.dispatch('input'); };
const start = (game, L) => { const w = H.mount(); press(w, 'game', game); press(w, 'ladder', L); return w; };
const sweep = (w, L) => { slide(w, m.xMax(L)); slide(w, m.XMIN); };
const three = (w) => [0.5, 1.5, 3].forEach((x) => { slide(w, x); hit(w, 'measure'); });

function states() {
  const out = [], snap = (w) => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  m.LENGTHS.forEach((L) => {
    m.SHAPES.forEach((s) => { const w = start('trace', L); snap(w); press(w, 'shape', s); sweep(w, L); snap(w); hit(w, 'check'); snap(w); });
    m.PARTS.forEach((v) => { const w = start('dist', L); three(w); snap(w); press(w, 'part', v); snap(w); });
    for (let x = m.XMIN; x <= m.xMax(L); x += m.STEP) { const w = start('tilt', L); slide(w, x); hit(w, 'measure'); snap(w); slide(w, 2.5); hit(w, 'measure'); snap(w); }
  });
  return out;
}
const STATES = states();

test('widget: nothing is done or given away at the start; the trail needs a guess first', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.equal(count(w.svg(), 'trace') + count(w.svg(), 'arc') + count(w.svg(), 'om'), 0);
  const before = w.svg(); slide(w, 3); hit(w, 'farther', 3); hit(w, 'check'); assert.equal(w.svg(), before, 'the ladder waits for a guess'); assert.match(w.says('vi'), /dự đoán trước/);
  const d = start('dist', 4); press(d, 'part', 'half'); assert.match(d.says('vi'), /ba vị trí/); hit(d, 'measure', 4); press(d, 'part', 'half');
  slide(d, 1.25); hit(d, 'measure'); slide(d, 1.5); hit(d, 'measure'); press(d, 'part', 'half'); assert.deepEqual([w.calls, d.calls], [[], []], 'three places far apart are needed');
  assert.deepEqual(Array.from(m.GAMES).map((g) => { const z = start(g, 4); return ['shape', 'check', 'measure', 'part'].map((r) => z.shown(z.role(r))); }), [[true, true, false, false], [false, false, true, true], [false, false, true, false]]);
});

test('widget: doing each task as it is written ticks exactly that task', () => {
  m.LENGTHS.forEach((L) => {
    let w = start('trace', L); press(w, 'shape', 'out'); slide(w, m.xMax(L)); hit(w, 'check'); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /còn ngắn/);
    slide(w, m.XMIN); assert.deepEqual(w.calls, []); hit(w, 'check'); assert.deepEqual(w.calls, ['trace']); assert.equal(count(w.svg(), 'arc'), 1);
    w = start('dist', L); three(w); assert.deepEqual(w.calls, []); press(w, 'part', 'half'); assert.deepEqual(w.calls, ['dist']);
    w = start('tilt', L); slide(w, 0.5); hit(w, 'measure'); slide(w, 0.75); hit(w, 'measure');
    assert.equal(w.calls.length, Math.abs(m.midDistance(L, 0.5, m.TILT) - m.midDistance(L, 0.75, m.TILT)) >= m.NEED ? 1 : 0);
    slide(w, 2.5); assert.deepEqual(w.calls, []); hit(w, 'measure'); assert.deepEqual(w.calls, ['tilt']);
  });
  assert.deepEqual(S.explore.tasks.map((t) => t.id), Array.from(m.GAMES));
  ['Đoán vết', 'Đo OM', 'Tường nghiêng'].forEach((t, i) => { assert.ok(S.explore.tasks[i].text.vi.includes(t)); assert.ok(w0.role('game').children[i].text('vi').includes(t)); });
});
const w0 = H.mount();

test('widget: wrong work does not count, asks for the other ladder, and is never stuck', () => {
  ['line', 'in'].forEach((g) => {
    const w = start('trace', 4); press(w, 'shape', g); sweep(w, 4); press(w, 'shape', 'out'); assert.match(w.says('vi'), /đã bắt đầu kéo/, 'no change of mind after seeing the dots');
    hit(w, 'check'); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /Chưa khớp/); press(w, 'shape', 'out'); hit(w, 'check'); assert.deepEqual(w.calls, []);
    hit(w, 'reset'); press(w, 'shape', 'out'); assert.match(w.says('vi'), /chiếc thang kia/); sweep(w, 4); hit(w, 'check'); assert.deepEqual(w.calls, []);
    press(w, 'ladder', 5); press(w, 'shape', g); sweep(w, 5); hit(w, 'check'); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /thử lần nữa/);
    hit(w, 'reset'); press(w, 'shape', 'out'); sweep(w, 5); hit(w, 'check'); assert.deepEqual(w.calls, ['trace']);
  });
  ['third', 'most'].forEach((v) => { const w = start('dist', 5); three(w); press(w, 'part', v); press(w, 'part', 'half'); assert.deepEqual(w.calls, []); hit(w, 'reset'); three(w); press(w, 'part', 'half'); assert.deepEqual(w.calls, []); press(w, 'ladder', 4); three(w); press(w, 'part', 'half'); assert.deepEqual(w.calls, ['dist']); });
  const t = start('tilt', 4); hit(t, 'measure', 5); assert.deepEqual(t.calls, []); assert.match(t.says('vi'), /đo rồi/);
  /* negative: a widget that ticks without checking would be caught */
  const bad = H.mount((s) => s.replace('if (right) {', 'if (true) {')); press(bad, 'shape', 'line'); sweep(bad, 4); hit(bad, 'check'); assert.deepEqual(bad.calls, ['trace']);
});

test('widget pictures: ladder to scale, M in the middle, dots on a circle round O', () => {
  const O = [60, 270], num = (s) => s.match(/[\d.]+/g).map(Number);
  STATES.forEach((s) => {
    const v = num(s.svg.match(/class="ladder" d="([^"]+)"/)[1]), a = [v[0], v[1]], b = [v[2], v[3]], M = num(s.svg.match(/class="mid" (cx="[\d.]+" cy="[\d.]+")/)[1]), L = D(a, b) / 48;
    assert.ok(Math.abs(L - 4) < 0.001 || Math.abs(L - 5) < 0.001); assert.ok(D(mid(a, b), M) < 0.02); near(a[1], O[1], 1e-9);
    const trail = Array.from(s.svg.matchAll(/class="trace" (cx="[\d.]+" cy="[\d.]+")/g), (x) => num(x[1])); trail.forEach((p) => near(D(p, O), L * 24, 0.02));
    if (trail.length > 1) assert.equal(trail.length, (Math.round(L) - 0.75) / 0.25 + 1);
  });
});

/* ===== shared rules ===== */
test('labels fit in every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  STATES.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('places, balance (a third at most), nothing seen before its question', () => {
  const places = { 'm8hm-c1': 0, 'm8hm-c2': 2, 'm8hm-p1': 1, 'm8hm-p3': 0, 'm8hm-p5': 3, 'm8hm-a1': 2, 'm8hm-a2': 1, 'm8hm-a3': 3 };
  H.checkQuestions(lesson, places); [0, 1, 2, 3].forEach((i) => assert.equal(Object.values(places).filter((v) => v === i).length, 2));
  const mcq = Object.values(Q).filter((q) => q.type === 'mcq'); assert.equal(mcq.length, 8);
  for (const l of ['vi', 'en']) {
    const hits = (cmp) => mcq.filter((q) => { const n = H.right(q, l).length; return q.options.every((o) => o.correct || cmp(o.text[l].length, n)); }).map((q) => q.id);
    const long = hits((a, n) => a < n), short = hits((a, n) => a > n);
    assert.ok(long.length <= 2 && short.length <= 2, l + ' longest ' + long + ' | shortest ' + short);
  }
  /* p3 shares with p2 only "Grade 7" and 25 (an angle here, a length there) */
  H.checkSeenBefore(lesson, STATES, 'm8hm-a1', (scene, id) => id === 'm8hm-p3' && scene === 'm8hm-p2');
  /* the ideas that later questions ask for are not printed earlier: the doubled angle, the 30° rule */
  const early = JSON.stringify([S.hook, S.explore, S.why, S.summary]) + STATES.map((s) => s.vi + s.en).join(' ');
  assert.doesNotMatch(early, /AMC|góc ngoài|exterior|30°|gấp đôi góc|phụ nhau|góc B cộng góc C/i);
  const upTo = (id) => JSON.stringify(S.practice.questions.slice(0, S.practice.questions.findIndex((q) => q.id === id)));
  assert.doesNotMatch(upTo('m8hm-p4'), /30°|tam giác đều/); assert.doesNotMatch(upTo('m8hm-p5'), /AMC|góc ngoài/); assert.doesNotMatch(JSON.stringify(S.practice), /phụ nhau|góc B cộng góc C|48 cm/i);
});

test('wrong-answer lines never give the answer; the myth names the mistake; wording rules', () => {
  Object.values(Q).forEach((q) => { for (const l of ['vi', 'en']) {
    const bad = (q.options || []).filter((o) => !o.correct).map((o) => o.feedback[l]).concat((q.commonErrors || []).map((e) => e.feedback[l]), q.wrongFeedback ? [q.wrongFeedback[l]] : [], q.hint ? [q.hint[l]] : []);
    const ans = q.type === 'numeric' ? String(q.answer) : q.type === 'mcq' ? H.plain(H.right(q, l)) : null;
    bad.forEach((f) => { if (ans) assert.ok(!H.plain(f).includes(ans), q.id + ': ' + f); });
  } });
  Q['m8hm-a2'].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, /48/));
  const myth = S.why.blocks.filter((b) => b.kind === 'myth'); assert.equal(myth.length, 1); assert.match(myth[0].text.vi, /^Có bạn nghĩ “.+”\. Nhầm ở chỗ /);
  assert.match(S.why.blocks.find((b) => b.kind === 'real').text.vi, /không tự trèo/);
  const all = []; (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { all.push(o); return; } Object.keys(o).forEach((k) => walk(o[k])); })(lesson);
  all.forEach((t) => {
    assert.ok(t.en && t.en.trim()); assert.doesNotMatch(t.vi, /\d\.\d/); assert.doesNotMatch(t.en, /\d,\d/); assert.doesNotMatch(t.vi + t.en, /×|÷/);
    assert.doesNotMatch(t.vi, /ngoại tiếp/); assert.doesNotMatch(t.vi, /mấy (xăng|mét|độ)/);
  });
});
