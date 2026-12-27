/* Bộ luyện Sinh học 7 hai bước, phần 2 (drills/sinhhoc7-hai-buoc-2.js): 21 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc sửa ô sai.
 * Kiểm khung, cân bằng đáp án; tính lại mọi số đo; mỗi bảng chỉ một dòng đạt; mỗi sơ đồ chỉ một ô sai; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc7-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinhhoc7HaiBuoc2Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 3 bộ, 21 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 3); assert.equal(QS.length, 42); assert.equal(new Set(QS.map((q) => q.id)).size, 42);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 21);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinhhoc7-hb-[a-z-]+$/); assert.match(s.title.vi, /^Sinh học 7 · /); assert.match(s.title.en, /^Biology 7 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']);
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
  at.forEach((n) => assert.ok(n >= 6 && n <= 15, at.join()));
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
const diem = (id) => D(id).diem.map((d) => d.so);
const n0 = (c) => nums(c)[0];
/** Bảng có đúng một dòng đạt; tên dòng đó mở đầu đáp án đúng. */
const mot = (id, dat) => { const r = D('b7-' + id).hang.filter((h) => dat(h.map((c) => c.vi || c))); assert.equal(r.length, 1, id); assert.ok(right(byId['b7-' + id]).text.vi.startsWith(r[0][0].vi), id); };

test('tính lại từng số', () => {
  const sr = col('b7-sr-calc-tt3', 1), m = diem('b7-sr-calc-tt4'), them = m.slice(1).map((v, i) => v - m[i]);
  const quat = (id) => D(id).phan[0].so, khay = bar('b7-cr-percent-tt3'), kien = bar('b7-si-beetle-tt3'), am = diem('b7-ei-conditions-tt4');
  kq({ 'b7-sr-calc-tt3': sr[2] - (sr[0] - sr[1]), 'b7-sr-refill-tt3': Math.round((64 - 62.6) * 1.5 * 1000) - 1200, 'b7-rp-flower-tt3': 18 / quat('b7-rp-flower-tt3') * 100, 'b7-cr-percent-tt3': 18 / khay[1] * 100, 'b7-si-beetle-tt3': kien[1] - kien[2], 'b7-ei-conditions-tt4': am[3] - am[2], 'b7-dl-schedule-tt3': 22 - (14 - 1), 'b7-rp-asexual-tt3': 24 / 2 / 2 });
  assert.deepEqual(them, [400, 500, 600]); say('b7-sr-calc-tt4', /600 mL, nhiều nhất/);
  const gieo = 12 / ((100 - quat('b7-sg-chance-tt3')) / 100); assert.deepEqual(nums(right(byId['b7-sg-chance-tt3']).text), [gieo, gieo - 12]);
  const lo = D('b7-sg-chance-tt4').cot.map((c) => c.so / n0(c.nhan.vi.match(/\((\d+)\)/)[1])); assert.deepEqual(lo, [0.8, 0.75, 0.7]); say('b7-sg-chance-tt4', /Lô X cao nhất đạt 80%, còn Lô Z chỉ đạt 70%/);
  const h = D('b7-ft-volume-tt3'), sau = 90 / (h.dai * h.rong) * 10; assert.deepEqual(nums(right(byId['b7-ft-volume-tt3']).text), [sau, h.cao * 10 - sau]);
  assert.deepEqual([26 - 21, 26 - 21 + 7], [5, 12]); say('b7-ei-stages-tt3', /ngày 5 tháng 6 .* ngày 12 tháng 6$/);
  const nong = D('b7-ft-gas-tt3').diem.reduce((a, b) => (b.so > a.so ? b : a)); assert.equal(n0(nong.nhan), 15); say('b7-ft-gas-tt3', /^Lúc 15 giờ vì nước ấm nhất \(35 °C\)/);
  const rua = D('b7-db-rabies-tt3').mat[0]; assert.equal(rua.gio * 60 + rua.phut - 15, 15 * 60 + 10); say('b7-db-rabies-tt3', /^15 giờ 10 phút$/); assert.ok((2026 - 2025) * 12 + 9 - 4 > 12);
});

