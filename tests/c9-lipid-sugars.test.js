'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-lipid-sugars';

test('c9-lipid-sugars: widget model tests glucose vs saccharose accurately', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-lipid-sugars/sugar-test'];
  assert.ok(w && w.model && typeof w.model.test === 'function');

  assert.equal(w.model.test('glucose', 'agno3-nh3').reacts, true);
  assert.equal(w.model.test('saccharose', 'agno3-nh3').reacts, false);
  assert.equal(w.model.test('glucose', 'yeast').reacts, true);
  assert.equal(w.model.test('saccharose', 'acid-h2o').reacts, true);
  assert.equal(w.model.test('glucose', 'acid-h2o').reacts, false);
});

test('c9-lipid-sugars: stoichiometry compute question matches 1:2 Ag ratio', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const q = lesson.steps.practice.questions.find((x) => x.id === 'c9ls-p4');
  assert.ok(q);
  const ans = q.options.find((o) => o.correct);
  const expectedAg = 0.5 * 2;
  assert.ok(ans.text.en.includes(expectedAg.toFixed(1) + ' mol Ag'));
  assert.equal(lesson.steps.review.cards.length >= 5, true);
});
