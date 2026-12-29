/* Bộ luyện Sinh học 7 trong đời thực (drills/sinhhoc7-ung-dung-1.js, -2.js, -3.js): 52 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc7-ung-dung-1.js', 'drills/sinhhoc7-ung-dung-2.js', 'drills/sinhhoc7-ung-dung-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(['sinhhoc7UngDung1Drills', 'sinhhoc7UngDung2Drills', 'sinhhoc7UngDung3Drills'].flatMap((g) => KL[g]));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 52 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^sinhhoc7$/.test(s.course));
  assert.equal(SETS.length, 6); assert.equal(QS.length, 104); assert.equal(new Set(QS.map((q) => q.id)).size, 104);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 52);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinhhoc7-ud-[a-z-]+$/); assert.match(s.title.vi, /^Sinh học 7 · /); assert.match(s.title.en, /^Biology 7 · /);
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
  at.forEach((n) => assert.ok(n >= 20 && n <= 32, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Số đầu tiên trong chuỗi: dấu phẩy hoặc dấu chấm thập phân, khoảng trắng nhóm nghìn. */
const val = (c) => +/\d+(?: \d{3})*(?:[.,]\d+)?/.exec(String(c.vi || c))[0].replace(/ /g, '').replace(',', '.');
const D = (id) => byId[id].data;
const cell = (id, r, c) => val(D(id).hang[r][c]);
const bar = (id, i) => D(id).cot[i].so;
const dot = (id, i) => D(id).diem[i].so;
const pie = (id, i) => D(id).phan[i].so;
const sum = (a) => a.reduce((x, y) => x + y, 0);

test('tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  const nl = (p, c, f) => 4 * p + 4 * c + 9 * f, bx = D('b7-ft-volume-tt1');
  const ans = {
    'b7-mt-energy-tt2': 200 * (pie('b7-mt-energy-tt2', 1) - pie('b7-mt-energy-tt2', 0)) / 100, 'b7-ps-equation-tt2': 18 / 3 * 5, 'b7-resp-process-tt2': 30 * 1.5 * 2, 'b7-resp-link-tt1': bar('b7-resp-link-tt1', 0) - bar('b7-resp-link-tt1', 1),
    'b7-wn-water-tt1': 50 * pie('b7-wn-water-tt1', 0) / 100, 'b7-sr-calc-tt1': cell('b7-sr-calc-tt1', 0, 1) - cell('b7-sr-calc-tt1', 1, 1) + cell('b7-sr-calc-tt1', 2, 1) - cell('b7-sr-calc-tt1', 3, 1), 'b7-sr-calc-tt2': 0.8 * 1.5 * 1000, 'b7-sr-refill-tt1': sum([0, 1, 2, 3].map((i) => bar('b7-sr-refill-tt1', i))),
    'b7-pt-vessels-tt2': 9 / 30 * 50, 'b7-ae-gas-tt2': 500 * (bar('b7-ae-gas-tt2', 0) - bar('b7-ae-gas-tt2', 1)) / 100, 'b7-ae-matter-tt2': 55 * 40 - 1300,
    'b7-lb-angle-tt1': 180 - D('b7-lb-angle-tt1').goc, 'b7-lb-tropism-tt1': dot('b7-lb-tropism-tt1', 3) - dot('b7-lb-tropism-tt1', 0), 'b7-lb-tropism-tt2': (27 - 11) / (6 - 2), 'b7-db-rabies-tt2': 15 - 7,
    'b7-gr-meristem-tt2': D('b7-gr-meristem-tt2').den - D('b7-gr-meristem-tt2').tu - 2, 'b7-me-expr-tt1': nl(...[0, 1, 2].map((r) => cell('b7-me-expr-tt1', r, 1))), 'b7-me-expr-tt2': nl(6, 10, 6), 'b7-me-compare-tt1': bar('b7-me-compare-tt1', 2) - bar('b7-me-compare-tt1', 0), 'b7-me-compare-tt2': nl(10, 32, 18) - nl(10, 40, 10),
    'b7-ft-volume-tt1': bx.dai * bx.rong * 3, 'b7-lw-ratio-tt1': 6 * 20 / 12, 'b7-wb-split-tt1': 120 * (pie('b7-wb-split-tt1', 0) - pie('b7-wb-split-tt1', 1)) / 100, 'b7-wb-split-tt2': (64 - 16) / 4, 'b7-wb-uptake-tt1': cell('b7-wb-uptake-tt1', 1, 1) - cell('b7-wb-uptake-tt1', 0, 1),
    'b7-sg-chance-tt1': bar('b7-sg-chance-tt1', 2) / 50 * 100, 'b7-rp-flower-tt2': 36 / 45 * 100, 'b7-dl-schedule-tt1': (bar('b7-dl-schedule-tt1', 2) - bar('b7-dl-schedule-tt1', 1)) * 200, 'b7-dl-schedule-tt2': 8 * 15, 'b7-cr-percent-tt1': bar('b7-cr-percent-tt1', 0) - bar('b7-cr-percent-tt1', 2)
  };
  assert.ok(Object.keys(ans).length >= 30);
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => near(val(right(byId[id]).text[g]), v, id + ' ' + g + ' = ' + right(byId[id]).text[g], 1e-6)));
});

