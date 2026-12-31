/* Bộ luyện thêm cho bốn bài Tự nhiên và Xã hội 1, phần 25 (drills/tnxh1-bai-moi-16.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI thẻ lớp, mũi tên, thứ tự tranh, khăn, cán chảo, rào và hướng nhìn trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-16.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi16Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(sc|cm|fh|rs)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 8);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 16 / 3 && d.filter((x) => x < 0).length <= 16 / 3, l + ' ' + d.join());
  });
});

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);

test('trường học: thẻ 1B trước cửa 1A, phòng dời sang phải, sân chia đôi, báo thầy cô', () => {
  assert.deepEqual(đọc('s1-sc-places-people-tt11', 'lop'), ['1B']); assert.match(svg('s1-sc-places-people-tt11'), />1A</); assert.match(say('s1-sc-places-people-tt11'), /^Chưa.*1A/);
  assert.deepEqual([đọc('s1-sc-places-people-tt12', 'huong')[0], đọc('s1-sc-places-people-tt12', 'phong')[0]], ['trai', 'phai']); assert.match(ok(byId['s1-sc-places-people-tt12']).svg, /data-huong="phai"/); assert.match(no(byId['s1-sc-places-people-tt12']).svg, /data-huong="trai"/);
  assert.deepEqual(đọc('s1-sc-safe-play-tt11', 'vach'), ['co']); assert.match(say('s1-sc-safe-play-tt11'), /^Ổn/);
  assert.equal(obj(svg('s1-sc-safe-play-tt12'), 'mu'), 1); assert.match(say('s1-sc-safe-play-tt12'), /thầy cô/);
});

test('nơi con sống: chợ phải trước nhà, lúa mì làm ra bột, còn giấy kẹo, vòi đang chảy', () => {
  assert.deepEqual(đọc('s1-cm-places-jobs-tt11', 'thutu'), ['ruong,nha,cho']); assert.match(say('s1-cm-places-jobs-tt11'), /^Chưa, chợ trước nhà/);
  assert.ok(obj(svg('s1-cm-places-jobs-tt12'), 'lua') > 0); assert.match(ok(byId['s1-cm-places-jobs-tt12']).svg, /obj-bot/); assert.match(say('s1-cm-places-jobs-tt12'), /Bột/);
  assert.equal(obj(svg('s1-cm-care-customs-tt11'), 'giay'), 2); assert.match(say('s1-cm-care-customs-tt11'), /^Chưa.*giấy/);
  assert.equal(say('s1-cm-care-customs-tt12'), 'Khoá vòi lại');
});

test('gia đình: áo ướt, khăn riêng, kéo trên bàn thấp, cán chảo xoay vào trong', () => {
  assert.deepEqual(đọc('s1-fh-care-tt11', 'ao'), ['uot']); assert.match(say('s1-fh-care-tt11'), /^Chưa.*ướt/);
  assert.deepEqual(đọc('s1-fh-care-tt12', 'khan'), ['Bi,uot', 'Na,kho']); assert.equal(say('s1-fh-care-tt12'), 'Khăn của Bi');
  assert.equal(obj(svg('s1-fh-safety-tt11'), 'keo'), 1); assert.deepEqual(đọc('s1-fh-safety-tt11', 'ban'), ['thap']); assert.match(say('s1-fh-safety-tt11'), /^Chưa/);
  assert.deepEqual(đọc('s1-fh-safety-tt12', 'can'), ['ngoai', 'trong']); assert.match(ok(byId['s1-fh-safety-tt12']).svg, /data-can="trong"/);
});

test('đi đường: lối tạm có rào, đứng yên vẫy tay, tránh xe tải, nhìn nốt bên phải', () => {
  assert.deepEqual(đọc('s1-rs-walk-tt11', 'loi'), ['tam']); assert.equal(obj(svg('s1-rs-walk-tt11'), 'rao'), 1); assert.match(say('s1-rs-walk-tt11'), /^Đúng/);
  assert.match(say('s1-rs-walk-tt12'), /đứng yên/); assert.equal(obj(svg('s1-rs-walk-tt12'), 'car'), 1);
  assert.equal(obj(svg('s1-rs-cross-tt11'), 'taixe'), 1); assert.deepEqual(đọc('s1-rs-cross-tt11', 'cho'), ['thoang']); assert.match(say('s1-rs-cross-tt11'), /^Đúng/);
  assert.deepEqual([đọc('s1-rs-cross-tt12', 'nhin')[0], đọc('s1-rs-cross-tt12', 'xe')[0]], ['trai', 'phai']); assert.equal(say('s1-rs-cross-tt12'), 'Nhìn bên phải');
});
