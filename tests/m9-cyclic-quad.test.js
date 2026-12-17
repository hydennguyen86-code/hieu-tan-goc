'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('m9-cyclic-quad widget model & lesson', () => {
  const { KL } = load({ lessons: ['m9-cyclic-quad'] });
  const lesson = KL.lessons['m9-cyclic-quad'];
  const w = KL.widgets['m9-cyclic-quad/drag-d'];
  const m = w.model;

  it('identifies cyclic quadrilaterals from 4 angles', () => {
    assert.equal(m.isCyclic([90, 90, 90, 90]), true);
    assert.equal(m.isCyclic([70, 130, 110, 50]), true);
    assert.equal(m.isCyclic([85, 110, 95, 70]), true);
    assert.equal(m.isCyclic([68, 112, 112, 68]), true);
  });

  it('rejects non-cyclic quadrilaterals and invalid angle arrays', () => {
    assert.equal(m.isCyclic([60, 120, 60, 120]), false);
    assert.equal(m.isCyclic([80, 100, 80, 100]), false);
    assert.equal(m.isCyclic([90, 90, 90]), false);
    assert.equal(m.isCyclic([100, 100, 100, 100]), false);
  });

  it('computes B+D = 180 when D lies on circle, >180 inside, <180 outside', () => {
    const onC = m.computeQuad(1.0);
    assert.equal(onC.pos, 'on');
    assert.ok(Math.abs(onC.sumBD - 180) < 0.01);
    assert.equal(onC.cyclic, true);

    const inside = m.computeQuad(0.75);
    assert.equal(inside.pos, 'inside');
    assert.ok(inside.sumBD > 180);

    const outside = m.computeQuad(1.25);
    assert.equal(outside.pos, 'outside');
    assert.ok(outside.sumBD < 180);
  });

  it('keeps hook figure distinct from all why figures', () => {
    const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
    const hookSvg = lesson.steps.hook.figure.svg;
    for (const item of chain.items) {
      assert.notEqual(hookSvg, item.svg);
    }
  });
});
