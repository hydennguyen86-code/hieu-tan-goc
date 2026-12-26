/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the c8-reactions lesson.
 * Then the learning part, the four guessing games and the free bench played with real presses, every picture measured (tests/lesson-rules.js). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { load, ROOT, isPhoto } = require('./helpers');

const ID = 'c8-reactions';
const H = require('./lesson-rules')(ID);

const { KL } = load({ lessons: ['c8-reactions'] });
const m = KL.widgets['c8-reactions/change-lab'].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' '));
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
/* objects made inside the vm context are from another realm: compare them as plain JSON */
const plain = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);

/* ---- reading figures: every atom is <circle class="atom atom-X" cx=".." ...> ---- */
const attr = (tag, k) => { const r = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return r ? r[1] : null; };
function atoms(svg) {
  return (svg.match(/<circle\b[^>]*class="atom atom-[A-Za-z]+"[^>]*>/g) || []).map((t) => ({
    el: attr(t, 'class').replace('atom atom-', ''), x: +attr(t, 'cx'), y: +attr(t, 'cy')
  }));
}
function count(svg, from, to) {
  const out = {};
  atoms(svg).filter((a) => (from == null || a.x >= from) && (to == null || a.x < to)).forEach((a) => { out[a.el] = (out[a.el] || 0) + 1; });
  return out;
}
const left = (svg) => count(svg, null, 200);
const right = (svg) => count(svg, 200, null);
const all = (svg) => count(svg);

/* ================= 1. the pure model ================= */
test('countAtoms: string, subscripts, arrays of formulas, [n, formula] pairs and {formula, n} objects', () => {
  same(m.countAtoms('2H2 + O2'), { H: 4, O: 2 });
  same(m.countAtoms('2H₂ + O₂'), { H: 4, O: 2 });
  same(m.countAtoms('2H2O'), { H: 4, O: 2 });
  same(m.countAtoms('H₂O'), { H: 2, O: 1 });
  same(m.countAtoms('CH4 + 2O2'), { C: 1, H: 4, O: 4 });
  same(m.countAtoms('CO2 + 2H2O'), { C: 1, H: 4, O: 4 });
  same(m.countAtoms('H2 + Cl2'), { H: 2, Cl: 2 });
  same(m.countAtoms('2HCl'), { H: 2, Cl: 2 });
  same(m.countAtoms(['H2', 'H2', 'O2']), { H: 4, O: 2 });
  same(m.countAtoms([[2, 'H2'], [1, 'O2']]), { H: 4, O: 2 });
  same(m.countAtoms([{ formula: 'H2', n: 2 }, { formula: 'O2', n: 1 }]), { H: 4, O: 2 });
  same(m.countAtoms([{ formula: 'H2O' }]), { H: 2, O: 1 });
  same(m.countAtoms([]), {});
  same(m.countAtoms('C'), { C: 1 });
});

test('countAtoms: a coefficient multiplies the whole molecule, a subscript only the symbol before it', () => {
  same(m.countAtoms('3H2O'), { H: 6, O: 3 });
  same(m.countAtoms('2CO2'), { C: 2, O: 4 });
  same(m.countAtoms('H2 + H2'), { H: 4 });
  const total = (o) => Object.keys(o).reduce((s, k) => s + o[k], 0);
  assert.equal(total(m.countAtoms('2H2O')), 6);
});

test('countAtoms: a nonsense formula throws instead of guessing', () => {
  assert.throws(() => m.countAtoms('h2o'));
  assert.throws(() => m.countAtoms('H2O?'));
});

test('isChemical: chemical, physical, null for both kinds and anything unknown (prototype keys too)', () => {
  ['burn-paper', 'iron-rust', 'vinegar-soda', 'dough'].forEach((id) => assert.equal(m.isChemical(id), true, id));
  ['ice-melt', 'salt-dissolve', 'boil-water', 'fry', 'glass-air', 'pump'].forEach((id) => assert.equal(m.isChemical(id), false, id));
  ['candle', 'toast', 'nope', '', undefined, 'constructor', 'toString', '__proto__'].forEach((id) => assert.equal(m.isChemical(id), null, String(id)));
});

test('four reactions: balanced, both sides count correctly and are equal', () => {
  const want = {
    water: { L: { H: 4, O: 2 }, R: { H: 4, O: 2 } },
    hcl: { L: { H: 2, Cl: 2 }, R: { H: 2, Cl: 2 } },
    carbon: { L: { C: 1, O: 2 }, R: { C: 1, O: 2 } },
    methane: { L: { C: 1, H: 4, O: 4 }, R: { C: 1, H: 4, O: 4 } }
  };
  same(m.REACTIONS.map((r) => r.id).sort(), Object.keys(want).sort());
  m.REACTIONS.forEach((r) => {
    assert.equal(m.balanced(r.id), true, r.id);
    same(m.countAtoms(r.reactants), want[r.id].L, r.id + ' left');
    same(m.countAtoms(r.products), want[r.id].R, r.id + ' right');
    same(m.countAtoms(r.reactants), m.countAtoms(r.products), r.id);
    assert.ok(r.words.vi && r.words.en);
  });
  assert.equal(m.equation('water'), '2H₂ + O₂ → 2H₂O');
  assert.equal(m.equation('hcl'), 'H₂ + Cl₂ → 2HCl');
  assert.equal(m.equation('carbon'), 'C + O₂ → CO₂');
  assert.equal(m.equation('methane'), 'CH₄ + 2O₂ → CO₂ + 2H₂O');
});

