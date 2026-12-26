/* Đề "Thi thử tháng 3 · Toán 9" (exams/toan9-t3.js), Chương VIII (Bài 25–26) và Chương IX (Bài 27): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-t3', MONTH = 3;
const { KL, run } = load({ lessons: true, exams: [], now: '2027-0' + MONTH + '-15T20:00:00' });
run('exams/' + ID + '.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm9-ss-space': 'q01 q02 q03 q04 q05',
  'm9-ss-prob': 'q06 q07 q08 q09 q10 q11',
  'm9-ia-def': 'q12 q13 q14 q15 q16',
  'm9-ia-apply': 'q17 q18 q19 q20 q21 q22'
};
const LESSONS = ['m9-sample-space', 'm9-inscribed-angles'];
const FIG_IDS = 'q02 q06 q11 q12 q13 q14 q15 q17 q19 q20 q22 tl2'.split(' ');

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
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 6, 5, 6]);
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

/* ---------- Bài 25–26 ---------- */
const FACE = [1, 2, 3, 4, 5, 6];
const pairs = (a, b) => a.flatMap((x) => (b || a).map((y) => [x, y]));
const chance = (all, ok) => all.filter(ok).length / all.length;
test('q01–q05: random experiments and sample spaces', () => {
  assert.match(right('q01'), /Bốc một thẻ trong hộp kín/);
  assert.equal(els(FIGS.q02.svg, 'path', 'road').length, 3 + 4); numbers('q02', 3 * 4, [3 + 4, 4, 2 * 12]);
  const eight = Array.from({ length: 8 }, (_, i) => i); numbers('q03', pairs(eight).filter(([a, b]) => a < b).length, [pairs(eight).filter(([a, b]) => a !== b).length, pairs(eight).length, 8 * 2]);
  const all = pairs(['M', 'N', 'P']).filter(([a, b]) => a !== b).map((x) => x.join('')), miss = all.filter((x) => !['MN', 'MP', 'NP'].includes(x));
  assert.deepEqual(miss, ['NM', 'PM', 'PN']); assert.equal(right('q04'), 'Thiếu các kết quả NM, PM, PN');
  assert.match(right('q05'), /không đồng khả năng/); assert.match(Q.q05.explain.vi, /xác suất là 1\/5/);
});

test('q06–q11: probability of an event', () => {
  const two = pairs(FACE), on = els(FIGS.q06.svg, 'rect', 'on').map((r) => r['data-r'] + r['data-c']).sort();
  const E6 = { 'Số lớn nhất trong hai lần gieo là 4': ([a, b]) => Math.max(a, b) === 4, 'Có ít nhất một lần gieo ra số 4': ([a, b]) => a === 4 || b === 4, 'Cả hai lần đều ra số không quá 4': ([a, b]) => a <= 4 && b <= 4, 'Tích hai số chấm bằng 4': ([a, b]) => a * b === 4 };
  only('q06', (t) => JSON.stringify(two.filter(E6[t]).map((x) => x.join('')).sort()) === JSON.stringify(on)); near(chance(two, E6[right('q06')]), 7 / 36);
  const list = Array.from({ length: 40 }, (_, i) => 21 + i); assert.equal(list[39], 60); const n = list.filter((v) => Number.isInteger(Math.sqrt(v))).length;
  numbers('q07', n / 40, [n / (60 - 21), (n + 1) / 40, (n - 1) / 40]);
  const d = pairs([1, 2, 3, 4]), same = ([a, b]) => a === b; numbers('q08', chance(d, same), [1 / 16, 1 - chance(d, same), chance(d.filter(([a, b]) => a <= b), same)]);
  assert.deepEqual(d.filter(([a, b]) => a + b === 5).map((x) => x.join('')), ['14', '23', '32', '41']); assert.match(right('q09'), /bỏ sót 4 \+ 1 và 3 \+ 2/);
  const box = Array.from({ length: 24 }, (_, i) => i + 1), by8 = (k) => k % 8 === 0, ratio = chance(box.filter((k) => k % 2 === 0), by8) / chance(box, by8); assert.equal(ratio, 2); assert.equal(right('q10'), 'Tăng gấp 2 lần');
  const v = [0, 1, 2, 3, 4, 5], seg = pairs(v).filter(([a, b]) => a < b), side = ([a, b]) => (b - a) % 6 === 1 || (b - a) % 6 === 5;
  numbers('q11', chance(seg, (s) => !side(s)), [chance(seg, side), 9 / 30, 9 / 36]); const hex = els(FIGS.q11.svg, 'circle', 'corner').map(at); assert.equal(hex.length, 6); hex.forEach((p, i) => near(dist(p, hex[(i + 1) % 6]), dist(hex[0], hex[1]), 0.05));
});

