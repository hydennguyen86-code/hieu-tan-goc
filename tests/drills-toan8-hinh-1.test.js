/* Luyện kĩ năng Toán 8 học kì 1, hình học (drills/toan8-hinh-1.js): 12 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện hoặc từ toạ độ, đo hình từ SVG. Việc nối vào js/, tools/ có test khác lo. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan8-hinh-1.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan8Geometry1Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m8-quadrilaterals', 'm8-parallelogram', 'm8-rect-rhombus-square', 'm8-thales', 'm8-midline', 'm8-angle-bisector'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${msg}: ${a} ≠ ${b}`);
const val = (s) => { const m = s.replace(/(\d),(\d)/g, '$1.$2').match(/^\d+(?:\.\d+)?/); assert.ok(m, s); return +m[0]; };
const nums = (s) => s.match(/\d+/g).map(Number);
const ok = (id) => byId[id].options.find((o) => o.correct).text;

/* hình học phẳng: điểm [x, y] */
const dist = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const mid = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const at = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
const cross = (A, B, C, D) => (B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0]);
const parallel = (A, B, C, D) => Math.abs(cross(A, B, C, D)) < 1e-6 * dist(A, B) * dist(C, D);
const deg = (P, V, Q) => Math.acos(((P[0] - V[0]) * (Q[0] - V[0]) + (P[1] - V[1]) * (Q[1] - V[1])) / dist(P, V) / dist(Q, V)) * 180 / Math.PI;
const area = (A, B, C) => Math.abs(cross(A, B, A, C)) / 2;
const convex = (p) => { const s = p.map((P, i) => cross(P, p[(i + 1) % 4], p[(i + 1) % 4], p[(i + 2) % 4])); return s.every((x) => x > 1e-9) || s.every((x) => x < -1e-9); };
const isPara = ([A, B, C, D]) => parallel(A, B, D, C) && parallel(A, D, B, C);
/** Tam giác ABC có BC nằm ngang, biết ba cạnh. */
const tri = (ab, ac, bc) => { assert.ok(ab + ac > bc && ab + bc > ac && ac + bc > ab, 'bất đẳng thức tam giác'); const x = (ab * ab + bc * bc - ac * ac) / (2 * bc); return [[x, Math.sqrt(ab * ab - x * x)], [0, 0], [bc, 0]]; };

test('khung: mỗi kĩ năng của 6 bài có đúng 2 câu de1, de2; mỗi bộ 8–16 câu; mã không trùng', () => {
  const skills = plain(KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.equal(skills.length, 12);
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  const old = new Set(Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l).map((q) => q.id)));
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-[a-z-]+$/);
    assert.match(s.title.vi, /^Toán 8 kì 1 · /); assert.match(s.title.en, /^Maths 8 term 1 · /);
    assert.ok(s.goal.vi && s.goal.en && !VI.test(s.title.en + s.goal.en));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 16, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => { assert.equal(l.count, 2); assert.ok(l.title.vi && l.title.en && !VI.test(l.title.en)); });
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
  });
  const lessonOf = Object.fromEntries(skills);
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(q.id.startsWith(q.level + '-de')); assert.ok(!old.has(q.id), q.id); });
  assert.equal(new Set(QS.map((q) => q.id)).size, QS.length);
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, đủ song ngữ, số thập phân đúng kiểu', () => {
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq'); assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id);
    });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi: ' + b.vi); assert.ok(!/\d,\d(?!\d\d)/.test(b.en), q.id + ' en: ' + b.en);
    });
  });
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en', () => {
  SETS.forEach((s) => {
    const pos = [0, 0, 0, 0];
    s.questions.forEach((q) => pos[q.options.findIndex((o) => o.correct)]++);
    pos.forEach((n) => assert.equal(n, s.questions.length / 4, s.id + ' ' + pos));
  });
  ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((pick) => {
    const hits = QS.filter((q) => {
      const len = q.options.map((o) => o.text[l].length), c = q.options.findIndex((o) => o.correct), m = pick(...len);
      return len[c] === m && len.filter((x) => x === m).length === 1;
    }).map((q) => q.id);
    assert.ok(hits.length <= QS.length / 3, l + ' ' + pick.name + ': ' + hits.join(', '));
  }));
});

