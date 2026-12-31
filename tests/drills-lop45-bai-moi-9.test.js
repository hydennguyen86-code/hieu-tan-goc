/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 11 (drills/toan4-bai-moi-11.js, toan5-bai-moi-11.js, khoahoc4-bai-moi-8.js, khoahoc5-bai-moi-8.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-11', 'toan5-bai-moi-11', 'khoahoc4-bai-moi-8', 'khoahoc5-bai-moi-8'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi11Drills, KL.toan5BaiMoi11Drills, KL.khoahoc4BaiMoi8Drills, KL.khoahoc5BaiMoi8Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-pl|m5-do|s4-kh|s5-ce)-/.test(s.id));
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


test('đường thẳng, hình bình hành: tính lại từ đề, bảng, đồng hồ', () => {
  const goc = (m) => { const a = Math.abs((m.gio % 12) * 30 + m.phut / 2 - m.phut * 6); return Math.min(a, 360 - a); };
  assert.deepEqual(D('m4-pl-lines-de3').mat.map((m) => goc(m) === 90), [true, false]); assert.match(say('m4-pl-lines-de3'), /đồng hồ A/);
  const cap = D('m4-pl-lines-de4').hang.map((h) => [chuoi(h[0]), h.slice(1).map((x) => nums(x)[0])]); cap.forEach(([, d]) => assert.equal(d[1] - d[0], d[2] - d[1])); assert.deepEqual(cap.filter(([, d]) => d[0] < d[2]).map((c) => c[0]), [say('m4-pl-lines-de4')]);
  assert.match(say('m4-pl-lines-tt3'), /Song song/); assert.match(say('m4-pl-lines-tt4'), /Vẫn vuông góc/);
  const bo = D('m4-pl-quads-de3').hang.map((h) => [chuoi(h[0]), nums(h[1]).sort((a, b) => a - b)]).filter(([, q]) => q[0] === q[1] && q[2] === q[3] && q[0] !== q[2]); assert.deepEqual(bo.map((b) => b[0]), [say('m4-pl-quads-de3')]);
  is('m4-pl-quads-de4', (8 * 4 - 11 * 2) / 2, [8, 8 * 4 - 11 * 2, 8 * 4 - 11]);
  is('m4-pl-quads-tt3', (4 * 2 - 2) * 6, [4 * 2 * 6, (4 * 2 - 1) * 6, 4 * 6]); assert.match(say('m4-pl-quads-tt4'), /Hình thoi không có góc vuông/);
});

test('số thập phân: tính lại từ đề, bảng, sơ đồ', () => {
  const dau = D('m5-do-addsub-de3').hang.map((h) => [chuoi(h[0]), nums(h[1])[0]]), dung = []; dau.forEach((a, i) => dau.slice(i + 1).forEach((b) => { if (Math.abs(a[1] + b[1] - 3) < 1e-9) dung.push(a[0].toLowerCase() + ' và ' + b[0].toLowerCase()); else assert.ok(a[1] + b[1] > 3); })); assert.deepEqual(dung, [say('m5-do-addsub-de3').toLowerCase()]);
  assert.deepEqual(D('m5-do-addsub-de4').o.map((o) => nums(o)[nums(o).length - 1]), [4.7, 135, 6.135]); near(4.7 + 2.65, 7.35, 'Minh'); assert.match(say('m5-do-addsub-de4'), /bước 3/);
  const b = D('m5-do-addsub-tt3').hang.map((h) => nums(h[1])[0]); is('m5-do-addsub-tt3', b[3] - b[0] - b[1], [b[0] + b[1], b[3] - b[0], b[3] - b[0] - 0.16]);
  is('m5-do-addsub-tt4', 2.2 - (1.45 - 0.3), [0.75 - 0.3, 1.45 - 0.3, 0.75 + 0.03]);
  const sai = D('m5-do-muldiv-de3').hang.filter((h) => { const [x, y, z] = nums(h[1]); return Math.abs(x * y - z) > 1e-9; }); assert.deepEqual(sai.map((h) => 'Phép nhân ' + chuoi(h[0])), [say('m5-do-muldiv-de3')]);
  { const [x, , z] = nums(sai[0][1]), g = nums(byId['m5-do-muldiv-de3'].explain); assert.ok(g.includes(x) && g.includes(z), 'lời giải nói đúng số trong bảng'); }
  near((2.55 - 0.45) / 3, 0.7, 'Lan'); near(0.7 * 3 + 0.45, 2.55, 'thử'); assert.match(say('m5-do-muldiv-de4'), /Đúng/);
  const [n, l] = D('m5-do-muldiv-tt3').hang.map((h) => nums(h[2])[0] / nums(h[1])[0]); assert.ok(l < n); near(nums(say('m5-do-muldiv-tt3'))[0], n - l, 'hũ'); assert.match(say('m5-do-muldiv-tt3'), /Hộp lớn/);
  is('m5-do-muldiv-tt4', 16 * 1.25 / 2, [16 * 1.25, 8 * 1.25 / 2, 8 * 1.25 + 8]);
});

test('giữ nhiệt: đáp án khớp bảng, nhiệt kế', () => {
  const coc = D('s4-kh-conduct-de3').cot.slice().sort((a, b) => a.do - b.do); assert.ok(coc.every((c) => c.do < 50)); assert.equal(say('s4-kh-conduct-de3'), coc[0].nhan.vi);
  const th = D('s4-kh-conduct-de4').hang; assert.notEqual(nums(th[0][2])[0], nums(th[1][2])[0]); assert.match(say('s4-kh-conduct-de4'), /dài bằng nhau/); assert.match(say('s4-kh-conduct-tt3'), /ra ngoài nhanh/); assert.match(say('s4-kh-conduct-tt4'), /nhanh hơn/);
  const vo = D('s4-kh-insulate-de3').hang.map((h) => [chuoi(h[0]), h.slice(1).map((x) => nums(x)[0])]); vo.forEach(([, d]) => assert.ok(d[0] < d[1] && d[1] < d[2] && d[2] < 28 && d[1] - d[0] >= d[2] - d[1])); assert.ok(vo[0][1][2] < vo[1][1][2]); assert.match(say('s4-kh-insulate-de3'), /^Vỏ A/);
  assert.match(say('s4-kh-insulate-de4'), /bước 2/); assert.match(say('s4-kh-insulate-tt3'), /cả ra lẫn vào/); assert.deepEqual(nums(say('s4-kh-insulate-tt4')), [D('s4-kh-insulate-tt4').cot[0].do]);
});

test('nắng, gió, nước chảy: đáp án khớp bảng, biểu đồ', () => {
  const thang = D('s5-ce-uses-de3').hang.filter((h) => /Nước ấm|Xay thóc/.test(h[2].vi)).map((h) => h[0].vi.toLowerCase()); assert.equal(say('s5-ce-uses-de3').toLowerCase(), thang.join(' và '));
  assert.match(say('s5-ce-uses-de4'), /máy phát điện/); assert.match(say('s5-ce-uses-tt3'), /Thuyền dùng thẳng/); assert.match(say('s5-ce-uses-tt4'), /^Nắng sáng/);
  const h = D('s5-ce-limits-de3').hang.map((x) => x.soHinh); assert.equal(h[3], 0); assert.equal(nums(say('s5-ce-limits-de3'))[0], 4 - (h[1] - 4)); assert.match(say('s5-ce-limits-de3'), /^Thiếu/);
  const c = D('s5-ce-limits-de4').hang.map((x) => x.slice(1).map((y) => nums(y)[0])); assert.equal(c[0].reduce((a, b) => a + b), c[1].reduce((a, b) => a + b)); assert.deepEqual(c.map((x) => x.every((y) => y >= 5)), [false, true]); assert.match(say('s5-ce-limits-de4'), /^Cách 2/);
  assert.match(say('s5-ce-limits-tt3'), /^Giữa trưa/); assert.match(say('s5-ce-limits-tt4'), /^Tắt sớm/);
});
