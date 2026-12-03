/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the c8-mole lesson.
 * No Vietnamese wording is checked here: blocks are found by position/structure, numbers come from the SVG text, from `en`, or from the model. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['c8-mole'] });
const m = KL.widgets['c8-mole/mole-scale'].model;
const lesson = KL.lessons['c8-mole'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const plain = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' != ' + b);
const checkAt = (i) => { assert.equal(blocks[i].type, 'check', 'block ' + i + ' is a check'); return blocks[i].question; };
const chainAt = (i) => { assert.equal(blocks[i].type, 'chain', 'block ' + i + ' is a chain'); return blocks[i]; };
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const allChecks = () => blocks.filter((b) => b.type === 'check').map((b) => b.question);
const correctOf = (q) => q.options.find((o) => o.correct);
const COUNTED = () => ({ ok: true });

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
const pic = (b, i) => b.items[i].svg;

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
  same(m.GASES, ['H2', 'CH4', 'N2', 'O2', 'CO2']); same(m.AMOUNTS, [0.5, 1, 2, 3]);
  ['NaCl', 'CaCO3'].forEach((id) => assert.equal(m.substance(id).particle, 'unit', id));
  ['C', 'Fe'].forEach((id) => assert.equal(m.substance(id).particle, 'atom', id));
  ['H2O', 'H2', 'CH4', 'N2', 'O2', 'CO2'].forEach((id) => assert.equal(m.substance(id).particle, 'molecule', id));
  assert.equal(m.substance('H2O').state, 'liquid');
  ['C', 'Fe', 'NaCl', 'CaCO3'].forEach((id) => assert.equal(m.substance(id).state, 'solid', id));
  m.GASES.forEach((id) => assert.equal(m.substance(id).state, 'gas', id));
  assert.equal(m.substance('gold'), null); assert.equal(m.substance(undefined), null);
  // flammable gases are exactly H2 and CH4
  same(m.GASES.filter((id) => m.substance(id).flammable), ['H2', 'CH4']);
  m.SUBSTANCES.filter((s) => !m.GASES.includes(s.id)).forEach((s) => assert.ok(!s.flammable, s.id));
});

test('isGas: the five gases, nothing else', () => {
  m.GASES.forEach((id) => assert.equal(m.isGas(id), true, id));
  ['C', 'H2O', 'Fe', 'NaCl', 'CaCO3', 'gold', undefined].forEach((id) => assert.equal(m.isGas(id), false, String(id)));
});

test('moles / mass: n = m / M and m = n x M, formula or number accepted, round trips', () => {
  assert.equal(m.moles(36, 'H2O'), 2); assert.equal(m.moles(88, 'CO2'), 2); assert.equal(m.moles(12, 'C'), 1); assert.equal(m.moles(56, 'Fe'), 1);
  assert.equal(m.moles(18, 18), 1); assert.equal(m.moles(9, 'H2O'), 0.5); assert.equal(m.moles(64, 'O2'), 2); assert.equal(m.moles(0, 'O2'), 0);
  assert.equal(m.mass(2, 'H2O'), 36); assert.equal(m.mass(0.5, 'O2'), 16); assert.equal(m.mass(1, 'NaCl'), 58.5); assert.equal(m.mass(0.2, 'CO2'), 8.8);
  assert.equal(m.mass(3, 56), 168);
  [0, -1, NaN].forEach((M) => assert.ok(Number.isNaN(m.moles(10, M)), 'M = ' + M));
  m.SUBSTANCES.forEach((s) => [0.5, 1, 2, 3, 36, 88].forEach((x) => {
    close(m.mass(m.moles(x, s.id), s.id), x, 1e-3, s.id + ' mass(moles(' + x + '))');
    close(m.moles(m.mass(x, s.id), s.id), x, 1e-3, s.id + ' moles(mass(' + x + '))');
  }));
});

test('particles: n x 6.022e23; particles23 is the factor before 10^23; sci writes it with a decimal comma (vi) or point (en)', () => {
  close(m.particles(1), 6.022e23, 1e9); close(m.particles(2), 1.2044e24, 1e10); close(m.particles(0.5), 3.011e23, 1e9); assert.equal(m.particles(0), 0);
  assert.equal(m.particles23(1), 6.022); assert.equal(m.particles23(2), 12.044); assert.equal(m.particles23(0.5), 3.011); assert.equal(m.particles23(3), 18.066);
  m.AMOUNTS.forEach((n) => close(m.particles(n) / 1e23, m.particles23(n), 1e-9, String(n)));
  assert.equal(m.sci(1, 'en'), '6.022 × 10²³'); assert.equal(m.sci(1, 'vi'), '6,022 × 10²³'); assert.equal(m.sci(2, 'vi'), '12,044 × 10²³'); assert.equal(m.sci(0.5, 'en'), '3.011 × 10²³');
});

