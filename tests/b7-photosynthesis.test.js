/* Leaf-factory model, drawings (counted by class), questions and structure for b7-photosynthesis.
 * Vietnamese wording is NOT checked (only non-empty). Blocks are found by type / position; `en` only where noted. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, isPhoto } = require('./helpers');

const { KL } = load({ lessons: ['b7-photosynthesis'] });
const M = KL.widgets['b7-photosynthesis/leaf-factory'].model;
const lesson = KL.lessons['b7-photosynthesis'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chainBlocks = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const widgetSrc = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b7-photosynthesis', 'widgets.js'), 'utf8');

/* ---------- reading SVG strings ---------- */
const cls = (svg, name) => count(svg, new RegExp('class="' + name + '"', 'g'));
const molecules = (svg) => [...svg.matchAll(/<g class="mol mol-(\w+)">(.*?)<\/g>/g)].map((r) => ({
  kind: r[1],
  C: count(r[2], /class="atom atom-C"/g), O: count(r[2], /class="atom atom-O"/g), H: count(r[2], /class="atom atom-H"/g),
  atoms: count(r[2], /class="atom /g)
}));
const nMol = (svg, kind) => molecules(svg).filter((m) => m.kind === kind).length;
const nGlucose = (svg) => cls(svg, 'glucose');
const nChloro = (svg) => cls(svg, 'chloro');
const nBubble = (svg) => cls(svg, 'bubble');
const stomata = (svg) => [...svg.matchAll(/<g class="stoma" data-state="(\w+)">/g)].map((r) => r[1]);
const nArrow = (svg) => count(svg, /class="arrow"/g);
const nDrop = (svg) => cls(svg, 'drop');
const bars = (svg) => {
  const o = {};
  [...svg.matchAll(/<rect class="bar bar-(\w+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="6" fill="[^"]+" stroke="([^"]+)" stroke-width="([\d.]+)"/g)]
    .forEach((r) => { o[r[1]] = { x: +r[2], y: +r[3], w: +r[4], h: +r[5], stroke: r[6], sw: +r[7] }; });
  return o;
};
const curves = (svg) => [...svg.matchAll(/<path class="curve" d="M([^"]+)"/g)]
  .map((r) => r[1].split(' L').map((p) => p.split(',').map(Number)));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');
const drawnFigures = figures.filter((f) => !isPhoto(f.fig.svg));   // AI pictures are checked by tests/lesson-images.test.js

const [exchange, energy, inputs, outputs, equation] = chainBlocks[0].items.map(svgOf);
const [blade, chloroPic, veins, stomaPic] = chainBlocks[1].items.map(svgOf);
const [lightPic, waterPic, co2Pic, tempPic, limitPic] = chainBlocks[2].items.map(svgOf);
const [iodinePic, pondweedPic] = chainBlocks[3].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);
const tankPic = svgOf(steps.apply.figure);
const woodPic = svgOf(checks[0].figure);
const cactusPic = svgOf(practice.find((q) => q.id === 'p-cactus').figure);
const kp = steps.summary.keyPoints.map(svgOf);

/* ================= 1. the pure model ================= */
test('the lesson validates, has the expected id, version and structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-photosynthesis');
  assert.equal(lesson.version, 10);   // 10/12: anh AI; 11/12: nguồn mở đợt 3; 16/12: chữ Anh hai dòng, quang năng vào khung
  same(blocks.map((b) => b.type + (b.kind ? ':' + b.kind : '')), [
    'text', 'chain', 'check', 'callout:myth', 'chain', 'callout:model', 'chain', 'check', 'check', 'chain', 'check', 'figure', 'callout:warning', 'callout:model']);
  assert.ok(blocks.length <= 14, 'at most 14 blocks in step 3');
  same(chainBlocks.map((c) => c.items.length), [5, 4, 5, 2]);
  assert.equal(checks.length, 4);
});

test('manifest: grade 7 biology, no prerequisites', () => {
  const n = KL.nodes['b7-photosynthesis'];
  assert.ok(n, 'in the manifest');
  assert.equal(n.grade, 7);
  same(n.prerequisites, []);
});

test('the model constants are the ones the lesson describes', () => {
  same(M.LIGHT, [0, 0.3, 0.7, 1]);
  same(M.WATER, [0.25, 0.65, 1]);
  same(M.CO2, [0.2, 0.55, 1]);
  same(M.DEFAULT, { light: 2, water: 2, co2: 1, temp: 30 });
});

test('norm: fills the defaults and clamps levels to the allowed range', () => {
  same(M.norm(), M.DEFAULT);
  same(M.norm({}), M.DEFAULT);
  same(M.norm({ light: 9, water: -3, co2: 7 }), { light: 3, water: 0, co2: 2, temp: 30 });
  same(M.norm({ light: 1.4, temp: 12 }), { light: 1, water: 2, co2: 1, temp: 12 });
  same(M.norm({ light: 'x' }).light, 0);
});

test('tempFactor: the listed values, and exactly 1 only between 25 and 35 degrees', () => {
  const want = { 0: 0, 5: 0.1, 10: 0.2, 15: 0.47, 20: 0.73, 25: 1, 30: 1, 35: 1, 40: 0.5, 45: 0.15, 50: 0 };
  Object.keys(want).forEach((t) => assert.equal(M.tempFactor(+t), want[t], t + ' °C'));
  for (let t = -10; t <= 60; t += 0.5) {
    const f = M.tempFactor(t);
    assert.ok(f >= 0 && f <= 1, t);
    assert.equal(f === 1, t >= 25 && t <= 35, 'factor 1 only in 25..35, at ' + t);
  }
  assert.equal(M.tempFactor(-5), 0);
  assert.equal(M.tempFactor(60), 0);
});

test('tempFactor rises up to 25, stays flat to 35, then falls', () => {
  for (let t = 0; t < 25; t += 1) assert.ok(M.tempFactor(t + 1) >= M.tempFactor(t), 'rising ' + t);
  for (let t = 35; t < 50; t += 1) assert.ok(M.tempFactor(t + 1) <= M.tempFactor(t), 'falling ' + t);
});

test('factors: the four numbers behind a state', () => {
  same(M.factors(M.DEFAULT), { light: 0.7, water: 1, co2: 0.55, temp: 1 });
  same(M.factors({ light: 3, water: 0, co2: 2, temp: 40 }), { light: 1, water: 0.25, co2: 1, temp: 0.5 });
});

/* every combination the widget offers: light 0-3, water 0-2, CO2 0-2, temperature 0..50 step 5 */
const ALL = [];
for (let light = 0; light <= 3; light++) for (let water = 0; water <= 2; water++) for (let co2 = 0; co2 <= 2; co2++) for (let temp = 0; temp <= 50; temp += 5) ALL.push({ light, water, co2, temp });

test('rate = min(light, water, CO2) x temperature, rounded to 2 decimals, for all 396 states', () => {
  assert.equal(ALL.length, 396);
  ALL.forEach((s) => {
    const ref = Math.round(Math.min(M.LIGHT[s.light], M.WATER[s.water], M.CO2[s.co2]) * M.tempFactor(s.temp) * 100) / 100;
    assert.equal(M.rate(s), ref, JSON.stringify(s));
    assert.ok(M.rate(s) >= 0 && M.rate(s) <= 1);
  });
});

test('the default state: rate .55, limited by CO2, 4 bubbles', () => {
  assert.equal(M.rate(M.DEFAULT), 0.55);
  assert.equal(M.limiting(M.DEFAULT), 'co2');
  assert.equal(M.bubbles(M.DEFAULT), 4);
  assert.equal(M.rate(), 0.55);
});

test('saturation: strong light (3) is no faster than medium light while CO2 is short', () => {
  const s3 = Object.assign({}, M.DEFAULT, { light: 3 });
  assert.equal(M.rate(s3), 0.55);
  assert.equal(M.rate(s3), M.rate(M.DEFAULT));
  assert.equal(M.limiting(s3), 'co2');
});

