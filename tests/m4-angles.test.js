/* Pure model, drawn angles (measured from the SVG coordinates) and answer consistency for the m4-angles lesson.
 * No Vietnamese wording is checked here: only numbers, structure and answers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-angles'] });
const m = KL.widgets['m4-angles/angle-lab'].model;
const lesson = KL.lessons['m4-angles'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chains = () => blocks.filter((b) => b.type === 'chain');
/* arrays made inside the vm context are from another realm: compare them as plain JSON */
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const KINDS = ['acute', 'right', 'obtuse', 'straight'];

/* ---- measuring a drawing ---- */
function groups(svg) {
  const out = [];
  const re = /<g class="(ang|fan)" data-deg="([^"]*)">([\s\S]*?)<\/g>/g;
  let g;
  while ((g = re.exec(svg))) {
    const sides = (g[3].match(/<line[^>]*class="side"[^>]*>/g) || []).map((l) => {
      const n = (k) => parseFloat(l.match(new RegExp(' ' + k + '="([^"]*)"'))[1]);
      return { x1: n('x1'), y1: n('y1'), x2: n('x2'), y2: n('y2') };
    });
    out.push({ cls: g[1], deg: parseFloat(g[2]), sides });
  }
  return out;
}
const dir = (s) => Math.atan2(-(s.y2 - s.y1), s.x2 - s.x1) * 180 / Math.PI;   // maths angle, y points down on screen
const len = (s) => Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
function opening(g) {
  let d = Math.abs(dir(g.sides[0]) - dir(g.sides[1])) % 360;
  if (d > 180) d = 360 - d;
  return d;
}
/** All drawn angles of a figure; each must be well formed and measure its data-deg. */
function measured(figure, name) {
  assert.equal(typeof figure?.svg, 'string', name + ' has an SVG');
  const gs = groups(figure.svg);
  gs.forEach((g, i) => {
    const label = name + ' #' + (i + 1) + ' (' + g.deg + ')';
    assert.equal(g.sides.length, 2, label + ' has two sides');
    assert.ok(Math.hypot(g.sides[0].x1 - g.sides[1].x1, g.sides[0].y1 - g.sides[1].y1) < 0.05, label + ' sides start at the same vertex');
    assert.ok(len(g.sides[0]) > 5 && len(g.sides[1]) > 5, label + ' sides have length');
    assert.ok(Math.abs(opening(g) - g.deg) <= 0.5, label + ' measures ' + opening(g).toFixed(2) + ' but says ' + g.deg);
  });
  return gs;
}
const degs = (gs) => gs.map((g) => g.deg);
const up = (s) => Math.abs(s.x2 - s.x1) < 0.2 && s.y2 < s.y1;
const flat = (s, side) => Math.abs(s.y2 - s.y1) < 0.2 && (side === 'left' ? s.x2 < s.x1 : s.x2 > s.x1);

/* ================= 1. the pure model ================= */
test('kind: boundaries 0, 1, 89, 90, 91, 179, 180, 181 and negatives', () => {
  const expected = [[0, null], [0.5, 'acute'], [1, 'acute'], [45, 'acute'], [89, 'acute'], [89.9, 'acute'], [90, 'right'], [90.1, 'obtuse'], [91, 'obtuse'],
    [135, 'obtuse'], [179, 'obtuse'], [179.9, 'obtuse'], [180, 'straight'], [181, null], [360, null], [-1, null], [-90, null], [-180, null]];
  for (const [deg, kind] of expected) assert.equal(m.kind(deg), kind, deg + ' degrees');
  [NaN, undefined, null, '60', {}, Infinity, -Infinity].forEach((bad) => assert.equal(m.kind(bad), null, String(bad)));
});

test('kind: every whole degree 1..180 has exactly the kind the definition gives', () => {
  for (let d = 1; d <= 180; d++) {
    const want = d < 90 ? 'acute' : d === 90 ? 'right' : d < 180 ? 'obtuse' : 'straight';
    assert.equal(m.kind(d), want, String(d));
  }
  assert.equal([...Array(180)].filter((_, i) => m.kind(i + 1) === 'right').length, 1, 'only one right angle');
  assert.equal([...Array(180)].filter((_, i) => m.kind(i + 1) === 'straight').length, 1, 'only one straight angle');
});

test('name: all four kinds have bilingual names, unknown kinds give null, results are copies', () => {
  const seen = new Set();
  for (const k of KINDS) {
    const n = m.name(k);
    assert.ok(n && typeof n.vi === 'string' && n.vi.length > 0 && typeof n.en === 'string' && n.en.length > 0, k);
    seen.add(n.vi);
    n.vi = 'changed';
    assert.notEqual(m.name(k).vi, 'changed', k + ' name is a copy');
  }
  assert.equal(seen.size, 4, 'four different Vietnamese names');
  [null, undefined, 'reflex', '', 60].forEach((k) => assert.equal(m.name(k), null, String(k)));
});

