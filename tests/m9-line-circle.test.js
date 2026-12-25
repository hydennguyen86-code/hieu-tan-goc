'use strict';
/* m9-line-circle v2: answers worked out again, figures measured, widget played with real button presses. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-line-circle';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = load({ lessons: [ID] }).KL.widgets['m9-line-circle/move-line'].model;
const json = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const CHAIN = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const rad = (d) => d * Math.PI / 180;

/* ===== Checks kept from the first version ===== */
test('model: relation and tasksDone', () => {
  const sec = M.relation(3, 5), tan = M.relation(5, 5), out = M.relation(7, 5);
  assert.deepEqual([sec.kind, sec.intersections, sec.chord], ['secant', 2, 8]);
  assert.deepEqual([tan.kind, tan.intersections, tan.chord], ['tangent', 1, 0]);
  assert.deepEqual([out.kind, out.intersections], ['disjoint', 0]);
  assert.equal(M.relation(-1, 5).kind, 'invalid');
  assert.deepEqual(json(M.tasksDone({ seen: ['secant'] })), { hitTan: false, hitOut: false });
  assert.deepEqual(json(M.tasksDone({ seen: ['secant', 'tangent', 'disjoint'] })), { hitTan: true, hitOut: true });
});

test('valid lesson, version 2, hook figure differs from the chain, connect question has a figure', () => {
  const { KL } = load({ lessons: [ID] });
  assert.deepEqual(json(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2);
  CHAIN.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg));
  assert.equal(Q['m9lc-p2'].kind, 'connect'); assert.ok(Q['m9lc-p2'].figure.svg);
});

/* ===== Answers ===== */
test('every number is worked out again from its prompt', () => {
  const R = 6371, far = Math.sqrt((R + 0.0015) ** 2 - R ** 2);
  near(far, 4.37, 0.01); assert.equal(S.hook.answer, 1); assert.match(S.hook.options[1].text.vi, /4 km/);
  ['vi', 'en'].forEach((l) => {
    const g = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.numbersIn(H.right(Q[id], l));
    let v = g('m9lc-w2'); assert.deepEqual(v, [12, 50]); assert.deepEqual(r('m9lc-w2'), [v[0], v[1] / 2]);
    v = g('m9lc-p1'); assert.deepEqual(v, [5, 3]); assert.deepEqual(r('m9lc-p1'), [2 * Math.sqrt(v[0] ** 2 - v[1] ** 2)]);
    v = g('m9lc-p2'); assert.deepEqual(v, [7, 25]); assert.deepEqual(r('m9lc-p2'), [Math.sqrt(v[1] ** 2 - v[0] ** 2)]);
    v = g('m9lc-p4'); assert.deepEqual(v, [4, 7]); [1, 4, 30].forEach((d) => assert.equal(M.relation(d + v[0], d + v[1]).intersections, r('m9lc-p4')[0]));
    v = g('m9lc-p6'); assert.deepEqual(v, [7]); assert.deepEqual(r('m9lc-p6'), [2 * v[0]]);
    v = g('m9lc-a1'); assert.deepEqual(v, [60, 18]); near(r('m9lc-a1')[0], v[1] * Math.sin(rad(v[0] / 2)), 1e-9);
    v = g('m9lc-a2'); assert.deepEqual(v, [2, 3, 4, 90]);
    const d = v[1] * v[2] / Math.hypot(v[1], v[2]); near(d, 2.4, 1e-9); assert.equal(M.relation(d, v[0]).kind, 'disjoint'); assert.ok(H.numbersIn(Q['m9lc-a2'].explain[l]).includes(2.4));
  });
  /* w1: a line through K inside the circle, any direction */
  for (let a = 0; a < 180; a += 5) assert.equal(M.relation(Math.abs(3 * Math.sin(rad(a))), 4).intersections, 2);
  assert.equal(Q['m9lc-a3'].points.length, 3);
});

