'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'b9-dna-gene';

test(ID + ': model.complement and model.transcribe follow base-pairing rules', () => {
  const { KL } = load({ lessons: [ID] });
  const w = KL.widgets['b9-dna-gene/strand-builder'];
  assert.ok(w && w.model);

  assert.equal(w.model.complement('ATGCTA'), 'TACGAT');
  assert.equal(w.model.transcribe('ATGCTA'), 'UACGAU');
  assert.equal(w.model.complement('TACGGC'), 'ATGCCG');
  assert.equal(w.model.transcribe('TACGGC'), 'AUGCCG');
  assert.equal(w.model.transcribe('gctacg'), 'CGAUGC');
});

test(ID + ': has at least 9 non-open questions and links to b9-genetics-intro', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];
  assert.ok(L);
  const nonOpen = L.steps.why.blocks.filter(b => b.type === 'check').map(b => b.question)
    .concat(L.steps.practice.questions, L.steps.apply.questions)
    .filter(q => q.type !== 'open');
  assert.ok(nonOpen.length >= 9, 'Biology lesson needs >= 9 non-open questions, got ' + nonOpen.length);
  assert.ok(L.steps.summary.links.some(x => x.lesson === 'b9-genetics-intro'));
});
