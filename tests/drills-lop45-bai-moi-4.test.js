/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 6 (drills/toan4-bai-moi-6.js, toan5-bai-moi-6.js, khoahoc5-bai-moi-5.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-6', 'toan5-bai-moi-6', 'khoahoc5-bai-moi-5'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi6Drills, KL.toan5BaiMoi6Drills, KL.khoahoc5BaiMoi5Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-eo|m5-md|s5-en|s5-fu)-/.test(s.id));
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

test('câu có hình thì đề nhắc tới hình, câu không hình thì không nhắc', () => {
  QS.forEach((q) => assert.equal(!!q.figure, /[Bb]ảng (ghi|này|cho)|trong bảng|[Ss]ơ đồ|[Ll]ưới|[Bb]iểu đồ|trong hình/.test(q.prompt.vi), q.id));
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
const odd = (n) => n % 2 === 1;

test('chẵn, lẻ: thử lại mọi số', () => {
  const ke = D('m4-eo-identify-de1').hang.filter((h) => h.slice(1).some((x) => !odd(nums(x)[0]))); assert.equal(ke.length, 1); assert.equal(ke[0][0].vi, say('m4-eo-identify-de1'));
  const flip = (n) => +String(n).split('').reverse().join(''); assert.deepEqual(txt('m4-eo-identify-tt1').map((x) => !odd(+x) && odd(flip(x))), [true, false, false, false]);
  const the = D('m4-eo-identify-de2').hang.map((h) => +h[1]), all = [];
  (function go(a, rest) { if (!rest.length) { all.push(a); return; } rest.forEach((x, i) => go(a.concat(x), rest.filter((_, j) => j !== i))); })([], the);
  assert.equal(nums(say('m4-eo-identify-de2'))[0], Math.min(...all.filter((a) => a[0] && odd(a[3])).map((a) => +a.join(''))));
  const [a, b, , , c] = P('m4-eo-identify-tt2'), chan = (x, y) => { let k = 0; for (let i = x; i <= y; i++) if (!odd(i)) k++; return k; }; assert.equal(c, 33); is('m4-eo-identify-tt2', chan(a, c), [chan(a, b), chan(a, c) + 1, chan(a, b) + 3]);
  const vo = D('m4-eo-reason-de1').cot.map((x) => x.so); assert.ok(vo.every(odd)); assert.equal(vo.reduce((x, y) => x + y) % 2, nums(say('m4-eo-reason-de1'))[0]);
  const [s1, s2, ban] = P('m4-eo-reason-tt1'); assert.ok(odd(s1 + s2 - ban)); assert.match(say('m4-eo-reason-tt1'), /thừa 1/);
  assert.equal(130 % 2, 0); assert.match(D('m4-eo-reason-de2').o[0].vi, /130.*lẻ/); assert.match(say('m4-eo-reason-de2'), /bước 1/); assert.ok(odd(130 + 245 + 118));
  assert.deepEqual(P('m4-eo-reason-tt2'), [35]); assert.match(say('m4-eo-reason-tt2'), /chẵn.*lẻ/);
});

test('số đo thập phân: đổi lại từ đề, thước, bảng, sơ đồ', () => {
  const h = D('m5-md-convert-de1'), cm = h.den - h.tu; is('m5-md-convert-de1', cm / 10, [cm, h.den / 10, cm / 100]);
  const [tan, kg] = P('m5-md-convert-tt1'); is('m5-md-convert-tt1', tan + kg / 1000, [tan + kg / 100, tan + kg / 10000, tan * 10 + kg / 100]);
  const [km, m] = P('m5-md-convert-de2'); assert.deepEqual([km, m], [6, 85]); assert.notEqual(nums(D('m5-md-convert-de2').o[1])[1], m / 1000); assert.match(say('m5-md-convert-de2'), /bước 2/);
  const [l, ml] = P('m5-md-convert-tt2'); is('m5-md-convert-tt2', l + ml / 1000, [l + ml / 10000, l + ml, l + ml / 100]);
  const met = (x) => nums(x)[0] * (/km/.test(x.vi) ? 1000 : 1), [A, B] = D('m5-md-apply-de1').duong.map((d) => d.chang.reduce((a, x) => a + met(x), 0)); assert.ok(A < B); assert.match(say('m5-md-apply-de1'), /^Đường A/); assert.equal(nums(say('m5-md-apply-de1'))[0], B - A);
  const [suc, co] = P('m5-md-apply-tt1'); assert.deepEqual(txt('m5-md-apply-tt1').map((x) => co + nums(x)[0] * (/tấn/.test(x) ? 1000 : 1) <= suc * 1000), [true, false, false, false]);
  const [go, thua, n] = D('m5-md-apply-de2').hang.map((x) => nums(x[1])[0]); is('m5-md-apply-de2', (go * 100 - thua) / n, [go * 100 - thua, (go * 100 + thua) / n, go * 100 / n]);
  const [hang, vo] = D('m5-md-apply-tt2').hang.map((x) => nums(x[1])[0]), tui = P('m5-md-apply-tt2')[0] / 1000; is('m5-md-apply-tt2', hang + tui, [hang + tui * 10, hang + vo / 1000, hang + tui / 10]);
});

test('môi trường, chất đốt: đáp án khớp bảng, sơ đồ, biểu đồ', () => {
  const ca = D('s5-en-impact-de1').hang.map((h) => +h[1]); assert.ok(ca[1] < ca[2] && ca[2] < ca[0]); assert.match(say('s5-en-impact-de1'), /có thể/);
  assert.equal(D('s5-en-impact-de2').o[1].vi, '?'); assert.match(say('s5-en-impact-de2'), /cuốn/); assert.match(say('s5-en-impact-tt1'), /Tảo/); assert.match(say('s5-en-impact-tt2'), /khó ngấm/);
  const T = D('s5-en-action-de1'), [vai, lai, moi] = T.hang.map((x) => x.soHinh); is('s5-en-action-de1', (moi - vai) * T.moiHinh, [moi - vai, (moi - lai) * T.moiHinh, (moi + vai) * T.moiHinh]);
  assert.match(say('s5-en-action-tt1'), /xa ra.*người lớn/); assert.match(row('s5-en-action-de2', 0)[1].vi, /Tặng/); assert.equal(say('s5-en-action-de2'), 'Cách 1'); assert.match(say('s5-en-action-tt2'), /bình cũ/);
  const the = { 'Dầu hoả': ['Lỏng', 'Lòng đất'], 'Khí sinh học': ['Khí', 'Ủ chất thải'], 'Củi': ['Rắn', 'Cây'], 'Than đá': ['Rắn', 'Lòng đất'] }, bang = D('s5-fu-types-de1').hang.map((h) => [h[1].vi, h[2].vi]);
  assert.deepEqual(txt('s5-fu-types-de1').map((x) => x.split(', ').every((c, i) => the[c[0].toUpperCase() + c.slice(1)].join() === bang[i].join())), [true, false, false, false]);
  assert.match(D('s5-fu-types-de2').o[2].vi, /mỏ/); assert.match(say('s5-fu-types-de2'), /bước 3/); assert.match(say('s5-fu-types-tt1'), /^Cháy/); assert.match(say('s5-fu-types-tt2'), /ít không khí/);
  const c = D('s5-fu-save-de1').hang.map((h) => [h[1].vi, h[2].vi]), khac = (i, j) => c[i][0] === c[j][0] && c[i][1] !== c[j][1]; assert.deepEqual([khac(0, 2), khac(0, 1), khac(1, 2)], [true, false, false]); assert.equal(say('s5-fu-save-de1'), 'Cách 1 và Cách 3');
  const p = D('s5-fu-save-de2').cot.map((x) => x.so), sum = p.reduce((a, b) => a + b), max = Math.max(...p); is('s5-fu-save-de2', sum - max, [max, sum, 5]);
  assert.match(say('s5-fu-save-tt1'), /ít nhiệt hơn/); assert.match(say('s5-fu-save-tt2'), /^Mau sôi/);
});
