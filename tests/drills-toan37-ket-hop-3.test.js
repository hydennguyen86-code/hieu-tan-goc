/* Bộ luyện Toán 3 và Toán 7 ghép hai bài, phần 3 (drills/toan3-ket-hop-3.js, drills/toan7-ket-hop-3.js): 24 + 28 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan3-ket-hop-3.js', 'drills/toan7-ket-hop-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan3KetHop3Drills, ...KL.toan7KetHop3Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 8 bộ, 52 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 8); assert.equal(QS.length, 104); assert.equal(new Set(QS.map((q) => q.id)).size, 104);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 52);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan[37]-kh-[a-z-]+$/); assert.match(s.title.vi, /^Toán [37] · /); assert.match(s.title.en, /^Maths [37] · /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']);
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

/** Số La Mã I–XII; làm tròn đến hàng `h`; hệ số đa thức [bậc 0, bậc 1, …] tính tại x. */
const LM = { II: 2, III: 3, IV: 4, VI: 6, VII: 7, VIII: 8, IX: 9 };
const tron = (x, h) => Math.floor(x / h + 0.5) * h;
const dt = (c, x) => c.reduce((s, a, i) => s + a * x ** i, 0);
/** Đa thức viết bằng chữ → giá trị tại x. */
const gia = (s, x) => { let t = 0; const u = s.replace(/−/g, '-').replace(/\s/g, ''); for (const m of u.matchAll(/([+-]?\d*(?:,\d+)?)(x?)([²³]?)/g)) { if (!m[0]) continue; const k = /\d/.test(m[1]) ? +m[1].replace(',', '.') : m[1] === '-' ? -1 : 1; t += k * (m[2] ? x ** ({ '²': 2, '³': 3 }[m[3]] || 1) : 1); } return t; };
/** Đáp án là đa thức: so tại bốn giá trị, và không phương án sai nào cũng khớp. */
const daThuc = (id, f) => { const ok = (o) => [2, 3, 5, 7].every((x) => Math.abs(gia(o.text.vi, x) - f(x)) < 1e-9); assert.deepEqual(byId[id].options.filter(ok), [right(byId[id])], id); };

test('Toán 3: tính lại đáp số', () => {
  const ve = col('dc-conclude-tt5', 1).map((x) => tron(x, 100)), bi = D('ch-make-tt5'), tranh = D('m5-story-tt5'), go = D('sm-tools-tt5'), bc = bar('o5-story-tt5'), kh = bar('sy-solid-tt6'), o = (id) => D(id).dong.join('');
  kq({ 'dc-conclude-tt5': Math.max(...ve) - Math.min(...ve), 'ch-make-tt5': (bi.hang[1].soHinh + bi.hang[2].soHinh) * bi.moiHinh, 'n4-read-tt5': 3042 + 12500, 'n4-round-tt5': tron(14275 / 5, 100), 'n5-read-tt5': 45200 - 12600, 'n5-round-tt5': tron(12150 * 3, 1000),
    'o5-add-tt5': tron(26480 + 18760, 1000), 'o5-sub-tt5': 12500 * 4 - 16450, 'o5-story-tt5': bc[1] + bc[0] - 5000, 'm5-mul-tt5': Math.floor(13406 * 5 / 1000) % 10 * 1000, 'm5-div-tt5': 24036 / LM.VI, 'm5-story-tt5': tranh.hang[2].soHinh * tranh.moiHinh / 5,
    'sm-tools-tt5': (go.den - go.tu) * 4, 'sm-compose-tt5': 2 * (o('sm-compose-tt5').split('#').length - 1 + (o('sm-compose-tt5').split('n').length - 1) / 2), 'ro-read-tt5': LM.VIII * 4, 'sy-solid-tt5': 11025 * 8, 'sy-solid-tt6': kh[0] + kh[1] - kh[2] - kh[3] });
  assert.ok(4506 < 18240 / 4 && 18240 / 4 < 4605); say('n4-compare-tt5', /^Xưởng C, Xưởng A, Xưởng B$/); assert.ok(32505 > 17650 + 14850 && 17650 + 14850 > 32490); say('n5-compare-tt5', /^Xưởng C, Xưởng A, Xưởng B$/);
  assert.ok(col('ch-kind-tt5', 1).every((x) => x > 3400)); say('ch-kind-tt5', /^Chắc chắn$/); assert.ok(col('n5-compare-tt6', 1).every((x) => x >= 48500)); say('n5-compare-tt6', /^Không thể$/);
  say('sm-circle-tt5', /^Dài 16 cm, rộng 8 cm$/); say('ro-clock-tt5', /^Số IX và tạo thành góc vuông$/); assert.deepEqual([D('ro-clock-tt5').mat[0].gio, D('ro-clock-tt5').mat[0].phut], [9, 0]);
  const v = D('sy-axis-tt5').dong; assert.equal(v.length, v[0].length); say('sy-axis-tt5', /^Hình vuông, có 4/); say('as-angle-tt5', /^1 góc vuông$/); const s = D('as-shape-tt5').dong; assert.equal(s.length * 2, s[0].length); say('as-shape-tt5', /^Hình vuông cạnh 4 cm$/);
});

