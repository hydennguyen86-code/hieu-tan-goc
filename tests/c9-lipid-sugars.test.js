'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-lipid-sugars';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson);
const KL = load({ lessons: [ID] }).KL, model = KL.widgets['c9-lipid-sugars/sugar-test'].model;
const blocks = lesson.steps.why.blocks, chain = blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const count = (svg, re) => (svg.match(re) || []).length;

/* ---------- equations: atoms on both sides, brackets included ---------- */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
function atoms(formula) {
  const f = formula.replace(/[₀-₉]/g, (c) => SUB.indexOf(c)).replace(/[–=↑\s]/g, ''), stack = [{}];
  assert.match(f, /^(?:[A-Z][a-z]?\d*|\(|\)\d*)+$/, formula);
  for (const m of f.matchAll(/([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g)) {
    if (m[3]) { stack.push({}); continue; }
    const into = m[1] ? stack[stack.length - 1] : stack[stack.length - 2], add = m[1] ? { [m[1]]: 1 } : stack.pop(), k = Number(m[1] ? m[2] || 1 : m[4] || 1);
    Object.keys(add).forEach((x) => { into[x] = (into[x] || 0) + add[x] * k; });
  }
  assert.equal(stack.length, 1, formula);
  return stack[0];
}
function side(s) {
  const sum = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atoms(m[2]); Object.keys(a).forEach((k) => { sum[k] = (sum[k] || 0) + a[k] * Number(m[1] || 1); }); });
  return sum;
}
function balanced(eq) { const [l, r] = eq.split(/[→⇌]/); try { assert.deepEqual(side(l), side(r)); return true; } catch (e) { return false; } }
const F = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z][A-Za-z₀-₉]*\\)[₀-₉]*)+', EQ = new RegExp('(?<![+] |[\\w₀-₉()])' + F + '(?: \\+ ' + F + ')* [→⇌] ' + F + '(?: \\+ ' + F + ')*', 'g');

test('version, schema, places of the right options, balance', () => {
  assert.equal(lesson.version, 2);
  assert.deepEqual([...KL.validate.lesson(KL.lessons[ID])], []);
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'chk2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].map((k) => ['c9ls-' + k, 0])));
  H.checkBalance(lesson);
  assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(lesson.steps.hook.answer, 0);
  assert.equal(lesson.steps.review.cards.length, 6);
});

test('every written equation is balanced', () => {
  const text = JSON.stringify([lesson.steps, model.SUGAR, model.FAT]), eqs = [...new Set(text.match(EQ))];
  eqs.forEach((e) => assert.ok(balanced(e), e));
  ['C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆', '(C₁₇H₃₅COO)₃C₃H₅ + 3KOH → 3C₁₇H₃₅COOK + C₃H₅(OH)₃'].forEach((e) => assert.ok(eqs.includes(e), e + ' missing in ' + eqs.join(' | ')));
  /* R stands for any tail: tried with a real one */
  const real = (e) => e.replace(/R(?=COO)/g, 'C₁₅H₃₁'), generic = ['(RCOO)₃C₃H₅ + 3NaOH → 3RCOONa + C₃H₅(OH)₃', 'C₃H₅(OH)₃ + 3RCOOH ⇌ (RCOO)₃C₃H₅ + 3H₂O'];
  generic.forEach((e) => { assert.ok(text.includes(e), e); assert.ok(balanced(real(e)), e); });
  const card = lesson.steps.review.cards[2].back.vi.replace(' —t°→ ', ' → ').replace(/ \((?:xà phòng|glycerol)\)|\.$/g, '');
  assert.equal(card, generic[0]);
  assert.equal(balanced(real('(RCOO)₃C₃H₅ + NaOH → RCOONa + C₃H₅(OH)₃')), false);   // negative
  assert.equal(balanced('C₆H₁₂O₆ → C₂H₅OH + 2CO₂'), false);
  /* equations drawn on two lines */
  [[3, '(RCOO)₃C₃H₅ + 3NaOH →', '3RCOONa + C₃H₅(OH)₃'], [7, 'C₁₂H₂₂O₁₁ + H₂O →', 'C₆H₁₂O₆ + C₆H₁₂O₆'], [8, 'C₆H₁₂O₆ + Ag₂O →', 'C₆H₁₂O₇ + 2Ag'], [9, 'C₆H₁₂O₆ →', '2C₂H₅OH + 2CO₂']].forEach(([i, a, b]) => {
    assert.ok(H.svgWords(chain[i].svg, 'vi').includes(a + ' · ' + b) && balanced(real(a + ' ' + b)), a + b);
  });
});