test('đêm chong đèn: tính lại các đoạn tối', () => {
  const toi = (bat) => { const a = []; let t = 18; bat.forEach(([x, y]) => { a.push(x - t); t = y; }); a.push(30 - t); return Math.max(...a); };
  const [b, t] = D('b7-dl-photoperiod-tt3').mat.map((m) => m.gio + m.phut / 60); assert.equal(t + 24 - b, 6); assert.equal(toi([[b, t + 24]]), 3.5); say('b7-dl-photoperiod-tt3', /sáng 6 giờ .* 3,5 giờ$/);
  assert.equal(toi([[18, 24]]), 6); assert.equal(toi([[20, 23], [25, 28]]), 2); say('b7-dl-photoperiod-tt4', /Vườn M là 6 giờ, Vườn N 2 giờ$/);
  const C = D('b7-dl-schedule-tt4').hang.map((r) => ({ t: r[0].vi, d: n0(r[1]) * n0(r[2]), nu: n0(r[3]) })), nhieu = Math.max(...C.map((c) => c.nu)), chon = C.filter((c) => c.nu === nhieu).sort((x, y) => x.d - y.d)[0];
  assert.equal(chon.t, 'Cách 2'); assert.ok(Math.abs(1 - chon.d / C[0].d - 2 / 3) < 1e-9); say('b7-dl-schedule-tt4', /^Cách 2, tiết kiệm 2\/3/);
});

test('mỗi bảng chỉ một dòng đạt; so thí nghiệm công bằng', () => {
  mot('ei-stages-tt4', (r) => n0(r[1]) % 2 === 1 && n0(r[2]) === 18); mot('cr-percent-tt4', (r) => n0(r[1]) >= 20 && r[2] === 'Có'); mot('db-read-tt3', (r) => r[1] === 'Gồng cứng' && r[2] === 'Sát cổng');
  const be = D('b7-ft-volume-tt4').hang.map((r) => ({ t: r[0].vi, s: n0(r[1]) * n0(r[2]), v: n0(r[1]) * n0(r[2]) * n0(r[3]) })).filter((b) => b.v >= 60).sort((a, b) => b.s - a.s); assert.ok(be[0].s > be[1].s); assert.equal(be[0].t, 'Bể 2'); say('b7-ft-volume-tt4', /^Bể 2 vì chứa đúng 60 lít và mặt thoáng rộng 24 dm²$/);
  const K = D('b7-sg-conditions-tt3').hang.map((r) => r.map((c) => c.vi || c)), khac = (a, b) => [1, 2].filter((c) => K[a][c] !== K[b][c]); assert.deepEqual(khac(0, 1), [1, 2]); assert.deepEqual(khac(0, 2), [2]); say('b7-sg-conditions-tt3', /phải so Khay 1 với 3$/);
  assert.deepEqual(D('b7-si-bee-tt3').hang.filter((r) => n0(r[1]) > 1 || /Sưng môi/.test(r[2].vi)).map((r) => r[0].vi), ['Ca 2', 'Ca 3']); say('b7-si-bee-tt3', /^Cả Ca 2 và Ca 3/);
  const F = D('b7-rp-asexual-tt4').hang; assert.equal(F.find((r) => r[0].vi === 'Ong đực')[2].vi, 'Không'); say('b7-rp-asexual-tt4', /^Minh sai .* vô tính$/);
  assert.deepEqual(col('b7-wb-whole-tt3', 2), [12, 1]); say('b7-wb-whole-tt3', /chất hữu cơ do lá tạo ra/);
});

test('sửa ô sai và việc an toàn', () => {
  Object.entries({ 'b7-rp-flower-tt4': [/vào cánh$/, /đầu nhuỵ hoa cái/], 'b7-db-read-tt4': [/^Nhìn thẳng mắt/, /^Tránh nhìn thẳng/] }).forEach(([id, [sai, dung]]) => { assert.equal(D(id).o.filter((x) => sai.test(x.vi)).length, 1, id); say(id, dung); });
  assert.deepEqual(D('b7-wb-organs-tt4').o.map((o) => o.vi.split(' ')[0]), ['Tế', 'Cơ', 'Mô', 'Hệ']); say('b7-wb-organs-tt4', /^Đổi Cơ quan tim và Mô cơ tim/);
  say('b7-si-bee-tt4', /báo người lớn$/); say('b7-sr-refill-tt4', /^Nghỉ nơi râm mát, uống dần từng ngụm/); say('b7-ei-conditions-tt3', /làm hỏng phôi/); say('b7-cr-cutting-tt3', /^Đất quá ướt nên thiếu không khí/); say('b7-db-rabies-tt4', /tiêm hằng năm$/);
  QS.forEach((q) => assert.doesNotMatch(q.prompt.en + q.explain.en, /assumed/, q.id));
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, {'bang': 11, 'quat': 2, 'cot': 3, 'day': 3, 'gap': 3, 'hop': 1, 'dong-ho': 2});
});
