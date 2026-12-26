/* Đề "Thi thử tháng 1 · Toán 9" (exams/toan9-t1.js), Chương VI (Bài 18–19): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-t1', MONTH = 1;
const { KL, run } = load({ lessons: true, exams: [], now: '2027-0' + MONTH + '-15T20:00:00' });
run('exams/' + ID + '.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm9-pb-values': 'q01 q02 q03 q04 q05',
  'm9-pb-graph': 'q06 q07 q08 q09 q10 q11',
  'm9-qd-disc': 'q12 q13 q14 q15 q16 q17',
  'm9-qd-apply': 'q18 q19 q20 q21 q22'
};
const LESSONS = ['m9-parabola', 'm9-quadratic'];
const FIG_IDS = 'q02 q04 q06 q08 q09 q16 q20 tl2'.split(' ');

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Số đầu tiên trong một phương án: "m = −18" -> −18; "7/36" -> 7/36; "12√2" -> 12√2; "37,5%" -> 37.5. */
function num(text) {
  const m = text.replace(/−/g, '-').match(/(-?\d+(?:[.,]\d+)?)(?:\/(\d+))?(?:√(\d+))?/); assert.ok(m, 'number in ' + text);
  return +m[1].replace(',', '.') / (m[2] ? +m[2] : 1) * (m[3] ? Math.sqrt(+m[3]) : 1);
}
const allNums = (text) => [...text.replace(/−/g, '-').matchAll(/(-?\d+(?:[.,]\d+)?)(?:\/(\d+))?/g)].map((m) => +m[1].replace(',', '.') / (m[2] ? +m[2] : 1));
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại; vi và en cùng giá trị. */
function numbers(id, answer, mistakes, tol) {
  near(num(right(id)), answer, tol || 1e-9, id);
  Q[id].options.forEach((o) => near(num(o.text.vi), num(o.text.en), 1e-9, id + ' vi = en'));
  const up = (a) => [...a].sort((x, y) => x - y), wrong = up(Q[id].options.filter((o) => !o.correct).map((o) => num(o.text.vi))), want = up(mistakes);
  assert.equal(wrong.length, want.length, id);
  wrong.forEach((v, i) => { near(v, want[i], tol || 1e-9, id + ' mistake'); assert.ok(Math.abs(v - answer) > 1e-6, id + ' wrong option is wrong'); });
}
/** Đúng một phương án thoả mãn điều kiện, và đó là phương án đúng. */
function only(id, ok) { for (const o of Q[id].options) assert.equal(!!ok(o.text.vi), o.correct === true, id + ' ' + o.text.vi); }
/** Nghiệm thực của ax² + bx + c = 0, từ bé đến lớn. */
function roots(a, b, c) { const d = b * b - 4 * a * c; return d < 0 ? [] : [...new Set([(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)])].sort((x, y) => x - y); }
const isRoots = (list, r) => { const s = [...list].sort((x, y) => x - y); return s.length === r.length && s.every((v, i) => Math.abs(v - r[i]) < 1e-9); };

/* ---------- khung ---------- */
test(ID + ': 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['toan9', 9, MONTH, undefined, 45]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 6, 6, 5]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  for (const w of E.written) {
    assert.equal(w.points, 1.5, w.id);
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /Tự chấm:.*Đúng hết.*Đúng một phần.*Chưa đúng/); assert.match(w.solution.en, /Mark yourself:.*All right.*Partly right.*Not yet right/);
  }
  const first = new Date(2027, MONTH - 1, 1);
  assert.equal(M.status({ mock: {} }, E, new Date(first.getTime() - 60000)), 'locked'); assert.equal(M.status({ mock: {} }, E, first), 'new');
});

