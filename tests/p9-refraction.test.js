'use strict';
/* p9-refraction: the law n1 sin i = n2 sin r worked out here again, rays read back from the drawings, answers, the guessing games. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-refraction';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, blocks = S.why.blocks;
const PLACES = { 'c-surface': 0, 'c-glass': 0, 'p-measure': 0, 'p-perp': 0, 'p-glass': 0, 'p-why': 0, 'p-reverse': 0, 'p9-ref-whatif-change-angle': 0, 'a-pebble': 0, 'a-legs': 0 };
const chain = blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const m = load({ lessons: [ID] }).KL.widgets[ID + '/ray-table'].model;
const DEG = Math.PI / 180, sin = (d) => Math.sin(d * DEG), asin = (x) => Math.asin(x) / DEG;
const law = (i, n1, n2) => (n1 * sin(i) / n2 > 1 ? null : asin(n1 * sin(i) / n2));   // written again, not taken from the widget
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b);
const lines = (svg, cls) => (svg.match(/<line\b[^>]*>/g) || []).filter((t) => (H.attr(t, 'class') || '').split(' ').includes(cls)).map((t) => ({ t, kind: H.attr(t, 'data-kind'), deg: +H.attr(t, 'data-deg'), n1: +H.attr(t, 'data-n1'), n2: +H.attr(t, 'data-n2'), x1: +H.attr(t, 'x1'), y1: +H.attr(t, 'y1'), x2: +H.attr(t, 'x2'), y2: +H.attr(t, 'y2') }));
const upright = (r) => Math.atan2(Math.abs(r.x2 - r.x1), Math.abs(r.y2 - r.y1)) / DEG;   // angle from a vertical normal
/* "sin" is the same in both languages; the shared rule takes it for an untranslated word. Same width in capitals. */
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(/\bsin\b/g, 'SIN'), where);

/* ================= the pure model (checks kept from the first version) ================= */
test(ID + ': refract follows the law, both ways, with its limits', () => {
  [[45, 1, 1.33, 32.118], [40, 1, 1.33, 28.901], [30, 1, 1.5, 19.471], [20, 1, 1.33, 14.901], [70, 1, 1.33, 44.954], [30, 1.33, 1, 41.682], [20, 1.5, 1, 30.866], [40, 1.33, 1.5, 34.746]].forEach(([i, a, b, r]) => { close(m.refract(i, a, b), r, 0.002); close(m.refract(i, a, b), law(i, a, b), 1e-9); close(m.refract(m.refract(i, a, b), b, a), i, 1e-9, 'reversed'); });
  [[1, 1.33], [1.5, 1]].forEach(([a, b]) => assert.equal(m.refract(0, a, b), 0));
  for (let i = 5; i <= 85; i += 5) { assert.ok(m.refract(i, 1, 1.5) < m.refract(i, 1, 1.33) && m.refract(i, 1, 1.33) < i); const out = m.refract(i, 1.33, 1); if (out !== null) assert.ok(out > i); }
  assert.equal(m.refract(48.8, 1.33, 1), null); assert.ok(m.refract(48.7, 1.33, 1) > 87); assert.equal(m.refract(45, 1.5, 1), null);
  [-1, 90, NaN, undefined, 'x'].forEach((i) => assert.ok(Number.isNaN(m.refract(i, 1, 1.33)))); [[0, 1], [1, 0], [NaN, 1]].forEach(([a, b]) => assert.ok(Number.isNaN(m.refract(30, a, b))));
  close(m.criticalAngle(1.33, 1), 48.7535, 0.001); close(m.criticalAngle(1.5, 1), 41.8103, 0.001); [[1, 1.33], [1.33, 1.33], [1.5, 0]].forEach(([a, b]) => assert.equal(m.criticalAngle(a, b), null));
  assert.deepEqual([m.bends(45, 1, 1.33), m.bends(30, 1.33, 1), m.bends(50, 1.33, 1), m.bends(0, 1, 1.5), m.bends(30, 1.33, 1.33)], ['toward', 'away', 'away', 'none', 'none']);
});