test('phản hồi của lựa chọn sai không đọc ra đáp số', () => {
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const t = q.options.find((o) => o.correct).text[l];
    if (!/^\d+ ?(°|cm|m²?)$/.test(t)) return;
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!o.feedback[l].includes(t), q.id + ': ' + o.feedback[l]));
  }));
});

test('câu có số: tính lại đáp số và lỗi sinh ra từng lựa chọn sai', () => {
  const apex = 180 / 9;
  // id: [đáp số đúng, các giá trị sai theo lỗi (đúng thứ tự lựa chọn), các số phải có trong đề]
  const want = {
    'm8-qu-angles-de1': [5 * 360 / 12, [5 * 180 / 12, 360 / 5, 360 / 12], [1, 2, 4, 5]],
    'm8-qu-isotrap-de1': [(17 - 7) / 2, [17 - 7, 17 / 2, (17 + 7) / 2], [7, 17]],
    'm8-qu-isotrap-de2': [(180 - apex) / 2, [180 - (180 - apex) / 2, 180 - apex, apex], [9]],
    'm8-pa-props-de1': [3 * 180 / 4, [180 / 4, 180 / 3, 3 * 360 / 4], [3]],
    'm8-pa-props-de2': [96 / 2 + 62 / 2 - 53, [96 + 62 - 53, 96 + 62 / 2 - 53, 96 / 2 + 62 - 53], [96, 62, 53]],
    'm8-rr-rhsq-de1': [(180 - 116) / 2, [116 / 2, 180 - 116, 90 / 2], [116]],
    'm8-th-direct-de1': [25 - 25 * 8 / 20, [25 * 8 / 20, 25 - (20 - 8), 25 - 8], [20, 8, 25]],
    'm8-th-direct-de2': [120 * (300 - 100) / 300, [120 * 100 / 300, 120 * 100 / (300 - 100), 120 - 100], [300, 120, 100]],
    'm8-ml-props-de1': [52, [52 / 2, 52 * 2, 180 - 52], [52]],
    'm8-ml-props-de2': [56 + 56 / 2 + 56 / 4, [56 + 56 / 2, 3 * 56, 56 + 56 / 4 + 56 / 16], [56]],
    'm8-ml-use-de1': [2 * (18 / 2 + 26 / 2), [18 / 2 + 26 / 2, 2 * (18 + 26), 4 * 18 / 2], [18, 26]],
    'm8-ml-use-de2': [340 / 2 + 260 + 340 / 2 + 260 / 2, [340 / 2 + 260 + 340 / 2, 340 / 2 + 260 + 340 / 2 + 260, 340 + 340 + 260], [340, 260]],
    'm8-ab-ratio-de1': [8 * 10 / 16, [8 * 16 / 10, 8, 8 - (16 - 10)], [10, 16, 8]],
    'm8-ab-ratio-de2': [400 * 24 / (24 + 40), [400 / 2, 400 * 24 / 40, 400 * 40 / (24 + 40)], [400, 24, 40]]
  };
  for (const [id, [good, bad, given]] of Object.entries(want)) {
    const q = byId[id];
    ['vi', 'en'].forEach((l) => {
      near(val(q.options.find((o) => o.correct).text[l]), good, id);
      q.options.filter((o) => !o.correct).forEach((o, i) => { near(val(o.text[l]), bad[i], id + ' lựa chọn sai ' + i); assert.ok(Math.abs(bad[i] - good) > 1e-6, id); });
      given.forEach((n) => assert.match(q.prompt[l], new RegExp('(^|\\D)' + n + '(\\D|$)'), id + ' ' + n));
    });
  }
  // câu còn lại không phải câu tính số, được kiểm ở test dưới (rr-rect-de1 có cả số lẫn chữ)
  assert.equal(QS.length - Object.keys(want).length, 10);
});

