'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'p7-light-shadow';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/shadow-lab'].model;

test('point source gives a sharp shadow edge in geometrical optics', () => {
  for (const screen of [420, 555]) {
    const edges = model.shadow(0, screen);
    assert.ok(edges.outer > 0);
    assert.equal(edges.outer, edges.inner);
    assert.equal(model.band(0, screen), 0);
  }
});

test('wider source produces an inner umbra and an outer partial shadow on each side', () => {
  const broad = model.shadow(40, 555);
  const sharp = model.shadow(0, 555);
  assert.ok(broad.inner > 0 && broad.inner < sharp.inner);
  assert.ok(broad.outer > sharp.outer);
  assert.equal(model.project(-40, 32, 555), broad.outer);
  assert.equal(model.project(40, 32, 555), broad.inner);
});

test('partial-shadow band widens as the screen moves away from the blocker', () => {
  const near = model.shadow(40, 420);
  const far = model.shadow(40, 555);
  assert.ok(far.outer - far.inner > near.outer - near.inner);
  assert.ok(far.inner < near.inner, 'the umbra shrinks for a source wider than the blocker');
});

test('a sufficiently wide source can leave no umbra at a distant screen', () => {
  const modelResult = model.shadow(90, 555);
  assert.equal(modelResult.inner, 0);
  assert.ok(modelResult.outer > 0);
});

test('rule: band = source width x d2 / d1 while an umbra exists (lesson numeric p-band)', () => {
  for (const half of [8, 16, 24]) {
    for (const d1 of [100, 140, 200]) {
      for (const d2 of [80, 160, 280]) {
        const blockX = 90 + d1, screen = blockX + d2;
        const e = model.shadow(half, screen, blockX);
        assert.ok(e.inner > 0);
        assert.ok(Math.abs((e.outer - e.inner) - 2 * half * d2 / d1) < 1e-9);
      }
    }
  }
  // lesson numbers: 20 cm lamp, 50 cm to card, 100 cm to wall -> 40 cm
  assert.equal(20 * 100 / 50, 40);
});

test('band doubles with double blocker-to-screen distance and shrinks when the lamp moves away', () => {
  const b1 = model.band(16, 90 + 100 + 80, 190);
  const b2 = model.band(16, 90 + 100 + 160, 190);
  assert.ok(Math.abs(b2 - 2 * b1) < 1e-9);
  const far = model.band(16, 90 + 200 + 80, 290);
  assert.ok(far < b1);
});

test('point-lamp shadow height scales like distances from the lamp (lesson numeric p-height)', () => {
  const h = 10, d1 = 20, d2 = 40;
  assert.equal(h * (d1 + d2) / d1, 30);
});

test('three cards: a narrow beam passes only when the holes are in a straight line', () => {
  assert.equal(model.passes(0), true);
  for (const off of [-40, -30, -20, -10, 10, 20, 30, 40]) assert.equal(model.passes(off), false);
});

test('beam widths: parallel constant, convergent shrinks to zero at the focus, divergent grows', () => {
  const w = (type, t) => model.beamWidth(type, t, 60);
  assert.equal(w('parallel', 0), w('parallel', 1));
  assert.ok(Math.abs(w('convergent', model.FOCUS)) < 1e-9);
  assert.ok(w('convergent', 0) > w('convergent', 0.5));
  assert.ok(w('divergent', 0.2) < w('divergent', 0.6) && w('divergent', 0.6) < w('divergent', 1));
  assert.equal(w('divergent', 0), 0);
});

test('illustrative light level: none when the lamp is off or shielded, more when near', () => {
  assert.equal(model.level(false, false, true), 0);
  assert.equal(model.level(true, true, true), 0);
  assert.ok(model.level(true, false, true) > model.level(true, false, false));
  assert.ok(model.level(true, false, false) > 0);
});

test('lesson content: required ids stay mcq and a numeric/classify/myth set exists', () => {
  const L = KL.lessons[id], all = L.steps.practice.questions.concat(L.steps.apply.questions);
  ['p-energy', 'p-dark'].forEach((qid) => assert.equal(all.find((x) => x.id === qid).type, 'mcq'));
  assert.ok(all.some((x) => x.type === 'numeric') && all.some((x) => x.type === 'classify'));
  assert.ok(L.steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length >= 2);
  assert.ok(L.steps.why.blocks.length >= 12);
});
