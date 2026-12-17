'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b9-genetics-intro';

test(ID + ': model.phenotype reads AA, Aa, aa accurately', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['b9-genetics-intro/genotype-reader'];
  assert.ok(w && w.model && typeof w.model.phenotype === 'function');

  const rAA = w.model.phenotype('AA');
  assert.equal(rAA.trait, 'purple');
  assert.equal(rAA.dominant, true);
  assert.equal(rAA.pure, true);

  const rAa = w.model.phenotype('Aa');
  assert.equal(rAa.trait, 'purple');
  assert.equal(rAa.dominant, true);
  assert.equal(rAa.pure, false);

  const raa = w.model.phenotype('aa');
  assert.equal(raa.trait, 'white');
  assert.equal(raa.dominant, false);
  assert.equal(raa.pure, true);

  assert.equal(w.model.phenotype('ZZ'), null);
});

test(ID + ': has at least 9 non-open questions and links to b9-mendel', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];
  assert.ok(L);
  const nonOpen = L.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question)
    .concat(L.steps.practice.questions, L.steps.apply.questions)
    .filter(q => q.type !== 'open');
  assert.ok(nonOpen.length >= 9, 'Biology lesson needs >= 9 non-open questions, got ' + nonOpen.length);
  assert.ok(L.steps.summary.links.some(x => x.lesson === 'b9-mendel'));
});
