/* Đề "Thi thử tháng 4 · Toán 9" (exams/toan9-t4.js), Chương IX (Bài 28–30): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-t4', MONTH = 4;
const { KL, run } = load({ lessons: true, exams: [], now: '2027-0' + MONTH + '-15T20:00:00' });
run('exams/' + ID + '.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm9-cic-circum': 'q01 q02 q03 q04',
  'm9-cic-in': 'q05 q06 q07 q08',
  'm9-cq-angles': 'q10 q11 q12 q14',
  'm9-cq-shapes': 'q09 q13 q15',
  'm9-rp-angles': 'q16 q17 q18 q19',
  'm9-rp-rotate': 'q20 q21 q22'
};
const LESSONS = ['m9-circum-incircle', 'm9-cyclic-quad', 'm9-regular-polygons'];
const FIG_IDS = 'q01 q04 q05 q09 q10 q11 q14 q17 q18 q20 tl1 tl2'.split(' ');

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
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [4, 4, 7, 7]);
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

/* ---------- công cụ đo hình ---------- */
/** Giá trị có căn: "8√3 cm" -> 8√3; "√3 cm" -> √3. */
const rt = (t) => num(t.replace(/^√/, '1√'));
function surds(id, answer, mistakes) {
  near(rt(right(id)), answer, 1e-9, id);
  const up = (a) => [...a].sort((x, y) => x - y), wrong = up(Q[id].options.filter((o) => !o.correct).map((o) => rt(o.text.vi))), want = up(mistakes);
  assert.equal(wrong.length, 3); wrong.forEach((v, i) => { near(v, want[i], 1e-9, id); assert.ok(Math.abs(v - answer) > 1e-6, id); });
}
function points(id) {
  const P = {}; for (const c of els(FIGS[id].svg, 'circle', 'pt')) P[c.class.split(' ')[1]] = at(c);
  const ring = els(FIGS[id].svg, 'circle', 'ring')[0];
  if (ring) { P.o = at(ring); P.r = +ring.r; for (const [k, p] of Object.entries(P)) if (/^[A-NP-Z]$/.test(k) && !P['no' + k]) near(dist(p, P.o), P.r, 0.05, id + ' ' + k + ' on the circle'); }
  return P;
}
const ang = (P, s) => angle(P[s[1]], P[s[0]], P[s[2]]);
/** Khoảng cách từ P đến đường thẳng AB. */
const gap = (P, A, B) => Math.abs((B[0] - A[0]) * (P[1] - A[1]) - (B[1] - A[1]) * (P[0] - A[0])) / dist(A, B);
const S3 = Math.sqrt(3), S2 = Math.sqrt(2);
const polyAngle = (n) => 180 - 360 / n;

/* ---------- Bài 28 ---------- */
test('q01–q04: the circumcircle', () => {
  // mỗi hình có một tam giác và hai đường nét đứt; hình có hai đường trung trực là đáp án
  const tri = els(FIGS.q01.svg, 'polygon', 'tri').map(pts), dash = els(FIGS.q01.svg, 'line').filter((l) => l['stroke-dasharray']).map(ends);
  assert.equal(tri.length, 4); assert.equal(dash.length, 8);
  const cross = ([a, b], [c, d]) => { const D = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]), p = a[0] * b[1] - a[1] * b[0], q = c[0] * d[1] - c[1] * d[0]; return [(p * (c[0] - d[0]) - (a[0] - b[0]) * q) / D, (p * (c[1] - d[1]) - (a[1] - b[1]) * q) / D]; };
  const meet = tri.map((t, i) => cross(dash[2 * i], dash[2 * i + 1])), even = (a) => Math.max(...a) - Math.min(...a) < 0.2;
  only('q01', (t) => { const i = +t.slice(-1) - 1; return even(tri[i].map((V) => dist(V, meet[i]))); });
  const [A, B, C] = tri[0]; assert.ok(even([gap(meet[0], A, B), gap(meet[0], B, C), gap(meet[0], C, A)]), 'Fig. 1 is the incentre');
  numbers('q02', (180 - 2 * 52) / 2, [52, 180 - 2 * 52, 2 * 52]);
  assert.ok(115 > 90); assert.match(right('q03'), /vẽ đúng, vì tam giác này có góc tù/);
  surds('q04', 24 * S3 / 3, [24 * S3 / 6, 24 / 2, 24 * S3 / 2]);
  const leg = els(FIGS.q04.svg, 'circle', 'leg').map(at), ring = els(FIGS.q04.svg, 'circle', 'ring')[0]; leg.forEach((p, i) => { near(dist(p, at(ring)), +ring.r, 0.05); near(dist(p, leg[(i + 1) % 3]), +ring.r * S3, 0.05); });
});

