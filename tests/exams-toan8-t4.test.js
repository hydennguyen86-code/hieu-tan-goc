/* Đề "Thi thử tháng 4 · Toán 8" (exams/toan8-t4.js): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-04-15T20:00:00' });
run('exams/toan8-t4.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-t4'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm8-py-theorem': 'q01 q02 q03 q04 q05 q06',
  'm8-py-apply': 'q07 q08 q09 q10 q11',
  'm8-sr-right': 'q12 q13 q14 q15 q16 q17',
  'm8-sr-figures': 'q18 q19 q20 q21 q22'
};
const LESSONS = ['m8-pythagoras', 'm8-similar-right'];

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Số đứng đầu một phương án: "Khoảng 245 lần" -> 245; "√65 cm" -> √65; "16/3 cm" -> 16/3; "0,59 vì…" -> 0.59. */
function num(text) {
  const m = text.replace(/^(Khoảng|About) /, '').match(/^(√)?(\d+(?:[.,]\d+)?)(?:\/(\d+))?/);
  assert.ok(m, 'number in ' + text);
  const v = +m[2].replace(',', '.') / (m[3] ? +m[3] : 1);
  return m[1] ? Math.sqrt(v) : v;
}
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại; vi và en cùng giá trị; mọi giá trị khác nhau. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  Q[id].options.forEach((o) => near(num(o.text.vi), num(o.text.en), 1e-9, id + ' vi = en'));
  const wrong = Q[id].options.filter((o) => !o.correct).map((o) => num(o.text.vi)).sort((a, b) => a - b), want = [...mistakes].sort((a, b) => a - b);
  assert.equal(wrong.length, want.length, id);
  wrong.forEach((v, i) => { near(v, want[i], 1e-9, id + ' mistake'); assert.ok(Math.abs(v - answer) > 1e-6, id + ' wrong option is wrong'); });
}
/** Đúng một phương án thoả mãn điều kiện, và đó là phương án đúng. */
function only(id, ok) { for (const o of Q[id].options) assert.equal(ok(o.text.vi), o.correct === true, id + ' ' + o.text.vi); }
/** "△ABC ∽ △EFD" với độ dài các cạnh: ba tỉ số cạnh tương ứng bằng nhau? */
function similar(text, side) {
  const [, a, b] = text.match(/△([A-Z]{3}) ∽ △([A-Z]{3})/), L = (t, i, j) => side[[t[i], t[j]].sort().join('')];
  const r = [[0, 1], [1, 2], [0, 2]].map(([i, j]) => { assert.ok(L(a, i, j) > 0 && L(b, i, j) > 0, text); return L(a, i, j) / L(b, i, j); });
  return Math.abs(r[0] - r[1]) < 1e-9 && Math.abs(r[1] - r[2]) < 1e-9;
}
const cosine = (a, b, deg) => Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(deg * Math.PI / 180));

/* ---------- khung ---------- */
test('toan8-t4: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['toan8', 8, 4, undefined, 45]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [6, 5, 6, 5]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  for (const w of E.written) {
    assert.equal(w.points, 1.5, w.id);
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /Tự chấm:.*Đúng hết.*Đúng một phần.*Chưa đúng/); assert.match(w.solution.en, /Mark yourself:.*All right.*Partly right.*Not yet right/);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-03-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-04-01T00:00:00')), 'new');
});

