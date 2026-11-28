/* [Opus-B] Model of the sound widget (lessons/p7-sound/widgets.js): pure functions + membrane history. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-sound'] });
const m = KL.widgets['p7-sound/air-row'].model;

function run(src, seconds, cfg) { for (let t = 0; t < seconds; t += 1 / 60) src.step(1 / 60, cfg); }

test('a particle repeats the membrane motion later: delay = distance / speed', () => {
  const src = m.Source();
  const cfg = { on: true, amp: 1, freq: 1 };
  run(src, 3, cfg);
  const d = 110;                         // 1 s of travel at the display speed
  assert.equal(m.delay(d), 1);
  // what a particle 110 px away does now, the membrane did 1 s ago
  assert.equal(m.displacement(src, d, 1), src.at(1).s);
  // before the wave arrives, far particles have not moved at all
  const fresh = m.Source(); run(fresh, 0.5, cfg);
  assert.equal(m.displacement(fresh, 300, 1), 0);
  assert.notEqual(m.displacement(fresh, 10, 1), 0);
});

test('particles only vibrate around home: displacement never exceeds the amplitude', () => {
  const src = m.Source();
  m.AMPS.forEach((a, ai) => {
    run(src, 2, { on: true, amp: ai, freq: 2 });
    for (let k = 0; k < 200; k++) assert.ok(Math.abs(src.at(k / 120).s) <= a.px + 1e-9);
  });
});

test('wave speed does not depend on amplitude or frequency (loud is not faster)', () => {
  const speeds = new Set();
  m.AMPS.forEach((a, ai) => m.FREQS.forEach((f, fi) => {
    const src = m.Source(); const cfg = { on: true, amp: ai, freq: fi };
    // time until a particle 220 px away first moves
    let t = 0; while (m.displacement(src, 220, 1) === 0 && t < 5) { src.step(1 / 120, cfg); t += 1 / 120; }
    speeds.add(Math.round(220 / t / 5) * 5);
  }));
  assert.equal(speeds.size, 1);
});

test('a change of amplitude reaches a far particle only after the travel time', () => {
  const src = m.Source();
  run(src, 4, { on: true, amp: 0, freq: 1 });
  run(src, 0.5, { on: true, amp: 2, freq: 1 });
  assert.equal(src.at(0).a, 2);           // membrane already swings widely
  assert.equal(src.at(m.delay(330)).a, 0);// 3 s away: still the old, small vibration
});

test('vacuum carries nothing', () => {
  const src = m.Source(); run(src, 3, { on: true, amp: 2, freq: 1 });
  assert.equal(m.displacement(src, 50, 0), 0);
});

test('higher frequency means shorter wavelength at the same speed', () => {
  assert.ok(m.wavelength(m.V_DISP, m.FREQS[2].disp) < m.wavelength(m.V_DISP, m.FREQS[0].disp));
  assert.equal(m.wavelength(340, 440).toFixed(2), '0.77');
  // displayed frequencies keep the same ratios as the real tones (octaves)
  assert.equal(m.FREQS[1].disp / m.FREQS[0].disp, m.FREQS[1].real / m.FREQS[0].real);
  assert.equal(m.FREQS[2].disp / m.FREQS[1].disp, m.FREQS[2].real / m.FREQS[1].real);
});

test('loudness: doubling the amplitude adds about 6 dB; human hearing about 20-20000 Hz', () => {
  assert.equal(m.decibels(1) - m.decibels(0), 6);
  assert.equal(m.decibels(2) - m.decibels(1), 6);
  assert.ok(m.audible(440) && m.audible(20) && m.audible(20000));
  assert.ok(!m.audible(10) && !m.audible(30000));
  m.FREQS.forEach((f) => assert.ok(m.audible(f.real)));
});

test('real speed of sound: about 340 m/s, thunder 3 s away is about 1 km', () => {
  assert.equal(m.V_AIR, 340);
  assert.ok(Math.abs(m.airTime(1020) - 3) < 1e-9);
});

test('drawing stays physical: neighbours never overtake each other', () => {
  m.AMPS.forEach((a) => m.FREQS.forEach((f) => assert.ok(m.strain(a.px, m.V_DISP, f.disp) < 0.7, a.id + '/' + f.id)));
});
