/* Đề "Ôn giữa học kỳ 2 · Toán 8" (exams/toan8-ghk2.js), Chương VI–VII: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-03-15T20:00:00' });
run('exams/toan8-ghk2.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-ghk2'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js); 21 kĩ năng, 20 câu: m8-fo-apply do tl1 kiểm tra. */
const TAGS = {
  'm8-fa-cond': 'q01', 'm8-fa-equal': 'q02', 'm8-fa-apply': 'q03', 'm8-fo-addsub': 'q04', 'm8-fo-muldiv': 'q05',
  'm8-le-form': 'q06', 'm8-le-solve': 'q07', 'm8-le-apply': 'q08', 'm8-wp-setup': 'q09', 'm8-wp-solve': 'q10', 'm8-wp-check': 'q11',
  'm8-fg-func': 'q12', 'm8-fg-coords': 'q13', 'm8-fg-apply': 'q14', 'm8-lf-form': 'q15', 'm8-lf-graph': 'q16', 'm8-lf-apply': 'q17',
  'm8-sl-calc': 'q18', 'm8-sl-lines': 'q19', 'm8-sl-apply': 'q20',
};
const WRITTEN = { 'm8-fo-apply': 'tl1' };
const LESSONS = ['m8-fractions-alg', 'm8-fractions-alg-ops', 'm8-linear-eq', 'm8-word-problems', 'm8-functions-graphs', 'm8-linear-function', 'm8-slope'];

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Giá trị của một biểu thức viết như trong đề: "−1/(x + 3)", "(x + 3)³/(x − 1)", "2(x + 6)". */
function value(text, x) {
  const s = text.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/·/g, '*').replace(/:/g, '/').replace(/\[/g, '(').replace(/\]/g, ')')
    .replace(/²/g, '**2').replace(/³/g, '**3').replace(/(\d|x|\))\s*(?=x|\()/g, '$1*').replace(/^-/, '-1*').replace(/\(-x/g, '(-1*x');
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
const num = (t) => value(t.replace(/^(n|m) [=≠] /, '').replace(/ (cm²|kg|g|°C)$/, ''));
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại; bản tiếng Anh cùng các số ấy. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  sameSet(wrongs(id).map(num), mistakes, id);
  for (const t of wrongs(id)) assert.ok(Math.abs(num(t) - answer) > 1e-6, id + ' ' + t);
  assert.deepEqual([...texts(id, 'en')], [...texts(id)].map((t) => t.replace(/(\d),(\d)/g, '$1.$2')), id + ' en');
}
/** Phương án đúng, và chỉ nó, bằng biểu thức `f` tại mọi x thử. */
function equalsOnly(id, f, xs) {
  for (const o of Q[id].options) assert.equal(xs.every((x) => Math.abs(value(o.text.vi.replace('y = ', ''), x) - f(x)) < 1e-9), o.correct === true, id + ' ' + o.text.vi);
  assert.deepEqual([...texts(id, 'en')], [...texts(id)], id + ' en');
}

/* ---------- khung ---------- */
test('toan8-ghk2: mid-semester review, 20 questions in 4 parts, 3 written problems, 60 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan8', 8, 3, 60, 'mid']);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 6, 3, 6]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 20 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1, 1, 1]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
});

test('all 21 skills of the seven lessons are tested: 20 by questions, one by written problem 1', () => {
  const real = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)), lessonOf = Object.fromEntries(real.map((s) => [s.id, s.lesson]));
  assert.equal(real.length, 21);
  assert.deepEqual([...Object.keys(TAGS), ...Object.keys(WRITTEN)].sort(), [...real.map((s) => s.id)].sort());
  assert.deepEqual(Object.values(TAGS).sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [s, id] of Object.entries(TAGS)) assert.equal(Q[id].review, lessonOf[s], id);
  for (const [s, id] of Object.entries(WRITTEN)) assert.equal(W[id].review, lessonOf[s], id);
  assert.deepEqual([W.tl2.review, W.tl3.review], ['m8-word-problems', 'm8-linear-function']);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test('answers are balanced; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) { assert.equal(it.question.options.length, 4, it.key); at[it.question.options.findIndex((o) => o.correct)]++; }
  assert.deepEqual(at, [5, 5, 5, 5]);
  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const it of ITEMS) {
      const len = (o) => o.text[lang].length, c = len(it.question.options.find((o) => o.correct)), others = it.question.options.filter((o) => !o.correct).map(len);
      if (c > Math.max(...others)) longest++;
      if (c < Math.min(...others)) shortest++;
      assert.equal(new Set(texts(it.key, lang)).size, 4, it.key + ' options differ');
    }
    assert.ok(longest <= 6, lang + ' only longest: ' + longest); assert.ok(shortest <= 6, lang + ' only shortest: ' + shortest);
  }
});

