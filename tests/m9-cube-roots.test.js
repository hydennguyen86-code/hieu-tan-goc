'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-cube-roots';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const m = load({ lessons: [ID] }).KL.widgets[ID + '/cube-builder'].model;
const why = S.why.blocks, chain1 = why[1].items, chain2 = why[5].items;
const cube = (x) => x * x * x;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
/** Cube root by halving, without Math.cbrt: an independent check of the model and of every printed number. */
function root(a) {
  if (a < 0) return -root(-a);
  let lo = 0, hi = Math.max(1, a);
  for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (x * x * x < a) lo = x; else hi = x; }
  return (lo + hi) / 2;
}
const toNum = (s) => Number(s.replace(/−/g, '-').replace(/ (?=\d)/g, '').replace(',', '.'));

test('version, schema', () => {
  assert.equal(lesson.version, 2);
  const env = load({ lessons: [ID] });
  assert.equal(JSON.stringify(env.KL.validate.lesson(env.KL.lessons[ID])), '[]');
});

/* ===== kept from the first version ===== */
test('pure model cube, cbrt, isPerfectCube, check, number formats', () => {
  assert.equal(m.cube(3), 27); assert.equal(m.cube(-4), -64);
  assert.equal(m.cbrt(27), 3); assert.equal(m.cbrt(-8), -2); assert.equal(m.cbrt(-64), -4); assert.equal(m.cbrt(0), 0);
  assert.equal(m.isPerfectCube(125), true); assert.equal(m.isPerfectCube(-27), true); assert.equal(m.isPerfectCube(20), false);
  assert.equal(m.check(-27).root, -3); assert.equal(m.check(-27).ok, true); assert.equal(m.check(20).exact, false); assert.equal(m.check(20).ok, true);
  assert.equal(m.formatVi(-2.714, 2), '−2,71'); assert.equal(m.formatEn(2.714, 2), '2.71');
  for (const a of [0.001, 0.125, 2, 20, 400, 900, 1331, 8000]) { near(m.cbrt(a), root(a), 1e-9); near(m.cbrt(-a), -m.cbrt(a), 1e-12, 'odd'); }
});

/* ===== answers, from the numbers of the prompts ===== */
test('every answer is worked out again from its prompt', () => {
  for (const l of ['vi', 'en']) {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => toNum(H.right(Q[id], l).match(/−?\d+/)[0]);
    assert.deepEqual(H.numbersIn(S.hook.scenario[l]), [1000, 1]); near(root(1000), H.numbersIn(S.hook.options[S.hook.answer].text[l])[0], 1e-9);
    assert.equal(cube(100), 1000000); assert.match(S.hook.reveal[l], /1 000 000/);
    assert.deepEqual(n('m9cr-c1'), [125]); near(root(-125), r('m9cr-c1'), 1e-9);
    assert.deepEqual(n('m9cr-p2'), [2, 54]); near(root(54 / 2), Q['m9cr-p2'].answer, 1e-9);
    assert.deepEqual(n('m9cr-p4'), [2, 9, 9]); near(root(2 * -9 - 9), Q['m9cr-p4'].answer, 1e-9);
    assert.deepEqual(n('m9cr-a1'), [32, 1, 1]); near(root(32 * 2), Q['m9cr-a1'].answer, 1e-9);
    assert.deepEqual(n('m9cr-a2'), [5, 40]); near(root(40) / root(5), r('m9cr-a2'), 1e-9);
    assert.deepEqual(n('m9cr-a3'), [400]);
    const sizes = Q['m9cr-a3'].options.map((o) => H.numbersIn(o.text[l])[0]), fit = sizes.filter((s) => cube(s) >= 400);
    assert.equal(Math.min(...fit), r('m9cr-a3')); assert.ok(cube(r('m9cr-a3') - 1) < 400, 'no smaller whole size fits');
    near(root(400), l === 'vi' ? toNum(Q['m9cr-a3'].explain.vi.match(/≈ (\d+,\d+)/)[1]) : Number(Q['m9cr-a3'].explain.en.match(/≈ (\d+\.\d+)/)[1]), 0.005);
    assert.equal(Math.round(root(400)), 7, 'ordinary rounding is the trap');
  }
  assert.equal(216 / 3, 72); assert.equal(72 * 3, 216); near(root(216), 6, 1e-9);                    // p1
  assert.equal(Math.sqrt(64), 8); assert.equal(Q['m9cr-a1'].commonErrors[0].value, 8);
  for (const a of [-0.5, -2, -7]) { const v = root(cube(a)) + Math.sqrt(a * a); near(v, 0, 1e-9); assert.ok(Math.abs(2 * a) > 0 && Math.abs(-2 * a) > 0); }   // p3
  /* p5: exactly one option between −3 and −2 */
  const p5 = Q['m9cr-p5'].options.map((o) => root(toNum(o.text.vi.replace(/[∛()]/g, ''))));
  assert.deepEqual(p5.map((v) => v > -3 && v < -2), [true, false, false, false]);
});

