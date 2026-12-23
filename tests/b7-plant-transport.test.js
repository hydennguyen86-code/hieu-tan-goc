/* Pure model, SVG figures, questions and structure for b7-plant-transport (KHTN 7, Bài 28-30).
 * Vietnamese wording is NOT checked (only that `vi` is non-empty). Blocks and questions are found by id / type / position;
 * `en` is used only for the experiment numbers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT, isPhoto } = require('./helpers');

const ID = 'b7-plant-transport';
const { KL } = load({ lessons: [ID] });
const W = KL.widgets[ID + '/water-path'];
const m = W.model;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const why = steps.why.blocks;
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, (msg || '') + ' ' + a + ' != ' + b);

/* every combination of the four controls */
const STATES = [];
[0, 1, 2].forEach((light) => [0, 1, 2].forEach((soilWater) => ['humid', 'dry'].forEach((air) => [false, true].forEach((wind) => STATES.push({ light, soilWater, air, wind })))));
const tag = (s) => JSON.stringify(s);

/* ---- walk the lesson ---- */
const svgs = [];   // { where, svg, alt }
(function walk(o, p) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') svgs.push({ where: p, svg: o.svg, alt: o.alt });
  Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], p + '/' + k); });
})(lesson, '');
const drawn = svgs.filter((s) => !isPhoto(s.svg));   // AI pictures (isPhoto) are checked by tests/lesson-images.test.js
const questions = [];   // every question object in the lesson (practice, apply, check blocks, hook)
steps.practice.questions.forEach((q) => questions.push(q));
steps.apply.questions.forEach((q) => questions.push(q));
why.filter((b) => b.type === 'check').forEach((b) => questions.push(b.question));
const nonEmpty = (b, msg) => { assert.ok(b && typeof b.vi === 'string' && b.vi.trim().length > 0, msg + ' vi is empty'); assert.ok(typeof b.en === 'string' && b.en.trim().length > 0, msg + ' en is empty'); };
const VI_LETTERS = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

/* ================= 1. the pure model ================= */
test('the lesson validates and the widget registers a pure model', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.ok(W && m, 'widget water-path with a model');
  ['aperture', 'stomata', 'transpiration', 'uptake', 'co2In', 'wilted', 'status', 'path', 'vessel'].forEach((f) => assert.equal(typeof m[f], 'function', f));
});

test('aperture is 0 in the dark and in dry soil, whatever else is set', () => {
  STATES.forEach((s) => {
    if (s.light === 0 || s.soilWater === 0) {
      assert.equal(m.aperture(s), 0, 'aperture ' + tag(s));
      assert.equal(m.transpiration(s), 0, 'transpiration ' + tag(s));
      assert.equal(m.stomata(s), 'closed', 'stomata ' + tag(s));
      assert.equal(m.co2In(s), false, 'co2In ' + tag(s));
      assert.equal(m.uptake(s), 0, 'uptake ' + tag(s));
    } else {
      assert.ok(m.aperture(s) > 0, 'aperture > 0 ' + tag(s));
      assert.equal(m.stomata(s), 'open', 'stomata ' + tag(s));
      assert.equal(m.co2In(s), true, 'co2In ' + tag(s));
      assert.ok(m.transpiration(s) > 0, 'transpiration > 0 ' + tag(s));
    }
  });
});

test('sun + enough water: aperture 1; calm and humid gives transpiration about one third', () => {
  const s = { light: 2, soilWater: 2, air: 'humid', wind: false };
  assert.equal(m.aperture(s), 1);
  assert.ok(Math.abs(m.transpiration(s) - 1 / 3) < 0.001, 'sun, calm, humid: ' + m.transpiration(s));
  assert.equal(m.stomata(s), 'open');
  assert.equal(m.co2In(s), true);
  assert.equal(m.wilted(s), false);
});

test('sun + enough water + dry air + wind: transpiration is 1, the largest of all states', () => {
  const best = { light: 2, soilWater: 2, air: 'dry', wind: true };
  assert.equal(m.aperture(best), 1);
  assert.equal(m.transpiration(best), 1);
  STATES.forEach((s) => {
    assert.ok(m.transpiration(s) <= 1, 'max 1 ' + tag(s));
    if (m.transpiration(s) >= 1) same(s, best, 'only one state reaches 1');
  });
});

test('every output stays in 0..1 and is a finite number', () => {
  STATES.forEach((s) => {
    [m.aperture(s), m.transpiration(s), m.uptake(s)].forEach((x) => { assert.equal(typeof x, 'number'); assert.ok(Number.isFinite(x) && x >= 0 && x <= 1, tag(s) + ' ' + x); });
  });
});

test('transpiration never decreases when light, soil water, air dryness or wind go up (all combinations)', () => {
  const AIRS = ['humid', 'dry'], WINDS = [false, true];
  STATES.forEach((s) => {
    const t = m.transpiration(s);
    if (s.light < 2) assert.ok(m.transpiration(Object.assign({}, s, { light: s.light + 1 })) >= t, 'light up ' + tag(s));
    if (s.soilWater < 2) assert.ok(m.transpiration(Object.assign({}, s, { soilWater: s.soilWater + 1 })) >= t, 'soil up ' + tag(s));
    if (s.air === AIRS[0]) assert.ok(m.transpiration(Object.assign({}, s, { air: 'dry' })) >= t, 'drier air ' + tag(s));
    if (s.wind === WINDS[0]) assert.ok(m.transpiration(Object.assign({}, s, { wind: true })) >= t, 'wind ' + tag(s));
  });
});

