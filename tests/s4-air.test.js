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
const picSyrTwo = svgOf(checkOf('c-syringe').figure);
const picOutTimes = svgOf(practiceOf('p-whatif').figure);

test('the lesson validates and has the expected chains', () => {
  assert.equal(lesson.version, 4);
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
  const lifted = m.cupStep(down, 'lift');
  same(lifted, { pos: 'up', wet: false });
  same(s0, { pos: 'up', wet: false });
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
test('every syringe has exactly 12 gas circles (at 10 ml, 5 ml, after letting go); c-syringe draws two of them, 8 ml and 5 ml', () => {
  assert.equal(gas(picSyrTwo), 24); assert.equal(bubbles(picSyrTwo) + flames(picSyrTwo), 0);
  [8, 5].forEach((v) => assert.ok(picSyrTwo.includes(m.syringeSvg(v)) && picSyrTwo.includes('>' + v + ' ml<'), v + ' ml syringe and its label'));
  assert.ok(picSyrTwo.indexOf(m.syringeSvg(8)) < picSyrTwo.indexOf('>8 ml<') && picSyrTwo.indexOf('>8 ml<') < picSyrTwo.indexOf(m.syringeSvg(5)) && picSyrTwo.indexOf(m.syringeSvg(5)) < picSyrTwo.indexOf('>5 ml<'), 'each label belongs to its syringe');
  [picSyr10, picSyr5, picSyrBack].forEach((s, i) => {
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

test('candle figures: covered candle 1 flame + 1 smoke; p-whatif two candles gone out, no cup; later 1 flame + 1 smoke', () => {
  assert.equal(flames(picCandleOut), 1); assert.equal(smokes(picCandleOut), 1);
  assert.equal(flames(picOutTimes), 0); assert.equal(smokes(picOutTimes), 2);
  assert.ok(!picOutTimes.includes('fill-opacity'), 'no cup is drawn: its size is the question');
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
test('p-fifths: a fifth of the 20 litres in the prompt; common errors are the nitrogen (16) and the number of parts (5)', () => {
  const p = practiceOf('p-fifths');
  assert.equal(p.type, 'numeric'); assert.equal(p.answer, 4); assert.equal(p.tolerance, 0);
  const litres = [p.prompt.vi, p.prompt.en].map((s) => +s.match(/\d+/)[0]);
  same(litres, [20, 20]); assert.equal(p.answer, litres[0] / 5);
  same(p.unit, { vi: 'lít', en: 'litres' });
  same(p.commonErrors.map((e) => e.value), [litres[0] * 4 / 5, 5]);
  assert.ok(p.explain.vi.includes('20 : 5 = 4') && p.explain.en.includes('20 ÷ 5 = 4'));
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
  assert.ok(Number.isInteger(steps.hook.answer) && steps.hook.answer >= 0 && steps.hook.answer < steps.hook.options.length);
  assert.equal(steps.hook.answer, 1, 'paper stays dry');
  assert.equal(dry(picHook), 1);
});

test('p-props: no colour / no smell / see-through / squeezed / spreads are true of air; own shape and nice smell are not', () => {
  const p = practiceOf('p-props');
  assert.equal(p.type, 'classify');
  const ids = p.buckets.map((b) => b.id);
  same(ids, ['yes', 'no']);
  p.items.forEach((it) => assert.ok(ids.includes(it.bucket)));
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

/** Correct place of every multiple-choice question; it must never move. */
function places(want) {
  const qs = blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(steps.practice.questions, steps.apply.questions).filter((q) => q.type === 'mcq');
  same(qs.map((q) => [q.id, q.options.findIndex((o) => o.correct === true)]), want);
  qs.forEach((q) => assert.ok(q.prompt.vi.split(/\s+/).length <= 31, q.id + ' prompt is short'));
}
const optionTexts = (q, lang) => q.options.map((o) => o.text[lang]).join(' | ');
/** Everything read or seen before question `id` in one language: texts, alts and the labels in the figures. */
function before(id, lang) {
  const out = [];
  let stop = false;
  (function walk(v) {
    if (stop || !v || typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.values(v).forEach((c) => { if (typeof c === 'string' && c.startsWith('<svg')) out.push(...[...c.matchAll(/<text([^>]*)>([^<]*)</g)].filter((t) => !new RegExp('class="' + (lang === 'vi' ? 'en' : 'vi') + '"').test(t[1])).map((t) => t[2])); else walk(c); });
  })(steps);
  assert.ok(stop, id + ' found');
  return out.join('\n').toLowerCase();
}
/** The correct option is not printed word for word before its question. */
function notPrinted(ids) {
  const all = blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(steps.practice.questions, steps.apply.questions);
  ids.forEach((id) => ['vi', 'en'].forEach((lang) => assert.ok(!before(id, lang).includes(all.find((q) => q.id === id).options.find((o) => o.correct).text[lang].toLowerCase()), id + ' ' + lang)));
}

test('correct options keep their place and are not printed earlier', () => {
  places([['c-soil', 0], ['c-syringe', 0], ['c-candle', 0], ['p-error', 0], ['p-whatif', 0], ['p-pull', 0], ['p-bag', 0], ['a-tyre', 0], ['a-pan', 0], ['a-smell', 0]]);
  notPrinted(['c-syringe', 'c-candle', 'p-error', 'p-whatif', 'p-pull', 'a-tyre', 'a-pan', 'a-smell']);
});

test('p-whatif: the longer burning time belongs to the cup named in the correct option', () => {
  const q = practiceOf('p-whatif');
  const secs = [q.figure.alt.vi, q.figure.alt.en].map((s) => s.match(/\d+/g).map(Number));
  same(secs[0], secs[1]);
  const [a, b] = secs[0], big = b > a ? 'B' : 'A', right = q.options.find((o) => o.correct).text;
  assert.ok(right.vi.startsWith('Cốc ' + big) && right.en.startsWith('Cup ' + big));
  same([...picOutTimes.matchAll(/>(\d+) giây</g)].map((x) => +x[1]), [a, b]);
  same([...picOutTimes.matchAll(/>(\d+) seconds</g)].map((x) => +x[1]), [a, b]);
});

test('a-smell: nothing before it says whose smell it is; no percent anywhere', () => {
  assert.doesNotMatch(before('a-smell', 'vi'), /mùi (thơm )?(là )?(của )?(bánh|hoa)/);
  assert.doesNotMatch(before('a-smell', 'en'), /smells? (of|come|from)|bread|cake/);
  assert.doesNotMatch(JSON.stringify(steps), /%/);
});

/* ================= 4. fire safety ================= */
test('safety: the candle experiment says to do it with a parent / adult, in both languages', () => {
  const warn = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warn.length >= 1, 'a warning callout exists');
  assert.ok(warn.some((b) => /bố mẹ|người lớn/i.test(b.text.vi) && /adult|parent/i.test(b.text.en)), 'warning names an adult in vi and en');
  const iChain = blocks.indexOf(chains[4]), iWarn = blocks.indexOf(warn.find((b) => /bố mẹ|người lớn/i.test(b.text.vi)));
  assert.ok(iWarn > iChain, 'warning follows the candle pictures');
  const pan = steps.apply.questions.find((q) => q.id === 'a-pan');
  assert.match(pan.explain.vi, /người lớn|bố mẹ/);
  assert.match(pan.explain.en, /adult|parent/i);
  assert.match(pan.explain.vi, /không dội nước/i);
  assert.match(pan.explain.en, /never pour water/i);
});

/* ================= 5. Rule 91 on EVERY figure and the main widget states: width <= 400; VI >= 21, EN >= 18; text width 0.55 x size x
 * characters; 2 px from all four canvas edges; nested translate / scale / rotate measured; VI-EN lines >= 1.1 x size apart; no two labels on
 * top of each other in VI, EN or VI+EN mode; text that is the same in both languages carries no vi/en class (or it disappears in one mode);
 * no text over a drawn stroke or shape edge unless a filled shape painted later sits behind it ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const put = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function shifted(m, tag, where) {
  for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const v = t[2].trim().split(/[\s,]+/).map(Number);
    if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
    else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
    else if (t[1] === 'rotate') { const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -x, -y]); }
    else assert.fail(where + ': transform ' + t[1] + ' is not measured');
  }
  return m;
}
/** Points about every 2 px along a path: M L H V C Q T A Z, absolute and relative (an arc is followed by its real circle). */
function pathPoints(d, where) {
  const out = [], tok = d.match(/[a-zA-Z]|-?(?:\d*\.)?\d+/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, qx = 0, qy = 0;
  const n = () => { const v = parseFloat(tok[i++]); assert.ok(Number.isFinite(v), where + ': bad path ' + d); return v; };
  const curve = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 0; j <= k; j++) out.push(f(j / k)); };
  const line = (X, Y) => { const a = x, b = y; curve((t) => [a + (X - a) * t, b + (Y - b) * t], Math.hypot(X - a, Y - b)); x = X; y = Y; };
  while (i < tok.length) {
    if (/[a-zA-Z]/.test(tok[i])) c = tok[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { x = sx = ox + n(); y = sy = oy + n(); c = rel ? 'l' : 'L'; }
    else if (C === 'L') { const X = ox + n(); line(X, oy + n()); }
    else if (C === 'H') line(ox + n(), y);
    else if (C === 'V') line(x, oy + n());
    else if (C === 'Z') line(sx, sy);
    else if (C === 'C') {
      const p = [n() + ox, n() + oy, n() + ox, n() + oy, n() + ox, n() + oy], a = x, b = y;
      curve((t) => { const u = 1 - t; return [u * u * u * a + 3 * u * u * t * p[0] + 3 * u * t * t * p[2] + t * t * t * p[4], u * u * u * b + 3 * u * u * t * p[1] + 3 * u * t * t * p[3] + t * t * t * p[5]]; },
        Math.hypot(p[0] - a, p[1] - b) + Math.hypot(p[2] - p[0], p[3] - p[1]) + Math.hypot(p[4] - p[2], p[5] - p[3]));
      x = p[4]; y = p[5];
    } else if (C === 'Q' || C === 'T') {
      if (C === 'Q') { qx = ox + n(); qy = oy + n(); } else { qx = 2 * x - qx; qy = 2 * y - qy; }
      const X = ox + n(), Y = oy + n(), a = x, b = y, u1 = qx, v1 = qy;
      curve((t) => { const u = 1 - t; return [u * u * a + 2 * u * t * u1 + t * t * X, u * u * b + 2 * u * t * v1 + t * t * Y]; }, Math.hypot(u1 - a, v1 - b) + Math.hypot(X - u1, Y - v1));
      x = X; y = Y;
    } else if (C === 'A') {
      const r = n(), r2 = n(); n(); const large = n(), sweep = n(), X = ox + n(), Y = oy + n(), h = Math.hypot(X - x, Y - y) / 2;
      assert.equal(r, r2, where + ': only circular arcs are measured');
      const R = Math.max(r, h), k = Math.sqrt(Math.max(0, R * R - h * h)) * (large === sweep ? -1 : 1) / (h * 2 || 1);
      const cx = (x + X) / 2 - (Y - y) * k, cy = (y + Y) / 2 + (X - x) * k, a0 = Math.atan2(y - cy, x - cx);
      let da = Math.atan2(Y - cy, X - cx) - a0;
      if (sweep && da < 0) da += 2 * Math.PI; if (!sweep && da > 0) da -= 2 * Math.PI;
      curve((t) => [cx + R * Math.cos(a0 + da * t), cy + R * Math.sin(a0 + da * t)], R * Math.abs(da));
      x = X; y = Y;
    } else assert.fail(where + ': path command ' + c + ' is not measured');
  }
  return out;
}
function outline(kind, tag, where) {
  if (kind === 'line') return pathPoints('M' + num(tag, 'x1', 0) + ',' + num(tag, 'y1', 0) + ' L' + num(tag, 'x2', 0) + ',' + num(tag, 'y2', 0), where);
  if (kind === 'rect') { const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0); return pathPoints('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z', where); }
  if (kind === 'polygon') return pathPoints('M' + attr(tag, 'points').trim() + ' Z', where);
  if (kind === 'path') return pathPoints(attr(tag, 'd'), where);
  const rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
  return Array.from({ length: 90 }, (_, i) => [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 45), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 45)]);
}
/** Every rule-91 defect of one drawing, as a list of messages (empty = fine). */
function rule91(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), bad = [];
  if (!vb) return [where + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], say = (m) => bad.push(where + ': ' + m);
  if (/NaN|undefined/.test(svg)) say('NaN or undefined');
  if (W > 400) say('viewBox width ' + W + ' > 400');
  const shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0, stroke: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return bad.concat(where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shifted(top.m, tok[1], where), bi: (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi, stroke: num(tok[1], 'stroke-width', top.stroke) });
    else if (tok[2]) {
      const m = shifted(top.m, tok[3], where), p = outline(tok[2], tok[3], where).map(([x, y]) => put(m, x, y)), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      const half = (attr(tok[3], 'stroke') || top.stroke ? num(tok[3], 'stroke-width', top.stroke || 1) : 0) / 2 * Math.hypot(m[0], m[1]);
      shapes.push({ order, half, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: ['rect', 'circle'].includes(tok[2]) && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], m = shifted(top.m, a, where), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      if (/<tspan/.test(tok[5]) || Math.abs(m[1]) + Math.abs(m[2]) > 1e-6) { say('text is not measured "' + txt + '"'); continue; }
      const cls = (attr(a, 'class') || '').split(' '), fs = m[0] * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, [x, y] = put(m, num(a, 'x', 0), num(a, 'y', 0));
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, order });
    }
  }
  if (stack.length !== 1) say('missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v || !e) { say('bi-svg group without both languages'); continue; }
    if (v.txt.toLowerCase() === e.txt.toLowerCase()) say('same text twice "' + v.txt + '"');
    if (e.y - v.y < 1.1 * v.fs - 1e-6) say('VI-EN gap "' + e.txt + '"');
  }
  texts.forEach((t) => {
    const name = '"' + t.txt + '"';
    if (t.fs < (t.en ? 18 : 21) - 1e-6) say('font-size ' + t.fs + ' ' + name);
    if ((t.vi || t.en) && !t.bi) say('hidden in one language ' + name);
    if (!t.vi && !t.en && !/^(?:[\d\s.,?:/°C-]+|[A-Z]|\d+ ml|(?:\d\/\d )?(?:nitrogen|oxygen))$/.test(t.txt)) say('no vi/en class ' + name);
    if (t.en && VN.test(t.txt)) say('Vietnamese in EN ' + name);
    if (t.l < 2) say('left overflow ' + name);
    if (t.r > W - 2) say('right overflow ' + name);
    if (t.t < 2) say('top overflow ' + name);
    if (t.b > H - 2) say('bottom overflow ' + name);
    const back = Math.max(0, ...shapes.filter((s) => s.order < t.order && s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && !(s.kind === 'rect' && s.r - s.l >= W - 1) && s.p.some(([x, y]) => x > t.l + 1 - s.half && x < t.r - 1 + s.half && y > t.t + 1 - s.half && y < t.b - 1 + s.half));
    if (hit) say('text over a drawn ' + hit.kind + ' ' + name);
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const k of Object.keys(modes)) {
    const on = texts.filter(modes[k]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => { if (!(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1)) say('(' + k + ') label overlap "' + a.txt + '" x "' + b.txt + '"'); }));
  }
  return bad;
}
function allSvgs(root) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) { if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k)); }
  })(root, 'steps');
  return figs;
}