test('every skill of the lessons in scope is asked; review links point to the lesson of the skill', () => {
  const of = {}; for (const [skill, ids] of Object.entries(TAGS)) for (const id of ids.split(' ')) { assert.ok(!of[id], id); of[id] = skill; }
  assert.deepEqual(Object.keys(of).sort(), [...ITEMS.map((it) => it.key)].sort());
  const table = KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual([...table.map((s) => s.id)].sort(), Object.keys(TAGS).sort(), 'all skills of the lessons');
  for (const it of ITEMS) assert.equal(it.question.review, table.find((s) => s.id === of[it.key]).lesson, it.key);
  assert.deepEqual([...E.written.map((w) => w.review)], LESSONS);
  const joined = KL.skillMap.tags['exam:toan8-t4'];   // sau khi điều phối nối bảng tags thì phải khớp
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

test('feedback on a wrong option never gives the answer; number style follows each language', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang].replace(/^(Khoảng|About) /, ''), esc = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|[^\\p{L}\\d,.])' + esc + '($|[^\\p{L}\\d])', 'u');
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 15, it.key);
      if (o.correct) assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi!|Chính xác!|Correct!)/, it.key);
      else assert.doesNotMatch(o.feedback[lang], re, it.key + ' ' + lang + ' gives away ' + ans);
    }
  }
  const en = [], vi = [];
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (k === 'svg') continue; if (typeof x[k] === 'string') { if (k === 'en') en.push(x[k]); if (k === 'vi') vi.push(x[k]); } else walk(x[k]); } })(JSON.parse(JSON.stringify(E)));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  for (const s of vi) { assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s); assert.doesNotMatch(s, /lũy|học kì/); }
});

/* ---------- Bài 35 ---------- */
test('q01–q06: the Pythagorean theorem', () => {
  // q01: cạnh huyền của △DKE là cạnh dài nhất đo trên hình
  const [[D, E1, F]] = els(FIGS.q01.svg, 'polygon', 'tri').map(pts), [, K] = ends(els(FIGS.q01.svg, 'line', 'alt')[0]), P = { D, E: E1, F, K };
  near(angle(D, E1, F), 90, 0.05); near(angle(K, D, E1), 90, 0.05);
  const inTri = ['DE', 'DK', 'EK'].sort((a, b) => dist(P[b[0]], P[b[1]]) - dist(P[a[0]], P[a[1]])); assert.equal(right('q01'), inTri[0]);
  numbers('q02', Math.sqrt(90 - 26), [90 - 26, Math.sqrt(90 + 26), (90 - 26) / 4]);
  const BC = Math.hypot(4, 7); numbers('q03', Math.hypot(BC, 4), [BC, 4 + 7 + 4, Math.sqrt(7 ** 2 - 4 ** 2 + 4 ** 2)]);
  numbers('q04', Math.hypot(5, 12), [Math.hypot(10, 24), 5 + 12, Math.sqrt(12 ** 2 - 5 ** 2)]);
  assert.equal(11 ** 2 - 5 ** 2, 96); assert.equal((11 - 5) ** 2, 36); near(Math.sqrt(96), 9.8, 0.01); assert.match(right('q05'), /^Đổi 11² − 5² thành \(11 − 5\)²$/);
  numbers('q06', 12 ** 2 / 2, [12 ** 2, (12 / 2) ** 2, 2 * 12 ** 2]);
});

test('q07–q11: the converse and practical uses', () => {
  const s = { MN: 33, NP: 56, MP: 65 }, vertex = Object.fromEntries([['N', 'MP'], ['P', 'MN'], ['M', 'NP']].map(([v, opp]) => [v, 2 * s[opp] ** 2 === s.MN ** 2 + s.NP ** 2 + s.MP ** 2]));
  assert.equal(33 ** 2 + 56 ** 2, 4225); assert.equal(65 ** 2, 4225);
  only('q07', (t) => { const m = t.match(/vuông tại (\w)/); return m ? vertex[m[1]] : false; });
  assert.equal(Math.hypot(4.5, 6), 7.5); const deg = Math.acos((4.5 ** 2 + 6 ** 2 - 7.3 ** 2) / (2 * 4.5 * 6)) * 180 / Math.PI;
  assert.ok(deg < 90 && deg > 80); assert.equal(right('q08'), 'Góc O nhỏ hơn 90°');
  const h1 = Math.sqrt(6.5 ** 2 - 2.5 ** 2), h2 = Math.sqrt(6.5 ** 2 - (2.5 + 1.4) ** 2); near(h2, 5.2);
  numbers('q09', h1 - h2, [1.4, h2, h1]);
  const a = 8 * 15 / 60, b = 6 * 15 / 60; numbers('q10', Math.hypot(a, b), [a + b, Math.hypot(8, 6), a - b]);
  // q11: ba điều còn lại đúng với mọi hình chữ nhật có đường chéo 100; rộng = 4/3 cao cho đúng một hình
  const h = Math.sqrt(100 ** 2 / (1 + 16 / 9)); near(h, 60); near(4 / 3 * h, 80); near(Math.hypot(28, 96), 100); near(Math.hypot(60, 80), 100);
  assert.equal(right('q11'), 'Chiều rộng bằng 4/3 chiều cao');
});

