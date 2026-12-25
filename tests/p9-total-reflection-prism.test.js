/* p9-total-reflection-prism v2: total internal reflection, prisms, colours. Every ray is measured from the SVG and compared
 * with Snell's law worked out here, not with the widget model. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-total-reflection-prism', WIDGET = ID + '/critical-angle';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const DEG = Math.PI / 180, sin = (a) => Math.sin(a * DEG), asin = (x) => Math.asin(x) / DEG;
const N = { water: 1.33, diamond: 2.42, red: 1.72085, violet: 1.77579, green: 1.7343 };   // SF10: SCHOTT datasheet, see lesson.js
const chains = S.why.blocks.filter((b) => b.type === 'chain');
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function model() { return load({ lessons: [ID] }).KL.widgets[WIDGET].model; }

/* ---------- measuring drawn rays ---------- */
function rays(svg) {
  return Array.from(svg.matchAll(/<line\b([^>]*class="ray"[^>]*)\/>/g), (m) => {
    const g = (k) => H.num(m[1], k, NaN);
    return { kind: H.attr(m[1], 'data-kind'), part: H.attr(m[1], 'data-part'), color: H.attr(m[1], 'stroke'), a: [g('x1'), g('y1')], b: [g('x2'), g('y2')] };
  });
}
function kind(svg, k) { return rays(svg).filter((r) => r.kind === k); }
/** Angle with a vertical normal, 0-90. */
function fromNormal(r) { return Math.atan2(Math.abs(r.b[0] - r.a[0]), Math.abs(r.b[1] - r.a[1])) / DEG; }
function heading(r) { return Math.atan2(r.b[1] - r.a[1], r.b[0] - r.a[0]) / DEG; }
/** Angle between a ray and the normal of the face it touches; the face is the glass edge that holds the point. */
function atFace(r, p, corners) {
  let best = null;
  corners.forEach((c, i) => {
    const d = corners[(i + 1) % corners.length], L = Math.hypot(d[0] - c[0], d[1] - c[1]);
    const off = Math.abs((d[0] - c[0]) * (p[1] - c[1]) - (d[1] - c[1]) * (p[0] - c[0])) / L;
    if (!best || off < best.off) best = { off, u: [(d[0] - c[0]) / L, (d[1] - c[1]) / L] };
  });
  assert.ok(best.off < 0.05, 'the ray bends on the face');
  const L = Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]);
  return asin(Math.abs(((r.b[0] - r.a[0]) * best.u[0] + (r.b[1] - r.a[1]) * best.u[1]) / L));
}
function glass(svg) { return svg.match(/class="glass" points="([^"]+)"/)[1].split(' ').map((s) => s.split(',').map(Number)); }
/** Snell at both faces of the glass for a path of three parts. */
function checkPath(svg, parts, n, out, where) {
  const g = glass(svg), o = out || 1;
  near(o * sin(atFace(parts[0], parts[0].b, g)), n * sin(atFace(parts[1], parts[1].a, g)), 0.004, where + ' first face');
  near(n * sin(atFace(parts[1], parts[1].b, g)), o * sin(atFace(parts[2], parts[2].a, g)), 0.012, where + ' second face');
  return heading(parts[2]) - heading(parts[0]);
}

test('version, schema, enough questions, right options in place, balance', () => {
  assert.equal(lesson.version, 2);
  const { KL } = load({ lessons: [ID] });
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9); assert.ok(S.review.cards.length >= 5);
  const places = {}; Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => { places[q.id] = 0; });
  assert.equal(Object.keys(places).length, 10);
  H.checkQuestions(lesson, places); H.checkBalance(lesson);
  assert.deepEqual([S.hook.options.length, S.hook.answer], [3, 0]);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /laser vào mắt.*nhìn thẳng Mặt Trời/);
});

