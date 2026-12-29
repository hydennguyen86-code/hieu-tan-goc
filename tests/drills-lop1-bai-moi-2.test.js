/* Bộ luyện cho bốn bài lớp 1 mới, phần 2 (drills/toan1-, tnxh1-bai-moi-2.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI hạt, xu, tem và đọc góc kim đồng hồ trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-2.js', 'drills/tnxh1-bai-moi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi2Drills, ...KL.tnxh1BaiMoi2Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m1-(ah|cw)|s1-(fh|sc))-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt1', l.key + '-tt2']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const số = (t) => +/\d+/.exec(t)[0];
const tính = (id, n, sai) => { assert.equal(số(say(id)), n, id); assert.equal(số(no(byId[id]).text.vi), sai, id); byId[id].options.forEach((o) => assert.ok(o.svg.includes('>' + số(o.text.vi) + '<'), id)); };
const chụcLẻ = (s) => { const t = obj(s, 'ten'); return [t, count(s, 'class="obj-one')]; };

test('cộng, trừ: đếm lại bó chục và vật rời trong tranh', () => {
  const [xanh, vàng] = svg('m1-ah-add-tt1').split('x1="200"').map(chụcLẻ);
  assert.equal(count(svg('m1-ah-add-tt1'), 'class="obj-in"'), 10 * (xanh[0] + vàng[0]));
  tính('m1-ah-add-tt1', 10 * (xanh[0] + vàng[0]) + xanh[1] + vàng[1], 10 * xanh[0] + xanh[1] + vàng[1]);
  const [bàn, hộp] = svg('m1-ah-add-tt2').split('fill="#e7c9a0"').map(chụcLẻ); assert.deepEqual([bàn, hộp], [[4, 5], [3, 0]]);
  assert.equal(count(svg('m1-ah-add-tt2'), 'class="obj-in"'), 70); tính('m1-ah-add-tt2', 45 + 30, 45 + 3);
  const s = svg('m1-ah-sub-tt1'), [t, u] = chụcLẻ(s), ra = count(s, 'class="obj-one out"'); assert.equal(count(s, 'class="obj-in"'), 10 * t); assert.equal(ra, 4);
  tính('m1-ah-sub-tt1', 10 * t + u - ra, 10 * (t - ra) + u);
  const [c, l] = chụcLẻ(svg('m1-ah-sub-tt2')); assert.match(byId['m1-ah-sub-tt2'].prompt.vi, new RegExp((10 * c + l) + ' trang.* 21 trang')); assert.ok(svg('m1-ah-sub-tt2').includes('>' + (10 * c + l) + '<')); tính('m1-ah-sub-tt2', 10 * c + l - 21, 10 * c + l + 21);
});

test('đồng hồ và lịch: đọc góc kim, tính ngày trên vòng 7 ngày', () => {
  const kim = (s) => ['short', 'long'].map((k) => +new RegExp('data-hand="' + k + '" data-deg="([\\d.]+)"').exec(s)[1]);
  assert.match(svg('m1-cw-clock-tt1'), />2 giờ chiều</); assert.deepEqual(kim(ok(byId['m1-cw-clock-tt1']).svg), [60, 0]);
  const [g, p] = kim(no(byId['m1-cw-clock-tt1']).svg); assert.equal(p, 60); assert.equal(g, p / 12, 'kim ngắn nhích đúng theo kim dài');
  const giờ = kim(svg('m1-cw-clock-tt2'))[0] / 30; assert.equal(số(byId['m1-cw-clock-tt2'].prompt.vi), giờ);
  assert.equal(số(say('m1-cw-clock-tt2')), giờ - 1); byId['m1-cw-clock-tt2'].options.forEach((o) => assert.deepEqual(kim(o.svg), [số(o.text.vi) * 30, 0]));
  const N = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], ngày = (t) => N.findIndex((n) => t.includes(n)), lệch = (id, d, nay) => { const q = byId[id], i = ngày(nay); assert.equal(ngày(ok(q).text.vi), (i + d + 7) % 7, id); assert.equal(ngày(no(q).text.vi), (i - d + 7) % 7, id); q.options.forEach((o) => assert.ok(o.svg.includes('>' + N[ngày(o.text.vi)] + '<'), id)); };
  lệch('m1-cw-week-tt1', -1, byId['m1-cw-week-tt1'].prompt.vi); lệch('m1-cw-week-tt2', 1, /ghi (.*?)\. Lan/.exec(byId['m1-cw-week-tt2'].figure.alt.vi)[1]);
});

test('gia đình, trường học: đáp án khớp bài; bé không tự làm việc nguy hiểm', () => {
  Object.entries({ 's1-fh-care-tt1': 'Để vào giỏ', 's1-fh-care-tt2': 'Túi rau nhỏ', 's1-fh-safety-tt1': 'Hỏi người lớn', 's1-fh-safety-tt2': 'Chờ sàn khô', 's1-sc-places-people-tt1': 'Cô chú thư viện', 's1-sc-places-people-tt2': 'Trả về giỏ bóng', 's1-sc-safe-play-tt1': 'Chờ bạn ra', 's1-sc-safe-play-tt2': 'Vào báo thầy cô' }).forEach(([k, v]) => assert.equal(say(k), v));
  assert.match(svg('s1-fh-care-tt1'), /data-part="mud"/); assert.match(svg('s1-fh-safety-tt2'), /data-part="wet"/); assert.doesNotMatch(svg('s1-fh-safety-tt1'), /<text/);
  assert.equal(obj(svg('s1-sc-safe-play-tt1'), 'person'), 2); assert.equal(obj(svg('s1-sc-safe-play-tt2'), 'person'), 3); assert.equal(obj(svg('s1-sc-places-people-tt1'), 'person'), 0, 'tranh thư viện không vẽ sẵn người trả lời');
});
