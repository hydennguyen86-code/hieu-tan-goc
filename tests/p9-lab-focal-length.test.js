'use strict';
/* p9-lab-focal-length: the lens equation behind every picture, the answers worked out again, the widget with real button presses. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'p9-lab-focal-length';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
function model() { return load({ lessons: [ID] }).KL.widgets['p9-lab-focal-length/optical-bench'].model; }
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function image(d, f) { return 1 / (1 / f - 1 / d); }   // 1/f = 1/d + 1/d'
function focus(d, d2) { return 1 / (1 / d + 1 / d2); }

/* ===== Checks kept from the first version ===== */
test('model.focal computes symmetry, sharpness, and thin-lens f', () => {
  const m = model(), sym = m.focal(200, 200);
  assert.equal(sym.symF, 100); assert.equal(sym.f, 100); assert.equal(sym.isSharp, true); assert.equal(sym.isSymmetrical, true); assert.equal(sym.magnification, 1);
  const blurry = m.focal(200, 240);
  assert.equal(blurry.isSharp, false); assert.equal(blurry.isSymmetrical, false);
  const asym = m.focal(150, 300);
  assert.equal(asym.isSharp, true); assert.equal(asym.isSymmetrical, false); assert.equal(asym.f, 100);
});
test('model.meanFocal averages 3 trials accurately', () => {
  const avg = model().meanFocal([{ d: 198, d2: 202 }, { d: 200, d2: 200 }, { d: 202, d2: 198 }]);
  assert.equal(avg.count, 3); assert.equal(avg.meanD, 200); assert.equal(avg.meanD2, 200); assert.equal(avg.meanF, 100);
});
test('structure: valid, version 2, safety warning, connect figure, link, enough questions', () => {
  const { KL } = load({ lessons: [ID] });
  assert.equal(KL.validate.lesson(KL.lessons[ID]).length, 0);
  assert.equal(lesson.version, 2);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.match(S.practice.questions.find((q) => q.kind === 'connect').figure.svg, /<svg/);
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p9-lenses']);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  const warn = S.why.blocks.filter((b) => b.kind === 'warning'); assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /Không bao giờ.* nhìn Mặt Trời.*Không gom nắng lên da, giấy.*nến phải có người lớn/);
  assert.match(warn[0].text.en, /Never.* look at the Sun.*Never focus sunlight on skin, paper.*candle only with an adult/);
  assert.match(S.apply.mission.vi, /không đem kính ra nắng/); assert.match(S.apply.mission.en, /never take the lens into the sunlight/);
});

