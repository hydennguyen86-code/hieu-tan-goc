'use strict';
/* b9-chromosomes-division v2: every drawn chromosome is counted from the SVG and compared with counts worked out here from 2n. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-chromosomes-division';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), S = lesson.steps, Q = H.questions(lesson);
const copyOf = (x) => JSON.parse(JSON.stringify(x));
const model = () => load({ lessons: [ID] }).KL.widgets[ID + '/cell-divider'].model;
const right = (id) => Q[id].options.find((o) => o.correct).text;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);

/* ===== Independent rules of division. A chromosome is {size, parent, chromatids}. ===== */
const read = (tok) => ({ size: tok[0], parent: tok[1], ct: tok[2] === 'x' ? 2 : 1 });
const list = (s) => s.split(' ').filter(Boolean).map(read);
const key = (cs) => cs.map((c) => c.size + c.parent + c.ct).sort().join(' ');
const sizes = (cs) => Array.from(new Set(cs.map((c) => c.size))).sort();
/** Expected counts for one cell of a species with 2n = N: [cells, chromosomes, chromatids (sister pairs only), centromeres]. */
const TABLE = (N) => ({
  g1: [1, N, 0, N], copied: [1, N, 2 * N, N], anaphase: [1, 2 * N, 0, 2 * N], mitosisEnd: [2, N, 0, N],
  anaphase1: [1, N, 2 * N, N], afterOne: [2, N / 2, N, N / 2], anaphase2: [2, N, 0, N], meiosisEnd: [4, N / 2, 0, N / 2]
});
/** Counts in the drawing itself: chromosomes, chromatids that still have a sister, centromeres. */
function drawn(svg) {
  const chrs = Array.from(svg.matchAll(/<g class="chr" data-c="(\w+)"[^>]*>(.*?)<\/g>/g)).map((m) => {
    const paths = Array.from(m[2].matchAll(/<path class="ct" d="([^"]+)"[^>]*stroke="([^"]+)"/g)), dash = (m[2].match(/class="band"/g) || []).length;
    const y = paths[0][1].match(/-?[\d.]+/g).map(Number), length = paths[0][1].includes('V') ? y[2] - y[1] : y[5] - y[1];
    assert.equal((m[2].match(/class="cen"/g) || []).length, 1, 'one centromere each');
    const c = read(m[1]);
    assert.equal(paths.length, c.ct, m[1]); assert.equal(dash, c.parent === '2' ? c.ct : 0, m[1] + ' stripes');
    paths.forEach((p) => assert.equal(p[2], c.parent === '2' ? '#1d4ed8' : '#dc2626'));
    return { ...c, length };
  });
  chrs.forEach((a) => chrs.forEach((b) => assert.equal(a.length === b.length, a.size === b.size, 'same size, same length')));
  return { chrs, n: chrs.length, ct: chrs.reduce((s, c) => s + (c.ct === 2 ? 2 : 0), 0), cen: (svg.match(/class="cen"/g) || []).length };
}
const cells = (svg) => svg.split('<g class="cell"').slice(1).map((s) => ({ s: s.match(/data-s="([^"]*)"/)[1], ...drawn(s) }));
function expect(svg, stage, N, where) {
  const [k, n, ct, cen] = TABLE(N)[stage], all = Array.isArray(svg) ? svg : cells(svg);
  assert.equal(all.length, k, where + ' cells');
  all.forEach((c) => { assert.deepEqual([c.n, c.ct, c.cen], [n, ct, cen], where + ' ' + stage); assert.equal(key(list(c.s.replace('|', ' '))), key(c.chrs), where + ' label and drawing'); });
  return all;
}
const paired = (cs) => sizes(cs).every((z) => { const p = cs.filter((c) => c.size === z); return p.length === 2 && p[0].parent !== p[1].parent; });
const onePerPair = (cs, all) => sizes(cs).join() === sizes(all).join() && cs.length === sizes(all).length;
/** Is `option` a possible picture for this question about the mother cell? */
function possible(ask, from, option) {
  const mother = list(from), g = option.split('|').map(list), single = (cs) => cs.map((c) => ({ ...c, ct: 1 })), two = (cs) => cs.map((c) => ({ ...c, ct: 2 }));
  if (ask === 'copy') return g.length === 1 && key(g[0]) === key(two(mother));
  if (ask === 'end') return g.length === 1 && key(g[0]) === key(mother);
  if (ask === 'ana') return g.length === 2 && g.every((x) => key(x) === key(single(mother)));
  if (ask === 'ana1') return g.length === 2 && g.every((x) => x.every((c) => c.ct === 2) && onePerPair(x, mother)) && key(g.flat()) === key(mother);
  return g.length === 1 && onePerPair(g[0], mother) && g[0].every((c) => c.ct === (ask === 'one' ? 2 : 1));
}

test(ID + ': version, schema, fixed places, balance, short texts', () => {
  assert.equal(lesson.version, 2);
  const { KL } = load({ lessons: [ID] }); assert.deepEqual(copyOf(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual([S.hook.options.length, S.hook.answer], [3, 0]);
  H.checkQuestions(lesson, { 'b9cd-c1': 0, 'b9cd-c2': 0, 'b9cd-p1': 0, 'b9cd-p2': 0, 'b9cd-p3': 0, 'b9cd-p4': 0, 'b9cd-p5': 0, 'b9cd-p6': 0, 'b9cd-a1': 0, 'b9cd-a2': 0 });
  H.checkBalance(lesson);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60));
  const calls = S.why.blocks.filter((b) => b.type === 'callout'); assert.ok(calls.filter((b) => b.kind === 'myth').length >= 2);
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
});

test(ID + ': every number asked is worked out again', () => {
  const n = (id) => H.numbersIn(right(id).vi), P = (id) => H.numbersIn(Q[id].prompt.vi);
  { const N = P('b9cd-c1')[1]; assert.equal(N, 20); assert.deepEqual(n('b9cd-c1'), [TABLE(N).copied[1], TABLE(N).copied[2]]); }
  { const [, N, k] = P('b9cd-p1'); assert.deepEqual(n('b9cd-p1'), [k * TABLE(N).meiosisEnd[0], N / 2]); }
  { let N = P('b9cd-p3')[1]; for (let i = 0; i < 2; i++) N = N + N; assert.deepEqual(n('b9cd-p3'), [N]); }
  assert.deepEqual(P('b9cd-a2'), [23, 46]); assert.equal(46 / 2, 23); assert.match(Q['b9cd-a2'].explain.vi, /23 \+ 23 = 46/);
  assert.match(S.hook.options[S.hook.answer].text.vi, new RegExp('^' + TABLE(46).mitosisEnd[1] + ' '));
  const m = model();
  [['mitosis', 'mitosisEnd'], ['meiosis', 'meiosisEnd']].forEach(([k, s]) => [8, 20, 24, 46, 78].forEach((N) => { const d = m.divide(k, N); assert.deepEqual([d.daughterCells, d.chromosomesPerCell], TABLE(N)[s].slice(0, 2)); }));
  assert.equal(m.divide('meiosis', 46).ploidy, 'n'); assert.equal(m.divide('mitosis', 46).divisions, 1);
  const KNOWN = { 'fruit-fly': 8, pea: 14, cabbage: 18, corn: 20, rice: 24, tomato: 24, human: 46, chimp: 48, chicken: 78 };
  copyOf(m.species).forEach((s) => assert.equal(s.twoN, KNOWN[s.id], s.id));
  const bars = Array.from(chain[3].svg.matchAll(/class="bar"[^>]* width="([\d.]+)"/g)).map((x) => Math.round(x[1] / 2.4));
  assert.deepEqual(bars, [78, 46, 24, 8]); bars.forEach((b) => assert.ok(chain[3].svg.includes('>' + b + '<') && chain[3].alt.vi.includes(b)));
});

test(ID + ': lesson drawings show the right counts, pairs and movement', () => {
  const [, pairs, gamete, , doubled, meta, ana, mito, meio1, meio2, four, join] = chain.map((c) => c.svg);
  assert.ok(paired(expect(pairs, 'g1', 4, 'pairs')[0].chrs)); assert.equal(drawn(pairs).n, 6, 'two more in the legend');
  const g = cells(gamete); expect([g[0]], 'g1', 4, 'gamete mother'); g.slice(1).forEach((c) => assert.ok(onePerPair(c.chrs, g[0].chrs) && c.ct === 0));
  assert.equal(key(g[1].chrs.concat(g[2].chrs)), key(g[0].chrs));
  assert.deepEqual(drawn(doubled).chrs.map((c) => c.ct), [1, 2]);
  const m = expect(meta, 'copied', 4, 'metaphase')[0]; assert.ok(paired(m.chrs) && !m.s.includes('|')); assert.equal((meta.match(/class="spin"/g) || []).length, 8);
  const a = expect(ana, 'anaphase', 4, 'anaphase')[0]; assert.ok(possible('ana', m.s, a.s)); assert.equal((ana.match(/class="spin"/g) || []).length, 8);
  const t = cells(mito); assert.ok(paired(t[0].chrs)); expect(t.slice(1), 'mitosisEnd', 4, 'mitosis'); t.slice(1).forEach((c) => assert.ok(possible('end', t[0].s, c.s)));
  const one = expect(meio1, 'anaphase1', 4, 'anaphase I')[0]; assert.ok(possible('ana1', m.s, one.s));
  const two = expect(meio2, 'anaphase2', 4, 'anaphase II'), sides = one.s.split('|').map(list);
  two.forEach((c, i) => c.s.split('|').forEach((side) => assert.equal(key(list(side)), key(sides[i].map((x) => ({ ...x, ct: 1 }))), 'sister chromatids split')));
  const f = cells(four); [f.slice(0, 4), f.slice(4)].forEach((x) => { expect(x, 'meiosisEnd', 4, 'four cells'); x.forEach((c) => assert.ok(possible('all', m.s, c.s))); assert.equal(key(x.flatMap((c) => c.chrs)), key(m.chrs.concat(m.chrs).map((c) => ({ ...c, ct: 1 })))); });
  assert.equal(new Set(f.map((c) => key(c.chrs))).size, 4, 'four different mixes');
  const j = cells(join); assert.deepEqual(j.map((c) => c.n), [2, 2, 4]); assert.equal(key(j[0].chrs.concat(j[1].chrs)), key(j[2].chrs));
  const s = cells(S.summary.figure.svg); assert.equal(s.length, 8); expect([s[0]], 'g1', 4, 'sum'); expect(s.slice(1, 3), 'mitosisEnd', 4, 'sum'); expect([s[3]], 'g1', 4, 'sum'); expect(s.slice(4), 'meiosisEnd', 4, 'sum');
});

test(ID + ': figures of the questions', () => {
  const c2 = expect(Q['b9cd-c2'].figure.svg, 'anaphase1', 6, 'c2')[0], groups = c2.s.split('|').map(list);
  assert.ok(paired(c2.chrs)); assert.ok(possible('ana1', c2.s.replace('|', ' '), c2.s));
  assert.equal(possible('ana', c2.s.replace('|', ' '), c2.s), false, 'not mitosis'); assert.equal(groups[0].length, 3);
  assert.match(Q['b9cd-c2'].prompt.vi, /2n = 6/);
  const p5 = Q['b9cd-p5'].figure.svg, d = drawn(p5); assert.deepEqual([d.n, d.ct, d.cen], [2, 4, 2]); assert.ok(paired(d.chrs));
  const genes = Array.from(p5.matchAll(/class="gene" x="([\d.]+)" y="([\d.]+)"/g)); assert.equal(genes.length, 4); assert.equal(new Set(genes.map((x) => x[2])).size, 1, 'same height');
  const q = Q['b9cd-p5'].options[0].text; assert.match(q.vi, /1 là A, ô 2 là a$/); assert.match(q.en, /1 is A, box 2 is a$/);
});

test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives(); H.allSvgs(lesson).forEach(([n, s]) => H.checkRule91Svg(s, n));
});

