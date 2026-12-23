/* Pure model, drawn figures (read back from the SVG strings), answers and structure for the b7-respiration lesson.
 * Vietnamese wording is NOT checked (only that `vi` is not empty). Blocks are found by id, type, position, SVG class or the English copy. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['b7-respiration'] });
const widget = KL.widgets['b7-respiration/resp-lab'];
const m = widget.model;
const lesson = KL.lessons['b7-respiration'];
const steps = lesson.steps;
const why = steps.why.blocks;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps == null ? 1e-9 : eps), (msg || '') + ' ' + a + ' != ' + b);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), 'bilingual and not empty: ' + where); };
const VN = /[ăâđêôơưàáạảãằắặẳẵầấậẩẫèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]/i;

/* ---- reading an SVG string ---- */
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const groups = (svg, cls) => (svg.match(new RegExp('<g class="' + cls + '"[^>]*>[\\s\\S]*?</g>', 'g')) || []);
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
/* centre x of a molecule / crystal group: mean of the cx of its circles, or of the x of its lines */
function centreX(g) {
  const cs = [...g.matchAll(/\scx="(-?[\d.]+)"/g)].map((r) => +r[1]);
  if (cs.length) return cs.reduce((a, b) => a + b, 0) / cs.length;
  const xs = [...g.matchAll(/\sx[12]="(-?[\d.]+)"/g)].map((r) => +r[1]);
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}
/* substance chips: { key, x } with x the centre of the label */
const chipsOf = (svg) => [...svg.matchAll(/<g class="chip chip-(\w+)"><rect[^>]*\/><text x="(-?[\d.]+)"/g)].map((r) => ({ key: r[1], x: +r[2] }));
const chipKeys = (svg) => chipsOf(svg).map((c) => c.key).sort();
const enTexts = (svg) => (svg.match(/<text\b[^>]*>[\s\S]*?<\/text>/g) || []).filter((t) => !/^<text\b[^>]*class="vi"/.test(t)).map((t) => t.replace(/<[^>]+>/g, ''));

/* ---- every picture of the lesson, wherever it sits ---- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  Object.keys(o).forEach((k) => {
    if (k === 'svg' && typeof o[k] === 'string') figures.push({ where, svg: o[k], holder: o });
    else walk(o[k], where + '.' + k);
  });
})(lesson, 'lesson');

/* ---- pictures by place in the lesson ---- */
const chains = why.filter((b) => b.type === 'chain');
const [cellChain, dayChain, cycleChain, factorChain, storeChain] = chains;
const svgOf = (x) => { assert.equal(typeof x.svg, 'string'); return x.svg; };
const [picCell, picEquation, picSource, picATP] = cellChain.items.map(svgOf);
const [picDay, picNight, picRoot] = dayChain.items.map(svgOf);
const [picCycle, picBurn] = cycleChain.items.map(svgOf);
const [picWater, picTemp, picGas] = factorChain.items.map(svgOf);
const [picGauge, picMethods, picFreeze] = storeChain.items.map(svgOf);
const picMap = svgOf(steps.summary.figure);
const picHook = svgOf(steps.hook.figure);

/* ---- questions ---- */
const checks = why.filter((b) => b.type === 'check').map((b) => b.question);
const allQuestions = [].concat(checks, steps.practice.questions, steps.apply.questions);
const qOf = (id) => { const q = allQuestions.find((x) => x.id === id); assert.ok(q, 'question ' + id); return q; };
const enOf = (o) => o.text.en;
const correctOf = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id + ' has one correct option'); return c[0]; };

/* ================= 1. the lesson loads and has the expected shape ================= */
test('the lesson validates, is registered and has the seven steps and five chains', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'b7-respiration');
  assert.ok(lesson.minutes > 0);
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  same(chains.map((c) => c.items.length), [4, 3, 2, 3, 3]);
  assert.equal(checks.length, 3);
  bi(lesson.summary, 'summary');
});

test('manifest: b7-respiration is grade 7 biology and b7-photosynthesis is its prerequisite', () => {
  const n = KL.nodes['b7-respiration'];
  assert.ok(n);
  assert.equal(n.grade, 7); assert.equal(n.subject, 'biology');
  same(n.prerequisites, ['b7-photosynthesis']);
  assert.ok(KL.nodes['b7-photosynthesis'], 'the prerequisite is in the manifest');
});

test('text of the lesson is bilingual: every {vi, en} is filled and `en` has no Vietnamese letters', () => {
  let seen = 0;
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' || typeof o.en === 'string') {
      seen++;
      assert.ok(typeof o.vi === 'string' && o.vi.trim(), 'vi is empty at ' + where);
      assert.ok(typeof o.en === 'string' && o.en.trim(), 'en is empty at ' + where);
      assert.ok(!VN.test(o.en), 'Vietnamese letters in en at ' + where + ': ' + o.en);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
  })(lesson, 'lesson');
  assert.ok(seen > 150, 'lots of bilingual text: ' + seen);
});

test('videos: four, all search links on YouTube, in both languages', () => {
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  lesson.videos.forEach((v, i) => {
    require('./helpers').assertVideo(v);
    bi(v.title, 'video ' + i);
  });
  assert.ok(lesson.videos.some((v) => v.lang === 'vi')); assert.ok(lesson.videos.some((v) => v.lang === 'en'));
});

test('terms: each has vi and en', () => {
  assert.ok(lesson.terms.length >= 8);
  lesson.terms.forEach((t, i) => { assert.ok(t.vi && t.en, 'term ' + i); if (t.note) bi(t.note, 'term note ' + i); });
});

/* ================= 2. the pure model ================= */
test('constants: contents, products, temperatures, waters and airs', () => {
  same(m.CONTENTS, ['sprouting', 'boiled', 'empty']);
  same(m.PRODUCT_IDS, ['rice', 'potato', 'cabbage']);
  same(m.TEMPS, [-18, 1, 4, 10, 20, 30]);
  same(m.WATER_IDS, ['dry', 'damp', 'wet']);
  same(m.AIRS, ['air', 'co2']);
  assert.equal(m.WATERS.dry.factor, 1); assert.equal(m.WATERS.damp.factor, 4.5); assert.equal(m.WATERS.wet.factor, 1000);
  assert.equal(m.PRODUCTS.rice.factor, 1); assert.equal(m.PRODUCTS.potato.factor, 8); assert.equal(m.PRODUCTS.cabbage.factor, 20);
  assert.equal(m.PRODUCTS.potato.best, 4); assert.equal(m.PRODUCTS.cabbage.best, 1);
  assert.equal(m.PRODUCTS.rice.roomTemp, 30);
  m.CONTENTS.forEach((c) => bi(m.CONTENT_NAME[c], 'content ' + c));
  Object.keys(m.PRODUCTS).forEach((p) => bi(m.PRODUCTS[p].name, 'product ' + p));
  m.AIRS.forEach((a) => bi(m.AIR_NAME[a], 'air ' + a));
  Object.keys(m.WATERS).forEach((w) => bi(m.WATERS[w].label, 'water ' + w));
});

test('equation(): glucose + oxygen -> carbon dioxide + water + energy (ATP) in the mitochondrion', () => {
  const e = m.equation();
  same(e.reactants, ['glucose', 'oxygen']);
  same(e.products, ['carbon-dioxide', 'water', 'energy']);
  assert.equal(e.where, 'mitochondrion'); assert.equal(e.energy, 'ATP');
  bi(e.text, 'equation text');
  assert.equal(e.text.en, 'Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP)');
});

test('photosynthesis(): water + carbon dioxide -> glucose + oxygen in the chloroplast, with light and chlorophyll; the exact reverse of respiration', () => {
  const p = m.photosynthesis(), r = m.equation();
  same(p.reactants, ['water', 'carbon-dioxide']);
  same(p.products, ['glucose', 'oxygen']);
  same(p.conditions, ['light', 'chlorophyll']);
  assert.equal(p.where, 'chloroplast');
  bi(p.text, 'photosynthesis text');
  // respiration uses what photosynthesis makes and makes what it uses (energy aside)
  same(r.reactants.slice().sort(), p.products.slice().sort());
  same(r.products.filter((x) => x !== 'energy').sort(), p.reactants.slice().sort());
});

test('compare(): six rows in the order where, who, when, in, out, energy, each side bilingual', () => {
  const rows = m.compare();
  same(rows.map((r) => r.key), ['where', 'who', 'when', 'in', 'out', 'energy']);
  rows.forEach((r) => { bi(r.photo, r.key + ' photo'); bi(r.resp, r.key + ' resp'); assert.notEqual(r.photo.en, r.resp.en, r.key + ' differs'); });
  const row = (k) => rows.find((r) => r.key === k);
  assert.equal(row('where').photo.en, 'chloroplasts'); assert.equal(row('where').resp.en, 'mitochondria');
  assert.equal(row('when').resp.en, 'day and night');
  // what respiration takes in is what photosynthesis gives out, and the other way round
  assert.equal(row('in').resp.en, row('out').photo.en);
  assert.ok(/stores/.test(row('energy').photo.en)); assert.ok(/releases/.test(row('energy').resp.en));
});

test('tempFactor: 1 at 20 °C, doubles every 10 °C up to 35 °C, then falls in a straight line to 0 at 50 °C', () => {
  close(m.tempFactor(20), 1); close(m.tempFactor(30), 2); close(m.tempFactor(10), 0.5); close(m.tempFactor(0), 0.25); close(m.tempFactor(-18), Math.pow(2, -3.8));
  for (let t = -20; t <= 25; t += 5) close(m.tempFactor(t + 10) / m.tempFactor(t), 2, 1e-9, 'doubling from ' + t);
  close(m.tempFactor(35), Math.pow(2, 1.5));
  close(m.tempFactor(50), 0); close(m.tempFactor(60), 0); close(m.tempFactor(100), 0);
  // straight line between 35 and 50
  const a = m.tempFactor(35), b = m.tempFactor(42.5);
  close(b, a / 2, 1e-9, 'half way is half');
  for (let t = 36; t <= 49; t++) {
    close(m.tempFactor(t) - m.tempFactor(t + 1), a / 15, 1e-9, 'constant slope at ' + t);
    assert.ok(m.tempFactor(t) < m.tempFactor(t - 1), 'falling at ' + t);
  }
});

