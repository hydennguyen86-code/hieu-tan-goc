'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-liver';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8lv-c1': 2, 'b8lv-c2': 0, 'b8lv-p2': 1, 'b8lv-p3': 3, 'b8lv-p4': 1, 'b8lv-p5': 2, 'b8lv-p6': 0, 'b8lv-a1': 3, 'b8lv-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8lv-c1', 'b8lv-c2', 'b8lv-p1', 'b8lv-p2', 'b8lv-p3', 'b8lv-p4', 'b8lv-p5', 'b8lv-p6', 'b8lv-a1', 'b8lv-a2', 'b8lv-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a3'].map((k) => Q['b8lv-' + k].type + '/' + Q['b8lv-' + k].kind), ['numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'mcq/find-error', 'open/explain']);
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
  const ids = Array.from(src.matchAll(/'b8-liver'[^\n]*'(b8lv-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8lv-r' + n).back;
  assert.match(by('warning')[0].vi, /Mắt vàng, da vàng, nước tiểu sẫm.*đi khám ngay.*quá liều.*tới bệnh viện/); assert.match(by('warning')[0].en, /see a doctor at once.*go to hospital/);
  assert.match(by('myth')[1].vi, /viêm gan B là lây\? Không\..*Đừng ai xa lánh/); assert.match(by('real')[0].vi, /đừng chê ai.*bố mẹ hoặc bác sĩ sẽ nói thêm/);
  assert.match(chain[8].text.vi, /đừng tự uống.*đừng tự thêm liều/); assert.match(chain[9].text.vi, /viêm gan A và E.*đồ ăn, nước uống/); assert.match(chain[10].text.vi, /B và C lây qua máu.*mẹ sang con/);
  assert.match(chain[11].text.vi, /vaccine phòng viêm gan A và B, chưa có cho C.*24 giờ/);
  assert.match(H.right(Q['b8lv-c2'], 'vi'), /gạc.*gọi thầy cô.*không chạm máu/); assert.match(Q['b8lv-p6'].explain.vi, /nói với mẹ và tới bệnh viện ngay/); assert.match(Q['b8lv-a2'].explain.vi, /không phải lỗi của Bình/);
  assert.match(Q['b8lv-a1'].explain.vi, /không được uống/); assert.match(card(5).vi, /dù chưa thấy mệt/);
  // No dose, no sexual route, no blame, no promise, no textbook name.
  assert.doesNotMatch(words(lesson), /SGK|tình dục|sexual|\bmg\b|mg\/kg|viên mỗi|béo|obes|overweight|chữa khỏi|khỏi hẳn/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'moh.gov.vn', 'benhviennhitrunguong.gov.vn', 'cdc.gov', 'niddk.nih.gov', 'medlineplus.gov', 'nhs.uk', 'NBK279393', 'NBK551679', 'karger.com', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8lv-p1'], [eve, morn] = Array.from(n.prompt.vi.matchAll(/(\d+) giờ (?:tối|sáng)/g), (m) => +m[1]), [full, each] = Array.from(n.prompt.vi.matchAll(/(\d+) g(?= )/g), (m) => +m[1]);
  assert.deepEqual([eve, morn, full, each], [8, 6, 90, 5]); const hours = 24 - (eve + 12) + morn; assert.equal(hours, 10);
  assert.equal(n.answer, full - hours * each); assert.deepEqual(n.commonErrors.map((e) => e.value), [hours * each, full - (eve - morn) * each]);
  ['vi', 'en'].forEach((l) => assert.ok(n.explain[l].includes('10 · 5 = 50') && n.explain[l].includes('90 − 50 = 40')));
});
test(ID + ': p2, only in the right test does the blood gain glucose in the liver', () => {
  const v = H.svgWords(Q['b8lv-p2'].figure.svg, 'vi').match(/\d,\d/g).map((x) => +x.replace(',', '.')), e = H.svgWords(Q['b8lv-p2'].figure.svg, 'en').match(/\d\.\d/g).map(Number);
  assert.deepEqual(v, e); assert.deepEqual(v, [8.6, 6.9, 4.4, 5.1]); assert.ok(v[1] < v[0] && v[3] > v[2]); assert.match(H.right(Q['b8lv-p2'], 'vi'), /Lần 2/);
  assert.equal((v[0] - v[1]).toFixed(1), '1.7'); assert.equal((v[3] - v[2]).toFixed(1), '0.7'); assert.doesNotMatch(H.svgWords(Q['b8lv-p2'].figure.svg, 'vi'), /đói|no|ăn/);
});
test(ID + ': p4 picture shows the four options and marks none', () => {
  const w = H.svgWords(Q['b8lv-p4'].figure.svg, 'vi').toLowerCase(); Q['b8lv-p4'].options.forEach((o) => assert.ok(w.includes(o.text.vi.split(',')[0].toLowerCase()), o.text.vi)); assert.doesNotMatch(w, /máu|riêng/);
});
test(ID + ': pictures of the liver say what the text says', () => {
  const n = (svg, c) => count(svg, 'class="' + c + '"'), store = chain[2].svg, back = chain[3].svg;
  assert.ok(n(store, 'in') > n(store, 'out') && n(store, 'kept') > n(back, 'kept')); assert.ok(n(back, 'out') > n(back, 'in'));
  const big = chain[5].svg.match(/class="fat"[^>]* r="44"/g), all = n(chain[5].svg, 'fat'); assert.equal(big.length, 1); assert.equal(all, 11);
  assert.equal(n(chain[7].svg, 'load'), 17); assert.equal(n(chain[12].svg, 'fat'), 10);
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
  assert.doesNotMatch(S.hook.figure.alt.vi, /hại|thêm việc|nghỉ/);
});

/* ===== Widget ===== */
const TASKS = ['b8lv-t1', 'b8lv-t2'];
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
  [[M.WORK, M.JOBS], [M.TRIPS, M.WAYS]].forEach(([cases, names]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), Object.keys(names).sort()); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], names[c.cause]); });
    Object.keys(names).forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2, k));
  });
  // Just eaten: store. Long without food: give back. A medicine or ammonia: change.
  M.WORK.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /vừa ăn xong|Tiệc sinh nhật vừa xong/.test(t) ? 'keep' : /chưa ăn/.test(t) ? 'give' : /thuốc|ammonia/.test(t) ? 'change' : '', c.id); });
  // Dirty water or hands: food. Needle or birth: blood. Hug or shared meal with hepatitis B: none.
  M.TRIPS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /nước bẩn|không rửa tay/.test(t) ? 'food' : /kim|sinh em bé/.test(t) ? 'blood' : /viêm gan B.*(ôm nhau|ăn chung)/.test(t) ? 'none' : '', c.id); });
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
    if (!gi) { const n = (k) => count(svg, 'class="' + k + '"'); assert.ok(c.cause === 'keep' ? n('in') > n('out') : c.cause === 'give' ? n('out') > n('in') : n('in') === n('out'), c.id); }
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
  H.checkSeenBefore(lesson, states(), 'b8lv-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['dưới lưỡi', '8 giờ tối', 'mmol', 'cháo gan', 'bàn chải', 'nước suối', '12 giờ', 'nước rửa bát', 'trà sữa', 'gạc', 'nướu', 'virus khác'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
