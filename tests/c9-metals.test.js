'use strict';
/* c9-metals: equations balanced, series order, pictures measured, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-metals';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c9-metals/metal-lab'].model;
const series = ['K', 'Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Pb', 'H', 'Cu', 'Ag', 'Au'];
const chains = S.why.blocks.filter((b) => b.type === 'chain');
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);

/* ===== Checks kept from the first version ===== */
test('series displays the textbook order with H as a reference point', () => {
  series.forEach((symbol, i) => assert.equal(model.rank(symbol), i));
  assert.equal(model.rank('Cl'), -1);
  assert.equal(model.compare('Fe', 'Cu'), 1);
  assert.equal(model.compare('Cu', 'Fe'), -1);
  assert.equal(model.compare('Ag', 'Ag'), 0);
  assert.equal(model.compare('Zn', 'N'), null);
  [S.summary.figure.svg, S.why.blocks.find((b) => b.type === 'figure' && /data-series/.test(b.svg)).svg].forEach((svg) =>
    assert.deepEqual([...svg.matchAll(/data-series="([A-Za-z]+)"/g)].map((m) => m[1]), series));
});
test('HCl examples and salt substitution predictions use different reference points', () => {
  assert.equal(model.predictsHydrogen('Zn'), true);
  for (const metal of ['H', 'Cu', 'Ag', 'Au']) assert.equal(model.predictsHydrogen(metal), false);
  assert.equal(model.predictsDisplacement('Fe', 'Cu'), true);
  assert.equal(model.predictsDisplacement('Cu', 'Fe'), false);
  assert.equal(model.predictsDisplacement('Cu', 'Ag'), true);
  assert.equal(model.predictsDisplacement('Zn', 'Cu'), true);
  for (const metal of ['K', 'Na', 'Ca']) assert.equal(model.predictsDisplacement(metal, 'Cu'), false);
});
test('hydrogen bubbles appear only on the zinc side; three everyday uses are drawn', () => {
  const xs = [...chains[2].items[2].svg.matchAll(/class="hydrogen-bubble" cx="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.ok(xs.length > 0 && xs.every((x) => x < 200));
  const fig = S.why.blocks.find((b) => b.id === 'c9-met-chain-daily-uses');
  ['Dẫn nhiệt', 'Ánh kim', 'Tính dẻo', 'Nồi nhôm', 'Thìa inox', 'Giấy nhôm'].forEach((t) => assert.ok(fig.svg.includes('>' + t + '<'), t));
  assert.ok(!/giấy bạc/i.test(JSON.stringify(lesson)), 'foil is aluminium, not silver');
});

test('schema, version, hook', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 8);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3); assert.equal(S.hook.options[0].text.en, 'Copper');
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?')); assert.doesNotMatch(S.hook.figure.svg, /#c2410c/, 'no copper drawn before the guess');
});

/* ===== Chemistry ===== */
const SUB = { '₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9 };
function countAtoms(side) {
  const out = {};
  side.split(' + ').forEach((term) => {
    const m = term.trim().match(/^(\d*)(.+)$/), k = Number(m[1] || 1);
    const f = m[2].replace(/[₀-₉]/g, (c) => SUB[c]).replace(/\(([^)]+)\)(\d+)/g, (_, g, n) => g.repeat(Number(n)));
    Array.from(f.matchAll(/([A-Z][a-z]?)(\d*)/g)).forEach((a) => { out[a[1]] = (out[a[1]] || 0) + k * Number(a[2] || 1); });
  });
  return Object.entries(out).sort();
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z][A-Za-z₀-₉]*\\)[₀-₉]*)+';
const EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*', 'g');
test('every equation in texts, pictures and widget is balanced', () => {
  const seen = new Set();
  let arrows = 0;
  (function walk(o) {
    if (typeof o === 'string') { const m = o.match(EQ) || []; arrows += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })([S, model.METALS, model.SALTS]);
  assert.equal(arrows, 0, 'every → belongs to a full equation');
  ['2Cu + O₂ → 2CuO', '4Al + 3O₂ → 2Al₂O₃', '2Fe + 3Cl₂ → 2FeCl₃', 'Fe + S → FeS', '2Na + 2H₂O → 2NaOH + H₂', 'Zn + H₂O → ZnO + H₂', 'Zn + 2HCl → ZnCl₂ + H₂', 'Fe + CuSO₄ → FeSO₄ + Cu',
    'Fe + 2HCl → FeCl₂ + H₂', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag', 'Zn + CuSO₄ → ZnSO₄ + Cu', '2K + 2H₂O → 2KOH + H₂', 'Ca + 2H₂O → Ca(OH)₂ + H₂', 'Zn + Pb(NO₃)₂ → Zn(NO₃)₂ + Pb', 'Fe + 2AgNO₃ → Fe(NO₃)₂ + 2Ag'
  ].forEach((e) => assert.ok(seen.has(e), 'found ' + e));
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(countAtoms(p[0]), countAtoms(p[1]), e); });
  assert.notDeepEqual(countAtoms('Cu + O₂'), countAtoms('CuO'), 'negative');
});

