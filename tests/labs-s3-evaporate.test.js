'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-states'], now: '2026-12-19T09:46:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-evaporate.js');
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
const lab = env().labs.get('s3-evaporate');

test('s3-evaporate: 9 combos, independent remaining water, proportional level, 10 countable 10ml ticks, fridge always loses water, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  const rates = { fridge: 5, room: 15, sun: 30 };

  for (const v of combos) {
    const lost = rates[v.place] * v.days;
    const left = 100 - lost;
    assert.ok(lost > 0, `water must evaporate (> 0 ml lost) even in ${v.place}`);
    if (v.place === 'fridge') assert.ok(lost > 0 && left < 100);

    const svg = lab.model.draw(v);

    // 10 countable 10 ml ticks (10, 20, ..., 100)
    const ticks = [...svg.matchAll(/data-tick="10ml" data-ml="(\d+)"/g)].map(m => Number(m[1]));
    assert.equal(ticks.length, 10, `expected 10 ticks of 10 ml, got ${ticks.length}`);
    assert.deepEqual(ticks, [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);

    // Proportional water height (hMax = 160 px for 100 ml -> 1.6 px/ml)
    const wm = svg.match(/data-water="1" data-ml="(\d+)"[^>]*height="([\d.]+)"/);
    assert.ok(wm, `missing water rect for ${v.place},${v.days}`);
    assert.equal(Number(wm[1]), left);
    const h = Number(wm[2]);
    assert.ok(Math.abs(h - left * 1.6) < 0.2, `water height mismatch: ${h} vs ${left * 1.6}`);

    // Readout contains exact left and lost values
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(String(left)) && roVi.includes(String(lost)), `readout missing numbers: ${roVi}`);

    // Grade 3 font >= 22 and no %, decimals, >=/<=
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol in readout: ${roVi}`);
  }
});

test('s3-evaporate: 3 transfer questions, independent math, no new "chỉ bay hơi khi"', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ev-left', 'xp-ev-error', 'xp-ev-dry']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(200 - 20 * 3, 140);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '140 ml');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('không sôi'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('nắng'));

  // Done and limit must not assert "nước chỉ bay hơi khi ..."
  assert.equal(/nước chỉ bay hơi khi/i.test(lab.done.vi + ' ' + lab.explain.limit.vi), false);
});
