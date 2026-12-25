'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const ID = 'c9-extraction-alloys';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c9ea-c1': 0, 'c9ea-p1': 0, 'c9ea-p2': 0, 'c9ea-p3': 0, 'c9ea-p4': 0, 'c9ea-p5': 0, 'c9ea-a1': 0, 'c9ea-a2': 0, 'c9ea-a3': 0 };
const M = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, Si: 28, S: 32, Cl: 35.5, Ca: 40, Fe: 56, Cu: 64, Zn: 65, Ag: 108, Pb: 207 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);
const count = (s, cls) => (s.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

/* ===== Checks kept from the first version ===== */
test('version, schema, at least 9 closed questions', () => {
  const { KL } = load({ lessons: [ID, 'c9-metals'] });
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
});

test('method model sorts the metals', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/metal-extractor'].model;
  ['Al', 'Na', 'K', 'Ca', 'Mg'].forEach((x) => assert.equal(m.method(x).methodId, 'electrolysis'));
  ['Fe', 'Zn'].forEach((x) => assert.equal(m.method(x).methodId, 'pyrometallurgy'));
  ['Ag', 'Au'].forEach((x) => assert.equal(m.method(x).methodId, 'hydrometallurgy'));
});

/* ===== Chemistry ===== */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
function atoms(f) {   // Zn(NO₃)₂ -> { Zn: 1, N: 2, O: 6 }
  f = f.replace(/[₀-₉]/g, (c) => SUB.indexOf(c));
  const flat = f.replace(/\(([^)]*)\)(\d*)/g, (_, x, n) => x.repeat(+n || 1)), out = {};
  assert.match(flat, /^(?:[A-Z][a-z]?\d*)+$/, f);
  for (const m of flat.matchAll(/([A-Z][a-z]?)(\d*)/g)) { assert.ok(M[m[1]], 'unknown element ' + m[1]); out[m[1]] = (out[m[1]] || 0) + (+m[2] || 1); }
  return out;
}
function side(s) {
  const sum = {}; let mass = 0;
  s.split('+').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atoms(m[2]); Object.keys(a).forEach((e) => { const n = a[e] * (+m[1] || 1); sum[e] = (sum[e] || 0) + n; mass += n * M[e]; }); });
  return { sum, mass };
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\((?:[A-Z][a-z]?[₀-₉]*)+\\)[₀-₉]*)+', SIDE = TERM + '(?: \\+ ' + TERM + ')*';
const equations = (text) => Array.from(text.matchAll(new RegExp('(' + SIDE + ') → (' + SIDE + ')(?![₀-₉])', 'gu')), (m) => m[0]);
function balanced(eq) { const [l, r] = eq.split(' → ').map(side); try { assert.deepEqual(l.sum, r.sum); } catch (e) { return false; } return Math.abs(l.mass - r.mass) < 1e-9; }

test('every equation in the lesson and the widget is balanced, atoms and mass', () => {
  assert.equal(balanced('Fe₂O₃ + 3CO → Fe'), false); assert.equal(balanced('ZnS + O₂ → ZnO + SO₂'), false); assert.ok(balanced('Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag'));
  const src = ['lesson.js', 'widgets.js'].map((f) => fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, f), 'utf8')).join('\n');
  const all = [...new Set(equations(src))];
  all.forEach((e) => assert.ok(balanced(e), e));
  ['2Al₂O₃ → 4Al + 3O₂', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', '2ZnS + 3O₂ → 2ZnO + 2SO₂', 'ZnO + C → Zn + CO', 'C + O₂ → CO₂', 'C + CO₂ → 2CO', 'CaCO₃ → CaO + CO₂', 'CaO + SiO₂ → CaSiO₃', '2PbS + 3O₂ → 2PbO + 2SO₂', 'PbO + C → Pb + CO',
    'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag', 'Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag', '2NaCl → 2Na + Cl₂', 'MgCl₂ → Mg + Cl₂', 'CaCl₂ → Ca + Cl₂'].forEach((e) => assert.ok(all.includes(e), 'missing ' + e));
});

test('p6: moles of CO worked out from the grams of iron and the printed coefficients', () => {
  ['vi', 'en'].forEach((l) => {
    const p = Q['c9ea-p6'].prompt[l], g = +p.match(/(\d+) g /)[1], fe = +p.match(/(\d+) g\/mol/)[1], eq = p.match(/(\d)CO → (\d)Fe/);
    assert.equal(fe, M.Fe); assert.equal(g / fe * eq[1] / eq[2], Q['c9ea-p6'].answer);
    assert.doesNotMatch(Q['c9ea-p6'].wrongFeedback[l] + Q['c9ea-p6'].hint[l], /\d/);
  });
  assert.equal(Q['c9ea-p6'].answer, 9);
  assert.equal(9 * (M.C + M.O) + 3 * (2 * M.Fe + 3 * M.O), 336 + 9 * (M.C + 2 * M.O));   // mass kept: 252 + 480 = 336 + 396
});