test('gasVolume / molesFromVolume: V = n x 24.79 and back', () => {
  assert.equal(m.gasVolume(1), 24.79); assert.equal(m.gasVolume(2), 49.58); assert.equal(m.gasVolume(0.5), 12.395); assert.equal(m.gasVolume(3), 74.37); assert.equal(m.gasVolume(0), 0);
  assert.equal(m.molesFromVolume(24.79), 1); assert.equal(m.molesFromVolume(49.58), 2); assert.equal(m.molesFromVolume(4.958), 0.2); assert.equal(m.molesFromVolume(12.395), 0.5);
  [0, 0.2, 0.5, 1, 2, 3, 10, 123.4].forEach((n) => close(m.molesFromVolume(m.gasVolume(n)), n, 1e-5, 'round trip ' + n));
  [1, 2, 24.79, 100].forEach((V) => close(m.gasVolume(m.molesFromVolume(V)), V, 1e-4, 'round trip V ' + V));
});

test('relDensity / vsAir: d = M(A) / M(B) and M / 29', () => {
  assert.equal(m.relDensity('CO2', 'O2'), 1.375); assert.equal(m.relDensity('O2', 'CO2'), 0.727273); assert.equal(m.relDensity('CO2', 'CO2'), 1);
  assert.equal(m.relDensity(58, 29), 2); assert.equal(m.relDensity('CH4', 16), 1); assert.equal(m.relDensity('H2', 'O2'), 0.0625);
  assert.equal(m.vsAir('C4H10'), 2); assert.equal(m.vsAir(58), 2); assert.equal(m.vsAir(29), 1);
  close(m.vsAir('CH4'), 0.55, 0.005); close(m.vsAir('H2'), 0.07, 0.005); close(m.vsAir('CO2'), 1.52, 0.005); close(m.vsAir('O2'), 1.1, 0.005); close(m.vsAir('N2'), 0.97, 0.005);
  m.GASES.forEach((g) => close(m.relDensity(g, 29), m.vsAir(g), 1e-9, g));
  m.GASES.forEach((g) => m.GASES.forEach((h) => close(m.relDensity(g, h) * m.relDensity(h, g), 1, 1e-4, g + h)));
});

test('floatOf: up below air, down above, about when |d - 1| < 0.05', () => {
  same(m.GASES.map((g) => [g, m.floatOf(g)]), [['H2', 'up'], ['CH4', 'up'], ['N2', 'about'], ['O2', 'down'], ['CO2', 'down']]);
  assert.equal(m.floatOf(29), 'about'); assert.equal(m.floatOf(28), 'about'); assert.equal(m.floatOf(30), 'about');
  assert.equal(m.floatOf(27.5), 'up'); assert.equal(m.floatOf(30.5), 'down'); assert.equal(m.floatOf(58), 'down'); assert.equal(m.floatOf(2), 'up');
  assert.equal(m.floatOf('C4H10'), 'down'); assert.equal(m.floatOf('NH3'), 'up');
  // the rule: the boundary is 5 % of the air value either side
  assert.equal(m.floatOf(29 * 0.96), 'about'); assert.equal(m.floatOf(29 * 1.04), 'about'); assert.equal(m.floatOf(29 * 0.94), 'up'); assert.equal(m.floatOf(29 * 1.06), 'down');
});

test('reading(id, n): everything the scale shows; V is null for liquids and solids; unknown id is null', () => {
  const r = m.reading('H2O', 2);
  assert.equal(r.id, 'H2O'); assert.equal(r.formula, 'H₂O'); assert.equal(r.state, 'liquid'); assert.equal(r.particle, 'molecule');
  assert.equal(r.n, 2); assert.equal(r.M, 18); assert.equal(r.m, 36); assert.equal(r.p23, 12.044); assert.equal(r.V, null);
  const g = m.reading('CO2', 0.5);
  assert.equal(g.M, 44); assert.equal(g.m, 22); assert.equal(g.p23, 3.011); assert.equal(g.V, 12.395); assert.equal(g.state, 'gas');
  m.SUBSTANCES.forEach((s) => m.AMOUNTS.forEach((n) => {
    const x = m.reading(s.id, n);
    assert.equal(x.M, m.molarMass(s.id)); assert.equal(x.m, m.mass(n, s.id)); assert.equal(x.p23, m.particles23(n));
    assert.equal(x.particle, s.particle);
    if (s.state === 'gas') assert.equal(x.V, m.gasVolume(n), s.id + ' ' + n); else assert.equal(x.V, null, s.id + ' ' + n);
  }));
  assert.equal(m.reading('gold', 1), null);
  // same n for every substance: same particle count, only the mass changes
  const ps = m.SUBSTANCES.map((s) => m.reading(s.id, 1).p23); assert.equal(new Set(ps).size, 1);
  assert.ok(new Set(m.SUBSTANCES.map((s) => m.reading(s.id, 1).m)).size === m.SUBSTANCES.length);
  // same n for gases: same volume
  assert.equal(new Set(m.GASES.map((id) => m.reading(id, 2).V)).size, 1);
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
  assert.equal(packetsOf(D.packets(100, 100, 'H2O', 2)), 2); assert.equal(packetsOf(D.packets(100, 100, 'H2O', 2.5)), 3);
  assert.equal(count1(D.packets(100, 100, 'H2O', 2.5), /class="packet half"/g), 1);
  assert.equal(packetsOf(D.packet(100, 100, 'H2O')), 1);
  same(readings(D.scale(100, 100, '18 g')), ['18 g']);
  same(readings(D.scale(100, 100, { vi: '24,79 g', en: '24.79 g' })), ['24.79 g']);
  const bl = balloons(D.balloon(100, 100, 'CH4')); assert.equal(bl.length, 1); assert.equal(bl[0].gas, 'CH4');
});

