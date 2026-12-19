'use strict';
const test = require('node:test');
const assert = require('assert');
const { load, pathScripts } = require('./helpers');

function env() {
  const e = load({ lessons: ['m3-clock'], now: '2026-12-19T08:00:00Z' });
  pathScripts().forEach(e.run);
  e.run('js/labs.js');
  e.run('js/labs/m3-clock-plan.js');
  return e.KL;
}

test('m3-clock-plan: 15 tổ hợp tính đúng giờ tới, trạng thái, thanh tỉ lệ và góc kim đồng hồ', () => {
  const lab = env().labs.get('m3-clock-plan');
  assert.ok(lab, 'lab m3-clock-plan must register by id');
  assert.equal(lab.lesson, 'm3-clock');
  assert.equal(lab.skill, 'ck-dur');

  const baseSvg = lab.base.draw();
  assert.ok(!baseSvg.includes('data-travel-bar'), 'base SVG must not spoil travel bar or arrival');

  const leaves = Array.from(lab.model.controls.find((c) => c.id === 'leave').values);
  const travels = Array.from(lab.model.controls.find((c) => c.id === 'travel').values);
  assert.deepEqual(leaves, [425, 435, 445, 450, 460]);
  assert.deepEqual(travels, [15, 20, 30]);

  const seen = new Set();
  const exact745 = [];
  const exact800 = [];
  const lateCases = [];

  for (const leave of leaves) {
    for (const travel of travels) {
      const arrive = leave + travel;
      const h = Math.floor(arrive / 60);
      const m = arrive % 60;
      const expectedVi = `${h} giờ ${m < 10 ? '0' + m : m}`;

      const svg = lab.model.draw({ leave, travel });
      seen.add(svg);
      const ro = Array.from(lab.model.readout({ leave, travel }));
      const roText = ro.map((x) => x.vi).join(' ');

      // Arrival time formatted properly (e.g., 8 giờ 10, never 7 giờ 70)
      assert.ok(roText.includes(expectedVi), `expected ${expectedVi} in readout: ${roText}`);
      assert.ok(!roText.includes('7 giờ 6') && !roText.includes('7 giờ 7'), 'must wrap hour properly');

      // Status checks (independent)
      if (arrive < 465) {
        assert.ok(roText.includes('Kịp thay trang phục'));
      } else if (arrive === 465) {
        exact745.push(`${leave}+${travel}`);
        assert.ok(roText.includes('vừa kịp, không dư phút nào'), `exact 7:45 readout missing phrase: ${roText}`);
      } else if (arrive <= 480) {
        if (arrive === 480) exact800.push(`${leave}+${travel}`);
        assert.ok(roText.includes('Kịp buổi diễn nhưng không kịp thay trang phục'), `show-only readout mismatch: ${roText}`);
      } else {
        lateCases.push(`${leave}+${travel}`);
        assert.ok(roText.includes('Trễ buổi diễn'), `late readout mismatch: ${roText}`);
      }

      // Proportional travel bar: width must be travel * 4 px, x must be 50 + (leave - 420) * 4
      const barMatch = svg.match(/data-travel-bar="1"[^>]*x="([^"]+)"[^>]*width="([^"]+)"/);
      assert.ok(barMatch, 'travel bar must exist');
      assert.equal(Number(barMatch[1]), 50 + (leave - 420) * 4);
      assert.equal(Number(barMatch[2]), travel * 4);

      // Clock hand angles for arrive clock (cx=296, cy=304, r=70, lenH=28, lenM=39.2)
      const arriveClockMatch = svg.match(/data-clock="arrive"[\s\S]*?<\/g>/);
      assert.ok(arriveClockMatch, 'arrive clock must exist');
      const hourLine = arriveClockMatch[0].match(/data-hand="hour"[^>]*x2="([^"]+)" y2="([^"]+)"/);
      const minLine = arriveClockMatch[0].match(/data-hand="minute"[^>]*x2="([^"]+)" y2="([^"]+)"/);
      assert.ok(hourLine && minLine);

      const expectedAngH = (((h % 12) + m / 60) * 30 - 90) * Math.PI / 180;
      const expectedAngM = (m * 6 - 90) * Math.PI / 180;
      const expHx = 296 + 28 * Math.cos(expectedAngH);
      const expHy = 304 + 28 * Math.sin(expectedAngH);
      const expMx = 296 + 39.2 * Math.cos(expectedAngM);
      const expMy = 304 + 39.2 * Math.sin(expectedAngM);

      assert.ok(Math.abs(Number(hourLine[1]) - expHx) < 0.05 && Math.abs(Number(hourLine[2]) - expHy) < 0.05, 'hour hand angle mismatch');
      assert.ok(Math.abs(Number(minLine[1]) - expMx) < 0.05 && Math.abs(Number(minLine[2]) - expMy) < 0.05, 'minute hand angle mismatch');
    }
  }

  assert.equal(seen.size, 15);
  assert.deepEqual(exact745, ['435+30', '445+20', '450+15']);
  assert.deepEqual(exact800, ['450+30', '460+20']);
  assert.deepEqual(lateCases, ['460+30']);
});

test('m3-clock-plan: đáp án 3 câu tự giải tính lại độc lập', () => {
  const lab = env().labs.get('m3-clock-plan');
  const byId = Object.fromEntries(Array.from(lab.transfer).map((q) => [q.id, q]));

  // 1. xp-cp-class: 7:30 (450) - 10 - 25 = 415 -> 6:55
  const leave1 = 7 * 60 + 30 - 10 - 25;
  assert.equal(leave1, 6 * 60 + 55);
  assert.ok(byId['xp-cp-class'].options[byId['xp-cp-class'].correct].text.vi.includes('6 giờ 55'));

  // 2. xp-cp-error: 5:00 (300) - 20 - 15 = 265 -> 4:25
  const leave2 = 5 * 60 - 20 - 15;
  assert.equal(leave2, 4 * 60 + 25);
  assert.ok(byId['xp-cp-error'].options[byId['xp-cp-error'].correct].text.vi.includes('4 giờ 25'));

  // 3. xp-cp-detour: 7:25 (445) + 20 + 10 = 475 -> 7:55 (between 7:45 and 8:00)
  const arr3 = 7 * 60 + 25 + 20 + 10;
  assert.equal(arr3, 7 * 60 + 55);
  assert.ok(arr3 > 7 * 60 + 45 && arr3 <= 8 * 60);
  const ans3 = byId['xp-cp-detour'].options[byId['xp-cp-detour'].correct].text.vi;
  assert.ok(ans3.includes('7 giờ 55') && ans3.includes('không kịp thay trang phục'));
});