test('sameAtoms detects an unbalanced pair', () => {
  assert.equal(m.sameAtoms(m.countAtoms('H2 + O2'), m.countAtoms('H2O')), false);
  assert.equal(m.sameAtoms(m.countAtoms('2H2 + O2'), m.countAtoms('2H2O')), true);
});

/* ---- build / break state machine ---- */
function deepFreeze(o) { if (o && typeof o === 'object' && !Object.isFrozen(o)) { Object.freeze(o); Object.keys(o).forEach((k) => deepFreeze(o[k])); } return o; }
/* small seeded generator so a failure can be replayed */
function rng(seed) { let s = seed >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; }
const FORMULAS = ['H2', 'O2', 'Cl2', 'HCl', 'C', 'H2O', 'CO2', 'CH4'];

test('create: slots are the expanded reactants, nothing free, nothing made, total = start', () => {
  same(m.create('water').slots, ['H2', 'H2', 'O2']);
  same(m.create('methane').slots, ['CH4', 'O2', 'O2']);
  same(m.create('hcl').slots, ['H2', 'Cl2']);
  same(m.create('carbon').slots, ['C', 'O2']);
  m.REACTIONS.forEach((r) => {
    const st = m.create(r.id);
    same(st.free, {}); same(st.made, []);
    same(m.total(st), m.start(st)); same(m.start(st), m.countAtoms(r.reactants));
    assert.equal(m.isDone(st), false);
    same(m.todo(st), r.products.reduce((a, t) => a.concat(Array(t[0]).fill(t[1])), []));
  });
});

test('atoms are conserved after every step of a seeded random walk (200 steps per reaction)', () => {
  m.REACTIONS.forEach((r, ri) => {
    const rand = rng(1234 + ri * 7919);
    let st = m.create(r.id);
    const target = plain(m.start(st));
    for (let i = 0; i < 200; i++) {
      const pick = rand();
      const before = JSON.stringify(st);
      deepFreeze(st); // any mutation of the input would now throw (modules run in strict mode)
      if (pick < 0.4) st = m.breakOne(st, Math.floor(rand() * (st.slots.length + 1)) - (rand() < 0.1 ? 1 : 0)); // includes out-of-range slots
      else st = m.build(st, FORMULAS[Math.floor(rand() * FORMULAS.length)]);
      assert.equal(JSON.stringify(plain(m.total(st))), JSON.stringify(plain(m.total(st))));
      same(m.total(st), target, r.id + ' step ' + i);
      Object.keys(st.free).forEach((k) => assert.ok(st.free[k] >= 0, r.id + ' free ' + k + ' >= 0 at step ' + i));
      assert.ok(m.freeCount(st) >= 0);
      assert.ok(before.length > 0);
    }
  });
});

test('random walk with a guided bias still ends done or stuck without losing an atom', () => {
  m.REACTIONS.forEach((r, ri) => {
    const rand = rng(99 + ri);
    let st = m.create(r.id);
    for (let i = 0; i < 200; i++) {
      const todo = m.todo(st);
      if (rand() < 0.5 && st.slots.some(Boolean)) st = m.breakOne(st, st.slots.findIndex(Boolean));
      else if (todo.length) st = m.build(st, todo[Math.floor(rand() * todo.length)]);
      same(m.total(st), m.start(st), r.id + ' step ' + i);
    }
    assert.equal(m.isDone(st), true, r.id + ' breaking everything then building the todo list finishes');
  });
});

test('solve(id): reaches isDone, products are exactly the right molecules, atoms conserved at every step', () => {
  m.REACTIONS.forEach((r) => {
    const { steps: acts, state } = m.solve(r.id);
    assert.equal(m.isDone(state), true, r.id);
    same(m.todo(state), []); assert.equal(m.freeCount(state), 0);
    same(m.total(state), m.start(m.create(r.id)));
    same(m.total(state), m.countAtoms(r.products));
    same(state.made.slice().sort(), r.products.reduce((a, t) => a.concat(Array(t[0]).fill(t[1])), []).sort());
    assert.ok(state.slots.every((s) => !s));
    // replay the action list step by step
    let st = m.create(r.id);
    acts.forEach((a, i) => {
      st = a.act === 'break' ? m.breakOne(st, a.i) : m.build(st, a.formula);
      same(m.total(st), m.start(st), r.id + ' replay ' + i);
    });
    assert.equal(m.isDone(st), true, r.id + ' replay');
    assert.equal(acts.filter((a) => a.act === 'break').length, m.create(r.id).slots.length);
  });
});

test('functions do not mutate the input state', () => {
  m.REACTIONS.forEach((r) => {
    const st = deepFreeze(m.create(r.id));
    const snap = JSON.stringify(st);
    const broken = m.breakOne(st, 0);
    assert.equal(JSON.stringify(st), snap, 'breakOne ' + r.id);
    assert.notEqual(broken, st);
    let s2 = deepFreeze(m.create(r.id));
    s2.slots.forEach((_, i) => { s2 = deepFreeze(m.breakOne(s2, i)); });
    const snap2 = JSON.stringify(s2);
    m.todo(s2); m.canBuild(s2, r.products[0][1]); m.total(s2); m.start(s2); m.isDone(s2); m.freeCount(s2);
    const built = m.build(s2, r.products[0][1]);
    assert.equal(JSON.stringify(s2), snap2, 'build ' + r.id);
    assert.notEqual(built, s2);
  });
});

test('breakOne frees the atoms of that molecule; breaking an already broken slot changes nothing', () => {
  let st = m.create('water');
  st = m.breakOne(st, 0);
  same(st.free, { H: 2 }); assert.equal(st.slots[0], null); same(m.total(st), { H: 4, O: 2 });
  const again = m.breakOne(st, 0);
  same(again, st);
  st = m.breakOne(m.breakOne(st, 1), 2);
  same(st.free, { H: 4, O: 2 });
});

