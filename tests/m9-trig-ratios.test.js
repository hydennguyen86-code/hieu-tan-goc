'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm9-trig-ratios';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, RAD = Math.PI / 180;
const env = load({ lessons: [ID] }), M = env.KL.widgets[ID + '/scale-triangle'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((b) => b.items);

function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }
function ln(svg, cls) { const m = svg.match(new RegExp('<line class="' + cls + '" ([^>]*)/>')); assert.ok(m, cls); return [[H.num(m[1], 'x1'), H.num(m[1], 'y1')], [H.num(m[1], 'x2'), H.num(m[1], 'y2')]]; }
function pg(svg, cls) { const m = svg.match(new RegExp('<polygon class="' + cls + '" points="([^"]+)"')); assert.ok(m, cls); return m[1].split(' ').map((s) => s.split(',').map(Number)); }
function len(l) { return Math.hypot(l[1][0] - l[0][0], l[1][1] - l[0][1]); }
function slope(l) { return Math.atan2(Math.abs(l[1][1] - l[0][1]), Math.abs(l[1][0] - l[0][0])) / RAD; }
/** Angle at p between the rays to a and b, measured on the drawing. */
function angleAt(p, a, b) { const t = Math.abs(Math.atan2(a[1] - p[1], a[0] - p[0]) - Math.atan2(b[1] - p[1], b[0] - p[0])) / RAD; return Math.min(t, 360 - t); }
/** sin, cos, tan, cot are written the same in both languages; the shared rule takes any two small letters for a word.
 *  Same width, so every distance is still measured. */
function rule91(svg, where) { return H.checkRule91Svg(svg.replace(/(>[^<]*)</g, (t) => t.replace(/\b(sin|cos|tan|cot)\b/g, (f) => f.toUpperCase())), where); }
/** "5/4", "√3/2", "1 + √3/4", "2" as a number. */
function value(s) { return s.split(' + ').reduce((sum, t) => sum + t.split('/').map((k) => (k[0] === '√' ? Math.sqrt(Number(k.slice(1))) : Number(k))).reduce((a, b) => a / b), 0); }

/* ===== Kept from the first version ===== */
test('model: ratios of the special angles, triangle corners, tasksDone', () => {
  const a = M.ratios(30), b = M.ratios(45), c = M.ratios(60);
  assert.equal(a.sin, 0.5); near(a.cos, Math.sqrt(3) / 2, 2e-4); near(a.tan, Math.sqrt(3) / 3, 2e-4); near(a.cot, Math.sqrt(3), 2e-4);
  assert.equal(b.tan, 1); assert.equal(b.cot, 1); near(b.sin, Math.SQRT1_2, 2e-4); assert.equal(c.cos, 0.5); assert.equal(c.sin, a.cos);
  assert.throws(() => M.ratios(0)); assert.throws(() => M.ratios(90));
  [0.6, 1.3].forEach((k) => { const t = M.triangleCoords(30, k); near(t.opp / t.hyp, 0.5, 1e-3); });
  eqJson(M.tasksDone({}), { scaled: false, changedAngle: false }); eqJson(M.tasksDone({ changedScale: true, changedAngle: true }), { scaled: true, changedAngle: true });
});
test('version, schema, hook figure differs from the chain, connect has a figure', () => {
  assert.equal(lesson.version, 2);
  const all = load({ lessons: true }).KL;
  eqJson(all.validate.lesson(all.lessons[ID]), []);
  items.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg));
  assert.equal(Q['m9tr-p6'].kind, 'connect'); assert.ok(Q['m9tr-p6'].figure.svg);
});

