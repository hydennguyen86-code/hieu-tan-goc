#!/usr/bin/env node
/* Bảng phủ lộ trình Toán 3 và Toán 7: chủ đề SGK -> kỹ năng -> bài -> câu luyện -> câu thi -> câu ôn biến thể, và vùng thiếu.
 * Sinh từ dữ liệu thật (js/skill-map.js, SKILLS trong js/today.js, lessons/, exams/, drills/). Không sửa tay tệp kết quả.
 *   node tools/skill-coverage.js            # in ra màn hình
 *   node tools/skill-coverage.js --write    # ghi docs/LO-TRINH-TOAN.md (tests/skill-map.test.js kiểm tệp này khớp dữ liệu)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('../tests/helpers');

function table() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['drills/toan7-skills.js', 'js/drills.js', 'js/skill-map.js', 'js/today.js'].forEach(env.run);
  const KL = env.KL, T = KL.today, out = [];
  const short = (s, n) => { s = String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  out.push('# Lộ trình Toán 3 và Toán 7: bảng phủ kỹ năng');
  out.push('');
  out.push('Tệp này **tự sinh** bằng `node tools/skill-coverage.js --write` (test `tests/skill-map.test.js` báo lỗi khi tệp cũ hơn dữ liệu). Đừng sửa tay.');
  out.push('');
  out.push('Cột: **Câu bài** = câu kiểm tra nhanh / luyện tập / vận dụng của bài gắn với kỹ năng. **Bộ luyện** = câu trong bộ luyện kỹ năng (chỉ Toán 7). **Câu thi** = câu riêng của đề thi thử đã gắn kỹ năng (cả câu mượn từ bài). **Ôn biến thể** = số câu khác cùng kỹ năng còn dùng được để hỏi lại sau khi bé đã làm một câu (bài + bộ luyện, trừ 1).');
  out.push('');
  for (const course of ['toan3', 'toan7']) {
    const c = KL.courses.get(course), skills = T.SKILLS.filter((s) => s.course === course);
    const examQs = {}, untagged = [];
    KL.mockExams.FILES.filter((f) => f.startsWith(course + '-')).forEach((f) => {
      const exam = KL.mockExams.get(f);
      KL.mockExams.items(exam).forEach((it) => {
        const s = it.lesson ? T.skillOf(it.lesson, it.ref) : T.skillOf('exam:' + f, it.key);
        if (s.fallback) { untagged.push({ exam: f, key: it.key, prompt: it.question && it.question.prompt && it.question.prompt.vi }); return; }
        (examQs[s.id] = examQs[s.id] || []).push(f.replace(course + '-', ''));
      });
    });
    out.push('## ' + c.full.vi);
    out.push('');
    out.push('| Chủ đề SGK | Bài | Kỹ năng | Câu bài | Bộ luyện | Câu thi | Ôn biến thể |');
    out.push('|---|---|---|---|---|---|---|');
    let nSkill = 0, nQ = 0;
    const gaps = [];
    c.chapters.forEach((ch) => ch.ids.forEach((lessonId) => {
      skills.filter((s) => s.lesson === lessonId).forEach((s) => {
        const pool = T.poolOf(s), lessonN = pool.filter((x) => x.src === 'lesson').length, drillN = pool.length - lessonN;
        const ex = examQs[s.id] || [], perExam = {};
        ex.forEach((e) => { perExam[e] = (perExam[e] || 0) + 1; });
        const exText = Object.keys(perExam).sort().map((e) => e + '×' + perExam[e]).join(', ') || '—';
        nSkill++; nQ += lessonN;
        out.push('| ' + ch.title.vi + ' | ' + lessonId + ' | `' + s.id + '` ' + s.name.vi + ' | ' + lessonN + ' | ' + (drillN || '—') + ' | ' + exText + ' | ' + Math.max(0, pool.length - 1) + ' |');
        if (!ex.length) gaps.push('`' + s.id + '` (' + s.name.vi + '): chưa có câu trong đề thi thử.');
        if (pool.length < 3) gaps.push('`' + s.id + '` (' + s.name.vi + '): chỉ ' + pool.length + ' câu, chưa đủ để vừa luyện vừa hỏi lại bằng câu khác.');
      });
    }));
    out.push('');
    out.push(nSkill + ' kỹ năng, ' + nQ + ' câu bài đã gắn kỹ năng.');
    out.push('');
    const plan = T.placementPlan(course);
    out.push('### "Con đang ở đâu?" (' + plan.length + ' câu)');
    out.push('');
    plan.forEach((x) => out.push('- ' + KL.skillMap.clusters[course].find((k) => k.id === x.cluster).name.vi + ' · `' + x.skill + '` · ' + x.lesson + '/' + x.q + ': ' + short(x.question.prompt.vi, 70)));
    out.push('');
    out.push('### Vùng thiếu');
    out.push('');
    out.push('Đề thi thử hiện chỉ có cho học kỳ 2 (5 đề, tháng 1–5), nên các kỹ năng học kỳ 1 không có câu thi là đúng phạm vi đề, không phải lỗi gắn.');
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
  return out.join('\n');
}

module.exports = { table };
if (require.main === module) {
  const md = table();
  if (process.argv.includes('--write')) { fs.writeFileSync(path.join(ROOT, 'docs/LO-TRINH-TOAN.md'), md); console.log('wrote docs/LO-TRINH-TOAN.md'); }
  else process.stdout.write(md);
}
