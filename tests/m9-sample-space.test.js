'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('m9-sample-space widget model & lesson', () => {
  const { KL } = load({ lessons: ['m9-sample-space'] });
  const lesson = KL.lessons['m9-sample-space'];
  const w = KL.widgets['m9-sample-space/two-dice'];
  const m = w.model;

  it('computes exact simplified probabilities', () => {
    const p1 = m.prob(6, 36);
    assert.equal(p1.valid, true);
    assert.equal(p1.simNum, 1);
    assert.equal(p1.simDen, 6);
    assert.equal(m.prob(4, 16).simDen, 4);
    assert.equal(m.prob(4, 10).simNum, 2);
    assert.equal(m.prob(4, 10).simDen, 5);
  });

  it('rejects invalid probability inputs', () => {
    assert.equal(m.prob(-1, 6).valid, false);
    assert.equal(m.prob(7, 6).valid, false);
    assert.equal(m.prob(1, 0).valid, false);
  });

  it('evaluates two-dice events accurately on 36 cells', () => {
    assert.equal(m.evaluateTwoDice('sum7').favourable, 6);
    assert.equal(m.evaluateTwoDice('sum5').favourable, 4);
    assert.equal(m.evaluateTwoDice('sumGe10').favourable, 6);
    assert.equal(m.evaluateTwoDice('doubles').favourable, 6);
    assert.equal(m.evaluateTwoDice('bothEven').favourable, 9);
    assert.equal(m.evaluateTwoDice('prod6').favourable, 4);
  });

  it('keeps hook figure distinct from all why figures', () => {
    const chain = lesson.steps.why.blocks.find((b) => b.type === 'chain');
    const hookSvg = lesson.steps.hook.figure.svg;
    for (const item of chain.items) {
      assert.notEqual(hookSvg, item.svg);
    }
  });
});
