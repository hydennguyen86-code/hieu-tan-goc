'use strict';
/* b8-ecological-factors v3: zones and changes worked out again here, figures read back from their SVG, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-ecological-factors';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const raw = H.readLesson(), lesson = JSON.parse(nb(JSON.stringify(raw))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets[ID + '/tolerance-curve'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const ids = (n) => n.map((x) => 'b8ef-' + x), words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const inside = (v, a, b) => v >= a && v <= b;
const points = (d) => [...d.matchAll(/[ML]([\d.]+),([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
const rect = (svg, cls) => [...svg.matchAll(new RegExp('<rect class="' + cls + '"([^>]*)/>', 'g'))].map((m) => [H.num(m[1], 'x'), H.num(m[1], 'x') + H.num(m[1], 'width')]);
/** height of a drawn curve at x */
function yAt(p, x) { for (let i = 1; i < p.length; i++) if (p[i][0] >= x - 1e-9 && p[i - 1][0] <= x + 1e-9) { const u = (x - p[i - 1][0]) / ((p[i][0] - p[i - 1][0]) || 1); return p[i - 1][1] + u * (p[i][1] - p[i - 1][1]); } return NaN; }

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(Object.keys(Q), ids(['c1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['optimal', true], ['stress', true], ['lethal', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5', 'r6'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-populations-communities']);
});
test('hook: an everyday guess before any term or number', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const before = words([S.hook.scenario, S.hook.prompt, S.hook.options, S.hook.figure], l);
    assert.deepEqual(H.numbersIn(before), []); assert.doesNotMatch(before, /nhân tố|giới hạn|môi trường|factor|tolerance|habitat/i);
    assert.doesNotMatch(words([S.hook.scenario, S.hook.prompt, S.hook.figure], l), /lạnh|mùa đông|cool|cold|winter/i, 'the situation does not give the answer');
  });
});
test('learning part: two chains with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'myth']); assert.deepEqual(chains.map((c) => c.items.length), [4, 4]);
  assert.equal(new Set(items.map((i) => i.svg)).size, 8);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['**Môi trường sống**', 'trên cạn, dưới nước, trong đất và cơ thể sinh vật khác', '**nhân tố sinh thái**', '**nhân tố vô sinh**', '**nhân tố hữu sinh**', 'Con người', '5,6 °C đến 42 °C', '**giới hạn sinh thái**', '**điểm cực thuận** 30 °C', '**khoảng thuận lợi**', '**khoảng chống chịu**', 'Enzyme'].forEach((x) => assert.ok(all.includes(x), x));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('figures: textbook curve, coloured zones, short weather bar inside the plant bar', () => {
  const x = (T) => 60 + 6.4 * T, fig = items[4].svg, p = points(fig.match(/<path d="([^"]+)"[^>]*class="tol-curve"/)[1]);
  near(p[0][0], x(5.6), 0.02); near(p[p.length - 1][0], x(42), 0.02); near(p.reduce((a, b) => (b[1] < a[1] ? b : a))[0], x(30), 0.02);
  for (let T = 6; T < 42; T++) near(yAt(p, M.xOf(T)), M.yOf(T), 1, 'curve at ' + T);
  const at = (c) => +fig.match(new RegExp('<line x1="([\\d.]+)"[^>]*class="' + c + '"'))[1];
  [0, 10, 20, 30, 40, 50].forEach((k) => near(at('tick-' + k), x(k), 0.01)); near(at('tol-min'), x(5.6), 0.02); near(at('tol-opt'), x(30), 0.02); near(at('tol-max'), x(42), 0.02);
  const z = items[5].svg, o = rect(z, 'optimal')[0], st = rect(z, 'stress'); assert.equal(st.length, 2);
  near(st[0][0], x(5.6), 0.02); near(st[0][1], o[0], 0.02); near(o[1], st[1][0], 0.02); near(st[1][1], x(42), 0.02); assert.ok(inside(x(30), o[0], o[1]));
  const bars = [...items[7].svg.matchAll(/<rect x="(\d+)" y="(?:74|168)" width="(\d+)" height="22"/g)].map((m) => [+m[1], +m[1] + +m[2]]); assert.equal(bars.length, 2); assert.ok(bars[1][0] > bars[0][0] && bars[1][1] < bars[0][1]);
});
test('questions: numbers worked out again', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q['b8ef-' + id].prompt[l]);
    const p2 = n('p2'); assert.deepEqual(p2.slice(0, 3), [8, 38, 26]); assert.ok(inside(26, 8, 38));
    assert.deepEqual(n('p3'), [10, 36, 7]); assert.ok(!inside(7, 10, 36));
    const p4 = n('p4'); assert.deepEqual(p4, [70, 90, 60, 80, 85]); assert.ok(70 < 90 && inside(70, 60, 80) && 70 < 85);
    assert.deepEqual(n('p6'), [18, 28, 9, 39]); assert.ok(39 - 9 > 28 - 18);
  });
  assert.match(Q['b8ef-a1'].explain.vi, /11–12 °C.*đừng coi 5,6 °C.*không ra bờ ao một mình/);
  assert.doesNotMatch(JSON.stringify(lesson) + JSON.stringify(states()), /giữ (?:nước )?(?:ao )?trên 5,6|above 5\.6 °C to|keep[^.]{0,30}above 5\.6/i);
});

