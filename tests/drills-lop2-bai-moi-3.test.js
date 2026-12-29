/* Bộ luyện cho bốn bài lớp 2 mới, phần 3 (drills/toan2-bai-moi-3.js, tnxh2-bai-moi-3.js): 8 kĩ năng × 4 câu, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-3.js', 'drills/tnxh2-bai-moi-3.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi3Drills, ...KL.tnxh2BaiMoi3Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(pg|ch)|s2-(fw|ts))-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['de1', 'de2', 'tt1', 'tt2'].map((k) => l.key + '-' + k));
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
  assert.equal(QS.filter((q) => q.figure).length, 27);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n >= 9 && n <= 12, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 32 / 3 && ngắn <= 32 / 3, g + ' ' + dài + ' ' + ngắn);
  });
});

const hàng = (id) => Object.fromEntries(D(id).hang.map((r) => [r.nhan.vi, r.soHinh]));
const ô = (c) => (c.vi || c);
const tổng = (a) => a.reduce((x, y) => x + y, 0);

test('biểu đồ tranh: đáp án và hai lỗi hay gặp tính lại từ số hình', () => {
  QS.filter((q) => q.data && q.data.loai === 'tranh').forEach((q) => assert.equal(q.data.moiHinh, 1, q.id));
  const bút = hàng('m2-pg-read-de1'); is('m2-pg-read-de1', bút['Bút chì'], [bút['Bút chì'] - 1, bút['Bút sáp']]);
  is('m2-pg-read-de2', 2 * 5 + 3, [2 * 4 + 3, 2 * 5]);
  const nhất = (h, f) => Object.keys(h).filter((k) => h[k] === f(...Object.values(h)));
  assert.deepEqual(nhất(hàng('m2-pg-read-tt1'), Math.min), [say('m2-pg-read-tt1')]);
  const tem = hàng('m2-pg-read-tt2'); is('m2-pg-read-tt2', tem['Tàu thuỷ'], [tem['Máy bay'], tem['Xe lửa']]); assert.match(say('m2-pg-read-tt2'), /^Đúng/);
  const quả = hàng('m2-pg-compare-de1'); is('m2-pg-compare-de1', quả['Táo'] - quả['Lê'], [quả['Táo'], quả['Táo'] + quả['Lê']]);
  const lá = Object.values(hàng('m2-pg-compare-de2')); is('m2-pg-compare-de2', tổng(lá), [lá[0] + lá[1], tổng(lá) - 1]);
  const trò = hàng('m2-pg-compare-tt1'); is('m2-pg-compare-tt1', trò['Ô ăn quan'] - trò['Bịt mắt'], [trò['Bịt mắt'], trò['Ô ăn quan'] + trò['Bịt mắt']]);
  const bánh = hàng('m2-pg-compare-tt2'); assert.deepEqual(nhất(bánh, Math.max), ['Bánh chuối']); bánh['Bánh chuối'] -= 3; assert.deepEqual(nhất(bánh, Math.max).map((k) => 'Bánh ' + k.toLowerCase()), [say('m2-pg-compare-tt2')]);
});

test('khả năng: chắc chắn, có thể, không thể tính lại từ số đồ vật trong bảng', () => {
  const xét = (id, màu, đổi) => { const h = Object.fromEntries(D(id).hang.map((r) => [ô(r[0]), +ô(r[1])])); if (đổi) đổi(h); const có = h[màu] || 0, cả = tổng(Object.values(h)); return !có ? 'Không thể' : có === cả ? 'Chắc chắn' : 'Có thể'; };
  Object.entries({ 'judge-de1': 'Xanh', 'judge-de2': 'Tím', 'judge-tt1': 'Trắng', 'reason-de1': 'Cam', 'reason-tt1': 'Đỏ' }).forEach(([k, m]) => assert.equal(say('m2-ch-' + k), xét('m2-ch-' + k, m), k));
  assert.equal(say('m2-ch-reason-de2'), xét('m2-ch-reason-de2', 'Xanh', (h) => { h['Tím'] = 0; }));
  assert.equal(xét('m2-ch-judge-tt2', 'Đỏ'), 'Có thể'); assert.equal(say('m2-ch-judge-tt2'), 'Sai, chỉ có thể');
  assert.equal(xét('m2-ch-reason-tt2', 'Trắng'), 'Chắc chắn'); assert.equal(xét('m2-ch-reason-tt2', 'Trắng', (h) => { h['Vàng'] += 2; }), 'Có thể'); assert.equal(say('m2-ch-reason-tt2'), 'Đúng, có hai màu');
});

test('gia đình: số thế hệ và việc nhà tính lại từ bảng', () => {
  const BẬC = { 'Cụ': 1, 'Ông': 2, 'Bà': 2, 'Bố': 3, 'Mẹ': 3, 'Anh': 4, 'Chị': 4, 'Em': 4, 'Con': 4 }, vai = (id) => D(id).hang.map((r) => BẬC[ô(r[1])]);
  ['de1', 'tt1', 'tt2'].forEach((k) => { const id = 's2-fw-generations-' + k, v = vai(id); assert.ok(v.every(Boolean)); assert.equal(num(say(id)), new Set(v).size, id); });
  assert.deepEqual(D('s2-fw-generations-de2').hang.filter((r) => BẬC[ô(r[1])] === Math.min(...vai('s2-fw-generations-de2'))).map((r) => ô(r[0])), [say('s2-fw-generations-de2')]);
  const việc = D('s2-fw-work-share-tt1').hang.map((r) => ô(r[1])); assert.equal(việc.filter((x) => x === 'Mẹ').length, 3); assert.equal(việc.filter((x) => x === 'Bố').length, 1); assert.equal(say('s2-fw-work-share-tt1'), 'Bố nhận thêm rửa bát');
  Object.entries({ de1: 'Cả hai việc', de2: 'Nam hay nữ đều làm được', tt2: 'Sai, đó cũng là việc' }).forEach(([k, v]) => assert.equal(say('s2-fw-work-share-' + k), v));
});

test('biển báo: loại biển tính từ hình dạng và màu; không số hiệu, mức phạt, số khẩn cấp', () => {
  const loại = (h, n) => /tròn/i.test(h) && /trắng/i.test(n) ? 'cấm' : /tam giác/i.test(h) && /vàng/i.test(n) ? 'nguy hiểm' : /vuông|chữ nhật/i.test(h) && /xanh dương/i.test(n) ? 'chỉ dẫn' : '?';
  const một = (id) => { const h = Object.fromEntries(D(id).hang.map((r) => [ô(r[0]), ô(r[1])])); return loại(h['Hình dạng'], h['Nền']); };
  assert.equal(một('s2-ts-signs-de1'), 'nguy hiểm'); assert.equal(say('s2-ts-signs-de1'), 'Biển báo nguy hiểm');
  assert.deepEqual(D('s2-ts-signs-de2').hang.filter((r) => loại(...ô(r[1]).split(', ')) === 'chỉ dẫn').map((r) => 'Biển ' + ô(r[0])), [say('s2-ts-signs-de2')]);
  assert.equal(một('s2-ts-signs-tt1'), 'chỉ dẫn'); assert.match(say('s2-ts-signs-tt1'), /^Chỉ dẫn/); assert.equal(một('s2-ts-signs-tt2'), 'cấm'); assert.equal(say('s2-ts-signs-tt2'), 'Sai, là cấm xe đạp');
  ['de1', 'de2'].forEach((k) => assert.ok(D('s2-ts-safe-travel-' + k).o.some((o) => o.vi === say('s2-ts-safe-travel-' + k)), k));
  assert.equal(say('s2-ts-safe-travel-tt1'), 'Chờ chuyến có áo phao'); assert.equal(say('s2-ts-safe-travel-tt2'), 'Sai, chờ mọi người xuống');
  assert.doesNotMatch(JSON.stringify(QS.map((q) => [q.prompt, q.explain, q.options])), /phạt|km\/h|nền xanh là|P\.\d|tai nạn/i);
});
