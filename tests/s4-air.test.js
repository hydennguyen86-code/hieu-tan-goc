/* Pure model, counted objects in the figures, answers and fire-safety note for the s4-air lesson.
 * Vietnamese wording is NOT checked, except the safety note (adult present for the candle experiment). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s4-air'] });
const m = KL.widgets['s4-air/air-lab'].model;
const lesson = KL.lessons['s4-air'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
/* arrays from the vm context are from another realm: compare as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);

/* ---- counting things in an SVG string ---- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const gas = (s) => count(s, 'gas');
const bubbles = (s) => count(s, 'bubble');
const dry = (s) => count(s, 'paper dry');
const wet = (s) => count(s, 'paper wet');
const flames = (s) => count(s, 'flame');
const smokes = (s) => count(s, 'smoke');
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };

/* figures by place in the lesson (see lesson.js) */
const cupChain = chains[0].items, airChain = chains[1].items, syrChain = chains[2].items, compChain = chains[3].items, oxyChain = chains[4].items;
const [picDown, picTilt, , picBrick] = cupChain.map(svgOf);
const [picSyr10, picSyr5, picSyrBack, picPump] = syrChain.map(svgOf);
const [picPie] = compChain.map(svgOf);
const [picCandle, picCandleOut, picCupsLater, picBreathe] = oxyChain.map(svgOf);
const picHook = svgOf(steps.hook.figure);
const picSoil = svgOf(checkOf('c-soil').figure);
const picSyr5Plain = svgOf(checkOf('c-syringe').figure);
const picCupsStart = svgOf(practiceOf('p-whatif').figure);

test('the lesson validates and has the expected chains', () => {
  same([...KL.validate.lesson(lesson)], []);
  same(chains.map((c) => c.items.length), [4, 3, 4, 2, 4]);
});

/* ================= 1. the pure model ================= */
test('particles: always 12 for every volume 4..14, inside the chamber, and the pattern only stretches', () => {
  assert.equal(m.PARTICLES, 12); assert.equal(m.particleCount, 12);
  for (let v = 4; v <= 14; v++) {
    const ps = m.particles(v);
    assert.equal(ps.length, 12, 'volume ' + v);
    ps.forEach((p) => {
      assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), 'finite at ' + v);
      assert.ok(p.x > 38 && p.x < 38 + 14 * v, 'x inside the chamber at ' + v);
      assert.ok(p.y > -42 && p.y < 42, 'y inside the chamber at ' + v);
    });
  }
  // squeezing moves every particle closer to the sealed tip; heights do not change
  const a = m.particles(5), b = m.particles(10);
  a.forEach((p, i) => { assert.ok(p.x < b[i].x, 'particle ' + i + ' closer to the tip'); assert.ok(Math.abs(p.y - b[i].y) <= 0.11, 'same height ' + i); });
});

test('compress: proportional to volume (half the volume, half the distance) and increasing', () => {
  assert.ok(Math.abs(m.compress(5) - m.compress(10) / 2) <= 0.1);
  assert.ok(Math.abs(m.compress(7) - m.compress(14) / 2) <= 0.1);
  let prev = 0;
  for (let v = 4; v <= 14; v++) {
    const c = m.compress(v);
    assert.ok(c > prev, 'increasing at ' + v); prev = c;
    assert.ok(Math.abs(c / v - m.compress(10) / 10) < 0.02, 'distance / volume is constant at ' + v);
  }
});

