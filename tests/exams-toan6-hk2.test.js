/* Đề "Ôn cuối năm · Toán 6" (exams/toan6-hk2.js), Chương VI–IX: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan6-hk2';
const { KL, run } = load({ lessons: true, exams: [], now: '2027-05-15T20:00:00' });
run('exams/toan6-hk2.js');
pathScripts().forEach(run);
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-fr-cmp': 'q01', 'm6-fr-apply': 'q02', 'm6-fo-calc': 'q03', 'm6-fo-problems': 'q04', 'm6-de-calc': 'q05', 'm6-de-round': 'q06', 'm6-pc-calc': 'q07', 'm6-pc-apply': 'q08',
  'm6-li-objects': 'q09 q10', 'm6-li-segments': 'q11 q12', 'm6-an-kinds': 'q13 q14', 'm6-an-measure': 'q15 q16', 'm6-da-collect': 'q17 q18', 'm6-da-charts': 'q19 q20',
  'm6-ch-outcomes': 'q21 q22', 'm6-ch-experimental': 'q23 q24',
};
const WRITTEN_ONLY = ['m6-fr-mixed', 'm6-pc-def'];   // không có câu trắc nghiệm; tỉ số có trong tự luận tl1, hỗn số chỉ có ở đề giữa học kỳ
const LESSONS = ['m6-fractions', 'm6-fraction-ops', 'm6-decimals', 'm6-percent', 'm6-lines', 'm6-angles', 'm6-data', 'm6-chance'];
const FIGURES = ['q04', 'q09', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'q19', 'q20', 'q22', 'q23', 'tl2', 'tl3'];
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

test('toan6-hk2: end-of-year review, 24 questions, a third on chapters VI–VII, at least 2 for each lesson, 60 minutes', () => {
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 5, 60, true]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [8, 4, 4, 8]);
  assert.deepEqual(LESSONS.map((l) => ITEMS.filter((it) => it.question.review === l).length), [2, 2, 2, 2, 4, 4, 4, 4]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
});

/** Hướng của một đoạn thẳng (độ, ngược chiều kim đồng hồ, 0° chỉ sang phải), từ (x1, y1) đến (x2, y2). */
const dir = (l) => (Math.atan2(l.y1 - l.y2, l.x2 - l.x1) * 180 / Math.PI + 360) % 360;
const len = (l) => Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
const dots = (id) => els(FIGS[id].svg, 'circle').map((c) => [+c.cx, +c.cy]);

/* ---------- Chương VI–VII ---------- */
test('q01–q08: fractions, decimals and percentages', () => {
  given('q01', 'x/(−15) = 6/10'); numbers('q01', -15 * 6 / 10, [9, -15 * 10 / 6, -15 + (6 - 10)]);
  given('q02', 'Tâm hết 7/20 giờ, Lan hết 2/5 giờ, Hùng hết 5/12 giờ, Mai hết 22 phút'); const t = { Tâm: 60 * 7 / 20, Lan: 60 * 2 / 5, Hùng: 60 * 5 / 12, Mai: 22 }; assert.equal(right('q02'), Object.keys(t).sort((a, b) => t[a] - t[b])[0]); assert.deepEqual(Object.values(t).map(Math.round), [21, 24, 25, 22]);
  numbers('q03', (5 / 6 - 3 / 4) * 8, [(5 / 6 - 3 / 4) / 8, (5 - 3) / (6 - 4) * 8, 12 / 8]);
  given('q04', '3/8', '240 lít'); numbers('q04', 240 * 8 / 5, [240 * 8 / 3, 240 * 5 / 8, 240 + 240 * 3 / 8]);
  const g = FIGS.q04.svg, water = box(els(g, 'polygon', 'water')[0]), tank = box(els(g, 'polygon', 'tank')[0]); near(water.h / tank.h, 5 / 8); near(water.y + water.h, tank.y + tank.h); assert.equal(els(g, 'line', 'mark').length, 7);
  given('q05', '−18,5 °C', '1,6 °C', '3 giờ'); numbers('q05', -18.5 + 3 * 1.6, [-18.5 - 3 * 1.6, -18.5 + 1.6, -14.3]);
  given('q06', '73 582,6', 'hàng nghìn'); assert.equal(Math.round(73582.6 / 1000) * 1000, 74000); assert.match(right('q06'), /bằng 0$/); assert.match(Q.q06.explain.vi, /74 000/);
  given('q07', '240', '85%'); numbers('q07', 240 * 85 / 100, [240 * 15 / 100, 240 - 85, 85]);
  given('q08', '40 000 000', '5,5%'); const c = 40000000; numbers('q08', c + c * 55 / 1000, [c * 55 / 1000, c + c * 55 / 100, c + c * 55 / 10000]);
});

