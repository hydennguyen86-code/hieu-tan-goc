'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-pendulum-clock';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9pc-w1': 0, 'p9pc-p1': 0, 'p9pc-p3': 0, 'p9pc-p4': 0, 'p9pc-p6': 0, 'p9pc-a1': 0, 'p9pc-a2': 0, 'p9pc-a3': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const copy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, (m || '') + ' ' + a + ' ≠ ' + b);
const G = 9.8, exact = (L) => 2 * Math.PI * Math.sqrt(L / G), rule = (L) => 2 * Math.sqrt(L);
/** Period at a large angle, compared with the small-angle one (arithmetic-geometric mean). */
function stretch(deg) { let a = 1, b = Math.cos(deg * Math.PI / 360); while (Math.abs(a - b) > 1e-12) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return 1 / a; }
const tags = (svg, kind, cls) => Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*class="' + cls + '"[^>]*)/>', 'g')), (m) => m[1]);
/** Pendulums of a picture: length and angle measured from the drawn rods, radius from the bobs. */
function rods(svg) {
  const r = tags(svg, 'circle', 'bob').map((t) => H.num(t, 'r'));
  return tags(svg, 'line', 'rod').map((t, i) => { const dx = H.num(t, 'x2') - H.num(t, 'x1'), dy = H.num(t, 'y2') - H.num(t, 'y1'); return { len: Math.hypot(dx, dy), deg: Math.atan2(dx, dy) * 180 / Math.PI, r: r[i] }; });
}
const chord = (svg) => tags(svg, 'path', 'arc').map((t) => { const n = H.attr(t, 'd').match(/-?[\d.]+/g).map(Number); return Math.hypot(n[7] - n[0], n[8] - n[1]); });

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /Không trèo lên ghế.*dây điện/);
});

/* ===== Numbers ===== */
test(ID + ': the rule and the facts about the clock follow from T = 2π√(L/g)', () => {
  [0.25, 1, 2.25, 4].forEach((L) => near(exact(L) / rule(L), 1, 0.004));
  assert.ok(stretch(10) - 1 < 0.002, 'up to 10° the angle hardly matters'); near(stretch(60) - 1, 0.073, 0.001);
  /* hook: 3 minutes a day, 1 m: about 4 mm */
  const slow = 86400 / (86400 - 180); near((slow * slow - 1) * 1000, 4, 0.3);
  assert.match(S.hook.scenario.vi, /chậm mất 3 phút/); assert.match(S.hook.reveal.vi, /1 m.*4 mm.*3 phút/);
  /* a1: steel, 20 degrees colder, about 10 s a day fast */
  near(86400 * (1 / Math.sqrt(1 - 12e-6 * 20) - 1), 10, 1);
  ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(Q['p9pc-a1'].prompt[l]), [20, 10]));
  /* myth: twice the length */
  near(Math.SQRT2, 1.4, 0.02);
});

test(ID + ': answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l].replace(/T ≈ 2√L/g, ''));
    const first = (id) => H.numbersIn(H.right(Q[id], l))[0];
    const [, , count, sec, wrote] = n('p9pc-p1'); near(sec / count, wrote, 1e-9); assert.ok(Q['p9pc-p1'].explain[l].match(/1[,.]8 s/)); near(sec / (count / 2), 1.8, 1e-9);
    assert.deepEqual(n('p9pc-p2'), [1]); near(Math.pow(n('p9pc-p2')[0] / 2, 2), Q['p9pc-p2'].answer, 1e-9);
    near(rule(n('p9pc-p3')[0]), first('p9pc-p3'), 1e-9);
    assert.deepEqual(Q['p9pc-p3'].options.map((o) => H.numbersIn(o.text[l])[0]), [3, 4.5, 5.1, 1.5]);
    near(Math.sqrt(n('p9pc-p4')[0]), first('p9pc-p4'), 1e-9);
    const [k, t] = n('p9pc-p5'); near(Math.pow(t / k / 2, 2), Q['p9pc-p5'].answer, 1e-9);
    near(rule(n('p9pc-a2')[0]), first('p9pc-a2'), 1e-9);
    /* a3: 0.2 s shared among the swings */
    const slip = n('p9pc-a3')[0]; assert.equal(first('p9pc-a3'), 20); near(slip / 20, 0.01, 1e-9);
    /* a4: 40 cm, then 45 cm */
    const a4 = n('p9pc-a4'); near(10 * rule(0.40), a4[1], 0.06); near(10 * rule(0.45), a4[3], 0.06);
  });
});

