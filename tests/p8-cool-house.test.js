'use strict';
/* p8-cool-house: numbers worked out again from the prompts and the pictures, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-cool-house';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const clean = (x) => JSON.parse(JSON.stringify(x).replace(/\u00a0/g, ' '));   // no-break spaces read as spaces
const raw = H.readLesson(), lesson = clean(raw), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/heat-lab'].model;
const PLACES = { 'p8ma-c1': 1, 'p8ma-c2': 2, 'p8ma-p2': 0, 'p8ma-p3': 0, 'p8ma-p4': 2, 'p8ma-p6': 1, 'p8ma-a1': 1, 'p8ma-a2': 0 };
const callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const nums = (s) => H.numbersIn(H.svgWords(s, 'vi'));

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(clean(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['p8ma-c1', 'p8ma-c2', 'p8ma-p1', 'p8ma-p2', 'p8ma-p3', 'p8ma-p4', 'p8ma-p5', 'p8ma-p6', 'p8ma-a1', 'p8ma-a2', 'p8ma-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((i) => 'p8ma-r' + i));
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-heat-transfer', 'b8-skin-temperature']);
  assert.ok(lesson.videos.every((v) => /watch\?v=[\w-]{11}$/.test(v.url)));
});
test('every question sits under the skill it measures', () => {
  const by = Object.fromEntries(KL.skillMap ? Object.values(KL.skillMap).filter(Array.isArray).flat().filter((s) => s.lesson === ID).map((s) => [s.id, s.qs]) : []);
  if (!Object.keys(by).length) { const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8'); all(src, new RegExp("(S\\('[^']+', '" + ID + "'.*)", 'g')).forEach((l) => { by[l.match(/S\('([^']+)/)[1]] = l.match(/'(p8ma-[^']+)'\)/)[1].split(' '); }); }
  assert.deepEqual([...by['p8-ch-path']], ['p8ma-c1', 'p8ma-p1', 'p8ma-p2', 'p8ma-p3', 'p8ma-a1']);
  assert.deepEqual([...by['p8-ch-fix']], ['p8ma-c2', 'p8ma-p4', 'p8ma-p5', 'p8ma-p6', 'p8ma-a2', 'p8ma-a3']);
});
test('numbers and units never split across lines in Vietnamese', () => {
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { assert.doesNotMatch(o.vi, /\d (?:\d{3}(?!\d)|(?:°C|m²|m|J|giờ|lần)(?![\wà-ỹ]))/, o.vi); return; }
    Object.values(o).forEach(walk);
  })(raw);
});
test('p1: heat of the whole roof against the whole wall', () => {
  const x = Q['p8ma-p1'], [roof, wall] = [800 * 50, 160 * 25];
  assert.match(x.prompt.vi, /mái nhận 800 J.*tường nhận 160 J.*Mái rộng 50 m², tường rộng 25 m²/); assert.match(x.prompt.en, /800 J.*160 J.*50 m².*25 m²/);
  assert.equal(roof / wall, x.answer); assert.deepEqual(x.commonErrors.map((e) => e.value), [800 / 160, 50 / 25]);
  assert.ok(x.explain.vi.includes('40 000 J') && x.explain.vi.includes('4 000 J')); assert.deepEqual(nums(x.figure.svg), [50, 800, 25, 160]);
});
test('p4: rays drawn at 70° and 33° decide which time the eave works', () => {
  const s = Q['p8ma-p4'].figure.svg, edge = [206, 88], glassX = 274, top = 97, bottom = 181;
  assert.ok(s.includes('x="206" y="76" width="134" height="12"') && s.includes('x="270" y="97" width="8" height="84"'));
  const drawn = [...s.matchAll(/d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^"]*" fill="none" stroke="#f59e0b"/g)].map((m) => m.slice(1).map(Number)).map(([a, b, c, d]) => Math.atan2(d - b, c - a) * 180 / Math.PI);
  assert.deepEqual(drawn.map(Math.round), [70, 33]);
  const shade = drawn.map((a) => (edge[1] + (glassX - edge[0]) * Math.tan(a * Math.PI / 180) - top) / (bottom - top));
  assert.ok(shade[0] >= 0.95, 'steep: ' + shade[0]); assert.ok(shade[1] < 0.5, 'low: ' + shade[1]);
});
test('p5: the graph gives the first hour when it is cooler outside', () => {
  const s = Q['p8ma-p5'].figure.svg, T = (y) => 29 + (224 - y) / 20;
  const out = [...s.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="6"/g)].map((m) => [+m[1], T(+m[2])]), inn = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="12" height="12"/g)].map((m) => [+m[1] + 6, T(+m[2] + 6)]);
  assert.equal(out.length, 6); assert.equal(inn.length, 6); out.forEach((p, i) => assert.equal(p[0], inn[i][0]));
  const labels = [...s.matchAll(/<text x="([\d.]+)"[^>]* y="252"[^>]*>(\d+)</g)].map((m) => [+m[1], +m[2]]); assert.deepEqual(labels.map((l) => l[0]), out.map((p) => p[0]));
  const at = out.findIndex((p, i) => p[1] < inn[i][1]); assert.equal(labels[at][1], Q['p8ma-p5'].answer);
  assert.ok(out.slice(at).every((p, i) => p[1] < inn[at + i][1])); assert.deepEqual([out[at - 1][1], inn[at - 1][1], out[at][1], inn[at][1]], [35, 34, 32, 33]);
  assert.match(Q['p8ma-p5'].explain.vi, /35 °C, trong nhà 34 °C.*32 °C, trong nhà 33 °C/);
  assert.equal(out[1][1], 37);
});
test('a1, a2, a3: tables and pictures carry the numbers used in the feedback', () => {
  const f = nums(Q['p8ma-a1'].figure.svg); assert.deepEqual(f, [62, 33, 50, 41, 36, 34]);
  const gain = [f[1], f[3], f[5]].map((t) => t - 32); assert.equal(gain.indexOf(Math.max(...gain)), 1); assert.equal(gain[1], 9); assert.equal([f[0], f[2], f[4]].indexOf(Math.max(f[0], f[2], f[4])), 0, 'the hottest outer face is a trap');
  const g = nums(Q['p8ma-a2'].figure.svg); assert.deepEqual(g, [38, 34, 32, 33]); assert.equal(g[0] - g[1], 4); assert.equal(g[3] - g[2], 1); assert.ok(g[3] < g[1], 'the naive reading picks the other house');
  assert.deepEqual(nums(Q['p8ma-a3'].figure.svg), [42, 41]); assert.match(Q['p8ma-a3'].points[2].vi, /gọi 115 ngay/);
});
test('safety and sources', () => {
  const w = callouts('warning').map((b) => b.text.vi); assert.equal(w.length, 2); assert.equal(callouts('myth').length, 1);
  assert.match(w[0], /không trèo lên mái.*thợ và người lớn/); assert.match(w[1], /Trên 40 °C, quạt làm người nóng thêm.*gọi 115 ngay/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5000);
  ['climate-change-heat-and-health', 'heatwaves-how-to-stay-cool', 'znews.vn', 'libretexts.org', 'greenbuildingadvisor.com', 'Radiant_barrier', 'energystar.gov', 'epa.gov', 'psu.edu', 'Stack_effect', 'popsci.com', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Widget ===== */
