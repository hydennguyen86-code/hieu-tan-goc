/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 2 (drills/toan4-tim-loi-2.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan4-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan4TimLoi2Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['m4-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 32); assert.equal(new Set(QS.map((q) => q.id)).size, 32);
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
const ps = (s) => (String(s).match(/\d+\/\d+/g) || []).map((x) => { const [a, b] = x.split('/'); return a / b; });
test('bài làm của bạn: tính lại từng bước, bước lệch đầu tiên là bước đáp án nêu', () => {
  const o = (id) => D(id).o.map(cell), sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id);
  const cot = (id, n) => D(id).cot.find((c) => cell(c.nhan) === n).so, bs = (id) => cau(id).prompt.vi.split(/(?:Bước|Ý) \d: /).slice(1).map(nums);
  let b = bs('bc-read-tt5'); sai('bc-read-tt5', [b[0][0] === D('bc-read-tt5').vach, b[1].at(-1) * b[0][0] === cot('bc-read-tt5', '4B'), b[2][0] * b[2][1] === b[2][2] && b[2][2] === cot('bc-read-tt5', '4B')]);
  b = bs('bc-read-tt7'); assert.equal(b[0][0], D('bc-read-tt7').vach); assert.equal(b[1].at(-1) * b[0][0], 100); assert.equal(b[2][0] * b[2][1], b[2][2]); assert.equal(4 * b[0][0], cot('bc-read-tt7', 'Đợt 2')); assert.equal(buoc(cau('bc-read-tt7')), 2); say('bc-read-tt7', /4 vạch/);
  b = bs('bc-compare-tt5'); assert.deepEqual(b[0], [cot('bc-compare-tt5', 'Tổ 3'), cot('bc-compare-tt5', 'Tổ 2')]); assert.equal(b[0][0] + b[0][1], b[1][0]); assert.equal(buoc(cau('bc-compare-tt5')), 1);
  const k = (n) => cot('bc-compare-tt7', n); b = bs('bc-compare-tt7'); sai('bc-compare-tt7', [k('Thứ 7') - k('Thứ 6') === b[0].at(-1), k('Thứ 6') + k('Chủ nhật') === b[1].at(-1), false]);
  assert.notEqual(12 / 30, 4 / 5); sai('cf-equal-tt5', [false]); assert.equal(12 / 30, ps(cau('cf-equal-tt5').explain.vi)[1]);
  assert.equal(16 / 24, 4 / 6); sai('cf-equal-tt7', [true, true, false]);
  const [x, y] = ps(cau('cf-compare-tt5').prompt.vi), q1 = ps(o('cf-compare-tt5')[0]), q2 = ps(o('cf-compare-tt5')[1]); sai('cf-compare-tt5', [Math.abs(q1[1] - x) < 1e-9, Math.abs(q2[1] - y) < 1e-9, x > y]);
  const m = ps(o('cf-compare-tt7')[1]); sai('cf-compare-tt7', [true, m[0] === m[1], true]); assert.ok(2 / 3 > 5 / 9);
  sai('eo-identify-tt5', [false]); assert.equal(481 % 2, 1);
  const t = o('eo-identify-tt7').map((z) => nums(z).at(-1)); sai('eo-identify-tt7', t.map((z) => z % 2 === 0));
  sai('eo-reason-tt5', [315 % 2 && 427 % 2, false, false]); assert.equal((315 + 427) % 2, 0);
  sai('eo-reason-tt7', [241 % 2 && 309 % 2, true, 116 % 2 === 0 && (241 + 116 + 309) % 2 === 0]);
  sai('sc-group-tt5', [true, 8 * 125 === nums(o('sc-group-tt5')[1])[2], 1000 * 13 === nums(o('sc-group-tt5')[2])[2]]);
  sai('sc-group-tt7', [90 - 36 - 14 === 90 - (36 - 14), true, true]); assert.match(cau('sc-group-tt7').explain.vi, /= 40\./); assert.equal(90 - 36 - 14, 40);
  sai('sc-split-tt5', [10 + 4 === 14, 7 * 14 === 7 * 10 + 4, true]); sai('sc-split-tt7', [true, 6 * 13 + 6 * 7 === 6 * (13 + 7), 6 * 20 === 120]);
});

test('đổi một điều: tính lại từ số trong hình và đề', () => {
  const S = (id) => D(id).cot.map((c) => c.so), sum = (a) => a.reduce((x, y) => x + y, 0), H = (id) => D(id).hang.map((h) => h.map((c) => nums(cell(c))[0]));
  let a = S('bc-read-tt6'); a[0] += 20; assert.equal(Math.min(...a), a[2]); den('bc-read-tt6', a[2] / D('bc-read-tt6').vach); say('bc-read-tt6', /Chủ nhật/);
  let h = H('bc-read-tt8').map((r) => [r[1], r[2]]); assert.ok(h[1][0] * h[1][1] > h[0][0] * h[0][1] && h[1][0] * 5 < h[0][0] * h[0][1]); say('bc-read-tt8', /tưởng B đông hơn, thật ra A/);
  a = S('bc-compare-tt6'); den('bc-compare-tt6', a.length * 20, Math.max(...a) - Math.min(...a));
  a = S('bc-compare-tt8'); const s0 = sum(a); a = [a[0] + 10, a[1] - 20, a[2] + 10]; assert.equal(Math.max(...a), a[2]); assert.equal(new Set(a).size, 3); den('bc-compare-tt8', 4, s0);
  const l = D('cf-equal-tt6').dong.join(''), to = l.split('#').length - 1; assert.deepEqual(ps(right(cau('cf-equal-tt6')).text.vi), [to / l.length, (to + 2) / l.length]);
  assert.deepEqual(ps(right(cau('cf-equal-tt8')).text.vi), [2 / 5]);
  const [bx, by] = D('cf-compare-tt6').hang.map((r) => ps(r[1])[0]); assert.ok(bx > by && 3 / 12 < by); say('cf-compare-tt6', /^Lúc đầu X nhiều hơn, sau đó Y/);
  assert.ok(5 / 8 > 1 / 2 && 5 / 8 < 1); say('cf-compare-tt8', /^Lớn hơn một nửa$/);
  den('eo-identify-tt6', 2, 101 + 3 * 2);
  const ma = D('eo-identify-tt8').hang.map((r) => nums(r[1])[0]), ch = (v) => v.filter((x) => x % 2 === 0).length; assert.equal(ch(ma), ch(ma.map((x) => x + 2000))); den('eo-identify-tt8', ch(ma));
  den('eo-reason-tt6', (18 + 1 + 23 + 1) % 2); [21, 25, 33].forEach((n) => assert.equal((n + 3) % 2, 0)); say('eo-reason-tt8', /^Bàn nào cũng đủ 2 bạn$/);
  den('sc-group-tt6', 16 * 6 * 25);
  const tem = H('sc-group-tt8').map((r) => r[1]); assert.equal(tem[0] - 8 + tem[2] + 8, 100); assert.equal(tem[1] + tem[3], 100); assert.notEqual(tem[0] - 8 + tem[1], 100); den('sc-group-tt8', 100);
  const g = D('sc-split-tt6').dong; assert.equal(g[0].length, 12); den('sc-split-tt6', g.length * 7, g.length * 5, g.length * 12);
  den('sc-split-tt8', 9 * 12 + 8 * 8);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 25);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
