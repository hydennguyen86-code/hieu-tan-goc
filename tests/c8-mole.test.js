/* c8-mole v8: pure model, figures read back from the SVG strings, every answer recomputed, the four guess-first games played with real presses.
 * Shared checks (rule 91, small DOM, reading order, option balance) come from tests/lesson-rules.js. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, isPhoto } = require('./helpers');

const ID = 'c8-mole';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const m = KL.widgets['c8-mole/mole-scale'].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' '));   // no-break spaces have their own test
const steps = lesson.steps;
const blocks = steps.why.blocks;
const Q = H.questions(lesson);
const plain = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b);
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const correctOf = (q) => q.options.find((o) => o.correct);
const chains = blocks.filter((b) => b.type === 'chain').map((b) => b.items);

/* ---- reading figures ---- */
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagsOf = (svg, re) => svg.match(re) || [];
function atoms(svg) {
  return tagsOf(svg, /<circle\b[^>]*class="atom atom-[A-Za-z]+"[^>]*>/g).map((t) => ({ el: attr(t, 'class').replace('atom atom-', ''), x: +attr(t, 'cx'), y: +attr(t, 'cy') }));
}
function count(svg, from, to) {
  const out = {};
  atoms(svg).filter((a) => (from == null || a.x >= from) && (to == null || a.x < to)).forEach((a) => { out[a.el] = (out[a.el] || 0) + 1; });
  return out;
}
/* <text> elements, Vietnamese twin dropped (the English copy has the same numbers); text without a language class is kept */
function texts(svg) {
  return tagsOf(svg, /<text\b[^>]*>[\s\S]*?<\/text>/g).filter((t) => !/class="[^"]*\bvi\b/.test(t.match(/<text\b[^>]*>/)[0]))
    .map((t) => ({ cls: attr(t.match(/<text\b[^>]*>/)[0], 'class') || '', s: t.replace(/<[^>]+>/g, '') }));
}
const readings = (svg) => texts(svg).filter((t) => /\breading\b/.test(t.cls)).map((t) => t.s);
const count1 = (svg, re) => tagsOf(svg, re).length;
const eggs = (svg) => count1(svg, /<ellipse\b[^>]*class="egg"/g);
const packetsOf = (svg) => count1(svg, /<rect\b[^>]*class="packet[ "]/g);
const gasBoxes = (svg) => count1(svg, /<rect\b[^>]*class="gas-box/g);
const balloons = (svg) => tagsOf(svg, /<ellipse\b[^>]*class="balloon"[^>]*>/g).map((t) => ({ gas: attr(t, 'data-gas'), cx: +attr(t, 'cx'), cy: +attr(t, 'cy') }));
const rectsOf = (svg) => tagsOf(svg, /<rect\b[^>]*>/g).map((t) => ({ cls: attr(t, 'class'), w: +attr(t, 'width'), h: +attr(t, 'height') }));
const words = (svg) => texts(svg).map((t) => t.s).join(' | ');

/* ================= 1. the pure model ================= */
test('constants: N_A 6.022 x 10^23, molar volume 24.79 L, air 29 g/mol', () => {
  assert.equal(m.NA23, 6.022); assert.equal(m.VM, 24.79); assert.equal(m.AIR, 29);
  close(m.NA, 6.022e23, 1e9);
  same(m.MASS, { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, Ca: 40, Fe: 56 });
});

test('parse / pretty: atoms of one molecule, subscripts only after a symbol', () => {
  same(m.parse('H2O'), { H: 2, O: 1 }); same(m.parse('CO2'), { C: 1, O: 2 }); same(m.parse('CH4'), { C: 1, H: 4 });
  same(m.parse('CaCO3'), { Ca: 1, C: 1, O: 3 }); same(m.parse('NaCl'), { Na: 1, Cl: 1 }); same(m.parse('Fe'), { Fe: 1 });
  same(m.parse('H₂O'), { H: 2, O: 1 }); same(m.parse('C4H10'), { C: 4, H: 10 });
  assert.equal(m.pretty('H2O'), 'H₂O'); assert.equal(m.pretty('CaCO3'), 'CaCO₃'); assert.equal(m.pretty('2H2'), '2H₂'); assert.equal(m.pretty('Fe'), 'Fe');
  ['', 'xyz', 'H2O!', '2'].forEach((f) => assert.throws(() => m.parse(f), String(f)));
});

test('molarMass: every substance against my own atomic-mass table', () => {
  const T = { H: 1, C: 12, N: 14, O: 16, Na: 23, S: 32, Cl: 35.5, Ca: 40, Fe: 56 };
  m.SUBSTANCES.forEach((s) => {
    const a = m.parse(s.id);
    assert.equal(m.molarMass(s.id), Object.keys(a).reduce((t, e) => t + T[e] * a[e], 0), s.id);
  });
  same(m.SUBSTANCES.map((s) => [s.id, m.molarMass(s.id)]),
    [['C', 12], ['H2O', 18], ['Fe', 56], ['NaCl', 58.5], ['CaCO3', 100], ['H2', 2], ['CH4', 16], ['N2', 28], ['O2', 32], ['CO2', 44]]);
  assert.equal(m.molarMass('NH3'), 17); assert.equal(m.molarMass('C4H10'), 58); assert.equal(m.molarMass('H₂O'), 18);
  assert.throws(() => m.molarMass('Xe'), /Xe/); assert.throws(() => m.molarMass('H2Xe'));
});

test('substances: ten, unique ids, bilingual names, states and particle words', () => {
  assert.equal(m.SUBSTANCES.length, 10);
  assert.equal(new Set(m.SUBSTANCES.map((s) => s.id)).size, 10);
  m.SUBSTANCES.forEach((s) => assert.ok(s.name.vi && s.name.en, s.id));
  same(m.GASES, ['H2', 'CH4', 'N2', 'O2', 'CO2']); same(m.AMOUNTS, [1, 1.5, 3, 4]);
  ['NaCl', 'CaCO3'].forEach((id) => assert.equal(m.substance(id).particle, 'unit', id));
  ['C', 'Fe'].forEach((id) => assert.equal(m.substance(id).particle, 'atom', id));
  ['H2O', 'H2', 'CH4', 'N2', 'O2', 'CO2'].forEach((id) => assert.equal(m.substance(id).particle, 'molecule', id));
  assert.equal(m.substance('H2O').state, 'liquid');
  ['C', 'Fe', 'NaCl', 'CaCO3'].forEach((id) => assert.equal(m.substance(id).state, 'solid', id));
  m.GASES.forEach((id) => assert.equal(m.substance(id).state, 'gas', id));
  assert.equal(m.substance('gold'), null); assert.equal(m.substance(undefined), null);
  same(m.GASES.filter((id) => m.substance(id).flammable), ['H2', 'CH4']);
  m.SUBSTANCES.filter((s) => !m.GASES.includes(s.id)).forEach((s) => assert.ok(!s.flammable, s.id));
});

test('isGas: the five gases, nothing else', () => {
  m.GASES.forEach((id) => assert.equal(m.isGas(id), true, id));
  ['C', 'H2O', 'Fe', 'NaCl', 'CaCO3', 'gold', undefined].forEach((id) => assert.equal(m.isGas(id), false, String(id)));
});

test('moles / mass: n = m / M and m = n x M, formula or number accepted, round trips', () => {
  assert.equal(m.moles(54, 'H2O'), 3); assert.equal(m.moles(88, 'CO2'), 2); assert.equal(m.moles(12, 'C'), 1); assert.equal(m.moles(56, 'Fe'), 1);
  assert.equal(m.moles(18, 18), 1); assert.equal(m.moles(9, 'H2O'), 0.5); assert.equal(m.moles(96, 'O2'), 3); assert.equal(m.moles(0, 'O2'), 0);
  assert.equal(m.mass(3, 'H2O'), 54); assert.equal(m.mass(0.5, 'O2'), 16); assert.equal(m.mass(1, 'NaCl'), 58.5); assert.equal(m.mass(0.2, 'CO2'), 8.8);
  assert.equal(m.mass(3, 56), 168);
  [0, -1, NaN].forEach((M) => assert.ok(Number.isNaN(m.moles(10, M)), 'M = ' + M));
  m.SUBSTANCES.forEach((s) => [1, 1.5, 3, 4, 54, 88].forEach((x) => {
    close(m.mass(m.moles(x, s.id), s.id), x, 1e-3, s.id + ' mass(moles(' + x + '))');
    close(m.moles(m.mass(x, s.id), s.id), x, 1e-3, s.id + ' moles(mass(' + x + '))');
  }));
});

test('particles: n x 6.022e23; particles23 is the factor before 10^23; sci writes it with a decimal comma (vi) or point (en)', () => {
  close(m.particles(1), 6.022e23, 1e9); close(m.particles(2), 1.2044e24, 1e10); close(m.particles(0.5), 3.011e23, 1e9); assert.equal(m.particles(0), 0);
  assert.equal(m.particles23(1), 6.022); assert.equal(m.particles23(1.5), 9.033); assert.equal(m.particles23(0.5), 3.011); assert.equal(m.particles23(3), 18.066);
  m.AMOUNTS.forEach((n) => close(m.particles(n) / 1e23, m.particles23(n), 1e-9, String(n)));
  assert.equal(m.sci(1, 'en'), '6.022 × 10²³'); assert.equal(m.sci(1, 'vi'), '6,022 × 10²³'); assert.equal(m.sci(3, 'vi'), '18,066 × 10²³'); assert.equal(m.sci(0.5, 'en'), '3.011 × 10²³');
});

test('gasVolume / molesFromVolume: V = n x 24.79 and back', () => {
  assert.equal(m.gasVolume(1), 24.79); assert.equal(m.gasVolume(2), 49.58); assert.equal(m.gasVolume(0.5), 12.395); assert.equal(m.gasVolume(3), 74.37); assert.equal(m.gasVolume(4), 99.16); assert.equal(m.gasVolume(0), 0);
  assert.equal(m.molesFromVolume(24.79), 1); assert.equal(m.molesFromVolume(74.37), 3); assert.equal(m.molesFromVolume(4.958), 0.2); assert.equal(m.molesFromVolume(99.16), 4);
  [0, 0.2, 0.5, 1, 1.5, 3, 4, 10, 123.4].forEach((n) => close(m.molesFromVolume(m.gasVolume(n)), n, 1e-5, 'round trip ' + n));
  [1, 2, 24.79, 100].forEach((V) => close(m.gasVolume(m.molesFromVolume(V)), V, 1e-4, 'round trip V ' + V));
});

test('relDensity / vsAir: d = M(A) / M(B) and M / 29', () => {
  assert.equal(m.relDensity('CO2', 'O2'), 1.375); assert.equal(m.relDensity('O2', 'CO2'), 0.727273); assert.equal(m.relDensity('CO2', 'CO2'), 1);
  assert.equal(m.relDensity(58, 29), 2); assert.equal(m.relDensity('CH4', 16), 1); assert.equal(m.relDensity('H2', 'O2'), 0.0625);
  assert.equal(m.vsAir('C4H10'), 2); assert.equal(m.vsAir(58), 2); assert.equal(m.vsAir(29), 1);
  close(m.vsAir('CH4'), 0.55, 0.005); close(m.vsAir('H2'), 0.07, 0.005); close(m.vsAir('CO2'), 1.52, 0.005); close(m.vsAir('O2'), 1.1, 0.005); close(m.vsAir('N2'), 0.97, 0.005); close(m.vsAir('NH3'), 0.59, 0.005);
  m.GASES.forEach((g) => close(m.relDensity(g, 29), m.vsAir(g), 1e-9, g));
  m.GASES.forEach((g) => m.GASES.forEach((h) => close(m.relDensity(g, h) * m.relDensity(h, g), 1, 1e-4, g + h)));
});

test('floatOf: up below air, down above, about when |d - 1| < 0.05', () => {
  same(m.GASES.map((g) => [g, m.floatOf(g)]), [['H2', 'up'], ['CH4', 'up'], ['N2', 'about'], ['O2', 'down'], ['CO2', 'down']]);
  assert.equal(m.floatOf(29), 'about'); assert.equal(m.floatOf(28), 'about'); assert.equal(m.floatOf(30), 'about');
  assert.equal(m.floatOf(27.5), 'up'); assert.equal(m.floatOf(30.5), 'down'); assert.equal(m.floatOf(58), 'down'); assert.equal(m.floatOf(2), 'up');
  assert.equal(m.floatOf('C4H10'), 'down'); assert.equal(m.floatOf('NH3'), 'up');
  assert.equal(m.floatOf(29 * 0.96), 'about'); assert.equal(m.floatOf(29 * 1.04), 'about'); assert.equal(m.floatOf(29 * 0.94), 'up'); assert.equal(m.floatOf(29 * 1.06), 'down');
});

test('reading(id, n): everything the scale shows; V is null for liquids and solids; unknown id is null', () => {
  const r = m.reading('H2O', 3);
  assert.equal(r.id, 'H2O'); assert.equal(r.formula, 'H₂O'); assert.equal(r.state, 'liquid'); assert.equal(r.particle, 'molecule');
  assert.equal(r.n, 3); assert.equal(r.M, 18); assert.equal(r.m, 54); assert.equal(r.p23, 18.066); assert.equal(r.V, null);
  const g = m.reading('CO2', 1.5);
  assert.equal(g.M, 44); assert.equal(g.m, 66); assert.equal(g.p23, 9.033); assert.equal(g.V, 37.185); assert.equal(g.state, 'gas');
  m.SUBSTANCES.forEach((s) => m.AMOUNTS.forEach((n) => {
    const x = m.reading(s.id, n);
    assert.equal(x.M, m.molarMass(s.id)); assert.equal(x.m, m.mass(n, s.id)); assert.equal(x.p23, m.particles23(n));
    assert.equal(x.particle, s.particle);
    if (s.state === 'gas') assert.equal(x.V, m.gasVolume(n), s.id + ' ' + n); else assert.equal(x.V, null, s.id + ' ' + n);
  }));
  assert.equal(m.reading('gold', 1), null);
  const ps = m.SUBSTANCES.map((s) => m.reading(s.id, 1).p23); assert.equal(new Set(ps).size, 1);
  assert.ok(new Set(m.SUBSTANCES.map((s) => m.reading(s.id, 1).m)).size === m.SUBSTANCES.length);
  assert.equal(new Set(m.GASES.map((id) => m.reading(id, 3).V)).size, 1);
});

test('num: decimal comma in Vietnamese, point in English; no float noise', () => {
  assert.equal(m.num(24.79, 'vi'), '24,79'); assert.equal(m.num(24.79, 'en'), '24.79'); assert.equal(m.num(0.5, 'vi'), '0,5'); assert.equal(m.num(0.5, 'en'), '0.5');
  assert.equal(m.num(18, 'vi'), '18'); assert.equal(m.num(58.5, 'vi'), '58,5'); assert.equal(m.num(58.5, 'en'), '58.5');
  assert.equal(m.num(0.1 + 0.2, 'en'), '0.3'); assert.equal(m.num(m.gasVolume(3), 'vi'), '74,37');
  assert.equal(m.num(1.5 / 29, 'en', 2), '0.05'); assert.equal(m.num(16 / 29, 'vi', 2), '0,55'); assert.equal(m.num(16 / 29, 'en', 2), '0.55');
});

/* ================= 2. the drawing kit ================= */
test('draw kit: atoms are circle.atom.atom-X, molecules have the right atoms, shrinking keeps them', () => {
  const D = m.draw;
  same(count(D.mol('H2O', 100, 100)), { H: 2, O: 1 }); same(count(D.mol('CO2', 100, 100)), { C: 1, O: 2 }); same(count(D.mol('CH4', 100, 100)), { C: 1, H: 4 });
  same(count(D.mol('O2', 100, 100)), { O: 2 }); same(count(D.mol('N2', 100, 100)), { N: 2 }); same(count(D.mol('H2', 100, 100)), { H: 2 }); same(count(D.mol('C', 100, 100)), { C: 1 });
  same(count(D.molAt('CO2', 50, 50, 0.6, false)), { C: 1, O: 2 });
  assert.equal(atoms(D.ball(10, 20, 'N', false)).length, 1); assert.ok(!/<text/.test(D.ball(10, 20, 'N', false)));
  assert.throws(() => D.mol('XeF4', 0, 0));
  assert.equal(eggs(D.egg(10, 10)), 1);
  assert.equal(packetsOf(D.packets(100, 100, 'H2O', 3)), 3); assert.equal(packetsOf(D.packets(100, 100, 'H2O', 1.5)), 2);
  assert.equal(count1(D.packets(100, 100, 'H2O', 1.5), /class="packet half"/g), 1);
  assert.equal(packetsOf(D.packet(100, 100, 'H2O')), 1);
  same(readings(D.scale(100, 100, '18 g')), ['18 g']);
  same(readings(D.scale(100, 100, { vi: '24,79 g', en: '24.79 g' })), ['24.79 g']);
  const bl = balloons(D.balloon(100, 100, 'CH4')); assert.equal(bl.length, 1); assert.equal(bl[0].gas, 'CH4');
});

/* ================= 3. figures ================= */
test('hook figure: two scales reading 12 g and 56 g, no atom balls drawn', () => {
  const svg = steps.hook.figure.svg;
  same(readings(svg), ['12 g', '56 g']); assert.equal(atoms(svg).length, 0);
});

test('why: four chains with the checks between, 14 lines, a picture each; two myths, two warnings; every formula and constant is there', () => {
  same(blocks.map((b) => b.type), ['chain', 'callout', 'chain', 'check', 'callout', 'chain', 'check', 'chain', 'check', 'callout', 'callout']);
  same(chains.map((c) => c.length), [3, 3, 4, 4]);
  same(blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['myth', 'myth', 'warning', 'warning']);
  assert.equal(new Set(chains.flat().map((i) => i.svg)).size, 14, 'no picture twice');
  const all = { vi: chains.flat().map((i) => i.text.vi).join(' '), en: chains.flat().map((i) => i.text.en).join(' ') };
  ['1 mol** có **6,022 × 10²³', 'số Avogadro', 'khối lượng mol', 'g/mol', 'n = m / M', '25 °C, 1 bar', '24,79 L', 'n = V / 24,79', '18 mL', 'd(A/B) = M(A) / M(B)', 'tỉ khối', 'M ≈ 29 g/mol', 'd = M / 29'].forEach((x) => assert.ok(all.vi.includes(x), x));
  ['6.022 × 10²³', 'Avogadro constant', 'molar mass', 'n = m / M', '24.79 L', 'n = V / 24.79', 'd(A/B) = M(A) / M(B)', 'relative density', 'd = M / 29'].forEach((x) => assert.ok(all.en.includes(x), x));
  assert.match(all.vi, /n là số mol, m là số gam/); assert.match(all.vi, /V là số lít/);
  assert.equal(5 * 12, 60); assert.ok(all.vi.includes('5 tá là biết có 60 quả'));
  assert.ok(all.en.includes('H₂ (d ≈ ' + m.num(m.vsAir('H2'), 'en', 2)) && all.en.includes('CO₂ (d ≈ ' + m.num(m.vsAir('CO2'), 'en', 2)));
});

test('chain 1: a tray of 12 eggs, three packs, sacks of 3 C atoms and 2 H2O', () => {
  const c = chains[0].map((i) => i.svg);
  assert.equal(eggs(c[0]), 12); assert.equal(eggs(c[1]), 12); assert.equal(atoms(c[1]).length, 0);
  same(count(c[2]), { C: 3, H: 4, O: 2 });
  const t = words(c[1]); assert.ok(/\b12\b/.test(t) && /\b500\b/.test(t) && t.includes('6.022 × 10²³'), t);
});

test('chain 2: balances 12 g, 18 g, 56 g; M sums under H2O and CO2; 3 packets and 54 g', () => {
  const c = chains[1].map((i) => i.svg);
  same(readings(c[0]), ['C', 'H2O', 'Fe'].map((f) => m.molarMass(f) + ' g')); assert.equal(atoms(c[0]).length, 0);
  same(count(c[1]), { H: 2, O: 3, C: 1 });
  assert.ok(words(c[1]).includes('M = 2 × 1 + 16 | = 18 g/mol') && words(c[1]).includes('M = 12 + 2 × 16 | = 44 g/mol'), words(c[1]));
  assert.equal(2 * 1 + 16, m.molarMass('H2O')); assert.equal(12 + 2 * 16, m.molarMass('CO2'));
  assert.equal(packetsOf(c[2]), 3); same(readings(c[2]), [m.mass(3, 'H2O') + ' g']); assert.ok(/54 \/ 18/.test(words(c[2])) && /= 3 mol/.test(words(c[2])));
});

test('chain 3: three equal gas boxes, a 29 cm cube, three cubes for 74.37 L, a water cube 11 times smaller on a side', () => {
  const c = chains[2].map((i) => i.svg);
  assert.equal(gasBoxes(c[0]), 3); same(count(c[0]), { H: 8, O: 16, C: 4 }); assert.equal(texts(c[0]).filter((t) => t.s === '24.79 L').length, 3);
  ['25 °C', '1 bar', '24.79 L', '29 cm'].forEach((x) => assert.ok(words(c[1]).includes(x), x)); assert.equal(Math.round(Math.cbrt(m.gasVolume(1)) * 10), 29);
  assert.ok(words(c[2]).includes('n = 74.37 / 24.79 = 3 mol')); assert.equal(m.molesFromVolume(74.37), 3); assert.equal(count1(c[2], /<rect\b[^>]*width="46" height="46"/g), 3);
  const rs = rectsOf(c[3]), water = rs.find((r) => r.cls === 'water-cube'), gas = rs.filter((r) => !r.cls && r.w === r.h).sort((a, b) => b.w - a.w)[0], want = Math.cbrt(24790 / 18);
  assert.equal(water.w, water.h); assert.ok(Math.abs(gas.w / water.w - want) / want < 0.05); assert.ok(words(c[3]).includes('24.79 L') && words(c[3]).includes('18 mL'));
});

test('chain 4: flasks 32 g and 44 g; air 4 N2 + 1 O2; balloons; CH4 against O2 on a balance', () => {
  const c = chains[3].map((i) => i.svg);
  same(count(c[0]), { O: 8, C: 2 }); same(readings(c[0]), [m.molarMass('O2') + ' g', m.molarMass('CO2') + ' g']); assert.ok(words(c[0]).includes('44 / 32 = 1.375')); assert.equal(m.relDensity('CO2', 'O2'), 1.375);
  same(count(c[1]), { N: 8, O: 2 }); assert.ok(/29 g\/mol/.test(words(c[1]))); assert.ok(Math.abs((4 * 28 + 32) / 5 - 29) < 0.5);
  const b = balloons(c[2]), by = (g) => b.find((x) => x.gas === g); same(b.map((x) => x.gas).sort(), ['CH4', 'CO2', 'H2']);
  b.forEach((x) => assert.equal(x.cy < by('CO2').cy, m.floatOf(x.gas) === 'up', x.gas)); ['M = 2', 'M = 16', 'M = 44'].forEach((s) => assert.ok(words(c[2]).includes(s), s));
  same(count(c[3], null, 200), { C: 1, H: 4 }); same(count(c[3], 200, null), { O: 2 });
  const A = atoms(c[3]), y = (el) => A.filter((a) => a.el === el).map((a) => a.y).reduce((s, v, _, l) => s + v / l.length, 0); assert.ok(y('O') > y('C'), 'the O2 pan is lower');
  ['5 atoms', 'CH₄: ' + m.molarMass('CH4') + ' amu', '2 atoms', 'O₂: ' + m.molarMass('O2') + ' amu'].forEach((s) => assert.ok(words(c[3]).includes(s), s));
});

test('summary map: a packet reading 18 g, H2 above CO2, all formulas', () => {
  const map = steps.summary.figure.svg, b = balloons(map);
  assert.equal(packetsOf(map), 1); same(readings(map), ['18 g']); assert.equal(atoms(map).length, 0);
  assert.ok(b.find((x) => x.gas === 'H2').cy < b.find((x) => x.gas === 'CO2').cy);
  ['24.79 L', 'n = V / 24.79', 'n = m / M', '6.022 × 10²³', 'M(A) / M(B)', 'd = M / 29'].forEach((s) => assert.ok(words(map).includes(s), s));
  assert.equal(steps.summary.keyPoints.length, 5);
});

test('apply figure: butane M = 58; the well shows only a question mark, no CO2, no candle', () => {
  const svg = steps.apply.figure.svg, t = words(svg);
  assert.ok(t.includes('C₄H₁₀: M = 58') && t.includes('Deep well') && t.includes('?'), t); assert.equal(m.molarMass('C4H10'), 58); assert.equal(atoms(svg).length, 0);
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(svg + steps.apply.figure.alt[l] + steps.apply.intro[l], /CO₂|M = 44|carbon dioxide|candle|nến/i));
});

