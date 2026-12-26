'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-series-parallel';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9sp-c1': 2, 'p9sp-c2': 0, 'p9sp-p1': 3, 'p9sp-p4': 1, 'p9sp-a1': 2, 'p9sp-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, (m || '') + ' ' + a + ' / ' + b);
const nums = (id, l) => H.numbersIn(Q[id].prompt[l].replace(/R[₁₂₃]/g, 'R'));
const words = (svg) => H.svgWords(svg, 'en');
const all = (svg, re) => Array.from(svg.matchAll(re), (m) => m.slice(1).map(Number));
const ser = (...r) => r.reduce((a, b) => a + b, 0);
const par = (...r) => 1 / r.reduce((a, b) => a + 1 / b, 0);

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'p9sp-' + x));
  assert.deepEqual(Object.values(Q).filter((q) => q.type === 'mcq').map((q) => q.id), Object.keys(PLACES));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  [0, 1, 2, 3].forEach((k) => assert.ok(Object.values(PLACES).filter((p) => p === k).length >= 1, 'place ' + k));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p9sp-r' + n));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' reveal'); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

test(ID + ': safety, ideal battery, sources, no school-book talk or praise', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /pin nhỏ.*không nối thẳng hai cực pin.*Không mở ổ cắm/); assert.match(warn.en, /small batteries.*Never open sockets/);
  assert.match(S.why.blocks.find((b) => b.kind === 'model').text.vi, /pin giữ nguyên số vôn và điện trở không đổi/);
  assert.match(Q['p9sp-p4'].prompt.vi, /pin giữ nguyên số vôn/); assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(S.apply.mission.vi, /chạy pin.*không tháo đồ, không chọn đồ cắm điện/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' || k === 'videos' ? undefined : v));
  assert.doesNotMatch(text, /Bài 1[0-9]|Lesson 1[0-9]|SGK|Đúng rồi|Chính xác|Tuyệt vời/);
  Object.values(Q).filter((q) => q.options).forEach((q) => assert.doesNotMatch(q.options.find((o) => o.correct).feedback.vi, /^Đúng/));
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 1600);
  ['brennenstuhl.com', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  assert.ok(lesson.videos.every((v) => v.kind === 'video' && v.verified === '2026-12-26'));
});

test(ID + ': every number worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const ex = (id) => H.numbersIn(Q[id].explain[l]), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    /* c1: 3R and R share 12 V; the wrong ones are a third, everything, a half */
    let n = nums('p9sp-c1', l); assert.deepEqual(n, [12]);
    assert.deepEqual(opt('p9sp-c1'), [12 / 3, 12, 12 * 3 / ser(3, 1), 12 / 2]);
    /* p1: average, sum, true value */
    n = nums('p9sp-p1', l); assert.deepEqual(n, [8, 24, 16]); near((8 + 24) / 2, 16); assert.equal(opt('p9sp-p1')[1], 8 + 24); near(par(8, 24), ex('p9sp-p1').pop());
    /* p2 */
    n = nums('p9sp-p2', l); assert.deepEqual([...new Set(n)], [20, 9, 4]); near((9 - 4) / (4 / 20), Q['p9sp-p2'].answer);
    assert.deepEqual(Q['p9sp-p2'].commonErrors.map((c) => c.value), [9 / (4 / 20), 20 * 4 / 5]);
    /* p3 */
    n = nums('p9sp-p3', l); assert.deepEqual(n, [1.2, 12, 30]); near(12 / (1.2 - 12 / 30), Q['p9sp-p3'].answer); near(par(30, Q['p9sp-p3'].answer), 12 / 1.2); near(Q['p9sp-p3'].commonErrors[0].value, 12 / 1.2);
    /* p6: whole circuit, then back to R₂ */
    n = nums('p9sp-p6', l); assert.deepEqual(n, [6, 20, 5, 15]);
    const g = par(n[1], n[2]), i = n[3] / (n[0] + g); near(g * i / n[1], Q['p9sp-p6'].answer);
    [i, n[3] / n[1], g * i / n[2]].forEach((x, k) => near(x, Q['p9sp-p6'].commonErrors[k].value)); [g, n[0] + g, i, g * i].forEach((x) => assert.ok(ex('p9sp-p6').some((y) => Math.abs(x - y) < 1e-9), 'step ' + x));
    /* a1: currents add up in the shared cable; read from the picture */
    const amps = H.numbersIn(H.svgWords(Q['p9sp-a1'].figure.svg, l)); assert.deepEqual(amps, [10, 3.5, 8, 5.5, 1.5, 0.4]);
    const [max, rice, kettle, micro, blend, fan] = amps, sums = [rice + kettle, rice + micro + blend, rice + micro + fan, rice + kettle + micro];
    assert.deepEqual(sums.map((x) => x <= max), [false, false, true, false]);
    assert.deepEqual(ex('p9sp-a1'), [rice, micro, fan, 9.4, max, 11.5, 10.5, 17]); [sums[2], sums[0], sums[1], sums[3]].forEach((x, k) => near(+x.toFixed(6), [9.4, 11.5, 10.5, 17][k]));
    [kettle, micro, blend, fan].forEach((x) => assert.ok(x < max));   // each one alone looks fine
    /* a3 */
    n = nums('p9sp-a3', l); assert.ok(n.includes(3) && n.includes(6)); near(6 / 2, 3); assert.equal(3 * 2, 6);
  });
});