test('dựng lại hình bằng toạ độ: đáp số đo được trùng với đáp số tính', () => {
  { // Hình thang cân đáy 7, 17, chiều cao bất kì
    [3, 12, 20].forEach((h) => { const D = [0, 0], C = [17, 0], A = [5, h], B = [12, h]; near(dist(A, D), dist(B, C), 'cân'); near(dist(A, B), 7, 'đáy nhỏ'); near(dist(D, [A[0], 0]), val(ok('m8-qu-isotrap-de1').vi), 'DH'); });
  }
  { // Một viên đá: đáy lớn ở vòng ngoài
    const p = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)], P = p(5, 80), Q = p(5, 100), R = p(3, 100), S = p(3, 80);
    assert.ok(parallel(P, Q, S, R) && dist(P, Q) > dist(R, S)); near(dist(P, S), dist(Q, R), 'cạnh bên');
    near(deg(Q, P, S), val(ok('m8-qu-isotrap-de2').vi), 'góc kề đáy lớn'); near(deg(P, S, R), 100, 'góc kề đáy nhỏ');
  }
  { // Hình bình hành theo góc
    const t = 135 * Math.PI / 180, A = [0, 0], B = [6, 0], D = [4 * Math.cos(t), 4 * Math.sin(t)], C = [B[0] + D[0], D[1]];
    near(deg(D, A, B), 3 * deg(A, B, C), 'A = 3B', 1e-6); near(deg(B, C, D), val(ok('m8-pa-props-de1').vi), 'góc C', 1e-6);
  }
  { // Công viên: có hình bình hành như vậy, cạnh còn lại 61 m
    const O = [0, 0], c = (48 ** 2 + 31 ** 2 - 53 ** 2) / (2 * 48 * 31); assert.ok(Math.abs(c) < 1);
    const A = [48, 0], B = [31 * c, 31 * Math.sqrt(1 - c * c)], C = [-48, 0], D = [-B[0], -B[1]];
    assert.ok(isPara([A, B, C, D])); near(dist(A, B), 53, 'AB'); near(dist(B, C), 61, 'BC', 1e-6); near(dist(A, O) + dist(O, B) - dist(A, B), val(ok('m8-pa-props-de2').vi), 'đi vòng', 1e-9);
  }
  { // Hình thoi góc B = 116°
    const h = 58 * Math.PI / 180, B = [0, 0], A = [Math.cos(h), Math.sin(h)], C = [Math.cos(h), -Math.sin(h)]; near(deg(A, B, C), 116, 'B', 1e-6); near(deg(B, A, C), val(ok('m8-rr-rhsq-de1').vi), 'BAC', 1e-6);
  }
  { // Thalès: tam giác DEF tuỳ ý
    [15, 25, 40].forEach((ef) => { const [D, E, F] = tri(20, 25, ef), M = at(D, E, 8 / 20), N = at(D, F, 0.4); assert.ok(parallel(M, N, E, F)); near(dist(N, F), val(ok('m8-th-direct-de1').vi), 'NF', 1e-9); });
  }
  { // Tam giác lồng nhau
    let T = tri(17, 19, 20), sum = 0; for (let i = 0; i < 3; i++) { sum += dist(T[0], T[1]) + dist(T[1], T[2]) + dist(T[2], T[0]); T = [mid(T[1], T[2]), mid(T[2], T[0]), mid(T[0], T[1])]; }
    near(sum, val(ok('m8-ml-props-de2').vi), 'tổng chu vi', 1e-6);
  }
  { // Góc MIK và MNP với vài tam giác có góc N = 52°
    [30, 60, 100].forEach((m) => { const N = [0, 0], P = [10, 0], x = 10 * Math.sin((128 - m) * Math.PI / 180) / Math.sin(m * Math.PI / 180), M = [x * Math.cos(52 * Math.PI / 180), x * Math.sin(52 * Math.PI / 180)]; near(deg(M, mid(M, N), mid(M, P)), 52, 'MIK', 1e-6); });
  }
  { // Trung điểm bốn cạnh: đường chéo 18, 26 cắt nhau theo góc bất kì
    [40, 90, 120].forEach((a) => {
      const t = a * Math.PI / 180, A = [-7, 0], C = [11, 0], B = [10 * Math.cos(t), 10 * Math.sin(t)], D = [-16 * Math.cos(t), -16 * Math.sin(t)]; near(dist(B, D), 26, 'BD', 1e-9); assert.ok(convex([A, B, C, D]));
      const [M, N, P, Q] = [mid(A, B), mid(B, C), mid(C, D), mid(D, A)]; near(dist(M, N) + dist(N, P) + dist(P, Q) + dist(Q, M), val(ok('m8-ml-use-de1').vi), 'chu vi MNPQ', 1e-9);
    });
  }
  { // Lều
    const [A, B, C] = tri(340, 340, 260), D = mid(A, B), E = mid(A, C); assert.ok(parallel(D, E, B, C)); near(dist(D, E) + dist(E, C) + dist(C, B) + dist(B, D), val(ok('m8-ml-use-de2').vi), 'ruy băng', 1e-6);
  }
  { // Phân giác NK
    const [N, M, P] = tri(10, 16, 13), K = at(M, P, 5 / 13); near(dist(K, P), 8, 'KP'); near(deg(M, N, K), deg(K, N, P), 'NK là phân giác', 1e-6); near(dist(M, K), val(ok('m8-ab-ratio-de1').vi), 'MK');
  }
  // Vườn 400 m²: góc A nhọn hay tù đều cho cùng kết quả
  [1, -1].forEach((sg) => {
    const s = 400 * 2 / (24 * 40), a = Math.sqrt(24 ** 2 + 40 ** 2 - 2 * 24 * 40 * sg * Math.sqrt(1 - s * s)), [A, B, C] = tri(24, 40, a), D = at(B, C, 24 / 64);
    near(area(A, B, C), 400, 'cả vườn', 1e-6); near(deg(B, A, D), deg(D, A, C), 'AD là phân giác', 1e-6); near(area(A, B, D), val(ok('m8-ab-ratio-de2').vi), 'ABD', 1e-6);
  });
});

