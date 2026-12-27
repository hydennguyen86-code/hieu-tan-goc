'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p10-acceleration';
const H = require('./lesson-rules')(ID);
const copy = (x) => JSON.parse(JSON.stringify(x));
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p10ac-c1': 1, 'p10ac-c2': 2, 'p10ac-p1': 3, 'p10ac-p2': 2, 'p10ac-p3': 1, 'p10ac-p6': 0, 'p10ac-a1': 0, 'p10ac-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': version 1, valid, 11 questions, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p10ac-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    chain.forEach((c) => assert.ok(H.wordCount(c.text[l]) <= 24, c.text[l]));
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 45, q.id + ' ' + H.wordCount(q.prompt[l])));
  });
  Q['p10ac-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi)); assert.ok(Q['p10ac-a3'].model.vi.length <= 280, String(Q['p10ac-a3'].model.vi.length));
  assert.equal(S.review.cards.length, 5);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.deepEqual(Array.from(src.matchAll(/'p10-acceleration'[^\n]*'(p10ac-[^']*)'/g), (m) => m[1].split(' ')).flat().sort(), Object.keys(Q).sort());
});

const vi = (id) => Q['p10ac-' + id].prompt.vi;
/** Corners of the last blue line of a graph, read back from the SVG as [t, v]. */
function graph(svg, g) {
  const d = svg.match(/<path d="M([^"]+)" fill="none" stroke="#1d4ed8" stroke-width="5"/)[1];
  return d.split(' L').map((p) => p.split(',').map(Number)).map(([x, y]) => [Math.round((x - g.x0) / g.kx * 10) / 10, Math.round((g.y0 - y) / g.ky * 10) / 10]);
}
const under = (p, from, to) => p.slice(1).reduce((s, b, i) => (p[i][0] >= from && b[0] <= to ? s + (b[0] - p[i][0]) * (b[1] + p[i][1]) / 2 : s), 0);
test(ID + ': answers recomputed from the prompts and the drawn graphs', () => {
  const rows = Array.from(H.svgWords(Q['p10ac-c1'].figure.svg, 'vi').replace(/\u00a0/g, ' ').matchAll(/, (\d+) s\D*(\d+) → (\d+) m\/s/g), (m) => (m[3] - m[2]) / m[1]);
  assert.deepEqual(rows, [0, 2, 0.5, 1.5]); assert.equal(rows.indexOf(Math.max(...rows)), PLACES['p10ac-c1']);
  const G = { x0: 50, y0: 196, kx: 43, ky: 15 }, A = graph(Q['p10ac-c2'].figure.svg, G); assert.deepEqual(A, [[0, 5], [6, 5]]);
  const B = Q['p10ac-c2'].figure.svg.match(/M50,196 L308,46" fill="none" stroke="#b45309"/); assert.ok(B, 'B: 0 to 10 m/s in 6 s, so 5 m/s at 3 s'); assert.equal(5 * 3, 15); assert.equal(5 * 3 / 2, 7.5);
  const [kmh, stop] = [nums(vi('p2'), /(\d+) km\/h/g)[0], nums(vi('p2'), /(\d+) s /g)[0]]; assert.equal(-(kmh / 3.6) / stop, -2);
  const v = nums(vi('p3'), /(\d+) m\/s/g)[0], [stiff, soft] = nums(vi('p3'), /(\d+,\d+) s/g); assert.equal(Math.round(v / stiff), 600); assert.equal(Math.round(v / soft), 120); assert.equal(Math.round(soft / stiff), 5);
  const p4 = Q['p10ac-p4'], tram = graph(p4.figure.svg, { x0: 50, y0: 176, kx: 4.3, ky: 8 }); assert.deepEqual(tram, [[0, 0], [10, 15], [40, 15], [60, 0]]);
  assert.equal(under(tram, 0, 60), p4.answer); assert.deepEqual(p4.commonErrors.map((x) => x.value), [15 * 60, under(tram, 10, 40)]);
  const trip = graph(Q['p10ac-p5'].figure.svg, { x0: 50, y0: 196, kx: 32, ky: 15 }), parts = { A: under(trip, 0, 2), B: under(trip, 2, 4), C: under(trip, 4, 6), D: under(trip, 6, 8) };
  assert.deepEqual(parts, { A: 8, B: 16, C: 12, D: 4 }); assert.deepEqual(Q['p10ac-p5'].items.map((x) => x.text.vi.slice(-1)), Object.keys(parts).sort((x, y) => parts[x] - parts[y]));
  const lift = nums(vi('p6'), /(\d+) m\/s /g)[0], gain = nums(vi('p6'), /(\d+,\d+) m\/s²/g)[0], need = lift * lift / (2 * gain); assert.equal(need, 1280);
  const len = Q['p10ac-p6'].options.map((o) => Number(o.text.vi.replace(/\D/g, ''))); assert.equal(len[PLACES['p10ac-p6']], Math.min(...len.filter((x) => x >= need)));
  const metro = nums(vi('a1'), /(\d+) m\/s\./g)[0], most = nums(vi('a1'), /(\d+,\d+) m\/s²/g)[0], secs = Q['p10ac-a1'].options.map((o) => nums(o.text.vi, /(\d+) s/g)[0]);
  assert.equal(secs[PLACES['p10ac-a1']], Math.min(...secs.filter((t) => metro / t <= most)));
  const [car, gap, react, brake] = [nums(vi('a2'), /(\d+) m\/s \(/g)[0], nums(vi('a2'), /(\d+) m\./g)[0], nums(vi('a2'), /(\d+) s /g)[0], nums(vi('a2'), /(\d+) m\/s mỗi/g)[0]];
  assert.equal(car * 3.6, 54); assert.equal(car * react + car * car / (2 * brake) - gap, 2.5); assert.match(H.right(Q['p10ac-a2'], 'vi'), /^Không kịp, thiếu 2,5 m$/);
  const [hi, lo] = nums(vi('a3'), /(\d+)(?: km\/h)? /g); assert.equal((60 / 40) ** 2, 2.25); assert.deepEqual([hi, lo], [60, 40]);
});

const arrows = (svg) => Array.from(svg.matchAll(/d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+) M/g), (m) => m.slice(1).map(Number)).map(([x1, y1, x2, y2]) => ({ dx: x2 - x1, dy: y1 - y2 }));
test(ID + ': figures of the learning part are drawn to scale', () => {
  assert.deepEqual(arrows(chain[0].svg).map((a) => a.dx / 14), [3, 6, 9]);
  const dirs = (svg) => arrows(svg).map((a) => Math.sign(a.dx)); assert.deepEqual(dirs(chain[2].svg), [1, 1, -1, -1]); assert.deepEqual(dirs(chain[3].svg), [1, -1, -1, 1]);
  const G = { x0: 50, y0: 196, kx: 43, ky: 15 }; assert.deepEqual(graph(chain[4].svg, G), [[0, 3], [6, 9]]);
  const slope = graph(chain[7].svg, G), bars = Array.from(chain[7].svg.matchAll(/class="slice"[^>]*height="([\d.]+)"/g), (m) => m[1] / 15); assert.equal(bars.reduce((s, h) => s + h, 0), under(slope, 0, 6));
  const last = chain[chain.length - 1].svg; assert.equal((last.match(/class="one"/g) || []).length, 1); assert.equal((last.match(/class="two"/g) || []).length, 4);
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
const TASKS = ['p10ac-t1', 'p10ac-t2'];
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
test(ID + ': widget answers follow from the drawn velocities and areas', () => {
  const M = copy(model()), w = H.mount(); assert.notDeepEqual(answers(0), answers(1));
  M.RATE.forEach((c, i) => {
    assert.equal(c.keys[c.answer], (c.v1 - c.v0) / c.t, c.id); assert.equal(new Set(c.keys).size, 3);
    press(w, 'mode', 0); press(w, 'case', i); press(w, 'pick', c.answer);
    const v = (k) => Number(w.svg().match(new RegExp('class="' + k + '" data-v="(-?\\d+)"'))[1]); assert.equal(v('vb') - v('va'), v('vd')); assert.equal(v('vd') / c.t, c.keys[c.answer]);
    arrows(w.svg()).forEach((a) => assert.ok(Math.abs(a.dx) <= 384));
  });
  M.AREA.forEach((c, i) => {
    press(w, 'mode', 1); press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="area"/); press(w, 'pick', c.answer); assert.match(w.svg(), /class="area"/);
    assert.deepEqual(graph(w.svg(), c.g), c.pts); assert.equal(under(c.pts, 0, 6), c.keys[c.answer], c.id); assert.equal(new Set(c.keys).size, 3);
    c.pts.forEach(([t, x]) => assert.ok(t <= c.g.tm && x >= c.g.lo && x <= c.g.hi));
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
  /* c1: its table has to name the four things to choose from; which one is right must be worked out. */
  H.checkSeenBefore(lesson, states(), 'p10ac-a2', undefined, /^(vi|en) p10ac-c1 prints its own answer$/);
});
