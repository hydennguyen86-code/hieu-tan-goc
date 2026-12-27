'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c10-halogens';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c10ha-c1': 1, 'c10ha-c2': 2, 'c10ha-p1': 3, 'c10ha-p2': 2, 'c10ha-p3': 1, 'c10ha-p6': 0, 'c10ha-a1': 0, 'c10ha-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c10ha-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['c10ha-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['c10ha-a3'].model.vi.length <= 280, String(Q['c10ha-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'c10-halogens'[^\n]*'(c10ha-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['c10ha-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['c10ha-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const V = first(vi('p4'), /(\d+) m³/g), c = first(vi('p4'), /(\d,\d) mg/g); near(V * 1000 * c / 1000, Q['c10ha-p4'].answer); assert.deepEqual(Q['c10ha-p4'].commonErrors.map((e) => e.value), [V * 1000 * c, V * c / 1000]);
  const m = first(vi('p6'), /(\d+,\d+) g AgCl/g), A = first(vi('p6'), /AgCl = (\d+,\d)/g), N = first(vi('p6'), /NaCl = (\d+,\d)/g), o = optNum('p6'); near(o[0], m / A * N); near(o[1], m); near(o[2], N); near(o[3], m / A * 35.5);
  const E = {}; [...Q['c10ha-p5'].figure.alt.vi.matchAll(/(H\w+) (\d+)/g)].forEach((x) => { E[x[1]] = +x[2]; }); const v = Q['c10ha-p5'].items.map((it) => E[it.text.vi]); assert.deepEqual(v, v.slice().sort((a, b) => b - a));
});

test(ID + ': every atom drawn has seven outer electrons and the right number of shells', () => {
  const count = (svg, k) => (svg.match(new RegExp('class="' + k + '"', 'g')) || []).length;
  assert.deepEqual([count(chain[0].svg, 'e'), count(chain[0].svg, 'shell')], [7, 2]); assert.deepEqual([count(chain[2].svg, 'e'), count(chain[2].svg, 'shell')], [14, 6]); assert.deepEqual([count(Q['c10ha-a3'].figure.svg, 'e'), count(Q['c10ha-a3'].figure.svg, 'shell')], [14, 5]);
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
const TASKS = ['c10ha-t1', 'c10ha-t2'];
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
test(ID + ': widget answers follow from electronegativity and the silver table', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.DISP.concat(M.TESTS).forEach((c) => assert.equal(c.answer, M.found(c), c.id));
  M.DISP.forEach((c) => assert.ok(c.salt.includes(c.y), c.id)); M.TESTS.forEach((c) => assert.ok(c.salt.includes(c.ion), c.id));
  const w = H.mount(); M.TESTS.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); assert.ok(!w.svg().includes('class="ppt"')); press(w, 'pick', c.answer); assert.equal(w.svg().includes('class="ppt"'), c.answer < 2, c.id); });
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
  H.checkSeenBefore(lesson, states(), 'c10ha-a1');
});
