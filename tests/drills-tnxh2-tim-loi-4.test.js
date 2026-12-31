/* Bộ luyện Tự nhiên và Xã hội 2 tìm chỗ nhầm và đổi một dữ kiện, phần 4 (drills/tnxh2-tim-loi-4.js): 6 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh2-tim-loi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh2TimLoi4Drills);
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

test('khung: 3 bộ, 6 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^s2-(fw|ev|hc)-/.test(s.id));
  assert.equal(SETS.length, 3); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 6);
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
  assert.equal(QS.filter((q) => q.figure).length, 10);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n === 8, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 24 / 3 && ngắn <= 24 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const các = (s) => (ô(s).replace(/(\d) (?=\d{3}(\D|$))/g, '$1').match(/\d+/g) || []).map(Number);
const cột = (id) => D(id).hang.map((r) => các(r[1])[0]);
const tổng = (x) => x.reduce((a, b) => a + b, 0);
const đề = (id) => các(byId[id].prompt.vi);

test('bài của bạn: 2 câu đúng hết, 4 câu có đúng một ô nhầm; ô đem làm phương án sai tự nó đúng', () => {
  const T = QS.filter((q) => q.id.endsWith('tt5')), đếm = {}; assert.equal(T.length, 6);
  T.forEach((q) => { assert.equal(q.data.loai, 'day'); assert.deepEqual(q.data.o.map((x) => ô(x).slice(0, 2)), ['1)', '2)', '3)'], q.id); q.options.forEach((o) => assert.match(o.text.vi, /^(Đúng cả ba ô|Nhầm ở ô [123])$/)); assert.ok(q.options.some((o) => o.text.vi === 'Đúng cả ba ô')); const k = ok(q).text.vi; đếm[k] = (đếm[k] || 0) + 1; });
  assert.deepEqual(đếm, { 'Đúng cả ba ô': 2, 'Nhầm ở ô 1': 1, 'Nhầm ở ô 2': 1, 'Nhầm ở ô 3': 2 });
});

test('đáp án suy ra từ bảng, biểu đồ và số trong đề', () => {
  const chữ = (x) => typeof x === 'string' ? x : x.vi, hàng = (id) => D(id).hang.map((r) => r.map(chữ));
  assert.deepEqual(hàng('s2-fw-work-share-tt6').filter((r) => +r[1] >= 7 && !/đi làm/.test(r[2])).map((r) => r[0].toLowerCase()), [say('s2-fw-work-share-tt6').toLowerCase()]);
  assert.deepEqual(hàng('s2-ev-safety-tt6').filter((r) => r[1] === 'vắng' && r[2] === 'khô').map((r) => 'Cửa ' + r[0]), [say('s2-ev-safety-tt6')]);
  assert.deepEqual(hàng('s2-hc-action-tt7').filter((r) => r[1] === 'nắng' && r[2] === 'đất rộng').map((r) => r[0]), [say('s2-hc-action-tt7').toLowerCase()]);
  const cá = D('s2-hc-impact-tt7').cot.map((c) => c.so); assert.ok(cá[0] === cá[1] && cá[2] < cá[1] / 2); assert.match(say('s2-hc-impact-tt7'), /nước thải/);
  const [đủ, xe, cô] = byId['s2-ev-safety-tt7'].prompt.vi.match(/\d+/g).map(Number); assert.equal(num(say('s2-ev-safety-tt7')), đủ - xe - cô); assert.ok(byId['s2-ev-safety-tt7'].options.some((o) => !o.correct && o.text.vi === (đủ - xe) + ' bạn'));
});

test('công việc, gia đình trung tính; không xui bé làm việc nguy hiểm', () => {
  assert.match(say('s2-fw-work-share-tt8'), /^Người lớn/); assert.match(say('s2-ev-safety-tt8'), /^Báo cô/); assert.equal(say('s2-hc-action-tt8'), 'Thả về vườn');
  QS.forEach((q) => assert.doesNotMatch([q.prompt.vi, q.explain.vi].join(' '), /thiếu bố|thiếu mẹ|chưa đủ người/, q.id));
});
