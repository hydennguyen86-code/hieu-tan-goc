/* Bộ luyện cho hai bài lớp 1 mới, phần 5 (drills/toan1-, tnxh1-bai-moi-5.js): 4 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐO LẠI cạnh miếng ghép, khe hở, nét cắt và chỗ ngồi trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-5.js', 'drills/tnxh1-bai-moi-5.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan1BaiMoi5Drills, ...KL.tnxh1BaiMoi5Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 2 bộ, 4 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m1-ms|s1-se)-/.test(s.id));
  assert.equal(SETS.length, 2); assert.equal(QS.length, 8); assert.equal(new Set(QS.map((q) => q.id)).size, 8); assert.equal(skills.length, 4);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 4);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 8 / 3 && d.filter((x) => x < 0).length <= 8 / 3, l + ' ' + d.join());
  });
});

const ô = (s) => [...s.matchAll(/data-o="([\d.]+),([\d.]+),([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
/** Độ dài các cạnh của miếng ghép, xếp từ ngắn tới dài. */
const cạnh = (s) => { const P = /data-dinh="([^"]+)"/.exec(s)[1].split(' ').map((p) => p.split(',').map(Number)); return P.map((p, i) => { const r = P[(i + 1) % P.length]; return Math.round(Math.hypot(p[0] - r[0], p[1] - r[1])); }).sort((a, b) => a - b); };

test('ghép hình: đo lại cạnh, khe hở và số phần trong tranh', () => {
  const a = byId['m1-ms-fit-tt1'], trống = ô(a.figure.svg); assert.equal(trống[1][0] - trống[0][0] - trống[0][2], trống[0][2], 'chỗ trống là hình vuông');
  assert.equal(new Set(cạnh(ok(a).svg)).size, 1); assert.equal(cạnh(ok(a).svg).length, 4); assert.ok(new Set(cạnh(no(a).svg)).size > 1);
  const b = ô(svg('m1-ms-fit-tt2')), cam = b.pop(), dưới = b.pop(); assert.equal(cam[2], dưới[2]); assert.ok(cam[0] > dưới[0] + dưới[2], 'hở ở bên trái miếng cam'); assert.equal(say('m1-ms-fit-tt2'), 'Đẩy sang trái');
  const c = svg('m1-ms-make-tt1'), [dài, rộng] = /data-bang="(\d+),(\d+)"/.exec(c).slice(1).map(Number), cắt = [...c.matchAll(/data-cat="(\d+)"/g)].map((m) => +m[1] - 80);
  assert.deepEqual([...cắt, dài].map((x, i) => x - (cắt[i - 1] || 0)), [rộng, rộng, rộng]); assert.equal(say('m1-ms-make-tt1'), cắt.length + 1 + ' hình vuông');
  byId['m1-ms-make-tt1'].options.forEach((x) => assert.equal(ô(x.svg).length, parseInt(x.text.vi, 10)));
  const d = byId['m1-ms-make-tt2']; assert.deepEqual(cạnh(ok(d).svg), cạnh(d.figure.svg)); assert.notDeepEqual(cạnh(no(d).svg), cạnh(d.figure.svg));
});

test('giữ gìn giác quan: người ngồi xa ti vi hơn đỡ mỏi mắt; đáp án an toàn', () => {
  const s = svg('s1-se-habits-tt1'), tv = [...s.matchAll(/data-tv="(\d+)"/g)].map((m) => +m[1]), bạn = [...s.matchAll(/data-ban="(\d+)"/g)].map((m) => +m[1]);
  assert.equal(say('s1-se-habits-tt1'), bạn[0] - tv[0] > bạn[1] - tv[1] ? 'Mắt Mai' : 'Mắt An');
  Object.entries({ 's1-se-habits-tt2': 'Vặn nhỏ lại', 's1-se-help-tt1': 'Để yên cho lành', 's1-se-help-tt2': 'Hỏi người lớn trước' }).forEach(([k, v]) => assert.equal(say(k), v));
});
