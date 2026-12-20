'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['c7-valence'], now: '2026-12-18T08:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/c7-valence.js');
  return e.KL;
}

const VAL_A = { Na: 1, Mg: 2, Al: 3 };
const VAL_B = { Cl: 1, O: 2, NO3: 1 };
const EXPECTED = {
  'Na+Cl': 'NaCl',
  'Na+O': 'Na₂O',
  'Na+NO3': 'NaNO₃',
  'Mg+Cl': 'MgCl₂',
  'Mg+O': 'MgO',
  'Mg+NO3': 'Mg(NO₃)₂',
  'Al+Cl': 'AlCl₃',
  'Al+O': 'Al₂O₃',
  'Al+NO3': 'Al(NO₃)₃'
};

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

test('c7-valence: tối giản x, y, cân bằng a*x = b*y, số nguyên tử, số đường nối và đủ 9 công thức chuẩn', () => {
  const lab = env().labs.get('c7-valence');
  const aVals = lab.model.controls.find((c) => c.id === 'A').values;
  const bVals = lab.model.controls.find((c) => c.id === 'B').values;
  assert.deepEqual(aVals, ['Na', 'Mg', 'Al']);
  assert.deepEqual(bVals, ['Cl', 'O', 'NO3']);

  for (const A of aVals) {
    for (const B of bVals) {
      const a = VAL_A[A], b = VAL_B[B];
      const g = gcd(a, b);
      const x = b / g, y = a / g;
      assert.equal(gcd(x, y), 1);
      assert.equal(a * x, b * y);

      const svg = lab.model.draw({ A, B });
      const countA = (svg.match(/data-atom="A"/g) || []).length;
      const countB = (svg.match(/data-atom="B"/g) || []).length;
      const countBonds = (svg.match(/data-bond="true"/g) || []).length;

      assert.equal(countA, x, `atom A count for ${A}+${B}`);
      assert.equal(countB, y, `atom B count for ${A}+${B}`);
      assert.equal(countBonds, a * x, `bond count for ${A}+${B}`);

      const expFormula = EXPECTED[`${A}+${B}`];
      assert.ok(svg.replace(/\u200B/g, '').includes(expFormula), `missing formula ${expFormula} in SVG`);
      const readout = lab.model.readout({ A, B }).map((l) => l.vi).join(' ').replace(/\u200B/g, '');
      assert.ok(readout.includes(expFormula), `missing formula ${expFormula} in readout`);
    }
  }
});

test('c7-valence: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('c7-valence');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. Ca (II) + SO4 (II) -> gcd(2,2)=2 -> x=1, y=1 -> CaSO4
  assert.equal(2 / gcd(2, 2), 1);
  assert.ok(byId['xp-va-caso4'].options[byId['xp-va-caso4'].correct].text.vi.includes('CaSO₄'));

  // 2. Al3O2 fails valence rule: 3*3 = 9 != 2*2 = 4; Al2O3 satisfies 3*2 = 2*3 = 6
  assert.notEqual(3 * 3, 2 * 2);
  assert.equal(3 * 2, 2 * 3);
  assert.ok(byId['xp-va-error'].options[byId['xp-va-error'].correct].text.vi.includes('Al₂O₃'));

  // 3. Fe2O3 with O (II): a * 2 = 2 * 3 = 6 -> a = 3 (III)
  assert.equal((2 * 3) / 2, 3);
  assert.equal(byId['xp-va-fe'].options[byId['xp-va-fe'].correct].text.vi, 'III');
});
