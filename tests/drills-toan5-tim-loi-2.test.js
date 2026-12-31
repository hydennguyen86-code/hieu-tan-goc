/* Bộ luyện Toán 5 tìm chỗ nhầm và đổi một dữ kiện, phần 2 (drills/toan5-tim-loi-2.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan5-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan5TimLoi2Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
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
const vi = (id) => nums(cau(id).prompt.vi), gan = (a, b) => Math.abs(a - b) < 1e-9, tron = (x, n) => Math.round((x + 1e-9) * 10 ** n) / 10 ** n;
const ps = (x) => { const m = String(x).match(/(?:(\d+) và )?(\d+)\/(\d+)/); return +(m[1] || 0) + m[2] / m[3]; }, pss = (x) => (String(x).match(/(?:\d+ và )?\d+\/\d+/g) || []).map(ps), hop = (x) => (/\//.test(x) ? ps(x) : nums(x)[0]);
const mot = (id, f) => cau(id).options.forEach((x) => assert.equal(!!x.correct, !!f(x.text.vi), id + ' ' + x.text.vi));
test('làm tròn: tính lại', () => {
  assert.equal(tron(6.37, 0), 6); sai('rd-place-tt5', [true, nums(o('rd-place-tt5')[1])[2] === tron(6.37, 0), true]); assert.match(cau('rd-place-tt5').explain.vi, /6 \+ 4 = 10/);
  const k = D('rd-place-tt6'); den('rd-place-tt6', tron(k.den - k.tu, 0));
  sai('rd-place-tt7', D('rd-place-tt7').hang.map((h) => tron(nums(cell(h[1]))[0], 1) === 4.3));
  den('rd-place-tt8', tron(8.452, 2), tron(8.452, 1));
  const [m, ban] = vi('rd-use-tt5'); sai('rd-use-tt5', [2 * ban >= m * ban, true, true]); assert.ok(cau('rd-use-tt5').explain.vi.includes('= ' + tron(m * ban, 2) + ' m'));
  const [keo, but, them] = vi('rd-use-tt6'); assert.ok(but < keo && but + them > keo); assert.equal(tron(but + them, 0), 24); say('rd-use-tt6', /^Vẫn làm tròn thành 24 cm, nhưng không vừa$/);
  const g = vi('rd-use-tt7').slice(0, 3), r = g.map((x) => Math.round(x / 1e4) * 1e4); assert.deepEqual(nums(o('rd-use-tt7')[0]), r); sai('rd-use-tt7', [true, r[0] + r[1] + r[2] === 60000, r.every((x, i) => x >= g[i])]); assert.equal(g[0] + g[1] + g[2], 58200);
  mot('rd-use-tt8', (x) => tron(nums(x)[0], 1) === 1.5);
});

test('số đo thập phân: tính lại', () => {
  sai('md-convert-tt5', [gan(0.3 * 60, 30), true, true]); assert.match(cau('md-convert-tt5').explain.vi, /18 \+ 15 = 33 phút/); assert.equal(tron(0.3 * 60 + 15, 6), 33);
  den('md-convert-tt6', 3 + 5 / 1000);
  sai('md-convert-tt7', [gan(2 + 0.4, 2.4), gan(0.4 * 100, 4), true]); assert.equal(200 + 4 - 30, 174); assert.equal(tron(2.4 * 100, 6) - 30, 210);
  den('md-convert-tt8', D('md-convert-tt8').den * 10); say('md-convert-tt8', /vẫn dài như cũ$/);
  const ch = [1.25, 1 + 200 / 1000, 1300 / 1000]; assert.deepEqual(D('md-apply-tt5').hang.map((h) => cell(h[1])), ['1,25 lít', '1 lít 200 ml', '1 300 ml']); sai('md-apply-tt5', [gan(ch[1], 1.2), gan(ch[2], 1.3), Math.max(...ch) === ch[2]]);
  const d = D('md-apply-tt6').duong.map((x) => x.chang.reduce((a, c) => a + nums(cell(c))[0] * (/km/.test(cell(c)) ? 1000 : 1), 0)); den('md-apply-tt6', Math.abs(d[0] + 250 - d[1] - 250));
  sai('md-apply-tt7', [gan(2 + 45 / 1000, 2.045), true, 2.045 > 2.5]);
  den('md-apply-tt8', tron(Math.max(...D('md-apply-tt8').cot.map((c) => c.so)) / 1000 - 0.15, 3));
});

test('hỗn số: tính lại', () => {
  sai('mn-convert-tt5', [5 * 3 + 2 === 17, Math.floor(17 / 5) === 2, true]); assert.ok(cau('mn-convert-tt5').explain.vi.includes('3 và 2/5') && gan(ps('3 và 2/5'), 17 / 5));
  den('mn-convert-tt6', (4 * 7 + 2) - (3 * 7 + 2));
  sai('mn-convert-tt7', [2 * 4 === 8, 8 + 3 === 11, gan(11 / 8, ps('2 và 3/4'))]); assert.ok(gan(11 / 4, ps('2 và 3/4')));
  const t = D('mn-convert-tt8'), goi = t.hang.reduce((a, h) => a + h.soHinh, 0) * t.moiHinh; mot('mn-convert-tt8', (x) => gan(hop(x), (goi + 3) / 4));
  sai('mn-compare-tt5', [false, 4 / 5 > 1 / 5, true]); assert.ok(ps('3 và 1/5') > ps('2 và 4/5'));
  assert.ok(gan(3 / 4, 6 / 8)); den('mn-compare-tt6', 6); say('mn-compare-tt6', /vẫn chỉ số ấy$/);
  const L = D('mn-compare-tt7').hang.map((h) => ps(cell(h[1]))); sai('mn-compare-tt7', [L[2] < 3, gan(2 / 5, 4 / 10) && gan(1 / 2, 5 / 10), Math.max(...L) === L[1]]);
  const [a, c, cat] = pss(cau('mn-compare-tt8').prompt.vi); assert.ok(a < c && a - cat < 4 - 1e-9 && c - cat >= 4 - 1e-9); say('mn-compare-tt8', /^Chỉ sợi dài hơn$/);
});

test('bốn phép tính với số thập phân: tính lại', () => {
  sai('do-addsub-tt5', [true, gan(13 / 10, 0.13), gan(0.13 - 0.1, 0.03)]); assert.match(cau('do-addsub-tt5').explain.vi, /1,3 − 0,1 = 1,2/);
  const [x, y, c] = vi('do-addsub-tt6'); assert.ok(gan((x + c) - (y - c) - (x - y), 1)); say('do-addsub-tt6', /^Tổng như cũ, chênh thêm 1 kg$/);
  const [dai, dung] = vi('do-addsub-tt7'), q = o('do-addsub-tt7'); sai('do-addsub-tt7', [gan(nums(q[0])[1], dai), gan(12.05 - dung, nums(q[1])[2]), true]); assert.ok(gan(dai - dung, 9.02)); assert.match(cau('do-addsub-tt7').explain.vi, /= 9,02 m/);
  const [u, v, n, b] = vi('do-addsub-tt8'); den('do-addsub-tt8', tron((u + n) - (v - b) - (u - v), 6)); say('do-addsub-tt8', /^Chênh thêm/);
  sai('do-muldiv-tt5', [6 / 3 === 2, 1 < 3, gan(6.15 / 3, 2.5)]); assert.ok(gan(6.15 / 3, 2.05)); assert.match(cau('do-muldiv-tt5').explain.vi, /2,05 kg/);
  const [l, k] = vi('do-muldiv-tt6'); assert.ok(gan(l / k, (l * 2) / (k * 2))); say('do-muldiv-tt6', /^Vẫn như cũ$/);
  sai('do-muldiv-tt7', [24 * 15 === 360, true, gan(2.4 * 15, 3.6)]); assert.ok(gan(2.4 * 15, 36));
  den('do-muldiv-tt8', tron((1.25 + 0.1) * 6 - 1.25 * 6, 6));
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 21);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.diem) d.diem.forEach((c) => co(c.nhan));
  });
});