test('strong light + extra CO2: rate 1, nothing is short, 8 bubbles', () => {
  const s = { light: 3, water: 2, co2: 2, temp: 30 };
  assert.equal(M.rate(s), 1);
  assert.equal(M.limiting(s), null);
  assert.equal(M.bubbles(s), 8);
});

test('darkness: rate 0 and no bubbles at any water, CO2 and temperature', () => {
  ALL.filter((s) => s.light === 0).forEach((s) => {
    assert.equal(M.rate(s), 0, JSON.stringify(s));
    assert.equal(M.bubbles(s), 0);
    assert.equal(M.glucose(s, 5), 0);
  });
});

test('medium light + no water: rate .25, 2 bubbles, closed stomata', () => {
  const s = { light: 2, water: 0, co2: 1, temp: 30 };
  assert.equal(M.rate(s), 0.25);
  assert.equal(M.bubbles(s), 2);
  assert.equal(M.stomata(s), 'closed');
  assert.equal(M.limiting(s), 'water');
});

test('rate never goes down when light, water or CO2 goes up (any temperature)', () => {
  ALL.forEach((s) => {
    ['light', 'water', 'co2'].forEach((k) => {
      const max = { light: 3, water: 2, co2: 2 }[k];
      if (s[k] < max) {
        const up = Object.assign({}, s, { [k]: s[k] + 1 });
        assert.ok(M.rate(up) >= M.rate(s), k + ' up from ' + JSON.stringify(s));
      }
    });
  });
});

test('rate is biggest in 25-35 degrees: no other temperature beats it, and 25..35 are equal', () => {
  for (let light = 0; light <= 3; light++) for (let water = 0; water <= 2; water++) for (let co2 = 0; co2 <= 2; co2++) {
    const at = (temp) => M.rate({ light, water, co2, temp });
    const best = at(30);
    [25, 30, 35].forEach((t) => assert.equal(at(t), best));
    for (let t = 0; t <= 50; t += 5) assert.ok(at(t) <= best, light + water + co2 + ' at ' + t);
    for (let t = 0; t <= 50; t += 5) if (t < 25 || t > 35) assert.ok(best === 0 || at(t) < best, 'outside range is slower at ' + t);
  }
});

test('limiting: the smallest factor (ties go light, water, CO2, temperature); null exactly when rate is 1', () => {
  ALL.forEach((s) => {
    const f = M.factors(s), lim = M.limiting(s);
    assert.equal(lim === null, M.rate(s) === 1, JSON.stringify(s));
    if (lim !== null) {
      assert.equal(f[lim], Math.min(f.light, f.water, f.co2, f.temp), JSON.stringify(s));
      const order = ['light', 'water', 'co2', 'temp'];
      assert.equal(order.find((k) => f[k] === f[lim]), lim, 'first of the tied factors: ' + JSON.stringify(s));
    }
  });
  assert.equal(M.limiting({ light: 0, water: 2, co2: 2, temp: 0 }), 'light', 'tie at 0: light first');
  assert.equal(M.limiting({ light: 3, water: 0, co2: 2, temp: 30 }), 'water');
  assert.equal(M.limiting({ light: 3, water: 2, co2: 2, temp: 45 }), 'temp');
  assert.equal(M.limiting({ light: 1, water: 2, co2: 2, temp: 30 }), 'light');
});

test('stomata follows the water level; bubbles = round(rate x 8); glucose = rate x 10 x hours', () => {
  same([0, 1, 2].map((water) => M.stomata({ water })), ['closed', 'half', 'open']);
  ALL.forEach((s) => assert.equal(M.bubbles(s), Math.round(M.rate(s) * 8), JSON.stringify(s)));
  assert.equal(M.glucose(M.DEFAULT, 1), 5.5);
  assert.equal(M.glucose(M.DEFAULT, 2), 11);
  assert.equal(M.glucose(M.DEFAULT), 5.5, 'default 1 hour');
  assert.equal(M.glucose(M.DEFAULT, 0), 0);
  assert.equal(M.glucose({ light: 3, water: 2, co2: 2, temp: 30 }, 6), 60);
  ALL.forEach((s) => assert.equal(M.glucose(s, 3), Math.round(M.rate(s) * 10 * 3 * 10) / 10, JSON.stringify(s)));
});

test('equation: water + carbon dioxide -> glucose + oxygen, with light and chlorophyll', () => {
  const e = M.equation();
  assert.equal(e.en, 'Water + Carbon dioxide → Glucose + Oxygen');
  assert.ok(e.vi.trim().length > 0);
  same(e.inputs, ['water', 'carbon dioxide']);
  same(e.outputs, ['glucose', 'oxygen']);
  same(e.needs, ['light', 'chlorophyll']);
  same(e.energy, { from: 'light', to: 'chemical' });
});

test('iodine: the whole truth table of the starch test (8 combinations)', () => {
  const rows = [
    /* dark cover sun -> open covered proves */
    [false, false, false, 'blue', 'blue', false],
    [false, false, true, 'blue', 'blue', false],
    [false, true, false, 'blue', 'blue', false],
    [false, true, true, 'blue', 'blue', false],
    [true, false, false, 'pale', 'pale', false],
    [true, false, true, 'blue', 'blue', false],
    [true, true, false, 'pale', 'pale', false],
    [true, true, true, 'blue', 'pale', true]
  ];
  rows.forEach(([dark, cover, sun, open, covered, proves]) => {
    same(M.iodine({ dark, cover, sun }), { open, covered, proves }, JSON.stringify({ dark, cover, sun }));
  });
  [false, true].forEach((dark) => [false, true].forEach((cover) => [false, true].forEach((sun) => {
    const r = M.iodine({ dark, cover, sun });
    assert.equal(r.open, !dark || sun ? 'blue' : 'pale');
    assert.equal(r.covered, !dark || (sun && !cover) ? 'blue' : 'pale');
    assert.equal(r.proves, dark && cover && sun);
  })));
  assert.equal(M.iodine().proves, false);
  assert.equal(M.iodine({}).open, 'blue');
});

/* ================= 2. drawings ================= */
test('every figure: viewBox, no NaN, balanced text and groups, alt in both languages, no Vietnamese in en', () => {
  assert.equal(figures.length, 46, 'found ' + figures.length + ' figures');   // 41 drawn + 5 AI pictures (tools/anh-ai.js); +3 nguồn mở đợt 3
  assert.equal(drawnFigures.length, 41);
  drawnFigures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.match(s, /questions\.\d+\.items\.\d+$/.test(where) ? /^<svg viewBox="0 0 200 \d+"/ : /^<svg viewBox="0 0 400 \d+"/, where);   // drag-game tiles are 200 wide
    assert.ok(!/NaN|undefined|Infinity|\[object/.test(s), where + ' has a bad number');
    assert.equal(count(s, /<text[ >]/g), count(s, /<\/text>/g), where + ' <text> balanced');
    assert.equal(count(s, /<g[ >]/g), count(s, /<\/g>/g), where + ' <g> balanced');
    assert.ok(fig.alt && fig.alt.vi.trim().length > 0 && fig.alt.en.trim().length > 0, where + ' alt');
    assert.ok(!VN.test(fig.alt.en), where + ' alt.en');
    const texts = [...s.matchAll(/<text[^>]*>(.*?)<\/text>/g)];
    texts.forEach((t) => assert.ok(t[1].trim().length > 0, where + ' empty <text>'));
    [...s.matchAll(/<text[^>]*class="en"[^>]*>(.*?)<\/text>/g)].forEach((t) => assert.ok(!VN.test(t[1]), where + ' en label: ' + t[1]));
  });
});

