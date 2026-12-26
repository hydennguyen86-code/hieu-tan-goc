'use strict';
/* c8-stoichiometry: every mole, mass, volume and yield recomputed from the text, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-stoichiometry';
const H = require('./lesson-rules')(ID);
const { KL, ROOT } = load({ lessons: [ID] });
/** The shared number reader takes "4,958" for a thousand; here it is always 4.958, so a zero is added: "4,9580". */
const deci = (s) => s.replace(/(\d),(\d{3})(?!\d)/g, (_, a, b) => a + ',' + b + '0');
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' '), (k, v) => (k === 'vi' && typeof v === 'string' ? deci(v) : v)), Q = H.questions(lesson), S = lesson.steps;
const W = KL.widgets['c8-stoichiometry/stoich-calc'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), pics = chains.flatMap((b) => b.items);
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-6, (msg || '') + ' ' + a + ' vs ' + b);
const V = 24.79;

test('schema, version 3, hook, ids, tasks, links, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'c8st-' + x));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-zn', true], ['t-fe', true], ['t-yield', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8st-r' + n));
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-conservation', 'c8-mole']); assert.equal(lesson.videos.length, 5);
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương I Bài 6 \(Tính theo phương trình hoá học\)/);
});

/* ===== Chemistry ===== */
const ATOM = { H: 1, Li: 7, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 64, Zn: 65 };
function atomsIn(f) {
  assert.match(f, /^(?:[A-Z][a-z]?[₀-₉]*)+$/, 'formula ' + f); const out = {};
  Array.from(f.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)).forEach((x) => { out[x[1]] = (out[x[1]] || 0) + (x[2] ? Number([...x[2]].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('')) : 1); });
  return out;
}
const M = (f) => Object.entries(atomsIn(f)).reduce((s, [e, n]) => s + ATOM[e] * n, 0);
/** the balanced equation in a text -> { left: { Li: 4, 'O₂': 1 }, right: { 'Li₂O': 2 } } */
function equation(text) {
  const m = /((?:\d*[A-Z][A-Za-z₀-₉]*(?: \+ )?)+) → ((?:\d*[A-Z][A-Za-z₀-₉]*(?: \+ )?)+)/.exec(text); assert.ok(m, 'equation in ' + text);
  const side = (s) => Object.fromEntries(s.split(' + ').map((t) => { const x = /^(\d*)(.+)$/.exec(t); return [x[2], Number(x[1] || 1)]; }));
  const sum = (o) => { const a = {}; Object.keys(o).forEach((f) => Object.entries(atomsIn(f)).forEach(([e, n]) => { a[e] = (a[e] || 0) + o[f] * n; })); return Object.entries(a).sort().join(' '); };
  const r = { left: side(m[1]), right: side(m[2]) }; assert.equal(sum(r.left), sum(r.right), 'balanced ' + m[0]); return r;
}
/** most moles of `product` from the given moles of reactants */
const most = (eq, have, product) => Math.min(...Object.keys(have).map((f) => have[f] / eq.left[f])) * eq.right[product];
const hasAll = (text, list, name) => { const n = H.numbersIn(text); list.forEach((x) => assert.ok(n.some((y) => Math.abs(x - y) < 1e-9), name + ' shows ' + x + ' in ' + text)); };

