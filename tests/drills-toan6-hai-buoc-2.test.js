/* Bộ luyện Toán 6 hai bước, phần 2 (drills/toan6-hai-buoc-2.js): 23 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan6-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan6HaiBuoc2Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 23 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 46); assert.equal(new Set(QS.map((q) => q.id)).size, 46);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 23);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan6-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 6 · /); assert.match(s.title.en, /^Maths 6 · /);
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
  at.forEach((n) => assert.ok(n >= 7 && n <= 16, at.join()));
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
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };
const buoc = (id, i) => say(id, i ? new RegExp('^Sai ở Bước ' + i + '$') : /^Không sai bước nào$/);
/** Phân số hoặc số trong chuỗi đổi ra giá trị. */
const ps = (c) => { const m = String(c.vi || c).replace(/−/g, '-').match(/(-?\d+)\/(\d+)/); return m ? m[1] / m[2] : nums(c)[0]; };
const chonPs = (id, v) => byId[id].options.forEach((o) => assert.equal(Math.abs(ps(o.text) - v) < 1e-9, !!o.correct, id + ' ' + o.text.vi));
/** Đúng một hàng của bảng đạt điều kiện, và đó là đáp án đúng. */
const hang = (id, f) => { const ok = D(id).hang.filter(f); assert.equal(ok.length, 1, id); const ten = String(ok[0][0].vi || ok[0][0]), t = right(byId[id]).text.vi; assert.ok(t.endsWith(ten.split(' ').pop()), id + ' ' + t); };
const diem = (id) => D(id).diem.map((d) => D(id).tu + d.vach / D(id).chia);
const tron = (x, k) => Math.sign(x) * Math.round(Math.abs(x) * 10 ** k + 1e-9) / 10 ** k;

test('phân số và phép tính: tính lại', () => {
  const [p] = diem('m6-fr-cmp-tt3'); kq({ 'm6-fr-cmp-tt3': Math.round(p * 18) });
  hang('m6-fr-cmp-tt4', (r) => ps(r[1]) > -2 / 3 && ps(r[1]) < -1 / 2);
  chonPs('m6-fr-mixed-tt3', 28 / 5 + 2); buoc('m6-fr-mixed-tt4', 2); assert.equal(5 * 3 + 2, 17);
  chonPs('m6-fr-apply-tt3', 18 / (3 / 5) / 60); hang('m6-fr-apply-tt4', (r) => r[1] / r[2] > 1 / 4 && r[1] / r[2] < 1 / 3);
  chonPs('m6-fo-calc-tt3', (-8 / 9) * (-3 / 4)); buoc('m6-fo-calc-tt4', 3); near(-2 / 5 + 3 / 4 * 2 / 3, 1 / 10, 'fo-calc', 1e-9);
  kq({ 'm6-fo-problems-tt3': Math.round(150 / (1 - 1 / 3 - 1 / 4)) });
  hang('m6-fo-problems-tt4', (r) => { const k = r[1] * ps(r[2]); return k > 20 && r[1] - k < 35; });
});

test('số thập phân và phần trăm: tính lại', () => {
  kq({ 'm6-de-calc-tt3': diem('m6-de-calc-tt3')[0] + 1.75 }); near(-3.6 / -0.12, 30, 'chia', 1e-9); buoc('m6-de-calc-tt4', 0);
  const ra = byId['m6-de-round-tt3'].options.map((o) => nums(o.text)[0]).filter((x) => tron(x, 1) === -8.4); assert.equal(Math.max(...ra), nums(right(byId['m6-de-round-tt3']).text)[0]); assert.equal(tron(-8.34, 1), -8.3);
  hang('m6-de-round-tt4', (r) => { const x = nums(r[1])[0]; return tron(x, 1) === 2.5 && tron(x, 0) === 3; });
  const ls = D('m6-pc-def-tt3').phan; assert.equal(sum(ls.map((x) => x.so)), 100); kq({ 'm6-pc-def-tt3': 18 / ls.find((x) => x.nhan.vi === 'Lịch sử').so * 100, 'm6-pc-calc-tt3': 140 / 70 * 100, 'm6-pc-apply-tt3': 360000 / 80 * 100 });
  hang('m6-pc-def-tt4', (r) => r[1] / r[2] >= 0.6 && +r[2] > 15); buoc('m6-pc-calc-tt4', 1); assert.equal(36 * 18 / 100, 6.48); assert.equal(36 / 18 * 100, 200);
  const cap = D('m6-pc-apply-tt4').cot.filter((c) => c.so * 0.75 <= 200 && c.so * 0.25 > 55); assert.deepEqual(cap.map((c) => c.nhan.vi), [right(byId['m6-pc-apply-tt4']).text.vi]);
});

