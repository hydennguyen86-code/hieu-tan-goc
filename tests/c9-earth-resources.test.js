'use strict';
/* c9-earth-resources v2: crust, limestone, silicates, carbon cycle, warming. Shared helpers: tests/lesson-rules.js. */
const test = require('node:test');
const assert = require('node:assert/strict');
const ID = 'c9-earth-resources';
const H = require('./lesson-rules')(ID);
const { load } = require('./helpers');
const L = H.readLesson();
const Q = H.questions(L);
const MCQ = ['chk1', 'chk2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].map((x) => 'c9er-' + x);
const PLACES = Object.fromEntries(MCQ.map((id) => [id, 0]));
const chainFig = (b, i) => L.steps.why.blocks.filter((x) => x.type === 'chain')[b].items[i].svg;
const count = (s, re) => (s.match(re) || []).length;
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, (m || '') + ' ' + a + ' ' + b);
const M = { Ca: 40, C: 12, O: 16, Na: 23, Si: 28, H: 1 };
const TASKS = ['c9er-t1', 'c9er-t2'];
const KINDS = { in: /Tăng/, out: /Giảm/, none: /Không đổi/ };

/** Atoms of "Ca(OH)₂", "2CO₂"… as { Ca: 1, … } */
function atoms(f) {
  const s = f.replace(/[₀-₉]/g, (c) => c.charCodeAt(0) - 0x2080), k = Number((s.match(/^\d+/) || [1])[0]), out = {};
  const flat = s.replace(/^\d+/, '').replace(/\(([^)]*)\)(\d+)/g, (_, g, n) => g.repeat(n));
  for (const m of flat.matchAll(/([A-Z][a-z]?)(\d*)/g)) out[m[1]] = (out[m[1]] || 0) + k * (Number(m[2]) || 1);
  return out;
}
const mass = (f) => Object.entries(atoms(f)).reduce((t, [e, n]) => t + M[e] * n, 0);
function side(s) { const t = {}; s.split(' + ').forEach((f) => Object.entries(atoms(f)).forEach(([e, n]) => { t[e] = (t[e] || 0) + n; })); return Object.fromEntries(Object.entries(t).sort()); }

function game() {
  const m = H.mount();
  m.tap = (role, v) => m.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0].dispatch('click');
  m.done = () => Array.from(new Set(m.calls));
  return m;
}
/** Everything the child can read in the widget, before and after each right guess. */
function widgetStates() {
  const m = game(), out = [];
  m.model.GAMES.forEach((g, gi) => {
    m.tap('mode', gi);
    g.cases.forEach((c, ci) => {
      m.tap('case', ci); out.push({ vi: m.says('vi'), en: m.says('en') });
      m.tap('pick', c.answer); out.push({ vi: m.says('vi'), en: m.says('en') });
    });
  });
  return out;
}

/* ---------- Checks kept from the first version ---------- */
test(ID + ': model.co2Change classifies carbon cycle processes', () => {
  const f = load({ lessons: [ID] }).KL.widgets[ID + '/carbon-cycle'].model.co2Change;
  ['photosynthesis', 'ocean-dissolve'].forEach((p) => assert.equal(f(p), 'out'));
  ['respiration', 'fossil-burning', 'limestone-kiln', 'wildfire'].forEach((p) => assert.equal(f(p), 'in'));
  ['buried-coal', 'diamond'].forEach((p) => assert.equal(f(p), 'none'));
});
test(ID + ': crust shares on the card and in the chart; at least 5 cards', () => {
  assert.ok(L.steps.review.cards.length >= 5);
  const [o, si, al, fe] = H.numbersIn(L.steps.review.cards[0].back.vi);
  assert.deepEqual([o, si, al, fe], [46.1, 28.2, 8.23, 5.63]);
  near((o + si) / 100, 0.75, 0.01, 'nearly three quarters');
  const bars = Array.from(chainFig(0, 0).matchAll(/class="bar"[^>]* width="([\d.]+)"/g), (m) => Number(m[1]) / 5);
  const shown = H.numbersIn(H.svgWords(chainFig(0, 0), 'vi'));
  assert.deepEqual(shown, [46.1, 28.2, 8.2, 5.6, 4.2]);
  bars.forEach((v, i) => near(v, shown[i], 0.05));
  near(shown[2], al, 0.05); near(shown[3], fe, 0.05); near(shown[4], 4.15, 0.051);
  assert.deepEqual(H.numbersIn(L.steps.hook.reveal.vi), [1, o * 10, Math.round(fe * 10)]);
});

