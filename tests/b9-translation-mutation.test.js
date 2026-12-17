const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b9-translation-mutation';

test(ID + ': model.mutate handles substitution, insertion, and deletion accurately', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets[ID + '/point-mutation'];
  assert.ok(w && w.model && typeof w.model.mutate === 'function');

  const sub = w.model.mutate('AUGCCCGAA', 'sub', 3);
  assert.equal(sub.original, 'AUGCCCGAA');
  assert.equal(sub.mutated.length, 9);
  assert.equal(sub.frameshift, false);
  assert.equal(sub.affectedCount, 1);
  assert.deepEqual(Array.from(sub.affectedCodonIndices), [1]);

  const ins = w.model.mutate('AUGCCCGAA', 'ins', 3);
  assert.equal(ins.mutated.length, 10);
  assert.equal(ins.frameshift, true);
  assert.equal(ins.origCodons[0], ins.mutCodons[0]);
  assert.ok(ins.affectedCount >= 2);

  const del = w.model.mutate('AUGCCCGAA', 'del', 3);
  assert.equal(del.mutated.length, 8);
  assert.equal(del.frameshift, true);
  assert.equal(del.origCodons[0], del.mutCodons[0]);
  assert.equal(del.mutCodons.length, 2);
  assert.ok(del.affectedCount >= 2);
});

test(ID + ': compute question matches 4^3 - 3 = 61 coding codons and lesson has >= 9 non-open questions', () => {
  const { KL } = load({ lessons: [ID] });
  const lesson = KL.lessons[ID];
  assert.ok(lesson && lesson.steps);

  const expectedCoding = Math.pow(4, 3) - 3;
  assert.equal(expectedCoding, 61);

  const p1 = lesson.steps.practice.questions.find((q) => q.id === 'b9tm-p1');
  assert.ok(p1);
  const correctOpt = p1.options.find((o) => o.correct);
  assert.ok(correctOpt && correctOpt.text.vi.includes(String(expectedCoding)));

  const whyChecks = lesson.steps.why.blocks.filter((b) => b.type === 'check');
  const nonOpenApply = lesson.steps.apply.questions.filter((q) => q.type !== 'open');
  const totalNonOpen = whyChecks.length + lesson.steps.practice.questions.length + nonOpenApply.length;
  assert.ok(totalNonOpen >= 9, 'Biology lesson must have at least 9 non-open questions, got ' + totalNonOpen);
});
