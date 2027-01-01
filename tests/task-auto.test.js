'use strict';
/* Nhiệm vụ nào trò chơi tự đánh dấu (ctx.done) thì phải có auto: true,
   để app hiện dòng “tự đánh dấu khi con làm được”. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, '..', 'lessons');

function missingAuto(lessonSrc, widgetSrc) {
  if (!/done\(/.test(widgetSrc)) return [];
  const re = /\{\s*id:\s*(['"])([\w-]+-t\d+)\1,([^{}]{0,80}?)text:/g;
  return [...lessonSrc.matchAll(re)]
    .filter((m) => !/auto:\s*true/.test(m[3]) && (widgetSrc.includes("'" + m[2] + "'") || widgetSrc.includes('"' + m[2] + '"')))
    .map((m) => m[2]);
}

test('the check itself catches a missing flag', () => {
  assert.deepEqual(missingAuto("{ id: 'zz-t1', text: q('a') }", "ctx.done('zz-t1')"), ['zz-t1']);
  assert.deepEqual(missingAuto("{ id: 'zz-t1', auto: true, text: q('a') }", "ctx.done('zz-t1')"), []);
  assert.deepEqual(missingAuto("{ id: 'zz-t3', auto: false, text: q('a') }", "ctx.done('zz-t1')"), []);
});

test('every task a game ticks off is marked auto', () => {
  const bad = [];
  for (const id of fs.readdirSync(DIR)) {
    const l = path.join(DIR, id, 'lesson.js'), w = path.join(DIR, id, 'widgets.js');
    if (!fs.existsSync(l) || !fs.existsSync(w)) continue;
    missingAuto(fs.readFileSync(l, 'utf8'), fs.readFileSync(w, 'utf8')).forEach((t) => bad.push(id + ' ' + t));
  }
  assert.deepEqual(bad, []);
});
