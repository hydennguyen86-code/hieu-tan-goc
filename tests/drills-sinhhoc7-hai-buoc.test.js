/* Bộ luyện Sinh học 7 hai bước (drills/sinhhoc7-hai-buoc-1.js): 31 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc sửa ô sai.
 * Kiểm khung, cân bằng đáp án; tính lại mọi số đo; mỗi bảng chỉ một dòng đạt; mỗi sơ đồ chỉ một ô sai; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc7-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.sinhhoc7HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 31 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 62); assert.equal(new Set(QS.map((q) => q.id)).size, 62);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 31);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinhhoc7-hb-[a-z-]+$/); assert.match(s.title.vi, /^Sinh học 7 · /); assert.match(s.title.en, /^Biology 7 · /);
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
  at.forEach((n) => assert.ok(n >= 11 && n <= 19, at.join()));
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

/** Câu "dòng nào trong bảng": đúng một dòng thoả điều kiện và phương án đúng bắt đầu bằng tên dòng đó. */
const dong = (id, dat) => { const ok = D(id).hang.filter((r) => dat(r.slice(1).map((c) => c.vi || c), r.slice(1).map((c) => nums(c)[0]))); assert.equal(ok.length, 1, id); const ten = ok[0][0].vi || ok[0][0]; assert.ok(right(byId[id]).text.vi.startsWith(ten), id + ' ' + ten); };
const pt = (id) => D(id).phan.map((p) => p.so);
const g = (id) => D(id).diem.map((d) => d.so);
const tang = (a) => a.slice(1).map((x, i) => x - a[i]);

test('nghĩ ngược: tính lại từ số liệu trong đề và trong hình', () => {
  const E = (p, c, f) => 4 * p + 4 * c + 9 * f, [thap, vua] = bar('b7-ps-equation-tt3'), [o20, o30] = col('b7-resp-process-tt3', 1), nho = bar('b7-ae-gas-tt3'), hc = g('b7-hc-graph-tt3');
  kq({
    'b7-mt-energy-tt3': 195 / pt('b7-mt-energy-tt3')[0] * pt('b7-mt-energy-tt3')[1], 'b7-ps-equation-tt3': (90 - 2 * vua) / thap, 'b7-resp-process-tt3': (105 - 2 * o20) / o30, 'b7-resp-link-tt3': sum(bar('b7-resp-link-tt3')) - 2 * 10,
    'b7-wn-water-tt3': 25 / pt('b7-wn-water-tt3')[1] * 100, 'b7-pt-vessels-tt3': 24 / 2 * 10 - 24 / 3 * 10, 'b7-ae-gas-tt3': (nho[1] - nho[0]) * 400 * 0.04, 'b7-ae-matter-tt4': 1200 / pt('b7-ae-matter-tt4')[0] * pt('b7-ae-matter-tt4')[1],
    'b7-lb-angle-tt3': 90 - (35 + 12), 'b7-tr-read-tt3': 2025 - 32 / 2, 'b7-tr-read-tt4': 420 / 2 / 6, 'b7-hc-graph-tt3': 135 + hc[0] + hc[1] + hc[2], 'b7-me-expr-tt3': (246 - E(9, 30, 0)) / 9, 'b7-me-expr-tt4': E(12, 40, 8),
    'b7-me-compare-tt3': E(10, 45, 18) - E(15, 50, 10), 'b7-lw-ratio-tt3': 9 / (5.4 / 18), 'b7-wb-split-tt3': 18 / pt('b7-wb-split-tt3')[1] * pt('b7-wb-split-tt3')[0], 'b7-wb-uptake-tt3': 3 * 28 + 21, 'b7-wb-uptake-tt4': 820 + 25 - 765
  });
  assert.deepEqual(D('b7-me-compare-tt3').hang.map((r) => r.slice(1).map((c) => nums(c)[0])), [[15, 50, 10], [10, 45, 18]]); say('b7-me-compare-tt3', /^Suất B/);
  const nuoc = tang(g('b7-lw-transpire-tt3')), nghieng = tang(g('b7-lb-angle-tt4')), go = bar('b7-tr-climate-tt3');
  assert.deepEqual(nuoc, [2, 3, 4, 2]); say('b7-lw-transpire-tt3', /^Từ 2 giờ đến 3 giờ, thoát thêm 4 mL$/); assert.deepEqual(nghieng, [10, 15, 10, 0]); say('b7-lb-angle-tt4', /^Ngày 2 đến Ngày 3 uốn nhanh nhất; sang Ngày 5 góc nghiêng giữ nguyên$/);
  assert.equal(go.indexOf(Math.min(...go)), 1); assert.equal(Math.max(...go) - Math.min(...go), 6); say('b7-tr-climate-tt3', /^Năm 2022 .* 6 mm$/);
  assert.deepEqual(D('b7-ps-factors-tt3').diem.filter((d) => d.so >= 35).map((d) => nums(d.nhan)[0]), [25, 30]); say('b7-ps-factors-tt3', /25 °C đến 30 °C$/);
});

