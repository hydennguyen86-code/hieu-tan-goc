'use strict';
/* c8-salts v3: formulas and equations recomputed, solubility table against an independent copy, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-salts';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const raw = H.readLesson(), lesson = JSON.parse(JSON.stringify(raw).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-salts/salt-builder'].model, chains = S.why.blocks.filter((b) => b.type === 'chain');
const ids = (n) => n.map((x) => 'c8sa-' + x);

/* ===== Chemistry, independent of the widget ===== */
const SUBS = '₀₁₂₃₄₅₆₇₈₉', subNumber = (s) => (s ? Number([...s].map((c) => SUBS.indexOf(c)).join('')) : 1);
function atomsOf(formula) {
  const st = [{}];
  assert.match(formula, /^(?:[A-Z][a-z]?|[()]|[₀-₉])+$/, 'formula ' + formula);
  for (const m of formula.matchAll(/([A-Z][a-z]?)([₀-₉]*)|(\()|\)([₀-₉]*)/g)) {
    const top = st[st.length - 1];
    if (m[3]) st.push({});
    else if (m[1]) top[m[1]] = (top[m[1]] || 0) + subNumber(m[2]);
    else { const g = st.pop(), up = st[st.length - 1]; Object.keys(g).forEach((k) => { up[k] = (up[k] || 0) + g[k] * subNumber(m[4]); }); }
  }
  return st[0];
}
function side(s) {
  const all = {};
  s.split('+').forEach((t) => { const m = t.replace(/[↓↑]/g, '').trim().match(/^(\d*)(.+)$/), a = atomsOf(m[2]); Object.keys(a).forEach((k) => { all[k] = (all[k] || 0) + a[k] * Number(m[1] || 1); }); });
  return JSON.stringify(Object.keys(all).sort().map((k) => [k, all[k]]));
}
const balanced = (eq) => { const s = eq.split('→').map(side); return s[0] === s[1]; };
function equationsIn(text) {
  const F = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)+[↓↑]?', s = F + '(?: \\+ ' + F + ')*';
  return text.match(new RegExp(s + ' → ' + s, 'g')) || [];
}
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
/* Table 11.3 of the grade-8 book, p. 49, typed again from the page: K Na Ag Mg Ca Ba Zn Cu Fe(II) Fe(III) Al */
const COL = ['K', 'Na', 'Ag', 'Mg', 'Ca', 'Ba', 'Zn', 'Cu', 'Fe2', 'Fe3', 'Al'], TABLE = { Cl: 'ttktttttttt', NO3: 'ttttttttttt', SO4: 'ttitikttttt', CO3: 'ttkkkkk-k--', PO4: 'ttkkkkkkkkk' };
const VAL = { K: 1, Na: 1, Ag: 1, Mg: 2, Ca: 2, Ba: 2, Zn: 2, Cu: 2, Fe2: 2, Fe3: 3, Al: 3 }, RAD = { Cl: ['Cl', 1], NO3: ['N', 1], SO4: ['S', 2], CO3: ['C', 2], PO4: ['P', 3] };

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ids(['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-agcl', true], ['t-baso4', true], ['t-naco3', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-acids-bases', 'c8-oxides', 'c8-solutions']);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60);
  assert.doesNotMatch(words([S.hook.scenario, S.hook.prompt, S.hook.figure, S.hook.options], 'vi'), /NaCl|CaCO₃|CaSO₄|ion|gốc acid/, 'a guess before any formula');
  assert.doesNotMatch(words(S, 'vi'), /không ăn được/, 'CaSO₄ is used in tofu');
});
test('safety', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning'); assert.equal(w.length, 1);
  assert.match(w[0].text.vi, /CuSO₄, AgNO₃, BaCl₂ độc hoặc gây bỏng, chỉ thầy cô dùng, có kính, găng\. Không chạm hay nếm\. Lọ mất nhãn: không mở, báo thầy cô/);
  assert.match(w[0].text.en, /toxic or burn skin; only teachers use them, with goggles and gloves\. Never touch or taste.*leave it closed and tell the teacher/);
  assert.match(Q['c8sa-a1'].explain.vi, /Chỉ thầy cô thử hoá chất mất nhãn; không bao giờ nếm hay ngửi/); assert.match(Q['c8sa-a1'].explain.en, /Only a teacher tests unlabelled chemicals; never taste or sniff/);
  assert.match(Q['c8sa-a2'].explain.vi, /đeo kính và găng tay/); assert.match(Q['c8sa-a3'].prompt.vi, /^Viết trên giấy/); assert.match(Q['c8sa-a3'].explain.vi, /chỉ thầy cô điều chế/);
  M.MIX.forEach((c) => { assert.match(c.say.vi, /^Thầy cô trộn/); assert.match(c.say.en, /^A teacher mixes/); });
});
test('learning part: two chain blocks with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type), ['chain', 'callout', 'check', 'chain', 'callout', 'callout']); assert.deepEqual(chains.map((c) => c.items.length), [3, 4]);
  const items = chains.flatMap((c) => c.items), all = items.map((i) => i.text.vi).join(' ');
  assert.equal(new Set(items.map((i) => i.svg)).size, 7);
  ['H⁺', 'NH₄⁺', 'tên gốc acid', 'iron(II) chloride', 'mạnh hơn', 'kết tủa', 'CO₂', 'oxide base', 'oxide acid'].forEach((x) => assert.ok(all.includes(x), x));
  assert.equal(atomsOf('FeCl₂').Cl, 2);
  /* names of the radicals, each once */
  const names = H.svgWords(items[1].svg, 'vi'); M.ANIONS.forEach((a) => assert.ok(names.includes(a.rad + ' · ' + a.nameEn), a.rad));
  /* crystal: neighbours always differ */
  const ions = [...items[0].svg.matchAll(/<g class="ion-(na|cl)"><circle cx="(\d+)" cy="(\d+)"/g)].map((m) => ({ k: m[1], x: +m[2], y: +m[3] }));
  assert.equal(ions.filter((i) => i.k === 'na').length, 3); assert.equal(ions.length, 6);
  ions.forEach((a) => ions.forEach((b) => { if (Math.hypot(a.x - b.x, a.y - b.y) === 62) assert.notEqual(a.k, b.k); }));
  /* 2 K⁺ and 2 Cl⁻ stay in the water, as in + 2KCl */
  const w = H.svgWords(items[4].svg, 'vi').split(' · '); assert.equal(w.filter((x) => x === 'K⁺').length, 2); assert.equal(w.filter((x) => x === 'Cl⁻').length, 2);
  const ar = [...items[6].svg.matchAll(/<path d="M(\d+),(\d+) L(\d+),(\d+) M/g)].map((m) => m.slice(1).map(Number)); assert.deepEqual(ar, [[118, 76, 148, 106], [282, 76, 252, 106], [118, 204, 148, 172], [282, 204, 252, 172]]);
  const myth = S.why.blocks.filter((b) => b.kind === 'myth').map((b) => b.text.vi); assert.equal(myth.length, 2); assert.match(myth[1], /không phản ứng với nước/); assert.doesNotMatch(myth[1], /Ag|Zn/, 'p2 is about Ag and Zn');
});
test('every equation is balanced', () => {
  const all = new Set(['vi', 'en'].flatMap((l) => equationsIn(words(S, l) + states().map((s) => s[l]).join(' · '))));
  ['Fe + CuSO₄ → FeSO₄ + Cu', 'NaCl + AgNO₃ → AgCl↓ + NaNO₃', 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O', 'BaCl₂ + K₂SO₄ → BaSO₄↓ + 2KCl', 'NaHCO₃ + HCl → NaCl + CO₂↑ + H₂O', 'K₂CO₃ + 2HCl → 2KCl + CO₂↑ + H₂O', 'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl', 'Na₂CO₃ + 2HNO₃ → 2NaNO₃ + CO₂↑ + H₂O'].forEach((e) => assert.ok(all.has(e), e));
  assert.deepEqual([...all].filter((e) => !balanced(e)), []); assert.ok(!balanced('BaCl₂ + K₂SO₄ → BaSO₄↓ + KCl'), 'negative');
});
test('questions: each answer from the chemistry of its prompt', () => {
  assert.deepEqual(Q['c8sa-chk1'].options.map((o) => { const a = atomsOf(o.text.vi); return a.Mg * 2 === a.N; }), [true, false, false]);
  ['vi', 'en'].forEach((l) => { const n = H.numbersIn(Q['c8sa-p1'].prompt[l]); assert.deepEqual(n, [4, 100, 1, 5, 100]); assert.match(Q['c8sa-p1'].options[0].feedback[l], new RegExp((l === 'vi' ? 'hơn ' : 'more than ') + (n[3] - n[2]) + ' g')); });
  assert.equal(M.soluble('Ca', 'SO4'), 'i'); assert.doesNotMatch(Q['c8sa-p1'].figure.svg, /ellipse|[Ll]ắng|settle/);
  assert.match(Q['c8sa-p2'].prompt.vi, /khác Zn, không tác dụng với nước/); assert.match(H.right(Q['c8sa-p2'], 'vi'), /mạnh hơn Ag nhưng yếu hơn Zn/);
  assert.equal(M.soluble('Na', 'NO3') + M.soluble('K', 'Cl'), 'tt', 'p3: both products dissolve');
  assert.equal(Q['c8sa-p4'].answer, atomsOf('Al₂(SO₄)₃').O); assert.doesNotMatch(Q['c8sa-p4'].wrongFeedback.vi + Q['c8sa-p4'].wrongFeedback.en, /×|12|\b4\b/);
  assert.equal(M.soluble('Ag', 'Cl') + M.soluble('Ag', 'NO3') + M.soluble('Ba', 'Cl') + M.soluble('Na', 'NO3'), 'kttt', 'a1: only AgNO₃ gives a solid, only with NaCl');
  assert.match(H.right(Q['c8sa-a2'], 'vi'), /có thể/); assert.match(H.right(Q['c8sa-a2'], 'en'), /may/);
  assert.deepEqual(equationsIn(Q['c8sa-a3'].points.map((p) => p.vi).join(' · ')), ['CuO + H₂SO₄ → CuSO₄ + H₂O', 'Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O']);
});

/* ===== Widget ===== */
const OK = { build: [0, 2, 2, 1, 1, 0], dissolve: [1, 0, 0, 2, 2, 1], mix: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK);
const LIST = { build: M.BUILD, dissolve: M.DISSOLVE, mix: M.MIX }, TASK = { build: 't-agcl', dissolve: 't-baso4', mix: 't-naco3' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('model: formulas, names and the solubility table', () => {
  [['Na', 'Cl', 'NaCl'], ['Al', 'SO4', 'Al₂(SO₄)₃'], ['Al', 'PO4', 'AlPO₄'], ['Ca', 'PO4', 'Ca₃(PO₄)₂'], ['Fe2', 'NO3', 'Fe(NO₃)₂']].forEach((x) => assert.equal(M.formula(x[0], x[1]), x[2]));
  assert.equal(M.name('Fe2', 'SO4').vi, 'Iron(II) sulfate'); assert.equal(M.CATIONS.length, COL.length);
  COL.forEach((c, i) => Object.keys(RAD).forEach((a) => {
    assert.equal(M.soluble(c, a), TABLE[a][i], c + ' ' + a);
    const at = atomsOf(M.formula(c, a)), nc = at[c.replace(/\d/, '')], na = at[RAD[a][0]]; assert.equal(nc * VAL[c], na * RAD[a][1], M.formula(c, a));
    assert.ok(nc === 1 || na === 1 || (nc % 2 || na % 2) && (nc % 3 || na % 3), 'lowest terms');
  }));
  const w = open('dissolve'), t = w.role('table'), cells = t.all((x) => x.tag === 'td').map((x) => x.text('vi').replace('−', '-'));
  assert.deepEqual(cells, Object.keys(RAD).flatMap((a) => M.SHOWN.map((c) => TABLE[a][COL.indexOf(c)])), 'table on screen');
  assert.ok(w.shown(t)); press(w, 'mode', 'build'); assert.ok(!w.shown(t)); press(w, 'mode', 'mix'); assert.ok(w.shown(t));
});
test('widget: right places follow from valence and the table', () => {
  M.BUILD.forEach((c) => { const good = Array.from(c.order).filter((f) => { const a = atomsOf(f), n = a[c.cat.replace(/\d/, '')] * VAL[c.cat], m = a[RAD[c.an][0]] * RAD[c.an][1]; return n === m; }); assert.deepEqual(good, [c.result]); });
  M.DISSOLVE.forEach((c) => { assert.equal(c.salts.filter((s) => s.code === c.want).length, 1, c.id); assert.match(c.say.vi, c.want === 't' ? /muối nào tan hết/ : /muối nào không tan/); c.salts.forEach((s) => assert.ok(M.SHOWN.includes(s.cat))); });
  /* what would leave the solution: a k in the table, or H₂CO₃ */
  const K = ['Ca₃(PO₄)₂', 'BaSO₄'];
  M.MIX.forEach((c) => { const want = /H₂CO₃/.test(c.swap.vi) ? 'gas' : K.some((f) => c.swap.vi.includes(f)) ? 'solid' : 'none'; assert.equal(c.result, want, c.id); assert.equal(!!c.sign, want !== 'none'); });
  assert.equal(M.soluble('Zn', 'SO4') + M.soluble('Mg', 'Cl') + M.soluble('Ca', 'PO4') + M.soluble('Ba', 'SO4'), 'ttkk');
  GAMES.forEach((g) => { assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]); LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(solid|bubble)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); assert.ok(t.text.vi.includes('“' + find(H.mount(), 'mode', GAMES[i]).text('vi') + '”')); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  ['solid', 'gas', 'none'].forEach((k) => { const w = open('mix'); M.MIX.forEach((c, i) => play(w, 'mix', i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('build'); const before = w.buttons(), count = (re) => (w.svg().match(re) || []).length;
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]);
    if (g === 'build') { const len = (k) => [...w.svg().matchAll(new RegExp('class="' + k + '"[^>]* width="(\\d+)"', 'g'))].map((m) => +m[1]), sum = (a) => a.reduce((x, y) => x + y, 0), at = atomsOf(c.result);
      assert.equal(sum(len('cat')), sum(len('an'))); assert.equal(len('cat').length, at[c.cat.replace(/\d/, '')]); assert.equal(len('an').length, at[RAD[c.an][0]]); }
    if (g === 'dissolve') assert.equal(count(/class="solid"/g), c.salts.filter((s) => s.code !== 't').length, c.id);
    if (g === 'mix') { assert.equal(count(/class="solid"/g), c.result === 'solid' ? 1 : 0); assert.equal(count(/class="bubble"/g) > 0, c.result === 'gas'); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('build', (s) => s.replace('lock[id] = true;', '')); OK.build.forEach((_, i) => { press(w, 'build-case', i); [0, 1, 2].forEach((p) => press(w, 'build-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [], nb = (s) => s.replace(/\u00a0/g, ' ');
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
/* acid, base and the radical names are the same words in both languages; capitals keep their length and tell the shared rule so */
const sameWords = (svg) => svg.replace(/>(?:\+ )?(?:acid|base|chloride|nitrate|sulfate|carbonate|phosphate)</gi, (m) => m.toUpperCase());
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(sameWords(f[1]), f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(ids(['chk1', 'p1', 'p2', 'p3', 'a1', 'a2']).map((x) => [x, 0])));
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8sa-p2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('what later questions ask stays out of the learning part', () => {
  const part = ['vi', 'en'].map((l) => words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary], l) + states().map((s) => s[l]).join(' ')).join(' ');
  const hit = part.match(/Mg\(NO₃\)₂|Al₂\(SO₄\)₃|CuO|Cu\(OH\)₂|ZnSO₄ \+|AgCl|KNO₃|mẫu đá|rock sample|Ag khỏi|sủi/u); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (?:g|mL|L|mol|M|°C)(?![\p{L}\d])/u); assert.equal(hit && hit[0], null);
});
