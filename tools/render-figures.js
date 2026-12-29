#!/usr/bin/env node
/* Chụp ảnh mọi hình SVG của một bài để soát bằng mắt (không cần mở app).
 *   node tools/render-figures.js <lessonId> [both|vi|en] [thư mục ra]
 * Ra: <thư mục>/<lessonId>-<lang>.png (một trang dài, mỗi hình có nhãn chỗ dùng) và .html cùng tên.
 * Đề thi thử: node tools/render-figures.js exam:<id> [both|vi|en] (hình của mọi câu, kể cả câu mượn từ bài học).
 * Bộ luyện: node tools/render-figures.js luyen-<id bộ> [both|vi|en] (drills/*.js).
 * Mặc định lang = both (chế độ Việt + Anh: chữ tiếng Anh nằm DƯỚI chữ Việt, hình phải chừa chỗ).
 * Cần Google Chrome (macOS: /Applications/Google Chrome.app).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const url = require('url');
const { execFileSync } = require('child_process');
const { load, ROOT } = require('../tests/helpers');

const [id, lang = 'both', outArg] = process.argv.slice(2);
if (!id) { console.error('usage: node tools/render-figures.js <lessonId> [both|vi|en] [outDir]'); process.exit(2); }
const outDir = path.resolve(outArg || path.join(ROOT, 'scratchpad', 'renders'));
fs.mkdirSync(outDir, { recursive: true });

const figs = [];
function add(where, f) { if (f && typeof f.svg === 'string') figs.push({ where, svg: f.svg, text: f.text }); }
const drillId = id.indexOf('luyen-') === 0 ? id : null;            // drill set: node tools/render-figures.js luyen-on-cuoi-nam-toan3
const examId = id.indexOf('exam:') === 0 ? id.slice(5) : drillId;   // monthly mock exam: node tools/render-figures.js exam:toan3-t1
const env = examId ? load({ lessons: true, exams: drillId ? [] : [examId] }) : load({ lessons: [id] }), KL = env.KL;
if (drillId) ['drills/toan7-skills.js', 'drills/sinhhoc7-skills.js', 'drills/sinh7-doi-song.js', 'drills/toan-ky-nang-them.js', 'drills/toan8-dai-so-1.js', 'drills/toan8-hinh-1.js', 'drills/toan8-dai-so.js', 'drills/toan8-hinh-xac-suat.js', 'drills/toan8-bai-moi.js', 'drills/hoa8-on-tap.js', 'drills/vatly8-on-tap.js', 'drills/sinh8-co-the.js', 'drills/sinh8-moi-truong.js', 'drills/toan3-bo-sung.js', 'drills/toan7-bo-sung.js', 'drills/sinh7-bo-sung.js', 'drills/tnxh3-bo-sung-1.js', 'drills/tnxh3-bo-sung-2.js', 'drills/tnxh3-bo-sung-3.js', 'drills/toan3-ung-dung-1.js', 'drills/toan3-ung-dung-2.js', 'drills/toan3-ung-dung-3.js', 'drills/toan7-ung-dung-1.js', 'drills/toan7-ung-dung-2.js', 'drills/toan7-ung-dung-3.js', 'drills/vatly7-ung-dung-1.js', 'drills/vatly7-ung-dung-2.js', 'drills/hoahoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-2.js', 'drills/sinhhoc7-ung-dung-3.js', 'drills/tnxh3-ung-dung-1.js', 'drills/tnxh3-ung-dung-2.js', 'drills/tnxh3-ung-dung-3.js', 'drills/tnxh3-ung-dung-4.js', 'drills/tnxh3-ung-dung-5.js', 'drills/toan4-ung-dung-1.js', 'drills/khoahoc4-ung-dung-1.js', 'drills/toan5-ung-dung-1.js', 'drills/khoahoc5-ung-dung-1.js', 'drills/toan6-ung-dung-1.js', 'drills/toan6-ung-dung-2.js', 'drills/vatly6-ung-dung-1.js', 'drills/vatly6-ung-dung-2.js', 'drills/hoahoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-1.js', 'drills/sinhhoc6-ung-dung-2.js', 'drills/toan8-ung-dung-1.js', 'drills/toan8-ung-dung-2.js', 'drills/toan8-ung-dung-3.js', 'drills/toan8-ung-dung-4.js', 'drills/toan2-ung-dung-1.js', 'drills/tnxh2-ung-dung-1.js', 'drills/toan3-hai-buoc-1.js', 'drills/toan7-hai-buoc-1.js', 'drills/toan3-hai-buoc-2.js', 'drills/toan7-hai-buoc-2.js', 'drills/vatly7-hai-buoc-1.js', 'drills/sinhhoc7-hai-buoc-1.js', 'drills/hoahoc7-hai-buoc-1.js', 'drills/vatly7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-1.js', 'drills/tnxh3-hai-buoc-2.js', 'drills/sinhhoc7-hai-buoc-2.js', 'drills/tnxh3-hai-buoc-3.js', 'drills/toan3-hai-buoc-3.js', 'drills/toan7-hai-buoc-3.js', 'drills/toan4-hai-buoc-1.js', 'drills/khoahoc4-hai-buoc-1.js', 'drills/toan5-hai-buoc-1.js', 'drills/khoahoc5-hai-buoc-1.js', 'drills/toan6-hai-buoc-1.js', 'drills/toan6-hai-buoc-2.js', 'drills/sinhhoc6-hai-buoc-1.js', 'drills/hoahoc6-hai-buoc-1.js', 'drills/vatly6-hai-buoc-1.js', 'drills/toan8-hai-buoc-1.js', 'drills/toan8-hai-buoc-2.js', 'drills/toan8-hai-buoc-3.js', 'drills/toan8-hai-buoc-4.js', 'drills/toan1-on-tap.js', 'drills/toan2-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan2-hai-buoc-1.js', 'drills/tnxh2-hai-buoc-1.js', 'drills/toan1-ung-dung-1.js', 'drills/tnxh1-ung-dung-1.js', 'drills/toan3-ket-hop-1.js', 'drills/toan7-ket-hop-1.js', 'drills/toan3-ket-hop-2.js', 'drills/toan7-ket-hop-2.js', 'drills/toan3-ket-hop-3.js', 'drills/toan7-ket-hop-3.js', 'drills/tnxh3-ket-hop-1.js', 'drills/vatly7-ket-hop-1.js', 'drills/tnxh3-ket-hop-2.js', 'drills/hoahoc7-ket-hop-1.js', 'drills/vatly7-ket-hop-2.js', 'drills/tnxh3-ket-hop-3.js', 'drills/sinhhoc7-ket-hop-1.js', 'drills/sinhhoc7-ket-hop-2.js', 'drills/tnxh3-ket-hop-4.js', 'drills/vatly7-ket-hop-3.js', 'drills/toan4-ket-hop-1.js', 'drills/khoahoc4-ket-hop-1.js', 'drills/toan5-ket-hop-1.js', 'drills/khoahoc5-ket-hop-1.js', 'drills/toan6-ket-hop-1.js', 'drills/toan6-ket-hop-2.js', 'drills/hoahoc6-ket-hop-1.js', 'drills/vatly6-ket-hop-1.js', 'drills/sinhhoc6-ket-hop-1.js', 'drills/toan8-ket-hop-1.js', 'drills/toan8-ket-hop-2.js', 'drills/toan2-ket-hop-1.js', 'drills/tnxh2-ket-hop-1.js', 'drills/toan1-ung-dung-2.js', 'drills/tnxh1-ung-dung-2.js', 'drills/toan3-uoc-luong-1.js', 'drills/toan3-uoc-luong-2.js', 'drills/toan7-uoc-luong-1.js', 'drills/toan7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-1.js', 'drills/vatly7-uoc-luong-1.js', 'drills/tnxh3-uoc-luong-2.js', 'drills/hoahoc7-uoc-luong-1.js', 'drills/vatly7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-3.js', 'drills/sinhhoc7-uoc-luong-1.js', 'drills/sinhhoc7-uoc-luong-2.js', 'drills/tnxh3-uoc-luong-4.js', 'drills/toan4-uoc-luong-1.js', 'drills/vatly7-uoc-luong-3.js', 'drills/khoahoc4-uoc-luong-1.js', 'drills/toan5-uoc-luong-1.js', 'drills/khoahoc5-uoc-luong-1.js', 'drills/toan6-uoc-luong-1.js', 'drills/toan6-uoc-luong-2.js', 'drills/hoahoc6-uoc-luong-1.js', 'drills/vatly6-uoc-luong-1.js', 'drills/sinhhoc6-uoc-luong-1.js', 'drills/toan8-uoc-luong-1.js', 'drills/toan8-uoc-luong-2.js', 'drills/toan2-uoc-luong-1.js', 'drills/tnxh2-uoc-luong-1.js', 'drills/toan1-uoc-luong-1.js', 'drills/tnxh1-uoc-luong-1.js', 'drills/toan3-tim-loi-1.js', 'drills/toan3-tim-loi-2.js', 'drills/toan7-tim-loi-1.js', 'drills/toan7-tim-loi-2.js', 'drills/tnxh3-tim-loi-1.js', 'drills/tnxh3-tim-loi-2.js', 'drills/tnxh3-tim-loi-3.js', 'drills/tnxh3-tim-loi-4.js', 'drills/vatly7-tim-loi-1.js', 'drills/hoahoc7-tim-loi-1.js', 'drills/vatly7-tim-loi-2.js', 'drills/vatly7-tim-loi-3.js', 'drills/toan4-tim-loi-1.js', 'drills/toan4-tim-loi-2.js', 'drills/toan4-tim-loi-3.js', 'drills/toan4-tim-loi-4.js', 'drills/khoahoc4-tim-loi-1.js', 'drills/khoahoc4-tim-loi-2.js', 'drills/khoahoc4-tim-loi-3.js', 'drills/toan5-tim-loi-1.js', 'drills/toan5-tim-loi-2.js', 'drills/toan5-tim-loi-3.js', 'drills/toan5-tim-loi-4.js', 'drills/toan5-tim-loi-5.js', 'drills/khoahoc5-tim-loi-1.js', 'drills/khoahoc5-tim-loi-2.js', 'drills/khoahoc5-tim-loi-3.js', 'drills/khoahoc5-tim-loi-4.js', 'drills/toan6-tim-loi-1.js', 'drills/toan6-tim-loi-2.js', 'drills/hoahoc6-tim-loi-1.js', 'drills/vatly6-tim-loi-1.js', 'drills/sinhhoc6-tim-loi-1.js', 'drills/toan8-tim-loi-1.js', 'drills/toan8-tim-loi-2.js', 'drills/toan2-tim-loi-1.js', 'drills/toan2-tim-loi-2.js', 'drills/toan2-tim-loi-3.js', 'drills/toan2-tim-loi-4.js', 'drills/toan2-tim-loi-5.js', 'drills/tnxh2-tim-loi-1.js', 'drills/toan1-tim-loi-1.js', 'drills/tnxh1-tim-loi-1.js', 'drills/toan2-bai-moi-1.js', 'drills/tnxh2-bai-moi-1.js', 'drills/toan1-bai-moi-1.js', 'drills/tnxh1-bai-moi-1.js', 'drills/toan2-bai-moi-2.js', 'drills/tnxh2-bai-moi-2.js', 'drills/toan1-bai-moi-2.js', 'drills/tnxh1-bai-moi-2.js', 'drills/toan1-bai-moi-3.js', 'drills/tnxh1-bai-moi-3.js', 'drills/toan1-bai-moi-4.js', 'drills/tnxh1-bai-moi-4.js', 'drills/toan1-bai-moi-5.js', 'drills/toan1-bai-moi-6.js', 'drills/toan1-bai-moi-7.js', 'drills/toan1-bai-moi-8.js', 'drills/tnxh1-bai-moi-6.js', 'drills/tnxh1-bai-moi-7.js', 'drills/tnxh1-bai-moi-8.js', 'drills/toan1-bai-moi-9.js', 'drills/toan1-bai-moi-10.js', 'drills/toan1-bai-moi-11.js', 'drills/toan1-bai-moi-12.js', 'drills/toan1-bai-moi-13.js', 'drills/toan1-bai-moi-14.js', 'drills/toan1-bai-moi-15.js', 'drills/toan1-bai-moi-16.js', 'drills/toan1-bai-moi-17.js', 'drills/toan1-bai-moi-18.js', 'drills/toan1-bai-moi-19.js', 'drills/toan1-bai-moi-20.js', 'drills/tnxh1-bai-moi-9.js', 'drills/tnxh1-bai-moi-10.js', 'drills/tnxh1-bai-moi-11.js', 'drills/tnxh1-bai-moi-12.js', 'drills/tnxh1-bai-moi-13.js', 'drills/tnxh1-bai-moi-14.js', 'drills/tnxh1-bai-moi-15.js', 'drills/tnxh1-bai-moi-16.js', 'drills/tnxh1-bai-moi-17.js', 'drills/tnxh1-bai-moi-5.js', 'drills/toan2-bai-moi-3.js', 'drills/tnxh2-bai-moi-3.js', 'drills/toan2-bai-moi-4.js', 'drills/tnxh2-bai-moi-4.js', 'drills/toan2-bai-moi-5.js', 'drills/tnxh2-bai-moi-5.js', 'drills/toan2-bai-moi-6.js', 'drills/tnxh2-bai-moi-6.js', 'drills/toan2-bai-moi-7.js', 'drills/toan4-bai-moi-1.js', 'drills/khoahoc4-bai-moi-1.js', 'drills/toan5-bai-moi-1.js', 'drills/toan5-bai-moi-2.js', 'drills/khoahoc5-bai-moi-1.js', 'drills/toan4-bai-moi-2.js', 'drills/khoahoc4-bai-moi-2.js', 'drills/toan5-bai-moi-3.js', 'drills/khoahoc5-bai-moi-2.js', 'drills/toan4-bai-moi-3.js', 'drills/khoahoc4-bai-moi-3.js', 'drills/toan4-bai-moi-4.js', 'drills/toan5-bai-moi-4.js', 'drills/khoahoc5-bai-moi-3.js', 'drills/toan5-bai-moi-5.js', 'drills/khoahoc5-bai-moi-4.js', 'drills/toan4-bai-moi-5.js', 'drills/khoahoc4-bai-moi-4.js', 'drills/toan4-bai-moi-6.js', 'drills/toan5-bai-moi-6.js', 'drills/khoahoc5-bai-moi-5.js', 'drills/toan4-bai-moi-7.js', 'drills/toan5-bai-moi-7.js', 'drills/khoahoc4-bai-moi-5.js', 'drills/khoahoc5-bai-moi-6.js', 'drills/toan4-bai-moi-8.js', 'drills/toan5-bai-moi-8.js', 'drills/khoahoc4-bai-moi-6.js', 'drills/toan4-bai-moi-9.js', 'drills/toan5-bai-moi-9.js', 'drills/toan4-bai-moi-10.js', 'drills/toan5-bai-moi-10.js', 'drills/khoahoc4-bai-moi-7.js', 'drills/khoahoc5-bai-moi-7.js', 'drills/toan4-bai-moi-11.js', 'drills/toan5-bai-moi-11.js', 'drills/khoahoc4-bai-moi-8.js', 'drills/khoahoc5-bai-moi-8.js', 'drills/toan4-bai-moi-12.js', 'drills/toan5-bai-moi-12.js', 'drills/khoahoc4-bai-moi-9.js', 'drills/khoahoc5-bai-moi-9.js', 'drills/toan4-bai-moi-13.js', 'drills/toan5-bai-moi-13.js', 'drills/khoahoc4-bai-moi-10.js', 'drills/khoahoc5-bai-moi-10.js', 'drills/toan4-bai-moi-14.js', 'drills/toan5-bai-moi-14.js', 'drills/khoahoc4-bai-moi-11.js', 'drills/khoahoc5-bai-moi-11.js', 'drills/toan4-bai-moi-15.js', 'drills/toan5-bai-moi-15.js', 'drills/khoahoc4-bai-moi-12.js', 'drills/khoahoc5-bai-moi-12.js', 'drills/toan4-bai-moi-16.js', 'drills/toan5-bai-moi-16.js', 'drills/khoahoc5-bai-moi-13.js', 'drills/toan4-bai-moi-17.js', 'drills/toan5-bai-moi-17.js', 'drills/khoahoc5-bai-moi-14.js', 'drills/toan4-bai-moi-18.js', 'drills/toan5-bai-moi-18.js', 'drills/khoahoc5-bai-moi-15.js', 'drills/toan2-bai-moi-8.js', 'drills/toan2-bai-moi-9.js', 'drills/toan2-bai-moi-10.js', 'drills/toan2-bai-moi-11.js', 'drills/tnxh2-bai-moi-7.js', 'drills/tnxh2-bai-moi-8.js', 'drills/tnxh2-bai-moi-9.js', 'drills/tnxh2-bai-moi-10.js', 'drills/tnxh2-tim-loi-2.js', 'drills/tnxh2-tim-loi-3.js', 'drills/tnxh2-tim-loi-4.js', 'drills/sinhhoc7-tim-loi-1.js', 'drills/sinhhoc7-tim-loi-2.js', 'drills/tnxh2-on-tap.js', 'drills/toan4-on-tap.js', 'drills/toan5-on-tap.js', 'drills/khoahoc4-on-tap.js', 'drills/khoahoc5-on-tap.js', 'drills/sinh9-on-tap.js', 'drills/vatly9-on-tap.js', 'drills/hoa9-on-tap.js', 'drills/sinh6-on-tap.js', 'drills/vatly6-on-tap.js', 'drills/hoa6-on-tap.js', 'drills/toan6-hoc-ki-1.js', 'drills/toan6-hoc-ki-2.js', 'drills/toan9-hoc-ki-1.js', 'drills/toan9-hoc-ki-2.js', 'js/drills.js', 'drills/toan3-on-cuoi-nam.js', 'drills/toan3-hoc-ki-1.js', 'drills/toan7-dinh-li-do-day.js'].forEach(env.run);
const exam = drillId ? KL.semesterExams[drillId] : examId && KL.mockExams.get(examId);
const lesson = examId ? null : KL.lessons[id];
if (examId && !exam) { console.error('unknown exam ' + examId); process.exit(2); }
if (!examId && !lesson) { console.error('unknown lesson ' + id); process.exit(2); }
if (exam && drillId) exam.groups.forEach((g) => g.items.forEach((it) => add('question ' + it.question.id, it.question.figure)));
else if (exam) KL.mockExams.items(exam).forEach((it, i) => add('question ' + (i + 1) + ' ' + it.key, it.question && it.question.figure));
if (exam) (exam.written || []).forEach((w) => add('written ' + w.id, w.figure));
const s = lesson ? lesson.steps : null;
if (s) {
add('hook.figure', s.hook.figure);
// picture answers (grades 1–2 answer by picture): { text, svg, alt } on hook options and mcq options
const optPics = (where, q) => (q && q.options || []).forEach((o, k) => { if (o.svg) add(where + ' answer ' + (k + 1) + (o.correct ? ' (right)' : ''), o); });
optPics('hook', s.hook);
(s.why.blocks || []).forEach((b, i) => {
  if (b.type === 'figure') add('why[' + i + '] figure', b);
  if (b.type === 'chain') b.items.forEach((it, k) => add('why[' + i + '] chain ' + (k + 1), it));
  if (b.type === 'check' && b.question.figure) add('why[' + i + '] check', b.question.figure);
});
add('summary.figure', s.summary.figure);
(s.summary.keyPoints || []).forEach((k, i) => add('keyPoint ' + (i + 1), k));
add('apply.figure', s.apply.figure);
(s.why.blocks || []).forEach((b) => { if (b.type === 'check') optPics('check ' + b.question.id, b.question); });
[].concat(s.practice.questions, s.apply.questions).forEach((q) => { add('question ' + q.id, q.figure); optPics('question ' + q.id, q); });
(s.review.cards || []).forEach((c) => add('card ' + c.id, c.figure));
}

const esc = (t) => String(t).replace(/\*\*/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
const style = '<style>' +
  'body{font-family:-apple-system,"Segoe UI",Roboto,sans-serif;margin:12px;background:#fff;color:#1e293b}' +
  'html[data-lang="vi"] .en{display:none}html[data-lang="en"] .vi{display:none}' +
  'html:not([data-lang="en"]) svg .en{fill:#64748b;font-style:italic}' +
  'html[data-lang="both"] svg .en-swap{display:none}' +
  'html[data-lang="en"] svg .bi-svg>text.en[data-en-up]{transform:translateY(var(--en-up,0px))}html[data-lang="en"] svg .bi-svg>text.en[data-en-w]{font-weight:var(--en-w)}html[data-lang="en"] svg .bi-svg>text.en[data-en-fs]{font-size:var(--en-fs)}' +
  '.fig{border:1px solid #cbd5e1;border-radius:10px;padding:6px;margin:0 0 10px}' +
  '.where{font:600 13px monospace;color:#7c3aed;margin-bottom:4px}.fig svg{display:block;height:auto;max-height:330px;max-width:100%;margin:0 auto}' +
  '.cap{font-weight:700;margin-top:4px}.cap .en{display:block;font-weight:400;color:#64748b}html[data-lang="vi"] .cap .en{display:none}' +
  '</style>';
