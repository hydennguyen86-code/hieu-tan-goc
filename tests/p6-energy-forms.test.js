'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

describe('p6-energy-forms', () => {
  const { KL } = load({ lessons: ['p6-energy-forms'] });
  const lesson = KL.lessons['p6-energy-forms'];
  const M = KL.widgets['p6-energy-forms/identify-form'].model;

  it('model formOf maps everyday cases to their canonical energy form', () => {
    assert.equal(M.formOf('windFan').form, 'kinetic');
    assert.equal(M.formOf('damWater').form, 'potential');
    assert.equal(M.formOf('foodFuel').form, 'chemical');
    assert.equal(M.formOf('battery').form, 'electrical');
    assert.equal(M.formOf('sunLamp').form, 'light');
    assert.equal(M.formOf('stove').form, 'thermal');
    assert.equal(M.formOf('speaker').form, 'sound');
    assert.equal(M.formOf('unknown'), null);
  });

  it('compute question converts 3.5 kJ to 3 500 J accurately', () => {
    const p5 = lesson.steps.practice.questions.find(q => q.id === 'p6ef-p5');
    assert.equal(p5.options.find(o => o.correct).text.vi, '3 500 J');
  });

  it('has valid structure, safety warning callout, related link, and >= 9 non-open questions', () => {
    const blocks = lesson.steps.why.blocks;
    assert.ok(blocks.some(b => b.type === 'callout' && b.kind === 'warning'));
    const whyChecks = blocks.filter(b => b.type === 'check').map(b => b.question);
    const practice = lesson.steps.practice.questions;
    const apply = lesson.steps.apply.questions;
    const nonOpen = [...whyChecks, ...practice, ...apply].filter(q => q.type !== 'open');
    assert.ok(nonOpen.length >= 9);
    assert.ok(practice.some(q => q.kind === 'find-error'));
    assert.ok(practice.some(q => q.kind === 'connect' && q.figure && q.figure.svg));
    assert.ok(lesson.steps.summary.links.some(l => l.lesson === 'p6-spring'));
    assert.ok(lesson.steps.review.cards.length >= 5);
    const chain = blocks.find(b => b.type === 'chain');
    const cards = chain.items[0].svg.match(/<rect x="(?:14|128|242)"/g) || [];
    assert.equal(cards.length, 3);
  });
});