test('old model functions still give the same values', () => {
  const m = model();
  near(m.criticalAngle(1.5, 1), 41.81, 0.05); near(m.criticalAngle(1.333, 1), 48.61, 0.05); assert.equal(m.criticalAngle(1, 1.333), null);
  near(m.refractAngle(30, 1.333, 1).r, 41.8, 0.1); assert.equal(m.refractAngle(60, 1.333, 1).tir, true); assert.equal(m.refractAngle(60, 1.333, 1).r, null);
  assert.equal(m.refractAngle(85, 1, 1.333).tir, false); assert.ok(m.refractAngle(85, 1, 1.333).r < 85);
});

test('answers worked out again from the numbers of the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), opt = (id, i) => H.numbersIn(Q[id].options[i].text[l]);
    let g = n('p9tr-p1'); assert.deepEqual(g.slice(0, 2), [1.33, 1.5]); assert.ok(g[0] < g[1], 'no critical angle this way');
    near(g[0] / g[1], 0.89, 0.005); near(asin(g[0] / g[1]), 62.5, 0.05); assert.ok(1.5 / 1.33 > 1); near(Math.acos(1.33 / 1.5) / DEG, 27.5, 0.05); near(asin(1 / 1.33), 48.8, 0.06);
    g = n('p9tr-p2'); assert.deepEqual(g, [1.6, 1.33]);
    [g[1] / g[0], g[0] / g[1], 1 / g[0], 1 / g[1]].forEach((v, i) => near(opt('p9tr-p2', i)[0], v, 0.0051));
    near(asin(1.33 / 1.6), 56, 0.5);
    g = n('p9tr-p4'); assert.deepEqual(g, [1.48, 1.46]); near(g[1] / g[0], 0.986, 0.0006); assert.match(Q['p9tr-p4'].options[0].text[l], /A.*B/);
    near(asin(1 / 1.33), 49, 0.5);   // p5 explain
    g = n('p9tr-a3'); assert.deepEqual(g, [1.5, 45, 42, 0.67]); near(1 / g[0], g[3], 0.005); near(sin(42), 0.67, 0.005); assert.ok(g[1] > asin(1 / g[0]));
  });
  /* rainbow (a4): inside a round drop the angle at the back never reaches the critical angle */
  for (let i = 0; i < 90; i++) assert.ok(asin(sin(i) / 1.333) < asin(1 / 1.333));
  assert.doesNotMatch(Q['p9tr-a4'].model.vi + JSON.stringify(Q['p9tr-a4'].points), /toàn phần|total/); assert.match(Q['p9tr-a4'].explain.vi, /một phần/);
  assert.ok(N.red < N.green && N.green < N.violet);
});