test('canBuild / build: explains why a molecule cannot be built yet, and builds when the atoms are free', () => {
  let st = m.create('water');
  same(m.canBuild(st, 'H2O'), { ok: false, reason: 'missing', missing: { H: 2, O: 1 } });
  same(m.canBuild(st, 'CO2'), { ok: false, reason: 'notNeeded' });
  same(m.canBuild(st, 'H2'), { ok: false, reason: 'notNeeded' }, 'reactants are not products');
  assert.equal(m.build(st, 'H2O'), st, 'cannot build: same state back');
  st = m.breakOne(st, 2); // O2 apart: 2 O free, no H
  same(m.canBuild(st, 'H2O').missing, { H: 2 });
  st = m.breakOne(st, 0);
  assert.equal(m.canBuild(st, 'H2O').ok, true);
  st = m.build(st, 'H2O');
  same(st.made, ['H2O']); same(st.free, { H: 0, O: 1 }.H === 0 ? { H: 0, O: 1 } : {});
  same(m.total(st), { H: 4, O: 2 });
  same(m.todo(st), ['H2O']);
  st = m.breakOne(st, 1);
  st = m.build(st, 'H2O');
  assert.equal(m.canBuild(st, 'H2O').reason, 'notNeeded', 'both waters are made: no third one');
  assert.equal(m.isDone(st), true);
});

test('isDone is false until every reactant is taken apart, no atom is free and every product is made', () => {
  let st = m.create('carbon');
  assert.equal(m.isDone(st), false);
  st = m.breakOne(st, 0); assert.equal(m.isDone(st), false);
  st = m.breakOne(st, 1); assert.equal(m.isDone(st), false);
  st = m.build(st, 'CO2'); assert.equal(m.isDone(st), true);
  same(m.total(st), { C: 1, O: 2 });
});

test('atomsText: fixed element order, same style as the pictures', () => {
  assert.equal(m.atomsText({ H: 4, O: 2 }), '4 H · 2 O');
  assert.equal(m.atomsText({ O: 4, H: 4, C: 1 }), '1 C · 4 H · 4 O');
  assert.equal(m.atomsText({ Cl: 2, H: 2 }), '2 H · 2 Cl');
  assert.equal(m.atomsText({}), '');
  assert.equal(m.pretty('2H2O'), '2H₂O');
});

/* ================= 2. the drawings ================= */
test('draw kit: every atom is a circle with class "atom atom-X"; molecules have the right atoms', () => {
  const D = m.draw;
  same(all(D.mol('H2O', 100, 100)), { H: 2, O: 1 });
  same(all(D.mol('CO2', 100, 100)), { C: 1, O: 2 });
  same(all(D.mol('CH4', 100, 100)), { C: 1, H: 4 });
  same(all(D.mol('HCl', 100, 100)), { H: 1, Cl: 1 });
  same(all(D.mol('H2', 100, 100)), { H: 2 });
  same(all(D.mol('O2', 100, 100)), { O: 2 });
  same(all(D.mol('Cl2', 100, 100)), { Cl: 2 });
  same(all(D.mol('C', 100, 100)), { C: 1 });
  assert.throws(() => D.mol('XYZ', 0, 0));
  // drawn atoms agree with the model's own formula parser for every formula in every reaction
  m.REACTIONS.forEach((r) => r.reactants.concat(r.products).forEach((t) => same(all(D.mol(t[1], 100, 100)), m.parse(t[1]), t[1])));
});

test('why, chain 1, picture 1 (ice melting): 8 H2O = 16 H and 8 O, four molecules each side', () => {
  const svg = chains[0].items[0].svg;
  same(all(svg), { H: 16, O: 8 });
  same(left(svg), { H: 8, O: 4 });
  same(right(svg), { H: 8, O: 4 });
});

test('why, chain 2: atoms apart, joined and counted: always 4 H + 2 O', () => {
  const items = chains[1].items; assert.equal(items.length, 4);
  same(all(items[1].svg), m.countAtoms('2H2 + O2')); same(all(items[2].svg), m.countAtoms('2H2O'));
  same(left(items[3].svg), { H: 4, O: 2 }); same(right(items[3].svg), { H: 4, O: 2 });
});

test('summary figure: the equation in the map has 4 H + 2 O on each side (map 400 wide, equation in the lower left)', () => {
  const svg = steps.summary.figure.svg;
  // the equation is drawn small in the lower-left corner: reactants at x < 100, products at x > 100
  const eq = atoms(svg).filter((a) => a.y > 300);
  assert.ok(eq.length > 0, 'the map has an equation row');
  const side = (f) => eq.filter(f).reduce((o, a) => { o[a.el] = (o[a.el] || 0) + 1; return o; }, {});
  same(side((a) => a.x < 100), { H: 4, O: 2 }, 'map left');
  same(side((a) => a.x >= 100), { H: 4, O: 2 }, 'map right');
  same(all(svg), { H: 8, O: 4 }, 'no other atoms in the map');
});

test('summary key point with the equation: 4 H + 2 O on each side', () => {
  const kp = steps.summary.keyPoints.find((k) => atoms(k.svg).length);
  same(left(kp.svg), { H: 4, O: 2 }); same(right(kp.svg), { H: 4, O: 2 });
  assert.equal(steps.summary.keyPoints.filter((k) => atoms(k.svg).length).length, 1, 'only one key point has atoms');
});

test('apply figure (methane burning): each side has 1 C, 4 H, 4 O', () => {
  const svg = steps.apply.figure.svg;
  same(left(svg), { C: 1, H: 4, O: 4 });
  same(right(svg), { C: 1, H: 4, O: 4 });
  same(left(svg), m.countAtoms('CH4 + 2O2')); same(right(svg), m.countAtoms('CO2 + 2H2O'));
});

