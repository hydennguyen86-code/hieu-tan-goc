'use strict';
/* m9-reducible-eq: every equation solved again and put back into the original, pictures measured, widget played with real button presses, wording. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-reducible-eq';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = () => load({ lessons: [ID] }).KL.widgets[ID + '/root-check'].model;
const near = (a, b, msg) => assert.ok(Math.abs(a - b) <= 1e-9, (msg || '') + ' ' + a + ' / ' + b);
const chains = S.why.blocks.filter((b) => b.type === 'chain');

/** One side of an equation as a function of x; 1/0 gives Infinity or NaN, so a banned x is seen. */
function side(s) {
  const js = s.replace(/−/g, '-').replace(/ · /g, '*').replace(/²/g, '**2').replace(/(\d|x|\))(?=\()/g, '$1*').replace(/(\d)(?=x)/g, '$1*').replace(/(\*\*2)(?=\()/g, '$1*');
  assert.match(js, /^[\dx+\-*/(). ]+$/, js);
  return new Function('x', 'return ' + js);
}
const sides = (eq) => eq.split(' = ').map(side);
/** x is a root: both sides are real numbers and equal. */
function isRoot(eq, x) { const [a, b] = sides(eq).map((f) => f(x)); return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 1e-9; }
/** All roots among the thirds, quarters and fifths from −40 to 110: enough to find every root used in this lesson. */
function rootsOf(eq) {
  const out = []; for (let i = -2400; i <= 6600; i++) if (isRoot(eq, i / 60)) out.push(i / 60); return out;
}
const nums = (s) => (s.replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2').match(/-?\d+(?:\.\d+)?(?:\/\d+)?/g) || []).map((v) => { const z = v.split('/'); return z[0] / (z[1] || 1); });
const sorted = (a) => a.slice().sort((x, y) => x - y);
const right = (id, l) => H.right(Q[id], l || 'vi');

/* ===== Checks kept from the first version ===== */
test('pure model: product roots, domain, both sides', () => {
  const M = model(), plain = (v) => JSON.parse(JSON.stringify(v));
  assert.deepEqual(plain(M.solveProduct(1, -3, 2, 5)), [-2.5, 3]); assert.deepEqual(plain(M.solveProduct(2, -6, 3, 12)), [-4, 3]);
  assert.deepEqual(plain(M.solveProduct(1, -2, 1, -2)), [2], 'duplicate roots once'); assert.deepEqual(plain(M.solveProduct(1, 0, 1, -5)), [0, 5]);
  assert.deepEqual([-4, 2, -2, 0].map((x) => M.isValid(x)), [true, false, false, true]); assert.equal(M.isValid(5, [5, -1]), false);
  assert.deepEqual([-4, 2, 0].map((x) => [M.evalEq(x).valid, M.evalEq(x).satisfies]), [[true, true], [false, false], [true, false]]);
  assert.deepEqual([[0], [2], [2, -4]].map((t) => plain(M.tasksDone({ tested: t }))), [{ sawZeroDenom: false, foundRoot: false }, { sawZeroDenom: true, foundRoot: false }, { sawZeroDenom: true, foundRoot: true }]);
  chains.forEach((c) => c.items.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg)));
  assert.equal(right('m9re-p2'), 'x = 3 hoặc x = −4'); assert.equal(right('m9re-a1'), '15 km/h'); assert.equal(right('m9re-a2'), '80%'); assert.ok(Q['m9re-p6'].figure.svg);
});