/* ---------- Chương VIII ---------- */
test('q09–q12: points, lines, rays and segments, measured from the drawings', () => {
  const g = FIGS.q09.svg, [M, N, P] = dots('q09'), away = (X, l) => Math.abs((l.x2 - l.x1) * (X[1] - l.y1) - (l.y2 - l.y1) * (X[0] - l.x1)) / len(l), is = (X, c) => away(X, els(g, 'line', c)[0]) < 0.05;
  const pt = { M, N, P }, holds = (s) => s.split(' và ').every((x) => { const [a, sign, l] = x.split(' '); return is(pt[a], l) === (sign === '∈'); });
  for (const o of Q.q09.options) assert.equal(holds(o.text.vi), o.correct === true, o.text.vi); for (const [X, l] of [[M, 'e'], [P, 'd']]) assert.ok(away(X, els(g, 'line', l)[0]) > 30);
  assert.deepEqual(viTexts(FIGS.q10.svg).map((t) => t.t), ['M', 'N', 'P', 'Q']); const xs = dots('q10').map((p) => p[0]); assert.deepEqual(xs, up(xs)); assert.equal(right('q10'), 'Đoạn thẳng NP');
  const samples = [100, 200, 280, 360, 390], both = samples.filter((x) => x >= xs[1] && x <= xs[2]); assert.deepEqual(both, [200]);
  given('q11', '15 cm', 'AC = 6 cm'); const cb = 15 - 6; numbers('q11', 6 + cb / 2, [cb / 2, 15 / 2, cb]);
  const [A, C, Mid, B] = dots('q11').map((p) => p[0]), k = (B - A) / 15; near((C - A) / k, 6, 1e-3); near(Mid - C, B - Mid, 1e-6); near((Mid - A) / k, 10.5, 1e-3); assert.equal(els(FIGS.q11.svg, 'line', 'same').length, 2);
  given('q12', '9 cái cọc', '2,5 m'); numbers('q12', 8 * 2.5 / 2, [9 * 2.5 / 2, 8 * 2.5, 5 * 2.5]); const st = els(FIGS.q12.svg, 'polygon', 'stake').map((p) => box(p).x); assert.equal(st.length, 9); st.slice(1).forEach((x, i) => near(x - st[i], 40));
});

test('q13–q16: angles, measured from the drawings', () => {
  const r = els(FIGS.q13.svg, 'line', 'ray').map(dir); [0, 30, 75, 125].forEach((d, i) => near(r[i], d, 0.05));
  const all = r.flatMap((a, i) => r.slice(i + 1).map((b) => Math.round(b - a))); assert.deepEqual(up(all), [30, 45, 50, 75, 95, 125]); numbers('q13', all.filter((a) => a > 90 && a < 180).length, [0, 1, all.filter((a) => a >= 75).length]);
  const c = FIGS.q14.svg, h = dir(els(c, 'line', 'hour')[0]), m = dir(els(c, 'line', 'minute')[0]); near(m, 90, 0.01); near((m - h + 360) % 360, 5 * 30, 0.1);
  const kind = (a) => (a < 90 ? 'góc nhọn' : a === 90 ? 'góc vuông' : a < 180 ? 'góc tù' : 'góc bẹt'); assert.equal(right('q14'), `${5 * 30}°, góc tù`); assert.deepEqual([...wrongs('q14')], [4 * 30, 6 * 30, 5 * 5].map((a) => `${a}°, ${kind(a)}`));
  const p = FIGS.q15.svg, ox = dir(els(p, 'line', 'ox')[0]), oy = dir(els(p, 'line', 'oy')[0]); near(ox, 180); near(oy, 140, 0.05); numbers('q15', 180 - 140, [140, 30 - 10, 90 - 40]);
  const O = [200, 212], marks = viTexts(p).filter((t) => /^\d+$/.test(t.t)); for (const t of marks) { const x = +t.x - O[0], a = Math.round(Math.acos(Math.max(-1, Math.min(1, x / (t['font-weight'] && t.fill === '#1d4ed8' ? 108 : 143)))) * 180 / Math.PI); assert.equal(+t.t, t.fill === '#1d4ed8' ? a : 180 - a); }
  const size = Object.fromEntries(['A', 'B', 'C', 'D'].map((n) => { const [a, b] = els(FIGS.q16.svg, 'line', 'side' + n); near(len(a), len(b), 0.05); return [n, [Math.round(dir(b) - dir(a)), len(a)]]; }));
  assert.deepEqual(Object.values(size).map((s) => s[0]), [70, 40, 55, 25]); const best = (i) => Object.keys(size).sort((a, b) => size[b][i] - size[a][i])[0]; assert.equal(right('q16'), 'Góc ' + best(0)); assert.equal(wrongs('q16')[0], 'Góc ' + best(1));
});

