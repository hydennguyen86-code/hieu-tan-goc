/* Bộ luyện cho bốn bài lớp 4, 5 mới, phần 1 (drills/toan4-, khoahoc4-, toan5-bai-moi-1.js): 8 kĩ năng × 4 câu, 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const M = ['toan4', 'khoahoc4', 'toan5'];
[...pathScripts(), ...M.map((m) => 'drills/' + m + '-bai-moi-1.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(M.flatMap((m) => KL[m + 'BaiMoi1Drills']));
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
/** Phân số trong chuỗi → [tử, mẫu]. */
const fr = (s) => [...(s.vi || s).matchAll(/(\d+)\/(\d+)/g)].map((m) => [+m[1], +m[2]]);
const val = ([a, b]) => a / b;
const frac = (id, ok, bad) => {
  near(val(fr(say(id))[0]), ok, id);
  assert.deepEqual(wrong(byId[id]).map((o) => fr(o.text.vi)[0].join('/')).sort(), [...bad].sort(), id);
  byId[id].options.forEach((o) => assert.deepEqual(fr(o.text.vi), fr(o.text.en), id));
};

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài, đủ hai thứ tiếng', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-af|s4-so|m5-ci|m5-vo)-/.test(s.id));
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

const PI = 3.14;
test('hình tròn: chu vi, bán kính, diện tích tính lại từ thước, bảng và đề', () => {
  const { tu, den } = D('m5-ci-round-de1'), d = den - tu; is('m5-ci-round-de1', d * PI, [den * PI, 2 * d * PI, d / 2 * PI]);
  const [C] = nums(byId['m5-ci-round-de2'].prompt); near(2 * nums(say('m5-ci-round-de2'))[0] * PI, C, 'quấn lại'); is('m5-ci-round-de2', 6, [12, 24, C / 2]);
  const [r, nối] = nums(byId['m5-ci-round-tt1'].prompt); is('m5-ci-round-tt1', 2 * r * PI + nối, [2 * r * PI, r * PI + nối, r * PI]);
  const [a, cũ, b] = nums(byId['m5-ci-round-tt2'].prompt); near(a * PI, cũ, 'vành cũ'); is('m5-ci-round-tt2', (b - a) * PI, [b - a, 2 * (b - a) * PI, b * PI]);
  const đĩa = D('m5-ci-area-de1').hang.map((h) => h.slice(1).map((c) => nums(c)[0])), S = (x) => x * x * PI; is('m5-ci-area-de1', S(đĩa[1][0]), [2 * đĩa[1][0] * PI, S(đĩa[1][1]), S(đĩa[0][0])]);
  const [ghế] = nums(byId['m5-ci-area-tt1'].prompt); is('m5-ci-area-tt1', S(ghế / 2), [ghế * PI, S(ghế), ghế / 2 * PI]);
  const [nhỏ, sn, lần, to] = nums(byId['m5-ci-area-tt2'].prompt); near(S(nhỏ), sn, 'cũ'); assert.equal(nhỏ * lần, to); is('m5-ci-area-tt2', S(to), [sn * lần, sn * lần * 2, 2 * to * PI]);
  const bước = D('m5-ci-area-de2').o.map((o) => nums(o)); assert.equal(bước[0][0] / 2, bước[0][2]); assert.equal(bước[0][2] ** 2, bước[1][2]); near(bước[1][2] * PI, bước[2][2], 'bước ba'); assert.match(say('m5-ci-area-de2'), /làm đúng/);
});

test('thể tích: đếm lớp khối, tìm chiều cao, đổi lít và xếp hộp', () => {
  const khay = D('m5-vo-count-de1').hang.map((h) => h.slice(1).map((c) => nums(c)[0])), V = khay.map((k) => k[0] * k[1] * k[2]); assert.deepEqual(V, [72, 75, 42]);
  is('m5-vo-count-de1', Math.max(...V) - Math.min(...V), [V[0] - V[2], 25 - 14, V[1] - V[0]]);
  const [e, dài, rộng] = nums(byId['m5-vo-count-de2'].prompt); is('m5-vo-count-de2', e ** 3 / (dài * rộng), [e, e ** 3 / dài, 3 * e - dài - rộng]);
  is('m5-vo-count-tt1', 4 * 4 * 3 - 5, [48, 53, 11]); is('m5-vo-count-tt2', 12 * 8 * 2, [96, 384, 22]);
  const cột = D('m5-vo-real-de1').cot.map((c) => c.so), tổng = cột.reduce((a, b) => a + b); is('m5-vo-real-de1', tổng, [tổng * 10, tổng * 1000, cột[0] + cột[1]]);
  const [a, b, c, A, B, C] = nums(byId['m5-vo-real-tt1'].prompt); is('m5-vo-real-tt1', (A / a) * (B / b) * (C / c), [A * B * C, (A / a) * (B / b), (A / a) * (B / b) * (C / 2)]);
  const [x, y, z, n0, , n1] = nums(byId['m5-vo-real-tt2'].prompt); assert.deepEqual([x, y, z, n0, n1], [10, 4, 5, 3, 4]); is('m5-vo-real-tt2', x * y * (n1 - n0), [x * y * n1, x * y * z, x + y]);
  const s = D('m5-vo-real-de2').o.map((o) => nums(o)); assert.notEqual(s[0][0] * 1000, s[0][1]); assert.equal(s[1][0] + s[1][1], s[1][2]); assert.match(say('m5-vo-real-de2'), /^Bước đầu sai/);
});

