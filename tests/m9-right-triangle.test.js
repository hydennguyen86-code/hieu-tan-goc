'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm9-right-triangle';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, RAD = Math.PI / 180;
const env = load({ lessons: [ID] }), M = env.KL.widgets[ID + '/tree-height'].model;

function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function round(v, d) { return Number(v.toFixed(d)); }
function eqJson(a, b) { assert.equal(JSON.stringify(a), JSON.stringify(b)); }
/** The line or polygon of a class, as points. */
function ln(svg, cls) { const m = svg.match(new RegExp('<line class="' + cls + '" ([^>]*)/>')); assert.ok(m, cls); return [[H.num(m[1], 'x1'), H.num(m[1], 'y1')], [H.num(m[1], 'x2'), H.num(m[1], 'y2')]]; }
function pg(svg, cls) { const m = svg.match(new RegExp('<polygon class="' + cls + '" points="([^"]+)"')); assert.ok(m, cls); return m[1].split(' ').map((s) => s.split(',').map(Number)); }
function len(l) { return Math.hypot(l[1][0] - l[0][0], l[1][1] - l[0][1]); }
function slope(l) { return Math.atan2(Math.abs(l[1][1] - l[0][1]), Math.abs(l[1][0] - l[0][0])) / RAD; }
/** sin, cos, tan, cot are written the same in both languages; the shared rule takes any two small letters for a word.
 *  Same width, so every distance is still measured. */
function rule91(svg, where) { return H.checkRule91Svg(svg.replace(/(>[^<]*)</g, (t) => t.replace(/\b(sin|cos|tan|cot)\b/g, (f) => f.toUpperCase())), where); }

/* ===== Kept from the first version ===== */
test('model: height and tasksDone', () => {
  assert.equal(M.height(10, 45, 1.5), 11.5); assert.equal(M.height(20, 45, 1.5), 21.5); assert.equal(M.height(12, 38, 0), 9.38);
  near(M.height(15, 60, 0) / M.height(15, 30, 0), 3, 0.01);
  assert.throws(() => M.height(0, 45, 0)); assert.throws(() => M.height(5, 90, 0));
  eqJson(M.tasksDone({}), { tried45: false, triedDist: false });
  eqJson(M.tasksDone({ saw45: true, changedDist: true }), { tried45: true, triedDist: true });
});
test('version, schema, hook figure differs from the chain, connect has a figure', () => {
  assert.equal(lesson.version, 2);
  const all = load({ lessons: true }).KL;
  eqJson(all.validate.lesson(all.lessons[ID]), []);
  S.why.blocks[0].items.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg));
  assert.equal(Q['m9rt-p6'].kind, 'connect'); assert.ok(Q['m9rt-p6'].figure.svg);
});

