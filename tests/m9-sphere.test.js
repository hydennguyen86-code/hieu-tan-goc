'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-sphere';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), P = Math.PI;
const PLACES = { 'm9sp-w1': 0, 'm9sp-w2': 0, 'm9sp-p1': 0, 'm9sp-p2': 0, 'm9sp-p3': 0, 'm9sp-p4': 0, 'm9sp-p5': 0, 'm9sp-p6': 0, 'm9sp-a1': 0, 'm9sp-a2': 0 };
const area = (R) => 4 * P * R * R, vol = (R) => 4 / 3 * P * R ** 3;
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= (e || 1e-9), (m || '') + ' ' + a + ' vs ' + b);
const text = (id, i) => Q[id].options[i].text.vi;
const given = (id) => H.numbersIn(Q[id].prompt.vi);
const spaced = (n) => String(Math.round(n)).replace(/(\d)(?=(\d{3})+$)/g, '$1 ');
const model = () => load({ lessons: [ID] }).KL.widgets['m9-sphere/inflate-ball'].model;
const tags = (svg, kind, cls) => Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*)/>', 'g')), (m) => m[1]).filter((t) => !cls || H.attr(t, 'class') === cls);
const val = (t, k) => H.num(t, k, 0);

test('lesson: version, schema and the old model functions', () => {
  const { KL } = load({ lessons: [ID] });
  assert.equal(lesson.version, 2);
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  const m = model();
  assert.equal(m.sphere(3).areaPi, 36); assert.equal(m.sphere(3).volPi, 36); assert.equal(m.sphere(12).areaPi, 576);
  assert.equal(m.scaleRatio(3).areaFactor, 9); assert.equal(m.scaleRatio(3).volFactor, 27);
  assert.equal(m.scaleRatio(2).areaFactor, 4); assert.equal(m.scaleRatio(2).volFactor, 8);
});

/* ===== Every number worked out again ===== */
test('hook, w1, w2: ratio 8 and 4; four discs; one third empty', () => {
  assert.equal(lesson.steps.hook.answer, 2);
  near(vol(2) / vol(1), 8); near(area(2) / area(1), 4);
  const disc = given('m9sp-w1')[0], R = Math.sqrt(disc / P);
  assert.equal(disc, 300); near(area(R), 1200, 1e-9);
  assert.deepEqual([0, 1, 2, 3].map((i) => text('m9sp-w1', i)), [area(R), 2 * disc, 2 * area(R), 3.14 * disc].map((v) => spaced(v) + ' cm²'));
  assert.ok(2 * R > 17 && 2 * R < 21, 'a small round melon, ' + 2 * R + ' cm across');
  near(1 - vol(5) / (P * 25 * 10), 1 / 3); assert.equal(text('m9sp-w2', 0), '1/3 hộp');
});

test('p1, p2: exact multiples of π; wrong options come from real slips', () => {
  const R = given('m9sp-p1')[0], pi = (s, v) => spaced(s / P) + 'π cm² và ' + spaced(v / P) + 'π cm³';
  assert.equal(R, 30);
  assert.deepEqual([0, 1, 2, 3].map((i) => text('m9sp-p1', i)), [pi(area(R), vol(R)), pi(4 * P * R, vol(R)), pi(area(R), 3 * vol(R)), pi(P * R * R, P * R ** 3)]);
  const d = given('m9sp-p2')[0];
  assert.equal(d, 24);
  assert.deepEqual([0, 1, 2, 3].map((i) => text('m9sp-p2', i)), [area(d / 2), area(d), area(d / 2) / 4, area(d / 2) / 2].map((s) => spaced(s / P) + 'π cm²'));
  assert.ok(P * d > 75 && P * d < 77, 'size-7 basketball: circumference 75 to 77 cm');
});

