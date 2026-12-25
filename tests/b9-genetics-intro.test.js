'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b9-genetics-intro';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const KL = load({ lessons: true }).KL;
const M = KL.widgets[ID + '/genotype-reader'].model;
const PLACES = { 'b9gi-chk1': 0, 'b9gi-chk2': 0, 'b9gi-p1': 0, 'b9gi-p2': 0, 'b9gi-p3': 0, 'b9gi-p4': 0, 'b9gi-p5': 0, 'b9gi-p6': 0, 'b9gi-a1': 0, 'b9gi-a2': 0 };
const count = (s, re) => (s.match(re) || []).length;
const grab = (s, re) => Array.from(s.matchAll(re), (m) => m[1]);
const flowers = (s) => grab(s, /class="flower" data-form="([^"]+)"/g), alleles = (s) => grab(s, /class="allele" data-a="([^"]+)"/g);
/** The shared rule takes two small letters for a word. A genotype such as aa is the same in both languages: measured as Aa, same width. */
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(/>([a-e]|t)\1</g, (m, c) => '>' + c.toUpperCase() + c + '<'), where);
const chain = (n) => S.why.blocks.filter((b) => b.type === 'chain')[n].items;

/* ===== a small model of inheritance: capital letter completely dominant ===== */
const order = (z) => z.split('').sort().join('');   // capital first
const pure = (g) => g[0] === g[1];
const domShown = (g) => /[A-Z]/.test(g);
const gametes = (g) => [...new Set(g.split(''))];
const young = (p, r) => [...new Set(p.split('').flatMap((a) => r.split('').map((b) => order(a + b))))].sort();

/* ===== kept from the first version ===== */
test('model.phenotype reads AA, Aa, aa accurately', () => {
  assert.deepEqual(['AA', 'Aa', 'aa'].map((g) => { const r = M.phenotype(g); return [r.trait, r.dominant, r.pure]; }), [['purple', true, true], ['purple', true, false], ['white', false, true]]);
  ['AA', 'Aa', 'aa'].forEach((g) => { assert.equal(M.phenotype(g).pure, pure(g)); assert.equal(M.phenotype(g).dominant, domShown(g)); });
  assert.equal(M.phenotype('ZZ'), null); assert.equal(M.phenotype('constructor'), null);
});
test('at least 9 closed questions; link to b9-mendel', () => {
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.ok(S.summary.links.some((x) => x.lesson === 'b9-mendel'));
});

test('version, schema, fixed places, option lengths, text limits', () => {
  assert.equal(lesson.version, 2);
  assert.equal(KL.validate.lesson(KL.lessons[ID]).join('\n'), '');
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14 && H.wordCount(k.text.en) <= 14, k.text.vi));
});

