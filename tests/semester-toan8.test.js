'use strict';
/* Đề ôn học kỳ 1 Toán 8 (math8, js/semester-toan8.js): cấu trúc, tính lại mọi đáp số từ toán, kiểm phương án sai thật sự sai, đo lại hình SVG. */
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL, run } = load({ lessons: true });
['js/quick-gold.js', 'js/courses.js', 'js/components.js', 'js/semester-toan8.js'].forEach(run);
const E = KL.semesterExams.math8;
const items = E.groups.flatMap((g) => g.items);
const byId = (id) => items.find((it) => it.question.id === id).question;
const LESSONS = ['m8-polynomials', 'm8-poly-ops', 'm8-identities', 'm8-cubes', 'm8-factoring', 'm8-quadrilaterals', 'm8-parallelogram',
  'm8-rect-rhombus-square', 'm8-thales', 'm8-midline', 'm8-angle-bisector', 'm8-data-charts'];
const close = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));

/* ── Đọc biểu thức viết trong đề: "2x² − xy + 3" -> hàm số ── */
const SUP = { '²': 2, '³': 3, '⁴': 4, '⁵': 5 };
function fn(expr) {
  const js = expr.replace(/−/g, '-').replace(/·/g, '*').replace(/\s/g, '').replace(/[²³⁴⁵]/g, (c) => '^' + SUP[c])
    .replace(/([0-9xy)])(?=[xy(])/g, '$1*').replace(/(\^\d)(?=[xy(])/g, '$1*').replace(/\^/g, '**').replace(/-(?=\()/g, '-1*');
  assert.match(js, /^[-+*/().0-9xy]+$/, 'unexpected symbol in ' + expr);
  const f = new Function('x', 'y', 'return ' + js.replace(/(^|\()-([0-9.]*)\*?/g, (m, a, n) => a + '-1*' + (n ? n + '*' : '')).replace(/\*\*\*/g, '**'));
  return f;
}
const POINTS = [[2, 3], [-1, 4], [5, -2], [0.5, 7], [-3, -1], [11, 6]];
const same = (f, g) => POINTS.every(([x, y]) => close(f(x, y), g(x, y)));

/** Đúng một phương án thoả `ok`, đó là phương án đánh dấu đúng, cho cả vi và en. */
function onlyCorrect(id, ok) {
  for (const lang of ['vi', 'en']) {
    byId(id).options.forEach((o) => assert.equal(!!ok(o.text[lang], lang), !!o.correct, id + ' ' + lang + ': ' + o.text[lang]));
  }
}
const num = (s, lang) => parseFloat(s.replace('−', '-').replace(lang === 'vi' ? ',' : /(?!)/, '.'));
const onlyNumber = (id, value, unit) => onlyCorrect(id, (t, lang) => {
  if (!/\d/.test(t)) return false;
  assert.ok(t.endsWith(unit), id + ': unit in ' + t);
  return close(num(t, lang), value);
});
const has = (id, ...parts) => parts.forEach((p) => assert.ok(byId(id).prompt.vi.includes(p) && byId(id).prompt.en.includes(p.replace(/(\d),(\d)/g, '$1.$2')), id + ' prompt keeps ' + p));

test('bộ đọc biểu thức tính đúng', () => {
  assert.equal(fn('−3x²y³')(2, 1), -12); assert.equal(fn('(x − 7y)²')(1, 1), 36); assert.equal(fn('7y³x²')(3, 2), 504);
  assert.equal(fn('2x² − 12')(3, 0), 6); assert.equal(fn('2x(3x + 2) − x²')(4, 0), 96); assert.equal(fn('x² − (5y)²')(1, 1), -24);
});

test('math8: 24 câu + 3 tự luận, gắn vào trang toan8, đủ 12 bài được ôn', () => {
  assert.equal(E.id, 'math8'); assert.equal(E.grade, 8); assert.equal(KL.courses.get('toan8').exam, 'math8');
  assert.equal(items.length, 24); assert.equal(E.written.length, 3); assert.equal(E.groups.length, 5);
  const ids = new Set();
  items.forEach(({ review, question: q }) => {
    assert.ok(LESSONS.includes(review), q.id + ' reviews ' + review);
    assert.equal(KL.nodes[review].grade, 8);
    assert.equal(q.type, 'mcq'); assert.equal(q.options.length, 4, q.id);
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id);
    assert.ok(!ids.has(q.id)); ids.add(q.id);
    for (const lang of ['vi', 'en']) {
      assert.equal(new Set(q.options.map((o) => o.text[lang])).size, 4, q.id + ' has distinct options');
      assert.equal(new Set(q.options.map((o) => o.feedback[lang])).size, 4, q.id + ' has distinct feedback');
    }
  });
  LESSONS.forEach((id) => assert.ok(items.some((it) => it.review === id), 'no question reviews ' + id));
  const fresh = new Set(LESSONS.flatMap((id) => { const s = KL.lessons[id].steps; return s.practice.questions.concat(s.apply.questions).map((q) => q.prompt.vi); }));
  items.forEach(({ question: q }) => assert.ok(!fresh.has(q.prompt.vi), q.id + ' repeats a lesson question'));
});

test('math8: song ngữ đủ, dấu thập phân đúng ngôn ngữ, en không còn dấu tiếng Việt', () => {
  const walk = (v, where) => {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') {
      assert.ok(v.vi.trim() && v.en && v.en.trim(), where);
      assert.doesNotMatch(v.en, /[ăâđêôơưàảãạằẳẵặầẩẫậèẻẽẹềểễệìỉĩịòỏõọồổỗộờởỡợùủũụừửữựỳỷỹỵ]/i, where + ' en: ' + v.en);
      assert.doesNotMatch(v.vi, /\d\.\d/, where + ' vi: ' + v.vi);
      assert.doesNotMatch(v.en, /\d,\d(?!\d\d)/, where + ' en: ' + v.en);
    }
    Object.keys(v).forEach((k) => walk(v[k], where + '.' + k));
  };
  walk(JSON.parse(JSON.stringify({ g: E.groups, w: E.written, t: E.title, e: E.entry, i: E.intro })), 'math8');
});

test('math8: vị trí và độ dài không mách đáp án; phản hồi câu sai không đọc ra đáp số', () => {
  const at = [0, 0, 0, 0];
  items.forEach(({ question: q }) => at[q.options.findIndex((o) => o.correct)]++);
  assert.deepEqual(at, [6, 6, 6, 6]);
  for (const lang of ['vi', 'en']) {
    const hit = { max: [], min: [] };
    items.forEach(({ question: q }) => {
      const len = q.options.map((o) => o.text[lang].length), c = len[q.options.findIndex((o) => o.correct)];
      if (len.filter((l) => l === c).length > 1) return;
      ['max', 'min'].forEach((m) => { if (c === Math[m](...len)) hit[m].push(q.id); });
    });
    assert.ok(hit.max.length <= 8, lang + ' longest: ' + hit.max); assert.ok(hit.min.length <= 8, lang + ' shortest: ' + hit.min);
    items.forEach(({ question: q }) => {
      const right = q.options.find((o) => o.correct).text[lang];
      q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!o.feedback[lang].includes(right), q.id + ' ' + lang + ' feedback tells the answer: ' + o.feedback[lang]));
    });
  }
});

