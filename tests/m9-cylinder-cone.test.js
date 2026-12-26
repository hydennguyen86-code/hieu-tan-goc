'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-cylinder-cone';
const H = require('./lesson-rules')(ID);
const flat = (o) => JSON.parse(JSON.stringify(o).replace(/\u00a0/g, ' '));   // no-break spaces hold a number and its unit together
const lesson = flat(H.readLesson()), Q = H.questions(lesson), P = Math.PI, PI = 3.14;
const PLACES = { 'm9cc-w1': 0, 'm9cc-w2': 0, 'm9cc-p1': 0, 'm9cc-p2': 0, 'm9cc-p3': 0, 'm9cc-p4': 0, 'm9cc-p5': 0, 'm9cc-p6': 0, 'm9cc-a1': 0, 'm9cc-a2': 0 };
const cyl = (r, h) => P * r * r * h, side = (r, h) => 2 * P * r * h, cone = (r, h) => cyl(r, h) / 3, slant = (r, h) => Math.hypot(r, h), leg = (l, r) => Math.sqrt(l * l - r * r);
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= (e || 1e-9), (m || '') + ' ' + a + ' vs ' + b);
const text = (id, i) => Q[id].options[i].text.vi, texts = (id) => Q[id].options.map((o) => o.text.vi);
const given = (id) => H.numbersIn(Q[id].prompt.vi);
const spaced = (n) => String(Math.round(n)).replace(/(\d)(?=(\d{3})+$)/g, '$1 '), comma = (n) => String(n).replace('.', ',');
const model = () => load({ lessons: [ID] }).KL.widgets['m9-cylinder-cone/spin-shape'].model;
const tags = (svg, kind, cls) => Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*)/>', 'g')), (m) => m[1]).filter((t) => !cls || H.attr(t, 'class') === cls);
const val = (t, k) => H.num(t, k, 0);
/** Sizes of what is drawn, in pixels: cylinders, cones (from the three points of the triangle), sectors (from the path). */
const tubes = (s) => tags(s, 'rect', 'cyl').map((t) => ({ r: val(t, 'width') / 2, h: val(t, 'height') }));
const horns = (s) => tags(s, 'polygon', 'cone').map((t) => { const p = H.attr(t, 'points').split(' ').map((q) => q.split(',').map(Number)); return { r: (p[1][0] - p[2][0]) / 2, h: Math.abs(p[1][1] - p[0][1]) }; });
const sectors = (s) => tags(s, 'path', 'net').map((t) => {
  const n = H.attr(t, 'd').match(/-?[\d.]+/g).map(Number), [x, y, ax, ay, l, , , large, , bx, by] = n;
  near(Math.hypot(ax - x, ay - y), l, 0.02); near(Math.hypot(bx - x, by - y), l, 0.02);
  let a = Math.acos(((ax - x) * (bx - x) + (ay - y) * (by - y)) / l / l) * 180 / P; if (large) a = 360 - a;
  return { l, a, arc: a * P * l / 180 };
});

test('lesson: version, schema and the old model functions', () => {
  const { KL } = load({ lessons: [ID] });
  assert.equal(lesson.version, 2);
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  const m = model(), a = m.cylinder(3, 4), c = m.cone(3, 4);
  assert.equal(c.l, 5); assert.equal(a.sLatPi, 24); assert.equal(a.volPi, 36); assert.equal(c.sLatPi, 15); assert.equal(c.volPi, 12);
  near(a.vol / c.vol, 3, 0.01);
  assert.equal(m.cylinder(4, 7).sLatPi, 56); assert.equal(m.cylinder(4, 7).volPi, 112);
  assert.equal(m.cone(6, 8).l, 10); assert.equal(m.cone(6, 8).sLatPi, 60); assert.equal(m.cone(6, 8).volPi, 96);
  assert.equal(m.cone(5, 12).l, 13); assert.equal(m.cone(5, 12).sLatPi, 65);
  assert.equal(m.cylinder(6, 4).volPi, a.volPi * 4);
});

