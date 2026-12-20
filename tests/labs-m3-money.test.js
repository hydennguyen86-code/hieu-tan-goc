'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-money'], now: '2026-12-18T08:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-money.js');
  return e.KL;
}

function greedyFewest(amt) {
  const denoms = [20000, 10000, 5000, 2000, 1000];
  const res = [];
  let r = amt;
  for (const d of denoms) {
    while (r >= d) { res.push(d); r -= d; }
  }
  assert.equal(r, 0);
  return res;
}

function barWidth(svg, name) {
  const m = svg.match(new RegExp('<rect data-bar="' + name + '"[^>]*\\swidth="([\\d.]+)"'));
  assert.ok(m, `missing bar ${name}`);
  return +m[1];
}

test('m3-money: chiều dài thanh tỉ lệ đúng, tổng mệnh giá ít tờ nhất và chưa đủ tiền không vẽ tờ trả lại', () => {
  const lab = env().labs.get('m3-money');
  const prices = lab.model.controls.find((c) => c.id === 'price').values;
  const paids = lab.model.controls.find((c) => c.id === 'paid').values;
  assert.deepEqual(prices, [8000, 12000, 15000, 23000]);
  assert.deepEqual(paids, [20000, 50000]);
  const SCALE = 7 / 1000;

  for (const price of prices) {
    for (const paid of paids) {
      const svg = lab.model.draw({ price, paid });
      const bills = [...svg.matchAll(/data-bill="(\d+)"/g)].map((m) => +m[1]);
      assert.ok(Math.abs(barWidth(svg, 'paid') - paid * SCALE) < 0.2);
      assert.ok(Math.abs(barWidth(svg, 'price') - price * SCALE) < 0.2);

      if (paid < price) {
        assert.equal(bills.length, 0, 'not enough money must draw 0 change notes');
        assert.ok(svg.includes('Chưa đủ tiền'));
      } else {
        const chg = paid - price;
        assert.ok(Math.abs(barWidth(svg, 'change') - chg * SCALE) < 0.2);
        const exp = greedyFewest(chg);
        assert.equal(bills.reduce((a, b) => a + b, 0), chg);
        assert.deepEqual(bills, exp);
      }
    }
  }
});

test('m3-money: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-money');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 50000 - 37000 = 13000
  assert.equal(50000 - 37000, 13000);
  assert.ok(byId['xp-mo-count'].options[byId['xp-mo-count'].correct].text.vi.includes('13 000'));

  // 2. 50000 - 18000 = 32000; must subtract price from paid
  assert.equal(50000 - 18000, 32000);
  assert.ok(byId['xp-mo-error'].proof.vi.includes('50 000 − 18 000 = 32 000'));
  assert.ok(byId['xp-mo-error'].options[byId['xp-mo-error'].correct].text.vi.includes('tiền đưa trừ đi giá tiền'));

  // 3. 50000 - (9000 + 17000) = 24000 (khác tổng 26000, để cách chỉ cộng không ra đúng)
  assert.equal(50000 - (9000 + 17000), 24000);
  assert.notEqual(50000 - (9000 + 17000), 9000 + 17000);
  assert.ok(byId['xp-mo-two'].options[byId['xp-mo-two'].correct].text.vi.includes('24 000'));
});
