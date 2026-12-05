'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c9-metals'] });
const lesson = KL.lessons['c9-metals'];
const model = KL.widgets['c9-metals/metal-lab'].model;
const series = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];

test('series displays the textbook order with H as a reference point', () => {
  series.forEach((symbol, i) => assert.equal(model.rank(symbol), i));
  assert.equal(model.rank('Cl'), -1);
  assert.equal(model.compare('Fe', 'Cu'), 1);
  assert.equal(model.compare('Cu', 'Fe'), -1);
  assert.equal(model.compare('Ag', 'Ag'), 0);
  assert.equal(model.compare('Zn', 'N'), null);
  const svgOrder = [...lesson.steps.summary.figure.svg.matchAll(/data-series="([A-Za-z]+)"/g)].map((match) => match[1]);
  assert.deepEqual(svgOrder, series);
});

test('HCl examples and salt substitution predictions use different reference points', () => {
  assert.equal(model.predictsHydrogen('Zn'), true);
  for (const metal of ['H', 'Cu', 'Ag', 'Au']) assert.equal(model.predictsHydrogen(metal), false);
  assert.equal(model.predictsDisplacement('Fe', 'Cu'), true);
  assert.equal(model.predictsDisplacement('Cu', 'Fe'), false);
  assert.equal(model.predictsDisplacement('Cu', 'Ag'), true);
  for (const metal of ['K', 'Na', 'Ca']) assert.equal(model.predictsDisplacement(metal, 'Cu'), false);
});

test('oxygen equation is balanced and hydrogen bubbles appear only on the zinc side', () => {
  const points = lesson.steps.summary.keyPoints;
  assert.match(points[1].svg, /2Cu \+ O₂ → 2CuO/);
  const positions = [...points[2].svg.matchAll(/class="hydrogen-bubble" cx="(\d+)"/g)].map((m) => Number(m[1]));
  assert.ok(positions.length > 0 && positions.every((x) => x < 200));
});

test('bilingual schema, safety and correct choices', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.ok(lesson.steps.why.blocks.some((block) => block.kind === 'warning' && /làm cùng bố mẹ hoặc thầy cô/.test(block.text.vi)));
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Copper');
  const expected = {
    'check-salt': 'Copper', 'p-series': 'Iron, Fe', 'p-mistake': 'Conductivity and chemical reactivity',
    'p-replace': 'They do not appear', 'p-oxide': 'Copper(II) oxide', 'a-wire': 'Good electrical conductivity',
    'a-copper': 'Copper metal'
  };
  const check = lesson.steps.why.blocks.find((block) => block.type === 'check').question;
  const questions = [check, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  assert.equal(questions.length, Object.keys(expected).length);
  for (const question of questions) {
    const correct = question.options.filter((option) => option.correct);
    assert.equal(correct.length, 1, question.id);
    assert.equal(correct[0].text.en, expected[question.id], question.id);
  }
});
