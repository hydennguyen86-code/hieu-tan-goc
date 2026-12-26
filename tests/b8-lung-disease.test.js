'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-lung-disease';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8ld-c1': 1, 'b8ld-c2': 3, 'b8ld-p2': 0, 'b8ld-p3': 2, 'b8ld-p4': 1, 'b8ld-p5': 0, 'b8ld-p6': 3, 'b8ld-a1': 2, 'b8ld-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8ld-c1', 'b8ld-c2', 'b8ld-p1', 'b8ld-p2', 'b8ld-p3', 'b8ld-p4', 'b8ld-p5', 'b8ld-p6', 'b8ld-a1', 'b8ld-a2', 'b8ld-a3']);
  assert.deepEqual([Q['b8ld-p1'].type, Q['b8ld-a3'].type, Q['b8ld-p2'].kind, Q['b8ld-p3'].kind, Q['b8ld-p4'].kind, Q['b8ld-p5'].kind], ['order', 'open', 'connect', 'find-error', 'what-if', 'find-error']);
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
  const ids = Array.from(src.matchAll(/'b8-lung-disease'[^\n]*'(b8ld-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8ld-r' + n).back;
  assert.match(by('warning')[0].vi, /gọi người lớn.*115 ngay.*ngồi thẳng/); assert.match(by('warning')[0].en, /adult.*115 at once.*sitting up/);
  assert.match(by('real')[0].vi, /không phải lỗi của ai.*chữa khỏi được/); assert.match(by('real')[0].en, /nobody’s fault.*cured/);
  assert.match(chain[6].text.vi, /hơn 2 tuần thì đi khám/); assert.match(chain[7].text.vi, /Ho ra máu.*ngay trong ngày/); assert.match(chain[8].text.vi, /nói đứt.*lõm.*xanh hay xám.*cấp cứu/);
  assert.match(chain[4].text.vi, /Hen không do mầm bệnh nên không lây/); assert.match(card(2).vi, /không khí.*không lây qua bắt tay hay chung bát/);
  assert.match(card(5).vi, /kháng thuốc.*chữa khỏi được/); assert.match(card(4).vi, /115|Nói đứt.*xám.*lơ mơ/);
  assert.match(Q['b8ld-c2'].explain.vi, /4 đến 6 tháng.*nói với bác sĩ, đừng tự bỏ/); assert.match(Q['b8ld-p2'].explain.vi, /không ai nên dùng ké thuốc.*bác sĩ/);
  assert.match(Q['b8ld-p5'].explain.vi, /115.*ngồi thẳng.*bác sĩ đã dặn/); assert.match(Q['b8ld-a2'].explain.vi, /dừng ngay và báo thầy/);
  assert.match(Q['b8ld-a3'].model.vi, /đừng thôi thuốc.*hỏi bác sĩ.*không phải lỗi/); assert.match(by('myth')[1].vi, /không diệt được virus.*bác sĩ kê/);
  assert.doesNotMatch(words(lesson), /SGK|salbutamol|ventolin|budesonid|corticoid|rifampicin|isoniazid|amoxicillin|\bmg\b|liều|puffs?\b|nhát xịt|chết người|ở dơ|ở bẩn|đáng sợ/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'nhs.uk', 'cdc.gov', 'medlineplus.gov', 'lung.org', 'kcb.vn', 'Bộ Y tế', '2 tuần', '3 tuần', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 goes from exposure through quiet infection to illness', () => {
  const o = Q['b8ld-p1'].items.map((i) => i.text.vi); [/chưa biết/, /lơ lửng/, /hít phải/, /nằm yên.*vẫn khoẻ/, /sinh sôi.*ho dai/].forEach((r, i) => assert.match(o[i], r));
});
test(ID + ': each illness is drawn in its own place; the calendar shows two weeks', () => {
  const half = (svg) => Array.from(svg.matchAll(/class="lumen" data-half="(\d+)"/g), (m) => +m[1]);
  assert.deepEqual([half(chain[0].svg), half(chain[1].svg), half(chain[2].svg), half(chain[3].svg)], [[15], [15, 5], [15], [15]]);
  assert.deepEqual([0, 1, 2, 3].map((i) => count(chain[i].svg, 'class="fluid"')), [0, 0, 3, 0]); assert.deepEqual([0, 1, 2, 3].map((i) => count(chain[i].svg, 'class="mucus"')), [0, 1, 0, 0]);
  assert.deepEqual([0, 1, 2, 3].map((i) => count(chain[i].svg, 'class="harm"')), [0, 0, 0, 1]); assert.equal(count(chain[3].svg, 'class="germ"'), 5);
  assert.equal(count(chain[5].svg, 'class="germ"'), 8); assert.equal(count(chain[6].svg, 'class="day"'), 14);
  assert.equal(count(chain[8].svg, 'class="grey"'), 1); assert.equal(count(chain[8].svg, 'class="dent"'), 1);
  // p2: A (left) is the narrow tube without fluid, B (right) the wide one with fluid.
  const [a, b] = Q['b8ld-p2'].figure.svg.split('translate(218 14)'); assert.deepEqual([half(a), half(b)], [[5], [15]]); assert.deepEqual([count(a, 'class="fluid"'), count(b, 'class="fluid"')], [0, 3]);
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
  assert.equal(H.svgWords(Q['b8ld-p2'].figure.svg, 'vi').replace(/[^AB]/g, ''), 'AB'); assert.doesNotMatch(Q['b8ld-p2'].figure.alt.vi, /thuốc|cơ |dãn/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /hen|lao|viêm/);
});

/* ===== Widget ===== */
const TASKS = ['b8ld-t1', 'b8ld-t2'];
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
  M.PLACES.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['harm', 'sac', 'tube']); assert.equal(c.opts[c.answer], c.cause); });
  ['harm', 'sac', 'tube'].forEach((k) => assert.equal(M.PLACES.filter((c) => c.cause === k).length, 2));
  M.ACTS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['call', 'clinic', 'home']); assert.equal(c.opts[c.answer], c.cause); });
  ['call', 'clinic', 'home'].forEach((k) => assert.equal(M.ACTS.filter((c) => c.cause === k).length, 2));
  // The advice follows one rule: hard breathing or confusion -> 115; blood or more than 14 days -> doctor; otherwise watch.
  M.ACTS.forEach((c) => { const t = c.ask.vi, day = +(t.match(/(\d+).ngày/) || [0, 0])[1]; assert.equal(c.cause, /thở rất gấp|lú lẫn/.test(t) ? 'call' : /máu/.test(t) || day > 14 ? 'clinic' : 'home', c.id); });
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
  H.checkSeenBefore(lesson, states(), 'b8ld-c1');
  const early = (words([S.hook, S.explore, S.why.blocks.slice(0, 2)]) + words(states())).toLowerCase();
  ['lách qua', 'tiếng rít', 'kháng thuốc', 'hai tháng'].forEach((x) => assert.ok(!early.includes(x), x));
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['điện tử', 'bắt tay', 'chung cốc', 'chăn màn', 'từng tiếng một', 'tiếp sức', 'sinh sôi lại', 'virus cảm', 'dãn', 'hôm nào'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
