'use strict';
/* m9-vieta: every sum, product, discriminant and root worked out again from the prompts and pictures, widget played with real button presses, wording. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-vieta';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, L = ['vi', 'en'];
const model = () => load({ lessons: [ID] }).KL.widgets[ID + '/two-numbers'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 1e-9), (msg || '') + ' ' + a + ' / ' + b);
const disc = (a, b, c) => b * b - 4 * a * c;
/** Real roots of ax² + bx + c = 0, smaller first; worked out here, not by the widget. */
function roots(a, b, c) { assert.notEqual(a, 0); const d = disc(a, b, c); return d < 0 ? [] : [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((x, y) => x - y); }
const pairOf = (s, p) => roots(1, -s, p);
/** Signed numbers of a text, fractions included, decimal comma or point. */
const nums = (s) => (s.replace(/−/g, '-').match(/(?<![\d)] ?)-?\d+(?:[.,]\d+)?(?:\/\d+)?|\d+(?:[.,]\d+)?(?:\/\d+)?/g) || []).map((v) => { const z = v.replace(/,/g, '.').split('/'); return z[0] / (z[1] || 1); });
/** Every equation "… = 0" of a text in x or u, as [a, b, c]. */
function equations(s) {
  return Array.from(s.replace(/−/g, '-').matchAll(/(-?\d*)([xu])²(?: ([+-]) (\d*)\2)?(?: ([+-]) (\d+))? = 0/g), (m) => [m[1] === '' ? 1 : +m[1], m[3] ? +(m[3] + (m[4] || 1)) : 0, m[5] ? +(m[5] + m[6]) : 0]);
}
const same = (a, b) => a.length === b.length && a.slice().sort((x, y) => x - y).every((v, i) => Math.abs(v - b.slice().sort((x, y) => x - y)[i]) < 1e-9);
const opts = (id, l, want) => Q[id].options.forEach((o) => assert.equal(!!want(o.text[l]), !!o.correct, id + ': ' + o.text[l]));

/* ===== Checks kept from the first version ===== */
test('twoNumbers: distinct, double, none, negative sum', () => {
  const t = (s, p) => JSON.parse(JSON.stringify(model().twoNumbers(s, p)));
  assert.deepEqual(t(7, 12), { exists: true, disc: 1, roots: [3, 4] }); assert.deepEqual(t(6, 9), { exists: true, disc: 0, roots: [3, 3] });
  assert.deepEqual(t(4, 5), { exists: false, disc: -4, roots: [] }); assert.deepEqual(t(-5, 6).roots, [-3, -2]); assert.deepEqual(t(13, 40).roots, [5, 8]);
});

/* ===== Numbers ===== */
test('practice and checks: each equation is read from the prompt and solved again', () => {
  L.forEach((l) => {
    const eq = (id) => { const e = equations(Q[id].prompt[l]); assert.equal(e.length, 1, id); return e[0]; };
    let [a, b, c] = eq('m9vt-chk-1'); assert.deepEqual([a, b, c], [3, -8, -3]); let r = roots(a, b, c); assert.ok(disc(a, b, c) > 0); near(r[0], -1 / 3); near(r[1], 3);
    opts('m9vt-chk-1', l, (t) => { const n = nums(t); return Math.abs(n[0] - (r[0] + r[1])) < 1e-9 && Math.abs(n[1] - r[0] * r[1]) < 1e-9; });
    opts('m9vt-chk-2', l, (t) => { const [s, p] = nums(t); return s * s < 4 * p; });
    [[5, -3], [-4, -5]].forEach(([x, y], i) => assert.deepEqual(nums(Q['m9vt-chk-2'].options[i * 2].text[l]), [x + y, x * y]));
    [a, b, c] = eq('m9vt-p1'); r = roots(a, b, c); assert.equal(a + b + c, 0); opts('m9vt-p1', l, (t) => same(nums(t), r));
    [a, b, c] = eq('m9vt-p2'); assert.equal(disc(a, b, c), -24); assert.equal(-b / a, 2); assert.equal(c / a, 5 / 2); assert.match(H.plain(Q['m9vt-p2'].prompt[l]), / 2(,| and) .*5\/2/);
    [a, b, c] = eq('m9vt-p3'); r = roots(a, b, c); assert.equal(disc(a, b, c), 20); assert.ok(r[0] > 0); opts('m9vt-p3', l, (t) => Math.abs(nums(t)[0] - (r[0] ** 2 + r[1] ** 2)) < 1e-9);
    assert.deepEqual([3 + 7, 3 * 7], [10, 21]); assert.deepEqual(pairOf(-10, 21), [-7, -3]); opts('m9vt-p4', l, (t) => same(nums(t), [-3, -7]));
    opts('m9vt-p6', l, (t) => { const e = equations(t); assert.equal(e.length, 1); return e[0][0] - e[0][1] + e[0][2] === 0; }); near(roots(4, -3, -7)[1], 7 / 4);
  });
});

