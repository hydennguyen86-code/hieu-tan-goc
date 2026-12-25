/* p9-mechanical-energy: pure model (g = 10), energies and heights read back from the drawings, answers worked out from the prompts,
 * rule 91, reading order, and the guess-first slide widget with real button presses. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'p9-mechanical-energy';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps, blocks = S.why.blocks;
const PLACES = { 'c-speed': 2, 'c-ball': 0, 'p-slower': 0, 'p-error': 0, 'p-swing-up': 0, 'p-heat': 0, 'a-brake': 0, 'a-dam': 0, 'a-kmh': 1, 'a-swing': 0 };
const chains = blocks.filter((b) => b.type === 'chain').map((b) => b.items);
const copy = (x) => JSON.parse(JSON.stringify(x));
const m = H.mount().model;
const close = (a, b, e, msg) => assert.ok(Math.abs(a - b) <= e, (msg || '') + ' ' + a + ' != ' + b);
const tags = (svg, kind, cls) => Array.from(svg.matchAll(new RegExp('<' + kind + '\\b([^>]*class="' + cls + '"[^>]*)/>', 'g')), (x) => x[1]);
const ebars = (svg) => Array.from(svg.matchAll(/<rect class="ebar ebar-(\w+)" ([^>]*)\/>/g), (x) => ({ kind: x[1], j: H.num(x[2], 'data-j'), scale: H.num(x[2], 'data-scale'), x: H.num(x[2], 'x'), y: H.num(x[2], 'y'), w: H.num(x[2], 'width') }));
const spanOf = (svg, cls) => { const t = tags(svg, 'line', cls)[0]; return H.num(t, 'y2') - H.num(t, 'y1'); };
/** "kg" is written the same in both languages; the shared rule only knows m, cm, km. Capitals keep the measured width. */
const kg = (svg) => svg.replace(/(\d |\()kg(?=[<,)])/g, '$1KG');

/* ================= 1. the pure model ================= */
test('model: constants, kinetic, potential, weight', () => {
  assert.equal(m.G, 10); assert.equal(m.STEPS, 4); assert.deepEqual(copy(m.MASSES), [20, 30, 40]); assert.deepEqual(copy(m.HEIGHTS), [1, 2, 3, 4]); assert.equal(m.PX_PER_J, 0.2);
  [[2, 3, 9], [1000, 10, 50000], [1000, 20, 200000], [0.06, 20, 12], [40, 3, 180], [0.5, 6, 9], [5, 0, 0]].forEach(([a, v, j]) => assert.equal(m.kinetic(a, v), j));
  [[20, 2, 400], [0.5, 5, 25], [0.5, 1.8, 9], [1, 0.8, 8], [2, 8, 160], [40, 4, 1600], [40, 0, 0]].forEach(([a, h, j]) => { assert.equal(m.potential(a, h), j); close(m.weight(a) * h, j, 1e-9); });
  [[20, 3], [0.5, 4]].forEach(([a, v]) => { close(m.kinetic(a, 2 * v) / m.kinetic(a, v), 4, 1e-9); close(m.kinetic(2 * a, v) / m.kinetic(a, v), 2, 1e-9); close(m.kinetic(a, 3 * v) / m.kinetic(a, v), 9, 1e-9); });
});

test('model: speed does not depend on the mass; W is kept without friction; a quarter of the lost PE is heat with it', () => {
  assert.equal(m.speedAt(2, 0), 6.32); assert.equal(m.speedAt(5, 0), 10); assert.equal(m.speedAt(5, 1.8), 8); assert.equal(m.speedAt(3, 3), 0); assert.equal(m.speedAt(2, 3), 0); assert.equal(m.speedAt(4, 0, true), 7.75);
  assert.deepEqual([0, 1, 2, 3, 4].map((k) => m.heightAt(2, k)), [2, 1.5, 1, 0.5, 0]); assert.equal(m.heightAt(3, 9), 0); assert.equal(m.heightAt(3, -2), 3);
  m.MASSES.forEach((a) => m.HEIGHTS.forEach((h0) => [0, 1, 2, 3, 4].forEach((k) => {
    const h = h0 * (4 - k) / 4, w0 = 10 * a * h0, f = m.state(a, h0, h, false), r = m.state(a, h0, h, true);
    close(f.wt + f.wd, w0, 0.011); assert.equal(f.heat, 0); close(f.v, Math.sqrt(20 * (h0 - h)), 0.0051); close(m.kinetic(a, f.v), f.wd, 0.005 * a * f.v + 0.011);
    close(r.wt + r.wd + r.heat, w0, 0.02); close(r.heat, 0.25 * 10 * a * (h0 - h), 0.011); close(m.kinetic(a, r.v), r.wd, 0.005 * a * r.v + 0.011);
  })));
  assert.deepEqual(copy(m.state(20, 2, -1, false)), copy(m.state(20, 2, 0, false)));
});

