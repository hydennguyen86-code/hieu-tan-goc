/* Bộ luyện thêm cho bốn bài lớp 1, phần 16 (drills/toan1-bai-moi-14.js, tnxh1-bai-moi-11.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI số ô, số lỗ, kiểu mỏ, hình lá, chiều gió, thời tiết và cột ngày trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-14.js', 'drills/tnxh1-bai-moi-11.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi14Drills, ...KL.tnxh1BaiMoi11Drills]);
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

test('ghép hình: đếm miếng, chỗ hẹp, gấp đôi rồi đục, cắt chéo', () => {
  const m = 'm1-ms-fit-tt7'; assert.equal(+/\d+/.exec(say(m))[0], +đọc(m, 'khung') / +đọc(m, 'dai')); assert.equal(+/\d+/.exec(no(byId[m]).text.vi)[0], +đọc(m, 'khung'));
  assert.equal(say('m1-ms-fit-tt8'), 'Cắt bớt gạch');
  const g = 'm1-ms-make-tt7'; assert.equal(đồ(svg(g), 'lo'), 1); assert.equal(+/\d+/.exec(say(g))[0], đồ(svg(g), 'lo') * 2); assert.equal(đồ(ok(byId[g]).svg, 'lo'), 2); assert.equal(đồ(no(byId[g]).svg, 'lo'), 1);
  const cắt = [...svg('m1-ms-make-tt8').matchAll(/data-cat="(\w+)"/g)].map((x) => x[1]); assert.equal(say('m1-ms-make-tt8'), 'Đường ' + 'AB'[cắt.indexOf('cheo')]);
});

test('cây và con vật: mỏ dài tới đáy hoa, lá cùng hình, đất ướt thì không tưới, hoa trên cây', () => {
  const tìm = (id, tên, v) => [...svg(id).matchAll(new RegExp('data-' + tên + '="(\\w),(\\w+)"', 'g'))].filter((x) => x[2] === v).map((x) => x[1]);
  assert.deepEqual(['Chim ' + tìm('s1-pa-parts-tt7', 'mo', 'dai')], [say('s1-pa-parts-tt7')]); assert.deepEqual(['Cây ' + tìm('s1-pa-parts-tt8', 'cay', đọc('s1-pa-parts-tt8', 'la'))], [say('s1-pa-parts-tt8')]);
  assert.equal(đọc('s1-pa-care-tt7', 'dat'), 'am'); assert.equal(say('s1-pa-care-tt7'), 'Cắm que đỡ cây');
  assert.match(svg('s1-pa-care-tt8'), /data-hoa="cay,tuoi"/); assert.match(svg('s1-pa-care-tt8'), /data-hoa="lo,heo"/); assert.equal(say('s1-pa-care-tt8'), 'Để hoa trên cây');
});

test('thời tiết: gió tới từ phía ngược lại, nhìn trời thật, đường bùn, nơi sắp đến', () => {
  assert.equal(đọc('s1-we-observe-tt7', 'bay'), 'phai'); assert.equal(say('s1-we-observe-tt7'), 'Từ bên trái');
  assert.equal(đọc('s1-we-observe-tt8', 'tuong'), 'nang'); assert.equal(đọc('s1-we-observe-tt8', 'ngoai'), 'mua'); assert.equal(say('s1-we-observe-tt8'), 'Sai, đang mưa');
  assert.equal(đọc('s1-we-prepare-tt7', 'duong'), 'bun'); assert.equal(say('s1-we-prepare-tt7'), 'Đôi ủng');
  assert.equal(đọc('s1-we-prepare-tt8', 'day'), 'nang'); assert.equal(đọc('s1-we-prepare-tt8', 'kia'), 'mua'); assert.equal(say('s1-we-prepare-tt8'), 'Áo mưa');
});

test('trường học: đúng cột ngày, đúng cửa, hỏi rồi đợi, sàn ướt đi chậm', () => {
  assert.match(svg('s1-sc-places-people-tt7'), /data-thu="5,ve"/); assert.match(byId['s1-sc-places-people-tt7'].prompt.vi, /Thứ Năm/); assert.equal(say('s1-sc-places-people-tt7'), 'Hộp màu vẽ');
  assert.match(byId['s1-sc-places-people-tt8'].figure.alt.vi, /Biển cửa B vẽ miếng băng/); assert.equal(say('s1-sc-places-people-tt8'), 'Cửa B');
  assert.equal(say('s1-sc-safe-play-tt7'), 'Hỏi, rồi đợi bạn'); assert.equal(count(svg('s1-sc-safe-play-tt8'), 'data-part="uot"'), 2); assert.equal(say('s1-sc-safe-play-tt8'), 'Đi chậm từng bước');
});
