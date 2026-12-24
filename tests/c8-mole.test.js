/* Pure model, drawn figures (read back from the SVG strings), widget DOM tasks and answer consistency for c8-mole.
 * No Vietnamese wording is checked here: blocks are found by position/structure, numbers come from the SVG text, from `en`, or from the model. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT, isPhoto } = require('./helpers');

const ID = 'c8-mole';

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
  const t1 = texts(pic(c, 1)).map((t) => t.s).join(' | ');
  assert.ok(/\b12\b/.test(t1) && /\b500\b/.test(t1) && t1.includes('6.022 × 10²³'), t1);
});

test('chain 2: amu picture 1 C + 2 H + 1 O; balances 12 g, 18 g, 56 g; M picture H 2, O 3, C 1; 3 packets and 54 g', () => {
  const c = chainAt(3);
  same(count(pic(c, 0)), { C: 1, H: 2, O: 1 });
  same(readings(pic(c, 1)), ['12 g', '18 g', '56 g']);
  assert.equal(atoms(pic(c, 1)).length, 0);
  same(count(pic(c, 2)), { H: 2, O: 3, C: 1 });
  assert.equal(packetsOf(pic(c, 3)), 3);
  same(readings(pic(c, 3)), ['54 g']);
  const [c12, h2o, fe] = readings(pic(c, 1)).map((s) => parseFloat(s));
  assert.equal(c12, m.molarMass('C')); assert.equal(h2o, m.molarMass('H2O')); assert.equal(fe, m.molarMass('Fe'));
  assert.equal(parseFloat(readings(pic(c, 3))[0]), m.mass(3, 'H2O'));
  const t2 = texts(pic(c, 2)).map((t) => t.s).join(' | ');
  assert.ok(t2.includes('M = 2 × 1 + 16 | = 18 g/mol') && t2.includes('M = 12 + 2 × 16 | = 44 g/mol'), t2);
  assert.equal(2 * 1 + 16, m.molarMass('H2O')); assert.equal(12 + 2 * 16, m.molarMass('CO2'));
  const t3 = texts(pic(c, 3)).map((t) => t.s).join(' | ');
  assert.ok(/54 \/ 18/.test(t3) && /= 3 mol/.test(t3), t3);
});

test('chain 3: three gas boxes with H 8, O 16, C 4 in all; 29 cm cube; three cubes for 74.37 L; water cube 11x smaller on a side', () => {
  const c = chainAt(6);
  assert.equal(gasBoxes(pic(c, 0)), 3);
  same(count(pic(c, 0)), { H: 8, O: 16, C: 4 });
  const t0 = texts(pic(c, 0)).map((t) => t.s);
  assert.equal(t0.filter((s) => s === '24.79 L').length, 3);
  const t1 = texts(pic(c, 1)).map((t) => t.s).join(' | ');
  assert.ok(t1.includes('25 °C') && t1.includes('1 bar') && t1.includes('24.79 L'), t1);
  assert.ok(t1.includes('29 cm'));
  assert.equal(Math.round(Math.cbrt(m.gasVolume(1)) * 10), 29, 'a 24.79 L cube is about 29 cm on a side');
  const t2 = texts(pic(c, 2)).map((t) => t.s).join(' | ');
  assert.ok(t2.includes('74.37') && t2.includes('= 3 mol'), t2);
  assert.equal(m.molesFromVolume(74.37), 3);
  assert.equal(count1(pic(c, 2), /<rect\b[^>]*width="46" height="46"/g), 3, 'three unit cubes');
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
  assert.ok(by('H2').cy < by('CO2').cy && by('CH4').cy < by('CO2').cy, 'H2 and CH4 above CO2');
  b.forEach((x) => {
    const rises = m.floatOf(x.gas) === 'up';
    assert.equal(x.cy < by('CO2').cy || x.gas === 'CO2', rises || x.gas === 'CO2', x.gas);
  });
  assert.equal(m.floatOf('H2'), 'up'); assert.equal(m.floatOf('CH4'), 'up'); assert.equal(m.floatOf('CO2'), 'down');
  const t2 = texts(pic(c, 2)).map((t) => t.s).join(' | ');
  ['M = 2', 'M = 16', 'M = 44'].forEach((s) => assert.ok(t2.includes(s), s));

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

test('apply figure: butane M = 58; the well shows only a question mark, no CO2, no candle', () => {
  const svg = steps.apply.figure.svg;
  const t = texts(svg).map((x) => x.s);
  assert.ok(t.includes('M = 58') && t.includes('Deep well') && t.includes('?'), t.join(' | '));
  assert.equal(atoms(svg).length, 0, 'no gas is drawn');
  ['vi', 'en'].forEach((l) => assert.doesNotMatch(svg + steps.apply.figure.alt[l] + steps.apply.intro[l], /CO₂|M = 44|carbon dioxide|candle|nến/i, 'the well must not show what lies at its bottom'));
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

test('c-o2-mass: 34 g = M(H2O2); wrong options are 17 g (subscripts dropped) and 18 g (water)', () => {
  const q = checkAt(4);
  assert.equal(q.id, 'c-o2-mass');
  assert.equal(m.molarMass('H2O2'), 2 * 1 + 2 * 16);
  assert.equal(correctOf(q).text.en, m.mass(1, 'H2O2') + ' g'); assert.equal(correctOf(q).text.vi, '34 g');
  same(q.options.filter((o) => !o.correct).map((o) => o.text.en), [(m.MASS.H + m.MASS.O) + ' g', m.mass(1, 'H2O') + ' g']);
  assert.ok(correctOf(q).feedback.en.includes('2 × 1 + 2 × 16 = 34'));
  assert.ok(q.prompt.en.includes('H₂O₂') && q.prompt.en.includes('H = 1, O = 16'));
});

test('c-n2-volume: 123.95 L = 5 x 24.79, the 24.79 L and 140 (mass) mistakes are the wrong options', () => {
  const q = checkAt(8);
  assert.equal(q.id, 'c-n2-volume');
  assert.equal(m.gasVolume(5), 123.95); assert.equal(5 * m.molarMass('N2'), 140);
  assert.ok(!m.AMOUNTS.includes(5), 'the widget cannot show 5 mol');
  assert.ok(q.prompt.en.includes('5 mol') && q.prompt.en.includes('25 °C, 1 bar'));
  same(q.options.map((o) => [o.text.vi, o.text.en]), [['123,95 L', '123.95 L'], ['24,79 L', '24.79 L'], ['140 L', '140 L']]);
  assert.equal(correctOf(q), q.options[0]);
});

test('c-ch4-air: acetylene is lighter, d = 26 / 29 = 0.90; the heavier options are wrong (4 atoms, or 29 / 26 upside down)', () => {
  const q = checkAt(11);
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
  assert.ok(!m.AMOUNTS.includes(2.5));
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
  assert.ok(q.prompt.en.includes('17 amu') && q.prompt.en.includes('1000 mol'));
  assert.equal(correctOf(q).text.en, '17 kg');
  same(q.options.filter((o) => !o.correct).map((o) => o.text.en), ['17 g', '1 kg']);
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

/* ================= 5. explore, review, safety, fake DOM & SVG audit ================= */
test('explore: four auto tasks, and every task id is completed by the widget source', () => {
  const t = steps.explore.tasks;
  same(t.map((x) => x.id), ['one-mol', 'double', 'gas', 'balloon']);
  t.forEach((x) => { assert.equal(x.auto, true); assert.ok(x.text.vi && x.text.en); });
  assert.equal(steps.explore.widget, 'c8-mole/mole-scale');
  assert.equal(typeof KL.widgets['c8-mole/mole-scale'], 'function');
  const src = fs.readFileSync(path.join(ROOT, 'lessons/c8-mole/widgets.js'), 'utf8');
  const done = (src.match(/markDone\('([^']+)'\)/g) || []).map((s) => s.replace(/markDone\('|'\)/g, ''));
  same(Array.from(new Set(done)).sort(), t.map((x) => x.id).sort());
});

test('explore tasks are reachable with the widget data: 1 mol C, H2O, Fe; a substance at 1 and 3 mol; two gases at the same n; H2 and CO2 balloons', () => {
  ['C', 'H2O', 'Fe'].forEach((id) => assert.ok(m.substance(id) && m.AMOUNTS.includes(1)));
  assert.ok(m.AMOUNTS.includes(1) && m.AMOUNTS.includes(3));
  assert.ok(!m.AMOUNTS.includes(2) && !m.AMOUNTS.includes(0.5), 'widget amounts must not leak 2 or 0.5 mol');
  assert.ok(m.GASES.length >= 2 && m.GASES.includes('H2') && m.GASES.includes('CO2'));
  assert.notEqual(m.floatOf('H2'), m.floatOf('CO2'));
});

test('review cards: unique ids, bilingual, numbers agree with the model', () => {
  const cards = steps.review.cards;
  assert.equal(cards.length, 9);
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en, c.id));
  const by = (id) => cards.find((c) => c.id === id).back.en;
  assert.ok(by('n-from-mass').includes('72 / 18 = 4 mol')); assert.equal(m.moles(72, 'H2O'), 4);
  assert.ok(by('molar-mass').includes('23 + 35.5 = 58.5')); assert.equal(m.molarMass('NaCl'), 58.5);
  assert.ok(by('molar-volume').includes('24.79') && by('molar-volume').includes('25 °C') && by('molar-volume').includes('1 bar'));
  assert.ok(by('avogadro').includes('6.022 × 10²³'));
  assert.ok(by('same-mass-myth').includes('12 g') && by('same-mass-myth').includes('56 g'));
  assert.ok(by('liquid-myth').includes('18 mL'));
  assert.ok(by('atoms-myth').includes('M(CH₄) = 16') && by('atoms-myth').includes('M(O₂) = 32'));
  assert.ok(by('rel-density').includes('M(A) / 29'));
});