test('Chương I, II: đa thức so ở nhiều điểm', () => {
  // 1-1: đồng dạng khi thương hai đơn thức là hằng số khác 0
  has('m8-p1-1', '−3x²y³');
  onlyCorrect('m8-p1-1', (t) => { const f = fn(t), g = fn('−3x²y³'), r = POINTS.map(([x, y]) => f(x, y) / g(x, y)); return r.every((v) => close(v, r[0])); });
  has('m8-p1-2', '2x²y − xy + 3', 'x = −2, y = 5');
  onlyNumber('m8-p1-2', fn('2x²y − xy + 3')(-2, 5), '');
  const EQUAL = { 'm8-p1-3': '(2x − 3)(x + 4)', 'm8-p2-1': '(x − 5y)(x + 5y)', 'm8-p2-3': '(3x + 1)(9x² − 3x + 1)' };
  Object.keys(EQUAL).forEach((id) => { has(id, EQUAL[id]); onlyCorrect(id, (t) => same(fn(t), fn(EQUAL[id]))); });
  has('m8-p1-4', '3x + 2', '2x', 'x > 0');
  onlyCorrect('m8-p1-4', (t) => same(fn(t), (x) => (3 * x + 2) * 2 * x - x * x));
  has('m8-p2-2', 'x² − □ + 49y² = (x − 7y)²');
  onlyCorrect('m8-p2-2', (t) => same((x, y) => x * x - fn(t)(x, y) + 49 * y * y, fn('(x − 7y)²')));
  // 1-5: thương Bình viết nhân lại thiếu đúng 4xy, tức là thiếu hạng tử 1
  has('m8-p1-5', '(12x³y² − 8x²y + 4xy) : 4xy = 3x²y − 2x');
  assert.ok(same((x, y) => fn('12x³y² − 8x²y + 4xy')(x, y) - 4 * x * y * fn('3x²y − 2x')(x, y), fn('4xy')));
  assert.ok(same((x, y) => 4 * x * y * fn('3x²y − 2x + 1')(x, y), fn('12x³y² − 8x²y + 4xy')));
  // 2-4: tập nghiệm
  has('m8-p2-4', '3x² = 12x');
  const roots = []; for (let x = -50; x <= 50; x += 0.5) if (3 * x * x === 12 * x) roots.push(x);
  onlyCorrect('m8-p2-4', (t) => JSON.stringify((t.match(/−?\d+/g) || []).map((s) => +s.replace('−', '-')).sort((a, b) => a - b)) === JSON.stringify(roots));
  // 2-5: bước nhóm sai, các bước rút nhân tử sau đó thì khớp
  const P = fn('x² − xy − 4x + 4y');
  assert.ok(!same(P, fn('(x² − xy) − (4x + 4y)'))); assert.ok(same(P, fn('(x² − xy) − (4x − 4y)'))); assert.ok(same(P, fn('(x − y)(x − 4)')));
  assert.ok(same(fn('x² − xy'), fn('x(x − y)'))); assert.ok(same(fn('4x + 4y'), fn('4(x + y)')));
  assert.match(byId('m8-p2-5').options.find((o) => o.correct).text.vi, /^Dấu của 4y/);
});

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const cross = (a, b, c, d) => (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
const angle = (a, o, b) => Math.acos(((a[0] - o[0]) * (b[0] - o[0]) + (a[1] - o[1]) * (b[1] - o[1])) / dist(a, o) / dist(b, o)) * 180 / Math.PI;
const meet = (a, b, c, d) => lerp(a, b, cross(a, c, c, d) / cross(a, b, c, d));
/** Tam giác ABC từ ba cạnh: B ở gốc, C trên trục hoành. */
function triangle(ab, ac, bc) {
  assert.ok(ab + ac > bc && ab + bc > ac && ac + bc > ab, 'triangle exists');
  const x = (ab * ab + bc * bc - ac * ac) / (2 * bc);
  return { A: [x, Math.sqrt(ab * ab - x * x)], B: [0, 0], C: [bc, 0] };
}
/** Chân đường phân giác của góc A, tìm bằng cách chia đôi theo góc, không dùng định lí. */
function bisectorFoot({ A, B, C }) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, D = lerp(B, C, m); if (angle(B, A, D) < angle(D, A, C)) lo = m; else hi = m; }
  return lerp(B, C, lo);
}

