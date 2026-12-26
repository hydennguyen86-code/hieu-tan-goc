'use strict';
/* c8-oxides v3: every equation balanced by machine, pictures measured, the three guessing games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-oxides';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-oxides/oxide-sort'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), LANGS = ['vi', 'en'];

/* ===== Chemistry: atoms on both sides of every equation written anywhere ===== */
const SUBS = '₀₁₂₃₄₅₆₇₈₉', sub = (s) => (s ? Number(Array.from(s, (c) => SUBS.indexOf(c)).join('')) : 1);
function atomsOf(f) {
  const st = [{}];
  assert.match(f, /^(?:[A-Z][a-z]?|[()]|[₀-₉])+$/, 'formula ' + f);
  for (const m of f.matchAll(/([A-Z][a-z]?)([₀-₉]*)|(\()|\)([₀-₉]*)/g)) {
    const top = st[st.length - 1];
    if (m[3]) st.push({});
    else if (m[1]) top[m[1]] = (top[m[1]] || 0) + sub(m[2]);
    else { const g = st.pop(), up = st[st.length - 1]; Object.keys(g).forEach((k) => { up[k] = (up[k] || 0) + g[k] * sub(m[4]); }); }
  }
  return st[0];
}
function sideAtoms(side) {
  const all = {};
  side.split('+').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atomsOf(m[2]); Object.keys(a).forEach((k) => { all[k] = (all[k] || 0) + a[k] * Number(m[1] || 1); }); });
  return all;
}
function balanced(eq) { const [a, b] = eq.split('→').map(sideAtoms), k = Object.keys(a).sort(); return k.join() === Object.keys(b).sort().join() && k.every((e) => a[e] === b[e]); }
function equationsIn(text) {
  const F = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)+', side = F + '(?: \\+ ' + F + ')*';
  return text.match(new RegExp(side + ' → ' + side, 'g')) || [];
}
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l || 'vi') : l && v && typeof v === 'object' && typeof v[l] === 'string' ? v[l] : v));

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'c8ox-' + x));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-base', true], ['t-acid', true], ['t-special', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8ox-r' + n));
  assert.deepEqual(S.summary.links.map((x) => x.lesson).sort(), ['c8-acids-bases', 'c8-conservation']); assert.equal(lesson.videos.length, 5);
});
test('hook: a guess from daily life, no formula and no answer before the reveal; the answer is in all four', () => {
  LANGS.forEach((l) => {
    const before = S.hook.scenario[l] + S.hook.prompt[l] + S.hook.figure.alt[l] + H.svgWords(S.hook.figure.svg, l);
    assert.doesNotMatch(before, /oxygen|oxide|[₂₃]/i); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, String(H.wordCount(S.hook.reveal[l])));
    const four = S.hook.reveal[l].match(/[A-Z][A-Za-z₀-₉]*[₂₃]O?₃?/g); assert.deepEqual(four, ['H₂O', 'Fe₂O₃', 'SiO₂', 'CO₂']);
    four.forEach((f) => { assert.ok(M.isOxide(f), f); assert.equal(Object.keys(atomsOf(f)).length, 2); });
    ['H', 'C'].forEach((e) => assert.ok(four.some((f) => !atomsOf(f)[e]), e));
  });
});
test('learning part: six lines, one idea and one picture each, the four classes, the reason and a use', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type + (b.kind ? ':' + b.kind : '')), ['chain', 'callout:myth', 'callout:warning', 'chain', 'callout:myth', 'callout:warning', 'check']);
  assert.deepEqual(chains.map((c) => c.items.length), [4, 2]);
  const items = chains.flatMap((c) => c.items); assert.equal(new Set(items.map((i) => i.svg)).size, 6);
  [/đúng một nguyên tố khác/, /copper\(I\) oxide.*copper\(II\) oxide/, /Oxide base gặp acid.*nước.*muối.*khử chua/, /Oxide acid gặp base.*muối và nước.*cứng dần/, /cả acid lẫn base.*lưỡng tính/, /không phản ứng với acid lẫn base.*trung tính.*độc/].forEach((re, i) => assert.match(items[i].text.vi, re));
  /* valences of the two copper oxides */
  assert.equal(atomsOf('Cu₂O').O * 2 / atomsOf('Cu₂O').Cu, 1); assert.equal(atomsOf('CuO').O * 2 / atomsOf('CuO').Cu, 2);
  /* jars: one ball for each element; ball equation: the same atoms on both sides, equal to CaO + 2HCl → CaCl₂ + H₂O */
  assert.equal((items[0].svg.match(/class="elem-oxide"/g) || []).length, 2); assert.equal((items[0].svg.match(/class="elem-nonoxide"/g) || []).length, 3);
  const count = (side) => { const g = items[2].svg.match(new RegExp('<g class="' + side + '">[\\s\\S]*?(?=<g class="(?:left|right)">|$)'))[0], o = {}; for (const m of g.matchAll(/class="atom-(\w+)"/g)) o[m[1]] = (o[m[1]] || 0) + 1; return o; };
  assert.deepEqual(count('left'), { ...sideAtoms('CaO + 2HCl') }); assert.deepEqual(count('left'), { Ca: 1, O: 1, H: 2, Cl: 2 }); assert.deepEqual(Object.entries(count('right')).sort(), Object.entries(count('left')).sort());
});
test('safety: quicklime burns, CO kills, only teachers test oxides', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  [/CaO gặp nước rất nóng, gây bỏng da và mắt.*không đụng vào.*người lớn có đồ bảo hộ/, /CO không mùi, gây chết người: không đốt than, nổ máy trong phòng kín.*SO₂, NO₂ gây kích ứng.*Chỉ thầy cô/].forEach((re, i) => assert.match(w[i].vi, re));
  [/very hot with water and burns skin and eyes.*Do not touch.*adults with protective gear/, /no smell and kills: never burn charcoal or run an engine in a closed room.*irritating.*Only teachers/].forEach((re, i) => assert.match(w[i].en, re));
  assert.match(S.explore.intro.vi, /chỉ thầy cô làm/); assert.match(S.explore.intro.en, /only teachers/);
  assert.match(Q['c8ox-p1'].explain.vi, /chỉ thầy cô đốt phosphorus trong tủ hút/); assert.match(Q['c8ox-p3'].prompt.vi, /Trong tủ hút, thầy cô/); assert.match(Q['c8ox-p3'].explain.vi, /rất độc và không mùi/);
  assert.match(Q['c8ox-a1'].explain.vi, /Chỉ người lớn có đồ bảo hộ mới rắc vôi/); assert.match(Q['c8ox-a3'].explain.vi, /không làm ở nhà/);
});
test('questions: answers follow from the chemistry', () => {
  const p1 = Q['c8ox-p1'];
  LANGS.forEach((l) => assert.deepEqual(p1.options.map((o) => balanced(o.text[l])), [true, false, false]));
  assert.deepEqual(sideAtoms('4P + 5O₂'), { P: 4, O: 10 }); assert.ok(!p1.figure.svg.includes('4P + 5O₂')); assert.match(p1.figure.svg, /4Al \+ 3O₂ → 2Al₂O₃/);
  assert.match(Q['c8ox-chk1'].prompt.vi, /không tan trong nước/); assert.match(Q['c8ox-p2'].prompt.vi, /không tan trong nước/); assert.match(H.right(Q['c8ox-p2'], 'vi'), /NaOH/);
  assert.equal(M.classify('CO'), 'neutral'); assert.equal(M.classify('CO₂'), 'acid'); assert.match(Q['c8ox-p3'].prompt.vi, /dư/); assert.match(Q['c8ox-p3'].prompt.en, /excess/);
  assert.equal(atomsOf('Fe₂O₃').O * 2 / atomsOf('Fe₂O₃').Fe, 3); assert.equal(H.right(Q['c8ox-p4'], 'en'), 'Iron(III) oxide');
  assert.equal(H.right(Q['c8ox-a1'], 'en'), 'Soil pH rises too high'); assert.equal(H.right(Q['c8ox-a2'], 'en'), 'Acid rain');
  const a3 = equationsIn(Q['c8ox-a3'].model.vi); assert.equal(a3.length, 1); assert.deepEqual(sideAtoms(a3[0].split('→')[0]), { Fe: 2, O: 15, H: 6, S: 3 }); assert.ok(balanced(a3[0]));
});
test('every equation in the lesson and the games is balanced, except the two options meant to be wrong', () => {
  LANGS.forEach((l) => {
    const all = [...new Set(equationsIn(words(S, l) + ' ; ' + states().map((s) => s[l]).join(' ; ')))]; assert.ok(all.length >= 16, all.join(' | '));
    assert.deepEqual(all.filter((e) => !balanced(e)).sort(), [1, 2].map((i) => Q['c8ox-p1'].options[i].text[l]).sort());
  });
  assert.equal(balanced('CaO + HCl → CaCl₂ + H₂O'), false);
});

