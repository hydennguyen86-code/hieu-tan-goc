'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('b6-plants', () => {
  const { KL } = load({ lessons: ['b6-plants'] });
  const lesson = KL.lessons['b6-plants'];
  const M = KL.widgets['b6-plants/dichotomous-key'].model;

  it('model groupOf(traits) maps all 4 plant groups accurately', () => {
    assert.equal(M.groupOf({ vascular: false, seeds: false, flowers: false }).id, 'moss');
    assert.equal(M.groupOf({ vascular: true, seeds: false, flowers: false }).id, 'fern');
    assert.equal(M.groupOf({ vascular: true, seeds: true, flowers: false }).id, 'gymnosperm');
    assert.equal(M.groupOf({ vascular: true, seeds: true, flowers: true }).id, 'angiosperm');
    assert.equal(M.groupOf(null), null);
  });

  it('compute runoff ratio matches 21 / 0.6 = 35 from SGK Fig 34.9', () => {
    const p5 = lesson.steps.practice.questions.find(q => q.id === 'b6pl-p5');
    assert.equal(p5.options.find(o => o.correct).text.vi, Math.round(21 / 0.6) + ' lần');
  });

  it('has valid structure, toxic-plant warning, links, >= 9 non-open questions, and 3 hook cards', () => {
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
    const hookCards = lesson.steps.hook.figure.svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(hookCards.length, 3);
  });
});
