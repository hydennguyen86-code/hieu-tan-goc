/* Bộ luyện cho bốn bài lớp 2, phần 13 (drills/tnxh2-bai-moi-9.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/tnxh2-bai-moi-9.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.tnxh2BaiMoi9Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^s2-(fl|ts|hs|ev)-/.test(s.id));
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
  assert.equal(QS.filter((q) => q.figure).length, 23);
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
const hàng = (id) => D(id).hang.map((r) => r.map(ô));
const ôDãy = (id) => D(id).o.map(ô);
/** Đúng một hàng thoả điều kiện, và hàng ấy là đáp án. */
const mộtHàng = (id, tên, f) => assert.deepEqual(hàng(id).filter(f).map((r) => (tên + ' ' + r[0]).trim()), [say(id)], id);

test('lũ và sạt lở: xem cả dốc lẫn cây, nước đang dâng, không ai lội', () => {
  mộtHàng('s2-fl-cause-de3', 'Đồi', (r) => r[1] === 'Rất dốc' && r[2] === 'Ít');
  assert.deepEqual(hàng('s2-fl-cause-de4'), [['1', 'Trong'], ['2', 'Đục']]); assert.equal(say('s2-fl-cause-de4'), 'Khay đất trống');
  assert.equal(say('s2-fl-cause-tt3'), 'Nước từ núi còn đổ về'); assert.match(say('s2-fl-cause-tt4'), /^Sai/);
  const nước = D('s2-fl-safety-de3').cot.map((c) => c.so); assert.ok(nước.every((n, i) => !i || n > nước[i - 1])); assert.equal(say('s2-fl-safety-de3'), 'Không, nước đang dâng');
  mộtHàng('s2-fl-safety-de4', 'Túi', (r) => /nước sạch/i.test(r[1]) && /đèn/i.test(r[1]));
  assert.equal(say('s2-fl-safety-tt3'), 'Quay lại, chọn đường khác'); assert.match(say('s2-fl-safety-tt4'), /^Đúng/);
  QS.filter((q) => /^s2-fl/.test(q.id)).forEach((q) => q.options.filter((o) => o.correct).forEach((o) => assert.doesNotMatch(o.text.vi, /lội|chạy qua/i, q.id)));
});

test('biển báo và đi xe: đếm theo nhóm, hình của ba nhóm biển, đủ hai điều trên đò', () => {
  const t = D('s2-ts-signs-de3').hang.map((r) => [ô(r.nhan), r.soHinh]), cấm = t.find((r) => /^Tròn/.test(r[0]))[1], cả = t.reduce((a, r) => a + r[1], 0);
  is('s2-ts-signs-de3', cả - cấm, [cấm, cả]);
  const hình = { 'Cấm': 'Tròn', 'Nguy hiểm': 'Tam giác', 'Chỉ dẫn': 'Vuông' }; assert.deepEqual(hàng('s2-ts-signs-de4').filter((r) => hình[r[0]] !== r[1]).map((r) => 'Dòng biển ' + r[0].toLowerCase()), [say('s2-ts-signs-de4')]);
  assert.equal(hàng('s2-ts-signs-tt3')[1][1], hình['Nguy hiểm']); assert.equal(say('s2-ts-signs-tt3'), 'Biển báo nguy hiểm');
  assert.deepEqual(hàng('s2-ts-signs-tt4').map((r) => r[1]), ['Tam giác', 'Đỏ', 'Trắng']); assert.equal(say('s2-ts-signs-tt4'), 'Đổi thành hình ' + hình['Cấm'].toLowerCase());
  is('s2-ts-safe-travel-de3', hàng('s2-ts-safe-travel-de3').filter((r) => r[1] === 'Có' && r[2] === 'Ngồi yên').length, [2, 3]);
  assert.equal(say('s2-ts-safe-travel-de4'), 'Trên đùi con'); assert.equal(say('s2-ts-safe-travel-tt3'), 'Nhờ người lớn chỉnh quai'); assert.match(say('s2-ts-safe-travel-tt4'), /^Sai/);
});

test('an toàn trong nhà: cất đúng cả hai điều, không tự xử lí đồ lạ, việc bếp còn sót', () => {
  mộtHàng('s2-hs-poison-de3', 'Chai', (r) => r[1] === 'Tủ khoá' && r[2] === 'Còn');
  assert.equal(say('s2-hs-poison-de4'), 'Báo người lớn'); assert.equal(say('s2-hs-poison-tt3'), 'Cất trên cao, có khoá'); assert.match(say('s2-hs-poison-tt4'), /^Sai/);
  assert.ok(ôDãy('s2-hs-clean-de3').indexOf('Quét sàn') < ôDãy('s2-hs-clean-de3').indexOf('Lau sàn')); assert.equal(say('s2-hs-clean-de3'), 'Bụi khô dễ quét hơn');
  assert.deepEqual(hàng('s2-hs-clean-de4').filter((r) => r[1] === 'Chưa').map((r) => r[0]), ['Đổ rác']); assert.equal(say('s2-hs-clean-de4'), 'Từ thùng rác');
  assert.equal(say('s2-hs-clean-tt3'), 'Táo lại dính bẩn'); assert.match(say('s2-hs-clean-tt4'), /^Đúng/);
  QS.filter((q) => /^s2-hs-poison/.test(q.id)).forEach((q) => q.options.filter((o) => o.correct).forEach((o) => assert.doesNotMatch(o.text.vi, /nếm|ngửi|thử/i, q.id)));
});

test('sự kiện ở trường: việc còn thiếu người, tổ thiếu bạn tính lại từ bảng', () => {
  mộtHàng('s2-ev-purpose-de3', '', (r) => +r[2] < +r[1]); mộtHàng('s2-ev-safety-de3', 'Tổ', (r) => +r[2] < +r[1]);
  assert.match(ôDãy('s2-ev-purpose-de4')[2], /^Sau/); assert.equal(say('s2-ev-purpose-de4'), 'Cất ghế, nhặt rác');
  assert.equal(say('s2-ev-purpose-tt3'), 'Gieo hạt vào chậu'); assert.equal(say('s2-ev-purpose-tt4'), 'Đúng, An tự chọn việc');
  mộtHàng('s2-ev-safety-de4', '', (r) => r[1] === 'Giữa sân'); assert.equal(say('s2-ev-safety-tt3'), 'Rủ bạn xếp vào góc'); assert.equal(say('s2-ev-safety-tt4'), 'Mũ và nước uống');
});
