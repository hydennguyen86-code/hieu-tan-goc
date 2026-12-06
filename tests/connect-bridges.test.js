/* Verifies that all 100 lessons across the standardized courses
 * (Sinh 6/7/8/9, Vật lí 7/8, Hoá học 7/8, Toán 3/7/8) have:
 *   1. At least one kind:'connect' question with an SVG figure.
 *   2. At least one summary.links cross-lesson bridge.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const COURSES = [
  { grade: 6, subject: 'biology', expected: 3 },
  { grade: 7, subject: 'biology', expected: 10 },
  { grade: 8, subject: 'biology', expected: 12 },
  { grade: 9, subject: 'biology', expected: 1 },
  { grade: 7, subject: 'physics', expected: 10 },
  { grade: 7, subject: 'chemistry', expected: 9 },
  { grade: 8, subject: 'physics', expected: 4 },
  { grade: 8, subject: 'chemistry', expected: 3 },
  { grade: 3, subject: 'math', expected: 16 },
  { grade: 7, subject: 'math', expected: 19 },
  { grade: 8, subject: 'math', expected: 13 }
];

test('all 100 lessons across standardized courses have visual connect SVG bridges and summary.links', () => {
  const { KL } = load({ lessons: true });
  let total = 0;

  for (const c of COURSES) {
    const lessons = KL.manifest.lessons
      .filter((m) => m.grade === c.grade && m.subject === c.subject)
      .map((m) => m.id);
    assert.equal(lessons.length, c.expected, `expected ${c.expected} lessons for grade ${c.grade} ${c.subject}`);
    total += lessons.length;

    for (const id of lessons) {
      const st = KL.lessons[id].steps;
      const allQs = st.why.blocks.filter((b) => b.question).map((b) => b.question)
        .concat(st.practice.questions, st.apply.questions);
      const connectWithFig = allQs.filter((q) => q.kind === 'connect' && q.figure && q.figure.svg && q.figure.svg.includes('<svg'));
      assert.ok(connectWithFig.length >= 1, `${id} missing a kind:'connect' question with an SVG figure`);
      assert.ok((st.summary.links || []).length >= 1, `${id} missing summary.links`);
    }
  }

  assert.equal(total, 100);
});
