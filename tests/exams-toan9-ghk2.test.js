/* Đề "Ôn giữa học kỳ 2 · Toán 9" (exams/toan9-ghk2.js), Chương VI–VIII: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-ghk2';
const { KL, run } = load({ lessons: true, exams: [], now: '2027-03-15T20:00:00' });
run('exams/toan9-ghk2.js');
pathScripts().forEach(run);
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm9-pb-values': 'q01 q03', 'm9-pb-graph': 'q02', 'm9-qd-disc': 'q04 q05', 'm9-qd-apply': 'q06', 'm9-vt-sumprod': 'q07 q08', 'm9-vt-twonums': 'q09',
  'm9-qp-setup': 'q10', 'm9-qp-solve': 'q11', 'm9-fq-relative': 'q12 q13', 'm9-fq-grouped': 'q14 q15', 'm9-ss-space': 'q16 q17', 'm9-ss-prob': 'q18 q19 q20',
};
const LESSONS = ['m9-parabola', 'm9-quadratic', 'm9-vieta', 'm9-quadratic-problems', 'm9-frequency', 'm9-sample-space'];
const FIGURES = ['q02', 'q03', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q18', 'q20', 'tl2', 'tl3'];
const M = KL.mockExams, E = M.get(ID), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Giá trị của một biểu thức viết như trong đề: "−5/7", "50/(x + 5)", "3√3", "2 304π". */
function value(text, x) {
  const s = text.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/·/g, '*').replace(/²/g, '**2').replace(/³/g, '**3')
    .replace(/(\d)\s*(?=[xπ√(])/g, '$1*').replace(/\)\s*(?=\()/g, ')*').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/π/g, 'Math.PI');
  assert.match(s.replace(/Math\.(sqrt|PI)/g, ''), /^[\dx.()+\-*/ ]+$/, text);
  return Function('x', 'return ' + s)(x);
}
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
const wrongs = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const num = (t) => value(t.replace(/%$|°$| (m²|cm³|cm|m)$/, ''));
const up = (a) => [...a].sort((x, y) => x - y);
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại; bản tiếng Anh cùng các số ấy. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  const got = up(wrongs(id).map(num)), want = up(mistakes);
  assert.equal(got.length, want.length, id); got.forEach((v, i) => near(v, want[i], 1e-9, id));
  for (const t of wrongs(id)) assert.ok(Math.abs(num(t) - answer) > 1e-6, id + ' ' + t);
  assert.deepEqual([...texts(id, 'en')], [...texts(id)].map((t) => t.replace(/(\d),(\d)/g, '$1.$2')), id + ' en');
}
/** Cặp nghiệm "a và b": đúng một phương án là hai nghiệm thật; các phương án sai là các cặp đã tính lại. */
function pairs(id, answer, mistakes) {
  const read = (t) => up(t.split(' và ').map(num)), same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-9);
  assert.ok(same(read(right(id)), up(answer)), id);
  for (const m of mistakes) assert.equal(wrongs(id).filter((t) => same(read(t), up(m))).length, 1, id + ' ' + m);
  assert.equal(mistakes.length, 3); assert.deepEqual([...texts(id, 'en')], [...texts(id)].map((t) => t.replace(' và ', ' and ')), id + ' en');
}
const roots = (a, b, c) => { const d = b * b - 4 * a * c; assert.ok(d >= 0); return up([(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)]); };

test(ID + ': written problems are 3 × 1 point with a mark for each step; every skill is tagged to the right lesson', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1, 1, 1]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  const real = KL.today.SKILLS.filter((s) => LESSONS.includes(s.lesson)), lessonOf = Object.fromEntries(real.map((s) => [s.id, s.lesson]));
  assert.deepEqual(Object.keys(TAGS).sort(), [...real.map((s) => s.id)].sort());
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
      assert.ok(o.feedback[lang].length > 12, it.key);
      if (!o.correct) assert.doesNotMatch(o.feedback[lang], new RegExp('(^|[^\\p{L}\\d,./−])' + esc + '($|[^\\p{L}\\d/π√]($|\\D))', 'u'), it.key + ' ' + lang + ' gives away ' + ans);
      assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct|Sai rồi)|Con đã|You have|You did/, it.key);
    }
  }
  const all = JSON.stringify(E), en = [], vi = [];
  assert.doesNotMatch(all, /lũy|học kì/);
  (function walk(x) { if (x && typeof x === 'object') for (const k of Object.keys(x)) { if (k === 'en' && typeof x[k] === 'string') en.push(x[k]); else if (k === 'vi' && typeof x[k] === 'string') vi.push(x[k]); else walk(x[k]); } })(JSON.parse(all));
  for (const s of en) assert.doesNotMatch(s, /\d,\d/, 'decimal point in English: ' + s);
  for (const s of vi) assert.doesNotMatch(s, /\d\.\d/, 'decimal comma in Vietnamese: ' + s);
});