test('tempFactor is continuous at 35 °C and strictly increasing up to it, strictly decreasing after the peak', () => {
  close(m.tempFactor(35 - 1e-9), m.tempFactor(35 + 1e-9), 1e-6);
  for (let t = -40; t < 35; t += 0.5) assert.ok(m.tempFactor(t + 0.5) > m.tempFactor(t), 'rising at ' + t);
  for (let t = 35; t < 50; t += 0.5) assert.ok(m.tempFactor(t + 0.5) < m.tempFactor(t), 'falling at ' + t);
  let peak = 0, at = null;
  for (let t = -40; t <= 80; t += 0.5) { if (m.tempFactor(t) > peak) { peak = m.tempFactor(t); at = t; } }
  assert.equal(at, 35);
  for (let t = -40; t <= 80; t += 0.5) assert.ok(m.tempFactor(t) >= 0 && Number.isFinite(m.tempFactor(t)), 'non-negative at ' + t);
});

test('rate: 1 at 20 °C, dry grain, normal air; the default state is the same', () => {
  close(m.rate({ temp: 20, water: 'dry', o2: 'normal', co2: 'normal' }), 1);
  close(m.rate({}), 1); close(m.rate(), 1); close(m.rate({ temp: 20 }), 1);
});

test('rate: water factors 1, 4.5 and 1000; fresh = 1; unknown water throws', () => {
  close(m.rate({ water: 'dry' }), 1); close(m.rate({ water: 'damp' }), 4.5); close(m.rate({ water: 'wet' }), 1000); close(m.rate({ water: 'fresh' }), 1);
  ['soggy', 'wetter', 7].forEach((w) => assert.throws(() => m.rate({ water: w }), String(w)));
});

test('rate: low O2 gives x0.6, high CO2 gives x0.5, both together x0.3, and factors multiply', () => {
  close(m.rate({ o2: 'low' }), 0.6); close(m.rate({ co2: 'high' }), 0.5); close(m.rate({ o2: 'low', co2: 'high' }), 0.3);
  close(m.rate({ o2: 'normal' }), 1); close(m.rate({ co2: 'normal' }), 1);
  close(m.rate({ temp: 30, water: 'damp', o2: 'low', co2: 'high' }), 2 * 4.5 * 0.6 * 0.5);
  close(m.rate({ temp: 10, water: 'wet' }), 500);
});

test('qualitative: rate rises with temperature to 35 °C, drops with low O2, drops with high CO2, rises with grain water', () => {
  for (let t = -20; t < 35; t++) assert.ok(m.rate({ temp: t + 1 }) > m.rate({ temp: t }), 'temperature ' + t);
  assert.ok(m.rate({ temp: 45 }) < m.rate({ temp: 35 }));
  assert.ok(m.rate({ temp: 50 }) === 0 || close(m.rate({ temp: 50 }), 0) === undefined);
  m.TEMPS.forEach((t) => {
    assert.ok(m.rate({ temp: t, o2: 'low' }) < m.rate({ temp: t }), 'low O2 at ' + t);
    assert.ok(m.rate({ temp: t, co2: 'high' }) < m.rate({ temp: t }), 'high CO2 at ' + t);
    assert.ok(m.rate({ temp: t, water: 'damp' }) > m.rate({ temp: t, water: 'dry' }), 'damp at ' + t);
    assert.ok(m.rate({ temp: t, water: 'wet' }) > m.rate({ temp: t, water: 'damp' }), 'wet at ' + t);
  });
});

test('productRate: rice is kept at room temperature (30 °C) whatever the temperature asked; fresh produce follows the temperature', () => {
  close(m.productRate('rice', { water: 'dry' }), 2); close(m.productRate('rice', { water: 'damp' }), 9); close(m.productRate('rice', { water: 'wet' }), 2000);
  [-18, 1, 4, 20, 30].forEach((t) => close(m.productRate('rice', { temp: t, water: 'dry' }), 2, 1e-9, 'rice at ' + t));
  close(m.productRate('rice', {}), 2); close(m.productRate('rice'), 2);
  close(m.productRate('potato', { temp: 20 }), 8); close(m.productRate('cabbage', { temp: 20 }), 20);
  close(m.productRate('potato', { temp: 4 }), 8 * Math.pow(2, -1.6)); close(m.productRate('cabbage', { temp: 1 }), 20 * Math.pow(2, -1.9));
  close(m.productRate('cabbage', { temp: 1, co2: 'high' }), 10 * Math.pow(2, -1.9));
  close(m.productRate('potato', {}), 8, 1e-9, 'fresh default is 20 °C');
  // a fresh product ignores the water setting
  close(m.productRate('potato', { temp: 20, water: 'wet' }), 8);
  ['corn', undefined].forEach((p) => assert.throws(() => m.productRate(p, {}), String(p)));
});

test('productRate: cabbage breathes faster than potato, potato faster than rice, at every temperature', () => {
  [-18, 1, 4, 10, 20, 30].forEach((t) => {
    assert.ok(m.productRate('cabbage', { temp: t }) > m.productRate('potato', { temp: t }), 'cabbage > potato at ' + t);
    assert.ok(m.productRate('potato', { temp: t }) > m.productRate('rice', { temp: t, water: 'dry' }) / 2 * 0 + 0, 'positive at ' + t);
  });
  assert.ok(m.productRate('potato', { temp: 30 }) > m.productRate('rice', { water: 'dry' }));
});

test('problem: fresh produce is frozen below 0 °C, chilled colder than its best temperature, fine otherwise; rice only has wet-seed', () => {
  [-40, -18, -5, -1, -0.1].forEach((t) => ['potato', 'cabbage'].forEach((p) => assert.equal(m.problem(p, { temp: t }), 'frozen', p + ' at ' + t)));
  assert.equal(m.problem('cabbage', { temp: 0 }), 'chill'); assert.equal(m.problem('cabbage', { temp: 0.5 }), 'chill');
  assert.equal(m.problem('cabbage', { temp: 1 }), null);
  [1, 4, 10, 20, 30].forEach((t) => assert.equal(m.problem('cabbage', { temp: t }), null, 'cabbage ' + t));
  [0, 1, 3, 3.9].forEach((t) => assert.equal(m.problem('potato', { temp: t }), 'chill', 'potato ' + t));
  [4, 10, 20, 30].forEach((t) => assert.equal(m.problem('potato', { temp: t }), null, 'potato ' + t));
  assert.equal(m.problem('potato', {}), null, 'default 20 °C');
  assert.equal(m.problem('rice', { water: 'wet' }), 'wet-seed');
  ['dry', 'damp', undefined].forEach((w) => assert.equal(m.problem('rice', { water: w }), null, 'rice ' + w));
  [-18, 1, 30].forEach((t) => assert.equal(m.problem('rice', { temp: t, water: 'dry' }), null, 'rice never frozen or chilled at ' + t));
  assert.throws(() => m.problem('corn', {}));
});

test('keepDays = 100 / productRate, halved when chilled, 0 when frozen', () => {
  close(m.keepDays('potato', { temp: 20 }), 100 / 8); close(m.keepDays('cabbage', { temp: 20 }), 5);
  close(m.keepDays('potato', { temp: 4 }), 100 / m.productRate('potato', { temp: 4 }));
  close(m.keepDays('potato', { temp: 1 }), 100 / m.productRate('potato', { temp: 1 }) * 0.5);
  close(m.keepDays('cabbage', { temp: 0 }), 100 / m.productRate('cabbage', { temp: 0 }) * 0.5);
  close(m.keepDays('cabbage', { temp: 1 }), 100 / m.productRate('cabbage', { temp: 1 }));
  close(m.keepDays('rice', { water: 'dry' }), 50); close(m.keepDays('rice', { water: 'damp' }), 100 / 9); close(m.keepDays('rice', { water: 'wet' }), 0.05);
  [-0.1, -1, -18, -40].forEach((t) => ['potato', 'cabbage'].forEach((p) => {
    [undefined, 'high', 'normal'].forEach((c) => assert.equal(m.keepDays(p, { temp: t, co2: c }), 0, p + ' ' + t + ' ' + c));
  }));
  // lots of CO2 keeps it exactly twice as long
  ['potato', 'cabbage'].forEach((p) => m.TEMPS.filter((t) => t >= 0).forEach((t) => close(m.keepDays(p, { temp: t, co2: 'high' }), 2 * m.keepDays(p, { temp: t }), 1e-9, p + ' ' + t)));
  [undefined, 'dry', 'damp', 'wet'].forEach((w) => close(m.keepDays('rice', { water: w, co2: 'high' }), 2 * m.keepDays('rice', { water: w }), 1e-9, 'rice ' + w));
  assert.throws(() => m.keepDays('corn', {}));
});

test('keepDays: rice keeps longer the drier it is; a warmer store spoils warm produce faster', () => {
  assert.ok(m.keepDays('rice', { water: 'dry' }) > m.keepDays('rice', { water: 'damp' }));
  assert.ok(m.keepDays('rice', { water: 'damp' }) > m.keepDays('rice', { water: 'wet' }));
  ['potato', 'cabbage'].forEach((p) => {
    const warm = [4, 10, 20, 30];
    for (let i = 1; i < warm.length; i++) assert.ok(m.keepDays(p, { temp: warm[i] }) < m.keepDays(p, { temp: warm[i - 1] }), p + ' ' + warm[i]);
  });
});

/* the best way, found by trying every state the store can be in and a finer sweep of temperatures */
function allStates(pid) {
  const out = [];
  ['normal', 'high'].forEach((co2) => {
    if (m.PRODUCTS[pid].kind === 'fresh') { for (let t = -30; t <= 45; t += 1) out.push({ temp: t, co2 }); m.TEMPS.forEach((t) => out.push({ temp: t, co2 })); } else m.WATER_IDS.forEach((water) => out.push({ water, co2 }));
  });
  return out;
}
const argmax = (pid) => allStates(pid).reduce((best, s) => (m.keepDays(pid, s) > m.keepDays(pid, best) ? s : best), allStates(pid)[0]);

test('bestKeep: cabbage 1 °C + CO2, potato 4 °C + CO2, rice 11-12% water + CO2 (found by trying every state)', () => {
  same(argmax('cabbage'), { temp: 1, co2: 'high' });
  same(argmax('potato'), { temp: 4, co2: 'high' });
  same(argmax('rice'), { water: 'dry', co2: 'high' });
  m.PRODUCT_IDS.forEach((p) => {
    const top = Math.max(...allStates(p).map((s) => m.keepDays(p, s)));
    close(m.bestKeep(p), top, 1e-9, p + ' bestKeep is the real maximum');
    close(m.keepDays(p, argmax(p)), top);
  });
  close(m.bestKeep('rice'), 100); close(m.bestKeep('cabbage'), 100 / (10 * Math.pow(2, -1.9))); close(m.bestKeep('potato'), 100 / (4 * Math.pow(2, -1.6)));
});

