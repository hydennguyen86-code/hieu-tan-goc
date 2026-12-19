'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-sun-shadow'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-sun-shadow.js');
  return e.KL;
}

test('s3-sun-shadow: tia nắng thẳng hàng, hướng bóng và độ dài bóng đúng mọi tổ hợp', () => {
  const lab = env().labs.get('s3-sun-shadow');
  const times = lab.model.controls.find(c => c.id === 'time').values;
  const hs = lab.model.controls.find(c => c.id === 'h').values;
  assert.strictEqual(times.length * hs.length, 10);

  const SCALE = 20, CX = 200, GY = 212;
  for (const t of times) {
    for (const h of hs) {
      const svg = lab.model.draw({ time: t, h: h });
      const sunX = Number(svg.match(/data-sun-x="([^"]+)"/)[1]);
      const sunY = Number(svg.match(/data-sun-y="([^"]+)"/)[1]);
      const tipX = Number(svg.match(/data-tip-x="([^"]+)"/)[1]);
      const tipY = Number(svg.match(/data-tip-y="([^"]+)"/)[1]);
      const shadLen = Number(svg.match(/data-shadow-len="([^"]+)"/)[1]);

      assert.strictEqual(tipX, CX);
      assert.strictEqual(tipY, GY - h * SCALE);

      if (t === 12) {
        assert.ok(shadLen < (h * SCALE) / 5, `noon shadow < 1/5 height for h=${h}`);
        assert.ok(!svg.includes('bóng về phía'), 'no direction label at noon');
      } else {
        const deg = (t === 7 || t === 17) ? 14 : 43;
        const expectedLen = (h * SCALE) / Math.tan(deg * Math.PI / 180);
        assert.ok(Math.abs(shadLen - expectedLen) < 0.2, `shadow len for t=${t}, h=${h}`);

        const shadEnd = Number(svg.match(/data-shadow-end="([^"]+)"/)[1]);
        if (t < 12) {
          assert.ok(sunX > CX && shadEnd < CX, `morning shadow West for t=${t}`);
        } else {
          assert.ok(sunX < CX && shadEnd > CX, `afternoon shadow East for t=${t}`);
        }

        // Check collinearity: perpendicular distance of (tipX, tipY) to line (sun -> shadowEnd) < 0.5 px
        const dx = shadEnd - sunX, dy = GY - sunY;
        const dist = Math.abs(dy * tipX - dx * tipY + shadEnd * sunY - GY * sunX) / Math.hypot(dx, dy);
        assert.ok(dist < 0.5, `collinearity error ${dist} >= 0.5 px for t=${t}, h=${h}`);
      }
    }
  }
});

test('s3-sun-shadow: đáp án câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('s3-sun-shadow');
  const byId = Object.fromEntries(lab.transfer.map(q => [q.id, q]));

  // 4 PM -> Sun West -> shadow East
  assert.ok(byId['xp-ss-afternoon'].options[byId['xp-ss-afternoon'].correct].text.vi.includes('Đông'));
  // Noon -> shortest shadow
  assert.ok(byId['xp-ss-noon-error'].options[byId['xp-ss-noon-error'].correct].text.vi.includes('rất ngắn'));
  // 2 m stick > 1 m stick at 9 AM -> both West, B longer
  const l1 = 1 / Math.tan(43 * Math.PI / 180);
  const l2 = 2 / Math.tan(43 * Math.PI / 180);
  assert.ok(l2 > l1);
  assert.ok(byId['xp-ss-two-sticks'].options[byId['xp-ss-two-sticks'].correct].text.vi.includes('que B dài hơn'));
});