test('every skill of the lessons in scope is asked; review links point to the lesson of the skill', () => {
  const of = {}; for (const [skill, ids] of Object.entries(TAGS)) for (const id of ids.split(' ')) { assert.ok(!of[id], id); of[id] = skill; }
  assert.deepEqual(Object.keys(of).sort(), [...ITEMS.map((it) => it.key)].sort());
  const table = KL.skillMap.toan9.filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual([...table.map((s) => s.id)].sort(), Object.keys(TAGS).sort(), 'all skills of the lessons');
  for (const it of ITEMS) assert.equal(it.question.review, table.find((s) => s.id === of[it.key]).lesson, it.key);
  for (const w of E.written) assert.ok(LESSONS.includes(w.review), w.id);
  const joined = KL.skillMap.tags['exam:' + ID];   // sau khi điều phối nối bảng tags thì phải khớp
  if (joined) for (const id of Object.keys(of)) assert.equal(joined[id], of[id], id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test('answers are balanced; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) {
    assert.equal(it.question.options.length, 4, it.key);
    assert.equal(it.question.options.filter((o) => o.correct === true).length, 1, it.key);
    at[it.question.options.findIndex((o) => o.correct)]++;
  }
  assert.deepEqual([...at].sort(), [5, 5, 6, 6]);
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

test('feedback on a wrong option never gives the answer; wording and number style follow the guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang], esc = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|[^\\p{L}\\d,.])' + esc + '($|[^\\p{L}\\d])', 'u');
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 15, it.key);
      if (o.correct) assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct)/, it.key);
      else assert.doesNotMatch(o.feedback[lang], re, it.key + ' ' + lang + ' gives away ' + ans);
    }
  }
  const en = [], vi = [];
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (k === 'svg') continue; if (typeof x[k] === 'string') { if (k === 'en') en.push(x[k]); if (k === 'vi') vi.push(x[k]); } else walk(x[k]); } })(JSON.parse(JSON.stringify(E)));
  for (const s of en) { assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s); assert.doesNotMatch(s, /(?:previous|above|last|earlier|preceding) question|question \d+/i, s); }
  for (const s of vi) { assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s); assert.doesNotMatch(s, /lũy|học kì|Con đã|câu (?:trên|trước|vừa rồi|\d+)|như câu|như trên/i, s); }
});

/* ---------- hình: đọc lại từ SVG ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const pts = (p) => p.points.split(' ').map((s) => s.split(',').map(Number));
const at = (c) => [+c.cx, +c.cy];
const dist = (p, r) => Math.hypot(p[0] - r[0], p[1] - r[1]);
const angle = (V, P, R) => { const a = [P[0] - V[0], P[1] - V[1]], b = [R[0] - V[0], R[1] - V[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));
const words = (id, lang) => [...FIGS[id].svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].filter((m) => !(attrs(m[1]).class || '').split(' ').includes(lang === 'en' ? 'vi' : 'en')).map((m) => m[2]);
/** Vị trí chữ có nội dung s. */
const where = (id, s) => { const m = [...FIGS[id].svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].find((x) => x[2] === s); assert.ok(m, id + ' has ' + s); const a = attrs(m[1]); return [+a.x, +a.y - 7]; };

test('figures: 400 wide, letters at least 20, nothing off the card, no label on another or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), FIG_IDS); assert.ok(FIG_IDS.length >= 8);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number);
    assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    for (const a of all) if (!a.class) assert.doesNotMatch(a.t, /\d[.,]\d|[à-ỹđ]/i, id + ' needs vi and en: ' + a.t);
    const segs = els(f.svg, 'line').filter((l) => l.stroke !== '#dbe3ec').map(ends);
    for (const p of [...els(f.svg, 'polygon').filter((x) => x.stroke !== 'none'), ...els(f.svg, 'polyline')]) { const v = pts(p); v.forEach((a, i) => { if (i) segs.push([v[i - 1], a]); }); if (/polygon/.test(f.svg) && p.fill !== 'none') segs.push([v[v.length - 1], v[0]]); }
    for (const [a, b] of segs) for (const [x, y] of [a, b]) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line inside the card');
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW%]/.test(ch) ? 0.86 : /[ilj.,;()\[\]t ′]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
        for (const [p, r] of segs) for (let k = 0; k <= 60; k++) {
          const x = p[0] + (r[0] - p[0]) * k / 60, y = p[1] + (r[1] - p[1]) * k / 60;
          assert.ok(!(x > b.l && x < b.r && y > b.top && y < b.bot), id + ` line on "${b.t}"`);
        }
      });
    }
  }
});

