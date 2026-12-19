'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['s3-day-night'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/s3-day-night.js');
  return e.KL;
}

test('s3-day-night: vị trí điểm VN trên vòng tròn và góc 180 + 15t đúng mọi tổ hợp', () => {
  const lab = env().labs.get('s3-day-night');
  const spins = lab.model.controls.find(c => c.id === 'spin').values;
  const ts = lab.model.controls.find(c => c.id === 't').values;
  assert.strictEqual(spins.length * ts.length, 8);

  const CX = 240, CY = 158, R = 56;
  for (const sp of spins) {
    for (const t of ts) {
      const svg = lab.model.draw({ spin: sp, t: t });
      const m = svg.match(/data-vn="1" data-angle="([^"]+)" data-phase="([^"]+)" cx="([^"]+)" cy="([^"]+)"/);
      assert.ok(m, `marker present for (${sp}, ${t})`);
      const angle = Number(m[1]), phase = m[2], x = Number(m[3]), y = Number(m[4]);

      const expectedAngle = sp === 'yes' ? 180 + 15 * t : 180;
      assert.strictEqual(angle, expectedAngle, `angle for (${sp}, ${t})`);

      const rad = expectedAngle * Math.PI / 180;
      const ex = CX + R * Math.cos(rad);
      const ey = CY - R * Math.sin(rad);
      assert.ok(Math.abs(x - ex) < 0.2 && Math.abs(y - ey) < 0.2, `coords on circle for (${sp}, ${t})`);

      const distR = Math.hypot(x - CX, y - CY);
      assert.ok(Math.abs(distR - R) < 0.2, 'point lies on Earth circle');

      if (sp === 'no' || t === 0) assert.strictEqual(phase, 'day');
      else if (t === 6) assert.strictEqual(phase, 'dusk');
      else if (t === 12) assert.strictEqual(phase, 'night');
      else if (t === 18) assert.strictEqual(phase, 'dawn');
    }
  }
});

test('s3-day-night: đáp án câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('s3-day-night');
  const byId = Object.fromEntries(lab.transfer.map(q => [q.id, q]));

  // Opposite side of noon (0h) is 12h later -> midnight (night)
  assert.ok(byId['xp-dn-opposite'].options[byId['xp-dn-opposite'].correct].text.vi.includes('Ban đêm'));
  // Disproving Sun off: opposite side has sunny daytime
  assert.ok(byId['xp-dn-sun-off'].options[byId['xp-dn-sun-off'].correct].text.vi.includes('bên kia Trái Đất'));
  // Sunrise in East: Earth spins West to East
  assert.ok(byId['xp-dn-sunrise'].options[byId['xp-dn-sunrise'].correct].text.vi.includes('Tây sang Đông'));
});
