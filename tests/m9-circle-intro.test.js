'use strict';
/* m9-circle-intro v2: answers worked out again, figures measured, widget played with real button presses. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-circle-intro';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const M = load({ lessons: [ID] }).KL.widgets['m9-circle-intro/point-pos'].model;
const json = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const CHAIN = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const rad = (d) => d * Math.PI / 180;

/* ===== Checks kept from the first version ===== */
test('model: position, dist, tasksDone', () => {
  assert.equal(M.position(3, 5), 'in'); assert.equal(M.position(5, 5), 'on'); assert.equal(M.position(6, 5), 'out');
  assert.equal(M.position(M.dist(3, 4), 5), 'on'); assert.equal(M.position(M.dist(8, 9), 12), 'out');
  assert.throws(() => M.position(3, 0)); assert.throws(() => M.position(-1, 5));
  assert.deepEqual(json(M.tasksDone({ seen: ['in'] })), { hitOn: false, hitOut: false });
  assert.deepEqual(json(M.tasksDone({ seen: ['in', 'on', 'out'] })), { hitOn: true, hitOut: true });
});

test('valid lesson, version 2, hook figure differs from the chain, connect question has a figure', () => {
  const { KL } = load({ lessons: [ID] });
  assert.deepEqual(json(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2);
  CHAIN.forEach((it) => assert.notEqual(S.hook.figure.svg, it.svg));
  assert.equal(Q['m9ci-p6'].kind, 'connect'); assert.ok(Q['m9ci-p6'].figure.svg);
});

/* ===== Answers ===== */
test('every number is worked out again from its prompt', () => {
  assert.equal(S.hook.answer, 1); assert.match(S.hook.options[1].text.vi, /^2 nếp/);
  assert.match(CHAIN[3].text.vi, /M\(4; 2\).*\(O; 4\).*20.*16.*ngoài/); assert.equal(M.position(M.dist(4, 2), 4), 'out');
  ['vi', 'en'].forEach((l) => {
    const g = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.numbersIn(H.right(Q[id], l));
    let v = g('m9ci-w1'); assert.deepEqual(v, [6, 3, 5]); assert.equal(M.position(M.dist(-v[1], v[2]), v[0]), 'in');
    assert.match(H.right(Q['m9ci-w1'], l), /^(Nằm trong|Inside)/);
    v = g('m9ci-p2'); assert.deepEqual(v, [8.4, 9.7]);
    const whole = Array.from({ length: 40 }, (_, i) => i + 1).filter((R) => M.position(v[0], R) === 'in' && M.position(v[1], R) === 'out');
    assert.deepEqual(whole, r('m9ci-p2'));
    v = g('m9ci-p3'); assert.deepEqual(v, [11]); assert.deepEqual(r('m9ci-p3'), [2 * v[0], v[0]]);
    v = g('m9ci-p5'); assert.deepEqual(v, [8, 13, 6, 13]); assert.ok(v[1] <= 2 * v[0] && v[3] > 2 * v[2]);
    v = g('m9ci-p6'); assert.deepEqual(v, [35]); assert.deepEqual(r('m9ci-p6'), [180 - 2 * v[0]]);
    v = g('m9ci-a1'); assert.deepEqual(v, [12]);
    assert.deepEqual(Q['m9ci-a1'].options.map((o) => { const d = H.numbersIn(o.text[l]); return M.position(M.dist(d[0], d[1]), v[0]); }), ['in', 'out', 'out'], 'only one desk is in the zone');
    assert.ok([145, 130, 146, 144].every((x) => H.numbersIn(Q['m9ci-a1'].explain[l]).includes(x)));
  });
  /* a2: from a fixed rim point the longest chord is the diameter, and its midpoint is the centre */
  const chords = Array.from({ length: 179 }, (_, i) => 2 * Math.cos(rad(i - 89))); assert.equal(chords.indexOf(Math.max(...chords)), 89);
  assert.equal(Q['m9ci-a3'].points.length, 3);
});

/* ===== Figures, measured ===== */
function line(svg, cls) {
  const m = svg.match(new RegExp('<line class="' + cls + '"[^>]*>')); assert.ok(m, cls);
  return ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(m[0], k));
}
const len = (v) => Math.hypot(v[2] - v[0], v[3] - v[1]);
const circle = (svg, cls) => { const m = svg.match(new RegExp('<circle class="' + cls + '"[^>]*>')); assert.ok(m, cls); return [H.num(m[0], 'cx'), H.num(m[0], 'cy'), H.num(m[0], 'r')]; };
const ring = (svg) => circle(svg, 'ring');
const angle = (a, b) => Math.acos(Math.max(-1, Math.min(1, ((a[2] - a[0]) * (b[2] - b[0]) + (a[3] - a[1]) * (b[3] - b[1])) / len(a) / len(b)))) * 180 / Math.PI;
/** Distance from the point p to the endless line v. */
const off = (p, v) => Math.abs((v[2] - v[0]) * (v[1] - p[1]) - (v[0] - p[0]) * (v[3] - v[1])) / len(v);