test('numbers of the questions, recomputed', () => {
  /* the nail: one Fe out, one Cu in */
  const [fe, cu] = [...Q['check-salt'].prompt.vi.matchAll(/(\d+) amu/g)].map((m) => Number(m[1]));
  assert.deepEqual([fe, cu], [56, 64]); assert.ok(cu > fe);
  assert.ok(Q['check-salt'].options[0].feedback.vi.includes(cu + ' − ' + fe + ' = ' + (cu - fe) + ' amu'));
  /* same length and resistance: mass goes as resistivity x density */
  const rho = { Ag: 1.59, Cu: 1.68, Al: 2.82, Fe: 9.70 }, d = { Cu: 8.96, Al: 2.70 };
  const [kgCu, kgAl] = [...Q['a-wire'].prompt.vi.matchAll(/(\d+) kg/g)].map((m) => Number(m[1]));
  near(kgCu * rho.Al * d.Al / (rho.Cu * d.Cu), kgAl, 1);
  const r = [...Q['a-wire'].figure.svg.matchAll(/class="cut"[^>]* r="([\d.]+)"/g)].map((m) => Number(m[1]));
  near(r[1] * r[1] / (r[0] * r[0]), rho.Al / rho.Cu, 0.01);
  /* conductivity bars */
  const w = [...chains[0].items[1].svg.matchAll(/class="conduct"[^>]* width="([\d.]+)"/g)].map((m) => Number(m[1]));
  ['Ag', 'Cu', 'Al', 'Fe'].forEach((m, i) => near(w[i] / w[1], rho.Cu / rho[m], 0.002, m));
  /* three tubes: bubbles follow the series, none after H */
  const n = [55, 175, 295].map((x) => [...Q['p-series'].figure.svg.matchAll(/class="hydrogen-bubble" cx="([\d.]+)"/g)].filter((m) => m[1] > x && m[1] < x + 50).length);
  assert.ok(n[0] > n[1] && n[1] > 0 && n[2] === 0, n.join());
  const order = H.right(Q['p-series'], 'vi').match(/là (\w+)/g).map((s) => s.slice(3));
  assert.ok(model.rank(order[0]) < model.rank(order[1]) && model.predictsHydrogen(order[1]) && !model.predictsHydrogen(order[2]));
});

test('safety', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /không thử acid, K, Na hay lửa ở nhà, kể cả khi có bố mẹ.*phòng thí nghiệm.*thầy cô.*kính bảo hộ/);
  assert.match(w.en, /Never.*at home, even with your parents.*school lab.*goggles/);
  assert.doesNotMatch(S.apply.mission.vi, /acid|lửa|nung|đun|pin|điện/);
  ['p-series', 'p-replace', 'p-oxide', 'a-copper'].forEach((id) => assert.match(Q[id].prompt.vi, /[Cc]ô giáo/, id));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { water: [0, 2, 2, 1, 1, 0], salt: [1, 0, 0, 2, 2, 1] }, GAMES = ['water', 'salt'];
