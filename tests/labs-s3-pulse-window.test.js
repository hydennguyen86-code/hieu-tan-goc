'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-pulse-count'], now: '2026-12-19T09:12:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-pulse-window.js');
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
const lab = env().labs.get('s3-pulse-window');

test('s3-pulse-window: 10 combos, exact beat dots, hollow missed dot, table math, equal exact case, font >= 22', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 10);

  const expected = {
    '6|exact': [12, 0, 120, 0], '6|miss1': [11, 1, 110, 10],
    '10|exact': [20, 0, 120, 0], '10|miss1': [19, 1, 114, 6],
    '15|exact': [30, 0, 120, 0], '15|miss1': [29, 1, 116, 4],
    '30|exact': [60, 0, 120, 0], '30|miss1': [59, 1, 118, 2],
    '60|exact': [120, 0, 120, 0], '60|miss1': [119, 1, 119, 1]
  };

  for (const v of combos) {
    const key = `${v.window}|${v.miss}`;
    const [wantCounted, wantMissed, wantRes, wantErr] = expected[key];
    const mult = 60 / v.window;
    assert.equal(wantCounted * mult, wantRes);
    assert.equal(120 - wantRes, wantErr);

    const svg = lab.model.draw(v);

    // Exact countable beat dots
    const countedDots = (svg.match(/data-beat="counted"/g) || []).length;
    const missedDots = (svg.match(/data-beat="missed"/g) || []).length;
    assert.equal(countedDots, wantCounted, `counted dot mismatch for ${key}`);
    assert.equal(missedDots, wantMissed, `missed dot mismatch for ${key}`);

    // All vi text >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${wantRes} nhịp mỗi phút`), `readout missing ${wantRes} for ${key}: ${roVi}`);
    if (v.miss === 'exact') {
      assert.equal(wantRes, 120);
      assert.ok(roVi.includes('lệch 0'));
    } else {
      assert.ok(roVi.includes(`hụt mất ${wantErr} nhịp mỗi phút`), `readout missing error ${wantErr} for ${key}: ${roVi}`);
    }
  }
});

test('s3-pulse-window: 3 transfer questions, independent math and Grade 3 rules', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-pw-calc', 'xp-pw-error', 'xp-pw-choose']);
  assert.equal(lab.predict.answer, 0);

  // Independent calculation for xp-pw-calc: 13 * (60 / 10) = 78
  assert.equal(13 * (60 / 10), 78);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '78 nhịp mỗi phút');

  // Grade 3 rules: no %, no >=/<=, no decimals
  const fullText = JSON.stringify({
    hero: lab.hero, base: lab.base.text, predict: lab.predict,
    explain: lab.explain, transfer: lab.transfer, done: lab.done
  });
  assert.equal(/%/.test(fullText), false, 'Grade 3 must not contain %');
  assert.equal(/[≥≤]/.test(fullText), false, 'Grade 3 must not contain >= or <=');
  assert.equal(/\d+[.,]\d+/.test(fullText), false, 'Grade 3 must not contain decimals');
});