/* ---------- hình ---------- */
const attrs = (s) => Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const els = (svg, tag, cls) => [...svg.matchAll(new RegExp(`<${tag}\\b([^>]*)>`, 'g'))].map((m) => attrs(m[1])).filter((a) => !cls || (a.class || '').split(' ').includes(cls));
const len = (l) => Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
const ptsOf = (p) => p.points.split(' ').map((a) => a.split(',').map(Number));
const viTexts = (svg) => [...svg.matchAll(/<text(?![^>]*class="en)([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));
const shown = (id) => [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' ') + ' ' + FIGS[id].alt.vi + ' ' + FIGS[id].alt.en;

test(ID + ' figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), FIGURES);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    const segs = els(f.svg, 'line').filter((l) => l.stroke !== '#e2e8f0').map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);   // chữ được nằm trên đường lưới mờ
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

test('toan9-ghk2: mid-semester review, 20 questions in 4 parts, 11 of them on chapter VI, 60 minutes', () => {
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan9', 9, 3, 60, 'mid']);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [6, 5, 4, 5]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 20 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual([W.tl1.review, W.tl2.review, W.tl3.review], ['m9-vieta', 'm9-quadratic-problems', 'm9-sample-space']);
});

/* ---------- Chương VI ---------- */
test('q01–q03: parabolas, with the graphs measured from the drawing', () => {
  numbers('q01', 12 / 36, [12 / -6, 12 / -36, 36 / 12]);
  const g = FIGS.q02.svg, O = [200, 150], u = 32, coef = (cls) => {
    const pts = ptsOf(els(g, 'polyline', cls)[0]).map(([x, y]) => [(x - O[0]) / u, (O[1] - y) / u]).filter(([x]) => Math.abs(x) > 0.5), a = pts[0][1] / pts[0][0] ** 2;
    for (const [x, y] of pts) near(y, a * x * x, 0.02, cls); return a;
  };
  const v = { a: coef('pa'), b: coef('pb'), c: coef('pc') }, order = (k) => Object.keys(v).sort((p, q) => k(v[p]) - k(v[q])).join(' < ');
  assert.equal(right('q02'), order((x) => x)); assert.ok(wrongs('q02').includes(order(Math.abs))); assert.equal(texts('q02').filter((t) => { const s = t.split(' < ').map((k) => v[k]); return s[0] < s[1] && s[1] < s[2]; }).length, 1);
  const a = 18 / 60 ** 2; numbers('q03', a * 20 ** 2, [18 * 20 / 60, 18 * (20 / 120) ** 2, 18 - a * 400]);
  const d = ptsOf(els(FIGS.q03.svg, 'polyline', 'dish')[0]), k = (d[d.length - 1][0] - d[0][0]) / 120, low = Math.max(...d.map((p) => p[1]));
  near((low - d[0][1]) / k, 18, 0.05); for (const [x, y] of d) near((low - y) / k, ((x - 200) / k) ** 2 / 200, 0.05);
  const m = els(FIGS.q03.svg, 'circle')[0]; near((m.cx - 200) / k, 20, 0.01); near((low - m.cy) / k, 2, 0.05);
});

test('q04–q06: quadratic equations', () => {
  const none = (m) => 36 - 4 * 3 * m < 0;
  for (const o of Q.q04.options) { const [, s, n] = o.text.vi.match(/^m ([<>]) (\d+)$/), hold = (m) => (s === '<' ? m < +n : m > +n); assert.equal([-5, 0, 2.9, 3, 3.1, 5, 9, 9.5, 12, 13].every((m) => hold(m) === none(m)), o.correct === true, o.text.vi); }
  assert.equal(9 - 4 * 2 * -4, 41); assert.match(right('q05'), /^Từ bước 2/); assert.match(Q.q05.explain.vi, /41/);
  pairs('q06', roots(3, -10, 3), [[-3, -1 / 3], [5 + 4, 5 - 4], [9 / 6, 1 / 6]]);
});

test('q07–q11: sum and product of roots, word problems', () => {
  const [p, r] = roots(2, -7, 4); near((p + 1) * (r + 1), 6.5); numbers('q07', 2 + 3.5 + 1, [2 - 3.5 + 1, 2 + 1, 4 + 7 + 1]);
  pairs('q08', roots(7, 12, 5), [[1, 5 / 7], [-1, 5 / 7], [-1, -7 / 5]]);
  assert.ok((24 / 2) ** 2 < 4 * 40); assert.ok(24 ** 2 > 4 * 40); assert.equal(2 * (5 + 8), 26); assert.match(right('q09'), /^Không được, vì 12² < 4 · 40$/);
  let max = 0; for (let x = 0; x <= 12; x += 0.01) max = Math.max(max, x * (12 - x)); assert.ok(max < 40);
  const [neg, v] = roots(1, 5, -500); near(v, 20); assert.ok(neg < 0);
  for (const o of Q.q10.options) { const [l, e] = o.text.vi.split(' = '); assert.equal(Math.abs(value(l, v) - value(e)) < 1e-9, o.correct === true, o.text.vi); }
  const w = roots(2, 2 * 1.7, 1.7 ** 2 - 2.5 ** 2); near(w[1], 0.7); near(w[0], -2.4); numbers('q11', w[1], [w[0], 2.5 - 1.7, w[1] + 1.7]);
  const g = FIGS.q11.svg, l = els(g, 'line', 'ladder')[0], wall = els(g, 'line', 'wall')[0], k = len(l) / 2.5; near((wall.x1 - l.x1) / k, 0.7, 0.01); near((l.y1 - l.y2) / k, 2.4, 0.01); assert.equal(l.x2, wall.x1);
});

/* ---------- Chương VII ---------- */
const cells = (id) => { const t = viTexts(FIGS[id].svg), ys = [...new Set(t.map((c) => c.y))]; return ys.map((y) => t.filter((c) => c.y === y).sort((a, b) => a.x - b.x).map((c) => c.t)); };
test('q12–q15: frequency tables and charts', () => {
  const b = cells('q12'); assert.deepEqual(b, [['Số quyển', '1', '2', '3', '4'], ['Số bạn', '6', '14', '?', '8']]);
  const known = 6 + 14 + 8; numbers('q12', (40 - known) / 40 * 100, [40 - known, known / 40 * 100, 100 / 4]);
  const sl = els(FIGS.q13.svg, 'path', 'slice'), deg = sl.map((s) => {
    const [ox, oy, x1, y1, x2, y2] = s.d.match(/^M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) A100 100 0 0 1 ([\d.]+) ([\d.]+) Z$/).slice(1).map(Number), an = (x, y) => Math.atan2(x - ox, oy - y) * 180 / Math.PI; return (an(x2, y2) - an(x1, y1) + 360) % 360;
  });
  [126, 144, 90].forEach((d, i) => near(deg[i], d, 0.05)); assert.deepEqual(viTexts(FIGS.q13.svg)[0].t, 'Bạch đàn');
  numbers('q13', 240 * 126 / 360, [126, 126 / 360 * 100, 240 - 84]);
  const g = FIGS.q14.svg, bars = els(g, 'polygon', 'bar').map(ptsOf), tick = Object.fromEntries(viTexts(g).filter((t) => t['text-anchor'] === 'end').map((t) => [t.t, t.y - 7])), pc = (y) => 40 - (y - tick[40]) / ((tick[10] - tick[40]) / 30);
  const hs = bars.map((p) => Math.round(pc(p[0][1]) * 100) / 100); assert.deepEqual(hs, [10, 30, 40, 20]); for (const p of bars) near(pc(p[2][1]), 0, 1e-6);
  const under = viTexts(g).filter((t) => /^(2|3|4)\d0$/.test(t.t)); assert.deepEqual(under.map((t) => +t.t), [200, 250, 300, 350, 400]); bars.forEach((p, i) => { near(p[0][0], +under[i].x); near(p[1][0], +under[i + 1].x); });
  numbers('q14', 80 * (hs[2] + hs[3]) / 100, [80 * 0.4, hs[2] + hs[3], 80 * 0.2]);
  const j = cells('q15').slice(1).map(([a, m]) => [...a.match(/\d+/g).map(Number), +m]); assert.equal(j.reduce((s, r) => s + r[2], 0), 36);
  assert.equal(j.filter((r) => r[1] <= 170).reduce((s, r) => s + r[2], 0), 18); assert.match(right('q15'), /18 bạn bật xa dưới 170/); assert.notEqual(12 + 14 + 4, 12);
});

/* ---------- Chương VIII ---------- */
test('q16–q20: sample spaces and probability, counted one by one', () => {
  let perm = 0; for (const a of 'AKC') for (const b of 'AKC') for (const c of 'AKC') if (new Set([a, b, c]).size === 3) { perm++; assert.ok(Q.q16.explain.vi.includes(a + b + c)); }
  numbers('q16', perm, [3, 9, 27]);
  const cards = [1, 3, 5, 7], all = cards.flatMap((a, i) => cards.slice(i + 1).map((b) => `(${a}; ${b})`)), nam = Q.q17.prompt.vi.match(/\{(.*?)\}/)[1].match(/\(\d; \d\)/g);
  assert.deepEqual(all.filter((p) => !nam.includes(p)), ['(5; 7)']); assert.equal(nam.length, 5); assert.match(right('q17'), /\(5; 7\)/);
  const sums = [2, 3, 7].flatMap((a) => [1, 4, 5, 6].map((b) => a + b)), big = sums.filter((s) => s > 8).length;
  numbers('q18', big / 12, [sums.filter((s) => s >= 8).length / 12, [...new Set(sums)].filter((s) => s > 8).length / new Set(sums).size, big / 7]);
  const t = viTexts(FIGS.q18.svg).map((x) => x.t); assert.deepEqual(t.filter((x) => /^\d$/.test(x)), ['2', '3', '7', '1', '4', '5', '6']);
  const days = Array.from({ length: 12 }, (_, m) => new Date(2027, m + 1, 0).getDate()), year = days.reduce((a, b) => a + b), long = days.filter((d) => d === 31).length; assert.equal(year, 365); numbers('q19', long * 31 / year, [long / 12, (long - 1) * 31 / year, 31 / year]);
  const by = [0, 0, 0, 0]; for (let i = 0; i < 8; i++) by[(i & 1) + (i >> 1 & 1) + (i >> 2 & 1)]++; assert.deepEqual(by, [1, 3, 3, 1]); numbers('q20', by[2] / 8, [1 / 4, 2 / 3, (by[2] + by[3]) / 8]);
  const br = els(FIGS.q20.svg, 'line', 'branch'); assert.equal(br.length, 2 + 4 + 8); const leaf = viTexts(FIGS.q20.svg).filter((x) => /^[ST]$/.test(x.t) && +x.x === 342); assert.equal(leaf.map((x) => x.t).join(''), 'STSTSTST');
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  assert.deepEqual(roots(1, -8, 7), [1, 7]); const sq = (m) => { const r = roots(1, -8, m); return r[0] ** 2 + r[1] ** 2; }; near(sq(12), 40); assert.ok(16 - (64 - 20) / 2 < 0);
  let least = Infinity; for (let m = -20; m <= 16; m += 0.5) least = Math.min(least, sq(m)); assert.ok(least > 20); assert.match(W.tl1.solution.vi, /Vậy m = 12 [^]*không có giá trị nào của m/);
  const r = roots(4, -130, 1000 - 450); assert.deepEqual(r, [5, 27.5]); assert.ok(r[1] > 12.5); assert.equal((40 - 10) * (25 - 10), 450); assert.match(W.tl2.solution.vi, /cạnh hình vuông là 5 cm/);
  const sheet = ptsOf(els(FIGS.tl2.svg, 'polygon', 'sheet')[0]), k = (sheet[1][0] - sheet[0][0]) / 40; near((sheet[2][1] - sheet[1][1]) / k, 25); assert.equal(els(FIGS.tl2.svg, 'polygon', 'cut').length, 4);
  for (const c of els(FIGS.tl2.svg, 'polygon', 'cut').map(ptsOf)) { near((c[1][0] - c[0][0]) / k, 5); near((c[2][1] - c[1][1]) / k, 5); }
  const base = ptsOf(els(FIGS.tl2.svg, 'polygon', 'base')[0]); near((base[1][0] - base[0][0]) * (base[2][1] - base[1][1]) / k / k, 450);
  const m = cells('tl3')[1].slice(1).map(Number); assert.deepEqual(m, [4, 15, 19, 12]); assert.equal(m.reduce((a, b) => a + b), 50); m.forEach((v) => assert.ok(W.tl3.solution.vi.includes(`${v}/50 = ${v * 2}%`)));
  assert.ok(W.tl3.solution.vi.includes(`${m[2] + m[3]}/50`)); const ch = ['Huy', 'Hoa', 'Thu', 'Mai'], om = ch.flatMap((a, i) => ch.slice(i + 1).map((b) => [a, b])); assert.equal(om.length, 6);
  for (const [a, b] of om) assert.ok(W.tl3.solution.vi.includes(`${a} và ${b}`)); assert.equal(om.filter((p) => !p.includes('Huy')).length / 6, 1 / 2);
});

test('no figure or description shows the answer', () => {
  assert.doesNotMatch(shown('q02'), /\d/); assert.doesNotMatch(shown('q03'), /\b2 cm|200/); assert.doesNotMatch(shown('q10'), /1\/2|30/); assert.doesNotMatch(shown('q11'), /0[,.]7|2[,.]4/); assert.doesNotMatch(shown('q12'), /12|30/);
  assert.doesNotMatch(shown('q13'), /84|35/); assert.doesNotMatch(shown('q14'), /48|60/); assert.doesNotMatch(shown('q15'), /18 /); assert.doesNotMatch(shown('q18'), /1\/3|12|13/); assert.doesNotMatch(shown('q20'), /3\/8|8/); assert.doesNotMatch(shown('tl2'), /27|\b5 cm/);
});