test('every molecule model counts its atoms: CO2 = 1 C + 2 O, O2 = 2 O, H2O = 1 O + 2 H', () => {
  const D = M.draw;
  const want = { co2: { C: 1, O: 2, H: 0 }, o2: { C: 0, O: 2, H: 0 }, h2o: { C: 0, O: 1, H: 2 } };
  let seen = 0;
  const check = (svg, where) => {
    molecules(svg).forEach((m) => {
      assert.ok(want[m.kind], where + ' unknown molecule ' + m.kind);
      same({ C: m.C, O: m.O, H: m.H }, want[m.kind], where + ' ' + m.kind);
      assert.equal(m.atoms, m.C + m.O + m.H);
      seen++;
    });
    /* every atom sits inside a molecule */
    assert.equal(count(svg, /class="atom /g), molecules(svg).reduce((n, m) => n + m.atoms, 0), where + ' loose atoms');
  };
  [D.co2(50, 50, 10), D.o2(50, 50, 10), D.h2o(50, 50, 10), D.co2(0, 0), D.o2(0, 0), D.h2o(0, 0)].forEach((s, i) => { check(s, 'draw ' + i); });
  drawnFigures.forEach(({ where, fig }) => check(fig.svg, where));
  for (let light = 0; light <= 3; light++) check(M.factorySvg({ light }), 'factory light ' + light);
  assert.ok(seen > 20, 'checked ' + seen + ' molecules');
});

test('molecule counts per picture: equation, map, exchange, outputs, energy', () => {
  assert.equal(nMol(equation, 'h2o'), 1); assert.equal(nMol(equation, 'co2'), 1); assert.equal(nMol(equation, 'o2'), 1); assert.equal(nGlucose(equation), 1);
  assert.equal(nMol(mapPic, 'h2o'), 1); assert.equal(nMol(mapPic, 'co2'), 2, 'map: raw materials + factors');
  assert.equal(nMol(mapPic, 'o2'), 2, 'map: products + meaning'); assert.equal(nGlucose(mapPic), 2);
  assert.equal(nMol(exchange, 'co2'), 1); assert.equal(nMol(exchange, 'o2'), 1); assert.equal(nDrop(exchange), 1);
  assert.equal(nMol(inputs, 'co2'), 1); assert.equal(nDrop(inputs), 2);
  assert.equal(nMol(outputs, 'o2'), 1);
  assert.equal(nMol(stomaPic, 'co2'), 1); assert.equal(nMol(stomaPic, 'o2'), 1);
  assert.equal(nMol(waterPic, 'co2'), 2);
  assert.equal(nGlucose(energy), 2);
  assert.equal(kp[0], equation, 'the summary reuses the equation picture');
});

test('starch is a chain of 5 glucose units (4 links); the outputs picture has 3 loose glucose + 5 in the chain', () => {
  const chain = M.draw.starch(0, 0, 5);
  assert.equal(nGlucose(chain), 5);
  assert.equal(count(chain, /<line /g), 4);
  [1, 2, 7].forEach((n) => assert.equal(nGlucose(M.draw.starch(0, 0, n)), n));
  assert.equal(nGlucose(outputs), 8);
  assert.ok(outputs.includes(M.draw.starch(100, 196, 5, 11)), 'the chain is in the picture');
});

test('chloroplasts: the zoomed cell has 8 around 1 nucleus; the factory leaf has 6; the leaf-parts picture 3', () => {
  assert.equal(nChloro(chloroPic), 8);
  assert.equal(count(chloroPic, /fill="#c4b5fd"/g), 1, 'one nucleus');
  assert.match(chainBlocks[1].items[1].alt.en, /8 green chloroplasts/);
  assert.equal(nChloro(M.factorySvg(M.DEFAULT)), 6);
  for (let light = 0; light <= 3; light++) assert.equal(nChloro(M.factorySvg({ light })), 6, 'light ' + light);
  assert.equal(nChloro(kp[2]), 3);
  assert.equal(nChloro(mapPic), 2);
});

test('stomata pictures: state classes match what the text says', () => {
  same(stomata(stomaPic), ['open']);
  same(stomata(waterPic), ['open', 'closed']);
  same(stomata(kp[2]), ['open']);
  same(stomata(M.draw.stoma(0, 0, 1, 'half')), ['half']);
  same(stomata(M.draw.stoma(0, 0, 1)), ['open']);
  /* the pore is narrower the less water there is: read the gap from the dark ellipse */
  const pore = (st) => +/<ellipse cx="[\d.-]+" cy="[\d.-]+" rx="([\d.]+)"/.exec(M.draw.stoma(0, 0, 1, st))[1];
  assert.ok(pore('open') > pore('half') && pore('half') > pore('closed'));
});

test('water picture: left has 3 drops and an open stoma, right a closed stoma with a cross', () => {
  assert.equal(nDrop(waterPic), 3);
  assert.equal(cls(waterPic, 'cross'), 1);
  const open = waterPic.indexOf('data-state="open"'), closed = waterPic.indexOf('data-state="closed"');
  assert.ok(open > -1 && closed > open);
  const cx = (i) => +/<ellipse cx="([\d.]+)"/.exec(waterPic.slice(i))[1];
  assert.ok(cx(open) < 200 && cx(closed) > 200, 'open on the left half, closed on the right half');
  assert.ok(+/<path class="cross" d="M([\d.]+)/.exec(waterPic)[1] > 200, 'the cross is on the closed side');
});

test('leaf-count pictures: blade has 1 leaf and 5 light arrows; veins 2 arrows; energy 1 leaf and 2 arrows', () => {
  assert.equal(count(blade, /class="leaf"/g), 1); assert.equal(nArrow(blade), 5);
  assert.equal(nArrow(veins), 2);
  assert.equal(count(energy, /class="leaf"/g), 1); assert.equal(count(energy, /class="sun"/g), 1); assert.equal(nArrow(energy), 2);
});

test('limit picture: bars light 1, water 1, CO2 .55 (red outline), temperature 1; rate bar .55 = rate(DEFAULT)', () => {
  const b = bars(limitPic), H = 130, base = 170;
  same(Object.keys(b).sort(), ['co2', 'light', 'rate', 'temp', 'water']);
  const f = M.factors({ light: 3, water: 2, co2: 1, temp: 30 });
  same(f, { light: 1, water: 1, co2: 0.55, temp: 1 });
  ['light', 'water', 'co2', 'temp'].forEach((k) => {
    assert.ok(Math.abs(b[k].h - f[k] * H) < 0.06, k + ' height ' + b[k].h);
    assert.ok(Math.abs(b[k].y + b[k].h - base) < 0.06, k + ' stands on the baseline');
  });
  assert.ok(Math.abs(b.rate.h - 0.55 * H) < 0.06);
  assert.equal(0.55, M.rate(M.DEFAULT), 'the picture rate is the default rate');
  assert.equal(b.rate.h, b.co2.h, 'rate bar is as tall as the lowest bar');
  assert.ok(b.co2.h < b.light.h);
  ['light', 'water', 'temp', 'rate'].forEach((k) => assert.notEqual(b[k].stroke, '#dc2626', k + ' not red'));
  assert.equal(b.co2.stroke, '#dc2626');
  assert.ok(b.co2.sw > b.light.sw, 'red outline is thicker');
  assert.equal(count(limitPic, /stroke="#dc2626" stroke-width="4"/g), 1, 'exactly one red outline');
  assert.equal(kp[3], limitPic, 'the summary reuses the limit picture');
  assert.equal(count(limitPic, /class="thermo"/g), 1);
});

test('graph pictures: light and CO2 rise then flatten/fall, temperature follows tempFactor point by point', () => {
  const lc = curves(lightPic);
  assert.equal(lc.length, 2);
  lc[0].slice(1).forEach((p, i) => assert.ok(p[1] <= lc[0][i][1] + 0.001, 'light curve rises (y goes up the page) at ' + i));
  lc[1].slice(1).forEach((p, i) => assert.ok(p[1] >= lc[1][i][1] - 0.001, 'harsh-light end falls at ' + i));
  assert.deepEqual(lc[0][lc[0].length - 1], lc[1][0], 'the two parts join');
  assert.ok(lc[0][0][1] === 170 && lc[1][lc[1].length - 1][1] > lc[1][0][1]);
  const cc = curves(co2Pic);
  assert.equal(cc.length, 2);
  assert.equal(cc[0][0][1], 170, 'no photosynthesis at the start');
  cc[0].slice(1).forEach((p, i) => assert.ok(p[1] <= cc[0][i][1] + 0.001, 'CO2 curve rises at ' + i));
  cc[1].slice(1).forEach((p, i) => assert.ok(p[1] >= cc[1][i][1] - 0.001, 'poisoned end falls at ' + i));
  assert.deepEqual(cc[0][cc[0].length - 1], cc[1][0]);
  assert.equal(count(co2Pic, /fill="#fee2e2"/g), 1, 'red zone');
  const tc = curves(tempPic);
  assert.equal(tc.length, 1);
  assert.equal(tc[0].length, 11);
  tc[0].forEach((p, i) => {
    const c = i * 5;
    assert.ok(Math.abs(p[0] - (50 + 320 * c / 50)) < 0.06, 'x at ' + c);
    assert.ok(Math.abs(p[1] - (170 - 112 * M.tempFactor(c))) < 0.06, 'y at ' + c + ' °C');
  });
  const top = Math.min(...tc[0].map((p) => p[1]));
  same(tc[0].filter((p) => p[1] === top).map((p) => p[0]), [210, 242, 274], 'the peak covers 25, 30 and 35 degrees');
  const band = /<rect x="([\d.]+)" y="[\d.-]+" width="([\d.]+)" height="[\d.]+" fill="#dcfce7"/.exec(tempPic);
  assert.ok(band && Math.abs(+band[1] - 210) < 0.06 && Math.abs(+band[1] + +band[2] - 274) < 0.06, 'green band spans 25..35');
});

test('iodine picture: lit leaf blue-violet, covered strip pale', () => {
  assert.equal(count(iodinePic, /starch-blue/g), 1);
  assert.equal(count(iodinePic, /starch-pale/g), 1);
  assert.ok(iodinePic.indexOf('starch-blue') < iodinePic.indexOf('starch-pale'), 'strip is drawn over the leaf');
  assert.equal(M.draw.colors.starch, '#3730a3');
  assert.ok(iodinePic.includes('fill="' + M.draw.colors.starch + '"') && iodinePic.includes('fill="' + M.draw.colors.pale + '"'));
});

test('pondweed picture: glass A (dark) has 0 bubbles, glass B (sun) 3 bubbles and the gas in the tube', () => {
  assert.equal(nBubble(pondweedPic), 3);
  [...pondweedPic.matchAll(/class="bubble" cx="([\d.]+)"/g)].forEach((r) => assert.ok(+r[1] > 200, 'bubble on the sunny side, x ' + r[1]));
  assert.equal(cls(pondweedPic, 'gas'), 1);
  assert.ok(+/class="gas" x="([\d.]+)"/.exec(pondweedPic)[1] > 200, 'gas only in the sunny tube');
  assert.equal(count(pondweedPic, /class="moon"/g), 1);
  assert.equal(count(pondweedPic, /class="sun"/g), 1);
  assert.ok(pondweedPic.indexOf('class="moon"') < pondweedPic.indexOf('class="sun"'));
});

test('fish tank: 6 bubbles, 3 sprigs of weed, 2 fish, and the alt says the same in English', () => {
  assert.equal(nBubble(tankPic), 6);
  assert.equal(count(tankPic, /<path d="M\d+,182 Q[^"]*" fill="none" stroke="#15803d" stroke-width="4"/g), 3, '3 stems');
  assert.equal(count(tankPic, /<ellipse /g), 12, '3 stems x 4 leaves');
  assert.equal(count(tankPic, /<path d="M\d+,\d+ q[^"]*Z[^"]*" fill="#(?:fb923c|facc15)"/g), 2, '2 fish');
  assert.equal(count(tankPic, /class="sun"/g), 1);
  const en = steps.apply.figure.alt.en;
  assert.match(en, /three sprigs/); assert.match(en, /6 small bubbles/); assert.match(en, /two fish/);
});

test('hook, wood, cactus, meaning and map pictures have their key parts', () => {
  assert.match(hookPic, /^<svg viewBox="0 0 400 250"/);
  assert.match(woodPic, /^<svg viewBox="0 0 400 240"/);
  assert.match(cactusPic, /^<svg viewBox="0 0 400 230"/);
  assert.match(mapPic, /^<svg viewBox="0 0 400 528"/);
  assert.equal(count(cactusPic, /class="sun"/g), 1);
  assert.equal(nMol(kp[4], 'o2'), 1);
  assert.equal(count(kp[4], /fill="#f97316"/g), 2, 'two fruits');
  assert.equal(count(mapPic, /class="sun"/g), 2, 'sun in the centre and in the factors box');
  assert.equal(count(mapPic, /class="thermo"/g), 1);
  assert.equal(nChloro(mapPic), 2);
});

/* ---------- the lab's own drawing ---------- */
test('factorySvg: viewBox, no NaN, balanced, for all 396 states', () => {
  ALL.forEach((s) => {
    const svg = M.factorySvg(s);
    assert.match(svg, /^<svg viewBox="0 0 400 300"/);
    assert.ok(!/NaN|undefined|Infinity/.test(svg), JSON.stringify(s));
    assert.equal(count(svg, /<text[ >]/g), count(svg, /<\/text>/g));
    assert.equal(count(svg, /<g[ >]/g), count(svg, /<\/g>/g));
    [...svg.matchAll(/<text[^>]*class="en"[^>]*>(.*?)<\/text>/g)].forEach((t) => assert.ok(!VN.test(t[1]), t[1]));
  });
});

test('factorySvg draws what the model says: bubbles, stoma, drops, moon or sun, glucose flow, cross', () => {
  ALL.forEach((s) => {
    const svg = M.factorySvg(s), key = JSON.stringify(s);
    assert.equal(nBubble(svg), M.bubbles(s), 'bubbles ' + key);
    same(stomata(svg), [M.stomata(s)]);
    assert.equal(nDrop(svg), [0, 2, 4][s.water], 'soil drops ' + key);
    assert.equal(count(svg, /class="moon"/g), s.light === 0 ? 1 : 0, 'moon ' + key);
    assert.equal(count(svg, /class="sun"/g), s.light === 0 ? 0 : 1, 'sun ' + key);
    assert.equal(count(svg, /class="glucose-flow"/g), M.rate(s) > 0 ? 1 : 0, 'glucose flow ' + key);
    assert.equal(cls(svg, 'cross'), s.water === 0 ? 1 : 0, 'cross ' + key);
    assert.equal(count(svg, /class="leaf"/g), 1);
    assert.equal(count(svg, /class="thermo"/g), 1);
    assert.equal(count(svg, /class="mol mol-co2"/g), 1);
  });
  assert.equal(stomata(M.factorySvg(M.DEFAULT, { inset: false })).length, 0, 'no inset, no zoomed stoma');
});

test('factorySvg: the thermometer mercury rises with the temperature', () => {
  const level = (temp) => +/<rect x="[\d.]+" y="([\d.]+)" width="7"/.exec(M.factorySvg({ temp }))[1];
  for (let t = 0; t < 50; t += 5) assert.ok(level(t + 5) < level(t), 'mercury rises ' + t);
});

test('iodineSvg: draws the plant preparation, then the result colours from the model', () => {
  [false, true].forEach((dark) => [false, true].forEach((cover) => [false, true].forEach((sun) => {
    const st = { dark, cover, sun }, key = JSON.stringify(st);
    const before = M.iodineSvg(st);
    assert.match(before, /^<svg viewBox="0 0 400 230"/);
    assert.ok(!/NaN|undefined/.test(before));
    assert.equal(count(before, /class="leaf"/g), 1, key);
    assert.equal(count(before, /class="paper"/g), cover ? 1 : 0, 'paper ' + key);
    assert.equal(count(before, /class="moon"/g), dark ? 1 : 0, 'moon ' + key);
    assert.equal(count(before, /class="sun"/g), sun ? 1 : 0, 'sun ' + key);
    assert.equal(count(before, /starch-/g), 0);
    const after = M.iodineSvg(Object.assign({ tested: true }, st)), r = M.iodine(st);
    assert.ok(!/NaN|undefined/.test(after));
    assert.equal(count(after, /class="paper"/g), 0, 'paper is off for the test ' + key);
    assert.equal(count(after, new RegExp('class="leaf starch-' + r.open + '"', 'g')), 1, 'leaf colour ' + key);
    const other = r.open === 'blue' ? 'pale' : 'blue';
    assert.equal(count(after, new RegExp('class="starch-' + (cover ? r.covered : 'none') + '"', 'g')), cover ? 1 : 0, 'covered strip ' + key);
    assert.equal(count(after, new RegExp('starch-' + other, 'g')), cover && r.covered === other ? 1 : 0, 'no stray colour ' + key);
  })));
});

/* ================= 3. questions ================= */
const allMcq = checks.concat(practice, apply).filter((q) => q.type === 'mcq');

test('every mcq has exactly one correct option, and every option has bilingual text and feedback', () => {
  assert.equal(allMcq.length, 15);
  allMcq.forEach((q) => {
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    q.options.forEach((o, i) => { bi(o.text, q.id + ' option ' + i); bi(o.feedback, q.id + ' feedback ' + i); });
  });
});

test('option counts per question', () => {
  const n = {};
  allMcq.forEach((q) => { n[q.id] = q.options.length; });
  same(n, { 'c-wood': 4, 'c-greenhouse': 3, 'b7-pho-chk-claim': 3, 'b7-pho-chk-predict-variegated': 3, 'p-soil-error': 4, 'p-lamp': 3, 'b7-pho-whatif-glass-cover': 3, 'p-saturate': 3, 'b7-pho-same-idea': 3, 'p-cactus': 4, 'b7-pho-led-conclude': 3, 'a-fishtank': 3, 'a-shade': 4, 'a-density': 3, 'a-indoor': 3 });
});

test('hook: three options, the answer is index 1 and the reveal is bilingual', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3);
  assert.equal(h.answer, 1);
  assert.match(h.options[1].text.en, /water and carbon dioxide/);
  bi(h.scenario, 'scenario'); bi(h.prompt, 'prompt'); bi(h.reveal, 'reveal');
  h.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  assert.equal(h.figure.alt.en.length > 0, true);
});

test('correct answers by position: a-indoor is the second option, the rest the first', () => {
  allMcq.forEach((q) => {
    const want = q.id === 'a-indoor' ? 1 : 0;
    assert.equal(q.options.findIndex((o) => o.correct), want, q.id);
  });
});

test('question kinds are valid and spread', () => {
  const kinds = new Set(['explain', 'what-if', 'find-error', 'compute', 'real-world', 'predict', 'connect']);
  practice.concat(apply).forEach((q) => assert.ok(kinds.has(q.kind), q.id + ' kind ' + q.kind));
  same(practice.map((q) => q.id), ['p-sort', 'p-soil-error', 'p-lamp', 'b7-pho-whatif-glass-cover', 'p-saturate', 'b7-pho-same-idea', 'p-cactus', 'b7-pho-led-conclude']);
  same(apply.map((q) => q.id), ['a-fishtank', 'a-shade', 'a-density', 'a-indoor', 'a-ps-garden-sort', 'a-own']);
  assert.ok(apply.filter((q) => q.id !== 'a-ps-garden-sort').every((q) => q.kind === (q.id === 'a-fishtank' ? 'connect' : 'real-world')));
  assert.equal(new Set(practice.concat(apply).map((q) => q.kind)).size >= 5, true);
});

test('p-sort: 6 cards into raw material / product / condition, found by their English text', () => {
  const q = practice.find((x) => x.id === 'p-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['in', 'out', 'need']);
  q.buckets.forEach((b) => bi(b.label, 'bucket ' + b.id));
  assert.equal(q.items.length, 6);
  const bucketOf = (en) => q.items.find((i) => i.text.en === en).bucket;
  assert.equal(bucketOf('Water'), 'in');
  assert.equal(bucketOf('Carbon dioxide'), 'in');
  assert.equal(bucketOf('Glucose'), 'out');
  assert.equal(bucketOf('Oxygen'), 'out');
  assert.equal(bucketOf('Light'), 'need');
  assert.equal(bucketOf('Chlorophyll'), 'need');
  /* the cards agree with the model's equation */
  const e = M.equation();
  e.inputs.forEach((x) => assert.equal(bucketOf(x[0].toUpperCase() + x.slice(1)), 'in', x));
  e.outputs.forEach((x) => assert.equal(bucketOf(x[0].toUpperCase() + x.slice(1)), 'out', x));
  e.needs.forEach((x) => assert.equal(bucketOf(x[0].toUpperCase() + x.slice(1)), 'need', x));
  q.items.forEach((i) => { bi(i.text, 'item'); bi(i.feedback, 'item feedback'); assert.ok(q.buckets.some((b) => b.id === i.bucket)); });
  bi(q.prompt, 'prompt'); bi(q.explain, 'explain');
  assert.equal(new Set(q.items.map((i) => i.bucket)).size, 3);
});

test('b7-pho-chk-claim: the bars carry the numbers, are to scale, look alike, and one flat step refutes "always"', () => {
  const q = checks.find((x) => x.id === 'b7-pho-chk-claim'), svg = q.figure.svg;
  const bars = [...svg.matchAll(/class="claim-bar" data-n="(\d+)"[^>]* height="([\d.]+)" fill="([^"]+)"/g)];
  same(bars.map((b) => Number(b[1])), [10, 22, 22]);
  bars.forEach((b) => assert.equal(Number(b[2]), Number(b[1]) * 4));
  assert.equal(new Set(bars.map((b) => b[3])).size, 1);
  const right = q.options.find((o) => o.correct).text;
  assert.match(right.vi, /^Không.*40 cm.*20 cm/); assert.match(right.en, /^No.*40 cm.*20 cm/);
  assert.ok(!/không tăng|does not rise/.test(q.figure.alt.vi + q.figure.alt.en));
});

test('lampRun / claimHolds: the claim holds only with extra CO2 and enough water, the lamp off gives 0', () => {
  const holds = [];
  [0, 1, 2].forEach((co2) => [0, 1, 2].forEach((water) => {
    const run = M.lampRun({ co2, water });
    assert.equal(run.length, 4); assert.equal(run[0], 0);
    run.forEach((v, i) => { assert.equal(v, M.rate({ light: i, co2, water, temp: 30 })); if (i) assert.ok(v >= run[i - 1]); });
    if (M.claimHolds(run)) holds.push([co2, water]);
  }));
  same(holds, [[2, 2]]);
  /* the hint "enough water but low CO2" really is a counterexample */
  assert.equal(M.claimHolds(M.lampRun({ co2: 0, water: 2 })), false);
  /* the drawing is the run: bar heights 1.1 px per unit; no number before measuring */
  [null, M.lampRun({ co2: 1, water: 2 }), M.lampRun({ co2: 2, water: 2 })].forEach((run) => {
    const svg = M.lampSvg(run);
    checkSvgTextBounds(svg, 'lampSvg');
    const h = [...svg.matchAll(/class="run-bar"[^>]* height="([\d.]+)"/g)].map((x) => Number(x[1]));
    same(h, run ? run.filter((v) => v > 0).map((v) => +(Math.round(v * 100) * 1.1).toFixed(1)) : []);
    assert.equal(count(svg, />\?</g), run ? 0 : 4);
  });
});

test('questions agree with the model: greenhouse, saturation, temperature, lamp', () => {
  /* chain 3, last card: strong light, enough water, 30 C, little CO2 -> more light changes nothing, more CO2 helps */
  const gh = { light: 3, water: 2, co2: 1, temp: 30 };
  assert.equal(M.limiting(gh), 'co2');
  assert.equal(M.rate(gh), M.rate({ light: 2, water: 2, co2: 1, temp: 30 }));
  assert.ok(M.rate({ light: 3, water: 2, co2: 2, temp: 30 }) > M.rate(gh), 'adding CO2 does help');
  assert.ok(M.rate(gh) > 0, 'photosynthesis does not stop');
  /* c-greenhouse: light, water and CO2 are enough, 12 C -> temperature is short; heating to 28 C gives the full rate */
  const cold = { light: 3, water: 2, co2: 2, temp: 12 };
  assert.equal(M.limiting(cold), 'temp');
  assert.ok(M.rate(cold) > 0 && M.rate(cold) < 0.5);
  assert.equal(M.rate(Object.assign({}, cold, { temp: 28 })), 1);
  /* p-saturate: more CO2 raises the rate */
  assert.ok(M.rate({ light: 3, water: 2, co2: 2, temp: 30 }) > M.rate({ light: 3, water: 2, co2: 1, temp: 30 }));
  /* p-lamp: less light, fewer bubbles (when light is the shortest factor) */
  const room = { water: 2, co2: 2, temp: 30 };
  assert.ok(M.bubbles(Object.assign({ light: 1 }, room)) < M.bubbles(Object.assign({ light: 2 }, room)));
  assert.ok(M.bubbles(Object.assign({ light: 2 }, room)) < M.bubbles(Object.assign({ light: 3 }, room)));
  /* a-shade: too hot or too cold is slower than 25-35 */
  [5, 10, 40, 45].forEach((t) => assert.ok(M.rate({ light: 3, water: 2, co2: 2, temp: t }) < M.rate({ light: 3, water: 2, co2: 2, temp: 30 }), t + ' °C'));
});

test('review cards: 9 unique ids with front and back; the equation and limit cards carry the same pictures', () => {
  const c = steps.review.cards;
  assert.equal(c.length, 9);
  c.forEach((x) => { bi(x.front, x.id + ' front'); bi(x.back, x.id + ' back'); });
  same(c.filter((x) => x.figure).map((x) => x.id), ['equation', 'soil-myth', 'leaf-parts', 'limiting']);
  assert.equal(c.find((x) => x.id === 'equation').figure.svg, equation);
  assert.equal(c.find((x) => x.id === 'limiting').figure.svg, limitPic);
  assert.match(c.find((x) => x.id === 'equation').back.en, /Water \+ Carbon dioxide → Glucose \+ Oxygen/);
});

test('why step: chain items and key points have a picture and a bilingual line; callouts and texts are bilingual', () => {
  chainBlocks.forEach((c, i) => {
    bi(c.title, 'chain ' + i + ' title');
    c.items.forEach((it, j) => { bi(it.alt, 'chain ' + i + '.' + j + ' alt'); bi(it.text, 'chain ' + i + '.' + j + ' text'); });
  });
  steps.summary.keyPoints.forEach((k, i) => { bi(k.alt, 'keypoint ' + i + ' alt'); bi(k.text, 'keypoint ' + i); });
  assert.equal(steps.summary.keyPoints.length, 5);
  blocks.filter((b) => b.type === 'callout' || b.type === 'text').forEach((b) => bi(b.text, b.type));
  same(blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['myth', 'model', 'warning', 'model']);
  bi(steps.summary.figure.alt, 'map alt'); bi(steps.summary.figure.caption, 'map caption');
});

test('summary link, apply intro / mission and terms / videos are bilingual', () => {
  same(steps.summary.links.map((l) => l.lesson), ['p7-light-shadow']);
  steps.summary.links.forEach((l) => { bi(l.note, 'link note'); assert.ok(KL.nodes[l.lesson], 'linked lesson exists'); });
  bi(steps.apply.intro, 'apply intro'); bi(steps.apply.mission, 'mission'); bi(steps.explore.intro, 'explore intro');
  bi(lesson.summary, 'summary');
  assert.ok(lesson.terms.length >= 10);
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim() && t.en.trim(), 'term'); assert.ok(!VN.test(t.en), t.en); if (t.note) bi(t.note, 'term note'); });
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v) => { bi(v.title, 'video title'); require('./helpers').assertVideo(v); });
});

