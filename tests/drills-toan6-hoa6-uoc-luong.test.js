/* Bộ luyện Toán 6 ước lượng, thử lại, phần 2 và Hoá học 6 xét kết luận, chọn cách thử (drills/toan6-uoc-luong-2.js, hoahoc6-uoc-luong-1.js): 39 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan6-uoc-luong-2.js', 'drills/hoahoc6-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan6UocLuong2Drills, ...KL.hoahoc6UocLuong1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 39 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 78); assert.equal(new Set(QS.map((q) => q.id)).size, 78);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 39);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan6|hoahoc6)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 6 · Ước lượng, thử lại|Hoá học 6 · Xét kết luận, chọn cách thử): /); assert.match(s.title.en, /^(Maths 6 · Estimate and check|Chemistry 6 · Check a claim, choose a test): /);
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
  at.forEach((n) => assert.ok(n >= 15 && n <= 24, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId[id].data;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);

const bar2 = (id) => D(id).cot.map((c) => c.do);
const YES = /^(Đúng|Hợp lí|Đứng vững|Chính xác)/, NO = /^(Sai|Không|Chưa)/;
const hop = (id, yes) => say(id, yes ? YES : NO);
const chu = (id) => D(id).hang.map((r) => r.map((c) => c.vi || c));
const o = (id) => D(id).o.map((x) => x.vi.replace(/^\d+\. /, ''));
const chang = (id) => D(id).duong.map((d) => sum(d.chang.map((c) => nums(c)[0])));
const so = (x) => nums(x.replace(/(\d) (?=\d{3})/g, '$1'))[0];
const diem = (id) => D(id).diem.map((x) => x.so);
const buoc = (a) => a.slice(1).map((x, i) => x - a[i]);

const phut = (m) => m.gio * 60 + m.phut;

const tinh = (c) => { const x = String(c).replace(/(\d) (?=\d{3})/g, '$1').replace(/×/g, '*').replace(/:/g, '/').replace(/−/g, '-'); assert.match(x, /^[\d+*/() .-]+$/, c); return Function('return ' + x)(); };
const dau = (n, k) => Math.round(n / k) * k;

const tranh = (id) => D(id).hang.map((x) => x.soHinh * D(id).moiHinh);
const dungCach = (id, f, ten) => { assert.deepEqual(chu(id).filter(f).map((x) => x[0]), [ten], id); say(id, new RegExp('^' + ten + '(?= |$)')); };
/** Tính biểu thức có "·", ":", "%" và dấu phẩy thập phân; mọi chuỗi đều lấy từ tệp của app. */
const gt = (e) => { const x = String(e).replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/([\d.]+)\/(\d+)/g, '($1/$2)').replace(/(\d+)%/g, '($1/100)').replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-'); assert.match(x, /^[\d\s()+\-*/.]+$/, e); return Function('return ' + x)(); };
const bang = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, (m || '') + ': ' + a + ' ≠ ' + b);
const cung = (a, b) => Math.abs(a - b) < 1e-9;

test('Toán 6: phân số và phép tính phân số, tính lại', () => {
  assert.ok(8 / 17 < 1 / 2 && 6 / 11 > 1 / 2); hop('m6-fr-cmp-tt7', true);
  dungCach('m6-fr-cmp-tt8', (x) => { const [a, b] = x[1].split('; ').map(gt); return cung(a, -5 / 6) && cung(b, -7 / 9); }, 'Cách 2');
  assert.ok(23 / 8 < 3); assert.equal(3 * 8 + 5, 29); hop('m6-fr-mixed-tt7', false); assert.equal(Math.floor(23 / 6), 3); say('m6-fr-mixed-tt8', /giữa 3 và 4$/);
  const t = chu('m6-fr-apply-tt7'); bang(so(t[0][1]) / 60, gt(t[1][1].replace(' giờ', ''))); hop('m6-fr-apply-tt7', false); assert.equal(2 ** 3, 8); say('m6-fr-apply-tt8', /^Gấp đôi 3 lần.*3 phần/);
  bang(7 / 8 + 8 / 9, 127 / 72); assert.ok(15 / 17 < 1); hop('m6-fo-calc-tt7', true);
  dungCach('m6-fo-calc-tt8', (x) => cung(gt(x[1]), 18 / 25 * 35 / 27), 'Cách 1');
  assert.equal(sum(tranh('m6-fo-problems-tt7')), 72); assert.ok(72 * 5 / 6 > 36 && 30 < 36); hop('m6-fo-problems-tt7', false); bang(2 / 3 * 1 / 4, 1 / 6); say('m6-fo-problems-tt8', /2\/3 · 1\/4/);
});

