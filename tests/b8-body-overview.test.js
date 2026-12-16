'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-body-overview'] });
const m = KL.widgets['b8-body-overview/organ-match'].model;
const lesson = KL.lessons['b8-body-overview'];

test('b8-body-overview widget model maps 8 organ systems and cavities accurately', () => {
  assert.equal(m.SYSTEMS.length, 8);
  assert.equal(m.ORGANS.length, 8);

  assert.equal(m.systemOf('heart'), 'circulation');
  assert.equal(m.systemOf('lungs'), 'respiration');
  assert.equal(m.systemOf('stomach'), 'digestion');
  assert.equal(m.systemOf('kidneys'), 'excretion');
  assert.equal(m.systemOf('brain'), 'nervous');
  assert.equal(m.systemOf('pancreas'), 'endocrine');
  assert.equal(m.systemOf('femur'), 'movement');
  assert.equal(m.systemOf('gonads'), 'reproductive');
  assert.equal(m.systemOf('unknown'), null);

  assert.equal(m.cavityOf('heart'), 'thoracic');
  assert.equal(m.cavityOf('lungs'), 'thoracic');
  assert.equal(m.cavityOf('stomach'), 'abdominal');
  assert.equal(m.cavityOf('kidneys'), 'abdominal');
  assert.equal(m.cavityOf('brain'), 'head');
  assert.deepEqual({ ...m.diaphragmSeparates() }, { above: 'thoracic', below: 'abdominal' });
});

test('b8-body-overview widget tasksDone and summary links are complete', () => {
  assert.deepEqual(Array.from(m.tasksDone({ matched: {} })), []);
  assert.deepEqual(Array.from(m.tasksDone({ matched: { heart: 'circulation' } })), ['thoracic']);
  assert.deepEqual(Array.from(m.tasksDone({ matched: { heart: 'circulation', stomach: 'digestion' } })), ['thoracic', 'abdominal']);
  assert.deepEqual(
    Array.from(m.tasksDone({ matched: { heart: 'circulation', stomach: 'digestion', lungs: 'respiration', brain: 'nervous' } })),
    ['thoracic', 'abdominal', 'four']
  );

  const linked = new Set(lesson.steps.summary.links.map(l => l.lesson));
  assert.ok(linked.has('b8-movement'));
  assert.ok(linked.has('b8-digestion'));
});
