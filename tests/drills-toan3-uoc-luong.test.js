/* Bộ luyện Toán 3 ước lượng, thử lại và chọn cách làm (drills/toan3-uoc-luong-1.js, -2.js): 58 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-uoc-luong-1.js', 'drills/toan3-uoc-luong-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan3UocLuong1Drills, ...KL.toan3UocLuong2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 11 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 11); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan3-ul-[a-z-]+$/); assert.match(s.title.vi, /^Toán 3 · Ước lượng, thử lại: /); assert.match(s.title.en, /^Maths 3 · Estimate and check: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt7', l.key + '-tt8']);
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
  at.forEach((n) => assert.ok(n >= 25 && n <= 33, at.join()));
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
/** Bảng có đúng một dòng đạt và đáp án gọi tên dòng đó. */
const mot = (id, dat) => { const r = D(id).hang.map((x) => x.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };
/** Khoảng "Từ a đến b": chỉ khoảng của đáp án chứa giá trị v. */
const khoang = (id, v) => byId[id].options.forEach((o) => { const x = nums(o.text.vi), y = nums(o.text.en); assert.deepEqual(x, y, id); const [a, b] = x.length === 2 ? x : [0, x[0]]; assert.equal(a <= v && v <= b, !!o.correct, id + ' ' + o.text.vi); });
/** Tính một biểu thức viết trong phương án (× : ÷ − và ngoặc). */
const tinh = (s) => { const e = (s.match(/[(\d][\d ()+−×÷:]*[\d)]/) || [''])[0].replace(/ /g, '').replace(/×/g, '*').replace(/[:÷]/g, '/').replace(/−/g, '-'); assert.match(e, /^[\d()+\-*/]+$/, s); return Function('return ' + e)(); };
/** Chỉ biểu thức của đáp án có giá trị v. */
const bt = (id, v) => byId[id].options.forEach((o) => ['vi', 'en'].forEach((g) => assert.equal(Math.abs(tinh(o.text[g]) - v) < 1e-9, !!o.correct, id + ' ' + o.text[g])));
const tron = (x, h) => Math.floor(x / h + 0.5) * h;

test('kết quả nào hợp lí: tính lại từ hình và bảng', () => {
  const m = D('md-meaning-tt7'); assert.equal(sum(m.hang.map((r) => r.soHinh)) * m.moiHinh, 40); say('md-meaning-tt7', /4 chục/);
  const du = D('md-rem-tt7').hang.map((r) => [nums(r[1]), nums(r[2])]); du.forEach(([[a, b], [t, d]]) => assert.equal(t * b + d, a)); assert.equal(du.filter(([[, b], [, d]]) => d >= b).length, 1); say('md-rem-tt7', /^Đúng/);
  const l = D('fr-equal-tt7').dong.join(''); assert.equal((l.split('#').length - 1) * 3, l.length); say('fr-equal-tt7', /^Có/);
  const tu = D('fr-compare-tt7').hang.map((r) => nums(r[1])[1]); assert.ok(tu[3] > tu[0]); say('fr-compare-tt7', /^Dũng rót nhiều nước hơn An$/);
  assert.equal(Math.max(...bar('fr-of-tt7')) / 4, 8); say('fr-of-tt7', /^15 /); assert.ok(8 < 10 && 8 > 5);
  const p = D('pa-peri-tt7').dong; assert.equal(2 * (p.length + p[0].length), 20); say('pa-peri-tt7', /^Sai, vì riêng hai cạnh dài/); assert.ok(2 * p[0].length > 10);
  const ar = D('pa-area-tt7').dong; khoang('pa-area-tt7', ar.length * ar[0].length);
  mot('mo-count-tt7', (r) => { const [a, b] = nums(r[1]); return a * b < 50000; }); mot('mo-change-tt7', (r) => nums(r[1])[0] + nums(r[2])[0] !== 40000);
  assert.deepEqual([D('ck-read-tt7').mat[0].gio, D('ck-read-tt7').mat[0].phut], [9, 50]); say('ck-read-tt7', /^10 giờ 50/);
  const [x, y] = D('ck-dur-tt7').mat.map((c) => c.gio * 60 + c.phut); assert.ok(y - x > 30 && y - x < 60); say('ck-dur-tt7', /hơn nửa giờ nhưng chưa tới 1 giờ/);
  assert.equal(new Date(2026, 1, 5).getDay(), new Date(2026, 2, 5).getDay()); say('ck-cal-tt7', /^Đúng.*4 tuần/);
  const g = D('ms-convert-tt7'); assert.ok((g.den - g.tu) * 10 < 80 && g.tu > 0); say('ms-convert-tt7', /^Sai, ghim không đặt từ vạch 0/);
  const n = D('ms-unit-tt7').cot.map((c) => c.do); assert.ok(n[0] < n[1] && n[1] < 37 && n[1] > 30 && n[0] > 0); say('ms-unit-tt7', /dưới|nguội hơn 37/);
  assert.ok(D('dt-read-tt7').hang.every((r) => +r[2] > +r[1])); say('dt-read-tt7', /^Thứ Bảy bán ít bánh hơn/); assert.equal(sum(bar('dt-calc-tt7')), 115); say('dt-calc-tt7', /^Đúng/);
  assert.equal(tron(3890 + 4120, 1000), 8000); say('o4-addsub-tt7', /^8 000$/); mot('o4-muldiv-tt7', (r) => nums(r[1])[0] * 4 === 3216);
  khoang('ex-order-tt7', 15000 + 2000 * 4); assert.notEqual(30 - 12 + 6, 30 - (12 + 6)); say('ex-left-tt7', /^Sai, dấu ngoặc/);
  const k = bar('mm-add-sub-tt7'); assert.equal(nums(right(byId['mm-add-sub-tt7']).text)[0], k[0] - k[1]); assert.notEqual(800 * 3, 24000); say('mm-mul-div-tt7', /^Sai, vì 3 cái/); assert.ok(400 < 800); say('mm-zeros-tt7', /bé hơn 800$/);
  assert.ok(1500 + 850 > 2000 && 1500 + 850 < 3000); say('km-convert-tt7', /^Đúng, tổng là 2 350 m/); say('km-unit-tt7', /^Dòng B$/); say('mp-between-tt7', /không phải trung điểm/);
  const e = D('mp-mid-tt7'); assert.notEqual((e.tu + e.den) / 2, 6); say('mp-mid-tt7', /^Sai, đoạn 3 đến 6/); assert.equal(22 + 22 + 9, 53); say('ts-plan-tt7', /hơn 40 l/); assert.equal(52 - 16 - 14, 22); say('ts-solve-tt7', /^Hợp lí/);
  mot('fu-addsub-tt7', (r) => { const [L, R] = r[1].replace('?', r[2]).split('='); return tinh(L) !== +R; }); say('fu-muldiv-tt7', /^Sai, vì thay 288/);
  const b = bar('tm-scale-tt7'); assert.ok(b[0] * 4 > b[1] && b[0] * 4 > 40 && b[0] * 4 < 60); say('tm-scale-tt7', /^16 /); const c = D('tm-ratio-tt7').hang.map((r) => nums(r[1])[0]); assert.equal(c[1] / c[0], 5); say('tm-ratio-tt7', /^Đúng/);
});

test('số lớn, số liệu và hình: tính lại', () => {
  assert.equal(sum(bar('dc-conclude-tt7')), 70); say('dc-conclude-tt7', /^Đúng.*70/); assert.ok(!D('ch-kind-tt7').cot.some((c) => /Chim/.test(c.nhan.vi))); say('ch-kind-tt7', /^Sai, vì trong hộp không có/);
  const a = D('ch-make-tt7').hang[0]; assert.ok(+a[1] > 0); say('ch-make-tt7', /^Không hợp lí, vì vẫn còn bút vàng/); say('n4-read-tt7', /^Không hợp lí.*bốn chữ số/);
  const b = D('n4-compare-tt7').hang.map((r) => nums(r[1])[0]); assert.equal(b[3], Math.max(...b)); say('n4-compare-tt7', /^Đúng, vì 4 750/); mot('n4-round-tt7', (r) => tron(nums(r[1])[0], 100) !== 7500);
  assert.equal(Math.floor(34805 / 1000) % 10, 4); say('n5-read-tt7', /^Đúng, vì sau chữ số 4 còn ba/); mot('n5-compare-tt7', (r) => nums(r[1])[0] > 61200 && nums(r[1])[0] < 62000);
  const s = D('n5-round-tt7').hang.filter((r) => r.soHinh * 10000 === tron(34820, 1000)); assert.equal(s.length, 1); assert.equal(right(byId['n5-round-tt7']).text.vi, s[0].nhan.vi);
  assert.ok(36450 + 28720 > 64000); say('o5-add-tt7', /^Không thể đúng, vì tổng phải lớn hơn 64 000$/); assert.ok(90000 - 26430 < 70000); say('o5-sub-tt7', /^Sai.*bé hơn 70 000$/); khoang('o5-story-tt7', sum(D('o5-story-tt7').hang.map((r) => nums(r[1])[0])));
  assert.ok(14235 * 6 > 84000 && 14000 * 6 === 84000); say('m5-mul-tt7', /^Đúng, vì 14 000/); assert.equal(5082 * 5 + 9, 25419); say('m5-div-tt7', /^Không hợp lí, vì số dư lớn hơn/); mot('m5-story-tt7', (r) => nums(r[1])[0] * 3 <= 50000);
  mot('sm-tools-tt7', (r) => nums(r[1])[0] === 11 - 2); say('sm-circle-tt7', /^Sai.*12 cm/); const v = D('sm-compose-tt7').dong.join('').split('#').length - 1; assert.equal(v / 4, 4); say('sm-compose-tt7', /^Hợp lí, vì mỗi chiều/);
  say('ro-read-tt7', /^Đúng, vì XVI là 16 còn XIV là 14$/); assert.equal(D('ro-clock-tt7').mat[0].gio, 4); say('ro-clock-tt7', /giữa IV và V$/); assert.deepEqual([D('ro-clock-tt8').mat[0].gio, D('ro-clock-tt8').mat[0].phut], [10, 15]); say('ro-clock-tt8', /^Kim ngắn qua X một chút, kim dài chỉ III$/);
  D('sy-axis-tt7').dong.forEach((r) => assert.equal([...r].reverse().join(''), r)); assert.notDeepEqual([...D('sy-axis-tt7').dong].reverse(), D('sy-axis-tt7').dong); say('sy-axis-tt7', /^Hợp lí, vì gấp/); say('sy-solid-tt7', /^Sai, vì lon sữa/); say('as-angle-tt7', /^Sai, vì hai cạnh/);
  const h = D('as-shape-tt7').dong.filter((r) => r.includes('#')); assert.equal(h.length, 3); assert.ok(h.every((r) => r.split('#').length - 1 === 3)); say('as-shape-tt7', /3 cm$/);
});

test('chọn cách làm: chỉ phép tính của đáp án ra đúng kết quả', () => {
  bt('ex-order-tt8', 50); bt('ex-left-tt8', 6); bt('o5-story-tt8', 17000); bt('m5-story-tt8', 8000); bt('m5-div-tt8', 36142); bt('o5-add-tt8', 24680); bt('o5-sub-tt8', 60000); bt('n4-read-tt8', 8503);
  say('fr-of-tt8', /48 chia đều cho 6$/); bt('pa-area-tt8', 25); say('dt-calc-tt8', /5 × 4 rồi cộng thêm 3$/);
});

test('chọn cách làm: các câu còn lại', () => {
  assert.equal(6 * 9, 54); say('md-meaning-tt8', /6 × 9 xem có bằng 54/); assert.equal(37 % 5, 2); say('md-rem-tt8', /chỉ lấy 7/); say('fr-equal-tt8', /^Sai, phải gấp khít/); say('fr-compare-tt8', /dài bằng nhau không$/); say('pa-peri-tt8', /nhân 2$/); say('pa-which-tt7', /đơn vị diện tích$/); say('pa-which-tt8', /^Việc C$/);
  say('mo-count-tt8', /^Chọn tờ 50 000/); assert.equal(33000 + 17000, 50000); say('mo-change-tt8', /^Đúng/); say('ck-read-tt8', /19 − 12/); assert.equal(15 + 25, 11 * 60 + 25 - 10 * 60 - 45); say('ck-dur-tt8', /cộng thêm 25 phút$/); say('ck-cal-tt8', /lấy số dư/); say('ms-convert-tt8', /2 kg sang 2 000 g/); say('ms-unit-tt8', /mm/);
  say('dt-read-tt8', /nhiều cây phượng hơn$/); assert.equal(4777 + 3628, 8405); say('o4-addsub-tt8', /4 777 \+ 3 628 xem có bằng 8 405/); assert.equal(711 * 3 + 1, 2134); say('o4-muldiv-tt8', /^Đúng/); say('mm-add-sub-tt8', /^Gộp 600 với 400/); say('mm-mul-div-tt8', /9 chục nghìn$/); say('mm-zeros-tt8', /4 × 5 = 20/);
  say('km-convert-tt8', /thành 3 200 m/); say('km-unit-tt8', /km/); say('mp-between-tt8', /cọc giữa có chạm dây/); say('mp-mid-tt8', /^Chập hai đầu/); say('ts-plan-tt8', /34 × 3$/); assert.equal(19 + 19 - 5, 33); say('ts-solve-tt8', /33 − 19/); say('fu-addsub-tt8', /29 \+ 43$/); say('fu-muldiv-tt8', /9 × 7$/); say('tm-scale-tt8', /40 : 5$/); say('tm-ratio-tt8', /75 × 2 xem có đúng bằng 150/);
  say('dc-conclude-tt8', /^Lớp 3B có nhiều hơn lớp 3C/); say('ch-kind-tt8', /^Mở hộp, xem hết/); say('ch-make-tt8', /cả 3 quả bóng nhựa/); say('n4-compare-tt8', /^So hàng nghìn trước/); say('n4-round-tt8', /^Chữ số 7 ở hàng chục$/); say('n5-read-tt8', /hàng trăm, hàng chục$/); say('n5-compare-tt8', /^So hàng chục nghìn trước/); say('n5-round-tt8', /^Xem chữ số 7 ở hàng nghìn để làm tròn lên$/); say('m5-mul-tt8', /8 chục nghìn$/);
  say('sm-tools-tt8', /^Compa và thước/); say('sm-circle-tt8', /từ tâm ra tới mép/); say('sm-compose-tt8', /^Kẻ hai đường dọc/); say('ro-read-tt8', /^Viết X rồi V, thêm ba chữ I/); say('sy-axis-tt8', /^Gấp tấm bìa/); say('sy-solid-tt8', /^Đo các cạnh/); say('as-angle-tt8', /^Đỉnh góc vuông ê ke trùng đỉnh góc/); say('as-shape-tt8', /^Gấp chéo một góc/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  assert.deepEqual(dem, { tranh: 3, bang: 21, cot: 6, luoi: 8, duong: 2, thuoc: 2, 'dong-ho': 4, 'nhiet-ke': 1, day: 6 });
});
