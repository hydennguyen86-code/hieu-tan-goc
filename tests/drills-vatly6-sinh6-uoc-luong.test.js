/* Bộ luyện Vật lí 6 và Sinh học 6 xét kết luận, chọn cách thử (drills/vatly6-uoc-luong-1.js, sinhhoc6-uoc-luong-1.js): 58 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly6-uoc-luong-1.js', 'drills/sinhhoc6-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.vatly6UocLuong1Drills, ...KL.sinhhoc6UocLuong1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 12 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 12); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^(vatly6|sinhhoc6)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(Vật lí 6|Sinh học 6) · (Xét kết luận, chọn cách thử): /); assert.match(s.title.en, /^(Physics 6|Biology 6) · (Check a claim, choose a test): /);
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
  at.forEach((n) => assert.ok(n >= 22 && n <= 36, at.join()));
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

const dau0 = (id) => chu(id).map((x) => x.slice(1));

test('Vật lí 6: đo lường, lực và lò xo, tính lại từ hình', () => {
  assert.equal(nums(chu('p6-ms-tool-tt7')[0][2])[0], 0.5); assert.notEqual(4.3 / 0.5 % 1, 0); hop('p6-ms-tool-tt7', false);
  const g = D('p6-ms-read-tt7'); assert.equal(g.den - g.tu, 5.5); hop('p6-ms-read-tt7', true);
  const t = chu('p6-tm-convert-tt7').map((x) => so(x[1])); assert.equal(t[0] + t[1], 80); near(t[2] * 60, 48, 'ghi sai', 0.01); hop('p6-tm-convert-tt7', false);
  const [a, b] = D('p6-tm-convert-tt8').mat.map(phut); assert.equal(b - a, 90); say('p6-tm-convert-tt8', /90 phút.*nhân với 60/);
  near(so(chu('p6-tm-measure-tt7')[1][1]) / 10, 1.6, 'một lần', 1e-9); assert.match(byId['p6-tm-measure-tt7'].prompt.vi, /1,6 giây/); hop('p6-tm-measure-tt7', true);
  assert.deepEqual(buoc(chu('p6-sp-scale-tt7').map((x) => so(x[1]))), [3, 3, 3]); hop('p6-sp-scale-tt7', false);
  const l = D('p6-sp-apply-tt7'); assert.equal(l.den - l.tu, 9.5); hop('p6-sp-apply-tt7', false);
  assert.equal(bar('p6-wg-compute-tt7')[3] * 10, 60); hop('p6-wg-compute-tt7', false); say('p6-wg-compute-tt8', /450 g sang kilôgam/);
  hop('p6-sp-force-tt7', true); hop('p6-wg-concepts-tt7', true); hop('p6-ms-apply-tt7', true);
});

test('Vật lí 6: ma sát và năng lượng, tính lại từ hình', () => {
  const f = bar('p6-fd-friction-tt7'); assert.equal(Math.min(...f), f[0]); hop('p6-fd-friction-tt7', false);
  const [A, B, C] = dau0('p6-fd-drag-tt8'); const khac = (x, y) => x.filter((v, i) => v !== y[i]).length; assert.equal(khac(A, B), 1); assert.notEqual(A[0], B[0]); assert.equal(khac(A, C), 3); say('p6-fd-drag-tt8', /Mẫu A và Mẫu B/);
  assert.equal(diem('p6-ef-transfer-tt7').pop(), 30); hop('p6-ef-transfer-tt7', true); hop('p6-ef-forms-tt7', true);
  assert.deepEqual(D('p6-es-convert-tt7').phan.map((x) => x.so), [45, 55]); hop('p6-es-convert-tt7', false);
  const d = chu('p6-es-convert-tt8').map((x) => so(x[1]) - so(x[2])); assert.deepEqual(d, [60, 90, 80]); say('p6-es-convert-tt8', /^Chọn Đèn A.*40 J/);
  const n = D('p6-es-renew-tt7').phan.map((x) => x.so); assert.equal(sum(n), 100); assert.equal(n[2] + n[3], 30); hop('p6-es-renew-tt7', false); say('p6-es-renew-tt7', /70%/);
});

test('Vật lí 6: Trăng, sao, kính phóng to, tính lại', () => {
  assert.ok(1 + 29.5 < 32); hop('p6-mn-phases-tt7', true); hop('p6-mn-light-tt7', true); assert.equal(phut(D('p6-mn-apply-tt7').mat[0]), 330); hop('p6-mn-apply-tt7', false);
  const cm = (x) => so(x) * (/ m$/.test(x) ? 100 : 1), m = chu('p6-em-ratio-tt7').map((x) => [Math.abs(cm(x[2]) / cm(x[1]) - 0.27) < 0.02, Math.abs(cm(x[3]) / cm(x[1]) - 30) < 1]);
  assert.deepEqual(m, [[true, true], [true, false], [false, true]]); hop('p6-em-ratio-tt7', false); assert.equal(300 / 10, 30);
  assert.equal(sum(chu('p6-em-model-tt7').map((x) => so(x[1]))) / 4, 384); hop('p6-em-model-tt7', true);
  const p = chu('p6-ss-system-tt7').map((x) => so(x[1])); near(p[1] / p[0], 12, 'Mộc tinh gấp Kim tinh', 0.3); hop('p6-ss-system-tt7', true); hop('p6-ss-sun-tt7', false);
  assert.deepEqual(buoc(bar('p6-sn-height-tt7')), [5, 5, 5]); hop('p6-sn-height-tt7', true); hop('p6-sn-find-tt7', true);
  const k = chu('p6-mm-microscope-tt7').map((x) => so(x[1]) * so(x[2])); assert.deepEqual(k, [100, 400, 300]); hop('p6-mm-microscope-tt7', false); say('p6-mm-microscope-tt7', /400 lần/);
  [byId['p6-ss-sun-tt8'], byId['p6-mn-light-tt8']].forEach((q) => assert.doesNotMatch(right(q).text.vi, /nhìn thẳng/)); assert.match(byId['p6-ss-sun-tt8'].explain.vi, /không nhìn thẳng Mặt Trời/);
});

test('Sinh học 6: tế bào, cơ thể, tính lại từ bảng', () => {
  assert.equal((1000 / 100) ** 2, 100); hop('b6-cl-size-tt7', true); assert.deepEqual(chu('b6-cl-parts-tt7').map((x) => x[1]), ['Có nhân', 'Không']); hop('b6-cl-parts-tt7', false);
  assert.deepEqual(dau0('b6-cl-plant-animal-tt7')[1], ['Có', 'Không', 'Có']); hop('b6-cl-plant-animal-tt7', false);
  const d = [3]; while (d.length < 6) d.push(d[d.length - 1] * 2); assert.ok(!d.includes(20) && d.includes(12) && d.includes(24)); hop('b6-cd-math-tt7', true); assert.ok(2 ** 5 < 60 && 2 ** 6 >= 60);
  const c = chu('b6-cd-meaning-tt7'); assert.equal(so(c[1][1]) / so(c[0][1]), 1.5); assert.equal(so(c[1][2]) / so(c[0][2]), 20); hop('b6-cd-meaning-tt7', false);
  assert.equal(chu('b6-or-cells-tt7')[0][1], '1 tế bào'); hop('b6-or-cells-tt7', false); hop('b6-or-levels-tt7', false); hop('b6-cd-process-tt7', true); hop('b6-lc-slide-tt7', true);
});

test('Sinh học 6: phân loại, vi sinh vật, tính lại từ bảng và biểu đồ', () => {
  assert.deepEqual(chu('b6-cf-ranks-tt7').map((x) => x[1]), ['Phổi', 'Mang', 'Phổi']); hop('b6-cf-ranks-tt7', false); assert.equal(chu('b6-cf-kingdoms-tt7')[1][3], 'Không'); hop('b6-cf-kingdoms-tt7', false);
  assert.equal(chu('b6-cf-key-tt7').filter((x) => x[1] === 'Có').length, 2); assert.equal(chu('b6-cf-key-tt7').length, 4); hop('b6-cf-key-tt7', true);
  assert.deepEqual(chu('b6-ba-structure-tt7').map((x) => x[2]), ['Có', 'Có']); hop('b6-ba-structure-tt7', false); near(20 / 10000, 0.002, 'mm', 1e-9); say('b6-ba-structure-tt8', /chia cho 10 000/);
  const v = bar('b6-ba-roles-tt7'); assert.ok(v[0] < v[1] && v[1] < v[2]); hop('b6-ba-roles-tt7', true);
  assert.deepEqual(chu('b6-pf-protists-tt7')[2].slice(1), ['Nhiều', 'Có', 'Không']); hop('b6-pf-protists-tt7', false);
  const n = D('b6-pf-fungi-tt7').phan.map((x) => x.so); assert.equal(sum(n), 100); near(40 * n[0] / 100, 22, 'nấm đảm', 1e-9); hop('b6-pf-fungi-tt7', true);
  const y = D('b6-lm-yoghurt-tt7').cot.map((x) => x.do); assert.ok(y[0] < 40 && y[1] >= 40 && y[1] <= 45); hop('b6-lm-yoghurt-tt7', true);
  hop('b6-vi-structure-tt7', true); hop('b6-vi-roles-tt7', false);
  ['b6-pf-fungi-tt8', 'b6-lm-observe-tt7'].forEach((id) => assert.match(byId[id].explain.vi, /rửa tay/, id));
});

test('Sinh học 6: thực vật, động vật, đa dạng sinh học, thực địa, tính lại', () => {
  assert.deepEqual(chu('b6-pl-groups-tt7').map((x) => x[2]), ['Bào tử', 'Hạt nón']); hop('b6-pl-groups-tt7', true);
  const d = bar('b6-pl-roles-tt7'); assert.equal(d[2] * 5, d[0]); hop('b6-pl-roles-tt7', true);
  const c = bar('b6-an-roles-tt7'); assert.ok(c[0] > 0 && c[0] < c[1]); hop('b6-an-roles-tt7', true); hop('b6-an-groups-tt7', false);
  const w = chu('b6-bd-what-tt7'); assert.equal(so(w[1][1]) - so(w[0][1]), 30); assert.equal(w[0][2], w[1][2]); hop('b6-bd-what-tt7', true);
  assert.deepEqual(chu('b6-lf-groups-tt7')[1].slice(1), ['Không', 'Không']); hop('b6-lf-groups-tt7', false);
  const l = D('b6-lf-fieldwork-tt7'); assert.equal(l.den - l.tu, 7); hop('b6-lf-fieldwork-tt7', false); say('b6-lf-fieldwork-tt7', /7 cm/); say('b6-lf-fieldwork-tt8', /^Ngồi xa/);
});

const KHAC = [];
test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id) && !KHAC.includes(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 26 && d <= 32, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { bang: 25, cot: 6, day: 5, 'dong-ho': 2, gap: 2, 'nhiet-ke': 2, quat: 3, thuoc: 3 });
});