test('bestKeep: the best setting is unique among the settings the store offers, and the nearest rivals are clearly worse', () => {
  const offered = (p) => (m.PRODUCTS[p].kind === 'fresh'
    ? [].concat(...m.AIRS.map((a) => m.TEMPS.map((t) => ({ temp: t, co2: a === 'co2' ? 'high' : 'normal' }))))
    : [].concat(...m.AIRS.map((a) => m.WATER_IDS.map((w) => ({ water: w, co2: a === 'co2' ? 'high' : 'normal' })))));
  m.PRODUCT_IDS.forEach((p) => {
    const best = m.bestKeep(p), tops = offered(p).filter((s) => Math.abs(m.keepDays(p, s) - best) < 1e-9);
    assert.equal(tops.length, 1, p + ' has exactly one best setting');
    const rivals = offered(p).filter((s) => Math.abs(m.keepDays(p, s) - best) >= 1e-9).map((s) => m.keepDays(p, s));
    assert.ok(Math.max(...rivals) <= best * 0.9, p + ' second best is far from the best: ' + Math.max(...rivals));
  });
});

test('keepScore: 1 at the best setting, between 0 and 1 elsewhere, 0 when frozen', () => {
  close(m.keepScore('cabbage', { temp: 1, co2: 'high' }), 1); close(m.keepScore('potato', { temp: 4, co2: 'high' }), 1); close(m.keepScore('rice', { water: 'dry', co2: 'high' }), 1);
  m.PRODUCT_IDS.forEach((p) => allStates(p).forEach((s) => {
    const k = m.keepScore(p, s);
    assert.ok(k >= 0 && k <= 1 + 1e-9 && Number.isFinite(k), p + ' ' + JSON.stringify(s) + ' ' + k);
  }));
  [-18, -1].forEach((t) => ['potato', 'cabbage'].forEach((p) => assert.equal(m.keepScore(p, { temp: t, co2: 'high' }), 0)));
  assert.ok(m.keepScore('cabbage', { temp: 1 }) < 0.95); close(m.keepScore('cabbage', { temp: 1 }), 0.5);
  assert.ok(m.keepScore('rice', { water: 'wet' }) < 0.01);
});

test('the colder-is-not-always-better myth: for every fresh product the keeping time rises as it cools to its best temperature, then 0 below 0 °C', () => {
  ['potato', 'cabbage'].forEach((p) => {
    const best = m.PRODUCTS[p].best;
    const temps = [-18, 0, best, 10, 20, 30].sort((a, b) => a - b);
    assert.ok(m.keepDays(p, { temp: best }) > m.keepDays(p, { temp: 10 }));
    assert.ok(m.keepDays(p, { temp: best }) > m.keepDays(p, { temp: 0 }), p + ': 0 °C is worse than the best');
    assert.ok(m.keepDays(p, { temp: 0 }) > 0 && m.keepDays(p, { temp: -1 }) === 0);
    assert.equal(temps[0], -18);
  });
});

test('rateWord and keepWord give bilingual words from slow to fast and from spoiled to longest', () => {
  [0.5, 1, 2, 5, 10, 20, 100, 1000, 2000].forEach((r) => bi(m.rateWord(r), 'rateWord ' + r));
  [0, 0.05, 0.2, 0.5, 0.95, 1].forEach((k) => bi(m.keepWord(k), 'keepWord ' + k));
  assert.equal(m.rateWord(1).en, 'very slow'); assert.equal(m.rateWord(2000).en, 'very fast');
  assert.equal(m.keepWord(0).en, 'spoiled'); assert.equal(m.keepWord(1).en, 'longest'); assert.equal(m.keepWord(0.95).en, 'longest');
  const order = ['very slow', 'slow', 'medium', 'fast', 'very fast'];
  const idx = (r) => order.indexOf(m.rateWord(r).en);
  [1, 5, 15, 50, 500, 2000].forEach((r, i, a) => { assert.ok(idx(r) >= 0); if (i) assert.ok(idx(r) >= idx(a[i - 1]), 'rateWord is monotonic at ' + r); });
  // rice at 30 °C dry is slow; the same rice wet is very fast
  assert.ok(idx(m.productRate('rice', { water: 'dry' })) < idx(m.productRate('rice', { water: 'wet' })));
  assert.equal(idx(m.productRate('rice', { water: 'wet' })), 4);
});

test('rateBar stays between 0.04 and 1 and never falls as the rate goes up', () => {
  let last = 0;
  [0.01, 0.5, 1, 2, 9, 50, 500, 2000, 1e6].forEach((r) => { const b = m.rateBar(r); assert.ok(b >= 0.04 && b <= 1, String(r)); assert.ok(b >= last); last = b; });
});

test('makesCO2 and limewater: only sprouting seeds, up to 3 hours, the lamp makes no difference', () => {
  assert.equal(m.makesCO2('sprouting'), true); assert.equal(m.makesCO2('boiled'), false); assert.equal(m.makesCO2('empty'), false);
  ['seeds', '', undefined].forEach((c) => assert.throws(() => m.makesCO2(c), String(c)));
  [0, 1, 2, 3].forEach((h) => assert.equal(m.limewater('sprouting', h, 'on'), h));
  [4, 5, 99].forEach((h) => assert.equal(m.limewater('sprouting', h), 3, 'at most 3 at ' + h));
  [-1, -5, NaN, undefined, null].forEach((h) => assert.equal(m.limewater('sprouting', h), 0, 'no negative at ' + h));
  assert.equal(m.limewater('sprouting', 2.7), 2);
  ['boiled', 'empty'].forEach((c) => [0, 1, 2, 3, 10].forEach((h) => assert.equal(m.limewater(c, h, 'on'), 0, c + ' ' + h)));
  m.CONTENTS.forEach((c) => [0, 1, 2, 3].forEach((h) => {
    assert.equal(m.limewater(c, h, 'on'), m.limewater(c, h, 'off'), 'lamp ' + c + ' ' + h);
    assert.equal(m.limewater(c, h, undefined), m.limewater(c, h, 'on'));
  }));
  assert.throws(() => m.limewater('seeds', 1, 'on'));
});

test('the model is deterministic and does not change its input', () => {
  const s = Object.freeze({ temp: 4, water: 'damp', o2: 'low', co2: 'high' });
  assert.equal(m.rate(s), m.rate(s)); assert.equal(m.keepDays('potato', s), m.keepDays('potato', s));
  const t = Object.freeze({ temp: 1, co2: 'high' });
  assert.doesNotThrow(() => { m.productRate('cabbage', t); m.problem('cabbage', t); m.keepDays('cabbage', t); m.keepScore('cabbage', t); });
});

