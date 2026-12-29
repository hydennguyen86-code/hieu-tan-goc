/* Bộ luyện cho bốn bài lớp 1 mới, phần 4 (drills/toan1-, tnxh1-bai-moi-4.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; đọc kích thước khối, ĐẾM LẠI khối, táo, bi, cá, cốc và đo cờ trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-4.js', 'drills/tnxh1-bai-moi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi4Drills, ...KL.tnxh1BaiMoi4Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m1-(so|wp)|s1-(we|bp))-/.test(s.id));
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

const khối = (s) => [...s.matchAll(/data-khoi="([\d.]+),([\d.]+),([\d.]+)"/g)].map((m) => [+m[1], +m[2], +m[3]]);
const vuông = ([a, b, c]) => a === b && b === c;

test('khối: đọc ba kích thước mỗi khối trong tranh', () => {
  const [a] = khối(svg('m1-so-identify-tt1')); assert.ok(a[0] === a[1] && a[2] > a[0], 'mặt trước vuông, hộp dài'); assert.equal(say('m1-so-identify-tt1'), 'Khối hộp chữ nhật');
  const b = khối(svg('m1-so-identify-tt2')); assert.equal(b.length, 4); assert.equal(b.filter(vuông).length, 3); assert.equal(say('m1-so-identify-tt2'), 'Hộp sữa');
  assert.ok(!vuông(khối(ok(byId['m1-so-identify-tt2']).svg)[0]) && vuông(khối(no(byId['m1-so-identify-tt2']).svg)[0]));
  const c = khối(svg('m1-so-count-tt1')); assert.ok(c.every(vuông)); assert.equal(c.length, 5); assert.equal(say('m1-so-count-tt1'), 4 - (c.length - 4) + ' khối');
  const d = khối(svg('m1-so-count-tt2')); assert.equal(d.length, 5); assert.equal(say('m1-so-count-tt2'), d.filter((k) => !vuông(k)).length + ' khối');
  ['m1-so-count-tt1', 'm1-so-count-tt2'].forEach((id) => byId[id].options.forEach((x) => assert.equal(khối(x.svg).length, parseInt(x.text.vi, 10), id)));
});

test('bài toán có lời văn: đếm lại vật trong tranh rồi tính', () => {
  const a = svg('m1-wp-choose-tt1'); assert.equal(say('m1-wp-choose-tt1'), obj(a, 'do') + ' trừ ' + obj(a, 'xanh'));
  const b = svg('m1-wp-choose-tt2'); assert.equal(say('m1-wp-choose-tt2'), obj(b, 'bixanh') + ' cộng ' + obj(b, 'bido')); assert.equal(obj(ok(byId['m1-wp-choose-tt2']).svg, 'bixanh') + obj(ok(byId['m1-wp-choose-tt2']).svg, 'bido'), 8);
  assert.equal(obj(svg('m1-wp-answer-tt1'), 'ca'), 17); assert.equal(say('m1-wp-answer-tt1'), 17 - 5 + ' con cá');
  const c = svg('m1-wp-answer-tt2'); assert.equal(obj(c, 'ban'), 9); assert.equal(say('m1-wp-answer-tt2'), obj(c, 'ban') - obj(c, 'coc') + ' cái cốc');
  [['m1-wp-answer-tt1', 'ca'], ['m1-wp-answer-tt2', 'coc']].forEach(([id, k]) => byId[id].options.forEach((x) => assert.equal(obj(x.svg, k), parseInt(x.text.vi, 10), id)));
});

test('thời tiết, cơ thể: dấu hiệu trong tranh khớp đáp án', () => {
  const a = svg('s1-we-observe-tt1'); assert.match(a, /data-part="sun"/); assert.doesNotMatch(a, /data-part="rain"/);
  const góc = Object.fromEntries([...svg('s1-we-observe-tt2').matchAll(/data-san="(.)" data-goc="(\d+)"/g)].map((m) => [m[1], +m[2]])); assert.equal(say('s1-we-observe-tt2'), góc.A < góc.B ? 'Sân A' : 'Sân B');
  assert.match(svg('s1-we-prepare-tt1'), /data-part="sun"/); assert.match(svg('s1-we-prepare-tt2'), /data-part="rain"/); assert.equal(obj(svg('s1-bp-team-tt2'), 'crutch'), 2);
  Object.entries({ 's1-we-observe-tt1': 'Đang có nắng', 's1-we-prepare-tt1': 'Áo khoác dày', 's1-we-prepare-tt2': 'Áo mưa', 's1-bp-parts-tt1': 'Phần mình', 's1-bp-parts-tt2': 'Khuỷu tay', 's1-bp-team-tt1': 'Giúp khỏi ngã', 's1-bp-team-tt2': 'Mở cửa giúp' }).forEach(([k, v]) => assert.equal(say(k), v));
});
