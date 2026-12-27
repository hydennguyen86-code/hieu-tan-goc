'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-projectile';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10pj-c1': 1, 'p10pj-c2': 2, 'p10pj-p1': 3, 'p10pj-p2': 2, 'p10pj-p3': 1, 'p10pj-p6': 0, 'p10pj-a1': 0, 'p10pj-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10pj-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10pj-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10pj-a3'].model.vi.length <= 280, String(Q['p10pj-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-projectile'[^\n]*'(p10pj-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10pj-' + id].prompt.vi;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + ' vs ' + b);
const first = (s, re) => nums(s, re)[0], optNum = (id) => Q['p10pj-' + id].options.map((o) => Number(o.text.vi.replace(',', '.').match(/[\d.]+/)[0]));
const range = (h, v) => v * Math.sqrt(h / 5);
test(ID + ': answers recomputed from the prompts', () => {
  near(range(5, 3) / range(5, 1), 3); assert.match(H.right(Q['p10pj-c2'], 'vi'), /^Bay lâu như nhau, rơi xa gấp ba$/);
  const h4 = first(vi('p4'), /cao (\d+,\d+) m/g), v4 = first(vi('p4'), /ngang (\d+) m\/s/g); near(range(h4, v4), Q['p10pj-p4'].answer); Q['p10pj-p4'].commonErrors.forEach((x, i) => near(x.value, [v4 * h4, v4 * h4 / 5][i]));
  const words = H.svgWords(Q['p10pj-p5'].figure.svg, 'vi').replace(/\u00a0/g, ' '), far = {}; Array.from(words.matchAll(/([A-D]) · (\d+(?:,\d+)?) m · (\d+) m\/s/g), (m) => { far[m[1]] = range(Number(m[2].replace(',', '.')), Number(m[3])); });
  assert.deepEqual(Object.values(far).map((x) => Math.round(x * 100) / 100), [3, 6, 4, 2]); assert.deepEqual(Q['p10pj-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(far).sort((a, b) => far[a] - far[b]));
  const vx = first(vi('p6'), /ngang (\d+) m\/s/g), vy = first(vi('p6'), /rơi (\d+) m\/s/g); assert.deepEqual(optNum('p6'), [Math.hypot(vx, vy), vx + vy, vx - vy, vx]);
  const v2 = first(vi('a2'), /ngang (\d+) m\/s/g), h2 = first(vi('a2'), /cao (\d+) m/g); near(range(h2, v2), optNum('a2')[3]); assert.deepEqual(optNum('a2').slice(0, 3), [0, h2, v2]);
});

test(ID + ': figures of the learning part are drawn to scale', () => {
  const snaps = Array.from(chain[0].svg.matchAll(/class="snap" data-i="(\d)"><circle cx="([\d.]+)" cy="([\d.]+)"/g), (m) => m.slice(1).map(Number)); assert.equal(snaps.length, 10);
  [0, 1, 2, 3, 4].forEach((i) => { const [a, b] = snaps.filter((s) => s[0] === i); assert.equal(a[2], b[2]); near(b[1] - 110, 50 * i); assert.ok(Math.abs(a[2] - 26 - 10 * i * i) < 0.06); });
  const ends = Array.from(chain[chain.length - 1].svg.matchAll(/d="M40,186 Q[\d.]+,-?[\d.]+ ([\d.]+),186"/g), (m) => Number(m[1])); assert.equal(ends.length, 3); assert.equal(Math.max(...ends), ends[1]);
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
const TASKS = ['p10pj-t1', 'p10pj-t2'];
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
test(ID + ': widget answers follow from heights and velocities, paths end at the right flag', () => {
  const m = model(), M = copy(m), w = H.mount(); assert.notDeepEqual(answers(0), answers(1));
  const air = (o) => { const t = (o.vy + Math.sqrt(o.vy ** 2 + 20 * o.h)) / 10; near(o.h + o.vy * t - 5 * t * t, 0); near(m.time(o), t); return t; };
  M.RACE.forEach((c) => { const d = Math.round((air(c.a) - air(c.b)) * 1e6); assert.equal(d < 0 ? 0 : d > 0 ? 1 : 2, c.answer, c.id); });
  M.FLAG.forEach((c, i) => {
    near(c.o.vx * air(c.o), c.keys[c.answer]); assert.equal(new Set(c.keys).size, 3);
    press(w, 'mode', 1); press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="found"/); press(w, 'pick', c.answer);
    const p = w.svg().match(/class="found" data-k="([\d.]+)"><path d="M60,([\d.]+) Q([\d.]+),(-?[\d.]+) ([\d.]+),222"/).slice(1).map(Number);
    assert.ok(Math.abs(p[4] - 60 - c.keys[c.answer] * p[0]) < 0.11); assert.ok(Math.abs(222 - p[1] - c.o.h * p[0]) < 0.11);
    const apex = 222 - (0.25 * p[1] + 0.5 * p[3] + 0.25 * 222), t = air(c.o) / 2; assert.ok(Math.abs(apex / p[0] - (c.o.h + c.o.vy * t - 5 * t * t)) < 0.02);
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
  H.checkSeenBefore(lesson, states(), 'p10pj-a1');
});