/* ===== Figures, measured ===== */
function line(svg, cls) {
  const m = svg.match(new RegExp('<line class="' + cls + '"[^>]*>')); assert.ok(m, cls);
  return ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(m[0], k));
}
const len = (v) => Math.hypot(v[2] - v[0], v[3] - v[1]);
const ring = (svg) => { const m = svg.match(/<circle class="ring"[^>]*>/)[0]; return [H.num(m, 'cx'), H.num(m, 'cy'), H.num(m, 'r')]; };
const angle = (a, b) => Math.acos(((a[2] - a[0]) * (b[2] - b[0]) + (a[3] - a[1]) * (b[3] - b[1])) / len(a) / len(b)) * 180 / Math.PI;

test('chain: d < R, d = R, d > R are drawn so; the tangents are tangents', () => {
  const c = CHAIN.map((i) => i.svg);
  ['secant', 'tangent', 'disjoint'].forEach((k, i) => { const s = c[1 + i]; assert.equal(M.relation(len(line(s, 'OH')), ring(s)[2]).kind, k); near(angle(line(s, 'OH'), line(s, 'a')), 90, 0.01); });
  near(len(line(c[4], 'OH')), ring(c[4])[2], 0.01, 'wheel'); near(angle(line(c[4], 'OH'), line(c[4], 'a')), 90, 0.01);
  [c[5], c[6], Q['m9lc-p5'].figure.svg, S.review.cards[3].figure.svg].forEach((s) => {
    ['A', 'B'].forEach((p) => { near(len(line(s, 'O' + p)), ring(s)[2], 0.02); near(angle(line(s, 'O' + p), line(s, 'M' + p)), 90, 0.1); });
    near(len(line(s, 'MA')), len(line(s, 'MB')), 0.02);
  });
});

test('question figures: right angles and ratios are true to the numbers', () => {
  let s = Q['m9lc-p1'].figure.svg; near(ring(s)[2] / len(line(s, 'OH')), 5 / 3, 0.01); near(len(line(s, 'cut')) / ring(s)[2], 8 / 5, 0.01);
  s = Q['m9lc-p2'].figure.svg; near(len(line(s, 'OA')) / len(line(s, 'OM')), 7 / 25, 0.001); near(angle(line(s, 'OA'), line(s, 'MA')), 90, 0.1); near(len(line(s, 'MA')) / len(line(s, 'OM')), 24 / 25, 0.001);
  s = Q['m9lc-a1'].figure.svg;
  const arms = Array.from(s.matchAll(/<line class="arm"[^>]*>/g), (m) => ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(m[0], k)));
  near(angle(arms[0], arms[1]), 60, 0.1); near(ring(s)[2] / len(line(s, 'OM')), 0.5, 0.001);
  arms.forEach((a) => near(Math.abs((a[2] - a[0]) * (a[1] - ring(s)[1]) - (a[0] - ring(s)[0]) * (a[3] - a[1])) / len(a), ring(s)[2], 0.1, 'arm touches the pipe'));
  s = Q['m9lc-a2'].figure.svg; near(len(line(s, 'OP')) / len(line(s, 'OQ')), 3 / 4, 0.001); assert.doesNotMatch(s, /class="ring"/, 'the danger circle would show the answer');
  s = Q['m9lc-a3'].figure.svg; near(angle(line(s, 'OA'), line(s, 'MA')), 90, 0.1); assert.doesNotMatch(s, /class="right"/);
});

/* ===== Widget ===== */
const SETS = { line: M.LINES, turn: M.TURNS }, TASK = { line: 'hit-tan', turn: 'hit-out' }, MODES = ['line', 'turn'];
function button(w, role, v) { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b, role + ' ' + v); return b; }
const press = (w, role, v) => button(w, role, v).dispatch('click');
const right = (m, i) => M.answer(m, SETS[m][i]);
const wrong = (m, i) => SETS[m][i].order.find((o) => o !== right(m, i));
function guess(w, i, v) { press(w, 'case', i); press(w, 'pick', v); }
const start = (m, edit) => { const w = H.mount(edit); press(w, 'mode', m); return w; };
const done = (w) => Array.from(new Set(w.calls));

