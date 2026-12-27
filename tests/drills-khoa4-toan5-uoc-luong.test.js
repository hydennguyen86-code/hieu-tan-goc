/* Bộ luyện Khoa học 4 xét kết luận, chọn cách thử và Toán 5 ước lượng, thử lại (drills/khoahoc4-uoc-luong-1.js, toan5-uoc-luong-1.js): 38 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc4-uoc-luong-1.js', 'drills/toan5-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.khoahoc4UocLuong1Drills, ...KL.toan5UocLuong1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 7 bộ, 38 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 7); assert.equal(QS.length, 76); assert.equal(new Set(QS.map((q) => q.id)).size, 76);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 38);
  SETS.forEach((s) => {
    assert.match(s.id, /^(khoahoc4|toan5)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 5 · Ước lượng, thử lại|Khoa học 4 · Xét kết luận, chọn cách thử): /); assert.match(s.title.en, /^(Maths 5 · Estimate and check|Science 4 · Check a claim, choose a test): /);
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
  at.forEach((n) => assert.ok(n >= 15 && n <= 23, at.join()));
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
const dungCach = (id, f, ten) => { assert.deepEqual(chu(id).filter(f).map((x) => x[0]), [ten], id); say(id, new RegExp('^' + ten + '$')); };

test('Khoa học 4: nhiệt độ, lượng khí, lượng nước, tính lại', () => {
  assert.deepEqual(bar2('s4-wt-state-tt7'), [6, 28]); hop('s4-wt-state-tt7', true); say('s4-wt-state-tt7', /6 °C.*0 °C/);
  const a = tranh('s4-ar-burn-tt7')[0]; assert.equal(a, 25); assert.equal(a / 5, 5); assert.equal(a * 4 / 5, 20); hop('s4-ar-burn-tt7', false); say('s4-ar-burn-tt7', /20 lít.*nitrogen.*5 lít/);
  const n = tranh('s4-wc-clean-tt7'); assert.equal(n[0] - n[1], 8); say('s4-wc-clean-tt7', /8 lít.*4 lít/);
  const g = bar2('s4-wn-cause-tt7'); assert.equal(g[0], g[1]); hop('s4-wn-cause-tt7', true);
  const d = bar('s4-wn-role-tt7'); assert.ok(d[1] < d[0] && d[1] < d[2]); hop('s4-wn-role-tt7', true);
  const x = bar2('s4-hc-heat-tt7'); assert.ok(x[1] > 37 && x[1] === 44); say('s4-hc-heat-tt7', /44 °C/);
  const t = chu('s4-sn-safe-tt7').map((r) => so(r[1])); assert.deepEqual(t, [25, 60, 125]); assert.ok(t[1] < 70 && t[2] > 70); hop('s4-sn-safe-tt7', false);
  const ngay = (v) => { const [p, q, y] = v.split('/').map(Number); return Date.UTC(y, q - 1, p) / 864e5; }; assert.equal(ngay('10/06/2026') - ngay('06/06/2026'), 4); assert.equal(chu('s4-fl-label-tt7')[2][1], 'Lạnh, 3 ngày'); assert.ok(ngay(chu('s4-fl-label-tt7')[1][1]) > ngay('10/06/2026')); say('s4-fl-label-tt7', /4 ngày.*3 ngày/);
});

test('Khoa học 4: bảng chọn cách thử chỉ có một hàng đúng', () => {
  dungCach('s4-wt-state-tt8', (x) => x[1] === 'Đĩa, cốc' && x[2] === '50, 50' && x[3] === 'Cùng nắng', 'Cách 3');
  dungCach('s4-ar-apply-tt8', (x) => x[1] === 'Như nhau' && x[2] === 'Hôm sau', 'Cách 3');
  dungCach('s4-wc-clean-tt8', (x) => /qua đêm/.test(x[1]), 'Cách 3'); dungCach('s4-nd-sign-tt8', (x) => /đều/.test(x[1]), 'Cách 3'); dungCach('s4-wn-apply-tt8', (x) => x[1] === 'Bố làm sớm' && x[2] === 'Đèn, nước', 'Nhà D');
  const v = chu('s4-wc-apply-tt8'); assert.ok([1, 2, 3].every((i) => v[0][i] !== v[1][i])); say('s4-wc-apply-tt8', /cùng lượng nước và độ rộng/);
  assert.match(o('s4-wt-apply-tt8')[1], /Đậy kín/); assert.match(o('s4-wc-cycle-tt8')[1], /đĩa nóng/); assert.match(o('s4-dr-act-tt8')[1], /Cúi sát mép/); ['s4-wt-apply-tt8', 's4-wc-cycle-tt8', 's4-dr-act-tt8'].forEach((id) => say(id, /^Bước 2$/));
  hop('s4-wt-apply-tt7', false); hop('s4-ar-props-tt7', true); hop('s4-wc-apply-tt7', false); hop('s4-dr-risk-tt7', false); hop('s4-nd-act-tt7', false); hop('s4-hc-act-tt7', true); say('s4-dr-risk-tt8', /không trả lời/);
});

test('Toán 5: số thập phân, diện tích, tỉ lệ, tính lại', () => {
  assert.ok(0.2 > 0.09); hop('m5-dc-place-tt7', false); near(4.3 + 7 * 0.01, 4.37, 'tia số', 1e-9); say('m5-dc-place-tt8', /4,3 đến 4,4 thành 10 phần, lấy vạch thứ 7/);
  const c = chu('m5-dc-cmp-tt7').map((x) => so(x[1])); assert.equal(Math.max(...c), c[1]); hop('m5-dc-cmp-tt7', true); assert.ok(2.7 > 2.685);
  assert.equal(chu('m5-dc-apply-tt7')[1][1], 'Dài 1,75 cm'); say('m5-dc-apply-tt7', /^Bút chì/); assert.ok(3.5 - 3.42 < 3.61 - 3.5);
  hop('m5-au-units-tt7', false); const m2 = chu('m5-au-units-tt8').map((x) => [x[1], x[2]].reduce((v, y) => /Xong/.test(y) ? v : /Chia|:/.test(y) ? v / so(y) : v * so(y), 2.4)); assert.deepEqual(m2.map((v) => Math.abs(v - 2.4e6) < 1e-6), [false, false, true, false]); say('m5-au-units-tt8', /^Cách 3$/);
  assert.equal(sum(bar('m5-au-calc-tt7')), 140); hop('m5-au-calc-tt7', false); say('m5-au-calc-tt7', /140 ha.*1,4 km²/); assert.equal(400 * 250 / 10000, 10); assert.match(o('m5-au-calc-tt8')[1], /cho 1 000$/); say('m5-au-calc-tt8', /^Bước 2$/);
  assert.equal(200 * 200 / 10000, 4); hop('m5-au-apply-tt7', true); say('m5-au-apply-tt8', /\(250 \+ 160\) × 2/);
  assert.equal(chang('m5-sc-real-tt7')[0] * 1000 / 100, 80); hop('m5-sc-real-tt7', false); say('m5-sc-real-tt7', /80 m/);
  const d = chu('m5-sc-real-tt8').map((x) => so(x[0]) * so(x[1].split(':')[1]) / 100); assert.deepEqual(d, [400, 600]); assert.match(byId['m5-sc-real-tt8'].explain.vi, /400 m.*600 m/);
  assert.equal(60000 / 2000, 30); hop('m5-sc-draw-tt7', false); say('m5-sc-draw-tt7', /30 cm/); assert.equal(200000 / 10, 20000); say('m5-sc-draw-tt8', /xăng-ti-mét rồi chia cho 10/);
});

test('Toán 5: hiệu và tỉ số, máy tính, thời gian, vận tốc, tính lại', () => {
  assert.equal(21 / (21 + 35), 3 / 8); hop('m5-dr-solve-tt7', true); assert.match(o('m5-dr-solve-tt8')[0], /27 : 4/); assert.equal(27 / 3 * 4 - 27 / 3, 27); say('m5-dr-solve-tt8', /^Bước 1$/);
  assert.equal(210000 - 70000, 140000); assert.equal(210000 / 70000, 3); hop('m5-dr-apply-tt7', true); assert.equal(18 / (18 + 45), 2 / 7);
  assert.equal((700 - 250) * 2, 900); assert.equal(700 - 250 * 2, 200); hop('m5-ca-keys-tt7', false);
  const k = byId['m5-ca-keys-tt8'].options.filter((x) => tinh(x.text.vi.replace(' =', '')) === 36 * 25); assert.equal(k.length, 1); assert.ok(k[0].correct); byId['m5-ca-keys-tt8'].options.forEach((x) => assert.doesNotMatch(x.text.vi, /5/));
  const c = chu('m5-ca-check-tt7').map((x) => so(x[1])); near(c[0] * c[1], c[2], 'nước mắm', 1e-9); hop('m5-ca-check-tt7', true); assert.equal(38 * 12000, 456000); say('m5-ca-check-tt8', /40.*10 000 rồi nhân/);
  assert.equal(phut(D('m5-tc-mul-tt7').mat[0]) + 2 * 85, 10 * 60 + 10); hop('m5-tc-mul-tt7', true); assert.ok(4 * 2 > 7 + 20 / 60); assert.equal((7 * 60 + 20) / 4, 110); hop('m5-tc-div-tt7', false); assert.equal(3 * 65, 3 * 60 + 15);
  assert.deepEqual(tranh('m5-sp-calc-tt7'), [40, 20, 60]); say('m5-sp-calc-tt7', /đi bộ/); const m = D('m5-sp-calc-tt8').mat.map(phut); assert.equal((m[1] - m[0]) / 60, 1.5); say('m5-sp-calc-tt8', /18 : 1,5/);
  const v = chu('m5-sp-motion-tt7').map((x) => so(x[1])); assert.equal(sum(v), 24); assert.equal(36 / 24, 1.5); say('m5-sp-motion-tt7', /24 km/); assert.equal(12 / (18 - 12), 2); say('m5-sp-motion-tt8', /^12 : \(18 − 12\)/);
});

const KHAC = ['s4-ar-apply-tt7', 's4-wc-clean-tt7', 's4-fl-label-tt7', 's4-fl-choose-tt7', 's4-dr-act-tt7', 's4-sn-light-tt7', 's4-hc-heat-tt7', 'm5-dc-apply-tt7', 'm5-sp-calc-tt7', 'm5-sp-motion-tt7'];
test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id) && !KHAC.includes(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 11 && d <= 17, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { bang: 15, 'nhiet-ke': 3, day: 5, tranh: 3, cot: 2, duong: 1, 'dong-ho': 2 });
});
