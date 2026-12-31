/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 7 (drills/toan4-bai-moi-7.js, toan5-bai-moi-7.js, khoahoc4-bai-moi-5.js, khoahoc5-bai-moi-6.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-7', 'toan5-bai-moi-7', 'khoahoc4-bai-moi-5', 'khoahoc5-bai-moi-6'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi7Drills, KL.toan5BaiMoi7Drills, KL.khoahoc4BaiMoi5Drills, KL.khoahoc5BaiMoi6Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-cf|m5-rd|s4-bm|s5-lc)-/.test(s.id));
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
const fr = (s) => { const [a, b] = (s.vi || s).match(/(\d+)\/(\d+)/).slice(1).map(Number); return { a, b, v: a / b }; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

test('phân số: rút gọn, so sánh lại từ đề và bảng', () => {
  const to = Object.fromEntries(D('m4-cf-equal-de1').hang.map((h) => [h[0].vi || h[0], h[1] / h[2]]));
  assert.deepEqual(txt('m4-cf-equal-de1').map((x) => { const [a, b] = x.split(' và '); assert.ok(a in to && b in to, x); return Math.abs(to[a] - to[b]) < 1e-9; }), [true, false, false, false]);
  const simplest = (id, v) => assert.deepEqual(txt(id).map((x) => { const f = fr(x); return Math.abs(f.v - v) < 1e-9 && gcd(f.a, f.b) === 1; }), [true, false, false, false], id);
  const [ca, an] = P('m4-cf-equal-tt1'); assert.deepEqual([ca, an], [12, 9]); simplest('m4-cf-equal-tt1', an / ca);
  const o = D('m4-cf-equal-de2').o; assert.match(o[0].vi, /18 : 6 = 3/); assert.match(o[1].vi, /24 : 6 = 4/); near(18 / 24, 3 / 4, 'rút gọn'); assert.match(say('m4-cf-equal-de2'), /Đúng/);
  const bi = D('m4-cf-equal-tt2').hang.map((h) => nums(h[1])[0]); simplest('m4-cf-equal-tt2', bi[0] / bi.reduce((x, y) => x + y));
  const chay = D('m4-cf-compare-de1').hang.map((h) => [h[0].vi, fr(h[1]).v]).sort((x, y) => y[1] - x[1]); assert.ok(chay[0][1] > 1 && chay[1][1] < 1); assert.equal(say('m4-cf-compare-de1'), chay[0][0]);
  assert.deepEqual(txt('m4-cf-compare-tt1').map((x) => { const n = nums(x)[0]; return n >= 5 && 5 / n > 5 / 8; }), [true, false, false, false]);
  assert.deepEqual(txt('m4-cf-compare-de2').map((x) => fr(x).v > 0.5), [true, false, false, false]);
  const [cam, quyt] = D('m4-cf-compare-tt2').hang.map((h) => fr(h[1]).v); assert.ok(quyt < cam && quyt + 1 / 4 > cam); assert.match(say('m4-cf-compare-tt2'), /quýt/);
});

/** Làm tròn nửa lên, tính bằng số nguyên phần nghìn. */
const tron = (x, k) => Math.floor((Math.round(x * 1000) + 500 / 10 ** k) / (1000 / 10 ** k)) / 10 ** k;
test('làm tròn: tính lại từ thước, bảng, sơ đồ', () => {
  const h = D('m5-rd-place-de1'), dai = h.den - h.tu; is('m5-rd-place-de1', tron(dai, 0), [tron(h.den, 0), Math.floor(dai), 6]);
  const tui = D('m5-rd-place-tt1').hang.filter((r) => tron(nums(r[1])[0], 2) === 3); assert.equal(tui.length, 1); assert.equal(say('m5-rd-place-tt1'), 'Túi ' + tui[0][0].vi.toLowerCase());
  assert.equal(tron(4.648, 1), 4.6); assert.equal(tron(4.648, 2), 4.65); assert.equal(tron(4.65, 1), 4.7); assert.match(say('m5-rd-place-de2'), /bước 1/);
  const [c, t0, b] = P('m5-rd-place-tt2'); assert.equal(tron(c, 1), t0); is('m5-rd-place-tt2', tron(c - b, 1), [t0, c - b, tron(c - b, 0)]);
  D('m5-rd-use-de1').hang.forEach((r) => assert.equal(nums(r[1])[0], 18.4)); assert.equal(tron(18.36, 1), 18.4); assert.equal(tron(18.44, 1), 18.4); assert.equal(tron(18.49, 1), 18.5); assert.match(say('m5-rd-use-de1'), /có thể/);
  const [cam, binh] = P('m5-rd-use-tt1'); is('m5-rd-use-tt1', Math.ceil(cam / binh), [tron(cam / binh, 0), cam / binh, 9]);
  assert.equal(Math.floor(P('m5-rd-use-de2')[0]), 6); assert.equal(say('m5-rd-use-de2'), 'Chỉ việc B');
  const dau = nums(D('m5-rd-use-tt2').hang[0][1])[0], them = P('m5-rd-use-tt2')[1]; near(them, 0.3, 'thêm'); assert.equal(Math.floor(dau + them) - Math.floor(dau), 1); assert.match(say('m5-rd-use-tt2'), /^Thêm 1 /);
});

test('bữa ăn, vòng đời: đáp án khớp bảng, sơ đồ, biểu đồ', () => {
  const mon = D('s4-bm-groups-de1').hang.map((h) => h[1].vi).join(' '); assert.doesNotMatch(mon, /rau|canh|quả/i); assert.match(say('s4-bm-groups-de1'), /Vi-ta-min/); assert.match(say('s4-bm-groups-tt1'), /^Lạc/);
  const cot = D('s4-bm-groups-de2').cot; assert.equal([...cot].sort((a, b) => a.so - b.so)[0].nhan.vi, 'Rau quả'); assert.match(say('s4-bm-groups-de2'), /Rau xanh/);
  assert.match(row('s4-bm-groups-tt2', 3)[1].vi, /Bỏ hẳn/); assert.match(say('s4-bm-groups-tt2'), /vi-ta-min/);
  D('s4-bm-plan-de1').hang.forEach((h) => assert.equal(h[2].vi, 'Không')); assert.match(say('s4-bm-plan-de1'), /một ngày sang đậu phụ/); assert.match(say('s4-bm-plan-tt1'), /người lớn.*thịt gà/);
  const [loc, tra, ngot] = D('s4-bm-plan-de2').hang.map((h) => h.soHinh); is('s4-bm-plan-de2', (ngot - loc) * 7, [ngot, tra * 7, (ngot - tra) * 7]); assert.match(say('s4-bm-plan-tt2'), /^Bớt muối, vẫn đủ/);
  const loai = D('s5-lc-order-de1').hang.filter((h) => h[1].vi === 'Có' && h[2].vi === 'Không').map((h) => h[0].vi.toLowerCase()); assert.equal(say('s5-lc-order-de1').toLowerCase(), loai.join(' và '));
  assert.equal(D('s5-lc-order-tt1').o[2].vi, '?'); assert.match(say('s5-lc-order-tt1'), /Cây con/);
  const o = D('s5-lc-order-de2').o.map((x) => ['Trứng', 'Nòng nọc', 'Ếch con', 'Ếch lớn'].findIndex((g) => x.vi.includes(g))); [o[1], o[2]] = [o[2], o[1]]; assert.deepEqual(o, [0, 1, 2, 3]); assert.match(say('s5-lc-order-de2'), /ô 2 và ô 3/);
  assert.match(say('s5-lc-order-tt2'), /Cùng một/); const nuoc = D('s5-lc-use-de1').hang.filter((h) => /nước/.test(h[1].vi) && /bờ/.test(h[2].vi)); assert.deepEqual(nuoc.map((h) => h[0].vi), [say('s5-lc-use-de1')]);
  assert.match(say('s5-lc-use-tt1'), /ổ trứng/); assert.match(say('s5-lc-use-de2'), /Chưa có hạt/);
  const can = P('s5-lc-use-tt2')[0], [truoc, nay] = D('s5-lc-use-tt2').hang.map((h) => nums(h[1])[0]); assert.ok(truoc > can && nay < can); assert.match(say('s5-lc-use-tt2'), /Không con nào/);
});
