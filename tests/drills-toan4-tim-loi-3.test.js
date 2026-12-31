/* Bộ luyện Toán 4 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/toan4-tim-loi-3.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan4-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan4TimLoi3Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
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
const ps = (s) => (String(s).match(/\d+\/\d+/g) || []).map((x) => { const [a, b] = x.split('/'); return a / b; }), gan = (a, b) => Math.abs(a - b) < 1e-9;
const sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id), o = (id) => D(id).o.map(cell), so = (id) => right(cau(id)).text.vi;
test('phân số: tính lại từng bước và sau khi đổi', () => {
  const cong = (z) => { const p = ps(z); return gan(p[0] + p[1], p[2]); }, bang2 = (z) => { const p = ps(z); return gan(p[0], p[1]); };
  sai('af-same-tt5', [cong(o('af-same-tt5')[0]), true, true]); assert.ok(5 / 9 + 6 / 9 > 1);
  const c = D('af-same-tt6').duong[0].chang.map((x) => ps(cell(x))[0]); assert.ok(gan(ps(so('af-same-tt6'))[0], c[0] - 1 / 8 + c[1] + 1 / 8));
  sai('af-same-tt7', [true, cong(o('af-same-tt7')[1]), gan(ps(o('af-same-tt7')[2])[0], 1 - 9 / 12)]);
  const [da, con] = ps(so('af-same-tt8')); assert.ok(gan(da, 2 / 9 + 4 / 9 + 2 / 9) && gan(da + con, 1));
  sai('af-diff-tt5', [6 % 3 === 0, gan(1 / 3, ps(o('af-diff-tt5')[1])[0]), gan(5 / 6 - 4 / 6, 1 / 6)]);
  const v = D('af-diff-tt6').hang.map((h) => ps(h[1])[0]); assert.ok(gan(v[0] + v[1], 1 / 2) && v[0] + 2 * v[1] > 1 / 2 && v[0] + 2 * v[1] < 1); say('af-diff-tt6', /^Lúc đầu đúng một nửa, sau đó hơn một nửa$/);
  sai('af-diff-tt7', [bang2(o('af-diff-tt7')[0]), cong(o('af-diff-tt7')[1]), bang2(o('af-diff-tt7')[2])]);
  assert.ok(gan(ps(so('af-diff-tt8'))[0], (5 / 6 - 1 / 6) - (5 / 6 - 1 / 3))); say('af-diff-tt8', /^Nhiều hơn/);
  sai('mf-mul-tt5', [3 * 4 === 12, 4 * 5 === 20, bang2(o('mf-mul-tt5')[2])]); assert.ok(gan(3 / 4 * 4 / 5, 3 / 5));
  const L = D('mf-mul-tt6').dong.join(''), M = D('mf-mul-tt8').dong.join(''), ti = (x) => (x.split('#').length - 1) / x.length; assert.ok(gan(ti(L), 3 / 5 * 2 / 3)); say('mf-mul-tt6', /^To bằng/);
  assert.ok(gan(ti(M), 1 / 2 * 3 / 4) && gan(ps(so('mf-mul-tt8'))[0], ti(M) / 2) && gan(ti(M) / 2, 1 / 4 * 3 / 4));
  sai('mf-mul-tt7', [true, 4 * 3 === 7, true]); assert.ok(gan(3 / 4 * 2 / 3, 1 / 2)); assert.match(cau('mf-mul-tt7').explain.vi, /1\/2 m/);
  sai('mf-div-tt5', [3 / 2 === 3, true, true]); assert.ok(gan(4 / (2 / 3), 6)); assert.match(cau('mf-div-tt5').explain.vi, /12 : 2 = 6 bạn/);
  den('mf-div-tt6', Math.round(3 / (1 / 4 + 1 / 8))); assert.equal(3 / (1 / 4), 12);
  sai('mf-div-tt7', [true, gan(3 / 4 * 2, 6 / 4), gan(6 / 4, 4 / 2)]);
  const dai = cau('mf-div-tt8').options.map((x) => [x.correct, ps(x.text.vi)[0] || 1]); dai.forEach(([d, m]) => assert.equal(4 / m < 4 - 1e-9, !!d)); assert.equal(dai.length, 4);
});

test('tìm một phần: tính lại từng bước và sau khi đổi', () => {
  const [h, c, h2] = nums(cau('ur-solve-tt5').prompt.vi); sai('ur-solve-tt5', [c / h * (h2 - h) === 3, true, true]); assert.equal(c / h * h2, 63); assert.match(cau('ur-solve-tt5').explain.vi, /= 63 cái/);
  const g = D('ur-solve-tt6').hang.map((r) => r.map((x) => nums(cell(x))[0])); assert.equal(g[0][1] / g[0][0], g[1][1] / g[1][0]); den('ur-solve-tt6', 50000 / g[0][0] * g[1][0] - g[1][1]);
  sai('ur-solve-tt7', [54 / 6 === 9, true, nums(o('ur-solve-tt7')[2])[2] === 72 / 9]);
  den('ur-solve-tt8', 360 / (180 / 3 * 2));
  sai('ur-reason-tt5', [true, false, true]); assert.equal(90000 / 3 * 5, 150000); assert.equal(90000 / (2 + 3 + 4), 10000);
  const m = D('ur-reason-tt6').hang.map((r) => nums(r[2])[0] / nums(r[1])[0]); assert.ok(m[0] < m[1]); assert.equal(42000 / 6, m[0]); say('ur-reason-tt6', /^Lúc đầu X lợi hơn, sau đó hai lốc như nhau$/);
  sai('ur-reason-tt7', [4 * 8000 === 32000, 10 / 5 === 2, 32000 * 2 === nums(o('ur-reason-tt7')[2])[2]]);
  assert.equal(24 / 3 * 7, 56); assert.notEqual(48 + 1, 56); assert.notEqual(48 + 24, 56); say('ur-reason-tt8', /^Lấy 24 chia 3, rồi nhân với 7$/);
});

test('dãy số liệu: đếm lại từ hình', () => {
  const T = (id) => D(id).hang.map((h) => h.soHinh * D(id).moiHinh), sum = (a) => a.reduce((x, y) => x + y, 0), khac = (a) => new Set(a).size, C = (id) => D(id).cot.map((c) => c.so);
  const B = (id) => D(id).hang.map((h) => (cell(h[1]).trim() === '' ? null : +cell(h[1]))), co = (a) => a.filter((x) => x !== null);
  let a = T('ds-read-tt5'); sai('ds-read-tt5', [a.length === 5, sum(a) === 70, khac(a) === 5]);
  a = B('ds-read-tt6'); const b = a.map((x) => (x === null ? 0 : x)); den('ds-read-tt6', b.length - co(a).length, khac(b)); assert.equal(khac(co(a)), khac(b));
  a = B('ds-read-tt7'); sai('ds-read-tt7', [a[1] === 0 && a[3] === 0, co(a).length === 4, sum(co(a)) === 39]);
  a = T('ds-read-tt8'); a[0] += 4; a[2] -= 4; den('ds-read-tt8', a.length, khac(a));
  a = C('ds-order-tt5'); const y1 = cau('ds-order-tt5').prompt.vi.split(/Ý \d: /).slice(1).map(nums); sai('ds-order-tt5', [y1[0].join() === a.join(), y1[1].join() === [...a].sort((p, q) => p - q).join(), true]);
  a = C('ds-order-tt6').sort((p, q) => p - q); const s = [...a.slice(0, 4), 50]; assert.deepEqual([s[0] !== a[0], s[2] !== a[2], s[4] !== a[4]], [false, false, true]); say('ds-order-tt6', /^Chỉ số lớn nhất đổi$/);
  const k = nums(o('ds-order-tt7')[0]), tang = k.slice(1).map((x, i) => x - k[i]); assert.equal(Math.max(...tang), 15); sai('ds-order-tt7', [true, nums(o('ds-order-tt7')[1]).join() === k.join(), true]);
  say('ds-order-tt8', /^Giữ số 60 trong dãy$/);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 26);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
