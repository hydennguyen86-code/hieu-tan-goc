/* Đề ôn học kỳ 1 lớp 3 (js/semester-toan3.js, js/semester-tnxh3.js): Gemini soạn (LO-34), Claude kiểm.
 * Kiểm: id riêng, gắn vào trang môn (course.exam), 20 câu, đúng một đáp án đúng, link "Xem lại bài" trỏ bài HK1 lớp 3,
 * và tính lại đáp án các câu Toán. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
['js/quick-gold.js', 'js/courses.js', 'js/components.js', 'js/semester-math7.js', 'js/semester-toan3.js', 'js/semester-tnxh3.js', 'js/semester-review.js'].forEach(run);
const HK2 = /^(m3-(numbers|ops|muldiv|perimeter|money|clock|roman|data|chance)|s3-(plant|animal|use|digestion|circulation|nervous|harmful|directions|climate|landforms|day))/;

for (const [key, course] of [['math3', 'toan3'], ['tnxh3', 'tnxh3']]) {
  test(key + ': 20 câu, gắn vào trang ' + course + ', link xem lại là bài HK1 lớp 3', () => {
    const e = KL.semesterExams[key];
    assert.ok(e, key);
    assert.equal(e.grade, 3);
    assert.equal(KL.courses.get(course).exam, e.id);
    assert.equal(Object.values(KL.semesterExams).filter((x) => (x.id || '') === e.id).length, 1, 'id is unique');
    const items = e.groups.flatMap((g) => g.items);
    assert.equal(items.length, 20);
    for (const it of items) {
      const q = it.question;
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
      assert.ok(KL.nodes[it.review] && KL.nodes[it.review].grade === 3, q.id + ' review ' + it.review);
      assert.ok(!HK2.test(it.review), q.id + ' links a semester-2 lesson ' + it.review);
    }
    assert.ok(items.filter((it) => it.question.figure).length >= 6, 'picture-first: at least 6 figures');
  });
}

test('math3: đáp án đúng tính lại được', () => {
  const right = (id) => KL.semesterExams.math3.groups.flatMap((g) => g.items).find((it) => it.question.id === id).question.options.find((o) => o.correct).text.vi;
  assert.equal(right('m3-p1-1'), String(240 + 125));
  assert.equal(right('m3-p1-2'), String(42 / 6));
  assert.equal(right('m3-p2-3'), String(9 * 6));
  assert.equal(right('m3-p4-2'), String(124 * 3));
  assert.equal(right('m3-p4-4'), String((36 - 12) / 4));
  assert.match(right('m3-p4-5'), new RegExp('^' + (25 + 25 * 2) + ' '));
  assert.match(right('m3-p5-2'), new RegExp('^' + (500 + 350) + ' g'));
  assert.match(right('m3-p5-3'), /^35 mm/);
});