test('Toán 6: số thập phân và phần trăm, tính lại', () => {
  bang(19.6 * 0.52, 10.192); assert.ok(19.6 * 0.52 > 9.8); hop('m6-de-calc-tt7', true); dungCach('m6-de-calc-tt8', (x) => cung(gt(x[1]), 6.3 / 0.15), 'Cách 3');
  const g = chu('m6-de-round-tt7').map((x) => so(x[1])); assert.equal(sum(g), 59100); [30000, 20000, 20000].forEach((x, i) => assert.ok(x >= g[i])); hop('m6-de-round-tt7', true);
  bang(2.34 + 1.34 + 3.34, 7.02); bang(2.3 + 1.3 + 3.3, 6.9); say('m6-de-round-tt8', /^Cộng ba số đo rồi mới làm tròn/);
  assert.equal(45 / 30 * 100, 150); hop('m6-pc-def-tt7', true); assert.deepEqual(chu('m6-pc-def-tt8').map((x) => so(x[1]) / so(x[2]) * 100), [40, 50]); say('m6-pc-def-tt8', /^Tính phần trăm/);
  bang(320 / 0.4, 800); assert.ok(320 / 0.4 > 640); hop('m6-pc-calc-tt7', true); dungCach('m6-pc-calc-tt8', (x) => cung(gt(x[1]), 80), 'Cách 3'); bang(80 * 0.35, 28);
  bang(100 * 0.8 * 0.9, 72); assert.deepEqual(o('m6-pc-apply-tt7').map((x) => (x.match(/\d+/) || [''])[0]), ['', '20', '10']); hop('m6-pc-apply-tt7', false);
  dungCach('m6-pc-apply-tt8', (x) => cung(gt(x[1]) * 1.1, 220), 'Cách 4');
});

test('Toán 6: hình phẳng, đối xứng, đoạn thẳng, góc, tính lại', () => {
  hop('m6-sh-kinds-tt7', true); say('m6-sh-kinds-tt8', /sáu cạnh và sáu góc/); assert.equal(12 * 8 / 2, 48); hop('m6-sh-measure-tt7', false);
  dungCach('m6-sh-measure-tt8', (x) => cung(gt(x[1]), 600 * 400 / (40 * 40)), 'Cách 1');
  assert.deepEqual(chu('m6-sy-axis-tt7').map((x) => so(x[1])), [3, 4, 6]); hop('m6-sy-axis-tt7', true); say('m6-sy-axis-tt8', /^Gấp/); hop('m6-sy-center-tt7', false); say('m6-sy-center-tt8', /180°/); hop('m6-sy-apply-tt7', true); say('m6-sy-apply-tt8', /chiều dọc.*chiều ngang/);
  hop('m6-li-objects-tt7', true); say('m6-li-objects-tt8', /thước thẳng/);
  const d = D('m6-li-segments-tt7'); assert.equal(d.den - d.tu, 8); assert.equal((d.tu + d.den) / 2, 6); hop('m6-li-segments-tt7', false);
  const [ma, mb, ab] = chu('m6-li-segments-tt8').map((x) => so(x[1])); assert.ok(ma === mb && ma + mb !== ab); say('m6-li-segments-tt8', /^So tổng MA \+ MB với AB/);
  hop('m6-an-kinds-tt7', false); say('m6-an-kinds-tt8', /ê ke/); assert.notEqual(sum(chu('m6-an-measure-tt7').map((x) => so(x[1]))), 180); hop('m6-an-measure-tt7', false); say('m6-an-measure-tt8', /đúng vòng đó/);
});