test('p2, p3, p5, a3: the right option follows from the data', () => {
  assert.match(H.right(Q['c9ea-p2'], 'vi'), /SO₂.*CO$/);
  const series = H.svgWords(Q['c9ea-p3'].figure.svg, 'vi').replace(/&gt;/g, '>').match(/Na > [^·]+Au/)[0].split(' > ');
  const order = ['Na', 'Mg', 'Zn', 'Cu', 'Ag', 'Au']; assert.deepEqual(series, order);
  const only = Q['c9ea-p3'].options.map((o) => { const m = o.text.vi.match(/\((\w+)\)/)[1], i = order.indexOf(m); return m !== 'Na' && i < order.indexOf('Ag') && i > order.indexOf('Zn'); });
  assert.deepEqual(only, [true, false, false, false]);
  ['vi', 'en'].forEach((l) => {
    const [a, b] = H.numbersIn(Q['c9ea-p5'].prompt[l]); assert.ok(a > 2 && a < 5 && b < 2);
    const [now, want] = H.numbersIn(Q['c9ea-a3'].prompt[l]); assert.ok(now > want && want < 2);
  });
});

/* ===== Pictures ===== */
test('pictures: atoms as many as in the equations; metal under the melt; slag over iron; blocks in the alloy', () => {
  const zinc = chains[0][2].svg, part = (c) => zinc.match(new RegExp('<g class="' + c + '">([\\s\\S]*?)</g>'))[1], n = (s) => ['zn', 's', 'o', 'c'].map((k) => count(s, k));
  assert.deepEqual(n(part('burn')), [4, 4, 12, 0]);     // 2ZnS + 3O₂ and 2ZnO + 2SO₂
  assert.deepEqual(n(part('reduce')), [2, 0, 2, 2]);
  const top = (svg, c) => +svg.match(new RegExp('class="' + c + '" x="[\\d.]+" y="([\\d.]+)"'))[1];
  assert.ok(top(chains[1][1].svg, 'slag') < top(chains[1][1].svg, 'iron'));
  assert.equal(count(chains[2][0].svg, 'guest'), 3); assert.equal(count(chains[2][0].svg, 'host'), 37);
  const skin = Q['c9ea-a1'].figure.svg; assert.equal(count(skin, 'coat'), 2); assert.equal(count(skin, 'core'), 1);
  assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /oxygen|điện/);
  chains.flat().forEach((it) => assert.notEqual(it.svg, S.hook.figure.svg));
});

/* ===== Widget ===== */
const OK = { metal: [0, 2, 2, 1, 1, 0], test: [1, 0, 0, 2, 2, 1] }, TASK = { metal: 'c9ea-t1', test: 'c9ea-t2' };
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => btn(w, role, v).dispatch('click');
function play(w, i, p) { press(w, 'case', i); press(w, 'pick', p); }

test('widget: starts with nothing done and no result on screen', () => {
  ['metal', 'test'].forEach((g) => {
    const w = H.mount(); press(w, 'mode', g); assert.deepEqual(w.calls, []);
    for (let i = 0; i < 6; i++) { press(w, 'case', i); assert.doesNotMatch(w.says('vi'), /Đúng\.|Chưa đúng/); assert.doesNotMatch(w.svg(), /→|class="rust"/); assert.equal(count(w.svg(), 'here'), g === 'metal' ? 1 : 0); }
    assert.deepEqual(w.calls, [], 'opening every case does nothing');
  });
});

test('widget: data are right and the right places are mixed', () => {
  const m = H.mount().model, by = { electrolysis: 'Điện phân nóng chảy', pyrometallurgy: 'Nung với C hoặc CO', hydrometallurgy: 'Hoà tan rồi đẩy ra' };
  m.METALS.forEach((c, i) => { assert.equal(c.options[c.answer].vi, by[m.method(c.id).methodId], c.id); assert.equal(c.answer, OK.metal[i]); });
  m.TESTS.forEach((c, i) => assert.equal(c.answer, OK.test[i]));
  assert.equal(JSON.stringify(m.SERIES), JSON.stringify(['Na', 'Ca', 'Mg', 'Al', 'Zn', 'Fe', 'Ag', 'Au']));
  [0, 1, 2].forEach((p) => Object.values(OK).forEach((a) => assert.equal(a.filter((x) => x === p).length, 2)));
});

