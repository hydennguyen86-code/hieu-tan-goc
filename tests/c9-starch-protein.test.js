'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-starch-protein';

test('c9-starch-protein: widget iodineBlue distinguishes starch from cellulose and protein', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-starch-protein/iodine-test'];
  assert.ok(w && w.model && typeof w.model.iodineBlue === 'function');

  assert.equal(w.model.iodineBlue('rice'), true);
  assert.equal(w.model.iodineBlue('potato'), true);
  assert.equal(w.model.iodineBlue('bread'), true);
  assert.equal(w.model.iodineBlue('cotton'), false);
  assert.equal(w.model.iodineBlue('egg-white'), false);
  assert.equal(w.model.iodineBlue('sugar-water'), false);
});

test('c9-starch-protein: starch hydrolysis compute question matches 1:1 ratio for n=1000', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const q = lesson.steps.practice.questions.find((x) => x.id === 'c9sp-p6');
  assert.ok(q);
  const ans = q.options.find((o) => o.correct);
  const n = 1000;
  assert.ok(ans.text.en.includes('1 000 H₂O') && ans.text.en.includes('1 000 glucose'));
  assert.equal(n, 1000);
  assert.equal(lesson.steps.review.cards.length >= 5, true);
});
