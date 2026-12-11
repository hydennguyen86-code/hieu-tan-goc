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
    'a-balloon': 'Noble gas column',
    // nguồn mở đợt 3 (11/12/2026)
    'c7-pt-whatif-right-of-na': 'Increases by 1 proton, from 11 to 12',
    'c7-pt-err-period-group-o-f': 'A horizontal row is a period; O and F share period 2, not a group',
    'c7-pt-apply-cell-k': 'The atomic mass of K is about 39 amu',
    'c7-pt-apply-h-left': 'Because H is a nonmetal even though it sits on the left'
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

/* Nguồn mở đợt 3 nhóm F (11/12/2026): PhET Build an Atom, chỉ lấy ý. */
test('nguồn mở đợt 3: Na -> Mg adds 1 proton, O and F share period 2, K cell 19 / 39, H on the left', () => {
  assert.equal(lesson.version, 4);
  const s = lesson.steps, P = s.practice.questions.map((q) => q.id), A = s.apply.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-right') + 1], 'c7-pt-whatif-right-of-na');
  assert.equal(P[P.indexOf('p-error') + 1], 'c7-pt-err-period-group-o-f');
  assert.deepEqual(Array.from(A.slice(A.indexOf('a-balloon') + 1, A.indexOf('a-balloon') + 3)), ['c7-pt-apply-cell-k', 'c7-pt-apply-h-left']);
  assert.ok(P.length <= 8 && s.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  const q = (id) => s.practice.questions.concat(s.apply.questions).find((x) => x.id === id);
  assert.equal(q('c7-pt-whatif-right-of-na').kind, 'what-if'); assert.equal(q('c7-pt-err-period-group-o-f').kind, 'find-error');
  assert.equal(q('c7-pt-apply-cell-k').kind, 'real-world'); assert.equal(q('c7-pt-apply-h-left').kind, 'real-world');
  const na = model.find('Na'), mg = model.find('Mg'), o = model.find('O'), f = model.find('F'), k = model.find('K'), h = model.find('H');
  assert.equal(mg.number, na.number + 1); assert.equal(mg.period, na.period);
  assert.equal(o.period, 2); assert.equal(f.period, 2); assert.equal(o.group, 'VIA'); assert.equal(f.group, 'VIIA');
  assert.equal(k.number, 19); assert.equal(k.period, 4); assert.equal(h.number, 1); assert.equal(h.group, 'IA');
  const svg = (id) => q(id).figure.svg;
  assert.match(svg('c7-pt-whatif-right-of-na'), />11 p</); assert.match(svg('c7-pt-whatif-right-of-na'), />\? p</);
  assert.doesNotMatch(svg('c7-pt-whatif-right-of-na'), />12/, 'the answer 12 is not drawn');
  assert.match(svg('c7-pt-err-period-group-o-f'), />8<.*>O<.*>9<.*>F</s);
  assert.doesNotMatch(svg('c7-pt-err-period-group-o-f'), /Chu kì|Period|Nhóm|Group/, 'the picture does not name the answer');
  assert.match(svg('c7-pt-apply-cell-k'), />19<.*>K<.*>potassium<.*>≈ 39</s);
  assert.match(svg('c7-pt-apply-h-left'), />1 · H<.*>3 · Li<.*>11 · Na</s);
  assert.doesNotMatch(svg('c7-pt-apply-h-left'), /Phi kim|Nonmetal/);
  ['c7-pt-whatif-right-of-na', 'c7-pt-err-period-group-o-f', 'c7-pt-apply-cell-k', 'c7-pt-apply-h-left'].forEach((id) =>
    [...svg(id).matchAll(/<text(?! class="en")[^>]*font-size="(\d+)"/g)].forEach((m) => assert.ok(+m[1] >= 18, id)));
});
