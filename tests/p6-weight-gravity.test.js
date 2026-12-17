'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('p6-weight-gravity', () => {
  const { KL } = load({ lessons: ['p6-weight-gravity'] });
  const lesson = KL.lessons['p6-weight-gravity'];
  const M = KL.widgets['p6-weight-gravity/spring-scale'].model;

  it('model weight(massKg) computes P ≈ 10 m and validates input', () => {
    assert.equal(M.weight(0.2), 2);
    assert.equal(M.weight(0.5), 5);
    assert.equal(M.weight(1.5), 15);
    assert.equal(M.weight(0.3), 3);
    assert.equal(M.weight(-1), null);
    assert.equal(M.weight('abc'), null);
  });

  it('compute questions match model weight(massKg)', () => {
    const p2 = lesson.steps.practice.questions.find(q => q.id === 'p6wg-p2');
    const p4 = lesson.steps.practice.questions.find(q => q.id === 'p6wg-p4');
    assert.equal(p2.options.find(o => o.correct).text.vi, M.weight(1.5) + ' N');
    assert.equal(p4.options.find(o => o.correct).text.vi, M.weight(0.3) + ' N');
  });

  it('has valid structure, links, >= 9 non-open questions, and 3 planet cards', () => {
    const blocks = lesson.steps.why.blocks;
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-spring'));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-measuring'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const chain = blocks.find(b => b.type === 'chain');
    const cards = chain.items[2].svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
