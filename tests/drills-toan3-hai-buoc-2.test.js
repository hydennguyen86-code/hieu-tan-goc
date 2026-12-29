/* Bộ luyện Toán 3 hai bước, phần 2 (drills/toan3-hai-buoc-2.js): 27 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan3HaiBuoc2Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.3, msg + ': ' + a + ' ≠ ' + b);

test('khung: 5 bộ, 27 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.skillMap.toan3);
  assert.equal(SETS.length, 5); assert.equal(QS.length, 54); assert.equal(new Set(QS.map((q) => q.id)).size, 54);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 27);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan3-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 3 · /); assert.match(s.title.en, /^Maths 3 · /);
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
  at.forEach((n) => assert.ok(n >= 10 && n <= 17, at.join()));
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

const o = (id) => D(id).dong.join('').split('#').length - 1;   // số ô tô đậm
const ca = (id) => D(id).dong.join('').length;                 // cả hình
const tron = (n, h) => Math.floor((n + h / 2) / h) * h;
const sos = (q) => q.options.map((x) => [nums(x.text.vi)[0], !!x.correct]);

test('nghĩ ngược: tính lại đáp án từ số liệu của hình và của đề', () => {
  const ve = bar('dc-conclude-tt3'), the = bar('ch-make-tt3'), g = D('ts-solve-tt3').mat.map((m) => m.gio * 60 + m.phut), t = D('km-unit-tt3'), d = D('n5-compare-tt3').o.map((x) => nums(x)[0]);
  kq({
    'n4-read-tt3': 8007, 'n5-read-tt3': 40702 + 3000, 'md-meaning-tt3': o('md-meaning-tt3') / 6, 'md-rem-tt3': 7 * 5 + 3, 'fr-compare-tt3': o('fr-compare-tt3') - ca('fr-compare-tt3') / 4, 'fr-of-tt3': 9 * 4 / 6,
    'ex-order-tt3': (39000 - 15000) / 3, 'ex-left-tt3': 8 * 5 - 24, 'mm-add-sub-tt3': 7000 - 2 * nums(D('mm-add-sub-tt3').duong[0].chang[0])[0], 'mm-mul-div-tt3': 2000 * 4 / 2, 'mm-zeros-tt3': 3000 / 5,
    'fu-addsub-tt3': 47 + 38 + 15, 'fu-muldiv-tt3': 27 / 3 * 4, 'tm-scale-tt3': o('tm-scale-tt3') * 3, 'tm-ratio-tt3': 48 / (48 - 40), 'ts-solve-tt3': (g[1] - g[0]) / 6,
    'dc-conclude-tt3': 100 - sum(ve), 'ch-make-tt3': the[1] + the[2], 'km-convert-tt3': 2000 - nums(D('km-convert-tt3').duong[0].chang[0])[0], 'km-unit-tt3': (t.den - t.tu) * 10
  });
  assert.ok(100 - sum(ve) < Math.max(...ve)); say('dc-conclude-tt3', /không phải/); assert.equal(o('fr-equal-tt3') / (ca('fr-equal-tt3') - 4), 1 / 2); say('fr-equal-tt3', /^1\/2/); assert.equal(o('fr-equal-tt3') / ca('fr-equal-tt3'), 1 / 3); assert.equal(o('fr-compare-tt3') / ca('fr-compare-tt3'), 1 / 3);
  assert.equal(sum(col('ch-kind-tt3', 1).slice(0, 2)), 15); say('ch-kind-tt3', /^Không thể$/); say('ts-plan-tt3', /buổi chiều$/);
  // chữ số bị che: chỉ một chữ số hợp
  const h = [...Array(10).keys()].filter((x) => 3050 + x * 100 > 3680 && 3050 + x * 100 < 3810); assert.deepEqual(h, [nums(right(byId['n4-compare-tt3']).text.vi)[0]]);
  // đổi chỗ đúng cặp thì dãy tăng, đổi cặp khác thì không
  const tang = (a) => a.every((x, i) => !i || x > a[i - 1]);
  byId['n5-compare-tt3'].options.forEach((x) => { const [p, q] = nums(x.text.vi), e = d.map((n) => (n === p ? q : n === q ? p : n)); assert.equal(tang(e), !!x.correct, x.text.vi); });
  sos(byId['n4-round-tt3']).forEach(([n, c]) => assert.equal(tron(n, 100) === 3600, c, n)); sos(byId['n5-round-tt3']).forEach(([n, c]) => assert.equal(tron(n, 1000) !== 48000, c, n));
});

test('chọn phương án: đúng một hàng của bảng đạt, và đó là đáp án', () => {
  const tinh = (s) => s.split(' ').join('').match(/^(\d+)([×:+])(\d+)([×:])(\d+)$/).slice(1), gt = (c) => { const [a, p, b, q, e] = tinh(c); const f = (x, k, y) => (k === '×' ? x * y : k === ':' ? x / y : x + y); return p === '+' ? +a + f(+b, q, +e) : f(f(+a, p, +b), q, +e); };
  const so = (r) => r.map((c) => nums(c)[0]);
  const luat = {
    'n4-compare-tt4': (r) => so(r)[1] > 4560 && so(r)[1] < 4650, 'n5-compare-tt4': (r) => so(r)[1] > 72100 && so(r)[1] < 72500, 'md-meaning-tt4': (r) => so(r)[1] * so(r)[2] === 36 && so(r)[2] > 5,
    'mm-add-sub-tt4': (r) => so(r)[1] + so(r)[2] === 50000 && Math.abs(so(r)[1] - so(r)[2]) === 10000, 'ex-left-tt4': (r) => gt(r[1]) === 9000 * 2 / 3, 'ts-solve-tt4': (r) => so(r)[1] + so(r)[2] > 50 && so(r)[2] > so(r)[1],
    'ch-kind-tt4': (r) => { const [, d, x, v] = so(r); return d > 0 && d < d + x + v && v === 0; }, 'tm-ratio-tt4': (r) => so(r)[2] / so(r)[1] === 5,
    'n5-read-tt4': (r) => { const s = String(so(r)[0]), i = s.indexOf('5'); return so(r)[1] !== 5 * 10 ** (s.length - 1 - i); },
    'fu-muldiv-tt4': (r) => { const m = r[1].replace('?', r[2]).match(/(\d+)([×:])(\d+)=(\d+)/); return (m[2] === '×' ? m[1] * m[3] : m[1] / m[3]) !== +m[4]; },
    'km-unit-tt4': (r) => /bàn/.test(r[0].vi) && /km/.test(r[1])
  };
  Object.entries(luat).forEach(([id, f]) => { const ds = D(id).hang.map(f), i = ds.indexOf(true); assert.equal(ds.filter(Boolean).length, 1, id); if (id === 'km-unit-tt4') return say(id, /bàn học/); const ten = D(id).hang[i][0].vi || D(id).hang[i][0]; assert.ok(right(byId[id]).text.vi.endsWith(ten), id + ' ' + ten); });
  const cat = D('fr-compare-tt4').hang.map((r) => 24 / +(r[1].vi || r[1]).split('/')[1]); kq({ 'fr-compare-tt4': Math.max(...cat) - Math.min(...cat) });
});

test('xét lời nói và tìm chỗ sai: số trong đáp án đúng với số liệu', () => {
  const b = (id) => D(id).o.map((x) => nums(x)), tr = (id) => D(id).hang.map((r) => r.soHinh * D(id).moiHinh);
  assert.deepEqual([b('n4-read-tt4')[0][1] + b('n4-read-tt4')[1][1] + b('n4-read-tt4')[2][1], b('n4-read-tt4')[3][0]], [9054, 954]); say('n4-read-tt4', /hàng trăm/);
  assert.equal(tron(6450, 100), 6500); say('n4-round-tt4', /6 500$/); assert.equal(tron(63820, 10000), 60000); say('n5-round-tt4', /thay vì nhìn chữ số hàng nghìn/);
  assert.deepEqual([Math.floor(29 / 6), 29 % 6], [4, 5]); say('md-rem-tt4', /^Cộng thêm 1 hộp/); assert.equal(o('fr-equal-tt4') / ca('fr-equal-tt4'), 1 / 2); say('fr-equal-tt4', /1\/2$/);
  const k = tr('fr-of-tt4'); assert.deepEqual([k[0] / 4, k[1] / 3], [6, 6]); say('fr-of-tt4', /mỗi bạn 6 cuốn/); const c = tr('dc-conclude-tt4'); assert.equal(c[1] - c[0], 6); say('dc-conclude-tt4', /hơn 6 chậu/);
  assert.equal((40 - 6) * 4, 136); say('ex-order-tt4', /^Tính phép trừ trước/); assert.equal(tr('mm-mul-div-tt4')[0], 20000); say('mm-mul-div-tt4', /20 000 đồng/); assert.equal(500 * 8, 4000); say('mm-zeros-tt4', /thiếu một chữ số 0/);
  assert.deepEqual(D('fu-addsub-tt4').cot.map((x) => x.do), [36, 28]); say('fu-addsub-tt4', /số bị trừ trừ đi hiệu/); assert.equal((45 - 9) / 6, 6); say('ts-plan-tt4', /^Cộng thêm 9/);
  const y = bar('tm-scale-tt4'); assert.equal(y[2] / 3, y[0]); say('tm-scale-tt4', /của An/); say('ch-make-tt4', /3 bóng cam/); assert.equal(900 + 950 - 1750, 100); say('km-convert-tt4', /^Tuyến A ngắn hơn 100 m/);
});

test('hình vẽ đúng số liệu: cột, nhiệt kế, đồng hồ, thước, biểu đồ tranh, lưới', () => {
  let n = 0;
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; n++;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tranh') assert.equal(parts(q, 'data-part="icon"').length + parts(q, 'data-part="half"').length / 2, sum(h.hang.map((r) => r.soHinh)), id);
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
  });
  assert.equal(n, 38);
});
