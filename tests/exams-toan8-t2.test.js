/* Đề "Thi thử tháng 2 · Toán 8" (exams/toan8-t2.js), Chương VII: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-02-15T20:00:00' });
run('exams/toan8-t2.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-t2'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm8-le-form': 'q01 q02', 'm8-le-solve': 'q03 q04', 'm8-le-apply': 'q05',
  'm8-wp-setup': 'q06 q07', 'm8-wp-solve': 'q08 q09', 'm8-wp-check': 'q10',
  'm8-fg-func': 'q11 q12', 'm8-fg-coords': 'q13', 'm8-fg-apply': 'q14',
  'm8-lf-form': 'q15', 'm8-lf-graph': 'q16 q18', 'm8-lf-apply': 'q17',
  'm8-sl-calc': 'q19', 'm8-sl-lines': 'q20 q21', 'm8-sl-apply': 'q22',
};
const LESSON_OF = { le: 'm8-linear-eq', wp: 'm8-word-problems', fg: 'm8-functions-graphs', lf: 'm8-linear-function', sl: 'm8-slope' };

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Giá trị của một biểu thức viết như trong đề: "(x + 2)/x", "12/(x + 7) + x/(x − 2)", "−(x − 6)²/(5x³)". */
function value(text, x) {
  const s = text.replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\[/g, '(').replace(/\]/g, ')')
    .replace(/²/g, '**2').replace(/³/g, '**3').replace(/(\d|x|\))\s*(?=x|\()/g, '$1*').replace(/^-/, '-1*').replace(/\(-x/g, '(-1*x');
  // (a)/(bx) trong đề luôn có ngoặc quanh tử và mẫu nhiều nhân tử, nên thứ tự tính của JS trùng với đề
  assert.match(s, /^[\dx.()+\-*/ ]+$/, text);
  return Function('x', 'return ' + s)(x);
}
/** Hai tập số trùng nhau (không kể thứ tự). */
function sameSet(got, want, id) {
  const up = (a) => [...a].sort((x, y) => x - y); got = up(got); want = up(want);
  assert.equal(got.length, want.length, id); got.forEach((v, i) => near(v, want[i], 1e-9, id));
}
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
const wrongs = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const num = (t) => value(t.replace(/^x = /, '').replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/ (m|nghìn đồng|thời điểm)$/, ''));
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  sameSet(wrongs(id).map(num), mistakes, id);
  for (const t of wrongs(id)) assert.ok(Math.abs(num(t) - answer) > 1e-6, id + ' ' + t);
}
const line = (t) => (x) => value(t.replace('y = ', ''), x);
const point = (t) => t.slice(1, -1).split(/[;,] /).map((v) => value(v));

/* ---------- khung ---------- */
test('toan8-t2: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan8', 8, 2, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 5, 4, 8]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-01-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-02-01T00:00:00')), 'new');
});

test('every skill of the five lessons is asked; every question opens the lesson of its skill', () => {
  const real = KL.today.SKILLS.filter((s) => Object.values(LESSON_OF).includes(s.lesson)).map((s) => s.id).sort();
  assert.deepEqual(Object.keys(TAGS).sort(), [...real]);
  const seen = Object.entries(TAGS).flatMap(([s, ids]) => ids.split(' ').map((id) => [id, s]));
  assert.deepEqual(seen.map((x) => x[0]).sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [id, s] of seen) assert.equal(Q[id].review, LESSON_OF[s.split('-')[1]], id);
  for (const w of E.written) assert.ok(Object.values(LESSON_OF).includes(w.review), w.id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test('answers are balanced; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) { assert.equal(it.question.options.length, 4, it.key); at[it.question.options.findIndex((o) => o.correct)]++; }
  assert.deepEqual(at, [6, 6, 5, 5]);
  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const it of ITEMS) {
      const len = (o) => o.text[lang].length, c = len(it.question.options.find((o) => o.correct)), others = it.question.options.filter((o) => !o.correct).map(len);
      if (c > Math.max(...others)) longest++;
      if (c < Math.min(...others)) shortest++;
      assert.equal(new Set(texts(it.key, lang)).size, 4, it.key + ' options differ');
    }
    assert.ok(longest <= 7, lang + ' only longest: ' + longest); assert.ok(shortest <= 7, lang + ' only shortest: ' + shortest);
  }
});

