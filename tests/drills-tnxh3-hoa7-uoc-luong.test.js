/* Bộ luyện TNXH 3, Hoá học 7 và Vật lý 7 xét kết luận, chọn cách thử (drills/tnxh3-uoc-luong-2.js, hoahoc7-uoc-luong-1.js, vatly7-uoc-luong-2.js): 58 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-uoc-luong-2.js', 'drills/hoahoc7-uoc-luong-1.js', 'drills/vatly7-uoc-luong-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3UocLuong2Drills, ...KL.hoahoc7UocLuong1Drills, ...KL.vatly7UocLuong2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 9 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^(tnxh3|hoahoc7|vatly7)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(TNXH 3|Hoá học 7|Vật lý 7) · Xét kết luận, chọn cách thử: /); assert.match(s.title.en, /^(Science 3|Chemistry 7|Physics 7) · Check a claim, choose a test: /);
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
  at.forEach((n) => assert.ok(n >= 26 && n <= 32, at.join()));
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
const YES = /^(Đúng|Hợp lí|Đứng vững|Chính xác)/, NO = /^(Sai|Không|Chưa|Ngày A không)/;
const hop = (id, yes) => say(id, yes ? YES : NO);
const chu = (id) => D(id).hang.map((r) => r.map((c) => c.vi || c));
const o = (id) => D(id).o.map((x) => x.vi.replace(/^\d+\. /, ''));
const chang = (id) => D(id).duong.map((d) => sum(d.chang.map((c) => nums(c)[0])));
/* Công thức hai nguyên tố → [[kí hiệu, chỉ số], …]; hoá trị theo bảng ở bài c7-valence. */
const SO = '₀₁₂₃₄₅₆₇₈₉';
const ct = (s) => [...s.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)].map((m) => [m[1], m[2] ? +[...m[2]].map((c) => SO.indexOf(c)).join('') : 1]);
const LM = { I: 1, II: 2, III: 3, IV: 4 };

test('TNXH 3: giờ, bóng nắng và quãng đường, tính lại', () => {
  const g = (id) => D(id).mat.map((m) => m.gio), dem = ([a, b]) => 12 - a + b;
  assert.deepEqual(g('s3-dn-time-tt7'), [10, 10]); hop('s3-dn-time-tt7', true); say('s3-dn-time-tt7', /12 giờ/);
  assert.deepEqual(g('s3-dn-time-tt8'), [3]); say('s3-dn-time-tt8', /3 giờ sáng/);
  assert.equal(dem(g('s3-dl-time-tt7')), 14); hop('s3-dl-time-tt7', true); assert.equal(dem(g('s3-sh-hours-tt7')), 10); hop('s3-sh-hours-tt7', false); say('s3-sh-hours-tt7', /10 giờ/);
  assert.equal(dem(g('s3-sh-hours-tt8')), 10); say('s3-sh-hours-tt8', /12 giờ đêm.*6 giờ sáng/);
  assert.deepEqual(chu('s3-dn-apply-tt7').map((x) => nums(x[1])[0] + nums(x[2])[0]), [25, 24]); say('s3-dn-apply-tt7', /^Ngày A.*25 giờ/);
  const b = chu('s3-ss-shadow-tt7').map((x) => nums(x[1])[0]); assert.ok(b[0] > b[1] && b[1] > b[2] && b[0] - b[1] !== b[1] - b[2]); hop('s3-ss-shadow-tt7', true); hop('s3-ss-clock-tt7', false);
  const [A, B] = chang('s3-dr-apply-tt8'); assert.deepEqual([A, B], [270, 250]); assert.match(byId['s3-dr-apply-tt8'].explain.vi, /270 m.*250 m.*Lối B ngắn hơn/);
  assert.deepEqual(chang('s3-sr-length-tt7'), [610, 540]); hop('s3-sr-length-tt7', false); assert.ok(chang('s3-sr-length-tt8')[0] < 600);
  const [x, y] = chang('s3-sr-safe-tt7'); assert.equal(y - x, 70); hop('s3-sr-safe-tt7', true); say('s3-sr-safe-tt7', /70 m/);
});