/* ================= 3. figures ================= */
test('hook figure: two scales reading 12 g and 56 g, no atom balls drawn', () => {
  const svg = steps.hook.figure.svg;
  same(readings(svg), ['12 g', '56 g']);
  assert.equal(atoms(svg).length, 0);
});

test('why block layout: chain, check, chain, chain, check, ... warning at the end', () => {
  same(blocks.map((b) => b.type), ['text', 'chain', 'callout', 'chain', 'check', 'callout', 'chain', 'callout', 'check', 'chain', 'callout', 'check', 'callout']);
  assert.equal(blocks[12].kind, 'warning');
  [2, 5, 7, 10].forEach((i) => assert.equal(blocks[i].kind, 'myth', 'block ' + i));
  same(allChecks().map((q) => q.id), ['c-o2-mass', 'c-n2-volume', 'c-ch4-air']);
  [1, 3, 6, 9].forEach((i) => assert.equal(blocks[i].items.length, 4, 'chain ' + i + ' has 4 pictures'));
});

test('chain 1: a tray of 12 eggs, three packs of 12 eggs, sacks of 3 C atoms and 2 H2O, a 24-digit number', () => {
  const c = chainAt(1);
  assert.equal(eggs(pic(c, 0)), 12);
  assert.equal(eggs(pic(c, 1)), 12, 'the dozen in the three-pack picture');
  assert.equal(atoms(pic(c, 1)).length, 0);
  same(count(pic(c, 2)), { C: 3, H: 4, O: 2 });
  const big = texts(pic(c, 3)).map((t) => t.s).find((s) => /^[\d ]{20,}$/.test(s));
  assert.ok(big, 'a big number is written out');
  const digits = big.replace(/\s/g, '');
  assert.equal(digits.length, 24); assert.equal(digits, '602200000000000000000000');
  assert.equal(BigInt(digits), 6022n * 10n ** 20n);
  assert.ok(texts(pic(c, 3)).some((t) => t.s.includes('18 g')));
  // the three-pack picture carries 12, 500 and 6.022 x 10^23
  const t1 = texts(pic(c, 1)).map((t) => t.s).join(' | ');
  assert.ok(/\b12\b/.test(t1) && /\b500\b/.test(t1) && t1.includes('6.022 × 10²³'), t1);
});

test('chain 2: amu picture 1 C + 2 H + 1 O; balances 12 g, 18 g, 56 g; M picture H 2, O 3, C 1; 2 packets and 36 g', () => {
  const c = chainAt(3);
  same(count(pic(c, 0)), { C: 1, H: 2, O: 1 });
  same(readings(pic(c, 1)), ['12 g', '18 g', '56 g']);
  assert.equal(atoms(pic(c, 1)).length, 0);
  same(count(pic(c, 2)), { H: 2, O: 3, C: 1 });
  assert.equal(packetsOf(pic(c, 3)), 2);
  same(readings(pic(c, 3)), ['36 g']);
  // the numbers written in the pictures agree with the model
  const [c12, h2o, fe] = readings(pic(c, 1)).map((s) => parseFloat(s));
  assert.equal(c12, m.molarMass('C')); assert.equal(h2o, m.molarMass('H2O')); assert.equal(fe, m.molarMass('Fe'));
  assert.equal(parseFloat(readings(pic(c, 3))[0]), m.mass(2, 'H2O'));
  const t2 = texts(pic(c, 2)).map((t) => t.s).join(' | ');
  assert.ok(t2.includes('2 × 1 + 16 = 18') && t2.includes('12 + 2 × 16 = 44'), t2);
  assert.equal(2 * 1 + 16, m.molarMass('H2O')); assert.equal(12 + 2 * 16, m.molarMass('CO2'));
  const t3 = texts(pic(c, 3)).map((t) => t.s).join(' | ');
  assert.ok(/36 \/ 18/.test(t3) && /= 2 mol/.test(t3), t3);
});

