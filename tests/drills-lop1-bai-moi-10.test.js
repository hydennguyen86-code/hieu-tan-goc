/* Bộ luyện thêm cho bốn bài Toán 1, phần 10 (drills/toan1-bai-moi-9.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI que, trứng, phấn, giá, kim đồng hồ, buổi bơi và độ dài trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-9.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi9Drills);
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
    assert.deepEqual(qs.map((q) => q.id), [l.key + '-tt5', l.key + '-tt6']); qs.forEach((q) => assert.equal(q.review, sk.lesson, q.id));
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

const đồ = (s, k) => (s.match(new RegExp('class="obj-' + k + '[" ]', 'g')) || []).length;
const tổng = (s) => đồ(s, 'ten') * 10 + đồ(s, 'one');
const số = (s, k) => +new RegExp('data-' + k + '="(\\d+)"').exec(s)[1];
const vật = (s, k) => { const m = new RegExp('data-vat="' + k + '" data-x1="([\\d.]+)" data-x2="([\\d.]+)"').exec(s); return m[2] - m[1]; };

test('số đến 100: vé, hai bàn que, thẻ sai chỗ, tủ liền sau', () => {
  const v = Object.fromEntries([...svg('m1-nh-tens-tt5').matchAll(/data-ve="(\w),(\d+)"/g)].map((m) => [m[1], +m[2]])); assert.equal(say('m1-nh-tens-tt5'), 'Vé ' + Object.keys(v).find((k) => v[k] === 64));
  const b = svg('m1-nh-tens-tt6'), nửa = b.split('y1="106"'); assert.equal(nửa.length, 2); assert.equal(tổng(nửa[0]), 43); assert.equal(tổng(nửa[1]), 43); assert.equal(say('m1-nh-tens-tt6'), 'Đúng, bằng nhau');
  const t = [...svg('m1-nh-compare-tt5').matchAll(/data-the="(\d+)"/g)].map((m) => +m[1]), đủ = [...t].sort((x, y) => x - y).join(), được = [];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const c = [...t]; [c[i], c[j]] = [c[j], c[i]]; if (c.join() === đủ) được.push(t[i] + ' và ' + t[j]); }
  assert.deepEqual(được, [say('m1-nh-compare-tt5')]); assert.equal(say('m1-nh-compare-tt6'), 'Tủ số 80'); assert.ok(svg('m1-nh-compare-tt6').includes('>79<'));
});

test('cộng, trừ: đếm khay, phấn; đọc giá, ghế; không phép nào có nhớ', () => {
  const [tr, sau] = svg('m1-ah-add-tt5').split('data-luc="sau"'); assert.equal(say('m1-ah-add-tt5'), tổng(sau) - tổng(tr) + ' quả');
  const s = svg('m1-ah-add-tt6'), g = [...s.matchAll(/data-gia="(\d+)"/g)].map((m) => +m[1]); assert.equal(g[0] + g[1] > số(s, 'co'), true); assert.ok(g.every((x) => x < số(s, 'co'))); assert.ok(g[0] % 10 + g[1] % 10 < 10); assert.equal(say('m1-ah-add-tt6'), 'Không đủ');
  const p = svg('m1-ah-sub-tt5'); assert.equal(tổng(p), 23); assert.equal(say('m1-ah-sub-tt5'), 68 - tổng(p) + ' viên');
  const c = svg('m1-ah-sub-tt6'); assert.equal(say('m1-ah-sub-tt6'), 'Sai, thiếu ' + (số(c, 'can') - số(c, 'co')) + ' ghế'); assert.equal(no(byId['m1-ah-sub-tt6']).text.vi, 'Đúng, thiếu ' + (số(c, 'can') + số(c, 'co')) + ' ghế');
});

test('giờ và tuần: đồng hồ mất số, giờ học, buổi bơi còn lại', () => {
  assert.equal(say('m1-cw-clock-tt5'), số(svg('m1-cw-clock-tt5'), 'gio') + ' giờ');
  const h = [...svg('m1-cw-clock-tt6').matchAll(/data-gio="(\d+)"/g)].map((m) => +m[1]); assert.equal(say('m1-cw-clock-tt6'), h[1] - h[0] + ' giờ');
  const ô = svg('m1-cw-week-tt5').split('data-ngay="').slice(1); assert.equal(ô.length, 7); const nay = ô.findIndex((x) => x.includes('data-nay')); assert.equal(say('m1-cw-week-tt5'), ô.slice(nay + 1).filter((x) => x.includes('obj-boi')).length + ' buổi'); assert.equal(no(byId['m1-cw-week-tt5']).text.vi, ô.filter((x) => x.includes('obj-boi')).length + ' buổi');
  assert.ok(svg('m1-cw-week-tt6').includes('Thứ Năm')); assert.ok(!svg('m1-cw-week-tt6').includes('Thứ Sáu')); assert.equal(say('m1-cw-week-tt6'), 'Thứ Bảy');
});

test('độ dài: đo lại dây, bút, cọ, chìa khoá, cục tẩy', () => {
  const w = svg('m1-lc-compare-tt5'); assert.equal(vật(w, 'xanh1'), vật(w, 'xanh2')); assert.ok(vật(w, 'do') > vật(w, 'xanh1') && vật(w, 'xanh1') > vật(w, 'vang')); assert.equal(say('m1-lc-compare-tt5'), 'Dây đỏ');
  const u = svg('m1-lc-compare-tt6'); assert.equal(đồ(u, 'ngan'), 5); assert.equal(đồ(u, 'dai'), 3); assert.equal(vật(u, 'but'), 5 * 40); assert.equal(vật(u, 'co'), 3 * 100); assert.equal(say('m1-lc-compare-tt6'), 'Sai, cọ dài hơn');
  const k = svg('m1-lc-ruler-tt5'); assert.equal(say('m1-lc-ruler-tt5'), (vật(k, 'khoa') - vật(k, 'ghim')) / 34 + ' cm');
  const f = svg('m1-lc-ruler-tt6'); assert.equal(đồ(f, 'ngon'), 4); assert.equal(vật(f, 'tay'), 4 * 34); assert.equal(say('m1-lc-ruler-tt6'), '4 cm');
});