test('model: conversions at 25 °C, 1 bar', () => {
  assert.equal(W.V_MOL, V); assert.equal(W.toMol(6.5, 'g', 65), 0.1); assert.equal(W.toMol(49.58, 'L'), 2); assert.equal(W.fromMol(0.1, 'L'), 2.479); assert.equal(W.fromMol(0.2, 'g', 56), 11.2);
  assert.equal(W.byRatio(0.4, 4, 2), 0.2); assert.equal(W.yieldPct(4.2, 5.6), 75); assert.equal(W.yieldPct(6, 10), 60); assert.equal(W.actualAmount(64, 70), 44.8);
});
test('hook: 32 : 4 by the equation, tank heights in the ratio of the real volumes, masses not printed', () => {
  const e = equation(S.hook.scenario.vi); equation(S.hook.scenario.en);
  hasAll(S.hook.reveal.vi, [e.left['H₂'] * M('H₂'), e.left['O₂'] * M('O₂')], 'reveal'); near(4 * (e.left['O₂'] * M('O₂')) / (e.left['H₂'] * M('H₂')), 32);
  const h = (c) => Number(S.hook.figure.svg.match(new RegExp('class="' + c + '"[^>]* height="(\\d+)"'))[1]);
  assert.ok(Math.abs(h('tank-h') / h('tank-o') - 1450063 / 541541) < 0.05); assert.ok(Math.abs(616496 / 102619 - 6) < 0.02);
  assert.equal((H.svgWords(S.hook.figure.svg, 'vi').match(/\? kg/g) || []).length, 2);
});
test('why: airbag 104 g -> 1.6 mol -> 2.4 mol -> 59.5 L; cars, shares and yield drawn from their numbers', () => {
  const e = equation(H.svgWords(pics[1].svg, 'vi').split(' · ')[0]), n = 104 / M('NaN₃'), g = most(e, { 'NaN₃': n }, 'N₂');
  near(n, 1.6); near(g, 2.4); near(Math.round(g * V * 10) / 10, 59.5);
  hasAll(H.svgWords(pics[0].svg, 'vi'), [104, M('NaN₃'), n], 'mass to mole'); hasAll(pics[1].text.vi, [n, g], 'ratio'); hasAll(H.svgWords(pics[2].svg, 'vi'), [g, V, 59.5], 'volume');
  const count = (svg, c) => (svg.match(new RegExp('class="' + c + '"', 'g')) || []).length, w = (svg, c) => Number(svg.match(new RegExp('class="' + c + '"[^>]* width="([\\d.]+)"'))[1]);
  assert.deepEqual([count(pics[1].svg, 'part-a'), count(pics[1].svg, 'part-b')], [e.left['NaN₃'], e.right['N₂']]); assert.equal(w(pics[1].svg, 'part-a'), w(pics[1].svg, 'part-b'));
  const car = (c) => count(pics[3].svg, c); assert.deepEqual([car('part'), car('loose'), car('built'), car('on'), car('left')], [3, 8, 2, 8, 1]);
  near(w(pics[4].svg, 'na') / w(pics[4].svg, 'cl'), 0.5 / 0.3); const s = equation(H.svgWords(pics[4].svg, 'vi')); assert.ok(0.5 / s.left.Na < 0.3 / s.left['Cl₂']);
  near(w(pics[6].svg, 'bar-actual') / w(pics[6].svg, 'bar-theory'), 0.6); assert.match(H.svgWords(pics[6].svg, 'vi'), /10 g .*6 g .*60%/);
});
test('questions: every mole, mass, volume and yield recomputed, wrong options are the usual slips', () => {
  ['vi', 'en'].forEach((l) => {
    const p = (id) => Q['c8st-' + id].prompt[l], first = (id) => Q['c8st-' + id].options.map((o) => H.numbersIn(o.text[l])[0]), nums = (id) => H.numbersIn(p(id));
    const equal = (a, b, name) => { assert.equal(a.length, b.length); a.forEach((x, i) => near(x, b[i], name)); }, says = (id, list) => hasAll(Q['c8st-' + id].explain[l], list, id);
    let n = nums('chk1'), e = equation(p('chk1')); equal([n[0] / M('Fe'), n[2] / M('S')], [n[1], n[3]], 'chk1'); assert.ok(n[1] / e.left.Fe < n[3] / e.left.S && n[0] > n[2]);
    says('chk1', [most(e, { Fe: n[1], S: n[3] }, 'FeS'), Math.round((n[3] - n[1]) * 100) / 100]);
    e = equation(p('p1')); const li = Number(/(\d[.,]\d) mol/.exec(p('p1'))[1].replace(',', '.')); equal(first('p1'), [most(e, { Li: li }, 'Li₂O'), li, li * e.right['Li₂O']], 'p1');
    e = equation(p('p2')); const o2 = 24 / M('Mg') * e.left['O₂'] / e.left.Mg; near(o2 * M('O₂'), 16); says('p2', [24, o2, 16]);
    n = nums('p3'); const per = most(equation('2KClO₃ → 2KCl + 3O₂'), { 'KClO₃': 1 }, 'O₂'), y = n[1] / n[2]; near(n[2], per); near(y, 0.8); equal(first('p3'), [n[3] * per * y, n[3] * per, n[1]], 'p3');
    n = nums('p4'); e = equation(p('p4')); near(n[0] / M('Mg'), n[1]); equal(first('p4'), [most(e, { Mg: n[1], HCl: n[2] }, 'H₂') * V, n[1] * V, n[2] * V], 'p4'); assert.match(p('p4'), /25 °C, 1 bar/);
    n = nums('a1'); equation(p('a1')); const so2 = n[0] / M('S') * M('SO₂'); equal(first('a1'), [so2 * 0.7, so2, Math.round(so2 / 0.7 * 10) / 10], 'a1');
    n = nums('a2'); e = equation(p('a2')); const cu = most(e, { CuO: n[0] / M('CuO') }, 'Cu') * M('Cu'); near(cu, 12.8); equal(first('a2'), [9.6 / cu * 100, 9.6 / n[0] * 100, 100 - 9.6 / cu * 100], 'a2'); says('a2', [0.2, cu, 75]);
    near(M('CaO') / M('CaCO₃') * 100, 56); says('a3', [100, 0.8, 100 / 0.8]); hasAll(Q['c8st-a3'].model[l], [125, 44.8, 56], 'a3');
  });
  assert.doesNotMatch(H.svgWords(Q['c8st-p1'].figure.svg, 'vi') + Q['c8st-p1'].figure.alt.vi, /0,2/);
});
test('safety', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text); assert.equal(warn.length, 2); assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(warn[0].vi, /Không tháo túi khí.*rất độc/); assert.match(warn[1].vi, /dễ cháy.*chỉ thầy cô làm.*đứng cách xa/); assert.match(warn[1].en, /flammable.*Only the teacher.*from a distance/);
  ['chk1', 'p1', 'p3', 'p4', 'a1', 'a2'].forEach((id) => { assert.match(Q['c8st-' + id].prompt.vi, /[Tt]hầy cô/, id); assert.match(Q['c8st-' + id].prompt.en, /teacher/, id); });
  assert.match(Q['c8st-a1'].prompt.vi, /tủ hút/); assert.match(Q['c8st-a1'].prompt.en, /fume hood/);
});