test('chain 3: three gas boxes with H 8, O 16, C 4 in all; 29 cm cube; two cubes for 49.58 L; water cube 11x smaller on a side', () => {
  const c = chainAt(6);
  assert.equal(gasBoxes(pic(c, 0)), 3);
  same(count(pic(c, 0)), { H: 8, O: 16, C: 4 });
  // each box holds four molecules: same number of molecules, same volume
  const t0 = texts(pic(c, 0)).map((t) => t.s);
  assert.equal(t0.filter((s) => s === '24.79 L').length, 3);
  const t1 = texts(pic(c, 1)).map((t) => t.s).join(' | ');
  assert.ok(t1.includes('25 °C') && t1.includes('1 bar') && t1.includes('24.79 L'), t1);
  assert.ok(t1.includes('29 cm'));
  assert.equal(Math.round(Math.cbrt(m.gasVolume(1)) * 10), 29, 'a 24.79 L cube is about 29 cm on a side');
  // 49.58 L = two cubes = 2 mol
  const t2 = texts(pic(c, 2)).map((t) => t.s).join(' | ');
  assert.ok(t2.includes('49.58') && t2.includes('= 2 mol'), t2);
  assert.equal(m.molesFromVolume(49.58), 2);
  assert.equal(count1(pic(c, 2), /<rect\b[^>]*width="70" height="70"/g), 2, 'two unit cubes');
  // liquid vs gas, to scale
  const rs = rectsOf(pic(c, 3));
  const water = rs.find((r) => r.cls === 'water-cube');
  assert.ok(water && water.w === water.h, 'the water cube is a square');
  const gas = rs.filter((r) => !r.cls && r.w === r.h).sort((a, b) => b.w - a.w)[0];
  assert.ok(gas, 'the gas cube front face');
  const expected = Math.cbrt(24790 / 18);
  close(expected, 11.13, 0.01);
  const ratio = gas.w / water.w;
  assert.ok(Math.abs(ratio - expected) / expected < 0.05, 'side ratio ' + ratio + ' vs ' + expected);
  assert.ok(water.w < gas.w);
  const t3 = texts(pic(c, 3)).map((t) => t.s).join(' | ');
  assert.ok(t3.includes('24.79 L') && t3.includes('18 mL'), t3);
});

test('chain 4: flasks 2 O2 + 2 CO2 (O 8, C 2, 32 g and 44 g); air N 8 + O 2; balloons; myth balance', () => {
  const c = chainAt(9);
  same(count(pic(c, 0)), { O: 8, C: 2 });
  same(readings(pic(c, 0)), ['32 g', '44 g']);
  assert.equal(parseFloat(readings(pic(c, 0))[0]), m.molarMass('O2')); assert.equal(parseFloat(readings(pic(c, 0))[1]), m.molarMass('CO2'));
  assert.ok(texts(pic(c, 0)).some((t) => t.s.includes('44 / 32 = 1.375')));
  assert.equal(m.relDensity('CO2', 'O2'), 1.375);
  same(count(pic(c, 1)), { N: 8, O: 2 });
  assert.ok(texts(pic(c, 1)).some((t) => /29 g\/mol/.test(t.s)));
  assert.ok(Math.abs((4 * 28 + 32) / 5 - 29) < 0.5, 'four parts N2 + one part O2 is about 29');

  const b = balloons(pic(c, 2));
  same(b.map((x) => x.gas).sort(), ['CH4', 'CO2', 'H2']);
  const by = (g) => b.find((x) => x.gas === g);
  // smaller cy = higher on the picture; the light gases are above the heavy one, exactly as floatOf says
  assert.ok(by('H2').cy < by('CO2').cy && by('CH4').cy < by('CO2').cy, 'H2 and CH4 above CO2');
  b.forEach((x) => {
    const rises = m.floatOf(x.gas) === 'up';
    assert.equal(x.cy < by('CO2').cy || x.gas === 'CO2', rises || x.gas === 'CO2', x.gas);
  });
  assert.equal(m.floatOf('H2'), 'up'); assert.equal(m.floatOf('CH4'), 'up'); assert.equal(m.floatOf('CO2'), 'down');
  const t2 = texts(pic(c, 2)).map((t) => t.s).join(' | ');
  ['M = 2', 'M = 16', 'M = 44'].forEach((s) => assert.ok(t2.includes(s), s));

  // myth: CH4 left (1 C, 4 H), O2 right (2 O), the O2 pan is lower
  const svg = pic(c, 3);
  same(count(svg, null, 200), { C: 1, H: 4 }); same(count(svg, 200, null), { O: 2 });
  const A = atoms(svg), cy = (el) => A.filter((a) => a.el === el).map((a) => a.y);
  const mean = (xs) => xs.reduce((s, v) => s + v, 0) / xs.length;
  assert.ok(mean(cy('O')) > mean(cy('C')), 'the O2 pan is lower than the CH4 pan');
  assert.ok(m.molarMass('O2') > m.molarMass('CH4'), 'because O2 is heavier');
  const t3 = texts(svg).map((t) => t.s).join(' | ');
  assert.ok(t3.includes('5 atoms') && t3.includes('16 amu') && t3.includes('2 atoms') && t3.includes('32 amu'), t3);
  assert.equal(Object.keys(m.parse('CH4')).reduce((s, e) => s + m.parse('CH4')[e], 0), 5);
});

