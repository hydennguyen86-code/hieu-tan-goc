/* Đề "Thi thử tháng 3 · Toán 6" (exams/toan6-t3.js), Chương VIII, Bài 32–35: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-03-15T20:00:00' });
run('exams/toan6-t3.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan6-t3'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-li-objects': 'q01 q02 q03 q04 q05 q06 q07 q08 q09 q10 q11',
  'm6-li-segments': 'q12 q13 q14 q15 q16 q17 q18 q19 q20 q21 q22',
};
const LESSONS = ['m6-lines'];

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Số đứng đầu một phương án: "3 3/8", "−4/9", "5/(−7)", "4,5 cm", "12 000 000 đồng", "13,8%" (giữ nguyên số phần trăm), "Khoảng 41 cây". */
function num(text, lang) {
  let s = text.replace(/^(Khoảng|About|Vạch|Mark|Chữ số|The digit) /, '').replace(/−/g, '-').replace(/(\d) (?=\d{3}(?!\d|\/))/g, '$1');
  if (lang === 'en') assert.doesNotMatch(s, /\d,\d/, text); else { assert.doesNotMatch(s, /\d\.\d/, text); s = s.replace(/(\d),(\d)/g, '$1.$2'); }
  let m = s.match(/^(-?\d+) (\d+)\/(\d+)/); if (m) return +m[1] + m[2] / m[3];
  m = s.match(/^(-?\d+)\/\(?(-?\d+)\)?/); if (m) return m[1] / m[2];
  m = s.match(/^-?\d+(\.\d+)?/); assert.ok(m, 'no number: ' + text); return +m[0];
}
const texts = (id, lang) => [...Q[id].options].map((o) => o.text[lang || 'vi']);
const right = (id, lang) => Q[id].options.find((o) => o.correct).text[lang || 'vi'];
const wrongs = (id, lang) => [...Q[id].options].filter((o) => !o.correct).map((o) => o.text[lang || 'vi']);
/** Đáp số tính lại từ dữ kiện; mỗi phương án sai dạng số đúng bằng một lỗi đã tính lại (theo thứ tự phương án); kiểm cả vi và en. */
function numbers(id, answer, mistakes, tol) {
  for (const lang of ['vi', 'en']) {
    near(num(right(id, lang), lang), answer, tol || 1e-9, id + ' answer');
    const w = wrongs(id, lang).map((t) => num(t, lang)); assert.equal(w.length, mistakes.length, id);
    w.forEach((v, i) => { near(v, mistakes[i], tol || 1e-9, id + ' mistake ' + i); assert.ok(Math.abs(v - answer) > 1e-6, id + ' second right answer'); });
  }
}
/** Đúng một phương án thoả điều kiện, và đó là phương án đúng. */
function only(id, ok, lang) { for (const o of Q[id].options) assert.equal(!!ok(o.text[lang || 'vi']), o.correct === true, id + ' ' + o.text[lang || 'vi']); }

/* ---------- khung ---------- */
test('toan6-t3: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 3, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 6, 4, 7]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-02-28T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-03-01T00:00:00')), 'new');
});

test('every skill of the lessons is asked, evenly; every question opens the lesson of its skill', () => {
  const real = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual(Object.keys(TAGS).sort(), [...real.map((s) => s.id)].sort());
  const seen = Object.entries(TAGS).flatMap(([s, ids]) => ids.split(' ').map((id) => [id, s]));
  assert.deepEqual(seen.map((x) => x[0]).sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [id, s] of seen) assert.equal(Q[id].review, real.find((r) => r.id === s).lesson, id);
  const count = Object.values(TAGS).map((v) => v.split(' ').length); assert.ok(Math.max(...count) - Math.min(...count) <= 1, count.join());
  for (const w of E.written) assert.ok(LESSONS.includes(w.review), w.id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test('answers are balanced; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) { assert.equal(it.question.options.length, 4, it.key); at[it.question.options.findIndex((o) => o.correct)]++; }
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

test('feedback on a wrong option never gives the answer; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = right(it.key, lang);
    assert.doesNotMatch(it.question.prompt[lang], /câu (?:trên|trước|\d+)|như trên|previous question|question above/i, it.key);
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 12, it.key);
      if (!o.correct) assert.ok(!o.feedback[lang].includes(ans), it.key + ' ' + lang + ' gives away ' + ans);
      assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct|Sai rồi)/, it.key);
    }
  }
  const en = [], vi = [];
  (function walk(x) { for (const k of Object.keys(x || {})) { if (k === 'en' && typeof x[k] === 'string') en.push(x[k]); else if (k === 'vi' && typeof x[k] === 'string') vi.push(x[k]); else if (typeof x[k] === 'object') walk(x[k]); } })(JSON.parse(JSON.stringify(E)));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  for (const s of vi) { assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s); assert.doesNotMatch(s, /con đã|lũy|học kì/i, s); }
});