/* ================= 4. answers ================= */
const checkAt = (i) => blocks[i].question;
test('c-o2-mass: 34 g = M(H2O2); wrong options are 17 g (subscripts dropped) and 18 g (water)', () => {
  const q = checkAt(3);
  assert.equal(q.id, 'c-o2-mass');
  assert.equal(m.molarMass('H2O2'), 2 * 1 + 2 * 16);
  assert.equal(correctOf(q).text.en, m.mass(1, 'H2O2') + ' g'); assert.equal(correctOf(q).text.vi, '34 g');
  same(q.options.filter((o) => !o.correct).map((o) => o.text.en), [(m.MASS.H + m.MASS.O) + ' g', m.mass(1, 'H2O') + ' g']);
  assert.ok(correctOf(q).feedback.en.includes('2 × 1 + 2 × 16 = 34'));
  assert.ok(q.prompt.en.includes('H₂O₂') && q.prompt.en.includes('H = 1, O = 16'));
});

test('c-n2-volume: 123.95 L = 5 x 24.79, the 24.79 L and 140 (mass) mistakes are the wrong options', () => {
  const q = checkAt(6);
  assert.equal(q.id, 'c-n2-volume');
  assert.equal(m.gasVolume(5), 123.95); assert.equal(5 * m.molarMass('N2'), 140);
  assert.ok(q.prompt.en.includes('5 mol') && q.prompt.en.includes('25 °C, 1 bar'));
  same(q.options.map((o) => [o.text.vi, o.text.en]), [['123,95 L', '123.95 L'], ['24,79 L', '24.79 L'], ['140 L', '140 L']]);
  assert.equal(correctOf(q), q.options[0]);
});

