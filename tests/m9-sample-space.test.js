'use strict';
/* Every count and every probability is recounted here from the full list of outcomes, not taken from the lesson. */
const test = require('node:test');
const assert = require('node:assert/strict');
const ID = 'm9-sample-space';
const H = require('./lesson-rules')(ID);
const { load } = require('./helpers');

const lesson = H.readLesson(), S = lesson.steps, Q = H.questions(lesson);
const TASKS = ['pick-sum7', 'pick-other'];
const plainCopy = (o) => JSON.parse(JSON.stringify(o));
const model = () => H.mount().model;
const answers = (g) => Array.from(model().GAMES[g].cases, (c) => c.answer);
const find = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => find(w, role, v).dispatch('click');
const guess = (w, c, k) => { press(w, 'case', c); press(w, 'pick', k); };
const count = (svg, re) => (svg.match(re) || []).length;

/* ---------- a small counting machine ---------- */
const range = (n, from) => Array.from({ length: n }, (_, i) => i + (from === undefined ? 1 : from));
const cross = (...sets) => sets.reduce((all, s) => all.flatMap((a) => s.map((b) => a.concat([b]))), [[]]);
const ordered = (set) => cross(set, set).filter(([a, b]) => a !== b);                       // one by one, not put back
const together = (set) => cross(range(set.length, 0), range(set.length, 0)).filter(([i, j]) => i < j).map(([i, j]) => [set[i], set[j]]);
const DICE = cross(range(6), range(6));
const share = (omega, event) => [omega.filter(event).length, omega.length];
const same = ([a, b], text) => { const [c, d] = text.split('/').map(Number); assert.equal(a * d, b * c, a + '/' + b + ' = ' + text); };
const right = (id) => H.right(Q[id], 'vi');
const firstNumber = (s) => H.numbersIn(s)[0];

test(ID + ': valid lesson, version, places of the right options, balance', () => {
  const env = load({ lessons: [ID] });
  assert.equal(lesson.version, 2);
  assert.deepEqual(plainCopy(env.KL.validate.lesson(env.KL.lessons[ID])), []);
  H.checkQuestions(lesson, { 'm9ss-w1': 0, 'm9ss-w2': 0, 'm9ss-p1': 0, 'm9ss-p2': 0, 'm9ss-p3': 0, 'm9ss-p4': 0, 'm9ss-p5': 0, 'm9ss-p6': 0, 'm9ss-a1': 0, 'm9ss-a2': 0 });
  H.checkBalance(lesson);
  assert.equal(S.hook.options.length, 3); assert.equal(S.hook.answer, 1);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 70);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), TASKS.map((t) => [t, true]));
  assert.deepEqual(S.review.cards.map((c) => c.id), ['r-ss-omega', 'r-ss-formula', 'r-ss-order', 'r-ss-trap', 'r-ss-unorder']);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*/g, '').length <= 140, b.text.vi));
});

test(ID + ': no answer in the feedback of a wrong option; right feedback has no praise', () => {
  Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct)|!/, q.id);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.text[l]);
  })));
});

test(ID + ': hook, two coins counted one by one', () => {
  const coins = cross(['S', 'N'], ['S', 'N']);
  assert.deepEqual(share(coins, ([a, b]) => a !== b), [2, 4]);
  assert.match(S.hook.reveal.vi, /4 kết quả.*2 kết quả.*2\/4 = 1\/2/);
  const pairs = (svg) => Array.from(svg.matchAll(/data-side="([SN])"/g), (m) => m[1]).join('').match(/../g);
  assert.deepEqual(pairs(S.hook.figure.svg), ['SS', 'SN', 'NN'], 'the hook shows what An counted, not the answer');
  assert.deepEqual(pairs(S.review.cards[2].figure.svg), coins.map((c) => c.join('')));
  S.why.blocks.filter((b) => b.items).forEach((b) => b.items.forEach((it) => assert.notEqual(it.svg, S.hook.figure.svg)));
});