/* ===== Answers, worked out again from the numbers in the prompt ===== */
test('answers', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), opts = (id) => Q[id].options.map((o) => o.text[l]);
    assert.deepEqual(H.numbersIn(S.hook.scenario[l]), [10, 100, 10]);
    const hook = Math.atan2(10, 100) / RAD; near(hook, 5.71, 0.005); near((hook % 1) * 60, 43, 0.5); assert.deepEqual(S.hook.options.map((o) => H.numbersIn(o.text[l])[0]), [10, Math.round(hook), 20]);
    assert.deepEqual(opts('m9tr-w1').map(value), [8 / 17, 15 / 17, 8 / 15, 17 / 8]); assert.equal(Math.hypot(8, 15), 17);
    assert.deepEqual(n('m9tr-p2'), [7, 24]); assert.equal(Math.hypot(7, 24), 25); assert.deepEqual(opts('m9tr-p2').map(value), [7 / 25, 24 / 25, 7 / 24, 7 / (7 + 24)]);
    assert.deepEqual(n('m9tr-p3'), [30, 60, 45]);
    const s = Math.sin(30 * RAD), c = Math.cos(60 * RAD), t = Math.tan(45 * RAD);
    [s * c + t, s + c + t, s * Math.sqrt(3) / 2 + t, s * c + 0.5].forEach((v, i) => near(value(opts('m9tr-p3')[i]), v, 1e-9, 'p3 option ' + i));
    assert.deepEqual(n('m9tr-p4'), [12, 15]); assert.equal(Math.hypot(9, 12), 15); assert.match(Q['m9tr-p4'].explain[l], /12\/9 = 4\/3/);
    assert.deepEqual(n('m9tr-p5'), [20, 70]); assert.ok(Math.sin(70 * RAD) > Math.sin(20 * RAD) && Math.cos(70 * RAD) < Math.cos(20 * RAD));
    assert.deepEqual(n('m9tr-a3'), [17, 28]); near(Math.atan(17 / 28) / RAD, 31, 0.5); near(17 / 28, 0.607, 5e-4); assert.match(Q['m9tr-a3'].model[l], /0[.,]607.*31°/);
  });
});
test('p1: only one key press gives sin 28°', () => {
  const want = Math.sin(28 * RAD), got = [Math.cos(62 * RAD), Math.cos(28 * RAD), Math.tan(62 * RAD), 1 / Math.cos(28 * RAD)];
  got.forEach((v, i) => assert.equal(Math.abs(v - want) < 1e-9, i === 0));
});
test('a1: the ramp limit is 1/12 (QCVN 10:2024/BXD, 2.2.3); 1:10 never passes', () => {
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(H.numbersIn(Q['m9tr-a1'].prompt[l]), [1, 12, 0.3, 3]);
    assert.deepEqual(H.numbersIn(Q['m9tr-a1'].options[0].text[l]), [0.6]);
  });
  assert.ok(0.3 / 3 > 1 / 12); near(0.3 * 12 - 3, 0.6, 1e-9); near(Math.atan(1 / 12) / RAD, 4.8, 0.05); assert.equal(12 - 10, H.numbersIn(Q['m9tr-a1'].options[2].text.vi)[0]);
  const text = JSON.stringify(lesson); assert.doesNotMatch(text, /5°43′ < 6|đạt quy chuẩn|meets the safety|< 6°/);
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), /QCVN 10:2024\/BXD[\s\S]*clause 2\.2\.3/);
});
test('a2: exactly one slide makes 30°, and one cannot exist', () => {
  ['vi', 'en'].forEach((l) => {
    const r = Q['m9tr-a2'].options.map((o) => H.numbersIn(o.text[l])).map((v) => v[0] / v[1]);
    assert.deepEqual(r.map((v) => Math.abs(v - Math.sin(30 * RAD)) < 1e-9), [false, false, true, false]); assert.ok(r[3] > 1);
  });
  near(2 / 3, 0.67, 5e-3); near(Math.sin(45 * RAD), 0.71, 5e-3); near(Math.sin(60 * RAD), 0.87, 5e-3);
});