test('c-ch4-air: acetylene is lighter, d = 26 / 29 = 0.90; the heavier options are wrong (4 atoms, or 29 / 26 upside down)', () => {
  const q = checkAt(8);
  assert.equal(q.id, 'c-ch4-air');
  assert.equal(m.molarMass('C2H2'), 26); assert.ok(q.prompt.en.includes('C₂H₂ (M = 26 g/mol)'));
  assert.ok(!m.SUBSTANCES.some((s) => s.id === 'C2H2'), 'not in the widget');
  const ok = correctOf(q);
  assert.equal((m.molarMass('C2H2') / 29).toFixed(2), '0.90'); assert.equal((29 / 26).toFixed(2), '1.12');
  assert.ok(/^Lighter/.test(ok.text.en) && ok.text.en.includes('26 / 29 ≈ 0.90'), ok.text.en);
  assert.ok(m.vsAir('C2H2') < 1); assert.equal(m.floatOf('C2H2'), 'up');
  const wrong = q.options.filter((o) => !o.correct);
  wrong.forEach((o) => assert.ok(/^Heavier/.test(o.text.en), o.text.en));
  assert.ok(wrong.some((o) => o.text.en.includes('29 / 26 ≈ 1.12')));
  const n = m.parse('C2H2'); assert.equal(n.C + n.H, 4); assert.ok(wrong.some((o) => o.text.en.includes('4 atoms')));
});