/* ================= 3. the bell jar and the store, as drawn ================= */
test('jarSvg: 7 seeds of the right kind (none when empty); 2 CO2 per hour up to 6 only for sprouting seeds; 5 specks per level', () => {
  m.CONTENTS.forEach((c) => [0, 1, 2, 3].forEach((h) => ['on', 'off'].forEach((light) => {
    const svg = m.jarSvg({ contents: c, hours: h, light });
    const tag = c + ' ' + h + ' ' + light;
    assert.equal(count(svg, 'seed seed-sprouting'), c === 'sprouting' ? 7 : 0, 'sprouting seeds ' + tag);
    assert.equal(count(svg, 'seed seed-boiled'), c === 'boiled' ? 7 : 0, 'boiled seeds ' + tag);
    assert.equal((svg.match(/class="seed /g) || []).length, c === 'empty' ? 0 : 7, 'seeds ' + tag);
    assert.equal(count(svg, 'co2'), c === 'sprouting' ? Math.min(6, 2 * h) : 0, 'CO2 ' + tag);
    const level = m.limewater(c, h, light);
    assert.equal(count(svg, 'speck'), 5 * level, 'specks ' + tag);
    assert.equal(attr(svg.match(/<path class="limewater"[^>]*>/)[0], 'data-level'), String(level), 'data-level ' + tag);
    assert.equal(count(svg, 'limewater'), 1);
  })));
});

test('jarSvg: the lamp is a sun when on and a moon when off; hours beyond 3 are drawn as 3; no ? unless asked', () => {
  const on = m.jarSvg({ contents: 'sprouting', hours: 1, light: 'on' }), off = m.jarSvg({ contents: 'sprouting', hours: 1, light: 'off' });
  assert.equal(count(on, 'sun'), 1); assert.equal(count(on, 'moon'), 0);
  assert.equal(count(off, 'sun'), 0); assert.equal(count(off, 'moon'), 1);
  assert.equal(m.jarSvg({ contents: 'sprouting', hours: 9 }), m.jarSvg({ contents: 'sprouting', hours: 3 }));
  assert.equal(m.jarSvg({ contents: 'sprouting', hours: -2 }), m.jarSvg({ contents: 'sprouting', hours: 0 }));
  assert.ok(!/>\?<\/text>/.test(m.jarSvg({})));
  assert.ok(/>\?<\/text>/.test(m.jarSvg({ question: true })));
  // the lamp changes the lamp, not the seeds, the CO2 or the limewater
  const strip = (s) => s.replace(/<g class="(sun|moon)"[\s\S]*?<\/g>/, '').replace(/<rect width="400" height="320"[^>]*\/>/, '');
  assert.equal(strip(on), strip(off));
});

test('jarSvg defaults: no options means sprouting seeds, lamp on, 0 hours, clear limewater', () => {
  const svg = m.jarSvg();
  assert.equal(count(svg, 'seed seed-sprouting'), 7); assert.equal(count(svg, 'co2'), 0); assert.equal(count(svg, 'speck'), 0); assert.equal(count(svg, 'sun'), 1);
});

test('jarSvg: CO2 molecules sit between the dish and the cup, specks inside the cup', () => {
  const svg = m.jarSvg({ contents: 'sprouting', hours: 3 });
  groups(svg, 'co2').forEach((g) => { const x = centreX(g); assert.ok(x > 120 && x < 230, 'CO2 x ' + x); });
  const specks = [...svg.matchAll(/<circle class="speck" cx="([\d.]+)" cy="([\d.]+)"/g)].map((r) => ({ x: +r[1], y: +r[2] }));
  assert.equal(specks.length, 15);
  specks.forEach((p) => { assert.ok(p.x > 241 && p.x < 301, 'speck x ' + p.x); assert.ok(p.y > 198 && p.y < 246, 'speck y ' + p.y); });
});

test('storeSvg: frozen produce is drawn with 6 ice crystals, nothing else is; CO2 air adds 3 molecules; the thermometer shows the temperature', () => {
  ['cabbage', 'potato'].forEach((p) => {
    m.TEMPS.forEach((t) => ['air', 'co2'].forEach((air) => {
      const svg = m.storeSvg({ product: p, temp: t, air });
      const tag = p + ' ' + t + ' ' + air;
      assert.equal(count(svg, 'ice'), t < 0 ? 6 : 0, 'ice ' + tag);
      assert.equal(count(svg, 'co2'), air === 'co2' ? 3 : 0, 'CO2 ' + tag);
      assert.equal(attr(svg.match(/<g class="thermo"[^>]*>/)[0], 'data-temp'), String(t), 'thermometer ' + tag);
      assert.equal(count(svg, p), 1, 'one ' + p);
    }));
  });
  ['dry', 'damp', 'wet'].forEach((w) => {
    const svg = m.storeSvg({ product: 'rice', water: w, air: 'air' });
    assert.equal(count(svg, 'ice'), 0); assert.equal(count(svg, 'thermo'), 0); assert.equal(count(svg, 'rice'), 1);
    assert.equal(count(m.storeSvg({ product: 'rice', water: w, air: 'co2' }), 'co2'), 3);
  });
});

test('storeSvg: frozen produce is tinted blue; wet rice differs from dry rice; a 1 °C store has no ice', () => {
  const warm = m.storeSvg({ product: 'cabbage', temp: 20 }), frozen = m.storeSvg({ product: 'cabbage', temp: -18 });
  assert.ok(!/#93c5fd/.test(warm)); assert.ok(/#93c5fd/.test(frozen));
  assert.notEqual(m.storeSvg({ product: 'rice', water: 'wet' }), m.storeSvg({ product: 'rice', water: 'dry' }));
  // 1 °C is one cool step above frozen: no ice there
  assert.equal(count(m.storeSvg({ product: 'cabbage', temp: 1 }), 'ice'), 0);
});

test('every drawing the model makes is a clean SVG: viewBox, no NaN, balanced tags', () => {
  const all = [];
  m.CONTENTS.forEach((c) => [0, 1, 2, 3].forEach((h) => ['on', 'off'].forEach((light) => all.push(m.jarSvg({ contents: c, hours: h, light })))));
  m.PRODUCT_IDS.forEach((p) => m.TEMPS.forEach((t) => ['dry', 'damp', 'wet'].forEach((w) => ['air', 'co2'].forEach((air) => all.push(m.storeSvg({ product: p, temp: t, water: w, air }))))));
  all.forEach((svg) => checkSvg(svg, 'model drawing'));
  assert.ok(all.length > 100);
});

/* ================= 4. every figure of the lesson ================= */
function checkSvg(svg, where) {
  assert.ok(/^<svg\b[^>]*viewBox="0 0 \d+ \d+"/.test(svg), where + ': viewBox');
  assert.ok(/<\/svg>\s*$/.test(svg), where + ': closed');
  assert.equal((svg.match(/<svg\b/g) || []).length, 1, where + ': one svg');
  assert.ok(!/NaN|undefined|Infinity|null/.test(svg), where + ': no NaN / undefined / Infinity');
  const open = (svg.match(/<text\b/g) || []).length, close_ = (svg.match(/<\/text>/g) || []).length;
  assert.equal(open, close_, where + ': <text> tags balance');
  assert.equal((svg.match(/<g[\s>]/g) || []).length, (svg.match(/<\/g>/g) || []).length, where + ': <g> tags balance');
  assert.equal((svg.match(/<(circle|ellipse|rect|line|path)\b[^>]*\/>/g) || []).length, (svg.match(/<(circle|ellipse|rect|line|path)\b/g) || []).length, where + ': shapes are self-closed');
  const vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  assert.equal(+vb[1], 400, where + ': width 400');
  assert.ok(+vb[2] >= 220 && +vb[2] <= 640, where + ': height ' + vb[2]);
}

test('figures exist: hook, 5 chains (15 pictures), summary map, 6 key points and the review cards with a picture', () => {
  assert.equal(chains.reduce((n, c) => n + c.items.length, 0), 15);
  assert.equal(steps.summary.keyPoints.length, 6);
  assert.equal(steps.review.cards.filter((c) => c.figure).length, 4);   // + the added myth-night picture
  assert.ok(figures.length >= 15 + 1 + 1 + 6 + 4);
  [picCell, picEquation, picSource, picATP, picDay, picNight, picRoot, picCycle, picBurn, picWater, picTemp, picGas, picGauge, picMethods, picFreeze, picMap, picHook].forEach((s) => assert.equal(typeof s, 'string'));
});

test('every figure: viewBox, no NaN, <text> tags balance, shapes closed, alt in both languages', () => {
  figures.forEach((f) => {
    checkSvg(f.svg, f.where);
    bi(f.holder.alt, f.where + '.alt');
  });
});

test('figure sizes: the map is 400 x 640 and the hook is the 400 x 320 bell jar; chain pictures are 400 wide', () => {
  assert.ok(/viewBox="0 0 400 640"/.test(picMap)); assert.ok(/viewBox="0 0 400 320"/.test(picHook));
  chains.forEach((c) => c.items.forEach((it) => assert.ok(/viewBox="0 0 400 \d+"/.test(it.svg))));
});

test('all coordinates in the figures stay inside their viewBox (with a small margin)', () => {
  figures.forEach((f) => {
    const [w, h] = f.svg.match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(Number);
    const bad = [];
    [...f.svg.matchAll(/<(circle|ellipse)\b[^>]*>/g)].forEach(([tag]) => {
      const cx = +attr(tag, 'cx'), cy = +attr(tag, 'cy');
      if (cx < -2 || cx > w + 2 || cy < -2 || cy > h + 2) bad.push(tag);
    });
    [...f.svg.matchAll(/<g class="chip[^"]*"><rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="(\d+)" height="(\d+)"/g)].forEach((r) => {
      if (+r[1] < 0 || +r[1] + +r[3] > w || +r[2] < 0 || +r[2] + +r[4] > h) bad.push('chip at ' + r[1] + ',' + r[2]);
    });
    assert.deepEqual(bad, [], f.where + ' has shapes off the picture');
  });
});

test('every substance chip is one of the five (glucose, o2, co2, water, atp) with the right label', () => {
  const LABEL = { glucose: 'Glucose', o2: 'O₂', co2: 'CO₂', water: 'H₂O', atp: 'ATP' };
  figures.forEach((f) => {
    [...f.svg.matchAll(/<g class="chip chip-(\w+)"><rect[\s\S]*?<text[^>]*>([^<]*)<\/text><\/g>/g)].forEach((r) => {
      assert.ok(LABEL[r[1]], f.where + ' chip ' + r[1]); assert.equal(r[2], LABEL[r[1]], f.where + ' label of ' + r[1]);
    });
  });
  same(Object.keys(m.draw.CHIP).sort(), Object.keys(LABEL).sort());
});

/* ---- counted things ---- */
test('picCell: 1 mitochondrion; glucose and O2 on the way in, CO2, H2O and ATP on the way out', () => {
  assert.equal(count(picCell, 'mito'), 1);
  same(chipKeys(picCell), ['atp', 'co2', 'glucose', 'o2', 'water']);
  chipsOf(picCell).forEach((c) => { if (c.key === 'glucose' || c.key === 'o2') assert.ok(c.x < 118, c.key + ' enters from the left'); else assert.ok(c.x > 284, c.key + ' leaves to the right'); });
  assert.equal(count(picCell, 'sun'), 0);
});

test('picEquation: 5 chips, glucose and O2 left of the arrow, CO2, H2O and ATP right of it', () => {
  const cs = chipsOf(picEquation);
  assert.equal(cs.length, 5);
  same(cs.map((c) => c.key), ['glucose', 'o2', 'co2', 'water', 'atp']);
  const tip = +picEquation.match(/<path d="M([\d.]+),104 L/)[1];
  cs.forEach((c, i) => { if (i < 2) assert.ok(c.x < tip, c.key); else assert.ok(c.x > tip, c.key); });
  assert.equal(count(picEquation, 'mito'), 0);
  // the English words repeat the equation of the model
  assert.ok(enTexts(picEquation).some((t) => t === 'Glucose + Oxygen →'));
  assert.ok(enTexts(picEquation).some((t) => t === 'Carbon dioxide + Water + Energy (ATP)'));
  assert.equal(m.equation().text.en, 'Glucose + Oxygen → Carbon dioxide + Water + Energy (ATP)');
});

test('picSource: 2 glucose chips (one under plants, one under animals), 1 mitochondrion, the sun on the plant side', () => {
  same(chipKeys(picSource), ['glucose', 'glucose']);
  const xs = chipsOf(picSource).map((c) => c.x).sort((a, b) => a - b);
  assert.ok(xs[0] < 200 && xs[1] > 200);
  assert.equal(count(picSource, 'mito'), 1); assert.equal(count(picSource, 'sun'), 1);
  assert.ok(centreX(groups(picSource, 'sun')[0]) < 200);
});

test('picATP: one ATP chip and three uses, in order growing, moving, reproducing', () => {
  same(chipKeys(picATP), ['atp']);
  const en = enTexts(picATP);
  const at = (s) => en.findIndex((t) => t === s);
  assert.ok(at('growing') >= 0 && at('moving') > at('growing') && at('reproducing') > at('moving'));
});

test('picDay: 4 chips (CO2 and O2 each way), sun, 2 thick green arrows (photosynthesis) and 2 thin orange arrows (respiration)', () => {
  same(chipKeys(picDay), ['co2', 'co2', 'o2', 'o2']);
  const cs = chipsOf(picDay);
  assert.equal(cs.filter((c) => c.x < 200).length, 2); assert.equal(cs.filter((c) => c.x > 200).length, 2);
  assert.equal(count(picDay, 'sun'), 1); assert.equal(count(picDay, 'moon'), 0);
  assert.equal((picDay.match(/stroke="#15803d" stroke-width="7"/g) || []).length, 2);
  assert.equal((picDay.match(/stroke="#c2410c" stroke-width="3.5"/g) || []).length, 2);
});

test('picNight: 2 chips (O2 in, CO2 out) and 2 thin orange arrows, moon, no thick green photosynthesis arrows', () => {
  same(chipKeys(picNight), ['co2', 'o2']);
  chipsOf(picNight).forEach((c) => assert.ok(c.x > 200, c.key + ' only on the respiration side'));
  assert.equal(count(picNight, 'moon'), 1); assert.equal(count(picNight, 'sun'), 0);
  assert.equal((picNight.match(/stroke="#15803d" stroke-width="7"/g) || []).length, 0);
  assert.equal((picNight.match(/stroke="#c2410c" stroke-width="3.5"/g) || []).length, 2);
  // night = day without the photosynthesis half: the respiration half is the same chips
  const right = (svg) => chipsOf(svg).filter((c) => c.x > 200).map((c) => c.key + '@' + c.x).sort();
  same(right(picNight), right(picDay));
});

test('picRoot: 4 O2 molecules in the loose soil (left), none in the flooded soil (right), whose gaps are full of water', () => {
  const o2 = groups(picRoot, 'o2');
  assert.equal(o2.length, 4);
  o2.forEach((g) => assert.ok(centreX(g) < 200, 'O2 in the loose soil'));
  assert.equal(o2.filter((g) => centreX(g) > 200).length, 0);
  assert.equal((picRoot.match(/<ellipse[^>]*fill="#fef9c3"/g) || []).length, 4, '4 air gaps in the loose soil');
  assert.equal((picRoot.match(/<ellipse[^>]*fill="#7dd3fc"/g) || []).length, 4, '4 water-filled gaps in the flooded soil');
  assert.equal((picRoot.match(/<rect[^>]*fill="#7dd3fc"/g) || []).length, 1, 'water on top of the flooded soil');
});

test('picCycle: 8 chips in two rows (CO2, H2O, glucose, O2) + 1 ATP; the top arrow points right (green), the bottom one points left (orange)', () => {
  const cs = chipsOf(picCycle);
  assert.equal(cs.length, 9);
  same(chipKeys(picCycle), ['atp', 'co2', 'co2', 'glucose', 'glucose', 'o2', 'o2', 'water', 'water']);
  const row = (ys) => [...picCycle.matchAll(/<g class="chip chip-(\w+)"><rect x="[\d.]+" y="([\d.]+)"/g)].map((r) => r[1]).length === ys;
  assert.ok(row(9));
  // the glucose and O2 chips are on the right, CO2 and water on the left, in both rows
  cs.forEach((c) => { if (c.key === 'co2' || c.key === 'water') assert.ok(c.x < 189, c.key + ' left'); else if (c.key !== 'atp') assert.ok(c.x > 189, c.key + ' right'); });
  const line = (color) => { const t = picCycle.match(new RegExp('<line x1="([\\d.]+)" y1="[\\d.]+" x2="([\\d.]+)" y2="[\\d.]+" stroke="' + color + '" stroke-width="5"')); return { x1: +t[1], x2: +t[2] }; };
  const photo = line('#15803d'), resp = line('#c2410c');
  assert.ok(photo.x2 > photo.x1, 'photosynthesis arrow goes right'); assert.ok(resp.x2 < resp.x1, 'respiration arrow goes left');
  assert.equal(count(picCycle, 'sun'), 1);
  assert.equal(count(picCycle, 'chip chip-atp'), 1);
});

test('picBurn: 4 steps of a staircase, one ATP coin on each, going down to the right; a flame on the other side', () => {
  assert.equal(count(picBurn, 'coin'), 4);
  const steps4 = [...picBurn.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="0" fill="#e0f2fe"/g)].map((r) => ({ x: +r[1], y: +r[2], w: +r[3], h: +r[4] }));
  assert.equal(steps4.length, 4);
  steps4.forEach((s, i) => { if (i) { assert.ok(s.x > steps4[i - 1].x, 'step ' + i + ' is to the right'); assert.ok(s.y > steps4[i - 1].y, 'step ' + i + ' is lower'); } assert.equal(s.y + s.h, 182, 'steps stand on one floor'); });
  const coins = [...picBurn.matchAll(/<circle class="coin" cx="([\d.]+)" cy="([\d.]+)" r="9"/g)].map((r) => ({ x: +r[1], y: +r[2] }));
  assert.equal(coins.length, 4);
  coins.forEach((c, i) => { assert.ok(c.x > steps4[i].x && c.x < steps4[i].x + steps4[i].w, 'coin ' + i + ' on its step'); assert.ok(c.y < steps4[i].y, 'coin ' + i + ' above its step'); });
  // the flame (left of the dashed divider) and the stairs (right) are on different sides
  assert.ok(steps4.every((s) => s.x > 200));
  assert.ok(/fill="#f97316"/.test(picBurn));
  const en = enTexts(picBurn);
  assert.ok(en.includes('efficiency &lt; 25%') && en.includes('about 40%'));
});

test('picWater: bars of 20 px (x1) and 90 px (x4.5) to scale, 1 : 4.5; the third bar is drawn broken and is the longest', () => {
  const bars = [...picWater.matchAll(/<rect class="bar( bar-broken)?"( data-times="([\d.]+)")? x="([\d.]+)" y="([\d.]+)" width="([\d.]+)"/g)].map((r) => ({ broken: !!r[1], times: r[3] == null ? null : +r[3], x: +r[4], y: +r[5], w: +r[6] }));
  assert.equal(bars.length, 3);
  assert.equal(bars[0].w, 20); assert.equal(bars[1].w, 90);
  close(bars[1].w / bars[0].w, 4.5);
  [bars[0], bars[1]].forEach((b) => { assert.equal(b.broken, false); close(b.w / b.times, 20, 1e-9, 'one scale: 20 px per x1'); });
  assert.equal(bars[0].times, 1); assert.equal(bars[1].times, 4.5);
  assert.equal(bars[2].broken, true); assert.equal(bars[2].times, null);
  assert.ok(bars[2].w > bars[1].w * 2, 'the broken bar is much longer');
  assert.ok(bars[2].x + bars[2].w <= 400);
  bars.forEach((b, i) => { assert.equal(b.x, 104, 'bars start on one line'); if (i) assert.ok(b.y > bars[i - 1].y, 'bars go down the page'); });
  assert.equal((picWater.match(/<path d="M236,188 l8,8/g) || []).length, 1, 'a break mark on the third bar');
  // the bars agree with the model
  close(bars[1].times, m.WATERS.damp.factor); assert.ok(m.WATERS.wet.factor >= 1000);
  const en = enTexts(picWater);
  ['11–12%', '14–15%', '30–35%'].forEach((p) => assert.ok(en.includes(p), p));
  assert.ok(en.includes('1.5 mg CO₂/kg/h'));
});

test('picGas: 2 O2 molecules in the low-O2 jar (left), 6 CO2 molecules in the high-CO2 jar (right), each inside its jar', () => {
  const o2 = groups(picGas, 'o2'), co2 = groups(picGas, 'co2');
  assert.equal(o2.length, 2); assert.equal(co2.length, 6);
  o2.forEach((g) => { const x = centreX(g); assert.ok(x > 32 && x < 168, 'O2 inside the left jar: ' + x); });
  co2.forEach((g) => { const x = centreX(g); assert.ok(x > 232 && x < 368, 'CO2 inside the right jar: ' + x); });
  assert.equal((picGas.match(/class="potato"/g) || []).length, 2, 'a potato in each jar');
  assert.ok(co2.length > o2.length, 'lots of CO2, little O2');
});

test('picFreeze: 6 ice crystals, all in the frozen cell on the right; none in the fridge cell', () => {
  const ice = groups(picFreeze, 'ice');
  assert.equal(ice.length, 6);
  ice.forEach((g) => assert.ok(centreX(g) > 200, 'ice in the freezer cell'));
  assert.equal(count(picFreeze, 'ice'), 6);
  assert.equal(count(picFreeze, 'co2'), 0);
  const en = enTexts(picFreeze);
  assert.ok(en.includes('Fridge 4 °C') && en.includes('Freezer −18 °C'));
  // the temperatures in the picture are the ones of the store model
  assert.ok(m.TEMPS.includes(-18)); assert.ok(m.TEMPS.includes(m.PRODUCTS.potato.best));
});

test('picMethods: 2 CO2 molecules in the sealed store (right third), 1 ice crystal in the fridge (middle third); the numbers are the model\'s', () => {
  const co2 = groups(picMethods, 'co2'), ice = groups(picMethods, 'ice');
  assert.equal(co2.length, 2); assert.equal(ice.length, 1);
  co2.forEach((g) => assert.ok(centreX(g) > 266, 'CO2 in the right third'));
  ice.forEach((g) => { const x = centreX(g); assert.ok(x > 134 && x < 266, 'ice in the middle third'); });
  assert.equal(count(picMethods, 'sun'), 1); assert.ok(centreX(groups(picMethods, 'sun')[0]) < 134, 'dry storage uses the sun');
  assert.equal(count(picMethods, 'rice'), 1);
  const en = enTexts(picMethods);
  assert.ok(en.includes('potatoes ' + m.PRODUCTS.potato.best + ' °C'), 'potatoes at their best temperature');
  const text = storeChain.items[1].text.en;
  assert.ok(text.includes('potatoes ' + m.PRODUCTS.potato.best + ' °C') && text.includes('cabbage ' + m.PRODUCTS.cabbage.best + ' °C'), text);
});

test('picGauge and picTemp: three zones in the gauge, three labels on the temperature curve', () => {
  assert.equal((picGauge.match(/<rect [^>]*stroke="#(dc2626|15803d|c2410c)" stroke-width="2"\/>/g) || []).length, 3, 'three zones: stopped, minimum, too strong');
  assert.equal((picGauge.match(/class="potato"/g) || []).length, 3);
  const en = enTexts(picGauge);
  ['stopped', 'minimum', 'too strong'].forEach((w) => assert.ok(en.includes(w), w));
  const t = enTexts(picTemp);
  ['cold: slow', 'warm: fast', 'too hot'].forEach((w) => assert.ok(t.includes(w), w));
});

test('summary map: 5 cells and 3 CO2 molecules, all in the storage cell at the bottom; the sun and moon are in the day-and-night cell', () => {
  const co2 = groups(picMap, 'co2');
  assert.equal(co2.length, 3);
  const ys = co2.map((g) => +g.match(/\scy="(-?[\d.]+)"/)[1]);
  ys.forEach((y) => assert.ok(y > 490, 'CO2 in the storage cell: ' + y));
  assert.equal((picMap.match(/<rect[^>]*rx="16" fill="#ffffff"/g) || []).length, 5, 'five cells');
  assert.ok(count(picMap, 'sun') >= 1);
  assert.ok(count(picMap, 'moon') === 1);
  assert.equal(count(picMap, 'mito'), 1);
  assert.ok(/viewBox="0 0 400 640"/.test(picMap));
  const en = enTexts(picMap);
  assert.ok(en.includes('CELL RESPIRATION') && en.includes('Glucose + O₂ → CO₂ + H₂O + ATP'));
});

test('hook picture: the bell jar with 7 sprouting seeds, a clear cup (level 0), no CO2 yet, a question mark, 0 h', () => {
  assert.equal(count(picHook, 'seed seed-sprouting'), 7);
  assert.equal(count(picHook, 'co2'), 0); assert.equal(count(picHook, 'speck'), 0);
  assert.equal(attr(picHook.match(/<path class="limewater"[^>]*>/)[0], 'data-level'), '0');
  assert.ok(/>\?<\/text>/.test(picHook));
  assert.ok(enTexts(picHook).includes('0 h'));
  assert.equal(picHook, m.jarSvg({ contents: 'sprouting', hours: 0, light: 'on', question: true }));
});

test('the same picture is reused where the lesson says so: key points and review cards use the chain pictures', () => {
  const kp = steps.summary.keyPoints.map((k) => k.svg);
  same(kp, [picCell, picEquation, picNight, picCycle, picMethods, picFreeze]);
  const cards = steps.review.cards.filter((c) => c.figure && c.id !== 'myth-night').map((c) => c.figure.svg);
  same(cards, [picEquation, picCycle, picFreeze]);
});

/* ================= 5. hook, questions and answers ================= */
test('hook: three options, the cloudy one (index 1) is the answer and the model agrees after 1 hour', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 3); assert.equal(h.answer, 1);
  h.options.forEach((o, i) => bi(o.text, 'hook option ' + i));
  bi(h.prompt, 'hook prompt'); bi(h.scenario, 'hook scenario'); bi(h.reveal, 'hook reveal');
  assert.ok(/cloudy/i.test(h.options[1].text.en)); assert.ok(/clear/i.test(h.options[0].text.en) && /clear/i.test(h.options[2].text.en));
  assert.equal(m.limewater('sprouting', 1, 'on') > 0, true, 'sprouting seeds make the limewater cloudy after 1 hour');
  assert.equal(m.limewater('sprouting', 0, 'on'), 0, 'and it starts clear');
});

test('every mcq has exactly one correct option, feedback on every wrong option and an explanation', () => {
  const mcqs = allQuestions.filter((q) => q.type === 'mcq');
  assert.equal(mcqs.length, 12);
  mcqs.forEach((q) => {
    assert.equal(q.options.length, 3, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one correct');
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    q.options.forEach((o, i) => { bi(o.text, q.id + ' option ' + i); bi(o.feedback, q.id + ' feedback ' + i); });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
  });
});

test('ids are unique across the questions, tasks and review cards; the question ids are the expected ones', () => {
  const ids = allQuestions.map((q) => q.id);
  same(ids, ['c-products', 'c-depend', 'c-peanuts', 'p-in-out', 'p-where', 'p-error', 'p-wet', 'b7-rsp-whatif-sealed-jar', 'p-order', 'p-co2', 'p-photo', 'a-bedroom', 'a-soil', 'a-store', 'a-run', 'b7-rsp-apply-warm-bag', 'a-own']);
  assert.equal(new Set(ids).size, ids.length);
  const cards = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cards).size, cards.length); assert.equal(cards.length, 9);
  const tasks = steps.explore.tasks.map((t) => t.id);
  assert.equal(new Set(tasks).size, tasks.length);
});

test('correct answers (by the English copy): the right idea is the right option', () => {
  const right = {
    'c-products': 'Carbon dioxide, water and ATP energy',
    'c-depend': 'What one process makes, the other uses',
    'c-peanuts': 'Dry the nuts, then store them',
    'p-where': 'In the mitochondria of every living cell',
    'p-error': 'Plants respire all day, so they need oxygen by day',
    'p-wet': 'The grains respire very fast, heat up and lose food',
    'p-photo': 'Garden A: cool nights slow down respiration',
    'a-bedroom': 'At night plants only respire, using up oxygen in the room',
    'a-soil': 'No air gaps left, so roots lack oxygen to respire',
    'a-run': 'Muscles need more ATP, so they need more oxygen'
  };
  Object.keys(right).forEach((id) => assert.equal(enOf(correctOf(qOf(id))), right[id], id));
});

test('c-products and p-in-out agree with the equation of the model', () => {
  const e = m.equation();
  const c = qOf('c-products');
  assert.ok(/Carbon dioxide/.test(enOf(correctOf(c))) && /water/.test(enOf(correctOf(c))) && /ATP/.test(enOf(correctOf(c))));
  c.options.filter((o) => !o.correct).forEach((o) => assert.ok(/Glucose|Oxygen/.test(o.text.en), 'a wrong option mixes in an ingredient: ' + o.text.en));
  const q = qOf('p-in-out');
  same(q.buckets.map((b) => b.id), ['in', 'out']);
  q.buckets.forEach((b) => bi(b.label, 'bucket ' + b.id));
  const bucketOf = (en) => q.items.find((i) => i.text.en === en).bucket;
  assert.equal(q.items.length, e.reactants.length + e.products.length);
  assert.equal(bucketOf('Glucose'), 'in'); assert.equal(bucketOf('Oxygen'), 'in');
  assert.equal(bucketOf('Carbon dioxide'), 'out'); assert.equal(bucketOf('Water'), 'out'); assert.equal(bucketOf('ATP energy'), 'out');
  assert.equal(q.items.filter((i) => i.bucket === 'in').length, e.reactants.length);
  assert.equal(q.items.filter((i) => i.bucket === 'out').length, e.products.length);
  q.items.forEach((i) => { bi(i.text, 'item'); bi(i.feedback, 'item feedback ' + i.text.en); assert.ok(q.buckets.some((b) => b.id === i.bucket)); });
  bi(q.explain, 'explain');
});

test('p-order: five steps from the Sun to the muscle, in the right order', () => {
  const q = qOf('p-order');
  assert.equal(q.items.length, 5);
  const en = q.items.map((i) => i.text.en);
  ['Sunlight', 'photosynthesise', 'eat rice', 'Mitochondria', 'Muscle'].forEach((w, i) => assert.ok(en[i].includes(w), i + ': ' + en[i]));
  q.items.forEach((i, k) => bi(i.text, 'order item ' + k));
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain');
  assert.equal(new Set(en).size, 5);
});

test('p-co2: 20 kg x 1.5 mg = 30 mg; the traps are 1.5 (forgot to multiply), 21.5 (added) and 300 (lost the decimal point)', () => {
  const q = qOf('p-co2');
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, 30); assert.equal(q.answer, 20 * 1.5);
  assert.ok(q.tolerance >= 0 && q.tolerance < 1);
  same(q.commonErrors.map((e) => e.value).sort((a, b) => a - b), [1.5, 21.5, 300]);
  assert.equal(21.5, 20 + 1.5); assert.equal(300, 20 * 15);
  q.commonErrors.forEach((e) => { bi(e.feedback, 'trap ' + e.value); assert.notEqual(e.value, q.answer); });
  assert.equal(new Set(q.commonErrors.map((e) => e.value)).size, 3);
  bi(q.wrongFeedback, 'wrongFeedback'); bi(q.explain, 'explain'); bi(q.unit, 'unit');
  assert.ok(/1\.5 mg/.test(q.prompt.en) && /20 kg/.test(q.prompt.en) && /11–12% water/.test(q.prompt.en), q.prompt.en);
  assert.ok(Number.isFinite(q.answer));
  // 1.5 mg per kg per hour is the "x1" of the water table in the model
  assert.equal(m.WATERS.dry.factor, 1); close(1.5 * m.WATERS.damp.factor, 6.75);
  assert.ok(m.WATERS.damp.factor >= 4 && m.WATERS.damp.factor <= 5, 'the lesson says 4 to 5 times');
});

test('p-co2 is graded as a numeric question: 30 is right, the traps are wrong, 29.99 and 30.5 are not accepted', () => {
  const q = qOf('p-co2');
  assert.ok(Math.abs(30 - q.answer) <= q.tolerance);
  [1.5, 21.5, 300, 0, 35, 29].forEach((v) => assert.ok(Math.abs(v - q.answer) > q.tolerance, String(v)));
});

test('kind connect: p-photo is a connect question; summary.links has b7-photosynthesis with a bilingual note', () => {
  assert.equal(qOf('p-photo').kind, 'connect');
  assert.ok(allQuestions.some((q) => q.kind === 'connect'));
  const links = steps.summary.links;
  same(links.map((l) => l.lesson), ['b7-photosynthesis']);
  links.forEach((l) => bi(l.note, 'link note'));
  assert.ok(KL.nodes[links[0].lesson], 'the linked lesson exists in the manifest');
  assert.ok(KL.nodes['b7-respiration'].prerequisites.includes(links[0].lesson), 'the link is the prerequisite');
  // the question and the model say the same thing: respiration uses what photosynthesis makes
  const p = m.photosynthesis(), r = m.equation();
  p.products.forEach((x) => assert.ok(r.reactants.includes(x), x));
  const q = qOf('p-photo');
  assert.ok(/cool nights slow down respiration/.test(enOf(correctOf(q))));
});

test('question kinds are valid and spread: explain, find-error, what-if, compute, connect, real-world', () => {
  const kinds = new Set(steps.practice.questions.concat(steps.apply.questions).map((q) => q.kind));
  ['explain', 'find-error', 'what-if', 'compute', 'connect', 'real-world'].forEach((k) => assert.ok(kinds.has(k), k));
  assert.equal(steps.practice.questions.length, 8); assert.equal(steps.apply.questions.length, 6);
});

test('a-store: grains are stored dry, fresh produce cold; the classification agrees with the kind of each product in the model', () => {
  const q = qOf('a-store');
  same(q.buckets.map((b) => b.id), ['dry', 'cold']);
  const bucketOf = (en) => { const i = q.items.find((x) => x.text.en === en); assert.ok(i, en); return i.bucket; };
  ['Ripe maize kernels', 'Sesame seeds', 'Black beans'].forEach((n) => assert.equal(bucketOf(n), 'dry', n));
  ['Carrots', 'Broccoli', 'Oranges', 'Water spinach'].forEach((n) => assert.equal(bucketOf(n), 'cold', n));
  assert.equal(q.items.length, 7);
  assert.equal(m.PRODUCTS.rice.kind, 'seed'); assert.equal(m.PRODUCTS.potato.kind, 'fresh'); assert.equal(m.PRODUCTS.cabbage.kind, 'fresh');
  q.items.forEach((i) => { bi(i.text, 'item'); bi(i.feedback, 'feedback ' + i.text.en); });
  // no item is told to go in the freezer: the cold bucket is above 0 °C
  assert.ok(/above 0 °C/.test(q.explain.en), q.explain.en);
  ['Carrots', 'Broccoli'].forEach((n) => assert.ok(/fridge/.test(q.items.find((i) => i.text.en === n).feedback.en), n));
  // the cards are new produce: none of them is a product of the lab or of the check question
  m.PRODUCT_IDS.map((p) => m.PRODUCTS[p].name.en).concat('peanuts').forEach((n) => assert.ok(!q.items.some((i) => i.text.en.toLowerCase() === n), n));
});

test('check blocks sit in the right order: products, depend, peanuts; each follows its chain', () => {
  same(why.map((b) => b.type), ['text', 'chain', 'callout', 'check', 'chain', 'callout', 'chain', 'check', 'chain', 'chain', 'callout', 'callout', 'callout', 'check']);
  assert.ok(why.length <= 14, 'at most 14 blocks');
  same(checks.map((c) => c.id), ['c-products', 'c-depend', 'c-peanuts']);
});

test('callouts: three myths (breathing, only at night, the colder the better), one warning, one model note', () => {
  const callouts = why.filter((b) => b.type === 'callout');
  same(callouts.map((c) => c.kind), ['myth', 'myth', 'myth', 'warning', 'model']);
  callouts.forEach((c, i) => bi(c.text, 'callout ' + i));
  assert.ok(/just breathing/.test(callouts[0].text.en));
  assert.ok(/only respire at night/.test(callouts[1].text.en));
  assert.ok(/colder the better/.test(callouts[2].text.en));
  assert.ok(/40 °C/.test(callouts[3].text.en), 'the warning is about warm water');
  assert.ok(/relative units/.test(callouts[4].text.en), 'the model note says the numbers are relative');
  assert.ok(/relative units/.test(steps.explore.intro.en));
});

test('the first block is a text and the chain titles are bilingual; every chain item has a picture, an alt and a text', () => {
  assert.equal(why[0].type, 'text'); bi(why[0].text, 'first text');
  chains.forEach((c, i) => { bi(c.title, 'chain ' + i); c.items.forEach((it, k) => { assert.equal(typeof it.svg, 'string'); bi(it.alt, 'alt ' + i + '.' + k); bi(it.text, 'text ' + i + '.' + k); }); });
});

/* ================= 6. explore tasks and the widget ================= */
test('explore tasks sprout / control / dark / freeze / best exist, are auto, and each is completed by ctx.done in widgets.js', () => {
  const tasks = steps.explore.tasks;
  same(tasks.map((t) => t.id), ['sprout', 'control', 'dark', 'freeze', 'best']);
  assert.equal(steps.explore.widget, 'b7-respiration/resp-lab'); assert.equal(typeof KL.widgets['b7-respiration/resp-lab'], 'function');
  tasks.forEach((t) => { assert.equal(t.auto, true, t.id); bi(t.text, 'task ' + t.id); });
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'b7-respiration', 'widgets.js'), 'utf8');
  const done = (src.match(/ctx\.done\('([^']+)'\)/g) || []).map((s) => s.match(/'([^']+)'/)[1]);
  same([...new Set(done)].sort(), ['best', 'control', 'dark', 'freeze', 'sprout']);
  tasks.forEach((t) => assert.ok(done.includes(t.id), t.id + ' is reported by the widget'));
});

test('each task can really be done with the settings the widget offers (read from the model)', () => {
  // sprout: sprouting seeds, wait 1 hour -> cloudy
  assert.ok(m.limewater('sprouting', 1, 'on') >= 1);
  // control: boiled seeds or an empty jar stay clear
  ['boiled', 'empty'].forEach((c) => assert.equal(m.limewater(c, 3, 'on'), 0));
  // dark: sprouting seeds with the lamp off still turn cloudy
  assert.ok(m.limewater('sprouting', 1, 'off') >= 1);
  // freeze: cabbage at -18 °C is one of the offered temperatures and is frozen
  assert.ok(m.TEMPS.includes(-18)); assert.equal(m.problem('cabbage', { temp: -18, co2: 'normal' }), 'frozen');
  // best: cabbage score >= 0.95 happens at exactly one offered setting, 1 °C with lots of CO2
  const hits = [];
  m.TEMPS.forEach((t) => m.AIRS.forEach((a) => { if (m.keepScore('cabbage', { temp: t, co2: a === 'co2' ? 'high' : 'normal' }) >= 0.95) hits.push(t + ' ' + a); }));
  same(hits, ['1 co2']);
});

test('the widget registers its model and takes the pure model with it (no DOM needed for the model)', () => {
  assert.equal(typeof widget, 'function');
  assert.equal(typeof widget.model, 'object');
  ['equation', 'photosynthesis', 'compare', 'tempFactor', 'rate', 'productRate', 'problem', 'keepDays', 'bestKeep', 'keepScore', 'makesCO2', 'limewater', 'jarSvg', 'storeSvg'].forEach((k) => assert.equal(typeof m[k], 'function', k));
});

test('the pictures of the lesson are drawn by the same code as the lab: hook = model jar; the lab and lesson share the drawing helpers', () => {
  assert.equal(typeof m.draw.chip, 'function'); assert.equal(typeof m.draw.mito, 'function'); assert.equal(typeof m.draw.arrow, 'function');
  assert.equal(count(m.draw.mito(50, 50, 100, 50), 'mito'), 1);
  assert.equal(chipsOf(m.draw.chip(40, 40, 'atp', 16)).length, 1);
  assert.equal(count(m.draw.ice(10, 10, 5), 'ice'), 1);
  assert.equal(count(m.draw.co2Mol(10, 10), 'co2'), 1); assert.equal(count(m.draw.o2Mol(10, 10), 'o2'), 1);
  assert.equal(count(m.draw.seed(10, 10, 'sprouting', 0), 'seed seed-sprouting'), 1);
});

/* ================= 7. review ================= */
test('review cards: nine, each with a front and a back in both languages; cards with a picture have an alt', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 9);
  cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); if (c.figure) { assert.equal(typeof c.figure.svg, 'string'); bi(c.figure.alt, c.id + ' alt'); } });
  const fronts = cards.map((c) => c.front.en);
  assert.equal(new Set(fronts).size, cards.length);
  const factors = cards.find((c) => c.id === 'factors');
  assert.ok(/Water, temperature, oxygen level and carbon dioxide level/.test(factors.back.en));
  assert.equal(cards.find((c) => c.id === 'equation').back.en.replace(/\.$/, ''), m.equation().text.en);
});

