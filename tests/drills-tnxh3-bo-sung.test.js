/* Bộ luyện bổ sung TNXH 3 (drills/tnxh3-bo-sung-1.js … -3.js): 58 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh3-bo-sung-1.js', 'drills/tnxh3-bo-sung-2.js', 'drills/tnxh3-bo-sung-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([1, 2, 3].flatMap((i) => KL['tnxh3BoSung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 0.3, msg + ': ' + a + ' ≠ ' + b);

test('khung: 9 bộ, 58 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.skillMap.tnxh3);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 116); assert.equal(new Set(QS.map((q) => q.id)).size, 116);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 58);
  SETS.forEach((s) => {
    assert.match(s.id, /^tnxh3-bs-[a-z-]+$/); assert.match(s.title.vi, /^TNXH 3 · /); assert.match(s.title.en, /^Science 3 · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-de1', l.key + '-de2']);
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

test('tính lại đáp án từ số liệu của hình', () => {
  const day = (r) => hm(r[2]) - hm(r[1]), T = byId['s3-dl-time-de2'].data.hang, hr = col('s3-pc-table-de1', 1).map((a, i) => col('s3-pc-table-de1', 2)[i] - a), rc = col('s3-rc-react-de2', 1);
  const ans = {
    's3-bt-count-de1': sum(col('s3-bt-count-de1', 1)), 's3-sr-length-de1': legs('s3-sr-length-de1')[0], 's3-sr-length-de2': legs('s3-sr-length-de2')[1] - legs('s3-sr-length-de2')[0],
    's3-ss-clock-de2': bar('s3-ss-clock-de2')[3] / bar('s3-ss-clock-de2')[2], 's3-pc-count-de1': 21 * 4, 's3-pc-table-de2': bar('s3-pc-table-de2')[1] - bar('s3-pc-table-de2')[2],
    's3-sh-hours-de1': 24 - (clock('s3-sh-hours-de1', 0) / 60 + 12) + clock('s3-sh-hours-de1', 1) / 60, 's3-sh-enough-de1': bar('s3-sh-enough-de1').filter((h) => h >= 9 && h <= 12).length,
    's3-ct-read-de1': deg('s3-ct-read-de1')[0] - deg('s3-ct-read-de1')[1], 's3-ct-read-de2': Math.max(...deg('s3-ct-read-de2')) - Math.min(...deg('s3-ct-read-de2')),
    's3-la-count-de1': (byId['s3-la-count-de1'].data.dong.join('').match(/#/g)).length, 's3-la-shade-de1': icons('s3-la-shade-de1')[1] - icons('s3-la-shade-de1')[0],
    's3-dl-time-de2': day(T[0]) - day(T[1]), 's3-rc-read-de1': byId['s3-rc-read-de1'].data.den * 10,
    's3-wc-tally-de1': icons('s3-wc-tally-de1')[0] - icons('s3-wc-tally-de1')[2], 's3-rg-measure-de1': byId['s3-rg-measure-de1'].data.den * 10, 's3-rg-data-de1': sum(bar('s3-rg-data-de1')),
    's3-rg-data-de2': col('s3-rg-data-de2', 1)[1] - col('s3-rg-data-de2', 1)[0], 's3-bb-money-de1': 40000 - sum(col('s3-bb-money-de1', 1)), 's3-mh-numbers-de1': col('s3-mh-numbers-de1', 1)[2] - col('s3-mh-numbers-de1', 1)[1],
    's3-pn-table-de1': col('s3-pn-table-de1', 2)[0] - col('s3-pn-table-de1', 1)[0], 's3-pf-grams-de1': bar('s3-pf-grams-de1')[1] * 5, 's3-pf-grams-de2': 1000 - 4 * col('s3-pf-grams-de2', 1)[1],
    's3-tw-convert-de1': bar('s3-tw-convert-de1')[2] / 1000, 's3-tw-save-de1': col('s3-tw-save-de1', 1)[0] - col('s3-tw-save-de1', 1)[1], 's3-tw-save-de2': 3 * (bar('s3-tw-save-de2')[1] - bar('s3-tw-save-de2')[0]),
    's3-bd-picto-de1': sum(icons('s3-bd-picto-de1')), 's3-bd-recycle-de2': sum(bar('s3-bd-recycle-de2')) / 20, 's3-ec-habit-de1': 25 - bar('s3-ec-habit-de1')[0],
    's3-mv-ticket-de1': 2 * sum(col('s3-mv-ticket-de1', 1)), 's3-st-know-de1': col('s3-st-know-de1', 1)[1] - col('s3-st-know-de1', 1)[0]
  };
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => assert.equal(num(right(byId[id]).text[g]), v, id + ' ' + g)));
  const says = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
  assert.equal(hr.indexOf(Math.max(...hr)), 1); says('s3-pc-table-de1', new RegExp('Kiên.*' + hr[1]));
  assert.equal(rc.indexOf(Math.min(...rc)), 1); says('s3-rc-react-de2', new RegExp('Lượt 2.*' + (Math.max(...rc) - Math.min(...rc))));
  assert.equal(clock('s3-dl-time-de1', 1) + 720 - clock('s3-dl-time-de1', 0), 12 * 60 + 20); says('s3-dl-time-de1', /12 giờ 20/);
  assert.equal(clock('s3-ec-plan-de1', 0) + 40, 8 * 60 + 45); says('s3-ec-plan-de1', /8 giờ 45/);
  assert.equal(clock('s3-mv-time-de1', 0) + 50, 10 * 60 + 15); says('s3-mv-time-de1', /10 giờ 15/);
  const m = col('s3-bb-groups-de1', 2); assert.equal(m[0] + m[1] + m[2], 24000); assert.ok(m[0] + m[1] + m[3] > 25000 && 2 * m[0] + m[2] > 25000);
  const tk = col('s3-mv-ticket-de2', 1).length; assert.equal(tk, 3); assert.equal(100000 - 40000 - 15000, 45000);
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
  assert.ok(n >= 70, String(n));
});