test('p-units: a classify question with mass / moles / gas volume buckets; each item goes where its unit says', () => {
  const q = practiceOf('p-units');
  assert.equal(q.type, 'classify');
  assert.equal(q.buckets.length, 3);
  assert.equal(new Set(q.buckets.map((b) => b.id)).size, 3);
  q.buckets.forEach((b) => assert.ok(b.label.vi && b.label.en));
  const ids = q.buckets.map((b) => b.id);
  assert.equal(ids.indexOf(q.items.find((i) => /\bg of\b/.test(i.text.en)).bucket), 0);
  assert.equal(ids.indexOf(q.items.find((i) => /\bmol of\b/.test(i.text.en)).bucket), 1);
  assert.equal(ids.indexOf(q.items.find((i) => /\bL of\b/.test(i.text.en)).bucket), 2);
  q.items.forEach((it) => {
    assert.ok(ids.includes(it.bucket), it.text.en);
    assert.ok(it.text.vi && it.text.en && it.feedback.vi && it.feedback.en, it.text.en);
    const unit = /^[\d.]+ (g|mol|L) /.exec(it.text.en);
    assert.ok(unit, it.text.en);
    assert.equal(ids.indexOf(it.bucket), { g: 0, mol: 1, L: 2 }[unit[1]], it.text.en);
  });
  ids.forEach((id) => assert.ok(q.items.some((i) => i.bucket === id), id));
  assert.equal(m.moles(12, 'C'), 1); assert.equal(m.moles(56, 'Fe'), 1); assert.equal(m.molesFromVolume(24.79), 1);
  assert.ok(q.items.length >= 6);
});

