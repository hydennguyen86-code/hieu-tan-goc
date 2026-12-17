'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-acetic-acid';

test('c9-acetic-acid: widget model react() covers all 5 textbook reagents', () => {
  const { KL } = load({ lessons: [ID, 'c9-ethanol'] });
  const w = KL.widgets['c9-acetic-acid/vinegar-lab'];
  assert.ok(w && w.model && typeof w.model.react === 'function');
  assert.equal(w.model.react('litmus').id, 'litmus');
  assert.ok(w.model.react('mg').eq.includes('H₂'));
  assert.ok(w.model.react('cuo').eq.includes('Cu'));
  assert.ok(w.model.react('naoh').eq.includes('CH₃COONa'));
  assert.ok(w.model.react('caco3').eq.includes('CO₂'));
});

test('c9-acetic-acid: numeric answer matches CaCO3 stoichiometry', () => {
  const { KL } = load({ lessons: [ID, 'c9-ethanol'] });
  const lesson = KL.lessons[ID];
  const p5 = lesson.steps.practice.questions.find((q) => q.id === 'c9aa-p5');
  assert.equal(p5.answer, 3 * 2);
});

test('c9-acetic-acid: non-open question count, SVG distinction, and review cards', () => {
  const { KL } = load({ lessons: [ID, 'c9-ethanol'] });
  const lesson = KL.lessons[ID];
  const errs = Array.from(KL.validate.lesson(lesson));
  assert.deepEqual(errs, [], 'validate errors: ' + errs.join('; '));
  assert.notEqual(lesson.steps.hook.figure.svg, lesson.steps.why.blocks[0].items[0].svg);
  const nonOpen = 1 + lesson.steps.practice.questions.length +
    lesson.steps.apply.questions.filter((q) => q.type !== 'open').length;
  assert.ok(nonOpen >= 9);
  assert.ok(lesson.steps.review.cards.length >= 5);
});
