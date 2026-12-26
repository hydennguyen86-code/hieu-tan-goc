'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-taste-smell';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8ts-c1': 1, 'b8ts-c2': 3, 'b8ts-p2': 3, 'b8ts-p3': 0, 'b8ts-p4': 2, 'b8ts-p5': 1, 'b8ts-a1': 2, 'b8ts-a2': 0 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8ts-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a3'].map((k) => Q['b8ts-' + k].type + '/' + Q['b8ts-' + k].kind), ['order/explain', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(chain.length, 13);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-taste-smell'[^\n]*'(b8ts-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts and safety ===== */
test(ID + ': facts and safety lines are right and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8ts-r' + n).back;
  ['ngọt', 'mặn', 'chua', 'đắng', 'umami'].forEach((w) => [chain[0].text.vi, card(1).vi, H.svgWords(chain[0].svg, 'vi')].forEach((t) => assert.ok(t.toLowerCase().includes(w), w)));
  assert.match(by('myth')[0].vi, /Không\. Vùng nào có nụ vị giác cũng nhận đủ các vị/);
  assert.match(by('myth')[1].vi, /Chưa chắc.*Đừng nếm thử/);
  assert.match(by('warning')[0].vi, /không châm lửa, không bật hay tắt điện.*ra chỗ thoáng.*Người lớn.*khoá van.*114/); assert.match(by('warning')[0].en, /go outside/);
  assert.match(by('real')[0].vi, /kể với bố mẹ.*Vài tuần.*đi khám.*đập đầu thì khám ngay/);
  assert.match(chain[6].text.vi, /Ớt đánh thức dây báo nóng, báo đau\. Bạc hà đánh thức dây báo lạnh/); assert.match(chain[8].text.vi, /đừng nếm, đừng ngửi/); assert.match(chain[12].text.vi, /dị ứng/);
  assert.match(H.right(Q['b8ts-p4'], 'vi'), /ra ngoài và báo người lớn/); assert.match(Q['b8ts-p2'].explain.vi, /đừng dụi, xối nhiều nước sạch chừng 15 phút/); assert.match(Q['b8ts-a2'].explain.vi, /mất nhãn hay chất lạ thì không phẩy, không ngửi/);
  assert.match(S.apply.mission.vi, /dị ứng/); assert.match(Q['b8ts-a3'].points[0].vi, /đi khám.*không tự đoán/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|chữa khỏi|khỏi hẳn|\bCOVID/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['nidcd.nih.gov/health/taste-disorders', 'nidcd.nih.gov/health/smell-disorders', 'magazine.medlineplus.gov', 'mcgill.ca', 'msdmanuals.com/vi', 'vinmec.com', 'nhs.uk', 'jstage.jst.go.jp', 'baophapluat.vn', 'now.tufts.edu', 'poison.org', 'ucsd.edu', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p6 recomputed from the prompt and the picture; the named slips are real slips', () => {
  const n = Q['b8ts-p6'], rounds = +n.prompt.vi.match(/(\d+) lượt/)[1], kinds = count(n.figure.svg, 'class="sweet"');
  assert.deepEqual([rounds, kinds], [24, 3]); assert.equal(H.svgWords(n.figure.svg, 'vi').split(' · ').length, kinds);
  let hits = 0; for (let picked = 0; picked < kinds; picked++) for (let said = 0; said < kinds; said++) hits += picked === said ? 1 : 0;
  assert.equal(n.answer, rounds * hits / (kinds * kinds)); assert.deepEqual(n.commonErrors.map((e) => e.value), [rounds / 2, 0, kinds]);
  assert.ok(n.explain.vi.includes('24 : 3 = 8') && n.explain.en.includes('24 ÷ 3 = 8'));
  assert.equal(new Set(Array.from(n.figure.svg.matchAll(/class="sweet"[^>]*fill="([^"]+)"/g), (m) => m[1])).size, 1, 'the sweets look alike');
});
test(ID + ': p1 follows the way from the mouth to the brain', () => {
  const t = Q['b8ts-p1'].items.map((i) => i.text.vi);
  [/Răng/, /sau họng/, /tế bào nhận mùi/, /Dây thần kinh/, /Não ghép/].forEach((re, i) => assert.match(t[i], re));
});
test(ID + ': pictures say what the text says', () => {
  const n = (svg, c) => count(svg, 'class="' + c + '"');
  assert.equal(n(chain[7].svg, 'air1'), n(chain[7].svg, 'air2'), 'the same smell in the air'); assert.equal(n(chain[7].svg, 'signal'), 2);
  assert.ok(n(chain[2].svg, 'front') === 1 && n(chain[2].svg, 'back') === 0); assert.ok(n(chain[3].svg, 'back') === 1 && n(chain[3].svg, 'front') === 0);
  assert.equal(n(chain[10].svg, 'sample'), 2); assert.equal(n(chain[1].svg, 'grain'), 6);
  assert.doesNotMatch(S.hook.figure.alt.vi, /mặn|vị|lưỡi/); assert.doesNotMatch(Q['b8ts-p2'].figure.alt.vi, /thần kinh|nóng|đau/);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')));
});
test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ===== Widget ===== */
const TASKS = ['b8ts-t1', 'b8ts-t2'];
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
  [[M.NEWS, M.WHO], [M.TESTS, M.TRUST]].forEach(([cases, names]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), Object.keys(names).sort()); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], names[c.cause]); });
    Object.keys(names).forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2, k));
  });
  // Salt and umami: tongue. Mint cool and chilli burn: nerve endings. Pandan and fruit kinds: nose.
  M.NEWS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /mặn|ngọt thịt/.test(t) ? 'tongue' : /mát rượi|nóng rát/.test(t) ? 'nerve' : /lá dứa|dâu/.test(t) ? 'nose' : '', c.id); });
  // A strong taste just before: left. Fair ones rinse and mix the order. The rest can be seen.
  M.TESTS.forEach((c) => { const t = c.ask.vi, rinse = /súc miệng/.test(t), mixed = /bốc thăm|được xáo/.test(t); assert.equal(rinse, mixed); assert.equal(c.cause, rinse ? 'fair' : /kẹo bạc hà|mật ong/.test(t) ? 'left' : /cốc thuỷ tinh|màu hồng/.test(t) ? 'see' : '', c.id); });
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
    if (gi) { assert.equal(count(svg, 'class="eye"') > 0, c.cause === 'see'); assert.equal(count(svg, 'class="rest"') > 0, c.cause === 'left'); }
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
  H.checkSeenBefore(lesson, states(), 'b8ts-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['mắt cũng có', 'dụi', 'giòn', 'mềm', 'xay', 'phẩy', 'giọng nói', 'đoán bừa', 'may rủi', 'hai phút', 'bánh đa', 'nước đường', 'cam', 'máy báo', 'mũi có thể đã quen'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