test('callouts and the lesson: version 7, five callouts (4 myth + 1 warning), mentions of numbers agree, terms and links are bilingual', () => {
  assert.equal(lesson.version, 7);
  const co = blocks.filter((b) => b.type === 'callout');
  assert.equal(co.length, 5);
  co.forEach((b) => assert.ok(b.text.vi && b.text.en));
  assert.equal(co.filter((b) => b.kind === 'warning').length, 1);
  assert.ok(blocks[5].text.en.includes('56 g') && blocks[5].text.en.includes('12 g'));
  assert.ok(blocks[10].text.en.includes('16 amu') && blocks[10].text.en.includes('32 amu'));
  assert.equal(lesson.id, 'c8-mole');
  lesson.terms.forEach((t) => assert.ok(t.vi && t.en));
  steps.summary.links.forEach((l) => { assert.ok(KL.lessons[l.lesson] || KL.nodes && KL.nodes[l.lesson] || typeof l.lesson === 'string'); assert.ok(l.note.vi && l.note.en); });
});

test('safety: the warning names H2 and CH4 as drawings only and tells the child to go outside and call an adult', () => {
  const w = blocks[12];
  assert.equal(w.kind, 'warning');
  assert.ok(/H₂/.test(w.text.en) && /CH₄/.test(w.text.en));
  assert.ok(/adult/i.test(w.text.en) && /outside/i.test(w.text.en), w.text.en);
  assert.ok(/explode|fire/i.test(w.text.en));
  [/drawings only: never make them/, /light nothing/, /touch no switch/].forEach((re) => assert.match(w.text.en, re)); [/không châm lửa/, /công tắc/, /tuyệt đối không làm thật/].forEach((re) => assert.match(w.text.vi, re));
  m.GASES.filter((g) => m.substance(g).flammable).forEach((g) => assert.ok(['H2', 'CH4'].includes(g)));
});

