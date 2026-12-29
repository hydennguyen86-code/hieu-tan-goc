/* Bộ luyện thêm cho bài toán có lời văn lớp 1, phần 27 (drills/toan1-bai-moi-20.js): 2 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI táo, đĩa, bánh và chim trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-20.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi20Drills);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 1 bộ, 2 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-wp-/.test(s.id));
  assert.equal(SETS.length, 1); assert.equal(QS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 4); assert.equal(skills.length, 2);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 2);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 4 / 3 && d.filter((x) => x < 0).length <= 4 / 3, l + ' ' + d.join());
  });
});

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);

test('chọn phép tính: đổi chỗ vẫn đúng, không cộng số đĩa', () => {
  assert.deepEqual(đọc('m1-wp-choose-tt11', 'qua'), ['do,3', 'xanh,5']); assert.equal(obj(svg('m1-wp-choose-tt11'), 'tao'), 8); assert.match(svg('m1-wp-choose-tt11'), />3 \+ 5</); assert.match(svg('m1-wp-choose-tt11'), />5 \+ 3</); assert.match(say('m1-wp-choose-tt11'), /^Đúng/);
  assert.deepEqual(đọc('m1-wp-choose-tt12', 'qua'), ['do,6', 'xanh,3']); assert.equal(obj(svg('m1-wp-choose-tt12'), 'dia'), 2); assert.match(ok(byId['m1-wp-choose-tt12']).svg, />6 \+ 3</); assert.match(no(byId['m1-wp-choose-tt12']).svg, />6 \+ 3 \+ 2</);
});

test('trả lời: đúng số nhưng sai tên đồ vật; bay bớt thì ít hơn lúc đầu', () => {
  const b = svg('m1-wp-answer-tt11'), còn = obj(b, 'banh'), ăn = obj(b, 'banhan'); assert.deepEqual([còn, ăn], [10, 2]); assert.match(b, />12 − 2 = 10</); assert.deepEqual(đọc('m1-wp-answer-tt11', 'dap'), ['dia']); assert.match(say('m1-wp-answer-tt11'), /10 bánh/);
  const chim = obj(svg('m1-wp-answer-tt12'), 'chim'); assert.equal(chim, 13); assert.ok(parseInt(say('m1-wp-answer-tt12'), 10) < chim); assert.ok(parseInt(no(byId['m1-wp-answer-tt12']).text.vi, 10) > chim);
});