test('bảng lựa chọn: đúng một dòng đạt cả hai điều kiện', () => {
  dong('b7-mt-exchange-tt3', ([o, c]) => o === 'Tăng' && c === 'Giảm'); dong('b7-ps-leaf-tt3', ([p, m]) => p === 'Bản rộng' && m === 'Xanh đậm'); dong('b7-resp-link-tt4', (_, [ra, dung]) => ra > dung);
  dong('b7-resp-store-tt3', ([, , c], [n, a]) => n <= 10 && a <= 10 && c === 'Cao'); dong('b7-wn-diet-tt3', (_, [d, b]) => d >= 10 && b >= 10); dong('b7-pt-stomata-tt3', ([s, k]) => s === 'Râm mát' && k === 'Ẩm, lặng');
  dong('b7-hc-puberty-tt3', ([, v], [n]) => n >= 8 && /phút/.test(v));
  // lập tỉ lệ thức: chỉ một cặp cùng chỗ, cùng số giờ mà khác số lá
  const L = D('b7-lw-ratio-tt4').hang, cap = []; L.forEach((a, i) => L.slice(i + 1).forEach((c) => { if ((a[2].vi || a[2]) === (c[2].vi || c[2]) && nums(a[3])[0] === nums(c[3])[0]) cap.push(a[0].vi + ' và ' + c[0].vi); })); assert.deepEqual(cap, [right(byId['b7-lw-ratio-tt4']).text.vi]);
  assert.deepEqual(D('b7-gr-define-tt3').hang.filter((r) => (r[2].vi || r[2]) === 'Không').map((r) => r[0].vi), ['Thân dài', 'Gà nặng']); say('b7-gr-define-tt3', /^Thân cây dài thêm và gà con/);
  assert.deepEqual(D('b7-cu-behaviour-tt3').hang.filter((r) => (r[2].vi || r[2]) === 'Có').map((r) => r[0].vi), ['Vẹt nói', 'Chó nhặt']); say('b7-cu-behaviour-tt3', /^Vẹt nói .* chó nhặt bóng/);
  ['b7-ps-factors-tt4', 'b7-gr-factors-tt3'].forEach((id) => { assert.equal(D(id).cot.findIndex((c) => c.do >= 25 && c.do <= 30), 1, id); say(id, /^(Nhà|Bể) 2 /); });
});

test('sửa ô sai trong sơ đồ và xét lời nói', () => {
  const o = { 'b7-mt-exchange-tt4': [/^Giữ lại hết/, /^Thải carbon dioxide/], 'b7-ps-equation-tt4': [/^Lấy nước và oxygen/, /carbon dioxide làm nguyên liệu/], 'b7-resp-process-tt4': [/ban đêm$/, /cả ban ngày lẫn ban đêm/], 'b7-wn-diet-tt4': [/^Vitamin/, /không cung cấp năng lượng/], 'b7-pt-vessels-tt4': [/mạch gỗ/, /mạch rây/], 'b7-ae-matter-tt3': [/^Thận/, /^Tim/], 'b7-gr-define-tt4': [/^Ngài/, /nhộng trong kén rồi tới ngài/], 'b7-hc-graph-tt4': [/giảm 4 cm/, /đo hay ghi nhầm/], 'b7-me-expr-tt4': [/^Béo: 4/, /280/] };
  Object.entries(o).forEach(([id, [sai, dung]]) => { assert.equal(D(id).o.filter((x) => sai.test(x.vi)).length, 1, id); say(id, dung); });
  say('b7-mt-energy-tt4', /^Minh sai/); say('b7-wn-water-tt4', /^Bình sai/); say('b7-me-compare-tt4', /^Linh sai/); say('b7-cu-plant-tt3', /đất ẩm sang trái, giữ nguyên lỗ sáng$/); say('b7-wb-split-tt4', /để hở lá, cân lúc đầu và lúc cuối$/); say('b7-lb-tropism-tt4', /^Phía khuất nắng dài nhanh hơn/); say('b7-tr-climate-tt4', /một lá mầm/);
  QS.forEach((q) => assert.doesNotMatch(q.prompt.en + q.explain.en, /assumed/, q.id));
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
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 17, day: 9, quat: 4, cot: 5, gap: 4, 'nhiet-ke': 2, 'tam-giac-goc': 1 });
});