test('feedback on a wrong option never gives the answer or claims what the child did; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang];
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 12, it.key);
      if (!o.correct) assert.ok(!o.feedback[lang].includes(ans), it.key + ' ' + lang + ' gives away ' + ans);
      assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct|Sai rồi)|Con đã|You have|You did/, it.key);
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
const ptsOf = (p) => p.points.split(' ').map((a) => a.split(',').map(Number));
const viTexts = (svg) => [...svg.matchAll(/<text(?![^>]*class="en)([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));
/** Đơn vị trên hai trục, đọc từ số ghi ở vạch: x = (X − ox)/ux, y = (oy − Y)/uy. */
const axesOf = (svg) => els(svg, 'line').filter((l) => l['stroke-width'] === '2' && !l['stroke-dasharray'] && l.stroke === '#1e293b');

test('8 figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q03', 'q07', 'q09', 'q12', 'q13', 'q14', 'q17', 'tl3']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    const segs = els(f.svg, 'line').filter((l) => l.stroke !== '#e2e8f0').map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);   // chữ được nằm trên đường lưới mờ
    for (const p of els(f.svg, 'polygon')) ptsOf(p).forEach((P, i, a) => segs.push([P, a[(i + 1) % a.length]]));
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t: ]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
        for (const [P, R] of segs) for (let k = 0; k <= 80; k++) {
          const x = P[0] + (R[0] - P[0]) * k / 80, y = P[1] + (R[1] - P[1]) * k / 80;
          assert.ok(!(x > b.l && x < b.r && y > b.top && y < b.bot), id + ` line on "${b.t}"`);
        }
      });
    }
    for (const P of segs.flat()) assert.ok(P[0] >= 4 && P[0] <= 396 && P[1] >= 4 && P[1] <= h - 4, id + ' line');
  }
});

/* ---------- Phân thức ---------- */
test('q01–q05: algebraic fractions', () => {
  const bad = (t) => { const d = t.split('/')[1], out = []; for (let x = -20; x <= 20; x++) if (value(d, x) === 0) out.push(x); return out.join(); };
  for (const o of Q.q01.options) assert.equal(bad(o.text.vi) === '0,4', o.correct === true, o.text.vi);
  for (const o of Q.q02.options) { const [l, r] = o.text.vi.split(' = '); assert.equal([1, 2, 4, 5, 8].every((x) => Math.abs(value(l, x) - value(r, x)) < 1e-9), o.correct === true, o.text.vi); }
  near(value('(x² + 4)/(x + 2)', 8), 68 / 10); near(value('(x + 5)/(2x + 5)', 8), 13 / 21);
  numbers('q03', 15 / (15 + 135), [15 / 135, 135 / 150, 15 / (135 - 15)]);
  const xs = [0, 2, 5, 7];
  equalsOnly('q04', (x) => (x + 9) / (x * x - 9) - 2 / (x - 3), xs);
  for (const x of xs) { near(value('(x + 7)/(x² − 9)', x), (x + 9 - 2) / (x * x - 9)); near(value('(15 − x)/(x² − 9)', x), (x + 9 - 2 * x + 6) / (x * x - 9)); }
  for (const x of xs) { near(value('(x + 3)²', x), x * x + 6 * x + 9); near((x * x + 6 * x + 9) / (x - 1) / (x + 3), value('(x + 3)/(x − 1)', x)); assert.ok(Math.abs(value('(x + 3)/(x − 1)', x) - value('1/(x − 1)', x)) > 1e-6); }
  assert.match(right('q05'), /Gạch nhiều nhân tử/); assert.match(Q.q05.explain.vi, /Kết quả đúng là \(x \+ 3\)\/\(x − 1\)/);
});

