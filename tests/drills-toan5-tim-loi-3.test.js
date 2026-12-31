/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/toan5-tim-loi-3.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan5-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan5TimLoi3Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['m5-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 32); assert.equal(new Set(QS.map((q) => q.id)).size, 32);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan5-tl-[a-z-]+$/); assert.match(s.title.vi, /^Toán 5 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Maths 5 · Spot the slip, try a change: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), [5, 6, 7, 8].map((n) => l.key + '-tt' + n));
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
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [8, 8, 8, 8]);
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= 10, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= 10, g + ' ngắn nhất');
  });
});

test('bài làm của bạn: 1/4 là đúng hết, chỗ sai chia đều ba bước, gợi ý không chỉ thẳng', () => {
  const T = QS.filter((q) => /-tt[57]$/.test(q.id)), at = [0, 0, 0, 0]; assert.equal(T.length, 16);
  T.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    q.options.forEach((o) => {
      assert.match(o.text.vi, /^(Đúng hết, không (bước|ý) nào sai$|Sai (bước|ý) [123], vì )/, q.id); assert.match(o.text.en, /^(All correct, no (step|point) is wrong$|Wrong at (step|point) [123], because )/, q.id);
      assert.equal((o.text.vi.match(/^Sai (?:bước|ý) (\d)/) || [])[1], (o.text.en.match(/^Wrong at (?:step|point) (\d)/) || [])[1], q.id);
      if (!o.correct && /^Đúng hết/.test(o.text.vi)) { assert.doesNotMatch(o.feedback.vi, /bước (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /step \d|last step/, q.id); }
    });
    assert.equal(new Set(q.options.map((o) => (o.text.vi.match(/^Sai (?:bước|ý) (\d)/) || [0, 0])[1])).size, 4, q.id);
    at[+(right(q).text.vi.match(/^Sai (?:bước|ý) (\d)/) || [0, 0])[1]]++;
  });
  assert.deepEqual(at, [4, 4, 4, 4]);
  QS.filter((q) => /-tt[68]$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

const buoc = (q) => +(right(q).text.vi.match(/^Sai (?:bước|ý) (\d)/) || [0, 0])[1];
const sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id), o = (id) => D(id).o.map(cell), so = (id) => right(cau(id)).text.vi;
const vi = (id) => nums(cau(id).prompt.vi), gan = (a, b) => Math.abs(a - b) < 1e-9, tron = (x, n) => Math.round((x + 1e-9) * 10 ** n) / 10 ** n, PI = 3.14;
const giai = (id, x) => assert.ok(cau(id).explain.vi.includes(x), id + ' giải: ' + x);
/* mặt ngoài của một tập khối đơn vị */
const ngoai = (K) => { const T = new Set(K.map(String)); return K.reduce((a, [x, y, z]) => a + [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].filter(([u, v, w]) => !T.has(String([x + u, y + v, z + w]))).length, 0); };
const hop = (a, b, c) => { const K = []; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) for (let z = 0; z < c; z++) K.push([x, y, z]); return K; };
const luoi = (id) => D(id).dong.flatMap((r, y) => [...r].flatMap((c, x) => (c === '#' ? [[x, y]] : [])));
/* gấp hình trải phẳng: lăn khối qua từng ô, đếm số mặt khác nhau chạm đất */
const gap = (O) => { const T = new Set(O.map(String)), mat = {};
  const lan = { '1,0': (m) => ({ d: m.r, r: m.u, u: m.l, l: m.d, n: m.n, s: m.s }), '-1,0': (m) => ({ d: m.l, l: m.u, u: m.r, r: m.d, n: m.n, s: m.s }), '0,1': (m) => ({ d: m.s, s: m.u, u: m.n, n: m.d, l: m.l, r: m.r }), '0,-1': (m) => ({ d: m.n, n: m.u, u: m.s, s: m.d, l: m.l, r: m.r }) };
  const q = [[O[0], { d: 1, u: 2, l: 3, r: 4, n: 5, s: 6 }]]; while (q.length) { const [p, m] = q.pop(); if (mat[p]) continue; mat[p] = m.d; Object.entries(lan).forEach(([k, f]) => { const [u, v] = k.split(',').map(Number), t = [p[0] + u, p[1] + v]; if (T.has(String(t)) && !mat[t]) q.push([t, f(m)]); }); }
  return new Set(Object.values(mat)).size; };
