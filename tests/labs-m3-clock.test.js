'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-clock'], now: '2026-12-18T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-clock.js');
  return e.KL;
}

function getHand(svg, clockTag, hand) {
  const re = new RegExp('<line data-clock="' + clockTag + '" data-hand="' + hand +
    '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"');
  const m = svg.match(re);
  assert.ok(m, `missing hand ${clockTag}/${hand}`);
  return { x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] };
}

function checkClockHands(svg, clockTag, r, totalMin) {
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  const hRad = ((h % 12) * 30 + m * 0.5) * Math.PI / 180;
  const mRad = (m * 6) * Math.PI / 180;

  const hh = getHand(svg, clockTag, 'hour');
  const mh = getHand(svg, clockTag, 'min');
  const expHx = hh.x1 + r * 0.4 * Math.sin(hRad);
  const expHy = hh.y1 - r * 0.4 * Math.cos(hRad);
  const expMx = mh.x1 + r * 0.56 * Math.sin(mRad);
  const expMy = mh.y1 - r * 0.56 * Math.cos(mRad);

  assert.ok(Math.hypot(hh.x2 - expHx, hh.y2 - expHy) < 0.5, `hour hand error for ${clockTag} at ${totalMin}`);
  assert.ok(Math.hypot(mh.x2 - expMx, mh.y2 - expMy) < 0.5, `min hand error for ${clockTag} at ${totalMin}`);
}

test('m3-clock: góc kim giờ, kim phút (< 0.5 px) và thanh thời gian đúng tỉ lệ cho cả 18 tổ hợp', () => {
  const lab = env().labs.get('m3-clock');
  checkClockHands(lab.base.draw(), 'base', 72, 465);

  const starts = lab.model.controls.find((c) => c.id === 'start').values;
  const durs = lab.model.controls.find((c) => c.id === 'dur').values;
  assert.deepEqual(starts, [450, 465, 530]);
  assert.deepEqual(durs, [10, 15, 20, 30, 45, 60]);

  for (const start of starts) {
    for (const dur of durs) {
      const svg = lab.model.draw({ start, dur });
      checkClockHands(svg, 'start', 66, start);
      checkClockHands(svg, 'end', 66, start + dur);

      const bar = svg.match(/<rect data-timeline="dur" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/);
      assert.ok(bar, `missing timeline bar for ${start}+${dur}`);
      const winStart = Math.floor(start / 60) * 60;
      const expX = 30 + ((start - winStart) / 120) * 340;
      const expW = (dur / 120) * 340;
      assert.ok(Math.abs(+bar[1] - expX) < 0.5, `timeline x ${bar[1]} vs ${expX}`);
      assert.ok(Math.abs(+bar[2] - expW) < 0.5, `timeline w ${bar[2]} vs ${expW}`);
    }
  }
});

test('m3-clock: đáp án 3 câu tự giải tính lại độc lập và câu 3 chỉ vẽ đồng hồ bắt đầu', () => {
  const lab = env().labs.get('m3-clock');
  const byId = Object.fromEntries(lab.transfer.map((q) => [q.id, q]));

  // 1. 9:40 -> 10:10 = 610 - 580 = 30 min
  assert.equal((10 * 60 + 10) - (9 * 60 + 40), 30);
  assert.ok(byId['xp-ck-span'].options[byId['xp-ck-span'].correct].text.vi.includes('30 phút'));

  // 2. 6:50 + 25 = 435 = 7:15
  const t2 = 6 * 60 + 50 + 25;
  assert.equal(Math.floor(t2 / 60), 7);
  assert.equal(t2 % 60, 15);
  assert.ok(byId['xp-ck-wrap'].options[byId['xp-ck-wrap'].correct].text.vi.includes('7 giờ 15'));

  // 3. 10:50 + 20 = 670 = 11:10; draw() has only start clock (650) and no end clock
  const t3 = 10 * 60 + 50 + 20;
  assert.equal(Math.floor(t3 / 60), 11);
  assert.equal(t3 % 60, 10);
  const q3Svg = byId['xp-ck-face'].draw();
  checkClockHands(q3Svg, 'q3-start', 72, 650);
  assert.ok(!q3Svg.includes('data-clock="end"'));
  assert.ok(byId['xp-ck-face'].options[byId['xp-ck-face'].correct].text.vi.includes('11 giờ 10'));
});
