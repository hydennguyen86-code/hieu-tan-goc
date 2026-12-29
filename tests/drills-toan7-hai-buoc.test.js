/* Bộ luyện Toán 7 hai bước (drills/toan7-hai-buoc-1.js): 25 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án hợp điều kiện, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan7-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan7HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 5 bộ, 25 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 5); assert.equal(QS.length, 50); assert.equal(new Set(QS.map((q) => q.id)).size, 50);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 25);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan7-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 7 · /); assert.match(s.title.en, /^Maths 7 · /);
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
  at.forEach((n) => assert.ok(n >= 9 && n <= 16, at.join()));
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

/** Giá trị của điểm thứ i trên trục số. */
const diem = (id, i) => D(id).tu + D(id).diem[i].vach / D(id).chia;
const ps = (s) => { const m = String(s.vi || s).replace('−', '-').replace(',', '.').match(/(-?[\d.]+)(?:\/(\d+))?/); return m[1] / (m[2] || 1); };

test('nghĩ ngược: tính lại đáp án từ số liệu của hình và của đề', () => {
  const hop = (id) => D(id), v = hop('box-cube-tt3'), w = hop('prism-volume-tt3'), g = hop('prism-lateral-tt3'), vang = (id, i) => D(id).phan[i].so / 100, t = D('dp-check-tt3').diem.map((d) => d.so);
  assert.equal(ps(right(byId['r-frac-tt3']).text.vi), 9 / 5); assert.ok(Math.abs(4 * 3 / 10 + 3 / 5 - 9 / 5) < 1e-9);
  const xet = (f) => { const n = []; for (let x = 1; x <= 200; x++) if (f(x)) n.push(x); return n; };
  const n = xet((x) => 7 + 9 > x && 7 + x > 9 && 9 + x > 7), S = xet((x) => Math.sqrt(x) > 4 && Math.sqrt(x) < diem('real-line-tt3', 0)), tron = [];
  for (let c = 600; c <= 700; c++) if (Math.floor((c + 5) / 10) === 64) tron.push(c / 100);
  kq({
    'r-sign-tt3': diem('r-sign-tt3', 0) + 3 * 1.5, 'pow-sign-tt3': (-3) ** 2 - 3, 'pow-rules-tt3': 2 ** 12 / 2 ** 9 - 3, 'pow-value-tt3': 243 / 9, 'real-sqrt-tt3': Math.sqrt(8 ** 2 + 36),
    'real-sets-tt3': -(6 - Math.abs(diem('real-sets-tt3', 0)) - Math.abs(diem('real-sets-tt3', 1))), 'real-line-tt3': Math.max(...S), 'real-round-tt3': Math.min(...tron),
    'prop-cross-tt3': 5 * 3 / 2 * 400 / 100, 'prop-share-tt3': 36 / (5 - 2) * 10, 'pq-kind-tt3': 63 - 4 * 12, 'pq-direct-tt3': 198 / (132 / 6), 'pq-inverse-tt3': 6 * 10 / (15 - 10),
    'prob-value-tt3': 8 / vang('prob-value-tt3', 2), 'dp-check-tt3': (t[4] - 30) / (t[0] - 30), 'dp-decide-tt3': 12 / (vang('dp-decide-tt3', 1) - vang('dp-decide-tt3', 2)),
    'gr-measure-tt3': (34 - D('gr-measure-tt3').canh[1]) / 2, 'gr-shortest-tt3': Math.max(...n), 'box-cube-tt3': 180 / (v.dai * v.rong), 'prism-faces-tt3': 15 / 3,
    'prism-volume-tt3': w.dai * w.rong * 3 / 15, 'prism-lateral-tt3': Math.sqrt((2 * (g.dai + g.rong) * g.cao + 16) / 4)
  });
  assert.equal(diem('r-order-tt3', 0) + 0.5 - diem('r-order-tt3', 1), -1); say('r-order-tt3', /^Thấp hơn N đúng 1 m$/); say('prob-kind-tt3', /3, 5 và 7$/); say('pq-kind-tt3', /không tỉ lệ thuận/);
});

