'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-seed-germination'], now: '2026-12-19T09:14:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-seed-sample.js');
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
const lab = env().labs.get('b7-seed-sample');

test('b7-seed-sample: 6 combos, exact seed dots & sprouts, integer % math, font >= 18', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 6);

  const expected = {
    4:   { a: 3,  b: 2,  pA: 75, pB: 50 },
    20:  { a: 16, b: 15, pA: 80, pB: 75 },
    100: { a: 79, b: 80, pA: 79, pB: 80 }
  };

  for (const v of combos) {
    const exp = expected[v.n];
    // Independent integer percentage calculation
    assert.equal((exp.a * 100) / v.n, exp.pA);
    assert.equal((exp.b * 100) / v.n, exp.pB);

    const svg = lab.model.draw(v);

    // Exact countable seeds and sprouts for pack A and pack B
    const aSeeds = (svg.match(/data-pack="a" data-seed="1"/g) || []).length;
    const bSeeds = (svg.match(/data-pack="b" data-seed="1"/g) || []).length;
    const aSprouts = (svg.match(/data-pack="a" data-seed="1" data-sprouted="1"/g) || []).length;
    const bSprouts = (svg.match(/data-pack="b" data-seed="1" data-sprouted="1"/g) || []).length;
    assert.equal(aSeeds, v.n, `pack A seed count mismatch for n=${v.n}`);
    assert.equal(bSeeds, v.n, `pack B seed count mismatch for n=${v.n}`);
    assert.equal(aSprouts, exp.a, `pack A sprout count mismatch for n=${v.n}`);
    assert.equal(bSprouts, exp.b, `pack B sprout count mismatch for n=${v.n}`);

    // All vi text >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${exp.pA}%`) && roVi.includes(`${exp.pB}%`), `readout missing % for n=${v.n}: ${roVi}`);
  }
});

test('b7-seed-sample: 3 transfer questions and independent integer % check', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ss-rate', 'xp-ss-two', 'xp-ss-design']);
  assert.equal(lab.predict.answer, 0);

  // Independent check for xp-ss-rate: (42 * 100) / 50 = 84
  assert.equal((42 * 100) / 50, 84);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '84%');
});
