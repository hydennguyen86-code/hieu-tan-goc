'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('p6-energy-saving', () => {
  const { KL } = load({ lessons: ['p6-energy-saving'] });
  const lesson = KL.lessons['p6-energy-saving'];
  const M = KL.widgets['p6-energy-saving/energy-flow'].model;

  it('model flow(device) returns input, useful, and waste breakdown for all 4 devices', () => {
    const led = M.flow('ledLamp');
    const inc = M.flow('incandescent');
    const fan = M.flow('fan');
    const stove = M.flow('electricStove');
    assert.match(led.useful.vi, /80 J/);
    assert.match(led.waste.vi, /20 J/);
    assert.match(inc.useful.vi, /5 J/);
    assert.match(inc.waste.vi, /95 J/);
    assert.ok(fan && fan.useful && fan.waste);
    assert.ok(stove && stove.useful && stove.waste);
    assert.equal(M.flow('unknown'), null);
  });

  it('compute question ratio 80 : 5 = 16 matches SGK lamp figures', () => {
    const p4 = lesson.steps.practice.questions.find(q => q.id === 'p6es-p4');
    assert.equal(p4.options.find(o => o.correct).text.vi, (80 / 5) + ' lần');
  });

  it('has valid structure, safety warning callout, links, >= 9 non-open questions, and 3 lamp cards', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-energy-forms'));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-friction-drag'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const chain = blocks.find(b => b.type === 'chain');
    const cards = chain.items[1].svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
