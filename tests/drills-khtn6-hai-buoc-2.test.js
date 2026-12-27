/* Bộ luyện Hoá học 6 và Vật lí 6 hai bước (drills/hoahoc6-hai-buoc-1.js, vatly6-hai-buoc-1.js): 45 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/hoahoc6-hai-buoc-1.js', 'drills/vatly6-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.hoahoc6HaiBuoc1Drills, ...KL.vatly6HaiBuoc1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 45 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 6); assert.equal(QS.length, 90); assert.equal(new Set(QS.map((q) => q.id)).size, 90);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 45);
  SETS.forEach((s) => {
    assert.match(s.id, /^(hoahoc6|vatly6)-hb-[a-z-]+$/); assert.match(s.title.vi, /^(Hoá học|Vật lí) 6 · /); assert.match(s.title.en, /^(Chemistry|Physics) 6 · /);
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
  at.forEach((n) => assert.ok(n >= 16 && n <= 29, at.join()));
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
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };
const vi = (id) => D(id).hang.map((r) => r.map((c) => String(c.vi || c)));
const so = (id) => vi(id).map((r) => r.map((c) => nums(c)[0]));
/** Đúng một hàng của bảng đạt điều kiện, và đó là đáp án đúng. */
const hang = (id, f) => { const n = so(id), ok = vi(id).filter((r, i) => f(r, n[i])); assert.equal(ok.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(ok[0][0]) || right(byId[id]).text.vi.endsWith(ok[0][0]), id + ' ' + ok[0][0]); };
const buoc = (id, i) => say(id, i ? new RegExp('^(Sai ở )?Bước ' + i + '$') : /^Không sai bước nào$/);
/** Trong bốn phương án là số, chỉ đáp án đúng đạt f. */
const loc = (id, f) => byId[id].options.forEach((o) => assert.equal(f(nums(o.text)[0]), !!o.correct, id + ' ' + o.text.vi));

test('Hoá học 6: tính lại và thử từng phương án', () => {
  hang('c6-sb-objects-tt4', (r) => r[1] === 'Nhân tạo' && r[2] === 'Nhiều');
  const [a, b] = D('c6-st-change-tt3').cot.map((c) => c.do); loc('c6-st-change-tt3', (x) => x > a && x < b);
  hang('c6-st-change-tt4', (r, n) => n[1] > 10 && n[1] < 50 && n[2] > 50);
  kq({ 'c6-ox-comp-tt3': 63 / D('c6-ox-comp-tt3').phan.find((p) => p.nhan.vi === 'Oxygen').so * 100 });
  const o2 = D('c6-ox-role-tt3').diem.map((d) => d.so); kq({ 'c6-ox-role-tt3': o2[0] - o2[4] });
  const ng = Object.fromEntries(vi('c6-ox-apply-tt3').map((r) => [{ T2: 'Thứ Hai', T4: 'Thứ Tư', T7: 'Thứ Bảy', CN: 'Chủ nhật' }[r[0]].toLowerCase(), r]));
  byId['c6-ox-apply-tt3'].options.forEach((o) => { const [x, y] = o.text.vi.toLowerCase().split(' và ').map((d) => ng[d]); assert.equal(x[1] !== y[1] && x[2] === y[2], !!o.correct, o.text.vi); });
  hang('c6-mt-materials-tt4', (r) => r[1] === 'Rất kém' && r[2] === 'Khó vỡ');
  const l = so('c6-ff-fuels-tt4').map((n) => n[2] / n[1]); hang('c6-ff-fuels-tt4', (r, n) => n[2] / n[1] === Math.min(...l));
  hang('c6-ff-food-tt4', (r, n) => n[2] >= 20 && n[3] < 5);
  hang('c6-mx-kinds-tt4', (r) => r[1] === 'Cặn rắn');
  const t = D('c6-mx-dissolve-tt3').cot; kq({ 'c6-mx-dissolve-tt3': 70 - t.find((c) => c.nhan.vi === '20 °C').so }); assert.equal(t.find((c) => c.nhan.vi === '60 °C').so, 70);
  hang('c6-sp-choose-tt4', (r) => r[1] === 'Không tan' && r[2] === 'Chất rắn');
  buoc('c6-st-apply-tt4', 2); buoc('c6-mt-raw-tt4', 1); buoc('c6-sp-methods-tt4', 3); say('c6-mt-raw-tt3', /^Nồi nhôm$/);
});

