/* Đề "Thi thử tháng 5 · Toán 6" (exams/toan6-t5.js), Chương IX, Bài 42–43 và ôn Chương VI–IX: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-05-15T20:00:00' });
run('exams/toan6-t5.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan6-t5'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-ch-outcomes': 'q01 q02 q03 q04 q05 q06 q07', 'm6-ch-experimental': 'q08 q09 q10 q11 q12 q13 q14 q15',
  'm6-fr-cmp': 'q16', 'm6-fo-problems': 'q17', 'm6-de-calc': 'q18', 'm6-pc-calc': 'q19', 'm6-li-segments': 'q20', 'm6-an-measure': 'q21', 'm6-da-charts': 'q22',
};
const LESSONS = ['m6-chance', 'm6-fractions', 'm6-fraction-ops', 'm6-decimals', 'm6-percent', 'm6-lines', 'm6-angles', 'm6-data'];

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
test('toan6-t5: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 5, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [7, 8, 7]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-04-30T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-05-01T00:00:00')), 'new');
});

test('both chance skills are asked evenly, the review spreads over the other lessons; every question opens the lesson of its skill', () => {
  const real = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson));
  for (const s of real) if (s.lesson === 'm6-chance') assert.ok(TAGS[s.id], s.id);
  const seen = Object.entries(TAGS).flatMap(([s, ids]) => ids.split(' ').map((id) => [id, s]));
  assert.deepEqual(seen.map((x) => x[0]).sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [id, s] of seen) assert.equal(Q[id].review, real.find((r) => r.id === s).lesson, id);
  const count = Object.values(TAGS).map((v) => v.split(' ').length); assert.deepEqual(count, [7, 8, 1, 1, 1, 1, 1, 1, 1]);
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
  assert.deepEqual(Object.keys(FIGS), ['q03', 'q04', 'q07', 'q09', 'q12', 'q17', 'q20', 'q21', 'q22', 'tl1']);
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
  for (const [id, no] of Object.entries({ q04: ['7'], q07: ['2'], q09: ['0,3', '15', '50'], q12: ['0,45'], q17: ['90', '18', '162'], q20: ['7', '3', '6'], q21: ['55', '35', '90'], q22: ['25', '45', '180'], tl1: ['40', '34', '0,275', '0,85'] })) for (const lang of ['vi', 'en']) for (const n of no) {
    const v = lang === 'en' ? n.replace(',', '.') : n, re = new RegExp('(^|[^\\d,./])' + v.replace('.', '\\.') + '($|[^\\d.,/]|[.,](?!\\d))');
    assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
    for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
  }
});

/* ---------- đáp số ---------- */
const sum = (l) => l.reduce((a, b) => a + b, 0);
/** Đọc biểu đồ cột: giá trị từng cột theo vạch và số trên trục đứng. */
function chart(id) {
  const y = els(FIGS[id].svg, 'line', 'mark').map((l) => +l.y1), v = words(id, 'vi').filter((t) => /^\d+$/.test(t)).map(Number); assert.equal(y.length, v.length, id);
  return els(FIGS[id].svg, 'rect', 'bar').map((r) => { near(+r.y + +r.height, y[0], 0.02, id + ' bar stands on the axis'); return Math.round((v[0] + (y[0] - r.y) / (y[0] - y[1]) * (v[1] - v[0])) * 100) / 100; });
}
const nums = (id) => words(id, 'vi').filter((t) => /^\d+$/.test(t)).map(Number);
const DICE = [1, 2, 3, 4, 5, 6];

test('about two thirds of the test is chance, the rest reviews Chapters VI–IX', () => {
  const chance = ITEMS.filter((it) => it.question.review === 'm6-chance').length; assert.equal(chance, 15);
  assert.deepEqual([...ITEMS.slice(15).map((it) => it.question.review)], ['m6-fractions', 'm6-fraction-ops', 'm6-decimals', 'm6-percent', 'm6-lines', 'm6-angles', 'm6-data']);
});

test('q01–q07: possible outcomes and events', () => {
  numbers('q01', new Set(DICE.map((d) => d % 2)).size, [6, DICE.filter((d) => d % 2 === 0).length, 1]);
  let pairs = 0; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) pairs++; numbers('q02', pairs, [4, 4 * 3, 4 / 2]);
  const cards = nums('q03'); assert.deepEqual(cards, [4, 9, 12, 14, 21]); only('q03', (t) => t.match(/\d+/g).join() === cards.filter((n) => n % 3 === 0).join());
  const wheel = nums('q04'), ev = [(n) => n % 2 === 1, (n) => n < 3, (n) => n > 8, (n) => n % 7 === 0]; assert.equal(wheel.length, 6);
  texts('q04').forEach((t, i) => { assert.match(t, [/số lẻ/, /nhỏ hơn 3/, /lớn hơn 8/, /bội của 7/][i]); assert.equal(!wheel.some(ev[i]), t === right('q04'), t); });
  assert.match(right('q05'), /vẫn có thăm tổ 2/);
  const box = Array.from({ length: 10 }, (_, i) => i + 1), over = (l) => l.filter((n) => n > 5).length; numbers('q06', over(box), [over(box.slice(0, 8)), over(box.slice(8)), box.filter((n) => n >= 5).length]);
  const cell = [...els(FIGS.q07.svg, 'rect')].filter((r) => /^(star|box)$/.test(r.class || '')), stars = cell.map((r, i) => (r.class === 'star' ? i + 5 : 0)).filter(Boolean), at = 5 + Math.floor((els(FIGS.q07.svg, 'circle', 'piece')[0].cx - cell[0].x) / cell[0].width);
  assert.deepEqual(stars, [7, 10, 12]); assert.equal(at, 5); numbers('q07', DICE.filter((d) => stars.includes(at + d)).length, [stars.length, 1, DICE.filter((d) => stars.some((s) => s <= at + d)).length]);
});

