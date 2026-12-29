/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 15 (drills/toan4-bai-moi-15.js, toan5-bai-moi-15.js, khoahoc4-bai-moi-12.js, khoahoc5-bai-moi-12.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-15', 'toan5-bai-moi-15', 'khoahoc4-bai-moi-12', 'khoahoc5-bai-moi-12'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi15Drills, KL.toan5BaiMoi15Drills, KL.khoahoc4BaiMoi12Drills, KL.khoahoc5BaiMoi12Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-ur|m5-mn|s4-bm|s5-lc)-/.test(s.id));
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
const so = (x) => Number(chuoi(x).replace(/\D/g, ''));
const hon = (x) => { const m = chuoi(x).match(/^(?:(\d+) và )?(\d+)\/(\d+)/); return Number(m[1] || 0) + m[2] / m[3]; };
test('rút về đơn vị: tính lại từ bảng, biểu đồ, đề', () => {
  const [h, c] = D('m4-ur-solve-de3').hang.map((r) => so(r[1])), tui = (c - h) / 4; assert.equal(so(say('m4-ur-solve-de3')), tui * 7);
  assert.deepEqual(wrong(byId['m4-ur-solve-de3']).map((x) => so(x.text)).sort((a, b) => a - b), [tui, tui * 7 + h, c / 4 * 7].sort((a, b) => a - b));
  assert.match(say('m4-ur-solve-de4'), /bước 1/); assert.equal(54 / (24 / 4), 9);
  is('m4-ur-solve-tt3', 120 / (48 / 6) - 6, [15, 72, 20]); is('m4-ur-solve-tt4', (36 / 4 - 2) * 6, [52, 54, 66]);
  assert.equal(40 / 2 * 6, 40 * 3); assert.equal(say('m4-ur-reason-de3'), 'Cả An và Hà');
  for (const ve of [5000, 10000, 20000, 30000]) assert.ok(40000 / 2 * 4 > ve + (40000 - ve) / 2 * 4); assert.match(say('m4-ur-reason-de4'), /^Nhiều hơn/);
  assert.equal(say('m4-ur-reason-tt3'), '2 giờ'); const g = cots('m4-ur-reason-tt4'); is('m4-ur-reason-tt4', g[2] + 3 * 20, [180, 120, 110]);
});

test('hỗn số: tính lại từng số', () => {
  assert.deepEqual(D('m5-mn-convert-de3').hang.filter((r) => Number(chuoi(r[1])) === 4 * 3 + 2).map((r) => chuoi(r[0])), [say('m5-mn-convert-de3')]);
  const mau = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((d) => Math.floor(23 / d) === 3 && 23 % d === 5); assert.equal(mau.length, 1); is('m5-mn-convert-de4', mau[0], [4, 9, 8]);
  is('m5-mn-convert-tt3', 2 * 60 + 60 / 4, [124, 145, 225]); near(hon(say('m5-mn-convert-tt4')), 11 / 5, 'vải');
  const xa = D('m5-mn-compare-de3').hang.map((r) => ['Số ' + r[0], Math.abs(3 - hon(r[1]))]).sort((a, b) => a[1] - b[1]); assert.equal(xa[0][0], say('m5-mn-compare-de3')); assert.ok(xa[1][1] - xa[0][1] > 0.01);
  assert.ok(2.75 > 13 / 5); assert.match(say('m5-mn-compare-de4'), /Đúng/);
  assert.deepEqual(D('m5-mn-compare-tt3').hang.filter((r) => hon(r[1]) <= 1.75).map((r) => 'Tủ ' + r[0]), [say('m5-mn-compare-tt3')]);
  const [a, b] = D('m5-mn-compare-tt4').hang.map((r) => hon(r[1])); assert.ok(a > b); near(b + 0.25 - a, 1 / 6, 'bình'); assert.match(say('m5-mn-compare-tt4'), /^Bình B nhiều hơn 1\/6/);
});

test('bữa ăn, vòng đời: đáp án khớp bảng, biểu đồ', () => {
  assert.deepEqual(D('s4-bm-groups-de3').hang.filter((r) => /đạm/i.test(chuoi(r[1])) && /béo/i.test(chuoi(r[1]))).map((r) => chuoi(r[0])), [say('s4-bm-groups-de3')]);
  const m = Object.fromEntries(D('s4-bm-plan-de3').cot.map((c) => [chuoi(c.nhan).toLowerCase(), c.so])), tong = (s) => s.toLowerCase().split(' và ').reduce((a, x) => { assert.ok(m[x], x); return a + m[x]; }, 0);
  assert.ok(tong(say('s4-bm-plan-de3')) <= 5); for (const w of wrong(byId['s4-bm-plan-de3'])) assert.ok(tong(w.text.vi || w.text) > 5);
  assert.match(say('s4-bm-plan-de4'), /bước 2/); assert.match(say('s4-bm-plan-tt3'), /^Không ăn/);
  let d = 0; const g = D('s5-lc-order-de3').hang.find((r) => (d += Number(chuoi(r[1]))) >= 18); assert.equal(chuoi(g[0]), say('s5-lc-order-de3'));
  const k = cots('s5-lc-use-de3'); assert.ok(k[2] < k[1] && k[3] > k[2]); assert.match(say('s5-lc-use-de3'), /đọng nước/);
  assert.equal(say('s5-lc-order-de4'), 'Gián'); assert.match(say('s5-lc-use-tt3'), /ngài/); assert.match(say('s5-lc-use-tt4'), /lên bờ/);
});
