'use strict';
/* m9-quadratic-problems: numbers worked out again from the prompts and pictures, widget played with real button presses, wording. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-quadratic-problems';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = () => load({ lessons: [ID] }).KL.widgets[ID + '/garden'].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= (eps || 1e-9), (msg || '') + ' ' + a + ' / ' + b);
/** Roots of ax² + bx + c = 0, larger first. */
function solve(a, b, c) { const d = b * b - 4 * a * c; assert.ok(d >= 0); return [(-b + Math.sqrt(d)) / (2 * a), (-b - Math.sqrt(d)) / (2 * a)].sort((x, y) => y - x); }
function rects(svg, cls) {
  return Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '"[^>]*>', 'g')), (m) => ({ x: H.num(m[0], 'x'), y: H.num(m[0], 'y'), w: H.num(m[0], 'width'), h: H.num(m[0], 'height') }));
}
/** An equation of the lesson as numbers: left side minus right side at x. */
function gap(eq, x) {
  const js = eq.replace(/−/g, '-').replace(/·/g, '*').replace(/²/g, '**2').replace(/(\d)(?=x|\()/g, '$1*').replace(/x(?=\()/g, 'x*').replace(/\)\(/g, ')*(').split('=');
  assert.match(js.join(''), /^[\dx+\-*/(). ]+$/);
  return new Function('x', 'return (' + js[0] + ') - (' + js[1] + ')')(x);
}

/* ===== Checks kept from the first version ===== */
test('area and solveGarden', () => {
  const m = model();
  [[6, 60], [4, 32], [5, 45], [0, 0], [-3, 0]].forEach((p) => assert.equal(m.area(p[0]), p[1]));
  assert.equal(m.area(4, 5), 36);
  const s = m.solveGarden(60, 4); assert.deepEqual([s.valid, s.rejected, s.length], [6, -10, 10]);
});

/* ===== Numbers ===== */
test('walkway problem: 180 m² gives the roots 1 and 15, 160 m² does not; no 160 left anywhere', () => {
  const roots = (left) => solve(4, -2 * (20 + 12), 20 * 12 - left);
  assert.deepEqual(roots(180), [15, 1]); assert.notDeepEqual(roots(160), [15, 1]);
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(H.numbersIn(S.hook.scenario[l]).filter((n) => n), [20, 12, 180, 1, 15]);
    assert.match(S.hook.reveal[l], /x < 6/); assert.match(S.hook.reveal[l], /18 · 10 = 180/);
    const card = S.review.cards.find((c) => c.id === 'r-qp-4').back[l]; assert.match(card, /180 m²/); assert.match(card, /15 m/);
  });
  assert.equal((20 - 2) * (12 - 2), 180);
  assert.doesNotMatch(JSON.stringify(lesson.steps), /160 ?m²/);
  const plot = rects(S.hook.figure.svg, 'plot')[0], bed = rects(S.hook.figure.svg, 'bed')[0];
  assert.equal(plot.w / plot.h, 20 / 12);
  const b = [bed.x - plot.x, bed.y - plot.y, plot.x + plot.w - bed.x - bed.w, plot.y + plot.h - bed.y - bed.h]; b.forEach((v) => assert.equal(v, b[0]));
});

test('photo frame of the chain: equation, roots and picture agree', () => {
  assert.deepEqual(solve(2, 25, -42), [1.5, -14]);
  [1.5, -14].forEach((x) => near((10 + 2 * x) * (15 + 2 * x), 234));
  assert.equal(13 * 18, 234);
  const it = S.why.blocks[0].items;
  [0, 1, 4].forEach((i) => {
    const o = rects(it[i].svg, 'outer')[0], p = rects(it[i].svg, 'photo')[0], u = p.w / 15;
    near(p.h / u, 10, 0.02); near(o.w / u, 18, 0.02); near(o.h / u, 13, 0.02); near((p.x - o.x) / u, 1.5, 0.02);
  });
  const a = rects(it[2].svg, 'outer')[0]; near(a.w / a.h, 18 / 13, 0.01);
  const dots = Array.from(it[3].svg.matchAll(/class="root" cx="([\d.]+)"/g), (m) => (+m[1] - 316) / 19); near(dots[0], -14, 0.01); near(dots[1], 1.5, 0.01);
});

