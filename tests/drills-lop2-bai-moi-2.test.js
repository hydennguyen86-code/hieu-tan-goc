/* Bộ luyện cho bốn bài lớp 2 mới, phần 2 (drills/toan2-bai-moi-2.js, tnxh2-bai-moi-2.js): 8 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-2.js', 'drills/tnxh2-bai-moi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi2Drills, ...KL.tnxh2BaiMoi2Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(le|ls)|s2-(bm|br))-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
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
  assert.equal(QS.filter((q) => q.figure).length, 25);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 9 && n <= 12, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 32 / 3 && ngắn <= 32 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const chặng = (id, i = 0) => D(id).duong[i].chang.map((c) => num(c.vi));
const tổng = (a) => a.reduce((x, y) => x + y, 0);

test('độ dài: đổi đơn vị, đọc thước, cộng quãng đường tính lại từ hình', () => {
  const ô = (id, i) => { const c = D(id).hang[i][1]; return c.vi || c; };
  assert.equal(ô('m2-le-units-de1', 1), '7 dm'); is('m2-le-units-de1', 7 * 10, [7 + 10, 7 * 100]);
  assert.equal(say('m2-le-units-de2'), 'Mét');
  const cm = (s) => num(s) * (/dm/.test(s) ? 10 : 1), [thước, ...vật] = D('m2-le-units-tt1').hang.map((r) => [r[0].vi, cm(r[1].vi || r[1])]);
  assert.deepEqual(vật.filter((v) => v[1] === thước[1]).map((v) => v[0]), [say('m2-le-units-tt1')]);
  assert.equal(num(ô('m2-le-units-tt2', 0)) / 10, num(ô('m2-le-units-tt2', 1))); is('m2-le-units-tt2', 6, [60, 600]); assert.match(say('m2-le-units-tt2'), /^Đúng/);
  [['m2-le-measure-de1', [6, 8]], ['m2-le-measure-de2', [10, 14]], ['m2-le-measure-tt2', [3, 6]], ['s2-bm-structure-de2', [5, 10]]].forEach(([id, sai]) => is(id, D(id).den - D(id).tu, sai));
  assert.ok(D('m2-le-measure-tt2').tu - 2 >= 0); is('m2-le-measure-tt1', tổng(chặng('m2-le-measure-tt1')), [55, 36 - 29]);
});

test('đường gấp khúc, tứ giác, khối: tính lại từ hình', () => {
  const g = chặng('m2-ls-lines-de1'); is('m2-ls-lines-de1', tổng(g), [g[0] + g[1], g[1] + g[2]]);
  const b = chặng('m2-ls-lines-tt2'); is('m2-ls-lines-tt2', b[0] + b[1], [tổng(b), b[1] + b[2]]);
  assert.deepEqual(D('m2-ls-lines-de2').hang.filter((r) => +(r[1].vi || r[1]) === 4 && r[2].vi === 'Có').map((r) => r[0].vi), [say('m2-ls-lines-de2')]);
  const lối = [0, 1].map((i) => [D('m2-ls-lines-tt1').duong[i].ten.vi, tổng(chặng('m2-ls-lines-tt1', i)), chặng('m2-ls-lines-tt1', i).length]).sort((x, y) => x[1] - y[1]);
  assert.equal(say('m2-ls-lines-tt1'), lối[0][0]); assert.ok(lối[0][1] < lối[1][1] && lối[0][2] > lối[1][2], 'lối ngắn hơn lại có nhiều đoạn hơn');
  assert.deepEqual(D('m2-ls-solids-tt1').hang.filter((r) => r[1].vi === 'Khối cầu').map((r) => r[0].vi), [say('m2-ls-solids-tt1')]);
  Object.entries({ 'm2-ls-solids-de1': 'Hộp chè', 'm2-ls-solids-de2': 'Khối cầu', 'm2-ls-solids-tt2': 'Đúng, là khối trụ' }).forEach(([k, v]) => assert.equal(say(k), v));
});

test('xương, cơ, hít thở: đáp án khớp bài; không bảo bé nhịn thở hay bịt mũi', () => {
  Object.entries({ 's2-bm-structure-de1': 'Giúp tay chân gập', 's2-bm-structure-tt1': 'Có các khớp nối', 's2-bm-structure-tt2': 'Thêm hai khớp', 's2-bm-muscles-de1': 'Cơ kéo xương lên', 's2-bm-muscles-de2': 'Các cơ ở mặt', 's2-bm-muscles-tt1': 'Bạn Bình', 's2-bm-muscles-tt2': 'Sai, cơ chỉ kéo', 's2-br-air-de1': 'Khí quản', 's2-br-air-de2': 'Xẹp nhỏ xuống', 's2-br-air-tt1': 'Có hai lá phổi', 's2-br-air-tt2': 'Sai ở ô giữa', 's2-br-care-de2': 'Thở bằng mũi', 's2-br-care-tt1': 'Sân có cây', 's2-br-care-tt2': 'Sai, bụi vào theo mũi' }).forEach(([k, v]) => assert.equal(say(k), v));
  assert.equal(say('s2-br-care-de1').replace('Lúc chạy', 'Chạy'), D('s2-br-care-de1').cot.slice().sort((a, b) => b.so - a.so)[0].nhan.vi);
  assert.doesNotMatch(JSON.stringify(QS), /nhịn thở|bịt mũi|bịt miệng|hold (your|their) breath/i);
});
