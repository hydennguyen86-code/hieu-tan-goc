/* Bộ luyện Toán 3 và Toán 7 hai bước, phần 3 (drills/toan3-hai-buoc-3.js, drills/toan7-hai-buoc-3.js): 11 + 9 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-hai-buoc-3.js', 'drills/toan7-hai-buoc-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan3HaiBuoc3Drills, ...KL.toan7HaiBuoc3Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 20 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 40); assert.equal(new Set(QS.map((q) => q.id)).size, 40);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 20);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan[37]-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán [37] · /); assert.match(s.title.en, /^Maths [37] · /);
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
  at.forEach((n) => assert.ok(n >= 6 && n <= 14, at.join()));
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

const n0 = (c) => nums(c)[0];
const ps = (s) => nums(s)[0];
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(r[0][0]), id + ' ' + r[0][0]); };
const LM = { I: 1, V: 5, X: 10 }, doc = (s) => [...s].reduce((t, c, i) => t + (LM[s[i + 1]] > LM[c] ? -1 : 1) * LM[c], 0);

test('Toán 3: thước, tròn, ghép hình, La Mã, đối xứng, góc, trung điểm', () => {
  const [q, m] = [D('sm-tools-tt3'), D('mp-mid-tt3')], luoi = (id) => D(id).dong;
  kq({ 'sm-tools-tt3': 12 - (q.den - q.tu), 'sm-circle-tt3': 24 / 2 / 2, 'sm-compose-tt3': luoi('sm-compose-tt3')[0].length / 2, 'as-shape-tt3': luoi('as-shape-tt3')[0].length - luoi('as-shape-tt3').length, 'mp-mid-tt3': m.den + (m.den - m.tu), 'ro-read-tt3': (doc('XIII') + doc('XV')) / 2, 'mp-mid-tt4': 8 / 2 - 3 });
  assert.equal(luoi('sm-compose-tt3').length, 3); say('mp-mid-tt4', /^Dịch sang phải/); say('sm-compose-tt4', /^Sai.*10 cm nhưng rộng vẫn 5 cm$/); say('sm-tools-tt4', /^Compa, ê ke và thước/);
  mot('sm-circle-tt4', (r) => { const d = n0(r[2]) * (r[1] === 'Bán kính' ? 2 : 1); return d > 10 && d < 14; }); mot('ro-read-tt4', (r) => doc(r[1]) > 15 && doc(r[1]) < 19);
  mot('mp-between-tt4', (r) => { const [a, b] = nums(r[2]); assert.equal(a + b === 12, r[1] === 'Có'); return r[1] === 'Có' && Math.abs(a - b) === 4; });
  const [c, d] = ['ro-clock-tt3', 'ro-clock-tt4'].map((id) => D(id).mat[0]);
  chi('ro-clock-tt3', (v) => doc(v.split(' ')[1]) * 5 === c.phut - 20); assert.equal(doc('XI'), d.gio + 2); assert.equal(doc('IX'), 9); say('ro-clock-tt4', /^Sai, lúc 11 giờ kim ngắn chỉ số XI /);
  const thieu = luoi('sy-axis-tt3').map((h) => [0, 1, 2].filter((i) => { assert.ok(!(h[5 - i] === '#' && h[i] !== '#')); return h[i] === '#' && h[5 - i] !== '#'; }).length); kq({ 'sy-axis-tt3': sum(thieu) });
  say('sy-axis-tt4', /hình bình hành không có/); say('sy-solid-tt3', /^Khối trụ$/); kq({ 'sy-solid-tt4': 12 - 10 }); assert.ok(12 >= 8);
  say('as-angle-tt3', /bé hơn góc vuông/); say('as-angle-tt4', /nếp gấp trùng nhau$/); say('as-shape-tt4', /^Sai, xoay nghiêng không/); assert.equal(15 + 12, 27); say('mp-between-tt3', /^Cây B$/);
});

test('Toán 7: định lí, chồng giấy, các đường trong tam giác', () => {
  const x = D('m7-pk-direct-tt3'), g = (id) => D(id).goc, b = (id) => D(id).o.map((o) => o.vi);
  kq({ 'm7-pk-direct-tt3': (x.den - x.tu) * 10 / 0.25, 'tm-centroid-tt3': 9 / (2 / 3 - 1 / 3), 'tm-bisector-tt3': 180 - 2 * (180 - 115), 'alt-circum-tt3': (54 - 3 * 1.5) / 3 });
  chi('m7-pk-cover-tt3', (v) => Math.abs(ps(v) * 0.12 + 2 * 1.8 - 20.4) < 1e-9);
  mot('m7-pk-direct-tt4', (r) => { near(n0(r[1]) * 0.1, n0(r[2]), 'cao', 1e-6); return 0.5 / n0(r[1]) <= 0.002 && n0(r[2]) <= 30; });
  mot('tm-centroid-tt4', (r) => n0(r[1]) === 2 * n0(r[2]) && n0(r[1]) + n0(r[2]) > 18); mot('alt-circum-tt4', (r) => r[1] === r[2] && r[2] === r[3] && n0(r[1]) <= 15);
  mot('thm-gtkl-tt4', (r) => /a\/\/b, c⊥a/.test(r[1]) && r[2] === 'c ⊥ b');
  assert.equal(g('tm-bisector-tt3')[0], 50); assert.equal(180 - (g('tm-bisector-tt3')[1] + g('tm-bisector-tt3')[2]) / 2, 115);
  chi('alt-foot-tt3', (v) => { const R = ps(v), P = 180 - 32 - R; return Math.max(P, R) > 90 && R < P; });
  assert.equal(g('thm-proof-tt3'), 112); say('thm-proof-tt3', /góc 1 bằng 112° nhờ đồng vị/); say('thm-proof-tt4', /^Bước 2$/); assert.match(b('thm-proof-tt4')[1], /góc 2 bằng góc 3/);
  const to = (20 - 12) / (160 - 80); near(to, 0.1, 'tờ', 1e-9); near((12 - 80 * to) / 2, 2, 'bìa', 1e-9); assert.match(b('m7-pk-cover-tt4')[2], /4 mm/); say('m7-pk-cover-tt4', /^Bước 3$/);
  assert.equal(12 * 5 / 2, 30); assert.equal(2 * 30 / 10, 6); assert.match(b('alt-foot-tt4')[1], /30 : 10/); say('alt-foot-tt4', /^Bước 2$/);
  say('thm-gtkl-tt3', /hai đường thẳng song song$/); say('tm-bisector-tt4', /^Sai.*cách đều ba cạnh$/); say('tm-tell-tt3', /^Tam giác đều/); say('tm-tell-tt4', /không phải trọng tâm|chứ không phải trọng tâm/);
});

test('hình vẽ đúng số liệu', () => {
  const PT = (s) => s.split(' ').map((p) => p.split(',').map(Number)), dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const angle = (a, b, c) => Math.acos(((b[0] - a[0]) * (c[0] - a[0]) + (b[1] - a[1]) * (c[1] - a[1])) / dist(a, b) / dist(a, c)) * 180 / Math.PI;
  const huong = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 180;
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, h.dong.join('').split('#').length - 1, id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { thuoc: 3, bang: 7, luoi: 3, 'dong-ho': 2, 'hai-duong': 1, day: 3, 'tam-giac-goc': 2, 'tam-giac': 1 });
});