/* ---------- Lesson ---------- */
test(ID + ': version, validator, right places, balance', () => {
  assert.equal(L.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  assert.equal(L.steps.hook.answer, 0);
  H.checkQuestions(L, PLACES);
  H.checkBalance(L);
});

test(ID + ': every equation is balanced', () => {
  const all = JSON.stringify(L).replace(/<svg.*?<\/svg>/g, ''), F = '(?:\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z]+\\)[₀-₉]*)+)', S = F + '(?: \\+ ' + F + ')*';
  const eqs = Array.from(new Set(Array.from(all.matchAll(new RegExp('(' + S + ') → (' + S + ')', 'g')), (m) => m[0])));
  assert.equal(eqs.length, 5, eqs.join(' | '));
  eqs.forEach((e) => { const [a, b] = e.split(' → '); assert.deepEqual(side(a), side(b), e); });
  assert.equal(count(all, /→/g) , Array.from(all.matchAll(new RegExp(S + ' → ' + S, 'g'))).length, 'no arrow left unread');
  assert.throws(() => assert.deepEqual(side('CH₄ + O₂'), side('CO₂ + H₂O')));
});

test(ID + ': c1 and p1 follow from the formulas', () => {
  const carbon = { 'cát': 'SiO₂', 'đá vôi': 'CaCO₃', soda: 'Na₂CO₃' };
  const withC = Object.keys(carbon).filter((k) => atoms(carbon[k]).C);
  assert.deepEqual(withC, ['đá vôi', 'soda']);
  withC.forEach((k) => assert.ok(H.right(Q['c9er-chk1'], 'vi').toLowerCase().includes(k)));
  assert.deepEqual([mass('SiO₂'), M.Si], [60, 28]);
  assert.match(Q['c9er-p1'].options[2].feedback.vi, /60 g SiO₂ có 28 g Si/);
});

test(ID + ': c2 masses and heat', () => {
  assert.deepEqual([mass('CH₄'), mass('CO₂')], [16, 44]);
  assert.ok(16 * 27 > 44, 'burning is better with the low estimate too');
  assert.deepEqual(H.numbersIn(Q['c9er-chk2'].explain.vi).slice(0, 5), [16, 44, 100, 27, 30]);
});

test(ID + ': p4 recomputed', () => {
  const t = H.numbersIn(Q['c9er-p4'].prompt.vi)[0], co2 = t * mass('CO₂') / mass('CaCO₃');
  assert.deepEqual(Q['c9er-p4'].options.map((o) => H.numbersIn(o.text.vi)[0]), [co2, t - co2, t / 2, t]);
  assert.equal(co2, 22);
  assert.deepEqual([mass('CaCO₃'), mass('CaO')], [100, 56]);
});

test(ID + ': p5 recomputed, bars to scale', () => {
  const n = H.numbersIn(Q['c9er-p5'].prompt.vi), c = 394, g = 890;
  assert.ok(n.includes(c) && n.includes(g));
  near(g / c, 2.3, 0.05); assert.ok(g / c > 2);
  const w = Array.from(Q['c9er-p5'].figure.svg.matchAll(/class="heat"[^>]* width="([\d.]+)"/g), (m) => Number(m[1]));
  near(w[1] / w[0], g / c, 0.01);
  assert.equal(count(Q['c9er-p5'].figure.svg, /class="co2"/g), 2);
});

test(ID + ': a1 recomputed; the best choice is not the biggest single unit', () => {
  const [, kwh, , petrol] = H.numbersIn(Q['c9er-a1'].prompt.vi);
  assert.deepEqual([kwh, petrol], [0.6, 2.3]);
  near(8.887 / 3.785, petrol, 0.06, 'EPA petrol figure');
  const kg = Q['c9er-a1'].options.map((o) => { const v = H.numbersIn(o.text.vi)[0]; return Math.round(10 * v * (/kWh/.test(o.text.vi) ? kwh : petrol)) / 10; });
  assert.deepEqual(kg, [24, 18.4, 9, 6.9]);
  assert.match(Q['c9er-a1'].explain.vi, /24; 18,4; 9 và 6,9/);
});

test(ID + ': CO2 and aluminium bars drawn to scale', () => {
  const h = Array.from(chainFig(2, 4).matchAll(/class="ppm"[^>]* height="([\d.]+)"/g), (m) => Number(m[1]));
  near(h[1] / h[0], 419.3 / 278, 0.01); near(h[1] / h[0], 1.5, 0.02, 'grew by half');
  const w = Array.from(chainFig(3, 1).matchAll(/class="energy"[^>]* width="([\d.]+)"/g), (m) => Number(m[1]));
  near(w[1] / w[0], 8.3 / 186, 0.001); assert.ok(8.3 / 186 < 0.05);
});

test(ID + ': the two cups start at the same level, one block floats, one is clear of the water', () => {
  const s = Q['c9er-a2'].figure.svg, lv = Array.from(s.matchAll(/class="water"[^>]* y="([\d.]+)"/g), (m) => Number(m[1]));
  const ice = Array.from(s.matchAll(/y="([\d.]+)" width="48" height="48"/g), (m) => Number(m[1]));
  assert.equal(lv[0], lv[1]);
  near((lv[0] - ice[0]) / 48, 0.1, 0.02, 'a tenth of floating ice shows');
  assert.ok(ice[1] + 48 < lv[1]);
});

test(ID + ': callouts, safety, no book named, disputed value only in the note', () => {
  const all = JSON.stringify(L).replace(/<svg.*?<\/svg>/g, ''), c = L.steps.why.blocks.filter((b) => b.type === 'callout');
  assert.doesNotMatch(all, /SGK|textbook|Kết nối tri thức|Bài \d|Lesson \d|Chính xác!|Đúng rồi!/i);
  assert.equal(c.filter((b) => b.kind === 'myth').length, 2);
  const w = c.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /bỏng da, hỏng mắt/); assert.match(w.vi, /ở nhà/); assert.match(w.vi, /nước/); assert.match(w.en, /burns skin and eyes/);
  c.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ': ' + b.text.vi));
  assert.equal(count(all, /1,5 °C/g), 1);
  assert.match(all, /1850–1900[^"]*1,1 °C \(trung bình 2011–2020[^"]*năm 2024[^"]*1,55 °C[^"]*Sách học có thể ghi 1,5 °C tới năm 2020/);
  MCQ.forEach((id) => assert.doesNotMatch(JSON.stringify(Q[id]), /1,[15] °C/));
  assert.ok(H.wordCount(L.steps.hook.reveal.vi) <= 60);
});