test('every figure in the lesson is an svg with an alt text in both languages', () => {
  const figs = [];
  [steps.hook, steps.summary, steps.apply].forEach((s) => s.figure && figs.push(s.figure));
  chains.forEach((c) => c.items.forEach((i) => figs.push(i)));
  steps.summary.keyPoints.forEach((k) => figs.push(k));
  figs.forEach((f, i) => {
    assert.ok(/^<svg\b[^>]*viewBox="0 0 \d+ \d+"/.test(f.svg), 'figure ' + i);
    assert.ok(/<\/svg>$/.test(f.svg), 'figure ' + i + ' closed');
    assert.ok(f.alt && f.alt.vi && f.alt.en, 'alt ' + i);
  });
});

/* ================= 3. answers ================= */
function allMcqs() {
  const list = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => list.push(b.question));
  steps.practice.questions.concat(steps.apply.questions).forEach((q) => list.push(q));
  return list.filter((q) => q.type === 'mcq');
}

test('every mcq: one correct option, every wrong option has feedback, bilingual text everywhere', () => {
  const qs = allMcqs();
  assert.ok(qs.length >= 8, 'found ' + qs.length + ' mcq');
  const ids = ['c-dry', 'c-methane', 'c-baking', 'p-ash-error', 'p-excess', 'p-bubbles', 'a-methane', 'a-rust', 'a-kiln', 'a-egg-lard'];
  ids.forEach((id) => assert.ok(qs.some((q) => q.id === id), 'mcq ' + id + ' exists'));
  qs.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' exactly one correct');
    assert.ok(q.options.length >= 3, q.id);
    assert.ok(q.prompt.vi && q.prompt.en, q.id + ' prompt');
    assert.ok(q.explain && q.explain.vi && q.explain.en, q.id + ' explain');
    q.options.forEach((o, i) => {
      assert.ok(o.text.vi && o.text.en, q.id + ' option ' + i + ' text');
      if (!o.correct) assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option ' + i + ' needs feedback');
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, q.options.length, q.id + ' options differ');
  });
});

test('hook question: answer index points at a real option (the brown sugar in the pan)', () => {
  const h = steps.hook;
  assert.equal(h.options.length, 4);
  assert.ok(Number.isInteger(h.answer) && h.answer >= 0 && h.answer < h.options.length);
  assert.equal(h.answer, 2);
  h.options.forEach((o) => assert.ok(o.text.vi && o.text.en));
  assert.ok(h.reveal.vi && h.reveal.en);
});

test('p-count: answer 6 = H atoms of 3 H2 = H atoms of 2 NH3; the listed errors are real mistakes', () => {
  const q = practiceOf('p-count');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 6); assert.equal(q.tolerance, 0);
  assert.equal(q.answer, m.countAtoms('N2 + 3H2').H); assert.equal(q.answer, m.countAtoms('2NH3').H);
  assert.equal(m.sameAtoms(m.countAtoms('N2 + 3H2'), m.countAtoms('2NH3')), true, 'nothing is left over');
  assert.ok(q.prompt.en.includes('1 N₂ molecule') && q.prompt.en.includes('3 H₂ molecules') && q.explain.en.includes('N₂ + 3H₂ → 2NH₃'));
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  same(q.commonErrors.map((e) => e.value).sort(), [2, 3, 8]);
  assert.equal(m.countAtoms('H2').H, 2); const all8 = m.countAtoms('2NH3'); assert.equal(all8.H + all8.N, 8);
  q.commonErrors.concat({ feedback: q.wrongFeedback }).forEach((e) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(e.feedback[l], /6/, 'a hint must not give the answer')));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('c-methane (propane): the right side of C3H8 + 5O2 -> 3CO2 + 4H2O has 10 O atoms; the wrong options match typical mistakes', () => {
  const q = checkOf('c-methane');
  const right10 = m.countAtoms('3CO2 + 4H2O').O;
  assert.equal(right10, 10); same(m.countAtoms('C3H8 + 5O2'), m.countAtoms('3CO2 + 4H2O'));
  assert.ok(q.prompt.en.includes('C₃H₈ + 5O₂ → 3CO₂ + 4H₂O') && q.prompt.vi.includes('C₃H₈ + 5O₂ → 3CO₂ + 4H₂O'));
  assert.equal(m.countAtoms('3CO2').O, 6); assert.equal(m.countAtoms('4H2O').O, 4);
  const correct = q.options.filter((o) => o.correct)[0];
  assert.ok(/^10\b/.test(correct.text.en) && /^10\b/.test(correct.text.vi), 'the correct option starts with 10');
  const claimed = q.options.filter((o) => !o.correct).map((o) => +o.text.en.match(/^\d+/)[0]).sort();
  same(claimed, [5, 7]);
  assert.equal(m.countAtoms('3CO2 + H2O').O, 7, '7 is what you get when the coefficient 4 is forgotten');
  assert.ok(!m.REACTIONS.some((r) => m.countAtoms(r.products).O === right10), 'the atom counter of the lab never shows this result');
});

