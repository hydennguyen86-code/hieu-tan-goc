/* Đề "Thi thử tháng 4 · Toán 6" (exams/toan6-t4.js), Chương VIII, Bài 36–37 và Chương IX, Bài 38–41: cấu trúc, điểm, phủ kĩ năng, cân bằng đáp án;
 * tính lại đáp số và từng phương án sai từ dữ kiện; đo lại hình từ SVG. Tự nạp tệp đề, không dựa vào FILES. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { load, pathScripts } = require('./helpers');

const { KL, run } = load({ lessons: true, exams: [], now: '2027-04-15T20:00:00' });
run('exams/toan6-t4.js');
pathScripts().forEach(run);
const M = KL.mockExams, E = M.get('toan6-t4'), ITEMS = M.items(E);
const Q = Object.fromEntries(ITEMS.map((it) => [it.key, it.question]));
const W = Object.fromEntries(E.written.map((w) => [w.id, w]));
/** Kĩ năng của từng câu (bảng để nối vào js/skill-map.js). */
const TAGS = {
  'm6-an-kinds': 'q01 q02 q03 q04 q05 q06', 'm6-an-measure': 'q07 q08 q09 q10 q11',
  'm6-da-collect': 'q12 q13 q14 q15 q16', 'm6-da-charts': 'q17 q18 q19 q20 q21 q22',
};
const LESSONS = ['m6-angles', 'm6-data'];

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
test('toan6-t4: 22 questions in 4 parts, 2 written problems, 45 minutes, 7 + 3 points', () => {
  assert.deepEqual(Array.from(M.validate(E)), []);
  assert.deepEqual([E.course, E.grade, E.month, E.minutes, E.final], ['toan6', 6, 4, 45, undefined]);
  assert.deepEqual([...E.groups.map((g) => g.items.length)], [6, 5, 5, 6]);
  assert.deepEqual([...ITEMS.map((it) => it.key)], Array.from({ length: 22 }, (_, i) => 'q' + String(i + 1).padStart(2, '0')));
  assert.deepEqual(JSON.parse(JSON.stringify(M.points(E))), { written: 3, mcq: 7 });
  assert.deepEqual([...E.written.map((w) => w.points)], [1.5, 1.5]);
  for (const w of E.written) {
    const vi = [...w.solution.vi.matchAll(/\((\d+,\d+) điểm\)/g)].map((m) => +m[1].replace(',', '.')), en = [...w.solution.en.matchAll(/\((\d+\.\d+) pts\)/g)].map((m) => +m[1]);
    near(vi.reduce((a, b) => a + b, 0), w.points, 1e-9, w.id); assert.deepEqual(en, vi, w.id);
    assert.match(w.solution.vi, /• Tự chấm: /); assert.match(w.solution.en, /• Mark yourself: /);
  }
  assert.equal(M.status({ mock: {} }, E, new Date('2027-03-31T23:59:00')), 'locked');
  assert.equal(M.status({ mock: {} }, E, new Date('2027-04-01T00:00:00')), 'new');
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
  assert.deepEqual(Object.keys(FIGS), ['q01', 'q02', 'q03', 'q04', 'q07', 'q08', 'q10', 'q11', 'q14', 'q15', 'q17', 'q18', 'q19', 'q20', 'q22', 'tl1', 'tl2']);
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
  for (const [id, no] of Object.entries({ q03: ['2'], q04: ['4'], q07: ['70'], q10: ['36', '144'], q11: ['131', '36'], q14: ['16'], q17: ['45', '4'], q19: ['2'], q20: ['8', '3'], q22: ['18', '110', '25', '15'], tl1: ['72', '180'], tl2: ['14', '10', '24', '28', '32'] })) for (const lang of ['vi', 'en']) for (const n of no) {
    const v = lang === 'en' ? n.replace(',', '.') : n, re = new RegExp('(^|[^\\d,./])' + v.replace('.', '\\.') + '($|[^\\d.,/]|[.,](?!\\d))');
    assert.doesNotMatch(FIGS[id].alt[lang], re, id + ' ' + lang + ' ' + n);
    for (const t of words(id, lang)) assert.doesNotMatch(t, re, id + ' ' + lang + ' ' + n);
  }
});