const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'google-chrome', 'chromium'].find((c) => c.indexOf('/') < 0 || fs.existsSync(c));
const PER = 4, pages = Math.ceil(figs.length / PER), out = [];
for (let p = 0; p < pages; p++) {
  const part = figs.slice(p * PER, p * PER + PER);
  const html = '<!doctype html><html data-lang="' + lang + '"><head><meta charset="utf-8">' + style + '</head><body><h3>' + esc(id) + ' · ' + lang + ' · page ' + (p + 1) + '/' + pages + '</h3>' +
    part.map((f) => '<div class="fig"><div class="where">' + esc(f.where) + '</div>' + f.svg +
      (f.text ? '<div class="cap"><span class="vi">' + esc(f.text.vi) + '</span><span class="en">' + esc(f.text.en) + '</span></div>' : '') + '</div>').join('') +
    // js/svg.js pairs each English label line with its Vietnamese line (EN mode), as in the app
    '<script src="' + url.pathToFileURL(path.join(ROOT, 'js', 'svg.js')).href + '"></script></body></html>';
  const base = path.join(outDir, id.replace(':', '-') + '-' + lang + '-p' + (p + 1));
  fs.writeFileSync(base + '.html', html);
  try {
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
      '--user-data-dir=' + path.join(outDir, '.chrome-profile-' + id.replace(':', '-')), '--window-size=720,2400', '--screenshot=' + base + '.png', 'file://' + base + '.html'],
      { stdio: 'ignore', timeout: 60000 });
    out.push(base + '.png');
  } catch (e) { out.push(base + '.html (Chrome screenshot failed: open it in a browser)'); }
}
console.log(figs.length + ' figures on ' + pages + ' pages:\n' + out.join('\n'));
