/* Bộ luyện Toán 8 hai bước (drills/toan8-hai-buoc-3.js, -4.js; hình học và số liệu): 32 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan8-hai-buoc-3.js', 'drills/toan8-hai-buoc-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan8HaiBuoc3Drills, ...KL.toan8HaiBuoc4Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 32 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 64); assert.equal(new Set(QS.map((q) => q.id)).size, 64);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 32);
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
  at.forEach((n) => assert.ok(n >= 10 && n <= 22, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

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

const eq = (a, b, e) => Math.abs(a - b) < (e || 1e-6);
const hyp = Math.hypot, leg = (c, a) => Math.sqrt(c * c - a * a);
/** Mọi số trong một hàng của bảng. */
const so = (r) => r.flatMap(nums);

test('Pythagore và hình chóp: tính lại', () => {
  thu('py-theorem-tt3', (t, a) => eq(hyp(a, a / 3 * 4), 20));
  assert.ok(eq(hyp(9, 12), 15)); say('py-theorem-tt4', /^Đúng, .*cạnh huyền tăng 3 lần$/);
  thu('py-apply-tt3', (t, d) => eq(32 + 24 - hyp(32, 24), d));
  assert.ok(eq(hyp(12, 35), 37)); say('py-apply-tt4', /^Bước 1$/);
  const xq = (a, d) => 2 * a * d; thu('pm-area-tt3', (t, d) => xq(4, d) === 28); hang('pm-area-tt4', (a, d) => xq(+a, +d) < 100 && +d > 5);
  thu('pm-volume-tt3', (t, h) => 49 * h / 3 === 147);
  const V = (a, h) => a * a * h / 3; assert.ok(eq(V(2 * 5, 7 / 2) / V(5, 7), 2)); say('pm-volume-tt4', /^Sai, .*gấp 2 lần/);
  thu('tp-net-tt3', (t, b) => 3 * 12 + 3 * b === 84); hang('tp-net-tt4', (a, b) => eq(leg(nums(b)[0], nums(a)[0] / 2), 15));
  thu('tp-measure-tt3', (t, S) => S * 15 / 3 === 180);
  assert.deepEqual(o('tp-measure-tt4').map((s) => nums(s).slice(-1)[0]), [3 * 8, 12, 3 * 8 * 11 / 2]); say('tp-measure-tt4', /^Không sai bước nào$/);
});

test('xác suất, biểu đồ, lãi kép: tính lại', () => {
  thu('pr-classic-tt3', (t, x) => eq((24 - x) / 24, 3 / 8)); hang('pr-classic-tt4', (d, t) => +d + +t <= 12 && d / (+d + +t) > 0.5);
  thu('pr-experiment-tt3', (t, n) => eq(27 / n, 0.15)); assert.ok(eq(12 / 40, 0.3)); say('pr-experiment-tt4', /^Sai, vì xác suất thực nghiệm chỉ giúp ước lượng/);
  thu('dc-collect-tt3', (t, n) => eq(n / 60, 240 / 800)); say('dc-collect-tt4', /^Cách 1$/); assert.match(D('dc-collect-tt4').hang[0][1].vi, /^Bốc thăm/);
  const p = D('dc-chart-tt3').phan; assert.equal(p.reduce((s, x) => s + x.so, 0), 100); assert.equal(p[0].nhan.vi, 'Xe đạp'); thu('dc-chart-tt3', (t, n) => eq(n * p[0].so / 100, 63));
  assert.equal((92 - 80) / (84 - 80), 3); assert.ok(92 / 84 < 1.1); say('dc-chart-tt4', /^Sai, vì trục đứng không bắt đầu từ 0/);
  thu('ci-formula-tt3', (t, P) => eq(P * 1.1 ** 2, 242)); assert.ok(300 * 1.03 ** 2 > 318.2); say('ci-formula-tt4', /^Bước 3$/);
  thu('ci-growth-tt3', (t, P) => eq(P * 0.9 ** 2, 32.4)); assert.ok(eq(1.05 ** 2, 1.1025)); say('ci-growth-tt4', /^Sai, .*10,25%$/);
  const mua = D('cc-read-tt3').cot.map((c) => c.so); assert.equal(mua.length, 5); thu('cc-read-tt3', (t, m) => (mua.reduce((a, b) => a + b, 0) + m) / 6 === 110); say('cc-read-tt4', /^Sai, vì mm và °C là hai đơn vị khác nhau/);
  thu('cc-decide-tt3', (t, n) => D('cc-decide-tt3').diem.filter((d) => d.so >= 20 && d.so <= 28).length === n); hang('cc-decide-tt4', (m, n) => +m < 60 && +n < 28);
});

