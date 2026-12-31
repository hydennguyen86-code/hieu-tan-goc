/* Bộ luyện cho bốn bài lớp 5 mới phần 5 (drills/toan5-bai-moi-5.js, khoahoc5-bai-moi-4.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan5-bai-moi-5', 'khoahoc5-bai-moi-4'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan5BaiMoi5Drills, KL.khoahoc5BaiMoi4Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m5-bs|m5-rc|s5-ay|s5-np)-/.test(s.id));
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
const surf = (a, b, c) => 2 * (a * b + b * c + a * c);
test('gói hộp quà: đếm mặt và tính lại diện tích từ bảng, từ đề', () => {
  // hình trải phẳng: 1 ô trên, 4 ô dưới thẳng hàng → gấp được hộp 5 mặt
  const net = D('m5-bs-net-de1').dong; assert.equal(net.join('').split('#').length - 1, 5); assert.equal(net[1], '####'); assert.match(say('m5-bs-net-de1'), /không có nắp/);
  is('m5-bs-net-tt1', 6 - 2, [6, 5, 2]);
  const [a, b, c] = P('m5-bs-net-de2'), need = [[a, b, 1], [a, c, 2], [b, c, 2]];
  const miss = D('m5-bs-net-de2').hang.map((h, i) => { assert.deepEqual(nums(h[1]), need[i].slice(0, 2)); return need[i][2] - +h[2]; }); assert.deepEqual(miss, [0, 0, 1]);
  assert.deepEqual(nums(say('m5-bs-net-de2')), [b, c]);
  assert.match(say('m5-bs-net-tt2'), /5 mặt và còn 2 cặp/);
  const h = D('m5-bs-area-de1').hang.map((r) => [nums(r[1])[0], nums(r[2])[0]]), [A, B] = [0, 1].map((k) => h.map((r) => r[k]));
  const v = (x) => x[0] * x[1] * x[2]; assert.equal(new Set(B).size, 1);
  is('m5-bs-area-de1', surf(...B) - surf(...A), [surf(...B) - (surf(...A) - A[0] * A[1]), v(B) - v(A), surf(...B) - ((A[0] + A[1]) * A[2] + 2 * A[0] * A[1])]);
  const p = P('m5-bs-area-tt1').filter((x) => x !== 4), side = 2 * (p[0] + p[1]) * p[2]; is('m5-bs-area-tt1', side - p[3], [side, side - p[3] + p[0] * p[1], side / 2 - p[3]]);
  assert.match(say('m5-bs-area-de2'), /^Sai từ bước đầu/); const q = P('m5-bs-area-de2'); assert.equal(q[2], 4); assert.equal(2 * q[0] * q[1], 100); assert.equal(q[0] + q[1], 15);
  const [e, s0] = P('m5-bs-area-tt2'); assert.equal(s0, 5 * e * e); is('m5-bs-area-tt2', 6 * e * e, [s0 + e, 7 * e * e, 2 * s0]);
});

const frac = (s) => { const m = String(s).match(/(\d+)\/(\d+)/); return [+m[1], +m[2]]; };
const opts = (id) => [right(byId[id]), ...wrong(byId[id])].map((o) => o.text.vi);
test('tung nhiều lần: tính lại tỉ số', () => {
  const c = D('m5-rc-ratio-de1').cot.map((x) => x.so), T = c.reduce((x, y) => x + y); assert.deepEqual(frac(say('m5-rc-ratio-de1')), [c[1], T]);
  assert.deepEqual(opts('m5-rc-ratio-de1').slice(1).map(frac), [[c[1], T - c[1]], [c[1], c[0]], [c[0], T]]);
  const [n1, k1, n2, k2] = P('m5-rc-ratio-tt1'); assert.ok(k1 / n1 > k2 / n2); assert.match(say('m5-rc-ratio-tt1'), /^Tú/); assert.equal(k1 * n2 / n1, 18);
  const [s, o] = P('m5-rc-ratio-de2'); near(s / (s + o), 0.35, 'Lan'); assert.match(say('m5-rc-ratio-de2'), /đúng hoàn toàn/);
  const [x, y] = D('m5-rc-ratio-tt2').hang.map((r) => +r[1]); assert.deepEqual(frac(say('m5-rc-ratio-tt2')), [x + 5, x + y + 5]);
  const [A, a, B, b] = P('m5-rc-variation-tt2'); assert.deepEqual(opts('m5-rc-variation-tt2').map(frac), [[a + b, A + B], [b, B], [a + b, B], [43, 60]]); near(a / A + b / B, 43 / 60, 'cộng hai tỉ số');
  assert.match(say('m5-rc-variation-de1'), /có thể khác/); assert.match(say('m5-rc-variation-tt1'), /^Nhóm B, vì tung nhiều thường/); assert.match(say('m5-rc-variation-de2'), /ngẫu nhiên/);
});

test('đẻ trứng, đẻ con; cây con: đọc lại từ bảng, đáp án khớp ý chính', () => {
  assert.equal(say('s5-ay-classify-de1'), D('s5-ay-classify-de1').hang.filter((h) => h[2].vi === 'Bú sữa').map((h) => h[0].vi).join(' và ').replace('Sóc', 'sóc'));
  assert.match(say('s5-ay-classify-tt1'), /thụ tinh/); assert.match(say('s5-ay-classify-de2'), /^Nhóm A đẻ con/);
  const trái = D('s5-ay-classify-tt2').hang.filter((h) => h[2].vi === 'Sữa' && h[1].vi === 'Đẻ trứng'); assert.equal(trái.length, 1); assert.equal(say('s5-ay-classify-tt2'), 'Thú mỏ vịt'); assert.equal(trái[0][0].vi, 'Mỏ vịt');
  assert.match(say('s5-ay-care-de1'), /^Con bò/); assert.match(say('s5-ay-care-tt1'), /^Đứng xa/); assert.match(say('s5-ay-care-de2'), /xà phòng rồi mới ăn/); assert.match(say('s5-ay-care-tt2'), /không con nào sống/);
  const nhiệt = D('s5-np-seed-de1').cot.map((c) => c.do); assert.ok(nhiệt[0] < nhiệt[1]); assert.equal(say('s5-np-seed-de1'), 'Chuyển khay A tới chỗ khay B');
  const cốc = D('s5-np-seed-tt1').hang, cặp = [[0, 1], [0, 2], [1, 2]].filter(([i, j]) => cốc[i][1].vi === cốc[j][1].vi && cốc[i][2].vi !== cốc[j][2].vi); assert.deepEqual(cặp, [[0, 1]]); assert.equal(say('s5-np-seed-tt1'), 'Cốc 1 và cốc 2');
  assert.match(D('s5-np-seed-de2').o[0].vi, /đã rang/); assert.match(say('s5-np-seed-de2'), /^Sai ở bước 1/); assert.match(say('s5-np-seed-tt2'), /không thành quả/);
  assert.equal(D('s5-np-parts-de1').hang[0][1].vi, 'Thân'); assert.match(say('s5-np-parts-de1'), /mắt lá/); assert.match(say('s5-np-parts-tt1'), /dự trữ/); assert.match(say('s5-np-parts-de2'), /^Khay 2/); assert.match(say('s5-np-parts-tt2'), /không mọc thành cây/);
});
