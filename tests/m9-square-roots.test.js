'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-square-roots';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c-roots': 0, 'c-bound': 0, 'c-domain': 0, 'p-plusminus': 0, 'p-sum': 0, 'p-abs': 0, 'a-floor': 0, 'm9-sr-apply-tile-perimeter': 0 };
const TASKS = ['perfect', 'two', 'abs-neg', 'formula'];
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= (e || 1e-9), (m || '') + ' ' + a + ' / ' + b);
const val = (s) => Number(String(s).replace(',', '.').replace('−', '-'));
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

/* ===== Lesson data ===== */
test(ID + ': version 5, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 5);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS); assert.ok(S.explore.tasks.every((t) => t.auto));
  assert.deepEqual(chains.map((c) => c.length), [5, 5, 3, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(['p-bound', 'p-abs-num', 'a-fall', 'a-double'].map((id) => Q[id].answer), [7, 7, 4, 2]);
});

/* ===== Every answer worked out again ===== */
test(ID + ': hook and why checks', () => {
  assert.equal(Math.round(Math.SQRT2 * 10) / 10, H.numbersIn(S.hook.options[2].text.vi)[0]);
  assert.ok(1.5 * 1.5 > 2 && 1.4 * 1.4 < 2);
  assert.equal(11 * 11, 121); assert.equal(121 / 2, 60.5); assert.ok(60.5 * 60.5 > 3000);
  Q['c-bound'].options.forEach((o) => { const [a, b] = H.numbersIn(o.text.vi); assert.equal(b, a + 1); assert.equal(a * a < 40 && 40 < b * b, !!o.correct); });
  const rules = [(x) => x <= 3, (x) => x >= 3, (x) => x >= 0, () => true];
  rules.forEach((f, i) => assert.equal(range(-20, 20).every((x) => f(x) === (3 - x >= 0)), !!Q['c-domain'].options[i].correct));
  Q['c-domain'].options.slice(1).forEach((o) => assert.ok(3 - H.numbersIn(o.feedback.vi).pop() < 0, 'the trial value of the hint breaks the wrong option'));
});

test(ID + ': practice answers', () => {
  assert.deepEqual(range(-100, 100).filter((x) => x * x === 900), [-30, 30]);
  assert.equal(Math.sqrt(225 - 81), 12); assert.equal(Math.sqrt(225) - Math.sqrt(81), 6);
  const value = { '(−5)²': 25, '0,36': 0.36, '10': 10, '0': 0, '−4²': -16, '−1': -1 };
  Q['p-classify'].items.forEach((i) => { const v = value[i.text.vi]; assert.notEqual(v, undefined); assert.equal(i.bucket, v > 0 ? 'two' : v === 0 ? 'one' : 'none'); });
  const forms = [(x) => 20 - x, (x) => x - 20, (x) => x + 20];
  forms.forEach((f, i) => assert.equal(range(-20, 19).every((x) => f(x) === Math.sqrt((x - 20) * (x - 20))), !!Q['p-abs'].options[i].correct));
  const inside = (lo, hi) => range(0, 50).filter((n) => lo(Math.sqrt(n)) && hi(Math.sqrt(n))).length;
  assert.equal(inside((r) => r >= 3, (r) => r < 4), Q['p-bound'].answer);
  assert.equal(inside((r) => r > 3, (r) => r < 4), 6); assert.equal(inside((r) => r >= 3, (r) => r <= 4), 8);
  assert.deepEqual([6, 0, -1, -9].map((v) => v >= 0), Q['p-domain'].options.map((o) => !!o.correct));
  assert.deepEqual([(x) => -2 * x, (x) => x * x - 9, (x) => x + 2, (x) => -(x * x)].map((f) => f(-3)), [6, 0, -1, -9]);
  const size = (s) => { const m = s.match(/^(−?)(√?)([\d,]+)$/), v = val(m[3]); return (m[1] ? -1 : 1) * (m[2] ? Math.sqrt(v) : v); };
  const order = Q['p-order'].items.map((i) => size(i.text.vi));
  assert.deepEqual(order, order.slice().sort((a, b) => a - b)); assert.equal(new Set(order).size, 5);
  assert.equal(Math.sqrt(16) + 3, Q['p-abs-num'].answer); assert.deepEqual([-4 + 3, 16 + 3, 4 + 9], Q['p-abs-num'].commonErrors.map((e) => e.value));
});

test(ID + ': apply answers', () => {
  const sides = Q['a-floor'].options.map((o) => H.numbersIn(o.text.vi)[0]), big = sides.filter((s) => s * s >= 30);
  assert.equal(sides[PLACES['a-floor']], Math.min(...big)); assert.equal(sides[3], 30 / 4);
  assert.equal(5 * Q['a-fall'].answer ** 2, 80); assert.equal(80 / 5, 16); assert.equal(80 * 5, 400);
  assert.equal(Math.sqrt(256) - Math.sqrt(196), Q['a-double'].answer); assert.deepEqual([256 - 196, (256 - 196) / 4, 16], Q['a-double'].commonErrors.map((e) => e.value));
  assert.equal(4 * Math.sqrt(36), H.numbersIn(H.right(Q['m9-sr-apply-tile-perimeter'], 'vi'))[0]);
});

test(ID + ': wrong-answer feedback never gives the answer', () => {
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => {
    if (q.type === 'mcq') q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]));
    if (q.type === 'numeric') (q.commonErrors.map((e) => e.feedback[l]).concat(q.wrongFeedback[l])).forEach((t) => assert.ok(!H.numbersIn(t).includes(q.answer), q.id + ' ' + t));
  }));
});

