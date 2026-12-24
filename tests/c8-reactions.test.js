/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the c8-reactions lesson.
 * No Vietnamese wording is checked here (only numbers, structure, answers), except the safety check (an adult is mentioned). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT, isPhoto } = require('./helpers');

const ID = 'c8-reactions';

const { KL } = load({ lessons: ['c8-reactions'] });
const m = KL.widgets['c8-reactions/change-lab'].model;
const lesson = KL.lessons['c8-reactions'];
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

test('isChemical: five chemical, five physical, null for anything unknown (prototype keys too)', () => {
  ['burn-paper', 'iron-rust', 'egg-cook', 'vinegar-soda', 'sugar-caramel'].forEach((id) => assert.equal(m.isChemical(id), true, id));
  ['ice-melt', 'cut-paper', 'salt-dissolve', 'water-evaporate', 'boil-water'].forEach((id) => assert.equal(m.isChemical(id), false, id));
  ['nope', '', 'constructor', 'toString', '__proto__', 'hasOwnProperty', 'valueOf', undefined, null, 5].forEach((id) => assert.equal(m.isChemical(id), null, String(id)));
  assert.equal(m.CHANGES.length, 10);
  assert.equal(new Set(m.CHANGES.map((c) => c.id)).size, 10, 'unique ids');
  assert.equal(m.CHANGES.filter((c) => c.chem).length, 5);
});

test('the two bubbling cards are in different classes: boiling water physical, vinegar + soda chemical', () => {
  const bub = m.CHANGES.filter((c) => c.bubbles).map((c) => [c.id, c.chem]).sort();
  same(bub, [['boil-water', false], ['vinegar-soda', true]]);
});

