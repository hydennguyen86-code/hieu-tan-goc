/* Bộ luyện cho bốn bài Toán 2, phần 9 (drills/toan2-bai-moi-9.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-9.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2BaiMoi9Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(ck|le|pg|at)-/.test(s.id));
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
  assert.equal(QS.filter((q) => q.figure).length, 26);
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
const số = (c) => +ô(c).replace(/\D/g, '');
const cột = (id) => D(id).hang.map((r) => số(r[1]));
const hình = (id) => D(id).hang.map((r) => r.soHinh);
const tên = (id) => D(id).hang.map((r) => ô(r.nhan || r[0]));
const các = (s) => (ô(s).match(/\d+/g) || []).map(Number);
const chữ = (id) => [say(id), ...byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi)];
const phút = (m) => m.gio * 60 + m.phut;
const giờ = (s) => { const [h, p = 0] = các(s); return h * 60 + p; };
const phép = (s) => { const [x, y] = các(s); return /\+/.test(ô(s)) ? x + y : x - y; };

test('đồng hồ, lịch: đáp án tính lại từ kim và từ ngày', () => {
  const [vẽ, đọc] = D('m2-ck-time-de3').mat; assert.ok(phút(đọc) < phút(vẽ)); assert.equal(say('m2-ck-time-de3'), 'Đọc sách trước');
  const hết = phút(D('m2-ck-time-de4').mat[0]); assert.deepEqual(chữ('m2-ck-time-de4').map(giờ), [hết - 30, hết - 15, hết + 30]);
  const tới = phút(D('m2-ck-time-tt3').mat[0]) + 12 * 60; assert.equal(tới - 15 * 60, 30); assert.equal(say('m2-ck-time-tt3'), 'Muộn 30 phút');
  assert.equal(giờ(say('m2-ck-time-tt4')), phút(D('m2-ck-time-tt4').mat[0])); assert.match(say('m2-ck-time-tt4'), /^Sai/);
  const ngày = Object.fromEntries(D('m2-ck-calendar-de3').hang.map((r) => [ô(r[0]), số(r[1])])); chữ('m2-ck-calendar-de3').forEach((s, i) => { const [a, b] = s.split(' và '); assert.equal(ngày[b] - ngày[a] === 7, i === 0, s); });
  const này = cột('m2-ck-calendar-de4')[1]; is('m2-ck-calendar-de4', này - 7, [này - 5, này + 7]);
  const h = các(D('m2-ck-calendar-tt3').o[0])[0]; assert.equal(ô(D('m2-ck-calendar-tt3').o[3]), 'Thứ Sáu: ?'); is('m2-ck-calendar-tt3', h + 3, [h + 2, h + 4]);
  assert.equal(say('m2-ck-calendar-tt4'), 'Thứ Tư ngày ' + (15 - 2));
});

test('độ dài: đáp án tính lại từ số đo', () => {
  const cm = (s) => các(s)[0] * (/dm/.test(s) ? 10 : /cm/.test(s) ? 1 : 100);
  const dây = D('m2-le-units-de3').hang; assert.equal(say('m2-le-units-de3'), dây.slice().sort((a, b) => cm(a[1]) - cm(b[1])).map((r) => r[0]).join(', '));
  const vật = D('m2-le-units-de4').hang; assert.equal(say('m2-le-units-de4'), ô(vật.find((r) => cm(r[1]) > 1000)[0])); assert.equal(vật.filter((r) => cm(r[1]) > 1000).length, 1);
  is('m2-le-units-tt3', 10 - 3, [3 - 1, 100 - 3]); assert.equal(num(say('m2-le-units-tt4')), 1000 - 900); assert.match(say('m2-le-units-tt4'), /^Đúng/);
  const a = D('m2-le-measure-de3'); is('m2-le-measure-de3', a.den - a.tu, [a.den, a.den - a.tu + 1]);
  const b = D('m2-le-measure-de4'); is('m2-le-measure-de4', 9 - (b.den - b.tu), [9 - b.den, b.den - b.tu]);
  const [A, B] = D('m2-le-measure-tt3').duong.map((d) => d.chang.map((c) => các(c)[0])), cộng = (x) => x.reduce((p, q) => p + q, 0); is('m2-le-measure-tt3', cộng(B) - cộng(A), [B[0] - A[0], cộng(A)]);
  assert.equal(say('m2-le-measure-tt4'), 'Ngắn đi 5 cm');
});

test('biểu đồ tranh: đáp án tính lại từ số hình', () => {
  const vạch = D('m2-pg-read-de3').hang.map((r) => { const [bó, lẻ = 0] = các(r[1]); return [ô(r[0]), bó * 5 + lẻ]; }).sort((a, b) => b[1] - a[1]); assert.ok(vạch[0][1] > vạch[1][1]); assert.equal(say('m2-pg-read-de3'), 'Quả ' + vạch[0][0].toLowerCase());
  const [cúc, hồng] = hình('m2-pg-read-de4'); is('m2-pg-read-de4', 16 - cúc - hồng, [cúc + hồng, 16 - hồng]);
  const con = hình('m2-pg-read-tt3'), bay = tên('m2-pg-read-tt3').indexOf('Chim sâu'), cả = con.reduce((a, b) => a + b, 0); is('m2-pg-read-tt3', cả - con[bay], [cả, con[0]]); assert.match(say('m2-pg-read-tt4'), /^Sai/);
  const ly = Object.fromEntries(tên('m2-pg-compare-de3').map((n, i) => [n.toLowerCase(), hình('m2-pg-compare-de3')[i]])); chữ('m2-pg-compare-de3').forEach((s, i) => { const [a, b] = s.toLowerCase().split(' và '); assert.equal(ly[a] + ly[b] === ly['nước lọc'], i === 0, s); });
  const bóng = hình('m2-pg-compare-de4').map((n, i) => (tên('m2-pg-compare-de4')[i] === 'Bóng bàn' ? n + 3 : n)); assert.equal(say('m2-pg-compare-de4'), tên('m2-pg-compare-de4')[bóng.indexOf(Math.min(...bóng))]); assert.equal(new Set(bóng).size, 3);
  const [đỏ, xanh] = hình('m2-pg-compare-tt3'); is('m2-pg-compare-tt3', Math.min(đỏ, xanh), [đỏ + xanh, đỏ]);
  const [hát, múa] = hình('m2-pg-compare-tt4'); assert.equal(hát - 1, múa + 1); assert.equal(say('m2-pg-compare-tt4'), 'Hai tổ bằng nhau');
});

test('cộng, trừ đến 1 000: đáp án tính lại, mỗi phép đổi nhiều nhất một lần', () => {
  const đổi = (x, y) => { let n = 0, nhớ = 0; for (let p = 1; p <= 100; p *= 10) { const t = Math.floor(x / p) % 10 + Math.floor(y / p) % 10 + nhớ; nhớ = t > 9 ? 1 : 0; n += nhớ; } return n; };
  D('m2-at-add-de3').hang.forEach((r) => assert.equal(đổi(...các(r[1])), 'Thẻ ' + r[0] === say('m2-at-add-de3') ? 0 : 1, r[1]));
  const [hai, , cả] = cột('m2-at-add-de4'); is('m2-at-add-de4', cả - hai, [cả - hai + 10, cả + hai]); assert.equal(đổi(hai, cả - hai), 1);
  const [x, y] = cột('m2-at-add-tt3'); assert.equal(say('m2-at-add-tt3'), 'Thiếu ' + (x + y - 300) + ' hộp'); assert.equal(num(say('m2-at-add-tt4')), 123 + 245);
  D('m2-at-sub-de3').hang.forEach((r) => assert.equal(phép(r[1]) === 351, 'Thẻ ' + r[0] === say('m2-at-sub-de3'), r[1]));
  const [in1, còn] = cột('m2-at-sub-de4'); is('m2-at-sub-de4', in1 - còn, [346, in1 - còn + 10]); assert.equal(đổi(còn, in1 - còn), 1);
  const [a, b] = cột('m2-at-sub-tt3'); is('m2-at-sub-tt3', a - b, [434, a]); assert.equal(đổi(b, a - b), 1);
  const [p, q] = D('m2-at-sub-tt4').o.map(phép); assert.equal(p, q); assert.equal(num(say('m2-at-sub-tt4')), q);
});
