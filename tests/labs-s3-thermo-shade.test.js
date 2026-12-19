'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-climate-temps'], now: '2026-12-19T10:36:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-thermo-shade.js');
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
const lab = env().labs.get('s3-thermo-shade');

test('s3-thermo-shade: 9 combos, exact table & diffs, 26 countable ticks, proportional liquid, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  const expected = {
    shade:    { 7: 26, 12: 32, 16: 31 },
    grass:    { 7: 28, 12: 38, 16: 35 },
    concrete: { 7: 29, 12: 42, 16: 37 }
  };

  for (const v of combos) {
    const temp = expected[v.place][v.hour];
    const shadeTemp = expected.shade[v.hour];
    const diff = temp - shadeTemp;
    const svg = lab.model.draw(v);

    // 26 countable ticks (20..45 °C)
    const ticks = (svg.match(/data-tick="/g) || []).length;
    assert.equal(ticks, 26, `expected 26 ticks (20..45 °C), got ${ticks}`);

    // Liquid height matches temperature
    assert.ok(svg.includes(`data-liquid="${temp}"`), `liquid mismatch for ${v.place},${v.hour}`);
    assert.ok(svg.includes(`data-sun-hour="${v.hour}"`), `sun hour mismatch for ${v.hour}`);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${temp} °C`), `readout missing ${temp} °C: ${roVi}`);
    if (v.place === 'shade') {
      assert.ok(roVi.includes('đúng cách'), `shade readout must note proper placement: ${roVi}`);
      assert.equal(/cao hơn/i.test(roVi), false, `shade readout must NOT say "cao hơn": ${roVi}`);
    } else {
      assert.ok(roVi.includes(`${diff} °C`), `readout missing diff ${diff} °C: ${roVi}`);
    }

    // Grade 3 font-size >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol: ${roVi}`);
  }
});

test('s3-thermo-shade: 3 transfer questions, independent math, no forbidden absolutes', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ts-diff', 'xp-ts-error', 'xp-ts-place']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(37 - 31, 6);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '6 °C');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('bóng râm thoáng gió'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('bóng râm thoáng gió'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/chỉ cần để trong bóng râm là đủ/i.test(ruleBlob), false);
  assert.equal(/%|[≥≤]|\d[.,]\d/.test(ruleBlob), false, `Grade 3 forbidden symbol in ruleBlob: ${ruleBlob}`);
});