/* ---------- Bài 36 ---------- */
test('q12–q17: similar right triangles', () => {
  const AC = Math.sqrt(39 ** 2 - 15 ** 2); assert.equal(AC, 36); assert.equal(15 / 10, AC / 24); assert.notEqual(15 / 10, 39 / 24); near(39 / Math.hypot(10, 24), 1.5);
  assert.match(right('q12'), /^Đồng dạng, vì tính ra AB\/DE = AC\/DF$/);
  const [ab, ac] = [3, 5], bc = Math.hypot(ab, ac), ah = ab * ac / bc;
  only('q13', (t) => similar(t, { AB: ab, AC: ac, AH: ah, BH: ab * ab / bc, CH: ac * ac / bc }));
  numbers('q14', Math.sqrt(5 * (5 + 15)), [Math.sqrt(5 * 15), 5 * (5 + 15), 5 + 15]);
  near(5 ** 2 + 5 * 15, 10 ** 2, 1e-9, 'BH² + AH² = AB²');
  const x = 6 * 1.6 / (4.8 - 1.6); near(x / (x + 6), 1.6 / 4.8); numbers('q15', x, [6 * 1.6 / 4.8, 6 + x, 6 - (4.8 - 1.6)]);
  numbers('q16', 100 * 30 / 8 / 100, [(100 + 30 - 8) / 100, 8 * 30 / 100, 100 * 30 / 10 / 100]);
  // q17: 9 và 18 cùng vai trò thì đồng dạng; khác vai trò thì không
  const legs = (a, b, hyp) => hyp ? [a, Math.sqrt(b * b - a * a)] : [a, b], shape = (l) => Math.min(...l) / Math.max(...l);
  near(shape(legs(5, 9, true)), shape(legs(10, 18, true))); near(shape(legs(5, 9, false)), shape(legs(10, 18, false))); assert.ok(Math.abs(shape(legs(5, 9, true)) - shape(legs(10, 18, false))) > 0.05);
  assert.match(right('q17'), /^Chưa chắc/);
});