test('p3 to p6: side of the can, half ball, 27 balls into one, two cuts', () => {
  [1, 2.5, 7].forEach((R) => near(2 * P * R * 2 * R, area(R)));
  near(area(3) / 2 / P, 18); near((area(3) / 2 + P * 9) / P, 27); assert.match(Q['m9sp-p4'].explain.vi, /18π \+ 9π = 27π/);
  const R = Math.cbrt(27); near(vol(R), 27 * vol(1)); near(area(R) / (27 * area(1)), 1 / 3); assert.equal(text('m9sp-p5', 0), 'Còn một phần ba');
  assert.ok(Math.sqrt(1 - 0.3 ** 2) > Math.sqrt(1 - 0.75 ** 2));
});

test('a1, a2, a3 with π = 3,14: rounding up, rounding down, volume against area', () => {
  const pi = 3.14, body = pi * 4, ball = 4 / 3 * pi, trips = (v) => Math.ceil(v / given('m9sp-a1')[2]);
  near(Math.round((body + ball) * 100) / 100, 16.75);
  assert.deepEqual([body + ball, body, body + 2 * ball, body + 3 * ball].map((v) => trips(v) + ' xe'), [0, 1, 2, 3].map((i) => text('m9sp-a1', i)));
  assert.equal(trips(16 / 3 * P), 9, 'the same with the exact π');
  const one = 4 / 3 * pi, room = given('m9sp-a2')[0];
  assert.equal(room, 30); near(one, 4.19, 0.005); near(7 * one, 29.3, 0.05); near(8 * one, 33.5, 0.05);
  assert.deepEqual([Math.floor(room / one), Math.floor(room / (3 * one)), Math.floor(room / pi), Math.ceil(room / one)].map((n) => n + ' viên'), [0, 1, 2, 3].map((i) => text('m9sp-a2', i)));
  assert.equal(Math.floor(room / (4 / 3 * P)), 7);
  near(vol(3) / P, 36); near(3 * vol(2) / P, 32); near(area(3) / P, 36); near(3 * area(2) / P, 48);
  ['36π cm³', '32π cm³', '36π cm²', '48π cm²'].forEach((s) => { assert.ok(Q['m9sp-a3'].model.vi.includes(s)); assert.ok(Q['m9sp-a3'].model.en.includes(s)); });
});

/* ===== Figures to scale ===== */
test('figures: radii, cuts, counts and lengths measured on the drawings', () => {
  const S = lesson.steps, chain = S.why.blocks[0].items.map((i) => i.svg), r = (t) => val(t, 'r');
  const melons = tags(S.hook.figure.svg, 'circle', 'melon'); assert.equal(r(melons[1]) / r(melons[0]), 2);
  melons.forEach((m) => assert.equal(val(m, 'cy') + r(m), 183, 'both melons stand on the ground'));
  const cuts = tags(chain[1], 'ellipse', 'cut'); assert.equal(val(cuts[0], 'rx'), 80); assert.equal(val(cuts[1], 'rx'), 64);
  const h = (val(cuts[0], 'cy') - val(cuts[1], 'cy')) / Math.cos(24 * P / 180); near(h * h + 64 * 64, 6400, 20);
  cuts.forEach((c) => near(val(c, 'ry') / val(c, 'rx'), Math.sin(24 * P / 180), 0.002));
  const discs = tags(chain[2], 'circle', 'disc'); assert.equal(discs.length, 4); discs.forEach((d) => assert.equal(r(d), r(tags(chain[2], 'circle', 'orange')[0])));
  assert.deepEqual([tags(chain[4], 'rect', 'sq1').length, tags(chain[4], 'rect', 'sq2').length, tags(chain[4], 'rect', 'front1').length, tags(chain[4], 'rect', 'front2').length], [1, 4, 1, 4]);
  ['m9sp-w2', 'm9sp-p3'].forEach((id) => { const b = tags(Q[id].figure.svg, 'circle', 'ball')[0], w = tags(Q[id].figure.svg, 'rect', 'wall')[0]; assert.equal(val(w, 'width'), 2 * r(b)); assert.equal(val(w, 'height'), 2 * r(b)); });
  const clay = Q['m9sp-p5'].figure.svg, small = tags(clay, 'circle', 'small'); assert.equal(small.length, 27); assert.equal(r(tags(clay, 'circle', 'big')[0]), 3 * r(small[0]));
  const chords = tags(Q['m9sp-p6'].figure.svg, 'line', 'chord'); [24, 60].forEach((d, i) => near((val(chords[i], 'x2') - val(chords[i], 'x1')) / 2, Math.sqrt(6400 - d * d), 0.06));
  const body = tags(Q['m9sp-a1'].figure.svg, 'rect', 'body')[0]; assert.equal(val(body, 'width') / val(body, 'height'), 4 / 2);
  const glass = Q['m9sp-a2'].figure.svg, u = r(tags(glass, 'circle', 'marble')[0]), gap = (val(tags(glass, 'rect', 'water')[0], 'y') - 24) / u; near(P * 9 * gap, 30, 0.2);
  assert.deepEqual(tags(Q['m9sp-a3'].figure.svg, 'circle', 'scoop').map((t) => r(t) / 14), [3, 2, 2, 2]);
});

