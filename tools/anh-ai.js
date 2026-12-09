#!/usr/bin/env node
/* Gắn ảnh AI (Z-Image, đã soát) vào bài học.
 *   node tools/anh-ai.js <thư mục đợt> [<thư mục đợt>...]           # chỉ báo cáo
 *   node tools/anh-ai.js <thư mục đợt> [<thư mục đợt>...] --write   # chép ảnh + ghi CREDITS + khối <anh-ai> cuối lesson.js
 * Thư mục đợt (ngoài repo) có ke-hoach.json (do doc-ket-qua.js viết từ kết quả Gemini) và anh/jpg/<bài>__<tên>.jpg.
 * Mục nào không có ảnh JPG (đã bị loại khi soát) thì bỏ qua. Mỗi bài một khối KL.photoLesson(...) giữa hai dấu <anh-ai>;
 * chạy lại sẽ thay khối cũ. Câu hỏi nhận figure; mục "thay" đổi svg + alt của hình tại đường dẫn đó.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('../tests/helpers');

const WRITE = process.argv.includes('--write');
const DIRS = process.argv.slice(2).filter((a) => a !== '--write');
if (!DIRS.length) { console.error('Cần ít nhất một thư mục đợt có ke-hoach.json'); process.exit(1); }

const { KL } = load({ lessons: true });
const byLesson = {}, report = [];
DIRS.forEach((d) => {
  JSON.parse(fs.readFileSync(path.join(d, 'ke-hoach.json'), 'utf8')).forEach((it) => {
    const jpg = path.join(d, 'anh', 'jpg', it.lesson + '__' + it.name + '.jpg');
    if (!fs.existsSync(jpg)) { report.push(it.lesson + '/' + it.name + ': không có ảnh, bỏ qua'); return; }
    if (!KL.lessons[it.lesson]) { report.push(it.lesson + ': bài không có'); return; }
    (byLesson[it.lesson] = byLesson[it.lesson] || []).push(Object.assign({ jpg }, it));
  });
});

/* Kiểm từng chỗ trước khi ghi: câu phải có, đường dẫn phải trỏ tới một hình (svg). */
function child(o, part) {
  if (!o || typeof o !== 'object') return null;
  if (Object.prototype.hasOwnProperty.call(o, part)) return o[part];
  return Object.values(o).find((v) => v && typeof v === 'object' && v.id === part) || null;
}
function findQ(o, qid) {
  if (!o || typeof o !== 'object') return null;
  if (o.id === qid && o.type && o.prompt) return o;
  for (const v of Object.values(o)) { const r = findQ(v, qid); if (r) return r; }
  return null;
}
const START = '/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */';
const END = '/* </anh-ai> */';
const credits = path.join(ROOT, 'img', 'ai', 'CREDITS.md');
let creditText = fs.readFileSync(credits, 'utf8');
const today = new Date().toISOString().slice(0, 10);
let total = 0;

Object.keys(byLesson).sort().forEach((id) => {
  const L = KL.lessons[id], list = [];
  byLesson[id].forEach((it) => {
    const e = { img: it.name, h: it.size === 'vuông' ? 400 : 225, alt: { vi: it.altVi, en: it.altEn } };
    if (it.kind === 'câu') {
      if (!findQ(L.steps, it.where)) { report.push(id + '/' + it.name + ': không thấy câu ' + it.where); return; }
      e.q = it.where;
    } else {
      let o = L; it.where.split('.').forEach((p) => { o = child(o, p); });
      if (!o || typeof o.svg !== 'string') { report.push(id + '/' + it.name + ': không thấy hình ở ' + it.where); return; }
      e.at = it.where;
    }
    list.push(Object.assign(e.q ? { q: e.q } : { at: e.at }, { img: e.img, h: e.h, alt: e.alt }));
    if (WRITE) {
      const dir = path.join(ROOT, 'img', 'ai', id);
      fs.mkdirSync(dir, { recursive: true });
      fs.copyFileSync(it.jpg, path.join(dir, it.name + '.jpg'));
      const file = id + '/' + it.name + '.jpg';
      if (creditText.indexOf('| ' + file + ' |') < 0) {
        creditText = creditText.replace(/\n*$/, '\n') + '| ' + file + ' | ' + it.prompt.replace(/\|/g, '/') + ' | 7 | ' + today + ' |\n';
      }
    }
  });
  total += list.length;
  report.push(id + ': ' + list.length + ' ảnh');
  if (!WRITE || !list.length) return;
  const f = path.join(ROOT, 'lessons', id, 'lesson.js');
  let src = fs.readFileSync(f, 'utf8');
  const a = src.indexOf(START), b = src.indexOf(END);
  if (a >= 0 && b > a) src = src.slice(0, a).replace(/\n*$/, '\n') + src.slice(b + END.length).replace(/^\n*/, '');
  src = src.replace(/\n*$/, '\n') + START + '\n(function (root) { root.KL.photoLesson(' + JSON.stringify(id) + ', ' +
    JSON.stringify(list, null, 1) + '); })(typeof window !== \'undefined\' ? window : globalThis);\n' + END + '\n';
  fs.writeFileSync(f, src);
});
if (WRITE) fs.writeFileSync(credits, creditText);
console.log(report.join('\n') + '\nTổng ' + total + ' ảnh' + (WRITE ? ' (đã ghi)' : ' (chạy thử, thêm --write để ghi)'));
