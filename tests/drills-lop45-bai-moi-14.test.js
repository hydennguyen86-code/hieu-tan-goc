/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 16 (drills/toan4-bai-moi-16.js, toan5-bai-moi-16.js, khoahoc5-bai-moi-13.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-16', 'toan5-bai-moi-16', 'khoahoc5-bai-moi-13'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi16Drills, KL.toan5BaiMoi16Drills, KL.khoahoc5BaiMoi13Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-sc|m4-au|m5-pi|s5-ns)-/.test(s.id));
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
/** Tính một biểu thức chỉ gồm số, + − × : và ngoặc. */
const tinh = (x) => { const e = chuoi(x).replace(/−/g, '-').replace(/×/g, '*').replace(/:/g, '/'); assert.match(e, /^[\d\s()+\-*/]+$/); return Function('return ' + e)(); };
const DV = { 'mm²': 1, 'cm²': 100, 'dm²': 10000, 'm²': 1000000 };
const dt = (x) => [...chuoi(x).matchAll(/(\d+(?: \d{3})*) (mm²|cm²|dm²|m²)/g)].reduce((a, m) => a + m[1].replace(/ /g, '') * DV[m[2]], 0);
test('tính nhanh: tính lại từng cách', () => {
  const tram = (a, b) => (a + b) % 100 === 0; assert.deepEqual(D('m4-sc-group-de3').hang.filter((r) => tram(163, +r[1])).map((r) => 'Thẻ ' + r[0]), [say('m4-sc-group-de3')]);
  assert.equal(48 / 8 / 2, 3); assert.equal(48 / (8 / 2), 12); assert.match(say('m4-sc-group-de4'), /bước 1/);
  assert.equal(tinh(say('m4-sc-group-tt3')), 500 - 135 - 65); wrong(byId['m4-sc-group-tt3']).forEach((o) => assert.notEqual(tinh(o.text), 300));
  assert.equal(2 * 17 * 50, 4 * 17 * 25); assert.match(say('m4-sc-group-tt4'), /^Vẫn như/);
  const chung = (s) => { const [a, b, c, d] = nums(s); return [a, b].some((x) => x === c || x === d); }; assert.deepEqual(D('m4-sc-split-de3').hang.filter((r) => chung(r[1])).map((r) => 'Phép ' + r[0]), [say('m4-sc-split-de3')]);
  is('m4-sc-split-de4', 7 * 50 - 7 * 48, [2, 7, 9]); is('m4-sc-split-tt3', 8 * 102, [802, 960, 8016]);
  assert.equal(tinh(say('m4-sc-split-tt4')), 180 - 45); wrong(byId['m4-sc-split-tt4']).forEach((o) => assert.notEqual(tinh(o.text), 135));
});

test('đơn vị diện tích: tính lại từng số đo', () => {
  assert.equal(dt(say('m4-au-convert-de3')), 4070 * 100); wrong(byId['m4-au-convert-de3']).forEach((o) => assert.notEqual(dt(o.text), 407000));
  assert.equal(50000 * DV[say('m4-au-convert-de4')], 5 * DV['m²']); wrong(byId['m4-au-convert-de4']).forEach((o) => assert.notEqual(50000 * (DV[chuoi(o.text)] || 0), 5000000));
  const co = { 'Con tem': [200, 1500], 'Bìa sách': [20000, 80000], 'Sàn lớp học': [30e6, 80e6], 'Mặt bàn học': [200000, 1200000] };
  assert.deepEqual(D('m4-au-convert-tt3').hang.filter((r) => { const [a, b] = co[chuoi(r[0])], x = dt(r[1]); return x < a || x > b; }).map((r) => chuoi(r[0])), [say('m4-au-convert-tt3')]);
  assert.equal(dt('8 dm²') - dt('700 cm²'), dt('1 dm²')); assert.equal(say('m4-au-convert-tt4'), 'Tấm A lớn hơn 1 dm²');
  const [w, c] = D('m4-au-tile-de3').hang.map((r) => nums(r[1])[0] * nums(r[2])[0]); is('m4-au-tile-de3', w - c, [w, w + c, 16 - 6]);
  assert.equal(50 * 2 * 2 / 100, 2); assert.match(say('m4-au-tile-de4'), /Đúng/);
  is('m4-au-tile-tt3', 800 / 4 - 800 / 16, [100, 50, 200]); is('m4-au-tile-tt4', Math.ceil(12 / 4) * Math.ceil(22 / 4), [16, 17, 21]);
});

test('hình quạt tròn: tính lại từ bảng, biểu đồ, đề', () => {
  const h = Object.fromEntries(D('m5-pi-read-de3').hang.map((r) => [chuoi(r[0]).toLowerCase(), nums(r[1])[0]])), hai = (s) => chuoi(s).toLowerCase().split(' và ').reduce((a, x) => { assert.ok(h[x], x); return a + h[x]; }, 0);
  assert.equal(Object.values(h).reduce((a, b) => a + b), 100); assert.equal(hai(say('m5-pi-read-de3')), 50); wrong(byId['m5-pi-read-de3']).forEach((o) => assert.notEqual(hai(o.text), 50));
  assert.equal(65 + 40 + 30, 135); assert.match(say('m5-pi-read-de4'), /quá 100%/); is('m5-pi-read-tt3', (100 - 40) / 3, [30, 40, 60]);
  const [a, , c] = D('m5-pi-read-tt4').hang.map((r) => nums(r[1])[0]); is('m5-pi-read-tt4', 100 - a - 2 * c, [15, 30, 40]);
  const k = cots('m5-pi-calc-de3').reduce((x, y) => x + y); is('m5-pi-calc-de3', k * 20 / 100, [20, k * 0.4, k * 0.6]);
  const [x, y] = D('m5-pi-calc-de4').hang.map((r) => nums(r[1])[0]), z = 100 - x - y; is('m5-pi-calc-de4', 24 * 100 / z, [96, 480, 44]);
  is('m5-pi-calc-tt3', 200 * 0.3 / 250 * 100, [30, 60, 20]); is('m5-pi-calc-tt4', 120 * 0.4 - 120 * 0.25, [15, 30, 48]);
});

test('chất cũ, chất mới: đáp án khớp bảng, biểu đồ', () => {
  const [n, d] = D('s5-ns-distinguish-de3').hang.map((r) => chuoi(r[1])); assert.match(n, /ngọt/); assert.match(d, /khét/); assert.match(say('s5-ns-distinguish-de3'), /^Chỉ đun/);
  assert.match(say('s5-ns-distinguish-de4'), /bước 3/); assert.match(say('s5-ns-distinguish-tt3'), /^Không/); assert.match(say('s5-ns-distinguish-tt4'), /^Sáp đông lại là chất cũ/);
  const g = cots('s5-ns-protect-de3'); assert.ok(g[2] > g[1] && g[1] > g[0] && g[0] > 0); assert.match(say('s5-ns-protect-de3'), /lâu gỉ hơn/);
  assert.match(say('s5-ns-protect-de4'), /ỉu/); assert.match(say('s5-ns-protect-tt3'), /Nước còn đọng/); assert.match(say('s5-ns-protect-tt4'), /ít nước/);
});
