'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-plant-parts'], now: '2026-12-19T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-plant-fair.js');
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
const lab = env().labs.get('s3-plant-fair');

test('s3-plant-fair: 4 combos, exact data-state, leaf count, diff borders, readout and font >= 22', () => {
  const combos = allCombos(lab);
  assert.equal(combos.length, 4);

  const expectedState = {
    'sun|yes': 'healthy',
    'dark|yes': 'etiolated',
    'sun|no': 'wilted_green',
    'dark|no': 'wilted_yellow'
  };

  for (const v of combos) {
    const key = v.light + '|' + v.water;
    const svg = lab.model.draw(v);

    // State attributes for pot A and pot B
    assert.ok(svg.includes('data-pot="a" data-light="sun" data-water="yes" data-state="healthy"'));
    assert.ok(svg.includes(`data-pot="b" data-light="${v.light}" data-water="${v.water}" data-state="${expectedState[key]}"`));

    // Exact leaf counts: 4 for A, 4 for B
    const leavesA = (svg.match(/data-leaf="a"/g) || []).length;
    const leavesB = (svg.match(/data-leaf="b"/g) || []).length;
    assert.equal(leavesA, 4);
    assert.equal(leavesB, 4);

    // Orange diff borders on B conditions differing from A
    assert.equal(svg.includes('data-diff-light="1"'), v.light !== 'sun');
    assert.equal(svg.includes('data-diff-water="1"'), v.water !== 'yes');

    // All Vietnamese text sizes >= 22
    const viSizes = [...svg.matchAll(/class="vi"[^>]*font-size="(\d+)"/g)].map(m => Number(m[1]));
    assert.ok(viSizes.length > 0);
    for (const sz of viSizes) assert.ok(sz >= 22, `font-size ${sz} < 22`);

    // Readout matches comparison type
    const ro = lab.model.readout(v).map(x => x.vi).join(' ');
    assert.ok(ro.includes('gần đúng'));
    if (v.light === 'sun' && v.water === 'yes') {
      assert.ok(ro.includes('Giống hệt'));
    } else if (v.light === 'dark' && v.water === 'yes') {
      assert.ok(ro.includes('Chỉ khác ánh sáng'));
    } else if (v.light === 'sun' && v.water === 'no') {
      assert.ok(ro.includes('Chỉ khác nước'));
    } else {
      assert.ok(ro.includes('Khác cả hai'));
    }
  }
});

test('s3-plant-fair: 3 transfer questions, fair-test logic, no Grade 3 forbidden symbols', () => {
  assert.equal(lab.transfer.length, 3);
  assert.deepEqual(Array.from(lab.transfer, q => q.id), ['xp-pn-test', 'xp-pn-error', 'xp-pn-design']);
  assert.equal(lab.predict.answer, 0);

  // Check Grade 3 rule: no %, no >=, no <=, no decimals like 0,5 or 1.5
  const fullText = JSON.stringify({
    hero: lab.hero,
    base: lab.base.text,
    predict: lab.predict,
    explain: lab.explain,
    transfer: lab.transfer,
    done: lab.done
  });
  assert.equal(/%/.test(fullText), false, 'Grade 3 must not contain %');
  assert.equal(/[≥≤]/.test(fullText), false, 'Grade 3 must not contain >= or <=');
  assert.equal(/\d+[.,]\d+/.test(fullText), false, 'Grade 3 must not contain decimals');
});