/* ---------- Bài 18 ---------- */
test('q01–q05: values of y = ax² and the coefficient', () => {
  const F = { 'Chu vi của hình vuông có cạnh x': (x) => 4 * x, 'Thể tích của hình lập phương có cạnh x': (x) => x ** 3, 'Diện tích tam giác vuông cân có cạnh góc vuông x': (x) => x * x / 2, 'Diện tích hình chữ nhật có hai cạnh x và x + 3': (x) => x * (x + 3) };
  only('q01', (t) => { assert.ok(F[t], t); return [1, 2, 5, 0.3].every((x) => Math.abs(F[t](x) / (x * x) - F[t](1)) < 1e-9); });
  const cells = words('q02', 'en'), xs = cells.slice(1, 5).map(num), ys = cells.slice(6).map(num);
  only('q02', (t) => { const i = xs.indexOf(num(t.replace('Cột x = ', ''))); assert.ok(i >= 0, t); return Math.abs(ys[i] - 0.75 * xs[i] ** 2) > 1e-9; });
  assert.ok(isRoots(allNums(right('q03')), roots(-5, 0, 80))); only('q03', (t) => isRoots(allNums(t), [-4, 4]));
  const a = 12 / 2 ** 2; numbers('q04', a * 5 ** 2, [12 * 5 / 2, 12 * 5, (a * 5) ** 2]);
  numbers('q05', (1.5 ** 2 - 1) * 100, [50, 1.5 ** 2 * 100, 50 + 50]);
});

test('q06–q11: the graph', () => {
  numbers('q06', 3 / 3 ** 2, [3 / 3, 9 / 3, -1 / 3]);
  only('q07', (t) => { const [x, y] = allNums(t); return y !== -2 * x * x; });
  assert.equal(0.25 * (-4) ** 2, 4); assert.match(right('q08'), /Nhánh trái đáng lẽ nằm trên/);
  const y = (x) => 2 / 3 * x * x; numbers('q09', 6 * y(3) / 2, [6 * y(6) / 2, 6 * y(3), 3 * y(3) / 2], 1e-6);
  const say = { 'Khi m < 0': (m) => m < 0, 'Khi m > 0': (m) => m > 0, 'Khi m ≤ 0': (m) => m <= 0, 'Với mọi m': () => true };
  only('q10', (t) => [-7, -1, -0.1, 0, 0.1, 4].every((m) => (roots(-4, 0, -m).length === 2) === say[t](m)));
  only('q11', (t) => { const k = num(t.replace('y = ', '')); return k < 0 && Math.abs(k) > 0.6; });
});

/* ---------- Bài 19 ---------- */
test('q12–q17: quadratic equations and the discriminant', () => {
  assert.equal(right('q12'), '7 − 2x² = 0');
  numbers('q13', 25 - 12, [-25 - 12, 25 + 12, 25 - 3]);
  assert.equal(25 - 7, 18); assert.equal(25 - 4 * 7, -3); assert.equal(roots(1, -10, 7).length, 2); assert.match(right('q14'), /không có số 4/);
  numbers('q15', 144 / 8, [144 / 4, 144 / 2, -144 / 8]); assert.deepEqual(roots(2, 12, 18), [-3]);
  const axis = els(FIGS.q16.svg, 'line', 'ox').map((l) => +l.y1), meets = els(FIGS.q16.svg, 'polyline', 'para').map((p, i) => {
    const ys = pts(p).map((v) => v[1] - axis[i]); const turns = ys.filter((v, k) => k && v * ys[k - 1] < 0).length; return turns || (Math.min(...ys.map(Math.abs)) < 0.5 ? 1 : 0);
  });
  assert.deepEqual(meets, [2, 1, 2, 0]); only('q16', (t) => meets[+t.slice(-1) - 1] === 0);
  for (const b of [-50, -9.1, -4, 0, 0.5, 3, 80]) assert.equal(roots(3, b, -7).length, 2); assert.match(right('q17'), /Luôn có hai nghiệm phân biệt/);
});

test('q18–q22: solving and using quadratics', () => {
  only('q18', (t) => isRoots(allNums(t), roots(6, -7, 2)));
  const w18 = texts('q18').map((t) => allNums(t)); assert.ok(w18.some((v) => isRoots(v, [6 / 6, 8 / 6])) && w18.some((v) => isRoots(v, [6 / 2, 8 / 2])));
  only('q19', (t) => isRoots(allNums(t), roots(5, -20, 0)));
  const r20 = roots(1, 6, -55); assert.deepEqual(r20, [-11, 5]);
  only('q20', (t) => isRoots(allNums(t), r20.filter((x) => x > 0))); assert.ok(texts('q20').includes(String(-6 + 16)) && texts('q20').includes('11'));
  const V = (x) => 0.5 * x * x - 30 * x + 450; assert.equal(V(0), 450); assert.equal(V(30), 0); const r21 = roots(0.5, -30, 250); assert.deepEqual(r21, [10, 50]);
  only('q21', (t) => isRoots(allNums(t), r21.filter((x) => x <= 30))); assert.equal(V(10), 200); assert.ok(texts('q21').includes(String(Math.sqrt(900 - 500))));
  numbers('q22', (32 - 12) / 4, [-(32 - 12) / 4, (32 + 12) / 4, (-32 - 12) / 4]); assert.ok(roots(2, 5, -12).includes(-4));
});

