/* Bộ luyện Khoa học 4 tìm chỗ nhầm và đổi một dữ kiện, phần 2 (drills/khoahoc4-tim-loi-2.js): 8 kĩ năng × 4 câu.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI từ số trong hình và đề rồi so với đáp án; đếm hình đã vẽ. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/khoahoc4-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.khoahoc4TimLoi2Drills), QS = SETS.flatMap((s) => s.questions), byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct), cau = (id) => byId['s4-' + id], D = (id) => cau(id).data, cell = (c) => (c && c.vi) || c;
const nums = (s) => (String(s).match(/\d+(?: \d{3})*(?:,\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const say = (id, re) => assert.match(right(cau(id)).text.vi, re, id);
const den = (id, ...a) => assert.deepEqual(nums(right(cau(id)).text.vi), a, id);

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS);
  assert.equal(SETS.length, 4); assert.equal(QS.length, 32); assert.equal(new Set(QS.map((q) => q.id)).size, 32);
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

const thu = (dau, k, chuoi) => { const d = chuoi.map(() => 0); d[k] = dau; for (let i = k - 1; i >= 0; i--) d[i] = -d[i + 1]; for (let i = k + 1; i < d.length; i++) d[i] = d[i - 1]; return d; };

test('âm thanh: tính lại khoảng cách tới chỗ mới của loa', () => {
  const c = D('so-travel-tt6').cot, m = Object.fromEntries(c.map((x) => [x.nhan.vi, x.so])), loa = m['Hàng B'], xa = (h) => Math.abs(m[h] - loa);
  assert.deepEqual(Object.keys(m).filter((h) => h !== 'Hàng C' && xa(h) === xa('Hàng C')), [right(cau('so-travel-tt6')).text.vi]);
  giai('so-travel-tt6', m['Hàng C'] + ' − ' + loa + ' = ' + xa('Hàng C')); giai('so-travel-tt6', loa + ' − ' + m['Hàng A'] + ' = ' + xa('Hàng A'));
  assert.match(cau('so-vibrate-tt8').prompt.vi, /vì đôi cánh đập/); say('so-vibrate-tt8', /^Hết hẳn/); say('so-vibrate-tt6', /^Gần như không còn/); giai('so-travel-tt8', 'Đừng nói to qua loa sát tai');
});

test('ánh sáng: ai được chiếu thì người kia thấy; lời dặn giữ mắt', () => {
  const thay = (sang) => ({ Lan: sang === 'Quân', 'Quân': sang === 'Lan' });
  assert.deepEqual(thay('Lan'), { Lan: false, 'Quân': true }); assert.match(cau('li-seeing-tt6').prompt.vi, /Quân thấy Lan, Lan không thấy Quân/);
  assert.deepEqual(thay('Quân'), { Lan: true, 'Quân': false }); say('li-seeing-tt6', /^Lan thấy Quân, Quân không thấy Lan$/);
  say('li-shadows-tt6', /^Hai bóng/); say('li-shadows-tt8', /vẫn còn/); giai('li-shadows-tt5', 'không nhìn Mặt Trời'); assert.equal(buoc(cau('li-shadows-tt5')), 3);
});

test('giữ nhiệt: đọc nhiệt kế, nhiệt đi từ nóng sang lạnh', () => {
  const [thia, nuoc] = cotNK('kh-conduct-tt6'); assert.ok(thia > nuoc); say('kh-conduct-tt6', /^Cán đồng mát đi nhanh hơn$/);
  const [a, b] = cotNK('kh-insulate-tt6'), n = vi('kh-insulate-tt6')[0]; assert.ok(n < a && a < b); say('kh-insulate-tt6', new RegExp('^Nhanh hơn, tới gần ' + b + ' °C$'));
  const [p, g] = vi('kh-conduct-tt8').filter((x) => x !== 24); assert.equal(p, 40); assert.equal(g, undefined); say('kh-conduct-tt8', /^Gạch thấy nóng hơn thảm$/);
  const [ngoai, trong] = vi('kh-insulate-tt7'); assert.ok(ngoai > trong); assert.equal(buoc(cau('kh-insulate-tt7')), 0); say('kh-insulate-tt8', /^Nguội nhanh hơn/);
});

test('chuỗi thức ăn: dựng lại chuỗi từ bảng, lần theo từng mắt xích', () => {
  const an = Object.fromEntries(D('fc-read-tt6').hang.map(([c, t]) => [cell(c), cell(t).toLowerCase().split(', ')])), cay = ['cỏ', 'lúa'];
  const dung = (s) => { const c = s.split(' → ').map((x) => x.toLowerCase()), ten = Object.fromEntries(Object.keys(an).map((k) => [k.toLowerCase(), an[k]])); return cay.includes(c[0]) && c.slice(1).every((x, i) => ten[x] && ten[x].includes(c[i])); };
  assert.deepEqual(cau('fc-read-tt6').options.map((x) => x.text.vi).filter(dung), [right(cau('fc-read-tt6')).text.vi]);
  const chuoi = ['Hướng dương', 'Châu chấu', 'Chim sẻ', 'Diều hâu']; giai('fc-read-tt8', chuoi.join(' → ')); say('fc-read-tt8', new RegExp('^Thứ ' + ['nhất', 'hai', 'ba', 'tư'][chuoi.indexOf('Chim sẻ')] + '$'));
  const c = so('fc-balance-tt6'); assert.ok(c[0] < c[1] && c[1] < c[2]); den('fc-balance-tt6', c[2]);
  assert.deepEqual(thu(-1, 3, ['Tảo', 'Tép', 'Cá nhỏ', 'Cò']), [1, -1, 1, -1]); assert.equal(buoc(cau('fc-balance-tt7')), 3); assert.match(o('fc-balance-tt7')[2], /tảo ít đi$/);
  assert.deepEqual(thu(-1, 1, ['Lá rau', 'Sâu', 'Chim sâu']), [1, -1, -1]); assert.equal(buoc(cau('fc-balance-tt5')), 0);
  assert.deepEqual(thu(-1, 0, o('fc-balance-tt8')), [-1, -1, -1, -1]); say('fc-balance-tt8', /^Ít đi/);
});

const gon = (x) => x.replace(/&#39;|&apos;/g, "'").replace(/\s+/g, '');
test('hình đã vẽ: đủ chữ trong bảng và sơ đồ, đủ nhãn trong biểu đồ', () => {
  const F = QS.filter((q) => q.figure); assert.equal(F.length, 22);
  F.forEach((q) => {
    const d = q.data, chu = (g) => gon([...q.figure.svg.matchAll(/<text( class="[^"]*")?[^>]*>([^<]*)/g)].filter((m) => !m[1] || m[1].includes('"' + g)).map((m) => m[2]).join('')), co = (c) => ['vi', 'en'].forEach((g) => assert.ok(chu(g).includes(gon(String((c && c[g]) || c))), q.id + ' ' + JSON.stringify(c)));
    if (d.loai === 'bang') [...d.cot, ...d.hang.flat()].filter((c) => String((c && c.vi) || c).trim()).forEach(co);
    if (d.loai === 'day') d.o.forEach(co);
    if (d.cot && d.loai === 'cot') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'nhiet-ke') d.cot.forEach((c) => co(c.nhan));
    if (d.loai === 'tranh') d.hang.forEach((c) => co(c.nhan));
  });
});
