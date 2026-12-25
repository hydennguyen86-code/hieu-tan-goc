'use strict';
/* m9-parabola: every value worked out again from the prompts, pictures measured point by point, widget played with real button presses, wording. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-parabola';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = () => load({ lessons: [ID] }).KL.widgets[ID + '/drag-a'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 1e-9), (msg || '') + ' ' + a + ' / ' + b);
const f = (a, x) => a * x * x;
/** Numbers of a text, minus signs and decimal commas included. */
const nums = (s) => (s.replace(/−/g, '-').match(/-?\d+(?:[.,]\d+)?/g) || []).map((v) => Number(v.replace(',', '.')));
const optNums = (id, l) => Q[id].options.map((o) => nums(o.text[l]));
const onlyRight = (id, l, isRight) => optNums(id, l).forEach((v, i) => assert.equal(isRight(v), !!Q[id].options[i].correct, id + ' option ' + i));
const LANG = ['vi', 'en'];

/* ===== Checks kept from the first version ===== */
test('model: values of y = ax², equal for opposite x', () => {
  const m = model();
  [[1, 0, 0], [1, 2, 4], [1, -2, 4], [-2, 3, -18], [-2, -3, -18], [0.5, -4, 8], [4.9, 3, 44.1]].forEach(([a, x, y]) => assert.equal(m.y(a, x), y));
  [-2, -0.5, 0.5, 2].forEach((a) => [1, 2, 3].forEach((x) => assert.equal(m.y(a, -x), m.y(a, x))));
  assert.deepEqual(JSON.parse(JSON.stringify(m.tableValues(2, [-2, -1, 0, 1, 2]))), [-2, -1, 0, 1, 2].map((x) => ({ x, y: 2 * x * x })));
});

/* ===== Numbers ===== */
test('answers: worked out again from the numbers in each prompt; no wrong option is right too', () => {
  LANG.forEach((l) => {
    const p = (id) => nums(Q[id].prompt[l].replace(/²/g, ''));
    /* chk-1: y = (m − 2)x², O highest means m − 2 < 0 */
    assert.ok(Q['m9pb-chk-1'].prompt[l].includes('(m − 2)x²')); onlyRight('m9pb-chk-1', l, (v) => v[0] - 2 < 0);
    let [x, y] = p('m9pb-chk-2'); const a = y / (x * x); assert.equal(a, 2.5); onlyRight('m9pb-chk-2', l, (v) => v[1] === f(a, v[0]));
    let v = p('m9pb-p1'); assert.deepEqual(v, [-1.5, -4]); onlyRight('m9pb-p1', l, (o) => o[0] === f(v[0], v[1]));
    v = p('m9pb-p3'); assert.deepEqual(v, [5, 0.2, 0.8]); const gap = (k) => 2 * Math.sqrt(v[0] / k); near(gap(v[1]), 10); near(gap(v[2]) / gap(v[1]), 0.5);
    v = p('m9pb-p4'); assert.deepEqual(v, [3, -18]); onlyRight('m9pb-p4', l, (o) => f(o[0], v[0]) === v[1]);
    assert.ok(Q['m9pb-p5'].prompt[l].includes('x² = x + 2')); onlyRight('m9pb-p5', l, (o) => o.length === 2 && o.every((z) => z * z === z + 2));
    v = p('m9pb-p6'); assert.deepEqual(v.slice(-2), [6, 9]); onlyRight('m9pb-p6', l, (o) => f(6, o[0]) / 6 === 9);
    v = p('m9pb-a1'); assert.deepEqual(v, [4.74]); near(f(4.9, 4.74), 110, 0.2);
    onlyRight('m9pb-a1', l, (o) => Math.abs(o[0] - f(4.9, 4.74)) < 1); near(4.9 * 4.74, 23, 0.5); near(4.9 * 4.74 * 2, 46, 0.6); near((4.9 * 4.74) ** 2, 540, 1);
    v = p('m9pb-a2'); assert.deepEqual(v, [160, 80, 45]); const top = Math.sqrt(v[2] * v[1]); near(top, 60); onlyRight('m9pb-a2', l, (o) => o[0] === Math.round(top));
    near(Math.sqrt(v[2] * v[0]), 85, 0.2); near(30 * 30 / v[1], 11.25);
    assert.match(Q['m9pb-a2'].prompt[l], l === 'vi' ? /^Giả sử/ : /^Suppose/);
  });
  /* the dry-road number fits the Highway Code braking table: 30 mph 14 m, 60 mph 55 m */
  [[30, 14], [60, 55]].forEach(([mph, m]) => near(f(1 / 160, mph * 1.609), m, 3.5));
  /* p2: at x = 2 the straight line of the picture gives 6, the function 4 */
  assert.equal(9 / 3 * 2, 6); assert.equal(f(1, 2), 4); assert.match(Q['m9pb-p2'].options[1].feedback.vi, /y = 6, mà 2² = 4/);
  /* the tip: 5 = a · 4 */
  const tip = S.why.blocks.find((b) => b.kind === 'tip').text; assert.ok(tip.vi.includes('1,25') && f(1.25, -2) === 5);
});

