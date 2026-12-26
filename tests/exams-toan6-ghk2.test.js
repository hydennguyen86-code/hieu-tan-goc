/* Đề "Ôn giữa học kỳ 2 · Toán 6" (exams/toan6-ghk2.js), Chương VI–VII: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan6-ghk2';
const { KL, run } = load({ lessons: true, exams: [], now: '2027-03-15T20:00:00' });
run('exams/toan6-ghk2.js');
pathScripts().forEach(run);
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-fr-cmp': 'q01 q02 q03', 'm6-fr-mixed': 'q04 q05', 'm6-fr-apply': 'q06', 'm6-fo-calc': 'q07 q08 q09', 'm6-fo-problems': 'q10 q11 q12',
  'm6-de-calc': 'q13 q14 q15 q16', 'm6-de-round': 'q17 q18', 'm6-pc-def': 'q19 q20', 'm6-pc-calc': 'q21 q22', 'm6-pc-apply': 'q23 q24',
};
const WRITTEN_ONLY = [];   // mọi kĩ năng của bốn bài đều có câu trắc nghiệm
const LESSONS = ['m6-fractions', 'm6-fraction-ops', 'm6-decimals', 'm6-percent'];
const FIGURES = ['q02', 'q04', 'q10', 'q12', 'q13', 'q19', 'q20', 'tl2', 'tl3'];
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Giá trị của một số viết như trong đề: "−5/7", "2 5/6", "−13,7 °C", "62,5%", "350 000 đồng". */
function num(text) {
  const s = text.replace(/(%|°| (giờ|chai|đồng|cm|m|°C))$/, '').replace(/−/g, '-').replace(/,/g, '.');
  let m = s.match(/^(\d+) (\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3];
  m = s.match(/^(-?\d+)\/(-?\d+)$/); if (m) return m[1] / m[2];
  assert.match(s, /^-?\d{1,3}(( \d{3})+|\d*(\.\d+)?)$/, text); return +s.replace(/ /g, '');
}
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
const wrongs = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const up = (a) => [...a].sort((x, y) => x - y);
const EN = { giờ: 'hours', chai: 'bottles', đồng: 'dong' };
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại; bản tiếng Anh cùng các số ấy. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  const got = up(wrongs(id).map(num)), want = up(mistakes);
  assert.equal(got.length, want.length, id); got.forEach((v, i) => near(v, want[i], 1e-9, id));
  for (const t of wrongs(id)) assert.ok(Math.abs(num(t) - answer) > 1e-6, id + ' ' + t);
  const en = texts(id).map((t) => t.replace(/(\d),(\d)/g, '$1.$2').replace(/(giờ|chai|đồng)$/, (u) => EN[u]).replace(/^1 hours$/, '1 hour'));
  assert.deepEqual([...texts(id, 'en')], [...en], id + ' en');
}
/** Dữ kiện dùng trong phép tính của test phải có trong đề bài. */
const given = (id, ...parts) => { const p = (Q[id] || W[id]).prompt.vi; for (const s of parts) assert.ok(p.includes(s), id + ' ' + s); };

test(ID + ': written problems are 3 × 1 point with a mark for each step; every tag points to the right lesson', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1, 1, 1]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
    for (const k of ['Đúng hết', 'Đúng một phần', 'Chưa đúng']) assert.ok(w.solution.vi.includes(`**${k}**`), w.id);
  }
  const real = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)), lessonOf = Object.fromEntries(real.map((s) => [s.id, s.lesson]));
  assert.deepEqual([...real.map((s) => s.id)].filter((s) => !TAGS[s]).sort(), [...WRITTEN_ONLY].sort());
  for (const s of Object.keys(TAGS)) assert.ok(lessonOf[s], s);
  assert.deepEqual(Object.values(TAGS).join(' ').split(' ').sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [s, ids] of Object.entries(TAGS)) for (const id of ids.split(' ')) assert.equal(Q[id].review, lessonOf[s], id);
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test(ID + ': answers are balanced; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0], n = ITEMS.length;
  for (const it of ITEMS) { assert.equal(it.question.options.length, 4, it.key); at[it.question.options.findIndex((o) => o.correct)]++; }
  assert.deepEqual(at, [n / 4, n / 4, n / 4, n / 4]);
  for (const lang of ['vi', 'en']) {
    let longest = 0, shortest = 0;
    for (const it of ITEMS) {
      const len = (o) => o.text[lang].length, c = len(it.question.options.find((o) => o.correct)), others = it.question.options.filter((o) => !o.correct).map(len);
      if (c > Math.max(...others)) longest++;
      if (c < Math.min(...others)) shortest++;
      assert.equal(new Set(texts(it.key, lang)).size, 4, it.key + ' options differ');
    }
    assert.ok(longest <= n / 3, lang + ' only longest: ' + longest); assert.ok(shortest <= n / 3, lang + ' only shortest: ' + shortest);
  }
});