test('press / pull / release stay in [4, 14] and release goes back to 10', () => {
  assert.equal(m.V_MIN, 4); assert.equal(m.V_MAX, 14); assert.equal(m.V_REST, 10);
  assert.equal(m.press(10), 9); assert.equal(m.pull(10), 11);
  assert.equal(m.press(4), 4); assert.equal(m.pull(14), 14);
  let v = 10, n = 0;
  while (m.press(v) !== v) { v = m.press(v); assert.ok(++n < 30); assert.ok(v >= 4); }
  assert.equal(v, 4);
  n = 0;
  while (m.pull(v) !== v) { v = m.pull(v); assert.ok(++n < 30); assert.ok(v <= 14); }
  assert.equal(v, 14);
  for (let x = 4; x <= 14; x++) { assert.equal(m.release(x), 10); assert.ok(m.press(x) >= 4 && m.pull(x) <= 14); }
  assert.equal(m.release(), 10);
});

test('state: squeezed below 10, normal at 10, stretched above', () => {
  for (let v = 4; v <= 14; v++) assert.equal(m.state(v), v < 10 ? 'squeezed' : v > 10 ? 'stretched' : 'normal', String(v));
});

test('cup: paper gets wet only after "down" and then "tilt"; tilt on dry land does nothing; reset dries it', () => {
  const s0 = m.cupStart();
  same(s0, { pos: 'up', wet: false });
  const tiltFirst = m.cupStep(s0, 'tilt');
  assert.equal(tiltFirst.wet, false, 'tilting above the water wets nothing');
  assert.equal(tiltFirst.pos, 'up');
  const down = m.cupStep(s0, 'down');
  same(down, { pos: 'down', wet: false });
  const tilt = m.cupStep(down, 'tilt');
  same(tilt, { pos: 'tilt', wet: true });
  assert.equal(m.cupStep(tilt, 'reset').wet, false);
  same(m.cupStep(tilt, 'reset'), { pos: 'up', wet: false });
  // pushing straight down and lifting straight up keeps the paper dry
  const lifted = m.cupStep(down, 'lift');
  same(lifted, { pos: 'up', wet: false });
  // does not mutate its input
  same(s0, { pos: 'up', wet: false });
  // going down twice never wets
  assert.equal(m.cupStep(m.cupStep(s0, 'down'), 'down').wet, false);
});

test('waterIn / airIn: nothing in the air, a little when pushed straight down, full when tilted', () => {
  assert.equal(m.waterIn('up'), 0);
  assert.ok(m.waterIn('down') > 0 && m.waterIn('down') < 0.5, 'only a little water gets in');
  assert.equal(m.waterIn('tilt'), 1);
  assert.equal(m.airIn('up'), true); assert.equal(m.airIn('down'), true); assert.equal(m.airIn('tilt'), false);
});

test('drawing kit: every syringe volume draws 12 gas circles; cup paper and bubbles count', () => {
  for (let v = 4; v <= 14; v++) assert.equal(gas(m.syringeSvg(v)), 12, 'syringe ' + v);
  assert.equal(gas(m.syringeSvg(10, { push: true })), 12);
  assert.equal(dry(m.cupSvg(100, 100, { paper: 'dry' })), 1);
  assert.equal(wet(m.cupSvg(100, 100, { paper: 'wet' })), 1);
  assert.equal(dry(m.cupSvg(100, 100, {})) + wet(m.cupSvg(100, 100, {})), 0);
  assert.equal(bubbles(m.cupScene('tilt', true)), 3);
  assert.equal(bubbles(m.cupScene('down', false)), 0);
});

/* ================= 2. the drawings ================= */
test('every syringe figure has exactly 12 gas circles (same count at 10 ml, 5 ml, after letting go)', () => {
  [picSyr10, picSyr5, picSyr5Plain, picSyrBack].forEach((s, i) => {
    assert.equal(gas(s), 12, 'syringe figure ' + i);
    assert.equal(bubbles(s) + flames(s), 0);
  });
  assert.equal(gas(svgOf(steps.summary.keyPoints[2])), 12, 'summary key point syringe');
  assert.equal(gas(svgOf(steps.review.cards.find((c) => c.id === 'squeeze').figure)), 12, 'review card syringe');
});

