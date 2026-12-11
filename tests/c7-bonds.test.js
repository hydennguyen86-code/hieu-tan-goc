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
    'a-water': 'A shared pair of electrons',
    // nguồn mở đợt 3 (11/12/2026)
    'c7-bnd-whatif-na-to-k': 'K transfers 1 electron to Cl, forming K⁺ and Cl⁻ ions',
    'c7-bnd-err-h2o-count': 'Missing 4 electrons in the 2 pairs shared with the two H atoms'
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

/* Nguồn mở đợt 3 nhóm F (11/12/2026): OpenSciEd 7.1, chỉ lấy ý. */
test('nguồn mở đợt 3: K gives 1 electron like Na; O in H2O counts 4 + 4 = 8 electrons', () => {
  assert.equal(lesson.version, 5);
  const s = lesson.steps, P = s.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-separated') + 1], 'c7-bnd-whatif-na-to-k');
  assert.equal(P[P.indexOf('p-error') + 1], 'c7-bnd-err-h2o-count');
  assert.ok(P.length <= 8);
  const q = (id) => s.practice.questions.find((x) => x.id === id);
  assert.equal(q('c7-bnd-whatif-na-to-k').kind, 'what-if'); assert.equal(q('c7-bnd-err-h2o-count').kind, 'find-error');
  const count = (svg, type) => [...svg.matchAll(new RegExp('class="' + type + '-electron"', 'g'))].length;
  const k = q('c7-bnd-whatif-na-to-k').figure.svg, w = q('c7-bnd-err-h2o-count').figure.svg;
  assert.equal(count(k, 'outer'), 1 + 7, 'K has 1 outer electron, Cl has 7');
  assert.equal(count(k, 'shared'), 0, 'no transfer or shared pair drawn');
  assert.doesNotMatch(k, /K⁺|Cl⁻/);
  assert.deepEqual(Array.from(model.state('NaCl', false).atoms, (a) => a.outer), [1, 7]);
  assert.equal(count(w, 'outer'), 4); assert.equal(count(w, 'shared'), 2 * 2);
  assert.equal(4 + 2 * 2, 8); assert.match(w, />\? e</); assert.doesNotMatch(w, />8 e</);
  [k, w].forEach((svg) => [...svg.matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18)));
});