test('hook: one 40 cm pizza is more than three 20 cm pizzas at the same price; circles to scale', () => {
  const r = Array.from(S.hook.figure.svg.matchAll(/<circle class="pizza"[^>]*>/g), (m) => H.num(m[0], 'r'));
  assert.deepEqual(r, [60, 30, 30, 30]); const area = r.map((x) => f(Math.PI, x)); near(area[0] / area[1], 4); assert.ok(area[0] > area[1] + area[2] + area[3]);
  assert.equal(3 * 60000, 180000); assert.equal(S.hook.answer, 0); assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi') + S.hook.figure.alt.vi, /bốn|gấp|cm²/);
});

/* ===== Pictures ===== */
const curveOf = (svg, cls) => svg.match(new RegExp('class="' + cls + '" d="([^"]+)"'))[1].split(/[ML]/).filter((x) => x.trim()).map((x) => x.trim().split(',').map(Number));
const dotsOf = (svg, cls) => Array.from(svg.matchAll(new RegExp('class="' + cls + '" cx="([\\d.]+)" cy="([\\d.]+)"', 'g')), (m) => [+m[1], +m[2]]);
/** The curve is y = ax² for the origin (g[0], g[1]) and units (g[2], g[3]), smooth (short steps) and symmetric in the y-axis. */
function onGraph(svg, cls, a, g) {
  const p = curveOf(svg, cls); assert.ok(p.length > 30, cls + ' has many points');
  p.forEach(([px, py], i) => { near(g[1] - g[3] * f(a, (px - g[0]) / g[2]), py, 0.12, cls); const m = p[p.length - 1 - i]; near(px + m[0], 2 * g[0], 0.03, 'mirror x'); near(py, m[1], 0.03, 'mirror y'); if (i) assert.ok(Math.hypot(px - p[i - 1][0], py - p[i - 1][1]) < 14, 'smooth'); });
  return p;
}
/** Every number on an axis stands at its own tick. */
function ticksRight(svg, g, xs, ys) {
  const axis = svg.match(/class="axis" d="([^"]+)"/)[1];
  const t = Array.from(svg.matchAll(/<text x="([\d.]+)" text-anchor="(\w+)" fill="#475569"[^>]* y="([\d.]+)"[^>]*>(−?\d+)<\/text>/g), (m) => ({ x: +m[1], end: m[2] === 'end', y: +m[3], n: Number(m[4].replace('−', '-')) }));
  assert.deepEqual(t.filter((z) => !z.end).map((z) => z.n), xs); assert.deepEqual(t.filter((z) => z.end).map((z) => z.n), ys);
  t.forEach((z) => { const px = g[0] + g[2] * z.n, py = g[1] - g[3] * z.n; if (z.end) { near(z.y - 7, py, 0.1); assert.ok(axis.includes('M' + (g[0] - 5) + ',' + py + ' H')); } else { near(z.x, px, 0.1); assert.ok(axis.includes('M' + px + ',' + (g[1] - 5) + ' V')); } });
}
const at = (g, pts) => pts.map(([x, y]) => [g[0] + g[2] * x, g[1] - g[3] * y]);

