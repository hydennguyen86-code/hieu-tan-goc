'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-memory';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0giờ) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8mm-c1': 0, 'b8mm-c2': 2, 'b8mm-p1': 1, 'b8mm-p3': 3, 'b8mm-p5': 0, 'b8mm-p6': 1, 'b8mm-a1': 3, 'b8mm-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8mm-c1', 'b8mm-c2', 'b8mm-p1', 'b8mm-p2', 'b8mm-p3', 'b8mm-p4', 'b8mm-p5', 'b8mm-p6', 'b8mm-a1', 'b8mm-a2', 'b8mm-a3']);
  assert.deepEqual([Q['b8mm-p2'].type, Q['b8mm-p4'].type, Q['b8mm-a3'].type, Q['b8mm-p3'].kind, Q['b8mm-p5'].kind, Q['b8mm-p1'].kind], ['numeric', 'order', 'open', 'find-error', 'what-if', 'connect']);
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
  const ids = Array.from(src.matchAll(/'b8-memory'[^\n]*'(b8mm-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, honesty and sources', () => {
  const by = (k) => S.why.blocks.find((b) => b.kind === k).text;
  assert.match(by('warning').vi, /va đầu.*báo người lớn.*đi khám ngay/); assert.match(by('warning').en, /knock to the head.*tell an adult.*medical care at once/);
  assert.match(by('myth').vi, /10% bộ não”\? Sai/);
  assert.match(S.hook.reveal.vi, /81% so với 75%.*40%.*61%/); assert.match(S.hook.reveal.en, /81% to 75%.*40%.*61%/);
  assert.match(chain[1].text.vi, /Người lớn trẻ tuổi.*3 đến 5 món/); assert.match(chain[4].text.vi, /bình thường, không phải con lười hay kém/);
  assert.match(chain[7].text.vi, /thường nhớ lâu hơn/); assert.match(S.explore.intro.vi, /không phải số đo.*từng bạn có thể khác/);
  assert.match(Q['b8mm-a2'].explain.vi, /chưa có bằng chứng.*đừng tự mua uống.*đi khám/); assert.match(S.apply.mission.vi, /chưa đủ kết luận/);
  ['b8mm-p2', 'b8mm-a2'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose/i, id); });
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|đáp án|ngu ngốc/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['source.washu.edu', 'j.1467-9280.2006.01693', 'science.1152408', '1529100612453266', '0033-2909.132.3.354', 'j.1467-9280.2008.02209', 'xap0000391', '0963721409359277', 'qbi.uq.edu.au', 'physrev.00032.2012', 'pone.0120644', 'neuron.2017.04.037', 'peds.2016-1758D', 'j.1539-6053.2009.01038', 'mcgovern.mit.edu', 'sggp.org.vn', 'cdc.gov', 'nhs.uk', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|phút|giờ|ngày|tuần|tháng|tuổi|từ|chữ|buổi|bạn|lần|món)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })([H.readLesson().steps, H.mount().model.GAMES]);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ' + b);
const errs = (id) => plainCopy(Q[id].commonErrors.map((e) => e.value));
test(ID + ': p2 from the numbers in the picture and the prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const n = Q['b8mm-p2'].figure.alt[l].match(/\d+/g).map(Number), at = [[0, n[0]], [n[1], n[2]], [n[3], n[4]]], d = Number(Q['b8mm-p2'].prompt[l].match(/(\d+) (?:ngày|days)/)[1]);
    assert.equal(+Q['b8mm-p2'].prompt[l].match(/\d+/)[0], n[0]); assert.equal(d, at[2][0] - at[1][0]);
    const first = at[0][1] - at[1][1], later = (at[1][1] - at[2][1]) / d; near(first / later, Q['b8mm-p2'].answer); assert.deepEqual(errs('b8mm-p2'), [later, first]);
    const h = Array.from(Q['b8mm-p2'].figure.svg.matchAll(/height="(\d+)" rx="3"/g), (m) => +m[1]); assert.deepEqual(h.map((x) => x / 6), at.map((x) => x[1]));
  });
});
test(ID + ': p1 only one row is weaker in September but not gone; c1 the digits are three years; a2 rates', () => {
  const w = Array.from(Q['b8mm-p1'].figure.svg.matchAll(/class="link" d="M([\d.]+),(\d+)[^>]*stroke-width="(\d+)"/g), (m) => [+m[1], +m[2], +m[3]]), june = w.filter((x) => x[0] < 200), sept = w.filter((x) => x[0] > 200);
  assert.deepEqual(june.map((x) => x[2]), [13, 13, 13, 13]); const rows = june.map((x) => (sept.find((y) => y[1] === x[1]) || [0, 0, 0])[2]);
  assert.deepEqual(rows.map((x) => x > 0 && x < 13), [false, true, false, false]); assert.equal(H.right(Q['b8mm-p1'], 'vi'), 'Hình ' + 'ABCD'[1]);
  assert.deepEqual(Q['b8mm-c1'].prompt.vi.match(/\d{12}/)[0].match(/\d{4}/g), ['1945', '1975', '2025']); assert.match(Q['b8mm-c1'].explain.vi, /1945, 1975 và 2025/);
  const n = Q['b8mm-a2'].prompt.vi.match(/\d+/g).map(Number); assert.deepEqual(n, [80, 100, 100, 79]);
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(H.svgWords(Q['b8mm-p2'].figure.svg, 'vi'), /16|0,5/); assert.doesNotMatch(S.hook.figure.alt.vi, /nhớ/);
});

/* ===== Widget ===== */
const TASKS = ['b8mm-t1', 'b8mm-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers match the studies; drawn results agree with them', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g, gi) => { const vals = gi ? [-1, 0, 1] : [0, 1, 2]; assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), vals));
    vals.forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  const val = (list) => Object.fromEntries(list.map((c) => [[].concat(c.art).join('/'), c.opts[c.answer]]));
  assert.deepEqual(val(M.SLIP), { quarrel: 0, teacher: 2, words: 1, keys: 0, song: 2, number: 1 });
  assert.deepEqual(val(M.LEFT), { 'read/colour': 0, 'twice/gap': 1, 'sleep/awake': -1, 'stop/quiz': 1, 'listen/picture': 0, 'read/chat': -1 });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="(?:fail|bar)"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const b = Array.from(w.svg().matchAll(/class="bar" data-w="(\d+)"/g), (m) => +m[1]), v = gi ? Math.sign(b[1] - b[0]) : +w.svg().match(/class="fail" data-v="(\d)"/)[1]; assert.equal(v, c.opts[c.answer] + 0, c.id + ' drawn');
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
  H.checkSeenBefore(lesson, states(), 'b8mm-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['mật khẩu', 'chu vi', 'viên giả', 'trộn hai', 'ba năm', '1945', 'ghi từng món', 'đàn', 'học lại thường', 'công thức', 'nhạc giúp'].forEach((x) => assert.ok(!early.toLowerCase().includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
