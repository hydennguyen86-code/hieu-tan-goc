/* Luyện kĩ năng Toán 9 học kì 1 (drills/toan9-hoc-ki-1.js): 28 kĩ năng × 2 câu.
 * Kiểm khung, cân bằng đáp án, TÍNH LẠI mọi lựa chọn từ dữ kiện, đo hình từ toạ độ SVG. Việc nối vào js/, tools/ có test khác lo. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load, pathScripts } = require('./helpers');

const env = load({ lessons: true });
const KL = env.KL;
['drills/toan9-hoc-ki-1.js', ...pathScripts()].forEach(env.run);
const SETS = KL.toan9HocKi1Drills;
const QS = SETS.flatMap((s) => s.questions);
const byId = Object.fromEntries(QS.map((q) => [q.id, q]));
const LESSONS = ['linear-systems', 'reducible-eq', 'inequalities', 'square-roots', 'sqrt-mul-div', 'radical-simplify', 'cube-roots', 'trig-ratios', 'right-triangle', 'circle-intro', 'arc-length', 'line-circle', 'two-circles'].map((x) => 'm9-' + x);
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const plain = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, msg, eps = 1e-9) => assert.ok(Math.abs(a - b) <= eps * Math.max(1, Math.abs(b)), `${msg || ''}: ${a} ≠ ${b}`);
const rightAt = (q) => q.options.findIndex((o) => o.correct);
const right = (id, l = 'vi') => byId[id].options[rightAt(byId[id])].text[l];
const { sqrt, cbrt, PI, sin, cos, tan, hypot, round } = Math;
const D = PI / 180;

/** Đọc biểu thức viết trong đề ("7√3/2 cm", "x² − 1", "10π cm²") thành hàm của x, a. */
function ev(src) {
  let s = String(src).replace(/^≈ /, '').replace(/\s*(cm²|m²|cm|m|g|°|điểm|points|quả|throws|lần|times)$/, '').replace(/(\d)[ ,](?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2');
  s = s.replace(/−/g, '-').replace(/·/g, '*').replace(/[:÷]/g, '/').replace(/²/g, '**2').replace(/³/g, '**3').replace(/√(\d+(?:\.\d+)?|x)/g, '√($1)').replace(/π/g, 'P');
  s = s.replace(/([\dxaP)])\s*(?=[xaP(√∛])/g, '$1*').replace(/√/g, 'S').replace(/∛/g, 'C').replace(/\s/g, '');
  assert.match(s, /^[\d.xaPSC()+\-*/]+$/, src);
  const g = Function('S', 'C', 'P', 'x', 'a', 'return ' + s.replace(/^-(\w+)\*\*/, '-1*$1**'));
  return (x, a) => g(sqrt, cbrt, PI, x, a);
}
const DONE = new Set();
const calc = (ids, name, body) => { ids.forEach((i) => DONE.add(i)); test(name, body); };
/** Bốn lựa chọn, đúng thứ tự trong tệp, bằng bốn giá trị tính lại; chỉ giá trị của đáp án đúng bằng ok. */
function values(id, ok, want, eps) {
  const q = byId[id];
  ['vi', 'en'].forEach((l) => q.options.forEach((o, i) => near(ev(o.text[l])(), want[i], id + ' "' + o.text[l] + '"', eps)));
  want.forEach((v, i) => assert.equal(Math.abs(v - ok) < 1e-9 * Math.max(1, Math.abs(ok)), !!q.options[i].correct, id + ' lựa chọn ' + i));
}
/** Đúng một lựa chọn thoả pred và đó là đáp án; đọc cả vi lẫn en. */
function only(id, pred) {
  ['vi', 'en'].forEach((l) => assert.deepEqual(plain(byId[id].options.map((o) => !!pred(o.text[l]))), plain(byId[id].options.map((o) => !!o.correct)), id + ' ' + l));
}
/** Dữ kiện có thật trong đề. */
const asks = (id, ...parts) => parts.forEach((p) => ['vi', 'en'].forEach((l) => assert.ok(byId[id].prompt[l].replace(/(\d),(?=\d{3}(?!\d))/g, l === 'en' ? '$1 ' : '$1,').includes(l === 'en' ? p.replace(/(\d),(\d)/g, '$1.$2').replace(/; /g, ', ').replace(' : ', ' ÷ ') : p), id + ' đề ' + l + ' thiếu "' + p + '"')));
const pair = (t) => t.replace(/−/g, '-').match(/-?\d+/g).map(Number);

test('khung: mỗi kĩ năng của 13 bài có đúng 2 câu de1, de2; mỗi bộ 8–15 câu; mã, đề không trùng', () => {
  const skills = plain(KL.skillMap.toan9.filter((s) => LESSONS.includes(s.lesson)).map((s) => [s.id, s.lesson]));
  assert.equal(skills.length, 28);
  assert.deepEqual(plain(SETS.flatMap((s) => s.levels.map((l) => l.key))).sort(), skills.map((s) => s[0]).sort());
  const old = Object.values(KL.lessons).flatMap((l) => KL.mastery.scoredQuestions(l));
  const ids = new Set(old.map((q) => q.id)), prompts = new Set(old.map((q) => q.prompt.vi)), lessonOf = Object.fromEntries(skills);
  SETS.forEach((s) => {
    assert.match(s.id, /^toan9-[a-z-]+$/); assert.match(s.title.vi, /^Toán 9 kì 1 · /); assert.match(s.title.en, /^Maths 9 term 1 · /);
    [s.title, s.goal, ...s.levels.map((l) => l.title)].forEach((b) => assert.ok(b.vi && b.en && !VI.test(b.en), s.id));
    assert.ok(s.questions.length >= 8 && s.questions.length <= 15, s.id);
    assert.deepEqual(plain(s.questions.map((q) => q.id)), plain(s.levels.flatMap((l) => [l.key + '-de1', l.key + '-de2'])));
    s.levels.forEach((l) => assert.equal(l.count, 2));
    assert.deepEqual(plain(s.reviews).sort(), [...new Set(s.questions.map((q) => q.review))].sort());
  });
  assert.equal(new Set(SETS.map((s) => s.id)).size, SETS.length);
  QS.forEach((q) => { assert.equal(q.review, lessonOf[q.level], q.id); assert.ok(q.id.startsWith(q.level + '-de')); assert.ok(!ids.has(q.id) && !prompts.has(q.prompt.vi), q.id); });
  assert.equal(new Set(QS.map((q) => q.id)).size, 56);
});

test('mỗi câu: 4 lựa chọn khác nhau, một đáp án đúng, đủ song ngữ, số thập phân đúng kiểu', () => {
  QS.forEach((q) => {
    assert.equal(q.type, 'mcq'); assert.ok(['compute', 'real-world', 'find-error', 'explain', 'what-if', 'connect'].includes(q.kind), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, 4, q.id); assert.equal(new Set(q.options.map((o) => o.feedback[l])).size, 4, q.id); });
    [q.prompt, q.explain, ...q.options.flatMap((o) => [o.text, o.feedback])].forEach((b) => {
      assert.ok(b.vi.trim() && b.en.trim(), q.id);
      assert.ok(!VI.test(b.en), q.id + ': ' + b.en);
      assert.ok(!/\d\.\d/.test(b.vi), q.id + ' vi: ' + b.vi); assert.ok(!/\d,\d(?!\d\d(?!\d))/.test(b.en), q.id + ' en: ' + b.en);
      assert.ok(!/(^|[\s(])-\d/.test(b.vi + ' ' + b.en), q.id + ': dấu trừ phải là −');
      assert.ok(!/câu trên|như trên|con đã/i.test(b.vi), q.id + ': ' + b.vi);
    });
    assert.ok(!/(^|\s)mấy(\s|\?)/.test(q.prompt.vi), q.id);
  });
  ['find-error', 'explain', 'real-world'].forEach((k) => assert.ok(QS.filter((q) => q.kind === k).length >= 3, k));
});

test('phản hồi của lựa chọn sai không đọc ra đáp số', () => {
  QS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const t = q.options[rightAt(q)].text[l], esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    q.options.filter((o) => !o.correct).forEach((o) => {
      if (t.length > 1) assert.ok(!new RegExp('(^|[^\\d,.√−-])' + esc + '(?![\\d√])').test(o.feedback[l]), q.id + ' ' + l + ': ' + o.feedback[l]);
      assert.ok(!/^sai|^wrong|con quên|you (forgot|added|thought)/i.test(o.feedback[l]), q.id);
    });
  }));
});

