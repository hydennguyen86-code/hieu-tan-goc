'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-brain-care';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8br-c1': 2, 'b8br-c2': 0, 'b8br-p2': 3, 'b8br-p3': 1, 'b8br-p5': 2, 'b8br-p6': 0, 'b8br-a1': 3, 'b8br-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8br-c1', 'b8br-c2', 'b8br-p1', 'b8br-p2', 'b8br-p3', 'b8br-p4', 'b8br-p5', 'b8br-p6', 'b8br-a1', 'b8br-a2', 'b8br-a3']);
  assert.deepEqual([Q['b8br-p1'].type, Q['b8br-p4'].type, Q['b8br-a3'].type, Q['b8br-p2'].kind, Q['b8br-p3'].kind, Q['b8br-p5'].kind, Q['b8br-p6'].kind], ['order', 'numeric', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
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
  const ids = Array.from(src.matchAll(/'b8-brain-care'[^\n]*'(b8br-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': first-aid lines are safe under every source read, kind, and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8br-r' + n).back;
  const [help, no, side, call, stop, danger, back] = chain.slice(5).map((i) => i.text);
  assert.match(help.vi, /gọi người lớn.*đồng hồ.*dọn vật cứng.*mềm dưới đầu.*nới cổ áo/); assert.match(no.vi, /Đừng giữ chặt.*Chưa tỉnh hẳn thì không cho ăn, uống/);
  assert.match(side.vi, /^Hết giật thì.*nằm nghiêng.*Ở bên tới khi bạn tỉnh hẳn/); assert.match(side.en, /^When the jerking stops/);
  assert.match(call.vi, /Gọi 115 khi cơn quá 5 phút, có cơn nữa, khó thở, bị thương, dưới nước.*lần đầu/); assert.match(call.en, /over 5 minutes.*another.*breathing.*injured.*water.*first/);
  assert.match(stop.vi, /ngừng chơi ngay, báo người lớn, đi khám/); assert.match(danger.vi, /nôn nhiều lần.*khó dậy.*đau tăng dần.*nói líu.*yếu tay.*co giật: gọi 115/); assert.match(back.vi, /Bác sĩ cho phép rồi mới.*sáu bước.*ít nhất một ngày/);
  assert.match(S.hook.reveal.vi, /không nuốt được lưỡi.*gãy răng hay gây nghẹt thở/); assert.match(card(2).vi, /Không giữ chặt, không đưa gì vào miệng\. Hết giật thì cho nằm nghiêng/);
  assert.match(by('warning')[0].vi, /dưới nước.*gọi 115, đừng tự nhảy xuống.*không thay/); assert.match(by('myth')[0].vi, /ma nhập.*lây\? Không.*không phải lỗi của ai/);
  assert.match(by('myth')[1].vi, /ngày đầu phải có người lớn ở cùng, gọi khó dậy thì gọi 115/); assert.match(Q['b8br-a2'].explain.vi, /ít nhất 3 tuần/);
  assert.match(Q['b8br-p2'].explain.vi, /chưa có cách chữa khỏi/); assert.match(Q['b8br-a3'].model.vi, /xoá video/);
  assert.doesNotMatch(words(lesson), /SGK|levodopa|paracetamol|\bmg\b|liều|người điên|dở hơi|lú lẫn hết|chết người|vắt chanh/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'nhs.uk', 'cdc.gov', 'medlineplus.gov', 'epilepsysociety.org.uk', 'alz.org', 'Bệnh viện Nhân dân 115', 'KHÁC NHAU', '3 tuần', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 follows the push from the back to the brain; p4 is recomputed from the times', () => {
  const o = Q['b8br-p1'].items.map((i) => i.text.vi); [/húc vai vào lưng/, /đầu văng/, /sọ đã dừng.*não/, /Tế bào não bị kéo căng/, /Tối đó.*nhức đầu/].forEach((r, i) => assert.match(o[i], r));
  const q = Q['b8br-p4'], at = Array.from(q.prompt.en.matchAll(/(\d+):(\d\d)/g), (m) => +m[1] * 60 + +m[2]);
  assert.equal(at.length, 4); assert.match(q.prompt.en, /9:57 Huy starts to jerk, 10:00 jerking stops/);
  assert.equal(q.answer, at[1] - at[0]); assert.deepEqual(plainCopy(q.commonErrors.map((e) => e.value)), [at[2] - at[0], at[3] - at[0]]);
});
test(ID + ': the pictures show what the lines say', () => {
  const n = (i, s) => count(chain[i].svg, s);
  // epilepsy: 2 of 8 cells fire as usual, all 8 in a seizure
  const [calm, fit] = chain[1].svg.split('translate(212 12)'); assert.deepEqual([calm, fit].map((s) => [count(s, 'class="cell"'), count(s, 'class="fire"')]), [[8, 2], [8, 8]]);
  const shift = Array.from(chain[2].svg.matchAll(/data-dx="(\d+)"/g), (m) => +m[1]); assert.equal(shift[0], 0); assert.ok(shift[1] > 10);
  const [well, ill] = chain[3].svg.split('translate(212 12)'); assert.deepEqual([well, ill].map((s) => [count(s, 'class="cell"'), count(s, 'class="gone"')]), [[8, 0], [3, 5]]);
  assert.equal(n(4, 'class="spot"'), 1); assert.equal(n(5, 'class="pillow"'), 1); assert.equal(count(chain[6].svg, 'stroke="#dc2626" stroke-width="7"'), 6);
  assert.match(chain[7].svg, /data-side="1"/); assert.match(chain[5].svg, /data-side="0"/); assert.equal(n(11, 'class="step"'), 6);
  // the red part of the clock is 5 of 60 minutes: 30 degrees
  const m = chain[8].svg.match(/class="five" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A\S+ 0 0 1 ([\d.]+),([\d.]+)/).slice(1).map(Number), a = (x, y) => Math.atan2(y - m[1], x - m[0]) * 180 / Math.PI;
  assert.ok(Math.abs(a(m[4], m[5]) - a(m[2], m[3]) - 30) < 0.5);
  // p2: A has 12 dots, B 4, as the alt says
  const [x, y] = Q['b8br-p2'].figure.svg.split('<g class="b">'); assert.deepEqual([count(x, 'class="dopa"'), count(y, 'class="dopa"')], [12, 4]); assert.match(Q['b8br-p2'].figure.alt.vi, /12 chấm cam.*4 chấm cam/);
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
  assert.equal(H.svgWords(Q['b8br-p2'].figure.svg, 'vi').replace(/[^AB]/g, ''), 'AB'); assert.doesNotMatch(Q['b8br-p2'].figure.alt.vi, /thuốc|bù|thiếu/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /cất|động kinh|gãy răng/);
});

/* ===== Widget ===== */
const TASKS = ['b8br-t1', 'b8br-t2'];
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
  M.INSIDE.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['lost', 'shake', 'surge']); assert.equal(c.opts[c.answer], c.cause); });
  M.ACTS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['call', 'stay', 'stop']); assert.equal(c.opts[c.answer], c.cause); });
  // One rule each. Inside: a knock -> jolted; over years -> cells lost; sudden and short -> burst of signals.
  M.INSIDE.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /đập xuống|đụng đầu/.test(t) ? 'shake' : /mỗi năm|nhiều năm/.test(t) ? 'lost' : /ỗng/.test(t) ? 'surge' : '', c.id); });
  // Act: unknown illness or danger signs -> 115; known epilepsy, usual seizure -> stay; a knock without danger signs -> stop.
  M.ACTS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /không ai biết|nôn ba lần/.test(t) ? 'call' : /giống mọi lần|quen thuộc/.test(t) ? 'stay' : /đập vào|cộc đầu/.test(t) ? 'stop' : '', c.id); });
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
  H.checkSeenBefore(lesson, states(), 'b8br-c1');
  const early = (words([S.hook, S.explore, S.why.blocks.slice(0, 2)]) + words(states())).toLowerCase();
  ['bàn tay trái', 'chỉ giật một tay', 'vùng não lo', '7 phút'].forEach((x) => assert.ok(!early.includes(x), x));
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['không ai nhìn đồng hồ', 'húc', 'mọc lại', 'chưa chữa khỏi', 'chưa có cách chữa', 'minh mẫn', 'lạc đường', 'đánh đầu', 'lần thứ năm', 'một cơn thì chưa', 'hai cơn', 'nhức trở lại', 'video', 'đổi chỗ ngồi'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