test('model: numbers in Vietnamese and English', () => {
  assert.equal(m.num(6.32, 'vi'), '6,32'); assert.equal(m.num(6.32, 'en'), '6.32'); assert.equal(m.num(50000, 'vi'), '50 000'); assert.equal(m.num(200000, 'en'), '200,000');
  assert.equal(m.num(1600, 'vi'), '1600'); assert.equal(m.num(-1.5, 'en'), '-1.5');
});

/* ================= 2. lesson data ================= */
test('version 6, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 6);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['bottom', true], ['mass', true], ['double', true], ['friction', true]]);
  blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(blocks.find((b) => b.kind === 'warning').text.vi, /bóng mềm.*Không trèo.*ban công/);
  assert.match(blocks.find((b) => b.kind === 'model').text.vi, /P = 10·m.*mốc thế năng ở mặt đất/);
  assert.ok(chains[2].some((c) => /bỏ qua ma sát và sức cản/i.test(c.text.vi)), 'the condition of conservation is stated');
});

test('answers worked out again from the numbers in the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l].replace(/km\/h (ra|into) m\/s/, '')), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]), first = (id) => H.numbersIn(H.right(Q[id], l))[0];
    let [a, b] = n('c-speed'); close((b * b) / (a * a), first('c-speed'), 1e-9); assert.equal(opt('c-speed')[0], b / a);
    const [mass, wd, wt] = n('c-ball'); assert.equal(wd + wt, first('c-ball')); close(wt / (10 * mass), 1, 1e-9, 'the hand is 1 m up, as drawn');
    assert.deepEqual(opt('c-ball'), [18, 6, 12, 0]);
    const [hi, lo] = n('p-slower'); close(10 * hi - 10 * lo, 10 * (hi - lo) - 10 * (lo - lo), 1e-9); close(hi - lo, H.numbersIn(Q['p-slower'].explain[l])[0], 1e-9);
    const e = n('p-error'); assert.deepEqual(e, [40, 12, 3, 10, 40, 12, 4800]); assert.equal(e[3] * e[4] * e[5], e[6]); assert.ok(H.numbersIn(Q['p-error'].explain[l]).includes(10 * e[0] * e[2]));
    const [v1, s1, v2] = n('a-brake'); assert.equal(s1 * (v2 / v1) ** 2, first('a-brake')); assert.deepEqual(opt('a-brake'), [36, 18, 9]); const dec = (v1 / 3.6) ** 2 / 2 / s1; assert.ok(dec > 3 && dec < 7, 'possible on a dry road');
    const d = n('a-dam'); assert.ok(d[0] * d[1] > d[2] * d[3]); assert.ok(d[2] > d[0], 'the lake with more water is not the answer');
    const [M, k] = n('a-kmh'); assert.equal(0.5 * M * (k / 3.6) ** 2, first('a-kmh')); assert.deepEqual(opt('a-kmh'), [0.5 * M * k * k, 50000, 0.5 * M * k]);
    const [cm, ch] = n('p-coconut'); assert.equal(10 * cm * ch, Q['p-coconut'].answer); assert.deepEqual(Q['p-coconut'].commonErrors.map((x) => x.value), [cm * ch, 10 * ch, 0.5 * cm * ch * ch, 0]);
    const [lm, lh, left] = n('a-slide'); assert.equal(10 * lm * lh - left, Q['a-slide'].answer); assert.deepEqual(Q['a-slide'].commonErrors.map((x) => x.value), [10 * lm * lh, left - lm * lh, 10 * lm * lh + left, 0]);
  });
});

