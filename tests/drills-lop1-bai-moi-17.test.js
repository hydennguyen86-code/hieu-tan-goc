/* Bộ luyện thêm cho sáu bài lớp 1, phần 17 (drills/tnxh1-bai-moi-12.js): 12 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐỌC LẠI đèn đường, nhãn hũ, giọt nước, số lần vận động, lối đi và mức âm lượng trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-12.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh1BaiMoi12Drills);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 12);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 24 / 3 && d.filter((x) => x < 0).length <= 24 / 3, l + ' ' + d.join());
  });
});

const đọc = (id, tên) => new RegExp('data-' + tên + '="([^"]+)"').exec(svg(id))[1];

test('đi đường: hàng một, ô che mặt, dải đất giữa đường, xe cứu thương', () => {
  assert.equal(say('s1-rs-walk-tt7'), 'Đi hàng một'); assert.equal(đọc('s1-rs-walk-tt8', 'o'), 'thap'); assert.equal(say('s1-rs-walk-tt8'), 'Nâng ô cao lên');
  assert.equal(đọc('s1-rs-cross-tt7', 'den'), 'do'); assert.equal(đọc('s1-rs-cross-tt7', 'dung'), 'giua'); assert.equal(say('s1-rs-cross-tt7'), 'Đứng đợi ở đây');
  assert.equal(đọc('s1-rs-cross-tt8', 'den'), 'xanh'); assert.equal(đọc('s1-rs-cross-tt8', 'xe'), 'cuuthuong'); assert.equal(say('s1-rs-cross-tt8'), 'Đợi xe đi qua');
});

test('gia đình: đọc nhãn, lau khô, đồ nhỏ dễ hóc, ghế có bánh xe', () => {
  const nhãn = /Hũ A dán nhãn (.+?)\. Hũ B dán nhãn (.+?)\./.exec(byId['s1-fh-care-tt7'].figure.alt.vi).slice(1); assert.equal(say('s1-fh-care-tt7'), 'Hũ ' + 'AB'[nhãn.indexOf('Đường')]);
  assert.ok(obj(svg('s1-fh-care-tt8'), 'giot') > 0); assert.equal(obj(ok(byId['s1-fh-care-tt8']).svg, 'giot'), 0); assert.ok(obj(no(byId['s1-fh-care-tt8']).svg, 'giot') > 0);
  assert.equal(say('s1-fh-safety-tt7'), 'Chiếc vòng to'); assert.equal(đọc('s1-fh-safety-tt8', 'ghe'), 'banhxe'); assert.equal(say('s1-fh-safety-tt8'), 'Nhờ người lớn');
});

test('cơ thể khoẻ: mặt trong răng, rửa quả, hai vai, đếm lần vận động', () => {
  assert.equal(obj(svg('s1-hb-hygiene-tt7'), 'ban'), 18); assert.equal(say('s1-hb-hygiene-tt7'), 'Mặt trong răng'); assert.equal(say('s1-hb-hygiene-tt8'), 'Rửa dưới vòi'); assert.equal(say('s1-hb-habits-tt7'), 'Đeo cả hai vai');
  const Q = byId['s1-hb-habits-tt8'], cần = +/đủ (\d) lần/.exec(Q.prompt.vi)[1], thiếu = [...svg(Q.id).matchAll(/data-ngay="([^,"]+),(\d)"/g)].filter((m) => +m[2] < cần).map((m) => 'Thứ ' + m[1]);
  assert.deepEqual(thiếu, [say(Q.id)]);
});

test('nơi em sống: từ ruộng tới chợ, thư viện, để dép, không giẫm hoa', () => {
  assert.equal(say('s1-cm-places-jobs-tt7'), 'Ruộng rau'); assert.match(byId['s1-cm-places-jobs-tt8'].figure.alt.vi, /Nơi A có biển Thư viện/); assert.equal(say('s1-cm-places-jobs-tt8'), 'Nơi A');
  assert.equal(đọc('s1-cm-care-customs-tt7', 'dep'), '4'); assert.equal(say('s1-cm-care-customs-tt7'), 'Cởi dép ra');
  const [lối] = đọc('s1-cm-care-customs-tt8', 'loi').split(','); assert.equal(no(byId['s1-cm-care-customs-tt8']).text.vi, 'Lối ' + lối);
});

test('bộ phận cơ thể, giác quan: đáp án đúng chỗ trong tranh', () => {
  assert.equal(đọc('s1-bp-parts-tt7', 'che'), 'mui,mieng'); assert.equal(đọc('s1-bp-parts-tt8', 'dem'), 'goi');
  const mức = [...svg('s1-se-habits-tt8').matchAll(/data-am="(\w),(\d)"/g)].sort((a, b) => a[2] - b[2]); assert.equal(say('s1-se-habits-tt8'), 'Mức ' + mức[0][1]);
  Object.entries({ 's1-bp-parts-tt7': 'Mũi và miệng', 's1-bp-parts-tt8': 'Đầu gối', 's1-bp-team-tt7': 'Hai tay', 's1-bp-team-tt8': 'Nhờ Mai mở', 's1-se-habits-tt7': 'Trong hộp kính', 's1-se-help-tt7': 'Báo người lớn', 's1-se-help-tt8': 'Nhờ người lớn thử' }).forEach(([k, v]) => assert.equal(say(k), v));
});
