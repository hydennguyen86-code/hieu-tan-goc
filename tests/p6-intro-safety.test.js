'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p6-intro-safety';
const WIDGET = ID + '/safety-signs';

test(ID + ': schema valid and has >= 9 non-open questions', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  assert.ok(lesson, 'lesson registered');

  const errs = KL.validate.lesson(lesson);
  assert.deepEqual(Array.from(errs), [], 'validate errors: ' + errs.join('; '));

  const qs = [
    ...lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...lesson.steps.practice.questions,
    ...lesson.steps.apply.questions
  ];
  const nonOpen = qs.filter((q) => q.type !== 'open');
  assert.ok(nonOpen.length >= 9, 'expected >= 9 non-open questions, got ' + nonOpen.length);
  assert.ok(lesson.steps.review.cards.length >= 5, 'expected >= 5 review cards');
});

test(ID + ': safety-signs widget model returns exact meanings for all 6 signs', () => {
  const { KL } = load({ lessons: [ID] });
  const m = KL.widgets[WIDGET].model;
  assert.ok(m, 'widget model registered');

  const ids = m.signIds();
  assert.equal(ids.length, 6);
  for (const id of ids) {
    const info = m.meaning(id);
    assert.ok(info, 'meaning exists for ' + id);
    assert.ok(info.title.vi && info.title.en);
    assert.ok(info.hazard.vi && info.hazard.en);
    assert.ok(info.action.vi && info.action.en);
  }
  assert.equal(m.meaning('unknown-sign'), null);
});

test(ID + ': branches figure shows all 5 branches of natural science', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const chainBlock = lesson.steps.why.blocks.find((b) => b.type === 'chain');
  const branchesSvg = chainBlock.items[1].svg;
  const rects = (branchesSvg.match(/<rect\b/g) || []).length;
  assert.equal(rects, 5, 'expected 5 branch boxes in SVG');
});