test('feedback on a wrong option never gives the answer; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang];
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 15, it.key);
      if (!o.correct) assert.ok(!o.feedback[lang].includes(ans), it.key + ' ' + lang + ' gives away ' + ans);
      assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct|Sai rồi)/, it.key);
    }
  }
  const all = JSON.stringify(E), en = [], vi = [];
  assert.doesNotMatch(all, /lũy|học kì/);
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (k === 'en' && typeof x[k] === 'string') en.push(x[k]); else if (k === 'vi' && typeof x[k] === 'string') vi.push(x[k]); else walk(x[k]); } })(JSON.parse(all));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  for (const s of vi) assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s);
});

/* ---------- hình ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const len = (l) => Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
/** Đổi điểm trong hình thành toạ độ, gốc O và đơn vị u; kiểm hai trục thật sự đi qua O và số ghi đúng vạch. */
function grid(svg, O, u) {
  const axes = els(svg, 'line').filter((l) => l['stroke-width'] === '2');
  assert.ok(axes.some((l) => +l.y1 === O[1] && +l.y2 === O[1]) && axes.some((l) => +l.x1 === O[0] && +l.x2 === O[0]), 'axes through O');
  for (const [, x, y, t] of svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*font-weight="500"[^>]*>(−?\d+)</g)) {
    const n = +t.replace('−', '-'); assert.ok(Math.abs((x - O[0]) / u - n) < 0.2 || Math.abs((O[1] - y + 7) / u - n) < 0.2, 'tick ' + t);
  }
  return { O, u, P: (c) => [Math.round((c.cx - O[0]) / u * 1000) / 1000, Math.round((O[1] - c.cy) / u * 1000) / 1000] };
}
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));

test('4 figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a graph (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q06', 'q13', 'q14', 'q19']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    const lines = els(f.svg, 'line'), drawn = els(f.svg, 'line', 'graph');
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
        for (const l of drawn) for (let k = 0; k <= 60; k++) {
          const x = +l.x1 + (l.x2 - l.x1) * k / 60, y = +l.y1 + (l.y2 - l.y1) * k / 60;
          assert.ok(!(x > b.l && x < b.r && y > b.top && y < b.bot), id + ` line on "${b.t}"`);
        }
      });
    }
    for (const l of lines) for (const [x, y] of [[l.x1, l.y1], [l.x2, l.y2]]) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line');
  }
});

/* ---------- Phương trình ---------- */
test('q01–q05: linear equations', () => {
  numbers('q01', -1 / 2, [9, 1 / 2, -2]); for (const x of [0, 3, -4]) near(9 - x / 2, value(right('q01')) * x + 9);
  for (const x of [-3, 0, 1, 2, 7.5]) near(3 * (x - 2), 3 * x - 6); assert.equal(right('q02'), 'Vô số nghiệm');
  const L = (x) => 2 * x / 3 + 1, R = (x) => (x - 3) / 2;
  numbers('q03', -15, [-9 - 1, -3 - 6, -9 + 6]);   // 4x + 1 = 3x − 9; 4x + 6 = 3x − 3; 6 chuyển vế không đổi dấu
  for (const o of Q.q03.options) assert.equal(Math.abs(L(num(o.text.vi)) - R(num(o.text.vi))) < 1e-9, o.correct === true, o.text.vi);
  assert.notEqual(3 * (1 + 2), 5 * 1); assert.equal(3 * (3 + 2), 5 * 3); assert.equal(3 * 1 + 2, 5 * 1, 'the later steps are right'); assert.match(right('q04'), /Quên nhân 3 với số 2/);
  numbers('q05', (26 - 17) / 0.6 * 100, [(26 - 17) / 0.6, (26 - 17) * 0.6 * 100, (26 - 17) * 100]);
});

