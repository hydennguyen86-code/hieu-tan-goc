/* Bộ luyện Toán 8 trong đời thực (drills/toan8-ung-dung-1.js … -4.js): 68 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), ...[1, 2, 3, 4].map((i) => 'drills/toan8-ung-dung-' + i + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([1, 2, 3, 4].flatMap((i) => KL['toan8UngDung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 68 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => s.course === 'toan8');
  assert.equal(SETS.length, 8); assert.equal(QS.length, 136); assert.equal(new Set(QS.map((q) => q.id)).size, 136);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 68);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-ud-[a-z-]+$/); assert.match(s.title.vi, /^Toán 8 · /); assert.match(s.title.en, /^Maths 8 · /);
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
  at.forEach((n) => assert.ok(n >= 28 && n <= 40, at.join()));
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
const one = (id, a, re) => { assert.equal(a.filter(Boolean).length, 1, id); say(id, re(a.indexOf(true))); };
const hang = (id, f) => D(id).hang.map(f);
const cap = (c) => nums(c), tiso = (x, y) => Math.abs(x[0] * y[1] - x[1] * y[0]) < 1e-9;

test('đại số: tính lại đáp án từ số liệu của hình và của đề', () => {
  kq({
    'm8-pl-value-tt2': 25 * 4 + 60 * 2 + 15, 'm8-fo-apply-tt1': (15 + 25) * (60 / 20 - 60 / 25), 'm8-fo-muldiv-tt2': (120 / 2) / (120 / 6),
    'm8-le-apply-tt1': (bar('m8-le-apply-tt1')[0] - bar('m8-le-apply-tt1')[1]) / 15, 'm8-fg-func-tt2': 5 * 3 ** 2 - 5 * 2 ** 2, 'm8-sl-apply-tt1': 6 * 0.5,
    'm8-cb-apply-tt1': 6 ** 3 - 2 ** 3 - 4 ** 3
  });
  const doc = hang('m8-fg-apply-tt1', (r) => [nums(r[0])[0], nums(r[1])[0]]).map((p, i, a) => i ? (p[1] - a[i - 1][1]) / (p[0] - a[i - 1][0]) : -1);
  assert.equal(doc.indexOf(Math.max(...doc)), 3); say('m8-fg-apply-tt1', /phút 15 đến phút 25/);
  one('m8-lf-form-tt1', hang('m8-lf-form-tt1', (r) => nums(r[2])[0] - nums(r[1])[0] === nums(r[3])[0] - nums(r[2])[0]), (i) => new RegExp('^Bãi ' + 'ABCD'[i] + '$'));
  one('m8-lf-graph-tt1', hang('m8-lf-graph-tt1', (r) => { const [x, y] = nums(r[1]); return 15 * x + 40 !== y; }), (i) => new RegExp('ABCD'[i]));
  one('m8-le-form-tt1', hang('m8-le-form-tt1', (r) => nums(r[1])[0] === 4), (i) => new RegExp('^Bãi ' + (i + 1) + '$'));
  const cao = col('m8-sl-calc-tt1', 1), ngang = col('m8-sl-calc-tt1', 0); near((cao[1] - cao[0]) / (ngang[1] - ngang[0]), (cao[2] - cao[1]) / (ngang[2] - ngang[1]), 'dốc đều', 1e-9);
  assert.equal(38 - 6, 4 * (14 - 6)); say('m8-wp-check-tt1', /cách đây 6 năm/);
});

test('dữ liệu, lãi kép, hình chóp, Pythagore: tính lại đáp án', () => {
  const v = col('m8-pr-classic-tt1', 1), t = D('m8-pr-experiment-tt1').hang.map((r) => r.soHinh * 10), g = bar('m8-ci-growth-tt1'), m = col('m8-tp-measure-tt2', 1), san = D('m8-py-theorem-tt1').dong;
  kq({
    'm8-pr-classic-tt1': (sum(v) - 3 * v[0]) / 2, 'm8-pr-experiment-tt1': t[0] / sum(t) * 400, 'm8-dc-chart-tt1': sum(bar('m8-dc-chart-tt1')) / 325 * 100,
    'm8-ci-formula-tt1': Math.round((Math.sqrt(1.0816) - 1) * 1e6) / 1e4, 'm8-ci-growth-tt1': g[1] * g[1] / g[0], 'm8-ci-growth-tt2': 80 * 0.5 ** ((24 - 14) / 5),
    'm8-pm-volume-tt2': 1350 / (81 * 10 / 3), 'm8-py-theorem-tt1': 10 * Math.hypot(san.length, san[0].length), 'm8-py-apply-tt2': Math.sqrt(25 ** 2 - 15 ** 2),
    'm8-tp-net-tt1': 3 * 14 + 3 * 18, 'm8-tp-net-tt2': Math.sqrt(13 ** 2 - 5 ** 2), 'm8-tp-measure-tt1': 27 * 10 / 3 / 45, 'm8-tp-measure-tt2': 3 * m[0] * m[1] / 2 + m[2]
  });
  const but = col('m8-py-apply-tt1', 1), vua = but.filter((x) => x <= Math.hypot(12, 9)); assert.equal(but.indexOf(Math.max(...vua)), 1); say('m8-py-apply-tt1', /^Bút B$/);
  const ton = hang('m8-pm-area-tt1', (r) => 2 * nums(r[1])[0] * nums(r[2])[0]); assert.ok(hang('m8-pm-area-tt1', (r) => nums(r[2])[0] > nums(r[1])[0] / 2).every(Boolean), 'mái dựng được');
  one('m8-pm-area-tt1', ton.map((x) => x === Math.max(...ton)), (i) => new RegExp('^Mẫu ' + (i + 1) + '$'));
  const bien = hang('m8-cc-read-tt2', (r) => nums(r[1])[0] - nums(r[2])[0]); one('m8-cc-read-tt2', bien.map((x) => x === Math.max(...bien)), (i) => new RegExp('^Nơi ' + 'ABCD'[i] + '$'));
  assert.deepEqual(bar('m8-cc-decide-tt1').map((x) => x >= 80 && x <= 160), [false, true, true, false]); say('m8-cc-decide-tt1', /^Tháng 2 và tháng 3$/);
  const s = D('m8-dc-chart-tt2').hang.map((r) => r.soHinh); assert.equal(s[0] / sum(s), 0.45); say('m8-dc-chart-tt2', /45%/);
});

test('hình học: tính lại đáp án từ số liệu của hình và của đề', () => {
  const dv = D('m8-sm-ratio-tt1'), goc = col('m8-qu-angles-tt1', 1), h = col('m8-qu-isotrap-tt2', 1), k = col('m8-rr-rect-tt2', 1), b = col('m8-ab-ratio-tt1', 1), tr = col('m8-hm-forward-tt1', 1), vh = col('m8-ml-use-tt2', 1), cau = [1, 2].map((i) => col('m8-sr-right-tt2', i));
  kq({
    'm8-sm-ratio-tt1': (dv.den - dv.tu) * 36 / 9, 'm8-sr-right-tt1': 12 * 0.45, 'm8-sr-right-tt2': cau[0][2] * cau[1][0] / cau[0][0], 'm8-qu-angles-tt1': 180 - (360 - sum(goc)), 'm8-qu-isotrap-tt1': 2 * 3 * 60,
    'm8-qu-isotrap-tt2': Math.sqrt(h[2] ** 2 - ((h[1] - h[0]) / 2) ** 2), 'm8-pa-props-tt1': 6 * 5 + 5 * 3, 'm8-pa-props-tt2': 140 / 2 + 10, 'm8-rr-rect-tt1': Math.hypot(24, 10) / 2,
    'm8-rr-rect-tt2': 2 * (k[0] + Math.sqrt(k[1] ** 2 - k[0] ** 2)), 'm8-rr-rhsq-tt2': 2 * Math.sqrt((68 / 4) ** 2 - 8 ** 2), 'm8-th-direct-tt1': 8 - 1, 'm8-ml-props-tt1': col('m8-ml-props-tt1', 1)[2] / 2,
    'm8-ml-use-tt2': 2 * (vh[0] + vh[1]), 'm8-ab-ratio-tt1': b[2] * b[1] / (b[0] + b[1]), 'm8-hm-forward-tt1': Math.hypot(tr[0], tr[1]) / 2, 'm8-hm-forward-tt2': 90 - 34
  });
  assert.equal(14 / 7, 2); say('m8-th-direct-tt1', /mỗi đoạn 2 cm$/);
  const [chuan, ...mieng] = hang('m8-sm-cases-tt1', (r) => [1, 2, 3].map((i) => nums(r[i])[0]));
  one('m8-sm-cases-tt1', mieng.map((x) => x.every((c, i) => tiso([c, chuan[i]], [x[0], chuan[0]]))), (i) => new RegExp('^Chỉ miếng số ' + (i + 1) + '$'));
  one('m8-th-converse-tt1', hang('m8-th-converse-tt1', (r) => tiso(cap(r[1]), cap(r[2]))), (i) => new RegExp('^Khung ' + (i + 1) + '$'));
  one('m8-pa-signs-tt1', hang('m8-pa-signs-tt1', (r) => [1, 2].every((i) => cap(r[i])[0] === cap(r[i])[1])), (i) => new RegExp('^Mẫu ' + (i + 1) + '$'));
  one('m8-ab-reason-tt2', hang('m8-ab-reason-tt2', (r) => tiso([nums(r[1])[0], nums(r[2])[0]], [16, 20])), (i) => new RegExp('^Cách ' + (i + 1) + '$'));
  assert.ok(hang('m8-ab-reason-tt2', (r) => nums(r[1])[0] + nums(r[2])[0] === 27).every(Boolean));
  one('m8-hm-converse-tt1', col('m8-hm-converse-tt1', 1).map((x) => x === 3), (i) => new RegExp('^' + ['An', 'Bình', 'Chi', 'Dũng'][i] + '$'));
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(+x.height, h.cot[i].so / h.vach * 26, id)); }
    if (h.loai === 'thuoc') { const v = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+v.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
  });
  assert.deepEqual(dem, { bang: 42, day: 26, cot: 6, luoi: 3, tranh: 2, duong: 1, thuoc: 1 });
});
