/* Bộ luyện Toán 3 hai bước (drills/toan3-hai-buoc-1.js): 20 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án hợp điều kiện hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan3HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.3, msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 20 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.skillMap.toan3);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 40); assert.equal(new Set(QS.map((q) => q.id)).size, 40);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 20);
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
  at.forEach((n) => assert.ok(n >= 7 && n <= 13, at.join()));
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

test('nghĩ ngược: tính lại đáp án từ số liệu của hình và của đề', () => {
  const de = (id) => nums(byId[id].prompt.vi), chang = (id) => D(id).duong[0].chang.map((c) => nums(c)[0]).filter((x) => x !== undefined), phut = (id) => D(id).mat[0].gio * 60 + D(id).mat[0].phut;
  const o = D('pa-area-tt3').dong.join('').split('#').length - 1, gia = col('mo-count-tt3', 1), km = col('o5-sub-tt3', 1), t = D('ms-convert-tt3');
  kq({
    'mo-count-tt3': (gia[0] + gia[1]) / 4, 'mo-change-tt3': 50000 - 9000 - 14000, 'o4-addsub-tt3': 5000 - sum(chang('o4-addsub-tt3')), 'o4-muldiv-tt3': 6480 / 4 * 3,
    'ms-convert-tt3': (t.den - t.tu) * 10 + 15, 'ms-unit-tt3': D('ms-unit-tt3').cot[0].do - 6, 'pa-peri-tt3': 28 / 2 - 9, 'pa-area-tt3': (42 - o) / 3, 'pa-which-tt3': (24 / 4 + 4) * 2,
    'dt-read-tt3': 37 - col('dt-read-tt3', 1)[0], 'dt-calc-tt3': sum(D('dt-calc-tt3').hang.map((r) => r.soHinh)) * 5 + 16, 'o5-add-tt3': 65000 - 14750 - 18650, 'o5-sub-tt3': 30000 - sum(km),
    'o5-story-tt3': 23400 * 2 + 5200, 'm5-mul-tt3': 80000 - 12500 * 6, 'm5-div-tt3': 12045 * 6 + 4, 'm5-story-tt3': 12400 * 6 - 19400
  });
  assert.deepEqual(de('mo-change-tt3'), [1, 14000, 1, 1, 50000, 9000]); assert.deepEqual(de('m5-mul-tt3').filter((x) => x > 1), [80000, 6, 12500]); assert.deepEqual(de('o5-story-tt3'), [23400, 5200]);
  const gio = (id, m) => assert.deepEqual(nums(right(byId[id]).text.vi), [Math.floor(m / 60), m % 60], id);
  gio('ck-read-tt3', 12 * 60 + phut('ck-read-tt3') - 75); gio('ck-dur-tt3', phut('ck-dur-tt3') - 45); say('ck-cal-tt3', /^Ngày 29 tháng 4$/);   // 29, 30/4, 1, 2, 3/5
});

test('chọn phương án: đúng một hàng của bảng đạt cả hai điều kiện, và đó là đáp án', () => {
  const luat = {
    'mo-count-tt4': (r) => r[1] * r[2] >= 35000 && r[1] <= 3, 'mo-change-tt4': (r) => 50000 - r[1] >= 15000 && 50000 - r[1] <= 25000,
    'o4-addsub-tt4': (r) => r[1] + r[2] > 6000 && r[1] - r[2] >= 1000, 'pa-peri-tt4': (r) => (r[1] + r[2]) * 2 <= 30 && r[2] >= 5, 'pa-area-tt4': (r) => r[1] * r[2] >= 40 && r[1] <= 9,
    'dt-read-tt4': (r) => r[1] + r[2] >= 50 && r[1] > r[2], 'o5-add-tt4': (r) => r[1] + r[2] >= 55000 && r[2] > r[1], 'o5-story-tt4': (r) => r[1] - r[2] <= 5000 && r[2] > 30000,
    'm5-mul-tt4': (r) => r[1] * r[2] >= 60000 && r[2] <= 4, 'm5-story-tt4': (r) => r[1] * 2000 >= 10000 && r[1] * r[2] <= 85000
  };
  const o = { ...Object.fromEntries(Object.keys(luat).map((id) => [id, D(id).hang.map((r) => r.map((c) => nums(c)[0]))])) };
  const dat = (id, ds) => { const i = ds.indexOf(true); assert.equal(ds.filter(Boolean).length, 1, id); const ten = D(id).hang[i][0].vi || D(id).hang[i][0]; assert.ok(right(byId[id]).text.vi.endsWith(ten), id + ' ' + ten); };
  Object.entries(luat).forEach(([id, f]) => dat(id, o[id].map(f)));
  const m = (c) => { const [h, p] = String(c.vi || c).split(':').map(Number); return h * 60 + p; }, ngay = (c) => { const [d, t] = String(c.vi || c).split('/').map(Number); return d + (t === 5 ? 30 : 0); }, ml = (c) => nums(c)[0] * (/ml/.test(c.vi || c) ? 1 : 1000);
  dat('ck-dur-tt4', D('ck-dur-tt4').hang.map((r) => m(r[2]) - m(r[1]) <= 40 && m(r[2]) < 8 * 60 + 15));
  dat('ck-cal-tt4', D('ck-cal-tt4').hang.map((r) => ngay(r[2]) - ngay(r[1]) + 1 >= 6 && ngay(r[2]) < 35));
  dat('ms-convert-tt4', D('ms-convert-tt4').hang.map((r) => ml(r[1]) - ml(r[2]) >= 600 && ml(r[1]) <= 1000));
});

test('tìm chỗ sai: bài làm trong hình sai đúng chỗ đáp án nói', () => {
  const o = (id) => D(id).o.map((x) => nums(x)); const c = D('dt-calc-tt4');
  assert.deepEqual(o('o4-muldiv-tt4')[1], [1205, 3, 3605]); assert.equal(1205 * 3 - 3605, 10); say('o4-muldiv-tt4', /hàng chục/);
  assert.deepEqual([o('o5-sub-tt4')[1][0], o('o5-sub-tt4')[3][0]], [23400 + 18600, 38000]); assert.equal(38000 - (70000 - 42000), 10000); say('o5-sub-tt4', /chục nghìn/);
  assert.equal(o('m5-div-tt4')[1][0], 840); assert.equal(48240 / 6, 8040); say('m5-div-tt4', /chữ số 0/);
  assert.equal(sum(c.cot.map((x) => x.so / c.vach)), 15); say('dt-calc-tt4', /mỗi vạch là 5/); say('ck-read-tt4', /cộng 12/); say('ms-unit-tt4', /1 000 g/);
  assert.equal((D('pa-which-tt4').dong.join('').split('#').length - 1) * 2, 30); say('pa-which-tt4', /diện tích/);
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
  assert.equal(n, 30);
});