/* ===== answers recomputed ===== */
test('answers follow from the genotypes', () => {
  ['vi', 'en'].forEach((l) => {
    /* p1: genotypes read from the prompt */
    const four = Q['b9gi-p1'].prompt[l].match(/\b(?:HH|Hh|hh)\b/g); assert.deepEqual(four, ['HH', 'Hh', 'hh', 'Hh']);
    const at = (f) => four.map((g, i) => (f(g) ? i + 1 : 0)).filter(Boolean);
    const o = Q['b9gi-p1'].options.map((x) => H.numbersIn(x.text[l]));
    assert.deepEqual(o, [at(pure), at((g) => !pure(g)), at((g) => pure(g) && domShown(g)), at(domShown)]);
  });
  /* p2: truth of the four sentences */
  const mice = ['NN', 'Nn', 'nn'], black = mice.filter(domShown), brown = mice.filter((g) => !domShown(g));
  const truth = [black.every((g) => g === 'NN'), brown.every((g) => g === 'nn'), domShown('NN') === domShown('Nn'), !pure('Nn')];
  assert.deepEqual(truth, [false, true, true, true]); assert.deepEqual(Q['b9gi-p2'].options.map((o) => !o.correct), truth);
  /* p3: paint of depth d mixed with itself keeps depth d */
  const f1 = (1 + 0) / 2, f2 = (f1 + f1) / 2; assert.equal(f2, f1); assert.ok(f2 > 0 && f2 < 1); assert.match(H.right(Q['b9gi-p3'], 'vi'), /tím nhạt giống F₁/);
  /* p4: P = 0, F1 = 1, seeds of F1 = 2 */
  assert.equal(H.right(Q['b9gi-p4'], 'vi'), 'Thế hệ F' + ['₀', '₁', '₂'][1 + 1]);
  /* p5: only the swapped cross tells "follows the mother" from "purple is dominant" */
  const crosses = [['tím', 'trắng'], ['tím', 'tím'], ['trắng', 'trắng'], ['trắng', 'tím']];   // [pollen, mother]
  const tells = crosses.map(([pollen, mother]) => mother !== ([pollen, mother].includes('tím') ? 'tím' : 'trắng'));
  assert.deepEqual(tells, [true, false, false, false]);
  Q['b9gi-p5'].options.slice(0, 3).forEach((o, i) => assert.deepEqual(o.text.vi.match(/tím|trắng/g), crosses[i]));
  /* p6: lines read from the figure */
  const k = grab(Q['b9gi-p6'].figure.svg, /class="gen" data-k="(\w)"/g), lines = [0, 1, 2].map((r) => k.slice(3 * r, 3 * r + 3));
  assert.deepEqual(lines, [['g', 'g', 'g'], ['g', 'm', 'm'], ['y', 'y', 'y']]);
  const good = lines.map((l) => l.every((x) => x === l[0])); assert.deepEqual(H.numbersIn(H.right(Q['b9gi-p6'], 'vi')), good.map((g, i) => (g ? i + 1 : 0)).filter(Boolean)); assert.notEqual(lines[0][0], lines[2][0]);
  assert.deepEqual(young('Bb', 'Bb'), ['BB', 'Bb', 'bb'], 'a green Bb line gives both colours, as line 2 does');
  /* a2, a3: a hybrid does not breed true, a pure line does; selfing tells RR from Rr */
  assert.equal(young('Rr', 'Rr').length, 3); assert.deepEqual(young('RR', 'RR'), ['RR']); assert.ok(young('Rr', 'Rr').includes('rr') && !young('RR', 'RR').includes('rr'));
  assert.match(Q['b9gi-a3'].model.vi, /RR hoặc Rr/);
});

test('corrected facts stay corrected', () => {
  const all = JSON.stringify(lesson), noVideo = JSON.stringify(S);
  assert.doesNotMatch(noVideo, /Bài 3\d|Lesson 3\d|SGK|textbook|3 : 1/);
  assert.doesNotMatch(JSON.stringify(S.practice) + JSON.stringify(S.apply), /dái tai|earlobe|cuộn lưỡi|tongue/i);
  assert.match(all, /Dái tai, màu mắt, dáng tóc ở người do nhiều gene/); assert.match(Q['b9gi-a1'].explain.vi, /nhiều gene/);
});

/* ===== pictures ===== */
test('pictures: flowers, alleles and the written cross', () => {
  assert.deepEqual(flowers(S.hook.figure.svg), ['purple', 'white']); assert.match(S.hook.figure.svg, />\?</);
  const cats = [0, 1, 2].map((i) => grab(chain(0)[i].svg, /data-coat="(\w+)"/g)); assert.deepEqual(cats, [['tabby', 'tabby'], ['tabby', 'black'], ['tabby', 'black']]);
  const g = grab(chain(0)[2].svg, /class="gene" data-g="(\w\d)"/g); assert.deepEqual(g.slice(0, 4), ['d1', 'd2', 'm1', 'm2']);
  [g.slice(4, 6), g.slice(6, 8)].forEach((k) => assert.deepEqual(k.map((x) => x[0]).sort(), ['d', 'm'], 'one bar from each parent')); assert.notDeepEqual(g.slice(4, 6), g.slice(6, 8));
  assert.deepEqual(flowers(chain(1)[1].svg), ['purple', 'purple', 'purple']);
  assert.deepEqual(flowers(chain(1)[2].svg), ['purple', 'white', 'purple', 'purple', 'purple', 'purple']); assert.deepEqual(flowers(chain(1)[3].svg), ['purple', 'purple', 'white']);
  assert.deepEqual(alleles(chain(2)[1].svg), ['a', 'a']); assert.deepEqual(flowers(chain(2)[1].svg), ['white']);
  const p = alleles(chain(2)[2].svg).join('').match(/../g); assert.deepEqual(p.map(pure), [true, true, false]);
  /* P, G, F1 line by line */
  const words = H.svgWords(chain(2)[3].svg, 'vi').split(' · '); assert.deepEqual(words, ['P', 'G', 'F₁', 'AA', '×', 'aa', 'A', 'a', 'Aa']);
  assert.deepEqual([gametes(words[3]), gametes(words[5])], [[words[6]], [words[7]]]); assert.deepEqual(young(words[3], words[5]), [words[8]]);
  const sum = H.svgWords(S.summary.figure.svg, 'vi').match(/AA|Aa|aa/g); assert.deepEqual(young(sum[0], sum[1]), [sum[2]]); assert.deepEqual(flowers(S.summary.figure.svg), ['purple', 'white', 'purple', 'purple', 'white']);
  assert.deepEqual(flowers(Q['b9gi-p5'].figure.svg), ['white', 'purple']);
});
test('rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => rule91(svg, where));
});

