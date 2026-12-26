/* Đề "Thi thử tháng 5 · Toán 9" (exams/toan9-t5.js), Chương X (Bài 31–32) và ôn học kỳ 2 (Chương VI–IX): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-t5', MONTH = 5;
const { KL, run } = load({ lessons: true, exams: [], now: '2027-0' + MONTH + '-15T20:00:00' });
run('exams/' + ID + '.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm9-cc-cylinder': 'q01 q02 q03 q04',
  'm9-cc-cone': 'q05 q06 q07 q08',
  'm9-sp-formulas': 'q09 q10 q11 q12',
  'm9-sp-apply': 'q13 q14 q15',
  'm9-pb-graph': 'q16',
  'm9-vt-sumprod': 'q17',
  'm9-qp-solve': 'q18',
  'm9-fq-relative': 'q19',
  'm9-ss-prob': 'q20',
  'm9-cq-angles': 'q21',
  'm9-rp-angles': 'q22'
};
const LESSONS = ['m9-cylinder-cone', 'm9-sphere'];
const CHAPTER = {
  VI: ['m9-parabola', 'm9-quadratic', 'm9-vieta', 'm9-quadratic-problems'], VII: ['m9-frequency'], VIII: ['m9-sample-space'],
  IX: ['m9-inscribed-angles', 'm9-circum-incircle', 'm9-cyclic-quad', 'm9-regular-polygons'],
};
const FIG_IDS = 'q01 q04 q05 q06 q08 q12 q13 q16 q19 q21 tl1 tl2'.split(' ');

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
  const table = KL.skillMap.toan9, main = table.filter((s) => LESSONS.includes(s.lesson));
  for (const s of main) assert.ok(TAGS[s.id].split(' ').length >= 3, s.id + ' (Chapter X) is asked at least three times');
  const review = Object.keys(TAGS).filter((k) => !main.some((s) => s.id === k)).map((k) => table.find((s) => s.id === k).lesson);
  for (const [ch, list] of Object.entries(CHAPTER)) assert.ok(review.some((l) => list.includes(l)), 'review of chapter ' + ch);
  assert.ok(review.every((l) => Object.values(CHAPTER).flat().includes(l)), 'review stays in chapters VI–IX');
  for (const it of ITEMS) assert.equal(it.question.review, table.find((s) => s.id === of[it.key]).lesson, it.key);
  assert.ok(LESSONS.includes(E.written[0].review)); assert.ok(CHAPTER.VI.includes(E.written[1].review));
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
const PI = Math.PI;
const cylV = (r, h) => r * r * h, cylS = (r, h) => 2 * r * h, coneV = (r, h) => r * r * h / 3, coneS = (r, l) => r * l, ballV = (R) => 4 * R ** 3 / 3, ballS = (R) => 4 * R * R; // đều tính theo π
/** "200π cm²" -> 200. */
const inPi = (t) => { assert.match(t, /^\d+π cm[²³]$/); return +t.split('π')[0]; };
function pies(id, answer, mistakes) {
  near(inPi(right(id)), answer, 1e-9, id); const up = (a) => [...a].sort((x, y) => x - y);
  const wrong = up(Q[id].options.filter((o) => !o.correct).map((o) => inPi(o.text.vi))); wrong.forEach((v, i) => { near(v, up(mistakes)[i], 1e-9, id); assert.notEqual(v, answer, id); }); assert.equal(wrong.length, mistakes.length, id);
}
const coords = (d) => (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
const sizes = (id) => els(FIGS[id].svg, 'line', 'size').map((l) => dist(...ends(l)));
function points(id) {
  const P = {}; for (const c of els(FIGS[id].svg, 'circle', 'pt')) P[c.class.split(' ')[1]] = at(c);
  const ring = els(FIGS[id].svg, 'circle', 'ring')[0]; for (const p of Object.values(P)) near(dist(p, at(ring)), +ring.r, 0.05, id); return P;
}
const ang = (P, s) => angle(P[s[1]], P[s[0]], P[s[2]]);

/* ---------- Bài 31 ---------- */
test('q01–q04: cylinders', () => {
  assert.equal(right('q01'), 'AB'); assert.doesNotMatch(FIGS.q01.svg, /stroke="#1d4ed8"/i, 'the answer is not highlighted');
  numbers('q02', Math.sqrt(250 / 10), [250 / 10, 250 / (2 * 10), 2 * 5]); near(cylV(5, 10), 250);
  const k = cylV(0.5, 2) / cylV(1, 1); assert.equal(k, 0.5); assert.equal(cylS(0.5, 2) / cylS(1, 1), 1); assert.equal(right('q03'), 'Giảm còn một nửa');
  pies('q04', cylS(4, 25), [cylS(8, 25), 4 * 25, cylS(4, 25) + 2 * 16]);
  const [L, D] = sizes('q04'); near(L / D, 25 / 8, 0.01);
});

test('q05–q08: cones', () => {
  const l = Math.hypot(10, 24); assert.equal(l, 26); pies('q05', coneS(10, l), [10 * 24, 2 * 10 * l, coneV(10, 24)]);
  const c = coords(els(FIGS.q05.svg, 'path', 'cone')[0].d); near((c[1] - c[3]) / (c[0] - c[2]), -24 / 10, 0.01);
  numbers('q06', coneV(5, 12) / 25, [12 / 2, 12, 12 * 3]);
  const u = coords(els(FIGS.q06.svg, 'path', 'cone')[0].d); near((u[3] - u[1]) / (u[4] - u[0]), 12 / 10, 0.01); near(sizes('q06')[0], u[3] - u[1], 0.01);
  assert.equal(coneS(3, 9), 27); assert.equal(coneS(6, 9), 54); assert.match(right('q07'), /Hai cung dài khác nhau/);
  pies('q08', cylV(4, 12) - coneV(4, 9), [coneV(4, 9), cylV(4, 12) + coneV(4, 9), cylV(4, 12) - 16 * 9 / 2]);
  const p = pts(els(FIGS.q08.svg, 'polygon', 'solid')[0]), w = p[2][0] - p[0][0]; near((p[4][1] - p[0][1]) / w, 12 / 8, 0.01); near((p[1][1] - p[0][1]) / w, 9 / 8, 0.01); near(p[1][0], (p[0][0] + p[2][0]) / 2, 0.01);
});

/* ---------- Bài 32 ---------- */
test('q09–q15: spheres', () => {
  assert.match(right('q09'), /Nửa hình tròn, quay quanh đường kính/);
  const R3 = 972 * 3 / 4; near(ballV(9), 972); numbers('q10', Math.cbrt(R3), [Math.sqrt(R3), 2 * 9, R3 / 3]);
  assert.equal(ballS(5) / ballS(1), 25); near(ballV(5) / ballV(1), 125); assert.match(right('q11'), /thể tích phải gấp 125 lần/);
  pies('q12', ballS(4), [ballS(8), 16, 2 * 16]);
  const box = pts(els(FIGS.q12.svg, 'polygon', 'box')[0]), ball = els(FIGS.q12.svg, 'circle', 'ball')[0]; near(2 * ball.r, box[1][0] - box[0][0], 0.01); near(+ball.cx - ball.r, box[0][0], 0.01); near(+ball.cy - ball.r, box[0][1], 0.01);
  pies('q13', coneV(3, 10) + ballV(3) / 2, [coneV(3, 10) + ballV(3), coneV(3, 10), cylV(3, 10) + ballV(3) / 2]);
  const t = pts(els(FIGS.q13.svg, 'polygon', 'cone')[0]); near((t[2][1] - t[0][1]) / (t[1][0] - t[0][0]), 10 / 6, 0.01);
  numbers('q14', ballV(12) / ballV(2), [12 / 2, (12 / 2) ** 2, 12 ** 3 * 4 / 8]);
  const S = 4 * 3.14 * 15 ** 2; near(S, 2826); numbers('q15', Math.ceil(S / 900), [Math.floor(S / 900), Math.ceil(4 * 3.14 * 900 / 900), Math.ceil(4 / 3 * 3.14 * 15 ** 3 / 900)]);
});

/* ---------- ôn học kỳ 2 ---------- */
test('q16–q22: review of semester 2', () => {
  const a = 2 / 4 ** 2; only('q16', (s) => { const [x, y] = allNums(s); return y === a * x * x; });
  const c = pts(els(FIGS.q16.svg, 'polyline', 'curve')[0] || els(FIGS.q16.svg, 'polyline')[0]), M = at(els(FIGS.q16.svg, 'circle', 'mark')[0]), O = c.reduce((p, q) => (q[1] > p[1] ? q : p)); near((M[0] - O[0]) / (O[1] - M[1]), 2, 0.02);
  numbers('q17', 13 - 22, [-13 - 22, 22 - 13, 13 + 22]); isRoots([1, -13, 22], [2, 11]);
  isRoots([1, 1, -812], [28, -29]); numbers('q18', 28, [29, Math.sqrt(1 + 4 * 812), 812 / 2]);
  const share = allNums(words('q19', 'vi').filter((w) => w.includes('%')).join(' ')); assert.deepEqual([...share], [20, 30, 35, 15]); assert.equal(share.reduce((x, y) => x + y), 100);
  for (const p of share) assert.ok(Number.isInteger(20 * p / 100)); numbers('q19', 20 * (35 + 15) / 100, [35 + 15, 20 * 35 / 100, 20 * 15 / 100]);
  const codes = [...'ABCDE'].flatMap((x) => [...'0123456789'].map((d) => x + d)), P = (f) => codes.filter(f).length / codes.length, frac = (s) => { const [m, n] = s.split('/').map(Number); return m / n; };
  const letter = (s) => 'AE'.includes(s[0]), even = (s) => +s[1] % 2 === 0; near(frac(right('q20')), P((s) => letter(s) && even(s)));
  assert.deepEqual(Q.q20.options.filter((o) => !o.correct).map((o) => frac(o.text.vi)).sort().join(), [7 / 15, P(letter), P(even)].sort().join());
  const F = points('q21'); near(ang(F, 'ABD'), 35, 0.1); near(ang(F, 'ADB'), 48, 0.1); near(ang(F, 'BCD'), 83, 0.1); numbers('q21', 180 - (180 - 35 - 48), [180 - 35 - 48, 180 - 48, 180 - 35]);
  const n = { 'Tam giác đều': 3, 'Hình vuông': 4, 'Lục giác đều': 6, 'Bát giác đều': 8 }; only('q22', (s) => Math.abs(2 * Math.sin(PI / n[s]) - 1) < 1e-9);
});

test('written problems: answers recomputed, figures to scale', () => {
  const V = cylV(3, 10) - ballV(3), S = cylS(3, 10) + ballS(3); assert.equal(V, 54); assert.equal(S, 96); assert.equal((V * 3.14).toFixed(2), '169.56'); assert.equal((S * 3.14).toFixed(2), '301.44');
  for (const s of ['54π ≈ 169,6', '96π ≈ 301,4']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const [h, w] = sizes('tl1'); near(h / w, 10 / 6, 0.01);
  isRoots([1, -2, -8], [4, -2]); for (const [x, y] of [[-2, 2], [4, 8]]) { assert.equal(x * x / 2, y); assert.equal(x + 4, y); }
  assert.equal((2 + 8) * 6 / 2 - 2 * 2 / 2 - 4 * 8 / 2, 12); assert.equal(Math.abs(-2 * 8 - 4 * 2) / 2, 12); assert.ok(W.tl2.solution.vi.includes('30 − 2 − 16 = 12'));
  const [O, A, B] = pts(els(FIGS.tl2.svg, 'polygon', 'tri')[0]), u = (B[0] - O[0]) / 4; near((A[0] - O[0]) / u, -2, 0.01); near((O[1] - A[1]) / u, 2, 0.01); near((O[1] - B[1]) / u, 8, 0.01);
});

test('no picture shows the answer', () => {
  for (const [id, no] of Object.entries({ q01: /đường sinh|generator/i, q04: /π|200/, q05: /26|π/, q06: /\b4\b/, q08: /π|144/, q12: /64|π|\b4\b/, q13: /π|48/, q16: /18|1\/8/, q19: /\b10\b|50/, q21: /\d/, tl1: /π|169|301|\b3\b/, tl2: /\d/ })) for (const lang of ['vi', 'en']) assert.doesNotMatch(words(id, lang).join(' ') + ' ' + FIGS[id].alt[lang], no, id);
});