test('đáp án đúng rải đều 4 vị trí; dài nhất hoặc ngắn nhất duy nhất không quá 1/3 số câu, vi và en, cả tệp và từng bộ', () => {
  const count = (qs) => [0, 1, 2, 3].map((p) => qs.filter((q) => rightAt(q) === p).length);
  assert.deepEqual(count(QS), [14, 14, 14, 14]);
  SETS.forEach((s) => { const c = count(s.questions); assert.ok(Math.max(...c) - Math.min(...c) <= 1, s.id + ' ' + c); });
  ['vi', 'en'].forEach((l) => [Math.max, Math.min].forEach((pick) => [['tất cả', QS], ...SETS.map((s) => [s.id, s.questions])].forEach(([name, group]) => {
    const hits = group.filter((q) => {
      const len = q.options.map((o) => o.text[l].length), m = pick(...len);
      return len[rightAt(q)] === m && len.filter((x) => x === m).length === 1;
    }).map((q) => q.id);
    assert.ok(hits.length <= group.length / 3, name + ' ' + l + ' ' + pick.name + ': ' + hits.join(', '));
  })));
});

/* ---------- chương I, II ---------- */
calc(['m9-ls-concept-de1', 'm9-ls-concept-de2'], 'hệ: thử từng cặp; hai phương trình song song', () => {
  asks('m9-ls-concept-de1', '2x + y = 9', 'x − y = −3'); asks('m9-ls-concept-de2', '(1; 2)', 'x + 2y = 5', '3x + 6y = 12');
  const e1 = (x, y) => 2 * x + y === 9, e2 = (x, y) => x - y === -3;
  only('m9-ls-concept-de1', (t) => e1(...pair(t)) && e2(...pair(t)));
  const p = byId['m9-ls-concept-de1'].options.map((o) => pair(o.text.vi)); assert.deepEqual(plain(p[0]), plain([p[1][1], p[1][0]])); assert.ok(!e1(...p[2]) && e2(...p[2]) && e1(...p[3]) && !e2(...p[3]));
  assert.ok(1 * 6 - 2 * 3 === 0 && 5 * 3 !== 12 && 1 + 2 * 2 === 5 && 3 + 12 !== 12 && 3 * 2 + 6 === 12 && 2 + 2 !== 5);
  assert.match(right('m9-ls-concept-de2'), /không có nghiệm nào/); assert.match(right('m9-ls-concept-de2', 'en'), /no solution/);
});
calc(['m9-ls-solve-de1', 'm9-ls-solve-de2'], 'giải hệ: thử cả bốn cặp; tìm hệ số', () => {
  asks('m9-ls-solve-de1', '5x + 2y = 4', '3x − y = 9'); only('m9-ls-solve-de1', (t) => { const [x, y] = pair(t); return 5 * x + 2 * y === 4 && 3 * x - y === 9; });
  { const X = 18 - 4; near(5 * X + 2 * (9 - 3 * X), 4, 'lỗi rút y = 9 − 3x'); assert.deepEqual(plain(pair(byId['m9-ls-solve-de1'].options[3].text.vi)), [X, 9 - 3 * X]); }
  asks('m9-ls-solve-de2', 'ax + 2y = 4', '3x + by = 5', '(2; −1)');
  const co = (x, y) => [(4 - 2 * y) / x, (5 - 3 * x) / y];
  only('m9-ls-solve-de2', (t) => String(pair(t)) === String(co(2, -1)));
  const w = byId['m9-ls-solve-de2'].options.map((o) => pair(o.text.vi)); assert.deepEqual(plain(w[0]), co(2, 1)); assert.deepEqual(plain(w[1]).map((v) => v + 0), co(-1, 2).map((v) => v + 0));
});
calc(['m9-ls-apply-de1', 'm9-ls-apply-de2'], 'lập hệ: dò mọi số có hai chữ số; lượng muối', () => {
  asks('m9-ls-apply-de1', '12', '36'); const sol = [];
  for (let n = 10; n < 100; n++) { const x = Math.floor(n / 10), y = n % 10; if (x + y === 12 && n - (10 * y + x) === 36) sol.push([x, y]); } assert.deepEqual(sol, [[8, 4]]);
  only('m9-ls-apply-de1', (t) => { const [p, r] = t.split(/ và | and /), f = (e) => { const [l, v] = e.replace(/−/g, '-').replace(/(\d|x)(?=[xy])/g, '$1*').replace(/y(?=x)/, 'y*').split(' = '); return Function('x', 'y', `return (${l}) === ${v}`)(8, 4); }; return f(p) && f(r); });
  asks('m9-ls-apply-de2', '5%', '20%', '600 g', '10%');
  const y = (600 * 0.1 - 600 * 0.05) / (0.2 - 0.05); values('m9-ls-apply-de2', 600 - y, [y, 600 / 2, 600 * 20 / 25, 600 - y]);
  near((300 * 0.05 + 300 * 0.2) / 600, 0.125); near((480 * 0.05 + 120 * 0.2) / 600, 0.08);
});
calc(['m9-re-product-de1', 'm9-re-product-de2'], 'phương trình tích: dò nghiệm', () => {
  const roots = (g) => { const r = []; for (let k = -400; k <= 400; k++) if (Math.abs(g(k / 4)) < 1e-9) r.push(k / 4); return r; };
  only('m9-re-product-de1', (t) => { const [l, r] = t.split(' = '), g = ev(l); return String(roots((x) => g(x) - +r)) === '-7,0'; });
  asks('m9-re-product-de2', '(x − 4)(2x + 1) = (x − 4)(x − 5)');
  const L = ev('(x − 4)(2x + 1)'), R = ev('(x − 4)(x − 5)'), r = roots((x) => L(x) - R(x)); assert.deepEqual(r, [-6, 4]);
  only('m9-re-product-de2', (t) => String(pair(t).sort((a, b) => a - b)) === String(r));
  assert.equal(L(-6), 110); assert.equal(R(-6), 110); assert.deepEqual(roots((x) => (x - 4) * (2 * x + 1 - x - 5)), [4]);
});
calc(['m9-re-fraction-de1', 'm9-re-fraction-de2'], 'ẩn ở mẫu: số làm mẫu bằng 0; tỉ lệ ném bóng', () => {
  asks('m9-re-fraction-de1', '5/(x² − 3x) = 2/(x + 1)'); const bad = []; for (let x = -50; x <= 50; x++) if ((x * x - 3 * x) * (x + 1) === 0) bad.push(x);
  only('m9-re-fraction-de1', (t) => String(pair(t).sort((a, b) => a - b)) === String(bad));
  asks('m9-re-fraction-de2', '20', '8', '40%', '60%'); near(8 / 20, 0.4); near((8 + 10) / (20 + 10), 0.6);
  values('m9-re-fraction-de2', (0.6 * 20 - 8) / (1 - 0.6), [0.6 * 20 - 8, (60 - 40) / 4, 60 - 40, 10]); assert.ok(13 / 25 < 0.6);
});
calc(['m9-in-props-de1', 'm9-in-props-de2'], 'bất đẳng thức: thử trên lưới số', () => {
  asks('m9-in-props-de1', '−6a + 5 ≥ −6b + 5'); const op = { '≥': (a, b) => a >= b, '<': (a, b) => a < b, '≤': (a, b) => a <= b, '>': (a, b) => a > b };
  only('m9-in-props-de1', (t) => { for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) if (-6 * a + 5 >= -6 * b + 5 && !op[t[2]](a, b)) return false; return true; });
  const c = [[2, 3], [2, 1.5], [5, 2], [2, 2]]; assert.ok(c.every(([A, C]) => A > 1 && C > 1) && c.some(([A, C]) => A > C) && c.some(([A, C]) => A < C));
  assert.match(right('m9-in-props-de2'), /^Chưa chắc/); assert.match(right('m9-in-props-de2', 'en'), /^Not certain/);
});
calc(['m9-in-solve-de1', 'm9-in-solve-de2'], 'bất phương trình: so miền nghiệm với hình; điểm trung bình', () => {
  only('m9-in-solve-de1', (t) => { const m = t.replace(/−/g, '-').match(/^(-?\d+)x (.) (-?\d+)$/); for (let k = -40; k <= 40; k++) { const v = m[1] * k / 4, r = +m[3]; if ((m[2] === '≥' ? v >= r : m[2] === '≤' ? v <= r : v > r) !== (k / 4 <= -2)) return false; } return true; });
  asks('m9-in-solve-de2', '8,5', '7,5', '8'); const s = 7 + 8.5 + 7.5 + 8; assert.equal(s, 31);
  values('m9-in-solve-de2', 5 * 8 - s, [9, 8, 2 * 8 - s / 4, 10]); assert.ok((s + 10) / 5 >= 8 && (s + 8.25) / 5 < 8 && s / 4 === 7.75);
});

