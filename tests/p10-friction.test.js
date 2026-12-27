'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-friction';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10fr-c1': 1, 'p10fr-c2': 2, 'p10fr-p1': 3, 'p10fr-p2': 2, 'p10fr-p3': 1, 'p10fr-p6': 0, 'p10fr-a1': 0, 'p10fr-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10fr-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10fr-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10fr-a3'].model.vi.length <= 280, String(Q['p10fr-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-friction'[^\n]*'(p10fr-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10fr-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10fr-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  const g = 10, m4 = first(vi('p4'), /(\d+) kg/g), u4 = first(vi('p4'), /μ = ([\d,]+\d)/g); near(m4 * g * u4, Q['p10fr-p4'].answer); near(Q['p10fr-p4'].commonErrors[0].value, m4 * u4); near(Q['p10fr-p4'].commonErrors[1].value, m4 * g);
  const w = H.svgWords(Q['p10fr-p5'].figure.svg, 'vi').replace(/\u00a0/g, ' '), fr = {}; Array.from(w.matchAll(/([A-D]) · (0,\d) · (\d+)/g), (m) => { fr[m[1]] = Number(m[2].replace(',', '.')) * m[3]; });
  assert.equal(Object.keys(fr).length, 4); assert.deepEqual(Q['p10fr-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(fr).sort((a, b) => fr[a] - fr[b]));
  const m6 = first(vi('p6'), /(\d+) kg/g), F6 = first(vi('p6'), /(\d+) N/g), f6 = first(vi('p6'), /μ = ([\d,]+\d)/g) * m6 * g; [(F6 - f6) / m6, F6 / m6, (F6 + f6) / m6, F6 - f6].forEach((x, i) => near(optNum('p6')[i], x));
  const v = first(vi('a2'), /(\d+) m\/s/g), a = first(vi('a2'), /μ = ([\d,]+\d)/g) * g, t = v / a; [t, a, v * t, v * t / 2].forEach((x, i) => near(optNum('a2')[i], x));
});

test(ID + ': static friction equals the push in the pictures, bars follow the coefficients', () => {
  const s = JSON.stringify(lesson), rest = Array.from(s.matchAll(/data-push=\\"(\d+)\\" data-f=\\"(\d+)\\"/g), (m) => [m[1], m[2]]); assert.ok(rest.length >= 2); rest.forEach((r) => assert.equal(r[0], r[1]));
  Array.from(s.matchAll(/data-mu=\\"([\d.]+)\\"[^>]*? width=\\"([\d.]+)\\"/g), (m) => near(m[1] * 100, Number(m[2])));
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
const TASKS = ['p10fr-t1', 'p10fr-t2'];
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
test(ID + ': widget answers follow from the friction model', () => {
  const M = model(); assert.notDeepEqual(answers(0), answers(1));
  M.SHOVES.forEach((c) => { if (!c.moving) assert.ok(c.push <= M.MAX, c.id); else assert.ok(c.push > M.MAX || c.push === 0, c.id); near(M.friction(c), c.keys[c.answer]); assert.equal(new Set(c.keys).size, 3); });
  const was = M.BASE[0] * M.BASE[1]; near(was, M.SLIDE);
  M.CHANGES.forEach((c) => { const f = M.friction(c); assert.equal(f > was ? 0 : f < was ? 1 : 2, c.answer, c.id); });
  const w = H.mount(); M.CHANGES.forEach((c, i) => { press(w, 'mode', 1); press(w, 'case', i); press(w, 'pick', c.answer); assert.ok(w.svg().includes('data-f="' + M.friction(c) + '"'), c.id); });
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
  H.checkSeenBefore(lesson, states(), 'p10fr-a1');
});
