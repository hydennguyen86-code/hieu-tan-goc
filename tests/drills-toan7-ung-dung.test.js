/* Bộ luyện Toán 7 trong đời thực (drills/toan7-ung-dung-1.js … -3.js): 62 kĩ năng × 2 câu.
 * Kiểm khung, phủ kĩ năng, cân bằng đáp án; TÍNH LẠI đáp án từ dữ liệu của hình; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan7-ung-dung-1.js', 'drills/toan7-ung-dung-2.js', 'drills/toan7-ung-dung-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([1, 2, 3].flatMap((i) => KL['toan7UngDung' + i + 'Drills']));
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 6 bộ, 62 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => s.course === 'toan7');
  assert.equal(SETS.length, 6); assert.equal(QS.length, 124); assert.equal(new Set(QS.map((q) => q.id)).size, 124);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 62);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan7-ud-[a-z-]+$/); assert.match(s.title.vi, /^Toán 7 · /); assert.match(s.title.en, /^Maths 7 · /);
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
  at.forEach((n) => assert.ok(n >= 26 && n <= 36, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

/** Số đầu tiên trong chuỗi: dấu trừ −, dấu phẩy hoặc dấu chấm thập phân, phân số, khoảng trắng nhóm nghìn. */
const val = (c) => { const m = /(−?)(\d+(?: \d{3})*(?:[.,]\d+)?)(?:\/(\d+))?/.exec(String(c.vi || c)); return (m[1] ? -1 : 1) * +m[2].replace(/ /g, '').replace(',', '.') / (m[3] ? +m[3] : 1); };
const D = (id) => byId[id].data;
const cell = (id, r, c) => val(D(id).hang[r][c]);
const pt = (id, i) => D(id).tu + D(id).diem[i].vach / D(id).chia;
const pie = (id, i) => D(id).phan[i].so;
const deg = (id) => D(id).goc;
const vol = (id) => D(id).dai * D(id).rong * D(id).cao;
const sum = (a) => a.reduce((x, y) => x + y, 0);

test('tính lại đáp án dạng số từ số liệu của hình và của đề', () => {
  const ans = {
    'r-sign-tt1': cell('r-sign-tt1', 0, 1) + cell('r-sign-tt1', 1, 1) + 4, 'r-frac-tt1': 3 / 4 - 1 / 2 + 2 / 5 - 1 / 5, 'r-frac-tt2': 15 / 4 / (3 / 8) - 3, 'r-order-tt1': pt('r-order-tt1', 1) - pt('r-order-tt1', 0),
    'pow-sign-tt2': (-2) ** 4 + (-3) ** 3, 'pow-rules-tt1': 2 ** (12 - 9), 'pow-value-tt1': D('pow-value-tt1').cot[0].so * 2 ** 5, 'pow-value-tt2': 5 * 3 ** 3,
    'real-sqrt-tt1': 4 * Math.sqrt(64), 'real-sets-tt1': Math.abs(pt('real-sets-tt1', 0)) + Math.abs(pt('real-sets-tt1', 1)), 'real-round-tt2': Math.round(12.84) * Math.round(7.18),
    'prop-cross-tt1': cell('prop-cross-tt1', 0, 1) * cell('prop-cross-tt1', 1, 2) / cell('prop-cross-tt1', 0, 2), 'prop-share-tt1': 180 / (3 + 4 + 5) * (5 - 3), 'pq-direct-tt1': D('pq-direct-tt1').cot[0].so / 4 * 7, 'pq-direct-tt2': 2.4 * 1.5 - 1.5, 'pq-inverse-tt2': 6 * (8 - 2) / 4,
    'prob-value-tt1': pie('prob-value-tt1', 0) / 100, 'prob-value-tt2': 1 / (12 - 2), 'data-pie-tt1': 240 * (pie('data-pie-tt1', 0) - pie('data-pie-tt1', 2)) / 100, 'data-pie-tt2': pie('data-pie-tt2', 1) * 3.6, 'dp-decide-tt2': 200 * (pie('dp-decide-tt2', 0) + pie('dp-decide-tt2', 1)) / 100,
    'ot-order-tt2': cell('ot-order-tt2', 0, 1) * cell('ot-order-tt2', 0, 2) + cell('ot-order-tt2', 1, 1) * cell('ot-order-tt2', 1, 2) - 15, 'ot-move-tt2': (4.2 - 0.6) / 3, 'poly-value-tt1': (-4) ** 2 - 3 * -4 + 5, 'poly-root-tt2': 96 / 12, 'pdiv-mono-tt2': (12 * 2 ** 4 + 6 * 2 ** 3) / (3 * 2),
    'm7-pk-direct-tt1': cell('m7-pk-direct-tt1', 0, 1) / cell('m7-pk-direct-tt1', 0, 0) * 200, 'm7-pk-direct-tt2': D('m7-pk-direct-tt2').den * 10 / 500, 'box-cube-tt1': vol('box-cube-tt1'), 'box-cube-tt2': vol('box-cube-tt2') * 2 / 3, 'prism-faces-tt1': 3 * cell('prism-faces-tt1', 1, 1),
    'prism-volume-tt1': cell('prism-volume-tt1', 0, 1) * cell('prism-volume-tt1', 1, 1) / 2 * cell('prism-volume-tt1', 2, 1), 'prism-volume-tt2': D('prism-volume-tt2').dai * D('prism-volume-tt2').rong * (D('prism-volume-tt2').cao - 3), 'prism-lateral-tt1': sum(D('prism-lateral-tt1').canh) * 10, 'prism-lateral-tt2': 2 * (15 + 10) * D('prism-lateral-tt2').cao - 120,
    'tri-ineq-tt1': 6 + 9, 'tri-perp-tt1': 24, 'ang-pair-tt1': 180 - deg('ang-pair-tt1'), 'ang-pair-tt2': 180 - cell('ang-pair-tt2', 0, 1) - cell('ang-pair-tt2', 1, 1), 'ang-proof-tt1': deg('ang-proof-tt1'), 'ang-bisect-tt1': 112 / 2, 'ang-bisect-tt2': (180 - 44) / 2,
    'par-pairs-tt1': deg('par-pairs-tt1'), 'par-pairs-tt2': 180 - deg('par-pairs-tt2'), 'gr-measure-tt1': cell('gr-measure-tt1', 2, 1), 'gr-measure-tt2': 26, 'gr-shortest-tt1': 12 - 8 + 1, 'gr-shortest-tt2': (cell('gr-shortest-tt2', 1, 1) - cell('gr-shortest-tt2', 0, 1)) * 30000,
    'cong-sum-tt1': 180 - deg('cong-sum-tt1')[0] - deg('cong-sum-tt1')[1], 'cong-sum-tt2': 180 - 38 - (38 + 26), 'rt-angle-tt1': 90 - deg('rt-angle-tt1')[1], 'rt-angle-tt2': 90 - 62, 'iso-angle-tt1': (180 - deg('iso-angle-tt1')[0]) / 2, 'iso-angle-tt2': 180 - 2 * 64, 'iso-axis-tt1': 2 * 4,
    'tm-centroid-tt1': 21 * 2 / 3, 'tm-bisector-tt1': 3 * 7, 'tm-bisector-tt2': (180 - cell('tm-bisector-tt2', 0, 1) - cell('tm-bisector-tt2', 1, 1)) / 2, 'alt-circum-tt1': cell('alt-circum-tt1', 1, 1)
  };
  assert.ok(Object.keys(ans).length >= 55);
  Object.entries(ans).forEach(([id, v]) => ['vi', 'en'].forEach((g) => near(val(right(byId[id]).text[g]), v, id + ' ' + g + ' = ' + right(byId[id]).text[g], 1e-6)));
});

