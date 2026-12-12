/* Pure model, drawn figures (read back from the SVG strings) and answer consistency for the c8-reactions lesson.
 * No Vietnamese wording is checked here (only numbers, structure, answers), except the safety check (an adult is mentioned). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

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

test('summary figure: the equation in the map has 4 H + 2 O on each side (map is 400 x 600, equation sits in the lower left)', () => {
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

test('p-count: answer 6 = atoms on the right of 2H2 + O2 -> 2H2O = atoms of 2H2O = atoms of the left side', () => {
  const q = practiceOf('p-count'), total = (o) => Object.keys(o).reduce((s, k) => s + o[k], 0);
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, 6); assert.equal(q.tolerance, 0);
  assert.equal(q.answer, total(m.countAtoms('2H2O')));
  assert.equal(q.answer, total(m.countAtoms(m.reaction('water').products)));
  assert.equal(q.answer, total(m.countAtoms('2H2 + O2')));
  // the wrong values listed as common mistakes are really wrong, each with feedback
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); assert.ok(e.feedback.vi && e.feedback.en); });
  same(q.commonErrors.map((e) => e.value).sort(), [2, 3, 4]);
  assert.equal(total(m.countAtoms('H2O')), 3); assert.equal(total(m.countAtoms('2H2')), 4);
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('c-methane: the correct answer is 4 O on the right side of CH4 + 2O2 -> CO2 + 2H2O, and the wrong ones match typical mistakes', () => {
  const q = checkOf('c-methane');
  const right4 = m.countAtoms('CO2 + 2H2O').O;
  assert.equal(right4, 4);
  assert.equal(m.countAtoms('CH4 + 2O2').O, right4, 'left side O equals right side O');
  const correct = q.options.filter((o) => o.correct)[0];
  assert.ok(/^4\b/.test(correct.text.en) && /^4\b/.test(correct.text.vi), 'the correct option starts with 4');
  // the others claim 3 (forgot a coefficient) and 2 (the number of O2 molecules): none of them is 4
  const claimed = q.options.filter((o) => !o.correct).map((o) => +o.text.en.match(/^\d+/)[0]).sort();
  same(claimed, [2, 3]);
  assert.equal(q.options.filter((o) => !o.correct && +o.text.en.match(/^\d+/)[0] === right4).length, 0);
  assert.equal(m.countAtoms('CO2 + H2O').O, 3, '3 is what you get when the coefficient 2 is forgotten');
  assert.equal(m.countAtoms([[1, 'CO2'], [1, 'H2O']]).O, 3);
});

test('a-methane: correct option says 1 C, 4 H, 4 O and equals both sides; the 1 C, 2 H, 3 O mistake is what dropping the 2 gives', () => {
  const q = applyOf('a-methane');
  const ok = q.options.find((o) => o.correct);
  assert.ok(/1 C, 4 H, 4 O/.test(ok.text.en) && /1 C, 4 H, 4 O/.test(ok.text.vi));
  same(m.countAtoms('CO2 + 2H2O'), { C: 1, H: 4, O: 4 });
  same(m.countAtoms('CO2 + H2O'), { C: 1, H: 2, O: 3 });
  assert.ok(q.options.some((o) => !o.correct && /1 C, 2 H, 3 O/.test(o.text.en)));
  assert.ok(/1 C, 4 H, 4 O/.test(q.prompt.en) && /1 C, 4 H, 4 O/.test(q.prompt.vi), 'prompt states the left side');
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
  assert.equal(bucketOf(/freezes into ice/), 'phys');
  assert.equal(bucketOf(/Salt dissolves/), 'phys');
  assert.equal(bucketOf(/yoghurt/), 'chem');
  assert.equal(bucketOf(/goes off/), 'chem');
  // and the same rule gives the same answer in the widget for the matching cards
  assert.equal(m.isChemical('salt-dissolve'), false); assert.equal(m.isChemical('burn-paper'), true);
});

test('c-dry (wet clothes dry) and p-bubbles and a-egg-lard agree with isChemical', () => {
  assert.equal(m.isChemical('water-evaporate'), false);
  const dry = checkOf('c-dry').options.find((o) => o.correct);
  assert.ok(/^Physical/.test(dry.text.en), 'drying clothes: physical');
  assert.equal(m.isChemical('boil-water'), false); assert.equal(m.isChemical('vinegar-soda'), true);
  const bub = practiceOf('p-bubbles').options.find((o) => o.correct);
  assert.ok(/steam/.test(bub.text.en) && /new gas/.test(bub.text.en), 'boiling bubbles are steam, the other is a new gas');
  const egg = applyOf('a-egg-lard').options.find((o) => o.correct);
  assert.ok(/egg cooking is chemical/i.test(egg.text.en) && /physical/.test(egg.text.en));
  assert.equal(m.isChemical('egg-cook'), true);
});

test('p-ash-error: the correct answer is that the atoms are not lost (conservation, checked on burning methane and the model)', () => {
  const q = practiceOf('p-ash-error');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.ok(/not lost/.test(q.options.find((o) => o.correct).text.en));
  m.REACTIONS.forEach((r) => same(m.countAtoms(r.reactants), m.countAtoms(r.products), r.id));
});

test('p-signs (multi): three signs correct, two non-signs wrong, every wrong one has feedback', () => {
  const q = practiceOf('p-signs');
  assert.equal(q.type, 'multi');
  assert.equal(q.options.filter((o) => o.correct).length, 3);
  assert.equal(q.options.filter((o) => !o.correct).length, 2);
  q.options.forEach((o) => assert.ok(o.feedback.vi && o.feedback.en));
});

test('p-steps (order): four steps, listed in the correct order (collide, break, bond again, water)', () => {
  const q = practiceOf('p-steps');
  assert.equal(q.type, 'order'); assert.equal(q.items.length, 4);
  const en = q.items.map((i) => i.text.en);
  assert.ok(/collide/.test(en[0]) && /break/.test(en[1]) && /bond again/.test(en[2]) && /formed/.test(en[3]));
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('c-baking and a-kiln: endothermic answers are the correct options', () => {
  const b = checkOf('c-baking').options.find((o) => o.correct);
  assert.ok(/^Endothermic/.test(b.text.en));
  const k = applyOf('a-kiln').options.find((o) => o.correct);
  assert.ok(/^It stops/.test(k.text.en));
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

test('lesson registers with the expected shape ', () => {
  assert.equal(lesson.id, 'c8-reactions');
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(steps[k], k));
  assert.ok(lesson.terms.length >= 8);
  lesson.terms.forEach((t) => assert.ok(t.vi && t.en));
  assert.ok(lesson.videos.length >= 1);
});

/* Nguồn mở đợt 3 nhóm O (12/12/2026): OpenSciEd MS v2.0 (CC BY-NC 4.0), chỉ lấy ý. */
test('nguồn mở đợt 3: water instead of vinegar on baking soda only dissolves (physical); picture shows no result', () => {
  assert.equal(lesson.version, 6);
  const P = steps.practice.questions.map((q) => q.id);
  assert.equal(P[P.indexOf('p-bubbles') + 1], 'c8-rx-whatif-water-soda');
  assert.ok(P.length <= 8);
  const q = practiceOf('c8-rx-whatif-water-soda');
  assert.equal(q.kind, 'what-if');
  assert.equal(q.options.filter((o) => o.correct).length, 1);
  assert.match(q.options.find((o) => o.correct).text.vi, /tan dần, không sủi khí \(biến đổi vật lí\)/);
  // the lab model: vinegar + soda is chemical, dissolving salt is physical
  assert.equal(m.isChemical('vinegar-soda'), true); assert.equal(m.isChemical('salt-dissolve'), false);
  // no formulas outside the lesson (NaHCO3, CH3COOH)
  assert.doesNotMatch(JSON.stringify(q), /NaHCO|CH₃COOH|CH3COOH/);
  // picture: bubbles only in the vinegar glass (x < 200); the water glass has a "?" and no bubbles
  const svg = q.figure.svg;
  const bub = [...svg.matchAll(/<circle cx="([\d.]+)" cy="[\d.]+" r="[\d.]+" fill="#fff" fill-opacity/g)].map((b) => +b[1]);
  assert.ok(bub.length >= 5); assert.ok(bub.every((x) => x < 200));
  assert.match(svg, />\?</); assert.match(svg, />Nước \+ muối nở: \?</);
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
});
