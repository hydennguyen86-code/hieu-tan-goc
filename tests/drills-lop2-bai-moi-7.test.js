/* Bộ luyện cho hai bài Toán 2 mới, phần 7 (drills/toan2-bai-moi-7.js): 4 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-7.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2BaiMoi7Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct);
const say = (id) => ok(byId[id]).text.vi;
const D = (id) => byId[id].data;
const words = (s) => s.trim().split(/\s+/).length;
const num = (s) => +/\d+/.exec(s.replace(/(\d) (?=\d{3})/g, '$1'))[0];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
/** Đáp án và hai lỗi hay gặp, tính bằng số. */
const is = (id, v, sai) => {
  assert.equal(num(say(id)), v, id);
  assert.deepEqual(byId[id].options.filter((o) => !o.correct).map((o) => num(o.text.vi)).sort((a, b) => a - b), sai.slice().sort((a, b) => a - b), id);
};

test('khung: 2 bộ, 4 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(et|lr)-/.test(s.id));
  assert.equal(SETS.length, 2); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 4);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['de1', 'de2', 'tt1', 'tt2'].map((k) => l.key + '-' + k));
    qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
  }));
});

test('câu ngắn, 3 đáp án, song ngữ, chữ trong hình to; gợi ý không đọc ra đáp án', () => {
  QS.forEach((q) => {
    assert.equal(q.options.length, 3, q.id); assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.ok(words(q.prompt.vi) <= 22, q.id); assert.ok(words(q.explain.vi) <= 25, q.id);
    q.options.forEach((o) => { assert.ok(words(o.text.vi) <= 6, q.id + ' ' + o.text.vi); assert.ok(words(o.feedback.vi) <= 25, q.id); });
    ['vi', 'en'].forEach((g) => {
      assert.equal(new Set(q.options.map((o) => o.text[g])).size, 3, q.id);
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]|Con đã|113|114|115/, q.id); if (g === 'en') assert.doesNotMatch(t.en.replace(/Tú|Bình/g, ''), VI, q.id); });
      const re = new RegExp('(^|[^\\dA-Za-zÀ-ỹ])' + ok(q).text[g].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\dA-Za-zÀ-ỹ])', 'i');
      q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback[g], re, q.id));
    });
    if (q.figure) { assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 22), q.id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
  assert.equal(QS.filter((q) => q.figure).length, 13);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 5 && n <= 6, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 16 / 3 && ngắn <= 16 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const số = (c) => +ô(c).replace(/\D/g, '');
const cột = (id) => D(id).hang.map((r) => số(r[1]));
/** Tính từ trái sang phải, từng phép một. */
const tính = (s) => { const t = s.match(/\d+|[+−]/g); return t.slice(1).reduce((a, x, i) => (i % 2 ? (t[i] === '+' ? a + +x : a - +x) : a), +t[0]); };
const đề = (id) => /\d+ [+−] \d+ [+−] \d+/.exec(byId[id].prompt.vi)[0];

test('ước lượng: đáp án bằng số nhóm chục trong hình', () => {
  const nhóm = (id) => { assert.equal(D(id).moiHinh, 10, id); return D(id).hang.map((r) => r.soHinh); };
  const trứng = nhóm('m2-et-estimate-de1').reduce((a, b) => a + b, 0) * 10; is('m2-et-estimate-de1', trứng, [trứng - 20, trứng + 20]);
  const [một, hàng] = cột('m2-et-estimate-de2'); assert.equal(một, 10); is('m2-et-estimate-de2', một * hàng, [một + hàng, một * (hàng - 2)]);
  is('m2-et-estimate-tt1', 60 / 10, [10, 5]);
  const sỏi = D('m2-et-sense-de1').hang; assert.equal(say('m2-et-sense-de1').split(' ').pop(), ô(sỏi.find((r) => số(r[1]) === 10)[0])); assert.equal(sỏi.filter((r) => số(r[1]) === 10).length, 1);
  const cá = byId['m2-et-sense-de2'].options.map((o) => [Math.abs(num(o.text.vi) - 40), !!o.correct]); cá.forEach(([d, đúng]) => assert.equal(d < 5, đúng));
  const [to, nhỏ] = nhóm('m2-et-sense-tt1'); assert.ok(nhỏ > to); assert.match(say('m2-et-sense-tt1'), /^Không/);
  assert.match(say('m2-et-estimate-tt2'), /^Tốt/); is('m2-et-sense-tt2', 40, [60, 20]);
});

test('hai dấu tính: tính lại từ trái sang phải; lỗi là làm bên phải trước hoặc dừng sau bước một', () => {
  ['de1', 'de2'].forEach((k) => { const id = 'm2-lr-compute-' + k, [a, b, c] = đề(id).match(/\d+/g).map(Number); is(id, tính(đề(id)), [a - (b + c), a - b]); });
  const [a, b, c] = cột('m2-lr-compute-tt1'); is('m2-lr-compute-tt1', a - b + c, [a - b - c, a - b]);
  const [d, e, f] = cột('m2-lr-story-tt1'); is('m2-lr-story-tt1', d - e - f, [d - e + f, d - e]);
  assert.equal(tính('60 − 20 + 15'), 55); assert.equal(say('m2-lr-compute-tt2'), 'Bước 2 phải cộng 15');
  assert.equal(say('m2-lr-story-de1'), '18 − 6 + 9'); assert.equal(say('m2-lr-story-de2'), '29 + 14 − 11');
  assert.equal(num(say('m2-lr-story-tt2')), tính('36 − 10 + 5') - tính('36 − 10 − 5'));
});
