'use strict';
/* m9-regular-polygons: answers worked out again from the prompts, every polygon and rotation measured from its SVG, the widget with real presses, reading order. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-regular-polygons';
const H = require('./lesson-rules')(ID);

const env = load({ lessons: [ID] }), KL = env.KL;
const M = KL.widgets[ID + '/rotate-pentagon'].model;
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const flat = (s) => s.replace(/\u00a0/g, ' ');
const TASKS = ['hit-144', 'flip-dir'];

/* ===== Kept from the first version ===== */
test('pure model: keepsShape, interiorAngle, stepAngle', () => {
  [0, 72, 144, 216, 288, 360, -72].forEach((a) => assert.equal(M.keepsShape(5, a), true, 'pentagon ' + a));
  [30, 60, 90, 120, 180].forEach((a) => assert.equal(M.keepsShape(5, a), false, 'pentagon ' + a));
  [[6, 60, true], [6, 120, true], [6, 90, false], [8, 45, true], [8, 135, true], [8, 60, false]].forEach(([n, a, r]) => assert.equal(M.keepsShape(n, a), r, n + ' ' + a));
  [[3, 60], [4, 90], [5, 108], [6, 120], [8, 135]].forEach(([n, a]) => assert.equal(M.interiorAngle(n), a));
  assert.equal(M.stepAngle(9), 40);
});
test('lesson is valid; hook and why pictures all differ; cards keep their words', () => {
  assert.equal(lesson.version, 2);
  assert.equal(KL.validate.lesson(KL.lessons[ID]).length, 0, JSON.stringify(KL.validate.lesson(KL.lessons[ID])));
  const items = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
  assert.equal(new Set(items.map((i) => i.svg).concat(S.hook.figure.svg)).size, items.length + 1);
  assert.equal(Q['m9rp-p2'].kind, 'connect'); assert.ok(Q['m9rp-p2'].figure.svg);
  assert.deepEqual(S.review.cards.map((c) => c.back.vi), ['Là đa giác lồi có tất cả các cạnh bằng nhau VÀ tất cả các góc bằng nhau.', '(n − 2) · 180° / n (hoặc 180° − 360°/n).', 'Các phép quay thuận (hoặc ngược) chiều k · 360° / n với k = 1, 2, ..., n.',
    'Hình thoi không bằng góc; hình chữ nhật không bằng cạnh. Chỉ hình vuông mới đủ cả hai.', 'Vì mỗi góc trong lục giác đều là 120°, ba góc ghép lại vừa tròn 3 × 120° = 360°.']);
});

/* ===== Geometry, independent of the lesson code ===== */
const polygons = (svg, cls) => [...svg.matchAll(new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g'))].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)));
const poly = (svg, cls) => { const p = polygons(svg, cls); assert.ok(p.length, cls); return p[0]; };
const sides = (p) => p.map((a, i) => { const b = p[(i + 1) % p.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); });
const angles = (p) => p.map((a, i) => { const n = p.length, b = p[(i + 1) % n], c = p[(i + n - 1) % n];
  const u = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.atan2(c[1] - a[1], c[0] - a[0]), d = Math.abs(u) * 180 / Math.PI; return d > 180 ? 360 - d : d; });
const same = (v, eps) => Math.max(...v) - Math.min(...v) <= eps;
const mid = (p) => [0, 1].map((k) => p.reduce((s, a) => s + a[k], 0) / p.length);
function regular(p, n, msg) { assert.equal(p.length, n, msg); assert.ok(same(sides(p), 0.06), msg + ' sides ' + sides(p)); angles(p).forEach((a) => near(a, 180 - 360 / n, 0.15, msg)); }
/** Rotation about c by deg, clockwise on the screen (y points down). */
const spin = (a, c, deg) => { const t = deg * Math.PI / 180, x = a[0] - c[0], y = a[1] - c[1]; return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)]; };
/** For each corner: the number of the corner it lands on, or -1. */
const images = (p, c, deg) => p.map((a) => { const b = spin(a, c, deg); return p.findIndex((z) => Math.hypot(z[0] - b[0], z[1] - b[1]) < 0.1); });
const keeps = (p, c, deg) => !images(p, c, deg).includes(-1);
const ngon = (n) => Array.from({ length: n }, (_, i) => spin([0, -100], [0, 0], i * 360 / n));   // names go clockwise
const label = (svg, s) => { const m = [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].find((x) => x[2] === s); assert.ok(m, 'label ' + s); return [H.num(m[1], 'x'), H.num(m[1], 'y') - 8]; };
const nearest = (p, a) => p.map((z, i) => [Math.hypot(z[0] - a[0], z[1] - a[1]), i]).sort((x, y) => x[0] - y[0])[0][1];
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);

