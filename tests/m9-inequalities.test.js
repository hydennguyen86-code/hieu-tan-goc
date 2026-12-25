'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const H = require('./lesson-rules')('m9-inequalities');
const { load } = require('./helpers');

const ID = 'm9-inequalities';
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = load({ lessons: [ID] }).KL.widgets['m9-inequalities/ineq-ray'].model;
function plainData(x) { return JSON.parse(JSON.stringify(x)); }
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }

/* ===== An independent reader of "7x + 10 < 5x − 4": it only puts numbers in place of x and compares. ===== */
const CMP = { '<': (a, b) => a < b, '≤': (a, b) => a <= b, '>': (a, b) => a > b, '≥': (a, b) => a >= b };
function value(expr, vars) {
  let s = expr.replace(/−/g, '-').replace(/·/g, '*').replace(/(\d),(\d)/g, '$1.$2').replace(/²/g, '**2').replace(/\s+/g, '');
  s = s.replace(/(\d|\))(?=[abx(])/g, '$1*').replace(/[abx]/g, (v) => '(' + vars[v] + ')');
  assert.match(s, /^[-+*/().\de]+$/, 'only numbers left: ' + s);
  return Function('return ' + s.replace(/--/g, '- -'))();
}
/** Chained statements such as 20 ≤ 30 are read too. Differences below 1e-9 count as equal. */
function holds(ineq, vars) {
  const p = ineq.split(/\s*([<>≤≥])\s*/); assert.equal(p.length, 3, ineq);
  let l = value(p[0], vars), r = value(p[2], vars); if (Math.abs(l - r) < 1e-9) r = l;
  return CMP[p[1]](l, r);
}
const TRY = []; for (let i = -400; i <= 400; i++) TRY.push(i / 20);   // −20 … 20, with every border used in the lesson
[-7 - 1e-6, -7 + 1e-6, 6 - 1e-6, 6 + 1e-6, 7.5 - 1e-6, 7.5 + 1e-6, 1e3, -1e3].forEach((x) => TRY.push(x));
function sameSolutions(p, r) { return TRY.every((x) => holds(p, { x }) === holds(r, { x })); }

/* ===== Checks kept from the first version ===== */
test('model: solveLinearIneq and tasksDone', () => {
  assert.deepEqual(plainData(M.solveLinearIneq(2, -6, '<')), { a: 2, b: -6, sign: '<', outSign: '<', flipped: false, bound: 3, strict: true, dir: 'left' });
  assert.deepEqual(plainData(M.solveLinearIneq(-3, 12, '<=')), { a: -3, b: 12, sign: '<=', outSign: '>=', flipped: true, bound: 4, strict: false, dir: 'right' });
  assert.deepEqual(plainData(M.solveLinearIneq(-2, -8, '>')), { a: -2, b: -8, sign: '>', outSign: '<', flipped: true, bound: -4, strict: true, dir: 'left' });
  assert.deepEqual(plainData(M.tasksDone({ sawNeg: false, intPick: null })), { triedNeg: false, pickedInt: false });
  assert.deepEqual(plainData(M.tasksDone({ sawNeg: true, intPick: 3 })), { triedNeg: true, pickedInt: true });
  /* against plain substitution, all four signs */
  const SYM = { '<': '<', '<=': '≤', '>': '>', '>=': '≥' };
  for (const a of [-5, -2, -0.5, 0.5, 3]) for (const b of [-7, 0, 4]) for (const s of Object.keys(SYM)) {
    const r = M.solveLinearIneq(a, b, s), edge = -b / a;
    for (const x of [edge - 3, edge - 0.01, edge, edge + 0.01, edge + 3]) { const d = Math.abs(x - edge) < 1e-9 ? 0 : a * x + b; assert.equal(CMP[SYM[s]](d, 0), CMP[SYM[r.outSign]](x, edge), a + ' ' + b + s + x); }
  }
});
test('hook figure differs from the chain figures; the connect question has a figure', () => {
  S.why.blocks.forEach((b) => (b.items || []).forEach((it) => assert.notEqual(it.svg, S.hook.figure.svg)));
  assert.equal(Q['m9in-p6'].kind, 'connect'); assert.ok(Q['m9in-p6'].figure.svg);
});