/* ---------- chương III ---------- */
calc(['m9-sr-def-de1', 'm9-sr-def-de2'], 'căn bậc hai: thử lại đẳng thức; đếm số tự nhiên', () => {
  only('m9-sr-def-de1', (t) => { const [l, r] = t.split(' = '); if (r[0] === '±') return false; return Math.abs(ev(l.replace('(−', '(−1·'))() - ev(r)()) < 1e-9; });
  asks('m9-sr-def-de2', '√(15 − 4x)'); let n = 0; for (let x = 0; x < 100; x++) if (15 - 4 * x >= 0) n++;
  only('m9-sr-def-de2', (t) => t.match(/^\d/) && parseInt(t, 10) === n);
});
calc(['m9-sr-ops-de1', 'm9-sr-ops-de2'], '√45 trên trục số (đo từ hình); √(A²) = |A|', () => {
  asks('m9-sr-ops-de1', '√45', '0,5'); const P = marks('m9-sr-ops-de1'); only('m9-sr-ops-de1', (t) => Math.abs(P[t.slice(-1)] - sqrt(45)) < 0.02);
  assert.ok(6.5 ** 2 === 42.25 && 6.5 < sqrt(45) && sqrt(45) < 7); assert.ok(P.M > 5.5 && P.M < 6 && P.N > 6 && P.N < 6.5 && P.Q > 7 && P.Q < 7.5);
  asks('m9-sr-ops-de2', '2 < x < 7', '√((x − 2)²) + √((x − 7)²)'); const g = ev('√((x − 2)²) + √((x − 7)²)');
  only('m9-sr-ops-de2', (t) => [2.1, 3, 4.5, 6, 6.9].every((x) => Math.abs(ev(t)(x) - g(x)) < 1e-9));
});
calc(['m9-sr-apply-de1', 'm9-sr-apply-de2'], 'chu vi ba hình vuông; con lắc', () => {
  asks('m9-sr-apply-de1', '147 cm²'); const a = sqrt(147 / 3); values('m9-sr-apply-de1', 2 * (3 * a + a), [3 * 4 * a, 4 * a, round(4 * sqrt(147)), 56]);
  asks('m9-sr-apply-de2', '2√l', '3'); values('m9-sr-apply-de2', (3 / 2) ** 2, [3 / 2, 2.25, 3 / 2 * 2, 3 ** 2]); near(2 * PI / sqrt(9.81), 2, 'hệ số 2 hợp với thực tế', 0.01);
});
calc(['m9-sm-product-de1', 'm9-sm-product-de2'], 'khai căn một tích', () => {
  asks('m9-sm-product-de1', '√1,6 · √90'); values('m9-sm-product-de1', sqrt(1.6) * sqrt(90), [1.6 * 90, 1.6 * 90 / 2, 12, round(10 * sqrt(1.6 + 90)) / 10]);
  asks('m9-sm-product-de2', 'x < 3', '√(49(x − 3)²)'); only('m9-sm-product-de2', (t) => [-4, 0, 1, 2.5].every((x) => Math.abs(ev(t)(x) - 7 * Math.abs(x - 3)) < 1e-9)); assert.equal(ev('7x + 21')(0), 21);
});
calc(['m9-sm-quotient-de1', 'm9-sm-quotient-de2'], 'khai căn một thương', () => {
  asks('m9-sm-quotient-de1', 'a > 0', '√(50a³) : √(2a)'); only('m9-sm-quotient-de1', (t) => [0.3, 1.7, 4].every((a) => Math.abs(ev(t)(0, a) - sqrt(50 * a ** 3) / sqrt(2 * a)) < 1e-9));
  asks('m9-sm-quotient-de2', '√(10h)', '4 000 m', '40 m'); const v = (h) => sqrt(10 * h); values('m9-sm-quotient-de2', v(4000) / v(40), [4000 / 40, 4000 / 40 / 2, 10, v(40)]);
});
calc(['m9-rs-factor-de1', 'm9-rs-factor-de2'], 'so sánh căn; đường gấp khúc đo từ hình', () => {
  const v = plain(byId['m9-rs-factor-de1'].options.map((o) => ev(o.text.vi)())); assert.deepEqual(v.map((x) => round(x * x)), [75, 80, 76, 72]); only('m9-rs-factor-de1', (t) => ev(t)() === Math.max(...v));
  const L = lines('m9-rs-factor-de2').filter((l) => l.color === BLUE).map((l) => len(l) / 44); values('m9-rs-factor-de2', sqrt(8) + sqrt(18) + sqrt(2), [sqrt(8 + 18 + 2), 2 + 3 + 1, 6 * sqrt(2), 6 * sqrt(2 + 2 + 2)]);
  assert.equal(L.length, 3); near(L[0] + L[1] + L[2], 6 * sqrt(2), 'hình', 1e-3); [2, 3, 1].forEach((k, i) => near(L[i], k * sqrt(2), 'đoạn ' + i, 1e-3));
});
calc(['m9-rs-rationalize-de1', 'm9-rs-rationalize-de2'], 'trục căn: tính giá trị', () => {
  asks('m9-rs-rationalize-de1', '15/(2√5)'); values('m9-rs-rationalize-de1', 15 / (2 * sqrt(5)), [15 * sqrt(5) / 10, 15 * sqrt(5) / 5, 15 * sqrt(5) / 2, 15 / 5 / 2]);
  asks('m9-rs-rationalize-de2', '4/(√5 + 1) = 4(√5 + 1)/(5 − 1) = √5 + 1'); near(4 / (sqrt(5) + 1), sqrt(5) - 1); near((sqrt(5) + 1) * (sqrt(5) - 1), 4); near(4 / (sqrt(5) + 1), 1.24, '', 0.01); near(sqrt(5) + 1, 3.24, '', 0.01);
  assert.match(right('m9-rs-rationalize-de2'), /nhân tử và mẫu với hai số khác nhau/);
});
calc(['m9-cr-def-de1', 'm9-cr-def-de2'], 'căn bậc ba; nặn lại khối đất', () => {
  asks('m9-cr-def-de1', '−27/64'); only('m9-cr-def-de1', (t) => /\d/.test(t) && Math.abs(ev(t)() ** 3 + 27 / 64) < 1e-12); near(ev('−3/8')(), -3 / sqrt(64));
  asks('m9-cr-def-de2', '1 cm, 6 cm'); const V = 1 + 6 ** 3 + 8 ** 3; assert.equal(V, 729); values('m9-cr-def-de2', round(cbrt(V)), [9, 1 + 6 + 8, 15 / 3, V / 3]); assert.equal(15 ** 3, 3375);
});
calc(['m9-cr-expr-de1', 'm9-cr-expr-de2'], 'giá trị và điều kiện của căn thức bậc ba', () => {
  asks('m9-cr-expr-de1', '∛(x² − 1)', 'x = −3'); only('m9-cr-expr-de1', (t) => Math.abs(ev(t.replace('(−10)', '(0 − 10)'))() - cbrt((-3) ** 2 - 1)) < 1e-9);
  asks('m9-cr-expr-de2', '∛(x − 5) + √(2x + 6)'); const ok = (x) => 2 * x + 6 >= 0;
  only('m9-cr-expr-de2', (t) => { const m = t.replace('−', '-').match(/x ≥ (-?\d+)/); for (let x = -20; x <= 20; x++) if ((m ? x >= +m[1] : true) !== ok(x)) return false; return true; });
});