/* ---------- Chương IX ---------- */
/** Đọc chiều cao cột theo trục đứng của chính hình. */
function bars(id, cls) {
  const ax = viTexts(FIGS[id].svg).filter((t) => /^\d+$/.test(t.t) && t['text-anchor'] === 'end').map((t) => [+t.t, t.y - 7]), [v0, y0] = ax[0], [v1, y1] = ax[ax.length - 1];
  return els(FIGS[id].svg, 'polygon', cls).map((p) => { const b = box(p); near(b.y + b.h, y0, 1e-6); return Math.round((v0 + (y0 - b.y) * (v1 - v0) / (y0 - y1)) * 1000) / 1000; });
}
test('q17–q20: data and charts', () => {
  const [mon, rain] = cells('q17').map((r) => r.slice(1).map(Number)); assert.deepEqual(mon, [4, 5, 6, 7, 8]); const bad = mon.filter((m, i) => rain[i] > new Date(2027, m, 0).getDate()); assert.deepEqual(bad, [6]); assert.match(right('q17'), /^Tháng 6 .*31/);
  assert.equal(rain[0], 0); assert.equal(rain[3], rain[4]); assert.ok(rain[1] < rain[3]); assert.match(right('q18'), /quan sát/);
  const packs = els(FIGS.q19.svg, 'polygon', 'pack').map((p) => ({ ...box(p), half: p.class.includes('half') })), key = packs.pop(), ys = [...new Set(packs.map((p) => p.y))], n = ys.map((y) => packs.filter((p) => p.y === y).reduce((s, p) => s + p.w / key.w, 0));
  assert.deepEqual(n, [3, 4.5, 2.5]); assert.ok(viTexts(FIGS.q19.svg).some((t) => t.t === '= 20 kg')); numbers('q19', (n[1] - n[0]) * 20, [(4 - 3) * 20, (5 - 3) * 20, n[1] - n[0]]);
  const cam = bars('q20', 'cam'), dua = bars('q20', 'dua'); assert.deepEqual([cam, dua], [[12, 24, 28], [24, 16, 32]]); const d = cam.map((v, i) => Math.abs(v - dua[i])), day = ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  assert.equal(right('q20'), `${day[d.indexOf(Math.max(...d))]}, ${Math.max(...d)} cốc`); assert.deepEqual([...wrongs('q20')], [`Chủ nhật, ${d[2]} cốc`, `Thứ Bảy, ${d[1]} cốc`, `Thứ Sáu, ${d[0] / 4} cốc`]);
});