test('p-sort follows from speed and height; p-order follows from the heights on the track', () => {
  const facts = [[1, 0], [1, 0], [0, 1], [0, 1], [1, 1], [1, 1], [0, 0]];
  assert.deepEqual(Q['p-sort'].items.map((i) => i.bucket), facts.map(([v, h]) => (v && h ? 'both' : v ? 'kinetic' : h ? 'potential' : 'none')));
  const svg = Q['p-order'].figure.svg, names = ['A', 'B', 'C', 'D'], pt = tags(svg, 'circle', 'pt').map((t, i) => ({ id: names[i], h: H.num(t, 'data-h'), y: H.num(t, 'cy') }));
  const line = H.attr(tags(svg, 'polyline', 'track')[0], 'points').split(' ').map((p) => p.split(',').map(Number)), base = 190, px = (base - line[0][1]) / 6;
  pt.forEach((p) => { close((base - p.y) / px, p.h, 0.01); assert.ok(line.some((q) => Math.abs(q[1] - p.y) < 0.02)); assert.ok(p.h < 6, 'the car can get there'); });
  assert.deepEqual(pt.slice().sort((a, b) => b.h - a.h).map((p) => 'Point ' + p.id), Q['p-order'].items.map((i) => i.text.en));
  assert.ok(line.slice(1).every((p) => p[1] > line[0][1]), 'nothing is higher than the start');
});

test('wrong-option feedback and hints do not print the answer; no praise, no book codes', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Exactly)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
  })));
  ['p-coconut', 'a-slide'].forEach((id) => ['vi', 'en'].forEach((l) => [Q[id].wrongFeedback].concat(Q[id].commonErrors.map((e) => e.feedback)).forEach((f) => assert.ok(!H.numbersIn(f[l]).includes(Q[id].answer), id + ' ' + f[l]))));
  const all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)); assert.doesNotMatch(all, /SGK|Chính xác!/);
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { assert.ok(!/\d\.\d/.test(o.vi), o.vi); assert.ok(!/\d,\d(?!\d\d(?!\d))/.test(o.en) && !/\d \d{3}(?!\d)/.test(o.en), o.en); return; } Object.keys(o).forEach((k) => k !== 'svg' && walk(o[k])); })(lesson);
});

/* ================= 3. pictures ================= */
test('rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 26);
  figs.forEach(([where, svg]) => H.checkRule91Svg(kg(svg), where));
});

test('energy bars: width = joules x scale, and the joules follow from the physics', () => {
  let n = 0; H.allSvgs(lesson).forEach(([w, svg]) => ebars(svg).forEach((b) => { n++; close(b.w, b.j * b.scale, 0.011, w); })); assert.ok(n >= 30, 'bars found: ' + n);
  const j = (svg) => ebars(svg).map((b) => [b.kind, b.j]);
  assert.deepEqual(j(chains[0][2].svg), [['wd', m.kinetic(100, 2)], ['wd', m.kinetic(200, 2)]]); assert.deepEqual(j(chains[0][3].svg), [['wd', m.kinetic(100, 2)], ['wd', m.kinetic(100, 4)]]);
  [chains[2][0].svg, chains[2][1].svg].forEach((svg) => {
    const rows = {}; ebars(svg).forEach((b) => (rows[b.y] = rows[b.y] || []).push(b));
    const list = Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => rows[y]);
    assert.deepEqual(list.map((r) => r.map((b) => [b.kind, b.j])), [[['wt', 25]], [['wt', m.potential(0.5, 1.8)], ['wd', m.kinetic(0.5, m.speedAt(5, 1.8))]], [['wd', m.kinetic(0.5, m.speedAt(5, 0))]]]);
    close(list[1][1].x, list[1][0].x + list[1][0].w, 0.02);
  });
  assert.deepEqual(j(chains[2][2].svg), [['wd', m.potential(20, 2)], ['wd', m.potential(40, 2)]]);
  const f = m.state(20, 2, 0, true); assert.deepEqual(j(chains[3][0].svg), [['wt', 400], ['wd', 400], ['wd', f.wd], ['heat', f.heat]]);
  assert.deepEqual(j(S.summary.figure.svg).slice(-3), [['wt', 400], ['wd', 300], ['heat', 100]]);
});

