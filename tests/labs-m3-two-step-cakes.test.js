'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-two-step'], now: '2026-12-19T10:10:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-two-step-cakes.js');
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
const lab = env().labs.get('m3-two-step-cakes');

test('m3-two-step-cakes: 9 combos, independent math, countable dots, equal-remaining pair, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  for (const v of combos) {
    const total = v.boxes * 6;
    const left = total - v.eaten;
    const svg = lab.model.draw(v);

    // Count boxes and countable cake dots
    const boxCount = (svg.match(/data-box="/g) || []).length;
    const leftDots = (svg.match(/data-cake="left"/g) || []).length;
    const eatenDots = (svg.match(/data-cake="eaten"/g) || []).length;
    assert.equal(boxCount, v.boxes, `box count mismatch for ${v.boxes},${v.eaten}`);
    assert.equal(leftDots + eatenDots, total, `total dots != ${total}`);
    assert.equal(eatenDots, v.eaten, `eaten dots != ${v.eaten}`);
    assert.equal(leftDots, left, `left dots != ${left}`);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`6 × ${v.boxes} = ${total}`), `missing step 1 in ${roVi}`);
    assert.ok(roVi.includes(`${total} − ${v.eaten} = ${left}`), `missing step 2 in ${roVi}`);

    // Grade 3 font-size >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol in readout: ${roVi}`);
  }

  // Separate check for equal-remaining pair (3, 4) and (4, 10) -> both 14
  assert.equal(3 * 6 - 4, 14);
  assert.equal(4 * 6 - 10, 14);
  const ro34 = Array.from(lab.model.readout({ boxes: 3, eaten: 4 })).map(x => x.vi).join(' ');
  const ro410 = Array.from(lab.model.readout({ boxes: 4, eaten: 10 })).map(x => x.vi).join(' ');
  assert.ok(ro34.includes('14') && ro34.includes('khác nhau'));
  assert.ok(ro410.includes('14') && ro410.includes('khác nhau'));
  assert.equal(/giống nhau về cách làm/i.test(ro34 + ' ' + ro410), false);
});

test('m3-two-step-cakes: 3 transfer questions, independent math, never says "luôn nhân trước"', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-tc-left', 'xp-tc-error', 'xp-tc-plan']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(5 * 8 - 12, 28);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '28 quả');

  assert.equal(3 * 7 + 4, 25);
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('21 ghế'));
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('25 ghế'));

  assert.equal(50000 - 3 * 8000, 26000);
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('3 quyển vở'));

  // Never say "bài hai bước luôn nhân trước"
  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/luôn nhân trước/i.test(ruleBlob), false);
});
