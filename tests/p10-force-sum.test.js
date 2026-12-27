'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-force-sum';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10fs-c1': 1, 'p10fs-c2': 2, 'p10fs-p1': 3, 'p10fs-p2': 2, 'p10fs-p3': 1, 'p10fs-p6': 0, 'p10fs-a1': 0, 'p10fs-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10fs-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10fs-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10fs-a3'].model.vi.length <= 280, String(Q['p10fs-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-force-sum'[^\n]*'(p10fs-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10fs-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10fs-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
const add = (a, b, deg) => Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(deg * Math.PI / 180));
test(ID + ': answers recomputed from the prompts', () => {
  const [a1, b1] = nums(vi('c1'), /(\d+) N/g), lo = add(a1, b1, 180), hi = add(a1, b1, 0); assert.deepEqual(optNum('c1').map((n) => n >= lo - 1e-9 && n <= hi + 1e-9), [true, false, true, true]);
  const c2 = first(vi('c2'), /kéo (\d+) N/g); assert.equal(H.right(Q['p10fs-c2'], 'vi'), c2 + ' N, hướng sang phải');
  const [a4, b4] = nums(vi('p4'), /(\d+) kN/g); near(add(a4, b4, 90), Q['p10fs-p4'].answer); assert.deepEqual(Q['p10fs-p4'].commonErrors.map((x) => x.value), [a4 + b4, a4 - b4]);
  const angle = {}, n5 = first(vi('p5'), /(\d+) N/g), w = H.svgWords(Q['p10fs-p5'].figure.svg, 'vi'); Array.from(w.matchAll(/(\d+)° · ([A-D])/g), (m) => { angle[m[2]] = add(n5, n5, Number(m[1])); });
  assert.deepEqual(Q['p10fs-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(angle).sort((a, b) => angle[a] - angle[b])); assert.deepEqual(['C', 'D', 'A', 'B'].map((k) => Math.round(angle[k])), nums(Q['p10fs-p5'].explain.vi, /(\d+) N/g));
  const P6 = first(vi('p6'), /nặng (\d+) N/g), d6 = first(vi('p6'), /(\d+)°/g) * Math.PI / 180; assert.deepEqual(optNum('p6'), [P6 * Math.sin(d6), P6 * Math.cos(d6), P6, P6 / Math.sin(d6)].map((x) => Math.round(x)));
  const P2 = first(vi('a2'), /nặng (\d+) N/g), up = first(vi('a2'), /(\d+) cm/g) / 100, T = P2 / 2 / up; assert.deepEqual(optNum('a2'), [P2 / 2, T * Math.sqrt(1 - up * up), P2 / up, T].map((x) => Math.round(x)));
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
const TASKS = ['p10fs-t1', 'p10fs-t2'];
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
test(ID + ': widget answers follow from the forces', () => {
  const M = copy(model()); assert.notDeepEqual(answers(0), answers(1));
  const polar = ([n, d]) => [n * Math.cos(d * Math.PI / 180), n * Math.sin(d * Math.PI / 180)];
  M.ADD.forEach((c) => { const a = polar(c.a), b = polar(c.b); near(Math.hypot(a[0] + b[0], a[1] + b[1]), c.keys[c.answer]); assert.equal(new Set(c.keys).size, 3); });
  M.HOLD.forEach((c) => { const still = c.keys.map((k) => c.f.reduce((s, f) => s + f[0], k[0]) === 0 && c.f.reduce((s, f) => s + f[1], k[1]) === 0); assert.deepEqual(still, [0, 1, 2].map((i) => i === c.answer), c.id); });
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
  H.checkSeenBefore(lesson, states(), 'p10fs-a1');
});
