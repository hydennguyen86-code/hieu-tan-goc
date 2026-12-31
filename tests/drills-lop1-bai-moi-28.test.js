/* Bộ luyện thêm cho ba bài Tự nhiên và Xã hội 1, phần 28 (drills/tnxh1-bai-moi-17.js): 6 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI vết bẩn, móng tay, chỗ đeo kính, bên trái, phòng tối và tư thế trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-17.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi17Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 3 bộ, 6 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(hb|bp|se)-/.test(s.id));
  assert.equal(SETS.length, 3); assert.equal(QS.length, 12); assert.equal(new Set(QS.map((q) => q.id)).size, 12); assert.equal(skills.length, 6);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [11, 12].map((n) => l.key + '-tt' + n)); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 6);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 12 / 3 && d.filter((x) => x < 0).length <= 12 / 3, l + ' ' + d.join());
  });
});

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);

test('chăm sóc cơ thể: áo dính bùn, móng dài còn đất, món mới, vừa chạy vừa ăn', () => {
  assert.ok(obj(svg('s1-hb-hygiene-tt11'), 'ban') >= 3); assert.match(say('s1-hb-hygiene-tt11'), /^Không/);
  assert.deepEqual(đọc('s1-hb-hygiene-tt12', 'mong'), ['dai']); assert.ok(obj(svg('s1-hb-hygiene-tt12'), 'dat') >= 4); assert.match(say('s1-hb-hygiene-tt12'), /cắt móng/);
  assert.deepEqual(đọc('s1-hb-habits-tt11', 'mon'), ['moi']); assert.match(say('s1-hb-habits-tt11'), /^Được/);
  assert.deepEqual(đọc('s1-hb-habits-tt12', 'na'), ['chay']); assert.match(say('s1-hb-habits-tt12'), /^Ngồi yên/);
});

test('các bộ phận: kính còn ở trán, tay trái và chân trái cùng bên, tay giúp mắt, gối phải gập', () => {
  assert.deepEqual(đọc('s1-bp-parts-tt11', 'kinh'), ['tran']); assert.match(say('s1-bp-parts-tt11'), /^Chưa.*trán/);
  assert.deepEqual([đọc('s1-bp-parts-tt12', 'nhin')[0], đọc('s1-bp-parts-tt12', 'day')[0]], ['lung', 'trai']); assert.match(ok(byId['s1-bp-parts-tt12']).alt?.vi || ok(byId['s1-bp-parts-tt12']).svg, /bên trái tô đỏ/); assert.match(say('s1-bp-parts-tt12'), /^Cùng bên/);
  assert.deepEqual(đọc('s1-bp-team-tt11', 'phong'), ['toi']); assert.equal(obj(svg('s1-bp-team-tt11'), 'denpin'), 1); assert.match(say('s1-bp-team-tt11'), /^Được, tay/);
  assert.deepEqual(đọc('s1-bp-team-tt12', 'goi'), ['thang']); assert.match(say('s1-bp-team-tt12'), /^Ngồi/);
});

test('giữ giác quan: không nhìn mặt trời, rời màn hình, cúi ra trước, chuyền nhẹ', () => {
  assert.match(say('s1-se-habits-tt11'), /^Không/);
  assert.deepEqual(đọc('s1-se-habits-tt12', 'lau'), ['co']); assert.match(say('s1-se-habits-tt12'), /Nhìn ra xa/);
  assert.deepEqual(đọc('s1-se-help-tt11', 'dau'), ['ngua']); assert.equal(obj(svg('s1-se-help-tt11'), 'mau'), 1); assert.match(say('s1-se-help-tt11'), /cúi/);
  assert.deepEqual(đọc('s1-se-help-tt12', 'kinh2'), ['co']); assert.match(say('s1-se-help-tt12'), /^Chuyền nhẹ/);
});
