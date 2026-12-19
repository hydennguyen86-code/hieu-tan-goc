'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-data-problems'], now: '2026-12-19T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-chart-axis.js');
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
const lab = env().labs.get('m7-chart-axis');

test('m7-chart-axis: 12 combos, exact proportional bar heights, axis break, and ratio table', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 12);

  // Expected visual ratio B : A = (b - start) : (48 - start)
  const expectedVis = {
    '48|0': '1', '48|20': '1', '48|40': '1', '48|46': '1',
    '52|0': '1,08', '52|20': '1,14', '52|40': '1,5', '52|46': '3',
    '60|0': '1,25', '60|20': '1,43', '60|40': '2,5', '60|46': '7'
  };

  for (const v of combos) {
    const svg = lab.model.draw(v);

    // Axis break present iff start > 0
    assert.equal(svg.includes('data-axis-break="1"'), v.start > 0);

    // No odd label 53 anywhere on axis
    assert.equal(/>53<\/text>/.test(svg), false, 'axis must not contain label 53');

    // Countable ticks between start and each bar top
    const stepMatch = svg.match(/data-tick-step="(\d+)"/);
    assert.ok(stepMatch, 'must expose data-tick-step');
    const step = Number(stepMatch[1]);
    const ticks = [...svg.matchAll(/data-tick="(\d+)"/g)].map(m => Number(m[1]));
    const countTo = (val) => ticks.filter(t => t > v.start && t <= val).length;
    assert.equal(countTo(48), Math.floor((48 - v.start) / step));
    assert.equal(countTo(v.b), Math.floor((v.b - v.start) / step));
    if (v.start === 46) {
      assert.equal(step, 1);
      assert.equal(countTo(48), 2);
      assert.equal(countTo(v.b), v.b - 46);
    }
    if (v.start === 40) {
      assert.equal(step, 2);
      assert.equal(countTo(48), 4);
      assert.equal(countTo(v.b), (v.b - 40) / 2);
    }

    // Extract bar heights from SVG
    const mA = svg.match(/data-bar="a"[^>]*height="([^"]+)"/);
    const mB = svg.match(/data-bar="b"[^>]*height="([^"]+)"/);
    assert.ok(mA && mB, 'both bars must have height attribute');
    const hA = Number(mA[1]);
    const hB = Number(mB[1]);

    // Verify proportional heights: hB / hA === (b - start) / (48 - start)
    const wantRatio = (v.b - v.start) / (48 - v.start);
    assert.ok(Math.abs(hB / hA - wantRatio) < 0.01, `ratio mismatch for b=${v.b}, start=${v.start}`);

    // When b === 48, heights are strictly equal
    if (v.b === 48) {
      assert.equal(hA, hB);
    }

    // Readout contains expected ratio string and never "= ≈"
    const roVi = lab.model.readout(v).map(x => x.vi).join(' ');
    const roEn = lab.model.readout(v).map(x => x.en).join(' ');
    assert.equal(roVi.includes('= ≈'), false, `double symbol in vi readout: ${roVi}`);
    assert.equal(roEn.includes('= ≈'), false, `double symbol in en readout: ${roEn}`);
    const key = `${v.b}|${v.start}`;
    assert.ok(roVi.includes(expectedVis[key]), `readout missing ${expectedVis[key]} for ${key}: ${roVi}`);
  }
});

test('m7-chart-axis: 3 transfer questions and independent math check', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ca-real', 'xp-ca-claim', 'xp-ca-draw']);
  assert.equal(lab.predict.answer, 0);

  // Independent check for xp-ca-real: 100 - 95 = 5 kg
  assert.equal(100 - 95, 5);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '5 kg');
});
