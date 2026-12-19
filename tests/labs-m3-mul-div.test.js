'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-mul-div'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-mul-div.js');
  return e.KL;
}

const count = (s, re) => (s.match(re) || []).length;

test('m3-mul-div: số quả cam, số đĩa đầy và số dư trong SVG đúng với mọi tổ hợp', () => {
  const lab = env().labs.get('m3-mul-div');

  // Base drawing has exactly 17 oranges
  assert.equal(count(lab.base.draw(), /data-orange="base"/g), 17);

  const totals = lab.model.controls.find((c) => c.id === 'total').values;
  const pers = lab.model.controls.find((c) => c.id === 'per').values;
  assert.deepEqual(totals, [12, 13, 14, 15, 16, 17, 18, 19, 20]);
  assert.deepEqual(pers, [3, 4, 5]);

  for (const total of totals) {
    for (const per of pers) {
      const svg = lab.model.draw({ total, per });
      const q = Math.floor(total / per);
      const r = total % per;

      const plateCount = count(svg, /data-plate="full"/g);
      const plateOranges = count(svg, /data-orange="plate"/g);
      const remOranges = count(svg, /data-orange="rem"/g);

      assert.equal(plateCount, q, `plates for ${total}:${per}`);
      assert.equal(plateOranges, q * per, `plate oranges for ${total}:${per}`);
      assert.equal(remOranges, r, `rem oranges for ${total}:${per}`);
      assert.equal(plateOranges + remOranges, total, `total oranges for ${total}:${per}`);
      assert.ok(r >= 0 && r < per);

      const readout = lab.model.readout({ total, per }).map((l) => l.vi).join(' ');
      assert.ok(readout.includes(`${total} : ${per} = ${q} (dư ${r})`), readout);
      assert.ok(readout.includes(`${q} × ${per} + ${r} = ${total}`), readout);
    }
  }
});

test('m3-mul-div: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-mul-div');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 23 children, 4 per boat -> ceil(23/4) = 6
  assert.equal(Math.ceil(23 / 4), 6);
  assert.ok(byId['xp-dr-boats'].options[byId['xp-dr-boats'].correct].text.vi.startsWith('6'));

  // 2. 29 : 5 = 5 R 4; remainder 9 > 5
  assert.equal(Math.floor(29 / 5), 5);
  assert.equal(29 % 5, 4);
  assert.ok(9 > 5);
  assert.ok(byId['xp-dr-error'].options[byId['xp-dr-error'].correct].text.vi.includes('9 lớn hơn'));

  // 3. Max remainder mod 6 is 6 - 1 = 5
  assert.equal(6 - 1, 5);
  assert.equal(byId['xp-dr-maxrem'].options[byId['xp-dr-maxrem'].correct].text.vi, '5');
});
