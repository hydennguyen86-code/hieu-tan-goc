'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-fish-sauce-grade';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson);
const KL = load({ lessons: [ID] }).KL, model = KL.widgets[ID + '/blend-grade-lab'].model;
const blocks = lesson.steps.why.blocks, chain = blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-9, (m || '') + ' ' + a + ' / ' + b);
const nums = (s) => H.numbersIn(s);
/** x litres of a°N in v litres of t°N made from a and c */
const solve = (a, c, t, v) => (t - c) * v / (a - c);
const dots = (svg) => (svg.match(/class="gN"/g) || []).length;

test('version, schema, places of the right options, balance', () => {
  assert.equal(lesson.version, 3);
  assert.deepEqual([...KL.validate.lesson(KL.lessons[ID])], []);
  H.checkQuestions(lesson, { 'c9fs-c1': 0, 'c9fs-c2': 1, 'c9fs-p1': 0, 'c9fs-p3': 0, 'c9fs-p4': 0, 'c9fs-p6': 0, 'c9fs-a2': 1, 'c9fs-a3': 0 });
  H.checkBalance(lesson);
  assert.equal(lesson.steps.hook.answer, 0);
  assert.equal(lesson.steps.hook.options.length, 3);
  assert.equal(lesson.steps.review.cards.length, 5);
  const linked = lesson.steps.summary.links.map((l) => l.lesson);
  assert.deepEqual(linked, ['c9-starch-protein', 'm9-linear-systems']);
});

test('numeric answers from the numbers in the prompts, and where each common error comes from', () => {
  const p2 = Q['c9fs-p2'], [ml, t, a, c] = nums(p2.prompt.vi), v = ml / 1000, x = solve(a, c, t, v);
  near(a * x + c * (v - x), t * v, 'p2 grams'); near(x * 1000, p2.answer, 'p2');
  assert.deepEqual(p2.commonErrors.map((e) => e.value), [x, ml - p2.answer, solve(a, c, t, 1) * 1000].map((n) => Math.round(n * 1e6) / 1e6));
  const p5 = Q['c9fs-p5'], [g, n] = nums(p5.prompt.vi);
  near(g / n * 1000, p5.answer); assert.deepEqual(p5.commonErrors.map((e) => e.value), [g / n, n / g, n * g]);
  const a1 = Q['c9fs-a1'], words = H.svgWords(lesson.steps.apply.figure.svg, 'vi');
  assert.match(words, /32°N · 500 · mL · 48 000 đ .*20°N · 500 · mL · 35 000 đ/);
  assert.equal(a1.answer, 32 * 0.5); assert.deepEqual(a1.commonErrors.map((e) => e.value), [32, 32 / 0.5, 32 * 500]);
});

test('choices: the right option, and the wrong thinking behind each other number', () => {
  const c2 = Q['c9fs-c2'], [v1, g1, v2, g2] = nums(c2.prompt.vi), mix = (x, y) => (g1 * x + g2 * y) / (x + y);
  assert.deepEqual(c2.options.map((o) => nums(o.text.en)[0]), [(g1 + g2) / 2, mix(v1, v2), g1 + g2, mix(v2, v1)]);
  /* p1: only the first system has the solution of the real mixture */
  const x = solve(35, 15, 21, 1), y = 1 - x;
  assert.deepEqual(Q['c9fs-p1'].options.map((o) => { const m = o.text.en.match(/x \+ y = (\d+) and (\d+)x \+ (\d+)y = (\d+)/).map(Number); return Math.abs(x + y - m[1]) < 1e-9 && Math.abs(m[2] * x + m[3] * y - m[4]) < 1e-9; }), [true, false, false, false]);
  /* p3: 20 : 0.75 is what was done, 20 × 0.75 is right */
  assert.equal((20 / 0.75).toFixed(1), '26.7'); assert.ok(Q['c9fs-p3'].explain.en.includes('20 × 0.75 = 15 g')); assert.equal(20 * 0.75, 15);
  /* p4: numbers read from the figure; the lower grade holds more amino acid nitrogen, both shares allowed by TCVN 5107 (35% and more) */
  const [P, pp, R, rr] = H.svgWords(Q['c9fs-p4'].figure.svg, 'en').match(/\d+(?= g\/L|%)/g).map(Number);
  near(P * pp / 100, 12); near(R * rr / 100, 13); assert.ok(P > R && pp >= 35 && rr >= 35);
  assert.match(Q['c9fs-p4'].explain.en, /= 12 g per litre.*= 13 g per litre/);
  near(30 * 0.2 / 0.3, 20, 'p6');
  /* a2 */
  const perX = 48000 / (32 * 0.5 / 20), perY = 35000 / 0.5;
  near(perX, 60000); near(perY, 70000);
  assert.deepEqual(Q['c9fs-a2'].options.slice(0, 3).map((o) => nums(o.text.en)[0]), [48000 - 35000, perY - perX, 48000 / 0.5 - perY]);
  /* a3: no positive amounts of 25 and 15 give 30 */
  assert.deepEqual([solve(25, 15, 30, 1), 1 - solve(25, 15, 30, 1)], [1.5, -0.5]);
  assert.match(Q['c9fs-a3'].explain.vi, /x = 1,5 và y = −0,5/);
});