/* ===== Answers ===== */
test('answers: each right option is worked out again from the numbers of its prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), opts = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    /* hook: a real image of a real object is always farther than the focus */
    for (let f = 5; f < 30; f += 5) for (let d = f + 1; d < 500; d += 7) assert.ok(image(d, f) > f);
    let g = n('p9lf-c2'); assert.deepEqual(g, [12, 96, 84]); assert.equal(g[1] - g[2], g[0]);
    g = n('p9lf-p1'); assert.deepEqual(g, [100, 150, 20, 30, 100, 150, 4, 62.5]);
    assert.equal((g[0] + g[1]) / 4, 62.5); near(g[1] / g[0], g[3] / g[2], 1e-9); near(focus(g[0], g[1]), 60, 1e-9); assert.match(Q['p9lf-p1'].explain[l], /60\smm/);
    g = n('p9lf-p3'); assert.deepEqual(g, [130, 340, 550]); assert.equal(g[1] - g[0], g[2] - g[1]);
    assert.deepEqual(opts('p9lf-p3'), [(g[2] - g[0]) / 4, g[1] - g[0], g[2] / 4, g[2] - g[0]]); near(focus(210, 210), 105, 1e-9);
    g = n('p9lf-p4'); assert.deepEqual(g, [152, 149, 149, 150, 148, 152]);
    const d = g.slice(0, 3), e = g.slice(3), sum = (a) => a.reduce((x, y) => x + y, 0);
    assert.equal(sum(d), 450); assert.equal(sum(e), 450);
    assert.deepEqual(opts('p9lf-p4'), [(sum(d) / 3 + sum(e) / 3) / 4, sum(d) / 3, sum(g) / 4, (d[0] + e[0]) / 4]);
    d.forEach((v, i) => { near(focus(v, e[i]), (v + e[i]) / 4, 0.05); near(focus(v, e[i]), 75, 0.8); });
    g = n('p9lf-p6'); assert.deepEqual(g, [48, 240, 80]);
    assert.deepEqual(opts('p9lf-p6').map(Math.round), [g[0] * g[2] / g[1], g[0] * g[1] / g[2], g[0], g[0] * g[2] / (g[1] + g[2])].map(Math.round)); near(focus(240, 80), 60, 1e-9);
    g = n('p9lf-a1'); assert.deepEqual(g, [70, 10]);
    const fits = opts('p9lf-a1').filter((f) => 4 * f <= g[0] - g[1]); assert.equal(Math.max(...fits), opts('p9lf-a1')[0]); assert.ok(4 * 17 <= 70 && 4 * 17 > 60);
  });
});
test('p2 and p5: only the right move leads back to 2f', () => {
  /* p2: from d = d' = 2f of the old lens to 2F of a longer one: both grow; moving the screen alone gives a larger image */
  [[60, 80], [100, 120]].forEach(([f, F]) => { assert.ok(2 * F > 2 * f); assert.ok(image(2 * f, F) > 2 * F); });
  /* p5: an image higher than the object means d < 2f < d' */
  for (let d = 51; d < 400; d++) assert.equal(image(d, 50) / d > 1 + 1e-9, d < 100);
  assert.ok(75 < 100 && image(75, 50) > 100);
});

