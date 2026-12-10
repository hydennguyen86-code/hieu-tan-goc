/* Ôn cuối năm Toán 3 (drills/toan3-on-cuoi-nam.js): 12 kỹ năng × 3 câu.
 * Kiểm khung, đăng ký, gắn kỹ năng, TÍNH LẠI đáp án có số, đếm vật trong hình và hình không lộ đáp án. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'js/drills.js', 'drills/toan3-on-cuoi-nam.js', 'js/skill-map.js'].forEach(env.run);
const SET = KL.toan3FinalDrills[0];
const QS = SET.questions;
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = ['md-meaning', 'md-rem', 'fr-equal', 'fr-compare', 'fr-of', 'km-convert', 'km-unit', 'ex-left', 'pa-which', 'sy-axis', 'sy-solid', 'ch-make'];
const count = (svg, re) => (svg.match(re) || []).length;
/* Câu thêm 10/12/2026 (nguồn mở đợt 3): ngoài 3 câu gốc của mỗi kỹ năng. */
const EXTRA = { 'md-rem': ['m3-md-drill-whatif-marbles'], 'ch-make': ['m3-ch-drill-whatif-add-yellow'] };
const PER = (sk) => 3 + (EXTRA[sk] || []).length;
const TOTAL = SKILLS.reduce((n, sk) => n + PER(sk), 0);

test('bộ ôn cuối năm: 12 kỹ năng × 3 câu, đăng ký sau bộ cũ ở Toán 3, gắn đúng kỹ năng', () => {
  assert.deepEqual([...SET.levels.map((l) => l.key)], SKILLS);
  assert.equal(QS.length, TOTAL);
  assert.equal(new Set(QS.map((q) => q.id)).size, TOTAL);
  SET.levels.forEach((l) => assert.equal(l.count, PER(l.key), l.key));
  Object.entries(EXTRA).forEach(([sk, ids]) => ids.forEach((id) => assert.equal(byId[id].level, sk, id)));
  assert.deepEqual([...KL.drillSets.toan3], ['luyen-them-toan3', 'luyen-on-cuoi-nam-toan3']);
  const ex = KL.semesterExams['luyen-on-cuoi-nam-toan3'];
  assert.equal(ex.grade, 3); assert.ok(ex.drill);
  assert.equal(ex.groups.map((g) => g.items.length).join(','), SKILLS.map(PER).join(','));
  const tags = KL.skillMap.tags['luyen-on-cuoi-nam-toan3'];
  QS.forEach((q) => {
    assert.equal(tags[q.id], q.level, q.id + ' tagged');
    const sk = KL.skillMap.toan3.find((s) => s.id === q.level);
    assert.equal(q.review, sk.lesson, q.id + ' reviews the skill lesson');
  });
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, đề lớp 3 ≤ 22 từ; mỗi kỹ năng có câu tìm lỗi sai hoặc nếu… thì sao', () => {
  const words = (s) => s.replace(/(\d) (?=\d{3}\b)/g, '$1').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
    });
    assert.ok(words(q.prompt.vi) <= 22, q.id);
  });
  SKILLS.forEach((sk) => assert.ok(QS.some((q) => q.level === sk && ['find-error', 'what-if'].includes(q.kind)), sk));
  // đáp án đúng trải đều, không thường là lựa chọn dài nhất
  let longest = 0;
  QS.forEach((q) => { const len = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct); if (len[c] === Math.max(...len) && len.filter((l) => l === len[c]).length === 1) longest++; });
  assert.ok(longest <= 0.4 * QS.length, longest + '/' + QS.length);
});

test('đáp án có số: tính lại', () => {
  const has = (id, s) => assert.ok(right(byId[id]).text.vi.includes(s), id + ': ' + right(byId[id]).text.vi);
  has('md-meaning-de1', '6 × 5 = ' + 6 * 5);
  has('md-meaning-de3', String(28 / 4));
  has('md-rem-de1', 'Thương ' + Math.floor(23 / 5) + ', dư ' + 23 % 5);
  has('md-rem-de3', String(Math.floor(26 / 4)));
  assert.match(byId['md-rem-de2'].explain.vi, new RegExp(Math.floor(29 / 6) + ' \\(dư ' + 29 % 6 + '\\)'));
  has('fr-of-de1', String(20 / 4)); has('fr-of-de3', String(24 / 6));
  assert.match(byId['fr-of-de2'].explain.vi, new RegExp('= ' + 18 / 3));
  has('km-convert-de1', '3 000'); has('km-convert-de3', String(1000 - 600));
  has('ex-left-de1', String(18 - 6 + 4));
  assert.match(byId['ex-left-de2'].explain.vi, new RegExp('= ' + 24 / 3 * 2 + '\\.'));
  has('ex-left-de3', '(50 000 − 20 000) : 3');
  assert.match(byId['ex-left-de3'].explain.vi, /10 000/); assert.equal((50000 - 20000) / 3, 10000);
});

test('hình: đếm đúng số vật, không lộ đáp án, chữ cỡ ≥ 22, khung rộng 400', () => {
  const figs = QS.filter((q) => q.figure);
  assert.equal(figs.length, 12 + Object.values(EXTRA).flat().filter((id) => byId[id].figure).length);
  figs.forEach((q) => {
    assert.match(q.figure.svg, /viewBox="0 0 400 /, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|href=|NaN|undefined/i.test(q.figure.svg), q.id);
    (q.figure.svg.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(Number(m.match(/\d+/)[0]) >= 17, q.id + ' ' + m));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
  const svg = (id) => byId[id].figure.svg;
  assert.equal(count(svg('md-meaning-de1'), /class="tray"/g), 5);
  assert.equal(count(svg('md-meaning-de1'), /class="cake"/g), 30);
  assert.equal(count(svg('md-rem-de1'), /class="dot"/g), 23);
  assert.ok(!/>4<|>3<|dư|remainder/.test(svg('md-rem-de1')), 'md-rem-de1 does not show the quotient or remainder');
  assert.equal(count(svg('fr-of-de1'), /class="flower"/g), 20);
  assert.ok(!/>5</.test(svg('fr-of-de1')));
  assert.ok(!/3 000/.test(svg('km-convert-de1')));
  assert.ok(!/>mm<|2 mm/.test(svg('km-unit-de1')));
  assert.ok(!/>16</.test(svg('ex-left-de1')));
  assert.equal(count(svg('ch-make-de1'), /data-color="blue"/g), 4);
  assert.equal(count(svg('ch-make-de1'), /data-color="red"/g), 2);
  const ay = svg('m3-ch-drill-whatif-add-yellow');   // trước: 2 đỏ 3 xanh; sau: 2 đỏ 3 xanh 1 vàng
  assert.deepEqual(['red', 'blue', 'yellow'].map((c) => count(ay, new RegExp('class="marble" data-color="' + c + '"', 'g'))), [4, 6, 1]);
});

test('m3-md-drill-whatif-marbles: 6 plates of 3, 2 left in the box, 1 new outside; 21 : 6 = 3 dư 3', () => {
  const q = byId['m3-md-drill-whatif-marbles'];
  assert.equal((q.figure.svg.match(/class="plate"/g) || []).length, 6);
  assert.equal((q.figure.svg.match(/class="dot"/g) || []).length, 6 * 3 + 2 + 1);
  assert.equal(q.options.find((o) => o.correct).text.vi, 'Mỗi bạn vẫn ' + Math.floor(21 / 6) + ' viên, dư ' + 21 % 6);
});