/* ===== Widget ===== */
const TASKS = ['b9cd-t1', 'b9cd-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => copyOf(model().GAMES)[g].cases.map((c) => c.answer);

test(ID + ': widget: exactly one picture is possible, and it is the marked one', () => {
  copyOf(model().GAMES).forEach((g) => { assert.equal(g.cases.length, 6); g.cases.forEach((c) => {
    assert.deepEqual(c.options.map((o) => possible(c.ask, c.from, o)), [0, 1, 2].map((i) => i === c.answer), c.id); assert.ok(paired(list(c.from)));
  }); });
});

test(ID + ': widget pictures: all counts before and after each guess', () => {
  const w = H.mount();
  copyOf(w.model.GAMES).forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, ci) => {
    press(w, 'case', ci); const before = w.svg(); assert.doesNotMatch(before, /class="(good|bad)"|#15803d|#b91c1c/);
    press(w, 'pick', c.answer); const after = w.svg(); assert.match(after, /class="good"/);
    [before, after].forEach((s) => { H.checkRule91Svg(s, c.id); assert.deepEqual(cells(s).map((x) => x.s), [c.from].concat(c.options)); cells(s).forEach((x) => assert.equal(key(x.chrs), key(list(x.s.replace('|', ' '))))); });
    const N = list(c.from).length, all = cells(after), stage = { copy: 'copied', ana: 'anaphase', end: 'mitosisEnd', ana1: 'anaphase1', one: 'afterOne', all: 'meiosisEnd' }[c.ask];
    expect([all[0]], c.from.includes('x') ? 'copied' : 'g1', N, c.id);
    const r = all[1 + c.answer]; assert.deepEqual([r.n, r.ct, r.cen], TABLE(N)[stage].slice(1), c.id + ' ' + stage);
  }); });
});

