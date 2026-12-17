'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('c6-fuels-food', () => {
  const { KL } = load({ lessons: ['c6-fuels-food'] });
  const lesson = KL.lessons['c6-fuels-food'];
  const M = KL.widgets['c6-fuels-food/coal-stove'].model;

  it('model burnState classifies low, good, and excess airflow qualitatively', () => {
    assert.equal(M.burnState('low').level, 'low');
    assert.equal(M.burnState('low').complete, false);
    assert.equal(M.burnState('good').level, 'good');
    assert.equal(M.burnState('good').complete, true);
    assert.equal(M.burnState('excess').level, 'excess');
  });

  it('has valid structure, safety callout, prerequisites links, and >= 9 non-open questions', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'c6-oxygen-air'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('fuel states diagram draws 3 state boxes (solid, liquid, gas)', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg = chain.items[0].svg;
    const boxes = svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(boxes.length, 3);
  });
});
