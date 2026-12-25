'use strict';
/* m9-inscribed-angles: the pictures measured from their coordinates, the answers worked out again, the widget played by real presses. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm9-inscribed-angles';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), S = lesson.steps, Q = H.questions(lesson);
const LANGS = ['vi', 'en'];

/* ---------- measuring: a point is [x, y] ---------- */
const near = (a, b, eps, m) => assert.ok(Math.abs(a - b) <= eps, (m || '') + ' ' + a + ' vs ' + b);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const angle = (a, v, b) => { const p = [a[0] - v[0], a[1] - v[1]], s = [b[0] - v[0], b[1] - v[1]]; return Math.acos(Math.max(-1, Math.min(1, (p[0] * s[0] + p[1] * s[1]) / Math.hypot(...p) / Math.hypot(...s)))) * 180 / Math.PI; };
const pts = (s) => s.trim().split(/\s+/).map((p) => p.split(',').map(Number));
const sides = (svg, cls) => Array.from(svg.matchAll(new RegExp('<polyline class="' + cls + '" points="([^"]+)"', 'g')), (m) => pts(m[1]));
const line = (svg, cls) => { const t = svg.match(new RegExp('<line class="' + cls + '"[^>]*>'))[0]; return [[H.num(t, 'x1'), H.num(t, 'y1')], [H.num(t, 'x2'), H.num(t, 'y2')]]; };
const rings = (svg) => Array.from(svg.matchAll(/<circle class="ring"[^>]*>/g), (m) => ({ c: [H.num(m[0], 'cx'), H.num(m[0], 'cy')], r: H.num(m[0], 'r') }));
const onRing = (p, k) => Math.abs(dist(p, k.c) - k.r) < 0.03;
/** Drawn arcs: size in degrees from the path flags, and the point in the middle. */
const arcs = (svg) => Array.from(svg.matchAll(/<path class="arc" d="M([\d.]+),([\d.]+) A([\d.]+),[\d.]+ 0 ([01]) ([01]) ([\d.]+),([\d.]+)"/g), (m) => {
  const n = m.slice(1).map(Number), a = [n[0], n[1]], b = [n[5], n[6]], k = rings(svg).find((x) => Math.abs(dist(a, x.c) - x.r) < 0.03 && Math.abs(dist(b, x.c) - x.r) < 0.03);
  assert.ok(k, 'the arc lies on a circle'); assert.equal(n[2], k.r); assert.equal(n[4], 0, 'counter-clockwise');
  const d = (p) => Math.atan2(k.c[1] - p[1], p[0] - k.c[0]) * 180 / Math.PI; let size = ((d(b) - d(a)) % 360 + 360) % 360; assert.equal(size > 180.01, n[3] === 1, 'large-arc flag');
  const mid = (d(a) + size / 2) * Math.PI / 180; return { a, b, size, k, mid: [k.c[0] + k.r * Math.cos(mid), k.c[1] - k.r * Math.sin(mid)] };
});
/** p is on the drawn arc (not at its ends). */
const covers = (arc, p) => { const d = (q) => Math.atan2(arc.k.c[1] - q[1], q[0] - arc.k.c[0]) * 180 / Math.PI, t = ((d(p) - d(arc.a)) % 360 + 360) % 360; return t > 0.1 && t < arc.size - 0.1; };
/** Every angle of class cls has its vertex and ends on the circle, is half of the arc, and the arc does not hold the vertex. */
function halfOf(svg, cls, i) {
  const s = sides(svg, cls)[i || 0], a = arcs(svg).find((x) => dist(x.a, s[0]) + dist(x.b, s[2]) < 0.05 || dist(x.a, s[2]) + dist(x.b, s[0]) < 0.05);
  assert.ok(a, 'an arc joins the ends'); s.forEach((p) => assert.ok(onRing(p, a.k))); near(angle(...s), a.size / 2, 0.05); assert.ok(!covers(a, s[1]), 'the arc is the one without the vertex'); return a;
}
const fig = (id) => Q[id].figure.svg;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);

test('checks kept from the first version: the model halves the arc wherever C is', () => {
  const m = H.mount().model;
  for (const arc of [40, 80, 120, 180]) for (const off of [-50, 0, 45]) { const g = m.geometry(arc, off), p = (z) => [z.x, z.y]; near(angle(p(g.a), p(g.c), p(g.b)), arc / 2, 0.02); assert.equal(g.angle, arc / 2); }
  assert.equal(m.angleForArc(220), 110);
});