function states() {
  const w = H.mount(), out = [], snap = () => out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') });
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}
test(ID + ': no answer is shown before its question', () => {
  /* The widget's digits are only button numbers and "2n"; a2 gives 23 and 46 as data and asks for the step, not for a number. */
  H.checkSeenBefore(lesson, states(), 'b9cd-c1', (scene, id) => /^widget/.test(scene) || (scene === 'hook' && id === 'b9cd-a2'));
});

test(ID + ': opens with nothing done; the tasks are done as their texts say', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); assert.ok(t.text.vi.includes(w.model.NEED + ' câu') && t.text.en.includes(w.model.NEED + ' different')); });
  [0, 1].forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3, 4, 5].forEach((c) => press(w, 'case', c)); }); assert.deepEqual(w.calls, []);
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    [0, 1, 2].forEach((c) => guess(w, c, a[c])); press(w, 'pick', a[2]); guess(w, 0, a[0]);
    assert.ok(!w.calls.includes(TASKS[g]), 'the same question does not count twice');
    guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question until a new one is right', () => {
  const w = H.mount(), a = answers(0);
  guess(w, 0, (a[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng/); assert.match(w.svg(), /class="bad"/);
  press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
  guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
  [1, 2, 3].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, []);
  assert.equal(find(w, 'case', 0).getAttribute('data-mark'), ''); guess(w, 0, a[0]); assert.deepEqual(w.calls, ['b9cd-t1']);
});