test('câu suy luận: thử từng lựa chọn bằng toán', () => {
  { // Bốn số đo góc
    const g = [88, 97, 76, 109]; ['vi', 'en'].forEach((l) => assert.deepEqual(plain(nums(byId['m8-qu-angles-de2'].prompt[l])), g));
    const sum = g.reduce((a, b) => a + b); assert.equal(sum, 370); assert.ok(g.every((x) => x < 180)); // từng góc hợp lệ, chỉ có tổng sai
    g.forEach((x) => assert.ok(x - 10 > 0 && x - 10 < 180)); // sửa góc nào cũng được 360°: không biết góc nào sai
    assert.match(ok('m8-qu-angles-de2').vi, /^Có ít nhất một số đo sai/);
  }
  { // Đường chéo: dựng tứ giác từ OA, OB, OC, OD
    const good = byId['m8-pa-signs-de1'].options.filter((o) => { const [a, b, c, d] = nums(o.text.vi), t = 1.1, p = [[-a, 0], [b * Math.cos(t), b * Math.sin(t)], [c, 0], [-d * Math.cos(t), -d * Math.sin(t)]]; assert.ok(convex(p)); return isPara(p); });
    assert.equal(good.length, 1); assert.ok(good[0].correct);
  }
  { // Khung tre: hai thứ tự nối
    const [A, B, D] = tri(40, 65, 60), C = [B[0] + D[0] - A[0], B[1] + D[1] - A[1]]; assert.ok(isPara([A, B, C, D]) && convex([A, B, C, D]));
    const h1 = Math.sqrt(40 ** 2 - 30 ** 2), h2 = Math.sqrt(65 ** 2 - 30 ** 2), K = [[0, h1], [30, 0], [0, -h2], [-30, 0]]; near(dist(K[0], K[1]), 40, 'k'); near(dist(K[3], K[0]), 40, 'k'); near(dist(K[1], K[2]), 65, 'k'); near(dist(K[2], K[3]), 65, 'k');
    assert.ok(convex(K) && !isPara(K)); assert.match(ok('m8-pa-signs-de2').vi, /kề nhau/);
  }
  { // DE = AM với mọi vị trí của M
    [[5, 9], [8, 3], [6, 6]].forEach(([b, c]) => [0.1, 0.5, 0.8].forEach((t) => { const M = at([0, b], [c, 0], t); near(dist([0, M[1]], [M[0], 0]), dist([0, 0], M), 'DE = AM'); }));
    assert.equal(ok('m8-rr-rect-de1').vi, '13 cm'); assert.match(byId['m8-rr-rect-de1'].prompt.vi, /AM = 13 cm/);
    assert.deepEqual(plain(byId['m8-rr-rect-de1'].options.slice(1, 3).map((o) => val(o.text.vi))), [6.5, 26]);
  }
  { // Móng nhà: có hình thang cân khớp số đo nhưng không phải hình chữ nhật; thêm AD = BC thì chỉ còn hình chữ nhật 12 × 5
    const p = 3, r = 25 / 3, h = Math.sqrt(12 ** 2 - ((r - p) / 2) ** 2), A = [-p / 2, h], D = [p / 2, h], C = [r / 2, 0], B = [-r / 2, 0];
    near(dist(A, B), 12, 'AB'); near(dist(C, D), 12, 'CD'); near(dist(A, C), 13, 'AC'); near(dist(B, D), 13, 'BD'); assert.ok(convex([A, B, C, D])); assert.ok(Math.abs(deg(A, B, C) - 90) > 5); assert.ok(dist(A, D) !== dist(B, C));
    assert.equal(12 ** 2 + 5 ** 2, 13 ** 2); assert.match(ok('m8-rr-rect-de2').vi, /^Đo AD và BC/);
  }
  { // Gấp giấy: phân giác góc A đi qua C chỉ khi hai cạnh kề bằng nhau
    [[21, 29.7], [10, 11], [15, 15]].forEach(([w, h]) => assert.equal(Math.abs(Math.atan2(h, w) * 180 / Math.PI - 45) < 1e-9, w === h)); assert.match(ok('m8-rr-rhsq-de2').vi, /AC chia đôi góc A/);
  }
  { // Thalès đảo: dựng D, E rồi thử song song
    const good = byId['m8-th-converse-de1'].options.filter((o) => { const n = nums(o.text.vi), ae = n[2], ac = /AC/.test(o.text.vi) ? n[3] : n[2] + n[3], [A, B, C] = tri(10, ac, 12); return parallel(at(A, B, 0.4), at(A, C, ae / ac), B, C); });
    assert.equal(good.length, 1); assert.ok(good[0].correct);
  }
  { // Thanh DE: AC = 75 thì AE = 20 hay 25 đều cho DE = 20, chỉ một trường hợp song song
    const [A, B, C] = tri(90, 75, 60), D = at(A, B, 30 / 90);
    [[20, false], [25, true]].forEach(([ae, par]) => { const E = at(A, C, ae / 75); near(dist(D, E), 20, 'DE', 1e-6); assert.equal(parallel(D, E, B, C), par); });
    assert.match(ok('m8-th-converse-de2').vi, /AD \/ AB với AE \/ AC$/);
  }
  { // Tỉ lệ thức đường phân giác, DE ≠ DF
    const good = byId['m8-ab-reason-de1'].options.filter((o) => [[7, 11, 9], [12, 5, 13], [6, 10, 5]].every(([de, df, ef]) => {
      const [D, E, F] = tri(de, df, ef), I = at(E, F, de / (de + df)); near(deg(E, D, I), deg(I, D, F), 'DI là phân giác', 1e-6);
      const L = { IE: dist(I, E), IF: dist(I, F), DE: de, DF: df, EF: ef }, [a, b, c, d] = o.text.vi.match(/[A-Z]{2}/g).map((k) => L[k]); return Math.abs(a / b - c / d) < 1e-9;
    }));
    assert.equal(good.length, 1); assert.ok(good[0].correct);
  }
  { // Tỉ số chưa cho độ dài: hai tam giác khác BC, cùng tỉ số, khác DB; còn BC = 40 thì không có tam giác
    const db = [20, 30].map((bc) => { const [A, B, C] = tri(16, 24, bc), D = at(B, C, 2 / 5); near(deg(B, A, D), deg(D, A, C), 'AD', 1e-6); return dist(B, D); });
    near(db[0], 8, 'DB'); near(db[1], 12, 'DB'); assert.equal(16 + 24, 40); assert.throws(() => tri(16, 24, 40)); assert.match(ok('m8-ab-reason-de2').vi, /cần thêm BC$/);
  }
});