test('Toán 3: xét lời nói, tìm chỗ sai, bảng chỉ có một dòng đạt', () => {
  mot('ch-make-tt6', (r) => /2 trụ/.test(r[1]) && !/cầu/.test(r[1])); mot('n4-compare-tt6', (r) => n0(r[1]) < 2200 && n0(r[2]) > 2400);
  const th = D('o5-add-tt6').hang.map((r) => n0(r[1]) + n0(r[2])); mot('o5-add-tt6', (r) => n0(r[1]) + n0(r[2]) === Math.max(...th)); mot('m5-story-tt6', (r) => { const n = n0(r[1]) * n0(r[2]); return n > 40000 && tron(n, 10000) === 40000; });
  mot('sm-circle-tt6', (r) => 2 * n0(r[1]) === 48 / 4); mot('ro-read-tt6', (r) => LM[r[1]] * 6 === 24); mot('as-angle-tt6', (r) => [3, 9].includes(LM[r[1]]));
  const k = bar('dc-conclude-tt6'); assert.equal(k[1], Math.max(...k)); assert.equal(k[1] - k[0], 15000); say('dc-conclude-tt6', /^Đúng/); say('ch-kind-tt6', /^Sai.*không thể$/); assert.equal(tron(12000 - 8360, 100), 3600); say('n4-round-tt6', /^Đúng/);
  const t = bar('n5-round-tt6').map((x) => tron(x, 10000)); assert.deepEqual(t, [30000, 40000, 20000]); say('n5-round-tt6', /^Sai.*30 000/); assert.equal(28400 - 4600, 23800); say('o5-story-tt6', /^Đúng/); assert.equal(15025 % 5, 0); say('m5-div-tt6', /^Sai, vì chia hết/);
  say('sm-tools-tt6', /^Đúng/); const c = D('sm-compose-tt6').dong; assert.equal(c[0].length - 1, c.length); say('sm-compose-tt6', /^Sai.*hình vuông cạnh 3 cm$/); const m = D('ro-clock-tt6').mat; assert.deepEqual(m.map((x) => x.gio), [7, 9]); say('ro-clock-tt6', /^Sai.*IX/); const d = D('sy-axis-tt6').dong; assert.equal(d[0].length / 2, d.length); say('sy-axis-tt6', /^Đúng.*3 cm$/);
  say('n4-read-tt6', /^Bước 1$/); assert.equal(13214 * 4, 52856); say('n5-read-tt6', /^Không có bước nào sai$/); assert.notEqual(30000 - 4008, 26008); say('o5-sub-tt6', /^Bước 2$/); assert.notEqual(16250 * 2, 32400); say('m5-mul-tt6', /^Bước 1$/); say('as-shape-tt6', /^Bước 2$/);
});

test('Toán 7: tính lại đáp số', () => {
  const q = D('m7-pk-direct-tt6').phan, so = D('m7-pk-cover-tt5').hang, dien = D('data-line-tt5').diem.map((x) => x.so).sort((a, b) => b - a), am = bar('ot-order-tt6'), x1 = 150 / 5, x2 = 160 / 5, x3 = 66 / 3;
  const to = (n0(so[1][2]) - n0(so[0][2])) / (n0(so[1][1]) - n0(so[0][1]));
  kq({ 'ang-pair-tt5': 2 * x1 - 10, 'ang-proof-tt5': 180 - D('ang-proof-tt5').goc, 'ang-bisect-tt6': (180 - 54 - 62) / 2, 'par-pairs-tt5': 3 * x2 + 8, 'par-pairs-tt6': 90 - 42, 'm7-pk-direct-tt5': (32 - 20) * 400 / 32, 'm7-pk-direct-tt6': q[1].so / 100 * 45, 'm7-pk-cover-tt5': n0(so[0][2]) - to * n0(so[0][1]),
    'gr-measure-tt5': 23, 'gr-measure-tt6': (180 - 108) / 2, 'gr-shortest-tt5': Math.min(...D('gr-shortest-tt5').hang.map((r) => n0(r[1]) * 40 + 120 - (n0(r[1]) <= 16 ? 50 : 0))), 'data-pie-tt5': (52 + 18) / (D('data-pie-tt5').phan[1].so / 100), 'data-pie-tt6': 180 - D('data-pie-tt6').phan[0].so * 3.6, 'data-line-tt5': (dien[0] + dien[1]) * 2 + 10,
    'pdiv-long-tt6': 2 * 3, 'ot-order-tt6': 40 - am[1] * 2 / 3 - am[3] / 3, 'ot-move-tt6': (114 / 2 + 9) / 3, 'rt-angle-tt5': 2 * x3 + 12, 'rt-angle-tt6': 90 - 36, 'tm-bisector-tt6': 180 - (180 - 90) / 2, 'pdiv-mono-tt5': (9 * 64 - 6 * 16 + 12) / 12 });
  assert.equal((2 * x1 - 10) + (3 * x1 + 40), 180); assert.equal((2 * x2 + 12) + (3 * x2 + 8), 180); assert.equal(D('par-pairs-tt5').goc, 2 * x2 + 12); assert.equal((x3 + 12) + (2 * x3 + 12), 90);
  daThuc('pop-addsub-tt5', (x) => (8 * x ** 3 - 4 * x * x) / (2 * x) - (x * x - 3 * x + 5)); daThuc('pop-mul-tt5', (x) => (x + 3) * (2 * x - 5) + 4); daThuc('pop-mul-tt6', (x) => (x + 2) * (x - 3) + 18); daThuc('pdiv-long-tt5', (x) => 2 * ((x * x + 9 * x + 14) / (x + 2) + x + 2));
  daThuc('ot-move-tt5', (x) => dt([7, -4, 3], x) - dt([-5, 2, 1], x)); daThuc('tm-centroid-tt6', (x) => 1.5 * (4 * x + 2) + 1.5 * (2 * x + 6)); daThuc('alt-circum-tt6', (x) => 3 * (2 * x + 5) - (x + 4));
});