/* ===== Widget ===== */
const OK = { curve: [1, 0, 0, 2, 2, 1], cause: [2, 0, 0, 1, 1, 2], change: [0, 1, 1, 2, 2, 0] }, GAMES = Object.keys(OK);
const LIST = { curve: M.CURVE, cause: M.CAUSE, change: M.CHANGE }, TASK = { curve: 'optimal', cause: 'stress', change: 'lethal' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('model: textbook limits, zones and shape of the curve', () => {
  [[0, 'lethal'], [5, 'lethal'], [6, 'stress'], [19, 'stress'], [20, 'optimal'], [30, 'optimal'], [35, 'optimal'], [36, 'stress'], [42, 'stress'], [43, 'lethal'], [50, 'lethal']].forEach((c) => assert.equal(M.zone(c[0]), c[1], c[0]));
  assert.equal(M.activityLevel(30), 100); assert.equal(M.activityLevel(5.6), 0); assert.equal(M.activityLevel(42), 0);
  for (let T = 6; T < 42; T++) assert.ok(T < 30 ? M.act(T) < M.act(T + 1) : M.act(T) > M.act(T + 1));
});
test('widget: each right answer worked out again from the words', () => {
  M.CURVE.forEach((c) => ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(nb(c.say[l])), v = n[4], L = c.lim; assert.deepEqual(n, [L.min, L.max, L.optLow, L.optHigh, c.value], c.id);
    assert.ok(n[0] < n[2] && n[2] < n[3] && n[3] < n[1]); assert.equal(c.result, inside(v, n[2], n[3]) ? 'optimal' : inside(v, n[0], n[1]) ? 'stress' : 'lethal', c.id);
    assert.match(c.say[l], l === 'vi' ? /^Giả sử/ : /^Suppose/);
  }));
  M.CHANGE.forEach((c) => { ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(nb(c.say[l])), [c.from, Math.abs(c.by)], c.id));
    const v = c.from + c.by, p = inside(v, ...c.p), q = inside(v, ...c.q); assert.ok(inside(c.from, ...c.p) && inside(c.from, ...c.q), c.id + ': both live there at first');
    assert.equal(c.result, p && q ? 'both' : p ? 'p' : q ? 'q' : 'none', c.id); assert.ok(H.numbersIn(c.why.vi).includes(v)); });
  assert.equal(new Set(M.CHANGE.map((c) => c.result)).size, 4);
  const long = M.CHANGE.find((c) => c.id === 'hotlake'); assert.ok(long.q[1] - long.q[0] > long.p[1] - long.p[0] && long.result === 'p', 'the longer bar does not always win');
  assert.deepEqual(Array.from(M.CAUSE, (c) => c.result).sort(), ['crowd', 'insect', 'light', 'temp', 'water', 'wind']);
  GAMES.forEach((g) => { assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]); LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.svg(), /class="(mark|dot|now|optimal|stress)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'))); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    const count = {}; LIST[g].forEach((c) => { count[c.result] = (count[c.result] || 0) + 1; }); assert.ok(Math.max(...Object.values(count)) < M.NEED, g + ': always the same answer');
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('curve'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg();
    if (g === 'curve') {
      const L = c.lim, X = (v) => 36 + 332 * (v - L.scaleMin) / (L.scaleMax - L.scaleMin), dot = svg.match(/class="dot" cx="([\d.]+)" cy="([\d.]+)"/), o = rect(svg, 'optimal')[0], st = rect(svg, 'stress');
      near(+dot[1], X(c.value), 0.02); near(o[0], X(L.optLow), 0.02); near(o[1], X(L.optHigh), 0.02); near(st[0][0], X(L.min), 0.02); near(st[1][1], X(L.max), 0.02);
      const y = yAt(points(svg.match(/<path d="([^"]+)"/)[1]), +dot[1]); near(+dot[2], c.result === 'lethal' ? 176 : y, 1, c.id + ' dot on the curve');
    }
    if (g === 'cause') assert.ok(H.svgWords(svg, 'vi').includes(find(w, 'cause-pick', OK[g][i]).text('vi')));
    if (g === 'change') { const X = (v) => 60 + 300 * (v - c.scale[0]) / (c.scale[1] - c.scale[0]), now = [...svg.matchAll(/class="now" data-x="([\d.]+)"/g)].map((m) => +m[1]), p = rect(svg, 'p')[0], q = rect(svg, 'q')[0];
      assert.equal(now.length, 2); near(now[0], X(c.to), 0.06); near(p[0], X(c.p[0]), 0.06); near(p[1], X(c.p[1]), 0.12); near(q[1], X(c.q[1]), 0.12);
      assert.equal(inside(now[0], ...p), inside(c.to, ...c.p)); assert.equal(inside(now[1], ...q), inside(c.to, ...c.q)); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('cause', (s) => s.replace('lock[id] = true;', '')); OK.cause.forEach((_, i) => { press(w, 'cause-case', i); [0, 1, 2].forEach((p) => press(w, 'cause-pick', p)); }); assert.ok(w.calls.length);
});
test('widget: no later answer: no abiotic/biotic sorting, no lotus, pond care or oxygen', () => {
  states().forEach((s) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(s[l], /vô sinh|hữu sinh|biotic|cây sen|lotus|ao sâu|oxygen|gừng|ginger|sán lá|fluke/i, s[l])));
  /* the learning part and its pictures do not sort the snail, fungus and grower of b8ef-a3 */
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(words([S.why, S.summary], l).replace(/root fungi|nấm rễ/g, ''), / ốc|snail|nấm|fung|mushroom|đập|\bdam\b/i));
});

test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8ef-c1': 1, 'b8ef-p1': 1, 'b8ef-p2': 0, 'b8ef-p3': 1, 'b8ef-p4': 1, 'b8ef-p5': 0, 'b8ef-p6': 1, 'b8ef-a2': 1, 'b8ef-a3': 0 }); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'b8ef-p5', null, /^en b8ef-p4 prints its own answer$/);   // its data name all three crops, one word each in English
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
  assert.doesNotMatch(words(Q['b8ef-p3'].options.filter((o) => !o.correct).map((o) => o.feedback), 'vi'), /thấp hơn|ở ngoài|chết/);
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d °C/u); assert.equal(hit && hit[0], null);
  M.CURVE.concat(M.CHANGE).forEach((c) => assert.doesNotMatch(c.say.vi + c.why.vi, /\d (°C|g\/L|giờ)/));
});