/* ---------- hình ---------- */
const figs = QS.filter((q) => q.figure);
const all = (s, re) => [...s.matchAll(re)].map((m) => m.slice(1));
const polys = (id) => all(byId[id].figure.svg, /<polygon points="([^"]+)"/g).map(([p]) => p.split(' ').map((x) => x.split(',').map(Number)));
const lines = (s) => all(s, /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g).map((a) => a.map(Number));
const paths = (s) => all(s, /<path d="([^"]+)"/g).map(([d]) => { const n = d.match(/-?[\d.]+/g).map(Number); return d.includes('A') ? [n[0], n[1], n[7], n[8]] : n; });
const texts = (s) => all(s, /<text x="([\d.-]+)" y="([\d.-]+)" text-anchor="(\w+)" font-size="(\d+)"[^>]*>([^<]+)</g).map(([x, y, a, z, t]) => {
  const w = [...t].reduce((n, c) => n + (c === ' ' ? 0.3 : /[mM]/.test(c) ? 0.95 : /[A-Z]/.test(c) ? 0.75 : 0.6), 0) * z, l = a === 'end' ? x - w : a === 'middle' ? x - w / 2 : +x;
  return { t, l, r: l + w, top: y - 0.75 * z, bottom: +y, size: +z };
});
const labels = (id) => texts(byId[id].figure.svg).map((t) => t.t);

