/* Đề "Ôn cuối năm · Toán 8" (exams/toan8-hk2.js): cấu trúc, điểm, phủ 12 bài, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: true, now: '2027-04-30T20:00:00' });
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-hk2'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
const LESSONS = ['m8-fractions-alg', 'm8-fractions-alg-ops', 'm8-linear-eq', 'm8-word-problems', 'm8-functions-graphs', 'm8-linear-function',
  'm8-slope', 'm8-probability', 'm8-similar', 'm8-pythagoras', 'm8-similar-right', 'm8-pyramids'];

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Giá trị của một biểu thức viết như trong đề: "(x + 2)/x", "2(27 + x)", "−(2/3)x + 5", "√1 513", "3,5". */
function value(text, x) {
  let s = text.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\[/g, '(').replace(/\]/g, ')')
    .replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/²/g, '**2').replace(/(\d|\))\s*(?=x|\()/g, '$1*').replace(/x\s*(?=\()/g, 'x*');
  s = s.replace(/-x\*\*2/g, '-(x**2)');
  assert.match(s, /^[\dxMathsqr.()+\-*/ ]+$/, text);
  return Function('x', 'return ' + s)(x);
}
/** Số đứng đầu một phương án: "10,5 cm" -> 10.5; "a = −2/3" -> −2/3; "1 080 cm³" -> 1080. */
function num(text) { return value(text.replace(/^(a|x) = /, '').replace(/^Khoảng /, '').replace(/ (cm²|cm³|cm|m|lượt|viên)$/, '')); }
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại; mọi giá trị khác nhau. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  const wrong = Q[id].options.filter((o) => !o.correct).map((o) => num(o.text.vi)).sort((a, b) => a - b), want = [...mistakes].sort((a, b) => a - b);
  assert.equal(wrong.length, want.length, id);
  wrong.forEach((v, i) => { near(v, want[i], 1e-9, id + ' mistake'); assert.ok(Math.abs(v - answer) > 1e-6, id + ' wrong option is wrong'); });
}
/** Chỉ phương án đúng bằng biểu thức gốc tại nhiều giá trị của x. */
function onlySame(id, original, xs) {
  for (const o of Q[id].options) {
    const same = xs.every((x) => Math.abs(value(o.text.vi, x) - original(x)) < 1e-9);
    assert.equal(same, o.correct === true, id + ' ' + o.text.vi);
  }
}

/* ---------- khung ---------- */
test('toan8-hk2: 24 questions in 5 parts, 3 written problems, 60 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['toan8', 8, 5, true, 60]);
  assert.ok(M.FILES.includes(E.id));
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [4, 8, 3, 6, 3]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1, 1, 1]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
  }
});

test('toan8-hk2 is the end-of-year row of Toán 8 and opens on 1/5/2027', () => {
  assert.deepEqual([...M.finals('toan8').map((r) => r.exam.id)], ['toan8-ghk2', 'toan8-hk2']);
  assert.equal(M.status({ mock: {} }, E, new Date('2027-04-30T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-05-01T00:00:00')), 'new');
});

test('all 12 semester-2 lessons are covered; every review link is a real grade-8 lesson', () => {
  for (const it of ITEMS) assert.ok(KL.lessons[it.question.review] && KL.nodes[it.question.review].grade === 8, it.key);
  for (const w of E.written) assert.ok(LESSONS.includes(w.review), w.id);
  assert.deepEqual([...new Set(ITEMS.map((it) => it.question.review))].sort(), [...LESSONS].sort());
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test('answers are balanced: 6 in each position; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) {
    assert.equal(it.question.options.length, 4, it.key);
    assert.equal(it.question.options.filter((o) => o.correct === true).length, 1, it.key);
    at[it.question.options.findIndex((o) => o.correct)]++;
  }
  assert.deepEqual(at, [6, 6, 6, 6]);
  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const it of ITEMS) {
      const n = it.question.options.map((o) => o.text[lang].length), c = n[it.question.options.findIndex((o) => o.correct)], others = it.question.options.filter((o) => !o.correct).map((o) => o.text[lang].length);
      if (c > Math.max(...others)) longest++;
      if (c < Math.min(...others)) shortest++;
      assert.equal(new Set(texts(it.key, lang)).size, 4, it.key + ' options differ');
    }
    assert.ok(longest <= 8, lang + ' only longest: ' + longest); assert.ok(shortest <= 8, lang + ' only shortest: ' + shortest);
  }
});