test('Vật lí 6: đo lường, thời gian, lực', () => {
  loc('p6-ms-tool-tt3', (x) => Math.abs(12.6 / x - Math.round(12.6 / x)) > 1e-6);
  const g = D('p6-ms-read-tt3'); kq({ 'p6-ms-read-tt3': 3 * (g.den - g.tu), 'p6-ms-apply-tt3': D('p6-ms-apply-tt3').cot[0].do + 6 - 2, 'p6-ms-apply-tt4': 500 + 200 - 50, 'p6-tm-convert-tt3': 1 + 45 / 60 });
  const m = D('p6-tm-convert-tt4').mat[0], p = m.gio * 60 + m.phut + 45 + 10; assert.deepEqual(nums(right(byId['p6-tm-convert-tt4']).text), [Math.floor(p / 60), p % 60]);
  const n = D('p6-tm-measure-tt3').mat[0]; kq({ 'p6-tm-measure-tt3': 8 * 60 - (n.gio * 60 + n.phut - 8) });
  const c = D('p6-tm-measure-tt4').cot; assert.equal(c.reduce((x, y) => (y.so < x.so ? y : x)).nhan.vi, 'Bạn C'); say('p6-tm-measure-tt4', /bạn C/);
  const d = D('p6-sp-scale-tt3').diem, k = (i) => nums(d[i].nhan)[0]; d.forEach((x, i) => near((x.so - d[0].so) / 3 * 200, k(i), 'gap', 1e-9)); kq({ 'p6-sp-scale-tt3': (10.5 - d[0].so) / 3 * 200 });
  const s = col('p6-sp-scale-tt4', 1); assert.deepEqual([s[1] - s[0], s[2] - s[1], s[3] - s[2]], [2, 2, 5]); say('p6-sp-scale-tt4', /^Từ 0 tới 200 g/);
  kq({ 'p6-sp-apply-tt3': D('p6-sp-apply-tt3').den + 150 / 50 * 1.5 });
  const w = bar('p6-wg-compute-tt3').sort((x, y) => x - y); kq({ 'p6-wg-compute-tt3': (w[0] + w[1]) / 10 });
  const kg = Object.fromEntries(vi('p6-wg-compute-tt4').map((r) => [r[0].toLowerCase(), r[1].includes('kg') ? nums(r[1])[0] : nums(r[1])[0] / 1000]));
  byId['p6-wg-compute-tt4'].options.forEach((o) => assert.equal(sum(o.text.vi.toLowerCase().split(' và ').map((x) => kg[x])) * 10 > 15, !!o.correct, o.text.vi));
  const roi = so('p6-fd-drag-tt4').map((r) => r[2]); assert.equal(Math.min(...roi), roi[2]); say('p6-fd-drag-tt4', /^Hình thuôn/); say('p6-fd-friction-tt3', /^Ma sát nghỉ, ngược chiều đẩy$/); hang('p6-fd-friction-tt4', (r) => r[1] === 'Xẻ rãnh giày');
  buoc('p6-ms-read-tt4', 2); buoc('p6-sp-apply-tt4', 1); buoc('p6-sn-find-tt4', 3); buoc('p6-mm-microscope-tt4', 0);
});

test('Vật lí 6: năng lượng, kính, bầu trời', () => {
  const t = D('p6-ef-transfer-tt3').diem.map((d) => d.so), giam = [0, 1, 2].map((i) => t[i] - t[i + 1]); assert.ok(giam[0] > giam[1] && giam[0] > giam[2]); say('p6-ef-transfer-tt3', /^Từ nước sang không khí; nhanh nhất từ 0 đến 5/);
  kq({ 'p6-ef-transfer-tt4': 18000 / 300 / 60, 'p6-es-convert-tt3': 50 / 0.25, 'p6-ss-system-tt3': 1425 / 150, 'p6-mm-microscope-tt3': 200 / 20 * 40, 'p6-em-model-tt3': 240 / 30, 'p6-mn-phases-tt3': Math.round(29.5 / 4) });
  const e = D('p6-es-convert-tt4').cot, it = e.reduce((x, y) => (y.so < x.so ? y : x)); assert.equal(it.nhan.vi, 'Dây tóc'); kq({ 'p6-es-convert-tt4': 100 - it.so }); say('p6-es-convert-tt4', /^Đèn dây tóc/);
  hang('p6-es-renew-tt4', (r) => r[1] === 'Vẫn chạy' && r[0] !== 'Dầu mỏ');
  near(4 / 0.4, nums(right(byId['p6-mm-magnifier-tt3']).text)[0], 'kính lúp', 1e-9);
  hang('p6-mn-phases-tt4', (r) => r[2] === 'Trái'); hang('p6-ss-system-tt4', (r, n) => n[1] > 1 && n[1] < 5.2);
  hang('p6-em-ratio-tt4', (r, n) => Math.abs(n[1] * 30 - n[2] * 100) < 1e-6 && n[2] <= 4.5);
  hang('p6-em-model-tt4', (r, n) => Math.abs(n[1] * 30 - n[3] * 100) < 1e-6 && Math.abs(n[2] - 0.27 * n[1]) > 0.1);
  assert.deepEqual(nums(right(byId['p6-em-ratio-tt3']).text), [10, 3]); near(2.7 / 0.27 * 30 / 100, 3, 'tỉ lệ', 1e-9);
  const q = D('p6-sn-height-tt4').cot; assert.equal(Math.max(...q.map((c) => c.so)), q[3].so); kq({ 'p6-sn-height-tt4': (q[3].so - q[0].so) / 10 }); assert.equal(nums(right(byId['p6-sn-height-tt3']).text)[0], (3 - 1) * 10);
  say('p6-mn-light-tt3', /^Mặt Trời, Trái Đất, Mặt Trăng$/); say('p6-sn-find-tt3', /^Hướng tây$/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length, sum(h.hang.map((r) => Math.floor(r.soHinh))), id);
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'nhiet-ke') { const l = parts(q, 'data-part="level"'), t = parts(q, 'data-deg="'); assert.equal(l.length, h.cot.length, id); l.forEach((x, i) => near(x.y, +t.find((d) => +d['data-deg'] === h.cot[i].do).y1, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'goc-giao') { const c = parts(q, 'data-part="cut"')[0]; near(Math.atan2(c.y1 - c.y2, c.x2 - c.x1) * 180 / Math.PI, h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 17, 'nhiet-ke': 2, day: 7, quat: 1, gap: 3, cot: 5, thuoc: 2, 'dong-ho': 2 });
});
