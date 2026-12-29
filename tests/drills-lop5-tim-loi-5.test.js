/* Bộ luyện lớp 5 tìm chỗ nhầm và đổi một dữ kiện (drills/toan5-tim-loi-5.js, drills/khoahoc5-tim-loi-4.js): 4 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan5-tim-loi-5.js', 'drills/khoahoc5-tim-loi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan5TimLoi5Drills, ...KL.khoahoc5TimLoi4Drills]), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId[id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 2 bộ, 4 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 2); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan5|khoahoc5)-tl-[a-z-]+$/); assert.match(s.title.vi, /^(Toán|Khoa học) 5 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^(Maths|Science) 5 · Spot the slip, try a change: /);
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
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [4, 4, 4, 4]);
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= 5, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= 5, g + ' ngắn nhất');
  });
});

test('bài làm của bạn: 1/4 là đúng hết, chỗ sai chia đều ba bước, gợi ý không chỉ thẳng', () => {
  const T = QS.filter((q) => /-tt[57]$/.test(q.id)), at = [0, 0, 0, 0]; assert.equal(T.length, 8);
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
  assert.deepEqual(at, [2, 2, 2, 2]);
  QS.filter((q) => /-tt[68]$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

const buoc = (q) => +(right(q).text.vi.match(/^Sai (?:bước|ý) (\d)/) || [0, 0])[1];
const sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id), o = (id) => D(id).o.map(cell);
const vi = (id) => nums(cau(id).prompt.vi), giai = (id, x) => assert.ok(cau(id).explain.vi.includes(x), id + ' giải: ' + x);
const bang = (id) => D(id).hang.map((r) => r.map(cell)), tong = (a) => a.reduce((x, y) => x + y, 0);

test('tỉ số: tính lại từ bảng, biểu đồ và đề', () => {
  const [n, bo, le, dung, cheo] = vi('m5-rc-ratio-tt5'), sap = bo * (dung + cheo) + le, b5 = o('m5-rc-ratio-tt5');
  sai('m5-rc-ratio-tt5', [nums(b5[0]).pop() === sap, nums(b5[1])[0] === n, true]); giai('m5-rc-ratio-tt5', sap + '/' + n);
  const [t, x] = bang('m5-rc-ratio-tt6').map((r) => +r[1]); assert.equal(vi('m5-rc-ratio-tt6')[0], t + x); den('m5-rc-ratio-tt6', t, t + x + 4); assert.ok(t / (t + x + 4) < t / (t + x)); say('m5-rc-ratio-tt6', /^Nhỏ đi/);
  const N = vi('m5-rc-ratio-tt7')[0], d = N * 3 / 8, g = N / 4, v = N - d - g, b7 = o('m5-rc-ratio-tt7').map(nums);
  sai('m5-rc-ratio-tt7', [b7[0].pop() === d, b7[1].pop() === g, b7[2][2] === N]); giai('m5-rc-ratio-tt7', v + '/' + N);
  const c = D('m5-rc-ratio-tt8').cot.map((z) => z.so), S = tong(c), c2 = [c[0], c[1] - 4, c[2] + 4]; assert.equal(tong(c2), S); den('m5-rc-ratio-tt8', c[0], S); giai('m5-rc-ratio-tt8', c2.join(' + ') + ' = ' + S);
});

test('mỗi lượt một khác: tính lại số trong bảng', () => {
  const b = bang('m5-rc-variation-tt5').map((r) => r[1].split('/').map(Number)); assert.ok(b[1][0] > b[0][0]); assert.equal(b[0][1] + b[1][1], 60); assert.equal(buoc(cau('m5-rc-variation-tt5')), 2);
  say('m5-rc-variation-tt6', /^Thường nhiều hơn 50, nhưng không biết chắc/); giai('m5-rc-variation-tt6', 'quanh ' + 100 * 3 / 4 + ' lần');
  const [p, q] = bang('m5-rc-variation-tt7').map((r) => r.slice(1).map(Number)), doi = ([n, k]) => Math.abs((k + 1) / (n + 1) - k / n); sai('m5-rc-variation-tt7', [p[1] / p[0] !== q[1] / q[0], doi(p) > doi(q), q[0] > p[0]]);
  const [a, , c] = vi('m5-rc-variation-tt8'); assert.equal(a + c, 100); assert.ok(Math.abs((a + c / 2) / 100 - 0.5) < 0.05); say('m5-rc-variation-tt8', /^Về gần một nửa/);
});

test('vi khuẩn: cần đủ ấm, ẩm và thức ăn; dặn an toàn', () => {
  bang('s5-ba-roles-tt7').forEach(([m, cho, tang]) => assert.equal(tang, /Ấm/.test(cho) && /ẩm/.test(cho) ? 'Nhanh' : 'Chậm', m)); assert.equal(buoc(cau('s5-ba-roles-tt7')), 0);
  assert.equal(buoc(cau('s5-ba-roles-tt5')), 2); say('s5-ba-roles-tt6', /^Không, vì không biết/); say('s5-ba-roles-tt8', /^Tăng nhanh hơn/);
  const [noi, hop] = D('s5-ba-hygiene-tt6').cot.map((c) => c.do); assert.ok(hop < noi); say('s5-ba-hygiene-tt6', /^Hộp nhỏ/); [noi, hop].forEach((x) => giai('s5-ba-hygiene-tt6', x + ' °C')); assert.match(cau('s5-ba-hygiene-tt6').prompt.vi, /giả sử/);
  assert.equal(buoc(cau('s5-ba-hygiene-tt5')), 1); assert.equal(buoc(cau('s5-ba-hygiene-tt7')), 3); say('s5-ba-hygiene-tt8', /đỡ dính lại vi khuẩn/);
  ['s5-ba-roles-tt6', 's5-ba-hygiene-tt5'].forEach((id) => assert.match(cau(id).explain.vi, /(đừng|không) nếm.*người lớn/, id));
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 11);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'nhiet-ke') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'tranh') d.hang.forEach((c) => co(c.nhan));
  });
});
