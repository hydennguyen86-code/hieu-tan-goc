/* Đề "Thi thử tháng 1 · Toán 6" (exams/toan6-t1.js), Chương VI: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-01-15T20:00:00' });
run('exams/toan6-t1.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan6-t1'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-fr-cmp': 'q01 q02 q04 q07 q08', 'm6-fr-mixed': 'q03 q05 q06 q09', 'm6-fr-apply': 'q10 q11 q12',
  'm6-fo-calc': 'q13 q14 q15 q16 q17 q18', 'm6-fo-problems': 'q19 q20 q21 q22',
};
const LESSONS = ['m6-fractions', 'm6-fraction-ops'];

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
test('toan6-t1: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 1, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [4, 8, 6, 4]);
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

test('every skill of the lessons is asked, evenly; every question opens the lesson of its skill', () => {
  const real = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson));
  assert.deepEqual(Object.keys(TAGS).sort(), [...real.map((s) => s.id)].sort());
  const seen = Object.entries(TAGS).flatMap(([s, ids]) => ids.split(' ').map((id) => [id, s]));
  assert.deepEqual(seen.map((x) => x[0]).sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [id, s] of seen) assert.equal(Q[id].review, real.find((r) => r.id === s).lesson, id);
  const count = Object.values(TAGS).map((v) => v.split(' ').length); assert.ok(Math.min(...count) >= 3 && Math.max(...count) <= 6, count.join());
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
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q05', 'q08', 'q11', 'q14', 'q18', 'q20', 'q22', 'tl2']);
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
  for (const [id, no] of Object.entries({ q01: ['3/5', '6/10'], q05: ['3/8', '3 3/8'], q08: ['22/30', '30'], q11: ['3/8', '9'], q14: ['40', '2/5'], q18: ['7/12', '12'], q20: ['256', '32'], q22: ['6/5', '2/5'], tl2: ['60', '90', '120', '4/9', '150'] })) for (const lang of ['vi', 'en']) for (const n of no) {
    const v = lang === 'en' ? n.replace(',', '.') : n, re = new RegExp('(^|[^\\d,./])' + v.replace('.', '\\.') + '($|[^\\d.,/]|[.,](?!\\d))');
    assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
    for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
  }
});

/* ---------- đáp số ---------- */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const parts = (t) => { const m = t.replace(/−/g, '-').match(/(-?\d+)\/\(?(-?\d+)\)?/); return [+m[1], +m[2]]; };

test('q01–q04: equal fractions and simplest form', () => {
  const s = {}; for (const r of els(FIGS.q01.svg, 'rect').filter((x) => x.class)) { const [on, b] = r.class.split(' '); s[b] = s[b] || { on: 0, n: 0, w: 0 }; s[b].n++; s[b].w += +r.width; if (on === 'on') s[b].on++; }
  assert.deepEqual(Object.values(s).map((b) => [b.on, b.n]), [[3, 10], [6, 10], [2, 5], [3, 8]]);
  for (const b of Object.values(s)) near(b.w, 300, 0.05, 'strips are equally long');
  only('q01', (t) => { const b = s[t.slice(-1)]; return b.on * 5 === b.n * 3; });
  only('q02', (t) => gcd(...parts(t)) === 1);
  only('q03', (t) => { const [a, b] = parts(t); return a / b === 45 / -63 && b > 0 && gcd(a, b) === 1; });
  assert.deepEqual(wrongs('q03').map((t) => parts(t)), [[5, 7], [5, -7], [-15, 21]]);
  assert.equal(10 + 6, 16); assert.equal(10 + 9, 19); assert.notEqual(16 * 3, 19 * 2); near(6 / 9, 2 / 3); assert.equal(11 - 10, 1); assert.equal(12 - 10, 2);
  assert.match(right('q04'), /bước hai, vì đó không phải phép chia/);
});

test('q05–q09: mixed numbers and comparing', () => {
  const tk = els(FIGS.q05.svg, 'line', 'tick').map((l) => +l.x1), u = (tk[16] - tk[0]) / 2, at = 2 + (named('q05').E[0] - tk[0]) / u;
  assert.equal(tk.length, 17); tk.forEach((x, i) => near(x, tk[0] + i * u / 8, 0.02)); near(at, 3 + 3 / 8, 1e-3);
  numbers('q05', 3 + 3 / 8, [2 + 3 / 8, 3 + 3 / 7, 3 + 5 / 8]);
  numbers('q06', 5 + 2 / 9, [52 / 9, (5 * 2 + 9) / 9, (5 + 2) / 9]);
  only('q07', (t) => num(t, 'vi') > -1 / 2 && num(t, 'vi') < -1 / 3);
  const rows = { An: 7 / 10, 'Bình': 11 / 15, Chi: 2 / 3 };
  assert.deepEqual(words('q08', 'vi').slice(2), ['An', '7/10', 'Bình', '11/15', 'Chi', '2/3']);
  only('q08', (t) => { const m = t.match(/^Bạn (\S+), /); return m && rows[m[1]] === Math.max(...Object.values(rows)); });
  assert.deepEqual([7 * 3, 11 * 2, 2 * 10], [21, 22, 20]);
  near(38 / 8, 4 + 3 / 4); numbers('q09', Math.ceil(38 / 8), [Math.floor(38 / 8), 38 / 8, 38 % 8]);
});

