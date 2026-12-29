/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 4 (drills/toan5-tim-loi-4.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan5-tim-loi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan5TimLoi4Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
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
const luoi = (id) => D(id).dong.flatMap((r, y) => [...r].flatMap((c, x) => (c === '#' ? [[x, y]] : [])));
/* gấp hình trải phẳng: lăn khối qua từng ô, đếm số mặt khác nhau chạm đất */
const gap = (O) => { const T = new Set(O.map(String)), mat = {};
  const lan = { '1,0': (m) => ({ d: m.r, r: m.u, u: m.l, l: m.d, n: m.n, s: m.s }), '-1,0': (m) => ({ d: m.l, l: m.u, u: m.r, r: m.d, n: m.n, s: m.s }), '0,1': (m) => ({ d: m.s, s: m.u, u: m.n, n: m.d, l: m.l, r: m.r }), '0,-1': (m) => ({ d: m.n, n: m.u, u: m.s, s: m.d, l: m.l, r: m.r }) };
  const q = [[O[0], { d: 1, u: 2, l: 3, r: 4, n: 5, s: 6 }]]; while (q.length) { const [p, m] = q.pop(); if (mat[p]) continue; mat[p] = m.d; Object.entries(lan).forEach(([k, f]) => { const [u, v] = k.split(',').map(Number), t = [p[0] + u, p[1] + v]; if (T.has(String(t)) && !mat[t]) q.push([t, f(m)]); }); }
  return new Set(Object.values(mat)).size; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a), rut = (a, b) => [a / gcd(a, b), b / gcd(a, b)], pt = (id) => D(id).hang.map((h) => nums(cell(h[h.length - 1]))[0]);
const chum = (O) => { const T = new Set(O.map(String)); return O.some(([x, y]) => T.has(String([x + 1, y])) && T.has(String([x, y + 1])) && T.has(String([x + 1, y + 1]))); };
const nep = (O) => { const T = new Set(O.map(String)); return O.reduce((a, [x, y]) => a + T.has(String([x + 1, y])) + T.has(String([x, y + 1])), 0); };
const thang4 = (O) => { const T = new Set(O.map(String)); return O.some(([x, y]) => [0, 1, 2, 3].every((k) => T.has(String([x + k, y]))) || [0, 1, 2, 3].every((k) => T.has(String([x, y + k])))); };

test('hình khai triển: gấp thử bằng máy và tính lại', () => {
  const A = luoi('ne-cube-tt5'); assert.equal(A.length, 6); assert.ok(chum(A)); sai('ne-cube-tt5', [true, gap(A) === 6, true]);
  const B = luoi('ne-cube-tt6'); assert.equal(gap(B), 6); const h = Math.max(...B.map((p) => p[1])), cuoi = B.filter((p) => p[1] === h); assert.equal(cuoi.length, 1);
  const x = Math.max(...B.filter((p) => p[1] === 1).map((p) => p[0])), M = B.filter((p) => p[1] !== h).concat([[x, h]]); assert.equal(gap(M), 6); say('ne-cube-tt6', /^Hộp vẫn kín$/);
  const C = luoi('ne-cube-tt7'); sai('ne-cube-tt7', [C.length === 6, !chum(C), !thang4(C) && gap(C) === 6]);
  const E = luoi('ne-cube-tt8'); assert.equal(gap(E), 6); den('ne-cube-tt8', 12 - nep(E)); giai('ne-cube-tt8', nep(E) + ' nếp gấp');
  const [d, c] = vi('ne-box-tt5'); sai('ne-box-tt5', [true, gan(d, d * PI), d * c === 90]); giai('ne-box-tt5', '18,84 cm'); assert.ok(gan(6 * PI, 18.84));
  const b = D('ne-box-tt6').hang.map((r) => nums(cell(r[1]))[0]); den('ne-box-tt6', b[0] - 8, b[1] - 8);
  assert.ok(gan(10 * PI, 31.4)); assert.equal(buoc(cau('ne-box-tt7')), 3); say('ne-box-tt7', /31,4 cm$/);
  const [L, W] = vi('ne-box-tt8'); den('ne-box-tt8', L, 2 * W);
});

test('phần trăm: tính lại', () => {
  sai('pc-meaning-tt5', [gan(3 / 50, 6 / 100), true, gan(6 / 100, 0.6)]);
  const O = luoi('pc-meaning-tt6'), n = D('pc-meaning-tt6').dong.join('').length, v = vi('pc-meaning-tt6'); assert.equal(n, v[0]); assert.equal(O.length / n * 100, v[1]); den('pc-meaning-tt6', (O.length + v[2]) / n * 100);
  sai('pc-meaning-tt7', [gan(8 / 100, 0.08), gan(0.1, 10 / 100), 8 / 100 < 0.1]);
  const [m, k] = vi('pc-meaning-tt8'); den('pc-meaning-tt8', 2 * k / (2 * m) * 100);
  const g = 400000 * 0.8 * 0.9; sai('pc-apply-tt5', [gan(400000 * 0.7, g), 0.3 * 400000 === 120000, true]); giai('pc-apply-tt5', 'còn 288 000 đồng'); assert.equal(tron(g, 0), 288000);
  const q = D('pc-apply-tt6').cot.map((c) => c.so), T = q[0] + q[1] + q[2]; assert.ok(cau('pc-apply-tt6').prompt.vi.includes('góp ' + q[1] / T * 100 + '%')); den('pc-apply-tt6', tron(q[1] / (T + 50) * 100, 2));
  const [a, b] = vi('pc-apply-tt7'); sai('pc-apply-tt7', [b - a === 10, gan((b - a) / a, 0.2), true]); giai('pc-apply-tt7', '= ' + (b - a) / a * 100 + '%');
  const S = D('pc-apply-tt8').hang.map((r) => r.soHinh); den('pc-apply-tt8', S[1] / (S[1] + S[2]) * 100);
});

test('biểu đồ hình quạt tròn: tính lại, các phần cộng đủ 100%', () => {
  ['pi-read-tt5', 'pi-read-tt6', 'pi-read-tt8', 'pi-calc-tt8'].forEach((id) => assert.equal(pt(id).reduce((a, b) => a + b), 100, id));
  const [f, w, c] = pt('pi-read-tt5'); sai('pi-read-tt5', [f > 50, w + c > f, c === 20]);
  den('pi-read-tt6', pt('pi-read-tt6')[0] / 5);
  const [x, h, t] = vi('pi-read-tt7'); sai('pi-read-tt7', [x + h + t === 80, 100 - 80 === 20, 20 === t]);
  den('pi-read-tt8', pt('pi-read-tt8')[0] / 3);
  sai('pi-calc-tt5', [true, true, 12 * 10 === 1200]); giai('pi-calc-tt5', '= 120 cuốn'); assert.ok(gan(120 * 0.4 - 120 * 0.3, 12)); giai('pi-calc-tt5', '48 cuốn'); giai('pi-calc-tt5', '36 cuốn');
  const N = D('pi-calc-tt6').hang.map((r) => nums(cell(r[1]))[0] * nums(cell(r[2]))[0] / 100); den('pi-calc-tt6', N[1] - N[0]); say('pi-calc-tt6', /^Tăng/);
  const [n, p, q] = vi('pi-calc-tt7'); sai('pi-calc-tt7', [100 - p - q === 15, n / 10 === 30, n * 0.15 === 45]); giai('pi-calc-tt7', '= ' + n * (100 - p - q) / 100 + ' chiếc');
  const s = pt('pi-calc-tt8'); den('pi-calc-tt8', 400000 * (s[2] - s[1]) / 100); say('pi-calc-tt8', /^Tăng/);
});

test('tổng và tỉ số: tính lại', () => {
  const [P, r, d] = vi('sr-solve-tt5'), m = P / 2 / (r + d); sai('sr-solve-tt5', [P / 2 === 80, true, true]); giai('sr-solve-tt5', 'Rộng ' + m * r + ' m, dài ' + m * d + ' m');
  const O = D('sr-solve-tt6'), s = O.hang.map((h) => h.soHinh * O.moiHinh); den('sr-solve-tt6', ...rut(s[0], s[1] - 6));
  sai('sr-solve-tt7', [true, 96 / 8 === 12, 12 * 5 === 36]); giai('sr-solve-tt7', '= 60 quyển'); assert.equal(60 + 36, 96); assert.ok(gan(36 / 60, 3 / 5));
  assert.equal(8 + 40, 48); assert.equal(8 / 40, 1 / 5); den('sr-solve-tt8', ...rut(16, 48));
  sai('sr-reason-tt5', [true, 7 + 2 === 5, true]); giai('sr-reason-tt5', 'Dây ngắn 12 m, dây dài 42 m'); assert.ok(12 + 42 === 54 && gan(12 / 42, 2 / 7));
  den('sr-reason-tt6', 50 / 10 * 2, 50 / 10 * 8);
  sai('sr-reason-tt7', [30 + 45 === 75, gan(30 / 45, 2 / 3), true]);
  let k = 0; for (let a = 1; a < 20; a++) for (let b = 1; b < 20; b++) if (a * 5 === b * 3) k++; den('sr-reason-tt8', k);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 27);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