test('dry air and wind each raise transpiration strictly when the stomata are open, and change nothing when closed', () => {
  STATES.forEach((s) => {
    const open = m.aperture(s) > 0;
    const dry = m.transpiration(Object.assign({}, s, { air: 'dry' })), humid = m.transpiration(Object.assign({}, s, { air: 'humid' }));
    const windy = m.transpiration(Object.assign({}, s, { wind: true })), calm = m.transpiration(Object.assign({}, s, { wind: false }));
    if (open) { assert.ok(dry > humid, 'dry air ' + tag(s)); assert.ok(windy > calm, 'wind ' + tag(s)); } else { assert.equal(dry, humid); assert.equal(windy, calm); }
  });
});

test('uptake equals transpiration in every state (transpiration is the pull)', () => {
  STATES.forEach((s) => assert.equal(m.uptake(s), m.transpiration(s), tag(s)));
});

test('wilted: only when the soil is dry', () => {
  STATES.forEach((s) => assert.equal(m.wilted(s), s.soilWater === 0, tag(s)));
  assert.equal(m.wilted({ light: 2, soilWater: 0, air: 'humid', wind: false }), true);
  assert.equal(m.wilted({ light: 0, soilWater: 2, air: 'humid', wind: false }), false, 'night with wet soil does not wilt');
});

test('status() agrees with the single functions and echoes a normalised state', () => {
  STATES.forEach((s) => {
    const st = m.status(s);
    assert.equal(st.stomata, m.stomata(s));
    assert.equal(st.aperture, m.aperture(s));
    assert.equal(st.transpiration, m.transpiration(s));
    assert.equal(st.uptake, m.uptake(s));
    assert.equal(st.co2In, m.co2In(s));
    assert.equal(st.wilted, m.wilted(s));
    same(st.state, s, 'state echoed');
  });
});

test('missing or odd input falls back to a sensible default instead of NaN', () => {
  [undefined, null, {}, { light: 9, soilWater: -1, air: 'x', wind: 'yes' }].forEach((s) => {
    const st = m.status(s);
    [st.aperture, st.transpiration, st.uptake].forEach((x) => assert.ok(Number.isFinite(x) && x >= 0 && x <= 1, tag(s) + ' ' + x));
    assert.equal(typeof st.wilted, 'boolean');
  });
  assert.equal(m.aperture({}), m.aperture({ light: 1, soilWater: 2 }), 'default is cloudy, enough water');
});

test('tenths: 0..10 integers for display', () => {
  assert.equal(m.tenths(0), 0); assert.equal(m.tenths(1), 10); assert.equal(m.tenths(0.5), 5);
  STATES.forEach((s) => { const t = m.tenths(m.transpiration(s)); assert.ok(Number.isInteger(t) && t >= 0 && t <= 10, tag(s)); });
});

test('path(): soil -> root hair -> root cortex -> xylem (root) -> xylem (stem) -> leaf -> stoma, with bilingual names', () => {
  const p = m.path();
  same(p.map((x) => x.id), ['soil', 'root-hair', 'root-cortex', 'xylem-root', 'xylem-stem', 'leaf', 'stoma']);
  p.forEach((x) => nonEmpty(x.name, 'path ' + x.id));
  p[0].name.en = 'changed';
  assert.notEqual(m.path()[0].name.en, 'changed', 'path() returns copies');
});

test('vessel(): water and minerals go up the xylem, organic matter goes down the phloem, anything else is null', () => {
  same(m.vessel('water'), { vessel: 'xylem', direction: 'up' });
  same(m.vessel('minerals'), { vessel: 'xylem', direction: 'up' });
  same(m.vessel('organic'), { vessel: 'phloem', direction: 'down' });
  ['salt', 'oxygen', 'sugar', '', undefined, null, 3].forEach((x) => assert.equal(m.vessel(x), null, String(x)));
});

test('vessel(): inherited property names are not substances (should be null)', () => {
  ['constructor', 'toString', 'hasOwnProperty', '__proto__'].forEach((x) => assert.equal(m.vessel(x), null, x));
});

/* ================= 2. the SVG figures ================= */
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;

test('the lesson draws a good number of figures, and every figure has both-language alt text', () => {
  assert.ok(svgs.length >= 20, 'figures: ' + svgs.length);
  svgs.forEach((f) => nonEmpty(f.alt, f.where + ' alt'));
});

test('every figure has a viewBox of 400 wide, closed tags and no NaN / undefined / Infinity', () => {
  drawn.forEach(({ where, svg }) => {
    assert.match(svg, /^<svg viewBox="0 0 400 \d+"/, where + ' viewBox');
    assert.ok(svg.endsWith('</svg>'), where + ' closes');
    assert.equal(count(svg, /<svg[\s>]/g), 1, where + ' one root svg');
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(svg), where + ' has a bad number');
    assert.equal(count(svg, /<text[\s>]/g), count(svg, /<\/text>/g), where + ' <text> balanced');
    assert.equal(count(svg, /<g[\s>]/g), count(svg, /<\/g>/g), where + ' <g> balanced');
  });
});

