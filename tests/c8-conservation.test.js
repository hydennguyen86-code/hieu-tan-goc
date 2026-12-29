'use strict';
/* c8-conservation: atoms, masses and ratios recomputed, pictures measured, the three games and the free workbench played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-conservation';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-conservation/balance-eq'].model, A = { H: 1, O: 16, Al: 27, Fe: 56, C: 12 };
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const plainObj = (o) => JSON.parse(JSON.stringify(o));

/* ===== Counting atoms from the written formulas, independent of the widget ===== */
const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉'].map((c, i) => [c, i]));
function atomsIn(f) {
  const out = {};
  Array.from(f.replace(/[₀-₉]/g, (c) => SUB[c]).matchAll(/([A-Z][a-z]?)(\d*)/g)).forEach((a) => { out[a[1]] = (out[a[1]] || 0) + Number(a[2] || 1); });
  return out;
}
function side(s) {
  const out = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atomsIn(m[2]); Object.keys(a).forEach((k) => { out[k] = (out[k] || 0) + Number(m[1] || 1) * a[k]; }); });
  return out;
}
const str = (o) => Object.keys(o).sort().map((k) => k + o[k]).join(' '), mass = (o) => Object.keys(o).reduce((s, k) => s + A[k] * o[k], 0);
const matches = (e) => { const p = e.split(/ [→⇢] /); return str(side(p[0])) === str(side(p[1])); };
const formulas = (e) => e.split(/ [→⇢+] /).map((t) => t.replace(/^\d+/, '')).join();

test('schema, version, source comments, ids, videos, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'c8cv-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8cv-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-h2o', true], ['t-al2o3', true], ['t-fe3o4', true]]);
  assert.equal(lesson.videos.length, 5); assert.deepEqual(S.summary.links.map((l) => l.lesson), ['c8-reactions', 'c8-mole']);
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương I Bài 5/); ['epa.gov', 'pubchem', 'serc.carleton.edu', 'albert.io'].forEach((x) => assert.ok(src.includes(x), x));
});
test('hook: the picture asks, the reveal gives the reason first and its masses are right', () => {
  const w = H.svgWords(S.hook.figure.svg, 'vi'); assert.ok(w.includes('? g')); assert.equal(w.split('35,0 g').length, 2);
  assert.equal(H.svgWords(S.summary.keyPoints[0].svg, 'en').split('35.0 g').length, 3);
  assert.ok(S.hook.reveal.vi.indexOf('nguyên tử') < S.hook.reveal.vi.indexOf('20,8'));
  ['vi', 'en'].forEach((l) => { const n = H.numbersIn(S.hook.reveal[l]); assert.deepEqual(n, [20.8, 14.2, 23.3, 11.7, 35]); near(n[0] + n[1], n[4], 1e-9); near(n[2] + n[3], n[4], 1e-9); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); });
  /* a tenth of a mole: BaCl₂ 208, Na₂SO₄ 142, BaSO₄ 233, 2NaCl 117 */
  assert.deepEqual([137 + 71, 46 + 32 + 64, 137 + 96, 2 * 58.5], [208, 142, 233, 117]);
});