test('chain figures: points, radii, symmetry and chords are true', () => {
  const c = CHAIN.map((i) => i.svg);
  Array.from(c[0].matchAll(/<line class="radius"[^>]*>/g)).forEach((m) => near(Math.hypot(H.num(m[0], 'x2') - H.num(m[0], 'x1'), H.num(m[0], 'y2') - H.num(m[0], 'y1')), ring(c[0])[2], 0.02));
  [['OC', 'in'], ['OA', 'on'], ['OB', 'out']].forEach(([k, at]) => assert.equal(M.position(Math.round(len(line(c[2], k)) * 10) / 10, ring(c[2])[2]), at, k));
  near(len(line(c[3], 'OM')) ** 2 / ring(c[3])[2] ** 2, 20 / 16, 0.001); near(len(line(c[3], 'x')) / len(line(c[3], 'y')), 2, 0.001);
  near(angle(line(c[4], 'AB'), line(c[4], 'AC')), 90, 0.05); near(len(line(c[4], 'BC')), 2 * ring(c[4])[2], 0.02); near(len(line(c[4], 'AO')), ring(c[4])[2], 0.02);
  const om = line(c[5], 'OM'), on = line(c[5], 'ON'); near(angle(om, on), 180, 0.05); [om, on].forEach((v) => near(len(v), ring(c[5])[2], 0.02));
  const d = line(c[6], 'd'), mn = line(c[6], 'MN'), O = ring(c[6]);
  near(off(O, d), 0, 0.05); near(angle(d, mn), 90, 0.05); near(off([mn[0], mn[1]], d), off([mn[2], mn[3]], d), 0.05);
  [[mn[0], mn[1]], [mn[2], mn[3]]].forEach((p) => near(Math.hypot(p[0] - O[0], p[1] - O[1]), O[2], 0.02));
  Array.from(c[6].matchAll(/<line class="axis"[^>]*>/g)).forEach((m) => near(off(O, ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(m[0], k))), 0, 0.05));
  near(angle(line(c[7], 'AB'), line(c[7], 'd')), 90, 0.05); near(off(ring(c[7]), line(c[7], 'd')), 0, 0.01);
  ['OA', 'OB'].forEach((k) => near(len(line(c[7], k)), ring(c[7])[2], 0.02));
  near(len(line(c[8], 'AB')), 2 * ring(c[8])[2], 0.02); assert.ok(len(line(c[8], 'CD')) < 2 * ring(c[8])[2] && off(ring(c[8]), line(c[8], 'CD')) > 5);
  ['OC', 'OD'].forEach((k) => near(len(line(c[8], k)), ring(c[8])[2], 0.02));
});

