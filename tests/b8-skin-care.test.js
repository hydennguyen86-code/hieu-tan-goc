'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-skin-care';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8sc-c1': 2, 'b8sc-c2': 0, 'b8sc-p2': 1, 'b8sc-p3': 3, 'b8sc-p4': 1, 'b8sc-p5': 0, 'b8sc-p6': 3, 'b8sc-a1': 2 };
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
  assert.deepEqual(Object.keys(Q), ['b8sc-c1', 'b8sc-c2', 'b8sc-p1', 'b8sc-p2', 'b8sc-p3', 'b8sc-p4', 'b8sc-p5', 'b8sc-p6', 'b8sc-a1', 'b8sc-a2', 'b8sc-a3']);
  assert.deepEqual([Q['b8sc-p1'].type, Q['b8sc-a2'].type, Q['b8sc-a3'].type, Q['b8sc-p2'].kind, Q['b8sc-p3'].kind, Q['b8sc-p4'].kind], ['order', 'numeric', 'open', 'connect', 'what-if', 'find-error']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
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
  const ids = Array.from(src.matchAll(/'b8-skin-care'[^\n]*'(b8sc-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text);
  assert.match(by('warning')[0].vi, /nóng, đỏ, sưng đau.*khám ngay hôm đó.*115/); assert.match(by('warning')[0].en, /that day.*115/);
  assert.match(by('real')[0].vi, /không phải lỗi của ai.*người lớn mà con tin/); assert.match(by('real')[0].en, /nobody’s fault.*adult you trust/);
  const care = S.review.cards.find((c) => c.id === 'b8sc-r2').back;
  assert.match(care.vi, /ngày hai lần.*không nặn.*vài tuần.*đi khám/); assert.match(care.en, /twice a day.*no squeezing.*weeks.*doctor/);
  assert.match(Q['b8sc-p4'].explain.vi, /4 đến 6 tuần.*cùng một lúc.*nhân viên y tế.*dưới 2 tuổi phải hỏi bác sĩ/);
  assert.match(Q['b8sc-p5'].explain.vi, /không phải lỗi/); assert.match(Q['b8sc-p6'].explain.vi, /115/);
  assert.match(Q['b8sc-c2'].explain.vi, /thôi bôi, đi khám.*đủ ngày/);
  assert.match(Q['b8sc-a3'].model.vi, /đừng mua thêm.*thôi bôi.*da liễu.*mang theo hũ/); assert.match(Q['b8sc-a3'].explain.vi, /bác sĩ theo dõi/);
  assert.doesNotMatch(words(lesson), /SGK|permethrin|ivermectin|clotrimazole|kháng sinh|antibiotic|isotretinoin|benzoyl|\bmg\b|xấu xí|da xấu|đẹp|trắng da|ở dơ|lười|ugly|pretty|beautiful/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'nhs.uk', 'aad.org', 'cdc.gov', 'dermnetnz.org', 'openstax.org', 'Bệnh viện Da liễu Trung ương', '06/2011/TT-BYT', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers worked out again ===== */
test(ID + ': a2 the extra part, from the prompt and from the picture', () => {
  const q = Q['b8sc-a2'];
  ['vi', 'en'].forEach((l) => {
    const n = q.prompt[l].match(/\d+/g).map(Number), has = (x) => assert.ok(n.includes(x), l + ' ' + x);
    const bars = Array.from(q.figure.svg.matchAll(/class="bar" data-n="(\d+)"[^>]* width="(\d+)"/g), (m) => [+m[1], +m[2]]);
    assert.equal(bars.length, 2); bars.forEach(([k, w]) => { has(k); assert.equal(w, 3 * k); }); has(100);
    assert.equal(bars[0][0] - bars[1][0], q.answer); assert.match(q.prompt[l], /giả sử|made-up/);
    assert.deepEqual(plainCopy(q.commonErrors.map((e) => e.value)), [bars[0][0], bars[1][0], bars[0][0] + bars[1][0]]);
  });
  assert.equal(count(q.figure.svg, 'width="300"'), 2, 'both bars stand for 100 people');
});
test(ID + ': p1 follows hormone, oil, plug, bacteria, soreness; chain pictures show the same steps', () => {
  const o = Q['b8sc-p1'].items.map((i) => i.text.vi); [/androgen/, /Tuyến nhờn lớn/, /Miệng lỗ kín/, /vi khuẩn đông/, /Bạch cầu.*đỏ và đau/].forEach((r, i) => assert.match(o[i], r));
  const gland = Array.from(chain[1].svg.matchAll(/class="gland" data-r="(\d+)"/g), (m) => +m[1]); assert.equal(gland.length, 2); assert.ok(gland[0] < gland[1]);
  assert.equal(count(chain[0].svg, 'class="plug"'), 0); assert.deepEqual(Array.from(chain[2].svg.matchAll(/data-kind="(\w+)"/g), (m) => m[1]), ['white', 'black']);
  assert.equal(count(chain[3].svg, 'class="germ"'), 6); assert.equal(count(chain[3].svg, 'class="sore"'), 0);
  assert.equal(count(chain[4].svg, 'class="germ"'), 6); assert.equal(count(chain[4].svg, 'class="sore"'), 1); assert.equal(count(chain[4].svg, 'class="white"'), 4);
  assert.equal(count(S.hook.figure.svg, 'class="spot"'), 5); assert.equal(count(S.hook.figure.svg, 'class="mud"'), 4);
  assert.equal(count(chain[8].svg, 'class="egg"'), 3); assert.equal(count(chain[8].svg, 'class="mite"'), 1);
});
test(ID + ': p2 the sweat tube reaches the surface and stays away from the pore', () => {
  const svg = Q['b8sc-p2'].figure.svg, d = svg.match(/class="duct" d="M(\d+),(\d+)/).slice(1).map(Number), top = +svg.match(/<rect x="14" y="(\d+)"/)[1];
  assert.equal(d[1], top); assert.ok(d[0] - (20 + 156) > 60); assert.equal(count(svg, 'class="plug"'), 1);
  assert.equal(count(Q['b8sc-a1'].figure.svg, 'class="spot"'), 8); assert.match(Q['b8sc-a1'].figure.alt.vi, /^.*Tám hạt/);
  Array.from(Q['b8sc-a1'].figure.svg.matchAll(/class="spot" cx="\d+" cy="(\d+)"/g)).forEach((m) => assert.ok(+m[1] < 100, 'on the forehead'));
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
  assert.equal(H.svgWords(Q['b8sc-a1'].figure.svg, 'vi'), ''); assert.doesNotMatch(Q['b8sc-a1'].figure.alt.vi, /sáp|dầu/);
  assert.doesNotMatch(Q['b8sc-p2'].figure.alt.vi, /mồ hôi (ra|chảy)|riêng/); assert.doesNotMatch(H.svgWords(Q['b8sc-a2'].figure.svg, 'vi') + Q['b8sc-a2'].figure.alt.vi, /18/);
});

/* ===== Widget ===== */
const TASKS = ['b8sc-t1', 'b8sc-t2'];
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
  M.PORES.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['open', 'plug', 'sore']); assert.equal(c.opts[c.answer], !c.closed ? 'open' : c.germs ? 'sore' : 'plug', c.id); });
  ['open', 'plug', 'sore'].forEach((k) => assert.equal(M.PORES.filter((c) => c.opts[c.answer] === k).length, 2));
  M.SIGNS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['fungus', 'mite', 'pore']); assert.equal(c.opts[c.answer], c.cause); });
  ['fungus', 'mite', 'pore'].forEach((k) => assert.equal(M.SIGNS.filter((c) => c.cause === k).length, 2));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="(sore|plug|flow|germ|found)"/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    if (c.cause) assert.equal(svg.match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    else { const k = c.opts[c.answer]; assert.deepEqual([svg.includes('class="flow"'), svg.includes('class="plug"'), svg.includes('class="sore"')], [k === 'open', k !== 'open', k === 'sore'], c.id); }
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
  H.checkSeenBefore(lesson, states(), 'b8sc-c1');
  const early = (words([S.hook, S.explore, S.why.blocks.slice(0, 2)]) + words(states())).toLowerCase();
  ['lòng bàn tay', 'không có tuyến nhờn', 'mồ hôi', 'nặn', 'sáp', 'corticoid'].forEach((x) => assert.ok(!early.includes(x), x));
  const learn = (words([S.hook, S.explore, S.why, S.summary]) + words(states())).toLowerCase();
  ['ống riêng', 'nặn', 'ấn', 'sáp', 'chữa cùng', 'cả nhà cần', 'chung khăn', '18 bạn', 'so với nhóm'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