test('summary: key point 1 is a packet, reading 18 g, two balloons (H2, CO2), no atoms in the map', () => {
  const map = steps.summary.figure.svg;
  assert.equal(packetsOf(map), 1);
  same(readings(map), ['18 g']);
  assert.equal(parseFloat(readings(map)[0]), m.molarMass('H2O'));
  same(balloons(map).map((x) => x.gas).sort(), ['CO2', 'H2']);
  const b = balloons(map);
  assert.ok(b.find((x) => x.gas === 'H2').cy < b.find((x) => x.gas === 'CO2').cy, 'H2 rises above CO2');
  assert.equal(atoms(map).length, 0);
  const t = texts(map).map((x) => x.s).join(' | ');
  assert.ok(t.includes('24.79 L') && t.includes('n = V / 24.79') && t.includes('n = m / M') && t.includes('6.022 × 10²³'), t);
  assert.equal(steps.summary.keyPoints.length, 5);
});

test('every figure is a closed svg with an alt text in both languages', () => {
  const figs = [steps.hook.figure, steps.summary.figure, steps.apply.figure];
  blocks.filter((b) => b.type === 'chain').forEach((c) => c.items.forEach((i) => figs.push(i)));
  steps.summary.keyPoints.forEach((k) => figs.push(k));
  steps.review.cards.forEach((c) => c.figure && figs.push(c.figure));
  assert.ok(figs.length >= 25, 'found ' + figs.length);
  figs.forEach((f, i) => {
    assert.ok(/^<svg\b[^>]*viewBox="0 0 \d+ \d+"/.test(f.svg), 'figure ' + i);
    assert.ok(/<\/svg>$/.test(f.svg), 'figure ' + i + ' closed');
    assert.ok(f.alt && f.alt.vi && f.alt.en, 'alt ' + i);
    assert.equal((f.svg.match(/<svg\b/g) || []).length, 1, 'figure ' + i + ' single svg');
  });
});

test('apply figure: butane M = 58 and CO2 M = 44 are written in the picture', () => {
  const t = texts(steps.apply.figure.svg).map((x) => x.s);
  assert.ok(t.includes('M = 58') && t.includes('M = 44'), t.join(' | '));
  assert.equal(m.molarMass('C4H10'), 58); assert.equal(m.molarMass('CO2'), 44);
});

/* ================= 4. answers ================= */
function allMcqs() {
  return allChecks().concat(steps.practice.questions, steps.apply.questions).filter((q) => q.type === 'mcq');
}

test('every mcq: exactly one correct option, wrong options carry feedback, all text bilingual, options differ', () => {
  const qs = allMcqs();
  ['c-o2-mass', 'c-n2-volume', 'c-ch4-air', 'p-liquid-error', 'p-swap', 'p-same-volume', 'a-gas-leak', 'a-well', 'a-water-mol', 'a-nh3'].forEach((id) => assert.ok(qs.some((q) => q.id === id), id));
  assert.equal(qs.length, 10);
  qs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' exactly one correct');
    assert.ok(q.options.length >= 3, q.id);
    assert.ok(q.prompt.vi && q.prompt.en && q.explain.vi && q.explain.en, q.id);
    q.options.forEach((o, i) => {
      assert.ok(o.text.vi && o.text.en, q.id + ' option ' + i);
      if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option ' + i + ' needs feedback');
      if (o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' the correct option explains itself');
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
  });
});

test('hook: four options, answer index 2 (the same number of atoms); the heaps read 12 g and 56 g', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 4);
  assert.ok(Number.isInteger(h.answer) && h.answer === 2);
  assert.ok(/same number of atoms/i.test(h.options[h.answer].text.en));
  h.options.forEach((o) => assert.ok(o.text.vi && o.text.en));
  assert.equal(m.moles(12, 'C'), m.moles(56, 'Fe'), 'the same number of moles, so the same number of atoms');
});

