/* Bộ luyện Toán 8 học kỳ 1, chương I, II và V (drills/toan8-dai-so-1.js): 17 kỹ năng, mỗi kỹ năng 2 câu, 34 câu, 3 bộ.
 * Kiểm khung theo KL.skillMap, cân bằng vị trí và độ dài, TÍNH LẠI đáp án và mọi lựa chọn sai từ toán, đo hình từ SVG. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan8-dai-so-1.js', 'drills/toan8-dai-so.js', 'drills/toan8-hinh-xac-suat.js', 'js/courses.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan8Algebra1Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['m8-polynomials', 'm8-poly-ops', 'm8-identities', 'm8-cubes', 'm8-factoring', 'm8-data-charts'];
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const rightAt = (q) => q.options.findIndex((o) => o.correct);

/* ---------- đọc biểu thức ghi trong câu ---------- */
/** "−3xy(2x − 5y)² + 4" -> hàm số của x, y, a. Bộ đọc nhỏ: số, biến, + − · :, ngoặc, số mũ ² ³ ⁴ và nhân ngầm. */
function fn(src) {
  const s = String(src).replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s/g, ''), SUP = { '²': 2, '³': 3, '⁴': 4 };
  let i = 0;
  function sum() { const parts = []; let sg = 1; if (s[i] === '−' || s[i] === '+') sg = s[i++] === '−' ? -1 : 1; parts.push([sg, prod()]); while (s[i] === '+' || s[i] === '−') { sg = s[i++] === '−' ? -1 : 1; parts.push([sg, prod()]); } return (v) => parts.reduce((t, [k, g]) => t + k * g(v), 0); }
  function prod() { let g = power(); while (i < s.length && !'+−)'.includes(s[i])) { const op = '·:'.includes(s[i]) ? s[i++] : '·', a = g, b = power(); g = op === ':' ? (v) => a(v) / b(v) : (v) => a(v) * b(v); } return g; }
  function power() {
    let g; const m = s.slice(i).match(/^\d+(\.\d+)?/);
    if (m) { i += m[0].length; g = () => +m[0]; }
    else if (s[i] === '(') { i++; g = sum(); assert.equal(s[i++], ')', 'thiếu ngoặc: ' + src); }
    else { const n = s[i++]; assert.match(n || '', /^[xya]$/, 'biểu thức lạ: ' + src); g = (v) => v[n]; }
    if (SUP[s[i]]) { const p = SUP[s[i++]], b = g; g = (v) => b(v) ** p; }
    return g;
  }
  const g = sum(); assert.equal(i, s.length, 'biểu thức lạ: ' + src);
  return (x, y, a) => g({ x, y, a });
}
const POINTS = [[0.7, 1.9], [1.3, -2.2], [2.5, 0.6], [-3.6, 1.1], [4.4, 3.7], [-1.2, -0.8], [6.1, 2.3]];
const near = (a, b) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a));
const same = (f, g) => POINTS.every(([x, y]) => near(f(x, y), g(x, y)));
const sameStr = (a, b) => same(fn(a), fn(b));
const num = (s) => +String(s).replace(/−/g, '-').replace(/(\d)[ ,](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?/)[0];
/** Đúng một lựa chọn thoả pred, và đó là lựa chọn được đánh dấu đúng. Đọc cả vi lẫn en. */
function only(id, pred) {
  for (const l of ['vi', 'en']) {
    const ok = byId[id].options.map((o) => !!pred(o.text[l]));
    assert.deepEqual(plain(ok), plain(byId[id].options.map((o) => !!o.correct)), id + ' ' + l + ': ' + ok);
  }
}
const onlyExpr = (id, f) => only(id, (t) => same(fn(t), f));
const onlyNum = (id, v) => only(id, (t) => near(num(t), v));
/** Bốn lựa chọn sai đúng như lỗi đã ghi: giá trị tính theo từng lỗi khớp từng lựa chọn. */
const values = (id, want) => ['vi', 'en'].forEach((l) => byId[id].options.forEach((o, i) => assert.ok(near(num(o.text[l]), want[i]), id + ' ' + o.text[l] + ' ≠ ' + want[i])));
const exprs = (id, want) => byId[id].options.forEach((o, i) => assert.ok(sameStr(o.text.vi, want[i]), id + ' ' + o.text.vi + ' ≠ ' + want[i]));
const says = (id, re, lang) => assert.match(byId[id].options[rightAt(byId[id])].text[lang || 'vi'], re, id);
const asks = (id, ...parts) => parts.forEach((p) => ['vi', 'en'].forEach((l) => assert.ok(byId[id].prompt[l].replace(/(\d),(?=\d{3})/g, '$1 ').includes(l === 'en' ? p.replace(/(\d),(\d)/g, '$1.$2').replace(' : ', ' ÷ ') : p), id + ' đề ' + l + ' có "' + p + '"')));
/** Khai triển từng hạng tử: tách theo + − ở ngoài ngoặc. */
const terms = (s) => { const out = []; let d = 0, cur = ''; for (const c of s.replace(/\s/g, '')) { if (c === '(') d++; if (c === ')') d--; if ((c === '+' || c === '−') && !d && cur) { out.push(cur); cur = c; } else cur += c; } return [...out, cur]; };
const isProduct = (s) => terms(s).length === 1;
/** Bậc sau khi thu gọn: gộp hạng tử cùng phần biến. */
function degree(s) {
  const m = {};
  terms(s).forEach((t) => { const c = t.match(/^([+−]?)(\d*)/), v = t.slice(c[0].length), e = {}; for (const [, n, p] of v.matchAll(/([xy])([²³⁴]?)/g)) e[n] = (e[n] || 0) + ({ '²': 2, '³': 3, '⁴': 4 }[p] || 1); const k = (e.x || 0) + ',' + (e.y || 0); m[k] = (m[k] || 0) + (c[1] === '−' ? -1 : 1) * (c[2] ? +c[2] : 1); });
  return Math.max(...Object.keys(m).filter((k) => m[k]).map((k) => k.split(',').reduce((a, b) => a + +b, 0)));
}
test('bộ đọc biểu thức của test tự tính đúng', () => {
  assert.equal(fn('−3xy(2x − 5y)² + 4')(1, 2), -6 * 64 + 4); assert.equal(fn('8 000 − 1 200')(), 6800); assert.equal(fn('−x²')(3), -9);
  assert.equal(degree('x³ + 2x² − x³'), 2); assert.equal(degree('2xy² − 7'), 3); assert.ok(!isProduct('x(x + y) − 7(x + y)') && isProduct('(x + y)(x − 7)'));
});

const DONE = new Set();
const calc = (ids, name, body) => { ids.forEach((i) => DONE.add(i)); test(name, body); };

/* ---------- khung ---------- */
test('mỗi kỹ năng của 6 bài đúng 2 câu (de1, de2), mỗi bộ 8–16 câu, mã không trùng', () => {
  const skills = KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson));
  assert.equal(skills.length, 17);
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), plain(skills.map((s) => s.id)).sort());
  const other = [...KL.toan8AlgebraDrills, ...KL.toan8HinhXacSuatDrills];
  assert.equal(new Set([...SETS, ...other].map((s) => s.id)).size, SETS.length + other.length);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan8-[a-z-]+$/); assert.match(s.title.vi, /^Toán 8 kì 1 · /); assert.match(s.title.en, /^Maths 8 term 1 · /);
    [s.title, s.goal, ...s.levels.map((l) => l.title)].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), s.id));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 16, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => assert.equal(l.count, 2));
    s.questions.forEach((q) => {
      assert.equal(q.level, q.id.replace(/-de[12]$/, ''));
      assert.equal(q.review, skills.find((k) => k.id === q.level).lesson, q.id);
      assert.ok(s.reviews.includes(q.review), q.id);
    });
  });
  assert.equal(new Set(QS.map((q) => q.id)).size, 34);
  const old = KL.nodeOrder.filter((id) => KL.lessons[id]).flatMap((id) => { const t = KL.lessons[id].steps; return [...t.practice.questions, ...t.apply.questions]; }).concat(other.flatMap((s) => s.questions));
  const ids = new Set(old.map((q) => q.id)), prompts = new Set(old.map((q) => q.prompt.vi));
  QS.forEach((q) => assert.ok(!ids.has(q.id) && !prompts.has(q.prompt.vi), q.id));
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, song ngữ, phản hồi riêng từng lựa chọn', () => {
  QS.forEach((q) => {
    assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => {
      assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id);
      assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id);
    });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ': tiếng Việt dùng dấu phẩy thập phân: ' + b.vi);
      assert.ok(!/\d,\d(?!\d\d)/.test(b.en), q.id + ': tiếng Anh dùng dấu chấm thập phân: ' + b.en);
      assert.ok(!/(^|[\s(])-\d/.test(b.vi + ' ' + b.en), q.id + ': dấu trừ phải là −');
    });
    assert.ok(!/(^|\s)mấy(\s|\?)/.test(q.prompt.vi), q.id);
  });
});