/* ===== Answers, worked out again from the numbers in the prompt ===== */
test('answers', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    let g = H.numbersIn(S.hook.scenario[l]); assert.deepEqual(g, [90, 30]);
    assert.deepEqual(S.hook.options.map((o) => H.numbersIn(o.text[l])[0]), [90 * 30 / 90, round(90 * Math.sin(30 * RAD), 0), round(90 * Math.cos(30 * RAD), 0)]);
    g = n('m9rt-p2'); assert.deepEqual(g, [6, 30]); assert.equal(H.right(Q['m9rt-p2'], l), '6√3 m'); near(2 * 6 * Math.cos(30 * RAD), 6 * Math.sqrt(3), 1e-9);
    g = n('m9rt-p3'); assert.deepEqual(g, [8, 40, 40, 0.6428, 40, 0.766, 40, 0.8391]);
    [Math.sin, Math.cos, Math.tan].forEach((f, i) => assert.equal(round(f(40 * RAD), 4), g[3 + 2 * i]));
    assert.deepEqual(opt('m9rt-p3'), [8 / 0.766, 8 * 0.766, 8 * 0.8391, 8 / 0.6428].map((v) => round(v, 1)));
    near(8 / Math.cos(40 * RAD), 10.4, 0.05);
    g = n('m9rt-p4'); assert.deepEqual(g, [20, 52, 20, 52, 19.7]);
    assert.equal(round(20 * Math.sin(52), 1), 19.7, 'radians'); assert.equal(round(20 * Math.sin(52 * RAD), 1), 15.8); assert.equal(round(20 * Math.sin(60 * RAD), 1), 17.3);
    assert.match(Q['m9rt-p4'].explain[l], l === 'vi' ? /17,3.*15,8/ : /17\.3.*15\.8/);
    g = n('m9rt-p5'); assert.deepEqual(g, [60, 30]); near(Math.tan(60 * RAD) / Math.tan(30 * RAD), opt('m9rt-p5')[1], 1e-9);
    g = n('m9rt-a1'); assert.deepEqual(g, [12, 38, 38, 0.6157, 38, 0.788, 38, 0.7813]);
    [Math.sin, Math.cos, Math.tan].forEach((f, i) => assert.equal(round(f(38 * RAD), 4), g[3 + 2 * i]));
    assert.deepEqual(opt('m9rt-a1'), [12 * 0.7813, 12 * 0.6157, 12 * 0.788, 12 / 0.7813].map((v) => round(v, 1)));
    assert.equal(round(12 * Math.tan(38 * RAD), 1), 9.4);
    g = n('m9rt-a2'); assert.deepEqual(g, [20, 300, 105, 20, 0.342]);
    assert.deepEqual(opt('m9rt-a2'), [300 * Math.sin(20 * RAD), 300 * Math.cos(20 * RAD), 300 * Math.tan(20 * RAD), 300 * 20 / 90].map(Math.round)); assert.ok(103 < 105 && 109 > 105);
    g = n('m9rt-a3'); assert.deepEqual(g, [30, 1.5, 35, 30, 35, 17.2, 35, 0.7002]);
    assert.equal(round(30 * Math.sin(35 * RAD), 1), 17.2); assert.equal(round(30 * Math.tan(35 * RAD) + 1.5, 1), 22.5); assert.match(Q['m9rt-a3'].model[l], /22[.,]5/);
  });
  /* p1: a ratio is no length; the other two messages fix the size */
  assert.equal(round(Math.cos(35 * RAD), 2), 0.82); assert.equal(Math.sqrt(10 * 10 - 6 * 6), 8);
  /* p6: one side only in the right option; both others give two sides */
  assert.equal(round(5 * Math.sin(65 * RAD), 1), 4.5); near(Math.sqrt(25 - 1.4 * 1.4), 4.8, 1e-9);
});
test('w1: the formula holds for a real triangle, the others do not', () => {
  const MP = 5, MN = 12, NP = 13, P = Math.atan2(MN, MP);
  near(NP * Math.cos(P), MP, 1e-9); [NP * Math.sin(P), MN * Math.tan(P), NP * Math.tan(P)].forEach((v) => assert.ok(Math.abs(v - MP) > 1));
});

