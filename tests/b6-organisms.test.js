'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-organisms', () => {
  const { KL } = load({ lessons: ['b6-organisms'] });
  const lesson = KL.lessons['b6-organisms'];
  const M = KL.widgets['b6-organisms/level-order'].model;

  it('model levelOrder returns the 5 levels from cell to organism and checkOrder validates sequences', () => {
    assert.deepEqual(Array.from(M.levelOrder()), ['cell', 'tissue', 'organ', 'system', 'organism']);
    assert.equal(M.checkOrder(['cell', 'tissue', 'organ', 'system', 'organism']), true);
    assert.equal(M.checkOrder(['tissue', 'cell', 'organ', 'system', 'organism']), false);
    assert.equal(M.checkOrder(['cell', 'tissue']), false);
  });

  it('has valid structure, prerequisites/related links, and >= 9 non-open questions', () => {
    const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-cells'));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-cell-division'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });

  it('5-levels diagram draws 5 level boxes', () => {
    const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
    const svg = chain.items[1].svg;
    const boxes = svg.match(/<rect x="(?:14|128|242|56|196)"/g) || [];
    assert.equal(boxes.length, 5);
  });
});
