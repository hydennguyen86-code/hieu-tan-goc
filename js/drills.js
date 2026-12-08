/* Skill drill sets (drills/toan7-skills.js, drills/sinhhoc7-skills.js, drills/toan-ky-nang-them.js, drills/toan7-on-tap.js, drills/hoahoc7-on-tap.js, drills/vatly7-on-tap.js, drills/tnxh3-on-tap.js) shown through the existing review page (js/semester-review.js).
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

  var COURSE_GRADE = { toan3: 3, tnxh3: 3, toan7: 7, sinhhoc7: 7, hoahoc7: 7, vatly7: 7 };

  /** Register the sets of one course, after any already registered for it. Returns the new exam ids, in order. */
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
        written: [],
        games: set.games || []   // classify / order picture games, shown after the questions (js/semester-review.js)
      };
      return id;
    });
    KL.drillSets[course] = (KL.drillSets[course] || []).concat(ids);
    return ids;
  }

  KL.drills = { register: register };
  if (KL.toan7Drills) register('toan7', KL.toan7Drills);
  if (KL.sinhhoc7Drills) register('sinhhoc7', KL.sinhhoc7Drills);
  if (KL.toan3SkillDrills) register('toan3', KL.toan3SkillDrills);
  if (KL.toan7SkillDrills) register('toan7', KL.toan7SkillDrills);
  if (KL.toan7ReviewDrills) register('toan7', KL.toan7ReviewDrills);
  if (KL.hoahoc7ReviewDrills) register('hoahoc7', KL.hoahoc7ReviewDrills);
  if (KL.vatly7ReviewDrills) register('vatly7', KL.vatly7ReviewDrills);
  if (KL.tnxh3ReviewDrills) register('tnxh3', KL.tnxh3ReviewDrills);
})(typeof window === 'undefined' ? globalThis : window);
