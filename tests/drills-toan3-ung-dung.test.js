/* Bộ luyện Toán 3 trong đời thực (drills/toan3-ung-dung-1.js … -3.js): 58 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-ung-dung-1.js', 'drills/toan3-ung-dung-2.js', 'drills/toan3-ung-dung-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([1, 2, 3].flatMap((i) => KL['toan3UngDung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.3, msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.skillMap.toan3);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan3-ud-[a-z-]+$/); assert.match(s.title.vi, /^Toán 3 · /); assert.match(s.title.en, /^Maths 3 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']);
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
  at.forEach((n) => assert.ok(n >= 24 && n <= 34, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Số trong ô: bỏ khoảng trắng nhóm nghìn. */
const num = (c) => +String(c.vi || c).replace(/(\d) (?=\d{3})/g, '$1').match(/\d+/)[0];
const col = (id, i) => byId[id].data.hang.map((r) => num(r[i]));
const bar = (id) => byId[id].data.cot.map((c) => c.so);
const deg = (id) => byId[id].data.cot.map((c) => c.do);
const icons = (id) => byId[id].data.hang.map((r) => r.soHinh * byId[id].data.moiHinh);
const legs = (id) => byId[id].data.duong.map((d) => d.chang.reduce((a, c) => a + num(c) * (/km/.test(c.vi) ? 1000 : 1), 0));
const clock = (id, i) => byId[id].data.mat[i].gio * 60 + byId[id].data.mat[i].phut;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const hm = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