test('đáp án bằng chữ khớp số liệu của hình', () => {
  const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
  const tang = (id) => D(id).diem.slice(1).map((d, i) => d.so - dot(id, i)), dinh = (a) => a.indexOf(Math.max(...a));
  assert.equal(dinh(tang('b7-hc-graph-tt1')), 2); assert.equal(tang('b7-hc-graph-tt1')[2], 10); say('b7-hc-graph-tt1', /12 đến 13 tuổi.*10 cm/);
  assert.equal(dinh(tang('b7-lw-transpire-tt1')), 1); assert.equal(tang('b7-lw-transpire-tt1')[1], 6); say('b7-lw-transpire-tt1', /2h đến 4h.*6 mL/);
  assert.deepEqual(tang('b7-lb-tropism-tt1'), [10, 10, 5]); say('b7-lb-tropism-tt1', /ngày 5 đến ngày 7/);
  assert.equal(dinh(D('b7-ps-factors-tt1').diem.map((d) => d.so)), 2); assert.equal(dot('b7-ps-factors-tt1', 4), 0); say('b7-ps-factors-tt1', /30 °C.*50 °C/);
  assert.equal(dinh(D('b7-gr-factors-tt1').diem.map((d) => d.so)), 2); say('b7-gr-factors-tt1', /^30 °C/);
  const vong = D('b7-tr-climate-tt1').cot.map((c) => c.so); assert.equal(vong.indexOf(Math.min(...vong)), 2); assert.equal(Math.max(...vong) - Math.min(...vong), 5); say('b7-tr-climate-tt1', /2022.*5 mm/);
  const lech = [0, 1, 2].map((r) => Math.abs(cell('b7-ei-conditions-tt1', r, 1) - 37.5)); assert.equal(dinh(lech), 1); say('b7-ei-conditions-tt1', /^Máy 2/);
  const gio = (s) => { const [h, m] = s.split(':').map(Number); return ((h + m / 60) - 18 + 24) % 24; };
  const toi = D('b7-dl-photoperiod-tt1').hang.map((r) => { const [a, b] = String(r[1].vi || r[1]).split('–').map(gio); return Math.max(a, 12 - b); }); assert.deepEqual(toi, [6, 3, 6]); say('b7-dl-photoperiod-tt1', /^Lịch 2.*3 giờ/);
  assert.equal(6 * 4 - 4 * 3, 12); assert.equal(6 * 4 * 2, 4 * 3 * 4); say('b7-ft-volume-tt2', /^Bể 1 lớn hơn 12 dm²/); say('b7-ft-gas-tt1', /^Bể C/); say('b7-cr-percent-tt2', /80%.*60%/); say('b7-ei-stages-tt2', /23\/5/);
});

test('sơ cứu: rửa 15 phút, đi khám ngay, gọi 115 khi có dấu hiệu nặng', () => {
  ['vi', 'en'].forEach((g) => { assert.match(byId['b7-db-rabies-tt1'].explain[g], /15/); assert.match(byId['b7-si-bee-tt2'].explain[g], /115/); });
  assert.match(right(byId['b7-db-rabies-tt1']).text.vi, /^Ô 3 sai/); assert.match(right(byId['b7-wb-whole-tt2']).text.vi, /Ngừng tập ngay.*người lớn/);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((p) => p.so)), 100, id);
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  ['bang', 'cot', 'gap', 'quat', 'day'].forEach((k) => assert.ok(dem[k] >= 3, k + ' ' + dem[k]));
});