test('reasoning pictures: table, points and curves are right and to scale', () => {
  const [a, b] = S.why.blocks.filter((x) => x.type === 'chain').map((c) => c.items.map((i) => i.svg)), P = [200, 196, 60, 60], XS = [-2, -1, 0, 1, 2];
  assert.deepEqual(nums(H.svgWords(a[0], 'en').split(' · y = ')[0]).slice(0, 10), XS.flatMap((x) => [x, f(0.5, x)]));
  assert.match(H.svgWords(a[1], 'vi'), /\(−2\)² = 2² = 4 · y = 0,5 · 4 = 2/);
  [a[2], a[3]].forEach((s) => { assert.deepEqual(dotsOf(s, 'five'), at(P, XS.map((x) => [x, f(0.5, x)]))); ticksRight(s, P, [-2, -1, 1, 2], []); });
  onGraph(a[3], 'graph', 0.5, P); assert.deepEqual(dotsOf(a[3], 'more'), at(P, [-1.5, -0.5, 0.5, 1.5].map((x) => [x, f(0.5, x)])));
  const U = [200, 190, 45, 45]; onGraph(b[0], 'graph', 0.5, U).forEach((p) => assert.ok(p[1] <= 190));
  onGraph(b[1], 'old', 0.5, [200, 114, 40, 34]); onGraph(b[1], 'graph', -0.5, [200, 114, 40, 34]).forEach((p) => assert.ok(p[1] >= 114));
  onGraph(b[2], 'narrow', 2, U); onGraph(b[2], 'wide', 0.5, U); ticksRight(b[2], U, [-2, -1, 1, 2], []); assert.ok(b[2].includes('M56,100 H310')); assert.equal(190 - 45 * 2, 100);
  dotsOf(b[2], 'meet').forEach((d, i) => { const x = (d[0] - 200) / 45; assert.equal(d[1], 100); near(f(i < 2 ? 2 : 0.5, x), 2); });
  assert.equal((b[3].match(/class="tile"/g) || []).length, 1 + 4);
  onGraph(S.summary.figure.svg, 'narrow', 2, [102, 176, 32, 32]); onGraph(S.summary.figure.svg, 'wide', 0.5, [102, 176, 32, 32]);
});

test('question pictures: true scale, and only what the prompt gives', () => {
  const v = Q['m9pb-p2'].figure.svg; ticksRight(v, [200, 196, 44, 18], [-3, 3], [9]); assert.deepEqual(dotsOf(v, 'three'), at([200, 196, 44, 18], [[-3, 9], [0, 0], [3, 9]])); assert.deepEqual(curveOf(v, 'minh'), dotsOf(v, 'three')); assert.doesNotMatch(v, /class="graph"/);
  const s = Q['m9pb-p3'].figure.svg; onGraph(s, 'graph', 0.2, [200, 176, 28, 26]); ticksRight(s, [200, 176, 28, 26], [-5, 5], []); assert.deepEqual(dotsOf(s, 'meet'), at([200, 176, 28, 26], [[-5, 5], [5, 5]])); assert.ok(s.includes('M24,46')); assert.doesNotMatch(H.svgWords(s, 'vi'), /0,8/);
  const C = [200, 196, 48, 34], m = Q['m9pb-p5'].figure.svg; onGraph(m, 'graph', 1, C); ticksRight(m, C, [-2, -1, 1, 2], [4]);
  curveOf(m, 'line').forEach(([px, py]) => near((196 - py) / 34, (px - 200) / 48 + 2, 1e-6)); assert.deepEqual(dotsOf(m, 'meet'), at(C, [[-1, 1], [2, 4]]));
  dotsOf(S.apply.figure.svg, 'ball').forEach((d, t) => near((d[1] - 26) / 5, f(4.9, t), 0.01)); assert.equal(dotsOf(S.apply.figure.svg, 'ball').length, 4);
  const w = S.review.cards.find((c) => c.id === 'r-pb-5').figure.svg; onGraph(w, 'graph', 0.5, [200, 196, 60, 60]); assert.deepEqual(curveOf(w, 'broken'), dotsOf(w, 'five'));
});

