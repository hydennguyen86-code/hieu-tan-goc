'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-ohm';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9oh-c1': 0, 'p9oh-p1': 0, 'p9oh-p4': 0, 'p9oh-p5': 0, 'p9oh-p6': 0, 'p9oh-a1': 0, 'p9oh-a2': 0, 'p9oh-a3': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, (m || '') + ' ' + a + ' / ' + b);
const nums = (id, l) => H.numbersIn(Q[id].prompt[l]);
const words = (svg) => H.svgWords(svg, 'en');
const all = (svg, re) => Array.from(svg.matchAll(re), (m) => m.slice(1).map(Number));
const par = (a, b) => 1 / (1 / a + 1 / b);

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9); assert.ok(S.review.cards.length >= 5);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

test(ID + ': safety, the limit of Ohm’s law, sources; old wordings stay out', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /pin nhỏ.*Đừng nối thẳng hai cực pin.*Đừng đụng vào ổ điện/); assert.match(warn.en, /Never join the two ends of a battery/);
  assert.match(S.apply.mission.vi, /không mở hay chạm vào ổ điện/); assert.match(Q['p9oh-a2'].explain.vi, /băng dính lên hai cực/);
  assert.match(S.why.blocks.find((b) => b.kind === 'model').text.vi, /R không đổi.*nhiệt độ.*Dây tóc.*R càng lớn/); assert.match(Q['p9oh-c1'].prompt.vi, /R không đổi/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' || k === 'videos' ? undefined : v));
  assert.doesNotMatch(text, /R_tđ|R_eq|nhỏ hơn một nửa|Bảng 11|Bài 1[0-9]|Lesson 1[0-9]|SGK|Đúng rồi|Chính xác|Tuyệt vời/); assert.match(S.apply.intro.vi, /giả sử/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2200);
  ['hyperphysics', 'cleanroom.byu.edu', 'electronics-notes', 'doi.idaho.gov', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
});

test(ID + ': every number worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const ex = (id) => H.numbersIn(Q[id].explain[l]), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    /* c1: right, unchanged, divided the wrong way round, 6 added to both */
    let n = nums('p9oh-c1', l); near(n[2] * n[1] / n[0], opt('p9oh-c1')[0]); [n[1], n[1] * n[0] / n[2], n[1] + n[2] - n[0]].forEach((x, i) => near(x, opt('p9oh-c1')[i + 1])); assert.ok(ex('p9oh-c1').includes(n[0] / n[1]));
    /* p1 */
    n = nums('p9oh-p1', l); assert.deepEqual(n, [8, 16, 12, 12, 8, 1.5, 12, 16, 0.75]); assert.deepEqual(ex('p9oh-p1'), [8, 16, 24, 12, 24, 12 / (8 + 16)]);
    /* p2, p3 */
    n = nums('p9oh-p2', l); near(n[2] / (n[0] + n[1]), Q['p9oh-p2'].answer);
    n = nums('p9oh-p3', l); near(par(n[0], n[1]), Q['p9oh-p3'].answer);
    /* p4: l x 2, S x 1/2 */
    near(model().wireResistance(1, 2, 0.5), ex('p9oh-p4').pop());
    /* p5: both branches have the same voltage */
    n = nums('p9oh-p5', l); assert.deepEqual(n.slice(0, 2), [10, 30]); near(0.6 * 10, 0.2 * 30); [0.6, 0.2].forEach((x) => assert.ok(n.includes(x))); assert.equal(ex('p9oh-p5').pop(), 0.8);
    /* p6 */
    const f = all(Q['p9oh-p6'].figure.svg, /class="point" data-u="([\d.]+)" data-i="([\d.]+)"/g), [ra, rb] = f.map((p) => p[0] / p[1]); near(rb / ra, 3);
    [ra, rb].forEach((r) => assert.ok(ex('p9oh-p6').some((x) => Math.abs(x - r) < 1e-9))); near(f[0][1] - f[1][1], opt('p9oh-p6')[2]);
    /* a1: rho / S, also with the other published values */
    const c = Q['p9oh-a1'].figure.alt[l].split(';').map((s) => H.numbersIn(s).slice(0, 2)), k = c.map((x) => x[0] / x[1]); assert.equal(c.length, 4);
    assert.deepEqual(k.map((x) => +x.toFixed(1)), ex('p9oh-a1')); assert.equal(Math.min(...k), k[0]); assert.deepEqual(c.map((x) => x[1]), opt('p9oh-a1'));
    [[2.65, 1.68, 9.71, 1.68], [2.82, 1.724, 12, 1.724]].forEach((rho) => { const r = rho.map((x, i) => x / c[i][1]); assert.equal(Math.min(...r), r[0]); });
    /* a4 */
    assert.deepEqual(H.numbersIn(Q['p9oh-a4'].model[l]), [6, 6, 6 / 6, 6, 6 + 6, 6 / 12, 1, 1 + 1, par(6, 6)]);
  });
});