test('answers recomputed: Ag, water, soap, carbohydrate formula, table', () => {
  const p4 = Q['c9ls-p4'], n = Number(p4.prompt.en.match(/If ([\d.]+) mol/)[1]), ag = Number(p4.prompt.vi.match(/(\d)Ag\./)[1]);
  assert.equal(n * ag, 1);
  assert.ok(H.right(p4, 'en').includes((n * ag).toFixed(1) + ' mol Ag'));
  assert.equal(H.numbersIn(H.right(Q['c9ls-p5'], 'vi'))[0], atoms('C₃H₅(OH)₃').O);
  assert.equal(count(Q['c9ls-p5'].figure.svg, />OH</g), 3);
  assert.equal(count(Q['c9ls-p5'].figure.svg, />HOOC</g), 3);
  /* chk1: pairs a and c have the right atoms, but in the fat COO belongs with C₁₇H₃₅, not with C₃H₅ */
  assert.deepEqual(Q['c9ls-chk1'].options.map((o) => { const [a, b] = o.text.vi.split(' và '); return balanced('(C₁₇H₃₅COO)₃C₃H₅ + 3KOH → 3' + a + ' + ' + b); }), [true, false, true, false]);
  assert.deepEqual(Q['c9ls-chk1'].options.map((o) => /C₁₇H₃₅COO/.test(o.text.vi)), [true, true, false, true]);
  /* p1: Cn(H2O)m means H = 2 O */
  const water = (f) => { const a = atoms(f); return !!a.O && a.H === 2 * a.O; };
  assert.deepEqual(Q['c9ls-p1'].options.map((o) => water(o.text.vi)), [true, false, false, false]);
  assert.ok(water('C₆H₁₂O₆') && water('C₁₂H₂₂O₁₁'));
  assert.deepEqual([atoms('C₆(H₂O)₆'), atoms('C₁₂(H₂O)₁₁')], [atoms('C₆H₁₂O₆'), atoms('C₁₂H₂₂O₁₁')]);
  /* a2: the best row has the least saturated fat and no trans fat */
  const w = H.svgWords(Q['c9ls-a2'].figure.svg, 'vi').split(' · ').slice(3), rows = [0, 1, 2, 3].map((i) => ({ id: w[3 * i], sat: parseInt(w[3 * i + 1], 10), trans: parseInt(w[3 * i + 2], 10) }));
  const best = rows.filter((r) => rows.every((o) => r.sat <= o.sat && r.trans <= o.trans));
  assert.deepEqual(best.map((r) => r.id), ['C']);
  assert.match(H.right(Q['c9ls-a2'], 'vi'), /^Loại C,/);
  assert.match(Q['c9ls-a2'].prompt.vi, /Giả sử/);
  rows.forEach((r) => assert.ok(Q['c9ls-a2'].figure.alt.vi.includes(r.id + ': ') && Q['c9ls-a2'].figure.alt.vi.includes(r.sat + ' g')));
});