/* ---------- đáp số ---------- */
const deg = (l) => { const [a, b] = ends(l); return Math.atan2(a[1] - b[1], b[0] - a[0]) * 180 / Math.PI; };
const rays = (id) => Object.fromEntries(els(FIGS[id].svg, 'line').filter((l) => /^ray /.test(l.class || '')).map((l) => [l.class.slice(4), l]));
/** Góc (0–180°) giữa hai tia vẽ trong hình. */
const between = (a, b) => { const d = Math.abs(deg(a) - deg(b)) % 360; return Math.min(d, 360 - d); };
const kind = (a) => (Math.abs(a - 180) < 0.1 ? 'straight' : Math.abs(a - 90) < 0.1 ? 'right' : a < 90 ? 'acute' : 'obtuse');
/** Đọc biểu đồ cột: giá trị từng cột theo vạch và số trên trục đứng. */
function chart(id, cls) {
  const y = els(FIGS[id].svg, 'line', 'mark').map((l) => +l.y1), v = words(id, 'vi').filter((t) => /^\d+$/.test(t)).map(Number); assert.equal(y.length, v.length, id);
  for (let i = 1; i < y.length; i++) near((y[i - 1] - y[i]) / (y[1] - y[0]) * -1, 1, 1e-6, id + ' even marks');
  return els(FIGS[id].svg, 'rect', cls || 'bar').map((r) => { near(+r.y + +r.height, y[0], 0.02, id + ' bar stands on the axis'); return Math.round((v[0] + (y[0] - r.y) / (y[0] - y[1]) * (v[1] - v[0])) * 100) / 100; });
}

test('q01–q06: angles and kinds of angles', () => {
  only('q01', (t) => { const l = els(FIGS.q01.svg, 'line', 'h' + t.slice(-1)); return l.length === 2 && dist(ends(l[0])[0], ends(l[1])[0]) < 0.01; });
  const c = [...FIGS.q01.svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="180" height="130"/g)].map((m) => [+m[1], +m[2]]);
  [1, 2, 3, 4].forEach((k) => els(FIGS.q01.svg, 'line', 'h' + k).forEach((l) => ends(l).forEach(([x, y]) => assert.ok(x > c[k - 1][0] && x < c[k - 1][0] + 180 && y > c[k - 1][1] && y < c[k - 1][1] + 130, 'picture ' + k + ' stays in its box'))));
  const r = rays('q02'), O = ends(r.m)[0], n = named('q02'), dir = (P) => Math.atan2(O[1] - P[1], P[0] - O[0]) * 180 / Math.PI, a = deg(r.m), b = deg(r.n);
  assert.equal(Object.keys(n).filter((k) => dir(n[k]) > a + 1 && dir(n[k]) < b - 1).join(''), 'BC'); near(dir(n.A), 0); assert.ok(dir(n.D) > b + 5); assert.equal(right('q02'), 'Điểm B và C');
  const x = rays('q03'), K = Object.values(x); let flat = 0; K.forEach((p, i) => K.slice(i + 1).forEach((q) => { if (kind(between(p, q)) === 'straight') flat++; })); numbers('q03', flat, [1, 4, 0]);
  const P = els(FIGS.q04.svg, 'polygon', 'paper').map(pts)[0], at = P.map((p, i) => { const u = P[(i + 5) % 6], v = P[(i + 1) % 6], d = Math.atan2(u[1] - p[1], u[0] - p[0]) - Math.atan2(v[1] - p[1], v[0] - p[0]), g = Math.abs(d * 180 / Math.PI) % 360; return kind(Math.min(g, 360 - g)); });
  numbers('q04', at.filter((k) => k === 'obtuse').length, [2, 6, 0]); assert.equal(at.filter((k) => k === 'right').length, 2);
  only('q05', (t) => { const [p, q] = t.match(/\d+/g).map(Number); return p < 90 && q < 90 && p + q >= 90; });
  const can = new Set(); for (let A = 1; A < 90; A++) can.add(kind(2 * A)); only('q06', (t) => !can.has(t.toLowerCase()), 'en');
});

test('q07–q11: measuring angles', () => {
  const r = rays('q07'); near(deg(r.a), 0); near(deg(r.b), 50, 0.02); near(deg(r.c), 120, 0.02); assert.equal(els(FIGS.q07.svg, 'line', 'deg').length, 19);
  numbers('q07', 120 - 50, [120, 50, 120 + 50]);
  const p = named('q08'), s = rays('q08'); near(p.M[1], ends(s.x)[0][1]); assert.ok(dist(p.O, p.M) > 60); near(dist(p.O, ends(s.y)[0]), 0); assert.equal(right('q08'), 'Dời tâm thước đến trùng đỉnh O');
  numbers('q09', 25, [25 * 3, 25 + 3, 25 * 2]);
  const z = rays('q10'); near(between(z.x, z.z), 4 * between(z.z, z.y), 0.05); near(between(z.x, z.y), 180, 0.01); numbers('q10', 180 / 5, [180 / 4, 180 / 5 * 4, 90 / 5]);
  const [seat] = els(FIGS.q11.svg, 'line', 'seat'), [back] = els(FIGS.q11.svg, 'line', 'back'); near(between(seat, back), 95, 0.02); numbers('q11', 95 + 3 * 12, [95 + 12, 95 - 3 * 12, 3 * 12]);
});