test('feedback on a wrong option never gives the answer; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang].replace(/^(Khoảng|About) /, '');
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 15, it.key);
      if (o.correct) assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi!|Chính xác!|Correct!)/, it.key);
      else assert.ok(!o.feedback[lang].includes(ans), it.key + ' ' + lang + ' gives away ' + ans);
    }
  }
  const all = JSON.stringify(E);
  assert.doesNotMatch(all, /lũy|học kì/);
  const en = [];
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (k === 'en' && typeof x[k] === 'string') en.push(x[k]); else walk(x[k]); } })(JSON.parse(all));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  const vi = ITEMS.flatMap((it) => [it.question.prompt.vi, it.question.explain.vi, ...it.question.options.flatMap((o) => [o.text.vi, o.feedback.vi])]);
  for (const s of vi) assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s);
});

test('exam skills: every question is tagged to one skill of its own lesson', () => {
  const tag = KL.skillMap.tags['exam:toan8-hk2'], seen = {};
  assert.ok(tag);
  for (const it of ITEMS) seen[it.key] = tag[it.key];
  assert.ok(Object.values(seen).every(Boolean), JSON.stringify(seen));
  const prefix = { 'm8-fractions-alg': 'fa', 'm8-fractions-alg-ops': 'fo', 'm8-linear-eq': 'le', 'm8-word-problems': 'wp', 'm8-functions-graphs': 'fg', 'm8-linear-function': 'lf',
    'm8-slope': 'sl', 'm8-probability': 'pr', 'm8-similar': 'sm', 'm8-pythagoras': 'py', 'm8-similar-right': 'sr', 'm8-pyramids': 'pm' };
  for (const it of ITEMS) assert.ok(String(seen[it.key]).startsWith('m8-' + prefix[it.question.review] + '-'), it.key + ' ' + seen[it.key]);
});

/* ---------- Chương VI ---------- */
test('q01–q04: algebraic fractions', () => {
  for (const o of Q.q01.options) assert.equal(2 * num(o.text.vi.replace('x ≠ ', '')) - 10 === 0, o.correct === true, o.text.vi);
  const xs = [1, 3, 5, -2, 11, 0.5];
  onlySame('q02', (x) => (x * x - 49) / (x * x + 7 * x), xs);
  onlySame('q03', (x) => x / (x - 2) - 4 / (x * x - 2 * x), xs);
  for (const x of [4, 7, -2]) {
    near((x - 3) / (10 * x) * 5 * x, (x - 3) / 2, 1e-9, 'the last step is right');   // nên "rút gọn sai" là nhận xét sai
    near(10 * x / (x - 3) / (5 * x), 2 / (x - 3)); assert.ok(Math.abs(2 / (x - 3) - (x - 3) / 2) > 1e-6, 'Dũng is wrong');
  }
  assert.match(right('q04'), /Nghịch đảo số bị chia/);
});

/* ---------- Chương VII ---------- */
test('q05–q07: linear equations', () => {
  const L = (x) => 7 - 2 * (x - 1), R = (x) => 3 * x + 4;
  for (const o of Q.q05.options) assert.equal(Math.abs(L(num(o.text.vi)) - R(num(o.text.vi))) < 1e-9, o.correct === true, o.text.vi);
  numbers('q05', 1, [(7 - 2 - 4) / 5, (5 + 4) / (3 - 1) * 1, (9 - 4) / (3 - 2)]);   // −2·−1 = −2; 5(x − 1) = 3x + 4; quên đổi dấu
  assert.equal(7 * 0, 4 * 0); assert.notEqual(7 * 1, 4 * 1); assert.match(right('q06'), /x có thể bằng 0/);
  const x = (75 - 2 * 27) / 3; assert.equal(x, 7); assert.equal(75 - x, 2 * (27 + x));
  for (const o of Q.q07.options) { const [l, r] = o.text.vi.split(' = '); assert.equal(Math.abs(value(l, x) - value(r, x)) < 1e-9, o.correct === true, o.text.vi); }
});