test('apply mission: 18 g of water and 58.5 g of salt are each 1 mol, done with a parent', () => {
  const t = steps.apply.mission.en;
  assert.ok(/parent/i.test(t));
  assert.ok(t.includes('18 g') && t.includes('58.5 g'));
  assert.equal(m.mass(1, 'H2O'), 18); assert.equal(m.mass(1, 'NaCl'), 58.5);
  assert.ok(steps.apply.mission.vi && /bố mẹ|người lớn/i.test(steps.apply.mission.vi));
});

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate> measured; no two labels on top of each other in VI, EN or VI+EN mode (in EN
 * mode css lifts the English line to the Vietnamese place); no drawn stroke or shape edge through a label; text shared by both languages
 * carries no vi/en class (css hides it otherwise). ===== */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const UNITS = /\b(?:cm|kg|mL|amu|mol|bar|Na|Cl|Ca|Fe)\b|(?:Na|Cl|Ca|Fe)(?=[A-Z₀-₉])/g;
const tagAttr = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagNum = (tag, k, d) => { const v = parseFloat(tagAttr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function pathPoints(d) {   // M L H V Q C A Z, absolute or relative; an arc is measured as its chord plus its bulge
  const out = [], need = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7, Z: 0 }; let at = [0, 0], start = [0, 0];
  for (const c of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), K = c[1].toUpperCase(), rel = c[1] !== K, n = need[K];
    assert.ok(n !== undefined && (n === 0 ? !all.length : all.length && all.length % n === 0), 'path command ' + c[0] + ' is not measured');
    if (K === 'Z') { out.push(...segment(at, start)); at = start; continue; }
    for (let i = 0; i < all.length; i += n) {
      const v = all.slice(i, i + n), P = (k) => (rel ? [at[0] + v[k], at[1] + v[k + 1]] : [v[k], v[k + 1]]);
      if (K === 'M') { at = P(0); if (i === 0) start = at; else out.push(at); }
      else if (K === 'L') { const to = P(0); out.push(...segment(at, to)); at = to; }
      else if (K === 'H' || K === 'V') { const to = K === 'H' ? [rel ? at[0] + v[0] : v[0], at[1]] : [at[0], rel ? at[1] + v[0] : v[0]]; out.push(...segment(at, to)); at = to; }
      else if (K === 'A') {
        const to = P(5), dx = to[0] - at[0], dy = to[1] - at[1], q = Math.hypot(dx, dy) / 2 || 1, rr = Math.max(v[0], q), h = Math.sqrt(rr * rr - q * q), sg = v[3] !== v[4] ? 1 : -1;
        const cx = (at[0] + to[0]) / 2 - sg * h * dy / (2 * q), cy = (at[1] + to[1]) / 2 + sg * h * dx / (2 * q), a0 = Math.atan2(at[1] - cy, at[0] - cx); let da = Math.atan2(to[1] - cy, to[0] - cx) - a0;
        assert.equal(v[0], v[1], 'only circular arcs are measured');
        if (v[4] && da < 0) da += 2 * Math.PI; if (!v[4] && da > 0) da -= 2 * Math.PI;
        for (let k = 0; k <= 60; k++) out.push([cx + rr * Math.cos(a0 + da * k / 60), cy + rr * Math.sin(a0 + da * k / 60)]);
        at = to;
      } else {
        const p = [at].concat(K === 'Q' ? [P(0), P(2)] : [P(0), P(2), P(4)]), w = K === 'Q' ? [1, 2, 1] : [1, 3, 3, 1], g = p.length - 1;
        for (let k = 0; k <= 60; k++) { const u = k / 60; out.push([0, 1].map((j) => p.reduce((s, q, m) => s + w[m] * Math.pow(1 - u, g - m) * Math.pow(u, m) * q[j], 0))); }
        at = p[g];
      }
    }
  }
  return out;
}
function outline(kind, tag) {   // points at most 2 px apart along the drawn edge
  if (kind === 'line') return segment([tagNum(tag, 'x1', 0), tagNum(tag, 'y1', 0)], [tagNum(tag, 'x2', 0), tagNum(tag, 'y2', 0)]);
  if (kind === 'path') return pathPoints(tagAttr(tag, 'd'));
  if (kind === 'rect') {
    const x = tagNum(tag, 'x', 0), y = tagNum(tag, 'y', 0), w = tagNum(tag, 'width', 0), h = tagNum(tag, 'height', 0), c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap((a, i) => segment(a, c[(i + 1) % 4]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = tagNum(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = tagNum(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, (_, i) => [tagNum(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), tagNum(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]);
  }
  const p = tagAttr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
  return p.flatMap((a, i) => (i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]));
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  const shapes = [], texts = [], stack = [{ x: 0, y: 0, s: 1, bi: 0 }]; let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*?)(?:\/>|><\/\2>)|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); continue; }
    if (tok[1] !== undefined) {
      const t = { x: top.x, y: top.y, s: top.s, bi: (tagAttr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi }, tr = tagAttr(tok[1], 'transform');
if (tr) { const v = /^translate\(\s*(-?[\d.]+)[\s,]*(-?[\d.]+)?\s*\)(?:\s*scale\(([\d.]+)\))?$/.exec(tr); assert.ok(v, where + ': ' + tr + ' is not measured'); t.x += top.s * v[1]; t.y += top.s * (v[2] || 0); t.s *= +(v[3] || 1); }
      stack.push(t); continue;
    }
    if (tok[2]) {
      assert.equal(tagAttr(tok[3], 'transform'), null, where + ': a transform on a shape is not measured');
      const p = outline(tok[2], tok[3]).map((v) => [top.x + top.s * v[0], top.y + top.s * v[1]]), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = tagAttr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: /^(rect|circle)$/.test(tok[2]) && fill && fill !== 'none' && tagAttr(tok[3], 'opacity') === null });
      continue;
    }
    const txt = decode(tok[5]).trim(); if (!txt) continue;
    const cls = (tagAttr(tok[4], 'class') || '').split(' '), fs = top.s * tagNum(tok[4], 'font-size', 0), w = txt.length * 0.55 * fs, x = top.x + top.s * tagNum(tok[4], 'x', 0), y = top.y + top.s * tagNum(tok[4], 'y', 0);
    const an = tagAttr(tok[4], 'text-anchor') || 'start', l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    texts.push({ txt, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), reading: cls.includes('reading') && (cls.includes('vi') || cls.includes('en')), bi: top.bi });
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  assert.equal(texts.length, (svg.match(/<text\b[^>]*>[^<]*\S[^<]*<\/text>/g) || []).length, where + ': every label is measured');
  const lifted = [];
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v && !e) { assert.ok(mine.length <= 1, where + ': shared label'); continue; }
    assert.ok(v && e, where + ': label without both languages "' + (v || e).txt + '"');
    assert.notEqual(v.txt, e.txt, where + ': same text twice "' + v.txt + '" (the vi class hides it in EN mode)');
    const up = e.y - v.y; e.up = up;
    lifted.push(Object.assign({}, e, { y: v.y, t: e.t - up, b: e.b - up }));
  }
  const name = (t) => where + ' "' + t.txt + '"';
  const checkStroke = (t) => {
    const back = Math.max(0, ...shapes.filter((s) => s.solid && (s.kind === 'rect' ? s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b : [t.l + 1, t.r - 1].every((x) => [t.t + 1, t.b - 1].every((y) => Math.hypot(x - (s.l + s.r) / 2, y - (s.t + s.b) / 2) <= (s.r - s.l) / 2)))).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some((v) => v[0] > t.l + 1 && v[0] < t.r - 1 && v[1] > t.t + 1 && v[1] < t.b - 1));
    assert.ok(!hit, name(t) + ': text over a drawn ' + (hit && hit.kind));
  };
  texts.forEach((t) => {
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name(t) + ': font-size ' + t.fs);
    if (t.reading) assert.ok(!t.bi && texts.some((u) => u.reading && u.vi !== t.vi && u.y === t.y && Math.abs(u.l + u.r - t.l - t.r) < 0.01), name(t) + ': display without its twin');   // scale display: css shows one of the two
    else if (t.vi || t.en) assert.ok(t.bi, name(t) + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(UNITS, ''))), name(t) + ': needs two languages');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name(t) + ': Vietnamese in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name(t) + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name(t) + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name(t) + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    checkStroke(t);
  });
  lifted.forEach(checkStroke);
  const shared = texts.filter((t) => !t.vi && !t.en), modes = { vi: texts.filter((t) => !t.en), en: shared.concat(lifted, texts.filter((t) => t.reading && t.en)), both: texts.filter((t) => !(t.reading && t.en)) };
  Object.keys(modes).forEach((m) => modes[m].forEach((a, i) => modes[m].slice(i + 1).forEach((b) => {
    assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
  })));
  return texts;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra, size) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>';
  const pair = (enSize, enY, viSize, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'nồi nhôm') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'big pot') + '</text></g>';
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, '5 kg')), 'pos');
  bad(svg(text(385, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(15, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(200, 14, '5 kg')), /vertical overflow/);
  bad(svg(text(200, 117, '5 kg')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, '5 kg', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="rotate(5)">' + text(200, 56, 'm') + '</g>'), /not measured/);
  bad(svg('<g transform="translate(0 0) scale(0.8)">' + text(200, 56, 'm') + '</g>'), /font-size 16\.8/);
  bad(svg(text(200, 56, 'm', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, '5 g') + text(210, 62, '7 g')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '5 g')), /\(both\): label overlap/);
  bad(svg(pair(18, 65, 21, 'sắt', 'solid iron') + text(140, 40, '5 g')), /\(en\): label overlap/);
  bad(svg(text(200, 56, '5 g') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<path d="M180,20 L200,50 L180,90" fill="none"/>' + text(200, 56, '5 g')), /over a drawn path/);
  bad(svg('<path d="M150,50 c30,-10 60,10 100,0" fill="none"/>' + text(200, 56, '5 g')), /over a drawn path/);
  bad(svg('<g transform="translate(180 30) scale(0.5)"><circle cx="40" cy="40" r="20"/></g>' + text(200, 56, '50 g')), /over a drawn circle/);
  bad(svg('<rect x="180" y="20" width="40" height="80" fill="#fff"/>' + text(200, 56, '500 g')), /over a drawn rect/);
  bad(svg(pair(18, 65, 21, 'D = m/V', 'D = m/V')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">m</text>'), /outside bi-svg/);
  bad(svg(text(200, 56, 'sắt')), /needs two languages/);
  bad(svg(text(200, 56, '3,0 N')), /needs two languages/);
  bad(svg(text(200, 56, '5 g'), 480), /width 480/);
}
function allSvgs(root_) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => {
      if (typeof v[k] === 'string' && v[k].startsWith('<svg')) { if (!isPhoto(v[k])) figs.push([trail + '.' + k, v[k]]); }
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root_, 'steps');
  return figs;
}

/* ================= The widget with the app's own js/components.js (addEventListener(k.slice(2))) and js/svg.js on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.style = {}; this.parentNode = null; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; }, get lastChild() { return this.children[this.children.length - 1] || null; },
    set innerHTML(v) { this.own = String(v); this.children = []; },
    get textContent() { return this.own + this.children.map((c) => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get disabled() { return 'disabled' in this.attrs; }, set disabled(v) { if (v) this.attrs.disabled = ''; else delete this.attrs.disabled; },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild(c) { if (c.tag === '#frag') { c.children.slice().forEach((x) => this.appendChild(x)); return c; } if (c.parentNode) c.parentNode.removeChild(c); this.children.push(c); c.parentNode = this; return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentNode = null; return c; },
    click() { if (this.disabled) return false; (this.ls.click || []).forEach((f) => f({ type: 'click', target: this, currentTarget: this })); return true; },   // a disabled button sends no click
    all(pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach((c) => c.all(pred, out)); return out; },
    text(lang) { return this.className.split(' ').includes(lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map((c) => c.text(lang)).join(''); },
    html() { return this.tag[0] === '#' ? this.own : '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k] + '"').join('') + '>' + this.own + this.children.map((c) => c.html()).join('') + '</' + this.tag + '>'; }
  };
  return { head: new El('head'), getElementById: () => null, createElement: (t) => new El(t), createElementNS: (_, t) => new El(t),
    createTextNode: (s) => { const n = new El('#text'); n.own = String(s); return n; }, createDocumentFragment: () => new El('#frag') };
}
const hiddenIn = (e) => { for (let x = e; x; x = x.parentNode) if (x.hidden) return true; return false; };
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  const env = load({ lessons: [ID] }), K = env.KL, calls = [], wid = K.lessons[ID].steps.explore.widget;
  env.ctx.document = makeDoc();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  let src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { const changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete K.widgets[wid];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const host = env.ctx.document.createElement('div');
  K.widgets[wid](host, { done: (t) => calls.push(t) });
  const role = (r) => host.all((e) => e.getAttribute('data-role') === r && /^(div|button|ol)$/.test(e.tag));   // controls and text, not the drawing
  return { host, calls, role,
    buttons: () => host.all((e) => e.tag === 'button'),
    button: (r, v) => { const b = v === undefined ? role(r)[0] : role(r)[0].all((e) => e.getAttribute('data-value') === String(v))[0]; assert.ok(b && b.tag === 'button', 'button ' + r + ' ' + v); return b; },
    click(r, v) { return this.button(r, v).click(); },
    svg: () => host.all((e) => e.tag === 'svg' && !e.parentNode.hidden)[0].html(),
    says: (lang) => host.all((e) => /\bwk-(value|msg)\b/.test(e.className) && !hiddenIn(e)).map((e) => e.text(lang)).join(' | ') };
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((r) => !(tagAttr(r[1], 'class') || '').split(' ').includes(lang === 'vi' ? 'en' : 'vi')).map((r) => decode(r[2])).join(' · ');
}
function wordsIn(v, lang) {
  const out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach((k) => walk(o[k]));
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callouts, checks, summary, practice, apply. */
function scenes(L, states, lang) {
  const S = L.steps, out = [], add = (name, v, q) => out.push({ name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null });
  add('hook', S.hook); add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach((s, i) => add('widget state ' + i, s[lang]));
  S.why.blocks.forEach((b, i) => { if (b.type === 'chain') b.items.forEach((it, j) => add('chain ' + i + '.' + (j + 1), it)); else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question); });
  S.summary.keyPoints.forEach((k, i) => add('key point ' + (i + 1), k)); add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add(q.id, q, q));
  return out;
}
/** Lower case, decimal point, no blanks inside a number, and one spelling per unit. */
const flat = (s) => s.replace(/\*\*/g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/\s+/g, ' ').toLowerCase().replace(/(\d) (?:litres?|lít)/g, '$1 l');
const measures = (s) => new Set([...flat(s).matchAll(/(?<![\d.])(\d+(?:\.\d+)?) (mol|amu|g\/cm³|kg\/m³|g\/ml|n\/kg|cm³|cm²|m³|m²|cm|ml|kg|pa|g|n|l|m)(?![a-z0-9³²\/à-ỹ])/g)].map((r) => r[1] + ' ' + r[2]));
/** Questions whose result (RESULT[id], a measure), whose right option, or whose whole set of given measures was already seen earlier. */
function seenBefore(L, states, RESULT) {
  const bad = [];
  ['vi', 'en'].forEach((lang) => {
    const list = scenes(L, states, lang);
    list.forEach((sc, i) => {
      if (!sc.q) return;
      const own = sc.q.prompt[lang] + ' · ' + (sc.q.figure && !isPhoto(sc.q.figure.svg) ? svgWords(sc.q.figure.svg, lang) + ' · ' + sc.q.figure.alt[lang] : '');
      const given = [...measures(own)], right = sc.q.options ? flat(sc.q.options.find((o) => o.correct).text[lang]) : null;
      list.slice(0, i).forEach((old) => {
        const seen = measures(old.text);
        (RESULT[sc.q.id] || []).forEach((r) => { if (seen.has(r)) bad.push(lang + ' ' + sc.q.id + ': result ' + r + ' already in ' + old.name); });
        if (right && right.length > 8 && flat(old.text).includes(right)) bad.push(lang + ' ' + sc.q.id + ': right option already in ' + old.name);
        if (given.length >= 2 && given.every((g) => seen.has(g))) bad.push(lang + ' ' + sc.q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
const wordCount = (s) => s.split(/\s+/).filter(Boolean).length;
const numbersIn = (s) => [...flat(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g)].map((r) => Number(r[0]));
function checkWording(L, places, longest) {
  const qs = L.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(L.steps.practice.questions, L.steps.apply.questions), sorted = (a) => a.sort((x, y) => x - y);
  assert.deepEqual(Object.fromEntries(qs.filter((q) => q.options).map((q) => [q.id, q.options.map((o) => (o.correct ? 1 : 0)).join('')])), places, 'right options at their places');
  qs.forEach((q) => {
    assert.deepEqual(sorted(numbersIn(q.prompt.vi)), sorted(numbersIn(q.prompt.en)), q.id + ' same numbers in VI and EN');
    assert.ok(wordCount(q.prompt.vi) <= longest && wordCount(q.prompt.en) <= longest + 10, q.id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
    (q.options || q.items || []).forEach((o, i) => assert.deepEqual(sorted(numbersIn(o.text.vi)), sorted(numbersIn(o.text.en)), q.id + ' option ' + i));
    if (q.options) ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, q.options.length, q.id); q.options.forEach((o) => assert.ok(o.feedback && o.feedback[l], q.id + ' feedback')); });
  });
}


/* ================= 6. the widget, played with real events ================= */
const pickIt = (w, id, n) => { if (id) w.click('substance', id); if (n) w.click('amount', n); };
/** Every state a pupil can see: opening, ten substances at four amounts, five balloons. visit(name) */
function widgetStates(w, visit) {
  visit('open');
  m.SUBSTANCES.forEach((s) => m.AMOUNTS.forEach((n) => { pickIt(w, s.id, n); visit(s.id + '@' + n); }));
  w.click('mode', 'balloon'); visit('balloon open');
  m.GASES.forEach((g) => { w.click('gas', g); visit('balloon ' + g); });
  w.click('mode', 'scale');
}
test('widget: each task ticks when its text is followed, once, and never for less', () => {
  const ids = steps.explore.tasks.map((t) => t.id);
  let w = mount(); same(w.calls, [], 'nothing is done on opening');
  w.click('mode', 'balloon'); w.click('mode', 'scale'); same(w.calls, [], 'switching games does nothing');
  pickIt(w, 'C'); pickIt(w, 'H2O'); same(w.calls, []); pickIt(w, 'Fe'); same(w.calls, ['one-mol'], 'C, H2O and Fe at 1 mol');
  pickIt(w, null, 1.5); same(w.calls, ['one-mol']); pickIt(w, null, 3); same(w.calls, ['one-mol', 'double'], 'iron from 1 up to 3 mol');
  pickIt(w, 'O2'); same(w.calls.length, 2, 'one gas'); pickIt(w, 'N2'); same(w.calls, ['one-mol', 'double', 'gas'], 'two gases at 3 mol');
  w.click('mode', 'balloon'); w.click('gas', 'N2'); w.click('gas', 'H2'); same(w.calls.length, 3); w.click('gas', 'CO2'); same(w.calls, ids, 'H2 and CO2');
  widgetStates(w, () => {}); same(w.calls, ids, 'each task is reported once');

  const calls = (...seq) => { const x = mount(); seq.forEach(([id, n]) => pickIt(x, id, n)); return x.calls; };
  same(calls([null, 3]), ['double'], 'limestone, shown at 1 mol, up to 3 mol');
  /* not what the text of "double" says: no tick */
  same(calls([null, 4], ['H2O'], [null, 3], [null, 1]), [], '3 down to 1');
  same(calls([null, 4], ['H2O'], [null, 3], ['Fe', 1]), [], 'water at 3, iron at 1');
  same(calls(['H2O'], ['Fe', 4], [null, 3]), ['double'].slice(1), 'iron 4 down to 3, although it was at 1');
  same(calls([null, 1.5], ['H2O'], [null, 3]), [], 'water never seen at 1 mol');
  same(calls(['H2O'], [null, 1.5], ['Fe'], [null, 3]), [], 'another substance in between');
  same(calls(['H2O'], [null, 1.5], [null, 3]), ['double'], '1, 1.5, 3 of water still goes up');
  /* other tasks: too little */
  same(calls(['C'], ['H2O', 1.5], ['Fe']), [], 'iron only at 1.5 mol'); same(calls(['N2'], ['C'], [null, 1.5], ['O2']), [], 'two gases, different amounts');
  same(calls(['N2'], ['Fe'], ['C']), [], 'one gas and two solids');
  /* negative: onClick never fires in the app */
  const broken = mount((s) => s.replace(/\bonclick:/g, 'onClick:')); pickIt(broken, null, 3); same(broken.calls, []);
});

test('widget: buttons are built once, tell their state, and every message is true', () => {
  const w = mount(), before = w.buttons(); assert.equal(before.length, 2 + 10 + 4 + 5);
  ['mode', 'substance', 'amount', 'gas'].forEach((r) => { assert.match(w.role(r)[0].className, /\bwk-seg\b/); assert.ok(w.role(r)[0].getAttribute('aria-label')); });
  const on = (r) => { const p = w.role(r)[0].children.filter((b) => b.getAttribute('aria-pressed') === 'true'); assert.equal(p.length, 1, r); return p[0].getAttribute('data-value'); };
  let n = 0;
  widgetStates(w, (name) => {
    n++;
    const vi = w.says('vi'), en = w.says('en');
    assert.doesNotMatch(vi, /\d\.\d/, name); assert.doesNotMatch(en, /\d,\d/, name);
    if (on('mode') === 'balloon') {
      const g = on('gas'), d = m.molarMass(g) / 29, f = Math.abs(d - 1) < 0.05 ? 'about' : d < 1 ? 'up' : 'down';
      assert.ok(w.svg().includes('data-float="' + f + '"')); assert.ok(en.includes(m.num(d, 'en', 2)), en);
      assert.match(en, { up: /lighter than air .* rises/, down: /heavier than air .* sinks/, about: /almost the same as air/ }[f]);
      assert.equal(/never make a real balloon/.test(en), ['H2', 'CH4'].includes(g), g);
      return;
    }
    const id = on('substance'), k = +on('amount'), r = m.reading(id, k), gas = m.isGas(id);
    ['vi', 'en'].forEach((l) => { const s = l === 'vi' ? vi : en; assert.ok(s.includes('= ' + m.num(r.m, l) + ' g') && s.includes(m.sci(k, l)), name); assert.equal(s.includes(m.num(m.gasVolume(k), l) + ' L') && gas, gas, name); });
    assert.equal(/does not apply|does not use/.test(en), !gas, name);
    const svg = w.svg(); same(readings(svg), [m.num(r.m, 'en') + ' g']); assert.equal(packetsOf(svg), Math.ceil(k)); assert.equal(gasBoxes(svg), gas ? Math.ceil(k) : 0);
  });
  assert.equal(n, 1 + 40 + 1 + 5);
  const after = w.buttons(); assert.equal(after.length, before.length); after.forEach((b, i) => assert.equal(b, before[i], 'the button in use is not rebuilt'));
  assert.doesNotMatch(w.host.text('vi') + w.host.text('en'), /Bơm bóng bằng|Fill the balloon/, 'no instruction to fill a balloon');
});

/* ================= 7. nothing is solved or shown before its question ================= */
const RESULT = { 'c-o2-mass': ['34 g'], 'c-n2-volume': ['123.95 l', '140 g'], 'p-swap': ['6 mol'], 'p-moles-co2': ['2 mol'], 'p-particles': ['0.5 mol'], 'p-same-volume': ['11 g', '0.25 mol'],
  'p-steps': ['61.975 l', '2.5 mol'], 'a-co2-mass': ['8.8 g', '0.2 mol'], 'a-water-mol': ['36 g'], 'a-nh3': ['17 kg', '17000 g'] };
test('no result, right option or whole set of data was seen before its question', () => {
  const L = JSON.parse(JSON.stringify(lesson)), states = [], names = [], w = mount();
  widgetStates(w, (name) => { names.push(name); states.push({ vi: w.says('vi') + ' · ' + svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + svgWords(w.svg(), 'en') }); });
  /* the only number met before: 3 mol of carbon also weigh 36 g; that is another substance and another question */
  const c3 = names.indexOf('C@3');
  same(seenBefore(L, states, RESULT), ['vi', 'en'].map((l) => l + ' a-water-mol: result 36 g already in widget state ' + c3));
  /* the data of the changed questions are new as well */
  [['c-o2-mass', /h₂o₂/], ['c-n2-volume', /(?<![\d.])5 mol/], ['c-ch4-air', /c₂h₂|0\.90/], ['p-liquid-error', /2\.479/], ['p-swap', /(?<![\d.])192(?!\d)/], ['p-same-volume', /(?<![\d.])7 g/], ['p-steps', /(?<![\d.])40 g/], ['a-well', /giếng .*(co₂|đáy)|well .*(co₂|bottom)/], ['a-nh3', /nh₃/]].forEach(([id, re]) => ['vi', 'en'].forEach((l) => {
    const list = scenes(L, states, l), k = list.findIndex((s) => s.name === id); assert.ok(k > 0, id);
    list.slice(0, k).forEach((s) => assert.doesNotMatch(flat(s.text), re, id + ' data in ' + s.name));
  }));
  const has = (list, re) => assert.ok(list.some((x) => re.test(x)), re + ' in ' + JSON.stringify(list.slice(0, 4)));
  has(seenBefore(L, states.concat([{ vi: 'V = 5 × 24,79 = 123,95 L', en: 'V = 5 × 24.79 = 123.95 L' }]), RESULT), /c-n2-volume: result 123\.95 l already in widget/);
  const at = L.steps.why.blocks.findIndex((b) => b.type === 'callout'), copy = (text) => { const c = JSON.parse(JSON.stringify(L)); c.steps.why.blocks[at].text = text; return seenBefore(c, states, RESULT); };
  has(copy(practiceOf('p-liquid-error').prompt), /p-liquid-error: data /); has(copy(applyOf('a-well').options[0].text), /a-well: right option already in why/);
});

test('wording: right options at their places, same numbers in VI and EN, short prompts', () => {
  checkWording(lesson, { 'c-o2-mass': '100', 'c-n2-volume': '100', 'c-ch4-air': '100', 'p-liquid-error': '1000', 'p-swap': '100', 'p-same-volume': '100', 'a-gas-leak': '100', 'a-well': '100', 'a-water-mol': '100', 'a-nh3': '100' }, 38);
});

test('Rule 91: every figure, every widget state, negative self-tests', () => {
  const svgs = allSvgs(steps); assert.ok(svgs.length >= 25, 'lesson figures ' + svgs.length);
  svgs.forEach(([p, s]) => checkRule91Svg(s, p));
  assert.ok(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8').includes('html[data-lang="both"] .c8m svg text.reading.en{display:none}'));
  const w = mount(); widgetStates(w, (name) => checkRule91Svg(w.svg(), 'widget ' + name));
  rule91Negatives();
});

test('the lesson passes the repository validator', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});
