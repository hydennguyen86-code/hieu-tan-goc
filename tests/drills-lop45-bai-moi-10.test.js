/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 12 (drills/toan4-bai-moi-12.js, toan5-bai-moi-12.js, khoahoc4-bai-moi-9.js, khoahoc5-bai-moi-9.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-12', 'toan5-bai-moi-12', 'khoahoc4-bai-moi-9', 'khoahoc5-bai-moi-9'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi12Drills, KL.toan5BaiMoi12Drills, KL.khoahoc4BaiMoi9Drills, KL.khoahoc5BaiMoi9Drills].flat());
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const right = (q) => q.options.find((o) => o.correct);
const wrong = (q) => q.options.filter((o) => !o.correct);
const say = (id) => right(byId[id]).text.vi;
const D = (id) => byId[id].data;
/** Mọi số trong chuỗi; dấu cách nhóm nghìn, dấu phẩy (vi) hay chấm (en) thập phân. */
const nums = (s) => ((s.vi || s).match(/\d+(?: \d{3})*(?:[.,]\d+)?/g) || []).map((x) => +x.replace(/ /g, '').replace(',', '.'));
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, msg + ': ' + a + ' ≠ ' + b);
/** Đáp án đúng và các đáp án sai (không kể thứ tự) theo số đầu tiên, ở cả hai thứ tiếng. */
const is = (id, ok, bad) => ['vi', 'en'].forEach((l) => {
  near(nums(right(byId[id]).text[l])[0], ok, id);
  const a = wrong(byId[id]).map((o) => nums(o.text[l])[0]).sort((x, y) => x - y), b = [...bad].sort((x, y) => x - y);
  assert.equal(a.length, b.length); a.forEach((x, i) => near(x, b[i], id + ' sai'));
});
test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-bc|m5-bs|s4-fc|s5-ay)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key);
    assert.deepEqual(qs.map((q) => q.id), ['de3', 'de4', 'tt3', 'tt4'].map((k) => l.key + '-' + k)); assert.equal(l.count, 4);
    qs.forEach((q) => assert.equal(q.review, skills.find((x) => x.id === l.key).lesson, q.id));
  }));
  QS.forEach((q) => {
    assert.equal(q.options.length, 4, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[l] && t[l].trim(), q.id); assert.doesNotMatch(t[l], /[<>]/, q.id); });
    });
    const en = JSON.stringify([q.prompt.en, q.explain.en, q.data || '', q.options.map((o) => [o.text.en, o.feedback.en])]);
    assert.doesNotMatch(JSON.stringify([q.prompt.en, q.explain.en, q.figure ? q.figure.alt.en : '', q.options.map((o) => o.feedback.en)]), /\d : \d|\d,\d/, q.id + ' tiếng Anh dùng ÷ và dấu chấm');
    assert.doesNotMatch(en, /\b(he|she|his|her|erred)\b/i, q.id);
    wrong(q).forEach((o) => { assert.doesNotMatch(o.feedback.vi, /con đã/i, q.id); assert.ok(!o.feedback.vi.includes(right(q).text.vi), q.id + ' lộ đáp án'); });
    if (q.figure) { assert.match(q.figure.svg, /^<svg viewBox="0 0 400 [\d.]+"/); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
});

test('câu có hình thì đề nhắc tới hình, câu không hình thì không nhắc', () => {
  QS.forEach((q) => assert.equal(!!q.figure, /[Bb]ảng (ghi|này|cho)|trong bảng|[Ss]ơ đồ|[Ll]ưới|[Bb]iểu đồ|trong hình|theo sơ đồ/.test(q.prompt.vi), q.id));
});

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [8, 8, 8, 8]);
  ['vi', 'en'].forEach((l) => {
    const len = (q) => [right(q).text[l].length, wrong(q).map((o) => o.text[l].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, l + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, l + ' ngắn nhất');
  });
});

const P = (id) => nums(byId[id].prompt);
const row = (id, i) => D(id).hang[i];
const txt = (id) => [right(byId[id]), ...wrong(byId[id])].map((o) => o.text.vi);
const chuoi = (h) => h.vi || h;


