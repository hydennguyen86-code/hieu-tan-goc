/* Bộ luyện Toán 3 và Toán 7 ghép hai bài, phần 2 (drills/toan3-ket-hop-2.js, drills/toan7-ket-hop-2.js): 17 + 17 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-ket-hop-2.js', 'drills/toan7-ket-hop-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan3KetHop2Drills, ...KL.toan7KetHop2Drills]);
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

/** Luỹ thừa viết bằng chữ số mũ trên, và căn bậc hai. */
const MU = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6 };
const can = (s) => Math.sqrt(+s.replace('√', '')), lt = (s) => (+s.slice(0, -1)) ** MU[s.slice(-1)];
const tg = (a) => { const [x, y, z] = [...a].sort((p, q) => p - q); return x + y > z + 1e-9; };

test('Toán 3: tính lại đáp số', () => {
  const mid = 1600 / 2, tr = D('ts-solve-tt5'), gia = bar('ex-order-tt5');
  kq({ 'md-meaning-tt5': 400 * 5 / 1000, 'md-rem-tt5': 6 * Math.ceil(35 / 6) - 35, 'o4-addsub-tt5': 2000 + 350 + 1875, 'o4-muldiv-tt5': 1215 * 4 + 340, 'ex-order-tt5': gia[1] + 4 * gia[2], 'ex-left-tt5': (3500 + 2500) / 3,
    'mm-add-sub-tt5': 3000 + 4000, 'mm-mul-div-tt5': 8000 / 2, 'mm-zeros-tt5': 500 * 4 / 1000, 'km-convert-tt5': 3000 - 1350, 'mp-mid-tt5': mid - 150, 'ts-solve-tt5': sum(tr.hang.map((r) => r.soHinh)) * tr.moiHinh / 3, 'fu-addsub-tt5': 25 + 7 * 4, 'fu-muldiv-tt5': 36 / 4 - 5 });
  assert.equal(1200 + 800, 2 * 1000); say('km-unit-tt5', /^ki-lô-mét$/); assert.equal(1300 + 700, 2000); say('mp-between-tt5', /A$/); say('ts-plan-tt5', /^Đổi 2 km ra mét rồi tìm/);
});

test('Toán 3: xét lời nói, tìm chỗ sai, bảng chỉ có một dòng đạt', () => {
  mot('md-rem-tt6', (r) => n0(r[2]) < 5 && n0(r[1]) * 5 + n0(r[2]) === 38);
  mot('km-convert-tt6', (r) => n0(r[1]) * 1000 / 2 === n0(r[2]));
  mot('km-unit-tt6', (r) => [r[1], r[2]].every((x) => / m$/.test(x)) && n0(r[1]) + n0(r[2]) === 2000);
  mot('ts-solve-tt6', (r) => { const n = n0(r[1]) + n0(r[2]); return n % 6 === 0 && n / 6 >= 6; });
  mot('fu-muldiv-tt6', (r) => 2 * n0(r[1]) > 25 && 2 * n0(r[1]) % 7 === 0);
  mot('ex-left-tt6', (r) => /^48 : 4 × 3 = 36$/.test(r[1])); assert.equal(48 / 4 * 3, 36);
  say('md-meaning-tt6', /^Đúng/); assert.equal(2418 / 2, 1209); say('o4-muldiv-tt6', /1 209 m$/); assert.equal(3000 + 5000, 8000); say('mm-add-sub-tt6', /^Sai.*8 000/); assert.equal(80 * 5, 400); say('mm-zeros-tt6', /^Sai.*chỉ bằng 400$/);
  assert.equal(2000 - 850, 1150); say('mp-between-tt6', /^Đúng/); assert.equal(6200 - 2450, 3750); say('fu-addsub-tt6', /^Sai.*3 750/);
  const h = D('mp-mid-tt6'); assert.equal((h.tu + h.den) / 2, 5); say('mp-mid-tt6', /vạch 5 cm$/);
  say('o4-addsub-tt6', /^Bước 1$/); say('ex-order-tt6', /^Bước 2$/); say('mm-mul-div-tt6', /^Không có bước nào sai$/); assert.equal(20000 - 3000 * 5, 5000); say('ts-plan-tt6', /^Bước 2$/);
});