test('hình: khung 400, chữ ≥ 20, không tràn, chữ không đè chữ hay nét; alt song ngữ', () => {
  assert.ok(figs.length >= QS.length / 4 && figs.length <= QS.length / 3, 'số hình ' + figs.length);
  figs.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1];
    assert.ok(!/NaN|undefined|<script|\son\w+=|<image|href=/.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const T = texts(s), segs = lines(s);
    polys(q.id).forEach((p) => p.forEach((P, i) => segs.push([...P, ...p[(i + 1) % p.length]])));
    paths(s).forEach((n) => { for (let i = 0; i + 3 < n.length; i += 2) segs.push(n.slice(i, i + 4)); });
    assert.equal(T.length, (s.match(/<text/g) || []).length, q.id);
    T.forEach((a, i) => {
      assert.ok(a.size >= 20 && a.l >= 0 && a.r <= 400 && a.top >= 0 && a.bottom <= h - 4, q.id + ' chữ tràn: ' + a.t);
      T.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.bottom <= b.top || b.bottom <= a.top, `${q.id}: "${a.t}" đè "${b.t}"`));
      segs.forEach(([x1, y1, x2, y2]) => {
        for (let k = 0; k <= 400; k++) {
          const x = x1 + (x2 - x1) * k / 400, y = y1 + (y2 - y1) * k / 400;
          assert.ok(!(x > a.l && x < a.r && y > a.top && y < a.bottom), `${q.id}: nét đè chữ "${a.t}"`);
        }
      });
    });
    segs.forEach(([x1, y1, x2, y2]) => assert.ok(Math.min(x1, x2) >= 2 && Math.max(x1, x2) <= 398 && Math.min(y1, y2) >= 2 && Math.max(y1, y2) <= h - 2, q.id + ' nét tràn'));
  });
});