/* ---------- Bài 27: góc và cung đo lại từ hình ---------- */
/** Các điểm có tên trong hình, kèm tâm đường tròn. */
function points(id) {
  const P = {}; for (const c of els(FIGS[id].svg, 'circle', 'pt')) P[c.class.split(' ')[1]] = at(c);
  P.o = at(els(FIGS[id].svg, 'circle', 'ring')[0]); P.r = +els(FIGS[id].svg, 'circle', 'ring')[0].r;
  for (const [k, p] of Object.entries(P)) if (/^[A-NP-Z]$/.test(k)) near(dist(p, P.o), P.r, 0.05, id + ' ' + k + ' on the circle');
  return P;
}
const ang = (P, s) => angle(P[s[1]], P[s[0]], P[s[2]]);
test('q12–q16: arcs, central and inscribed angles', () => {
  const m = points('q12'); assert.ok(ang(m, 'MNP') > 30 && m.N[1] < m.o[1]); assert.equal(right('q12'), 'Cung MP không chứa N');
  let P = points('q13'); near(ang(P, 'ABC'), 34, 0.1); near(ang(P, 'AoC'), 68, 0.1); numbers('q13', 2 * 34, [34, 34 / 2, 180 - 34]);
  P = points('q14'); near(ang(P, 'PRQ'), 55, 0.1); near(ang(P, 'PSQ'), (360 - 2 * 55) / 2, 0.1); assert.match(right('q14'), /hai cung PQ khác nhau/); assert.match(Q.q14.explain.vi, /∠PSQ = 125°/);
  P = points('q15'); near(ang(P, 'BAC'), 28, 0.1); near(ang(P, 'ABD'), 41, 0.1); near(ang(P, 'BDC'), 28, 0.1); numbers('q15', 28, [41, 2 * 28, 28 + 41]);
  numbers('q16', (110 - 80) / 2, [30, 2 * 30, 0]);
});

test('q17–q22: using inscribed angles', () => {
  let P = points('q17'); near(ang(P, 'ACB'), 90, 0.1); near(dist(P.C, P.A) / dist(P.C, P.B), 21 / 28, 0.01); near(dist(P.A, P.B), 2 * P.r, 0.05);
  numbers('q17', Math.hypot(21, 28) / 2, [Math.hypot(21, 28), (21 + 28) / 2, 28 / 2]);
  const star = [0, 1, 2, 3, 4].map((k) => [Math.cos(k * 72 * Math.PI / 180), Math.sin(k * 72 * Math.PI / 180)]); near(angle(star[0], star[2], star[3]), 36, 1e-6);
  near(angle(star[0], star[1], star[4]), 108, 1e-6); numbers('q18', 36, [72, 108, 180 / 3]);
  P = points('q19'); near(ang(P, 'OAB'), 25, 0.1); near(ang(P, 'ACB'), 65, 0.1); numbers('q19', (180 - 2 * 25) / 2, [25, 180 - 2 * 25, 2 * 25]);
  P = points('q20'); near(ang(P, 'ADC'), 32, 0.1); near(ang(P, 'CAB'), 58, 0.1); near(dist(P.A, P.B), 2 * P.r, 0.05); numbers('q20', 90 - 32, [32, 2 * 32, 180 - 2 * 32]);
  assert.equal(right('q21'), '∠MPN = 90°');
  P = points('q22'); near(P.A[1], P.B[1], 0.05); near(P.C[1], P.D[1], 0.05); near(ang(P, 'ABC'), 25, 0.1); near(ang(P, 'BCD'), 25, 0.1); near(ang(P, 'BoD'), 50, 0.1); numbers('q22', 2 * 25, [25, 25 / 2, 180 - 25]);
});

test('written problems: answers recomputed', () => {
  const beats = { K: 'G', B: 'K', G: 'B' }, all = pairs(['K', 'B', 'G']).map((x) => x.join(''));
  assert.equal(all.length, 9); assert.ok(W.tl1.solution.vi.includes(`Ω = {${all.join('; ')}}`)); assert.ok(W.tl1.solution.en.includes(`Ω = {${all.join('; ').replace(/K/g, 'S').replace(/B/g, 'R').replace(/G/g, 'P')}}`));
  const bWin = all.filter((x) => beats[x[1]] === x[0]), aWin = all.filter((x) => beats[x[0]] === x[1]); assert.ok(W.tl1.solution.vi.includes(bWin.join(', '))); assert.ok(W.tl1.solution.vi.includes(aWin.join(', '))); assert.deepEqual([aWin.length, bWin.length, 9 - aWin.length - bWin.length], [3, 3, 3]);
  const P = points('tl2'), k = 13 / dist(P.A, P.B); near(dist(P.A, P.C) * k, 5, 0.01); near(dist(P.B, P.C) * k, 12, 0.01); near(ang(P, 'ACB'), 90, 0.1); near(ang(P, 'ACD'), 45, 0.1); near(ang(P, 'ABD'), 45, 0.1); near(ang(P, 'AOD'), 90, 0.1); near(dist(P.A, P.D) * k, Math.sqrt(84.5), 0.01);
  assert.equal(Math.sqrt(84.5).toFixed(1), '9.2'); for (const s of ['= √144 = 12', '∠ABD = 45°', '∠AOD = 2 · 45° = 90°', '√84,5 ≈ 9,2']) assert.ok(W.tl2.solution.vi.includes(s), s);
});

test('no picture shows the answer', () => {
  for (const [id, no] of Object.entries({ q02: /12/, q06: /lớn nhất|greatest/i, q13: /\d/, q14: /\d/, q15: /\d/, q17: /17[.,]5|35/, q19: /\d/, q20: /\d/, q22: /\d/, tl2: /\d/ })) for (const lang of ['vi', 'en']) assert.doesNotMatch(words(id, lang).join(' ') + ' ' + FIGS[id].alt[lang], no, id);
});
