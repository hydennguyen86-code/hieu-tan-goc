'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-reflection'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-reflection.js');
  return e.KL;
}

function getRay(svg, kind) {
  const re = new RegExp('<line data-ray="' + kind + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"');
  const m = svg.match(re);
  assert.ok(m, `missing ray ${kind}`);
  return { x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] };
}

test('p7-reflection: góc tia tới/phản xạ (< 0.5 độ) và nhãn góc đúng cho cả 16 tổ hợp', () => {
  const lab = env().labs.get('p7-reflection');
  const iVals = lab.model.controls.find((c) => c.id === 'i').values;
  const shows = lab.model.controls.find((c) => c.id === 'show').values;
  assert.deepEqual(iVals, [10, 20, 30, 40, 50, 60, 70, 80]);
  assert.deepEqual(shows, ['normal', 'mirror']);

  for (const i of iVals) {
    for (const show of shows) {
      const svg = lab.model.draw({ i, show });
      const inc = getRay(svg, 'incident');
      const ref = getRay(svg, 'reflected');

      // Incident goes from (x1, y1) to I=(x2, y2): vector from I to start is (x1-x2, y1-y2)
      const incDeg = Math.atan2(inc.x2 - inc.x1, inc.y2 - inc.y1) * 180 / Math.PI;
      // Reflected goes from I=(x1, y1) to (x2, y2): vector from I to end is (x2-x1, y1-y2)
      const refDeg = Math.atan2(ref.x2 - ref.x1, ref.y1 - ref.y2) * 180 / Math.PI;

      assert.ok(Math.abs(incDeg - i) < 0.5, `incDeg ${incDeg} vs ${i}`);
      assert.ok(Math.abs(refDeg - i) < 0.5, `refDeg ${refDeg} vs ${i}`);

      const expLabel = show === 'normal' ? i : (90 - i);
      assert.ok(svg.includes(`data-show="${show}" data-angle-label="${expLabel}"`), `label for i=${i}, show=${show}`);
    }
  }
});

test('p7-reflection: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('p7-reflection');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 50 deg with mirror -> i = 90 - 50 = 40 -> i' = 40
  assert.equal(90 - 50, 40);
  assert.ok(byId['xp-rf-surface'].options[byId['xp-rf-surface'].correct].text.vi.includes('40°'));

  // 2. Angle between incident & reflected = 80 -> i = 80 / 2 = 40
  assert.equal(80 / 2, 40);
  assert.ok(byId['xp-rf-total'].options[byId['xp-rf-total'].correct].text.vi.includes('40°'));

  // 3. Retro-reflection requires i = i' = 0 (perpendicular to mirror)
  assert.ok(byId['xp-rf-retro'].options[byId['xp-rf-retro'].correct].text.vi.includes('Vuông góc'));
});
