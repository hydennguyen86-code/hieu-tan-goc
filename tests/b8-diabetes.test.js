'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-diabetes';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8db-c1': 1, 'b8db-c2': 3, 'b8db-p2': 0, 'b8db-p3': 2, 'b8db-p4': 1, 'b8db-p5': 3, 'b8db-p6': 0, 'b8db-a1': 2, 'b8db-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, s) => svg.split(s).length - 1;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8db-c1', 'b8db-c2', 'b8db-p1', 'b8db-p2', 'b8db-p3', 'b8db-p4', 'b8db-p5', 'b8db-p6', 'b8db-a1', 'b8db-a2', 'b8db-a3']);
  assert.deepEqual([Q['b8db-p1'].type, Q['b8db-a3'].type, Q['b8db-p1'].kind, Q['b8db-p2'].kind, Q['b8db-p5'].kind, Q['b8db-p6'].kind], ['numeric', 'open', 'connect', 'find-error', 'what-if', 'find-error']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 3, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-diabetes'[^\n]*'(b8db-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8db-r' + n).back;
  assert.match(by('warning')[0].vi, /gọi không đáp: gọi 115, không cho gì vào miệng.*thở sâu và nhanh.*tới viện ngay/); assert.match(by('warning')[0].en, /call 115 and put nothing in the mouth.*hospital now/);
  assert.match(by('real')[0].vi, /Chưa có lá cây.*chữa khỏi.*Đừng ai tự bỏ thuốc/); assert.match(by('myth')[0].vi, /không lây và không phải lỗi của ai/); assert.match(by('myth')[1].vi, /Tuổi, gene, cân nặng, ít vận động.*Đừng trách/);
  assert.match(chain[2].text.vi, /insulin suốt đời/); assert.match(chain[7].text.vi, /lấy máu xét nghiệm\. Bác sĩ đọc/); assert.match(chain[10].text.vi, /còn tỉnh, nuốt được.*gọi người lớn/);
  assert.match(Q['b8db-p3'].explain.vi, /đừng nếm thử/); assert.match(Q['b8db-p6'].explain.vi, /không bao giờ tự giảm hay bỏ insulin.*đi viện liền/); assert.match(card(4).vi, /không cho gì vào miệng, gọi 115/); assert.match(card(5).vi, /Không đoán qua một lần đo/);
  // No insulin amounts, no diet plan, no diagnostic limits handed to the child.
  assert.doesNotMatch(words(lesson), /SGK|\bmg\b|đơn vị insulin|units? of insulin|HbA1c|7,0|11,1|thực đơn|nhịn ăn để|liều insulin/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'cdc.gov', 'nhs.uk', 'niddk.nih.gov', 'msdmanuals.com', 'medlineplus.gov', '3280/QĐ-BYT', 'redcross.org.uk', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the drawn curve and the limit in the prompt', () => {
  const n = Q['b8db-p1'], limit = +n.prompt.vi.match(/quá (\d+) mmol/)[1];
  const pts = n.figure.svg.match(/class="curve" points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number)).map(([x, y]) => [6 + (x - 62) / 44, 6 + (242 - y) / 21]);
  const cuts = [];
  pts.slice(1).forEach((b, i) => { const a = pts[i]; if ((a[1] - limit) * (b[1] - limit) < 0) cuts.push(a[0] + (limit - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); if (b[1] === limit) cuts.push(b[0]); });
  assert.deepEqual(cuts, [8, 11]); assert.equal(n.answer, cuts[1] - cuts[0]);
  const top = pts.reduce((a, b) => (b[1] > a[1] ? b : a)); assert.deepEqual(n.commonErrors.map((e) => e.value), [cuts[1] - top[0], pts[pts.length - 1][0] - pts[0][0]]);
  pts.forEach(([h, v]) => assert.match(n.figure.alt.vi, new RegExp(v + ' lúc ' + h + ' giờ')));
});
test(ID + ': pictures show the door, the keys and the glucose as the text says', () => {
  const gap = (i) => +chain[i].svg.match(/data-gap="(\d+)"/)[1];
  assert.ok(gap(1) > gap(3) && gap(3) > gap(2)); assert.deepEqual([1, 2, 3].map((i) => count(chain[i].svg, 'class="key"')), [1, 0, 3]);
  assert.ok(count(chain[2].svg, 'class="glu"') > count(chain[1].svg, 'class="glu"'));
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
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(H.svgWords(Q['b8db-p1'].figure.svg, 'vi') + Q['b8db-p1'].figure.alt.vi, /(^|\D)3 giờ|thận|nước tiểu/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /thấp|hạ đường/);
});

/* ===== Widget ===== */
const TASKS = ['b8db-t1', 'b8db-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the case data', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.GAMES.forEach((g, i) => { const kinds = i ? ['call', 'sugar', 'usual'] : ['down', 'hold', 'up'];
    g.cases.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), kinds); assert.equal(c.opts[c.answer], c.cause); });
    kinds.forEach((k) => assert.equal(g.cases.filter((c) => c.cause === k).length, 2)); });
  // Rules read from the words: food just eaten or no insulin -> up; insulin at work without new food -> down; healthy between meals -> hold.
  M.MOVES.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /vừa ăn xong|gần như không làm insulin/.test(t) ? 'up' : /tiêm insulin|mức cao nhất/.test(t) ? 'down' : 'hold', c.id); });
  M.HELPS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /ú ớ|lịm đi/.test(t) ? 'call' : /run tay|chóng mặt/.test(t) ? 'sugar' : 'usual', c.id); if (c.cause === 'sugar') assert.match(t, /trả lời rõ|uống được/); });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="found"/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    assert.equal(svg.match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    if (!gi) assert.equal(+svg.match(/data-end="(\d+)"/)[1], { up: 58, hold: 112, down: 166 }[c.cause]);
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
  H.checkSeenBefore(lesson, states(), 'b8db-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['sô cô la', 'nước cam', 'không đường', 'bánh kem', 'kiến', 'cúm', 'nước táo', 'nước ép', '15 phút', 'thầy dạy thay', 'khoai', 'bún'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