test('tứ giác và trung điểm: tính lại', () => {
  thu('qu-angles-tt3', (t, c) => 84 + 96 + c + c / 2 === 360); assert.equal(36 * (1 + 2 + 3 + 4), 360); say('qu-angles-tt4', /^Bước 2$/);
  thu('qu-isotrap-tt3', (t, d) => 14 + d + 2 * 10 === 56);
  hang('qu-isotrap-tt4', (d, b, g) => { const [x, y] = nums(d), [p, q] = nums(b), [m, n] = nums(g); return m === n && p === q && x + y + p + q >= 40; });
  /* Số đo của các hình thang trong bảng phải dựng được: tam giác cạnh CD − AB, AD, BC có hai góc D, C. */
  D('qu-isotrap-tt4').hang.forEach((r) => { const [x, y] = nums(r[1]), [p, q] = nums(r[2]), [m, n] = nums(r[3]), k = y - x; if (!k) return assert.equal(m + n, 180); near(Math.acos((k * k + p * p - q * q) / (2 * k * p)) * 180 / Math.PI, m, 'góc D', 1); near(Math.acos((k * k + q * q - p * p) / (2 * k * q)) * 180 / Math.PI, n, 'góc C', 1); });
  thu('pa-props-tt3', (t, a) => 2 * (a + a - 6) === 64); hang('pa-props-tt4', (c, g) => { const [a, b] = nums(c); return 2 * (a + b) <= 50 && 180 - nums(g)[0] >= 120; });
  thu('pa-signs-tt3', (t, x) => 3 * x - 4 === x + 12); say('pa-signs-tt4', /^Sai, .*hình thang cân$/);
  thu('rr-rect-tt3', (t, s) => eq(24 * leg(40, 24), s)); hang('rr-rect-tt4', (c, d) => { const [x, y] = nums(d); return x === y && x === 25; });
  /* Hình bình hành: tổng bình phương hai đường chéo bằng hai lần tổng bình phương hai cạnh kề. */
  D('rr-rect-tt4').hang.forEach((r) => { const [a, b] = nums(r[1]), [x, y] = nums(r[2]); assert.equal(x * x + y * y, 2 * (a * a + b * b)); });
  thu('rr-rhsq-tt3', (t, c) => eq(4 * hyp(18 / 2, 24 / 2), c)); say('rr-rhsq-tt4', /^Sai, .*hình thoi/);
  thu('ml-props-tt3', (t, c) => c / 2 === 27); hang('ml-props-tt4', (a, b, c) => nums(c)[0] / 2 === 18 && so([a, b, c]).reduce((x, y) => x + y) <= 110);
  thu('ml-use-tt3', (t, d) => 4 * d / 2 === 52); say('ml-use-tt4', /^Sai, vì AM là đường trung tuyến/);
  assert.equal(180 - 32 - 58, 90); thu('hm-forward-tt3', (t, c) => /cm/.test(t) && c / 2 === 11);
  D('hm-forward-tt4').hang.forEach((r) => { const [a, b, c] = so(r.slice(1)); assert.equal(hyp(a, b), c); }); hang('hm-forward-tt4', (a, b, c) => nums(c)[0] / 2 === 13 && so([a, b, c]).reduce((x, y) => x + y) >= 60);
  thu('hm-converse-tt3', (t, f) => 17 * 2 === 34 && eq(hyp(16, f), 34)); say('hm-converse-tt4', /^Đúng, vì trung tuyến MK bằng đúng một nửa/);
});

test('Thalès, phân giác, đồng dạng: tính lại', () => {
  thu('th-direct-tt3', (t, a) => eq(90 / a, 120 / 200)); assert.ok(eq(6 / 15, 8 / 20)); say('th-direct-tt4', /^Bước 3$/);
  thu('th-converse-tt3', (t, e) => eq(e / 75, 24 / (24 + 36))); hang('th-converse-tt4', (d, e) => { const [a, b] = nums(d), [x, y] = nums(e); return a * y === b * x && a + b >= 120; });
  thu('ab-ratio-tt3', (t, a) => eq(a / 24, 8 / 12)); thu('ab-ratio-tt4', (t, c) => eq(c * 25 / 40 - c * 15 / 40, 6));
  thu('ab-reason-tt3', (t, a) => eq(a / (40 - 15 - a), 6 / 9)); assert.ok(eq(10 / 15, 12 / 18)); say('ab-reason-tt4', /^Không sai bước nào$/);
  thu('sm-cases-tt3', (t, g) => 54 + 68 + g === 180); [[6, 9], [8, 12], [10, 15]].forEach(([a, b]) => assert.ok(eq(a / b, 2 / 3))); say('sm-cases-tt4', /^Bước 1$/);
  thu('sm-ratio-tt3', (t, p) => eq(54 / p, 3 / 10)); hang('sm-ratio-tt4', (...c) => { const [a, b, d] = so(c); return eq(a / 10, b / 14) && eq(b / 14, d / 18) && a + b + d <= 65; });
  thu('sr-right-tt3', (t, d) => eq(d, leg(15, 9) * 5 / 15)); assert.equal(90 - 28, 62); say('sr-right-tt4', /^Đúng, vì góc P bằng 62°/);
  const l = D('sr-figures-tt3').dong; thu('sr-figures-tt3', (t, p) => eq(2 * (l.length + l[0].split('#').length - 1) * 50 / 100, p));
  Q('sr-figures-tt4').options.forEach((x) => { const [a, b] = nums(x.text.vi); assert.equal(a * 18 === b * 12 && b <= 30, !!x.correct); });
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
  });
  assert.deepEqual(dem, { 'tam-giac': 3, day: 7, bang: 12, quat: 1, cot: 1, gap: 1, 'tam-giac-goc': 2, luoi: 1 });
});
