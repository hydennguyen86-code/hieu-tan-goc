/* Bộ luyện Toán 7 hai bước, phần 2 (drills/toan7-hai-buoc-2.js): 28 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm bước sai.
 * Kiểm khung, cân bằng đáp án; thử MỌI phương án đa thức bằng số; dò bước sai đầu tiên; tính lại góc, cạnh, dữ liệu; đo hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan7-hai-buoc-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan7HaiBuoc2Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 5 bộ, 28 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 5); assert.equal(QS.length, 56); assert.equal(new Set(QS.map((q) => q.id)).size, 56);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 28);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan7-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 7 · /); assert.match(s.title.en, /^Maths 7 · /);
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
  at.forEach((n) => assert.ok(n >= 10 && n <= 18, at.join()));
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

const ps = (s) => +String(s.vi || s).replace('−', '-').replace(',', '.').match(/-?[\d.]+/)[0];
/** Tính giá trị đa thức (chữ thường, luỹ thừa bằng số trên cao) tại một số. */
const gt = (s, x, them = {}) => {
  let e = String(s).replace(/−/g, '-').replace(/·/g, '*').replace(/⁴/g, '**4').replace(/³/g, '**3').replace(/²/g, '**2').replace(/ /g, '').replace(/,/g, '.').replace(/:/g, '/');
  Object.entries({ x, ...them }).forEach(([k, v]) => { e = e.replace(new RegExp('(\\d|\\))?' + k, 'g'), (m, d) => (d ? d + '*' : '') + '(' + v + ')'); });
  e = e.replace(/(\d|\))\(/g, '$1*('); assert.match(e, /^[\d\s()*+\-/.]+$/, s + ' -> ' + e); return Function('return ' + e)();
};
const bang = (f, g) => [-3, -1, 0, 1, 2, 3, 5].every((x) => Math.abs(f(x) - g(x)) < 1e-9);
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
const buoc = (id) => D(id).o.map((x) => x.vi.replace(/^B\d: /, ''));

test('đa thức và biểu thức: thử mọi phương án bằng số, chỉ đáp án đúng khớp', () => {
  chi('poly-value-tt3', (v) => 3 * 4 + ps(v) * -2 - 4 === 14); chi('poly-collect-tt3', (v) => ps(v) - 4 === 0); chi('poly-root-tt3', (v) => 2 * 9 - 5 * 3 + ps(v) === 0);
  assert.equal(-((-3) ** 2) + 5 * -3 - 2, -26); say('poly-value-tt4', /9 thay vì −9/); say('poly-root-tt4', /B\(−2\) = 8/); say('poly-collect-tt4', / C$/);
  chi('pop-addsub-tt3', (v) => bang((x) => gt('3x² − 2x + 5', x) - gt(v, x), (x) => gt('x² + 4x − 1', x)));
  chi('pop-mul-tt3', (v) => bang((x) => (x - 2) * gt(v.replace(' m', ''), x), (x) => gt('x² + 3x − 10', x)));
  chi('pdiv-mono-tt3', (v) => bang((x) => 3 * x * gt(v, x), (x) => gt('18x³ − 12x² + 6x', x)));
  chi('pdiv-long-tt3', (v) => bang((x) => gt(v, x), (x) => (x - 2) * (2 * x + 3) + 5));
  chi('aexpr-words-tt3', (v) => [[1, 2], [3, 1], [4, 4]].every(([a, b]) => gt(v, 0, { a, b }) === 15 * a + 8 * b - 5)); assert.equal(12 * 5 + 6 * 4 - 4, 80); say('aexpr-words-tt4', /A, còn 80/);
  chi('ot-order-tt3', (v) => 24 - ps(v) * 4 === 12); chi('ot-move-tt3', (v) => ps(v) - 12.5 + 8 === 19.5); assert.equal(18 - 12 / 3 * 2 + 4, 14);
  assert.equal(right(byId['ot-order-tt4']).text.vi, D('ot-order-tt4').hang.find((r) => ps(r[1]) === 14)[0].vi);
  const loai = D('pop-check-tt3').hang.filter((r) => gt(r[1].vi || r[1], 2) !== 4 * -1 + 6); assert.equal(loai.length, 1); assert.equal(right(byId['pop-check-tt3']).text.vi, loai[0][0].vi || loai[0][0]);
  assert.ok(1 * 4 === 1 + 3 && 2 * 5 !== 4 + 3); say('pop-check-tt4', /^Sai, vì thử x = 2/);
});

test('bắt đầu sai từ bước nào: bước đầu tiên lệch giá trị chính là đáp án', () => {
  const dau = (id, ds, goc) => { const i = ds.findIndex((f) => !bang(f, goc)); assert.equal(right(byId[id]).text.vi, 'Bước ' + (i + 1), id); };
  const b = (id) => buoc(id).map((s) => (x) => gt(s, x));
  dau('pop-addsub-tt4', b('pop-addsub-tt4'), (x) => gt('(5x² − 3x + 2) − (2x² − 4x + 7)', x)); dau('pop-mul-tt4', b('pop-mul-tt4'), (x) => (2 * x - 1) * (x + 3));
  const m = buoc('pdiv-mono-tt4'); assert.equal(m[1], '4x² − 2x + 0'); assert.ok(bang((x) => 4 * x * x * gt('4x² − 2x + 1', x), (x) => gt('16x⁴ − 8x³ + 4x²', x))); say('pdiv-mono-tt4', /^Bước 2$/);
  assert.ok(bang((x) => x * x + 5 * x + 9 - x * (x + 2), (x) => 3 * x + 9) && bang((x) => 3 * x + 9 - 3 * (x + 2), () => 3)); assert.match(buoc('pdiv-long-tt4')[2], /dư −3$/); say('pdiv-long-tt4', /^Bước 3$/);
  assert.match(buoc('ot-move-tt4')[0], /11 − 5/); assert.equal(4 * 4 - 5, 11); say('ot-move-tt4', /^Bước 1$/);
});

