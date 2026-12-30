/* Bộ luyện cho bốn bài lớp 4, 5 mới (drills/toan4-, khoahoc4-bai-moi-2.js, toan5-bai-moi-3.js, khoahoc5-bai-moi-2.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-2', 'khoahoc4-bai-moi-2', 'toan5-bai-moi-3', 'khoahoc5-bai-moi-2'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi2Drills, KL.khoahoc4BaiMoi2Drills, KL.toan5BaiMoi3Drills, KL.khoahoc5BaiMoi2Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-pl|s4-li|m5-pi|s5-ba)-/.test(s.id));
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
test('song song, hình thoi: tính lại từ bảng và đề', () => {
  const deu = D('m4-pl-lines-de1').hang.filter((h) => nums(h[1])[0] === nums(h[2])[0]); assert.equal(deu.length, 1); assert.equal(say('m4-pl-lines-de1'), deu[0][0].vi);
  const [d, nâng] = P('m4-pl-lines-tt2'); assert.ok(d > 0 && nâng > 0); assert.match(say('m4-pl-lines-tt2'), /^Không còn song song/); assert.match(say('m4-pl-lines-de2'), /bước hai/); assert.match(say('m4-pl-lines-tt1'), /góc tờ giấy/);
  const hình = D('m4-pl-quads-de1').hang.map((h) => [h[0].vi, h[1].split('; ').map(Number), nums(h[2])[0]]);
  const thoi = hình.filter(([, c, n]) => new Set(c).size === 1 && n === 2); assert.equal(thoi.length, 1); assert.equal(say('m4-pl-quads-de1'), thoi[0][0]);
  hình.forEach(([ten, [a, b, c, e], n]) => {
    if (n === 2) assert.ok(a === c && b === e, ten);
    if (n === 0) assert.ok(a !== c && b !== e && a + b > c && c + e > b, ten);
    if (n === 1) { const có = [[a, c, b, e], [b, e, a, c]].some(([x, y, p, q]) => x !== y && Math.abs(x - y) < p + q && Math.abs(p - q) < Math.abs(x - y)); assert.ok(có, ten + ' phải dựng được hình thang'); }
  });
  const [dài, rộng] = P('m4-pl-quads-tt1'); is('m4-pl-quads-tt1', (dài + rộng) * 2, [dài + rộng, dài * 4, rộng * 4]);
  const [khung, cạnh] = P('m4-pl-quads-de2'); is('m4-pl-quads-de2', (khung - cạnh * 2) / 2, [khung - cạnh, khung - cạnh * 2, cạnh]);
  const [c, tổng, thêm] = P('m4-pl-quads-tt2'); assert.equal(tổng, c * 4); assert.equal(nums(say('m4-pl-quads-tt2'))[0], tổng + thêm * 2);
});

test('ánh sáng: đọc lại từ bảng', () => {
  const tự = D('s4-li-seeing-de1').hang.filter((h) => h[2].vi === 'Sáng'); assert.equal(tự.length, 1); assert.equal(say('s4-li-seeing-de1'), tự[0][0].vi);
  const nhạt = D('s4-li-shadows-de1').hang.filter((h) => /^Gần như không/.test(h[1].vi)); assert.equal(nhạt.length, 1); assert.equal(say('s4-li-shadows-de1'), nhạt[0][0].vi);
  assert.match(say('s4-li-seeing-tt2'), /^Không còn nhìn thấy/); assert.match(say('s4-li-shadows-de2'), /lùi ra xa/); assert.match(say('s4-li-shadows-tt1'), /hình tròn to hơn/); assert.match(say('s4-li-shadows-tt2'), /mờ nhạt/);
});

test('biểu đồ hình quạt tròn: tính lại từ bảng, cột và đề', () => {
  const bánh = D('m5-pi-read-de1').hang.slice(0, 3).map((h) => nums(h[1])[0]), có = bánh.reduce((a, b) => a + b); is('m5-pi-read-de1', 100 - có, [có, 15, bánh[0]]);
  const [, , a, , b] = P('m5-pi-read-tt1'); assert.ok(b > a && a % 2 === 0 && b % 2 === 0, a + ' ' + b); assert.match(say('m5-pi-read-tt1'), /^Lớp 5B có nhiều/);
  const đủ = D('m5-pi-read-de2').hang.filter((h) => h[1].split(', ').map(Number).reduce((x, y) => x + y) === 100); assert.equal(đủ.length, 1); assert.equal(say('m5-pi-read-de2'), đủ[0][0].vi);
  const [rau, đậu, cà, chuyển] = P('m5-pi-read-tt2'); assert.equal(rau + đậu + cà, 100); assert.equal(nums(say('m5-pi-read-tt2'))[0], cà + chuyển); assert.equal(cà + chuyển, đậu);
  const vở = D('m5-pi-calc-de1').cot.reduce((s, c) => s + c.so, 0), [ôli] = P('m5-pi-calc-de1'); is('m5-pi-calc-de1', vở * (100 - ôli) / 100, [vở * ôli / 100, 100 - ôli, vở / 2]);
  const [phần, bạn] = P('m5-pi-calc-tt1'); is('m5-pi-calc-tt1', bạn * 100 / phần, [bạn * 2, bạn + phần, bạn * 10]);
  const [hộp, , ph] = P('m5-pi-calc-de2'); assert.deepEqual(nums(D('m5-pi-calc-de2').o[2]), [hộp, 4, hộp * ph / 100]); assert.match(say('m5-pi-calc-de2'), /hoàn toàn đúng/);
  const [t1, p, cũ, t2] = P('m5-pi-calc-tt2'); assert.equal(t1 * p / 100, cũ); is('m5-pi-calc-tt2', (t2 - t1) * p / 100, [t2 - t1, t2 * p / 100, 0]);
});

test('vi khuẩn: đọc lại từ biểu đồ, bảng, đồng hồ; không nhắc số khẩn cấp', () => {
  const cốc = D('s5-ba-roles-de1').hang.map((h) => h.soHinh); assert.deepEqual([...cốc].sort((a, b) => a - b), cốc); assert.ok(cốc[0] > 0); assert.match(say('s5-ba-roles-de1'), /ấm/);
  const khó = D('s5-ba-roles-de2').hang.filter((h) => h[1].vi === 'Lạnh và khô'); assert.equal(khó.length, 1); assert.equal(say('s5-ba-roles-de2'), khó[0][0].vi);
  const món = D('s5-ba-hygiene-de1').hang.filter((h) => nums(h[1])[0] <= 2 && h[2].vi === 'Tủ lạnh'); assert.equal(món.length, 1); assert.equal(say('s5-ba-hygiene-de1'), món[0][0].vi);
  const giờ = D('s5-ba-hygiene-tt2').mat.map((m) => m.gio); assert.ok(giờ[1] + 12 - giờ[0] > 2); assert.match(say('s5-ba-hygiene-de2'), /bước một/);
  assert.doesNotMatch(JSON.stringify(QS), /\b11[345]\b/);
});
