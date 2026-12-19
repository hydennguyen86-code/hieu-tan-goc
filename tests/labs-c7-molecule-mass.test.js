'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['c7-molecules'], now: '2026-12-19T09:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/c7-molecule-mass.js');
  return e.KL;
}
function allCombos(lab) {
  const ctrls = Array.from(lab.model.controls);
  let rows = [{}];
  for (const c of ctrls) {
    const next = [];
    for (const r of rows) for (const val of Array.from(c.values)) next.push(Object.assign({}, r, { [c.id]: val }));
    rows = next;
  }
  return rows;
}
const lab = env().labs.get('c7-molecule-mass');

test('c7-molecule-mass: 6 combos, countable spheres, formula mass, proportional scale vs 29 amu, font >= 18', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 6);

  const ATOM = { H: 1, C: 12, N: 14, O: 16 };
  const FORMULAS = {
    H2:  { H: 2 },
    O2:  { O: 2 },
    H2O: { H: 2, O: 1 },
    CO2: { C: 1, O: 2 },
    NH3: { N: 1, H: 3 },
    CH4: { C: 1, H: 4 }
  };

  for (const v of combos) {
    const comp = FORMULAS[v.mol];
    const wantAtoms = Object.values(comp).reduce((a, b) => a + b, 0);
    const wantMass = Object.entries(comp).reduce((a, [el, cnt]) => a + ATOM[el] * cnt, 0);

    const svg = lab.model.draw(v);

    // Countable spheres = exact atom count
    const drawnAtoms = (svg.match(/data-atom="1"/g) || []).length;
    assert.equal(drawnAtoms, wantAtoms, `atom count mismatch for ${v.mol}`);
    for (const [el, cnt] of Object.entries(comp)) {
      const re = new RegExp(`data-atom="1" data-el="${el}"`, 'g');
      assert.equal((svg.match(re) || []).length, cnt, `element ${el} count mismatch for ${v.mol}`);
    }

    // Proportional marker position on 0..50 scale (x0=30, span=340)
    const mMarker = svg.match(/data-mass-marker="1" data-amu="(\d+)" cx="([\d.]+)"/);
    assert.ok(mMarker, `missing mass marker for ${v.mol}`);
    assert.equal(Number(mMarker[1]), wantMass);
    const wantCx = 30 + (wantMass / 50) * 340;
    assert.ok(Math.abs(Number(mMarker[2]) - wantCx) < 0.05, `marker cx mismatch for ${v.mol}: ${mMarker[2]} vs ${wantCx}`);

    // All vi text >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);

    // Air comparison (vs 29 amu)
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${wantMass} amu`), `readout missing mass for ${v.mol}`);
    if (wantMass > 29) {
      assert.ok(roVi.includes('Nặng hơn không khí'), `expected heavier than air for ${v.mol}`);
    } else {
      assert.ok(roVi.includes('Nhẹ hơn không khí'), `expected lighter than air for ${v.mol}`);
    }
  }
});

test('c7-molecule-mass: 3 transfer questions and independent atomic-mass checks', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-mm-so2', 'xp-mm-error', 'xp-mm-when']);
  assert.equal(lab.predict.answer, 0);

  assert.equal(32 + 2 * 16, 64);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '64 amu');

  const nh3 = 14 + 3 * 1;
  const h2o = 2 * 1 + 16;
  assert.equal(nh3, 17);
  assert.equal(h2o, 18);
  assert.ok(nh3 < h2o);
  const errRight = lab.transfer[1].options[lab.transfer[1].correct].text.vi;
  assert.ok(errRight.includes('17') && errRight.includes('18'));

  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('cùng một loại nguyên tử'));
});