/* ===== Numbers ===== */
test('answers: each equation is read from the prompt, solved, and every option put back into the original', () => {
  ['vi', 'en'].forEach((l) => {
    const has = (id, eq) => { assert.ok(Q[id].prompt[l].includes(eq), id + ' ' + eq); return eq; };
    const only = (id, good) => Q[id].options.forEach((o) => assert.equal(JSON.stringify(sorted(nums(o.text[l]))) === JSON.stringify(sorted(good)), !!o.correct, id + ' ' + o.text[l]));
    has('m9re-w1', '3/(x − 4) + 1/(2x + 6) = 2'); near(side('x − 4')(4), 0); near(side('2x + 6')(-3), 0);
    Q['m9re-w1'].options.slice(0, 3).forEach((o) => assert.equal(nums(o.text[l]).every((x) => (x - 4) * (2 * x + 6) === 0), !!o.correct));
    assert.match(Q['m9re-w1'].options[3].text[l], /hoặc|or/);
    let eq = has('m9re-p1', '(2x − 5)² = 7(2x − 5)'); assert.deepEqual(rootsOf(eq), [2.5, 6]); assert.deepEqual(rootsOf('(2x − 5)(2x − 12) = 0'), [2.5, 6]); assert.deepEqual(rootsOf('2x − 5 = 7'), [6]);
    eq = has('m9re-p2', '(2x − 6)(3x + 12) = 0'); assert.deepEqual(rootsOf(eq), [-4, 3]); only('m9re-p2', [-4, 3]);
    eq = has('m9re-p3', '2/(x − 1) + 1/(x + 1) = 16/(x² − 1)'); assert.deepEqual(rootsOf(eq), [5]); assert.deepEqual(rootsOf('2(x + 1) + (x − 1) = 16'), [5]); only('m9re-p3', [5]);
    near(sides(eq)[0](5), 2 / 3); assert.deepEqual([rootsOf('2x + 1 + (x − 1) = 16'), rootsOf('2(x − 1) + (x + 1) = 16')], [[16 / 3], [17 / 3]].map((a) => a.map((v) => Math.round(v * 60) / 60)));
    eq = has('m9re-p4', '(x + 5)/(x − 6) = 11/(x − 6)'); assert.deepEqual(rootsOf(eq), []); assert.deepEqual(rootsOf(has('m9re-p4', 'x + 5 = 11')), [6]);
    has('m9re-p5', '(x − 2)(x − 3) = 0'); assert.deepEqual(rootsOf('(x − 2)(x − 3) = 0'), [2, 3]); assert.deepEqual(rootsOf('(x − 2)(x − 3) = 6'), [0, 5]); only('m9re-p5', [0, 5]);
    eq = has('m9re-p6', '(x + 4)² − 9x² = 0'); assert.deepEqual(rootsOf(eq), [-1, 2]);
    Q['m9re-p6'].options.forEach((o) => assert.equal([-3, -1, 0, 1, 2, 7].every((x) => Math.abs(side(o.text[l])(x) - sides(eq)[0](x)) < 1e-9), !!o.correct, o.text[l]));
  });
});

test('word problems: solved again from the numbers in the prompt, all options tested', () => {
  ['vi', 'en'].forEach((l) => {
    const [down, up, c] = nums(Q['m9re-a1'].prompt[l]); assert.deepEqual([down, up, c], [36, 24, 3]);
    Q['m9re-a1'].options.forEach((o) => { const x = nums(o.text[l])[0]; assert.ok(x > c); assert.equal(Math.abs(down / (x + c) - up / (x - c)) < 1e-9, !!o.correct, o.text[l]); });
    assert.deepEqual(rootsOf('36/(x + 3) = 24/(x − 3)'), [15]);
    assert.ok(Q['m9re-a2'].prompt[l].includes('40x/(100 − x)') && Q['m9re-a2'].prompt[l].includes('160'));
    const cost = side('40x/(100 − x)'), can = Q['m9re-a2'].options.map((o) => nums(o.text[l])[0]).filter((x) => cost(x) <= 160); assert.equal(Math.max(...can) + '%', right('m9re-a2', l));
    assert.deepEqual(rootsOf('40x/(100 − x) = 160'), [80]); for (let x = 0; x < 99; x++) assert.ok(cost(x + 1) > cost(x));
    near(cost(75), 120); near(cost(90), 360); assert.equal(Math.floor(cost(85)), 226); near(cost(99), 3960); assert.ok(Math.abs(cost(99.9) - 39960) < 1e-6); assert.equal(cost(100), Infinity);
  });
  assert.deepEqual([0, 20].map((x) => x * (60 - 3 * x)), [0, 0]); for (let x = 1; x < 20; x++) assert.ok(x * (60 - 3 * x) > 0); assert.equal(S.hook.answer, 1);
});