test('learning part: limits, warning, myths, sources, safety', () => {
  const calls = blocks.filter((b) => b.type === 'callout'), kinds = calls.map((b) => b.kind), warn = calls.find((b) => b.kind === 'warning').text.vi;
  assert.equal(kinds.filter((k) => k === 'myth').length, 2);
  calls.forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(lesson.steps.hook.reveal[l]) <= 60));
  near(200 * 0.015, 3, 'salt in a spoon'); assert.match(warn, /15 mL .*từ 3 g muối.*dưới 5 g/);
  near(100 / 16, 6.25);
  const all = JSON.stringify(lesson.steps);
  assert.ok(!/SGK|textbook|Bài \d|Lesson \d/.test(all));
  assert.match(Q['c9fs-p5'].explain.vi, /không được nếm/);
  assert.match(lesson.steps.apply.intro.vi, /chỉ pha đủ dùng cho bữa đó/);
  assert.equal(new Set(chain.map((c) => c.svg)).size, chain.length);
});

test('figures: dots are grams, liquids to scale, chain pieces add up, rule 91', () => {
  const at = (re) => chain.find((c) => re.test(c.alt.en)).svg, deep = (svg) => [...svg.matchAll(/class="liquid"[^>]*height="([\d.]+)"/g)].map((m) => +m[1]);
  assert.equal(dots(at(/^A 1-litre jug/)), 20 * 1);
  assert.equal(dots(at(/^A 200 mL/)), 20 * 0.2);
  const water = at(/^200 mL/); assert.equal(dots(water), 4 + 4); near(deep(water)[1] / deep(water)[0], 1000 / 200);
  const bars = [...at(/^Two bars/).matchAll(/class="bar"[^>]*? width="(\d+)"/g)].map((m) => +m[1]); near(bars[1] / bars[0], 200 / 20);
  const mix = at(/^1 litre of 20/); assert.equal(dots(mix), 2 * (20 * 1 + 8 * 2)); assert.equal((20 + 16) / 3, 12); near(deep(mix)[2], deep(mix)[0] + deep(mix)[1]); near(deep(mix)[1], 2 * deep(mix)[0]);
  const x = solve(18, 8, 10, 2); near(18 * x + 8 * (2 - x), 20); assert.ok(H.svgWords(at(/^Mix x/), 'vi').includes('18x + 8y = 20'));
  assert.equal(dots(at(/^Bottle A/)), 12 + 8); assert.deepEqual([60000 / 12, 48000 / 8], [5000, 6000]);
  assert.equal((at(/^A protein chain/).match(/class="amino"/g) || []).length, 9 + 3 + 2 + 4);
  const p1 = deep(Q['c9fs-p1'].figure.svg); near(p1[0] / p1[2], solve(35, 15, 21, 1)); near(p1[0] + p1[1], p1[2]);
  H.rule91Negatives();
  const figs = H.allSvgs(lesson.steps);
  assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ---------- widget ---------- */
const LIST = { mix: model.MIX, pour: model.POUR }, TASK = { mix: 'predict-blend', pour: 'pour-target' };
test('widget model: old functions kept, every case recomputed', () => {
  assert.deepEqual([model.HIGH_N, model.LOW_N], [40, 15]);
  [[0.6, 30], [0.4, 25], [0.5, 27.5]].forEach(([v, g]) => assert.equal(model.blendedGrade(v), g));
  assert.equal(model.totalNitrogenG(0.4), 25); assert.equal(model.checkPredict(0.6), true); assert.equal(model.checkPredict(0.5), false);
  model.MIX.forEach((c) => {
    const g = c.a * c.va + c.c * c.vb; near(c.options[c.answer], g / (c.va + c.vb), c.id);
    if (c.id !== 'm4') assert.ok(nums(c.why.en).includes(g), c.id + ' says ' + g + ' g');
  });
  model.POUR.forEach((c) => near(c.options[c.answer], solve(c.a, c.c, c.want, 1000), c.id));
  Object.values(LIST).forEach((l) => l.forEach((c) => assert.equal(new Set(c.options).size, 3)));
});
function start(kind) { const w = H.mount(); w.press({ value: kind }); return w; }
const btns = (w, role) => w.role(role).all((e) => e.tag === 'button');
function guess(w, kind, i, pick) { btns(w, kind + '-case')[i].dispatch('click'); btns(w, kind + '-pick')[pick].dispatch('click'); w.role(kind + '-go').dispatch('click'); }
const wrong = (c) => (c.answer + 1) % 3, mark = (w, kind, i) => btns(w, kind + '-case')[i].getAttribute('data-mark');

test('widget: right first guesses finish each task, nothing is done or told before', () => {
  Object.keys(LIST).forEach((kind) => {
    const w = start(kind);
    assert.deepEqual(w.calls, []);
    LIST[kind].forEach((c, i) => {
      btns(w, kind + '-case')[i].dispatch('click');
      assert.ok(!w.svg().includes('class="after"') && w.svg().includes('>?<'));
      w.role(kind + '-go').dispatch('click');            // no guess yet: nothing happens
      ['vi', 'en'].forEach((l) => assert.ok(!w.says(l).includes(c.why[l]), 'told early'));
      btns(w, kind + '-pick')[c.answer].dispatch('click');
      assert.ok(w.svg().includes('>?<') && !w.svg().includes('class="after"'), 'choosing alone shows nothing');
      w.role(kind + '-go').dispatch('click');
      assert.ok(w.says('vi').includes(c.why.vi) && w.says('en').includes(c.why.en));
      assert.ok(!w.svg().includes('>?<') && w.svg().includes('class="after"'));
      assert.equal(w.calls.includes(TASK[kind]), i + 1 >= model.NEED[kind]);
    });
    assert.deepEqual([...new Set(w.calls)], [TASK[kind]]);
  });
});
test('widget: a wrong pour shows the grade it would really give', () => {
  model.POUR.forEach((c, i) => c.options.forEach((ml, k) => {
    if (k === c.answer) return;
    const w = start('pour'), g = (c.a * ml + c.c * (1000 - ml)) / 1000; guess(w, 'pour', i, k);
    assert.ok(w.says('en').includes('With ' + ml + ' mL you get ' + g + '°N, too ' + (g < c.want ? 'weak' : 'strong')), c.id + ' ' + ml);
    assert.ok(H.svgWords(w.svg(), 'en').includes(g + '°N'));
  }));
});
test('widget: wrong, blind and repeated guesses do not finish and never block', () => {
  Object.keys(LIST).forEach((kind) => {
    const L = LIST[kind], w = start(kind);
    for (let r = 0; r < 3; r++) L.forEach((c, i) => guess(w, kind, i, wrong(c)));
    assert.deepEqual(w.calls, []);
    L.forEach((c, i) => guess(w, kind, i, c.answer));
    assert.ok(w.calls.includes(TASK[kind]), kind + ' not stuck');
    [0, 1, 2].forEach((k) => { const s = start(kind); for (let r = 0; r < 4; r++) L.forEach((_, i) => guess(s, kind, i, k)); assert.deepEqual(s.calls, [], kind + ' always ' + k); });
    const every = H.mount(); for (let r = 0; r < 2; r++) every.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(every.calls, []);
    const s = start(kind);
    guess(s, kind, 0, wrong(L[0])); guess(s, kind, 0, L[0].answer); assert.equal(mark(s, kind, 0), 'lock');
    guess(s, kind, 1, L[1].answer); assert.equal(mark(s, kind, 0), '');
    guess(s, kind, 0, L[0].answer); assert.equal(mark(s, kind, 0), 'ok');
    /* the rest all missed: they open again, the right ones stay right */
    const t = start(kind); guess(t, kind, 0, L[0].answer); L.slice(1).forEach((c, i) => guess(t, kind, i + 1, wrong(c)));
    assert.deepEqual(Array.from(L, (_, i) => mark(t, kind, i)), ['ok', '', '', '', '', '']);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 'mix', 0, wrong(model.MIX[0])); assert.notEqual(mark(x, 'mix', 0), 'lock');   // negative
});
test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const seqs = Object.keys(LIST).map((g) => Array.from(LIST[g], (c) => c.answer));
  assert.notDeepEqual(seqs[0], seqs[1]);
  Object.keys(LIST).forEach((g, i) => assert.ok(most(seqs[i], 3) < model.NEED[g], g + ' ' + seqs[i].join('')));
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

const states = [];
Object.keys(LIST).forEach((kind) => LIST[kind].forEach((c, i) => [0, 1, 2].forEach((pick) => {
  const w = start(kind), snap = (n) => states.push([kind + ' ' + c.id + n, w.svg(), { vi: w.says('vi'), en: w.says('en') }]);
  btns(w, kind + '-case')[i].dispatch('click'); if (!pick) snap(' before');
  guess(w, kind, i, pick); snap(' after ' + pick);
})));
test('widget pictures: rule 91, liquids to scale', () => {
  states.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  states.filter((s) => / after/.test(s[0])).forEach(([where, svg]) => {
    const h = (k) => +svg.match(new RegExp('class="' + k + '"[^>]*height="([\\d.]+)"'))[1];
    near(h('part-a') + h('part-b'), h('after'), where);
  });
});
test('no answer is readable before its question', () => {
  H.checkSeenBefore(lesson, states.map((s) => s[2]), 'c9fs-a3');
});