test('q21–q24: outcomes, events and experimental probability', () => {
  const div = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((k) => n % k === 0).length, prime = (n) => div(n) === 2, cards = Array.from({ length: 12 }, (_, i) => i + 1), ok = cards.filter(prime);
  numbers('q21', ok.length, [ok.filter((n) => n !== 2).length, ok.length + 1, 12]);
  const s = els(FIGS.q22.svg, 'polygon', 'sector'); assert.equal(s.length, 8); const a = dir(els(FIGS.q22.svg, 'line', 'needle')[0]), at = viTexts(FIGS.q22.svg).map((t) => [+t.t, dir({ x1: 200, y1: 118, x2: +t.x, y2: +t.y - 7 })]), hit = at.sort((x, y) => Math.abs(x[1] - a) - Math.abs(y[1] - a))[0]; near(hit[1], a, 0.1); assert.equal(hit[0], 6);
  assert.deepEqual(Q.q22.options.map((o) => !!o.correct).join(), [hit[0] % 3 === 0, hit[0] > 6, hit[0] % 2 === 1, prime(hit[0])].join());
  const [face, times] = cells('q23').map((r) => r.slice(1).map(Number)), all = times.reduce((x, y) => x + y), sum = (f) => times.filter((_, i) => f(face[i])).reduce((x, y) => x + y, 0); assert.equal(all, 50); given('q23', '50 lần', 'lớn hơn 4');
  numbers('q23', sum((f) => f > 4) / all, [2 / 6, sum((f) => f >= 4) / all, sum((f) => f === 6) / all]);
  given('q24', '40 ngày đầu', 'muộn 6 ngày', '10 ngày tiếp theo'); const vi = (v) => String(v).replace('.', ','); assert.equal(right('q24'), `Giảm từ ${vi(6 / 40)} xuống ${vi(6 / 50)}`); assert.ok(wrongs('q24').includes(`Tăng từ 0,15 lên ${vi((6 + 10) / 50)}`));
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  near(2.5 * -0.4 + 3 / 4 / (1 / 2), 1 / 2); given('tl1', '1 200 m²', '35%', '5/6'); const tree = 1200 * 35 / 100, pitch = tree * 5 / 6; assert.deepEqual([tree, pitch], [420, 350]); near(pitch / 1200, 7 / 24); for (const t of ['= 1/2 (', '= 420 (', '= 350 (', '= 7/24 (']) assert.ok(W.tl1.solution.vi.includes(t), t);
  const g = FIGS.tl2.svg, x = 180, m = dir(els(g, 'line', 'om')[0]), t = dir(els(g, 'line', 'ot')[0]); near(x - m, 45, 0.05); near(x - t, 110, 0.05); near(t, 70, 0.05); near(m - t, 65, 0.05); near(m, 135, 0.05); for (const s of ['= 70° (', '= 65° (', '= 135°', 'góc tù (']) assert.ok(W.tl2.solution.vi.includes(s), s);
  const b = bars('tl3', 'pet'), n = b.reduce((p, q) => p + q); assert.deepEqual(b, [24, 15, 21]); assert.equal(n, 60); near(b[2] / n, 0.35); assert.ok(W.tl3.solution.vi.includes('mèo 24 lần, cá 15 lần, thỏ 21 lần') && W.tl3.solution.vi.includes('= 9 (lần)') && W.tl3.solution.vi.includes('= 35%'));
});

test('no figure or description shows the answer', () => {
  assert.doesNotMatch(shown('q04'), /384|5\/8|\b[58]\b/); assert.doesNotMatch(shown('q11'), /10[,.]5|4[,.]5|\b9\b/); assert.doesNotMatch(shown('q12'), /10|20|\b[89]\b/); assert.doesNotMatch(shown('q13'), /95|125|75|tù|obtuse/); assert.doesNotMatch(shown('q14'), /°|tù/);
  assert.doesNotMatch(shown('q15'), /\b(40|140|50)\b/); assert.doesNotMatch(shown('q16'), /°|lớn nhất|largest/); assert.doesNotMatch(shown('q19'), /30|90|60/); assert.doesNotMatch(shown('q20'), /12|28/); assert.doesNotMatch(shown('q23'), /16|32/); assert.doesNotMatch(shown('tl2'), /70|65|135/); assert.doesNotMatch(shown('tl3'), /15|21|60|35/);
});

test('the two semester 2 reviews of grade 6 do not repeat a question or a set of options', () => {
  run('exams/toan6-ghk2.js');
  const mid = M.items(M.get('toan6-ghk2')).map((it) => it.question), key = (q) => q.options.map((o) => o.text.vi).sort().join('|');
  for (const it of ITEMS) for (const q of mid) { assert.notEqual(it.question.prompt.vi, q.prompt.vi); assert.notEqual(key(it.question), key(q), it.key + ' / ' + q.id); }
});