/* ===== Widget ===== */
const OK = { acid: [0, 2, 2, 1, 1, 0], base: [1, 0, 0, 2, 2, 1], tubes: [2, 0, 3, 1, 0, 2] }, GAMES = Object.keys(OK);
const LIST = { acid: M.ACID, base: M.BASE, tubes: M.TUBES }, TASK = { acid: 't-base', base: 't-acid', tubes: 't-special' }, N = { acid: 3, base: 3, tubes: 4 };
const range = (n) => [...Array(n).keys()];
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: old pure functions', () => {
  [['CaO', true], ['Fe₂O₃', true], ['NaOH', false], ['H₂SO₄', false], ['O₂', false]].forEach((c) => assert.equal(M.isOxide(c[0]), c[1], c[0]));
  const want = { 'CaO': 'base', 'CuO': 'base', 'Na₂O': 'base', 'CO₂': 'acid', 'SO₂': 'acid', 'P₂O₅': 'acid', 'Al₂O₃': 'amphoteric', 'ZnO': 'amphoteric', 'CO': 'neutral', 'NO': 'neutral' };
  assert.equal(M.OXIDES.length, 10); Object.keys(want).forEach((f) => assert.equal(M.classify(f), want[f], f)); assert.equal(M.classify('H₂SO₄'), 'not-oxide');
  M.OXIDES.forEach((o) => { if (o.eq) assert.ok(balanced(o.eq), o.eq); }); assert.deepEqual(Object.keys(M.tasksDone({})), []);
});
test('widget: results follow from the class of each substance (independent table), places pinned', () => {
  const METAL = ['Mg'], base = ['CuO', 'CaO', 'MgO', 'Fe₂O₃'], acid = ['SO₂', 'SO₃', 'CO₂', 'P₂O₅', 'N₂O₅', 'SiO₂'], both = ['Al₂O₃', 'ZnO'], none = ['CO', 'NO', 'N₂O'];
  const meets = (f) => ({ acid: base.concat(both).includes(f), base: acid.concat(both).includes(f) });
  M.ACID.forEach((c) => assert.equal(c.result, METAL.includes(c.id) ? 'gas' : meets(c.id).acid ? 'salt' : 'none', c.id));
  M.BASE.forEach((c) => { assert.deepEqual(Array.from(c.order).filter((f) => meets(f).base), [c.result], c.id); c.order.forEach((f) => assert.ok(base.concat(acid, none).includes(f), f)); });
  M.TUBES.forEach((c) => { const m = meets(c.id); assert.equal(c.result, m.acid && m.base ? 'both' : m.acid ? 'acid' : m.base ? 'base' : 'none', c.id); });
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.order.indexOf(c.result), OK[g][i], g + ' ' + c.id); assert.equal(new Set(c.order).size, N[g]);
    if (c.eq) { assert.ok(balanced(c.eq), c.eq); assert.equal(c.eq.endsWith('H₂O'), c.result !== 'gas'); assert.ok(c.eq.startsWith((g === 'base' ? c.result : c.id) + ' + ')); }
  }));
  assert.ok(M.BASE[4].base.vi.includes('đặc, nóng'), 'SiO₂ needs hot concentrated NaOH');
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />[^<]*\?</); assert.doesNotMatch(w.svg(), /class="(yes|no|through|h2)"/); assert.doesNotMatch(w.says('vi'), /→|Đúng\.|lưỡng tính|trung tính/); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); }); assert.equal(M.NEED, 4);
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % N[g];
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
    const n = N[g], up = range(n), down = range(n).reverse();
    up.map((p) => [p]).concat([up, down]).forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [up, down].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    if (g !== 'base') Array.from(LIST[g][0].order).forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' always ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...range(n), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], N[g]) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('acid'); const before = w.buttons(), count = (re) => (w.svg().match(re) || []).length;
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const yes = count(/class="yes"/g), no = count(/class="no"/g);
    if (g === 'acid') { assert.equal(count(/class="h2"/g) > 0, c.result === 'gas'); assert.equal(no, c.result === 'none' ? 1 : 0, c.id); }
    if (g === 'base') assert.deepEqual([yes, no], [1, 2]);
    if (g === 'tubes') assert.deepEqual([yes, no], { both: [2, 0], none: [0, 2], acid: [1, 1], base: [1, 1] }[c.result], c.id);
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('acid', (s) => s.replace('lock[id] = true;', '')); OK.acid.forEach((_, i) => { press(w, 'acid-case', i); range(3).forEach((p) => press(w, 'acid-pick', p)); }); assert.ok(w.calls.length);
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
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2'].map((x) => ['c8ox-' + x, 0])));
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8ox-p2', null, /c8ox-chk1: "(oxide lưỡng tính|amphoteric oxide)" already/);   // chk1 asks which of the taught class names fits X
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  LANGS.forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('what later questions ask stays out of the learning part', () => {
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/iron\(III\)|iron\(II\)|mưa acid|acid rain|quá liều|too much|kiềm|alkaline|H₂SO₄(?! →)|thép|steel|phosphorus/iu); assert.equal(hit && hit[0], null);
  assert.doesNotMatch(words(states().map((s) => [s.vi, s.en])), /CO₂ \+ 2?NaOH/, 'p3 asks about CO₂ and NaOH');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => LANGS.forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
});