/* ================= 4. ids, text, explore ================= */
test('every question, card and task id is unique', () => {
  const ids = [].concat(checks.map((q) => q.id), practice.map((q) => q.id), apply.map((q) => q.id), steps.review.cards.map((c) => c.id), steps.explore.tasks.map((t) => t.id));
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids: ' + ids);
});

test('every {vi, en} pair in the lesson is non-empty, and en has no Vietnamese letters', () => {
  let n = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      n++;
      assert.ok(typeof o.vi === 'string' && o.vi.trim() && typeof o.en === 'string' && o.en.trim(), where + ' vi and en');
      assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(n > 150, 'checked ' + n + ' pairs');
});

test('the model and widget strings in en carry no Vietnamese letters', () => {
  const e = M.equation();
  assert.ok(!VN.test(e.en));
  assert.ok(M.equation().vi.trim().length > 0);
  const strings = widgetSrc.match(/en: '(?:[^'\\]|\\.)*'/g) || [];
  assert.ok(strings.length > 40, 'found ' + strings.length + ' English strings');
  strings.forEach((s) => assert.ok(!VN.test(s), s));
});

test('explore: the widget is registered and its five tasks match the ctx.done calls in widgets.js exactly', () => {
  assert.equal(steps.explore.widget, 'b7-photosynthesis/leaf-factory');
  assert.equal(typeof KL.widgets['b7-photosynthesis/leaf-factory'], 'function');
  const done = new Set([...widgetSrc.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]));
  const ids = steps.explore.tasks.map((t) => t.id);
  same(ids, ['dry', 'temp', 'iodine', 'claim', 'rule']);
  same([...done].sort(), [...ids].sort());
  ids.forEach((id) => assert.ok(done.has(id), id + ' is reported by the widget'));
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
});

