/* Bộ luyện thêm cho bốn bài Tự nhiên và Xã hội 1, phần 20 (drills/tnxh1-bai-moi-14.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI đèn, nhãn dán, giờ đi ngủ và bóng tay trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-14.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi14Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(rs|hb|bp|se)-/.test(s.id));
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

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);

test('đi đường: Bi ở phía có xe, đèn đỏ thì đợi, xe buýt che đường', () => {
  assert.match(byId['s1-rs-walk-tt9'].figure.alt.vi, /Bi đi ở phía có xe/); assert.match(say('s1-rs-walk-tt9'), /^Chưa/);
  assert.deepEqual(đọc('s1-rs-walk-tt10', 'den'), ['do']); assert.match(no(byId['s1-rs-walk-tt10']).text.vi, /đỏ/); assert.equal(say('s1-rs-walk-tt10'), 'Có tiếng còi xe');
  assert.deepEqual(đọc('s1-rs-cross-tt9', 'den'), ['do']); assert.doesNotMatch(svg('s1-rs-cross-tt9'), /obj-car/); assert.match(say('s1-rs-cross-tt9'), /^Đúng.*đỏ/);
  assert.match(svg('s1-rs-cross-tt10'), /obj-bus/); assert.equal(say('s1-rs-cross-tt10'), 'Đợi xe buýt đi');
});

test('cơ thể khoẻ: ăn bánh sau chải răng, chạm giày thì rửa lại, ai lên giường sớm hơn ngủ nhiều hơn', () => {
  assert.match(byId['s1-hb-hygiene-tt9'].figure.alt.vi, /bàn chải.*bánh quy.*giường/); assert.match(say('s1-hb-hygiene-tt9'), /^Chưa/); assert.equal(say('s1-hb-hygiene-tt10'), 'Rửa tay lại');
  assert.match(svg('s1-hb-habits-tt9'), /data-part="sun"/); assert.match(say('s1-hb-habits-tt9'), /^Đúng.*nóng/);
  const [an, hà] = đọc('s1-hb-habits-tt10', 'gio').map(Number); assert.deepEqual([an, hà], [9, 10]); assert.equal(say('s1-hb-habits-tt10'), 12 - an + 6 > 12 - hà + 6 ? 'Bạn An' : 'Bạn Hà');
});

test('bộ phận cơ thể: nhãn khuỷu tay dán nhầm, lật người, tay quay dây, mắt nghỉ', () => {
  assert.deepEqual(đọc('s1-bp-parts-tt9', 'nhan'), ['vai', 'goi']); assert.match(svg('s1-bp-parts-tt9'), /Khuỷu tay/); assert.match(say('s1-bp-parts-tt9'), /^Sai/);
  assert.match(byId['s1-bp-parts-tt10'].figure.alt.vi, /mặt hướng lên/); assert.equal(say('s1-bp-parts-tt10'), 'Bụng');
  assert.match(say('s1-bp-team-tt9'), /^Sai, tay/); assert.equal(say('s1-bp-team-tt10'), 'Đôi mắt');
});

test('giác quan: bóng tay che chữ, nắng loá màn hình, kể sớm, kính của bạn', () => {
  assert.match(svg('s1-se-habits-tt9'), /data-part="bong"/); assert.match(say('s1-se-habits-tt9'), /^Chưa/);
  assert.match(svg('s1-se-habits-tt10'), /data-part="nang"/); assert.equal(say('s1-se-habits-tt10'), 'Kéo rèm lại');
  assert.match(say('s1-se-help-tt9'), /^Đúng/); assert.equal(say('s1-se-help-tt10'), 'An thấy mờ hơn');
});
