'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-heat-island';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0giờ) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8hn-c1': 2, 'b8hn-c2': 1, 'b8hn-p1': 3, 'b8hn-p3': 0, 'b8hn-p5': 2, 'b8hn-p6': 1, 'b8hn-a1': 3, 'b8hn-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8hn-c1', 'b8hn-c2', 'b8hn-p1', 'b8hn-p2', 'b8hn-p3', 'b8hn-p4', 'b8hn-p5', 'b8hn-p6', 'b8hn-a1', 'b8hn-a2', 'b8hn-a3']);
  assert.deepEqual([Q['b8hn-p2'].type, Q['b8hn-p4'].type, Q['b8hn-a3'].type, Q['b8hn-p6'].kind, Q['b8hn-p3'].kind, Q['b8hn-p1'].kind], ['numeric', 'numeric', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => { const n = Object.values(PLACES).filter((x) => x === p).length; assert.equal(n, 2, 'place ' + p); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-heat-island'[^\n]*'(b8hn-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, honesty and sources', () => {
  const box = (k) => S.why.blocks.find((b) => b.kind === k).text, warn = box('warning');
  assert.match(warn.vi, /nói lẫn.*115 ngay.*chỗ mát.*Chỉ cho uống khi tỉnh hẳn/); assert.match(warn.en, /confused.*115 at once.*only if fully awake/);
  assert.match(box('tip').vi, /uống nước đều.*xe đang đỗ/); assert.match(box('myth').vi, /nguyên nhân khác nhau/);
  assert.match(box('real').vi, /mô phỏng.*1,5–2 °C/); assert.match(box('real').en, /simulation.*1.5–2 °C/);
  assert.match(Q['b8hn-p6'].explain.vi, /bú mẹ hoàn toàn/); assert.match(Q['b8hn-a3'].model.vi, /115 ngay/);
  assert.match(lesson.summary.vi, /bài mở rộng/); assert.match(chain[4].text.vi, /không làm nhiệt biến mất/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|chết người|đáp án [A-D]/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['epa.gov', 'scied.ucar.edu', 'afd.fr', 'eurekalert.org', 'AJPH.2017.304123', 'who.int', 'redcross.org.uk', 'tamanhhospital.vn', 'Bộ Y tế', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
  ['b8hn-p2', 'b8hn-p3', 'b8hn-p4', 'b8hn-p5', 'b8hn-p6'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
  assert.match(S.hook.scenario.vi, /số giả sử/); assert.match(S.explore.intro.vi, /giả sử/);
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = [H.readLesson().steps, H.mount().model.GAMES], bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|°C|độ|giờ|km|m|người|máy|triệu)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
const texts = (svg, l) => H.svgWords(svg, l || 'vi').split(' · ').map((s) => s.trim());
const errs = (id) => plainCopy(Q[id].commonErrors.map((e) => e.value)).sort((a, b) => a - b);
test(ID + ': p2 heat from the rooms plus electricity, for every machine', () => {
  ['vi', 'en'].forEach((l) => { const [room, power, n] = H.numbersIn(Q['b8hn-p2'].prompt[l]);
    assert.equal((room + power) * n, Q['b8hn-p2'].answer); assert.deepEqual(errs('b8hn-p2'), [room + power, (room - power) * n, room * n].sort((a, b) => a - b)); });
});
test(ID + ': p4 the widest gap is at 23:00; the drawing is to scale', () => {
  const pts = Array.from(Q['b8hn-p4'].figure.svg.matchAll(/class="pt" data-v="(\d+)" cx="(\d+)" cy="([\d.]+)"/g), (m) => m.slice(1).map(Number));
  assert.equal(pts.length, 10); pts.forEach((p) => assert.ok(Math.abs((pts[0][2] - p[2]) / 15 - (p[0] - pts[0][0])) < 1e-6));
  const city = pts.slice(0, 5), land = pts.slice(5), gap = city.map((p, i) => { assert.equal(p[1], land[i][1]); return p[0] - land[i][0]; });
  assert.deepEqual(gap, [1, 2, 3, 4, 2]); assert.equal(Math.max(...gap), Q['b8hn-p4'].answer);
  assert.deepEqual(errs('b8hn-p4'), [gap[0], city[0][0] - city[4][0], city[0][0] - land[4][0]].sort((a, b) => a - b));
  ['vi', 'en'].forEach((l) => { const v = Q['b8hn-p4'].figure.alt[l].match(/\d+(?=[,\d ]*°C)/g).map(Number); assert.deepEqual(v, city.concat(land).map((p) => p[0])); });
});
test(ID + ': p5 people in the sun, from the table', () => {
  ['vi', 'en'].forEach((l) => { const w = texts(Q['b8hn-p5'].figure.svg, l).slice(3), rows = [0, 1, 2, 3].map((i) => w.slice(i * 3, i * 3 + 3));
    const inSun = rows.map((r) => Math.round(+r[1] * (100 - parseInt(r[2], 10)) / 100)); assert.deepEqual(inSun, [15, 25, 90, 45]);
    assert.equal(inSun.indexOf(Math.max(...inSun)), PLACES['b8hn-p5']); assert.ok(H.right(Q['b8hn-p5'], l).toLowerCase().includes(rows[2][0])); });
});
test(ID + ': c2 only one pair differs in the trees alone', () => {
  const w = texts(Q['b8hn-c2'].figure.svg).slice(4), rows = [0, 1, 2, 3].map((i) => w.slice(i * 4, i * 4 + 4)), good = [];
  rows.forEach((a, i) => rows.slice(i + 1).forEach((b) => { if (a[1] !== b[1] && a[2] === b[2] && a[3] === b[3]) good.push([a[0], b[0]]); }));
  assert.deepEqual(good, [['1', '3']]); assert.deepEqual(plainCopy(H.numbersIn(H.right(Q['b8hn-c2'], 'vi'))), [1, 3]);
});
test(ID + ': p6 the day is cooler, the night is not; p1 crowns are equally wide', () => {
  ['vi', 'en'].forEach((l) => { const [hi1, lo1, hi2, lo2] = H.numbersIn(Q['b8hn-p6'].prompt[l]); assert.equal(hi1 - hi2, 2); assert.equal(lo2 - lo1, 4); assert.match(H.right(Q['b8hn-p6'], l), /4/); });
  const r = Array.from(Q['b8hn-p1'].figure.svg.matchAll(/class="crown"[^>]* r="([\d.]+)"/g), (m) => +m[1]); assert.equal(r.length, 2); assert.equal(r[0], r[1]);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(Q['b8hn-p5'].figure.alt.vi, /đứng nắng/); assert.doesNotMatch(Q['b8hn-p4'].figure.alt.vi, /chênh/); assert.doesNotMatch(Q['b8hn-p1'].figure.alt.vi, /mát|bóng/);
});

/* ===== Widget ===== */
const TASKS = ['b8hn-t1', 'b8hn-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget: six cases a game, answers and places balanced', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  const is = (list, want) => assert.deepEqual(list.map((c) => c.art + ' ' + (c.opts[c.answer] + 0)), want);
  is(M.STORE, ['road 1', 'wall -1', 'tunnel 0', 'road 1', 'shade -1', 'room 0']);
  is(M.CHANGE, ['pots 0', 'asphalt 1', 'towers 1', 'roofs -1', 'bucket 0', 'park -1']);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], c.opts[c.answer], c.id + ' drawn');
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b8hn-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['triệu jun', 'khí khổng', 'quảng cáo', 'lưới', 'trạm buýt', 'công bằng', 'dự báo', 'lặng gió', '15 độ'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
