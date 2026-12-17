'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'p9-energy-sources';
const { KL } = load({ lessons: [ID] });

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

test(ID + ': widget model suggests valid renewable per terrain', () => {
  const w = KL.widgets[ID + '/village-power'];
  assert.ok(w && w.model, 'widget and model exist');
  assert.equal(w.model.suggest('sunny').id, 'solar');
  assert.equal(w.model.suggest('windy').id, 'wind');
  assert.equal(w.model.suggest('river').id, 'hydro');
  assert.equal(w.model.suggest('wave').id, 'wave');
  for (const s of ['sunny', 'windy', 'river', 'wave']) {
    const r = w.model.suggest(s);
    assert.ok(r.pro.vi && r.con.vi && r.pro.en && r.con.en, 'bilingual pro/con for ' + s);
  }
});

test(ID + ': figRenewable SVG contains 4 renewable source cards', () => {
  const lesson = KL.lessons[ID];
  const chain = lesson.steps.why.blocks.find(b => b.type === 'chain');
  const renSvg = chain.items[2].svg;
  const rects = renSvg.match(/<rect\b/g) || [];
  // 1 outer container + 4 inner renewable cards = 5 rects
  assert.equal(rects.length, 5, 'expected 1 outer + 4 renewable cards');
});
