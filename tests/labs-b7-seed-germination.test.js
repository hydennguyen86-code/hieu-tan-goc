'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['b7-seed-germination'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/b7-seed-germination.js');
  return e.KL;
}

test('b7-seed-germination: chỉ đúng 1 tổ hợp (moist, 28, good) có rễ mầm trong 12 tổ hợp', () => {
  const lab = env().labs.get('b7-seed-germination');
  const waters = lab.model.controls.find(c => c.id === 'water').values;
  const temps = lab.model.controls.find(c => c.id === 'temp').values;
  const seeds = lab.model.controls.find(c => c.id === 'seed').values;
  assert.strictEqual(waters.length * temps.length * seeds.length, 12);

  let sproutedCombos = 0;
  for (const w of waters) {
    for (const t of temps) {
      for (const sd of seeds) {
        const svg = lab.model.draw({ water: w, temp: t, seed: sd });
        const sproutCount = (svg.match(/data-sprout="1"/g) || []).length;
        const shouldSprout = (w === 'moist' && t === 28 && sd === 'good');
        if (shouldSprout) {
          assert.strictEqual(sproutCount, 3, '3 sprouted seeds for (moist, 28, good)');
          sproutedCombos++;
        } else {
          assert.strictEqual(sproutCount, 0, `no sprout for (${w}, ${t}, ${sd})`);
          const read = lab.model.readout({ water: w, temp: t, seed: sd }).map(x => x.vi).join(' ');
          if (w === 'dry') assert.ok(read.includes('thiếu nước'));
          if (w === 'flood') assert.ok(read.includes('thiếu không khí'));
          if (t === 4) assert.ok(read.includes('4 °C'));
          if (sd === 'bad') assert.ok(read.includes('hạt lép'));
        }
      }
    }
  }
  assert.strictEqual(sproutedCombos, 1);
});

test('b7-seed-germination: đáp án câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('b7-seed-germination');
  const byId = Object.fromEntries(lab.transfer.map(q => [q.id, q]));

  // Cup 1 only meets (moist, 28, good)
  assert.ok(byId['xp-gm-which-cup'].options[byId['xp-gm-which-cup'].correct].text.vi.includes('Chỉ Cốc 1'));
  // Flooded lacks air for respiration
  assert.ok(byId['xp-gm-flood-error'].options[byId['xp-gm-flood-error'].correct].text.vi.includes('thiếu không khí'));
  // Fair test varies only temperature
  assert.ok(byId['xp-gm-fair-test'].options[byId['xp-gm-fair-test'].correct].text.vi.includes('Chỉ khác nhiệt độ'));
});