test('Chương III: tứ giác tính lại từ góc và toạ độ', () => {
  has('m8-p3-1', '80°', '110°');
  onlyNumber('m8-p3-1', (360 - 80 - 110) / 2, '°');
  // 3-2: dựng hình thang cân bất kì có IA : IC = 3 : 7, đo lại BD theo thang IA = 3
  for (const [half, h] of [[2, 5], [4, 3]]) {
    const A = [-half, h], B = [half, h], C = [half * 7 / 3, 0], D = [-half * 7 / 3, 0], I = meet(A, C, B, D);
    assert.ok(close(dist(I, C) / dist(I, A), 7 / 3));
    onlyNumber('m8-p3-2', dist(B, D) / dist(I, A) * 3, ' cm');
  }
  // 3-3: hình thang cân là phản ví dụ cho ba điều kiện sai; AB = CD (cùng AB // CD, lồi) thì luôn là hình bình hành
  const A = [1, 2], B = [3, 2], C = [4, 0], D = [0, 0];
  const holds = { 'AD = BC': close(dist(A, D), dist(B, C)), 'AC = BD': close(dist(A, C), dist(B, D)), 'AB = CD': close(dist(A, B), dist(C, D)) };
  holds['Â = B̂'] = holds['∠A = ∠B'] = close(angle(D, A, B), angle(A, B, C));
  onlyCorrect('m8-p3-3', (t) => { assert.ok(t in holds, t); return !holds[t]; });
  // 3-4: hình chữ nhật có góc AOB = 110°
  const w = Math.tan(55 * Math.PI / 180), R = { A: [-w, 1], B: [w, 1], O: [0, 0] };
  assert.ok(close(angle(R.A, R.O, R.B), 110)); has('m8-p3-4', '110°');
  onlyNumber('m8-p3-4', angle(R.O, R.A, R.B), '°');
  // 3-5: hình thoi nghiêng cạnh 60 có chu vi 240, giao điểm là trung điểm, nhưng hai đường chéo khác nhau
  const a = 70 * Math.PI / 180, r = [[0, 0], [60, 0], [60 + 60 * Math.cos(a), 60 * Math.sin(a)], [60 * Math.cos(a), 60 * Math.sin(a)]];
  r.forEach((p, i) => assert.ok(close(dist(p, r[(i + 1) % 4]), 60)));
  const M = meet(r[0], r[2], r[1], r[3]);
  assert.ok(close(dist(M, r[0]), dist(M, r[2])) && close(dist(M, r[1]), dist(M, r[3])) && !close(dist(r[0], r[2]), dist(r[1], r[3]), 1e-3));
  assert.match(byId('m8-p3-5').options.find((o) => o.correct).text.vi, /Hai đường chéo, thấy dài bằng nhau/);
});