test(ID + ': wrong-option feedback and hints do not print the answer', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]))));
  ['p9oh-p2', 'p9oh-p3'].forEach((id) => ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(Q[id].wrongFeedback[l]), [], id)));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': figures carry right numbers and are to scale', () => {
  const [cmp, graph, law, len, sec, rho, one, add, two, small] = chain.map((c) => c.svg);
  assert.deepEqual([12 / 24, 12 / 60], [0.5, 0.2]); assert.match(words(cmp), /24 Ω · 0\.5 A.*60 Ω · 0\.2 A/); assert.match(words(law), /12 V : 24 Ω = 0\.5 A/);
  const p = all(graph, /class="point" data-u="([\d.]+)" data-i="([\d.]+)" cx="([\d.]+)" cy="([\d.]+)"/g); assert.equal(p.length, 3);
  p.forEach((x) => { near(x[0] / x[1], 20); near((x[2] - 80) / 18, x[0]); near((200 - x[3]) / 250, x[1]); });
  const w = all(len, /class="len"[^>]* width="([\d.]+)"/g).flat(); assert.equal(w[1], 2 * w[0]); assert.match(words(len), /3 Ω.*6 Ω/);
  const r = all(sec, /class="cut"[^>]* r="([\d.]+)"/g).flat(); assert.ok(Math.abs(r[1] ** 2 / r[0] ** 2 - 2) < 0.01); assert.match(words(sec), /6 Ω.*3 Ω/);
  assert.deepEqual(all(rho, /data-rho="([\d.]+)"/g).flat(), [1.7, 2.8, 100]);
  assert.equal(9 / (3 + 6), 1); assert.equal((words(one).match(/1 A/g) || []).length, 3); assert.match(words(add), /3 Ω · 6 Ω · 3 V · 6 V · 9 Ω · 9 V/);
  near(6 / 12 + 6 / 20, 0.8); ['0.5 A', '0.3 A', '0.8 A', '12 Ω', '20 Ω', '6 V'].forEach((s) => assert.ok(words(two).includes(s), s));
  const b = all(small, /class="ohm" data-r="([\d.]+)" x="80" y="\d+" width="([\d.]+)"/g); near(par(b[0][0], b[1][0]), b[2][0]); b.forEach((x) => near(x[1], 11 * x[0])); near(6 / b[2][0], 0.8);
  all(Q['p9oh-a1'].figure.svg.replace(/data-s="0,5"/, 'data-s="0.5"'), /data-s="([\d.]+)"[^>]* r="([\d.]+)"/g).forEach((x) => assert.ok(Math.abs(x[1] - 9 * Math.sqrt(x[0])) < 0.01));
  assert.equal((S.hook.figure.svg.match(/class="lit"/g) || []).length, 12); assert.equal((S.hook.figure.svg.match(/class="dark"/g) || []).length, 4);
});

/* ===== Widget ===== */
const TASKS = ['p9oh-t1', 'p9oh-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const out = [];
  [0, 1].forEach((g) => answers(g).forEach((a, c) => [0, 1, 2].forEach((p) => {
    const w = H.mount(), snap = () => { H.checkRule91Svg(w.svg(), 'widget ' + g + c + p); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
    press(w, 'mode', g); press(w, 'case', c); snap(); press(w, 'pick', p); snap();
  })));
  return out;
}

test(ID + ': two-resistors model verifies Ohm law, series, parallel, and wire resistance', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/two-resistors'].model;
  assert.equal(m.rSeries(4, 8), 12); assert.equal(m.current(24, 12), 2);
  assert.equal(m.rParallel(15, 30), 10); assert.ok(m.rParallel(15, 30) < 15);
  near(m.wireResistance(1.7e-8, 150, 2e-6), 1.275);
});

test(ID + ': all twelve widget answers follow from Ohm’s law', () => {
  const M = plainCopy(model()), R = (p) => (p.how === 'par' ? par(p.r[0], p.r[1]) : p.r.reduce((a, b) => a + b));
  M.CHANGES.forEach((c) => {
    const a = c.a.u / R(c.a), b = c.b.u / R(c.b), d = Math.abs(a - b) < 1e-9 ? 'same' : b > a ? 'up' : 'down';
    assert.equal(c.options[c.answer], d, c.id); assert.equal(new Set(c.options).size, 3); assert.equal(c.a.how === 'one', c.a.r.length === 1);
    assert.ok(a <= 1 && b <= 1, 'the bar holds 1 A');
  });
  ['up', 'down', 'same'].forEach((k) => assert.equal(M.CHANGES.filter((c) => c.options[c.answer] === k).length, 2));
  M.WHOLES.forEach((c) => { near(c.options[c.answer], R(c), c.id); const [x, y] = c.r; assert.deepEqual(c.options.slice().sort((a, b) => a - b), [par(x, y), (x + y) / 2, x + y].map((v) => +v.toFixed(6)).sort((a, b) => a - b)); });
  assert.equal(M.WHOLES.filter((c) => c.how === 'ser').length, 3);   // always the largest or always the smallest: three of the four needed
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < M.NEED)); });
});

test(ID + ': the result shows only after the guess, and is drawn to scale', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.CHANGES.forEach((c, i) => {
    press(w, 'case', i); assert.equal(all(w.svg(), /data-a="([\d.]+)"/g).length, 1); assert.match(words(w.svg()), /\? A/);
    press(w, 'pick', i % 3); const b = all(w.svg(), /data-a="([\d.]+)"[^>]* width="([\d.]+)"/g); assert.equal(b.length, 2); b.forEach((x) => assert.ok(Math.abs(x[1] - 150 * x[0]) < 0.06));
  });
  press(w, 'mode', 1);
  M.WHOLES.forEach((c, i) => {
    press(w, 'case', i); assert.equal(all(w.svg(), /data-r="([\d.]+)"/g).length, 2); assert.match(words(w.svg()), /\? Ω/);
    press(w, 'pick', i % 3); const b = all(w.svg(), /data-r="([\d.]+)"[^>]* width="([\d.]+)"/g); near(b[2][0], c.options[c.answer]); b.forEach((x) => assert.ok(Math.abs(x[1] / b[0][1] - x[0] / b[0][0]) < 0.01));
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
    /* right ones are kept when the rest opens again */
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3, 4, 5].forEach((c) => guess(w, c, (a[c] + 1) % 3)); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok'); assert.equal(find(w, 'case', 5).getAttribute('data-mark'), '');
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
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
  H.checkSeenBefore(lesson, states(), 'p9oh-p1');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});