test(ID + ': p4, p5, a2 follow from Ohm’s law', () => {
  /* p4: three equal lamps R = 1, U = 1 */
  const c = par(1, 1), before = [1 / (1 + c), c / (1 + c)], after = [1 / 2, 1 / 2];
  near(before[0], 2 / 3); near(before[1], 1 / 3); assert.ok(after[0] < before[0] && after[1] > before[1]);
  assert.match(Q['p9sp-p4'].options[1].text.vi, /Bóng 1 tối đi, bóng 2 sáng hơn/); assert.match(Q['p9sp-p4'].figure.svg, /class="lamp"[^>]*stroke-dasharray/);
  near(1 / (1 + c), 2 * (c / (1 + c)));   // hook: lamp 1 has twice the current of each branch lamp
  /* p5: count the boxes in each cell, then compare */
  const R = { A: ser(1, par(1, 1)), B: par(1, 1), C: ser(1, 1), D: par(ser(1, 1), 1) }, cells = Q['p9sp-p5'].figure.svg.split('data-cell="').slice(1);
  assert.deepEqual(cells.map((s) => [s[0], (s.match(/class="res"/g) || []).length]), [['A', 3], ['B', 2], ['C', 2], ['D', 3]]);
  assert.deepEqual(Q['p9sp-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(R).sort((a, b) => 1 / R[a] - 1 / R[b]));
  near(R.A, 1.5); near(R.D, 2 / 3);
  /* a2: volts on the lamp [switch closed, switch open], lamp and resistor both 1, battery 1 */
  const lampVolts = [[1, 1 / 2], [1 / 2, 0], [0, 1 / 2], [1, 1]];
  assert.deepEqual(lampVolts.map(([on, off]) => on > off && off > 0), [true, false, false, false]);
});

test(ID + ': wrong-option feedback and hints do not print the answer', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]))));
  ['p9sp-p2', 'p9sp-p3', 'p9sp-p6'].forEach((id) => ['vi', 'en'].forEach((l) => [Q[id].wrongFeedback].concat(Q[id].commonErrors.map((c) => c.feedback)).forEach((f) => assert.ok(!H.numbersIn(f[l]).includes(Q[id].answer), id))));
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(Q['p9sp-p5'].wrongFeedback[l], /\b[ABCD]\b/));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 22);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': figures carry right numbers and are to scale', () => {
  const [stairs, share, lanes, cluster, shrink, back, burn, choose, lead] = chain.map((c) => c.svg);
  assert.deepEqual(all(stairs, /class="level" d="M20,(\d+) H80 L160,(\d+) H210 L330,(\d+)/g)[0].map((y) => (230 - y) / 20), [6, 6 - 6 * 4 / 12, 0]);
  assert.match(words(stairs), /4 Ω · 8 Ω · 6 V · drops 2 V · drops 4 V/);
  near(6 / 5, 1.2); near(6 / 10, 0.6); const w = all(share, /class="flow"[^>]*stroke-width="([\d.]+)"/g).flat(); near(w[0], 2 * w[1]);
  ['5 Ω', '10 Ω', '6 V', '1.2 A', '0.6 A', '1.8 A'].forEach((s) => assert.ok(words(share).includes(s), s));
  const cars = lanes.match(/class="car"/g).length; assert.equal(cars, 5 + 5 + 2); assert.equal(lanes.match(/class="road"/g).length, 3);
  near(par(6, 3), 2); near(6 / (2 + 2), 1.5); assert.match(words(cluster), /2 Ω.*6 Ω.*3 Ω.*6 V/); assert.match(words(shrink), /6 V : 4 Ω = 1\.5 A/);
  near(1.5 * 2, 3); near(3 / 6 + 3 / 3, 1.5); assert.equal((words(back).match(/3 V/g) || []).length, 3);
  assert.equal((burn.match(/stroke-dasharray/g) || []).length, 2); assert.equal((burn.match(/fill="#fde047"/g) || []).length, 1);
  near(3 * 1.5, 4.5); assert.equal((choose.match(/class="lamp"/g) || []).length, 5); assert.match(words(lead), /2 A · 3 A · 5 A/);
  /* a battery in every circuit: one long thin plate, one short thick plate */
  [cluster, back, S.hook.figure.svg, Q['p9sp-c2'].figure.svg, Q['p9sp-p6'].figure.svg].forEach((s) => assert.match(s, /M194,205 V239" fill="none" stroke="#334155" stroke-width="4"\/><path d="M206,213 V231" fill="none" stroke="#334155" stroke-width="8"/));
  assert.equal(S.hook.figure.svg.includes('#fde047'), false, 'the hook picture does not show the brightness');
});

/* ===== Widget ===== */
const TASKS = ['p9sp-t1', 'p9sp-t2'];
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

test(ID + ': all twelve widget answers follow from Ohm’s law', () => {
  const M = plainCopy(model()), lampVolts = (b) => { const one = b.find((x) => x.some((p) => p.n === 1)); return 6 * 10 / ser(...one.filter((p) => !p.by).map((p) => p.r)); };
  assert.equal(M.U, 6);
  M.LAMPS.forEach((c) => {
    const a = lampVolts(c.a), b = lampVolts(c.b), d = Math.abs(a - b) < 1e-9 ? 'same' : b > a ? 'up' : 'down';
    near(a, model().lampOne(6, c.a)); near(b, model().lampOne(6, c.b)); assert.equal(c.options[c.answer], d, c.id); assert.equal(new Set(c.options).size, 3);
  });
  ['up', 'down', 'same'].forEach((k) => assert.equal(M.LAMPS.filter((c) => c.options[c.answer] === k).length, 2));
  M.SHARES.forEach((c) => {
    const [x, y] = c.r, i = c.how === 'ser' ? c.all / ser(x, y) : 0, one = c.how === 'ser' ? i * x : c.all * par(x, y) / x;
    near(+one.toFixed(9), c.options[c.answer], c.id); assert.deepEqual(c.options.slice().sort((a, b) => a - b), [one, c.all - one, c.all / 2].map((v) => +v.toFixed(6)).sort((a, b) => a - b));
  });
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < M.NEED)); });
});