/* ===== Answers, solved again by trying numbers ===== */
test('w1 and the hook: only the marked comparison holds for every a < b', () => {
  const pairs = []; for (let a = -6; a <= 6; a += 0.5) for (let b = a + 0.5; b <= 6.5; b += 0.5) pairs.push({ a, b });
  assert.deepEqual(Q['m9in-w1'].options.map((o) => pairs.every((v) => holds(o.text.vi, v))), [true, false, false, false]);
  const hook = S.hook.options.slice(0, 2).map((o) => o.text.vi.split(', ')[0]);
  assert.deepEqual(hook.map((t) => pairs.every((v) => holds(t, v))), [false, true]); assert.equal(S.hook.answer, 1);
});
test('p1: only one option loses its x', () => {
  const slope = Q['m9in-p1'].options.map((o) => { const p = o.text.vi.split(/[<>≤≥]/), f = (x) => value(p[0], { x }) - value(p[1], { x }); near(f(2) - f(1), f(9) - f(8), 1e-9, 'degree 1 at most'); return Math.round((f(2) - f(1)) * 1e6) / 1e6; });
  assert.deepEqual(slope.map((s) => s === 0), [false, false, true, false]);
});
test('p2, p3: solution sets by substitution, borders included, in VI and EN', () => {
  ['m9in-p2', 'm9in-p3'].forEach((id) => ['vi', 'en'].forEach((l) => {
    const ineq = Q[id].prompt[l].match(/(−?\d+x[^.]*)\.$/)[1];
    Q[id].options.forEach((o) => assert.equal(sameSolutions(ineq, o.text[l]), !!o.correct, id + ' ' + o.text[l]));
  }));
  /* what the feedback says about single numbers */
  assert.equal(holds('−4x + 24 ≤ 0', { x: 0 }), false); assert.equal(value('−4x + 24', { x: -10 }), 64); assert.equal(value('−4x + 24', { x: 10 }), -16);
  assert.equal(holds('7x + 10 < 5x − 4', { x: 0 }), false);
  [[2, 'x > −7'], [0, 'x < 3'], [0, 'x < 7']].forEach((t) => assert.ok(holds(t[1], { x: t[0] })));
  assert.ok(holds('x ≤ 6', { x: 0 }) && holds('x ≥ −6', { x: 0 }) && holds('x ≤ −6', { x: -10 }));
});
test('p4: 7x > 9x has solutions, exactly the negative numbers', () => {
  assert.ok(sameSolutions('7x > 9x', 'x < 0')); assert.ok(sameSolutions('7x > 9x', '−2x > 0'));
  assert.equal(holds('7x > 9x', { x: 2 }), false); assert.equal(holds('7x > 9x', { x: -1 }), true);
});
test('p5: greatest integers 6 → 7 and 7 → 7; p6: 3 and everything to its left', () => {
  const top = (ineq) => { for (let x = 50; x > -50; x--) if (holds(ineq, { x })) return x; };
  assert.deepEqual(['2x < 14', '2x ≤ 14', '2x < 15', '2x ≤ 15'].map(top), [6, 7, 7, 7]);
  assert.match(Q['m9in-p5'].prompt.vi, /2x < 14.*2x < 15/);
  assert.ok(sameSolutions('2x − 6 ≤ 0', 'x ≤ 3')); [0, 1, 2.5, 3].forEach((x) => assert.ok(holds('2x − 6 ≤ 0', { x })));
});
test('a1, a2, a3: by counting, not by formula', () => {
  ['vi', 'en'].forEach((l) => {
    const [left, keep, hour] = H.numbersIn(Q['m9in-a1'].prompt[l]).filter((n) => n > 9); let h = 0;
    assert.deepEqual([left, keep, hour], [5000, 1000, 700]);
    while (left - (h + 1) * hour >= keep) h++;
    assert.deepEqual(H.numbersIn(H.right(Q['m9in-a1'], l)), [h]); assert.equal(h, 5);
    const [ticket, month] = H.numbersIn(Q['m9in-a2'].prompt[l]); let n = 1; while (!(n * ticket > month)) n++;
    assert.deepEqual([ticket, month], [30, 250]); assert.deepEqual(H.numbersIn(H.right(Q['m9in-a2'], l)), [n]); assert.equal(n, 9);
    /* every number used in the feedback */
    Q['m9in-a1'].options.forEach((o) => { const v = H.numbersIn(o.feedback[l]); if (v.length > 1) { assert.equal(v[1], v[0] * hour); if (v[2]) assert.equal(v[2], left - v[1]); } });
    Q['m9in-a2'].options.forEach((o) => { const v = H.numbersIn(o.feedback[l]); if (v.length === 2 && v[1] > 100) assert.equal(v[1], v[0] * ticket); });
    assert.ok(H.numbersIn(Q['m9in-a3'].model[l]).includes(left - 6 * hour) && 8 * ticket === 240);
  });
  assert.equal(Math.floor(4000 / 700 * 100) / 100, 5.71); assert.equal(Math.floor(250 / 30 * 100) / 100, 8.33);
});
test('examples of the learning part: every step keeps the same solutions', () => {
  [['4x − 30 ≤ 0', '4x ≤ 30', 'x ≤ 7,5'], ['−5x − 10 < 0', '−5x < 10', 'x > −2'], ['5x − 1 > 2x + 11', '5x − 2x > 11 + 1', '3x > 12', 'x > 4']].forEach((r, i) => {
    r.slice(1).forEach((s) => assert.ok(sameSolutions(r[0], s), s));
    const it = S.why.blocks[3].items[i + 2]; r.forEach((s) => assert.ok(H.svgWords(it.svg, 'vi').replace(/&lt;/g, '<').replace(/&gt;/g, '>').includes(s), s));
  });
  assert.ok(holds('4x ≤ 30', { x: 5 }) && !holds('4x ≤ 30', { x: 8 }));
});

