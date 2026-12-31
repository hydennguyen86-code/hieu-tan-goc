/* Bộ luyện thêm cho bốn bài Toán 1, phần 11 (drills/toan1-bai-moi-10.js): 8 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI hình, ô, bạn trong hàng, xe, khối, bìa, hoa, bướm và ghế trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/toan1-bai-moi-10.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan1BaiMoi10Drills);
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
const loại = (s, k) => (s.match(new RegExp('data-loai="' + k + '"', 'g')) || []).length;
const hàng = (s) => /data-hang="([^"]+)"/.exec(s)[1].split(',');
const khối = (s) => [...s.matchAll(/data-khoi="([\d.]+),([\d.]+),([\d.]+)"/g)].map((m) => m.slice(1).map(Number));

test('hình phẳng: đếm hình vuông, xếp theo hình, bỏ que giữa, gấp chéo', () => {
  const s = svg('m1-sh-name-tt5'); assert.equal(say('m1-sh-name-tt5'), loại(s, 'vuong') + ' hình'); assert.equal((s.match(/rotate\(45\)/g) || []).length, 1); assert.equal(no(byId['m1-sh-name-tt5']).text.vi, loại(s, 'vuong') - 1 + ' hình');
  const [trên, a, b] = svg('m1-sh-name-tt6').split('data-khay="'); assert.equal(loại(trên, 'tron'), 1); assert.equal(loại(a, 'vuong'), 0); assert.equal(loại(b, 'tron'), 0); assert.equal(say('m1-sh-name-tt6'), 'Khay A');
  const l = svg('m1-sh-change-tt5'); assert.equal(đồ(l, 'que'), 6); assert.equal(đồ(l, 'bo'), 1); assert.equal(say('m1-sh-change-tt5'), 'Hình chữ nhật'); assert.equal(say('m1-sh-change-tt6'), 'Sai, thành tam giác');
});

test('vị trí: đi thử trên ô, bỏ một bạn khỏi hàng, đếm xe phía sau', () => {
  const ô = Object.fromEntries([...svg('m1-ps-grid-tt5').matchAll(/data-do="([^"]+)" data-o="(\d),(\d)"/g)].map((m) => [m[1], [+m[2], +m[3]]])); assert.equal(Object.keys(ô).length, 6);
  const [x, y] = ô['Con mèo']; assert.deepEqual(ô['Con cá'], [x + 1, y - 1]); assert.equal(say('m1-ps-grid-tt5'), 'Lên, rồi sang phải');
  const h = hàng(svg('m1-ps-grid-tt6')); assert.equal(say('m1-ps-grid-tt6'), 'Đúng, tới c' + h[h.indexOf('Ngôi sao') + 2].slice(1));
  const b = hàng(svg('m1-ps-order-tt5')).filter((k) => k !== 'xanh'); assert.equal(b[0], 'cua'); assert.equal(b[b.indexOf('vang') - 1], 'do'); assert.equal(say('m1-ps-order-tt5'), 'Bạn áo đỏ');
  const x5 = [...svg('m1-ps-order-tt6').matchAll(/data-xe="(\w+)"/g)].map((m) => m[1]); assert.equal(say('m1-ps-order-tt6'), x5.indexOf('cam') + ' xe');
});

test('khối: đo cạnh hộp, đếm tấm bìa, hai hàng, hình mẫu', () => {
  const [, a, b] = svg('m1-so-identify-tt5').split('data-hop="').map(khối); assert.equal(new Set(a[0]).size, 2); assert.equal(new Set(b[0]).size, 1); assert.equal(say('m1-so-identify-tt5'), 'Hộp B');
  const n = svg('m1-so-identify-tt6'); assert.equal((n.match(/data-bia="dai"/g) || []).length, 4); assert.equal((n.match(/data-bia="vuong"/g) || []).length, 2); assert.equal(say('m1-so-identify-tt6'), 'Sai, hộp chữ nhật');
  const h = svg('m1-so-count-tt5'); assert.equal(đồ(h, 'truoc'), đồ(h, 'sau')); assert.equal(say('m1-so-count-tt5'), khối(h).length + ' khối'); assert.equal(no(byId['m1-so-count-tt5']).text.vi, đồ(h, 'truoc') + ' khối');
  const [, mẫu, khay] = svg('m1-so-count-tt6').split('data-ben="').map((x) => khối(x).length); assert.equal(say('m1-so-count-tt6'), 'Thiếu ' + (mẫu - khay) + ' khối');
});

test('bài toán có lời văn: đếm bạn, bánh, hoa, bướm, ghế rồi tính lại', () => {
  const [, xe, chờ] = svg('m1-wp-choose-tt5').split('data-ben="'); assert.equal(say('m1-wp-choose-tt5'), đồ(xe, 'ban') + ' cộng ' + đồ(chờ, 'kid')); assert.ok(svg('m1-wp-choose-tt5').includes('data-so="8"'));
  const k = svg('m1-wp-choose-tt6'); assert.equal(say('m1-wp-choose-tt6'), đồ(k, 'banh') + đồ(k, 'trong') + ' trừ ' + đồ(k, 'banh'));
  const f = svg('m1-wp-answer-tt5'); assert.equal(say('m1-wp-answer-tt5'), đồ(f, 'hoa') - đồ(f, 'buom') + ' con'); assert.equal(no(byId['m1-wp-answer-tt5']).text.vi, đồ(f, 'buom') + ' con');
  const g = svg('m1-wp-answer-tt6'); assert.equal(say('m1-wp-answer-tt6'), +/data-ghe="(\d+)"/.exec(g)[1] - đồ(g, 'ghe') + ' bạn');
});