/* ===== Widget ===== */
const PLACES = { sign: [2, 0, 3, 1], width: [1, 3, 0, 2], point: [3, 1, 2, 0] }, MODES = ['sign', 'width', 'point'], TASK = { sign: 'flip-sign', width: 'compare-width', point: 'check-symmetry' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { find(w, role, v).dispatch('click'); }
function guess(w, i, p) { press(w, 'case', i); if (find(w, 'case', i).getAttribute('data-mark') === 'lock') return; press(w, 'pick', p); }
function open(mode, edit) { const w = H.mount(edit); press(w, 'mode', mode); return w; }

test('widget: every case has one right place, worked out again', () => {
  const m = model(); assert.equal(m.NEED, 3);
  assert.deepEqual(Array.from(m.SIGN, (c) => c.answer), PLACES.sign); assert.deepEqual(Array.from(m.WIDTH, (c) => c.answer), PLACES.width); assert.deepEqual(Array.from(m.POINT, (c) => c.answer), PLACES.point);
  m.SIGN.forEach((c) => {
    assert.equal(Array.from(c.shapes).sort().join(), 'down,fall,rise,up'); assert.equal(c.shapes[c.answer], c.a > 0 ? 'up' : 'down');
    LANG.forEach((l) => { const g = c.say[l].match(/\((−?[\d,.]+)[;,] (−?[\d,.]+)\)/); if (g) near(f(c.a, nums(g[1])[0]), nums(g[2])[0], 1e-9, c.say[l]); });
  });
  assert.equal(m.SIGN[0].a, nums(m.SIGN[0].say.vi)[0]); near(m.SIGN[3].a, Math.sqrt(5) - 2); assert.ok(m.SIGN[3].say.vi.includes('(√5 − 2)x²')); assert.ok(m.SIGN[3].a > 0);
  m.WIDTH.forEach((c) => {
    const k = Math.abs(c.a), word = k > 1 ? 'Hẹp hơn' : k < 1 ? 'Rộng hơn' : 'Rộng bằng'; assert.equal(c.picks[c.answer].vi, word); assert.equal(new Set(Array.from(c.picks, (p) => p.vi)).size, 4);
    LANG.forEach((l) => { const t = c.eq[l].replace(/^y = |x²$/g, ''); assert.equal(t === '−' ? -1 : nums(t)[0], c.a); });
  });
  m.POINT.forEach((c) => c.picks.forEach((p, i) => { const a = c.p[1] / f(1, c.p[0]); assert.equal(Math.abs(f(a, p[0]) - p[1]) < 1e-9, i === c.answer, String(p)); }));
  /* always the same shape, or always the same word, is not enough */
  ['up', 'down', 'rise', 'fall'].forEach((s) => assert.ok(m.SIGN.filter((c) => c.shapes[c.answer] === s).length < m.NEED));
  ['Hẹp hơn', 'Rộng hơn', 'Rộng bằng'].forEach((s) => assert.ok(m.WIDTH.filter((c) => c.picks[c.answer].vi === s).length < m.NEED));
});

test('widget: nothing done at the start; no result before the guess', () => {
  MODES.forEach((mode) => [0, 1, 2, 3].forEach((i) => {
    const w = open(mode); press(w, 'case', i); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /đoán đi rồi/);
    assert.doesNotMatch(w.svg(), /class="(graph|mirror|level|tried)"|✓|✗/); press(w, 'pick', PLACES[mode][i]); assert.match(w.svg(), /class="graph"|✓/); assert.doesNotMatch(w.svg(), /class="tried"|✗/);
  }));
});