test(ID + ': wording: ±√a apart from √a, conditions present, no reveal in the card text', () => {
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /SGK|Kết nối tri thức|Chính xác!|Giỏi/);
  assert.doesNotMatch(lesson.summary.vi + lesson.summary.en, /1[,.]4/);
  assert.match(chains[1][2].text.vi, /0 ≤ a < b thì √a < √b/); assert.match(H.svgWords(Q['p-order'].figure.svg, 'vi').replace(/&lt;/g, '<'), /0 ≤ a < b ⇔ √a < √b/);
  assert.match(H.svgWords(S.summary.figure.svg, 'vi').replace(/&gt;/g, '>'), /a > 0, b > 0.*√\(a \+ b\) ≠ √a \+ √b/);
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 24, String(figs.length));
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

const squares = (svg) => Array.from(svg.matchAll(/<rect class="sq" data-side="([\d.]+)"[^>]*? width="([\d.]+)" height="([\d.]+)"/g), (m) => m.slice(1).map(Number));
const labels = (svg) => Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g), (m) => ({ x: H.num(m[1], 'x'), y: H.num(m[1], 'y'), s: m[2] }));
const points = (svg) => Array.from(svg.matchAll(/<circle class="pt" cx="([\d.]+)" cy="([\d.]+)"/g), (m) => [Number(m[1]), Number(m[2])]);
test(ID + ': squares are drawn to one scale and carry their true area', () => {
  const figs = [[chains[0][0].svg, [9]], [chains[1][1].svg, [1, 2, 4]], [chains[1][2].svg, [3, 6]], [S.why.blocks.find((b) => b.type === 'figure').svg, [9, 16, 25]], [S.summary.keyPoints[0].svg, [9, 2]]];
  figs.forEach(([svg, areas]) => {
    const r = squares(svg); assert.equal(r.length, areas.length);
    r.forEach(([side, w, h], i) => { near(side * side, areas[i], 0.001); assert.equal(w, h); near(w / side, r[0][1] / r[0][0], 0.1, 'scale'); });
  });
  /* the tilted square: half of the 2 × 2 square */
  const p = chains[1][0].svg.match(/class="tilted" d="M([^"]+) Z"/)[1].split(' L').map((s) => s.split(',').map(Number));
  const area = Math.abs(p.reduce((a, [x, y], i) => { const [u, v] = p[(i + 1) % 4]; return a + x * v - u * y; }, 0)) / 2;
  near(area / (65 * 65), 2);
});

test(ID + ': points of the number lines sit at their value', () => {
  /* [svg, y of the numbers, points in the order drawn] */
  const at = (svg, want) => {
    const n = labels(svg).filter((t) => /^−?\d$/.test(t.s)), y = n.map((t) => t.y).sort((a, b) => n.filter((t) => t.y === b).length - n.filter((t) => t.y === a).length)[0];
    const row = n.filter((t) => t.y === y), a = row[0], b = row[row.length - 1], u = (b.x - a.x) / (val(b.s) - val(a.s));
    row.forEach((t) => near(t.x, a.x + (val(t.s) - val(a.s)) * u, 0.2, 'tick'));
    assert.deepEqual(points(svg).map((q) => Math.round((val(a.s) + (q[0] - a.x) / u) * 100)), want.map((v) => Math.round(v * 100)));
  };
  at(chains[0][4].svg, [3, -3]); at(chains[1][3].svg, [Math.sqrt(7)]); at(chains[1][4].svg, [Math.SQRT2, Math.sqrt(3)]);
  at(chains[2][1].svg, [-5, 5]); at(chains[2][2].svg, [2, Math.sqrt(5)]); at(chains[3][1].svg, [1]); at(S.summary.keyPoints[1].svg, [3, -3]);
});

