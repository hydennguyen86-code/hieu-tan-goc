'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-electric-power';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9ep-c1': 0, 'p9ep-p1': 0, 'p9ep-p4': 0, 'p9ep-p5': 0, 'p9ep-p6': 0, 'p9ep-a1': 0, 'p9ep-a2': 0, 'p9ep-a3': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, (m || '') + ' ' + a + ' / ' + b);
const nums = (id, l) => H.numbersIn(Q[id].prompt[l]);
const words = (svg) => H.svgWords(svg, 'vi');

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
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /Tay ướt.*Đừng làm thí nghiệm/);
  assert.match(S.apply.mission.vi, /không chạm vào công tơ/); assert.match(S.apply.mission.en, /never touch the meter/);
  assert.match(Q['p9ep-p4'].explain.vi, /đừng cắm thử/);
});

test(ID + ': every number worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    /* hook */
    const [pk, , pf] = [1800, 5, 45], r = H.numbersIn(S.hook.reveal[l]);
    assert.deepEqual(r, [pk, 5, pk * 5 / 60, pf, 8, pf * 8]); assert.ok(pf * 8 > pk * 5 / 60, 'the fan uses more');
    assert.match(H.plain(H.svgWords(S.hook.figure.svg, l)), /1800 w.*5 .*45 w.*8 /);
    /* c1: 9 W = 9 J each second; a minute takes 540 J */
    assert.deepEqual(H.numbersIn(Q['p9ep-c1'].explain[l]).slice(-3), [9, 60, 9 * 60]);
    /* p1 */
    let n = nums('p9ep-p1', l); assert.deepEqual(n, [2, 30, 2, 30, 60, 60]); assert.deepEqual(H.numbersIn(Q['p9ep-p1'].explain[l]).slice(0, 5), [30, n[1] / 60, 2, 0.5, n[0] * n[1] / 60]);
    /* p2, p3 */
    n = nums('p9ep-p2', l); near(n[0] * n[1], Q['p9ep-p2'].answer);
    n = nums('p9ep-p3', l); near(n[0] / 1000 * n[1] * n[2] / 60, Q['p9ep-p3'].answer);
    /* p4: a fixed resistance at 220 V instead of 100 V */
    n = nums('p9ep-p4', l); assert.deepEqual(n, [100, 1200, 220]); const R = n[0] * n[0] / n[1]; assert.ok(n[2] * n[2] / R > 4 * n[1]); near(n[2] / n[0], H.numbersIn(Q['p9ep-p4'].explain[l])[0]);
    /* p5 */
    n = nums('p9ep-p5', l); const [r1, r2, u] = n, p1 = u * (u / r1), p2 = u * (u / r2); near(p1 / p2, 2);
    assert.deepEqual(H.numbersIn(Q['p9ep-p5'].explain[l]).filter((x) => [0.6, 0.3, 7.2, 3.6].includes(x)), [0.6, 0.3, 0.6, 7.2, 0.3, 3.6]); near(p1, 7.2); near(p2, 3.6);
    /* a1 */
    const m = H.numbersIn(Q['p9ep-a1'].figure.alt[l]).sort((a, b) => a - b); assert.deepEqual(m, [1, 11, 3480, 3560]); const ten = m[3] - m[2], days = m[1] - m[0];
    assert.deepEqual(Q['p9ep-a1'].options.map((o) => H.numbersIn(o.text[l])[0]), [ten / days * 30, ten, ten * 30, m[3] / days * 30]);
    /* a2: right time, then: on all day long, one hour a day, only the LED counted */
    const [w1, h, w2, price, kwh] = nums('p9ep-a2', l), pay = (w, t) => price / (w / 1000 * t * kwh);
    near(pay(w1 - w2, h), 60); near(pay(w1 - w2, 24), 10); near(pay(w1 - w2, 1), 240); near(pay(w2, h), 300);
    assert.deepEqual(Q['p9ep-a2'].options.map((o) => H.numbersIn(o.text[l])[0]), [60 / 30, 10, 240 / 30, 300 / 30]);
    assert.equal(H.numbersIn(Q['p9ep-a2'].options[0].feedback[l])[0], (w1 - w2) / 1000 * h * kwh * 30);
    /* a3: same heat Q, half the power, twice the time */
    n = nums('p9ep-a3', l); near(n[0] * (1 / n[0]), n[1] * (1 / n[1])); assert.equal(n[0], 2 * n[1]);
  });
});