test('question figures: true to the numbers and no answer drawn', () => {
  let s = Q['m9ci-p1'].figure.svg;   // the rope is 4 m long while OK is less
  const v = s.match(/class="rope" d="M([\d.]+),([\d.]+) Q([\d.]+),([\d.]+) ([\d.]+),([\d.]+)"/).slice(1).map(Number);
  let rope = 0, p = [v[0], v[1]];
  for (let i = 1; i <= 500; i++) { const u = i / 500, z = [0, 1].map((k) => (1 - u) ** 2 * v[k] + 2 * u * (1 - u) * v[2 + k] + u * u * v[4 + k]); rope += Math.hypot(z[0] - p[0], z[1] - p[1]); p = z; }
  near(rope / 30, 4, 0.01, 'rope'); near((v[4] - v[0]) / 30, 3, 1e-9);
  s = Q['m9ci-p4'].figure.svg; const spot = circle(s, 'spot'); assert.ok(Math.hypot(spot[0] - ring(s)[0], spot[1] - ring(s)[1]) + spot[2] < ring(s)[2]); assert.doesNotMatch(s, /<line/, 'no fold line');
  s = Q['m9ci-p6'].figure.svg; near(angle(line(s, 'OA').slice(2).concat(line(s, 'OA').slice(0, 2)), line(s, 'AM')), 35, 0.05); ['OA', 'OM'].forEach((k) => near(len(line(s, k)), ring(s)[2], 0.02));
  s = Q['m9ci-a1'].figure.svg; const desks = Array.from(s.matchAll(/<rect class="desk"[^>]*>/g), (m) => [(H.num(m[0], 'x') + 6 - 70) / 19, (236 - H.num(m[0], 'y') - 6) / 19]);
  [[8, 9], [7, 9], [5, 11]].forEach((d, i) => { near(desks[i][0], d[0], 0.01); near(desks[i][1], d[1], 0.01); }); assert.doesNotMatch(s, /class="ring"/, 'the 12 m circle would show the answer');
  assert.doesNotMatch(Q['m9ci-a2'].figure.svg, /class="dot"/, 'no centre mark');
  s = Q['m9ci-a3'].figure.svg; assert.equal((s.match(/class="kid"/g) || []).length, 8); assert.doesNotMatch(s, /class="ring"/);
});

/* ===== Widget ===== */
const SETS = { point: M.POINTS, mirror: M.MIRRORS }, TASK = { point: 'hit-on', mirror: 'hit-out' }, MODES = ['point', 'mirror'];
function button(w, role, v) { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b, role + ' ' + v); return b; }
const press = (w, role, v) => button(w, role, v).dispatch('click');
const right = (m, i) => M.answer(m, SETS[m][i]);
const wrong = (m, i) => SETS[m][i].order.find((o) => o !== right(m, i));
function guess(w, i, v) { press(w, 'case', i); press(w, 'pick', v); }
const start = (m, edit) => { const w = H.mount(edit); press(w, 'mode', m); return w; };
const done = (w) => Array.from(new Set(w.calls));

test('widget: six cases, answers follow from the geometry, places are mixed', () => {
  MODES.forEach((m) => {
    assert.equal(SETS[m].length, 6);
    const places = SETS[m].map((c) => Array.from(c.order).indexOf(M.answer(m, c)));
    [0, 1, 2].forEach((p) => assert.equal(places.filter((x) => x === p).length, 2, m + ' place ' + p));
    ['in', 'on', 'out'].forEach((v) => assert.equal(SETS[m].filter((c) => M.answer(m, c) === v).length, 2, m + ' ' + v));
    SETS[m].forEach((c) => assert.equal(new Set(c.order).size, 3));
  });
  M.MIRRORS.forEach((c) => {   // reflection by a second way: turn the picture so that the line lies flat
    const a = rad(c.m), O = c.at || [0, 0];
    const N = c.through === 'd' ? [Math.cos(2 * rad(c.dir) - a) - 2 * c.off * Math.sin(rad(c.dir)), Math.sin(2 * rad(c.dir) - a) + 2 * c.off * Math.cos(rad(c.dir))] : [2 * O[0] - Math.cos(a), 2 * O[1] - Math.sin(a)];
    const d = Math.hypot(...N); assert.equal(M.answer('mirror', c), Math.abs(d - 1) < 1e-6 ? 'on' : d < 1 ? 'in' : 'out');
    assert.ok(Math.abs(d - 1) < 1e-6 || Math.abs(d - 1) > 0.2, 'clear to the eye');
    assert.equal(Math.abs(d - 1) < 1e-6, c.through === 'O' || (c.through === 'd' && c.off === 0));
  });
});

