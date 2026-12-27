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
  assert.deepEqual(plain(C.forGrade(7).map((c) => c.id)), ['toan7', 'vatly7', 'hoahoc7', 'sinhhoc7', 'khtn7']);
  assert.deepEqual(plain(C.forGrade(3).map((c) => c.id)), ['toan3', 'tnxh3']);
  assert.deepEqual(plain(C.forGrade(4).map((c) => c.id)), ['toan4', 'khoahoc4']);
  assert.deepEqual(plain(C.forGrade(8).map((c) => c.id)), ['toan8', 'vatly8', 'hoahoc8', 'sinhhoc8', 'khtn8']);
  assert.deepEqual(plain(C.forGrade(5).map((c) => c.id)), ['toan5', 'khoahoc5']);
  assert.deepEqual(plain(C.forGrade(9).map((c) => c.id)), ['toan9', 'vatly9', 'hoahoc9', 'sinhhoc9', 'khtn9']);
  assert.deepEqual(plain(C.forGrade(10).map((c) => c.id)), ['toan10', 'vatly10', 'hoahoc10', 'sinhhoc10']);
  assert.deepEqual(plain(C.forGrade(11).map((c) => c.id)), ['vatly11', 'hoahoc11', 'sinhhoc11']);
  assert.deepEqual(plain(C.forGrade(12).map((c) => c.id)), ['vatly12', 'hoahoc12', 'sinhhoc12']);
  assert.deepEqual(plain(C.forGrade(6).map((c) => c.id)), ['toan6', 'vatly6', 'hoahoc6', 'sinhhoc6', 'khtn6']);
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
  assert.deepEqual(plain(C.chapters(C.get('hoahoc7'))[0].ids), ['c7-atom', 'c7-elements', 'c7-npk-label', 'c7-periodic-table']);
  assert.deepEqual(plain(C.chapters(C.get('toan7'))).find((ch) => ch.ids.length).ids, ['m7-rational', 'm7-powers', 'm7-order-transpose']);
});

test('maths and science pages never mix', () => {
  assert.ok(C.lessons(C.get('toan7')).every((id) => KL.nodes[id].subject === 'math'));
  for (const [c, subject] of [['vatly', 'physics'], ['hoahoc', 'chemistry'], ['sinhhoc', 'biology']]) {
    for (const g of [7, 8]) assert.ok(C.lessons(C.get(c + g)).length && C.lessons(C.get(c + g)).every((id) => KL.nodes[id].subject === subject), c + g);
  }
  assert.ok(C.lessons(C.get('tnxh3')).every((id) => KL.nodes[id].subject === 'science'));
});

test('KHTN is split into Vật lý, Hoá học, Sinh học; grades 6, 7, 8 and 9 keep one "Ôn thi KHTN" page for the combined school exams', () => {
  for (const g of [6, 7, 8, 9]) {
    const ids = plain(C.forGrade(g).map((c) => c.id));
    assert.ok(!ids.includes('khtn' + g) || C.get('khtn' + g).examOnly, 'grade ' + g + ' has no mixed KHTN lesson page');
    for (const c of C.forGrade(g)) if (!c.examOnly) assert.ok(c.subjects.length === 1 || c.subjects[0] === 'natsci' || c.subjects[0] === 'science', c.id + ' holds one subject');
  }
  const exam = C.get('khtn7');
  assert.equal(exam.examOnly, true);
  assert.equal(exam.exam, '', 'the semester review of KHTN 7 hangs on the exam page');
  assert.deepEqual(plain(C.lessons(exam)), [], 'the exam page lists no lessons');
  assert.equal(C.get('khtn6').examOnly, true);
  assert.equal(C.get('khtn6').exam, 'science6');
  assert.deepEqual(plain(C.lessons(C.get('khtn6'))), []);
  assert.equal(C.ofLesson('p6-moon').id, 'vatly6');
  assert.equal(C.get('khtn9').examOnly, true);
  assert.equal(C.get('khtn9').exam, 'science9');
  assert.deepEqual(plain(C.lessons(C.get('khtn9'))), []);
  assert.equal(C.ofLesson('b9-evolution').id, 'sinhhoc9');
  assert.equal(C.get('khtn8').examOnly, true);
  assert.equal(C.get('khtn8').exam, 'science8');
  assert.deepEqual(plain(C.lessons(C.get('khtn8'))), []);
  assert.equal(C.ofLesson('p8-circuits').id, 'vatly8');
  assert.equal(C.ofLesson('p7-speed').id, 'vatly7');
  assert.equal(C.ofLesson('c7-atom').id, 'hoahoc7');
  assert.equal(C.ofLesson('b7-growth').id, 'sinhhoc7');
  assert.equal(C.ofLesson('p7-friction').id, 'vatly7');
});