test('Chương IV: đoạn thẳng tính lại từ toạ độ', () => {
  const T = triangle(14, 21, 23);
  const M = lerp(T.A, T.B, 8 / 14), far = [M[0] + 1, M[1]], N = meet(T.A, T.C, M, far);
  has('m8-p4-1', 'AM = 8 cm', 'MB = 6 cm', 'AN = 12 cm');
  assert.ok(close(dist(T.A, N), 12)); onlyNumber('m8-p4-1', dist(N, T.C), ' cm');
  has('m8-p4-2', '8,5 cm');
  const k = 8.5 / dist(lerp(T.A, T.B, 0.5), lerp(T.A, T.C, 0.5));
  onlyNumber('m8-p4-2', dist(T.B, T.C) * k, ' cm');
  // 4-3: thử mọi BC, giữ BC cho DC − DB = 4
  has('m8-p4-3', 'AB = 9 cm', 'AC = 15 cm', '4 cm');
  const gap = (bc) => { const t = triangle(9, 15, bc), D = bisectorFoot(t); return dist(D, t.C) - dist(D, t.B); };
  let lo = 6.001, hi = 23.999; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (gap(m) < 4) lo = m; else hi = m; }
  assert.ok(Math.abs(lo - 16) < 1e-6, String(lo)); onlyNumber('m8-p4-3', Math.round(lo), ' cm');
  // 4-4: MN thật sự song song BC; hai tỉ số Khoa tính đúng số nhưng không tương ứng
  has('m8-p4-4', 'AM = 6 cm', 'AB = 15 cm', 'AN = 8 cm', 'NC = 12 cm', 'AM / AB = 2 / 5', 'AN / NC = 2 / 3');
  const U = triangle(15, 8 + 12, 19), M4 = lerp(U.A, U.B, 6 / 15), N4 = lerp(U.A, U.C, 8 / 20);
  assert.ok(Math.abs(cross(M4, N4, U.B, U.C)) < 1e-9); assert.ok(close(6 / 15, 2 / 5) && close(8 / 12, 2 / 3));
  assert.match(byId('m8-p4-4').options.find((o) => o.correct).text.vi, /không tương ứng/);
  // 4-5: DE = 140, D là trung điểm AB. Thiếu vị trí E thì BC đổi, kể cả khi thêm AB hoặc góc A; E là trung điểm thì BC luôn 280
  has('m8-p4-5', '140 m');
  const bc = (AB, deg, t) => {   // tam giác có góc A = deg, AE = t · AC, DE = 140
    const c = Math.cos(deg * Math.PI / 180), ad = AB / 2, ae = ad * c + Math.sqrt(140 * 140 - ad * ad * (1 - c * c)), ac = ae / t;
    return Math.sqrt(AB * AB + ac * ac - 2 * AB * ac * c);
  };
  assert.ok(Math.abs(bc(200, 60, 0.5) - bc(200, 60, 0.7)) > 10, 'AB and angle A do not fix BC');
  [[200, 60], [150, 80], [240, 50]].forEach(([AB, d]) => assert.ok(close(bc(AB, d, 0.5), 280)));
  assert.match(byId('m8-p4-5').options.find((o) => o.correct).text.vi, /^E là trung điểm của AC$/);
});