test('questions recomputed from their own words', () => {
  ['vi', 'en'].forEach((l) => {
    const first = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    let n = H.numbersIn(Q['c8cv-chk1'].prompt[l]); assert.deepEqual(n, [6, 4]); assert.deepEqual(first('c8cv-chk1'), [10, 5, 15]);
    const eq = /X \+ \S+ → \S+ \+ [^\s.]+/.exec(Q['c8cv-p1'].prompt[l])[0];
    assert.deepEqual(Q['c8cv-p1'].options.map((o) => matches(eq.replace('X', o.text[l]))), [true, false, false]);
    assert.ok(matches(/Na \+ Cl₂ → NaCl₂/.exec(Q['c8cv-p2'].prompt[l])[0]));
    assert.deepEqual(Q['c8cv-p2'].options.map((o) => matches(o.text[l])), [true, false, true]);
    assert.deepEqual(Q['c8cv-p2'].options.map((o) => formulas(o.text[l]) === 'Na,Cl₂,NaCl'), [true, true, false]);
    n = H.numbersIn(Q['c8cv-p4'].prompt[l]); assert.deepEqual(n, [12, 18, 19]); assert.deepEqual(first('c8cv-p4'), [n[0] + n[1] - n[2], n[0] + n[1], n[0] + n[1] + n[2]]);
    n = H.numbersIn(Q['c8cv-a1'].prompt[l]); assert.deepEqual(n, [4, 3, 2, 12]); assert.deepEqual(first('c8cv-a1'), [n[1] * n[3] / n[0], n[1], n[1] + n[3] - n[0]]);
    const g = [4 * A.Al, 6 * A.O, 2 * mass(atomsIn('Al₂O₃'))]; assert.equal(g[0] + g[1], g[2]); assert.ok(Q['c8cv-a1'].explain[l].includes(g.join(' : ') + ' = ' + g.map((x) => x / 12).join(' : ')));
    n = H.numbersIn(Q['c8cv-a2'].prompt[l]); assert.deepEqual(n, [5.6, 5.9, 0.3]); near(n[1] - n[0], n[2], 1e-9); near(n[2] * 2 * A.Fe / (3 * A.O), 0.7, 1e-9);
    assert.deepEqual(H.numbersIn(Q['c8cv-a2'].options[1].feedback[l]), [0.3, 0.7, 1]); assert.ok(matches(/4Fe \+ 3O₂ → 2Fe₂O₃/.exec(Q['c8cv-a2'].explain[l])[0]));
  });
});
test('safety and conditions of the quicklime, rust and coal questions', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text; assert.match(warn.vi, /Barium chloride độc.*ăn da.*chỉ thầy cô/); assert.match(warn.en, /only the teacher/);
  const p3 = Q['c8cv-p3'], a2 = Q['c8cv-a2'], a3 = Q['c8cv-a3'];
  assert.match(p3.prompt.vi, /hở/); assert.match(p3.prompt.en, /open/); assert.doesNotMatch(p3.prompt.vi + p3.prompt.en, /đi vào|enter|get in|take in/);
  assert.match(p3.explain.vi, /ăn da.*không chạm vào/); assert.match(p3.explain.en, /never touch/);
  assert.match(a2.prompt.vi, /[Gg]iả sử.*ngậm nước.*gần đúng.*chưa bong/); assert.match(a2.explain.vi, /gần đúng/);
  [a3.explain, a3.model].forEach((t) => { assert.match(t.vi, /CO .*rất độc.*phòng kín/); assert.match(t.en, /[Nn]ever burn coal in a closed room/); });
});

/* ===== Pictures ===== */
const chains = S.why.blocks.filter((b) => b.type === 'chain'), at = (svg, c) => [...svg.matchAll(new RegExp('<circle class="' + c + '" cx="([\\d.]+)" cy="([\\d.]+)"', 'g'))].map((m) => ({ x: +m[1], y: +m[2] }));
const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function bent(o, hs) { const h = hs.filter((p) => gap(p, o) < 24); assert.equal(h.length, 2); near(Math.acos(((h[0].x - o.x) * (h[1].x - o.x) + (h[0].y - o.y) * (h[1].y - o.y)) / gap(h[0], o) / gap(h[1], o)) * 180 / Math.PI, 104.5, 3); }
test('why: six lines in two chains, each with its own picture, the check after the first', () => {
  assert.deepEqual(chains.map((c) => c.items.length), [3, 3]); assert.equal(new Set(chains.flatMap((c) => c.items.map((i) => i.svg))).size, 6);
  assert.deepEqual(S.why.blocks.map((b) => b.type), ['chain', 'check', 'chain', 'callout', 'callout']);
});
test('pictures: atoms, masses, bubbles and ratios counted from the drawings', () => {
  const [atom, keep, open] = chains[0].items.map((i) => i.svg), [steps, sub, ratio] = chains[1].items.map((i) => i.svg);
  [['H', 4], ['O', 2]].forEach(([c, n]) => [(p) => p.x < 200, (p) => p.x > 200].forEach((f) => assert.equal(at(atom, 'atom-' + c).filter(f).length, n, c)));
  at(atom, 'atom-O').filter((p) => p.x > 200).forEach((o) => bent(o, at(atom, 'atom-H')));
  const w = [...keep.matchAll(/class="mass" x="\d+" y="\d+" width="(\d+)"/g)].map((m) => +m[1]); assert.equal(w.length, 4); assert.equal(w[0] + w[1], w[2] + w[3]);
  const b = at(open, 'bubble'); assert.ok(b.length >= 6 && b.every((p) => p.x > 200)); assert.ok(b.some((p) => p.y < 72), 'some gas is above the rim'); assert.match(open, /class="down"/);
  const eqs = H.svgWords(steps, 'vi').split(' · ').filter((t) => /[→⇢]/.test(t)); assert.deepEqual(eqs.map(matches), [false, true, true]); eqs.forEach((e) => assert.equal(formulas(e), 'Al,O₂,Al₂O₃'));
  assert.deepEqual(side('4Al + 3O₂'), { Al: 4, O: 6 });
  const left = (p) => p.x < 200; assert.deepEqual([at(sub, 'atom-H').filter(left).length, at(sub, 'atom-O').filter(left).length], [4, 2]); assert.deepEqual([at(sub, 'atom-H').length - 4, at(sub, 'atom-O').length - 2], [2, 2]);
  const part = (c) => ratio.split('class="' + c + '"')[1].split('</g>')[0]; assert.equal(at(part('ratio-h2'), 'atom-H').length / 2, 2); assert.equal(at(part('ratio-o2'), 'atom-O').length / 2, 1); assert.equal(at(part('ratio-h2o'), 'atom-O').length, 2);
  assert.match(H.svgWords(ratio, 'vi'), /Số mol · 2 · : · 1 · : · 2/);
  /* p1: molecules as in the equation, X closed, no formula or total of X */
  const x = Q['c8cv-p1'].figure.svg, down = (p) => p.y > 120; assert.equal(at(x, 'p-O').filter((p) => !down(p)).length, 10); assert.equal(at(x, 'p-O').filter(down).length, 10); assert.equal(at(x, 'p-C').length, 3); assert.equal(at(x, 'p-H').length, 8);
  assert.doesNotMatch(H.svgWords(x, 'vi') + Q['c8cv-p1'].figure.alt.vi, /C₃|H₈|: ?8/);
});

