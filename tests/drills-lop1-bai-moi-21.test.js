/* Bộ luyện thêm cho bốn bài Toán 1, phần 21 (drills/toan1-bai-moi-16.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI cạnh, ô vuông, bạn trong hàng, khối và miếng ghép trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-16.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi16Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(sh|ps|so|ms)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 8);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 16 / 3 && d.filter((x) => x < 0).length <= 16 / 3, l + ' ' + d.join());
  });
});

const số = (v) => +/\d+/.exec(v)[0];
const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);
const miếng = (s) => [...s.matchAll(/data-mieng="([^"]+)"/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)));
const dt = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [a, b] = P[(i + 1) % P.length]; return t + x * b - a * y; }, 0)) / 2;

test('hình phẳng: đều 4 cạnh, phần chung là chữ nhật, cắt góc còn 5 cạnh', () => {
  assert.deepEqual(đọc('m1-sh-name-tt9', 'loai'), ['vuong', 'chunhat', 'vuong']); assert.match(say('m1-sh-name-tt9'), /^Đúng/); assert.equal(say('m1-sh-name-tt10'), 'Hình chữ nhật');
  const [a, b, c] = miếng(svg('m1-sh-change-tt9')), xs = (P) => P.map((p) => p[0]), ys = (P) => P.map((p) => p[1]), r = (v) => Math.max(...v) - Math.min(...v);
  for (const v of [a, b]) assert.equal(r(xs(v)), r(ys(v))); assert.deepEqual([Math.min(...xs(c)), Math.max(...xs(c))], [Math.min(...xs(b)), Math.max(...xs(a))]); assert.ok(r(ys(c)) > r(xs(c))); assert.match(say('m1-sh-change-tt9'), /^Đúng/);
  assert.equal(số(say('m1-sh-change-tt10')), miếng(svg('m1-sh-change-tt10'))[0].length);
});

test('vị trí: số bước tới hoa, đường về, thứ tự khi quay lại và khi có bạn vào giữa', () => {
  const ô = Object.fromEntries([...svg('m1-ps-grid-tt9').matchAll(/data-do="(\w+)" data-o="(\d),(\d)"/g)].map((m) => [m[1], [+m[2], +m[3]]]));
  assert.equal(ô.hoa[0] - ô.ong[0], 2); assert.equal(ô.la[0] - ô.ong[0], 3); assert.equal(ô.hoa[1] - ô.ong[1], 1); assert.match(say('m1-ps-grid-tt9'), /quá một ô/);
  assert.deepEqual(đọc('m1-ps-grid-tt10', 'duong'), ['phai,len']); assert.equal(say('m1-ps-grid-tt10'), 'Xuống, sang trái');
  const h = đọc('m1-ps-order-tt9', 'ban'); assert.equal(h.indexOf('do') + 1, 3); assert.equal(h.slice().reverse().indexOf('do') + 1, 2); assert.match(say('m1-ps-order-tt9'), /^Đúng.*ba/);
  const k = đọc('m1-ps-order-tt10', 'ban'); assert.deepEqual(k, ['do', 'xanh', 'vang', 'tim']); assert.equal(k.length, 4); assert.equal(say('m1-ps-order-tt10'), 'Thứ tư');
});

test('khối: cùng ba cỡ, cắt đôi ra lập phương, đếm cả khối khuất, gộp lại khối đã lấy', () => {
  const [n, đ] = đọc('m1-so-identify-tt9', 'khoi').map((v) => v.split(',').map(Number).sort().join()); assert.equal(n, đ); assert.match(say('m1-so-identify-tt9'), /^Sai/);
  const [w, c, z] = đọc('m1-so-identify-tt10', 'khoi')[0].split(',').map(Number); assert.ok(w / 2 === c && c === z); assert.equal(say('m1-so-identify-tt10'), 'Khối lập phương');
  assert.equal(obj(svg('m1-so-count-tt9'), 'khoi'), số(say('m1-so-count-tt9'))); assert.equal(số(say('m1-so-count-tt9')), 5);
  const s = svg('m1-so-count-tt10'); assert.equal(obj(s, 'con') + obj(s, 'lay'), số(say('m1-so-count-tt10'))); assert.equal(obj(s, 'con') - obj(s, 'lay'), số(no(byId['m1-so-count-tt10']).text.vi));
});

test('ghép hình: hai khung bằng nhau, viên to bằng hai viên nhỏ, ghép ra tam giác, cắt ở nếp gấp', () => {
  const [a, b] = svg('m1-ms-fit-tt9').split('data-khung="Bi"').map(miếng), tổng = (L) => L.reduce((t, P) => t + dt(P), 0); assert.deepEqual([a.length, b.length], [2, 4]); assert.equal(tổng(a), tổng(b)); assert.match(say('m1-ms-fit-tt9'), /^Sai/);
  const v = miếng(svg('m1-ms-fit-tt10')); assert.equal(v.length, 9); assert.equal(dt(v[8]), 2 * dt(v[0])); assert.equal(say('m1-ms-fit-tt10'), 'Ít viên hơn');
  const t = miếng(svg('m1-ms-make-tt9')); assert.equal(dt(t[0]), dt(t[1])); assert.match(say('m1-ms-make-tt9'), /tam giác/);
  assert.deepEqual(đọc('m1-ms-make-tt10', 'cat'), ['nepgap']); assert.equal(say('m1-ms-make-tt10'), 'Ở giữa tờ giấy');
});
