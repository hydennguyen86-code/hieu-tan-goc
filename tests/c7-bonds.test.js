'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-bonds'] });
const lesson = KL.lessons['c7-bonds'];
const model = KL.widgets['c7-bonds/bond-lab'].model;

test('closed shells of helium, neon and argon contain 2, 8 and 8 outer electrons', () => {
  assert.deepEqual(Array.from(model.shellCount('He')), [2]);
  assert.deepEqual(Array.from(model.shellCount('Ne')), [2, 8]);
  assert.deepEqual(Array.from(model.shellCount('Ar')), [2, 8, 8]);
  assert.equal(model.shellCount('Xe'), null);
});

test('Na and Cl transfer one electron and keep the combined charge zero', () => {
  const before = model.state('NaCl', false);
  assert.deepEqual(Array.from(before.atoms, (atom) => [atom.symbol, atom.outer, atom.charge]), [['Na', 1, 0], ['Cl', 7, 0]]);
  const after = model.state('NaCl', true);
  assert.equal(after.transferred, 1);
  assert.equal(after.sharedPairs, 0);
  assert.deepEqual(Array.from(after.atoms, (atom) => [atom.symbol, atom.outer, atom.charge]), [['Na', 8, 1], ['Cl', 8, -1]]);
  const ions = [11 - after.atoms[0].charge, 17 - after.atoms[1].charge];
  assert.equal(ions[0] + ions[1], 28);
  assert.equal(ions[0] - 2, after.atoms[0].outer);
  assert.equal(ions[1] - 10, after.atoms[1].outer);
});

test('H₂ and H₂O share electron pairs without creating or transferring electrons', () => {
  for (const [symbol, expectedPairs, expectedShells] of [['H2', 1, [2, 2]], ['H2O', 2, [2, 8, 2]]]) {
    const before = model.state(symbol, false);
    const after = model.state(symbol, true);
    assert.equal(before.sharedPairs, 0);
    assert.equal(after.sharedPairs, expectedPairs);
    assert.equal(after.transferred, 0);
    assert.deepEqual(Array.from(after.atoms, (atom) => atom.outer), expectedShells);
    assert.ok(after.atoms.every((atom) => atom.charge === 0));
    const sum = (sample) => sample.atoms.reduce((total, atom) => total + atom.outer, 0);
    assert.equal(sum(after) - 2 * expectedPairs, sum(before));
  }
});

test('pictures contain the right number of unshared and shared electron dots', () => {
  const [noble, transfer, ionic, hydrogen, water] = lesson.steps.why.blocks.filter((block) => block.type === 'chain')
    .flatMap((block) => Array.from(block.items, (item) => item.svg));
  const count = (svg, type) => [...svg.matchAll(new RegExp('class="' + type + '-electron"', 'g'))].length;
  assert.equal(count(noble, 'outer'), 2 + 8 + 8);
  assert.equal(count(transfer, 'outer'), 1 + 7);
  assert.equal(count(ionic, 'outer'), 8 + 8);
  assert.equal(count(hydrogen, 'shared'), 2);
  assert.equal(count(water, 'outer'), 4);
  assert.equal(count(water, 'shared'), 4);
});

test('the lesson is bilingual and every question marks the factual choice once', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Gives one to Cl');
  const expected = {
    'check-ion': 'The Cl⁻ ion', 'p-molecule': 'With each H atom',
    'p-error': 'The sign of the ion charge', 'p-separated': 'Both are neutral',
    'p-helium': 'Two electrons', 'a-salt': 'Attraction between the ions',
    'a-water': 'A shared pair of electrons'
  };
  const check = lesson.steps.why.blocks.find((block) => block.type === 'check').question;
  const questions = [check, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  const mcqs = questions.filter((question) => question.options);   // added drag games and the own-words question have no options
  // p-bond-type-sort is held back until its picture is fixed (tools/hinh-tro-choi-bo), so it may or may not be there
  assert.deepEqual(questions.filter((question) => !question.options).map((question) => question.id).filter((id) => id !== 'p-bond-type-sort'), ['a-nacl-steps-order', 'a-own']);
  assert.equal(mcqs.length, Object.keys(expected).length);
  for (const question of mcqs) {
    const choices = question.options.filter((option) => option.correct);
    assert.equal(choices.length, 1, question.id);
    assert.equal(choices[0].text.en, expected[question.id], question.id);
  }
});
