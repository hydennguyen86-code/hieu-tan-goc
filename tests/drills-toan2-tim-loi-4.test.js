/* Bộ luyện Toán 2 tìm chỗ nhầm và đổi một dữ kiện, phần 4 (drills/toan2-tim-loi-4.js): 8 kĩ năng × 4 câu mới, 3 đáp án.
 * Kiểm khung, độ dài chữ cho bé 7–8 tuổi, cân bằng đáp án; tính lại đáp án từ số trong hình bằng cách độc lập. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
[...pathScripts(), 'drills/toan2-bai-moi-2.js', 'drills/toan2-bai-moi-10.js', 'drills/toan2-tim-loi-4.js'].forEach(env.run);
const plain = (x) => JSON.parse(JSON.stringify(x));
const SETS = plain(KL.toan2TimLoi4Drills);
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
  const skills = plain(KL.today.SKILLS).filter((s) => /^m2-(nl|sp|pt|ls)-/.test(s.id));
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
  assert.equal(QS.filter((q) => q.figure).length, 20);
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
  assert.deepEqual(đếm, { 'Đúng cả ba ô': 3, 'Nhầm ở ô 1': 1, 'Nhầm ở ô 2': 2, 'Nhầm ở ô 3': 2 });
  /* Mọi phép tính viết trong ô được tính lại; ô nào sai phải là ô đã nhầm hoặc ô theo sau nó. */
  const xét = (s) => { const m = /(\d+) ([+−×:]) (\d+) = (\d+)/.exec(s.replace(/(\d) (?=\d{3}(\D|$))/g, '$1')); if (!m) return true; const [a, b, c] = [+m[1], +m[3], +m[4]]; return { '+': a + b, '−': a - b, '×': a * b, ':': a / b }[m[2]] === c; };
  T.forEach((q) => q.data.o.forEach((x, i) => { const n = các(say(q.id))[0]; if (!n || i + 1 < n) assert.ok(xét(ô(x)), q.id + ' ô ' + (i + 1)); }));
  assert.equal((30 - 10) / (5 - 1), 5); assert.match(byId['m2-nl-read-tt5'].explain.vi, /4 khoảng/);
  assert.equal(59 - 34, 25); assert.match(byId['m2-sp-sum-tt5'].explain.vi, /59 − 34 = 25/); assert.notEqual(35 + 63, 63);
  assert.match(byId['m2-ls-lines-tt5'].explain.vi, /4 \+ 1 = 5 điểm/);
});

test('tia số: tính lại', () => {
  const o = D('m2-nl-read-tt6').o.map((x) => các(x)[0]); assert.ok(o.every((n, i) => !i || n - o[i - 1] === 2)); is('m2-nl-read-tt6', o[0] + 5 * (o.length - 1), [o.at(-1) + 5, o[0] + 5 * o.length]);
  is('m2-nl-read-tt7', 57 - 4, [57 + 4, 57 - 3]); is('m2-nl-read-tt8', (40 + 50) / 2, [41, 35]);
  is('m2-nl-next-tt6', 60 - 2 + 1, [61, 57]); is('m2-nl-next-tt8', 29 + 2, [30, 27]);
  byId['m2-nl-next-tt7'].options.forEach((x) => { const [a, b] = các(x.text.vi); assert.equal(b - a === 1 && a + b === 15, !!x.correct); });
});

test('số hạng, tổng, hiệu: tính lại', () => {
  const [A, B] = D('m2-sp-sum-tt6').hang.map((r) => tổng(các(r[1]))); assert.equal(say('m2-sp-sum-tt6'), 'Nhiều hơn ' + (B - A));
  is('m2-sp-sum-tt7', 18 / 2, [36, 16]); const bạn = tổng(cột('m2-sp-sum-tt8')); assert.equal(say('m2-sp-sum-tt8'), 'Thiếu ' + (bạn - 60) + ' suất');
  const [H, K] = D('m2-sp-diff-tt6').hang.map((r) => các(r[1])[0] - các(r[1])[1]); assert.equal(say('m2-sp-diff-tt6'), 'Lớn hơn ' + (K - H));
  const [bị, , hiệu] = cột('m2-sp-diff-tt7'); is('m2-sp-diff-tt7', bị - hiệu, [bị + hiệu, 32]); is('m2-sp-diff-tt8', 0, [24, 48]);
});

test('điểm và đường: kiểm bằng toạ độ và từng nét', () => {
  const P = (id) => Object.fromEntries(D(id).diem.map((p) => [p[0], p])), thẳng = (p, q, r) => (q[1] - p[1]) * (r[2] - p[2]) === (q[2] - p[2]) * (r[1] - p[1]);
  assert.deepEqual(D('m2-pt-identify-tt6').net, [['doan', 'M', 'N']]); is('m2-pt-identify-tt7', D('m2-pt-identify-tt7').net.filter((n) => n[0] === 'cong').length, [4, 1]);
  let p = P('m2-pt-collinear-tt6'); assert.ok(thẳng(p.A, p.B, p.C)); assert.ok(!thẳng(p.A, p.D, p.C)); assert.equal(p.A[2], p.D[2]);
  p = P('m2-pt-collinear-tt7'); const bộ = [['P', 'Q', 'R'], ['P', 'Q', 'S'], ['P', 'R', 'S'], ['Q', 'R', 'S']].filter((b) => thẳng(...b.map((c) => p[c]))); assert.deepEqual(bộ, [['P', 'Q', 'R']]); assert.ok(p.P[1] < p.Q[1] && p.Q[1] < p.R[1]); assert.equal(say('m2-pt-collinear-tt7'), 'Chấm Q');
  p = P('m2-pt-collinear-tt8'); byId['m2-pt-collinear-tt8'].options.forEach((x) => assert.equal(thẳng(...x.text.vi.match(/\b[KMNP]\b/g).map((c) => p[c])), !!x.correct));
});

test('đường gấp khúc: tính lại từ hình', () => {
  const dài = (id) => D(id).duong[0].chang.map((x) => các(x)[0]);
  const a = dài('m2-ls-lines-tt6'); is('m2-ls-lines-tt6', tổng(a), [a[0] + a[2], a[0] + a[1]]);
  [...KL.toan2BaiMoi2Drills, ...KL.toan2BaiMoi10Drills].flatMap((s) => s.questions).concat(QS).filter((q) => /đường gấp khúc|m2-ls-lines-(de1|de3|de4|tt2|tt6|tt8)$/.test(q.id) && q.data && q.data.loai === 'duong').forEach((q) => {
    const L = [...q.figure.svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*data-part="leg"/g)].map((m) => (m[4] - m[2]) / (m[3] - m[1])); assert.ok(L.length > 1, q.id);
    let k = 0; q.data.duong.forEach((d) => { const đoạn = L.slice(k, k += d.chang.length); đoạn.forEach((v, i) => assert.ok(!i || v * đoạn[i - 1] < 0, q.id + ' phải gấp khúc')); });
  });
  is('m2-ls-lines-tt7', 20 / 5, [15, 5]); const c = dài('m2-ls-lines-tt8'); assert.equal(say('m2-ls-lines-tt8'), 'Thiếu ' + (tổng(c) - 35) + ' cm'); assert.equal(35 - c[0] - c[1], 8);
});
