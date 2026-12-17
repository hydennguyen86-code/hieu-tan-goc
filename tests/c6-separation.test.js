'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('c6-separation', () => {
  const { KL } = load({ lessons: ['c6-separation'] });
  const lesson = KL.lessons['c6-separation'];
  const M = KL.widgets['c6-separation/choose-method'].model;

  it('model method maps each mixture to filter, evaporate, or extract', () => {
    assert.equal(M.method('sand-water').method, 'filter');
    assert.equal(M.method('sulfur-water').method, 'filter');
    assert.equal(M.method('salt-water').method, 'evaporate');
    assert.equal(M.method('oil-water').method, 'extract');
    assert.equal(M.method('unknown'), null);
  });

  it('has valid lesson structure, safety callout, prerequisites link, and >= 9 non-open questions', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'c6-mixtures'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('filtration diagram contains 3 trapped solid particles on the filter paper', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg = chain.items[0].svg;
    const dots = svg.match(/<circle cx="(?:94|108|102)"/g) || [];
    assert.equal(dots.length, 3);
  });
});
