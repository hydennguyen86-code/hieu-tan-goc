#!/usr/bin/env node
/* Coverage of the skill prerequisites (js/skill-graph.js) for Toán 3 and Toán 7: how many skills have a checked earlier step,
 * the longest chains, the cross-grade and cross-subject links, and the skills still without any link (to fill later, never to guess).
 *   node tools/skill-graph-report.js          print the table
 *   node tools/skill-graph-report.js --write  write docs/DO-THI-KY-NANG.md (a test checks the file is current) */
'use strict';
const fs = require('fs');
const path = require('path');
const { load } = require('../tests/helpers');
const ROOT = path.join(__dirname, '..');

function table() {
  const env = load({ lessons: true, exams: true, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/skill-map-sinh7.js', 'js/gen.js', 'js/gen-toan3.js', 'js/today.js', 'js/skill-graph.js'].forEach(env.run);
  const KL = env.KL, T = KL.today, G = KL.skillGraph, COURSES = ['toan3', 'toan7'];
  const cov = G.coverage(COURSES), name = (id) => T.skill(id).name.vi;
  const out = ['# Đồ thị kỹ năng: Toán 3 và Toán 7', '',
    'Tệp này do `node tools/skill-graph-report.js --write` tạo từ `js/skill-graph.js`. Không sửa tay.', '',
    'Mỗi liên hệ “kỹ năng sau ← kỹ năng nền” lấy lời giải thích từ chính phần Sơ đồ (summary links) của bài.',
    'Khi hai bài không có lời nối, liên hệ chỉ được thêm nếu cả hai bài cùng ghi một quy tắc (`proof`, test kiểm chữ).',
    '“Cần học trước” là bài tiền đề trong `lessons/manifest.js`; “Liên hệ” là ý dùng chung, không khoá bài.', '',
    '| Môn | Kỹ năng | Có bước nền | Dẫn tới kỹ năng khác | Cần học trước | Liên hệ | Xuyên lớp | Xuyên môn | Chưa có liên hệ |',
    '|---|---|---|---|---|---|---|---|---|'];
  COURSES.forEach((c) => { const x = cov[c]; out.push(`| ${T.label(c).vi} | ${x.skills} | ${x.withBase} | ${x.leadsOn} | ${x.needs} | ${x.link} | ${x.crossGrade} | ${x.crossSubject} | ${x.alone.length} |`); });
  out.push('', '## Chuỗi dài nhất', '');
  ['ex-order', 'm5-div', 'pq-direct', 'ot-order', 'pdiv-long', 'gr-measure'].forEach((id) => out.push('- ' + G.longestChain(id).map(name).join(' ← ')));
  out.push('- ' + ['pq-direct', 'prop-cross', 'm6-fr-cmp'].map(name).join(' ← ') + ' (xuyên lớp: Toán 6)');
  out.push('', '## Liên hệ xuyên lớp, xuyên môn', '');
  G.edges().filter((e) => e.crossGrade || e.crossSubject).forEach((e) => out.push(`- ${name(e.to)} (${e.toSkill.lesson}) ← ${name(e.from)} (${e.fromSkill.lesson}) · ${e.kind === 'needs' ? 'cần học trước' : 'liên hệ'}`));
  out.push('', '## Kỹ năng chưa có liên hệ nào', '', 'Các bài này chưa có lời nối giữa kỹ năng trong phần Sơ đồ, nên chưa thêm. Khi bài có lời nối, thêm cạnh vào `js/skill-graph.js`.', '');
  COURSES.forEach((c) => { out.push(`- ${T.label(c).vi}: ` + cov[c].alone.map((id) => `${name(id)} (\`${id}\`)`).join('; ')); });
  return out.join('\n') + '\n';
}
module.exports = { table };
if (require.main === module) {
  const text = table();
  if (process.argv.includes('--write')) { fs.writeFileSync(path.join(ROOT, 'docs', 'DO-THI-KY-NANG.md'), text); console.log('docs/DO-THI-KY-NANG.md'); }
  else process.stdout.write(text);
}
