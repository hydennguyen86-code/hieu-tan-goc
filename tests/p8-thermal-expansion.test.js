'use strict';
/* p8-thermal-expansion: numbers recomputed, pictures measured from the SVG, three games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-thermal-expansion', WIDGET = ID + '/expand-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, model = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const count = (svg, k) => (svg.match(new RegExp('class="' + k + '"', 'g')) || []).length;
const tags = (svg, kind, cls) => [...svg.matchAll(new RegExp('<' + kind + ' class="' + cls + '"([^>]*)/>', 'g'))].map((m) => m[1]);
const poly = (tag) => H.attr(tag, 'points').split(' ').map((p) => p.split(',').map(Number));
const circles = (svg, cls) => tags(svg, 'circle', cls).map((t) => ({ x: H.num(t, 'cx'), y: H.num(t, 'cy'), r: H.num(t, 'r') }));
const length = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const ends = (tag) => { const m = H.attr(tag, 'd').match(/^M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+)/); return { x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] }; };

test('schema, version, ids, old model functions', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'p8tx-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8tx-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-compare', true], ['t-bimetallic', true], ['t-water4c', true]]);
  assert.equal(model.lengthAt('iron', 20), 100); assert.equal(model.lengthAt('unknown', 50), null);
  [25, 80].forEach((t) => { const l = ['air', 'water', 'aluminum', 'copper', 'iron'].map((m) => model.lengthAt(m, t)); assert.deepEqual(l, l.slice().sort((a, b) => b - a)); assert.equal(new Set(l).size, 5); });
  assert.deepEqual([65, 20, 5].map(model.bimetallicBend), ['iron', 'straight', 'copper']);
  /* real densities of water, kg/m³, 0 to 8 °C */
  const real = [999.84, 999.90, 999.94, 999.96, 999.97, 999.96, 999.94, 999.90, 999.85];
  real.forEach((d, t) => assert.equal(model.densityTrend(t), t === 4 ? 'max' : real[t + 1] > d ? 'increase' : 'decrease')); assert.equal(model.densityTrend(15), null);
});

test('textbook line, safety, links, no textbook table', () => {
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương VI Bài 29 \(Sự nở vì nhiệt\)/);
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /Không đổ nước sôi lên thuỷ tinh lạnh.*Không đun chai, lon đậy kín.*người lớn/); assert.match(w[0].en, /Never pour boiling water onto cold glass.*Never heat a closed bottle or can.*adults/);
  assert.match(w[1].vi, /Không bỏ chai thuỷ tinh đầy nước vào ngăn đá/); assert.match(w[1].en, /Never put a full glass bottle of water in the freezer/);
  assert.doesNotMatch(JSON.stringify(w), /nước ấm|warm water|nứt|crack/, 'the callouts do not answer a2 or p3');
  assert.match(Q['p8tx-p3'].prompt.vi, /tuyệt đối không tự thử/); assert.match(Q['p8tx-p3'].prompt.en, /never try this/); assert.match(Q['p8tx-p1'].prompt.vi, /thầy giáo nung/);
  ['p8-thermal-energy', 'p8-density'].forEach((id) => assert.ok(S.summary.links.some((x) => x.lesson === id)));
  { const hit = all.match(/183|324|3[,.]45|2[,.]55|1[,.]80(?!\d)|(?<!\d)58 cm|khinh khí cầu|balloon|nhẹ hơn|lighter|Eiffel/); assert.equal(hit && hit[0], null); }
});