test(ID + ': depth, index, speed, ratio, geometry and number text', () => {
  close(m.apparentDepth(2, 1.33), 1.5038, 1e-4); assert.equal(m.index(300000, 200000), 1.5); assert.equal(m.speed(1.5), 200000); assert.equal(m.C_KMS, 300000);
  [10, 45, 85].forEach((i) => close(m.ratio(i, m.refract(i, 1, 1.33)), 1.33, 1e-9)); assert.ok(Number.isNaN(m.ratio(0, 0)));
  [0, 17, 45, 80].forEach((d) => ['up', 'down'].forEach((v) => ['left', 'right'].forEach((h) => { const a = { x: 100, y: 100 }, b = m.rayPoint(100, 100, 80, d, v, h); close(m.angleFromVertical(a, b), d, 0.001); assert.equal(b.y < 100, v === 'up'); })));
  const o = { x: 0, y: 200 }, e = { x: 150, y: 20 }, P = m.surfacePoint(o, e, 100, 1.33), A = m.apparentPoint(o, e, 100, 1.33);
  close(1.33 * P.x / Math.hypot(P.x, 100), (150 - P.x) / Math.hypot(150 - P.x, 80), 1e-9); assert.ok(A.x === 0 && A.y > 100 && A.y < 200);
  close(m.apparentPoint(o, { x: 0, y: 0 }, 100, 1.33).y - 100, 100 / 1.33, 1e-9); close(m.apparentPoint(o, e, 100, 1).y, 200, 1e-6);
  const s = m.state(50, 'water', 'out'); assert.ok(s.tir && s.r === null && s.n1 === 1.33); assert.equal(m.state(10, 'nonsense', 'x').medium, 'water'); assert.equal(m.state(10, 'nonsense', 'x').dir, 'in');
  assert.deepEqual([m.MEDIA.air.n, m.MEDIA.water.n, m.MEDIA.glass.n], [1, 1.33, 1.52]);
  assert.deepEqual([m.fmt(32.118, 'vi', 1), m.fmt(32.118, 'en', 1), m.fmt(1.5, 'vi', 2, true), m.fmt(300000, 'vi')], ['32,1', '32.1', '1,50', '300 000']);
});

/* ================= lesson data ================= */
test(ID + ': version 6, valid, right options in place, balanced lengths, short lines, two or more myths, one warning', () => {
  assert.equal(lesson.version, 6);
  const KL = load({ lessons: [ID] }).KL; assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3); assert.deepEqual(S.explore.tasks.map((t) => t.id + t.auto), ['lesstrue', 'zerotrue', 'glasstrue', 'reversetrue', 'tirtrue']);
  blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.ok(blocks.filter((b) => b.kind === 'myth').length >= 2);
  const w = blocks.filter((b) => b.kind === 'warning'); assert.equal(w.length, 1); assert.match(w[0].text.vi, /nhảy xuống.*laser/); assert.match(w[0].text.en, /jump in.*laser/); assert.match(Q['a-pool'].explain.vi, /không bao giờ.*nhảy xuống/);
});

test(ID + ': wrong-option feedback never prints the right option; right feedback does not repeat "Đúng"', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Correct)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]); })));
});

