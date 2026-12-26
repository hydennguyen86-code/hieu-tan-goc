/* Luyện thêm Toán 7 · Định lí và độ dày chồng giấy (drills/toan7-dinh-li-do-day.js): 4 kĩ năng × 2 câu, 1 bộ.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI đáp số và phương án sai, đo góc và chiều cao trên SVG. Tự nạp tệp. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: ['m7-theorems', 'm7-paper-stack'], exams: [] });
const KL = env.KL;
['js/drills.js', 'drills/toan7-dinh-li-do-day.js', ...pathScripts()].forEach(env.run);
const SET = KL.toan7TheoremStackDrills[0], QS = SET.questions;
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = ['thm-gtkl', 'thm-proof', 'm7-pk-direct', 'm7-pk-cover'];
const num = (s) => parseFloat(s.replace(',', '.'));
const svg = (id) => byId[id].figure.svg;
const lineOf = (id, cls) => { const m = svg(id).match(new RegExp('<line class="' + cls + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"')); return m.slice(1).map(Number); };

test('1 bộ, 4 kĩ năng × 2 câu; review đúng bài gốc; đăng ký được', () => {
  assert.equal(KL.toan7TheoremStackDrills.length, 1); assert.equal(SET.id, 'dinh-li-do-day-toan7');
  assert.deepEqual([...SET.levels.map((l) => l.key)], SKILLS);
  assert.deepEqual([...QS.map((q) => q.id)], SKILLS.flatMap((k) => [k + '-de1', k + '-de2']));
  QS.forEach((q) => { const sk = KL.today.skill(q.level); assert.ok(sk && sk.course === 'toan7', q.level); assert.equal(q.review, sk.lesson, q.id); assert.ok(SET.reviews.includes(q.review)); });
  SET.levels.forEach((l) => assert.equal(l.count, 2));
  const ex = KL.semesterExams['luyen-' + SET.id]; assert.ok(ex.drill); assert.equal(ex.grade, 7); assert.equal(ex.groups.reduce((n, g) => n + g.items.length, 0), 8);
  assert.ok(QS.filter((q) => q.kind === 'find-error').length >= 2);
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ; vị trí và độ dài đáp án cân bằng; dấu thập phân đúng', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id));
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id); assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi) && !/\d,\d/.test(b.en), q.id + ' dấu thập phân'); assert.ok(!/Con đã/.test(b.vi), q.id);
    });
    pos[q.options.findIndex((o) => o.correct)]++;
  });
  assert.deepEqual(pos, [2, 2, 2, 2]);
  ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((f) => {
    const hit = QS.filter((q) => { const len = q.options.map((o) => o.text[l].length), m = f(...len); return right(q).text[l].length === m && len.filter((x) => x === m).length === 1; });
    assert.ok(hit.length <= 2, l + ' ' + f.name + ': ' + hit.map((q) => q.id));
  }));
});

test('đáp số và phương án sai: tính lại', () => {
  const near = (x, v, id) => assert.ok(Math.abs(x - v) < 1e-9, id + ': ' + x + ' ≠ ' + v);
  const t1 = 20 / 250, t2 = (17 - 9) / (150 - 50), covers = 9 - 50 * t2;
  near(covers, 17 - 150 * t2, 'hai quyển cùng bìa');
  const want = { 'm7-pk-direct-de1': [t1 * 400, 20 * 250 / 400, 20 * 2, 20 + 150 * 0.1], 'm7-pk-cover-de1': [covers, 17 - 9, 50 * t2, covers / 2] };
  for (const [id, [ok, ...bad]] of Object.entries(want)) ['vi', 'en'].forEach((l) => {
    near(num(right(byId[id]).text[l]), ok, id);
    byId[id].options.filter((o) => !o.correct).forEach((o, i) => { near(num(o.text[l]), bad[i], id); assert.ok(!new RegExp('(^|\\D)' + ok + ' mm').test(o.feedback[l]), id + ' lộ đáp số'); });
  });
  near((0.5 / 40) / (0.5 / 400), 10, 'm7-pk-direct-de2'); assert.match(right(byId['m7-pk-direct-de2']).text.vi, /Nhỏ đi 10 lần/);
  near(0.5 / 40, 0.0125, 'x'); near(0.5 / 400, 0.00125, 'x');
  // mọi độ dày bìa hợp lí (2c > 0, còn giấy) đều cho quyển 240 tờ dưới 30 mm, và các giá trị khác nhau
  const H = [1, 2, 4, 6].map((c2) => (15 - c2) / 120 * 240 + c2); H.forEach((h) => assert.ok(h < 30)); assert.equal(new Set(H).size, 4);
  assert.match(right(byId['m7-pk-cover-de2']).text.vi, /dưới 30 mm/);
  // phản ví dụ: tổng 180° và không kề bù
  const pairs = byId['thm-gtkl-de2'].options.slice(0, 3).map((o) => { const [a, b] = o.text.vi.match(/\d+/g).map(Number); return a + b === 180 && /rời nhau/.test(o.text.vi); });
  assert.deepEqual([...pairs], [true, false, false]);
  assert.equal(180 - 65, 115);
});

test('hình: 4/8 câu, khung 400, chữ ≥ 20, có alt song ngữ, không lộ đáp án', () => {
  const figs = QS.filter((q) => q.figure); assert.equal(figs.length, 4);
  figs.forEach((q) => {
    const s = q.figure.svg; assert.match(s, /^<svg viewBox="0 0 400 \d+"/, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    [...s.matchAll(/font-size="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] >= 20, q.id + ' ' + m[0]));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
  assert.ok(!/>(5|2,5|8|4)( mm)?</.test(svg('m7-pk-cover-de1')));
});

test('hình đo lại: a // b, góc c đúng số đo, vị trí góc đúng tên, chiều cao sổ đúng tỉ lệ', () => {
  [['thm-gtkl-de1', 60], ['thm-proof-de1', 60], ['thm-proof-de2', 65]].forEach(([id, deg]) => {
    const a = lineOf(id, 'a'), b = lineOf(id, 'b'), c = lineOf(id, 'c');
    assert.equal(a[1], a[3]); assert.equal(b[1], b[3]);
    const got = Math.atan2(c[1] - c[3], c[2] - c[0]) * 180 / Math.PI; assert.ok(Math.abs(got - deg) < 0.4, id + ' ' + got);
    const dots = [...svg(id).matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="5"/g)].map((m) => [+m[1], +m[2]]);
    dots.forEach(([x, y]) => { const t = (y - c[1]) / (c[3] - c[1]); assert.ok(Math.abs(c[0] + t * (c[2] - c[0]) - x) < 0.3, id + ' giao điểm nằm trên c'); });
    assert.equal(dots[0][1], a[1]); assert.equal(dots[1][1], b[1]);
  });
  // cung của mỗi góc: hai đầu cung nằm đúng trên hai cạnh
  const arcs = [...svg('thm-proof-de1').matchAll(/class="arc" d="M([\d.]+) ([\d.]+) A26 26 0 0 0 ([\d.]+) ([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
  const [A, B] = [...svg('thm-proof-de1').matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="5"/g)].map((m) => [+m[1], +m[2]]);
  const dir = (V, x, y) => Math.round((Math.atan2(V[1] - y, x - V[0]) * 180 / Math.PI + 360) % 360) % 360;
  const spans = arcs.map((r, i) => { const V = i < 2 ? A : B; return [dir(V, r[0], r[1]), dir(V, r[2], r[3])]; });
  assert.deepEqual(spans, [[180, 240], [240, 0], [0, 60]]);   // A1 trái dưới, A2 phải dưới, B1 phải trên: A1, B1 so le trong; A1, A2 kề bù
  const books = [...svg('m7-pk-cover-de1').matchAll(/class="book" x="[\d.]+" y="[\d.]+" width="[\d.]+" height="([\d.]+)"/g)].map((m) => +m[1]);
  assert.deepEqual(books.map((h) => h / 11), [9, 17]);
  const cov = [...svg('m7-pk-cover-de1').matchAll(/class="cover"[^>]*height="([\d.]+)"/g)].map((m) => m[1] / 11); assert.deepEqual(cov, [2.5, 2.5, 2.5, 2.5]);
});
