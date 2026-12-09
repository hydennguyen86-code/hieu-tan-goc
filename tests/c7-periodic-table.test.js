'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['c7-periodic-table'] });
const lesson = KL.lessons['c7-periodic-table'];
const model = KL.widgets['c7-periodic-table/table-lab'].model;

test('the first twenty elements follow atomic number and use their correct cell coordinates', () => {
  const order = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca'.split(' ');
  const expectedGroups = ['IA', 'VIIIA', 'IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA',
    'IA', 'IIA', 'IIIA', 'IVA', 'VA', 'VIA', 'VIIA', 'VIIIA', 'IA', 'IIA'];
  order.forEach((symbol, index) => {
    const entry = model.find(symbol);
    const number = index + 1;
    assert.equal(entry.number, number);
    assert.equal(entry.period, number <= 2 ? 1 : number <= 10 ? 2 : number <= 18 ? 3 : 4);
    assert.equal(entry.group, expectedGroups[index]);
  });
  assert.equal(model.find('Cu'), null);
});

test('a shared row and a shared column are distinct comparisons', () => {
  assert.deepEqual({ ...model.compare('Na', 'Mg') }, { samePeriod: true, sameGroup: false });
  assert.deepEqual({ ...model.compare('Li', 'Na') }, { samePeriod: false, sameGroup: true });
  assert.deepEqual({ ...model.compare('He', 'Ne') }, { samePeriod: false, sameGroup: true });
  assert.deepEqual({ ...model.compare('Ca', 'Cl') }, { samePeriod: false, sameGroup: false });
  assert.equal(model.compare('Fe', 'Cl'), null);
});

test('pictures show the actual sodium cell and the correct third period sequence', () => {
  const [cell, row, column, kinds] = lesson.steps.summary.keyPoints.map((item) => item.svg);
  assert.match(cell, />11<.*>Na<.*>sodium<.*>≈ 23</s);
  assert.match(row, />11<.*>Na<.*>12<.*>Mg<.*>13<.*>Al<.*>18<.*>Ar</s);
  assert.match(column, />3<.*>Li<.*>11<.*>Na<.*>19<.*>K</s);
  assert.match(kinds, />11<.*>Na<.*>17<.*>Cl<.*>18<.*>Ar</s);
});

test('the lesson is bilingual and every question marks the factual choice once', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
  assert.equal(lesson.steps.hook.options[lesson.steps.hook.answer].text.en, 'Li');
  const expected = {
    'check-row': 'Same period', 'p-cell': 'Cell 12', 'p-error': 'A column gives the group',
    'p-right': 'Noble gas', 'p-shell': 'Three shells', 'a-label': 'In the cell with symbol Na',
    'a-balloon': 'Noble gas column'
  };
  const check = lesson.steps.why.blocks.find((block) => block.type === 'check').question;
  const questions = [check, ...lesson.steps.practice.questions, ...lesson.steps.apply.questions];
  const mcqs = questions.filter((question) => question.options);   // added drag games and the own-words question have no options
  assert.deepEqual(questions.filter((question) => !question.options).map((question) => question.id), ['p-table-region-sort', 'a-find-element-order', 'a-own']);
  assert.equal(mcqs.length, Object.keys(expected).length);
  for (const question of mcqs) {
    const choices = question.options.filter((option) => option.correct);
    assert.equal(choices.length, 1, question.id);
    assert.equal(choices[0].text.en, expected[question.id], question.id);
  }
});
