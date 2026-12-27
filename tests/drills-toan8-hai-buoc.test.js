/* Bộ luyện Toán 8 hai bước (drills/toan8-hai-buoc-1.js, -2.js): 36 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan8-hai-buoc-1.js', 'drills/toan8-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan8HaiBuoc1Drills, ...KL.toan8HaiBuoc2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 36 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 72); assert.equal(new Set(QS.map((q) => q.id)).size, 72);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 36);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 8 · /); assert.match(s.title.en, /^Maths 8 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']);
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
  at.forEach((n) => assert.ok(n >= 12 && n <= 24, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Biểu thức viết trong câu ("2x² − 6x + 9", "(x − 1)/x") đổi ra giá trị tại các biến đã cho. */
const ev = (s, v) => {
  const js = String(s.vi || s).replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/,/g, '.').replace(/\s/g, '').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/(^|\()-/g, '$10-').replace(/([\da-z)])(?=[a-z(])/g, '$1*').replace(/\^/g, '**');
  assert.match(js, /^[\d.a-z()+*/-]+$/, s);
  return Function(...Object.keys(v), 'return ' + js)(...Object.values(v));
};
const eq = (a, b) => Math.abs(a - b) < 1e-7;
const XS = [-7.5, -2.3, 1.7, 4.1, 11];
const same = (f, g) => XS.every((x) => { const v = { x, y: 1.3 - x / 2, a: x, n: x }; const p = typeof f === 'string' ? ev(f, v) : f(v), q = typeof g === 'string' ? ev(g, v) : g(v); return eq(p / (1 + Math.abs(q)), q / (1 + Math.abs(q))); });
/** Bậc theo một biến khi thay mọi biến bằng t (đếm bằng tỉ số tăng). */
const bac = (s) => { const at = (t) => ev(s, { x: t, y: 1.7 * t }); return Math.round(Math.log2(Math.abs(at(2e4) / at(1e4)))); };
const nums = (c) => (String(c.vi || c).replace(/x²|x³/g, 'x').match(/[−-]?\d+(?:[.,]\d+)?/g) || []).map((x) => +x.replace('−', '-').replace(',', '.'));
const D = (id) => byId['m8-' + id].data;
const Q = (id) => byId['m8-' + id];
const dung = (id) => right(Q(id)).text;
/** Thử f trên cả bốn phương án: chỉ phương án đúng đạt. */
const thu = (id, f) => ['vi', 'en'].forEach((g) => Q(id).options.forEach((o) => assert.equal(!!f(o.text[g], nums(o.text[g])[0]), !!o.correct, id + ' ' + o.text[g])));
/** Đúng một hàng của bảng đạt, và đó là đáp án. */
const hang = (id, f) => { const ok = D(id).hang.map((r) => r.map((c) => c.vi || c)).filter((r) => f(...r.slice(1))); assert.equal(ok.length, 1, id + ' ' + JSON.stringify(ok)); assert.ok(dung(id).vi.endsWith(ok[0][0].split(' ').pop()), id); };
const o = (id) => D(id).o.map((x) => x.vi);
const say = (id, re) => assert.match(dung(id).vi, re, id);
const cap = (s) => nums(s);

