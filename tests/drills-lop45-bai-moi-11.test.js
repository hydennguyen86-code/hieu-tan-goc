/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 13 (drills/toan4-bai-moi-13.js, toan5-bai-moi-13.js, khoahoc4-bai-moi-10.js, khoahoc5-bai-moi-10.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-13', 'toan5-bai-moi-13', 'khoahoc4-bai-moi-10', 'khoahoc5-bai-moi-10'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi13Drills, KL.toan5BaiMoi13Drills, KL.khoahoc4BaiMoi10Drills, KL.khoahoc5BaiMoi10Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-cf|m5-ta|s4-bx|s5-np)-/.test(s.id));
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


const cots = (id) => D(id).cot.map((c) => c.so);
const ps = (x) => { const m = (x.vi || x).match(/(\d+)\/(\d+)/); return m[1] / m[2]; };
const gon = (x) => { const m = (x.vi || x).match(/(\d+)\/(\d+)/), g = (a, b) => (b ? g(b, a % b) : a); return g(+m[1], +m[2]) === 1; };
test('phân số: tính lại từ lưới, bảng, đề', () => {
  const o = D('m4-cf-equal-de3').dong.join(''), to = (o.match(/#/g) || []).length; near(ps(say('m4-cf-equal-de3')), to / o.length, 'lưới'); assert.ok(gon(say('m4-cf-equal-de3')));
  const the = D('m4-cf-equal-de4').hang.map((h) => [chuoi(h[0]), ps(h[1])]); assert.deepEqual(the.filter((a) => the.filter((b) => Math.abs(a[1] - b[1]) < 1e-9).length === 1).map((a) => a[0]), [say('m4-cf-equal-de4')]);
  is('m4-cf-equal-tt3', 24 * 3 / 8, [3, 24 / 3, 24 - 9]);
  near(ps(say('m4-cf-equal-tt4')), 18 / 30, 'truyện'); assert.ok(gon(say('m4-cf-equal-tt4'))); assert.deepEqual(wrong(byId['m4-cf-equal-tt4']).map((x) => +ps(x.text).toFixed(3)).sort(), [12 / 30, 18 / 24, 24 / 30].map((x) => +x.toFixed(3)));
  assert.deepEqual(D('m4-cf-compare-de3').hang.filter((h) => ps(h[1]) > 1 / 2 && ps(h[1]) < 3 / 4).map((h) => chuoi(h[0])), [say('m4-cf-compare-de3')]);
  assert.ok(3 / 4 > 7 / 12); assert.match(say('m4-cf-compare-de4'), /bước 1/); assert.ok(1 - 9 / 10 < 1 - 7 / 8); assert.match(say('m4-cf-compare-tt3'), /bác Bình/);
  near(ps(say('m4-cf-compare-tt4')), 2 / 8, 'bánh'); assert.match(say('m4-cf-compare-tt4'), /ít hơn 1\/3/);
});

test('tam giác, hình thang: tính lại từ số đo', () => {
  const [[d1, c1], [d2]] = D('m5-ta-triangle-de3').hang.map((h) => h.map((x) => nums(x)[0])); is('m5-ta-triangle-de3', d1 * c1 / d2, [d1 * c1 / 2 / d2, c1 + (d1 - d2), d1 * c1 * 2 / d2]);
  near(42 * 2 / 14, 6, 'Thảo'); assert.match(say('m5-ta-triangle-de4'), /bước 2/); assert.ok(nums(byId['m5-ta-triangle-de4'].explain).includes(6));
  const [g, c] = D('m5-ta-triangle-tt3').hang.map((h) => nums(h[1])); is('m5-ta-triangle-tt3', g[0] * g[1] - c[0] * c[1] / 2, [g[0] * g[1] - c[0] * c[1], g[0] * g[1] + c[0] * c[1] / 2, c[0] * c[1] / 2]);
  is('m5-ta-triangle-tt4', 6 * 8 / 2, [12, 48, 18]);
  const [s, h, b] = D('m5-ta-trapezium-de3').hang.map((x) => nums(x[1])[0]); is('m5-ta-trapezium-de3', s * 2 / h - b, [s / h - b, s * 2 / h, s / h]);
  const [be, lon] = D('m5-ta-trapezium-de4').hang.map((x) => nums(x[1])[0]); is('m5-ta-trapezium-de4', lon / be, [lon - be, (lon + be) / be, 1]);
  const m = D('m5-ta-trapezium-tt3').hang.map((x) => nums(x[1])[0] * (/ cm/.test(chuoi(x[1])) ? 0.1 : 10)); is('m5-ta-trapezium-tt3', (m[0] + m[1]) * m[2] / 2, [(m[0] + m[1]) * m[2], (m[0] + m[1]) * m[2] / 2 * 10, m[0] * m[2] / 2]);
  is('m5-ta-trapezium-tt4', (8 + 8) * 5 / 2, [(8 + 10) * 5 / 2, (6 + 8) * 5 / 2, 16 * 5]); assert.equal((6 + 10) * 5 / 2, 40);
});

test('lấy vào, thải ra: đáp án khớp bảng, biểu đồ', () => {
  const v = D('s4-bx-diagram-de3').hang; assert.equal(v[0][2], '(1)'); assert.equal(v[1][1], '(2)'); assert.equal(say('s4-bx-diagram-de3'), '(1) Không, (2) Có');
  assert.deepEqual(D('s4-bx-diagram-de4').hang.filter((h) => /^(Nước|Khí ô-xi)$/.test(chuoi(h[1]))).map((h) => chuoi(h[0]).toLowerCase()).join(' và '), say('s4-bx-diagram-de4').toLowerCase());
  assert.match(say('s4-bx-diagram-tt3'), /rất ít/); assert.match(say('s4-bx-diagram-tt4'), /^Vẫn làm ra thức ăn/);
  const c = D('s4-bx-apply-de3').hang.map((h) => h.map(chuoi)), cap = []; c.forEach((a, i) => c.slice(i + 1).forEach((b) => { if (a[1] === b[1] && a[2] !== b[2]) cap.push((a[0] + ' và ' + b[0]).toLowerCase()); })); assert.deepEqual(cap, [say('s4-bx-apply-de3').toLowerCase()]);
  const o = cots('s4-bx-apply-de4'); assert.equal(Math.min(...o), o[0]); assert.equal(o.filter((x) => x === o[0]).length, 1); assert.match(say('s4-bx-apply-de4'), /cả rong và cá/); assert.match(say('s4-bx-apply-tt3'), /^Mở cửa/); assert.match(say('s4-bx-apply-tt4'), /thiếu chất khoáng/);
});

test('cây con: đáp án khớp bảng, biểu đồ', () => {
  assert.deepEqual(D('s5-np-seed-de3').hang.filter((h) => chuoi(h[1]) === 'Sống' && chuoi(h[2]) === 'Khô' && nums(h[3])[0] > 20).map((h) => chuoi(h[0])), [say('s5-np-seed-de3')]);
  assert.match(say('s5-np-seed-de4'), /Đúng/); const g = D('s5-np-seed-tt3').hang; is('s5-np-seed-tt3', +g[1][1] / +g[0][1] * +g[0][0], [60, 60 + (20 - 15), 60 - 15]); assert.match(say('s5-np-seed-tt4'), /Hết chất dự trữ/);
  const n = cots('s5-np-parts-de3'); assert.ok(n[0] > 20 && n[1] <= 20); assert.match(say('s5-np-parts-de3'), /^Giâm cành, vì kịp/);
  assert.deepEqual(D('s5-np-parts-de4').hang.filter((h) => +h[1] > 0 && chuoi(h[2]) === 'Tươi' && chuoi(h[3]) === 'Ẩm').map((h) => 'Đoạn ' + h[0]), [say('s5-np-parts-de4')]);
  assert.match(say('s5-np-parts-tt3'), /^Để bà cầm/); assert.match(say('s5-np-parts-tt4'), /héo dần/);
});
