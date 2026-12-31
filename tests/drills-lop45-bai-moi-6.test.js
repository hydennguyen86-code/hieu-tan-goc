/* Bộ luyện cho bốn bài lớp 4, 5 mới phần 8 (drills/toan4-bai-moi-8.js, toan5-bai-moi-8.js, khoahoc4-bai-moi-6.js): 8 kĩ năng × 4 câu thêm (de3, de4, tt3, tt4), 4 đáp án.
 * Kiểm khung, cân bằng đáp án; TÍNH LẠI đáp án từ số trong đề và dữ liệu của hình bằng cách độc lập, mỗi đáp án sai là một lỗi có tên. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
const F = ['toan4-bai-moi-8', 'toan5-bai-moi-8', 'khoahoc4-bai-moi-6'];
[...pathScripts(), ...F.map((f) => 'drills/' + f + '.js')].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([KL.toan4BaiMoi8Drills, KL.toan5BaiMoi8Drills, KL.khoahoc4BaiMoi6Drills].flat());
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m4-af|m5-ci|m5-vo|s4-so)-/.test(s.id));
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
const fr = (s) => { const [a, b] = (s.vi || s).match(/(\d+)\/(\d+)/).slice(1).map(Number); return { a, b, v: a / b }; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

test('phân số: cộng, trừ lại từ đề, bảng, sơ đồ', () => {
  const isf = (id, ok, bad) => { assert.ok(Math.abs(fr(say(id)).v - ok) < 1e-9, id); assert.deepEqual(wrong(byId[id]).map((o) => o.text.vi.split(' ')[0]).sort(), [...bad].sort(), id); bad.forEach((b) => assert.ok(Math.abs(fr(b).v - ok) > 1e-9, id)); };
  const vai = Object.fromEntries(D('m4-af-same-de3').hang.map((h) => [h[0].vi.toLowerCase(), fr(h[1]).v]));
  assert.deepEqual(txt('m4-af-same-de3').map((x) => { const [a, b] = x.toLowerCase().split(' và '); assert.ok(a in vai && b in vai, x); return Math.abs(vai[a] + vai[b] - 1) < 1e-9; }), [true, false, false, false]);
  isf('m4-af-same-tt3', 9 / 10 - 2 * 4 / 10, ['5/10', '8/10', '1/20']);
  const o = D('m4-af-same-de4').o.map((x) => x.vi), [them, tuoi, con] = [1, 2, 3].map((i) => fr(o[i]).v); isf('m4-af-same-de4', con + tuoi - them, ['9/12', '11/12', '1/12']); near(con + them - tuoi, 9 / 12, 'xuôi'); near(con + tuoi, 11 / 12, 'một việc');
  isf('m4-af-same-tt4', 1 - 7 / 15, ['3/15', '13/15', '12/15']);
  const [sang, trua, chieu] = D('m4-af-diff-de3').hang.map((h) => fr(h[1]).v); isf('m4-af-diff-de3', sang + chieu, ['6/12', '6/15', '10/12']); near(sang + trua + chieu, 10 / 12, 'gộp cả trưa');
  isf('m4-af-diff-tt3', 2 / 3 - 5 / 9, ['11/9', '3/9', '3/6']); near(2 / 3 + 5 / 9, 11 / 9, 'hai phía');
  assert.match(D('m4-af-diff-de4').o[0].vi, /2\/3 thành 2\/9/); assert.notEqual(2 / 3, 2 / 9); near(2 / 9 + 1 / 9, 3 / 9, 'bước 2'); assert.match(say('m4-af-diff-de4'), /bước 1/);
  isf('m4-af-diff-tt4', 1 / 4 + 5 / 16 - 1 / 8, ['11/16', '8/16', '9/16']);
});

const PI = 3.14, dt = (r) => r * r * PI;
test('hình tròn: tính lại từ thước, bảng, sơ đồ', () => {
  const h = D('m5-ci-round-de3'), d = (h.den - h.tu) / 3; is('m5-ci-round-de3', d * PI, [d * 3 * PI, d * 2 * PI, d * PI / 2]);
  const k = nums(row('m5-ci-round-tt3', 0)[1])[0]; is('m5-ci-round-tt3', k * PI / 2 + k, [k * PI / 2, k * PI, k * PI + k]);
  const day = P('m5-ci-round-de4')[0]; is('m5-ci-round-de4', day / 2 / PI, [day / PI, day / 4 / PI, day / 2]);
  const [c, d0, t0] = P('m5-ci-round-tt4'); near(d0 * PI, c, 'thùng cũ'); is('m5-ci-round-tt4', (c + t0) / PI, [d0 + t0, d0 + t0 / PI / 2, t0 / PI]);
  const [nho, lon] = D('m5-ci-area-de3').hang.map((x) => nums(x[1])[0]); is('m5-ci-area-de3', dt(lon) - dt(nho), [dt(lon - nho), dt(lon), (lon - nho) * PI]);
  const a = nums(row('m5-ci-area-tt3', 0)[1])[0]; is('m5-ci-area-tt3', a * a - dt(a / 2), [dt(a / 2), a * a - a * PI, a * PI]);
  const o = D('m5-ci-area-de4').o; near(6 * 2 * PI, 37.68, 'bước 2'); assert.match(o[1].vi, /6 × 2 × 3,14 = 37,68/); near(37.68 / 2, 18.84, 'bước 3'); assert.notEqual(6 * 2, 6 * 6); assert.match(say('m5-ci-area-de4'), /bước 2/);
  near(dt(4), 50.24, 'lỗ cũ'); is('m5-ci-area-tt4', 4 * dt(2), [dt(2), 4 * dt(4), 2 * dt(4)]);
});

test('thể tích: đếm và nhân lại từ bảng, biểu đồ', () => {
  const v = (h) => h.slice(1).reduce((x, y) => x * nums(y)[0], 1);
  const ch = D('m5-vo-count-de3').hang.flat().map(Number), co = ch.reduce((x, y) => x + y), day = Math.max(...ch) * ch.length; is('m5-vo-count-de3', day - co, [co, day, Math.max(...ch) - Math.min(...ch)]);
  const [duoi, tren] = D('m5-vo-count-tt3').hang.map(v); is('m5-vo-count-tt3', duoi + tren, [duoi, duoi * 2, tren]);
  const kh = Object.fromEntries(D('m5-vo-count-de4').hang.map((h) => [h[0], v(h)])); assert.deepEqual(txt('m5-vo-count-de4').map((x) => { const [a, b] = x.split(' và '); return kh[a] === kh[b]; }), [true, false, false, false]); assert.equal(new Set(Object.values(kh)).size, 3);
  is('m5-vo-count-tt4', 10 / 2 * 4 * 3 * 2, [240, 60, 120 - 5 + 3]);
  const binh = D('m5-vo-real-de3').cot.filter((x) => x.so > 1000); assert.deepEqual(binh.map((x) => x.nhan.vi), [say('m5-vo-real-de3')]);
  const t = D('m5-vo-real-tt3').hang.map((h) => nums(h[1])[0]), n = t.map((x) => Math.floor(x / 3)); is('m5-vo-real-tt3', n[0] * n[1] * n[2], [Math.floor(t[0] * t[1] * t[2] / 27), n[0] + n[1] + n[2], t[0] * t[1] * t[2] / 3]);
  const [dai, rong, cao, sau] = P('m5-vo-real-de4'); near(dai * rong * sau, 70, 'nước'); assert.ok(sau < cao); assert.match(D('m5-vo-real-de4').o[2].vi, /70 lít/); assert.match(say('m5-vo-real-de4'), /Đúng/);
  const [l, w, s0] = D('m5-vo-real-tt4').hang.map((h) => nums(h[1])[0]); is('m5-vo-real-tt4', s0 + 15 / (l * w), [15 / (l * w), s0 + 15, s0 + 15 / l]);
});

test('âm thanh: đáp án khớp bảng, biểu đồ', () => {
  const b = D('s4-so-vibrate-de3').hang.map((h) => h[1].vi + '/' + h[2].vi); assert.deepEqual(b, ['Nảy thấp/Nhỏ', 'Nảy vừa/Vừa', 'Nảy cao/To']); assert.match(say('s4-so-vibrate-de3'), /To hơn gõ vừa, nhỏ hơn gõ mạnh/);
  assert.match(say('s4-so-vibrate-tt3'), /giữ mặt chiêng/); assert.match(row('s4-so-vibrate-de4', 0)[1].vi, /Chạm/); assert.equal(say('s4-so-vibrate-de4'), row('s4-so-vibrate-de4', 0)[0].vi); assert.match(say('s4-so-vibrate-tt4'), /^Nhỏ hơn/);
  const c = Object.fromEntries(D('s4-so-travel-de3').cot.map((x) => [x.nhan.vi, x.so])); assert.deepEqual(txt('s4-so-travel-de3').map((x) => nums(x)[0] > c['Hà'] && nums(x)[0] < c['Tuấn']), [true, false, false, false]);
  assert.match(say('s4-so-travel-tt3'), /^Đóng cửa sổ/); assert.match(say('s4-so-travel-tt4'), /^Nhỏ hẳn/);
  const cb = D('s4-so-travel-de4').hang.filter((h) => { const [x, y] = nums(h[2]); return h[1].vi === 'Như nhau' && x !== y; }); assert.deepEqual(cb.map((h) => 'Cách ' + h[0]), [say('s4-so-travel-de4')]);
});
