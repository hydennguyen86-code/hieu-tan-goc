'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-wildlife';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0năm) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8wl-c1': 2, 'b8wl-c2': 1, 'b8wl-p1': 3, 'b8wl-p3': 0, 'b8wl-p4': 2, 'b8wl-p6': 1, 'b8wl-a1': 3, 'b8wl-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, name) => (svg.match(new RegExp('class="' + name + '"', 'g')) || []).length;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8wl-c1', 'b8wl-c2', 'b8wl-p1', 'b8wl-p2', 'b8wl-p3', 'b8wl-p4', 'b8wl-p5', 'b8wl-p6', 'b8wl-a1', 'b8wl-a2', 'b8wl-a3']);
  assert.deepEqual([Q['b8wl-p2'].type, Q['b8wl-p5'].type, Q['b8wl-a3'].type, Q['b8wl-p4'].kind, Q['b8wl-p3'].kind, Q['b8wl-p1'].kind], ['numeric', 'order', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['real', 'myth', 'myth', 'warning']);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-wildlife'[^\n]*'(b8wl-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety and fairness lines', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /không chạm vào thú hoang.*Không cãi, không đi theo, không chụp lén.*người lớn/); assert.match(warn.en, /Never touch.*Do not argue with, follow or secretly film.*adult/);
  ['vi', 'en'].forEach((l) => [chain[9].text, S.summary.keyPoints[4].text, S.review.cards[4].back, Q['b8wl-a3'].model].forEach((t) => assert.ok(t[l].includes('1800 1522'), t[l])));
  assert.match(S.review.cards[4].back.vi, /Không đăng nơi ở/); assert.match(H.right(Q['b8wl-a2'], 'vi'), /không đăng nơi chụp/); assert.match(H.right(Q['b8wl-a2'], 'en'), /never post where/);
  assert.match(chain[6].text.vi, /Chưa có bằng chứng khoa học tốt/); assert.match(S.why.blocks.filter((b) => b.kind === 'myth')[1].text.vi, /đi bắt con khác/);
  assert.match(Q['b8wl-p5'].items[0].text.vi, /không lại gần/); assert.match(Q['b8wl-p5'].explain.vi, /thứ Hai tới thứ Sáu, 8 giờ tới 17 giờ 30/); assert.match(Q['b8wl-a3'].model.vi, /đừng cãi/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|dân tộc|đồng bào|lâm tặc|Nghị định|phạt tù/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 6500);
  ['iucnredlist.org', 'pangolinsg.org', 'nationalzoo.si.edu', 'fisheries.noaa.gov', 'worldwildlife.org', 'thiennhien.org', 'env4wildlife.org', 'cdc.gov', 'traffic.org', 'chinhphu.vn', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  ['b8wl-c2', 'b8wl-p1', 'b8wl-p2', 'b8wl-p3', 'b8wl-a1'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = H.readLesson(), bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|\d{4}|con|năm|tháng|tuổi|trứng|giờ|m)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 herd, c2 farm, p3 and a1 numbers', () => {
  ['vi', 'en'].forEach((l) => {
    const [females, years, old, snared] = H.numbersIn(Q['b8wl-p2'].prompt[l]);
    assert.equal(old + snared - females / years, Q['b8wl-p2'].answer, l); assert.ok(females / years > old, 'without snares the herd grows');
    const [mothers, eggs, sold] = H.numbersIn(Q['b8wl-c2'].prompt[l]); assert.equal(mothers * eggs, 120); assert.ok(sold > 4 * mothers * eggs);
    assert.ok(Q['b8wl-c2'].options[1].feedback[l].includes('120'));
    const [adults, lost, born, age] = H.numbersIn(Q['b8wl-p3'].prompt[l]); assert.equal(lost, born); assert.ok(adults > lost && age > 5);
    const a1 = H.numbersIn(Q['b8wl-a1'].prompt[l]).sort((a, b) => a - b); assert.deepEqual(a1, [3, 40, 43, 200]);
  });
});
test(ID + ': p1 has one adult male only, and the figure agrees with its alt', () => {
  const svg = Q['b8wl-p1'].figure.svg; assert.deepEqual([count(svg, 'male'), count(svg, 'female'), count(svg, 'young')], [1, 4, 4]);
  assert.match(Q['b8wl-p1'].figure.alt.vi, /một con đực có sừng, bốn con cái lớn và bốn con non/); assert.match(Q['b8wl-p1'].explain.vi, /chín con/);
});
test(ID + ': learning pictures show the numbers in their lines', () => {
  assert.equal(count(chain[0].svg, 'pup'), 8); assert.match(chain[0].text.vi, /8 con/);
  assert.equal(count(chain[2].svg, 'month'), 22); assert.match(chain[2].text.vi, /22 tháng/);
  assert.equal(count(chain[4].svg, 'one'), 37); assert.equal(count(chain[4].svg, 'gone'), 10); assert.equal(count(chain[8].svg, 'farmed'), 6);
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.doesNotMatch(Q['b8wl-p1'].figure.alt.vi, /chỉ|duy nhất|mất/); assert.doesNotMatch(Q['b8wl-p6'].figure.alt.vi, /sợ|tự vệ|đe doạ|vui/);
  assert.doesNotMatch(S.hook.figure.alt.vi + H.svgWords(S.hook.figure.svg, 'vi'), /sinh|đẻ/);
});

/* ===== Widget ===== */
const TASKS = ['b8wl-t1', 'b8wl-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from breeding speed and danger, or from who still buys', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  M.LATER.forEach((c) => assert.equal(c.opts[c.answer], c.safe ? (c.fast ? 1 : 0) : -1, c.id));
  const caught = { menu: -1, zoo: 0, clip: 1, sign: 0, shop: 1, ranger: -1 }; M.MARKET.forEach((c) => assert.equal(c.opts[c.answer], caught[c.act], c.id));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"|class="later"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const v = c.opts[c.answer];
    assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], v, c.id + ' drawn');
    if (gi === 0) { const was = count(w.svg(), 'was'), left = count(w.svg(), 'left'), later = count(w.svg(), 'later'); assert.ok(v > 0 ? later === was : v < 0 ? later < left : later > left && later < was / 2, c.id); }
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
  H.checkSeenBefore(lesson, states(), 'b8wl-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['trưởng thành', 'đực', 'hết ho', 'tự vệ', 'tuyến độc', 'nguồn gốc', 'vị trí', 'đi tuần', 'rái cá', 'cu li'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