test('read: null outside 0 < deg <= 180; otherwise it carries the size and the name of its kind', () => {
  [0, -1, -90, 181, 360, NaN, undefined, '60'].forEach((d) => assert.equal(m.read(d), null, String(d)));
  for (let d = 1; d <= 180; d++) {
    const r = m.read(d), nm = m.name(m.kind(d));
    assert.ok(r.vi.includes(d + '°') && r.en.includes(d + '°'), 'size in ' + d);
    assert.ok(r.vi.includes(nm.vi), 'Vietnamese name in ' + d);
    assert.ok(r.en.includes(nm.en), 'English name in ' + d);
  }
  assert.notEqual(m.read(89).vi, m.read(90).vi);
  assert.notEqual(m.read(90).vi, m.read(91).vi);
});

test('turn: moves by delta and stays between 1 and 180', () => {
  assert.equal(m.MIN, 1); assert.equal(m.MAX, 180);
  assert.equal(m.turn(40, 5), 45); assert.equal(m.turn(40, -10), 30); assert.equal(m.turn(40, 0), 40);
  assert.equal(m.turn(89, 1), 90); assert.equal(m.turn(90, 1), 91); assert.equal(m.turn(91, -1), 90);
  assert.equal(m.turn(2, -10), 1, 'cannot close below 1');
  assert.equal(m.turn(1, -1), 1); assert.equal(m.turn(1, 1), 2);
  assert.equal(m.turn(179, 1), 180); assert.equal(m.turn(180, 1), 180); assert.equal(m.turn(175, 10), 180, 'cannot open above 180');
  for (let d = 1; d <= 180; d++) for (const dl of [-10, -5, -1, 1, 5, 10]) {
    const t = m.turn(d, dl);
    assert.ok(t >= 1 && t <= 180 && Number.isInteger(t), d + ' turn ' + dl);
    assert.notEqual(m.kind(t), null);
  }
  // pressing + from 1 reaches the straight angle and stops there
  let d = 1, steps10 = 0;
  while (d < 180) { d = m.turn(d, 10); steps10++; assert.ok(steps10 < 30); }
  assert.equal(d, 180);
});

test('otherRing: the wrong-ring reading is 180 - deg and the two rings sum to 180', () => {
  assert.equal(m.otherRing(60), 120); assert.equal(m.otherRing(120), 60); assert.equal(m.otherRing(30), 150);
  assert.equal(m.otherRing(90), 90, 'at 90 both rings agree');
  assert.equal(m.otherRing(0), 180); assert.equal(m.otherRing(180), 0); assert.equal(m.otherRing(1), 179); assert.equal(m.otherRing(179), 1);
  for (let d = 0; d <= 180; d++) {
    assert.equal(d + m.otherRing(d), 180, String(d));
    assert.equal(m.otherRing(m.otherRing(d)), d, 'reading the wrong ring twice is right again');
  }
  for (let d = 1; d < 90; d++) assert.equal(m.kind(m.otherRing(d)), 'obtuse', 'an acute angle read on the wrong ring looks obtuse: ' + d);
});

test('the drawing kit measures what it says for every whole degree', () => {
  for (let d = 1; d <= 180; d++) {
    const [g] = groups(m.angleSvg(100, 150, 0, d, { len: 120 }));
    assert.equal(g.cls, 'ang'); assert.equal(g.deg, d);
    assert.ok(Math.abs(opening(g) - d) <= 0.5, d + ' measured ' + opening(g));
  }
  // an angle not starting at 0 keeps its opening, and the two sides may differ in length
  const [h] = groups(m.angleSvg(50, 160, 30, 130, { len: 140, len2: 70 }));
  assert.equal(h.deg, 100); assert.ok(Math.abs(opening(h) - 100) <= 0.5);
  assert.ok(Math.abs(len(h.sides[0]) - 140) <= 0.5 && Math.abs(len(h.sides[1]) - 70) <= 0.5);
});

/* ================= 2. the drawings ================= */
test('hook: two fans of different radius (140 and 70) both open 100 degrees, so the answer is "equal" (index 2)', () => {
  const gs = measured(steps.hook.figure, 'hook');
  assert.equal(gs.length, 2);
  gs.forEach((g) => { assert.equal(g.cls, 'fan'); assert.equal(g.deg, 100); });
  const radii = gs.map((g) => Math.round(len(g.sides[0]))).sort((a, b) => b - a);
  same(radii, [140, 70]);
  gs.forEach((g) => assert.ok(Math.abs(len(g.sides[0]) - len(g.sides[1])) < 0.5, 'both ribs of a fan are as long as its radius'));
  assert.equal(gs[0].deg, gs[1].deg, 'equal angles');
  assert.equal(steps.hook.answer, 2);
  assert.equal(steps.hook.options.length, 3);
});

test('why chain 1: an angle of 45, fans of 30/90/150, two 40 degree angles with sides 175 and 80', () => {
  const chain = chains().find((c) => c.items.some((i) => groups(i.svg).length && groups(i.svg).every((g) => g.deg === 45)));
  assert.ok(chain, 'chain with the 45 degree angle');
  const [one, fans, sides] = chain.items;
  const a = measured(one, 'angle');
  same(degs(a), [45]);
  assert.equal(a[0].cls, 'ang');

  const f = measured(fans, 'fans');
  same(degs(f), [30, 90, 150]);
  f.forEach((g) => assert.equal(g.cls, 'fan'));
  const r = len(f[0].sides[0]);
  f.forEach((g) => assert.ok(Math.abs(len(g.sides[0]) - r) < 0.5 && Math.abs(len(g.sides[1]) - r) < 0.5, 'same fan, same ribs'));

  const s = measured(sides, 'two 40 degree angles');
  same(degs(s), [40, 40]);
  same(s.map((g) => Math.round(len(g.sides[0]))), [175, 80]);
  assert.ok(Math.abs(len(s[0].sides[0]) - len(s[0].sides[1])) < 0.5 && Math.abs(len(s[1].sides[0]) - len(s[1].sides[1])) < 0.5, 'each angle has two equal sides');
});

