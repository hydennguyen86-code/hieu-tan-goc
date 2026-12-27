'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b10-cell';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b10ce-c1': 1, 'b10ce-c2': 2, 'b10ce-p1': 3, 'b10ce-p2': 2, 'b10ce-p3': 1, 'b10ce-p6': 0, 'b10ce-a1': 0, 'b10ce-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b10ce-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['b10ce-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['b10ce-a3'].model.vi.length <= 280, String(Q['b10ce-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'b10-cell'[^\n]*'(b10ce-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['b10ce-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['b10ce-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const z = first(vi('p4'), /đại (\d+) lần/g), mm = first(vi('p4'), /dài (\d+) mm/g); near(mm * 1000 / z, Q['b10ce-p4'].answer); near(mm / z, Q['b10ce-p4'].commonErrors[0].value); assert.ok(Math.abs(z / mm - Q['b10ce-p4'].commonErrors[1].value) < 1);
  const s = nums(vi('p6'), /cạnh (\d+)/g); assert.deepEqual(optNum('p6'), [Math.pow(s[1] / s[0], 3), Math.pow(s[1], 2), 3 * s[1], s[1]]);
  const k = first(vi('c1'), /gấp (\d+)/g); assert.equal(k * k / (k * k * k), 1 / 3);
});

test(ID + ': the photos glow where their description says', () => {
  const g = [...Q['b10ce-p5'].figure.svg.matchAll(/class="glow" cx="(\d+)" cy="(\d+)"/g)].map((m) => [+m[1], +m[2]]); assert.equal(g.length, 12);
  const y = [0, 1, 2, 3].map((i) => (g[3 * i][1] + g[3 * i + 1][1] + g[3 * i + 2][1]) / 3); assert.ok(y[1] < y[3] && y[3] < y[0] && y[0] < y[2]);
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
const TASKS = ['b10ce-t1', 'b10ce-t2'];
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
test(ID + ': widget answers follow from counting faces and from the job of each part', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.BOXES.forEach((c) => { assert.equal(c.keys[c.answer], M.found(c), c.id); let f = 0; for (let x = 0; x < c.a; x++) for (let y = 0; y < c.b; y++) for (let z = 0; z < c.c; z++) f += (x === 0) + (x === c.a - 1) + (y === 0) + (y === c.b - 1) + (z === 0) + (z === c.c - 1); assert.equal(f / (c.a * c.b * c.c), M.found(c), c.id); assert.equal((M.box(0, 0, c.a, c.b, c.c, 10).match(/class="face"/g) || []).length, f / 2, c.id); });
  M.SICK.forEach((c) => assert.equal(c.answer, M.found(c), c.id));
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
  H.checkSeenBefore(lesson, states(), 'b10ce-a1');
});