test('opposite signs: ac < 0 is always enough, the other three conditions are not', () => {
  const R = [-3, -2, -1, 1, 2, 3], opposite = (a, b, c) => { const r = roots(a, b, c); return r.length === 2 && r[0] < 0 && r[1] > 0; };
  const all = R.flatMap((a) => [-3, -2, -1, 0, 1, 2, 3].flatMap((b) => R.map((c) => [a, b, c])));
  const sure = (f) => all.filter(([a, b, c]) => f(a, b, c)).every((k) => opposite(...k));
  assert.deepEqual([(a, b, c) => a * c < 0, (a, b) => a * b < 0, (a, b, c) => a * c > 0, (a, b) => b === 0].map(sure), [true, false, false, false]);
  assert.deepEqual(roots(1, -3, 2), [1, 2]); assert.deepEqual(roots(1, 0, 4), []);
});

test('hook and apply: the rectangles exist and the decisions follow from their sides', () => {
  L.forEach((l) => {
    assert.deepEqual(nums(S.hook.scenario[l]).slice(0, 2), [40, 96]); assert.deepEqual(pairOf(20, 96), [8, 12]);
    let p = nums(Q['m9vt-a1'].prompt[l]); assert.deepEqual(p.slice(0, 2), [34, 70]); assert.deepEqual(pairOf(17, 70), [7, 10]);
    opts('m9vt-a1', l, (t) => { const e = equations(t)[0]; return e[1] === -p[0] / 2 && e[2] === p[1]; });
    p = nums(Q['m9vt-a2'].prompt[l]); assert.deepEqual(p.slice(0, 2), [30, 54]); const [w, len] = pairOf(p[0] / 2, p[1]); assert.deepEqual([w, len], [6, 9]);
    /* also not when the tarp is turned: every angle is tried */
    const fits = (x, y) => { for (let d = 0; d <= 90; d += 0.25) { const t = d * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); if (len * c + w * s <= x + 1e-9 && len * s + w * c <= y + 1e-9) return true; } return false; };
    opts('m9vt-a2', l, (t) => { const [x, y] = nums(t); assert.ok(x * y >= p[1], 'area alone does not decide'); return fits(x, y); });
    p = nums(Q['m9vt-a3'].prompt[l]); assert.deepEqual([p[0], p[p.length - 1]], [26, 45]); assert.equal(13 * 13 - 4 * 45, -11); assert.equal(6.5 * 6.5, 42.25);
    assert.deepEqual(pairOf(13.5, 45), [6, 7.5]); assert.ok(2 * Math.sqrt(180) > 26.5 && 2 * Math.sqrt(180) < 27);
  });
});

test('all equations quoted with roots in the learning part', () => {
  const words = JSON.stringify(S.why.blocks.filter((b) => !b.question));
  ['2x² − 9x + 4 = 0', 'x² + x + 5 = 0', 'x² − 7x + 10 = 0', '5x² + 7x + 2 = 0', 'u² − 20u + 96 = 0'].forEach((e) => assert.ok(words.includes(e), e));
  assert.deepEqual(roots(2, -9, 4), [0.5, 4]); assert.equal(disc(1, 1, 5), -19); assert.deepEqual(roots(1, -7, 10), [2, 5]); assert.deepEqual(roots(2, -5, 3), [1, 1.5]);
  assert.ok(same(roots(5, 7, 2), [-1, -0.4])); assert.deepEqual(roots(1, -20, 96), [8, 12]); assert.ok(same(pairOf(2, -1), [1 + Math.SQRT2, 1 - Math.SQRT2]));
});

