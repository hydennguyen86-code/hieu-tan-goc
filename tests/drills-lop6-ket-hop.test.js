/* Bộ luyện Toán 6 phần 2, Hoá học 6 ghép hai bài (drills/toan6-ket-hop-2.js, hoahoc6-ket-hop-1.js): 23 + 16 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan6-ket-hop-2.js', 'drills/hoahoc6-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan6KetHop2Drills, ...KL.hoahoc6KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 7 bộ, 39 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 7); assert.equal(QS.length, 78); assert.equal(new Set(QS.map((q) => q.id)).size, 78);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 39);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan6|hoahoc6)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 6|Hoá học 6) · Ghép hai bài: /); assert.match(s.title.en, /^(Maths 6|Chemistry 6) · Two lessons in one: /);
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
  at.forEach((n) => assert.ok(n >= 17 && n <= 22, at.join()));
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
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(r[0][0]), id + ' ' + r[0][0]); };

const clock = (id) => D(id).mat.map((m) => m.gio * 60 + m.phut);
const allNums = (id) => nums(right(byId[id]).text.vi);

const so = (id) => D(id).diem.map((d) => d.so);
const pic = (id) => D(id).hang.map((h) => h.soHinh * D(id).moiHinh);
const dem1 = (id, dat) => assert.equal(nums(right(byId[id]).text.vi)[0], D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat).length, id);
const buoc = (o) => Object.entries(o).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });

const tb = (a) => sum(a) / a.length;
/** Đổi "2 tấn 3 tạ", "345 yến", "3 250 kg" ra ki-lô-gam. */
const kg = (c) => sum([...String(c.vi || c).matchAll(/(\d+(?: \d{3})*) (tấn|tạ|yến|kg)/g)].map((m) => +m[1].replace(/ /g, '') * { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 }[m[2]]));
const tron = (x, h) => Math.round(x / h) * h;

/** Tính biểu thức số nguyên: luỹ thừa viết số nhỏ, "·", ":", dấu trừ dài. */
const MU = { '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6 };
const tinh = (s) => { const e = String(s.vi || s).replace(/−/g, '-').replace(/(\d+)([²³⁴⁵⁶])/g, (m, a, k) => '(' + a + '**' + MU[k] + ')').replace(/·/g, '*').replace(/:/g, '/'); assert.match(e, /^[\d\s()*/+-]+$/); return Function('return ' + e)(); };
const ucln = (a, b) => (b ? ucln(b, a % b) : a), bcnn = (a, b) => a * b / ucln(a, b), nt = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((k) => n % k);
const den = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const LM = { I: 1, V: 5, X: 10 }, lama = (s) => [...s].reduce((t, c, i, a) => t + (LM[c] < (LM[a[i + 1]] || 0) ? -LM[c] : LM[c]), 0);
/** Tập hợp trong phương án đúng (vi dấu ";", en dấu ",") bằng đúng tập tính lại. */
const tap = (id, a) => { const r = right(byId[id]).text; assert.deepEqual((r.vi.match(/−?\d+/g) || []).map((x) => +x.replace('−', '-')), a, id); assert.deepEqual((r.en.match(/−?\d+/g) || []).map((x) => +x.replace('−', '-')), a, id); };

/** Đọc "3/4", "65%", "0,72", "5/6 km" thành số. */
const ps = (c) => { const v = String(c.vi || c).replace(',', '.'), m = v.match(/^(\d+)\/(\d+)/); return m ? m[1] / m[2] : v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v); };
/** Giá trị của phương án đúng viết dạng phân số tối giản. */
const la = (id, v) => { const m = right(byId[id]).text.vi.match(/^(\d+)\/(\d+)/); assert.ok(m, id); assert.equal(ucln(+m[1], +m[2]), 1, id); near(m[1] / m[2], v, id, 1e-9); };

