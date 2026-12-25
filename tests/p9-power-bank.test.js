'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-power-bank';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9pb-w1': 0, 'p9pb-p3': 0, 'p9pb-p4': 0, 'p9pb-p5': 0, 'p9pb-p6': 0, 'p9pb-a1': 0, 'p9pb-a2': 0, 'p9pb-a3': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const callouts = S.why.blocks.filter((b) => b.type === 'callout');
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, e = 0.06) => assert.ok(Math.abs(a - b) <= e, a + ' ~ ' + b);
const wh = (mAh, v) => mAh * v / 1000;
const rects = (svg, cls) => Array.from(svg.matchAll(new RegExp('<rect[^>]*' + cls + '[^>]*>', 'g')), (m) => m[0]);

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  callouts.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(callouts.filter((b) => b.kind === 'warning').length, 1);
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p9-electric-power', 'm9-inequalities']);
});

test(ID + ': answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]);
    const [mAh, a, b] = H.numbersIn(S.hook.scenario[l]);
    assert.equal(mAh, 16000); assert.deepEqual([a, b].map((v) => wh(mAh, v) <= 100), [true, false], 'hook: one bank');
    [wh(mAh, a), wh(mAh, b)].forEach((x) => assert.ok(H.numbersIn(S.hook.reveal[l]).some((y) => Math.abs(x - y) < 1e-9)));
    const [x1, v1, y1, v2, lim] = n('p9pb-w1'); assert.equal(lim, 100); assert.ok(wh(x1, v1) <= 100 && wh(y1, v2) > 100 && x1 > y1);
    const p1 = n('p9pb-p1'); near(Q['p9pb-p1'].answer, wh(p1[0], p1[1]), 1e-9);
    const p2 = n('p9pb-p2'); near(Q['p9pb-p2'].answer, p2[1] * 1000 / p2[0], 1e-9);
    const p3 = n('p9pb-p3')[0]; assert.ok(wh(p3, 3.7) < 100 && wh(p3, 14.8) > 100, 'p3: the voltage decides');
    [46.25, 185].forEach((x, i) => { near(wh(p3, [3.7, 14.8][i]), x, 1e-9); assert.ok(H.numbersIn(Q['p9pb-p3'].explain[l]).includes(x)); });
    /* p4: only the right one agrees with W <= 100 for every Q */
    const v = n('p9pb-p4')[0], tests = [(k) => 0.0144 * k <= 100, (k) => 14.4 * k <= 100, (k) => k / 14.4 <= 100, (k) => 0.0144 * k >= 100];
    assert.deepEqual(tests.map((f) => [10, 500, 1000, 6900, 7000, 50000].every((k) => f(k) === (wh(k, v) <= 100))), [true, false, false, false]);
    /* p5: the same two cells, series then parallel */
    const [c, u] = n('p9pb-p5'); near(wh(c, u), wh(2 * c, u / 2), 1e-9); assert.ok(wh(c, u) < 100 && wh(2 * c, u) > 100, 'the wrong idea crosses 100');
    assert.deepEqual(Q['p9pb-p5'].options.map((o) => H.numbersIn(o.text[l])), [[2 * c, 100], [2 * c, 100], [c, 100], [c, 100]]);
    const a2 = n('p9pb-a2'); assert.deepEqual(a2.slice(0, 2), [37, 99]); assert.equal(wh(a2[2], a2[3]), 120);
    const [m, u1, u2, eff] = n('p9pb-a3'), out = wh(m, u1) * eff / 100 / u2 * 1000; near(out, 5920, 1e-6);
    const opts = Q['p9pb-a3'].options.map((o) => H.numbersIn(o.text[l])[0]); assert.equal(opts.reduce((r, o) => (Math.abs(o - out) < Math.abs(r - out) ? o : r)), opts[0]);
    near(opts[3], m * u2 / u1, 20); assert.equal(opts[2], m * eff / 100);
  });
  assert.ok(H.numbersIn(chain[4].svg.match(/>([^<]*)<\/text>/g).join(' ')).includes(Math.floor(100000 / 3.7)));
});

test(ID + ': rules and safety agree with the sources named in the file', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4200);
  ['3557/CT-CHK', 'luatvietnam.vn', 'iata.org', 'faa.gov', 'nfpa.org', 'epa.gov', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
  const rule = S.why.blocks.find((b) => b.type === 'text').text;
  assert.match(rule.vi, /Chỉ thị 3557.*01\/07\/2026.*01\/01\/2027.*IATA.*trên 100 Wh.*hãng/); assert.match(rule.en, /1 July 2026.*1 January 2027.*above 100 Wh.*airline/);
  assert.match(callouts.find((b) => b.kind === 'warning').text.vi, /phồng.*ngừng dùng.*thùng rác.*114/);
  assert.match(chain[7].text.vi, /tối đa 2 cục.*xách tay.*túi riêng/); assert.match(chain[8].text.vi, /dễ thấy.*Không cắm.*không sạc lại/);
  assert.match(S.apply.mission.vi, /đừng cạy vỏ/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /ấn bản 67|67th|lõi 7,4 V|7\.4 V cell|SGK|Bài 13|\bem\b|Chính xác!|Chuẩn/);
  /* no question asks about a bank between 100 and 160 Wh as if the airline could still agree */
  Object.values(Q).filter((q) => q.options).forEach((q) => assert.doesNotMatch(H.right(q, 'vi'), /hỏi hãng|xin/));
});

