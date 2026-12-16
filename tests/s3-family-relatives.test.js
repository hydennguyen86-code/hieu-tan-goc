'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-family-relatives';
const WIDGET = 's3-family-relatives/family-tree';

test('s3-family-relatives: model cards, side, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const cards = M.cards();
  assert.equal(cards.length, 8);
  assert.equal(cards.filter((c) => c.side === 'paternal').length, 4);
  assert.equal(cards.filter((c) => c.side === 'maternal').length, 4);

  assert.equal(M.side('co'), 'paternal');
  assert.equal(M.side('chu'), 'paternal');
  assert.equal(M.side('di'), 'maternal');
  assert.equal(M.side('cau'), 'maternal');
  assert.equal(M.side('unknown'), null);

  const partial = { 'ong-noi': 'paternal', 'ba-noi': 'paternal', co: 'paternal', chu: 'paternal' };
  const cPart = M.check(partial);
  assert.equal(cPart.right, 4);
  assert.equal(cPart.wrong.length, 0);
  assert.equal(cPart.allCorrect, false);
  const tPart = M.tasksDone(partial);
  assert.equal(tPart['t-paternal'], true);
  assert.equal(tPart['t-maternal'], undefined);

  const wrong = { co: 'maternal', di: 'paternal' };
  const cWrong = M.check(wrong);
  assert.equal(cWrong.right, 0);
  assert.equal(cWrong.wrong.length, 2);

  const full = {};
  cards.forEach((c) => { full[c.id] = c.side; });
  const cFull = M.check(full);
  assert.equal(cFull.allCorrect, true);
  const tFull = M.tasksDone(full);
  assert.equal(tFull['t-paternal'], true);
  assert.equal(tFull['t-maternal'], true);
  assert.equal(tFull['t-all'], true);
});

test('s3-family-relatives: summary.links, connect SVG bridges, and count check', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  const p4 = L.steps.practice.questions.find((q) => q.id === 's3fr-p4');
  const p4Right = p4.options.find((o) => o.correct);
  assert.ok(p4Right.text.vi.includes(String(4 + 3)));
});