/* ===== Pictures ===== */
const dots = (svg) => Array.from(svg.matchAll(/class="root" cx="([\d.]+)" cy="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
const rects = (svg, cls) => Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '"[^>]*>', 'g')), (m) => ['x', 'y', 'width', 'height'].map((k) => H.num(m[0], k)));
const curve = (svg) => svg.match(/class="graph" d="([^"]+)"/)[1].split(/[ML]/).filter((x) => x.trim()).map((x) => x.trim().split(',').map(Number));
test('pictures of the learning part are to scale', () => {
  const c = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);
  assert.deepEqual(dots(c[0][0].svg).map((d) => (d[0] - 200) / 80 + 2.25), [0.5, 4]);
  assert.deepEqual(rects(c[0][1].svg, 'root-bar').map((r) => r[2] / 70), [0.5, 4]); assert.deepEqual(rects(c[0][1].svg, 'half-bar').map((r) => r[2] / 70), [2.25, 2.25]);
  const area = (cls) => rects(c[0][3].svg, cls).reduce((s, r) => s + r[2] * r[3] / 3600, 0); assert.equal(area('half'), 2); assert.equal(area('moved'), 2);
  assert.deepEqual(dots(c[1][1].svg).map((d) => (d[0] - 60) / 180), [1, 1.5]); assert.ok(same(dots(c[1][2].svg).map((d) => (d[0] - 300) / 200), [-1, -0.4]));
  const g = rects(c[2][1].svg, 'glass')[0]; assert.deepEqual([g[2] / 15, g[3] / 15], [12, 8]);
  const t = rects(c[2][2].svg, 'try').map((r) => [r[2] / 7, r[3] / 7]); t.forEach((r) => assert.equal(r[0] + r[1], 20)); assert.deepEqual(t.map((r) => r[0] * r[1]), [100, 96, 64]);
  /* the jumps 2, −5, 3 of 2x² − 5x + 3 at x = 1 */
  const j = Array.from(c[1][0].svg.matchAll(/d="M([\d.]+),([\d.]+) L([\d.]+),\2 M/g), (m) => (m[3] - m[1]) / 45); assert.deepEqual(j, [2, -5, 3]);
});
test('question pictures: true shapes, no answer drawn', () => {
  const sq = Q['m9vt-p3'].figure.svg, a = rects(sq, 'sq'), p = rects(sq, 'part'); assert.equal(p.length, 2); assert.deepEqual(a.map((r) => r[2] === r[3]), [true, true]);
  p.forEach((r) => assert.equal(r[2] * r[3], a[0][2] * a[1][2])); assert.equal(H.numbersIn(H.svgWords(sq, 'vi')).length, 0);
  const g = Q['m9vt-p5'].figure.svg; curve(g).forEach(([x, y]) => { const u = (x - 180) / 40; near(110 - 12 * (u + 2) * (u - 3), y, 0.2); }); assert.deepEqual(dots(g).map((d) => (d[0] - 180) / 40), [-2, 3]);
  const words = (id) => H.svgWords(Q[id].figure.svg, 'vi'); assert.deepEqual(['m9vt-a1', 'm9vt-a2', 'm9vt-a3'].map((id) => H.numbersIn(words(id))), [[34, 70], [30, 54], [26, 45]]);
});

/* ===== Widget ===== */
const MODES = ['pair', 'equal', 'exist'], PLACES = { pair: [2, 0, 3, 1], equal: [1, 3, 0, 2], exist: [2, 0, 0, 1, 1, 2] }, NEED = { pair: 3, equal: 3, exist: 4 }, N = { pair: 4, equal: 4, exist: 3 };
const TASK = { pair: 'find-no-solution', equal: 'find-double', exist: 'find-pair' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(!b.hidden, role + ' ' + v + ' is on screen'); b.dispatch('click'); }
function guess(w, i, p) { press(w, 'case', i); if (find(w, 'case', i).getAttribute('data-mark') === 'lock') return; press(w, 'pick', p); }
function open(mode, edit) { const w = H.mount(edit); press(w, 'mode', mode); return w; }
const each = (mode) => PLACES[mode].map((_, i) => i);

test('widget: every case has one right place, worked out again', () => {
  const m = model(); assert.deepEqual(JSON.parse(JSON.stringify([m.NEED, m.TASK])), [NEED, TASK]);
  MODES.forEach((k) => assert.deepEqual(Array.from(m.CASES[k], (c) => c.answer), PLACES[k]));
  m.CASES.pair.forEach((c) => Array.from(c.picks).forEach(([x, y], i) => assert.equal(x + y === c.S && x * y === c.P, i === c.answer, x + ', ' + y)));
  m.CASES.equal.forEach((c) => Array.from(c.picks).forEach((p, i) => assert.equal(c.S * c.S === 4 * p, i === c.answer, c.S + ' ' + p)));
  m.CASES.exist.forEach((c) => { const d = c.S * c.S - 4 * c.P; assert.equal(c.answer, d > 0 ? 0 : d === 0 ? 1 : 2, c.S + ' ' + c.P); });
  /* always the smallest, second, … largest product is not enough */
  [0, 1, 2, 3].forEach((rank) => assert.ok(m.CASES.equal.filter((c) => Array.from(c.picks).sort((x, y) => x - y)[rank] === c.picks[c.answer]).length < NEED.equal));
});

test('widget: nothing done at the start; no result before the guess', () => {
  MODES.forEach((mode) => each(mode).forEach((i) => {
    const w = open(mode); press(w, 'case', i); assert.deepEqual(w.calls, []);
    assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.svg(), /class="(graph|root|level)"/); assert.match(w.says('vi'), /Con đoán trước/);
    press(w, 'pick', 0); assert.match(w.svg(), /class="graph"/);
  }));
});