test('every figure draws inside its own viewBox (labels, circles, rects)', () => {
  drawn.forEach(({ where, svg }) => {
    const H = +/viewBox="0 0 400 (\d+)"/.exec(svg)[1];
    [...svg.matchAll(/<text[^>]*? x="(-?[\d.]+)"[^>]*? y="(-?[\d.]+)"/g)].forEach((r) => {
      assert.ok(+r[1] >= 0 && +r[1] <= 400, where + ' text x ' + r[1]);
      assert.ok(+r[2] >= 0 && +r[2] <= H, where + ' text y ' + r[2] + ' of ' + H);
    });
    [...svg.matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].forEach((r) => {
      assert.ok(+r[1] >= 0 && +r[1] <= 400 && +r[2] >= 0 && +r[2] <= H, where + ' circle ' + r[1] + ',' + r[2]);
    });
  });
});

test('every figure has text labels in both languages (vi + en text for each label)', () => {
  drawn.forEach(({ where, svg }) => {
    const vi = count(svg, /<text class="vi"/g), en = count(svg, /<text class="en"/g);
    assert.equal(vi, en, where + ' vi/en labels pair up');
    assert.ok(vi > 0, where + ' has labels');
    [...svg.matchAll(/<text class="en"[^>]*>([^<]*)</g)].forEach((r) => assert.ok(!VI_LETTERS.test(r[1]), where + ' Vietnamese letters in an en label: ' + r[1]));
    [...svg.matchAll(/<text class="vi"[^>]*>([^<]*)</g)].forEach((r) => assert.ok(r[1].trim().length > 0, where + ' empty vi label'));
  });
});

