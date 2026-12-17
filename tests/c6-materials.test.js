'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('c6-materials', () => {
  const { KL } = load({ lessons: ['c6-materials'] });
  const lesson = KL.lessons['c6-materials'];
  const M = KL.widgets['c6-materials/pick-material'].model;

  it('model materialOf maps every everyday object to its expected material', () => {
    assert.equal(M.materialOf('pot-body').material, 'metal');
    assert.equal(M.materialOf('wire-coat').material, 'plastic');
    assert.equal(M.materialOf('window').material, 'glass');
    assert.equal(M.materialOf('tire').material, 'rubber');
    assert.equal(M.materialOf('pot-handle').material, 'wood');
    assert.equal(M.materialOf('tea-cup').material, 'ceramic');
    assert.equal(M.materialOf('unknown-item'), null);
  });

  it('has valid lesson structure, prerequisites link, and >= 9 non-open questions', () => {
    const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9, 'expected >= 9 non-open questions');
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'c6-states'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('3R diagram contains exactly 3 cards (Reduce, Reuse, Recycle)', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg3r = chain.items[2].svg;
    const cardRects = svg3r.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cardRects.length, 3);
  });
});