test('three kinds of problem: people, hours and growth are drawn to scale', () => {
  const it = S.why.blocks[1].items;
  assert.equal((it[0].svg.match(/class="person"/g) || []).length, 4);
  assert.equal(rects(it[1].svg, 'hour').length, 60 / 12 + 60 / 15);
  const b = rects(it[2].svg, 'bar').map((r) => r.h), add = rects(it[2].svg, 'add').map((r) => r.h);
  near(b[1] / b[0], b[2] / b[1]); near(add[0], b[1] - b[0]); near(add[1], b[2] - b[1]); assert.ok(add[1] > add[0]);
  near(1.1 * 1.1, 1.21);
});

test('answers: each right option is worked out again', () => {
  /* c1: which whole numbers leave somebody to pay */
  const fits = { 'x > 0': (x) => x > 0, 'x ∈ ℕ*, x > 3': (x) => Number.isInteger(x) && x > 3, 'x ∈ ℕ*': (x) => Number.isInteger(x) && x > 0, 'x ∈ ℕ*, x ≥ 3': (x) => Number.isInteger(x) && x >= 3 };
  const real = (x) => Number.isInteger(x) && x - 3 > 0;
  Q['m9qp-chk-1'].options.forEach((o) => assert.equal([-2, 0, 0.5, 1, 2, 3, 3.5, 4, 4.5, 9].every((x) => fits[o.text.vi](x) === real(x)), !!o.correct, o.text.vi));
  /* c2: two markdowns, one after the other */
  Q['m9qp-chk-2'].options.forEach((o) => assert.equal([0.1, 0.2, 0.5, 1].every((x) => { let p = 5; p -= p * x; p -= p * x; return Math.abs(gap(o.text.vi + ' = 0', x) - p) < 1e-9; }), !!o.correct, o.text.vi));
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.right(Q[id], l);
    let g = n('m9qp-p1'), p = solve(2, 2 * g[1], g[1] * g[1] - g[0] * g[0]); assert.deepEqual(g, [17, 7]); assert.deepEqual(p, [8, -15]); assert.equal(r('m9qp-p1'), '8 m');
    assert.deepEqual(solve(1, 3, -54), [6, -9]); assert.equal(-9 * (-9 + 3), 54);
    g = n('m9qp-p3'); assert.deepEqual(g, [120, 2, 3]);
    Q['m9qp-p3'].options.forEach((o) => assert.equal(Math.abs(gap(o.text[l], solve(3, 6, -240)[0])) < 1e-9, !!o.correct, o.text[l]));
    g = n('m9qp-p4'); assert.deepEqual(g, [240, 4, 5]);
    const days = solve(1, -5, -300)[0]; assert.equal(days, 20); assert.equal(240 / (days - 5) - 240 / days, 4);
    Q['m9qp-p4'].options.forEach((o) => assert.equal(Math.abs(gap(o.text[l], days)) < 1e-9, !!o.correct, o.text[l]));
    const t = solve(5, -20, 15); assert.deepEqual(t, [3, 1]); t.forEach((x) => assert.ok(x > 0 && x < 4)); assert.deepEqual(H.numbersIn(r('m9qp-p5')), [1, 3]);
    g = n('m9qp-p6'); near(g[0] * 1.06 * 1.06, 56.18, 1e-9); assert.ok(g.includes(56.18)); assert.match(r('m9qp-p6'), /^6%/);
    const v = solve(5, -96, -80); near(v[0], 20); near(v[1], -0.8); near(48 / 24 + 48 / 16, 5); assert.equal(r('m9qp-a2'), '20 km/h');
    const a1 = r('m9qp-a1').split(l === 'vi' ? ' và ' : ' and '); assert.equal(a1[0], 'x > 4'); near(gap(a1[1], 20), 0);
    Q['m9qp-a1'].options.filter((o) => !o.correct && /^x > 4/.test(o.text[l])).forEach((o) => assert.ok(Math.abs(gap(o.text[l].split(l === 'vi' ? ' và ' : ' and ')[1], 20)) > 0.01));
    near(48 / 30 + 48 / 10, 6.4); assert.match(Q['m9qp-a3'].model[l], l === 'vi' ? /6,4 giờ.*6 giờ 24 phút/ : /6\.4 hours.*6 hours 24 minutes/);
    near(6.4 - 6, 24 / 60, 1e-9);
  });
});