/* ---------- chương IV ---------- */
calc(['m9-tr-def-de1', 'm9-tr-def-de2'], 'tỉ số từ ba cạnh', () => {
  near(hypot(20, 21), 29); values('m9-tr-def-de1', 1 / tan(Math.atan2(20, 21)), [20 / 21, 21 / 20, 21 / 29, 20 / 29]);
  asks('m9-tr-def-de2', '5/12'); values('m9-tr-def-de2', cos(Math.atan(5 / 12)), [5 / 13, 12 / 5, 1 - 5 / 12, 12 / 13]);
});
calc(['m9-tr-values-de1', 'm9-tr-values-de2'], 'góc đặc biệt, góc phụ nhau', () => {
  const m = 2 * sin(45 * D) * cos(45 * D); asks('m9-tr-values-de1', '(tan 60°)² − 2 · sin 45° · cos 45°'); values('m9-tr-values-de1', tan(60 * D) ** 2 - m, [2, 3 - 1 / 2, sqrt(3) - 1, 1 / 3 - 1]);
  asks('m9-tr-values-de2', 'x + 20°', 'sin x = cos (x + 20°)'); only('m9-tr-values-de2', (t) => Math.abs(sin(parseInt(t, 10) * D) - cos((parseInt(t, 10) + 20) * D)) < 1e-9);
  values('m9-tr-values-de2', 35, [90 - 20, (180 - 20) / 2, 35, 45]);
});
calc(['m9-rt-relations-de1', 'm9-rt-relations-de2'], 'hệ thức cạnh và góc', () => {
  asks('m9-rt-relations-de1', '7 cm', '60°'); values('m9-rt-relations-de1', 7 * tan(60 * D), [7 * sin(60 * D), 7 / tan(60 * D), 7 * sqrt(3), 7 / cos(60 * D)]);
  asks('m9-rt-relations-de2', '45°', '30°', '8 cm'); const AH = 8 * sin(30 * D); values('m9-rt-relations-de2', AH / sin(45 * D), [4 * sqrt(2), AH, 8 / sin(45 * D), 8 * cos(30 * D)]);
});
calc(['m9-rt-apply-de1', 'm9-rt-apply-de2'], 'bề rộng sông; chiều cao cột cần độ cao máy ngắm', () => {
  asks('m9-rt-apply-de1', '40 m', '52°', '0,7880', '0,6157', '1,2799'); [[sin, 0.788], [cos, 0.6157], [tan, 1.2799]].forEach(([g, v]) => assert.ok(Math.abs(g(52 * D) - v) < 5e-5));
  const r1 = (v) => round(v * 10) / 10; values('m9-rt-apply-de1', r1(40 * 1.2799), [r1(40 * 0.788), r1(40 * 0.6157), r1(40 / 1.2799), 51.2]);
  asks('m9-rt-apply-de2', '28 m', '35°'); assert.notEqual(28 * tan(35 * D) + 1, 28 * tan(35 * D) + 1.6); near(hypot(28, 28 * tan(35 * D)), 28 / cos(35 * D));
  assert.match(right('m9-rt-apply-de2'), /^Độ cao của máy ngắm/);
});

