/* Bộ luyện cho bốn bài lớp 2, phần 14 (drills/tnxh2-bai-moi-10.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh2-bai-moi-10.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh2BaiMoi10Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s2-(hc|tr)-/.test(s.id));
  assert.equal(SETS.length, 2); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 4);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['de3', 'de4', 'tt3', 'tt4'].map((k) => l.key + '-' + k));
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
  assert.equal(QS.filter((q) => q.figure).length, 12);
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
const hàng = (id) => D(id).hang.map((r) => r.map(ô));
const ôDãy = (id) => D(id).o.map(ô);
const ĐƯỜNG = { 'Phà': 'Đường thuỷ', 'Xe lửa': 'Đường sắt', 'Máy bay': 'Hàng không', 'Xe đạp': 'Đường bộ', 'Ca nô': 'Đường thuỷ', 'Xe buýt': 'Đường bộ' };

test('giữ nơi sống: số con vật trước và sau, tưới theo đất, không động vào con vật hoang', () => {
  assert.ok(hàng('s2-hc-impact-de3').every((r) => +r[2] > +r[1])); assert.equal(say('s2-hc-impact-de3'), 'Trồng thêm cây có hoa');
  const [cỏ, gạch] = D('s2-hc-impact-de4').hang.map((r) => r.soHinh); assert.ok(cỏ > gạch); assert.equal(say('s2-hc-impact-de4'), 'Bọ nhỏ mất chỗ ở');
  assert.equal(say('s2-hc-impact-tt3'), 'Đom đóm khó thấy nhau'); assert.match(say('s2-hc-impact-tt4'), /^Sai/);
  assert.deepEqual(hàng('s2-hc-action-de3').filter((r) => r[1] === 'Khô').map((r) => 'Chỉ tưới chậu ' + r[0]), [say('s2-hc-action-de3')]);
  assert.equal(say('s2-hc-action-de4'), 'Cất đồ ăn, đứng xa'); assert.equal(say('s2-hc-action-tt3'), 'Nhìn từ xa, giữ yên lặng'); assert.equal(say('s2-hc-action-tt4'), 'Mang túi rác về');
  QS.filter((q) => /^s2-hc-action/.test(q.id)).forEach((q) => q.options.filter((o) => o.correct).forEach((o) => assert.doesNotMatch(o.text.vi, /sờ|bắt|cho .*ăn|lại gần/i, q.id)));
});

test('giao thông: loại đường của từng phương tiện, có đường ấy và đủ chỗ mới chọn', () => {
  const t = D('s2-tr-classify-de3').hang.map((r) => [ô(r.nhan), r.soHinh]), tổng = (f) => t.filter(f).reduce((a, r) => a + r[1], 0);
  is('s2-tr-classify-de3', tổng((r) => ĐƯỜNG[r[0]] === 'Đường bộ'), [t[0][1], tổng(() => true)]);
  assert.deepEqual(hàng('s2-tr-classify-de4').filter((r) => ĐƯỜNG[r[0]] !== r[1]).map((r) => 'Dòng ' + r[0].toLowerCase()), [say('s2-tr-classify-de4')]);
  assert.equal(say('s2-tr-classify-tt3'), 'Đường thuỷ'); assert.match(say('s2-tr-classify-tt4'), /^Đúng/);
  assert.deepEqual(hàng('s2-tr-choose-de3').filter((r) => r[1] === 'Có').map((r) => r[0]), ['Đường bộ']); assert.equal(say('s2-tr-choose-de3'), 'Ô tô khách');
  assert.ok(hàng('s2-tr-choose-de4').every((r) => /^Sân bay/.test(r[1]))); assert.equal(say('s2-tr-choose-de4'), 'Máy bay');
  assert.match(ôDãy('s2-tr-choose-tt3')[2], /cầu/); assert.equal(say('s2-tr-choose-tt3'), 'Đi vòng qua cầu');
  assert.deepEqual(D('s2-tr-choose-tt4').cot.filter((c) => c.so >= 4 + 2).map((c) => ô(c.nhan)), [say('s2-tr-choose-tt4')]);
});
