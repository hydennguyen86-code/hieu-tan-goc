/* Bộ luyện thêm cho bốn bài Toán 1, phần 14 (drills/toan1-bai-moi-12.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; TÍNH LẠI cúc áo, mũi tên, giá trên giỏ, kim đồng hồ, bảng lịch và khoảng trên thước để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-12.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi12Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(nh|ah|cw|lc)-/.test(s.id));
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
const cộng = (v) => v.split('+').reduce((a, b) => a + +b, 0);

test('các số đến 100: đếm cúc, nhảy theo mũi tên, so túi kẹo, số nằm giữa', () => {
  const s = svg('m1-nh-tens-tt7'); assert.equal(đồ(s, 'in'), đồ(s, 'ten') * 10); assert.equal(số(say('m1-nh-tens-tt7')), đồ(s, 'ten') * 10 + đồ(s, 'one'));
  assert.equal(số(say('m1-nh-tens-tt8')), đọc('m1-nh-tens-tt8', 'buoc').split(',').reduce((a, b) => a + +b, +đọc('m1-nh-tens-tt8', 'tu')));
  const túi = [...svg('m1-nh-compare-tt7').matchAll(/data-tui="(\d+)"/g)].map((m) => +m[1]); assert.ok(túi[1] > túi[0]); assert.equal(say('m1-nh-compare-tt7'), 'Túi xanh');
  const [a, b] = đọc('m1-nh-compare-tt8', 'giua').split(',').map(Number), giữa = (n) => n > a && n < b; assert.ok(giữa(số(say('m1-nh-compare-tt8')))); assert.ok(!giữa(số(no(byId['m1-nh-compare-tt8']).text.vi)));
});

test('cộng, trừ: đặt cột, hai cách cùng kết quả, hơn mấy quả, thêm rồi bớt', () => {
  assert.deepEqual([...svg('m1-ah-add-tt7').matchAll(/data-bang="(\w),(\d)"/g)].filter((m) => m[2] === '0').map((m) => 'Bảng ' + m[1]), [say('m1-ah-add-tt7')]);
  const c = đọc('m1-ah-add-tt8', 'cach').split(',').map(cộng); assert.equal(c[0], c[1]); assert.equal(c[0], 32 + 14); assert.equal(số(say('m1-ah-add-tt8')), c[0]);
  const g = [...svg('m1-ah-sub-tt7').matchAll(/data-gio-qua="(\d+)"/g)].map((m) => +m[1]); assert.equal(số(say('m1-ah-sub-tt7')), g[0] - g[1]); assert.equal(số(no(byId['m1-ah-sub-tt7']).text.vi), g[0] + g[1]);
  const h = +đọc('m1-ah-sub-tt8', 'hop'), v = +đọc('m1-ah-sub-tt8', 'vao'), r = +đọc('m1-ah-sub-tt8', 'ra'); assert.equal(số(say('m1-ah-sub-tt8')), h + v - r); assert.equal(số(no(byId['m1-ah-sub-tt8']).text.vi), h + v);
});

test('giờ và ngày: sáng hay tối, kim bị ngược, ngày cùng rảnh, hôm kia', () => {
  const s = svg('m1-cw-clock-tt7'); assert.deepEqual([...s.matchAll(/data-kim="([^"]+)"/g)].map((m) => m[1]), ['12,7', '12,7']); assert.equal(say('m1-cw-clock-tt7'), 'Tranh ' + /data-tranh="(\w),toi"/.exec(s)[1]);
  assert.equal(đọc('m1-cw-clock-tt8', 'kim'), '4,12'); assert.ok(ok(byId['m1-cw-clock-tt8']).svg.includes('data-kim="12,4"'));
  const rảnh = [...svg('m1-cw-week-tt7').matchAll(/data-hang="(\d),(\d),(\d)"/g)].filter((m) => m[2] === '0' && m[3] === '0').map((m) => m[1]); assert.deepEqual(rảnh, ['7']); assert.equal(say('m1-cw-week-tt7'), 'Thứ Bảy');
  assert.equal(+/data-ngay="(\d)" data-nay/.exec(svg('m1-cw-week-tt8'))[1], 5); assert.equal(say('m1-cw-week-tt8'), 'Thứ Ba');
});

test('độ dài: đếm khoảng trên thước, không đọc số ở đầu phải', () => {
  const vật = (id) => [...svg(id).matchAll(/data-vat="(\w+)" data-x1="(\d+)" data-x2="(\d+)"/g)].map((m) => [+m[2], +m[3]]);
  const [k] = vật('m1-lc-ruler-tt7'); assert.equal(số(say('m1-lc-ruler-tt7')), k[1] - k[0]); assert.equal(số(no(byId['m1-lc-ruler-tt7']).text.vi), k[1]);
  const [b, c] = vật('m1-lc-ruler-tt8'); assert.ok(b[1] - b[0] > c[1] - c[0] && b[1] < c[1]); assert.equal(say('m1-lc-ruler-tt8'), 'Bút chì');
  assert.equal(đọc('m1-lc-compare-tt7', 'duong'), 'thang,vong'); assert.equal(say('m1-lc-compare-tt7'), 'Đường cam'); assert.equal(say('m1-lc-compare-tt8'), 'Đúng, vẫn vậy');
});