test('q08, q10, q12: functions', () => {
  for (const lang of ['vi', 'en']) for (const o of Q.q08.options) {
    const [x, y] = o.text[lang].slice(1, -1).split(/[;,] /).map((v) => value(v));
    assert.equal(y === x * x - 2 * x, o.correct === true, o.text[lang]);
  }
  numbers('q10', (2 + 4) / 3, [(3 + 4) / 2, (2 - 4) / 3, 2 + 4]);
  for (const o of Q.q12.options) {
    const g = (x) => value(o.text.vi.replace('y = ', ''), x), rate = g(1) - g(0);
    assert.equal(g(0) === 80 && rate < -5, o.correct === true, o.text.vi);
  }
});

/* ---------- Chương VIII ---------- */
test('q13–q15: probability', () => {
  const c = {}; for (const [, r, k, n] of Q.q13.figure.svg.matchAll(/<g class="count" data-row="(\d)" data-col="(\d)"><text[^>]*>(\d+)</g)) c[r + k] = +n;
  assert.deepEqual(c, { 11: 9, 12: 5, 21: 6, 22: 10 });
  const all = 9 + 5 + 6 + 10;
  numbers('q13', c[21] / all, [6 / (6 + 10), 6 / (6 + 9), (6 + 10) / all]);
  numbers('q14', 63 / 150 * 400, [63 + (400 - 150), 63 / 150 * 100, (150 - 63) / 150 * 400]);
  numbers('q15', 10 - 4, [14 / 2 - 4, 14 / 2, 10]);
  for (const o of Q.q15.options) { const n = num(o.text.vi); assert.equal((4 + n) / (14 + n) === 0.5, o.correct === true, o.text.vi); }
});

/* ---------- Chương IX ---------- */
test('q16–q21: similar triangles and the Pythagorean theorem', () => {
  const apex = [40, (180 - 40) / 2, (180 - 40) / 2].sort((a, b) => a - b), base = [40, 40, 180 - 80].sort((a, b) => a - b);
  assert.notDeepEqual(apex, base); assert.match(right('q16'), /ở đỉnh, có thể ở đáy/);
  numbers('q17', 10 * 9 / 6, [10 + (9 - 6), 7 * 9 / 6, 10 * 6 / 9]);
  numbers('q18', Math.sqrt(37 ** 2 - 12 ** 2), [37 - 12, Math.sqrt(37 ** 2 - 24 ** 2), Math.sqrt(37 ** 2 + 12 ** 2)]);
  const d = Math.hypot(120, 90); numbers('q19', 120 + 90 - d, [d, 120 + 90, 120 - 90]);
  numbers('q20', 1.2 * (4 + 6) / 4, [1.2 * 6 / 4, 1.2 + 6, 1.2 * 4 / (4 + 6)]);
  for (const o of Q.q21.options) {
    const [a, b] = o.text.vi.split(' × ').map((t) => parseInt(t, 10)).sort((x, y) => x - y);
    assert.equal(a * 10 === b * 6, o.correct === true, o.text.vi);
  }
});

