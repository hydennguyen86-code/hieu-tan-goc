/* Bộ luyện cho bốn bài lớp 1 mới, phần 3 (drills/toan1-, tnxh1-bai-moi-3.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐO LẠI hai đầu mỗi vật, đọc vị trí đồ vật và đếm thức ăn trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-3.js', 'drills/tnxh1-bai-moi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi3Drills, ...KL.tnxh1BaiMoi3Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m1-(lc|ps)|s1-(hb|cm))-/.test(s.id));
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

const vật = (s) => Object.fromEntries([...s.matchAll(/data-vat="([^"]+)" data-x1="([\d.]+)" data-x2="([\d.]+)"/g)].map((m) => [m[1], [+m[2], +m[3]]]));
const dài = ([a, b]) => b - a;

test('độ dài: đo lại hai đầu mỗi vật trong tranh', () => {
  const a = svg('m1-lc-compare-tt1'), v = vật(a), ô = (c) => +new RegExp('width="([\\d.]+)"[^>]*class="obj-' + c + '"').exec(a)[1];
  assert.equal(v.luoc[0], v.chai[0], 'xếp bằng đầu trái'); assert.equal(dài(v.luoc), obj(a, 'to') * ô('to')); assert.equal(dài(v.chai), obj(a, 'nho') * ô('nho'));
  assert.ok(dài(v.luoc) > dài(v.chai) && obj(a, 'to') < obj(a, 'nho')); assert.equal(say('m1-lc-compare-tt1'), 'Chiếc lược');
  const b = vật(svg('m1-lc-compare-tt2')); assert.ok(b.do[1] > b.nau[1] && dài(b.do) < dài(b.nau)); assert.match(say('m1-lc-compare-tt2'), /^Sai/);
  const vạch = (x) => (x - 30) / 34, c = vật(svg('m1-lc-ruler-tt1')); assert.deepEqual(c.hong.map(vạch), [0, 5]); assert.deepEqual(c.trang.map(vạch), [1, 5]); assert.equal(say('m1-lc-ruler-tt1'), 'Phấn hồng');
  const d = vật(svg('m1-lc-ruler-tt2')).ong.map(vạch); assert.deepEqual(d, [2, 9]);
  const e = ['m1-lc-ruler-tt2'].map((id) => [vật(ok(byId[id]).svg).ong, vật(no(byId[id]).svg).ong])[0].map((p) => p.map((x) => (x - 17) / 14)); assert.deepEqual(e, [[0, 7], [2, 9]], 'ống hút trong đáp án vẫn dài 7 cm');
});

test('vị trí: đọc chỗ đứng của đồ vật và bạn nhỏ trong tranh', () => {
  const đồ = [...svg('m1-ps-grid-tt1').matchAll(/data-do="([^"]+)" data-x="(\d+)" data-y="(\d+)"/g)].map((m) => ({ tên: m[1], x: +m[2], y: +m[3] })), tìm = (t) => đồ.find((d) => d.tên === t), h = tìm('đồng hồ'), m = tìm('mũ');
  assert.equal(đồ.length, 6); assert.deepEqual(đồ.filter((d) => d.x === h.x && d.y > h.y && d.x > m.x).map((d) => d.tên), [say('m1-ps-grid-tt1').toLowerCase()]);
  const n = [...svg('m1-ps-grid-tt2').matchAll(/data-ngan="(.)" data-x="(\d+)" data-y="(\d+)"/g)].map((k) => [k[1], +k[2], +k[3]]), X = Math.max(...n.map((k) => k[1])), Y = Math.min(...n.map((k) => k[2]));
  assert.deepEqual(n.filter((k) => k[1] === X && k[2] === Y).map((k) => 'Ngăn ' + k[0]), [say('m1-ps-grid-tt2')]);
  const vịt = [...svg('m1-ps-order-tt1').matchAll(/class="obj-duck" transform="translate\((\d+)/g)].map((k) => +k[1]); assert.equal(vịt.length, 3); assert.deepEqual(vịt, [...vịt].sort((p, q) => p - q)); assert.equal(say('m1-ps-order-tt1'), 'Vịt mũ xanh');
  assert.equal(obj(svg('m1-ps-order-tt2'), 'kid'), 3); assert.equal(say('m1-ps-order-tt2'), 'Bạn ba lô');
});

test('cơ thể, nơi em sống: đếm loại thức ăn; đáp án khớp bài', () => {
  const [A, B] = svg('s1-hb-habits-tt1').split('data-khay="').slice(1).map((s) => ['rice', 'greens', 'drum', 'melon', 'egg'].map((k) => obj(s, k)));
  assert.equal(A.filter(Boolean).length, 4); assert.equal(B.filter(Boolean).length, 2); assert.ok(A.reduce((x, y) => x + y) < B.reduce((x, y) => x + y), 'khay ít loại lại có nhiều món hơn'); assert.equal(say('s1-hb-habits-tt1'), 'Khay A');
  assert.match(svg('s1-hb-hygiene-tt1'), /data-part="mud"/); assert.match(svg('s1-cm-care-customs-tt2'), /data-part="full"/);
  Object.entries({ 's1-hb-hygiene-tt1': 'Cả mu bàn tay', 's1-hb-hygiene-tt2': 'Rửa tay đã', 's1-hb-habits-tt2': 'Tắt phim, đi ngủ', 's1-cm-places-jobs-tt1': 'Ra bưu điện', 's1-cm-places-jobs-tt2': 'Sai, việc rất cần', 's1-cm-care-customs-tt1': 'Hỏi Lan cách gói', 's1-cm-care-customs-tt2': 'Cầm về nhà bỏ' }).forEach(([k, v]) => assert.equal(say(k), v));
});
