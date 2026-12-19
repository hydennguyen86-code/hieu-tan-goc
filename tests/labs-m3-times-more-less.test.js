'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-times-more-less'], now: '2026-12-18T08:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-times-more-less.js');
  return e.KL;
}

test('m3-times-more-less: số viên bi mỗi hàng đúng a * k và a + k, chỉ (2, 2) bằng nhau', () => {
  const lab = env().labs.get('m3-times-more-less');
  const aVals = lab.model.controls.find((c) => c.id === 'a').values;
  const kVals = lab.model.controls.find((c) => c.id === 'k').values;
  assert.deepEqual(aVals, [2, 3, 4, 5]);
  assert.deepEqual(kVals, [2, 3, 4]);

  const baseCount = (lab.base.draw().match(/data-row="base"/g) || []).length;
  assert.equal(baseCount, 4);

  const equalPairs = [];
  for (const a of aVals) {
    for (const k of kVals) {
      const svg = lab.model.draw({ a, k });
      const mulN = (svg.match(/data-row="mul"/g) || []).length;
      const addN = (svg.match(/data-row="add"/g) || []).length;
      assert.equal(mulN, a * k, `mul row for a=${a}, k=${k}`);
      assert.equal(addN, a + k, `add row for a=${a}, k=${k}`);
      if (mulN === addN) equalPairs.push([a, k]);
    }
  }
  assert.deepEqual(equalPairs, [[2, 2]]);
});

test('m3-times-more-less: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-times-more-less');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. Mai = 6 * 2 = 12, Lan = 6 + 2 = 8, diff = 4
  assert.equal(6 * 2 - (6 + 2), 4);
  assert.ok(byId['xp-tm-flower'].options[byId['xp-tm-flower'].correct].text.vi.includes('4 bông hoa'));

  // 2. Counterexample to "a * 2 === a + 2 for all a": a = 5 (10 != 7), while a = 2 gives 4 === 4
  assert.equal(2 * 2, 2 + 2);
  assert.notEqual(5 * 2, 5 + 2);
  assert.ok(byId['xp-tm-counter'].options[byId['xp-tm-counter'].correct].text.vi.includes('5'));

  // 3. 24 / 4 = 6 m
  assert.equal(24 / 4, 6);
  assert.ok(byId['xp-tm-reduce'].options[byId['xp-tm-reduce'].correct].text.vi.includes('6 m'));
});