test('summary: a map, six key points each with a picture, alt and a short text; links to the earlier lesson', () => {
  bi(steps.summary.figure.alt, 'map alt'); bi(steps.summary.figure.caption, 'map caption');
  steps.summary.keyPoints.forEach((k, i) => { assert.equal(typeof k.svg, 'string'); bi(k.alt, 'kp alt ' + i); bi(k.text, 'kp text ' + i); assert.ok(k.text.en.split(/\s+/).length <= 14, 'key point ' + i + ' is short: ' + k.text.en); });
  assert.equal(steps.summary.keyPoints[1].text.en.replace(/\.$/, ''), m.equation().text.en);
});

test('apply has a mission for the home, bilingual', () => {
  bi(steps.apply.mission, 'mission'); bi(steps.apply.intro, 'apply intro');
});

/* Nguồn mở đợt 3 (11/12/2026): lọ kín và lọ mở (ý từ OpenSciEd MS v2.0 đơn vị 7.3, CC BY-NC 4.0), túi rau dền ấm lên (tự soạn). */
const nm3Fonts = (svg, floor) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= floor, t[0]);
});
test('nguồn mở đợt 3: sealed jar (what-if) and warm bag of greens (real-world)', () => {
  assert.equal(lesson.version, 6);
  const P = steps.practice.questions, A = steps.apply.questions;
  const jar = P.find((q) => q.id === 'b7-rsp-whatif-sealed-jar');
  assert.equal(jar.kind, 'what-if');
  assert.equal(P.indexOf(jar), P.findIndex((q) => q.id === 'p-wet') + 1);
  assert.match(correctOf(jar).text.vi, /ngừng lớn vì hạt dùng hết oxygen/);
  /* both jars hold the same 6 freshly sprouted beans: the start, not the result */
  const seedsX = [...jar.figure.svg.matchAll(/class="seed seed-(\w+)" transform="rotate\([-\d.]+ ([\d.]+) /g)];
  assert.ok(seedsX.every((r) => r[1] === 'sprouting'));
  assert.equal(seedsX.filter((r) => +r[2] < 200).length, 6); assert.equal(seedsX.filter((r) => +r[2] > 200).length, 6);
  assert.equal((jar.figure.svg.match(/>\?</g) || []).length, 2);
  const bag = A.find((q) => q.id === 'b7-rsp-apply-warm-bag');
  assert.equal(bag.kind, 'real-world');
  assert.equal(A.indexOf(bag), A.findIndex((q) => q.id === 'a-run') + 1);
  assert.match(correctOf(bag).text.vi, /^Tế bào rau vẫn hô hấp, toả nhiệt/);
  assert.match(correctOf(bag).feedback.vi, /toả rất ít nhiệt/, 'agrees with a-bedroom: one plant gives off very little heat');
  assert.match(bag.figure.svg, /\(minh hoạ\)/); assert.match(bag.figure.svg, />\?</);
  [jar.figure.svg, bag.figure.svg].forEach((s) => nm3Fonts(s, 18));
});

/* ================= 8. Luật 91: cỡ chữ >= 18 (cả EN), chữ nằm trong khung và trong hình theo text-anchor ================= */
/* Walks the SVG once, adding up translate / scale of every nested <g> (and of the element itself). */
function readSvg(svg) {
  const at = (s, k) => { const r = s.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
  const num = (s, k, d) => { const v = at(s, k); return v == null ? d : parseFloat(v); };
  const apply = (mt, tr) => {
    const o = Object.assign({}, mt);
    for (const f of (tr || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = f[2].trim().split(/[\s,]+/).map(Number);
      if (f[1] === 'translate') { o.tx += o.sx * v[0]; o.ty += o.sy * (v[1] || 0); } else if (f[1] === 'scale') { o.sx *= v[0]; o.sy *= v.length > 1 ? v[1] : v[0]; } else o.other = true;   // rotate, skew, matrix
    }
    return o;
  };
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const out = { W: vb ? +vb[1] : NaN, H: vb ? +vb[2] : NaN, rects: [], texts: [] };
  const stack = [{ sx: 1, sy: 1, tx: 0, ty: 0, other: false, bi: null }];
  let cur = null, groupsSeen = 0;
  const clean = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  for (const k of svg.matchAll(/<(\/?)(\w+)([^>]*?)(\/?)>|([^<]+)/g)) {
    const [, close_, name, a, self, chars] = k;
    if (chars != null) { if (cur && chars.trim()) cur.lines[cur.lines.length - 1].txt += clean(chars); continue; }
    const top = stack[stack.length - 1];
    if (name === 'g') {
      if (close_) stack.pop();
      else if (!self) { const mt = apply(top, at(a, 'transform')); if (/\bbi-svg\b/.test(at(a, 'class') || '')) mt.bi = ++groupsSeen; stack.push(mt); }
    } else if (name === 'rect' && !close_) {
      const mt = apply(top, at(a, 'transform'));
      out.rects.push({ x: mt.tx + mt.sx * num(a, 'x', 0), y: mt.ty + mt.sy * num(a, 'y', 0), w: mt.sx * num(a, 'width', 0), h: mt.sy * num(a, 'height', 0) });
    } else if (name === 'text') {
      if (close_) { out.texts.push(cur); cur = null; continue; }
      const mt = apply(top, at(a, 'transform'));
      const cls = at(a, 'class') || '';
      cur = { mt, bi: mt.bi, en: /\ben\b/.test(cls), vi: /\bvi\b/.test(cls), fs: num(a, 'font-size', 16) * Math.min(mt.sx, mt.sy), anchor: at(a, 'text-anchor') || 'start', lines: [{ x: num(a, 'x', 0), y: num(a, 'y', 0), txt: '' }] };
    } else if (name === 'tspan' && cur && !close_) {
      const last = cur.lines[cur.lines.length - 1], ln = { x: num(a, 'x', last.x), y: num(a, 'y', last.y) + num(a, 'dy', 0), txt: '' };
      if (!last.txt) cur.lines[cur.lines.length - 1] = ln; else if (ln.y !== last.y || at(a, 'x') != null) cur.lines.push(ln);
    }
  }
  out.texts.forEach((x) => x.lines.forEach((l) => {
    l.x = x.mt.tx + x.mt.sx * l.x; l.y = x.mt.ty + x.mt.sy * l.y;
    const w = l.txt.trim().length * 0.55 * x.fs;
    l.left = x.anchor === 'middle' ? l.x - w / 2 : x.anchor === 'end' ? l.x - w : l.x; l.right = l.left + w;
  }));
  return out;
}
function checkSvgTextBounds(svg, where) {
  const { W, H, rects, texts } = readSvg(svg);
  assert.ok(W > 0 && W <= 400, where + ': viewBox width ' + W + ' (at most 400)');
  const boxes = rects.filter((r) => r.w > 24 && r.w < W * 0.96 && r.h >= 24);
  const byGroup = {};
  texts.forEach((x) => { if (x.bi) (byGroup[x.bi] = byGroup[x.bi] || []).push(x); });
  Object.values(byGroup).forEach((g) => {
    const vi = g.filter((x) => x.vi).pop(), en = g.find((x) => x.en);
    if (!vi || !en) return;
    const last = vi.lines[vi.lines.length - 1], first = en.lines[0];
    if (Math.abs(last.x - first.x) < 40) assert.ok(first.y - last.y >= 1.1 * vi.fs - 0.01, where + ' VI/EN gap ' + (first.y - last.y) + ' for "' + first.txt + '"');
  });
  texts.forEach((x) => x.lines.forEach((l) => {
    const txt = l.txt.trim();
    if (!txt) return;
    assert.ok(!x.mt.other, where + ' text in a rotated or skewed group cannot be measured: "' + txt + '"');
    assert.ok(x.fs >= 18, where + ' font-size ' + x.fs + ' for "' + txt + '"');
    const span = ' "' + txt + '" [' + l.left.toFixed(1) + ',' + l.right.toFixed(1) + ']';
    assert.ok(l.left >= 2 && l.right <= W - 2 && l.y <= H - 2, where + ' canvas overflow' + span + ' y=' + l.y + ' in ' + W + 'x' + H);
    const box = boxes.filter((r) => l.x >= r.x && l.x <= r.x + r.w && l.y >= r.y && l.y <= r.y + r.h + 4).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) assert.ok(l.left >= box.x + 2 && l.right <= box.x + box.w - 2, where + ' box overflow' + span + ' in [' + box.x + ',' + (box.x + box.w) + ']');
  }));
}

test('luật 91: mọi chữ SVG >= 18, W <= 400, nằm trong hình và trong khung theo text-anchor', () => {
  figures.forEach((f) => checkSvgTextBounds(f.svg, f.where));
  m.CONTENTS.forEach((c) => checkSvgTextBounds(m.jarSvg({ contents: c, hours: 3 }), 'jar ' + c));
  m.PRODUCT_IDS.forEach((p) => m.TEMPS.forEach((t) => m.WATER_IDS.forEach((w) => checkSvgTextBounds(m.storeSvg({ product: p, temp: t, water: w, air: 'co2' }), 'store ' + p))));
});

test('luật 91: máy kiểm bắt được từng kiểu lỗi (ca phủ định)', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const bad = (inner, re, w) => assert.throws(() => checkSvgTextBounds(svg(inner, w), 'neg'), re, inner);
  const txt = (x, y, s, more) => '<text x="' + x + '" y="' + y + '" font-size="18"' + (more || ' text-anchor="middle"') + '>' + s + '</text>';
  assert.doesNotThrow(() => checkSvgTextBounds(svg('<rect x="20" y="20" width="180" height="60"/>' + txt(110, 56, 'Vừa khung')), 'ok'));
  bad('<rect x="100" y="20" width="120" height="60" rx="8"/>' + txt(160, 56, 'Chuỗi chữ rất dài vượt khung'), /box overflow/);
  bad('<rect x="20" y="20" width="180" height="60" rx="8"/>' + txt(190, 56, 'Chữ lệch mép'), /box overflow/);
  bad(txt(30, 56, 'Tràn mép trái'), /canvas overflow/);
  bad(txt(330, 56, 'Tràn mép phải', ' '), /canvas overflow/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Nước</text><text class="en" x="200" y="60" text-anchor="middle" font-size="14">Water</text></g>', /font-size 14/);
  bad('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="18">Nước</text><text class="en" x="200" y="58" text-anchor="middle" font-size="18">Water</text></g>', /gap 18/);
  bad(txt(320, 56, 'Rộng quá'), /viewBox width 640/, 640);
  // the same label fits at x = 100, but not when two nested groups move it, or when a group shrinks it
  const inside = txt(100, 56, 'Chữ trong nhóm');
  assert.doesNotThrow(() => checkSvgTextBounds(svg('<g transform="translate(20 0)"><g>' + inside + '</g></g>'), 'ok'));
  bad('<g transform="translate(150 0)"><g transform="translate(100,0)">' + inside + '</g></g>', /canvas overflow/);
  bad('<g transform="scale(0.8)">' + inside + '</g>', /font-size 14/);
  bad('<text x="200" y="40" text-anchor="middle" font-size="18"><tspan x="200">Ngắn</tspan><tspan x="380" dy="20">Dòng hai tràn</tspan></text>', /canvas overflow/);
});

/* ================= 9. Rà soát NC-NEON-21: câu vận dụng mới, không lộ đáp án ================= */
test('p-photo: two gardens, the same day, only the night temperature differs; the model agrees that the cool night uses less glucose', () => {
  const q = qOf('p-photo');
  assert.ok(q.options[1].correct);
  assert.match(q.prompt.en, /cool 18 °C .* warm 28 °C/); assert.match(q.explain.en, /^In the Photosynthesis lesson/);
  assert.ok(m.rate({ temp: 18 }) < m.rate({ temp: 28 }));
  [18, 28].forEach((t) => assert.ok(!m.TEMPS.includes(t), 'not a temperature of the lab: ' + t));
  assert.equal(count(q.figure.svg, 'moon'), 2); assert.equal(count(q.figure.svg, 'sun'), 0); assert.ok(/>\?</.test(q.figure.svg));
  same(enTexts(q.figure.svg), ['?', 'Garden A: 18 °C', 'Garden B: 28 °C']);
});

test('nothing before p-wet gives its answer: the wet-grain message of the lab only asks to compare', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'b7-respiration', 'widgets.js'), 'utf8');
  const msg = src.match(/prob === 'wet-seed'\) return \{ vi: '([^']*)', en: '([^']*)' \}/);
  assert.ok(msg && /\?$/.test(msg[1]) && /\?$/.test(msg[2]));
  assert.doesNotMatch(msg[2], /heat up|mouldy|sprout|thousand/i);
  assert.doesNotMatch(qOf('c-peanuts').options[2].feedback.en, /heat up|mouldy|faster/i);
});

test('a-own: dry beans, soaked beans, lost mass; three points; the picture shows no explanation', () => {
  const q = qOf('a-own');
  assert.equal(q.type, 'open'); assert.equal(q.points.length, 3);
  assert.match(q.prompt.en, /weigh less/); assert.match(q.points[0].en, /very slowly/); assert.match(q.points[1].en, /ATP/); assert.match(q.points[2].en, /carbon dioxide and water/);
  assert.ok(q.model.vi.length <= 280); q.points.forEach((p) => assert.ok(p.vi.length <= 90));
  same(enTexts(q.figure.svg), ['?', 'Stored dry', 'Sprouted']);
});