/* ===== Figures: one scale, exact angles ===== */
test('figures are drawn to measure', () => {
  let s = S.hook.figure.svg; near(slope(ln(s, 'string')), 30, 0.05); near(len(ln(s, 'high')) / len(ln(s, 'string')), 0.5, 0.001);
  s = Q['m9rt-a1'].figure.svg; near(slope(ln(s, 'ray')), 38, 0.05); near(len(ln(s, 'pole')) / len(ln(s, 'shadow')) * 12, 9.38, 0.01);
  s = Q['m9rt-a2'].figure.svg; near(slope(ln(s, 'path')), 20, 0.05); near(len(ln(s, 'path')), 300, 0.02); near(len(ln(s, 'depth')), 102.6, 0.02);
  s = Q['m9rt-a3'].figure.svg; near(slope(ln(s, 'sight')), 35, 0.05); near(len(ln(s, 'eye')) / 8, 30, 0.01); near(H.num(s.match(/<rect class="tower" ([^>]*)/)[1], 'height') / 8, 22.5, 0.01);
  s = S.apply.figure.svg; near(slope(ln(s, 'sight')), 45, 1e-9); const f = pg(s, 'fold'); near(slope([f[0], f[2]]), 45, 1e-9);
  s = Q['m9rt-p2'].figure.svg; const r = pg(s, 'roof'); near(slope([r[0], r[2]]), 30, 0.05); near(len([r[0], r[2]]) / 28, 6, 0.01); near(len([r[1], r[2]]) / 28, 6, 0.01);
  s = Q['m9rt-p6'].figure.svg;
  const lad = Array.from(s.matchAll(/<line class="ladder" ([^>]*)\/>/g), (m) => [[H.num(m[1], 'x1'), H.num(m[1], 'y1')], [H.num(m[1], 'x2'), H.num(m[1], 'y2')]]);
  assert.equal(lad.length, 2); lad.forEach((l) => near(len(l) / 23, 5, 0.01)); near(slope(lad[0]), 65, 0.05); near(Math.abs(lad[1][0][0] - lad[1][1][0]) / 23, 1.4, 0.01);
  const d = s.match(/<rect class="door" ([^>]*)/)[1]; near(H.num(d, 'height') / H.num(d, 'width'), 2.1 / 0.9, 0.01);
  S.why.blocks[0].items.slice(0, 5).forEach((it) => { const p = pg(it.svg, 'abc'); assert.equal(p[0][1], p[1][1]); assert.equal(p[0][0], p[2][0]); });
  const m = pg(Q['m9rt-w1'].figure.svg, 'mnp'); assert.equal(m[0][0], m[2][0], 'MP is upright');
});
test('chain: the bold sides are the ones of the formula', () => {
  const want = [['a', 'b'], ['a', 'c'], ['a', 'b'], ['b', 'c'], ['a', 'b']];
  want.forEach((w, i) => assert.deepEqual(Array.from(S.why.blocks[0].items[i].svg.matchAll(/class="side-(\w)"/g), (m) => m[1]).sort(), w));
});