/* ---------- hình: đọc số đo từ SVG ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const pts = (p) => p.points.split(' ').map((s) => s.split(',').map(Number));
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const len = (l) => dist(...ends(l));
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));
const words = (id, lang) => [...FIGS[id].svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].filter((m) => !(attrs(m[1]).class || '').split(' ').includes(lang === 'en' ? 'vi' : 'en')).map((m) => m[2]);
/** Các điểm có tên trong hình: { A: [x, y], … }. */
const named = (id) => Object.fromEntries(els(FIGS[id].svg, 'circle', 'pt').map((c) => [c['data-name'], [+c.cx, +c.cy]]));

test('figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q02', 'q03', 'q06', 'q07', 'q08', 'q11', 'q12', 'q13', 'q18', 'q19', 'q20', 'q21', 'tl1', 'tl2']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] })), lines = els(f.svg, 'line').filter((l) => l.class !== 'grid');
    for (const a of all) if (!a.class) assert.doesNotMatch(a.t, /\d[.,]\d|[à-ỹđ]/i, id + ' needs vi and en: ' + a.t);
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t ]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s, mid: [x + tw / 2, +a.y - 7] };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
        for (const l of lines) for (let k = 0; k <= 60; k++) {
          const x = +l.x1 + (l.x2 - l.x1) * k / 60, y = +l.y1 + (l.y2 - l.y1) * k / 60;
          assert.ok(!(x > b.l && x < b.r && y > b.top && y < b.bot), id + ` line on "${b.t}"`);
        }
      });
      for (const c of els(f.svg, 'rect', 'cell')) assert.ok(boxes.some((b) => dist(b.mid, [+c.x + c.width / 2, +c.y + c.height / 2]) < 0.6), id + ' text centred in its cell');
    }
    for (const l of lines) for (const [x, y] of ends(l)) assert.ok(x >= 4 && x <= 396 && y >= 4 && y <= h - 4, id + ' line');
  }
});

test('no figure or description shows the answer', () => {
  for (const [id, no] of Object.entries({ q02: ['4'], q12: ['10', '7'], q13: ['10'], q18: ['5,5', '4,5'], q19: ['−2', '2'], q20: ['9'], q21: ['1,3', '2,6'], tl1: ['16', '6'], tl2: ['15', '3', '18', '9', '12'] })) for (const lang of ['vi', 'en']) for (const n of no) {
    const v = lang === 'en' ? n.replace(',', '.') : n, re = new RegExp('(^|[^\\d,./])' + v.replace('.', '\\.') + '($|[^\\d.,/]|[.,](?!\\d))');
    assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
    for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
  }
});

/* ---------- đáp số ---------- */
const cross = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
/** Khoảng cách từ điểm P đến đường thẳng chứa nét vẽ l. */
const off = (P, l) => { const [a, b] = ends(l); return Math.abs(cross(a, b, P)) / dist(a, b); };
const at = (id, order) => { const n = named(id); assert.deepEqual(Object.keys(n).sort((a, b) => n[a][0] - n[b][0]).join(''), order); return n; };