/* Arrows are drawn by arr(): <g><line x1 y1 x2 y2 stroke=C .../><path d="M tipX,tipY ..."/></g>. Blue = water / xylem, orange = organic matter / phloem. */
const BLUE = '#2563eb', ORANGE = '#ea580c';
function arrowsOf(svg) {
  return [...svg.matchAll(/<g><line x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)" stroke="(#[0-9a-f]{6})"[^>]*\/><path d="M(-?[\d.]+),(-?[\d.]+) L/g)]
    .map((r) => ({ x1: +r[1], y1: +r[2], color: r[5], tx: +r[6], ty: +r[7], dx: +r[6] - +r[1], dy: +r[7] - +r[2] }));
}
/* chevrons drawn by chev(): <path d="M x-s,y1 L x,y2 L x+s,y1" fill="none" stroke=C stroke-width="3"> ; apex above the ends = pointing up */
function chevronsOf(svg) {
  return [...svg.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)" fill="none" stroke="(#[0-9a-f]{6})" stroke-width="3"/g)]
    .map((r) => ({ color: r[7], up: +r[4] < +r[2] && +r[4] < +r[6], down: +r[4] > +r[2] && +r[4] > +r[6] }));
}

test('xylem arrows never point down and phloem arrows never point up, in any figure', () => {
  let blue = 0, orange = 0, chB = 0, chO = 0;
  drawn.forEach(({ where, svg }) => {
    arrowsOf(svg).forEach((a) => {
      if (a.color === BLUE) { blue++; assert.ok(a.dy <= 0, where + ' blue (water) arrow points down: ' + JSON.stringify(a)); }
      if (a.color === ORANGE) { orange++; assert.ok(a.dy >= 0, where + ' orange (phloem) arrow points up: ' + JSON.stringify(a)); }
    });
    chevronsOf(svg).forEach((c) => {
      if (c.color === BLUE) { chB++; assert.ok(c.up && !c.down, where + ' xylem chevron must point up'); }
      if (c.color === ORANGE) { chO++; assert.ok(c.down && !c.up, where + ' phloem chevron must point down'); }
    });
  });
  assert.ok(blue >= 5 && orange >= 3, 'the parser found the arrows (blue ' + blue + ', orange ' + orange + ')');
  assert.ok(chB >= 4 && chO >= 4, 'the parser found the chevrons (blue ' + chB + ', orange ' + chO + ')');
});

test('vertical vessel arrows: the xylem-up figure points up, the phloem figure points down to the tuber', () => {
  const twoFlows = svgOf(why[6].items[0]);   // chain D1: xylem and phloem side by side
  const xylemUp = svgOf(why[5].items[1]);    // chain C2: the xylem only
  const upOnly = chevronsOf(xylemUp);
  assert.equal(upOnly.length, 4); upOnly.forEach((c) => { assert.equal(c.color, BLUE); assert.ok(c.up); });
  const both = chevronsOf(twoFlows);
  assert.equal(both.filter((c) => c.color === BLUE).length, 4);
  assert.equal(both.filter((c) => c.color === ORANGE).length, 4);
  both.filter((c) => c.color === BLUE).forEach((c) => assert.ok(c.up, 'xylem chevron up'));
  both.filter((c) => c.color === ORANGE).forEach((c) => assert.ok(c.down, 'phloem chevron down'));
  assert.ok(twoFlows.includes('class="leaf"') && /<ellipse[^>]*#c2410c/.test(twoFlows), 'a leaf and a tuber are drawn');
  /* the orange arrow in the whole-lesson map goes from the leaf to the tuber, the blue xylem one goes up */
  const map = arrowsOf(svgOf(steps.summary.figure));
  const vert = (c) => map.filter((a) => a.color === c && Math.abs(a.dx) < 1 && Math.abs(a.dy) > 20);
  assert.ok(vert(BLUE).length >= 2 && vert(BLUE).every((a) => a.dy < 0), 'map: vertical blue arrows go up');
  assert.ok(vert(ORANGE).length >= 1 && vert(ORANGE).every((a) => a.dy > 0), 'map: vertical orange arrows go down');
});

test('every stoma has exactly two guard cells; the pore is drawn only when the stoma is open', () => {
  let stomata = 0, open = 0, closed = 0;
  drawn.forEach(({ where, svg }) => {
    const g = count(svg, /class="guard-cell"/g), p = count(svg, /class="pore"/g);
    assert.equal(g % 2, 0, where + ' guard cells come in pairs (' + g + ')');
    const n = g / 2;
    stomata += n;
    assert.ok(p <= n, where + ' never more pores than stomata');
    open += p; closed += n - p;
  });
  assert.ok(stomata >= 10, 'found stomata: ' + stomata);
  assert.ok(open >= 1 && closed >= 1, 'both an open and a closed stoma are drawn somewhere');
});

test('the open/closed figure shows one open stoma (with a pore) and one closed stoma (without)', () => {
  const svg = svgOf(why[2].items[2]);   // chain B3
  assert.equal(count(svg, /class="guard-cell"/g), 4);
  assert.equal(count(svg, /class="pore"/g), 1);
  /* the pore sits between the two cells of the stoma on the left half (open), none on the right half (closed) */
  const poreX = +/class="pore" d="M(-?[\d.]+),/.exec(svg)[1];
  assert.ok(poreX < 200, 'open stoma is on the left');
  const cells = [...svg.matchAll(/class="guard-cell" d="M(-?[\d.]+),/g)].map((r) => +r[1]);
  assert.equal(cells.filter((x) => x < 200).length, 2); assert.equal(cells.filter((x) => x > 200).length, 2);
});

test('single-stoma figures: the structure and gas figures draw open stomata (pore present)', () => {
  const structure = svgOf(why[2].items[0]);
  assert.equal(count(structure, /class="guard-cell"/g), 2); assert.equal(count(structure, /class="pore"/g), 1);
  const gas = svgOf(why[2].items[1]);   // two panels: photosynthesis and respiration, both with an open stoma
  assert.equal(count(gas, /class="guard-cell"/g), 4); assert.equal(count(gas, /class="pore"/g), 2);
  const cooling = svgOf(why[9].items[1]);
  assert.equal(count(cooling, /class="guard-cell"/g), 2); assert.equal(count(cooling, /class="pore"/g), 1);
});

test('the widget draws two guard cells per stoma and a pore only when open (source check, since the widget needs a DOM)', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  assert.equal(count(src, /class: 'guard-cell'/g), 2);
  assert.ok(/if \(open\) out\.push\(el\('path'[^]*?'data-role': 'pore'/.test(src), 'pore is pushed only inside if (open)');
  assert.ok(/var open = ap > 0/.test(src), 'open follows aperture > 0, as the model does');
});

/* ================= 3. the questions ================= */
test('every mcq has exactly one correct option; every wrong option has feedback; everything bilingual', () => {
  const mcqs = questions.filter((q) => q.type === 'mcq');
  assert.ok(mcqs.length >= 10);
  mcqs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    q.options.forEach((o, i) => {
      nonEmpty(o.text, q.id + ' option ' + i);
      if (!o.correct) nonEmpty(o.feedback, q.id + ' wrong option ' + i + ' feedback');
    });
    nonEmpty(q.prompt, q.id + ' prompt'); nonEmpty(q.explain, q.id + ' explain');
  });
  /* the hook is an mcq-like block with an answer index */
  const h = steps.hook;
  assert.ok(Number.isInteger(h.answer) && h.answer >= 0 && h.answer < h.options.length, 'hook answer index in range');
  h.options.forEach((o, i) => nonEmpty(o.text, 'hook option ' + i)); nonEmpty(h.reveal, 'hook reveal');
});

test('question ids are unique across the lesson', () => {
  const ids = questions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, ids.join(','));
  assert.ok(ids.includes('p-path') && ids.includes('p-vessels') && ids.includes('p-photo'));
});

test('p-path: the 6 stages of nitrogen go up the xylem and leave the leaf in the phloem, as model.path() and model.vessel() say', () => {
  const q = practice.find((x) => x.id === 'p-path');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 6);
  q.items.forEach((it, i) => nonEmpty(it.text, 'p-path item ' + i));
  nonEmpty(q.wrongFeedback, 'p-path wrongFeedback');
  /* items are in the correct order; the first four follow the model path, the last two the phloem */
  const en = q.items.map((it) => it.text.en.toLowerCase());
  const key = [/soil/, /root hair/, /stem xylem/, /reaches a leaf.*organic/, /leaves the leaf.*phloem/, /rice grain/];
  key.forEach((re, i) => en.forEach((t, j) => assert.equal(re.test(t), i === j, 'only position ' + i + ' matches ' + re + ': ' + t)));
  const modelIds = m.path().map((p) => p.id), ids = ['soil', 'root-hair', 'xylem-stem', 'leaf'];
  same(modelIds.filter((id) => ids.includes(id)), ids, 'the way up is the model order');
  same(m.vessel('minerals'), { vessel: 'xylem', direction: 'up' });
  same(m.vessel('organic'), { vessel: 'phloem', direction: 'down' });
});

test('p-vessels: classify with xylem / phloem buckets, 3 items each, every item has feedback', () => {
  const q = practice.find((x) => x.id === 'p-vessels');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id).sort(), ['phloem', 'xylem']);
  q.buckets.forEach((b) => nonEmpty(b.label, 'bucket ' + b.id));
  assert.equal(q.items.length, 6);
  assert.equal(q.items.filter((i) => i.bucket === 'xylem').length, 3);
  assert.equal(q.items.filter((i) => i.bucket === 'phloem').length, 3);
  q.items.forEach((it, i) => { nonEmpty(it.text, 'p-vessels item ' + i); nonEmpty(it.feedback, 'p-vessels feedback ' + i); });
  /* sanity against the model: water / minerals / upward stream in the xylem, organic matter in the phloem */
  const xyl = q.items.filter((i) => i.bucket === 'xylem').map((i) => i.text.en.toLowerCase()).join(' | ');
  const phl = q.items.filter((i) => i.bucket === 'phloem').map((i) => i.text.en.toLowerCase()).join(' | ');
  assert.match(xyl, /water/); assert.match(xyl, /mineral/); assert.match(xyl, /coloured water.*celery/);
  assert.ok(!/organic/.test(xyl), 'no organic matter in the xylem bucket');
  assert.equal((phl.match(/organic/g) || []).length, 3, 'the three phloem items are organic matter');
  assert.ok(!/water from|mineral/.test(phl));
  assert.equal(m.vessel('water').vessel, 'xylem'); assert.equal(m.vessel('organic').vessel, 'phloem');
});

test('p-photo: an mcq of kind "connect" tying the lesson to photosynthesis', () => {
  const q = practice.find((x) => x.id === 'p-photo');
  assert.ok(q, 'p-photo exists');
  assert.equal(q.type, 'mcq'); assert.equal(q.kind, 'connect');
  assert.match(q.prompt.en, /photosynthesis/i);
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.ok(practice.some((x) => x.kind === 'connect'), 'at least one connect question (AGENTS rule for lessons with prerequisites)');
});

test('the dry-soil, sunny question in the lesson agrees with the model (stomata closed)', () => {
  const c = why.find((b) => b.type === 'check' && b.question.id === 'c-noon').question;
  const right = c.options.find((o) => o.correct);
  assert.match(right.text.en, /closed.*limp/i);
  assert.match(c.prompt.en, /salt water.*draws water out of the guard cells/i);
  assert.equal(m.stomata({ light: 2, soilWater: 0, air: 'humid', wind: false }), 'closed');
});

test('p-weather: still, humid air gives less transpiration than dry calm air, and wind gives more (as in the model)', () => {
  const q = practice.find((x) => x.id === 'p-weather');
  const [p1, p2] = [30, 45], at = (air, wind) => m.transpiration({ light: 2, soilWater: 2, air, wind });
  assert.ok(at('humid', false) < at('dry', false) && at('dry', false) < at('dry', true), 'pot 3 < pot 1 < pot 2');
  assert.ok(p1 < p2);
  ['vi', 'en'].forEach((l) => { assert.ok(q.prompt[l].includes(p1 + ' g') && q.prompt[l].includes(p2 + ' g'), l + ' masses'); });
  assert.match(q.options.find((o) => o.correct).text.en, /^Under 30 g.*vapour/);
  assert.match(q.options.find((o) => o.correct).text.vi, /^Ít hơn 30 g/);
  [p1 + ' g', p2 + ' g', '?'].forEach((t) => assert.equal(count(q.figure.svg, new RegExp('>' + t.replace('?', '\\?') + '<', 'g')), 1, 'figure label ' + t));
});

test('p-night: a cactus with open stomata by day loses much more vapour (sun and dry air raise transpiration in the model)', () => {
  const q = practice.find((x) => x.id === 'p-night');
  assert.match(q.prompt.en, /cactus.*at night.*all day/i);
  assert.match(q.options.find((o) => o.correct).text.en.toLowerCase(), /lose much more vapour/);
  assert.ok(m.transpiration({ light: 2, soilWater: 2, air: 'dry', wind: false }) > m.transpiration({ light: 1, soilWater: 2, air: 'humid', wind: false }));
  assert.equal(count(q.figure.svg, />\?</g), 1, 'the stoma is a question mark');
});

test('p-photo: at midnight the model stomata are closed, so extra CO₂ cannot enter; p-waste: the oil is on opposite sides', () => {
  const right = (id) => practice.find((x) => x.id === id).options.find((o) => o.correct).text.en;
  const night = { light: 0, soilWater: 2, air: 'humid', wind: false };
  assert.equal(m.stomata(night), 'closed'); assert.equal(m.co2In(night), false); assert.equal(m.uptake(night), 0);
  assert.match(right('p-photo'), /^No, .*dark.*stomata are usually shut/);
  assert.match(right('p-waste'), /underside of B/);
  assert.match(practice.find((x) => x.id === 'p-waste').figure.svg, />A: oil below<[\s\S]*>B: oil on top</);
});

test('experiment numbers appear in the English text: celery 30-60 minutes, pot A leaves removed (bag nearly dry), pot B leaves kept (drops in the bag)', () => {
  const all = JSON.stringify(lesson, (k, v) => (k === 'vi' || k === 'svg' ? undefined : v));
  assert.ok(/30–60 (minutes|min)/.test(all), 'celery 30-60 minutes');
  assert.ok(/celery/i.test(all));
  assert.match(all, /Pot A[^"]*(no leaves|all its leaves removed|leaves removed)[^"]*nearly dry/i);
  assert.match(all, /Pot B[^"]*(still has its leaves|leaves)[^"]*(drops)/i);
  /* the bag figure has the same pair, A without leaves and B with leaves */
  const bag = svgOf(why[9].items[0]);
  assert.equal(count(bag, /class="leaf"/g) > 0, true, 'pot B has leaves');
  const half = (x1, x2) => count([...bag.matchAll(/<path class="leaf" d="M(-?[\d.]+),/g)].filter((r) => +r[1] >= x1 && +r[1] < x2).map(String).join(''), /class="leaf"/g);
  assert.equal(half(0, 200), 0, 'pot A (left) has no leaf');
  assert.ok(half(200, 400) >= 4, 'pot B (right) has leaves');
  const drops = (x1, x2) => [...bag.matchAll(/<circle cx="(-?[\d.]+)" cy="[\d.]+" r="4" fill="#93c5fd"/g)].filter((r) => +r[1] >= x1 && +r[1] < x2).length;
  assert.equal(drops(0, 200), 0, 'no drops in the bag of pot A');
  assert.ok(drops(200, 400) >= 5, 'drops in the bag of pot B');
  /* the hook is 30 minutes in the sun */
  assert.match(steps.hook.prompt.en, /30 minutes/);
  assert.match(steps.apply.mission.en, /30 minutes/);
});

test('apply: every question is bilingual, real-world kind, with one correct option', () => {
  assert.equal(apply.filter((q) => q.type !== 'open').length, 5);   // +1 nguồn mở đợt 3
  assert.ok(apply.filter((q) => q.type === 'open').length <= 1, 'at most one own-words question');
  apply.filter((q) => q.type !== 'open').forEach((q) => { assert.equal(q.type, 'mcq'); assert.equal(q.kind, 'real-world'); });
  nonEmpty(steps.apply.intro, 'apply intro'); nonEmpty(steps.apply.mission, 'apply mission');
});

test('English strings contain no Vietnamese letters (whole lesson, figures excluded: checked above)', () => {
  const bad = [];
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    Object.keys(o).forEach((k) => {
      if (k === 'svg' || k === 'url') return;
      if (k === 'en' && typeof o[k] === 'string' && VI_LETTERS.test(o[k])) bad.push(p + '/en: ' + o[k].slice(0, 60));
      else walk(o[k], p + '/' + k);
    });
  })(lesson, '');
  same(bad, []);
});

/* ================= 4. structure ================= */
test('no duplicate ids: questions, review cards, explore tasks', () => {
  const uniq = (arr, what) => assert.equal(new Set(arr).size, arr.length, what + ': ' + arr.join(','));
  uniq(questions.map((q) => q.id), 'questions');
  uniq(steps.review.cards.map((c) => c.id), 'review cards');
  uniq(steps.explore.tasks.map((t) => t.id), 'explore tasks');
  uniq(lesson.terms.map((t) => t.en), 'terms');
  steps.review.cards.forEach((c) => { nonEmpty(c.front, 'card ' + c.id + ' front'); nonEmpty(c.back, 'card ' + c.id + ' back'); });
});

test('explore tasks match the ctx.done(...) calls in widgets.js, and each id is reachable from the model', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  const done = [...new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((r) => r[1]))].sort();
  const tasks = steps.explore.tasks.map((t) => t.id).sort();
  same(tasks, ['dark-close', 'dry-wilt', 'most', 'path', 'sun-open']);
  same(done, tasks, 'every task has a ctx.done and vice versa');
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true, t.id + ' auto'); nonEmpty(t.text, 'task ' + t.id); });
  assert.equal(steps.explore.widget, ID + '/water-path');
  assert.ok(KL.widgets[steps.explore.widget], 'the widget is registered');
  /* the conditions in widgets.js for each task are reachable states of the model */
  assert.ok(STATES.some((s) => s.light === 2 && s.soilWater === 2 && m.stomata(s) === 'open'), 'sun-open');
  assert.ok(STATES.some((s) => s.light === 0 && m.stomata(s) === 'closed'), 'dark-close');
  assert.ok(STATES.some((s) => s.soilWater === 0 && m.wilted(s)), 'dry-wilt');
  assert.ok(STATES.some((s) => m.status(s).transpiration >= 1), 'most');
  assert.equal(m.path().length - 1, 6, 'path: the last step index (6) completes the "path" task');
  assert.ok(/st\.step === PATH\.length - 1\) ctx\.done\('path'\)/.test(src), 'path task fires on the last stage');
});