test('a-methane: burning H2S in O2 can only give S, H and O; exactly one option has just these elements', () => {
  const q = applyOf('a-methane');
  same(m.countAtoms('2H2S + 3O2'), m.countAtoms('2SO2 + 2H2O'));
  assert.ok(q.explain.en.includes('2H₂S + 3O₂ → 2SO₂ + 2H₂O') && /toxic/.test(q.explain.en) && /độc/.test(q.explain.vi));
  const has = Object.keys(m.countAtoms('H2S + O2')).sort();
  same(has, ['H', 'O', 'S']);
  ['vi', 'en'].forEach((l) => {
    const sets = q.options.map((o) => { const f = plain(o.text[l]).match(/[A-Z][A-Z₀-₉]*[₀-₉][A-Z₀-₉]*/g); return Object.keys(m.countAtoms(f.map((x) => ({ formula: x })))).sort().join(); });
    same(sets.map((s) => s === has.join()), q.options.map((o) => !!o.correct), sets.join(' | '));
  });
  /* the picture: one H2S (bent) and one O2 on the left, only a question mark on the right */
  same(left(q.figure.svg), m.countAtoms('H2S + O2')); same(right(q.figure.svg), {});
  const a = atoms(q.figure.svg), s = a.find((x) => x.el === 'S'), h = a.filter((x) => x.el === 'H');
  assert.ok(h.every((x) => x.y > s.y + 10) && h[0].x < s.x && h[1].x > s.x);
  assert.match(q.figure.svg, />\?</); assert.doesNotMatch(q.figure.svg + q.figure.alt.vi + q.figure.alt.en, /SO₂|CO₂|H₂O/);
});

test('p-excess: 3 H2 + 1 O2 gives 2 H2O and 1 H2 left over, and atoms are conserved', () => {
  const q = practiceOf('p-excess');
  // 1 O2 = 2 O atoms = 2 water molecules, using 2 of the 3 H2; one H2 remains
  const have = m.countAtoms('3H2 + O2');
  const made = m.countAtoms('2H2O'), rest = m.countAtoms('H2');
  same(have, { H: 6, O: 2 });
  assert.equal(made.O, have.O, 'all the O is used');
  same({ H: made.H + rest.H, O: made.O + (rest.O || 0) }, have, 'made + leftover = what we started with');
  const maxWater = Math.min(have.O, have.H / 2);
  assert.equal(maxWater, 2);
  const ok = q.options.find((o) => o.correct);
  assert.ok(/^2 /.test(ok.text.en) && /H₂O/.test(ok.text.en) && /1 H₂ molecule left over/.test(ok.text.en), ok.text.en);
  assert.ok(/^2 /.test(ok.text.vi) && /H₂O/.test(ok.text.vi) && /1 /.test(ok.text.vi));
  // the "3 H2O" distractor would need 3 O atoms
  const three = q.options.find((o) => /^3 H₂O/.test(o.text.en));
  assert.ok(three && !three.correct);
  assert.equal(m.countAtoms('3H2O').O, 3); assert.ok(m.countAtoms('3H2O').O > have.O);
  assert.equal(q.options.filter((o) => !o.correct).every((o) => o.feedback.vi && o.feedback.en), true);
  // the model refuses to build a third water from 3 H2 + O2: only 2 are possible
  let st = m.create('water'); st = m.breakOne(st, 0); st = m.breakOne(st, 1); st = m.breakOne(st, 2);
  st = m.build(st, 'H2O'); st = m.build(st, 'H2O');
  assert.equal(m.canBuild(st, 'H2O').ok, false);
});

test('p-sort: classification items agree with the physical / chemical rule used by the widget', () => {
  const q = practiceOf('p-sort');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['phys', 'chem']);
  assert.ok(q.items.length >= 6);
  assert.ok(q.items.filter((i) => i.bucket === 'phys').length >= 2 && q.items.filter((i) => i.bucket === 'chem').length >= 2);
  q.items.forEach((i) => { assert.ok(['phys', 'chem'].includes(i.bucket)); assert.ok(i.text.vi && i.text.en && i.feedback.vi && i.feedback.en); });
  // spot checks that need no Vietnamese: the English wording of items we know the answer to
  const bucketOf = (re) => q.items.find((i) => re.test(i.text.en)).bucket;
  assert.equal(bucketOf(/Burning charcoal/), 'chem');
  assert.equal(bucketOf(/Bending an iron bar/), 'phys');
  assert.equal(bucketOf(/Copper is melted/), 'phys');
  assert.equal(bucketOf(/Grinding dried peppercorns/), 'phys');
  assert.equal(bucketOf(/yoghurt/), 'chem');
  assert.equal(bucketOf(/goes off/), 'chem');
  // and the same rule gives the same answer in the widget for the matching cards
  assert.equal(m.isChemical('salt-dissolve'), false); assert.equal(m.isChemical('burn-paper'), true);
});

test('c-dry, p-bubbles and a-egg-lard agree with isChemical', () => {
    const dry = checkOf('c-dry'), d = dry.options.find((o) => o.correct);
  assert.match(d.text.en, /condenses back to water/); assert.match(d.feedback.en, /physical change/);
  assert.equal(dry.options.filter((o) => /condense/.test(o.text.en)).length, 1);
  assert.equal(m.isChemical('boil-water'), false); assert.equal(m.isChemical('vinegar-soda'), true);
  const q = practiceOf('p-bubbles'), bub = q.options.find((o) => o.correct);
  assert.match(bub.text.en, /not water vapour/); assert.match(bub.feedback.en, /carbon dioxide/); assert.match(q.prompt.en, /^A teacher tests/); assert.match(q.prompt.vi, /^Thầy cô thử/);
  const egg = applyOf('a-egg-lard').options.find((o) => o.correct);
  assert.ok(/egg cooking is chemical/i.test(egg.text.en) && /physical/.test(egg.text.en));
});

