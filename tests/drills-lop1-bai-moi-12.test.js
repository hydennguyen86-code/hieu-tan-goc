/* Bộ luyện thêm cho bốn bài lớp 1, phần 12 (drills/toan1-bai-moi-11.js, tnxh1-bai-moi-9.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; TÍNH LẠI diện tích miếng ghép, đếm dấu chân, vũng nước, ngôi sao và đọc lại kim đồng hồ trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-11.js', 'drills/tnxh1-bai-moi-9.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi11Drills, ...KL.tnxh1BaiMoi9Drills]);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 8);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 16 / 3 && d.filter((x) => x < 0).length <= 16 / 3, l + ' ' + d.join());
  });
});

const miếng = (s) => [...s.matchAll(/data-mieng="([^"]+)"/g)].map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)));
const diệnTích = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return t + x * v - u * y; }, 0)) / 2;
const nhóm = (s, tên) => { const i = s.indexOf(tên); return s.slice(i, s.indexOf('</g>', i)); };

test('ghép hình: tính lại diện tích, chỗ đè nhau và số miếng', () => {
  const a = svg('m1-ms-fit-tt5'), [w, h] = /data-khung="(\d+),(\d+)"/.exec(a).slice(1).map(Number);
  const vừa = ['A', 'B'].filter((c) => { const M = miếng(nhóm(a, `data-cap="${c}"`)); assert.equal(M.length, 2); return M.reduce((t, P) => t + diệnTích(P), 0) === w * h; });
  assert.deepEqual(vừa, ['A']); assert.equal(say('m1-ms-fit-tt5'), 'Cặp A');
  const b = miếng(svg('m1-ms-fit-tt6')); assert.equal(b.length, 2);
  const x = (P) => P.map((p) => p[0]); assert.equal(Math.min(...x(b[0])), 110); assert.equal(Math.max(...x(b[1])), 290); assert.ok(Math.max(...x(b[0])) > Math.min(...x(b[1])));
  assert.equal(say('m1-ms-fit-tt6'), 'Sai, còn đè nhau');
  const n = miếng(nhóm(svg('m1-ms-make-tt6'), 'data-hinh="nha"')).length, t = miếng(nhóm(svg('m1-ms-make-tt6'), 'data-hinh="thuyen"')).length; assert.equal(n, t); assert.equal(say('m1-ms-make-tt6'), `Đúng, đều ${n} miếng`);
  assert.equal(count(svg('m1-ms-make-tt5'), 'data-nua="tim"'), 1); assert.equal(say('m1-ms-make-tt5'), 'Một trái tim');
});

test('cây và con vật: dấu chân, món ăn, chuồng thỏ ngoài nắng', () => {
  assert.equal(count(svg('s1-pa-parts-tt5'), 'class="obj-dauga"'), 6); assert.equal(say('s1-pa-parts-tt5'), 'Con gà');
  assert.equal(count(svg('s1-pa-care-tt6'), 'data-chuong="nang"'), 1); assert.equal(count(svg('s1-pa-care-tt6'), 'data-part="bongram"'), 1); assert.equal(say('s1-pa-care-tt6'), 'Dời vào bóng râm');
  assert.equal(say('s1-pa-parts-tt6'), 'Phần quả'); assert.equal(say('s1-pa-care-tt5'), 'Hạt cho chó');
});

test('thời tiết: sân khô rồi ướt, trời có sao, dự báo hai buổi', () => {
  assert.deepEqual([...svg('s1-we-observe-tt5').matchAll(/data-san="(\w+)"/g)].map((m) => m[1]), ['kho', 'uot']); assert.equal(say('s1-we-observe-tt5'), 'Đã có mưa');
  assert.equal(count(svg('s1-we-observe-tt6'), 'data-part="star"'), 9); assert.equal(count(svg('s1-we-observe-tt6'), 'data-part="cloud"'), 0); assert.equal(say('s1-we-observe-tt6'), 'Ít mây');
  assert.equal(say('s1-we-prepare-tt5'), 'Đặt xuống sàn');
  assert.deepEqual([...svg('s1-we-prepare-tt6').matchAll(/data-buoi="(\w+)"/g)].map((m) => m[1]), ['nang', 'mua']); assert.equal(say('s1-we-prepare-tt6'), 'Buổi sáng');
});

test('trường học: giờ trên đồng hồ sớm hơn giờ mở cửa; đưa kéo quay tay cầm về phía bạn', () => {
  assert.match(byId['s1-sc-places-people-tt5'].figure.alt.vi, /kim ngắn chỉ số 8, kim dài chỉ số 12/); assert.match(svg('s1-sc-places-people-tt5'), /data-mo="9"/); assert.equal(say('s1-sc-places-people-tt5'), 'Chưa mở');
  const Q = byId['s1-sc-safe-play-tt5'], đúng = Q.options.find((x) => x.correct); assert.match(đúng.svg, /rotate\(-90\)/); assert.match(no(Q).svg, /rotate\(90\)/); assert.equal(say('s1-sc-safe-play-tt5'), 'Đưa tay cầm trước');
  assert.equal(say('s1-sc-places-people-tt6'), 'Cô chú sửa chữa'); assert.equal(say('s1-sc-safe-play-tt6'), 'Khoảng B');
});
