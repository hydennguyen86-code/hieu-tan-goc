'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-money'], now: '2026-12-19T09:10:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-pack-price.js');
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
const lab = env().labs.get('m3-pack-price');

test('m3-pack-price: 12 combos, exact integer cost/extra table, countable pencils, equal case, font >= 22', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 12);

  const expected = {
    '3|single': [3, 0, 9000], '3|pack4': [4, 1, 10000], '3|pack10': [10, 7, 32000],
    '4|single': [4, 0, 12000], '4|pack4': [4, 0, 10000], '4|pack10': [10, 6, 32000],
    '8|single': [8, 0, 24000], '8|pack4': [8, 0, 20000], '8|pack10': [10, 2, 32000],
    '10|single': [10, 0, 30000], '10|pack4': [12, 2, 30000], '10|pack10': [10, 0, 32000]
  };

  for (const v of combos) {
    const key = `${v.need}|${v.way}`;
    const [wantBought, wantExtra, wantCost] = expected[key];

    // Independent integer verification
    const calcBought = v.way === 'single' ? v.need : (v.way === 'pack4' ? Math.ceil(v.need / 4) * 4 : Math.ceil(v.need / 10) * 10);
    const calcCost = v.way === 'single' ? v.need * 3000 : (v.way === 'pack4' ? (calcBought / 4) * 10000 : (calcBought / 10) * 32000);
    assert.equal(calcBought, wantBought);
    assert.equal(calcBought - v.need, wantExtra);
    assert.equal(calcCost, wantCost);

    const svg = lab.model.draw(v);

    // Exact countable pencils & extras
    const totalPencils = (svg.match(/data-pencil="1"/g) || []).length;
    const extraPencils = (svg.match(/data-extra="1"/g) || []).length;
    assert.equal(totalPencils, wantBought, `pencil count mismatch for ${key}`);
    assert.equal(extraPencils, wantExtra, `extra pencil count mismatch for ${key}`);

    // All vi text >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `vi font-size ${sz} < 22`);

    // Readout checks
    const roVi = Array.from(lab.model.readout(v)).map(x => x.vi).join(' ');
    const spCost = String(wantCost).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    assert.ok(roVi.includes(spCost), `readout missing ${spCost} for ${key}: ${roVi}`);
    assert.ok(roVi.includes(`thừa ${wantExtra} bút`), `readout missing extra for ${key}: ${roVi}`);

    // Special check for equal-cost boundary case (need=10, pack4)
    if (v.need === 10 && v.way === 'pack4') {
      assert.ok(roVi.includes('Bằng tiền mua lẻ') && roVi.includes('thừa 2 bút'), `equal case readout mismatch: ${roVi}`);
    }
  }
});

test('m3-pack-price: 3 transfer questions, independent math and Grade 3 text rules', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-pp-save', 'xp-pp-error', 'xp-pp-need3']);
  assert.equal(lab.predict.answer, 0);

  // Independent checks
  assert.equal(6000 * 5 - 25000, 5000);
  assert.equal(lab.transfer[0].options[lab.transfer[0].correct].text.vi, '5 000 đồng');
  assert.equal(32000 / 10, 3200);
  assert.ok(lab.transfer[1].options[lab.transfer[1].correct].text.vi.includes('3 200'));
  assert.ok(3 * 3000 < 10000);
  assert.equal(lab.transfer[2].options[lab.transfer[2].correct].text.vi, 'Mua lẻ 3 cái');

  // Grade 3 rules: no %, no >=/<=, no decimals (vi uses space thousands, en uses comma thousands)
  const extractLang = (obj, lang) => {
    const out = [];
    (function walk(x) {
      if (!x || typeof x !== 'object') return;
      if (typeof x[lang] === 'string') { out.push(x[lang]); return; }
      for (const k of Object.keys(x)) walk(x[k]);
    })(obj);
    return out.join(' ');
  };
  const payload = {
    hero: lab.hero, base: lab.base.text, predict: lab.predict,
    explain: lab.explain, transfer: lab.transfer, done: lab.done
  };
  const viText = extractLang(payload, 'vi');
  const enText = extractLang(payload, 'en');
  assert.equal(/%/.test(viText + ' ' + enText), false, 'Grade 3 must not contain %');
  assert.equal(/[≥≤]/.test(viText + ' ' + enText), false, 'Grade 3 must not contain >= or <=');
  assert.equal(/\d+[.,]\d+/.test(viText), false, 'Grade 3 vi must not contain decimals or dot/comma thousands');
  assert.equal(/\d+\.\d+/.test(enText), false, 'Grade 3 en must not contain decimals');
});
