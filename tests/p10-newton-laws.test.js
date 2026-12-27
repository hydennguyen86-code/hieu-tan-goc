'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-newton-laws';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10nl-c1': 1, 'p10nl-c2': 2, 'p10nl-p1': 3, 'p10nl-p2': 2, 'p10nl-p3': 1, 'p10nl-p6': 0, 'p10nl-a1': 0, 'p10nl-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10nl-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10nl-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10nl-a3'].model.vi.length <= 280, String(Q['p10nl-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-newton-laws'[^\n]*'(p10nl-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10nl-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10nl-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
const big = (s) => s.replace(/(\d) (?=\d{3})/g, '$1');
test(ID + ': answers recomputed from the prompts', () => {
  const p4 = big(vi('p4')), m4 = first(p4, /(\d+) kg/g), v4 = first(p4, /(\d+) m\/s/g), t4 = first(p4, /trong (\d+) s/g), a4 = v4 / t4;
  near(m4 * a4, Q['p10nl-p4'].answer); assert.deepEqual(Q['p10nl-p4'].commonErrors.map((x) => x.value), [m4 * v4, m4 / a4]);
  const w = H.svgWords(Q['p10nl-p5'].figure.svg, 'vi').replace(/\u00a0/g, ' '), acc = {}; Array.from(w.matchAll(/([A-D]) · (\d+) kg · (\d+) N/g), (m) => { acc[m[1]] = m[3] / m[2]; });
  assert.equal(Object.keys(acc).length, 4); assert.deepEqual(Q['p10nl-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(acc).sort((a, b) => acc[a] - acc[b]));
  const [e2, l2] = nums(vi('p2'), /(\d+) tấn/g), s2t = first(vi('p2'), /(\d+) s/g); near(s2t * l2 / e2, optNum('p2')[2]);
  const m6 = first(vi('p6'), /(\d+) kg/g), [f6, r6] = nums(vi('p6'), /(\d+) N/g); [(f6 - r6) / m6, f6 / m6, (f6 + r6) / m6, f6 - r6].forEach((x, i) => near(optNum('p6')[i], x));
  const s2 = big(vi('a2')), m2 = first(s2, /(\d+) kg/g), v2 = first(s2, /(\d+) m\/s/g), t2 = v2 / (first(s2, /(\d+) N/g) / m2); assert.deepEqual(optNum('a2'), [t2, v2 * t2, 20, v2 * t2 / 2]);
});

test(ID + ': rows of the second law are consistent', () => {
  const rows = chain.flatMap((c) => Array.from(c.svg.matchAll(/class="acc" data-a="([\d.]+)"/g), (m) => Number(m[1]))); assert.deepEqual(rows, [2, 4, 4, 2]);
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
const TASKS = ['p10nl-t1', 'p10nl-t2'];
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
test(ID + ': widget answers follow from forces and mass, the trail matches', () => {
  const M = copy(model()), w = H.mount(); assert.notDeepEqual(answers(0), answers(1));
  M.FATES.forEach((c, i) => {
    const n = c.f - c.b; assert.equal(n > 0 ? 0 : n < 0 ? 1 : 2, c.answer, c.id); assert.ok(c.v + n / c.m * 4 >= 0, c.id + ' never turns back');
    press(w, 'mode', 0); press(w, 'case', i); press(w, 'pick', c.answer);
    const xs = Array.from(w.svg().match(/class="found"[^>]*>(.*?)<\/g>/)[1].matchAll(/cx="([\d.]+)"/g), (m) => Number(m[1])), gaps = xs.slice(1).map((x, k) => x - xs[k]); assert.equal(xs.length, 5);
    assert.ok(n > 0 ? gaps[3] > gaps[0] + 1 : n < 0 ? gaps[3] < gaps[0] - 1 : Math.abs(gaps[3] - gaps[0]) < 0.2, c.id);
  });
  M.ACCS.forEach((c) => { near((c.f - c.b) / c.m, c.keys[c.answer]); assert.equal(new Set(c.keys).size, 3); });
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
  H.checkSeenBefore(lesson, states(), 'p10nl-a1');
});
