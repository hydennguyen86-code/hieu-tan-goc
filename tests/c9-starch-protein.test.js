'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-starch-protein';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson);
const KL = load({ lessons: [ID] }).KL, model = KL.widgets['c9-starch-protein/iodine-test'].model;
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
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'chk2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].map((k) => ['c9sp-' + k, 0])));
  H.checkBalance(lesson);
  assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(lesson.steps.hook.answer, 0);
  assert.equal(lesson.steps.review.cards.length, 6);
});

test('equations balanced; the hydrolysis holds for any n', () => {
  const text = JSON.stringify([lesson.steps, model.IODINE, model.PROTEIN]), eqs = [...new Set(text.match(EQ))].filter((e) => !/[ₙn]/.test(e));
  assert.ok(eqs.includes('C₆H₁₂O₆ + Ag₂O → C₆H₁₂O₇ + 2Ag'), eqs.join(' | '));
  eqs.forEach((e) => assert.ok(balanced(e), e));
  const hyd = '(C₆H₁₀O₅)ₙ + nH₂O → nC₆H₁₂O₆', put = (e, n) => e.replace('ₙ', String(n).replace(/\d/g, (d) => SUB[d])).replace(/n(?=[HC])/g, String(n));
  assert.equal(text.split(hyd).length - 1 >= 4, true);
  [3, 50, 1000].forEach((n) => assert.ok(balanced(put(hyd, n)), 'n = ' + n));
  assert.equal(balanced(put('(C₆H₁₀O₅)ₙ + H₂O → nC₆H₁₂O₆', 50)), false);   // negative
  assert.ok(H.svgWords(chain[5].svg, 'vi').includes('(C₆H₁₀O₅)ₙ + nH₂O → · nC₆H₁₂O₆'));
  assert.ok(lesson.steps.review.cards[2].back.vi.includes(hyd));
});

test('p6: mass of glucose from the atoms, and where each wrong number comes from', () => {
  const p = Q['c9sp-p6'], M = { H: 1, C: 12, O: 16 }, mass = (f) => { const a = atoms(f); return Object.keys(a).reduce((s, k) => s + a[k] * M[k], 0); };
  assert.match(p.prompt.vi, /^Giả sử.*H = 1, C = 12, O = 16/);
  const m = Number(p.prompt.vi.match(/(\d+) g/)[1]), unit = mass('C₆H₁₀O₅'), glu = mass('C₆H₁₂O₆');
  assert.deepEqual([unit, glu, mass('H₂O')], [162, 180, 18]);
  const want = [m * glu / unit, m, m * unit / glu, glu];
  assert.deepEqual(want.map((x) => Math.round(x * 10) / 10), [360, 324, 291.6, 180]);
  p.options.forEach((o, i) => assert.equal(o.text.en, String(Math.round(want[i] * 10) / 10) + ' g'));
  assert.ok(p.explain.vi.includes('36 g') && want[0] - m === m / unit * mass('H₂O'));
});

test('learning part: limits, warnings, myths, safety, facts', () => {
  const calls = blocks.filter((b) => b.type === 'callout'), all = JSON.stringify([lesson.steps, model.IODINE, model.PROTEIN]);
  assert.equal(calls.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(calls.filter((b) => b.kind === 'warning').length, 1);
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(lesson.steps.hook.reveal[l]) <= 60));
  assert.ok(!/SGK|textbook|Bài \d|Lesson \d|béo phì|\bobes|giảm cân|cân nặng|body weight/i.test(all));
  assert.match(calls.find((b) => b.kind === 'warning').text.vi, /Iodine hại mắt.*không được nếm.*ở trường, có thầy cô/);
  assert.match(calls[0].text.vi, /đồng phân.*Sai\..*n khác nhau/);
  assert.match(chain[10].text.vi, /đông tụ, còn liên kết peptide vẫn nguyên/);
  assert.match(lesson.steps.review.cards[5].back.vi, /Thầy cô đốt.*phòng thí nghiệm/);
  assert.match(lesson.steps.explore.intro.vi, /không làm thật ở nhà/);
  assert.doesNotMatch(lesson.steps.apply.mission.vi, /đốt|đun|iodine|acid/);
  assert.equal(new Set(chain.map((c) => c.svg)).size, 14);
  /* a1: only the first item is an animal (protein) fibre */
  assert.deepEqual(Q['c9sp-a1'].options.map((o) => /len|lụa|tơ tằm/.test(o.text.vi)), [true, false, false, false]);
});

