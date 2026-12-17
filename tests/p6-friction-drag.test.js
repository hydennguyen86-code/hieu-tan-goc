'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('p6-friction-drag', () => {
  const { KL } = load({ lessons: ['p6-friction-drag'] });
  const lesson = KL.lessons['p6-friction-drag'];
  const M = KL.widgets['p6-friction-drag/push-box'].model;

  it('model roughness(surface) ranks ice < wood < carpet qualitatively', () => {
    const ice = M.roughness('ice');
    const wood = M.roughness('wood');
    const carpet = M.roughness('carpet');
    assert.equal(ice.level, 'low');
    assert.equal(wood.level, 'medium');
    assert.equal(carpet.level, 'high');
    assert.ok(ice.rank < wood.rank && wood.rank < carpet.rank);
    assert.equal(M.roughness('unknown'), null);
  });

  it('has valid structure, prerequisites link, >= 9 non-open questions, and 3 road-safety cards', () => {
    const blocks = lesson.steps.why.blocks;
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-spring'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const cards = lesson.steps.apply.figure.svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
