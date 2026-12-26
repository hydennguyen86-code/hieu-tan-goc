/* Đề "Thi thử tháng 2 · Toán 9" (exams/toan9-t2.js), Chương VI (Bài 20–21) và Chương VII (Bài 22–24): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-t2', MONTH = 2;
const { KL, run } = load({ lessons: true, exams: [], now: '2027-0' + MONTH + '-15T20:00:00' });
run('exams/' + ID + '.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm9-vt-sumprod': 'q01 q02 q03 q04',
  'm9-vt-twonums': 'q05 q06 q07',
  'm9-qp-setup': 'q08 q09 q10 q11',
  'm9-qp-solve': 'q12 q13 q14',
  'm9-fq-relative': 'q15 q16 q17 q18',
  'm9-fq-grouped': 'q19 q20 q21 q22'
};
const LESSONS = ['m9-vieta', 'm9-quadratic-problems', 'm9-frequency'];
const FIG_IDS = 'q06 q09 q14 q15 q16 q17 q20 q21 q22 tl2'.split(' ');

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
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [7, 7, 4, 4]);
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

/* ---------- Bài 20 ---------- */
test('q01–q07: sum and product of the roots', () => {
  const S = (a, b) => -b / a, P = (a, c) => c / a;
  only('q01', (t) => { const [s, p] = allNums(t); return s === S(-2, 7) && p === P(-2, 4); }); assert.equal(roots(-2, 7, 4).length, 2);
  only('q02', (t) => isRoots(allNums(t), roots(8, -3, -11)));
  const [u, v] = roots(1, -7, 3); near((u - v) ** 2, 37, 1e-9); near(49 - 4 * 3, 37); assert.equal(49 - 2 * 3, 43); assert.match(right('q03'), /trừ 4x₁x₂/);
  const x = 15 / 5; numbers('q04', x * 4 * x, [-x * 4 * x, 15 * 4, 4 * x]); assert.deepEqual(roots(1, -15, 36), [3, 12]);
  only('q05', (t) => { const n = allNums(t); return n.length === 2 && n[0] + n[1] === -4 && n[0] * n[1] === -21; });
  const p = (14 ** 2 - 106) / 2; assert.equal(p, 45); only('q06', (t) => t === `u² − 14u + ${p} = 0`); assert.deepEqual(roots(1, -14, 45), [5, 9]);
  only('q07', (t) => 26 ** 2 - 4 * +t >= 0); assert.deepEqual([...texts('q07')].map(Number).sort((a, b) => a - b), [169, 170, 26 ** 2 / 2, 26 ** 2]);
});

/* ---------- Bài 21 ---------- */
test('q08–q14: word problems', () => {
  only('q08', (t) => { const [lo, hi] = allNums(t); return Array.from({ length: 12 }, (_, x) => x).every((x) => (x >= lo && x <= hi) === (x >= 1 && x <= 9 && x + 3 <= 9)); });
  assert.deepEqual(roots(0.5, 2.5, -63), [-14, 9]); assert.equal(right('q09'), 'x(x + 5)/2 = 63');
  const F10 = { '300/x − 300/(x + 5) = 2': (x) => 300 / x - 300 / (x + 5) - 2, '300/x − 300/(x − 5) = 2': (x) => 300 / x - 300 / (x - 5) - 2, '300/(x − 2) − 300/x = 5': (x) => 300 / (x - 2) - 300 / x - 5, '300/(x − 5) − 300/x = 2': (x) => 300 / (x - 5) - 300 / x - 2 };
  assert.equal(300 / 25 - 300 / 30, 2); only('q10', (t) => Math.abs(F10[t](30)) < 1e-9);
  const F11 = { '200 + 200(1 + x) + 200(1 + x)² = 728': (x) => 200 + 200 * (1 + x) + 200 * (1 + x) ** 2, '200 + 200x + 200x² = 728': (x) => 200 + 200 * x + 200 * x * x, '200(1 + x)² = 728': (x) => 200 * (1 + x) ** 2, '200(1 + x) + 200(1 + x)² = 728': (x) => 200 * (1 + x) + 200 * (1 + x) ** 2 };
  only('q11', (t) => Math.abs(F11[t](0.2) - 728) < 1e-9);
  const rows = []; for (let r = 4; r <= 240; r++) if (240 % r === 0 && (r - 3) * (240 / r + 4) === 240) rows.push(r);
  assert.deepEqual(rows, [15]); assert.deepEqual(roots(1, -3, -180), [-12, 15]); numbers('q12', 15, [15 - 3, 240 / 15, 240 / 12]);
  assert.deepEqual(roots(2, -6, 4), [1, 2]); assert.equal(3 - 1, 2); assert.match(right('q13'), /cùng một cách cắt/);
  const r14 = roots(1.25, -6, -9); near(r14[0], -1.2); near(r14[1], 6); numbers('q14', 6, [2 * 6, 3 / 1.25, 1.2], 1e-6);
});