test(ID + ': feedback of a wrong option never gives the right option', () => {
  MCQ.forEach((id) => ['vi', 'en'].forEach((l) => {
    const ok = H.plain(H.right(Q[id], l));
    Q[id].options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(ok), id));
  }));
});

test(ID + ': rule 91 on every lesson figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(L.steps);
  assert.ok(figs.length >= 24);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': nothing shown before its question', () => { H.checkSeenBefore(L, widgetStates(), 'c9er-p3', (scene, id) => id === 'c9er-a2');   // a2: 1 and 2 are only the names of the cups
  });

/* ---------- Widget ---------- */
test(ID + ': pictures before and after the guess; molecules counted', () => {
  const m = H.mount(), f = m.model.co2Change;
  m.model.GAMES.forEach((g) => g.cases.forEach((c) => {
    const pic = [false, true].map((open) => m.model.draw(g.id, c, open));
    pic.forEach((s) => H.checkRule91Svg('<svg viewBox="0 0 400 260">' + s + '</svg>', g.id + '/' + c.id));
    assert.equal(count(pic[0], /class="move"/g), 0);
    assert.equal(count(pic[0], /class="co2 /g), 6);
    const dir = g.id === 'air' ? f(c.id) : 'none';
    assert.equal(count(pic[1], /class="co2 /g), { in: 8, out: 4, none: 6 }[dir], c.id);
    if (g.id === 'air') { assert.match(c.options[c.answer].vi, KINDS[dir]); assert.equal(count(pic[1], /class="move"/g) > 0, dir !== 'none'); }
    else assert.ok(count(pic[1], /class="move"/g) > 0, c.id);
  }));
});

test(ID + ': right first guesses complete each task; the reason shows only after the guess', () => {
  const m = game();
  assert.deepEqual(m.calls, []);
  m.model.GAMES.forEach((g, gi) => {
    m.tap('mode', gi);
    g.cases.slice(0, g.need).forEach((c, i) => {
      assert.equal(m.done().length, gi);
      m.tap('case', i);
      assert.ok(!m.says('vi').includes(c.why.vi));
      m.tap('pick', c.answer);
      assert.ok(m.says('vi').includes(c.why.vi) && m.says('en').includes(c.why.en));
    });
    assert.deepEqual(m.done(), TASKS.slice(0, gi + 1));
  });
});

test(ID + ': task 1 needs up, down and no change', () => {
  const m = game(), g = m.model.GAMES[0], f = m.model.co2Change;
  g.cases.forEach((c, i) => { if (f(c.id) !== 'none') { m.tap('case', i); m.tap('pick', c.answer); } });
  assert.deepEqual(m.calls, []);
  const i = g.cases.findIndex((c) => f(c.id) === 'none');
  m.tap('case', i); m.tap('pick', g.cases[i].answer);
  assert.deepEqual(m.done(), ['c9er-t1']);
});

test(ID + ': wrong guesses complete nothing and are never stuck', () => {
  const m = game();
  m.model.GAMES.forEach((g, gi) => {
    m.tap('mode', gi);
    for (let r = 0; r < 3; r++) g.cases.forEach((c, i) => { m.tap('case', i); m.tap('pick', (c.answer + 1) % 3); });
    assert.equal(m.done().length, gi);
    g.cases.forEach((c, i) => { m.tap('case', i); m.tap('pick', c.answer); });
    assert.equal(m.done().length, gi + 1, 'open again after all were missed');
  });
});

test(ID + ': blind pressing does not complete a task', () => {
  const run = (rounds, pick) => { const m = game(); for (let r = 0; r < rounds; r++) m.model.GAMES.forEach((g, gi) => { m.tap('mode', gi); g.cases.forEach((c, i) => { m.tap('case', i); pick(m, i); }); }); return m.calls; };
  [0, 1, 2].forEach((o) => {
    assert.deepEqual(run(4, (m) => m.tap('pick', o)), [], 'option ' + o + ' everywhere');
    assert.deepEqual(run(1, (m, i) => m.tap('pick', (o + i) % 3)), [], 'options in turn from ' + o);
  });
  assert.deepEqual(run(1, (m) => [0, 1, 2].forEach((o) => m.tap('pick', o))), [], 'every button once in order');
});

test(ID + ': a second guess on a question does not count', () => {
  const m = game(), g = m.model.GAMES[1];
  m.tap('mode', 1);
  m.tap('pick', (g.cases[0].answer + 1) % 3); m.tap('pick', g.cases[0].answer);
  m.tap('case', 1); m.tap('case', 0); m.tap('pick', g.cases[0].answer);
  m.tap('case', 1); m.tap('pick', g.cases[1].answer); m.tap('case', 2); m.tap('pick', g.cases[2].answer); m.tap('case', 3); m.tap('pick', g.cases[3].answer);
  assert.deepEqual(m.calls, []);
  m.tap('case', 0); m.tap('pick', g.cases[0].answer);   // free again after a new right answer
  assert.deepEqual(m.done(), ['c9er-t2']);
});

test(ID + ': case buttons follow the game: 8, then 6', () => {
  const m = game(), shown = () => m.role('case').all((e) => e.tag === 'button' && !e.hidden).length;
  assert.equal(shown(), 8); m.tap('mode', 1); assert.equal(shown(), 6);
});

test(ID + ': ' + 'widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = Array.from(H.mount().model.GAMES, (g) => [g.id, Array.from(g.cases, (c) => c.answer), 3, g.need]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 2, 1, 0, 0, 2], 3) >= 4, 'negative: the old places can be beaten');
});