test('hook and chain 7: three players on one circle through the posts, equal angles, E nearest a post, D in the middle', () => {
  [[S.hook.figure.svg, 'see'], [chain[6].svg, 'insc']].forEach(([svg, cls]) => {
    const p = sides(svg, cls), k = rings(svg)[0]; assert.equal(p.length, 3);
    p.forEach((s) => { s.forEach((z) => assert.ok(onRing(z, k))); near(angle(...s), 34, 0.05); });
    const [c, d, e] = p.map((s) => s[1]), A = p[0][0], B = p[0][2]; near(dist(d, A), dist(d, B), 0.03);
    assert.ok(dist(e, B) < Math.min(dist(c, A), dist(c, B), dist(d, A), dist(e, A)));
  });
  [0, 1, 2].forEach((i) => near(halfOf(chain[6].svg, 'insc', i).size, 68, 0.05));
  assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /\d|°|=/);
  assert.equal(S.hook.answer, 0);
});

test('chain and key point pictures: central and inscribed angles, the proof, the three cases, the semicircle', () => {
  let k = rings(chain[0].svg), c = sides(chain[0].svg, 'central')[0], n = sides(chain[0].svg, 'insc')[0];
  assert.deepEqual(c[1], k[0].c); assert.ok(onRing(c[0], k[0]) && onRing(c[2], k[0])); n.forEach((p) => assert.ok(onRing(p, k[1])));
  halfOf(chain[1].svg, 'insc'); halfOf(S.summary.keyPoints[0].svg, 'insc');
  [chain[2].svg, chain[3].svg].forEach((svg) => {
    const [A, C, B] = sides(svg, 'insc')[0], O = rings(svg)[0].c, r = line(svg, 'radius');
    near(angle(B, O, C), 180, 0.01, 'CB through O'); near(dist(O, A), dist(O, C), 0.02); near(dist(r[0], O) + dist(r[1], A), 0, 0.02);
    near(angle(O, A, C), angle(O, C, A), 0.02); near(angle(A, O, B), 2 * angle(A, C, B), 0.03);
  });
  halfOf(chain[3].svg, 'insc');
  const sp = chain[4].svg; k = rings(sp); const dm = Array.from(sp.matchAll(/<line class="diam"[^>]*>/g), (m) => [[H.num(m[0], 'x1'), H.num(m[0], 'y1')], [H.num(m[0], 'x2'), H.num(m[0], 'y2')]]);
  sides(sp, 'insc').forEach(([A, C, B], i) => {
    const D = dm[i][1], O = k[i].c; near(angle(C, O, D), 180, 0.01); [A, B, C, D].forEach((p) => assert.ok(onRing(p, k[i])));
    const a = angle(A, C, D), b = angle(D, C, B); near(angle(A, C, B), i ? Math.abs(a - b) : a + b, 0.02); near(angle(A, C, B), angle(A, O, B) / 2, 0.03);
  });
  [chain[5].svg, S.summary.keyPoints[1].svg].forEach((svg) => { const a = halfOf(svg, 'insc'); near(a.size, 80, 0.05); near(angle(...sides(svg, 'central')[0]), 80, 0.05); near(angle(...sides(svg, 'insc')[0]), 40, 0.05); });
  const sw = chain[7].svg; assert.ok(halfOf(sw, 'insc', 0).size < 180); assert.ok(halfOf(sw, 'insc', 1).size > 180);
  sides(chain[8].svg, 'insc').forEach((s, i) => { near(halfOf(chain[8].svg, 'insc', i).size, 180, 0.02); near(angle(...s), 90, 0.02); near(dist(s[0], s[2]), 2 * rings(chain[8].svg)[0].r, 0.02); });
  const map = S.summary.figure.svg; near(halfOf(map, 'insc').size, angle(...sides(map, 'central')[0]), 0.05);
  assert.throws(() => halfOf(chain[1].svg.replace(/points="[\d.]+/, 'points="150'), 'insc'), 'negative: a moved point is noticed');
});

test('check-vertex and vertex: only Picture 2 has its vertex on the circle; ray Cx touches the circle at C only', () => {
  const k = rings(fig('check-vertex')), s = sides(fig('check-vertex'), 'opt'), gap = s.map((x, i) => dist(x[1], k[i].c) - k[i].r);
  assert.ok(gap[0] < -15 && Math.abs(gap[1]) < 0.03 && gap[2] > 15); assert.ok(dist(s[0][1], k[0].c) > 15, 'not a central angle');
  s.forEach((x, i) => [x[0], x[2]].forEach((p) => assert.ok(onRing(p, k[i]))));
  assert.equal(H.right(Q['check-vertex'], 'vi'), 'Hình 2');
  const t = sides(fig('vertex'), 'touch')[0], r = rings(fig('vertex'))[0];
  assert.ok(onRing(t[0], r) && onRing(t[1], r)); near(angle(r.c, t[1], t[2]), 90, 0.02, 'tangent'); assert.ok(angle(t[0], t[1], r.c) > 10, 'CA misses O');
});

test('question pictures have the sizes of their prompts', () => {
  const clock = fig('same-arc'), k = rings(clock)[0], hour = (p) => ((90 - Math.atan2(k.c[1] - p[1], p[0] - k.c[0]) * 180 / Math.PI) / 30 + 24) % 12;
  const a = sides(clock, 'old')[0], b = sides(clock, 'new')[0];
  [[a, [1, 8, 3]], [b, [4, 8, 6]]].forEach(([s, h]) => { s.forEach((p, i) => { near(hour(p), h[i], 0.01); assert.ok(onRing(p, k)); }); near(angle(...s), 30, 0.03); });
  const half = fig('half'), hk = rings(half)[0]; near(angle(...sides(half, 'central')[0]), 96, 0.05); near(angle(...sides(half, 'insc')[0]), 48, 0.05); assert.deepEqual(sides(half, 'central')[0][1], hk.c); sides(half, 'insc')[0].forEach((p) => assert.ok(onRing(p, hk)));
  const mv = fig('m9-ia-whatif-move-vertex'), mk = rings(mv)[0], o = sides(mv, 'old')[0], n = sides(mv, 'new')[0];
  near(angle(o[0], mk.c, o[2]), 100, 0.05); near(angle(...o), 50, 0.05); near(angle(...n), 130, 0.05); [...o, ...n].forEach((p) => assert.ok(onRing(p, mk))); assert.doesNotMatch(mv, /130|260/);
  const st = fig('diameter'), sk = rings(st)[0], ab = line(st, 'ab'), ac = line(st, 'ac'), cb = line(st, 'cb');
  near(dist(...ab), 2 * sk.r, 0.01); near(dist(...ac) / dist(...ab), 7 / 25, 1e-3); near(dist(...cb) / dist(...ab), 24 / 25, 1e-3); assert.ok(onRing(ac[1], sk)); assert.doesNotMatch(st, /class="sq"/, 'the right angle is for the child to find');
  const room = fig('arc'), v = sides(room, 'view')[0], rk = rings(room)[0]; near(angle(...v), 65, 0.05); near(angle(v[0], rk.c, v[2]), 130, 0.05); v.forEach((p) => assert.ok(onRing(p, rk)));
  const sq = fig('m9-ia-apply-set-square'), qk = rings(sq)[0], p = pts(sq.match(/class="square" points="([^"]+)"/)[1]), e = line(sq, 'ab'), C = p[0];
  near(angle(p[1], C, p[2]), 90, 0.02); near(angle(e[0], C, e[1]), 90, 0.02); near(angle(e[0], qk.c, e[1]), 180, 0.05); [C, ...e].forEach((z) => assert.ok(onRing(z, qk)));
  /* the two wrong constructions really miss the centre by a visible amount */
  const L = dist(...e), foot = dist(C, e[0]) ** 2 / L, bis = L * dist(C, e[0]) / (dist(C, e[0]) + dist(C, e[1]));
  assert.ok(Math.abs(foot - L / 2) > 20 && Math.abs(bis - L / 2) > 15); assert.doesNotMatch(sq, />O</);
});

test('answers worked out again from the numbers of the prompts', () => {
  LANGS.forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.numbersIn(H.right(Q[id], l))[0], opts = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    let g = n('m9-ia-whatif-move-vertex'); assert.deepEqual(g, [100, 50]); assert.equal(g[0] / 2, g[1]); assert.equal(r('m9-ia-whatif-move-vertex'), (360 - g[0]) / 2); assert.deepEqual(opts('m9-ia-whatif-move-vertex'), [130, 50, 260]);
    g = n('diameter'); assert.deepEqual(g, [25, 7]); assert.equal(r('diameter'), Math.sqrt(25 * 25 - 49)); assert.deepEqual(opts('diameter'), [24, 25 - 7, Math.round(Math.hypot(25, 7))]);
    g = n('arc'); assert.deepEqual(g, [65]); assert.equal(r('arc'), Math.ceil(360 / (2 * g[0]))); assert.deepEqual(opts('arc'), [3, Math.ceil(360 / g[0]), Math.floor(360 / (2 * g[0]))]);
    assert.equal(n('major')[0] * 2, 248); assert.match(Q.major.explain[l], /248/); assert.ok(248 > 180);
    assert.deepEqual(n('half').filter((x) => x > 5), [48, 48, 24]); assert.equal(96 / 2, 48); assert.match(Q.half.explain[l], /96° (:|÷) 2 = 48°/);
    g = n('same-arc'); assert.deepEqual(g, [8, 1, 8, 3, 8, 4, 6]); assert.equal(3 - 1, 6 - 4);
  });
});

/* ===== Widget ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const pressAt = (w, k) => w.role('pick').all((x) => x.tag === 'button')[k].dispatch('click');
const model = () => H.mount().model, GID = ['move', 'kind'], TASKS = ['move', 'diameter'];
const answers = (g) => { const G = model().GAMES[g]; return Array.from(G.cases, (c) => c.order.indexOf(truth(g, c))); };
/** The answer measured from the finished picture, not taken from the lesson's own function. */
function truth(g, c) {
  const svg = '<svg viewBox="0 0 400 316">' + model().GAMES[g].draw(c, true) + '</svg>', now = angle(...sides(svg, 'new')[0]);
  if (g) return Math.abs(now - 90) < 0.05 ? 'right' : now < 90 ? 'acute' : 'obtuse';
  const old = angle(...sides(svg, 'old')[0]); return Math.abs(now - old) < 0.1 ? 'same' : now > old ? 'more' : 'less';
}
const guess = (w, i, k) => { press(w, 'case', i); pressAt(w, k); };

test('widget: every case is drawn with the angle and the arc that its words give', () => {
  const m = model();
  m.GAMES.forEach((G, g) => {
    G.cases.forEach((c) => {
      const svg = '<svg viewBox="0 0 400 316">' + G.draw(c, true) + '</svg>', why = H.numbersIn(G.why(c).vi), ask = H.numbersIn(G.ask(c).vi), now = angle(...sides(svg, 'new')[0]);
      assert.equal(G.answer(c), truth(g, c), c.id); near(now, why[why.length - 1], 0.05, c.id);
      assert.deepEqual(H.numbersIn(G.why(c).en), why); assert.deepEqual(H.numbersIn(G.ask(c).en), ask);
      if (g) { const a = halfOf(svg, 'new'); near(a.size, why[0], 0.05); if (ask.length) assert.ok(Math.abs(ask[0] - a.size) < 0.05 || Math.abs(360 - ask[0] - a.size) < 0.05); assert.match(G.ask(c).vi, c.arc === 180 ? /đi qua tâm O/ : a.size > 180 ? /C nằm trên cung nhỏ/ : /C nằm trên cung lớn/); }
      else {
        near(angle(...sides(svg, 'old')[0]), ask[0], 0.05); const v = sides(svg, 'new')[0][1], gap = dist(v, m.O) - m.R;
        if (c.see) assert.ok(c.to === 'in' ? gap < -15 : gap > 15); else { near(gap, 0, 0.03); assert.equal(halfOf(svg, 'new').size > 180, c.to === 'minor'); }
        assert.match(G.ask(c).vi, { in: /ở trong/, out: /ở ngoài/, major: /C′ trên cung lớn|vẫn trên cung lớn/, minor: /C′ trên cung nhỏ|vẫn trên cung nhỏ/ }[c.to]);
      }
      const shut = G.draw(c, false); assert.doesNotMatch(shut, /class="(arc|ang|sq)"/); if (!g) assert.equal(sides(shut, 'new').length, 0);
    });
    const t = G.cases.map((c) => truth(g, c)); new Set(t).forEach((v) => assert.equal(t.filter((x) => x === v).length, 2)); assert.equal(new Set(t).size, 3);
  });
});

test('widget: opens with nothing done; tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.doesNotMatch(w.says('vi'), /∠AC′B = /);
  S.explore.tasks.forEach((t, g) => { assert.match(t.text.vi, /ngay lần đầu ở 4 hình khác nhau/); LANGS.forEach((l) => assert.ok(t.text[l].includes(w.model.GAMES[g].name[l]))); });
  [0, 1].forEach((g) => {
    press(w, 'mode', GID[g]); const a = answers(g); for (let i = 0; i < 6; i++) press(w, 'case', i); assert.ok(!w.calls.includes(TASKS[g]), 'opening the cases does nothing');
    guess(w, 0, a[0]); pressAt(w, a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]); assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual([...new Set(w.calls)], TASKS);
});

test('widget: a miss waits for a NEW right case; all wrong finishes nothing and is never stuck; right ones stay', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g), no = (i) => (a[i] + 1) % 3; press(w, 'mode', GID[g]);
    guess(w, 0, no(0)); assert.match(w.says('vi'), /Chưa đúng\./); pressAt(w, a[0]); assert.match(w.says('vi'), /đang để sau/); guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', GID[g]); a.forEach((x, i) => guess(w, i, no(i))); assert.match(w.says('vi'), /mở lại cho con thử/); pressAt(w, a[5]); assert.match(w.says('vi'), /vừa xem kết quả/); assert.deepEqual(w.calls, []);
    guess(w, 0, a[0]); [1, 2, 3, 4, 5].forEach((i) => guess(w, i, no(i))); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok'); [1, 2, 3].forEach((i) => guess(w, i, a[i])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test('widget: one place, one word, every button once in order: nothing is finished', () => {
  [0, 1].forEach((g) => {
    const run = (pick) => { const w = H.mount(); press(w, 'mode', GID[g]); for (let k = 0; k < 24; k++) { press(w, 'case', k % 6); pick(w, k % 6); } assert.deepEqual(w.calls, []); };
    [0, 1, 2].forEach((p) => { run((w) => pressAt(w, p)); run((w, i) => pressAt(w, (i + p) % 3)); }); model().GAMES[g].cases[0].order.forEach((v) => run((w) => press(w, 'pick', v))); run((w) => [0, 1, 2].forEach((p) => pressAt(w, p)));
  });
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => { assert.ok(most(answers(g), 3) < model().NEED); const names = [...new Set(model().GAMES[g].cases.map((c) => truth(g, c)))]; assert.ok(most(Array.from(model().GAMES[g].cases, (c) => names.indexOf(truth(g, c))), 3) < model().NEED, 'words'); });
  assert.notDeepEqual(answers(0), answers(1)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test('widget: buttons are made once; negative: a file that never locks', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 1); press(w, 'mode', 'kind'); guess(w, 3, 0);
  assert.equal(w.buttons().length, before.length); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')), a = answers(0); [0, 1, 2, 3].forEach((i) => { guess(x, i, (a[i] + 1) % 3); guess(x, i, a[i]); }); assert.deepEqual(x.calls, ['move'], 'the lock is what stops a second try');
  const css = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-ia-w',([\s\S]*?)\);/)[1]; assert.match(css, /min-height:46px/); assert.doesNotMatch(css, /background|aria-pressed/);
});