test('phân số: tính lại bằng số phần; đáp án sai là lỗi thật', () => {
  const vở = D('m4-af-same-de1').hang.map((h) => fr(h[1])[0]); frac('m4-af-same-de1', 1 - vở.reduce((a, f) => a + val(f), 0), ['9/11', '9/33', '4/11']);
  const đề = (id) => fr(byId[id].prompt).map(val);
  const [s, c] = đề('m4-af-same-tt1'); frac('m4-af-same-tt1', s + c, ['11/16', '1/8', '8/8']);
  const [cả, dán] = đề('m4-af-same-de2'); frac('m4-af-same-de2', cả - dán, ['15/12', '8/12', '1/12']);
  const r = đề('m4-af-same-tt2'); near(r[0] + r[1], r[2], 'lúc đầu'); near(r[3] + r[4] - 1, 1 / 9, 'phần dư'); assert.equal(say('m4-af-same-tt2'), 'Dài hơn 1 m, dư 1/9 m');
  const [cải, cà, hành] = D('m4-af-diff-de1').hang.map((h) => val(fr(h[1])[0])); frac('m4-af-diff-de1', cải + cà - hành, ['11/12', '5/12', '3/12']); near(cải + cà + hành, 11 / 12, 'cả ba loại');
  const [dầu, dùng] = đề('m4-af-diff-tt1'); frac('m4-af-diff-tt1', dầu - dùng, ['4/8', '7/8', '1/8']);
  const n = đề('m4-af-diff-tt2'); near(n[0] + n[1], n[2], 'lúc đầu'); frac('m4-af-diff-tt2', n[3] + n[4], ['6/10', '5/15', '10/10']);
  const b = D('m4-af-diff-de2').o.map((o) => fr(o).map(val)); near(b[0][0], b[0][1], 'bước đầu đúng'); assert.ok(Math.abs(b[1][0] + b[1][1] - b[1][2]) > 0.1, 'bước giữa sai'); near(b[2][0] - b[2][1], b[2][2], 'bước cuối tính theo bước giữa'); assert.match(say('m4-af-diff-de2'), /^Bước giữa sai/);
});

test('âm thanh: thứ tự to nhỏ, gần xa và cách nghe đọc lại từ bảng và biểu đồ', () => {
  const mức = { 'Rung rất ít': 1, 'Rung vừa': 2, 'Rung mạnh': 3 };
  assert.equal(say('s4-so-vibrate-de1'), D('s4-so-vibrate-de1').hang.sort((a, b) => mức[b[1].vi] - mức[a[1].vi]).map((h) => h[0].vi).join(', '));
  assert.equal(say('s4-so-vibrate-de2'), D('s4-so-vibrate-de2').hang.find((h) => /Dây cắm/.test(h[1].vi))[0].vi);
  const xa = D('s4-so-travel-de1').cot.sort((a, b) => a.so - b.so).map((c) => c.nhan.vi); assert.equal(say('s4-so-travel-de1'), xa[0] + ' nghe to nhất, ' + xa[3] + ' nghe nhỏ nhất');
  const tốt = D('s4-so-travel-de2').hang.filter((h) => h[1].vi === 'Nhỏ' && /nghỉ/.test(h[2].vi)); assert.equal(tốt.length, 1); assert.equal(say('s4-so-travel-de2'), 'Bạn ' + tốt[0][0].vi);
  assert.match(say('s4-so-vibrate-tt1'), /rung yếu dần/); assert.match(say('s4-so-vibrate-tt2'), /đang rung/); assert.match(say('s4-so-travel-tt1'), /tường, cửa và không khí/); assert.match(say('s4-so-travel-tt2'), /^Nhỏ đi/);
});
