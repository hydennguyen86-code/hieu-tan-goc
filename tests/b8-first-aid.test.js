'use strict';
/* b8-first-aid: sourced safety rules present, order and numbers recomputed, pictures measured, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-first-aid';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = JSON.parse(JSON.stringify(KL.widgets['b8-first-aid/first-steps'].model));
const LIST = { first: M.PEOPLE, signs: M.HURT }, GAMES = ['first', 'signs'];
const OK = { first: [0, 2, 2, 1, 1, 0], signs: [1, 0, 0, 2, 2, 1] };
const TASKS = { first: ['first-four', 'first-kinds'], signs: ['signs-four', 'signs-kinds'] };
const PLACES = { 'b8fa-c1': 1, 'b8fa-c2': 2, 'b8fa-p2': 0, 'b8fa-p3': 2, 'b8fa-p4': 1, 'b8fa-p5': 0, 'b8fa-a1': 2, 'b8fa-a2': 1 };

function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
/** every case before and after the right guess, in both languages */
function states() {
  const out = [], w = H.mount();
  GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => {
    press(w, g + '-case', i); out.push({ vi: w.says('vi'), en: w.says('en'), svg: w.svg() });
    press(w, g + '-pick', p); out.push({ vi: w.says('vi'), en: w.says('en'), svg: w.svg() });
  }); });
  return out;
}

test('schema, version, hook, ids', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1);
  assert.deepEqual(Object.keys(Q).sort(), ['a1', 'a2', 'a3', 'c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'].map((x) => 'b8fa-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'b8fa-r' + n));
  assert.ok(Q['b8fa-p2'].kind === 'connect' && Q['b8fa-p2'].figure.svg.includes('<svg'));
  assert.ok(S.summary.links.some((l) => l.lesson === 'b8-breathing'));
});
test('questions: places, lengths, balance, feedback', () => {
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  Object.keys(PLACES).forEach((id) => {
    const o = Q[id].options, right = o.find((x) => x.correct);
    assert.ok(H.wordCount(right.feedback.vi) <= 16 && H.wordCount(right.feedback.en) <= 16, id + ' right feedback');
    assert.doesNotMatch(right.feedback.vi + '|' + right.feedback.en, /^Đúng|\|Right/);
    o.filter((x) => !x.correct).forEach((x) => ['vi', 'en'].forEach((l) => assert.ok(!x.feedback[l].toLowerCase().includes(right.text[l].toLowerCase()), id)));
  });
});
test('limits of short text', () => {
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => { assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi.length + ' ' + b.text.vi); assert.ok(H.wordCount(b.text.en) <= 45); });
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60); assert.ok(lesson.summary.vi.length <= 160 && lesson.summary.en.length <= 160);
  const a = Q['b8fa-a3']; a.points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90)); assert.ok(a.model.vi.length <= 280 && a.model.en.length <= 280, a.model.vi.length + '/' + a.model.en.length);
});
test('numeric answer and its two usual mistakes, from the prompt', () => {
  const p = Q['b8fa-p6'], [n, s, rate] = H.numbersIn(p.prompt.vi);
  assert.equal(rate * s / 60 - n, p.answer);
  assert.deepEqual(p.commonErrors.map((e) => e.value), [rate - n, rate - n * 60 / s]);
});
test('safety: what must be said, and what must never be said', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /không thay được lớp học.*Không bao giờ ép tim thử lên người khoẻ.*giữ an toàn và gọi giúp/);
  assert.match(warn.en, /does not replace hands-on training.*Never practise compressions on a healthy person.*stay safe and call/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(S.apply.mission.vi, /không gọi thật/);
  assert.match(JSON.stringify(S.why), /100 đến 120 lần mỗi phút/);
  const kid = JSON.stringify(lesson, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  assert.doesNotMatch(kid, /SGK|Bài \d|textbook|\bem\b|Kết nối tri thức/i);
  /* a child never does compressions in the lesson: adults or teachers do */
  assert.doesNotMatch(kid, /[Cc]on (hãy )?ép tim/);
});
test('order question keeps the taught order', () => {
  const t = Q['b8fa-p1'].items.map((x) => x.text.vi);
  [/nguy hiểm/, /Vỗ vai/, /Gọi 115/, /thở đều/, /ép tim/].forEach((re, i) => assert.match(t[i], re));
});

