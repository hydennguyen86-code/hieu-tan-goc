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

  var COURSE_GRADE = { toan3: 3, tnxh3: 3, toan7: 7, sinhhoc7: 7, hoahoc7: 7, vatly7: 7, toan8: 8, hoahoc8: 8, vatly8: 8, sinhhoc8: 8, toan9: 9, toan6: 6, sinhhoc6: 6, vatly6: 6, hoahoc6: 6, sinhhoc9: 9, vatly9: 9, hoahoc9: 9, toan4: 4, toan5: 5, khoahoc4: 4, khoahoc5: 5, toan1: 1, tnxh1: 1, toan2: 2, tnxh2: 2 };

  var COURSE_FILES = {};
  var REGISTERED_GLOBALS = {};

  function addToCourse(course, id) {
    var list = KL.drillSets[course] || (KL.drillSets[course] = []);
    if (list.indexOf(id) < 0) list.push(id);
  }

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
      addToCourse(course, id);
      return id;
    });
    return ids;
  }

  /** B6: register lightweight metadata stubs so Subject pages list all drill sets without loading 1 MB of drills/*.js at boot. */
  function registerMeta(sets, courseFiles) {
    if (courseFiles && typeof courseFiles === 'object') {
      Object.keys(courseFiles).forEach(function (c) { COURSE_FILES[c] = courseFiles[c].slice(); });
    }
    (sets || []).forEach(function (m) {
      if (!m || !m.id || !m.course) return;
      if (!KL.semesterExams[m.id]) {
        KL.semesterExams[m.id] = {
          id: m.id, grade: m.grade || COURSE_GRADE[m.course], drill: true, course: m.course,
          title: m.title, groups: [], written: [], games: [], _meta: true
        };
      }
      addToCourse(m.course, m.id);
    });
  }

  function isLoaded(id) {
    var ex = KL.semesterExams && KL.semesterExams[id];
    return !!(ex && !ex._meta);
  }
  function isCourseLoaded(course) {
    var ids = KL.drillSets && KL.drillSets[course];
    if (!ids || !ids.length) return true;
    return ids.every(isLoaded);
  }
  function courseFiles(course) {
    return course ? (COURSE_FILES[course] || []).slice() : COURSE_FILES;
  }

  function syncGlobals() {
    var pairs = [
      ['toan7Drills', 'toan7'],
      ['sinhhoc7Drills', 'sinhhoc7'],
      ['toan3SkillDrills', 'toan3'],
      ['toan7SkillDrills', 'toan7'],
      ['toan7ReviewDrills', 'toan7'],
      ['hoahoc7ReviewDrills', 'hoahoc7'],
      ['vatly7ReviewDrills', 'vatly7'],
      ['tnxh3ReviewDrills', 'tnxh3'],
      ['toan8Algebra1Drills', 'toan8'],
      ['toan8Geometry1Drills', 'toan8'],
      ['toan8AlgebraDrills', 'toan8'],
      ['toan8HinhXacSuatDrills', 'toan8'],
      ['toan8BaiMoiDrills', 'toan8'],
      ['hoa8Drills', 'hoahoc8'],
      ['vatly8Drills', 'vatly8'],
      ['sinh8CoTheDrills', 'sinhhoc8'],
      ['sinh8MoiTruongDrills', 'sinhhoc8'],
      ['toan1OnTapDrills', 'toan1'],
      ['toan2OnTapDrills', 'toan2'],
      ['tnxh1OnTapDrills', 'tnxh1'],
      ['tnxh2OnTapDrills', 'tnxh2'],
      ['toan4OnTapDrills', 'toan4'],
      ['toan5OnTapDrills', 'toan5'],
      ['khoahoc4OnTapDrills', 'khoahoc4'],
      ['khoahoc5OnTapDrills', 'khoahoc5'],
      ['sinh9OnTapDrills', 'sinhhoc9'],
      ['vatly9OnTapDrills', 'vatly9'],
      ['hoa9OnTapDrills', 'hoahoc9'],
      ['sinh6OnTapDrills', 'sinhhoc6'],
      ['vatly6OnTapDrills', 'vatly6'],
      ['hoa6OnTapDrills', 'hoahoc6'],
      ['toan6HocKi1Drills', 'toan6'],
      ['toan6HocKi2Drills', 'toan6'],
      ['toan9HocKi1Drills', 'toan9'],
      ['toan9HocKi2Drills', 'toan9'],
      ['sinh7DoiSongDrills', 'sinhhoc7'],
      ['toan3BoSungDrills', 'toan3'],
      ['toan7BoSungDrills', 'toan7'],
      ['sinh7BoSungDrills', 'sinhhoc7'],
      ['tnxh3BoSung1Drills', 'tnxh3'],
      ['tnxh3BoSung2Drills', 'tnxh3'],
      ['tnxh3BoSung3Drills', 'tnxh3'],
      ['toan3UngDung1Drills', 'toan3'],
      ['toan3UngDung2Drills', 'toan3'],
      ['toan3UngDung3Drills', 'toan3'],
      ['toan7UngDung1Drills', 'toan7'],
      ['toan7UngDung2Drills', 'toan7'],
      ['toan7UngDung3Drills', 'toan7'],
      ['vatly7UngDung1Drills', 'vatly7'],
      ['vatly7UngDung2Drills', 'vatly7'],
      ['hoahoc7UngDung1Drills', 'hoahoc7'],
      ['sinhhoc7UngDung1Drills', 'sinhhoc7'],
      ['sinhhoc7UngDung2Drills', 'sinhhoc7'],
      ['sinhhoc7UngDung3Drills', 'sinhhoc7'],
      ['tnxh3UngDung1Drills', 'tnxh3'],
      ['tnxh3UngDung2Drills', 'tnxh3'],
      ['tnxh3UngDung3Drills', 'tnxh3'],
      ['tnxh3UngDung4Drills', 'tnxh3'],
      ['tnxh3UngDung5Drills', 'tnxh3'],
      ['toan4UngDung1Drills', 'toan4'],
      ['khoahoc4UngDung1Drills', 'khoahoc4'],
      ['toan5UngDung1Drills', 'toan5'],
      ['khoahoc5UngDung1Drills', 'khoahoc5'],
      ['toan6UngDung1Drills', 'toan6'],
      ['toan6UngDung2Drills', 'toan6'],
      ['vatly6UngDung1Drills', 'vatly6'],
      ['vatly6UngDung2Drills', 'vatly6'],
      ['hoahoc6UngDung1Drills', 'hoahoc6'],
      ['sinhhoc6UngDung1Drills', 'sinhhoc6'],
      ['sinhhoc6UngDung2Drills', 'sinhhoc6'],
      ['toan8UngDung1Drills', 'toan8'],
      ['toan8UngDung2Drills', 'toan8'],
      ['toan8UngDung3Drills', 'toan8'],
      ['toan8UngDung4Drills', 'toan8'],
      ['toan2UngDung1Drills', 'toan2'],
      ['tnxh2UngDung1Drills', 'tnxh2'],
      ['toan3HaiBuoc1Drills', 'toan3'],
      ['toan7HaiBuoc1Drills', 'toan7'],
      ['toan3HaiBuoc2Drills', 'toan3'],
      ['toan7HaiBuoc2Drills', 'toan7'],
      ['vatly7HaiBuoc1Drills', 'vatly7'],
      ['sinhhoc7HaiBuoc1Drills', 'sinhhoc7'],
      ['hoahoc7HaiBuoc1Drills', 'hoahoc7'],
      ['vatly7HaiBuoc2Drills', 'vatly7'],
      ['tnxh3HaiBuoc1Drills', 'tnxh3'],
      ['tnxh3HaiBuoc2Drills', 'tnxh3'],
      ['sinhhoc7HaiBuoc2Drills', 'sinhhoc7'],
      ['tnxh3HaiBuoc3Drills', 'tnxh3'],
      ['toan3HaiBuoc3Drills', 'toan3'],
      ['toan7HaiBuoc3Drills', 'toan7'],
      ['toan4HaiBuoc1Drills', 'toan4'],
      ['khoahoc4HaiBuoc1Drills', 'khoahoc4'],
      ['toan5HaiBuoc1Drills', 'toan5'],
      ['khoahoc5HaiBuoc1Drills', 'khoahoc5'],
      ['toan6HaiBuoc1Drills', 'toan6'],
      ['toan6HaiBuoc2Drills', 'toan6'],
      ['sinhhoc6HaiBuoc1Drills', 'sinhhoc6'],
      ['hoahoc6HaiBuoc1Drills', 'hoahoc6'],
      ['vatly6HaiBuoc1Drills', 'vatly6'],
      ['toan8HaiBuoc1Drills', 'toan8'],
      ['toan8HaiBuoc2Drills', 'toan8'],
      ['toan8HaiBuoc3Drills', 'toan8'],
      ['toan8HaiBuoc4Drills', 'toan8'],
      ['toan2HaiBuoc1Drills', 'toan2'],
      ['tnxh2HaiBuoc1Drills', 'tnxh2'],
      ['toan1UngDung1Drills', 'toan1'],
      ['tnxh1UngDung1Drills', 'tnxh1'],
      ['toan3KetHop1Drills', 'toan3'],
      ['toan7KetHop1Drills', 'toan7'],
      ['toan3KetHop2Drills', 'toan3'],
      ['toan7KetHop2Drills', 'toan7'],
      ['toan3KetHop3Drills', 'toan3'],
      ['toan7KetHop3Drills', 'toan7'],
      ['tnxh3KetHop1Drills', 'tnxh3'],
      ['vatly7KetHop1Drills', 'vatly7'],
      ['tnxh3KetHop2Drills', 'tnxh3'],
      ['hoahoc7KetHop1Drills', 'hoahoc7'],
      ['vatly7KetHop2Drills', 'vatly7'],
      ['tnxh3KetHop3Drills', 'tnxh3'],
      ['sinhhoc7KetHop1Drills', 'sinhhoc7'],
      ['sinhhoc7KetHop2Drills', 'sinhhoc7'],
      ['tnxh3KetHop4Drills', 'tnxh3'],
      ['vatly7KetHop3Drills', 'vatly7'],
      ['toan4KetHop1Drills', 'toan4'],
      ['khoahoc4KetHop1Drills', 'khoahoc4'],
      ['toan5KetHop1Drills', 'toan5'],
      ['khoahoc5KetHop1Drills', 'khoahoc5'],
      ['toan6KetHop1Drills', 'toan6'],
      ['toan6KetHop2Drills', 'toan6'],
      ['hoahoc6KetHop1Drills', 'hoahoc6'],
      ['vatly6KetHop1Drills', 'vatly6'],
      ['sinhhoc6KetHop1Drills', 'sinhhoc6'],
      ['toan8KetHop1Drills', 'toan8'],
      ['toan8KetHop2Drills', 'toan8'],
      ['toan2KetHop1Drills', 'toan2'],
      ['tnxh2KetHop1Drills', 'tnxh2'],
      ['toan1UngDung2Drills', 'toan1'],
      ['tnxh1UngDung2Drills', 'tnxh1'],
      ['toan3UocLuong1Drills', 'toan3'],
      ['toan3UocLuong2Drills', 'toan3'],
      ['toan7UocLuong1Drills', 'toan7'],
      ['toan7UocLuong2Drills', 'toan7'],
      ['tnxh3UocLuong1Drills', 'tnxh3'],
      ['vatly7UocLuong1Drills', 'vatly7'],
      ['tnxh3UocLuong2Drills', 'tnxh3'],
      ['hoahoc7UocLuong1Drills', 'hoahoc7'],
      ['vatly7UocLuong2Drills', 'vatly7'],
      ['tnxh3UocLuong3Drills', 'tnxh3'],
      ['sinhhoc7UocLuong1Drills', 'sinhhoc7'],
      ['sinhhoc7UocLuong2Drills', 'sinhhoc7'],
      ['tnxh3UocLuong4Drills', 'tnxh3'],
      ['toan4UocLuong1Drills', 'toan4'],
      ['vatly7UocLuong3Drills', 'vatly7'],
      ['khoahoc4UocLuong1Drills', 'khoahoc4'],
      ['toan5UocLuong1Drills', 'toan5'],
      ['khoahoc5UocLuong1Drills', 'khoahoc5'],
      ['toan6UocLuong1Drills', 'toan6'],
      ['toan6UocLuong2Drills', 'toan6'],
      ['hoahoc6UocLuong1Drills', 'hoahoc6'],
      ['vatly6UocLuong1Drills', 'vatly6'],
      ['sinhhoc6UocLuong1Drills', 'sinhhoc6'],
      ['toan8UocLuong1Drills', 'toan8'],
      ['toan8UocLuong2Drills', 'toan8'],
      ['toan2UocLuong1Drills', 'toan2'],
      ['tnxh2UocLuong1Drills', 'tnxh2'],
      ['toan1UocLuong1Drills', 'toan1'],
      ['tnxh1UocLuong1Drills', 'tnxh1'],
      ['toan3TimLoi1Drills', 'toan3'],
      ['toan3TimLoi2Drills', 'toan3'],
      ['toan7TimLoi1Drills', 'toan7'],
      ['toan7TimLoi2Drills', 'toan7'],
      ['tnxh3TimLoi1Drills', 'tnxh3'],
      ['tnxh3TimLoi2Drills', 'tnxh3'],
      ['tnxh3TimLoi3Drills', 'tnxh3'],
      ['tnxh3TimLoi4Drills', 'tnxh3'],
      ['vatly7TimLoi1Drills', 'vatly7'],
      ['hoahoc7TimLoi1Drills', 'hoahoc7'],
      ['vatly7TimLoi2Drills', 'vatly7'],
      ['vatly7TimLoi3Drills', 'vatly7'],
      ['sinhhoc7TimLoi1Drills', 'sinhhoc7'],
      ['sinhhoc7TimLoi2Drills', 'sinhhoc7'],
      ['toan4TimLoi1Drills', 'toan4'],
      ['toan4TimLoi2Drills', 'toan4'],
      ['toan4TimLoi3Drills', 'toan4'],
      ['toan4TimLoi4Drills', 'toan4'],
      ['khoahoc4TimLoi1Drills', 'khoahoc4'],
      ['khoahoc4TimLoi2Drills', 'khoahoc4'],
      ['khoahoc4TimLoi3Drills', 'khoahoc4'],
      ['toan5TimLoi1Drills', 'toan5'],
      ['toan5TimLoi2Drills', 'toan5'],
      ['toan5TimLoi3Drills', 'toan5'],
      ['toan5TimLoi4Drills', 'toan5'],
      ['toan5TimLoi5Drills', 'toan5'],
      ['khoahoc5TimLoi1Drills', 'khoahoc5'],
      ['khoahoc5TimLoi2Drills', 'khoahoc5'],
      ['khoahoc5TimLoi3Drills', 'khoahoc5'],
      ['khoahoc5TimLoi4Drills', 'khoahoc5'],
      ['toan6TimLoi1Drills', 'toan6'],
      ['toan6TimLoi2Drills', 'toan6'],
      ['hoahoc6TimLoi1Drills', 'hoahoc6'],
      ['vatly6TimLoi1Drills', 'vatly6'],
      ['sinhhoc6TimLoi1Drills', 'sinhhoc6'],
      ['toan8TimLoi1Drills', 'toan8'],
      ['toan8TimLoi2Drills', 'toan8'],
      ['toan2TimLoi1Drills', 'toan2'],
      ['toan2TimLoi2Drills', 'toan2'],
      ['toan2TimLoi3Drills', 'toan2'],
      ['toan2TimLoi4Drills', 'toan2'],
      ['toan2TimLoi5Drills', 'toan2'],
      ['tnxh2TimLoi1Drills', 'tnxh2'],
      ['toan1TimLoi1Drills', 'toan1'],
      ['tnxh1TimLoi1Drills', 'tnxh1'],
      ['toan2BaiMoi1Drills', 'toan2'],
      ['tnxh2BaiMoi1Drills', 'tnxh2'],
      ['toan1BaiMoi1Drills', 'toan1'],
      ['tnxh1BaiMoi1Drills', 'tnxh1'],
      ['toan2BaiMoi2Drills', 'toan2'],
      ['tnxh2BaiMoi2Drills', 'tnxh2'],
      ['toan1BaiMoi2Drills', 'toan1'],
      ['tnxh1BaiMoi2Drills', 'tnxh1'],
      ['toan1BaiMoi3Drills', 'toan1'],
      ['tnxh1BaiMoi3Drills', 'tnxh1'],
      ['toan1BaiMoi4Drills', 'toan1'],
      ['tnxh1BaiMoi4Drills', 'tnxh1'],
      ['toan1BaiMoi5Drills', 'toan1'],
      ['toan1BaiMoi6Drills', 'toan1'],
      ['toan1BaiMoi7Drills', 'toan1'],
      ['toan1BaiMoi8Drills', 'toan1'],
      ['tnxh1BaiMoi5Drills', 'tnxh1'],
      ['tnxh1BaiMoi6Drills', 'tnxh1'],
      ['tnxh1BaiMoi7Drills', 'tnxh1'],
      ['tnxh1BaiMoi8Drills', 'tnxh1'],
      ['tnxh1BaiMoi9Drills', 'tnxh1'],
      ['tnxh1BaiMoi10Drills', 'tnxh1'],
      ['tnxh1BaiMoi11Drills', 'tnxh1'],
      ['tnxh1BaiMoi12Drills', 'tnxh1'],
      ['tnxh1BaiMoi13Drills', 'tnxh1'],
      ['tnxh1BaiMoi14Drills', 'tnxh1'],
      ['tnxh1BaiMoi15Drills', 'tnxh1'],
      ['tnxh1BaiMoi16Drills', 'tnxh1'],
      ['tnxh1BaiMoi17Drills', 'tnxh1'],
      ['toan1BaiMoi9Drills', 'toan1'],
      ['toan1BaiMoi10Drills', 'toan1'],
      ['toan1BaiMoi11Drills', 'toan1'],
      ['toan1BaiMoi12Drills', 'toan1'],
      ['toan1BaiMoi13Drills', 'toan1'],
      ['toan1BaiMoi14Drills', 'toan1'],
      ['toan1BaiMoi15Drills', 'toan1'],
      ['toan1BaiMoi16Drills', 'toan1'],
      ['toan1BaiMoi17Drills', 'toan1'],
      ['toan1BaiMoi18Drills', 'toan1'],
      ['toan1BaiMoi19Drills', 'toan1'],
      ['toan1BaiMoi20Drills', 'toan1'],
      ['toan2BaiMoi3Drills', 'toan2'],
      ['tnxh2BaiMoi3Drills', 'tnxh2'],
      ['toan2BaiMoi4Drills', 'toan2'],
      ['tnxh2BaiMoi4Drills', 'tnxh2'],
      ['toan2BaiMoi5Drills', 'toan2'],
      ['tnxh2BaiMoi5Drills', 'tnxh2'],
      ['toan2BaiMoi6Drills', 'toan2'],
      ['tnxh2BaiMoi6Drills', 'tnxh2'],
      ['toan2BaiMoi7Drills', 'toan2'],
      ['toan4BaiMoi1Drills', 'toan4'],
      ['khoahoc4BaiMoi1Drills', 'khoahoc4'],
      ['toan5BaiMoi1Drills', 'toan5'],
      ['toan5BaiMoi2Drills', 'toan5'],
      ['khoahoc5BaiMoi1Drills', 'khoahoc5'],
      ['toan4BaiMoi2Drills', 'toan4'],
      ['khoahoc4BaiMoi2Drills', 'khoahoc4'],
      ['toan5BaiMoi3Drills', 'toan5'],
      ['khoahoc5BaiMoi2Drills', 'khoahoc5'],
      ['toan4BaiMoi3Drills', 'toan4'],
      ['khoahoc4BaiMoi3Drills', 'khoahoc4'],
      ['toan4BaiMoi4Drills', 'toan4'],
      ['toan5BaiMoi4Drills', 'toan5'],
      ['khoahoc5BaiMoi3Drills', 'khoahoc5'],
      ['toan5BaiMoi5Drills', 'toan5'],
      ['khoahoc5BaiMoi4Drills', 'khoahoc5'],
      ['toan4BaiMoi5Drills', 'toan4'],
      ['khoahoc4BaiMoi4Drills', 'khoahoc4'],
      ['toan4BaiMoi6Drills', 'toan4'],
      ['toan5BaiMoi6Drills', 'toan5'],
      ['khoahoc5BaiMoi5Drills', 'khoahoc5'],
      ['toan4BaiMoi7Drills', 'toan4'],
      ['toan5BaiMoi7Drills', 'toan5'],
      ['khoahoc4BaiMoi5Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi6Drills', 'khoahoc5'],
      ['toan4BaiMoi8Drills', 'toan4'],
      ['toan5BaiMoi8Drills', 'toan5'],
      ['khoahoc4BaiMoi6Drills', 'khoahoc4'],
      ['toan4BaiMoi9Drills', 'toan4'],
      ['toan5BaiMoi9Drills', 'toan5'],
      ['toan4BaiMoi10Drills', 'toan4'],
      ['toan5BaiMoi10Drills', 'toan5'],
      ['khoahoc4BaiMoi7Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi7Drills', 'khoahoc5'],
      ['toan4BaiMoi11Drills', 'toan4'],
      ['toan5BaiMoi11Drills', 'toan5'],
      ['khoahoc4BaiMoi8Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi8Drills', 'khoahoc5'],
      ['toan4BaiMoi12Drills', 'toan4'],
      ['toan5BaiMoi12Drills', 'toan5'],
      ['khoahoc4BaiMoi9Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi9Drills', 'khoahoc5'],
      ['toan4BaiMoi13Drills', 'toan4'],
      ['toan5BaiMoi13Drills', 'toan5'],
      ['khoahoc4BaiMoi10Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi10Drills', 'khoahoc5'],
      ['toan4BaiMoi14Drills', 'toan4'],
      ['toan5BaiMoi14Drills', 'toan5'],
      ['khoahoc4BaiMoi11Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi11Drills', 'khoahoc5'],
      ['toan4BaiMoi15Drills', 'toan4'],
      ['toan5BaiMoi15Drills', 'toan5'],
      ['khoahoc4BaiMoi12Drills', 'khoahoc4'],
      ['khoahoc5BaiMoi12Drills', 'khoahoc5'],
      ['toan4BaiMoi16Drills', 'toan4'],
      ['toan5BaiMoi16Drills', 'toan5'],
      ['khoahoc5BaiMoi13Drills', 'khoahoc5'],
      ['toan4BaiMoi17Drills', 'toan4'],
      ['toan5BaiMoi17Drills', 'toan5'],
      ['khoahoc5BaiMoi14Drills', 'khoahoc5'],
      ['toan4BaiMoi18Drills', 'toan4'],
      ['toan5BaiMoi18Drills', 'toan5'],
      ['khoahoc5BaiMoi15Drills', 'khoahoc5'],
      ['toan2BaiMoi8Drills', 'toan2'],
      ['toan2BaiMoi9Drills', 'toan2'],
      ['toan2BaiMoi10Drills', 'toan2'],
      ['toan2BaiMoi11Drills', 'toan2'],
      ['tnxh2BaiMoi7Drills', 'tnxh2'],
      ['tnxh2BaiMoi8Drills', 'tnxh2'],
      ['tnxh2BaiMoi9Drills', 'tnxh2'],
      ['tnxh2BaiMoi10Drills', 'tnxh2'],
      ['tnxh2TimLoi2Drills', 'tnxh2'],
      ['tnxh2TimLoi3Drills', 'tnxh2'],
      ['tnxh2TimLoi4Drills', 'tnxh2']
    ];
    pairs.forEach(function (pair) {
      var key = pair[0], course = pair[1], arr = KL[key];
      if (!Array.isArray(arr) || !arr.length) return;
      var prevLen = REGISTERED_GLOBALS[key] || 0;
      if (arr.length > prevLen) {
        register(course, arr);
        REGISTERED_GLOBALS[key] = arr.length;
      }
    });
  }

  KL.drills = {
    register: register,
    registerMeta: registerMeta,
    isLoaded: isLoaded,
    isCourseLoaded: isCourseLoaded,
    courseFiles: courseFiles,
    syncGlobals: syncGlobals
  };
  if (KL.drillIndexData) registerMeta(KL.drillIndexData.sets, KL.drillIndexData.courseFiles);
  syncGlobals();
})(typeof window === 'undefined' ? globalThis : window);