test('widget: doing the task texts completes each task; a second guess does not count', () => {
  const w = H.mount();
  MODES.forEach((mode, k) => {
    const t = S.explore.tasks[k]; assert.equal(t.id, TASK[mode]); assert.match(t.text.vi, /ngay lần đầu ở 3 câu khác nhau/); assert.match(t.text.en, /first time in 3 different/);
    LANG.forEach((l) => assert.ok(t.text[l].includes(find(w, 'mode', mode).text(l)), 'the task names its part'));
    press(w, 'mode', mode); const a = PLACES[mode];
    guess(w, 0, a[0]); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đoán rồi/); guess(w, 0, a[0]); guess(w, 1, a[1]); assert.ok(!w.calls.includes(TASK[mode]));
    guess(w, 2, a[2]); assert.ok(w.calls.includes(TASK[mode]));
  });
});

test('widget: a wrong case waits for a NEW right one; all wrong finishes nothing and is never stuck', () => {
  MODES.forEach((mode) => {
    const a = PLACES[mode]; let w = open(mode);
    guess(w, 0, (a[0] + 1) % 4); assert.match(w.says('vi'), /Chưa đúng\..*quay lại câu này/); press(w, 'pick', a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASK[mode]]);
    w = open(mode); guess(w, 3, a[3]); [0, 1, 2].forEach((i) => guess(w, i, (a[i] + 1) % 4)); assert.match(w.says('vi'), /còn lại đã mở lại/); assert.deepEqual(w.calls, []);
    assert.equal(find(w, 'case', 3).getAttribute('data-mark'), 'ok', 'a right case stays right'); [2, 0].forEach((i) => guess(w, i, a[i])); assert.deepEqual(w.calls, [TASK[mode]]);
    w = open(mode); for (let k = 0; k < 24; k++) guess(w, k % 4, (a[k % 4] + 1 + k % 3) % 4); assert.deepEqual(w.calls, []);
  });
});