const TASKS = { water: ['zinc-acid', 'copper-acid'], salt: ['iron-salt', 'copper-salt'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the series', () => {
  model.METALS.forEach((c, i) => {
    const want = model.rank(c.metal) < 3 ? 'both' : model.predictsHydrogen(c.metal) ? 'acid' : 'none';
    assert.equal(c.result, want, c.id); assert.equal(c.order.indexOf(want), OK.water[i], c.id); assert.equal(new Set(c.order).size, 3);
  });
  model.SALTS.forEach((c, i) => {
    const want = model.rank(c.metal) < 3 ? 'water' : model.predictsDisplacement(c.metal, c.saltMetal) ? 'coat' : 'none';
    assert.equal(c.result, want, c.id); assert.equal(c.order.indexOf(want), OK.salt[i], c.id); assert.equal(new Set(c.order).size, 3);
    assert.ok(c.salt.startsWith(c.saltMetal));
  });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(bubble|coat|metal)"/); assert.doesNotMatch(w.says('vi'), /Đúng\.|→/); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  assert.match(S.explore.tasks[0].text.vi, /4 kim loại/); assert.match(S.explore.tasks[2].text.vi, /4 cặp/); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  GAMES.forEach((g) => {
    const list = g === 'water' ? model.METALS : model.SALTS, first = list[0].result;
    /* four right ones covering only two kinds, then one of the third kind */
    const third = list.map((c) => c.result).find((r) => r !== first), two = list.map((_, i) => i).filter((i) => [first, third].includes(list[i].result)), last = list.findIndex((c) => ![first, third].includes(c.result));
    const w = open(g); assert.equal(two.length, 4);
    two.slice(0, 3).forEach((i) => play(w, g, i, OK[g][i])); play(w, g, two[0], OK[g][two[0]]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, two[3], OK[g][two[3]]); assert.deepEqual(done(w), [TASKS[g][0]]);
    play(w, g, last, OK[g][last]); assert.deepEqual(done(w), TASKS[g]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 0, ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok', 'right ones stay right');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), TASKS[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    const list = g === 'water' ? model.METALS : model.SALTS;
    list[0].order.forEach((k) => { const w = open(g); list.forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('water');
  model.METALS.forEach((c, i) => {
    play(w, 'water', i, OK.water[i]); const xs = [...w.svg().matchAll(/class="bubble" cx="([\d.]+)"/g)].map((m) => Number(m[1]));
    assert.deepEqual([xs.some((x) => x < 200), xs.some((x) => x > 200)], [c.result === 'both', c.result !== 'none'], c.id);
  });
  const before = w.buttons(); press(w, 'mode', 'salt');
  model.SALTS.forEach((c, i) => {
    play(w, 'salt', i, OK.salt[i]); const s = w.svg();
    assert.equal(/class="bubble"/.test(s), c.result === 'water', c.id); assert.equal(/class="coat"/.test(s), c.result === 'coat', c.id);
    if (c.result === 'coat') assert.ok(s.includes('fill="' + model.COLOR[c.saltMetal] + '"'));
  });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  const lit = w.role('series').children.filter((x) => x.getAttribute('data-on') === '1').map((x) => x.textContent); assert.deepEqual(lit, ['Mg', 'Fe']);
  w = open('water', (s) => s.replace('lock[id] = true;', '')); OK.water.forEach((_, i) => { press(w, 'water-case', i); [0, 1, 2].forEach((p) => press(w, 'water-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), photos = figs.filter((f) => /<image /.test(f[1]));
  assert.deepEqual(photos.map((f) => f[1].match(/([\w-]+)\.jpg/)[1]).sort(), ['coated-iron-strip', 'copper-wire-core', 'iron-nail-blue-solution']);
  assert.match(chains[0].items[0].svg, /copper-wire-core/);
  figs.filter((f) => !photos.includes(f)).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  const at = {}; Object.keys(Q).forEach((id) => { at[id] = 0; });
  assert.deepEqual(Object.keys(at), ['check-salt', 'p-series', 'p-mistake', 'p-replace', 'p-oxide', 'c9-met-whatif-zinc-salt', 'a-wire', 'a-copper']);
  H.checkQuestions(lesson, at); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'p-oxide');
  assert.ok(H.wordCount(Q['check-salt'].prompt.vi) <= 35);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/xô|bucket|phong bì|envelope|nam châm|magnet|nặng hơn|heavier|cột|poles|Cu \+ 2AgNO₃|Zn \+ CuSO₄|bột đồng|copper powder/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, id); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