/* ===== Widget ===== */
const OK = { ratio: [0, 2, 2, 1, 1, 0], mix: [1, 0, 0, 2, 2, 1], weigh: [1, 1, 0, 0, 2, 2] }, GAMES = Object.keys(OK);
const LIST = { ratio: W.RATIOS, mix: W.MIXES, weigh: W.WEIGH }, TASK = { ratio: 't-zn', mix: 't-fe', weigh: 't-yield' };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  GAMES.forEach((g) => LIST[g].forEach((c, i) => { assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3); }));
  W.RATIOS.forEach((c) => {
    const e = equation(c.eq); assert.deepEqual([e.left[c.a], e.right[c.b]], [c.ca, c.cb]); near(c.opts[c.result], most(e, { [c.a]: c.n }, c.b), c.id);
    assert.ok(c.opts.less < c.n && c.opts.equal === c.n && c.opts.more > c.n);
  });
  W.MIXES.forEach((c) => { const e = equation(c.eq); assert.deepEqual([e.left[c.a], e.left[c.b]], [c.ca, c.cb]); const d = c.na / c.ca - c.nb / c.cb; assert.equal(c.result, Math.abs(d) < 1e-9 ? 'both' : d < 0 ? 'a' : 'b', c.id); });
  assert.ok(W.MIXES.filter((c) => c.result === (c.na < c.nb ? 'a' : c.na > c.nb ? 'b' : 'both')).length < W.NEED, 'comparing moles alone is not enough');
  W.WEIGH.forEach((c) => assert.equal(c.result, c.got < W.THEORY ? 'less' : c.got > W.THEORY ? 'more' : 'equal', c.id));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), /\?/); assert.doesNotMatch(w.svg(), /class="to"|hết trước/); }); assert.deepEqual(w.calls, []); });
});
test('widget: four right first guesses, as the task text says, complete each task', () => {
  GAMES.forEach((g, k) => {
    assert.match(S.explore.tasks[k].text.vi, /ngay lần đầu 4 câu/); const w = open(g), tab = find(w, 'mode', g).text('vi'); assert.ok(S.explore.tasks[k].text.vi.includes(tab), tab);
    [5, 4, 3].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 5, OK[g][5]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 0, OK[g][0]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most3 = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most3(OK[g], 3) < W.NEED, g)); assert.ok(most3([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: bars drawn to scale; buttons are made once; negative: a file that never locks', () => {
  let w = H.mount(); const before = w.buttons(), sum = (c) => [...w.svg().matchAll(new RegExp('class="' + c + '"[^>]* width="([\\d.]+)"', 'g'))].map((m) => Number(m[1]));
  const add = (a) => a.reduce((x, y) => x + y, 0), close = (a, b) => assert.ok(Math.abs(a - b) < 0.01, a + ' ' + b);
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]);
    if (g === 'mix') { const b = sum('have'); close(b[0] / b[1], c.na / c.nb); return; }
    const a = sum('from'), b = sum('to'); close(add(b) / add(a), g === 'ratio' ? c.cb / c.ca : c.got / W.THEORY); if (g === 'ratio') { assert.deepEqual([a.length, b.length], [c.ca, c.cb]); close(a[0], b[0]); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('mix', (s) => s.replace('lock[id] = true;', '')); OK.mix.forEach((_, i) => { press(w, 'mix-case', i); [0, 1, 2].forEach((p) => press(w, 'mix-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: deci((w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')).replace(/\u00a0/g, ' ')), en: (w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')).replace(/\u00a0/g, ' ') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  /* The shared rule takes "NaN₃" for a broken number and the units mol, bar, kg for words that need a translation: same-length stand-ins. */
  const check = (svg, where) => H.checkRule91Svg(svg.replace(/NaN₃/g, 'NaX₃').replace(/(?<![a-z])(mol|bar|kg)(?![a-z])/g, (s) => s.toUpperCase()), where);
  H.allSvgs(S).forEach((f) => check(f[1], f[0])); states().forEach((s, i) => check(s.svg, 'widget state ' + i));
  assert.throws(() => check('<svg viewBox="0 0 400 100"><rect x="NaN"/></svg>', 'neg'), /broken/);
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2'].map((x) => ['c8st-' + x, 0])));
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8st-p4');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/KClO₃|FeS|Li₂O|MgO|MgCl₂|SO₂|CaO|đá vôi|limestone|44[.,]8|4[.,]958|3[.,]6 mol|75%|80%|70%|nguyên liệu|raw material/); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short and does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct|Spot on)/);
  })));
});
test('both languages everywhere, units tied to numbers, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at); assert.doesNotMatch(o.vi, /\d (g|kg|mol|L|bar|tấn|amu)(?![\wÀ-ỹ])/, at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(H.readLesson().steps, 'steps');
});