test('figures: every polygon called regular has equal sides and equal angles; the others lack one', () => {
  regular(poly(S.hook.figure.svg, 'nut'), 6, 'hook');
  [0, 2, 3].forEach((i) => regular(poly(chains[0][i].svg, 'main'), 5, 'chain ' + i));
  const rh = poly(chains[0][1].svg, 'rhombus'), rc = poly(chains[0][1].svg, 'rect');
  assert.ok(same(sides(rh), 0.1)); [120, 60, 120, 60].forEach((a, i) => near(angles(rh)[i], a, 0.1)); assert.ok(!same(sides(rc), 5)); angles(rc).forEach((a) => near(a, 90, 1e-6));
  assert.equal(polygons(chains[0][4].svg, 'tri').length, 3);
  const cells = polygons(chains[0][5].svg, 'cell'), P = [116, 126]; assert.equal(cells.length, 3);
  cells.forEach((c) => { regular(c, 6, 'cell'); near(Math.min(...c.map((a) => Math.hypot(a[0] - P[0], a[1] - P[1]))), 0, 0.05); });
  regular(poly(chains[1][1].svg, 'main'), 3, 'triangle');
  polygons(S.summary.figure.svg, 'main').forEach((p) => regular(p, 5, 'map'));
  regular(poly(Q['m9rp-p2'].figure.svg, 'hex'), 6, 'badge'); regular(poly(Q['m9rp-p2'].figure.svg, 'square'), 4, 'badge');
  regular(poly(Q['m9rp-p3'].figure.svg, 'main'), 8, 'octagon'); regular(poly(Q['m9rp-p6'].figure.svg, 'main'), 4, 'card');
  polygons(Q['m9rp-a1'].figure.svg, 'tile').forEach((p) => regular(p, 8, 'tile')); ['outer', 'inner'].forEach((c) => regular(poly(Q['m9rp-a3'].figure.svg, c), 20, c));
  regular(poly(S.apply.figure.svg, 'nut'), 6, 'nut'); regular(poly(S.apply.figure.svg, 'cell'), 6, 'cell'); regular(poly(S.apply.figure.svg, 'sign'), 8, 'sign');
  assert.throws(() => regular(rh, 4, 'negative rhombus')); assert.throws(() => regular(rc, 4, 'negative rectangle'));
});
test('figures: half angles, central angle, the 70° turn and the lettered triangle', () => {
  const half = chains[0][3].svg, l = poly(half, 'left'), r = poly(half, 'right'); near(angles(l)[1] + angles(r)[0], 108, 0.1); near(angles(r)[0], angles(r)[1], 0.1);
  const t = chains[1][0].svg, O = [108, 122], dots = [...t.matchAll(/class="dot" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]);
  const b = spin(dots[0], O, 70); near(b[0], dots[1][0], 0.05); near(b[1], dots[1][1], 0.05);
  const k = chains[1][1].svg, p = poly(k, 'main'); assert.deepEqual(['A', 'B', 'C'].map((s) => nearest(p, label(k, s))), [0, 1, 2]);
  assert.deepEqual([120, 240, 360].map((d) => 'ABC'[images(p, O, d)[0]]), ['B', 'C', 'A']); ['120°: A → B', '240°: A → C', '360°: A → A'].forEach((s) => assert.ok(k.includes(s)));
  assert.deepEqual(images(p, O, -120), images(p, O, 240), 'myth 2');
});