/* ===== Widget ===== */
const OK = { cut: [1, 0, 0, 2, 2, 1], scale: [2, 0, 0, 1, 1, 2] }, TASK = { cut: 'drag-r', scale: 'hit-double' };
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => btn(w, role, v).dispatch('click');
const play = (w, g, i, p) => { press(w, 'mode', g); press(w, 'case', i); press(w, 'pick', p); };
const says = (w, l) => w.role('msg').text(l || 'vi');

test('widget: the cases follow from the geometry', () => {
  const m = model(), cm = (o) => H.numbersIn(o.vi)[0];
  assert.deepEqual(Array.from(m.CUTS, (c) => c.answer), OK.cut); assert.deepEqual(Array.from(m.SCALES, (c) => c.answer), OK.scale);
  [[0, 10], [1, 8], [2, 10], [3, 6]].forEach(([i, r]) => { near(Math.hypot(m.CUTS[i].d, r), 10); assert.equal(cm(m.CUTS[i].options[OK.cut[i]]), r); });
  assert.equal(m.cutRadius(10, 12), null);
  m.SCALES.forEach((c) => { const f = c.of === 'S' ? area(c.k) / area(1) : vol(c.k) / vol(1); near(c.values[c.answer], f, 1e-9); assert.equal(cm(c.options[c.answer]), Math.round(f)); });
});

test('widget: nothing done and no result shown before a guess', () => {
  const w = H.mount();
  ['cut', 'scale'].forEach((g) => { press(w, 'mode', g); for (let i = 0; i < 6; i++) { press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="(face|grid|half)"/); assert.doesNotMatch(says(w), /Đúng\.|Chưa/); } });
  assert.deepEqual(w.calls, []);
});

test('widget: four right first guesses do each task; a second guess never counts', () => {
  const t = lesson.steps.explore.tasks; assert.equal(model().NEED, 4);
  t.forEach((x) => { assert.match(x.text.vi, /ngay lần đầu 4 câu/); assert.match(x.text.en, /4 cases right on the first guess/); });
  ['cut', 'scale'].forEach((g) => {
    const w = H.mount();
    for (let i = 0; i < 3; i++) play(w, g, i, OK[g][i]);
    press(w, 'pick', OK[g][2]); assert.match(says(w), /làm đúng rồi/); assert.deepEqual(w.calls, []);
    play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, [TASK[g]]);
  });
});

test('widget: a miss locks the case until a new one is right; all wrong is never stuck', () => {
  ['cut', 'scale'].forEach((g) => {
    let w = H.mount();
    play(w, g, 0, (OK[g][0] + 1) % 3); assert.match(says(w), /Chưa đúng/); assert.match(w.svg(), /class="(face|grid)"/);
    press(w, 'pick', OK[g][0]); play(w, g, 1, (OK[g][1] + 1) % 3); play(w, g, 0, OK[g][0]); assert.match(says(w), /để sau/);
    [2, 3, 4].forEach((i) => play(w, g, i, OK[g][i])); assert.deepEqual(w.calls, []);
    play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [TASK[g]]);
    w = H.mount();
    for (let k = 0; k < 24; k++) play(w, g, k % 6, (OK[g][k % 6] + 1) % 3);
    assert.deepEqual(w.calls, []);
    w = H.mount();
    for (let k = 0; k < 6; k++) play(w, g, k, (OK[g][k] + 1) % 3);
    assert.match(says(w), /thử lại các câu/); for (let k = 0; k < 4; k++) play(w, g, k, OK[g][k]); assert.deepEqual(w.calls, [TASK[g]]);
  });
});

