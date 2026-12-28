/* Bộ luyện Toán 5 và Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện (drills/toan5-tim-loi-1.js, khoahoc5-tim-loi-1.js): 28 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan5-tim-loi-1.js', 'drills/khoahoc5-tim-loi-1.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan5TimLoi1Drills, ...KL.khoahoc5TimLoi1Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 5 bộ, 28 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 5); assert.equal(QS.length, 56); assert.equal(new Set(QS.map((q) => q.id)).size, 56);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 28);
  SETS.forEach((s) => {
    assert.match(s.id, /^(toan5|khoahoc5)-tl-[a-z-]+$/); assert.match(s.title.vi, /^(Toán|Khoa học) 5 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^(Maths|Science) 5 · Spot the slip, try a change: /);
    s.levels.forEach((l) => {
      const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
      assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']);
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
  at.forEach((n) => assert.ok(n >= 11 && n <= 17, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const cau = (id) => byId['m5-' + id] || byId['s5-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['dc-cmp', 'au-apply', 'dr-apply', 'tc-mul', 'sl-role', 'mx-apply', 'bs-tell'];

test('lời hỏi không báo trước bài làm đúng hay sai; khoảng 1/4 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 28);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const w = { bang: ['dòng', 'in row'], day: ['bước', 'at step'] }[(q.data || {}).loai], o = q.options.map((x) => x.text);
    o.forEach((x) => {
      assert.match(x.vi, /^(Đúng, không có chỗ nào sai$|Sai, vì |Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(Right, nothing is wrong$|Wrong, because |Wrong (at step|in row|at point) \d, because )/, q.id);
      const n = x.vi.match(/^Sai (\S+) (\d)/); assert.equal(n && n[2], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1] || null, q.id);
      if (w && n) { assert.equal(n[1], w[0], q.id); assert.ok(x.en.includes(w[1]), q.id); }
    });
    assert.equal(o.filter((x) => /^Đúng, không có/.test(x.vi)).length, 1, q.id);
    const k = o.filter((x) => /^Sai (bước|dòng|ý)/.test(x.vi)).map((x) => x.vi.match(/\d/)[0]); assert.ok(!k.length || new Set(k).size >= 2, q.id);
    const m = right(q).text.vi.match(/^Sai \S+ (\d)/); at[m ? m[1] : 0] = (at[m ? m[1] : 0] || 0) + 1;
  });
  assert.deepEqual(T9.filter((q) => /^Đúng, không có/.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  Object.values(at).forEach((n) => assert.ok(n <= 9, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => /^Đúng, không có/.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

const sai = (id, k, w) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); if (!n.length) say(id, /^Đúng, không có/); else { assert.equal(n.length, 1, id + ' ' + n); say(id, new RegExp('^Sai ' + w + ' ' + n[0] + ',')); } };

test('Toán 5, bảng: tính lại từng dòng, dòng lệch là dòng đáp án nêu', () => {
  const R = (id, k) => sai(id, k, 'dòng'), n1 = (x) => nums(x)[0], V = (id, i) => cot(id, i).map(nums);
  const dv = { m: 1, dm: 0.1, cm: 0.01, kg: 1, g: 0.001 };
  R('dc-place-tt9', cot('dc-place-tt9', 0).map((x, i) => { const p = x.split(' '); return gan(+p[0] * dv[p[1]] + +p[2] * dv[p[3]], n1(cot('dc-place-tt9', 1)[i])); }));
  R('dc-cmp-tt9', V('dc-cmp-tt9', 0).map(([a, b], i) => { const kq = cot('dc-cmp-tt9', 1)[i]; return kq === 'Bằng nhau' ? gan(a, b) : gan(n1(kq), Math.max(a, b)); }));
  R('dc-apply-tt9', V('dc-apply-tt9', 0).map(([a, b], i) => gan(n1(cot('dc-apply-tt9', 1)[i]), i === 1 ? Math.min(a, b) : Math.max(a, b))));
  const m2 = { ha: 1e4, 'km²': 1e6, 'm²': 1, 'dm²': 0.01 }, S = (x) => n1(x) * m2[x.split(' ').pop()];
  R('au-units-tt9', cot('au-units-tt9', 0).map((x, i) => gan(S(x), S(cot('au-units-tt9', 1)[i]))));
  R('au-calc-tt9', cot('au-calc-tt9', 0).map((x, i) => n1(x) * n1(cot('au-calc-tt9', 1)[i]) === S(cot('au-calc-tt9', 2)[i])));
  R('ca-check-tt9', V('ca-check-tt9', 0).map(([a, b], i) => a * b === n1(cot('ca-check-tt9', 1)[i])));
  const [tong, gn, qd, gio] = cot('sp-motion-tt9', 1).map(n1); R('sp-motion-tt9', [tong === 16 + 11, gn === tong, qd === 54, gio === qd / tong]);
});

test('Toán 5, sơ đồ: đúng một bước sai đầu tiên, trùng bước đáp án nêu; bước sau tính theo bước sai', () => {
  const o = (id) => D(id + '-tt9').o.map((x) => nums(cell(x))), B = (id, k) => sai(id + '-tt9', k, 'bước');
  let x = o('au-apply'); assert.deepEqual(x, [[120, 50, 6000], [6000, 0.6], [40, 0.6, 24]]); B('au-apply', [120 * 50 === 6000, gan(6000 / 1e4, 0.6), gan(40 * 0.6, 24)]);
  x = o('sc-real'); assert.deepEqual(x, [[6, 25000, 150000], [150000, 15000], [15000, 15]]); B('sc-real', [6 * 25000 === 150000, 150000 / 100 === 15000, 15000 / 1000 === 15]);
  x = o('sc-draw'); assert.deepEqual(x, [[3.6, 36000], [36000, 60000], [0.6]]); B('sc-draw', [gan(3.6 * 1e5, 36000), true, gan(36000 / 60000, 0.6)]);
  x = o('dr-solve'); assert.deepEqual(x, [[5, 3, 8], [1, 56, 8, 7], [7, 3, 21]]); B('dr-solve', [5 - 3 === 8, 56 / 8 === 7, 7 * 3 === 21]);
  x = o('dr-apply'); assert.deepEqual(x, [[4, 1, 3], [18, 3, 6], [6, 4, 24]]); assert.equal(24 - 6, 18); B('dr-apply', [4 - 1 === 3, 18 / 3 === 6, 6 * 4 === 24]);
  x = o('ca-keys'); assert.deepEqual(x, [[], [200, 15, 185], [6], [1110]]); assert.equal((200 - 15) * 6, 1110); B('ca-keys', [true, 200 - 15 * 6 === (200 - 15) * 6, true, true]);
  x = o('tc-mul'); assert.deepEqual(x, [[3, 105], [105, 1, 45], [4, 45]]); B('tc-mul', [35 * 3 === 105, 60 + 45 === 105, 3 * 95 === 4 * 60 + 45]);
  x = o('tc-div'); assert.deepEqual(x, [[6, 4, 1, 2], [2, 20, 220], [220, 4, 55], [1, 55]]); B('tc-div', [4 * 1 + 2 === 6, 2 * 60 + 20 === 220, 220 / 4 === 55, true]);
  x = o('sp-calc'); assert.deepEqual(x, [[1, 30, 1.5], [27], [27, 1.5, 40.5]]); B('sp-calc', [gan(1 + 30 / 60, 1.5), true, gan(27 / 1.5, 40.5)]);
});

test('Toán 5, đổi một dữ kiện: tính lại từ số trong đề và hình', () => {
  const co = (id, ...a) => { const n = nums(right(cau(id)).text.vi); a.forEach((v) => assert.ok(n.some((y) => gan(y, v)), id + ' ' + v + ' ' + n)); };
  co('dc-place-tt10', 10, 0.08, 0.8); co('dc-apply-tt10', 1.35 + 0.15 - 1.4); co('au-units-tt10', 200 * 200 / 1e4);
  const c = D('au-calc-tt10').cot.map((x) => x.so); co('au-calc-tt10', sum(c) / 100, (sum(c) + 15) / 100);
  co('au-apply-tt10', 400 * 50 / 1e4, 400 * 200 / 1e4); co('sc-draw-tt10', 18000 / 3000, 18000 / 1500);
  const d = sum(D('sc-real-tt10').duong[0].chang.map((x) => nums(cell(x))[0])); co('sc-real-tt10', d * 100, d * 200);
  co('dr-solve-tt10', 30 / (4 - 1), 30 / (6 - 1));
  const [e, h] = D('dr-apply-tt10').hang.map((x) => x.soHinh * D('dr-apply-tt10').moiHinh); assert.equal(e / h, 2 / 5); assert.notEqual((e + 50000) / (h + 50000), e / h); co('dr-apply-tt10', h - e); say('dr-apply-tt10', /tỉ số đổi/);
  co('ca-keys-tt10', 88 / 8); co('ca-check-tt10', 10, 1400 * 25); co('tc-mul-tt10', 40 * 6 / 60, 240 * 6 / 60); co('tc-div-tt10', 160 / 8);
  const [a, b] = D('sp-calc-tt10').mat.map((x) => x.gio); co('sp-calc-tt10', 30 / (b - a), 30 / (10 - a)); co('sp-motion-tt10', 16 / (22 - 14), 16 / (22 - 18));
  say('dc-cmp-tt10', /giá trị số giữ nguyên/);
});

test('Khoa học 5: ô sai nằm đúng dòng, đúng bước đáp án nêu', () => {
  Object.entries({ 'sl-comp': ['Có không khí', 'Giấy ướt: nước', 'Sỏi dưới đáy'], 'mx-kind': ['Dung dịch', 'Không phải', 'Không phải'], 'fl-parts': ['Tạo hạt phấn', 'Nhận hạt phấn', 'Lớn thành quả'], 'ls-care': ['Bật đèn', 'Lau khô', 'Lại gần nói'] })
    .forEach(([id, dung]) => { const c = cot(id + '-tt9', 1); assert.equal(c.length, 3, id); sai(id + '-tt9', c.map((x, i) => x === dung[i]), 'dòng'); });
  const tuoi = (n) => (n < 10 ? 'Tuổi ấu thơ' : n < 20 ? 'Vị thành niên' : n < 60 ? 'Trưởng thành' : 'Tuổi già');
  sai('ls-stages-tt9', cot('ls-stages-tt9', 0).map((x, i) => tuoi(nums(x)[0]) === cot('ls-stages-tt9', 1)[i]), 'dòng');
  Object.entries({ 'sl-apply': [3, /Giẫm thật chặt/, 3], 'mx-sep': [4, /Lọc lại nước muối/, 4], 'mx-apply': [0, null, 3], 'fl-poll': [1, /rơi vào cánh hoa/, 4], 'bs-rule': [2, /Giữ kín/, 3], 'bs-tell': [0, null, 3] })
    .forEach(([id, [k, re, n]]) => { const o = D(id + '-tt9').o.map(cell); assert.equal(o.length, n, id); if (k) assert.match(o[k - 1], re, id); sai(id + '-tt9', o.map((_, i) => i + 1 !== k), 'bước'); });
});

test('Khoa học 5, đổi một điều kiện: tính lại từ hình; câu an toàn có đáp án là việc an toàn', () => {
  const g = D('sl-role-tt10').cot.map((x) => x.so); assert.ok(g[1] > g[2]); say('sl-role-tt10', new RegExp('^Tăng hơn ' + g[2] + ' g'));
  const m = D('mx-apply-tt10').hang.map((x) => x.soHinh * 4); assert.deepEqual(nums(right(cau('mx-apply-tt10')).text.vi), [m[0] + 8, m[1] + m[2]]);
  const q = D('fl-poll-tt10').cot.map((x) => x.so); assert.deepEqual(nums(right(cau('fl-poll-tt10')).text.vi), [q[1], q[1] - 4]);
  Object.entries({ 'bs-rule-tt9': /kể người lớn tin cậy/, 'bs-rule-tt10': /từ chối, rời đi và kể người lớn/, 'bs-tell-tt10': /không phải lỗi con; kể người lớn hoặc gọi 111/, 'ls-care-tt10': /^Cất hết mảnh nhỏ lên cao/ }).forEach(([id, re]) => say(id, re));
  QS.forEach((x) => assert.doesNotMatch(JSON.stringify([x.prompt, x.options, x.explain]), /\b11[2-5]\b/, x.id));
});

/** Bỏ khoảng trắng và đưa chỉ số trên, dưới về chữ số thường: hình vẽ chỉ số bằng cỡ chữ nhỏ và ngắt dòng ô dài. */
const gon = (x) => x.normalize('NFKC').replace(/&#39;|&apos;/g, "'").replace(/−/g, '-').replace(/\s+/g, '').normalize('NFC');

test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ cột và nhãn trong biểu đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, chu = gon(q.figure.svg.replace(/<[^>]*>/g, '')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu.includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.loai === 'cot') d.cot.forEach((c) => ['vi', 'en'].forEach((g) => c.nhan[g].split(' ').forEach(co)));
  });
  assert.equal(QS.filter((q) => q.figure).length, 34);
});
