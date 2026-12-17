'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-nonmetals';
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

test(ID + ': widget model distinguishes metals and non-metals', () => {
  const w = KL.widgets[ID + '/element-sorter'];
  assert.ok(w && w.model, 'widget and model exist');
  for (const m of ['Fe', 'Cu', 'Mg', 'Na']) assert.equal(w.model.isMetal(m), true, m + ' is metal');
  for (const nm of ['C', 'S', 'Cl', 'Br']) assert.equal(w.model.isMetal(nm), false, nm + ' is non-metal');
});

test(ID + ': figUses SVG draws 3 non-metal cards', () => {
  const lesson = KL.lessons[ID];
  const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
  const rects = chain.items[0].svg.match(/<rect\b/g) || [];
  assert.equal(rects.length, 4, 'expected 1 outer + 3 non-metal cards');
});
