/* Bộ luyện cho bốn bài lớp 5 mới (drills/toan5-bai-moi-2.js, khoahoc5-bai-moi-1.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan5-bai-moi-2', 'khoahoc5-bai-moi-1'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan5BaiMoi2Drills, KL.khoahoc5BaiMoi1Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m5-pc|m5-ta|m5-do|s5-ec)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key);
    assert.deepEqual(qs.map((q) => q.id), ['de1', 'de2', 'tt1', 'tt2'].map((k) => l.key + '-' + k)); assert.equal(l.count, 4);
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

test('đáp án đúng rải đều bốn chỗ, không lộ qua độ dài', () => {
  const at = [0, 0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); assert.deepEqual(at, [8, 8, 8, 8]);
  ['vi', 'en'].forEach((l) => {
    const len = (q) => [right(q).text[l].length, wrong(q).map((o) => o.text[l].length)];
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a > Math.max(...b); }).length <= QS.length / 3, l + ' dài nhất');
    assert.ok(QS.filter((q) => { const [a, b] = len(q); return a < Math.min(...b); }).length <= QS.length / 3, l + ' ngắn nhất');
  });
});

const P = (id) => nums(byId[id].prompt);
test('phần trăm: tính lại từ biểu đồ, bảng và đề', () => {
  const clb = D('m5-pc-meaning-de1').cot.map((c) => c.so); assert.equal(clb.reduce((a, b) => a + b), 100); is('m5-pc-meaning-de1', (clb[2] + clb[3]) / 100, [(clb[0] + clb[1]) / 100, 0.04, 4]);
  const [xám, đỏ] = D('m5-pc-meaning-tt1').hang.map((h) => nums(h[1])[0]); is('m5-pc-meaning-tt1', 100 - xám - đỏ, [xám + đỏ, xám - đỏ, 18]);
  const [, rót] = P('m5-pc-meaning-de2'); is('m5-pc-meaning-de2', (100 - rót) / 100, [0.7, rót / 100, 0.17]);
  const [xong, thêm] = P('m5-pc-meaning-tt2'); assert.deepEqual(nums(say('m5-pc-meaning-tt2')), [100 - xong, 100 - xong - thêm]);
  const hoa = D('m5-pc-apply-de1'), n = hoa.hang.map((h) => h.soHinh * hoa.moiHinh), t = n.reduce((a, b) => a + b); is('m5-pc-apply-de1', n[1] / t * 100, [n[1], n[0] / t * 100, n[2] / t * 100]);
  const [bánh, bán] = P('m5-pc-apply-tt1'); is('m5-pc-apply-tt1', bánh * bán / 100, [bánh * (100 - bán) / 100, bánh - bán, bán]);
  const [, thích, không] = P('m5-pc-apply-de2'), chia = nums(D('m5-pc-apply-de2').o[0]); assert.deepEqual(chia, [thích, không]); assert.notEqual(thích + không, chia[1]); assert.match(say('m5-pc-apply-de2'), /bước 1/);
  const [giá, a, b] = P('m5-pc-apply-tt2'); is('m5-pc-apply-tt2', giá * (b - a) / 100, [giá * b / 100, giá * a / 100, 10000]);
});

test('diện tích tam giác, hình thang: tính lại, đáp án sai là lỗi có tên', () => {
  const tấm = D('m5-ta-triangle-de1').hang.map((h) => h.slice(1).map((c) => nums(c)[0])), S = tấm.map(([đ, c]) => đ * c / 2);
  tấm.forEach(([, c, x]) => assert.ok(x > c, 'cạnh xiên dài hơn chiều cao')); assert.equal(Math.max(...S), S[2]); is('m5-ta-triangle-de1', S[2], [tấm[0][0] * tấm[0][2] / 2, tấm[1][0] * tấm[1][2] / 2, S[2] * 2]);
  const [dm, c, x] = P('m5-ta-triangle-tt1'); is('m5-ta-triangle-tt1', dm * 10 * c / 2, [dm * 10 * c, dm * 10 * x / 2, dm * c / 2]); assert.match(say('m5-ta-triangle-de2'), /^Vuông góc/);
  const [đ, h, d] = P('m5-ta-triangle-tt2'); is('m5-ta-triangle-tt2', d * h / 2, [d * h, (đ + d) * h / 2, đ * h / 2]);
  const bàn = D('m5-ta-trapezium-de1').hang.map((r) => r.slice(1).map((v) => nums(v)[0])), B = bàn.map(([a, b, cao]) => (a + b) * cao / 2); assert.equal(Math.min(...B), B[2]);
  ['vi', 'en'].forEach((l) => assert.deepEqual(byId['m5-ta-trapezium-de1'].options.map((o) => nums(o.text[l]).join(':')).sort(), ['1:' + B[0], '2:' + B[1], '3:' + B[2], '3:' + 2 * B[2]].sort())); assert.equal(nums(say('m5-ta-trapezium-de1'))[1], B[2]);
  const [a, b, cao] = P('m5-ta-trapezium-tt1'); is('m5-ta-trapezium-tt1', (a + b) * cao / 2, [(a + b) * cao, b * cao / 2, a * b]);
  const o = D('m5-ta-trapezium-de2').o.map((v) => nums(v)); near(o[0][0] + o[0][1], o[0][2], 'bước 1'); near(o[1][0] * o[1][1], o[1][2], 'bước 2'); near(o[2][0] / 2, o[2][2], 'bước 3'); assert.match(say('m5-ta-trapezium-de2'), /^Bài làm đúng/);
  const [p, q, r, m] = P('m5-ta-trapezium-tt2'); is('m5-ta-trapezium-tt2', 2 * m * r / 2, [2 * m * r, (p + q + 2 * m) * r / 2, m * r / 2]);
});

test('số thập phân: đọc thước, sơ đồ, bảng rồi tính lại', () => {
  const { tu, den } = D('m5-do-addsub-de1'); is('m5-do-addsub-de1', den - tu, [den, 7.3, 7.7]);
  const vải = D('m5-do-addsub-tt1').duong[0].chang.map((v) => nums(v)[0]); is('m5-do-addsub-tt1', vải[0] + vải[1], [2.11, 3.45, 3.145]);
  const [dây, cắt] = P('m5-do-addsub-de2'), o = D('m5-do-addsub-de2').o.map((v) => nums(v)); near(o[0][0], dây, 'bước 1'); assert.ok(Math.abs(dây - cắt - Math.floor(dây - cắt) - o[1][0]) > 0.05, 'bước 2 sai'); assert.equal(o[2][0], Math.floor(dây - cắt)); assert.match(say('m5-do-addsub-de2'), /bước 2/);
  const [can, r1, r2] = P('m5-do-addsub-tt2'); assert.deepEqual(nums(say('m5-do-addsub-tt2')), [can - r1, can - r1 - r2]);
  const gói = D('m5-do-muldiv-de1').hang.map((h) => nums(h[1])[0] * nums(h[2])[0]); assert.equal(Math.max(...gói), gói[0]); is('m5-do-muldiv-de1', gói[0], [gói[1], gói[2] * 10, gói[0] / 10]);
  const [ruy, đoạn] = P('m5-do-muldiv-tt1'); is('m5-do-muldiv-tt1', ruy / đoạn, [ruy * 10 / đoạn, ruy / đoạn / 10, 2.3]);
  const [kẹo, tổng] = P('m5-do-muldiv-de2'); is('m5-do-muldiv-de2', tổng / kẹo, [10, 1000, tổng]);
  const [gạo, t1, t2] = P('m5-do-muldiv-tt2'); nums(say('m5-do-muldiv-tt2')).forEach((v, i) => near(v, gạo / [t1, t2][i], 'túi'));
});

test('mạch điện: chỉ mạch liền hết mới sáng; vật dẫn điện đọc lại từ bảng', () => {
  const kín = D('s5-ec-loop-de1').hang.filter((h) => h[1].vi === 'Liền' && h[2].vi === 'Liền' && h[3].vi === 'Đóng'); assert.equal(kín.length, 1); assert.equal(say('s5-ec-loop-de1'), kín[0][0].vi);
  const dẫn = (v) => /đồng|sắt|bạc/.test(v.vi);
  const v = D('s5-ec-materials-safety-de1').hang.filter((h) => dẫn(h[1])); assert.equal(v.length, 1); assert.ok(say('s5-ec-materials-safety-de1').startsWith(v[0][0].vi));
  const n = D('s5-ec-materials-safety-de2').hang.filter((h) => dẫn(h[1]) && dẫn(h[2])); assert.equal(n.length, 1); assert.equal(say('s5-ec-materials-safety-de2'), n[0][0].vi);
  ['s5-ec-loop-tt1', 's5-ec-loop-tt2'].forEach((id) => assert.match(say(id), /^Không sáng/)); assert.match(say('s5-ec-loop-de2'), /^Ngắt công tắc/); assert.match(say('s5-ec-materials-safety-tt2'), /cách điện$/);
  const all = JSON.stringify(QS.filter((q) => q.level.startsWith('s5-ec'))); assert.doesNotMatch(all, /\b11[345]\b/);
});
