'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c10-orbitals';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c10or-c1': 1, 'c10or-c2': 2, 'c10or-p1': 3, 'c10or-p2': 2, 'c10or-p3': 1, 'c10or-p6': 0, 'c10or-a1': 0, 'c10or-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c10or-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['c10or-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['c10or-a3'].model.vi.length <= 280, String(Q['c10or-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'c10-orbitals'[^\n]*'(c10or-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['c10or-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['c10or-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const totalOf = (s) => Array.from(s.matchAll(/\d[spdf]([⁰¹²³⁴-⁹]+)/g), (m) => Number(Array.from(m[1], (c) => SUP.indexOf(c)).join(''))).reduce((a, b) => a + b, 0);
test(ID + ': answers recomputed from the filling rule', () => {
  const M = model(), last = (Z) => { const f = M.fill(Z).filter((l) => l.n); return f[f.length - 1]; }, single = (Z) => M.fill(Z).flatMap((l) => l.boxes).filter((b) => b.length === 1).length;
  assert.equal(totalOf(vi('p1')), 18); assert.deepEqual([last(17).name, last(17).n], ['3p', 5]);
  const Z = Q['c10or-p4'].answer; assert.deepEqual([last(Z).name, last(Z).n], ['3p', 2]); near(Q['c10or-p4'].commonErrors[0].value, 2); near(Q['c10or-p4'].commonErrors[1].value, Z - 2);
  assert.deepEqual(Q['c10or-p5'].items.map((it) => single(first(it.text.vi, /Z = (\d+)/g))), [0, 1, 2, 3]);
  const orb = vi('p6').match(/lượt ([\d; ]+) orbital/)[1].split(';').map(Number), sum = orb.reduce((a, b) => a + b, 0); assert.deepEqual(optNum('p6'), [2 * sum, sum, 2 * orb[3], 2 * (orb[0] + orb[1])]);
  assert.equal(M.LEVELS.slice(0, 5).reduce((a, l) => a + l[2], 0), 9); [1, 4, 9, 16].forEach((n, i) => assert.equal(n, (i + 1) ** 2));
});

test(ID + ': every filled box in the lesson obeys the rules, except the one marked wrong', () => {
  const sets = H.allSvgs(lesson).flatMap(([, svg]) => Array.from(svg.matchAll(/data-e="([ud]*)"/g), (m) => m[1])); assert.ok(sets.length > 60);
  assert.equal(sets.filter((s) => s === 'uu').length, 2); assert.ok(sets.every((s) => ['', 'u', 'ud', 'uu'].includes(s)));
  chain.forEach((c) => { if (/1s² 2s² 2p⁶ 3s² 3p³/.test(H.svgWords(c.svg, 'vi'))) assert.equal(totalOf(H.svgWords(c.svg, 'vi')), 15); });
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
const TASKS = ['c10or-t1', 'c10or-t2'];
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
test(ID + ': widget answers follow from the filling rule and the box rules', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.FILLS.forEach((c) => { assert.equal(c.keys[c.answer], M.found(c), c.id); assert.equal(M.fill(c.o.Z).reduce((s, l) => s + l.n, 0), c.o.Z); });
  M.PLACES.forEach((c) => { assert.equal(c.answer, M.found(c), c.id); assert.equal(c.o.sets.filter((s) => M.valid(s, c.o.n)).length, 1); });
  const w = H.mount(); M.FILLS.forEach((c, i) => { press(w, 'mode', 0); press(w, 'case', i); assert.ok(!/data-e="u/.test(w.svg())); press(w, 'pick', c.answer); assert.equal(Array.from(w.svg().matchAll(/data-e="([ud]*)"/g)).reduce((s, m) => s + m[1].length, 0), c.o.Z); });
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
  H.checkSeenBefore(lesson, states(), 'c10or-a1');
});