/* ===== widget ===== */
const G = M.GAMES, GN = Object.keys(G);
function btn(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { btn(w, role, v).dispatch('click'); }
function check(w) { w.role('check').dispatch('click'); }
function go(w, g, i, a, b) { press(w, 'mode', g); press(w, 'case', i); press(w, 'first', a); press(w, 'second', b); check(w); }
const good = (w, g, i) => go(w, g, i, G[g].cases[i].at[0], G[g].cases[i].at[1]);
const bad = (w, g, i) => go(w, g, i, 1 - Math.min(1, G[g].cases[i].at[0]), G[g].cases[i].at[1]);
const state = (w) => ({ vi: w.says('vi') + ' ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + H.svgWords(w.svg(), 'en') });

test('widget data: right options recomputed; places spread out', () => {
  const DOM = { flower: 'Tím', pod: 'Xanh', shape: 'Căng', stem: 'Cao', place: 'Dọc thân' };   // Mendel 1866
  Object.keys(DOM).forEach((t) => assert.equal(M.TRAITS[t].dom.vi, DOM[t]));
  G.read.cases.forEach((c) => {
    const T = M.TRAITS[c.trait], g = M.pair(T.L, c.kind), r = M.rows('read', c);
    assert.equal(r[0][c.at[0]].vi, domShown(g) ? T.dom.vi : T.rec.vi); assert.equal(r[1][c.at[1]].vi, pure(g) ? 'Thuần chủng' : 'Dị hợp');
    assert.deepEqual([r[0].length, r[1].length], [3, 2]);
  });
  G.cross.cases.forEach((c) => {
    const T = M.TRAITS[c.trait], g = M.kinds(c).map((k) => M.pair(T.L, k)), r = M.rows('cross', c);
    assert.ok(pure(g[0]) && pure(g[1]) && g[0] !== g[1]); assert.deepEqual(young(g[0], g[1]), [g[2]], 'F1');
    assert.equal(r[0][c.at[0]].vi, T.dom.vi); assert.equal(r[1][c.at[1]].vi, g[c.hide]); assert.deepEqual(Array.from(r[1], (o) => o.vi).sort(), young(g[2], g[2]));
  });
  assert.deepEqual(Array.from(G.read.cases, (c) => M.pair(M.TRAITS[c.trait].L, c.kind)).sort(), ['AA', 'Aa', 'BB', 'Bb', 'aa', 'bb']);
});
test('widget: nothing done or shown at the start; four right first checks do what the task says', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.says('vi'), /bị che đi/); check(w); assert.match(w.says('vi'), /đủ hai dòng/);
  GN.forEach((g, n) => {
    assert.match(S.explore.tasks[n].text.vi, new RegExp(G[g].name.vi + '.* ngay lần đầu ở ' + M.NEED + ' câu')); assert.match(S.explore.tasks[n].text.en, new RegExp(G[g].name.en + '.* ' + M.NEED + ' cases'));
    [0, 1, 2].forEach((i) => good(w, g, i)); good(w, g, 2); assert.equal(w.calls.includes(G[g].task), false, 'three, or one twice');
    good(w, g, 3); assert.ok(w.calls.includes(G[g].task));
  });
  assert.deepEqual([...new Set(w.calls)], ['b9gi-t1', 'b9gi-t2']);
});
test('widget: a miss locks the case and keeps the right ones; never stuck', () => {
  GN.forEach((g) => {
    let w = H.mount(); [0, 1, 2].forEach((i) => good(w, g, i)); bad(w, g, 3); assert.match(w.says('vi'), /để sau/);
    press(w, 'second', G[g].cases[3].at[1]); press(w, 'first', G[g].cases[3].at[0]); check(w); assert.match(w.says('vi'), /kiểm tra rồi/); assert.deepEqual(w.calls, []);
    press(w, 'case', 4); press(w, 'case', 3); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 4).getAttribute('aria-pressed'), 'true');
    good(w, g, 4); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, [G[g].task], 'the three before the miss still count');
    w = H.mount(); [0, 1, 2].forEach((i) => good(w, g, i)); [3, 4, 5].forEach((i) => bad(w, g, i)); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []); good(w, g, 5); assert.deepEqual(w.calls, [G[g].task]);
    w = H.mount(); for (let k = 0; k < 4; k++) [0, 1, 2, 3, 4, 5].forEach((i) => bad(w, g, i)); assert.deepEqual(w.calls, []);
    [0, 1, 2, 3].forEach((i) => good(w, g, i)); assert.deepEqual(w.calls, [G[g].task]);
  });
});

