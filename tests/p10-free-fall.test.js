'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-free-fall';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10ff-c1': 1, 'p10ff-c2': 2, 'p10ff-p1': 3, 'p10ff-p2': 2, 'p10ff-p3': 1, 'p10ff-p6': 0, 'p10ff-a1': 0, 'p10ff-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10ff-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10ff-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10ff-a3'].model.vi.length <= 280, String(Q['p10ff-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-free-fall'[^\n]*'(p10ff-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10ff-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10ff-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
test(ID + ': answers recomputed from the prompts', () => {
  assert.match(H.right(Q['p10ff-c2'], 'vi'), /^2 lần$/); near(Math.sqrt(4), 2);
  const gm = first(vi('p2'), /g = (\d+,\d+) m\/s²/g), hm = first(vi('p2'), /độ cao (\d+,\d+) m/g); near(hm / gm, optNum('p2')[0]); near(2 * hm / gm, optNum('p2')[1]); near(Math.sqrt(2 * hm / gm), optNum('p2')[2]); near(Math.sqrt(2 * hm / 10), optNum('p2')[3]);
  const t4 = first(vi('p4'), /(\d+,\d+) s /g); near(5 * t4 * t4, Q['p10ff-p4'].answer); Q['p10ff-p4'].commonErrors.forEach((x, i) => near(x.value, [10 * t4 * t4, 10 * t4][i]));
  const h = { A: 20, B: 5, C: 7.2, D: 1.8 }, g = { A: 10, B: 10, C: 1.6, D: 10 }, t = (k) => Math.sqrt(2 * h[k] / g[k]); assert.deepEqual(Object.keys(h).map((k) => Math.round(t(k) * 10) / 10), [2, 1, 3, 0.6]);
  assert.deepEqual(Q['p10ff-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(h).sort((a, b) => t(a) - t(b)));
  const words = H.svgWords(Q['p10ff-p5'].figure.svg, 'vi').replace(/\u00a0/g, ' '); Object.keys(h).forEach((k) => assert.ok(words.includes(k + ' · ' + String(h[k]).replace('.', ',') + ' m'), words));
  const h6 = first(vi('p6'), /cao (\d+,\d+) m/g); near(Math.sqrt(20 * h6), optNum('p6')[0]); near(20 * h6, optNum('p6')[2]); assert.ok(14 * 3.6 > 50);
  const vmax = first(vi('a2'), /dưới (\d+) m\/s/g), hs = optNum('a2'); assert.equal(hs[3], Math.max(...hs.filter((x) => Math.sqrt(20 * x) < vmax)));
});

const arrows = (svg) => Array.from(svg.matchAll(/d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M/g), (m) => m.slice(1).map(Number)).map(([x1, y1, x2, y2]) => ({ dx: x2 - x1, dy: y2 - y1 }));
test(ID + ': figures of the learning part are drawn to scale', () => {
  assert.equal(arrows(chain[1].svg).length, 3); assert.equal(new Set(arrows(chain[1].svg).map((a) => a.dy)).size, 1);
  assert.deepEqual(arrows(chain[3].svg).map((a) => a.dy / 20), [1, 2, 3]);
  const y = Array.from(chain[5].svg.matchAll(/class="odd" data-y="(\d+)"/g), (m) => Number(m[1])); assert.deepEqual([1, 2, 3].map((i) => (y[i] - y[i - 1]) / (y[1] - y[0])), [1, 3, 5]);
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
const TASKS = ['p10ff-t1', 'p10ff-t2'];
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
test(ID + ': widget answers follow from heights, delays and times', () => {
  const m = model(), M = copy(m), w = H.mount(); assert.notDeepEqual(answers(0), answers(1));
  M.DROP.forEach((c, i) => {
    const a = m.lands(c.a, c.g), b = m.lands(c.b, c.g); assert.equal(a < b ? 0 : b < a ? 1 : 2, c.answer, c.id + ' ' + a + ' ' + b);
    press(w, 'mode', 0); press(w, 'case', i); const cols = Array.from(w.svg().matchAll(/class="col" data-h="([\d.]+)" data-y="([\d.]+)"/g), (x) => [Number(x[1]), 212 - Number(x[2])]);
    assert.ok(Math.abs(cols[0][1] / cols[0][0] - cols[1][1] / cols[1][0]) < 0.2, c.id + ' one scale');
  });
  assert.deepEqual(M.DROP.map((c) => [m.lands(c.a, c.g), m.lands(c.b, c.g)]), [[0.6, 1.5], [1, 1], [1, 1], [1, 0.6], [2, 1.5], [1, 1.4]]);
  M.FALL.forEach((c, i) => {
    const truth = { v: 10 * c.t2, d: 5 * (c.t2 ** 2 - c.t1 ** 2), t: c.t2 }[c.kind]; assert.equal(c.keys[c.answer], truth, c.id); assert.equal(new Set(c.keys).size, 3);
    press(w, 'mode', 1); press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="shot"/); press(w, 'pick', c.answer);
    const ys = Array.from(w.svg().matchAll(/class="shot" data-t="(\d)"><circle cx="170" cy="([\d.]+)"/g), (x) => [Number(x[1]), Number(x[2])]); assert.equal(ys.length, c.t2 + 1);
    ys.forEach(([t, y]) => assert.ok(Math.abs((y - 34) / 4.6 - 5 * t * t) < 0.05));
  });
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
  H.checkSeenBefore(lesson, states(), 'p10ff-a1');
});