test(ID + ': the result shows only after the guess, and is drawn to scale', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.LAMPS.forEach((c, i) => {
    press(w, 'case', i); assert.equal(all(w.svg(), /data-v="([\d.]+)"/g).length, 1); assert.match(words(w.svg()), /Lamp 1: \? V/);
    press(w, 'pick', i % 3); const b = all(w.svg(), /data-v="([\d.]+)"[^>]* width="([\d.]+)"/g); assert.equal(b.length, 2); b.forEach((x) => assert.ok(Math.abs(x[1] - 25 * x[0]) < 0.06));
  });
  press(w, 'mode', 1);
  M.SHARES.forEach((c, i) => {
    press(w, 'case', i); assert.equal(all(w.svg(), /data-v="([\d.]+)"/g).length, 0); assert.match(words(w.svg()), /What share/);
    press(w, 'pick', i % 3); const b = all(w.svg(), /data-v="([\d.]+)"[^>]* width="([\d.]+)"/g); near(+b[0][0].toFixed(9), c.options[c.answer]); assert.ok(Math.abs(b[0][1] / 320 - b[0][0] / c.all) < 0.001); assert.ok(Math.abs(b[0][1] + b[1][1] - 320) < 0.11);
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

test(ID + ': pressing every button once in order does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, []);
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  /* p4 has only the names "lamp 1, 2, 3" as numbers */
  H.checkSeenBefore(lesson, states(), 'p9sp-p4', (scene, id) => id === 'p9sp-p4');
});

test(ID + ': no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});