/* ===== Every number worked out again ===== */
test('hook: 3 bags fill a box that costs twice as much', () => {
  const [bag, box] = H.numbersIn(lesson.steps.hook.scenario.vi);
  assert.deepEqual([bag, box], [15000, 30000]);
  near(cyl(4, 11) / cone(4, 11), 3); assert.ok(cyl(4, 11) / box > cone(4, 11) / bag); assert.equal(lesson.steps.hook.answer, 1);
});

test('w1, w2: slant of the tree; the label is wider than the can is tall', () => {
  const [h, d] = given('m9cc-w1'), m = (v) => comma(Math.round(v * 10) / 10) + ' m';
  near(slant(d / 2, h), 2.6);
  assert.deepEqual(texts('m9cc-w1'), [slant(d / 2, h), h + d / 2, slant(d, h), leg(h, d / 2)].map(m));
  const [hc, dc] = given('m9cc-w2'); assert.deepEqual([hc, dc], [15, 6]);
  assert.ok(P * dc > hc && PI * dc > hc); near(PI * dc, 18.8, 0.05); assert.match(Q['m9cc-w2'].explain.vi, /6π cm.*18,8 cm/);
});

test('p1, p2: exact multiples of π; wrong options come from real slips', () => {
  const pi = (s, v) => spaced(s / P) + 'π cm² và ' + spaced(v / P) + 'π cm³';
  const [d, h] = given('m9cc-p1'), r = d / 2;
  assert.deepEqual(texts('m9cc-p1'), [pi(side(r, h), cyl(r, h)), pi(side(r, h) / 2, cyl(r, h)), pi(side(d, h), cyl(d, h)), pi(side(r, h), P * 2 * r * h)]);
  const [R, l] = given('m9cc-p2'), k = leg(l, R); assert.equal(k, 24);
  assert.deepEqual(texts('m9cc-p2'), [pi(P * R * l, cone(R, k)), pi(P * R * k, cone(R, k)), pi(P * R * l, cyl(R, k)), pi(side(R, l), cone(R, k))]);
});

test('p3 to p6: square base against round base, leaf hat, wide glass, two paper hats', () => {
  assert.ok(100 * 7 / 3 > cone(5, 7)); assert.ok(P * 25 < 79 && P * 25 > 78);
  const [d, h] = given('m9cc-p4'); near(slant(d / 2, h), 29); assert.equal(20 * 21, 420); assert.equal(20 * 29, 580); assert.equal(Math.round(580 * PI), 1821); assert.match(Q['m9cc-p4'].explain.vi, /580π cm².*1 821 cm²/);
  const w = given('m9cc-p5')[0]; near(cyl(3, w) / (P * 36), 4.5); assert.deepEqual(texts('m9cc-p5'), [w / 4, w / 2, w, w / 8].map((v) => comma(v) + ' cm'));
  const r = [90, 216].map((a) => 20 * a / 360); assert.deepEqual(r, [5, 12]); near(leg(20, 5), 19.4, 0.05); near(leg(20, 12), 16);
  assert.match(Q['m9cc-p6'].explain.vi, /r = 5 cm.*r = 12 cm.*19,4 cm.*16 cm/);
});

test('a1, a2, a3: the smallest pot that is enough, the sand heap, one drum or two', () => {
  const pots = Q['m9cc-a1'].options.map((o) => H.numbersIn(o.text.vi)).map(([d, h]) => ({ pi: PI * d * d / 4 * h, real: cyl(d / 2, h) }));
  ['pi', 'real'].forEach((k) => { const enough = pots.filter((p) => p[k] >= 5000); assert.equal(enough.length, 2); assert.equal(Math.min(...enough.map((p) => p[k])), pots[0][k]); });
  assert.deepEqual(pots.map((p) => Math.round(p.pi)), [5319, 4710, 4974, 6368]);
  [5319, 4710, 4974, 6368].forEach((v) => assert.ok(Q['m9cc-a1'].explain.vi.includes(spaced(v))));
  const [d, l, need] = given('m9cc-a2'), r = d / 2, h = leg(l, r); near(h, 1.5);
  const say = (v) => (v < need ? 'Chưa đủ, thiếu' : 'Đủ, thừa') + ' khoảng ' + comma(Math.round(Math.abs(v - need) * 10) / 10) + ' m³';
  near(PI * r * r * h / 3, 6.28);
  assert.deepEqual(texts('m9cc-a2'), [PI * r * r * h / 3, PI * r * r * l / 3, PI * r * r * h, PI * r * h / 3].map(say));
  assert.equal(say(cone(r, h)), text('m9cc-a2', 0), 'the same with the exact π');
  const V = (c) => cyl(c / 2 / P, 40); near(V(60) / V(120), 1 / 4); near(2 * V(60) / V(120), 1 / 2);
});

