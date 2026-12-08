'use strict';
// Chữ Việt hiện đúng trên máy tính bảng Android: chữ lưu dạng NFC
// (dấu dính liền với chữ) và phông có Roboto / Noto Sans trước system-ui,
// vì phông hệ thống của vài hãng (ví dụ Samsung) đặt lệch dấu chồng như "ầ".
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
// Ký tự nối hợp lệ không có dạng gộp sẵn: gạch trên (U+0305) và gạch chéo (U+0338).
const ALLOWED = /[̸̅]/g;

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (/\.(js|css|html)$/.test(name)) out.push(p);
  }
  return out;
}

test('mọi chữ trong bài, js, css, html đều ở dạng NFC', () => {
  const files = walk(path.join(ROOT, 'lessons'), walk(path.join(ROOT, 'js'), walk(path.join(ROOT, 'css'), [])));
  files.push(path.join(ROOT, 'index.html'));
  const bad = [];
  for (const f of files) {
    const s = fs.readFileSync(f, 'utf8').replace(ALLOWED, '');
    if (s !== s.normalize('NFC')) bad.push(path.relative(ROOT, f));
  }
  assert.strictEqual(bad.join('\n'), '');
});

test('phông có Roboto và Noto Sans trước system-ui', () => {
  const css = fs.readFileSync(path.join(ROOT, 'css/app.css'), 'utf8');
  const m = css.match(/--font:([^;]+);/);
  assert.ok(m, 'thiếu --font');
  const stack = m[1];
  const sys = stack.indexOf('system-ui');
  assert.ok(stack.indexOf('Roboto') > -1 && stack.indexOf('Roboto') < sys);
  assert.ok(stack.indexOf('"Noto Sans"') > -1 && stack.indexOf('"Noto Sans"') < sys);
});