function states() {
  const out = [];
  [0, 1].forEach((g) => { for (let i = 0; i < 6; i++) { const w = H.mount(), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); press(w, 'mode', GID[g]); press(w, 'case', i); snap(); pressAt(w, answers(g)[i]); snap(); } });
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 22); figs.forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('version, limits, places of the right options, balance, nothing seen before its question', () => {
  assert.equal(lesson.version, 7);
  const { KL } = load({ lessons: [ID] }); assert.equal(JSON.stringify(KL.validate.lesson(KL.lessons[ID])), '[]');
  const places = {}; Object.keys(Q).forEach((id) => { assert.equal(Q[id].type, 'mcq'); places[id] = 0; }); assert.equal(Object.keys(places).length, 9);
  H.checkQuestions(lesson, places); H.checkBalance(lesson);
  /* check-vertex offers three numbered pictures, so its own figure has to carry the name of each of them */
  H.checkSeenBefore(lesson, states(), 'm9-ia-whatif-move-vertex', null, /^(vi|en) check-vertex prints its own answer$/);
  LANGS.forEach((l) => {
    S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => { assert.ok(H.wordCount(b.text[l]) <= 45); assert.ok(b.text.vi.length <= 140, b.text.vi.length + ''); assert.equal(b.kind, 'myth'); });
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
  });
});

test('feedback: a wrong option never gives the answer away, a right one does not repeat the app\'s praise', () => {
  Object.values(Q).forEach((q) => LANGS.forEach((l) => q.options.forEach((o) => {
    const f = H.plain(o.feedback[l]);
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Correct)/); else assert.ok(!f.includes(H.plain(H.right(q, l))), q.id + ': ' + o.feedback[l]);
    assert.doesNotMatch(o.feedback[l], /!/);
  })));
});
