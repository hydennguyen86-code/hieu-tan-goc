/* Bài học gộp m7-triangle-sides (Bài 31–33): lịch PLAN và đề thi thử chia theo kỹ năng.
 * Tháng 3: Bài 31–32 (góc–cạnh đối diện, vuông góc–xiên). Tháng 4: Bài 33 (bất đẳng thức tam giác). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m7-triangle-sides'], exams: ['toan7-t3', 'toan7-t4'] });
const M = KL.mockExams;
const INEQ = /bất đẳng thức tam giác|ba cạnh của một tam giác|cạnh thứ ba|độ dài ba cạnh/i;

test('PLAN toan7: month 3 lists Bài 31–32 only, month 4 lists Bài 33', () => {
  const m3 = M.PLAN.toan7[2].vi, m4 = M.PLAN.toan7[3].vi;
  assert.match(m3, /Bài 31–32/); assert.doesNotMatch(m3, /33/);
  assert.match(m4, /Bài 33/); assert.doesNotMatch(m4, /31|32/);
});

test('exam toan7-t3 asks Bài 31–32 only (no triangle inequality), with a real-world question', () => {
  const its = M.items(M.get('toan7-t3')).filter((it) => it.review === 'm7-triangle-sides');
  assert.ok(its.length >= 5);
  its.forEach((it) => assert.doesNotMatch(it.question.prompt.vi, INEQ, it.key));
  assert.ok(its.some((it) => it.question.kind === 'real-world'), 'a real-world item in month 3');
});

test('exam toan7-t4 asks Bài 33 (triangle inequality), with a real-world question', () => {
  const its = M.items(M.get('toan7-t4')).filter((it) => it.review === 'm7-triangle-sides');
  assert.ok(its.length >= 5);
  its.forEach((it) => assert.ok(/^m7-ineq-/.test(it.key), it.key));
  assert.ok(its.some((it) => it.question.kind === 'real-world'), 'a real-world item in month 4');
});
