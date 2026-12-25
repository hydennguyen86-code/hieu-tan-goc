'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b9-sex-linkage';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const KL = load({ lessons: true }).KL;
const M = KL.widgets[ID + '/sex-determiner'].model;
const PLACES = { 'b9sl-c1': 1, 'b9sl-c2': 1, 'b9sl-p1': 1, 'b9sl-p2': 0, 'b9sl-p3': 1, 'b9sl-p4': 1, 'b9sl-p5': 1, 'b9sl-p6': 2, 'b9sl-a1': 0, 'b9sl-a2': 1 };
const TASKS = ['b9sl-t1', 'b9sl-t2', 'b9sl-t3'];
const count = (s, re) => (s.match(re) || []).length;
const chrs = (svg) => Array.from(svg.matchAll(/class="chr" data-g="([^"]+)"/g), (m) => m[1]);
const flies = (svg) => Array.from(svg.matchAll(/class="fly" data-kind="([^"]+)"/g), (m) => m[1]);

/* ===== kept from the first version ===== */
test('model.cross returns 1 : 1 XX to XY and exact karyotypes', () => {
  const all = M.cross();
  assert.equal(all.pairs.length, 4); assert.equal(all.xxCount, 2); assert.equal(all.xyCount, 2);
  assert.equal(all.ratioXX, 0.5); assert.equal(all.ratioXY, 0.5); assert.equal(all.ratioLabel, '1 : 1');
  const girl = M.cross('X', 'X').selected, boy = M.cross('Y', 'X').selected;
  assert.deepEqual([girl.zygote, girl.karyotype, girl.sex], ['XX', '44A + XX', 'female']);
  assert.deepEqual([boy.zygote, boy.karyotype, boy.sex], ['XY', '44A + XY', 'male']);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
});

test('version, schema, fixed places, option lengths', () => {
  assert.equal(lesson.version, 2);
  assert.equal(KL.validate.lesson(KL.lessons[ID]).join('\n'), '');
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2); assert.ok(S.why.blocks.some((b) => b.kind === 'warning'));
});

/* ===== Answers, worked out by a small model of inheritance ===== */
/** young of father x mother; a parent is its pair of chromosomes, each a string of alleles */
function young(father, mother) { return father.flatMap((f) => mother.map((m) => [f, m])); }
function look(z) { return (z.join('').includes('B') ? 'grey' : 'black') + ', ' + (z.join('').includes('V') ? 'long' : 'short'); }
const uniq = (a) => [...new Set(a)].sort();

test('answers follow from the chromosomes', () => {
  /* c1: which parent can give the X of a boy */
  const boys = young(['X', 'Y'], ['X', 'X']).filter((z) => z.includes('Y'));
  assert.ok(boys.every((z) => z[0] === 'Y' && z[1] === 'X')); assert.match(H.right(Q['b9sl-c1'], 'vi'), /^Mẹ/);
  /* c2: try both homes of G and of E */
  const types = (cell) => M.gametes(cell).length;
  assert.equal(types([['D', 'd'], ['E', 'e']]), 4); assert.equal(types([['DG', 'dg']]), 2);
  assert.deepEqual(H.numbersIn(Q['b9sl-c2'].prompt.vi), [4, 2]); assert.equal(types([['DGE', 'dge']]), 2, 'E beside G would give 2 types for D, E');
  /* p1: copy once, divide twice */
  const cells = ['X', 'Y'].flatMap((c) => [c, c]);
  ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(H.right(Q['b9sl-p1'], l)), [cells.filter((c) => c === 'Y').length, cells.filter((c) => c === 'X').length]));
  /* p2 */
  ['vi', 'en'].forEach((l) => { const n = H.numbersIn(Q['b9sl-p2'].prompt[l].replace('2n', 'n')); assert.deepEqual(n, [32, 16]); assert.deepEqual(H.numbersIn(H.right(Q['b9sl-p2'], l)), [n[0] / 2]); });
  /* p3: warmer than the half-and-half point gives more females */
  ['vi', 'en'].forEach((l) => {
    const [south, north, t] = H.numbersIn(Q['b9sl-p3'].prompt[l]); assert.deepEqual([south, north, t], [27.6, 29.3, 28.4]); assert.ok(t > south && t < north);
  });
  assert.equal(H.right(Q['b9sl-p3'], 'vi'), 'Ổ phía nam nhiều cái, ổ phía bắc nhiều đực');
  assert.equal(H.right(Q['b9sl-p3'], 'en'), 'More females in the south, more males in the north');
  /* p4 and Morgan's cross; the F1 of p4 looks grey, long */
  assert.equal(look(['Bv', 'bV']), 'grey, long');
  assert.deepEqual(uniq(young(['Bv', 'bV'], ['bv', 'bv']).map(look)), ['black, long', 'grey, short']);
  assert.equal(H.right(Q['b9sl-p4'], 'en'), 'Half grey, short and half black, long');
  assert.deepEqual(uniq(young(['BV', 'bv'], ['bv', 'bv']).map(look)), ['black, short', 'grey, long']);
  assert.equal(uniq(young(['BV', 'Bv', 'bV', 'bv'], ['bv', 'bv']).map(look)).length, 4);
  /* p6: 1/2 each time; 12.5 % is the whole run */
  const three = young(['X', 'Y'], ['X', 'X']); assert.deepEqual(H.numbersIn(H.right(Q['b9sl-p6'], 'en')), [100 * three.filter((z) => !z.includes('Y')).length / three.length]);
  assert.equal(100 * Math.pow(0.5, 3), 12.5);
  /* a1: father ZZ; kept eggs give males only */
  assert.ok(young(['Z', 'Z'], ['Z']).every((z) => z.join('') === 'ZZ')); assert.ok(young(['Z', 'Z'], ['W']).every((z) => z.join('') === 'ZW'));
  assert.match(H.right(Q['b9sl-a1'], 'vi'), /Z$/);
  /* a2: an XX father */
  assert.ok(young(['X', 'X'], ['X', 'X']).every((z) => z.join('') === 'XX')); assert.equal(H.right(Q['b9sl-a2'], 'en'), 'All females');
});