/* ---------- Phương trình ---------- */
test('q06–q11: equations and word problems', () => {
  for (const x of [-5, 0, 5]) assert.equal(0 * x + 5, 5); assert.match(right('q06'), /^Không có nghiệm, và không phải/);
  const t = viTexts(FIGS.q07.svg), left = t.filter((a) => +a.x < 200).map((a) => a.t).sort(), rt = t.filter((a) => +a.x > 200).map((a) => a.t).sort();
  assert.deepEqual([left, rt], [['90 g', 'x', 'x', 'x', 'x'], ['600 g', 'x']]);
  numbers('q07', (600 - 90) / (4 - 1), [(600 + 90) / 3, 510 / 4, 510 / 5]); assert.equal(4 * 170 + 90, 170 + 600);
  numbers('q08', (346 - 331) / 0.6, [15, 15 * 0.6, 2.5]);
  equalsOnly('q09', (x) => 3 + 2 * x + 3, [1, 4, 8]);
  const [px, bed] = ['path', 'bed'].map((c) => ptsOf(els(FIGS.q09.svg, 'polygon', c)[0])), u = (px[1][0] - px[0][0]) / 22; assert.deepEqual([bed[1][0] - bed[0][0], bed[2][1] - bed[1][1], bed[0][0] - px[0][0], bed[0][1] - px[0][1]].map((v) => Math.round(v / u * 100) / 100), [16, 8, 3, 3]);
  const cost = (x) => (3 * 180 + 240 * x) / (3 + x); near(cost(1.5), 200); near(cost(3), 210); near((540 + 240 * 0.25), 200 * 3);
  numbers('q10', 3 * (200 - 180) / (240 - 200), [3, 3 * (240 - 200) / (200 - 180), 0.25]);
  const whole = (s) => Number.isInteger(num(s)); const roots = [...texts('q11')].map((s) => [s.match(/x = ([−\d,]+\d|[−\d]+)/)[1], s.split('với x là ')[1]]);
  assert.deepEqual(roots.map((r) => r[1]), ['số học sinh', 'nhiệt độ (°C)', 'số giờ xe chạy', 'số mét vải']);
  assert.equal(whole(roots[0][0]), false); assert.ok(num(roots[2][0]) > 0 && num(roots[3][0]) > 0); assert.match(right('q11'), /số học sinh/);
});

/* ---------- Hàm số ---------- */
test('q12–q14: functions and graphs', () => {
  const cells = viTexts(FIGS.q12.svg), row = (y) => cells.filter((c) => Math.abs(c.y - y) < 3).sort((a, b) => a.x - b.x).map((c) => c.t), [xs, ys] = [...new Set(cells.map((c) => +c.y))].map(row);
  assert.deepEqual([xs[0], ys[0], xs.length, ys.length], ['x', 'f(x)', 5, 5]); assert.equal(new Set(xs).size, 5);
  assert.deepEqual(xs.filter((_, i) => ys[i] === '−1'), ['1']); assert.equal(right('q12'), 'x = 1'); assert.equal(ys[xs.indexOf('−1')], '2');
  const svg = FIGS.q13.svg, O = [204, 176], k = 38, P = ptsOf(els(svg, 'polygon', 'tri')[0]).map(([x, y]) => [(x - O[0]) / k, (O[1] - y) / k].map((v) => Math.round(v * 100) / 100));
  assert.deepEqual(P, [[-3, -1], [2, -1], [0, 3]]); assert.ok(axesOf(svg).some((l) => +l.x1 === O[0] && +l.x2 === O[0]) && axesOf(svg).some((l) => +l.y1 === O[1] && +l.y2 === O[1]));
  for (const t of viTexts(svg).filter((a) => /^−?\d$/.test(a.t))) { const n = value(t.t); assert.ok(Math.abs((t.x - O[0]) / k - n) < 0.2 || Math.abs((O[1] - t.y + 7) / k - n) < 0.2, 'tick ' + t.t); }
  const [A, B, C] = P, S = Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) / 2;
  numbers('q13', S, [2 * S, 5 * 3 / 2, (3 - 2) * 4 / 2]);
  const g = FIGS.q14.svg, ticks = viTexts(g).filter((a) => /^\d+$/.test(a.t) && a.t !== '0'), hor = ticks.filter((a) => a['text-anchor'] === 'middle'), ver = ticks.filter((a) => a['text-anchor'] === 'end');
  const ux = (hor[3].x - hor[0].x) / 30, ox = hor[0].x - 10 * ux, uy = (ver[0].y - ver[3].y) / 6, oy = +ver[0].y - 7 + 2 * uy;
  const f = Object.fromEntries(['nam', 'ha'].map((c) => { const l = els(g, 'line', c)[0], y1 = (oy - l.y1) / uy, y2 = (oy - l.y2) / uy, x1 = (l.x1 - ox) / ux, x2 = (l.x2 - ox) / ux; near(x1, 0, 1e-6); near(x2, 40, 1e-6); return [c, { a: (y2 - y1) / 40, b: y1 }]; }));
  near(f.nam.a, 0.1, 1e-6); near(f.nam.b, 2, 1e-6); near(f.ha.a, 0.2, 1e-6); near(f.ha.b, 0, 1e-6);
  const x = (f.nam.b - f.ha.b) / (f.ha.a - f.nam.a); near(x, 20, 1e-6); near(f.ha.a * x, 4, 1e-6); assert.equal(right('q14'), 'Sau 20 phút');
});