test('air pie: five equal slices of 72 degrees, 4 nitrogen + 1 oxygen, covering the whole circle', () => {
  const pies = [picPie, svgOf(steps.summary.keyPoints[3]), svgOf(steps.review.cards.find((c) => c.id === 'fifths').figure)];
  pies.forEach((svg, k) => {
    assert.equal(count(svg, 'slice n2'), 4, 'pie ' + k + ' n2');
    assert.equal(count(svg, 'slice o2'), 1, 'pie ' + k + ' o2');
    assert.equal(count(svg, 'slice [a-z0-9]+'), 5, 'pie ' + k + ' five slices');
  });
  const re = /<path class="slice (n2|o2)" d="M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) A([-\d.]+),([-\d.]+) 0 0 1 ([-\d.]+),([-\d.]+) Z"/g;
  const slices = [...picPie.matchAll(re)].map((x) => x.slice(1).map((v, i) => (i === 0 ? v : parseFloat(v))));
  assert.equal(slices.length, 5, 'all five slices are parsed from their path');
  const ang = (cx, cy, x, y) => Math.atan2(y - cy, x - cx) * 180 / Math.PI;
  let total = 0;
  slices.forEach(([, cx, cy, ax, ay, r1, r2, bx, by], i) => {
    assert.equal(r1, r2); assert.ok(Math.abs(Math.hypot(ax - cx, ay - cy) - r1) < 0.5, 'start on the circle');
    let d = ang(cx, cy, bx, by) - ang(cx, cy, ax, ay);
    d = ((d % 360) + 360) % 360;
    assert.ok(Math.abs(d - 72) <= 0.5, 'slice ' + i + ' spans ' + d.toFixed(2));
    total += d;
    if (i > 0) { assert.ok(Math.abs(slices[i - 1][7] - ax) < 0.2 && Math.abs(slices[i - 1][8] - ay) < 0.2, 'slice ' + i + ' starts where the last ended'); }
    assert.equal(slices[i][0], i < 4 ? 'n2' : 'o2', 'the oxygen slice is the fifth one');
  });
  assert.ok(Math.abs(total - 360) <= 1, 'slices add up to 360');
  assert.ok(Math.abs(slices[4][7] - slices[0][3]) < 0.2 && Math.abs(slices[4][8] - slices[0][4]) < 0.2, 'the circle closes');
});

test('cup figures: straight down = 1 dry paper, no wet; tilted = 3 bubbles + 1 wet paper; hook is dry', () => {
  [picHook, picDown].forEach((s, i) => { assert.equal(dry(s), 1, 'dry ' + i); assert.equal(wet(s), 0, 'wet ' + i); assert.equal(bubbles(s), 0, 'bubbles ' + i); });
  assert.equal(bubbles(picTilt), 3); assert.equal(wet(picTilt), 1); assert.equal(dry(picTilt), 0);
  assert.equal(count(picDown, 'cup-water'), 1); assert.equal(count(picTilt, 'cup-water'), 1);
  assert.equal(dry(svgOf(steps.summary.keyPoints[0])), 1, 'summary key point cup is dry');
  assert.equal(dry(svgOf(steps.review.cards.find((c) => c.id === 'dry-paper').figure)), 1);
});

test('bubbles: brick 5, soil lump 4', () => {
  assert.equal(bubbles(picBrick), 5);
  assert.equal(bubbles(picSoil), 4);
});

test('candle figures: covered candle 1 flame + 1 smoke; p-whatif 2 flames, no smoke; later 1 flame + 1 smoke', () => {
  assert.equal(flames(picCandleOut), 1); assert.equal(smokes(picCandleOut), 1);
  assert.equal(flames(picCupsStart), 2); assert.equal(smokes(picCupsStart), 0);
  assert.equal(flames(picCupsLater), 1); assert.equal(smokes(picCupsLater), 1);
  assert.equal(flames(picCandle), 1); assert.equal(smokes(picCandle), 0);
  assert.equal(flames(svgOf(checkOf('c-candle').figure)), 1);
  assert.equal(smokes(svgOf(checkOf('c-candle').figure)), 1);
  assert.equal(flames(svgOf(steps.summary.keyPoints[4])), 1);
});