test('các mặt của hình hộp: tính lại', () => {
  sai('bs-net-tt5', [6 === 4, 6 * 6 === 36, 36 * 6 === 216]); giai('bs-net-tt5', '36 × 4 = 144 cm²');
  const L = luoi('bs-net-tt6'), r = Math.max(...L.map((p) => p[0])) + 1, c = Math.max(...L.map((p) => p[1])) + 1; assert.equal(L.length, r * c);
  [1, 2, 3].forEach((h) => den('bs-net-tt6', 2 * ngoai(hop(r, c, h)) - ngoai(hop(r, c, 2 * h))));
  const O = luoi('bs-net-tt7'); assert.equal(O.length, 6); sai('bs-net-tt7', [O.length === 6, O.filter((p) => p[0] === 1).length === 4, gap(O) === 6]);
  den('bs-net-tt8', ngoai(hop(4, 1, 1)) - ngoai(hop(3, 1, 1))); giai('bs-net-tt8', ngoai(hop(3, 1, 1)) + ' mặt ngoài'); giai('bs-net-tt8', ngoai(hop(4, 1, 1)) + ' mặt ngoài');
  const [a, b, h] = vi('bs-area-tt5'); sai('bs-area-tt5', [a * b === 28, (a + b) * 2 * h === 84, 84 + 28 * 2 === 140]); giai('bs-area-tt5', '= ' + ngoai(hop(a, b, h)) + ' cm²');
  const e = D('bs-area-tt6').hang.map((x) => nums(cell(x[1]))[0]); den('bs-area-tt6', ngoai(hop(e[1], e[1], e[1])) / ngoai(hop(e[0], e[0], e[0])));
  const A = ngoai(hop(4, 4, 4)), B = ngoai(hop(8, 2, 4)); sai('bs-area-tt7', [4 * 4 === 16 && 8 * 2 === 16, true, A === B]); giai('bs-area-tt7', 'của A là ' + A + ' cm², của B là ' + B + ' cm²');
  const [d, g, k, xq, bot, them] = vi('bs-area-tt8'); assert.equal((d + g) * 2 * k, xq); den('bs-area-tt8', (d - bot + g + them) * 2 * k);
});

test('thể tích: tính lại', () => {
  sai('vo-count-tt5', [true, true, 16 * 4 === 20]); giai('vo-count-tt5', hop(4, 4, 4).length + ' cm³');
  const v = D('vo-count-tt6').cot[1].so; den('vo-count-tt6', v - 1); const H = hop(5, 4, 3); assert.equal(H.length, v); assert.equal(ngoai(H.filter((p) => String(p) !== '4,3,2')), ngoai(H)); say('vo-count-tt6', /mặt ngoài như cũ$/);
  const [a, b, c, l] = vi('vo-count-tt7'); sai('vo-count-tt7', [a * b * c === 72, l * l * c === 1, true]); giai('vo-count-tt7', a * b * c + ' − 3 = ' + (a * b * c - l * l * c) + ' cm³');
  const n = vi('vo-count-tt8')[0]; den('vo-count-tt8', hop(2 * n, 2 * n, 2 * n).length / hop(n, n, n).length);
  sai('vo-real-tt5', [gan(1.2 * 1000, 120), true, 120 / 20 === 6]); giai('vo-real-tt5', '= ' + 1200 / 20 + ' can');
  const [s, m, t] = vi('vo-real-tt6'); den('vo-real-tt6', s * m / t);
  const [p, q, u, w] = vi('vo-real-tt7'); sai('vo-real-tt7', [gan(w - u, 0.6), gan(p * q * 0.6, 12), true]);
  const T = D('vo-real-tt8'), x = vi('vo-real-tt8'); assert.deepEqual(x.slice(0, 2), [5, 8]); den('vo-real-tt8', T.hang[1].soHinh * T.moiHinh * x[0] / x[1]);
});

