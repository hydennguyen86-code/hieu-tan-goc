/* Mọi câu của mọi đề thi đều gắn với một kỹ năng có thật, trừ danh sách ngoại lệ (chưa có kỹ năng hợp).
 * Câu không gắn thì kết quả không vào phần theo dõi kỹ năng (js/today.js, noteExam và examSkills). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const EXEMPT = ['tnxh3-t1/n3-cat', 'tnxh3-t5/n3-planet', 'tnxh3-t5/n3-third'];

test('every mock-exam question is tagged with a real skill of its lesson, except the listed ones', () => {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  pathScripts().forEach(env.run);
  const KL = env.KL, T = KL.today, M = KL.mockExams, untagged = [];
  assert.ok(M.FILES.length > 0);
  for (const id of M.FILES) {
    const exam = M.get(id);
    assert.ok(exam, id + ' is loaded');
    for (const it of M.items(exam)) {
      const s = it.lesson ? T.skillOf(it.lesson, it.ref) : T.skillOf('exam:' + id, it.key);
      if (!s || s.fallback || !T.skill(s.id)) untagged.push(id + '/' + it.key);
    }
    const keys = new Set(M.items(exam).map((it) => it.key));
    for (const key of Object.keys(KL.skillMap.tags['exam:' + id] || {})) assert.ok(keys.has(key), id + ': tag for unknown question ' + key);
  }
  assert.deepEqual(untagged.sort(), EXEMPT);
});
