'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-extraction-alloys';
const { KL } = load({ lessons: [ID, 'c9-metals'] });

test(ID + ': schema valid and has >= 9 non-open questions', () => {
  const lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson registered');
  const errs = Array.from(KL.validate.lesson(lesson));
  assert.deepEqual(errs, [], 'validate errors: ' + errs.join('; '));
  const nonOpen = [
    ...lesson.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question),
    ...lesson.steps.practice.questions,
    ...lesson.steps.apply.questions
  ].filter(q => q.type !== 'open');
  assert.ok(nonOpen.length >= 9, 'expected >= 9 non-open questions, got ' + nonOpen.length);
});

test(ID + ': widget model classifies extraction methods correctly', () => {
  const w = KL.widgets[ID + '/metal-extractor'];
  assert.ok(w && w.model, 'widget and model exist');
  assert.equal(w.model.method('Al').methodId, 'electrolysis');
  assert.equal(w.model.method('Na').methodId, 'electrolysis');
  assert.equal(w.model.method('Fe').methodId, 'pyrometallurgy');
  assert.equal(w.model.method('Zn').methodId, 'pyrometallurgy');
  assert.equal(w.model.method('Ag').methodId, 'hydrometallurgy');
});

test(ID + ': numeric question c9ea-p6 matches stoichiometry 3CO : 2Fe', () => {
  const lesson = KL.lessons[ID];
  const q6 = lesson.steps.practice.questions.find(q => q.id === 'c9ea-p6');
  assert.ok(q6, 'c9ea-p6 exists');
  const molFe = 6;
  const expectedCO = (molFe * 3) / 2;
  assert.equal(q6.answer, expectedCO);
});

test(ID + ': figMethods has 3 method boxes and figAlloys has 4 alloy boxes', () => {
  const lesson = KL.lessons[ID];
  const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
  assert.equal((chain.items[0].svg.match(/<rect\b/g) || []).length, 4, '1 outer + 3 methods');
  assert.equal((chain.items[1].svg.match(/<rect\b/g) || []).length, 5, '1 outer + 4 alloys');
});