/* ===== Figures to scale ===== */
test('figures: r, h and l share one unit; nets match their solids', () => {
  const S = lesson.steps, chain = S.why.blocks.flatMap((b) => b.items || []).map((i) => i.svg), fig = (id) => Q[id].figure.svg;
  const hb = horns(S.hook.figure.svg)[0], ht = tubes(S.hook.figure.svg)[0]; assert.deepEqual(hb, ht);
  const c = tubes(chain[2])[0], net = tags(chain[2], 'rect', 'net')[0]; near(val(net, 'width'), 2 * P * c.r, 0.01); assert.equal(val(net, 'height'), c.h);
  const k = horns(chain[3])[0], s = sectors(chain[3])[0]; near(s.l, slant(k.r, k.h), 0.01); near(s.a, 360 * k.r / s.l, 0.05); near(s.arc, 2 * P * k.r, 0.05);
  const pour = horns(chain[6]); assert.equal(pour.length, 3); pour.forEach((x) => assert.deepEqual(x, tubes(chain[6])[0]));
  const scale = (o, r, h, id) => near(o.r / o.h, r / h, 0.002, id);
  scale(horns(fig('m9cc-w1'))[0], 1, 2.4, 'w1'); scale(tubes(fig('m9cc-w2'))[0], 3, 15, 'w2'); scale(tubes(fig('m9cc-p1'))[0], 5, 12, 'p1');
  scale(horns(fig('m9cc-p2'))[0], 7, 24, 'p2'); scale(horns(fig('m9cc-p4'))[0], 20, 21, 'p4'); scale(horns(fig('m9cc-a2'))[0], 2, 1.5, 'a2');
  scale(tubes(fig('m9cc-p5'))[0], 3, 18, 'p5');
  const sq = tags(fig('m9cc-p3'), 'rect', 'face')[0], ci = tags(fig('m9cc-p3'), 'circle', 'face')[0]; assert.equal(val(sq, 'width'), 2 * val(ci, 'r')); assert.equal(val(sq, 'height'), val(sq, 'width'));
  const hats = horns(fig('m9cc-p6')), two = sectors(fig('m9cc-p6')); assert.deepEqual(two.map((x) => Math.round(x.a)), [90, 216]);
  hats.forEach((x, i) => { near(slant(x.r, x.h), two[i].l, 0.02); near(2 * P * x.r, two[i].arc, 0.1); });
  assert.equal(tags(fig('m9cc-a1'), 'rect', 'litre').length, 5);
  const sh = tags(fig('m9cc-a3'), 'rect', 'sheet'), dr = tubes(fig('m9cc-a3')); assert.deepEqual(sh.map((t) => val(t, 'width') / val(t, 'height')), [3, 1.5, 1.5]);
  sh.forEach((t, i) => { near(2 * P * dr[i].r, val(t, 'width'), 0.05); assert.equal(dr[i].h, val(t, 'height')); });
  /* r-cc-connect: equal base areas (square of side 80, circle) */
  near(P * horns(S.review.cards[4].figure.svg)[0].r ** 2, 6400, 5);
});

/* ===== Widget ===== */
const OK = { spin: [2, 1, 1, 0, 0, 2], net: [0, 2, 2, 1, 1, 0] }, TASK = { spin: 'change-r', net: 'change-h' };
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => btn(w, role, v).dispatch('click');
const play = (w, g, i, p) => { press(w, 'mode', g); press(w, 'case', i); press(w, 'pick', p); };
const says = (w) => w.role('msg').text('vi');