test('p-ash-error: only the sealed jar keeps the gases, so only that test can answer the question', () => {
  const q = practiceOf('p-ash-error');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.equal(q.options[0].correct, true); assert.match(q.options[0].text.en, /sealed jar/); assert.match(q.options[0].text.vi, /bình kín/);
  same(q.options.map((o) => /sealed|closed/.test(o.text.en)), [true, false, false, false], 'one option keeps the gases');
  q.options.slice(1).forEach((o) => assert.match(o.text.en, /ash/, 'the others weigh only ash'));
  assert.match(q.prompt.en, /done by a teacher/); assert.match(q.explain.en, /only a teacher/); assert.match(q.explain.vi, /chỉ thầy cô/);
  m.REACTIONS.forEach((r) => same(m.countAtoms(r.reactants), m.countAtoms(r.products), r.id));
});

test('p-signs (multi): three signs correct, two non-signs wrong, every wrong one has feedback', () => {
  const q = practiceOf('p-signs');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  assert.equal(q.options.filter((o) => !o.correct).length, 2);
  q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
  const [, gas, solid] = q.options;   // a sign is a hint, not a proof
  [gas, solid].forEach((o) => { assert.match(o.feedback.en, /[Ss]till check/); assert.match(o.feedback.vi, /kiểm tra/); });
});

test('p-steps (order): N2 + O2 -> 2 NO in four steps (collide, break, bond, molecules)', () => {
  const q = practiceOf('p-steps');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 4);
  same(m.countAtoms('N2 + O2'), m.countAtoms('2NO'));
  const en = q.items.map((i) => i.text.en);
  assert.ok(/collide/.test(en[0]) && /bonds .* break/.test(en[1]) && /Each N atom bonds with one O atom/.test(en[2]) && /NO molecules/.test(en[3]), en.join(' | '));
  q.items.forEach((i) => assert.ok(i.text.vi));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('c-baking and a-kiln: endothermic answers; a-rust: paint keeps water and oxygen away', () => {
  const c = checkOf('c-baking'), b = c.options.find((o) => o.correct);
  assert.match(b.text.en, /endothermic/i); assert.equal(c.options.filter((o) => /endothermic/i.test(o.text.en)).length, 1);
  c.options.forEach((o) => assert.doesNotMatch(o.text.en + o.text.vi, /because|vì/, 'no reason in the options'));
  const kq = applyOf('a-kiln'), k = kq.options.find((o) => o.correct);
  assert.match(k.text.en, /gets heat/); assert.match(k.feedback.en, /endothermic/); assert.match(kq.explain.en, /toxic CO/); assert.match(kq.explain.en, /only adults/);
  assert.match(applyOf('a-rust').options.find((o) => o.correct).text.en, /water and oxygen/);
});

test('explore tasks: four auto tasks, ids unique, and the lab widget is the one registered', () => {
  const t = steps.explore.tasks;
  same(t.map((x) => x.id), ['sort', 'bubbles', 'water', 'more']);
  t.forEach((x) => { assert.equal(x.auto, true); assert.ok(x.text.vi && x.text.en); });
  assert.equal(steps.explore.widget, 'c8-reactions/change-lab');
  assert.ok(KL.widgets['c8-reactions/change-lab']);
});

test('review cards: unique ids, bilingual, the water-count card agrees with the model', () => {
  const cards = steps.review.cards;
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  cards.forEach((c) => assert.ok(c.front.vi && c.front.en && c.back && c.back.vi && c.back.en, c.id));
  const w = cards.find((c) => c.id === 'water-count');
  const wc = m.countAtoms('2H2 + O2');
  assert.ok(new RegExp('4').test(w.back.en) && new RegExp('2').test(w.back.en));
  same(wc, { H: 4, O: 2 });
});

/* ================= 4. safety ================= */
test('safety: the home task only looks; nothing is lit, mixed or tasted; the warning is complete', () => {
  const ms = steps.apply.mission; assert.match(ms.vi, /không châm lửa, không trộn hay nếm/); assert.match(ms.en, /do not light, mix or taste/); assert.match(ms.vi, /bố mẹ/);
  const w = blocks.find((b) => b.kind === 'warning').text; assert.match(w.vi, /thầy cô hoặc bố mẹ.*Không nếm, không ghé mũi ngửi/); assert.match(w.en, /teacher or parent.*Never taste/);
  assert.match(m.BUBBLES.find((c) => c.id === 'fry').say.vi, /^Người lớn/);
});

test('safety: dangerous steps belong to a teacher or an adult; no blowing through a straw; CO warning beside burning charcoal', () => {
  const all_ = JSON.stringify(steps, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(all_, /ống hút|\bstraw\b|thổi hơi|breathe into|\bblow/i);
  const lime = chains[2].items[2]; assert.match(lime.text.vi, /thầy cô dẫn khí/); assert.match(lime.text.en, /a teacher passes/); assert.match(lime.alt.en, /glass tube/);
  const coal = practiceOf('p-sort').items.find((i) => /Burning charcoal/.test(i.text.en)).feedback;
  assert.match(coal.en, /Never burn it in a closed room: toxic CO/); assert.match(coal.vi, /Không đốt than trong phòng kín/);
  assert.match(applyOf('a-methane').explain.en, /trained adults/);
});

test('lesson registers with the expected shape ', () => {
  assert.equal(lesson.id, 'c8-reactions');
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(steps[k], k));
  assert.ok(lesson.terms.length >= 8);
  lesson.terms.forEach((t) => assert.ok(t.vi && t.en));
  assert.ok(lesson.videos.length >= 1);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): OpenSciEd MS v2.0 (CC BY-NC 4.0), chỉ lấy ý. */
test('nguồn mở đợt 3: water instead of vinegar on baking soda only dissolves (physical); picture shows no result', () => {
  assert.equal(lesson.version, 8); assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  const P = steps.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-bubbles') + 1], 'c8-rx-whatif-water-soda');
  assert.ok(P.length <= 8);
  const q = practiceOf('c8-rx-whatif-water-soda');
  assert.equal(q.kind, 'what-if');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(q.options.find((o) => o.correct).text.vi, /tan dần vào nước, không sủi bọt khí/);
  // the lab model: vinegar + soda is chemical, dissolving salt is physical
  assert.equal(m.isChemical('vinegar-soda'), true); assert.equal(m.isChemical('salt-dissolve'), false);
  // no formulas outside the lesson (NaHCO3, CH3COOH)
  assert.doesNotMatch(JSON.stringify(q), /NaHCO|CH₃COOH|CH3COOH/);
  // picture: bubbles only in the vinegar glass (x < 200); the water glass has a "?" and no bubbles
  const svg = q.figure.svg;
  const bub = [...svg.matchAll(/<circle cx="([\d.]+)" cy="[\d.]+" r="[\d.]+" fill="#fff" fill-opacity/g)].map((b) => +b[1]);
  assert.ok(bub.length >= 5); assert.ok(bub.every((x) => x < 200));
  assert.match(svg, />\?</); assert.match(svg, />Có nước</);
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 21, t[0]);
  });
});

