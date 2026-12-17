'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-viruses', () => {
  const { KL } = load({ lessons: ['b6-viruses'] });
  const lesson = KL.lessons['b6-viruses'];
  const M = KL.widgets['b6-viruses/compare-bv'].model;

  it('model traitOf compares virus and bacteria accurately', () => {
    const v = M.traitOf('virus');
    const b = M.traitOf('bacteria');
    assert.equal(v.hasCell, false);
    assert.equal(v.antibioticWorks, false);
    assert.equal(b.hasCell, true);
    assert.equal(b.antibioticWorks, true);
    assert.equal(M.traitOf('unknown'), null);
  });

  it('has valid structure, antibiotic warning callout, prerequisites link, and >= 9 non-open questions', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-bacteria'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('shapes diagram draws 3 viral shape cards', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg = chain.items[0].svg;
    const cards = svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
