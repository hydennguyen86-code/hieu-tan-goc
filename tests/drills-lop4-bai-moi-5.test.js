/* Bộ luyện cho bốn bài lớp 4 mới phần 5 (drills/toan4-bai-moi-5.js, khoahoc4-bai-moi-4.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-5', 'khoahoc4-bai-moi-4'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi5Drills, KL.khoahoc4BaiMoi4Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-ur|m4-sc|m4-au|s4-bx)-/.test(s.id));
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
  QS.forEach((q) => assert.equal(!!q.figure, /[Bb]ảng (ghi|này)|trong bảng|[Ss]ơ đồ|[Ll]ưới|[Bb]iểu đồ/.test(q.prompt.vi), q.id));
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
/** Giá trị của biểu thức viết bằng số, + − × và ngoặc. */
const val = (s) => { assert.match(s, /^[\d +−×()]+$/); return Function('return ' + s.replace(/(\d) (?=\d{3})/g, '$1').replace(/−/g, '-').replace(/×/g, '*'))(); };
const txt = (id) => [right(byId[id]), ...wrong(byId[id])].map((o) => o.text.vi);

test('rút về đơn vị: tính lại từ đề, bảng, biểu đồ', () => {
  const one = D('m4-ur-solve-de1').hang.map((h) => +nums(h[2])[0] / +h[1]); is('m4-ur-solve-de1', one[0] * 6, [one[0], one[1] * 6, one[2] * 6]);
  const [n, k, th, m] = P('m4-ur-solve-tt1'); assert.equal(th, 2); is('m4-ur-solve-tt1', m / (n / k), [n / k, m / (n / k * th), m - n]);
  const [c, l, c2] = P('m4-ur-solve-de2'); assert.deepEqual(D('m4-ur-solve-de2').o.map((o) => nums(o).pop()), [l / c, l + l / c]); assert.notEqual(l + l / c, l / c * c2); assert.match(say('m4-ur-solve-de2'), /bước 2/);
  const [t0, q0, q1] = D('m4-ur-solve-tt2').hang.map((h) => +h[1]), less = P('m4-ur-solve-tt2')[0], old = q1 / (q0 / t0), now = q1 / (q0 / t0 - less); is('m4-ur-solve-tt2', now - old, [now, old, t0]);
  const tray = D('m4-ur-reason-de1').cot.map((x) => x.so); assert.equal(new Set(tray).size, 3); assert.equal(tray.reduce((a, b) => a + b), 45); assert.match(say('m4-ur-reason-de1'), /^Không.*khác nhau/);
  assert.match(byId['m4-ur-reason-tt1'].prompt.vi, /chậm dần/); assert.match(say('m4-ur-reason-tt1'), /^Không.*ít dần/);
  assert.match(row('m4-ur-reason-de2', 0)[1].vi, /đồng giá/); assert.equal(say('m4-ur-reason-de2'), 'Tình huống A');
  const [a, p, on, off] = P('m4-ur-reason-tt2'); is('m4-ur-reason-tt2', p / a * (on - off), [p / a * on, p / a * (on - a), p / a * (on - off) - off]);
});

test('tính nhanh: tính giá trị mọi biểu thức, chỉ một đáp án đúng', () => {
  const leg = D('m4-sc-group-de1').duong[0].chang.map((x) => nums(x)[0]), sum = leg.reduce((a, b) => a + b); assert.equal(val(say('m4-sc-group-de1')), sum); assert.equal(sum, 1000);
  const round = (s) => s.match(/\([^)]*\)/g).every((x) => val(x) % 100 === 0);
  assert.ok(round(say('m4-sc-group-de1'))); txt('m4-sc-group-de1').slice(1).forEach((s) => assert.ok(!round(s) || val(s) !== sum, s));
  const f = P('m4-sc-group-tt1'), all = f.reduce((a, b) => a * b); assert.equal(val(say('m4-sc-group-tt1')), all); assert.ok(round(say('m4-sc-group-tt1'))); txt('m4-sc-group-tt1').slice(1).forEach((s) => assert.ok(val(s) !== all || !round(s), s));
  assert.equal(val('125 + 64 + 75 + 36'), 300); assert.equal(val(D('m4-sc-group-de2').o[0].vi), 300); assert.match(say('m4-sc-group-de2'), /^Đúng/);
  const [w, x, y, z, T, z2] = P('m4-sc-group-tt2'); assert.equal(w + x + y + z, T); assert.deepEqual(nums(say('m4-sc-group-tt2')), [z2 - z, T + z2 - z]);
  const g = D('m4-sc-split-de1').dong.join('').length; assert.equal(g, 44); assert.deepEqual(txt('m4-sc-split-de1').map((s) => val(s) === g), [true, false, false, false]);
  assert.deepEqual(txt('m4-sc-split-tt1').map((s) => val(s) === 9 * 17 + 17), [true, false, false, false]);
  assert.deepEqual(txt('m4-sc-split-de2').map((s) => val(s) === 6 * 99), [true, false, false, false]);
  const [h, c, add] = P('m4-sc-split-tt2'); assert.deepEqual([D('m4-sc-split-tt2').dong.length, D('m4-sc-split-tt2').dong[0].length], [h, c]);
  assert.deepEqual(txt('m4-sc-split-tt2').map(nums), [h * add, add, h + add, c * add].map((d) => [d, h * c + d]));
});

