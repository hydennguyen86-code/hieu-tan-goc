#!/usr/bin/env node
/* [Claude] Finds SVG <text> labels written only in Vietnamese: no class="vi"/"en", so EN mode still shows Vietnamese in the picture.
 * Scans the source of lessons/**\/*.js, drills/*.js and exams/*.js (literal '<text …>…</text>' in strings).
 *   node tools/svg-vi-scan.js            counts per file
 *   node tools/svg-vi-scan.js --list     every label with file:line
 * tests/svg-en-labels.test.js fails when the count is not 0. Bilingual labels: KL.svg.t(x, y, vi, en, opts), or a
 * <g class="bi-svg"><text class="vi">…</text><text class="en">…</text></g> pair (AGENTS.md, "Lỗi hay gặp" 1). */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

const VN = /[ăâđêôơưàáạảãấầẩẫậắằẳẵặèéẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]/i;
/** Vietnamese words with no accent mark that were found in figures ("Xe 1", "Chu vi", "CK 2" = chu kỳ, "VT/VP" = vế trái/phải). */
const VN_PLAIN = /(^|[^A-Za-z])(xe|Xe|hay|Chu vi|CK|VT|VP|Tai|Tay|KLPT|Nam \(S\))(?![A-Za-z])/;

/** Labels that may stay Vietnamese in EN mode, with the reason. Matched after the text is trimmed. */
const ALLOWED = [
  // Place names stay as they are in both languages.
  { re: /^(Hà Nội|Hải Phòng|Sơn La|Đà Nẵng|Huế|Vinh|Cần Thơ|Hạ Long|Nha Trang|Đà Lạt|Thanh Hóa|Nam Định|Lào Cai|Điện Biên)$/, why: 'place name' },
  // Money: "2 000 đ", "6 × 5 000 = 30 000 đ". đ is the currency sign (₫), read the same in both languages.
  { re: /^[\d\s.,×+−=?:()\-]*\d[\d\s.,×+−=?:()\-]*đ$/, why: 'amount in đồng (₫)' },
];

function files() {
  const out = [];
  (function walk(d) {
    for (const f of fs.readdirSync(path.join(ROOT, d))) {
      const p = path.join(d, f);
      if (fs.statSync(path.join(ROOT, p)).isDirectory()) walk(p);
      else if (f.endsWith('.js')) out.push(p);
    }
  })('lessons');
  for (const d of ['drills', 'exams']) {
    if (fs.existsSync(path.join(ROOT, d))) fs.readdirSync(path.join(ROOT, d)).filter((f) => f.endsWith('.js')).forEach((f) => out.push(path.join(d, f)));
  }
  return out.sort();
}

function scanSource(src) {
  const s = src.replace(/\\"/g, '"');
  const re = /<text([^>]*)>([^<]*)<\/text>/g;
  const found = [];
  let m;
  while ((m = re.exec(s))) {
    if (/class="[^"]*\b(vi|en)\b/.test(m[1])) continue;
    const text = m[2].trim();
    if (!VN.test(text) && !VN_PLAIN.test(text)) continue;
    if (ALLOWED.some((a) => a.re.test(text))) continue;
    // line number in the escaped string = line in the original (only \" -> " was replaced, no newlines touched)
    found.push({ text, line: s.slice(0, m.index).split('\n').length });
  }
  return found;
}

function scan() {
  return files().map((f) => ({ file: f, found: scanSource(fs.readFileSync(path.join(ROOT, f), 'utf8')) })).filter((r) => r.found.length);
}

module.exports = { scan, scanSource, ALLOWED, VN, VN_PLAIN };

if (require.main === module) {
  const rows = scan().sort((a, b) => b.found.length - a.found.length);
  const list = process.argv.includes('--list');
  let total = 0;
  for (const r of rows) {
    total += r.found.length;
    if (list) r.found.forEach((x) => console.log(r.file + ':' + x.line + '  ' + x.text));
    else console.log(String(r.found.length).padStart(4) + '  ' + r.file + '  ' + r.found.slice(0, 3).map((x) => x.text).join(' | '));
  }
  console.log('files ' + rows.length + ', Vietnamese-only SVG labels ' + total);
}