test(ID + ': wrong-option feedback, hints and picture texts do not print the answer', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]))));
  ['p9pc-p2', 'p9pc-p5'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(!H.numbersIn(Q[id].wrongFeedback[l]).includes(Q[id].answer))));
  const all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(all, /SGK|Bài \d|Chính xác!|Spot on/);
  assert.doesNotMatch(all, /đứng (?:thẳng )?dậy trên ghế|2 phút mỗi ngày/, 'no standing on a swing, no impossible winter error');
  assert.match(Q['p9pc-a2'].explain.vi, /ngồi yên, bám chắc hai tay/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 3500);
  ['openstax.org', 'parliament.uk', '2026-12-25', '12·10⁻⁶'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 14);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': lengths, angles, masses and hands are drawn to measure', () => {
  const [swing, length, energy, mass, angle, long] = chain.map((c) => c.svg);
  assert.deepEqual(rods(swing).map((r) => Math.round(r.deg)), [10, -10]);
  /* L ends at the centre of mass */
  const span = H.attr(tags(length, 'path', 'span')[0], 'd').match(/[\d.]+/g).map(Number), dot = tags(length, 'circle', 'com')[0]; assert.equal(span[2], H.num(dot, 'cy')); near(rods(length.replace('class="com"', 'class="bob"'))[0].len, span[2] - span[1], 0.1);
  const m = rods(mass); near(m[0].len, m[1].len, 0.2); near(Math.pow(m[1].r / m[0].r, 3), 2, 0.02);
  const pull = Array.from(mass.matchAll(/d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M/g), (x) => x[4] - x[2]); near(pull[1] / pull[0], 2, 0.01);
  const a = rods(angle); near(a[0].deg, 5, 0.1); near(a[1].deg, 10, 0.1); near(a[0].len, a[1].len, 0.2); near(chord(angle)[1] / chord(angle)[0], 2, 0.02);
  const l = rods(long); near(l[1].len / l[0].len, 4, 0.02); near(l[0].deg, l[1].deg, 0.1); near(chord(long)[1] / chord(long)[0], 4, 0.05);
  assert.equal(new Set(tags(energy, 'rect', 'bar').map((t) => H.num(t, 'height'))).size, 1); assert.deepEqual(tags(energy, 'rect', 'bar').map((t) => H.attr(t, 'fill')).map((c, i, x) => c === x[0]), [true, false, true]);
  const s = rods(S.summary.figure.svg); near(s[1].len / s[0].len, 4, 0.02); near(s[2].len, s[4].len, 0.2); near(s[4].deg, 10, 0.2);
  /* hook: 8:57 */
  const deg = tags(S.hook.figure.svg, 'line', 'hand').map((t) => (Math.atan2(H.num(t, 'x2') - H.num(t, 'x1'), H.num(t, 'y1') - H.num(t, 'y2')) * 180 / Math.PI + 360) % 360);
  near(deg[0], (8 + 57 / 60) * 30, 0.2); near(deg[1], 57 * 6, 0.2);
  /* a4: water full, then half, resting on the bottom of the same bottle */
  const f = Q['p9pc-a4'].figure.svg, w = tags(f, 'rect', 'water'), b = tags(f, 'rect', 'bottle');
  near(H.num(w[1], 'height') / H.num(w[0], 'height'), 0.5, 1e-9); w.forEach((x, i) => assert.equal(H.num(x, 'y') + H.num(x, 'height'), H.num(b[i], 'y') + H.num(b[i], 'height')));
});

test(ID + ': the graph is the true curve T = 2√L and gets flatter', () => {
  const svg = Q['p9pc-p3'].figure.svg, p = H.attr(tags(svg, 'polyline', 'curve')[0], 'points').split(' ').map((s) => s.split(',').map(Number)).map(([x, y]) => [(x - 60) / 130, (236 - y) / 58]);
  assert.ok(p.length > 40); p.forEach(([L, t]) => near(t, rule(L), 0.02));
  for (let i = 2; i < p.length; i++) assert.ok(p[i][1] - p[i - 1][1] < p[i - 1][1] - p[i - 2][1] + 0.003);
  assert.deepEqual(tags(svg, 'circle', 'pt').map((t) => [(H.num(t, 'cx') - 60) / 130, (236 - H.num(t, 'cy')) / 58].map((v) => +v.toFixed(2))), [[1, 2], [2.25, 3]]);
  assert.doesNotMatch(H.svgWords(svg, 'vi'), /3/);
});

