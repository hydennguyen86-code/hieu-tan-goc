'use strict';
/* m9-system-problems: every system solved again from the numbers of its story, pictures measured, widget played with real presses,
 * nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-system-problems';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = JSON.parse(JSON.stringify(KL.widgets[ID + '/words-lab'].model));
const chains = S.why.blocks.filter((b) => b.type === 'chain');
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, (msg || '') + ' ' + a + ' / ' + b);
const nums = (id) => H.numbersIn(Q[id].prompt.vi);
/** a1 x + b1 y = c1, a2 x + b2 y = c2 */
function solve(a1, b1, c1, a2, b2, c2) { const d = a1 * b2 - a2 * b1; assert.ok(Math.abs(d) > 1e-12, 'one solution'); return [(c1 * b2 - c2 * b1) / d, (a1 * c2 - a2 * c1) / d]; }
/** value of a side such as "3(x − y)", "10y + x", "1,2x", "4/x" (yx = the product) */
function value(side, x, y) {
  const js = side.replace(/(\d),(\d)/g, '$1.$2').replace(/−/g, '-').replace(/(\d|[xy])\s*(?=[xy(])/g, '$1*').replace(/·/g, '*');
  assert.match(js, /^[\dxy+\-*/(). ]+$/, side);
  return Function('x', 'y', 'return ' + js)(x, y);
}
function holds(eq, x, y) { const p = eq.split(' = '); assert.equal(p.length, 2, eq); return Math.abs(value(p[0], x, y) - value(p[1], x, y)) < 1e-9; }
const pair = (got, want) => got.forEach((v, i) => near(v, want[i]));

test('schema, version, hook', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 2);
  const [a, b] = H.numbersIn(S.hook.scenario.vi);
  assert.equal(S.hook.options[2].text.vi, 1 / (1 / a + 1 / b) + ' giờ');
  assert.deepEqual(S.hook.options.slice(0, 2).map((o) => H.numbersIn(o.text.vi)[0]), [(a + b) / 2, a + b], 'the two usual wrong guesses');
  assert.deepEqual(Object.keys(Q), ['m9sy-c1', 'm9sy-c2', 'm9sy-p1', 'm9sy-p2', 'm9sy-p3', 'm9sy-p4', 'm9sy-p5', 'm9sy-p6', 'm9sy-a1', 'm9sy-a2', 'm9sy-a3']);
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'm9sy-r' + n));
  assert.equal(Q['m9sy-p3'].kind, 'find-error'); assert.equal(Q['m9sy-p5'].kind, 'what-if'); assert.equal(Q['m9sy-p4'].type, 'numeric'); assert.equal(Q['m9sy-a3'].type, 'open');
});