/* pressing patterns for a row of n buttons: same place, left to right, right to left, two places in turn, pairs, to and fro */
function patterns(n) {
  const out = [];
  for (let s = 0; s < n; s++) [0, 1, -1].forEach((d) => out.push((k) => (((s + d * k) % n) + n) % n));
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (a !== b) { out.push((k) => (k % 2 ? b : a)); out.push((k) => (k % 4 < 2 ? a : b)); }
  for (let s = 0; s < 4; s++) out.push(n === 3 ? (k) => [0, 1, 2, 1][(k + s) % 4] : (k) => ((k + s) % 4 < 2 ? 0 : 1));
  return out;
}
/** Plays one round, a check for each case: over the cases left to right, right to left, or always the first / the last free one. */
function finishes(cases, need, x, y, walk, byCase) {
  const m = M.marks(cases.map((c) => c.id)), free = (j) => !m.ok[cases[j].id] && !m.lock[cases[j].id], N = cases.length;
  for (let n = 0, last = -1; n < N; n++) {
    const d = walk % 2 ? N - 1 : 1; let i = walk < 2 || last < 0 ? (walk % 2 ? N - 1 : 0) : (last + d) % N;
    while (!free(i)) i = (i + d) % N;
    last = i; const k = byCase ? i : n;
    m.guess(cases[i].id, x(k) === cases[i].at[0] && y(k) === cases[i].at[1]);
    if (m.count() >= need) return true;
  }
  return false;
}
test('widget: no simple pressing pattern reaches the target', () => {
  GN.forEach((g) => {
    const cases = G[g].cases, r = M.rows(g, cases[0]); let n = 0;
    patterns(r[0].length).forEach((x) => patterns(r[1].length).forEach((y) => [0, 1, 2, 3].forEach((walk) => [true, false].forEach((byCase) => { n++; assert.equal(finishes(cases, M.NEED, x, y, walk, byCase), false, g + ' pattern ' + n); }))));
    assert.ok(n > 500);
    let i = 0; assert.equal(finishes(cases, M.NEED, () => cases[i].at[0], () => cases[i++].at[1], 0, false), true, 'the player itself can finish');
  });
  /* the same with real presses: one place everywhere; every button once in order; all options of every case */
  [0, 1].forEach((p) => [0, 1].forEach((s) => { const w = H.mount(); for (let k = 0; k < 4; k++) GN.forEach((g) => [0, 1, 2, 3, 4, 5].forEach((i) => go(w, g, i, p, s))); assert.deepEqual(w.calls, []); }));
  const w = H.mount(); w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
  const v = H.mount(); GN.forEach((g) => { press(v, 'mode', g); [0, 1, 2, 3, 4, 5].forEach((i) => { press(v, 'case', i); [0, 1].forEach((a) => [0, 1].forEach((b) => { press(v, 'first', a); press(v, 'second', b); check(v); })); }); }); assert.deepEqual(v.calls, []);
});
test('widget pictures pass rule 91; no answer of a question is readable before it', () => {
  const states = [];
  GN.forEach((g) => G[g].cases.forEach((c, i) => {
    const w = H.mount(); press(w, 'mode', g); press(w, 'case', i); rule91(w.svg(), c.id + ' closed'); states.push(state(w));
    assert.equal(count(w.svg(), />\?</g), 1, 'one unknown');
    good(w, g, i); rule91(w.svg(), c.id + ' open'); states.push(state(w));
    if (g === 'read') { const a = alleles(w.svg()).join(''); assert.equal(a, M.pair(M.TRAITS[c.trait].L, c.kind)); assert.match(w.svg(), new RegExp('data-form="' + (domShown(a) ? 'dom' : 'rec') + '"')); }
  }));
  H.checkSeenBefore(lesson, states, 'b9gi-p2');
});
