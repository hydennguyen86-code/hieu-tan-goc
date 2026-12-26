/* Đề "Thi thử tháng 3 · Toán 8" (exams/toan8-t3.js): cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-03-15T20:00:00' });
run('exams/toan8-t3.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-t3'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm8-pr-classic': 'q01 q02 q03 q04 q05',
  'm8-pr-experiment': 'q06 q07 q08 q09 q10',
  'm8-sm-cases': 'q11 q12 q13 q14 q15 q16',
  'm8-sm-ratio': 'q17 q18 q19 q20 q21 q22'
};
const LESSONS = ['m8-probability', 'm8-similar'];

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
test('toan8-t3: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.final, E.minutes], ['toan8', 8, 3, undefined, 45]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 5, 6, 6]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  for (const w of E.written) {
    assert.equal(w.points, 1.5, w.id);
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /Tự chấm:.*Đúng hết.*Đúng một phần.*Chưa đúng/); assert.match(w.solution.en, /Mark yourself:.*All right.*Partly right.*Not yet right/);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-02-28T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-03-01T00:00:00')), 'new');
});

test('every skill of the lessons in scope is asked; review links point to the lesson of the skill', () => {
  const of = {}; for (const [skill, ids] of Object.entries(TAGS)) for (const id of ids.split(' ')) { assert.ok(!of[id], id); of[id] = skill; }
  assert.deepEqual(Object.keys(of).sort(), [...ITEMS.map((it) => it.key)].sort());
  const table = KL.skillMap.toan8.filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual([...table.map((s) => s.id)].sort(), Object.keys(TAGS).sort(), 'all skills of the lessons');
  for (const it of ITEMS) assert.equal(it.question.review, table.find((s) => s.id === of[it.key]).lesson, it.key);
  assert.deepEqual([...E.written.map((w) => w.review)], LESSONS);
  const joined = KL.skillMap.tags['exam:toan8-t3'];   // sau khi điều phối nối bảng tags thì phải khớp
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

/* ---------- Chương VIII ---------- */
test('q01–q05: probability as a ratio', () => {
  const prime = (n) => n > 1 && Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0).length === 2;
  const wheel = [...FIGS.q01.svg.matchAll(/<g class="num"><text[^>]*>(\d+)</g)].map((m) => +m[1]), P = wheel.filter(prime).length;
  assert.equal(wheel.length, 9);
  numbers('q01', P / 9, [(P - 1) / 9, (P + 1) / 9, wheel.filter((n) => n % 2).length / 9]);
  const cards = Array.from({ length: 38 - 15 + 1 }, (_, i) => 15 + i), six = cards.filter((n) => n % 6 === 0).length;
  numbers('q02', six / cards.length, [six / (38 - 15), six / 38, Array.from({ length: 38 }, (_, i) => i + 1).filter((n) => n % 6 === 0).length / cards.length]);
  const tosses = ['SS', 'SN', 'NS', 'NN'], count = [0, 1, 2].map((k) => tosses.filter((t) => t.split('S').length - 1 === k).length);
  assert.deepEqual(count, [1, 2, 1]); assert.match(right('q03'), /không đồng khả năng/);
  assert.match(Q.q03.explain.vi, /2\/4 = 1\/2/);
  numbers('q04', 24 - 24 * 3 / 8, [24 * 3 / 8, 24 - 3, 8 - 3]);
  // q05: với mỗi điều kiện, thử mọi hộp (trắng, vàng từ 1 đến 40) xem xác suất có duy nhất không
  const conds = { 'Có tất cả 20 quả bóng trong hộp': (t, v) => t + v === 20, 'Số bóng trắng gấp đôi số bóng vàng': (t, v) => t === 2 * v, 'Có đúng 12 quả bóng trắng': (t) => t === 12, 'Bóng trắng nhiều hơn bóng vàng 4 quả': (t, v) => t === v + 4 };
  only('q05', (text) => {
    const seen = new Set(); assert.ok(conds[text], text);
    for (let t = 1; t <= 40; t++) for (let v = 1; v <= 40; v++) if (conds[text](t, v)) seen.add((t / (t + v)).toFixed(9));
    return seen.size === 1;
  });
});

