/* Bộ luyện cho bốn bài lớp 2, phần 12 (drills/tnxh2-bai-moi-8.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh2-bai-moi-8.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh2BaiMoi8Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s2-(bm|br|ur|fw)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['de3', 'de4', 'tt3', 'tt4'].map((k) => l.key + '-' + k));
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
  assert.equal(QS.filter((q) => q.figure).length, 19);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 10 && n <= 11, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 32 / 3 && ngắn <= 32 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const hình = (id) => D(id).hang.map((r) => r.soHinh);
const ôDãy = (id) => D(id).o.map(ô);
/** Đáp án 'Buổi chiều' phải là hàng duy nhất đúng điều kiện. */
const hàng = (id, tên, f) => assert.deepEqual(D(id).hang.filter(f).map((r) => (tên + ' ' + ô(r[0])).trim().toLowerCase()), [say(id).toLowerCase()], id);
/** Đếm thế hệ: mỗi người đứng dưới bố hoặc mẹ của mình một hàng. */
const thếHệ = (cha) => { const h = (n) => (cha[n] ? h(cha[n]) + 1 : 1); return Math.max(...Object.keys(cha).map(h)); };

test('xương và cơ: đáp án đọc từ bảng, phải xem cả hai buổi, hai cơ thay nhau co', () => {
  assert.deepEqual(D('s2-bm-structure-de3').hang.map((r) => ô(r[1])), ['Có', 'Có', 'Không']); assert.equal(say('s2-bm-structure-de3'), 'Ở đó không có khớp');
  const động = ['Đạp xe', 'Nhảy dây']; hàng('s2-bm-muscles-de3', '', (r) => !động.includes(ô(r[1])) && !động.includes(ô(r[2])));
  const [gập, duỗi] = D('s2-bm-muscles-de4').hang.map((r) => r.map(ô)); assert.deepEqual([gập[1], gập[2], duỗi[1], duỗi[2]], ['Co ngắn', 'Dài ra', 'Dài ra', '?']); assert.equal(say('s2-bm-muscles-de4'), 'Co ngắn');
  assert.equal(say('s2-bm-structure-de4'), 'Xương sọ'); assert.equal(say('s2-bm-structure-tt3'), 'Một khung que cứng'); assert.equal(say('s2-bm-structure-tt4'), 'Khó gập lại');
  assert.equal(say('s2-bm-muscles-tt3'), 'Đứng dậy, vươn vai'); assert.match(say('s2-bm-muscles-tt4'), /^Đúng/);
});

test('hít thở: chiều đi của không khí, cột cao nhất, không trò nhịn thở', () => {
  const vào = ôDãy('s2-br-air-tt4'); assert.deepEqual(vào, ['Mũi', 'Khí quản', 'Hai lá phổi']); assert.match(say('s2-br-air-tt4'), /^Đúng, từ phổi ra mũi$/); assert.equal(say('s2-br-air-de3'), 'Lên mũi');
  assert.equal(say('s2-br-air-de4'), 'Hai lá phổi'); assert.equal(say('s2-br-air-tt3'), 'Khí quản');
  const c = D('s2-br-care-de3').cot, cao = c.reduce((a, b) => (a.so > b.so ? a : b)); assert.equal('Cột ' + ô(cao.nhan), say('s2-br-care-de3'));
  const [đọc, chạy] = D('s2-br-care-de4').hang.map((r) => +r[1]); is('s2-br-care-de4', đọc, [chạy, 50]);
  assert.equal(say('s2-br-care-tt3'), 'Che bằng khuỷu tay'); assert.match(say('s2-br-care-tt4'), /^Sai/);
  QS.filter((q) => /^s2-br/.test(q.id)).forEach((q) => assert.doesNotMatch(JSON.stringify([q.prompt, q.options, q.explain]), /nhịn thở|hold your breath/i, q.id));
});

test('bài tiết: thứ tự các bộ phận, không khuyên nhịn tiểu hay bớt uống nước', () => {
  assert.deepEqual(ôDãy('s2-ur-organs-de3'), ['Hai quả thận', '?', 'Bóng đái']); assert.equal(say('s2-ur-organs-de3'), 'Hai ống dẫn nước tiểu');
  assert.equal(say('s2-ur-organs-de4'), 'Nước tiểu chảy xuống dần'); assert.equal(say('s2-ur-organs-tt3'), 'Hai quả thận'); assert.match(say('s2-ur-organs-tt4'), /^Sai, còn qua máu/);
  hàng('s2-ur-care-de3', 'Buổi', (r) => ô(r[1]) === 'Chưa' && ô(r[2]) === 'Đá bóng'); assert.equal(say('s2-ur-care-de4'), 'Ít hơn mọi khi');
  assert.equal(say('s2-ur-care-tt3'), 'Giơ tay xin cô đi'); assert.match(say('s2-ur-care-tt4'), /^Sai, vẫn cần uống đủ$/);
});

test('gia đình: số thế hệ tính lại từ quan hệ, việc nhà không chia theo nam nữ', () => {
  is('s2-fw-generations-de3', thếHệ({ Ba: null, 'Tâm': 'Ba', 'Tư': 'Ba', Nam: 'Tâm' }), [4, 2]); assert.equal(D('s2-fw-generations-de3').hang.length, 4);
  const nhà = { 'Bố, mẹ và hai con': 2, 'Bà, mẹ và hai con': 3, 'Cụ, ông, bố và con': 4 }; byId['s2-fw-generations-de4'].options.forEach((o) => assert.equal(nhà[o.text.vi] === 2, !!o.correct, o.text.vi));
  assert.equal(thếHệ({ 'Bố': null, Minh: 'Bố' }), thếHệ({ 'Bố': null, Minh: 'Bố', 'Em': 'Bố' })); assert.match(say('s2-fw-generations-tt4'), /^Đúng/); assert.equal(say('s2-fw-generations-tt3'), 'Hàng của mẹ');
  const việc = hình('s2-fw-work-share-de3'); assert.equal(ô(D('s2-fw-work-share-de3').hang[việc.indexOf(Math.min(...việc))].nhan), say('s2-fw-work-share-de3')); assert.equal(việc.filter((n) => n === Math.min(...việc)).length, 1);
  assert.equal(say('s2-fw-work-share-de4'), 'Gấp khăn đã khô'); assert.equal(say('s2-fw-work-share-tt3'), 'Mọi người trong phố'); assert.equal(say('s2-fw-work-share-tt4'), 'Hai nghề đều đáng quý');
});
