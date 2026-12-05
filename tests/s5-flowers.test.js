'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['s5-flowers'] });
const lesson = KL.lessons['s5-flowers'];
const steps = lesson.steps;
const model = KL.widgets['s5-flowers/pollen-lab'].model;
const matches = (svg, part) => [...svg.matchAll(new RegExp('data-part="' + part + '"', 'g'))].length;

test('pollen journey needs the correct flower parts and keeps pollination before fertilisation', () => {
  assert.equal(model.advance('flower', 'petal'), 'flower');
  assert.equal(model.advance('flower', 'fertilise'), 'flower');
  let stage = model.advance('flower', 'stamen');
  assert.equal(stage, 'bee');
  assert.equal(model.advance(stage, 'petal'), stage);
  stage = model.advance(stage, 'stigma');
  assert.equal(stage, 'stigma');
  assert.equal(model.advance(stage, 'grow'), stage);
  stage = model.advance(stage, 'fertilise');
  assert.equal(stage, 'fertilised');
  stage = model.advance(stage, 'grow');
  assert.equal(stage, 'fruit');
  assert.equal(model.advance(stage, 'grow'), stage);
});

test('male, female, and bisexual models show the corresponding flower structures', () => {
  const flower = model.draw.flower(0, 0, 1);
  const male = model.draw.flower(0, 0, 1, { kind: 'male' });
  const female = model.draw.flower(0, 0, 1, { kind: 'female' });
  for (const [svg, anthers, stigmas, ovules] of [[flower, 2, 1, 3], [male, 2, 0, 0], [female, 0, 1, 3]]) {
    assert.equal(matches(svg, 'anther'), anthers);
    assert.equal(matches(svg, 'stigma'), stigmas);
    assert.equal(matches(svg, 'ovule'), ovules);
  }
});

test('bee carries pollen, pollen tube grows from the stigma, and sample fruit contains three seeds', () => {
  assert.equal(matches(model.draw.bee(0, 0, 1, false), 'pollen'), 0);
  assert.equal(matches(model.draw.bee(0, 0, 1, true), 'pollen'), 1);
  const pollinated = model.draw.flower(0, 0, 1, { stage: 'stigma' });
  assert.equal(matches(pollinated, 'pollen'), 1);
  assert.equal(matches(pollinated, 'tube'), 0);
  const fertilised = model.draw.flower(0, 0, 1, { stage: 'fertilised' });
  assert.match(fertilised, /data-part="tube" d="M-3 -34.+T0 26"/);
  const fruit = model.draw.fruit(0, 0, 1);
  assert.equal(matches(fruit, 'fruit'), 1);
  assert.equal(matches(fruit, 'seed'), 3);
});

test('flower lesson is bilingual and every answer matches the reproductive stage or structure', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(steps.hook.options[steps.hook.answer].text.vi, 'Hạt phấn');
  const answers = {
    'c-pollen': 'Bao phấn',
    'p-stage': 'Đó là thụ phấn',
    'p-petal': 'Đầu nhụy',
    'p-seed': 'Hạt',
    'p-both': 'Hoa lưỡng tính',
    'a-pumpkin': 'Hạt phấn',
    'a-fruit': 'Bầu nhụy'
  };
  const questions = [...steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question),
    ...steps.practice.questions, ...steps.apply.questions];
  assert.equal(questions.length, Object.keys(answers).length);
  for (const question of questions) {
    const correct = question.options.filter((option) => option.correct);
    assert.equal(correct.length, 1, question.id);
    assert.equal(correct[0].text.vi, answers[question.id], question.id);
  }
});
