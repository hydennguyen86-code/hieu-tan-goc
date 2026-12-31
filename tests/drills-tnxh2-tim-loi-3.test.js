/* Bộ luyện Tự nhiên và Xã hội 2 tìm chỗ nhầm và đổi một dữ kiện, phần 3 (drills/tnxh2-tim-loi-3.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh2-tim-loi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh2TimLoi3Drills);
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

test('khung: 4 bộ, 8 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^s2-(fl|hs|ts|tr)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['tt5', 'tt6', 'tt7', 'tt8'].map((k) => l.key + '-' + k));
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
      [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback]), ...(q.figure ? [q.figure.alt] : [])].forEach((t) => { assert.ok(t[g] && t[g].trim(), q.id); assert.doesNotMatch(t[g], /[<>]|Con đã|113|114|115/, q.id); if (g === 'en') assert.doesNotMatch(t.en.replace(/Bình/g, ''), VI, q.id); });
      const re = new RegExp('(^|[^\\dA-Za-zÀ-ỹ])' + ok(q).text[g].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\dA-Za-zÀ-ỹ])', 'i');
      q.options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback[g], re, q.id));
    });
    if (q.figure) { assert.ok([...q.figure.svg.matchAll(/font-size="(\d+)"/g)].every((m) => +m[1] >= 22), q.id); assert.doesNotMatch(q.figure.svg, /NaN|undefined/, q.id); }
  });
  assert.equal(QS.filter((q) => q.figure).length, 15);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 10 && n <= 11, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 32 / 3 && ngắn <= 32 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const các = (s) => (ô(s).replace(/(\d) (?=\d{3}(\D|$))/g, '$1').match(/\d+/g) || []).map(Number);
const cột = (id) => D(id).hang.map((r) => các(r[1])[0]);
const tổng = (x) => x.reduce((a, b) => a + b, 0);
const đề = (id) => các(byId[id].prompt.vi);

test('bài của bạn: 3 câu đúng hết, 5 câu có đúng một ô nhầm; ô đem làm phương án sai tự nó đúng', () => {
  const T = QS.filter((q) => q.id.endsWith('tt5')), đếm = {}; assert.equal(T.length, 8);
  T.forEach((q) => { assert.equal(q.data.loai, 'day'); assert.deepEqual(q.data.o.map((x) => ô(x).slice(0, 2)), ['1)', '2)', '3)'], q.id); q.options.forEach((o) => assert.match(o.text.vi, /^(Đúng cả ba ô|Nhầm ở ô [123])$/)); assert.ok(q.options.some((o) => o.text.vi === 'Đúng cả ba ô')); const k = ok(q).text.vi; đếm[k] = (đếm[k] || 0) + 1; });
  assert.deepEqual(đếm, { 'Đúng cả ba ô': 3, 'Nhầm ở ô 1': 1, 'Nhầm ở ô 2': 2, 'Nhầm ở ô 3': 2 });
});

test('đáp án suy ra từ bảng và biểu đồ', () => {
  const giờ = (s) => +/\d+/.exec(s)[0] + (/rưỡi/.test(s) ? 0.5 : 0), chữ = (x) => typeof x === 'string' ? x : x.vi, hàng = (id) => D(id).hang.map((r) => r.map(chữ));
  assert.deepEqual(hàng('s2-fl-safety-tt6').filter((r) => !/đồi|suối/.test(r[2])).map((r) => 'Đường ' + r[0]), [say('s2-fl-safety-tt6')]);
  const [tới, đi] = [5, 1]; assert.match(byId['s2-fl-safety-tt7'].prompt.vi, /5 giờ chiều.*mất 1 giờ/);
  assert.deepEqual(hàng('s2-fl-safety-tt7').filter((r) => giờ(r[1]) + đi < tới).map((r) => 'Nhà ' + r[0]), [say('s2-fl-safety-tt7')]);
  assert.equal(hàng('s2-hs-poison-tt7').filter((r) => /nước lau|thuốc/.test(r[0])).length + ' món', say('s2-hs-poison-tt7'));
  const phút = D('s2-tr-choose-tt6').cot.map((c) => [chữ(c.nhan), c.so + (chữ(c.nhan) === 'Đi bộ' ? 0 : 15)]).sort((a, b) => a[1] - b[1]); assert.equal(phút[0][1], 20); assert.ok(say('s2-tr-choose-tt6').startsWith(phút[0][0])); assert.ok(phút[1][1] > 20);
  const [tàu, bay] = hàng('s2-tr-choose-tt7'); assert.ok(giờ(tàu[1]) > giờ(bay[1])); assert.deepEqual([tàu[2], bay[2], say('s2-tr-choose-tt7')], ['rẻ', 'đắt', 'Muốn đỡ tốn tiền']);
  assert.deepEqual(hàng('s2-tr-choose-tt8').filter((r) => r[2] === 'tấm dốc').map((r) => r[0]), [say('s2-tr-choose-tt8')]);
  const đò = byId['s2-ts-safe-travel-tt7'].prompt.vi.match(/\d+/g).map(Number); assert.ok(đò[1] + 2 > đò[0]); assert.equal(say('s2-ts-safe-travel-tt7'), 'Chờ chuyến sau');
});

test('an toàn: đáp án đúng không bao giờ là việc nguy hiểm', () => {
  assert.match(say('s2-hs-poison-tt8'), /^Không/); assert.match(say('s2-hs-poison-tt6'), /^Chưa/); assert.equal(say('s2-ts-safe-travel-tt8'), 'Phía vỉa hè'); assert.match(say('s2-fl-safety-tt8'), /an toàn/);
  QS.forEach((q) => assert.doesNotMatch(say(q.id) + ' ' + q.explain.vi, /gây nôn|móc họng|uống sữa|lội qua|quay lại lấy/, q.id));
});
