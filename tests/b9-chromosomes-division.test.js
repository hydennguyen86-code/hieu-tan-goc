const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b9-chromosomes-division';

test(ID + ': model.divide computes exact mitosis and meiosis outcomes across SGK species', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets[ID + '/cell-divider'];
  assert.ok(w && w.model && typeof w.model.divide === 'function');

  const humanMit = w.model.divide('mitosis', 46);
  assert.equal(humanMit.daughterCells, 2);
  assert.equal(humanMit.chromosomesPerCell, 46);
  assert.equal(humanMit.ploidy, '2n');
  assert.equal(humanMit.divisions, 1);

  const humanMei = w.model.divide('meiosis', 46);
  assert.equal(humanMei.daughterCells, 4);
  assert.equal(humanMei.chromosomesPerCell, 23);
  assert.equal(humanMei.ploidy, 'n');
  assert.equal(humanMei.divisions, 2);

  const flyMei = w.model.divide('meiosis', 8);
  assert.equal(flyMei.daughterCells, 4);
  assert.equal(flyMei.chromosomesPerCell, 4);

  const chickenMit = w.model.divide('mitosis', 78);
  assert.equal(chickenMit.daughterCells, 2);
  assert.equal(chickenMit.chromosomesPerCell, 78);
});

test(ID + ': compute question matches model.divide("meiosis", 46) and lesson has >= 9 non-open questions', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  const w = KL.widgets[ID + '/cell-divider'];
  assert.ok(lesson && lesson.steps);

  const res = w.model.divide('meiosis', 46);
  const p1 = lesson.steps.practice.questions.find((q) => q.id === 'b9cd-p1');
  assert.ok(p1);
  const correctOpt = p1.options.find((o) => o.correct);
  assert.ok(correctOpt.text.vi.includes(String(res.daughterCells)));
  assert.ok(correctOpt.text.vi.includes(String(res.chromosomesPerCell)));

  const whyChecks = lesson.steps.why.blocks.filter((b) => b.type === 'check');
  const nonOpenApply = lesson.steps.apply.questions.filter((q) => q.type !== 'open');
  const totalNonOpen = whyChecks.length + lesson.steps.practice.questions.length + nonOpenApply.length;
  assert.ok(totalNonOpen >= 9, 'Biology lesson must have at least 9 non-open questions, got ' + totalNonOpen);
});
