/* Bộ luyện thêm cho bốn bài Toán 1, phần 6 (drills/toan1-bai-moi-6.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI que, phấn, trứng, cốc, đọc lại đồng hồ và thước trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/toan1-bai-moi-6.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi6Drills);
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

const cls = (s, c) => [...s.matchAll(/class="([^"]+)"/g)].filter((m) => c.every((x) => m[1].split(' ').includes(x))).length;
/** Số vật trong tranh: chục × 10 + lẻ, sau khi xem mỗi chục có đủ 10; bỏ phần được khoanh để lấy đi. */
const số = (s) => { const c = cls(s, ['obj-ten']); assert.equal(cls(s, ['obj-in']), c * 10); return 10 * (c - cls(s, ['obj-ten', 'out'])) + cls(s, ['obj-one']) - cls(s, ['obj-one', 'out']); };
const vật = (s) => Object.fromEntries([...s.matchAll(/data-vat="([^"]+)" data-x1="([\d.]+)" data-x2="([\d.]+)"/g)].map((m) => [m[1], [+m[2], +m[3]]]));
const giờ = (s) => [...s.matchAll(/data-gio="(\d+)"/g)].map((m) => +m[1]);
const chữ = (s) => [...s.matchAll(/<text[^>]*>([^<]+)<\/text>/g)].map((m) => m[1]);

test('đếm lại que, phấn, trứng, cốc trong tranh', () => {
  Object.entries({ 'm1-nh-tens-tt3': 'que', 'm1-nh-tens-tt4': 'viên', 'm1-ah-add-tt3': 'quả', 'm1-ah-sub-tt3': 'cái', 'm1-ah-sub-tt4': 'que' }).forEach(([id, đv]) => assert.equal(say(id), số(svg(id)) + ' ' + đv, id));
  assert.equal(cls(svg('m1-nh-tens-tt3'), ['obj-one']), 10); assert.equal(cls(svg('m1-ah-add-tt3'), ['obj-one', 'them']), 6);
  const s = svg('m1-ah-sub-tt3'); assert.equal(10 * cls(s, ['obj-ten']) + cls(s, ['obj-one']), 86); const t = svg('m1-ah-sub-tt4'); assert.equal(10 * cls(t, ['obj-ten']) + cls(t, ['obj-one']), 57);
  const túi = (o) => [...o.svg.matchAll(/data-tui="(\d+)"/g)].reduce((a, m) => a + +m[1], 0); assert.equal(túi(ok(byId['m1-ah-add-tt4'])), 40); assert.notEqual(túi(no(byId['m1-ah-add-tt4'])), 40);
});

test('so sánh số: số bị che luôn lớn hơn; vé 70 đúng chỗ', () => {
  const [chục, số2] = chữ(svg('m1-nh-compare-tt3')).filter((x) => x.trim()).map(Number); assert.ok(chục * 10 > số2); assert.equal(say('m1-nh-compare-tt3'), 'Số bị che');
  const [vé, ...hàng] = chữ(svg('m1-nh-compare-tt4')), chỗ = hàng.findIndex((x, i) => i % 2 && +hàng[i - 1] < +vé && +vé < +hàng[i + 1]); assert.equal(say('m1-nh-compare-tt4'), 'Chỗ ' + hàng[chỗ]);
});

test('đồng hồ và tuần: đọc lại giờ, đếm lại bước', () => {
  const a = svg('m1-cw-clock-tt3'), bạn = [...a.matchAll(/data-ban="([^"]+)"/g)].map((m) => m[1]), g = giờ(a); assert.equal(say('m1-cw-clock-tt3'), g[0] < g[1] ? bạn[0] : bạn[1]);
  const b = byId['m1-cw-clock-tt4']; assert.deepEqual(giờ(ok(b).svg), [giờ(b.figure.svg)[0] + 2]); assert.equal(say(b.id), giờ(ok(b).svg)[0] + ' giờ');
  const tuần = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], c = svg('m1-cw-week-tt3'), nay = tuần.findIndex((d) => c.includes('>' + d + '<')); assert.equal(count(c, 'data-buoc'), 3); assert.equal(say('m1-cw-week-tt3'), tuần[(nay + 3) % 7]);
  const d = svg('m1-cw-week-tt4'), mai = tuần[(tuần.findIndex((x) => d.includes('>' + x + '<')) + 1) % 7]; assert.ok(d.includes('nghỉ ' + mai)); assert.equal(say('m1-cw-week-tt4'), 'Không, mai nghỉ');
});

test('độ dài: đo lại hai đầu của vật trên thước', () => {
  const a = vật(svg('m1-lc-compare-tt3')); assert.deepEqual(a['do'], a.xanh); assert.equal(say('m1-lc-compare-tt3'), 'Sợi xanh');
  const b = vật(svg('m1-lc-compare-tt4')), dài = (x) => x[1] - x[0]; assert.equal(b['khúc gỗ'][0], b['cành cây'][0]); assert.equal(say('m1-lc-compare-tt4'), dài(b['cành cây']) > dài(b['khúc gỗ']) ? 'Cành cây' : 'Khúc gỗ');
  const c = vật(svg('m1-lc-ruler-tt3')); assert.equal(c['tẩy'][1], c['sáp'][0]); assert.equal(c['tẩy'][0], 30); assert.equal(say('m1-lc-ruler-tt3'), (c['sáp'][1] - 30) / 34 + ' cm');
  const d = vật(svg('m1-lc-ruler-tt4')); assert.equal(say('m1-lc-ruler-tt4'), 'Vạch ' + ((d['dây'][0] - 30) / 34 + 5));
});