test('flat-boundary pictures obey Snell\'s law', () => {
  const c = chains[0].items;
  near(fromNormal(kind(S.hook.figure.svg, 'incident')[0]), 65, 0.1); assert.ok(65 > asin(1 / N.water)); assert.equal(rays(S.hook.figure.svg).length, 1, 'the hook does not show the result');
  const inc = kind(c[0].svg, 'incident'), ref = kind(c[0].svg, 'refracted'); assert.deepEqual([inc.length, ref.length], [3, 3]);
  inc.forEach((r, k) => { near(fromNormal(r), [15, 30, 45][k], 0.1); near(sin(fromNormal(ref[k])), N.water * sin(fromNormal(r)), 0.003); });
  near(fromNormal(kind(c[1].svg, 'incident')[0]), asin(1 / N.water), 0.1); near(fromNormal(kind(c[1].svg, 'refracted')[0]), 90, 0.01);
  near(fromNormal(kind(c[2].svg, 'incident')[0]), 60, 0.1); near(fromNormal(kind(c[2].svg, 'reflected')[0]), 60, 0.1); assert.equal(kind(c[2].svg, 'refracted').length, 0);
  kind(c[3].svg, 'incident').forEach((r, k) => { const want = asin(1 / [N.water, N.diamond][k]); near(fromNormal(r), want, 0.1); assert.ok(H.numbersIn(H.svgWords(c[3].svg, 'vi')).includes(Math.round(want * 10) / 10)); });
  const a = kind(c[4].svg, 'incident'), b = kind(c[4].svg, 'refracted');
  near(sin(fromNormal(a[0])), N.water * sin(fromNormal(b[0])), 0.003); near(N.water * sin(fromNormal(a[1])), sin(fromNormal(b[1])), 0.003); assert.ok(fromNormal(a[1]) < asin(1 / N.water));
  [chains[1].items[0].svg, S.summary.keyPoints[2].svg].forEach((s) => kind(s, 'fibre').forEach((r) => { near(fromNormal(r), 75, 0.2); assert.ok(fromNormal(r) > asin(1.4 / 1.49)); }));
  near(fromNormal(kind(Q['p9tr-p5'].figure.svg, 'incident')[0]), 88, 0.1); assert.equal(rays(Q['p9tr-p5'].figure.svg).length, 1);
  /* summary: 60 from air, 35 and 60 from water */
  const si = kind(S.summary.figure.svg, 'incident'), sr = kind(S.summary.figure.svg, 'refracted'); assert.equal(si.length, 3); assert.equal(sr.length, 2);
  near(sin(fromNormal(si[0])), N.water * sin(fromNormal(sr[0])), 0.004); near(N.water * sin(fromNormal(si[1])), sin(fromNormal(sr[1])), 0.004); assert.ok(fromNormal(si[2]) > asin(1 / N.water));
  /* mirage: the ray comes down, is lowest in the hot air, and goes up */
  const p = chains[1].items[1].svg.match(/class="mirage"[^>]*points="([^"]+)"|points="([^"]+)" fill="none" stroke="#1d4ed8"/), y = (p[1] || p[2]).split(' ').map((s) => +s.split(',')[1]), low = y.indexOf(Math.max(...y));
  assert.ok(low > 0 && low < y.length - 1 && y[low] > 160 && y[low] < 188);
});

test('prism pictures: Snell at both faces, bent toward the base, red least, violet most', () => {
  const c = chains[2].items, three = (svg, col) => ['0', '1', '2'].map((k) => rays(svg).filter((r) => r.kind === 'prism' && r.part === k && (k === '0' || !col || r.color === col))[0]);
  near(checkPath(c[0].svg, three(c[0].svg), N.red, 1, 'mono red'), 35.3, 0.3);
  const red = checkPath(c[2].svg, three(c[2].svg, '#dc2626'), N.red), vio = checkPath(c[2].svg, three(c[2].svg, '#7c3aed'), N.violet); assert.ok(vio > red + 3 && red > 0);
  checkPath(c[3].svg, three(c[3].svg), N.green);
  const index = [1.72085, 1.72309, 1.72803, 1.7343, 1.74648, 1.76198, 1.77579];
  [c[1].svg, S.summary.keyPoints[3].svg, S.summary.figure.svg].forEach((svg, w) => {
    const out = rays(svg).filter((r) => r.part === '2'), inn = rays(svg).filter((r) => r.part === '1'), first = rays(svg).filter((r) => r.part === '0')[0];
    assert.equal(out.length, 7, 'seven colours'); const turn = out.map((r, i) => checkPath(svg, [first, inn[i], r], index[i], 1, 'band ' + w));
    turn.slice(1).forEach((t, i) => { assert.ok(t > turn[i]); assert.ok(out[i + 1].b[1] > out[i].b[1], 'order on the screen, base down'); });
  });
  /* c1: base at the top, no result drawn */
  const f = Q['p9tr-c1'].figure.svg, g = glass(f); assert.equal(rays(f).length, 1); assert.equal(g[1][1], g[2][1]); assert.ok(g[0][1] > g[1][1]);
  const m = model(), flip = (n) => m.trace({ A: 40, h: 130, x: 165, y: 125, L: 120, X: 310, down: true, n }).pts[3][1]; assert.ok(flip(N.violet) < flip(N.red) && flip(N.red) < 125, 'violet is highest');
  /* a3: right isosceles prism, straight in, 45 degrees at the long face */
  const h = Q['p9tr-a3'].figure.svg, k = glass(h), e = rays(h); assert.equal(k[1][1] - k[0][1], k[2][0] - k[1][0]);
  near(atFace(e[0], e[0].b, k), 0, 0.01); near(atFace(e[1], e[1].b, k), 45, 0.01); assert.equal(e.length, 2);
});