test('Toán 7: tính lại đáp số', () => {
  const tb = sum(bar('real-round-tt5')) / 3, q = D('dp-decide-tt5').phan.map((p) => p.so);
  kq({ 'r-sign-tt5': -8 * 3 / 4 - 1.5, 'r-frac-tt5': 180 - 2 * (180 * 2 / 9), 'tri-ineq-tt5': [4, 9].filter((x) => tg([4, 9, x])).map((x) => 13 + x)[0], 'tri-perp-tt5': Math.floor(Math.sqrt(20)) + 1, 'pow-rules-tt5': Math.sqrt(2 ** 8 / 2 ** 2),
    'pow-value-tt5': Math.round(1.2 ** 3 * 10) / 10, 'real-sqrt-tt5': 4 * Math.sqrt(36 + 64), 'real-round-tt5': Math.round(tb), 'iso-angle-tt5': (180 - 2 ** 6) / 2, 'iso-axis-tt5': Math.sqrt(64) / 2 });
  assert.ok(Math.sqrt(7) < 11 / 4); assert.equal(D('r-order-tt5').diem[0].vach / D('r-order-tt5').chia, 11 / 4); say('r-order-tt5', /^Nằm bên trái điểm A$/);
  const g = D('tri-angle-tt5').goc; assert.ok(g[0] < g[1]); say('tri-angle-tt5', /ngắn hơn/); assert.deepEqual([-(3 ** 2), (-2) ** 3, (-2) ** 2], [-9, -8, 4]); say('pow-sign-tt5', /^−3², \(−2\)³, \(−2\)²$/);
  assert.equal(3 / 4 - 1 / 4, 1 / 2); say('real-sets-tt5', /^1\/2$/); const p = D('real-line-tt5'), P = p.tu + p.diem[0].vach / p.chia; assert.equal(P, -2.5); assert.ok(-3 < -Math.sqrt(7) && -Math.sqrt(7) < P); say('real-line-tt5', /^Giữa −3 và điểm P$/);
  near(sum(D('dp-check-tt5').hang.map((r) => { const [a, b] = r[1].split('/'); return a / b; })), 13 / 12, 'câu lạc bộ', 1e-9); say('dp-check-tt5', /13\/12/); assert.equal(q[0] / sum(q.slice(1)), 2 / 3); say('dp-decide-tt5', /^2\/3$/);
});

test('Toán 7: xét lời nói, tìm chỗ sai, bảng chỉ có một dòng đạt', () => {
  mot('tri-ineq-tt6', (r) => tg(r.slice(1).map(can))); mot('pow-value-tt6', (r) => tg(r.slice(1).map(lt)));
  const v = { A: (-1 / 2) ** 3, B: (-1 / 2) ** 2, C: (-3 / 2) ** 3, D: -((3 / 2) ** 2) }; mot('r-order-tt6', (r) => v[r[0]] > -1 && v[r[0]] < 0);
  const w = { A: -Math.sqrt(64), B: -Math.sqrt(60), C: -(2 ** 2), D: (-3) ** 2 }; mot('real-sets-tt6', (r) => Number.isInteger(w[r[0]]) && Math.abs(w[r[0]]) === 2 ** 3);
  mot('iso-angle-tt6', (r) => { const a = ps(r[1]), b = (180 - a) / 2; return a < b && b > 65; });
  D('dp-decide-tt6').phan.forEach((p) => assert.equal(right(byId['dp-decide-tt6']).text.vi.includes(p.nhan.vi), p.so / 100 * 125 >= 30, p.nhan.vi));
  const c = D('tri-angle-tt6').canh; assert.equal(Math.max(...c), c[1]); say('tri-angle-tt6', /^Sai, góc M mới lớn nhất/); assert.equal((9 / 4) ** 2, 81 / 16); say('r-frac-tt6', /^Đúng/); say('tri-perp-tt6', /^Sai, vì AM vuông góc BC/); assert.ok(Math.sqrt(100 - 36) < 10);
  assert.equal(Math.sqrt(3 ** 4), 3 ** 2); say('real-sqrt-tt6', /^Đúng, vì √81 = 9/); assert.ok(5 < Math.sqrt(2 ** 5) && Math.sqrt(2 ** 5) < 6); say('real-line-tt6', /^Sai.*giữa 5 và 6$/); assert.equal((5 / 7).toFixed(2), '0.71'); assert.ok(!tg([7, 7, 14])); say('iso-axis-tt6', /thẳng hàng$/); say('dp-check-tt6', /^Sai.*do làm tròn/);
  say('r-sign-tt6', /^Bước 2$/); say('pow-rules-tt6', /^Bước 1$/); say('real-round-tt6', /^Bước 2$/); assert.equal(Math.abs((-2) ** 3) + (-3) ** 2, 17); say('pow-sign-tt6', /^Không có bước nào sai$/);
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
  assert.deepEqual(dem, { bang: 12, day: 8, tranh: 1, cot: 2, duong: 3, thuoc: 1, 'tam-giac-goc': 3, truc: 2, quat: 2, 'tam-giac': 3 });
});
