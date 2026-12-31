/* Bộ luyện Khoa học 4 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/khoahoc4-tim-loi-3.js): 6 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc4-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc4TimLoi3Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['s4-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 3 bộ, 6 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 3); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24);
  SETS.forEach((s) => {
    assert.match(s.id, /^khoahoc4-tl-[a-z-]+$/); assert.match(s.title.vi, /^Khoa học 4 · Tìm chỗ nhầm, thử đổi: /); assert.match(s.title.en, /^Science 4 · Spot the slip, try a change: /);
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
const sai = (id, k) => assert.equal(buoc(cau(id)), k.findIndex((x) => !x) + 1, id), o = (id) => D(id).o.map(cell);
const vi = (id) => nums(cau(id).prompt.vi);
const giai = (id, x) => assert.ok(cau(id).explain.vi.includes(x), id + ' giải: ' + x);
const cotNK = (id) => D(id).cot.map((c) => c.do), so = (id) => D(id).cot.map((c) => c.so);

test('bữa ăn: đếm nhóm chất từ bảng, tính lại phần đường', () => {
  const nhom = D('bm-groups-tt6').hang.map((h) => cell(h[1])); assert.equal(new Set(nhom).size, 3); assert.ok(!nhom.includes('Chất béo')); assert.match(cau('bm-groups-tt6').prompt.vi, /dầu ăn/); say('bm-groups-tt6', /^Từ ba nhóm thành bốn nhóm$/);
  const [khong, it, dau] = so('bm-plan-tt6'); den('bm-plan-tt6', 2 * dau - (it + khong)); giai('bm-plan-tt6', 2 * dau + ' − ' + (it + khong) + ' = ' + (2 * dau - it - khong));
  assert.deepEqual(cau('bm-plan-tt6').options.map((x) => nums(x.text.vi)[0]).sort((x, y) => x - y), [dau - it, dau - khong, 2 * dau - it - khong, 2 * dau]);
  assert.equal(buoc(cau('bm-plan-tt7')), 3); assert.match(o('bm-plan-tt7')[2], /^Canh tôm/); giai('bm-plan-tt7', 'hỏi người lớn'); say('bm-plan-tt8', /lượng muối như cũ$/);
});

test('lấy vào, thải ra: trong tối chỉ còn hô hấp', () => {
  const oxi = (sang) => (sang ? 2 : 0) - 1; assert.ok(oxi(true) > 0 && oxi(false) < 0); say('bx-diagram-tt8', /^Khí ô-xi ít dần đi$/); giai('bx-diagram-tt8', 'Đừng nhốt con vật');
  say('bx-diagram-tt6', /^Vẫn lấy ô-xi, thải các-bô-níc$/); assert.equal(buoc(cau('bx-diagram-tt7')), 0); assert.equal(buoc(cau('bx-diagram-tt5')), 2);
  assert.equal(vi('bx-apply-tt7')[0], nums(o('bx-apply-tt7')[2])[0]); assert.equal(buoc(cau('bx-apply-tt7')), 3); say('bx-apply-tt8', /nhiều nước hơn$/);
});

test('nấm: đọc nhiệt kế, tính lại số ngày, đủ lời dặn an toàn', () => {
  const [tu, bep] = cotNK('fu-nature-tt6'); assert.ok(tu < 10 && bep > 25 && bep < 40); say('fu-nature-tt6', /^Bột nở phồng lên$/); assert.match(cau('fu-nature-tt6').prompt.vi, /người lớn/);
  const t = D('fu-safety-tt6'), [kin, mo] = t.hang.map((h) => h.soHinh * t.moiHinh), can = vi('fu-safety-tt6')[0]; assert.ok(kin >= can); den('fu-safety-tt6', can - mo); giai('fu-safety-tt6', can + ' − ' + mo + ' = ' + (can - mo));
  assert.deepEqual(cau('fu-safety-tt6').options.map((x) => nums(x.text.vi)[0]).sort((x, y) => x - y), [mo, can - mo, can - t.hang[1].soHinh, kin - mo]);
  assert.equal(buoc(cau('fu-safety-tt7')), 3); giai('fu-safety-tt7', 'đi khám ngay'); giai('fu-safety-tt5', 'không ngửi');
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 16);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'nhiet-ke') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'tranh') d.hang.forEach((c) => co(c.nhan));
  });
});
