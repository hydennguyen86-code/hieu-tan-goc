'use strict';
/* m9-quadratic: every discriminant and root worked out again from the prompts and pictures, widget played with real button presses, wording. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-quadratic';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = () => load({ lessons: [ID] }).KL.widgets[ID + '/roots-lab'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 1e-9), (msg || '') + ' ' + a + ' / ' + b);
const disc = (a, b, c) => b * b - 4 * a * c;
/** Real roots of ax² + bx + c = 0, smaller first; worked out here, not by the widget. */
function roots(a, b, c) { assert.notEqual(a, 0); const d = disc(a, b, c); return d < 0 ? [] : Array.from(new Set([(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)])).sort((x, y) => x - y); }
/** A polynomial side of an equation, as a function of x. */
function side(s) {
  const js = s.replace(/−/g, '-').replace(/√(\d+)/g, 'Math.sqrt($1)').replace(/²/g, '**2').replace(/(\d)(?=x|\()/g, '$1*').replace(/x(?=\()/g, 'x*').replace(/-(\d+(?:\.\d+)?\*)?x\*\*2/g, (m, k) => '-1*' + (k || '') + 'x**2');
  assert.match(js.replace(/Math\.sqrt/g, ''), /^[\dx+\-*/(). ]+$/, js);
  return new Function('x', 'return ' + js);
}
/** [a, b, c] read from three values of (left side − right side). */
function coeffs(eq) {
  const p = eq.split('='), f = (x) => side(p[0])(x) - side(p[1])(x), c = f(0), a = (f(1) + f(-1)) / 2 - c;
  near(f(3), 9 * a + 3 * ((f(1) - f(-1)) / 2) + c, 1e-9, eq); return [a, (f(1) - f(-1)) / 2, c];
}
const curveOf = (svg, cls) => svg.match(new RegExp('class="' + cls + '" d="([^"]+)"'))[1].split(/[ML]/).filter((x) => x.trim()).map((x) => x.trim().split(',').map(Number));
const dotsOf = (svg, cls) => Array.from(svg.matchAll(new RegExp('class="' + cls + '" cx="([\\d.]+)" cy="([\\d.]+)"', 'g')), (m) => [+m[1], +m[2]]);
/** Every point of the curve lies on y = ax² + bx + c with the given origin and units. */
function onGraph(svg, cls, k, g, eps) { const p = curveOf(svg, cls); assert.ok(p.length > 30); p.forEach(([px, py]) => { const x = (px - g[0]) / g[2]; near(g[1] - g[3] * (k[0] * x * x + k[1] * x + k[2]), py, eps || 0.05, cls); }); return p; }

/* ===== Checks kept from the first version ===== */
test('a nonzero leading coefficient is required and the root cases satisfy the equation', () => {
  const { solve } = model();
  assert.equal(solve(0, 1, 2), null); assert.equal(solve(1, 0, 1).roots.length, 0); assert.equal(solve(1, -4, 4).roots[0], 2);
  for (const a of [-2, 1, 3]) {
    const b = -5 * a, c = 6 * a, r = solve(a, b, c); assert.ok(r.delta > 0); assert.deepEqual(Array.from(r.roots), [2, 3]);
    for (const x of r.roots) assert.equal((a * x + b) * x + c, 0);
  }
});

/* ===== Numbers ===== */
test('answers: each equation is read from the prompt and solved again', () => {
  ['vi', 'en'].forEach((l) => {
    const p = (id) => Q[id].prompt[l].replace(/(\d),(\d)/g, '$1.$2'), right = (id) => H.plain(H.right(Q[id], l)), n = (s) => (s.replace(/−/g, '-').match(/-?\d+(?:[.,]\d+)?(?:\/\d+)?/g) || []).map((v) => { const z = v.replace(',', '.').split('/'); return z[0] / (z[1] || 1); });
    const eqIn = (id, eq) => { assert.ok(p(id).includes(eq), id); return coeffs(eq); };
    assert.deepEqual(eqIn('check-sign', '3x² = 7x + 2'), [3, -7, -2]);
    Q['check-sign'].options.forEach((o) => assert.equal(JSON.stringify(n(o.text[l])) === '[-7,-2]', !!o.correct, o.text[l]));
    const h = coeffs('(x + 3)² = x² + 4x'); assert.ok(p('linear').includes('(x + 3)² = x² + 4x')); assert.deepEqual(h, [0, 2, 9]);
    assert.deepEqual(coeffs('x² = 4x + 1'), [1, -4, -1]);
    let k = eqIn('sign', 'x² − 3x − 5 = 0'); assert.deepEqual(k, [1, -3, -5]); assert.equal(disc(...k), 29); assert.ok(p('sign').includes('9 − 20 = −11'));
    assert.ok(p('negative').includes('x² − 8x + 10')); assert.equal(roots(1, -8, 10).length, 2); assert.equal(disc(1, -8, 10 + 7), -4); assert.equal(roots(1, -8, 17).length, 0);
    k = eqIn('repeat', '4x² − 20x + 25 = 0'); assert.deepEqual(k, [4, -20, 25]); assert.equal(disc(...k), 0); assert.deepEqual(roots(...k), [2.5]); assert.equal(4 * 6.25 + 50 + 25, 100); assert.notEqual(4 * 25 - 100 + 25, 0);
    k = eqIn('m9-quad-whatif-flip-a', '2x² + x + 3 = 0'); assert.deepEqual(k, [2, 1, 3]); assert.equal(disc(...k), -23); assert.equal(disc(-2, 1, 3), 25); assert.deepEqual(roots(-2, 1, 3), [-1, 1.5]); assert.deepEqual(n(right('m9-quad-whatif-flip-a')), [-1, 1.5]);
    const g = 28; assert.ok(p('garden').includes(String(g))); assert.deepEqual(roots(1, -1, -2 * g), [-7, 8]); assert.deepEqual(n(right('garden')), [8]);
    Q.garden.options.forEach((o) => { const x = n(o.text[l])[0]; assert.equal(x * (x - 1) / 2 === g, !!o.correct); });
    k = eqIn('roots', '3x² − 4x − 4 = 0'); assert.deepEqual(k, [3, -4, -4]); assert.equal(disc(...k), 64);
    Q.roots.options.forEach((o) => assert.equal(n(o.text[l]).every((x) => Math.abs((k[0] * x + k[1]) * x + k[2]) < 1e-9), !!o.correct, o.text[l]));
    assert.ok(p('m9-quad-apply-arch-height').includes('−0.2x² + 5') && p('m9-quad-apply-arch-height').includes('3.2 m'));
    const w = roots(-0.2, 0, 5 - 3.2), foot = roots(-0.2, 0, 5); near(w[1] - w[0], 6, 1e-6); near(foot[1] - foot[0], 10, 1e-6); assert.equal(right('m9-quad-apply-arch-height'), '6 m');
  });
});

test('worked example of the reasoning: square, number lines and graphs are to scale', () => {
  const it = S.why.blocks[0].items, two = S.why.blocks.filter((b) => b.type === 'chain')[1].items;
  /* the tiles: x = 4, x² + 2x + 1 = 25 */
  const r = Array.from(it[1].svg.matchAll(/<rect class="(big|strip|corner)"[^>]*>/g), (m) => H.num(m[0], 'width') * H.num(m[0], 'height') / (34 * 34));
  assert.deepEqual(r, [16, 4, 4, 1]); assert.deepEqual(roots(1, 2, -24), [-6, 4]);
  assert.deepEqual(dotsOf(it[2].svg, 'root').map((d) => (d[0] - 200) / 30 - 1), [-6, 4]);
  assert.equal(disc(2, 5, -3), 49); assert.deepEqual(roots(2, 5, -3), [-3, 0.5]);
  assert.deepEqual(dotsOf(it[4].svg, 'root').map((d) => (d[0] - 200) / 80 - 1.25), [-3, 0.5]);
  onGraph(two[0].svg, 'graph', [2, 5, -3], [250, 110, 50, 14]); assert.deepEqual(dotsOf(two[0].svg, 'root').map((d) => (d[0] - 250) / 50), [-3, 0.5]);
  [[1, 12, 2], [4, 0, 1], [6, -8, 0]].forEach(([c, d, count], i) => {
    const s = two[i + 1].svg; assert.equal(disc(1, -4, c), d); assert.ok(H.svgWords(s, 'vi').includes('Δ = ' + String(d).replace('-', '−')));
    onGraph(s, 'graph', [1, -4, c], [120, 150, 40, 14]); const x = dotsOf(s, 'root').map((p) => (p[0] - 120) / 40); assert.equal(x.length, count); x.forEach((v, j) => near(v, roots(1, -4, c)[j], 0.01));
  });
});

test('hook and question pictures: true shapes, no answer drawn', () => {
  const jet = onGraph(S.hook.figure.svg, 'jet', [-0.48, 0, 3], [200, 214, 60, 60]);
  assert.deepEqual([jet[0], jet[jet.length - 1]], [[50, 214], [350, 214]]);
  dotsOf(S.hook.figure.svg, 'hit').forEach(([x, y]) => { assert.equal(y, 154); near(214 - 60 * (3 - 0.48 * ((x - 200) / 60) ** 2), 154, 0.1); });
  const f = Q['m9-quad-whatif-flip-a'].figure.svg; onGraph(f, 'old', [2, 1, 3], [200, 150, 45, 12]).forEach((p) => assert.ok(p[1] < 150)); assert.equal((f.match(/class="old"/g) || []).length, 1); assert.doesNotMatch(f, /class="root"/);
  const t = Q.garden.figure.svg; assert.equal((t.match(/class="team"/g) || []).length, 4); assert.equal((t.match(/class="game"/g) || []).length, 4 * 3 / 2);
  const a = Q['m9-quad-apply-arch-height'].figure.svg, l = a.match(/<rect class="lorry"[^>]*>/)[0]; onGraph(a, 'arch', [-0.2, 0, 5], [200, 230, 30, 30]);
  near(H.num(l, 'height') / 30, 3.2); assert.equal(H.num(l, 'y') + H.num(l, 'height'), 230); assert.ok(H.num(l, 'width') / 30 < 6, 'the drawn lorry fits'); assert.notEqual(H.num(l, 'width') / 30, 6);
  assert.doesNotMatch(H.svgWords(a, 'vi'), /6|10 m/);
});

/* ===== Widget ===== */
const PLACES = { count: [0, 2, 2, 1, 1, 0], find: [1, 0, 0, 2, 2, 1] }, TASK = { count: 'tangent', find: 'cross' }, MODES = ['count', 'find'];
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { find(w, role, v).dispatch('click'); }
function guess(w, i, p) { press(w, 'case', i); if (find(w, 'case', i).getAttribute('data-mark') === 'lock') return; press(w, 'pick', p); }
function open(mode, edit) { const w = H.mount(edit); press(w, 'mode', mode); return w; }

test('widget: every case has one right place, worked out again', () => {
  const m = model(); assert.equal(m.NEED, 4);
  assert.deepEqual(Array.from(m.COUNT, (c) => c.answer), PLACES.count); assert.deepEqual(Array.from(m.FIND, (c) => c.answer), PLACES.find);
  m.COUNT.forEach((c) => {
    assert.deepEqual(coeffs(c.eq), Array.from(c.std), c.eq); const r = roots(...c.std); assert.equal([2, 1, 0][c.answer], r.length, c.eq);
    assert.equal(c.tags.length, r.length); c.tags.forEach((t, i) => near(side(t)(0), r[i], 1e-9, c.eq));
  });
  m.FIND.forEach((c) => {
    const eq = c.eq.replace('c', '0') + ' = 0', k = coeffs(eq); assert.deepEqual(k.slice(0, 2), Array.from(c.ab), c.eq);
    c.picks.forEach((v, i) => assert.equal(disc(k[0], k[1], v) === 0, i === c.answer, c.eq + ' c = ' + v));
    near(coeffs((c.square.en || c.square) + ' = 0')[2], c.picks[c.answer]);
  });
  /* always taking the smallest, middle or largest c is not enough either */
  [0, 1, 2].forEach((rank) => assert.ok(m.FIND.filter((c) => Array.from(c.picks).sort((x, y) => x - y)[rank] === c.picks[c.answer]).length < m.NEED));
});

test('widget: nothing done at the start; no graph before the guess', () => {
  MODES.forEach((mode) => [0, 1, 2, 3, 4, 5].forEach((i) => {
    const w = open(mode); press(w, 'case', i); assert.deepEqual(w.calls, []);
    assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.svg(), /class="(graph|root)"/); assert.match(w.says('vi'), /Đoán đi rồi/);
    press(w, 'pick', 0); assert.match(w.svg(), /class="graph"/);
  }));
});

test('widget: doing the task texts completes each task; a second guess does not count', () => {
  const w = H.mount();
  MODES.forEach((mode, k) => {
    assert.match(S.explore.tasks[k].text.vi, /ngay lần đầu ở 4 phương trình/); assert.match(S.explore.tasks[k].text.en, /first time in 4/); assert.equal(S.explore.tasks[k].id, TASK[mode]);
    ['vi', 'en'].forEach((l) => assert.ok(S.explore.tasks[k].text[l].includes(find(w, 'mode', mode).text(l)), 'the task names its part'));
    press(w, 'mode', mode); const a = PLACES[mode];
    guess(w, 0, a[0]); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đoán rồi/); guess(w, 0, a[0]); guess(w, 2, a[2]); guess(w, 5, a[5]); assert.ok(!w.calls.includes(TASK[mode]));
    guess(w, 3, a[3]); assert.ok(w.calls.includes(TASK[mode]));
  });
});

