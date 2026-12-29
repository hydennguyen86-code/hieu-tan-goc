/* Bộ luyện Khoa học 5, Toán 6 ghép hai bài (drills/khoahoc5-ket-hop-1.js, toan6-ket-hop-1.js): 12 + 22 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong hình; câu chọn phương án thử từng hàng của bảng; đo hình đã vẽ so với dữ liệu. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc5-ket-hop-1.js', 'drills/toan6-ket-hop-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.khoahoc5KetHop1Drills, ...KL.toan6KetHop1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const parts = (q, re) => (q.figure.svg.match(new RegExp('<\\w+[^>]*' + re + '[^>]*>', 'g')) || []).map(attrs);
const near = (a, b, msg, e) => assert.ok(Math.abs(a - b) < (e || 0.3), msg + ': ' + a + ' ≠ ' + b);

test('khung: 5 bộ, 34 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 5); assert.equal(QS.length, 68); assert.equal(new Set(QS.map((q) => q.id)).size, 68);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 34);
  SETS.forEach((s) => {
    assert.match(s.id, /^(khoahoc5|toan6)-kh-[a-z-]+$/); assert.match(s.title.vi, /^(Khoa học 5|Toán 6) · Ghép hai bài: /); assert.match(s.title.en, /^(Science 5|Maths 6) · Two lessons in one: /);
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
  at.forEach((n) => assert.ok(n >= 14 && n <= 20, at.join()));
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
/** Bảng có đúng một dòng đạt và dòng đó là đáp án. */
const mot = (id, dat) => { const r = D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat); assert.equal(r.length, 1, id); assert.ok(right(byId[id]).text.vi.includes(r[0][0]), id + ' ' + r[0][0]); };

const clock = (id) => D(id).mat.map((m) => m.gio * 60 + m.phut);
const allNums = (id) => nums(right(byId[id]).text.vi);

const so = (id) => D(id).diem.map((d) => d.so);
const pic = (id) => D(id).hang.map((h) => h.soHinh * D(id).moiHinh);
const dem1 = (id, dat) => assert.equal(nums(right(byId[id]).text.vi)[0], D(id).hang.map((h) => h.map((c) => c.vi || c)).filter(dat).length, id);
const buoc = (o) => Object.entries(o).forEach(([id, [k, re]]) => { say(id, new RegExp('^Bước ' + k + '$')); assert.match(D(id).o[k - 1].vi, re, id); });

const tb = (a) => sum(a) / a.length;
/** Đổi "2 tấn 3 tạ", "345 yến", "3 250 kg" ra ki-lô-gam. */
const kg = (c) => sum([...String(c.vi || c).matchAll(/(\d+(?: \d{3})*) (tấn|tạ|yến|kg)/g)].map((m) => +m[1].replace(/ /g, '') * { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1 }[m[2]]));
const tron = (x, h) => Math.round(x / h) * h;

