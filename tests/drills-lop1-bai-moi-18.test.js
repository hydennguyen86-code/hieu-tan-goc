/* Bộ luyện thêm cho năm bài Toán 1, phần 18 (drills/toan1-bai-moi-15.js): 10 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI bó que, giờ, ngày, vạch thước, trứng, xe và gà trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-15.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi15Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 5 bộ, 10 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(nh|ah|cw|lc|wp)-/.test(s.id));
  assert.equal(SETS.length, 5); assert.equal(QS.length, 20); assert.equal(new Set(QS.map((q) => q.id)).size, 20); assert.equal(skills.length, 10);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
  }));
});

test('2 đáp án có hình, song ngữ, chữ rất ngắn; gợi ý không đọc ra đáp án', () => {
  QS.forEach((q) => {
    assert.equal(q.options.length, 2, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.ok(words(q.prompt.vi) <= 15, q.id + ' ' + words(q.prompt.vi)); assert.ok(words(q.explain.vi) <= 20, q.id + ' ' + words(q.explain.vi));
    assert.match(q.prompt.vi, /\?$/, q.id); assert.match(q.prompt.en, /\?$/, q.id);
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 4, q.id + ' ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 20, q.id + ' ' + o.feedback.vi); assert.match(o.svg, /^<svg viewBox="0 0 (160 120|240 180)"/, q.id); assert.ok(o.alt.vi && o.alt.en, q.id); });
    assert.match(q.figure.svg, /^<svg viewBox="0 0 400 \d+"/, q.id);
    [q.figure.svg, ...q.options.map((o) => o.svg)].forEach((s) => { const min = s.includes('viewBox="0 0 240 180"') ? 22 : 26; assert.ok([...s.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= min), q.id); assert.doesNotMatch(s, /NaN|undefined/, q.id); });
    [q.prompt, q.explain, q.figure.alt, ...q.options.flatMap((o) => [o.text, o.feedback, o.alt])].forEach((t) => { assert.doesNotMatch(t.en, VI, q.id); assert.doesNotMatch(t.vi, /Con đã|câu trên|113|114|115/, q.id); });
    ['vi', 'en'].forEach((l) => assert.ok(!no(q).feedback[l].toLowerCase().includes(ok(q).text[l].toLowerCase()), q.id));
  });
});

test('đáp án đúng chia đều hai bên, không luôn dài nhất hay ngắn nhất', () => {
  assert.equal(QS.filter((q) => q.options[0].correct).length, 10);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 20 / 3 && d.filter((x) => x < 0).length <= 20 / 3, l + ' ' + d.join());
  });
});

const số = (v) => +/\d+/.exec(v)[0];
const khay = (id, tên) => { const s = tên ? svg(id).split('data-khay="' + tên + '"')[1].split('data-khay=')[0] : svg(id); return obj(s, 'bo') * 10 + obj(s, 'que'); };
const thuộc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);
const vật = (id, tên) => { const m = new RegExp('data-vat="' + tên + '" data-x1="(\\d+)" data-x2="(\\d+)"').exec(svg(id)); return [+m[1], +m[2]]; };
const sai = (id) => no(byId[id]).text.vi;

test('các số đến 100: bó và que, tháo bó, đổi chỗ chữ số, ghép số lớn nhất', () => {
  assert.equal(khay('m1-nh-tens-tt9'), số(say('m1-nh-tens-tt9'))); assert.match(say('m1-nh-tens-tt9'), /^Sai/);
  assert.equal(khay('m1-nh-tens-tt10', 'truoc'), khay('m1-nh-tens-tt10', 'sau')); assert.equal(khay('m1-nh-tens-tt10', 'sau'), số(say('m1-nh-tens-tt10'))); assert.equal(số(sai('m1-nh-tens-tt10')), 24);
  const t = thuộc('m1-nh-compare-tt9', 'the').map((x) => [x.split(',')[0], +x.split(',')[1]]), lớn = (f) => t.slice().sort((a, b) => f(b[1]) - f(a[1]))[0][0], đảo = (n) => (n % 10) * 10 + Math.floor(n / 10);
  assert.equal(lớn((n) => n), 'nau'); assert.equal(lớn(đảo), 'xanh'); assert.equal(say('m1-nh-compare-tt9'), 'Thẻ xanh');
  const c = thuộc('m1-nh-compare-tt10', 'so').map(Number); assert.equal(số(say('m1-nh-compare-tt10')), Math.max(...c.flatMap((a, i) => c.filter((_, j) => j !== i).map((b) => a * 10 + b))));
});

test('cộng, trừ: gộp cả que rời, bó là 10, bớt 2 bó, tìm lúc đầu', () => {
  assert.equal(khay('m1-ah-add-tt9', 'a') + khay('m1-ah-add-tt9', 'b'), số(say('m1-ah-add-tt9'))); assert.match(say('m1-ah-add-tt9'), /^Sai/);
  assert.equal(khay('m1-ah-add-tt10', 'co'), 43); assert.equal(43 + khay('m1-ah-add-tt10', 'them'), số(say('m1-ah-add-tt10')));
  assert.equal(khay('m1-ah-sub-tt9') - 20, số(say('m1-ah-sub-tt9'))); assert.match(say('m1-ah-sub-tt9'), /^Đúng/); assert.equal(khay('m1-ah-sub-tt9') - 2, số(sai('m1-ah-sub-tt9')));
  const [a, b] = byId['m1-ah-sub-tt10'].prompt.vi.match(/\d+/g).map(Number); assert.equal(a + b, số(say('m1-ah-sub-tt10'))); assert.equal(b - a, số(sai('m1-ah-sub-tt10')));
});

test('giờ và ngày: lùi 2 giờ, kim dài về chỗ cũ, tuần nối vòng, lùi hai ngày', () => {
  const [dài, ngắn] = thuộc('m1-cw-clock-tt9', 'kim')[0].split(',').map(Number); assert.equal(dài, 12); assert.equal(ngắn - 2, số(say('m1-cw-clock-tt9'))); assert.equal(ngắn + 2, số(sai('m1-cw-clock-tt9')));
  assert.equal(thuộc('m1-cw-clock-tt10', 'kim')[0], '12,3'); assert.equal(say('m1-cw-clock-tt10'), 'Kim dài');
  const T = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], n = [...svg('m1-cw-week-tt9').matchAll(/class="vi"[^>]*>([^<]+)</g)].map((m) => T.indexOf(m[1]));
  assert.equal(n.length, 3); assert.ok(n[1] === (n[0] + 1) % 7 && n[2] === (n[1] + 1) % 7); assert.match(say('m1-cw-week-tt9'), /^Đúng/);
  assert.equal(say('m1-cw-week-tt10'), T[T.indexOf('Thứ Tư') - 2]); assert.match(svg('m1-cw-week-tt10'), /Thứ Tư/);
});

test('độ dài: cắt ít còn dài, que bằng 2 kẹp, dây gấp đôi, khoảng trống', () => {
  assert.equal(new Set(thuộc('m1-lc-compare-tt9', 'x')).size, 1); const cắt = thuộc('m1-lc-compare-tt9', 'cat').map(Number), dây = thuộc('m1-lc-compare-tt9', 'day');
  assert.equal(dây[cắt.indexOf(Math.min(...cắt))], 'nau'); assert.equal(say('m1-lc-compare-tt9'), 'Dây nâu');
  const [b1, b2] = vật('m1-lc-compare-tt10', 'but'), [q1, q2] = vật('m1-lc-compare-tt10', 'que'); assert.equal(obj(svg('m1-lc-compare-tt10'), 'kep'), 6); assert.equal((b2 - b1) / (q2 - q1), số(say('m1-lc-compare-tt10')));
  const [d1, d2] = vật('m1-lc-ruler-tt9', 'day'); assert.equal((d2 - d1) / 34 * 2, số(say('m1-lc-ruler-tt9'))); assert.equal((d2 - d1) / 34, số(sai('m1-lc-ruler-tt9')));
  assert.equal((vật('m1-lc-ruler-tt10', 'hop')[0] - vật('m1-lc-ruler-tt10', 'tay')[1]) / 34, số(say('m1-lc-ruler-tt10')));
});

test('bài toán có lời văn: đủ ba rổ, phép trừ để so, hai việc nối nhau, bỏ số thừa', () => {
  const r = thuộc('m1-wp-choose-tt9', 'ro').map(Number); assert.equal(obj(svg('m1-wp-choose-tt9'), 'trung'), r.reduce((a, b) => a + b)); assert.deepEqual(r.filter((n) => !'4 + 2'.includes(n)), [số(say('m1-wp-choose-tt9'))]);
  assert.deepEqual([obj(svg('m1-wp-choose-tt10'), 'xanh'), obj(svg('m1-wp-choose-tt10'), 'do')], [7, 4]); assert.equal(say('m1-wp-choose-tt10'), 'Xanh hơn mấy xe');
  const x = svg('m1-wp-answer-tt9'), xuống = obj(x.split('data-xe="xuong"')[1].split('data-xe=')[0], 'kid'), lên = obj(x.split('data-xe="len"')[1], 'kid'); assert.deepEqual([xuống, lên], [2, 3]); assert.equal(14 - xuống + lên, số(say('m1-wp-answer-tt9')));
  const c = svg('m1-wp-answer-tt10'), ra = obj(c.split('data-ra="ga"')[1], 'chick'); assert.equal(15 - ra, số(say('m1-wp-answer-tt10'))); assert.equal(15 - ra + obj(c, 'rabbit'), số(sai('m1-wp-answer-tt10')));
});