/* ===== Words and signs agree in both languages ===== */
test('at most, at least, under, over: the right sign everywhere', () => {
  const svg = S.summary.keyPoints[0].svg, rows = svg.split('<rect x="8"').slice(1).map((r) => [H.svgWords(r, 'vi'), H.svgWords(r, 'en'), r]);
  const want = [[/tối đa, không quá/, /at most, no more than/, '≤', 'closed', -1], [/ít nhất, tối thiểu/, /at least, minimum/, '≥', 'closed', 1], [/dưới, ít hơn/, /under, less than/, '&lt;', 'open', -1], [/trên, nhiều hơn/, /over, more than/, '&gt;', 'open', 1]];
  assert.equal(rows.length, 4);
  rows.forEach((r, i) => { const w = want[i]; assert.match(r[0], w[0]); assert.match(r[1], w[1]); assert.ok(r[0].includes(w[2])); assert.ok(r[2].includes('end-' + w[3])); const ln = r[2].match(/class="ray" x1="([\d.]+)"[^>]*x2="([\d.]+)"/); assert.equal(Math.sign(ln[2] - ln[1]), w[4]); });
  assert.equal(S.summary.keyPoints[0].text.vi, 'Tối đa: ≤. Ít nhất: ≥. Dưới: <. Trên: >.'); assert.equal(S.summary.keyPoints[0].text.en, 'At most: ≤. At least: ≥. Under: <. Over: >.');
  const lift = S.why.blocks[0].items[0].text; assert.match(lift.vi, /tối đa 630 kg: khối lượng m ≤ 630.*Dưới 630 kg” là m < 630/); assert.match(lift.en, /at most 630 kg: the load m ≤ 630.*Under 630 kg” is m < 630/);
  assert.match(Q['m9in-a1'].prompt.vi, /ít nhất 1 000 MB.*nhiều nhất/); assert.match(Q['m9in-a1'].prompt.en, /at least 1 000 MB.*greatest/); assert.match(Q['m9in-a1'].explain.vi, /≥ 1 000/);
  assert.match(Q['m9in-a2'].prompt.vi, /ít nhất mấy lần.*rẻ hơn/); assert.match(Q['m9in-a2'].prompt.en, /At least how many.*cheaper/); assert.match(Q['m9in-a2'].explain.vi, /30x > 250/);
  (function walk(v, at) {   // the same signs in the same order in VI and EN
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') { const s = (t) => (t.match(/[<>≤≥]/g) || []).join(''); assert.equal(s(v.vi), s(v.en), at); return; }
    Object.keys(v).forEach((k) => walk(v[k], at + '.' + k));
  })(lesson, 'lesson');
});

