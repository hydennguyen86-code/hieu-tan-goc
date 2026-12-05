'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m5-speed'] });
const model = KL.widgets['m5-speed/travel-lab'].model;
const lesson = KL.lessons['m5-speed'];

test('the gap shrinks by the sum or difference of the speeds', () => {
  for (let hours = 0; hours <= 2; hours++) {
    assert.equal(model.state(hours, false).gap, 66 - 30 * hours);
    assert.equal(model.state(hours, true).gap, 66 - 6 * hours);
  }
  assert.equal(model.metresPerMinute(12), 12000 / 60);
  assert.equal(model.metresPerMinute(3), 3000 / 60);
});

test('answers match the units and motion and the first diagram counts both tracks', () => {
  const steps = lesson.steps;
  const all = [...steps.practice.questions, ...steps.apply.questions];
  const answers = { double: 'Twice the distance', units: 'Convert both kilometres and hours',
    time: '3 hours', hours: 'Hours', meet: '30 km', catch: '6 km' };
  for (const q of all) {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, answers[q.id], q.id);
  }
  const svg = steps.hook.figure.svg;
  assert.equal((svg.match(/<circle[^>]+cy="89"/g) || []).length, 6);
  assert.equal((svg.match(/<circle[^>]+cy="139"/g) || []).length, 4);
});
