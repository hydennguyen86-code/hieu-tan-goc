/* Bộ luyện thêm cho bốn bài Toán 1, phần 24 (drills/toan1-bai-moi-18.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI bó chục, que rời, thẻ số, kim đồng hồ, ngày, bước chân và thước trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-18.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi18Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(nh|ah|cw|lc)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt11', l.key + '-tt12']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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
const đếm = (s) => [obj(s, 'bo'), obj(s, 'que')];
const khay = (id, k) => svg(id).split('data-khay="' + k + '"')[1].split('data-khay=')[0];
const vật = (id, tên) => { const m = svg(id).match(new RegExp('data-vat="' + tên + '" data-x1="(\\d+)" data-x2="(\\d+)"')); return [+m[1], +m[2]]; };

test('các số đến 100: đếm lại bó chục và que rời, thẻ được khoanh, toa liền sau', () => {
  const [b, r] = đếm(svg('m1-nh-tens-tt11')); assert.deepEqual([b, r], [3, 4]); assert.match(say('m1-nh-tens-tt11'), new RegExp('^Sai.*' + (b * 10 + r))); assert.deepEqual(đọc('m1-nh-tens-tt11', 'dem'), ['70']);
  assert.equal(obj(svg('m1-nh-tens-tt12'), 'bo'), 6); assert.equal(say('m1-nh-tens-tt12'), (6 - +đọc('m1-nh-tens-tt12', 'cat')[0]) * 10 + ' que');
  assert.deepEqual(đọc('m1-nh-compare-tt11', 'khoanh'), [String(Math.max(...đọc('m1-nh-compare-tt11', 'the').map(Number)))]); assert.match(say('m1-nh-compare-tt11'), /^Đúng/);
  assert.match(svg('m1-nh-compare-tt12'), />38<[\s\S]*>39<[\s\S]*>\?</); assert.equal(say('m1-nh-compare-tt12'), 'Số 40');
});

test('cộng, trừ trong phạm vi 100: tính lại từ tranh', () => {
  const [a, b] = ['a', 'b'].map((k) => đếm(khay('m1-ah-add-tt11', k))); assert.match(say('m1-ah-add-tt11'), new RegExp('^Sai.*' + ((a[0] + b[0]) * 10 + a[1] + b[1])));
  const c = đếm(khay('m1-ah-add-tt12', 'co')); assert.equal(+đọc('m1-ah-add-tt12', 'dich')[0] - (c[0] * 10 + c[1]), 10); assert.equal(say('m1-ah-add-tt12'), '1 bó chục');
  const rổ = đọc('m1-ah-sub-tt11', 'ro').map(Number), bớt = đọc('m1-ah-sub-tt11', 'bot')[0].split(',').map(Number); assert.equal((rổ[0] - bớt[0]) - (rổ[1] - bớt[1]), 12); assert.equal(rổ[0] - rổ[1], 12); assert.match(say('m1-ah-sub-tt11'), /^Đúng/);
  assert.match(svg('m1-ah-sub-tt12'), />46<[\s\S]*>21</); assert.equal(say('m1-ah-sub-tt12'), 46 - 21 + ' quyển');
});

test('giờ và ngày: cộng giờ, đồng hồ nhanh, đếm từ ngày mai, hết một tuần', () => {
  const g = +đọc('m1-cw-clock-tt11', 'kim')[0].split(',')[1] + +đọc('m1-cw-clock-tt11', 'them')[0]; assert.equal(g, 5); assert.match(say('m1-cw-clock-tt11'), /^Đúng.*5/);
  assert.equal(say('m1-cw-clock-tt12'), +đọc('m1-cw-clock-tt12', 'kim')[0].split(',')[1] - +đọc('m1-cw-clock-tt12', 'nhanh')[0] + ' giờ');
  assert.match(say('m1-cw-week-tt11'), new RegExp('^Sai.*' + (đọc('m1-cw-week-tt11', 'dem').length - 1)));
  assert.equal(+đọc('m1-cw-week-tt12', 'them')[0] % 7, 0); assert.equal(say('m1-cw-week-tt12'), 'Thứ Năm');
});

test('độ dài: bước ngắn thì nhiều bước, so bằng kẹp, sát mép thước, đo hai lần', () => {
  const [an, vy] = đọc('m1-lc-compare-tt11', 'buoc').map(Number); assert.ok(vy > an); assert.match(say('m1-lc-compare-tt11'), /ngắn hơn/);
  const dài = (id, v) => vật(id, v)[1] - vật(id, v)[0]; assert.deepEqual([dài('m1-lc-compare-tt12', 'thuoc') / 50, dài('m1-lc-compare-tt12', 'hop') / 50], [6, 5]); assert.deepEqual(đọc('m1-lc-compare-tt12', 'kep'), ['6', '5']); assert.match(say('m1-lc-compare-tt12'), /^Không/);
  assert.ok(dài('m1-lc-ruler-tt11', 'bang') > 6 * 34); assert.match(say('m1-lc-ruler-tt11'), /^Sai, dài hơn 6/);
  assert.deepEqual(đọc('m1-lc-ruler-tt12', 'lan'), ['1', '2']); assert.equal(say('m1-lc-ruler-tt12'), dài('m1-lc-ruler-tt12', 'bang') / 34 + ' cm');
});
