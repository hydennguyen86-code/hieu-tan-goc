/* Đề "Thi thử tháng 5 · Toán 8" (exams/toan8-t5.js), Chương X và ôn học kỳ 2: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-05-15T20:00:00' });
run('exams/toan8-t5.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan8-t5'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm8-pm-area': 'q02 q03 q04 q05 q06', 'm8-pm-volume': 'q01 q07 q08 q09 q10 q11',
  'm8-fa-equal': 'q12', 'm8-fo-addsub': 'q13',
  'm8-le-solve': 'q14', 'm8-wp-solve': 'q15', 'm8-lf-graph': 'q16',
  'm8-pr-classic': 'q17', 'm8-pr-experiment': 'q18',
  'm8-sm-cases': 'q19', 'm8-sm-ratio': 'q20', 'm8-py-apply': 'q21', 'm8-sr-figures': 'q22',
};
const CHAPTER = {
  VI: ['m8-fractions-alg', 'm8-fractions-alg-ops'], VII: ['m8-linear-eq', 'm8-word-problems', 'm8-functions-graphs', 'm8-linear-function', 'm8-slope'],
  VIII: ['m8-probability'], IX: ['m8-similar', 'm8-pythagoras', 'm8-similar-right'], X: ['m8-pyramids'],
};

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= (tol || 1e-9), (msg || '') + ` ${a} ≈ ${b}`);
/** Giá trị của một biểu thức viết như trong đề: "(x + 12)/(x² − 16)", "√369", "9 200". */
function value(text, x) {
  const s = text.replace(/(\d) (?=\d{3}\b)/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/·/g, '*').replace(/√(\d+)/g, '($1)**0.5').replace(/²/g, '**2').replace(/(\d|\))\s*(?=x|\()/g, '$1*');
  assert.match(s, /^[\dx.()+\-*/ ]+$/, text);
  return Function('x', 'return ' + s)(x);
}
/** Hai tập số trùng nhau (không kể thứ tự). */
function sameSet(got, want, id) {
  const up = (a) => [...a].sort((x, y) => x - y); got = up(got); want = up(want);
  assert.equal(got.length, want.length, id); got.forEach((v, i) => near(v, want[i], 1e-9, id));
}
const texts = (id, lang) => Q[id].options.map((o) => o.text[lang || 'vi']);
const right = (id) => Q[id].options.find((o) => o.correct).text.vi;
const wrongs = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.text.vi);
const num = (t) => value(t.replace(/^(x = |Khoảng )/, '').replace(/ (cm[²³]?|m|cây|tuần|con)$/, ''));
/** Đáp án đúng bằng `answer`; tập phương án sai đúng bằng các lỗi đã tính lại. */
function numbers(id, answer, mistakes) {
  near(num(right(id)), answer, 1e-9, id);
  sameSet(wrongs(id).map(num), mistakes, id);
  for (const t of wrongs(id)) assert.ok(Math.abs(num(t) - answer) > 1e-6, id + ' ' + t);
  for (const o of Q[id].options) near(value((o.text.en.match(/[−√\d][\d /.]*/) || [''])[0].trim()), num(o.text.vi), 1e-9, id + ' en');   // hai thứ tiếng cùng một số
}
const V = (S, h) => S * h / 3;   // thể tích hình chóp
const slant = (h, half) => Math.hypot(h, half);

/* ---------- khung ---------- */
test('toan8-t5: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan8', 8, 5, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [4, 7, 5, 6]);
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

test('11 pyramid questions cover every pyramid skill; 11 review questions, at least 2 from each of chapters VI–IX', () => {
  const real = Object.fromEntries(KL.today.SKILLS.map((s) => [s.id, s.lesson]));
  for (const [id, lesson] of Object.entries(real)) if (lesson === 'm8-pyramids') assert.ok(TAGS[id], id);
  const seen = Object.entries(TAGS).flatMap(([s, ids]) => ids.split(' ').map((id) => [id, s]));
  assert.deepEqual(seen.map((x) => x[0]).sort(), [...ITEMS.map((it) => it.key)].sort());
  for (const [id, s] of seen) assert.equal(Q[id].review, real[s], id);
  const count = (c) => ITEMS.filter((it) => CHAPTER[c].includes(it.question.review)).length;
  assert.deepEqual(Object.keys(CHAPTER).map(count), [2, 3, 2, 4, 11]);
  assert.equal(W.tl1.review, 'm8-pyramids'); assert.equal(W.tl2.review, 'm8-word-problems');
  const kinds = new Set(ITEMS.map((it) => it.question.kind));
  for (const k of ['compute', 'explain', 'find-error', 'what-if', 'real-world', 'connect']) assert.ok(kinds.has(k), k);
});

