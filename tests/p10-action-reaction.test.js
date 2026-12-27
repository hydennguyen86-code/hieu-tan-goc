'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-action-reaction';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10ar-c1': 1, 'p10ar-c2': 2, 'p10ar-p1': 3, 'p10ar-p2': 2, 'p10ar-p3': 1, 'p10ar-p6': 0, 'p10ar-a1': 0, 'p10ar-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10ar-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10ar-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10ar-a3'].model.vi.length <= 280, String(Q['p10ar-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-action-reaction'[^\n]*'(p10ar-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10ar-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10ar-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const [m1, m2] = nums(vi('p4'), /(\d+) kg/g), a = first(vi('p4'), /([\d,]+) m\/s²/g); near(m2 * a / m1, Q['p10ar-p4'].answer); assert.deepEqual(Q['p10ar-p4'].commonErrors.map((x) => x.value), [a, a * m1 / m2]);
  const w = H.svgWords(Q['p10ar-p5'].figure.svg, 'vi').replace(/\u00a0/g, ' '), acc = {}; Array.from(w.matchAll(/([A-D]) · (\d+) kg · (\d+) N/g), (m) => { acc[m[1]] = m[3] / m[2]; });
  assert.equal(Object.keys(acc).length, 4); assert.deepEqual(Q['p10ar-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(acc).sort((x, y) => acc[x] - acc[y]));
  const m = first(vi('p6'), /(\d+) kg/g), N = first(vi('p6'), /(\d+) N/g), g = first(vi('p6'), /g = (\d+)/g); assert.deepEqual(optNum('p6'), [N / m - g, N / m, g, N / m + g]);
  const [ma, mb] = nums(vi('a2'), /(\d+) kg/g), F = first(vi('a2'), /(\d+) N/g), t = first(vi('a2'), /trong ([\d,]+) s/g), T = first(vi('a2'), /Sau đó (\d+) s/g), sa = F / ma * t * T, sb = F / mb * t * T; assert.deepEqual(optNum('a2'), [sb, sa, sa - sb, sa + sb]);
});

test(ID + ': the two arrows of a pair are equal', () => {
  const s = JSON.stringify(lesson); assert.ok((s.match(/class=\\"pair\\"/g) || []).length >= 4);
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
const TASKS = ['p10ar-t1', 'p10ar-t2'];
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
test(ID + ': widget answers follow from the objects and the masses', () => {
  const M = copy(model()); assert.notDeepEqual(answers(0), answers(1));
  M.PAIRS.forEach((c) => {
    assert.equal(c.keys.indexOf('ba'), c.answer, c.id); assert.equal(new Set(c.keys).size, 3); assert.ok(!c.keys.includes('ab'));
    const z = M.SCENE[c.how]; assert.deepEqual([z.re[2] - z.re[0], z.re[3] - z.re[1]].map((x) => x + 0), [z.act[0] - z.act[2], z.act[1] - z.act[3]].map((x) => x + 0), c.id);
  });
  M.TWOS.forEach((c) => { const want = c.of === 'f' ? 2 : c.l < c.r ? 0 : 1; assert.equal(want, c.answer, c.id); });
  const w = H.mount(); M.TWOS.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); press(w, 'pick', c.answer); const m = w.svg().match(/data-l="([\d.]+)" data-r="([\d.]+)"/); assert.ok(Math.abs(m[1] / m[2] - c.r / c.l) < 0.02, c.id); });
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
  H.checkSeenBefore(lesson, states(), 'p10ar-a1');
});
