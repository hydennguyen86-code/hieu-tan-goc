'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-biodiversity', () => {
  const { KL } = load({ lessons: ['b6-biodiversity'] });
  const lesson = KL.lessons['b6-biodiversity'];
  const M = KL.widgets['b6-biodiversity/compare-habitats'].model;

  it('model habitat(name) returns qualitative comparison for desert vs rainforest', () => {
    const d = M.habitat('desert');
    const r = M.habitat('rainforest');
    assert.equal(d.level, 'low');
    assert.equal(r.level, 'high');
    assert.ok(d.climate.vi && r.climate.vi);
    assert.equal(M.habitat('unknown'), null);
  });

  it('has valid structure, myth callout, links to plants & animals, >= 9 non-open questions, and 3 protection cards', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'myth'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-plants'));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-animals'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const chain = blocks.find(b => b.type === 'chain');
    const cards = chain.items[2].svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