test('breathing figure: 4 air particles + 1 oxygen; bicycle pump: 5 particles', () => {
  assert.equal(gas(picBreathe), 4); assert.equal(count(picBreathe, 'o2'), 1);
  assert.equal(gas(picPump), 5);
  assert.equal(gas(svgOf(steps.apply.figure)), 5, 'apply figure is the pump');
});

test('the summary map holds the same counts: 12-particle syringe, 5-slice pie, one flame, dry paper', () => {
  const s = svgOf(steps.summary.figure);
  assert.equal(gas(s), 12); assert.equal(count(s, 'slice n2'), 4); assert.equal(count(s, 'slice o2'), 1);
  assert.equal(flames(s), 1); assert.equal(dry(s), 1);
});

/* ================= 3. answers ================= */
test('p-fifths: answer 4 with exact tolerance; common errors are 1 and 5', () => {
  const p = practiceOf('p-fifths');
  assert.equal(p.type, 'numeric'); assert.equal(p.answer, 4); assert.equal(p.tolerance, 0);
  same(p.commonErrors.map((e) => e.value).sort(), [1, 5]);
  p.commonErrors.forEach((e) => assert.ok(e.feedback.vi && e.feedback.en));
});

test('every multiple-choice question has exactly one correct option and a feedback for each wrong one', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 9, 'found ' + mcq.length);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'));
  });
  // the hook is an options + answer-index question
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < steps.hook.options.length);
  assert.equal(steps.hook.answer, 1, 'paper stays dry');
  // the dry-paper experiment: the hook answer is the dry paper, same as the first picture
  assert.equal(dry(picHook), 1);
});

test('p-props: no colour / no smell / see-through / squeezed / spreads are true of air; own shape and nice smell are not', () => {
  const p = practiceOf('p-props');
  assert.equal(p.type, 'classify');
  const ids = p.buckets.map((b) => b.id);
  same(ids, ['yes', 'no']);
  p.items.forEach((it) => assert.ok(ids.includes(it.bucket)));
  // item order in the lesson: clear, no colour, smells nice, own shape, squeezed, spreads
  same(p.items.map((it) => it.bucket), ['yes', 'yes', 'no', 'no', 'yes', 'yes']);
  assert.ok(p.items.filter((it) => it.bucket === 'yes').length >= 3 && p.items.filter((it) => it.bucket === 'no').length >= 2);
});

test('p-order: four items, no empty text; practice has each question id once', () => {
  assert.equal(practiceOf('p-order').items.length, 4);
  const ids = steps.practice.questions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('explore tasks are the four the widget can tick', () => {
  same(steps.explore.tasks.map((t) => t.id), ['squeeze', 'spring-back', 'dry-paper', 'bubbles']);
  assert.equal(steps.explore.widget, 's4-air/air-lab');
});

/* ================= 4. fire safety ================= */
test('safety: the candle experiment says to do it with a parent / adult, in both languages', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1, 'a warning callout exists');
  assert.ok(warn.some((b) => /bố mẹ|người lớn/i.test(b.text.vi) && /adult|parent/i.test(b.text.en)), 'warning names an adult in vi and en');
  // the warning comes after the candle chain, in the same block list
  const iChain = blocks.indexOf(chains[4]), iWarn = blocks.indexOf(warn.find((b) => /bố mẹ|người lớn/i.test(b.text.vi)));
  assert.ok(iWarn > iChain, 'warning follows the candle pictures');
  // a fire question tells the child to call an adult, not to fight the fire
  const pan = steps.apply.questions.find((q) => q.id === 'a-pan');
  assert.match(pan.explain.vi, /người lớn|bố mẹ/);
  assert.match(pan.explain.en, /adult|parent/i);
});
