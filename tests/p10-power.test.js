'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-power';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10pw-c1': 1, 'p10pw-c2': 2, 'p10pw-p1': 3, 'p10pw-p2': 2, 'p10pw-p3': 1, 'p10pw-p6': 0, 'p10pw-a1': 0, 'p10pw-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10pw-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10pw-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10pw-a3'].model.vi.length <= 280, String(Q['p10pw-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-power'[^\n]*'(p10pw-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10pw-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10pw-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
const plain = (s) => s.replace(/(\d)[ \u00a0](?=\d{3})/g, '$1');
const bigNum = (id) => Q['p10pw-' + id].options.map((o) => Number(plain(o.text.vi).replace(' J', '').replace('\u00a0J', '')));
test(ID + ': answers recomputed from the prompts', () => {
  const p4 = vi('p4'), m = first(p4, /(\d+) kg/g), h = first(p4, /(\d+) m trong/g), t = first(p4, /(\d+) s\./g), g = first(p4, /g = (\d+)/g);
  near(m * g * h / t, Q['p10pw-p4'].answer); assert.deepEqual(Q['p10pw-p4'].commonErrors.map((x) => x.value), [m * g * h, m * h / t]);
  const E = first(plain(vi('p6')), /(\d+) J/g), H1 = first(vi('p6'), /(\d+)%/g); [E * (1 - H1 / 100), E * H1 / 100, E - H1, E * (1 + H1 / 100)].forEach((x, i) => near(bigNum('p6')[i], x));
  const v = first(vi('a2'), /(\d+) m\/s/g), F = first(vi('a2'), /(\d+) N/g), H2 = first(vi('a2'), /(\d+)%/g) / 100; [F * v, F * v * H2, F * v * (1 + H2), F * v / H2].forEach((x, i) => near(bigNum('a2')[i], x));
  const P = Q['p10pw-p5'].items.map((it) => { const n = it.text.vi.match(/\d+/g).map(Number); return / J /.test(it.text.vi) ? n[0] / n[1] : n[0] * n[1]; }); assert.deepEqual(P, [20, 30, 60, 80]);
});

test(ID + ': the gear picture keeps F x v fixed, and bands are split as labelled', () => {
  const s = chain.map((c) => c.svg).join(' '), g = Array.from(s.matchAll(/data-f="(\d+)" data-v="(\d+)"/g), (m) => m[1] * m[2]); assert.equal(g.length, 2); assert.equal(g[0], g[1]);
  assert.ok(Q['p10pw-p6'].figure.svg.includes('data-part="0.4"'));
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
const TASKS = ['p10pw-t1', 'p10pw-t2'];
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
test(ID + ': widget answers follow from power and energy', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.DUELS.forEach((c) => { const a = M.power(c.a), b = M.power(c.b); assert.equal(a > b ? 0 : a < b ? 1 : 2, c.answer, c.id); });
  M.FLOWS.forEach((c) => { assert.equal(c.keys[c.answer], M.found(c), c.id); assert.ok(c.u < c.e); });
  const w = H.mount(); M.FLOWS.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); press(w, 'pick', c.answer); assert.ok(w.svg().includes('data-n="' + M.found(c) + '"'), c.id); });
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
  H.checkSeenBefore(lesson, states(), 'p10pw-a1');
});
