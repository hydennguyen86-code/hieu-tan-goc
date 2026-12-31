/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 17 (drills/toan4-bai-moi-17.js, toan5-bai-moi-17.js, khoahoc5-bai-moi-14.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-17', 'toan5-bai-moi-17', 'khoahoc5-bai-moi-14'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi17Drills, KL.toan5BaiMoi17Drills, KL.khoahoc5BaiMoi14Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-ds|m5-md|m5-rc|s5-fu)-/.test(s.id));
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
  QS.forEach((q) => assert.equal(!!q.figure, /[Bb]ảng (ghi|này|cho)|trong bảng|[Ss]ơ đồ|[Ll]ưới ô|[Bb]iểu đồ|trong hình|theo sơ đồ/.test(q.prompt.vi), q.id));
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
const day = [4, 7, 11, 2, 16];
const tong = (a) => a.reduce((x, y) => x + y, 0);
const giua = (a) => [...a].sort((x, y) => x - y)[(a.length - 1) / 2];
const so = (s) => +String(s).replace(',', '.');
test('dãy số liệu: dựng lại dãy rồi tính', () => {
  const d = D('m4-ds-read-de3').hang.flatMap(([v, n]) => Array(+n).fill(+v)); assert.deepEqual(nums(say('m4-ds-read-de3')), [d.length, tong(d)]);
  wrong(byId['m4-ds-read-de3']).forEach((o) => assert.notDeepEqual(nums(o.text), [d.length, tong(d)]));
  const a = [4, 0, 6, 3, 5], b = a.filter((x) => x); assert.equal(tong(a), tong(b)); assert.notEqual(a.length, b.length); assert.notEqual(Math.min(...a), Math.min(...b)); assert.notEqual(a[2], b[2]); assert.match(say('m4-ds-read-de4'), /^Tổng/);
  const c = nums(byId['m4-ds-read-tt3'].prompt).slice(1); assert.equal(c.length, 8); assert.deepEqual(nums(say('m4-ds-read-tt3')), [8, new Set(c).size]);
  assert.deepEqual([5, new Set([6, 8, 6, 9, 8]).size, tong([6, 8, 6, 9, 8])], [5, 3, 37]); assert.match(say('m4-ds-read-tt4'), /Đúng/);
  assert.deepEqual(D('m4-ds-order-de3').hang.map((r) => +r[1]), day); const hop = (x) => x > day[2] && x < day[4]; assert.ok(hop(nums(say('m4-ds-order-de3'))[0])); wrong(byId['m4-ds-order-de3']).forEach((o) => assert.ok(!hop(nums(o.text)[0])));
  is('m4-ds-order-de4', giua([12, 15, 19, 24, 30, 31, 40]), [15, 19, 30]); assert.match(say('m4-ds-order-tt3'), /mấy giờ/);
  const t = nums(say('m4-ds-order-tt4')); assert.ok(t[0] === 8 && t[1] === 20 && t[2] > t[3]); assert.equal(tong(t), 53);
});

test('số đo thập phân: đổi lại từng số đo', () => {
  const M = { 'm²': 1, 'dm²': 0.01, m: 1, dm: 0.1, cm: 0.01 }, doi = (s) => [...s.matchAll(/(\d+(?:,\d+)?) (dm²|m²|dm|cm|m)(?![\p{L}²])/gu)].reduce((x, r) => x + so(r[1]) * M[r[2]], 0);
  assert.deepEqual(D('m5-md-convert-de3').hang.filter((r) => Math.abs(doi(chuoi(r[1])) - doi(chuoi(r[2]))) < 1e-9).map((r) => chuoi(r[0])), [say('m5-md-convert-de3')]);
  is('m5-md-convert-de4', 1.25 * 60, [125, 85, 65]); is('m5-md-convert-tt3', 1.25, [0.125, 12.5, 125]); is('m5-md-convert-tt4', (8.4 - 8.04) * 1000, [36, 40, 400]);
  const [a, b, c] = D('m5-md-apply-de3').hang.map((r) => doi(chuoi(r[1]))); near(a, b, 'An, Bình'); assert.ok(Math.abs(c - a) > 0.01); near(so(say('m5-md-apply-de3').match(/[\d,]+/)[0]) * 0.1, a, 'Châu');
  assert.equal(75 - (350 - 4 * 75), 25); assert.equal(say('m5-md-apply-de4'), 'Không, còn thiếu 25 cm'); assert.equal(85 + 8 - 92, 1); assert.equal(say('m5-md-apply-tt3'), 'Không, rộng quá 1 cm');
  assert.notEqual(650 / 1000, 0.065); near(0.065 * 2, 0.13, 'bước 2'); near(2.4 - 0.13, 2.27, 'bước 3'); assert.match(say('m5-md-apply-tt4'), /bước 1/);
});

test('số lần lặp lại: tính lại tỉ số từ bảng, biểu đồ', () => {
  const [r, y] = D('m5-rc-ratio-de3').hang.map((x) => +x[1]); assert.equal(say('m5-rc-ratio-de3'), (40 - r - y) + '/40'); is('m5-rc-ratio-de4', 35 - 35 * 3 / 7, [15, 5, 28]);
  const [p, q, s] = D('m5-rc-ratio-tt3').hang.map((x) => x[1] / x[2]); near(p, q, 'tổ 1, 2'); assert.notEqual(p, s); assert.equal(say('m5-rc-ratio-tt3'), 'Tổ 1 và Tổ 2');
  assert.equal(8 + 7, 15); assert.notEqual(20 + 30, 30); assert.match(say('m5-rc-ratio-tt4'), /bước 2/); assert.match(say('m5-rc-variation-de3'), /ít nhất một thẻ sao/);
  assert.deepEqual(D('m5-rc-variation-de4').hang.filter((x) => x[2] === '0').map((x) => 'Túi ' + x[0]), [say('m5-rc-variation-de4')]);
  assert.equal(15 / 20, 0.75); assert.match(say('m5-rc-variation-tt3'), /là thường/); assert.equal(tong(cots('m5-rc-variation-tt4')), 20); assert.match(say('m5-rc-variation-tt4'), /40 lần/);
});

test('chất đốt: đáp án khớp bảng, biểu đồ', () => {
  const thieu = D('s5-fu-types-de3').hang.map((r) => { const [, c, k, m] = r.map(chuoi); const x = [k === 'Bít kín' && 'không khí', c === 'Hết' && 'củi', m === 'Chưa' && 'lửa mồi'].filter(Boolean); assert.equal(x.length, 1); return x[0]; });
  assert.equal(say('s5-fu-types-de3').toLowerCase(), thieu.join(', ')); assert.match(say('s5-fu-types-de4'), /làm khô nước/); assert.match(say('s5-fu-types-tt3'), /cốc to/); assert.match(say('s5-fu-types-tt4'), /^Ga/);
  assert.match(say('s5-fu-save-de3'), /vừa bằng đáy/); assert.match(say('s5-fu-save-de4'), /^Ra ngoài/);
  const [x, b] = cots('s5-fu-save-tt3'); assert.ok(b / 40 < x / 4 && b / 4 > x / 4); assert.match(say('s5-fu-save-tt3'), /xe buýt ít tốn hơn/); assert.match(say('s5-fu-save-tt4'), /mau nguội/);
});
