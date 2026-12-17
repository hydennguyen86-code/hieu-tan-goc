'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('p6-sun-solar-system', () => {
  const { KL } = load({ lessons: ['p6-sun-solar-system'] });
  const lesson = KL.lessons['p6-sun-solar-system'];
  const M = KL.widgets['p6-sun-solar-system/planet-order'].model;

  it('model planetOrder() returns all 8 planets in exact SGK order from Mercury to Neptune', () => {
    const list = M.planetOrder();
    assert.equal(list.length, 8);
    assert.equal(list[0].id, 'mercury');
    assert.equal(list[2].id, 'earth');
    assert.equal(list[7].id, 'neptune');
    const exact = M.checkOrder(list.map(p => p.id));
    assert.equal(exact.exact, true);
    assert.equal(exact.correctCount, 8);
    const bad = M.checkOrder(['venus', 'mercury', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']);
    assert.equal(bad.exact, false);
    assert.equal(bad.correctCount, 6);
  });

  it('compute Jupiter distance 5.20 * 150 = 780 million km matches SGK AU table', () => {
    const p5 = lesson.steps.practice.questions.find(q => q.id === 'p6ss-p5');
    assert.equal(p5.options.find(o => o.correct).text.vi, Math.round(5.2 * 150) + ' triệu km');
  });

  it('has valid structure, eye-safety warning, link to p6-moon, >= 9 non-open questions, and 3 celestial-body cards', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-moon'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const chain = blocks.find(b => b.type === 'chain');
    const cards = chain.items[0].svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
