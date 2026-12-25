'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const H = require('./lesson-rules')('c9-ethanol');

const lesson = H.readLesson(), Q = H.questions(lesson);
const KL = load({ lessons: ['c9-ethanol'] }).KL, model = KL.widgets['c9-ethanol/alcohol-degree'].model;
const blocks = lesson.steps.why.blocks, chain = blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainNum = (s) => Number(s.replace(',', '.').replace(/[^\d.]/g, ''));

/* ---------- equations: atoms on both sides ---------- */
const SUB = { '₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9 };
function atoms(formula) {
  const f = formula.replace(/[₀-₉]/g, (c) => SUB[c]).replace(/[–=↑\s]/g, ''), n = {};
  assert.match(f, /^(?:[A-Z][a-z]?\d*)+$/, formula);
  for (const m of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) n[m[1]] = (n[m[1]] || 0) + Number(m[2] || 1);
  return n;
}
function side(s) {
  const sum = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atoms(m[2]); Object.keys(a).forEach((k) => { sum[k] = (sum[k] || 0) + a[k] * Number(m[1] || 1); }); });
  return sum;
}
function balanced(eq) { const [l, r] = eq.split('→'); try { assert.deepEqual(side(l), side(r)); return true; } catch (e) { return false; } }
const EQ = /\d*[A-Z][A-Za-z₀-₉]*(?: \+ \d*[A-Z][A-Za-z₀-₉]*)* → \d*[A-Z][A-Za-z₀-₉]*(?: \+ \d*[A-Z][A-Za-z₀-₉]*)*/g;

test('version, schema, places of the right options, balance', () => {
  assert.equal(lesson.version, 2);
  assert.deepEqual([...KL.validate.lesson(KL.lessons['c9-ethanol'])], []);
  H.checkQuestions(lesson, { 'c9et-c1': 0, 'c9et-p1': 0, 'c9et-p3': 0, 'c9et-p4': 0, 'c9et-p6': 0, 'c9et-a1': 0, 'c9et-a2': 0, 'c9et-a3': 0 });
  H.checkBalance(lesson);
  assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(lesson.steps.hook.answer, 0);
  assert.ok(lesson.steps.review.cards.length >= 5);
  assert.notEqual(lesson.steps.hook.figure.svg, chain[0].svg);
});

test('every written equation is balanced', () => {
  const text = JSON.stringify(lesson), eqs = [...new Set(text.match(EQ))];
  assert.ok(eqs.length >= 4, eqs.join(' | '));
  eqs.forEach((e) => assert.ok(balanced(e), e));
  assert.ok(balanced('2CH₃OH + 2K → 2CH₃OK + H₂') && text.includes('2CH₃OH + 2K → 2CH₃OK + H₂'));
  assert.ok(balanced('C₂H₄ + H₂O → C₂H₅OH'));
  assert.equal(balanced('C₂H₅OH + 2O₂ → 2CO₂ + 3H₂O'), false);   // negative
  assert.equal(balanced('C₂H₅OH + Na → C₂H₅ONa + H₂'), false);
  /* the two-line sodium equation of the picture, and starch: n(C₆H₁₀O₅) + nH₂O → nC₆H₁₂O₆ */
  const na = H.svgWords(chain[5].svg, 'vi');
  assert.ok(na.includes('2C₂H₅OH + 2Na →') && na.includes('2C₂H₅ONa + H₂') && balanced('2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂'));
  assert.ok(H.svgWords(chain[6].svg, 'vi').includes('(C₆H₁₀O₅)n + nH₂O → nC₆H₁₂O₆') && balanced('C₆H₁₀O₅ + H₂O → C₆H₁₂O₆'));
  assert.deepEqual(atoms('CH₃–CH₂–OH'), atoms('C₂H₆O'));
});

test('numeric answers and the numbers in the options, recomputed from the prompts', () => {
  const p2 = H.numbersIn(Q['c9et-p2'].prompt.vi);
  assert.deepEqual(p2, [75, 80, 200, 20]);
  assert.equal(Q['c9et-p2'].answer, p2[0] * p2[1] / 100 / p2[2] * 100);
  assert.equal(Q['c9et-p2'].answer, model.degree(p2[0] * p2[1] / 100, p2[2]));
  const M = 2 * 12 + 6 * 1 + 16;
  assert.equal(M, 46);
  assert.match(Q['c9et-p5'].prompt.vi, /184 g.*M = 46 g\/mol/);
  assert.equal(Q['c9et-p5'].answer, 184 / M / 2);
  const p1 = Q['c9et-p1'];
  assert.match(p1.prompt.vi, /500 mL, 70% vol/);
  assert.equal(plainNum(H.right(p1, 'vi')), 500 * 70 / 100);
  assert.equal(plainNum(p1.options[1].text.vi), 500 - 70);
  /* a1: only one bottle is ethanol inside 60–85° */
  const fit = Q['c9et-a1'].options.filter((o) => /^Ethanol/.test(o.text.vi) && model.isAntiseptic(plainNum(o.text.vi)));
  assert.equal(fit.length, 1);
  assert.ok(fit[0].correct);
  ['c9et-p2', 'c9et-p5'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(!H.numbersIn(Q[id].wrongFeedback[l]).includes(Q[id].answer), id + ' feedback keeps the answer')));
});