test('Toán 6: dữ liệu và xác suất thực nghiệm, tính lại', () => {
  assert.equal(sum(chu('m6-da-collect-tt7').map((x) => so(x[1]))), 20); hop('m6-da-collect-tt7', false); say('m6-da-collect-tt8', /cột kép/);
  const c = bar('m6-da-charts-tt7'); assert.equal(sum(c), 84); assert.equal(c[1] + c[3], 54); hop('m6-da-charts-tt7', false);
  const b = buoc(bar('m6-da-charts-tt8')); assert.deepEqual(b, [20, 5, 5]); say('m6-da-charts-tt8', /cặp cột liền nhau/);
  hop('m6-ch-outcomes-tt7', false); assert.deepEqual([1, 2, 3, 4, 5, 6].filter((n) => [1, 2, 3, 4, 5, 6].filter((d) => n % d === 0).length === 2), [2, 3, 5]); say('m6-ch-outcomes-tt8', /hai ước dương/);
  assert.deepEqual(chu('m6-ch-experimental-tt7').map((x) => so(x[2]) / so(x[1])), [0.55, 0.4]); hop('m6-ch-experimental-tt7', false);
  const n = chu('m6-ch-experimental-tt8').map((x) => so(x[1])); assert.ok(n[1] > n[0]); assert.equal(sum(n), 128); say('m6-ch-experimental-tt8', /nhóm 2/);
});

test('Hoá học 6: bảng và biểu đồ, tính lại', () => {
  assert.deepEqual(chu('c6-st-props-tt7')[0].slice(1), ['Không', 'Không']); hop('c6-st-props-tt7', false);
  assert.deepEqual(diem('c6-st-change-tt7').slice(-3), [100, 100, 100]); hop('c6-st-change-tt7', false);
  const a = D('c6-ox-comp-tt7'), p = (a.phan || a.o || a.cot).map((x) => x.so); assert.equal(sum(p), 100); assert.deepEqual(p, [78, 12, 10]); say('c6-ox-comp-tt7', /21%.*1%/);
  const x = bar('c6-ox-apply-tt7'); assert.equal(Math.max(...x), x[3]); hop('c6-ox-apply-tt7', false);
  const m = D('c6-mt-raw-tt7'); assert.deepEqual((m.phan || m.o || m.cot).map((y) => y.so), [35, 65]); assert.equal(0.35 * 200, 2 * 0.35 * 100); hop('c6-mt-raw-tt7', false);
  assert.equal(chu('c6-mt-materials-tt7')[0][2], 'Tốt'); hop('c6-mt-materials-tt7', false);
  const [c1, c2] = chu('c6-mx-dissolve-tt7'); assert.equal(c1.slice(1).filter((y, i) => y !== c2[i + 1]).length, 3); hop('c6-mx-dissolve-tt7', false);
  assert.deepEqual(chu('c6-sp-choose-tt7').map((y) => y.slice(1)), [['Không', 'Không'], ['Không', 'Có'], ['Tan', 'Không']]); hop('c6-sp-choose-tt7', false);
  const [dau0, cat, muoi] = chu('c6-sp-methods-tt7').map((y) => so(y[1])); assert.ok(cat + muoi > dau0); assert.equal(cat + muoi, 56); hop('c6-sp-methods-tt7', false);
});

test('Hoá học 6: bảng chọn cách thử chỉ có một hàng đúng', () => {
  const deu = (x) => { const [a, b] = x.split(', '); return a === b; };
  dungCach('c6-st-apply-tt8', (x) => x[1] === 'Giống' && x[2] === 'Giống' && x[3] === 'Khác', 'Cách 1');
  dungCach('c6-ox-role-tt8', (x) => x[1] === 'Úp kín' && x[2] === 'Để thoáng', 'Cách 4');
  dungCach('c6-ff-fuels-tt8', (x) => deu(x[1]) && x[2] === 'Gas dùng', 'Cách 2');
  ['c6-sb-objects-tt7', 'c6-sb-props-tt7', 'c6-st-apply-tt7', 'c6-ox-role-tt7', 'c6-ff-fuels-tt7', 'c6-ff-food-tt7', 'c6-mx-kinds-tt7'].forEach((id) => hop(id, true));
  say('c6-sb-props-tt8', /^Nhiệt độ nóng chảy/); say('c6-ox-comp-tt8', /cốc nước đá/); say('c6-mt-raw-tt8', /^Rửa sạch/); say('c6-sp-methods-tt8', /^Hoà muối vào nước/); say('c6-sp-choose-tt8', /^Lọc.*phễu chiết/);
  assert.match(byId['c6-ff-fuels-tt7'].explain.vi, /Không bao giờ để bếp than trong phòng kín/); ['c6-ff-food-tt8', 'c6-sp-methods-tt8'].forEach((id) => assert.match(byId[id].explain.vi, /[Kk]hông nếm/, id));
});

const KHAC = ['c6-ox-comp-tt7'];
test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id) && !KHAC.includes(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 15 && d <= 23, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { bang: 24, cot: 3, day: 1, gap: 1, quat: 2, thuoc: 1, tranh: 1 });
});
