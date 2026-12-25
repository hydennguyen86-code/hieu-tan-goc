'use strict';
/* b9-evolution v2: evolution, selection, origin of life and of humans. Shared helpers: tests/lesson-rules.js. */
const test = require('node:test');
const assert = require('node:assert/strict');
const ID = 'b9-evolution';
const H = require('./lesson-rules')(ID);
const { load } = require('./helpers');
const L = H.readLesson();
const Q = H.questions(L);
const PLACES = { 'b9ev-c1': 1, 'b9ev-c2': 0, 'b9ev-p1': 0, 'b9ev-p2': 0, 'b9ev-p3': 0, 'b9ev-p4': 0, 'b9ev-p5': 2, 'b9ev-p6': 0, 'b9ev-a1': 1, 'b9ev-a2': 0 };
const chainFig = (b, i) => L.steps.why.blocks.filter((x) => x.type === 'chain')[b].items[i].svg;
const count = (s, re) => (s.match(re) || []).length;
const right = (c) => c.answer;
const tasks = ['b9ev-t1', 'b9ev-t2', 'b9ev-t3'];

/** Everything the child can read in the widget: each question, its options, the reason and the numbers after the guess. */
function widgetStates() {
  const m = H.mount(), out = [];
  m.model.GAMES.forEach((g, gi) => {
    m.press2 = (role, v) => m.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0].dispatch('click');
    m.press2('mode', gi);
    g.cases.forEach((c, ci) => {
      m.press2('case', ci); out.push({ vi: m.says('vi'), en: m.says('en') });
      m.press2('pick', c.answer); out.push({ vi: m.says('vi'), en: m.says('en') });
    });
  });
  return out;
}
function game() {
  const m = H.mount();
  m.tap = (role, v) => m.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0].dispatch('click');
  m.done = () => Array.from(new Set(m.calls));
  return m;
}

/* ---------- Checks kept from the first version ---------- */
test(ID + ': model.survive favors camouflaged moth matching bark color', () => {
  const s = load({ lessons: [ID] }).KL.widgets[ID + '/moth-bark'].model.survive;
  for (const bark of ['light', 'dark']) for (const moth of ['light', 'dark']) {
    const r = s(bark, moth);
    assert.equal(r.camouflaged, bark === moth);
    assert.equal(r.outcome, bark === moth ? 'higher' : 'lower');
    assert.equal(r.dominantAfterGenerations, bark);
  }
});
test(ID + ': at least 9 closed questions; broiler gain', () => {
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.match(Q['b9ev-p5'].options[2].text.vi, /3 295 g/);
  assert.equal(Q['b9ev-p5'].options[2].correct, true);
});

