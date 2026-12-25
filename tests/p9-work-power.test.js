'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-work-power';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9wp-c1': 0, 'p9wp-p1': 0, 'p9wp-p3': 0, 'p9wp-p5': 0, 'p9wp-p6': 0, 'p9wp-a1': 0, 'p9wp-a2': 0, 'p9wp-a3': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const copy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, (m || '') + ' ' + a + ' / ' + b);
const nums = (id, l) => H.numbersIn(Q[id].prompt[l]);
const words = (svg) => H.svgWords(svg, 'vi');
const tags = (svg, cls) => Array.from(svg.matchAll(new RegExp('<(?:line|rect|circle|path) class="' + cls + '"[^>]*>', 'g')), (m) => m[0]);
const at = (tag, ...ks) => ks.map((k) => H.num(tag, k, 0));

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9); assert.ok(S.review.cards.length >= 5);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(S.apply.mission.vi, /vịn tay vịn, không chạy/); assert.match(S.apply.mission.en, /Hold the rail, do not run/);
});

test(ID + ': every number worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const ex = (id) => H.numbersIn(Q[id].explain[l]), opts = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    /* p2: force, time (not needed), distance */
    let n = nums('p9wp-p2', l); assert.deepEqual(n, [300, 10, 4]); assert.equal(n[0] * n[2], Q['p9wp-p2'].answer); assert.deepEqual(ex('p9wp-p2'), [300, 4, 1200]);
    /* p3: 1 HP = 746 W beats 500 W */
    assert.deepEqual(nums('p9wp-p3', l), [500, 1, 500, 1]); assert.deepEqual(ex('p9wp-p3'), [1, 746, 500]); assert.ok(746 > 500);
    /* p4 */
    n = nums('p9wp-p4', l); assert.deepEqual(n, [400, 6, 8]); near(n[0] * n[1] / n[2], Q['p9wp-p4'].answer); assert.deepEqual(ex('p9wp-p4'), [400, 6, 2400, 2400, 8, 300]);
    /* p5: twice the weight, same height, half the time */
    near((2 * 1) / (1 / 2), opts('p9wp-p5')[0]);
    /* p6: 60 J given, 40 is the weight */
    n = nums('p9wp-p6', l); assert.deepEqual(n, [40, 1.5]); assert.deepEqual(opts('p9wp-p6'), [n[0] * n[1], n[0] * n[1], n[0], undefined]);
    /* a1: the smallest pump that makes it */
    n = nums('p9wp-a1', l); assert.deepEqual(n, [1000, 10000, 12, 10]); assert.equal(n[0] * 10, n[1], '1 litre of water weighs about 10 N');
    const need = n[1] * n[2] / (n[3] * 60), pumps = opts('p9wp-a1'); assert.deepEqual(pumps, [250, 125, 750, n[1] * n[2] / n[3]]);
    assert.equal(Math.min(...pumps.filter((p) => p >= need)), pumps[0]); assert.deepEqual(ex('p9wp-a1'), [10000, 12, 120000, 600, need]);
    /* a2: the example */
    n = ex('p9wp-a2'); near(n[0] * n[1] / n[2], n[6]); assert.deepEqual(n.slice(3, 6), n.slice(0, 3)); assert.ok(n[6] < 746);
    /* a3: right, not divided, turned over, multiplied */
    n = nums('p9wp-a3', l); assert.deepEqual(n, [1, 36, 30]); opts('p9wp-a3').forEach((v, i) => assert.ok(Math.abs(v - [36 / 30, 36, 30 / 36, 36 * 30][i]) < 0.005)); assert.equal(n[1] * 60 / n[2], 72, 'a resting pulse');
    /* a4 */
    assert.equal(nums('p9wp-a4', l).slice(-2).reduce((a, b) => b / a), 3);
  });
});

