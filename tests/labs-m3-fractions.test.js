'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-fractions'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-fractions.js');
  return e.KL;
}

test('m3-fractions: hình đúng số phần, bề rộng từng phần và so sánh với mọi (m, n)', () => {
  const lab = env().labs.get('m3-fractions');
  const BAR_W = 320;

  // Base drawing: 2 equal parts (160 px) and 4 equal parts (80 px), 1 shaded each
  const baseSvg = lab.base.draw();
  const baseTop = [...baseSvg.matchAll(/<rect data-bar="base-top"[^>]*\swidth="([\d.]+)"/g)].map((m) => +m[1]);
  const baseBot = [...baseSvg.matchAll(/<rect data-bar="base-bot"[^>]*\swidth="([\d.]+)"/g)].map((m) => +m[1]);
  assert.equal(baseTop.length, 2);
  assert.equal(baseBot.length, 4);
  baseTop.forEach((w) => assert.ok(Math.abs(w - BAR_W / 2) < 0.05));
  baseBot.forEach((w) => assert.ok(Math.abs(w - BAR_W / 4) < 0.05));

  const nVals = lab.model.controls.find((c) => c.id === 'n').values;
  const mVals = lab.model.controls.find((c) => c.id === 'm').values;
  assert.deepEqual(nVals, [2, 3, 4, 5, 6, 7, 8, 9]);
  assert.deepEqual(mVals, [2, 3]);

  for (const m of mVals) {
    for (const n of nVals) {
      const svg = lab.model.draw({ m, n });
      const topW = [...svg.matchAll(/<rect data-bar="top"[^>]*\swidth="([\d.]+)"/g)].map((x) => +x[1]);
      const botW = [...svg.matchAll(/<rect data-bar="bot"[^>]*\swidth="([\d.]+)"/g)].map((x) => +x[1]);
      assert.equal(topW.length, m, `top segments for m=${m}, n=${n}`);
      assert.equal(botW.length, n, `bot segments for m=${m}, n=${n}`);
      topW.forEach((w) => assert.ok(Math.abs(w - BAR_W / m) < 0.05, `top width ${w} vs ${BAR_W / m}`));
      botW.forEach((w) => assert.ok(Math.abs(w - BAR_W / n) < 0.05, `bot width ${w} vs ${BAR_W / n}`));

      const shadedTop = (svg.match(/data-shaded="top"/g) || []).length;
      const shadedBot = (svg.match(/data-shaded="bot"/g) || []).length;
      assert.equal(shadedTop, 1);
      assert.equal(shadedBot, 1);

      const readout = lab.model.readout({ m, n }).map((l) => l.vi).join(' ');
      if (1 / m > 1 / n) assert.ok(readout.includes('to hơn'), readout);
      else if (1 / m < 1 / n) assert.ok(readout.includes('nhỏ hơn'), readout);
      else assert.ok(readout.includes(`bằng 1/${n}`), readout);
    }
  }
});

test('m3-fractions: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-fractions');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 1/6 vs 1/8 on equal loaves: 1/6 > 1/8
  assert.ok(1 / 6 > 1 / 8);
  assert.ok(byId['xp-fr-cake'].options[byId['xp-fr-cake'].correct].text.vi.includes('1/6'));

  // 2. Unequal 4 pieces cannot be called 1/4
  assert.ok(byId['xp-fr-unequal'].options[byId['xp-fr-unequal'].correct].text.vi.includes('không bằng nhau'));

  // 3. Counterexamples for different-sized wholes: 1/4 of 400 = 100 > 1/2 of 100 = 50, while 1/4 of 120 = 30 < 1/2 of 100 = 50
  assert.ok(400 / 4 > 100 / 2);
  assert.ok(120 / 4 < 100 / 2);
  assert.ok(byId['xp-fr-whole'].options[byId['xp-fr-whole'].correct].text.vi.includes('Chưa chắc'));
});
