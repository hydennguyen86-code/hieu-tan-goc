'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c10-enthalpy';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c10eh-c1': 1, 'c10eh-c2': 2, 'c10eh-p1': 3, 'c10eh-p2': 2, 'c10eh-p3': 1, 'c10eh-p6': 0, 'c10eh-a1': 0, 'c10eh-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c10eh-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['c10eh-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['c10eh-a3'].model.vi.length <= 280, String(Q['c10eh-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'c10-enthalpy'[^\n]*'(c10eh-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['c10eh-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['c10eh-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const B = model().BE, per = first(vi('p4'), /(\d+) kJ/g), need = nums(vi('p4'), /(\d+) kJ/g)[1], M = first(vi('p4'), /CH₄ = (\d+)/g); near(need / per * M, Q['c10eh-p4'].answer);
  near(Q['c10eh-p4'].commonErrors[0].value, need / per); assert.ok(Math.abs(per / need * M - Q['c10eh-p4'].commonErrors[1].value) < 0.1);
  const n = nums(Q['c10eh-p6'].figure.alt.vi, /(\d{3})/g), s = n[0] + n[1] - n[2] - n[3]; assert.equal(n[1], B['Cl–Cl']); assert.equal(n[3], B['H–Cl']);
  const got = Q['c10eh-p6'].options.map((o) => +o.text.vi.replace('−', '-').replace(' kJ', '')); assert.deepEqual(got, [s, -s, s - n[0], s + n[3]]);
  assert.equal(612 + B['H–H'], 1048); assert.equal(347 + 2 * 413, 1173); assert.ok(vi('p1').includes('+125'));
  const heat = { 'C₂H₅OH': 1367 / 46, 'C₃H₈': 2220 / 44, 'CH₄': 890 / 16, 'H₂': 286 / 2 }, o = Q['c10eh-p5'].items.map((it) => heat[it.text.vi.split(',')[0]]); assert.deepEqual(o, o.slice().sort((a, b) => a - b)); assert.deepEqual(o.map(Math.round), [30, 50, 56, 143]);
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
const TASKS = ['c10eh-t1', 'c10eh-t2'];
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
test(ID + ': widget answers follow from the bond energies', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.FEELS.forEach((c) => assert.equal(c.answer, M.found(c), c.id));
  M.SUMS.forEach((c) => { assert.equal(c.keys[c.answer], M.found(c), c.id);
    const count = (l) => { const t = {}; l.forEach((b) => b[0].split(/[–=≡]/).forEach((a) => { t[a] = (t[a] || 0) + b[1]; })); return t; }, a = count(c.broken), b = count(c.made), val = { H: 1, Cl: 1, F: 1, Br: 1, I: 1, O: 0, N: 0 };
    Object.keys(a).filter((k) => val[k]).forEach((k) => assert.equal(a[k], b[k], c.id + ' ' + k)); });
  const w = H.mount(); M.SUMS.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); assert.ok(!w.svg().includes('class="bar"')); press(w, 'pick', c.answer); const h = nums(w.svg(), /class="bar"[^>]*height="([\d.]+)"/g); assert.ok(Math.abs(h[0] / h[1] - M.tot(c.broken) / M.tot(c.made)) < 0.01, c.id); });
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
  H.checkSeenBefore(lesson, states(), 'c10eh-a1');
});
