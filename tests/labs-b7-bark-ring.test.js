'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-plant-transport'], now: '2026-12-19T10:55:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-bark-ring.js');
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
const lab = env().labs.get('b7-bark-ring');

test('b7-bark-ring: 6 combos, exact swelling table, proportional bulge, fresh leaves, exact readout, Grade 7 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 6);

  const expected = {
    intact: { 1: 0, 2: 0, 4: 0 },
    ringed: { 1: 2, 2: 4, 4: 7 }
  };

  for (const v of combos) {
    const mm = expected[v.ring][v.weeks];
    if (v.ring === 'intact') assert.equal(mm, 0);

    const svg = lab.model.draw(v);

    // Fresh leaves in all 6 cases
    assert.ok(svg.includes('data-leaves="fresh"'), `leaves must be fresh for ${v.ring},${v.weeks}`);

    // Proportional swelling: mm * 3 px
    assert.ok(svg.includes(`data-swell-mm="${mm}" data-swell-px="${mm * 3}"`),
      `swelling mismatch for ${v.ring},${v.weeks}`);

    // Readout for EVERY combo matches its exact case name, weeks, and mm
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    const caseName = v.ring === 'ringed' ? 'Cành khoanh vỏ' : 'Cành không khoanh';
    assert.ok(roVi.includes(caseName), `readout missing case name ${caseName}: ${roVi}`);
    assert.ok(roVi.includes(`${v.weeks} tuần`), `readout missing ${v.weeks} tuần: ${roVi}`);
    assert.ok(roVi.includes(`${mm} mm`), `readout missing ${mm} mm: ${roVi}`);
    assert.ok(roVi.includes('lá vẫn tươi'), `readout missing fresh leaves: ${roVi}`);

    // Grade 7 font-size >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);
  }
});

test('b7-bark-ring: 3 transfer questions, independent math, no forbidden absolutes', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-br-calc', 'xp-br-error', 'xp-br-design']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(7 - 2, 5);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '5 mm');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('mạch rây'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('cùng một cây'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/lá không bao giờ héo/i.test(ruleBlob), false);
});