const cots = (id) => D(id).cot.map((c) => c.so);
test('biểu đồ cột: tính lại từ đề, bảng, cột', () => {
  const cam = P('m4-bc-read-de3').slice(0, 4), ve = cots('m4-bc-read-de3'); assert.deepEqual(ve.flatMap((v, i) => (v === cam[i] ? [] : ['Sạp ' + (i + 1)])), [say('m4-bc-read-de3')]);
  const ly = D('m4-bc-read-de4').hang.map((h) => nums(h[1])[0]), chia = (k) => ly.every((x) => x % k === 0); assert.ok(chia(nums(say('m4-bc-read-de4'))[0])); wrong(byId['m4-bc-read-de4']).forEach((o) => assert.ok(!chia(nums(o.text)[0])));
  is('m4-bc-read-tt3', 60 / 4 * 7, [60 + 3, 7 * 10, 60 * 4]);
  const vach = [15, 20, 25, 50], vua = vach.filter((v) => 150 / v <= 8); is('m4-bc-read-tt4', Math.min(...vua), vach.filter((v) => v !== Math.min(...vua)));
  const g = cots('m4-bc-compare-de3'); is('m4-bc-compare-de3', (g[0] - g[1]) / 2, [g[0] - g[1], (g[0] - g[1]) / 2 / D('m4-bc-compare-de3').vach, (g[0] + g[1]) / 2]);
  assert.deepEqual(P('m4-bc-compare-de4').slice(0, 3), [15, 6, 4]); assert.match(say('m4-bc-compare-de4'), /bước 1/); assert.ok(nums(byId['m4-bc-compare-de4'].explain).includes((6 - 4) * 15));
  const s = cots('m4-bc-compare-tt3'); assert.equal(s[0] + s[3] - s[2], 20); assert.notEqual(s[1] + s[3], s[2]); assert.match(say('m4-bc-compare-tt3'), /Thứ 2 và Thứ 5 .* 20 suất/);
  const [a, b, c] = cots('m4-bc-compare-tt4'); is('m4-bc-compare-tt4', (b + c / 2) - (a + c / 2), [b + c / 2 - a, 0, (b - a) / 10]);
  QS.filter((q) => q.level.startsWith('m4-bc') && D(q.id) && D(q.id).loai === 'cot').forEach((q) => cots(q.id).forEach((v) => assert.equal(v % D(q.id).vach, 0, q.id)));
});

test('gói hộp: tính lại từ số đo', () => {
  const m = D('m5-bs-net-de3').hang.map((h) => nums(h[1])[0]), tong = m.reduce((x, y) => x + y); is('m5-bs-net-de3', tong, [tong * 2, m[0] * 3, m[0] + m[1]]);
  { const [x, y, z] = m; const v = Math.sqrt(x * y * z); assert.ok(Number.isInteger(v)); }
  const so = { 'Khay không nắp': 5, 'Ống hở hai đầu': 4, 'Hộp đóng kín': 6, 'Thùng rác không nắp': 5 }; assert.deepEqual(D('m5-bs-net-de4').hang.filter((h) => so[h[1].vi] === 5).map((h) => h[0].vi.toLowerCase()).join(' và '), say('m5-bs-net-de4').toLowerCase());
  is('m5-bs-net-tt3', 2, [1, 4, 0]);
  const mat = (d, r, c) => [[d, r], [d, r], [d, c], [d, c], [r, c], [r, c]].filter(([x, y]) => x === y).length; assert.equal(mat(8, 5, 3), 0); is('m5-bs-net-tt4', mat(8, 5, 5), [1, 4, 6]);
  const [d, r, xq] = D('m5-bs-area-de3').hang.map((h) => nums(h[1])[0]); is('m5-bs-area-de3', xq / ((d + r) * 2), [xq / (d + r), xq / (d * r), xq - (d + r) * 2]);
  assert.deepEqual(D('m5-bs-area-de4').o.map((o) => nums(o).pop()), [(5 + 3) * 2 * 2, 5 * 3, 47]); assert.match(say('m5-bs-area-de4'), /bước 2/); assert.ok(nums(byId['m5-bs-area-de4'].explain).includes(2 * (15 + 10 + 6)));
  const h = D('m5-bs-area-tt3').hang.map((x) => nums(x[1])[0]); is('m5-bs-area-tt3', (h[0] * 10 + h[1]) * 2 * h[2] / 2, [(h[0] * 10 + h[1]) * 2 * h[2], (h[0] * 10 + h[1]) * h[2] / 2, (h[0] + h[1]) * 2 * h[2] / 2]);
  const xqh = (x, y, z) => (x + y) * 2 * z, tp = (x, y, z) => xqh(x, y, z) + 2 * x * y; assert.deepEqual(P('m5-bs-area-tt4').slice(3, 5), [xqh(6, 4, 3), tp(6, 4, 3)]); assert.ok(xqh(4, 3, 6) > xqh(6, 4, 3)); assert.equal(tp(4, 3, 6), tp(6, 4, 3)); assert.match(say('m5-bs-area-tt4'), /^Xung quanh tăng, toàn phần giữ nguyên/);
});