test('corrected facts stay corrected', () => {
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /tôm|shrimp/i); assert.doesNotMatch(all, /1910/); assert.doesNotMatch(all, /SGK|textbook/i); assert.doesNotMatch(all, /b9-[a-z-]+ |Bài 4\d|Lesson 4\d/);
  assert.match(S.summary.keyPoints[3].text.vi, /xu hướng/); assert.match(all, /ruồi cái, hai NST có thể đổi đoạn/i);
});

/* ===== Pictures ===== */
test('pictures: counts of chromosomes, flies and gametes', () => {
  const [c1, c2, c3] = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);
  assert.deepEqual(chrs(S.hook.figure.svg), ['X', 'X', 'X', 'Y']);
  assert.equal(count(c1[0].svg, /class="auto"/g), 88, '44 autosomes in each of two people'); assert.deepEqual(chrs(c1[0].svg), ['X', 'X', 'X', 'Y']);
  assert.equal(count(c1[0].svg, /class="auto"/g) / 2 + 2, 46);
  assert.deepEqual(chrs(c1[1].svg), ['X', 'Y', 'X', 'Y', 'X', 'X', 'X', 'X']); assert.deepEqual(chrs(c1[2].svg), ['X', 'X', 'X', 'X', 'Y', 'X', 'X', 'Y']);
  assert.deepEqual(chrs(c2[0].svg), ['Z', 'Z', 'Z', 'W']); assert.deepEqual(chrs(c2[1].svg), ['n', 'n', 'n']); assert.deepEqual(chrs(c2[2].svg), ['X', 'X', 'X']); assert.deepEqual(chrs(c2[4].svg), ['X', 'X', 'X', 'X']);
  const level = Array.from(c2[3].svg.matchAll(/class="level"[^>]*height="(\d+)"/g), (m) => +m[1]); assert.ok(level[0] < level[1], 'the warm nest shows the higher temperature');
  assert.deepEqual(flies(c3[0].svg), ['BV', 'bv', 'BV']); assert.deepEqual(flies(c3[1].svg), ['BV', 'bv', 'BV', 'bv']); assert.deepEqual(chrs(c3[2].svg), ['BV', 'bv', 'BV', 'bv']);
  assert.deepEqual(flies(Q['b9sl-p4'].figure.svg), ['Bv', 'bV']);
  assert.deepEqual(chrs(Q['b9sl-p1'].figure.svg), ['X', 'Y'], 'the four sperm stay unknown'); assert.equal(count(Q['b9sl-p1'].figure.svg, /class="sperm"/g), 4);
  c1.concat(c2, c3).forEach((it) => assert.notEqual(it.svg, S.hook.figure.svg));
});

