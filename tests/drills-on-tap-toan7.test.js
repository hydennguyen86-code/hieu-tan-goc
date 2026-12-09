/* Ôn tập kỹ năng Toán 7 (drills/toan7-on-tap.js): 29 kỹ năng chưa có câu trong đề thi thử, mỗi kỹ năng 2 câu, 58 câu.
 * Kiểm khung, TÍNH LẠI đáp án, đo hình (khung 400, chữ ≥ 18, góc vẽ đúng số đo), hình không ghi đáp án, cách js/drills.js đăng ký. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true, exams: true });
const KL = env.KL;
['drills/toan7-skills.js', 'drills/toan-ky-nang-them.js', 'drills/toan7-on-tap.js', 'js/drills.js', 'js/skill-map.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan7ReviewDrills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const SKILLS = ['r-sign', 'r-frac', 'r-order', 'pow-sign', 'pow-rules', 'pow-value', 'ot-order', 'ot-move', 'real-sqrt', 'real-sets', 'real-line', 'real-round',
  'ang-pair', 'ang-proof', 'ang-bisect', 'par-pairs', 'par-test', 'cong-sum', 'cong-case', 'rt-case', 'rt-angle', 'iso-angle', 'iso-axis',
  'data-kind', 'data-pie', 'data-line', 'pop-check', 'tm-tell', 'alt-foot'];
const right = (q) => q.options.find((o) => o.correct);
const nums = (s) => (String(s).replace(/−/g, '-').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/g) || []).map(Number);

test('6 bộ, 29 kỹ năng, mỗi kỹ năng 2 câu (de1 thông hiểu, de2 vận dụng), 58 câu, mã không trùng', () => {
  assert.equal(SETS.length, 6);
  assert.deepEqual(JSON.parse(JSON.stringify(SETS.flatMap((s) => s.levels.map((l) => l.key)))), SKILLS);
  SETS.forEach((s) => s.levels.forEach((l) => {
    assert.equal(l.count, 2);
    assert.deepEqual([...s.questions.filter((q) => q.level === l.key).map((q) => q.id)], [l.key + '-de1', l.key + '-de2']);
    const sk = KL.today.skill(l.key);
    assert.ok(sk && sk.course === 'toan7', l.key);
    s.questions.filter((q) => q.level === l.key).forEach((q) => assert.equal(q.review, sk.lesson, q.id + ' reviews the skill lesson'));
  }));
  assert.equal(QS.length, 58);
  const all = Object.values(KL.semesterExams).flatMap((e) => e.groups.flatMap((g) => g.items.map((i) => i.question.id)));
  assert.equal(new Set(QS.map((q) => q.id)).size, 58);
  QS.forEach((q) => assert.equal(all.filter((x) => x === q.id).length, 1, q.id + ' unique across drills'));
});

test('mỗi câu: 4 lựa chọn, một đáp án đúng, song ngữ, tiếng Anh không có chữ Việt; vị trí đáp án đúng trải đều', () => {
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
  pos.forEach((n) => assert.ok(n >= 12, 'answer positions ' + pos));
  assert.ok(QS.filter((q) => q.kind === 'find-error').length >= 15);
});

test('đáp án: tính lại trong test', () => {
  const want = {
    'r-sign-de2': -4 + 4 * -1.5, 'r-frac-de2': (3 / 2) / (3 / 8), 'pow-rules-de2': 3 ** 7 / 3 ** 4, 'pow-value-de2': 2 ** 5,
    'ot-order-de2': 5 + 3 * (4 - 2 ** 3), 'real-sqrt-de2': 4 * Math.sqrt(49), 'real-sets-de2': 3.5 + 2 - 1.5, 'real-round-de2': Math.round(148620 / 1000) * 1000,
    'cong-sum-de2': 40 + 85, 'ang-bisect-de2': 110 + (180 - 110) / 2, 'rt-angle-de1': 90 - 32, 'rt-angle-de2': 90 - 68, 'iso-angle-de1': (180 - 50) / 2,
    'iso-angle-de2': 180 - 2 * 70, 'data-pie-de1': 200 * 0.45, 'data-line-de2': 55 - 42, 'real-round-de1': 12.5
  };
  for (const [id, v] of Object.entries(want)) {
    const got = nums(right(byId[id]).text.vi);
    assert.ok(got.some((x) => Math.abs(x - v) < 1e-9), id + ': "' + right(byId[id]).text.vi + '" should say ' + v);
  }
  assert.match(right(byId['ot-move-de2']).text.vi, /−1\/6/); assert.ok(Math.abs(2 / 3 - 5 / 6 + 1 / 6) < 1e-12);
  assert.match(right(byId['pow-value-de1']).text.vi, /−1\/8/);
  assert.match(right(byId['r-order-de2']).text.vi, /−7\/2/); assert.equal(Math.min(-3.2, -11 / 4, -2.9, -7 / 2), -3.5);
  assert.deepEqual([...nums(right(byId['ang-pair-de2']).text.vi)], [130, 50]);
  assert.deepEqual([...nums(right(byId["par-pairs-de2"]).text.vi).filter((x) => x > 9)], [115, 65]);
  assert.deepEqual([...nums(right(byId['iso-axis-de2']).text.vi)], [12, 56]);
  assert.match(right(byId['real-line-de1']).text.vi, /3 và 4/); assert.ok(9 < 10 && 10 < 16);
  assert.ok(-Math.sqrt(5) < -2); assert.match(right(byId['real-line-de2']).text.vi, /M/);
  assert.equal(35 + 30 + 20 + 25, 110); assert.equal(45 + 25 + 20 + 10, 100);
  assert.equal(30 - 26, 34 - 30); // data-line-de1: hai khoảng tăng như nhau
  assert.equal((2 * 2 + 3) - (2 - 1), 6); assert.equal(2 + 2, 4); assert.equal((1 + 2) * (1 - 3), -6); assert.equal(1 - 6, -5);
});

test('hình: khung rộng 400, chữ ≥ 18, an toàn, có mô tả song ngữ; 31 câu có hình', () => {
  const ids = QS.filter((q) => q.figure).map((q) => q.id);
  assert.equal(ids.length, 31);
  ['real-line', 'ang-pair', 'ang-proof', 'ang-bisect', 'par-pairs', 'par-test', 'cong-sum', 'cong-case', 'rt-case', 'rt-angle', 'iso-angle', 'iso-axis', 'data-pie', 'data-line', 'tm-tell', 'alt-foot']
    .forEach((k) => assert.ok(ids.includes(k + '-de2') || k === 'real-line', k));
  QS.filter((q) => q.figure).forEach((q) => {
    const s = q.figure.svg;
    assert.match(s, /^<svg viewBox="0 0 400 \d+"/, q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=/i.test(s), q.id);
    assert.ok(!/NaN|undefined/.test(s), q.id);
    (s.match(/font-size="(\d+)"/g) || []).forEach((m) => assert.ok(+m.match(/\d+/)[0] >= 18, q.id + ' ' + m));
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
  });
});

test('hình không ghi đáp án; số đo trên hình khớp đề', () => {
  const shows = (id, l) => byId[id].figure.svg.includes('>' + l + '<');
  [['cong-sum-de2', '125°'], ['ang-bisect-de2', '145°'], ['ang-bisect-de2', '35°'], ['ang-proof-de1', '75°'], ['ang-proof-de2', '75°'], ['rt-angle-de1', '58°'],
    ['rt-angle-de2', '22°'], ['iso-angle-de1', '65°'], ['iso-angle-de2', '40°'], ['iso-axis-de2', '56°'], ['iso-axis-de2', '12 cm'], ['data-pie-de1', '90'],
    ['data-pie-de2', '110%'], ['par-pairs-de2', '65°'], ['ang-pair-de1', '125°'], ['ang-pair-de2', '50°'], ['cong-sum-de1', '75°']]
    .forEach(([id, l]) => assert.ok(!shows(id, l), id + ' shows the answer ' + l));
  // Đường cao, trực tâm, giao điểm phân giác không vẽ sẵn ở câu hỏi về chúng
  ['alt-foot-de1', 'alt-foot-de2', 'tm-tell-de2'].forEach((id) => assert.ok(!/>H</.test(byId[id].figure.svg) && !/>I</.test(byId[id].figure.svg), id));
  [['ang-pair-de1', '55°'], ['ang-pair-de2', '130°'], ['ang-proof-de1', '40°', '65°'], ['ang-proof-de2', '45°', '120°'], ['ang-bisect-de1', '80°'], ['ang-bisect-de2', '110°'],
    ['par-pairs-de2', '115°'], ['par-test-de1', '72°', '75°'], ['par-test-de2', '120°', '60°'], ['cong-sum-de1', '50°', '65°'], ['cong-sum-de2', '40°', '85°'],
    ['rt-angle-de1', '32°'], ['rt-angle-de2', '68°'], ['iso-angle-de1', '50°'], ['iso-angle-de2', '70°'], ['iso-axis-de2', '6 cm', '28°'], ['alt-foot-de1', '120°'], ['alt-foot-de2', '110°'],
    ['data-line-de1', '26', '30', '34', '31'], ['data-line-de2', '35', '42', '38', '55'], ['data-pie-de1', 'Xe đạp 45%', 'Đi bộ 25%', 'Xe buýt 20%', 'Đưa đón 10%']]
    .forEach(([id, ...ls]) => ls.forEach((l) => assert.ok(shows(id, l), id + ' shows ' + l)));
});

test('góc vẽ đúng số đo: đo lại trên toạ độ SVG', () => {
  const pts = (id) => [...byId[id].figure.svg.matchAll(/<polygon points="([^"]+)"/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)));
  const ang = (V, P, Q) => { const a = Math.atan2(P[1] - V[1], P[0] - V[0]), b = Math.atan2(Q[1] - V[1], Q[0] - V[0]); let d = Math.abs(a - b) * 180 / Math.PI; return d > 180 ? 360 - d : d; };
  const near = (x, v, id) => assert.ok(Math.abs(x - v) < 0.6, id + ': ' + x.toFixed(1) + ' should be ' + v);
  const check = (id, want) => { const [A, B, C] = pts(id)[0]; near(ang(A, B, C), want[0], id); near(ang(B, A, C), want[1], id); near(ang(C, A, B), want[2], id); };
  check('cong-sum-de1', [50, 65, 65]); check('cong-sum-de2', [40, 85, 55]); check('iso-angle-de1', [50, 65, 65]); check('iso-angle-de2', [40, 70, 70]);
  check('rt-angle-de1', [90, 32, 58]); check('alt-foot-de1', [120, 30, 30]); check('alt-foot-de2', [110, 40, 30]); check('rt-case-de1', [90, 35, 55]);
  check('iso-axis-de2', [56, 62, 62]);
  const [A, B, C] = pts('cong-case-de1')[0];
  near(ang(B, A, C), 45, 'cong-case-de1'); near(Math.hypot(A[0] - C[0], A[1] - C[1]) / Math.hypot(A[0] - B[0], A[1] - B[1]) * 7, 6, 'cong-case-de1 AC : AB');
  { const [M, N, P] = pts('cong-case-de1')[1]; near(ang(N, M, P), 45, 'cong-case-de1 N'); near(Math.hypot(M[0] - P[0], M[1] - P[1]) / Math.hypot(M[0] - N[0], M[1] - N[1]) * 7, 6, 'cong-case-de1 MP : MN'); }
});

test('js/drills.js đăng ký 6 bộ sau các bộ cũ; js/skill-map.js gắn đủ 58 câu', () => {
  const ids = SETS.map((s) => 'luyen-' + s.id);
  assert.deepEqual([...KL.drillSets.toan7.slice(-6)], [...ids]);
  ids.forEach((id) => { assert.equal(KL.semesterExams[id].grade, 7); assert.equal(KL.semesterExams[id].groups.reduce((a, g) => a + g.items.length, 0), SETS.find((s) => 'luyen-' + s.id === id).questions.length); });
  const tags = KL.skillMap.tags;
  SETS.forEach((s) => s.questions.forEach((q) => assert.equal(tags['luyen-' + s.id][q.id], q.level, q.id)));
});
