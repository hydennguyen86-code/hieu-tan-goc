/* Bộ luyện Khoa học 5 tìm chỗ nhầm và đổi một dữ kiện, phần 2 (drills/khoahoc5-tim-loi-2.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc5-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc5TimLoi2Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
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
const cotNK = (id) => D(id).cot.map((c) => c.do);

test('chất cũ và chất mới: đúng ý trong đề và hình', () => {
  say('ns-distinguish-tt6', /^Không, khí có sẵn/); say('ns-distinguish-tt8', /không có chất mới$/);
  assert.match(cau('ns-protect-tt5').prompt.vi, /nước muối/); assert.equal(buoc(cau('ns-protect-tt5')), 2); assert.match(o('ns-protect-tt5')[1], /mát.*muối ấm/);
  const [a, b] = cotNK('ns-protect-tt6'); assert.ok(a < b); say('ns-protect-tt6', /^Hỏng nhanh hơn/); giai('ns-protect-tt6', b + ' °C'); say('ns-protect-tt8', /^Lâu gỉ hơn/);
});

test('mạch điện: chạy lại bằng một vòng dây, chỉ dùng pin nhỏ', () => {
  const sang = (vong) => vong.every(Boolean);
  const vong = o('ec-loop-tt6'); assert.equal(vong.length, 4); assert.equal(vong[1], 'Công tắc');
  [true, false].forEach((dong) => { const truoc = vong.map((x) => x !== 'Công tắc' || dong), sau = [vong[0], vong[2], vong[1], vong[3]].map((x) => x !== 'Công tắc' || dong); assert.equal(sang(truoc), sang(sau)); }); say('ec-loop-tt6', /như cũ$/);
  assert.equal(sang([true, false, true]), false); say('ec-loop-tt8', /^Tắt theo$/);
  assert.equal(sang([true, false]), false); say('ec-materials-safety-tt6', /^Vẫn tắt$/); say('ec-materials-safety-tt8', /^Sáng lên$/);
  QS.filter((q) => /-ec-/.test(q.id) && !/tt7$/.test(q.id)).forEach((q) => assert.match(q.prompt.vi, /pin nhỏ/, q.id));
  assert.match(cau('ec-materials-safety-tt7').explain.vi, /Không đưa tay hay đồ vật vào ổ cắm/);
});

test('chất đốt: tính lại phần ga, đủ lời dặn an toàn', () => {
  const [a, b] = cotNK('fu-save-tt6'), dich = vi('fu-save-tt6')[0]; assert.equal((dich - b) / (dich - a), 1 / 4); say('fu-save-tt6', /^Một phần tư$/); giai('fu-save-tt6', dich + ' − ' + a + ' = ' + (dich - a)); giai('fu-save-tt6', dich + ' − ' + b + ' = ' + (dich - b));
  ['fu-types-tt6', 'fu-types-tt8', 'fu-save-tt5', 'fu-save-tt6', 'fu-save-tt8'].forEach((id) => assert.match(cau(id).prompt.vi, /người lớn/i, id));
  giai('fu-types-tt6', 'không lại gần');
});

test('nắng, gió, nước chảy: tính lại từ biểu đồ', () => {
  assert.ok(!/điện/i.test(right(cau('ce-uses-tt6')).text.vi.replace('không cần điện', ''))); say('ce-uses-tt8', /^Có nước nóng, không có điện$/);
  const c = D('ce-limits-tt5').cot.map((x) => x.so); sai('ce-limits-tt5', [c[0] === 12, Math.max(...c) - Math.min(...c) <= 2, true]); say('ce-limits-tt5', new RegExp('chỉ được ' + Math.min(...c) + ' phần$')); giai('ce-limits-tt5', c.slice(0, 3).join(', ') + ' và ' + c[3]);
  const t = D('ce-limits-tt6'), p = t.hang.map((h) => h.soHinh * t.moiHinh); den('ce-limits-tt6', p[0] + p[1]); giai('ce-limits-tt6', p[0] + ' + ' + p[1] + ' = ' + (p[0] + p[1]));
  say('ce-limits-tt8', /^Điện như cũ, vẫn còn ruộng$/);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 23);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'nhiet-ke') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'tranh') d.hang.forEach((c) => co(c.nhan));
  });
});