test('widget: nothing done and nothing shown at the start; right first guesses finish exactly their task', () => {
  MODES.forEach((m) => {
    const w = start(m), hidden = m === 'point' ? /class="(M|OM|x|y)"/ : /class="(N|MN)"/;
    assert.deepEqual(w.calls, []);
    [0, 1, 2, 3, 4, 5].forEach((i) => { press(w, 'case', i); assert.doesNotMatch(w.svg(), hidden); assert.doesNotMatch(w.says('vi'), /đoán đúng\.|Chưa đúng/); }); assert.deepEqual(w.calls, [], 'looking is not enough');
    guess(w, 0, right(m, 0)); press(w, 'pick', right(m, 0)); press(w, 'case', 0); press(w, 'pick', right(m, 0)); guess(w, 3, right(m, 3)); guess(w, 5, right(m, 5));
    assert.match(w.svg(), hidden); assert.deepEqual(w.calls, [], 'one case counts once');
    guess(w, 4, right(m, 4)); assert.deepEqual(done(w), [TASK[m]]);
  });
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /ngay lần đầu.* 4 hình/); assert.match(t.text.en, /first time.* 4 cases/); });
});

test('widget: a miss waits for a NEW right case; a second guess does not count', () => {
  MODES.forEach((m) => {
    const w = start(m), n = m === 'point' ? 'mirror' : 'point';
    guess(w, 0, wrong(m, 0)); assert.match(w.says('vi'), /Chưa đúng/); assert.match(w.says('en'), /Not yet/);
    press(w, 'pick', right(m, 0)); assert.match(w.says('vi'), /để sau/); assert.equal(button(w, 'case', 0).getAttribute('data-mark'), 'lock');
    press(w, 'mode', n); guess(w, 0, right(n, 0)); press(w, 'mode', m); assert.equal(button(w, 'case', 0).getAttribute('data-mark'), 'lock', 'the other game frees nothing');
    guess(w, 1, right(m, 1)); assert.match(w.says('vi'), /đã mở lại/);
    guess(w, 0, right(m, 0)); guess(w, 3, right(m, 3)); assert.deepEqual(w.calls, []); guess(w, 2, right(m, 2)); assert.deepEqual(done(w), [TASK[m]]);
  });
});

test('widget: all wrong finishes nothing and is never stuck; right cases stay right; blind patterns do not finish', () => {
  MODES.forEach((m) => {
    let w = start(m);
    for (let round = 0; round < 3; round++) for (let i = 0; i < 6; i++) guess(w, i, wrong(m, i));
    assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /mở lại/);
    [0, 1, 2, 3].forEach((i) => guess(w, i, right(m, i))); assert.deepEqual(done(w), [TASK[m]]);
    w = start(m); guess(w, 0, right(m, 0)); [1, 2, 3, 4, 5].forEach((i) => guess(w, i, wrong(m, i)));
    assert.equal(button(w, 'case', 0).getAttribute('data-mark'), 'ok'); assert.equal(button(w, 'case', 1).getAttribute('data-mark'), '');
    [1, 2, 3].forEach((i) => guess(w, i, right(m, i))); assert.deepEqual(done(w), [TASK[m]], 'the first right case still counts');
    [0, 1, 2].forEach((p) => {
      w = start(m); for (let k = 0; k < 18; k++) guess(w, k % 6, SETS[m][k % 6].order[p]); assert.deepEqual(w.calls, [], 'always place ' + p);
      w = start(m); for (let k = 0; k < 18; k++) guess(w, k % 6, SETS[m][k % 6].order[(k + p) % 3]); assert.deepEqual(w.calls, [], 'turning places ' + p);
    });
    ['in', 'on', 'out'].forEach((v) => { w = start(m); for (let k = 0; k < 18; k++) guess(w, k % 6, v); assert.deepEqual(w.calls, [], 'always ' + v); });
    w = start(m); for (let i = 0; i < 6; i++) { press(w, 'case', i); Array.from(SETS[m][i].order).forEach((v) => press(w, 'pick', v)); } assert.deepEqual(w.calls, [], 'every button once in order');
  });
  const x = start('point', (s) => s.replace('lock[id] = true;', ''));   // negative: a file that never locks
  [0, 1, 2, 3].forEach((i) => { guess(x, i, wrong('point', i)); press(x, 'pick', right('point', i)); }); assert.deepEqual(done(x), ['hit-on']);
});

