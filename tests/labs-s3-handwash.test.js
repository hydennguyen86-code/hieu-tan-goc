'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-home-hygiene'], now: '2026-12-19T10:25:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-handwash.js');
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
const lab = env().labs.get('s3-handwash');

test('s3-handwash: 6 combos, table match, countable dots, equal case, no zero case, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 6);

  const expected = {
    water: { 5: 16, 10: 13, 20: 10 },
    soap:  { 5: 10, 10: 6,  20: 2  }
  };

  for (const v of combos) {
    const left = expected[v.soap][v.secs];
    const washed = 20 - left;
    assert.ok(left > 0, `no case may reach 0: ${v.soap},${v.secs}`);

    const svg = lab.model.draw(v);

    // Countable glitter dots match remaining & washed counts
    const leftDots = (svg.match(/data-dot="left"/g) || []).length;
    const washedDots = (svg.match(/data-dot="washed"/g) || []).length;
    assert.equal(leftDots, left, `left dots != ${left} for ${v.soap},${v.secs}`);
    assert.equal(washedDots, washed, `washed dots != ${washed} for ${v.soap},${v.secs}`);
    assert.equal(leftDots + washedDots, 20);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    assert.ok(roVi.includes(`${left} hạt`), `readout missing left ${left}: ${roVi}`);
    assert.ok(roVi.includes(`${washed} hạt`), `readout missing washed ${washed}: ${roVi}`);
    assert.equal(/sạch hoàn toàn/i.test(roVi), false);

    // Grade 3 font-size >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol: ${roVi}`);
  }

  // Separate check for equal case: (water, 20s) = (soap, 5s) = 10
  assert.equal(expected.water[20], 10);
  assert.equal(expected.soap[5], 10);
  const roW20 = Array.from(lab.model.readout({ soap: 'water', secs: 20 })).map(x => x.vi).join(' ');
  const roS5 = Array.from(lab.model.readout({ soap: 'soap', secs: 5 })).map(x => x.vi).join(' ');
  assert.ok(roW20.includes('bằng nhau') && roW20.includes('10 hạt'));
  assert.ok(roS5.includes('bằng nhau') && roS5.includes('10 hạt'));
});

test('s3-handwash: 3 transfer questions, independent math, no forbidden absolutes', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-hw-calc', 'xp-hw-error', 'xp-hw-how']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(20 - 6, 14);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '14 hạt');
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('vẫn còn nhiều kim tuyến'));
  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('20 giây'));

  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/chỉ cần xà phòng là đủ|chỉ cần chà lâu là đủ|sạch hoàn toàn/i.test(ruleBlob), false);
});