/* ===== Figures: one scale, exact angles ===== */
test('figures are drawn to measure', () => {
  let s = S.hook.figure.svg, p; near(Math.tan(slope(ln(s, 'road')) * RAD), 0.1, 1e-3); assert.equal(slope(ln(s, 'flat')), 0);
  s = items[1].svg; [['big', 4, 10], ['small', 2, 5]].forEach(([k, up, run]) => { p = pg(s, k); near(len([p[1], p[2]]) / 28, up, 1e-6); near(len([p[0], p[1]]) / 28, run, 1e-6); });
  p = pg(items[4].svg, 'half45'); near(angleAt(p[0], p[1], p[2]), 45, 1e-6); near(len([p[0], p[2]]) / len([p[0], p[1]]), Math.SQRT2, 1e-3);
  p = pg(items[5].svg, 'half60'); near(angleAt(p[0], p[1], p[2]), 60, 0.05); near(angleAt(p[2], p[0], p[1]), 30, 0.05); near(len([p[0], p[2]]) / len([p[0], p[1]]), 2, 1e-3);
  p = pg(Q['m9tr-w1'].figure.svg, 'hkl'); near(angleAt(p[0], p[1], p[2]), 90, 0.05); [[p[0], p[2], 8], [p[0], p[1], 15], [p[1], p[2], 17]].forEach((v) => near(len(v) / 16, v[2], 0.01));
  p = pg(Q['m9tr-p4'].figure.svg, 'abc'); [[p[0], p[1], 12], [p[1], p[2], 9], [p[0], p[2], 15]].forEach((v) => near(len(v) / 11, v[2], 0.01)); near(angleAt(p[1], p[0], p[2]), 90, 1e-6);
  near(slope(ln(Q['m9tr-p5'].figure.svg, 'arm')), 20, 0.05);
  near(Math.tan(slope(ln(Q['m9tr-p6'].figure.svg, 'graph')) * RAD), 0.5, 1e-6); near(len(ln(Q['m9tr-p6'].figure.svg, 'drop')) / 42, 3, 1e-6);
  p = pg(Q['m9tr-a1'].figure.svg, 'ramp'); near(len([p[0], p[1]]) / 86, 3, 1e-6); near(len([p[1], p[2]]) / 86, 0.3, 1e-3);
  s = Q['m9tr-a2'].figure.svg; near(slope(ln(s, 'slide')), 30, 0.05); near(len(ln(s, 'post')) / len(ln(s, 'slide')), 0.5, 1e-3);
  near(slope(ln(Q['m9tr-a3'].figure.svg, 'nose')), Math.atan(17 / 28) / RAD, 0.05);
  const stairs = pg(Q['m9tr-a3'].figure.svg, 'stairs'); near(len([stairs[0], stairs[1]]) / len([stairs[1], stairs[2]]), 17 / 28, 1e-3);
});
test('chain: each ratio has its own two sides in bold; the table holds the right values', () => {
  const all = [items[2].svg, items[3].svg].join(''), four = S.summary.figure.svg;
  [all, four].forEach((s) => assert.deepEqual(Array.from(s.matchAll(/class="(sin|cos|tan|cot)-(\w+)"/g), (m) => m[1] + ' ' + m[2]), ['sin opp', 'sin hyp', 'cos adj', 'cos hyp', 'tan opp', 'tan adj', 'cot adj', 'cot opp']));
  const cells = H.svgWords(S.summary.keyPoints[1].svg, 'vi').split(' · '); assert.equal(cells.length, 20);
  ['sin', 'cos', 'tan', 'cot'].forEach((f, r) => [30, 45, 60].forEach((d, c) => near(value(cells[4 * (r + 1) + c + 1]), M.ratios(d)[f], 1e-4, f + d)));
});
test('review cards show the triangle of their own angle', () => {
  const card = (id) => S.review.cards.find((c) => c.id === id); assert.equal(card('r-45').figure.svg, items[4].svg); assert.equal(card('r-30').figure.svg, items[5].svg);
});

