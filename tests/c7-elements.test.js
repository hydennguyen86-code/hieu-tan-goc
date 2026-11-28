/* [Opus-C] Pure model + data of the periodic-table widget (lessons/c7-elements/widgets.js). Every cell is checked. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-atom', 'c7-elements'] });
const m = KL.widgets['c7-elements/table'].model;

// Independent reference: Z, symbol, IUPAC name, school-rounded mass, shells, period, A-group, kind
const REF = [
  [1, 'H', 'hydrogen', 1, [1], 1, 'IA', 'nonmetal'], [2, 'He', 'helium', 4, [2], 1, 'VIIIA', 'noble'],
  [3, 'Li', 'lithium', 7, [2, 1], 2, 'IA', 'metal'], [4, 'Be', 'beryllium', 9, [2, 2], 2, 'IIA', 'metal'],
  [5, 'B', 'boron', 11, [2, 3], 2, 'IIIA', 'nonmetal'], [6, 'C', 'carbon', 12, [2, 4], 2, 'IVA', 'nonmetal'],
  [7, 'N', 'nitrogen', 14, [2, 5], 2, 'VA', 'nonmetal'], [8, 'O', 'oxygen', 16, [2, 6], 2, 'VIA', 'nonmetal'],
  [9, 'F', 'fluorine', 19, [2, 7], 2, 'VIIA', 'nonmetal'], [10, 'Ne', 'neon', 20, [2, 8], 2, 'VIIIA', 'noble'],
  [11, 'Na', 'sodium', 23, [2, 8, 1], 3, 'IA', 'metal'], [12, 'Mg', 'magnesium', 24, [2, 8, 2], 3, 'IIA', 'metal'],
  [13, 'Al', 'aluminium', 27, [2, 8, 3], 3, 'IIIA', 'metal'], [14, 'Si', 'silicon', 28, [2, 8, 4], 3, 'IVA', 'nonmetal'],
  [15, 'P', 'phosphorus', 31, [2, 8, 5], 3, 'VA', 'nonmetal'], [16, 'S', 'sulfur', 32, [2, 8, 6], 3, 'VIA', 'nonmetal'],
  [17, 'Cl', 'chlorine', 35.5, [2, 8, 7], 3, 'VIIA', 'nonmetal'], [18, 'Ar', 'argon', 40, [2, 8, 8], 3, 'VIIIA', 'noble'],
  [19, 'K', 'potassium', 39, [2, 8, 8, 1], 4, 'IA', 'metal'], [20, 'Ca', 'calcium', 40, [2, 8, 8, 2], 4, 'IIA', 'metal']
];

test('every one of the 20 cells: Z, symbol, name, mass, shells, period, group, kind', () => {
  assert.equal(m.COUNT, 20);
  REF.forEach(([z, sym, name, mass, shells, period, group, kind]) => {
    const e = m.element(z);
    assert.equal(e.z, z); assert.equal(e.symbol, sym, 'Z=' + z); assert.equal(e.name, name, 'Z=' + z);
    assert.equal(e.mass, mass, 'mass Z=' + z); assert.deepEqual(Array.from(e.shells), shells, 'shells Z=' + z);
    assert.equal(e.period, period, 'period Z=' + z); assert.equal(m.groupName(z), group, 'group Z=' + z);
    assert.equal(e.kind, kind, 'kind Z=' + z);
  });
});

test('period = number of shells; A-group = outer electrons, except helium in VIIIA', () => {
  for (let z = 1; z <= 20; z++) {
    const e = m.element(z);
    assert.equal(e.period, e.shells.length);
    if (z !== 2) assert.equal(e.group, e.outer);
  }
  assert.equal(m.element(2).outer, 2); assert.equal(m.group(2), 8);
});

test('the table is ordered by proton number, not by mass (Ar before K)', () => {
  const inv = Array.from(m.massInversions(), (p) => p.join('>'));
  assert.deepEqual(inv, ['Ar>K']);
  assert.ok(m.element(18).mass > m.element(19).mass);
});

test('grid positions are unique and same-group elements share outer electrons', () => {
  const seen = {};
  for (let z = 1; z <= 20; z++) {
    const p = m.position(z), key = p.row + ',' + p.col;
    assert.ok(!seen[key], 'two elements in cell ' + key); seen[key] = true;
    assert.equal(m.atPosition(p.row, p.col), z);
  }
  assert.equal(m.element(11).outer, m.element(19).outer);     // Na and K
  assert.notEqual(m.element(11).outer, m.element(12).outer);  // Na and Mg
  assert.equal(m.element(9).group, m.element(17).group);       // F and Cl
});

test('mystery check reports row / column agreement', () => {
  assert.equal(m.check(16, 16).ok, true);
  const r = m.check(16, 8);   // S vs O: same group, different period
  assert.equal(r.ok, false); assert.equal(r.sameGroup, true); assert.equal(r.samePeriod, false);
  const q = m.check(16, 15);  // S vs P: same period, different group
  assert.equal(q.samePeriod, true); assert.equal(q.sameGroup, false);
});

test('data agrees with the atom workshop of the previous lesson', () => {
  const atom = KL.widgets['c7-atom/builder'].model;
  for (let z = 1; z <= 20; z++) {
    assert.equal(atom.element(z).symbol, m.element(z).symbol);
    assert.equal(atom.element(z).en, m.element(z).name);
    assert.deepEqual(Array.from(atom.shells(z)), Array.from(m.element(z).shells));
  }
  assert.equal(m.massText(35.5, 'vi'), '35,5'); assert.equal(m.massText(35.5, 'en'), '35.5');
});
