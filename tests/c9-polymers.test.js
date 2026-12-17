'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'c9-polymers';

test('c9-polymers: widget model.chain computes C and H counts from n', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-polymers/pe-chain'];
  assert.ok(w && w.model && typeof w.model.chain === 'function');

  for (const n of [2, 3, 5, 6]) {
    const res = w.model.chain(n);
    assert.equal(res.n, n);
    assert.equal(res.carbons, 2 * n);
    assert.equal(res.hydrogens, 4 * n);
  }
});

test('c9-polymers: compute question matches model.chain(5)', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['c9-polymers/pe-chain'];
  const expected = w.model.chain(5);
  const lesson = KL.lessons[ID];
  const q = lesson.steps.practice.questions.find((x) => x.id === 'c9po-p4');
  assert.ok(q);
  const ans = q.options.find((o) => o.correct);
  assert.ok(ans.text.en.includes(expected.carbons + ' C') && ans.text.en.includes(expected.hydrogens + ' H'));
  assert.equal(lesson.steps.review.cards.length >= 5, true);
});