test('Toán 7: số đo trong hình dựng được thật', () => {
  const [c, a, b] = D('tm-centroid-tt5').canh; near(Math.sqrt((2 * b * b + 2 * c * c - a * a) / 4), 3 * 7, 'trung tuyến AM', 1e-9); kq({ 'tm-centroid-tt5': 21 }); assert.equal(3 * 6 - 4, 2 * (6 + 1));
  const S = ([x, y, z]) => { const p = (x + y + z) / 2; return Math.sqrt(p * (p - x) * (p - y) * (p - z)); };
  const k = D('alt-circum-tt5').canh; near(k[0] * k[1] * k[2] / 4 / S(k), 65, 'bán kính đường tròn qua ba đỉnh', 1e-9); assert.equal(2 * 31 + 3, 31 + 34); kq({ 'alt-circum-tt5': 65 });
  const i = D('tm-bisector-tt5').canh; near(2 * S(i) / sum(i), 3, 'khoảng cách từ I tới cạnh', 1e-9); assert.deepEqual(byId['tm-bisector-tt5'].options.filter((o) => n0(o.text) > 3), [right(byId['tm-bisector-tt5'])]);
});

test('Toán 7: xét lời nói, tìm chỗ sai, bảng chỉ có một dòng đạt', () => {
  mot('ang-bisect-tt5', (r) => 2 * ps(r[1]) === ps(r[2])); mot('data-kind-tt5', (r) => ps(r[1]) + ps(r[2]) !== 90); mot('pop-check-tt5', (r) => 3 * gia(r[1], 1) + n0(r[2]) === 1 + 6 + 11); mot('tm-tell-tt6', (r) => /Luôn ở trong/.test(r[1]));
  assert.equal(180 - 124, 90 - 34); say('ang-pair-tt6', /^Đúng/); assert.equal(180 - 106, 74); say('par-test-tt5', /^Đúng, vì góc 3/); assert.equal(96 - 24 / 4 * 2, 84); say('par-test-tt6', /^Bước 1$/); say('ang-proof-tt6', /^Sai, vì Nam đảo/); say('thm-gtkl-tt5', /trung trực ΔABC; KL: OA = OB = OC$/); say('thm-gtkl-tt6', /^Sai.*MA = MD$/); say('thm-proof-tt5', /AH chung/); say('thm-proof-tt6', /^Đúng/);
  say('m7-pk-cover-tt6', /^Đúng/); say('gr-shortest-tt6', /^Sai.*ngắn hơn đường xiên BC$/); assert.equal(24 * 2 / 3, 16); say('data-kind-tt6', /^Đúng/); assert.equal(95 - 14 - 20 - 26 - 26, 9); say('data-line-tt6', /^Không có bước nào sai$/); say('rt-case-tt5', /^Cạnh huyền − góc nhọn/); say('rt-case-tt6', /^Đúng/);
  say('pop-addsub-tt6', /^Bước 2$/); assert.notEqual((12 * 8 - 6 * 4) / 6, 4 * 4 - 2 * 4); say('pop-check-tt6', /^Sai.*x = 2/); say('pdiv-mono-tt6', /^Bước 1$/); assert.equal(4 * (3 + 8) - 1.5, 42.5); say('ot-order-tt5', /^Bước 2$/); say('tm-tell-tt5', /^Sai.*trung trực O$/); assert.ok(180 - 2 * 38 > 90); say('alt-foot-tt5', /bên ngoài/); assert.ok(180 - 35 - 40 > 90); say('alt-foot-tt6', /^Sai.*góc A tù/);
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
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { day: 10, bang: 20, cot: 5, tranh: 2, 'dong-ho': 2, thuoc: 1, luoi: 5, 'goc-giao': 1, 'hai-duong': 4, 'tam-giac-goc': 8, quat: 3, gap: 1, 'tam-giac': 3 });
});