test('Chương V: số liệu tính lại từ hình', () => {
  const pct = {}; const svg = byId('m8-p5-3').figure.svg;
  [...svg.matchAll(/data-pct="(\d+)" d="[^"]*" fill="([^"]+)"/g)].forEach((m) => { pct[m[2]] = +m[1]; });
  const legend = [...svg.matchAll(/<rect x="220"[^>]*fill="([^"]+)"[^>]*\/><g class="bi-svg"><text[^>]*>([^<]+)</g)].reduce((o, m) => { o[m[2]] = pct[m[1]]; return o; }, {});
  assert.deepEqual(legend, { 'Sách': 40, 'Cây xanh': 35, 'Quà': 25 });
  const k = 800 * (legend['Sách'] - legend['Quà']) / 100;
  onlyCorrect('m8-p5-3', (t, lang) => t === (lang === 'vi' ? k + ' nghìn đồng' : k + ',000 VND'));
  const v = [...byId('m8-p5-4').figure.svg.matchAll(/data-part="line" points="([^"]+)"/g)][0][1].split(' ').map((p) => (190 - +p.split(',')[1]) / 2.4);
  assert.ok(v.every((x, i) => close(x, [20, 30, 60][i])));
  assert.ok((v[1] - v[0]) / (2 - 1) > (v[2] - v[1]) / (6 - 2), 'first period grows faster per month');
  assert.match(byId('m8-p5-4').options.find((o) => o.correct).text.vi, /Hà sai, vì hai giai đoạn/);
  assert.match(byId('m8-p5-1').options.find((o) => o.correct).text.vi, /^Số trang sách/);
  assert.match(byId('m8-p5-2').options.find((o) => o.correct).text.vi, /đoạn thẳng$/);
});

test('hình: đúng tỉ lệ, chữ ≥ 19, không ghi sẵn đáp số', () => {
  const figs = items.filter((it) => it.question.figure);
  assert.ok(figs.length >= 5 && figs.length <= 7);
  figs.forEach(({ question: q }) => {
    const s = q.figure.svg, H = +s.match(/viewBox="0 0 360 (\d+)"/)[1];
    [...s.matchAll(/font-size="([\d.]+)"/g)].forEach((m) => assert.ok(+m[1] >= 19));
    [...s.matchAll(/<text[^>]* x="([\d.]+)" y="([\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)</g)].forEach((m) => {
      const w = m[4].length * 11.5, x0 = m[3] === 'middle' ? +m[1] - w / 2 : m[3] === 'end' ? +m[1] - w : +m[1];
      assert.ok(x0 >= 6 && x0 + w <= 354 && +m[2] <= H - 10 && +m[2] >= 20, q.id + ' label inside: ' + m[4]);
    });
    if (q.id === 'm8-p5-4') return;
    const right = q.options.find((o) => o.correct).text.vi, n = right.split(' ')[0];
    [...s.matchAll(/>([^<]+)<\/text>/g)].forEach((m) => assert.notEqual(m[1], n, q.id + ' shows the answer'));
  });
  const pts = (id, part) => byId(id).figure.svg.match(new RegExp('data-part="' + part + '" points="([^"]+)"'))[1].split(' ').map((p) => p.split(',').map(Number));
  const line = (id, part) => { const m = byId(id).figure.svg.match(new RegExp('data-part="' + part + '" x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"')); return [[+m[1], +m[2]], [+m[3], +m[4]]]; };
  const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b);
  const area = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
  // Hình 1: x = 4 cm, 15 đơn vị mỗi cm; diện tích phần còn lại đúng bằng đáp số
  const rest = pts('m8-p1-4', 'rest'), cut = pts('m8-p1-4', 'cut');
  near(area(cut) / 225, 16, 1e-9, 'cut'); near(area(rest) / 225, fn(byId('m8-p1-4').options.find((o) => o.correct).text.vi)(4, 0), 1e-9, 'rest');
  near((270 - 60) / 15, 3 * 4 + 2, 0, 'long side'); near((164 - 44) / 15, 2 * 4, 0, 'short side');
  // Hình 2
  const [A, B, C, D] = pts('m8-p3-2', 'abcd'), I = byId('m8-p3-2').figure.svg.match(/data-part="i" cx="([\d.]+)" cy="([\d.]+)"/).slice(1).map(Number);
  assert.deepEqual(line('m8-p3-2', 'ac'), [A, C]); assert.deepEqual(line('m8-p3-2', 'bd'), [B, D]);
  near(dist(A, D), dist(B, C), 1e-9, 'legs'); near(cross(A, B, D, C), 0, 1e-9, 'parallel'); near(dist(I, C) / dist(I, A), 7 / 3, 1e-6, 'IA : IC');
  near(dist(meet(A, C, B, D), I), 0, 1e-6, 'I');
  // Hình 3
  const r = pts('m8-p3-4', 'abcd'), O = meet(r[0], r[2], r[1], r[3]);
  near(angle(r[0], O, r[1]), 110, 0.1, 'AOB'); near(angle(r[3], r[0], r[1]), 90, 1e-6, 'right angle');
  // Hình 4
  const t = pts('m8-p4-1', 'abc'), [M, N] = line('m8-p4-1', 'mn');
  near(dist(t[0], M) / 11, 8, 0.01, 'AM'); near(dist(M, t[1]) / 11, 6, 0.01, 'MB'); near(dist(t[0], N) / 11, 12, 0.01, 'AN'); near(dist(N, t[2]) / 11, 9, 0.01, 'NC');
  near(cross(M, N, t[1], t[2]), 0, 1e-6, 'MN // BC');
  // Hình 5: góc của mỗi hình quạt
  let sum = 0;
  [...byId('m8-p5-3').figure.svg.matchAll(/data-pct="(\d+)" d="M110,110 L([\d.]+),([\d.]+) A88,88 0 0 1 ([\d.]+),([\d.]+) Z"/g)].forEach((m) => {
    const a = angle([+m[2], +m[3]], [110, 110], [+m[4], +m[5]]); near(a, +m[1] * 3.6, 0.1, m[1] + '%'); sum += +m[1];
  });
  assert.equal(sum, 100);
  // Hình 6: ba mốc cách đều, vạch lưới đúng chỗ
  const L = pts('m8-p5-4', 'line'); near(L[1][0] - L[0][0], L[2][0] - L[1][0], 0, 'equal spacing');
  [[46, 60], [94, 40], [142, 20]].forEach(([y, n]) => near((190 - y) / 2.4, n, 1e-9, 'grid'));
});

