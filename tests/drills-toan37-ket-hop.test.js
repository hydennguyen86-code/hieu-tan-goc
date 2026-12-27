/* Bộ luyện Toán 3 và Toán 7 ghép hai bài (drills/toan3-ket-hop-1.js, drills/toan7-ket-hop-1.js): 17 + 17 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-ket-hop-1.js', 'drills/toan7-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan3KetHop1Drills, ...KL.toan7KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 7 bộ, 34 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 7); assert.equal(QS.length, 68); assert.equal(new Set(QS.map((q) => q.id)).size, 68);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 34);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan[37]-kh-[a-z-]+$/); assert.match(s.title.vi, /^Toán [37] · /); assert.match(s.title.en, /^Maths [37] · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']);
      assert.ok(sk, l.key); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
    });
  });
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((g) => {
      assert.equal(new Set(q.options.map((o) => o.text[g])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]/, q.id); });
    });
    q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id));
  });
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; });
  at.forEach((n) => assert.ok(n >= 12 && n <= 22, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId[id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId[id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

const n0 = (c) => nums(c)[0];
const ps = (s) => nums(s)[0];
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(r[0][0]), id + ' ' + r[0][0]); };

test('Toán 3: tính lại đáp số', () => {
  const o = (id) => D(id).dong.join('').split('#').length - 1, m = (id) => D(id).mat, u = D('ms-unit-tt5');
  const tien = (id, c) => sum(D(id).hang.map((r) => nums(r[0])[0] * nums(r[c])[0]));
  kq({ 'fr-equal-tt5': 4 * o('fr-equal-tt5'), 'fr-compare-tt5': 1000 / 5, 'fr-of-tt5': 20000 - 36000 / 4, 'pa-peri-tt5': (80 + 40) * 2, 'pa-area-tt5': o('pa-area-tt5') / 3, 'pa-which-tt5': (9 + 9 / 3) * 2,
    'mo-count-tt5': tien('mo-count-tt5', 2), 'mo-change-tt5': 50000 - 7000 * 4, 'ck-dur-tt5': (m('ck-dur-tt5')[1].phut - m('ck-dur-tt5')[0].phut) * 3, 'ck-cal-tt5': (30 - 28 + 3) * 5000, 'ms-convert-tt5': 1000 / 4,
    'ms-unit-tt5': 15 / (u.den - u.tu), 'dt-read-tt5': 2 * 20000 - nums(D('dt-read-tt5').hang[1][2])[0], 'dt-calc-tt5': sum(bar('dt-calc-tt5')) / 4, 'tm-scale-tt5': 500 * 6 / 1000, 'tm-ratio-tt5': (8 + 4) * 2 / 6 });
  const h = m('ck-read-tt5')[0]; assert.deepEqual([h.gio, h.phut + 30], nums(right(byId['ck-read-tt5']).text.vi).slice(0, 2));
  const v = m('ck-read-tt6')[0]; kq({ 'ck-read-tt6': 100000 - (12 + v.gio < 15 ? 25000 : 35000) });
});

test('Toán 3: xét lời nói, tìm chỗ sai, bảng chỉ có một dòng đạt', () => {
  const nghin = (s) => nums(s)[0];
  mot('fr-compare-tt6', (r) => +r[1].split('/')[1] < 4 && nghin(r[2]) >= 10000);
  mot('pa-peri-tt6', (r) => (n0(r[1]) + n0(r[2])) * 2 >= 20 && nghin(r[3]) <= 2 * 20000 + 5000);
  mot('ms-unit-tt6', (r) => /ml$/.test(r[1]) && n0(r[1]) >= 100 && nghin(r[2]) <= 20000);
  mot('tm-ratio-tt6', (r) => { const a = n0(r[1]) * 10, b = n0(r[2]); return b === 3 * a && a + b > 100; });
  mot('ck-cal-tt6', (r) => { const [a, b] = [r[1], r[2]].map((x) => x.split('/').map(Number)); assert.deepEqual([a[1], b[1]], [11, 12]); return 30 - a[0] + 1 + b[0] === 5 && +r[3] > 20; });
  assert.equal(o6('pa-area-tt6') * 3, 9 * 2); say('pa-area-tt6', /^Đúng/); say('fr-equal-tt6', /^Sai, vì 50 mm bằng 5 cm/); assert.equal((50000 + 10000) / 3, 20000); say('mo-count-tt6', /^Đúng/);
  assert.equal(50000 - 8000 * 3 - (2 * 10000 + 5000), 1000); say('mo-change-tt6', /thiếu 1 000 đồng$/); assert.equal((35 - 15) / 2, 10); say('tm-scale-tt6', /^Sai.*10 phút$/);
  const c = nums(D('dt-read-tt6').hang[2][2])[0] / nums(D('dt-read-tt6').hang[2][1])[0]; assert.equal(c, 2); say('dt-read-tt6', /chỉ gấp 2 lần$/);
  const t = D('dt-calc-tt6'); assert.equal(sum(t.hang.map((r) => r.soHinh)) * t.moiHinh, 9); say('dt-calc-tt6', /9 tấm nên thu 45 000 đồng$/);
  say('fr-of-tt6', /^Bước 3$/); say('pa-which-tt6', /^Bước 2$/); say('ck-dur-tt6', /^Bước 1$/); say('ms-convert-tt6', /^Không có bước nào sai$/);
});
function o6(id) { return D(id).dong.join('').split('#').length - 1; }

test('Toán 7: tính lại đáp số', () => {
  const V = (id) => { const h = D(id); return h.dai * h.rong * h.cao; }, B = (id) => { const h = D(id); return 2 * (h.dai + h.rong) * h.cao; }, P = (x) => x * x - x + 4;
  kq({ 'prop-cross-tt5': 6 * 12 / 8, 'prop-share-tt5': 180 / 15 * 7, 'pq-direct-tt5': V('pq-direct-tt5') / (12 / 4), 'pq-inverse-tt5': 4 * 3 / 2 * 8 / 4 / 3, 'poly-value-tt5': 9 + 6 + 5, 'poly-root-tt5': 6 * 5 * 3 / 6, 'cong-sum-tt5': (180 - 60) / 3,
    'cong-case-tt5': (5 + 8 + Math.sqrt(25 + 64 - 40)) * 10, 'box-cube-tt5': V('box-cube-tt5') / 5 * 3, 'prism-volume-tt5': 6 * 8 / 2 * P(-2), 'prism-lateral-tt5': B('prism-lateral-tt5') / 12 * 3000 });
  const k = nums(right(byId['pq-kind-tt5']).text.vi); assert.deepEqual(k, [120 / 20]); say('pq-kind-tt5', /^Tỉ lệ nghịch/); D('pq-kind-tt5').hang.slice(0, 2).forEach((r) => assert.equal(r[0] * r[1], 120));
  [1, 2, 3].forEach((x) => assert.equal(2 * ((x * x + 2 * x) + (3 * x - x * x + 4)) * 2, 20 * x + 16)); say('poly-collect-tt5', /^20x \+ 16$/);
  const q = D('prob-value-tt5').phan.map((p) => p.so * 50 / 100); assert.equal(q[0] / (sum(q) - 10), 1 / 4); say('prob-value-tt5', /^1\/4$/); say('prism-faces-tt5', /^1\/3$/); assert.equal(12, 60 / 5); say('aexpr-words-tt5', /^60\/x$/);
  assert.ok(![40, 50, 70, 80].includes(180 - 55 - 65)); say('prob-kind-tt5', /không thể$/);
});

test('Toán 7: xét lời nói, tìm chỗ sai, bảng chỉ có một dòng đạt', () => {
  mot('pq-direct-tt6', (r) => { const s = 2 * (n0(r[1]) + n0(r[2])) * n0(r[3]); return s >= 24 && s / 4 <= 7; });
  mot('prism-volume-tt6', (r) => { const v = n0(r[1]) * n0(r[2]) / 2 * n0(r[3]); return v >= 50 && 2 * v <= 130; });
  mot('prob-value-tt6', (r) => { const [a, b] = nums(r[2]), p = a / (a + b); return p === 1 / 4 && p * n0(r[1]) >= 10; });
  mot('cong-case-tt6', (r) => r[1] === '∠B = ∠N' && 2 * n0(r[2]) === 10);
  const f = { A: (x) => 2 * x * x + x - 2 * x * x + 5, B: (x) => x ** 3 + 3 * x - x ** 3 - 4, C: (x) => 5 * x * x - x + 5, D: (x) => 5 * x }; mot('poly-collect-tt6', (r) => [2, 3].every((x) => Math.abs(f[r[0]](x) / x - f[r[0]](1)) < 1e-9));
  const g = { A: (x) => 2 * (x - 3), B: (x) => 2 * x - 3, C: (x) => 2 * (x + 3), D: (x) => (x - 3) ** 2 }; mot('aexpr-words-tt6', (r) => g[r[0]](3) === 0 && g[r[0]](6) === 2 * (6 - 3));
  assert.equal([-2, -1, 1, 2].filter((x) => x * x + 2 * x > 0).length, 2); say('poly-value-tt6', /xác suất là 1\/2$/); say('poly-root-tt6', /không thể$/); assert.equal(12 * 9 * 6, 648); say('prop-share-tt6', /^Đúng/);
  assert.notEqual(30 + 50, (60 + 50) / 2); say('pq-kind-tt6', /^Sai.*T\/x thay đổi$/); say('box-cube-tt6', /^Đúng, vì V = 20h/); say('prism-lateral-tt6', /6x²$/); say('prob-kind-tt6', /2 mặt đáy.*ngẫu nhiên$/);
  say('prop-cross-tt6', /^Bước 2$/); say('pq-inverse-tt6', /^Bước 1$/); say('cong-sum-tt6', /^Bước 3$/); say('prism-faces-tt6', /^Không có bước nào sai$/);
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 15, 'dong-ho': 3, day: 8, cot: 1, tranh: 1, thuoc: 1, luoi: 3, 'tam-giac': 2, 'tam-giac-goc': 2, hop: 3, quat: 1 });
});
