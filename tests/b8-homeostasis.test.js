'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b8-homeostasis'] });
const m = KL.widgets['b8-homeostasis/lab-reader'].model;
const lesson = KL.lessons['b8-homeostasis'];

test('b8-homeostasis lab-reader model matches SGK Table 36.1 reference ranges', () => {
  assert.equal(m.RANGES.glucose.min, 3.9);
  assert.equal(m.RANGES.glucose.max, 6.4);
  assert.equal(m.RANGES.glucose.diabetesFast, 7.0);
  assert.equal(m.RANGES.uricAcid.male.min, 210);
  assert.equal(m.RANGES.uricAcid.male.max, 420);
  assert.equal(m.RANGES.uricAcid.female.min, 150);
  assert.equal(m.RANGES.uricAcid.female.max, 350);

  assert.equal(m.status('glucose', 3.5), 'low');
  assert.equal(m.status('glucose', 3.9), 'normal');
  assert.equal(m.status('glucose', 5.2), 'normal');
  assert.equal(m.status('glucose', 6.4), 'normal');
  assert.equal(m.status('glucose', 7.6), 'high');

  assert.equal(m.status('uricAcid', 390, 'male'), 'normal');
  assert.equal(m.status('uricAcid', 390, 'female'), 'high');
  assert.equal(m.status('uricAcid', 140, 'female'), 'low');
  assert.equal(m.status('uricAcid', 200, 'male'), 'low');
});

test('b8-homeostasis tasksDone and summary links are complete', () => {
  assert.deepEqual(Array.from(m.tasksDone({})), []);
  assert.deepEqual(
    Array.from(m.tasksDone({ sawNormalGlucose: true, sawHighGlucose: true, sawFemaleUric: false })),
    ['normal-glucose', 'high-glucose']
  );
  assert.deepEqual(
    Array.from(m.tasksDone({ sawNormalGlucose: true, sawHighGlucose: true, sawFemaleUric: true })),
    ['normal-glucose', 'high-glucose', 'female-uric']
  );

  const linked = new Set(lesson.steps.summary.links.map(l => l.lesson));
  assert.ok(linked.has('b8-excretion'));
  assert.ok(linked.has('b8-circulation'));
  assert.ok(linked.has('c8-acids-bases'));
});
