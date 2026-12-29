/* Bộ luyện Toán 8 ước lượng, thử lại và chọn cách làm (drills/toan8-uoc-luong-1.js, toan8-uoc-luong-2.js): 68 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình và bảng; tính từng biểu thức ở phương án; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan8-uoc-luong-1.js', 'drills/toan8-uoc-luong-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan8UocLuong1Drills, ...KL.toan8UocLuong2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 14 bộ, 68 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 14); assert.equal(QS.length, 136); assert.equal(new Set(QS.map((q) => q.id)).size, 136);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 68);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-ul-[a-z-]+$/); assert.match(s.title.vi, /^Toán 8 · Ước lượng, thử lại: /); assert.match(s.title.en, /^Maths 8 · Estimate and check: /);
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
  at.forEach((n) => assert.ok(n >= 27 && n <= 41, at.join()));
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

const MU = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/** Tính biểu thức chữ (có số mũ viết trên, nhân ẩn, "·", ":") tại giá trị cho trước; chuỗi lấy từ hình hoặc phương án của app. */
const bt = (e, v) => {
  let x = String(e).replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (m) => '**' + [...m].map((c) => MU.indexOf(c)).join('')).replace(/\s+/g, '');
  x = x.replace(/([\dabxy)])(?=[abxy(])/g, '$1*').replace(/(\*\*\d+)(?=[abxy(])/g, '$1*').replace(/[abxy]/g, (c) => '(' + v[c] + ')');
  x = x.replace(/(^|[-+*/(])-(?=\()/g, '$1-1*');
  assert.match(x, /^[\d\s()+\-*/.]+$/, e); return Function('return ' + x)();
};
const THU = [-3, -1, 0.5, 2, 5];
const bangNhau = (a, b, bien) => THU.every((x) => THU.every((y) => { const v = { x, y, a: x, b: y, ...(bien || {}) }; return Math.abs(bt(a, v) - bt(b, v)) < 1e-6; }));
const cotSo = (id) => chu(id).map((r) => so(r[1]));
const diemO = (x) => x.match(/\((.+); (.+)\)/).slice(1).map((n) => so(n));

test('đại số: đa thức, hằng đẳng thức, lập phương, tính lại', () => {
  const m = Object.fromEntries(chu('m8-pl-terms-tt7')); assert.ok(!bangNhau(m.A + ' + ' + m.C, '−2x³y')); hop('m8-pl-terms-tt7', false);
  assert.ok(bangNhau('5x²y² − 2x³ + y − 5x²y²', '−2x³ + y')); hop('m8-pl-degree-tt7', true); assert.match(o('m8-pl-degree-tt8')[2], /^Thu gọn/); hop('m8-pl-degree-tt8', false);
  bang(bt('x² − 3xy + y²', { x: 2, y: -1 }), 11); assert.ok(bt('x² − 3xy + y²', { x: 1, y: 1 }) < 0); hop('m8-pl-value-tt7', true);
  assert.ok(bangNhau('6x³ − 4x² + 3x − 6x³ + 4x²', '3x')); say('m8-pl-value-tt8', /3 · 19/);
  const p = o('m8-po-addsub-tt7'), dung = '(5x² − 3x + 2) − (2x² − 4x − 1)'; assert.ok(bangNhau(p[0], p[2]) && bangNhau(p[1], p[2]) && !bangNhau(dung, p[2]) && bangNhau(dung, '3x² + x + 3')); bang(bt(dung, { x: 1 }), 7); bang(bt(p[2], { x: 1 }), -3); hop('m8-po-addsub-tt7', false);
  assert.ok(bangNhau('−(x² − 5x + 2)', '−x² + 5x − 2')); assert.ok(bangNhau('(2x + 3)(x² − x + 2)', '2x³ + x² + x + 6')); hop('m8-po-mul-tt7', true);
  const g = chu('m8-po-mul-tt8'); assert.equal(g[1][1], '?'); assert.ok(bangNhau('(3x − 2)(x + 4)', [g[0][1], g[0][2], '(−2x)', '(' + g[1][2] + ')'].join(' + '))); say('m8-po-mul-tt8', /^Điền −2x.*10x/);
  assert.deepEqual(chu('m8-po-div-tt7').filter((r) => bangNhau('4x²(' + r[1] + ')', '12x⁴ − 8x³ + 4x²')).map((r) => r[0]), ['Bình']); say('m8-po-div-tt7', /^Bình/);
  assert.deepEqual(chu('m8-id-square-tt7').filter((r) => !bangNhau(r[1], '(2x + 3)²')).map((r) => r[0]), ['Bình']); say('m8-id-square-tt7', /^Bình/);
  assert.deepEqual(byId['m8-id-square-tt8'].options.filter((x) => gt(x.text.vi.replace(/(\d+)²/g, '($1 · $1)')) === 199 * 199).length, 1); bang(bt(right(byId['m8-id-square-tt8']).text.vi, {}), 199 ** 2);
  assert.equal(62 * 58, 3596); hop('m8-id-diff-tt7', false); near(7.6 ** 2 - 2.4 ** 2, 52, 'hai hình vuông', 1e-9); say('m8-id-diff-tt8', /^Nhân tổng/);
  assert.equal(D('m8-id-apply-tt7').dong.join('').split('#').length - 1, 7 * 3); hop('m8-id-apply-tt7', true); assert.ok(bangNhau('(x + 7)² − (x² + 49)', '14x'));
  assert.ok(bangNhau('(x − 3)³', 'x³ − 9x² + 27x − 27')); assert.equal(bt('x³ − 27', { x: 3 }), 0); hop('m8-cb-binom-tt7', true); bang(bt(right(byId['m8-cb-binom-tt8']).text.vi, {}), 29 ** 3);
  const [k2, k3, k5] = cotSo('m8-cb-sumdiff-tt7'); assert.deepEqual([k2, k3, k5], [2 ** 3, 3 ** 3, 5 ** 3]); assert.ok(k2 + k3 < k5); hop('m8-cb-sumdiff-tt7', false); assert.ok(bangNhau('(x − 4)(x² + 4x + 16)', 'x³ − 64'));
  assert.equal(4 ** 3 - 3 ** 3, 37); hop('m8-cb-apply-tt7', false); assert.ok(bangNhau('a³ − b³', '(a − b)(a² + ab + b²)')); say('m8-cb-apply-tt8', /\(a − b\)\(a² \+ ab \+ b²\)/);
});

test('đại số: phân tích nhân tử, phân thức, phương trình, tính lại', () => {
  const [de, bai] = chu('m8-fc-common-tt7').map((r) => r[1]); assert.ok(bangNhau(de, bai) && bangNhau(de, '3a²(2a − 3b)')); hop('m8-fc-common-tt7', false); assert.ok(bangNhau('4x(x − 7) + 9(7 − x)', '4x(x − 7) − 9(x − 7)'));
  assert.ok(bangNhau('a² − ab + 5a − 5b', '(a − b)(a + 5)')); hop('m8-fc-group-tt7', true);
  const n = o('m8-fc-group-tt8'); [n[0].replace('Nhóm ', ''), n[1].replace('Viết ', '')].forEach((e) => assert.ok(bangNhau(e, 'x² − 9y² − 4x + 4'), e));
  assert.equal(chu('m8-fc-apply-tt7')[0][1], 'x(x−4)=6(x−4)'); [4, 6].forEach((x) => bang(x * (x - 4), 6 * (x - 4))); assert.equal(83 * 47 + 83 * 53 - 17 * 100, 6600);
  const [P, Q, R, T] = chu('m8-fa-cond-tt7').map((r) => r[1].match(/\/\((.+)\)$/)[1]); assert.ok(bt(P, { x: 5 }) === 0 && bt(R, { x: 3 }) === 0 && bt(T, { x: -2 }) === 0); THU.forEach((x) => assert.ok(bt(Q, { x }) >= 9)); hop('m8-fa-cond-tt7', true);
  assert.equal(bt('x − 3', { x: 3 }), 0); say('m8-fa-cond-tt8', /^Mẫu x − 3.*chưa rút gọn/); assert.notEqual(7 / 4, 2); hop('m8-fa-equal-tt7', false); assert.ok(bangNhau('(x² − 49)/(2x − 14)', '(x + 7)/2'));
  const c = D('m8-fa-apply-tt7').cot; c.forEach((x) => assert.equal(so(x.nhan.vi) * x.so, 480)); hop('m8-fa-apply-tt7', true); assert.equal(c[2].so - c[3].so, 10);
  const f = chu('m8-fo-addsub-tt7').map((r) => r[1]); assert.ok(bangNhau(f[2], '(' + f[1] + ')/(x − 3)') && !bangNhau(f[2], '4x/(x − 3) − (3x − 5)/(x − 3)')); hop('m8-fo-addsub-tt7', false);
  bang((3 + 2) / 5 / ((3 + 2) / 10), 2); hop('m8-fo-muldiv-tt7', false); [1, 2, 5].forEach((x) => { assert.ok(1 / (2 * x + 3) < 1 / x); bang(1 / x + 1 / (x + 3), (2 * x + 3) / (x * (x + 3))); }); hop('m8-fo-apply-tt7', false);
  assert.deepEqual(chu('m8-le-form-tt7').map((r) => r[1]), ['0 · x + 7 = 0', '5 − 4x = 0', 'x² − 3x = 0', '2/x + 1 = 0']); hop('m8-le-form-tt7', true);
  const [tr, ph] = chu('m8-le-solve-tt7')[0][1].split(' = '), x0 = so(chu('m8-le-solve-tt7')[2][1]); bang(bt(tr, { x: x0 }), 5.5); bang(bt(ph, { x: x0 }), 15.5); bang(bt(tr, { x: 4 }), bt(ph, { x: 4 })); hop('m8-le-solve-tt7', false);
  D('m8-le-apply-tt7').cot.forEach((x) => assert.equal(150 + 150 * so(x.nhan.vi), x.so)); assert.equal(150 + 7 * 171, 1347); hop('m8-le-apply-tt7', false); assert.equal((260 - 80) / 15, 12);
  assert.deepEqual(chu('m8-wp-setup-tt7').map((r) => r[1]), ['x', 'x + 45', '14(x + 45)']); hop('m8-wp-setup-tt7', false); assert.equal(sum(tranh('m8-wp-solve-tt7')) * 3, 210); hop('m8-wp-solve-tt7', true); assert.equal((45 + 40) * 2, 170); say('m8-wp-solve-tt8', /45t \+ 40t bằng 170/);
  const sach = so(chu('m8-wp-check-tt7')[2][1]); assert.equal(sach + sach + 6, 39); assert.ok(!Number.isInteger(sach)); hop('m8-wp-check-tt7', false);
});

test('đại số: hàm số và đồ thị, tính lại', () => {
  const h = chu('m8-fg-func-tt7').map((r) => r.map(so)); assert.equal(new Set(h.map((r) => r[0])).size, h.length); h.forEach(([x, y]) => assert.equal(y, x * x + 1)); hop('m8-fg-func-tt7', true);
  assert.equal(diemO(chu('m8-fg-coords-tt7')[1][1])[0], 0); hop('m8-fg-coords-tt7', false); assert.equal((-2) ** 2 + 3, 7);
  assert.equal(buoc(bar('m8-fg-apply-tt7'))[2], 0); hop('m8-fg-apply-tt7', true); assert.match(chu('m8-lf-form-tt7')[1][1], /3\/x/); hop('m8-lf-form-tt7', false); assert.ok(bangNhau('(6 − 4x)/2', '−2x + 3'));
  o('m8-lf-graph-tt7').slice(0, 2).forEach((e) => { const [x, y] = diemO(e.match(/\([^)]*\)/)[0]); assert.equal(bt('−3x + 6', { x }), y); }); hop('m8-lf-graph-tt7', true);
  D('m8-lf-apply-tt7').cot.forEach((x) => assert.equal(20 + 5 * so(x.nhan.vi), x.so)); assert.ok(D('m8-lf-apply-tt7').cot.every((x) => so(x.nhan.vi) < 6)); hop('m8-lf-apply-tt7', true);
  const [A, B] = chu('m8-sl-calc-tt7').map((r) => diemO(r[1])); assert.equal((B[1] - A[1]) / (B[0] - A[0]), 2); hop('m8-sl-calc-tt7', false); say('m8-sl-calc-tt7', /2$/); assert.equal((9 - 1) / (2 - -2), 2);
  const d = chu('m8-sl-lines-tt7').map((r) => { const e = r[1].replace('y = ', ''), b = bt(e, { x: 0 }); return [bt(e, { x: 1 }) - b, b]; }); assert.ok(d[0][0] === d[2][0] && d[0][1] !== d[2][1]); assert.deepEqual(d[0], d[3]); hop('m8-sl-lines-tt7', true);
  const p = bar('m8-sl-apply-tt7'); assert.deepEqual([(p[1] - p[0]) / 2, (p[3] - p[2]) / 2], [-10, -20]); hop('m8-sl-apply-tt7', true);
});

test('hình học: tứ giác, Thalès, đồng dạng, hình chóp, tính lại', () => {
  assert.ok(360 - sum(cotSo('m8-qu-angles-tt7')) > 180); hop('m8-qu-angles-tt7', true); const q = chu('m8-qu-isotrap-tt7'); assert.equal(q[1][1], q[2][1]); hop('m8-qu-isotrap-tt7', true);
  assert.notEqual(sum(cotSo('m8-pa-props-tt7')), 180); hop('m8-pa-props-tt7', false); say('m8-pa-props-tt8', /^Nhân đôi đoạn MO/); hop('m8-pa-signs-tt7', false);
  const r2 = chu('m8-rr-rect-tt7'); assert.equal(r2[0][1], r2[1][1]); assert.equal(r2[2][1], 'Chưa đo'); hop('m8-rr-rect-tt7', false); const t = chu('m8-rr-rhsq-tt7'); assert.equal(t[1][1], t[2][1]); hop('m8-rr-rhsq-tt7', true);
  const [qr, gq] = cotSo('m8-hm-forward-tt7'); assert.deepEqual([qr / 2, 2 * gq], [19, 64]); hop('m8-hm-forward-tt7', true); const [ik, hn] = cotSo('m8-hm-converse-tt7'); assert.notEqual(hn, ik / 2); hop('m8-hm-converse-tt7', true); say('m8-hm-converse-tt8', /nửa BC$/);
  const [pm, mq, pn] = cotSo('m8-th-direct-tt7'); bang(pm / mq, pn / 15); hop('m8-th-direct-tt7', true); const [he, ek, hf, fm] = cotSo('m8-th-converse-tt7'); assert.notEqual(he / ek, hf / fm); say('m8-th-converse-tt7', /không song song/);
  const [ef, e] = cotSo('m8-ml-props-tt7'); assert.deepEqual([ef / 2, e], [23, 68]); hop('m8-ml-props-tt7', false); const [oe, of, mn] = cotSo('m8-ml-use-tt7'); assert.equal(2 * mn, 74); assert.ok(oe + of > 74 && 74 > oe - of); hop('m8-ml-use-tt7', true);
  const [a1, a2, nk] = cotSo('m8-ab-ratio-tt7'); bang(nk / 15, a1 / a2); hop('m8-ab-ratio-tt7', true); const [f1, f2] = cotSo('m8-ab-reason-tt7'); assert.ok(f1 < f2 && f1 + 24 > f2); hop('m8-ab-reason-tt7', false);
  const g = chu('m8-sm-cases-tt7').map((x) => { const [a, b] = x.slice(1).map(so); return [a, b, 180 - a - b].sort((u, v) => u - v); }); assert.deepEqual(g[0], g[1]); hop('m8-sm-cases-tt7', true); assert.equal(7 * 4 * 4, 112); assert.match(o('m8-sm-ratio-tt7')[2], /28 cm²/); hop('m8-sm-ratio-tt7', false);
  const [mnv, mpv] = cotSo('m8-py-theorem-tt7'); assert.equal(Math.hypot(mnv, mpv), 41); hop('m8-py-theorem-tt7', false); const [g1, g2, g3] = cotSo('m8-py-apply-tt7'); assert.equal(g1 ** 2 + g2 ** 2, g3 ** 2); hop('m8-py-apply-tt7', true);
  const [b1, b2] = cotSo('m8-sr-right-tt7'); bang(2 * b2 / b1, 8); hop('m8-sr-right-tt7', false); const l = D('m8-sr-figures-tt7').dong.filter((x) => x.includes('#')); assert.deepEqual([l.length, l[0].split('#').length - 1], [2, 4]); assert.notEqual(2 / 4, 4 / 6); hop('m8-sr-figures-tt7', false);
  const [da, ch] = cotSo('m8-pm-area-tt7'); assert.equal(Math.hypot(da / 2, ch), 10); hop('m8-pm-area-tt7', false); const [lt, hc] = bar('m8-pm-volume-tt7'); assert.equal(lt, 3 * hc); hop('m8-pm-volume-tt7', true);
  const [cd, cb] = cotSo('m8-tp-net-tt7'); assert.equal(Math.sqrt(cb ** 2 - (cd / 2) ** 2), 15); hop('m8-tp-net-tt7', false); const [sd, cc, v] = cotSo('m8-tp-measure-tt7'); assert.equal(sd * cc, v); hop('m8-tp-measure-tt7', false);
});

test('dữ liệu, xác suất, lãi kép, tính lại', () => {
  assert.deepEqual(tranh('m8-dc-collect-tt7'), [24, 6, 2]); hop('m8-dc-collect-tt7', false); const s = bar('m8-dc-chart-tt7'); assert.ok(s[3] > sum(s) / 3 && s[3] < sum(s) / 2); hop('m8-dc-chart-tt7', true);
  const c = bar('m8-pr-classic-tt7'); assert.equal(c[1] / sum(c), 1 / 2); hop('m8-pr-classic-tt7', false); assert.deepEqual(chu('m8-pr-experiment-tt7').map((x) => so(x[1]) / so(x[2])), [0.6, 0.8]); hop('m8-pr-experiment-tt7', false);
  assert.equal([...Array(20)].filter((_, i) => (i + 1) % 4 === 0).length, 5); const m = bar('m8-cc-read-tt7'); assert.equal(m[2], 280); assert.equal(Math.max(...m), 350); hop('m8-cc-read-tt7', true); hop('m8-cc-decide-tt7', false);
  const [, lai, ki, nam] = cotSo('m8-ci-formula-tt7'); assert.deepEqual([lai / (12 / ki), nam * (12 / ki)], [4, 6]); hop('m8-ci-formula-tt7', true);
  const n = cotSo('m8-ci-growth-tt7'); n.slice(1).forEach((x, i) => near(x / n[i], 1.2, 'tỉ lệ', 1e-9)); say('m8-ci-growth-tt7', /20%/); say('m8-ci-growth-tt8', /0,85⁴/);
});

const KHAC = ['m8-id-square-tt7', 'm8-po-div-tt7', 'm8-th-converse-tt7', 'm8-ci-growth-tt7'];
test('câu xét lời: đúng và sai chia gần đều', () => {
  const T = QS.filter((q) => /-tt7$/.test(q.id) && !KHAC.includes(q.id)).map((q) => right(q).text.vi); T.forEach((s) => assert.ok(YES.test(s) !== NO.test(s), s));
  const d = T.filter((s) => YES.test(s)).length; assert.ok(d >= 26 && d <= 38, String(d));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20 || /[₀-₉⁺⁻]/.test(JSON.stringify(h))), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
  });
  assert.deepEqual(dem, { bang: 42, cot: 9, day: 8, luoi: 2, tranh: 2 });
});
