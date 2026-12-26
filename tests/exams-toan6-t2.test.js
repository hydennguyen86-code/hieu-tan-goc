/* Đề "Thi thử tháng 2 · Toán 6" (exams/toan6-t2.js), Chương VII: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-02-15T20:00:00' });
run('exams/toan6-t2.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan6-t2'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-de-calc': 'q01 q02 q03 q04 q05', 'm6-de-round': 'q06 q07 q08 q09', 'm6-pc-def': 'q10 q11 q12 q13',
  'm6-pc-calc': 'q14 q15 q16 q17', 'm6-pc-apply': 'q18 q19 q20 q21 q22',
};
const LESSONS = ['m6-decimals', 'm6-percent'];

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
test('toan6-t2: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 2, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [5, 4, 8, 5]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-01-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-02-01T00:00:00')), 'new');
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
  assert.deepEqual(Object.keys(FIGS), ['q05', 'q07', 'q12', 'q15', 'q16', 'q19', 'q20', 'q21', 'tl2']);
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
  for (const [id, no] of Object.entries({ q05: ['3,24', '3,6', '0,36'], q07: ['8,66', '−8,66'], q12: ['45', '60'], q15: ['150', '72'], q16: ['84'], q19: ['216 000', '240 000'], q20: ['16', '40'], q21: ['25'], tl2: ['360', '1,25', '1 250', '29,5'] })) for (const lang of ['vi', 'en']) for (const n of no) {
    const v = lang === 'en' ? n.replace(',', '.') : n, re = new RegExp('(^|[^\\d,./])' + v.replace('.', '\\.') + '($|[^\\d.,/]|[.,](?!\\d))');
    assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
    for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
  }
});

/* ---------- đáp số ---------- */
test('q01–q05: decimals', () => {
  numbers('q01', -37 / 1000, [-0.37, 0.037, -37]);
  only('q02', (t) => +('-6.4' + t.slice(-1)) < -6.47);
  numbers('q03', -3.45 + 1.8, [-(3.45 + 1.8), 1.65, -(3.45 - 0.18)]);
  near(7 - 2.36, 4.64); near(7 - 2 + 0.36, 5.36); near(5.36 + 2.36, 7.72); assert.match(right('q04'), /chưa trừ đi phần 0,36/);
  const p = pts(els(FIGS.q05.svg, 'polygon', 'board')[0]), k = dist(p[4], p[5]) / 2.4;
  near(dist(p[5], p[0]) / k, 1.5, 1e-3); near(dist(p[2], p[3]) / k, 0.6, 1e-3); near(dist(p[1], p[2]) / k, 0.6, 1e-3); els(FIGS.q05.svg, 'line', 'cut').forEach((l) => near(len(l) / k, 0.6, 1e-3));
  const area = p.reduce((s, a, i) => s + a[0] * p[(i + 1) % 6][1] - a[1] * p[(i + 1) % 6][0], 0) / 2 / k / k; near(Math.abs(area), 2.4 * 1.5 - 0.6 * 0.6, 1e-3);
  numbers('q05', 2.4 * 1.5 - 0.6 * 0.6, [2.4 * 1.5, 2.4 * 1.5 - 0.6 * 2, 2.4 * 1.5 + 0.6 * 0.6]);
});

test('q06–q09: rounding and estimating', () => {
  const rnd = (v, step) => Math.sign(v) * Math.floor(Math.abs(v) / step + 0.5 + 1e-9) * step;
  numbers('q06', rnd(3.498, 0.01), [3.49, 3.4, rnd(3.498, 1)]);
  const tk = els(FIGS.q07.svg, 'line', 'tick').map((l) => +l.x1), P = -8.7 + (named('q07').P[0] - tk[0]) / (tk[10] - tk[0]) * 0.1; assert.equal(tk.length, 11); near(P, -8.66);
  numbers('q07', rnd(P, 0.1), [-8.6, P, rnd(P, 1)]);
  near(6 * 3.2, 19.2); assert.ok(6 * 3.2 > 18 && 6 * 3.2 < 24); assert.match(right('q08'), /^Thiếu, vì mỗi bộ cần hơn 3 m/);
  let max = 0; for (let n = 1; n < 20000; n++) if (rnd(n, 1000) === 8000) max = n;
  numbers('q09', max, [8999, 8500, 8049]); assert.equal(rnd(8500, 1000), 9000); assert.equal(rnd(8049, 100), 8000);
});