test('c-sides: P is 30 with long sides, Q is 60 with short sides, so Q is bigger and is the correct answer', () => {
  const q = checkOf('c-sides');
  const gs = measured(q.figure, 'c-sides');
  same(degs(gs), [30, 60]);
  const [P, Q] = gs;
  assert.ok(len(P.sides[0]) > len(Q.sides[0]), 'P has the longer sides');
  assert.ok(Q.deg > P.deg, 'Q is the bigger angle');
  assert.equal(q.options.length, 3);
  same(q.options.map((o) => !!o.correct), [false, true, false], 'option 1 (Q bigger) is correct');
});

test('why chain 4 (protractor): the 60 degree angle is read on the inner ring; the outer ring would wrongly say 120', () => {
  const chain = chains().find((c) => c.items.length === 4 && c.items.every((i) => /class="protractor"/.test(i.svg)));
  assert.ok(chain, 'the protractor chain');
  chain.items.forEach((it, i) => {
    const gs = measured(it, 'protractor step ' + (i + 1));
    same(degs(gs), [60]);
    assert.ok(flat(gs[0].sides[0], 'right'), 'OA lies on the 0 of the inner ring (to the right)');
    assert.equal(m.kind(gs[0].deg), 'acute');
  });
  const has = (it, cls) => new RegExp('class="' + cls + '"').test(it.svg);
  assert.ok(!has(chain.items[0], 'mark-inner') && !has(chain.items[0], 'mark-outer'), 'no number circled yet');
  assert.ok(has(chain.items[1], 'mark-inner'), 'the 60 on the inner ring is circled');
  assert.ok(has(chain.items[3], 'mark-outer') && has(chain.items[3], 'mark-inner'), 'both rings circled in the wrong-ring step');
  assert.equal(m.otherRing(60), 120);
  assert.ok(/>120°?</.test(chain.items[3].svg), 'the figure shows the wrong reading 120');
  assert.ok(/>60°</.test(chain.items[2].svg), 'the figure shows 60');
});

test('c-ring: OA is on the left, the angle drawn is 30, and 30 is the correct answer (not 150)', () => {
  const q = checkOf('c-ring');
  const gs = measured(q.figure, 'c-ring');
  same(degs(gs), [30]);
  assert.ok(/class="protractor"/.test(q.figure.svg));
  assert.ok(flat(gs[0].sides[0], 'left') || flat(gs[0].sides[1], 'left'), 'one side lies along the left 0');
  const nums = q.options.map((o) => parseInt(o.text.vi, 10));
  const correct = q.options.findIndex((o) => o.correct);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(nums[correct], 30);
  assert.equal(nums[correct], gs[0].deg);
  assert.equal(nums[1], m.otherRing(30), 'the tempting wrong reading is 180 - 30');
  assert.ok(Number.isNaN(nums[2]), 'the third option is not a number');
});

test('why chain 7 and c-clock: clock hands make 90 at 3, 180 at 6 and 120 at 4 (an obtuse angle)', () => {
  const chain = chains().find((c) => c.items.some((i) => groups(i.svg).some((g) => g.deg === 180 && /<circle/.test(i.svg)) && />12</.test(i.svg)));
  assert.ok(chain, 'the four kinds chain');
  const [three, six, acute, obtuse] = chain.items;
  const g3 = measured(three, 'clock at 3'), g6 = measured(six, 'clock at 6');
  same(degs(g3), [90]); same(degs(g6), [180]);
  assert.ok(g3[0].sides.some(up), 'minute hand on 12 at 3 o\'clock');
  assert.ok(g6[0].sides.some(up), 'minute hand on 12 at 6 o\'clock');
  assert.ok(g6[0].sides[0].y2 > g6[0].sides[0].y1 !== g6[0].sides[1].y2 > g6[0].sides[1].y1, 'the hands at 6 point opposite ways');
  assert.equal(m.kind(90), 'right'); assert.equal(m.kind(180), 'straight');
  same(degs(measured(acute, 'acute example')), [40]);
  same(degs(measured(obtuse, 'obtuse example')), [130]);
  // the acute and obtuse examples are compared with the dashed 90 and 180 only through the kinds
  assert.equal(m.kind(40), 'acute'); assert.equal(m.kind(130), 'obtuse');

  const q = checkOf('c-clock');
  const gs = measured(q.figure, 'c-clock');
  same(degs(gs), [120]);
  assert.ok(gs[0].sides.some(up), 'minute hand on 12 at 4 o\'clock');
  assert.equal(m.kind(gs[0].deg), 'obtuse');
  const optionKinds = ['acute', 'right', 'obtuse', 'straight'];
  assert.equal(q.options.length, 4);
  assert.equal(optionKinds[q.options.findIndex((o) => o.correct)], m.kind(gs[0].deg));
  assert.equal(q.options.filter((o) => o.correct).length, 1);
});

