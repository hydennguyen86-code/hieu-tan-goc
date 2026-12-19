'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-photosynthesis'], now: '2026-12-19T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-photosynthesis-fair.js');
  return e.KL;
}

test('b7-photosynthesis-fair: 4 tổ hợp vẽ đúng số lá, số bọt, khoảng cách đèn tỉ lệ 1:3, viền màu và readout', () => {
  const lab = env().labs.get('b7-photosynthesis-fair');
  assert.ok(lab, 'lab b7-photosynthesis-fair must register by id');
  assert.equal(lab.lesson, 'b7-photosynthesis');
  assert.equal(lab.skill, 'b7-ps-factors');

  const baseSvg = lab.base.draw();
  assert.ok(baseSvg.includes('Số giả sử'), 'base SVG must label simulated data');
  assert.ok(!baseSvg.includes('data-diff-leaves') && !baseSvg.includes('data-diff-lamp'), 'base SVG must not highlight diff answers');

  const leavesList = Array.from(lab.model.controls.find((c) => c.id === 'leaves').values);
  const lampList = Array.from(lab.model.controls.find((c) => c.id === 'lamp').values);
  assert.deepEqual(leavesList, [10, 20]);
  assert.deepEqual(lampList, [10, 30]);

  const expectedTable = {
    '20,10': { bub: 24, phrase: 'chỉ để làm lại, kiểm số đo', diffL: false, diffD: false },
    '20,30': { bub: 10, phrase: 'so sánh công bằng cho ánh sáng: 24 và 10', diffL: false, diffD: true },
    '10,10': { bub: 12, phrase: 'so sánh công bằng cho số lá: 24 và 12', diffL: true, diffD: false },
    '10,30': { bub: 5, phrase: 'chưa biết điều nào gây ra chênh lệch', diffL: true, diffD: true }
  };

  const seen = new Set();
  for (const leaves of leavesList) {
    for (const lamp of lampList) {
      const exp = expectedTable[`${leaves},${lamp}`];
      const svg = lab.model.draw({ leaves, lamp });
      seen.add(svg);

      // Simulated data label
      assert.ok(svg.includes('Số giả sử'));

      // Exact countable leaves & bubbles
      assert.equal((svg.match(/data-leaf="a"/g) || []).length, 20);
      assert.equal((svg.match(/data-leaf="b"/g) || []).length, leaves);
      assert.equal((svg.match(/data-bubble="a"/g) || []).length, 24);
      assert.equal((svg.match(/data-bubble="b"/g) || []).length, exp.bub);

      // Proportional lamp distance: cup rim y=196; 10 cm -> 36 px, 30 cm -> 108 px (ratio 1:3)
      const guideA = svg.match(/data-lamp-guide="a"[^>]*y1="([^"]+)"[^>]*y2="([^"]+)"/);
      const guideB = svg.match(/data-lamp-guide="b"[^>]*y1="([^"]+)"[^>]*y2="([^"]+)"/);
      assert.ok(guideA && guideB);
      const distA = Number(guideA[2]) - Number(guideA[1]);
      const distB = Number(guideB[2]) - Number(guideB[1]);
      assert.equal(distA, 36);
      assert.equal(distB, lamp === 10 ? 36 : 108);
      assert.equal(distB / distA, lamp / 10);

      // Colored highlight borders on differing conditions
      assert.equal(svg.includes('data-diff-leaves="1"'), exp.diffL);
      assert.equal(svg.includes('data-diff-lamp="1"'), exp.diffD);

      // Readout matches comparison type and mentions simulated data
      const roText = Array.from(lab.model.readout({ leaves, lamp })).map((x) => x.vi).join(' ');
      assert.ok(roText.includes('Số giả sử'));
      assert.ok(roText.includes(exp.phrase), `missing "${exp.phrase}" in "${roText}"`);
    }
  }
  assert.equal(seen.size, 4);

  // Explain limit must mention heat from lamp, repeat trials, and approximate bubble measure
  assert.ok(lab.explain.limit.vi.includes('ấm lên') && lab.explain.limit.vi.includes('vài lần') && lab.explain.limit.vi.includes('gần đúng'));
});

test('b7-photosynthesis-fair: đáp án 3 câu tự giải kiểm độc lập', () => {
  const lab = env().labs.get('b7-photosynthesis-fair');
  const byId = Object.fromEntries(Array.from(lab.transfer).map((q) => [q.id, q]));

  // 1. xp-pf-table: lamp constant (10), temp constant, leaves vary (10,20,30) -> leaf count
  const rows = [
    { leaves: 10, lamp: 10, bubbles: 12 },
    { leaves: 20, lamp: 10, bubbles: 24 },
    { leaves: 30, lamp: 10, bubbles: 36 }
  ];
  const uniqueLamps = new Set(rows.map((r) => r.lamp));
  const uniqueLeaves = new Set(rows.map((r) => r.leaves));
  assert.equal(uniqueLamps.size, 1);
  assert.equal(uniqueLeaves.size, 3);
  assert.ok(byId['xp-pf-table'].options[byId['xp-pf-table'].correct].text.vi.includes('Số lá'));

  // 2. xp-pf-temp: C (20, 10, 35) vs D (20, 30, 25) -> 2 variables differ (lamp + temp)
  const c = { leaves: 20, lamp: 10, temp: 35 };
  const d = { leaves: 20, lamp: 30, temp: 25 };
  const diffKeys = Object.keys(c).filter((k) => c[k] !== d[k]);
  assert.deepEqual(diffKeys, ['lamp', 'temp']);
  assert.ok(byId['xp-pf-temp'].options[byId['xp-pf-temp'].correct].text.vi.includes('Nhiệt độ nước'));

  // 3. xp-pf-design: from A (20, 10, 28) -> only lamp changes -> (20, 30, 28)
  const ans3 = byId['xp-pf-design'].options[byId['xp-pf-design'].correct].text.vi;
  assert.ok(ans3.includes('20 lá') && ans3.includes('30 cm') && ans3.includes('28 °C'));
});