/* ---------- Chương X ---------- */
test('q22–q24: pyramids', () => {
  numbers('q22', 4 * (12 * 9 / 2), [12 * 9 / 2, 4 * 12 * 9, 4 * 54 + 144]);
  const block = 9 * 9 * 20; numbers('q23', block - block / 3, [block / 3, block / 2, block]);
  // q24: chỉ có chiều cao thì diện tích chưa xác định; thêm cạnh đáy thì xác định
  const area = (a) => 2 * a * Math.hypot(8, a / 2);
  assert.notEqual(area(6), area(12)); near(area(12), 240); assert.equal(right('q24'), 'Chỉ cần độ dài cạnh đáy');
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const P = (x) => (2 * x / (x * x - 16) - 1 / (x + 4)) * (3 * x - 12) / x;
  for (const x of [1, 2, -3, 7, 10]) near(P(x), 3 / x);
  near(P(-6), -1 / 2); assert.ok(!Number.isFinite(P(4)), 'no value at x = 4');
  assert.match(W.tl1.solution.vi, /= 3\/x \(0,25/); assert.match(W.tl1.solution.vi, /3\/\(−6\) = −1\/2/);
  const x = (30 + 100) / (50 - 40); assert.equal(x, 13); assert.equal(50 * (x - 2), 40 * x + 30); assert.equal(520 / 40 - 550 / 50, 2);
  assert.match(W.tl2.solution.vi, /40 · 13 = 520 \(cây\)/); assert.equal(40 * x, 520);
  const BC = Math.hypot(12, 16), k = 10 / BC; assert.equal(BC, 20); assert.equal(12 * k, 6); assert.equal(16 * k, 8); assert.equal(Math.hypot(6, 8), 10);
  assert.match(W.tl3.solution.vi, /BC = 20 cm/); assert.match(W.tl3.solution.vi, /= 6 \(cm\) và CE = 16 · 1\/2 = 8 \(cm\)/);
});

/* ---------- hình ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const len = (l) => Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
const pts = (p) => p.points.split(' ').map((s) => s.split(',').map(Number));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));

test('8 figures: 400 wide, letters at least 20, nothing off the card, no label on another (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q09', 'q11', 'q13', 'q17', 'q19', 'q20', 'q22', 'tl3']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number);
    assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t ]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
      });
    }
    for (const l of els(f.svg, 'line')) for (const [x, y] of [[l.x1, l.y1], [l.x2, l.y2]]) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line');
  }
});

test('no figure or description shows the answer', () => {
  for (const [id, no] of Object.entries({ q13: ['30', '1/5'], q17: ['15', '1,5'], q19: ['150', '210', '60'], q20: ['3 m', '10 m'], q22: ['216', '24'], tl3: ['20', '6 cm', '8 cm'] })) {
    const f = FIGS[id], t = [...f.svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]);
    for (const n of no) {
      assert.ok(!t.includes(n) && !t.includes(n + ' m') && !t.includes(n + ' cm'), id + ' ' + n);
      const re = new RegExp('(^|[^\\d,.])' + n.replace('/', '\\/') + '(?![\\d,.]*\\d)');
      if (id !== 'tl3' || n === '20') assert.doesNotMatch(f.alt.vi, re, id);
    }
  }
  assert.doesNotMatch(FIGS.q09.alt.vi + FIGS.q09.alt.en, /nhanh|fast|steep|dốc/);
  assert.doesNotMatch(FIGS.q11.alt.vi + FIGS.q11.alt.en, /hệ số góc|slope|2\/3/);
});

test('q09 and q11: the graphs pass through the stated points; the readings give the answers', () => {
  const g = els(FIGS.q09.svg, 'line', 'graph'); assert.equal(g.length, 4);
  const ox = +g[0].x1, oy = +g[0].y1, ux = (g[3].x2 - ox) / 8, uy = (oy - g[0].y2) / 50;
  const P = [[ox, oy], ...g.map((l) => [+l.x2, +l.y2])].map(([x, y]) => [Math.round((x - ox) / ux * 100) / 100, Math.round((oy - y) / uy * 100) / 100]);
  assert.deepEqual(P, [[0, 0], [2, 50], [4, 50], [5, 20], [8, 0]]);
  for (const n of ['0', '10', '20', '50']) assert.ok(FIGS.q09.svg.includes('>' + n + '</text>'));
  const rate = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0])), i = rate.indexOf(Math.min(...rate));
  assert.equal(right('q09'), `Từ phút ${P[i][0]} đến phút ${P[i + 1][0]}`);

  const [d] = els(FIGS.q11.svg, 'line', 'graph'), [A, B] = els(FIGS.q11.svg, 'circle'), u = (A.cy - B.cy) / -2;
  near((B.cx - A.cx) / u, 3, 1e-6, 'B(3; 0), A(0; 2)');
  const a = -(d.y2 - d.y1) / (d.x2 - d.x1); near(a, -2 / 3, 1e-3);
  near(+d.y1 + (A.cx - d.x1) * -a, +A.cy, 0.05, 'd passes through A'); near(+d.y1 + (B.cx - d.x1) * -a, +B.cy, 0.05, 'd passes through B');
  for (const o of Q.q11.options) {
    const f = (x) => value(o.text.vi.replace('y = ', ''), x), slope = f(1) - f(0);
    assert.equal(Math.abs(slope + 2 / 3) < 1e-9 && Math.abs(f(0) - 2) > 1e-9, o.correct === true, o.text.vi);
  }
});

test('q17, q19, q20: triangles, park and roof are drawn to scale', () => {
  const [t, v] = els(FIGS.q17.svg, 'polygon', 'tri').map(pts), k = dist(t[0], t[1]) / 6;
  near(dist(t[1], t[2]) / k, 10, 0.02); near(dist(t[2], t[0]) / k, 7, 0.02);
  near(dist(v[0], v[1]) / k, 9, 0.02); near(dist(v[1], v[2]) / k, 15, 0.02); near(dist(v[2], v[0]) / k, 10.5, 0.02);
  const r = els(FIGS.q19.svg, 'line', 'round').map(len), [s] = els(FIGS.q19.svg, 'line', 'short').map(len);
  near(r[0] / r[1], 120 / 90, 1e-6); near(s / r[0], 150 / 120, 1e-6);
  const [slope] = els(FIGS.q20.svg, 'line', 'slope'), post = els(FIGS.q20.svg, 'line', 'post'), m = (post[0].x1 - slope.x1) / 4;
  near((post[1].x1 - post[0].x1) / m, 6, 1e-6); near(len(post[0]) / m, 1.2, 1e-6); near(len(post[1]) / m, 3, 1e-6);
  near((slope.y1 - slope.y2) / (slope.x2 - slope.x1), len(post[0]) / (4 * m), 1e-6, 'C lies on OD');
});

test('q22, tl3: pyramid and right triangle are drawn as stated', () => {
  const [b] = els(FIGS.q22.svg, 'line', 'base'), [s] = els(FIGS.q22.svg, 'line', 'slant');
  near(+s.x2, (+b.x1 + +b.x2) / 2, 0.01, 'M is the midpoint of AB'); near(len(s) / len(b), 9 / 12, 0.03, 'slant height to scale');
  assert.equal(els(FIGS.q22.svg.match(/<g class="hidden-edges">.*?<\/g>/)[0], 'line').filter((l) => l['stroke-dasharray']).length, 3);
  const [T] = els(FIGS.tl3.svg, 'polygon', 'tri').map(pts), [de] = els(FIGS.tl3.svg, 'line', 'de'), [A, B, C] = T, k = dist(A, B) / 12, D = [+de.x1, +de.y1], F = [+de.x2, +de.y2];
  near(dist(A, C) / k, 16, 0.01); near(dist(D, C) / k, 10, 0.01); near(dist(D, F) / k, 6, 0.01); near(dist(C, F) / k, 8, 0.01); near(dist(B, F) / k, 12, 0.01, 'E lies on BC');
  near((A[0] - B[0]) * (A[0] - C[0]) + (A[1] - B[1]) * (A[1] - C[1]), 0, 1e-6); assert.equal(els(FIGS.tl3.svg, 'polyline', 'right-angle').length, 2);
});
