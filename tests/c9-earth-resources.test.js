'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-earth-resources';

test('c9-earth-resources: widget model.co2Change classifies carbon cycle processes', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-earth-resources/carbon-cycle'];
  assert.ok(w && w.model && typeof w.model.co2Change === 'function');

  assert.equal(w.model.co2Change('photosynthesis'), 'out');
  assert.equal(w.model.co2Change('ocean-dissolve'), 'out');
  assert.equal(w.model.co2Change('respiration'), 'in');
  assert.equal(w.model.co2Change('fossil-burning'), 'in');
  assert.equal(w.model.co2Change('limestone-kiln'), 'in');
  assert.equal(w.model.co2Change('wildfire'), 'in');
});

test('c9-earth-resources: crust O+Si sum matches Table 33.1 (46.10 + 28.20 = 74.30)', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const q = lesson.steps.practice.questions.find((x) => x.id === 'c9er-p4');
  assert.ok(q);
  const ans = q.options.find((o) => o.correct);
  const sum = (46.10 + 28.20).toFixed(2);
  assert.ok(ans.text.en.includes(sum + '%'));
  assert.equal(lesson.steps.review.cards.length >= 5, true);
});
