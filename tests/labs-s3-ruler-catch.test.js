'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-nervous'], now: '2026-12-19T10:36:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-ruler-catch.js');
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
const lab = env().labs.get('s3-ruler-catch');

test('s3-ruler-catch: 9 combos, exact totals, trial-2 reversal, countable 0..30 ticks, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  const series = {
    focus: [12, 15, 12],
    talk:  [18, 14, 19],
    phone: [24, 20, 25]
  };
  const totals = {
    focus: [12, 27, 39],
    talk:  [18, 32, 51],
    phone: [24, 44, 69]
  };

  // Verify trial-2 reversal
  assert.ok(series.talk[1] < series.focus[1], 'trial 2 talk (14) must be less than focus (15)');
  assert.ok(totals.talk[1] > totals.focus[1], '2-trial total talk (32) must exceed focus (27)');

  for (const v of combos) {
    const curCm = series[v.state][v.trials - 1];
    const curTot = totals[v.state][v.trials - 1];
    const svg = lab.model.draw(v);

    // 31 countable ticks (0..30 cm)
    const ticks = (svg.match(/data-tick="/g) || []).length;
    assert.equal(ticks, 31, `expected 31 ruler ticks (0..30), got ${ticks}`);

    // Pointer matches current trial cm
    assert.ok(svg.includes(`data-pointer="${curCm}"`), `pointer mismatch for ${v.state},${v.trials}`);

    // Proportional comparison bars match totals for all 3 states at this trial count
    for (const st of ['focus', 'talk', 'phone']) {
      const expectedTot = totals[st][v.trials - 1];
      assert.ok(svg.includes(`data-bar="${st}" data-total="${expectedTot}"`), `bar total mismatch for ${st} at trials=${v.trials}`);
    }

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${curTot} cm`), `readout missing total ${curTot} cm: ${roVi}`);
    if (v.trials === 2 && v.state !== 'phone') {
      assert.ok(roVi.includes('14 cm') && roVi.includes('15 cm') && roVi.includes('32 cm') && roVi.includes('27 cm'),
        `trial 2 readout must explain reversal: ${roVi}`);
    }

    // Grade 3 font-size >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol: ${roVi}`);
  }
});

test('s3-ruler-catch: 3 transfer questions, independent math, no forbidden absolutes', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-rc-sum', 'xp-rc-error', 'xp-rc-fair']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(13 + 16 + 11, 40);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '40 cm');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('thử một lần'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('3 lần'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/lúc nào cũng chậm hơn|luôn chậm hơn/i.test(ruleBlob), false);
});