/** Turns "∛(3/(x + 1))" into a number, or null when it cannot be worked out. */
function value(s, x) {
  const js = s.replace(/−/g, '-').replace(/²/g, '**2').replace(/(\d)x/g, '$1*x').replace(/∛/g, 'C').replace(/√/g, 'R');
  const v = new Function('x', 'C', 'R', 'return ' + js)(x, (a) => (Number.isFinite(a) ? root(a) : NaN), Math.sqrt);
  return Number.isFinite(v) ? v : null;
}
test('where the expressions can be worked out (c2, p6, the chain picture)', () => {
  assert.deepEqual(Q['m9cr-c2'].options.map((o) => value(o.text.vi, -4) !== null), [true, false, false, false]);
  Q['m9cr-p6'].items.forEach((it) => {
    const all = []; for (let x = -20; x <= 20; x++) all.push(value(it.text.vi, x) !== null);
    assert.equal(all.every(Boolean), it.bucket === 'def', it.text.vi);
  });
  assert.equal(value('∛(1/(x − 2))', 2), null); assert.notEqual(value('∛(1/(x − 2))', 1), null);
  /* the false general rule of version 1 is gone */
  const words = JSON.stringify([lesson.terms, S]);
  assert.doesNotMatch(words, /mọi biểu thức đại số|every algebraic expression|mọi biểu thức A|mọi giá trị thực của biến|Chỉ căn bậc hai mới/);
});

/** Every "∛a = b", "∛a ≈ b" and "a³ = b" printed anywhere is true. */
test('all printed cubes and cube roots are true', () => {
  let count = 0;
  const N = '−?\\d+(?: \\d{3})*(?:[.,]\\d+)?';
  function look(s, at) {
    for (const x of s.matchAll(new RegExp('∛(?:\\((' + N + ')\\)|(' + N + ')) ([=≈]) (' + N + ')', 'g'))) { near(root(toNum(x[1] || x[2])), toNum(x[4]), x[3] === '=' ? 1e-9 : 0.0051, at + ': ' + x[0]); count++; }
    for (const x of s.matchAll(new RegExp('(?:\\((' + N + ')\\)|(?<![\\d.,−])(' + N + '))³ = (' + N + ')', 'g'))) { near(cube(toNum(x[1] || x[2])), toNum(x[3]), 1e-9, at + ': ' + x[0]); count++; }
  }
  /* p1 quotes a false line on purpose: Khánh's own mistake */
  (function walk(o, at) { if (at === 'steps.practice.questions.0.prompt') return; if (typeof o === 'string') look(o.indexOf('<svg') === 0 ? H.svgWords(o, 'vi') + H.svgWords(o, 'en') : o, at); else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k], at + '.' + k)); })(S, 'steps');
  STATES.forEach((s, i) => { look(s.vi, 'state ' + i); look(s.en, 'state ' + i); });
  assert.ok(count > 60, 'found ' + count);
});