test('q10–q12, q18: time and sharing', () => {
  numbers('q10', 60 * 9 / 20, [100 * 9 / 20, 9, 60 * 11 / 20]);
  const [day] = els(FIGS.q11.svg, 'rect', 'day'), sl = els(FIGS.q11.svg, 'rect', 'sleep'), h = day.width / 24;
  assert.deepEqual(sl.map((r) => [(r.x - day.x) / h, r.width / h]), [[0, 6], [21, 3]]); assert.equal(els(FIGS.q11.svg, 'line', 'hour').length, 23);
  numbers('q11', (6 + 3) / 24, [6 / 24, 9 / 12, 15 / 24]);
  assert.ok(4 / 6 > 3 / 5); near(4 / 6, 20 / 30); near(3 / 5, 18 / 30); assert.match(right('q12'), /^Nhiều hơn/);
  const cakes = els(FIGS.q18.svg, 'circle', 'cake').map((c) => +c['data-n']); assert.deepEqual(cakes, [4, 4, 4, 3, 3, 3, 3]);
  assert.equal(els(FIGS.q18.svg, 'line', 'cut').length, 3 * 4 + 4 * 3); assert.equal(3 * 4, 12); assert.equal(4 * 3, 12);
  for (const p of els(FIGS.q18.svg, 'path', 'slice')) {
    const n = p.d.match(/-?\d+(\.\d+)?/g).map(Number), a = Math.atan2(n[3] - n[1], n[2] - n[0]), b = Math.atan2(n[n.length - 1] - n[1], n[n.length - 2] - n[0]);
    near(((b - a) * 180 / Math.PI + 360) % 360, 360 / p['data-n'], 0.05, 'slice');
  }
  numbers('q18', 7 / 12, [2 / 7, 2 / 12, 12 / 7]); near(1 / 4 + 1 / 3, 7 / 12);
});

test('q13–q17: calculating', () => {
  numbers('q13', -7 / 15 + 3 / 10, [1 / 6, (-7 + 3) / (15 + 10), -(14 + 9) / 30]);
  const b = (c) => els(FIGS.q14.svg, 'rect', c).length, dark = els(FIGS.q14.svg, 'rect', 'both'), uniq = (l, k) => new Set(l.map((r) => r[k])).size;
  const all = ['both', 'any', 'none'].flatMap((c) => els(FIGS.q14.svg, 'rect', c)), R = uniq(all, 'y'), C = uniq(all, 'x'), r = uniq(dark, 'y'), c = uniq(dark, 'x');
  assert.deepEqual([r, R, c, C, b('both'), b('both') + b('any') + b('none')], [2, 5, 3, 8, 6, 40]);
  const calc = (t) => { const [x, op, y] = t.split(' '), f = (z) => z.split('/').reduce((p, d) => p / d); return op === '+' ? f(x) + f(y) : f(x) * f(y); };
  only('q14', (t) => Math.abs(calc(t) - b('both') / 40) < 1e-9); near(calc('3/5 · 5/8'), b('none') / 40);
  numbers('q15', -9 / 14 / (3 / 7), [-9 / 14 * 3 / 7, -14 / 9 * 3 / 7, 3 / 2]);
  near(4 / (2 / 3 + 1 / 6), 24 / 5); near(4 / (2 / 3), 6); near(4 / (1 / 6), 24); near(4 * 2 / 3, 8 / 3); assert.match(right('q16'), /trong ngoặc trước/);
  const a = 1 / (-9 / 4); numbers('q17', -a, [a, 9 / 4, -9 / 4]);
});

test('q19–q22: the two kinds of fraction problems', () => {
  numbers('q19', 84 * 5 / 12, [84 / 12, 84 * 7 / 12, 84 - 5]);
  const on = els(FIGS.q20.svg, 'rect', 'on').length, off = els(FIGS.q20.svg, 'rect', 'off').length; assert.deepEqual([on, off], [3, 5]);
  numbers('q20', 96 / (on / (on + off)), [96 * 3 / 8, 96 / 3 * 5, 96 * 8]);
  const start = 24; assert.equal(start * (1 - 1 / 3) * (1 - 1 / 2), 8);
  numbers('q21', start, [8 / (1 - 1 / 3 - 1 / 2), 8 / (1 / 2), 8 / (1 - 1 / 3)]);
  const [cloth] = els(FIGS.q22.svg, 'rect', 'cloth'), m = els(FIGS.q22.svg, 'line', 'metre').map((l) => +l.x1); assert.equal(m.length, 4); near(m[3] - m[0], +cloth.width); near(m[1] - m[0], cloth.width / 3);
  assert.ok(3 * 2 / 5 > 2 / 5); near(3 * 2 / 5, 6 / 5); assert.match(right('q22'), /^Lần hai/);
});

test('written problems: answers recomputed', () => {
  near(7 / 12 - 5 / 18, 11 / 36); near(11 / 15 - (4 / 9 - 4 / 15), 5 / 9); assert.ok(-13 / 20 < -5 / 8); near(-13 / 20, -26 / 40); near(-5 / 8, -25 / 40);
  for (const s of ['= 11/36 (0,25', '= 5/9 (0,25', '−13/20 < −5/8 (0,25']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const a = 270 * 2 / 9, b = (270 - a) * 3 / 7, c = 270 - a - b; near(a, 60); near(b, 90); near(c, 120); near(c / 270, 4 / 9); near(c / (4 / 5), 150);
  for (const s of ['270 · 2/9 = 60', '210 · 3/7 = 90', '120/270 = 4/9', '120 · 5/4 = 150']) for (const l of ['vi', 'en']) assert.ok(W.tl2.solution[l].includes(s), s);
  assert.deepEqual([els(FIGS.tl2.svg, 'rect', 'on').length, els(FIGS.tl2.svg, 'rect', 'off').length], [2, 7]);
});