test('widget: buttons are made once, pictures are to scale', () => {
  const w = start('point'), before = w.buttons();
  M.POINTS.forEach((c, i) => {
    press(w, 'case', i); near(len(line(w.svg(), 'bar')) / M.UNIT, c.given === 'r' ? c.r : 2 * c.r, 1e-6);
    press(w, 'pick', right('point', i)); const s = w.svg();
    near(ring(s)[2] / M.UNIT, c.r, 0.01); near(len(line(s, 'OM')) / M.UNIT, M.om(c), 0.01);
    if (c.x) { near(len(line(s, 'x')) / M.UNIT, c.x, 0.01); near(len(line(s, 'y')) / M.UNIT, c.y, 0.01); }
  });
  press(w, 'mode', 'mirror');
  M.MIRRORS.forEach((c, i) => {
    guess(w, i, right('mirror', i)); const s = w.svg(), r = ring(s), m = line(s, 'MN'), dist = (x, y) => Math.hypot(x - r[0], y - r[1]) / r[2];
    near(dist(m[0], m[1]), 1, 0.001); assert.equal(M.position(Math.round(dist(m[2], m[3]) * 100) / 100, 1), right('mirror', i));
    if (c.through === 'd') { near(angle(line(s, 'd'), m), 90, 0.05); near(off([m[0], m[1]], line(s, 'd')), off([m[2], m[3]], line(s, 'd')), 0.05); near(off(r, line(s, 'd')) / r[2], Math.abs(c.off), 0.001); }
    if (c.through === 'I') { const I = s.match(/<circle class="I"[^>]*>/)[0]; near(H.num(I, 'cx'), (m[0] + m[2]) / 2, 0.02); near(H.num(I, 'cy'), (m[1] + m[3]) / 2, 0.02); }
  });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = MODES.map((m) => SETS[m].map((c) => Array.from(c.order).indexOf(M.answer(m, c))));
  games.forEach((a) => assert.ok(a.every((v) => v >= 0) && most(a, 3) < M.NEED, a.join('')));
  assert.notDeepEqual(games[0], games[1]); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

function states() {
  const out = [];
  function snap(w) { w.role('case').hidden = true; out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); w.role('case').hidden = false; }   // case numbers 1–6 are names, not data
  MODES.forEach((m) => SETS[m].forEach((c, i) => [right(m, i), wrong(m, i)].forEach((v) => { const w = start(m); w.role('pick').hidden = true; press(w, 'case', i); snap(w); press(w, 'pick', v); snap(w); })));
  return out;   // the three pick buttons name the three possible positions; they are the terms of the lesson, not an answer
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20);
  figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: places, balance, limits, nothing seen before its question', () => {
  const places = {}; Object.keys(Q).forEach((id) => { if (Q[id].type === 'mcq') places[id] = 0; });
  assert.equal(Object.keys(places).length, 9);
  H.checkQuestions(lesson, places); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'm9ci-a2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14 && H.wordCount(k.text.en) <= 14, k.text.en));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])));
});

test('wrong feedback never states the answer; both languages everywhere', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)\b/, id);
    else { assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ': ' + o.feedback[l]); assert.doesNotMatch(o.feedback[l], /=|√/, id); }
  })));
  assert.doesNotMatch(Q['m9ci-p6'].prompt.vi + Q['m9ci-p6'].explain.vi, /đã học/, 'inscribed angles come later');
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) {
        assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]|\d,\d/i, at);
        assert.doesNotMatch(o.vi, /\d\.\d|×|m\d-|SGK|KNTT/, at);
      }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