test('q06–q10: experimental probability, read from the chart and the tables', () => {
  const bars = els(FIGS.q06.svg, 'rect', 'bar').map((b) => +b.width), k = [14, 21, 9, 6];
  assert.deepEqual(bars.map((w) => w / bars[0] * 14).map((v) => Math.round(v * 1e6) / 1e6), k);
  for (const n of k) assert.ok(words('q06').includes(String(n)));
  const n = k.reduce((a, b) => a + b); assert.equal(n, 50);
  numbers('q06', (k[2] + k[3]) / n, [k[2] / n, k[3] / n, (k[1] + k[2] + k[3]) / n]);
  const cells = (id) => { const c = {}; for (const [, r, col, v] of FIGS[id].svg.matchAll(/<g class="count" data-row="(\d)" data-col="(\d)"><text[^>]*>(\d+)</g)) (c[r] = c[r] || {})[col] = +v; return Object.values(c).map((x) => Object.values(x)); };
  const caps = cells('q07'); assert.deepEqual(caps, [[20, 14], [50, 29], [400, 236]]);
  const rate = caps.map(([a, b]) => b / a), best = caps.map((c) => c[0]).indexOf(Math.max(...caps.map((c) => c[0])));
  numbers('q07', rate[best], [Math.max(...rate), 1 / 2, Math.round((rate[0] + rate[1] + rate[2]) / 3 * 100) / 100]);
  near((14 + 29 + 236) / (20 + 50 + 400), 0.59, 0.005); assert.equal(14 + 29 + 236, 279);
  const p = 56 / 80; numbers('q08', 350 / p, [350 * p, 350 + (80 - 56), 350 * (1 + 1 - p)]);
  assert.equal(15 / 60, 1 / 4); assert.equal(60 / 6, 10); assert.match(right('q09'), /thực nghiệm là 1\/4, còn xác suất vẫn là 1\/6/);
  const [[rj, rn], [dj, dn]] = cells('q10'), all = rj + rn + dj + dn; assert.equal(all, 200);
  numbers('q10', rj / (rj + rn), [rj / all, (rj + dj) / all, rj / (rj + dj)]);
});

/* ---------- Chương IX ---------- */
test('q11–q16: the similarity cases', () => {
  numbers('q11', 180 - 48 - 77, [77, 48 + 77, 48]);
  only('q12', (t) => { const s = t.match(/\d+/g).map(Number).sort((a, b) => a - b); assert.ok(s[0] + s[1] > s[2], t); return Math.abs(s[0] / 6 - s[1] / 9) < 1e-9 && Math.abs(s[1] / 9 - s[2] / 12) < 1e-9; });
  const s13 = { AB: 4, AC: 7, BC: cosine(4, 7, 65), EF: 6, DE: 10.5, DF: cosine(6, 10.5, 65) };
  only('q13', (t) => similar(t, s13));
  // q14: góc xen giữa là đỉnh chung của hai cạnh đã biết
  assert.equal(8 / 6, 12 / 9); const common = (a, b) => [...a].find((c) => b.includes(c));
  only('q14', (t) => { const [, a, b] = t.match(/Góc (\w) = góc (\w)/); return a === common('AB', 'BC') && b === common('DE', 'EF'); });
  const s15 = { AB: 5, BC: 6, AC: 18 - 5 - 6, MN: 10, NP: 14, MP: 36 - 10 - 14 };
  only('q15', (t) => t.includes('∽') && similar(t, s15));
  const [T] = els(FIGS.q16.svg, 'polygon', 'tri').map(pts), [A, B, C] = T, [D, E1] = ends(els(FIGS.q16.svg, 'line', 'de')[0]), [E2, F] = ends(els(FIGS.q16.svg, 'line', 'ef')[0]);
  assert.deepEqual(E1, E2); near(D[1], E1[1], 1e-6, 'DE ∥ BC'); near((F[0] - E1[0]) * (B[1] - A[1]) - (F[1] - E1[1]) * (B[0] - A[0]), 0, 1, 'EF ∥ AB');
  const ratios = (p, q) => { const r = [[0, 1], [1, 2], [0, 2]].map(([i, j]) => dist(p[i], p[j]) / dist(q[i], q[j])); return Math.max(...r) - Math.min(...r) < 1e-3; };
  assert.ok(ratios([A, D, E1], T) && ratios([E1, F, C], T) && ratios([A, D, E1], [E1, F, C])); assert.equal(right('q16'), 'Cả ba tam giác');
});