test('heights, slopes and strings are drawn to scale', () => {
  const ball = tags(chains[2][0].svg, 'circle', 'ball').map((t) => H.num(t, 'cy')); close((ball[1] - ball[0]) / (264 - ball[0]), 3.2 / 5, 0.005);
  close(spanOf(chains[1][1].svg, 'high') / 35, 4, 0.01); close(spanOf(chains[1][2].svg, 'high') / 150, 0.8, 0.001);
  const shelf = Q['p-slower'].figure.svg; close(spanOf(shelf, 'low') / spanOf(shelf, 'high'), 0.7 / 1.5, 0.002);
  const p = H.attr(tags(Q['p-error'].figure.svg, 'polygon', 'hill')[0], 'points').split(' ').map((s) => s.split(',').map(Number)); close(Math.hypot(p[1][0] - p[0][0], p[1][1] - p[0][1]) / (p[0][1] - p[1][1]), 4, 0.01);
  const g = Q['p-swing-up'].figure.svg, str = tags(g, 'line', 'string')[0], peg = tags(g, 'circle', 'peg')[0], bob = tags(g, 'circle', 'bob')[0];
  close(Math.hypot(H.num(str, 'x2') - H.num(str, 'x1'), H.num(str, 'y2') - H.num(str, 'y1')), 150, 0.05); assert.equal(H.num(peg, 'cy') - H.num(str, 'y1'), 75, 'half way down'); assert.ok(H.num(peg, 'cy') < H.num(bob, 'cy'), 'the peg is above the release level, so the bob can reach it');
  const peaks = tags(chains[3][1].svg, 'circle', 'peak').map((t) => H.num(t, 'cy')); assert.ok(peaks.length === 4 && peaks.every((y, i) => y > (i ? peaks[i - 1] : 36)));
});

