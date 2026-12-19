'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-methods'], now: '2026-12-19T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-measure-repeat.js');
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
const lab = env().labs.get('p7-measure-repeat');

test('p7-measure-repeat: 6 combos, integer-hundredths average, dot count, hollow dropped dot, proportional positions', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 6);

  const TRIALS = [79, 83, 78, 130, 83, 87];
  const xOf = c => Math.round((36 + (c - 70) * 328 / 70) * 100) / 100;

  for (const v of combos) {
    // Independent integer-hundredths calculation
    let sum = 0, cnt = 0;
    for (let i = 0; i < v.n; i++) {
      if (i === 3 && v.bad === 'drop') continue;
      sum += TRIALS[i];
      cnt++;
    }
    const wantAvgCents = Math.round(sum / cnt);
    const wantAvgStr = (wantAvgCents / 100).toFixed(2).replace('.', ',');

    const svg = lab.model.draw(v);

    // Exact dot count matches n
    const dots = [...svg.matchAll(/data-trial="(\d+)" data-cents="(\d+)" data-dropped="([01])"/g)];
    assert.equal(dots.length, v.n, `expected ${v.n} dots, got ${dots.length}`);

    // Verify dropped status on trial 4
    const droppedDots = dots.filter(m => m[3] === '1');
    if (v.n === 6 && v.bad === 'drop') {
      assert.equal(droppedDots.length, 1);
      assert.equal(droppedDots[0][1], '4');
      assert.equal(droppedDots[0][2], '130');
    } else {
      assert.equal(droppedDots.length, 0);
    }

    // Verify average line position and value
    const avgMatch = svg.match(/data-avg-line="1" data-avg-cents="(\d+)" x1="([^"]+)"/);
    assert.ok(avgMatch, 'average line must be present');
    assert.equal(Number(avgMatch[1]), wantAvgCents);
    assert.ok(Math.abs(Number(avgMatch[2]) - xOf(wantAvgCents)) < 0.05);

    // Readout checks
    const ro = lab.model.readout(v).map(x => x.vi).join(' ');
    assert.ok(ro.includes(wantAvgStr), `readout missing ${wantAvgStr}: ${ro}`);
    if (v.n < 6) {
      assert.ok(ro.includes('chưa nằm trong số lần dùng'));
    }
  }
});

test('p7-measure-repeat: 3 transfer questions and independent integer-hundredths check', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-mr-avg', 'xp-mr-once', 'xp-mr-drop']);
  assert.equal(lab.predict.answer, 0);

  // Independent integer-hundredths check for xp-mr-avg: (120 + 124 + 118 + 122) / 4 = 484 / 4 = 121 -> 1,21
  assert.equal((120 + 124 + 118 + 122) / 4, 121);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '1,21 giây');
});
