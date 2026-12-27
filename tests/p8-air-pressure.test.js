'use strict';
/* p8-air-pressure: forces recomputed, heights checked against the standard atmosphere, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-air-pressure';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
/* Numbers use no-break spaces so a value never splits across lines; the rules below read them as plain spaces. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/air-lab'].model, plainCopy = (x) => JSON.parse(JSON.stringify(x));
const PLACES = { 'p8ap-c1': 1, 'p8ap-c2': 0, 'p8ap-p2': 2, 'p8ap-p3': 0, 'p8ap-p4': 1, 'p8ap-p6': 2, 'p8ap-a1': 0, 'p8ap-a2': 2 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const N = (id, l) => H.numbersIn(Q[id].prompt[l]);
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' / ' + b);
/** kPa at h km: standard atmosphere, first layer (the source is named at the top of lesson.js). */
const kPa = (h) => 101.325 * (1 - 6.5 * h / 288.15) ** 5.2559;

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['p8ap-c1', 'p8ap-c2', 'p8ap-p1', 'p8ap-p2', 'p8ap-p3', 'p8ap-p4', 'p8ap-p5', 'p8ap-p6', 'p8ap-a1', 'p8ap-a2', 'p8ap-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(callouts('myth').length, 2); assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-fluid-pressure', 'p8-pressure']);
});