test('TNXH 3: bảng, thước và biểu đồ khớp kết luận', () => {
  const [a, b] = nums(chu('s3-hf-fit-tt7')[1][1].replace('−', 'đến')); assert.ok(a <= 54 && 54 <= b); hop('s3-hf-fit-tt7', true);
  const s = bar('s3-sc-storm-tt7').map((x) => x / 3); assert.deepEqual(s, [1, 2, 5]); hop('s3-sc-storm-tt7', true);
  assert.equal(sum(bar('s3-uw-apply-tt8')), 120); say('s3-uw-apply-tt8', /120 tờ/);
  assert.deepEqual(chu('s3-uw-use-tt7').filter((x) => x[1] === 'Lông cừu').length, 1); hop('s3-uw-use-tt7', false);
  const d = chu('s3-uw-save-tt7'); assert.notEqual(d[0][2], d[1][2]); hop('s3-uw-save-tt7', false);
  const p = chu('s3-pc-table-tt7').map((x) => nums(x[1])[0]); assert.equal(p[1] - p[0], 34); assert.notEqual(p[1], 2 * p[0]); hop('s3-pc-table-tt7', true);
  assert.equal(D('s3-pc-table-tt8').moiHinh, 5); say('s3-pc-table-tt8', /nhân.*5.*nhân.*4/i); assert.equal(25 * 60 / 15, 100); say('s3-pc-count-tt7', /^Sai.*100/);
  const n = chu('s3-sh-enough-tt7').map((x) => nums(x[1])).map(([h, m]) => h * 60 + m); assert.ok(n[0] < 540 && n[1] >= 540); hop('s3-sh-enough-tt7', false);
  const t = D('s3-rc-read-tt7'); assert.equal(t.den - t.tu, 9); hop('s3-rc-read-tt7', false); say('s3-rc-read-tt7', /9 cm/); assert.equal(D('s3-rc-read-tt8').tu, 0);
  assert.equal(o('s3-dr-map-tt8')[2], 'Đẩy kim trùng chữ N'); say('s3-dr-map-tt8', /^Bước 3/); assert.equal(o('s3-st-change-tt8')[1], 'Đặt cả hai trong phòng'); say('s3-st-change-tt8', /bước 2/i); say('s3-sc-storm-tt8', /bước 2/i);
});

test('Hoá học 7: hạt, bảng tuần hoàn và phân bón, tính lại', () => {
  const m = chu('c7-atom-parts-tt7').map((x) => [x[0], +x[1], +x[3]]); assert.deepEqual(m.filter((x) => x[1] !== x[2]).map((x) => x[0]), ['Q']); hop('c7-atom-parts-tt7', false);
  assert.deepEqual(bar('c7-atom-mass-tt8'), [9, 10, 9]); say('c7-atom-mass-tt8', /proton.*neutron/); hop('c7-atom-mass-tt7', true); hop('c7-element-id-tt7', true); say('c7-element-id-tt8', /proton/);
  const b = chu('c7-element-table-tt7').map((x) => [+x[1], +x[2]]); assert.ok(b[0][0] < b[1][0] && b[0][1] > b[1][1]); hop('c7-element-table-tt7', false); say('c7-element-table-tt8', /^Bước 3/);
  assert.equal(sum(D('c7-npk-element-tt7').phan.map((x) => x.so)), 100); assert.ok(15 * 62 / 142 < 15); hop('c7-npk-element-tt7', false);
  near(25 * 14 / 100, 3.5, 'kg N', 1e-9); hop('c7-npk-mass-tt7', true); say('c7-npk-mass-tt8', /30.*16/);
  const n = chu('c7-table-layout-tt7'); assert.equal(n[0][2], n[1][2]); assert.notEqual(n[1][2], n[2][2]); hop('c7-table-layout-tt7', true); assert.equal(2 + 8 + 4, 14); say('c7-table-layout-tt8', /^Bước 2.*chu kì 3.*IVA/);
  hop('c7-bond-model-tt7', true); hop('c7-bond-ion-tt7', false); say('c7-bond-ion-tt8', /^Bước 2/); assert.deepEqual(chu('c7-bond-share-tt7').map((x) => +x[1] + +x[2]), [2, 8]); hop('c7-bond-share-tt7', true);
});