test('p-moles-co2: numeric 2 = moles(88, CO2); common errors are real mistakes and differ from the answer', () => {
  const q = practiceOf('p-moles-co2');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, m.moles(88, 'CO2')); assert.equal(q.answer, 2);
  assert.ok(q.tolerance >= 0 && q.tolerance < 0.5);
  assert.ok(q.unit.vi && q.unit.en);
  const vals = q.commonErrors.map((e) => e.value);
  vals.forEach((v) => assert.notEqual(v, q.answer));
  assert.ok(vals.includes(88 * 44), 'm x M');
  assert.ok(vals.some((v) => Math.abs(v - 44 / 88) < 1e-6), 'M / m');
  assert.ok(vals.some((v) => Math.abs(v - 88 / 28) < 1e-5), 'M(CO2) taken as 12 + 16');
  q.commonErrors.forEach((e) => assert.ok(e.feedback.vi && e.feedback.en));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en && q.explain.vi && q.explain.en);
  assert.ok(q.explain.en.includes('= 2 mol'));
});

test('p-particles: numeric 0.5 = 3.011e23 / 6.022e23; common errors differ from the answer', () => {
  const q = practiceOf('p-particles');
  assert.equal(q.type, 'numeric');
  close(q.answer, 3.011e23 / m.NA, 1e-9); assert.equal(q.answer, 0.5);
  assert.ok(q.prompt.en.includes('3.011 × 10²³'));
  const vals = q.commonErrors.map((e) => e.value);
  vals.forEach((v) => assert.notEqual(v, q.answer));
  assert.ok(vals.includes(1 / q.answer), 'upside down');
  assert.ok(vals.includes(m.mass(0.5, 'O2')), '0.5 x 32 = 16 g, the mass');
  q.commonErrors.forEach((e) => assert.ok(e.feedback.vi && e.feedback.en));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en && q.explain.en.includes('0.5 mol'));
  q.commonErrors.concat({ feedback: q.wrongFeedback }).forEach((e) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(e.feedback[l], /0[,.]5|một nửa|\bhalf\b/i, 'a hint must not give the answer')));
});

test('p-steps: order question, four steps, the last one is V = 2.5 x 24.79 = 61.975 L from 40 g of CH4', () => {
  const q = practiceOf('p-steps');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 4);
  q.items.forEach((it) => assert.ok(it.text.vi && it.text.en));
  const en = q.items.map((i) => i.text.en);
  same(m.parse('CH4'), { C: 1, H: 4 }); assert.ok(/CH₄: 1 C atom and 4 H atoms/.test(en[0]));
  assert.ok(/M\(CH₄\) = 12 \+ 4 × 1 = 16/.test(en[1])); assert.equal(m.molarMass('CH4'), 12 + 4 * 1);
  assert.ok(/n = 40 \/ 16 = 2\.5 mol/.test(en[2])); assert.equal(m.moles(40, 'CH4'), 2.5);
  assert.ok(/2\.5 × 24\.79 = 61\.975 L/.test(en[3]), en[3]); assert.equal(m.gasVolume(2.5), 61.975);
  assert.ok(q.prompt.en.includes('40 g') && q.prompt.en.includes('25 °C, 1 bar'));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-liquid-error: the gas volume is right, the liquid volume is wrong (4.6 g of ethanol is about 6 mL)', () => {
  const q = practiceOf('p-liquid-error');
  assert.equal(m.gasVolume(0.1), 2.479); assert.ok(m.isGas('CH4'));
  assert.equal(q.prompt.en.split('2.479 L').length, 3, 'the same volume is claimed twice'); assert.equal(q.prompt.en.split('0.1 mol').length, 3);
  assert.equal(m.molarMass('C2H5OH'.replace('5OH', '6O')), 46);
  assert.equal(Math.round(0.1 * 46 / 0.789), 6); assert.equal(m.round(0.1 * 46), 4.6);
  assert.match(correctOf(q).text.en, /liquid alcohol/); assert.ok(correctOf(q).feedback.en.includes('4.6 g') && correctOf(q).feedback.en.includes('6 mL'));
  assert.equal(q.options.filter((o) => /liquid/.test(o.text.en)).length, 1);
});