/* ---------- widget ---------- */
const RIGHT = { tir: [1, 0, 0, 2, 2, 1], prism: [2, 0, 0, 1, 1, 2] }, TASK = { tir: 'p9tr-t1', prism: 'p9tr-t2' };
function press(w, role, v) { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b && w.shown(b), role + v); b.dispatch('click'); return b; }
function go(w, part, i, pick) { press(w, part + '-case', i); press(w, part + '-pick', pick === undefined ? RIGHT[part][i] : pick); }

test('widget: cases follow from Snell\'s law, traced rays are true', () => {
  const m = model();
  m.TIR.forEach((c, i) => {
    const s = m.N[c.from] * sin(c.i) / m.N[c.to], want = s > 1 ? 'none' : asin(s) > c.i ? 'far' : 'near';
    assert.equal(c.options[RIGHT.tir[i]], want); assert.equal(c.answer, RIGHT.tir[i]);
    const w = H.mount(); press(w, 'tir-case', i); assert.equal(rays(w.svg()).length, 1, 'only the incident ray before the guess'); assert.doesNotMatch(w.says('vi'), /không có tia khúc xạ|Vậy r/);
    press(w, 'tir-pick', 0); const v = w.svg(), inc = fromNormal(kind(v, 'incident')[0]), out = kind(v, 'refracted');
    near(inc, c.i, 0.1); near(fromNormal(kind(v, 'reflected')[0]), c.i, 0.1); assert.equal(out.length, s > 1 ? 0 : 1);
    if (out.length) { near(sin(fromNormal(out[0])), s, 0.003); assert.ok(H.numbersIn(w.says('vi')).includes(Math.round(asin(s)))); }
  });
  const turn = m.PRISM.map((c, i) => {
    const w = H.mount(); press(w, 'mode', 'prism'); press(w, 'prism-case', i); assert.equal(rays(w.svg()).length, 1);
    press(w, 'prism-pick', 0); const v = w.svg(), now = kind(v, 'now'), old = kind(v, 'before'); assert.equal(now.length, 3); assert.equal(old.length, c.ref ? 3 : 0);
    if (old.length) near(heading(old[2]), 35.3, 0.2);
    if (i === 4) return heading(now[2]);   // another glass shape than the dashed ray: checked just below
    return checkPath(v, now, i === 2 ? N.violet : N.red, i === 5 ? N.water : 1, 'case ' + (i + 1));
  });
  near(turn[1], -turn[0], 0.1); assert.ok(turn[0] > 30 && turn[2] > turn[0] + 3); near(turn[3], 0, 0.1); assert.ok(turn[4] < turn[0] / 2 && turn[5] < turn[0] / 2 && turn[5] > 0);
  const t = asin(N.red * sin(20 - asin(sin(10) / N.red))) - 10; near(turn[4], t, 0.1);
  [0, 1, 3].forEach((i) => { const y = m.trace(m.PRISM[i].o).pts[3][1], near3 = [38, 125, 212].map((s) => Math.abs(s - y)); assert.equal(near3.indexOf(Math.min(...near3)), RIGHT.prism[i]); });
});

test('widget: nothing done at the start; the tasks are done as their texts say', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /ngay lần đầu 4 số/); assert.match(t.text.en, /4 numbers right on the first guess/); });
  Object.keys(RIGHT).forEach((part) => {
    const w = H.mount(); assert.deepEqual(w.calls, []); press(w, 'mode', part); assert.deepEqual(w.calls, []);
    [0, 1, 2].forEach((i) => go(w, part, i)); go(w, part, 0); assert.deepEqual(w.calls, [], 'the same case does not count twice');
    go(w, part, 5); assert.deepEqual(w.calls, [TASK[part]]);
  });
});

