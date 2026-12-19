'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-probability'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-probability.js');
  return e.KL;
}

test('m7-probability: 16 tổ hợp vẽ đúng số bi, thanh phân số và chỉ bằng 2/3 tại (2,1) và (4,2)', () => {
  const lab = env().labs.get('m7-probability');
  const baseSvg = lab.base.draw();
  assert.equal((baseSvg.match(/data-bag-a-red="1"/g) || []).length, 2);
  assert.equal((baseSvg.match(/data-bag-b-red="1"/g) || []).length, 3);
  assert.ok(!baseSvg.includes('data-bar='), 'base.draw must not spoil fraction bar comparison');

  const reds = lab.model.controls.find((c) => c.id === 'red').values;
  const blues = lab.model.controls.find((c) => c.id === 'blue').values;
  assert.deepEqual(reds, [1, 2, 3, 4]);
  assert.deepEqual(blues, [1, 2, 3, 4]);

  const seen = new Set();
  const ties = [];
  for (const red of reds) {
    for (const blue of blues) {
      const svg = lab.model.draw({ red, blue });
      seen.add(svg);
      assert.equal((svg.match(/data-bag-a-red="1"/g) || []).length, 2);
      assert.equal((svg.match(/data-bag-a-blue="1"/g) || []).length, 1);
      assert.equal((svg.match(/data-bag-b-red="1"/g) || []).length, red);
      assert.equal((svg.match(/data-bag-b-blue="1"/g) || []).length, blue);
      assert.ok(svg.includes('data-bar="A"') && svg.includes('data-bar="B"'));
      if (svg.includes('Hai túi bằng nhau')) ties.push(`${red},${blue}`);
    }
  }
  assert.equal(seen.size, 16);
  assert.deepEqual(ties, ['2,1', '4,2']);
});

test('m7-probability: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m7-probability');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  assert.ok(4 / 5 > 6 / 10);
  assert.ok(byId['xp-pb-more'].options[byId['xp-pb-more'].correct].text.vi.includes('Hộp X'));

  const totalD = (6 * 5) / 3;
  assert.equal(totalD - 6, 4);
  assert.ok(byId['xp-pb-equal'].options[byId['xp-pb-equal'].correct].text.vi.includes('4 bi xanh'));

  assert.ok(4 / 8 > 2 / 5);
  assert.ok(byId['xp-pb-read'].options[byId['xp-pb-read'].correct].text.vi.includes('Túi N'));
});