test('p-swap: 192 g is 6 mol of S but 3 mol of Cu, so half as many atoms', () => {
  const q = practiceOf('p-swap');
  assert.ok(q.prompt.en.includes('192 g of sulfur (S = 32)') && q.prompt.en.includes('192 g of copper (Cu = 64)'));
  assert.equal(m.moles(192, 'S'), 6); assert.equal(m.moles(192, 64), 3); assert.equal(m.moles(192, 64) / m.moles(192, 'S'), 0.5);
  assert.equal(correctOf(q).text.en, 'Half as many');
  assert.ok(correctOf(q).feedback.en.includes('6 mol becomes 3 mol'));
  same(q.options.filter((o) => !o.correct).map((o) => o.text.en), ['The same number', 'Twice as many']);
});

test('p-same-volume: equal volumes hold equal moles, 7 g of N2 against 11 g of CO2', () => {
  const q = practiceOf('p-same-volume');
  assert.equal(m.reading('N2', 1).V, m.reading('CO2', 1).V);
  assert.equal(m.moles(7, 'N2'), 0.25); assert.equal(m.mass(m.moles(7, 'N2'), 'CO2'), 11);
  assert.ok(q.prompt.en.includes('7 g of N₂ (M = 28)') && q.prompt.en.includes('CO₂ (M = 44)'));
  assert.equal(correctOf(q).text.en, '11 g');
  close(7 * 28 / 44, 4.45, 0.01); same(q.options.filter((o) => !o.correct).map((o) => o.text.en), ['7 g', '4.5 g']);
});

test('a-gas-leak: butane d = 58 / 29 = 2, collects near floor when first leaking, no switches, go outside, tell adult', () => {
  const q = applyOf('a-gas-leak');
  assert.equal(m.molarMass('C4H10'), 58);
  assert.equal(m.vsAir(58), 2); assert.equal(m.floatOf('C4H10'), 'down');
  const ok = correctOf(q);
  assert.match(ok.text.en, /near the floor$/); assert.ok(q.explain.en.includes('58 / 29 = 2'));
  assert.ok(q.options.some((o) => !o.correct && /near the ceiling$/.test(o.text.en)));
  assert.ok(q.prompt.en.includes('58'));
  [[/switch/i, /công tắc/], [/do not light/i, /không châm lửa/], [/outside/i, /ra ngoài/], [/adult/i, /người lớn/], [/phone only from outside/i, /chỉ gọi điện khi đã ở ngoài/]].forEach(([en, vi]) => { assert.match(q.explain.en, en); assert.match(q.explain.vi, vi); });
});

test('a-well: heavy CO2 may lie at the bottom; nobody goes down, a candle proves nothing, only rescuers with a detector and breathing gear', () => {
  const q = applyOf('a-well'), ok = correctOf(q);
  assert.ok(/CO₂/.test(ok.text.en) && /heavy/i.test(ok.text.en) && /dangerous/i.test(ok.text.en), ok.text.en);
  assert.ok(ok.feedback.en.includes('1.52')); close(m.vsAir('CO2'), 1.52, 0.005); assert.equal(m.floatOf('CO2'), 'down');
  assert.doesNotMatch(q.prompt.en + q.prompt.vi, /CO₂|nến|candle|nặng|heavy|danger|nguy hiểm/i, 'the stem must not answer itself');
  const candle = q.options.find((o) => /candle/.test(o.text.en));
  assert.ok(candle && !candle.correct && /proves nothing/.test(candle.feedback.en) && /không chứng minh/.test(candle.feedback.vi));
  [/Nobody/, /not to save someone/, /114/, /gas detector/, /breathing equipment/, /adult/].forEach((re) => assert.match(q.explain.en, re));
  [/Không ai/, /dù để cứu người/, /114/, /máy đo khí/, /thiết bị thở/, /người lớn/].forEach((re) => assert.match(q.explain.vi, re));
  assert.doesNotMatch(JSON.stringify([q, steps.apply.intro, steps.apply.figure.alt]), /\balone\b|một mình|tự xuống|by yourself/i, 'going with others must not look allowed');
});

