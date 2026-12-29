#!/usr/bin/env node
/* Bảng phủ lộ trình Toán 3 và Toán 7: chủ đề SGK -> kỹ năng -> bài -> câu luyện -> câu thi -> câu ôn biến thể, và vùng thiếu.
 * Sinh từ dữ liệu thật (js/skill-map.js, SKILLS trong js/today.js, lessons/, exams/, drills/). Không sửa tay tệp kết quả.
 *   node tools/skill-coverage.js            # in ra màn hình
 *   node tools/skill-coverage.js --write    # ghi docs/LO-TRINH-TOAN.md (tests/skill-map.test.js kiểm tệp này khớp dữ liệu)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT, pathScripts } = require('../tests/helpers');

function table(science = false) {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/vatly7-on-tap.js', 'drills/hoahoc7-on-tap.js', 'drills/toan3-bang-so-lieu.js', 'drills/toan7-on-tap.js', 'drills/tnxh3-hinh-1.js', 'drills/tnxh3-hinh-2.js', 'drills/tnxh3-hinh-3.js', 'drills/tnxh3-hinh-4.js', 'drills/tnxh3-on-tap.js', 'drills/sinh7-doi-song.js', 'drills/toan8-dai-so-1.js', 'drills/toan8-hinh-1.js', 'drills/toan8-dai-so.js', 'drills/toan8-hinh-xac-suat.js', 'drills/toan8-bai-moi.js', 'drills/hoa8-on-tap.js', 'drills/vatly8-on-tap.js', 'drills/sinh8-co-the.js', 'drills/sinh8-moi-truong.js', 'drills/toan3-bo-sung.js', 'drills/toan7-bo-sung.js', 'drills/sinh7-bo-sung.js', 'drills/tnxh3-bo-sung-1.js', 'drills/tnxh3-bo-sung-2.js', 'drills/tnxh3-bo-sung-3.js', 'drills/toan3-ung-dung-1.js', 'drills/toan3-ung-dung-2.js', 'drills/toan3-ung-dung-3.js', 'drills/toan7-ung-dung-1.js', 'drills/toan7-ung-dung-2.js', 'drills/toan7-ung-dung-3.js', 'drills/vatly7-ung-dung-1.js', 'drills/vatly7-ung-dung-2.js', 'drills/hoahoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-2.js', 'drills/sinhhoc7-ung-dung-3.js', 'drills/tnxh3-ung-dung-1.js', 'drills/tnxh3-ung-dung-2.js', 'drills/tnxh3-ung-dung-3.js', 'drills/tnxh3-ung-dung-4.js', 'drills/tnxh3-ung-dung-5.js', 'drills/toan4-ung-dung-1.js', 'drills/khoahoc4-ung-dung-1.js', 'drills/toan5-ung-dung-1.js', 'drills/khoahoc5-ung-dung-1.js', 'drills/toan6-ung-dung-1.js', 'drills/toan6-ung-dung-2.js', 'drills/vatly6-ung-dung-1.js', 'drills/vatly6-ung-dung-2.js', 'drills/hoahoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-2.js', 'drills/toan8-ung-dung-1.js', 'drills/toan8-ung-dung-2.js', 'drills/toan8-ung-dung-3.js', 'drills/toan8-ung-dung-4.js', 'drills/toan2-ung-dung-1.js', 'drills/tnxh2-ung-dung-1.js', 'drills/toan3-hai-buoc-1.js', 'drills/toan7-hai-buoc-1.js', 'drills/toan3-hai-buoc-2.js', 'drills/toan7-hai-buoc-2.js', 'drills/vatly7-hai-buoc-1.js', 'drills/sinhhoc7-hai-buoc-1.js', 'drills/hoahoc7-hai-buoc-1.js', 'drills/vatly7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-1.js', 'drills/tnxh3-hai-buoc-2.js', 'drills/sinhhoc7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-3.js', 'drills/toan3-hai-buoc-3.js', 'drills/toan7-hai-buoc-3.js', 'drills/toan4-hai-buoc-1.js', 'drills/khoahoc4-hai-buoc-1.js', 'drills/toan5-hai-buoc-1.js', 'drills/khoahoc5-hai-buoc-1.js', 'drills/toan6-hai-buoc-1.js', 'drills/toan6-hai-buoc-2.js', 'drills/sinhhoc6-hai-buoc-1.js', 'drills/hoahoc6-hai-buoc-1.js', 'drills/vatly6-hai-buoc-1.js', 'drills/toan8-hai-buoc-1.js', 'drills/toan8-hai-buoc-2.js', 'drills/toan8-hai-buoc-3.js', 'drills/toan8-hai-buoc-4.js', 'drills/toan1-on-tap.js', 'drills/toan2-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan2-hai-buoc-1.js', 'drills/tnxh2-hai-buoc-1.js', 'drills/toan1-ung-dung-1.js', 'drills/tnxh1-ung-dung-1.js', 'drills/toan3-ket-hop-1.js', 'drills/toan7-ket-hop-1.js', 'drills/toan3-ket-hop-2.js', 'drills/toan7-ket-hop-2.js', 'drills/toan3-ket-hop-3.js', 'drills/toan7-ket-hop-3.js', 'drills/tnxh3-ket-hop-1.js', 'drills/vatly7-ket-hop-1.js', 'drills/tnxh3-ket-hop-2.js', 'drills/hoahoc7-ket-hop-1.js', 'drills/vatly7-ket-hop-2.js', 'drills/tnxh3-ket-hop-3.js', 'drills/sinhhoc7-ket-hop-1.js', 'drills/sinhhoc7-ket-hop-2.js', 'drills/tnxh3-ket-hop-4.js', 'drills/vatly7-ket-hop-3.js', 'drills/toan4-ket-hop-1.js', 'drills/khoahoc4-ket-hop-1.js', 'drills/toan5-ket-hop-1.js', 'drills/khoahoc5-ket-hop-1.js', 'drills/toan6-ket-hop-1.js', 'drills/toan6-ket-hop-2.js', 'drills/hoahoc6-ket-hop-1.js', 'drills/vatly6-ket-hop-1.js', 'drills/sinhhoc6-ket-hop-1.js', 'drills/toan8-ket-hop-1.js', 'drills/toan8-ket-hop-2.js', 'drills/toan2-ket-hop-1.js', 'drills/tnxh2-ket-hop-1.js', 'drills/toan1-ung-dung-2.js', 'drills/tnxh1-ung-dung-2.js', 'drills/toan3-uoc-luong-1.js', 'drills/toan3-uoc-luong-2.js', 'drills/toan7-uoc-luong-1.js', 'drills/toan7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-1.js', 'drills/vatly7-uoc-luong-1.js', 'drills/tnxh3-uoc-luong-2.js', 'drills/hoahoc7-uoc-luong-1.js', 'drills/vatly7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-3.js', 'drills/sinhhoc7-uoc-luong-1.js', 'drills/sinhhoc7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-4.js', 'drills/toan4-uoc-luong-1.js', 'drills/vatly7-uoc-luong-3.js', 'drills/khoahoc4-uoc-luong-1.js', 'drills/toan5-uoc-luong-1.js', 'drills/khoahoc5-uoc-luong-1.js', 'drills/toan6-uoc-luong-1.js', 'drills/toan6-uoc-luong-2.js', 'drills/hoahoc6-uoc-luong-1.js', 'drills/vatly6-uoc-luong-1.js', 'drills/sinhhoc6-uoc-luong-1.js', 'drills/toan8-uoc-luong-1.js', 'drills/toan8-uoc-luong-2.js', 'drills/toan2-uoc-luong-1.js', 'drills/tnxh2-uoc-luong-1.js', 'drills/toan1-uoc-luong-1.js', 'drills/tnxh1-uoc-luong-1.js', 'drills/toan3-tim-loi-1.js', 'drills/toan3-tim-loi-2.js', 'drills/toan7-tim-loi-1.js', 'drills/toan7-tim-loi-2.js', 'drills/tnxh3-tim-loi-1.js', 'drills/tnxh3-tim-loi-2.js', 'drills/tnxh3-tim-loi-3.js', 'drills/tnxh3-tim-loi-4.js', 'drills/vatly7-tim-loi-1.js', 'drills/hoahoc7-tim-loi-1.js', 'drills/vatly7-tim-loi-2.js', 'drills/vatly7-tim-loi-3.js', 'drills/toan4-tim-loi-1.js', 'drills/toan4-tim-loi-2.js', 'drills/toan4-tim-loi-3.js', 'drills/toan4-tim-loi-4.js', 'drills/khoahoc4-tim-loi-1.js', 'drills/khoahoc4-tim-loi-2.js', 'drills/khoahoc4-tim-loi-3.js', 'drills/toan5-tim-loi-1.js', 'drills/toan5-tim-loi-2.js', 'drills/toan5-tim-loi-3.js', 'drills/toan5-tim-loi-4.js', 'drills/toan5-tim-loi-5.js', 'drills/khoahoc5-tim-loi-1.js', 'drills/khoahoc5-tim-loi-2.js', 'drills/khoahoc5-tim-loi-3.js', 'drills/khoahoc5-tim-loi-4.js', 'drills/toan6-tim-loi-1.js', 'drills/toan6-tim-loi-2.js', 'drills/hoahoc6-tim-loi-1.js', 'drills/vatly6-tim-loi-1.js', 'drills/sinhhoc6-tim-loi-1.js', 'drills/toan8-tim-loi-1.js', 'drills/toan8-tim-loi-2.js', 'drills/toan2-tim-loi-1.js', 'drills/toan2-tim-loi-2.js', 'drills/toan2-tim-loi-3.js', 'drills/toan2-tim-loi-4.js', 'drills/toan2-tim-loi-5.js', 'drills/tnxh2-tim-loi-1.js', 'drills/toan1-tim-loi-1.js', 'drills/tnxh1-tim-loi-1.js', 'drills/toan2-bai-moi-1.js', 'drills/tnxh2-bai-moi-1.js', 'drills/toan1-bai-moi-1.js', 'drills/tnxh1-bai-moi-1.js', 'drills/toan2-bai-moi-2.js', 'drills/tnxh2-bai-moi-2.js', 'drills/toan1-bai-moi-2.js', 'drills/tnxh1-bai-moi-2.js', 'drills/toan1-bai-moi-3.js', 'drills/tnxh1-bai-moi-3.js', 'drills/toan1-bai-moi-4.js', 'drills/tnxh1-bai-moi-4.js', 'drills/toan1-bai-moi-5.js', 'drills/toan1-bai-moi-6.js', 'drills/toan1-bai-moi-7.js', 'drills/toan1-bai-moi-8.js', 'drills/tnxh1-bai-moi-6.js', 'drills/tnxh1-bai-moi-7.js', 'drills/tnxh1-bai-moi-8.js', 'drills/toan1-bai-moi-9.js', 'drills/toan1-bai-moi-10.js', 'drills/toan1-bai-moi-11.js', 'drills/toan1-bai-moi-12.js', 'drills/toan1-bai-moi-13.js', 'drills/toan1-bai-moi-14.js', 'drills/toan1-bai-moi-15.js', 'drills/toan1-bai-moi-16.js', 'drills/toan1-bai-moi-17.js', 'drills/toan1-bai-moi-18.js', 'drills/toan1-bai-moi-19.js', 'drills/toan1-bai-moi-20.js', 'drills/tnxh1-bai-moi-9.js', 'drills/tnxh1-bai-moi-10.js', 'drills/tnxh1-bai-moi-11.js', 'drills/tnxh1-bai-moi-12.js', 'drills/tnxh1-bai-moi-13.js', 'drills/tnxh1-bai-moi-14.js', 'drills/tnxh1-bai-moi-15.js', 'drills/tnxh1-bai-moi-16.js', 'drills/tnxh1-bai-moi-17.js', 'drills/tnxh1-bai-moi-5.js', 'drills/toan2-bai-moi-3.js', 'drills/tnxh2-bai-moi-3.js', 'drills/toan2-bai-moi-4.js', 'drills/tnxh2-bai-moi-4.js', 'drills/toan2-bai-moi-5.js', 'drills/tnxh2-bai-moi-5.js', 'drills/toan2-bai-moi-6.js', 'drills/tnxh2-bai-moi-6.js', 'drills/toan2-bai-moi-7.js', 'drills/toan4-bai-moi-1.js', 'drills/khoahoc4-bai-moi-1.js', 'drills/toan5-bai-moi-1.js', 'drills/toan5-bai-moi-2.js', 'drills/khoahoc5-bai-moi-1.js', 'drills/toan4-bai-moi-2.js', 'drills/khoahoc4-bai-moi-2.js', 'drills/toan5-bai-moi-3.js', 'drills/khoahoc5-bai-moi-2.js', 'drills/toan4-bai-moi-3.js', 'drills/khoahoc4-bai-moi-3.js', 'drills/toan4-bai-moi-4.js', 'drills/toan5-bai-moi-4.js', 'drills/khoahoc5-bai-moi-3.js', 'drills/toan5-bai-moi-5.js', 'drills/khoahoc5-bai-moi-4.js', 'drills/toan4-bai-moi-5.js', 'drills/khoahoc4-bai-moi-4.js', 'drills/toan4-bai-moi-6.js', 'drills/toan5-bai-moi-6.js', 'drills/khoahoc5-bai-moi-5.js', 'drills/toan4-bai-moi-7.js', 'drills/toan5-bai-moi-7.js', 'drills/khoahoc4-bai-moi-5.js', 'drills/khoahoc5-bai-moi-6.js', 'drills/toan4-bai-moi-8.js', 'drills/toan5-bai-moi-8.js', 'drills/khoahoc4-bai-moi-6.js', 'drills/toan4-bai-moi-9.js', 'drills/toan5-bai-moi-9.js', 'drills/toan4-bai-moi-10.js', 'drills/toan5-bai-moi-10.js', 'drills/khoahoc4-bai-moi-7.js', 'drills/khoahoc5-bai-moi-7.js', 'drills/toan4-bai-moi-11.js', 'drills/toan5-bai-moi-11.js', 'drills/khoahoc4-bai-moi-8.js', 'drills/khoahoc5-bai-moi-8.js', 'drills/toan4-bai-moi-12.js', 'drills/toan5-bai-moi-12.js', 'drills/khoahoc4-bai-moi-9.js', 'drills/khoahoc5-bai-moi-9.js', 'drills/toan4-bai-moi-13.js', 'drills/toan5-bai-moi-13.js', 'drills/khoahoc4-bai-moi-10.js', 'drills/khoahoc5-bai-moi-10.js', 'drills/toan4-bai-moi-14.js', 'drills/toan5-bai-moi-14.js', 'drills/khoahoc4-bai-moi-11.js', 'drills/khoahoc5-bai-moi-11.js', 'drills/toan4-bai-moi-15.js', 'drills/toan5-bai-moi-15.js', 'drills/khoahoc4-bai-moi-12.js', 'drills/khoahoc5-bai-moi-12.js', 'drills/toan4-bai-moi-16.js', 'drills/toan5-bai-moi-16.js', 'drills/khoahoc5-bai-moi-13.js', 'drills/toan4-bai-moi-17.js', 'drills/toan5-bai-moi-17.js', 'drills/khoahoc5-bai-moi-14.js', 'drills/toan4-bai-moi-18.js', 'drills/toan5-bai-moi-18.js', 'drills/khoahoc5-bai-moi-15.js', 'drills/toan2-bai-moi-8.js', 'drills/toan2-bai-moi-9.js', 'drills/toan2-bai-moi-10.js', 'drills/toan2-bai-moi-11.js', 'drills/tnxh2-bai-moi-7.js', 'drills/tnxh2-bai-moi-8.js', 'drills/tnxh2-bai-moi-9.js', 'drills/tnxh2-bai-moi-10.js', 'drills/tnxh2-tim-loi-2.js', 'drills/tnxh2-tim-loi-3.js', 'drills/tnxh2-tim-loi-4.js', 'drills/sinhhoc7-tim-loi-1.js', 'drills/sinhhoc7-tim-loi-2.js', 'drills/tnxh2-on-tap.js', 'drills/toan4-on-tap.js', 'drills/toan5-on-tap.js', 'drills/khoahoc4-on-tap.js', 'drills/khoahoc5-on-tap.js', 'drills/sinh9-on-tap.js', 'drills/vatly9-on-tap.js', 'drills/hoa9-on-tap.js', 'drills/sinh6-on-tap.js', 'drills/vatly6-on-tap.js', 'drills/hoa6-on-tap.js', 'drills/toan6-hoc-ki-1.js', 'drills/toan6-hoc-ki-2.js', 'drills/toan9-hoc-ki-1.js', 'drills/toan9-hoc-ki-2.js', 'js/drills.js', 'drills/toan3-on-cuoi-nam.js', 'drills/toan3-hoc-ki-1.js', 'drills/toan7-dinh-li-do-day.js', ...pathScripts()].forEach(env.run);
  const KL = env.KL, T = KL.today, out = [];
  if (science) { env.run("js/components.js"); env.run("js/semester-review.js"); }
  const short = (s, n) => { s = String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  out.push(science ? '# Lộ trình Hóa học 7 và Vật lý 7: bảng phủ kỹ năng' : '# Lộ trình Toán 3 và Toán 7: bảng phủ kỹ năng');
  out.push('');
  out.push(science
    ? 'Tự sinh bằng `node tools/skill-coverage.js --science --write`. Câu thi gồm đề ôn học kì 1 và phần liên quan trong thi thử học kì 2.'
    : 'Tệp này **tự sinh** bằng `node tools/skill-coverage.js --write` (test `tests/skill-map.test.js` báo lỗi khi tệp cũ hơn dữ liệu). Đừng sửa tay.');
  out.push('');
  out.push('Cột: **Câu bài** = câu kiểm tra nhanh / luyện tập / vận dụng của bài gắn với kỹ năng. **Bộ luyện** = câu trong bộ luyện kỹ năng (Toán 7, Hoá học 7). **Câu thi** = câu riêng của đề thi thử đã gắn kỹ năng (cả câu mượn từ bài). **Ôn biến thể** = số câu khác cùng kỹ năng còn dùng được để hỏi lại sau khi bé đã làm một câu (bài + bộ luyện, trừ 1).' + (science ? '' : ' **Sinh câu** = số mẫu câu sinh theo tham số (`js/gen-toan3.js`, `js/gen-toan7-*.js`); mỗi mẫu cho thêm câu mới không giới hạn.'));
  out.push('');
  for (const course of science ? ['hoahoc7', 'vatly7', 'sinhhoc7'] : ['toan3', 'toan7']) {
    const c = KL.courses.get(course), skills = T.SKILLS.filter((s) => s.course === course);
    const examQs = {}, untagged = [];
    const examPrefix = science ? 'khtn7-' : course + '-';
    KL.mockExams.FILES.filter((f) => f.startsWith(examPrefix)).forEach((f) => {
      const exam = KL.mockExams.get(f);
      KL.mockExams.items(exam).forEach((it) => {
        const s = it.lesson ? T.skillOf(it.lesson, it.ref) : T.skillOf('exam:' + f, it.key);
        if (s.fallback) {
          if (!science || T.inCourse(it.review || it.lesson, course)) untagged.push({ exam: f, key: it.key, prompt: it.question && it.question.prompt && it.question.prompt.vi });
          return;
        }
        if (s.course === course) (examQs[s.id] = examQs[s.id] || []).push(f.replace(examPrefix, ''));
      });
    });
    if (science) KL.semesterExams.science7.groups().forEach((group) => group.items.forEach((it) => {
      const skill = T.skillOf(it.lesson, it.question.id);
      if (skill.course === course) (examQs[skill.id] = examQs[skill.id] || []).push('HK1');
    }));
    out.push('## ' + c.full.vi);
    out.push('');
    out.push('| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể |' + (science ? '' : ' Sinh câu |'));
    out.push('|---|---|---|---|---|---|---|' + (science ? '' : '---|'));
    let nSkill = 0, nQ = 0;
    const gaps = [];
    c.chapters.forEach((ch) => ch.ids.forEach((lessonId) => {
      skills.filter((s) => s.lesson === lessonId).forEach((s) => {
        const pool = T.poolOf(s).filter((x) => x.src !== 'gen'), lessonN = pool.filter((x) => x.src === 'lesson').length, drillN = pool.length - lessonN;
        const genN = KL.gen.templates(s.id).length;
        const ex = examQs[s.id] || [], perExam = {};
        ex.forEach((e) => { perExam[e] = (perExam[e] || 0) + 1; });
        const exText = Object.keys(perExam).sort().map((e) => e + '×' + perExam[e]).join(', ') || '—';
        nSkill++; nQ += lessonN;
        out.push('| ' + ch.title.vi + ' | ' + lessonId + ' | `' + s.id + '` ' + s.name.vi + ' | ' + lessonN + ' | ' + (drillN || '—') + ' | ' + exText + ' | ' + Math.max(0, pool.length - 1) + ' |' + (science ? '' : ' ' + (genN || '—') + ' |'));
        if (!ex.length && !science) gaps.push('`' + s.id + '` (' + s.name.vi + '): chưa có câu trong đề thi thử.');
        if (pool.length < 3 && !genN) gaps.push('`' + s.id + '` (' + s.name.vi + '): chỉ ' + pool.length + ' câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.');
      });
    }));
    out.push('');
    out.push(nSkill + ' kỹ năng, ' + nQ + ' câu bài đã gắn kỹ năng.');
    out.push('');
    const req = KL.skillMap.yccd && KL.skillMap.yccd[course];
    if (req) {
      out.push('### Yêu cầu cần đạt (Chương trình 2018)');
      out.push('');
      const YSRC = { toan3: ['lớp 3', 'js/skill-map.js'], toan7: ['lớp 7', 'js/yccd-toan7.js'], sinhhoc7: ['KHTN 7, chủ đề Vật sống', 'js/skill-map-sinh7.js'], vatly7: ['KHTN 7, phần Vật lý (K6-LUC-1 là ô Lực của bảng lớp 6, dùng cho bài ôn)', 'js/skill-map.js'], hoahoc7: ['KHTN 7, phần Hoá học', 'js/skill-map.js'] }[course] || [course, 'KL.skillMap.yccd'];
      out.push('Mỗi mã là một ô "nội dung" của bảng yêu cầu cần đạt ' + YSRC[0] + ' (Thông tư 32/2018/TT-BGDĐT); nguyên văn các yêu cầu ở `' + YSRC[1] + '`.' + (req.every((y) => y.checked) ? '' : ' Mã chưa đối chiếu nguyên văn: ' + req.filter((y) => !y.checked).map((y) => y.id).join(', ') + '.'));
      out.push('');
      out.push('| Mã | Mạch | Nội dung | Số yêu cầu | Kỹ năng | Câu bài | Sinh câu |');
      out.push('|---|---|---|---|---|---|---|');
      req.forEach((y) => {
        const ss = skills.filter((s) => s.yccd === y.id);
        const qn = ss.reduce((n, s) => n + s.qs.length, 0), gn = ss.reduce((n, s) => n + KL.gen.templates(s.id).length, 0);
        out.push('| ' + y.id + ' | ' + y.strand + ' | ' + y.content + ' | ' + y.vi.length + ' | ' + (ss.map((s) => '`' + s.id + '`').join(', ') || '**chưa có bài**') + ' | ' + qn + ' | ' + (gn || '—') + ' |');
      });
      out.push('');
      const loose = skills.filter((s) => !s.yccd).map((s) => '`' + s.id + '`');
      if (loose.length) { out.push('Kỹ năng ngoài yêu cầu lớp 3 (phần mở rộng): ' + loose.join(', ') + '.'); out.push(''); }
    }
    const plan = T.placementPlan(course);
    out.push('### "Con đang ở đâu?" (' + plan.length + ' câu)');
    out.push('');
    plan.forEach((x) => out.push('- ' + KL.skillMap.clusters[course].find((k) => k.id === x.cluster).name.vi + ' · `' + x.skill + '` · ' + x.lesson + '/' + x.q + ': ' + short(x.question.prompt.vi, 70)));
    out.push('');
    out.push('### Vùng thiếu');
    out.push('');
    if (science) out.push('Hóa học có đường luyện từ đề ôn KHTN 7 học kì 1. Đề tháng 1–5 tập trung vào Từ và Sinh học; báo cáo không tính câu Sinh học vào hai môn này.');
    else out.push('Đề thi thử hiện chỉ có cho học kỳ 2 (5 đề, tháng 1–5), nên các kỹ năng học kỳ 1 không có câu thi là đúng phạm vi đề, không phải lỗi gắn.');
    out.push('');
    gaps.forEach((g) => out.push('- ' + g));
    if (untagged.length) {
      out.push('- Câu thi thử chưa gắn kỹ năng (chủ đề chưa có bài trong app; sau khi nộp đề, câu sai loại này chỉ mở được mục "Lỗi hay sai" của đề):');
      untagged.forEach((u) => out.push('  - ' + u.exam + '/' + u.key + ': ' + short(u.prompt, 70)));
    }
    if (course === 'toan7') {
      const drillUntagged = [];
      KL.drillSets.toan7.forEach((set) => KL.semesterExams[set].groups.forEach((g) => g.items.forEach((it) => {
        if (!(KL.skillMap.tags[set] || {})[it.question.id]) drillUntagged.push(set + '/' + it.question.id);
      })));
      out.push('- Câu bộ luyện chưa gắn kỹ năng (phần trăm, tỉ lệ bản đồ, trung bình cộng, thứ tự phép tính: ngoài các bài hiện có): ' + drillUntagged.length + ' câu: ' + drillUntagged.join(', ') + '.');
    }
    out.push('');
  }
  const content = out.join('\n');
  return science ? content.trimEnd() + '\n' : content;
}

module.exports = { table };
if (require.main === module) {
  const science = process.argv.includes('--science'), md = table(science);
  const dest = science ? 'docs/LO-TRINH-KHTN7.md' : 'docs/LO-TRINH-TOAN.md';
  if (process.argv.includes('--write')) { fs.writeFileSync(path.join(ROOT, dest), md); console.log('wrote ' + dest); }
  else process.stdout.write(md);
}