test('q08–q15: experimental probability', () => {
  numbers('q08', 13 / 20, [7 / 20, 13 / 100, 7 / 100]);
  const c = chart('q09'); assert.deepEqual(c, [15, 25, 10]); numbers('q09', c[0] / sum(c), [c[0] / 100, c[0] / c[1], 1 / 3]);
  numbers('q10', 80 - 0.15 * 80, [0.15 * 80, 80 - 15, 100 - 15]);
  numbers('q11', (12 + 10) / (30 + 10), [12 / 30, (12 / 30 + 1) / 2, 12 / 40]);
  const n = nums('q12'), p = {}; ['An', 'Bách', 'Chi', 'Dung'].forEach((k, i) => { p[k] = { n: n[2 * i], k: n[2 * i + 1] }; }); assert.deepEqual(n, [20, 9, 25, 14, 40, 18, 35, 14]);
  only('q12', (t) => { const [a, b] = t.split(' và ').map((k) => p[k].k / p[k].n); return Math.abs(a - b) < 1e-9; });
  assert.equal(p.An.n - p.An.k, p.Bách.n - p.Bách.k); assert.equal(p.Bách.k, p.Dung.k);
  near(9 / 60, 0.15); near(12 / 60, 0.2); assert.match(right('q13'), /mỗi đợt gieo có thể cho một tỉ số khác/);
  only('q14', (t) => { const v = num(t, 'vi') / (t.endsWith('%') ? 100 : 1); return v < 0 || v > 1; });
  numbers('q15', (150 - 6) / 150 * 100, [6 / 150 * 100, 100 - 6, 144], 1e-9);
});

test('q16–q22: review', () => {
  only('q16', (t) => { const v = num(t, 'vi'); return v > 1 / 3 && v < 1 / 2; });
  const part = els(FIGS.q17.svg, 'rect', 'part'); assert.deepEqual([part.length, part.filter((r) => r.fill !== '#fff').length], [9, 4]); numbers('q17', 72 / 4 * 5, [72 / 4 * 9, 72 * 4 / 9, 72 * 5 / 9]);
  numbers('q18', 1.45 * 4 + 0.8, [1.45 * 4 + 0.08, (1.45 + 0.8) * 4, 1.45 * 4]); numbers('q19', 12.5 * 0.84, [12.5 * 0.16, 12.5 - 0.16, 12.5 + 2]);
  const a = named('q20'); near(dist(a.O, a.A) / dist(a.O, a.B), 4 / 10); numbers('q20', 4 + (10 - 4) / 2, [(10 - 4) / 2, 10 / 2, 4 + 10]);
  const ray = Object.fromEntries(['m', 'k', 'n'].map((k) => { const [s, e] = ends(els(FIGS.q21.svg, 'line', k)[0]); return [k, Math.atan2(s[1] - e[1], e[0] - s[0]) * 180 / Math.PI]; })); near(ray.n - ray.m, 90, 0.02); near(ray.k, 35, 0.02);
  numbers('q21', (90 + 20) / 2, [(90 - 20) / 2, 90 / 2, 90 - 20]);
  const b = chart('q22'); assert.deepEqual(b, [45, 60, 75]); numbers('q22', b[0] / sum(b) * 100, [b[0], b[0] / b[2] * 100, (b[1] + b[2]) / sum(b) * 100], 1e-9);
});

test('written problems: answers recomputed', () => {
  const n = nums('tl1'); assert.deepEqual(n, [14, 9, 11, 6]); assert.equal(sum(n), 40); near(11 / 40, 0.275); near(34 / 40, 0.85);
  for (const s of ['14 + 9 + 11 + 6 = 40', '11 : 40 = 0,275', '40 − 6 = 34', '34 : 40 = 0,85']) { assert.ok(W.tl1.solution.vi.includes(s), s); assert.ok(W.tl1.solution.en.includes(s.replace(/(\d),(\d)/g, '$1.$2')), s); }
  near(200 * 7 / 25, 56); near(200 * 0.46, 92); assert.equal(200 - 56 - 92, 52); near(52 / 200, 0.26);
  for (const s of ['200 · 7/25 = 56', '200 · 0,46 = 92', '56 + 92 = 148', '200 − 148 = 52', '52 : 200 = 0,26', '0,26 = 26%']) { assert.ok(W.tl2.solution.vi.includes(s), s); assert.ok(W.tl2.solution.en.includes(s.replace(/(\d),(\d)/g, '$1.$2')), s); }
});

test('every word fits inside its table cell', () => {
  for (const id of Object.keys(FIGS)) for (const c of els(FIGS[id].svg, 'rect', 'cell')) for (const lang of ['vi', 'en']) {
    const t = [...FIGS[id].svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].map((m) => ({ ...attrs(m[1]), t: m[2] })).find((a) => !(a.class || '').split(' ').includes(lang === 'en' ? 'vi' : 'en') && dist([+a.x, a.y - 7], [+c.x + c.width / 2, +c.y + c.height / 2]) < 0.6);
    const w = [...t.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t ]/.test(ch) ? 0.34 : 0.6), 0) * t['font-size']; assert.ok(w <= c.width - 6, id + ' ' + t.t);
  }
});
