'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('m9-regular-polygons widget model & lesson', () => {
  const { KL } = load({ lessons: ['m9-regular-polygons'] });
  const lesson = KL.lessons['m9-regular-polygons'];
  const w = KL.widgets['m9-regular-polygons/rotate-pentagon'];
  const m = w.model;

  it('checks keepsShape for regular pentagon (n=5)', () => {
    for (const a of [0, 72, 144, 216, 288, 360, -72]) {
      assert.equal(m.keepsShape(5, a), true, `Expected ${a}° to keep pentagon`);
    }
    for (const a of [30, 60, 90, 120, 180]) {
      assert.equal(m.keepsShape(5, a), false, `Expected ${a}° not to keep pentagon`);
    }
  });

  it('checks keepsShape for hexagon (n=6) and octagon (n=8)', () => {
    assert.equal(m.keepsShape(6, 60), true);
    assert.equal(m.keepsShape(6, 120), true);
    assert.equal(m.keepsShape(6, 90), false);
    assert.equal(m.keepsShape(8, 45), true);
    assert.equal(m.keepsShape(8, 135), true);
    assert.equal(m.keepsShape(8, 60), false);
  });

  it('computes interiorAngle and stepAngle accurately', () => {
    assert.equal(m.interiorAngle(3), 60);
    assert.equal(m.interiorAngle(4), 90);
    assert.equal(m.interiorAngle(5), 108);
    assert.equal(m.interiorAngle(6), 120);
    assert.equal(m.interiorAngle(8), 135);
    assert.equal(m.stepAngle(9), 40);
  });

  it('keeps hook figure distinct from all why figures', () => {
    const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
    const hookSvg = lesson.steps.hook.figure.svg;
    for (const item of chain.items) {
      assert.notEqual(hookSvg, item.svg);
    }
  });
});
