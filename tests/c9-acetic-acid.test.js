'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-acetic-acid';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson);
const KL = load({ lessons: [ID] }).KL, model = KL.widgets['c9-acetic-acid/vinegar-lab'].model;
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
  H.checkQuestions(lesson, Object.fromEntries(['c1', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2', 'a3'].map((k) => ['c9aa-' + k, 0])));
  H.checkBalance(lesson);
  assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(lesson.steps.hook.answer, 0);
  assert.notEqual(lesson.steps.hook.figure.svg, chain[0].svg);
  assert.equal(lesson.steps.review.cards.length, 6);
});

test('every written equation is balanced', () => {
  const text = JSON.stringify([lesson.steps, model.DROP]), eqs = [...new Set(text.match(EQ))];
  assert.ok(eqs.length >= 7, eqs.join(' | '));
  eqs.forEach((e) => assert.ok(balanced(e), e));
  ['CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', 'C₂H₅OH + O₂ → CH₃COOH + H₂O', 'CH₃COOH + 2O₂ → 2CO₂ + 2H₂O', '2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + CO₂ + H₂O'].forEach((e) => assert.ok(eqs.includes(e), e));
  assert.ok(H.svgWords(lesson.steps.summary.figure.svg, 'vi').includes('+ C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O'));   // the acid stands in the box above
  model.tests.slice(1).forEach((t) => assert.ok(balanced(t.eq), t.eq));
  assert.equal(balanced('CH₃COOH + Mg → (CH₃COO)₂Mg + H₂'), false);   // negative
  assert.equal(balanced('2CH₃COOH + CaCO₃ → (CH₃COO)₂Ca + H₂O'), false);
  /* equations drawn on two lines */
  [[3, '2CH₃COOH + Mg →', '(CH₃COO)₂Mg + H₂'], [4, '2CH₃COOH + CuO →', '(CH₃COO)₂Cu + H₂O'], [4, 'CH₃COOH + NaOH →', 'CH₃COONa + H₂O'], [5, '2CH₃COOH + CaCO₃ →', '(CH₃COO)₂Ca + CO₂ + H₂O'], [6, 'CH₃COOH + 2O₂ →', '2CO₂ + 2H₂O'], [8, 'CH₃COOH + C₂H₅OH ⇌', 'CH₃COOC₂H₅ + H₂O']].forEach(([i, a, b]) => {
    const w = H.svgWords(chain[i].svg, 'vi'); assert.ok(w.includes(a + ' · ' + b) && balanced(a + ' ' + b), a + b);
  });
  /* esterification is always written as reversible */
  assert.doesNotMatch(text, /C₂H₅OH → CH₃COOC₂H₅/);
});

test('numbers: p5 from its prompt, weak acid from pKa, acids of c1', () => {
  const p5 = Q['c9aa-p5'], [mass, M] = H.numbersIn(p5.prompt.vi), acid = Number(model.react('caco3').eq.match(/^\d/)[0]);
  assert.equal(M, 40 + 12 + 3 * 16);
  assert.equal(p5.answer, mass / M * acid);
  ['vi', 'en'].forEach((l) => assert.ok(!H.numbersIn(p5.wrongFeedback[l]).includes(p5.answer)));
  const K = Math.pow(10, -4.76), c = 0.1, h = (-K + Math.sqrt(K * K + 4 * K * c)) / 2;
  assert.equal(Math.round(100 * h / c), 1);
  assert.match(chain[2].text.vi, /0,1 mol\/L.*100 phân tử mới có 1/);
  assert.equal(count(chain[2].svg, /class="split"/g), 100 + 1);
  assert.equal(count(chain[2].svg, /class="whole"/g), 99);
  assert.deepEqual(Q['c9aa-c1'].options.map((o) => /–COOH$/.test(o.text.vi)), [true, false, false, false]);
});

test('learning part: limits, warnings, myths, safety, terms', () => {
  const calls = blocks.filter((b) => b.type === 'callout');
  assert.equal(calls.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(calls.filter((b) => b.kind === 'warning').length, 2);
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(lesson.steps.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(lesson.steps.hook.reveal[l])));
  const all = JSON.stringify(lesson.steps);
  assert.ok(/Javel, khí chlorine/.test(all) && /chlorine gas/.test(all));
  assert.match(H.right(Q['c9aa-a1'], 'vi'), /Rút điện.*nguội.*tráng sạch/);
  assert.match(lesson.steps.apply.mission.vi, /đừng đậy nắp.*không nếm, không trộn/);
  assert.ok(!/SGK|textbook|Bài \d|Lesson \d/i.test(all));
  assert.ok(!/(?<!semi-)synthetic fib/i.test(all) && /artificial \(semi-synthetic\) fibres/.test(all));
  assert.equal(new Set(chain.map((c) => c.svg)).size, 11);
});

/* ---------- pictures ---------- */
test('figures: atoms, bonds and rule 91', () => {
  assert.deepEqual(['C', 'H', 'O'].map((s) => count(chain[0].svg, new RegExp('class="atom ' + s + '"', 'g'))), [2, 4, 2]);
  assert.equal(count(chain[0].svg, /class="bond"/g), 6 + 2);
  assert.deepEqual(atoms('CH₃–COOH'), { C: 2, H: 4, O: 2 });
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps);
  assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ---------- widget ---------- */
const LIST = { drop: model.DROP, ester: model.ESTER }, TASK = { drop: 'c9aa-t1', ester: 'c9aa-t2' };
test('widget model: five reagents, esters made of the two parts', () => {
  assert.equal(model.react('litmus').id, 'litmus');
  [['mg', 'H₂'], ['cuo', 'Cu'], ['naoh', 'CH₃COONa'], ['caco3', 'CO₂']].forEach(([k, s]) => assert.ok(model.react(k).eq.includes(s)));
  model.DROP.filter((c) => c.gas).forEach((c) => assert.ok(c.options[c.answer].vi.includes(c.gas) && model.react(c.id).eq.includes(c.gas)));
  model.ESTER.filter((c) => !c.none).forEach((c) => {
    assert.ok(balanced(c.acid + ' + ' + c.alcohol + ' ⇌ ' + c.a + c.o + ' + H₂O'), c.id);
    assert.ok(balanced(c.acid + ' → ' + c.a + ' + OH') && balanced(c.alcohol + ' → H + ' + c.o), c.id);
    if (!c.back && !c.long) assert.deepEqual(Array.from(c.options, (o) => o.vi === c.a + c.o), [0, 1, 2].map((i) => i === c.answer), c.id);
  });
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
      assert.doesNotMatch(before, /class="(after|bubble)"/);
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
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'drop', 0, wrong(model.DROP[0])); assert.notEqual(mark(x, 'drop', 0), 'lock');   // negative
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
test('widget pictures: rule 91, gas only where there is gas', () => {
  states.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  model.DROP.forEach((c) => assert.equal(/class="bubble"/.test(states.find((s) => s[0] === 'drop ' + c.id + ' after')[1]), !!c.gas, c.id));
});
test('no answer is readable before its question', () => {
  H.checkSeenBefore(lesson, states.map((s) => s[2]), 'c9aa-p2');
});