/* ===== pictures ===== */
const poly = (svg, cls) => Array.from(svg.matchAll(new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g')), (x) => x[1].split(' ').map((p) => p.split(',').map(Number)));
const sides = (p) => p.map((q, i) => Math.hypot(p[(i + 1) % p.length][0] - q[0], p[(i + 1) % p.length][1] - q[1]));

test('pictures: hook heap, cube-to-cube map, number lines, half-full tank', () => {
  const heap = poly(S.hook.figure.svg, 'small'); assert.equal(heap.length, 30); heap.forEach((p) => sides(p).forEach((s) => near(s, 13, 0.15)));
  assert.match(S.hook.figure.svg, /\? cm/); assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /10 cm/);
  const map = Array.from(chain1[2].svg.matchAll(/class="map"><path d="M(-?[\d.]+),66 L(-?[\d.]+),146/g), (x) => [(x[1] - 200) / 72, (x[2] - 200) / 18]);
  assert.deepEqual(map.map((p) => p[0]), [-2, -1, 0, 1, 2]); map.forEach((p) => assert.equal(cube(p[0]), p[1]));
  near((Number(chain2[2].svg.match(/class="pt" cx="([\d.]+)"/)[1]) - 60) / 280 + 1, root(2), 0.001);
  assert.equal((chain2[1].svg.match(/class="gap" cx="(\d+)"/)[1] - 200) / 40, 2);
  const gap = Q['m9cr-p5'].figure.svg.match(/M(\d+),78 H(\d+)" [^>]*class="gap"/); assert.deepEqual([(gap[1] - 360) / 80, (gap[2] - 360) / 80], [-3, -2]);
  const tank = S.apply.figure.svg, wall = poly(tank, 'wall'), water = poly(tank, 'water');
  wall.forEach((p) => sides(p).forEach((s) => near(s, 80, 0.15)));
  water.forEach((p) => { const s = sides(p).map(Math.round).sort((a, b) => a - b); assert.deepEqual(s, [40, 40, 80, 80]); });
});

/* ===== widget ===== */
const RIGHT = { count: [2, 0, 3, 1], edge: [1, 3, 0, 2], neg: [3, 0, 2, 1], est: [2, 0, 3, 1] };
const GAMES = Object.keys(RIGHT);
const seg = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => seg(w, role, v).dispatch('click');
const go = (w) => w.role('go').dispatch('click');
function play(w, c, k) { press(w, 'case', c); if (seg(w, 'case', c).getAttribute('data-mark') === 'lock') return; press(w, 'pick', k); go(w); }
const uniq = (a) => [...new Set(a)].sort();

function states() {
  const out = [];
  const text = (w, l) => (w.says(l) + ' | ' + H.svgWords(w.svg(), l)).replace(/\u00a0/g, ' ');   // the widget keeps "1 500" on one line
  const snap = (w) => out.push({ svg: w.svg(), vi: text(w, 'vi'), en: text(w, 'en') });
  GAMES.forEach((g) => { for (let c = 0; c < 4; c++) for (let k = 0; k < 4; k++) { const w = H.mount(); press(w, 'game', g); press(w, 'case', c); if (!k) snap(w); press(w, 'pick', k); go(w); snap(w); } });
  return out;
}
const STATES = states();

test('widget data: right options follow from the numbers, one right option, places all differ', () => {
  GAMES.forEach((g) => {
    const cs = m.CASES[g];
    assert.deepEqual(Array.from(cs, (c) => c.answer), RIGHT[g]); assert.equal(new Set(RIGHT[g]).size, 4);
    cs.forEach((c) => {
      const good = (v) => v !== m.NONE && (g === 'edge' ? Math.abs(cube(c.x) - v) < 1e-9 : g === 'est' ? cube(v) < c.x && c.x < cube(v + 1) : Math.abs(cube(v) - c.x) < 1e-9);
      assert.deepEqual(Array.from(c.options, good), [0, 1, 2, 3].map((i) => i === c.answer), g + ' ' + c.x);
      assert.equal(new Set(c.options).size, 4);
    });
  });
  /* no number of a later question is a case */
  const used = GAMES.flatMap((g) => Array.from(m.CASES[g], (c) => Math.abs(c.x)));
  [125, 216, 27, 54, 20, 30, 6, 32, 64, 400, 5, 40].forEach((n) => assert.ok(!used.includes(n), 'case ' + n));
});

test('widget: nothing done or shown before the guess; the task texts, done literally, tick every task', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  GAMES.forEach((g) => { press(w, 'game', g); for (let c = 0; c < 4; c++) { press(w, 'case', c); go(w); assert.match(w.says('vi'), /chọn một đáp án trước/); assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.svg(), /class="(grid|pt)"/); } });
  assert.deepEqual(w.calls, [], 'opening everything does nothing');
  GAMES.forEach((g, i) => {
    press(w, 'game', g); assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu ở 3 /); assert.match(S.explore.tasks[i].text.en, /first time for 3 /);
    assert.ok(S.explore.tasks[i].text.vi.includes(w.role('game').children[i].text('vi'))); assert.ok(S.explore.tasks[i].text.en.includes(w.role('game').children[i].text('en')));
    play(w, 0, RIGHT[g][0]); play(w, 0, RIGHT[g][0]); assert.ok(!w.calls.includes(m.TASK[g]), 'the same number does not count twice');
    play(w, 2, RIGHT[g][2]); assert.ok(!w.calls.includes(m.TASK[g])); play(w, 3, RIGHT[g][3]); assert.ok(w.calls.includes(m.TASK[g]));
  });
  assert.deepEqual(uniq(w.calls), S.explore.tasks.map((t) => t.id).sort());
});

test('widget: a miss is explained and waits for a NEW right number; a second guess does not count; never stuck', () => {
  GAMES.forEach((g) => {
    let w = H.mount(); press(w, 'game', g);
    const bad = (c) => (RIGHT[g][c] + 1) % 4;
    play(w, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, 'pick', RIGHT[g][0]); go(w); assert.match(w.says('vi'), /đã kiểm tra rồi/); assert.deepEqual(w.calls, []);
    press(w, 'case', 1); press(w, 'case', 0); assert.match(w.says('vi'), /để sau/);
    play(w, 1, RIGHT[g][1]); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
    play(w, 0, RIGHT[g][0]); assert.deepEqual(w.calls, []); play(w, 2, RIGHT[g][2]); assert.deepEqual(w.calls, [m.TASK[g]]);
    /* all wrong: nothing done, everything opens again, the last one at once */
    w = H.mount(); press(w, 'game', g); [0, 1, 2, 3].forEach((c) => play(w, c, bad(c)));
    assert.match(w.says('vi'), /thử lại tất cả/); assert.deepEqual(w.calls, []);
    press(w, 'pick', RIGHT[g][3]); go(w); play(w, 0, RIGHT[g][0]); play(w, 1, RIGHT[g][1]); assert.deepEqual(w.calls, [m.TASK[g]]);
  });
});

test('widget: the same place everywhere, or every button in order, completes nothing; buttons are made once', () => {
  for (let k = 0; k < 4; k++) { const w = H.mount(); GAMES.forEach((g) => { press(w, 'game', g); for (let i = 0; i < 16; i++) play(w, i % 4, k); }); assert.deepEqual(w.calls, [], 'always ' + k); }
  const w = H.mount(), first = w.buttons();
  GAMES.forEach((g) => { press(w, 'game', g); for (let c = 0; c < 4; c++) { press(w, 'case', c); for (let k = 0; k < 4; k++) { press(w, 'pick', k); go(w); } } });
  assert.deepEqual(w.calls, []); w.buttons().forEach((b, i) => assert.equal(b, first[i])); assert.equal(w.buttons().length, first.length);
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));   // negative: without the lock a second try would count
  for (let c = 0; c < 3; c++) for (let k = 0; k < 4; k++) play(x, c, k);
  assert.deepEqual(x.calls, ['build-3']);
});