test('q01–q05: points and lines', () => {
  const n = named('q01'), L = Object.fromEntries(['a', 'b', 'c'].map((c) => [c, els(FIGS.q01.svg, 'line', c)[0]])), on = (P, c) => off(n[P], L[c]) < 0.05;
  only('q01', (t) => on(t.slice(-1), 'a') && on(t.slice(-1), 'c'));
  assert.ok(on('P', 'a') && on('P', 'b') && on('Q', 'b') && on('Q', 'c') && on('S', 'a') && !on('S', 'b') && !on('S', 'c'));
  const g = named('q02'), P = Object.values(g), lines = []; assert.equal(P.length, 4);
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (!lines.some(([a, b]) => Math.abs(cross(a, b, P[i])) < 1e-6 && Math.abs(cross(a, b, P[j])) < 1e-6)) lines.push([P[i], P[j]]);
  numbers('q02', lines.length, [6, 3, 2]); for (const k of 'ABC') near(off(g[k], els(FIGS.q02.svg, 'line', 'd')[0]), 0);
  const r = named('q03'); only('q03', (t) => { const [a, b, c] = t.split(', ').map((k) => r[k]); return Math.abs(cross(a, b, c)) < 1e-6; });
  for (const p of Object.values(r)) { assert.equal((p[0] - 40) % 40, 0); assert.equal((224 - p[1]) % 40, 0); }
  numbers('q04', 1 + 1, [3, 1, 4]); assert.equal(right('q05'), 'Ba cọc A, B, C thẳng hàng');
});

test('q06–q11: rays and points between', () => {
  const ray = Object.fromEntries(['x', 'y', 'm', 'n'].map((k) => [k, ends(els(FIGS.q06.svg, 'line', k)[0])])), O = named('q06').O, dir = (k) => Math.atan2(ray[k][0][1] - ray[k][1][1], ray[k][1][0] - ray[k][0][0]) * 180 / Math.PI;
  for (const k of 'xymn') near(dist(ray[k][0], O), 0, 0.02);
  const turn = (a, b) => { const d = Math.abs(dir(a) - dir(b)) % 360; return Math.min(d, 360 - d); };
  only('q06', (t) => { const [a, b] = [...t.matchAll(/O(\w)/g)].map((m) => m[1]); return Math.abs(turn(a, b) - 180) < 0.1; }); near(turn('m', 'n'), 165, 0.1);
  const n = at('q07', 'EFGH'), onRay = (from, to, X) => (n[X][0] - n[from][0]) * (n[to][0] - n[from][0]) >= 0;
  only('q07', (t) => t.match(/[E-H]/g).join('') === [...'EFGH'].filter((X) => onRay('G', 'F', X)).join(''));
  const b = named('q08'), between = Object.keys(b).filter((k) => Math.abs(cross(b.A, b.D, b[k])) < 1e-6 && b[k][0] > b.A[0] && b[k][0] < b.D[0]).sort().join('');
  assert.equal(between, 'BE'); only('q08', (t) => t.replace(/^(Chỉ có điểm|Điểm)/, '').match(/[A-F]/g).sort().join('') === between);
  assert.ok(b.F[0] > b.A[0] && b.F[0] < b.D[0], 'F is above AD');
  assert.match(right('q09'), /đường thẳng và tia kéo dài mãi/); assert.equal(right('q10'), 'Điểm O');
  at('q11', 'AB'); numbers('q11', 2 * 2, [2, 3, 6]);
});

test('q12–q15: lengths of segments', () => {
  const ED = (17 - 3) / 2; numbers('q12', ED + 3, [ED, 17 - 3, 17 / 2 + 3]);
  const n = at('q12', 'CED'); near(dist(n.C, n.E) / dist(n.C, n.D), 10 / 17, 1e-6);
  const s = els(FIGS.q13.svg, 'circle', 'stop').length; assert.equal(s, 5); numbers('q13', s * (s - 1) / 2, [s - 1, s, s * (s - 1)]);
  const d = { PQ: 4, QR: 9, PR: 5 }, l = (a, b) => d[[a, b].sort().join('')];
  only('q14', (t) => { const X = t.match(/^Điểm (\w)$/); if (!X) return false; const [a, b] = [...'PQR'].filter((k) => k !== X[1]); return l(a, X[1]) + l(X[1], b) === l(a, b); });
  assert.deepEqual([8 + 3, 8 - 3], [11, 5]); assert.equal(right('q15'), 'Có thể là 11 cm hoặc 5 cm'); assert.equal(right('q15', 'en'), 'Either 11 cm or 5 cm');
});

