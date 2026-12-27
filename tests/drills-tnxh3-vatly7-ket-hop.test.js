/* Bộ luyện TNXH 3 và Vật lý 7 ghép hai bài (drills/tnxh3-ket-hop-1.js, drills/vatly7-ket-hop-1.js): 27 + 22 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-ket-hop-1.js', 'drills/vatly7-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh3KetHop1Drills, ...KL.vatly7KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 49 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 98); assert.equal(new Set(QS.map((q) => q.id)).size, 98);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 49);
  SETS.forEach((s) => {
    assert.match(s.id, /^(tnxh3|vatly7)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(TNXH 3|Vật lý 7) · Ghép hai bài: /); assert.match(s.title.en, /^(Science 3|Physics 7) · Two lessons in one: /);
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
  at.forEach((n) => assert.ok(n >= 20 && n <= 32, at.join()));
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
const kmh = (s) => n0(s) * (/m\/s/.test(s) ? 3.6 : 1);

test('TNXH 3: tính lại đáp số từ hình', () => {
  const m = bar('s3-cr-pulse-tt5'), r = D('s3-bt-count-tt5').hang.map((h) => h.soHinh), z = D('s3-cz-zones-tt5').cot.map((c) => c.do), c = col('s3-ht-flow-tt5', 2), n = D('s3-nv-protect-tt5').mat, h = D('s3-dg-habit-tt5').mat;
  kq({ 's3-cr-pulse-tt5': m[2] - m[0], 's3-bt-count-tt5': sum(r) + 4, 's3-cz-zones-tt5': z[0] - z[2], 's3-ht-flow-tt5': c[0] - c[1], 's3-nv-protect-tt5': 12 - n[0].gio + n[1].gio, 's3-dg-habit-tt5': h[1].phut - h[0].phut });
  const [a, b, p] = D('s3-dg-care-tt5').cot.map((x) => x.do); assert.ok(a < b && b < p); say('s3-dg-care-tt5', /^Nhiệt từ không khí ấm/); assert.equal(20 + (32 - 20), 32); say('s3-bt-count-tt6', /^Sai/);
  const g = bar('s3-mt-test-tt6'); assert.equal(Math.min(...g), 0); say('s3-mt-test-tt6', /^Màng nhựa/); assert.equal(Math.max(...bar('s3-cz-apply-tt6')), bar('s3-cz-apply-tt6')[0]);
});

test('TNXH 3: bảng chỉ có một dòng đạt, chuỗi bước chỉ có một bước sai', () => {
  mot('s3-pp-parts-tt5', (r) => /trong$/.test(r[1])); mot('s3-pp-care-tt5', (r) => r[1] === 'Phẳng' && r[2] === 'Nước ngọt'); mot('s3-lf-land-tt5', (r) => /ao$/.test(r[1]) && r[2] !== 'Dốc'); mot('s3-cz-map-tt5', (r) => r[1] === 'Châu Á' && r[2] === 'Đới nóng'); mot('s3-dg-habit-tt6', (r) => /kín/.test(r[2]));
  const b = D('s3-bt-care-tt6').hang.filter((r) => r[1].vi === 'Mềm' && r[2].vi === 'Nhỏ'); assert.deepEqual(b.map((r) => r[0].vi), ['A']); say('s3-bt-care-tt6', /A$/);
  Object.entries({ 's3-ap-apply-tt5': [3, /vuốt lông/], 's3-dg-path-tt5': [1, /Dạ dày/], 's3-cr-flow-tt5': [4, /Tĩnh mạch/], 's3-mt-apply-tt5': [2, /Tay không/] }).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '\\b')); assert.match(D(id).o[k - 1].vi, re, id); });
  say('s3-ht-safe-tt5', /^Không bước nào sai/);
  Object.entries({ 's3-pp-care-tt6': 1, 's3-ap-cover-tt6': 0, 's3-dg-care-tt6': 0, 's3-cz-map-tt6': 0, 's3-cr-flow-tt6': 1, 's3-lf-land-tt6': 1, 's3-lf-water-tt6': 0, 's3-mt-props-tt6': 1, 's3-ht-safe-tt6': 1, 's3-ht-apply-tt6': 0, 's3-nv-apply-tt5': 1 }).forEach(([id, d]) => say(id, d ? /^Đúng/ : /^Sai/));
});

test('Vật lý 7: tính lại đáp số', () => {
  const g = (id) => { const d = D(id).diem; return (d[4].so - d[0].so) / 4; }, v = D('p7-te-value-tt5').hang.map((r) => kmh(r[1].vi || r[1]) * n0(r[2]) / 60), e = col('p7-echo-tt5', 1), bia = col('p7-shadow-tt5', 1), xe = bar('p7-mirror-tt5')[2], f = D('p7-sound-pitch-tt5').hang.map((r) => { const [n, s] = nums(r[2]); return n / s; });
  kq({ 'p7-force-friction-tt5': 15 * 1 + col('p7-force-friction-tt5', 2)[1], 'p7-speed-calc-tt5': 64.8 / 3.6 * 0.5 + 21, 'p7-speed-graph-tt5': g('p7-speed-graph-tt5') * 0.8 + 16, 'p7-te-value-tt5': sum(v), 'p7-sound-travel-tt5': 340 * 4.5, 'p7-tp-scale-tt5': 1800 / 6 / (90 / 60), 'p7-echo-tt5': 1500 * e[1] / 2, 'p7-shadow-tt5': bia[0], 'p7-reflect-law-tt5': 2 * (90 - 42), 'p7-mirror-tt5': 2 * (xe - 10 * 4), 'p7-ma-count-tt5': 90 - 360 / (bar('p7-ma-count-tt5')[1] + 1), 'p7-ps-tilt-tt5': 2 * (53 - 45), 'p7-ps-tilt-tt6': 2 * (48 - 45) });
  assert.equal(nums(right(byId['p7-shadow-tt5']).text.vi)[1], bia[1] * 2);
  const d = g('p7-road-safety-tt5') * 1.2 + 15; assert.ok(d < 32); assert.deepEqual(nums(right(byId['p7-road-safety-tt5']).text.vi).map((x) => +x.toFixed(1)), [+d.toFixed(1), +(32 - d).toFixed(1)]);
  assert.deepEqual(f, [420, 320]); say('p7-sound-pitch-tt5', /^Đoạn 1, tần số 420 Hz$/); assert.equal((12 + 6) / (0.5 + 0.25 + 0.25), 18); say('p7-speed-graph-tt6', /^Đúng/); assert.equal(2 * 68 / 340, 0.4); say('p7-echo-tt6', /^Đúng/);
  say('p7-te-expr-tt5', /^0,8v \+ 2d$/);
});

test('Vật lý 7: bảng chỉ có một dòng đạt, đọc biểu đồ, tìm bước sai', () => {
  mot('p7-te-value-tt6', (r) => { const s = (kmh(r[1]) + kmh(r[2])) / 2; return s > 20 && s <= 25; }); mot('p7-road-safety-tt6', (r) => /Rãnh/.test(r[1]) && /xa/.test(r[2])); mot('p7-tp-independent-tt5', (r) => +r[1] > 80 && +r[2] === 300 && +r[3] > 58);
  const t = D('p7-nm-threshold-tt6').hang.filter((r) => n0(r[1]) < 70), mx = Math.max(...t.map((r) => n0(r[2]))); mot('p7-nm-threshold-tt6', (r) => n0(r[1]) < 70 && n0(r[2]) === mx);
  mot('p7-ma-count-tt6', (r) => 360 / n0(r[1]) === n0(r[2]) && n0(r[2]) % 2 === 0 && n0(r[2]) - 1 === 5); mot('p7-ps-path-tt5', (r) => { const [a, b] = nums(r[1]); return a === 45 && b === 45 && /Gương/.test(r[2]); });
  assert.deepEqual(bar('p7-nm-threshold-tt5').map((x) => x - 15 > 70), [true, false, false, false]); say('p7-nm-threshold-tt5', /^Chỉ phòng A$/); assert.equal(D('p7-noise-tt5').diem.filter((x) => x.so > 70).length, 2); say('p7-noise-tt5', /^2 mốc; lắp cửa kính/);
  const n = D('p7-nm-graph-tt5').diem.map((x) => x.so); assert.equal(n[2] - n[1], 20); assert.equal(Math.max(...n), n[2]); say('p7-nm-graph-tt5', /^Tăng 20 dB; biên độ/); const h = D('p7-nm-graph-tt6').diem.map((x) => x.so); assert.equal(h[1] - h[0], (h[2] - h[1]) / 2); say('p7-nm-graph-tt6', /^Sai.*10 dB/);
  assert.notEqual(30 / 60, 0.3); say('p7-speed-calc-tt6', /^Bước 1$/); assert.notEqual(1500 + 2 * 340, 1840); say('p7-te-expr-tt6', /^Bước 3$/); assert.equal(150 * 12 / 60, 30); say('p7-tp-scale-tt6', /^Bước 2$/); say('p7-ps-path-tt6', /^Bước 4$/); say('p7-light-beam-tt5', /^Không bước nào sai$/);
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
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 23, 'nhiet-ke': 3, day: 10, 'dong-ho': 2, tranh: 1, cot: 6, duong: 2, gap: 5 });
});