test('summary map: four angles 40, 90, 130, 180, each measured and each of the four kinds exactly once', () => {
  const gs = measured(steps.summary.figure, 'summary');
  same(degs(gs), [40, 90, 130, 180]);
  same(gs.map((g) => m.kind(g.deg)), KINDS);
  // the key points repeat the lesson figures
  const kp = steps.summary.keyPoints.map((k) => degs(measured(k, 'keyPoint')));
  same(kp, [[45], [60], [40, 40], [90], [180], [40, 130]]);
});

test('p-measure: OA on the left, the angle is 120, answer 120 with 60 and 180 as the common mistakes', () => {
  const q = practiceOf('p-measure');
  const gs = measured(q.figure, 'p-measure');
  same(degs(gs), [120]);
  assert.ok(flat(gs[0].sides[1], 'left') || flat(gs[0].sides[0], 'left'), 'one side lies along the left 0');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 120); assert.equal(q.answer, gs[0].deg);
  assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [60, 180]);
  assert.equal(m.otherRing(q.answer), 60, 'the wrong-ring reading is one of the common errors');
  assert.equal(q.commonErrors.filter((e) => e.value === m.otherRing(q.answer)).length, 1);
  assert.ok(!q.commonErrors.some((e) => e.value === q.answer));
});

test('p-error: OA is at 20 and OB at 90 on the inner ring, so the drawn angle is 70, not the 90 Nam says', () => {
  const q = practiceOf('p-error');
  const gs = measured(q.figure, 'p-error');
  same(degs(gs), [90 - 20]);
  const marks = gs[0].sides.map((s) => Math.round(dir(s) * 10) / 10);
  same(marks, [20, 90], 'the two sides point at 20 and 90 of the inner ring');
  assert.ok(/class="protractor"/.test(q.figure.svg));
  gs[0].sides.forEach((s) => {
    assert.ok(Math.hypot(s.x1 - 200, s.y1 - 190) < 0.05, 'the vertex is on the centre of the protractor');
    assert.ok(len(s) > 150, 'the side reaches past the scale');
  });
  assert.ok(!gs[0].sides.some((s) => flat(s, 'left') || flat(s, 'right')), 'no side lies on a 0 mark');
  assert.equal(m.otherRing(90), 90, 'at 90 both rings agree, so Nam did not mix up the rings');
  assert.equal(Math.abs(m.otherRing(20) - m.otherRing(90)), 70, 'the outer ring gives the same size');
  for (const lang of ['vi', 'en']) {
    for (const n of [20, 90]) assert.ok(q.prompt[lang].includes(String(n)) && q.figure.alt[lang].includes(String(n)), lang + ' gives ' + n);
    assert.doesNotMatch(q.prompt[lang] + q.figure.alt[lang] + q.options.map((o) => o.text[lang]).join(' '), /70/, 'the size is not given away');
    assert.match(q.explain[lang], /90 − 20 = 70/);
  }
  assert.doesNotMatch(q.figure.svg, />70°?</);
  same(q.options.map((o) => !!o.correct), [true, false, false]);
});

test('p-whatif keeps 40: turning the paper leaves the angle unchanged; 140 is the other ring, the third says less than 40', () => {
  const q = practiceOf('p-whatif');
  same(q.options.map((o) => !!o.correct), [true, false, false]);
  const degIn = (o) => ['vi', 'en'].map((l) => Number(o.text[l].match(/(\d+)°/)[1]));
  same(q.options.map(degIn), [[40, 40], [m.otherRing(40), m.otherRing(40)], [40, 40]]);
  assert.match(q.options[2].text.en, /^Under 40°/);
  assert.doesNotMatch(q.options[0].text.en, /under|less/i);
  assert.match(q.prompt.vi, /40/);
});

test('a-book is a straight angle (180), a-laptop is drawn at 115 (obtuse), a-corner is 90', () => {
  const book = applyOf('a-book'), lap = applyOf('a-laptop'), corner = applyOf('a-corner');
  const b = measured(book.figure, 'a-book'), l = measured(lap.figure, 'a-laptop');
  same(degs(b), [180]); same(degs(l), [115]);
  assert.equal(m.kind(b[0].deg), 'straight'); assert.equal(m.kind(l[0].deg), 'obtuse');
  const kindsOf = { 'a-book': ['straight', 'obtuse', null], 'a-laptop': ['obtuse', 'right', 'acute'] };
  assert.equal(kindsOf['a-book'][book.options.findIndex((o) => o.correct)], m.kind(180));
  assert.equal(kindsOf['a-laptop'][lap.options.findIndex((o) => o.correct)], m.kind(115));
  assert.equal(book.options.filter((o) => o.correct).length, 1);
  assert.equal(lap.options.filter((o) => o.correct).length, 1);
  assert.equal(corner.type, 'numeric');
  assert.equal(corner.answer, 90); assert.equal(corner.tolerance, 0);
  assert.equal(m.kind(corner.answer), 'right');
  assert.ok(!corner.commonErrors.some((e) => e.value === 90));
  same(corner.commonErrors.map((e) => e.value).sort((x, y) => x - y), [45, 180]);
});