test(ID + ': words that were wrong before stay out; prices are supposed; sources named', () => {
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' || k === 'videos' ? undefined : v));
  assert.doesNotMatch(text, /hao phí nhỏ|minor waste|phần lớn điện năng|Bài 1[0-9]|Lesson 1[0-9]|SGK|Đúng rồi!|Chính xác|Tuyệt vời/);
  assert.match(Q['p9ep-a2'].prompt.vi, /Giả sử mỗi kWh/); assert.match(S.hook.scenario.vi, /Giả sử/); assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(text, /tăng theo bậc/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 1800);
  ['2892/QĐ-BCT', 'sggp.org.vn', 'moit.gov.vn', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
});

test(ID + ': wrong-option feedback and hints do not print the answer', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]))));
  ['p9ep-p2', 'p9ep-p3'].forEach((id) => ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(Q[id].wrongFeedback[l]), [], id)));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': figures carry right numbers', () => {
  const [, sec, pui, area, kwh, meter, tag, dim, strip] = chain.map((c) => c.svg);
  assert.equal((sec.match(/class="joule"/g) || []).length, 3 * 4, '3 J in each of 4 seconds'); assert.match(words(sec), /3 W/);
  const u = +words(pui).match(/U = (\d+) V/)[1], i = +words(pui).match(/I = (\d+) A/)[1]; assert.ok(words(pui).includes(u + ' · ' + i + ' = ' + u * i + ' W'));
  assert.match(words(area), /W = P · t.*W = U · I · t/);
  assert.match(H.plain(words(kwh)), /1000 w · 1 h · 1 kwh · = 3600000 j/); assert.equal(1000 * 3600, 3600000);
  const m = words(meter).match(/0(\d{3}).*0(\d{3}).*?(\d{3}) − (\d{3}) = (\d+) kWh/).slice(1).map(Number); assert.deepEqual([m[1], m[0], m[1] - m[0]], m.slice(2));
  assert.match(words(tag), /220 V – 40 W/); assert.match(dim, /&lt; 40 W/); assert.equal((dim.match(/class="rays"/g) || []).length, 1);
  const s = H.numbersIn(words(strip)); assert.deepEqual(s, [1800, 1500, 2500, 1800, 1500, 3300]); assert.ok(s[0] + s[1] === s[5] && s[5] > s[2] && s[0] < s[2] && s[1] < s[2]);
  assert.deepEqual((words(Q['p9ep-p5'].figure.svg).match(/\d+/g) || []).map(Number).sort((a, b) => a - b), [12, 20, 40]);
  assert.match(words(Q['p9ep-a1'].figure.svg), /3480.*3560/);
});

/* ===== Widget ===== */
const TASKS = ['p9ep-t1', 'p9ep-t2'];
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

test(ID + ': mini-bill model verifies P = UI, W = UIt, and kWh conversions', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/mini-bill'].model;
  assert.equal(m.powerUI(12, 0.5), 6); assert.equal(m.energyKWh(1000, 2), 2); near(m.energyKWh(60, 5), 0.3);
  assert.equal(m.kwhToJoule(1), 3600000); assert.equal(m.energyJoule(12, 0.5, 1800), 10800);
});

test(ID + ': all twelve widget answers follow from P · t', () => {
  const M = plainCopy(model());
  M.PAIRS.forEach((c) => {
    const a = c.a.p * c.a.min, b = c.b.p * c.b.min;
    assert.equal(c.options[c.answer], a === b ? 'same' : a > b ? 'a' : 'b', c.id); assert.equal(new Set(c.options).size, 3);
    assert.ok(Number.isInteger(a / 60) && Number.isInteger(b / 60)); assert.ok(c.a.p > c.b.p && c.a.min < c.b.min, 'watts alone and time alone point to different machines');
  });
  M.ONES.forEach((c) => assert.deepEqual(c.options.map((t) => c.p * t === 60000), c.options.map((_, i) => i === c.answer), c.id));
  /* always "more watts", always "longer time", always "the same", or always one place does not reach the target */
  ['a', 'b', 'same'].forEach((k) => assert.ok(M.PAIRS.filter((c) => c.options[c.answer] === k).length < M.NEED));
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < M.NEED)); });
});

test(ID + ': the energy shows only after the guess, and is drawn to scale', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.PAIRS.forEach((c, i) => {
    press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="bar"|Wh/); assert.ok(!w.says('vi').includes('Wh'));
    press(w, 'pick', c.answer);
    const b = Array.from(w.svg().matchAll(/class="bar" data-wh="([\d.]+)"[^>]*? width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
    assert.deepEqual(b.map((x) => x[0]), [c.a.p * c.a.min / 60, c.b.p * c.b.min / 60]); assert.ok(Math.abs(b[0][1] / b[1][1] - b[0][0] / b[1][0]) < 0.05);
    b.forEach((x) => assert.ok(H.numbersIn(w.role('msg').text('vi')).includes(x[0])));
  });
  M.ONES.forEach((c, i) => c.options.forEach((t, p) => {
    const x = H.mount(); press(x, 'mode', 1); press(x, 'case', i); assert.match(x.svg(), /data-kwh="0"/); assert.doesNotMatch(x.svg(), /class="fill"/);
    press(x, 'pick', p); const k = c.p / 1000 * t / 60, f = +x.svg().match(/class="fill"[^>]*? width="([\d.]+)"/)[1];
    near(+x.svg().match(/data-kwh="([\d.]+)"/)[1], k); assert.ok(Math.abs(f - Math.min(344, 136 * k)) < 0.06, 'the mark for 1 kWh is 136 from the start');
  }));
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
  H.checkSeenBefore(lesson, states(), 'p9ep-p6');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