test('q05–q08: the incircle', () => {
  const [A, B, C] = pts(els(FIGS.q05.svg, 'polygon', 'tri')[0]), c = els(FIGS.q05.svg, 'circle', 'in')[0], I = at(c);
  near(angle(B, I, C), 24, 0.1); near(angle(C, I, B), 31, 0.1); near(angle(A, B, C), 70, 0.1); for (const [P, R] of [[A, B], [B, C], [C, A]]) near(gap(I, P, R), +c.r, 0.05);
  numbers('q05', 180 - 2 * 24 - 2 * 31, [180 - 24 - 31, 24 + 31, 2 * (24 + 31)]);
  const r = 5 * S3; surds('q06', 6 * r / S3, [3 * r / S3, 2 * r, 3 * r]);
  assert.match(right('q07'), /Chỉ tâm ngoại tiếp là trung điểm/);
  for (const a of [4, 17]) near((a + 6) * S3 / 6 - a * S3 / 6, S3); surds('q08', 6 * S3 / 6, [6, 6 * S3 / 3, 6 * S3 / 2]);
});

/* ---------- Bài 29 ---------- */
test('q09–q15: cyclic quadrilaterals', () => {
  const rings = els(FIGS.q09.svg, 'circle', 'ring'), quads = els(FIGS.q09.svg, 'polygon', 'quad').map(pts);
  only('q09', (t) => { const i = +t.slice(-1) - 1; return quads[i].every((V) => Math.abs(dist(V, at(rings[i])) - +rings[i].r) < 0.05); });
  quads[3].forEach((V, i) => near(gap(at(rings[3]), V, quads[3][(i + 1) % 4]), +rings[3].r, 0.05, 'Fig. 4 touches the sides'));
  let P = points('q10'); near(ang(P, 'BAD'), 108, 0.1); near(ang(P, 'BCD'), 72, 0.1); numbers('q10', (180 + 36) / 2, [(180 - 36) / 2, 180 - 36, 90 + 36]);
  P = points('q11'); near(ang(P, 'BOD'), 142, 0.1); near(ang(P, 'BAD'), 71, 0.1); near(ang(P, 'BCD'), 109, 0.1); numbers('q11', 180 - 142 / 2, [142 / 2, 142, 180 - 142]);
  assert.equal(75 + 95 + 100 + 90, 360); assert.notEqual(75 + 100, 180); assert.match(right('q12'), /phải xét hai góc đối/);
  surds('q13', 10 * S2 / 2, [10 / 2, 10 * S2, 10]);
  P = points('q14'); near(P.A[1], P.B[1], 0.05); near(P.C[1], P.D[1], 0.05); near(ang(P, 'ADC'), 64, 0.1); near(ang(P, 'BCD'), 64, 0.1); numbers('q14', 180 - (180 - 64), [180 - 64, 64 / 2, 90]);
  numbers('q15', Math.hypot(21, 20) / 2, [Math.hypot(21, 20), 21 / 2, (21 + 20) / 2]);
});

