/* Bộ luyện Toán 4 hai bước (drills/toan4-hai-buoc-1.js): 29 kĩ năng × 2 câu, -tt3 nghĩ ngược, -tt4 chọn phương án, xét lời nói hoặc tìm chỗ sai.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan4-hai-buoc-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan4HaiBuoc1Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 4 bộ, 29 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 58); assert.equal(new Set(QS.map((q) => q.id)).size, 58);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 29);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan4-hb-[a-z-]+$/); assert.match(s.title.vi, /^Toán 4 · /); assert.match(s.title.en, /^Maths 4 · /);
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
  at.forEach((n) => assert.ok(n >= 11 && n <= 18, at.join()));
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
const chi = (id, dung) => byId[id].options.forEach((o) => assert.equal(!!dung(o.text.vi), !!o.correct, id + ' ' + o.text.vi));
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.endsWith(r[0][0]), id + ' ' + r[0][0]); };
const o = (id) => D(id).dong.join(''), to = (id) => o(id).split('#').length - 1;
const buoc = (id, i, re) => { assert.match(D(id).o[i - 1].vi, re, id); say(id, new RegExp('^Bước ' + i + '$')); };

test('số lớn, làm tròn, phân số: tính lại từ đề, hình và bảng', () => {
  assert.equal(o('m4-fr-def-tt3').length, 15); assert.equal(o('m4-fr-apply-tt3').length, 9);
  kq({ 'm4-fr-def-tt3': 11 - to('m4-fr-def-tt3'), 'm4-fr-rel-tt3': D('m4-fr-rel-tt3').diem[0].vach, 'm4-fr-apply-tt4': (6 - 4) - (6 - 5), 'm4-bn-build-tt3': 4000000 - 100000, 'm4-bn-apply-tt3': (3400000 - 6 * 500000) / 200000 });
  assert.equal(D('m4-fr-rel-tt3').chia, 8); say('m4-fr-rel-tt4', /^Sai.*7\/9 tờ$/); assert.equal(right(byId['m4-fr-apply-tt3']).text.vi, (9 - to('m4-fr-apply-tt3')) + '/9');
  mot('m4-fr-def-tt4', (r) => { const [a, b] = r[1].split('/').map(Number); return a / b > 4 / 9 && a < b; });
  say('m4-bn-read-tt3', /^tám triệu không trăm bốn mươi nghìn bảy trăm$/); buoc('m4-bn-read-tt4', 2, /năm trăm nghìn/);
  mot('m4-bn-build-tt4', (r) => { const s = String(n0(r[1])), k = s.length - 1 - s.indexOf('3'); return k >= 3 && k <= 5 && 3 * 10 ** k > 10000; });
  mot('m4-bn-apply-tt4', (r) => n0(r[1]) % 100000 === 0 && n0(r[1]) <= 2400000);
  const tron = (x, h) => Math.floor(x / h + 0.5) * h;
  chi('m4-cr-cmp-tt3', (v) => { const x = 4605000 + n0(v) * 10000; return x > 4648000 && x < 4662000; });
  assert.equal([...D('m4-cr-cmp-tt4').hang].sort((a, b) => b.soHinh - a.soHinh)[1].nhan.vi, right(byId['m4-cr-cmp-tt4']).text.vi);
  let be = 0; while (tron(be, 10000) !== 640000) be += 1; kq({ 'm4-cr-round-tt3': be });
  mot('m4-cr-round-tt4', (r) => tron(n0(r[1]), 100000) === 700000 && tron(n0(r[1]), 10000) === 660000);
  chi('m4-cr-apply-tt3', (v) => tron(760000, 100000) + tron(n0(v), 100000) === 2100000); say('m4-cr-apply-tt4', /^Sai, vì nhiều số khác nhau/); assert.equal(tron(2380000, 100000), tron(2420000, 100000));
});

test('biểu thức, nhân, chia', () => {
  chi('m4-ex-val-tt3', (v) => 35 - n0(v) * 4 === 11); mot('m4-ex-val-tt4', (r) => { const x = +r[1] + r[2] * 3; return x > 30 && x < 40; });
  chi('m4-ex-form-tt3', (v) => (16 + n0(v)) * 2 === 54); buoc('m4-ex-form-tt4', 1, /a \+ b×2$/); assert.equal(19 + 8 * 2, 35);
  const c = D('m4-ex-apply-tt3').duong[0].chang.map((x) => x.vi); chi('m4-ex-apply-tt3', (v) => n0(c[0]) + n0(v) + n0(c[2]) === 950);
  kq({ 'm4-ex-apply-tt4': Math.floor((200 - 50) / 30), 'm4-x2-method-tt3': 148 / 4 * 24, 'm4-x2-apply-tt3': 24 * 18 - 47, 'm4-d2-trial-tt3': 16 * 34 + 33, 'm4-d2-apply-tt3': Math.ceil(sum(bar('m4-d2-apply-tt3')) / 24) });
  assert.equal(38 * 5, 190); buoc('m4-x2-method-tt4', 3, /38 × 20 = 660/); assert.equal(38 * 20, 760);
  mot('m4-x2-apply-tt4', (r) => r[1] * r[2] >= 650 && r[1] * r[2] <= 720);
  assert.equal(Math.floor(285 / 37), 7); assert.equal(285 % 37, 26); buoc('m4-d2-trial-tt4', 3, /tăng thương lên 8/);
  assert.deepEqual([Math.floor(920 / 28), 920 % 28], [32, 24]); say('m4-d2-apply-tt4', /^Sai, chỉ đóng được 32 thùng đầy và lẻ 24/);
});

test('tổng hiệu, trung bình, dây cờ', () => {
  const kho = D('m4-sd-spot-tt4'), [A, B] = kho.hang.map((h) => h.soHinh * kho.moiHinh);
  kq({ 'm4-sd-find-tt3': (sum(bar('m4-sd-find-tt3')) - 14) / 2, 'm4-sd-spot-tt3': (124 - 20) / 2, 'm4-sd-spot-tt4': (B + 15) - (A - 15), 'm4-av-find-tt3': 18 * 4 - sum(bar('m4-av-find-tt3')), 'm4-av-apply-tt3': 18 * 5 - 16 * 3, 'm4-fg-gaps-tt3': 48 / 3, 'm4-fg-length-tt3': (142 - 6 * 15 - 5 * 6) / 2 });
  say('m4-sd-spot-tt4', /^Kho B/); say('m4-sd-find-tt4', /^Sai.*24 quả$/); assert.equal(50 - (76 - 50), 24); say('m4-av-find-tt4', /^Sai.*9 sao/); assert.ok(36 / 4 === 9 && 48 / 6 < 9);
  mot('m4-av-apply-tt4', (r) => { const n = r.slice(1).map(Number); return sum(n) / 3 >= 25 && Math.min(...n) >= 20; });
  mot('m4-fg-gaps-tt4', (r) => (r[1] - 1) * n0(r[2]) === 30 && r[1] > 6); assert.equal(5 * 14 + 4 * 5 + 2 * 9, 108); buoc('m4-fg-length-tt4', 3, /99 cm/);
});

test('góc, khối lượng, thế kỉ', () => {
  const goc = (g) => Math.min(g * 30 % 360, 360 - g * 30 % 360), loai = (x) => (x < 90 ? 'nhọn' : x === 90 ? 'vuông' : x < 180 ? 'tù' : 'bẹt');
  const g = D('m4-an-kinds-tt3').mat[0].gio; let k = 1; while (loai(goc(g + k)) !== 'tù') k += 1; kq({ 'm4-an-kinds-tt3': k, 'm4-an-meas-tt3': 25 + 80 });
  assert.equal(right(byId['m4-an-apply-tt3']).text.vi, 'Góc ' + loai(goc(D('m4-an-apply-tt3').mat[0].gio - 3)));
  mot('m4-an-kinds-tt4', (r) => n0(r[1]) - 90 === 35); say('m4-an-meas-tt4', /không trùng tâm thước/); say('m4-an-apply-tt4', /^Sai.*45°, là góc nhọn$/);
  const kg = (s) => [...s.matchAll(/(\d[\d ]*?) ?(tấn|tạ|yến|kg|yen|t)(?= |$)/g)].reduce((t, m) => t + +m[1].replace(/ /g, '') * { tấn: 1000, tạ: 100, yến: 10, yen: 10, kg: 1, t: 1000 }[m[2]], 0);
  kq({ 'm4-ms-convert-tt3': (kg('3 tấn 2 tạ') - kg('7 tạ')) / kg('5 yến'), 'm4-ms-compare-tt3': (kg('6 tấn') - kg('2 tấn 4 tạ')) / kg('6 yến'), 'm4-ct-which-tt3': 1701 + 25, 'm4-ct-span-tt3': 2040 - 115 });
  buoc('m4-ms-convert-tt4', 2, /5 yến = 500 kg/);
  D('m4-ms-compare-tt4').hang.forEach((r) => assert.equal(kg(r[1].vi || r[1]), kg(r[1].en || r[1]), 'vi và en cùng khối lượng')); mot('m4-ms-compare-tt4', (r) => kg(r[1]) >= 1200 && kg(r[1]) <= 1500);
  const tk = (n) => Math.ceil(n / 100); chi('m4-ct-which-tt4', (v) => tk(n0(v)) === 17 && n0(v) % 100 === 0); mot('m4-ct-span-tt4', (r) => tk(+r[1]) === 20 && 2026 - r[1] > 50);
});

test('hình vẽ đúng số liệu', () => {
  const dem = {};
  QS.filter((q) => q.figure).forEach((q) => {
    const h = q.data, id = q.id; dem[h.loai] = (dem[h.loai] || 0) + 1;
    assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 20), id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, id);
    if (h.loai === 'truc') { const t = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(t.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +t[d.vach].x1, id)); }
    if (h.loai === 'cot') { const b = parts(q, 'data-part="bar"'); assert.equal(b.length, h.cot.length, id); b.forEach((x, i) => near(x.height / b[0].height, h.cot[i].so / h.cot[0].so, id, 0.01)); }
    if (h.loai === 'luoi') assert.equal(parts(q, 'data-cell="#"').length, to(id), id);
    if (h.loai === 'dong-ho') parts(q, 'data-hand="hour"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 6 / Math.PI + 12) % 12, h.mat[i].gio, id));
  });
  assert.deepEqual(dem, { luoi: 2, bang: 11, truc: 1, day: 6, 'dong-ho': 2, duong: 1, cot: 3, tranh: 2 });
});