/* ---------- pictures ---------- */
test('figures: units counted, nothing lost when a chain is cut, rule 91', () => {
  const G = /class="glu"/g, A = /<polygon class="amino" points="([^"]+)"/g;
  /* starch: a coil, six glucose units a turn, three turns; cellulose: three straight chains */
  assert.equal(count(chain[3].svg, G), 6 * 3 + 7 * 3);
  assert.equal(count(chain[3].svg, /class="straight"/g), 3);
  assert.equal(count(chain[3].svg, /class="coil"/g), 1);
  /* the coil is drawn open: no two of its units touch */
  const at = [...chain[3].svg.matchAll(/class="glu" points="([^"]+)"/g)].slice(0, 18).map((m) => m[1].split(' ').map((p) => p.split(',').map(Number)).reduce((s, p) => [s[0] + p[0] / 6, s[1] + p[1] / 6], [0, 0]));
  at.forEach((a, i) => at.slice(i + 1).forEach((b) => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) > 16)));
  assert.equal(count(chain[5].svg, G), 4 + 4);
  const kinds = [...chain[9].svg.matchAll(A)].map((m) => m[1].split(' ').length);
  assert.deepEqual(kinds.slice(0, 6), kinds.slice(6));
  assert.equal(new Set(kinds).size, 4);
  /* iodine: blue only inside the coil (within 30 of its axis y = 62), brown only by the cellulose */
  const drops = [...chain[4].svg.matchAll(/class="iodine" cx="[\d.]+" cy="([\d.]+)" r="9" fill="(#\w+)"/g)];
  assert.equal(drops.length, 8);
  drops.forEach((m) => assert.equal(Math.abs(+m[1] - 62) < 30, m[2] === '#4338ca'));
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps);
  assert.ok(figs.length >= 22);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ---------- widget ---------- */
const LIST = { iodine: model.IODINE, protein: model.PROTEIN }, TASK = { iodine: 'c9sp-t1', protein: 'c9sp-t2' };
test('widget model: iodine tells starch from cellulose, protein and sugar', () => {
  Object.entries({ rice: true, potato: true, bread: true, cotton: false, 'egg-white': false, 'sugar-water': false }).forEach(([f, blue]) => assert.equal(model.iodineBlue(f), blue, f));
  model.IODINE.filter((c) => c.id !== 'i3').forEach((c) => assert.equal(/^Xanh tím$/.test(c.options[c.answer].vi), c.end === 'blue', c.id));
  assert.deepEqual(Array.from(model.IODINE.filter((c) => c.end === 'blue'), (c) => c.id), ['i1', 'i3', 'i4']);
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
      assert.doesNotMatch(before, /class="(after|lump|amino|smell)"/);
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
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'iodine', 0, wrong(model.IODINE[0])); assert.notEqual(mark(x, 'iodine', 0), 'lock');   // negative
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
  model.IODINE.forEach((c) => assert.ok(after(c.id).includes(c.end === 'blue' ? '#4338ca' : '#d97706'), c.id));
  model.PROTEIN.forEach((c) => {
    assert.equal(/class="lump"/.test(after(c.id)), /[Vv]ón/.test(c.options[c.answer].vi), c.id);
    assert.equal(/class="amino"/.test(after(c.id)), c.id === 'p5');
    assert.equal(/class="smell"/.test(after(c.id)), c.id === 'p3');
  });
});
test('no answer is readable before its question', () => {
  H.checkSeenBefore(lesson, states.map((s) => s[2]), 'c9sp-p2');
});
