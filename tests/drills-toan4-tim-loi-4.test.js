/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 4 (drills/toan4-tim-loi-4.js): 6 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan4-tim-loi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan4TimLoi4Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['m4-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 3 bộ, 6 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 3); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan4-tl-[a-z-]+$/); assert.match(s.title.vi, /^Toán 4 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Maths 4 · Spot the slip, try a change: /);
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
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [6, 6, 6, 6]);
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= 8, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= 8, g + ' ngắn nhất');
  });
});

test('bài làm của bạn: 1/4 là đúng hết, chỗ sai chia đều ba bước, gợi ý không chỉ thẳng', () => {
  const T = QS.filter((q) => /-tt[57]$/.test(q.id)), at = [0, 0, 0, 0]; assert.equal(T.length, 12);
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
  assert.deepEqual(at, [3, 3, 3, 3]);
  QS.filter((q) => /-tt[68]$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

const buoc = (q) => +(right(q).text.vi.match(/^Sai (?:bước|ý) (\d)/) || [0, 0])[1];
const sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id), o = (id) => D(id).o.map(cell), so = (id) => right(cau(id)).text.vi;
const vi = (id) => nums(cau(id).prompt.vi), giay = (x) => { const p = (String(x).match(/(\d+) phút/) || [0, 0])[1], g = (String(x).match(/(\d+) giây/) || [0, 0])[1]; return +p * 60 + +g; };
test('đường thẳng và hình bốn cạnh: tính lại từ hình', () => {
  sai('pl-lines-tt5', [!/xiên/.test(o('pl-lines-tt5')[0]), true, true]);
  const L = D('pl-lines-tt6').dong, h = L.map((r, i) => (r.includes('#') ? i : -1)).filter((i) => i >= 0); assert.equal(h.length, 2); den('pl-lines-tt6', h[1] - h[0] - 1 + vi('pl-lines-tt6')[1]); say('pl-lines-tt6', /^Vẫn song song/);
  sai('pl-lines-tt7', [true, true, true]);
  const G = D('pl-lines-tt8').dong, n = G[0].length, c = [...Array(n).keys()].filter((x) => G.every((r) => r[x] === '#')), r = G.filter((x) => !x.includes('.')); assert.equal(c.length, 1); assert.equal(r.length, 1); assert.ok(c[0] + vi('pl-lines-tt8')[0] < n); say('pl-lines-tt8', /^Vuông góc với vạch ngang, song song với chỗ cũ$/);
  const [a, b] = nums(o('pl-quads-tt5')[1]); sai('pl-quads-tt5', [true, true, a === b]); assert.match(cau('pl-quads-tt5').explain.vi, /không phải hình bình hành/);
  const k = D('pl-quads-tt6').hang.map((x) => nums(x[1])[0]), P = (k[0] + k[1]) * 2; assert.notEqual(k[0], k[1]); den('pl-quads-tt6', (k[0] * 2 + k[1] * 2) * 2 / P); assert.ok(cau('pl-quads-tt6').explain.vi.includes(P + ' cm thành ' + P * 2 + ' cm'));
  sai('pl-quads-tt7', [true, false, true]);
  const [x, y] = vi('pl-quads-tt8'); den('pl-quads-tt8', (x + y) * 4 - x * 4); say('pl-quads-tt8', /^Vẫn là hình thoi/);
});

test('đơn vị diện tích và phủ kín mặt: tính lại từ hình', () => {
  const [d, r, g] = vi('au-convert-tt5'); assert.equal(d * r, nums(o('au-convert-tt5')[0])[2]); assert.ok(d * 10 * r > g && d * r < g); sai('au-convert-tt5', [false, true, true]); assert.ok(cau('au-convert-tt5').explain.vi.includes(d * 10 * r + ' cm²'));
  const T = D('au-convert-tt6').hang.map((x) => [nums(x[1])[0], nums(x[2])[0]]); assert.equal(T[0][0] * T[0][1], T[1][0] * T[1][1]); assert.ok(T[1][0] + T[1][1] > T[0][0] + T[0][1]); say('au-convert-tt6', /^Diện tích như cũ, chu vi dài hơn$/);
  const [m, cat, ban] = vi('au-convert-tt7'); sai('au-convert-tt7', [nums(o('au-convert-tt7')[0])[1] === m * 100, /160 dm²/.test(o('au-convert-tt7')[1]), true]); assert.equal((m * 100 - cat) / ban, 20); assert.match(cau('au-convert-tt7').explain.vi, /mỗi bạn được 20 dm²/);
  const [t1, t2] = vi('au-convert-tt8'); den('au-convert-tt8', t1 * 100 / t2);
  const [nd, nr, gd, gr] = vi('au-tile-tt5'); sai('au-tile-tt5', [nums(o('au-tile-tt5')[0])[2] === gd * gr, nd * nr === 60, 60 / 5 === 12]); assert.equal(nd % gd + nr % gr, 0); assert.ok(cau('au-tile-tt5').explain.vi.includes('= ' + nd * nr / (gd * gr) + ' viên'));
  const K = D('au-tile-tt6').dong, w = K[0].length, hh = K.length; assert.ok(K.every((x) => /^#+$/.test(x))); den('au-tile-tt6', w * (hh + 2) / 4 - w * hh / 4);
  const S7 = D('au-tile-tt7').dong; let du = 0; for (let i = 0; i < S7.length; i += 2) for (let j = 0; j < S7[0].length; j += 2) { const u = S7[i][j] + S7[i][j + 1] + S7[i + 1][j] + S7[i + 1][j + 1]; assert.ok(u === '####' || u === '....'); if (u === '####') du++; }
  assert.equal(S7.join('').split('#').length - 1, 20); assert.equal(du, 5); sai('au-tile-tt7', [true, true, true]);
  const [td, tc, e] = vi('au-tile-tt8'); assert.equal((td % (2 * e)) + (tc % e), 0); assert.equal(td * tc / (2 * e * e) * 2, td * tc / (e * e)); say('au-tile-tt8', /^Còn một nửa$/);
});

test('giây: tính lại từ đề và hình', () => {
  const [a, b] = vi('se-convert-tt5'); assert.equal(a + b, 80); assert.ok(a + b > 60); sai('se-convert-tt5', [true, false, true]);
  assert.equal(giay(so('se-convert-tt6').split(',')[1]), vi('se-convert-tt6')[1] * 5 + 60); say('se-convert-tt6', /^Số 4,/);
  const [h, p, s, dai] = vi('se-convert-tt7'), het = p * 60 + s + dai, B = o('se-convert-tt7'); sai('se-convert-tt7', [nums(B[0])[2] === s + dai, giay(B[1].split('=')[1]) === s + dai, giay(B[2]) === het]); assert.ok(cau('se-convert-tt7').explain.vi.includes(`${h} giờ ${Math.floor(het / 60)} phút ${het % 60} giây`));
  const d = D('se-convert-tt8'), luot = d.hang.reduce((x, y) => x + y.soHinh, 0) * d.moiHinh; den('se-convert-tt8', luot * 2 / 60);
  cau('se-convert-tt8').options.filter((x) => !x.correct).forEach((x) => assert.notEqual(giay(x.text.vi), luot * 2));
  const kh = giay('1 phút 15 giây'); assert.equal(kh, 75); sai('se-compare-tt5', [true, 82 > kh, 82 < kh]);
  const [x, y, z] = vi('se-compare-tt6'); den('se-compare-tt6', (x - z) - (y - z));
  const c = Object.fromEntries(D('se-compare-tt7').cot.map((k) => [k.nhan.vi, k.so])), hai = Object.keys(c).sort((m, n) => c[m] - c[n]).slice(0, 2); assert.deepEqual(hai.sort(), ['Chi', 'Nga']); assert.ok(c.Chi + c.Nga === 90 && 90 < 120); sai('se-compare-tt7', [true, true, true]);
  const [in1, tre] = vi('se-compare-tt8'); den('se-compare-tt8', in1, tre);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 18);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
