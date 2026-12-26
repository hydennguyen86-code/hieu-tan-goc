/* Thi thử học kỳ 2, mỗi tháng một đề cho mỗi môn (docs/THI-THU-HK2.md).
 * Mở rộng đề ôn học kỳ (js/semester-review.js): dùng lại cách vẽ câu hỏi và lời giải, thêm
 *   - đồng hồ đếm giờ (lớp 3 khoảng 30 phút, lớp 7 khoảng 45 phút); hết giờ vẫn làm tiếp được, kết quả ghi "quá giờ";
 *   - điểm thang 10 (lớp 7: trắc nghiệm + tự luận tự chấm theo lời giải);
 *   - câu sai vào "Lỗi hay sai" (KL.guard.logMistake), luyện lại được như câu của bài học;
 *   - +1 Huy chương Vàng mỗi câu đúng, +5 khi nộp đề lần đầu (js/quick-gold.js);
 *   - đề tháng chưa tới thì khóa (bố mẹ mở sớm được ở trang Bố mẹ).
 * Đề "Ôn cuối năm" (final: true, ví dụ exams/toan3-hk2.js): ôn cả học kỳ 2, hiện thành một hàng riêng sau Tháng 5 (finals),
 *   mở cùng ngày với đề tháng của nó; forCourse vẫn chỉ trả 5 tháng.
 * Đề "Ôn giữa học kỳ 2" (final: 'mid', month: 3, ví dụ exams/toan3-ghk2.js): ôn nửa đầu học kỳ 2, cũng là hàng riêng (finals),
 *   xếp theo tháng nên đứng trước "Ôn cuối năm".
 * Dữ liệu đề: exams/<id>.js gọi KL.mockExams.register({...}) (xem cuối SPEC.md §22). Phần logic thuần ở trên chạy được trong Node (tests/mock-exams.test.js).
 * Lưu trong hồ sơ: profile.mock = { early: bool, exams: { <id>: { current: Attempt|null, attempts: [Attempt] } } }.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var VI_CHARS = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  function B(vi, en) { return { vi: vi, en: en }; }

  var YEAR = 2027;   // học kỳ 2 của năm học 2026–2027
  var MONTHS = [1, 2, 3, 4, 5];
  var BONUS = 5;     // Huy chương Vàng thưởng thêm khi nộp đề lần đầu
  var MAX_ATTEMPTS = 20;
  var LIMITS = {
    young: { mcq: [15, 20], written: [0, 0], options: [3, 4], minutes: 30 },   // lớp 3–5
    old: { mcq: [20, 25], written: [2, 3], options: [3, 5], minutes: 45 }      // lớp 6–9
  };
  /* Đề đã soạn (exams/<tên>.js). app.js và tests/helpers.js nạp đúng danh sách này. */
  var FILES = ['toan3-t1', 'tnxh3-t1', 'toan7-t1', 'khtn7-t1', 'toan3-t2', 'tnxh3-t2', 'toan7-t2', 'khtn7-t2',
    'toan3-t3', 'tnxh3-t3', 'toan7-t3', 'khtn7-t3', 'toan3-t4', 'tnxh3-t4', 'toan7-t4', 'khtn7-t4',
    'toan3-t5', 'tnxh3-t5', 'toan7-t5', 'khtn7-t5', 'toan3-hk2', 'toan7-hk2', 'khtn7-hk2', 'tnxh3-hk2', 'toan3-ghk2', 'tnxh3-ghk2', 'toan7-ghk2', 'khtn7-ghk2', 'toan8-hk2',
    'toan8-t1', 'toan8-t2', 'toan8-t3', 'toan8-t4', 'toan8-t5', 'toan8-ghk2', 'khtn8-ghk2', 'khtn8-hk2',
    'khtn8-t1', 'khtn8-t2', 'khtn8-t3', 'khtn8-t4', 'khtn8-t5', 'toan9-ghk2', 'toan9-hk2', 'toan6-ghk2', 'toan6-hk2', 'khtn6-ghk2', 'khtn6-hk2', 'khtn9-ghk2', 'khtn9-hk2',
    'toan6-t1', 'toan6-t2', 'toan6-t3', 'toan6-t4', 'toan6-t5', 'toan9-t1', 'toan9-t2', 'toan9-t3', 'toan9-t4', 'toan9-t5',
    'khtn6-t1', 'khtn6-t2', 'khtn6-t3', 'khtn6-t4', 'khtn6-t5', 'khtn9-t1', 'khtn9-t2', 'khtn9-t3', 'khtn9-t4', 'khtn9-t5'];

  /* Lịch chia chương theo tháng: theo thứ tự SGK Kết nối tri thức, gần đều số bài mỗi tháng (tháng 1 nhẹ hơn vì học kỳ 2
   * thường bắt đầu giữa tháng 1). Trường dạy nhanh hoặc chậm hơn thì sửa ở đây và ở docs/THI-THU-HK2.md. */
  var PLAN = {
    toan3: [
      B('Chủ đề 8 · Các số đến 10 000 (Bài 45–49)', 'Topic 8 · Numbers to 10,000 (Lessons 45–49)'),
      B('Chủ đề 9 · Chu vi, diện tích (Bài 50–53) và Chủ đề 10 · Cộng, trừ, nhân, chia trong phạm vi 10 000 (Bài 54–58)', 'Topic 9 · Perimeter and area (50–53) and Topic 10 · Operations within 10,000 (54–58)'),
      B('Chủ đề 11 · Các số đến 100 000 (Bài 59–62) và Chủ đề 12 · Cộng, trừ trong phạm vi 100 000 (Bài 63–65)', 'Topic 11 · Numbers to 100,000 (59–62) and Topic 12 · Adding and subtracting within 100,000 (63–65)'),
      B('Chủ đề 13 · Xem đồng hồ. Tháng – năm. Tiền Việt Nam (Bài 66–69) và Chủ đề 14 · Nhân, chia trong phạm vi 100 000 (Bài 70–72)', 'Topic 13 · Clocks, months and years, Vietnamese money (66–69) and Topic 14 · Multiplying and dividing within 100,000 (70–72)'),
      B('Chủ đề 15 · Thống kê, xác suất (Bài 73–75) và Chủ đề 16 · Ôn tập cuối năm (Bài 76–81)', 'Topic 15 · Data and chance (73–75) and Topic 16 · End-of-year review (76–81)')
    ],
    tnxh3: [
      B('Chủ đề 4 · Bộ phận của thực vật, chức năng của chúng và bộ phận của động vật (Bài 13–15)', 'Topic 4 · Parts of plants, what they do, and parts of animals (Lessons 13–15)'),
      B('Sử dụng hợp lí thực vật và động vật, ôn tập Chủ đề 4; Chủ đề 5 · Cơ quan tiêu hoá (Bài 16–19)', 'Using plants and animals wisely, Topic 4 review; Topic 5 · The digestive system (16–19)'),
      B('Chủ đề 5 · Cơ quan tuần hoàn, cơ quan thần kinh và cách chăm sóc (Bài 20–23)', 'Topic 5 · Circulatory and nervous systems and caring for them (20–23)'),
      B('Chất và hoạt động có hại cho sức khoẻ, ôn tập Chủ đề 5; Chủ đề 6 · Các phương, Trái Đất và các đới khí hậu (Bài 24–27)', 'Harmful substances and habits, Topic 5 review; Topic 6 · Directions, Earth and climate zones (24–27)'),
      B('Chủ đề 6 · Bề mặt Trái Đất; Mặt Trời, Trái Đất, Mặt Trăng; ôn tập (Bài 28–30)', 'Topic 6 · Earth’s surface; Sun, Earth and Moon; review (28–30)')
    ],
    toan7: [
      B('Chương VI · Tỉ lệ thức và đại lượng tỉ lệ (Bài 20–23)', 'Chapter VI · Proportions and proportional quantities (Lessons 20–23)'),
      B('Chương VII · Biểu thức đại số và đa thức một biến (Bài 24–28)', 'Chapter VII · Algebraic expressions and polynomials in one variable (24–28)'),
      B('Chương VIII · Biến cố và xác suất (Bài 29–30); Chương IX · Bài 31–32 (góc và cạnh đối diện, đường vuông góc và đường xiên)', 'Chapter VIII · Events and probability (29–30); Chapter IX · Lessons 31–32 (opposite angles and sides, perpendicular and oblique segments)'),
      B('Chương IX · Bài 33 (bất đẳng thức tam giác) và Bài 34–35', 'Chapter IX · Lesson 33 (triangle inequality) and Lessons 34–35'),
      B('Chương X · Một số hình khối trong thực tiễn (Bài 36–37) và ôn tập cuối năm', 'Chapter X · 3D shapes in everyday life (36–37) and end-of-year review')
    ],
    khtn7: [
      B('Chương VI · Từ (Bài 18–20); Chương VII · Trao đổi chất, quang hợp (Bài 21–22)', 'Chapter VI · Magnetism (Lessons 18–20); Chapter VII · Metabolism, photosynthesis (21–22)'),
      B('Chương VII · Quang hợp (tiếp), hô hấp tế bào (Bài 23–27)', 'Chapter VII · Photosynthesis (continued), cellular respiration (23–27)'),
      B('Chương VII · Trao đổi khí, nước và chất dinh dưỡng (Bài 28–32)', 'Chapter VII · Gas exchange, water and nutrients (28–32)'),
      B('Chương VIII · Cảm ứng ở sinh vật (Bài 33–35); Chương IX · Sinh trưởng và phát triển (Bài 36–37)', 'Chapter VIII · Responses in living things (33–35); Chapter IX · Growth and development (36–37)'),
      B('Chương IX (Bài 38); Chương X · Sinh sản ở sinh vật (Bài 39–42)', 'Chapter IX (38); Chapter X · Reproduction (39–42)')
    ],
    toan8: [
      B('Chương VI · Phân thức đại số (Bài 21–24)', 'Chapter VI · Algebraic fractions (Lessons 21–24)'),
      B('Chương VII · Phương trình bậc nhất và hàm số bậc nhất (Bài 25–29)', 'Chapter VII · Linear equations and linear functions (25–29)'),
      B('Chương VIII · Tính xác suất (Bài 30–32); Chương IX · Tam giác đồng dạng (Bài 33–34)', 'Chapter VIII · Probability (30–32); Chapter IX · Similar triangles (33–34)'),
      B('Chương IX · Định lí Pythagore, tam giác vuông đồng dạng, hình đồng dạng (Bài 35–37)', 'Chapter IX · Pythagoras, similar right triangles, similar figures (35–37)'),
      B('Chương X · Hình chóp đều (Bài 38–39) và ôn tập cuối năm', 'Chapter X · Regular pyramids (38–39) and end-of-year review')
    ],
    khtn8: [
      B('Chương V · Điện (Bài 20–25)', 'Chapter V · Electricity (Lessons 20–25)'),
      B('Chương VI · Nhiệt (Bài 26–29)', 'Chapter VI · Heat (Lessons 26–29)'),
      B('Chương VII · Khái quát cơ thể, vận động, tiêu hoá, tuần hoàn, hô hấp (Bài 30–34)', 'Chapter VII · Body overview, movement, digestion, circulation, breathing (30–34)'),
      B('Chương VII · Bài tiết, môi trường trong, thần kinh, hormone, da, sinh sản (Bài 35–40)', 'Chapter VII · Excretion, internal environment, nerves, hormones, skin, reproduction (35–40)'),
      B('Chương VIII · Sinh vật và môi trường (Bài 41–47) và ôn cả học kỳ', 'Chapter VIII · Living things and the environment (41–47), and term review')
    ],
    toan6: [
      B('Chương VI · Phân số (Bài 23–27)', 'Chapter VI · Fractions (Lessons 23–27)'),
      B('Chương VII · Số thập phân (Bài 28–31)', 'Chapter VII · Decimals (Lessons 28–31)'),
      B('Chương VIII · Điểm, đường thẳng, tia, đoạn thẳng, trung điểm (Bài 32–35)', 'Chapter VIII · Points, lines, rays, segments, midpoints (Lessons 32–35)'),
      B('Chương VIII · Góc, số đo góc (Bài 36–37); Chương IX · Dữ liệu và biểu đồ (Bài 38–41)', 'Chapter VIII · Angles and their measure (Lessons 36–37); Chapter IX · Data and charts (Lessons 38–41)'),
      B('Chương IX · Kết quả có thể, sự kiện, xác suất thực nghiệm (Bài 42–43) và ôn học kỳ 2 (Chương VI–IX)', 'Chapter IX · Outcomes, events, experimental probability (Lessons 42–43), and a review of semester 2 (Chapters VI–IX)')
    ],
    toan9: [
      B('Chương VI · Hàm số y = ax² và phương trình bậc hai một ẩn (Bài 18–19)', 'Chapter VI · The function y = ax² and quadratic equations (Lessons 18–19)'),
      B('Chương VI · Định lí Viète, giải bài toán bằng cách lập phương trình (Bài 20–21); Chương VII · Tần số và tần số tương đối (Bài 22–24)', 'Chapter VI · Vieta’s formulas, word problems with quadratic equations (Lessons 20–21); Chapter VII · Frequency and relative frequency (22–24)'),
      B('Chương VIII · Xác suất của biến cố trong một số mô hình xác suất đơn giản (Bài 25–26); Chương IX · Góc nội tiếp (Bài 27)', 'Chapter VIII · Probability in simple models (Lessons 25–26); Chapter IX · Inscribed angles (Lesson 27)'),
      B('Chương IX · Đường tròn ngoại tiếp và đường tròn nội tiếp, tứ giác nội tiếp, đa giác đều (Bài 28–30)', 'Chapter IX · Circumcircles and incircles, cyclic quadrilaterals, regular polygons (Lessons 28–30)'),
      B('Chương X · Hình trụ, hình nón, hình cầu (Bài 31–32) và ôn học kỳ 2 (Chương VI–IX)', 'Chapter X · Cylinders, cones and spheres (Lessons 31–32), and a review of semester 2 (Chapters VI–IX)')
    ],
    khtn6: [
      B('Chương VII · Phân loại sinh vật, khoá lưỡng phân, vi khuẩn, làm sữa chua, virus (Bài 25–29)', 'Chapter VII · Classification, keys, bacteria, making yoghurt, viruses (Lessons 25–29)'),
      B('Chương VII · Nguyên sinh vật, nấm, thực vật và thực hành quan sát (Bài 30–35)', 'Chapter VII · Protists, fungi, plants and practical observation (Lessons 30–35)'),
      B('Chương VII · Động vật, đa dạng sinh học, tìm hiểu ngoài thiên nhiên (Bài 36–39); Chương VIII · Lực, biểu diễn lực, lò xo (Bài 40–42)', 'Chapter VII · Animals, biodiversity, exploring outdoors (Lessons 36–39); Chapter VIII · Forces, force arrows, springs (Lessons 40–42)'),
      B('Chương VIII · Trọng lượng, ma sát, lực cản (Bài 43–45); Chương IX · Năng lượng, truyền và chuyển hoá năng lượng (Bài 46–49)', 'Chapter VIII · Weight, friction, drag (Lessons 43–45); Chapter IX · Energy, its transfer and changes (Lessons 46–49)'),
      B('Chương IX · Năng lượng tái tạo, tiết kiệm năng lượng (Bài 50, 51); Chương X · Trái Đất và bầu trời (Bài 52–55); ôn Chương VII–IX', 'Chapter IX · Renewable energy, saving energy (Lessons 50, 51); Chapter X · The Earth and the sky (Lessons 52–55); review of Chapters VII–IX')
    ],
    khtn9: [
      B('Chương V · Năng lượng với cuộc sống (Bài 16–17); Chương VII · Hydrocarbon và nguồn nhiên liệu (Bài 22–25)', 'Chapter V · Energy in our lives (Lessons 16–17); Chapter VII · Hydrocarbons and sources of fuel (Lessons 22–25)'),
      B('Chương VIII · Ethylic alcohol và acetic acid (Bài 26–27); Chương IX · Lipid, carbohydrate, protein, polymer (Bài 28–32)', 'Chapter VIII · Ethylic alcohol and acetic acid (Lessons 26–27); Chapter IX · Lipids, carbohydrates, proteins, polymers (Lessons 28–32)'),
      B('Chương X · Khai thác tài nguyên từ vỏ Trái Đất (Bài 33–35); Chương XI · DNA, gene, dịch mã, đột biến gene (Bài 38–41)', 'Chapter X · Using resources from the Earth’s crust (Lessons 33–35); Chapter XI · DNA, genes, translation, gene mutations (Lessons 38–41)'),
      B('Chương XII · Di truyền nhiễm sắc thể (Bài 42–46): NST, nguyên phân, giảm phân, NST giới tính, di truyền liên kết, đột biến NST', 'Chapter XII · Chromosomes and heredity (Lessons 42–46): chromosomes, mitosis, meiosis, sex chromosomes, linkage, chromosome mutations'),
      B('Chương XIII–XIV · Di truyền học với con người, tiến hoá (Bài 47–51); ôn Chương V, VII–XII', 'Chapters XIII–XIV · Genetics and people, evolution (Lessons 47–51); review of Chapters V, VII–XII')
    ]
  };

  var exams = {};
  var examMeta = {};
  var examOrder = [];
  function trackExam(id) { if (examOrder.indexOf(id) < 0) examOrder.push(id); }

  function isYoung(grade) { return grade <= 5; }
  function limitsFor(grade) { return isYoung(grade) ? LIMITS.young : LIMITS.old; }
  function round(v, digits) { var f = Math.pow(10, digits); return Math.round(v * f + 1e-9) / f; }
  function nodeId(id) { return 'exam:' + id; }

  /** Every question of an exam in order: { key, lesson, question, group, review }. Borrowed items { lesson, ref } point at a lesson's mcq.
   *  review: the lesson to open after grading ("Xem lại bài"): the borrowed question's lesson, or an own question's optional `review` id. */
  function items(exam) {
    var out = [];
    (exam.groups || []).forEach(function (g, gi) {
      (g.items || []).forEach(function (it) {
        if (it && it.ref) {
          var l = KL.lessons && KL.lessons[it.lesson], s = l && l.steps;
          var q = s ? [].concat(s.practice.questions, s.apply.questions).filter(function (x) { return x.id === it.ref; })[0] : null;
          out.push({ key: it.lesson + '/' + it.ref, lesson: it.lesson, question: q || null, group: gi, ref: it.ref, review: it.lesson });
        } else out.push({ key: it && it.id, lesson: null, question: it, group: gi, review: (it && it.review) || skillLesson(exam, it) });
      });
    });
    return out;
  }

  /** The lesson of the skill an own question is tagged with (js/skill-map.js), for "Xem lại bài"; null if untagged or not available. */
  function skillLesson(exam, it) {
    var tag = it && KL.skillMap && KL.skillMap.tags['exam:' + exam.id] && KL.skillMap.tags['exam:' + exam.id][it.id];
    var s = tag && KL.today && KL.today.skill ? KL.today.skill(tag) : null;
    return s && KL.nodes && KL.nodes[s.lesson] ? s.lesson : null;
  }
  function ensureExamNode(exam) {
    var course = KL.courses ? KL.courses.get(exam.course) : null;
    KL.examNodes[nodeId(exam.id)] = { id: nodeId(exam.id), exam: exam.id, course: exam.course, grade: exam.grade, title: exam.title,
      subject: course ? course.subjects[0] : 'math', color: course ? course.color : '#7c3aed', soft: course ? course.soft : '#ede9fe', chip: course ? course.full : exam.title };
  }
  function register(exam) {
    exams[exam.id] = exam;
    trackExam(exam.id);
    ensureExamNode(exam);
    return exam;
  }
  function registerMeta(items) {
    (items || []).forEach(function (m) {
      if (!m || !m.id) return;
      examMeta[m.id] = Object.assign({ _meta: true, groups: [], written: [] }, m);
      trackExam(m.id);
      if (!KL.examNodes[nodeId(m.id)]) ensureExamNode(m);
    });
  }
  if (Array.isArray(KL.mockExamIndexData)) registerMeta(KL.mockExamIndexData);
  function isLoaded(id) { return !!exams[id]; }
  function get(id) { return exams[id] || examMeta[id] || null; }
  function all() { return examOrder.map(function (k) { return exams[k] || examMeta[k]; }).filter(Boolean); }
  function forCourse(courseId) {
    var list = all();
    return MONTHS.map(function (m) {
      var ex = list.filter(function (x) { return x.course === courseId && x.month === m && !x.final; })[0] || null;
      return { month: m, exam: ex, scope: (PLAN[courseId] || [])[m - 1] || null };
    });
  }
  /** "Ôn cuối năm" (final: true): end-of-semester review tests of a course, shown after the five months. They open with their month. */
  function finals(courseId) {
    return all().filter(function (x) { return x.course === courseId && x.final; })
      .sort(function (a, b) { return a.month - b.month; })
      .map(function (ex) { return { month: ex.month, exam: ex, scope: ex.scope || null, final: true, mid: ex.final === 'mid' }; });
  }

  /* ----- khóa theo tháng ----- */
  function unlockDate(exam) { return new Date(exam.year || YEAR, exam.month - 1, 1, 0, 0, 0, 0); }
  function mock(profile) {
    var m = profile.mock;
    if (!m || typeof m !== 'object' || Array.isArray(m)) m = profile.mock = {};
    if (!m.exams || typeof m.exams !== 'object') m.exams = {};
    return m;
  }
  /** Open when its month has come, or a parent opened exams early (or unlocked everything) for this learner. */
  function isOpen(profile, exam, now) {
    now = now || KL.now();
    return !!(profile.unlockAll || mock(profile).early) || now.getTime() >= unlockDate(exam).getTime();
  }

  /* ----- đồng hồ ----- */
  function clock(attempt, exam, now) {
    now = now || KL.now();
    var limit = Math.round(exam.minutes * 60);
    var elapsed = Math.max(0, Math.floor((now.getTime() - Date.parse(attempt.started)) / 1000));
    return { elapsed: elapsed, limit: limit, remaining: limit - elapsed, over: elapsed > limit };
  }
  /** 95 -> "1:35"; negative values are shown without sign (the caller says "over time"). */
  function mmss(sec) {
    sec = Math.abs(Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  /* ----- chấm điểm ----- */
  function points(exam) {
    var written = (exam.written || []).reduce(function (sum, w) { return sum + (w.points || 0); }, 0);
    return { written: written, mcq: 10 - written };
  }
  var MARKS = { full: 1, half: 0.5, none: 0 };
  /** picks: { key: original option index }, marks: { writtenId: 'full'|'half'|'none' } (self-marked on paper). */
  function grade(exam, picks, marks) {
    picks = picks || {}; marks = marks || {};
    var list = items(exam), pts = points(exam);
    var parts = (exam.groups || []).map(function () { return { right: 0, total: 0 }; });
    var right = 0, unanswered = 0, correct = [], wrong = [];
    list.forEach(function (it) {
      var pick = picks[it.key], q = it.question, part = parts[it.group];
      part.total++;
      var ok = q && typeof pick === 'number' && q.options[pick] && q.options[pick].correct === true;
      if (typeof pick !== 'number') unanswered++;
      if (ok) { right++; part.right++; correct.push(it); }
      else wrong.push({ key: it.key, lesson: it.lesson || nodeId(exam.id), q: it.ref || it.key, opt: typeof pick === 'number' ? pick : null });
    });
    var total = list.length;
    var mcqScore = total ? right * pts.mcq / total : 0;
    var writtenScore = (exam.written || []).reduce(function (sum, w) { return sum + (MARKS[marks[w.id]] || 0) * w.points; }, 0);
    var marked = (exam.written || []).filter(function (w) { return MARKS[marks[w.id]] != null; }).length;
    return { right: right, total: total, unanswered: unanswered, parts: parts, correct: correct, wrong: wrong,
      mcqPoints: pts.mcq, mcqScore: round(mcqScore, 2), writtenPoints: pts.written, writtenScore: writtenScore,
      writtenMarked: marked, score10: round(mcqScore + writtenScore, 1) };
  }
  /** Vietnamese number with a decimal comma (7,5), English with a dot. */
  function num(v) { var s = String(round(v, 2)); return B(s.replace('.', ','), s); }

  /* ----- vòng đời một lượt làm ----- */
  function record(profile, id) {
    var all = mock(profile).exams, rec = all[id];
    if (!rec || typeof rec !== 'object') rec = all[id] = {};
    if (!Array.isArray(rec.attempts)) rec.attempts = [];
    if (rec.current === undefined) rec.current = null;
    return rec;
  }
  function start(profile, exam, now) {
    var rec = record(profile, exam.id);
    if (!rec.current) rec.current = { started: (now || KL.now()).toISOString(), seed: Math.floor(Math.random() * 1e9), picks: {} };
    return rec.current;
  }
  /** Shuffled option order for one question of an attempt (stable across reloads). */
  function order(attempt, index, question) {
    return KL.util.shuffle(question.options.map(function (o, i) { return i; }), KL.util.rng((attempt.seed || 0) + 7919 * (index + 1)));
  }
  function pick(profile, exam, key, optionIndex) {
    var cur = record(profile, exam.id).current;
    if (cur) cur.picks[key] = optionIndex;
    return cur;
  }
  /** Gold key of a right answer: own questions 'exam:<id>|q|<qid>'; a borrowed question shares its lesson's key
   *  ('<lesson>|q|<qid>', as js/quick-gold.js gives on the first run), so it earns gold once, in the lesson or in a test. */
  function goldKey(exam, it) { return it.lesson ? it.lesson + '|q|' + it.ref : nodeId(exam.id) + '|q|' + it.key; }
  /** Grades the current attempt, stores it, logs wrong answers as mistakes and gives gold. Returns { attempt, index, result, medals, bonus }. */
  function submit(profile, exam, now) {
    now = now || KL.now();
    var rec = record(profile, exam.id), cur = rec.current;
    if (!cur) throw new Error('no attempt in progress for ' + exam.id);
    var c = clock(cur, exam, now), g = grade(exam, cur.picks, {});
    var attempt = { started: cur.started, submitted: now.toISOString(), seconds: c.elapsed, limit: c.limit, over: c.over,
      seed: cur.seed, picks: JSON.parse(JSON.stringify(cur.picks)), right: g.right, total: g.total, score10: g.score10, marks: {} };
    rec.attempts.push(attempt);
    if (rec.attempts.length > MAX_ATTEMPTS) rec.attempts.splice(0, rec.attempts.length - MAX_ATTEMPTS);
    rec.current = null;
    if (KL.guard) g.wrong.forEach(function (w) { KL.guard.logMistake(profile, { lesson: w.lesson, step: 'exam', q: w.q, opt: w.opt, type: 'mcq' }); });
    var medals = 0, bonus = 0, QG = KL.quickGold, lessonId = nodeId(exam.id);
    if (QG && QG.award) {
      g.correct.forEach(function (it) { if (QG.award(profile, goldKey(exam, it), { kind: 'question', lessonId: it.lesson || lessonId, first: true, silent: true })) medals++; });
      // The finishing bonus is given once, and only for a real try: at least half of the questions answered.
      if ((g.total - g.unanswered) * 2 >= g.total) for (var k = 1; k <= BONUS; k++) if (QG.award(profile, lessonId + '|done|' + k, { kind: 'bonus', lessonId: lessonId, silent: true })) bonus++;
    }
    return { attempt: attempt, index: rec.attempts.length - 1, result: g, medals: medals, bonus: bonus };
  }
  /** Self-mark one written problem of a stored attempt; returns the new score. */
  function mark(profile, exam, index, writtenId, value) {
    var attempt = record(profile, exam.id).attempts[index];
    if (!attempt || MARKS[value] == null) return null;
    attempt.marks[writtenId] = value;
    var g = grade(exam, attempt.picks, attempt.marks);
    attempt.score10 = g.score10;
    return g;
  }
  /** 'locked' | 'new' | 'doing' | 'done' */
  function status(profile, exam, now) {
    if (!isOpen(profile, exam, now)) return 'locked';
    var rec = mock(profile).exams[exam.id];
    if (rec && rec.current) return 'doing';
    return rec && rec.attempts && rec.attempts.length ? 'done' : 'new';
  }
  function best(profile, exam) {
    var rec = mock(profile).exams[exam.id];
    return rec && rec.attempts && rec.attempts.length ? rec.attempts.reduce(function (a, b) { return b.score10 > a.score10 ? b : a; }) : null;
  }

  /** guard.findQuestion for 'exam:<id>' (own questions; borrowed ones are logged under their lesson). */
  function findQuestion(lessonId, qid) {
    if (typeof lessonId !== 'string' || lessonId.indexOf('exam:') !== 0) return null;
    var exam = exams[lessonId.slice(5)];
    if (!exam) return null;
    var hit = items(exam).filter(function (it) { return !it.lesson && it.key === qid; })[0];
    return hit && hit.question ? { q: hit.question, step: 'exam' } : null;
  }

  /* ----- kiểm tra cấu trúc đề ----- */
  function validate(exam) {
    var errs = [];
    var id = exam && typeof exam.id === 'string' ? exam.id : '?';
    function err(path, msg) { errs.push(id + ' ' + path + ': ' + msg); }
    function bi(v, path) {
      if (!v || typeof v.vi !== 'string' || typeof v.en !== 'string' || !v.vi.trim() || !v.en.trim()) { err(path, 'must be { vi, en } with non-empty strings'); return; }
      if (VI_CHARS.test(v.en)) err(path, 'en contains Vietnamese characters');
      if (v.vi === v.en && VI_CHARS.test(v.vi)) err(path, 'en is a copy of the Vietnamese text');
    }
    function figure(f, path) {
      if (!f || typeof f.svg !== 'string') { err(path, 'needs an svg string'); return; }
      if (!/^\s*<svg[\s>]/.test(f.svg)) err(path + '.svg', 'must start with <svg');
      if (!/viewBox=/.test(f.svg)) err(path + '.svg', 'needs a viewBox');
      if (/<script|\son\w+=|javascript:|<foreignObject|<image|href=["']https?:/i.test(f.svg)) err(path + '.svg', 'no scripts, event attributes, images or external links in SVG');
      bi(f.alt, path + '.alt');
    }
    if (!exam || typeof exam !== 'object') return ['exam is not an object'];
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) err('id', 'must be kebab-case');
    var course = KL.courses ? KL.courses.get(exam.course) : null;
    if (KL.courses && !course) err('course', 'unknown course "' + exam.course + '"');
    if (typeof exam.grade !== 'number' || (KL.isGrade && !KL.isGrade(exam.grade))) err('grade', 'must be a grade number');
    else if (course && course.grade !== exam.grade) err('grade', 'course ' + course.id + ' is grade ' + course.grade);
    if (MONTHS.indexOf(exam.month) < 0) err('month', 'must be one of ' + MONTHS.join(', '));
    if (exam.year !== undefined && typeof exam.year !== 'number') err('year', 'must be a number');
    if (exam.final !== undefined && exam.final !== true && exam.final !== 'mid') err('final', 'must be true, \'mid\' or left out');
    if (typeof exam.minutes !== 'number' || !(exam.minutes >= 15 && exam.minutes <= 90)) err('minutes', 'must be a number of minutes between 15 and 90');
    bi(exam.title, 'title');
    if (exam.scope !== undefined) bi(exam.scope, 'scope');
    (exam.intro || []).forEach(function (line, i) { bi(line, 'intro[' + i + ']'); });
    var L = limitsFor(exam.grade || 7);
    if (!Array.isArray(exam.groups) || !exam.groups.length) { err('groups', 'needs at least one group'); return errs; }
    var keys = {}, n = 0, withFig = 0;
    exam.groups.forEach(function (g, gi) {
      var gp = 'groups[' + gi + ']';
      bi(g.title, gp + '.title');
      if (g.recap !== undefined) (Array.isArray(g.recap) ? g.recap : [null]).forEach(function (r, ri) { bi(r, gp + '.recap[' + ri + ']'); });
      if (!Array.isArray(g.items) || !g.items.length) { err(gp + '.items', 'needs at least one question'); return; }
      g.items.forEach(function (it, ii) {
        var p = gp + '.items[' + ii + ']';
        n++;
        if (it && it.ref) {
          var key = it.lesson + '/' + it.ref;
          if (keys[key]) err(p, 'duplicate question ' + key); keys[key] = true;
          if (KL.lessons && KL.nodes[it.lesson] && KL.lessons[it.lesson]) {
            var hit = items({ groups: [{ items: [it] }] })[0];
            if (!hit.question) err(p, 'lesson ' + it.lesson + ' has no practice/apply question "' + it.ref + '"');
            else if (hit.question.type !== 'mcq') err(p, 'borrowed question must be mcq');
            else if (hit.question.figure) withFig++;
          } else if (!KL.nodes || !KL.nodes[it.lesson]) err(p + '.lesson', 'unknown lesson "' + it.lesson + '"');
          return;
        }
        var q = it;
        if (!q || typeof q !== 'object') { err(p, 'question missing'); return; }
        if (typeof q.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(q.id)) err(p + '.id', 'must be a kebab-case string');
        else { if (keys[q.id]) err(p + '.id', 'duplicate id "' + q.id + '"'); keys[q.id] = true; }
        if (q.type !== 'mcq') err(p + '.type', 'mock exam questions are mcq');
        if (q.review !== undefined) {   // optional link "Xem lại bài" to the lesson that teaches this question
          if (typeof q.review !== 'string' || (KL.nodes && !KL.nodes[q.review])) err(p + '.review', 'unknown lesson "' + q.review + '"');
          else if (KL.nodes && KL.nodes[q.review].grade !== exam.grade) err(p + '.review', 'lesson ' + q.review + ' is not grade ' + exam.grade);
        }
        bi(q.prompt, p + '.prompt');
        bi(q.explain, p + '.explain');
        if (q.figure !== undefined) { figure(q.figure, p + '.figure'); withFig++; }
        if (!Array.isArray(q.options) || q.options.length < L.options[0] || q.options.length > L.options[1]) { err(p + '.options', 'needs ' + L.options[0] + '–' + L.options[1] + ' options'); return; }
        var nCorrect = 0, seen = {};
        q.options.forEach(function (o, oi) {
          bi(o && o.text, p + '.options[' + oi + '].text');
          bi(o && o.feedback, p + '.options[' + oi + '].feedback');
          if (o && o.correct === true) nCorrect++;
          var t = o && o.text && o.text.vi;
          if (t && seen[t]) err(p + '.options[' + oi + ']', 'two options read the same'); seen[t] = true;
        });
        if (nCorrect !== 1) err(p + '.options', 'needs exactly one correct option (has ' + nCorrect + ')');
      });
    });
    if (n < L.mcq[0] || n > L.mcq[1]) err('groups', 'grade ' + exam.grade + ' needs ' + L.mcq[0] + '–' + L.mcq[1] + ' multiple-choice questions (has ' + n + ')');
    var written = exam.written || [];
    if (!Array.isArray(written)) err('written', 'must be an array');
    else {
      if (written.length < L.written[0] || written.length > L.written[1]) err('written', 'grade ' + exam.grade + ' needs ' + L.written[0] + '–' + L.written[1] + ' written problems (has ' + written.length + ')');
      var wids = {};
      written.forEach(function (w, wi) {
        var p = 'written[' + wi + ']';
        if (!w || typeof w.id !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(w.id)) err(p + '.id', 'must be a kebab-case string');
        else if (wids[w.id] || keys[w.id]) err(p + '.id', 'duplicate id "' + w.id + '"'); else wids[w.id] = true;
        if (!w || typeof w.points !== 'number' || !(w.points > 0)) err(p + '.points', 'must be a positive number');
        bi(w && w.prompt, p + '.prompt');
        bi(w && w.solution, p + '.solution');
        if (w && w.figure !== undefined) figure(w.figure, p + '.figure');
      });
      var pts = points(exam);
      if (written.length && !(pts.mcq >= 5 && pts.mcq < 10)) err('written', 'written points must leave 5–9.5 points for the multiple-choice part (has ' + pts.mcq + ')');
    }
    if (isYoung(exam.grade || 7) && n && withFig * 3 < n) err('groups', 'grade 3 exams are picture-first: at least a third of the questions need a figure (' + withFig + '/' + n + ')');
    return errs;
  }

  KL.mockExams = {
    YEAR: YEAR, MONTHS: MONTHS, PLAN: PLAN, FILES: FILES, LIMITS: LIMITS, BONUS: BONUS,
    register: register, registerMeta: registerMeta, isLoaded: isLoaded, get: get, all: all, forCourse: forCourse, finals: finals,
    items: items, unlockDate: unlockDate, isOpen: isOpen, clock: clock, mmss: mmss, points: points, grade: grade, num: num,
    record: record, start: start, order: order, pick: pick, submit: submit, mark: mark, status: status, best: best,
    findQuestion: findQuestion, validate: validate, nodeId: nodeId, goldKey: goldKey
  };
  if (!root.document) return;

  /* =========================== Giao diện =========================== */
  var ui = KL.ui, h = ui.h, bi = ui.bi, V = KL.views, M = KL.mockExams;
  function text(vi, en, tag, cls) { return bi(B(vi, en), tag, cls); }
  function monthName(m) { return B('Tháng ' + m, ['January', 'February', 'March', 'April', 'May'][m - 1] || 'Month ' + m); }
  function dateText(d) { return B(d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(), d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear()); }
  function scoreText(v) { var n = num(v); return B(n.vi + '/10', n.en + '/10'); }
  function questionCount(exam) { return M.items(exam).length; }

  M.chip = function (node) {
    var c = bi(node.chip, 'span', 'chip chip-subject');
    c.style.background = node.soft; c.style.color = node.color;
    c.insertBefore(ui.icon('clock', 16), c.firstChild);
    return c;
  };

  /* ---------- danh sách đề theo tháng (trang môn học) ---------- */
  function examRow(p, course, row) {
    var exam = row.exam, attrs = row.final ? { 'data-mock-final': row.mid ? 'mid' : '1' } : { 'data-mock-month': String(row.month) };
    var label = row.mid ? B('Ôn giữa học kỳ 2', 'Mid-semester 2 review') : row.final ? B('Ôn cuối năm · Cuối học kỳ 2', 'End-of-year review') : B('Tháng ' + row.month, monthName(row.month).en);
    var head = h('div.mock-row-head', null, [bi(label, 'strong', 'mock-month'), row.scope ? bi(row.scope, 'span', 'mock-scope') : null]);
    if (!exam) return h('li.mock-row.mock-row-planned', attrs, [head, text('Đề đang được soạn.', 'Test being written.', 'span', 'muted small')]);
    attrs['data-mock-exam'] = exam.id;
    var st = M.status(p, exam), top = M.best(p, exam);
    if (st === 'locked') {
      attrs['data-mock-status'] = 'locked';
      var d = M.unlockDate(exam);
      return h('li.mock-row.mock-row-locked', attrs, [head, h('span.mock-lock', null, [ui.icon('lock', 18),
        bi(B('Mở từ ngày ' + dateText(d).vi, 'Opens on ' + dateText(d).en), 'span')])]);
    }
    attrs['data-mock-status'] = st;
    return h('li.mock-row', attrs, [head, h('div.mock-row-actions', null, [
      top ? h('span.chip.chip-ok', { 'data-mock-best': String(top.score10) }, [bi(B('Điểm cao nhất ' + scoreText(top.score10).vi, 'Best ' + scoreText(top.score10).en), 'span'), top.over ? text(' · quá giờ', ' · over time', 'span') : null]) : null,
      h('a.btn' + (st === 'done' ? '' : '.btn-primary'), { href: '#/mock/' + exam.id, 'data-act': 'mock-open' }, [ui.icon('clock', 18),
        st === 'doing' ? text('Làm tiếp', 'Continue', 'span') : st === 'done' ? text('Làm lại', 'Try again', 'span')
          : bi(B('Làm đề · ' + exam.minutes + ' phút', 'Start · ' + exam.minutes + ' min'), 'span')])
    ])]);
  }
  function mockList(p, course) {
    var rows = M.forCourse(course.id).concat(M.finals(course.id)).filter(function (r) { return r.exam || r.scope; });   // a course without monthly tests shows no empty month rows
    if (!rows.length) return null;
    var monthly = rows.some(function (r) { return !r.final; });
    return h('section.card.mock-list', { 'data-view': 'mock-list', 'data-course': course.id }, [
      h('div.card-head', null, [ui.icon('clock', 24), text('Thi thử học kỳ 2', 'Semester 2 practice tests', 'h2')]),
      monthly ? text('Mỗi tháng một đề, có tính giờ. Đề tháng sau sẽ mở khi tới tháng.', 'One timed test a month. Next month’s test opens when the month comes.', 'p', 'muted small')
        : text('Đề ôn học kỳ 2, có tính giờ.', 'Timed tests on semester 2.', 'p', 'muted small'),
      h('ol.mock-rows', null, rows.map(function (r) { return examRow(p, course, r); }))
    ]);
  }
  var showSubject = V.subject;
  V.subject = function (main, params) {
    showSubject.apply(V, arguments);
    var p = KL.store.active(), course = KL.courses.get(params && params.id), page = main.querySelector('.course-page');
    if (!page || !course) return;
    var list = mockList(p, course), head = page.querySelector('.course-head');
    if (list) page.insertBefore(list, head ? head.nextSibling : page.firstChild);
  };
  /* Trang chủ: thẻ môn có nút tới đề đang mở mà con chưa làm. */
  var showHome = V.home;
  V.home = function (main) {
    showHome.apply(V, arguments);
    var p = KL.store.active();
    if (!p) return;
    Array.prototype.slice.call(main.querySelectorAll('.course-card[data-course]')).forEach(function (card) {
      var id = card.getAttribute('data-course');
      var rows = M.forCourse(id).concat(M.finals(id)).filter(function (r) { return r.exam && M.status(p, r.exam) !== 'locked'; });
      var next = rows.filter(function (r) { return M.status(p, r.exam) !== 'done'; }).pop();
      var actions = card.querySelector('.course-home-actions');
      if (next && actions) actions.appendChild(h('a.btn.btn-primary', { href: '#/mock/' + next.exam.id, 'data-view': 'mock-entry', 'data-mock-exam': next.exam.id },
        [ui.icon('clock', 17), bi(next.mid ? B('Ôn giữa học kỳ 2', 'Mid-semester 2 review') : next.final ? B('Ôn cuối năm', 'End-of-year review') : B('Thi thử tháng ' + next.month, monthName(next.month).en + ' test'), 'span')]));
    });
  };
  /* Bố mẹ: mở sớm đề các tháng chưa tới. */
  var showParent = V.parent;
  V.parent = function (main) {
    showParent.apply(V, arguments);
    Array.prototype.slice.call(main.querySelectorAll('.parent-profile[data-profile]')).forEach(function (box) {
      var p = KL.store.profile ? KL.store.profile(box.getAttribute('data-profile')) : null;
      if (!p) return;
      var input = h('input', { type: 'checkbox', checked: mock(p).early ? true : null, 'data-act': 'mock-early', onchange: function (e) { mock(p).early = e.target.checked; KL.store.save(); } });
      var row = h('label.switch', null, [input, text('Mở sớm đề thi thử của các tháng chưa tới', 'Open next months’ practice tests early', 'span')]);
      var unlock = box.querySelector('[data-act="unlock-all"]');
      var anchor = unlock ? unlock.closest('label') : null;
      if (anchor) anchor.after(row); else box.appendChild(row);
    });
  };

  /* ---------- trang làm đề ---------- */
  V.mockExam = function (main, params) {
    var p = KL.store.active(), exam = M.get(params && params.id);
    if (!exam || !p || p.grade !== exam.grade) { root.location.hash = '#/home'; return; }
    var course = KL.courses.get(exam.course);
    var page = h('article.semester.mock', { 'data-view': 'mock-exam', 'data-exam': exam.id });
    if (course) { page.style.setProperty('--subj', course.color); page.style.setProperty('--subj-soft', course.soft); }
    var back = h('a.btn', { href: '#/subject/' + exam.course }, [ui.icon('prev', 17), course ? bi(course.full, 'span') : text('Môn học', 'Subject', 'span')]);
    page.appendChild(ui.pageBanner(exam.title, 'clock', exam.scope || null, back));
    main.appendChild(page);
    if (M.status(p, exam) === 'locked') {
      var d = M.unlockDate(exam);
      page.appendChild(h('section.card.center-col', { 'data-view': 'mock-locked' }, [ui.icon('lock', 40),
        bi(B('Đề này mở từ ngày ' + dateText(d).vi + '. Con học bài trong tháng trước nhé!', 'This test opens on ' + dateText(d).en + '. Study this month’s lessons first!'), 'p')]));
      return;
    }
    var rec = M.record(p, exam.id);
    var reviewing = params.review != null ? rec.attempts[Number(params.review) - 1] : null;
    if (reviewing) return paper(page, p, exam, rec, reviewing, Number(params.review) - 1);
    if (!rec.current) return intro(page, p, exam, rec);
    paper(page, p, exam, rec, null, null);
  };

  function intro(page, p, exam, rec) {
    var n = questionCount(exam), w = (exam.written || []).length;
    var startBtn = h('button.btn.btn-primary.mock-start', { type: 'button', 'data-act': 'mock-start', onclick: function () {
      M.start(p, exam); KL.store.save(); rerender();
    } }, [ui.icon('play', 18), text(rec.attempts.length ? 'Làm lại đề' : 'Bắt đầu làm bài', rec.attempts.length ? 'Take the test again' : 'Start the test', 'span')]);
    page.appendChild(h('section.card.semester-intro.mock-intro', { 'data-view': 'mock-intro' }, [
      h('div.mock-facts', null, [
        h('span.mock-fact', null, [ui.icon('check', 18), bi(B(n + ' câu trắc nghiệm' + (w ? ' + ' + w + ' bài tự luận' : ''), n + ' multiple-choice' + (w ? ' + ' + w + ' written' : '')), 'span')]),
        h('span.mock-fact', null, [ui.icon('clock', 18), bi(B('Khoảng ' + exam.minutes + ' phút', 'About ' + exam.minutes + ' minutes'), 'span')]),
        h('span.mock-fact', null, [ui.icon('star', 18), bi(B('Mỗi câu đúng +1 Vàng, làm xong đề +' + BONUS, '+1 gold per right answer, +' + BONUS + ' for finishing'), 'span')])
      ]),
      (exam.intro || []).map(function (line) { return bi(line, 'p'); }),
      text('Đồng hồ chạy khi con bấm Bắt đầu. Hết giờ con vẫn làm tiếp được, nhưng kết quả sẽ ghi là quá giờ.', 'The clock starts when you press Start. You can keep going after time is up, but the result will say "over time".', 'p', 'muted'),
      startBtn,
      history(exam, rec)
    ]));
  }
  function history(exam, rec) {
    if (!rec.attempts.length) return null;
    return h('div.mock-history', null, [text('Các lần đã làm', 'Earlier tries', 'h3'), h('ul', null, rec.attempts.map(function (a, i) {
      var d = new Date(a.submitted);
      return h('li', { 'data-mock-attempt': String(i + 1) }, [
        h('strong', null, bi(scoreText(a.score10), 'span')),
        h('span.muted.small', { text: ' · ' + d.getDate() + '/' + (d.getMonth() + 1) + ' · ' + M.mmss(a.seconds) + ' ' }),
        a.over ? text('quá giờ', 'over time', 'span', 'chip chip-warn') : text('đúng giờ', 'on time', 'span', 'chip chip-ok'),
        h('a', { href: '#/mock/' + exam.id + '/' + (i + 1), 'data-act': 'mock-review' }, text('Xem lại bài làm', 'Review answers', 'span'))
      ]);
    }).reverse())]);
  }
  /** Same hash, new state (start, back to the test page): draw the route again. */
  function rerender() { if (KL.app && KL.app.route) KL.app.route(); }

  /** The test paper. attempt === null: the attempt in progress (timer, answers saved as the child picks). Otherwise a stored attempt, graded, read-only. */
  function paper(page, p, exam, rec, attempt, attemptIndex) {
    var live = !attempt, cur = live ? rec.current : attempt;
    var rows = [], number = 0, list = M.items(exam);
    var timer = h('div.mock-timer', { role: 'timer', 'aria-live': 'off', 'data-role': 'mock-timer' });
    var timerNote = h('div.mock-timer-note', { role: 'status' });
    var status = h('div', { role: 'status', tabindex: '-1' });
    var result = h('section.card.mock-result', { hidden: true, tabindex: '-1', 'data-role': 'mock-result' });
    var submitBtn = h('button.btn.btn-primary', { type: 'submit', 'data-act': 'mock-submit' }, text('Nộp bài', 'Submit', 'span'));
    var questionsHost = h('div'), writtenHost = h('div');
    var form = h('form', { onsubmit: onSubmit }, [questionsHost, writtenHost, status, live ? submitBtn : null]);
    if (live) page.appendChild(h('div.mock-timer-bar', null, [timer, timerNote]));
    page.appendChild(result);
    page.appendChild(form);

    exam.groups.forEach(function (g, gi) {
      var section = h('section.semester-part', null, [bi(g.title, 'h2'), g.recap ? h('details.semester-recap', null, [h('summary', null, text('Ôn nhanh', 'Quick recap', 'span')),
        h('ul', null, g.recap.map(function (line) { return h('li', null, bi(line, 'span')); }))]) : null]);
      list.filter(function (it) { return it.group === gi; }).forEach(function (it) {
        var index = number++;
        var picked = typeof cur.picks[it.key] === 'number' ? cur.picks[it.key] : null;
        var row = KL.semesterReview.ui.questionField(it, { name: 'mock-' + index, number: index + 1, grade: exam.grade, order: M.order(cur, index, it.question), picked: picked });
        row.item = it;
        if (live) row.inputs.forEach(function (entry) {
          entry.input.addEventListener('change', function () { M.pick(p, exam, it.key, entry.index); KL.store.save(); row.field.classList.add('mock-answered'); });
        });
        else row.inputs.forEach(function (entry) { entry.input.disabled = true; });
        if (picked != null) row.field.classList.add('mock-answered');
        rows.push(row);
        section.appendChild(row.field);
      });
      questionsHost.appendChild(section);
    });
    var writtenBoxes = [];
    if ((exam.written || []).length) {
      writtenHost.appendChild(h('section.semester-part', null, [text('Tự luận · con làm ra giấy', 'Written part · on paper', 'h2'),
        bi(B('Phần này ' + num(M.points(exam).written).vi + ' điểm. Nộp bài xong con so với lời giải và tự chấm.', 'Worth ' + num(M.points(exam).written).en + ' points. After submitting, compare with the solution and mark yourself.'), 'p', 'muted small')]));
      exam.written.forEach(function (w) {
        var sol = h('div.semester-feedback', { hidden: true, 'data-written-solution': w.id }, [text('Lời giải', 'Solution', 'strong'), bi(w.solution, 'p')]);
        var marks = h('div.mock-marks', { hidden: true, 'data-written-marks': w.id });
        writtenBoxes.push({ w: w, sol: sol, marks: marks });
        writtenHost.appendChild(h('section.card.semester-question', { 'data-written': w.id }, [
          h('div.mock-points', null, bi(B(num(w.points).vi + ' điểm', num(w.points).en + (w.points === 1 ? ' point' : ' points')), 'span', 'chip')), bi(w.prompt, 'p'),
          w.figure ? ui.figure(w.figure, { lessonId: null, grade: exam.grade }) : null, sol, marks]));
      });
    }

    var warned = false, tick = null;
    function paintTimer() {
      if (!timer.isConnected) { root.clearInterval(tick); return; }
      var c = M.clock(cur, exam);
      ui.clear(timer);
      timer.classList.toggle('mock-over', c.over);
      timer.appendChild(ui.icon('clock', 20));
      timer.appendChild(c.over ? bi(B('Quá giờ ' + M.mmss(-c.remaining), 'Over time ' + M.mmss(-c.remaining)), 'strong')
        : bi(B('Còn ' + M.mmss(c.remaining), M.mmss(c.remaining) + ' left'), 'strong'));
      var answered = Object.keys(cur.picks).length;
      timer.appendChild(bi(B(answered + '/' + list.length + ' câu', answered + '/' + list.length + ' answered'), 'span', 'mock-count'));
      if (c.over && !timerNote.firstChild) timerNote.appendChild(text('Hết giờ rồi. Con cứ làm tiếp cho xong, kết quả sẽ ghi là quá giờ.', 'Time is up. Keep going and finish; the result will say "over time".', 'p'));
    }
    if (live) { paintTimer(); tick = root.setInterval(paintTimer, 1000); }

    function onSubmit(event) {
      event.preventDefault();
      if (!live) return;
      var missing = rows.filter(function (row) { return typeof cur.picks[row.item.key] !== 'number'; });
      ui.clear(status);
      if (missing.length && !warned) {
        warned = true;
        status.appendChild(bi(B('Còn ' + missing.length + ' câu chưa chọn. Bấm Nộp bài lần nữa nếu con muốn nộp luôn.', missing.length + ' questions are unanswered. Press Submit again to hand in anyway.'), 'p', 'mock-warn'));
        missing[0].inputs[0].input.focus();
        return;
      }
      root.clearInterval(tick);
      var out = M.submit(p, exam);
      KL.store.save();
      // grade 7: the written part is not marked yet, so compare with the multiple-choice points only
      var praise = out.result.mcqScore >= 0.8 * out.result.mcqPoints ? B('Làm tốt lắm! Con được ' + (out.medals + out.bonus) + ' Huy chương Vàng!', 'Great work! ' + (out.medals + out.bonus) + ' gold medals!')
        : B('Con đã làm xong đề! +' + (out.medals + out.bonus) + ' Huy chương Vàng', 'Test finished! +' + (out.medals + out.bonus) + ' gold medals');
      if (KL.quickGold && KL.quickGold.celebrate) KL.quickGold.celebrate(out.medals + out.bonus, praise);
      graded(out.attempt, out.index, out);
      page.querySelector('.mock-timer-bar') && page.querySelector('.mock-timer-bar').remove();
      result.focus();
      root.scrollTo(0, 0);
    }

    function graded(a, index, fresh) {
      live = false;
      if (submitBtn.isConnected) submitBtn.remove();
      var g = M.grade(exam, a.picks, a.marks);
      rows.forEach(function (row) {
        var picked = a.picks[row.item.key];
        row.inputs.forEach(function (entry) { entry.input.checked = entry.index === picked; });
        var selected = row.inputs.filter(function (entry) { return entry.index === picked; })[0] || null;
        ui.clear(row.feedback);
        KL.semesterReview.ui.showFeedback(row, selected);
        row.field.classList.add(selected && selected.choice.correct ? 'mock-right' : 'mock-wrong');
      });
      ui.clear(result);
      result.hidden = false;
      var scoreLine = h('p.mock-score', { 'data-role': 'mock-score' }, bi(scoreText(g.score10), 'span'));
      result.appendChild(h('div.mock-result-head', null, [
        h('div', null, [text('Điểm của con', 'Your score', 'span', 'muted'), scoreLine]),
        h('div.mock-result-tags', null, [
          a.over ? h('span.chip.chip-warn', { 'data-role': 'mock-overtime' }, bi(B('Quá giờ · làm ' + M.mmss(a.seconds) + ' / ' + exam.minutes + ' phút', 'Over time · ' + M.mmss(a.seconds) + ' / ' + exam.minutes + ' min'), 'span'))
            : h('span.chip.chip-ok', { 'data-role': 'mock-ontime' }, bi(B('Đúng giờ · làm ' + M.mmss(a.seconds), 'On time · ' + M.mmss(a.seconds)), 'span')),
          bi(B(g.right + '/' + g.total + ' câu đúng', g.right + '/' + g.total + ' right'), 'span', 'chip')
        ])
      ]));
      var partList = h('ul.mock-parts', null, exam.groups.map(function (gr, i) {
        var s = g.parts[i];
        return h('li', null, [bi(gr.title, 'span'), h('strong', { text: ' · ' + s.right + '/' + s.total })]);
      }));
      result.appendChild(partList);
      var writtenLine = h('p.muted.small', { 'data-role': 'mock-written-score' });
      function paintWritten() {
        var now = M.grade(exam, a.picks, a.marks);
        ui.clear(scoreLine).appendChild(bi(scoreText(now.score10), 'span'));
        ui.clear(writtenLine);
        if (!writtenBoxes.length) return;
        writtenLine.appendChild(bi(B('Trắc nghiệm ' + num(now.mcqScore).vi + '/' + num(now.mcqPoints).vi + ' điểm · Tự luận (tự chấm) ' + num(now.writtenScore).vi + '/' + num(now.writtenPoints).vi +
          (now.writtenMarked < writtenBoxes.length ? '. Con chấm nốt phần tự luận ở dưới nhé.' : ''),
          'Multiple choice ' + num(now.mcqScore).en + '/' + num(now.mcqPoints).en + ' · Written (self-marked) ' + num(now.writtenScore).en + '/' + num(now.writtenPoints).en +
          (now.writtenMarked < writtenBoxes.length ? '. Mark the written part below.' : '')), 'span'));
      }
      result.appendChild(writtenLine);
      writtenBoxes.forEach(function (box) {
        box.sol.hidden = false;
        box.marks.hidden = false;
        ui.clear(box.marks);
        box.marks.appendChild(text('Con tự chấm bài này:', 'Mark this one yourself:', 'span', 'muted small'));
        [['full', 'Đúng hết', 'All right'], ['half', 'Đúng một phần', 'Partly right'], ['none', 'Chưa đúng', 'Not yet right']].forEach(function (m) {
          var btn = h('button.btn.btn-small' + (a.marks[box.w.id] === m[0] ? '.btn-primary' : ''), { type: 'button', 'data-mark': m[0], 'aria-pressed': a.marks[box.w.id] === m[0] ? 'true' : 'false', onclick: function () {
            M.mark(p, exam, index, box.w.id, m[0]); KL.store.save();
            Array.prototype.slice.call(box.marks.querySelectorAll('[data-mark]')).forEach(function (b) { var on = b.getAttribute('data-mark') === m[0]; b.classList.toggle('btn-primary', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
            paintWritten();
          } }, bi(B(m[1], m[2]), 'span'));
          box.marks.appendChild(btn);
        });
      });
      paintWritten();
      if (fresh) {
        var got = fresh.medals + fresh.bonus;
        result.appendChild(h('div.qg-done', { 'data-role': 'mock-medals' }, [ui.icon('star', 28), bi(got ? B('Con nhận ' + got + ' Huy chương Vàng: ' + fresh.medals + ' cho câu đúng' + (fresh.bonus ? ', ' + fresh.bonus + ' thưởng làm xong đề' : '') + '.',
          'You earned ' + got + ' gold medals: ' + fresh.medals + ' for right answers' + (fresh.bonus ? ', ' + fresh.bonus + ' for finishing' : '') + '.')
          : B('Các câu đúng lần này con đã nhận Vàng ở lần trước rồi.', 'You already got gold for these right answers last time.'), 'strong')]));
        if (g.wrong.length) result.appendChild(h('p', null, [bi(B('Các câu sai đã vào mục ', 'Wrong answers were added to '), 'span'),
          h('a', { href: '#/mistakes/' + exam.course, 'data-act': 'mock-mistakes' }, text('Lỗi hay sai', 'My mistakes', 'span')), text('. Con luyện lại ở đó nhé.', '. Practise them there.', 'span')]));
      }
        if (KL.today && KL.today.examSkills && g.wrong.length) {
          var es = KL.today.examSkills(exam, g), top = es.skills[0];
          var box = h('div.mock-skill', { 'data-role': 'mock-top-skill', 'data-skill': top ? top.skill : null });
          if (top) {
            var nm = { vi: top.name.vi.charAt(0).toUpperCase() + top.name.vi.slice(1), en: top.name.en.charAt(0).toUpperCase() + top.name.en.slice(1) };
            box.appendChild(text('Phần con sai nhiều nhất', 'The part you missed most', 'strong'));
            box.appendChild(bi(B(nm.vi + ': sai ' + top.wrong + '/' + top.total + ' câu.', nm.en + ': ' + top.wrong + ' of ' + top.total + ' wrong.'), 'p'));
            box.appendChild(h('a.btn.btn-primary', { href: '#/today/skill/' + top.skill, 'data-act': 'mock-practise-skill' }, [ui.icon('play', 18), text('Luyện phần này', 'Practise this part', 'span')]));
          } else box.appendChild(text('Các câu sai thuộc phần chưa có bài luyện riêng. Con xem lời giải từng câu và mục Lỗi hay sai nhé.', 'The wrong answers are on parts without their own practice yet. Read each solution and My mistakes.', 'p'));
          result.appendChild(box);
        }
      result.appendChild(h('div.row', null, [
        h('a.btn.btn-primary', { href: '#/mock/' + exam.id, 'data-act': 'mock-again', onclick: function (e) { if ((root.location.hash || '') === '#/mock/' + exam.id) { e.preventDefault(); rerender(); } } }, text('Về trang đề', 'Back to the test page', 'span')),
        h('a.btn', { href: '#/subject/' + exam.course }, text('Về môn học', 'Back to the subject', 'span'))
      ]));
    }
    if (attempt) graded(attempt, attemptIndex, null);
  }
})(typeof window === 'undefined' ? globalThis : window);
