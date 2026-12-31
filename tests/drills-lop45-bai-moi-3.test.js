/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 4 (drills/toan4-, toan5-bai-moi-4.js, khoahoc5-bai-moi-3.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-4', 'toan5-bai-moi-4', 'khoahoc5-bai-moi-3'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi4Drills, KL.toan5BaiMoi4Drills, KL.khoahoc5BaiMoi3Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-bc|m5-mn|s5-ns|s5-ce)-/.test(s.id));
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
const cột = (id) => D(id).cot.map((c) => c.so);
test('biểu đồ cột: tính lại từ dữ liệu cột và số trong đề', () => {
  QS.filter((q) => q.data && q.data.loai === 'cot').forEach((q) => q.data.cot.forEach((c) => assert.equal(c.so % q.data.vach, 0, q.id)));
  const v = (id) => D(id).vach;
  let c = cột('m4-bc-read-de1'); assert.deepEqual(nums(say('m4-bc-read-de1')), [c[1], c[2]]);
  const [vạch, a, b] = P('m4-bc-read-tt1'); assert.equal(b - a, vạch); is('m4-bc-read-tt1', (a + b) / 2, [a, b, a + 5]);
  is('m4-bc-read-de2', P('m4-bc-read-de2')[0] / v('m4-bc-read-de2'), [160 / 10, 4, Math.max(...cột('m4-bc-read-de2')) / 20]);
  c = cột('m4-bc-read-tt2')[2]; assert.deepEqual(nums(say('m4-bc-read-tt2')), [c / v('m4-bc-read-tt2'), c / P('m4-bc-read-tt2')[0]]);
  c = cột('m4-bc-compare-de1'); is('m4-bc-compare-de1', c[2] - c[0], [(c[2] - c[0]) / 50, c[2] + c[0], c[2] - c[1]]);
  assert.match(say('m4-bc-compare-tt1'), /nhiều thợ/); assert.match(say('m4-bc-compare-de2'), /^Sai từ bước đầu/);
  const [mỗi, x, y, z] = P('m4-bc-compare-de2'); assert.ok(byId['m4-bc-compare-de2'].explain.vi.includes('= ' + (x + y + z) * mỗi));
  c = cột('m4-bc-compare-tt2'); const mới = c.slice(); mới[2] += P('m4-bc-compare-tt2')[1]; const hiệu = (l) => Math.max(...l) - Math.min(...l);
  is('m4-bc-compare-tt2', hiệu(mới), [Math.max(...mới) - mới[2], hiệu(c), hiệu(c) + 20]);
});

/** "2 và 3/4" → 2,75; "23/6" → 23/6 */
const hs = (s) => { const m = String(s.vi || s).match(/(?:(\d+) và )?(\d+)\/(\d+)/); return (+m[1] || 0) + m[2] / m[3]; };
test('hỗn số: tính lại từ bảng và đề', () => {
  const o = (id) => [say(id), ...wrong(byId[id]).map((w) => w.text.vi)].map(hs);
  let r = o('m5-mn-convert-de1'); near(r[0], hs(D('m5-mn-convert-de1').hang[1][1]), 'de1'); assert.match(say('m5-mn-convert-de1'), /^3 và 5\/6/);
  assert.equal(wrong(byId['m5-mn-convert-de1']).filter((w) => Math.abs(hs(w.text.vi) - r[0]) < 1e-9).length, 1, 'chỉ 2 và 11/6 bằng giá trị nhưng chưa gom đủ');
  is('m5-mn-convert-tt1', 8 * hs(byId['m5-mn-convert-tt1'].prompt), [35, 15, 24]);
  assert.match(say('m5-mn-convert-de2'), /^Sai ở bước hai/); assert.match(byId['m5-mn-convert-de2'].explain.vi, /38\/9/); assert.equal(4 * 9 + 2, 38);
  r = o('m5-mn-convert-tt2'); near(r[0], hs(byId['m5-mn-convert-tt2'].prompt) - 2 / 5, 'tt2'); r.slice(1).forEach((x) => assert.ok(Math.abs(x - r[0]) > 1e-9));
  const nhảy = D('m5-mn-compare-de1').hang.map((h) => [h[0].vi || h[0], hs(h[1])]).sort((a, b) => b[1] - a[1]); assert.equal(say('m5-mn-compare-de1'), nhảy[0][0] + ' xa nhất, ' + nhảy[3][0] + ' gần nhất');
  near(o('m5-mn-compare-tt1')[0], 3 + 2 / 5, 'thước');
  r = o('m5-mn-compare-de2'); assert.deepEqual(r.map((x) => x > 2.5 && x < 2 + 5 / 6), [true, false, false, false]);
  const giỏ = D('m5-mn-compare-tt2').hang.map((h, i) => [h[0].vi, hs(h[1]) + (i === 1 ? 1 : 0)]).sort((a, b) => a[1] - b[1]); assert.equal(say('m5-mn-compare-tt2'), giỏ.map((g) => g[0]).join(', '));
});

test('chất mới, nắng gió nước: đọc lại từ bảng; đáp án khớp ý chính', () => {
  assert.match(say('s5-ns-distinguish-de1'), /^Đậu phụ/); assert.match(say('s5-ns-distinguish-de2'), /^Đúng hết/); assert.match(say('s5-ns-distinguish-tt1'), /^Chưa, muối chỉ tan/); assert.match(say('s5-ns-distinguish-tt2'), /thành chất mới/);
  assert.equal(say('s5-ns-protect-de1'), 'Kéo 1'); assert.match(say('s5-ns-protect-tt1'), /để khô rồi sơn lại/); assert.match(say('s5-ns-protect-de2'), /ngăn đồ vật tiếp xúc/); assert.match(say('s5-ns-protect-tt2'), /chỉ làm chậm/);
  const buổi = D('s5-ce-limits-de1').hang.map((h) => [h[0].vi, nums(h[1])[0] + nums(h[2])[0]]).sort((a, b) => b[1] - a[1]); assert.ok(buổi[0][1] > buổi[1][1]); assert.equal(say('s5-ce-limits-de1'), buổi[0][0]);
  assert.match(say('s5-ce-uses-de1'), /tua-bin/); assert.match(say('s5-ce-uses-tt1'), /không tạo điện/); assert.match(say('s5-ce-uses-de2'), /bình nước nóng mặt trời và một tấm pin/); assert.match(say('s5-ce-uses-tt2'), /ngừng tạo điện/);
  assert.match(say('s5-ce-limits-tt1'), /^Vẫn có điện/); assert.match(say('s5-ce-limits-de2'), /cần tắt/); { const [, làm, cần] = P('s5-ce-limits-tt2'); assert.equal(nums(say('s5-ce-limits-tt2'))[0], cần - làm); }
});