test(ID + ': answers worked out again from the numbers of the prompts', () => ['vi', 'en'].forEach((l) => {
  const n = (id) => H.numbersIn(Q[id].prompt[l]), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l]));
  const [c] = n('c-surface'); assert.deepEqual(opt('c-surface').flat(), [90 - c, c, Math.round(law(90 - c, 1, 1.33))]);
  const [ng, ig, , sg] = n('c-glass'); close(sg, sin(ig), 0.005); assert.deepEqual(opt('c-glass').flat(), [Math.round(law(ig, 1, ng)), Math.round(ig / ng), ig]);
  assert.equal(Math.round(asin(sg / ng)), Math.round(law(ig, 1, ng)), 'the rounded sine gives the same answer'); assert.match(Q['c-glass'].options[0].feedback[l], /0[.,]54/);
  const [i, rx, ry] = n('p-glass'), NX = sin(i) / sin(rx), NY = sin(i) / sin(ry); assert.ok(300000 / NY < 300000 / NX, 'slower in Y');
  const [far, near] = n('p-index'); assert.equal(Q['p-index'].answer, far / near); assert.deepEqual(Q['p-index'].commonErrors.map((e) => e.value), [Math.round(near / far * 100) / 100, far - near]);
  const [g, a, ra, b] = n('p9-ref-whatif-change-angle'); assert.equal(b, 2 * a); assert.equal(Math.round(law(a, 1, g)), ra);
  const r = law(b, 1, g); assert.deepEqual(opt('p9-ref-whatif-change-angle'), [[ra, 2 * ra], [2 * ra], [ra]]); assert.ok(r > ra + 5 && r < 2 * ra - 5); assert.match(Q['p9-ref-whatif-change-angle'].options[0].feedback[l], new RegExp('≈ ' + Math.round(r) + '°')); close(sin(b) / g, 0.587, 5e-4);
  const [d, nw] = n('a-pool'); assert.equal(Q['a-pool'].answer, Math.round(d / nw * 10) / 10); close(d * nw, Q['a-pool'].commonErrors[0].value, 0.05); assert.equal(Q['a-pool'].commonErrors[1].value, d);
  assert.ok(80 - 80 / 1.33 > 40 - 40 / 1.33, 'the feet rise more than the knees');
  /* sorting: the indices stand in the cards; air is 1 */
  const cards = Q['p-sort'].items; assert.equal(cards.length, 6);
  cards.forEach((it) => {
    const [left, right, tail] = it.text[l].replace(', i = ', '→').split('→'), index = (s) => H.numbersIn(s)[0] || 1, deg = H.numbersIn(tail)[0], x = law(deg, index(left), index(right));
    assert.equal(it.bucket, deg === 0 ? 'none' : x < deg ? 'toward' : 'away', it.text[l]); assert.ok(it.feedback[l].includes('r ' + (deg ? '≈ ' : '= ') + Math.round(x) + '°'), it.feedback[l]);
  });
}));

/* ================= pictures ================= */
test(ID + ': rule 91 on every figure', () => { H.rule91Negatives(); const figs = H.allSvgs(lesson); assert.ok(figs.length >= 28); figs.forEach(([w, svg]) => rule91(svg, w)); });

test(ID + ': every ray stands at its stated angle and every pair obeys the law', () => {
  let pairs = 0;
  H.allSvgs(lesson).forEach(([where, svg]) => {
    const rs = lines(svg, 'ray'); assert.equal(rs.length % 2, 0, where);
    for (let k = 0; k < rs.length; k += 2) {
      const [a, b] = [rs[k], rs[k + 1]]; pairs++;
      assert.deepEqual([a.kind, b.kind], ['incident', 'refracted'], where);
      close(upright(a), a.deg, 0.3, where); close(upright(b), b.deg, 0.3, where); close(b.deg, law(a.deg, a.n1, a.n2), 0.002, where); close(a.n1 * sin(upright(a)), a.n2 * sin(upright(b)), 0.01, where);
      close(a.x2, b.x1, 0.02); close(a.y2, b.y1, 0.02); assert.equal(Math.sign(a.y2 - a.y1), Math.sign(b.y2 - b.y1)); if (a.deg) assert.equal(Math.sign(a.x2 - a.x1), Math.sign(b.x2 - b.x1), where + ' crosses the normal');
    }
  });
  assert.ok(pairs >= 20, 'pairs ' + pairs);
});