test('widget: a miss locks the case until a new one is right; all missed opens all; never stuck', () => {
  Object.keys(RIGHT).forEach((part) => {
    const w = H.mount(); press(w, 'mode', part); const R = RIGHT[part], bad = (i) => (R[i] + 1) % 3;
    go(w, part, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, part + '-pick', R[0]); go(w, part, 0); assert.match(w.says('vi'), /để sau/);
    go(w, part, 1); assert.match(w.says('vi'), /đã mở lại/); go(w, part, 2); go(w, part, 3); assert.deepEqual(w.calls, []); go(w, part, 0); assert.deepEqual(w.calls, [TASK[part]]);
    const x = H.mount(); press(x, 'mode', part); for (let i = 0; i < 6; i++) go(x, part, i, bad(i));
    assert.match(x.says('vi'), /đoán lại tất cả/); assert.deepEqual(x.calls, []); [2, 3, 4, 5].forEach((i) => go(x, part, i)); assert.deepEqual(x.calls, [TASK[part]]);
  });
  /* negative: a file that never locks lets a second guess count */
  const y = H.mount((s) => s.replace('lock[id] = true;', '')); go(y, 'tir', 0, 0); press(y, 'tir-pick', 1); [1, 2, 3].forEach((i) => go(y, 'tir', i)); assert.deepEqual(y.calls, ['p9tr-t1']);
});

test('widget: one place, one meaning, a rhythm or every button once does not finish a task', () => {
  const m = model();
  Object.keys(RIGHT).forEach((part) => {
    const plays = []; [0, 1, 2].forEach((s) => [0, 1, 2].forEach((d) => plays.push((i) => (s + d * i) % 3)));
    if (part === 'tir') ['none', 'near', 'far'].forEach((k) => plays.push((i) => m.TIR[i].options.indexOf(k)));
    plays.forEach((f, k) => { const w = H.mount(); press(w, 'mode', part); for (let i = 0; i < 6; i++) go(w, part, i, f(i)); assert.deepEqual(w.calls, [], part + ' play ' + k); });
    [0, 1, 2].forEach((p) => { const w = H.mount(); press(w, 'mode', part); for (let i = 0; i < 24; i++) go(w, part, i % 6, p); assert.deepEqual(w.calls, [], part + ' always ' + p); });
  });
  const w = H.mount(), before = w.buttons(); before.forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  go(w, 'prism', 0); assert.ok(w.buttons().every((b, i) => b === before[i]), 'buttons are made once');
});

function states() {
  const out = [];
  Object.keys(RIGHT).forEach((part) => { for (let i = 0; i < 6; i++) for (const p of [null, 0, 1, 2]) {
    const w = H.mount(); press(w, 'mode', part); press(w, part + '-case', i); if (p !== null) press(w, part + '-pick', p);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  } });
  return out;
}
test('rule 91 on every figure and widget picture; no answer seen before its question', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), st = states(); assert.ok(figs.length >= 23);
  figs.forEach((f) => H.checkRule91Svg(f[1], f[0])); st.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
  H.checkSeenBefore(lesson, st, 'p9tr-c1');
});

test('the browser driver presses the right buttons', () => {
  const f = path.join(__dirname, 'e2e', 'drivers-9z-' + ID + '.js'); if (!fs.existsSync(f)) return;   // merged into drivers-9.js later
  const s = fs.readFileSync(f, 'utf8'); assert.ok(s.includes('TIR = [' + RIGHT.tir.slice(0, 4).join(', ')) && s.includes('PRISM = [' + RIGHT.prism.slice(0, 4).join(', ')));
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = model(), games = [['tir', Array.from(m.TIR, (c) => c.answer), 3, m.NEED], ['prism', Array.from(m.PRISM, (c) => c.answer), 3, m.NEED]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([2, 0, 0, 1, 2, 1], 3) >= 4, 'negative: the old places can be beaten');
});
