/* Bộ luyện cho bốn bài lớp 2, phần 11 (drills/toan2-bai-moi-11.js, tnxh2-bai-moi-7.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-11.js', 'drills/tnxh2-bai-moi-7.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain([...KL.toan2BaiMoi11Drills, ...KL.tnxh2BaiMoi7Drills]);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^(m2-(tp|et|lr)|s2-sh)-/.test(s.id));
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
const số = (c) => +ô(c).replace(/\D/g, '');
const cột = (id) => D(id).hang.map((r) => số(r[1]));
const hình = (id) => D(id).hang.map((r) => r.soHinh);
const các = (s) => (ô(s).match(/\d+/g) || []).map(Number);
const chữ = (id) => [say(id), ...byId[id].options.filter((o) => !o.correct).map((o) => o.text.vi)];
/** Tính một dãy phép tính từ trái sang phải. */
const tính = (s) => { const p = ô(s).split(/\s+/); let v = +p[0]; for (let i = 1; i < p.length; i += 2) { const n = +p[i + 1]; v = { '+': v + n, '−': v - n, '×': v * n, ':': v / n }[p[i]]; } return v; };
/** Đáp án 'Thẻ B' phải là hàng duy nhất đúng điều kiện. */
const hàng = (id, tên, f) => assert.deepEqual(D(id).hang.filter(f).map((r) => (tên + ' ' + ô(r[0])).trim()), [say(id)], id);
const lớnNhất = (id) => { const k = D(id).hang.map((r) => tính(r[1])); hàng(id, 'Thẻ', (r) => tính(r[1]) === Math.max(...k)); };

test('tên gọi trong phép nhân, chia: đáp án tính lại, chỉ dùng bảng 2 và bảng 5', () => {
  const thẻ = cột('m2-tp-mul-de3'); hàng('m2-tp-mul-de3', 'Thẻ', (r) => thẻ.filter((n) => n !== số(r[1])).reduce((a, b) => a * b) === số(r[1]));
  lớnNhất('m2-tp-mul-de4');
  const [A, B] = D('m2-tp-mul-tt3').hang.map((r) => tính(r[1])); assert.equal(A, B); assert.equal(say('m2-tp-mul-tt3'), 'Hai tích bằng nhau');
  const [đầu, sau] = D('m2-tp-mul-tt4').o.map((x) => các(x)[0]); is('m2-tp-mul-tt4', 2 * sau - 2 * đầu, [sau - đầu, 2 * sau]);
  const đúng = { 'Số bị chia': 30, 'Số chia': 5, 'Thương': 6 }; assert.deepEqual(D('m2-tp-div-de3').hang.filter((r) => đúng[ô(r[0])] !== +r[1]).map((r) => 'Hàng ' + ô(r[0]).toLowerCase()), [say('m2-tp-div-de3')]);
  assert.ok(20 / 2 > 20 / 5); assert.equal(say('m2-tp-div-de4'), 'Chia cho 2'); assert.equal(say('m2-tp-div-tt3'), 'Số kẹo của mỗi bạn');
  const [p, q] = D('m2-tp-div-tt4').o.map(tính); assert.ok(q > p); assert.match(say('m2-tp-div-tt4'), /^Đúng/);
});

test('ước lượng theo chục: đáp án tính lại từ hình', () => {
  const [a, b] = hình('m2-et-estimate-de3').map((n) => n * 10); is('m2-et-estimate-de3', a - b, [(a - b) / 10, a + b]);
  const có = hình('m2-et-estimate-de4').reduce((x, y) => x + y); is('m2-et-estimate-de4', 8 - có, [có, 8]);
  const [đậu, trống, mỗi] = cột('m2-et-estimate-tt3'); is('m2-et-estimate-tt3', đậu * mỗi, [(đậu + trống) * mỗi, đậu]);
  const [hái, túi, biếu] = D('m2-et-estimate-tt4').o.map((x) => các(x)[0]); is('m2-et-estimate-tt4', hái - túi * biếu, [hái - biếu, hái - túi]);
  const [k1, k2] = hình('m2-et-sense-de3'); assert.ok(k2 > k1); assert.equal(say('m2-et-sense-de3'), 'Khay 2');
  const lệch = (r) => Math.abs(số(r[1]) - 42); hàng('m2-et-sense-de4', 'Bạn', (r) => D('m2-et-sense-de4').hang.every((x) => x === r || lệch(x) > lệch(r)));
  chữ('m2-et-sense-tt3').forEach((s, i) => assert.equal(num(s) > 30, i === 0, s)); assert.equal(say('m2-et-sense-tt4'), 'Nhiều hơn số thật');
});

test('tính từ trái sang phải: đáp án và lỗi hay gặp tính lại', () => {
  const dấu = { 'Trừ': '−', 'Cộng': '+', 'trừ': '−', 'cộng': '+' };
  chữ('m2-lr-compute-de3').forEach((s, i) => { const [x, y] = s.split(' rồi ').map((w) => dấu[w]); assert.equal(tính(`40 ${x} 10 ${y} 5`) === 35, i === 0, s); });
  lớnNhất('m2-lr-compute-de4'); const [a, b, c] = hình('m2-lr-compute-tt3').map((n) => n * 5); is('m2-lr-compute-tt3', a - b + c, [a - b, a + b + c]);
  assert.equal(tính(ô(D('m2-lr-compute-tt4').o[1]).split(' = ')[0]), 55); assert.match(say('m2-lr-compute-tt4'), /^Đúng/);
  chữ('m2-lr-story-de3').forEach((s, i) => assert.equal('20' + s.split(', rồi ').map((x) => (/^cho/i.test(x) ? ' − ' : ' + ') + num(x)).join('') === '20 − 5 + 8', i === 0, s));
  const o = D('m2-lr-story-de4').o.map(các); is('m2-lr-story-de4', o[1][1] + o[1][0], [o[1][1] - o[1][0], o[2][1]]); assert.equal(o[1][1] + o[2][0], o[2][1]);
  const [có, bán, thêm] = cột('m2-lr-story-tt3'); assert.ok(có > có - bán && có > có - bán + thêm); assert.equal(num(say('m2-lr-story-tt3')), có);
  is('m2-lr-story-tt4', tính('30 + 5 − 10'), [15, 35]);
});

test('mua bán: đáp án đọc từ nhiều cột, đồ hỏng hay hết hạn thì không mua', () => {
  const T = (c) => số(c); hàng('s2-sh-order-de4', '', (r) => ô(r[1]) === 'Hết' && ô(r[2]) === 'Cần');
  hàng('s2-sh-select-de3', 'Hộp', (r) => T(r[1]) > 6 && ô(r[2]) === 'Nguyên'); hàng('s2-sh-select-de4', 'Chai', (r) => T(r[1]) > 6);
  const [bút, vở] = cột('s2-sh-order-tt3'); assert.equal(15 - bút - vở, 0); assert.match(say('s2-sh-order-tt3'), /^Không/); assert.equal(num(say('s2-sh-order-tt4')), 20 - 15);
  const hộp = D('s2-sh-select-tt4').hang; assert.equal(ô(hộp[0][1]), ô(hộp[1][1])); assert.equal(ô(hộp[0][2]), 'Phồng'); assert.match(say('s2-sh-select-tt4'), /^Sai/);
  assert.equal(say('s2-sh-order-de3'), 'Xem giá, xem hạn dùng'); assert.equal(say('s2-sh-select-tt3'), 'Báo người lớn, chọn gói khác');
});
