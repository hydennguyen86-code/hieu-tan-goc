/* Mọi môn có kỹ năng phải mở được gợi ý "Hôm nay học gì?" cho một bé mới của lớp đó (thiếu nhãn môn thì trang chủ hỏng). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

test('every course with skills gives a new learner of its grade a suggestion with a name in both languages', () => {
  const env = load({ lessons: true, now: '2027-01-10T09:00:00' });
  pathScripts().forEach(env.run);
  const KL = env.KL, T = KL.today, seen = new Set();
  for (let grade = 1; grade <= 12; grade++) {
    for (const course of T.coursesOf({ grade })) {
      seen.add(course);
      const tip = T.pick({ id: 'x' + grade, grade, lessons: {}, cards: {}, mistakes: [] }, null, course);
      assert.ok(tip && tip.reason.vi && tip.reason.en, course);
      assert.doesNotMatch(tip.reason.vi + tip.reason.en, /undefined/, course);
    }
  }
  assert.deepEqual([...new Set(T.SKILLS.map((s) => s.course))].filter((c) => !seen.has(c)), [], 'courses with skills but no grade');
});