test('hình, góc, đối xứng: tính lại', () => {
  kq({ 'm6-sh-kinds-tt3': 13 - 8, 'm6-sh-measure-tt3': 42 * 2 / 6 - 5 }); say('m6-sh-kinds-tt4', /^Hà đúng, vì hình vuông có bốn góc vuông và bốn cạnh bằng nhau$/);
  hang('m6-sh-measure-tt4', (r) => 2 * (+r[1] + +r[2]) <= 28 && r[1] * r[2] >= 48);
  /* Hình vuông 2×2 tâm 0: đếm trục còn lại khi dán chấm. */
  const truc = [([x, y]) => [-x, y], ([x, y]) => [x, -y], ([x, y]) => [y, x], ([x, y]) => [-y, -x]];
  const dem = (ds) => truc.filter((f) => ds.every((d) => ds.some((e) => String(f(d).map((v) => v + 0)) === String(e)))).length;
  assert.deepEqual([[[1, 1], [-1, -1]], [[1, 1], [1, -1]], [[0, 0], [0, 0]], [[1, 0], [0, 1]]].map(dem), [2, 1, 4, 1]); say('m6-sy-axis-tt3', /hai đỉnh đối diện/);
  say('m6-sy-axis-tt4', /chỉ có 1 trục đối xứng$/); say('m6-sy-center-tt3', /15 cm về phía tây và 8 cm về phía nam$/); say('m6-sy-center-tt4', /^Bảo đúng/);
  assert.deepEqual(nums(right(byId['m6-sy-apply-tt3']).text), [3 * 2, 4 * 2]); hang('m6-sy-apply-tt4', (r) => +r[1] >= 2 && (r[2].vi || r[2]) === 'Có');
  kq({ 'm6-li-objects-tt3': 3 + 2 }); say('m6-li-objects-tt4', /^Tâm đúng/);
  const [a, m] = diem('m6-li-segments-tt3'); kq({ 'm6-li-segments-tt3': 2 * m - a }); hang('m6-li-segments-tt4', (r) => r[1] === r[2] && +r[1] + +r[2] === +r[3] && +r[3] > 14);
  const g = D('m6-an-kinds-tt3').mat[0].gio; let k = 1; while (!((g + k) * 30 > 90 && (g + k) * 30 < 180)) k++; kq({ 'm6-an-kinds-tt3': k });
  say('m6-an-kinds-tt4', /^Đức sai, vì 20° và 30° ghép lại chỉ được 50°$/);
  const h = D('m6-an-measure-tt3'); assert.equal(nums(h.chu['2'])[0], 180 - h.goc); kq({ 'm6-an-measure-tt3': 90 - h.goc }); assert.equal(nums(right(byId['m6-an-measure-tt4']).text)[2], 180 - D('m6-an-measure-tt4').goc);
});

test('dữ liệu và xác suất: thử từng phương án', () => {
  kq({ 'm6-da-collect-tt3': 38 - 2 - sum(col('m6-da-collect-tt3', 1).filter((x) => x > 0)), 'm6-ch-experimental-tt3': Math.round(18 / 0.4) }); say('m6-da-collect-tt4', /đồng hồ nước vào cùng một giờ/);
  const t = D('m6-da-charts-tt3'); assert.equal((81 - sum(t.hang.map((r) => r.soHinh)) * t.moiHinh) / t.moiHinh, 3.5); say('m6-da-charts-tt3', /^3 hình nguyên và nửa hình$/);
  const b = bar('m6-da-charts-tt4'), ok = []; b.forEach((x, i) => b.forEach((y, j) => { if (i < j && x + y >= 90 && Math.abs(x - y) <= 10) ok.push('Tuần ' + (i + 1) + ' và Tuần ' + (j + 1)); })); assert.deepEqual(ok, [right(byId['m6-da-charts-tt4']).text.vi]);
  const boi = (n) => Math.floor(n / 3), du = byId['m6-ch-outcomes-tt3'].options.map((o) => nums(o.text)[0]).filter((n) => boi(n) === 4); assert.equal(Math.min(...du), nums(right(byId['m6-ch-outcomes-tt3']).text)[0]); assert.equal(boi(11), 3); say('m6-ch-outcomes-tt4', /^Nam sai, vì bóng vàng vẫn có trong túi/);
  const q = D('m6-ch-experimental-tt4').cot; assert.equal(sum(q.map((c) => c.so)), 50); const mau = q.filter((c) => c.so / 50 > 0.25 && c.so / 50 < 0.35); assert.equal(mau.length, 1); assert.ok(right(byId['m6-ch-experimental-tt4']).text.vi.endsWith(mau[0].nhan.vi));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length, sum(h.hang.map((r) => Math.floor(r.soHinh))), id);
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'goc-giao') { const c = parts(q, 'data-part="cut"')[0]; near(Math.atan2(c.y1 - c.y2, c.x2 - c.x1) * 180 / Math.PI, h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { truc: 3, bang: 9, day: 4, quat: 1, cot: 3, 'dong-ho': 1, 'goc-giao': 2, tranh: 1 });
});
