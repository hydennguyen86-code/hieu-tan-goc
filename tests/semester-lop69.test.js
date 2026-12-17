'use strict';
/* Đề ôn học kỳ 1 lớp 6 và lớp 9: Toán 6 (math6), Toán 9 (math9) (LO-39), KHTN 6 (science6), KHTN 9 (science9) (LO-40). Gemini Neon soạn, Claude kiểm. */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
['js/quick-gold.js', 'js/courses.js', 'js/components.js', 'js/semester-math7.js', 'js/semester-toan6.js', 'js/semester-toan9.js', 'js/semester-khtn6.js', 'js/semester-khtn9.js'].forEach(run);
const items = (e) => (typeof e.groups === 'function' ? e.groups() : e.groups).flatMap((g) => g.items);
const right = (e, n) => items(e)[n - 1].question.options.find((o) => o.correct).text.vi;
const HK2 = { 6: /^m6-(fractions|fraction-ops|decimals|percent|lines|angles|data|chance)$/, 9: /^m9-(parabola|quadratic|vieta|quadratic-problems|frequency|sample-space|inscribed-angles|circum-incircle|cyclic-quad|regular-polygons|cylinder-cone|sphere)$/ };

for (const [key, course, grade] of [['math6', 'toan6', 6], ['math9', 'toan9', 9]]) {
  test(key + ': 24 câu + 3 tự luận, gắn vào trang ' + course + ', mỗi câu xem lại một bài HK1 cùng lớp', () => {
    const e = KL.semesterExams[key];
    assert.equal(e.id, key); assert.equal(e.grade, grade);
    assert.equal(KL.courses.get(course).exam, key);
    assert.equal(items(e).length, 24); assert.equal(e.written.length, 3);
    const ids = new Set();
    items(e).forEach(({ review, question: q }) => {
      assert.equal(KL.nodes[review].grade, grade, q.id);
      assert.doesNotMatch(review, HK2[grade], q.id + ' reviews a semester 2 lesson');
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
      assert.ok(!ids.has(q.id)); ids.add(q.id);
    });
  });
}

test('math6: đáp số tính lại được', () => {
  const e = KL.semesterExams.math6;
  assert.match(right(e, 3), new RegExp('^' + 35 * 24));
  assert.match(right(e, 12), new RegExp('^' + 60 + ' phút'));   // BCNN(15, 20)
  assert.match(right(e, 16), new RegExp('^−' + (12 - 7) + '$'));
  assert.match(right(e, 18), new RegExp('−' + (11 + 5) / 2));
  assert.match(right(e, 20), new RegExp('^' + 12 * 5 + ' cm²'));
  assert.match(right(e, 21), new RegExp('^' + 10 * 6 / 2 + ' cm²'));
  assert.match(right(e, 24), new RegExp('^' + (14 + 10) * 6 / 2 + ' m²'));
  assert.match(e.written[0].solution.vi, new RegExp('−' + String(-(-25 * 100 + 500)).replace(/(\d)(\d{3})$/, '$1 $2')));
  assert.match(e.written[1].solution.vi, /\*\*24\*\*/);
});

test('math9: đáp số tính lại được', () => {
  const e = KL.semesterExams.math9;
  assert.match(right(e, 3), /\(3; −1\)/);
  assert.match(right(e, 5), new RegExp('^' + (75 - 45) + ' nghìn'));
  assert.match(right(e, 10), new RegExp('^' + Math.floor((100 - 25) / 12) + ' quyển'));
  assert.match(right(e, 19), new RegExp('^' + 10 * 0.5 + ' cm'));
  assert.match(right(e, 20), new RegExp('^' + 6 * 0.5 + ' m'));
  assert.match(right(e, 22), new RegExp('^' + Math.PI * 36 * 60 / 360 / Math.PI + 'π'));
  assert.match(e.written[0].solution.vi, /\*\*300 chiếc\*\*.*\*\*200 chiếc\*\*/);
  assert.match(e.written[2].solution.vi, /5√3 cm/);
});

test('science6, science9: gắn vào cả ba phân môn, câu đúng một đáp án, xem lại bài HK1 cùng lớp', () => {
  for (const [key, grade, courses] of [['science6', 6, ['vatly6', 'hoahoc6', 'sinhhoc6']], ['science9', 9, ['vatly9', 'hoahoc9', 'sinhhoc9']]]) {
    const e = KL.semesterExams[key];
    assert.equal(e.id, key); assert.equal(e.grade, grade); assert.equal(e.written.length, 3);
    courses.forEach((c) => assert.equal(KL.courses.get(c).exam, key, c));
    items(e).forEach(({ review, question: q }) => {
      assert.equal(KL.nodes[review].grade, grade, q.id);
      assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    });
  }
  assert.equal(items(KL.semesterExams.science6).length, 24);
  const g9 = typeof KL.semesterExams.science9.groups === 'function' ? KL.semesterExams.science9.groups() : KL.semesterExams.science9.groups;
  assert.equal(JSON.stringify(g9.map((g) => [g.items.length, !!g.optional])), '[[16,false],[4,true],[4,true]]');   // Vật lí bắt buộc; Hoá, Sinh tuỳ chọn
});

test('science6, science9: đáp số tính lại được', () => {
  const s6 = KL.semesterExams.science6, s9 = KL.semesterExams.science9;
  assert.match(right(s6, 4), new RegExp('^' + 10 * 40 + ' lần'));
  assert.match(right(s6, 19), new RegExp('^' + 2 ** 3 + ' tế bào'));
  assert.match(s6.written[2].solution.vi, new RegExp('\\*\\*' + 2 ** 4 + ' tế bào'));
  assert.match(right(s9, 2), new RegExp('^' + String(100 * 10 * 10 / 2).replace(/(\d)(\d{3})$/, '$1 $2') + ' J'));
  assert.match(right(s9, 4), new RegExp('^' + 80 * 5 / 10 + ' W'));
  assert.match(right(s9, 11), new RegExp('^' + 48 / 4 + ' cm'));
  assert.match(right(s9, 12), new RegExp('^' + String(9 / (6 + 12)).replace('.', ',') + ' A'));
  assert.match(right(s9, 14), new RegExp('^' + String(0.8 * 15 / 10).replace('.', ',') + ' kWh'));
  assert.match(s9.written[2].solution.vi, new RegExp(String(1.32 * 2 * 30 * 2500).replace(/(\d)(\d{3})$/, '$1 $2') + ' đồng'));
});
