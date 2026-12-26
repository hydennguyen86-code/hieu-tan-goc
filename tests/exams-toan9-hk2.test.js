/* Đề "Ôn cuối năm · Toán 9" (exams/toan9-hk2.js), Chương VI–X: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const ID = 'toan9-hk2';
const { KL, run } = load({ lessons: true, exams: [], now: '2027-05-15T20:00:00' });
run('exams/toan9-hk2.js');
pathScripts().forEach(run);
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js): 24 kĩ năng, mỗi kĩ năng một câu. */
const TAGS = {
  'm9-pb-values': 'q01', 'm9-pb-graph': 'q02', 'm9-qd-disc': 'q03', 'm9-qd-apply': 'q04', 'm9-vt-sumprod': 'q05', 'm9-vt-twonums': 'q06', 'm9-qp-setup': 'q07', 'm9-qp-solve': 'q08',
  'm9-fq-relative': 'q09', 'm9-fq-grouped': 'q10', 'm9-ss-space': 'q11', 'm9-ss-prob': 'q12',
  'm9-ia-def': 'q13', 'm9-ia-apply': 'q14', 'm9-cic-circum': 'q15', 'm9-cic-in': 'q16', 'm9-cq-angles': 'q17', 'm9-cq-shapes': 'q18', 'm9-rp-angles': 'q19', 'm9-rp-rotate': 'q20',
  'm9-cc-cylinder': 'q21', 'm9-cc-cone': 'q22', 'm9-sp-formulas': 'q23', 'm9-sp-apply': 'q24',
};
const LESSONS = ['m9-parabola', 'm9-quadratic', 'm9-vieta', 'm9-quadratic-problems', 'm9-frequency', 'm9-sample-space', 'm9-inscribed-angles', 'm9-circum-incircle', 'm9-cyclic-quad', 'm9-regular-polygons', 'm9-cylinder-cone', 'm9-sphere'];
const FIGURES = ['q02', 'q08', 'q10', 'q13', 'q14', 'q16', 'q17', 'q18', 'q20', 'q21', 'q22', 'q24', 'tl2', 'tl3'];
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

test('toan9-hk2: end-of-year review, 24 questions in 4 parts, 60 minutes; no question or figure shared with toan9-ghk2', () => {
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan9', 9, 5, 60, true]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [8, 4, 8, 4]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 24 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual([W.tl1.review, W.tl2.review, W.tl3.review], ['m9-quadratic-problems', 'm9-cyclic-quad', 'm9-cylinder-cone']);
  run('exams/toan9-ghk2.js'); const mid = M.get('toan9-ghk2'), seen = new Set([...M.items(mid).map((it) => it.question.prompt.vi), ...mid.written.map((w) => w.prompt.vi)]);
  for (const p of [...ITEMS.map((it) => it.question.prompt.vi), ...E.written.map((w) => w.prompt.vi)]) assert.ok(!seen.has(p), p);
});

const PI = Math.PI;
const deg = (P, V, R) => { const a = Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(R[1] - V[1], R[0] - V[0]), d = Math.abs(a) * 180 / PI; return d > 180 ? 360 - d : d; };
const ends = (l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]];
const seg = (id, cls) => { const l = els(FIGS[id].svg, 'line', cls); assert.equal(l.length, 1, id + ' ' + cls); return ends(l[0]); };
const dist = (P, R) => Math.hypot(P[0] - R[0], P[1] - R[1]);

/* ---------- Chương VI ---------- */
test('q01–q04: parabola and quadratic equations', () => {
  numbers('q01', -2 / 3 * 9, [6, (-2 / 3 * -3) ** 2, -2 / 3 * -3]);
  const O = [200, 60], u = 26, pt = els(FIGS.q02.svg, 'circle')[0], x = (pt.cx - O[0]) / u, y = (O[1] - pt.cy) / u; assert.deepEqual([x, y], [4, -6]); const a = y / x ** 2;
  for (const [X, Y] of ptsOf(els(FIGS.q02.svg, 'polyline', 'graph')[0])) near((O[1] - Y) / u, a * ((X - O[0]) / u) ** 2, 0.02);
  for (const o of Q.q02.options) { const [p, q] = o.text.vi.slice(1, -1).split('; ').map((t) => value(t)); assert.equal(Math.abs(a * p * p - q) < 1e-9, o.correct === true, o.text.vi); }
  const D = { 'x² + 4x + 5 = 0': [1, 4, 5], '9x² − 6x + 1 = 0': [9, -6, 1], '−3x² + x + 5 = 0': [-3, 1, 5], 'x² + 7 = 0': [1, 0, 7] };
  for (const o of Q.q03.options) { const [A, B, C] = D[o.text.vi]; for (const t of [-2, 1, 3]) near(value(o.text.vi.split(' = ')[0].replace(/^−/, '0 − '), t), A * t * t + B * t + C); assert.equal(B * B - 4 * A * C > 0, o.correct === true, o.text.vi); }
  const r = roots(1, -3, -108); assert.deepEqual(r, [-9, 12]); assert.equal(12 * 9 / 2, 54); numbers('q04', r[1], [roots(1, -3, -54)[1], 12 + 3, 54 / 3]);
});