test(ID + ': words that were wrong or gave answers away stay out; sources named', () => {
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' || k === 'videos' ? undefined : v));
  assert.doesNotMatch(text, /Bài 2–3|SGK|Đúng rồi!|Chính xác|Chuẩn xác|Tuyệt vời|Spot on|Clever/);
  assert.match(S.apply.intro.vi, /giả sử/); assert.match(Q['p9wp-a1'].prompt.vi, /không hao phí/);
  assert.doesNotMatch(S.hook.figure.alt.vi + words(S.hook.figure.svg), /công|A =|s = 0/);
  Object.values(Q).filter((q) => q.options).forEach((q) => { const o = q.options.find((x) => x.correct); assert.doesNotMatch(o.feedback.vi, /^Đúng/); assert.doesNotMatch(o.feedback.en, /^(Right|Correct)/); });
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 1600);
  ['openstax.org', '7.1 Work', '7.7 Power', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
});

test(ID + ': wrong-option feedback and hints do not print the answer', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]))));
  ['p9wp-p2', 'p9wp-p4'].forEach((id) => ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(Q[id].wrongFeedback[l]), [], id)));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 13);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': figures carry right numbers and are drawn to scale', () => {
  const [, work, , part, race, watt, units] = chain.map((c) => c.svg);
  /* 50 N, 2 m, 100 J; the green line is as long as the way between the two carts */
  const [f, s] = [+words(work).match(/F = (\d+) N/)[1], +words(work).match(/s = (\d+) m/)[1]]; assert.ok(words(work).includes(f + ' · ' + s + ' = ' + f * s + ' J'));
  const [a, b] = at(tags(work, 'along')[0], 'x1', 'x2'); assert.equal((b - a) / s, 80);
  /* 5 m on a slant, 3 m up */
  const p = at(tags(part, 'way')[0], 'x1', 'y1', 'x2', 'y2'), up = at(tags(part, 'along')[0], 'y1', 'y2');
  near(Math.hypot(p[2] - p[0], p[3] - p[1]) / 40, 5); near((up[0] - up[1]) / 40, 3); assert.match(words(part), /5 m · 3 m · F · A = F · 3/);
  /* one block = 100 J in a second */
  const r = words(race).match(/(\d+) J · (\d+) s · (\d+) W/g).map((x) => x.match(/\d+/g).map(Number)); assert.equal(r.length, 2); r.forEach((x) => near(x[0] / x[1], x[2]));
  assert.ok(r[1][0] > r[0][0] && r[1][2] < r[0][2], 'more work, less power'); assert.equal(tags(race, 'block').length, (r[0][2] + r[1][2]) / 100);
  /* the apple goes up 1 m = 100 px */
  assert.equal(at(tags(watt, 'ghost')[0], 'cy')[0] - at(tags(watt, 'load')[0], 'cy')[0], 100); const w = at(tags(watt, 'along')[0], 'y1', 'y2'); assert.equal(w[0] - w[1], 100);
  assert.equal(words(units), '1 kJ = 1 000 J · 1 cal = 4,186 J · 1 kW = 1 000 W · 1 HP = 746 W'); assert.equal(H.svgWords(units, 'en'), '1 kJ = 1,000 J · 1 cal = 4.186 J · 1 kW = 1,000 W · 1 HP = 746 W');
  assert.match(words(Q['p9wp-p6'].figure.svg), /40 N.*1,5 m/);
});

/* ===== Widget ===== */
const TASKS = ['p9wp-t1', 'p9wp-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => copy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const out = [];
  [0, 1].forEach((g) => answers(g).forEach((a, c) => [0, 1, 2].forEach((p) => {
    const w = H.mount(), snap = () => { H.checkRule91Svg(w.svg(), 'widget ' + g + c + p); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
    press(w, 'mode', g); press(w, 'case', c); snap(); press(w, 'pick', p); snap();
  })));
  return out;
}

test(ID + ': lift-crate model matches the numeric answers and simple examples', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/lift-crate'].model;
  assert.equal(Q['p9wp-p2'].answer, m.work(300, 4)); assert.equal(Q['p9wp-p4'].answer, m.power(m.work(400, 6), 8));
  assert.ok(m.power(500, 10) > m.power(700, 15)); assert.equal(m.power(600, 12), 50); assert.equal(m.power(400, 5), 80); assert.equal(m.power(100, 0), 0);
});