test('learning part: limits, warnings, myths, safety, facts', () => {
  const calls = blocks.filter((b) => b.type === 'callout');
  assert.equal(calls.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(calls.filter((b) => b.kind === 'warning').length, 1);
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(lesson.steps.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(lesson.steps.hook.reveal[l])));
  const all = JSON.stringify(lesson.steps);
  assert.ok(!/SGK|textbook|Bài \d|Lesson \d|béo phì|obes|giảm cân|cân nặng/i.test(all));
  assert.match(calls[0].text.vi, /NaOH.*phòng thí nghiệm.*thầy cô/);
  assert.match(H.right(Q['c9ls-a1'], 'vi'), /Tắt bếp, đậy kín/);
  assert.match(Q['c9ls-a1'].explain.vi, /114/);
  /* only the first option about the fire is free of water, carrying and fanning */
  assert.deepEqual(Q['c9ls-a1'].options.map((o) => !/nước|quạt/.test(o.text.vi)), [true, false, false, false]);
  assert.equal(new Set(chain.map((c) => c.svg)).size, 12);
});

/* ---------- pictures ---------- */
test('figures: parts counted, bars to scale, rule 91', () => {
  assert.equal(count(chain[1].svg, /class="tail"/g), 3);
  assert.equal(count(chain[1].svg, />OOC</g), 3);
  assert.equal(count(chain[3].svg, />Na</g), 3);
  /* soap: every head outside the oil drop (r = 60), every tail starts inside */
  const wash = chain[4].svg, far = (x, y) => Math.hypot(x - 120, y - 100);
  const heads = [...wash.matchAll(/class="head" cx="([\d.]+)" cy="([\d.]+)"/g)], tails = [...wash.matchAll(/class="tail" x1="([\d.]+)" y1="([\d.]+)"/g)];
  assert.equal(heads.length, 12); assert.equal(tails.length, 12);
  heads.forEach((m) => assert.ok(far(+m[1], +m[2]) > 60)); tails.forEach((m) => assert.ok(far(+m[1], +m[2]) < 60));
  const [fat, sugar] = [...chain[5].svg.matchAll(/class="bar"[^>]* width="(\d+)"/g)].map((m) => +m[1]);
  assert.equal(fat / sugar, 9 / 4);
  /* sucrose splits into as many glucose as fructose; nothing is lost */
  [[7, 2], [10, 4]].forEach(([i, n]) => { assert.equal(count(chain[i].svg, /class="glu"/g), n); assert.equal(count(chain[i].svg, /class="fru"/g), n); });
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps);
  assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ---------- widget ---------- */
const LIST = { sugar: model.SUGAR, fat: model.FAT }, TASK = { sugar: 'c9ls-t1', fat: 'c9ls-t2' };
test('widget model: reactions of the two sugars', () => {
  [['glucose', 'agno3-nh3', true], ['saccharose', 'agno3-nh3', false], ['glucose', 'yeast', true], ['saccharose', 'yeast', true], ['saccharose', 'acid-h2o', true], ['glucose', 'acid-h2o', false]].forEach(([s, r, ok]) => {
    const t = model.test(s, r); assert.equal(t.reacts, ok, s + r); if (t.eq) assert.ok(balanced(t.eq), t.eq);
    const c = model.SUGAR.find((x) => x.sugar === s && x.reagent === r);
    assert.equal(!/^(same|one)$/.test(c.look), ok, c.id);
  });
  assert.match(model.SUGAR[3].why.vi, /nấm men cắt saccharose/);
  Object.values(LIST).forEach((l) => l.forEach((c) => ['vi', 'en'].forEach((g) => assert.equal(new Set(c.options.map((o) => o[g])).size, 3))));
});
function start(kind) { const w = H.mount(); w.press({ value: kind }); return w; }
const btns = (w, role) => w.role(role).all((e) => e.tag === 'button');
function guess(w, kind, i, pick) { btns(w, kind + '-case')[i].dispatch('click'); btns(w, kind + '-pick')[pick].dispatch('click'); w.role(kind + '-go').dispatch('click'); }
const wrong = (c) => (c.answer + 1) % 3, mark = (w, kind, i) => btns(w, kind + '-case')[i].getAttribute('data-mark');

test('widget: right first guesses finish each task, nothing is done or told before', () => {
  Object.keys(LIST).forEach((kind) => {
    const w = start(kind);
    assert.deepEqual(w.calls, []);
    LIST[kind].forEach((c, i) => {
      btns(w, kind + '-case')[i].dispatch('click');
      const before = w.svg();
      assert.doesNotMatch(before, /class="(after|bubble|foam|glu|fru)"/);
      assert.ok(before.includes('>?<'));
      w.role(kind + '-go').dispatch('click');            // no guess yet: nothing happens
      ['vi', 'en'].forEach((l) => assert.ok(!w.says(l).includes(c.why[l]), 'told early'));
      guess(w, kind, i, c.answer);
      assert.ok(w.says('vi').includes(c.why.vi) && w.says('en').includes(c.why.en));
      assert.ok(!w.svg().includes('>?<'));
      assert.equal(w.calls.includes(TASK[kind]), i + 1 >= model.NEED[kind]);
    });
    assert.deepEqual([...new Set(w.calls)], [TASK[kind]]);
  });
});
test('widget: wrong, blind and repeated guesses do not finish and never block', () => {
  Object.keys(LIST).forEach((kind) => {
    const L = LIST[kind], w = start(kind);
    for (let r = 0; r < 3; r++) L.forEach((c, i) => guess(w, kind, i, wrong(c)));
    assert.deepEqual(w.calls, []);
    L.forEach((c, i) => guess(w, kind, i, c.answer));
    assert.ok(w.calls.includes(TASK[kind]), kind + ' not stuck');
    [0, 1, 2].forEach((k) => { const s = start(kind); for (let r = 0; r < 4; r++) L.forEach((_, i) => guess(s, kind, i, k)); assert.deepEqual(s.calls, [], kind + ' always ' + k); });
    const every = H.mount(); for (let r = 0; r < 2; r++) every.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(every.calls, []);
    const s = start(kind);
    guess(s, kind, 0, wrong(L[0])); guess(s, kind, 0, L[0].answer); assert.equal(mark(s, kind, 0), 'lock');
    guess(s, kind, 1, L[1].answer); assert.equal(mark(s, kind, 0), '');
    guess(s, kind, 0, L[0].answer); assert.equal(mark(s, kind, 0), 'ok');
    /* the rest all missed: they open again, the right ones stay right */
    const t = start(kind); guess(t, kind, 0, L[0].answer); L.slice(1).forEach((c, i) => guess(t, kind, i + 1, wrong(c)));
    assert.deepEqual(Array.from(L, (_, i) => mark(t, kind, i)), ['ok', '', '', '', '', '']);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'sugar', 0, wrong(model.SUGAR[0])); assert.notEqual(mark(x, 'sugar', 0), 'lock');   // negative
});
test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const seqs = Object.keys(LIST).map((g) => Array.from(LIST[g], (c) => c.answer));
  assert.notDeepEqual(seqs[0], seqs[1]);
  Object.keys(LIST).forEach((g, i) => assert.ok(most(seqs[i], 3) < model.NEED[g], g + ' ' + seqs[i].join('')));
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

const states = [];
Object.keys(LIST).forEach((kind) => LIST[kind].forEach((c, i) => {
  const w = start(kind), snap = (n) => states.push([kind + ' ' + c.id + n, w.svg(), { vi: w.says('vi'), en: w.says('en') }]);
  btns(w, kind + '-case')[i].dispatch('click'); snap(' before');
  guess(w, kind, i, c.answer); snap(' after');
}));
test('widget pictures: rule 91, each result drawn as it is told', () => {
  states.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const after = (id) => states.find((s) => s[0].endsWith(' ' + id + ' after'))[1];
  model.SUGAR.forEach((c) => {
    assert.equal(/class="bubble"/.test(after(c.id)), /CO₂/.test(c.options[c.answer].vi), c.id);
    assert.equal(/class="fru"/.test(after(c.id)), /fructose/.test(c.options[c.answer].vi), c.id);
  });
  model.FAT.forEach((c) => assert.equal(/class="foam"/.test(after(c.id)), c.id === 'f3', c.id));
});
test('no answer is readable before its question', () => {
  H.checkSeenBefore(lesson, states.map((s) => s[2]), 'c9ls-p2');
});
