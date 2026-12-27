'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c11-ph';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c11ph-c1': 1, 'c11ph-c2': 2, 'c11ph-p1': 3, 'c11ph-p2': 2, 'c11ph-p3': 1, 'c11ph-p6': 0, 'c11ph-a1': 0, 'c11ph-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c11ph-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['c11ph-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['c11ph-a3'].model.vi.length <= 280, String(Q['c11ph-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'c11-ph'[^\n]*'(c11ph-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['c11ph-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['c11ph-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const n = (s) => +s.replace(',', '.'), sup = (s) => +[...s].map((c) => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).map((i) => i === 0 ? '-' : i - 1).join('');
  const [cb, ca] = [...vi('p4').matchAll(/(\d,\d) M/g)].map((m) => n(m[1])), V = +vi('p4').match(/(\d+) mL/)[1];
  near(Q['c11ph-p4'].answer, ca * V / cb); near(Q['c11ph-p4'].commonErrors[0].value, V * cb / ca); near(Q['c11ph-p4'].commonErrors[1].value, V);
  const oh = Math.round(Math.log10(n(vi('p6').match(/= (0,\d+) M/)[1]))), o = Q['c11ph-p6'].options.map((x) => +x.text.vi.match(/\d+/)[0]); assert.deepEqual([o[0], o[1], o[2]], [14 + oh, -oh, 14 - oh]);
  const c = {}; [...Q['c11ph-p5'].figure.alt.vi.matchAll(/([HKMN]): \[(H⁺|OH⁻)\] = 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)].forEach((m) => { c[m[1]] = m[2] === 'H⁺' ? -sup(m[3]) : 14 + sup(m[3]); }); assert.deepEqual(c, { H: 3, K: 9, M: 1, N: 11 });
  assert.equal(Object.keys(c).sort((x, y) => c[x] - c[y]).join(''), Q['c11ph-p5'].items.map((x) => x.text.vi.slice(-1)).join('')); assert.ok(Math.abs(10 ** 0.1 - 1.26) < 0.002);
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
const TASKS = ['c11ph-t1', 'c11ph-t2'];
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
test(ID + ': pH worked out from the solutions agrees with the answers', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.MORES.concat(M.TURNS).forEach((c) => assert.equal(c.answer, M.found(c), c.id));
  near(M.ph(['strong', -3]), 3); near(M.ph(['base', -2]), 12); near(M.ph(['water', 0]), 7); assert.ok(M.ph(['weak', -1]) > 2.8 && M.ph(['weak', -1]) < 2.95);
  const w = H.mount(), read = () => w.svg().match(/data-h="([\d.;]+)"/)[1].split(';').map(Number);
  M.MORES.forEach((c, i) => { press(w, 'mode', 0); press(w, 'case', i); press(w, 'pick', c.answer); const [a, b] = read(); assert.equal(c.answer, a === b ? 2 : a < b ? 0 : 1, c.id); });
  M.TURNS.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); press(w, 'pick', c.answer); const [a, b] = read(); assert.equal(c.answer, a === b ? 2 : b > a ? 0 : 1, c.id); });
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
  H.checkSeenBefore(lesson, states(), 'c11ph-a1');
});
