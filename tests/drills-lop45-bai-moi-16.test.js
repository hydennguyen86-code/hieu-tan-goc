/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 18 (drills/toan4-bai-moi-18.js, toan5-bai-moi-18.js, khoahoc5-bai-moi-15.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-18', 'toan5-bai-moi-18', 'khoahoc5-bai-moi-15'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi18Drills, KL.toan5BaiMoi18Drills, KL.khoahoc5BaiMoi15Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-se|m5-ne|m5-sr|s5-ba)-/.test(s.id));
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
const tong = (a) => a.reduce((x, y) => x + y, 0);
/** Đổi "1 phút 9 giây", "66 giây", "2:30" ra giây. */
const giay = (h) => { const s = chuoi(h), c = /^(\d+):(\d+)$/.exec(s); return c ? 60 * c[1] + +c[2] : 60 * (/(\d+) phút/.exec(s) || [0, 0])[1] + +(/(\d+) giây/.exec(s) || [0, 0])[1]; };
test('giây: đổi và tính lại', () => {
  is('m4-se-convert-de3', 180 - tong(cots('m4-se-convert-de3')), [130, 50, 20]);
  assert.equal(((3 - 40 / 5 - 1 + 24) % 12) + 1, 7); is('m4-se-convert-de4', 7, [11, 8, 5]);
  txt('m4-se-convert-tt3').forEach((s, i) => assert.equal(giay(s) === 150, i === 0)); txt('m4-se-convert-tt4').forEach((s, i) => assert.equal(giay(s) === (45 - 10) * 4, i === 0));
  const t = D('m4-se-compare-de3').hang.map((r) => giay(r[1]) + giay(r[2])); is('m4-se-compare-de3', Math.max(...t) - Math.min(...t), [3, 16, 10]);
  const l = D('m4-se-compare-de4').hang.map((r) => [chuoi(r[0]), Math.abs(giay(r[1]) - 60)]).sort((a, b) => a[1] - b[1]); assert.equal(say('m4-se-compare-de4'), 'Bạn ' + l[0][0]); assert.ok(l[0][1] < l[1][1]);
  const [n, b, c] = D('m4-se-compare-tt3').hang.map((r) => giay(r[1])); assert.ok(b + c < n); is('m4-se-compare-tt3', n, [n + b + c, b + c, 150]);
  const h = D('m4-se-compare-tt4'); is('m4-se-compare-tt4', (h.hang[0].soHinh - h.hang[1].soHinh) * h.moiHinh * 4, [4, 1, 80]);
});

/** Gấp lưới ô: trả về pháp tuyến của từng ô, hoặc null nếu rời mảnh hay chồng mặt. */
const gap = (o) => {
  const am = (v) => v.map((x) => -x || 0), key = (r, c) => r + ',' + c, co = new Set(o.map(([r, c]) => key(r, c))), F = { [key(...o[0])]: [[0, 0, 1], [1, 0, 0], [0, 1, 0]] }, st = [o[0]];
  while (st.length) {
    const [r, c] = st.pop(), [n, R, X] = F[key(r, c)];
    [[0, 1, [R, am(n), X]], [0, -1, [am(R), n, X]], [1, 0, [X, R, am(n)]], [-1, 0, [am(X), R, n]]].forEach(([dr, dc, f]) => { const k = key(r + dr, c + dc); if (co.has(k) && !F[k]) { F[k] = f; st.push([r + dr, c + dc]); } });
  }
  const m = Object.fromEntries(Object.entries(F).map(([k, f]) => [k, f[0].join()]));
  return Object.keys(m).length === o.length && new Set(Object.values(m)).size === o.length ? m : null;
};
const oTo = (id) => D(id).dong.flatMap((d, i) => [...d].map((x, j) => x === '#' && [i + 1, j + 1]).filter(Boolean));
test('hình khai triển: gấp thử từng phương án bằng máy', () => {
  const A = oTo('m5-ne-cube-de3'); assert.equal(A.length, 5); txt('m5-ne-cube-de3').forEach((s, i) => assert.equal(!!gap([...A, nums(s)]), i === 0, s));
  const B = oTo('m5-ne-cube-tt3'); assert.equal(B.length, 7); txt('m5-ne-cube-tt3').forEach((s, i) => { const [r, c] = nums(s); assert.equal(!!gap(B.filter((o) => o[0] !== r || o[1] !== c)), i === 0, s); });
  const C = oTo('m5-ne-cube-tt4'), m = gap(C); assert.ok(m && C.length === 6); const day = m['2,2'].split(',').map((x) => -x || 0).join();
  txt('m5-ne-cube-tt4').forEach((s, i) => { const [r, c] = nums(s); assert.equal(m[r + ',' + c] === day, i === 0, s); if (!i) assert.ok(gap(C.filter((o) => o[0] !== r || o[1] !== c))); });
  assert.match(say('m5-ne-cube-de4'), /kề nhau/);
  const [v, b] = D('m5-ne-box-de3').hang; assert.deepEqual([v[1], b[1]], ['2', '4']); is('m5-ne-box-de3', nums(b[0]).find((x) => x !== nums(v[0])[0]), [6, 15, 36]);
  assert.deepEqual(D('m5-ne-box-de4').hang.filter((r) => !nums(r[1]).some((x) => nums(r[2]).includes(x))).map((r) => chuoi(r[0])), [say('m5-ne-box-de4')]);
  is('m5-ne-box-tt3', 8 * 3.14 + 1.5, [8 * 3.14, 8 + 1.5, 8 * 3.14 + 3]); near(31.4 / 3.14, 10, 'cũ'); near(15.7 / 3.14, 5, 'mới'); assert.match(say('m5-ne-box-tt4'), /^Cao gấp đôi.*một nửa$/);
});

test('tổng và tỉ số: tính lại', () => {
  const s = tong(cots('m5-sr-solve-de3')); is('m5-sr-solve-de3', s / 8 * 3, [s / 8 * 5, s * 3 / 5, s / 8]);
  is('m5-sr-solve-de4', (10 / 2 * 7 + 10) * 2, [45, 35, (70 + 10) * 2]);
  const [a, h, t] = D('m5-sr-solve-tt3').hang.map((r) => nums(r[1])); const p = (a[0] - h[0]) / tong(t); is('m5-sr-solve-tt3', p * t[1], [p * t[0], a[0] - h[0], p]);
  is('m5-sr-solve-tt4', 72 / 9 * 5 - 54 / 9 * 5, [18 / 2, 18 / 9 * 4, 72 / 9 * 5]);
  assert.deepEqual(D('m5-sr-reason-de3').hang.filter((r) => /Hơn/.test(chuoi(r[1]))).map((r) => 'Đề ' + r[0]), [say('m5-sr-reason-de3')]); D('m5-sr-reason-de3').hang.forEach((r) => { const [x, y] = nums(r[2]), n = nums(chuoi(r[1]))[0]; assert.equal(n % (/Hơn/.test(chuoi(r[1])) ? x - y : x + y), 0); });
  assert.equal(nums(say('m5-sr-reason-de4'))[0], 60 / 5 * 3 - 60 / 5 * 2); assert.ok(200 / 500 > 100 / 400); assert.match(say('m5-sr-reason-tt3'), /^Chua hơn.*2 : 5$/);
  const [x, y] = D('m5-sr-reason-tt4').hang.map((r) => nums(chuoi(r[1]))[0]); assert.equal(x + 4, y - 4); assert.equal(x / y, 2 / 3); assert.equal(say('m5-sr-reason-tt4'), 'Tổng giữ nguyên, tỉ số thành 1 : 1');
});

test('vi khuẩn: đáp án khớp bảng, sơ đồ, đồng hồ', () => {
  const am = (h) => chuoi(h).toLowerCase().split(', ');
  assert.deepEqual(D('s5-ba-roles-de3').hang.filter((r) => { const [a, b] = [am(r[1]), am(r[2])]; return a[0] !== b[0] && a[1] === b[1]; }).map((r) => 'Cặp ' + r[0]), [say('s5-ba-roles-de3')]);
  D('s5-ba-roles-de4').hang.forEach((r) => assert.equal(chuoi(r[3]) === 'Đặc', chuoi(r[1]) === 'Có' && chuoi(r[2]) === 'Ấm')); assert.match(say('s5-ba-roles-de4'), /^Cần cả/);
  assert.match(say('s5-ba-roles-tt3'), /ẩm nên vi khuẩn/); const o = D('s5-ba-roles-tt4').o.map((x) => nums(x)); assert.equal(o[1][1], o[0][0] * 2); assert.equal(o[2][1], o[1][1] * 2); is('s5-ba-roles-tt4', o[2][1] * 2, [600, 500, 300]);
  const { gio, phut } = D('s5-ba-hygiene-de3').mat[0]; assert.deepEqual(nums(say('s5-ba-hygiene-de3')), [gio + 1, phut]); assert.match(say('s5-ba-hygiene-de4'), /^Thái dưa, thái gà/); assert.match(say('s5-ba-hygiene-tt3'), /xà phòng/); assert.match(say('s5-ba-hygiene-tt4'), /vẫn lạnh/);
});
