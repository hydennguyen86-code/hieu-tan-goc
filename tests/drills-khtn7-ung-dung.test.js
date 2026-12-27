/* Bộ luyện Vật lý 7, Hoá học 7 trong đời thực (drills/vatly7-ung-dung-1.js, -2.js, hoahoc7-ung-dung-1.js): 54 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/vatly7-ung-dung-1.js', 'drills/vatly7-ung-dung-2.js', 'drills/hoahoc7-ung-dung-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(['vatly7UngDung1Drills', 'vatly7UngDung2Drills', 'hoahoc7UngDung1Drills'].flatMap((g) => KL[g]));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 54 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(vatly7|hoahoc7)$/.test(s.course));
  assert.equal(SETS.length, 6); assert.equal(QS.length, 108); assert.equal(new Set(QS.map((q) => q.id)).size, 108);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 54);
  SETS.forEach((s) => {
    assert.match(s.id, /^(vatly7|hoahoc7)-ud-[a-z-]+$/); assert.match(s.title.vi, /^(Vật lý|Hoá học) 7 · /); assert.match(s.title.en, /^(Physics|Chemistry) 7 · /);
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
  at.forEach((n) => assert.ok(n >= 22 && n <= 32, at.join()));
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
/** Khối lượng nguyên tử (amu), làm tròn như trong các bài c7-*. */
const M = { H: 1, C: 12, O: 16, Mg: 24, Cu: 64 };

test('tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  const clock = (i) => D('p7-speed-calc-tt1').mat[i].gio * 60 + D('p7-speed-calc-tt1').mat[i].phut;
  const ans = {
    'p7-method-data-tt1': D('p7-method-data-tt1').den - D('p7-method-data-tt1').tu, 'p7-method-data-tt2': sum([0, 1, 2].map((r) => cell('p7-method-data-tt2', r, 1))) / 3,
    'p7-speed-calc-tt1': 5 / ((clock(1) - clock(0)) / 60), 'p7-speed-calc-tt2': 900 / (3 * 60), 'p7-speed-graph-tt2': (dot('p7-speed-graph-tt2', 2) - dot('p7-speed-graph-tt2', 1)) / 5,
    'p7-te-value-tt1': 12 * cell('p7-te-value-tt1', 0, 2) / 60 + 35 * cell('p7-te-value-tt1', 1, 2) / 60, 'p7-te-value-tt2': 0.8 * 15 + 1.5, 'p7-road-safety-tt1': cell('p7-road-safety-tt1', 0, 1) * cell('p7-road-safety-tt1', 1, 1) + cell('p7-road-safety-tt1', 2, 1), 'p7-road-safety-tt2': 8 * (80 / 40) ** 2,
    'p7-sound-travel-tt1': 340 * bar('p7-sound-travel-tt1', 1), 'p7-sound-travel-tt2': 510 / 340, 'p7-tp-scale-tt1': (cell('p7-tp-scale-tt1', 1, 1) - cell('p7-tp-scale-tt1', 0, 1)) / 6, 'p7-tp-scale-tt2': 132 / 60 * 5, 'p7-echo-tt1': 340 * 0.3 / 2,
    'p7-nm-threshold-tt1': D('p7-nm-threshold-tt1').diem.filter((d) => d.so > 70).length, 'p7-nm-graph-tt2': Math.max(...D('p7-nm-graph-tt2').diem.map((d) => d.so)) - Math.min(...D('p7-nm-graph-tt2').diem.map((d) => d.so)),
    'p7-er-angle-tt1': D('p7-er-angle-tt1').goc, 'p7-er-compute-tt1': 360 / cell('p7-er-compute-tt1', 1, 1) * cell('p7-er-compute-tt1', 0, 1), 'p7-er-compute-tt2': 360 / 15 * 1600, 'p7-reflect-law-tt1': 90 - cell('p7-reflect-law-tt1', 0, 1), 'p7-mirror-tt1': 2 * (cell('p7-mirror-tt1', 0, 1) - cell('p7-mirror-tt1', 1, 1)), 'p7-mirror-tt2': 1.5 / 2,
    'p7-ma-count-tt1': 360 / cell('p7-ma-count-tt1', 1, 1) - 1, 'p7-ps-path-tt2': 2 * 45, 'p7-ps-tilt-tt1': 2 * (45 - cell('p7-ps-tilt-tt1', 1, 1)), 'p7-tb-cone-tt1': cell('p7-tb-cone-tt1', 1, 1) * 240 / cell('p7-tb-cone-tt1', 0, 1), 'p7-tb-cone-tt2': 52 - 14,
    'p7-et-ratio-tt1': 28 * bar('p7-et-ratio-tt1', 0) / 12, 'p7-et-ratio-tt2': 9 * 16 / 4, 'p7-cw-triangle-tt1': D('p7-cw-triangle-tt1').canh[0] + D('p7-cw-triangle-tt1').canh[1] - D('p7-cw-triangle-tt1').canh[2],
    'c7-atom-parts-tt2': (46 - 16) / 2, 'c7-atom-mass-tt1': bar('c7-atom-mass-tt1', 3) / bar('c7-atom-mass-tt1', 0), 'c7-atom-mass-tt2': 11 + 12, 'c7-element-table-tt1': cell('c7-element-table-tt1', 2, 2) - cell('c7-element-table-tt1', 2, 1), 'c7-npk-element-tt1': pie('c7-npk-element-tt1', 1),
    'c7-npk-mass-tt1': 20 * cell('c7-npk-mass-tt1', 0, 1) / 100, 'c7-npk-mass-tt2': 40 * (25 - 10) / 100, 'c7-substance-tt2': 2 * (M.C + 2 * M.O), 'c7-bond-ion-tt2': 3 - 1, 'c7-bond-share-tt1': (8 - cell('c7-bond-share-tt1', 2, 1)), 'c7-bond-share-tt2': 5 - 3,
    'c7-mass-percent-tt1': 50 * pie('c7-mass-percent-tt1', 0) / 100, 'c7-mass-percent-tt2': 80 * (pie('c7-mass-percent-tt2', 0) - pie('c7-mass-percent-tt2', 1)) / 100, 'c7-valence-from-formula-tt2': 2 / 1 + 2 / 2, 'c7-formula-write-ratio-tt2': 30 * 3
  };
  assert.ok(Object.keys(ans).length >= 40);
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => near(val(right(byId[id]).text[g]), v, id + ' ' + g + ' = ' + right(byId[id]).text[g], 1e-6)));
});