test(ID + ': all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    const w = H.mount(), a = answers(g); press(w, 'mode', g);
    a.forEach((x, c) => guess(w, c, (x + 1) % 3)); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
    const v = H.mount(); press(v, 'mode', g); [0, 1, 2].forEach((c) => guess(v, c, a[c])); [3, 4, 5].forEach((c) => guess(v, c, (a[c] + 1) % 3));   // three right, then the rest wrong: the three stay
    assert.deepEqual(v.calls, []); guess(v, 4, a[4]); assert.deepEqual(v.calls, [TASKS[g]]);
  });
});

test(ID + ': no pressing pattern finishes a task', () => {
  const patterns = [[0, 1, 2, 1], [2, 1, 0, 1], [1, 2, 1, 0], [1, 0, 1, 2], [0, 0, 1, 1, 2, 2], [2, 2, 1, 1, 0, 0]];
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { patterns.push([a, b]); for (let c = 0; c < 3; c++) patterns.push([a, b, c]); }
  [0, 1].forEach((g) => patterns.forEach((p) => [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]].forEach((order) => [false, true].forEach((skip) => {
    const w = H.mount(); let t = 0; press(w, 'mode', g);
    for (let k = 0; k < 1; k++) order.forEach((c) => { if (skip && find(w, 'case', c).getAttribute('data-mark')) return; guess(w, c, p[t++ % p.length]); });
    assert.deepEqual(w.calls, [], 'game ' + g + ' pattern ' + p + ' skip ' + skip);
  }))));
  const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3, 4, 5].forEach((c) => { press(w, 'case', c); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); });
  assert.deepEqual(w.calls, [], 'every button once');
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': sources stand at the top of the lesson file', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2600);
  ['medlineplus.gov', 'mdpi.com', 'openstax.org', 'thermofisher.com', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
});