test('q10–q13: ratios and percentages', () => {
  numbers('q10', 400 / 2500, [400 / 2.5, 2500 / 400, 400 / 2900]);
  const val = (t) => num(t, 'vi') / (t.endsWith('%') ? 100 : 1), v = texts('q11').map(val);
  only('q11', (t) => v.filter((x) => Math.abs(x - val(t)) < 1e-9).length === 1);
  const n = words('q12', 'vi').filter((t) => /^\d+$/.test(t)).map(Number); assert.deepEqual(n, [18, 27, 15]);
  numbers('q12', 27 / 60 * 100, [27, 33 / 60 * 100, 27 / 18 * 100]);
  near(20 / 180 * 100, 11.1, 0.05); near(20 / 200 * 100, 10); assert.match(right('q13'), /chia cho 200 g/);
});

test('q14–q17: percent of a number and the whole', () => {
  numbers('q14', 350 * 12 / 100, [350 - 12, 350 * 88 / 100, 350 * 12 / 1000]);
  const [whole] = els(FIGS.q15.svg, 'rect', 'whole'), [done] = els(FIGS.q15.svg, 'rect', 'done'); near(done.width / whole.width, 0.52, 1e-4);
  numbers('q15', 78 / 0.52, [78 + 52, 78 / 0.52 - 78, Math.round(78 * 0.52)]);
  const x = els(FIGS.q16.svg, 'line', 'mark').map((l) => +l.x1); near((x[2] - x[0]) / (x[4] - x[0]), 0.35, 1e-6); near(x[2], x[3]); near(len(els(FIGS.q16.svg, 'line', 'pages')[0]), x[4] - x[0]);
  numbers('q16', 240 * 0.35, [35, 240 - 35, 240 * 0.65]);
  near(140 * 0.15, 21); numbers('q17', 140 * 0.05, [21 - 10, 21 * 3, 21 * 0.05]);
});

test('q18–q22: percentages in daily life', () => {
  numbers('q18', 540000 / 0.045, [540000 * 0.045, 540000 / 4.5, 540000 * 4.5], 1e-6); near(12000000 * 0.045, 540000, 1e-6);
  const first = 300000 * 0.8, pay = first * 0.9; numbers('q19', pay, [300000 * 0.7, first, 300000 - pay], 1e-6);
  const bars = els(FIGS.q20.svg, 'rect', 'bar').map((b) => +b.height); near(bars[1] / bars[0], 290 / 250); assert.deepEqual(words('q20', 'vi').filter((t) => /^\d+$/.test(t)), ['250', '290']);
  numbers('q20', 40 / 250 * 100, [40, 290 / 250 * 100, Math.round(40 / 290 * 1000) / 10]);
  assert.deepEqual([els(FIGS.q21.svg, 'rect', 'paid').length, els(FIGS.q21.svg, 'rect', 'free').length], [3, 1]);
  numbers('q21', 1 / 4 * 100, [Math.round(1 / 3 * 1000) / 10, 3 / 4 * 100, 10]);
  const left = 400000 * 0.55, books = left * 0.3; numbers('q22', left - books, [400000 * 0.25, left, books], 1e-6);
});

test('written problems: answers recomputed', () => {
  near(-7.5 * 0.4, -3); near(-7.5 * 0.4 + 4.2, 1.2); near(6.8 * 3.7 + 6.8 * 6.3 - 0.5 / 0.01, 18, 1e-9); assert.equal((25 / 6).toFixed(2), '4.17');
  for (const s of ['= 1,2 (0,25', '68 − 50 = 18 (0,25', 'khoảng 4,17 m (0,25']) assert.ok(W.tl1.solution.vi.includes(s), s);
  const A = 1500 * 0.24, B = 450 / 0.36, pc = (A + 450) / (1500 + B) * 100; near(A, 360); near(B, 1250); assert.equal(pc.toFixed(1), '29.5'); assert.equal(Math.floor(pc * 100) / 100, 29.45);
  for (const s of ['= 360 (ml)', '= 1 250 (ml)', '= 1,25 lít', '810/2 750 · 100% = 29,45…%, làm tròn thành 29,5%']) assert.ok(W.tl2.solution.vi.includes(s), s);
  const j = els(FIGS.tl2.svg, 'rect', 'juice'), b = els(FIGS.tl2.svg, 'rect', 'bottle'); near(j[0].width / b[0].width, 0.24); near(j[1].width / b[1].width, 0.36);
});