test('phản hồi của lựa chọn sai không đọc ra đáp số, không quả quyết con đã nghĩ gì', () => {
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const t = q.options[rightAt(q)].text[l];
    q.options.filter((o) => !o.correct).forEach((o) => {
      if (t.length > 3) assert.ok(!o.feedback[l].includes(t), q.id + ' ' + l + ': ' + o.feedback[l]);
      assert.ok(!/^sai|con đã|con quên|you (forgot|added|thought)/i.test(o.feedback[l]), q.id + ': ' + o.feedback[l]);
    });
  }));
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất mỗi loại ≤ 1/3, tính riêng vi và en', () => {
  const pos = [0, 1, 2, 3].map((p) => QS.filter((q) => rightAt(q) === p).length);
  pos.forEach((n) => assert.ok(n >= 7 && n <= 10, 'vị trí ' + pos));
  SETS.forEach((s) => [0, 1, 2, 3].forEach((p) => assert.ok(s.questions.some((q) => rightAt(q) === p), s.id)));
  for (const l of ['vi', 'en']) {
    for (const [name, group] of [['tất cả', QS], ...SETS.map((s) => [s.id, s.questions])]) {
      let long = 0, short = 0;
      group.forEach((q) => {
        const len = q.options.map((o) => o.text[l].length), c = len[rightAt(q)], rest = len.filter((_, i) => i !== rightAt(q));
        if (c > Math.max(...rest)) long++;
        if (c < Math.min(...rest)) short++;
      });
      assert.ok(long <= group.length / 3, name + ' ' + l + ' dài nhất ' + long);
      assert.ok(short <= group.length / 3, name + ' ' + l + ' ngắn nhất ' + short);
    }
  }
});

