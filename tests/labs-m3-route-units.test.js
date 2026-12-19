'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-km'], now: '2026-12-19T09:44:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-route-units.js');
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
const lab = env().labs.get('m3-route-units');

test('m3-route-units: 9 combos, independent sums & comparisons, proportional strokes/bars, equal cases, Grade 3 rules', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 9);

  const market = 400 + 350 + 300;
  assert.equal(market, 1050);

  let equalCount = 0;
  for (const v of combos) {
    const bridge = v.b1 + v.b2;
    const diff = bridge - market;
    const svg = lab.model.draw(v);

    // Check proportional segment lengths (scale = 0.3 px/m)
    const mb1 = svg.match(/data-seg="b1" data-m="(\d+)" x1="([\d.]+)"[^>]*x2="([\d.]+)"/);
    const mb2 = svg.match(/data-seg="b2" data-m="(\d+)" x1="([\d.]+)"[^>]*x2="([\d.]+)"/);
    assert.ok(mb1 && mb2, `missing bridge segments for ${v.b1},${v.b2}`);
    assert.equal(Number(mb1[1]), v.b1);
    assert.equal(Number(mb2[1]), v.b2);
    const len1 = Number(mb1[3]) - Number(mb1[2]);
    const len2 = Number(mb2[3]) - Number(mb2[2]);
    assert.ok(Math.abs(len1 - v.b1 * 0.3) < 0.2, `b1 stroke mismatch: ${len1}`);
    assert.ok(Math.abs(len2 - v.b2 * 0.3) < 0.2, `b2 stroke mismatch: ${len2}`);

    // Check proportional total bars
    const barM = svg.match(/data-bar="market" data-m="(\d+)"[^>]*?\swidth="([\d.]+)"/);
    const barB = svg.match(/data-bar="bridge" data-m="(\d+)"[^>]*?\swidth="([\d.]+)"/);
    assert.ok(barM && barB);
    assert.equal(Number(barM[1]), market);
    assert.equal(Number(barB[1]), bridge);
    assert.ok(Math.abs(Number(barM[2]) - market * 0.3) < 0.2);
    assert.ok(Math.abs(Number(barB[2]) - bridge * 0.3) < 0.2);

    // Readout checks (numbers & comparison type)
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    const fmtBridge = String(bridge).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    assert.ok(roVi.includes(fmtBridge), `readout missing bridge total ${fmtBridge}: ${roVi}`);
    if (diff === 0) {
      equalCount++;
      assert.ok(roVi.includes('bằng nhau'), `equal case missing "bằng nhau" for ${v.b1}+${v.b2}`);
      assert.equal(Number(barB[2]), Number(barM[2]), 'equal bars must have identical width');
    } else if (diff < 0) {
      assert.ok(roVi.includes('ngắn hơn') && roVi.includes(String(-diff)));
    } else {
      assert.ok(roVi.includes('dài hơn') && roVi.includes(String(diff)));
    }

    // Grade 3 font-size >= 22 for vi and standalone text
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Grade 3: no %, no decimals, no >=/<=
    assert.equal(/%|[≥≤]|\d[.,]\d/.test(roVi), false, `Grade 3 forbidden symbol in readout: ${roVi}`);
  }
  assert.equal(equalCount, 2, 'must have exactly 2 equal cases: (970,80) and (1000,50)');
});

test('m3-route-units: 3 transfer questions, independent math, no "phải đổi ra mét"', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-ru-sum', 'xp-ru-error', 'xp-ru-choose']);
  assert.equal(lab.predict.answer, 0);

  // Independent math
  assert.equal(1000 + 250, 1250);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '1 250 m');

  assert.ok(2 * 1000 > 1500);
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('2 000 m'));

  assert.ok(lab.transfer[2].options[lab.transfer[2].correct].text.vi.includes('1 000 m'));

  // Must not say "phải đổi ra mét" (converting both to any same unit works)
  const ruleBlob = [lab.explain.title.vi, ...Array.from(lab.explain.lines, x => x.vi), lab.explain.limit.vi, lab.done.vi].join(' ');
  assert.equal(/phải đổi ra mét/i.test(ruleBlob), false);
});