test('widget: a wrong case waits for a NEW right one; all wrong finishes nothing and is never stuck', () => {
  MODES.forEach((mode) => {
    const a = PLACES[mode]; let w = open(mode);
    guess(w, 0, (a[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng\..*quay lại câu này/); press(w, 'pick', a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASK[mode]]);
    w = open(mode); guess(w, 5, a[5]); a.slice(0, 5).forEach((x, i) => guess(w, i, (x + 1) % 3)); assert.match(w.says('vi'), /còn lại đã mở lại/); assert.deepEqual(w.calls, []);
    assert.equal(find(w, 'case', 5).getAttribute('data-mark'), 'ok', 'a right case stays right'); [4, 0, 1].forEach((i) => guess(w, i, a[i])); assert.deepEqual(w.calls, [TASK[mode]]);
  });
});

test('widget: blind pressing does not finish a task', () => {
  MODES.forEach((mode) => {
    [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]].forEach((cases) => {
      [[0], [1], [2], [0, 1, 2], [2, 1, 0], [0, 2], [1, 0], [2, 1]].forEach((beat) => { const w = open(mode); cases.forEach((c, i) => guess(w, c, beat[i % beat.length])); assert.deepEqual(w.calls, [], mode + ' ' + beat); });
      [[0, 1, 2], [2, 1, 0]].forEach((picks) => { const w = open(mode); cases.forEach((c) => picks.forEach((p) => guess(w, c, p))); assert.deepEqual(w.calls, [], 'every button once'); });
    });
    for (let p = 0; p < 3; p++) { const w = open(mode); for (let k = 0; k < 30; k++) guess(w, k % 6, p); assert.deepEqual(w.calls, [], mode + ' always ' + p); }
  });
  const x = open('count', (s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => [0, 1, 2].forEach((p) => guess(x, i, p))); assert.ok(x.calls.length, 'negative: a file that never locks is caught');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  MODES.forEach((m) => assert.ok(most(PLACES[m], 3) < model().NEED, m)); assert.notDeepEqual(PLACES.count, PLACES.find); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test('widget: graphs after the guess are to scale', () => {
  const m = model();
  m.COUNT.forEach((c, i) => {
    const w = open('count'); guess(w, i, c.answer); onGraph(w.svg(), 'graph', c.std, [200, 130, 40, 12]);
    const x = dotsOf(w.svg(), 'root').map((d) => (d[0] - 200) / 40), r = roots(...c.std); assert.equal(x.length, r.length); x.forEach((v, j) => near(v, r[j], 0.01));
  });
  m.FIND.forEach((c, i) => {
    let w = open('find'); guess(w, i, c.answer); assert.doesNotMatch(w.svg(), /class="tried"/); near(Math.max(...curveOf(w.svg(), 'graph').map((p) => p[1])), 130, 0.2);
    c.picks.forEach((v, p) => {
      if (p === c.answer) return;
      w = open('find'); guess(w, i, p); const good = Math.max(...curveOf(w.svg(), 'graph').map((q) => q[1])), low = Math.max(...curveOf(w.svg(), 'tried').map((q) => q[1]));
      near(low - good, v < c.picks[c.answer] ? 50 : -50, 0.6, c.eq + ': a bigger c lifts the parabola, and the gap is easy to see');
    });
  });
});

test('widget: buttons are made once, big enough, and never use the app colours', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 'find'); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const css = require('fs').readFileSync(require('path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-quadratic-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /[;{]color|background/); assert.match(css, /min-height:46px/);
});

function states() {
  const out = [];
  MODES.forEach((mode) => [0, 1, 2, 3, 4, 5].forEach((i) => [null, 0, 1, 2].forEach((p) => {
    const w = open(mode); press(w, 'case', i); if (p !== null) press(w, 'pick', p);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const bad = [], figs = H.allSvgs(S); assert.ok(figs.length >= 18);
  /* "ac" in the formula Δ = b² − 4ac is a product, not a word: same width, no pair of letters */
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1].replace(/− 4ac</g, '− 4a·<'), f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});

/* ===== Words ===== */
test('wording: version, validator, places, balance, nothing seen before its question', () => {
  assert.equal(lesson.version, 7);
  const KL = load({ lessons: [ID] }).KL; assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  assert.equal(S.hook.answer, 0);
  H.checkQuestions(lesson, { 'check-sign': 0, linear: 0, sign: 0, negative: 0, repeat: 0, 'm9-quad-whatif-flip-a': 0, garden: 0, roots: 0, 'm9-quad-apply-arch-height': 0 });
  H.checkBalance(lesson);
  /* coefficients are digits below 10, so the same digits turn up in other equations; whole equations are compared below instead */
  H.checkSeenBefore(lesson, states(), 'roots', () => true);
  const early = JSON.stringify([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + JSON.stringify(states());
  ['3x² = 7x + 2', '3x² − 7x', '(x + 3)²', 'x² − 3x − 5', 'x² − 8x', '4x² − 20x', '2x² + x + 3', '3x² − 4x − 4', 'x(x − 1)', '0,2x²'].forEach((e) => assert.ok(!early.includes(e), e));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60, 'reveal ' + H.wordCount(S.hook.reveal.vi));
});

test('feedback of a wrong option never states the right option', () => {
  Object.keys(Q).forEach((id) => Q[id].options.filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) =>
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ': ' + o.feedback[l]))));
});

test('both languages everywhere, decimals written the right way, no shouting praise', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\d\.\d|!/, at); assert.doesNotMatch(o.en, /\d,\d|!/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
