'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 's3-school-tradition';
const WIDGET = 's3-school-tradition/school-calendar';

test('s3-school-tradition: model events, monthOf, check, tasksDone', () => {
  const { KL } = load({ lessons: [ID] });
  const M = KL.widgets[WIDGET].model;

  const evs = M.events();
  assert.equal(evs.length, 5);
  assert.equal(M.monthOf('khai-giang'), 9);
  assert.equal(M.monthOf('nha-giao'), 11);
  assert.equal(M.monthOf('hoi-khoe'), 3);
  assert.equal(M.monthOf('ngay-sach'), 4);
  assert.equal(M.monthOf('tong-ket'), 5);
  assert.equal(M.monthOf('missing'), null);

  const partial = { 'khai-giang': 9, 'nha-giao': 11 };
  const cPart = M.check(partial);
  assert.equal(cPart.right, 2);
  assert.equal(cPart.wrong.length, 0);
  assert.equal(cPart.allCorrect, false);
  const tPart = M.tasksDone(partial);
  assert.equal(tPart['t-sem1'], true);
  assert.equal(tPart['t-sem2'], undefined);

  const full = { 'khai-giang': 9, 'nha-giao': 11, 'hoi-khoe': 3, 'ngay-sach': 4, 'tong-ket': 5 };
  const cFull = M.check(full);
  assert.equal(cFull.allCorrect, true);
  const tFull = M.tasksDone(full);
  assert.equal(tFull['t-sem1'], true);
  assert.equal(tFull['t-sem2'], true);
  assert.equal(tFull['t-all'], true);
});

test('s3-school-tradition: numeric answer, summary.links, and connect SVG bridges', () => {
  const { KL } = load({ lessons: [ID] });
  const L = KL.lessons[ID];

  assert.ok(L.steps.summary.links.length >= 2);
  const allQ = [].concat(L.steps.practice.questions, L.steps.apply.questions);
  const connects = allQ.filter((q) => q.kind === 'connect');
  assert.ok(connects.length >= 2);
  connects.forEach((q) => {
    assert.ok(q.figure && q.figure.svg && q.figure.svg.includes('<svg'), `connect ${q.id} needs SVG`);
  });

  const p4 = L.steps.practice.questions.find((q) => q.id === 's3st-p4');
  assert.equal(p4.answer, 2025 - 1995);
});
