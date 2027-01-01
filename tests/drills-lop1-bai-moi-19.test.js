/* Bộ luyện thêm cho năm bài Tự nhiên và Xã hội 1, phần 19 (drills/tnxh1-bai-moi-13.js): 10 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI số chân, đất ướt hay khô, bóng người, dây giày, giờ đóng cửa và số bát trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-13.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi13Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(pa|we|sc|cm|fh)-/.test(s.id));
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

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);
const số = (v) => +/\d+/.exec(v)[0];

test('cây và con vật: con nào cũng có cánh, hai chân một con gà, đất ướt thì chưa tưới', () => {
  assert.equal(count(svg('s1-pa-parts-tt9'), 'data-part="canh"'), 2); assert.match(byId['s1-pa-parts-tt9'].figure.alt.vi, /gà/); assert.match(say('s1-pa-parts-tt9'), /^Đúng/);
  const chân = obj(svg('s1-pa-parts-tt10'), 'chan'); assert.equal(chân / 2, số(say('s1-pa-parts-tt10'))); assert.equal(chân, số(no(byId['s1-pa-parts-tt10']).text.vi));
  const đất = đọc('s1-pa-care-tt9', 'dat'); assert.deepEqual(đất, ['kho', 'uot']); assert.equal(say('s1-pa-care-tt9'), 'Sai, chậu ' + 'AB'[đất.indexOf('uot')] + ' ướt');
  assert.match(svg('s1-pa-care-tt10'), /data-part="sun"/); assert.equal(say('s1-pa-care-tt10'), 'Xem đất thường hơn');
});

test('thời tiết: đường khô có bóng là nắng, gió to thì mũ dễ bay', () => {
  assert.equal(count(svg('s1-we-observe-tt10'), 'data-part="bong"'), 3); assert.equal(say('s1-we-observe-tt10'), 'Đang nắng');
  assert.match(byId['s1-we-observe-tt9'].figure.alt.vi, /cành cây .*nghiêng/); assert.match(say('s1-we-observe-tt9'), /^Sai/);
  assert.match(say('s1-we-prepare-tt9'), /^Chưa/); assert.match(byId['s1-we-prepare-tt10'].figure.alt.vi, /không bay/); assert.equal(say('s1-we-prepare-tt10'), 'Con diều');
});

test('trường học: sách rách, dây giày tuột, bóng ngoài cổng', () => {
  assert.match(svg('s1-sc-places-people-tt9'), /data-part="rach"/); assert.match(say('s1-sc-places-people-tt9'), /^Đúng/); assert.equal(say('s1-sc-places-people-tt10'), 'Nhờ thầy cô');
  assert.deepEqual(đọc('s1-sc-safe-play-tt9', 'day'), ['buoc', 'tuot']); assert.match(say('s1-sc-safe-play-tt9'), /^Chưa/); assert.equal(say('s1-sc-safe-play-tt10'), 'Nhờ thầy cô lấy');
});

test('nơi em sống: nơi đóng cửa sớm đi trước, xếp hàng, xin phép', () => {
  const [bưu, chợ] = đọc('s1-cm-places-jobs-tt10', 'dong').map(Number), giờ = +đọc('s1-cm-places-jobs-tt10', 'gio')[0];
  assert.ok(giờ < bưu && bưu < chợ); assert.equal(say('s1-cm-places-jobs-tt10'), 'Bưu điện'); assert.match(say('s1-cm-places-jobs-tt9'), /^Đúng/);
  assert.match(say('s1-cm-care-customs-tt9'), /^Sai/); assert.match(say('s1-cm-care-customs-tt10'), /^Xin phép/);
});

test('gia đình: đủ bát cho cả người sắp về, giữ yên, cầu thang trống, canh trên khăn', () => {
  const s = svg('s1-fh-care-tt9'); assert.equal(obj(s, 'bat'), obj(s, 'kid') + 1); assert.match(say('s1-fh-care-tt9'), /^Đúng, đủ bốn/); assert.equal(obj(s, 'bat'), 4);
  assert.equal(say('s1-fh-care-tt10'), 'Xếp nồi xoong'); assert.equal(obj(svg('s1-fh-safety-tt9'), 'gio'), 1); assert.match(say('s1-fh-safety-tt9'), /^Sai/);
  assert.match(svg('s1-fh-safety-tt10'), /data-part="hoi"/); assert.equal(say('s1-fh-safety-tt10'), 'Canh đổ xuống');
});
