'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('c6-mixtures', () => {
  const { KL } = load({ lessons: ['c6-mixtures'] });
  const lesson = KL.lessons['c6-mixtures'];
  const M = KL.widgets['c6-mixtures/mix-in-water'].model;

  it('model mixType classifies solution, suspension, and emulsion accurately', () => {
    assert.equal(M.mixType('salt').kind, 'solution');
    assert.equal(M.mixType('sugar').kind, 'solution');
    assert.equal(M.mixType('sand').kind, 'suspension');
    assert.equal(M.mixType('starch').kind, 'suspension');
    assert.equal(M.mixType('oil').kind, 'emulsion');
    assert.equal(M.mixType('x', 'soluble').kind, 'solution');
  });

  it('sugar solubility difference matches SGK numbers (487 - 204 = 283 g)', () => {
    const q2 = lesson.steps.practice.questions.find(q => q.id === 'c6mx-p2');
    const correctOpt = q2.options.find(o => o.correct);
    assert.equal(487 - 204, 283);
    assert.ok(correctOpt.text.vi.includes('283'));
  });

  it('has valid lesson structure, prerequisites link, and >= 9 non-open questions', () => {
    const whyChecks = lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'c6-states'));
    assert.ok(lesson.steps.review.cards.length >= 5);
  });
});