test('the done conditions in the widget are the ones the tasks need', () => {
  assert.match(widgetSrc, /if \(!\(c\.yes && c\.no\)\) return;\s+ctx\.done\('claim'\)/);
  assert.match(widgetSrc, /if \(x\.ok\) ctx\.done\('rule'\)/);
  assert.match(widgetSrc, /if \(s\.water === 0 && s\.light > 0\) ctx\.done\('dry'\)/);
  assert.match(widgetSrc, /if \(\(s\.temp >= 40 \|\| s\.temp <= 10\) && s\.light > 0\) ctx\.done\('temp'\)/);
  assert.match(widgetSrc, /if \(io\.tested && model\.iodine\(io\)\.proves\) ctx\.done\('iodine'\)/);
});

test('each explore condition can be reached with the buttons the widget offers (read from the model)', () => {
  const clampTemp = (t) => Math.max(0, Math.min(50, t));
  /* dark: light level 0 exists */
  assert.ok(M.LIGHT.length === 4 && M.LIGHT[0] === 0);
  /* saturate: from the default (light Medium), Strong gives the same positive rate */
  const s0 = Object.assign({}, M.DEFAULT), s1 = Object.assign({}, s0, { light: 3 });
  assert.ok(M.rate(s1) > 0 && M.rate(Object.assign({}, s1, { light: 2 })) === M.rate(s1));
  /* dry: water level 0 with light on */
  const dry = Object.assign({}, s0, { water: 0 });
  assert.ok(dry.light > 0 && M.stomata(dry) === 'closed' && M.rate(dry) > 0);
  /* temp: from 30 in steps of -5 / +5 the widget reaches 10 and 40 with light on and a positive rate */
  let t = 30; while (t > 10) t = clampTemp(t - 5);
  assert.equal(t, 10);
  assert.ok(M.rate(Object.assign({}, s0, { temp: 10 })) > 0);
  t = 10; while (t < 40) t = clampTemp(t + 5);
  assert.equal(t, 40);
  assert.ok(M.rate(Object.assign({}, s0, { temp: 40 })) > 0);
  /* iodine: dark + cover + sun + test proves it */
  assert.equal(M.iodine({ dark: true, cover: true, sun: true }).proves, true);
  /* and only that one combination does */
  let proving = 0;
  [false, true].forEach((a) => [false, true].forEach((b) => [false, true].forEach((c) => { if (M.iodine({ dark: a, cover: b, sun: c }).proves) proving++; })));
  assert.equal(proving, 1);
});

