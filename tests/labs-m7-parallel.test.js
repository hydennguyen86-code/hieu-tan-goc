'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m7-parallel'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m7-parallel.js');
  return e.KL;
}

function lineVec(svg, name) {
  const re = new RegExp(`data-line="${name}"[^>]*x1="([^"]+)" y1="([^"]+)" x2="([^"]+)" y2="([^"]+)"`);
  const m = svg.match(re);
  assert.ok(m, `line ${name} found`);
  return { dx: Number(m[3]) - Number(m[1]), dy: Number(m[4]) - Number(m[2]) };
}

test('m7-parallel: góc đo lại từ tọa độ đúng theta (< 0.5 deg) và nhãn song song chỉ khi theta = 60', () => {
  const lab = env().labs.get('m7-parallel');
  const thetas = lab.model.controls.find(c => c.id === 'theta').values;
  const pairs = lab.model.controls.find(c => c.id === 'pair').values;
  assert.strictEqual(thetas.length * pairs.length, 10);

  for (const th of thetas) {
    for (const pr of pairs) {
      const svg = lab.model.draw({ theta: th, pair: pr });
      const vb = lineVec(svg, 'b'); // ray B -> right (phi = theta - 60)
      const vc = lineVec(svg, 'c'); // ray A -> B (down-left: 120 deg), so B -> A is -vc (-60 deg)
      const baX = -vc.dx, baY = -vc.dy;
      const dot = vb.dx * baX + vb.dy * baY;
      const cosAng = dot / (Math.hypot(vb.dx, vb.dy) * Math.hypot(baX, baY));
      const measuredDeg = Math.acos(Math.max(-1, Math.min(1, cosAng))) * 180 / Math.PI;
      assert.ok(Math.abs(measuredDeg - th) < 0.5, `measured ${measuredDeg} vs ${th} for (${th}, ${pr})`);

      const read = lab.model.readout({ theta: th, pair: pr }).map(x => x.vi).join(' ');
      if (th === 60) {
        assert.ok(read.includes('song song') && svg.includes('a // b'), `parallel for (${th}, ${pr})`);
      } else {
        assert.ok(!read.includes('song song') && svg.includes('a cắt b'), `intersecting for (${th}, ${pr})`);
      }
    }
  }
});

test('m7-parallel: đáp án câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m7-parallel');
  const byId = Object.fromEntries(lab.transfer.map(q => [q.id, q]));

  // Equal 72 -> parallel and corresponding 72
  assert.ok(byId['xp-pl-verify'].options[byId['xp-pl-verify'].correct].text.vi.includes('72°'));
  // Co-interior 110 + 110 = 220 != 180
  assert.strictEqual(110 + 110, 220);
  assert.ok(byId['xp-pl-cointerior-error'].options[byId['xp-pl-cointerior-error'].correct].text.vi.includes('220°'));
  // Acute supplement of 125 is 180 - 125 = 55
  assert.strictEqual(180 - 125, 55);
  assert.ok(byId['xp-pl-calc-obtuse'].options[byId['xp-pl-calc-obtuse'].correct].text.vi.includes('55°'));
});