/* ---------- chương V ---------- */
calc(['m9-ci-position-de1', 'm9-ci-position-de2'], 'điểm và đường tròn (toạ độ đo từ hình); tâm cách đều ba đỉnh', () => {
  asks('m9-ci-position-de1', '√13'); const P = gridPoints(); assert.deepEqual(P, { M: [2, 3], N: [-3, 1], P: [0, -4], Q: [1, -3] });
  only('m9-ci-position-de1', (t) => { const [x, y] = P[t.slice(-1)]; return x * x + y * y > 13; });
  asks('m9-ci-position-de2', '16 m', '30 m'); const c = [15, 8], R = [[0, 0], [0, 16], [30, 0]].map(([x, y]) => hypot(x - c[0], y - c[1])); R.forEach((r) => near(r, R[0]));
  values('m9-ci-position-de2', R[0], [hypot(16, 30), 17, 30 / 2, (16 + 30) / 2]);
});
calc(['m9-ci-symmetry-de1', 'm9-ci-symmetry-de2'], 'dây dài nhất; ảnh qua trục và qua tâm', () => {
  asks('m9-ci-symmetry-de1', '6,5 cm'); only('m9-ci-symmetry-de1', (t) => ev(t)() > 2 * 6.5 + 1e-9);
  asks('m9-ci-symmetry-de2', '10 cm', '6 cm'); const x = sqrt(10 ** 2 - 6 ** 2), A = [x, 6], A1 = [x, -6], B = [-x, -6]; [A, A1, B].forEach((P) => near(hypot(...P), 10));
  values('m9-ci-symmetry-de2', dist(B, A1), [sqrt(20 ** 2 - 12 ** 2), dist(A, A1), dist(A, B), x]);
});
calc(['m9-al-arc-de1', 'm9-al-arc-de2'], 'độ dài cung', () => {
  asks('m9-al-arc-de1', '12 cm', '12', '5'); const n = 5 * 30; values('m9-al-arc-de1', PI * 12 * n / 180, [10 * PI, PI * 12 * n / 360, 2 * PI * 12, PI * 144 * n / 360]);
  asks('m9-al-arc-de2', '2,4 m', '0,8π m'); values('m9-al-arc-de2', 0.8 * 180 / 2.4, [0.8 * 180 / 4.8, 0.8 * 360 / 2.4, 60, 0.8 * 360 / 2.4 ** 2]);
});
calc(['m9-al-area-de1', 'm9-al-area-de2'], 'diện tích quạt và vành', () => {
  asks('m9-al-area-de1', '75°', '12 m'); const S = PI * 144 * 75 / 360; values('m9-al-area-de1', S, [PI * 12 * 75 / 180, 2 * S, PI * 144 - S, 30 * PI]);
  asks('m9-al-area-de2', '40 cm', '10 cm', '108°'); const k = PI * 108 / 360; values('m9-al-area-de2', k * (50 ** 2 - 10 ** 2), [k * 40 ** 2, 720 * PI, k * 50 ** 2, PI * (50 ** 2 - 10 ** 2)]);
});
calc(['m9-lc-position-de1', 'm9-lc-position-de2'], 'đường thẳng và đường tròn: bảng đọc từ hình; độ sâu của nước', () => {
  asks('m9-lc-position-de1', '16 cm'); const T = texts('m9-lc-position-de1').map((t) => t.s), d = Object.fromEntries(T.slice(0, 4).map((k, i) => [k, +T[5 + i]])); assert.deepEqual(d, { m: 16, n: 8, p: 4, q: 7 });
  only('m9-lc-position-de1', (t) => d[t.slice(-1)] === 16 / 2);
  asks('m9-lc-position-de2', '17 cm', '30 cm'); const h = sqrt(17 ** 2 - 15 ** 2); values('m9-lc-position-de2', 17 - h, [h, 17 + h, 17 - 15, 9]);
});
calc(['m9-lc-tangent-de1', 'm9-lc-tangent-de2'], 'tiếp tuyến: tổng góc tứ giác; Pythagore đảo', () => {
  asks('m9-lc-tangent-de1', '140°'); values('m9-lc-tangent-de1', 360 - 90 - 90 - 140, [140 / 2, 140, 40, 90 - 140 / 2]);
  asks('m9-lc-tangent-de2', '8 cm', '15 cm', '17 cm'); assert.equal(8 ** 2 + 15 ** 2, 17 ** 2); assert.match(right('m9-lc-tangent-de2'), /MA vuông góc với OA/); assert.match(right('m9-lc-tangent-de2', 'en'), /perpendicular/);
});
calc(['m9-tc-compare-de1', 'm9-tc-compare-de2'], 'hai đường tròn: hai mốc', () => {
  asks('m9-tc-compare-de1', '11 cm', '4 cm'); only('m9-tc-compare-de1', (t) => { const d = ev(t)(); return 11 - 4 < d && d < 11 + 4; });
  assert.deepEqual(plain(byId['m9-tc-compare-de1'].options.map((o) => ev(o.text.vi)())), [6, 11 - 4, 11 + 4, 13]);
  asks('m9-tc-compare-de2', '9 cm', '2 cm', '11 cm'); assert.match(right('m9-tc-compare-de2'), new RegExp('nhỏ hơn ' + (9 - 2) + ' cm'));
});
calc(['m9-tc-apply-de1', 'm9-tc-apply-de2'], 'ba đường tròn tiếp xúc; đĩa lăn trong khung', () => {
  asks('m9-tc-apply-de1', '2 cm, 3 cm'); values('m9-tc-apply-de1', (2 + 3) + (3 + 4) + (4 + 2), [18, 2 + 3 + 4, 2 * 18, 5 + 6]);
  asks('m9-tc-apply-de2', '30 cm', '22 cm'); values('m9-tc-apply-de2', 2 * (30 - 22), [30 - 22, 30 + 22, 16, 2 * 22]);
});
test('câu nào cũng có phép tính lại', () => QS.forEach((q) => assert.ok(DONE.has(q.id), q.id)));