/* ---------- tính lại: đa thức ---------- */
calc(['m8-pl-terms-de1', 'm8-pl-terms-de2'], 'đơn thức: hệ số và phần biến; đồng dạng thì tỉ số phải là hằng số', () => {
  asks('m8-pl-terms-de1', '5xy² · (−2)x³');
  only('m8-pl-terms-de1', (t) => { const m = t.match(/^\D*?(−?\d+), .* (x\S*)$/); return same(fn(`(${m[1]})${m[2]}`), fn('5xy² · (−2)x³')); });
  asks('m8-pl-terms-de2', '6x²y', '6xy²');
  const r = POINTS.map(([x, y]) => fn('6x²y')(x, y) / fn('6xy²')(x, y));
  assert.ok(r.some((v) => !near(v, r[0]))); assert.equal(degree('6x²y'), degree('6xy²'));   // cùng bậc, cùng hệ số mà vẫn không đồng dạng
  says('m8-pl-terms-de2', /^Bình sai, .*phần biến khác nhau$/); says('m8-pl-terms-de2', /wrong: the variable parts differ/, 'en');
});
calc(['m8-pl-degree-de1', 'm8-pl-degree-de2'], 'bậc: thu gọn rồi lấy bậc cao nhất', () => {
  assert.deepEqual(plain(byId['m8-pl-degree-de1'].options.map((o) => degree(o.text.vi))), [4, 3, 2, 2]);
  only('m8-pl-degree-de1', (t) => degree(t) === 3);
  asks('m8-pl-degree-de2', 'ax³y + 4x²y − 2x³y + 5');
  only('m8-pl-degree-de2', (t) => { const a = num(t.replace('a = ', '')); const M = (a < 0 ? '−' + -a : a) + 'x³y + 4x²y − 2x³y + 5'; assert.ok(POINTS.every(([x, y]) => near(fn(M)(x, y), fn('ax³y + 4x²y − 2x³y + 5')(x, y, a)))); return degree(M) === 3; });
});
calc(['m8-pl-value-de1', 'm8-pl-value-de2'], 'giá trị: thay số âm; ruy băng đo lại từ hình', () => {
  asks('m8-pl-value-de1', 'x³ − 3xy²', 'x = −1, y = 2');
  onlyNum('m8-pl-value-de1', fn('x³ − 3xy²')(-1, 2));
  values('m8-pl-value-de1', [-1 - 12, 11, 1 + 12, (-1) ** 3 - (3 * -1 * 2) ** 2]);
  asks('m8-pl-value-de2', '40 cm', 'x = 20', 'y = 15');
  onlyNum('m8-pl-value-de2', 2 * (2 * 20 + 2 * 15) + 40);
  values('m8-pl-value-de2', [2 * 20 + 2 * 15 + 40, 4 * 20 + 4 * 15, 4 * 20 + 2 * 15 + 40, 180]);
});
calc(['m8-po-addsub-de1', 'm8-po-addsub-de2'], 'cộng, trừ đa thức: cộng lại để thử; tam giác có thật khi x > 1', () => {
  asks('m8-po-addsub-de1', 'M + (2x² − 5xy) = 6x² + xy − y²');
  only('m8-po-addsub-de1', (t) => sameStr(`${t} + (2x² − 5xy)`, '6x² + xy − y²'));
  asks('m8-po-addsub-de2', '9x + 4', 'x > 1');
  only('m8-po-addsub-de2', (t) => sameStr(`2x + 3 + 4x − 1 + ${t}`, '9x + 4'));
  exprs('m8-po-addsub-de2', ['9x + 4 + 2x + 3 + 4x − 1', '9x + 4 − (2x + 3)', '3x + 2', '9x + 4 − (2x + 3) − 4x − 1']);
  for (let x = 1.01; x < 200; x += 0.7) { const s = [2 * x + 3, 4 * x - 1, 3 * x + 2].sort((a, b) => a - b); assert.ok(s[0] > 0 && s[0] + s[1] > s[2], 'x = ' + x); }
});
calc(['m8-po-mul-de1', 'm8-po-mul-de2'], 'nhân đa thức: so giá trị; biểu thức không phụ thuộc x', () => {
  asks('m8-po-mul-de1', '(x − 2y)(x² + xy)');
  onlyExpr('m8-po-mul-de1', fn('(x − 2y)(x² + xy)'));
  const D = '(x + 3)(x − 1) − x(x + 2)'; asks('m8-po-mul-de2', D);
  assert.ok(sameStr(D, '−3'));                                             // luôn là −3: hai tích không bằng nhau, số lẻ cũng vậy
  assert.ok(near(fn(D)(0.5), -3)); assert.ok(!sameStr('x² + x − x²', '0') && !near(fn('x² + x − x²')(1), fn('x² + x − x²')(2)));
  says('m8-po-mul-de2', /không còn hạng tử nào chứa x/); says('m8-po-mul-de2', /no term with x is left/, 'en');
});
calc(['m8-po-div-de1', 'm8-po-div-de2'], 'chia đa thức cho đơn thức: nhân lại để thử', () => {
  asks('m8-po-div-de1', '(15x³y² − 10x²y³) : (−5x²y)');
  only('m8-po-div-de1', (t) => sameStr(`(${t})(−5x²y)`, '15x³y² − 10x²y³'));
  asks('m8-po-div-de2', '12x³ + 18x²', '3x (cm)', '2x (cm)');
  only('m8-po-div-de2', (t) => sameStr(`(${t}) · 3x · 2x`, '12x³ + 18x²'));
  exprs('m8-po-div-de2', ['(12x³ + 18x²) : (2x)', '(12x³ + 18x²) : (6x)', '2x + 3', '12x³ : (6x²) + 18x² : (x²)']);
});

