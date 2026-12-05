'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['b9-mendel'] });
const { cross } = KL.widgets['b9-mendel/cross-lab'].model;

test('each parent gives one allele and AA × aa is uniformly heterozygous', () => {
  const f1 = cross('AA', 'aa');
  assert.deepEqual({ ...f1.counts }, { AA: 0, Aa: 4, aa: 0 });
  assert.equal(f1.yellow, 4);
  assert.equal(f1.green, 0);
  const f2 = cross('Aa', 'Aa');
  assert.deepEqual({ ...f2.counts }, { AA: 1, Aa: 2, aa: 1 });
  assert.equal(f2.yellow / f2.green, 3);
  const back = cross('Aa', 'aa');
  assert.equal(back.yellow, back.green);
  assert.deepEqual({ ...back.counts }, { ...cross('aa', 'Aa').counts });
});

test('the F₂ artwork shows three yellow seeds and one green and the choices teach expected ratios', () => {
  const { steps } = KL.lessons['b9-mendel'];
  const svg = steps.why.blocks[1].items[1].svg;
  assert.equal((svg.match(/<circle[^>]+fill="#fbbf24"/g) || []).length, 3);
  assert.equal((svg.match(/<circle[^>]+fill="#65a30d"/g) || []).length, 1);
  const expected = ['One allele, A or a', 'Aa still carries allele a', 'One yellow to one green', 'A is completely dominant over a',
    'The offspring receives a from each parent', 'No, it is an expected ratio'];
  [...steps.practice.questions, ...steps.apply.questions].forEach((q, i) => {
    assert.equal(q.options.filter(o => o.correct).length, 1, q.id);
    assert.equal(q.options.find(o => o.correct).text.en, expected[i], q.id);
  });
});