test('đa thức: đáp án bằng biểu thức của đề tại nhiều giá trị x, phương án sai thì không', () => {
  const f = (s) => new Function('x', 'y', 'return ' + s.replace(/ \(m\)$/, '').replace(/−/g, '-').replace(/²/g, '**2').replace(/³/g, '**3').replace(/(\d)([xy(])/g, '$1*$2').replace(/([xy])\(/g, '$1*('));
  const goc = {
    'poly-collect-tt1': (x) => 2 * x * x + x + 3 * x - 1 + x * x - 2 * x + 4, 'pop-addsub-tt2': (x) => 7 * x + 5 - (2 * x + 5) - (x - 3), 'pop-mul-tt1': (x) => (2 * x - 3) * (x + 4), 'pop-mul-tt2': (x) => (x + 6) * (x + 2),
    'pdiv-long-tt1': (x) => (x * x + 9 * x + 20) / (x + 4), 'aexpr-words-tt1': (x, y) => 15 * x + 12 * y - 10
  };
  const XY = [[1, 2], [2, 5], [3, 1], [7, 4]];
  Object.entries(goc).forEach(([id, g]) => byId[id].options.forEach((o) => { const h = f(o.text.vi); assert.equal(XY.every(([x, y]) => Math.abs(h(x, y) - g(x, y)) < 1e-9), !!o.correct, id + ': ' + o.text.vi); }));
});

test('số đo trong đề có thật: dữ liệu quạt tròn, tam giác ghép được, hai tam giác c.c.g chưa chắc bằng nhau', () => {
  QS.filter((q) => q.data).forEach((q) => {
    const h = q.data;
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((p) => p.so)), 100, q.id);
    if (h.loai === 'tam-giac') assert.ok(2 * Math.max(...h.canh) < sum(h.canh), q.id);
    if (h.loai === 'tam-giac-goc') { assert.equal(sum(h.goc), 180, q.id); h.chu.forEach((c, i) => { if (/\d/.test(c)) assert.equal(val(c), h.goc[i], q.id); }); }
  });
  // Cạnh đối diện góc đã biết phải ngắn hơn cạnh kề và dài hơn đường cao thì mới có hai tam giác khác nhau.
  const [ke, doi, goc] = [/AB = DE = (\d+)/, /AC = DF = (\d+)/, /= (\d+)°/].map((r) => +r.exec(byId['cong-case-tt1'].prompt.vi)[1]);
  assert.ok(doi < ke && doi > ke * Math.sin(goc * Math.PI / 180));
  const [mn, mp] = [/MN = XY = (\d+)/, /MP = XZ = (\d+)/].map((r) => +r.exec(byId['cong-case-tt2'].prompt.vi)[1]); assert.ok(mp < mn);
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
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'goc-giao') near(huong(parts(q, 'data-part="cut"')[0]), h.goc, id, 0.5);
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  ['truc', 'quat', 'gap', 'hop', 'tam-giac', 'tam-giac-goc', 'goc-giao', 'hai-duong'].forEach((k) => assert.ok(dem[k] >= 2, k + ' ' + dem[k]));
});
