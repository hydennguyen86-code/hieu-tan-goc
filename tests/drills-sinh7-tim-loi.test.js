/* Bộ luyện Sinh học 7 tìm chỗ nhầm và đổi một dữ kiện (drills/sinhhoc7-tim-loi-1.js, -2.js): 52 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và bảng; đối chiếu ô sai với kiến thức; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/sinhhoc7-tim-loi-1.js', 'drills/sinhhoc7-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.sinhhoc7TimLoi1Drills, ...KL.sinhhoc7TimLoi2Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
test('khung: 9 bộ, 52 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 9); assert.equal(QS.length, 104); assert.equal(new Set(QS.map((q) => q.id)).size, 104);
  assert.equal(new Set(SETS.flatMap((s) => s.levels.map((l) => l.key))).size, 52);
  SETS.forEach((s) => {
    assert.match(s.id, /^sinhhoc7-tl-[a-z-]+$/); assert.match(s.title.vi, /^Sinh học 7 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Biology 7 · Spot the slip, try a change: /);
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
  at.forEach((n) => assert.ok(n >= 22 && n <= 30, at.join()));
  ['vi', 'en'].forEach((g) => {
    const len = (q) => [right(q).text[g].length, q.options.filter((o) => !o.correct).map((o) => o.text[g].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, g + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, g + ' ngắn nhất');
  });
});

const cau = (id) => byId['b7-' + id];
const D = (id) => cau(id).data;
const cell = (c) => (c && c.vi) || c;
const cot = (id, k) => D(id).hang.map((r) => cell(r[k]));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const gan = (a, b) => Math.abs(a - b) < 1e-9;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const DUNG_HET = ['mt-energy', 'ps-leaf', 'resp-store', 'sr-calc', 'ae-gas', 'lw-ratio', 'lb-tropism', 'ft-gas', 'cu-behaviour', 'si-bee', 'tr-read', 'sg-conditions', 'ei-stages', 'wb-whole', 'tr-climate'];

const DUNG = /^Đúng(,| hết,) không /, SAI1 = /^Sai (bước|dòng|ý) (\d), vì /;
test('lời hỏi không báo trước bài làm đúng hay sai; dưới 1/3 số bài làm là đúng; vị trí chỗ sai không cố định', () => {
  const T9 = QS.filter((q) => /-tt9$/.test(q.id)), at = {}; assert.equal(T9.length, 52);
  T9.forEach((q) => {
    assert.equal(q.kind, 'find-error'); assert.doesNotMatch(q.prompt.vi, /nhầm/, q.id); assert.doesNotMatch(q.prompt.en, /mistake/, q.id);
    const o = q.options.map((x) => x.text), buoc = o.some((x) => SAI1.test(x.vi));
    o.forEach((x) => {
      if (buoc) {
        assert.match(x.vi, /^(Đúng hết, không (bước|dòng|ý) nào sai$|Sai (bước|dòng|ý) \d, vì )/, q.id); assert.match(x.en, /^(All correct, no (step|row|point) is wrong$|Wrong (at step|in row|at point) \d, because )/, q.id);
        assert.equal((x.vi.match(/^Sai \S+ (\d)/) || [])[1], (x.en.match(/^Wrong \w+ \w+ (\d)/) || [])[1], q.id);
      } else { assert.match(x.vi, /^(Đúng, không có chỗ nào sai$|Sai, vì )/, q.id); assert.match(x.en, /^(Right, nothing is wrong$|Wrong, because )/, q.id); }
    });
    assert.equal(o.filter((x) => DUNG.test(x.vi)).length, 1, q.id);
    if (buoc) { const m = right(q).text.vi.match(SAI1), k = m ? m[2] : 0; at[k] = (at[k] || 0) + 1; }
  });
  assert.deepEqual(T9.filter((q) => DUNG.test(right(q).text.vi)).map((q) => q.level.slice(3)).sort(), [...DUNG_HET].sort());
  assert.ok(DUNG_HET.length < 52 / 3); [1, 2, 3, 4].forEach((k) => assert.ok(at[k] >= 3 && at[k] <= 12, JSON.stringify(at)));
  QS.filter((q) => /-tt10$/.test(q.id)).forEach((q) => assert.equal(q.kind, 'what-if'));
});

test('gợi ý không chỉ thẳng vào chỗ sai', () => {
  QS.filter((q) => /-tt9$/.test(q.id)).forEach((q) => q.options.filter((o) => DUNG.test(o.text.vi) && !o.correct).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /(bước|dòng|ý) (\d|cuối|đầu)/, q.id); assert.doesNotMatch(o.feedback.en, /(step|row|point) \d|last (step|row|point)/, q.id); }));
});

const sai = (id, k, w) => { const n = k.map((x, i) => (x ? 0 : i + 1)).filter(Boolean); if (!n.length) say(id, /^Đúng hết/); else { assert.equal(n.length, 1, id + ' ' + n); say(id, new RegExp('^Sai ' + w + ' ' + n[0] + ',')); } };
const o = (id) => D(id).o.map(cell), so = (id, k) => cot(id, k).map((x) => nums(x)[0]);

test('sơ đồ kiến thức: ô sai nằm đúng bước đáp án nêu', () => {
  Object.entries({ 'mt-exchange': [3, /Thải oxygen qua mang/], 'ps-equation': [1, /nước, oxygen/], 'resp-process': [2, /lục lạp/], 'sr-refill': [3, /trong 5 phút/], 'pt-vessels': [4, /Mạch gỗ đưa xuống/], 'ae-matter': [3, /Gan lọc/],
    'cu-plant': [3, /Phía chạm dài nhanh hơn/], 'db-rabies': [3, /Chờ 10 ngày/], 'si-beetle': [2, /đập bẹp/], 'gr-define': [2, /^Nhộng$/], 'rp-flower': [1, /cánh hoa/], 'wb-organs': [4, /hút tinh bột/] })
    .forEach(([id, [k, re]]) => { assert.equal(o(id + '-tt9').length, 4, id); assert.match(o(id + '-tt9')[k - 1], re, id); sai(id + '-tt9', [1, 2, 3, 4].map((x) => x !== k), 'bước'); });
  Object.entries({ 'ps-leaf': ['Hứng sáng', 'Dẫn nước', 'Trao đổi khí'], 'wn-diet': ['Rau, trái cây', 'Cá, đậu phụ', 'Cơm, khoai'], 'gr-meristem': ['Dài thân, rễ', 'To thân, rễ', 'Dài lóng tre'], 'rp-control': ['Tăng thụ phấn', 'Ngăn phấn lạ', 'Tăng đậu quả'], 'wn-water': ['', 'Hoà tan chất', 'Vận chuyển', 'Điều hoà nhiệt'] })
    .forEach(([id, dung]) => sai(id + '-tt9', cot(id + '-tt9', 1).map((x, i) => x === dung[i]), 'dòng'));
  sai('rp-asexual-tt9', D('rp-asexual-tt9').hang.map((r) => (cell(r[1]) === 'Gieo hạt' ? 'Hữu tính' : 'Vô tính') === cell(r[2])), 'dòng');
});

test('tìm chỗ nhầm có số: tính lại từ hình và bảng', () => {
  let x = o('sr-calc-tt9').map(nums); sai('sr-calc-tt9', [gan(x[0][0] - x[0][1], x[0][2]), x[1][0] === x[0][2], x[2][0] === 0.9 && x[2][1] === 0.4, gan(x[2][0] + x[2][1], x[3][0])], 'bước');
  x = o('sr-refill-tt9').map(nums); assert.ok(gan(x[0][0] * x[1][0], x[1][1]));
  sai('lb-angle-tt9', [true, /62°/.test(o('lb-angle-tt9')[1]), /90° − 62°/.test(o('lb-angle-tt9')[2]), 180 - 62 === 118], 'bước');
  sai('me-expr-tt9', [4 * 15 === 60, 4 * 45 === 180, 9 * 10 === 90, 60 + 180 + 90 === nums(o('me-expr-tt9')[3])[0]], 'bước');
  sai('dl-schedule-tt9', [100 * 9 === 900, 900 / 1000 === 9, 8 * 15 === 120, 9 * 120 === 1080], 'bước');
  const vao = so('wb-uptake-tt9', 1), ra = so('wb-uptake-tt9', 2); sai('wb-uptake-tt9', [vao[0] > ra[0], ra[1] - vao[1] === 12, sum(vao) < sum(ra)], 'ý'); assert.equal(sum(vao), 72);
  D('tr-read-tt9').hang.forEach((r) => assert.equal(cell(r[1]) / 2, nums(cell(r[2]))[0]));
  assert.deepEqual(so('ei-stages-tt9', 1), [3, 3 + 18, 3 + 21]);
  D('lw-ratio-tt9').hang.forEach((r) => assert.ok(gan(+cell(r[1]) / nums(cell(r[2]))[0], 2.5)));
  const kc = D('me-compare-tt9').hang.map((r) => 4 * cell(r[1]) + 4 * cell(r[2]) + 9 * cell(r[3])); assert.deepEqual(kc, [220, 204]); say('me-compare-tt9', /A cho 220 kcal, Phần B chỉ 204/);
  const b = so('ft-volume-tt9', 1); assert.deepEqual(b, [8, 4, 5, 3.5]); assert.equal(b[0] * b[1] * b[3], 112); say('ft-volume-tt9', /mực nước 3,5 dm/);
  const d = (id) => (D(id).diem || D(id).cot).map((c) => c.so);
  assert.equal(Math.max(...d('ps-factors-tt9')), d('ps-factors-tt9')[2]); assert.ok(d('ps-factors-tt9')[3] < 60);
  assert.deepEqual(d('lb-tropism-tt9').slice(2), [36, 36, 36]); assert.ok(d('ft-gas-tt9')[1] < d('ft-gas-tt9')[0]);
  assert.equal(d('pt-stomata-tt9')[3], 6); say('pt-stomata-tt9', /còn 6 g/); assert.equal(Math.min(...d('tr-climate-tt9')), d('tr-climate-tt9')[2]);
  assert.equal(Math.max(...d('gr-factors-tt9')), 14); assert.equal(d('gr-factors-tt9')[2], 4); assert.deepEqual(d('wb-split-tt9'), [75, 15]);
  const c = d('cr-percent-tt9'); assert.equal((c[0] - c[1]) * 25 / 100, 5); say('cr-percent-tt9', /5 cành/);
  const h = so('hc-graph-tt9', 1), t = h.slice(1).map((y, i) => y - h[i]); assert.deepEqual(t, [7, 8, 5]); say('hc-graph-tt9', /tăng 5 cm, ít nhất/);
  const bi = so('hc-puberty-tt9', 1); assert.ok(bi[1] < 152 && bi[3] > 158); assert.ok(bi[2] - bi[1] > bi[1] - bi[0]);
  const g = D('sg-chance-tt9').hang.map((r) => cell(r[2]) / cell(r[1])); assert.deepEqual(g, [0.9, 0.7]);
  assert.deepEqual(so('ei-conditions-tt9', 1), [37.5, 37.5, 42.5, 37.5]);
});

test('đổi một dữ kiện: tính lại từ số trong hình và đề', () => {
  const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);
  den('mt-energy-tt10', 300 * D('mt-energy-tt10').phan[0].so / 100, 72); den('ps-equation-tt10', D('ps-equation-tt10').cot[1].so * 2, 16 / 2);
  const s = so('sr-calc-tt10', 1); den('sr-calc-tt10', Math.round((s[0] - s[1] - 0.3) * 10) / 10); den('sr-refill-tt10', 1200 / 6, 1.2);
  den('lb-angle-tt10', 90 - 66, 90 - (180 - 124)); den('ft-volume-tt10', 9 * 4, 72 / 36); den('wb-split-tt10', 40 + 12);
  den('ae-gas-tt10', 15 / 5, 5 * 4 / 100, 15 * 4 / 100); den('tr-climate-tt10', 150 / 5, 150 / 3); den('sg-chance-tt10', 300 * 36 / 40); den('ei-stages-tt10', 6 + 18, 4, 6 + 21, 4);
  assert.equal(4 * 5 - 9 * 5, -25); den('me-expr-tt10', 25, 20, 45); const l = D('cr-percent-tt10').hang[0].map(cell); den('cr-percent-tt10', l[2] / l[1] * 100, (+l[2] + 5) / (+l[1] + 5) * 100, 2);
  assert.equal(D('dl-schedule-tt10').cot[0].so / D('dl-schedule-tt10').cot[2].so, 6); say('dl-schedule-tt10', /một phần sáu/);
});

/** Bỏ khoảng trắng và đưa chỉ số trên, dưới về chữ số thường: hình vẽ chỉ số bằng cỡ chữ nhỏ và ngắt dòng ô dài. */
const gon = (x) => x.normalize('NFKC').replace(/&#39;|&apos;/g, "'").replace(/−/g, '-').replace(/\s+/g, '').normalize('NFC');

test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ cột và nhãn trong biểu đồ', () => {
  QS.filter((q) => q.figure).forEach((q) => {
    const d = q.data, chu = gon(q.figure.svg.replace(/<[^>]*>/g, '')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu.includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
  });
  assert.equal(QS.filter((q) => q.figure).length, 61);
});
