'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm3-midpoint';
const WIDGET = 'm3-midpoint/find-midpoint';

test('m3-midpoint: model between, midpoint, isMidpoint, distances, status, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const segs = M.segments();
  assert.equal(segs.length, 3);
  assert.equal(segs[0].length, 8);
  assert.equal(segs[1].length, 12);
  assert.equal(segs[2].length, 6);

  /* between */
  assert.equal(M.between(2, 4, 10), true);
  assert.equal(M.between(2, 6, 10), true);
  assert.equal(M.between(2, 2, 10), false);
  assert.equal(M.between(2, 11, 10), false);
  assert.equal(M.between(2, 6, 10, false), false);

  /* midpoint & isMidpoint */
  assert.equal(M.midpoint(2, 10), 6);
  assert.equal(M.midpoint(1, 13), 7);
  assert.equal(M.midpoint(4, 10), 7);

  assert.equal(M.isMidpoint(2, 6, 10), true);
  assert.equal(M.isMidpoint(2, 4, 10), false);
  assert.equal(M.isMidpoint(2, 6, 10, false), false);
  assert.equal(M.isMidpoint(1, 7, 13), true);

  /* distances & status */
  const d1 = M.distances(2, 6, 10);
  assert.equal(d1.left, 4);
  assert.equal(d1.right, 4);
  assert.equal(d1.total, 8);
  const d2 = M.distances(0, 4, 12);
  assert.equal(d2.left, 4);
  assert.equal(d2.right, 8);
  assert.equal(d2.total, 12);
  assert.equal(M.status(2, 6, 10, true), 'midpoint');
  assert.equal(M.status(2, 4, 10, true), 'between');
  assert.equal(M.status(2, 6, 10, false), 'not-collinear');
  assert.equal(M.status(2, 12, 10, true), 'outside');

  /* tasksDone */
  const partial = M.tasksDone({ testedBetween: true, foundAb8: true });
  assert.equal(partial['t-between'], true);
  assert.equal(partial['t-mid8'], true);
  assert.equal(partial['t-mid12'], undefined);

  const full = M.tasksDone({ testedBetween: true, foundAb8: true, foundCd12: true, testedOff: true });
  assert.equal(Object.keys(full).length, 4);
});

test('m3-midpoint: numeric answers, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  /* Kiểm lại phép tính câu m3mp-p3 (14 / 2 = 7) và m3mp-p5 (2 + (10 - 2)/2 = 6) */
  const p3 = L.steps.practice.questions.find((q) => q.id === 'm3mp-p3');
  assert.equal(p3.answer, 14 / 2);

  const p5 = L.steps.practice.questions.find((q) => q.id === 'm3mp-p5');
  const p5Right = p5.options.find((o) => o.correct);
  assert.ok(p5Right.text.vi.includes(String(2 + (10 - 2) / 2)));

  /* Kiểm lại câu m3mp-a2 (12 / 2 = 6) */
  const a2 = L.steps.apply.questions.find((q) => q.id === 'm3mp-a2');
  const a2Right = a2.options.find((o) => o.correct);
  assert.ok(a2Right.text.vi.includes(String(12 / 2)));
});
