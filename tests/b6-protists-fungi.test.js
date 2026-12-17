'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-protists-fungi', () => {
  const { KL } = load({ lessons: ['b6-protists-fungi'] });
  const lesson = KL.lessons['b6-protists-fungi'];
  const M = KL.widgets['b6-protists-fungi/group-sample'].model;

  it('model groupOf classifies protists and fungi accurately', () => {
    assert.equal(M.groupOf('euglena').group, 'protist');
    assert.equal(M.groupOf('paramecium').group, 'protist');
    assert.equal(M.groupOf('amoeba').group, 'protist');
    assert.equal(M.groupOf('greenAlga').group, 'protist');
    assert.equal(M.groupOf('yeast').group, 'fungus');
    assert.equal(M.groupOf('shiitake').group, 'fungus');
    assert.equal(M.groupOf('breadMold').group, 'fungus');
    assert.equal(M.groupOf('unknown'), null);
  });

  it('has valid structure, wild-mushroom warning callout, links, and >= 9 non-open questions', () => {
    const blocks = lesson.steps.why.blocks;
    const warn = blocks.find(b => b.type === 'callout' && b.kind === 'warning');
    assert.ok(warn);
    assert.match(warn.text.vi, /nấm lạ/i);
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-classification'));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-bacteria'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('protists diagram draws 3 representative specimen cards', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg = chain.items[0].svg;
    const cards = svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