test('tự luận: đáp số tính lại được, mỗi bài đủ 1 điểm', () => {
  E.written.forEach((w) => {
    for (const [lang, re] of [['vi', /\((\d,\d+) điểm\)/g], ['en', /\((\d\.\d+) pts\)/g]]) {
      const total = [...w.solution[lang].matchAll(re)].reduce((s, m) => s + num(m[1], lang), 0);
      assert.equal(total, 1, w.id + ' ' + lang);
    }
  });
  const [w1, w2, w3] = E.written, both = (w, ...ps) => ps.forEach((p) => { assert.ok(w.solution.vi.includes(p), p); assert.ok(w.solution.en.includes(p.replace(/(\d),(\d)/g, '$1.$2')), p); });
  assert.ok(same(fn('(2x + 3)² − (2x − 1)(2x + 1)'), fn('12x + 10')));
  both(w1, '**12x + 10**', '**' + fn('12x + 10')(-0.5, 0) + '**', '**(x + 5 − 2y)(x + 5 + 2y)**');
  assert.ok(same(fn('x² + 10x + 25 − 4y²'), fn('(x + 5 − 2y)(x + 5 + 2y)')));
  const T = triangle(12, 18, 20), D = bisectorFoot(T), par = (p, a, b) => [p[0] + b[0] - a[0], p[1] + b[1] - a[1]];
  const Ept = meet(T.A, T.C, D, par(D, T.A, T.B)), F = meet(T.A, T.B, D, par(D, T.A, T.C));
  both(w2, '**DB = ' + Math.round(dist(D, T.B)) + ' cm, DC = ' + Math.round(dist(D, T.C)) + ' cm**', '= 7,2 cm**');
  assert.ok(Math.abs(dist(D, T.B) - 8) < 1e-6);
  [[T.A, Ept], [Ept, D], [D, F], [F, T.A]].forEach(([a, b]) => assert.ok(Math.abs(dist(a, b) - 7.2) < 1e-6, 'rhombus side 7.2'));
  const n = [72, 54, 36, 18], total = n.reduce((a, b) => a + b); assert.equal(total, 180);
  n.forEach((x) => both(w3, x + ' : 180 = **' + x * 100 / total + '%**'));
  both(w3, '**' + 360 * n[0] / total + '°**', '**' + 900 * n[0] / total);
});
