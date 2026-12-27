/* Bộ luyện Khoa học 5 xét kết luận, chọn cách thử và Toán 6 ước lượng, thử lại (drills/khoahoc5-uoc-luong-1.js, toan6-uoc-luong-1.js): 34 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc5-uoc-luong-1.js', 'drills/toan6-uoc-luong-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.khoahoc5UocLuong1Drills, ...KL.toan6UocLuong1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 34 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 6); assert.equal(QS.length, 68); assert.equal(new Set(QS.map((q) => q.id)).size, 68);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 34);
  SETS.forEach((s) => {
    assert.match(s.id, /^(khoahoc5|toan6)-ul-[a-z-]+$/); assert.match(s.title.vi, /^(Toán 6 · Ước lượng, thử lại|Khoa học 5 · Xét kết luận, chọn cách thử): /); assert.match(s.title.en, /^(Maths 6 · Estimate and check|Science 5 · Check a claim, choose a test): /);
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
  at.forEach((n) => assert.ok(n >= 13 && n <= 21, at.join()));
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
const mu = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6 };
/** Tính biểu thức có luỹ thừa, "·" và ":"; mọi chuỗi đều lấy từ tệp của app. */
const gt = (e) => { const x = String(e).replace(/(\d+)([⁰¹²³⁴⁵⁶])/g, (_, a, m) => '(' + a + '**' + mu[m] + ')').replace(/·/g, '*').replace(/:/g, '/').replace(/−/g, '-').replace(/(\d) (?=\d{3})/g, '$1'); assert.match(x, /^[\d\s()+\-*/]+$/, e); return Function('return ' + x)(); };
const uoc = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
const nt = (n) => uoc(n).length === 2;
const ucln = (a, b) => (b ? ucln(b, a % b) : a), bcnn = (a, b) => a * b / ucln(a, b);

test('Khoa học 5: biểu đồ và bảng, tính lại', () => {
  const c = bar('s5-sl-role-tt7'); assert.equal(Math.max(...c), c[1]); hop('s5-sl-role-tt7', true); assert.equal(c[1] / c[3], 5);
  assert.deepEqual(bar('s5-mx-apply-tt7'), [6, 12, 18]); hop('s5-mx-apply-tt7', false); say('s5-mx-apply-tt7', /lượng muối bằng nhau/);
  assert.equal(tranh('s5-fl-poll-tt7')[0], 14); assert.match(byId['s5-fl-poll-tt7'].explain.vi, /= 14 lần/); hop('s5-fl-poll-tt7', false);
  const h = chu('s5-ls-stages-tt7').map((x) => so(x[1])); assert.equal(Math.max(...h), h[2]); assert.ok(h[2] > 150 && h[1] === Math.min(...h)); hop('s5-ls-stages-tt7', false);
  const m = chu('s5-ls-care-tt7'); assert.ok(so(m[0][1].replace(/\D/g, '')) * 12 > 18 && so(m[0][2]) < 31.7); hop('s5-ls-care-tt7', false);
  assert.match(o('s5-mx-sep-tt7')[0], /lọc giấy/); say('s5-mx-sep-tt7', /^Bước 1 /);
});

test('Khoa học 5: bảng chọn cách thử chỉ có một hàng đúng', () => {
  const deu = (x) => { const [a, b] = x.split(', '); return a === b; };
  dungCach('s5-sl-apply-tt8', (x) => deu(x[1]) && x[2] === 'Phút thấm', 'Cách 2'); dungCach('s5-mx-apply-tt8', (x) => deu(x[1]) && x[2] === 'Phơi' && x[3] === 'Muối', 'Cách 3');
  dungCach('s5-fl-poll-tt8', (x) => { const [a, b] = [x[1].split(', '), x[2].split(', ')]; return a[0] !== b[0] && a[1] === b[1]; }, 'Cách 1');
  assert.deepEqual(chu('s5-mx-sep-tt8').map((x) => x[1]), ['Có', 'Không', 'Không']); say('s5-mx-sep-tt8', /^Hút bi thép.*hớt gỗ.*phơi nắng$/);
  hop('s5-sl-comp-tt7', false); hop('s5-sl-apply-tt7', true); hop('s5-mx-kind-tt7', false); hop('s5-fl-parts-tt7', false); hop('s5-bs-rule-tt7', true); hop('s5-bs-tell-tt7', false);
  say('s5-bs-tell-tt8', /^Giữ lại tin nhắn, đưa cô xem/); say('s5-ls-care-tt8', /^Buổi tối.*giường bà tới nhà vệ sinh/);
});