test(ID + ': numbers written in the figures of the learning part', () => {
  const [, , , , , compare, reverse, speed, , index, ratio] = chain.map((c) => c.svg), all = (s, l) => H.svgWords(s, l);
  [20, 45, 70].forEach((i) => { assert.ok(all(compare, 'vi').includes(i + '° → ' + Math.round(law(i, 1, 1.33)) + '°')); assert.ok(all(ratio, 'en').includes(law(i, 1, 1.33).toFixed(1) + '°') && all(ratio, 'vi').includes(law(i, 1, 1.33).toFixed(1).replace('.', ',') + '°')); });
  assert.equal((all(ratio, 'en').match(/1\.33/g) || []).length, 3); const back = lines(reverse, 'ray'); close(back[0].deg, 32.118, 0.001); close(back[1].deg, 45, 0.001);
  const bars = (speed.match(/<rect class="speed-bar"[^>]*>/g) || []).map((t) => [+H.attr(t, 'data-kms'), +H.attr(t, 'width')]);
  assert.deepEqual(bars.map((b) => b[0]), [300000, 300000 / 1.333, 300000 / 1.52].map((v) => Math.round(v / 1000) * 1000)); bars.forEach((b) => close(b[1], b[0] * 0.0012, 0.01));
  assert.match(all(index, 'en'), /1\.33.*1\.52/);
  const depth = chain[chain.length - 1].svg, seen = lines(depth, 'seen-bottom')[0], water = depth.match(/<rect[^>]*fill="#cfe8fc"[^>]*>/)[0], top = +H.attr(water, 'y'), h = +H.attr(water, 'height');
  close((seen.y1 - top) / h, 1 / 1.33, 0.002); assert.equal(Math.round(12 / 1.33), 9); assert.match(all(depth, 'vi'), /≈ 9 cm.*12 cm/);
  const stick = chain[chain.length - 2].svg, real = lines(stick, 'stick-real')[0], img = lines(stick, 'stick-image')[0]; assert.deepEqual([img.x1, img.y1, img.x2], [real.x1, real.y1, real.x2]); assert.ok(img.y2 < real.y2 && img.y2 > img.y1);
});

test(ID + ': question figures are true and do not show the result', () => {
  /* tilted block: Minh's line is upright, the face is not level; from the TRUE normal the rays obey the law for crown glass */
  const t = Q['p-measure'].figure.svg, face = lines(t, 'face')[0], mine = lines(t, 'minh')[0], [a, b] = lines(t, 'tilted');
  assert.equal(mine.x1, mine.x2); const u = [face.x2 - face.x1, face.y2 - face.y1], L = Math.hypot(...u), from = (r) => { const v = [r.x2 - r.x1, r.y2 - r.y1]; return 90 - Math.acos(Math.abs(v[0] * u[0] + v[1] * u[1]) / L / Math.hypot(...v)) / DEG; };
  close(from(a), 40, 0.1); close(from(b), law(40, 1, 1.52), 0.1); assert.ok(Math.abs(upright(a) - from(a)) > 15, 'Minh’s angle is really different');
  /* half-round block: the ray points at O and stops at the curved face */
  const p = Q['p-perp'].figure.svg, aim = lines(p, 'aim')[0], O = p.match(/<circle cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number);
  close(Math.hypot(aim.x2 - O[0], aim.y2 - O[1]), 100, 0.05); close((aim.x2 - aim.x1) * (O[1] - aim.y1) - (aim.y2 - aim.y1) * (O[0] - aim.x1), 0, 5);
  /* fish: path 1 obeys the law, path 2 is straight, path 3 bends the wrong way */
  const way = (k) => lines(Q['p-reverse'].figure.svg, 'way').filter((x) => H.attr(x.t, 'data-way') === String(k)), [w1, w3] = [way(1), way(3)];
  close(1.33 * sin(upright(w1[0])), sin(upright(w1[1])), 0.002); assert.equal(way(2).length, 1); assert.ok(upright(w3[0]) > upright(w3[1])); assert.ok(w3[0].x2 < w1[0].x2, 'nearer the eye');
  const raise = Q['p9-ref-whatif-change-angle'].figure.svg, nw = lines(raise, 'ray-new')[0]; close(upright(nw), 70, 0.1); assert.equal(lines(raise, 'ray').length, 2); assert.doesNotMatch(H.svgWords(raise, 'vi'), /36|42/);
  const two = lines(Q['p-glass'].figure.svg, 'ray'); assert.deepEqual(two.map((x) => Math.floor(x.deg)), [50, 35, 50, 27]);
  /* pebble: the marked place is the computed image of a point on the bottom; the real one is not drawn */
  const peb = Q['a-pebble'].figure.svg, im = m.apparentPoint({ x: 270, y: 214 }, { x: 40, y: 44 }, 110, 1.33), el = peb.match(/<ellipse class="seen-pebble"[^>]*>/)[0]; close(+H.attr(el, 'cy'), im.y, 0.01); assert.equal((peb.match(/<ellipse/g) || []).length, 1);
  assert.doesNotMatch(H.svgWords(Q['a-pool'].figure.svg, 'vi'), /1[,.]5/);
});