/* ---------- tính lại: hằng đẳng thức ---------- */
calc(['m8-id-square-de1', 'm8-id-square-de2'], 'bình phương: dò (x − c)²; diện tích hai mảnh xanh', () => {
  only('m8-id-square-de1', (t) => { for (let c = -60; c <= 60; c += 0.5) if (POINTS.every(([x]) => near(fn(t)(x), (x - c) ** 2))) return true; return false; });
  asks('m8-id-square-de2', '5x + 2');
  onlyExpr('m8-id-square-de2', fn('(5x + 2)² − (5x)² − 2²'));
  exprs('m8-id-square-de2', ['5x · 2', '20x', '(5x)² + 2²', '5x + 2']);
});
calc(['m8-id-diff-de1', 'm8-id-diff-de2'], 'hiệu hai bình phương: nhân lại; tính nhẩm 73 · 67', () => {
  asks('m8-id-diff-de1', '16x² − 25y²'); onlyExpr('m8-id-diff-de1', fn('16x² − 25y²'));
  asks('m8-id-diff-de2', '73 · 67 = 70² − 3 = 4 897');
  assert.equal(70 ** 2 - 3, 4897); assert.equal(73 * 67, 70 ** 2 - 3 ** 2); assert.equal(73 * 67, 4891); assert.equal((73 + 67) / 2, 70);
  assert.notEqual(70 ** 2 + 3, 73 * 67); assert.notEqual(70 ** 2 - 3 - 2 * 70 * 3, 73 * 67);
  says('m8-id-diff-de2', /bình phương của 3/); says('m8-id-diff-de2', /subtract 3 squared/, 'en');
});
calc(['m8-id-apply-de1', 'm8-id-apply-de2'], 'vận dụng: rút gọn; nhiệt độ thấp nhất dò trên [0; 10]', () => {
  asks('m8-id-apply-de1', '(x + 4)² − (x − 4)²'); onlyExpr('m8-id-apply-de1', fn('(x + 4)² − (x − 4)²'));
  exprs('m8-id-apply-de1', ['x² + 8x + 16 − x² − 8x + 16', 'x² + 4x + 16 − (x² − 4x + 16)', '(x + 4)² + (x − 4)²', '16x']);
  asks('m8-id-apply-de2', 'x² − 10x + 27', '0 ≤ x ≤ 10');
  const T = fn('x² − 10x + 27'), v = Array.from({ length: 1001 }, (_, i) => T(i / 100)), lo = Math.min(...v);
  assert.equal(lo, T(5)); onlyNum('m8-id-apply-de2', lo); values('m8-id-apply-de2', [T(0), 5, 2, -25]);
});
calc(['m8-cb-binom-de1', 'm8-cb-binom-de2'], 'lập phương: khai triển; dấu khi đổi chỗ', () => {
  asks('m8-cb-binom-de1', '(x + 2y)³'); onlyExpr('m8-cb-binom-de1', fn('(x + 2y)³'));
  const L = '125 − 75x + 15x² − x³'; asks('m8-cb-binom-de2', L + ' = (x − 5)³'); assert.ok(!sameStr(L, '(x − 5)³') && !sameStr('(x − 5)³', '(5 − x)³'));
  only('m8-cb-binom-de2', (t) => { const m = t.match(/^Khang (?:sai|is wrong).*?(?:phải viết là|should be) (.+)$/); return m && sameStr(m[1], L); });
});
calc(['m8-cb-sumdiff-de1', 'm8-cb-sumdiff-de2'], 'tổng hai lập phương: nhân lại; a³ + b³ từ tổng và tích', () => {
  asks('m8-cb-sumdiff-de1', '64x³ + y³'); onlyExpr('m8-cb-sumdiff-de1', fn('64x³ + y³'));
  asks('m8-cb-sumdiff-de2', 'a + b = 10', 'ab = 21');
  const d = Math.sqrt(100 - 84), a = (10 + d) / 2, b = (10 - d) / 2; assert.ok(near(a * b, 21));
  onlyNum('m8-cb-sumdiff-de2', a ** 3 + b ** 3); values('m8-cb-sumdiff-de2', [10 ** 3, 10 * (a * a + b * b), 370, 10 * (100 - 21)]);
});
calc(['m8-cb-apply-de1', 'm8-cb-apply-de2'], 'thể tích: hiệu hai thùng; 18³', () => {
  asks('m8-cb-apply-de1', 'x + 4'); onlyExpr('m8-cb-apply-de1', fn('(x + 4)³ − x³'));
  assert.ok(sameStr(byId['m8-cb-apply-de1'].options[3].text.vi, '(x + 4)³'));
  asks('m8-cb-apply-de2', '18³ = (20 − 2)³ = 8 000 − 2 400 − 240 − 8');
  const sign = [-1, 1, -1], size = [3 * 400 * 2, 3 * 20 * 4, 8], got = [-2400, -240, -8];
  const bad = got.map((v, i) => v !== sign[i] * size[i]); assert.deepEqual(bad, [false, true, false]); assert.equal(8000 - 2400 + 240 - 8, 18 ** 3); assert.equal(18 ** 3, 5832);
  only('m8-cb-apply-de2', (t) => /^(Dấu trước|The sign before)/.test(t) && bad[got.findIndex((v) => -v === num(t))]);
});

