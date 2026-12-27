/* Bộ luyện Toán 8 ghép hai bài (drills/toan8-ket-hop-1.js, toan8-ket-hop-2.js): 36 + 32 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan8-ket-hop-1.js', 'drills/toan8-ket-hop-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan8KetHop1Drills, ...KL.toan8KetHop2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 68 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 136); assert.equal(new Set(QS.map((q) => q.id)).size, 136);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 68);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-kh-[a-z-]+$/); assert.match(s.title.vi, /^Toán 8 · Ghép hai bài: /); assert.match(s.title.en, /^Maths 8 · Two lessons in one: /);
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
  at.forEach((n) => assert.ok(n >= 28 && n <= 40, at.join()));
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
const so = (id) => D(id).diem.map((d) => d.so);
const dem1 = (id, dat) => assert.equal(nums(right(byId[id]).text.vi)[0], D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat).length, id);
const buoc = (o) => Object.entries(o).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });

/** Đọc "3/4", "65%", "0,72", "5/6 km" thành số. */
const ps = (c) => { const v = String(c.vi || c).replace(',', '.'), m = v.match(/^(\d+)\/(\d+)/); return m ? m[1] / m[2] : v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v); };
/** Nghiệm nguyên hoặc thập phân một chữ số của f(x) = 0 trong khoảng −60…220, bỏ các giá trị làm biểu thức không xác định. */
const nghiem = (f) => { const r = []; for (let k = -600; k <= 2200; k++) { const v = f(k / 10); if (Number.isFinite(v) && Math.abs(v) < 1e-7) r.push(k / 10); } return r; };
const x1 = (id, f) => { const r = nghiem(f); assert.equal(r.length, 1, id + ' ' + r); kq({ [id]: r[0] }); };
/** Tính một biểu thức viết như trong hình tại x, y. */
const ev = (s, x, y) => new Function('x', 'y', 'return ' + s.replace(/−/g, '-').replace(/²/g, '**2').replace(/³/g, '**3').replace(/·/g, '*').replace(/,/g, '.').replace(/ /g, '').replace(/(\d)(?=[xy(])/g, '$1*').replace(/([xy])(?=[xy(])/g, '$1*').replace(/\)(?=[xy(\d])/g, ')*'))(x, y);
const bt = (s) => (x, y) => ev(s.replace(/^y = /, ''), x, y);
const cung = (f, g, xs) => (xs || [2, 5, 7, 11]).every((x) => Math.abs(f(x, x + 1) - g(x, x + 1)) < 1e-7);
/** Đúng một phương án là biểu thức đạt điều kiện, và đó là đáp án. */
const chon = (id, dat) => byId[id].options.forEach((o) => assert.equal(dat(bt(o.text.vi), o.text.vi), !!o.correct, id + ' ' + o.text.vi));
const h2 = (a, b) => Math.hypot(a, b);

test('đại số: tính lại đáp số', () => {
  const [P, Q] = D('m8-pl-terms-tt5').hang.map((r) => bt(r[1])), hx = (f) => (f(1, 1) - f(1, -1) - f(-1, 1) + f(-1, -1)) / 4;
  const A = bt(D('m8-pl-value-tt5').hang[0][1]), xA = nghiem((x) => ev('2x − 7', x) - 5)[0], [a, b] = D('m8-po-div-tt5').hang.map((r) => bt(r[1])), K = bt(D('m8-fc-group-tt5').hang[0][1]);
  const quang = (id) => D(id).duong.map((d) => sum(d.chang.map((c) => nums(c)[0])));
  kq({ 'm8-pl-terms-tt5': hx((x, y) => P(x, y) - Q(x, y)), 'm8-pl-value-tt5': A(xA, 4), 'm8-po-div-tt5': a(3, 2) / b(3, 2), 'm8-fc-group-tt5': K(12, 7), 'm8-cb-binom-tt5': 6 ** 3 - 4 ** 3 - 6 * 16, 'm8-cb-sumdiff-tt5': 35 / 5, 'm8-fc-common-tt5': (6 * 81 - 108) / 21, 'm8-fc-apply-tt5': (10 + 20 ** 2) / 2,
    'm8-fa-equal-tt5': (3 / -2) * (1 - 9), 'm8-fo-muldiv-tt5': (40 / 8) * (8 / 4), 'm8-fg-func-tt5': 49 - 25, 'm8-lf-apply-tt5': (104 - 32) / 1.8, 'm8-sl-calc-tt5': (13 - 4) / 3 });
  // bậc của M: ba điểm x lớn, M/x² tiến tới hằng số khác 0
  const M = (x) => 2 * x * (3 * x * x - x + 5) - 6 * x ** 3; assert.ok(Math.abs(M(1e4) / 1e8 + 2) < 0.01); kq({ 'm8-pl-degree-tt5': 2 });
  x1('m8-id-square-tt5', (x) => (x + 3) ** 2 - (x - 1) ** 2 - 40); x1('m8-id-diff-tt5', (x) => (x * x - 16) / (x - 4) - 11); x1('m8-id-apply-tt5', (x) => (x + 3) ** 2 - x * x - 39); x1('m8-po-addsub-tt5', (x) => 4 * x - 3 - (2 * x + 7) - 6); x1('m8-po-mul-tt5', (x) => (x + 5) * (x - 2) - x * x - 11);
  x1('m8-cb-apply-tt5', (x) => D('m8-cb-apply-tt5').dai ** 3 - 4 ** 3 + 2 * x - 180); x1('m8-fa-cond-tt5', (x) => 2 * (x - 1) + 6); x1('m8-fa-apply-tt5', (x) => (x * x + 4 * x + 4) / (x + 2) - 20); x1('m8-fo-addsub-tt5', (x) => 7 / (x - 1) - 4 / (x - 1) - 1); x1('m8-le-form-tt5', (x) => 2 * x * x + 5 * x - 3 - (2 * x * x + 2 * x - 9)); x1('m8-le-solve-tt5', (x) => (x + 2) / 2 + (x - 1) / 3 - 4);
  const g = D('m8-le-apply-tt5').hang.map((r) => [n0(r[1]), n0(r[2])]); x1('m8-le-apply-tt5', (x) => g[0][0] + g[0][1] * x - g[1][0] - g[1][1] * x);
  x1('m8-wp-setup-tt5', (x) => 50 * (x - 2) - 40 * x - 20); x1('m8-wp-solve-tt5', (x) => 1.5 * (x + x + 10) - quang('m8-wp-solve-tt5')[0]); x1('m8-fo-apply-tt5', (x) => (x > 2 ? quang('m8-fo-apply-tt5')[0] / (x + 2) - 2 : 1));
  assert.deepEqual(nghiem((x) => x * (x + 4) - 3 * (x + 4)).filter((x) => x > 0), [3]); kq({ 'm8-wp-check-tt5': 3 });
  x1('m8-fg-coords-tt5', (m) => 2 * m - 1 - 5); x1('m8-lf-form-tt5', (m) => (m - 3) + 2 * m - 9); x1('m8-sl-lines-tt5', (m) => 2 * m - 1 - 5);
  const t = bar('m8-le-apply-tt6'), nd = so('m8-fg-func-tt6'), nuoc = so('m8-fg-apply-tt5'), xe = bar('m8-sl-apply-tt5'); [t, nd, nuoc, xe].forEach((v) => v.slice(2).forEach((y, i) => assert.equal(y - v[i + 1], v[1] - v[0])));
  kq({ 'm8-le-apply-tt6': 1 + (270 - t[0]) / (t[1] - t[0]), 'm8-fg-func-tt6': nd[0] + (nd[1] - nd[0]) / 2 * 7, 'm8-fg-apply-tt5': nuoc[1] - nuoc[0], 'm8-sl-apply-tt5': xe[1] - xe[0] });
  assert.equal(right(byId['m8-lf-graph-tt5']).text.vi, '(2; 0)'); assert.equal(3 * 2 - 6, 0);
  // câu chọn tuyến: cả đi lẫn về trong đúng 1 giờ, không quá 25 km/h
  const ds = quang('m8-wp-check-tt6'); byId['m8-wp-check-tt6'].options.forEach((o) => { const [, k, v] = o.text.vi.match(/Tuyến ([AB]).*?(\d+) km\/h/); assert.equal(2 * ds['AB'.indexOf(k)] === +v && +v <= 25, !!o.correct, o.text.vi); });
});

test('đại số: bảng có đúng một dòng đạt, đúng một biểu thức đạt', () => {
  const dong = (r) => ({ 1: n0(r[1]), 2: n0(r[2]) });
  mot('m8-pl-value-tt6', (r) => { const v = dong(r); return v[2] === 2 * v[1] - 1 && v[1] ** 2 - v[2] === 1; }); mot('m8-id-apply-tt6', (r) => { const v = dong(r); return 4 * v[1] === 40 && v[1] ** 2 - v[2] ** 2 === 36; });
  mot('m8-cb-apply-tt6', (r) => { const v = dong(r); return v[2] === v[1] ** 3 + 8 && v[2] / (v[1] + 2) === 12; }); mot('m8-fa-equal-tt6', (r) => cung(bt(r[1]), bt(r[2]))); mot('m8-fa-apply-tt6', (r) => { const v = dong(r); return v[1] !== 1 && (v[1] ** 2 - 1) / (v[1] - 1) === v[2]; });
  mot('m8-le-form-tt6', (r) => { const f = bt(r[1].replace(' = 0', '')); return f(3) === 0 && Math.abs(f(4) - 2 * f(3) + f(2)) < 1e-9 && f(4) !== f(3); }); mot('m8-fg-coords-tt6', (r) => { const v = dong(r); return v[1] < 0 && v[2] > 0 && v[2] === -2 * v[1] + 1; });
  mot('m8-lf-form-tt6', (r) => { const f = bt(r[1]); return f(0) === 5 && f(2) - f(1) === f(1) - f(0) && f(1) !== f(0); }); mot('m8-sl-calc-tt6', (r) => { const [p, q] = [nums(r[1]), nums(r[2])]; return p[0] === 0 && p[1] === 1 && (q[1] - p[1]) / (q[0] - p[0]) === 2; });
  const bac3 = (f) => f(3) - 3 * f(2) + 3 * f(1) - f(0), bac2 = (f) => f(2) - 2 * f(1) + f(0);
  chon('m8-pl-degree-tt6', (f) => Math.abs(bac3(f)) < 1e-9 && Math.abs(bac2(f)) > 1e-9); chon('m8-cb-sumdiff-tt6', (f) => cung(f, (x) => (x ** 3 - 27) / (x - 3)) && f(2) === 19);
  chon('m8-po-div-tt6', (f) => [[2, 5], [3, 7]].every(([x, y]) => Math.abs((6 * x ** 3 * y - 9 * x * x * y * y) / f(x, y) - (2 * x - 3 * y)) < 1e-9)); chon('m8-fo-muldiv-tt6', (f) => [3, 5].every((x) => Math.abs((2 * x + 4) / x / f(x) - 2 / x) < 1e-9)); chon('m8-fc-apply-tt6', (f) => !Number.isFinite(f(0)) && !Number.isFinite(f(5)) && Number.isFinite(f(-5)));
  const so4 = D('m8-fg-apply-tt6').cot.map((c) => [nums(c.nhan)[0], c.so]); chon('m8-fg-apply-tt6', (f) => so4.every(([x, y]) => f(x) === y) && f(50) === 100); chon('m8-lf-graph-tt6', (f) => f(1) - f(0) === 2 && f(1) === 5);
  const kc = so('m8-lf-apply-tt6'); chon('m8-lf-apply-tt6', (f) => kc.every((y, x) => f(x) === y) && f(4) === 0); chon('m8-sl-lines-tt6', (f) => f(0) === -4 && f(1) - f(0) !== 3);
});

test('đại số: bước sai, câu đúng hay sai', () => {
  buoc({ 'm8-id-square-tt6': [1, /4x\+16/], 'm8-po-addsub-tt6': [2, /3x − 4/], 'm8-fc-common-tt6': [3, /x=2,5/], 'm8-fo-addsub-tt6': [1, /x\+2$/], 'm8-le-solve-tt6': [2, /x − 4 = 4/], 'm8-wp-solve-tt6': [3, /Hoa có 18/] });
  assert.ok(cung((x, y) => (2 * x + y) ** 2 - 3 * x * x + 2 * y * y, (x, y) => x * x + 4 * x * y + 3 * y * y)); say('m8-pl-terms-tt6', /^Đúng, .*x², 4xy và 3y²$/); say('m8-id-diff-tt6', /^Sai, .*x = −3$/); assert.ok(cung((x) => (x + 1) * (x + 3) - x * x, (x) => 4 * x + 3)); say('m8-po-mul-tt6', /^Đúng, .*4x \+ 3$/);
  assert.deepEqual(nghiem((x) => (x - 1) ** 3 - x ** 3 + 3 * x * x - 5), [2]); say('m8-cb-binom-tt6', /^Sai, .*x = 2$/); assert.ok(cung((x, y) => x * x - 4 * y * y + x + 2 * y, (x, y) => (x + 2 * y) * (x - 2 * y + 1))); say('m8-fc-group-tt6', /^Đúng/); say('m8-fa-cond-tt6', /^Sai, .*x = −2$/); assert.equal(12 / 6 + 18 / 6, 5); say('m8-fo-apply-tt6', /^Đúng/); say('m8-wp-setup-tt6', /^Sai, .*120\/x\)? \+ 4/); say('m8-sl-apply-tt6', /^Không bao giờ, vì/);
});

test('hình học: tính lại đáp số', () => {
  const c = (id) => D(id).canh, vuong = (id) => { const [ab, bc, ca] = c(id); assert.ok(Math.abs(h2(ab, ca) - bc) < 1e-9, id); return [ab, bc, ca]; };
  const pa = vuong('m8-py-apply-tt5'), sm = vuong('m8-sm-ratio-tt5'), sr = vuong('m8-sr-right-tt5'), td = vuong('m8-th-direct-tt6'), pg = vuong('m8-ab-ratio-tt5');
  kq({ 'm8-py-theorem-tt5': h2(15, 8) / 2, 'm8-py-apply-tt5': pa[0] / 2 * pa[2] / 2 / 2, 'm8-pm-area-tt5': 2 * 10 * h2(12, 5), 'm8-pm-volume-tt5': 900 * Math.sqrt(25 ** 2 - 15 ** 2) / 3, 'm8-tp-net-tt5': 3 * 18 * Math.sqrt(15 ** 2 - 9 ** 2) / 2, 'm8-tp-measure-tt5': 48 / 4 * 6 / 3, 'm8-tp-measure-tt6': 45 * 8 / 3 * 3 / 36,
    'm8-qu-angles-tt5': 360 - 90 - 105 - 95, 'm8-qu-isotrap-tt5': Math.sqrt(17 ** 2 - 8 ** 2), 'm8-pa-props-tt5': 35 * 8 / 20, 'm8-pa-props-tt6': 32 * 15 / 40, 'm8-pa-signs-tt5': 28 + 22, 'm8-rr-rect-tt5': h2(6, 8), 'm8-rr-rhsq-tt5': 30 ** 2, 'm8-rr-rhsq-tt6': 16 * 2 * Math.sqrt(17 ** 2 - 8 ** 2) / 2,
    'm8-ml-props-tt5': h2(28, 96) / 2, 'm8-ml-use-tt5': 2 * h2(30, 16), 'm8-hm-forward-tt5': h2(12, 16) / 2, 'm8-hm-converse-tt5': Math.sqrt(52 ** 2 - 20 ** 2), 'm8-th-direct-tt5': 40 * 6 / 10, 'm8-th-direct-tt6': td[1] * 9 / td[0], 'm8-th-converse-tt5': 180 - 65,
    'm8-ab-ratio-tt5': pg[2] * pg[0] / (pg[0] + pg[1]), 'm8-ab-ratio-tt6': 28 * 18 / 42, 'm8-ab-reason-tt5': 6 * 1.5, 'm8-sm-cases-tt5': 25 * 9 / 15, 'm8-sm-ratio-tt5': sm[1] * 4 / 3, 'm8-sm-ratio-tt6': 36 * 1.5, 'm8-sr-right-tt5': sr[1] * 24 / sr[2], 'm8-sr-figures-tt5': 2.5 * h2(6, 8) });
  assert.match(right(byId['m8-hm-forward-tt6']).text.vi, /^EF = 24 cm và góc F = 55°$/); assert.equal(2 * 9 * 4 / 3, 24);
});

test('hình học: bảng có đúng một dòng đạt, bước sai, câu đúng hay sai', () => {
  mot('m8-py-apply-tt6', (r) => h2(n0(r[1]) / 2, n0(r[2]) / 2) === 25 && n0(r[1]) * n0(r[2]) / 2 < 400); mot('m8-pm-volume-tt6', (r) => n0(r[1]) ** 2 / 2 === 50 && n0(r[1]) ** 2 / 2 * n0(r[2]) / 3 === 150); mot('m8-tp-net-tt6', (r) => n0(r[1]) / 2 === 9 && Math.sqrt(n0(r[2]) ** 2 - (n0(r[1]) / 2) ** 2) === 40);
  mot('m8-qu-isotrap-tt6', (r) => r[1] === r[2] && n0(r[1]) / 2 === 13); mot('m8-ml-use-tt6', (r) => r[1] === r[2] && n0(r[1]) + n0(r[2]) === 40); mot('m8-hm-converse-tt6', (r) => n0(r[2]) === n0(r[1]) / 2 && 90 - n0(r[3]) === 35); mot('m8-sr-figures-tt6', (r) => n0(r[1]) * 12 === n0(r[2]) * 9 && h2(n0(r[1]), n0(r[2])) === 25);
  const th = D('m8-pa-signs-tt6').hang.filter((r) => { const [a, b] = nums(r[1]), [e, f] = nums(r[2]); return a * f === b * e; }); assert.equal(th.length, 1); assert.equal(right(byId['m8-pa-signs-tt6']).text.vi, 'Trường hợp ' + nums(th[0][0])[0]);
  buoc({ 'm8-py-theorem-tt6': [2, /500/], 'm8-qu-angles-tt6': [2, /275/], 'm8-th-converse-tt6': [3, /= 10$/], 'm8-sr-right-tt6': [1, /AM:2/], 'm8-ci-formula-tt6': [1, /40·0,2/] });
  say('m8-pm-area-tt6', /^Đúng, .*384/); assert.equal(2 * 12 * 16, 384); say('m8-rr-rect-tt6', /^Sai/); assert.equal(h2(15, 8), 17); say('m8-ml-props-tt6', /^Đúng/); say('m8-ab-reason-tt6', /^Sai, .*phía B$/); say('m8-sm-cases-tt6', /^Sai/);
});

test('số liệu: tính lại đáp số', () => {
  const to = bar('m8-pr-classic-tt5'), tm = so('m8-dc-chart-tt6'), cay = bar('m8-dc-chart-tt5'), rac = so('m8-ci-growth-tt5'), mua = bar('m8-cc-read-tt5'), nd = so('m8-cc-decide-tt6'), von = sum(bar('m8-ci-formula-tt5')), sach = col('m8-dc-collect-tt5', 1);
  const tl = (id, v) => ['vi', 'en'].forEach((g) => near(ps(right(byId[id]).text[g]), v, id, 1e-9)); tl('m8-pr-classic-tt5', to[1] / sum(to)); tl('m8-dc-chart-tt6', tm[2] / sum(tm)); assert.equal(sum(sach), 80);
  assert.equal(cay[1] / cay[0], cay[2] / cay[1]); assert.equal(rac[1] / rac[0], rac[2] / rac[1]); assert.equal(sum(col('m8-cc-decide-tt5', 1)), 80);
  kq({ 'm8-pr-experiment-tt5': 50 * sum(col('m8-pr-experiment-tt5', 1)) / 120, 'm8-pr-experiment-tt6': 600 * D('m8-pr-experiment-tt6').phan.find((p) => p.nhan.vi === 'Sổ').so / 100, 'm8-dc-collect-tt5': 600 * sach[1] / 80, 'm8-dc-chart-tt5': cay[2] ** 2 / cay[1], 'm8-ci-growth-tt5': rac[2] ** 2 / rac[1], 'm8-cc-read-tt5': 360 * mua[2] / sum(mua), 'm8-ci-formula-tt5': Math.round(von * 1.05 ** 2 * 10) / 10, 'm8-cc-decide-tt5': 40 * col('m8-cc-decide-tt5', 1)[0] / 80 });
  assert.deepEqual(nums(right(byId['m8-ci-growth-tt6']).text.vi), [28.8, 43.2]); mot('m8-cc-read-tt6', (r) => n0(r[2]) > 120 && n0(r[2]) / n0(r[1]) === 1.25);
  const tamGiac = D('m8-pr-classic-tt6').hang.filter((r) => { const [a, b, c] = nums(r[1]); return h2(a, b) === c; }); assert.equal(tamGiac.length, 3); say('m8-pr-classic-tt6', /^Đúng, .*3 thẻ/);
  const mm = [95, 40, 55, 110], dat = nd.map((x, i) => x < sum(nd) / 4 && mm[i] < 60); assert.deepEqual(dat, [false, true, false, false]); say('m8-cc-decide-tt6', /^Tháng 2$/); say('m8-dc-collect-tt6', /^Cách 1$/);
});

test('bảng: ô đầu dòng có tên tiếng Anh trùng với phương án', () => {
  QS.filter((q) => q.data && q.data.loai === 'bang').forEach((q) => q.data.hang.forEach((r) => assert.doesNotMatch(String(r[0].en || r[0]), /Mẫu|Hình|Dòng|Thẻ|TH |Cặp|Tứ giác|Trạm/, q.id)));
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
  assert.deepEqual(dem, { bang: 30, day: 11, hop: 1, duong: 3, cot: 7, gap: 6, 'tam-giac': 5, quat: 1 });
});