test('why: one idea a line, each with its own picture, nothing lost', () => {
  assert.deepEqual(chains.map((b) => b.items.length), [2, 4]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  const order = S.why.blocks.map((b) => b.type + (b.kind || '')); assert.deepEqual(order, ['chain', 'check', 'chain', 'calloutmyth', 'calloutwarning', 'calloutwarning']);
  [/hạt chuyển động mạnh hơn.*xa hơn.*Hạt không to ra/, /thể tích các chất tăng thêm/, /khí nào cũng nở nhiều như nhau/, /cong về phía thanh kia.*bàn là/, /bị chặn.*lực rất lớn.*khe hở nhiệt/, /co vào, đặc nhất ở 4 °C/].forEach((re, i) => assert.match(lines[i].text.vi, re));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});

test('numbers: hook, chart and p4 recomputed', () => {
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(S.hook.scenario[l]); assert.deepEqual(n, [200, 30, 7]); assert.equal(Math.round(n[0] * 100 * 12e-6 * n[1]), n[2]); assert.match(S.hook.scenario[l], /^(Giả sử|Suppose)/);
    const p = H.numbersIn(Q['p8tx-p4'].prompt[l]).slice().sort((a, b) => a - b); assert.deepEqual(p, [27, 47, 60, 900, 900, 1800]);
    assert.equal(900 * (47 - 27) / (27 + 273), 60); assert.equal(1800 * (47 - 27) / (27 + 273), 120); assert.deepEqual(Q['p8tx-p4'].options.map((o) => H.numbersIn(o.text[l])[0]), [120, 60, 240]);
  });
  assert.ok(12e-6 * 30 * 1000 < 0.5, 'less than half a millimeter per meter');
  /* chart: 2 000 cm³ from 20 to 50 °C; solids and alcohol by coefficient, gas at constant pressure by absolute temperature */
  const beta = { Copper: 51e-6, Alcohol: 109e-5, Iron: 3 * 11.8e-6, Gas: 1 / 293, Aluminum: 69e-6 }, svg = lines[1].svg, bars = tags(svg, 'rect', 'bar'), en = H.svgWords(svg, 'en'), vi = H.svgWords(svg, 'vi');
  assert.equal(bars.length, 5); assert.match(en, /^2,000 cm³, 20 °C → 50 °C/); assert.match(vi, /^2 000 cm³, 20 °C → 50 °C/);
  Object.keys(beta).forEach((name, i) => {
    const exact = 2000 * 30 * beta[name], shown = H.num(bars[i], 'data-v');
    assert.equal(shown, exact >= 10 ? Math.round(exact) : Math.round(exact * 10) / 10, name); near(H.num(bars[i], 'width'), shown * 0.6, 0.06, name);
    assert.ok(en.includes(name + ' · ≈ ' + shown + ' cm³'), name); assert.ok(H.numbersIn(vi).includes(shown) && H.numbersIn(lines[1].alt.vi).includes(shown) && H.numbersIn(lines[1].alt.en).includes(shown));
  });
  assert.deepEqual(H.numbersIn(Q['p8tx-chk1'].explain.vi), [205, 65, 2.1, 4.1]);
  const d = H.numbersIn(Q['p8tx-a1'].prompt.vi); assert.ok(d[0] < d[1], 'section A is laid on the colder day'); assert.match(Q['p8tx-a1'].options[0].text.vi, /Đoạn A/);
});