test(ID + ': feedback on a wrong option never gives the answer or claims what the child did; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang], esc = ans.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length >= 10, it.key);
      if (!o.correct) assert.doesNotMatch(o.feedback[lang], new RegExp('(^|[^\\p{L}\\d,./−])' + esc + '($|[^\\p{L}\\d/]($|\\D))', 'iu'), it.key + ' ' + lang + ' gives away ' + ans);
      assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct|Sai rồi)|Con đã|You have|You did/, it.key);
    }
    assert.doesNotMatch(it.question.prompt[lang], /câu (?:trên|trước|\d+)|như trên|previous question|question above/i, it.key);
  }
  const all = JSON.stringify(E), en = [], vi = [];
  assert.doesNotMatch(all, /lũy|học kì|√/);
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (k === 'en' && typeof x[k] === 'string') en.push(x[k]); else if (k === 'vi' && typeof x[k] === 'string') vi.push(x[k]); else walk(x[k]); } })(JSON.parse(all));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  for (const s of vi) assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s);
});

/* ---------- hình ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const ptsOf = (p) => p.points.split(' ').map((a) => a.split(',').map(Number));
/** Hộp của một hình chữ nhật: { x, y, w, h }. */
const box = (p) => { const a = ptsOf(p); return { x: a[0][0], y: a[0][1], w: a[1][0] - a[0][0], h: a[2][1] - a[1][1] }; };
const viTexts = (svg) => [...svg.matchAll(/<text(?![^>]*class="en)([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
const place = (svg, t) => { const a = viTexts(svg).find((x) => x.t === t); assert.ok(a, t); return +a.x; };
const cells = (id) => { const t = viTexts(FIGS[id].svg), ys = [...new Set(t.map((c) => c.y))]; return ys.map((y) => t.filter((c) => c.y === y).sort((a, b) => a.x - b.x).map((c) => c.t)); };
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));
const shown = (id) => [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' ') + ' ' + FIGS[id].alt.vi + ' ' + FIGS[id].alt.en;

test(ID + ' figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), FIGURES);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    const segs = els(f.svg, 'line').filter((l) => l.class !== 'grid').map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);   // chữ được nằm trên đường lưới mờ
    for (const p of els(f.svg, 'polygon').filter((a) => a.class !== 'head')) ptsOf(p).forEach((P, i, a) => segs.push([P, a[(i + 1) % a.length]]));
    for (const p of els(f.svg, 'polyline')) ptsOf(p).forEach((P, i, a) => i && segs.push([a[i - 1], P]));
    for (const c of [...els(f.svg, 'circle'), ...els(f.svg, 'ellipse')]) {
      const rx = +(c.rx || c.r), ry = +(c.ry || c.r), at = (k) => [+c.cx + rx * Math.cos(k * Math.PI / 60), +c.cy + ry * Math.sin(k * Math.PI / 60)];
      for (let k = 0; k < 120; k++) segs.push([at(k), at(k + 1)]);
    }
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t:;[\] ]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
        assert.ok(s >= 20, id + ' ' + a.t);
        const x = +a.x - (an === 'middle' ? tw / 2 : an === 'end' ? tw : 0);
        return { t: a.t, l: x, r: x + tw, top: +a.y - 0.74 * s, bot: +a.y + 0.05 * s };
      });
      boxes.forEach((b, i) => {
        assert.ok(b.l >= 4 && b.r <= w - 4 && b.top >= 4 && b.bot <= h - 4, id + ' off the card: ' + b.t);
        boxes.slice(i + 1).forEach((c) => assert.ok(b.r <= c.l || c.r <= b.l || b.bot <= c.top || c.bot <= b.top, id + ` "${b.t}" on "${c.t}"`));
        for (const [P, R] of segs) for (let k = 0; k <= 80; k++) {
          const x = P[0] + (R[0] - P[0]) * k / 80, y = P[1] + (R[1] - P[1]) * k / 80;
          assert.ok(!(x > b.l && x < b.r && y > b.top && y < b.bot), id + ` line on "${b.t}"`);
        }
      });
    }
    for (const P of segs.flat()) assert.ok(P[0] >= 4 && P[0] <= 396 && P[1] >= 4 && P[1] <= h - 4, id + ' line');
  }
});