test('worked examples of the reasoning are right and drawn to scale', () => {
  const [a, b] = chains.map((c) => c.items), mark = (svg, cls) => Array.from(svg.matchAll(new RegExp('class="' + cls + '" cx="([\\d.]+)"', 'g')), (m) => +m[1]);
  assert.deepEqual(rootsOf('(x + 9)(4x − 2) = 0'), [-9, 0.5]); assert.deepEqual(rootsOf('x² = 8x'), [0, 8]); assert.deepEqual(rootsOf('x(x − 8) = 0'), [0, 8]);
  assert.deepEqual(mark(a[2].svg, 'root').map((x) => (x - 80) / 30), [8, 0, 8]); assert.deepEqual(mark(a[2].svg, 'lost'), [80]);
  const eq = '3/(x − 2) + 2/(x + 2) = 37/(x² − 4)'; assert.ok(b[0].alt.vi.includes(eq)); assert.deepEqual(rootsOf(eq), [7]); near(sides(eq)[0](7), 37 / 45); assert.deepEqual(rootsOf('3(x + 2) + 2(x − 2) = 37'), [7]); assert.deepEqual(rootsOf('5x + 2 = 37'), [7]);
  assert.deepEqual(mark(b[0].svg, 'hole').map((x) => (x - 200) / 40), [-2, 2]); assert.deepEqual(mark(b[3].svg, 'hole').concat(mark(b[3].svg, 'root')).map((x) => (x - 130) / 26), [-2, 2, 7]);
  const w = (cls) => Array.from(b[2].svg.matchAll(new RegExp('<rect class="' + cls + '"[^>]*>', 'g')), (m) => H.num(m[0], 'width'));
  assert.deepEqual(w('unit').map((v) => v / 9), [7, 7, 7, 7, 7]); assert.deepEqual(w('two'), [18]); assert.equal(w('unit').reduce((x, y) => x + y) + 18, w('sum')[0]);
  const sq = Q['m9re-p6'].figure.svg, r = (cls) => Array.from(sq.matchAll(new RegExp('<rect class="' + cls + '"[^>]*>', 'g')), (m) => H.num(m[0], 'width') * H.num(m[0], 'height'));
  assert.equal(r('small').length, 9); assert.equal(r('small').reduce((x, y) => x + y), r('big')[0]); assert.equal((S.hook.figure.svg.match(/class="cup"/g) || []).length, 3);
  const d = Array.from(Q['m9re-a1'].figure.svg.matchAll(/<path d="M(\d+),\d+ L(\d+),/g), (m) => Math.abs(m[1] - m[2])).slice(-2); near(d[0] / d[1], 36 / 24, 'river arrows');
});

/* ===== Widget ===== */
const PLACES = { ban: [0, 2, 2, 1, 1, 0], keep: [1, 0, 0, 2, 2, 1] }, TASK = { ban: 'find-bad', keep: 'find-root' }, MODES = ['ban', 'keep'];
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { find(w, role, v).dispatch('click'); }
function guess(w, i, p) { press(w, 'case', i); if (find(w, 'case', i).getAttribute('data-mark') === 'lock') return; press(w, 'pick', p); }
function open(mode, edit) { const w = H.mount(edit); press(w, 'mode', mode); return w; }
const wrap = (s) => '(' + s + ')', text = (eq) => Array.from(eq, (p) => typeof p === 'string' ? p : wrap(p[0]) + '/' + wrap(p[1])).join(' ');

test('widget: every case has one right place, worked out again from its equation', () => {
  const m = model(), list = (a) => sorted(Array.from(a)); assert.equal(m.NEED, 4);
  const banned = (c) => { const out = []; for (let i = -600; i <= 600; i++) if (Array.from(c.eq).some((p) => typeof p !== 'string' && side(p[1])(i / 20) === 0)) out.push(i / 20); return out; };
  assert.deepEqual(Array.from(m.BAN, (c) => c.answer), PLACES.ban); assert.deepEqual(Array.from(m.KEEP, (c) => c.answer), PLACES.keep);
  m.BAN.forEach((c) => c.picks.forEach((p, i) => assert.equal(JSON.stringify(list(p)) === JSON.stringify(banned(c)), i === c.answer, text(c.eq) + ' ' + p)));
  m.KEEP.forEach((c) => {
    const eq = text(c.eq); assert.deepEqual(list(c.bad), banned(c), eq); assert.deepEqual(list(c.cand), rootsOf(c.cleared), c.cleared);
    c.picks.forEach((p, i) => assert.equal(JSON.stringify(list(p)) === JSON.stringify(rootsOf(eq)), i === c.answer, eq + ' ' + p));
    /* clearing is honest: away from the banned numbers the two equations have the same roots */
    assert.deepEqual(rootsOf(c.cleared).filter((x) => !c.bad.includes(x)), rootsOf(eq));
  });
  near(sides('x/(x − 2) + 2/(x + 2) = (2x + 4)/(x² − 4)')[0](-4), -1 / 3); near(side('2x/(x + 4)')(2), 2 / 3); near(side('9/(x + 3)')(3), 3 / 2);
  /* one habit (always both, always none, always the longest list) is not enough */
  MODES.forEach((g) => [0, 1, 2].forEach((n) => assert.ok(m[g === 'ban' ? 'BAN' : 'KEEP'].filter((c) => c.picks[c.answer].length === n).length < m.NEED)));
});

test('widget: nothing done at the start; no result before the choice, right marks after it', () => {
  const m = model();
  MODES.forEach((mode) => [0, 1, 2, 3, 4, 5].forEach((i) => {
    const w = open(mode), c = m[mode === 'ban' ? 'BAN' : 'KEEP'][i]; press(w, 'case', i); assert.deepEqual(w.calls, []);
    assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.svg(), /class="hole"|class="card (drop|keep)"|mẫu/); assert.match(w.says('vi'), /Chọn xong con mới thấy/); assert.ok(!w.says('vi').includes(c.why.vi));
    press(w, 'pick', 0); assert.ok(w.says('vi').includes(c.why.vi));
    if (mode === 'ban') assert.deepEqual(Array.from(w.svg().matchAll(/class="hole" cx="(\d+)"/g), (x) => (x[1] - 200) / 17), Array.from(c.picks[c.answer]));
    else assert.deepEqual(Array.from(w.svg().matchAll(/class="card (drop|keep)"/g), (x) => x[1] === 'keep'), Array.from(c.cand, (v) => c.picks[c.answer].includes(v)));
  }));
});

test('widget: doing the task texts completes each task; a second guess does not count', () => {
  const w = H.mount();
  MODES.forEach((mode, k) => {
    const t = S.explore.tasks[k]; assert.match(t.text.vi, /ngay lần đầu ở 4 phương trình/); assert.match(t.text.en, /first time in 4/); assert.equal(t.id, TASK[mode]);
    ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes(find(w, 'mode', mode).text(l)), 'the task names its part'));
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
  const x = open('ban', (s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => [0, 1, 2].forEach((p) => guess(x, i, p))); assert.ok(x.calls.length, 'negative: a file that never locks is caught');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  MODES.forEach((m) => assert.ok(most(PLACES[m], 3) < model().NEED, m)); assert.notDeepEqual(PLACES.ban, PLACES.keep); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test('widget: buttons are made once, big enough, and never use the app colours', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 'keep'); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const css = require('fs').readFileSync(require('path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-reducible-eq-w',([\s\S]*?)\);/)[1];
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
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});

/* ===== Words ===== */
test('wording: version, validator, places, balance, nothing seen before its question', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL; assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  H.checkQuestions(lesson, { 'm9re-w1': 0, 'm9re-p1': 0, 'm9re-p2': 0, 'm9re-p3': 0, 'm9re-p4': 0, 'm9re-p5': 0, 'm9re-p6': 0, 'm9re-a1': 1, 'm9re-a2': 1 });
  H.checkBalance(lesson);
  /* the given numbers are small whole numbers that turn up in other equations; whole expressions are compared below instead */
  H.checkSeenBefore(lesson, states(), 'm9re-p3', () => true);
  const early = JSON.stringify([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + JSON.stringify(states());
  ['3/(x − 4)', '2x + 6', '2x − 5', '2x − 6', '3x + 12', '16/(x² − 1)', 'x + 5', 'x − 6', '(x − 2)(x − 3)', '9x²', '100 − x', '36/'].forEach((e) => assert.ok(!early.includes(e), e));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60, 'reveal ' + H.wordCount(S.hook.reveal.vi));
});

test('feedback of a wrong option never states the right option', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) =>
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(right(id, l))), id + ': ' + o.feedback[l]))));
});

test('both languages everywhere, decimals written the right way, no shouting praise', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\d\.\d|!/, at); assert.doesNotMatch(o.en, /\d,\d(?!\d\d)|\d \d{3}|!/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