test('widget: six cases, answers follow from the geometry, places are mixed', () => {
  MODES.forEach((m) => {
    assert.equal(SETS[m].length, 6);
    const places = SETS[m].map((c) => Array.from(c.order).indexOf(M.answer(m, c)));
    [0, 1, 2].forEach((p) => assert.equal(places.filter((x) => x === p).length, 2, m + ' place ' + p));
    SETS[m].forEach((c) => assert.equal(new Set(c.order).size, 3));
    assert.equal(new Set(SETS[m].map((c) => M.answer(m, c))).size, 3);
  });
  M.TURNS.forEach((c) => {   // the second common point by coordinates: O = (0, 0), A = (1, 0), x upwards
    const t = rad(c.deg), u = [-Math.cos(t), Math.sin(t)], k = -2 * u[0];   // |A + k u| = 1
    assert.equal(M.answer('turn', c), Math.abs(k) < 1e-9 ? 'none' : k > 0 ? 'x' : 'y');
  });
});

test('widget: nothing done and no line at the start; right first guesses finish exactly their task', () => {
  MODES.forEach((m) => {
    const w = start(m);
    assert.deepEqual(w.calls, []); assert.doesNotMatch(w.svg(), /class="(a|xy|common)"/); assert.doesNotMatch(w.says('vi'), /Đúng\.|Chưa đúng/);
    [0, 1, 2, 3, 4, 5].forEach((i) => press(w, 'case', i)); assert.deepEqual(w.calls, [], 'looking is not enough');
    guess(w, 0, right(m, 0)); press(w, 'pick', right(m, 0)); press(w, 'case', 0); press(w, 'pick', right(m, 0)); guess(w, 3, right(m, 3)); guess(w, 5, right(m, 5));
    assert.match(w.svg(), /class="common"/); assert.deepEqual(w.calls, [], 'one case counts once');
    guess(w, 4, right(m, 4)); assert.deepEqual(done(w), [TASK[m]]);
  });
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /ngay lần đầu.* 4 hình/); assert.match(t.text.en, /first time.* 4 cases/); });
});

test('widget: a miss waits for a NEW right case; a second guess does not count', () => {
  MODES.forEach((m) => {
    const w = start(m), n = m === 'line' ? 'turn' : 'line';
    guess(w, 0, wrong(m, 0)); assert.match(w.says('vi'), /Chưa đúng/); assert.match(w.says('en'), /Not yet/);
    press(w, 'pick', right(m, 0)); assert.match(w.says('vi'), /để sau/); assert.equal(button(w, 'case', 0).getAttribute('data-mark'), 'lock');
    press(w, 'mode', n); guess(w, 0, right(n, 0)); press(w, 'mode', m); assert.equal(button(w, 'case', 0).getAttribute('data-mark'), 'lock', 'the other game frees nothing');
    guess(w, 1, right(m, 1)); assert.match(w.says('vi'), /đã mở lại/);
    guess(w, 0, right(m, 0)); guess(w, 3, right(m, 3)); assert.deepEqual(w.calls, []); guess(w, 2, right(m, 2)); assert.deepEqual(done(w), [TASK[m]]);
  });
});