test('classify: right answer ok, wrong answer not ok, always carries bilingual text; unknown id is never ok', () => {
  m.CHANGES.forEach((c) => {
    const good = m.classify(c.id, c.chem ? 'chemical' : 'physical');
    const bad = m.classify(c.id, c.chem ? 'physical' : 'chemical');
    assert.equal(good.ok, true, c.id); assert.equal(bad.ok, false, c.id);
    [good, bad].forEach((r) => { assert.ok(r.text.vi && r.text.en, c.id); });
    assert.notEqual(good.text.vi, bad.text.vi, c.id + ' feedback differs');
  });
  ['nope', 'constructor', 'toString'].forEach((id) => {
    assert.equal(m.classify(id, 'physical').ok, false); assert.equal(m.classify(id, 'chemical').ok, false);
  });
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

test('why, chain 2: 4 H + 2 O in pictures 1 to 3, and 4 H + 2 O on each side of picture 4', () => {
  const items = chains[1].items;
  assert.ok(items.length >= 4);
  for (let i = 0; i < 3; i++) same(all(items[i].svg), { H: 4, O: 2 }, 'picture ' + (i + 1));
  same(left(items[3].svg), { H: 4, O: 2 }, 'picture 4 left');
  same(right(items[3].svg), { H: 4, O: 2 }, 'picture 4 right');
  same(all(items[3].svg), { H: 8, O: 4 });
  // picture 1: reactants only (4 H as two H2, 2 O as one O2); picture 3: two H2O
  same(all(items[0].svg), m.countAtoms('2H2 + O2'));
  same(all(items[2].svg), m.countAtoms('2H2O'));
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
  assert.equal(m.isChemical('water-evaporate'), false);
  const dry = checkOf('c-dry'), d = dry.options.find((o) => o.correct);
  assert.match(d.text.en, /condenses back to water/); assert.match(d.feedback.en, /physical change/);
  assert.equal(dry.options.filter((o) => /condense/.test(o.text.en)).length, 1);
  assert.equal(m.isChemical('boil-water'), false); assert.equal(m.isChemical('vinegar-soda'), true);
  const q = practiceOf('p-bubbles'), bub = q.options.find((o) => o.correct);
  assert.match(bub.text.en, /not water vapour/); assert.match(bub.feedback.en, /carbon dioxide/); assert.match(q.prompt.en, /^A teacher tests/); assert.match(q.prompt.vi, /^Thầy cô thử/);
  const egg = applyOf('a-egg-lard').options.find((o) => o.correct);
  assert.ok(/egg cooking is chemical/i.test(egg.text.en) && /physical/.test(egg.text.en));
  assert.equal(m.isChemical('egg-cook'), true);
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
  assert.ok(/10 /.test(t[0].text.en) && m.CHANGES.length === 10, 'the sort task says 10 cards and there are 10');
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
test('safety: the baking soda + vinegar activity says to do it with a parent / an adult', () => {
  const callouts = blocks.filter((b) => b.type === 'callout' && b.kind === 'warning');
  const notes = [steps.apply.mission].concat(steps.explore.tasks.map((t) => t.text), callouts.map((c) => c.text)).filter(Boolean);
  const adultVi = (n) => /bố mẹ|người lớn/i.test(n.vi), adultEn = (n) => /adult|parent/i.test(n.en);
  assert.ok(notes.some((n) => adultVi(n) && adultEn(n)), 'a warning callout, task or mission mentions an adult');
  // the home experiment itself (mission) carries it
  assert.ok(adultVi(steps.apply.mission) && adultEn(steps.apply.mission), 'mission mentions an adult in both languages');
  assert.ok(/baking soda/i.test(steps.apply.mission.en) && /vinegar/i.test(steps.apply.mission.en));
  assert.ok(/taste/i.test(steps.apply.mission.en), 'and says not to taste the mixture');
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
  assert.equal(lesson.version, 7);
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
  assert.match(svg, />\?</); assert.match(svg, />Nước \+ muối nở</);
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 21, t[0]);
  });
});

/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters; VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate> measured; no two labels on top of each other in VI, EN or VI+EN mode (in EN
 * mode css lifts the English line to the Vietnamese place); no drawn stroke or shape edge through a label; text shared by both languages
 * carries no vi/en class (css hides it otherwise). ===== */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const UNITS = /\b(?:cm|kg|mL|amu|mol|bar|Na|Cl|Ca|Fe)\b|(?:Na|Cl|Ca|Fe)(?=[A-Z₀-₉])/g;
const tagAttr = (tag, k) => { const r = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return r ? r[1] : null; };
const tagNum = (tag, k, d) => { const v = parseFloat(tagAttr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function pathPoints(d) {   // M L H V Q C A Z, absolute or relative; an arc is measured as its chord plus its bulge
  const out = [], need = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7, Z: 0 }; let at = [0, 0], start = [0, 0];
  for (const c of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number), K = c[1].toUpperCase(), rel = c[1] !== K, n = need[K];
    assert.ok(n !== undefined && (n === 0 ? !all.length : all.length && all.length % n === 0), 'path command ' + c[0] + ' is not measured');
    if (K === 'Z') { out.push(...segment(at, start)); at = start; continue; }
    for (let i = 0; i < all.length; i += n) {
      const v = all.slice(i, i + n), P = (k) => (rel ? [at[0] + v[k], at[1] + v[k + 1]] : [v[k], v[k + 1]]);
      if (K === 'M') { at = P(0); if (i === 0) start = at; else out.push(at); }
      else if (K === 'L') { const to = P(0); out.push(...segment(at, to)); at = to; }
      else if (K === 'H' || K === 'V') { const to = K === 'H' ? [rel ? at[0] + v[0] : v[0], at[1]] : [at[0], rel ? at[1] + v[0] : v[0]]; out.push(...segment(at, to)); at = to; }
      else if (K === 'A') {
        const to = P(5), dx = to[0] - at[0], dy = to[1] - at[1], q = Math.hypot(dx, dy) / 2 || 1, rr = Math.max(v[0], q), h = Math.sqrt(rr * rr - q * q), sg = v[3] !== v[4] ? 1 : -1;
        const cx = (at[0] + to[0]) / 2 - sg * h * dy / (2 * q), cy = (at[1] + to[1]) / 2 + sg * h * dx / (2 * q), a0 = Math.atan2(at[1] - cy, at[0] - cx); let da = Math.atan2(to[1] - cy, to[0] - cx) - a0;
        assert.equal(v[0], v[1], 'only circular arcs are measured');
        if (v[4] && da < 0) da += 2 * Math.PI; if (!v[4] && da > 0) da -= 2 * Math.PI;
        for (let k = 0; k <= 60; k++) out.push([cx + rr * Math.cos(a0 + da * k / 60), cy + rr * Math.sin(a0 + da * k / 60)]);
        at = to;
      } else {
        const p = [at].concat(K === 'Q' ? [P(0), P(2)] : [P(0), P(2), P(4)]), w = K === 'Q' ? [1, 2, 1] : [1, 3, 3, 1], g = p.length - 1;
        for (let k = 0; k <= 60; k++) { const u = k / 60; out.push([0, 1].map((j) => p.reduce((s, q, m) => s + w[m] * Math.pow(1 - u, g - m) * Math.pow(u, m) * q[j], 0))); }
        at = p[g];
      }
    }
  }
  return out;
}
function outline(kind, tag) {   // points at most 2 px apart along the drawn edge
  if (kind === 'line') return segment([tagNum(tag, 'x1', 0), tagNum(tag, 'y1', 0)], [tagNum(tag, 'x2', 0), tagNum(tag, 'y2', 0)]);
  if (kind === 'path') return pathPoints(tagAttr(tag, 'd'));
  if (kind === 'rect') {
    const x = tagNum(tag, 'x', 0), y = tagNum(tag, 'y', 0), w = tagNum(tag, 'width', 0), h = tagNum(tag, 'height', 0), c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap((a, i) => segment(a, c[(i + 1) % 4]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = tagNum(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = tagNum(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, (_, i) => [tagNum(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), tagNum(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]);
  }
  const p = tagAttr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number));
  return p.flatMap((a, i) => (i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]));
}
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  const shapes = [], texts = [], stack = [{ x: 0, y: 0, s: 1, bi: 0, rot: null }]; let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*?)(?:\/>|><\/\2>)|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); continue; }
    if (tok[1] !== undefined) {
      const t = { x: top.x, y: top.y, s: top.s, rot: top.rot, bi: (tagAttr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi }, tr = tagAttr(tok[1], 'transform');
    const ro = /^rotate\((-?[\d.]+) (-?[\d.]+) (-?[\d.]+)\)$/.exec(tr || '');
      if (ro) { assert.equal(top.rot, null, where + ': two rotations are not measured'); t.rot = ro.slice(1).map(Number); }
      else if (tr) { assert.equal(top.rot, null, where + ': a move inside a rotation is not measured'); const v = /^translate\(\s*(-?[\d.]+)[\s,]*(-?[\d.]+)?\s*\)(?:\s*scale\(([\d.]+)\))?$/.exec(tr); assert.ok(v, where + ': ' + tr + ' is not measured'); t.x += top.s * v[1]; t.y += top.s * (v[2] || 0); t.s *= +(v[3] || 1); }
      stack.push(t); continue;
    }
    if (tok[2]) {
      const own = tagAttr(tok[3], 'transform'), rm = own && /^rotate\((-?[\d.]+) (-?[\d.]+) (-?[\d.]+)\)$/.exec(own); assert.ok(!own || (rm && !top.rot), where + ': ' + own + ' is not measured');
      const turn = rm ? rm.slice(1).map(Number) : top.rot, spin = (v) => { if (!turn) return v; const a = turn[0] * Math.PI / 180, x = v[0] - turn[1], y = v[1] - turn[2]; return [turn[1] + x * Math.cos(a) - y * Math.sin(a), turn[2] + x * Math.sin(a) + y * Math.cos(a)]; };
      const p = outline(tok[2], tok[3]).map(spin).map((v) => [top.x + top.s * v[0], top.y + top.s * v[1]]), xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = tagAttr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: !turn && /^(rect|circle)$/.test(tok[2]) && fill && fill !== 'none' && tagAttr(tok[3], 'opacity') === null });
      continue;
    }
    const txt = decode(tok[5]).trim(); if (!txt) continue;
    assert.equal(top.rot, null, where + ': turned text is not measured');
    const cls = (tagAttr(tok[4], 'class') || '').split(' '), fs = top.s * tagNum(tok[4], 'font-size', 0), w = txt.length * 0.55 * fs, x = top.x + top.s * tagNum(tok[4], 'x', 0), y = top.y + top.s * tagNum(tok[4], 'y', 0);
    const an = tagAttr(tok[4], 'text-anchor') || 'start', l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    texts.push({ txt, y, fs, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), reading: cls.includes('reading') && (cls.includes('vi') || cls.includes('en')), bi: top.bi });
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  assert.equal(texts.length, (svg.match(/<text\b[^>]*>[^<]*\S[^<]*<\/text>/g) || []).length, where + ': every label is measured');
  const lifted = [];
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (!v && !e) { assert.ok(mine.length <= 1, where + ': shared label'); continue; }
    assert.ok(v && e, where + ': label without both languages "' + (v || e).txt + '"');
    assert.notEqual(v.txt, e.txt, where + ': same text twice "' + v.txt + '" (the vi class hides it in EN mode)');
    const up = e.y - v.y; e.up = up;
    lifted.push(Object.assign({}, e, { y: v.y, t: e.t - up, b: e.b - up }));
  }
  const name = (t) => where + ' "' + t.txt + '"';
  const checkStroke = (t) => {
    const back = Math.max(0, ...shapes.filter((s) => s.solid && (s.kind === 'rect' ? s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b : [t.l + 1, t.r - 1].every((x) => [t.t + 1, t.b - 1].every((y) => Math.hypot(x - (s.l + s.r) / 2, y - (s.t + s.b) / 2) <= (s.r - s.l) / 2)))).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some((v) => v[0] > t.l + 1 && v[0] < t.r - 1 && v[1] > t.t + 1 && v[1] < t.b - 1));
    assert.ok(!hit, name(t) + ': text over a drawn ' + (hit && hit.kind));
  };
  texts.forEach((t) => {
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name(t) + ': font-size ' + t.fs);
    if (t.reading) assert.ok(!t.bi && texts.some((u) => u.reading && u.vi !== t.vi && u.y === t.y && Math.abs(u.l + u.r - t.l - t.r) < 0.01), name(t) + ': display without its twin');   // scale display: css shows one of the two
    else if (t.vi || t.en) assert.ok(t.bi, name(t) + ': vi/en class outside bi-svg');
    else assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-z]{2}/.test(t.txt.replace(UNITS, ''))), name(t) + ': needs two languages');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d/.test(t.txt), name(t) + ': Vietnamese in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name(t) + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name(t) + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name(t) + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    checkStroke(t);
  });
  lifted.forEach(checkStroke);
  const shared = texts.filter((t) => !t.vi && !t.en), modes = { vi: texts.filter((t) => !t.en), en: shared.concat(lifted, texts.filter((t) => t.reading && t.en)), both: texts.filter((t) => !(t.reading && t.en)) };
  Object.keys(modes).forEach((m) => modes[m].forEach((a, i) => modes[m].slice(i + 1).forEach((b) => {
    assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
  })));
  return texts;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra, size) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 21) + '">' + s + '</text>';
  const pair = (enSize, enY, viSize, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 21) + '">' + (vi || 'nồi nhôm') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'big pot') + '</text></g>';
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, '5 kg')), 'pos');
  bad(svg(text(385, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(15, 56, '5 kg')), /canvas overflow/);
  bad(svg(text(200, 14, '5 kg')), /vertical overflow/);
  bad(svg(text(200, 117, '5 kg')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, '5 kg', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="rotate(5 0 0)">' + text(200, 56, 'm') + '</g>'), /not measured/);
  bad(svg('<rect x="100" y="50" width="200" height="2" transform="rotate(90 200 51)"/>' + text(200, 20, '5 g')), /over a drawn rect/);
  bad(svg('<g transform="rotate(5)">' + text(200, 56, 'm') + '</g>'), /not measured/);
  bad(svg('<g transform="translate(0 0) scale(0.8)">' + text(200, 56, 'm') + '</g>'), /font-size 16\.8/);
  bad(svg(text(200, 56, 'm', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  bad(svg(text(200, 56, '5 g') + text(210, 62, '7 g')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '5 g')), /\(both\): label overlap/);
  bad(svg(pair(18, 65, 21, 'sắt', 'solid iron') + text(140, 40, '5 g')), /\(en\): label overlap/);
  bad(svg(text(200, 56, '5 g') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<path d="M180,20 L200,50 L180,90" fill="none"/>' + text(200, 56, '5 g')), /over a drawn path/);
  bad(svg('<path d="M150,50 c30,-10 60,10 100,0" fill="none"/>' + text(200, 56, '5 g')), /over a drawn path/);
  bad(svg('<g transform="translate(180 30) scale(0.5)"><circle cx="40" cy="40" r="20"/></g>' + text(200, 56, '50 g')), /over a drawn circle/);
  bad(svg('<rect x="180" y="20" width="40" height="80" fill="#fff"/>' + text(200, 56, '500 g')), /over a drawn rect/);
  bad(svg(pair(18, 65, 21, 'D = m/V', 'D = m/V')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">m</text>'), /outside bi-svg/);
  bad(svg(text(200, 56, 'sắt')), /needs two languages/);
  bad(svg(text(200, 56, '3,0 N')), /needs two languages/);
  bad(svg(text(200, 56, '5 g'), 480), /width 480/);
}
function allSvgs(root_) {
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach((k) => {
      if (typeof v[k] === 'string' && v[k].startsWith('<svg')) { if (!isPhoto(v[k])) figs.push([trail + '.' + k, v[k]]); }
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root_, 'steps');
  return figs;
}

/* ================= The widget with the app's own js/components.js (addEventListener(k.slice(2))) and js/svg.js on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.style = {}; this.parentNode = null; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; }, get lastChild() { return this.children[this.children.length - 1] || null; },
    set innerHTML(v) { this.own = String(v); this.children = []; },
    get textContent() { return this.own + this.children.map((c) => c.textContent).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get disabled() { return 'disabled' in this.attrs; }, set disabled(v) { if (v) this.attrs.disabled = ''; else delete this.attrs.disabled; },
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener(k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild(c) { if (c.tag === '#frag') { c.children.slice().forEach((x) => this.appendChild(x)); return c; } if (c.parentNode) c.parentNode.removeChild(c); this.children.push(c); c.parentNode = this; return c; },
    removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parentNode = null; return c; },
    click() { if (this.disabled) return false; (this.ls.click || []).forEach((f) => f({ type: 'click', target: this, currentTarget: this })); return true; },   // a disabled button sends no click
    all(pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach((c) => c.all(pred, out)); return out; },
    text(lang) { return this.className.split(' ').includes(lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map((c) => c.text(lang)).join(''); },
    html() { return this.tag[0] === '#' ? this.own : '<' + this.tag + Object.keys(this.attrs).map((k) => ' ' + k + '="' + this.attrs[k] + '"').join('') + '>' + this.own + this.children.map((c) => c.html()).join('') + '</' + this.tag + '>'; }
  };
  return { head: new El('head'), getElementById: () => null, createElement: (t) => new El(t), createElementNS: (_, t) => new El(t),
    createTextNode: (s) => { const n = new El('#text'); n.own = String(s); return n; }, createDocumentFragment: () => new El('#frag') };
}
const hiddenIn = (e) => { for (let x = e; x; x = x.parentNode) if (x.hidden) return true; return false; };
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  const env = load({ lessons: [ID] }), K = env.KL, calls = [], wid = K.lessons[ID].steps.explore.widget;
  env.ctx.document = makeDoc();
  ['js/i18n.js', 'js/svg.js', 'js/components.js'].forEach(env.run);
  let src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { const changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete K.widgets[wid];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  const host = env.ctx.document.createElement('div');
  K.widgets[wid](host, { done: (t) => calls.push(t) });
  const role = (r) => host.all((e) => e.getAttribute('data-role') === r && /^(div|button|ol)$/.test(e.tag));   // controls and text, not the drawing
  return { host, calls, role,
    buttons: () => host.all((e) => e.tag === 'button'),
    button: (r, v) => { const b = v === undefined ? role(r)[0] : role(r)[0].all((e) => e.getAttribute('data-value') === String(v))[0]; assert.ok(b && b.tag === 'button', 'button ' + r + ' ' + v); return b; },
    click(r, v) { return this.button(r, v).click(); },
    svg: () => host.all((e) => e.tag === 'svg' && !e.parentNode.hidden)[0].html(),
    says: (lang) => host.all((e) => /\bwk-(value|msg)\b/.test(e.className) && !hiddenIn(e)).map((e) => e.text(lang)).join(' | ') };
}

/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((r) => !(tagAttr(r[1], 'class') || '').split(' ').includes(lang === 'vi' ? 'en' : 'vi')).map((r) => decode(r[2])).join(' · ');
}
function wordsIn(v, lang) {
  const out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach((k) => walk(o[k]));
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callouts, checks, summary, practice, apply. */
function scenes(L, states, lang) {
  const S = L.steps, out = [], add = (name, v, q) => out.push({ name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null });
  add('hook', S.hook); add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach((s, i) => add('widget state ' + i, s[lang]));
  S.why.blocks.forEach((b, i) => { if (b.type === 'chain') b.items.forEach((it, j) => add('chain ' + i + '.' + (j + 1), it)); else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question); });
  S.summary.keyPoints.forEach((k, i) => add('key point ' + (i + 1), k)); add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach((q) => add(q.id, q, q));
  return out;
}
/** Lower case, decimal point, no blanks inside a number, and one spelling per unit. */
const flat = (s) => s.replace(/\*\*/g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)[ \u00a0](?=\d{3}(?!\d))/g, '$1').replace(/\s+/g, ' ').toLowerCase().replace(/(\d) (?:litres?|lít)/g, '$1 l');
const measures = (s) => new Set([...flat(s).matchAll(/(?<![\d.])(\d+(?:\.\d+)?) (mol|amu|g\/cm³|kg\/m³|g\/ml|n\/kg|cm³|cm²|m³|m²|cm|ml|kg|pa|g|n|l|m)(?![a-z0-9³²\/à-ỹ])/g)].map((r) => r[1] + ' ' + r[2]));
/** Questions whose result (RESULT[id], a measure), whose right option, or whose whole set of given measures was already seen earlier. */
function seenBefore(L, states, RESULT) {
  const bad = [];
  ['vi', 'en'].forEach((lang) => {
    const list = scenes(L, states, lang);
    list.forEach((sc, i) => {
      if (!sc.q) return;
      const own = sc.q.prompt[lang] + ' · ' + (sc.q.figure && !isPhoto(sc.q.figure.svg) ? svgWords(sc.q.figure.svg, lang) + ' · ' + sc.q.figure.alt[lang] : '');
      const given = [...measures(own)], right = sc.q.options ? flat(sc.q.options.find((o) => o.correct).text[lang]) : null;
      list.slice(0, i).forEach((old) => {
        const seen = measures(old.text);
        (RESULT[sc.q.id] || []).forEach((r) => { if (seen.has(r)) bad.push(lang + ' ' + sc.q.id + ': result ' + r + ' already in ' + old.name); });
        if (right && right.length > 8 && flat(old.text).includes(right)) bad.push(lang + ' ' + sc.q.id + ': right option already in ' + old.name);
        if (given.length >= 2 && given.every((g) => seen.has(g))) bad.push(lang + ' ' + sc.q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
const wordCount = (s) => s.split(/\s+/).filter(Boolean).length;
const numbersIn = (s) => [...flat(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g)].map((r) => Number(r[0]));
function checkWording(L, places, longest) {
  const qs = L.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(L.steps.practice.questions, L.steps.apply.questions), sorted = (a) => a.sort((x, y) => x - y);
  assert.deepEqual(Object.fromEntries(qs.filter((q) => q.options).map((q) => [q.id, q.options.map((o) => (o.correct ? 1 : 0)).join('')])), places, 'right options at their places');
  qs.forEach((q) => {
    assert.deepEqual(sorted(numbersIn(q.prompt.vi)), sorted(numbersIn(q.prompt.en)), q.id + ' same numbers in VI and EN');
    assert.ok(wordCount(q.prompt.vi) <= longest && wordCount(q.prompt.en) <= longest + 10, q.id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
    (q.options || q.items || []).forEach((o, i) => assert.deepEqual(sorted(numbersIn(o.text.vi)), sorted(numbersIn(o.text.en)), q.id + ' option ' + i));
    if (q.options) ['vi', 'en'].forEach((l) => { assert.equal(new Set(q.options.map((o) => o.text[l])).size, q.options.length, q.id); q.options.forEach((o) => assert.ok(o.feedback && o.feedback[l], q.id + ' feedback')); });
  });
}


/* ================= 5. the widget, played with real events ================= */
const SORT_ONE = (w, right) => { const chem = m.isChemical(cardOf(w)); w.click(chem === right ? 'chemical' : 'physical'); };
const cardOf = (w) => m.CHANGES.find((c) => c.label.vi === w.role('card')[0].text('vi')).id;
const act = (w, role, f) => { const b = w.role(role).find((x) => x.getAttribute('data-formula') === f); assert.ok(b, role + ' ' + f); b.click(); };
/** Plays one reaction to the end; visit is called after every press. */
function react(w, id, visit) {
  w.click('reaction', id); if (visit) visit(id);
  m.solve(id).steps.forEach((s, i) => { act(w, s.act, s.act === 'break' ? m.create(id).slots[s.i] : s.formula); if (visit) visit(id + ' step ' + i); });
}
test('widget: tasks tick only when their text is followed, and once', () => {
  let w = mount(); const ids = steps.explore.tasks.map((t) => t.id);
  same(w.calls, [], 'nothing on opening');
  for (let i = 0; i < 10; i++) { SORT_ONE(w, false); w.click('next'); }
  same(w.calls, [], 'ten wrong answers'); assert.match(w.role('score')[0].text('vi'), /0\/10/);
  w = mount();
  let seen = [];
  for (let i = 0; i < 10; i++) {
    seen.push(cardOf(w)); SORT_ONE(w, true); SORT_ONE(w, true);
    const both = seen.includes('boil-water') && seen.includes('vinegar-soda');
    same(w.calls, (both ? ['bubbles'] : []).concat(i === 9 ? ['sort'] : []), 'after ' + seen[i]); w.click('next');
  }
  assert.equal(new Set(seen).size, 10);
  w.click('mode', 'build'); same(w.calls, ['bubbles', 'sort'], 'changing the game does nothing');
  ['H2', 'H2', 'O2'].forEach((f) => act(w, 'break', f)); act(w, 'build', 'H2O'); same(w.calls.length, 2, 'one water is not enough');
  act(w, 'build', 'H2O'); same(w.calls, ['bubbles', 'sort', 'water']);
  w.click('reset'); react(w, 'water'); same(w.calls.length, 3, 'water again is not another reaction');
  react(w, 'methane'); same(w.calls, ['bubbles', 'sort', 'water', 'more']); react(w, 'hcl'); react(w, 'carbon');
  same(w.calls.slice().sort(), ids.slice().sort(), 'each task once');
  /* choosing a reaction without doing it, or joining too early */
  w = mount(); w.click('mode', 'build'); ['hcl', 'carbon', 'methane', 'water'].forEach((r) => w.click('reaction', r)); act(w, 'build', 'H2O'); same(w.calls, []);
  assert.match(w.role('bmsg')[0].text('en'), /missing 2 H · 1 O/);
  /* the molecules in the drawing work as buttons too */
  const g = w.host.all((e) => e.getAttribute('data-role') === 'react-0')[0]; assert.equal(g.getAttribute('role'), 'button'); assert.match(g.getAttribute('aria-label'), /Tách phân tử H₂ \/ Take apart H₂/);
  g.click(); assert.equal(w.host.all((e) => e.getAttribute('data-role') === 'react-0').length, 0);
  /* negative: onClick never fires in the app */
  const broken = mount((s) => s.replace(/\bonclick:/g, 'onClick:')); for (let i = 0; i < 10; i++) { SORT_ONE(broken, true); broken.click('next'); } same(broken.calls, []);
});
/** Every state a pupil can see: ten cards with right and wrong message, four reactions step by step. */
function widgetStates(w, visit) {
  for (let i = 0; i < 10; i++) { visit('card ' + cardOf(w)); SORT_ONE(w, false); visit('wrong ' + cardOf(w)); SORT_ONE(w, true); visit('right ' + cardOf(w)); w.click('next'); }
  w.click('mode', 'build'); m.REACTIONS.forEach((r) => react(w, r.id, visit)); w.click('mode', 'sort');
}
test('widget: the drawing, the counter and the message agree in every state; mode and reaction buttons are not rebuilt', () => {
  const w = mount(), segs = ['mode', 'reaction'].map((r) => w.role(r)[0]), kept = segs.map((s) => s.children.slice());
  segs.forEach((s) => { assert.match(s.className, /\bwk-seg\b/); assert.ok(s.getAttribute('aria-label')); });
  let n = 0;
  widgetStates(w, (name) => {
    if (/^(card|wrong|right)/.test(name)) return;
    n++; const id = name.split(' ')[0], start = m.start(m.create(id));
    same(all(w.svg()), start, name + ': atoms drawn'); assert.ok(w.role('counter')[0].text('en').includes('three zones: ' + m.atomsText(start)), name);
    assert.equal(!w.role('done')[0].hidden, / step /.test(name) && +name.split(' ')[2] === m.solve(id).steps.length - 1, name);
  });
  assert.equal(n, m.REACTIONS.reduce((s, r) => s + 1 + m.solve(r.id).steps.length, 0));
  segs.forEach((s, i) => { s.children.forEach((b, k) => assert.equal(b, kept[i][k])); assert.equal(s.children.filter((b) => b.getAttribute('aria-pressed') === 'true').length, 1); });
});

/* ================= 6. nothing is solved or shown before its question ================= */
test('no right option and no data of the changed questions were seen earlier', () => {
  const L = JSON.parse(JSON.stringify(lesson)), states = [], w = mount();
  const snap = (l) => ['wk-value', 'wk-msg', 'c8r-count', 'c8r-done'].map((k) => w.host.all((e) => e.className.split(' ').includes(k) && !hiddenIn(e)).map((e) => e.text(l)).join(' | ')).join(' | ') + ' · ' + svgWords(w.svg(), l);
  widgetStates(w, () => states.push({ vi: snap('vi'), en: snap('en') }));
  same(seenBefore(L, states, {}), []);
  const sub = (s) => flat(s).replace(/[₀-₉]/g, (d) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(d));
  const early = (id, re, inStates) => ['vi', 'en'].forEach((l) => {
    const list = scenes(L, inStates || states, l), k = list.findIndex((s) => s.name === id); assert.ok(k > 0, id);
    list.slice(0, k).forEach((s) => assert.doesNotMatch(sub(s.text), re, id + ' in ' + s.name));
  });
  const DATA = { 'c-dry': /quần áo|áo ướt|trên áo|shirt|clothes/, 'c-methane': /c3h8|propane|10 o\b/, 'c-baking': /nướng|baking,|bake|cake/, 'p-ash-error': /bình kín|sealed/, 'p-steps': /\bno\b(?= (gas|molecules|trong))|sét|lightning/, 'p-excess': /3 h2\b|3 phân tử|3 h₂/,
    'p-count': /nh3|ammonia|3h2\b/, 'p-bubbles': /viên sủi|tablet/, 'a-methane': /h2s|so2/, 'a-kiln': /xen kẽ|alternating|lớp đá|layer/ };
  Object.keys(DATA).forEach((id) => early(id, DATA[id]));
  /* negative: the old c-methane asked for a number that the lab's counter shows */
  assert.ok(states.some((s) => s.en.includes('1 C · 4 H · 4 O')));
  assert.throws(() => early('c-methane', DATA['c-methane'], states.concat([{ vi: '3 C · 8 H · 10 O', en: '3 C · 8 H · 10 O' }])), /c-methane in widget/);
  const copy = JSON.parse(JSON.stringify(L)); copy.steps.why.blocks[2].text = practiceOf('p-ash-error').options[0].text;
  assert.ok(seenBefore(copy, states, {}).some((x) => /p-ash-error: right option already in why 2/.test(x)));
});

test('wording: right options at their places, same numbers in VI and EN, short prompts', () => {
  checkWording(lesson, { 'c-dry': '100', 'c-methane': '100', 'c-baking': '100', 'p-ash-error': '1000', 'p-excess': '1000', 'p-signs': '11100', 'p-bubbles': '1000', 'c8-rx-whatif-water-soda': '100', 'a-methane': '1000', 'a-rust': '1000', 'a-kiln': '100', 'a-egg-lard': '1000' }, 40);
  steps.hook.options.forEach((o) => assert.doesNotMatch(o.text.en + o.text.vi, /because|vì/));
});

test('Rule 91: every figure, every widget state, negative self-tests', () => {
  const svgs = allSvgs(steps); assert.ok(svgs.length >= 25, 'lesson figures ' + svgs.length);
  svgs.forEach(([p, s]) => checkRule91Svg(s, p));
  const w = mount(); widgetStates(w, (name) => checkRule91Svg(w.svg(), 'widget ' + name));
  rule91Negatives();
});