/* ---------- Bài 22–24 ---------- */
test('q15–q22: frequency, relative frequency, grouped data', () => {
  const bars = words('q15', 'vi').map(Number).filter((n) => n), m = [bars[0], bars[2], bars[4], bars[6]], n = m.reduce((a, b) => a + b, 0);
  assert.deepEqual([bars[1], bars[3], bars[5], bars[7], n], [1, 2, 3, 4, 30]);
  numbers('q15', (m[0] + m[1]) / n * 100, [m[0] + m[1], (n - m[3]) / n * 100, m[0] / n * 100]);
  numbers('q16', 80 * 54 / 360, [54 / 360 * 100, 54, 80 - 12]);
  const f = 100 - allNums(words('q17', 'vi').filter((t) => /%/.test(t)).join(' ')).reduce((a, b) => a + b, 0); assert.equal(f, 30);
  numbers('q17', 18 / (f / 100), [f, 18 + f, 60 - 18], 1e-6);
  assert.equal(7 / 28 * 100, 25); assert.match(right('q18'), /nhân 0,25 với 100%/);
  const w = allNums(Q.q19.prompt.vi.match(/\(gam\): ([^.]*)\./)[1]); assert.equal(w.length, 10);
  const c = (g) => w.filter(g).length; numbers('q19', c((v) => v >= 200 && v < 220) * 10, [c((v) => v > 200 && v < 220) * 10, c((v) => v >= 200 && v <= 220) * 10, 4]);
  const h = allNums(words('q20', 'vi').filter((t) => /%/.test(t)).join(' ')), miss = 100 - h.reduce((a, b) => a + b, 0); assert.equal(miss, 45);
  numbers('q20', 60 * miss / 100, [miss, 60 - 27, 60 - 15 - 30 - 10], 1e-6);
  only('q21', (t) => { const [a, b] = allNums(t); return (a + b) / 2 === 28 && b - a === 8; });
  const fish = [3, 9, 14, 10, 4]; assert.equal(fish.reduce((a, b) => a + b, 0), 40); assert.deepEqual(words('q22', 'vi').filter((t) => /^\d+$/.test(t)).map(Number), fish);
  numbers('q22', fish[2], [fish[1], fish[0], fish[1] - 5]);
});

test('written problems: answers recomputed', () => {
  assert.deepEqual(roots(1, -5, -750), [-25, 30]); near(600 / 25 - 600 / 30, 4); assert.equal(55 ** 2, 25 + 3000); assert.equal(600 / 25, 24);
  for (const s of ['x² − 5x − 750 = 0', '= 24 quyển', 'x > 5']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const m = [4, 10, 40 - 4 - 10 - 8, 8]; assert.deepEqual(m.map((v) => v / 40 * 100), [10, 25, 45, 20]);
  const mid = [40, 45, 50, 55].map((a) => (a + a + 5) / 2); assert.deepEqual(mid, [42.5, 47.5, 52.5, 57.5]); assert.equal(1200 * 0.2, 240);
  mid.forEach((v, i) => assert.ok(W.tl2.solution.vi.includes(`(${String(v).replace('.', ',')}; ${m[i] / 40 * 100})`))); assert.match(W.tl2.solution.vi, /= 18 .*[^]*240 quả/);
});

/* ---------- đo hình ---------- */
test('charts and shapes are to scale; no picture shows the answer', () => {
  const side = (p) => dist(p[0], p[1]), sq = els(FIGS.q06.svg, 'polygon', 'sq').map(pts), k6 = (side(sq[0]) + side(sq[1])) / 14;
  assert.deepEqual(sq.map((p) => Math.round(side(p) / k6 * 100) / 100), [9, 5]); assert.equal(81 + 25, 106); for (const p of sq) near(side(p), dist(p[1], p[2]), 0.01);
  const tri = pts(els(FIGS.q09.svg, 'polygon', 'tri')[0]), hgt = ends(els(FIGS.q09.svg, 'line', 'height')[0]); near(dist(tri[1], tri[2]) / dist(...hgt), 14 / 9, 0.01);
  near(+els(FIGS.q14.svg, 'circle', 'path')[0].r / +els(FIGS.q14.svg, 'circle', 'pond')[0].r, 9 / 6, 0.01);
  const hs = (id) => els(FIGS[id].svg, 'rect', 'bar').map((r) => +r.height); hs('q15').forEach((v, i) => near(v / hs('q15')[0], [6, 9, 12, 3][i] / 6, 0.01)); hs('q20').forEach((v, i) => near(v / hs('q20')[0], [15, 30, 10][i] / 15, 0.01));
  const sec = [...FIGS.q16.svg.matchAll(/class="sector" d="M([\d.,-]+) L([\d.,-]+) A100,100 0 0 1 ([\d.,-]+) Z/g)].map((x) => x.slice(1).map((s) => s.split(',').map(Number)));
  assert.deepEqual(sec.map((x) => Math.round(angle(...x))), [54, 135, 99, 72]); assert.equal(54 + 135 + 99 + 72, 360); for (const d of [54, 135, 99, 72]) assert.equal(80 * d % 360, 0, 'whole number of students');
  const p = pts(els(FIGS.q21.svg, 'polyline', 'poly')[0]); [20, 30, 35, 15].forEach((v, i) => near((p[0][1] - p[i][1]), (v - 20) * 4, 0.01)); [12, 20, 28, 36].forEach((v, i) => near((p[i][0] - p[0][0]), (v - 12) * 10.5, 0.01));
  for (const [id, no] of Object.entries({ q06: /45|\b9\b|\b5\b/, q09: /63|\b9\b/, q14: /\b6\b/, q15: /50%/, q16: /\b12\b|15%/, q17: /30%|60/, q20: /45%|27/, q21: /24|32/, tl2: /18|42,5/ })) for (const lang of ['vi', 'en']) assert.doesNotMatch(words(id, lang).join(' ') + ' ' + FIGS[id].alt[lang], no, id);
});
