'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-speed'], now: '2026-12-18T08:30:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-speed.js');
  return e.KL;
}

function parsePoints(svg, tag) {
  const m = svg.match(new RegExp('<polyline data-graph="' + tag + '" points="([^"]+)"'));
  assert.ok(m, `missing polyline ${tag}`);
  return m[1].trim().split(/\s+/).map((pair) => pair.split(',').map(Number));
}

test('p7-speed: tọa độ các đỉnh đồ thị An và Bình đúng tỉ lệ cho cả 6 tổ hợp', () => {
  const lab = env().labs.get('p7-speed');
  const vVals = lab.model.controls.find((c) => c.id === 'v').values;
  const rVals = lab.model.controls.find((c) => c.id === 'rest').values;
  assert.deepEqual(vVals, [6, 12, 18]);
  assert.deepEqual(rVals, [0, 30]);
  const X0 = 60, Y0 = 224, SX = 130, SY = 4;

  for (const v of vVals) {
    for (const rest of rVals) {
      const svg = lab.model.draw({ v, rest });
      const an = parsePoints(svg, 'an');
      assert.deepEqual(an, [[X0, Y0], [X0 + 2 * SX, Y0 - 24 * SY]]);

      const binh = parsePoints(svg, 'binh');
      const moveH = 2 - rest / 60;
      const expDist = v * moveH;
      if (rest === 0) {
        assert.deepEqual(binh, [[X0, Y0], [X0 + 2 * SX, Y0 - expDist * SY]]);
      } else {
        const sHalf = 0.5 * v;
        assert.deepEqual(binh, [
          [X0, Y0],
          [X0 + 0.5 * SX, Y0 - sHalf * SY],
          [X0 + 1 * SX, Y0 - sHalf * SY],
          [X0 + 2 * SX, Y0 - expDist * SY]
        ]);
      }
      const readout = lab.model.readout({ v, rest }).map((l) => l.vi).join(' ');
      assert.ok(readout.includes(`${expDist} km`), readout);
    }
  }
});

test('p7-speed: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('p7-speed');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. (28 - 8) / (3 - 1) = 10 km/h
  assert.equal((28 - 8) / (3 - 1), 10);
  assert.ok(byId['xp-sg-slope'].options[byId['xp-sg-slope'].correct].text.vi.includes('10 km/h'));

  // 2. Flat segment -> standing still
  assert.ok(byId['xp-sg-flat'].options[byId['xp-sg-flat'].correct].text.vi.includes('đứng yên'));

  // 3. Intersection -> meet at (2 h, 16 km)
  assert.ok(byId['xp-sg-meet'].options[byId['xp-sg-meet'].correct].text.vi.includes('gặp nhau'));
});