/* ===== Widget ===== */
const EASY_OK = ['9,5', '11', '12', '7.5'], PICK_OK = [0, 2, 2, 1, 1, 0];
function but(w, role, v) { const e = w.role(role); return v === undefined ? e : e.all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = but(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function easy(w, i, v) { press(w, 'easy-case', i); if (but(w, 'easy-case', i).getAttribute('data-mark') === 'lock') return; w.role('easy-input').value = String(v); press(w, 'easy-check'); }
function pick(w, i, k) { press(w, 'pick-case', i); if (but(w, 'pick-case', i).getAttribute('data-mark') === 'lock') return; press(w, 'pick-op', k); }

test('widget data: answers follow from the numbers; exactly one calculation is right', () => {
  M.EASY.forEach((c, i) => {
    near(M.easyAnswer(c), Number(EASY_OK[i].replace(',', '.')), 1e-9);
    if (c.find === 'h') assert.equal(M.height(c.d, 45, c.eye), M.easyAnswer(c)); else near(c.d + c.eye, 13.5, 1e-9);
  });
  eqJson(M.PICK.map(M.pickAnswer), PICK_OK);
  M.PICK.forEach((c, i) => {
    const t = c.angle * RAD, L = c.have === 'hyp' ? c.len : c.have === 'opp' ? c.len / Math.sin(t) : c.len / Math.cos(t), side = { hyp: L, opp: L * Math.sin(t), adj: L * Math.cos(t) };
    c.ops.forEach((o, k) => assert.equal(Math.abs(M.value(c, o) - side[c.want]) < 1e-9, k === PICK_OK[i], c.id + ' ' + o));
  });
});
test('widget: nothing done at the start, no result before the answer', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  press(w, 'easy-check'); assert.match(w.says('vi'), /gõ một số mét/i);
  M.EASY.forEach((c, i) => { press(w, 'easy-case', i); assert.match(H.svgWords(w.svg(), 'en'), /\?/); if (c.eye) assert.doesNotMatch(H.svgWords(w.svg(), 'en'), new RegExp('(?<![\\d.])' + String(M.easyAnswer(c)).replace('.', '\\.') + ' m')); });
  press(w, 'mode', 'pick'); M.PICK.forEach((c, i) => { press(w, 'pick-case', i); assert.doesNotMatch(H.svgWords(w.svg(), 'vi') + w.says('vi'), /≈/); });
  assert.deepEqual(w.calls, []);
});
test('widget: the tasks can be done as their texts say', () => {
  const w = H.mount();
  assert.match(S.explore.tasks[0].text.vi, /đúng ngay lần đầu ở 2 hình/); assert.match(S.explore.tasks[1].text.vi, /đúng ngay lần đầu ở 4 hình/);
  easy(w, 0, '9,5'); press(w, 'easy-check'); assert.deepEqual(w.calls, [], 'one picture does not count twice');
  easy(w, 3, '7.5'); assert.deepEqual(w.calls, ['measure-45']);
  press(w, 'mode', 'pick'); [0, 1, 2].forEach((i) => pick(w, i, PICK_OK[i])); assert.equal(w.calls.length, 1); pick(w, 3, PICK_OK[3]);
  assert.deepEqual([...new Set(w.calls)].sort(), S.explore.tasks.map((t) => t.id).sort());
});
test('widget: a wrong answer shows why, then waits for a new right one', () => {
  const w = H.mount();
  easy(w, 0, 8); assert.match(w.says('vi'), /thiếu phần từ mắt xuống đất.*9,5 m/); assert.match(w.says('en'), /below your eyes.*9\.5 m/);
  w.role('easy-input').value = '9,5'; press(w, 'easy-check'); assert.match(w.says('vi'), /để sau/); assert.deepEqual(w.calls, []);
  easy(w, 1, 11); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []); easy(w, 0, '9.5'); assert.deepEqual(w.calls, ['measure-45']);
  press(w, 'mode', 'pick'); pick(w, 0, 1); assert.match(w.says('vi'), /cos nối cạnh kề với cạnh huyền.*21,1 m/); press(w, 'pick-op', 0); assert.match(w.says('vi'), /để sau/);
  [1, 2, 3].forEach((i) => pick(w, i, PICK_OK[i])); assert.equal(w.calls.length, 1, 'the second try did not count'); pick(w, 0, 0); assert.ok(w.calls.includes('change-dist'));
});
test('widget: all wrong completes nothing and is never stuck', () => {
  let w = H.mount(); [0, 1, 2, 3].forEach((i) => easy(w, i, 99)); assert.match(w.says('vi'), /mở lại/); assert.deepEqual(w.calls, []);
  easy(w, 0, 9.5); easy(w, 1, 11); assert.deepEqual(w.calls, ['measure-45']);
  w = H.mount(); press(w, 'mode', 'pick'); PICK_OK.forEach((k, i) => pick(w, i, (k + 1) % 3)); assert.match(w.says('vi'), /mở lại/); assert.deepEqual(w.calls, []);
  PICK_OK.forEach((k, i) => pick(w, i, k)); assert.ok(w.calls.includes('change-dist'));
});
test('widget: one fixed place, one fixed number, or every button once does not finish a task', () => {
  [0, 1, 2].forEach((p) => { const w = H.mount(); press(w, 'mode', 'pick'); for (let k = 0; k < 24; k++) pick(w, k % 6, p); assert.deepEqual(w.calls, [], 'always ' + p); });
  for (let v = 1; v <= 20; v += 0.5) { const w = H.mount(); for (let k = 0; k < 8; k++) easy(w, k % 4, v); assert.deepEqual(w.calls, [], 'always ' + v); }
  const w = H.mount(); w.buttons().forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  press(w, 'mode', 'pick'); w.buttons().forEach((b) => { if (w.shown(b)) b.dispatch('click'); }); assert.deepEqual(w.calls, []);
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); easy(x, 0, 1); x.role('easy-input').value = '9.5'; press(x, 'easy-check'); easy(x, 1, 11); assert.deepEqual(x.calls, ['measure-45'], 'the lock is what stops a second try');
});
test('widget: controls are made once, Enter checks, buttons are 46 px high', () => {
  const w = H.mount(), before = w.buttons(); easy(w, 0, 3); press(w, 'mode', 'pick'); pick(w, 1, 1);
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  const y = H.mount(); y.role('easy-input').value = '9,5'; y.role('easy-input').ls.keydown.forEach((f) => f({ key: 'Enter' })); assert.match(y.says('vi'), /Đúng\./);
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), /min-height:46px/);
});
test('widget pictures: one scale for both axes, exact angles', () => {
  const w = H.mount();
  M.EASY.forEach((c, i) => { press(w, 'easy-case', i); const l = ln(w.svg(), 'sight'); near(slope(l), 45, 0.01); near(Math.abs(l[1][0] - l[0][0]) / 15, c.d, 0.01); if (c.eye) near((216 - l[0][1]) / 15, c.eye, 0.01); });
  press(w, 'mode', 'pick');
  M.PICK.forEach((c, i) => {
    press(w, 'pick-case', i); const p = pg(w.svg(), 'tri'), L = { hyp: len([p[0], p[2]]), adj: len([p[0], p[1]]), opp: len([p[1], p[2]]) };
    near(slope([p[0], p[2]]), c.angle, 0.05, c.id); near(L[c.have] / c.scale, c.len, 0.01); near(L[c.want] / c.scale, M.value(c, c.ops[PICK_OK[i]]), 0.01);
  });
});
function states() {
  const out = []; let w;
  function snap() { out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); }
  M.EASY.forEach((c, i) => [EASY_OK[i], c.d, 99].forEach((v) => { w = H.mount(); press(w, 'easy-case', i); snap(); easy(w, i, v); snap(); }));
  M.PICK.forEach((c, i) => [0, 1, 2].forEach((k) => { w = H.mount(); press(w, 'mode', 'pick'); press(w, 'pick-case', i); snap(); pick(w, i, k); snap(); }));
  return out;
}