test(ID + ': counting questions (order, putting back)', () => {
  /* w1: 2 of 5 slips together, no order, not put back */
  const five = range(5);
  assert.equal(together(five).length, firstNumber(right('m9ss-w1')));
  assert.deepEqual(Q['m9ss-w1'].options.slice(1).map((o) => firstNumber(o.text.vi)), [ordered(five).length, cross(five, five).length, 5 + 2]);
  /* p1: a die, then a spinner with 4 parts */
  assert.equal(cross(range(6), ['A', 'B', 'C', 'D']).length, firstNumber(right('m9ss-p1')));
  assert.deepEqual(Q['m9ss-p1'].options.slice(1).map((o) => firstNumber(o.text.vi)), [6 + 4, DICE.length, 4 * 4]);
  /* p5: 8 cards, two ordered draws, put back or not */
  const eight = range(8), back = cross(eight, eight).length, out = ordered(eight).length;
  assert.match(Q['m9ss-p5'].prompt.vi, new RegExp('có kể thứ tự, thì được ' + back + ' kết quả'));
  assert.deepEqual(H.numbersIn(right('m9ss-p5')), [back - out, out]);
  /* p6: 7 members, two equal jobs or two different jobs */
  assert.equal(ordered(range(7)).length, 2 * together(range(7)).length);
  /* a3: both locks, codes in order, digits may repeat */
  const lockA = cross(range(3), range(3)).map((c) => c.join('')), lockB = cross([0, 1], [0, 1], [0, 1]).map((c) => c.join(''));
  const listed = Array.from(Q['m9ss-a3'].model.vi.matchAll(/\{([^}]*)\}/g), (m) => m[1].split(', '));
  assert.deepEqual(listed, [lockA, lockB]);
  assert.ok(1 / lockA.length < 1 / lockB.length); assert.match(Q['m9ss-a3'].model.vi, /1\/9 với khoá A và 1\/8 với khoá B. Khoá A khó/);
  assert.equal(count(Q['m9ss-a3'].figure.svg, /class="wheel"/g), 2 + 3);
});

test(ID + ': probability questions, counted from the whole sample space', () => {
  /* w2 */
  assert.equal(new Set(DICE.map(([a, b]) => a + b)).size, 11);
  same(share(DICE, ([a, b]) => a + b === 12), '1/36'); assert.match(Q['m9ss-w2'].explain.vi, /xác suất là 1\/36/);
  const bySum = range(11, 2).map((s) => share(DICE, ([a, b]) => a + b === s)[0]); assert.ok(new Set(bySum).size > 1, 'the sums are not equally likely');
  /* p2 */
  const eight = DICE.filter(([a, b]) => a + b === 8);
  same([eight.length, 36], right('m9ss-p2'));
  assert.deepEqual(Array.from(Q['m9ss-p2'].explain.vi.matchAll(/\((\d), (\d)\)/g), (m) => [+m[1], +m[2]]), eight);
  assert.equal(eight.filter(([a, b]) => a <= b).length, 3, 'the wrong option 3/36: swaps forgotten');
  /* p3 */
  const points = cross(range(5), range(5)), on = points.filter(([x, y]) => y === x + 2);
  same([on.length, points.length], right('m9ss-p3'));
  assert.deepEqual(Array.from(Q['m9ss-p3'].explain.vi.matchAll(/\((\d); (\d)\)/g), (m) => [+m[1], +m[2]]), on);
  same(share(points, ([x, y]) => Math.abs(x - y) === 2), '6/25');
  /* p4: part 1 of each spinner wins */
  const spins = cross(range(4), range(4));
  same(share(spins, ([a, b]) => a === 1 || b === 1), '7/16'); assert.match(Q['m9ss-p4'].explain.vi, /xác suất là 7\/16/);
  same(share(spins, ([a, b]) => a === 1 && b === 1), '1/16');
  /* a1: batteries 5 and 6 are flat; two taken together */
  const six = range(6), pairs = together(six), good = (x) => x <= 4;
  assert.deepEqual(share(pairs, (p) => p.every(good)), [6, 15]); same([6, 15], right('m9ss-a1'));
  same(share(cross(six, six), (p) => p.every(good)), '4/9'); same(share(six, good), '2/3');
  assert.deepEqual([0, 1, 2].map((k) => share(pairs, (p) => p.filter(good).length === k)[0]), [1, 8, 6]);
  /* one by one without putting back gives the same probability */
  same(share(ordered(six), (p) => p.every(good)), '2/5');
  /* a2 */
  const rules = [([a, b]) => Math.abs(a - b) === 1, ([a, b]) => a + b === 7, ([a, b]) => a === b, ([a, b]) => a % 2 === 0 && b % 2 === 0];
  assert.deepEqual(rules.map((r) => share(DICE, r)[0]), [10, 6, 6, 9]);
  assert.match(Q['m9ss-a2'].explain.vi, /có 10 ô.*chẵn có 9 ô.*đều có 6 ô/);
  /* mission: two pairs of socks give 1 matching pair out of 3; the text does not give the result away */
  same(share(together(['a1', 'a2', 'b1', 'b2']), ([x, y]) => x[0] === y[0]), '1/3'); assert.doesNotMatch(S.apply.mission.vi, /1\/3|2\/6/);
  /* the lesson's own example: six outfits, shirt 1 is striped */
  const outfits = cross([0, 1, 2], [0, 1]); same(share(outfits, ([s]) => s !== 1), '4/6');
});