/* ===== Pictures ===== */
/** The ray of a figure: end point on the axis (from its own labels), side, filled or empty. */
function rayOf(svg) { const m = svg.match(/class="ray" x1="([\d.]+)"[^>]*x2="([\d.]+)"/), e = svg.match(/class="end-(open|closed)" cx="([\d.]+)"[^>]*fill="([^"]+)"/); assert.equal(m[1], e[2]); assert.equal(e[3] === '#ffffff', e[1] === 'open'); return { x: +m[1], right: +m[2] > +m[1], closed: e[1] === 'closed' }; }
function zeroX(svg) { return +svg.match(/<text x="([\d.]+)"[^>]*>0<\/text>/)[1]; }
test('number lines: end point, side, filled or empty end', () => {
  const it = S.why.blocks[3].items;
  [[it[2].svg, 7.5, 30, false, true], [it[3].svg, -2, 28, true, false], [it[4].svg, 4, 28, true, false]].forEach((t) => { const r = rayOf(t[0]); near((r.x - zeroX(t[0])) / t[2], t[1], 0.01); assert.equal(r.right, t[3]); assert.equal(r.closed, t[4]); });
  const lift = S.why.blocks[0].items[0].svg; assert.deepEqual(Array.from(lift.matchAll(/class="end-(\w+)"/g), (m) => m[1]), ['closed', 'open']);
  const two = it[5].svg.split('class="ray"').slice(1).map((s) => s.match(/x1="([\d.]+)"[^>]*x2="([\d.]+)"/)); assert.ok(+two[0][2] < +two[0][1] && +two[1][2] > +two[1][1]); assert.equal((it[5].svg.match(/end-open/g) || []).length, 2);
  const round = S.review.cards[4].figure.svg, rs = Array.from(round.matchAll(/class="ray" x1="([\d.]+)"[^>]*x2="([\d.]+)"/g)), pk = Array.from(round.matchAll(/class="pick" cx="(\d+)"/g), (m) => (m[1] - 40) / 60);
  rs.forEach((r) => near((r[1] - 40) / 60, 2.6, 1e-9)); assert.deepEqual(pk, [2, 3]); assert.ok(+rs[0][2] < +rs[0][1] && +rs[1][2] > +rs[1][1]);
});
test('moving points: 28 units for 1, blue and orange keep or swap their order', () => {
  const pos = (svg) => ['pa', 'pb'].map((c) => Array.from(svg.matchAll(new RegExp('class="' + c + '" c?x="([\\d.]+)"', 'g')), (m) => (+m[1] + (c === 'pb' ? 7 : 0) - 200) / 28));
  const it = S.why.blocks[0].items;
  assert.deepEqual(pos(it[3].svg), [[-1, -4], [2, -1]]); assert.deepEqual(pos(it[4].svg), [[-1, -2], [3, 6]]); assert.deepEqual(pos(it[5].svg), [[1, -1], [3, -3]]);
});
test('other pictures: eggs, heights, bars, data to scale, no result in a question picture', () => {
  assert.deepEqual(S.why.blocks[3].items[1].svg.split('class="try"').slice(1).map((g) => (g.split('</g>')[0].match(/class="egg"/g) || []).length), [5, 8]);
  const h = Array.from(S.why.blocks[0].items[2].svg.matchAll(/class="kid" d="M\d+,176 V(\d+)"/g), (m) => 176 - m[1]); assert.equal(h.length, 3); assert.ok(h[0] < h[1] && h[1] < h[2]);
  const bars = Array.from(S.hook.figure.svg.matchAll(/class="wrong"[^>]*? width="(\d+)"/g), (m) => +m[1]); assert.ok(bars[0] < bars[1]);
  const w = (c) => +Q['m9in-a1'].figure.svg.match(new RegExp('class="' + c + '"[^>]*? width="([\\d.]+)"'))[1]; near(w('kept') / w('all'), 1000 / 5000, 1e-9); near(w('hour') / w('all'), 700 / 5000, 1e-9);
  assert.doesNotMatch(Q['m9in-p6'].figure.svg, /class="ray"/); assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /&lt;|&gt;|15/);
});