/* ---------- Bài 30 ---------- */
test('q16–q22: regular polygons and rotations', () => {
  assert.match(right('q16'), /Bốn cạnh bằng nhau và có một góc vuông/);
  const s = pts(els(FIGS.q17.svg, 'polygon', 'slice')[0]); near(angle(s[1], s[0], s[2]), 72, 0.1); near(angle(s[0], s[1], s[2]), 36, 0.1);
  numbers('q17', 360 / (180 - 2 * 72), [360 / 72, 180 - 2 * 72, 360 / (90 - 72)]);
  const n = 360 / 20; near(polyAngle(n), 160); numbers('q18', 2 * n, [n, 2 * 20, 2 * (n - 2)]);
  const steps = els(FIGS.q18.svg, 'polyline', 'step').map(pts); assert.equal(steps.length, 4);
  steps.forEach((p, i) => { near(dist(p[0], p[1]), 76, 0.05); if (i) near(angle(p[0], steps[i - 1][0], p[1]), 160, 0.1); });
  assert.equal(polyAngle(9) - polyAngle(6), 20); assert.equal(right('q19'), 'Tăng thêm 20°'); assert.equal(360 / 6 - 360 / 9, 20); assert.equal(polyAngle(6) * 1.5 - polyAngle(6), 60);
  const names = 'ABCDEFGH'; only('q20', (t) => (names.indexOf(t.slice(-1)) + 225 / 45) % 8 === 0);
  const P = points('q20'), order = [...names].map((k) => Math.atan2(P[k][1] - P.O[1], P[k][0] - P.O[0]) * 180 / Math.PI); order.forEach((d, i) => near(((order[(i + 1) % 8] - d) % 360 + 360) % 360, 45, 0.1, 'clockwise'));
  numbers('q21', Array.from({ length: 360 }, (_, i) => i + 1).filter((d) => d % 45 === 0).length, [1, 360 / 90, 2 * 8]);
  assert.equal(72 % (360 / 10), 0); assert.match(right('q22'), /72° là một bội của 36°/);
});

test('written problems: answers recomputed, figures to scale', () => {
  const S = 8 * 15 / 2, r = 2 * S / (8 + 15 + 17); assert.equal(Math.hypot(8, 15), 17); assert.equal(r, 3); assert.equal((S - 3.14 * 9).toFixed(2), '31.74');
  const [A, B, C] = pts(els(FIGS.tl1.svg, 'polygon', 'tri')[0]), c = els(FIGS.tl1.svg, 'circle', 'in')[0], k = dist(A, B) / 8;
  near(dist(A, C) / k, 15, 0.01); near(angle(A, B, C), 90, 0.01); near(+c.r / k, 3, 0.01); for (const [X, Y] of [[A, B], [B, C], [C, A]]) near(gap(at(c), X, Y), +c.r, 0.05);
  for (const s of ['R = 17 : 2 = 8,5', '20r = 60, r = 3', '31,74 ≈ 31,7']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const P = points('tl2'); P.A = at(els(FIGS.tl2.svg, 'circle', 'far')[0]); near(ang(P, 'BOC'), 120, 0.1); near(ang(P, 'ABO'), 90, 0.1); near(ang(P, 'BAC'), 60, 0.1);
  const u = dist(P.O, P.A) / 10; near(dist(P.A, P.B) / u, 5 * S3, 0.01); near(dist(P.B, P.C) / u, 5 * S3, 0.01); assert.equal((5 * S3).toFixed(1), '8.7');
  for (const s of ['∠BAC = 180° − 120° = 60°', '10 : 2 = 5', '5√3 ≈ 8,7']) assert.ok(W.tl2.solution.vi.includes(s), s);
});

test('no picture shows the answer', () => {
  for (const [id, no] of Object.entries({ q01: /trung trực|bisector/i, q04: /√|8/, q05: /\d/, q09: /nội tiếp|inscribed/i, q10: /\d/, q11: /\d/, q14: /\d/, q17: /\d/, q18: /36|18|160/, q20: /\d/, tl1: /8,5|\b3 cm|17/, tl2: /60|\b5\b/ })) for (const lang of ['vi', 'en']) assert.doesNotMatch(words(id, lang).join(' ') + ' ' + FIGS[id].alt[lang], no, id);
});