/* ===== Pictures, measured from their points ===== */
const all = (svg, re) => Array.from(svg.matchAll(re));
const line = (m) => ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(m[0], k));
const lines = (svg, cls) => all(svg, new RegExp('<line class="' + cls + '"[^>]*>', 'g')).map(line);
const tips = (svg, cls) => all(svg, new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g')).map((m) => m[1].split(' ')[0].split(',').map(Number));
const lensX = (svg) => all(svg, /<path class="lens" d="M([\d.]+),([\d.]+) A[\d.]+,[\d.]+ 0 0 1 [\d.]+,([\d.]+)/g).map((m) => [Number(m[1]), (Number(m[2]) + Number(m[3])) / 2]);
function letters(svg, cls) { return all(svg, new RegExp('<polygon class="' + cls + '" points="([^"]+)"', 'g')).map((m) => { const p = m[1].split(' ').map((s) => s.split(',').map(Number)), y = p.map((q) => q[1]), x = p.map((q) => q[0]); return { foot: p[0][1], h: Math.max(...y) - Math.min(...y), up: p[8][1] < p[0][1], mid: (Math.min(...x) + Math.max(...x)) / 2 }; }); }
/** One object arrow, lens and image arrow: returns d, d' and both heights in units. */
function measure(svg) { const o = tips(svg, 'object')[0], i = tips(svg, 'image')[0], [x, y] = lensX(svg)[0]; return { d: x - o[0], e: i[0] - x, h: y - o[1], hi: i[1] - y }; }
const chains = S.why.blocks.filter((b) => b.items).map((b) => b.items);

test('hook and bench: distances and letter sizes follow the lens equation', () => {
  [[S.hook.figure.svg, 18 * 4], [chains[0][0].svg, 58]].forEach(([svg, f]) => {
    const o = letters(svg, 'object')[0], i = letters(svg, 'image')[0], x = lensX(svg)[0][0], d = x - o.mid, e = i.mid - x;
    near(focus(d, e), f, 0.05); near(i.h / o.h, e / d, 0.002); assert.ok(o.up && !i.up); near(o.foot, i.foot, 0.01);
  });
  const [bar] = lines(S.hook.figure.svg, 'dim'); near((bar[2] - bar[0]) / 4, 30, 0.01);
  assert.doesNotMatch(S.hook.figure.svg, /class="(ray|out|beam)"/);
});
test('raised lens: the light meets twice as high as the lens moved, above the screen', () => {
  const svg = chains[0][1].svg, beams = all(svg, /class="beam" points="([^"]+)"/g).map((m) => m[1].split(' ').map((s) => s.split(',').map(Number))), scr = lines(svg, 'screen');
  assert.equal(beams[0][2][1], beams[0][0][1]); const up = beams[1][0][1] - lensX(svg)[1][1];
  assert.equal(up, 22); assert.equal(beams[1][0][1] - beams[1][2][1], 2 * up); assert.ok(beams[1][2][1] < scr[1][1]);
});
test('2f pictures: equal sides, OF\' half of BI, rays through O and F\'', () => {
  const two = chains[1][1].svg, m = measure(two), [bi, rest, chief] = lines(two, 'ray'), [half] = lines(two, 'half'), [whole] = lines(two, 'whole');
  assert.deepEqual([m.d, m.e, m.h, m.hi], [140, 140, 46, 46]); near(half[2] - half[0], 70, 0.01); near(whole[2] - whole[0], 140, 2.01);
  assert.equal(bi[1], bi[3]); near((chief[1] + chief[3]) / 2, lensX(two)[0][1], 0.01); near((chief[0] + chief[2]) / 2, lensX(two)[0][0], 0.01);
  near(rest[1] + (rest[3] - rest[1]) * 70 / 140, lensX(two)[0][1], 0.01);
  const eq = measure(chains[1][2].svg); assert.equal(eq.d, eq.e); assert.equal(eq.h, eq.hi);
  const quarters = lines(chains[1][3].svg, 'quarter').map((q) => q[2] - q[0]); assert.deepEqual(quarters, [80, 80, 80, 80]);
  [S.summary.figure.svg, chains[2][0].svg].forEach((s) => { const k = measure(s); assert.equal(k.d, k.e); assert.equal(k.h, k.hi); });
  const h = lines(chains[2][1].svg, 'height'); assert.equal(h[0][3] - h[0][1], h[1][3] - h[1][1]); near(letters(chains[2][1].svg, 'object')[0].h, letters(chains[2][1].svg, 'image')[0].h, 0.01);
});
test('mean picture: the green line is at the mean of the three dots; label picture differs by 0.2 cm', () => {
  const svg = chains[2][2].svg, x = all(svg, /class="trial" cx="([\d.]+)"/g).map((m) => Number(m[1]));
  assert.equal(x.length, 3); near((x[0] + x[1] + x[2]) / 3, lines(svg, 'mean')[0][0], 1e-9); assert.equal(lines(svg, 'bar').length, 3);
});
test('permutation picture: both places give a sharp image, f = (L² − l²) / (4L)', () => {
  const svg = chains[2][4].svg, o = tips(svg, 'object'), i = tips(svg, 'image'), c = lensX(svg), L = i[0][0] - o[0][0], l = c[1][0] - c[0][0];
  assert.equal(L, 300); assert.equal(l, 100);
  [0, 1].forEach((k) => { const d = c[k][0] - o[k][0], e = i[k][0] - c[k][0]; near(focus(d, e), (L * L - l * l) / (4 * L), 0.01); near((i[k][1] - c[k][1]) / (c[k][1] - o[k][1]), e / d, 0.01); });
  const [s] = lines(svg, 'shift'), [w] = lines(svg, 'whole'); assert.equal(s[2] - s[0], l); assert.equal(w[2] - w[0], L);
});
test('question pictures: true proportions, no answer drawn', () => {
  const f = lines(Q['p9lf-c2'].figure.svg, 'front')[0], b = lines(Q['p9lf-c2'].figure.svg, 'back')[0]; assert.equal((f[2] - f[0]) / 3, 96); assert.equal((b[2] - b[0]) / 3, 84);
  assert.deepEqual(lines(Q['p9lf-p3'].figure.svg, 'mark').map((m) => Math.round((m[0] - 20) / 0.6)), [130, 340, 550]);
  const p3 = measure(Q['p9lf-p3'].figure.svg); near(p3.d / 0.6, 210, 0.01); near(p3.e / 0.6, 210, 0.01); assert.equal(p3.h, p3.hi);
  const p5 = measure(Q['p9lf-p5'].figure.svg); near(focus(p5.d, p5.e), 50, 0.01); near(p5.hi / p5.h, p5.e / p5.d, 0.01); assert.ok(p5.hi > p5.h);
  const p6 = measure(Q['p9lf-p6'].figure.svg); near(p6.d / 0.95, 240, 0.01); near(p6.e / 0.95, 80, 0.01); near(p6.h / 0.95, 48, 0.01); near(p6.hi / 0.95, 16, 0.02);
  const a1 = lines(Q['p9lf-a1'].figure.svg, 'dim').map((m) => (m[2] - m[0]) / 5); assert.deepEqual(a1, [10, 70]);
  assert.doesNotMatch(Q['p9lf-a2'].figure.svg, /<text/);
});

/* ===== Widget ===== */
function find(w, role, v) { const e = w.role(role); return v === undefined ? e : e.all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function slide(w, step) { const s = find(w, 'bench-slide'); assert.ok(w.shown(s)); s.value = String(step); s.dispatch('input'); }
function guess(w, kind, i, pick) { press(w, 'mode', kind); press(w, kind + '-case', i); if (find(w, kind + '-case', i).getAttribute('aria-pressed') !== 'true') return; press(w, kind + '-pick', pick); press(w, kind + '-go'); }
const FOCI = [45, 65, 85, 55];
function lens(w, i, typed) { press(w, 'mode', 'bench'); press(w, 'bench-case', i); if (find(w, 'bench-case', i).getAttribute('aria-pressed') !== 'true') return; slide(w, (2 * FOCI[i] - 60) / 5); find(w, 'bench-input').value = String(typed); press(w, 'bench-go'); }
const uniq = (a) => Array.from(new Set(a));
const MEET_OK = [1, 2, 2, 0, 0, 1], TABLE_OK = [1, 3, 0, 2];

test('widget data: places, lenses and tables follow from the lens equation', () => {
  const m = model();
  assert.deepEqual(Array.from(m.MEET, (c) => c.answer), MEET_OK);
  m.MEET.forEach((c, i) => { const e = image(c.d, c.f), k = Math.abs(e - c.d) < 1e-6 ? 'O' : e < c.d ? 'B' : 'A'; near(c.image, e, 1e-9); assert.equal(Number.isInteger(c.image), true); assert.equal(c.order[MEET_OK[i]], k); });
  assert.deepEqual(Array.from(m.LENSES, (l) => l.f), FOCI);
  FOCI.forEach((f) => { assert.equal((2 * f - m.FROM) % m.STEP, 0); assert.ok((2 * f - m.FROM) / m.STEP < m.STEPS); assert.ok(m.spread(2 * f, f, 2 * f) < 1e-9); assert.ok(m.spread(2 * f - 5, f, 2 * f - 5) > 0.05 && m.spread(2 * f + 5, f, 2 * f + 5) > 0.05); });
  assert.deepEqual(Array.from(m.TABLES, (t) => t.answer), TABLE_OK);
  m.TABLES.forEach((t) => {
    const bad = Array.from(t.rows, (r, i) => (r[2] !== r[3] || Math.abs(r[0] - r[1]) > 5 ? i : -1)).filter((i) => i >= 0);
    assert.deepEqual(bad, t.answer === 3 ? [] : [t.answer]);
    Array.from(t.rows).forEach((r) => { if (r[2] === r[3] && Math.abs(r[0] - r[1]) > 5) return; near(focus(r[0], r[1]), t.f, 0.6); near(r[3] / r[2], r[1] / r[0], 0.04); });
  });
});
test('widget: nothing done and nothing shown at the start', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.svg(), /class="(out|image|patch|beyond)"/); press(w, 'meet-go'); assert.match(w.says('vi'), /chọn một ý trước/);
  press(w, 'mode', 'bench'); for (let k = 0; k < 25; k++) slide(w, k); assert.doesNotMatch(w.svg(), /class="ray"/); assert.deepEqual(w.calls, [], 'dragging alone does nothing');
  slide(w, 3); find(w, 'bench-input').value = '45'; press(w, 'bench-go'); assert.match(w.says('vi'), /còn nhoè/); assert.deepEqual(w.calls, []);
  slide(w, 6); find(w, 'bench-input').value = ''; press(w, 'bench-go'); assert.match(w.says('vi'), /gõ tiêu cự vào ô/);
  press(w, 'mode', 'table'); assert.doesNotMatch(w.svg(), /class="bad"/); assert.deepEqual(w.calls, []);
});
test('widget: the tasks can be done exactly as their texts say', () => {
  const t = S.explore.tasks, w = H.mount();
  assert.match(t[0].text.vi, /4 ca/); assert.match(t[1].text.vi, /2 thấu kính/); assert.match(t[2].text.vi, /3 bảng/);
  guess(w, 'meet', 0, 1); press(w, 'meet-pick', 1); press(w, 'meet-go'); guess(w, 'meet', 0, 1); guess(w, 'meet', 3, 0); guess(w, 'meet', 1, 2); assert.deepEqual(w.calls, [], 'the same case does not count twice');
  guess(w, 'meet', 4, 0); assert.deepEqual(uniq(w.calls), ['p9lf-t1']);
  lens(w, 2, 85); assert.match(w.says('vi'), /170 \+ 170 = 340 mm/); lens(w, 2, 85); assert.equal(uniq(w.calls).length, 1); lens(w, 3, 55); assert.deepEqual(uniq(w.calls), ['p9lf-t1', 'p9lf-t2']);
  guess(w, 'table', 0, 1); guess(w, 'table', 1, 3); assert.equal(uniq(w.calls).length, 2); guess(w, 'table', 3, 2);
  assert.deepEqual(uniq(w.calls).sort(), t.map((x) => x.id).sort());
});
test('widget: a miss waits for a NEW right case; hints name the slip', () => {
  const w = H.mount(); guess(w, 'meet', 0, 0); assert.match(w.says('vi'), /Chưa đúng.*cách thấu kính 100 mm, ở trước màn 50 mm.*ngắn lại/); assert.match(w.says('en'), /Not yet.*must be shorter/);
  press(w, 'meet-pick', 1); press(w, 'meet-go'); press(w, 'meet-case', 1); press(w, 'meet-case', 0); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, 'meet-case', 1).getAttribute('aria-pressed'), 'true');
  press(w, 'meet-pick', 2); press(w, 'meet-go'); assert.match(w.says('vi'), /sau màn 60 mm.*dài thêm.*đã mở lại/); guess(w, 'meet', 0, 1); guess(w, 'meet', 3, 0); assert.deepEqual(w.calls, []); guess(w, 'meet', 2, 2); assert.deepEqual(uniq(w.calls), ['p9lf-t1']);
  lens(w, 1, 130); assert.match(w.says('vi'), /130 là khoảng cách từ vật tới thấu kính/); lens(w, 0, 180); assert.match(w.says('vi'), /180 là cả đoạn từ vật tới màn/);
});
test('widget: all wrong completes nothing and never gets stuck', () => {
  const w = H.mount();
  for (let r = 0; r < 3; r++) { for (let i = 0; i < 6; i++) guess(w, 'meet', i, (MEET_OK[i] + 1) % 3); for (let i = 0; i < 4; i++) { lens(w, i, 9); guess(w, 'table', i, (TABLE_OK[i] + 1) % 4); } }
  assert.deepEqual(w.calls, []);
  assert.equal(w.buttons().filter((b) => b.getAttribute('data-mark') === 'lock').length, 0, 'all open again');
  [0, 1, 2, 3].forEach((i) => guess(w, 'meet', i, MEET_OK[i])); [0, 1].forEach((i) => lens(w, i, FOCI[i])); [0, 1, 2].forEach((i) => guess(w, 'table', i, TABLE_OK[i])); assert.equal(uniq(w.calls).length, 3);
  /* reopened while its own result is on show: a new pick starts it again */
  const x = H.mount(); for (let i = 0; i < 6; i++) guess(x, 'meet', i, (MEET_OK[i] + 1) % 3); press(x, 'meet-pick', 1); assert.doesNotMatch(x.svg(), /class="image"/); press(x, 'meet-go'); assert.match(x.says('vi'), /Đúng\./);
});
test('widget: no fixed answer or rhythm finishes a task', () => {
  for (let p = 0; p < 4; p++) { const w = H.mount(); for (let r = 0; r < 4; r++) { for (let i = 0; i < 6; i++) if (p < 3) guess(w, 'meet', i, p); for (let i = 0; i < 4; i++) guess(w, 'table', i, p); } assert.deepEqual(w.calls, [], 'always ' + p); }
  ['B', 'O', 'A'].forEach((k) => { const w = H.mount(); for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) guess(w, 'meet', i, model().MEET[i].order.indexOf(k)); assert.deepEqual(w.calls, [], 'always ' + k); });
  [45, 65, 85, 55, 60].forEach((v) => { const w = H.mount(); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) lens(w, i, v); assert.deepEqual(w.calls, [], 'always ' + v); });
  const w = H.mount();   // every button of each case, once, in order
  for (let i = 0; i < 6; i++) for (let p = 0; p < 3; p++) guess(w, 'meet', i, p); for (let i = 0; i < 4; i++) for (let p = 0; p < 4; p++) guess(w, 'table', i, p); assert.deepEqual(w.calls, []);
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'table', 0, 0); guess(x, 'table', 0, 1); guess(x, 'table', 1, 3); guess(x, 'table', 2, 0); assert.deepEqual(uniq(x.calls), ['p9lf-t3'], 'the lock is what stops a second try');
});
test('widget pictures: rays, image and blur are where the lens equation puts them', () => {
  model().MEET.forEach((c, i) => {
    const w = H.mount(); guess(w, 'meet', i, 0); const svg = w.svg(), k = measure(svg), out = lines(svg, 'out'), beyond = lines(svg, 'beyond'), scr = lines(svg, 'screen')[0][0], e = image(c.d, c.f);
    near(k.d, c.d, 0.01); near(k.e, e, 0.01); near(k.hi, 30 * e / c.d, 0.01); near(k.h, 30, 0.01); assert.equal(scr - lensX(svg)[0][0], c.d);
    out.forEach((r) => { assert.equal(r[2], scr, 'the screen stops the light'); near(r[1] + (r[3] - r[1]) * e / c.d, 84 + 30 * e / c.d, 0.05, 'both rays aim at the image tip'); });
    assert.equal(beyond.length, e > c.d + 0.01 ? 2 : 0); assert.equal(lines(svg, 'patch').length, Math.abs(e - c.d) < 0.01 ? 0 : 1);
  });
  FOCI.forEach((f, i) => [2 * f - 5, 2 * f, 2 * f + 5].forEach((d) => {
    const w = H.mount(); press(w, 'mode', 'bench'); press(w, 'bench-case', i); slide(w, (d - 60) / 5); const face = letters(w.svg(), 'image-face');
    assert.equal(face.length === 1, d === 2 * f); assert.ok(!face[0].up); near(face[0].h, letters(w.svg(), 'object-face')[0].h, 0.02);
    const r = Math.abs(1 - d / image(d, f)) * 48, reach = Math.max(...face.map((q) => Math.hypot(q.mid - 296, q.foot - 146))); if (d !== 2 * f) near(reach, r, r * 0.05);
  }));
  model().TABLES.forEach((t, i) => { const w = H.mount(); press(w, 'mode', 'table'); press(w, 'table-case', i); const o = tips(w.svg(), 'object'), im = tips(w.svg(), 'image'), c = lensX(w.svg()); t.rows.forEach((r, k) => { near((c[k][0] - o[k][0]) / 0.8, r[0], 0.02); near((im[k][0] - c[k][0]) / 0.8, r[1], 0.02); near((c[k][1] - o[k][1]) / 0.8, r[2], 0.02); near((im[k][1] - c[k][1]) / 0.8, r[3], 0.02); }); });
});
test('widget: controls are made once, Enter checks, touch size', () => {
  const w = H.mount(), get = () => w.buttons().concat(w.root.all((e) => e.tag === 'input')), before = get();
  guess(w, 'meet', 1, 1); lens(w, 0, 9); guess(w, 'table', 1, 1); const now = get(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  press(w, 'mode', 'bench'); press(w, 'bench-case', 1); slide(w, 14); const box = find(w, 'bench-input'); box.value = '65'; box.ls.keydown.forEach((f) => f({ key: 'Enter' })); assert.match(w.says('vi'), /Đúng\./);
  const src = require('fs').readFileSync(require('path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8'); assert.match(src, /min-height:46px/); assert.doesNotMatch(src.match(/addStyle\([\s\S]*?\);/)[0], /background|aria-pressed/);
});

function states() {
  const out = []; let w;
  const snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  for (let i = 0; i < 6; i++) { w = H.mount(); press(w, 'meet-case', i); snap(); guess(w, 'meet', i, 0); snap(); }
  for (let i = 0; i < 4; i++) { w = H.mount(); press(w, 'mode', 'bench'); press(w, 'bench-case', i); [0, 8, 24].forEach((k) => { slide(w, k); snap(); }); lens(w, i, 2 * FOCI[i]); snap(); }
  for (let i = 0; i < 4; i++) { w = H.mount(); press(w, 'mode', 'table'); press(w, 'table-case', i); snap(); guess(w, 'table', i, 0); snap(); }
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: limits, places of the right options, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p9lf-c1': 0, 'p9lf-c2': 0, 'p9lf-p1': 0, 'p9lf-p2': 0, 'p9lf-p3': 0, 'p9lf-p4': 0, 'p9lf-p5': 0, 'p9lf-p6': 0, 'p9lf-a1': 0, 'p9lf-a2': 0 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'p9lf-p1');
  assert.deepEqual([S.hook.options.length, S.hook.answer], [3, 0]); assert.ok(H.wordCount(S.hook.reveal.vi) <= 60);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*/g, '').length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('feedback of a wrong option never states the right option', () => {
  Object.values(Q).forEach((q) => (q.options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
    assert.doesNotMatch(o.feedback[l], /=/, q.id); assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
  })));
});
test('both languages everywhere, no lesson codes, right decimal marks', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (/videos|terms/.test(at)) return;
      assert.doesNotMatch(o.vi, /\b(SGK|HS|GV)\b|Bài \d|H\.\d|×|\d\.\d|(?<!\p{L})em(?!\p{L})|̄/u, at); assert.doesNotMatch(o.en, /[ăđơưạảấầậếềệọốộớợụứự]|Lesson \d|Fig\.|\d,\d|̄/i, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = model(), games = [['meet', Array.from(m.MEET, (c) => c.answer), 3, m.NEED.meet], ['table', Array.from(m.TABLES, (t) => t.answer), 4, m.NEED.table]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 2, 0, 1], 3) >= 3, 'negative: the old places can be beaten');
});