test('a-co2-mass: numeric 8.8 = mass(molesFromVolume(4.958), CO2), tolerance 0.01; errors are the mole count and V x M', () => {
  const q = applyOf('a-co2-mass');
  assert.equal(q.type, 'numeric');
  close(q.answer, m.mass(m.molesFromVolume(4.958), 'CO2'), 1e-9); assert.equal(q.answer, 8.8);
  assert.equal(q.tolerance, 0.01);
  assert.ok(q.prompt.en.includes('4.958 L'));
  const vals = q.commonErrors.map((e) => e.value);
  vals.forEach((v) => assert.ok(Math.abs(v - q.answer) > q.tolerance, 'error ' + v + ' must not pass as correct'));
  assert.ok(vals.includes(m.molesFromVolume(4.958)), 'the 0.2 mol stop');
  assert.ok(vals.some((v) => Math.abs(v - 4.958 * 44) < 1e-6), 'V x M');
  q.commonErrors.forEach((e) => assert.ok(e.feedback.vi && e.feedback.en));
  assert.ok(q.explain.en.includes('8.8 g') && q.explain.en.includes('0.2 mol'));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('a-water-mol: 2 H2 + O2 -> 2 H2O, 4 g + 32 g = 36 g = 2 mol H2O (no mass lost)', () => {
  const q = applyOf('a-water-mol');
  assert.equal(q.kind, 'connect');
  assert.equal(m.mass(2, 'H2'), 4); assert.equal(m.mass(1, 'O2'), 32); assert.equal(m.mass(2, 'H2O'), 36);
  assert.equal(m.mass(2, 'H2') + m.mass(1, 'O2'), m.mass(2, 'H2O'), 'mass is conserved');
  const ok = correctOf(q);
  assert.equal(ok.text.en, '36 g'); assert.ok(ok.feedback.en.includes('2 × 18 = 36'));
  assert.doesNotMatch(q.figure.svg + q.figure.alt.vi + q.figure.alt.en, /36|18 g/, 'the figure must not give the answer');
  assert.ok(q.options.some((o) => !o.correct && /^18 g/.test(o.text.en)));
  assert.ok(q.options.some((o) => !o.correct && /^54 g/.test(o.text.en)));
  assert.equal(m.mass(3, 'H2O'), 54, '2 + 1 = 3 mol of water would be 54 g');
});

test('a-nh3: one molecule is 17 amu, 1 mol is 17 g, 1000 mol are 17 kg', () => {
  const q = applyOf('a-nh3');
  assert.equal(q.kind, 'connect');
  assert.equal(m.molarMass('NH3'), 14 + 3); assert.equal(m.mass(1000, 'NH3') / 1000, 17);
  assert.ok(q.prompt.en.includes('17 amu') && q.prompt.en.includes('1,000 mol'));
  assert.equal(correctOf(q).text.en, '17 kg');
  same(q.options.filter((o) => !o.correct).map((o) => o.text.en), ['17 g', '1 kg']);
});

/* ================= 5. cards, tasks, safety ================= */
test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []); assert.equal(lesson.version, 8);
  same(steps.explore.tasks.map((t) => [t.id, t.auto]), [['one-mol', true], ['double', true], ['gas', true], ['balloon', true]]);
  same(steps.review.cards.map((c) => c.id), ['what-mol', 'avogadro', 'molar-mass', 'n-from-mass', 'same-mass-myth', 'molar-volume', 'liquid-myth', 'rel-density', 'atoms-myth']);
  assert.equal(Object.keys(Q).length, 15); same(steps.summary.links.map((l) => l.lesson), ['c7-molecules', 'c8-reactions']); assert.equal(lesson.videos.length, 4);
  assert.equal(Object.values(Q).filter((q) => q.figure && isPhoto(q.figure.svg)).length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(steps.hook.reveal[l]) <= 60); steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
});

test('review cards: numbers agree with the model', () => {
  const by = (id) => steps.review.cards.find((c) => c.id === id).back.en;
  assert.ok(by('n-from-mass').includes('72 / 18 = 4 mol')); assert.equal(m.moles(72, 'H2O'), 4);
  assert.ok(by('molar-mass').includes('23 + 35.5 = 58.5')); assert.equal(m.molarMass('NaCl'), 58.5);
  ['24.79', '25 °C', '1 bar'].forEach((s) => assert.ok(by('molar-volume').includes(s))); assert.ok(by('avogadro').includes('6.022 × 10²³'));
  assert.ok(by('same-mass-myth').includes('12 g') && by('same-mass-myth').includes('56 g') && by('liquid-myth').includes('18 mL'));
  assert.ok(by('atoms-myth').includes('M(CH₄) = 16') && by('atoms-myth').includes('M(O₂) = 32') && by('rel-density').includes('M(A) / 29'));
});

test('safety: H2 and CH4 balloons are drawings only; gas smell: no flame, no switch, outside, adult; mission with a parent', () => {
  const w = blocks.filter((b) => b.kind === 'warning').map((b) => b.text), vi = w.map((t) => t.vi).join(' '), en = w.map((t) => t.en).join(' ');
  [/H₂ and CH₄ balloons are drawings only: never make them/, /explode/, /light nothing/, /touch no switch/, /outside/, /adult at once/].forEach((re) => assert.match(en, re));
  [/tuyệt đối không làm thật/, /rất dễ cháy nổ/, /không châm lửa/, /không bật hay tắt công tắc điện/, /ra ngoài/, /người lớn/].forEach((re) => assert.match(vi, re));
  same(m.GAMES.balloon.list.filter((c) => c.fire).map((c) => c.id), ['H2', 'CH4']);
  assert.match(steps.apply.mission.en, /parent.*18 g.*58\.5 g/); assert.match(steps.apply.mission.vi, /bố mẹ/); assert.equal(m.mass(1, 'NaCl'), 58.5);
});