test('answers are balanced; the right one is rarely the only longest or only shortest', () => {
  const at = [0, 0, 0, 0];
  for (const it of ITEMS) { assert.equal(it.question.options.length, 4, it.key); at[it.question.options.findIndex((o) => o.correct)]++; }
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

test('feedback on a wrong option never gives the answer; wording follows the style guide', () => {
  for (const it of ITEMS) for (const lang of ['vi', 'en']) {
    const ans = it.question.options.find((o) => o.correct).text[lang];
    for (const o of it.question.options) {
      assert.ok(o.feedback[lang].length > 15, it.key);
      if (!o.correct) assert.ok(!o.feedback[lang].includes(ans), it.key + ' ' + lang + ' gives away ' + ans);
      assert.doesNotMatch(o.feedback[lang], /^(Đúng rồi|Chính xác|Correct|Sai rồi)/, it.key);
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
const dist = (P, R) => Math.hypot(P[0] - R[0], P[1] - R[1]);
const FIGS = Object.fromEntries([...ITEMS.map((it) => [it.key, it.question.figure]), ...E.written.map((w) => [w.id, w.figure])].filter((x) => x[1]));

test('9 figures: 400 wide, letters at least 20, nothing off the card, no label on another label or on a line (vi and en)', () => {
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q02', 'q06', 'q08', 'q16', 'q19', 'q21', 'q22', 'tl1']);
  for (const [id, f] of Object.entries(FIGS)) {
    const [, , w, h] = attrs(f.svg.match(/<svg\b[^>]*>/)[0]).viewBox.split(' ').map(Number); assert.equal(w, 400, id);
    const all = [...f.svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ ...attrs(m[1]), t: m[2] }));
    const segs = els(f.svg, 'line').map((l) => [[+l.x1, +l.y1], [+l.x2, +l.y2]]);
    for (const p of els(f.svg, 'polygon')) ptsOf(p).forEach((P, i, a) => segs.push([P, a[(i + 1) % a.length]]));
    for (const skip of ['en', 'vi']) {
      const boxes = all.filter((a) => !(a.class || '').split(' ').includes(skip)).map((a) => {
        const s = +a['font-size'], tw = [...a.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t: ]/.test(ch) ? 0.34 : 0.6), 0) * s, an = a['text-anchor'];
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

/** Hình chóp tứ giác: đáy vẽ thành hình bình hành, S thẳng đứng trên tâm đáy, ba cạnh khuất nét đứt, SO và ON đúng tỉ lệ. */
function pyramidFig(svg, a, h) {
  const base = els(svg, 'line', 'base')[0], A = [+base.x1, +base.y1], B = [+base.x2, +base.y2], k = len(base) / a, [f1, f2] = els(svg, 'polygon', 'face').map(ptsOf), S = f1[0], C = f2[2];
  const D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]], O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], N = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2];
  near(S[0], O[0], 0.02); near(dist(S, O) / k, h, 0.01); near(dist(O, N) / k, a / 2, 0.01); near(N[1], O[1], 0.02); near(dist(S, N) / k, slant(h, a / 2), 0.01);
  const hid = els(svg.match(/<g class="hidden-edges">(.*?)<\/g>/)[1], 'line'); assert.equal(hid.length, 3);
  for (const l of hid) { assert.ok(l['stroke-dasharray']); assert.ok(dist([+l.x1, +l.y1], D) < 0.02 || dist([+l.x2, +l.y2], D) < 0.02, 'hidden edges meet at D'); }
  // D phải nằm hẳn trong đường viền S–A–B–C, nếu không cạnh SD sẽ nhìn thấy được chứ không khuất
  const rim = [S, A, B, C]; rim.forEach((P, i) => { const R = rim[(i + 1) % 4]; assert.ok(((R[0] - P[0]) * (D[1] - P[1]) - (R[1] - P[1]) * (D[0] - P[0])) / dist(P, R) < -10, 'D is hidden behind the front faces'); });
  const ht = els(svg, 'line', 'height')[0]; assert.ok(ht['stroke-dasharray']); near(len(ht) / k, h, 0.01);
  for (const s of els(svg, 'line', 'slant')) { assert.ok(!s['stroke-dasharray']); assert.notEqual(s.stroke, ht.stroke); near(dist([+s.x2, +s.y2], N), 0, 0.02); near(len(s) / k, slant(h, a / 2), 0.01); }
}

/* ---------- Hình chóp ---------- */
test('q01–q04: parts of a pyramid', () => {
  const svg = FIGS.q01.svg, [f1, f2] = els(svg, 'polygon', 'face').map(ptsOf), [S, D, P] = f1, F = f2[2], O = [0, 1].map((i) => (D[i] + P[i] + F[i]) / 3), I = [0, 1].map((i) => (P[i] + F[i]) / 2);
  const ht = els(svg, 'line', 'height')[0], sl = els(svg, 'line', 'slant')[0];
  near(ht.x1, ht.x2, 0.02); near(dist([+ht.x2, +ht.y2], O), 0, 0.02); near(dist([+sl.x2, +sl.y2], I), 0, 0.02); near(S[0], O[0], 0.02);
  assert.equal(ht.stroke, sl.stroke, 'colour does not single out the answer'); assert.equal(els(svg.match(/<g class="hidden-edges">(.*?)<\/g>/)[1], 'line').every((l) => l['stroke-dasharray']), true);
  assert.equal(right('q01'), 'SO');

  const nets = {}, flaps = els(FIGS.q02.svg, 'polygon', 'flap').map(ptsOf), bottoms = els(FIGS.q02.svg, 'polygon', 'bottom').map(ptsOf);
  const names = [...FIGS.q02.svg.matchAll(/<text class="vi" x="([\d.]+)" y="([\d.]+)"[^>]*>Hình (\d)</g)];
  for (const b of bottoms) {
    const c = [(b[0][0] + b[1][0]) / 2, (b[0][1] + b[2][1]) / 2], n = names.find((m) => (m[1] > 200) === (c[0] > 200) && (m[2] > 160) === (c[1] > 160))[3], w = dist(b[0], b[1]), h = dist(b[1], b[2]);
    const mine = flaps.filter((t) => b.some((q) => dist(q, t[0]) < 0.02) && b.some((q) => dist(q, t[1]) < 0.02));
    // chiều cao hình chóp gấp được: tam giác trên cạnh w cách tâm h/2, trên cạnh h cách tâm w/2
    const H2 = mine.map((t) => { const up = Math.abs(t[0][1] - t[1][1]) < 0.02, d = dist(t[2], [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2]); return d * d - ((up ? h : w) / 2) ** 2; });
    nets[n] = { four: mine.length === 4, square: Math.abs(w - h) < 0.02, tall: H2.every((v) => v > 0 && Math.abs(v - H2[0]) < 1) };
  }
  for (const [n, v] of Object.entries(nets)) assert.equal(v.four && v.square && v.tall, right('q02') === 'Hình ' + n, 'net ' + n);
  assert.deepEqual(nets, { 1: { four: true, square: true, tall: false }, 2: { four: true, square: true, tall: true }, 3: { four: false, square: true, tall: true }, 4: { four: true, square: false, tall: true } });

  const half = 36 / 3 / 2, d = Math.sqrt(10 ** 2 - half ** 2); assert.equal(d, 8); assert.equal(36 / 2 * d, 144); assert.ok(10 > 12 / Math.sqrt(3), 'the pyramid exists'); assert.equal(right('q03'), 'Mỗi cạnh bên dài 10 cm');
  for (const [a, h] of [[2, 1], [10, 0.5], [1, 9], [6, 4]]) {
    const v = { h, d: slant(h, a / 2) }; v.b = slant(v.d, a / 2);
    for (const o of Q.q04.options) { const s = o.text.vi.split(' < ').map((n) => v[n]); assert.equal(s[0] < s[1] && s[1] < s[2], o.correct === true, o.text.vi); }
  }
});

test('q05–q11: lateral area and volume', () => {
  numbers('q05', 135 / (27 / 2), [135 / 27, 135 / 18, 135 / 9]);
  const d = slant(24, 7), base = 14 ** 2; assert.equal(d, 25);
  numbers('q06', 28 * d + base, [28 * d, 28 * 24 + base, 56 * d + base]); pyramidFig(FIGS.q06.svg, 14, 24);
  assert.equal(V(81, 10), 270); assert.ok(Math.sqrt(100 - 4.5 ** 2) < 10); assert.match(right('q07'), /trung đoạn làm chiều cao/);
  const on = Math.sqrt(15 ** 2 - 9 ** 2), S = (2 * on) ** 2; assert.equal(on, 12);
  numbers('q08', V(S, 9), [V(on ** 2, 9), S * 9, V(S, 15)]); pyramidFig(FIGS.q08.svg, 24, 9);
  const k = (a, h) => V(a * a, h) / V(1, 1); near(k(3, 1 / 3), 3); assert.equal(right('q09'), 'Gấp 3 lần'); assert.deepEqual([...wrongs('q09')], ['Không đổi', `Gấp ${k(3, 1)} lần`, `Gấp ${k(3, 3)} lần`]);
  numbers('q10', 6 ** 3 / V(9, 8), [6 ** 3 / (9 * 8), 6 ** 3 / 8, 6 ** 3 / (9 * 8 / 2)]);
  numbers('q11', 3 * 5, [5, 5 / 3, 2 * 5]); near(V(49, 15), 49 * 5);
});

/* ---------- ôn học kỳ 2 ---------- */
test('q12–q16: fractions, equations, linear functions', () => {
  near(value('(x + 6)/(x + 2)', 1), 7 / 3); near(value('(x + 6)/(x + 2)', 0), 3); assert.notEqual(value('(x + 6)/(x + 2)', 2), 3); assert.match(right('q12'), /^Sai, .*nhân tử chung/);
  for (const o of Q.q13.options) { let same = true; for (const x of [1, 2, 5, 7]) if (Math.abs(value(o.text.vi, x) - (value('1/(x + 4)', x) + value('8/(x² − 16)', x))) > 1e-9) same = false; assert.equal(same, o.correct === true, o.text.vi); }
  for (const x of [1, 5, 7]) { near(value('9/(x² + x − 12)', x), (1 + 8) / (x + 4 + x * x - 16)); near(value('(x + 12)/(x² − 16)', x), (x + 4 + 8) / (x * x - 16)); }
  numbers('q14', 12 - 9, [-9 - 12, (12 - 9) / 5, 3 - 9]); for (const o of Q.q14.options) { const x = num(o.text.vi); assert.equal(Math.abs(4 * (x - 3) - (x - (9 - 2 * x))) < 1e-9, o.correct === true, o.text.vi); }
  numbers('q15', (210 - 90) / (15 + 9), [(210 - 90) / (15 - 9), (210 - 90) / 15, (210 + 90) / (15 + 9)]); assert.equal(90 + 15 * 5, 210 - 9 * 5);
  const svg = FIGS.q16.svg, g = els(svg, 'line', 'graph')[0], ax = els(svg, 'line').filter((l) => l['stroke-width'] === '2'), oy = +ax.find((l) => l.y1 === l.y2).y1, ox = +ax.find((l) => l.x1 === l.x2).x1;
  const a = -(g.y2 - g.y1) / (g.x2 - g.x1), b = oy - (+g.y1 - a * (ox - g.x1));
  for (const o of Q.q16.options) { const [, s, t] = o.text.vi.match(/^a ([<>]) 0, b ([<>]) 0$/); assert.equal((s === '>') === (a > 0) && (t === '>') === (b > 0), o.correct === true, o.text.vi); }
  assert.ok(Math.abs(b) > 20 && Math.abs(a) > 0.3, 'signs are easy to see');
});

test('q17–q22: probability and similar triangles', () => {
  const two = Array.from({ length: 90 }, (_, i) => i + 10), good = two.filter((n) => n % 11 === 0); assert.equal(good.length, 9);
  numbers('q17', good.length / two.length, [9 / 99, 9 / 100, 10 / 90]);
  numbers('q18', 60 / (4 / 80), [80 / (4 / 80), 60 * 80, 60 * 4]);
  const svg = FIGS.q19.svg, [t1, t2] = els(svg, 'polygon', 'tri').map(ptsOf), P = { O: t1[0], A: t1[1], B: t1[2], C: t2[1], D: t2[2] }, k = dist(P.O, P.A) / 4;
  for (const [n, l] of [['A', 4], ['B', 5], ['C', 10], ['D', 8]]) near(dist(P.O, P[n]) / k, l, 0.01);
  for (const [X, Y] of [['A', 'C'], ['B', 'D']]) near(dist(P[X], P.O) + dist(P.O, P[Y]), dist(P[X], P[Y]), 0.02, 'O is on ' + X + Y);
  const sides = (t) => [[0, 1], [1, 2], [2, 0]].map(([i, j]) => dist(P[t[i]], P[t[j]])), alike = (t, u) => { const r = sides(t).map((s, i) => s / sides(u)[i]); return Math.max(...r) - Math.min(...r) < 1e-3; };
  for (const o of Q.q19.options) { const m = o.text.vi.match(/△(\w+) ∽ △(\w+)/); if (m) assert.equal(alike(m[1], m[2]), o.correct === true, o.text.vi); else assert.ok(!o.correct); }
  numbers('q20', 48 * 3 / 8, [48 * 5 / 8, 48 * 3 / 5, 48 / 3]);
  const f = FIGS.q21.svg, [p1, p2] = els(f, 'line', 'pole'), rope = els(f, 'line', 'rope')[0], u = len(p1) / 4; near(len(p2) / u, 12, 0.01); near((p2.x1 - p1.x1) / u, 15, 0.01); near(len(rope) / u, 17, 0.01);
  numbers('q21', Math.hypot(15, 12 - 4), [15 + 8, Math.hypot(15, 12), Math.sqrt(15 ** 2 - 8 ** 2)]);
  const r = ptsOf(els(FIGS.q22.svg, 'polygon', 'plan')[0]); near(dist(r[0], r[1]) / dist(r[1], r[2]), 14 / 9, 1e-3);
  const cm = 2 * (14 + 9) * 200; numbers('q22', cm / 100, [cm / 200, cm / 10, cm]);
});

/* ---------- tự luận ---------- */
test('written problems: answers recomputed', () => {
  const sn = slant(8, 12 / 2), area = 4 * 12 / 2 * sn, glass = area - 4; assert.equal(sn, 10); assert.equal(area, 240); assert.equal(glass * 250, 59000); near(V(144, 8), 384);
  assert.match(W.tl1.solution.vi, /SN = 10 \(m\).*\n.*24 · 10 = 240 \(m²\).*\n.*= 236 \(m²\).*\n.*59 triệu đồng.*\n.*= 384 \(m³\)/); pyramidFig(FIGS.tl1.svg, 12, 8);
  const fits = []; for (let x = 1; x < 500; x++) if (Math.abs(1.1 * x + 1.2 * (500 - x) - 570) < 1e-9) fits.push(x);
  assert.deepEqual(fits, [300]); near(300 * 1.1 + 200 * 1.2, 570); assert.match(W.tl2.solution.vi, /8A góp 300 quyển, lớp 8B góp 200 quyển/); assert.match(W.tl2.solution.en, /8A planned to give 300 books and 8B 200 books/);
});

test('no figure or description shows the answer', () => {
  const shown = (id) => [...FIGS[id].svg.matchAll(/<text\b[^>]*>([^<]*)</g)].map((m) => m[1]).join(' ') + ' ' + FIGS[id].alt.vi + ' ' + FIGS[id].alt.en;
  assert.doesNotMatch(shown('q01'), /đường cao|trung đoạn|height|slant/i);
  assert.doesNotMatch(shown('q02'), /gấp được|hình chóp|folds|pyramid/i);
  assert.doesNotMatch(shown('q06'), /25|700|896/); assert.doesNotMatch(shown('q08'), /\d/); assert.doesNotMatch(shown('q16'), /[<>]|âm|dương|negative|positive/);
  assert.doesNotMatch(shown('q19'), /∽|đồng dạng|similar/); assert.doesNotMatch(shown('q21'), /17|\b8\b/); assert.doesNotMatch(shown('q22'), /46|92/); assert.doesNotMatch(shown('tl1'), /10|240|384/);
});