test('Toán 6: tính lại đáp số', () => {
  const r = D('m6-de-calc-tt5'), v = D('m6-fr-mixed-tt5'), vt = (d, i) => d.tu + d.diem[i].vach / d.chia, s = D('m6-li-segments-tt6'), g = bar('m6-da-charts-tt5');
  const clb = bar('m6-pc-def-tt5'), mau = col('m6-pc-def-tt6', 1), the = col('m6-da-collect-tt5', 1), cay = sum(pic('m6-da-charts-tt6')), tr = sum(pic('m6-fo-problems-tt5')), xoai = D('m6-fo-problems-tt6').phan[0].so;
  kq({ 'm6-sy-axis-tt5': (32 / 4) ** 2 / 2, 'm6-sy-center-tt5': 12.5 * 2, 'm6-sy-apply-tt5': 4 * 4.5 * 6 / 2, 'm6-fr-mixed-tt5': vt(v, 1) - vt(v, 0), 'm6-pc-def-tt5': clb[2] / sum(clb) * 100, 'm6-pc-def-tt6': mau[0] / sum(mau) * 100, 'm6-pc-calc-tt5': tron(345000 * 0.15, 1000), 'm6-pc-apply-tt5': 15 * 6 * 0.6, 'm6-pc-apply-tt6': (40 - 15) / 10, 'm6-sh-measure-tt5': (8.4 + 11.6) * 5.5 / 2, 'm6-fo-problems-tt5': tr * 5 / 8, 'm6-fo-problems-tt6': 42 / 0.6 / xoai * 100, 'm6-de-calc-tt5': (r.den - r.tu) / 2, 'm6-de-round-tt5': tron(7.8 * 4.2, 1), 'm6-li-segments-tt5': 2 * (9.6 + 4.8), 'm6-li-segments-tt6': (vt(s, 0) + vt(s, 1)) / 2, 'm6-an-measure-tt6': (clock('m6-an-measure-tt6')[1] - clock('m6-an-measure-tt6')[0]) * 6, 'm6-da-collect-tt5': (40 - sum(the.filter(Number.isFinite))) / 40 * 100, 'm6-da-charts-tt5': (g[1] + g[2]) / sum(g), 'm6-da-charts-tt6': (cay - 40) / 40 * 100, 'm6-ch-outcomes-tt6': 2, 'm6-ch-experimental-tt5': Math.round(41 / 60 * 100) / 100 });
  la('m6-fr-apply-tt5', D('m6-fr-apply-tt5').mat[0].gio * 30 / 360); la('m6-fr-apply-tt6', D('m6-fr-apply-tt6').phan[1].so / 100 * 120 / 60); la('m6-fo-calc-tt5', sum(D('m6-fo-calc-tt5').duong[0].chang.map(ps)) / 2); la('m6-an-measure-tt5', D('m6-an-measure-tt5').goc / 180);
  assert.ok(180 - 65 > 90); say('m6-li-objects-tt5', /^Góc tù$/); assert.ok(0.4 * 180 < 90); say('m6-an-kinds-tt5', /^Góc nhọn$/);
});

test('Toán 6: bảng có đúng một dòng đạt, bước sai, câu đúng hay sai', () => {
  const HINH = { 'Vuông': [4, 4], 'Thoi': [4, 2], 'Tam đều': [3, 3], 'Lục đều': [6, 6] };
  mot('m6-sy-axis-tt6', (r) => HINH[r[1]][0] * r[2] === 24 && HINH[r[1]][1] > 3);
  const lam = D('m6-fr-cmp-tt5').hang.map((h) => ps(h[1])); mot('m6-fr-cmp-tt5', (r) => ps(r[1]) === Math.max(...lam)); assert.equal(new Set(lam).size, 4);
  mot('m6-sh-kinds-tt5', (r) => r[1] === '4 bằng' && r[2] !== '90°'); dem1('m6-ch-outcomes-tt5', (r) => ps(r[1]) > 1 / 2); dem1('m6-de-round-tt6', (r) => ps(r[1]) < 5 && Math.round(ps(r[1]) * 10) === 46);
  const nem = D('m6-ch-experimental-tt6').cot.filter((c) => c.so / 40 === 0.7); assert.equal(nem.length, 1); say('m6-ch-experimental-tt6', /^Bình$/); assert.equal(nem[0].nhan.vi, 'Bình');
  buoc({ 'm6-fr-mixed-tt6': [1, /2 3\/4=5\/4/], 'm6-pc-calc-tt6': [2, /240 · 1\/3 = 80$/], 'm6-sh-measure-tt6': [3, /180 : 2\/3 = 270/], 'm6-de-calc-tt6': [2, /3 · 0,4 = 12 lít$/] });
  say('m6-fr-cmp-tt6', /^Sai, vì hai số âm/); say('m6-fo-calc-tt6', /^Sai, .*= 0,85$/); near(3 / 5 + 0.25, 0.85, 'fo-calc-tt6', 1e-9); say('m6-sy-apply-tt6', /^Đúng, .*60°/); say('m6-sh-kinds-tt6', /^Đúng/); say('m6-li-objects-tt6', /^Đúng/); say('m6-an-kinds-tt6', /^Đúng, .*hai góc 60°/); say('m6-da-collect-tt6', /^Sai, .*vẫn có trong hộp$/);
});