test('Rule 91: every figure of the lesson and the main widget states', () => {
  const figs = allSvgs(steps);
  assert.ok(figs.length >= 20, 'found ' + figs.length);
  const frame = (h, inner) => '<svg viewBox="0 0 400 ' + h + '">' + inner + '</svg>';
  for (let v = 4; v <= 14; v++) figs.push(['widget syringe ' + v, frame(130, '<g transform="translate(0 65)">' + m.syringeSvg(v) + '</g>')]);
  [['up', false], ['up', true], ['down', false], ['tilt', true]].forEach(([pos, w]) => figs.push(['widget cup ' + pos + ' ' + w, frame(280, m.cupScene(pos, w, pos === 'up'))]));
  same(figs.flatMap(([where, svg]) => rule91(svg, where)), []);
});

test('Rule 91 checker catches each kind of defect', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  same(rule91(svg('<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos'), []);
  same(rule91(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '?')), 'pos'), []);
  const bad = (s, re) => { const got = rule91(s, 'neg'); assert.ok(got.some((x) => re.test(x)), re + ' not in ' + JSON.stringify(got)); };
  bad(svg(text(15, 56, '1234')), /left overflow/);
  bad(svg(text(385, 56, '1234')), /right overflow/);
  bad(svg(text(200, 14, '1234')), /top overflow/);
  bad(svg(text(200, 117, '1234')), /bottom overflow/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /right overflow/);
  bad(svg('<g transform="translate(0 -40)">' + text(200, 50, '1234') + '</g>'), /top overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(pair(18, 65, 'oxygen', 'oxygen')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10 ml</text>'), /hidden in one language/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10 ml</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(pair(18, 65, 'Nước', 'Nước đá')), /Vietnamese in EN/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\) label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\) label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\) label overlap/);
  bad(svg(text(200, 56, '1234') + '<path d="M150,50 q50,-10 100,0"/>'), /over a drawn path/);
  bad(svg('<circle cx="200" cy="4" r="40" stroke="#000" stroke-width="12"/>' + text(200, 62, '1234')), /over a drawn circle/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
});
