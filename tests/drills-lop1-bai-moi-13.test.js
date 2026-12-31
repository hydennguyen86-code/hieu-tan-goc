/* Bộ luyện thêm cho sáu bài lớp 1, phần 13 (drills/tnxh1-bai-moi-10.js): 12 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI bảng việc, ngăn tủ, hàng chờ, đèn đường và giờ phim trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-10.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi10Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 6 bộ, 12 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(rs|fh|hb|cm|bp|se)-/.test(s.id));
  assert.equal(SETS.length, 6); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 12);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 12);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 24 / 3 && d.filter((x) => x < 0).length <= 24 / 3, l + ' ' + d.join());
  });
});

const đọc = (id, tên) => new RegExp(`data-${tên}="([^"]+)"`).exec(svg(id))[1];

test('đi đường: cửa xe phía vỉa hè, áo có dải sáng, còn 3 giây thì đợi', () => {
  assert.equal(count(svg('s1-rs-walk-tt5'), 'data-part="xemay"'), 1); assert.match(byId['s1-rs-walk-tt5'].figure.alt.vi, /Cửa A mở ra vỉa hè/); assert.equal(say('s1-rs-walk-tt5'), 'Cửa A');
  assert.match(byId['s1-rs-walk-tt6'].figure.alt.vi, /Áo A màu vàng có dải sáng/); assert.equal(say('s1-rs-walk-tt6'), 'Áo A');
  assert.equal(say('s1-rs-cross-tt5'), 'Lên cầu đi bộ'); assert.ok(+đọc('s1-rs-cross-tt6', 'giay') <= 3); assert.equal(say('s1-rs-cross-tt6'), 'Đúng, đợi thêm');
});

test('gia đình: đọc bảng việc, nhìn đồ trong ngăn, tránh cửa sổ cao và dây rách', () => {
  const xong = đọc('s1-fh-care-tt5', 'xong').split(','); assert.deepEqual(['quet', 'khan', 'tuoi'].filter((v) => !xong.includes(v)), ['tuoi']); assert.equal(say('s1-fh-care-tt5'), 'Tưới cây');
  assert.match(byId['s1-fh-care-tt6'].figure.alt.vi, /Ngăn B đựng các đôi tất/); assert.equal(say('s1-fh-care-tt6'), 'Ngăn B');
  assert.equal(say('s1-fh-safety-tt5'), 'Gọi người lớn'); assert.equal(đọc('s1-fh-safety-tt6', 'day'), 'ho'); assert.equal(say('s1-fh-safety-tt6'), 'Sai, gọi người lớn');
});

test('cơ thể khoẻ: tính lại giờ hết phim', () => {
  const Q = byId['s1-hb-habits-tt5'], bâyGiờ = +/kim ngắn chỉ số (\d+)/.exec(Q.figure.alt.vi)[1], hết = bâyGiờ + +đọc(Q.id, 'phim'); assert.ok(hết > +đọc(Q.id, 'ngu')); assert.equal(say(Q.id), 'Không kịp'); assert.match(ok(Q).feedback.vi, new RegExp(`${hết} giờ`));
  Object.entries({ 's1-hb-hygiene-tt5': 'Nhờ cắt móng tay', 's1-hb-hygiene-tt6': 'Đúng, tay không chạm', 's1-hb-habits-tt6': 'Nhảy theo nhạc' }).forEach(([k, v]) => assert.equal(say(k), v));
});

test('nơi em sống: tiệm sáng đèn, đứng sau người cuối hàng', () => {
  assert.equal(đọc('s1-cm-places-jobs-tt6', 'den'), 'banh'); assert.equal(say('s1-cm-places-jobs-tt6'), 'Người làm bánh'); assert.equal(say('s1-cm-places-jobs-tt5'), 'Chữa cháy');
  assert.match(byId['s1-cm-care-customs-tt6'].figure.alt.vi, /Chỗ B ở sau bạn cuối cùng/); assert.equal(say('s1-cm-care-customs-tt6'), 'Chỗ B'); assert.equal(say('s1-cm-care-customs-tt5'), 'Cất ba lô đi');
});

test('bộ phận cơ thể, giác quan: đáp án đúng chỗ trong tranh', () => {
  assert.equal(đọc('s1-bp-parts-tt6', 'vong'), 'co');
  Object.entries({ 's1-bp-parts-tt5': 'Cằm', 's1-bp-parts-tt6': 'Cổ chân', 's1-bp-team-tt5': 'Đôi mắt', 's1-bp-team-tt6': 'Dùng tay kia', 's1-se-habits-tt5': 'Mũ A', 's1-se-habits-tt6': 'Ngồi thẳng lên', 's1-se-help-tt5': 'Gọi người lớn', 's1-se-help-tt6': 'Rửa tay sạch' }).forEach(([k, v]) => assert.equal(say(k), v));
});