test('chọn phương án: đúng một hàng của bảng đạt cả hai điều kiện, và đó là đáp án', () => {
  const luat = {
    'r-order-tt4': (r) => r[1] < -1.5 && r[1] > -2.2, 'prop-share-tt4': (r) => r[1] * 4 === r[2] * 3 && r[2] - r[1] === 150, 'pq-direct-tt4': (r) => r[2] / r[1] < 50 && r[2] / r[1] * 8 <= 380,
    'pq-inverse-tt4': (r) => 120 / (r[1] * r[2]) <= 5 && r[1] <= 4, 'gr-shortest-tt4': (r) => { const [a, b, c] = r.slice(1).sort((x, y) => x - y); return a + b > c && a + b + c <= 100; },
    'prism-lateral-tt4': (r) => 2 * (r[1] + r[2]) * r[3] <= 200 && r[1] * r[2] * r[3] >= 240
  };
  Object.entries(luat).forEach(([id, f]) => {
    const ds = D(id).hang.map((r) => f(r.map((c, i) => (i ? ps(c) : 0)))), i = ds.indexOf(true);
    assert.equal(ds.filter(Boolean).length, 1, id); assert.equal(right(byId[id]).text.vi, D(id).hang[i][0].vi || D(id).hang[i][0], id);
  });
});

test('xét lời nói và tìm chỗ sai: số trong đáp án đúng với số liệu', () => {
  const o = (id) => D(id).hang, doc = o('pq-kind-tt4').map((r) => [ps(r[1]), ps(r[2])]), di = o('dp-check-tt4').map((r) => [ps(r[1]), ps(r[2])]), ve = D('dp-decide-tt4').diem.map((d) => d.so), yt = o('prism-faces-tt4').map((r) => ps(r[1]));
  assert.equal(-120 + 100 - 30, -50); say('r-sign-tt4', /âm 50 nghìn/); say('r-frac-tt4', /^Bỏ ngoặc/); assert.equal((-3) ** 2 - (-2) ** 3, 17); say('pow-sign-tt4', /dấu/); say('pow-rules-tt4', /^Nhân hai số mũ/);
  const nam = o('pow-value-tt4').map((r) => [ps(r[1]), ps(r[2])]); assert.ok(nam.slice(1).every((r, i) => r[0] === nam[i][0] * 3 && r[1] === nam[i][1] + 20)); assert.equal(nam[3][1] + 20 - nam[3][0] * 3, 9); say('pow-value-tt4', /Bình B vẫn nhiều hơn Bình A đúng 9/);
  assert.equal(Math.sqrt(sum(o('real-sqrt-tt4').map((r) => ps(r[1])))), 5); say('real-sqrt-tt4', /5 m$/); assert.ok(-Math.sqrt(11) > -3.5); say('real-line-tt4', /^Bình đúng/); say('real-round-tt4', /29,4 lên 30/);
  assert.equal(new Set(doc.map(([a, b]) => a + b)).size, 1); assert.equal(new Set(doc.map(([a, b]) => a * b)).size, 3); say('pq-kind-tt4', /^Sai, vì tích/); say('prop-cross-tt4', /12/); assert.equal(7 * 16 / 4, 28);
  say('prob-kind-tt4', /không đồng khả năng/); assert.ok(1 / 15 > 1 / 18); say('prob-value-tt4', /Hộp A/); say('gr-measure-tt4', /không bằng nhau/); assert.equal(216 / 27, 8); say('box-cube-tt4', /8 lần xuống còn 27/);
  assert.equal(sum(di.map((r) => r[0])), 40); assert.equal(sum(di.map((r) => r[1])), 105); assert.deepEqual(di.filter(([n, p]) => n / 40 * 100 !== p), [[4, 15]]); say('dp-check-tt4', /105%/);
  assert.equal(sum(ve.filter((x) => x > 100)) / ve[0], 4); assert.deepEqual(ve.map((x) => x > 100), [false, false, false, false, true, true]); say('dp-decide-tt4', /^Thứ Sáu và Thứ Bảy, tổng vé gấp 4 lần/);
  assert.deepEqual(yt, [2, 4, 8, 8]); say('prism-faces-tt4', /12/); say('prism-volume-tt4', /chia 2/); say('real-sets-tt4', /hữu tỉ$/);
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { truc: 4, day: 5, bang: 12, quat: 2, gap: 2, 'tam-giac': 2, hop: 3 });
});