test('hình vẽ đúng tỉ lệ với đề (đo từ toạ độ SVG)', () => {
  const ratio = (px, real, msg) => { const u = px[0] / real[0]; px.forEach((p, i) => near(p / u, real[i], msg, 0.006 * Math.max(...real))); };
  const seg = (id, i) => { const [a, b, c, d] = lines(byId[id].figure.svg)[i]; return [[a, b], [c, d]]; };
  { const id = 'm8-qu-isotrap-de1', [[A, B, C, D]] = polys(id), [, H] = seg(id, 0); ratio([dist(A, B), dist(C, D), dist(D, H)], [7, 17, 5], id); near(dist(A, D), dist(B, C), id, 0.1); near(H[0], A[0], id); near(H[1], D[1], id); near(A[1], B[1], id); }
  { const id = 'm8-qu-isotrap-de2', P = polys(id); assert.equal(P.length, 9); P.forEach(([a, b, c, d]) => { near(deg(b, a, d), 80, id, 0.3); near(deg(a, b, c), 80, id, 0.3); near(dist(a, d), dist(b, c), id, 0.2); assert.ok(dist(a, b) > dist(c, d)); }); near(P[0][0][1], P[8][1][1], 'chân vòm'); }
  { const id = 'm8-pa-props-de2', [[A, B, C, D]] = polys(id); assert.ok(dist([A[0] + C[0], A[1] + C[1]], [B[0] + D[0], B[1] + D[1]]) < 0.3); ratio([dist(A, B), dist(B, C), dist(A, C), dist(B, D)], [53, 61, 96, 62], id); const O = seg(id, 2)[1]; near(dist(O, mid(A, C)), 0, id, 0.15); near(dist(O, mid(B, D)), 0, id, 0.15); }
  { const id = 'm8-rr-rect-de1', [[A, B, C]] = polys(id), [D, M] = seg(id, 0), [, E] = seg(id, 1); near(deg(B, A, C), 90, id, 1e-6); near(area(B, M, C) / dist(B, C), 0, id, 0.1); assert.ok(D[0] === A[0] && D[1] === M[1] && E[0] === M[0] && E[1] === A[1]); near(dist(D, E), dist(A, M), id, 0.1); assert.ok(Math.abs(dist(B, M) / dist(B, C) - 0.5) > 0.05, 'M không là trung điểm'); }
  { const id = 'm8-th-direct-de2', [[A, B, C]] = polys(id), [D, E] = seg(id, 0); ratio([dist(A, B), dist(B, C), dist(D, B), dist(D, E)], [300, 120, 100, 80], id); near(deg(A, B, C), 90, id, 1e-6); near(area(A, E, C) / dist(A, C), 0, id, 0.1); near(D[0], E[0], id); }
  { const id = 'm8-ml-props-de2', P = polys(id); assert.equal(P.length, 3); [1, 2].forEach((i) => { const m = [mid(P[i - 1][1], P[i - 1][2]), mid(P[i - 1][2], P[i - 1][0]), mid(P[i - 1][0], P[i - 1][1])]; m.forEach((X, k) => near(dist(X, P[i][k]), 0, id, 0.15)); }); }
  { const id = 'm8-ml-use-de2', [[A, B, C], [D, E]] = polys(id); ratio([dist(A, B), dist(A, C), dist(B, C), dist(D, E)], [340, 340, 260, 130], id); near(dist(D, mid(A, B)), 0, id, 0.15); near(dist(E, mid(A, C)), 0, id, 0.15); }
  { const id = 'm8-ab-ratio-de2', [[A, B, C], [, , D]] = polys(id); ratio([dist(A, B), dist(A, C)], [24, 40], id); near(deg(B, A, D), deg(D, A, C), id, 0.2); near(area(A, B, C) / (dist(A, B) / 24) ** 2, 400, id, 2); }
});

test('hình ghi đúng số của đề, không ghi đáp số; alt không lộ đáp số', () => {
  const show = { 'm8-qu-isotrap-de1': ['7 cm', '17 cm', '?'], 'm8-qu-isotrap-de2': ['?'], 'm8-pa-props-de2': ['53 m'], 'm8-rr-rect-de1': [], 'm8-th-direct-de2': ['120 cm', '100 cm', '300 cm', '?'], 'm8-ml-props-de2': [], 'm8-ml-use-de2': ['340 cm', '260 cm'], 'm8-ab-ratio-de2': ['24 m', '40 m'] };
  assert.deepEqual(plain(figs.map((q) => q.id)).sort(), Object.keys(show).sort());
  for (const [id, ls] of Object.entries(show)) {
    assert.deepEqual(labels(id).filter((t) => /\d|\?/.test(t)).sort(), [...ls].sort(), id);
    ['vi', 'en'].forEach((l) => assert.ok(!new RegExp('(^|\\D)' + val(ok(id)[l]) + '(\\D|$)').test(byId[id].figure.alt[l]), id + ' alt'));
  }
});
