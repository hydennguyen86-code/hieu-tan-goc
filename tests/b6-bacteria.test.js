'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-bacteria', () => {
  const { KL } = load({ lessons: ['b6-bacteria'] });
  const lesson = KL.lessons['b6-bacteria'];
  const M = KL.widgets['b6-bacteria/preserve-food'].model;

  it('model slowsGrowth distinguishes effective preservation from warm open storage', () => {
    assert.equal(M.slowsGrowth('fridge').slows, true);
    assert.equal(M.slowsGrowth('dry').slows, true);
    assert.equal(M.slowsGrowth('salt').slows, true);
    assert.equal(M.slowsGrowth('warmOpen').slows, false);
    assert.equal(M.slowsGrowth('unknown'), null);
  });

  it('has valid structure, safety callout, prerequisites link, and >= 9 non-open questions', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-classification'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('shapes diagram draws 3 shape cards (rod, sphere, spiral)', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg = chain.items[0].svg;
    const cards = svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