/* Nguồn mở đợt 3 (11/12/2026): lá viền trắng (tự soạn) và kính trong (ý từ OpenSciEd MS v2.0 đơn vị 7.4, CC BY-NC 4.0). */
const nm3Fonts = (svg, floor) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= floor, t[0]);
});
test('nguồn mở đợt 3: white-edged leaf (predict, then result) and the clear-glass what-if', () => {
  const all = checks.concat(practice, apply), Q = (id) => all.find((x) => x.id === id);
  const rightVi = (q) => q.options.find((o) => o.correct).text.vi;
  const vg = Q('b7-pho-chk-predict-variegated');
  assert.equal(vg.kind, 'predict');
  assert.match(rightVi(vg), /^Không xanh tím, vì thiếu diệp lục/);
  /* the question leaf is green in the middle and white at the edge: no iodine colours, a "?" on the edge */
  assert.equal(cls(vg.figure.svg, 'leaf leaf-edge'), 1); assert.equal(cls(vg.figure.svg, 'leaf-green'), 1);
  assert.equal(cls(vg.figure.svg, 'starch-blue') + cls(vg.figure.svg, 'starch-pale'), 0);
  assert.match(vg.figure.svg, />Viền trắng: \?</);
  /* the result figure comes right after the check and draws the SAME leaf after iodine */
  const i = blocks.findIndex((b) => b.type === 'check' && b.question === vg), res = blocks[i + 1];
  assert.equal(res.type, 'figure'); assert.match(res.caption.vi, /\(minh hoạ\)/);
  assert.equal(cls(res.svg, 'leaf starch-pale'), 1); assert.equal(cls(res.svg, 'starch-blue'), 1);
  const outlines = (svg) => [...svg.matchAll(/<path class="[^"]*" d="(M[^"]+ Z)"/g)].map((r) => r[1]);   // closed outlines only (not the sun-ray arrows)
  same(outlines(res.svg), outlines(vg.figure.svg), 'same leaf shape before and after');
  assert.equal(blocks[i + 2].kind, 'warning', 'placed before the safety callout');
  const gl = Q('b7-pho-whatif-glass-cover');
  assert.equal(gl.kind, 'what-if');
  assert.equal(practice.indexOf(gl), practice.findIndex((q) => q.id === 'p-lamp') + 1);
  assert.match(rightVi(gl), /^Chuyển xanh tím, vì ánh sáng xuyên qua kính/);
  assert.equal(cls(gl.figure.svg, 'paper'), 1); assert.equal(cls(gl.figure.svg, 'glass'), 1);
  assert.equal(cls(gl.figure.svg, 'starch-blue') + cls(gl.figure.svg, 'starch-pale'), 0, 'no result drawn');
  assert.match(gl.figure.svg, />\?</);
  [vg, gl].forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  [vg.figure.svg, res.svg, gl.figure.svg].forEach((s) => nm3Fonts(s, 18));
});

/* mọi chuỗi svg: hình đang hiện, và hình trong khối <hinh-tro-choi> bị ảnh che */
function allSvgStrings() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', 'b7-photosynthesis', 'lesson.js'), 'utf8');
  const extra = JSON.parse(src.match(/extendLesson\("b7-photosynthesis", (\{[\s\S]*?\n\})\);/)[1]);
  const out = drawnFigures.map(({ where, fig }) => [where, fig.svg]);
  (function walk(o, w) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') out.push([w, o.svg]);
    Object.keys(o).forEach((k) => walk(o[k], w + '.' + k));
  })(extra, 'hinh-tro-choi');
  return out;
}
/* Luật 91: đo chữ của MỌI svg trong bài (kể cả hình nằm dưới ảnh): hệ số rộng 0,55, mép trong 2..W-2, trong khung cách viền 6,
 * dòng cuối không tràn đáy, <tspan>, <g transform> lồng nhau (dịch, co, xoay), khoảng dòng VI/EN. */