test(ID + ': figures show the right things', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18); figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  const [one, two] = S.why.blocks.filter((b) => b.items).map((b) => b.items.map((i) => i.svg)), [closet, tree, order, pair] = one, [fav, , spin] = two;
  assert.deepEqual([count(closet, /class="shirt"/g), count(closet, /class="pants"/g)], [3, 2]);
  assert.deepEqual([count(tree, /class="shirt"/g), count(tree, /class="pants"/g)], [3, 6]);
  assert.deepEqual([count(fav, /class="outfit ok"/g), count(fav, /class="outfit/g)], [4, 6]);
  assert.deepEqual(Array.from(order.matchAll(/class="die" data-n="(\d)"/g), (m) => +m[1]), [2, 5, 5, 2]);
  Array.from(order.matchAll(/<rect class="die" data-n="(\d)" x="([\d.]+)"[^>]*>((?:<circle[^>]*>)*)/g)).forEach((m) => assert.equal(count(m[3], /<circle/g), +m[1]));
  assert.equal(count(pair, /class="card"/g), 4);
  /* part A is a quarter of the circle */
  const c = spin.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/).slice(1).map(Number), a = spin.match(/class="part-a" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A([\d.]+),\S+ 0 0 1 ([\d.]+),([\d.]+)/).slice(1).map(Number);
  assert.deepEqual([a[0], a[1], a[4]], c); assert.equal((a[2] - c[0]) * (a[5] - c[0]) + (a[3] - c[1]) * (a[6] - c[1]), 0);
  assert.equal(Math.hypot(a[2] - c[0], a[3] - c[1]), c[2]); assert.equal(Math.hypot(a[5] - c[0], a[6] - c[1]), c[2]);
  /* 25 points on an even grid */
  const pts = Array.from(Q['m9ss-p3'].figure.svg.matchAll(/class="point" cx="(\d+)" cy="(\d+)"/g), (m) => [(m[1] - 60) / 56, (226 - m[2]) / 38]);
  assert.deepEqual(pts, cross(range(5), range(5)));
  assert.equal(count(Q['m9ss-a1'].figure.svg, /class="battery"/g), 6); assert.equal(count(Q['m9ss-a1'].figure.svg, /class="slot"/g), 2);
});