/* ---------- hình ---------- */
const BLUE = '#2563eb', RED = '#dc2626';
const FIGS = QS.filter((q) => q.figure);
const svgOf = (id) => byId[id].figure.svg;
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (id, name) => [...svgOf(id).matchAll(new RegExp('<' + name + ' [^>]*>', 'g'))].map((m) => attrs(m[0]));
const texts = (id) => [...svgOf(id).matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), s: m[2] }));
const lines = (id) => tags(id, 'line').map((l) => ({ p: [+l.x1, +l.y1, +l.x2, +l.y2], color: l.stroke, w: +l['stroke-width'], dash: l['stroke-dasharray'] }));
const len = (l) => hypot(l.p[2] - l.p[0], l.p[3] - l.p[1]);
const circles = (id) => tags(id, 'circle').map((c) => ({ c: [+c.cx, +c.cy], r: +c.r }));
const polys = (id) => tags(id, 'polygon').map((p) => p.points.split(' ').map((x) => x.split(',').map(Number)));
const dist = (P, Q) => hypot(P[0] - Q[0], P[1] - Q[1]);
const angle = (V, P, Q) => { const t = Math.abs(Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(Q[1] - V[1], Q[0] - V[0])) / D; return Math.min(t, 360 - t); };
/** Vị trí thật của các điểm đỏ trên trục số có vạch ghi số. */
function marks(id) {
  const T = texts(id), n = T.filter((t) => /^\d$/.test(t.s)), a = n[0], b = n[n.length - 1], u = (b.x - a.x) / (b.s - a.s), out = {};
  T.filter((t) => /^[MNPQ]$/.test(t.s)).forEach((t) => { const c = circles(id).find((k) => Math.abs(k.c[0] - t.x) < 0.2); out[t.s] = +a.s + (c.c[0] - a.x) / u; });
  return out;
}
/** Toạ độ của bốn điểm trên lưới Oxy, gốc và đơn vị đọc từ hai trục. */
function gridPoints() {
  const id = 'm9-ci-position-de1', L = lines(id), axes = L.filter((l) => l.w === 2 && len(l) > 100), y0 = axes.find((l) => l.p[1] === l.p[3]).p[1], x0 = axes.find((l) => l.p[0] === l.p[2]).p[0];
  const g = [...new Set(L.filter((l) => l.w === 1.5 && l.p[0] === l.p[2]).map((l) => l.p[0]))].sort((a, b) => a - b), u = g[1] - g[0], out = {};
  g.forEach((x) => assert.ok(Number.isInteger((x - x0) / u)));
  texts(id).filter((t) => /^[MNPQ]$/.test(t.s)).forEach((t) => { const c = circles(id).reduce((a, b) => (dist(a.c, [+t.x, t.y - 7]) < dist(b.c, [+t.x, t.y - 7]) ? a : b)).c; out[t.s] = [(c[0] - x0) / u, (y0 - c[1]) / u + 0]; });
  return out;
}