/* ===== The games ===== */
const GAMES = ['pans', 'notes', 'gaps'], LIST = { pans: M.PANS, notes: M.NOTES, gaps: M.GAPS }, OK = { pans: [1, 0, 0, 2, 2, 1], notes: [0, 2, 2, 1, 1, 0], gaps: [2, 1, 1, 0, 0, 2] }, TASK = { pans: 't-h2o', notes: 't-al2o3', gaps: 't-fe3o4' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
function openBench() { const w = H.mount(); GAMES.forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3].forEach((i) => play(w, g, i, OK[g][i])); }); press(w, 'mode', 'bench'); return w; }

test('games: right places follow from the atoms', () => {
  const T = (n, f) => (n === 1 ? '' : n) + f;
  GAMES.forEach((g) => LIST[g].forEach((c, i) => { assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3); }));
  M.PANS.forEach((c) => {
    const l = side(T(c.k[0], 'H₂') + ' + ' + T(c.k[1], 'O₂')), r = side(T(c.k[2], 'H₂O')), d = mass(l) - mass(r); assert.equal(c.result, d > 0 ? 'left' : d < 0 ? 'right' : 'level', c.id);
    const w = open('pans'); play(w, 'pans', M.PANS.indexOf(c), 0); const m = w.svg().match(/data-l="(\d+)" data-r="(\d+)"/); assert.equal(Math.sign(m[1] - m[2]), Math.sign(d), 'the drawn beam');
    const words = H.svgWords(w.svg(), 'vi'); assert.ok(words.includes(l.H + ' H, ' + l.O + ' O') && words.includes(r.H + ' H, ' + r.O + ' O'));
    assert.equal(at(w.svg(), 'atom-H').length, l.H + r.H); assert.equal(at(w.svg(), 'atom-O').length, l.O + r.O);
  });
  M.NOTES.forEach((c) => {
    const p = c.eq.split(' → '); assert.deepEqual(plainObj(c.l), side(p[0])); assert.deepEqual(plainObj(c.r), side(p[1]));
    assert.equal(c.result, !matches(c.eq) ? 'count' : formulas(c.eq) === 'Al,O₂,Al₂O₃' ? 'good' : 'swap', c.id); assert.equal(!!c.bad, c.result === 'swap');
  });
  M.GAPS.forEach((c) => { const eq = (k) => k[0] + 'Fe + ' + k[1] + 'O₂ → ' + k[2] + 'Fe₃O₄'; assert.deepEqual(plainObj(c.order).filter((v) => matches(eq(c.k.map((n, i) => (i === c.miss ? v : n))))), [c.result], c.id); });
});
test('games: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); LIST[g].forEach((c, i) => {
    press(w, g + '-case', i); const s = H.svgWords(w.svg(), 'vi'); assert.match(s, /\?/); assert.doesNotMatch(s, g === 'gaps' ? /≠/ : /[=≠]/); if (g === 'pans') { const m = w.svg().match(/data-l="(\d+)" data-r="(\d+)"/); assert.equal(m[1], m[2]); }
    assert.ok(!w.says('vi').includes(c.why.vi));
  }); assert.deepEqual(w.calls, []); });
});
test('games: doing what the task texts say completes them, one task for each game', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /ngay lần đầu 4 câu/); assert.match(t.text.en, /4 right on the first guess/); });
  GAMES.forEach((g) => { const w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, []); play(w, g, 5, OK[g][5]); assert.deepEqual(w.calls, [TASK[g]]); play(w, g, 4, OK[g][4]); assert.equal(w.calls.length, 1); });
});
test('games: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); assert.ok(w.says('vi').includes(LIST[g][0].why.vi)); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(x.calls, [TASK[g]]);
  });
});
test('games: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    const rank = (c, k) => [...c.order].sort((a, b) => a - b)[k], same = g === 'gaps' ? [0, 1, 2].map((k) => (c) => c.order.indexOf(rank(c, k))) : LIST[g][0].order.map((k) => (c) => c.order.indexOf(k));
    same.forEach((f) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, f(c))); assert.deepEqual(w.calls, [], g); });
  });
  const w = open('pans', (s) => s.replace('lock[id] = true;', '')); OK.pans.forEach((_, i) => { press(w, 'pans-case', i); [0, 1, 2].forEach((p) => press(w, 'pans-pick', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative'); assert.equal(new Set(GAMES.map((g) => OK[g].join())).size, 3);
});

/* ===== The free workbench (the old balancing tool) ===== */
const EQ = { 'h2-o2': ['H₂', 'O₂', 'H₂O'], 'al-o2': ['Al', 'O₂', 'Al₂O₃'], 'fe-o2': ['Fe', 'O₂', 'Fe₃O₄'] };
const coeffs = (w) => w.role('panel-bench').all((e) => /^wk-label/.test(e.className)).map((e) => Number(/: (\d)$/.exec(e.textContent)[1]));
function eachState(visit) {
  const w = openBench();
  Object.keys(EQ).forEach((eq) => { press(w, 'equation', eq);
    for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) for (let c = 1; c <= 6; c++) {
      const want = [a, b, c]; EQ[eq].forEach((f, i) => { let d = want[i] - coeffs(w)[i]; for (; d; d -= Math.sign(d)) w.press({ term: f, op: d > 0 ? 'plus' : 'minus' }); }); visit(w, eq, want);
    } });
}
test('model: old pure functions', () => {
  M.EQUATIONS.forEach((e) => e.left.concat(e.right).forEach((t) => assert.deepEqual(plainObj(t.atoms), atomsIn(t.f))));
  assert.deepEqual([['h2-o2', [1, 1, 1]], ['h2-o2', [2, 1, 2]], ['al-o2', [4, 3, 2]], ['al-o2', [2, 3, 2]], ['fe-o2', [3, 2, 1]]].map((x) => M.isBalanced(x[0], x[1])), [false, true, true, false, true]);
  assert.deepEqual([[4, 2, 4], [4, 3, 2], [6, 3, 6]].map((k) => M.commonFactor(k)), [2, 1, 3]); assert.equal(M.massAfter([20.8, 14.2]), 35); assert.equal(M.massAfter([23.3, 11.7]), 35);
  assert.deepEqual(Object.keys(M.tasksDone({ solved: { 'h2-o2': true, 'al-o2': true, 'fe-o2': true } })).sort(), ['t-al2o3', 't-fe3o4', 't-h2o']);
});
test('workbench: closed until all three games are done, never ticks a task, buttons stay', () => {
  const v = H.mount(), hidden = (w) => !w.shown(find(w, 'mode', 'bench')); assert.ok(hidden(v)); assert.ok(!w0(v));
  GAMES.forEach((g, n) => { press(v, 'mode', g); [0, 1, 2, 3].forEach((i) => play(v, g, i, OK[g][i])); assert.equal(hidden(v), n < 2); });
  assert.match(v.says('vi'), /Bàn thử tự do đã mở/); press(v, 'mode', 'bench'); assert.ok(w0(v)); assert.equal(v.calls.length, 3);
  const w = openBench(), all = w.buttons(); w.press({ term: 'H₂', op: 'plus' }); w.press({ term: 'H₂O', op: 'plus' }); assert.match(w.svg(), /Hai vế đã cân bằng/); assert.equal(w.calls.length, 3); w.buttons().forEach((b, i) => assert.equal(b, all[i]));
  w.press({ term: 'O₂', op: 'minus' }); assert.deepEqual(coeffs(w), [2, 1, 2]); for (let i = 0; i < 9; i++) w.press({ term: 'O₂', op: 'plus' }); assert.deepEqual(coeffs(w), [2, 6, 2]); press(w, 'equation', 'h2-o2'); assert.deepEqual(coeffs(w), [2, 6, 2]);
  function w0(x) { return x.shown(x.role('panel-bench')); }
});
const benchStates = [];
test('workbench: beam, counts, balls and messages agree in all 648 states; every state passes rule 91', () => {
  let simple = 0;
  eachState((w, eq, k) => {
    const svg = w.svg(), V = w.role('panel-bench').text('vi'), f = EQ[eq], l = side(k[0] + f[0] + ' + ' + k[1] + f[1]), r = side(k[2] + f[2]), ok = str(l) === str(r), d = Math.sign(mass(r) - mass(l)), where = eq + ' ' + k;
    const beam = svg.match(/class="beam"[^>]*/)[0]; assert.equal(Math.sign(H.num(beam, 'y2') - H.num(beam, 'y1')), d, where); assert.equal(d === 0, ok, where);
    [[l, 0], [r, 1]].forEach(([s, right]) => Object.keys(s).forEach((e) => { assert.ok(svg.includes('>' + e + ': ' + s[e] + '</text>'), where); assert.equal(at(svg, 'atom-' + e).filter((p) => (p.x > 200) === !!right).length, s[e] > 8 ? 7 : s[e], where); }));
    const g = [6, 5, 4, 3, 2].find((q) => k.every((c) => c % q === 0)); assert.equal(/Chuẩn xác/.test(V), ok && !g); if (ok && g) { assert.ok(V.includes('chia các hệ số cho ' + g)); simple++; } if (!ok) assert.match(V, /chưa bằng nhau/);
    H.checkRule91Svg(svg, 'workbench ' + where);
    benchStates.push({ vi: V + ' ' + H.svgWords(svg, 'vi'), en: w.role('panel-bench').text('en') + ' ' + H.svgWords(svg, 'en') });
  });
  assert.equal(benchStates.length, 648); assert.equal(simple, 3);
});

/* ===== Pictures measured, words, reading order ===== */
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => { [p, (p + 1) % 3].forEach((q) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', q); snap();
  }); }));
  return out;
}
test('rule 91: every drawn figure and game picture', () => {
  H.rule91Negatives(); const figs = H.allSvgs(S); assert.ok(figs.length >= 11); figs.forEach((f) => { H.checkRule91Svg(f[1], f[0]); assert.doesNotMatch(H.svgWords(f[1], 'en'), /PTHH|_/); }); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'game state ' + i));
});
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2'].map((x) => ['c8cv-' + x, 0]))); H.checkBalance(lesson);
  /* the games and the workbench use small whole numbers, so sharing them with p1, a1 or chk1 says nothing; no state shows 12 Al with 9 O₂ */
  const seen = states().concat(benchStates); H.checkSeenBefore(lesson, seen, 'c8cv-p4', (scene, id) => /^widget/.test(scene) && /^c8cv-(p1|a1|chk1)$/.test(id));
  seen.forEach((s) => assert.doesNotMatch(s.vi + s.en, /9O₂|12Al/));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14)));
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v)), part = words([S.hook, S.explore, S.why.blocks.filter((b) => b.type === 'chain'), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/NaCl₂|muối ăn|C₃H|propane|gỉ|\brust|\bđinh\b|than tổ ong|\bcoal\b|\bxỉ\b|vôi sống|quicklime|nặng hơn|heavier/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not open with "right"', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct|Exact)/, id); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { assert.ok(o.vi.trim() && o.en.trim(), at); if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằặẹẻẽếềểệịọỏốồổộớờởợụủứừửựỳỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); } return; }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