test('widget: all wrong finishes nothing and is never stuck; blind patterns do not finish', () => {
  MODES.forEach((m) => {
    let w = start(m);
    for (let round = 0; round < 3; round++) for (let i = 0; i < 6; i++) guess(w, i, wrong(m, i));
    assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /mở lại/);
    [0, 1, 2, 3].forEach((i) => guess(w, i, right(m, i))); assert.deepEqual(done(w), [TASK[m]]);
    [0, 1, 2].forEach((p) => {
      w = start(m); for (let k = 0; k < 18; k++) guess(w, k % 6, SETS[m][k % 6].order[p]); assert.deepEqual(w.calls, [], 'always place ' + p);
      w = start(m); for (let k = 0; k < 18; k++) guess(w, k % 6, SETS[m][k % 6].order[(k + p) % 3]); assert.deepEqual(w.calls, [], 'turning places ' + p);
    });
    SETS[m][0].order.forEach((v) => { w = start(m); for (let k = 0; k < 18; k++) guess(w, k % 6, v); assert.deepEqual(w.calls, [], 'always ' + v); });
    w = start(m); for (let i = 0; i < 6; i++) { press(w, 'case', i); Array.from(SETS[m][i].order).forEach((v) => press(w, 'pick', v)); } assert.deepEqual(w.calls, [], 'every button once in order');
  });
  const x = start('line', (s) => s.replace('lock[id] = true;', ''));   // negative: a file that never locks
  [0, 1, 2, 3].forEach((i) => { guess(x, i, wrong('line', i)); press(x, 'pick', right('line', i)); }); assert.deepEqual(done(x), ['hit-tan']);
});

test('widget: buttons are made once, pictures are to scale', () => {
  const w = start('line'), before = w.buttons();
  M.LINES.forEach((c, i) => {
    press(w, 'case', i); near(len(line(w.svg(), 'bar')) / M.UNIT, c.given === 'r' ? c.r : 2 * c.r, 1e-6);
    press(w, 'pick', right('line', i)); near(len(line(w.svg(), 'OH')) / M.UNIT, c.d, 0.01); near(ring(w.svg())[2] / M.UNIT, c.r, 0.01);
    assert.equal((w.svg().match(/class="common"/g) || []).length, Number(right('line', i)));
  });
  press(w, 'mode', 'turn');
  M.TURNS.forEach((c, i) => {
    guess(w, i, right('turn', i)); const s = w.svg(), l = line(s, 'xy'), r = ring(s);
    near(angle([0, 0, r[0] - r[0] - r[2], 0], [l[2], l[3], l[0], l[1]]), c.deg, 0.1);
    const pts = Array.from(s.matchAll(/<circle class="common"[^>]*>/g), (m) => [H.num(m[0], 'cx'), H.num(m[0], 'cy')]);
    assert.equal(pts.length, c.deg === 90 ? 1 : 2); pts.forEach((p) => near(Math.hypot(p[0] - r[0], p[1] - r[1]), r[2], 0.05));
  });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
});

function states() {
  const out = [];
  function snap(w) { w.role('case').hidden = true; out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); w.role('case').hidden = false; }   // case numbers 1–6 are names, not data
  MODES.forEach((m) => SETS[m].forEach((c, i) => [right(m, i), wrong(m, i)].forEach((v) => { const w = start(m); press(w, 'case', i); snap(w); press(w, 'pick', v); snap(w); })));
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: places, balance, limits, nothing seen before its question', () => {
  const places = {}; Object.keys(Q).forEach((id) => { if (Q[id].type === 'mcq') places[id] = 0; });
  assert.equal(Object.keys(places).length, 10);
  H.checkQuestions(lesson, places); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9lc-w2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14 && H.wordCount(k.text.en) <= 14, k.text.en));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch([S.hook.scenario[l], S.hook.figure.alt[l], H.svgWords(S.hook.figure.svg, l), lesson.summary[l]].join(' '), /\bkm\b/);
  });
});

test('wrong feedback never states the answer; both languages everywhere', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ': ' + o.feedback[l]);
    assert.doesNotMatch(o.feedback[l], /=|√|2[.,]4/, id);
  })));
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) {
        assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]|\d,\d/i, at);
        assert.doesNotMatch(o.vi, /\d\.\d|×|m\d-|SGK|KNTT/, at);
      }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = MODES.map((m) => [m, SETS[m].map((c) => Array.from(c.order).indexOf(M.answer(m, c))), 3, M.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 2, 1, 0], 3) >= 4, 'negative: the old places can be beaten');
});
