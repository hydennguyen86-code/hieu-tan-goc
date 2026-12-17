'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-animals', () => {
  const { KL } = load({ lessons: ['b6-animals'] });
  const lesson = KL.lessons['b6-animals'];
  const M = KL.widgets['b6-animals/sort-animal'].model;

  it('model groupOf(animal) classifies invertebrates and tricky mammals (whale, bat)', () => {
    assert.equal(M.groupOf('jellyfish').vertebrate, false);
    assert.equal(M.groupOf('earthworm').vertebrate, false);
    assert.equal(M.groupOf('octopus').vertebrate, false);
    assert.equal(M.groupOf('shrimp').vertebrate, false);
    assert.equal(M.groupOf('frog').vertebrate, true);
    assert.equal(M.groupOf('whale').vertebrate, true);
    assert.match(M.groupOf('whale').group.vi, /Thú/);
    assert.equal(M.groupOf('bat').vertebrate, true);
    assert.match(M.groupOf('bat').group.vi, /Thú/);
    assert.equal(M.groupOf('unknown'), null);
  });

  it('has valid structure, parasite warning, links, >= 9 non-open questions, and 4 food-chain boxes', () => {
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
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'b6-organisms'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const p4 = practice.find(q => q.id === 'b6an-p4');
    const chainBoxes = p4.figure.svg.match(/<rect x="(?:10|98|186|274)"/g) || [];
    assert.equal(chainBoxes.length, 4);
  });
});
