/* [rewrite-r1] Models of lessons/p7-sound-reflection/widgets.js (echo lab and sonar) and key lesson numbers. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['p7-sound-reflection'] });
const m = KL.widgets['p7-sound-reflection/echo-lab'].model;
const sm = KL.widgets['p7-sound-reflection/sonar'].model;
const close = (a, b, eps) => assert.ok(Math.abs(a - b) < (eps || 1e-9), a + ' != ' + b);

test('the reflected path has two legs: t = 2d / v', () => {
  close(m.path(17), 34);
  close(m.delay(17), 0.1);
  close(m.delay(34), 0.2);          // c-delay
  close(m.delay(2), 4 / 340);       // hook bedroom: about 0.012 s
  close(m.distance(0.6), 102);      // p-well
});

test('delay grows in proportion to distance (twice as far, twice as late, not four times)', () => {
  [5, 10, 15, 20, 30].forEach((d) => close(m.delay(2 * d) / m.delay(d), 2, 1e-12));
});

test('surface changes strength only, never the delay', () => {
  [3, 12, 20, 40].forEach((d) => {
    const delays = m.SURFACES.map((s) => m.delay(d));
    delays.forEach((t) => close(t, delays[0]));
    assert.ok(m.strength(d, 'tile') > m.strength(d, 'curtain'));
    assert.ok(m.strength(d, 'curtain') > m.strength(d, 'foam'));
    assert.ok(m.SURFACES.every((s) => s.R > 0 && s.R < 1));
  });
});

test('a reflection weakens with distance (spreading)', () => {
  for (let d = 1; d < 60; d += 1) assert.ok(m.levelDb(d + 1, 'tile') < m.levelDb(d, 'tile'));
  assert.ok(m.faint(60, 'foam') && !m.faint(20, 'tile'));
});

test('echo bands: textbook mark 1/15 s near 11.3 m, 0.1 s at 17 m', () => {
  close(m.minDistance(1 / 15), 340 / 30);
  assert.equal(m.band(2), 'blend');
  assert.equal(m.band(11), 'blend');
  assert.equal(m.band(11.5), 'edge');
  assert.equal(m.band(16.5), 'edge');
  assert.equal(m.band(17), 'echo');
  assert.equal(m.band(30), 'echo');
  // the slider (1 to 60 m, step 0.5) passes through all three bands, so the threshold task is reachable
  const bands = new Set();
  for (let d = m.D_MIN; d <= m.D_MAX; d += 0.5) bands.add(m.band(d));
  assert.equal([...bands].sort().join(','), 'blend,echo,edge');
});

test('sonar: depth = 1500 x t / 2, with feedback for the classic slips', () => {
  close(sm.roundTrip(1500), 2);     // c-sonar
  close(sm.depth(0.8), 600);        // a-depth
  sm.DEPTHS.forEach((h) => close(sm.depth(sm.roundTrip(h)), h));
  assert.equal(sm.judge(600, 600), 'ok');
  assert.equal(sm.judge(1200, 600), 'double');
  assert.equal(sm.judge(136, 600), 'air');
  assert.equal(sm.judge(999, 600), 'off');
});

test('lesson keeps the semester-review questions as mcq and has the required parts', () => {
  const s = KL.lessons['p7-sound-reflection'].steps;
  const scored = [...s.practice.questions, ...s.apply.questions];
  ['p-close', 'p-surface'].forEach((id) => assert.equal(scored.find((q) => q.id === id).type, 'mcq'));
  assert.ok(s.why.blocks.filter((bk) => bk.type === 'callout' && bk.kind === 'myth').length >= 2);
  assert.ok(s.why.blocks.some((bk) => bk.type === 'callout' && bk.kind === 'model'));
  assert.equal(s.explore.tasks.map((t) => t.id).join(','), 'near,threshold,double,surface,listen');
  const nums = scored.filter((q) => q.type === 'numeric');
  assert.equal(nums.find((q) => q.id === 'p-well').answer, m.distance(0.6));
  assert.equal(nums.find((q) => q.id === 'a-depth').answer, sm.depth(0.8));
});
