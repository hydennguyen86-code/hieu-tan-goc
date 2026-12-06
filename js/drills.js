/* Skill drill sets (drills/toan7-skills.js) shown through the existing review page (js/semester-review.js).
 * Each set becomes one KL.semesterExams entry: id 'luyen-<set id>', its grade, one part per level
 * (Nhận biết / Vận dụng / Tìm lỗi). Every question keeps `review` (the lesson to look back at), which the review
 * page turns into a "Xem lại bài" link after grading. The subject page lists the sets of a course (KL.drillSets[course]).
 * No new storage: like the semester review, a drill is graded on the spot and can be redone at will.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  KL.semesterExams = KL.semesterExams || {};
  KL.drillSets = KL.drillSets || {};

  var COURSE_GRADE = { toan7: 7, sinhhoc7: 7 };

  /** Register the sets of one course. Returns the exam ids, in order. */
  function register(course, sets) {
    var grade = COURSE_GRADE[course];
    var ids = (sets || []).map(function (set) {
      var id = 'luyen-' + set.id;
      KL.semesterExams[id] = {
        id: id, grade: grade, drill: true, course: course,
        title: set.title,
        entry: { vi: 'Luyện bộ này', en: 'Practise this set' },
        intro: [set.goal, { vi: 'Làm hết rồi bấm "Nộp bài" để xem đáp án và lời giải từng câu. Làm lại bao nhiêu lần cũng được.',
          en: 'Answer everything, then press "Submit" to see the answer and the explanation for each question. Redo it as often as you like.' }],
        groups: set.levels.map(function (lv) {
          return { title: lv.title, items: set.questions.filter(function (q) { return q.level === lv.key; }).map(function (q) { return { review: q.review, question: q }; }) };
        }),
        written: []
      };
      return id;
    });
    KL.drillSets[course] = ids;
    return ids;
  }

  KL.drills = { register: register };
  if (KL.toan7Drills) register('toan7', KL.toan7Drills);
  if (KL.sinhhoc7Drills) register('sinhhoc7', KL.sinhhoc7Drills);
})(typeof window === 'undefined' ? globalThis : window);