test('every drawn angle of the whole lesson is well formed and measures its data-deg', () => {
  const figures = [];
  const walk = (o) => {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') figures.push(o);
    Object.values(o).forEach(walk);
  };
  walk(steps);
  assert.ok(figures.length >= 25, 'many figures: ' + figures.length);
  let drawn = 0;
  figures.forEach((f, i) => { drawn += measured(f, 'figure ' + i).length; });
  assert.ok(drawn >= 30, 'many drawn angles: ' + drawn);
  groups(m.protractorSvg(200, 190, 180)).forEach(() => assert.fail('a bare protractor draws no angle'));
});

/* ================= 3. the answers agree with the model ================= */
test('p-kinds: 35, 89 acute; 90 right; 91, 145 obtuse; 180 straight, and every bucket equals model.kind', () => {
  const q = practiceOf('p-kinds');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), KINDS);
  const nums = q.items.map((it) => parseInt(it.text.vi, 10));
  same(nums, [35, 89, 90, 91, 145, 180]);
  q.items.forEach((it, i) => {
    assert.equal(it.bucket, m.kind(nums[i]), nums[i] + ' degrees');
    assert.ok(q.buckets.some((b) => b.id === it.bucket));
  });
  same(q.items.map((it) => it.bucket), ['acute', 'acute', 'right', 'obtuse', 'obtuse', 'straight']);
  KINDS.forEach((k) => assert.ok(q.items.some((it) => it.bucket === k), 'every bucket gets an item: ' + k));
});

test('p-order: 20 < 75 < right angle < 130 < straight angle, listed from smallest to largest', () => {
  const q = practiceOf('p-order');
  assert.equal(q.type, 'order');
  const values = q.items.map((it) => {
    const mt = it.text.vi.match(/\d+/);
    return mt ? Number(mt[0]) : null;
  });
  same(values.map((v) => v !== null), [true, true, false, true, false], 'right and straight angles are named, not numbered');
  same([values[0], values[1], values[3]], [20, 75, 130]);
  const full = [values[0], values[1], 90, values[3], 180];
  for (let i = 1; i < full.length; i++) assert.ok(full[i - 1] < full[i], full[i - 1] + ' < ' + full[i]);
  assert.equal(m.kind(full[2]), 'right'); assert.equal(m.kind(full[4]), 'straight');
  same(full.map((d) => m.kind(d)), ['acute', 'acute', 'right', 'obtuse', 'straight']);
});

test('p-clock (9 o\'clock) is a right angle; p-straight (two right angles side by side) is a straight angle', () => {
  const nine = practiceOf('p-clock'), six = practiceOf('p-straight');
  same(nine.options.map((o) => !!o.correct), [true, false, false]);
  same(six.options.map((o) => !!o.correct), [true, false, false]);
  assert.equal(m.kind(90 + 90), 'straight');
  const hands = (h) => Math.min(h * 30, 360 - h * 30);
  assert.equal(m.kind(hands(9)), 'right');
  for (const lang of ['vi', 'en']) {
    assert.match(six.options[0].text[lang], /180/);
    assert.ok(!/180/.test(six.options[1].text[lang]) && !/180/.test(six.options[2].text[lang]));
    assert.match(six.explain[lang], /90° \+ 90° = 180°/);
    assert.doesNotMatch(six.prompt[lang], /\d/, 'the child has to know that a set square corner is 90');
  }
});

test('every question of the lesson has a single answer the validator accepts, and numeric answers are whole degrees in range', () => {
  const all = [...steps.practice.questions, ...steps.apply.questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)];
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'unique ids');
  all.filter((q) => q.type === 'mcq').forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  all.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 1 && q.answer <= 180, q.id);
    (q.commonErrors || []).forEach((e) => assert.ok(e.value >= 1 && e.value <= 180 && e.value !== q.answer, q.id + ' error ' + e.value));
  });
  assert.equal(KL.validate && typeof KL.validate.lesson === 'function' ? KL.validate.lesson(lesson).length : 0, 0, 'lesson passes the validator');
});

test('the explore tasks reach the angles the widget reports done: 90 right, past 90 obtuse, 180 straight', () => {
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['right', 'obtuse', 'straight', 'sides']);
  assert.equal(steps.explore.widget, 'm4-angles/angle-lab');
  assert.equal(m.kind(90), 'right'); assert.equal(m.kind(91), 'obtuse'); assert.equal(m.kind(180), 'straight');
  // from the lab's start (40 degrees) the buttons reach each target
  let d = 40;
  while (d < 90) d = m.turn(d, 10);
  assert.equal(d, 90);
  assert.equal(m.kind(m.turn(d, 1)), 'obtuse');
  while (d < 180) d = m.turn(d, 10);
  assert.equal(m.kind(d), 'straight');
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 4 Unit 7 "Angles and Angle Measurement", CC BY 4.0, chỉ lấy ý):
 * m4-ang-whatif-open (bước 5, đổi độ mở của p-measure) và m4-ang-apply-door (bước 6, góc nhọn đời thật). */