const VI_MIN = 21;
function checkSvgTextBounds(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': viewBox');
  const W = +vb[1];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': &amp;amp; hiện thành chữ &amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
  const numOf = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const matrixOf = (tag) => {   // translate / scale / rotate, theo thứ tự viết
    let m = [1, 0, 0, 1, 0, 0];
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') {
        const a = v[0] * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = v[1] || 0, cy = v[2] || 0;
        m = mul(mul(mul(m, [1, 0, 0, 1, cx, cy]), [c, s, -s, c, 0, 0]), [1, 0, 0, 1, -cx, -cy]);
      } else assert.fail(where + ': transform ' + t[1] + ' chưa được đo');
    }
    return m;
  };
  const at = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
  const rects = [], texts = [];
  const stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<rect\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': thừa </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: mul(top.m, matrixOf(tok[1])), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[2] !== undefined) {
      const a = tok[2], m = mul(top.m, matrixOf(a));
      if (Math.abs(m[1]) > 1e-6 || Math.abs(m[2]) > 1e-6) continue;   // khung xoay không phải khung chữ
      const p = at(m, numOf(a, 'x', 0), numOf(a, 'y', 0)), r = at(m, numOf(a, 'x', 0) + numOf(a, 'width', 0), numOf(a, 'y', 0) + numOf(a, 'height', 0));
      rects.push({ x: Math.min(p[0], r[0]), y: Math.min(p[1], r[1]), w: Math.abs(r[0] - p[0]), h: Math.abs(r[1] - p[1]) });
    } else {
      const a = tok[3], m = mul(top.m, matrixOf(a));
      const k = Math.hypot(m[0], m[1]), fs = numOf(a, 'font-size', 18), isEn = /\bclass="[^"]*\ben\b/.test(a);
      const spans = [...tok[4].matchAll(/<tspan\b([^>]*)>([^<]*)<\/tspan>/g)].map((s) => ({ a: s[1], t: s[2] }));
      let y = numOf(a, 'y', 0);
      (spans.length ? spans : [{ a: '', t: tok[4] }]).forEach((s) => {
        y += numOf(s.a, 'dy', 0);
        const txt = plain(s.t);
        if (!txt) return;
        const p = at(m, numOf(s.a, 'x', numOf(a, 'x', 0)), y);
        texts.push({ txt, x: p[0], y: p[1], fs: fs * k, isEn, bi: top.bi, anchor: attr(a, 'text-anchor') || 'start' });
      });
    }
  }
  assert.equal(stack.length, 1, where + ': thiếu </g>');
  const boxes = rects.filter((r) => r.w > 24 && r.h >= 24 && r.w < W - 1);   // chỉ bỏ nền phủ hết khung
  for (let id = 1; id <= biId; id++) {
    const vis = texts.filter((t) => t.bi === id && !t.isEn), ens = texts.filter((t) => t.bi === id && t.isEn);
    if (!vis.length || !ens.length) continue;
    const v = vis[vis.length - 1], e = ens[0];
    if (Math.abs(v.x - e.x) < 40) assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ' VI/EN gap ' + (e.y - v.y) + ' < 1.1 x ' + v.fs + ' "' + e.txt + '"');
  }
  texts.forEach(({ txt, x, y, fs, anchor, isEn }) => {
    const min = isEn && W === 400 ? 18 : W < 400 ? 28 : VI_MIN;   // EN >= 18 ở khung 400; mọi chữ trong ô 200 >= 28
    assert.ok(fs >= min - 1e-6, where + ' font-size ' + fs + ' < ' + min + ' for "' + txt + '"');
    const estW = txt.length * 0.55 * fs;
    let left = x, right = x + estW;
    if (anchor === 'middle') { left = x - estW / 2; right = x + estW / 2; }
    else if (anchor === 'end') { left = x - estW; right = x; }
    assert.ok(left >= 2 && right <= W - 2, where + ' canvas overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] W=' + W);
    assert.ok(y - 0.8 * fs >= 2 && y + 0.25 * fs <= +vb[2] - 2, where + ' canvas overflow (vertical) "' + txt + '" y=' + y.toFixed(1) + ' H=' + vb[2]);
    const box = boxes.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h + 4)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(left >= box.x + 6 && right <= box.x + box.w - 6,
        where + ' box overflow "' + txt + '" [' + left.toFixed(1) + ',' + right.toFixed(1) + '] in [' + box.x + ',' + (box.x + box.w) + ']');
      assert.ok(y + 0.25 * fs <= box.y + box.h - 2, where + ' box bottom "' + txt + '" y=' + y.toFixed(1) + ' in box to ' + (box.y + box.h));
    }
  });
}

