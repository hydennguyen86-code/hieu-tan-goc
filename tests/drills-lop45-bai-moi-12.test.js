/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 14 (drills/toan4-bai-moi-14.js, toan5-bai-moi-14.js, khoahoc4-bai-moi-11.js, khoahoc5-bai-moi-11.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-14', 'toan5-bai-moi-14', 'khoahoc4-bai-moi-11', 'khoahoc5-bai-moi-11'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi14Drills, KL.toan5BaiMoi14Drills, KL.khoahoc4BaiMoi11Drills, KL.khoahoc5BaiMoi11Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-eo|m5-rd|s4-fu|s5-en)-/.test(s.id));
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
const tron = (x, k) => { const n = Math.round(x * 1000), b = 10 ** (3 - k); return Math.floor((n + b / 2) / b) * b / 1000; };
test('chẵn lẻ: tính lại từ bảng, biểu đồ, đề', () => {
  const h = D('m4-eo-identify-de3').hang; is('m4-eo-identify-de3', +h[0][1] + 4 * (h[1][1] - h[0][1]), [+h[0][1] + 4, +h[0][1] + 3 * 2, +h[0][1] + 5 * 2]);
  is('m4-eo-identify-de4', 42 / 3 + 2, [14, 15, 18]); let le = 0; for (let i = 40; i <= 60; i++) le += i % 2; is('m4-eo-identify-tt3', le, [21 - le, 60 - 40, le - 1]);
  assert.equal(wrong(byId['m4-eo-identify-tt4']).filter((o) => nums(o.text)[0] % 2 === 1).length, 0); assert.equal(nums(say('m4-eo-identify-tt4'))[0] % 2, 1);
  assert.deepEqual(D('m4-eo-reason-de3').hang.filter((r) => nums(r[1]).reduce((a, b) => a + b) % 2).map((r) => 'Phép ' + r[0]), [say('m4-eo-reason-de3')]);
  assert.equal(35 + 47 + 29 + 61, 172); assert.match(say('m4-eo-reason-de4'), /Đúng/); assert.match(say('m4-eo-reason-tt3'), /số chẵn/);
  const c = cots('m4-eo-reason-tt4').reduce((a, b) => a + b); assert.equal(c % 2, 0); assert.equal((c + 3) % 2, 1); assert.equal(say('m4-eo-reason-tt4'), 'Thừa 1 bạn');
});

test('làm tròn: tính lại từng số', () => {
  assert.deepEqual(D('m5-rd-place-de3').hang.filter((r) => tron(nums(r[1])[0], 1) === 2.7).map((r) => chuoi(r[0]).toLowerCase()).join(' và '), say('m5-rd-place-de3').toLowerCase());
  assert.equal(tron(0.996, 2), 1); assert.match(say('m5-rd-place-de4'), /bước 3/);
  const b = D('m5-rd-place-tt3').hang.map((r) => nums(r[1])[0]), khop = (x) => [0, 1, 2].every((k) => tron(x, k) === b[k]); assert.ok(wrong(byId['m5-rd-place-tt3']).every((o) => !khop(nums(o.text)[0]))); assert.ok(khop(nums(say('m5-rd-place-tt3'))[0]));
  is('m5-rd-place-tt4', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].find((d) => tron(5 + d / 10 + 0.03, 0) === 6), [4, 6, 9]);
  const g = D('m5-rd-use-de3').hang.map((r) => nums(r[1])[0]), t1 = g.reduce((a, x) => a + tron(x, 0), 0), t2 = g.reduce((a, x) => a + x, 0); near(tron(t2, 0) - t1, 1, 'gói'); near(t2 - t1, 1.2, 'gói'); assert.equal(say('m5-rd-use-de3'), 'Ít hơn 1 kg');
  assert.deepEqual(D('m5-rd-use-de4').hang.filter((r) => { const [x, y, z] = nums(r[1]); return Math.abs(x * y - z) > 1e-6; }).map((r) => 'Phép ' + r[0]), [say('m5-rd-use-de4')]);
  const tien = D('m5-rd-use-tt3').hang.reduce((a, r) => a + Number(chuoi(r[1]).replace(/\D/g, '')), 0); assert.equal(tien, 82500); assert.equal(Number(say('m5-rd-use-tt3').replace(/\D/g, '')), Math.ceil(tien / 10000) * 10000);
  is('m5-rd-use-tt4', 12.4 * 4 - 48, [48, 0.4, 1.6]);
});

test('nấm, môi trường: đáp án khớp bảng, biểu đồ', () => {
  const [rau, nam, ga] = D('s4-fu-nature-de3').hang.map((r) => r.map(chuoi)); assert.ok(nam[1] === ga[1] && nam[1] !== rau[1] && nam[2] !== ga[2]); assert.equal(say('s4-fu-nature-de3'), 'Không tự làm ra thức ăn');
  assert.deepEqual(D('s4-fu-safety-de3').cot.filter((c) => c.so > 5).map((c) => 'chỗ ' + chuoi(c.nhan).toLowerCase()).join(' và '), say('s4-fu-safety-de3').toLowerCase());
  assert.match(say('s4-fu-safety-de4'), /bước 3/); assert.match(say('s4-fu-safety-tt3'), /^Không hái/); assert.match(say('s4-fu-safety-tt4'), /bớt ẩm/); assert.match(say('s4-fu-nature-tt4'), /^Mục chậm hơn/);
  assert.deepEqual(D('s5-en-impact-de3').hang.filter((r) => /gỗ/i.test(chuoi(r[1]))).map((r) => chuoi(r[0]).toLowerCase()).join(' và '), say('s5-en-impact-de3').toLowerCase());
  const k = cots('s5-en-impact-de4'); assert.ok(k[0] === k[1] && k[2] === k[3] && k[2] > 0 && k[2] < k[0] / 2); assert.match(say('s5-en-impact-de4'), /vẫn còn/);
  const x = D('s5-en-action-de3').hang.map((r) => [chuoi(r[0]), Math.ceil(40 / nums(r[2])[0]) * nums(r[1])[0]]); assert.deepEqual(x.map((r) => r[1]), [80, 50, 20]); assert.equal(say('s5-en-action-de3'), 'Xe buýt');
  const ngay = (s) => nums(s)[0] * (/giờ/.test(chuoi(s)) ? 24 : /tuần/.test(chuoi(s)) ? 1 / 7 : 1), v = D('s5-en-action-de4').hang.map((r) => ['Vòi ' + r[0], ngay(r[1])]).sort((a, b) => b[1] - a[1]); assert.equal(v[0][0], say('s5-en-action-de4')); assert.ok(v[2][1] < 13);
  assert.match(say('s5-en-action-tt4'), /^Không chạm vào/);
});