test('nguồn mở đợt 3: 120° closed by 30° is a right angle; a cabinet door opened 50° is acute', () => {
  assert.equal(lesson.version, 5);
  const sizes = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].filter((t) => !/class="en"/.test(t[1]))
    .map((t) => +t[1].match(/font-size="([\d.]+)"/)[1]);

  const w = practiceOf('m4-ang-whatif-open');
  assert.equal(w.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(w), pr.findIndex((x) => x.id === 'p-straight') + 1, 'after p-straight');
  assert.ok(pr.length <= 8);
  same(w.options.map((o) => !!o.correct), [true, false, false]);
  assert.equal(m.kind(120 - 30), 'right');
  assert.equal(m.kind(practiceOf('p-measure').answer), 'obtuse', 'p-measure is the 120° the question starts from');
  same(degs(measured(w.figure, 'm4-ang-whatif-open')), [120]);
  assert.doesNotMatch(w.figure.svg, /data-deg="90"|>90°</, 'the new right angle is not drawn');
  assert.match(w.figure.svg, />−30°</);
  sizes(w.figure.svg).forEach((s) => assert.ok(s >= 22, 'font ' + s));

  const d = applyOf('m4-ang-apply-door');
  assert.equal(d.kind, 'real-world');
  const ap = steps.apply.questions;
  assert.equal(ap.indexOf(d), ap.findIndex((x) => x.id === 'a-corner') + 1, 'after a-corner');
  assert.ok(ap.filter((x) => x.type !== 'open').length <= 5);
  same(d.options.map((o) => !!o.correct), [true, false, false]);
  const g = measured(d.figure, 'm4-ang-apply-door');
  same(degs(g), [50]);
  assert.equal(m.kind(g[0].deg), 'acute');
  assert.doesNotMatch(d.figure.svg, /50°|90°|stroke-dasharray/, 'no degrees and no dashed right angle in the picture');
  [d.prompt.vi, d.figure.alt.vi, d.explain.vi, ...d.options.map((o) => o.feedback.vi)].forEach((t) => assert.doesNotMatch(t, /hé/));
  sizes(d.figure.svg).forEach((s) => assert.ok(s >= 22, 'font ' + s));
});

/* ================= Rule 91 on every figure of the lesson and on the widget picture =================
 * One character = 0.55 × font size. Measured with the nested translate/scale of the groups: font size (VI and shared text >= 21, EN >= 18 at
 * width 400), 2 px from the four edges, no two labels on top of each other in VI, EN or VI+EN mode (in EN mode js/svg.js lifts the English
 * line to the place of the Vietnamese one), VI-EN lines >= 1.1 × size apart. Text that is the same in both languages carries no class,
 * otherwise css/app.css hides it in EN mode; a "vi" line always has a different "en" line; words outside a pair are errors. */
const SAME_WORDS = [];   // words written the same in both languages (units, names)
function rule91(svg, name, o) {
  o = o || {};
  const errs = [], bad = (m) => errs.push(name + ': ' + m);
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return [name + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], k0 = o.fit ? Math.min(1, 400 / W) : 1;   // fit: a widget picture wider than 400 is shown at width 400
  if (W > 400 && !o.fit) bad('viewBox width ' + W + ' > 400');
  if (/NaN|undefined/.test(svg)) bad('NaN or undefined');
  const at = (tag, key) => { const x = new RegExp('(?:^|\\s)' + key + '="([^"]*)"').exec(tag); return x ? x[1] : null; };
  const texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0 }], pairs = new Set();
  let ids = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); if (!stack.length) return errs.concat(name + ': extra </g>'); continue; }
    const tag = tok[1] !== undefined ? tok[1] : tok[2], t = { k: top.k, x: top.x, y: top.y, bi: top.bi };
    for (const f of (at(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = f[2].trim().split(/[\s,]+/).map(Number);
      if (f[1] === 'translate') { t.x += t.k * v[0]; t.y += t.k * (v[1] || 0); }
      else if (f[1] === 'scale' && v.length === 1 && v[0] > 0) t.k *= v[0];
      else bad('transform ' + f[0] + ' is not measured');
    }
    if (tok[1] !== undefined) {
      if (/(^| )bi-svg( |$)/.test(at(tag, 'class') || '')) { t.bi = ++ids; pairs.add(ids); }
      stack.push(t);
      continue;
    }
    const txt = tok[3].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) continue;
    const cls = (at(tag, 'class') || '').split(' '), fs = t.k * Number(at(tag, 'font-size')), x = t.x + t.k * Number(at(tag, 'x')), y = t.y + t.k * Number(at(tag, 'y'));
    if (![fs, x, y].every(Number.isFinite) || !fs) { bad('text without x, y or font-size (' + txt + ')'); continue; }
    const anchor = at(tag, 'text-anchor') || 'start', w = txt.length * fs * 0.55, x1 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ txt, x1, x2: x1 + w, y, fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: t.bi });
  }
  if (stack.length !== 1) bad('missing </g>');
  const box = (t, y) => ({ txt: t.txt, x1: t.x1, x2: t.x2, y1: y - t.fs * 0.85, y2: y + t.fs * 0.25 });
  const edges = (b) => {
    if (b.x1 < 2) bad('left clip ' + b.x1.toFixed(1) + ' (' + b.txt + ')');
    if (b.x2 > W - 2) bad('right clip ' + b.x2.toFixed(1) + ' > ' + (W - 2) + ' (' + b.txt + ')');
    if (b.y1 < 2) bad('top clip ' + b.y1.toFixed(1) + ' (' + b.txt + ')');
    if (b.y2 > H - 2) bad('bottom clip ' + b.y2.toFixed(1) + ' > ' + (H - 2) + ' (' + b.txt + ')');
  };
  const lifted = new Map();
  for (const id of pairs) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v || !e) { bad('bi-svg without both languages (' + mine.map((t) => t.txt).join(' / ') + ')'); continue; }
    if (v.txt.toLowerCase() === e.txt.toLowerCase()) bad('identical bi-svg "' + v.txt + '" is hidden in EN mode');
    if (e.y - v.y < 1.1 * v.fs - 1e-6) bad('bi-svg gap ' + (e.y - v.y).toFixed(1) + ' < ' + (1.1 * v.fs).toFixed(1) + ' (' + v.txt + ')');
    lifted.set(e, v.y);
  }
  for (const t of texts) {
    const min = t.en ? 18 : 21;
    if (t.fs * k0 < min - 1e-6) bad('font ' + (t.fs * k0).toFixed(1) + ' < ' + min + ' (' + t.txt + ')');
    if ((t.vi || t.en) && !t.bi) bad('vi/en class outside a pair (' + t.txt + ')');
    if (!t.vi && !t.en) {
      const word = (t.txt.match(/[A-Za-zÀ-ỹ]{2,}/g) || []).find((s) => !SAME_WORDS.includes(s));
      if (word || /[À-ỹđĐ]/.test(t.txt.replace(/[×÷]/g, ''))) bad('word without a vi/en pair (' + t.txt + ')');
    }
    if (t.en && /[À-ỹđĐ]/.test(t.txt.replace(/[×÷]/g, ''))) bad('Vietnamese in the English line (' + t.txt + ')');
    edges(box(t, t.y));
  }
  const modes = {
    vi: texts.filter((t) => !t.en).map((t) => box(t, t.y)),
    en: texts.filter((t) => !t.vi).map((t) => box(t, lifted.has(t) ? lifted.get(t) : t.y)),
    both: texts.map((t) => box(t, t.y))
  };
  for (const [mode, on] of Object.entries(modes)) on.forEach((a, i) => on.slice(i + 1).forEach((b) => {
    if (a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2) bad('overlap in ' + mode + ' mode "' + a.txt + '" vs "' + b.txt + '"');
  }));
  return errs;
}
function allSvgs(o, trail, out) {
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'string' && v.startsWith('<svg')) out.push([trail + '.' + k, v]); else allSvgs(v, trail + '.' + ((v && v.id) || k), out);
  }
  return out;
}

