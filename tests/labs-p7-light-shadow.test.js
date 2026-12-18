'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-light-shadow'], now: '2026-12-18T08:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-light-shadow.js');
  return e.KL;
}

function getLine(svg, attr, val) {
  const re = new RegExp('<line ' + attr + '="' + val + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"');
  const m = svg.match(re);
  assert.ok(m, `missing line ${attr}=${val}`);
  return { x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] };
}

test('p7-light-shadow: đèn nhỏ thẳng hàng và đúng công thức H; đèn to có vùng tối nằm trong vùng nửa tối cho cả 8 tổ hợp', () => {
  const lab = env().labs.get('p7-light-shadow');
  const dVals = lab.model.controls.find((c) => c.id === 'd').values;
  const lamps = lab.model.controls.find((c) => c.id === 'lamp').values;
  assert.deepEqual(dVals, [20, 25, 40, 50]);
  assert.deepEqual(lamps, ['point', 'wide']);
  const X0 = 48, XS = 348, SX = 3, SY = 2, YMID = 162;

  for (const d of dVals) {
    for (const lamp of lamps) {
      const svg = lab.model.draw({ d, lamp });
      const card = getLine(svg, 'data-card', 'true');
      assert.ok(Math.abs(card.x1 - (X0 + d * SX)) < 0.2);

      if (lamp === 'point') {
        const expH = (10 * 100) / d;
        const umbra = getLine(svg, 'data-shadow', 'umbra');
        assert.ok(Math.abs((umbra.y2 - umbra.y1) - expH * SY) < 0.5, `shadow height for d=${d}`);

        // Collinearity: lamp (X0, YMID), card top (card.x1, card.y1), shadow top (XS, umbra.y1)
        const slope1 = (card.y1 - YMID) / (card.x1 - X0);
        const slope2 = (umbra.y1 - YMID) / (XS - X0);
        assert.ok(Math.abs(slope1 - slope2) < 1e-3, `collinearity failed for d=${d}`);
        assert.ok(!svg.includes('data-shadow="penumbra"'));
      } else {
        const umbra = getLine(svg, 'data-shadow', 'umbra');
        const pen = getLine(svg, 'data-shadow', 'penumbra');
        const expU = 10 * SY;
        const expP = (2000 / d - 10) * SY;
        assert.ok(Math.abs((umbra.y2 - umbra.y1) - expU) < 0.5, `umbra height for d=${d}`);
        assert.ok(Math.abs((pen.y2 - pen.y1) - expP) < 0.5, `penumbra height for d=${d}`);
        assert.ok(pen.y1 < umbra.y1 && pen.y2 > umbra.y2, `umbra must lie strictly inside penumbra for d=${d}`);
      }
    }
  }
});

test('p7-light-shadow: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('p7-light-shadow');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 8 * 120 / 30 = 32 cm
  assert.equal((8 * 120) / 30, 32);
  assert.ok(byId['xp-sh-calc'].options[byId['xp-sh-calc'].correct].text.vi.includes('32 cm'));

  // 2. Fuzzy edge comes from penumbra
  assert.ok(byId['xp-sh-fuzzy'].options[byId['xp-sh-fuzzy'].correct].text.vi.includes('vùng nửa tối'));

  // 3. Brightness alone does not remove penumbra of wide lamp
  assert.ok(byId['xp-sh-sharp'].options[byId['xp-sh-sharp'].correct].text.vi.includes('vùng nửa tối'));
});