test('đơn vị diện tích: đổi lại từng số đo, xếp lại từng viên', () => {
  const unit = { 'mm²': 0.01, 'cm²': 1, 'dm²': 100 }, cm = (s) => [...(s.vi || s).matchAll(/(\d+(?: \d{3})*) (mm²|cm²|dm²)/g)].reduce((a, m) => a + +m[1].replace(/ /g, '') * unit[m[2]], 0);
  const A = D('m4-au-convert-de1').hang.map((r) => cm(r[1])); assert.equal(D('m4-au-convert-de1').hang[A.indexOf(Math.max(...A))][0].vi, say('m4-au-convert-de1')); assert.equal(new Set(A).size, 4);
  const [m, d] = P('m4-au-convert-tt1'); is('m4-au-convert-tt1', m * 100 + d, [m * 10 + d, m * 1000 + d, (m * 100 + d) * 10]);
  assert.equal(cm('6 dm² 8 cm²'), 608); assert.match(D('m4-au-convert-de2').o[0].vi, /= 60 cm²/); assert.match(say('m4-au-convert-de2'), /bước 1/);
  const s = D('m4-au-convert-tt2').dong.join('').length; assert.equal(s, 15); assert.deepEqual(nums(say('m4-au-convert-tt2')), [100, s * 100]);
  const L = nums(row('m4-au-tile-de1', 0)[1])[0] * 10, W = nums(row('m4-au-tile-de1', 0)[2])[0], e = P('m4-au-tile-de1')[0]; is('m4-au-tile-de1', (L / e) * (W / e), [L / e, L / 10 * W / (e * e), L * W / e]);
  const [l, r] = P('m4-au-tile-tt1'); assert.deepEqual(txt('m4-au-tile-tt1').map((x) => l % nums(x)[0] === 0 && r % nums(x)[0] === 0), [true, false, false, false]);
  const [n, a, b] = P('m4-au-tile-de2'); is('m4-au-tile-de2', n * a * a / b, [n * a / b, n / b, n * a]); assert.equal(b % a, 0);
  const [Y, X, N, t, hole] = P('m4-au-tile-tt2'); assert.equal(Y * 10 / t * (X * 10 / t), N); const cut = (hole * 10 / t) ** 2; is('m4-au-tile-tt2', N - cut, [N - 1, N - hole * 10 / t, cut]);
});

test('lấy vào, thải ra: đáp án đọc được từ bảng, sơ đồ', () => {
  const col = (id, i) => D(id).hang.map((h) => h[i].vi || h[i]);
  assert.deepEqual(col('s4-bx-diagram-de1', 0), ['Nước, khoáng', 'Các-bô-níc']); assert.match(say('s4-bx-diagram-de1'), /Nước.*khoáng.*các-bô-níc/);
  assert.ok(col('s4-bx-diagram-tt1', 1).includes('?')); assert.equal(say('s4-bx-diagram-tt1'), 'Khí các-bô-níc'); assert.match(say('s4-bx-diagram-de2'), /không có ánh sáng/);
  const flow = [1, 2].map((i) => col('s4-bx-diagram-tt2', i).reduce((a, s) => a + (nums(s)[0] || 0), 0)); assert.equal(flow[0], flow[1]); assert.equal(nums(say('s4-bx-diagram-tt2'))[0], P('s4-bx-diagram-tt2')[0]);
  assert.equal(row('s4-bx-apply-de1', 0)[1].vi, 'Khô ráo'); assert.match(say('s4-bx-apply-de1'), /lá/); assert.match(say('s4-bx-apply-tt1'), /không khí.*hô hấp/);
  const nh = D('s4-bx-apply-de2').cot.map((c) => c.so); assert.ok(nh[1] > nh[0]); assert.match(say('s4-bx-apply-de2'), /^Lấy thêm ô-xi, thải thêm các-bô-níc/); assert.match(say('s4-bx-apply-tt2'), /^Ít/);
});