const W = (t) => [...t.s].reduce((w, c) => w + (/[ .,;1Iil()|:]/.test(c) ? 0.38 : /[²³°]/.test(c) ? 0.42 : /[mWM%]/.test(c) ? 0.92 : 0.64), 0) * +t['font-size'];
const box = (t) => { const w = W(t), x = +t.x - (t['text-anchor'] === 'middle' ? w / 2 : t['text-anchor'] === 'end' ? w : 0), s = +t['font-size']; return [x, +t.y - 0.74 * s, x + w, +t.y + 0.04 * s]; };
/** Mọi nét (trừ lưới mờ) dưới dạng đoạn thẳng. Cung tròn trong path được chia nhỏ. */
function edges(id) {
  const E = lines(id).filter((l) => l.w >= 2).map((l) => [[l.p[0], l.p[1]], [l.p[2], l.p[3]]]), close = (p) => p.forEach((a, i) => E.push([a, p[(i + 1) % p.length]]));
  polys(id).forEach(close);
  tags(id, 'rect').forEach((r) => { const x = +r.x, y = +r.y, w = +r.width, h = +r.height; close([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]); });
  circles(id).filter((c) => c.r > 10).forEach((c) => close(Array.from({ length: 120 }, (_, i) => [c.c[0] + c.r * cos(3 * i * D), c.c[1] + c.r * sin(3 * i * D)])));
  tags(id, 'path').forEach((p) => {
    let cur, start; for (const m of p.d.matchAll(/([MLAZ])([^MLAZ]*)/g)) {
      const n = (m[2].match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
      if (m[1] === 'M') { cur = start = n; } else if (m[1] === 'L') { E.push([cur, n]); cur = n; } else if (m[1] === 'Z') { E.push([cur, start]); } else {
        const [r, , , big, sweep, x, y] = n, d = dist(cur, [x, y]), h = sqrt(Math.max(0, r * r - d * d / 4)) * (big === sweep ? -1 : 1), c = [(cur[0] + x) / 2 - h * (y - cur[1]) / d, (cur[1] + y) / 2 + h * (x - cur[0]) / d];
        let a = Math.atan2(cur[1] - c[1], cur[0] - c[0]), b = Math.atan2(y - c[1], x - c[0]); if (sweep && b < a) b += 2 * PI; if (!sweep && b > a) b -= 2 * PI;
        assert.equal(Math.abs(b - a) > PI, !!big, id + ' cờ cung lớn');
        for (let k = 0; k < 40; k++) { const f = (k0) => { const t = a + (b - a) * k0 / 40; return [c[0] + r * cos(t), c[1] + r * sin(t)]; }; E.push([f(k), f(k + 1)]); } cur = [x, y];
      }
    }
  });
  return E;
}
test('hình: ít nhất 1/3 số câu, khung 400, chữ ≥ 20, không tràn, chữ không đè chữ, nét hay chấm; mô tả song ngữ', () => {
  assert.ok(FIGS.length >= QS.length / 3, FIGS.length + ' hình');
  FIGS.forEach((q) => {
    const s = q.figure.svg, h = +s.match(/^<svg viewBox="0 0 400 (\d+)"/)[1], T = texts(q.id), B = T.map(box), E = edges(q.id);
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=|NaN|undefined/i.test(s), q.id);
    assert.ok(q.figure.alt.vi && q.figure.alt.en && !VI.test(q.figure.alt.en), q.id);
    assert.equal(T.length, (s.match(/<text/g) || []).length, q.id);
    T.forEach((t, i) => {
      const b = B[i];
      assert.ok(+t['font-size'] >= 20 && !VI.test(t.s) && !/\d[.,]\d/.test(t.s), q.id + ' nhãn dùng chung hai ngôn ngữ: ' + t.s);
      assert.ok(b[0] >= 0 && b[2] <= 400 && b[1] >= 0 && b[3] <= h - 3, q.id + ' tràn: ' + t.s + ' ' + b);
      B.forEach((c, j) => { if (j > i) assert.ok(b[2] <= c[0] || c[2] <= b[0] || b[3] <= c[1] || c[3] <= b[1], q.id + ' chồng: ' + t.s + ' / ' + T[j].s); });
      E.forEach(([P, Q]) => { const n = Math.max(1, Math.ceil(dist(P, Q))); for (let k = 0; k <= n; k++) { const x = P[0] + (Q[0] - P[0]) * k / n, y = P[1] + (Q[1] - P[1]) * k / n; assert.ok(!(x > b[0] && x < b[2] && y > b[1] && y < b[3]), q.id + ': nét qua chữ ' + t.s + ' tại ' + round(x) + ',' + round(y)); } });
      circles(q.id).filter((c) => c.r <= 10).forEach((c) => { const dx = Math.max(b[0] - c.c[0], 0, c.c[0] - b[2]), dy = Math.max(b[1] - c.c[1], 0, c.c[1] - b[3]); assert.ok(hypot(dx, dy) > c.r - 1, q.id + ': chấm đè chữ ' + t.s); });
    });
    E.flat().forEach(([x, y]) => assert.ok(x >= 1 && x <= 399 && y >= 1 && y <= h - 1, q.id + ' nét tràn ' + x + ',' + y));
  });
});
test('hình đúng tỉ lệ với đề (đo từ toạ độ SVG)', () => {
  const ratio = (px, real, id) => { const u = px[0] / real[0]; px.forEach((p, i) => near(p / u, real[i], id + ' số đo ' + i, 0.006)); };
  { const T = texts('m9-ls-concept-de1').map((t) => t.s), r = (k) => T.slice(6 * k + 1, 6 * k + 6).map(Number); assert.equal(T.length, 18); r(0).forEach((x, i) => { assert.equal(r(1)[i], 9 - 2 * x); assert.equal(r(2)[i], x + 3); }); }
  { const id = 'm9-in-solve-de1', n = texts(id).map((t) => [+t.s.replace('−', '-'), +t.x + (t.s[0] === '−' ? 5 : 0)]), ray = lines(id).find((l) => l.w === 7), at = (v) => n.find((k) => k[0] === v)[1]; assert.equal(n.length, 9); n.forEach(([v, x]) => near(x, 200 + 38 * v, id)); assert.equal(Math.max(ray.p[0], ray.p[2]), at(-2)); assert.ok(Math.min(ray.p[0], ray.p[2]) < at(-4)); assert.deepEqual(circles(id).map((c) => c.c[0]), [at(-2)]); }
  { const p = polys('m9-sr-apply-de1'); assert.equal(p.length, 3); p.forEach((q, i) => { near(dist(q[0], q[1]), dist(q[1], q[2])); if (i) assert.deepEqual(q[0], p[i - 1][1]); }); }
  { const p = polys('m9-cr-def-de2'), a = [0, 3, 6].map((i) => dist(p[i + 2][0], p[i + 2][1])); assert.equal(p.length, 9); ratio(a, [1, 6, 8], 'cr-def'); [0, 1, 2].forEach((i) => near(dist(p[3 * i + 2][1], p[3 * i + 2][2]), a[i])); }
  { const [[P, Q, R]] = polys('m9-tr-def-de1'); ratio([dist(P, Q), dist(P, R), dist(Q, R)], [21, 20, 29], 'tr-def'); near(angle(P, Q, R), 90, '', 0.002); }
  { const [[A, B, C]] = polys('m9-rt-relations-de1'); near(angle(A, B, C), 90); near(angle(C, A, B), 60, '', 0.002); near(dist(A, B) / dist(A, C), sqrt(3), '', 0.002); }
  { const [[A, B, C]] = polys('m9-rt-relations-de2'), H = lines('m9-rt-relations-de2')[0].p; near(angle(B, A, C), 45, '', 0.002); near(angle(C, A, B), 30, '', 0.002); assert.equal(H[0], H[2]); assert.equal(H[3], B[1]); ratio([dist(A, C), dist(A, B)], [8, 4 * sqrt(2)], 'rt-rel-de2'); }
  { const [[A, B, C]] = polys('m9-rt-apply-de1'), r = tags('m9-rt-apply-de1', 'rect')[0]; near(angle(A, B, C), 90); near(angle(C, A, B), 52, '', 0.002); assert.equal(+r.y, B[1]); near(+r.y + +r.height, A[1], '', 0.001); }
  { const [[A, B, C]] = polys('m9-ci-position-de2'); near(angle(A, B, C), 90); ratio([dist(A, B), dist(A, C)], [16, 30], 'ci-pos-de2'); }
  { const k = circles('m9-ci-symmetry-de2'), [F, O, A, A1, B] = k.map((c) => c.c); assert.deepEqual(F, O); assert.equal(k[0].r, 140); ratio([dist(O, A), dist(O, A1), dist(O, B), dist(A, A1), dist(B, A1)], [10, 10, 10, 12, 16], 'ci-sym'); assert.equal(lines('m9-ci-symmetry-de2')[0].p[1], O[1]); assert.equal(A[0], A1[0]); }
  { const id = 'm9-al-arc-de1', O = [200, 115], h = lines(id).filter((l) => l.p[0] === 200 && l.p[1] === 115); assert.equal(h.length, 2); near(len(h[0]), len(h[1]), 'cùng một kim', 0.002); near(angle(O, [h[0].p[2], h[0].p[3]], [h[1].p[2], h[1].p[3]]), 150, '', 0.002); assert.ok(h[1].p[2] > 200); assert.equal(lines(id).length, 14);
    [['12', 0], ['3', 90], ['6', 180], ['9', 270]].forEach(([s, a]) => { const t = texts(id).find((k) => k.s === s); let g = Math.atan2(t.x - 200, 115 - (t.y - 7)) / D; if (g < -1) g += 360; near(g, a, 'số ' + s, 0.01); }); }
  { const n = tags('m9-al-area-de2', 'path')[0].d.match(/-?\d+(?:\.\d+)?/g).map(Number), O = circles('m9-al-area-de2')[0].c, a = [n[0], n[1]], b = [n[7], n[8]], c = [n[9], n[10]], d = [n[16], n[17]]; near(angle(O, a, b), 108, '', 0.002); near(angle(O, c, d), 108, '', 0.004); ratio([dist(O, a), dist(O, b), dist(O, c), dist(O, d)], [50, 50, 10, 10], 'al-area'); }
  { const id = 'm9-lc-position-de2', c = circles(id).find((k) => k.r > 10), n = tags(id, 'path')[0].d.match(/-?\d+(?:\.\d+)?/g).map(Number), L = lines(id); ratio([c.r, n[7] - n[0], n[1] - c.c[1]], [17, 30, 8], id); near(len(L[0]), c.r, 'bán kính', 0.002); assert.ok(L[1].p[1] > n[1] && L[1].p[3] < c.c[1] + c.r); }
  { const id = 'm9-lc-tangent-de1', k = circles(id), O = k[0].c, [, , A, B, M] = k.map((c) => c.c); near(angle(O, A, B), 140, '', 0.002); near(angle(M, A, B), 40, '', 0.003); near(angle(A, O, M), 90, '', 0.002); near(angle(B, O, M), 90, '', 0.002); near(dist(O, A), k[0].r, '', 0.002);
    lines(id).filter((l) => l.color === BLUE).forEach((l) => { const d = Math.abs((l.p[2] - l.p[0]) * (l.p[1] - O[1]) - (l.p[0] - O[0]) * (l.p[3] - l.p[1])) / len(l); near(d, k[0].r, 'tiếp xúc', 0.002); assert.ok(len(l) > dist(M, A) + 5); }); }
  { const k = circles('m9-tc-apply-de1').filter((c) => c.r > 10); ratio(k.map((c) => c.r), [2, 3, 4], 'tc-apply-de1'); [[0, 1], [1, 2], [2, 0]].forEach(([i, j]) => near(dist(k[i].c, k[j].c), k[i].r + k[j].r, 'tiếp xúc ngoài', 0.002)); }
  { const [F, s] = circles('m9-tc-apply-de2').filter((c) => c.r > 10); ratio([F.r, dist(F.c, s.c)], [30, 22], 'tc-apply-de2'); near(dist(F.c, s.c), F.r - s.r, 'tiếp xúc trong', 0.002); }
});
test('hình ghi đủ dữ kiện, không ghi đáp số; mô tả không lộ đáp án', () => {
  const show = { 'm9-sr-apply-de1': 'S = 147 cm²', 'm9-cr-def-de2': '1 cm|6 cm|8 cm', 'm9-tr-def-de1': '20|21|29', 'm9-rt-relations-de1': '60°|7 cm|?', 'm9-rt-relations-de2': '30°|45°|8 cm|?', 'm9-rt-apply-de1': '40 m|52°|?', 'm9-ci-position-de2': '16 m|30 m', 'm9-al-arc-de1': '12|12 cm|3|6|9',
    'm9-al-area-de2': '10 cm|108°|40 cm', 'm9-lc-position-de2': '17 cm|30 cm|?', 'm9-lc-tangent-de1': '140°', 'm9-tc-apply-de1': '2 cm|3 cm|4 cm', 'm9-tc-apply-de2': '22 cm|30 cm', 'm9-rs-factor-de2': '', 'm9-ci-symmetry-de2': '10 cm|6 cm|?' };
  for (const [id, want] of Object.entries(show)) assert.equal(texts(id).map((t) => t.s).filter((t) => /\d|\?/.test(t)).sort().join('|'), want.split('|').sort().join('|'), id);
  FIGS.forEach((q) => ['vi', 'en'].forEach((l) => {
    const a = q.options[rightAt(q)].text[l]; if (/^(Điểm|Point|Đường thẳng|Line) /.test(a)) return;
    assert.ok(!new RegExp('(^|[^\\d,.])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\d)').test(q.figure.alt[l]), q.id + ' alt lộ đáp án'); assert.ok(!texts(q.id).some((t) => t.s === a), q.id + ' hình lộ đáp án');
  }));
});
