/* Đề "Thi thử tháng 1 · Toán 8" (exams/toan8-t1.js), Chương VI: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-01-15T20:00:00' });
run('exams/toan8-t1.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-t1'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm8-fa-cond': 'q01 q02 q03', 'm8-fa-equal': 'q06 q07 q08 q09', 'm8-fa-apply': 'q04 q05 q10 q11 q12',
  'm8-fo-addsub': 'q13 q14 q15 q16', 'm8-fo-muldiv': 'q18 q19 q20', 'm8-fo-apply': 'q17 q21 q22',
};
const LESSON_OF = { fa: 'm8-fractions-alg', fo: 'm8-fractions-alg-ops' };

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
const XS = [1, 2.5, 5, -2, 11, 0.5, -7.5];
const same = (g, h) => XS.every((x) => { const a = g(x), b = h(x); return Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(a)); });
/** Chỉ phương án đúng bằng biểu thức gốc; mỗi phương án sai đúng bằng một lỗi đã tính lại; mọi phương án khác nhau. */
function expr(id, original, mistakes, strip) {
  const fn = (t) => (x) => value(strip ? t.replace(strip, '') : t, x);
  for (const lang of ['vi', 'en']) for (const o of Q[id].options) assert.equal(same(original, fn(o.text[lang])), o.correct === true, id + ' ' + o.text[lang]);
  assert.equal(mistakes.length, wrongs(id).length, id);
  for (const t of wrongs(id)) assert.equal(mistakes.filter((m) => same(m, fn(t))).length, 1, id + ' mistake ' + t);
  const o = texts(id); o.forEach((a, i) => o.slice(i + 1).forEach((b) => assert.ok(!same(fn(a), fn(b)), id + ` ${a} = ${b}`)));
}

/* ---------- khung ---------- */
test('toan8-t1: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan8', 8, 1, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 7, 5, 5]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2026-12-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-01-01T00:00:00')), 'new');
});