test('Hoá học 6: tính lại, bảng có đúng một dòng đạt', () => {
  const kk = D('c6-ox-comp-tt5').phan, bui = bar('c6-ox-apply-tt6'), dau = D('c6-mt-raw-tt5').phan, y = so('c6-mx-dissolve-tt5');
  kq({ 'c6-ox-comp-tt5': 105 / kk[1].so * 100, 'c6-ox-apply-tt6': bui[0] + bui[1], 'c6-mt-raw-tt5': 200 * dau[2].so / 100, 'c6-mx-dissolve-tt5': 90 - y[0] }); assert.equal(kk[1].nhan.vi || kk[1].nhan, 'Oxygen'); assert.equal(dau[2].nhan.vi, 'Chế nhựa'); assert.equal(y[3], 90);
  assert.deepEqual([...bui].sort((a, b) => b - a), bui);
  const ca = D('c6-ox-role-tt5').cot.filter((c) => c.so >= 8).map((c) => n0(c.nhan)); kq({ 'c6-ox-role-tt5': Math.max(...ca) });
  const soi = so('c6-st-change-tt5'); assert.deepEqual(soi.slice(-2), [100, 100]); say('c6-st-change-tt5', /^Nước cất$/);
  mot('c6-sb-objects-tt6', (r) => r[1] === 'Nhà máy' && r[2] === 'Kém'); mot('c6-st-apply-tt6', (r) => parseInt(r[1], 10) >= 35 && r[2] === 'Mạnh'); mot('c6-ff-fuels-tt5', (r) => r[1] === 'Nhôm' && r[2] === 'Nhựa'); mot('c6-ff-food-tt5', (r) => r[1] === 'Giọt lỏng' && r[2] === 'Protein'); mot('c6-mx-kinds-tt5', (r) => r[2] === 'Hai lớp'); mot('c6-mx-dissolve-tt6', (r) => r[1] === '65 °C' && r[2] === 'Mịn' && r[3] === 'Có');
  assert.equal(D('c6-mt-raw-tt6').hang.filter((r) => r[1].vi === 'Hút').length, 1); say('c6-mt-raw-tt6', /nam châm/);
  // cặp chất: đúng một phương án có một chất tan, một chất không tan, và không chất nào bị nam châm hút
  const T = Object.fromEntries(D('c6-sp-choose-tt6').hang.map((r) => [r[0].vi.slice(-1), r.map((c) => c.vi || c)]));
  byId['c6-sp-choose-tt6'].options.forEach((o) => { const [a, b] = o.text.vi.match(/[PQRS]/g).map((k) => T[k]); assert.equal(a[1] !== b[1] && a[2] === 'Không' && b[2] === 'Không', !!o.correct, o.text.vi); });
});

test('Hoá học 6: bước sai, câu đúng hay sai, an toàn', () => {
  buoc({ 'c6-st-change-tt6': [3, /Lấy muối trong cốc hứng$/], 'c6-ox-role-tt6': [1, /Dội ngay gáo nước lạnh/], 'c6-ff-food-tt6': [3, /Rang kĩ hạt mốc rồi ăn/], 'c6-sp-methods-tt6': [2, /Khuấy đều cả bình/] });
  assert.match(byId['c6-ox-role-tt6'].explain.vi, /đậy kín vung/); assert.match(byId['c6-ff-food-tt6'].explain.vi, /phải bỏ đi, không ăn/); say('c6-sp-choose-tt5', /dễ cháy$/);
  say('c6-st-props-tt5', /^Xóc hơn, vì nước khó nén$/); say('c6-st-props-tt6', /^Sai, .*lại gần nhau hơn$/); say('c6-mt-materials-tt5', /^Tính chất hoá học/); say('c6-mt-materials-tt6', /^Đúng, .*chỉ đổi thể/); say('c6-ox-comp-tt6', /^Đúng/); say('c6-mx-kinds-tt6', /^Sai/); say('c6-ox-apply-tt5', /^Lọc$/); say('c6-sp-methods-tt5', /^Bay hơi .* ngưng tụ/); say('c6-sb-objects-tt5', /^Cây đậu và ốc sên$/); say('c6-st-apply-tt5', /chậm hơn/);
});

test('gợi ý của câu tìm bước sai không chỉ thẳng ra bước đó', () => {
  QS.filter((q) => q.data && q.data.loai === 'day').forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /bước (đầu|cuối|giữa|mở đầu|\d)|ở giữa|là đúng/i, q.id); assert.doesNotMatch(o.feedback.en, /(first|last|middle|final|opening) step|step \d/i, q.id); }));
});

test('câu đúng hay sai: không để đáp án lúc nào cũng là "Sai"', () => {
  const x = QS.map((q) => right(q).text.vi), d = x.filter((v) => /^Đúng,/.test(v)).length, s = x.filter((v) => /^Sai,/.test(v)).length;
  assert.ok(d >= 6 && Math.abs(d - s) <= 3, d + ' đúng, ' + s + ' sai');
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
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'duong') { const d = parts(q, 'data-part="leg"').map((l) => l.x2 - l.x1), c = h.duong.flatMap((x) => x.chang.map((y) => ps(y))); assert.equal(d.length, c.length, id); d.forEach((x, i) => near(x / d[0], c[i] / c[0], id, 0.02)); }
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'truc') { const k = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(k.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +k[d.vach].x1, id)); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 15, truc: 2, day: 8, 'dong-ho': 2, quat: 4, duong: 1, tranh: 2, thuoc: 1, cot: 5, 'goc-giao': 1, gap: 2 });
});