test('c-o2-mass: 32 g = M(O2); wrong options are 16 g (one atom) and the particle count', () => {
  const q = checkAt(4);
  assert.equal(q.id, 'c-o2-mass');
  const ok = correctOf(q);
  assert.ok(ok.text.en.startsWith(m.num(m.mass(1, 'O2'), 'en') + ' g'), ok.text.en);
  assert.ok(ok.text.en.includes('2 × 16'));
  const wrong = q.options.filter((o) => !o.correct).map((o) => o.text.en);
  assert.ok(wrong.some((t) => t.startsWith('16 g'))); assert.ok(wrong.some((t) => t.includes('6.022 × 10²³')));
  assert.ok(!wrong.some((t) => t.startsWith('32 g')));
});

test('c-n2-volume: 49.58 L = 2 x 24.79, the 24.79 L and 56 (mass) mistakes are the wrong options', () => {
  const q = checkAt(8);
  assert.equal(q.id, 'c-n2-volume');
  const ok = correctOf(q);
  assert.ok(ok.text.en.startsWith(m.num(m.gasVolume(2), 'en') + ' L'), ok.text.en);
  assert.equal(m.gasVolume(2), 49.58);
  const wrong = q.options.filter((o) => !o.correct).map((o) => o.text.en);
  assert.ok(wrong.some((t) => t.startsWith(m.num(m.gasVolume(1), 'en') + ' L')), 'forgot to multiply by 2');
  assert.ok(wrong.some((t) => t.startsWith('56 L') && t.includes('2 × 28')), 'mass by mistake');
  assert.equal(2 * m.molarMass('N2'), 56);
  assert.ok(!wrong.some((t) => t.startsWith('49.58')));
});

test('c-ch4-air: lighter, d = 16 / 29 = 0.55; the heavier options are wrong (5 atoms, or 29 / 16 upside down)', () => {
  const q = checkAt(11);
  assert.equal(q.id, 'c-ch4-air');
  const ok = correctOf(q);
  assert.ok(/^Lighter/.test(ok.text.en) && ok.text.en.includes('0.55'), ok.text.en);
  close(m.vsAir('CH4'), 0.55, 0.005); assert.equal(m.floatOf('CH4'), 'up');
  assert.ok(m.vsAir('CH4') < 1);
  const wrong = q.options.filter((o) => !o.correct);
  wrong.forEach((o) => assert.ok(/^Heavier/.test(o.text.en), o.text.en));
  const upside = wrong.find((o) => o.text.en.includes('1.81'));
  assert.ok(upside && upside.text.en.includes('29 / 16'));
  close(29 / 16, 1.81, 0.005);
  assert.ok(q.prompt.en.includes('16'));
});

test('p-units: a classify question with mass / moles / gas volume buckets; each item goes where its unit says', () => {
  const q = practiceOf('p-units');
  assert.equal(q.type, 'classify');
  assert.equal(q.buckets.length, 3);
  assert.equal(new Set(q.buckets.map((b) => b.id)).size, 3);
  q.buckets.forEach((b) => assert.ok(b.label.vi && b.label.en));
  const ids = q.buckets.map((b) => b.id);
  const bucketIndexBy = (re) => ids.findIndex((id) => id === q.items.find((i) => re.test(i.text.en)).bucket);
  // the three buckets are, in order, mass, moles, gas volume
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
  assert.equal(bucketIndexBy(/charcoal/), 0);
  // every bucket is used, and the numbers in the items agree with the model
  ids.forEach((id) => assert.ok(q.items.some((i) => i.bucket === id), id));
  assert.equal(m.moles(12, 'C'), 1); assert.equal(m.moles(56, 'Fe'), 1); assert.equal(m.molesFromVolume(24.79), 1); assert.equal(m.molesFromVolume(49.58), 2);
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
});