test('rule 91: every figure and every widget state', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});
test('nothing answered before its question', () => {
  /* only the rate 100 a minute of p6 is known before; the count 40 and the 30 seconds are new */
  H.checkSeenBefore(lesson, states(), 'b8fa-c2');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = words([S.hook, S.explore, S.why.blocks, S.summary]) + words(states());
  ['ngáp', 'loa ngoài', 'mảnh kính', 'tái nhợt', 'dốc ngược', 'vác ngược', 'gasp', 'upside down', 'on speaker', 'pale'].forEach((x) => assert.ok(!early.includes(x), x));
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, 2)]) + words(states());
  ['ngắt điện', 'cut the power'].forEach((x) => assert.ok(!beforeC1.includes(x), x));
});

/* ===== Widget ===== */
test('widget: right places follow from the signs', () => {
  M.PEOPLE.forEach((c, i) => { const want = !c.signs[0] ? 'far' : c.signs[2] ? 'watch' : 'cpr'; assert.equal(c.result, want); assert.equal(c.order.indexOf(want), OK.first[i], c.id); assert.equal(new Set(c.order).size, 3); });
  M.HURT.forEach((c, i) => { assert.equal(c.order.indexOf(c.result), OK.signs[i], c.id); assert.equal(new Set(c.order).size, 3); });
  GAMES.forEach((g) => { const n = {}; LIST[g].forEach((c) => { n[c.result] = (n[c.result] || 0) + 1; }); assert.deepEqual(Object.values(n), [2, 2, 2]); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); LIST[g].forEach((c, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(yes|no|act-\w+)"/); assert.ok(!w.says('vi').includes(c.why.vi)); }); assert.deepEqual(w.calls, []); });
});
test('widget: the picture after the guess fits the case', () => {
  const w = H.mount();
  M.PEOPLE.forEach((c, i) => { play(w, 'first', i, OK.first[i]); const y = (w.svg().match(/class="yes"/g) || []).length, n = (w.svg().match(/class="no"/g) || []).length;
    assert.deepEqual([y, n], c.signs[0] ? [c.signs.filter(Boolean).length, c.signs.filter((x) => !x).length] : [0, 1], c.id); });
  press(w, 'mode', 'signs');
  M.HURT.forEach((c, i) => { play(w, 'signs', i, OK.signs[i]); assert.ok(w.svg().includes('class="act-' + c.result + '"'), c.id); });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu ở 4 tình huống/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  GAMES.forEach((g) => {
    const list = LIST[g], a = list[0].result, b = list.map((c) => c.result).find((r) => r !== a), two = list.map((_, i) => i).filter((i) => [a, b].includes(list[i].result)), last = list.findIndex((c) => ![a, b].includes(c.result));
    const w = open(g); two.slice(0, 3).forEach((i) => play(w, g, i, OK[g][i])); play(w, g, two[0], OK[g][two[0]]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, two[3], OK[g][two[3]]); assert.deepEqual(done(w), [TASKS[g][0]]);
    play(w, g, last, OK[g][last]); assert.deepEqual(done(w), TASKS[g]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 0, ok[0]); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok', 'right ones stay right');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), TASKS[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); play(w, 'first', 0, 0); press(w, 'mode', 'signs'); play(w, 'signs', 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = open('first', (s) => s.replace('lock[id] = true;', '')); play(x, 'first', 0, 1); assert.notEqual(find(x, 'first-case', 0).getAttribute('data-mark'), 'lock');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