test(ID + ': widget model, old functions kept, new cases recounted', () => {
  const m = model();
  assert.equal(m.prob(6, 36).simDen, 6); assert.equal(m.prob(4, 16).simDen, 4); assert.equal(m.prob(4, 10).simNum, 2); assert.equal(m.prob(4, 10).simDen, 5);
  [[-1, 6], [7, 6], [1, 0]].forEach(([a, b]) => assert.equal(m.prob(a, b).valid, false));
  Object.entries({ sum7: 6, sum5: 4, sumGe10: 6, doubles: 6, bothEven: 9, prod6: 4 }).forEach(([k, n]) => assert.equal(m.evaluateTwoDice(k).favourable, n));
  const omega = [cross([...'ABC'], [...'1234']), cross([...'ABC'], [...'ABC']), ordered([...'ABC']), together([...'ABCD']), cross([...'AB'], [...'1234']), together([...'ABC'])];
  m.COUNTS.forEach((c, i) => {
    assert.deepEqual(Array.from(m.outcomes(c)).filter((o) => o.kind === 'hit').map((o) => o.name), omega[i].map((x) => x.join('')), c.id);
    assert.equal(c.options[c.answer], omega[i].length);
    assert.equal(/cùng lúc/.test(c.ask.vi), c.rule === 'pair'); assert.equal(/để ra ngoài/.test(c.ask.vi), c.rule === 'twice');
  });
  const events = [([r, b]) => r === 2 * b, ([r, b]) => r * b === 6, ([r]) => r === 3, ([r, b]) => r + b === 4, ([r, b]) => r + b > 9, ([r, b]) => r > 4 && b > 4];
  m.DICE.forEach((c, i) => {
    const n = share(DICE, events[i])[0];
    assert.equal(c.options[c.answer], n, c.id); assert.equal(m.favourable(c), n);
    const [, a, b] = m.whyOf(1, c).vi.match(/P = (\d+\/36) = (\d+\/\d+)\./); same([n, 36], a); same([n, 36], b);
  });
  m.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); g.cases.forEach((c) => assert.equal(new Set(c.options).size, 3)); });
});

/** Words and pictures of the widget: every case before and after its guess. */
function states() {
  const out = [];
  [0, 1].forEach((g) => {
    const w = H.mount(); press(w, 'mode', g);
    answers(g).forEach((a, i) => { press(w, 'case', i); snap(w); press(w, 'pick', a); snap(w); });
  });
  function snap(w) { const s = w.svg(); H.checkRule91Svg(s, 'widget state ' + out.length); out.push({ vi: w.says('vi') + ' ' + H.svgWords(s, 'vi'), en: w.says('en') + ' ' + H.svgWords(s, 'en') }); }
  return out;
}

test(ID + ': the table is empty before the guess and right after it', () => {
  const w = H.mount(), m = w.model; assert.deepEqual(w.calls, []);
  [0, 1].forEach((g) => { press(w, 'mode', g); m.GAMES[g].cases.forEach((c, i) => {
    press(w, 'case', i);
    assert.doesNotMatch(w.svg(), /cell (hit|no|same)/); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  [0, 1].forEach((g) => { press(w, 'mode', g); m.GAMES[g].cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.equal(count(w.svg(), /class="cell hit"/g), c.options[c.answer], c.id); assert.ok(w.says('vi').includes(c.why.vi));
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    /* one right, all others wrong: they open again and the right one stays */
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3, 4, 5].forEach((c) => guess(w, c, (a[c] + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok');
    [5, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  /* "data" matches are single digits (2 cards, 6 faces, 1 to 5) that every dice table holds; results and copied options stay forbidden */
  H.checkSeenBefore(lesson, states(), 'm9ss-p2', null, /: data (?:\d, )*\d already in/);
  /* the events and draws of the questions are not used in the widget */
  const seen = JSON.stringify(states());
  ['bằng 8', 'bằng 7', 'bằng 12', 'hơn kém', 'cùng số chấm', 'số chẵn', 'cục pin', '5 bạn'].forEach((x) => assert.ok(!seen.includes(x), x));
});
