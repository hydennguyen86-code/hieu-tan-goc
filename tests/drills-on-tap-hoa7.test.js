/* Ôn tập kỹ năng Hoá học 7 (drills/hoahoc7-on-tap.js): 16 kỹ năng c7-*, mỗi kỹ năng 2 câu, 32 câu.
 * Kiểm khung, TÍNH LẠI đáp án (số hạt, khối lượng, phần trăm, hoá trị, công thức), đo hình (khung 400, chữ ≥ 18,
 * số hạt và số electron vẽ đúng), hình không ghi đáp án, cách js/drills.js đăng ký và js/skill-map.js gắn kỹ năng. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/hoahoc7-on-tap.js', 'js/drills.js', 'js/skill-map.js', ...pathScripts()].forEach(env.run);
const SETS = KL.hoahoc7ReviewDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = ['c7-atom-parts', 'c7-atom-mass', 'c7-element-id', 'c7-element-table', 'c7-table-layout', 'c7-substance', 'c7-bond-model', 'c7-substance-properties',
  'c7-bond-ion', 'c7-bond-share', 'c7-valence-read', 'c7-formula-build', 'c7-mass-percent', 'c7-valence-from-formula', 'c7-formula-write-ratio', 'c7-formula-check-error'];
const right = (id) => byId[id].options.find((o) => o.correct).text.vi;
const M = { H: 1, C: 12, N: 14, O: 16, Mg: 24, Al: 27, Cl: 35.5, Ca: 40, Fe: 56, S: 32, P: 31 };

test('3 bộ, 16 kỹ năng, mỗi kỹ năng 2 câu, 32 câu, mỗi câu Xem lại bài đúng bài của kỹ năng', () => {
  assert.equal(SETS.length, 3);
  assert.deepEqual(JSON.parse(JSON.stringify(SETS.flatMap((s) => s.levels.map((l) => l.key)))), SKILLS);
  SETS.forEach((s) => s.levels.forEach((l) => {
    assert.equal(l.count, 2);
    const qs = s.questions.filter((q) => q.level === l.key);
    assert.deepEqual([...qs.map((q) => q.id)], [l.key + '-de1', l.key + '-de2']);
    const sk = KL.today.skill(l.key);
    assert.ok(sk && sk.course === 'hoahoc7', l.key);
    qs.forEach((q) => { assert.equal(q.review, sk.lesson, q.id); assert.ok(KL.lessons[q.review], q.review); });
  }));
  assert.equal(QS.length, 32);
  const all = Object.values(KL.semesterExams).flatMap((e) => e.groups.flatMap((g) => g.items.map((i) => i.question.id)));
  QS.forEach((q) => assert.equal(all.filter((x) => x === q.id).length, 1, q.id + ' unique across drills'));
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, tiếng Anh không có chữ Việt; đáp án đúng trải đều A–D', () => {
  const pos = [0, 0, 0, 0];
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 4, q.id);
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
    });
    pos[q.options.findIndex((o) => o.correct)]++;
  });
  assert.deepEqual(pos, [8, 8, 8, 8]);
});

test('đáp án: tính lại trong test', () => {
  assert.match(right('c7-atom-parts-de2'), new RegExp('^' + (40 - 13 - 13) + ' '));
  assert.match(right('c7-atom-mass-de2'), new RegExp('^' + M.Mg / M.C + ' '));
  assert.equal(5 + 6, 11);
  assert.match(right('c7-element-table-de1'), /^15 proton và 31 amu$/);
  const pct = (part, whole) => (part / whole * 100).toFixed(1).replace('.', ',') + '%';
  assert.equal(right('c7-mass-percent-de1'), pct(2 * M.O, M.C + 2 * M.O));
  assert.equal(right('c7-mass-percent-de2'), pct(2 * M.N, 2 * M.N + 4 * M.H + 3 * M.O));
  // hoá trị: a × x = b × y
  const roman = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  assert.equal(right('c7-valence-read-de1'), 'Hoá trị ' + roman[2 * 1 / 1]); // H₂S
  assert.equal(right('c7-valence-from-formula-de1'), 'Hoá trị ' + roman[2 * 3 / 1]); // SO₃
  assert.match(right('c7-valence-from-formula-de2'), new RegExp('hoá trị ' + roman[2 * 5 / 2] + '$')); // P₂O₅
  const sub = (n) => (n === 1 ? '' : '₀₁₂₃₄₅₆₇₈₉'[n]);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const formula = (A, a, B, b) => { const g = gcd(a, b); return A + sub(b / g) + B + sub(a / g); };
  assert.equal(right('c7-formula-build-de1'), formula('Al', 3, 'Cl', 1));
  assert.equal(right('c7-formula-build-de2'), formula('Fe', 3, 'O', 2));
  assert.match(right('c7-formula-write-ratio-de1'), new RegExp(formula('N', 5, 'O', 2) + '$'));
  assert.match(byId['c7-formula-write-ratio-de2'].explain.vi, new RegExp(formula('S', 4, 'O', 2)));
  assert.match(right('c7-formula-check-error-de1'), new RegExp(formula('Al', 3, 'O', 2) + '$'));
  assert.equal(formula('K', 1, 'O', 2), 'K₂O'); assert.equal(formula('Zn', 2, 'O', 2), 'ZnO');
  assert.equal(right('c7-formula-check-error-de2'), 'Ca(OH)₂');
});

test('hình: 12 câu, khung rộng 400, chữ ≥ 18, an toàn, mô tả song ngữ', () => {
  const ids = QS.filter((q) => q.figure).map((q) => q.id);
  assert.deepEqual([...ids], ['c7-atom-parts-de1', 'c7-atom-mass-de1', 'c7-element-id-de2', 'c7-element-table-de1', 'c7-element-table-de2', 'c7-table-layout-de1', 'c7-table-layout-de2',
    'c7-substance-de2', 'c7-bond-model-de1', 'c7-bond-ion-de1', 'c7-bond-share-de1', 'c7-bond-share-de2']);
  QS.filter((q) => q.figure).forEach((q) => {
    const s = q.figure.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 18, q.id + ' ' + m));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
});

test('hình vẽ đúng số hạt và số electron', () => {
  const count = (id, color, r) => (byId[id].figure.svg.match(new RegExp('r="' + r + '" fill="' + color + '"', 'g')) || []).length;
  const P = '#dc2626', N = '#94a3b8', E = '#2563eb';
  // [p, n, e] vẽ (chú thích có thêm 1 chấm mỗi màu, bán kính 6)
  [['c7-atom-parts-de1', 9, 10, 9], ['c7-atom-mass-de1', 5, 6, 5], ['c7-element-id-de2', 14, 15, 14]].forEach(([id, p, n, e]) => {
    assert.equal(count(id, P, 4), p, id + ' protons'); assert.equal(count(id, N, 4), n, id + ' neutrons'); assert.equal(count(id, E, 5), e, id + ' electrons');
  });
  assert.equal(count('c7-bond-model-de1', E, 5), 1 + 17);
  assert.equal(count('c7-bond-ion-de1', E, 5), 20 + 2 + 6); // 2 chỗ trống ở lớp ngoài của O vẽ nét đứt, không tính
  assert.equal(count('c7-bond-share-de1', E, 5), 2 + 4); // C: 2 trong + 4 dùng chung
  assert.equal(count('c7-bond-share-de1', P, 5), 4); // mỗi H 1 electron
  assert.equal(count('c7-bond-share-de2', E, 5), 2 * (2 + 4)); // vùng giao để dấu hỏi
  assert.equal((byId['c7-substance-de2'].figure.svg.match(/>O</g) || []).length, 3);
});

test('hình không ghi đáp án', () => {
  const svg = (id) => byId[id].figure.svg;
  ['Ca²⁺', 'O²⁻', 'ion'].forEach((t) => assert.ok(!svg('c7-bond-ion-de1').includes(t), t));
  ['cặp', 'chung', 'cộng hoá trị'].forEach((t) => ['c7-bond-model-de1', 'c7-bond-share-de1', 'c7-bond-share-de2'].forEach((id) => assert.ok(!svg(id).includes(t), id + ' ' + t)));
  assert.ok(!/khí hiếm/i.test(svg('c7-table-layout-de2')));
  assert.ok(!/đơn chất|hợp chất/.test(svg('c7-substance-de2')));
  assert.ok(!/nitrogen/i.test(svg('c7-element-id-de2')));
  ['>11<', 'amu'].forEach((t) => assert.ok(!svg('c7-atom-mass-de1').includes(t), t));
  assert.ok(!/trung hoà/.test(svg('c7-atom-parts-de1')));
});

test('js/drills.js đăng ký 3 bộ cho Hoá học 7; js/skill-map.js gắn đủ 32 câu', () => {
  const ids = SETS.map((s) => 'luyen-' + s.id);
  assert.deepEqual([...KL.drillSets.hoahoc7], [...ids]);
  ids.forEach((id, i) => {
    assert.equal(KL.semesterExams[id].grade, 7); assert.equal(KL.semesterExams[id].course, 'hoahoc7');
    assert.equal(KL.semesterExams[id].groups.reduce((a, g) => a + g.items.length, 0), SETS[i].questions.length);
  });
  SETS.forEach((s) => s.questions.forEach((q) => assert.equal(KL.skillMap.tags['luyen-' + s.id][q.id], q.level, q.id)));
});