test('toan6-ghk2: mid-semester review, 24 questions, 6 for each of the 4 lessons, 60 minutes', () => {
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 3, 60, 'mid']);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [6, 6, 6, 6]);
  E.groups.forEach((g, i) => g.items.forEach((x) => assert.equal(x.review, LESSONS[i])));
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
});

const on = (id) => [els(FIGS[id].svg, 'polygon', 'cell').length, els(FIGS[id].svg, 'polygon', 'on').length];

test('q01–q06: fractions and mixed numbers', () => {
  given('q01', '−6/10'); numbers('q01', -6 / 10, [-3 / -5, (-6 - 10) / (10 + 10), 5 / -3]);
  const g = FIGS.q02.svg, x = (t) => (t - 200) / (place(g, '1') - 200), k = x(+els(g, 'circle')[0].cx), ticks = els(g, 'line', 'tick').map((l) => x(+l.x1));
  near(k, -2 / 3, 1e-4); assert.equal(ticks.length, 13); ticks.forEach((t, i) => near(t, (i - 6) / 6, 1e-4)); near(place(g, '−1') + 5, 50); near(place(g, '0'), 200);
  numbers('q02', -4 / 6, [-2 / 6, 4 / 6, -4 / 5]);
  const v = ['−3/4', '−5/6', '−7/12'], by = (key) => [...v].sort((a, b) => key(a) - key(b)).join(' < '), top = (t) => +t.replace('−', '-').split('/')[0], bottom = (t) => +t.split('/')[1];
  assert.equal(right('q03'), by(num)); assert.deepEqual([...wrongs('q03')], [by((t) => Math.abs(num(t))), by(top), by(bottom)]);
  assert.deepEqual(on('q04'), [18, 17]); const rows = [...new Set(els(FIGS.q04.svg, 'polygon', 'cell').map((p) => box(p).y))].map((y) => els(FIGS.q04.svg, 'polygon', 'on').filter((p) => box(p).y === y).length); assert.deepEqual(rows, [6, 6, 5]);
  numbers('q04', 17 / 6, [17 / 18, 3 + 5 / 6, 2 + 1 / 6]);
  given('q05', '4 3/7 = (4 · 3 + 7)/7 = 19/7'); assert.equal(4 * 3 + 7, 19); near(num('4 3/7'), (4 * 7 + 3) / 7); assert.match(right('q05'), /4 · 7 \+ 3/);
  given('q06', '100 phút'); numbers('q06', 100 / 60, [100 / 100, 1 + 40 / 100, 1 + (120 - 100) / 60]);
});

test('q07–q12: operations with fractions and the two problems', () => {
  numbers('q07', 2 / 9 + 5 / 12, [2 / 9 - 5 / 12, (2 + 5) / (9 + 12), (8 + 15) / (9 * 12)]);
  near(5 / 8 - 1 / 8 * 2, 3 / 8); near((5 / 8 - 1 / 8) * 2, 1); assert.match(right('q08'), /nhân 1\/8 với 2 trước/); assert.match(Q.q08.explain.vi, /= 3\/8/);
  given('q09', '4 1/2', '3/4'); numbers('q09', 4.5 / 0.75, [Math.floor(4.5 * 0.75), Math.floor(4 / 0.75), 4.5 / 0.25]);
  given('q10', '96', '5/12'); assert.deepEqual(on('q10'), [12, 5]); numbers('q10', 96 * 5 / 12, [96 / 12, 96 * 7 / 12, 96 - 5]);
  given('q11', '36', '4/9'); numbers('q11', 36 / (4 / 9) - 36, [36 / (4 / 9), 36 * 4 / 9, 36 * 5 / 9]);
  given('q12', '60 km', '2/5', '1/3'); assert.deepEqual(on('q12'), [5, 2]); const left = 60 * 3 / 5; numbers('q12', left - left / 3, [60 - 60 * 2 / 5 - 60 / 3, left, left / 3]);
});

test('q13–q18: decimals, rounding and estimating', () => {
  const g = FIGS.q13.svg, a = place(g, '−2') + 5, b = place(g, '−1') + 5, m = -2 + (+els(g, 'circle')[0].cx - a) / (b - a); near(m, -1.35); assert.equal(els(g, 'line', 'tick').length, 11);
  numbers('q13', m, [-1 - 0.65, 1.35, -1.305]);
  const h = [-12.4, -12.38, -12.375, -12.05]; given('q14', '−12,4 m; −12,38 m; −12,375 m; −12,05 m'); numbers('q14', Math.min(...h), h.slice(1));
  numbers('q15', -3.6 * 0.5 - 1.2, [-1.8 + 1.2, -3.6 * (0.5 - 1.2), -18 - 1.2]);
  assert.equal(36 * 17, 612); numbers('q16', 3.6 * 0.17, [612 / 10, 612 / 100, 612 / 10000]);
  const r = (v, d) => -Number(Math.round(v * 10 ** d) / 10 ** d); given('q17', '−5,2749', 'hàng phần trăm'); numbers('q17', r(5.2749, 2), [r(5.275, 2), r(5.2749, 3), r(5.2749, 1)]);
  given('q18', '48', '6 900'); numbers('q18', 50 * 7000, [40 * 7000, 50 * 6000, 48 * 6900]); assert.ok(48 * 6900 < 50 * 7000);
});