test('q05–q08: sum and product of roots, word problems', () => {
  const [p, r] = roots(1, -9, 6); near(1 / p + 1 / r, 3 / 2); numbers('q05', 9 / 6, [6 / 9, -9 / 6, 1 / 9]);
  assert.deepEqual(roots(1, 11, 24), [-8, -3]); assert.deepEqual(roots(1, -11, 24), [3, 8]); assert.match(right('q06'), /^Bước 1 sai: hệ số của x phải là 11$/); assert.match(Q.q06.explain.vi, /−3 và −8/);
  const profit = (x) => (30 - x) * (40 + 2 * x), at = [1, 4, 6, 11]; assert.equal(profit(4), 1248); assert.equal(profit(6), 1248);
  for (const o of Q.q07.options) { const [l, e] = o.text.vi.split(' = '); assert.equal(value(e), 1248); assert.equal(at.every((x) => value(l, x) === profit(x)), o.correct === true, o.text.vi); }
  const w = roots(1, 4, -12 - 105); assert.deepEqual(w, [-13, 9]); numbers('q08', 9, [13, 9 + 6, 9 - 2]); assert.equal(15 * 7, 105);
  const n = ptsOf(els(FIGS.q08.svg, 'polygon', 'new')[0]), s = ptsOf(els(FIGS.q08.svg, 'polygon', 'old')[0]), side = s[1][0] - s[0][0], k = side / 9; near(s[2][1] - s[1][1], side); near((n[1][0] - n[0][0]) / k, 15); near((n[2][1] - n[1][1]) / k, 7);
});

/* ---------- Chương VII, VIII ---------- */
test('q09–q12: relative frequency and probability', () => {
  numbers('q09', 6 / 0.15, [6 * 15, 100, 40 - 6]);
  const g = FIGS.q10.svg, dots = els(g, 'circle').map((c) => [+c.cx, +c.cy]), xt = viTexts(g).filter((t) => /,5$/.test(t.t)), yt = Object.fromEntries(viTexts(g).filter((t) => t['text-anchor'] === 'end').map((t) => [t.t, t.y - 7]));
  const f = dots.map(([x, y], i) => { near(x, +xt[i].x); return [num(xt[i].t), Math.round(10 + (yt[10] - y) / (yt[10] - yt[40]) * 30)]; }); assert.deepEqual(f, [[22.5, 20], [27.5, 40], [32.5, 30], [37.5, 10]]); assert.equal(f.reduce((s, p) => s + p[1], 0), 100);
  const top = f.sort((a, b) => b[1] - a[1])[0][0]; assert.equal(right('q10'), `[${top - 2.5}; ${top + 2.5})`); assert.equal(wrongs('q10').some((t) => t === '[25; 30)'), false);
  for (const o of Q.q10.options) { const [a, b] = o.text.vi.slice(1, -1).split('; ').map((t) => value(t)); assert.equal(b - a, 5); assert.equal((a + b) / 2 === top, o.correct === true, o.text.vi); assert.equal(o.text.en, o.text.vi.replace(/(\d),(\d)/g, '$1.$2').replace(';', ',')); }
  const d = [0, 3, 6, 8], all = d.flatMap((a) => d.filter((b) => b !== a && a !== 0).map((b) => 10 * a + b)); assert.ok(Q.q11.explain.vi.includes('{' + all.join('; ') + '}')); numbers('q11', all.length, [4 * 3, 4 * 4, 4 * 3 / 2]);
  const fix = []; for (const a of [0, 1, 2]) for (const b of [0, 1, 2]) for (const c of [0, 1, 2]) if (new Set([a, b, c]).size === 3) fix.push((a === 0) + (b === 1) + (c === 2)); assert.equal(fix.length, 6);
  const P = (h) => fix.filter(h).length / 6; numbers('q12', P((k) => k === 0), [1 / 6, P((k) => k === 1), P((k) => k > 0)]);
});

