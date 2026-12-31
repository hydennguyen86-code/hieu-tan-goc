/* Bộ luyện Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/khoahoc5-tim-loi-3.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc5-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc5TimLoi3Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['s5-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 32); assert.equal(new Set(QS.map((q) => q.id)).size, 32);
  SETS.forEach((s) => {
    assert.match(s.id, /^khoahoc5-tl-[a-z-]+$/); assert.match(s.title.vi, /^Khoa học 5 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Science 5 · Spot the slip, try a change: /);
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
const sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id), o = (id) => D(id).o.map(cell);
const vi = (id) => nums(cau(id).prompt.vi);
const giai = (id, x) => assert.ok(cau(id).explain.vi.includes(x), id + ' giải: ' + x);
const cotNK = (id) => D(id).cot.map((c) => c.do), so = (id) => D(id).cot.map((c) => c.so);

test('hạt và cây con: đúng ý trong đề và hình', () => {
  assert.match(cau('np-seed-tt5').prompt.vi, /khô/); assert.equal(buoc(cau('np-seed-tt5')), 1); say('np-seed-tt6', /gần như không có hạt$/);
  assert.match(o('np-seed-tt7')[1], /như nhau/); assert.equal(buoc(cau('np-seed-tt7')), 0); say('np-seed-tt8', /^Khó mọc tiếp/); say('np-parts-tt6', /^Rất khó mọc rễ/); say('np-parts-tt8', /thối/);
});

test('con non: xếp nhóm lại từ bảng, đọc biểu đồ, lời dặn an toàn', () => {
  const de = { 'Cá heo': 'con', 'Khỉ': 'con', 'Cá vàng': 'trứng', 'Gà': 'trứng' }, T = D('ay-classify-tt6').hang.flat().map(cell);
  assert.deepEqual(T.slice().sort(), Object.keys(de).sort()); assert.deepEqual(T.filter((x) => x !== 'Cá heo' && de[x] === de['Cá heo']), [right(cau('ay-classify-tt6')).text.vi]);
  const g = so('ay-care-tt6'); g.slice(1).forEach((x, i) => assert.ok(x > g[i])); assert.ok(cau('ay-care-tt6').prompt.vi.includes(g[g.length - 1] + ' g')); say('ay-care-tt6', /^Báo người lớn/);
  giai('ay-care-tt7', 'đừng bắt'); giai('ay-care-tt8', 'không chạy');
});

test('vòng đời: thứ tự và số ngày', () => {
  const [a, b] = cotNK('lc-order-tt6'); assert.ok(b < a); say('lc-order-tt6', /^Nở chậm hơn, vẫn ra nòng nọc$/);
  assert.deepEqual(o('lc-order-tt8'), ['Trứng', 'Ấu trùng', 'Nhộng', 'Kiến lớn']); say('lc-order-tt8', /^Trứng, vịt con, vịt lớn$/);
  const n = so('lc-use-tt8'); den('lc-use-tt8', n[2] - n[0]); giai('lc-use-tt8', n[2] + ' − ' + n[0] + ' = ' + (n[2] - n[0]));
  assert.deepEqual(cau('lc-use-tt8').options.map((x) => nums(x.text.vi)[0]).sort((x, y) => x - y), [n[1] - n[0], n[2] - n[1], n[2] - n[0], n[2]]);
});

test('môi trường: đọc biểu đồ, nước chảy một chiều, tính lại số giấy', () => {
  const d = so('en-impact-tt6'); assert.ok(d[0] > d[1] && d[1] > d[2]); say('en-impact-tt6', /^Giảm dần/);
  const lang = o('en-impact-tt8'), k = lang.indexOf('Làng B'); say('en-impact-tt8', new RegExp('^' + lang.slice(k).join(' và ').replace('và Làng', 'và làng') + '$'));
  const t = D('en-action-tt6'), p = t.hang.map((h) => h.soHinh * t.moiHinh), T = p[0] + p[1] + p[2]; den('en-action-tt6', T - p[0] / 2);
  assert.deepEqual(cau('en-action-tt6').options.map((x) => nums(x.text.vi)[0]).sort((x, y) => x - y), [T / 2, p[1] + p[2], T - p[0] / 2, T]);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 24);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'nhiet-ke') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'tranh') d.hang.forEach((c) => co(c.nhan));
  });
});