test('Rule 91: every figure of the lesson', () => {
  const figs = allSvgs(lesson, 'lesson', []);
  assert.ok(figs.length >= 25, 'figures: ' + figs.length);
  assert.deepEqual(figs.flatMap(([where, svg]) => rule91(svg, where)), []);
});

test('Rule 91: the validator finds each kind of defect', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, size, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 22) + '"' + (extra || '') + '>' + s + '</text>';
  const pair = (vi, en, o) => { o = Object.assign({ y: 40, ey: 66, vs: 22, es: 18, x: 200 }, o); return '<g class="bi-svg">' + text(o.x, o.y, vi, o.vs, ' class="vi"') + text(o.x, o.ey, en, o.es, ' class="en"') + '</g>'; };
  assert.deepEqual(rule91(svg(pair('Nước', 'Water') + text(60, 50, '3 + 4') + '<g transform="translate(300 20) scale(1.1)">' + text(20, 40, '7') + '</g>'), 'good'), []);
  const finds = (inner, re, w, o) => assert.ok(rule91(svg(inner, w), 'neg', o).some((e) => re.test(e)), String(re) + ' is found, got: ' + rule91(svg(inner, w), 'neg', o).join('; '));
  finds(text(15, 60, '12345'), /left clip/);
  finds(text(385, 60, '12345'), /right clip/);
  finds(text(200, 14, '12345'), /top clip/);
  finds(text(200, 118, '12345'), /bottom clip/);
  finds('<g transform="translate(180 0)"><g transform="translate(190,0)">' + text(10, 60, '12345') + '</g></g>', /right clip/);
  finds('<g transform="translate(0 -30)">' + text(200, 40, '12345') + '</g>', /top clip/);
  finds('<g transform="scale(0.8)">' + text(200, 60, '12345') + '</g>', /font 17\.6 < 21/);
  finds('<g transform="rotate(20)">' + text(200, 60, '12345') + '</g>', /not measured/);
  finds(text(200, 60, '12345', 20), /font 20\.0 < 21/);
  finds(pair('Nước', 'Water', { es: 17 }), /font 17\.0 < 18/);
  finds(text(200, 60, '12345', 24), /font 20\.0 < 21/, 480, { fit: true });
  finds(text(200, 60, '12345'), /width 480 > 400/, 480);
  finds(text(200, 60, '1234') + text(220, 66, '5678'), /overlap in vi mode/);
  finds(pair('Nước', 'Water') + text(200, 76, '1234'), /overlap in both mode "Water"/);
  finds(pair('Đá', 'Very cold ice') + text(270, 40, '12'), /overlap in en mode/);
  finds(pair('Nước', 'Water', { ey: 60 }), /bi-svg gap/);
  finds(pair('90°', '90°'), /identical bi-svg/);
  finds('<g class="bi-svg">' + text(200, 60, '90°', 22, ' class="vi"') + '</g>', /without both languages/);
  finds(text(200, 60, '90°', 22, ' class="vi"'), /outside a pair/);
  finds(text(200, 60, 'đúng 90°'), /word without a vi\/en pair/);
  finds(pair('Nước', 'Nước đá'), /Vietnamese in the English line/);
});

