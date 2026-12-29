/* Bộ luyện cho bốn bài Toán 2, phần 8 (drills/toan2-bai-moi-8.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-8.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2BaiMoi8Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(nl|sp|tm|nk)-/.test(s.id));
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
  assert.equal(QS.filter((q) => q.figure).length, 25);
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
const tranh = (id) => D(id).hang.map((r) => r.soHinh * D(id).moiHinh);
const chữ = (id) => [say(id), ...byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi)];
const các = (s) => (ô(s).match(/\d+/g) || []).map(Number);

test('tia số: đáp án tính lại từ các vạch', () => {
  const [a, , , d] = D('m2-nl-read-de3').o.map((x) => số(x)); assert.deepEqual(các(say('m2-nl-read-de3')), [a + (d - a) / 3, a + 2 * (d - a) / 3]);
  const v = D('m2-nl-read-de4').o.map((x) => số(x)), bước = v[1] - v[0]; chữ('m2-nl-read-de4').forEach((s, i) => assert.equal(num(s) % bước !== 0, i === 0, s));
  const x = (id) => D(id).diem.map((p) => D(id).tu + p.vach);
  const [A, B] = x('m2-nl-read-tt3'); is('m2-nl-read-tt3', B - A, [B - A + 1, B - 30]);
  const sau = D('m2-nl-read-tt4').hang.map((r) => { const n = các(r[1]); return 2 * n[2] - n[1]; }); assert.deepEqual(các(say('m2-nl-read-tt4')), sau); assert.notEqual(sau[0], sau[1]); assert.match(say('m2-nl-read-tt4'), /^Đúng/);
  const [M] = x('m2-nl-next-de3'); assert.equal(M - 1, 48); is('m2-nl-next-de3', M + 1, [M, M - 2]);
  const thẻ = cột('m2-nl-next-de4'), liền = (n) => { const s = [...thẻ, n].sort((p, q) => p - q); return s.every((y, i) => !i || y === s[i - 1] + 1); }; chữ('m2-nl-next-de4').forEach((s, i) => assert.equal(liền(num(s)), i === 0, s));
  const [gọi, nam] = x('m2-nl-next-tt3'); is('m2-nl-next-tt3', nam - gọi - 1, [nam - gọi, nam - 45]); is('m2-nl-next-tt4', 34 + 2, [35, 33]);
});

test('tổng, hiệu: đáp án tính lại từ bảng, biểu đồ', () => {
  const thẻ = Object.fromEntries(D('m2-sp-sum-de3').hang.map((r) => [r[0], số(r[1])])); chữ('m2-sp-sum-de3').forEach((s, i) => { const [p, q] = s.match(/[A-D]/g); assert.equal(thẻ[p] + thẻ[q] === 50, i === 0, s); });
  const [h, , T] = cột('m2-sp-sum-de4'); is('m2-sp-sum-de4', T - h, [T + h, T - h - 10]);
  const [c, d] = D('m2-sp-sum-tt3').cot.map((x) => x.so); is('m2-sp-sum-tt3', 70 - c - d, [70 - d, c + d]); is('m2-sp-sum-tt4', 25 + 3 + 14 - 3, [42, 36]);
  const hiệu = Object.fromEntries(D('m2-sp-diff-de3').hang.map((r) => { const [p, q] = các(r[1]); return [r[0], p - q]; })); chữ('m2-sp-diff-de3').forEach((s, i) => { const [p, q] = s.match(/[A-D]/g); assert.equal(hiệu[p] === hiệu[q], i === 0, s); });
  const [, t, u] = cột('m2-sp-diff-de4'); is('m2-sp-diff-de4', t + u, [u - t, t + u - 10]);
  const [đỏ, xanh] = D('m2-sp-diff-tt3').cot.map((x) => x.so); is('m2-sp-diff-tt3', đỏ - 5 - xanh, [đỏ - xanh, đỏ + 5 - xanh]); assert.ok(50 - 15 < 50 - 10); assert.equal(say('m2-sp-diff-tt4'), 'Sai, hiệu bé đi');
});

test('nhân, chia với 2 và 5: đáp án tính lại từ hình', () => {
  const [a, b] = tranh('m2-tm-mul-de3'); is('m2-tm-mul-de3', b - a, [2, b]);
  assert.deepEqual(D('m2-tm-mul-de4').hang.filter((r) => các(r[1]).join() === '5,5,5').map((r) => 'Đĩa của ' + ô(r[0])), [say('m2-tm-mul-de4')]);
  const g = tranh('m2-tm-mul-tt3'); is('m2-tm-mul-tt3', g[0] + g[1], [(g[0] + g[1]) / 2, g[0]]); assert.equal(2 * 10, 5 * 4); assert.equal(say('m2-tm-mul-tt4'), 'Đúng, đều bằng 20');
  const [p, q] = tranh('m2-tm-div-de3'); is('m2-tm-div-de3', (p + q) / 5, [q / 5, p + q]);
  D('m2-tm-div-de4').hang.forEach((r) => { const [x, y, z] = các(r[1]); assert.equal(x * y, z); assert.equal('Thẻ ' + r[0] === say('m2-tm-div-de4'), z === 35); });
  is('m2-tm-div-tt3', 5 * 3, [5 + 3, 5 * 2]); assert.equal(say('m2-tm-div-tt4'), '5 hộp bánh');
});

test('số đến 1 000: đáp án tính lại từ thẻ', () => {
  const của = (id, f) => D(id).hang.filter((r) => f(số(r[1]))).map((r) => ô(r[0]));
  assert.deepEqual(của('m2-nk-read-de3', (n) => Math.floor(n / 100) === 5).map((x) => 'Số của ' + x), [say('m2-nk-read-de3')]);
  const c = cột('m2-nk-read-de4'), ghép = c.flatMap((x, i) => c.flatMap((y, j) => c.map((z, k) => (i !== j && j !== k && i !== k && x ? 100 * x + 10 * y + z : 0)))).filter(Boolean); assert.equal(num(say('m2-nk-read-de4')), Math.min(...ghép)); chữ('m2-nk-read-de4').forEach((s) => assert.ok(ghép.includes(num(s))));
  is('m2-nk-read-tt3', 12 * 10, [12 + 10, 102]); assert.ok(436 > 346); assert.equal(say('m2-nk-read-tt4'), 'Sai, nó lớn hơn');
  assert.deepEqual(của('m2-nk-cmp-de3', (n) => n > 480 && n < 520).map((x) => 'Thẻ của ' + x), [say('m2-nk-cmp-de3')]);
  assert.deepEqual(các(say('m2-nk-cmp-de4')), cột('m2-nk-cmp-de4').sort((x, y) => x - y)); assert.deepEqual(của('m2-nk-cmp-tt3', (n) => n <= 315).map((x) => 'Buổi ' + x.toLowerCase()), [say('m2-nk-cmp-tt3')]);
  assert.equal(647 - 100, 547); assert.equal(say('m2-nk-cmp-tt4'), 'Chỉ chữ số 6');
});
