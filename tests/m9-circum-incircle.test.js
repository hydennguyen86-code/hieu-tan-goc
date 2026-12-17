'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('m9-circum-incircle widget model & lesson', () => {
  const { KL } = load({ lessons: ['m9-circum-incircle'] });
  const lesson = KL.lessons['m9-circum-incircle'];
  const w = KL.widgets['m9-circum-incircle/drag-vertex'];
  const m = w.model;

  it('computes exact circumR and inR for 6-8-10 right triangle', () => {
    assert.ok(Math.abs(m.circumR(6, 8, 10) - 5) < 1e-9);
    assert.ok(Math.abs(m.inR(6, 8, 10) - 2) < 1e-9);
    assert.equal(m.circumcenterPos(6, 8, 10), 'on');
  });

  it('computes exact circumR and inR for equilateral triangle side 6', () => {
    const R = m.circumR(6, 6, 6);
    const r = m.inR(6, 6, 6);
    assert.ok(Math.abs(R - 2 * Math.sqrt(3)) < 1e-9);
    assert.ok(Math.abs(r - Math.sqrt(3)) < 1e-9);
    assert.ok(Math.abs(R - 2 * r) < 1e-9);
    assert.equal(m.circumcenterPos(6, 6, 6), 'inside');
  });

  it('classifies obtuse triangle circumcenter as outside and rejects invalid sides', () => {
    assert.equal(m.circumcenterPos(5, 6, 9), 'outside');
    assert.ok(Number.isNaN(m.circumR(1, 2, 5)));
    assert.ok(Number.isNaN(m.inR(0, 3, 4)));
  });

  it('keeps hook figure distinct from all why figures', () => {
    const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
    const hookSvg = lesson.steps.hook.figure.svg;
    for (const item of chain.items) {
      assert.notEqual(hookSvg, item.svg);
    }
  });
});
