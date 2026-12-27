'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-displacement-velocity';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10dv-c1': 1, 'p10dv-c2': 0, 'p10dv-p1': 3, 'p10dv-p2': 3, 'p10dv-p3': 1, 'p10dv-p6': 2, 'p10dv-a1': 0, 'p10dv-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10dv-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10dv-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10dv-a3'].model.vi.length <= 280, String(Q['p10dv-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-displacement-velocity'[^\n]*'(p10dv-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

test(ID + ': answers recomputed from the prompts', () => {
  const p4 = Q['p10dv-p4'], [e, s] = nums(p4.prompt.vi, /(\d+) m /g);
  assert.deepEqual([e, s], [120, 50]); assert.equal(Math.hypot(e, s), p4.answer); assert.deepEqual(p4.commonErrors.map((x) => x.value), [e + s, e - s]);
  const words = H.svgWords(Q['p10dv-p6'].figure.svg, 'vi'), air = nums(words, /(\d{3})/g); assert.deepEqual(air, [820, 780, 750, 800]);
  const dir = (Q['p10dv-p6'].figure.alt.vi.match(/gió ngược \d+|lặng gió|gió xuôi \d+/g)).map((x) => (x === 'lặng gió' ? 0 : (x.includes('xuôi') ? 1 : -1) * Number(x.match(/\d+/)[0])));
  const ground = air.map((a, i) => a + dir[i]); assert.deepEqual(ground, [730, 780, 810, 760]); assert.equal(ground.indexOf(Math.max(...ground)), 2);
  const [row, flow] = nums(Q['p10dv-a2'].prompt.vi, /(\d+) km\/h/g); assert.equal(((row + flow) * 1) / (row - flow), 11); assert.match(H.right(Q['p10dv-a2'], 'vi'), /^11 giờ$/);
  const [a, b] = nums(Q['p10dv-a3'].prompt.vi, /(\d+) m /g), min = nums(Q['p10dv-a3'].prompt.vi, /(\d+) phút/g)[0];
  assert.equal((a + b) / min, 70); assert.equal(Math.hypot(a, b) / min, 50);
  const [km, h] = [nums(Q['p10dv-p2'].prompt.vi, /(\d+) km/g)[0], nums(Q['p10dv-p2'].prompt.vi, /(\d+) giờ/g)[0]]; assert.equal(km / h, 24);
});

const arrows = (svg) => Array.from(svg.matchAll(/d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M/g), (m) => m.slice(1).map(Number)).map(([x1, y1, x2, y2]) => ({ dx: x2 - x1, dy: y1 - y2 }));
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, msg + ': ' + a + ' / ' + b);
test(ID + ': arrows of the learning part are drawn to scale', () => {
  const sign = arrows(chain[3].svg).map((a) => a.dx); assert.equal(sign.length, 3);
  near(sign[0] / 70, 4, 0.05, '+70'); near(sign[1] / -30, 4, 0.05, '-30'); near(sign[2] / 40, 4, 0.05, '+40');
  const line = arrows(chain[8].svg).map((a) => a.dx); [5, 3, 8, 5, -3, 2].forEach((v, i) => near(line[i] / v, 24, 0.2, 'v ' + v));
  const perp = arrows(chain[9].svg); near(perp[0].dy / 8, 16, 0.1, '8'); near(perp[1].dx / 6, 16, 0.1, '6'); near(Math.hypot(perp[2].dx, perp[2].dy) / 10, 16, 0.1, '10');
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
const TASKS = ['p10dv-t1', 'p10dv-t2'];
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
test(ID + ': widget answers follow from the corners walked and the velocities drawn', () => {
  const M = copy(model()), w = H.mount(); assert.notDeepEqual(answers(0), answers(1));
  M.WAY.forEach((c, i) => {
    const a = c.pts[0], b = c.pts[c.pts.length - 1], d = 100 * Math.hypot(b[0] - a[0], b[1] - a[1]); assert.equal(c.keys[c.answer], d, c.id); assert.equal(new Set(c.keys).size, 3);
    c.pts.forEach((p) => assert.ok(p[0] >= 0 && p[0] <= 10 && p[1] >= 0 && p[1] <= 7));
    const legs = c.pts.slice(1).map((p, k) => 100 * (Math.abs(p[0] - c.pts[k][0]) + Math.abs(p[1] - c.pts[k][1])));
    legs.forEach((n) => assert.ok(c.ask.vi.replace(/\u00a0/g, ' ').includes(n + ' m'), c.id + ' ' + n));
    press(w, 'mode', 0); press(w, 'case', i); press(w, 'pick', c.answer);
    const f = w.svg().match(/class="found" data-dx="(-?\d+)" data-dy="(-?\d+)"/); assert.equal(100 * Math.hypot(+f[1], +f[2]), d);
  });
  M.SUM.forEach((c) => {
    const size = Math.hypot(c.a[0] + c.b[0], c.a[1] + c.b[1]), right = c.opts[c.answer].vi.replace(/\u00a0/g, ' ');
    if (/^\d/.test(right)) assert.equal(parseFloat(right), size, c.id); else assert.equal(right, ['Lùi sang trái', 'Đứng yên', 'Trôi sang phải'][Math.sign(c.a[0] + c.b[0]) + 1]);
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
  /* a2 (6, 5, 1): the widget prints 1 to 6 on its case buttons, no case uses 6 with 5 (checked here). c1: the option is the term just taught; the question asks to apply it. */
  copy(model()).SUM.forEach((c) => assert.notDeepEqual([Math.abs(c.a[0] + c.a[1]), Math.abs(c.b[0])], [6, 5]));
  H.checkSeenBefore(lesson, states(), 'p10dv-p6', (scene, id) => id === 'p10dv-a2' && /^widget/.test(scene), /p10dv-c1: "(độ dịch chuyển|their displacement)" already in chain 2/);
});