test('widget: doing the task texts completes each task; a second guess does not count', () => {
  const w = H.mount();
  MODES.forEach((mode) => {
    const task = S.explore.tasks.find((t) => t.id === TASK[mode]), a = PLACES[mode], n = NEED[mode];
    assert.match(task.text.vi, new RegExp('ngay lần đầu ở ' + n + ' câu')); assert.match(task.text.en, new RegExp('first time in ' + n)); L.forEach((l) => assert.ok(task.text[l].includes(find(w, 'mode', mode).text(l))));
    press(w, 'mode', mode); guess(w, 0, a[0]); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đoán rồi/); guess(w, 0, a[0]);
    const order = each(mode).slice(1).reverse(); order.slice(0, n - 2).forEach((i) => guess(w, i, a[i])); assert.ok(!w.calls.includes(TASK[mode]));
    guess(w, order[n - 2], a[order[n - 2]]); assert.ok(w.calls.includes(TASK[mode]));
  });
});

test('widget: a wrong case waits for a NEW right one; all wrong finishes nothing and is never stuck', () => {
  MODES.forEach((mode) => {
    const a = PLACES[mode], n = N[mode], last = a.length - 1; let w = open(mode);
    guess(w, 0, (a[0] + 1) % n); assert.match(w.says('vi'), /Chưa đúng\..*quay lại câu này/); press(w, 'pick', a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); each(mode).slice(2, NEED[mode]).forEach((i) => guess(w, i, a[i])); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASK[mode]]);
    w = open(mode); guess(w, last, a[last]); a.slice(0, last).forEach((x, i) => guess(w, i, (x + 1) % n)); assert.match(w.says('vi'), /còn lại đã mở lại/); assert.deepEqual(w.calls, []);
    assert.equal(find(w, 'case', last).getAttribute('data-mark'), 'ok', 'a right case stays right'); each(mode).slice(0, NEED[mode] - 1).forEach((i) => guess(w, i, a[i])); assert.deepEqual(w.calls, [TASK[mode]]);
  });
});