test('b7-photosynthesis: rule 91, every svg string (also those under a photo) keeps its text inside the picture and its box', () => {
  const all = allSvgStrings();
  assert.ok(all.length >= 40, 'found ' + all.length);
  all.forEach(([where, svg]) => checkSvgTextBounds(svg, where));
  const svg = (w, inner) => '<svg viewBox="0 0 ' + w + ' 120">' + inner + '</svg>';
  const pair = (enSize, enY) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="22">Rừng</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">Forest</text></g>';
  // nhãn hợp lệ phải qua, để biết các ca dưới trượt đúng vì lỗi đã cài
  checkSvgTextBounds(svg(400, '<rect x="100" y="20" width="200" height="80"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  const bad = (w, inner, re) => assert.throws(() => checkSvgTextBounds(svg(w, inner), 'neg'), re);
  bad(400, '<rect x="100" y="20" width="120" height="60" rx="8"/><text x="160" y="56" text-anchor="middle" font-size="22">Chuỗi chữ rất dài</text>', /box overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="190" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /box overflow/);
  bad(400, '<text x="30" y="56" text-anchor="middle" font-size="22">Tràn mép</text>', /canvas overflow/);
  bad(400, '<text x="370" y="56" text-anchor="middle" font-size="22">Lệch phải</text>', /canvas overflow/);
  bad(400, '<g transform="translate(150 0)"><g transform="translate(200 0)"><text x="0" y="56" font-size="22">Rừng xanh</text></g></g>', /canvas overflow/);
  bad(400, '<rect x="20" y="20" width="220" height="60" rx="8"/><text x="130" y="78" text-anchor="middle" font-size="22">Chạm đáy</text>', /box bottom/);
  bad(400, '<text x="200" y="117" text-anchor="middle" font-size="22">Chạm đáy</text>', /vertical/);
  bad(400, pair(17, 65), /font-size 17 < 18/);
  bad(400, pair(18, 63), /VI\/EN gap/);
  bad(400, '<g transform="scale(0.5)"><text x="200" y="56" font-size="22">Rừng</text></g>', /font-size 11 < 21/);
  bad(200, '<text x="100" y="56" text-anchor="middle" font-size="22">Rừng</text>', /font-size 22 < 28/);
  bad(480, '<text x="200" y="56" text-anchor="middle" font-size="22">Rừng</text>', /width 480/);
  bad(400, '<text x="200" y="56" text-anchor="middle" font-size="22">Cơm &amp;amp; rau</text>', /amp/);
  bad(400, '<text x="6" y="56" text-anchor="end" font-size="22">Rừng</text>', /canvas overflow/);
  bad(400, '<g transform="translate(-60 0)"><text x="100" y="56" text-anchor="middle" font-size="22"><tspan x="70">Rừng xanh</tspan></text></g>', /canvas overflow/);
  bad(400, '<text x="200" y="80" text-anchor="middle" font-size="22"><tspan x="200">Rừng</tspan><tspan x="200" dy="36">Biển</tspan></text>', /vertical/);
});

test('pictures hidden under photos are scanned too, and question pictures do not print their answers', () => {
  const by = Object.fromEntries(allSvgStrings().filter(([w]) => w.startsWith('hinh-tro-choi.figures.')).map(([w, v]) => [w.split('.')[2], v]));
  same(Object.keys(by).sort(), ['p-lamp', 'p-soil-error']);
  assert.ok(!/CO₂|starch|tinh bột/.test(by['p-soil-error']));
  /* c-wood: two sealed boxes, one plant, a "?" in each, no gas named */
  assert.equal(cls(woodPic, 'glass-box'), 2);
  assert.equal(count(woodPic, />\?</g), 2);
  assert.equal(count(woodPic, /class="mol /g), 0);
  assert.ok(!/CO₂|O₂|oxygen/i.test(woodPic));
  /* a-fishtank: night, lamp off, two fish, two sprigs, no bubbles, no arrow that tells who gives oxygen */
  const night = apply.find((q) => q.id === 'a-fishtank').figure.svg;
  assert.equal(count(night, /class="moon"/g), 1); assert.equal(cls(night, 'lamp-off'), 1);
  assert.equal(cls(night, 'fish'), 2); assert.equal(cls(night, 'weed'), 2);
  assert.equal(nBubble(night), 0); assert.equal(nArrow(night), 0);
  assert.match(night, /oxygen \?</); assert.ok(!/O₂/.test(night));
  /* sort tiles carry no words at all, so they cannot name the group */
  apply.find((q) => q.id === 'a-ps-garden-sort').items.forEach((i) => assert.ok(!/<text/.test(i.svg), i.text.en));
});

test('data questions: the numbers in the prompts lead to the marked answers', () => {
  const Q = (id) => practice.concat(apply, checks).find((q) => q.id === id);
  const right = (id) => Q(id).options.find((o) => o.correct).text;
  /* p-saturate: weak light 20 -> 20 with CO2, strong light 40 -> 60; both languages carry the same numbers */
  ['vi', 'en'].forEach((l) => same(Q('p-saturate').prompt[l].match(/\d+/g).map(Number).sort((a, b) => a - b), [20, 20, 28, 40, 60]));
  const rate = { weak: { plain: 20, co2: 20 }, strong: { plain: 40, co2: 60 } };
  assert.equal(rate.weak.co2 - rate.weak.plain, 0); assert.ok(rate.strong.plain > rate.weak.plain); assert.ok(rate.strong.co2 > rate.strong.plain);
  assert.match(right('p-saturate').en, /^Turn on lamps/);
  /* a-shade: more light but too hot and slower */
  assert.match(Q('a-shade').prompt.en, /28 °C, photosynthesis rate 50;.*41 °C, rate 20/);
  assert.equal(M.tempFactor(28), 1); assert.ok(M.tempFactor(41) < 0.5);
  assert.match(right('a-shade').en, /shade/);
  /* c-greenhouse: 12 °C and a prompt that does not say which factor is the weak one */
  assert.match(Q('c-greenhouse').prompt.en, /12 °C/);
  assert.doesNotMatch(Q('c-greenhouse').prompt.en, /\b(but|only 12|cold)\b/);
  assert.match(right('c-greenhouse').en, /28 °C/);
  /* the variegated prompt leaves the missing chlorophyll for the child to work out */
  assert.doesNotMatch(Q('b7-pho-chk-predict-variegated').prompt.vi + Q('b7-pho-chk-predict-variegated').figure.svg, /diệp lục/);
  /* led: the prompt says what was not measured, so "lacks CO2" goes beyond the data */
  assert.match(Q('b7-pho-led-conclude').prompt.vi, /chưa đo nước và nhiệt độ/);
  assert.match(right('b7-pho-led-conclude').vi, /^Chưa chắc/);
});
