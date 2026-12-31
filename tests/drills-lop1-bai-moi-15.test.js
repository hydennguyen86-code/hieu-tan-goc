/* Bộ luyện thêm cho bốn bài Toán 1, phần 14 (drills/toan1-bai-moi-13.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI chấm, que, tầng nhà, bạn trong hàng, khối, chim và cam trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-13.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi13Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(sh|ps|so|wp)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt7', l.key + '-tt8']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 8);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 16 / 3 && d.filter((x) => x < 0).length <= 16 / 3, l + ' ' + d.join());
  });
});

const đồ = (s, k) => (s.match(new RegExp('class="obj-' + k + '[" ]', 'g')) || []).length;
const đọc = (id, tên) => new RegExp('data-' + tên + '="([^"]+)"').exec(svg(id))[1];
const số = (v) => +/\d+/.exec(v)[0];
const khối = (s) => [...s.matchAll(/data-khoi="([\d.]+),([\d.]+),([\d.]+)"/g)].map((m) => m.slice(1).map(Number));

test('hình phẳng: nối chấm có số, khuôn bánh, dây chun ba đinh, bỏ hai que', () => {
  const c = [...svg('m1-sh-name-tt7').matchAll(/data-cham="(\d)"/g)].map((m) => +m[1]); assert.equal(c.length, 4); assert.equal(c.filter(Boolean).length, 3); assert.equal(say('m1-sh-name-tt7'), 'Hình tam giác');
  const b = svg('m1-sh-name-tt8'); assert.equal((b.match(/data-loai="chunhat"/g) || []).length, 2); assert.equal((b.match(/data-loai="vuong"/g) || []).length, 1); assert.equal(say('m1-sh-name-tt8'), 'Khuôn B');
  const d = [...svg('m1-sh-change-tt7').matchAll(/data-chun="(\w)" d="([^"]+)"/g)]; assert.deepEqual(d.map((m) => m[2].match(/[ML]/g).length), [3, 3]); assert.equal(say('m1-sh-change-tt7'), 'Sai, vẫn ba cạnh');
  const q = svg('m1-sh-change-tt8'); assert.equal(đồ(q, 'que'), 4); assert.equal(đồ(q, 'bo'), 2); assert.equal(say('m1-sh-change-tt8'), 'Hình vuông');
});

test('vị trí: đếm tầng từ dưới lên, đổi chỗ, ở giữa, vượt lên', () => {
  assert.equal('Tầng ' + /data-tang="(\d),meo"/.exec(svg('m1-ps-grid-tt7'))[1], say('m1-ps-grid-tt7'));
  const [x, y, z] = đọc('m1-ps-grid-tt8', 'hang').split(','); assert.deepEqual([y, x, z][1], 'binh'); assert.equal(say('m1-ps-grid-tt8'), 'Bình nước');
  const h = đọc('m1-ps-order-tt7', 'hang').split(','), n = h.indexOf('cam') - h.indexOf('do'); assert.equal(số(say('m1-ps-order-tt7')), n - 1); assert.equal(số(no(byId['m1-ps-order-tt7']).text.vi), n + 1);
  const r = [...svg('m1-ps-order-tt8').matchAll(/data-chay="(\w+)"><g[^>]*translate\((\d+)/g)].map((m) => [m[1], +m[2]]).sort((a, b) => b[1] - a[1]).map((m) => m[0]); assert.deepEqual(r, ['vang', 'do', 'xanh']); assert.equal(say('m1-ps-order-tt8'), 'Bạn áo vàng');
});

test('khối: cắt đôi, chồng tấm gỗ, khối nấp phía sau, chuyển một khối', () => {
  const [b] = khối(svg('m1-so-identify-tt7')); assert.equal(new Set(b).size, 1); assert.equal(say('m1-so-identify-tt7'), 'Khối hộp chữ nhật');
  const t = khối(svg('m1-so-identify-tt8')); assert.equal(t.length, 4); assert.ok(t.every((k) => k[0] === k[2])); assert.equal(t.reduce((a, k) => a + k[1], 0), t[0][0]); assert.equal(say('m1-so-identify-tt8'), 'Khối lập phương');
  assert.equal(số(say('m1-so-count-tt7')), khối(svg('m1-so-count-tt7')).length - 1);
  const m = svg('m1-so-count-tt8').split('data-thap="').slice(1).map((s) => khối(s).length), c = số(say('m1-so-count-tt8')); assert.equal(m[0] - c, m[1] + c); assert.equal(số(no(byId['m1-so-count-tt8']).text.vi), m[0] - m[1]);
});

test('bài toán có lời văn: bỏ số thừa, tranh hợp phép tính, tìm lúc trước, thiếu số', () => {
  const b = svg('m1-wp-choose-tt7'); assert.equal(say('m1-wp-choose-tt7'), đồ(b, 'dau') + ' cộng ' + đồ(b, 'bay')); assert.equal(no(byId['m1-wp-choose-tt7']).text.vi, đồ(b, 'dau') + ' cộng ' + đồ(b, 'soc'));
  const s = svg('m1-wp-choose-tt8'); assert.deepEqual([đồ(s, 'a') + đồ(s, 'cho'), đồ(s, 'cho'), đồ(s, 'ra')], [8, 3, 3]); assert.deepEqual([đồ(s, 'b'), đồ(s, 'vao')], [8, 3]); assert.equal(say('m1-wp-choose-tt8'), 'Tranh A');
  assert.equal(số(say('m1-wp-answer-tt7')), 9 - đồ(svg('m1-wp-answer-tt7'), 'moi')); assert.equal(số(no(byId['m1-wp-answer-tt7']).text.vi), 9 + 3);
  assert.equal(say('m1-wp-answer-tt8'), 'Chưa biết được'); assert.equal(số(no(byId['m1-wp-answer-tt8']).text.vi), đồ(svg('m1-wp-answer-tt8'), 'bi'));
});