test('learning part: limits, warning, two myths, safety of the mission', () => {
  const calls = blocks.filter((b) => b.type === 'callout');
  assert.equal(calls.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(calls.filter((b) => b.kind === 'warning').length, 1);
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  assert.equal(new Set(chain.map((c) => c.svg)).size, 9);
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(lesson.steps.hook.reveal[l]) <= 60));
  assert.match(lesson.steps.apply.mission.vi, /không mở, không đốt, không nếm/);
  assert.ok(!/SGK|Bài \d/.test(JSON.stringify(lesson)));
});

/* ---------- pictures ---------- */
const count = (svg, re) => (svg.match(re) || []).length;
test('figures: atoms, bars, squares and shares match the text', () => {
  const ring = (svg, s) => count(svg, new RegExp('class="atom ' + s + '"', 'g'));
  assert.deepEqual(['C', 'H', 'O'].map((s) => ring(chain[0].svg, s)), [2, 6, 1]);
  assert.equal(count(chain[0].svg, /class="bond"/g), 8);
  assert.deepEqual(['C', 'H', 'O'].map((s) => ring(chain[7].svg, s)), [4, 12, 2]);   // C2H4 + H2O, then C2H6O
  assert.equal(count(chain[7].svg, /class="bond"/g), 6 + 2 + 8);
  const bars = [...chain[1].svg.matchAll(/class="bar"[^>]* height="([\d.]+)"/g)].map((m) => +m[1]);
  assert.deepEqual(bars, [78.3, 100, 78.9, 100]);
  assert.equal(count(chain[2].svg, /class="eth"/g), 45);
  assert.equal(count(chain[2].svg, /class="(eth|rest)"/g), 100);
  assert.equal(count(chain[8].svg, /class="eth"/g), 1 + 2);
  assert.equal(count(chain[8].svg, /class="(eth|petrol)"/g), 40);
});
test('rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps);
  assert.ok(figs.length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ---------- widget ---------- */
test('widget model: textbook definition, cases and molecules', () => {
  assert.equal(model.degree(70, 100), 70);
  assert.equal(model.degree(60, 200), 30);
  assert.equal(model.degree(35, 50), 70);
  assert.equal(model.degree(0, 100), 0);
  assert.equal(model.isAntiseptic(70), true);
  assert.equal(model.isAntiseptic(40), false);
  model.MIX.slice(0, 5).forEach((c) => {
    assert.equal(plainNum(c.options[c.answer].vi), c.v * c.from / c.total, c.id);
    assert.ok(H.numbersIn(c.ask.vi).includes(c.v) && H.numbersIn(c.ask.vi).includes(c.total));
  });
  const last = model.MIX[5];
  assert.ok(last.v + last.water > last.total && last.v / last.total * 100 > 50 && Math.round(last.v / last.total * 100) === 52);
  model.SODIUM.forEach((c) => {
    const m = model.molecule(c.chain), a = atoms(c.name), n = { C: 0, H: 0, O: 0 }, bonds = m.atoms.map(() => 0);
    m.atoms.forEach((x) => n[x.s]++);
    m.bonds.forEach((b) => { bonds[b.a] += b.n; bonds[b.b] += b.n; });
    m.atoms.forEach((x, i) => assert.equal(bonds[i], { C: 4, H: 1, O: 2 }[x.s], c.name));
    assert.deepEqual([n.C, n.H, n.O], [a.C, a.H, a.O || 0], c.name);
    assert.equal(c.h, n.H);
    assert.equal(c.picks[c.answer], m.atoms.filter((x) => x.on).length, c.name);
  });
  [model.MIX, model.SODIUM].forEach((l) => assert.deepEqual([0, 1, 2].map((k) => l.filter((c) => c.answer === k).length), [2, 2, 2]));
});

const LIST = { mix: model.MIX, sodium: model.SODIUM };
function start(kind) { const w = H.mount(); w.press.call(null, { value: kind }); return w; }
function inGroup(w, role, v) { const b = w.role(role).all((e) => e.tag === 'button')[v]; b.dispatch('click'); return b; }
function guess(w, kind, i, pick) { inGroup(w, kind + '-case', i); inGroup(w, kind + '-pick', pick); w.role(kind + '-go').dispatch('click'); }
const wrong = (c) => (c.answer + 1) % 3;

test('widget: right first guesses finish each task, nothing is done or told before', () => {
  Object.keys(LIST).forEach((kind) => {
    const w = start(kind), need = model.NEED[kind], task = { mix: 'c9et-t1', sodium: 'c9et-t2' }[kind];
    assert.deepEqual(w.calls, []);
    LIST[kind].forEach((c, i) => {
      inGroup(w, kind + '-case', i);
      ['vi', 'en'].forEach((l) => assert.ok(!w.says(l).includes(c.why[l]), 'told early'));
      assert.doesNotMatch(w.svg(), /class="(solution|share|sodium|bubble)"/);
      w.role(kind + '-go').dispatch('click');            // no guess yet: nothing happens
      assert.ok(!w.says('vi').includes(c.why.vi));
      guess(w, kind, i, c.answer);
      assert.ok(w.says('vi').includes(c.why.vi) && w.says('en').includes(c.why.en));
      assert.equal(w.calls.includes(task), i + 1 >= need);
    });
    assert.deepEqual([...new Set(w.calls)], [task]);
  });
});
test('widget: wrong, blind and repeated guesses do not finish and never block', () => {
  Object.keys(LIST).forEach((kind) => {
    const L = LIST[kind], task = { mix: 'c9et-t1', sodium: 'c9et-t2' }[kind];
    const w = start(kind);
    for (let r = 0; r < 3; r++) L.forEach((c, i) => guess(w, kind, i, wrong(c)));
    assert.deepEqual(w.calls, []);
    L.forEach((c, i) => guess(w, kind, i, c.answer));     // all open again: still possible
    L.forEach((c, i) => guess(w, kind, i, c.answer));
    assert.ok(w.calls.includes(task), kind + ' not stuck');
    [0, 1, 2].forEach((k) => { const s = start(kind); for (let r = 0; r < 4; r++) L.forEach((_, i) => guess(s, kind, i, k)); assert.deepEqual(s.calls, [], kind + ' always option ' + k); });
    const every = H.mount(); every.buttons().forEach((b) => b.dispatch('click')); every.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(every.calls, []);
    const s = start(kind);                                 // a second guess on a missed case is not counted
    guess(s, kind, 0, wrong(L[0])); guess(s, kind, 0, L[0].answer);
    assert.equal(s.role(kind + '-case').all((e) => e.tag === 'button')[0].getAttribute('data-mark'), 'lock');
    guess(s, kind, 1, L[1].answer);
    assert.equal(s.role(kind + '-case').all((e) => e.tag === 'button')[0].getAttribute('data-mark'), '');
    guess(s, kind, 0, L[0].answer);
    assert.equal(s.role(kind + '-case').all((e) => e.tag === 'button')[0].getAttribute('data-mark'), 'ok');
  });
  /* always the same number of H atoms, wherever it stands */
  [0, 1].forEach((n) => { const w = start('sodium'); for (let r = 0; r < 4; r++) model.SODIUM.forEach((c, i) => guess(w, 'sodium', i, c.picks.indexOf(n))); assert.deepEqual(w.calls, [], 'always ' + n); });
});

const states = [];
Object.keys(LIST).forEach((kind) => LIST[kind].forEach((c, i) => {
  const w = start(kind);
  inGroup(w, kind + '-case', i); states.push([kind + c.id + ' before', w.svg(), { vi: w.says('vi'), en: w.says('en') }]);
  guess(w, kind, i, c.answer); states.push([kind + c.id + ' after', w.svg(), { vi: w.says('vi'), en: w.says('en') }]);
}));
test('widget pictures: rule 91, liquid to scale, replaced H atoms', () => {
  states.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  model.MIX.forEach((c) => {
    const after = states.find((s) => s[0] === 'mix' + c.id + ' after')[1], hgt = (k) => +after.match(new RegExp('class="' + k + '"[^>]* height="([\\d.]+)"'))[1];
    assert.ok(Math.abs(hgt('share') / hgt('water') - c.v * c.from / 100 / c.total) < 0.01, c.id);
  });
  model.SODIUM.forEach((c) => assert.equal(count(states.find((s) => s[0] === 'sodium' + c.id + ' after')[1], /class="sodium"/g), c.picks[c.answer]));
});
test('no answer is readable before its question', () => {
  H.checkSeenBefore(lesson, states.map((s) => s[2]), 'c9et-p6');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = Object.keys(LIST).map((g) => [g, Array.from(LIST[g], (c) => c.answer), 3, model.NEED[g]]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 1, 2, 0], 3) >= 3, 'negative: the old places can be beaten');
});
