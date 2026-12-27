'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-drag';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10dg-c1': 1, 'p10dg-c2': 2, 'p10dg-p1': 3, 'p10dg-p2': 2, 'p10dg-p3': 1, 'p10dg-p6': 0, 'p10dg-a1': 0, 'p10dg-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10dg-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10dg-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10dg-a3'].model.vi.length <= 280, String(Q['p10dg-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-drag'[^\n]*'(p10dg-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10dg-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10dg-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
const big = (s) => s.replace(/(\d) (?=\d{3})/g, '$1');
test(ID + ': answers recomputed from the prompts', () => {
  const g = 10, p4 = big(vi('p4')), m4 = first(p4, /(\d+) kg/g), D4 = first(p4, /(\d+) N/g); near(D4 / m4 - g, Q['p10dg-p4'].answer); assert.deepEqual(Q['p10dg-p4'].commonErrors.map((x) => x.value), [D4 / m4, D4 / m4 + g]);
  const m6 = first(vi('p6'), /([\d,]+) kg/g), D6 = first(vi('p6'), /([\d,]+) N/g); [g - D6 / m6, g, g + D6 / m6, D6 / m6].forEach((x, i) => near(optNum('p6')[i], x));
  const m = first(vi('a2'), /(\d+) kg/g), a = first(vi('a2'), /([\d,]+) m\/s²\. Không/g), D = first(vi('a2'), /(\d+) N/g); [m * g, m * g + m * a, m * g - D - m * a, m * g + D + m * a].forEach((x, i) => near(optNum('a2')[i], x));
  near(Math.round(Math.sqrt(2 * g * 2000)), 200); assert.ok(Math.abs(Math.sqrt(2 * g * 4000) - 280) < 5);
});

test(ID + ': drag bars go as speed squared, arrows match the states', () => {
  const s = JSON.stringify(lesson), bars = Array.from(s.matchAll(/data-v=\\"(\d)\\"[^>]*? height=\\"([\d.]+)\\"/g), (m) => [Number(m[1]), Number(m[2])]); assert.ok(bars.length >= 4); bars.forEach((b) => assert.ok(Math.abs(b[1] - bars[0][1] * b[0] * b[0]) < 0.1));
  const why = chain.map((c) => c.svg).join(' ').replace(/\\"/g, '"'); ['data-p="800" data-d="0"', 'data-p="800" data-d="500"', 'data-p="800" data-d="800"'].forEach((k) => assert.ok(why.includes(k), k));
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
const TASKS = ['p10dg-t1', 'p10dg-t2'];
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
test(ID + ': widget answers follow from the drag model', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.FALLS.forEach((c) => assert.equal(c.d < M.W ? 0 : c.d > M.W ? 1 : 2, c.answer, c.id));
  M.RIDES.forEach((c) => { const f = M.drag(c); assert.equal(f > M.START ? 0 : f < M.START ? 1 : 2, c.answer, c.id); });
  const w = H.mount(); M.RIDES.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); press(w, 'pick', c.answer); assert.ok(w.svg().includes('data-d="' + M.drag(c) + '"'), c.id); });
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
  H.checkSeenBefore(lesson, states(), 'p10dg-a1');
});