test('widget pictures: grids, scale of the boxes, point on the number line', () => {
  const open = (g, c) => { const w = H.mount(); press(w, 'game', g); play(w, c, RIGHT[g][c]); return w.svg(); };
  m.CASES.count.forEach((c, i) => { const s = open('count', i); assert.equal((s.match(/class="grid" d="([^"]+)"/)[1].match(/M/g) || []).length, 6 * (Math.round(root(c.x)) - 1)); poly(s, 'face').forEach((p) => sides(p).forEach((e) => near(e, 88, 0.15))); });
  m.CASES.edge.forEach((c, i) => { const s = open('edge', i); poly(s, 'face').forEach((p) => sides(p).forEach((e) => near(e / 56, c.x, 0.004))); poly(s, 'unit').forEach((p) => sides(p).forEach((e) => near(e / 56, 1, 0.004))); });
  m.CASES.est.forEach((c, i) => near((open('est', i).match(/class="pt" cx="([\d.]+)"/)[1] - 90) / 220 + Math.floor(root(c.x)), root(c.x), 0.001));
});

/* ===== shared rules ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 13); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  STATES.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* p4 and p5 share only small numbers (2, 3, 9) with earlier scenes: counters, −2 and 1.26, not the same calculation */
const SKIP = (scene, id) => id === 'm9cr-p4' || id === 'm9cr-p5';
test('wording: limits, places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9cr-c1': 0, 'm9cr-c2': 0, 'm9cr-p1': 0, 'm9cr-p3': 0, 'm9cr-p5': 0, 'm9cr-a2': 0, 'm9cr-a3': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, STATES, 'm9cr-c1', SKIP);
  /* the shared search does not know the true minus sign: ∛… = −3 (p4) */
  const before = JSON.stringify([S.hook, S.explore, why, S.summary, S.practice.questions.slice(0, 3)]) + STATES.map((s) => s.vi + s.en).join(' ');
  assert.doesNotMatch(before, /[=≈] ?−3(?![\d.,])/);
  why.filter((b) => b.type === 'callout').forEach((b) => { assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); assert.ok(H.wordCount(b.text.en) <= 45); });
  assert.equal(why.filter((b) => b.kind === 'myth').length, 2);
  for (const l of ['vi', 'en']) { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); }
});

test('hints and feedback of wrong answers never give the answer', () => {
  Object.values(Q).forEach((q) => {
    for (const l of ['vi', 'en']) {
      const bad = (q.options || []).filter((o) => !o.correct).map((o) => o.feedback[l]).concat((q.commonErrors || []).map((e) => e.feedback[l]), q.wrongFeedback ? [q.wrongFeedback[l]] : []);
      const ans = q.type === 'numeric' ? String(q.answer).replace('-', '−') : q.type === 'mcq' ? H.right(q, l) : null;
      bad.forEach((f) => { if (ans) assert.ok(!(' ' + f + ' ').match(new RegExp('(?<![\\d−])' + ans.replace(/[()√∛/+]/g, '\\$&') + '(?!\\d)')), q.id + ': ' + f); });
    }
  });
});

test('both languages everywhere, decimal marks, one multiplication sign', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi + o.en, /×|÷|Bài \d|Lesson \d/, at); assert.doesNotMatch(o.vi, /\d\.\d/, at); assert.doesNotMatch(o.en, /\d,\d/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(S, 'steps');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  Object.values(RIGHT).forEach((a) => assert.ok(most(a, 4) < m.NEED)); assert.ok(most([0, 1, 2, 3], 4) >= 3, 'negative');
});
