'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-organ-donation';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8od-c1': 2, 'b8od-c2': 1, 'b8od-p2': 2, 'b8od-p3': 0, 'b8od-p4': 3, 'b8od-p5': 1, 'b8od-p6': 0, 'b8od-a1': 3, 'b8od-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8od-c1', 'b8od-c2', 'b8od-p1', 'b8od-p2', 'b8od-p3', 'b8od-p4', 'b8od-p5', 'b8od-p6', 'b8od-a1', 'b8od-a2', 'b8od-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'a3'].map((k) => Q['b8od-' + k].type + '/' + Q['b8od-' + k].kind), ['numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/find-error', 'mcq/what-if', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 3, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  chain.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, H.wordCount(i.text.vi) + ' ' + i.text.vi));
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-organ-donation'[^\n]*'(b8od-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Law, health and tone ===== */
test(ID + ': law and health lines are right, calm and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8od-r' + n).back, all = words(lesson);
  assert.match(by('warning')[0].vi, /mua bán thận.*đừng trả lời.*Kể ngay với bố mẹ/); assert.match(by('warning')[0].en, /do not reply.*parents/);
  assert.match(by('myth')[0].vi, /ca mổ lớn, có rủi ro.*hằng năm/); assert.match(by('tip')[0].vi, /người lớn con tin/);
  assert.match(chain[6].text.vi, /đủ 18 tuổi và tự mình muốn. Trẻ em không đăng ký, và không ai được ép ai/); assert.match(chain[8].text.vi, /Luật cấm mua bán/); assert.match(card(4).vi, /đủ 18 tuổi.*Đổi ý cũng được/); assert.match(card(3).vi, /Không được tự ý bỏ thuốc/);
  assert.match(chain[10].text.vi, /máy lọc máu/); assert.match(Q['b8od-p3'].explain.vi, /hỏi bác sĩ/);
  // Death is named in one plain sentence only; nothing graphic; nobody is told to register.
  assert.equal((all.match(/đã mất|qua đời|chết|tử vong/g) || []).length, 1); assert.equal((all.match(/\b(died|dead|death|deceased)\b/g) || []).length, 1);
  assert.doesNotMatch(all, /chết não|brain death|dao mổ|rạch|scalpel|SGK|chữa khỏi hẳn|\bmg\b|tacrolimus|prednisolone/i);
  Object.values(Q).filter((q) => q.options).forEach((q) => assert.doesNotMatch(H.right(q, 'vi'), /ích kỉ|đăng ký ngay/));
  assert.match(Q['b8od-a3'].explain.vi, /không hiến tạng vẫn có thể rất tốt bụng/); assert.match(words(S.apply.mission), /không cần ai phải quyết định/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['75/2006/QH11', '2028-01-01', 'daibieunhandan.vn', 'EB124', 'kidney.org', 'niddk.nih.gov', 'nhsbt.nhs.uk', 'medlineplus.gov', 'jci.org', 'nei.nih.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
  [S.hook.scenario.vi, S.explore.intro.vi, Q['b8od-p1'].prompt.vi].forEach((x) => assert.match(x, /giả sử/i));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8od-p1'], one = +n.prompt.vi.match(/(\d+) mL/)[1], more = +n.prompt.vi.match(/(\d+)%/)[1], now = one * (100 + more) / 100;
  assert.deepEqual([one, more], [50, 40]); assert.equal(n.answer, now / (2 * one) * 100);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [one / (2 * one) * 100, now / one * 100, one + more]); assert.match(n.explain.vi, /50 \+ 20 = 70 mL/);
});
test(ID + ': p2, the new kidney is lower than the old ones and has blood in, blood out and a way to the bladder', () => {
  const svg = Q['b8od-p2'].figure.svg, ks = Array.from(svg.matchAll(/translate\((\d+) (\d+)\) scale\(0\.7\d?\)/g), (m) => [+m[1], +m[2]]);
  assert.equal(ks.length, 3); assert.equal(ks[0][1], ks[1][1]); assert.ok(ks[2][1] > ks[0][1] + 60);
  const end = (col) => svg.match(new RegExp('d="([^"]+)" fill="none" stroke="' + col + '"'))[1].match(/L(\d+),(\d+)$/).slice(1).map(Number);
  ['#dc2626', '#2563eb'].forEach((c) => { const [x, y] = end(c); assert.ok(Math.hypot(x - ks[2][0], y - ks[2][1]) < 24, c); });
  assert.match(svg, /M232,214 Q224,232 212,236" fill="none" stroke="#ca8a04"/); assert.doesNotMatch(H.svgWords(svg, 'vi'), /máu|nước tiểu/);
});
test(ID + ': pictures say what the text says', () => {
  const kid = (s) => count(s, 'M0,-36 C26,-38'); assert.equal(kid(chain[0].svg), 3, 'two kidneys, then one');
  assert.equal(count(chain[3].svg, 'class="mark"'), 6, 'the foreign cell has square marks'); assert.match(H.svgWords(chain[6].svg, 'vi'), /18/); assert.match(chain[8].svg, /stroke="#dc2626" stroke-width="6"/);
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
  [lesson.summary, S.hook.scenario, S.hook.figure.alt].forEach((x) => { assert.doesNotMatch(x.vi, /miễn dịch|vật lạ|chống lại|thải ghép/); assert.doesNotMatch(x.en, /immune|foreign|fight|reject/); });
});

/* ===== Widget ===== */
const TASKS = ['b8od-t1', 'b8od-t2'];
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
  M.CHANGE.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['down', 'same', 'up']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.OUT[c.cause]); });
  // One kidney left: it filters more and grows; ureters 2 to 1 and the total fall; liver size and daily life come back.
  assert.deepEqual(M.CHANGE.map((c) => c.cause), ['up', 'same', 'down', 'up', 'down', 'same']);
  M.NEWS.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['bad', 'no', 'yes']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.SAY[c.cause]); });
  // A message is a bad sign exactly when it offers money or a gift.
  M.NEWS.forEach((c) => assert.equal(c.cause === 'bad', /trả mấy trăm triệu|có quà/.test(c.ask.vi), c.id));
  [M.CHANGE, M.NEWS].forEach((g) => new Set(g.map((c) => c.cause)).forEach((k) => assert.equal(g.filter((c) => c.cause === k).length, 2)));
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
    if (!gi) { const [h0, h1] = Array.from(svg.matchAll(/class="bar" data-h="(\d+)"/g), (m) => +m[1]); assert.equal(Math.sign(h1 - h0), { up: 1, same: 0, down: -1 }[c.cause]); }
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
  H.checkSeenBefore(lesson, states(), 'b8od-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['sinh đôi', '70%', '40%', 'bụng dưới', 'dự thảo', 'đổi ý', 'rút lời', 'mắc nợ', 'nghèo', 'video', 'cúm', 'quyên góp', 'chuyển tiền', 'ích kỉ', 'gọi hỏi'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
