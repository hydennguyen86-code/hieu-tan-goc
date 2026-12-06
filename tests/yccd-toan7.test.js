/* Yêu cầu cần đạt of Toán 7 (js/yccd-toan7.js): one code per "nội dung" cell of the grade-7 table, copied word for word,
 * and every Toán 7 skill tied to exactly one code. Fake profiles only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const NOW = '2027-01-10T09:00:00';
const STRANDS = { SO: 'Số và đại số', TL: 'Số và đại số', DS: 'Số và đại số', HK: 'Hình học và đo lường', HH: 'Hình học và đo lường', TK: 'Một số yếu tố thống kê và xác suất', XS: 'Một số yếu tố thống kê và xác suất' };
// Skills of PR #51 that are mapped ahead of time, before they reach this branch.
const AHEAD = ['pdiv-mono', 'pdiv-long', 'aexpr-words'];
// Toán 7 skills left without a code on purpose ("phần mở rộng": not in any grade-7 cell). None for now.
const OPEN = [];

function setup() {
  const env = load({ lessons: true, exams: true, now: NOW });
  ['js/skill-map.js', 'js/yccd-toan7.js', 'js/today.js'].forEach(env.run);
  return env.KL;
}

test('Toán 7 requirements: unique codes in the app format, word-for-word sentences with strand and content', () => {
  const KL = setup();
  const list = KL.skillMap.yccd.toan7, ids = list.map((y) => y.id);
  assert.equal(list.length, 21, 'one code per "nội dung" cell of the grade-7 table');
  assert.equal(new Set(ids).size, ids.length, 'unique codes');
  list.forEach((y) => {
    assert.match(y.id, /^T7-[A-Z]{2}-\d+$/, y.id);
    assert.equal(y.strand, STRANDS[y.id.slice(3, 5)], y.id + ' strand');
    assert.ok(typeof y.content === 'string' && y.content.length > 5, y.id + ' content');
    assert.ok(Array.isArray(y.vi) && y.vi.length >= 1, y.id + ' vi is a list of sentences');
    y.vi.forEach((b) => assert.ok(typeof b === 'string' && /^[A-ZĐÁÀẢÃẠÂÊÔƠƯ]/.test(b) && /[.)]$/.test(b), y.id + ': ' + b));
    assert.equal(typeof y.checked, 'boolean', y.id + ' checked');
  });
  assert.equal(list.filter((y) => y.checked).length, 21, 'every cell checked against the original text');
  assert.equal(list.reduce((n, y) => n + y.vi.length, 0), 68, 'all 68 requirement sentences of grade 7');
  // numbers inside each strand prefix run 1, 2, 3, … in order
  const seen = {};
  ids.forEach((id) => { const k = id.slice(0, 5), n = Number(id.slice(6)); assert.equal(n, (seen[k] || 0) + 1, id + ' in order'); seen[k] = n; });
});

test('every Toán 7 skill has exactly one real code; Toán 3 list untouched', () => {
  const KL = setup();
  const codes = new Set(KL.skillMap.yccd.toan7.map((y) => y.id)), of = KL.skillMap.yccdOf.toan7;
  Object.keys(of).forEach((k) => assert.ok(codes.has(of[k]), k + ' -> ' + of[k]));
  const skills = KL.today.SKILLS.filter((s) => s.course === 'toan7');
  assert.ok(skills.length >= 40, 'Toán 7 skills loaded');
  skills.forEach((s) => { if (!OPEN.includes(s.id)) assert.ok(of[s.id], s.id + ' has a requirement'); });
  skills.forEach((s) => { if (of[s.id]) assert.equal(s.yccd, of[s.id], s.id + ' carries its code'); });
  const known = new Set(skills.map((s) => s.id).concat(AHEAD));
  Object.keys(of).forEach((k) => assert.ok(known.has(k), k + ' is a Toán 7 skill'));
  AHEAD.forEach((id) => assert.ok(of[id], id + ' mapped ahead of PR #51'));
  OPEN.forEach((id) => assert.ok(!of[id], id + ' is meant to stay open'));
  assert.equal(KL.skillMap.yccd.toan3.length, 18, 'Toán 3 requirements unchanged');
  assert.ok(KL.skillMap.yccd.toan3.every((y) => /^T3-/.test(y.id)));
});