/* ===== Questions, recomputed from the prompts ===== */
test('checks c1, c2', () => {
  const opts = Q['m9sy-c1'].options.map((o) => o.text.vi), total = nums('m9sy-c1').pop();
  assert.equal(total, 80); assert.equal(H.numbersIn(opts[0])[1], total + 2 * H.numbersIn(opts[0])[0], 'option 0 only repeats the total');
  const move = H.numbersIn(opts[2])[0]; pair(solve(1, 1, total, 1, -1, 2 * move), [42, 38]);
  const [sum, diff] = nums('m9sy-c2'), [x, y] = solve(1, 1, sum, 1, -1, diff);
  pair([x, y], [10, 4]); assert.ok(x > 9);
  for (let n = 10; n < 100; n++) assert.ok(!(Math.floor(n / 10) + n % 10 === sum && Math.floor(n / 10) - n % 10 === diff), 'no number fits');
  assert.deepEqual([9 + 5, 9 - 5, 8 + 2, 8 - 2], [sum, 4, 10, diff], 'each wrong number meets just one condition');
});
test('practice', () => {
  let ok = (id, sol) => Q[id].options.map((o) => holds(o.text.vi, sol[0], sol[1]));
  const [both, more] = nums('m9sy-p1'); near(both / 4 + (both + more) / 14, 1); assert.deepEqual(ok('m9sy-p1', [4, 14]), [false, false, false, true]);
  const [was, up, down, now] = nums('m9sy-p2'), now2 = solve(1, 1, now, 1 / (1 + up / 100), 1 / (1 - down / 100), was);
  pair(now2, [50, 48]); near(50 / 1.25, 40); near(48 / 0.8, 60); assert.deepEqual(ok('m9sy-p2', now2), [false, true, false, false]);
  const p3 = nums('m9sy-p3'), price = solve(1, 1, p3[0], 1 - p3[1] / 100, 1 - p3[2] / 100, p3[3]); pair(price, [200, 300]);
  assert.ok(holds('0,8x + 0,9y = 430', ...price)); const bad = solve(1, 1, 500, 0.2, 0.1, 430); assert.ok(bad[0] < 0 || bad[1] < 0, 'what Nam wrote gives a senseless price');
  const p4 = nums('m9sy-p4'), fits = [];
  for (let n = 10; n < 100; n++) { const x = Math.floor(n / 10), y = n % 10; if (x === 2 * y + p4[0] && 10 * y + x === n - p4[1]) fits.push(n); }
  assert.deepEqual(fits, [Q['m9sy-p4'].answer]); assert.deepEqual(Q['m9sy-p4'].commonErrors.map((c) => c.value), [37, 7 + 3, 7 - 3]);
  const [km, t1, t2] = nums('m9sy-p5'), v = solve(1, 1, km / t1, 1, -1, km / t2); pair(v, [10.5, 1.5]);
  assert.equal(H.right(Q['m9sy-p5'], 'vi'), km / v[1] + ' giờ'); assert.deepEqual([0, 1, 3].map((i) => H.numbersIn(Q['m9sy-p5'].options[i].text.vi)[0]), [(t1 + t2) / 2, t1 + t2, t2 - t1]);
});
test('apply', () => {
  const [four, stand, five, spare] = nums('m9sy-a1'), x = (stand + five * spare) / (five - four), y = four * x + stand;
  assert.deepEqual([x, y], [11, 50]); assert.deepEqual(Q['m9sy-a1'].options.map((o) => o.text.vi.split('; ').every((s) => holds(s, x, y))), [false, true, false, false]);
  const fig = Q['m9sy-a1'].figure.svg, n = (c) => fig.split('class="' + c + '"').length - 1;
  assert.deepEqual([n('table'), n('pupil'), n('waiting')], [7, 3 * four + 3 * five, stand]);
  const [days, dA, dB, one, two, limit] = nums('m9sy-a2'), uv = solve(1, 1, 1 / days, dA, dB, one / two);
  near(1 / uv[0], 20); near(1 / uv[1], 30); assert.ok(20 <= limit && 30 > limit); assert.match(H.right(Q['m9sy-a2'], 'vi'), /^Đội A.* 20 ngày$/);
  const [was, up, down, now, sx, sy] = nums('m9sy-a3'); pair(solve(1, 1, was, 1 + up / 100, 1 - down / 100, now), [sx, sy]);
  near(sx * 1.15, 27.6); near(sy * 0.9, 23.4); assert.match(Q['m9sy-a3'].model.vi, /27,6.*23,4/);
});