test('tính lại đáp án từ số liệu của hình và của đề', () => {
  const D = (id) => byId[id].data, th = (id) => D(id).den - D(id).tu, cells = (id) => D(id).dong.join('').split('#').length - 1, W = (id) => D(id).dong[0].length, H = (id) => D(id).dong.length;
  const ans = {
    'mo-change-tt1': 50000 - col('mo-change-tt1', 1)[1], 'mo-change-tt2': 100000 - col('mo-change-tt2', 1)[0] - col('mo-change-tt2', 1)[1],
    'n4-round-tt1': Math.round(col('n4-round-tt1', 1)[1] / 100) * 100, 'n4-round-tt2': 4700 + 3200, 'o4-addsub-tt2': legs('o4-addsub-tt2')[0] - 940,
    'o4-muldiv-tt1': 6 * col('o4-muldiv-tt1', 1)[0], 'o4-muldiv-tt2': 3624 / 4, 'n5-read-tt2': 60000 - 6000, 'n5-round-tt1': Math.round(col('n5-round-tt1', 1)[1] / 1000) * 1000, 'n5-round-tt2': 50000 + 30000,
    'o5-add-tt1': sum(col('o5-add-tt1', 1)), 'o5-add-tt2': col('o5-add-tt2', 1)[0] + col('o5-add-tt2', 1)[1], 'o5-sub-tt2': 50000 - sum(col('o5-sub-tt2', 1)), 'o5-story-tt1': 24600 - 5800,
    'ck-dur-tt1': clock('ck-dur-tt1', 1) - clock('ck-dur-tt1', 0), 'm5-mul-tt1': 4 * col('m5-mul-tt1', 1)[0], 'm5-mul-tt2': 3 * col('m5-mul-tt2', 1)[0] + col('m5-mul-tt2', 1)[1],
    'm5-div-tt2': Math.floor(col('m5-div-tt2', 1)[0] / 6), 'm5-story-tt1': 65000 / 5 * 3, 'ts-solve-tt2': sum(bar('ts-solve-tt2')) / 4,
    'md-meaning-tt1': sum(icons('md-meaning-tt1')), 'md-meaning-tt2': bar('md-meaning-tt2')[2] / 4, 'md-rem-tt2': Math.floor((34 - 7) / 6), 'tm-scale-tt1': 4 * bar('tm-scale-tt1')[0],
    'tm-scale-tt2': icons('tm-scale-tt2')[0] * 6 / 5, 'tm-ratio-tt1': bar('tm-ratio-tt1')[1] / bar('tm-ratio-tt1')[0], 'fr-of-tt1': bar('fr-of-tt1')[1] / 4, 'fr-of-tt2': sum(icons('fr-of-tt2')) / 5,
    'ms-convert-tt1': th('ms-convert-tt1') * 10, 'ms-convert-tt2': th('ms-convert-tt2') * 20, 'ms-unit-tt1': deg('ms-unit-tt1')[1] - deg('ms-unit-tt1')[0], 'km-convert-tt1': legs('km-convert-tt1')[0],
    'km-convert-tt2': legs('km-convert-tt2')[1] - legs('km-convert-tt2')[0], 'pa-peri-tt1': 2 * (W('pa-peri-tt1') + H('pa-peri-tt1')), 'pa-area-tt1': cells('pa-area-tt1'), 'pa-area-tt2': 2 * cells('pa-area-tt2'),
    'mm-add-sub-tt1': bar('mm-add-sub-tt1')[0] + bar('mm-add-sub-tt1')[1], 'mm-add-sub-tt2': legs('mm-add-sub-tt2')[0] - legs('mm-add-sub-tt2')[1], 'mm-mul-div-tt1': 3 * icons('mm-mul-div-tt1')[0],
    'mm-mul-div-tt2': (30000 + 15000) / 5, 'mm-zeros-tt2': 4000 * 5, 'ex-order-tt2': bar('ex-order-tt2')[0] + 3 * bar('ex-order-tt2')[1], 'fu-addsub-tt1': 95 - sum(bar('fu-addsub-tt1')), 'fu-addsub-tt2': (45000 + 35000) / 2,
    'dt-read-tt1': col('dt-read-tt1', 2)[0], 'dt-read-tt2': sum(col('dt-read-tt2', 1)), 'dt-calc-tt1': icons('dt-calc-tt1')[1] - icons('dt-calc-tt1')[2], 'sm-circle-tt1': th('sm-circle-tt1') / 2, 'sm-circle-tt2': 2 * (7 - 4),
    'sm-compose-tt1': cells('sm-compose-tt1') + (D('sm-compose-tt1').dong.join('').split('n').length - 1) / 2, 'sy-axis-tt1': 2 * cells('sy-axis-tt1'), 'sy-solid-tt1': 6 + 6,
    'as-shape-tt1': W('as-shape-tt1') - H('as-shape-tt1'), 'mp-between-tt1': legs('mp-between-tt1')[0], 'mp-mid-tt1': (D('mp-mid-tt1').tu + D('mp-mid-tt1').den) / 2, 'mp-mid-tt2': 18 / 2
  };
  assert.ok(Object.keys(ans).length >= 50);
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => assert.equal(num(right(byId[id]).text[g]), v, id + ' ' + g)));
  const says = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
  const g = byId['ck-dur-tt2'].data.hang, d = g.map((r) => hm(r[2]) - hm(r[1])); assert.equal(d[1] - d[0], 25); says('ck-dur-tt2', /^25 phút/);
  assert.equal(clock('ck-read-tt1', 0) + 720, 15 * 60 + 52); says('ck-read-tt1', /15 giờ 52/); assert.equal((3 + 12) % 7, 1); says('ck-cal-tt1', /Thứ Hai/);
  assert.equal(18245 % 6, 5); says('m5-div-tt2', /dư 5/); assert.equal(28035 / 7, 4005); assert.equal(3685 + 2475, 6160); assert.equal(80000 - 26450, 53550);
  assert.equal(cells('fr-equal-tt1') * 4, W('fr-equal-tt1') * H('fr-equal-tt1')); says('fr-equal-tt1', /^1\/4/);
  const min = col('n4-compare-tt1', 1), max = col('n5-compare-tt1', 1); says('n4-compare-tt1', new RegExp(String(Math.min(...min)).replace(/(\d)(\d{3})$/, '$1 $2'))); says('n5-compare-tt1', new RegExp(String(Math.max(...max)).replace(/(\d)(\d{3})$/, '$1 $2')));
  const j = icons('dc-conclude-tt2'); j[1] += 12; assert.equal(j.indexOf(Math.max(...j)), 1); says('dc-conclude-tt2', new RegExp('dứa.* ' + j[1] + ' ly'));
  assert.equal(bar('dc-conclude-tt1')[3] - bar('dc-conclude-tt1')[0], 30); assert.equal(D('ro-clock-tt1').mat[0].gio, 9); says('ro-clock-tt1', /^IX$/); assert.equal(D('ro-clock-tt2').mat[1].gio - D('ro-clock-tt2').mat[0].gio, 3); says('ro-clock-tt2', /XI.*3 giờ/);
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
  assert.ok(n >= 75, String(n));
});
