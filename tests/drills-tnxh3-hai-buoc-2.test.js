/* Bộ luyện Tự nhiên và Xã hội 3 hai bước, phần 2 (drills/tnxh3-hai-buoc-2.js): 33 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; tính lại từng số (mét, giờ, nhịp tim, mm, ô lá, tiền); đi thử các phương; mỗi bảng chỉ một dòng đạt; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh3HaiBuoc2Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 33 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 66); assert.equal(new Set(QS.map((q) => q.id)).size, 66);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 33);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-hb-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · Hai bước: /); assert.match(s.title.en, /^Science 3 · Two steps: /);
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
  at.forEach((n) => assert.ok(n >= 10 && n <= 23, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Mọi số trong chuỗi; khoảng trắng nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân, "−" là số âm. */
const nums = (c) => (String(c.vi || c).match(/−?\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace('−', '-').replace(',', '.'));
const D = (id) => byId['s3-' + id].data;
const col = (id, c) => D(id).hang.map((r) => nums(r[c])[0]);
const sum = (a) => a.reduce((x, y) => x + y, 0);
const bar = (id) => D(id).cot.map((c) => c.so);
const say = (id, re) => assert.match(right(byId['s3-' + id]).text.vi, re, id);
const kq = (ans) => Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => { const x = nums(right(byId['s3-' + id]).text[g])[0]; assert.ok(Math.abs(x - v) < 1e-9, id + ' ' + g + ' ' + x + ' ≠ ' + v); }));

/** Bảng có đúng một dòng đạt; trả về tên dòng đó và kiểm nó nằm trong đáp án đúng. */
const mot = (id, dat) => { const r = D(id).hang.filter((h) => dat(h.map((c) => c.vi || c))); assert.equal(r.length, 1, id); const t = r[0][0].vi || r[0][0]; assert.ok(right(byId['s3-' + id]).text.vi.toLowerCase().includes(t.toLowerCase()), id + ' ' + t); };
const n0 = (c) => nums(c)[0];
const PH = ['bắc', 'đông', 'nam', 'tây'], quay = (p, k) => PH[(PH.indexOf(p) + k + 4) % 4]; // k góc vuông theo chiều kim đồng hồ

test('độ dài, giờ, tiền, nhịp tim, mưa: tính lại', () => {
  const [[, a, b], [, c]] = D('sr-length-tt3').hang.map((r) => r.map(n0)), w = bar('uw-apply-tt4'), nc = D('sr-length-tt4').duong[0].chang.map(n0), bong = bar('ss-clock-tt3'), tim = bar('pc-table-tt3'), mua = bar('rg-data-tt3');
  kq({ 'sr-length-tt3': a + b - c, 'uw-apply-tt4': w[0] - w[2], 'hf-protect-tt4': 2028 - 5, 'pc-count-tt3': 84 / 4, 'rc-read-tt3': 80 - 15, 'rg-data-tt3': 70 - sum(mua), 'sh-enough-tt4': sum(bar('sh-enough-tt4').map((h) => Math.max(0, 9 - h))), 'dl-season-tt4': (24 - 11) - (24 - 13), 'wc-tally-tt4': 31 - (3 * 5 + 2) - 6 });
  assert.equal(sum(nc) - 1000, 130); say('sr-length-tt4', /dài hơn 1 km là 130 m$/);
  assert.equal(bong.indexOf(Math.min(...bong)), 1); assert.equal(bong[2] - bong[1], 60); say('ss-clock-tt3', /^12 giờ trưa, ngắn hơn 60 cm$/);
  assert.equal(tim.indexOf(Math.max(...tim)), 1); assert.equal(tim[1] - tim[2], 45); say('pc-table-tt3', /^Vừa chạy xong, cao hơn 45/);
  const du = D('pc-table-tt4').hang.map((r) => n0(r[3]) - n0(r[1])); assert.deepEqual(du, [18, 2, 18]); say('pc-table-tt4', /Chi gần với lúc nghỉ nhất$/);
  const day = D('sh-hours-tt3').mat[0].gio; assert.equal(24 + day - 10, 21); say('sh-hours-tt3', /^21 giờ/);
  const [ngu, thuc] = D('sh-hours-tt4').mat.map((m) => m.gio); assert.equal(24 - (ngu + 2) + thuc, 9); say('sh-hours-tt4', /^Ngủ 9 giờ và vẫn vừa đủ/);
  const m = D('dl-time-tt3').mat[0]; assert.equal(m.gio * 60 + m.phut + 13 * 60 + 10, 18 * 60 + 40); say('dl-time-tt3', /^18 giờ 40 phút$/); assert.equal(24 * 60 - (13 * 60 + 20), 10 * 60 + 40); say('dl-time-tt4', /10 giờ 40 phút$/);
  const ph = (c) => { const [g, p] = (c.vi || c).split(':').map(Number); return g * 60 + p; }, ng = D('dl-season-tt3').hang.map((r) => ph(r[2]) - ph(r[1])); assert.equal(ng[0] - ng[1], 150); assert.ok(ng[1] < 720); say('dl-season-tt3', /^Dài hơn 2 giờ 30 phút, Ngày 2 là mùa đông$/);
  assert.equal(D('rc-read-tt4').den * 10 - 78, 22); say('rc-read-tt4', /chậm hơn 22 mm$/);
  const [xoi, sua] = col('bb-money-tt3', 1); assert.equal(29000 - xoi - sua, 6000); kq({ 'bb-money-tt3': 6000 }); assert.equal(50000 - (22000 + 8000 + 4000), 16000); say('bb-money-tt4', /34 000 đồng, trả lại 16 000 đồng$/);
  assert.equal(80 + 80 / 2, 120); say('rg-data-tt4', /120 mm$/);
  const v = D('wc-tally-tt3').hang.map((r) => r.soHinh * 4); assert.equal(sum(v), 30); kq({ 'wc-tally-tt3': v[0] - v[1] - v[2] });
});