test('rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ===== Widget ===== */
const G = M.GROUPS;
function btn(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { btn(w, role, v).dispatch('click'); }
function go(w, g, c, pick) { press(w, 'mode', g); press(w, 'case', c); press(w, 'pick', pick); }
const state = (w) => ({ vi: w.says('vi') + ' ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + H.svgWords(w.svg(), 'en') });

test('widget data: answers recomputed, order of options changes', () => {
  const sets = { h1: '44A + XX', h2: '44A + XY', h3: '22A + Y', h4: '22A + X' };
  G[0].cases.forEach((c) => assert.equal(c.options[c.answer].vi, sets[c.id]));
  assert.equal(M.cross('X', 'X').selected.karyotype, sets.h1); assert.equal(M.cross('Y', 'X').selected.karyotype, sets.h2);
  G[2].cases.forEach((c) => assert.equal(parseInt(c.options[c.answer].vi, 10), M.gametes(c.cell).length, c.id));
  assert.deepEqual(Array.from(G[1].cases, (c) => c.options[c.answer].vi), ['Con đực', '2 loại', 'Ong đực', 'Chỉ có mẹ']);
  G.forEach((g) => [0, 1, 2].forEach((p) => assert.ok(g.cases.filter((c) => c.answer === p).length < M.NEED, g.id + ' always ' + p)));
});

test('widget: nothing done and no result at the start; right guesses do what the task texts say', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.says('vi'), /cộng lại thành 44/);
  G.forEach((g, i) => {
    assert.match(S.explore.tasks[i].text.vi, new RegExp(g.name.vi + '.* 3 câu')); assert.match(S.explore.tasks[i].text.en, new RegExp(g.name.en + '.* 3 cases'));
    [0, 1].forEach((c) => go(w, i, c, g.cases[c].answer)); press(w, 'pick', g.cases[1].answer);
    assert.equal(w.calls.includes(g.task), false, 'two cases, or one twice, are not enough');
    go(w, i, 2, g.cases[2].answer); assert.ok(w.calls.includes(g.task));
  });
  assert.deepEqual(uniq(w.calls), TASKS);
});

test('widget: a wrong case waits for a new right one; all wrong is never stuck', () => {
  G.forEach((g, i) => {
    const bad = (c) => (g.cases[c].answer + 1) % 3;
    let w = H.mount(); go(w, i, 0, bad(0)); press(w, 'pick', g.cases[0].answer); assert.match(w.says('vi'), /để sau/);
    press(w, 'case', 1); press(w, 'case', 0); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 1).getAttribute('aria-pressed'), 'true');
    press(w, 'pick', g.cases[1].answer); assert.match(w.says('vi'), /đã mở lại/); go(w, i, 0, g.cases[0].answer); assert.deepEqual(w.calls, []);
    go(w, i, 3, g.cases[3].answer); assert.deepEqual(w.calls, [g.task]);
    w = H.mount(); [0, 1, 2, 3].forEach((c) => go(w, i, c, bad(c))); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /thử lại/);
    [0, 1, 2].forEach((c) => go(w, i, c, g.cases[c].answer)); assert.deepEqual(w.calls, [g.task]);
  });
});

test('widget: one option everywhere, or every button in order, finishes nothing', () => {
  [0, 1, 2].forEach((p) => { const w = H.mount(); for (let k = 0; k < 5; k++) G.forEach((g, i) => [0, 1, 2, 3].forEach((c) => go(w, i, c, p))); assert.deepEqual(w.calls, []); });
  const w = H.mount(); w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
  const v = H.mount(); G.forEach((g, i) => { press(v, 'mode', i); [0, 1, 2, 3].forEach((c) => { press(v, 'case', c); [0, 1, 2].forEach((p) => press(v, 'pick', p)); }); }); assert.deepEqual(v.calls, []);
});

test('widget pictures pass rule 91; no answer of a question is readable before it', () => {
  const states = [];
  G.forEach((g, i) => g.cases.forEach((c, k) => {
    const w = H.mount(); press(w, 'mode', i); press(w, 'case', k); H.checkRule91Svg(w.svg(), c.id + ' closed'); states.push(state(w));
    press(w, 'pick', c.answer); H.checkRule91Svg(w.svg(), c.id + ' open'); states.push(state(w));
    if (c.cell) assert.equal(count(w.svg(), /class="sperm"/g), M.gametes(c.cell).length);
  }));
  /* c2: "4 types" and "2 types" are the pattern the lesson teaches; the question needs both facts joined through gene D */
  H.checkSeenBefore(lesson, states, 'b9sl-p4', (scene, id) => id === 'b9sl-c2');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = Array.from(G, (g) => [g.id, Array.from(g.cases, (c) => c.answer), 3, M.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 2, 0, 2], 3) >= 3, 'negative: the old places can be beaten');
});