/* ===== Widget ===== */
const OPS = M.OPS, INTS = M.INTS;
function calc(c, v) { return { '+': v + c.k, '−': v - c.k, '·': v * c.k, ':': v / c.k }[c.op] + 0; }
const SIGN_OK = OPS.map((c) => { const x = calc(c, c.a), y = calc(c, c.b); return c.options.indexOf(x < y ? '<' : x > y ? '>' : '='); });
function intSolution(c) { const ok = (x) => CMP[{ '<': '<', '<=': '≤', '>': '>' }[c.sign]](c.a * x + c.b, 0), all = []; for (let x = -60; x <= 60; x++) if (ok(x)) all.push(x); return all[0] === -60 ? { n: all[all.length - 1], greatest: true } : { n: all[0], greatest: false }; }
const INT_OK = INTS.map((c) => c.options.indexOf(intSolution(c).n));
const OK = { sign: SIGN_OK, int: INT_OK };
function panel(w) { return ['sign', 'int'].map((m) => w.role('panel-' + m)).find((p) => !p.hidden); }
function btn(w, role, v) { const box = role === 'mode' ? w.role('mode') : panel(w).all((e) => e.getAttribute && e.getAttribute('data-role') === role)[0]; return box.all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { btn(w, role, v).dispatch('click'); }
function play(w, i, p) { press(w, 'case', i); press(w, 'pick', p); }
function open(m) { const w = H.mount(); if (m === 'int') press(w, 'mode', 'int'); return w; }

test('widget: the cases have one right option each and fit the line from −6 to 6', () => {
  assert.ok(SIGN_OK.concat(INT_OK).every((i) => i >= 0)); assert.equal(OPS.length, 7); assert.equal(INTS.length, 6);
  OPS.forEach((c) => { assert.ok(c.a < c.b); assert.deepEqual([...c.options].sort(), ['<', '=', '>']); [c.a, c.b, calc(c, c.a), calc(c, c.b)].forEach((v) => assert.ok(Math.abs(v) <= 6)); });
  INTS.forEach((c) => { const e = M.edgeInt(c), t = intSolution(c); assert.equal(e.n, t.n); assert.equal(e.greatest, t.greatest); assert.equal(new Set(c.options).size, 3); });
});
test('widget: nothing done and no result before the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  OPS.forEach((c, i) => { press(w, 'case', i); assert.equal((w.svg().match(/class="p[ab]"/g) || []).length, 2); assert.doesNotMatch(w.says('vi'), /Hai điểm (không đổi|lật)/); });
  press(w, 'mode', 'int'); INTS.forEach((c, i) => { press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="ray"/); assert.doesNotMatch(w.says('vi'), /Các nghiệm/); });
  assert.deepEqual(w.calls, []);
});
test('widget: doing what the tasks say completes them', () => {
  const t = S.explore.tasks; assert.match(t[0].text.vi, /ngay lần đầu ở 4 /); assert.match(t[1].text.vi, /ngay lần đầu ở 4 /); assert.match(t[0].text.en, /first time for 4 /); assert.match(t[1].text.en, /first time for 4 /);
  const w = H.mount(); [0, 1, 2].forEach((i) => play(w, i, SIGN_OK[i])); play(w, 2, SIGN_OK[2]); assert.deepEqual(w.calls, []); play(w, 3, SIGN_OK[3]); assert.deepEqual(w.calls, ['flip-neg']);
  press(w, 'mode', 'int'); [0, 1, 2].forEach((i) => play(w, i, INT_OK[i])); assert.equal(w.calls.length, 1); play(w, 5, INT_OK[5]); assert.deepEqual(w.calls, ['flip-neg', 'max-int']);
});
test('widget: a miss waits for a new right one; all wrong opens everything and completes nothing', () => {
  ['sign', 'int'].forEach((m) => {
    let w = open(m); const ok = OK[m], n = ok.length;
    play(w, 0, (ok[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng/); press(w, 'pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, 0, ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'lock');
    play(w, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), ''); play(w, 0, ok[0]); assert.match(w.says('vi'), /Đúng\./);
    w = open(m); for (let i = 0; i < n; i++) play(w, i, (ok[i] + 1) % 3);
    assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []); press(w, 'pick', ok[n - 1]); assert.match(w.says('vi'), /chọn lại/); assert.deepEqual(w.calls, []);
    for (let i = 0; i < M.NEED[m]; i++) play(w, i, ok[i]); assert.equal(w.calls.length, 1);
  });
});
test('widget: one place, one label or every button in order never completes a task', () => {
  ['sign', 'int'].forEach((m) => {
    const list = m === 'sign' ? OPS : INTS;
    [0, 1, 2].forEach((p) => { const w = open(m); for (let k = 0; k < 4 * list.length; k++) play(w, k % list.length, p); assert.deepEqual(w.calls, [], m + ' place ' + p); });
    new Set(list.flatMap((c) => c.options)).forEach((v) => { const w = open(m); for (let k = 0; k < 4 * list.length; k++) { const i = list[k % list.length].options.indexOf(v); if (i >= 0) play(w, k % list.length, i); } assert.deepEqual(w.calls, [], m + ' label ' + v); });
    const w = open(m); for (let i = 0; i < list.length; i++) { press(w, 'case', i); [0, 1, 2].forEach((p) => press(w, 'pick', p)); } assert.deepEqual(w.calls, []);
  });
});
test('widget: pictures after the guess show the computed points and rays', () => {
  const w = H.mount();
  OPS.forEach((c, i) => { play(w, i, SIGN_OK[i]); const s = w.svg(), a = Array.from(s.matchAll(/class="pa" cx="([\d.]+)"/g), (m) => (m[1] - 200) / 28), b = Array.from(s.matchAll(/class="pb" x="([\d.]+)"/g), (m) => (+m[1] + 7 - 200) / 28); [[a[0], c.a], [a[1], calc(c, c.a)], [b[0], c.b], [b[1], calc(c, c.b)]].forEach((p) => near(p[0], p[1], 0.01)); });
  press(w, 'mode', 'int');
  INTS.forEach((c, i) => { play(w, i, INT_OK[i]); const r = rayOf(w.svg()); near((r.x - 200) / 28, -c.b / c.a, 0.01); assert.equal(r.right, !intSolution(c).greatest); assert.equal(r.closed, c.sign === '<='); });
});
test('widget: buttons are made once; negative: without the lock a second try would count', () => {
  const w = H.mount(), before = w.buttons(); play(w, 0, 0); press(w, 'mode', 'int'); play(w, 1, 1); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { play(x, i, (SIGN_OK[i] + 1) % 3); play(x, i, SIGN_OK[i]); }); assert.deepEqual(x.calls, ['flip-neg']);
});
function states() {
  const out = [];
  ['sign', 'int'].forEach((m) => OK[m].forEach((ok, i) => [0, 1, 2].forEach((p) => {
    const w = open(m), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'case', i); if (!p) snap(); press(w, 'pick', p); snap();
  })));
  return out;
}