test('q17–q22: the similarity ratio and lengths', () => {
  const heron = (a, b, c) => { const s = (a + b + c) / 2; return Math.sqrt(s * (s - a) * (s - b) * (s - c)); }, ang = (a, b, c) => Math.acos((b * b + c * c - a * a) / (2 * b * c));
  const m = { 'Chu vi của tam giác': (a, b, c) => a + b + c, 'Số đo ba góc': ang, 'Diện tích của tam giác': heron, 'Hiệu độ dài hai cạnh': (a, b) => b - a };
  only('q17', (t) => { assert.ok(m[t], t); return Math.abs(m[t](5, 6, 7) - m[t](15, 18, 21)) < 1e-9; });
  numbers('q18', 2 / 3 * 3 / 4, [2 / 3 + 3 / 4, 2 / 3 / (3 / 4), 1 / (2 / 3 * 3 / 4)]);
  numbers('q19', 10 * (8 + 12) / 8, [10 * 12 / 8, 10 + 12, 10 * 8 / 20]);
  // q20: EF chỉ phụ thuộc dữ kiện; DF đổi theo CA (CA có thể từ 3 đến 15)
  const DF = (ca) => ca * 8 / 6; assert.equal(9 * 8 / 6, 12); assert.notEqual(DF(7), DF(10)); assert.equal(right('q20'), 'Chỉ tính được EF');
  const median = (a, b, c) => Math.sqrt((2 * b * b + 2 * c * c - a * a) / 4);   // trung tuyến ứng với cạnh a
  near(median(7.5, 12, 9) / median(5, 8, 6), 9 / 6, 1e-9, 'median ratio'); assert.ok(8 > 6 / 2, 'AM = 8 is possible');
  numbers('q21', 8 * 9 / 6, [8 + 3, 8 * 6 / 9, 9 * 2]);
  numbers('q22', 48 * 60 / 36, [48 + 24, 48 * (36 + 60) / 36, 48 * 36 / 60]);
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const x = (30 - 9) / 3, y = 2 * x; assert.deepEqual([x, y], [7, 14]);
  near(y / 30, 7 / 15); near((9 + x) / 30, 8 / 15); assert.equal(27 / 50, 0.54); near(240 * y / 30, 112);
  for (const s of ['x + 2x = 30 − 9 = 21', '14/30 = 7/15', '16/30 = 8/15', '27/50 = 0,54', '240 · 7/15 = 112']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const MP = 4 + 5, MN = Math.sqrt(4 * MP), NK = 7.5 * MN / MP; assert.deepEqual([MN, NK], [6, 5]);
  assert.ok(similar('△MNK ∽ △MPN', { MN, KN: NK, KM: 4, MP, NP: 7.5 }));
  for (const s of ['MN² = 4 · 9 = 36, vậy MN = 6 cm', 'NK = 7,5 · 2/3 = 5 (cm)']) assert.ok(W.tl2.solution.vi.includes(s), s);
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
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q06', 'q07', 'q10', 'q13', 'q16', 'q19', 'q22', 'tl2']);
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
  for (const [id, no] of Object.entries({ q06: ['0.3', '50'], q07: ['0.59'], q10: ['40', '0.7'], q19: ['25', '20'], q22: ['80', '96'], tl2: ['6', '9'] })) {
    for (const lang of ['vi', 'en']) for (const n of no) {
      const re = new RegExp('(^|[^\\d,.])' + n.replace('.', lang === 'vi' ? ',' : '\\.') + '($|[^\\d.,]|[.,](?!\\d))');
      assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
      for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
    }
  }
});

test('q01, q13, q19, q22, tl2 are drawn to scale', () => {
  const S = els(FIGS.q01.svg, 'path', 'sector'); assert.equal(S.length, 9);
  for (const s of S) { const n = s.d.match(/-?\d+(\.\d+)?/g).map(Number); near(angle([n[0], n[1]], [n[2], n[3]], [n[n.length - 2], n[n.length - 1]]), 40, 0.05, 'equal sectors'); }
  const [t, v] = els(FIGS.q13.svg, 'polygon', 'tri').map(pts), k = dist(t[0], t[2]) / 7;
  near(dist(t[0], t[1]) / k, 4, 0.02); near(angle(t[0], t[1], t[2]), 65, 0.1); near(dist(v[1], v[2]) / k, 6, 0.02); near(dist(v[0], v[1]) / k, 10.5, 0.02); near(angle(v[1], v[0], v[2]), 65, 0.1);
  const [[A, B, C]] = els(FIGS.q19.svg, 'polygon', 'tri').map(pts), [m, n] = ends(els(FIGS.q19.svg, 'line', 'mn')[0]), u = dist(A, C) / 20;
  near(dist(B, C) / u, 25, 0.01); near(dist(A, n) / u, 8, 0.01); near(dist(n, C) / u, 12, 0.01); near(dist(m, n) / u, 10, 0.01); near(m[1], n[1], 1e-6);
  const [top] = els(FIGS.q22.svg, 'line', 'top'), [ad, bc] = els(FIGS.q22.svg, 'line', 'leg').map(ends), [O] = els(FIGS.q22.svg, 'circle'), o = [+O.cx, +O.cy], c = len(top) / 48;
  near(dist(ad[0], o) / c, 36, 0.02); near(dist(o, ad[1]) / c, 60, 0.02); near(dist(bc[0], o) / c, 36, 0.02); near(dist(ad[1], bc[1]) / c, 80, 0.02); near(dist(...ad) / c, 96, 0.02, 'O on AD');
  const [[Mm, N, P]] = els(FIGS.tl2.svg, 'polygon', 'tri').map(pts), [, K] = ends(els(FIGS.tl2.svg, 'line', 'nk')[0]), z = dist(Mm, P) / 9;
  near(dist(Mm, N) / z, 6, 0.01); near(dist(N, P) / z, 7.5, 0.01); near(dist(Mm, K) / z, 4, 0.01); near(dist(N, K) / z, 5, 0.01); near(angle(N, Mm, K), angle(P, Mm, N), 0.05); assert.equal(els(FIGS.tl2.svg, 'path', 'angle').length, 2);
});