test('every skill of the two lessons is asked; every question opens the lesson of its skill', () => {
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

/* ---------- Phần 1 ---------- */
test('q01–q03: denominator 1; where a fraction is defined', () => {
  assert.equal(right('q01'), 'Số 1');
  for (const x of XS) near((4 * x - 9) / 1, 4 * x - 9);
  const den = (x) => (x + 6) * (2 * x - 1);
  for (const o of Q.q02.options) {
    const nums = [...o.text.vi.matchAll(/x ≠ ([−\d/]+)/g)].map((m) => value(m[1])).sort((a, b) => a - b);
    assert.equal(nums.length === 2 && nums.every((n) => Math.abs(den(n)) < 1e-9), o.correct === true, o.text.vi);
  }
  for (const o of Q.q03.options) assert.equal(+o.text.vi.match(/x = (\d+)/)[1] - 3 === 0, o.correct === true, o.text.vi);
  assert.equal(60 / (63 - 3), 1);   // phương án "mỗi bạn chỉ được một chiếc" nói đúng sự việc nhưng phân thức vẫn xác định
});

test('q04–q05: table of values and one value', () => {
  const cells = [...Q.q04.figure.svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.deepEqual(cells, ['x', '−2', '0', '1', '3', 'P', '0', '−2', '5/2']);
  for (const o of Q.q04.options) {
    const g = (x) => value(o.text.vi, x);
    assert.equal(Math.abs(g(-2)) < 1e-9 && g(0) === -2 && !Number.isFinite(g(1)) && g(3) === 2.5, o.correct === true, o.text.vi);
  }
  const v = (5 - (-3) ** 2) / (2 * -3 + 1); near(v, 4 / 5); near(value(right('q05')), v);
  sameSet(wrongs('q05').map((t) => value(t)), [(5 + 9) / -5, -v, (5 - 9) / (2 * 3 + 1)], 'q05');
});

/* ---------- Phần 2 ---------- */
test('q06–q09: equal fractions', () => {
  const [l, r] = right('q06').split(' và '); assert.ok(same((x) => value(l, x), (x) => value(r, x)), 'cross products are equal');
  assert.equal(l, '(x + 2)(x² − 5x)'); assert.equal(r, '(x − 5)(x² + 2x)');
  for (const t of wrongs('q06')) { const [a, b] = t.split(' và '); assert.ok(!same((x) => value(a, x), (x) => value(b, x)), t); }
  expr('q07', (x) => -(x - 6) / (x + 1), [(x) => (-x - 6) / (x + 1), (x) => (x + 6) / (x + 1), (x) => (6 - x) / (-(x + 1))]);
  expr('q08', (x) => 3 * (2 * x * x + 10 * x) / x, [(x) => 2 * x + 10, (x) => 3 * 2 * x + 10, (x) => 3 * (2 * x * x + 10 * x)], 'A = ');
  const long = (x) => (2 * x + 6) / (4 * x - 8);
  assert.ok(!same(long, (x) => (x + 3) / (x - 2)), 'Long is wrong'); assert.ok(same(long, (x) => (x + 3) / (2 * x - 4)));
  assert.ok(same((x) => (2 * x + 6) / 2, (x) => x + 3) && same((x) => (4 * x - 8) / 4, (x) => x - 2), 'divided by 2 and by 4');
  assert.match(right('q09'), /hai số khác nhau/);
});

test('q10–q12: simplifying and common denominators', () => {
  expr('q10', (x) => (3 * x * x - 27 * x) / (81 - x * x), [(x) => 3 * x / (x + 9), (x) => 3 * x / (9 - x), (x) => -3 / (x + 9)]);
  expr('q11', (x) => ((2 * x) ** 2 - 36) / (x + 3), [(x) => 4 * (x + 3), (x) => 2 * x - 6, (x) => (x * x - 9) / (x + 3)]);
  // q12: bậc theo (x − 3) và hệ số: chia hết cho cả 4(x − 3) và (x − 3)², gọn nhất
  const parts = texts('q12').map((t) => { const m = t.match(/^(4?)\(x − 3\)([²³]?)$/); return { k: +(m[1] || 1), p: { '': 1, '²': 2, '³': 3 }[m[2]], t }; });
  const ok = parts.filter((d) => d.k % 4 === 0 && d.p >= 2); assert.equal(ok.length, 2);
  assert.equal(ok.sort((a, b) => a.p - b.p)[0].t, right('q12'));
  assert.ok(same((x) => 4 * x - 12, (x) => 4 * (x - 3)) && same((x) => x * x - 6 * x + 9, (x) => (x - 3) ** 2));
});

/* ---------- Phần 3 ---------- */
test('q13–q17: adding and subtracting', () => {
  expr('q13', (x) => 7 * x / (x - 4) + 28 / (4 - x), [(x) => (7 * x + 28) / (x - 4), (x) => 7 * x - 28, (x) => (28 - 7 * x) / (x - 4)]);
  expr('q14', (x) => 7 / (6 * x) - 5 / (4 * x * x), [(x) => (14 * x - 5) / (12 * x * x), (x) => (7 - 5) / (12 * x * x), (x) => (7 - 5) / (6 * x - 4 * x * x)]);
  const t = (x) => (5 * x - 1) / (x + 3) - (2 * x - 7) / (x + 3);
  assert.ok(!same(t, (x) => (3 * x - 8) / (x + 3)), 'Trang is wrong'); assert.ok(same(t, (x) => (3 * x + 6) / (x + 3))); assert.match(right('q15'), /dấu số 7/);
  assert.match(Q.q15.explain.vi, /\(3x \+ 6\)\/\(x \+ 3\)/);
  const A = (x) => 6 / (x + 7), B = (x) => x / (x - 2);
  expr('q16', (x) => A(x) - (A(x) - B(x)), [(x) => A(x) - A(x) - B(x), (x) => A(x) + A(x) + B(x), () => 0]);
  const plan = (x) => 360 / x, real = (x) => 360 / (x - 2);
  expr('q17', (x) => real(x) - plan(x), [real, (x) => plan(x) - real(x), () => 360 / 2]);
  assert.ok(real(10) > plan(10));
});

/* ---------- Phần 4 ---------- */
test('q18–q22: multiplying, dividing, applying', () => {
  expr('q18', (x) => 9 * x * x / (x * x - 16) * (x + 4) / (6 * x), [(x) => 3 * x / (2 * (x + 4)), (x) => 3 * x / (2 * x - 4), (x) => 3 * x * x / (2 * (x - 4))]);
  const a = (x) => (x - 6) / (x * x), b = (x) => (6 - x) / (5 * x);
  expr('q19', (x) => a(x) / b(x), [(x) => -a(x) / b(x), (x) => b(x) / a(x), (x) => a(x) * b(x)]);
  const p = (x) => 8 / x, r = (x) => (x + 1) / x, s = (x) => (x + 1) / 2;
  assert.ok(same((x) => p(x) / r(x) * s(x), () => 4)); assert.ok(same((x) => p(x) / (r(x) * s(x)), (x) => 16 / (x + 1) ** 2), 'Quân multiplied first');
  assert.ok(same((x) => r(x) * s(x), (x) => (x + 1) ** 2 / (2 * x)), 'the product itself is right'); assert.match(right('q20'), /phép nhân trước phép chia/);
  const h = (x) => (x * x - 9) / 2;
  expr('q21', (x) => (1 / (x - 3) - 1 / (x + 3)) * h(x), [(x) => (x + 3 - x - 3) / 2, (x) => (1 / (x - 3) + 1 / (x + 3)) * h(x), () => 6]);
  const avg = (d) => 2 * d / (d / 12 + d / 8); for (const d of [1, 3, 7.2]) near(avg(d), 9.6);
  const km = (o) => { const m = o.text.vi.match(/Có, ([\d,]+) km/); return m ? +m[1].replace(',', '.') : null; };
  for (const o of Q.q22.options) assert.equal(km(o) !== null && Math.abs(km(o) - 9.6) < 1e-9, o.correct === true, o.text.vi);
  sameSet(wrongs('q22').map((t) => km({ text: { vi: t } })).filter((v) => v !== null), [(12 + 8) / 2, 1 / (1 / 12 + 1 / 8)], 'q22');
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const P = (x) => ((x + 4) / (x - 4) - (x - 4) / (x + 4)) / (8 * x / (x * x - 4 * x));
  for (const x of XS) near(P(x), 2 * x / (x + 4), 1e-9);
  near(P(6), 6 / 5); assert.match(W.tl1.solution.vi, /= 2x\/\(x \+ 4\) \(0,25/); assert.match(W.tl1.solution.vi, /12\/10 = 6\/5/);
  const ints = []; for (let x = -200; x <= 200; x++) if (![0, 4, -4].includes(x) && (2 * x) % (x + 4) === 0) ints.push(x);
  assert.deepEqual(ints, [-12, -8, -6, -5, -3, -2]);
  assert.ok(W.tl1.solution.vi.includes('{' + ints.join('; ').replace(/-/g, '−') + '}'));
  const T = (x) => 24 / x + 60 / (x + 20); for (const x of [20, 40, 55]) near(T(x), (84 * x + 480) / (x * (x + 20)));
  near(T(40), 1.6); near(84 * 40 + 480, 3840); near(40 * 60, 2400);
  const min = 4 * 60 + 30 + Math.round(T(40) * 60); assert.deepEqual([Math.floor(min / 60), min % 60], [6, 6]);
  assert.match(W.tl2.solution.vi, /= 6 giờ 6 phút/); assert.match(W.tl2.solution.en, /= 6:06/);
});

/* ---------- hình ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const len = (l) => Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));

test('4 figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q04', 'q11', 'q22', 'tl2']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    const lines = els(f.svg, 'line');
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
        for (const l of lines) for (let k = 0; k <= 60; k++) {
          const x = +l.x1 + (l.x2 - l.x1) * k / 60, y = +l.y1 + (l.y2 - l.y1) * k / 60;
          assert.ok(!(x > b.l && x < b.r && y > b.top && y < b.bot), id + ` line on "${b.t}"`);
        }
      });
    }
    for (const l of lines) for (const [x, y] of [[l.x1, l.y1], [l.x2, l.y2]]) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line');
  }
});

test('q11, q22, tl2 are drawn as stated; no figure or description shows the answer', () => {
  const p = els(FIGS.q11.svg, 'polygon', 'rest')[0].points.split(' ').map((s) => s.split(',').map(Number)), cut = els(FIGS.q11.svg, 'line', 'cut').map(len);
  const side = p[4][0] - p[5][0]; assert.equal(side, p[5][1] - p[0][1], 'the card is a square'); assert.equal(cut[0], cut[1], 'the cut is a square');
  assert.ok(side / cut[0] * 6 / 2 > 3, 'drawn with x > 3'); assert.equal(p[2][1] - p[1][1], cut[1]); assert.equal(p[3][0] - p[2][0], cut[0]);
  const [go] = els(FIGS.q22.svg, 'line', 'go'), [back] = els(FIGS.q22.svg, 'line', 'back');
  assert.ok(+go.x2 > +go.x1 && +back.x2 < +back.x1); assert.equal(len(go), len(back));
  near(len(els(FIGS.tl2.svg, 'line', 'village')[0]) / len(els(FIGS.tl2.svg, 'line', 'highway')[0]), 24 / 60, 1e-6);
  const shown = (id) => FIGS[id].svg.replace(/<svg[^>]*>|="[^"]*"/g, '') + FIGS[id].alt.vi + FIGS[id].alt.en;
  assert.doesNotMatch(shown('q11'), /4x|12/); assert.doesNotMatch(shown('q22'), /9[,.]6|\b10\b/); assert.doesNotMatch(shown('tl2'), /84|480|1[,.]6/);
  assert.doesNotMatch(shown('q04'), /x \+ 2|x − 1|không xác định|undefined/);
});