test('written problems: answers recomputed', () => {
  const a = 6 / (-2) ** 2; assert.equal(a, 1.5); assert.deepEqual([-2, -1, 0, 1, 2].map((x) => a * x * x), [6, 1.5, 0, 1.5, 6]); assert.deepEqual(roots(a, 0, -13.5), [-3, 3]);
  for (const s of ['a = 6 : 4 = 1,5', '6; 1,5; 0; 1,5; 6', '(3; 13,5) và (−3; 13,5)']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const cells = (n) => n * n + 2 * n; assert.equal(cells(10), 120); assert.deepEqual(roots(1, 2, -255), [-17, 15]); assert.deepEqual([cells(11), cells(12)], [143, 168]);
  assert.ok(12 ** 2 < 151 && 151 < 13 ** 2);
  for (const s of ['10² + 2 · 10 = 120', 'n = −1 + 16 = 15', '= 151']) assert.ok(W.tl2.solution.vi.includes(s), s);
});

/* ---------- đo hình ---------- */
test('graphs follow their formulas; shapes are to scale; no picture shows the answer', () => {
  /** Mọi điểm của đường cong thoả mãn y = fn(x), với gốc O và đơn vị suy từ một điểm đã biết. */
  const follows = (id, fn, O, u, v) => { for (const p of pts(els(FIGS[id].svg, 'polyline', 'curve')[0])) near((O[1] - p[1]) / v, fn((p[0] - O[0]) / u), 0.02, id); };
  const origin = (id) => { const [x, y] = els(FIGS[id].svg, 'line', 'axis').map(ends); return [y[0][0], x[0][1]]; };
  const mark = (id, i) => at(els(FIGS[id].svg, 'circle', 'mark')[i || 0]);
  let O = origin('q04'), P = mark('q04'); follows('q04', (x) => 3 * x * x, O, (P[0] - O[0]) / 2, (O[1] - P[1]) / 12);
  O = origin('q06'); P = mark('q06'); near(P[0] - O[0], O[1] - P[1], 1e-6, 'equal units'); follows('q06', (x) => x * x / 3, O, (P[0] - O[0]) / 3, (O[1] - P[1]) / 3);
  O = origin('q08'); P = mark('q08'); follows('q08', (x) => Math.sign(x) * x * x / 4, O, (P[0] - O[0]) / 4, (O[1] - P[1]) / 4); near(mark('q08', 1)[1] - O[1], O[1] - P[1], 1e-6);
  O = origin('q09'); const [o, A, B] = pts(els(FIGS.q09.svg, 'polygon', 'tri')[0]), u = (B[0] - A[0]) / 6;
  assert.deepEqual(o, O); near(A[1], B[1], 1e-6); near((O[1] - A[1]) / u, 6, 0.01); follows('q09', (x) => 2 / 3 * x * x, O, u, u);
  const sq = pts(els(FIGS.q20.svg, 'polygon', 'sq')[0]), k = dist(sq[0], sq[1]) / 5; near(dist(sq[1], sq[2]) / k, 5, 0.01);
  for (const s of els(FIGS.q20.svg, 'polygon', 'strip').map(pts)) assert.deepEqual([dist(s[0], s[1]) / k, dist(s[1], s[2]) / k].map((v) => Math.round(v * 100) / 100).sort(), [3, 5]);
  for (const n of [1, 2, 3]) assert.equal(els(FIGS.tl2.svg, 'rect', 'n' + n).length, n * n + 2 * n);
  for (const [id, no] of Object.entries({ q04: /75|a = 3|3t²/, q06: /1\/3/, q09: /18|\b6\b/, q20: /\b5\b|55/, tl2: /120|255/ })) for (const lang of ['vi', 'en']) assert.doesNotMatch(words(id, lang).join(' ') + ' ' + FIGS[id].alt[lang], no, id);
});