/* ===== Answers from the numbers of each prompt ===== */
test('answers', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(flat(Q[id].prompt[l])), nums = (id) => Q[id].options.map((o) => H.numbersIn(flat(o.text[l]))[0]);
    let g = n('m9rp-w1'); assert.deepEqual(g, [12]); assert.deepEqual(nums('m9rp-w1'), [180 - 360 / 12, 360 / 12, 180 * 11 / 12, 180]); near(angles(ngon(12))[0], 150, 1e-6);
    g = n('m9rp-w2'); assert.deepEqual([...new Set(g)], [90, 10]); assert.ok(!keeps(ngon(10), [0, 0], 90) && !keeps(ngon(10), [0, 0], -90) && keeps(ngon(10), [0, 0], 36));
    g = n('m9rp-p1'); assert.deepEqual(g, [100]); assert.deepEqual(nums('m9rp-p1'), [18, 10, 9, 12]); assert.deepEqual(nums('m9rp-p1').map((k) => keeps(ngon(k), [0, 0], 100)), [true, false, false, false]);
    const f = Q['m9rp-p2'].figure.svg, both = [poly(f, 'hex'), poly(f, 'square')], turns = (list) => Array.from({ length: 360 }, (_, i) => i + 1).filter((d) => list.every((p) => keeps(p, [200, 112], d)));
    assert.deepEqual(turns(both), [180, 360]); assert.deepEqual(nums('m9rp-p2'), [2, turns([both[1]]).length, turns([both[0]]).length, 10]);
    g = [...new Set(n('m9rp-p4'))]; assert.deepEqual(g, [156, 360]); assert.equal(360 / (180 - 156), 15); near(angles(ngon(15))[0], 156, 1e-6);
    assert.deepEqual(n('m9rp-a2'), [9, 2, 7]); assert.deepEqual(nums('m9rp-a2'), [160, 160, 200, 200]);
    assert.deepEqual(n('m9rp-a3'), [20, 10]); assert.match(flat(Q['m9rp-a3'].model[l]), /= 162°.*= 18°/); near(angles(ngon(20))[0], 162, 1e-6);
  });
  assert.equal(S.hook.answer, 1); const nut = poly(S.hook.figure.svg, 'nut'); assert.deepEqual(S.hook.options.map((o) => keeps(nut, [150, 172], parseInt(o.text.vi, 10))), [false, true, true]);
  /* p3: both rotations that take A to D take G to B */
  const f3 = Q['m9rp-p3'].figure.svg, o8 = poly(f3, 'main'); 'ABCDEFGH'.split('').forEach((c, i) => assert.equal(nearest(o8, label(f3, c)), i, c));
  const to = Array.from({ length: 8 }, (_, i) => images(o8, [200, 124], 45 * i)).filter((m) => m[0] === 3); assert.equal(to.length, 1); assert.equal('ABCDEFGH'[to[0][6]], 'B'); assert.deepEqual(images(o8, [200, 124], -225), to[0]);
  /* p5: equal angles, two lengths of side; 20 units for 1 cm */
  const c5 = poly(Q['m9rp-p5'].figure.svg, 'oct'), len = sides(c5).map((v) => v / 20); assert.equal(c5.length, 8); angles(c5).forEach((a) => near(a, 135, 1e-6)); near(Math.min(...len), 3, 1e-9); near(Math.max(...len), 3 * Math.SQRT2, 1e-9);
  near(sides(poly(Q['m9rp-p5'].figure.svg, 'square'))[0] / 20, 9, 1e-3);
  /* p6: about A only A and the image of B are corners; about O all of them */
  const f6 = Q['m9rp-p6'].figure.svg, sq = poly(f6, 'main'); 'ABCD'.split('').forEach((c, i) => assert.equal(nearest(sq, label(f6, c)), i)); assert.deepEqual(images(sq, sq[0], 90), [0, 3, -1, -1]); assert.ok(keeps(sq, mid(sq), 90));
  /* a1: 2 octagons and one more round a point */
  assert.deepEqual([4, 3, 6, 8].map((k) => 2 * angles(ngon(8))[0] + angles(ngon(k))[0]).map((v) => Math.abs(v - 360) < 1e-6), [true, false, false, false]);
  /* a2: dishes numbered clockwise in the picture; each option turned for real */
  const f2 = Q['m9rp-a2'].figure.svg, d = [...f2.matchAll(/class="dish" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]), C = [200, 138]; assert.equal(d.length, 9);
  d.forEach((a, i) => assert.equal(nearest(d, label(f2, String(i + 1))), i)); assert.deepEqual(images(d, C, 40), [1, 2, 3, 4, 5, 6, 7, 8, 0]);
  const child = f2.match(/class="child" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number); assert.equal(nearest(d, child), 1);
  assert.deepEqual([160, -160, 200, -200].map((t) => images(d, C, t)[6] + 1), [2, 3, 3, 2]);
});

/* ===== Widget ===== */
const answers = (g) => Array.from(M.GAMES[g].cases, (c) => c.answer);
const find = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };

test('widget: every landing place and every angle turned again; one right choice each', () => {
  const land = (n, from, dir, deg) => { const i = images(ngon(n), [0, 0], dir * deg)['ABCDEFGH'.indexOf(from)]; return i < 0 ? null : 'ABCDEFGH'[i]; };
  M.LANDS.forEach((c) => { assert.deepEqual(Array.from(c.options, (o) => o === land(c.n, 'A', c.dir, c.deg)), [0, 1, 2].map((i) => i === c.answer), c.id); assert.equal(M.image(c.n, 'A', c.dir, c.deg), land(c.n, 'A', c.dir, c.deg)); assert.equal(new Set(c.options).size, 3); });
  M.ANGLES.forEach((c) => { assert.deepEqual(Array.from(c.options, (o) => land(c.n, c.from, c.dir, o) === c.to), [0, 1, 2].map((i) => i === c.answer), c.id); assert.equal(new Set(c.options).size, 3); });
  [0, 1].forEach((g) => M.GAMES[g].cases.forEach((c) => { const a = M.ask(c); assert.match(a.vi, c.dir > 0 ? /thuận chiều kim đồng hồ/ : /ngược chiều kim đồng hồ/); assert.match(a.en, c.dir > 0 ? / clockwise/ : /counterclockwise/); assert.match(a.vi, /quanh O/); }));
});
test('widget: the picture turns only after the guess, by the right angle and direction', () => {
  const w = H.mount(), C = [124, 128]; assert.deepEqual(w.calls, []);
  [0, 1].forEach((g) => M.GAMES[g].cases.forEach((c, i) => {
    press(w, 'mode', g); press(w, 'case', i); const shut = w.svg();
    assert.ok(!w.says('vi').includes(c.why.vi)); assert.doesNotMatch(shut, /class="(new|path|stop)"|khít/); assert.match(shut, g ? />\?</ : /→ \?</);
    regular(poly(shut, 'old'), c.n, c.id); const way = shut.match(/class="way" data-from="(-?\d+)" data-to="(-?\d+)"/); assert.equal(Math.sign(way[2] - way[1]), c.dir);
    press(w, 'pick', c.answer); const open = w.svg(), deg = g ? c.options[c.answer] : c.deg, old = poly(open, 'old'), fresh = poly(open, 'new');
    old.forEach((a, k) => { const b = spin(a, C, c.dir * deg); near(b[0], fresh[k][0], 0.05); near(b[1], fresh[k][1], 0.05); });
    const stop = open.match(/class="stop" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number), from = 'ABCDEFGH'.indexOf(c.from || 'A'); near(Math.hypot(stop[0] - fresh[from][0], stop[1] - fresh[from][1]), 0, 0.05);
    assert.equal(/>khít</.test(open), keeps(old, C, c.dir * deg)); assert.ok(w.says('vi').includes(c.why.vi));
  }));
});
test('widget: the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 hình/); assert.ok(t.text.vi.includes(M.GAMES[i].name.vi) && t.text.en.includes(M.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});
test('widget: a wrong first guess locks the picture; all wrong finishes nothing and is never stuck; right ones stay', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0].forEach((c) => guess(w, c, a[c])); [1, 2, 3, 4].forEach((c) => guess(w, c, (a[c] + 1) % 3));
    [5, 0].forEach((c) => assert.equal(find(w, 'case', c).getAttribute('data-mark'), 'ok')); assert.deepEqual(w.calls, []);
    [3, 4].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});
test('widget: blind pressing does not finish a task; buttons are made once', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  const w = H.mount(), before = w.buttons(); [0, 1].forEach((g) => { press(w, 'mode', g); orders[0].forEach((c) => { press(w, 'case', c); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); });
  assert.deepEqual(w.calls, [], 'every button once'); const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock', 'negative');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < M.NEED)); assert.notDeepEqual(answers(0), answers(1)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

function states() {
  const out = [], w = H.mount(), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: right places, balance, limits, nothing seen before its question', () => {
  const zero = {}; ['w1', 'w2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].forEach((k) => { zero['m9rp-' + k] = 0; });
  H.checkQuestions(lesson, zero); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'm9rp-p4');
  ['vi', 'en'].forEach((l) => {
    S.why.blocks.forEach((b) => { if (b.type === 'callout') { assert.ok(H.wordCount(b.text[l]) <= 45); if (l === 'vi') assert.ok(b.text.vi.length <= 140, b.text.vi); } });
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    assert.doesNotMatch([S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], H.svgWords(S.hook.figure.svg, l), lesson.summary[l]].join(' '), /60/);
  });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  /* a rotation is always told with its center, and its direction when that matters; numbered things say which way they are numbered */
  ['w2', 'p1', 'p6', 'a2'].forEach((k) => { assert.match(Q['m9rp-' + k].prompt.vi, /thuận chiều/); assert.match(Q['m9rp-' + k].prompt.en, /clockwise/); });
  assert.match(Q['m9rp-a2'].prompt.vi, /đánh số thuận chiều kim đồng hồ/); assert.match(Q['m9rp-p3'].prompt.vi, /xếp theo chiều kim đồng hồ/); assert.match(S.explore.intro.vi, /theo chiều kim đồng hồ/);
});
test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + o.feedback[l]);
  })));
});
test('both languages, clean decimals, no lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object' || /videos/.test(at)) return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.vi, /\d\.\d|SGK|m9-/, at); assert.doesNotMatch(o.en, /\d,\d|m9-|[ăđơưạảấầẩậắằẵặẹẻẽếềểễệịọỏốồổỗộớờởỡợụủứừửữự]/i, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