test('q06–q10: word problems', () => {
  for (const x of [1, 4, 9]) for (const o of Q.q06.options) assert.equal(Math.abs(value(o.text.vi, x) - 16 * (12 - x)) < 1e-9, o.correct === true, o.text.vi);
  const cells = [...Q.q06.figure.svg.matchAll(/<text(?![^>]*class="en)[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.deepEqual(cells, ['Loại xe', 'Số xe', 'Số khách', '7 khách', 'x', '7x', '16 khách', '?']);
  const fits = []; for (let x = 0; x <= 60; x++) if (x > 40 - x && 40 - x >= 1) fits.push(x);
  for (const lang of ['vi', 'en']) for (const o of Q.q07.options) {
    const t = o.text[lang], m = t.match(/(\d+) < x < (\d+)/), lo = m ? +m[1] : +t.match(/x > (\d+)/)[1], hi = m ? +m[2] : Infinity, got = [];
    for (let x = 0; x <= 60; x++) if (x > lo && x < hi) got.push(x);
    assert.equal(got.join() === fits.join(), o.correct === true, t);
  }
  const x = (45 + 10) / (45 - 40); assert.equal(x, 11); assert.equal(40 * x + 10, 450); assert.equal(450 / 45, x - 1);
  for (const o of Q.q08.options) { const [l, r] = o.text.vi.split(' = '); assert.equal(value(l, x) === 450 && value(r, x) === 450, o.correct === true, o.text.vi); }
  numbers('q09', 440 / (1 - 0.12), [440 * 1.12, 440 * 0.88, 440 + 12]);
  const y = (40 - 5 * 12) / 4; assert.equal(y, -5); assert.equal(40 + y, 5 * (12 + y)); assert.notEqual(40 + 5, 5 * (12 + 5));
  for (let t = 0; t <= 80; t++) assert.notEqual(40 + t, 5 * (12 + t)); assert.match(right('q10'), /không có năm nào/);
});

/* ---------- Hàm số ---------- */
test('q11–q14: functions and graphs', () => {
  assert.equal(2 * (5 + 1), 2 * (4 + 2)); assert.equal((-3) ** 2, 3 ** 2);   // cùng chu vi khác chiều dài; hai số cùng bình phương
  assert.match(right('q11'), /cạnh hình vuông/);
  numbers('q12', 2 * (-2) ** 2 - 3 * -2, [8 - 6, -8 + 6, (2 * -2) ** 2 + 6]);
  const { P } = grid(Q.q13.figure.svg, [200, 126], 34), T = P(els(Q.q13.figure.svg, 'circle')[0]);
  for (const lang of ['vi', 'en']) for (const o of Q.q13.options) assert.equal(point(o.text[lang]).join() === T.join(), o.correct === true, o.text[lang]);
  const g = els(Q.q14.figure.svg, 'line', 'graph'), ox = +g[0].x1, ux = (g[2].x2 - ox) / 7, oy = +els(Q.q14.figure.svg, 'line').find((l) => l['stroke-width'] === '2' && l.y1 === l.y2).y1;
  const top = els(Q.q14.figure.svg, 'line').filter((l) => l.stroke === '#e2e8f0' && l.y1 === l.y2).map((l) => +l.y1), uy = (oy - Math.min(...top)) / 100;
  const pts = [[+g[0].x1, +g[0].y1], ...g.map((l) => [+l.x2, +l.y2])].map(([a, b]) => [Math.round((a - ox) / ux), Math.round((oy - b) / uy)]);
  assert.deepEqual(pts, [[0, 90], [3, 30], [4, 80], [7, 50]]);
  const cross = pts.slice(1).filter((p, i) => (p[1] - 60) * (pts[i][1] - 60) < 0).length;
  numbers('q14', cross, [1, 2, pts.length]);
});

test('q15–q18: linear functions', () => {
  for (const lang of ['vi', 'en']) for (const o of Q.q15.options) {
    const v = o.text[lang].split(/[;,] /).map((t) => value(t)), d = v.slice(1).map((y, i) => y - v[i]);
    assert.equal(d.every((k) => k === d[0]) && d[0] !== 0, o.correct === true, o.text[lang]);
  }
  for (const o of Q.q16.options) { const [x, y] = point(o.text.vi); assert.equal(y === 0 && 3 * x + 12 === 0, o.correct === true, o.text.vi); }
  const A = (n) => 300 + 20 * n, B = (n) => 50 * n; assert.equal(A(12), 540); assert.equal(B(12), 600);
  assert.equal(right('q17'), `Gói A, rẻ hơn ${B(12) - A(12)} nghìn đồng`);
  assert.deepEqual([...wrongs('q17')], [`Gói B, rẻ hơn ${A(1) - B(1)} nghìn đồng`, 'Gói B, rẻ hơn 60 nghìn đồng', `Gói A, rẻ hơn ${B(12) - 20 * 12} nghìn đồng`]);
  assert.equal(1 * 0 + 3, 2 * 0 + 3); assert.notEqual(1 * 1 + 3, 2 * 1 + 3); assert.match(right('q18'), /Một điểm khác/);   // b = 3 chưa đủ, thêm một điểm thì a xác định
});

test('q19–q22: slope', () => {
  const svg = Q.q19.figure.svg, { P, O, u } = grid(svg, [238, 166], 38), [A, B] = els(svg, 'circle').map(P), [d] = els(svg, 'line', 'graph');
  assert.deepEqual([A, B], [[-4, -1], [-1, 1]]); const a = (B[1] - A[1]) / (B[0] - A[0]); near(a, 2 / 3);
  for (const [x, y] of [[+d.x1, +d.y1], [+d.x2, +d.y2]]) near((O[1] - y) / u, A[1] + a * ((x - O[0]) / u - A[0]), 1e-3, 'd passes through A and B');
  const at = (k) => B[1] + k * (5 - B[0]);
  for (const o of Q.q19.options) { const [x, y] = point(o.text.vi); assert.equal(x, 5); assert.equal(Math.abs(y - at(a)) < 1e-9, o.correct === true, o.text.vi); }
  sameSet(wrongs('q19').map((t) => point(t)[1]), [at(1 / a), at(1), at(-a)], 'q19');
  assert.equal(-7 + 4, -3); assert.equal(right('q20'), 'Trùng nhau');
  for (const o of Q.q21.options) { const g = line(o.text.vi); assert.equal(g(-1) === 6 && g(1) - g(0) === -4 && g(0) !== 3, o.correct === true, o.text.vi); }
  sameSet(wrongs('q21').map((t) => line(t)(0)), [6, 6 + 4, 6 + 4], 'q21'); assert.equal(line('y = 4x + 10')(-1), 6);
  const pa = line('y = 3x + 20'), pb = line('y = 5x + 12'); assert.ok(pb(1) - pb(0) > pa(1) - pa(0) && pb(0) < pa(0) && pb(10) > pa(10)); assert.match(right('q22'), /Cây B lớn nhanh hơn, dù lúc đầu nó thấp hơn/);
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const diff = (x) => (x + 5) * (3 * x - 7) - x * 3 * x; for (const x of [3, 8, 12]) near(diff(x), 8 * x - 35);
  const x = (45 + 35) / 8; assert.equal(x, 10); assert.equal(diff(x), 45); assert.ok(x > 7 / 3); assert.equal(15 * 23, 10 * 30 + 45);
  assert.match(W.tl1.solution.vi, /rộng 10 m, dài 30 m/);
  const a = (2 - 4) / -1; assert.equal(a, 2); const d = (t) => a * t + 4; assert.equal(d(-1), 2); assert.equal(d(0), 4); assert.equal(d(-2), 0);
  const b = 0 - a * 3; assert.equal(b, -6); assert.match(W.tl2.solution.vi, /P\(0; 4\).*Q\(−2; 0\)/); assert.match(W.tl2.solution.vi, /là y = 2x − 6/);
});

test('no figure or description shows the answer', () => {
  const shown = (id) => FIGS[id].svg.replace(/<svg[^>]*>|="[^"]*"/g, '') + ' ' + FIGS[id].alt.vi + ' ' + FIGS[id].alt.en;
  assert.doesNotMatch(shown('q06'), /12|−/);
  assert.doesNotMatch(FIGS.q13.alt.vi + FIGS.q13.alt.en, /[−\d]/);
  assert.doesNotMatch(FIGS.q14.alt.vi + FIGS.q14.alt.en, /60|thời điểm|moment/);
  assert.doesNotMatch(FIGS.q19.alt.vi + FIGS.q19.alt.en, /5|2\/3|hệ số góc|slope/);
});