test('p-steps: order question, four steps, the last one is V = 2 x 24.79 = 49.58 L from 64 g of O2', () => {
  const q = practiceOf('p-steps');
  assert.equal(q.type, 'order');
  assert.equal(q.items.length, 4);
  q.items.forEach((it) => assert.ok(it.text.vi && it.text.en));
  const en = q.items.map((i) => i.text.en);
  assert.ok(/2 × 24\.79 = 49\.58 L/.test(en[3]), en[3]);
  assert.equal(m.gasVolume(m.moles(64, 'O2')), 49.58);
  assert.ok(/M\(O₂\) = 2 × 16 = 32/.test(en[1]) && m.molarMass('O2') === 32);
  assert.ok(/n = 64 \/ 32 = 2 mol/.test(en[2]) && m.moles(64, 'O2') === 2);
  assert.ok(/O₂/.test(en[0]));
  assert.ok(q.prompt.en.includes('64 g'));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-liquid-error / p-swap / p-same-volume: the correct options match the model', () => {
  const l = practiceOf('p-liquid-error');
  assert.ok(/liquid water, not a gas/.test(correctOf(l).text.en)); assert.equal(m.isGas('H2O'), false);
  assert.equal(2 * 24.79, 49.58, 'the multiplication itself is right');
  assert.ok(l.options.some((o) => !o.correct && /multiplied wrongly/.test(o.text.en) && /49\.58/.test(o.text.en)));
  assert.ok(l.prompt.en.includes('49.58'));
  assert.ok(correctOf(l).feedback.en.includes('36 g'), '2 mol of water is 36 g');
  assert.equal(m.mass(2, 'H2O'), 36);

  const s = practiceOf('p-swap');
  assert.ok(/56 g/.test(correctOf(s).text.en) && /^Same number of particles/.test(correctOf(s).text.en));
  assert.equal(m.reading('Fe', 1).m, 56); assert.equal(m.reading('H2O', 1).p23, m.reading('Fe', 1).p23);
  assert.ok(s.options.some((o) => !o.correct && /^Still 18 g/.test(o.text.en)));

  const v = practiceOf('p-same-volume');
  assert.ok(/^The same/.test(correctOf(v).text.en));
  assert.equal(m.reading('H2', 1).V, m.reading('CO2', 1).V);
  assert.ok(v.prompt.en.includes('H₂') && v.prompt.en.includes('CO₂'));
});

test('a-gas-leak: butane d = 58 / 29 = 2, so it collects near the floor', () => {
  const q = applyOf('a-gas-leak');
  assert.equal(m.molarMass('C4H10'), 58);
  assert.equal(m.vsAir(58), 2); assert.equal(m.floatOf('C4H10'), 'down');
  const ok = correctOf(q);
  assert.ok(/^Near the floor/.test(ok.text.en) && ok.text.en.includes('58 / 29 = 2'), ok.text.en);
  assert.ok(q.options.some((o) => !o.correct && /^Near the ceiling/.test(o.text.en)));
  assert.ok(q.prompt.en.includes('58'));
});

test('a-well: the candle test is for heavy CO2 (d about 1.52) at the bottom, not for H2 (d about 0.07)', () => {
  const q = applyOf('a-well');
  const ok = correctOf(q);
  assert.ok(/CO₂/.test(ok.text.en) && /heavy/.test(ok.text.en), ok.text.en);
  assert.ok(ok.feedback.en.includes('1.52')); close(m.vsAir('CO2'), 1.52, 0.005); assert.equal(m.floatOf('CO2'), 'down');
  const h2 = q.options.find((o) => /H₂/.test(o.text.en));
  assert.ok(h2 && !h2.correct && h2.feedback.en.includes('0.07')); close(m.vsAir('H2'), 0.07, 0.005); assert.equal(m.floatOf('H2'), 'up');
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
  assert.ok(/^36 g/.test(ok.text.en) && /2 mol/.test(ok.text.en), ok.text.en);
  assert.ok(q.options.some((o) => !o.correct && /^18 g/.test(o.text.en)));
  assert.ok(q.options.some((o) => !o.correct && /^54 g/.test(o.text.en)));
  assert.equal(m.mass(3, 'H2O'), 54, '2 + 1 = 3 mol of water would be 54 g');
});

test('a-nh3: 1 mol NH3 weighs 17 g, the amu number with the unit g', () => {
  const q = applyOf('a-nh3');
  assert.equal(q.kind, 'connect');
  assert.equal(m.molarMass('NH3'), 17);
  const ok = correctOf(q);
  assert.equal(ok.text.en, '17 g');
  assert.ok(q.options.some((o) => !o.correct && o.text.en === '17 amu'));
  assert.ok(q.options.some((o) => !o.correct && /^4 g/.test(o.text.en)));
  assert.equal(14 + 3 * 1, 17);
});

test('questions: unique ids across the lesson, bilingual prompts, numeric tolerances sane', () => {
  const all = allChecks().concat(steps.practice.questions, steps.apply.questions);
  assert.equal(all.length, 15);
  assert.equal(new Set(all.map((q) => q.id)).size, all.length);
  all.forEach((q) => { assert.ok(q.prompt.vi && q.prompt.en, q.id); assert.ok(q.kind, q.id + ' has a kind'); });
  all.filter((q) => q.type === 'numeric').forEach((q) => {
    assert.ok(Number.isFinite(q.answer) && q.tolerance >= 0, q.id);
    (q.commonErrors || []).forEach((e) => assert.ok(Math.abs(e.value - q.answer) > q.tolerance, q.id + ' common error ' + e.value));
  });
  same(steps.practice.questions.map((q) => q.id), ['p-units', 'p-liquid-error', 'p-swap', 'p-moles-co2', 'p-particles', 'p-same-volume', 'p-steps']);
  same(steps.apply.questions.map((q) => q.id), ['a-gas-leak', 'a-well', 'a-co2-mass', 'a-water-mol', 'a-nh3']);
});