test('question pictures: true proportions, no answer drawn', () => {
  const s = Q['m9qp-p1'].figure.svg, r = s.match(/class="rope" d="M(\d+),(\d+) L(\d+),(\d+)"/).slice(1).map(Number), p = s.match(/class="pole" d="M(\d+),(\d+) V(\d+)"/).slice(1).map(Number);
  near((p[1] - p[2]) / 14, 8); near((r[2] - r[0]) / 14, 15); near(Math.hypot(r[2] - r[0], r[3] - r[1]) / 14, 17);
  assert.doesNotMatch(H.svgWords(s, 'vi'), /(?<!\d)8|15/);
  assert.doesNotMatch(H.svgWords(Q['m9qp-p5'].figure.svg, 'vi'), /giây/);
  assert.doesNotMatch(H.svgWords(S.apply.figure.svg, 'vi') + S.apply.intro.vi, /x [+−>]/, 'the boat picture leaves the condition to the child');
});

/* ===== Widget ===== */
const EQ = [2, 2, 0, 1, 0], SORT = [2, 1, 3, 2, 0], NEED = { setup: 4, roots: 3 };
function find(w, role, v) { const e = w.role(role); return v === undefined ? e : e.all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); if (w.shown(b)) b.dispatch('click'); return b; }
function answer(w, i, p) { press(w, 'case', i); if (find(w, 'case', i).getAttribute('data-mark') === 'lock') return; press(w, 'pick', p); press(w, 'check'); }

test('widget: every story has one right equation, right roots and one right choice', () => {
  const m = model(), std = { garden: [1, 4, -60], cross: [1, -26, 48], fence: [2, -14, 20], seats: [2, 1, -45], sheet: [1, -11, 10] };
  const real = {
    garden: (x) => x > 0, cross: (x) => x > 0 && x < 10, fence: (x) => x > 0 && 14 - 2 * x > 0, seats: (x) => Number.isInteger(x) && x > 0, sheet: (x) => x > 8
  };
  assert.deepEqual(Array.from(m.CASES, (c) => c.eq), EQ); assert.deepEqual(Array.from(m.CASES, (c) => c.pick), SORT);
  m.CASES.forEach((c) => {
    assert.deepEqual(Array.from(c.std), std[c.id]); assert.deepEqual(Array.from(c.roots), solve(...std[c.id]), c.id);
    c.eqs.forEach((e, i) => assert.equal(c.roots.every((x) => Math.abs(gap(e.vi, x)) < 1e-9), i === c.eq, c.id + ' ' + e.vi));
    const keep = c.roots.filter(real[c.id]); assert.deepEqual(Array.from(c.keep), Array.from(keep), c.id);
    const want = keep.length === 2 ? 'Nhận cả hai' : keep.length ? 'Chỉ nhận ' + String(keep[0]) : 'Loại cả hai';
    assert.equal(c.picks[c.pick].vi, want); assert.equal(new Set(Array.from(c.picks, (p) => p.vi)).size, 4);
  });
  assert.deepEqual({ ...m.NEED }, NEED);
});

test('widget: nothing done at the start, no result before the check', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  press(w, 'check'); assert.match(w.says('vi'), /chọn một ô trước/); assert.deepEqual(w.calls, []);
  assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.says('vi'), /Chiều dài là/);
  press(w, 'pick', 1); assert.doesNotMatch(w.says('vi'), /Đúng\./); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /x \+ 4/);
  press(w, 'mode', 'roots'); assert.match(w.says('vi'), /hai nghiệm: 6 và −10/); assert.doesNotMatch(w.says('vi'), /loại −10/); assert.deepEqual(w.calls, []);
});

test('widget: doing the task texts completes each task', () => {
  const w = H.mount(), t = S.explore.tasks;
  t.forEach((x, i) => { const n = i ? NEED.roots : NEED.setup; assert.match(x.text.vi, new RegExp('ngay lần đầu ở ' + n + ' chuyện')); assert.match(x.text.en, new RegExp('first time in ' + n)); });
  answer(w, 0, EQ[0]); answer(w, 0, EQ[0]); answer(w, 1, EQ[1]); answer(w, 3, EQ[3]); assert.deepEqual(w.calls, [], 'the same story does not count twice');
  answer(w, 2, EQ[2]); assert.deepEqual(w.calls, ['try-overshoot']);
  press(w, 'mode', 'roots'); [3, 4].forEach((i) => answer(w, i, SORT[i])); assert.equal(w.calls.includes('match-target'), false);
  answer(w, 2, SORT[2]); assert.ok(w.calls.includes('match-target'));
});