test('numbers: every answer worked out again from its prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const [area, push, elephant] = N('p8ap-p1', l); assert.deepEqual([area, push, elephant], [12, 100000, 40000]); assert.equal(area * push / elephant, Q['p8ap-p1'].answer);
    const [inside, outside, win] = N('p8ap-p5', l); near((inside - outside) * win, Q['p8ap-p5'].answer, 1e-6);
    near(inside * win, Q['p8ap-p5'].commonErrors[0].value, 1e-6); near((inside + outside) * win, Q['p8ap-p5'].commonErrors[1].value, 1e-6);
    const [p0, h, p2, drop, far, guess] = [101, 2, 79, 22, 8, 13]; assert.deepEqual([...new Set(N('p8ap-p3', l))].sort((a, b) => a - b), [2, 8, 13, 22, 79, 101]); assert.equal(p0 - p2, drop); assert.equal(p0 - drop * far / h, guess);
  });
  near(kPa(2), 79, 1); assert.ok(kPa(8) > 2 * 13, 'the real value is clearly above the straight line'); assert.match(Q['p8ap-p3'].explain.vi, /khoảng 36 kPa/); near(kPa(8), 36, 0.6);
  /* p2: pressure in Pa from 76 cm of mercury does not depend on the base; hook: force on a ball 50 cm wide */
  [1, 2].forEach((cm2) => { const m2 = cm2 / 1e4, f = 101325 * m2; near(f / (m2 * 13595 * 9.81), 0.76, 0.002); });
  near(101325 * Math.PI * 0.25 ** 2, 20000, 200); assert.match(S.hook.reveal.vi, /20 000 N/);
  near(101325 / 9810, 10.3, 0.1); near(1.2e5 * 100 / 1e5 / 1.2e3, 0.1, 1e-9);
  /* a1: 60 m at 1.5 km is a change of the size weather makes */
  const step = kPa(1.5) - kPa(1.56); assert.ok(step > 0.4 && step < 1);
});
test('pictures: columns, curve and jars recomputed from the drawing', () => {
  const all = H.allSvgs(S).map((f) => f[1]).join(''), rects = (svg, cls, key) => [...svg.matchAll(new RegExp('y="([\\d.]+)" width="[\\d.]+" height="([\\d.]+)"[^>]*class="' + cls + '" data-' + key + '="([\\d.]+)"', 'g'))].map((m) => m.slice(1).map(Number));
  const merc = rects(all, 'mercury', 'cm'); assert.ok(merc.length >= 3); merc.forEach((m) => { assert.equal(m[1], 2 * m[2]); assert.equal(m[2], 76); });
  const cols = rects(chains[2][1].svg, 'col', 'm'); assert.deepEqual(cols.map((c) => c[2]), [10.3, 0.76]); cols.forEach((c) => { near(c[1] / c[2], 20, 0.05); near(c[0] + c[1], 236, 0.05); });
  const pts = [...chains[3][1].svg.matchAll(/class="pt" data-km="(\d+)" data-kpa="(\d+)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)); assert.equal(pts.length, 4);
  pts.forEach((p) => { near(kPa(p[0]), p[1], 0.5); near(p[2], 60 + 56 * p[0], 0.1); near(p[3], 220 - 1.6 * p[1], 0.1); });
  const deg = (svg) => [...svg.matchAll(/class="needle" data-deg="(\d+)"/g)].map((m) => Number(m[1]));   // clockwise = more
  [chains[3][2].svg, chains[4][2].svg].forEach((s) => { const d = deg(s); assert.equal(d.length, 2); assert.ok(d[0] < d[1]); });
  assert.deepEqual([...Q['p8ap-a3'].figure.svg.matchAll(/data-bump="(-?\d+)"/g)].map((m) => Number(m[1]) > 0), [true, false], 'A dips, B bulges');
  assert.doesNotMatch(Q['p8ap-p3'].figure.svg, />36</); assert.match(Q['p8ap-p2'].figure.svg, />\?</);
});
test('safety, honest limits, sources, nothing of other lessons or later grades', () => {
  const w = callouts('warning'); assert.equal(w.length, 1); assert.match(w[0].text.vi, /không đun hay hút khí khỏi chai, lon, lọ đậy kín.*Thuỷ ngân rất độc/); assert.match(w[0].text.en, /Never heat sealed bottles.*Mercury is very toxic/);
  assert.match(Q['p8ap-a3'].points[2].vi, /Không nếm, không ăn, báo người lớn/); assert.match(S.apply.mission.vi, /ngăn mát/); assert.doesNotMatch(S.apply.mission.vi, /đun|nước sôi|nước nóng|hút/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /ống hút (nước|sữa)|giác mút|màng nhĩ|ù tai|thuỷ lực|bình xịt|đệm khí|p = d|10 000 N\/m³|Chính xác!/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2600);
  ['noaa.gov', 'grc.nasa.gov', 'ksb.com', 'Magdeburg_hemispheres', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [2, 1, 1, 0, 0, 2]], TASKS = ['p8ap-t1', 'p8ap-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the two pressures and from the two heights', () => {
  model.SHEETS.forEach((c, i) => { const a = c.a === 'open' ? 100 : c.a, b = c.b === 'open' ? 100 : c.b; assert.equal(c.order.indexOf(a > b ? 'B' : a < b ? 'A' : 'flat'), OK[0][i], c.id); });
  model.PLACES.forEach((c, i) => { const [a, b] = [c.a[2], c.b[2]]; assert.equal(c.order.indexOf(a < b ? 'A' : a > b ? 'B' : 'same'), OK[1][i], c.id);
    assert.equal(Math.sign(c.a[1] - c.b[1]), Math.sign(b - a) || 0, c.id + ': drawn higher = higher');
    ['vi', 'en'].forEach((l) => H.numbersIn(c.ask[l]).forEach((n) => assert.ok([a, b].map(Math.abs).includes(n), c.id + ' ' + n))); });
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g);
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      if (g === 0) { assert.match(w.svg(), /data-to="flat"/); assert.deepEqual([...w.svg().matchAll(/class="gas" data-n="(\d+)"/g)].map((m) => 10 * m[1]), [c.a, c.b].map((v) => (v === 'open' ? 100 : v))); } else assert.doesNotMatch(w.svg(), /class="push"/);
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.ok(w.says('vi').includes(c.why.vi));
      if (g === 0) assert.ok(s.includes('data-to="' + model.bulge(c) + '"'), c.id);
      else { const L = [...s.matchAll(/data-len="(\d+)"/g)].map((m) => Number(m[1])); assert.equal(Math.sign(L[0] - L[1]), { A: 1, B: -1, same: 0 }[model.larger(c)], c.id); }
    });
  });
});
test('widget: tasks as written; a wrong guess waits for a new right one, never gets stuck', () => {
  S.explore.tasks.slice(0, 2).forEach((t, g) => { assert.match(t.text.vi, /đoán đúng ngay lần đầu 4/); assert.ok(t.text.vi.includes(model.GAMES[g].name.vi) && t.text.en.includes(model.GAMES[g].name.en)); });
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    let w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, ok[i])); play(w, g, 0, ok[0]); assert.deepEqual(w.calls, []); play(w, g, 3, ok[3]); assert.deepEqual(done(w), [TASKS[g]]);
    w = open(g); play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); play(w, g, 0, ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, 'case' + g, 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, 'case' + g, 0).getAttribute('data-mark'), '');
    w = open(g); ok.forEach((_, i) => play(w, g, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(w.calls, []);
    const before = w.buttons(); ok.forEach((p, i) => play(w, g, i, p)); assert.deepEqual(done(w), [TASKS[g]]); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  [0, 1].forEach((g) => {
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, 'case' + g, i); all.forEach((p) => press(w, 'pick' + g, p)); }); assert.deepEqual(w.calls, []); });
    const list = model.GAMES[g].list; list[0].order.forEach((k) => { const w = open(g); list.forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); });
  });
  const w = open(0, (s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(w, 'case0', i); [0, 1, 2].forEach((p) => press(w, 'pick0', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < model.NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'case' + g, i); snap(); press(w, 'pick' + g, p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 24);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('nothing seen before its question; what later questions ask stays out of the learning part', () => {
  H.checkSeenBefore(lesson, states(), 'p8ap-p4');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/mặt bàn|table|gói bánh|snack|voi\b|elephant|giếng|\bwell\b|bơm chìm|máy bay|plane|gạo|\brice|máy đo độ cao|altimeter|chai nhựa|plastic bottle|\bmứt|\bjam|13 kPa|36 kPa/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.values(Q).filter((x) => x.options).forEach((x) => x.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(x, l))), x.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 18, x.id); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
