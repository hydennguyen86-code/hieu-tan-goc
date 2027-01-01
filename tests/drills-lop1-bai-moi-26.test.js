/* Bộ luyện thêm cho bốn bài Toán 1, phần 26 (drills/toan1-bai-moi-19.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI cạnh, thứ tự, khối, diện tích từng miếng ghép trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-19.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi19Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m1-(sh|ps|so|ms)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(QS.length, 16); assert.equal(new Set(QS.map((q) => q.id)).size, 16); assert.equal(skills.length, 8);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 8);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 16 / 3 && d.filter((x) => x < 0).length <= 16 / 3, l + ' ' + d.join());
  });
});

const đọc = (id, tên) => [...svg(id).matchAll(new RegExp('data-' + tên + '="([^"]+)"', 'g'))].map((m) => m[1]);
const điểm = (m) => m.split(' ').map((p) => p.split(',').map(Number));
const diệnTích = (P) => Math.abs(P.reduce((t, p, i) => { const r = P[(i + 1) % P.length]; return t + p[0] * r[1] - r[0] * p[1]; }, 0)) / 2;

test('hình phẳng: còn tam giác chưa tô, một hình khác loại, chia đôi hình vuông, kính lúp', () => {
  const to = đọc('m1-sh-name-tt11', 'to'); assert.deepEqual([to.length, to.filter((x) => x === 'chua').length], [3, 1]); assert.match(say('m1-sh-name-tt11'), /^Chưa, sót một/);
  const loại = đọc('m1-sh-name-tt12', 'loai'); assert.deepEqual([loại.filter((x) => x === 'tamgiac').length, loại.filter((x) => x === 'tron').length], [3, 1]); assert.equal(say('m1-sh-name-tt12'), 'Hình tròn đỏ');
  const P = điểm(đọc('m1-sh-change-tt11', 'mieng')[0]); assert.equal(P[1][0] - P[0][0], P[2][1] - P[1][1]); assert.equal(obj(svg('m1-sh-change-tt11'), 'que'), 1); assert.match(say('m1-sh-change-tt11'), /^Đúng/);
  assert.equal(điểm(đọc('m1-sh-change-tt12', 'mieng')[0]).length, 3); assert.equal(say('m1-sh-change-tt12'), 'Hình tam giác to');
});

test('vị trí: ai ở giữa, xoay ngược giấy, đếm từ dưới lên, thêm bạn đầu hàng', () => {
  assert.equal(say('m1-ps-grid-tt11'), 'Sai, ' + { gau: 'gấu', bong: 'bóng', xe: 'xe' }[đọc('m1-ps-grid-tt11', 'thutu')[0].split(',')[1]] + ' ở giữa');
  assert.deepEqual(đọc('m1-ps-grid-tt12', 'sao'), ['tren']); assert.equal(say('m1-ps-grid-tt12'), 'Ở dưới');
  const sách = đọc('m1-ps-order-tt11', 'sach'), i = sách.indexOf('keo'); assert.deepEqual([sách.length, i + 1, sách.length - i], [5, 2, 4]); assert.deepEqual(đọc('m1-ps-order-tt11', 'dan'), ['2,duoi']); assert.match(say('m1-ps-order-tt11'), /^Chưa/);
  const bạn = đọc('m1-ps-order-tt12', 'ban'), đỏ = bạn.indexOf('do'); assert.deepEqual([đỏ, bạn.length - đỏ - 1], [2, 2]); assert.deepEqual(đọc('m1-ps-order-tt12', 'them'), ['dau']); assert.match(say('m1-ps-order-tt12'), /^Không/);
});

test('khối: mặt khuất, mặt bằng nhau, khối góc đếm một lần, rút khối dưới', () => {
  assert.equal(đọc('m1-so-identify-tt11', 'mat').length, 3); assert.match(say('m1-so-identify-tt11'), /^Chưa/);
  assert.deepEqual(đọc('m1-so-identify-tt12', 'khoi'), ['lapphuong', '100,100,100']); assert.equal(say('m1-so-identify-tt12'), 'Vẫn vừa khít');
  const n = obj(svg('m1-so-count-tt11'), 'dem'), [a, b] = đọc('m1-so-count-tt11', 'dem')[0].split(',').map(Number); assert.equal(n, a + b - 1); assert.equal(say('m1-so-count-tt11'), 'Sai, chỉ ' + n + ' khối');
  assert.equal(say('m1-so-count-tt12'), obj(svg('m1-so-count-tt12'), 'tang') - 1 + ' tầng');
});

test('ghép hình: đủ 6 ô, phải lật mặt, hai nửa bằng nhau, bốn hình vuông', () => {
  const ô = 44 * 44, S2 = đọc('m1-ms-fit-tt11', 'mieng').map((m) => diệnTích(điểm(m)) / ô); assert.deepEqual(S2, [4, 2]); assert.deepEqual(đọc('m1-ms-fit-tt11', 'o'), ['6']); assert.match(say('m1-ms-fit-tt11'), /^Đúng/);
  assert.deepEqual(đọc('m1-ms-fit-tt12', 'chieu'), ['nguoc', 'xuoi']); assert.equal(say('m1-ms-fit-tt12'), 'Lật mặt kia lên');
  const M = đọc('m1-ms-make-tt11', 'mieng').map((m) => diệnTích(điểm(m))); assert.equal(M.length, 3); assert.equal(M[1], M[2]); assert.equal(M[1] * 2, M[0]); assert.match(say('m1-ms-make-tt11'), /^Đúng/);
  assert.equal(đọc('m1-ms-make-tt12', 'mieng').length, 2); assert.deepEqual(đọc('m1-ms-make-tt12', 'them'), ['2']); assert.equal(say('m1-ms-make-tt12'), 'Hình vuông to');
});
