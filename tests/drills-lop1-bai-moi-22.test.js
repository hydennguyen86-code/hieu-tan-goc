/* Bộ luyện thêm cho bốn bài Toán 1, phần 22 (drills/toan1-bai-moi-17.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI hạt, cam, bóng bay, khối, chấm, gà và khách trên xe trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-17.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi17Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(n10|cm|pw|as)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt9', l.key + '-tt10']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const số = (v) => +/\d+/.exec(v)[0];

test('số đến 10: đếm lại hạt trong vòng, cam trong hàng, chỗ thỏ đứng, viên bi vừa thêm', () => {
  assert.equal(obj(svg('m1-n10-count-tt9'), 'hat'), 7); assert.match(svg('m1-n10-count-tt9'), /data-the="8"/); assert.match(say('m1-n10-count-tt9'), /^Sai.*7/);
  assert.equal(obj(svg('m1-n10-count-tt10'), 'orange'), số(say('m1-n10-count-tt10')));
  const c = +/data-cho="(\d+)"/.exec(svg('m1-n10-apply-tt9'))[1]; assert.equal(c + 1 - 1, số(say('m1-n10-apply-tt9'))); assert.match(say('m1-n10-apply-tt9'), /^Đúng/); assert.equal(số(no(byId['m1-n10-apply-tt9']).text.vi), c + 1);
  assert.equal(obj(svg('m1-n10-apply-tt10'), 'marble'), 1); assert.equal(số(say('m1-n10-apply-tt10')), 8 - 1);
});

test('so sánh: bóng nhiều hơn bạn, tháp cao mà ít khối hơn, số nằm giữa hai nhóm', () => {
  const b = svg('m1-cm-pair-tt9'); assert.equal(obj(b, 'bong') - obj(b, 'kid'), 1); assert.match(say('m1-cm-pair-tt9'), /^Sai/);
  assert.match(ok(byId['m1-cm-pair-tt10']).svg, /5 &lt; 8/); assert.match(no(byId['m1-cm-pair-tt10']).svg, /5 &gt; 8/);
  const t = svg('m1-cm-apply-tt9'); assert.ok(obj(t, 'xanh') < obj(t, 'do')); assert.match(say('m1-cm-apply-tt9'), /^Sai/);
  const [l, r] = svg('m1-cm-apply-tt10').split('data-nhom="phai"').map((s) => obj(s, 'marble')), n = số(say('m1-cm-apply-tt10')); assert.ok(l < n && n < r && r - l === 2);
});

test('tách, gộp: chấm đô-mi-nô, chia đều, bạn đội mũ, gà đổi chỗ', () => {
  const [a, b] = svg('m1-pw-split-tt9').split('data-nua="').slice(1).reduce((t, s, i) => { t[i < 2 ? 0 : 1] += obj(s, 'cham'); return t; }, [0, 0]); assert.equal(a, 8); assert.equal(b, 8); assert.match(say('m1-pw-split-tt9'), /^Đúng.*8/);
  assert.equal(obj(svg('m1-pw-split-tt10'), 'sweet') % 2, 1); assert.match(say('m1-pw-split-tt10'), /^Không/);
  const h = svg('m1-pw-apply-tt9'); assert.equal(obj(h, 'kid'), 6); assert.equal(obj(h, 'kid') + obj(h, 'hat'), 8); assert.equal(obj(h, 'hat'), số(say('m1-pw-apply-tt9')));
  const g = obj(svg('m1-pw-apply-tt10'), 'chick'); assert.equal(g, số(say('m1-pw-apply-tt10'))); assert.equal(g - 2, số(no(byId['m1-pw-apply-tt10']).text.vi));
});

test('cộng, trừ: bước nhảy, đổi chỗ, xe buýt, tìm số lúc đầu', () => {
  const c = +/data-cho="(\d+)"/.exec(svg('m1-as-ops-tt9'))[1]; assert.equal(c + 4, số(say('m1-as-ops-tt9'))); assert.match(say('m1-as-ops-tt9'), /^Sai/);
  assert.equal(số(say('m1-as-ops-tt10')), 2 + 5);
  const s = svg('m1-as-apply-tt9'), [, x, l] = /data-xuong="(\d)" data-len="(\d)"/.exec(s); assert.equal(obj(s, 'khach') - x + +l, số(say('m1-as-apply-tt9'))); assert.match(say('m1-as-apply-tt9'), /^Đúng/);
  const e = svg('m1-as-apply-tt10'); assert.equal(say('m1-as-apply-tt10'), obj(e, 'cake') + ' + ' + obj(e, 'giay'));
});