test('widget: a wrong story waits for a NEW right one; a second guess does not count', () => {
  ['setup', 'roots'].forEach((mode) => {
    const K = mode === 'setup' ? EQ : SORT, w = H.mount(); press(w, 'mode', mode);
    answer(w, 0, (K[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng\..*quay lại chuyện này/); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    press(w, 'pick', K[0]); press(w, 'check'); assert.match(w.says('vi'), /kiểm tra rồi/);
    answer(w, 1, K[1]); assert.match(w.says('vi'), /đã mở lại/); for (let i = 2; i < NEED[mode]; i++) answer(w, i, K[i]); assert.deepEqual(w.calls, []);
    answer(w, 0, K[0]); assert.equal(w.calls.length, 1);
  });
});

test('widget: all wrong finishes nothing and is never stuck; no fixed place finishes a task', () => {
  ['setup', 'roots'].forEach((mode) => {
    const K = mode === 'setup' ? EQ : SORT, N = mode === 'setup' ? 3 : 4;
    let w = H.mount(); press(w, 'mode', mode);
    K.forEach((k, i) => answer(w, i, (k + 1) % N)); assert.match(w.says('vi'), /thử lại các chuyện/); assert.deepEqual(w.calls, []);
    press(w, 'pick', K[4]); press(w, 'check'); for (let i = 0; i < NEED[mode] - 1; i++) answer(w, i, K[i]); assert.equal(w.calls.length, 1, 'the last story can be tried again at once');
    for (let p = 0; p < N; p++) {
      w = H.mount(); press(w, 'mode', mode);
      for (let k = 0; k < 25; k++) answer(w, k % 5, p);
      assert.deepEqual(w.calls, [], mode + ' always ' + p);
    }
    w = H.mount(); press(w, 'mode', mode);   // every button once, in order
    for (let i = 0; i < 5; i++) for (let p = 0; p < 4; p++) answer(w, i, p);
    assert.deepEqual(w.calls, []);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));   // negative: a file that never locks
  [0, 1, 2, 3].forEach((i) => { answer(x, i, 0); answer(x, i, 1); answer(x, i, 2); }); assert.deepEqual(x.calls.length > 0, true);
});

test('widget: pictures after the check are to scale', () => {
  const open = (i) => { const w = H.mount(); press(w, 'mode', 'roots'); answer(w, i, SORT[i]); return w.svg(); };
  let b = rects(open(0), 'bed')[0]; assert.deepEqual([b.w / 18, b.h / 18], [10, 6]);
  let s = open(1), p = rects(s, 'plot')[0]; assert.deepEqual([p.w / 14, p.h / 14], [16, 10]); near(rects(s, 'bed').reduce((t, r) => t + r.w * r.h, 0) / 196, 112);
  assert.deepEqual(rects(open(2), 'bed').map((r) => [r.w / 16, r.h / 16]), [[10, 2], [4, 5]]);
  assert.equal(rects(open(3), 'seat').length, 45);
  s = open(4); b = rects(s, 'bed')[0]; assert.deepEqual([rects(s, 'card')[0].w / 15, b.w / 15, b.h / 15], [10, 7, 2]);
});

test('widget: buttons are made once and never use the app colours', () => {
  const w = H.mount(), before = w.buttons(); answer(w, 0, 0); press(w, 'mode', 'roots'); answer(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const css = require('fs').readFileSync(require('path').join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('m9-quadratic-problems-w',([\s\S]*?)\);/)[1];
  assert.doesNotMatch(css, /[;{]color|background/); assert.match(css, /min-height:46px/);
});

function states() {
  const out = [];
  ['setup', 'roots'].forEach((mode) => [0, 1, 2, 3, 4].forEach((i) => {
    const w = H.mount(), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'mode', mode); press(w, 'case', i); snap(); answer(w, i, (mode === 'setup' ? EQ : SORT)[i]); snap();
  }));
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
  assert.equal(S.hook.answer, 0);
  H.checkQuestions(lesson, { 'm9qp-chk-1': 1, 'm9qp-chk-2': 1, 'm9qp-p1': 1, 'm9qp-p2': 1, 'm9qp-p3': 0, 'm9qp-p4': 1, 'm9qp-p5': 0, 'm9qp-p6': 1, 'm9qp-a1': 1, 'm9qp-a2': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9qp-p1');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*\*/g, '').length <= 140, b.text.vi));
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60, 'reveal ' + H.wordCount(S.hook.reveal.vi));
});

test('feedback of a wrong option never states the right option', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) =>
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

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = model(), games = [['setup', Array.from(m.CASES, (c) => c.eq), 3, m.NEED.setup], ['roots', Array.from(m.CASES, (c) => c.pick), 4, m.NEED.roots]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 2, 0, 1, 2], 3) >= 4, 'negative: the old places can be beaten');
});