test('summary.links point to b7-photosynthesis (with a note) and the manifest makes it a prerequisite', () => {
  const links = steps.summary.links;
  const photo = links.find((l) => l.lesson === 'b7-photosynthesis');
  assert.ok(photo, 'link to b7-photosynthesis');
  nonEmpty(photo.note, 'photosynthesis link note');
  links.forEach((l) => { nonEmpty(l.note, 'link ' + l.lesson); });
  const node = KL.nodes ? KL.nodes[ID] : null;
  const manifest = fs.readFileSync(path.join(ROOT, 'lessons', 'manifest.js'), 'utf8');
  const row = new RegExp("id: '" + ID + "'[^]*?prerequisites: \\[([^\\]]*)\\]").exec(manifest);
  assert.ok(row, 'manifest row found');
  assert.ok(/'b7-photosynthesis'/.test(row[1]), 'prerequisite b7-photosynthesis: ' + row[1]);
  if (node) assert.ok(JSON.stringify(node).includes('b7-photosynthesis'));
});

test('the lesson id, version and basics', () => {
  assert.equal(lesson.id, ID);
  assert.ok(Number.isInteger(lesson.version) && lesson.version >= 1);
  assert.ok(lesson.minutes > 0);
  assert.ok(lesson.videos.length >= 3);
  lesson.videos.forEach((v) => { nonEmpty(v.title, 'video title'); assert.ok(/^https:\/\//.test(v.url), v.url); });
  assert.deepEqual(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
});

test('the three myth callouts and one safety warning are present (by kind)', () => {
  assert.equal(why.filter((b) => b.type === 'callout' && b.kind === 'myth').length, 3);
  assert.equal(why.filter((b) => b.type === 'callout' && b.kind === 'warning').length, 1);
  why.filter((b) => b.type === 'callout').forEach((b) => nonEmpty(b.text, 'callout'));
});

/* Nguồn mở đợt 3 (11/12/2026): cắt bớt lá (ý từ OpenSciEd MS v2.0 đơn vị 7.4, CC BY-NC 4.0), hái nhiều ngọn khoai lang (tự soạn). */
const nm3Fonts = (svg, floor) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= floor, t[0]);
});
test('nguồn mở đợt 3: cut-leaves what-if (6 leaves vs 2, same water level) and the sweet potato tips', () => {
  assert.ok(lesson.version >= 7);
  const right = (q) => q.options.find((o) => o.correct).text.vi;
  const cut = practice.find((q) => q.id === 'b7-pt-whatif-cut-leaves');
  assert.equal(cut.kind, 'what-if');
  assert.equal(practice.indexOf(cut), practice.findIndex((q) => q.id === 'p-weather') + 1);
  assert.match(right(cut), /^Ống A hạ nhiều hơn/);
  const svg = cut.figure.svg;
  const leafX = [...svg.matchAll(/<path class="leaf" d="M([\d.]+),/g)].map((r) => +r[1]);
  assert.equal(leafX.filter((x) => x < 200).length, 6, 'twig A keeps all 6 leaves');
  assert.equal(leafX.filter((x) => x > 200).length, 2, 'twig B keeps 2 of 6: two thirds cut');
  assert.equal((svg.match(/class="cut"/g) || []).length, 4);
  const water = [...svg.matchAll(/class="tube-water" x="[\d.]+" y="([\d.]+)" width="[\d.]+" height="([\d.]+)"/g)].map((r) => [+r[1], +r[2]]);
  assert.equal(water.length, 2); same(water[0], water[1], 'both tubes start at the same level (the result is not drawn)');
  const tip = apply.find((q) => q.id === 'b7-pt-apply-sweet-potato-tips');
  assert.equal(tip.kind, 'real-world');
  assert.equal(apply.indexOf(tip), apply.findIndex((q) => q.id === 'a-greens') + 1);
  assert.match(right(tip), /^Củ nhỏ hơn, vì ít lá/);
  assert.match(tip.prompt.vi, /thật nhiều ngọn và lá/);
  assert.match(tip.figure.svg, /class="tuber-unknown"/); assert.match(tip.figure.svg, />\?</);
  [cut, tip].forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  [svg, tip.figure.svg].forEach((s) => nm3Fonts(s, 18));
});

const MIN_VI = 21;
/* Luật 91: đo chữ của MỌI hình trong bài, kể cả hình bị ảnh che trong khối <hinh-tro-choi>. Hệ số bề rộng 0,55 × cỡ chữ;
 * mép khung hở >= 2, mép ô hở >= 6, chữ không tràn đáy, VI–EN cách >= 1,1 lần cỡ chữ, hai nhãn cùng ngôn ngữ không đè nhau. */
function checkSvgRule91(svg, where) {
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1], H = +vb[2];
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  assert.ok(!svg.includes('&amp;amp;'), where + ': &amp;amp;');
  const attr = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' is not measured');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const m = mul(top.m, matrixOf(tok[2])), x = num(tok[2], 'x', 0), y = num(tok[2], 'y', 0);
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // a rotated rect is never a label box
      const p = at(m, x, y), r = at(m, x + num(tok[2], 'width', 0), y + num(tok[2], 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a)), k = Math.hypot(m[0], m[1]);
      assert.ok(attr(a, 'font-size'), where + ': missing font-size ' + tok[0]);
      const lang = /class="[^"]*\ben\b/.test(a) ? 'en' : /class="[^"]*\bvi\b/.test(a) ? 'vi' : '', fs = num(a, 'font-size', 0) * k;
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = num(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y = num(s.a, 'y', y) + num(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, num(s.a, 'x', num(a, 'x', 0)), y), w = txt.length * 0.55 * fs, anc = attr(a, 'text-anchor') || 'start';
        const left = anc === 'middle' ? p[0] - w / 2 : anc === 'end' ? p[0] - w : p[0];
        texts.push({ txt, x: p[0], y: p[1], fs, lang, bi: top.bi, left, right: left + w });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);
  for (let id = 1; id <= biId; id++) {
    const v = texts.filter((t) => t.bi === id && t.lang === 'vi').pop(), e = texts.find((t) => t.bi === id && t.lang === 'en');
    if (v && e && Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI/EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  texts.forEach((t, i) => {
    const tag = ' "' + t.txt + '" [' + t.left.toFixed(1) + ',' + t.right.toFixed(1) + '] y=' + t.y.toFixed(1);
    assert.ok(t.fs >= (t.lang === 'vi' ? MIN_VI : 18) - 1e-6, where + ': font-size ' + t.fs + tag);
    assert.ok(t.left >= 2, where + ': left edge' + tag);
    assert.ok(t.right <= W - 2, where + ': right edge' + tag + ' W=' + W);
    assert.ok(t.y - 0.8 * t.fs >= 2, where + ': top edge' + tag);
    assert.ok(t.y + 0.25 * t.fs <= H - 2, where + ': bottom edge' + tag + ' H=' + H);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.left >= box.x + 6 && t.right <= box.x + box.w - 6, where + ': box side' + tag + ' in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(t.y + 0.25 * t.fs <= box.y + box.h - 1, where + ': box bottom' + tag + ' box to ' + (box.y + box.h));
    }
    texts.slice(i + 1).forEach((u) => {
      const over = t.left < u.right - 2 && u.left < t.right - 2 && t.y - 0.72 * t.fs < u.y + 0.2 * u.fs - 1 && u.y - 0.72 * u.fs < t.y + 0.2 * t.fs - 1;
      assert.ok(!over, where + ': labels overlap' + tag + ' × "' + u.txt + '"');
    });
  });
}
/* figures written in the <hinh-tro-choi> block, also those hidden under a photo */
const blockSource = /extendLesson\("[^"]+", (\{[\s\S]*?\n\})\);/.exec(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8'));
const allDrawn = () => {
  const list = drawn.map((s) => [s.where, s.svg]), J = JSON.parse(blockSource[1]);
  (function walk(o, p) { if (!o || typeof o !== 'object') return; Object.keys(o).forEach((k) => (k === 'svg' && typeof o[k] === 'string' ? list.push(['block' + p, o[k]]) : walk(o[k], p + '/' + k))); })(J, '');
  return list;
};

