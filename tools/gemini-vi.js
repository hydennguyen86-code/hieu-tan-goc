#!/usr/bin/env node
/* Gemini Neon sửa phần tiếng Việt của một bài, qua tệp trung gian (không cho Gemini đụng tệp .js).
 *   node tools/gemini-vi.js <lessonId> [--model gemini-4-neon-high] [--rounds 2]   ·   --diff-only: chỉ lập lại bảng trước/sau
 * Các bước: vi-roundtrip export -> gửi JSON cho Gemini qua `agy` (Antigravity CLI, chế độ plan: chỉ đọc)
 * -> vi-roundtrip apply (từ chối câu đổi số, đơn vị, **đậm**, vượt maxWords, chữ trong hình dài hơn 10%)
 * -> câu bị từ chối gửi lại kèm lý do (tối đa --rounds lần) -> ghi scratchpad/vi/<id>.diff.txt (trước/sau).
 * Lệnh `gemini -p` cũ bị Google từ chối (12/2026), nên dùng `agy`. Cần đã đăng nhập agy trên máy.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { ROOT } = require('../tests/helpers');
const RT = path.join(ROOT, 'tools', 'vi-roundtrip.js');

const args = process.argv.slice(2);
const id = args[0];
const opt = (name, dflt) => { const i = args.indexOf('--' + name); return i > 0 ? args[i + 1] : dflt; };
const MODEL = opt('model', 'gemini-4-neon-high');
const ROUNDS = Number(opt('rounds', 2));
if (!id) { console.error('usage: node tools/gemini-vi.js <lessonId> [--model m] [--rounds n]'); process.exit(2); }
const dir = path.join(ROOT, 'scratchpad', 'vi');
const agy = [path.join(process.env.HOME, '.local', 'bin', 'agy'), 'agy'].find((c) => c.indexOf('/') < 0 || fs.existsSync(c));

const grade = (() => { const { load } = require('../tests/helpers'); return load({ lessons: [id] }).KL.nodes[id].grade; })();
const style = fs.readFileSync(path.join(ROOT, 'docs', 'VIET-STYLE.md'), 'utf8');

function prompt(items, extra) {
  return [
    'Bạn là biên tập viên tiếng Việt cho sách giáo khoa điện tử của trẻ em Việt Nam, học sinh lớp ' + grade + ' (' + (grade + 5) + ' tuổi).',
    'Nhiệm vụ: viết lại trường "vi" của từng mục trong danh sách JSON dưới đây cho TỰ NHIÊN như bố mẹ Việt Nam kiên nhẫn nói với con, không giọng dịch từ tiếng Anh.',
    'LUẬT BẮT BUỘC:',
    '- Giữ nguyên nghĩa và kiến thức. Không thêm ý mới, không bỏ ý, không thêm câu đệm ("Con cứ hiểu là", "Nói cách khác", "Thật thú vị").',
    '- Giữ nguyên mọi con số, đơn vị, kí hiệu, công thức và các đoạn **in đậm** (y nguyên cả dấu **).',
    '- Không vượt "maxWords" từ. Mục có "where" chứa "svg" là chữ nằm trong hình: chỉ sửa khi thật cần, không được dài hơn bản cũ.',
    '- Chữ "nhé" chỉ dùng khi thật tự nhiên, tối đa vài câu trong cả bài. Không mở đầu nhiều câu giống nhau ("Đúng rồi!").',
    '- Câu đã tự nhiên thì giữ nguyên "vi". Không đổi "key", không đổi "en".',
    '- Dùng đúng thuật ngữ SGK Kết nối tri thức như chuẩn bên dưới.',
    extra || '',
    'CHỈ TRẢ VỀ một mảng JSON hợp lệ cùng số mục, mỗi mục {"key","vi","en"}. Không giải thích, không markdown.',
    '',
    '=== CHUẨN TIẾNG VIỆT (docs/VIET-STYLE.md) ===',
    style,
    '=== DANH SÁCH CẦN SỬA ===',
    JSON.stringify(items, null, 1)
  ].join('\n');
}

function askGemini(items, extra) {
  const out = execFileSync(agy, ['-p', prompt(items, extra), '--model', MODEL, '--mode', 'plan', '--print-timeout', '900s'],
    { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 960000, stdio: ['ignore', 'pipe', 'pipe'] });
  const a = out.indexOf('['), b = out.lastIndexOf(']');
  if (a < 0 || b < a) throw new Error('Gemini did not return JSON:\n' + out.slice(-1500));
  return JSON.parse(out.slice(a, b + 1));
}

const run = (...a) => execFileSync('node', [RT, ...a], { encoding: 'utf8', cwd: ROOT });
if (args.indexOf('--diff-only') > 0) {   // chỉ lập lại bảng trước/sau từ scratchpad/vi/<id>.json (bản trước khi Gemini sửa)
  const pre = JSON.parse(fs.readFileSync(path.join(dir, id + '.json'), 'utf8'));
  writeDiff(id, new Map(pre.map((o) => [o.key, o.vi])));
  process.exit(0);
}
console.log(run('export', id).trim());
const orig = JSON.parse(fs.readFileSync(path.join(dir, id + '.json'), 'utf8'));
const before = new Map(orig.map((o) => [o.key, o.vi]));

let todo = orig, extra = '', round = 0, lastRejected = [];
while (todo.length && round <= ROUNDS) {
  const answer = askGemini(todo, extra);
  const file = path.join(dir, id + '.gemini' + round + '.json');
  fs.writeFileSync(file, JSON.stringify(answer, null, 2) + '\n');
  const res = run('apply', id, file);
  console.log('round ' + round + ': ' + res.trim().split('\n')[0]);
  lastRejected = JSON.parse(fs.readFileSync(path.join(dir, id + '.rejected.json'), 'utf8')).filter((r) => r.reason !== 'key lạ');
  todo = lastRejected.map((r) => ({ key: r.key, where: r.where, vi: r.old, en: r.en, maxWords: r.maxWords }));
  extra = 'LẦN TRƯỚC các câu này bị từ chối vì: ' + lastRejected.map((r) => r.key + ' -> ' + r.reason + ' (bản bị từ chối: ' + r.vi + ')').join(' | ') + '. Sửa lại cho đúng luật, hoặc giữ nguyên câu cũ.';
  round++;
}

// trước/sau để người rà đọc (so theo key: apply chỉ thay chữ trong chuỗi, không thêm bớt chuỗi, nên key giữ nguyên)
writeDiff(id, before);
console.log('-> ' + path.join(dir, id + '.diff.txt') + ' (' + lastRejected.length + ' câu giữ bản cũ)');

function writeDiff(lessonId, beforeMap) {
  run('export', lessonId, path.join(dir, 'after'));
  const now = JSON.parse(fs.readFileSync(path.join(dir, 'after', lessonId + '.json'), 'utf8'));
  const lines = now.filter((o) => beforeMap.has(o.key) && beforeMap.get(o.key) !== o.vi)
    .map((o) => '- ' + o.where + '\n  trước: ' + beforeMap.get(o.key) + '\n  sau:   ' + o.vi);
  fs.writeFileSync(path.join(dir, lessonId + '.diff.txt'), lines.join('\n') + '\n');
  console.log(lines.length + ' câu đã sửa');
}