test('q12–q16: collecting and checking data', () => {
  assert.equal(right('q12'), 'Số trang và số lần mượn'); assert.match(right('q13'), /Bọc một viên, để trần một viên/);
  const drawn = [1, 2, 3, 4].map((i) => els(FIGS.q14.svg, 'line', 'r' + i).length), noted = words('q14', 'vi').filter((t) => /^\d+$/.test(t)).map(Number); assert.deepEqual(drawn, [13, 9, 16, 7]); assert.deepEqual(noted, [13, 9, 15, 7]);
  texts('q14').forEach((t, i) => assert.equal(drawn[i] !== noted[i], t === right('q14'), t));
  const w = words('q15', 'vi').slice(-4).map((t) => +t.replace(',', '.')); texts('q15').forEach((t, i) => assert.equal(!Number.isInteger(w[i]), t === right('q15'), t));
  assert.ok(41 > 28); assert.equal(right('q16'), 'Có bạn chọn nhiều loại trên một phiếu');
});

test('q17–q22: charts', () => {
  const full = [...FIGS.q17.svg.matchAll(/class="full"/g)].length, half = [...FIGS.q17.svg.matchAll(/class="half"/g)].length; assert.deepEqual([full, half], [3 + 2 + 1, 1]);
  assert.equal(4 * 10 + 10 / 2, 45); assert.equal(right('q17'), '4 hình và nửa hình');
  const [w, th, f, sa] = chart('q18'), v = { Tư: w, Năm: th, Sáu: f }; assert.deepEqual([w, th, f, sa], [30, 50, 40, 80]);
  only('q18', (t) => { const d = [...t.matchAll(/thứ (Tư|Năm|Sáu)/gi)].map((m) => v[m[1]]); return d.length === 2 && d[0] + d[1] === sa; });
  const hi = chart('q19', 'b1'), lo = chart('q19', 'b2'); assert.deepEqual([hi, lo], [[33, 28, 34, 32, 36], [22, 17, 18, 16, 24]]);
  const c = (g) => hi.filter((h, i) => g(h > 30, lo[i] < 20)).length; numbers('q19', c((a, b) => a && b), [c((a) => a), c((a, b) => b), c((a, b) => a || b)]);
  const [A, B] = chart('q20'), bar = els(FIGS.q20.svg, 'rect', 'bar'); assert.deepEqual([A, B], [44, 52]); near(bar[1].height / bar[0].height, 3, 1e-6); assert.match(right('q20'), /bắt đầu từ 40/);
  assert.match(right('q21'), /6A và lớp 6B/);
  const g = chart('q22'), sum = (l) => l.reduce((a, b) => a + b, 0); assert.deepEqual(g, [25, 40, 15, 30]);
  numbers('q22', 128 - sum(g), [128 - sum(g.map((x) => Math.floor(x / 10) * 10)), 128 - sum(g.map((x) => Math.ceil(x / 10) * 10)), sum(g)]);
});

test('written problems: answers recomputed, drawn to scale', () => {
  const r = rays('tl1'); near(between(r.x, r.z), 54, 0.02); near(between(r.x, r.y), 126, 0.02); near(between(r.x, r.t), 180, 0.02); near(between(r.z, r.y), 72, 0.03);
  const obtuse = []; Object.keys(r).forEach((a, i, k) => k.slice(i + 1).forEach((b) => { if (kind(between(r[a], r[b])) === 'obtuse') obtuse.push([a, b].sort().join('')); })); assert.deepEqual(obtuse.sort(), ['tz', 'xy']);
  for (const s of ['126° − 54° = 72°', '180° − 126° = 54°', '180° − 54° = 126°']) for (const l of ['vi', 'en']) assert.ok(W.tl1.solution[l].includes(s), s);
  const a = chart('tl2', 'b1'), b = chart('tl2', 'b2'); assert.deepEqual([a, b], [[14, 8, 6], [10, 12, 10]]); assert.deepEqual(a.map((x, i) => x + b[i]), [24, 20, 16]);
  for (const s of ['14 + 10 = 24', '8 + 12 = 20', '6 + 10 = 16', '14 + 8 + 6 = 28', '34 − 28 = 6', '10 + 12 + 10 = 32', '34 − 32 = 2']) for (const l of ['vi', 'en']) assert.ok(W.tl2.solution[l].includes(s), s);
});

test('every word fits inside its table cell', () => {
  for (const id of Object.keys(FIGS)) for (const c of els(FIGS[id].svg, 'rect', 'cell')) for (const lang of ['vi', 'en']) {
    const t = [...FIGS[id].svg.matchAll(/<text\b([^>]*)>([^<]*)</g)].map((m) => ({ ...attrs(m[1]), t: m[2] })).find((a) => !(a.class || '').split(' ').includes(lang === 'en' ? 'vi' : 'en') && dist([+a.x, a.y - 7], [+c.x + c.width / 2, +c.y + c.height / 2]) < 0.6);
    const w = [...t.t].reduce((n, ch) => n + (/[MmW]/.test(ch) ? 0.86 : /[ilj.,()t ]/.test(ch) ? 0.34 : 0.6), 0) * t['font-size']; assert.ok(w <= c.width - 6, id + ' ' + t.t);
  }
});