const OK = [[1, 0, 0, 2, 2, 1], [0, 2, 2, 1, 1, 0]], TASKS = ['p8ma-t1', 'p8ma-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the temperatures and from the way heat travels', () => {
  model.HOURS.forEach((c, i) => assert.equal(c.order.indexOf(!c.open || c.out === c.in ? 'same' : c.out < c.in ? 'cool' : 'hot'), OK[1][i], c.id));
  const way = { door: 'conv', tin: 'cond', glass: 'rad', head: 'rad', vent: 'conv', wall: 'cond' };
  model.ROADS.forEach((c, i) => { assert.equal(c.end, way[c.id]); assert.equal(c.order.indexOf(c.end), OK[0][i], c.id); });
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g), re = /data-(?:way|end)="(\w+)"/g;
    model.GAMES[g].list.forEach((c, i) => { press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.equal(all(w.svg(), re).length, 0); });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => { play(w, g, i, OK[g][i]); assert.ok(w.says('vi').includes(c.why.vi)); assert.deepEqual(all(w.svg(), re), [c.order[OK[g][i]]]); });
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
    [[0, 1, 2], [2, 1, 0]].forEach((seq) => { const w = open(g); OK[g].forEach((_, i) => { press(w, 'case' + g, i); seq.forEach((p) => press(w, 'pick' + g, p)); }); assert.deepEqual(w.calls, []); });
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
  return clean(out);
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 20);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
/* p3: the three names of the ways of heat transfer are the subject of the lesson; the question applies them to a case (foil without a gap) that is shown nowhere else. */
const NAMES = /p8ma-p3: "(?:dẫn nhiệt|conduction)" already in/;
test('nothing seen before its question; what later questions ask stays out of the learning part', () => {
  H.checkSeenBefore(lesson, states(), 'p8ma-c2', null, NAMES);
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/hướng đông|facing east|tấm bạc|foil|nguội cũng chậm|cools slowly|luồn (?:xuống|vào)|slip|lối vào và lối ra|a way in and a way out|mặt phía trong|cây đã che|sơn mái/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.values(Q).filter((x) => x.options).forEach((x) => x.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(x, l))), x.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 18, x.id + ' ' + l); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<![\wà-ỹ])[Ee]m(?![\wà-ỹ])/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