test('widget: blind pressing does not finish a task', () => {
  MODES.forEach((mode) => {
    [[0, 1, 2, 3], [3, 2, 1, 0]].forEach((cases) => {
      [[0], [1], [2], [3], [0, 1, 2, 3], [3, 2, 1, 0], [0, 2], [1, 3], [2, 0], [0, 3], [3, 0], [1, 2]].forEach((beat) => { const w = open(mode); cases.forEach((c, i) => guess(w, c, beat[i % beat.length])); assert.deepEqual(w.calls, [], mode + ' ' + beat); });
      [[0, 1, 2, 3], [3, 2, 1, 0]].forEach((picks) => { const w = open(mode); cases.forEach((c) => picks.forEach((p) => guess(w, c, p))); assert.deepEqual(w.calls, [], 'every button once'); });
    });
    for (let p = 0; p < 4; p++) { const w = open(mode); for (let k = 0; k < 24; k++) guess(w, k % 4, p); assert.deepEqual(w.calls, [], mode + ' always ' + p); }
  });
  const x = open('sign', (s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => [0, 1, 2, 3].forEach((p) => guess(x, i, p))); assert.ok(x.calls.length, 'negative: a file that never locks is caught');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  MODES.forEach((m) => assert.ok(most(PLACES[m], 4) < model().NEED, m)); assert.equal(new Set(MODES.map((m) => PLACES[m].join())).size, 3); assert.ok(most([1, 2, 3, 0], 4) >= 3, 'negative');
});

test('widget: graphs, points and marks are to scale', () => {
  const m = model(), G = [200, 144, 26, 26];
  m.SIGN.forEach((c, i) => {
    const w = open('sign'); press(w, 'case', i); const s = w.svg();
    c.shapes.forEach((kind, k) => {
      const ox = 114 + 194 * (k % 2), oy = 82 + 152 * Math.floor(k / 2), p = curveOf(s, 'shape-' + kind); assert.ok(p.length > 30);
      p.forEach(([px, py]) => { const x = (px - ox) / 13, y = (oy - py) / 13; near(Math.abs(y), f(Math.abs(c.a), x), 0.01); if (Math.abs(x) > 0.3) assert.equal(y > 0, kind === 'up' || (kind === 'rise' && x > 0) || (kind === 'fall' && x < 0), kind); });
    });
  });
  m.WIDTH.forEach((c, i) => { const w = open('width'); press(w, 'case', i); onGraph(w.svg(), 'base', 1, G); press(w, 'pick', 0); onGraph(w.svg(), 'graph', c.a, G); });
  m.POINT.forEach((c, i) => [0, 1, 2, 3].forEach((p) => {
    const w = open('point'); press(w, 'case', i); assert.deepEqual(dotsOf(w.svg(), 'given'), at(G, [c.p])); press(w, 'pick', p); const s = w.svg();
    onGraph(s, 'graph', c.p[1] / f(1, c.p[0]), G); assert.deepEqual(dotsOf(s, 'mirror'), at(G, [[-c.p[0], c.p[1]]])); assert.equal(/class="tried"/.test(s), p !== c.answer);
    const t = s.match(/class="tried" d="M([\d.]+),([\d.]+)/); if (t) assert.deepEqual([+t[1] + 7, +t[2] + 7], at(G, [c.picks[p]])[0]);
  }));
});

test('widget: buttons are made once, big enough, and never use the app colours', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 'point'); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const css = require('fs').readFileSync(require('path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-parabola-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /[;{]color|background/); assert.match(css, /min-height:46px/);
});

function states() {
  const out = [];
  MODES.forEach((mode) => [0, 1, 2, 3].forEach((i) => [null, 0, 1, 2, 3].forEach((p) => {
    const w = open(mode); press(w, 'case', i); if (p !== null) press(w, 'pick', p);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const bad = [], figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((x) => { try { H.checkRule91Svg(x[1], x[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});

/* ===== Words ===== */
test('wording: version, validator, places, balance, nothing seen before its question', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL; assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  H.checkQuestions(lesson, { 'm9pb-chk-1': 1, 'm9pb-chk-2': 1, 'm9pb-p1': 1, 'm9pb-p2': 1, 'm9pb-p3': 0, 'm9pb-p4': 2, 'm9pb-p5': 0, 'm9pb-p6': 2, 'm9pb-a1': 1, 'm9pb-a2': 1 });
  H.checkBalance(lesson);
  /* p6 has only two small numbers (6 faces, 9 times); the same digits in the calculations of p2 and p4 mean nothing */
  H.checkSeenBefore(lesson, states(), 'm9pb-a1', (scene, id) => id === 'm9pb-p6' && (scene === 'm9pb-p2' || scene === 'm9pb-p4'));
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states());
  ['(m − 2)', '(−2; 10)', '−1,5x²', '(3; −18)', '(−3; 9)', '0,2x²', '0,8x²', 'x + 2', '6x²', '4,74', 'v²/80', 'chữ V', 't ≥ 0'].forEach((e) => assert.ok(!early.includes(e), e));
  assert.doesNotMatch(words(lesson.steps), /SGK|KNTT|Kết nối/);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  LANG.forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])));
});

test('feedback: a wrong option never states the right one, a right one never starts with "Đúng"', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => LANG.forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ': ' + o.feedback[l]);
  })));
});

test('both languages everywhere, decimals written the right way, no shouting praise', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\d\.\d|!/, at); assert.doesNotMatch(o.en, /\d,\d(?!\d\d)|!/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