test(ID + ': both parabolas pass through the marked points', () => {
  [[chains[0][1].svg, 200, 196, 44, 14.5, [[-3, 9], [3, 9]]], [chains[0][2].svg, 170, 140, 40, 16, [[-2, 4], [2, 4], [0, 0]]]].forEach(([svg, ox, oy, sx, sy, pts]) => {
    svg.match(/class="parabola" d="M([^"]+)"/)[1].split(' L').forEach((s) => { const [x, y] = s.split(',').map(Number); near((oy - y) / sy, ((x - ox) / sx) ** 2, 0.03); });
    points(svg).forEach(([x, y], i) => { near((x - ox) / sx, pts[i][0], 0.01); near((oy - y) / sy, pts[i][1], 0.01); });
  });
});

/* ===== Widget ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const model = () => H.mount().model;
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
const GAMES = [0, 1, 2, 3];
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  GAMES.forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': the pure model keeps its first version', () => {
  const m = model();
  range(0, 400).forEach((n) => { const r = m.isqrt(n); assert.ok(r * r <= n && (r + 1) * (r + 1) > n); assert.equal(m.isPerfectSquare(n), r * r === n); assert.deepEqual(plainCopy(m.bounds(n)), [r, r + 1]); });
  assert.equal(m.isqrt(-1), null); assert.equal(m.sqrtApprox(2), 1.41); assert.equal(m.sqrtApprox(-2), null);
  assert.deepEqual(plainCopy(m.roots(9)), [3, -3]); assert.deepEqual(plainCopy(m.roots(0)), [0]); assert.deepEqual(plainCopy(m.roots(-9)), []);
  range(-20, 20).forEach((a) => assert.equal(m.absSqrtSq(a), Math.abs(a)));
  assert.equal(m.sumCheck(9, 16).equal, false); assert.equal(m.sumCheck(0, 16).equal, true);
  assert.equal(m.formatVi(-2.5), '−2,5'); assert.equal(m.formatEn(-2.5), '−2.5');
});

test(ID + ': all sixteen widget answers, and only they, are true', () => {
  const [side, count, abs, sum] = plainCopy(model().GAMES).map((g) => g.cases);
  const check = (c, ok) => { assert.equal(c.options.length, 4); assert.equal(new Set(c.options.map((o) => o.vi)).size, 4); assert.deepEqual(c.options.map((o) => ok(o.vi)), c.options.map((_, i) => i === c.answer), JSON.stringify(c.options)); };
  const nums = (s) => Array.from(s.matchAll(/(−?)(√?)(\d+(?:,\d+)?)/g), (m) => (m[1] ? -1 : 1) * (m[2] ? Math.sqrt(val(m[3])) : val(m[3])));
  side.forEach((c) => check(c, (s) => { const n = nums(s), r = Math.sqrt(c.S); return /^Bằng/.test(s) ? n[0] === r : n[0] < r && r < n[1]; }));
  count.forEach((c) => {
    const want = c.a < 0 ? [] : c.a === 0 ? [0] : [Math.sqrt(c.a), -Math.sqrt(c.a)];
    check(c, (s) => (s === 'Mọi số' ? false : s === 'Không có số nào' ? !want.length : nums(s).join() === want.join()));
  });
  abs.forEach((c) => check(c, (s) => nums(s).join() === String(Math.sqrt(c.A * c.A))));
  sum.forEach((c) => check(c, (s) => Math.abs((s === '2 + √5' ? 2 + Math.sqrt(5) : nums(s)[0]) - Math.sqrt(c.a + c.b)) < 1e-9));
  assert.ok(sum.some((c) => c.a === 0), 'the case where the split does work');
});

test(ID + ': the result, in words and picture, shows only after the guess', () => {
  const w = H.mount();
  GAMES.forEach((g) => {
    press(w, 'mode', g);
    w.model.GAMES[g].cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.match(w.svg(), /class="blank"/); assert.doesNotMatch(w.svg(), /class="(square|curve|reach|sq-sum|root|hit|image)"/);
      ['vi', 'en'].forEach((l) => assert.ok(!w.says(l).includes(c.why[l]), c.id));
    });
  });
  assert.deepEqual(w.calls, []);
  GAMES.forEach((g) => {
    press(w, 'mode', g);
    w.model.GAMES[g].cases.forEach((c, i) => { guess(w, i, c.answer); assert.doesNotMatch(w.svg(), /class="blank"/); assert.ok(w.says('vi').includes(c.why.vi)); });
  });
});

test(ID + ': widget pictures are to scale', () => {
  const w = H.mount(), rect = (cls) => { const m = w.svg().match(new RegExp('<rect class="' + cls + '"[^>]*>')); return m && H.num(m[0], 'width'); };
  const circle = (cls) => Array.from(w.svg().matchAll(new RegExp('<circle class="' + cls + '" cx="([\\d.]+)" cy="([\\d.]+)"', 'g')), (m) => [Number(m[1]), Number(m[2])]);
  w.model.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer);
      if (g.id === 'side') {
        const k = Math.floor(Math.sqrt(c.S)), whole = k * k === c.S, U = 200 / (whole ? k : k + 1);
        near(rect('square') / U, Math.sqrt(c.S), 0.01); near((circle('root')[0][0] - 40) / U, Math.sqrt(c.S), 0.01);
        if (whole) assert.equal(rect('low'), null); else { near(rect('low') / U, k, 0.01); near(rect('high') / U, k + 1, 0.01); }
      }
      if (g.id === 'count') { const p = circle('hit').map(([x, y]) => [(x - 200) / 42, (190 - y) / 22]); assert.equal(p.length, c.a < 0 ? 0 : c.a === 0 ? 1 : 2); p.forEach(([x, y]) => { near(x * x, c.a, 0.01); near(y, c.a, 0.01); }); }
      if (g.id === 'abs') { near((circle('point')[0][0] - 200) / 19, c.A, 0.01); if (c.A < 0) near((circle('image')[0][0] - 200) / 19, -c.A, 0.01); }
      if (g.id === 'sum') { const u = rect('sq-sum') / Math.sqrt(c.a + c.b); near(rect('sq-b') / u, Math.sqrt(c.b), 0.02); if (c.a) near(rect('sq-a') / u, Math.sqrt(c.a), 0.02); }
    });
  });
});

test(ID + ': each task is done exactly as its text says', () => {
  const w = H.mount();
  GAMES.forEach((g) => {
    const t = S.explore.tasks[g], a = answers(g), name = w.model.GAMES[g].name;
    assert.match(t.text.vi, /ngay lần đầu.* 3 câu/); assert.ok(t.text.vi.includes(name.vi) && t.text.en.includes(name.en));
    press(w, 'mode', g); guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 2, a[2]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; it opens again and is never stuck', () => {
  GAMES.forEach((g) => {
    const a = answers(g); let w = H.mount(); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 4); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); assert.deepEqual(w.calls, []);
    guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 4));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [3, 0, 1].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': pressing every button once finishes nothing', () => {
  [[0, 1, 2, 3], [3, 2, 1, 0]].forEach((picks) => {
    const w = H.mount(); GAMES.forEach((g) => { press(w, 'mode', g); GAMES.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, []);
  });
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 4); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  const st = states();
  /* p-bound (3, 4) and p-abs-num (4, 3) hold only tiny whole numbers, found all over a lesson on squares.
   * a-double (2 m longer): the hook has the wrong option "2 m" for a bed, a different quantity. */
  H.checkSeenBefore(lesson, st, 'c-bound', (scene, id) => id === 'p-bound' || id === 'p-abs-num', /^(vi|en) a-double: "2" already in hook$/);
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(st);
  ['900', '225', '144 =', '√8', '(√3)²', '(−4)²', '256', '196', '√30', '5t²', '≤ √n', '3 ≤ √'].forEach((x) => assert.ok(!early.includes(x), x));
  assert.doesNotMatch(early, /√10(?!\d)/);
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => { assert.ok(most(answers(g), 4) < model().NEED); assert.ok(most(answers(g).reverse(), 4) < model().NEED); });
  assert.equal(new Set(GAMES.map((g) => answers(g).join())).size, 4); assert.ok(most([0, 1, 2, 3], 4) === 4, 'negative');
});