/* A tiny DOM, just enough to run the real widget in Node: click its buttons and read its picture. */
function runWidget(name) {
  class El {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.kids = []; this.on = {}; this.style = {}; this.hidden = false; this.disabled = false; this.html = ''; this.own = ''; }
    get firstChild() { return this.kids[0] || null; }
    get textContent() { return this.own + this.kids.map((c) => c.textContent).join(''); }
    set textContent(v) { this.own = String(v); this.kids = []; }
    get innerHTML() { return this.html; }
    set innerHTML(v) { this.html = String(v); this.kids = []; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) { this.kids.push(c); return c; }
    removeChild(c) { this.kids = this.kids.filter((x) => x !== c); return c; }
    addEventListener(k, fn) { this.on[k] = fn; }
    click() { assert.ok(!('disabled' in this.attrs) && !this.disabled, 'the button is enabled'); this.on.click({ preventDefault() {} }); }
    all(pred) { return (pred(this) ? [this] : []).concat(this.kids.flatMap((c) => c.all(pred))); }
    role(r) { return this.all((e) => e.attrs['data-role'] === r)[0]; }
    out() { return '<' + this.tag + Object.entries(this.attrs).map(([k, v]) => ' ' + k + '="' + v + '"').join('') + '>' + this.own + this.html + this.kids.map((c) => c.out()).join('') + '</' + this.tag + '>'; }
  }
  const make = (tag, attrs, kids) => {
    const n = new El(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === 'text') n.textContent = v; else if (k.startsWith('on')) n.on[k.slice(2)] = v; else n.setAttribute(k, v === true ? '' : v);
    }
    [kids].flat(3).forEach((c) => { if (c == null || c === false) return; n.appendChild(typeof c === 'object' ? c : Object.assign(new El('span'), { own: String(c) })); });
    return n;
  };
  const clear = (n) => { n.kids = []; n.html = ''; n.own = ''; return n; };
  const { KL: K } = load({ lessons: [lesson.id] });
  K.ui = { h: (spec, attrs, kids) => make(spec.split('.')[0], attrs, kids), bi: (t, tag) => make(tag || 'span', { text: typeof t === 'string' ? t : t.vi }), clear, addStyle() {} };
  Object.assign(K.svg, { el: make, clear, create: (w, h) => make('svg', { viewBox: '0 0 ' + w + ' ' + h }) });
  const host = new El('div'), done = [];
  K.widgets[name](host, { done: (id) => done.push(id) });
  return { host, done, svgs: () => host.all((e) => e.tag === 'svg').map((s) => s.out()) };
}

test('Rule 91: the picture of the angle lab at every size, with long and short sides, with and without the protractor', () => {
  const lab = runWidget('m4-angles/angle-lab');
  const press = (role, value) => lab.host.role(role).all((e) => e.attrs['data-value'] === value || e.attrs['data-delta'] === value)[0].click();
  const errs = [], seen = new Set();
  const look = (name) => lab.svgs().forEach((s) => errs.push(...rule91(s, name)));
  for (const sides of ['true', 'false']) for (const ruler of ['true', 'false']) {
    press('sides', sides); press('ruler', ruler);
    for (let i = 0; i < 18; i++) press('turn', '-10');
    for (let d = 1; d <= 180; d++) {
      const [g] = groups(lab.svgs()[0]);
      assert.equal(g.deg, d); assert.ok(Math.abs(opening(g) - d) <= 0.5);
      look('lab ' + d + '° sides ' + sides + ' ruler ' + ruler);
      seen.add(d);
      press('turn', '1');
    }
  }
  assert.equal(seen.size, 180);
  assert.deepEqual(errs, []);
  same([...lab.done].sort(), ['obtuse', 'right', 'sides', 'straight'], 'each task is reported once');
});

test('questions about the kind of an angle offer plain names only, the same name in every question', () => {
  const NAME = { acute: ['Góc nhọn', 'Acute angle'], right: ['Góc vuông', 'Right angle'], obtuse: ['Góc tù', 'Obtuse angle'], straight: ['Góc bẹt', 'Straight angle'], none: ['Không có góc nào', 'No angle at all'] };
  const want = {
    'c-clock': ['obtuse', ['acute', 'right', 'obtuse', 'straight']], 'p-clock': ['right', ['right', 'obtuse', 'straight']],
    'm4-ang-whatif-open': ['right', ['right', 'obtuse', 'acute']], 'a-book': ['straight', ['straight', 'obtuse', 'none']],
    'a-laptop': ['obtuse', ['obtuse', 'right', 'acute']], 'm4-ang-apply-door': ['acute', ['acute', 'right', 'obtuse']]
  };
  for (const [id, [right, kinds]] of Object.entries(want)) {
    const q = id === 'c-clock' ? checkOf(id) : practiceOf(id) || applyOf(id);
    same(q.options.map((o) => [o.text.vi, o.text.en]), kinds.map((k) => NAME[k]), id);
    assert.equal(kinds[q.options.findIndex((o) => o.correct)], right, id);
  }
});
