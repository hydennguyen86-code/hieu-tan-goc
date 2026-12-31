/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 2 (drills/toan2-tim-loi-2.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-tim-loi-2.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2TimLoi2Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(tm|nk|at|mo)-/.test(s.id));
  assert.equal(SETS.length, 4); assert.equal(new Set(QS.map((q) => q.id)).size, 32); assert.equal(skills.length, 8);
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
const các = (s) => (ô(s).replace(/(\d) (?=\d{3}(\D|$))/g, '$1').match(/\d+/g) || []).map(Number);
const cột = (id) => D(id).hang.map((r) => các(r[1])[0]);
const tổng = (x) => x.reduce((a, b) => a + b, 0);
const đề = (id) => các(byId[id].prompt.vi);

test('bài của bạn: 3 câu đúng hết, 5 câu có đúng một ô nhầm; ô đem làm phương án sai tự nó đúng', () => {
  const T = QS.filter((q) => q.id.endsWith('tt5')), đếm = {}; assert.equal(T.length, 8);
  T.forEach((q) => { assert.equal(q.data.loai, 'day'); assert.deepEqual(q.data.o.map((x) => ô(x).slice(0, 2)), ['1)', '2)', '3)'], q.id); q.options.forEach((o) => assert.match(o.text.vi, /^(Đúng cả ba ô|Nhầm ở ô [123])$/)); assert.ok(q.options.some((o) => o.text.vi === 'Đúng cả ba ô')); const k = ok(q).text.vi; đếm[k] = (đếm[k] || 0) + 1; });
  assert.deepEqual(đếm, { 'Đúng cả ba ô': 3, 'Nhầm ở ô 1': 2, 'Nhầm ở ô 2': 2, 'Nhầm ở ô 3': 1 });
  /* Mọi phép tính viết trong ô được tính lại; ô nào sai phải là ô đã nhầm hoặc ô theo sau nó. */
  const xét = (s) => { const m = /(\d+) ([+−×:]) (\d+) = (\d+)/.exec(s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1')); if (!m) return true; const [a, b, c] = [+m[1], +m[3], +m[4]]; return { '+': a + b, '−': a - b, '×': a * b, ':': a / b }[m[2]] === c; };
  T.forEach((q) => q.data.o.forEach((x, i) => { const n = các(say(q.id))[0]; if (!n || i + 1 < n) assert.ok(xét(ô(x)), q.id + ' ô ' + (i + 1)); }));
  assert.equal(xét(ô(D('m2-tm-mul-tt5').o[2])), false); assert.equal(xét(ô(D('m2-tm-div-tt5').o[2])), false);
  const [m, a] = các(ô(D('m2-mo-read-tt5').o[0]).slice(2)); assert.notEqual(m * a, các(ô(D('m2-mo-read-tt5').o[0]).slice(2))[2]);
  assert.notEqual(326 + 148, 464); assert.equal(784 - 359, 425); assert.equal(byId['m2-at-add-tt5'].explain.vi.includes(String(326 + 148)), true);
});

test('nhân, chia: đáp án tính lại, chỉ dùng bảng 2 và bảng 5', () => {
  is('m2-tm-mul-tt6', cột('m2-tm-mul-tt6')[0] + 5, [31, 37]);
  byId['m2-tm-mul-tt7'].options.forEach((o) => { const n = num(o.text.vi); assert.equal(n % 2 === 0 && n % 5 === 0, !!o.correct); });
  const [củ, chậu] = đề('m2-tm-mul-tt8'); is('m2-tm-mul-tt8', củ * chậu, [củ + chậu, củ * (chậu - 1)]);
  const [đầu, sau] = cột('m2-tm-div-tt6'); assert.equal(num(say('m2-tm-div-tt6')), sau / 2 - đầu / 2);
  const [lê, phần] = cột('m2-tm-div-tt7'); is('m2-tm-div-tt7', lê / phần, [lê - phần, lê + phần]);
  const [tờ, nhóm] = đề('m2-tm-div-tt8'); is('m2-tm-div-tt8', tờ / nhóm, [tờ - nhóm, tờ / nhóm - 1]);
});

test('số đến 1 000: đọc, viết, so sánh', () => {
  const [t, c, d] = D('m2-nk-read-tt6').hang[0].map(Number), n = t * 100 + c * 10 + d; is('m2-nk-read-tt6', n + 10, [n + 1, n + 100]);
  is('m2-nk-read-tt7', 1000 - 1, [990, 900]); is('m2-nk-read-tt8', 7 * 100 + 15, [750, 705]);
  const thêm = D('m2-nk-cmp-tt6').hang.map((r) => các(r[1])[0] * (/trăm/.test(ô(r[1])) ? 100 : 10)); assert.ok(thêm[0] > thêm[1]); assert.equal(say('m2-nk-cmp-tt6'), 'Thẻ A');
  byId['m2-nk-cmp-tt7'].options.forEach((o) => assert.equal(402 + num(o.text.vi) * 10 > đề('m2-nk-cmp-tt7')[0], !!o.correct));
  const xa = D('m2-nk-cmp-tt8').hang; assert.equal(ô(xa.find((r) => các(r[1])[0] === Math.min(...cột('m2-nk-cmp-tt8')))[0]), say('m2-nk-cmp-tt8'));
});

test('cộng, trừ trong phạm vi 1 000', () => {
  const [A, B] = D('m2-at-add-tt6').hang.map((r) => tổng(các(r[1]))); assert.equal(A, B); assert.equal(say('m2-at-add-tt6'), 'Vẫn như lúc đầu');
  const [a, , c] = cột('m2-at-add-tt7'); is('m2-at-add-tt7', c - a, [c + a, c - a + 10]);
  const [p, q] = cột('m2-at-add-tt8'); is('m2-at-add-tt8', p + q, [p + q - 100, p - q]);
  const [H, K] = D('m2-at-sub-tt6').hang.map((r) => các(r[1])[0] - các(r[1])[1]); assert.equal(H - K, 10); assert.equal(say('m2-at-sub-tt6'), 'Ít hơn 10');
  const [bán, còn] = cột('m2-at-sub-tt7'); is('m2-at-sub-tt7', bán + còn, [còn - bán, bán + còn - 10]);
  const [dây, cắt] = đề('m2-at-sub-tt8'); is('m2-at-sub-tt8', dây - cắt, [299, 401]);
});

test('tiền tập đếm: đáp án tính lại từ các tờ', () => {
  const [A, B] = D('m2-mo-read-tt6').hang.map((r) => { const [n, t] = các(r[1]); return n * t; }); assert.equal(A, B); is('m2-mo-read-tt6', 500 - 200, [500, 500 - B]);
  let ít = 99; for (let i = 0; i * 500 <= 700; i++) for (let j = 0; i * 500 + j * 200 <= 700; j++) ít = Math.min(ít, i + j + (700 - i * 500 - j * 200) / 100); is('m2-mo-read-tt7', ít, [3, 7]);
  assert.deepEqual(D('m2-mo-read-tt8').cot.filter((x) => x.so + 200 === 1000).map((x) => ô(x.nhan)), [say('m2-mo-read-tt8')]);
  const [cờ, chong] = cột('m2-mo-count-tt6'); assert.equal(cờ - chong, num(say('m2-mo-count-tt6'))); assert.match(say('m2-mo-count-tt6'), /^Được trả lại/);
  const [tiêu, còn] = D('m2-mo-count-tt7').hang.map((r) => r.soHinh); is('m2-mo-count-tt7', (tiêu + còn) * 100, [tiêu + còn, (tiêu - còn) * 100]);
  const [x, y] = cột('m2-mo-count-tt8'); is('m2-mo-count-tt8', 1000 - x - y, [1000 - x, x + y]);
  QS.filter((q) => /^m2-mo/.test(q.id)).forEach((q) => assert.match(q.prompt.vi, /tập đếm|Chơi bán hàng/, q.id));
});