test('NC-NEON-28: version 8 và luật 91 cho mọi hình SVG vẽ tay, kể cả hình ẩn dưới ảnh', () => {
  assert.equal(lesson.version, 8);
  const list = allDrawn();
  assert.ok(list.some(([w]) => /a-transplant/.test(w)) && list.some(([w]) => /a-fertiliser/.test(w)), 'hidden figures are scanned');
  list.forEach(([where, svg]) => checkSvgRule91(svg, where));
  /* a label that is the same in both languages is drawn once */
  list.forEach(([where, svg]) => [...svg.matchAll(/class="vi"[^>]*>([^<]*)<\/text><text class="en"[^>]*>([^<]*)</g)].forEach((r) => assert.notEqual(r[1], r[2], where + ' doubled label ' + r[1])));
  const box = (inner, h) => '<svg viewBox="0 0 400 ' + (h || 120) + '">' + inner + '</svg>';
  const pair = (x, y, gap, es) => '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="middle" font-size="' + es + '">Forest</text></g>';
  checkSvgRule91(box('<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(100, 40, 25, 18) + '</g>'), 'positive case');
  const bad = (inner, re) => assert.throws(() => checkSvgRule91(box(inner), 'neg'), re);
  bad('<text class="vi" x="200" y="50" text-anchor="middle" font-size="18">Nhỏ</text>', /font-size/);
  bad('<text class="vi" x="30" y="50" text-anchor="middle" font-size="22">Tràn mép</text>', /left edge/);
  bad('<text class="vi" x="370" y="50" text-anchor="middle" font-size="22">Lệch phải</text>', /right edge/);
  bad('<g transform="translate(150,0)"><g transform="translate(200 0)"><text class="vi" x="0" y="50" font-size="22">Rừng xanh</text></g></g>', /right edge/);
  bad('<text class="vi" x="200" y="50" text-anchor="middle" font-size="22"><tspan x="20">Tràn trái</tspan></text>', /left edge/);
  bad('<text class="vi" x="200" y="117" text-anchor="middle" font-size="22">Đáy</text>', /bottom edge/);
  bad('<rect x="20" y="20" width="220" height="60"/><text class="vi" x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box side/);
  bad('<rect x="20" y="20" width="220" height="60"/><text class="vi" x="130" y="79" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(pair(200, 40, 20, 18), /VI\/EN gap/);
  bad(pair(200, 40, 25, 16), /font-size/);
  bad('<text x="200" y="50" text-anchor="middle" font-size="22">CO₂</text><text class="vi" x="210" y="55" text-anchor="middle" font-size="22">Khí</text>', /overlap/);
  bad('<text class="vi" x="200" y="50" text-anchor="middle" font-size="22">N &amp;amp; P</text>', /amp/);
});