test('đa thức và hằng đẳng thức: tính lại', () => {
  thu('pl-terms-tt3', (t, k) => k - 3 === 5 && /x²y$/.test(t));
  hang('pl-terms-tt4', (a, b) => same((v) => ev(a, v) + ev(b, v), '2x²y'));
  thu('pl-degree-tt3', (t, n) => Math.max(n + 2, 4) === 6);
  assert.equal(bac('x³ + x') + bac('-x³ + 2'), 6); assert.ok(same((v) => ev('x³ + x', v) + ev('−x³ + 2', v), 'x + 2')); say('pl-degree-tt4', /^Sai, vì các hạng tử bậc 3 có thể triệt tiêu/);
  thu('pl-value-tt3', (t, k) => ev('2x² − x·y + k', { x: 3, y: -2, k }) === 30);
  const gia = D('pl-value-tt4').hang.map((r) => ev(r[1], { x: 3 })); hang('pl-value-tt4', (e) => ev(e, { x: 3 }) === Math.min(...gia)); assert.equal(new Set(gia).size, 4);
  thu('id-square-tt3', (t, k) => same((v) => (v.x + k) ** 2, 'x² + 14x + 49'));
  const hieu = (e) => { const c = ev(e, { x: 0 }), b = (ev(e, { x: 1 }) - ev(e, { x: -1 })) / 2; return b < 0 && b * b === 4 * c; };
  hang('id-square-tt4', (e) => hieu(e) && ev(e, { x: 3 }) === 0);
  thu('id-diff-tt3', (t, a) => a * a - 25 === 39);
  assert.match(Q('id-diff-tt4').prompt.vi, /x lớn hơn 9/); hang('id-diff-tt4', (d, r) => same((v) => v.x ** 2 - ev(d, v) * ev(r, v), '9'));
  D('id-diff-tt4').hang.forEach((r) => assert.ok(ev(r[2], { x: 9.1 }) > 0));
  const vien = D('id-apply-tt3').dong.join('').split('#').length - 1; assert.equal(vien, 20); thu('id-apply-tt3', (t, x) => vien * x * x === 180);
  assert.ok(same('(x + 3)² − (x − 3)²', '12x')); say('id-apply-tt4', /^Đúng, vì hiệu thu gọn thành 12x/);
});

test('phép tính đa thức: tính lại', () => {
  const A = (v) => ev('5x² + x − 4', v) - ev('2x² − 3x + 1', v); thu('po-addsub-tt3', (t) => same((v) => A(v) - ev('2x² − 3x + 1', v), t));
  const hs2 = (f) => (f(1) + f(-1) - 2 * f(0)) / 2; hang('po-addsub-tt4', (p, q) => hs2((x) => ev(p, { x }) + ev(q, { x })) === 0 && hs2((x) => ev(p, { x }) - ev(q, { x })) !== 0);
  thu('po-mul-tt3', (t, c) => same((v) => (v.x + 4) * (v.x - c), 'x² − 2x − 24'));
  hang('po-mul-tt4', (e) => ev(e, { x: 0 }) === 12 && ev(e, { x: 1 }) < ev(e, { x: -1 }));
  thu('po-div-tt3', (t) => same((v) => ev(t, v) / (4 * v.x ** 2), '3x − 2'));
  /* Chia hết cho 3xy khi mỗi hạng tử có cả x và y; thương bậc 2 khi đa thức bậc 4. */
  hang('po-div-tt4', (e) => e.split(/[+−]/).every((h) => /x/.test(h) && /y/.test(h)) && bac(e) - 2 === 2);
});

