'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-prisms'], now: '2026-12-19T09:49:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-box-surface.js');
  return e.KL;
}
const lab = env().labs.get('m7-box-surface');

const DIMS = {
  '4x4x4':  [4, 4, 4],
  '2x4x8':  [2, 4, 8],
  '1x8x8':  [1, 8, 8],
  '2x2x15': [2, 2, 15],
  '3x4x5':  [3, 4, 5]
};

test('m7-box-surface: 5 combos, independent V & S from 3 edges, proportional boxes & bars, equal-volume cases, font >= 18', () => {
  const values = Array.from(lab.model.controls[0].values);
  assert.equal(values.length, 5);

  let sameVolCount = 0;
  for (const id of values) {
    const [a, b, c] = DIMS[id];
    const vol = a * b * c;
    const area = 2 * (a * b + b * c + c * a);
    assert.ok(vol <= 64, 'no box in table holds more than the cube');

    const svg = lab.model.draw({ box: id });

    // Check box front face dimensions are proportional at 9 px/cm
    const mBox = svg.match(/data-box="right" data-dims="(\d+),(\d+),(\d+)" data-fw="([\d.]+)" data-fh="([\d.]+)"/);
    assert.ok(mBox, `missing right box geometry for ${id}`);
    assert.equal(Number(mBox[4]), Number(mBox[1]) * 9);
    assert.equal(Number(mBox[5]), Number(mBox[2]) * 9);

    // Check proportional bars: area scale = 1.1 px/cm², vol scale = 2.75 px/cm³
    const mArea = svg.match(/data-bar="area-sel" data-val="(\d+)"[^>]*?\swidth="([\d.]+)"/);
    const mVol = svg.match(/data-bar="vol-sel" data-val="(\d+)"[^>]*?\swidth="([\d.]+)"/);
    assert.ok(mArea && mVol);
    assert.equal(Number(mArea[1]), area);
    assert.equal(Number(mVol[1]), vol);
    assert.ok(Math.abs(Number(mArea[2]) - area * 1.1) < 0.2);
    assert.ok(Math.abs(Number(mVol[2]) - vol * 2.75) < 0.2);

    // Readout checks
    const roVi = Array.from(lab.model.readout({ box: id })).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(String(area)) && roVi.includes(String(vol)), `readout missing values for ${id}: ${roVi}`);
    if (vol === 64 && id !== '4x4x4') {
      sameVolCount++;
      assert.ok(roVi.includes('bằng'), `equal-volume case ${id} missing equality wording: ${roVi}`);
      assert.ok(area > 96, `equal-volume non-cube ${id} must use more cardboard than 96`);
    }

    // Font >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);
  }
  assert.equal(sameVolCount, 2, 'must have 2 non-cube boxes with V=64: 2x4x8 and 1x8x8');
});

test('m7-box-surface: 3 transfer questions, independent math', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-bs-calc', 'xp-bs-error', 'xp-bs-when']);
  assert.equal(lab.predict.answer, 0);

  // 3 x 3 x 6
  assert.equal(3 * 3 * 6, 54);
  assert.equal(2 * (3 * 3 + 3 * 6 + 3 * 6), 90);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '54 cm³ và 90 cm²');

  // 1 x 8 x 8 = 64
  assert.equal(1 * 8 * 8, 64);
  assert.equal(4 * 4 * 4, 64);
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('64 cm³'));

  // Scaling condition: 8x8x8 cube example
  assert.equal(6 * 8 * 8, 384);
  assert.equal(8 * 8 * 8, 512);
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('mọi cạnh'));
});