test('q19–q24: ratios and percentages', () => {
  const g = FIGS.q19.svg, p = els(g, 'line', 'plant')[0], s = box(els(g, 'polygon', 'stake')[0]); near((p.y1 - p.y2) / s.h, 45 / 120, 1e-3); near(s.y + s.h, +p.y1);
  assert.ok(viTexts(g).some((t) => t.t === '45 cm') && viTexts(g).some((t) => t.t === '1,2 m')); numbers('q19', 45 / 120, [120 / 45, 45 / 1.2, 45 / 165]);
  const bars = els(FIGS.q20.svg, 'polygon', 'bar').length, lit = els(FIGS.q20.svg, 'polygon', 'on').length; assert.deepEqual([bars, lit], [8, 5]); numbers('q20', lit / bars * 100, [lit, 100 - lit / bars * 100, bars / lit * 100]);
  given('q21', '260', '35%'); numbers('q21', 260 * 35 / 100, [35, 260 * 65 / 100, 260 - 35]);
  given('q22', '45', '60%'); numbers('q22', 45 * 100 / 60, [45 * 60 / 100, 75 - 45, 45 + 60]);
  given('q23', '480 000', '15%'); numbers('q23', 480000 * 0.85, [480000 * 0.15, 480000 - 15000, 480000 * 1.15]);
  const A = 3 * 60000 * 70 / 100, B = 2 * 60000, diff = (t) => num(t.match(/hơn (\d+ \d{3}) đồng/)[1]); given('q24', '60 000', '30%', 'mua 3 hộp chỉ trả tiền 2 hộp');
  assert.match(right('q24'), /^Cửa hàng B/); assert.equal(diff(right('q24')), A - B); assert.deepEqual([...wrongs('q24').slice(0, 2).map(diff)], [B - 3 * 60000 * 0.3, 60000 - 60000 * 0.3]);
});

test('written problems: answers recomputed', () => {
  near(3 / 4 + -5 / 6 * 3 / 10, 1 / 2); near(7 / 13 * (-4 / 9) + 7 / 13 * (-5 / 9) + 20 / 13, 1); assert.match(W.tl1.solution.vi, /= 1\/2 \(0,25[^]*= 1 \(0,25/);
  given('tl2', '180', '4/9', '3/5'); const s = 180 * 4 / 9, k = s * 3 / 5, rest = 180 - s - k; assert.deepEqual([s, k, rest], [80, 48, 52]); assert.equal(Math.round(rest / 180 * 1000) / 10, 28.9);
  for (const t of ['= 80 (', '= 48 (', '= 52 (', '≈ 28,9%']) assert.ok(W.tl2.solution.vi.includes(t), t); assert.deepEqual(on('tl2'), [9, 4]);
  const bill = cells('tl3').slice(1); assert.equal(bill.length, 3); const cost = bill.map((r) => Math.round(num(r[1]) * num(r[2]))), sum = cost.reduce((a, b) => a + b), pay = sum - sum * 8 / 100;
  assert.deepEqual(cost, [119000, 80000, 16000]); assert.deepEqual([sum, pay, 200000 - pay], [215000, 197800, 2200]); for (const t of ['= 215 000 (', '= 197 800 (', '= 2 200 (']) assert.ok(W.tl3.solution.vi.includes(t), t);
});

test('no figure or description shows the answer', () => {
  assert.doesNotMatch(shown('q02'), /\/|6/); assert.doesNotMatch(shown('q04'), /\d/); assert.doesNotMatch(shown('q10'), /40|\b8\b/); assert.doesNotMatch(shown('q12'), /24|36/); assert.doesNotMatch(shown('q13'), /1[,.]\d/);
  assert.doesNotMatch(shown('q19'), /\/|120/); assert.doesNotMatch(shown('q20'), /\d/); assert.doesNotMatch(shown('tl2'), /80 (?!quyển|books)|48|52/); assert.doesNotMatch(shown('tl3'), /215|197/);
});