test('lập phương, nhân tử, phân thức: tính lại', () => {
  thu('cb-binom-tt3', (t, m) => same((v) => (v.x - m) ** 3, 'x³ − 9x² + 27x − 27'));
  assert.ok(same('(x − 4)³', o('cb-binom-tt4')[1])); assert.ok(!same('(x − 4)³', o('cb-binom-tt4')[2])); say('cb-binom-tt4', /^Bước 3$/);
  thu('cb-sumdiff-tt3', (t, k) => same((v) => v.x ** 3 - k, '(x − 5)(x² + 5x + 25)'));
  D('cb-sumdiff-tt4').hang.forEach(([n, a, b]) => { assert.equal(+a, +n + 1); assert.equal(+b, n ** 3 + 1); }); for (let n = 2; n < 60; n++) assert.equal((n ** 3 + 1) % (n + 1), 0); assert.ok(same('n³ + 1', '(n + 1)(n² − n + 1)')); say('cb-sumdiff-tt4', /^Đúng, vì n³ \+ 1 = \(n \+ 1\)\(n² − n \+ 1\)$/);
  const canh = D('cb-apply-tt3'); assert.ok(canh.dai === canh.rong && canh.rong === canh.cao); thu('cb-apply-tt3', (t, k) => (canh.dai + k) ** 3 - canh.dai ** 3 === 91);
  assert.ok(same('(2a)³', '8a³')); say('cb-apply-tt4', /^Sai, .*gấp 8 lần$/);
  thu('fc-common-tt3', (t) => same((v) => ev(t, v) * ev('3x − 2y', v), '18x³y − 12x²y²'));
  for (let n = 0; n < 60; n++) assert.equal((n * n + n) % 2, 0); say('fc-common-tt4', /^Đúng, vì n² \+ n = n\(n \+ 1\)/);
  thu('fc-group-tt3', (t, k) => ev('2x² − 6x + 5x', { x: 3 }) + k === 0); assert.ok(!same('x² + 9', '(x + 3)²')); say('fc-group-tt4', /^Sai, vì \(x \+ 3\)²/);
  thu('fc-apply-tt3', (t, x) => x * (x + 6) + 9 === 121); [0, 7].forEach((x) => assert.equal(ev('x² − 7x', { x }), 0)); say('fc-apply-tt4', /^Đúng/);
  thu('fa-cond-tt3', (t, a) => 2 * 3 - a === 0); const xd = (e, x) => ev(e.slice(e.lastIndexOf('/') + 1), { x }) !== 0; hang('fa-cond-tt4', (e) => xd(e, 2) && !xd(e, -3));
  thu('fa-equal-tt3', (t) => same((v) => ev('x² − 9', v) / ev(t, v), '(x − 3)/(x + 3)')); hang('fa-equal-tt4', (a, b) => same(a, b));
  thu('fa-apply-tt3', (t) => same((v) => ev('3x² − 12', v) / ev(t, v), 'x − 2'));
  const [tu, mau, kq] = o('fa-apply-tt4').map((s) => s.replace(/^.*?(?=[(\d])/, '')); assert.ok(same(tu, 'x² − 16') && same(mau, '2x + 8') && same('(x² − 16)/(2x + 8)', kq)); say('fa-apply-tt4', /^Không sai bước nào$/);
});

test('phân thức, phương trình, bài toán: thử từng phương án', () => {
  thu('fo-addsub-tt3', (t) => same((v) => ev(t, v) + 4 / (v.x + 3), '(2x + 10)/(x + 3)')); hang('fo-addsub-tt4', (e) => same(e, '1/x − 1/(x + 2)'));
  thu('fo-muldiv-tt3', (t, a) => eq(a * (4 / 8), 40 / 8)); assert.ok(same('(x/3)/(x/5)', '5/3')); say('fo-muldiv-tt4', /5\/3$/);
  const c = D('fo-apply-tt3').duong[0].chang.map((x) => nums(x)[0]); thu('fo-apply-tt3', (t, v) => eq(c[0] / v + c[1] / (2 * v), 2));
  assert.ok(same('360/(x − 2) − 360/x', '720/(x(x − 2))')); assert.equal(720 / (10 * 8), 9); say('fo-apply-tt4', /^Sai, .*720/);
  thu('le-form-tt3', (t, k) => 2 * 4 + k === 5 * 4 - 7);
  const pt = (e, x) => { const [a, b] = e.split(' = '); return ev(a, { x }) - ev(b, { x }); };
  hang('le-form-tt4', (e) => pt(e, -2) === 0 && !/²/.test(e) && pt(e, 1) !== pt(e, 0)); thu('le-solve-tt3', (t, a) => (5 + a) / 3 - 1 === 2);
  hang('le-solve-tt4', (e) => { const k = pt(e, 1) - pt(e, 0), x = -pt(e, 0) / k; return Number.isInteger(x) && x > 4; });
  thu('le-apply-tt3', (t, x) => x / 2 - 20 === 45); assert.equal(120 + 15 * 6, 60 + 25 * 6); say('le-apply-tt4', /^Đúng, .*210/);
  assert.equal(12 * 6 + 8 * 8, 136); say('wp-setup-tt3', /loại dày$/); hang('wp-setup-tt4', (a, b) => same(a, '2(x + 4)') && same(b, '3(x − 4)'));
  thu('wp-solve-tt3', (t, x) => 12 * (5 + x) + 18 * x === 300);
  const b = o('wp-solve-tt4'); assert.ok(pt(b[0], 14) === 0 && pt(b[1], 14) === 0 && pt(b[2].split(' nên')[0], 14) !== 0); say('wp-solve-tt4', /^Bước 3$/);
  thu('wp-check-tt3', (t, g) => 360 - g === 270 && 360 * 0.25 === g); assert.ok(!Number.isInteger((50 - 7) / 2)); say('wp-check-tt4', /^Sai, .*không có cách chia/);
});

test('hàm số, đồ thị, hệ số góc: thử từng phương án', () => {
  thu('fg-func-tt3', (t, c) => 3 * 4 - c === 7);
  hang('fg-func-tt4', (...ps) => { const m = {}; let ok = true; ps.map(cap).forEach(([x, y]) => { if (x in m && m[x] !== y) ok = false; m[x] = y; }); return ok && m[2] === 6; });
  thu('fg-coords-tt3', (t) => { const [x, y] = cap(t); return x + 4 === 1 && y - 3 === -2; }); hang('fg-coords-tt4', (p) => cap(p)[0] > 0 && Math.abs(cap(p)[1]) === 3);
  const pin = D('fg-apply-tt3').diem.map((d) => d.so); pin.slice(1).forEach((p, i) => assert.equal(pin[i] - p, 15)); thu('fg-apply-tt3', (t, h) => 30 - 15 * (h - 12) === 0);
  assert.ok(3 * 3 - 2 === 7 && 3 + 4 === 7); say('fg-apply-tt4', /^Đúng/);
  thu('lf-form-tt3', (t, a) => 3 * a - 6 === 9); const y = (e, x) => ev(e.replace('y = ', ''), { x }), bn = (e) => y(e, 1) + y(e, -1) === 2 * y(e, 0), hs = (e) => y(e, 1) - y(e, 0);
  hang('lf-form-tt4', (e) => bn(e) && hs(e) < 0 && y(e, 0) === 4); thu('lf-graph-tt3', (t) => cap(t)[1] === 3 * cap(t)[0] + 2);
  hang('lf-graph-tt4', (a, b) => { const [p, q] = [cap(a), cap(b)]; return p[1] === 0 && q[0] === 0 && [p, q].every(([x, v]) => v === -2 * x + 8); });
  const g = D('lf-apply-tt3').cot.map((c) => c.so); assert.deepEqual(g, [28, 20, 12]); thu('lf-apply-tt3', (t, x) => g[0] - (g[0] - g[1]) / 2 * x === 0); assert.ok(35 < 2 * 25); say('lf-apply-tt4', /^Sai, vì khoản cố định/);
  const cao = D('sl-calc-tt3').diem.map((d) => d.so); cao.slice(1).forEach((p, i) => assert.equal(p - cao[i], 15)); thu('sl-calc-tt3', (t, x) => cao[0] + 15 * x === 110);
  assert.equal((1 - 5) / (3 - 1), -2); say('sl-calc-tt4', /^Đúng/); thu('sl-lines-tt3', (t, m) => 2 * m - 1 === 5);
  hang('sl-lines-tt4', (e) => hs(e) !== 2 && hs(e) < 0); thu('sl-apply-tt3', (t, b) => b + 2 * (40 - 76) / 3 === 76 && b + 5 * (40 - 76) / 3 === 40);
  assert.equal(90 - 6 * 10, 30); say('sl-apply-tt4', /^Không sai bước nào$/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
  });
  assert.deepEqual(dem, { bang: 19, luoi: 1, day: 5, hop: 1, duong: 1, gap: 2, cot: 1 });
});