/* ================= 5. learning part ================= */
test('why: 14 lines in four chains, each with its own picture; short callouts; words the book needs', () => {
  same(chains.map((c) => c.items.length), [4, 4, 4, 2]);
  assert.equal(new Set(chains.flatMap((c) => c.items.map((i) => i.svg))).size, 14);
  const callouts = blocks.filter((b) => b.type === 'callout');
  same(callouts.map((c) => c.kind), ['model', 'myth', 'myth', 'warning']);
  callouts.forEach((c) => assert.ok(c.text.vi.length <= 140, c.text.vi.length + ' ' + c.text.vi));
  const vi = H.plain(chains.flatMap((c) => c.items.map((i) => i.text.vi)).join(' '));
  ['biến đổi vật lí', 'biến đổi hoá học', 'chất phản ứng', 'sản phẩm', 'đổi màu', 'chất khí', 'kết tủa', 'phát sáng', 'phản ứng toả nhiệt', 'phản ứng thu nhiệt'].forEach((t) => assert.ok(vi.includes(t), t));
  assert.match(callouts[0].text.vi, /nổ mạnh/); assert.ok(H.wordCount(steps.hook.reveal.vi) <= 60, 'reveal ' + H.wordCount(steps.hook.reveal.vi));
  same(steps.summary.links.map((l) => l.lesson), ['c7-molecules', 'c7-atom']);
});
test('answers stay out of the learning part: no egg, lard, lime kiln stacking, drying clothes, fizzing tablet, H₂S', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([steps.hook, steps.explore, blocks.filter((b) => !b.question), steps.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/trứng|\begg|mỡ lợn|\blard|xếp xen|quần áo|áo ướt|\bshirt|viên sủi|\btablet|H₂S|ammonia|propane|sơn\b|\bpaint/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not open with "right"', () => {
  const Q = H.questions(lesson);
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct|Exact)/, id);
    else if (Q[id].type === 'mcq') assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const back = applyOf('a-egg-lard').options.concat(checkOf('c-baking').options).filter((o) => !o.correct);
  back.forEach((o) => assert.doesNotMatch(o.feedback.vi, /nhầm ngược|lấy nhiệt từ lò|vì đã có chất mới/));
});