test('góc, tam giác, dữ liệu: tính lại từ hình và từ bảng', () => {
  const g = (id) => D(id).goc, dem = D('data-line-tt3').diem.map((d) => d.so), pt = (id) => D(id).phan.map((p) => p.so), c = (id) => D(id).canh;
  kq({
    'ang-pair-tt3': (180 - 64) / 2, 'ang-proof-tt3': 180 - 148 / 2, 'ang-bisect-tt3': (180 - g('ang-bisect-tt3')) / 2, 'par-pairs-tt3': 180 - g('par-pairs-tt3'), 'par-test-tt3': 180 - 104,
    'cong-sum-tt3': 54 + 78, 'cong-case-tt3': 30 - 9 - 11, 'rt-angle-tt3': 90 - (180 - 128), 'rt-angle-tt4': 90 / 3 * 2, 'iso-angle-tt3': 180 - (180 - 44) / 2, 'iso-axis-tt3': (48 - 30) / 2,
    'data-pie-tt3': 36 / pt('data-pie-tt3')[0] * pt('data-pie-tt3')[1], 'data-pie-tt4': 180 * (pt('data-pie-tt4')[0] - pt('data-pie-tt4')[2]) / 100, 'data-line-tt4': 8 * 5 - sum(D('data-line-tt4').diem.map((d) => d.so))
  });
  assert.equal(g('ang-pair-tt3'), 58); assert.equal(g('ang-proof-tt3'), 74); assert.equal(g('par-test-tt3'), 76); assert.equal(c('iso-axis-tt3')[1], 18); assert.equal(c('cong-case-tt3')[2], 10);
  const tang = dem.slice(1).map((x, i) => x - dem[i]); assert.equal(tang.indexOf(Math.max(...tang)), 2); say('data-line-tt3', /^Từ thứ Tư đến thứ Năm$/);
  say('ang-proof-tt4', /134°$/); say('ang-bisect-tt4', /nằm ngoài/); say('par-pairs-tt4', /112°$/); assert.equal(112 + 68, 180); say('par-test-tt4', /^Hai vạch song song/); say('cong-sum-tt4', /67°.*64°/); assert.deepEqual([116 - 49, 180 - 116], [67, 64]);
  const G = g('tri-angle-tt3'); assert.equal(G.indexOf(Math.max(...G)), 2); say('tri-angle-tt3', /AB$/); assert.deepEqual([['M', 7], ['P', 9], ['N', 26 - 9 - 7]].sort((a, b) => a[1] - b[1]).map((x) => x[0]), ['M', 'P', 'N']); say('tri-angle-tt4', /M, góc P, góc N$/);
  // hai que có sẵn: que thứ ba nguyên chạy đúng từ 6 tới 12; và đếm bộ ba que ghép được
  const ghep = (a, b, x) => a + b > x && a + x > b && b + x > a;
  chi('tri-ineq-tt3', (v) => { const [a, b] = nums(v), ds = [...Array(30).keys()].filter((x) => x && ghep(a, b, x)); return ds[0] === 6 && ds[ds.length - 1] === 12; });
  const que = [3, 5, 7, 9]; kq({ 'tri-ineq-tt4': que.filter((bo) => { const r = que.filter((q) => q !== bo); return ghep(...r); }).length });
  const AH = Math.sqrt(100 - 36); assert.ok(AH < 10 && Math.hypot(AH, 11) > 10); say('tri-perp-tt3', /^AH ngắn hơn 10 m và AN dài hơn/); assert.ok([56, 68].every((x) => x > 0) && 56 + 56 + 68 === 180); say('iso-angle-tt4', /56° và 68°$/);
  const luat = { 'ang-pair-tt4': (r) => ps(r[1]) + ps(r[2]) === 180 && Math.abs(ps(r[1]) - ps(r[2])) === 36, 'tri-perp-tt4': (r) => ps(r[2]) <= 12, 'iso-axis-tt4': (r) => ps(r[1]) === ps(r[2]) && ps(r[1]) * 2 >= 10, 'cong-case-tt4': (r) => /NP = YZ/.test(r[1].vi || r[1]), 'rt-case-tt3': (r) => /AB = DE/.test(r[1].vi || r[1]), 'data-kind-tt3': (r) => /quyển/.test(r[1].vi) };
  Object.entries(luat).forEach(([id, f]) => { const ds = D(id).hang.map(f), i = ds.indexOf(true); assert.equal(ds.filter(Boolean).length, 1, id); assert.equal(right(byId[id]).text.vi, D(id).hang[i][0].vi || D(id).hang[i][0], id); });
  say('rt-case-tt4', /^Sai, vì các góc/); say('data-kind-tt4', /không đại diện/);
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
  assert.deepEqual(dem, { day: 6, bang: 10, 'goc-giao': 3, 'hai-duong': 4, 'tam-giac-goc': 4, 'tam-giac': 2, quat: 2, gap: 2 });
});
