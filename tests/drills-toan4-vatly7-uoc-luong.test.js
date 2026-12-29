/* Bộ luyện Toán 4 ước lượng, thử lại và Vật lý 7 xét kết luận, chọn cách thử (drills/toan4-uoc-luong-1.js, vatly7-uoc-luong-3.js): 35 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan4-uoc-luong-1.js', 'drills/vatly7-uoc-luong-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan4UocLuong1Drills, ...KL.vatly7UocLuong3Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 7 bộ, 35 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 7); assert.equal(QS.length, 70); assert.equal(new Set(QS.map((q) => q.id)).size, 70);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 35);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan4|vatly7)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 4 · Ước lượng, thử lại|Vật lý 7 · Xét kết luận, chọn cách thử): /); assert.match(s.title.en, /^(Maths 4 · Estimate and check|Physics 7 · Check a claim, choose a test): /);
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
  at.forEach((n) => assert.ok(n >= 14 && n <= 21, at.join()));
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

test('Toán 4: phân số, trung bình và số lớn, tính lại', () => {
  const l = D('m4-fr-def-tt7').dong.join(''); assert.deepEqual([(l.match(/#/g) || []).length, l.length], [5, 12]); hop('m4-fr-def-tt7', false); say('m4-fr-def-tt7', /12 ô/);
  assert.doesNotMatch(D('m4-fr-apply-tt7').dong.join(''), /\./); assert.equal(D('m4-fr-apply-tt7').dong.join('').length, 10); hop('m4-fr-apply-tt7', true); hop('m4-fr-rel-tt7', true);
  assert.deepEqual(chu('m4-fr-rel-tt8').filter((x) => x[1] === '7' && x[2] === '9').map((x) => x[0]), ['Cách 2']); say('m4-fr-rel-tt8', /^Cách 2/); assert.deepEqual([[5, 3], [3, 2], [5, 1], [4, 3]].map(([a, b]) => 3 * a === 5 * b), [true, false, false, false]); say('m4-fr-apply-tt8', /5 đoạn.*nhận 3/);
  const t = bar('m4-av-find-tt7'); assert.equal(sum(t) / 4, 15); assert.ok(25 > Math.max(...t)); hop('m4-av-find-tt7', false);
  const h = D('m4-av-find-tt8'), v = h.hang.map((x) => x.soHinh * h.moiHinh); assert.deepEqual([v.length, sum(v)], [4, 24]); say('m4-av-find-tt8', /24 quyển.*4 tuần/);
  hop('m4-av-apply-tt7', false); say('m4-av-apply-tt7', /54 m/); const c = chu('m4-av-apply-tt8').map((x) => x[2] / x[1]); assert.deepEqual(c, [7, 6]);
  assert.deepEqual(chu('m4-bn-build-tt7').filter((x) => x[2].length < 3 || x[3].length < 3).map((x) => x[0]), ['Bạn C']); say('m4-bn-build-tt7', /^Bạn C/); hop('m4-bn-read-tt7', true); assert.equal(Math.floor(6408200 / 100000) % 10, 4);
  assert.equal(sum(bar('m4-bn-apply-tt7')), 2600); assert.ok(20 * 100 < 2600); hop('m4-bn-apply-tt7', false); say('m4-bn-apply-tt7', /2 000 nghìn.*2 600 nghìn/); const p = D('m4-bn-apply-tt8'); assert.equal(sum(p.hang.map((x) => x.soHinh)) * p.moiHinh, 16);
  const b = chu('m4-cr-cmp-tt7').map((x) => [0, 9].map((d) => so(x[1].replace('■', d)))); assert.ok(b[0][0] > b[1][1]); hop('m4-cr-cmp-tt7', true); assert.match(byId['m4-cr-cmp-tt7'].explain.vi, /3 402 000.*3 399 000/); assert.ok(3842100 > 3829900);
  const s = o('m4-cr-round-tt7').map(so); assert.equal(dau(s[0], 1e4), s[1]); assert.equal(dau(s[1], 1e5), s[2]); assert.equal(dau(s[0], 1e5), 7200000); hop('m4-cr-round-tt7', false); say('m4-cr-round-tt7', /7 200 000/);
  assert.equal(dau(8400, 1000), 8000); hop('m4-cr-apply-tt7', true); assert.deepEqual([1e2, 1e3, 1e5, 1e6].map((k) => dau(1482300, k)), [1482300, 1482000, 1500000, 1000000]);
});

test('Toán 4: góc, thế kỉ, biểu thức và khoảng hở, tính lại', () => {
  const g = (m) => { const a = Math.abs((m.gio % 12) * 30 + m.phut / 2 - m.phut * 6); return Math.min(a, 360 - a); };
  assert.deepEqual(D('m4-an-kinds-tt7').mat.map(g), [30, 150]); hop('m4-an-kinds-tt7', false); say('m4-an-kinds-tt7', /góc tù/); assert.equal(g(D('m4-an-apply-tt7').mat[0]), 90); hop('m4-an-apply-tt7', true); assert.deepEqual(D('m4-an-apply-tt8').mat.map(g), [60, 180]);
  assert.deepEqual(chu('m4-an-meas-tt7').filter((x) => so(x[1]) >= 90).map((x) => x[0]), ['Bạn Bình']); say('m4-an-meas-tt7', /^Bạn Bình/);
  const tk = (n) => Math.ceil(n / 100); assert.deepEqual([1800, 1801, 1645].map(tk), [18, 19, 17]); hop('m4-ct-which-tt7', true); say('m4-ct-which-tt8', /^Cách 2.*XVII$/); assert.equal(chu('m4-ct-which-tt8')[1][2], 'XVII'); assert.equal(1904 - 1896, 8); hop('m4-ct-span-tt7', false); say('m4-ct-span-tt7', /8 năm/); say('m4-ct-span-tt8', /1975 \+ 50/);
  assert.deepEqual(o('m4-ex-val-tt7').map(tinh), [42, 96, 96]); hop('m4-ex-val-tt7', false); assert.ok(9 * 2 > 13); hop('m4-ex-form-tt7', false); assert.equal(tinh('35 + 12 × 4'), 83); hop('m4-ex-apply-tt7', true);
  const ct = chu('m4-ex-form-tt8').filter((x) => [[7, 3], [9, 4]].every(([a, b]) => tinh(x[1].replace(/a/g, a).replace(/b/g, b)) === 2 * a + 2 * b)); assert.deepEqual(ct.map((x) => x[0]), ['Công thức 1']); say('m4-ex-form-tt8', /^Công thức 1/);
  const bt = byId['m4-ex-apply-tt8'].options.filter((x) => [1, 2, 5].every((n) => tinh(x.text.vi.replace('n', n)) === 60 * n)); assert.equal(bt.length, 1); assert.ok(bt[0].correct);
  const cay = []; for (let x = 5; x < 40; x += 5) cay.push(x); assert.equal(cay.length, 40 / 5 - 1); say('m4-fg-gaps-tt8', /40 : 5 rồi bớt 1/); assert.equal((9 + 3 - 1) - (9 - 1), 3); hop('m4-fg-gaps-tt7', true);
  assert.deepEqual(o('m4-fg-length-tt7').slice(2).map(tinh), [100]); assert.equal(5 * 12 + 4 * 4 + 2 * 10, 96); hop('m4-fg-length-tt7', false); assert.equal((110 - 6 * 11 - 5 * 4) / 2, 12);
});

test('Toán 4: tổng hiệu, khối lượng, nhân chia, tính lại', () => {
  assert.deepEqual(chu('m4-sd-find-tt7').filter((x) => +x[1] + +x[2] === 64 && x[1] - x[2] === 12).map((x) => x[0]), ['Cặp 1']); say('m4-sd-find-tt7', /^Cặp 1/); assert.equal((86 - 14) / 2, 36); say('m4-sd-find-tt8', /86 trừ 14 rồi chia/);
  hop('m4-sd-spot-tt7', true); assert.equal(76 / 2, 38); const c = bar('m4-sd-spot-tt8'); assert.equal((c[0] - c[1]) / 2, 10); say('m4-sd-spot-tt8', /20 lít rồi chia đôi được 10/);
  hop('m4-ms-convert-tt7', false); assert.equal(3 * 1000 + 4 * 10, 3040); hop('m4-ms-compare-tt7', false); say('m4-ms-compare-tt7', /200 kg/); say('m4-ms-convert-tt8', /2 000 kg.*700 kg/);
  const kg = (x) => sum([...x.matchAll(/(\d+) (tấn|tạ|yến|kg)/g)].map((m) => m[1] * { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 }[m[2]])); assert.deepEqual(chu('m4-ms-compare-tt8').map((x) => kg(x[1])), [150, 140, 200, 180]); assert.match(byId['m4-ms-compare-tt8'].explain.vi, /150 kg.*140 kg.*200 kg.*180 kg/);
  assert.ok(34 * 10 > 102); say('m4-x2-method-tt7', /340/); assert.equal(27 * 20 - 27, 27 * 19); hop('m4-x2-apply-tt7', true); assert.equal(48 * 21, 1008);
  assert.deepEqual(chu('m4-x2-apply-tt8').filter((x) => tinh(x[1]) === 24 * 35).map((x) => x[0]), ['Cách 3']); say('m4-x2-apply-tt8', /^Cách 3/);
  const b = chu('m4-d2-trial-tt7'); b.forEach((x) => assert.equal(38 * x[1], +x[2])); assert.deepEqual(b.filter((x) => 275 - x[2] >= 38).map((x) => x[0]), ['Bạn Chi']); say('m4-d2-trial-tt7', /^Bạn Chi.*47/);
  assert.equal(String(2944 / 23).length, 3); assert.deepEqual([24 / 12, 100 / 10, 60 / 12], [2, 10, 5]); assert.equal(Math.floor(500 / 24), 20); hop('m4-d2-apply-tt7', true); say('m4-d2-apply-tt7', /24 × 20 = 480/); assert.equal(18 * 23 + 1, 415);
});

test('Vật lý 7: phép đo, Trái Đất và vùng khuất, tính lại', () => {
  hop('p7-method-plan-tt7', false); assert.deepEqual(chu('p7-method-plan-tt8').filter((x) => x[1] === 'Chỉ vật' && +x[2] > 1).map((x) => x[0]), ['Kế hoạch B']); say('p7-method-plan-tt8', /^Kế hoạch B/);
  const c = chu('p7-method-data-tt7').map((x) => so(x[1])); near(sum(c) / 3 - 5, 120, 'trừ 5 g', 0.5); hop('p7-method-data-tt7', false); near((3.2 + 3.1 + 3.3 + 5.8 + 3.2) / 5, 3.7, 'tb', 0.05); say('p7-method-data-tt8', /loại số đo lần 4/);
  hop('p7-er-angle-tt7', false); say('p7-er-angle-tt7', /24°/);
  const g = diem('p7-er-angle-tt8'); assert.equal(g.indexOf(Math.min(...g)), 2); say('p7-er-angle-tt8', /12h00/); const k = chu('p7-er-compute-tt7').map((x) => so(x[1])); assert.equal(k[1] - k[0], k[2]); near(100 * k[2] / k[1], 3, 'phần trăm', 1e-9); hop('p7-er-compute-tt7', false); assert.equal(360 / 12, 30); say('p7-er-compute-tt8', /^Khoảng cách dọc theo kinh tuyến/);
  hop('p7-tb-cone-tt7', true); assert.equal(o('p7-tb-cone-tt8')[1], '?'); say('p7-tb-cone-tt8', /đối xứng với mắt E/); hop('p7-tb-safe-tt7', false); say('p7-tb-safe-tt8', /^Người lớn ngồi ghế lái/);
});

const KHAC = ['m4-bn-build-tt7', 'm4-an-meas-tt7', 'm4-sd-find-tt7', 'm4-x2-method-tt7', 'm4-d2-trial-tt7'];
test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id) && !KHAC.includes(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 12 && d <= 20, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { luoi: 2, bang: 14, cot: 3, tranh: 2, day: 7, 'dong-ho': 3, gap: 1 });
});