test('figures: taller tower, same particles farther apart, links only in the solid, switch opens, gap in the bridge, lake layers', () => {
  let svg = S.hook.figure.svg; const top = [...svg.matchAll(/<path class="tower" d="M[\d.]+,164 L[\d.]+,(\d+)/g)].map((m) => +m[1]); assert.ok(top[1] < top[0]); assert.ok(svg.includes('M300,' + top[1] + ' V' + top[0]));
  svg = lines[0].svg; const at = circles(svg, 'atom'); assert.equal(at.length, 24); assert.equal(new Set(at.map((a) => a.r)).size, 1, 'particles do not grow');
  const step = (l) => l[1].x - l[0].x, box = tags(svg, 'rect', 'body').map((t) => H.num(t, 'width') * H.num(t, 'height')); assert.ok(step(at.slice(12)) > step(at.slice(0, 12))); assert.ok(box[1] > box[0]); assert.equal(count(svg, 'shake'), 24 + 48);
  svg = lines[2].svg; const so = circles(svg, 'solid'), ga = circles(svg, 'gas'); assert.deepEqual([so.length, ga.length], [12, 5]); assert.ok(so.every((c) => c.x < 200) && ga.every((c) => c.x > 200)); assert.equal(count(svg, 'bond'), 1);
  const gap = (l) => Math.min(...l.map((a, i) => Math.min(...l.filter((_, j) => j !== i).map((b) => Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r)))); assert.ok(gap(ga) > 1.3 * gap(so), gap(ga) + ' ' + gap(so));
  /* iron: the layer that expands more is outside and longer; the hot strip leaves the contact, and only then the heater is off */
  svg = lines[3].svg; const more = tags(svg, 'polyline', 'more').map(poly), less = tags(svg, 'polyline', 'less').map(poly), con = circles(svg, 'contact');
  const free = [0, 1].map((k) => Math.min(...more[k].map((p) => Math.hypot(p[0] - con[k].x, p[1] - con[k].y))) - con[k].r - 5);
  assert.ok(free[0] < 0.5 && free[1] > 6, String(free)); near(length(more[0]), length(less[0]), 0.1); assert.ok(length(more[1]) > length(less[1]) + 4); assert.ok(more[1][20][1] > more[1][0][1] + 15, 'bends down, toward the metal that expands less'); assert.deepEqual([...svg.matchAll(/data-on="(\w+)"/g)].map((m) => m[1]), ['true', 'false']);
  svg = lines[4].svg; const deck = tags(svg, 'rect', 'deck').map((t) => [H.num(t, 'x'), H.num(t, 'x') + H.num(t, 'width')]), grow = tags(svg, 'path', 'grow').map(ends);
  assert.ok(deck[1][0] - deck[0][1] > 15); assert.ok(grow[0].x2 > grow[0].x1 && grow[1].x2 < grow[1].x1, 'both decks grow into the gap'); assert.ok(ends(tags(svg, 'path', 'point')[0]).x2 > deck[0][1] && ends(tags(svg, 'path', 'point')[0]).x2 < deck[1][0]);
  assert.deepEqual(H.numbersIn(H.svgWords(lines[5].svg, 'vi')), [0, 1, 2, 3, 4]);
  svg = S.summary.keyPoints[1].svg; const o = poly(tags(svg, 'polyline', 'outer')[0]), i = poly(tags(svg, 'polyline', 'inner')[0]); assert.ok(length(o) > length(i)); assert.match(H.svgWords(svg, 'vi'), /A nở nhiều.*B nở ít/);
  const balls = circles(Q['p8tx-p1'].figure.svg, 'ball'); assert.equal(balls[0].r, balls[1].r);
});

/* ===== Widget ===== */
const GAMES = ['rods', 'strip', 'water'], TASKS = ['t-compare', 't-bimetallic', 't-water4c'], OK = { rods: [2, 1, 1, 0], strip: [0, 1, 1, 2], water: [0, 0, 2, 2] };
const press = (w, role, v) => { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b, role + ' ' + v); b.dispatch('click'); return b; };
const play = (w, g, i, p) => { press(w, g + '-case', i); return press(w, g + '-pick', p); };
const open = (g) => { const w = H.mount(); press(w, 'mode', g); return w; };
const msg = (w, g, l) => w.role('msg-' + g).text(l || 'vi').replace(/\u00a0/g, ' ');

test('widget: right places follow from physics worked out here', () => {
  const rod = (r) => r[0] * 12e-3 * (r[3] - r[2]), alpha = { aluminum: 25, copper: 17, iron: 12 }, real = [999.84, 999.90, 999.94, 999.96, 999.97, 999.96, 999.94, 999.90, 999.85];
  model.GAMES.rods.list.forEach((c, i) => { const d = rod(c.a) - rod(c.b); assert.equal(Math.abs(d) < 1e-9 ? 1 : d > 0 ? 0 : 2, OK.rods[i]); near(model.gain(c.a), rod(c.a), 0.005); near(model.gain(c.b), rod(c.b), 0.005); });
  model.GAMES.strip.list.forEach((c, i) => { const d = c.joined ? alpha[c.top] - alpha[c.low] : 0; assert.equal(d > 0 ? 2 : d < 0 ? 0 : 1, OK.strip[i]); });
  model.GAMES.water.list.forEach((c, i) => assert.equal(c.ask ? c.ask.indexOf(real.indexOf(Math.max(...real))) : real[c.to] > real[c.from] ? 0 : 2, OK.water[i]));
  GAMES.forEach((g) => { assert.equal(model.GAMES[g].list.length, 4); model.GAMES[g].list.forEach((c, i) => assert.equal(model.answer(g, c), OK[g][i], c.id)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => {
    press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:gain|move|curve|peak)"/); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /dài thêm|Nở ra|Co lại|100/);
    tags(w.svg(), 'polyline', '(?:top|low)" data-metal="\\w+').forEach((t) => assert.equal(new Set(poly(t).map((p) => p[1])).size, 1, 'straight before the guess')); assert.doesNotMatch(msg(w, g), /Đúng\.|Chưa đúng/);
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the words say completes each task', () => {
  S.explore.tasks.forEach((t, k) => { assert.match(t.text.vi, /đoán đúng 3 câu/); assert.ok(t.text.vi.includes('Trò ' + model.GAMES[GAMES[k]].tab.vi)); });
  const w = H.mount();
  GAMES.forEach((g, k) => { press(w, 'mode', g); play(w, g, 0, OK[g][0]); play(w, g, 0, OK[g][0]); play(w, g, 1, OK[g][1]); assert.equal(w.calls.length, k, 'the same case does not count twice'); play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, TASKS.slice(0, k + 1)); play(w, g, 2, OK[g][2]); assert.equal(w.calls.length, k + 1); });
  assert.equal(press(w, 'water-case', 3).getAttribute('data-mark'), 'ok'); assert.match(msg(w, 'water'), /đặc nhất ở 4 °C/);
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, w = open(g);
    play(w, g, 0, bad(0)); assert.match(msg(w, g), /^Chưa đúng\. /); press(w, g + '-pick', ok[0]); assert.match(msg(w, g), /để sau/);
    play(w, g, 1, ok[1]); assert.match(msg(w, g), /đã mở lại/); [2, 0].forEach((i) => play(w, g, i, ok[i])); assert.equal(w.calls.length, 1);
    const x = open(g); [0, 1, 2, 3].forEach((i) => play(x, g, i, bad(i))); assert.match(msg(x, g), /thử lại các câu sai/); assert.deepEqual(x.calls, []); [0, 1, 2, 3].forEach((i) => play(x, g, i, ok[i])); assert.equal(x.calls.length, 1);
  });
});
test('widget: pressing without thinking, or in a simple rhythm, finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0], [0, 2], [2, 0]].forEach((b) => { const w = open(g); [0, 1, 2, 3].forEach((i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); [0, 1, 2, 3].forEach((i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.equal(new Set(GAMES.map((g) => String(OK[g]))).size, 3); assert.ok(most([0, 1, 2, 0], 3) >= 3, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 3 + 3 * 7);
  w = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { press(w, 'rods-case', i); [0, 1, 2].forEach((p) => press(w, 'rods-pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK.rods.forEach((p, i) => play(w, 'rods', i, p)); assert.deepEqual(w.calls, []);
});
test('widget pictures: gains to one scale, outer metal longer, level moves the right way, peak at 4 °C', () => {
  model.GAMES.rods.list.forEach((c) => { const svg = model.picture('rods', c, true), g = tags(svg, 'rect', 'gain').map((t) => H.num(t, 'width')), r = tags(svg, 'rect', 'rod').map((t) => H.num(t, 'width')); [c.a, c.b].forEach((z, k) => { near(g[k], model.gain(z) * 45, 0.06); assert.equal(r[k], z[0] * 130); }); assert.deepEqual(H.numbersIn(H.svgWords(svg, 'vi').replace(/\u00a0/g, ' ')).filter((n) => !Number.isInteger(n)), [model.gain(c.a), model.gain(c.b)]); });
  model.GAMES.strip.list.forEach((c, i) => {
    const svg = model.picture('strip', c, true), get = (k) => poly(tags(svg, 'polyline', k + '" data-metal="\\w+')[0] || '') , T = [...svg.matchAll(/<polyline class="(top|low)" data-metal="(\w+)" points="([^"]+)"/g)].map((m) => m[3].split(' ').map((p) => p.split(',').map(Number)));
    const end = T[0][30][1] - T[0][0][1]; assert.equal(Math.abs(end) < 0.1 ? 1 : end > 0 ? 2 : 0, OK.strip[i]);
    const d = length(T[0]) - length(T[1]); assert.equal(Math.abs(d) < 0.2 ? 'same' : d > 0 ? 'top' : 'low', ['low', 'same', 'top', 'top'][i]);
  });
  model.GAMES.water.list.slice(0, 3).forEach((c, i) => { const m = ends(tags(model.picture('water', c, true), 'path', 'move')[0]); assert.equal(m.y2 < m.y1 ? 2 : 0, OK.water[i]); });
  const svg = model.picture('water', model.GAMES.water.list[3], true), peak = circles(svg, 'peak')[0], curve = poly(tags(svg, 'polyline', 'curve')[0]); assert.equal(Math.min(...curve.map((p) => p[1])), peak.y); assert.equal(H.num(tags(svg, 'line', 'tick')[2], 'x1'), peak.x);
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => [null, p, (p + 1) % 3].forEach((k) => {
    const w = open(g); press(w, g + '-case', i); if (k !== null) press(w, g + '-pick', k);
    const say = (l) => (['ask-', 'msg-'].map((r) => w.role(r + g).text(l)).join(' | ') + ' | ' + H.svgWords(w.svg(), l)).replace(/\u00a0/g, ' ');
    out.push({ svg: w.svg(), vi: say('vi'), en: say('en') });
  })));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Questions ===== */
test('right places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8tx-chk1': 0, 'p8tx-p1': 0, 'p8tx-p2': 0, 'p8tx-p3': 0, 'p8tx-p4': 0, 'p8tx-a1': 0, 'p8tx-a2': 0 }); H.checkBalance(lesson);
  /* chk1 asks to read the chart of line 2, so it names the same volume and temperatures */
  H.checkSeenBefore(lesson, states(), 'p8tx-p4', (old, id) => id === 'p8tx-chk1' && old === 'chain 2');
});
test('what later questions ask stays out of the part before them', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v)), game = words(states().map((s) => [s.vi, s.en]));
  const rank = (words([S.hook, S.explore, chains[0]]) + game).match(/[Cc]hất khí|nở nhiều nhất|expands? (?:the )?most|rắn nở/); assert.equal(rank && rank[0], null, 'chk1: ranking of the states');
  const part = words([S.hook, S.explore, chains, S.why.blocks.filter((b) => b.kind), S.summary]) + game;
  const hit = part.match(/lạnh đi, (?:nó|băng)|khi lạnh, băng|nứt|crack|đông đặc|freezing|nắp|\blids?\b|khe rộng|wider gap|nitrogen|nhôm[–-]đồng/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Tốt lắm|Right|Correct|Great)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  assert.doesNotMatch(Q['p8tx-p1'].options[2].feedback.vi, /nhỏ đi|giảm/); assert.doesNotMatch(Q['p8tx-p4'].options[2].feedback.vi, /gấp đôi, không/); assert.doesNotMatch(JSON.stringify(Q['p8tx-a1'].options.slice(1)), /hẹp|narrower|kín khe/);
});
