'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['p7-braking'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/p7-braking.js');
  return e.KL;
}

test('p7-braking: độ dài đoạn tô và số trong readout khớp v (m/s) × tr mọi tổ hợp', () => {
  const lab = env().labs.get('p7-braking');
  const vs = lab.model.controls.find(c => c.id === 'v').values;
  const trs = lab.model.controls.find(c => c.id === 'tr').values;
  assert.strictEqual(vs.length * trs.length, 6);

  const SCALE = 8;
  for (const v of vs) {
    for (const tr of trs) {
      const expectedMs = v / 3.6;
      const expectedDist = expectedMs * tr;
      const svg = lab.model.draw({ v: v, tr: tr });
      const m = svg.match(/data-react-bar="1" data-dist="([^"]+)" x="40" y="132" width="([^"]+)"/);
      assert.ok(m, `bar exists for (${v}, ${tr})`);
      assert.strictEqual(Number(m[1]), expectedDist, `dist attr for (${v}, ${tr})`);
      assert.strictEqual(Number(m[2]), expectedDist * SCALE, `bar width for (${v}, ${tr})`);

      const read = lab.model.readout({ v: v, tr: tr }).map(x => x.vi).join(' ');
      assert.ok(read.includes(`${expectedMs} m/s`), `m/s readout for (${v}, ${tr})`);
      assert.ok(read.includes(`= ${expectedDist} m`), `dist readout for (${v}, ${tr})`);
    }
  }
});

test('p7-braking: đáp án câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('p7-braking');
  const byId = Object.fromEntries(lab.transfer.map(q => [q.id, q]));

  // xp-bk-calc: 90 km/h = 25 m/s; 25 * 1.4 = 35 m
  const d1 = (90 / 3.6) * 1.4;
  assert.strictEqual(d1, 35);
  assert.ok(byId['xp-bk-calc'].options[byId['xp-bk-calc'].correct].text.vi.includes('35 m'));

  // xp-bk-unit-error: 36 km/h = 10 m/s; 10 * 1 = 10 m
  const d2 = (36 / 3.6) * 1;
  assert.strictEqual(d2, 10);
  assert.ok(byId['xp-bk-unit-error'].options[byId['xp-bk-unit-error'].correct].text.vi.includes('10 m'));

  // xp-bk-obstacle: 54 km/h = 15 m/s; 1 s -> 15 m < 25 m; 2 s -> 30 m > 25 m
  assert.ok((54 / 3.6) * 1 < 25 && (54 / 3.6) * 2 > 25);
  assert.ok(byId['xp-bk-obstacle'].proof.vi.includes('15 × 2 = 30 m (> 25 m)') && byId['xp-bk-obstacle'].proof.vi.includes('15 × 1 = 15 m (< 25 m)'));
  assert.ok(byId['xp-bk-obstacle'].options[byId['xp-bk-obstacle'].correct].text.vi.includes('nhìn điện thoại'));
});
