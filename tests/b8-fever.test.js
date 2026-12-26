'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-fever';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8fv-c1': 1, 'b8fv-c2': 0, 'b8fv-p2': 2, 'b8fv-p3': 3, 'b8fv-p5': 0, 'b8fv-p6': 1, 'b8fv-a1': 3, 'b8fv-a2': 2 };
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
  assert.deepEqual(Object.keys(Q), ['b8fv-c1', 'b8fv-c2', 'b8fv-p1', 'b8fv-p2', 'b8fv-p3', 'b8fv-p4', 'b8fv-p5', 'b8fv-p6', 'b8fv-a1', 'b8fv-a2', 'b8fv-a3']);
  assert.deepEqual([Q['b8fv-p1'].type, Q['b8fv-p4'].type, Q['b8fv-a3'].type, Q['b8fv-p2'].kind, Q['b8fv-p3'].kind, Q['b8fv-p5'].kind], ['numeric', 'order', 'open', 'connect', 'what-if', 'find-error']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-fever'[^\n]*'(b8fv-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8fv-r' + n).back;
  assert.match(by('warning')[0].vi, /Say nắng.*Gọi 115 ngay.*nước mát/); assert.match(by('warning')[1].vi, /khó thở, môi tím tái, cứng cổ, nói lẫn, rất khó gọi dậy hoặc co giật/); assert.match(by('warning')[1].en, /Call 115.*blue lips.*stiff neck.*fit/);
  assert.match(by('myth')[1].vi, /không diệt được virus.*bác sĩ kê/); assert.match(chain[6].text.vi, /nhiệt kế điện tử/);
  assert.match(chain[7].text.vi, /uống nhiều nước.*Đừng ủ kín, chườm đá hay xoa cồn/); assert.match(chain[8].text.vi, /người lớn đưa, theo đúng nhãn hoặc lời bác sĩ/);
  assert.match(chain[9].text.vi, /Trẻ em không uống aspirin.*Chưa loại trừ sốt xuất huyết.*ibuprofen/); assert.match(chain[9].text.en, /must not take aspirin.*avoid ibuprofen/);
  assert.match(chain[10].text.vi, /trở nặng đúng lúc vừa hạ sốt/); assert.match(chain[11].text.vi, /Đi khám ngay khi đau bụng nhiều, nôn liên tục, chảy máu/);
  assert.match(Q['b8fv-p3'].explain.vi, /Gọi 115.*đừng cho uống gì/); assert.match(Q['b8fv-p5'].explain.vi, /gọi bác sĩ ngay/); assert.match(card(5).vi, /kể cả khi vừa hạ sốt/);
  // No doses anywhere, no textbook name, no end day for the dangerous stage (the sources differ).
  assert.doesNotMatch(words(lesson) + words(plainCopy(model())), /SGK|\bmg\b|\bml\b|\d+ (viên|gói|lần mỗi ngày)|(viên|gói) mỗi|mỗi \d+ giờ|ngày thứ (sáu|bảy)|chết/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'cdc.gov/dengue', 'cdc.gov/antibiotic-use', 'QĐ-BYT', 'haiphong.gov.vn', 'medlineplus.gov', 'nhs.uk', 'merckmanuals.com', 'NBK562334', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
const VAL = (svg, cls) => Array.from(svg.matchAll(new RegExp('class="' + cls + '" data-v="([\\d.]+)"', 'g')), (m) => +m[1]);
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8fv-p1'], [low, kcal, step, pct, , high] = H.numbersIn(n.prompt.vi);
  assert.deepEqual([low, kcal, step, pct, high], [37, 60, 1, 10, 39]);
  const extra = kcal * pct / 100;
  assert.equal(n.answer, kcal + extra * (high - low)); assert.deepEqual(n.commonErrors.map((e) => e.value), [kcal + extra, extra * (high - low)]);
  assert.match(n.explain.vi, /60 \+ 12 = 72/); assert.match(n.explain.en, /60 \+ 12 = 72/);
});
test(ID + ': p4 goes from washing the tip to writing it down', () => {
  const o = Q['b8fv-p4'].items.map((i) => i.text.vi); [/^Rửa/, /giữa hõm nách/, /Khép tay/, /tiếng bíp/, /^Ghi/].forEach((r, i) => assert.match(o[i], r));
});
test(ID + ': c2, only the two armpit readings can be compared, and the later is higher', () => {
  const w = H.svgWords(Q['b8fv-c2'].figure.svg, 'vi'), v = Array.from(w.matchAll(/(3\d,\d)/g), (m) => +m[1].replace(',', '.'));
  assert.deepEqual(v, [38.1, 38.7, 38.5]); assert.equal(count(w, 'nách'), 2); assert.equal(count(w, 'miệng'), 1); assert.ok(v[2] > v[0] && v[1] === Math.max(...v) && v[2] >= 38);
});
test(ID + ': p2, same reading, and only C is below the set level', () => {
  const svg = Q['b8fv-p2'].figure.svg, b = VAL(svg, 'body'), s = VAL(svg, 'set');
  assert.deepEqual(b, [38.2, 38.2, 38.2]); assert.deepEqual(b.map((x, i) => Math.sign(s[i] - x)), [-1, 0, 1]);
});
test(ID + ': p5 labels share one drug; p6 fever drops on day 4; a2 the danger is not the highest number', () => {
  assert.equal(count(H.svgWords(Q['b8fv-p5'].figure.svg, 'vi'), 'paracetamol'), 2);
  const d = VAL(Q['b8fv-p6'].figure.svg, 'day'); assert.equal(d.length, 4); assert.ok(d.slice(0, 3).every((x) => x >= 38) && d[3] < 37.5);
  const t = Q['b8fv-a2'].options.map((o) => H.numbersIn(o.text.vi)[0]), k = Q['b8fv-a2'].options.findIndex((o) => o.correct); assert.equal(t[k], Math.min(...t)); assert.ok(t.every((x) => x >= 38 && x < 40));
});
test(ID + ': pictures show the set level, the germs and the messengers as the text says', () => {
  const at = (i) => [VAL(chain[i].svg, 'body')[0], VAL(chain[i].svg, 'set')[0]];
  let [b, s] = at(0); assert.equal(b, 37); assert.equal(s, 37); [b, s] = at(2); assert.ok(b < s); [b, s] = at(4); assert.ok(b > s && s === 37); [b, s] = at(5); assert.ok(b > 40 && s === 37);
  assert.equal(count(chain[1].svg, 'class="msg"'), 3); assert.equal(count(chain[3].svg, 'class="germ"'), 13);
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
  assert.doesNotMatch(Q['b8fv-p2'].figure.alt.vi, /co mạch|run|tái|mồ hôi/); assert.doesNotMatch(H.svgWords(Q['b8fv-p6'].figure.svg, 'vi') + Q['b8fv-p6'].figure.alt.vi, /xuất huyết|nguy/);
  assert.doesNotMatch(S.hook.figure.alt.vi + H.svgWords(S.hook.figure.svg, 'vi'), /mức đặt|não/);
});

/* ===== Widget ===== */
const TASKS = ['b8fv-t1', 'b8fv-t2'];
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
  M.BODIES.forEach((c) => {
    assert.deepEqual(c.opts.slice().sort(), ['cool', 'hold', 'warm']); assert.equal(c.opts[c.answer], c.cause); assert.equal(c.cause, c.set > c.body ? 'warm' : c.set < c.body ? 'cool' : 'hold');
    const n = H.numbersIn(c.ask.vi); assert.ok(n.includes(c.body) && n.includes(c.set), c.id);
  });
  // One rule for game 2, taken from the words of the rule on screen.
  const call = /thở hổn hển|môi tím|tay chân giật/, see = /chảy máu|sang ngày thứ ba|tiểu một lần/;
  M.FRIENDS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['call', 'doctor', 'home']); assert.equal(c.opts[c.answer], c.cause); assert.equal(c.cause, call.test(c.ask.vi) ? 'call' : see.test(c.ask.vi) ? 'doctor' : 'home', c.id); });
  [M.BODIES, M.FRIENDS].forEach((g) => { const by = {}; g.forEach((c) => { by[c.cause] = (by[c.cause] || 0) + 1; }); assert.deepEqual(Object.values(by), [2, 2, 2]); });
  const late = [38.5, 38.1, 38.7, 38.2, 38.9, 39.6, 39.1, 38.8, 40.5]; M.BODIES.forEach((c) => assert.ok(!late.includes(c.body) && !late.includes(c.set), c.id));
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
    if (!gi) assert.deepEqual([VAL(svg, 'body')[0], VAL(svg, 'set')[0]], [c.body, c.set]);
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
  H.checkSeenBefore(lesson, states(), 'b8fv-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['aspirin của ông', 'kcal', 'hõm nách', 'bíp', 'vitamin', 'gặt lúa', 'cùng phòng', 'rượu', 'xà phòng'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
