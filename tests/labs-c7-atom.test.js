'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['c7-atom'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/c7-atom.js');
  return e.KL;
}

const BASE_N = { 1: 0, 2: 2, 3: 4, 4: 5, 5: 6, 6: 6, 7: 7, 8: 8 };
const NAMES = { 1: 'Hydrogen', 2: 'Helium', 3: 'Lithium', 4: 'Beryllium', 5: 'Boron', 6: 'Carbon', 7: 'Nitrogen', 8: 'Oxygen' };

test('c7-atom: số proton, neutron, electron từng lớp và readout đúng cho cả 24 tổ hợp', () => {
  const lab = env().labs.get('c7-atom');
  const pVals = lab.model.controls.find((c) => c.id === 'p').values;
  const changes = lab.model.controls.find((c) => c.id === 'change').values;
  assert.deepEqual(pVals, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.deepEqual(changes, ['keep', 'add-n', 'sub-e']);

  for (const p of pVals) {
    for (const change of changes) {
      const svg = lab.model.draw({ p, change });
      const expN = BASE_N[p] + (change === 'add-n' ? 1 : 0);
      const expE = p - (change === 'sub-e' ? 1 : 0);
      const expE1 = Math.min(expE, 2);
      const expE2 = Math.max(0, expE - 2);
      const expMass = p + expN;

      const gotP = (svg.match(/data-part="p"/g) || []).length;
      const gotN = (svg.match(/data-part="n"/g) || []).length;
      const gotE = (svg.match(/data-part="e"/g) || []).length;
      const gotE1 = (svg.match(/data-shell="1"/g) || []).length;
      const gotE2 = (svg.match(/data-shell="2"/g) || []).length;

      assert.equal(gotP, p, `p count for p=${p}, change=${change}`);
      assert.equal(gotN, expN, `n count for p=${p}, change=${change}`);
      assert.equal(gotE, expE, `e count for p=${p}, change=${change}`);
      assert.equal(gotE1, expE1, `shell 1 for p=${p}, change=${change}`);
      assert.equal(gotE2, expE2, `shell 2 for p=${p}, change=${change}`);
      assert.ok(gotE1 <= 2 && gotE2 <= 8);

      const readout = lab.model.readout({ p, change }).map((l) => l.vi).join(' ');
      assert.ok(readout.includes(NAMES[p]), readout);
      assert.ok(readout.includes(`${expMass} amu`), readout);
      if (change === 'sub-e') assert.ok(readout.includes('+1'), readout);
      else assert.ok(readout.includes('(0)'), readout);
    }
  }
});

test('c7-atom: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('c7-atom');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 11p, 12n, 10e -> Sodium (p=11), charge = 11 - 10 = +1
  assert.equal(11 - 10, 1);
  assert.ok(byId['xp-at-ion'].options[byId['xp-at-ion'].correct].text.vi.includes('Sodium, điện tích +1'));

  // 2. X (6p,6n -> 12 amu) vs Y (6p,8n -> 14 amu): same element Carbon, Y heavier
  assert.ok(6 + 8 > 6 + 6);
  assert.ok(byId['xp-at-isotope'].options[byId['xp-at-isotope'].correct].text.vi.toLowerCase().includes('carbon'));
  assert.ok(byId['xp-at-isotope'].options[byId['xp-at-isotope'].correct].text.vi.includes('nặng hơn'));

  // 3. Counterexample to "every atom has n == p": Hydrogen (1p, 0n)
  assert.notEqual(BASE_N[1], 1);
  assert.ok(byId['xp-at-counter'].options[byId['xp-at-counter'].correct].text.vi.includes('Hydrogen'));
});