test(ID + ': sources stand in the file', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2600);
  ['openstax.org/books/university-physics-volume-3', 'Table 1.1', '2026-12-25', 'CC BY-NC 4.0'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ================= widget ================= */
const GAMES = { down: ['less', 'zero', 'glass'], up: ['reverse', 'tir'] }, cases = (k) => plainCopy(m[k.toUpperCase()]), answers = (k) => cases(k).map((c) => c.answer);
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, k, c, p) => { press(w, k + '-case', c); press(w, k + '-pick', p); };
const ticked = (w) => Array.from(new Set(w.calls)).sort();
function states() {
  const w = H.mount(), out = [], snap = () => { rule91(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  Object.keys(GAMES).forEach((k) => { press(w, 'mode', k); answers(k).forEach((a, c) => { press(w, k + '-case', c); snap(); press(w, k + '-pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the law; the picture shows the refracted ray only after the guess', () => {
  const w = H.mount(), N = { water: 1.33, glass: 1.52 };
  Object.keys(GAMES).forEach((k) => {
    press(w, 'mode', k);
    cases(k).forEach((c, j) => {
      const n1 = k === 'down' ? 1 : N[c.m], n2 = k === 'down' ? N[c.m] : 1, r = law(c.i, n1, n2);
      let real = r === null ? 'none' : c.i === 0 ? 'straight' : r < c.i ? 'near' : 'far';
      if (c.ref) { const g = c.ref.down ? c.ref.i : law(c.ref.i, k === 'down' ? 1 : N[c.ref.m], k === 'down' ? N[c.ref.m] : 1); real = Math.abs(r - g) < 0.01 ? 'onit' : r < g ? 'nearer' : 'farther'; }
      assert.equal(c.options[c.answer], real, c.id); assert.equal(new Set(c.options).size, 3);
      press(w, k + '-case', j); assert.deepEqual(lines(w.svg(), 'ray').map((x) => x.kind), ['incident']); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /r [≈=]/);
      press(w, k + '-pick', c.answer); const rs = lines(w.svg(), 'ray'), b = rs.find((x) => x.kind === 'refracted'); close(upright(rs[0]), c.i, 0.2, c.id);
      if (r === null) assert.equal(b, undefined); else { close(upright(b), r, 0.2, c.id); assert.ok(H.svgWords(w.svg(), 'vi').includes(Math.round(r) + '°')); assert.ok(!c.i || w.says('en').includes(c.id === 'u6' ? 'same path' : Math.round(r) + '°')); }
    });
  });
});

test(ID + ': tasks are done as their texts say, by first guesses only', () => {
  Object.keys(GAMES).forEach((k) => {
    const a = answers(k), task = GAMES[k], w = H.mount(); press(w, 'mode', k); assert.deepEqual(w.calls, []);
    const order = k === 'down' ? [0, 3, 1, 4, 2, 5] : [0, 2, 3, 5, 1, 4];
    order.slice(0, 3).forEach((c) => guess(w, k, c, a[c])); press(w, k + '-pick', a[order[2]]); assert.deepEqual(w.calls, [], 'three are not enough');
    guess(w, k, order[3], a[order[3]]); assert.deepEqual(ticked(w), (k === 'down' ? ['less', 'zero'] : ['reverse'])); guess(w, k, order[4], a[order[4]]); guess(w, k, order[5], a[order[5]]); assert.deepEqual(ticked(w), task.slice().sort());
  });
  S.explore.tasks.forEach((t, i) => { assert.ok(t.text.vi.includes(i < 3 ? 'Đi xuống' : 'Đi lên')); if (i % 3 === 0) assert.match(t.text.vi, /4 trường hợp/); });
});

test(ID + ': a miss locks the case; all wrong does nothing and is never stuck; right ones stay right', () => Object.keys(GAMES).forEach((k) => {
  const a = answers(k); let w = H.mount(); press(w, 'mode', k);
  guess(w, k, 0, (a[0] + 1) % 3); press(w, k + '-pick', a[0]); guess(w, k, 0, a[0]); assert.equal(find(w, k + '-case', 0).getAttribute('data-mark'), 'lock');
  guess(w, k, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, k, 2, a[2]); guess(w, k, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, k, 0, a[0]); assert.ok(w.calls.length);
  w = H.mount(); press(w, 'mode', k); guess(w, k, 5, a[5]); [0, 1, 2, 3, 4].forEach((c) => guess(w, k, c, (a[c] + 1) % 3)); assert.match(w.says('vi'), /đoán lại tất cả/); assert.deepEqual(w.calls, []);
  assert.equal(find(w, k + '-case', 5).getAttribute('data-mark'), 'ok'); [0, 1, 2, 3, 4].forEach((c) => guess(w, k, c, a[c])); assert.deepEqual(ticked(w), GAMES[k].slice().sort());
}));

test(ID + ': blind pressing finishes nothing', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((os) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => { const w = H.mount(); Object.keys(GAMES).forEach((k) => { press(w, 'mode', k); os.forEach((c, i) => guess(w, k, c, beat[i % 3])); }); assert.deepEqual(w.calls, [], os + ' / ' + beat); }));
  orders.forEach((os) => [[0, 1, 2], [2, 1, 0]].forEach((picks) => { const w = H.mount(); Object.keys(GAMES).forEach((k) => { press(w, 'mode', k); os.forEach((c) => { press(w, k + '-case', c); picks.forEach((p) => press(w, k + '-pick', p)); }); }); assert.deepEqual(w.calls, [], 'every button once'); }));
});

test(ID + ': the free table opens after both games, follows the law and keeps its controls', () => {
  const w = H.mount(), before = w.buttons(); press(w, 'mode', 'free'); assert.equal(w.shown(w.role('panel-free')), false); assert.match(w.says('vi'), /thì phần này mở/);
  Object.keys(GAMES).forEach((k) => { press(w, 'mode', k); answers(k).forEach((a, c) => guess(w, k, c, a)); });
  press(w, 'mode', 'free'); assert.ok(w.shown(w.role('panel-free'))); const calls = w.calls.length;
  ['water', 'glass'].forEach((md) => ['down', 'up'].forEach((k) => { press(w, 'free-m', md); press(w, 'free-dir', k); for (let i = 0; i <= 85; i += 5) {
    const e = w.role('free-i'); e.value = String(i); e.dispatch('input'); rule91(w.svg(), 'free ' + md + k + i);
    const n = md === 'water' ? 1.33 : 1.52, r = k === 'down' ? law(i, 1, n) : law(i, n, 1), b = lines(w.svg(), 'ray').find((x) => x.kind === 'refracted');
    if (r === null) { assert.equal(b, undefined); assert.match(w.says('en'), /no refracted ray/); } else { close(upright(b), r, 0.2); assert.ok(w.says('en').includes('r ≈ ' + Math.round(r * 10) / 10 + '°')); }
  } }));
  assert.equal(w.calls.length, calls); const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'down', 0, 1); press(x, 'down-case', 0); assert.notEqual(find(x, 'down-case', 0).getAttribute('data-mark'), 'lock', 'negative: a widget that never locks is caught');
});

test(ID + ': no answer is shown before its question', () => {
  /* p-index is 15 : 10 = 1.5; a-pool is 2 : 1.33 = 1.5 m. Both answers are kept for old progress; the two numbers have nothing to do with each other. */
  H.checkSeenBefore(lesson, states(), 'p-why', null, /^(vi|en) a-pool: "1\.5" already in p-index$/);
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  Object.keys(GAMES).forEach((k) => assert.ok(most(answers(k), 3) < m.NEED, k)); assert.notDeepEqual(answers('down'), answers('up')); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