test('q15–q20: linear functions and slope', () => {
  const y = (x) => (x + 2) ** 2 - x ** 2; for (const x of [-3, 0, 1, 6]) assert.equal(y(x), 4 * x + 4); assert.equal(right('q15'), 'Có, với a = 4 và b = 4'); assert.notEqual(y(1), 4); assert.notEqual(y(1), 2 + 4);
  numbers('q16', (11 - 5) / 3, [-3 * 5 + 11, (5 - 11) / 3, 11 - 5]);
  equalsOnly('q17', (x) => 12 + 2 * (x - 1), [1, 2, 4, 9]);
  const cups = els(FIGS.q17.svg, 'polygon', 'cup').map(ptsOf), k = len(els(FIGS.q17.svg, 'line', 'tall')[0]) / 12; assert.equal(cups.length, 5); near(len(els(FIGS.q17.svg, 'line', 'step')[0]) / k, 2);
  for (const c of cups) near((c[2][1] - c[0][1]) / k, 12); near((cups[1][2][1] - cups[4][0][1]) / k, 12 + 2 * 3);
  const slope = (8 - 2) / (3 - 1); assert.equal(slope, 3); assert.match(right('q18'), /B\(3; 8\)/);
  for (const m of [3, 5]) assert.ok(m > 0 && 2 - m !== 0, 'two rising lines through A cross both axes: the other facts are not enough');
  const need = (5 + 1) / 2; for (const o of Q.q19.options) { const m = num(o.text.vi); assert.equal(m === need && o.text.vi.includes('≠'), o.correct === true, o.text.vi); }
  sameSet(wrongs('q19').map(num), [need, (5 - 1) / 2, 1 / 2], 'q19'); assert.equal(2 * need - 1, 5); assert.notEqual(4, -2);
  assert.equal(value('50x + 2 400', 0), 2400); assert.equal(value('50x + 2 400', 1) - 2400, 50); assert.match(right('q20'), /chưa chở hàng/);
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const P = (x) => (1 / (x - 1) + 2 / (x * x - 1)) * (x * x - x) / (x + 3); for (const x of [2, 4, 7, -5]) near(P(x), x / (x + 1)); near(P(4), 4 / 5);
  const x3 = 3 / (2 - 3); assert.equal(x3, -3); near(x3 / (x3 + 1), 3 / 2); assert.ok(!Number.isFinite(P(-3)), 'x = −3 is excluded');
  assert.match(W.tl1.solution.vi, /= x\/\(x \+ 1\) \(0,25/); assert.match(W.tl1.solution.vi, /= 4\/5/); assert.match(W.tl1.solution.vi, /không có giá trị nào của x/);
  const s = (4 / 60) / (1 / 12 - 1 / 15); near(s, 4); near(s / 12 * 60, 20); near(s / 15 * 60, 16); assert.match(W.tl2.solution.vi, /quãng đường dài 4 km/);
  const g = FIGS.tl3.svg, [A, B] = els(g, 'circle'), l = els(g, 'line', 'graph')[0], X = 66, Y = 232, at = (c) => [(c.cx - X) / 40, (Y - c.cy) / 2]; assert.deepEqual([at(A), at(B)], [[0, 25], [4, 65]]);
  near((l.y1 - l.y2) / 2 / ((l.x2 - l.x1) / 40), 10); near((Y - l.y1) / 2, 25); assert.ok(axesOf(g).some((q) => +q.y1 === Y && +q.y2 === Y));
  const a = (65 - 25) / 4; assert.equal(a, 10); assert.equal(a * 6 + 25, 85); assert.equal((100 - 25) / a, 7.5); assert.match(W.tl3.solution.vi, /85 °C[^]*Đun 7,5 phút/);
});

test('no figure or description shows the answer', () => {
  const shown = (id) => [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' ') + ' ' + FIGS[id].alt.vi + ' ' + FIGS[id].alt.en;
  assert.doesNotMatch(shown('q03'), /135|150|1\/10/); assert.doesNotMatch(shown('q07'), /170/); assert.doesNotMatch(shown('q09'), /2x \+|6/);
  assert.doesNotMatch(FIGS.q13.alt.vi + FIGS.q13.alt.en, /\d/); assert.doesNotMatch(FIGS.q14.alt.vi + FIGS.q14.alt.en, /20|phút 2|4 km/); assert.doesNotMatch(shown('q17'), /10|2x/); assert.doesNotMatch(shown('tl3'), /7,5|7\.5|85|10x/);
});