/* ===== Widget ===== */
const TASKS = ['predict-angle', 'tune-length'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => copy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': the model keeps its first version', () => {
  const M = model();
  assert.equal(M.period(1.0, 50, 4), 2); assert.equal(M.period(1.0, 300, 10), 2); assert.equal(M.tenSwings(1.0, 100, 8), 20);
  assert.equal(M.lengthFromPeriod(1), 0.25); assert.equal(M.check('tune-length', 0.64), true); assert.equal(M.check('tune-length', 1), false);
  const p = M.bobPosition(140, 34, 100, 10); near(Math.atan2(p.x - 140, p.y - 34) * 180 / Math.PI, 10, 0.2);
});

test(ID + ': all twelve answers follow from the length alone', () => {
  const M = copy(model());
  M.PAIRS.forEach((c) => {
    const r = exact(c.b.L) * stretch(c.b.d) / (exact(c.a.L) * stretch(c.a.d));
    assert.equal(c.options[c.answer], Math.abs(r - 1) < 0.002 ? 'same' : r > 1 ? 'long' : 'short', c.id); assert.ok(Math.max(c.a.d, c.b.d) <= 10);
    assert.deepEqual(c.options.slice().sort(), ['long', 'same', 'short']);
  });
  ['same', 'long', 'short'].forEach((k) => assert.ok(M.PAIRS.filter((c) => c.options[c.answer] === k).length < M.NEED));
  M.TIMES.forEach((c) => { near(10 * rule(c.L), c.options[c.answer], 1e-9); c.options.forEach((o, i) => { if (i !== c.answer) assert.ok(Math.abs(o - 10 * rule(c.L)) >= 2, c.id); }); });
  /* the answer is not always the smallest, middle or largest number */
  [0, 1, 2].forEach((k) => assert.ok(M.TIMES.filter((c) => c.options.slice().sort((a, b) => a - b)[k] === c.options[c.answer]).length < M.NEED));
  /* lengths of the later questions are not used here */
  M.TIMES.forEach((c) => assert.ok(![0.25, 2.25, 1.44, 1.96, 0.4, 0.45].includes(c.L)));
});

test(ID + ': the picture is to scale; the second bar and the motion come only after the guess', () => {
  const w = H.mount(), M = copy(w.model);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i); let s = w.svg();
      assert.match(s, /class="blank"/); assert.equal(tags(s, 'rect', 'bar').length, 1); assert.doesNotMatch(s, /animate/); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      const r = rods(s); near(r[0].len, c.a.L * g.px, 0.2); near(r[1].len, c.b.L * g.px, 0.2); near(r[0].deg, c.a.d, 0.4); near(r[1].deg, c.b.d, 0.4); near(Math.pow(r[1].r / r[0].r, 3), c.b.m / c.a.m, 0.1);
    });
  });
  assert.deepEqual(w.calls, [], 'opening questions does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer); const s = w.svg(), b = tags(s, 'rect', 'bar').map((t) => H.num(t, 'width'));
      near(b[1] / b[0], Math.sqrt(c.b.L / c.a.L), 0.01); assert.doesNotMatch(s, /class="blank"/);
      assert.deepEqual(Array.from(s.matchAll(/dur="([\d.]+)s"/g), (x) => +x[1]), [c.a, c.b].map((p) => +rule(p.L).toFixed(3)), 'real time');
      assert.deepEqual(Array.from(s.matchAll(/;(\d+) \d+ 24;/g), (x) => +x[1]), [2 * c.a.d, 2 * c.b.d], 'swings as far to the other side');
    });
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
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

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.notDeepEqual(answers(0), answers(1)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  /* p2 gives only T = 1 s and the 2 of the rule; a1 gives 20 °C and 10 s a day: the same small numbers elsewhere mean something else */
  H.checkSeenBefore(lesson, states(), 'p9pc-a2', (scene, id) => id === 'p9pc-p2' || id === 'p9pc-a1');
});