test('Hoá học 7: hoá trị, công thức và phần trăm khối lượng, tính lại', () => {
  const H = { Mg: 2, O: 2, K: 1, Cl: 1, Al: 3, S: 2 }, can = (f) => { const [[a, x], [b, y]] = ct(f); return H[a] * x === H[b] * y; };
  assert.deepEqual(chu('c7-formula-check-error-tt7').map((x) => can(x[1])), [false, true, true]); say('c7-formula-check-error-tt7', /^Sai.*MgO₂/);
  assert.deepEqual(chu('c7-valence-from-formula-tt7').map((x) => ct(x[1])[1][1]), [2, 3, 2]); say('c7-valence-from-formula-tt7', /^Sai.*III/);
  /* Chỉ biết H và O: mỗi phương án có tính được hoá trị S không. */
  const biet = { H: 1, O: 2 }; byId['c7-valence-from-formula-tt8'].options.forEach((x) => { const c = ct(x.text.vi); assert.equal(c.length === 2 && c.some(([k]) => k in biet), !!x.correct, x.text.vi); });
  const [[, p], [, k]] = ct('P₂O₃'); assert.equal(2 * k / p, 3); say('c7-valence-read-tt8', /nhân.*3.*chia.*2/i); hop('c7-valence-read-tt7', true);
  hop('c7-formula-build-tt7', false); say('c7-formula-build-tt7', /CS₂/); assert.equal(3 * 2, 2 * 3); say('c7-formula-build-tt8', /^Bước 2.*3 Mg.*2 N/); hop('c7-formula-write-ratio-tt7', true);
  assert.deepEqual(chu('c7-formula-write-ratio-tt8').filter((x) => { const [a, b] = x[1].split(' – ').map((y) => LM[y]); return a % 2 === 0 && b % 2 === 0; }).length, 3); say('c7-formula-write-ratio-tt8', /ước chung|tối giản|rút gọn/i);
  const al = D('c7-mass-percent-tt7').phan.map((x) => x.so); near(54 / 102 * 100, al[0], 'Al', 0.5); near(48 / 102 * 100, al[1], 'O', 0.5); hop('c7-mass-percent-tt7', false);
  const h = chu('c7-mass-percent-tt8').map((x) => nums(x[1])[0]); [2, 32, 16].forEach((x, i) => near(x / 98 * 100, h[i], 'H₂SO₄', 0.6)); assert.equal(sum(h), 51); say('c7-mass-percent-tt8', /100%/);
  hop('c7-substance-tt7', false); say('c7-substance-tt7', /64/); assert.deepEqual(chu('c7-substance-tt8').map((x) => ct(x[1]).length), [1, 1, 2, 2]); assert.ok(bar('c7-substance-properties-tt7')[2] >= 800); hop('c7-substance-properties-tt7', true);
});

test('Vật lý 7: nam châm điện và la bàn, tính lại', () => {
  const m = chu('p7-magnet-poles-tt7'); m.forEach((x) => assert.equal(x[2] === 'Hút mạnh', /Thép|Sắt/.test(x[1]), x[0])); hop('p7-magnet-poles-tt7', true); hop('p7-magnet-field-tt7', false);
  const e = chu('p7-em-design-tt7'); assert.notEqual(e[0][1], e[1][1]); assert.notEqual(e[0][2], e[1][2]); hop('p7-em-design-tt7', false); hop('p7-em-poles-tt7', true);
  D('p7-et-ratio-tt7').cot.forEach((c) => assert.equal(nums(c.nhan)[0] / c.so, 4)); hop('p7-et-ratio-tt7', true);
  const r = chu('p7-et-ratio-tt8'); assert.equal(+r[0][0] / +r[0][1], +r[1][0] / +r[1][1]); say('p7-et-ratio-tt8', /54.*18.*6/);
  const g = D('p7-et-limits-tt7').diem, v = g.map((x) => nums(x.nhan)[0]); assert.deepEqual(v.slice(1).map((x, i) => x - v[i]), [22, 22, 22, 22]); assert.equal(g[3].so, g[4].so); say('p7-et-limits-tt7', /^Không.*88 vòng.*21 ghim/);
  const c = bar('p7-cw-compass-tt7'); assert.equal(c[0], 0); assert.deepEqual([Math.min(...c.slice(1)), Math.max(...c)], [25, 45]); hop('p7-cw-compass-tt7', false);
  const [a, b, d] = D('p7-cw-triangle-tt7').canh; assert.equal(a + b, 620); assert.ok(a + b > d); hop('p7-cw-triangle-tt7', true);
  assert.match(byId['p7-cw-triangle-tt8'].explain.vi, new RegExp((410 - 260) + ' m.*' + (410 + 260) + ' m'));
});

test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 25 && d <= 33, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { 'dong-ho': 6, bang: 27, day: 8, duong: 4, cot: 6, tranh: 1, thuoc: 2, quat: 2, gap: 1, 'tam-giac': 1 });
});