/* ===== Labels and words ===== */
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  const bad = [];
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { rule91(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('wording: limits, places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'm9rt-w1': 0, 'm9rt-p1': 0, 'm9rt-p2': 0, 'm9rt-p3': 0, 'm9rt-p4': 0, 'm9rt-p5': 1, 'm9rt-p6': 0, 'm9rt-a1': 0, 'm9rt-a2': 0 });
  assert.equal(S.hook.answer, 1);
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9rt-p3', SKIP);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ': ' + b.text.vi));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2); assert.ok(S.why.blocks.some((b) => b.kind === 'warning' && /Mặt Trời/.test(b.text.vi)));
  ['vi', 'en'].forEach((l) => {
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    assert.doesNotMatch(S.hook.scenario[l] + S.hook.prompt[l] + S.hook.figure.alt[l] + S.explore.intro[l] + lesson.summary[l], /45|1\/2/, 'the hook does not give its answer');
  });
});
/* 60° and 30° (p5) are special angles named in other questions with other quantities */
function SKIP(scene, id) { return id === 'm9rt-p5' && /^m9rt-p[24]$/.test(scene); }
test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => { if (!o.correct) ['vi', 'en'].forEach((l) => {
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + l + ': ' + o.feedback[l]); assert.doesNotMatch(o.feedback[l], /=/, id);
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
  const games = [['pick', Array.from(M.PICK, M.pickAnswer), 3, M.NEED.pick]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 2, 1, 0], 3) >= 4, 'negative: the old places can be beaten');
});