test('phương hướng: đi thử từng câu', () => {
  assert.equal(quay('bắc', 2), 'nam'); say('dr-four-tt3', /^Phương nam$/);
  assert.equal(quay(quay('đông', 2), 1), 'bắc'); say('dr-four-tt4', /tay phải là phương bắc$/);
  assert.equal(quay('nam', -1), 'đông'); say('dr-apply-tt3', /^Bên tay trái/);
  assert.equal(quay('bắc', 1), 'đông'); say('dr-map-tt4', /kim đỏ rồi nhìn tay phải$/);
  assert.equal(PH.filter((p) => quay(p, -1) === 'tây').join(), 'bắc'); say('ss-shadow-tt3', /^Hướng bắc$/);
  const o = D('dr-map-tt3').hang[1].map((c) => c.vi); assert.deepEqual(o, ['Nhà xe', 'Sân cờ', 'Y tế']); say('dr-map-tt3', /^Sân cờ/);
});

test('nhiệt độ, lá, thẻ: đọc lại hình', () => {
  const d = (id) => D(id).cot.map((c) => c.do), o = (id) => { const s = D(id).dong.join(''); return s.split('#').length - 1 + s.split('n').length - 1; };
  kq({ 'ct-read-tt3': (d('ct-read-tt3')[0] - 20) / 2, 'la-count-tt3': o('la-count-tt3') - 3 });
  const [s, t] = d('ct-read-tt4'); assert.equal(t - s, 18); say('ct-read-tt4', /18 °C$/);
  const z = d('ct-zones-tt3'); assert.equal(z.indexOf(Math.max(...z)), 1); assert.equal(z.indexOf(Math.min(...z)), 0); say('ct-zones-tt3', /^Nơi Q gần Xích đạo nhất, Nơi P gần cực nhất$/);
  assert.equal(o('la-count-tt4'), 12); say('la-count-tt4', /12 cm², lớn hơn lá M$/);
  const [x, y] = D('la-shade-tt3').hang.map((r) => r.soHinh); assert.equal(y / x, 2); say('la-shade-tt3', /^Cây Y .* gấp 2 lần$/);
});

test('mỗi bảng chỉ có một dòng đạt; việc an toàn', () => {
  mot('hf-fit-tt3', (r) => n0(r[1]) === 2 && n0(r[2]) === 1); mot('sr-safe-tt4', (r) => r[2] === 'Có' && n0(r[1]) <= 900); mot('sh-enough-tt3', (r) => n0(r[1]) >= 9 && r[2] === 'Tắt sớm');
  mot('ct-zones-tt4', (r) => n0(r[1]) >= 18 && n0(r[1]) <= 22 && r[2] === '4 mùa'); mot('wc-chance-tt3', (r) => n0(r[1]) > 0 && n0(r[2]) > 0); mot('rg-measure-tt4', (r) => r[0] === 'Sân trống');
  mot('bb-groups-tt3', (r) => /^Quả/.test(r[0]) && 30000 - 12000 - 9000 - n0(r[1]) >= 2000);
  const lo = D('sr-safe-tt3').hang.filter((r) => r[1].vi === 'Có' && r[2].vi === 'Không').map((r) => r[0].vi); assert.deepEqual(lo, ['Vỉa hè', 'Đèn']); say('sr-safe-tt3', /^Vỉa hè và đèn/);
  D('hm-know-tt3').hang.forEach((r) => assert.equal(r[1].vi === 'Tăng lực', r[2].vi === 'X')); say('hm-know-tt3', /^Nước tăng lực/);
  const l = col('rc-react-tt3', 1); assert.equal(l.indexOf(Math.max(...l)), 1); say('rc-react-tt3', /^Khuya/);
  say('hm-say-no-tt3', /^Nói "Không"/); say('hm-say-no-tt4', /không thử đâu.*tìm thầy cô$/); say('hm-know-tt4', /rượu có hại/);
  QS.forEach((q) => { assert.doesNotMatch(q.prompt.en + q.explain.en, /assumed/, q.id); assert.doesNotMatch(q.options.map((o) => o.text.vi).join(), /nhìn thẳng (lên|vào) Mặt Trời|nhai thử/, q.id); });
});

test('hình vẽ đúng số liệu: cột, nhiệt kế, đồng hồ, biểu đồ tranh', () => {
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; n++;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length + parts(q, 'data-part="half"').length / 2, sum(h.hang.map((r) => r.soHinh)), id);
  });
  assert.equal(n, 41);
});