/* ---------- Chương IX ---------- */
test('q13–q16: inscribed angles, circumscribed and inscribed circles, measured from the drawing', () => {
  const ring = (id) => { const c = els(FIGS[id].svg, 'circle', 'ring')[0]; return { O: [+c.cx, +c.cy], r: +c.r }; };
  let { O, r } = ring('q13'); const [C, A] = seg('q13', 'ca'), B = seg('q13', 'cb')[1]; for (const P of [A, B, C]) near(dist(P, O), r, 0.02);
  near(deg(A, O, B), 110, 0.05); near(deg(A, C, B), 55, 0.05); assert.deepEqual([seg('q13', 'oa'), seg('q13', 'ob'), seg('q13', 'ab')], [[O, A], [O, B], [A, B]]); assert.equal(right('q13'), '∠ACB');
  ({ O, r } = ring('q14')); const [a, b] = seg('q14', 'ab'), [, c] = seg('q14', 'ac'), [c2, d] = seg('q14', 'cd'); assert.deepEqual(c, c2); assert.deepEqual(seg('q14', 'ad'), [a, d]); near(dist(a, b), 2 * r, 0.02);
  for (const P of [a, b, c, d]) near(dist(P, O), r, 0.02); near(deg(c, a, b), 28, 0.05); near(deg(a, d, c), 62, 0.05); assert.ok((c[1] - O[1]) * (d[1] - O[1]) < 0); numbers('q14', 90 - 28, [28, 2 * 28, 180 - 62]);
  const h = Math.hypot(14, 48); numbers('q15', h / 2, [h, (14 + 48) / 2, 48 / 2]);
  const s3 = Math.sqrt(3); numbers('q16', 18 * s3 / 6, [18 * s3 / 3, 18 * s3 / 2, 9]);
  const t = ptsOf(els(FIGS.q16.svg, 'polygon', 'lawn')[0]), bed = els(FIGS.q16.svg, 'circle', 'bed')[0], k = (t[1][0] - t[0][0]) / 18; near(dist(t[0], t[2]) / k, 18, 0.01); near(dist(t[1], t[2]) / k, 18, 0.01); near(bed.r / k, 3 * s3, 0.01); near(+bed.cy + +bed.r, t[0][1], 0.02);
});

test('q17–q20: inscribed quadrilaterals and regular polygons', () => {
  const x = 180 / 5; numbers('q17', 2 * x, [x, 3 * x, 2 * 360 / 5]);
  const c = els(FIGS.q17.svg, 'circle', 'ring')[0], O = [+c.cx, +c.cy], [A, B, C, D] = ptsOf(els(FIGS.q17.svg, 'polygon', 'quad')[0]); for (const P of [A, B, C, D]) near(dist(P, O), +c.r, 0.02); near(deg(B, A, D), 72, 0.05); near(deg(B, C, D), 108, 0.05);
  const [a, b, e, d] = ptsOf(els(FIGS.q18.svg, 'polygon', 'quad')[0]); near(deg(b, a, d), 90, 0.05); near(deg(b, e, d), 90, 0.05); assert.ok(Math.abs(deg(a, b, e) - 90) > 20, 'clearly not a rectangle');
  const m = [(b[0] + d[0]) / 2, (b[1] + d[1]) / 2], R = dist(b, d) / 2; near(dist(a, m), R, 0.02); near(dist(e, m), R, 0.02); assert.ok(dist(a, e) < 1.9 * R); assert.match(right('q18'), /đường kính BD$/);
  numbers('q19', 360 / (180 - 165), [180 / 15, 180 - 165, 24 - 2]);
  const V = ptsOf(els(FIGS.q20.svg, 'polygon', 'penta')[0]), o = [200, 138], t = -144 * PI / 180, turn = (P) => { const dx = P[0] - o[0], dy = o[1] - P[1]; return [o[0] + dx * Math.cos(t) - dy * Math.sin(t), o[1] - (dx * Math.sin(t) + dy * Math.cos(t))]; };
  assert.equal(right('q20'), 'Điểm ' + 'ABCDE'[V.findIndex((P) => dist(P, turn(V[0])) < 0.05)]); for (let i = 0; i < 5; i++) near(dist(V[i], V[(i + 1) % 5]), dist(V[0], V[1]), 0.03);
  for (const l of 'ABCDE') { const q = viTexts(FIGS.q20.svg).find((v) => v.t === l), at = [+q.x, q.y - 7]; assert.equal('ABCDE'[V.map((P) => dist(P, at)).reduce((best, v, i, arr) => (v < arr[best] ? i : best), 0)], l); }
});

