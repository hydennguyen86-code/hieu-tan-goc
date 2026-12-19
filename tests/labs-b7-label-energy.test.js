'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-meal-energy'], now: '2026-12-19T09:28:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-label-energy.js');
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
const lab = env().labs.get('b7-label-energy');

test('b7-label-energy: 9 combos, exact integer energy, proportional bar heights, equal cases, font >= 18', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  for (const v of combos) {
    // Independent integer calculation
    const gx = v.nx * 40;
    const gy = v.ny * 72;
    const ex = (450 * gx) / 100;
    const ey = (250 * gy) / 100;
    assert.equal(Number.isInteger(ex), true);
    assert.equal(Number.isInteger(ey), true);
    assert.equal(ex, v.nx * 180);
    assert.equal(ey, v.ny * 180);

    const svg = lab.model.draw(v);

    // Check bar heights are proportional to energy (maxH = 126 for 540 kcal)
    const mx = svg.match(/data-bar="x" data-kcal="(\d+)"[^>]*height="([\d.]+)"/);
    const my = svg.match(/data-bar="y" data-kcal="(\d+)"[^>]*height="([\d.]+)"/);
    assert.ok(mx && my, `missing bars for ${v.nx},${v.ny}`);
    assert.equal(Number(mx[1]), ex);
    assert.equal(Number(my[1]), ey);
    const hx = Number(mx[2]);
    const hy = Number(my[2]);
    assert.ok(Math.abs(hx - (ex / 540) * 126) < 0.05, `bar X height mismatch: ${hx}`);
    assert.ok(Math.abs(hy - (ey / 540) * 126) < 0.05, `bar Y height mismatch: ${hy}`);

    // All vi text >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);

    // Readout & equal cases
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(String(ex)) && roVi.includes(String(ey)));
    if (v.nx === v.ny) {
      assert.ok(roVi.includes('bằng nhau'), `equal case readout missing "bằng nhau" for ${v.nx}=${v.ny}: ${roVi}`);
      assert.equal(hx, hy, 'equal energy bars must have identical height');
    }
  }
});

test('b7-label-energy: 3 transfer questions, independent math including xp-le-error numbers', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-le-yogurt', 'xp-le-error', 'xp-le-when']);
  assert.equal(lab.predict.answer, 0);

  // Independent checks
  assert.equal((100 * 120) / 100, 120);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '120 kcal');

  const pKcal = (60 * 220) / 100;
  const qKcal = (90 * 110) / 100;
  assert.equal(pKcal, 132);
  assert.equal(qKcal, 99);
  assert.ok(pKcal > qKcal);
  const errRight = lab.transfer[1].options[lab.transfer[1].correct].text.vi;
  assert.ok(errRight.includes('132') && errRight.includes('99'));

  assert.equal(lab.transfer[2].options[lab.transfer[2].correct].text.vi, 'Khi hai phần ăn nặng bằng nhau');

  // Sufficient condition wording check (no "chỉ khi" in explain/limit/done)
  const rulesText = lab.explain.limit.vi + ' ' + lab.done.vi;
  assert.equal(/chỉ khi/i.test(rulesText), false, 'Limit/done must use sufficient condition, not "chỉ khi"');
});
