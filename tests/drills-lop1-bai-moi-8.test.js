/* Bộ luyện thêm cho bốn bài lớp 1, phần 8 (drills/toan1-bai-moi-8.js, tnxh1-bai-moi-6.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI miếng ghép, cỡ nắp, giọt nước, hạt thức ăn, ngày mưa nắng và chỗ đứng trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-8.js', 'drills/tnxh1-bai-moi-6.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi8Drills, ...KL.tnxh1BaiMoi6Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m1-ms|s1-(pa|we|sc))-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const số = (s, re) => re.exec(s).slice(1).map(Number);

test('ghép hình: đếm lại chỗ trống, đo lại nắp, khăn và bìa', () => {
  const a = svg('m1-ms-fit-tt3'); assert.equal(obj(a, 'mieng'), 1); assert.equal(say('m1-ms-fit-tt3'), obj(a, 'cho') + ' miếng'); assert.equal(no(byId['m1-ms-fit-tt3']).text.vi, obj(a, 'cho') + 1 + ' miếng');
  const b = svg('m1-ms-fit-tt4'), hộp = số(b, /data-hop="(\d+),(\d+)"/).sort().join(), vừa = [...b.matchAll(/data-nap="(\w),(\d+),(\d+)"/g)].filter((m) => [+m[2], +m[3]].sort().join() === hộp); assert.equal(vừa.length, 1); assert.equal(say('m1-ms-fit-tt4'), 'Nắp ' + vừa[0][1]);
  const k = [...svg('m1-ms-make-tt3').matchAll(/data-khan="(\d+),(\d+)"/g)].map((m) => m[1] * m[2]); assert.equal(k[0] / k[1], 2); assert.equal(k[1] / k[2], 2); assert.equal(say('m1-ms-make-tt3'), k[0] / k[2] + ' ô');
  const bìa = [...svg('m1-ms-make-tt4').matchAll(/data-bia="(\d+),(\d+)"/g)].map((m) => [+m[1], +m[2]]); assert.equal(bìa.length, 2); assert.equal(bìa[0][0], bìa[0][1] + bìa[1][1]); assert.equal(say('m1-ms-make-tt4'), 'Hình vuông');
});

test('cây và con vật: chân có màng, hai chậu tưới như nhau, thức ăn còn nổi', () => {
  const c = [...svg('s1-pa-parts-tt3').matchAll(/data-chan="(\w+)"/g)].map((m) => m[1]); assert.equal(say('s1-pa-parts-tt3'), 'Chân ' + 'AB'[c.indexOf('mang')]);
  assert.equal(count(svg('s1-pa-parts-tt4'), 'M0 -28 Q26 6 0 26'), 4); assert.equal(say('s1-pa-parts-tt4'), 'Thiếu ánh sáng');
  assert.ok(obj(svg('s1-pa-care-tt3'), 'hat') >= 6); assert.equal(say('s1-pa-care-tt3'), 'Chờ cá ăn hết'); assert.equal(say('s1-pa-care-tt4'), 'Sai, đất còn khô');
});

test('thời tiết: bóng cây chỉ có lúc nãy; đếm lại ngày mưa nắng', () => {
  assert.equal(count(svg('s1-we-observe-tt3'), 'data-part="bong"'), 1); assert.equal(say('s1-we-observe-tt3'), 'Mây che mặt trời');
  const d = /data-ngay="([^"]+)"/.exec(svg('s1-we-observe-tt4'))[1].split(','), mưa = d.filter((x) => x === 'mua').length; assert.equal(d.length, 5); assert.equal(d[4], 'nang'); assert.equal(say('s1-we-observe-tt4'), mưa > d.length - mưa ? 'Trời mưa' : 'Trời nắng');
  assert.equal(say('s1-we-prepare-tt3'), 'Áo mỏng và khoác'); assert.equal(say('s1-we-prepare-tt4'), 'Treo ngoài hiên');
});

test('trường học: chỗ chờ xích đu xa hơn; đáp án an toàn', () => {
  const x = [...svg('s1-sc-safe-play-tt3').matchAll(/data-cho="(\w),(\d+)"/g)].sort((p, q) => q[2] - p[2]); assert.equal(say('s1-sc-safe-play-tt3'), 'Chỗ ' + x[0][1]);
  Object.entries({ 's1-sc-places-people-tt3': 'Đưa bạn đang chờ', 's1-sc-places-people-tt4': 'Đưa cho thầy cô', 's1-sc-safe-play-tt4': 'Không, gọi thầy cô' }).forEach(([k, v]) => assert.equal(say(k), v));
});