test(ID + ': wrong-option feedback, wrongFeedback do not print the answer', () => {
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => {
    if (q.options) q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]));
    if (q.wrongFeedback) assert.ok(!H.numbersIn(q.wrongFeedback[l]).includes(q.answer), q.id);
  }));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': what the figures draw is true', () => {
  const [charge, , series, parallel, axis, , gauge, packing] = chain.map((c) => c.svg);
  const cx = Array.from(charge.matchAll(/class="charge" cx="(\d+)"/g), (m) => +m[1]), en = rects(charge, 'class="energy"').map((r) => +H.attr(r, 'x') + 11);
  assert.equal(cx.length, 8); cx.forEach((x) => assert.equal(en.filter((e) => e === x).length, x < 200 ? 1 : 2));
  [series, parallel].forEach((s) => assert.equal((s.match(/class="cell"/g) || []).length, 2));
  /* solutions of 3.7 Q / 1000 <= 100 on the axis: 40 000 mAh at x = 360 */
  const end = +axis.match(/class="limit" cx="([\d.]+)"/)[1]; near((end - 40) / 0.008, 100000 / 3.7, 10); assert.equal(+axis.match(/M40,104 H([\d.]+)"[^>]*class="solution"/)[1], end);
  [gauge, S.summary.figure.svg].forEach((g) => {
    const z = rects(g, 'data-zone'); assert.deepEqual(z.map((r) => H.attr(r, 'data-zone')), ['ok', 'approve', 'ban']);
    const w = z.map((r) => +H.attr(r, 'width')); near(w[0] / w[1], 100 / 60); near(w[1] / w[2], 60 / 40);
    z.slice(1).forEach((r, i) => near(+H.attr(r, 'x'), +H.attr(z[i], 'x') + w[i], 0.11));
  });
  assert.equal((packing.match(/class="pouch"/g) || []).length, 2);
  assert.equal((Q['p9pb-p5'].figure.svg.match(/class="cell"/g) || []).length, 4);
});

/* ===== Widget ===== */
const TASKS = ['predict-label', 'predict-max-mah'];
const model = () => H.mount().model;
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': pure model keeps its first version', () => {
  const m = model();
  [[16000, 3.7, 59.2], [16000, 7.4, 118.4], [30000, 3.7, 111], [15000, 3.7, 55.5], [25000, 3.7, 92.5], [25000, 7.4, 185]].forEach(([q, v, w]) => assert.equal(m.calcWh(q, v), w));
  assert.deepEqual([59.2, 100, 111, 160, 185].map(m.zoneOf), ['ok', 'ok', 'approve', 'approve', 'ban']);
  assert.equal(m.maxWholeThousandMah(3.7, 100), 27000);
  assert.ok(m.VOLTAGES.includes(3.2) && !m.VOLTAGES.includes(5.0));
  assert.equal(m.check('predict-label', 'approve'), true); assert.equal(m.check('predict-label', 'ok'), false);
  assert.equal(m.check('predict-max-mah', 27000), true); assert.equal(m.check('predict-max-mah', 30000), false);
});

test(ID + ': all twelve answers worked out again; pictures to scale and only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  M.LEVELS.forEach((c) => { const e = wh(c.mAh, c.v); assert.equal(c.answer, e <= 100 ? 0 : e <= 160 ? 1 : 2, c.id); });
  M.SIZES.forEach((c) => { const fit = c.sizes.filter((s) => wh(s, c.v) <= 100); assert.equal(c.sizes[c.answer], Math.max(...fit), c.id); assert.deepEqual(c.sizes.slice().sort((a, b) => a - b), c.sizes); });
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => { press(w, 'case', i); assert.match(w.svg(), /class="blank"/); assert.doesNotMatch(w.svg(), /data-pointer|data-bar|class="fits"/); assert.ok(!w.says('vi').includes(w.model.why(c).vi)); });
  });
  assert.deepEqual(w.calls, [], 'opening batteries does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer); const s = w.svg(); assert.doesNotMatch(s, /class="blank"/); assert.ok(w.says('vi').includes(w.model.why(c).vi));
      if (!gi) { const x = +s.match(/data-pointer="[\d.]+" d="M([\d.]+),/)[1]; near((x - 30) / 1.7, wh(c.mAh, c.v), 0.1); return; }
      const bars = rects(s, 'data-bar'); assert.deepEqual(bars.map((b) => Math.round(+H.attr(b, 'width') / 1.7 * 10) / 10).map((e, k) => Math.abs(e - wh(c.sizes[k], c.v)) < 0.11), [true, true, true]);
      assert.equal((s.match(/class="fits"/g) || []).length, c.sizes.filter((z) => wh(z, c.v) <= 100).length);
      c.sizes.forEach((z) => assert.ok(H.numbersIn(w.model.why(c).en).some((n) => Math.abs(n - wh(z, c.v)) < 0.051)));
    });
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.equal(t.id, TASKS[i]); assert.match(t.text.vi, /ngay lần đầu ở 4 bộ pin/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the battery; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    /* right ones are kept when the rest opens again */
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3, 4, 5].forEach((c) => guess(w, c, (a[c] + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok'); assert.deepEqual(w.calls, []);
    [5, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => {
    [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
      assert.deepEqual(w.calls, [], cases + ' / ' + beat);
    });
    [[0, 1, 2], [2, 1, 0]].forEach((picks) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
      assert.deepEqual(w.calls, [], 'every button once');
    });
  });
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'p9pb-a1');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});