/* ================= 6. the games ================= */
const GAMES = ['sort', 'bubbles', 'water', 'more'], LIST = { sort: m.SORT, bubbles: m.BUBBLES, water: m.WATER, more: m.MORE };
const OK = { sort: [0, 2, 2, 1, 1, 0], bubbles: [1, 0, 0, 2, 2, 1], water: [2, 1, 1, 0, 0, 2], more: [1, 2, 0, 0, 0, 1] };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
/** Atom letters sit inside their own balls on purpose: checked here (right symbol, inside the ball), then taken out for the label measure. */
function noLetters(svg) {
  return svg.replace(/(<circle class="atom atom-S"[^>]*\/>)<g class="bi-svg"><text[^>]*>S<\/text><\/g>/, '$1').replace(/(<circle class="atom atom-(\w+)" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"[^>]*\/>)<text x="([\d.]+)" y="([\d.]+)"[^>]*font-size="(\d+)"[^>]*>(\w+)<\/text>/g, (_, c, el, cx, cy, r, x, y, fs, s) => {
    assert.equal(s, el); assert.ok(+fs >= 21 && Math.abs(cx - x) < 0.1 && Math.abs(y - cy - 7.5) < 0.2 && s.length * 0.3 * fs < r, el); return c;
  });
}
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => { [p, (p + 1) % 3].forEach((k) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', k); snap();
  }); }));
  return out;
}
test('games: right places, three different options, results follow from the atoms', () => {
  GAMES.forEach((g) => { assert.equal(LIST[g].length, 6); LIST[g].forEach((c, i) => { assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3); assert.ok(c.why.vi && c.why.en); }); });
  same(m.SORT.map((c) => c.result), ['phys', 'both', 'chem', 'phys', 'both', 'chem']);
  same(m.BUBBLES.map((c) => c.result), ['steam', 'fresh', 'old', 'steam', 'fresh', 'old']);
  m.WATER.concat(m.MORE).forEach((c) => {
    same(m.countAtoms(c.l), m.countAtoms(c.r), c.id);
    const w = open(m.WATER.includes(c) ? 'water' : 'more'), g = m.WATER.includes(c) ? 'water' : 'more', i = LIST[g].indexOf(c);
    press(w, g + '-case', i); same(all(w.svg()), m.countAtoms(c.l), 'only the start is drawn');
    press(w, g + '-pick', OK[g][i]); same(left(w.svg()), m.countAtoms(c.l)); same(right(w.svg()), m.countAtoms(c.r));
  });
  const by = (id) => m.WATER.concat(m.MORE).find((c) => c.id === id), val = (id) => +by(id).opt[by(id).result].vi;
  assert.equal(val('w-count'), m.countAtoms('2O2').O); assert.equal(val('w-atoms'), m.countAtoms('4H2').H); assert.equal(val('m-count'), m.countAtoms('CO2 + 2H2O').O);
  same(m.countAtoms('H2 + 2Cl2'), m.countAtoms('2HCl + Cl2')); assert.equal(by('m-left').opt.rest.en, '2 HCl and 1 Cl₂');
});
test('games: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); LIST[g].forEach((c, i) => {
    press(w, g + '-case', i); assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.ok(!w.says('vi').includes(c.why.vi)); if (c.tag) assert.ok(!H.svgWords(w.svg(), 'vi').includes(c.tag.vi));
  }); assert.deepEqual(w.calls, []); });
});
test('games: doing what the task texts say completes them, one task each, once', () => {
  steps.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu 4 câu/); assert.match(t.text.en, /4 right on the first guess/);
    const w = H.mount(), tab = find(w, 'mode', GAMES[i]); assert.ok(t.text.vi.includes('**' + tab.text('vi') + '**') && t.text.en.includes('**' + tab.text('en') + '**'), t.id); });
  GAMES.forEach((g) => { const w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, []); play(w, g, 5, OK[g][5]); assert.deepEqual(w.calls, [g]); play(w, g, 4, OK[g][4]); assert.equal(w.calls.length, 1); });
});
test('games: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); assert.ok(w.says('vi').includes(LIST[g][0].why.vi)); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(x.calls, [g]);
  });
});
test('games: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0, 1, 2], [2, 1, 0]].forEach((every) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); every.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  ['sort', 'bubbles'].forEach((g) => LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], 'always ' + k); }));
  const w = open('sort', (s) => s.replace('lock[id] = true;', '')); OK.sort.forEach((_, i) => { press(w, 'sort-case', i); [0, 1, 2].forEach((p) => press(w, 'sort-pick', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < m.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative'); assert.equal(new Set(GAMES.map((g) => OK[g].join())).size, 4);
});
const benchStates = [];
test('bench: closed until all four games are done; atoms kept at every press; ticks nothing; no timers; buttons stay', () => {
  const w = H.mount(); assert.ok(!w.shown(find(w, 'mode', 'bench')));
  GAMES.forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3].forEach((i) => play(w, g, i, OK[g][i])); }); assert.match(w.says('vi'), /đã mở ở phía trên/);
  press(w, 'mode', 'bench'); assert.ok(w.shown(w.role('panel-bench'))); const btns = w.buttons();
  const snap = (id) => { benchStates.push({ svg: w.svg(), vi: '', en: '' }); same(all(w.svg()), m.start(m.create(id)), id); };
  const act = (role, f) => { const b = w.press({ role, formula: f }); assert.ok(w.shown(b), role + ' ' + f); };
  m.REACTIONS.forEach((r) => {
    press(w, 'reaction', r.id); snap(r.id); act('build', r.products[0][1]); assert.match(w.role('msg-bench').text('vi'), /Chưa đủ/);
    m.solve(r.id).steps.forEach((s) => { act(s.act, s.act === 'break' ? m.create(r.id).slots[s.i] : s.formula); snap(r.id); }); assert.match(w.role('msg-bench').text('vi'), /^Xong/);
    act('break', r.reactants[0][1]); assert.match(w.role('msg-bench').text('vi'), /^Xong/);
  });
  assert.equal(w.calls.length, 4); w.buttons().forEach((b, i) => assert.equal(b, btns[i]));
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /setTimeout|setInterval|requestAnimationFrame|Math\.random/);
});

/* ================= 7. pictures measured, options, reading order ================= */
test('rule 91: every drawn figure, game picture and bench state', () => {
  H.rule91Negatives(); const figs = H.allSvgs(steps).filter((f) => !isPhoto(f[1])); assert.ok(figs.length >= 20);
  const bad = []; figs.concat(states().concat(benchStates).map((s, i) => ['state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(noLetters(f[1]), f[0]); } catch (e) { bad.push(e.message.split('\n')[0]); } });
  assert.deepEqual(bad, []);
});
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(['c-dry', 'c-methane', 'c-baking', 'p-ash-error', 'p-excess', 'p-bubbles', 'c8-rx-whatif-water-soda', 'a-methane', 'a-rust', 'a-kiln', 'a-egg-lard'].map((x) => [x, 0]))); H.checkBalance(lesson);
  /* coefficients and case numbers are all small whole numbers, so meeting 1, 2, 3, 4 or 5 again says nothing; the molecules differ and 3H₂ or propane is never shown */
  const seen = states(); H.checkSeenBefore(lesson, seen, 'c-dry', (scene, id) => (/^widget/.test(scene) && /^(c-methane|p-excess|p-count)$/.test(id)) || (scene === 'c-methane' && /^p-(excess|count)$/.test(id)) || (scene === 'p-excess' && id === 'p-count'));
  seen.forEach((s) => assert.doesNotMatch(s.vi + s.en, /3 ?H₂|3 phân tử H₂/));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { assert.ok(o.vi.trim() && o.en.trim(), at); if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằặẹẻẽếềểệịọỏốồổộớờởợụủứừửựỳỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); } return; }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
