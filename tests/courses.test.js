/* Subjects (IXL-style): every lesson belongs to exactly one subject of its grade, and chapters keep SGK order. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
run('js/courses.js');
const C = KL.courses;
const plain = (x) => JSON.parse(JSON.stringify(x));   // arrays from the vm realm

test('each grade has its subjects and every lesson lands in exactly one', () => {
  assert.deepEqual(plain(C.forGrade(7).map((c) => c.id)), ['toan7', 'khtn7']);
  assert.deepEqual(plain(C.forGrade(3).map((c) => c.id)), ['toan3', 'tnxh3']);
  assert.deepEqual(plain(C.forGrade(4).map((c) => c.id)), ['toan4', 'khoahoc4']);
  assert.deepEqual(plain(C.forGrade(8).map((c) => c.id)), ['toan8', 'khtn8']);
  assert.deepEqual(plain(C.forGrade(5).map((c) => c.id)), ['toan5', 'khoahoc5']);
  assert.deepEqual(plain(C.forGrade(9).map((c) => c.id)), ['toan9', 'khtn9']);
  assert.ok(plain(C.lessons(C.get('toan4'))).includes('m4-fractions'));
  for (const id of KL.nodeOrder) {
    const owners = C.list.filter((c) => C.lessons(c).includes(id));
    assert.equal(owners.length, 1, id + ' belongs to ' + owners.map((c) => c.id));
    assert.equal(C.ofLesson(id).id, owners[0].id);
  }
});

test('chapters show each lesson once; lessons not yet placed go to "other topics"', () => {
  for (const c of C.list) {
    const shown = plain(C.chapters(c)).flatMap((ch) => ch.ids);
    assert.deepEqual([...shown].sort(), plain(C.lessons(c)).sort(), c.id);
    assert.equal(new Set(shown).size, shown.length, c.id + ' shows a lesson twice');
  }
  assert.deepEqual(plain(C.chapters(C.get('khtn7'))[0].ids), ['c7-atom', 'c7-elements']);
  assert.deepEqual(plain(C.chapters(C.get('toan7'))).find((ch) => ch.ids.length).ids, ['m7-rational']);
});

test('maths and science pages never mix', () => {
  assert.ok(C.lessons(C.get('toan7')).every((id) => KL.nodes[id].subject === 'math'));
  assert.ok(C.lessons(C.get('khtn7')).every((id) => ['physics', 'chemistry', 'biology'].includes(KL.nodes[id].subject)));
  assert.ok(C.lessons(C.get('tnxh3')).every((id) => KL.nodes[id].subject === 'science'));
});
