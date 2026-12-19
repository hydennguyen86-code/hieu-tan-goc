'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-mountain-heights'], now: '2026-12-19T10:55:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-mountain-cool.js');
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
const lab = env().labs.get('s3-mountain-cool');

test('s3-mountain-cool: 12 combos, exact table, proportional climber & liquid, countable ticks, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 12);

  for (const v of combos) {
    const drop = (v.height / 1000) * 6;
    const temp = v.foot - drop;
    assert.ok(temp > 0, `no combo below 0 °C: ${v.foot},${v.height}`);

    const svg = lab.model.draw(v);

    // 36 countable 1 °C ticks (0..35 °C)
    const ticks = (svg.match(/data-tick="/g) || []).length;
    assert.equal(ticks, 36, `expected 36 ticks (0..35 °C), got ${ticks}`);

    // Liquid height matches temperature proportionally
    assert.ok(svg.includes(`data-liquid="${temp}"`), `liquid mismatch for ${v.foot},${v.height}`);

    // Climber altitude & proportional y position
    const expectedY = 292 - (v.height / 1000) * 62;
    assert.ok(svg.includes(`data-hiker-alt="${v.height}" data-hiker-y="${expectedY}"`),
      `climber position mismatch for height=${v.height}`);

    // Readout for EVERY combo contains exact foot, height, temp, and drop (or foot note at 0 m)
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    const hStr = v.height === 0 ? '0 m' : `${v.height / 1000} 000 m`;
    assert.ok(roVi.includes(`${v.foot} °C`), `readout missing foot ${v.foot}: ${roVi}`);
    assert.ok(roVi.includes(hStr), `readout missing height ${hStr}: ${roVi}`);
    assert.ok(roVi.includes(`${temp} °C`), `readout missing temp ${temp}: ${roVi}`);
    if (v.height === 0) {
      assert.ok(roVi.includes('Đây là chân núi'), `0 m readout must say chân núi: ${roVi}`);
    } else {
      assert.ok(roVi.includes(`lạnh hơn chân núi ${drop} °C`), `readout missing drop ${drop}: ${roVi}`);
    }

    // Grade 3 font-size >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol: ${roVi}`);
  }
});

test('s3-mountain-cool: 3 transfer questions, independent math, no forbidden absolutes', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-mc-calc', 'xp-mc-error', 'xp-mc-pack']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(28 - 2 * 6, 16);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '16 °C');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('không đáng kể'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('áo ấm'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/luôn có tuyết|luôn lạnh hơn đúng 6/i.test(ruleBlob), false);
  assert.equal(/%|[≥≤]|\d[.,]\d/.test(ruleBlob), false, `Grade 3 forbidden symbol in ruleBlob: ${ruleBlob}`);
});