/* ===== Layout and words ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});
test('wording: places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9in-w1': 0, 'm9in-p1': 2, 'm9in-p2': 1, 'm9in-p3': 0, 'm9in-p4': 0, 'm9in-p5': 0, 'm9in-p6': 0, 'm9in-a1': 0, 'm9in-a2': 1 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9in-p3');
  assert.equal(lesson.version, 2);
  assert.equal(load({ lessons: [ID] }).KL.validate.lesson(load({ lessons: [ID] }).KL.lessons[ID]).length, 0);
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    S.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(H.wordCount(b.text[l]) <= 45); });
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.doesNotMatch([lesson.summary[l], S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l]].join(' '), /[>]|đổi chiều|flip/, 'the hook does not give its answer');
  });
  S.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(b.text.vi.replace(/\*/g, '').length <= 140, b.text.vi.length + ': ' + b.text.vi); });
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
});
test('feedback of a wrong option never prints the right one', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => { if (!o.correct) ['vi', 'en'].forEach((l) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + o.feedback[l])); }));
});
test('both languages: no Vietnamese in EN, decimal comma and point', () => {
  (function walk(v, at) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.vi === 'string') { assert.ok(v.vi.trim() && v.en.trim(), at); if (/videos/.test(at)) return; assert.doesNotMatch(v.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(v.vi, /\d\.\d|×|\b(BĐT|BPT|SGK)\b/, at); assert.doesNotMatch(v.en, /\d,\d/, at); return; }
    Object.keys(v).forEach((k) => walk(v[k], at + '.' + k));
  })(lesson, 'lesson');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  assert.ok(most(SIGN_OK, 3) < M.NEED.sign); assert.ok(most(INT_OK, 3) < M.NEED.int); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