test('hình tròn: tính lại', () => {
  sai('ci-round-tt5', [gan(5 * 2 * PI, 15.7), gan(15.7 * 2, 31.4), true]); giai('ci-round-tt5', '62,8 cm'); assert.ok(gan(2 * 2 * 5 * PI, 62.8));
  const [d, v, e] = vi('ci-round-tt6'); den('ci-round-tt6', d * v / e);
  const [day, r] = vi('ci-round-tt7'); sai('ci-round-tt7', [r * 2 === 14, gan(14 * PI, 43.96), day > 2 * r * PI]);
  const k = D('ci-round-tt8'), D0 = k.den - k.tu; assert.equal(D0, 6); den('ci-round-tt8', tron((D0 + 2) * PI - D0 * PI, 2)); giai('ci-round-tt8', '18,84'); giai('ci-round-tt8', '25,12'); assert.ok(gan(tron(D0 * PI, 2), 18.84) && gan(tron(8 * PI, 2), 25.12));
  sai('ci-area-tt5', [true, 6 * 2 === 6 * 6, gan(12 * PI, 37.68)]); assert.ok(gan(36 * PI, 113.04)); giai('ci-area-tt5', '113,04 dm²');
  den('ci-area-tt6', 2 * vi('ci-area-tt6')[0]); say('ci-area-tt6', /^Diện tích như cũ, chu vi thêm/);
  sai('ci-area-tt7', [true, gan(25 * PI, 78.5), gan(10 * PI, 78.5)]); giai('ci-area-tt7', '31,4 dm');
  const [, a, b] = vi('ci-area-tt8'); den('ci-area-tt8', tron((b * b - a * a) * PI, 2));
});

test('tam giác và hình thang: tính lại', () => {
  sai('ta-triangle-tt5', [true, 14 * 5 === 70, 14 * 5 / 2 === 70]); giai('ta-triangle-tt5', '= 35 cm²');
  const [a, h] = vi('ta-triangle-tt6'); den('ta-triangle-tt6', a * h / 2); say('ta-triangle-tt6', /^Vẫn là/);
  const [u, v, w] = vi('ta-triangle-tt7'); assert.equal(u * u + v * v, w * w); sai('ta-triangle-tt7', [true, w === u, 8 * 10 / 2 === 40]); giai('ta-triangle-tt7', '= ' + u * v / 2 + ' cm²');
  const [b, c] = vi('ta-triangle-tt8'); den('ta-triangle-tt8', b / 2 * c / 2);
  const [m, n, k, x] = vi('ta-trapezium-tt5'); assert.ok(x > k); sai('ta-trapezium-tt5', [x === k, m + n === 16, 16 * 7 / 2 === 56]); giai('ta-trapezium-tt5', '= ' + (m + n) * k / 2 + ' cm²');
  const [be, lon, cao] = vi('ta-trapezium-tt6'); den('ta-trapezium-tt6', lon * cao / 2); say('ta-trapezium-tt6', /^Hình tam giác/); giai('ta-trapezium-tt6', 'từ ' + (be + lon) * cao / 2 + ' cm²');
  const [p, q, s, l] = vi('ta-trapezium-tt7'); sai('ta-trapezium-tt7', [p + q === 30, (p + q) * s / 2 === 150, 150 - l === 100]);
  const [e, f, g] = D('ta-trapezium-tt8').hang.map((z) => nums(cell(z[1]))[0]); den('ta-trapezium-tt8', e + f, (e + f) * g);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 22);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