/** Tính biểu thức số nguyên: luỹ thừa viết số nhỏ, "·", ":", dấu trừ dài. */
const MU = { '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6 };
const tinh = (s) => { const e = String(s.vi || s).replace(/−/g, '-').replace(/(\d+)([²³⁴⁵⁶])/g, (m, a, k) => '(' + a + '**' + MU[k] + ')').replace(/·/g, '*').replace(/:/g, '/'); assert.match(e, /^[\d\s()*/+-]+$/); return Function('return ' + e)(); };
const ucln = (a, b) => (b ? ucln(b, a % b) : a), bcnn = (a, b) => a * b / ucln(a, b), nt = (n) => n > 1 && Array.from({ length: n - 2 }, (_, i) => i + 2).every((k) => n % k);
const den = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const LM = { I: 1, V: 5, X: 10 }, lama = (s) => [...s].reduce((t, c, i, a) => t + (LM[c] < (LM[a[i + 1]] || 0) ? -LM[c] : LM[c]), 0);
/** Tập hợp trong phương án đúng (vi dấu ";", en dấu ",") bằng đúng tập tính lại. */
const tap = (id, a) => { const r = right(byId[id]).text; assert.deepEqual((r.vi.match(/−?\d+/g) || []).map((x) => +x.replace('−', '-')), a, id); assert.deepEqual((r.en.match(/−?\d+/g) || []).map((x) => +x.replace('−', '-')), a, id); };

test('Khoa học 5: bảng có đúng một dòng đạt, đọc đúng biểu đồ', () => {
  mot('s5-sl-comp-tt5', (r) => r[1] === 'Cát' && r[2] === 'Mùn nổi'); mot('s5-mx-kind-tt5', (r) => r[1] === 'Sạch' && r[2] === 'Trong');
  mot('s5-fl-parts-tt5', (r) => r[1] === 'Tơi, mùn' && r[2] === 'Hoa cái'); mot('s5-bs-tell-tt5', (r) => r[1] === 'Gọi 111' && r[2] === 'Gọi 115');
  const ot = bar('s5-sl-role-tt5'); assert.equal(ot.indexOf(Math.min(...ot)), 1); assert.match(byId['s5-sl-role-tt5'].explain.vi, /chỉ có 4 quả/);
  const nuoc = bar('s5-mx-apply-tt5'); assert.equal(nuoc[0], Math.max(...nuoc)); assert.equal(nuoc[3], Math.min(...nuoc)); assert.equal(nuoc[0] / nuoc[3], 4);
  assert.deepEqual(pic('s5-fl-poll-tt6'), [8, 20, 4]); say('s5-fl-poll-tt6', /^Có cả đất tơi xốp giàu mùn lẫn ong/);
  buoc({ 's5-sl-apply-tt5': [1, /nam châm tách sỏi/], 's5-mx-sep-tt5': [2, /Lọc lần nữa để giữ muối/], 's5-fl-poll-tt5': [3, /giữ hạt nổi/] });
});

test('Khoa học 5: an toàn thân thể và chăm sóc', () => {
  const tuoi = (id, dat) => D(id).hang.filter((r) => dat(+r[1])).map((r) => r[0].vi);
  assert.deepEqual(tuoi('s5-bs-rule-tt5', (n) => n < 18), ['Bé Na', 'Minh']); say('s5-bs-rule-tt5', /^Bé Na và Minh$/); assert.deepEqual(tuoi('s5-ls-stages-tt6', (n) => n >= 20), ['Bác Nam', 'Bà nội']); say('s5-ls-stages-tt6', /^Bác Nam và bà nội$/);
  say('s5-bs-rule-tt6', /^Sai, vì tuổi vị thành niên vẫn cần từ chối và kể lại$/); say('s5-bs-tell-tt6', /^Đúng, .*kể người lớn/); say('s5-ls-care-tt5', /gọi ngay bố mẹ$/); assert.match(byId['s5-ls-care-tt5'].explain.vi, /gọi 115, không gây nôn/); say('s5-ls-care-tt6', /không cho em ăn kẹo cứng và kể ngay bố mẹ$/); say('s5-mx-sep-tt6', /khối lượng .*bằng nhau/); say('s5-sl-role-tt6', /^Bỏ túi giấy/);
});

test('Toán 6: tính lại đáp số', () => {
  const xuong = bar('m6-pw-apply-tt5');
  kq({ 'm6-pw-def-tt5': 2 ** 5 % 6, 'm6-pw-apply-tt5': (xuong[0] + xuong[1]) * 1000 / 125, 'm6-dv-apply-tt5': pic('m6-dv-apply-tt5').reduce(ucln), 'm6-pr-def-tt5': den(11, 24).filter(nt).length, 'm6-pr-def-tt6': (1 + 37) * 2, 'm6-pr-factor-tt5': ucln(54, 72), 'm6-gl-apply-tt5': ucln(tinh(D('m6-gl-apply-tt5').hang[0][1]), tinh(D('m6-gl-apply-tt5').hang[1][1])), 'm6-in-ops-tt5': -35 - (15 - 28), 'm6-wo-props-tt5': 25 * 9 * 4, 'm6-io-brackets-tt5': (48 - 137) - (48 - 37), 'm6-io-multiply-tt5': -3 * 2 ** 3 + 10, 'm6-io-divisors-tt5': -ucln(18, 27) });
  assert.ok(nt(37));
  const nhiet = so('m6-in-apply-tt5'); nhiet.slice(1).forEach((v, i) => assert.equal(v - nhiet[i], -2)); kq({ 'm6-in-apply-tt5': nhiet[3] - 5 * 2 });
  const t = D('m6-io-multiply-tt6'); kq({ 'm6-io-multiply-tt6': t.tu + t.diem[0].vach / t.chia - 3 * 2 });
  const u = D('m6-in-order-tt5'), [a, b] = u.diem.map((d) => u.tu + d.vach / u.chia);
  tap('m6-in-order-tt5', den(a + 1, b - 1).filter((x) => x < 0)); tap('m6-st-sets-tt5', den(-12, -1).filter((x) => 12 % x === 0 && x > -5)); tap('m6-gl-gcd-tt5', den(4, 32).filter((x) => 32 % x === 0 && 48 % x === 0));
  tap('m6-gl-lcm-tt5', den(2, 31).filter((x) => (x - 1) % 4 === 0 && (x - 1) % 6 === 0)); tap('m6-dv-rules-tt5', den(0, 9).map((x) => 505 + 10 * x).filter((x) => x % 3 === 0 && x % 9));
  const c = right(byId['m6-st-numbers-tt5']).text; ['vi', 'en'].forEach((g) => assert.deepEqual(c[g].match(/[IVX]+/g).map(lama), den(1, 30).filter((x) => x % 4 === 0 && x % 6 === 0)));
  const tong = 2 ** 4 * 5 + 3 ** 3 * 2; byId['m6-dv-prop-tt5'].options.forEach((o) => assert.equal(tong % +o.text.vi === 0, !!o.correct)); say('m6-pr-apply-tt5', /^Không xếp được/); assert.ok(nt(ucln(38, 57)));
});

test('Toán 6: bảng có đúng một dòng đạt, bước sai', () => {
  mot('m6-pw-rules-tt6', (r) => tinh(r[1]) % 45 === 0); mot('m6-dv-rules-tt6', (r) => nt(+r[1])); mot('m6-dv-apply-tt6', (r) => +r[1] % 9 === 0 && +r[1] / 9 > 30); mot('m6-pr-apply-tt6', (r) => nt(+r[1]) && +r[1] % 4 === 1);
  mot('m6-gl-gcd-tt6', (r) => ucln(tinh(r[1]), tinh(r[2])) === 12); mot('m6-st-numbers-tt6', (r) => lama(r[1]) % 18 === 0); mot('m6-wo-divide-tt6', (r) => +r[1] % 5 === 2 && +r[1] % 9 === 2);
  const the = D('m6-in-order-tt6').hang.map((r) => tinh(r[1])); mot('m6-in-order-tt6', (r) => tinh(r[1]) === Math.min(...the));
  const kho = D('m6-in-apply-tt6').hang.map((r) => tinh(r[1]) / r[2]); assert.equal(new Set(kho).size, 4); mot('m6-in-apply-tt6', (r) => tinh(r[1]) / r[2] === Math.min(...kho));
  const clb = D('m6-wo-divide-tt5').cot.filter((x) => x.so % 12 === 10 && x.so % 15 === 10); assert.equal(clb.length, 1); assert.equal(right(byId['m6-wo-divide-tt5']).text.vi, clb[0].nhan.vi);
  buoc({ 'm6-pw-rules-tt5': [1, /= 2³ = 8$/], 'm6-pr-factor-tt6': [2, /45 = 5 · 9$/], 'm6-gl-apply-tt6': [3, /30:15 = 2$/], 'm6-wo-props-tt6': [2, /\(−100\) · 13$/] });
});

test('Toán 6: câu đúng hay sai', () => {
  assert.ok(!nt(3 ** 4 + 1)); say('m6-pw-def-tt6', /^Sai, .*82 là hợp số$/); assert.equal(4 * 10 ** 4 + 2 * 10 ** 2 + 7, 40207); say('m6-pw-apply-tt6', /^Đúng/); assert.ok(-24 % 6 === -0 && 36 % 6 === 0); say('m6-dv-prop-tt6', /^Đúng/);
  assert.equal(den(11, 60).find((x) => x % 6 === 3 && x % 8 === 3), 27); say('m6-gl-lcm-tt6', /^Đúng/); assert.equal(2 ** 4 - 5 ** 2, -9); say('m6-in-ops-tt6', /^Sai, .*−9/); assert.deepEqual(den(1, 9).filter(nt), [2, 3, 5, 7]); say('m6-st-sets-tt6', /^Sai, vì 1 không là số nguyên tố và 9 là hợp số$/);
  assert.equal(20 - (12 - 5), 13); say('m6-io-brackets-tt6', /^Sai, .*= 13$/); assert.equal(den(-7, 7).filter((x) => x && 7 % x === 0).length, 4); say('m6-io-divisors-tt6', /^Đúng/);
});

test('gợi ý của câu tìm bước sai không chỉ thẳng ra bước đó', () => {
  QS.filter((q) => q.data && q.data.loai === 'day').forEach((q) => q.options.filter((o) => !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /bước (đầu|cuối|giữa|mở đầu|\d)|ở giữa|là đúng/i, q.id); assert.doesNotMatch(o.feedback.en, /(first|last|middle|final|opening) step|step \d/i, q.id); }));
});