test('q16–q22: midpoints', () => {
  numbers('q16', 2 * 7.4, [7.4, 7.4 / 2, 7.4 + 2]);
  // q17: A(0; 0), B(4; 0); thử mọi điểm M trên lưới nửa đơn vị xem điều kiện nào chỉ cho đúng trung điểm
  const cond = { 'Độ dài MA bằng độ dài MB': (a, b) => Math.abs(a - b) < 1e-9, 'Điểm M nằm giữa A và B': (a, b) => a > 0 && b > 0 && Math.abs(a + b - 4) < 1e-9, 'Độ dài AB gấp đôi độ dài MA': (a) => Math.abs(2 * a - 4) < 1e-9, 'M thuộc đoạn AB và MA = MB': (a, b) => Math.abs(a + b - 4) < 1e-9 && Math.abs(a - b) < 1e-9 };
  only('q17', (t) => { let hits = 0; assert.ok(cond[t], t); for (let x = -8; x <= 16; x++) for (let y = -8; y <= 8; y++) if (cond[t](Math.hypot(x / 2, y / 2), Math.hypot(x / 2 - 4, y / 2))) hits++; return hits === 1; });
  const cm = els(FIGS.q18.svg, 'line', 'cm').map((l) => +l.x1), pos = (x) => (x - cm[0]) / (cm[1] - cm[0]), r = named('q18'); assert.equal(cm.length, 12); cm.forEach((x, i) => near(pos(x), i, 1e-3));
  const A = pos(r.A[0]), B = pos(r.B[0]); assert.deepEqual([A, B], [1, 10]); numbers('q18', (A + B) / 2, [(B - A) / 2, B / 2, B - A]);
  const tk = els(FIGS.q19.svg, 'line', 'tick').map((l) => +l.x1), v = (x) => (x - tk[0]) / (tk[1] - tk[0]) - 8, m = named('q19'); assert.equal(tk.length, 13); near(v(m.A[0]), -7); near(v(m.B[0]), 3);
  numbers('q19', (-7 + 3) / 2, [(3 + 7) / 2, 2, -(3 + 7) / 2]);
  const c = at('q20', 'AMBNC'); near(dist(c.A, c.M), dist(c.M, c.B)); near(dist(c.B, c.N), dist(c.N, c.C)); near(dist(c.M, c.N) / dist(c.A, c.C), 1 / 2);
  assert.equal(num(right('q20'), 'vi'), 18 / 2); assert.deepEqual(wrongs('q20').slice(1).map((t) => num(t, 'vi')), [18 / 4, 18 / 3]);
  const [wall] = els(FIGS.q21.svg, 'rect', 'wall'), [shelf] = els(FIGS.q21.svg, 'rect', 'shelf'), k = wall.width / 4.2; near(shelf.width / k, 1.6, 1e-3); near((shelf.x - wall.x) / k, 1.3, 1e-3); near(+shelf.x + shelf.width / 2, +wall.x + wall.width / 2, 0.02);
  numbers('q21', (4.2 - 1.6) / 2, [4.2 - 1.6, 4.2 / 2, (4.2 + 1.6) / 2]);
  numbers('q22', 24 / 2 / 2 / 2, [24 / 3, 24 / 6, 24 / 4]);
});

test('written problems: answers recomputed, drawn to scale', () => {
  const a = at('tl1', 'AOBC'), u = dist(a.O, a.A) / 5; near(dist(a.O, a.B) / u, 5); near(dist(a.O, a.C) / u, 11); near(dist(a.A, a.C) / u, 16); near(dist(a.B, a.C) / u, 6);
  for (const s of ['5 + 11 = 16', '11 − 5 = 6', 'tia Ax và tia Ay']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const b = at('tl2', 'ABD'); near(dist(b.A, b.B) / dist(b.A, b.D), 6 / 24);
  const BD = 24 - 6, BC = BD / 2, AC = 6 + BC, AE = 24 / 2; assert.deepEqual([BD, BC, AC, AE, AC - AE, AE - 6], [18, 9, 15, 12, 3, 6]);
  for (const s of ['24 − 6 = 18', '18 : 2 = 9', '6 + 9 = 15', '24 : 2 = 12', '15 − 12 = 3', '12 − 6 = 6']) for (const l of ['vi', 'en']) assert.ok(W.tl2.solution[l].includes(s), s);
});