test(ID + ': all twelve widget answers follow from the data in the question', () => {
  const M = copy(model());
  /* metres along the force, read again from the words: up for lifting forces, along for the sled, none for level carrying and the stuck cupboard */
  const along = { w1: /lên thẳng (\d+) m/, w3: /đi ngang (\d+) m/, w5: /lên (\d+) m rồi/, w6: /cao (\d+) m/ };
  M.WORKS.forEach((c) => {
    const s = along[c.id] ? +c.ask.vi.match(along[c.id])[1] : 0, F = +c.ask.vi.match(/(\d+) N/)[1]; assert.deepEqual([c.F, c.s], [F, s], c.id);
    assert.deepEqual(c.options.map((o) => o === F * s), c.options.map((_, i) => i === c.answer), c.id); assert.equal(new Set(c.options).size, 3);
    ['vi', 'en'].forEach((l) => assert.ok(H.numbersIn(c.ask[l]).includes(F))); assert.deepEqual(H.numbersIn(c.ask.vi).sort(), H.numbersIn(c.ask.en).sort());
  });
  M.RACES.forEach((c) => {
    const a = c.a.A / c.a.t, b = c.b.A / c.b.t; assert.ok(Number.isInteger(a) && Number.isInteger(b));
    assert.equal(c.options[c.answer], a === b ? 'same' : a > b ? 'a' : 'b', c.id); assert.equal(new Set(c.options).size, 3);
    assert.ok(c.a.A > c.b.A && c.a.t > c.b.t, 'more work also takes longer, so neither number alone decides');
  });
  ['a', 'b', 'same'].forEach((k) => assert.ok(M.RACES.filter((c) => c.options[c.answer] === k).length < M.NEED));
  [0, 1, 2].forEach((k) => assert.ok(M.WORKS.filter((c) => c.options.slice().sort((x, y) => x - y)[k] === c.options[c.answer]).length < M.NEED, 'always the smallest, middle or largest number'));
  M.GAMES.forEach((g) => [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < M.NEED)));
});

test(ID + ': results show only after the guess; pictures are to scale', () => {
  const w = H.mount(), M = copy(w.model), scale = { w1: 45, w3: 50, w5: 40, w6: 32 };
  assert.deepEqual(w.calls, []);
  M.WORKS.forEach((c, i) => {
    press(w, 'case', i); assert.match(H.svgWords(w.svg(), 'vi'), /A = \?/); assert.equal(tags(w.svg(), 'along').length, 0);
    press(w, 'pick', c.answer); assert.ok(H.plain(H.svgWords(w.svg(), 'vi')).includes('a = ' + c.F + ' · ' + c.s + ' = ' + c.F * c.s + ' j'));
    const g = tags(w.svg(), 'along'); assert.equal(g.length, c.s ? 1 : 0, c.id);
    if (c.s) { const [x1, y1, x2, y2] = at(g[0], 'x1', 'y1', 'x2', 'y2'); near(Math.hypot(x2 - x1, y2 - y1), c.s * scale[c.id], c.id); }
  });
  /* the crate rises as far as the line says: s = 3 m is 3 m, never s - 1 */
  press(w, 'case', 0); const up = at(tags(w.svg(), 'ghost')[0], 'y')[0] - at(tags(w.svg(), 'load')[0], 'y')[0]; assert.equal(up, 3 * 45);
  press(w, 'case', 4); near(at(tags(w.svg(), 'ghost')[0], 'y')[0] - at(tags(w.svg(), 'load')[0], 'y')[0], 2 * 40); near(at(tags(w.svg(), 'load')[0], 'x')[0] - at(tags(w.svg(), 'ghost')[0], 'x')[0], 4 * 40);
  const sl = tags(w.svg(), 'slope'); assert.equal(sl.length, 0); press(w, 'case', 5); assert.match(tags(w.svg(), 'slope')[0], /M70,186 L198,90/); near(Math.hypot(198 - 70, 186 - 90) / 32, 5);
  press(w, 'mode', 1);
  M.RACES.forEach((c, i) => {
    press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="bar"/); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), / W/); press(w, 'pick', c.answer);
    const b = Array.from(w.svg().matchAll(/class="bar" data-w="(\d+)"[^>]*? width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
    assert.deepEqual(b.map((x) => x[0]), [c.a.A / c.a.t, c.b.A / c.b.t]); assert.ok(Math.abs(b[0][1] / b[1][1] - b[0][0] / b[1][0]) < 0.05);
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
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
  H.checkSeenBefore(lesson, states(), 'p9wp-p1');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});