test('widget: the cases follow from the geometry', () => {
  const m = model(), n = (o) => H.numbersIn(o.vi);
  assert.deepEqual(Array.from(m.SPINS, (c) => c.answer), OK.spin); assert.deepEqual(Array.from(m.NETS, (c) => c.answer), OK.net);
  m.SPINS.forEach((c, i) => {
    assert.equal(c.h, c.t); assert.equal(c.r, c.shape === 'mid' ? c.w / 2 : c.w);
    if (i < 4) assert.deepEqual(Array.from(n(c.options[c.answer])), [c.r, c.h]);
  });
  near(slant(6, 8), 10); assert.equal(n(m.SPINS[4].options[0])[0], 10);
  near(3 * 4 / 5, m.SPINS[5].r); near(leg(3, 2.4), 1.8); near(leg(4, 2.4), 3.2);
  const N = m.NETS; assert.equal(n(N[0].options[0])[0], 2 * N[0].r); assert.equal(n(N[1].options[2])[0], N[1].l); near(leg(9, 3), 8.5, 0.05); assert.equal(n(N[2].options[2])[0], 2 * N[2].r);
  near(m.sectorAngle(N[3].r, N[3].l), 120); assert.equal(n(N[3].options[1])[0], 120); near(m.sectorAngle(N[4].r, N[4].l), 180); assert.equal(n(N[4].options[1])[0], N[4].r);
  near(m.sectorAngle(2, 10), 72); near(m.sectorAngle(5, 10), 180); assert.equal(m.sectorAngle(6, 8 + 2), 216);
});

test('widget: nothing done and no result shown before a guess', () => {
  const w = H.mount();
  ['spin', 'net'].forEach((g) => { for (let i = 0; i < 6; i++) { press(w, 'mode', g); press(w, 'case', i); const s = w.svg();
    if (g === 'spin') assert.equal(tubes(s).length + horns(s).length, 0); else if (i !== 4) assert.doesNotMatch(s, /class="net"/); else assert.equal(horns(s).length, 0);
    assert.doesNotMatch(says(w), /Đúng\.|Chưa/); } });
  assert.deepEqual(w.calls, []);
});

test('widget: four right first guesses do each task; a second guess never counts', () => {
  assert.equal(model().NEED, 4);
  lesson.steps.explore.tasks.forEach((x, i) => { const n = model().GAMES[['spin', 'net'][i]].name; assert.ok(x.text.vi.includes(n.vi) && x.text.en.includes(n.en)); assert.match(x.text.vi, /ngay lần đầu 4 câu/); assert.match(x.text.en, /4 cases right on the first guess/); });
  ['spin', 'net'].forEach((g) => {
    const w = H.mount();
    for (let i = 0; i < 3; i++) play(w, g, i, OK[g][i]);
    press(w, 'pick', OK[g][2]); assert.match(says(w), /làm đúng rồi/); assert.deepEqual(w.calls, []);
    play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, [TASK[g]]);
  });
});

test('widget: a miss locks the case until a new one is right; all wrong is never stuck', () => {
  ['spin', 'net'].forEach((g) => {
    let w = H.mount();
    play(w, g, 0, (OK[g][0] + 1) % 3); assert.match(says(w), /Chưa đúng/);
    press(w, 'pick', OK[g][0]); play(w, g, 1, (OK[g][1] + 1) % 3); play(w, g, 0, OK[g][0]); assert.match(says(w), /để sau/);
    [2, 3, 4].forEach((i) => play(w, g, i, OK[g][i])); assert.deepEqual(w.calls, []);
    play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [TASK[g]]);
    w = H.mount();
    for (let k = 0; k < 24; k++) play(w, g, k % 6, (OK[g][k % 6] + 1) % 3);
    assert.deepEqual(w.calls, []);
    /* two right, the rest wrong: the four open again and the two stay done */
    w = H.mount();
    for (let k = 0; k < 6; k++) play(w, g, k, (OK[g][k] + (k < 2 ? 0 : 1)) % 3);
    assert.match(says(w), /thử lại các câu/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'ok');
    [2, 3].forEach((k) => play(w, g, k, OK[g][k])); assert.deepEqual(w.calls, [TASK[g]]);
  });
});

