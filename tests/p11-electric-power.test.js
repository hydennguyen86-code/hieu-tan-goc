'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p11-electric-power';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p11ep-c1': 1, 'p11ep-c2': 2, 'p11ep-p1': 3, 'p11ep-p2': 2, 'p11ep-p3': 1, 'p11ep-p6': 0, 'p11ep-a1': 0, 'p11ep-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p11ep-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p11ep-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p11ep-a3'].model.vi.length <= 280, String(Q['p11ep-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p11-electric-power'[^\n]*'(p11ep-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p11ep-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p11ep-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const all = (s, u) => [...s.matchAll(new RegExp('(\\d+(?:,\\d+)?)\\s' + u, 'g'))].map((m) => +m[1].replace(',', '.'));
  const [E] = all(vi('p4'), 'V'), [r, R] = all(vi('p4'), 'Ω'), I = E / (R + r);
  near(Q['p11ep-p4'].answer, I * I * R); near(Q['p11ep-p4'].commonErrors[0].value, E * I); near(Q['p11ep-p4'].commonErrors[1].value, E * E / R); near(R / (R + r), 0.75);
  const [P] = all(vi('p6'), 'W'), o = Q['p11ep-p6'].options.map((x) => parseInt(x.text.vi, 10)); [P / 100, P / 10, P, P * 10].forEach((v, i) => near(o[i], v));
  const [Pa, Pb] = all(vi('c1'), 'W'), [Un, U] = all(vi('c1'), 'V'), ra = Un * Un / Pa, rb = Un * Un / Pb; near(rb / ra, 4); near(U * rb / (ra + rb), 176);
  const [Uf] = all(vi('p1'), 'V'), [If] = all(vi('p1'), 'A'), [Rf] = all(vi('p1'), 'Ω'); near(Uf * Uf / Rf, 36); near(Uf * If, 6); near(If * If * Rf, 1);
  const c = {}; [...Q['p11ep-p5'].figure.alt.vi.matchAll(/([HKMN]): (\d+) V, (\d+) A/g)].forEach((m) => { c[m[1]] = m[2] * m[3]; }); assert.equal(Object.keys(c).sort((x, y) => c[y] - c[x]).join(''), Q['p11ep-p5'].items.map((x) => x.text.vi.slice(-1)).join(''));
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
const TASKS = ['p11ep-t1', 'p11ep-t2'];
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
test(ID + ': heat worked out from the circuit agrees with the answers', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.PAIRS.concat(M.CHANGES).forEach((c) => assert.equal(c.answer, M.found(c), c.id));
  M.PAIRS.forEach((c) => { const [a, b] = M.pair(c); near(a / b, c.way === 'row' ? c.ra / c.rb : c.rb / c.ra); });
  const w = H.mount(), bars = () => w.svg().match(/data-h="([\d;]+)"/)[1].split(';').map(Number);
  [M.PAIRS, M.CHANGES].forEach((L, g) => L.forEach((c, i) => { press(w, 'mode', g); press(w, 'case', i); press(w, 'pick', c.answer); const [a, b] = bars(), d = g ? b - a : a - b; assert.equal(c.answer, d === 0 ? 2 : d > 0 ? 0 : 1, c.id); }));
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
  H.checkSeenBefore(lesson, states(), 'p11ep-a1');
});
