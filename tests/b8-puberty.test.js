'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-puberty';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8pu-c1': 2, 'b8pu-c2': 0, 'b8pu-p1': 1, 'b8pu-p2': 3, 'b8pu-p3': 1, 'b8pu-p5': 2, 'b8pu-p6': 0, 'b8pu-a1': 1, 'b8pu-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['b8pu-c1', 'b8pu-c2', 'b8pu-p1', 'b8pu-p2', 'b8pu-p3', 'b8pu-p4', 'b8pu-p5', 'b8pu-p6', 'b8pu-a1', 'b8pu-a2', 'b8pu-a3']);
  assert.deepEqual([Q['b8pu-p4'].type, Q['b8pu-a3'].type, Q['b8pu-p1'].kind, Q['b8pu-p2'].kind, Q['b8pu-p6'].kind, Q['b8pu-p3'].kind], ['numeric', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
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
  const ids = Array.from(src.matchAll(/'b8-puberty'[^\n]*'(b8pu-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.equal(ids.length, 11);
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8pu-r' + n).back;
  assert.match(by('warning')[0].vi, /Đừng tự uống.*mua trên mạng.*đi khám/); assert.match(by('warning')[0].en, /bought online.*doctor/);
  assert.match(by('real')[0].vi, /Cơ thể con là của con.*người lớn mình tin.*gọi 111, miễn phí/); assert.match(by('real')[0].en, /in Vietnam call 111, free/);
  assert.match(chain[7].text.vi, /con gái thường bắt đầu lúc 8 đến 13 tuổi, con trai 9 đến 14/i);
  assert.match(chain[10].text.vi, /chừng 4 giờ.*đừng để quá 6 giờ.*Rửa tay trước và sau/); assert.match(chain[12].text.vi, /mộng tinh, chuyện này bình thường/);
  assert.match(chain[14].text.vi, /trước 8 tuổi.*trước 9 tuổi.*qua 14 tuổi.*đi khám/); assert.match(chain[15].text.vi, /hơn 7 ngày.*1 đến 2 giờ.*đi khám.*chóng mặt thì đi ngay/i);
  assert.match(card(3).vi, /trước 8 tuổi.*trước 9 tuổi.*qua 14 tuổi/); assert.match(card(4).vi, /4 giờ.*Hơn 7 ngày.*1 đến 2 giờ.*đi ngay/); assert.match(card(5).vi, /Không phải lỗi của con.*111/);
  assert.match(Q['b8pu-p4'].explain.vi, /21 tới 45 ngày.*hơn 3 tháng.*15 tuổi chưa có kinh/); assert.match(Q['b8pu-a2'].explain.vi, /người lớn đi cùng.*115/);
  assert.match(Q['b8pu-a3'].model.vi, /không làm gì sai.*nói với bố/); assert.match(S.hook.reveal.vi, /không làm gì sai/);
  // The night-time change of boys is told once, in one plain chain line.
  assert.equal((words(lesson).match(/mộng tinh/g) || []).length, 1);
  assert.doesNotMatch(words(lesson) + words(model().GAMES), /SGK|xuất tinh|dương vật|âm đạo|quan hệ tình dục|ejaculat|erection|penis|vagina|\bsex(?! glands)\b|\bmg\b|ibuprofen|xấu xí|bẩn thỉu/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'nhs.uk', 'acog.org', 'cdc.hue.gov.vn', 'bvhungvuong.vn', 'endocrine.org', 'nemours.org', 'tongdai111.vn', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers and pictures ===== */
test(ID + ': p4, the cycle is recomputed from the two dates in the prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const [a, b] = Array.from(Q['b8pu-p4'].prompt[l].matchAll(/(\d+)\/(\d+)/g), (m) => Date.UTC(2026, m[2] - 1, +m[1]) / 864e5);
    assert.equal(b - a, Q['b8pu-p4'].answer); assert.ok(b - a >= 21 && b - a <= 45);
  });
  assert.match(H.svgWords(Q['b8pu-p4'].figure.svg, 'vi'), /3\/3.*10\/4/);
  Q['b8pu-p4'].commonErrors.forEach((e) => assert.notEqual(e.value, Q['b8pu-p4'].answer));
});
test(ID + ': p6 and a2, the times in the stories break the rules taught', () => {
  const [h, m, h2, m2] = Q['b8pu-p6'].prompt.vi.match(/(\d+):(\d+).*?(\d+):(\d+)/).slice(1).map(Number), worn = h2 + m2 / 60 - h - m / 60;
  assert.equal(worn, 10.5); assert.ok(worn > 6); assert.match(Q['b8pu-p6'].explain.vi, /10 tiếng rưỡi/);
  const [from, to, pads] = Q['b8pu-a2'].options[3].text.vi.match(/\d+/g).map(Number), gap = (to - from) / pads; assert.ok(gap >= 1 && gap <= 2);
  assert.ok(Number(Q['b8pu-a2'].options[0].text.vi.match(/\d+/)[0]) <= 45);
  const age = Number(Q['b8pu-a2'].options[1].text.vi.match(/\d+/)[0]); assert.ok(age >= 9 && age <= 14);
});
test(ID + ': pictures carry the numbers of the text', () => {
  const box = (svg, c) => { const m = svg.match(new RegExp('class="' + c + '" x="([\\d.]+)" y="[\\d.]+" width="([\\d.]+)"')); return [+m[1], +m[1] + +m[2]].map((x) => (x - 60) / 28 + 5); };
  assert.deepEqual(box(chain[7].svg, 'girl'), [8, 13]); assert.deepEqual(box(chain[7].svg, 'boy'), [9, 14]); assert.deepEqual(box(chain[14].svg, 'usual'), [8, 14]);
  assert.equal(count(chain[8].svg, 'class="red"'), 5); assert.equal(count(chain[15].svg, 'class="red"'), 9);
  assert.match(chain[10].svg, /class="sector" data-hours="4"/); assert.match(chain[15].svg, /class="sector" data-hours="2"/);
  const days = Array.from(chain[9].svg.matchAll(/data-days="(\d+)"/g), (m) => +m[1]); assert.equal(new Set(days).size, 3); days.forEach((d) => assert.ok(d >= 21 && d <= 45));
  assert.equal(count(chain[4].svg, 'class="plate"'), 1); assert.equal(count(chain[4].svg, 'class="closed"'), 1);
  // p1: the two sides get the same signal.
  const s = Q['b8pu-p1'].figure.svg; assert.equal(count(s, 'class="hormone"'), 4); assert.equal(count(s, 'class="second"'), 2);
  // Hook: the same trousers, longer legs.
  const ends = Array.from(S.hook.figure.svg.matchAll(/class="trousers" d="M-18,(-\d+) H18 L16,(-\d+)/g), (m) => +m[2] - +m[1]); assert.deepEqual(ends, [78, 78]);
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.equal(H.svgWords(Q['b8pu-p1'].figure.svg, 'vi').replace(/[^AB]/g, ''), 'AB'); assert.doesNotMatch(Q['b8pu-p1'].figure.alt.vi, /buồng trứng|tinh hoàn|khác/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /não|hormone/); assert.doesNotMatch(H.svgWords(Q['b8pu-p4'].figure.svg, 'vi'), /38/);
});

/* ===== Widget ===== */
const TASKS = ['b8pu-t1', 'b8pu-t2'];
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
  M.CHANGES.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['bone', 'mood', 'sweat']); assert.equal(c.opts[c.answer], c.cause); });
  ['bone', 'mood', 'sweat'].forEach((k) => assert.equal(M.CHANGES.filter((c) => c.cause === k).length, 2));
  M.CHANGES.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /quần|giày/.test(t) ? 'bone' : /áo/.test(t) ? 'sweat' : 'mood', c.id); });
  M.ACTS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['calm', 'clinic', 'tell']); assert.equal(c.opts[c.answer], c.cause); });
  ['calm', 'clinic', 'tell'].forEach((k) => assert.equal(M.ACTS.filter((c) => c.cause === k).length, 2));
  // One rule: outside the usual range -> doctor; someone makes the child afraid -> adult; otherwise all is well.
  M.ACTS.forEach((c) => { const t = c.ask.vi.replace(/\u00a0/g, ' '); assert.equal(c.cause, /sợ/.test(t) ? 'tell' : /mới 6 tuổi|ngày thứ chín/.test(t) ? 'clinic' : 'calm', c.id); });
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
  H.checkSeenBefore(lesson, states(), 'b8pu-c1');
  const early = (words([S.hook, S.explore, S.why.blocks.slice(0, 3)]) + words(states())).toLowerCase();
  ['nước hoa', 'chưa nhận được lệnh', 'thử máu'].forEach((x) => assert.ok(!early.includes(x), x));
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['estrogen', 'testosterone', 'thanh quản', 'ngừng cao sớm', 'ra ít thì', '25 tuổi', 'canxi', 'buộc áo', '45 ngày', 'nâu đỏ', 'lảo đảo'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