/* ---------- Chương X ---------- */
test('q21–q24: cylinders, cones and spheres', () => {
  const r = 0.2, h = 3.5; numbers('q21', 2 * PI * r * h, [2 * PI * 0.4 * h, PI * r * r * h, 2 * PI * r * h + 2 * PI * r * r]); near(1.4 * PI, 4.4, 0.05);
  const col = (cls) => dist(...seg('q21', cls)); near(col('tall') / col('wide'), 3.5 / 0.4, 0.01);
  const R = Math.sqrt(17 ** 2 - 15 ** 2); assert.equal(R, 8); numbers('q22', PI * 64 * 15 / 3, [PI * 64 * 15, PI * 8 * 15 / 3, PI * 8 * 17]); near(dist(...seg('q22', 'slant')) / dist(...seg('q22', 'height')), 17 / 15, 1e-3);
  const s = Math.sqrt(144 / 4), V = (x) => 4 / 3 * PI * x ** 3; numbers('q23', V(s), [4 * PI * s ** 3, V(12), 4 / 3 * PI * s ** 2]);
  numbers('q24', PI * 9 * (18 - 6) + V(3), [PI * 9 * 18 + V(3), PI * 9 * 12, PI * 9 * 12 + V(3) / 2]); near(dist(...seg('q24', 'long')) / dist(...seg('q24', 'wide')), 3, 1e-6);
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  assert.deepEqual(roots(1, -7, -30), [-3, 10]); near(1 / 10 + 1 / 15, 1 / 6); assert.match(W.tl1.solution.vi, /máy thứ nhất cần 10 giờ, máy thứ hai cần 15 giờ/);
  const [A, B] = seg('tl2', 'ab'), C = seg('tl2', 'ac')[1], D = seg('tl2', 'ad')[1], H = seg('tl2', 'dh')[1], k = dist(A, C) / 6, O = [(A[0] + B[0]) / 2, A[1]]; near(dist(C, O), dist(A, B) / 2, 0.01); near(dist(C, D) / k, 3, 1e-6);
  near(dist(C, D) + dist(D, B), dist(C, B), 1e-6); near(deg(A, C, B), 90, 0.01); near(deg(D, H, A), 90, 0.01); near(H[1], A[1]); near(deg(C, H, D), deg(C, A, D), 0.01);
  const m = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2]; for (const P of [A, C, D, H]) near(dist(P, m) / k, 3 * Math.sqrt(5) / 2, 1e-3); near(3 * Math.sqrt(5) / 2, 3.35, 0.005); assert.match(W.tl2.solution.vi, /3√5\/2 \(cm\), khoảng 3,35 cm/);
  const l = Math.hypot(1.5, 2); assert.equal(l, 2.5); for (const p of [3.14, PI]) { assert.equal((p * 1.5 * l).toFixed(1), '11.8'); assert.equal((p * (1.5 ** 2 * 4 + 1.5 ** 2 * 2 / 3)).toFixed(1), '33.0'); } assert.match(W.tl3.solution.vi, /≈ 11,8 \(m²\)[^]*≈ 33,0 \(m³\)/);
  near(dist(...seg('tl3', 'tall')) / dist(...seg('tl3', 'top')), 2); near(dist(...seg('tl3', 'tall')) / dist(...seg('tl3', 'radius')), 4 / 1.5, 0.01);
});

test('no figure or description shows the answer', () => {
  assert.doesNotMatch(shown('q02'), /−4/); assert.doesNotMatch(shown('q08'), /\b(9|13|15|7) ?m/); assert.doesNotMatch(FIGS.q10.svg + shown('q10'), />25<|>30;|\[/); assert.doesNotMatch(FIGS.q13.alt.vi, /nội tiếp|ở tâm/); assert.doesNotMatch(shown('q14'), /62/);
  assert.doesNotMatch(shown('q16'), /√/); assert.doesNotMatch(shown('q17'), /72|36/); assert.doesNotMatch(shown('q18'), /BD|đường kính|diameter/); assert.doesNotMatch(shown('q20'), /144|72/); assert.doesNotMatch(shown('q22'), /\b8\b/); assert.doesNotMatch(shown('q24'), /12|144/); assert.doesNotMatch(shown('tl3'), /2[,.]5/);
});
