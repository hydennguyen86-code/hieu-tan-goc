/* Bộ luyện thêm cho bốn bài Tự nhiên và Xã hội 1, phần 23 (drills/tnxh1-bai-moi-15.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI hướng bóng, hướng gió, chồi cây, rễ, bát thức ăn và ô thời tiết trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-15.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi15Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(sn|sk|pa|we)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), (/-(sn|sk)-/.test(l.key) ? [9, 10] : [11, 12]).map((n) => l.key + '-tt' + n)); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);

test('giác quan: hai bát giống nhau, găng che da, loa sát tai, đứng phía gió thổi tới', () => {
  assert.match(say('s1-sn-organs-tt9'), /^Sai/); assert.deepEqual(đọc('s1-sn-organs-tt10', 'gang'), ['co', 'khong']); assert.match(say('s1-sn-organs-tt10'), /da/);
  assert.equal(obj(svg('s1-sn-safe-tt9'), 'loa'), 1); assert.match(say('s1-sn-safe-tt9'), /tai/);
  assert.deepEqual(đọc('s1-sn-safe-tt10', 'gio'), ['phai']); assert.match(byId['s1-sn-safe-tt10'].figure.alt.vi, /Chỗ A ở bên trái/); assert.equal(say('s1-sn-safe-tt10'), 'Chỗ A');
});

test('bầu trời: hai bóng cùng phía, vật cao bóng dài hơn; bóng ghế đổi bên; đêm Mặt Trời đã lặn', () => {
  const b = đọc('s1-sk-sun-tt9', 'bong').map((v) => v.split(',')); assert.equal(b.length, 2); assert.equal(b[0][0], b[1][0]); assert.ok(+b[0][1] > +b[1][1]); assert.match(say('s1-sk-sun-tt9'), /^Đúng.*cùng phía/);
  assert.deepEqual([đọc('s1-sk-sun-tt10', 'mattroi')[0], đọc('s1-sk-sun-tt10', 'bong')[0].split(',')[0]], ['phai', 'trai']); assert.match(say('s1-sk-sun-tt10'), /đổi bên/);
  assert.equal(obj(svg('s1-sk-night-tt9'), 'den'), 2); assert.match(say('s1-sk-night-tt9'), /^Đúng/); assert.equal(say('s1-sk-night-tt10'), 'Mặt Trời đã lặn');
});

test('cây, con vật: còn chồi, ngả về cửa, đất ướt mà rễ chui ra, bát còn đầy', () => {
  assert.ok(obj(svg('s1-pa-parts-tt11'), 'choi') > 4); assert.match(say('s1-pa-parts-tt11'), /chồi/);
  assert.deepEqual(đọc('s1-pa-parts-tt12', 'nga'), ['cua', 'trong']); assert.match(ok(byId['s1-pa-parts-tt12']).svg, /data-nga="cua"/); assert.match(no(byId['s1-pa-parts-tt12']).svg, /data-nga="trong"/);
  assert.deepEqual([đọc('s1-pa-care-tt11', 'dat')[0], đọc('s1-pa-care-tt11', 're')[0]], ['uot', 'ngoai']); assert.match(say('s1-pa-care-tt11'), /chậu chật/);
  assert.deepEqual(đọc('s1-pa-care-tt12', 'day'), ['co']); assert.match(say('s1-pa-care-tt12'), /người lớn/);
});

test('thời tiết: hơi thở trắng, áo ngoài nắng gió, ô hôm nay là mưa, phòng máy lạnh', () => {
  assert.deepEqual(đọc('s1-we-observe-tt11', 'hoi'), ['trang']); assert.match(svg('s1-we-observe-tt11'), /data-part="sun"/); assert.match(say('s1-we-observe-tt11'), /^Đúng/);
  assert.deepEqual(đọc('s1-we-observe-tt12', 'phoi'), ['B']); assert.equal(say('s1-we-observe-tt12'), 'Áo B');
  assert.deepEqual(đọc('s1-we-prepare-tt11', 'homnay'), ['mua']); assert.match(say('s1-we-prepare-tt11'), /mưa/);
  assert.deepEqual(đọc('s1-we-prepare-tt12', 'may'), ['lanh']); assert.match(say('s1-we-prepare-tt12'), /Áo khoác/);
});