test('câu đúng hay sai: không để đáp án lúc nào cũng là "Sai"', () => {
  const x = QS.map((q) => right(q).text.vi), d = x.filter((v) => /^Đúng,/.test(v)).length, s = x.filter((v) => /^Sai,/.test(v)).length;
  assert.ok(d >= 7 && Math.abs(d - s) <= 3, d + ' đúng, ' + s + ' sai');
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
    if (h.loai === 'cot') parts(q, 'data-part="bar"').forEach((b, i) => near(+b.height, h.cot[i].so / h.vach * 26, id));
    if (h.loai === 'nhiet-ke') parts(q, 'data-part="level"').forEach((b, i) => near((226 - b.y) / 4, h.cot[i].do, id));
    if (h.loai === 'duong') { const d = parts(q, 'data-part="leg"').map((l) => l.x2 - l.x1), c = h.duong.flatMap((x) => x.chang.map((y) => n0(y))); assert.equal(d.length, c.length, id); d.forEach((x, i) => near(x / d[0], c[i] / c[0], id, 0.02)); }
    if (h.loai === 'gap') { const p = parts(q, 'data-part="point"'); assert.equal(p.length, h.diem.length, id); p.forEach((c, i) => near(p[0].cy - c.cy, (h.diem[i].so - h.diem[0].so) / h.vach * 26, id)); }
    if (h.loai === 'truc') { const k = parts(q, 'data-tick="'), p = parts(q, 'data-part="point"'); assert.equal(k.length, (h.den - h.tu) * h.chia + 1, id); h.diem.forEach((d, i) => near(+p[i].cx, +k[d.vach].x1, id)); }
    if (h.loai === 'dong-ho') parts(q, 'data-hand="minute"').forEach((l, i) => near((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 30 / Math.PI + 60) % 60, h.mat[i].phut, id));
    if (h.loai === 'thuoc') { const o = parts(q, 'data-part="object"')[0], t = parts(q, 'data-cm="'); near(+o.width / (t[1].x1 - t[0].x1), h.den - h.tu, id); }
    if (h.loai === 'tam-giac') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points), k = dist(B, C) / h.canh[1]; near(dist(A, B) / k, h.canh[0], id); near(dist(A, C) / k, h.canh[2], id); }
    if (h.loai === 'hop') [h.dai, h.rong, h.cao].forEach((x) => assert.ok(q.figure.svg.includes('>' + x + ' ' + (h.donVi.vi || h.donVi) + '<'), id + ' ' + x));
    if (h.loai === 'quat') assert.equal(sum(h.phan.map((x) => x.so)), 100, id);
    if (h.loai === 'tam-giac-goc') { const [A, B, C] = PT(parts(q, 'data-part="triangle"')[0].points); near(angle(A, B, C), h.goc[0], id, 0.5); near(angle(B, A, C), h.goc[1], id, 0.5); }
    if (h.loai === 'hai-duong') { const l = parts(q, 'data-part="line"'), c = huong(parts(q, 'data-part="cut"')[0]); near(c - huong(l[0]), h.goc, id, 0.5); near((c - huong(l[1]) + 180) % 180, h.goc2 || h.goc, id, 0.5); }
  });
  assert.deepEqual(dem, { bang: 16, cot: 4, day: 7, tranh: 2, truc: 2, gap: 1 });
});