test('widget: four different right first guesses finish each task, as the task says', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /ngay lần đầu.* 4 /); assert.match(t.text.en, /first time.* 4 /); });
  ['metal', 'test'].forEach((g) => {
    const w = H.mount(); press(w, 'mode', g);
    play(w, 0, OK[g][0]); press(w, 'pick', OK[g][0]); play(w, 1, OK[g][1]); play(w, 3, OK[g][3]); assert.deepEqual(w.calls, []);
    play(w, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same case does not count twice');
    play(w, 5, OK[g][5]); assert.deepEqual(w.calls, [TASK[g]]);
  });
});

test('widget: a wrong guess shows why and locks the case until a new one is right', () => {
  const w = H.mount();
  play(w, 0, 1); assert.match(w.says('vi'), /Chưa đúng.*than không tách nổi/); assert.match(w.says('en'), /Not yet.*carbon cannot free it/); assert.match(w.svg(), /MgCl₂ → Mg/);
  press(w, 'pick', 0); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'lock');
  play(w, 1, 2); assert.match(w.says('vi'), /đã mở lại/); play(w, 2, 2); play(w, 3, 1); assert.deepEqual(w.calls, []);
  play(w, 0, 0); assert.deepEqual(w.calls, ['c9ea-t1']);
});

test('widget: never stuck, and no blind rhythm finishes', () => {
  ['metal', 'test'].forEach((g) => {
    let w = H.mount(); press(w, 'mode', g);
    for (let i = 0; i < 6; i++) play(w, i, (OK[g][i] + 1) % 3);
    assert.match(w.says('vi'), /thử lại tất cả/); assert.deepEqual(w.calls, []);
    [0, 1, 2, 3].forEach((i) => play(w, i, OK[g][i])); assert.deepEqual(w.calls, [TASK[g]]);
    [0, 1, 2].forEach((p) => { w = H.mount(); press(w, 'mode', g); for (let k = 0; k < 24; k++) play(w, k % 6, p); assert.deepEqual(w.calls, [], 'always ' + p); });
    w = H.mount(); press(w, 'mode', g); for (let i = 0; i < 6; i++) { press(w, 'case', i); [0, 1, 2].forEach((p) => press(w, 'pick', p)); } assert.deepEqual(w.calls, [], 'every button in order');
    w = H.mount(); w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => [0, 1, 2].forEach((p) => play(x, i, p))); assert.deepEqual(x.calls, ['c9ea-t1'], 'negative: the lock is what stops this');
});

test('widget: buttons are made once and are big enough; app colours untouched', () => {
  const w = H.mount(), before = w.buttons(); play(w, 0, 0); press(w, 'mode', 'test'); play(w, 3, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const css = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('[\w-]+',([\s\S]*?)\);/)[1];
  assert.match(css, /min-height:46px/); assert.doesNotMatch(css, /[;{]color|background/);
});

function states() {
  const out = [];
  ['metal', 'test'].forEach((g) => { for (let i = 0; i < 6; i++) [null, 0, 1, 2].forEach((p) => {
    const w = H.mount(); press(w, 'mode', g); press(w, 'case', i); if (p !== null) press(w, 'pick', p);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  }); });
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 18);
  const check = (svg, where) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message.split('\n')[0]); } };
  figs.forEach((f) => check(f[1], f[0])); states().forEach((s, i) => check(s.svg, 'widget state ' + i));
  assert.deepEqual([...new Set(bad)], []);
});

/* ===== Words ===== */
test('wording: limits, places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c9ea-p4');
  S.why.blocks.forEach((b) => { if (b.type === 'callout') assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); });
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Chính xác|Right|Correct|Exactly)/);
  });
});

test('feedback of a wrong option never states the right option', () => {
  Object.values(Q).forEach((q) => (q.options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id))));
});

test('safety: CO is called poisonous, nothing to heat, burn or mix at home', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /CO không màu, không mùi và rất độc/); assert.match(w.vi, /không đốt than.*không thử acid ở nhà/); assert.match(w.en, /very poisonous.*Do not burn coal, heat metals or try acids at home/);
  assert.doesNotMatch(S.apply.mission.vi, /đốt|nung|acid|giấm/); assert.match(S.apply.mission.vi, /Không thử với đồ đang cắm điện/);
});

test('language: both sides filled, no old wording, right decimal marks', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.vi, /\b(SGK|KL|đpnc|Em)\b|×|Bài \d|\d\.\d|!/, at); assert.doesNotMatch(o.en, /\d,\d|textbook|Lesson \d|!|[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
  assert.doesNotMatch(JSON.stringify(S), /55[,.]5 °C|C, Si, Mn thành oxide khí/);
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = H.mount().model, games = [['metal', Array.from(m.METALS, (c) => c.answer), 3, m.NEED], ['test', Array.from(m.TESTS, (c) => c.answer), 3, m.NEED]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 2, 0, 2, 1, 0], 3) >= 3, 'negative: the old places can be beaten');
});