/* ---------- tính lại: phân tích nhân tử ---------- */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
calc(['m8-fc-common-de1', 'm8-fc-common-de2'], 'nhân tử chung: nhân lại và xem trong ngoặc còn ước chung không; đổi dấu', () => {
  const P = '12x²y − 18xy²'; asks('m8-fc-common-de1', P);
  only('m8-fc-common-de1', (t) => { const [, a, b] = t.match(/\((\d+)x [+−] (\d+)y\)/); return sameStr(t, P) && gcd(+a, +b) === 1; });
  const L = '3x(x − 5) − 2(5 − x)'; asks('m8-fc-common-de2', L + ' = (x − 5)(3x − 2)');
  assert.ok(!sameStr(L, '(x − 5)(3x − 2)') && sameStr(L, '(x − 5)(3x + 2)') && sameStr(L, '(5 − x)(−3x − 2)'));   // chọn 5 − x cũng được
  assert.ok(sameStr('3x(x − 5) − 2(x − 5)', '(x − 5)(3x − 2)'));           // đúng là lỗi đổi 5 − x thành x − 5 mà giữ dấu
  says('m8-fc-common-de2', /không đổi dấu/); says('m8-fc-common-de2', /not the sign/, 'en');
});
calc(['m8-fc-group-de1', 'm8-fc-group-de2'], 'nhóm hạng tử: bằng nhau và phải là một tích; bước tiếp theo', () => {
  const P = 'x² + xy − 7x − 7y'; asks('m8-fc-group-de1', P);
  only('m8-fc-group-de1', (t) => sameStr(t, P) && isProduct(t));
  assert.ok(sameStr(byId['m8-fc-group-de1'].options[2].text.vi, P));      // lựa chọn dừng sớm: bằng nhau nhưng chưa là tích
  asks('m8-fc-group-de2', 'x³ − 5x² − 4x + 20 = x²(x − 5) − 4(x − 5) = (x − 5)(x² − 4)');
  assert.ok(sameStr('x³ − 5x² − 4x + 20', '(x − 5)(x² − 4)') && sameStr('x³ − 5x² − 4x + 20', '(x − 5)(x − 2)(x + 2)'));
  only('m8-fc-group-de2', (t) => { const [l, r] = t.split(' = '); return sameStr(l, r); });
});
calc(['m8-fc-apply-de1', 'm8-fc-apply-de2'], 'tìm x: dò mọi số; diện tích thảm', () => {
  const g = fn('(x + 1)²'), sol = []; asks('m8-fc-apply-de1', '(x + 1)² = 36');
  for (let k = -400; k <= 400; k++) if (g(k / 4) === 36) sol.push(k / 4);
  assert.deepEqual(sol, [-7, 5]);
  only('m8-fc-apply-de1', (t) => { const v = [...t.replace(/−/g, '-').matchAll(/x = (-?\d+)/g)].map((m) => +m[1]).sort((a, b) => a - b); return String(v) === String(sol); });
  asks('m8-fc-apply-de2', '3,14');
  onlyNum('m8-fc-apply-de2', Math.round(3.14 * (81 - 16) * 100) / 100); values('m8-fc-apply-de2', [3.14 * 25, 3.14 * 65, 3.14 * 81, 3.14 * 97]);
});