test('widget: no fixed place, no rhythm and no pressing in order finishes a task', () => {
  ['cut', 'scale'].forEach((g) => [0, 1, 2].forEach((p) => [0, 1, 2].forEach((step) => {
    const w = H.mount(); for (let k = 0; k < 36; k++) play(w, g, k % 6, (p + step * k) % 3);
    assert.deepEqual(w.calls, [], g + ' ' + p + '+' + step);
  })));
  const w = H.mount(); for (let n = 0; n < 5; n++) w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));   // negative: without the lock a second try counts
  for (let i = 0; i < 4; i++) { play(x, 'cut', i, (OK.cut[i] + 1) % 3); press(x, 'pick', OK.cut[i]); } assert.deepEqual(x.calls, ['drag-r']);
});

test('widget: balls and cuts to scale; buttons made once, 46 px high', () => {
  const w = H.mount(), before = w.buttons();
  [0, 1, 2, 3].forEach((i) => { play(w, 'cut', i, OK.cut[i]); const s = w.svg(), R = val(tags(s, 'circle', 'ball')[0], 'r'), r = val(tags(s, 'circle', 'face')[0], 'r'), d = tags(s, 'line', 'dist')[0], h = tags(s, 'line', 'half')[0], len = (t) => t ? Math.hypot(val(t, 'x2') - val(t, 'x1'), val(t, 'y2') - val(t, 'y1')) : 0;
    near(R / 9, 10); near(r / 9, [10, 8, 10, 6][i], 1e-6); near(len(d) / 9, [0, 6, 0, 8][i], 0.01); near(len(h), r, 0.02); });
  press(w, 'mode', 'scale');
  [4, 5, 10, 4, 10, 5].forEach((k, i) => { press(w, 'case', i); let s = w.svg(); near(val(tags(s, 'circle', 'big')[0], 'r') / val(tags(s, 'circle', 'small')[0], 'r'), k, 0.01); press(w, 'pick', OK.scale[i]); s = w.svg(); const p = tags(s, 'rect', 'patch'); near(val(p[1], 'width') / val(p[0], 'width'), k, 0.01); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  assert.match(require('node:fs').readFileSync(require('node:path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /min-height:46px/);
});

function states() {
  const out = [];
  ['cut', 'scale'].forEach((g) => { for (let i = 0; i < 6; i++) [null, OK[g][i], (OK[g][i] + 1) % 3].forEach((p) => {
    const w = H.mount(); press(w, 'mode', g); press(w, 'case', i); if (p !== null) press(w, 'pick', p);
    const s = { svg: w.svg() }; ['vi', 'en'].forEach((l) => { s[l] = w.says(l) + ' | ' + H.svgWords(w.svg(), l); }); out.push(s);
  }); });
  return out;
}

/* ===== Pictures and words ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps); assert.ok(figs.length >= 20);
  figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('wording: places, balance, lengths, nothing seen before its question', () => {
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'm9sp-w1');
  const S = lesson.steps;
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' reveal ' + H.wordCount(S.hook.reveal[l])); });
  assert.doesNotMatch(S.hook.reveal.vi, /^Đúng/);
});

test('a wrong option never states the answer; both languages are complete', () => {
  Object.keys(PLACES).forEach((id) => Q[id].options.forEach((o, i) => { if (i !== PLACES[id]) ['vi', 'en'].forEach((l) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + l + ' ' + i)); }));
  (function walk(o, at) {
    if (!o || typeof o !== 'object' || /videos/.test(at)) return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.vi, /\d\.\d|×|½|chính xác!|tuyệt vời/i, at); assert.doesNotMatch(o.en, /\d,\d|[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  Object.values(OK).forEach((a) => assert.ok(most(a, 3) < model().NEED)); assert.ok(most([1, 0, 2, 2, 1, 0], 3) >= 4, 'negative');
});