/* ===== Learning part ===== */
test('worked examples and their pictures, to scale', () => {
  const [w, up1, up2, now] = H.numbersIn(S.why.blocks[0].text.vi).filter((v) => v !== 9);   // 9A, 9B
  const xy = solve(1, 1, w, 1 + up1 / 100, 1 + up2 / 100, now); pair(xy, [120, 80]); near(1.2 * 120, 144); near(1.1 * 80, 88);
  const wid = (svg, c) => [...svg.matchAll(new RegExp('class="' + c + '"[^>]* width="([\\d.]+)"', 'g'))].map((m) => Number(m[1]));
  const it = chains[0].items, k = wid(it[1].svg, 'last')[0] / 120;
  const scale = (svg, c, want) => wid(svg, c).forEach((v, i) => assert.ok(Math.abs(v - want[i] * k) < 0.1, c));
  scale(it[1].svg, 'last', [120, 80]); scale(it[2].svg, 'now', [120, 80]); scale(it[2].svg, 'more', [24, 8]); scale(it[4].svg, 'ans', [144, 88]);
  const uv = solve(1, 1, 1 / 6, 2, 3, 2 / 5); near(1 / uv[0], 10); near(1 / uv[1], 15);
  const f = chains[1].items, full = wid(f[2].svg, 'fence')[0];
  assert.ok(Math.abs(wid(f[1].svg, 'part').reduce((a, b) => a + b) - full / 6) < 0.2); assert.ok(Math.abs(wid(f[2].svg, 'part').reduce((a, b) => a + b) - full * 2 / 5) < 0.2); assert.equal(wid(f[2].svg, 'part').length, 5);
  const c = chains[2].items; assert.equal(wid(c[0].svg, 'unit-ten').length + wid(c[0].svg, 'unit-one').length, 47);
  const pay = wid(c[3].svg, 'pay')[0]; assert.ok(Math.abs(pay / (pay + wid(c[3].svg, 'cut')[0]) - 0.85) < 0.001);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const ROW = [1, 0, 0, 2, 2, 1], PAIR = [[2, 0], [1, 2], [0, 2], [0, 1], [0, 1]];
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const right = (g, i) => (g === 'row' ? [ROW[i]] : PAIR[i]), size = { row: ROW.length, pair: PAIR.length };
const wrong = (g, i) => right(g, i).map((v, s, all) => (s === all.length - 1 ? (v + 1) % 3 : v));   // only the last choice is wrong
function choose(w, g, p) { if (g === 'row') press(w, 'row-pick', p[0]); else { press(w, 'pair-pick1', p[0]); press(w, 'pair-pick2', p[1]); press(w, 'pair-go', 'go'); } }
function play(w, g, i, p) { press(w, g + '-case', i); choose(w, g, p); }
const done = (w) => Array.from(new Set(w.calls)), each = (g) => [...Array(size[g]).keys()];

test('widget: exactly one equation fits each sentence, solutions make sense', () => {
  const table = (r, want) => assert.deepEqual(r.cells.filter((c) => typeof c === 'string').length >= 2 && r.heads.length, 3, want);
  model.ROWS.forEach((c, i) => {
    assert.equal(c.right, ROW[i]); assert.deepEqual(c.eqs.map((e) => holds(e, ...c.sol)), c.eqs.map((_, k) => k === c.right), c.id); assert.ok(c.sol.every((v) => v > 0)); table(c.row, c.id);
  });
  model.PAIRS.forEach((c, i) => {
    assert.deepEqual(c.right, PAIR[i]);
    c.eqs.forEach((list, s) => { assert.deepEqual(list.map((e) => holds(e, ...c.sol)), list.map((_, k) => k === c.right[s]), c.id + ' ' + s); table(c.rows[s], c.id); });
  });
  /* the stories themselves, independently of the equations */
  const P = Object.fromEntries(model.PAIRS.map((c) => [c.id, c])), n = (id) => H.numbersIn(P[id].story.vi);
  { const [t, u, v, s] = n('chairs'); pair(solve(1, 1, t, 1 + u / 100, 1 + v / 100, s), P.chairs.sol); }
  { const [t, a, b, p, q2] = n('pumps').filter((_, i) => true); const uv = solve(1, 1, 1 / t, a, b, p / q2); pair(uv.map((v) => 1 / v), P.pumps.sol); }
  { const [s, d] = n('digits'); pair(solve(1, 1, s, 9, -9, d), P.digits.sol); }
  { const [t1, d1, t2, d2] = n('river'); pair(solve(1, 1, d1 / t1, 1, -1, d2 / t2), P.river.sol); }
  { const [p, d] = n('yard'); pair(solve(2, 2, p, 2, -3, d), P.yard.sol); }
});
test('widget: before the guess nothing is done and unknown cells are "?"', () => {
  ['row', 'pair'].forEach((g) => { const w = open(g); each(g).forEach((i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /(?<!\p{L})[xy](?!\p{L})|1\/8/u); assert.doesNotMatch(w.says('vi'), /Đúng\./); }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  assert.match(S.explore.tasks[0].text.vi, /4 chuyện/); assert.match(S.explore.tasks[1].text.vi, /3 chuyện/); assert.deepEqual(model.NEED, { row: 4, pair: 3 });
  ['row', 'pair'].forEach((g) => {
    const w = open(g), need = model.NEED[g];
    for (let i = 0; i < need - 1; i++) play(w, g, i, right(g, i));
    play(w, g, 0, right(g, 0)); assert.deepEqual(w.calls, [], 'the same story does not count twice');
    play(w, g, need, right(g, need)); assert.deepEqual(done(w), [g]);
  });
});
test('widget: a wrong try is explained, waits for a new right one, never gets stuck', () => {
  ['row', 'pair'].forEach((g) => {
    const w = open(g);
    play(w, g, 0, wrong(g, 0)); assert.match(w.says('vi'), /Chưa đúng/); choose(w, g, right(g, 0)); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, g, 0, right(g, 0)); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, right(g, 1)); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); each(g).forEach((i) => play(x, g, i, wrong(g, i)));
    assert.match(x.says('vi'), /thử lại các chuyện còn lại/); assert.deepEqual(x.calls, []);
    each(g).forEach((i) => play(x, g, i, right(g, i))); assert.deepEqual(done(x), [g]);
  });
  const w = open('pair'); press(w, 'pair-go', 'go'); press(w, 'pair-pick1', 2); press(w, 'pair-go', 'go'); assert.match(w.says('vi'), /chọn đủ cả hai/);
  press(w, 'pair-pick2', 0); press(w, 'pair-go', 'go'); assert.match(w.says('vi'), /Đúng\. x \+ y = 800/, 'an early press costs nothing');
});
function rhythms(L) {
  const P = [], fro = [0, 1, 2, 1];
  for (let s = 0; s < 3; s++) for (let d = 0; d < 3; d++) { P.push(Array.from({ length: L }, (_, i) => (s + d * i) % 3)); P.push(Array.from({ length: L }, (_, i) => (i % 2 ? d : s))); }
  fro.forEach((_, s) => P.push(Array.from({ length: L }, (_, i) => fro[(s + i) % 4]))); return P;
}
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a) => Math.max(...rhythms(a.length).map((p) => p.filter((v, i) => v === a[i]).length));
  assert.ok(most(ROW) < model.NEED.row); assert.ok(most([1, 0, 2, 1, 0, 2]) >= 4, 'negative');
  const two = rhythms(5); assert.ok(Math.max(...two.flatMap((p) => two.map((r) => PAIR.filter((a, i) => a[0] === p[i] && a[1] === r[i]).length))) < model.NEED.pair);
});
test('widget: pressing every button in order finishes nothing; buttons are made once; negative: a file that never locks', () => {
  [[0, 1, 2], [2, 1, 0]].forEach((all) => {
    let w = open('row'); each('row').forEach((i) => { press(w, 'row-case', i); all.forEach((p) => press(w, 'row-pick', p)); }); assert.deepEqual(w.calls, []);
    w = open('pair'); each('pair').forEach((i) => { press(w, 'pair-case', i); all.forEach((p) => all.forEach((r) => choose(w, 'pair', [p, r]))); }); assert.deepEqual(w.calls, []);
  });
  let w = open('row'); const before = w.buttons(); each('row').forEach((i) => play(w, 'row', i, right('row', i))); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('row', (s) => s.replace('lock[id] = true;', '').replace('if (st.seen === now().id) {', 'if (false) {'));
  each('row').forEach((i) => { press(w, 'row-case', i); [0, 1, 2].forEach((p) => press(w, 'row-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [];
  ['row', 'pair'].forEach((g) => each(g).forEach((i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); choose(w, g, right(g, i)); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9sy-c1': 2, 'm9sy-c2': 0, 'm9sy-p1': 3, 'm9sy-p2': 1, 'm9sy-p3': 0, 'm9sy-p5': 2, 'm9sy-p6': 3, 'm9sy-a1': 1, 'm9sy-a2': 2 });
  H.checkBalance(lesson);
  /* small numbers (hours, digits, 4 or 5 at a table) that meet by chance in stories of another kind; the results never do.
     36 in p4 is a difference of two numbers, in p5 kilometres. "80" stands in a chain as kilograms, in c1 as pupils. */
  H.checkSeenBefore(lesson, states(), 'm9sy-a2', null, /^(vi|en) (m9sy-c1: data 9, 80 already in chain 5|m9sy-p1: data 2, 5 already in (why 4|chain [34]|m9sy-c2)|m9sy-p5: data 36, 3, 4 already in m9sy-p4|m9sy-a1: data 4, 6, 5, 1 already in m9sy-c2)$/);
  ['m9sy-c1', 'm9sy-c2'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/vòi|\btaps?\b|tắt máy|drift|trôi|lập nhầm|so với từng câu|x\/1[,.]|tiền được bớt|money saved|chưa có chỗ|10 không|27[,.]6/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, id); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
  ['vi', 'en'].forEach((l) => assert.ok(!Q['m9sy-p4'].wrongFeedback[l].includes('73')));
});
test('both languages everywhere, no school-book or lesson codes; videos are real links', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<!\p{L})[Ee]m(?!\p{L})/u, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});