/* ---------- hình ---------- */
const svgOf = (id) => byId[id].figure.svg;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, name) => [...svgOf(id).matchAll(new RegExp('<' + name + ' [^>]*>', 'g'))].map((m) => attrs(m[0]));
const texts = (id) => [...svgOf(id).matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), s: m[2] }));
const close = (a, b, e) => assert.ok(Math.abs(a - b) < (e || 0.02), a + ' ≠ ' + b);

/* ---------- tính lại: dữ liệu ---------- */
calc(['m8-dc-collect-de1', 'm8-dc-collect-de2'], 'phân loại dữ liệu theo hai điều kiện; mẫu phải phủ mọi khối', () => {
  const kind = [{ num: false, order: true }, { num: false, order: false }, { num: true, order: true }, { num: true, order: true }], said = [/^Mức hài lòng/, /^Tên thể loại/, /^Số lần/, /^Thời gian/];
  byId['m8-dc-collect-de1'].options.forEach((o, i) => { assert.match(o.text.vi, said[i]); assert.equal(!!o.correct, !kind[i].num && kind[i].order); });
  says('m8-dc-collect-de2', /^Chọn ngẫu nhiên .* mọi khối/); says('m8-dc-collect-de2', /at random from every grade/, 'en');
});
calc(['m8-dc-chart-de1', 'm8-dc-chart-de2'], 'đọc biểu đồ: đo lại nhiệt độ từ hình; góc quạt; phản ví dụ cho tỉ lệ', () => {
  const id = 'm8-dc-chart-de1', T = texts(id), y0 = +T.find((t) => t.s === '0').y, y40 = +T.find((t) => t.s === '40').y, u = (y0 - y40) / 40;
  const base = y0 - 7, dots = tags(id, 'circle'), read = (c) => dots.filter((d) => d.fill === c).map((d) => (base - d.cy) / u);
  const A = read('#2563eb'), B = read('#dc2626'); assert.equal(A.length + B.length, 10);
  ['#2563eb', '#dc2626'].forEach((c, k) => { const v = T.filter((t) => t.fill === c && /^\d+$/.test(t.s)).map((t) => +t.s); [A, B][k].forEach((w, i) => close(w, v[i])); });
  const X = [...new Set(dots.map((d) => +d.cx))]; assert.equal(X.length, 5); X.slice(1).forEach((x, i) => close(x - X[i], X[1] - X[0], 0.11));
  X.forEach((x, i) => assert.ok(T.some((t) => t.s === String(i + 1) && +t.x === x)));
  const gap = A.map((a, i) => Math.round(B[i] - a)); assert.deepEqual(gap, [9, 5, 10, 11, 6]);
  only(id, (t) => gap[num(t) - 1] === Math.max(...gap));
  assert.equal(B.indexOf(Math.max(...B)), 2); assert.equal(A.indexOf(Math.max(...A)), 4);
  ['vi', 'en'].forEach((l) => assert.deepEqual(byId[id].figure.alt[l].match(/\d+/g).map(Number).filter((n) => n > 5), [...A, ...B].map(Math.round)));
  const p = tags('m8-dc-chart-de2', 'path');
  p.forEach((s) => { const [cx, cy, , top, r, , , , , ex, ey] = s.d.match(/-?\d+(?:\.\d+)?/g).map(Number); let g = Math.atan2(ex - cx, cy - ey) / (2 * Math.PI) * 100; if (g < 0) g += 100; close(g, +s['data-pct'], 0.05); assert.ok(r > 0 && top <= cy); });
  assert.deepEqual(p.map((s) => s['data-pct']), ['30', '20']);
  assert.ok(0.3 * 100 < 0.2 * 1000 && 0.3 * 500 > 0.2 * 500);              // cả hai chiều đều xảy ra được: thiếu tổng số
  says('m8-dc-chart-de2', /^Chưa kết luận được, vì thiếu số học sinh/); says('m8-dc-chart-de2', /cannot tell/, 'en');
});
test('câu nào cũng có phép tính lại', () => QS.forEach((q) => assert.ok(DONE.has(q.id), q.id)));

