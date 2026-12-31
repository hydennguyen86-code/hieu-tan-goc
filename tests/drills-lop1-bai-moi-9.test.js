/* Bộ luyện thêm cho sáu bài Tự nhiên và Xã hội 1, phần 9 (drills/tnxh1-bai-moi-7.js, tnxh1-bai-moi-8.js): 12 kĩ năng × 2 câu, 2 đáp án có hình.
 * Kiểm khung, độ dài chữ cho bé 6–7 tuổi, cân bằng đáp án; ĐẾM LẠI chỗ đứng, hơi nước, chồng khăn, loại thức ăn, nơi cần đến và bóng tay trong tranh để ra đáp án độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan1-on-tap.js', 'drills/tnxh1-on-tap.js', 'drills/tnxh1-bai-moi-7.js', 'drills/tnxh1-bai-moi-8.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.tnxh1BaiMoi7Drills, ...KL.tnxh1BaiMoi8Drills]);
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const ok = (q) => q.options.find((o) => o.correct), no = (q) => q.options.find((o) => !o.correct);
const say = (id) => ok(byId[id]).text.vi;
const svg = (id) => byId[id].figure.svg;
const words = (s) => s.trim().split(/\s+/).length;
const count = (s, t) => s.split(t).length - 1;
const obj = (s, cls) => count(s, 'class="obj-' + cls + '"');
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
test('khung: 6 bộ, 12 kĩ năng, mỗi kĩ năng 2 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^s1-(rs|fh|hb|cm|bp|se)-/.test(s.id));
  assert.equal(SETS.length, 6); assert.equal(QS.length, 24); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 12);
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
  assert.equal(QS.filter((q) => q.options[0].correct).length, 12);
  ['vi', 'en'].forEach((l) => {
    const d = QS.map((q) => ok(q).text[l].length - no(q).text[l].length);
    assert.ok(d.filter((x) => x > 0).length <= 24 / 3 && d.filter((x) => x < 0).length <= 24 / 3, l + ' ' + d.join());
  });
});

const chỗ = (s) => Object.fromEntries([...s.matchAll(/data-cho="(\w),(\d+)"/g)].map((m) => [m[1], +m[2]]));
const nhà = (s, k) => (s.match(new RegExp('class="obj-' + k + '"', 'g')) || []).length;

test('đi đường: mũ không che mắt, chỗ đứng không bị xe tải che, chờ xe dừng', () => {
  const m = [...svg('s1-rs-walk-tt4').matchAll(/data-mu="(\w),(\w+)"/g)]; assert.equal(say('s1-rs-walk-tt4'), 'Mũ ' + m.find((x) => x[2] === 'vua')[1]);
  const s = svg('s1-rs-cross-tt3'), xe = [...s.matchAll(/translate\(([\d.]+) [\d.]+\)[^>]*>\s*<rect x="-46"/g)].map((x) => +x[1]).sort((a, b) => a - b), c = chỗ(s); assert.equal(xe.length, 2);
  const thoáng = Object.keys(c).filter((k) => !(c[k] > xe[0] && c[k] < xe[1])); assert.equal(thoáng.length, 1); assert.equal(say('s1-rs-cross-tt3'), 'Chỗ ' + thoáng[0]);
  assert.equal(say('s1-rs-walk-tt3'), 'Dừng chờ xe ra'); assert.equal(say('s1-rs-cross-tt4'), 'Chờ xe dừng đã');
});

test('gia đình, nhà ở: chồng khăn, bình có hơi nước, kéo đầu tròn', () => {
  const k = byId['s1-fh-care-tt4']; assert.equal(nhà(ok(k).svg, 'khan'), nhà(no(k).svg, 'khan')); assert.equal(say(k.id), 'Chia làm hai lần');
  const b = [...svg('s1-fh-safety-tt3').matchAll(/data-binh="(\w+)"/g)].map((m) => m[1]); assert.deepEqual(b, ['nong', 'nguoi']); assert.equal(say('s1-fh-safety-tt3'), ['Bình xanh', 'Bình cam'][b.indexOf('nguoi')]);
  assert.equal(say('s1-fh-care-tt3'), 'Lau bàn'); assert.equal(say('s1-fh-safety-tt4'), 'Kéo đầu tròn');
});

test('cơ thể: cả sáng đều ngồi; khay thêm loại mới chứ không thêm món cũ', () => {
  assert.equal(count(svg('s1-hb-habits-tt3'), 'ngoi'), 3); assert.equal(say('s1-hb-habits-tt3'), 'Ra sân chơi bóng');
  const h = byId['s1-hb-habits-tt4']; assert.ok(h.figure.svg.includes('rice')); assert.ok(no(h).svg.includes('rice')); assert.ok(!ok(h).svg.includes('rice')); assert.ok(ok(h).svg.includes('greens') && ok(h).svg.includes('melon'));
  assert.equal(say('s1-hb-hygiene-tt3'), 'Xoa xà phòng'); assert.equal(say('s1-hb-hygiene-tt4'), 'Bàn chải mới');
});

test('nơi em sống: đếm nơi có việc, không đếm mọi nơi trong tranh', () => {
  const n = [...svg('s1-cm-places-jobs-tt3').matchAll(/data-noi="(\w+)"/g)].map((m) => m[1]); assert.equal(no(byId['s1-cm-places-jobs-tt3']).text.vi, n.length + ' nơi'); assert.equal(say('s1-cm-places-jobs-tt3'), n.filter((x) => x !== 'congvien').length + ' nơi');
  Object.entries({ 's1-cm-places-jobs-tt4': 'Đường sáng hơn', 's1-cm-care-customs-tt3': 'Để người ta xuống', 's1-cm-care-customs-tt4': 'Vẫy tay chào bạn' }).forEach(([k, v]) => assert.equal(say(k), v));
});

test('bộ phận cơ thể và giác quan: bóng tay, chỗ đứng xa trống, đáp án an toàn', () => {
  const s = svg('s1-se-habits-tt3'), đèn = [...s.matchAll(/data-ban="(\w),(\w+)"/g)], bóng = [...s.matchAll(/data-bong="(\w+)"/g)]; đèn.forEach((d, i) => assert.notEqual(d[2], bóng[i][1])); assert.equal(say('s1-se-habits-tt3'), 'Bàn ' + đèn.find((d) => d[2] === 'trai')[1]);
  const c = chỗ(svg('s1-se-habits-tt4')); assert.equal(say('s1-se-habits-tt4'), c.A > c.B ? 'Chỗ A' : 'Chỗ B');
  assert.ok(svg('s1-bp-team-tt3').includes('data-part="khan"')); assert.equal(say('s1-bp-team-tt3'), 'Tai và tay');
  Object.entries({ 's1-bp-parts-tt3': 'Cổ tay', 's1-bp-parts-tt4': 'Gót chân', 's1-bp-team-tt4': 'Đặt hộp xuống đã', 's1-se-help-tt3': 'Gọi ngay người lớn', 's1-se-help-tt4': 'Nói với người lớn' }).forEach(([k, v]) => assert.equal(say(k), v));
});