test('widget: no fixed place, no rhythm and no pressing in order finishes a task', () => {
  ['spin', 'net'].forEach((g) => [0, 1, 2].forEach((p) => [0, 1, 2].forEach((step) => {
    const w = H.mount(); for (let k = 0; k < 6; k++) play(w, g, k, (p + step * k) % 3);
    assert.deepEqual(w.calls, [], g + ' ' + p + '+' + step);
  })));
  const w = H.mount(); for (let n = 0; n < 5; n++) w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));   // negative: without the lock a second try counts
  for (let i = 0; i < 4; i++) { play(x, 'spin', i, (OK.spin[i] + 1) % 3); press(x, 'pick', OK.spin[i]); } assert.deepEqual(x.calls, ['change-r']);
});

test('widget: solids and nets to scale; buttons made once, 46 px high', () => {
  const w = H.mount(), before = w.buttons(), m = model();
  m.SPINS.forEach((c, i) => { play(w, 'spin', i, OK.spin[i]); const s = w.svg();
    if (c.solid === 'cyl') { near(tubes(s)[0].r, c.r * c.u, 0.02); near(tubes(s)[0].h, c.h * c.u, 0.02); }
    if (c.solid === 'cone') { near(horns(s)[0].r, c.r * c.u, 0.02); near(horns(s)[0].h, c.h * c.u, 0.02); }
    if (c.solid === 'two') { assert.equal(horns(s).length, 2); near(horns(s)[0].h + horns(s)[1].h, c.h * c.u, 0.03); } });
  m.NETS.forEach((c, i) => { press(w, 'mode', 'net'); press(w, 'case', i); const early = w.svg(); press(w, 'pick', OK.net[i]); const s = w.svg();
    if (i === 0) { const t = tubes(s)[0], net = tags(s, 'rect', 'net')[0]; near(val(net, 'width'), 2 * P * t.r, 0.02); assert.equal(val(net, 'height'), t.h); return; }
    const cones = horns(i === 5 ? early : s), nets = sectors(s); assert.equal(cones.length, nets.length);
    cones.forEach((k, j) => { near(slant(k.r, k.h), nets[j].l, 0.03); near(nets[j].arc, 2 * P * k.r, 0.1); near(nets[j].a, 360 * k.r / nets[j].l, 0.1); }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  assert.match(require('node:fs').readFileSync(require('node:path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /min-height:46px/);
});

function states() {
  const out = [];
  ['spin', 'net'].forEach((g) => { for (let i = 0; i < 6; i++) [null, OK[g][i], (OK[g][i] + 1) % 3].forEach((p) => {
    const w = H.mount(); press(w, 'mode', g); press(w, 'case', i); if (p !== null) press(w, 'pick', p);
    const s = { svg: w.svg() }; ['vi', 'en'].forEach((l) => { s[l] = w.says(l) + ' | ' + H.svgWords(w.svg(), l); }); out.push(s);
  }); });
  return out;
}

/* ===== Pictures and words ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps); assert.ok(figs.length >= 25);
  figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

test('wording: places, balance, lengths, nothing seen before its question', () => {
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'm9cc-p1');
  const S = lesson.steps;
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.vi) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' reveal ' + H.wordCount(S.hook.reveal[l])); });
  assert.doesNotMatch(S.hook.reveal.vi, /^Đúng/);
});

test('a wrong option never states the answer; both languages are complete', () => {
  Object.keys(PLACES).forEach((id) => Q[id].options.forEach((o, i) => { ['vi', 'en'].forEach((l) => { if (i !== PLACES[id]) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + l + ' ' + i); else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }); }));
  (function walk(o, at) {
    if (!o || typeof o !== 'object' || /videos/.test(at)) return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.vi, /\d\.\d|½|chính xác!|tuyệt vời/i, at); assert.doesNotMatch(o.en, /\d,\d(?!\d\d(?!\d))|\d \d{3}(?!\d)|[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); return;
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