/* ---------- Bài 37 ---------- */
test('q18–q22: similar figures', () => {
  numbers('q18', 40 * 1.5 ** 2, [40 * 1.5, 40 + 1.5, 40 * 1.5 * 2]);
  // q19: đo từng hình chữ L trên hình (rộng, cao, dày đứng, dày ngang)
  const L = els(FIGS.q19.svg, 'polygon', 'ell').map(pts).map((p) => [p[5][0] - p[0][0], p[0][1] - p[1][1], p[2][0] - p[1][0], p[5][1] - p[4][1]]); assert.equal(L.length, 5);
  only('q19', (t) => { const r = L[+t.match(/\d/)[0]].map((v, i) => v / L[0][i]); return Math.max(...r) - Math.min(...r) < 1e-9; });
  numbers('q20', (4 + 6) / 4, [6 / 4, 4 / (4 + 6), 6]);
  assert.notEqual((24 + 6) / 24, (18 + 6) / 18); assert.equal((24 + 6) / 24, 5 / 4); assert.equal((18 + 6) / 18, 4 / 3); assert.match(right('q21'), /^Không, vì 30\/24 khác 24\/18$/);
  assert.equal(4 * 4, 2 * 8); assert.match(right('q22'), /^Hai hình bằng nhau thì đồng dạng/);
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const BD = Math.hypot(8, 6); assert.equal(BD, 10); assert.equal(BD ** 2 + 24 ** 2, 26 ** 2); assert.equal(26 ** 2, 676); assert.equal(8 * 6 / 2 + BD * 24 / 2, 144);
  for (const s of ['8² + 6² = 100', 'BD = 10 m', '100 + 576 = 676', 'ở đỉnh D', '24 + 120 = 144 (m²)']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const bd = Math.hypot(20, 15), AH = 15 * 20 / bd, BH = 20 * 20 / bd; assert.deepEqual([bd, AH, BH], [25, 12, 16]);
  assert.ok(similar('△AHB ∽ △BCD', { AH, BH, AB: 20, BC: 15, CD: 20, BD: bd })); assert.equal(AH * bd, 20 * 15); assert.equal(Math.hypot(AH, BH), 20);
  for (const s of ['BD = 25 cm', 'AH = 15 · 4/5 = 12 (cm)', 'BH = 20 · 4/5 = 16 (cm)']) assert.ok(W.tl2.solution.vi.includes(s), s);
});

/* ---------- hình ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const pts = (p) => p.points.split(' ').map((s) => s.split(',').map(Number));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const len = (l) => dist(...ends(l));
const angle = (V, P, R) => { const a = [P[0] - V[0], P[1] - V[1]], b = [R[0] - V[0], R[1] - V[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / Math.hypot(...a) / Math.hypot(...b)) * 180 / Math.PI; };
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));
const words = (id, lang) => [...FIGS[id].svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].filter((m) => !(attrs(m[1]).class || '').split(' ').includes(lang === 'en' ? 'vi' : 'en')).map((m) => m[2]);

test('figures: 400 wide, letters at least 20, nothing off the card, no label on another (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q02', 'q03', 'q08', 'q09', 'q13', 'q15', 'q19', 'q20', 'q21', 'tl1', 'tl2']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number);
    assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    for (const a of all) if (!a.class) assert.doesNotMatch(a.t, /\d[.,]\d|[à-ỹđ]/i, id + ' needs vi and en: ' + a.t);
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t ′]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
      });
    }
    for (const l of els(f.svg, 'line')) for (const [x, y] of ends(l)) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line');
    for (const p of els(f.svg, 'polygon')) for (const [x, y] of pts(p)) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' polygon');
  }
});

test('no figure or description shows the answer', () => {
  for (const [id, no] of Object.entries({ q02: ['8', '64'], q03: ['9', '65'], q08: ['7.5', '90'], q09: ['0.8', '5.2', '3.9'], q15: ['3', '9'], q20: ['2.5', '10'], q21: ['30'], tl1: ['10', '144'], tl2: ['25', '12', '16'] })) {
    for (const lang of ['vi', 'en']) for (const n of no) {
      const re = new RegExp('(^|[^\\d,.])' + n.replace('.', lang === 'vi' ? ',' : '\\.') + '($|[^\\d.,]|[.,](?!\\d))');
      assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
      for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
    }
  }
});

test('q02, q03, q08, q09 are drawn to scale', () => {
  const sq = els(FIGS.q02.svg, 'polygon', 'sq').map(pts), side = sq.map((p) => { const s = p.map((a, i) => dist(a, p[(i + 1) % 4])); near(Math.max(...s), Math.min(...s), 0.05); near(angle(p[0], p[1], p[3]), 90, 0.05); return s[0]; });
  near(side[0] ** 2 / side[2] ** 2, 64 / 90, 1e-3); near(side[1] ** 2 / side[2] ** 2, 26 / 90, 1e-3);
  const [[A, B, C], [b, c, D]] = els(FIGS.q03.svg, 'polygon', 'tri').map(pts), k = dist(A, B) / 4;
  assert.deepEqual([b, c], [B, C]); near(dist(A, C) / k, 7, 0.01); near(dist(C, D) / k, 4, 0.01); near(dist(B, D) / k, 9, 0.01); near(angle(A, B, C), 90, 0.05); near(angle(C, B, D), 90, 0.05);
  const [oa, ob] = els(FIGS.q08.svg, 'line', 'side').map(len), [tape] = els(FIGS.q08.svg, 'line', 'tape').map(len); near(ob / oa, 6 / 4.5, 1e-3); near(tape / oa, 7.3 / 4.5, 1e-3);
  const [l1, l2] = els(FIGS.q09.svg, 'line', 'ladder'), u = len(l1) / 6.5, wall = +els(FIGS.q09.svg, 'line', 'wall')[0].x1;
  near(len(l2) / u, 6.5, 0.01); near((l1.x1 - wall) / u, 2.5, 0.01); near((l2.x1 - wall) / u, 3.9, 0.01); near((l2.y2 - l1.y2) / u, 0.8, 0.01);
});

test('q13, q15, q20, q21, tl1, tl2 are drawn to scale', () => {
  const [[A, B, C]] = els(FIGS.q13.svg, 'polygon', 'tri').map(pts), [, H] = ends(els(FIGS.q13.svg, 'line', 'alt')[0]);
  near(angle(A, B, C), 90, 0.05); near(angle(H, A, C), 90, 0.05); near(dist(B, H) + dist(H, C), dist(B, C), 0.01); assert.ok(dist(A, B) < dist(A, C));
  const [post, boy] = els(FIGS.q15.svg, 'line', 'post').map(ends), [sh] = els(FIGS.q15.svg, 'line', 'shadow'), [ray] = els(FIGS.q15.svg, 'line', 'ray').map(ends), k = dist(...post) / 4.8;
  near(dist(...boy) / k, 1.6, 0.01); near((boy[0][0] - post[0][0]) / k, 6, 0.01); near(len(sh) / k, 3, 0.01);
  near((boy[1][0] - ray[0][0]) / (ray[1][0] - ray[0][0]), (boy[1][1] - ray[0][1]) / (ray[1][1] - ray[0][1]), 1e-3, 'the ray passes the top of the head');
  const [big, small] = els(FIGS.q20.svg, 'polygon', 'tri').map(pts), O = els(FIGS.q20.svg, 'circle').map((c) => [+c.cx, +c.cy])[0];
  small.forEach((P, i) => { near((big[i][0] - O[0]) / (P[0] - O[0]), 2.5, 1e-6); near(big[i][1] - O[1], 2.5 * (P[1] - O[1]), 1e-6); }); near(dist(small[0], big[0]) / dist(O, small[0]), 6 / 4, 1e-6);
  const [out] = els(FIGS.q21.svg, 'rect', 'outer'), [inn] = els(FIGS.q21.svg, 'rect', 'inner'), u = inn.width / 24;
  near(inn.height / u, 18); near(out.width / u, 30); near(out.height / u, 24); near((inn.x - out.x) / u, 3); near((inn.y - out.y) / u, 3);
  const [[a, b, c, d]] = els(FIGS.tl1.svg, 'polygon', 'plot').map(pts), z = dist(c, d) / 24;
  near(dist(a, b) / z, 8, 0.01); near(dist(b, c) / z, 26, 0.01); near(dist(d, a) / z, 6, 0.01); near(dist(b, d) / z, 10, 0.01); near(angle(a, b, d), 90, 0.05); near(angle(d, b, c), 90, 0.05);
  const [[p, q, r, s]] = els(FIGS.tl2.svg, 'polygon', 'rect').map(pts), [, h] = ends(els(FIGS.tl2.svg, 'line', 'ah')[0]), y = dist(p, q) / 20;
  near(dist(q, r) / y, 15, 0.01); near(p[0], s[0]); near(q[0], r[0]); near(p[1], q[1]); near(r[1], s[1]); near(dist(p, h) / y, 12, 0.01); near(dist(q, h) / y, 16, 0.01); near(dist(h, s) / y, 9, 0.01, 'H on BD');
});