const FIGS = QS.filter((q) => q.figure);
const W = (t) => [...t.s].reduce((w, c) => w + (/[ .,;1Iil()|]/.test(c) ? 0.38 : /[²³]/.test(c) ? 0.42 : /[mWM%]/.test(c) ? 0.92 : 0.64), 0) * +t['font-size'];
const box = (t) => { const w = W(t), x = +t.x - (t['text-anchor'] === 'middle' ? w / 2 : t['text-anchor'] === 'end' ? w : 0), s = +t['font-size']; return [x, +t.y - 0.74 * s, x + w, +t.y + 0.04 * s]; };
const pts = (s) => s.split(' ').map((p) => p.split(',').map(Number));
/** Mọi nét vẽ dưới dạng đoạn thẳng: line, cạnh polygon, cạnh rect. */
function edges(id) {
  const E = tags(id, 'line').filter((l) => +l['stroke-width'] >= 2).map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
  const ring = (p) => p.forEach((a, i) => E.push([a, p[(i + 1) % p.length]]));
  tags(id, 'polygon').forEach((p) => ring(pts(p.points)));
  tags(id, 'rect').forEach((r) => { const x = +r.x, y = +r.y, w = +r.width, h = +r.height; ring([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); });
  return E;
}
test('hình: 1/4 đến 1/3 số câu, khung 400, chữ ≥ 20, an toàn, mô tả song ngữ, không tràn, chữ không chồng nhau', () => {
  assert.ok(FIGS.length >= QS.length / 4 && FIGS.length <= QS.length / 3, FIGS.length + ' hình');
  FIGS.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+(?:\.\d+)?)"/)[1];
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    const T = texts(q.id), B = T.map(box);
    T.forEach((t, i) => {
      assert.ok(+t['font-size'] >= 20, q.id + ' ' + t.s); assert.ok(!VI.test(t.s) && !/\d,\d/.test(t.s), q.id + ' nhãn dùng chung hai ngôn ngữ: ' + t.s);
      assert.ok(B[i][0] >= 0 && B[i][2] <= 400 && B[i][1] >= 0 && B[i][3] <= h, q.id + ' tràn: ' + t.s + ' ' + B[i]);
      B.forEach((b, j) => { if (j > i) assert.ok(B[i][2] <= b[0] || b[2] <= B[i][0] || B[i][3] <= b[1] || b[3] <= B[i][1], q.id + ' chồng: ' + t.s + ' / ' + T[j].s); });
    });
    [...edges(q.id).flat(), ...tags(q.id, 'circle').flatMap((c) => [[+c.cx - c.r, +c.cy - c.r], [+c.cx + +c.r, +c.cy + +c.r]])].forEach(([x, y]) => assert.ok(x >= 0 && x <= 400 && y >= 0 && y <= h, q.id + ' nét tràn ' + x + ',' + y));
  });
});
test('nét vẽ không cắt qua chữ; chấm không đè chữ', () => {
  FIGS.forEach((q) => texts(q.id).forEach((t) => {
    const b = box(t);
    edges(q.id).forEach(([P, Q]) => { for (let k = 0; k <= 400; k++) { const x = P[0] + (Q[0] - P[0]) * k / 400, y = P[1] + (Q[1] - P[1]) * k / 400; assert.ok(!(x > b[0] && x < b[2] && y > b[1] && y < b[3]), q.id + ': nét qua chữ ' + t.s); } });
    tags(q.id, 'circle').filter((c) => +c.r < 10).forEach((c) => { const dx = Math.max(b[0] - c.cx, 0, c.cx - b[2]), dy = Math.max(b[1] - c.cy, 0, c.cy - b[3]); assert.ok(Math.hypot(dx, dy) > +c.r - 1, q.id + ': chấm đè chữ ' + t.s); });
    tags(q.id, 'circle').filter((c) => +c.r >= 10).forEach((c) => {   // chữ không nằm trên đường tròn
      const near0 = Math.hypot(Math.max(b[0] - c.cx, 0, c.cx - b[2]), Math.max(b[1] - c.cy, 0, c.cy - b[3])), far = Math.max(...[[0, 1], [2, 1], [0, 3], [2, 3]].map(([i, j]) => Math.hypot(b[i] - c.cx, b[j] - c.cy)));
      assert.ok(far < +c.r || near0 > +c.r, q.id + ': đường tròn qua chữ ' + t.s);
    });
  }));
});
test('hình đúng tỉ lệ và không ghi đáp số', () => {
  const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const front = (id) => tags(id, 'rect').filter((r) => r.class === 'front').map((r) => [+r.width, +r.height]);
  /** Chiều sâu thật của hình hộp thứ i: cạnh xiên dài một nửa chiều sâu, nghiêng 45°. */
  const depth = (id, i) => { const p = pts(tags(id, 'polygon')[2 * i].points), d = [p[1][0] - p[0][0], p[0][1] - p[1][1]]; close(d[0], d[1], 0.11); return 2 * Math.hypot(...d); };
  { const [[w, h]] = front('m8-pl-value-de2'); close(w / h, 20 / 15); close(depth('m8-pl-value-de2', 0) / w, 1, 0.01);
    const R = tags('m8-pl-value-de2', 'line').filter((l) => l.class === 'ribbon'); assert.equal(R.length, 4); close(R.filter((l) => l.x1 === l.x2).reduce((s, l) => s + Math.abs(l.y1 - l.y2), 0), 2 * h, 0.2); }
  { const [[w, h]] = front('m8-po-div-de2'), x = 10; close(w / h, 3 * x / (2 * x + 3)); close(depth('m8-po-div-de2', 0) / w, 2 / 3, 0.01); }
  { const F = front('m8-cb-apply-de1'), x = 8; F.forEach(([w, h]) => assert.equal(w, h)); close(F[1][0] / F[0][0], (x + 4) / x); F.forEach(([w], i) => close(depth('m8-cb-apply-de1', i) / w, 1, 0.01)); }
  { const [A0, B0, C0] = pts(tags('m8-po-addsub-de2', 'polygon')[0].points), x = 4, k = 18; close(len(A0, B0) / k, 2 * x + 3); close(len(B0, C0) / k, 4 * x - 1); close(len(A0, C0) / k, 3 * x + 2); }
  { const r = (c) => tags('m8-id-square-de2', 'rect').filter((t) => t.class === c), g = +r('big')[0].width, s = +r('small')[0].width; close(g / s, 5 * 1.6 / 2);
    assert.equal(r('strip').length, 2); r('strip').forEach((t) => close(t.width * t.height, g * s)); r('strip').forEach((t) => assert.ok(!r('big').concat(r('small')).some((o) => o.fill === t.fill))); }
  { const c = tags('m8-fc-apply-de2', 'circle').map((t) => +t.r); close(c[0] / c[1], 9 / 4); const l = tags('m8-fc-apply-de2', 'line').map((t) => len([+t.x1, +t.y1], [+t.x2, +t.y2])); close(l[0], c[0], 0.1); close(l[1], c[1], 0.1);
    assert.deepEqual(plain(texts('m8-fc-apply-de2').map((t) => t.s)).sort(), ['4 dm', '9 dm']); }
  { const s = texts('m8-po-mul-de1').map((t) => t.s); assert.deepEqual(plain(s), ['·', 'x²', 'xy', 'x', '?', '?', '−2y', '?', '?']); }
  FIGS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const a = q.options[rightAt(q)].text[l];
    assert.ok(!q.figure.alt[l].includes(a), q.id + ' alt lộ đáp án'); assert.ok(!texts(q.id).some((t) => t.s === a), q.id + ' hình lộ đáp án');
  }));
});
