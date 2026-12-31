/* Bộ luyện thêm cho bốn bài Toán 1, phần 7 (drills/toan1-bai-moi-7.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI cạnh, que, khối, bạn, mũ và dò lại vị trí trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/toan1-bai-moi-7.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi7Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(sh|ps|so|wp)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt3', l.key + '-tt4']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const đỉnh = (s) => [...s.matchAll(/data-dinh="([^"]+)"/g)].map((m) => m[1].split(' ').length);
const hàng = (s) => /data-hang="([^"]+)"/.exec(s)[1].split(',');
/** Phần tranh của một bên, tính từ data-ben tới bên kế tiếp. */
const bên = (s, k) => s.split('data-ben="').find((x) => x.startsWith(k + '"'));

test('hình phẳng: đếm lại đỉnh, cạnh và que', () => {
  assert.equal(say('m1-sh-name-tt3'), 'Hình ' + 'AB'[đỉnh(svg('m1-sh-name-tt3')).indexOf(3)]); assert.ok(svg('m1-sh-name-tt4').includes('<ellipse')); assert.equal(say('m1-sh-name-tt4'), 'Hình tròn');
  const a = svg('m1-sh-change-tt3'), [w, h] = /width="(\d+)" height="(\d+)"[^>]*data-hinh="truoc"/.exec(a).slice(1).map(Number); assert.equal(w, h); assert.equal(say('m1-sh-change-tt3'), 'Hình chữ nhật');
  const b = byId['m1-sh-change-tt4']; assert.equal(obj(b.figure.svg, 'que'), 4); b.options.forEach((x) => assert.equal(obj(x.svg, 'que') + ' que', x.text.vi)); assert.equal(say(b.id), '3 que');
});

test('vị trí: dò lại ô, cửa sổ và chỗ trong hàng', () => {
  const ô = Object.fromEntries([...svg('m1-ps-grid-tt3').matchAll(/data-do="([^"]+)" data-o="(\d),(\d)"/g)].map((m) => [m[2] + m[3], m[1]])); assert.equal(ô['00'], 'Ô tô'); assert.equal(say('m1-ps-grid-tt3'), ô['11']); assert.equal(no(byId['m1-ps-grid-tt3']).text.vi, ô['10']);
  const nhà = hàng(svg('m1-ps-grid-tt4')); assert.equal(say('m1-ps-grid-tt4'), 'Cửa sổ ' + nhà[nhà.indexOf('hoa') - 1]);
  const h = hàng(svg('m1-ps-order-tt3')), giữa = h.slice(h.indexOf('An') + 1, h.indexOf('Mai')); assert.equal(giữa.length, 1); assert.equal(say('m1-ps-order-tt3'), 'Chỗ ' + giữa[0]);
  const c = hàng(svg('m1-ps-order-tt4')); assert.equal(obj(svg('m1-ps-order-tt4'), 'kid'), c.length - 1); assert.equal(say('m1-ps-order-tt4'), c.slice(c.indexOf('An') + 1, c.indexOf('cua')).length + ' bạn');
});

test('khối: đọc kích thước, đếm lại từng khối', () => {
  const cạnh = (s) => [...s.matchAll(/data-khoi="([^"]+)"/g)].map((m) => m[1].split(',').map(Number)), vuông = (s) => cạnh(s).every((k) => new Set(k).size === 1);
  const [x, y] = /data-in="(\d+),(\d+)"/.exec(svg('m1-so-identify-tt3')).slice(1).map(Number); assert.ok(x > y);
  ['m1-so-identify-tt3', 'm1-so-identify-tt4'].forEach((id) => { assert.ok(!vuông(ok(byId[id]).svg), id); assert.ok(vuông(no(byId[id]).svg), id); });
  assert.ok(vuông(svg('m1-so-identify-tt4'))); assert.equal(say('m1-so-count-tt3'), obj(svg('m1-so-count-tt3'), 'khoi') + ' khối');
  const s = svg('m1-so-count-tt4'); assert.equal(say('m1-so-count-tt4'), obj(bên(s, 'xanh'), 'khoi') > obj(bên(s, 'do'), 'khoi') ? 'Hàng xanh' : 'Tháp đỏ');
});

test('bài toán có lời văn: đếm lại đồ vật trong tranh', () => {
  const a = svg('m1-wp-choose-tt3'); assert.equal(say('m1-wp-choose-tt3'), obj(bên(a, 'hop'), 'sao') + ' cộng ' + obj(bên(a, 'ban'), 'sao'));
  const b = svg('m1-wp-choose-tt4'); assert.equal(say('m1-wp-choose-tt4'), obj(b, 'mudo') + ' cộng ' + obj(b, 'muxanh')); assert.equal(no(byId['m1-wp-choose-tt4']).text.vi, obj(b, 'mudo') + ' cộng ' + obj(b, 'khan'));
  assert.equal(say('m1-wp-answer-tt3'), +/với (\d+) bạn/.exec(svg('m1-wp-answer-tt3'))[1] + 1 + ' bạn');
  const c = svg('m1-wp-answer-tt4'); assert.equal(obj(c, 'ban'), 14); assert.equal(say('m1-wp-answer-tt4'), obj(c, 'ban') - obj(c, 'mu') + ' bạn'); assert.equal(no(byId['m1-wp-answer-tt4']).text.vi, obj(c, 'mu') + ' bạn');
});
