'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-friction'], now: '2026-12-19T10:20:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-friction-fair.js');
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
const lab = env().labs.get('p7-friction-fair');

test('p7-friction-fair: 9 combos, independent force math, countable boxes & ticks, pointer & arrow proportional, 3 equal-N pairs, Grade 7 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  const rate = { glass: 1, wood: 2, carpet: 3 };
  const forceMap = new Map();

  for (const v of combos) {
    const force = rate[v.surface] * v.boxes;
    if (!forceMap.has(force)) forceMap.set(force, []);
    forceMap.get(force).push(`${v.surface}:${v.boxes}`);

    const svg = lab.model.draw(v);

    // Countable stacked boxes
    const boxCount = (svg.match(/data-box="\d+"/g) || []).length;
    assert.equal(boxCount, v.boxes, `box count mismatch for ${v.surface},${v.boxes}`);

    // Countable spring scale ticks 0..10 (11 ticks)
    const tickCount = (svg.match(/data-tick="\d+"/g) || []).length;
    assert.equal(tickCount, 11, `tick count != 11`);

    // Pointer at exact N (x = 36 + force * 32.8)
    const mPtr = svg.match(/data-pointer="scale" data-n="(\d+)" data-x="([\d.]+)"/);
    assert.ok(mPtr, `missing pointer for ${v.surface},${v.boxes}`);
    assert.equal(Number(mPtr[1]), force);
    assert.ok(Math.abs(Number(mPtr[2]) - (36 + force * 32.8)) < 0.2);

    // Proportional pull arrow (x2 - x1 = force * 26 - 8 for shaft, total arrow length = force * 26)
    const mArr = svg.match(/data-arrow="pull" data-n="(\d+)" x1="([\d.]+)"[^>]*x2="([\d.]+)"/);
    assert.ok(mArr);
    assert.equal(Number(mArr[1]), force);
    assert.ok(Math.abs((Number(mArr[3]) - Number(mArr[2])) - (force * 26 - 8)) < 0.2);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${force} N`), `readout missing ${force} N: ${roVi}`);
    assert.ok(roVi.includes('1 hộp trên kính = 1 N'), `readout missing benchmark: ${roVi}`);
    if (v.boxes > 1) {
      assert.ok(roVi.includes('chưa công bằng'), `unfair combo must say chưa công bằng: ${roVi}`);
    }

    // Grade 7 font-size >= 18
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 18, `vi font-size ${sz} < 18`);
  }

  // Separate checks for the 3 equal-N pairs: 2 N, 3 N, 6 N
  assert.deepEqual(forceMap.get(2).sort(), ['glass:2', 'wood:1']);
  assert.deepEqual(forceMap.get(3).sort(), ['carpet:1', 'glass:3']);
  assert.deepEqual(forceMap.get(6).sort(), ['carpet:2', 'wood:3']);
  for (const combo of [{ surface: 'glass', boxes: 2 }, { surface: 'wood', boxes: 1 }, { surface: 'glass', boxes: 3 }, { surface: 'carpet', boxes: 1 }, { surface: 'wood', boxes: 3 }, { surface: 'carpet', boxes: 2 }]) {
    const ro = Array.from(lab.model.readout(combo)).map(x => x.vi).join(' ');
    assert.ok(ro.includes('không chứng tỏ hai mặt cản như nhau'), `equal-N readout missing warning: ${ro}`);
  }
});

test('p7-friction-fair: 3 transfer questions, independent math, never says "chỉ cần giữ số hộp là đủ công bằng"', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ff-calc', 'xp-ff-error', 'xp-ff-design']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(2 * 4, 8);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '8 N');

  assert.equal(4 / 2, 2);
  assert.ok(2 < 3);
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('gỗ 2 N'));
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('thảm 3 N'));

  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('kéo đều'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/chỉ cần giữ số hộp là đủ/i.test(ruleBlob), false);
});