/* ================= 4. the widget ================= */
const TASKS = ['bottom', 'mass', 'double', 'friction'], ALL = [0, 1, 2, 3];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => copy(m.GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(kg(w.svg()), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  ALL.forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test('widget: all sixteen answers follow from the physics', () => {
  [0, 3].forEach((g) => m.GAMES[g].cases.forEach((c) => {
    const r = m.state(c.m, c.h0, c.h, g === 3), w0 = 10 * c.m * c.h0, val = { wt: r.wt, wd: r.wd, w: r.w, heat: r.heat, top: w0 };
    assert.equal(c.options[c.answer], val[c.ask], c.id);
    ['vi', 'en'].forEach((l) => { const given = H.numbersIn(c.text[l]); given.filter((x) => x > 10).forEach((x) => assert.ok(Object.values(val).includes(x), c.id + ' ' + x)); assert.ok(!given.includes(val[c.ask]) || c.ask === 'w', c.id + ' does not print its answer'); });
  }));
  m.GAMES[1].cases.forEach((c) => {
    const a = m.state(c.a.m, c.a.h0, 0), b = m.state(c.b.m, c.b.h0, 0), more = b.wd > a.wd ? 'More' : b.wd < a.wd ? 'Less' : 'Same'; assert.ok(b.v >= a.v);
    assert.equal(c.options[c.answer], (b.v > a.v ? 'fast' : 'same') + more, c.id); assert.deepEqual(copy(c.options).sort(), Object.keys(m.WORDS).sort());
  });
  assert.equal(new Set(m.GAMES[1].cases.map((c) => c.options[c.answer])).size, 4);
  const want = { d1: [2, 'v'], d2: [2, 'wd'], d3: [0.5, 'v'], d4: [1 / 3, 'wd'] };
  m.GAMES[2].cases.forEach((c) => c.options.forEach((h, i) => { const [k, key] = want[c.id], a = m.state(c.a.m, c.a.h0, 0), b = m.state(c.a.m, h, 0); assert.equal(Math.abs(b[key] / a[key] - k) < 0.01, i === c.answer, c.id + ' ' + h); }));
});

test('widget: slides and bars are to scale, and nothing is shown before the guess', () => {
  const w = H.mount();
  ALL.forEach((g) => { press(w, 'mode', g); m.GAMES[g].cases.forEach((c, i) => {
    press(w, 'case', i); const shut = w.svg(), px = g % 3 ? 26 : 36;
    assert.match(shut, /class="blank"/); assert.doesNotMatch(shut, /class="ebar|animate/); assert.ok(!w.says('vi').includes(c.why.vi));
    tags(shut, 'path', 'slope').forEach((t, k) => { const d = H.attr(t, 'd').match(/[\d.]+/g).map(Number), h0 = g % 3 ? (k ? c.b : c.a).h0 : c.h0; close((d[3] - d[1]) / px, h0, 0.01); close((d[2] - d[0]) / (d[3] - d[1]), 1.25, 0.01); });
    if (g === 2) assert.equal(tags(shut, 'path', 'slope').length, 1, 'slide 2 is not drawn yet');
    press(w, 'pick', c.answer); const open = w.svg(), width = (k) => tags(open, 'rect', 'ebar ' + k).map((t) => H.num(t, 'width'));
    assert.doesNotMatch(open, /class="blank"/); assert.match(open, /animateTransform/);
    if (g % 3) {
      const a = m.state(c.a.m, c.a.h0, 0), p = m.second(g, c), b = m.state(p.m, p.h0, 0); close(width('v')[1] / width('v')[0], b.v / a.v, 0.01); close(width('wd')[1] / width('wd')[0], b.wd / a.wd, 0.01);
      assert.deepEqual(Array.from(open.matchAll(/dur="([\d.]+)s"/g), (x) => +x[1]), [c.a, p].map((s) => +m.slideTime(s.h0, 0).toFixed(3)));
    } else {
      [shut, open].forEach((v) => { const f = v.match(/class="flag"><line [^>]*?y1="([\d.]+)"/); close((196 - Number(f[1])) / 36, c.h, 0.01, 'foot of the flag is at height h'); });
      const r = m.state(c.m, c.h0, c.h, g === 3), W0 = 10 * c.m * c.h0; close(width('wt')[0], r.wt * 0.18, 0.01); close(width('wd')[0], r.wd * 0.18, 0.01); if (g === 3) close(width('heat')[0], r.heat * 0.18, 0.01);
      close(H.num(tags(open, 'line', 'top')[0], 'x1') - 90, W0 * 0.18, 0.01, 'dashed line = energy at the top');
    }
  }); });
  /* real time: s = 1/2 a t^2 along the slope, end speed as in the model */
  [[4, false], [2, true]].forEach(([h0, fr]) => close(2 * h0 * Math.hypot(1, 1.25) / m.slideTime(h0, 0, fr), m.speedAt(h0, 0, fr), 0.01));
});

test('widget: the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 3 câu/); assert.ok(t.text.vi.includes(m.GAMES[i].name.vi) && t.text.en.includes(m.GAMES[i].name.en)); });
  ALL.forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); assert.ok(!w.calls.includes(TASKS[g]));
    guess(w, 2, a[2]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test('widget: a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
  ALL.forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 4); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3].forEach((c) => guess(w, c, (a[c] + 1) % 4));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok', 'right ones are kept');
    [3, 1].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test('widget: every button once, in order, does not finish a task', () => {
  [ALL, ALL.slice().reverse()].forEach((cases) => [ALL, ALL.slice().reverse()].forEach((picks) => {
    const w = H.mount(); ALL.forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, []);
  }));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  ALL.forEach((g) => { assert.ok(most(answers(g), 4) < m.NEED, 'game ' + g); assert.ok(most(answers(g).reverse(), 4) < m.NEED); });
  assert.equal(new Set(ALL.map((g) => answers(g).join())).size, 4); assert.ok(most([0, 1, 2, 3], 4) >= 3, 'negative');
});

test('widget: buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 4); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test('no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'p-heat');
});
