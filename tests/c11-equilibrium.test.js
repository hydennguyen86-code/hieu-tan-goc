'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c11-equilibrium';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c11eq-c1': 1, 'c11eq-c2': 2, 'c11eq-p1': 3, 'c11eq-p2': 2, 'c11eq-p3': 1, 'c11eq-p6': 0, 'c11eq-a1': 0, 'c11eq-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c11eq-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['c11eq-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['c11eq-a3'].model.vi.length <= 280, String(Q['c11eq-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'c11-equilibrium'[^\n]*'(c11eq-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['c11eq-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['c11eq-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const n = (s) => +s.replace(',', '.'), [h, i, hi] = [...vi('p4').matchAll(/= (\d,\d) M/g)].map((m) => n(m[1]));
  near(Q['c11eq-p4'].answer, hi * hi / (h * i)); near(Q['c11eq-p4'].commonErrors[0].value, hi / (h * i)); near(Q['c11eq-p4'].commonErrors[1].value, hi / h);
  const left = n(vi('p6').match(/còn lại (\d,\d) mol/)[1]), start = +vi('p6').match(/Cho (\d+) mol/)[1], o = Q['c11eq-p6'].options.map((x) => n(x.text.vi.replace(/[^\d,]/g, '')));
  [2 * (start - left), start - left, left, 2 * start].forEach((v, k) => near(o[k], v));
  const c = {}; [...Q['c11eq-p5'].figure.alt.vi.matchAll(/([HLMN]): A (\d+), B (\d+)/g)].forEach((m) => { c[m[1]] = m[3] / m[2]; }); assert.equal(Object.keys(c).sort((x, y) => c[y] - c[x]).join(''), Q['c11eq-p5'].items.map((x) => x.text.vi.slice(-1)).join(''));
});

test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson), bad = []; assert.ok(figs.length >= 24);
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message.split('\n')[0]); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure));
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Widget ===== */
const TASKS = ['c11eq-t1', 'c11eq-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const model = () => H.mount().model;
const answers = (g) => copy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}
test(ID + ': rates and shifts worked out by the model agree with the answers', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.FLOWS.concat(M.PUSHES).forEach((c) => assert.equal(c.answer, M.found(c), c.id));
  const w = H.mount(), sub = { '₂': 2, '₃': 3, '₄': 4 };
  M.FLOWS.forEach((c, i) => { press(w, 'mode', 0); press(w, 'case', i); press(w, 'pick', c.answer); const [a, b] = w.svg().match(/data-h="([\d;]+)"/)[1].split(';').map(Number); assert.equal(c.answer, a === b ? 2 : a > b ? 0 : 1, c.id); });
  const atoms = (side) => { const t = {}; side.split(' + ').forEach((m) => { const k = +(m.match(/^\d+/) || [1])[0]; [...m.replace(/^\d+/, '').matchAll(/([A-Z][a-z]?)([₂₃₄])?/g)].forEach((a) => { t[a[1]] = (t[a[1]] || 0) + k * (sub[a[2]] || 1); }); }); return t; };
  const count = (side) => side.split(' + ').reduce((s, m) => s + +(m.match(/^\d+/) || [1])[0], 0);
  M.PUSHES.forEach((c, i) => { const [l, r] = c.eq.split(' ⇌ '); assert.deepEqual(Object.entries(atoms(l)).sort(), Object.entries(atoms(r)).sort(), c.eq); if (c.kind === 'press') assert.deepEqual([c.left, c.right], [count(l), count(r)], c.id); press(w, 'mode', 1); press(w, 'case', i); press(w, 'pick', c.answer); const d = +w.svg().match(/data-dir="(-?\d)"/)[1]; assert.equal(c.answer, d > 0 ? 0 : d < 0 ? 1 : 2, c.id); });
});
test(ID + ': the result shows only after the guess', () => {
  const w = H.mount(), M = copy(w.model);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => { press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi)); assert.doesNotMatch(w.svg(), /class="found"/); }); });
  assert.deepEqual(w.calls, []);
});
test(ID + ': tasks need 4 right first guesses; a miss locks; never stuck; blind pressing fails', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]); assert.deepEqual(w.calls, []); guess(w, 3, a[3]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3)); assert.deepEqual(w.calls, []); [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
    for (let s = 0; s < 3; s++) for (let d = 0; d < 3; d++) { w = H.mount(); press(w, 'mode', g); a.forEach((_, i) => guess(w, i, (s + d * i) % 3)); assert.deepEqual(w.calls, [], 'step ' + s + d); w = H.mount(); press(w, 'mode', g); a.forEach((_, i) => guess(w, i, i % 2 ? d : s)); assert.deepEqual(w.calls, [], 'alternating'); }
  });
});
test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'c11eq-a1');
});