test('Toán 6: tập hợp, số tự nhiên, luỹ thừa, tính lại', () => {
  hop('m6-st-sets-tt7', false); assert.ok(48 % 6 === 0 && 48 < 100 && 50 % 6 && 120 % 6 === 0); say('m6-st-sets-tt8', /^Cách 3$/); assert.equal(chu('m6-st-sets-tt8')[2][1], 'Cả 1 và 2');
  const LM = (n) => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce(([s, k], [v, c]) => { while (k >= v) { s += c; k -= v; } return [s, k]; }, ['', n])[0], ds = Array.from({ length: 29 }, (_, i) => LM(i + 1));
  assert.deepEqual(chu('m6-st-numbers-tt7').filter((x) => !ds.includes(x[1])).map((x) => x[0]), ['Thẻ C']); say('m6-st-numbers-tt7', /^Thẻ C/);
  assert.deepEqual(chu('m6-wo-props-tt7').filter((x) => so(x[1]) === 39 * 51).map((x) => x[0]), ['Bình']); say('m6-wo-props-tt7', /^Bình$/); chu('m6-wo-props-tt7').forEach((x) => assert.equal(so(x[1]) % 10, 9));
  dungCach('m6-wo-props-tt8', (x) => gt(x[1]) === 48 * 25, 'Cách 2');
  assert.deepEqual(bar('m6-wo-divide-tt7').map((x) => x < 12), [true, true, false, true]); say('m6-wo-divide-tt7', /^Chi /); assert.equal(158, 15 * 10 + 8);
  assert.equal(2 ** 20, 1048576); hop('m6-pw-def-tt7', false); say('m6-pw-def-tt8', /6⁴/); assert.ok(21 ** 2 + 3 ** 3 > 400); assert.match(byId['m6-pw-rules-tt7'].explain.vi, /441 \+ 27 = 468/); hop('m6-pw-rules-tt7', true);
  dungCach('m6-pw-rules-tt8', (x) => { const [a, b] = x[1].split(' = ').map(gt); return a === b && a === 9 ** 6 / 9 ** 2 * 9; }, 'Cách 2');
  assert.deepEqual(bar('m6-pw-apply-tt7').map((x) => x * 1e4 >= 1e5), [false, true, false, false]); hop('m6-pw-apply-tt7', true); say('m6-pw-apply-tt8', /^Đếm số chữ số 0/);
});

test('Toán 6: chia hết, số nguyên tố, ước chung, bội chung, tính lại', () => {
  assert.ok(4215 % 3 === 0 && 4215 % 9); hop('m6-dv-rules-tt7', false); assert.ok((35 * 11 + 19) % 5); hop('m6-dv-prop-tt7', true);
  assert.deepEqual(chu('m6-dv-prop-tt8').filter((x) => (so(x[1]) + so(x[2])) % 5 === 0).map((x) => x[0]), ['Cặp B']); say('m6-dv-prop-tt8', /^Cộng hai số dư/);
  assert.deepEqual(tranh('m6-dv-apply-tt7'), [18, 27, 30, 36]); assert.deepEqual(tranh('m6-dv-apply-tt7').map((x) => x % 9), [0, 0, 3, 0]); hop('m6-dv-apply-tt7', true); assert.equal(4518 % 6, 0); say('m6-dv-apply-tt8', /cả 2 và 3/);
  assert.equal(2026 % 2, 0); hop('m6-pr-def-tt7', true); assert.equal(3 * 39, 117); assert.equal(3 ** 4 * 5, 405); hop('m6-pr-factor-tt7', true);
  const p = chu('m6-pr-factor-tt8').map((x) => [gt(x[1]) === 96, x[1].split(' · ').every((y) => nt(+y.match(/^\d+/)[0]))]); assert.deepEqual(p, [[true, false], [true, true], [false, true], [true, false]]);
  const n = chu('m6-pr-apply-tt7').map((x) => so(x[1])); assert.ok(n.every(nt) && !nt(sum(n)) && sum(n) === 40); hop('m6-pr-apply-tt7', false); assert.ok(nt(97)); say('m6-pr-apply-tt8', /^Dừng lại, vì 97 bé hơn 10 · 10/);
  assert.equal(ucln(24, 36), 12); assert.equal(bcnn(24, 36), 72); hop('m6-gl-gcd-tt7', false); assert.equal(ucln(42, 70), 14); assert.equal(ucln(6, 10), 2); say('m6-gl-gcd-tt8', /^Cách 3$/);
  assert.deepEqual(chu('m6-gl-lcm-tt7').filter((x) => bcnn(...x[1].split(' và ').map(Number)) !== so(x[2])).map((x) => x[0]), ['An']); say('m6-gl-lcm-tt7', /^An /); assert.equal(bcnn(10, 14), 70);
  assert.equal(bcnn(18, 24), 72); hop('m6-gl-apply-tt7', false); say('m6-gl-apply-tt8', /^Bài 3 /);
});

test('Toán 6: số nguyên, tính lại', () => {
  const c = chu('m6-in-order-tt7').map((x) => so(x[1])); assert.equal(Math.min(...c), c[0]); hop('m6-in-order-tt7', true); assert.ok(-47 < -39); say('m6-in-order-tt8', /−47 bé hơn −39/);
  assert.equal(-63 + 28, -35); hop('m6-in-ops-tt7', true); assert.equal(-38 + 27 + 38 - 17, 10); say('m6-in-ops-tt8', /^Nhóm hai số đối/);
  assert.deepEqual(bar('m6-in-apply-tt7'), [6, 4, 2, 0]); hop('m6-in-apply-tt7', false); assert.equal(gt('5 − (−120)'), 125); say('m6-in-apply-tt8', /^5 − \(−120\)/);
  hop('m6-io-brackets-tt7', true); dungCach('m6-io-brackets-tt8', (x) => gt(x[1]) === 287 - (87 + 49), 'Cách 1');
  assert.equal(-19 * 21, -399); hop('m6-io-multiply-tt7', false); assert.ok(-2 * 3 * -5 * -1 * 4 < 0); say('m6-io-multiply-tt8', /tích mang dấu âm/);
  assert.deepEqual(chu('m6-io-divisors-tt7').map((x) => so(x[1])).map((x) => x !== 0 && -12 % x === 0), [true, false, true, true]); hop('m6-io-divisors-tt7', false); assert.equal(uoc(14).length * 2, 8);
});

const KHAC = ['s5-mx-sep-tt7', 'm6-gl-lcm-tt7', 'm6-st-numbers-tt7', 'm6-wo-props-tt7', 'm6-wo-divide-tt7'];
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
  assert.deepEqual(dem, { bang: 20, cot: 5, day: 1, tranh: 2 });
});