/* ===== Widget ===== */
const SIZE_OK = [1, 2, 2, 0, 0, 1], ANGLE_OK = [0, 1, 1, 2, 2, 0], KINDS = [['size', SIZE_OK, 'scale-same'], ['angle', ANGLE_OK, 'pick-angle']];
function but(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = but(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, kind, i, k) { press(w, kind + '-case', i); if (but(w, kind + '-case', i).getAttribute('data-mark') === 'lock') return; press(w, kind + '-pick', k); }
function open(kind) { const w = H.mount(); press(w, 'mode', kind); return w; }

test('widget data: answers follow from the numbers', () => {
  M.STRETCH.forEach((c, i) => {
    const o = [3, 3 * c.mo], a = [4, 4 * c.ma], f = { 'opp/hyp': (k) => o[k] / Math.hypot(o[k], a[k]), 'opp/adj': (k) => o[k] / a[k], hyp: (k) => Math.hypot(o[k], a[k]), angle: (k) => Math.atan2(o[k], a[k]) / RAD }[c.ask], r = f(1) / f(0);
    const word = Math.abs(r - 1) < 1e-9 ? 'Giữ nguyên' : Math.abs(r - 2) < 1e-9 ? 'Gấp 2' : Math.abs(r - 0.5) < 1e-9 ? 'Còn một nửa' : 'Lớn hơn, chưa tới gấp 2';
    if (word.startsWith('Lớn')) assert.ok(r > 1 && r < 2);
    assert.equal(c.answer, SIZE_OK[i]); assert.equal(c.options[c.answer].vi, word, c.id);
  });
  near(Math.atan2(3, 4) / RAD, 37, 0.5); near(Math.atan2(6, 4) / RAD, 56, 0.5);
  M.ANGLES.forEach((c, i) => {
    const L = M.sidesOf(c); assert.equal(c.options[ANGLE_OK[i]], c.angle); assert.deepEqual([...c.options].sort(), [30, 45, 60]);
    Object.keys(c.show).forEach((k) => near(Number(c.show[k].replace('≈ ', '').replace(',', '.')), L[k], c.show[k].includes('≈') ? 0.05 : 1e-9, c.id));
    assert.equal(Object.keys(c.show).length, 2);
  });
});
test('widget: nothing done at the start, no result before the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  M.STRETCH.forEach((c, i) => { press(w, 'size-case', i); assert.doesNotMatch(w.svg(), /class="old"/); assert.ok(!w.says('vi').includes(c.why.vi)); assert.match(H.svgWords(w.svg(), 'vi'), /4 · 3 · 5/); });
  press(w, 'mode', 'angle'); M.ANGLES.forEach((c, i) => { press(w, 'angle-case', i); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /°/); });
  assert.deepEqual(w.calls, []);
});
test('widget: the tasks can be done as their texts say', () => {
  S.explore.tasks.forEach((t) => assert.match(t.text.vi, /đúng ngay lần đầu ở 4 câu khác nhau/));
  const w = H.mount();
  KINDS.forEach(([kind, ok, task]) => {
    press(w, 'mode', kind); [0, 1, 2].forEach((i) => play(w, kind, i, ok[i])); play(w, kind, 2, ok[2]); assert.ok(!w.calls.includes(task), 'one question does not count twice');
    play(w, kind, 3, ok[3]); assert.ok(w.calls.includes(task));
  });
});
test('widget: a wrong guess shows why and is locked until a new right one', () => {
  KINDS.forEach(([kind, ok, task]) => {
    const w = open(kind); play(w, kind, 0, (ok[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng\./); assert.match(w.says('en'), /Not yet\./);
    press(w, kind + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(but(w, kind + '-case', 0).getAttribute('data-mark'), 'lock');
    [1, 2, 3].forEach((i) => play(w, kind, i, ok[i])); assert.deepEqual(w.calls, [], 'the second guess did not count');
    play(w, kind, 0, ok[0]); assert.deepEqual(w.calls, [task]);
  });
});
test('widget: all wrong completes nothing and is never stuck', () => {
  KINDS.forEach(([kind, ok, task]) => {
    const w = open(kind); ok.forEach((k, i) => play(w, kind, i, (k + 1) % 3)); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []);
    ok.forEach((k, i) => play(w, kind, i, k)); assert.ok(w.calls.includes(task));
  });
});
test('widget: one fixed place, or every button once, does not finish a task', () => {
  KINDS.forEach(([kind]) => {
    [0, 1, 2].forEach((p) => { const w = open(kind); for (let k = 0; k < 24; k++) play(w, kind, k % 6, p); assert.deepEqual(w.calls, [], kind + ' always ' + p); });
    const w = open(kind); w.buttons().forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  });
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); play(x, 'size', 0, 0); press(x, 'size-pick', 1); [1, 2, 3].forEach((i) => play(x, 'size', i, SIZE_OK[i]));
  assert.deepEqual(x.calls, ['scale-same'], 'the lock is what stops a second try');
});
test('widget: controls are made once and are 46 px high', () => {
  const w = H.mount(), before = w.buttons(); play(w, 'size', 0, 0); press(w, 'mode', 'angle'); play(w, 'angle', 1, 0);
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /min-height:46px/);
});
test('widget pictures: one scale for both axes, exact angles', () => {
  M.STRETCH.forEach((c, i) => {
    const w = H.mount(); play(w, 'size', i, c.answer); const p = pg(w.svg(), 'tri'), o = pg(w.svg(), 'old');
    near(len([p[0], p[1]]) / 27, 4 * c.ma, 0.01); near(len([p[1], p[2]]) / 27, 3 * c.mo, 0.01); near(len([o[0], o[1]]) / 27, 4, 0.01); near(len([o[1], o[2]]) / 27, 3, 0.01);
  });
  const w = open('angle'); M.ANGLES.forEach((c, i) => { press(w, 'angle-case', i); const p = pg(w.svg(), 'tri'); near(angleAt(p[0], p[1], p[2]), c.angle, 0.05, c.id); near(len([p[0], p[2]]) / len([p[0], p[1]]), 1 / Math.cos(c.angle * RAD), 0.001); });
});
function states() {
  const out = [];
  KINDS.forEach(([kind]) => [0, 1, 2, 3, 4, 5].forEach((i) => [null, 0, 1, 2].forEach((k) => {
    const w = open(kind); if (k === null) press(w, kind + '-case', i); else play(w, kind, i, k);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}

/* ===== Labels and words ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 22);
  const bad = [];
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { rule91(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('wording: limits, places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9tr-w1': 0, 'm9tr-p1': 0, 'm9tr-p2': 0, 'm9tr-p3': 0, 'm9tr-p4': 0, 'm9tr-p5': 0, 'm9tr-p6': 0, 'm9tr-a1': 0, 'm9tr-a2': 2 });
  assert.equal(S.hook.answer, 1);
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9tr-p2', SKIP);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ': ' + b.text.vi));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    assert.doesNotMatch(S.hook.scenario[l] + S.hook.prompt[l] + S.hook.figure.alt[l] + H.svgWords(S.hook.figure.svg, l) + lesson.summary[l], /5[.,]7|6°/, 'the hook does not give its answer'); });
});
/* 30°, 45°, 60° are the angles whose values the lesson teaches; p3 asks to combine them */
function SKIP(scene, id) { return id === 'm9tr-p3'; }
test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => { if (!o.correct) ['vi', 'en'].forEach((l) => {
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + l + ': ' + o.feedback[l]);
  }); }));
});
test('both languages everywhere: decimal comma in VI, point in EN, no Vietnamese letters in EN', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object' || /videos/.test(at)) return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at); assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\d\.\d|×|SGK/, at); assert.doesNotMatch(o.en, /\d,\d|×/, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = [['size', Array.from(M.STRETCH, (c) => c.answer), 3, M.NEED], ['angle', Array.from(M.ANGLES, (c) => c.options.indexOf(c.angle)), 3, M.NEED]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 2, 0, 2, 0, 1], 3) >= 4, 'negative: the old places can be beaten');
});