test('widget: blind pressing does not finish a task', () => {
  MODES.forEach((mode) => {
    const n = N[mode], up = Array.from({ length: n }, (_, i) => i), beats = up.map((p) => [p]).concat([up, up.slice().reverse()], up.flatMap((s) => up.map((t) => [s, t])));
    [each(mode), each(mode).reverse()].forEach((cases) => {
      beats.forEach((beat) => { const w = open(mode); cases.forEach((c, i) => guess(w, c, beat[i % beat.length])); assert.deepEqual(w.calls, [], mode + ' ' + beat); });
      [up, up.slice().reverse()].forEach((picks) => { const w = open(mode); cases.forEach((c) => picks.forEach((p) => guess(w, c, p))); assert.deepEqual(w.calls, [], 'every button once'); });
    });
    up.forEach((p) => { const w = open(mode); for (let k = 0; k < 36; k++) guess(w, k % PLACES[mode].length, p); assert.deepEqual(w.calls, [], mode + ' always ' + p); });
  });
  const x = open('pair', (s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => [0, 1, 2, 3].forEach((p) => guess(x, i, p))); assert.ok(x.calls.length, 'negative: a file that never locks is caught');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  MODES.forEach((m) => assert.ok(most(PLACES[m], N[m]) < NEED[m], m)); assert.notDeepEqual(PLACES.pair, PLACES.equal); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test('widget: the picture after the guess is right (peak at half the sum, dots where the line meets the curve)', () => {
  const m = model();
  MODES.forEach((mode) => m.CASES[mode].forEach((c, i) => {
    const P = mode === 'equal' ? c.picks[c.answer] : c.P, w = open(mode); guess(w, i, 0); const svg = w.svg(), g = curve(svg), r = Array.from(new Set(pairOf(c.S, P)));
    const top = g.reduce((b, p) => (p[1] < b[1] ? p : b)), level = +svg.match(/class="level" d="M24,([\d.]+)/)[1], d = dots(svg); near(top[0], 200, 1); assert.equal(d.length, r.length);
    d.forEach((p) => { near(p[1], level, 0.01); const q = g.find((z) => Math.abs(z[0] - p[0]) <= 0.5); near(q[1], p[1], 3, 'dot on the curve'); });
    if (r.length === 2) near((d[0][0] + d[1][0]) / 2, 200, 0.02); if (!r.length) assert.ok(top[1] - level > 10, 'the line is clearly above the peak');
    if (r.length === 1) near(top[1], level, 0.05);
    assert.ok(same(H.svgWords(svg, 'en').split(' · ').slice(2).map((t) => nums(t)[0]), r), 'labels of the numbers');
  }));
});

test('widget: buttons are made once, big enough, and never use the app colours', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 'exist'); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const css = require('fs').readFileSync(require('path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-vieta-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /[;{]color|background/); assert.match(css, /min-height:46px/);
});

function states() {
  const out = [];
  MODES.forEach((mode) => each(mode).forEach((i) => [null].concat(Array.from({ length: N[mode] }, (_, p) => p)).forEach((p) => {
    const w = open(mode); press(w, 'case', i); if (p !== null) press(w, 'pick', p);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const bad = [], figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(Array.from(new Set(bad)), []);
});

/* ===== Words ===== */
test('wording: version, validator, places, balance, nothing seen before its question', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL; assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  assert.equal(S.hook.answer, 0);
  H.checkQuestions(lesson, { 'm9vt-chk-1': 1, 'm9vt-chk-2': 1, 'm9vt-p1': 1, 'm9vt-p2': 1, 'm9vt-p3': 1, 'm9vt-p4': 0, 'm9vt-p5': 0, 'm9vt-p6': 1, 'm9vt-a1': 1, 'm9vt-a2': 1 });
  H.checkBalance(lesson);
  /* coefficients are small whole numbers, so the same digits turn up elsewhere; whole equations and stories are compared below instead */
  H.checkSeenBefore(lesson, states(), 'm9vt-p6', () => true, /m9vt-p3: "28" already/);
  const early = JSON.stringify([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + JSON.stringify(states());
  ['3x² − 8x', '4x² + 5x', '2x² − 4x', 'x² − 6x', 'trái dấu.*hệ số', '4x² − 3x', '34 dm', '54 m²', '45 m²', '42,25'].forEach((e) => assert.ok(!new RegExp(e).test(early), e));
  model().CASES.exist.concat(model().CASES.pair).forEach((c) => [[2, -15], [6, 10], [-9, 20], [10, 25], [-10, 21], [17, 70], [15, 54], [13, 45]].forEach(([s, p]) => assert.ok(c.S !== s || c.P !== p)));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60, 'reveal ' + H.wordCount(S.hook.reveal.vi));
});

test('Vieta is only stated together with its condition', () => {
  assert.match(lesson.terms[0].note.vi, /Δ ≥ 0/); assert.match(S.why.blocks[0].items[0].text.vi, /Δ ≥ 0/); assert.match(S.summary.keyPoints[0].text.vi, /Δ ≥ 0/); assert.match(S.review.cards[0].back.vi, /Δ ≥ 0/); assert.match(S.review.cards[4].back.vi, /S² ≥ 4P/);
});

test('feedback of a wrong option never states the right option', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).filter((o) => !o.correct).forEach((o) => L.forEach((l) =>
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ': ' + o.feedback[l]))));
});

test('both languages everywhere, decimals written the right way, no shouting praise', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\d\.\d|!/, at); assert.doesNotMatch(o.en, /\d,\d|!/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