test('chuỗi thức ăn: dò theo bảng, sơ đồ, biểu đồ', () => {
  const an = Object.fromEntries(D('s4-fc-read-de3').hang.map((h) => [chuoi(h[0]).toLowerCase(), chuoi(h[1]).toLowerCase()])), dai = (x) => 1 + Math.max(0, ...Object.keys(an).filter((k) => an[k] === x).map(dai)); is('s4-fc-read-de3', Math.max(dai('lá cỏ'), dai('mật hoa')), [3, 5, 2]);
  const ch = D('s4-fc-read-de4').hang; assert.ok(ch.every((h) => chuoi(h[2]) === 'Chuột')); assert.equal(say('s4-fc-read-de4').toLowerCase(), 'ăn ' + ch.map((h) => chuoi(h[1])).join(', ').toLowerCase() + '; bị ' + ch.map((h) => chuoi(h[3])).join(', ').toLowerCase() + ' ăn');
  assert.equal(say('s4-fc-read-tt3'), 'Cỏ'); assert.equal(chuoi(D('s4-fc-read-tt4').o[2]), 'Cá lóc'); assert.match(say('s4-fc-read-tt4'), /từ cá lóc sang rái cá/);
  const v = cots('s4-fc-balance-de3'); assert.ok(v[0] < v[1] && v[1] < v[2]); assert.match(say('s4-fc-balance-de3'), /^Tôm ít đi, rong nhiều lên/);
  assert.match(say('s4-fc-balance-de4'), /bước 3/); assert.match(say('s4-fc-balance-tt3'), /^Ít đi, vì cáo/); assert.match(say('s4-fc-balance-tt4'), /chia tảo với ốc/);
});

test('đẻ trứng, đẻ con: đáp án khớp bảng', () => {
  const b = D('s5-ay-classify-de3').hang.map((h) => [chuoi(h[1]), nums(h[2])[0]]), tr = b.filter((x) => /trứng/.test(x[0])).map((x) => x[1]), me = b.filter((x) => /mẹ/.test(x[0])).map((x) => x[1]); assert.equal(tr.length + me.length, 4); assert.ok(Math.max(...tr) < Math.min(...me)); assert.match(say('s5-ay-classify-de3'), /^Cả bốn loài/);
  assert.match(say('s5-ay-classify-de4'), /Đúng/); assert.match(say('s5-ay-classify-tt3'), /Có thể/); assert.match(say('s5-ay-classify-tt4'), /^Có quả nở được/);
  assert.deepEqual(D('s5-ay-care-de3').hang.map((h) => chuoi(h[2])), ['Không', 'Vài tuần', 'Vài năm']); assert.match(say('s5-ay-care-de3'), /ít con hơn/);
  assert.deepEqual(D('s5-ay-care-de4').hang.filter((h) => /Trụi/.test(chuoi(h[1]))).map((h) => chuoi(h[0]) + ' con'), [say('s5-ay-care-de4')]); assert.match(say('s5-ay-care-tt3'), /^Đứng xa, tắt đèn/); assert.match(say('s5-ay-care-tt4'), /đói và lạnh/);
});
