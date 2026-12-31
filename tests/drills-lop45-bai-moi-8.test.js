/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 10 (drills/toan4-bai-moi-10.js, toan5-bai-moi-10.js, khoahoc4-bai-moi-7.js, khoahoc5-bai-moi-7.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-10', 'toan5-bai-moi-10', 'khoahoc4-bai-moi-7', 'khoahoc5-bai-moi-7'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi10Drills, KL.toan5BaiMoi10Drills, KL.khoahoc4BaiMoi7Drills, KL.khoahoc5BaiMoi7Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-mf|m5-pc|s4-li|s5-ec)-/.test(s.id));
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

const fr = (x) => { const [a, b] = chuoi(x).match(/(\d+)\/(\d+)/).slice(1).map(Number); return a / b; };
const gan = (a, b) => Math.abs(a - b) < 1e-9;
/** Đáp án đúng rồi các đáp án sai, đều là phân số đầu tiên trong chữ. */
const isf = (id, ok, bad) => { assert.ok(gan(fr(say(id)), ok), id); const w = wrong(byId[id]).map((o) => fr(o.text)).sort(), v = [...bad].sort(); w.forEach((x, i) => near(x, v[i], id + ' sai')); };

test('nhân, chia phân số: tính lại từ đề, bảng, sơ đồ', () => {
  const nua = D('m4-mf-mul-de3').hang.filter((h) => gan(fr(h[1]) * fr(h[2]), 1 / 2)); assert.equal(nua.length, 1); assert.equal(say('m4-mf-mul-de3'), 'Bạn ' + chuoi(nua[0][0]));
  isf('m4-mf-mul-tt3', (1 - 1 / 4) * (1 - 1 / 2), [1 - 1 / 4 - 1 / 2, 1 - 1 / 4, 1 / 4 + 3 / 4 / 2]);
  assert.match(D('m4-mf-mul-de4').o[1].vi, /3 × 12 = 36/); assert.match(say('m4-mf-mul-de4'), /bước 2/);
  isf('m4-mf-mul-tt4', 3 / 5 * 2 / 3 - 3 / 5 / 2, [3 / 5 * 2 / 3, 2 / 3 - 1 / 2, 3 / 5 * 2 / 3 + 3 / 5 / 2]);
  const gao = D('m4-mf-div-de3').hang.map((h) => [chuoi(h[0]), 3 / fr(h[1])]); assert.ok(gao.every((g) => gan(g[1], Math.round(g[1])))); assert.deepEqual(txt('m4-mf-div-de3').slice().sort(), gao.map((g) => g[0] + ', ' + Math.round(g[1]) + ' lượt').sort()); assert.equal(nums(say('m4-mf-div-de3'))[0], Math.round(Math.min(...gao.map((g) => g[1]))));
  const n = 5 / 2 / (3 / 4); assert.equal(nums(say('m4-mf-div-tt3'))[0], Math.floor(n)); near(fr(say('m4-mf-div-tt3')), n - Math.floor(n), 'thừa'); near(5 / 2 - 3 * 3 / 4, 1 / 4, 'mét thừa'); near(5 / 2 * 3 / 4, 1 + 7 / 8, 'nhân nhầm');
  const ba = D('m4-mf-div-de4').hang.filter((h) => gan(fr(h[1]) * +h[2], 3)); assert.deepEqual(ba.map((h) => 'Bạn ' + chuoi(h[0])), [say('m4-mf-div-de4')]);
  near(4 / (2 / 5), 10, 'lúc đầu'); is('m4-mf-div-tt4', 8 / (4 / 5), [8 / (2 / 5), 4 / (4 / 5), 40]);
});

test('phần trăm: tính lại từ lưới, bảng, biểu đồ', () => {
  const l = D('m5-pc-meaning-de3').dong.join(''), to = [...l].filter((c) => c === '#').length; assert.equal(l.length, 20); assert.deepEqual(nums(say('m5-pc-meaning-de3')), [to * 5, to * 5 / 100]);
  const so = (x) => { const v = chuoi(x); return /\//.test(v) ? fr(v) : /%/.test(v) ? nums(v)[0] / 100 : nums(v)[0]; };
  const chai = D('m5-pc-meaning-tt3').hang.map((h) => [chuoi(h[0]), so(h[1])]).sort((a, b) => b[1] - a[1]); assert.ok(chai[0][1] > chai[1][1]); assert.equal(say('m5-pc-meaning-tt3'), chai[0][0]);
  D('m5-pc-meaning-de4').o.forEach((o) => { const [a, b] = o.vi.split(' = '); near(so(a), so(b), o.vi); }); assert.match(say('m5-pc-meaning-de4'), /Đúng/);
  const [nho, lon] = D('m5-pc-meaning-tt4').hang.map((h) => nums(h[1])[0]); assert.deepEqual(nums(say('m5-pc-meaning-tt4')), [Math.round((lon - nho) * 2) / 10]); assert.ok(txt('m5-pc-meaning-tt4').some((x) => nums(x)[0] === lon - nho));
  const k = D('m5-pc-apply-de3'), tong = k.hang.reduce((s, h) => s + h.soHinh, 0) * k.moiHinh; is('m5-pc-apply-de3', tong * 15 / 100, [15, tong * 85 / 100, k.hang[0].soHinh * k.moiHinh * 15 / 100]);
  const [a, b] = D('m5-pc-apply-tt3').hang.map((h) => +h[2] / +h[1] * 100); assert.ok(b > a); assert.equal(say('m5-pc-apply-tt3'), 'Lớp 5B cao hơn ' + Math.round(b - a) + '%');
  const o = D('m5-pc-apply-de4').o.map((x) => nums(x)); assert.deepEqual(o, [[1, 2000], [10, 20000], [220000]]); assert.equal(200000 / 100, 2000); assert.match(say('m5-pc-apply-de4'), /bước 3/);
  const giam = 500000 * 0.9; assert.equal(500000 - giam * 1.1 > 0 && Math.round(500000 - giam * 1.1), 5000); assert.equal(say('m5-pc-apply-tt4'), 'Thấp hơn 5 000 đồng');
});

test('ánh sáng: đáp án khớp bảng', () => {
  const thay = D('s4-li-seeing-de3').hang.filter((h) => h[1].vi === 'Bật' && h[2].vi === 'Bỏ ra'); assert.deepEqual(thay.map((h) => h[0].vi), [say('s4-li-seeing-de3')]);
  assert.match(say('s4-li-seeing-tt3'), /hắt lại/); const sang = D('s4-li-seeing-de4').hang.filter((h) => /^Đang (bật|mở)$/.test(h[1].vi)).map((h) => h[0].vi.toLowerCase()); assert.equal(say('s4-li-seeing-de4').toLowerCase(), sang.join(' và ')); assert.match(say('s4-li-seeing-tt4'), /^Không/);
  const b = D('s4-li-shadows-de3').hang.slice(0, 3).map((h) => [nums(h[1])[0], nums(h[2])[0]]); b.forEach(([x, y]) => assert.equal(x * y, 360)); assert.deepEqual(txt('s4-li-shadows-de3').map((x) => nums(x)[0] < b[2][1]), [true, false, false, false]); near(Math.round(360 / 50), nums(say('s4-li-shadows-de3'))[0], 'bóng lần 4');
  assert.match(say('s4-li-shadows-tt3'), /trước mặt/); const tam = D('s4-li-shadows-de4').hang.filter((h) => h[1].vi === 'Qua bớt' && h[2].vi === 'Mờ'); assert.deepEqual(tam.map((h) => h[0].vi), [say('s4-li-shadows-de4')]); assert.match(say('s4-li-shadows-tt4'), /^Vẫn tối và to như cũ/);
});

test('mạch điện: đáp án khớp bảng', () => {
  const loi = (h) => [h[1].vi === 'Hết', h[2].vi === 'Ngắt', h[3].vi === 'Tuột'].filter(Boolean).length, m = D('s5-ec-loop-de3').hang; assert.deepEqual(m.filter((h) => loi(h) === 1).map((h) => 'Mạch ' + h[0]), [say('s5-ec-loop-de3')]); assert.ok(m.filter((h) => loi(h) === 2).length === 3);
  assert.match(say('s5-ec-loop-tt3'), /rồi mới thử bóng/); const sua = D('s5-ec-loop-de4').hang.filter((h) => h[2].vi === 'Sáng'); assert.deepEqual(sua.map((h) => h[1].vi), ['Dây mới']); assert.equal(say('s5-ec-loop-de4'), 'Dây nối'); assert.match(say('s5-ec-loop-tt4'), /tắt ngay/);
  const tat = D('s5-ec-materials-safety-de3').hang.filter((h) => h[1].vi === 'Tắt').map((h) => h[0].vi); assert.equal(say('s5-ec-materials-safety-de3'), tat.join(' và ')); assert.match(say('s5-ec-materials-safety-tt3'), /Chân dẫn điện, nhựa cách điện/);
  const nha = D('s5-ec-materials-safety-de4').hang.filter((h) => h[1].vi === 'Điện nhà').map((h) => h[0].vi.toLowerCase()); assert.equal(say('s5-ec-materials-safety-de4').toLowerCase(), nha.join(' và ')); assert.match(say('s5-ec-materials-safety-tt4'), /nước trong gỗ/);
});
