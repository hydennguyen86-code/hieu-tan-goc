'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c8-salts';
const WIDGET = 'c8-salts/salt-builder';

test('c8-salts/salt-builder: formula, IUPAC name, Bảng 11.3 solubility & tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  assert.equal(M.formula('Na', 'Cl'), 'NaCl');
  assert.equal(M.formula('Ca', 'Cl'), 'CaCl₂');
  assert.equal(M.formula('Ba', 'SO4'), 'BaSO₄');
  assert.equal(M.formula('Al', 'SO4'), 'Al₂(SO₄)₃');
  assert.equal(M.formula('Al', 'PO4'), 'AlPO₄');
  assert.equal(M.formula('Ca', 'PO4'), 'Ca₃(PO₄)₂');
  assert.equal(M.formula('Fe2', 'NO3'), 'Fe(NO₃)₂');

  assert.equal(M.name('Na', 'Cl').vi, 'Sodium chloride');
  assert.equal(M.name('Fe2', 'SO4').vi, 'Iron(II) sulfate');

  /* Bảng 11.3 (SGK KHTN 8 KNTT, tr. 49) */
  assert.equal(M.soluble('Na', 'Cl'), 't');
  assert.equal(M.soluble('Ag', 'Cl'), 'k');
  assert.equal(M.soluble('Ba', 'SO4'), 'k');
  assert.equal(M.soluble('Ca', 'SO4'), 'i');
  assert.equal(M.soluble('Ag', 'SO4'), 'i');
  assert.equal(M.soluble('Na', 'CO3'), 't');
  assert.equal(M.soluble('Ca', 'CO3'), 'k');
  assert.equal(M.soluble('Cu', 'CO3'), '-');
  assert.equal(M.soluble('Al', 'CO3'), '-');
  assert.equal(M.soluble('Ca', 'PO4'), 'k');
  for (const c of Array.from(M.CATIONS)) {
    assert.equal(M.soluble(c.id, 'NO3'), 't');
  }

  const done = M.tasksDone({ seen: { 'Ag:Cl': true, 'Ba:SO4': true, 'Na:CO3': true } });
  assert.deepEqual(Array.from(Object.keys(done)).sort(), ['t-agcl', 't-baso4', 't-naco3']);
});

test('c8-salts lesson: countable ions in hook SVG, balanced equations, safety callout, connect SVG & links', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  const hookSvg = L.steps.hook.figure.svg;
  assert.equal((hookSvg.match(/class="ion-na"/g) || []).length, 3);
  assert.equal((hookSvg.match(/class="ion-cl"/g) || []).length, 3);

  const ironSvg = L.steps.why.blocks[0].items[0].svg;
  assert.ok(ironSvg.includes('Fe + CuSO₄ → FeSO₄ + Cu'));

  const connectQ = L.steps.practice.questions.find((q) => q.kind === 'connect');
  assert.ok(connectQ && connectQ.figure && connectQ.figure.svg.includes('BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl'));

  assert.equal(L.steps.why.blocks.some((b) => b.type === 'callout' && b.kind === 'warning'), true);

  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-acids-bases'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-oxides'));
  assert.ok(L.steps.summary.links.some((x) => x.lesson === 'c8-solutions'));
});