/* ---------- Lesson ---------- */
test(ID + ': version, validator, right places, balance', () => {
  assert.equal(L.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  H.checkQuestions(L, PLACES);
  H.checkBalance(L);
});

test(ID + ': p5 numbers recomputed from the picture', () => {
  const svg = Q['b9ev-p5'].figure.svg, g = H.svgWords(svg, 'vi').split(' · ').filter((t) => / g$/.test(t)).map((t) => Number(t.replace(/[ g]/g, '')));
  assert.deepEqual(g, [905, 1808, 4200]);
  const o = Q['b9ev-p5'].options.map((x) => H.numbersIn(x.text.vi)[0]);
  assert.deepEqual(o, [0, g[2] - g[1], g[2] - g[0], g[2] + g[0]]);
  const k = Array.from(svg.matchAll(/class="chicken" transform="translate\([^)]*\) scale\(([\d.]+)\)/g), (m) => Number(m[1]));
  k.forEach((v, i) => assert.ok(Math.abs((v / k[2]) ** 3 - g[i] / g[2]) < 0.03, 'chicken ' + i + ' drawn to scale'));
});

test(ID + ': p6 follows from its own dates', () => {
  const [a, b, c] = H.numbersIn(Q['b9ev-p6'].prompt.vi);
  assert.deepEqual([a, b, c], [400000, 40000, 300000]);
  assert.ok(c > b && a > c, 'the two spans overlap and Neanderthals start earlier');
});

test(ID + ': time bars match the sourced dates (million years, 80 units each)', () => {
  const bars = Array.from(chainFig(1, 4).matchAll(/class="span" x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g), (m) => [(380 - m[1]) / 80, (380 - m[1] - m[2]) / 80]);
  const want = [[4.2, 2], [2.4, 1.4], [1.9, 0.11], [0.3, 0]];
  assert.equal(bars.length, 4);
  bars.forEach((x, i) => x.forEach((v, j) => assert.ok(Math.abs(v - want[i][j]) < 0.01, i + ': ' + x)));
});

test(ID + ': animals counted in the figures', () => {
  const rows = chainFig(0, 2).split('class="herd"').slice(1).map((s) => [count(s, /snail brown/g), count(s, /snail yellow/g)]);
  assert.deepEqual(rows, [[6, 4], [2, 8]]);
  const alt = L.steps.why.blocks[0].items[2].alt.vi.match(/\d+/g).map(Number);
  assert.deepEqual(alt, rows.flat());
  const isl = Q['b9ev-p3'].figure, xs = Array.from(isl.svg.matchAll(/class="lizard (brown|green)" transform="translate\(([\d.]+)/g), (m) => [m[1], m[2] < 200]);
  const n = (k, before) => xs.filter((x) => x[0] === k && x[1] === before).length;
  assert.deepEqual([n('brown', true), n('green', true), n('brown', false), n('green', false)], isl.alt.vi.match(/\d+/g).map(Number));
  assert.ok(n('brown', false) / 4 > n('brown', true) / 10);
});

test(ID + ': no outdated date as a fact, no purpose, no book named', () => {
  const all = JSON.stringify(L).replace(/<svg.*?<\/svg>/g, '');
  assert.doesNotMatch(all, /SGK|textbook|Kết nối|Bài \d|Lesson \d/i);
  for (const m of all.matchAll(/[^."]*(?:100 000–150 000|2–8 triệu|1,8 tỉ|600 000|1\.8 billion|2–8 million)[^."]*/g)) {
    assert.match(m[0], /Sách học của con có thể ghi|Your school book may say/, m[0]);
  }
  Object.keys(PLACES).forEach((id) => assert.doesNotMatch(JSON.stringify([Q[id].prompt, Q[id].options]), /150 000|2–8|1,8 tỉ|600 000/, id));
  const kinds = L.steps.why.blocks.filter((b) => b.type === 'callout').map((b) => b.kind);
  assert.ok(kinds.includes('myth') && kinds.includes('warning'));
  L.steps.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(b.text.vi.length <= 140, b.text.vi.length + ': ' + b.text.vi); });
  assert.ok(H.wordCount(L.steps.hook.reveal.vi) <= 60);
});

test(ID + ': feedback of a wrong option never gives the right option', () => {
  Object.keys(PLACES).forEach((id) => ['vi', 'en'].forEach((l) => {
    const ok = H.plain(H.right(Q[id], l));
    Q[id].options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(ok), id));
  }));
});

test(ID + ': rule 91 on every lesson figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(L.steps);
  assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': nothing shown before its question', () => { H.checkSeenBefore(L, widgetStates(), 'b9ev-p3'); });

/* ---------- Widget ---------- */
test(ID + ': the model gives the shares shown', () => {
  const { after, GAMES, GENS } = H.mount().model;
  GAMES[1].cases.forEach((c) => {
    let d = c.dark, l = 10 - c.dark;   // independent count
    for (let i = 0; i < GENS; i++) { d *= c.birds && c.bark === 'dark' ? 2 : 1; l *= c.birds && c.bark === 'light' ? 2 : 1; }
    const n = Math.round(10 * d / (d + l));
    assert.equal(after(c.dark, c.bark, c.birds, GENS), n);
    assert.match(c.options[c.answer].vi, n > c.dark ? /Nhiều lên/ : n < c.dark ? /Ít đi/ : /Vẫn thế/);
  });
  GAMES[0].cases.forEach((c) => assert.match(c.options[c.answer].vi, { light: /sáng/, dark: /sẫm/, both: /như nhau/ }[c.caught]));
});

test(ID + ': pictures before and after the guess', () => {
  const m = H.mount();
  m.model.GAMES.forEach((g) => g.cases.forEach((c) => [false, true].forEach((open) => {
    const s = m.model.draw(g.id, c, open);
    H.checkRule91Svg('<svg viewBox="0 0 400 210">' + s + '</svg>', g.id + '/' + c.id);
    if (g.id === 'hunt') assert.equal(count(s, /class="caught"/g), !open ? 0 : c.caught === 'both' ? 2 : 1);
    else assert.equal(count(s, /class="hidden"/g) > 0, !open, g.id + '/' + c.id);
    if (g.id === 'herd' && open) assert.equal(count(s.split('class="later"')[1], /class="moth dark"/g), m.model.after(c.dark, c.bark, c.birds, m.model.GENS));
  })));
});

test(ID + ': right first guesses complete each task, one game at a time', () => {
  const m = game();
  assert.deepEqual(m.calls, []);
  m.model.GAMES.forEach((g, gi) => {
    m.tap('mode', gi);
    assert.equal(m.done().length, gi);
    g.cases.slice(0, 3).forEach((c, i) => {
      m.tap('case', i);
      assert.ok(!m.says('vi').includes(c.why.vi), 'reason hidden before the guess');
      assert.ok(m.done().length === gi);
      m.tap('pick', c.answer);
      assert.ok(m.says('vi').includes(c.why.vi) && m.says('en').includes(c.why.en));
    });
    assert.deepEqual(m.done(), tasks.slice(0, gi + 1));
  });
});

test(ID + ': wrong guesses complete nothing and are never stuck', () => {
  const m = game();
  m.model.GAMES.forEach((g, gi) => {
    m.tap('mode', gi);
    for (let round = 0; round < 3; round++) g.cases.forEach((c, i) => { m.tap('case', i); m.tap('pick', (right(c) + 1) % 3); });
    assert.equal(m.done().length, gi);
    g.cases.slice(1).forEach((c, i) => { m.tap('case', i + 1); m.tap('pick', c.answer); });
    assert.equal(m.done().length, gi + 1, 'open again after all were missed');
  });
});

test(ID + ': blind pressing does not complete a task', () => {
  [0, 1, 2].forEach((o) => {   // the same option everywhere, four rounds
    const m = game();
    for (let r = 0; r < 4; r++) m.model.GAMES.forEach((g, gi) => { m.tap('mode', gi); g.cases.forEach((c, i) => { m.tap('case', i); m.tap('pick', o); }); });
    assert.deepEqual(m.calls, [], 'option ' + o);
  });
  [0, 1, 2].forEach((s) => {   // options in turn
    const m = game();
    m.model.GAMES.forEach((g, gi) => { m.tap('mode', gi); g.cases.forEach((c, i) => { m.tap('case', i); m.tap('pick', (s + i) % 3); }); });
    assert.deepEqual(m.calls, [], 'start ' + s);
  });
  const all = game();
  all.model.GAMES.forEach((g, gi) => { all.tap('mode', gi); g.cases.forEach((c, i) => { all.tap('case', i); [0, 1, 2].forEach((o) => all.tap('pick', o)); }); });
  assert.deepEqual(all.calls, [], 'every button once in order');
});

test(ID + ': a second guess on a question does not count', () => {
  const m = game(), g = m.model.GAMES[0];
  m.tap('pick', (g.cases[0].answer + 1) % 3); m.tap('pick', g.cases[0].answer);
  m.tap('case', 1); m.tap('case', 0); m.tap('pick', g.cases[0].answer);
  [1, 2].forEach((i) => { m.tap('case', i); m.tap('pick', g.cases[i].answer); });
  assert.deepEqual(m.calls, []);
  m.tap('case', 0); m.tap('pick', g.cases[0].answer);   // free again after new right answers
  assert.deepEqual(m.done(), ['b9ev-t1']);
});

test(ID + ': ' + 'widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = H.mount().model, games = Array.from(m.GAMES, (g) => [g.id, Array.from(g.cases, (c) => c.answer), 3, m.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 2, 1, 0], 3) >= 3, 'negative: the old places can be beaten');
});