/* ================= 5. explore, review, safety ================= */
test('explore: four auto tasks, and every task id is completed by the widget source', () => {
  const t = steps.explore.tasks;
  same(t.map((x) => x.id), ['one-mol', 'double', 'gas', 'balloon']);
  t.forEach((x) => { assert.equal(x.auto, true); assert.ok(x.text.vi && x.text.en); });
  assert.equal(steps.explore.widget, 'c8-mole/mole-scale');
  assert.equal(typeof KL.widgets['c8-mole/mole-scale'], 'function');
  const src = fs.readFileSync(path.join(ROOT, 'lessons/c8-mole/widgets.js'), 'utf8');
  const done = (src.match(/ctx\.done\('([^']+)'\)/g) || []).map((s) => s.replace(/ctx\.done\('|'\)/g, ''));
  same(Array.from(new Set(done)).sort(), t.map((x) => x.id).sort());
  const unknown = done.filter((id) => !t.some((x) => x.id === id));
  same(unknown, []);
});

test('explore tasks are reachable with the widget data: 1 mol C, H2O, Fe; a substance at 1 and 2 mol; two gases at the same n; H2 and CO2 balloons', () => {
  ['C', 'H2O', 'Fe'].forEach((id) => assert.ok(m.substance(id) && m.AMOUNTS.includes(1)));
  assert.ok(m.AMOUNTS.includes(1) && m.AMOUNTS.includes(2));
  assert.ok(m.GASES.length >= 2 && m.GASES.includes('H2') && m.GASES.includes('CO2'));
  assert.notEqual(m.floatOf('H2'), m.floatOf('CO2'));
});

test('review cards: unique ids, bilingual, numbers agree with the model', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 9);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id));
  const by = (id) => cards.find((c) => c.id === id).back.en;
  assert.ok(by('n-from-mass').includes('36 / 18 = 2 mol')); assert.equal(m.moles(36, 'H2O'), 2);
  assert.ok(by('molar-mass').includes('2 × 1 + 16 = 18')); assert.ok(by('molar-volume').includes('24.79') && by('molar-volume').includes('25 °C') && by('molar-volume').includes('1 bar'));
  assert.ok(by('avogadro').includes('6.022 × 10²³'));
  assert.ok(by('same-mass-myth').includes('12 g') && by('same-mass-myth').includes('56 g'));
  assert.ok(by('liquid-myth').includes('18 mL'));
  assert.ok(by('atoms-myth').includes('M(CH₄) = 16') && by('atoms-myth').includes('M(O₂) = 32'));
  assert.ok(by('rel-density').includes('M(A) / 29'));
});

test('callouts and the lesson: five callouts (4 myth + 1 warning), mentions of numbers agree, terms and links are bilingual', () => {
  const co = blocks.filter((b) => b.type === 'callout');
  assert.equal(co.length, 5);
  co.forEach((b) => assert.ok(b.text.vi && b.text.en));
  assert.equal(co.filter((b) => b.kind === 'warning').length, 1);
  // the second myth says iron 56 g is heavier than charcoal 12 g
  assert.ok(blocks[5].text.en.includes('56 g') && blocks[5].text.en.includes('12 g'));
  assert.ok(blocks[10].text.en.includes('16 amu') && blocks[10].text.en.includes('32 amu'));
  assert.equal(lesson.id, 'c8-mole');
  lesson.terms.forEach((t) => assert.ok(t.vi && t.en));
  steps.summary.links.forEach((l) => { assert.ok(KL.lessons[l.lesson] || KL.nodes && KL.nodes[l.lesson] || typeof l.lesson === 'string'); assert.ok(l.note.vi && l.note.en); });
});

test('safety: the warning names hydrogen and methane and tells the child to call an adult', () => {
  const w = blocks[12];
  assert.equal(w.kind, 'warning');
  assert.ok(/hydrogen/i.test(w.text.en) && /methane/i.test(w.text.en));
  assert.ok(/adult/i.test(w.text.en), w.text.en);
  assert.ok(/explode|fire/i.test(w.text.en));
  m.GASES.filter((g) => m.substance(g).flammable).forEach((g) => assert.ok(['H2', 'CH4'].includes(g)));
});

test('apply mission: 18 g of water and 58.5 g of salt are each 1 mol, done with a parent', () => {
  const t = steps.apply.mission.en;
  assert.ok(/parent/i.test(t));
  assert.ok(t.includes('18 g') && t.includes('58.5 g'));
  assert.equal(m.mass(1, 'H2O'), 18); assert.equal(m.mass(1, 'NaCl'), 58.5);
  assert.ok(steps.apply.mission.vi && /bố mẹ|người lớn/i.test(steps.apply.mission.vi));
});

test('the lesson passes the repository validator', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});