/* ================= 6. the widget, played with real presses ================= */
const OK = { count: [0, 2, 2, 1, 1, 0], mass: [1, 0, 0, 2, 2, 1], gas: [2, 0, 0, 1, 1, 2], balloon: [0, 1, 1, 2, 2, 0] }, NAMES = Object.keys(OK);
const TASK = { count: 'one-mol', mass: 'double', gas: 'gas', balloon: 'balloon' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('games: right places follow from the numbers the child reads; same numbers in both languages', () => {
  const n = (s) => H.numbersIn(s.replace(/\u00a0/g, ' ').replace(/[₀-₉]/g, ''));
  const cmp = (a, b) => (Math.abs(a - b) < 1e-9 ? 'same' : a > b ? 'a' : 'b');
  NAMES.forEach((g) => m.GAMES[g].list.forEach((c, i) => {
    assert.equal(c.order.indexOf(c.result), OK[g][i], g + ' ' + c.id); assert.equal(new Set(c.order).size, 3); same(n(c.say.vi), n(c.say.en), c.id);
    assert.doesNotMatch(c.say.en + c.why.en, /\d,\d/); assert.doesNotMatch(c.say.vi + c.why.vi, /\d\.\d/);
  }));
  const M = { '1 mol water': 18, sugar: 12 * 12 + 22 + 11 * 16 }; assert.equal(M.sugar, 342); assert.equal(342 / 18, 19);
  const count = { 'water-sugar': [1, 1], 'coal-iron': [48 / 12, 56 / 56], 'iron-water': [1, 1.5], 'one-each': [12 / 12, 18 / 18], 'four-three': [4, 3], 'gold-water': [197 / 197, 54 / 18] };
  m.GAMES.count.list.forEach((c) => { same([c.a.n, c.b.n], count[c.id], c.id); assert.equal(c.result, cmp(...count[c.id])); });
  const mass = { 'iron-water': [56, 18], 'water-stone': [4 * 18, 100], 'methane-coal': [3 * 16, 4 * 12], 'water-iron': [3 * 18, 56], 'sulfur-oxygen': [32, 2 * 16], 'iron-iron': [1.5 * 56, 56] };
  m.GAMES.mass.list.forEach((c) => { same([c.a.n * c.a.M, c.b.n * c.b.M], mass[c.id], c.id); assert.equal(c.result, cmp(...mass[c.id])); });
  const room = { 'light-heavy': [24.79, 24.79], 'liquid-gas': [0.018, 24.79], 'three-one': [3 * 24.79, 24.79], grams: [28 / m.molarMass('N2') * 24.79, 32 / m.molarMass('O2') * 24.79], packets: [44 / m.molarMass('CO2') * 24.79, 48 / m.molarMass('CH4') * 24.79], hot: [Math.round(24.79 * 373 / 298), 24.79] };
  m.GAMES.gas.list.forEach((c) => { close(c.a.V, room[c.id][0], 1e-9, c.id); close(c.b.V, room[c.id][1], 1e-9, c.id); assert.equal(c.result, cmp(...room[c.id])); });
  m.GAMES.balloon.list.forEach((c) => { if (c.id !== 'air') assert.equal(c.M, m.molarMass(c.id)); assert.equal(c.result, m.floatOf(c.M), c.id); assert.match(c.say.vi, /chênh 1.g thì coi như bằng/); });
});
test('games: nothing done and no result before the guess', () => {
  NAMES.forEach((g) => { const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?( g)?</); assert.doesNotMatch(w.svg(), /class="room"|10²³|data-float="(up|down|about)"/); if (g === 'count') assert.equal(packetsOf(w.svg()), 0); if (g === 'mass') same(readings(w.svg()), ['? g', '? g']); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []); });
});
test('games: doing what the task texts say completes them', () => {
  steps.explore.tasks.forEach((t) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); });
  NAMES.forEach((g, k) => { const w = open(g), task = steps.explore.tasks[k];
    assert.equal(task.id, TASK[g]); assert.ok(task.text.vi.includes('**' + m.GAMES[g].tab.vi + '**') && task.text.en.includes('**' + m.GAMES[g].tab.en + '**'), g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]); });
});
test('games: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  NAMES.forEach((g) => { const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]); });
});
test('games: pressing without thinking finishes nothing', () => {
  NAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    m.GAMES[g].list[0].order.forEach((k) => { const w = open(g); m.GAMES[g].list.forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  NAMES.forEach((g) => assert.ok(most(OK[g], 3) < m.NEED, g)); assert.equal(new Set(NAMES.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('count'); const before = w.buttons();
  NAMES.forEach((g) => { press(w, 'mode', g); m.GAMES[g].list.forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg(), t = words(svg);
    if (g === 'count') { assert.equal(packetsOf(svg), Math.ceil(c.a.n) + Math.ceil(c.b.n), c.id); [c.a, c.b].forEach((s) => assert.ok(t.includes(m.sci(s.n, 'en')))); }
    if (g === 'mass') same(readings(svg), [c.a, c.b].map((s) => m.num(s.n * s.M, 'en') + ' g'));
    if (g === 'gas') { const r = tagsOf(svg, /<rect class="room"[^>]*>/g).map((x) => Number(attr(x, 'width'))); assert.equal(r.length, 2); close(Math.pow(r[0] / r[1], 3) / (c.a.V / c.b.V), 1, 0.05, c.id); }
    if (g === 'balloon') { assert.ok(svg.includes('data-float="' + c.result + '"')); assert.equal(/tuyệt đối không làm bóng thật/.test(w.says('vi')), !!c.fire, c.id); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('mass', (s) => s.replace('lock[id] = true;', '')); OK.mass.forEach((_, i) => { press(w, 'mass-case', i); [0, 1, 2].forEach((p) => press(w, 'mass-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [], nb = (s) => s.replace(/\u00a0/g, ' ');
  NAMES.forEach((g) => OK[g].forEach((p, i) => { const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap(); }));
  return out;
}
/* mol, amu, bar are written the same in both languages, like cm; the shared rule does not list them, so they are measured in capitals (same length).
 * The scale display is drawn twice (.vi/.en) without a bi-svg group and css hides one copy: only the Vietnamese copy is measured here. */
const units = (svg) => svg.replace(/<text class="reading en"[^>]*>[^<]*<\/text>/g, '').replace(/class="reading vi"([^>]*>)([^<]*)</g, (_, a, t) => 'class="reading"' + a + t.replace(',', '0') + '<')
  .replace(/>([^<]*)</g, (_, t) => '>' + t.replace(/(?<!\p{L})(mol|amu|bar)(?!\p{L})/gu, (u) => u.toUpperCase()) + '<');
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const own = H.allSvgs(steps).filter((f) => !isPhoto(f[1])); assert.ok(own.length >= 23, 'figures ' + own.length);
  own.forEach((f) => H.checkRule91Svg(units(f[1]), f[0]));
  states().forEach((s, i) => H.checkRule91Svg(units(s.svg), 'widget state ' + i));
});

/* ================= 7. words ================= */
/* The shared number reader takes "2,479" for two thousand; in this lesson every Vietnamese comma is a decimal one, so a 0 is added after three decimals. */
const long = (o) => JSON.parse(JSON.stringify(o), (k, v) => (typeof v !== 'string' || v.startsWith('<svg') ? v : k === 'vi' ? v.replace(/(\d,\d{3})(?!\d)/g, (x) => x + '0') : k === 'en' ? v.replace(/(\d\.\d{3})(?!\d)/g, (x) => x + '0') : v));
test('right places, balance, limits, nothing seen before its question', () => {
  const L = long(lesson);
  H.checkQuestions(L, { 'c-o2-mass': 0, 'c-n2-volume': 0, 'c-ch4-air': 0, 'p-liquid-error': 0, 'p-swap': 0, 'p-same-volume': 0, 'a-gas-leak': 0, 'a-well': 0, 'a-water-mol': 0, 'a-nh3': 0 });
  H.checkBalance(lesson); /* named coincidences: H = 1 and O = 16 are atomic masses, not a result; "= 2" is the start of "2 × 1 + 16", d and M(H₂) = 2, never "2 mol" (checked below) */
  H.checkSeenBefore(L, long(states()), 'c-n2-volume', null, /c-o2-mass: data 1, 16 already|p-moles-co2: "2" already in (chain [23]|key point 5)$/);
  const before = H.plain(states().map((s) => s.vi + s.en).join(' ') + JSON.stringify([steps.hook, steps.explore, blocks.filter((b) => !b.question), steps.summary], (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v)));
  [/h₂o₂/, /(?<![\d.])5 mol/, /c₂h₂/, /2\.479/, /(?<![\d.])192(?!\d)/, /(?<![\d.])7 g/, /(?<![\d.])40 g/, /giếng|\bwell\b/, /nh₃/, /butan/, /(?<![\d.])2 mol/, /0\.5 mol/, /(?<![\d.])(36|11|34|8\.8) g/].forEach((re) => assert.doesNotMatch(before, re));
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].type === 'mcq').forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
});
test('no-break spaces in Vietnamese: between a number and its unit, inside long numbers', () => {
  const src = JSON.stringify(H.readLesson().steps, (k, v) => (k === 'svg' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (?:(?:g\/mol|kg|g|mL|L|mol|amu|bar|cm|°C)(?![\p{L}\d])|\d{3}(?!\d))/u); assert.equal(hit && hit[0], null);
});
