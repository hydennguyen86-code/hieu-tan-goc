/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 5 (drills/toan2-tim-loi-5.js): 6 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-tim-loi-5.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2TimLoi5Drills);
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

test('khung: 3 bộ, 6 kĩ năng, mỗi kĩ năng 4 câu, xem lại đúng bài', () => {
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(tp|et|lr)-/.test(s.id));
  assert.equal(SETS.length, 3); assert.equal(new Set(QS.map((q) => q.id)).size, 24); assert.equal(skills.length, 6);
  assert.deepEqual(SETS.flatMap((s) => s.levels.map((l) => l.key)).sort(), skills.map((s) => s.id).sort());
  SETS.forEach((s) => s.levels.forEach((l) => {
    const qs = s.questions.filter((q) => q.level === l.key), sk = skills.find((x) => x.id === l.key);
    assert.equal(l.count, 4); assert.deepEqual(qs.map((q) => q.id), ['tt5', 'tt6', 'tt7', 'tt8'].map((k) => l.key + '-' + k));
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
  assert.equal(QS.filter((q) => q.figure).length, 16);
});

test('đáp án đúng rải đều ba chỗ, không luôn dài nhất hay ngắn nhất', () => {
  const at = [0, 0, 0]; QS.forEach((q) => { at[q.options.findIndex((o) => o.correct)]++; }); at.forEach((n) => assert.ok(n === 8, at.join()));
  ['vi', 'en'].forEach((g) => {
    let dài = 0, ngắn = 0;
    QS.forEach((q) => { const a = ok(q).text[g].length, b = q.options.filter((o) => !o.correct).map((o) => o.text[g].length); if (a > Math.max(...b)) dài++; if (a < Math.min(...b)) ngắn++; });
    assert.ok(dài <= 8 && ngắn <= 8, g + ' ' + dài + ' ' + ngắn);
  });
});

const ô = (c) => (c.vi || c);
const các = (s) => (ô(s).replace(/(\d) (?=\d{3}(\D|$))/g, '$1').match(/\d+/g) || []).map(Number);
const cột = (id) => D(id).hang.map((r) => các(r[1])[0]);
const tổng = (x) => x.reduce((a, b) => a + b, 0);
const đề = (id) => các(byId[id].prompt.vi);

test('bài của bạn: 2 câu đúng hết, 4 câu có đúng một ô nhầm; ô đem làm phương án sai tự nó đúng', () => {
  const T = QS.filter((q) => q.id.endsWith('tt5')), đếm = {}; assert.equal(T.length, 6);
  T.forEach((q) => { assert.equal(q.data.loai, 'day'); assert.deepEqual(q.data.o.map((x) => ô(x).slice(0, 2)), ['1)', '2)', '3)'], q.id); q.options.forEach((o) => assert.match(o.text.vi, /^(Đúng cả ba ô|Nhầm ở ô [123])$/)); assert.ok(q.options.some((o) => o.text.vi === 'Đúng cả ba ô')); const k = ok(q).text.vi; đếm[k] = (đếm[k] || 0) + 1; });
  assert.deepEqual(đếm, { 'Đúng cả ba ô': 2, 'Nhầm ở ô 1': 1, 'Nhầm ở ô 2': 1, 'Nhầm ở ô 3': 2 });
  /* Mọi phép tính viết trong ô được tính lại; ô nào sai phải là ô đã nhầm hoặc ô theo sau nó. */
  const xét = (s) => { const m = /(\d+) ([+−×:]) (\d+) = (\d+)/.exec(s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1')); if (!m) return true; const [a, b, c] = [+m[1], +m[3], +m[4]]; return { '+': a + b, '−': a - b, '×': a * b, ':': a / b }[m[2]] === c; };
  T.forEach((q) => q.data.o.forEach((x, i) => { const n = các(say(q.id))[0]; if (!n || i + 1 < n) assert.ok(xét(ô(x)), q.id + ' ô ' + (i + 1)); }));
  assert.equal(5 * 8, 40); assert.equal(45 / 5, 9); assert.notEqual(5 * 10, 15); assert.notEqual(20 + 9, 11); assert.match(byId['m2-lr-story-tt5'].explain.vi, /20 \+ 9 = 29/);
});
const hình = (id) => D(id).hang.map((r) => r.soHinh);

test('thừa số, tích, số bị chia, số chia, thương: tính lại', () => {
  const [a, b] = cột('m2-tp-mul-tt6'); is('m2-tp-mul-tt6', a * b - a * (b - 1), [1, b]);
  const [k, lớn, bé] = đề('m2-tp-mul-tt7'), hợp = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => k * n > lớn && k * n < bé); assert.deepEqual(hợp, [7]); is('m2-tp-mul-tt7', 7, [6, 8]);
  const h = hình('m2-tp-mul-tt8'); assert.equal(D('m2-tp-mul-tt8').moiHinh, 2); is('m2-tp-mul-tt8', tổng(h), [h[0], 2 * tổng(h)]);
  const [c, d] = cột('m2-tp-div-tt6'); assert.equal(say('m2-tp-div-tt6'), 'Bớt ' + (c / d - (c - 5) / d));
  const [chia, thương] = đề('m2-tp-div-tt7'); is('m2-tp-div-tt7', chia * thương, [chia + thương, thương / chia]);
  const kẹo = tổng(cột('m2-tp-div-tt8')); is('m2-tp-div-tt8', kẹo, [kẹo / 5, 5]);
});

test('ước lượng theo chục: tính lại', () => {
  const n = hình('m2-et-estimate-tt6')[0]; is('m2-et-estimate-tt6', 5 * n, [10 * n, 10 * n - 5]);
  const [A, B] = cột('m2-et-estimate-tt7'), cả = đề('m2-et-estimate-tt7')[0]; is('m2-et-estimate-tt7', cả - A - B, [A + B, cả - A]);
  is('m2-et-estimate-tt8', 3 * (10 + 10), [3 * 10, 10 + 10]);
  const [, mẫu, thật] = đề('m2-et-sense-tt6'); assert.equal(say('m2-et-sense-tt6'), mẫu < thật ? 'Ít hơn số thật' : 'Nhiều hơn số thật');
  const hộp = D('m2-et-sense-tt7').hang.map((r) => [r.nhan.vi, Math.abs(10 * r.soHinh - 62)]).sort((x, y) => x[1] - y[1]); assert.ok(hộp[0][1] < hộp[1][1]); assert.equal(say('m2-et-sense-tt7'), hộp[0][0]);
});

test('tính từ trái sang phải: tính lại', () => {
  is('m2-lr-compute-tt6', 64 - 20 - 9, [64 - 20, 53 + 9]); assert.equal(64 - 20 + 9, 53);
  const [bớt, thêm, cuối] = D('m2-lr-compute-tt7').o.slice(1).map((x) => các(x)[0]); is('m2-lr-compute-tt7', cuối - thêm + bớt, [cuối - bớt + thêm, cuối + bớt + thêm]);
  const [ghế, k, xuống, lên] = đề('m2-lr-compute-tt8'); is('m2-lr-compute-tt8', k - xuống + lên - ghế, [ghế - (k - xuống), ghế - (k - xuống - lên)]);
  const [sáng, trưa, chiều] = cột('m2-lr-story-tt6'); assert.equal(say('m2-lr-story-tt6'), 'Nhiều hơn ' + (sáng + chiều - (sáng - trưa + chiều)) + ' con');
  const [có, , mua, còn] = D('m2-lr-story-tt7').o.map((x) => các(x)[0]); is('m2-lr-story-tt7', có + mua - còn, [có - còn, còn + mua]);
  const [t, bút, cho_, truyện] = đề('m2-lr-story-tt8'); is('m2-lr-story-tt8', truyện - (t - bút + cho_), [t - truyện, truyện - (t - bút)]);
});