test('đáp án bằng chữ khớp số liệu của hình', () => {
  const say = (id, re) => assert.match(right(byId[id]).text.vi, re, id);
  const rung = [0, 1, 2].map((r) => cell('p7-sound-pitch-tt1', r, 1) / cell('p7-sound-pitch-tt1', r, 2)); assert.deepEqual(rung, [440, 350, 320]); say('p7-sound-pitch-tt1', /Dây 1.*440/);
  const len = D('p7-nm-graph-tt1').diem.slice(1).map((d, i) => d.so - dot('p7-nm-graph-tt1', i)); assert.equal(len.indexOf(Math.max(...len)), 2); say('p7-nm-graph-tt1', /15h đến 16h.*20 dB/);
  assert.equal(dot('p7-speed-graph-tt1', 2), dot('p7-speed-graph-tt1', 3)); say('p7-speed-graph-tt1', /2h đến 3h.*1 giờ/);
  const keo = [0, 1, 2].map((r) => cell('p7-force-friction-tt1', r, 1)); assert.equal(keo.indexOf(Math.min(...keo)), 0); say('p7-force-friction-tt1', /^Sân gạch/);
  assert.equal(cell('p7-te-expr-tt1', 0, 2) / 60, 0.6); assert.equal(4 * cell('p7-te-expr-tt1', 1, 2) / 60, 1); say('p7-te-expr-tt1', /^0,6v \+ 1$/);
  byId['p7-cw-triangle-tt2'].options.forEach((o) => { const x = val(o.text); assert.equal(x > 260 - 180 && x < 260 + 180, !o.correct, String(x)); });
  const h = D('c7-atom-parts-tt1').hang; assert.deepEqual(h.filter((r) => val(r[1]) !== val(r[3])).map((r) => r[0].vi || r[0]), ['C']); say('c7-atom-parts-tt1', /^Mẫu C/);
});

test('hoá học: công thức đúng thì hai tích hoá trị bằng nhau, công thức sai thì lệch hoặc chưa tối giản; phần trăm khối lượng đúng', () => {
  const HT = { Na: 1, F: 1, Mg: 2, Zn: 2, O: 2, Al: 3, S: 2, Ba: 2, Cl: 1 }, so = (s) => (s ? +[...s].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') : 1), gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const dung = (f) => { const m = /^([A-Z][a-z]?)([₀-₉]*)([A-Z][a-z]?)([₀-₉]*)$/.exec(f), x = so(m[2]), y = so(m[4]); return HT[m[1]] * x === HT[m[3]] * y && gcd(x, y) === 1 && !/₁/.test(f); };
  byId['c7-formula-build-tt2'].options.forEach((o) => assert.equal(o.text.vi.split(' và ').every(dung), !!o.correct, o.text.vi));
  [['c7-formula-build-tt1', 'Al₂S₃', 'Al₃S₂'], ['c7-formula-write-ratio-tt1', 'ZnO', 'Zn₂O₂'], ['c7-formula-check-error-tt1', 'BaCl₂', 'Ba₂Cl']].forEach(([id, a, b]) => {
    assert.ok(dung(a) && !dung(b), id); assert.ok(right(byId[id]).text.vi.includes(a), id); assert.ok(D(id).o[2].vi.includes(b), id);
  });
  assert.equal(M.Mg / (M.Mg + M.O) * 100, pie('c7-mass-percent-tt1', 0)); assert.equal(M.C / (M.C + 4 * M.H) * 100, pie('c7-mass-percent-tt2', 0)); assert.equal(M.Cu + M.O, 80);
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((p) => p.so)), 100, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'quat') { let a = -90; parts(q, 'data-part="slice"').forEach((s, i) => { const n = s.d.match(/-?[\d.]+/g).map(Number), g = Math.atan2(n[3] - n[1], n[2] - n[0]) * 180 / Math.PI; near(((g - a) % 360 + 540) % 360, 180, id, 1); a += h.phan[i].so * 3.6; }); }
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  ['bang', 'cot', 'gap', 'quat', 'day', 'tam-giac'].forEach((k) => assert.ok(dem[k] >= 2, k + ' ' + dem[k]));
});
