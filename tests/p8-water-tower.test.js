'use strict';
/* p8-water-tower: levels, volumes and pressures worked out again from the numbers and the pictures, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-water-tower';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const clean = (x) => JSON.parse(JSON.stringify(x).replace(/\u00a0/g, ' '));   // no-break spaces read as spaces
const raw = H.readLesson(), lesson = clean(raw), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/water-lab'].model;
const PLACES = { 'p8wt-c1': 1, 'p8wt-c2': 0, 'p8wt-p2': 2, 'p8wt-p3': 1, 'p8wt-p5': 0, 'p8wt-p6': 2, 'p8wt-a1': 0, 'p8wt-a2': 1 };
const D = 10000;   // N/m³, water
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const nums = (s) => H.numbersIn(s);
/** Water rectangles of a picture: [{ x, y, w, h }]. */
const waters = (s) => [...s.matchAll(/<rect class="(?:water|left|right)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map((m) => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4] }));

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(clean(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['p8wt-c1', 'p8wt-c2', 'p8wt-p1', 'p8wt-p2', 'p8wt-p3', 'p8wt-p4', 'p8wt-p5', 'p8wt-p6', 'p8wt-a1', 'p8wt-a2', 'p8wt-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-fluid-pressure', 'p8-density']);
});
test('numbers and units never split across lines in Vietnamese', () => {
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { assert.doesNotMatch(o.vi, /\d (?:\d{3}(?!\d)|(?:km|m|cm|cm²|cm³|Pa|N\/m³|lít|mét)(?![\wà-ỹ²³/]))/, o.vi); return; }
    Object.values(o).forEach(walk);
  })(raw);
});
test('p1: one level, same volume; the picture is to scale', () => {
  const [s1, h1, s2, h2] = [30, 20, 10, 8], x = Q['p8wt-p1'];
  assert.match(x.prompt.vi, /30 cm², nước cao 20 cm.*10 cm², nước cao 8 cm/); assert.match(x.prompt.en, /30 cm², water 20 cm.*10 cm², water 8 cm/);
  assert.equal((s1 * h1 + s2 * h2) / (s1 + s2), x.answer); assert.deepEqual(x.commonErrors.map((e) => e.value), [(h1 + h2) / 2, h1 + h2]);
  const [a, b] = waters(x.figure.svg); assert.equal(a.w / b.w, s1 / s2); assert.equal(a.h / b.h, h1 / h2); assert.equal(a.y + a.h, b.y + b.h);
});
test('p4, p5, p6, a2: pressures from p = d · h', () => {
  const p4 = Q['p8wt-p4']; assert.match(p4.prompt.vi, /8 m.*15 000 Pa.*d = 10 000/); assert.match(p4.prompt.en, /8 m.*15,000 Pa.*d = 10,000/);
  assert.equal(8 + 15000 / D, p4.answer); assert.deepEqual(p4.commonErrors.map((e) => e.value), [1.5, 6.5, 23]);
  const top = waters(p4.figure.svg)[0].y, ground = 232, tapY = 64; assert.ok(Math.abs((ground - top) / (ground - tapY) - 9.5 / 8) < 0.01, 'to scale');
  const full = 11 + 1, half = 11 + 0.5; assert.ok(1 - half / full <= 0.05 + 1e-9);
  assert.ok(Q['p8wt-p5'].explain.vi.includes('120 000 Pa') && Q['p8wt-p5'].explain.vi.includes('115 000 Pa')); assert.equal(D * half, 115000);
  assert.equal(waters(Q['p8wt-p5'].figure.svg)[0].h * 11, 212 - 47, '1 m and 11 m drawn to one scale');
  assert.ok(D * 100 > 600000 && D * 50 < 600000); assert.match(Q['p8wt-p6'].prompt.vi, /100 m.*600 000 Pa/);
  assert.deepEqual(all(H.svgWords(Q['p8wt-a2'].figure.svg, 'vi'), /(\d+ 000) Pa/g), ['60 000', '8 000', '60 000', '45 000']);
  assert.match(H.svgWords(chains[2][1].svg, 'vi'), /3 m.*3 × 10 000.*30 000 Pa/);
});
test('p3: oil column taller than the water it balances; c1: spout height wins', () => {
  assert.equal(10 * 8000, 8 * D); assert.match(Q['p8wt-p3'].explain.vi, /10 cm dầu .* 8 cm nước/);
  const s = Q['p8wt-c1'].figure.svg, tip = 111, base = 200, rim = 52; assert.ok(s.includes('M346,111')); assert.ok(Math.abs((base - tip) / (base - rim) - 12 / 20) < 0.01);
});
test('pictures: connected water is level', () => {
  const l = waters(chains[0][1].svg); assert.equal(l.length, 2); assert.equal(l[0].y, l[1].y); assert.notEqual(l[0].w, l[1].w);
  assert.match(chains[0][1].svg, /class="slant" d="M268,176 L302,84 H352/); assert.equal(l[0].y, 84);
  const u = waters(chains[0][2].svg); assert.equal(u[0].y, u[1].y); const p = waters(chains[0][0].svg); assert.ok(p[0].h > p[1].h);
});
test('safety and sources', () => {
  const w = callouts('warning').map((b) => b.text.vi); assert.equal(w.length, 2); assert.equal(callouts('myth').length, 1);
  assert.match(w[0], /không trèo lên mái, không mở nắp.*đuối nước.*người lớn hoặc thợ/); assert.match(w[1], /đậy kín.*muỗi không vào đẻ trứng.*báo người lớn/);
  assert.match(Q['p8wt-a3'].points[2].vi, /Không trèo lên mái/); assert.match(callouts('myth')[0].text.vi, /chỉ đúng khi nước đứng yên/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4500);
  ['openstax.org', 'me.psu.edu', 'Water_tower', 'practical.engineering', 'Friction_loss', 'jlconline.com', 'sdsdut.gov', 'bobvila.com', 'vnexpress.net', 'who.int', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  const seen = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)); assert.equal((seen.match(/Sách học của con/g) || []).length, 1, 'one neutral note only');
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [1, 1, 0, 0, 2, 2]], TASKS = ['p8wt-t1', 'p8wt-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the surfaces and from the height of water above each tap', () => {
  model.JARS.forEach((c, i) => { const d = c.a.up + c.a.h - c.b.up - c.b.h; assert.equal(c.order.indexOf(d > 0 ? 'R' : d < 0 ? 'L' : 'none'), OK[0][i], c.id); });
  model.TAPS.forEach((c, i) => { const [a, b] = [c.a, c.b].map((t) => D * (t.top - t.tap)); assert.equal(c.order.indexOf(a > b ? 'A' : a < b ? 'B' : 'same'), OK[1][i], c.id); [c.a, c.b].forEach((t) => assert.ok(t.top - t.d > t.tap, 'tank floor above the tap')); });
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g), start = {};
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); start[c.id] = waters(w.svg()); assert.equal(start[c.id].length, 2);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.equal(all(w.svg(), /data-h="(\d+)"/g).length, 0);
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); assert.ok(w.says('vi').includes(c.why.vi)); const end = waters(w.svg()), was = start[c.id], area = (r) => r.reduce((t, x) => t + x.w * x.h, 0);
      if (g === 0) {
        assert.ok(Math.abs(end[0].y - end[1].y) < 0.11, 'level: ' + c.id); assert.ok(Math.abs(area(end) - area(was)) < 20, 'no water lost: ' + c.id);
        assert.equal(c.order[OK[0][i]], was[0].y < was[1].y ? 'R' : was[0].y > was[1].y ? 'L' : 'none');
        assert.ok(end.every((r) => r.h > 5));
      } else assert.deepEqual(all(w.svg(), /data-h="(\d+)"/g).map(Number), [c.a.top - c.a.tap, c.b.top - c.b.tap]);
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
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 20);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('nothing seen before its question; what later questions ask stays out of the learning part', () => {
  H.checkSeenBefore(lesson, states(), 'p8wt-p6');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/dầu ăn|cooking oil|nút|plug|toà nhà|building|bể ở giữa|middle tank|ống báo|đầu vòi|shower head|cặn|deposit|nửa bể|half the tank|cái ấm|spout|xa gần|distance/i); assert.equal(hit && hit[0], null);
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
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<![\wà-ỹ])[Ee]m(?![\wà-ỹ])/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
