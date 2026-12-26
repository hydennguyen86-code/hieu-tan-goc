'use strict';
/* p8-lever: numbers recomputed, pictures measured from the SVG, three games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-lever', WIDGET = ID + '/lever-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, m = KL.widgets[WIDGET].model;
const raw = H.readLesson(), lesson = JSON.parse(JSON.stringify(raw).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);
const texts = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
/** all strings of one language, svg words included */
function words(o, l, out = []) {
  if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(...[...o.matchAll(/<text\b([^>]*)>([^<]*)</g)].filter((t) => H.attr(t[1], 'class') !== (l === 'vi' ? 'en' : 'vi')).map((t) => t[2])); return out; }
  if (o && typeof o === 'object') { if (typeof o[l] === 'string') out.push(o[l]); else Object.values(o).forEach((v) => words(v, l, out)); }
  return out;
}
/* straight arrows of KL.svg.arrow */
const arrows = (svg) => [...svg.matchAll(/<path (?:class="([\w-]+)" )?d="M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) M[^"]*"([^>]*)\/>/g)].map((a) => { const p = a.slice(2, 6).map(Number); return { cls: a[1], x1: p[0], y1: p[1], x2: p[2], y2: p[3], len: Math.hypot(p[2] - p[0], p[3] - p[1]), dashed: /dasharray/.test(a[6]) }; });
const forces = (svg) => arrows(svg).filter((a) => a.x1 === a.x2 && !a.dashed).sort((a, b) => a.x1 - b.x1);
const line = (svg, cls) => { const t = svg.match(new RegExp('<line class="' + cls + '"([^>]*)/>')); return t && ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(t[1], k)); };
const len = (s) => Math.hypot(s[2] - s[0], s[3] - s[1]);
/** distance from a point to the line through segment g */
const off = (g, x, y) => Math.abs((g[2] - g[0]) * (y - g[1]) - (g[3] - g[1]) * (x - g[0])) / len(g);

test('schema, version, ids, old model functions', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 10); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c-arm', 'p-through', 'p-double', 'p-balance', 'p-direction', 'p8-lev-whatif-left-closer', 'a-door', 'a-wheelbarrow', 'p8-lev-apply-park-seesaw']);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['pivot', 'distance', 'zero', 'balance', 'gain']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['zero', true], ['far', true], ['balance', true]]);
  assert.equal(m.arm(0.4, 0), 0); assert.equal(m.arm(0.4, 90), 0.4); near(m.arm(0.4, 30), 0.2, 1e-12);
  assert.equal(m.moment(6, 0), 0); near(m.needed(6, 0.2, 0.3), 4, 1e-12); assert.equal(m.needed(6, 0.2, 0), null);
  [0, 0.1, 0.2, 0.3, 0.4].forEach((d) => { const net = Math.round(100 * (4 * d - 1.2)); assert.equal(m.balance(6, 0.2, 4, d).turn, net < 0 ? 'left' : net > 0 ? 'right' : 'level'); });
});

test('why: one idea a line with its own picture, curriculum points kept, short words, no-break spaces', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type + (b.kind || '')), ['chain', 'check', 'calloutmyth', 'chain', 'calloutmodel', 'calloutmyth', 'chain']);
  assert.deepEqual(chains.map((b) => b.items.length), [4, 2, 3]); assert.equal(new Set(lines.map((i) => i.svg)).size, 9);
  [/xa bản lề thì cửa dễ quay hơn/, /khoảng cách vuông góc từ O tới giá của lực/, /M = F · d \(N·m\) đo tác dụng làm quay/, /giá của lực qua O thì d = 0/, /moment lớn hơn nên có xu hướng hạ xuống/, /Hai moment đều bằng 2 N·m/, /Đổi hướng lực/, /Lợi về lực.*tay phải đi xa hơn/, /Lợi về đường đi/].forEach((re, i) => assert.match(lines[i].text.vi, re));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14)); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
  const noSvg = JSON.parse(JSON.stringify(raw.steps, (k, v) => (k === 'svg' ? undefined : v))); assert.deepEqual(words(noSvg, 'vi').filter((s) => /\d (?:N·m|N|m)(?![\p{L}\d])/u.test(s)), []);
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8'); assert.match(src, /openstax\.org/); assert.match(src, /Cửa gỗ nâu hai cánh đang hé mở/); assert.doesNotMatch(src, /hành lang|hallway/);
  assert.match(S.apply.mission.vi, /đừng để ngón tay vào khe bản lề/); assert.doesNotMatch(texts(lesson), /đứng lên (?:thanh|đòn)|nâng (?:bạn|người)|giảm ma sát lăn|stand on (?:the|a) (?:bar|lever)|reduces rolling/i);
});

test('answers recomputed', () => {
  const opt = (id) => Q[id].options.map((o) => o.text.en), d = 0.2;
  assert.ok(m.moment(60, m.arm(d, 0)) < m.moment(20, d)); assert.ok(m.moment(60, d) > m.moment(20, d) && m.moment(60, d) > m.moment(20, d / 2));
  assert.deepEqual(opt('p-balance').map((s) => m.balance(6, 0.2, 4, parseFloat(s)).turn), ['level', 'left', 'right']);
  /* p-direction: signed moments x · Fy with x < 0 and up positive; negative = clockwise */
  const down = -0.5 * -(1.5 / 0.5), up = -0.5 * (2.5 / 0.5); assert.ok(down + up < 0); assert.match(opt('p-direction')[0], /^Clockwise/); ['vi', 'en'].forEach((l) => assert.doesNotMatch(Q['p-direction'].prompt[l], /kim đồng hồ|clockwise/i));
  assert.equal(m.balance(12, 0.15, 9, 0.2).turn, 'level'); assert.equal(m.balance(12, 0.1, 9, 0.2).turn, 'right');
  assert.ok(m.arm(1, 90) > m.arm(1, 45) && m.arm(1, 45) > m.arm(1, 0)); assert.equal(m.arm(1, 0), 0);
  [80, 150].forEach((P) => near(m.needed(P, 0.3, 1.2) / m.needed(P, 0.6, 1.2), 1 / 2, 1e-12));
  assert.deepEqual(opt('p8-lev-apply-park-seesaw').map(parseFloat), [500 * 1.2 / 300, 300 * 1.2 / 500, 1.2]);
  /* every product written in the lesson is true, one multiplication sign per language */
  ['vi', 'en'].forEach((l) => {
    const all = words(lesson, l), p = [...H.plain(all.join(' ; ')).matchAll(/(\d+(?:\.\d+)?) [·×] (\d+(?:\.\d+)?) = (\d+(?:\.\d+)?)(?![\d.]| [·×])/g)];
    assert.ok(p.length >= 10, l + p.length); p.forEach((x) => near(x[1] * x[2], +x[3], 1e-9, x[0]));
    all.forEach((s) => assert.doesNotMatch(s, l === 'vi' ? /[\dF] × / : /\d · \d|F · d/));
  });
  ['216', '360', '600'].forEach((n) => assert.ok(Q['p8-lev-apply-park-seesaw'].explain.vi.includes(n)));
});

test('lesson figures: arrows and distances to scale, c-arm recomputed, wheelbarrow, tools', () => {
  const check = (svg, list) => { assert.deepEqual(forces(svg).map((a) => a.len), list.map((f) => 4 * f)); forces(svg).forEach((a) => assert.equal(a.y2, 107)); };
  check(lines[4].svg, [10, 5]); check(lines[5].svg, [10, 5]); check(Q['p8-lev-whatif-left-closer'].figure.svg, [12, 9]);
  assert.deepEqual([...lines[5].svg.matchAll(/M(\d+),163H(\d+)/g)].map((x) => x[2] - x[1]), [70, 140]);
  let svg = lines[2].svg; assert.equal(forces(svg)[0].len, 15 * 3); assert.equal(forces(svg)[0].x1 - 60, 0.5 * 500); assert.match(svg, /M60,132H310/); near(15 * 0.5, 7.5, 1e-12); assert.match(H.svgWords(svg, 'en'), /15 × 0\.5 = 7\.5 N·m/);
  let f = forces(lines[6].svg); near(f[0].len * (186 - f[0].x1), f[1].len * (f[1].x1 - 186), 0.6 * 128, 'seesaw balances');
  /* tools: load nearer O than the hand in the nutcracker, farther in the tweezers; the hand squeezes inward */
  [7, 8].forEach((i) => { const h = arrows(lines[i].svg).filter((a) => a.cls === 'hand'), load = H.num(lines[i].svg.match(/<circle class="load"([^>]*)/)[1], 'cx'); assert.equal(h.length, 2); assert.ok(h[0].y2 > h[0].y1 && h[1].y2 < h[1].y1); assert.equal(load < h[0].x1, i === 7); });
  svg = Q['c-arm'].figure.svg; const a = line(svg, 'seg-a'), b = line(svg, 'seg-b'), c = line(svg, 'seg-c'), g = line(svg, 'force-line'), F = arrows(svg)[0];
  near((a[2] - a[0]) * (g[2] - g[0]) + (a[3] - a[1]) * (g[3] - g[1]), 0, 0.002 * len(a) * len(g)); [[a[2], a[3]], [c[2], c[3]], [F.x2, F.y2]].forEach((p) => near(off(g, p[0], p[1]), 0, 0.2));
  near(len(a), m.arm(len(b), 30), 0.2); assert.ok(len(a) < len(c) && len(c) < len(b)); ['a', 'b', 'c'].forEach((k) => assert.match(svg, new RegExp('class="seg-' + k + '"[^>]*stroke="#475569"')));
  const wb = Q['a-wheelbarrow'].figure.svg, ox = +wb.match(/class="axle" cx="(\d+)"/)[1], spots = [...wb.matchAll(/<rect class="spot" x="(\d+)" y="\d+" width="(\d+)"/g)].map((x) => +x[1] + x[2] / 2 - ox);
  assert.equal(spots[0] / spots[1], 0.5); assert.equal((forces(wb)[0].x1 - ox) / spots[0], 4); assert.doesNotMatch(Q['a-wheelbarrow'].figure.alt.vi, /gần|nhẹ/);
  svg = Q['p8-lev-whatif-left-closer'].figure.svg; assert.deepEqual(arrows(svg).filter((r) => r.x1 === r.x2).map((r) => (r.x1 - 200) / 400).sort(), [-0.1, -0.15, 0.2]); assert.match(svg, /M38,113H362/, 'drawn level'); assert.match(svg, />\?</);
  svg = Q['p8-lev-apply-park-seesaw'].figure.svg; assert.match(svg, /<circle cx="370" cy="140"/, 'sister off the beam'); ['M184,205V213H324V205', 'M36,205V213H176V205', '>d = ?<', 'Hình không theo tỉ lệ'].forEach((t) => assert.ok(svg.includes(t), t)); assert.doesNotMatch(svg, />2 m</);
});

/* ===== Widget ===== */
const GAMES = ['turn', 'pair', 'level'], TASKS = ['zero', 'far', 'balance'], OK = { turn: [0, 1, 1, 2], pair: [2, 1, 1, 0], level: [2, 2, 1, 1] };
const press = (w, role, v) => { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b, role + ' ' + v); b.dispatch('click'); return b; };
const play = (w, g, i, p) => { press(w, g + '-case', i); return press(w, g + '-pick', p); };
const open = (g) => { const w = H.mount(); press(w, 'mode', g); return w; };
const msg = (w, g, l) => w.role('msg-' + g).text(l || 'vi').replace(/\u00a0/g, ' ');

test('widget: right places follow from physics worked out here', () => {
  m.GAMES.turn.list.forEach((c, i) => { const a = c.dir * Math.PI / 180, cross = c.at * Math.sin(a) * c.force; assert.equal(Math.abs(cross) < 1e-6 ? 1 : cross > 0 ? 2 : 0, OK.turn[i], c.id); });
  m.GAMES.pair.list.forEach((c, i) => { const d = Math.round(1000 * (c.a[0] * c.a[1] - c.b[0] * c.b[1])); assert.equal(d > 0 ? 0 : d < 0 ? 2 : 1, OK.pair[i], c.id); });
  m.GAMES.level.list.forEach((c, i) => assert.deepEqual(plainObj(c.ask).map((k) => k * c.right === c.left[0] * c.left[1]), [0, 1, 2].map((k) => k === OK.level[i]), c.id));
  GAMES.forEach((g) => m.GAMES[g].list.forEach((c, i) => assert.equal(m.answer(g, c), OK[g][i])));
  /* neither "the larger force" nor "the longer distance" is enough in the second game */
  [0, 1].forEach((k) => assert.ok(m.GAMES.pair.list.filter((c, i) => (c.a[k] > c.b[k] ? 0 : 2) === OK.pair[i]).length < m.NEED));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => {
    press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:ghost|move|action|arm)"/); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /N·m|d = 0/); assert.doesNotMatch(msg(w, g), /Đúng\.|Chưa đúng/);
    if (g === 'level') { const b = line(w.svg(), 'bar'); assert.equal(b[1], b[3]); assert.ok([...w.svg().matchAll(/class="right" x="[\d.]+" y="([\d.]+)"/g)].every((x) => +x[1] > 200), 'red weights still on the floor'); }
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the words say completes each task', () => {
  S.explore.tasks.forEach((t, k) => { assert.match(t.text.vi, /đoán đúng 3 câu/); assert.ok(t.text.vi.startsWith('Trò ' + m.GAMES[GAMES[k]].tab.vi)); assert.ok(t.text.en.startsWith(m.GAMES[GAMES[k]].tab.en)); });
  const w = H.mount();
  GAMES.forEach((g, k) => { press(w, 'mode', g); play(w, g, 0, OK[g][0]); play(w, g, 0, OK[g][0]); play(w, g, 1, OK[g][1]); assert.equal(w.calls.length, k, 'the same case does not count twice'); play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, TASKS.slice(0, k + 1)); play(w, g, 2, OK[g][2]); assert.equal(w.calls.length, k + 1); });
  assert.equal(press(w, 'level-case', 0).getAttribute('data-mark'), 'ok'); assert.match(msg(w, 'level'), /3 · 2 = 6, bên phải 1 · 6 = 6/); assert.equal(line(w.svg(), 'bar')[1], line(w.svg(), 'bar')[3]);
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
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < m.NEED, g)); assert.equal(new Set(GAMES.map((g) => String(OK[g]))).size, 3); assert.ok(most([0, 1, 2, 0], 3) >= 3, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 3 + 3 * 7);
  w = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { press(w, 'turn-case', i); [0, 1, 2].forEach((p) => press(w, 'turn-pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK.turn.forEach((p, i) => play(w, 'turn', i, p)); assert.deepEqual(w.calls, []);
});
test('widget pictures: forces to scale, d perpendicular to the line of action, bar tilts to the larger side', () => {
  m.GAMES.turn.list.forEach((c, i) => {
    const svg = m.picture('turn', c, true, OK.turn[i]), g = line(svg, 'action'), a = line(svg, 'arm'), F = arrows(svg).find((x) => x.cls === 'force'), move = arrows(svg).find((x) => x.cls === 'move');
    near(F.len, c.force * 3, 0.1); near(off(g, F.x1, F.y1), 0, 0.2); near(off(g, F.x2, F.y2), 0, 0.2);
    if (OK.turn[i] === 1) { near(off(g, 70, 120), 0, 0.01); assert.ok(!a && !move); assert.match(svg, />d = 0</); return; }
    near((a[2] - a[0]) * (g[2] - g[0]) + (a[3] - a[1]) * (g[3] - g[1]), 0, 0.002 * len(a) * len(g)); near(len(a), off(g, 70, 120), 0.2); near(off(g, a[2], a[3]), 0, 0.2);
    assert.equal(move.y2 > move.y1 ? 2 : 0, OK.turn[i]); assert.equal(Math.sign(line(svg, 'ghost')[3] - 120), OK.turn[i] - 1);
  });
  m.GAMES.pair.list.forEach((c) => { const svg = m.picture('pair', c, true, 0), F = arrows(svg).filter((x) => x.cls === 'force'), said = H.numbersIn(H.svgWords(svg, 'en')); [c.a, c.b].forEach((p, k) => { near(F[k].len, p[0] * 3, 1e-9); near(F[k].x1 - 70, p[1] * 500, 1e-9); assert.ok(said.includes(Math.round(p[0] * p[1] * 10) / 10)); }); });
  m.GAMES.level.list.forEach((c) => c.ask.forEach((k, i) => { const svg = m.picture('level', c, true, i), b = line(svg, 'bar'), d = c.right * k - c.left[0] * c.left[1]; assert.equal(Math.sign(b[3] - b[1]), Math.sign(d)); assert.equal((svg.match(/class="right"/g) || []).length, c.right); assert.equal((svg.match(/class="left"/g) || []).length, c.left[0]);
    const say = m.GAMES.level.why(c, k); assert.match(say.vi, d === 0 ? /nằm ngang/ : d > 0 ? /Bên phải lớn hơn nên hạ xuống/ : /Bên trái lớn hơn nên hạ xuống/); }));
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((_, i) => [null, 0, 1, 2].forEach((k) => {
    const w = open(g); press(w, g + '-case', i); if (k !== null) press(w, g + '-pick', k);
    const say = (l) => (['ask-', 'msg-'].map((r) => w.role(r + g).text(l)).join(' | ') + ' | ' + H.svgWords(w.svg(), l)).replace(/\u00a0/g, ' ');
    out.push({ svg: w.svg(), vi: say('vi'), en: say('en') });
  })));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).filter((f) => !/<image /.test(f[1])).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Questions ===== */
test('right places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(Object.keys(Q).map((id) => [id, 0]))); H.checkBalance(lesson);
  /* c-arm asks for a letter marked in its own figure; "2 m" is also the tail of "0,2 m" and of its own "1,2 m": the exact seat distance is checked below */
  H.checkSeenBefore(lesson, states(), 'p-balance', null, /c-arm prints its own answer|park-seesaw: "2 m" already|park-seesaw prints its own answer/);
  const seat = (o) => (H.plain(texts(o)).match(/(?<![\d.])2 m(?![\p{L}])/u) || [])[0];
  assert.equal(seat([S.hook, S.explore, S.why, S.summary, S.practice, S.apply.questions.slice(0, 2), Q['p8-lev-apply-park-seesaw'].prompt, Q['p8-lev-apply-park-seesaw'].figure, states().map((s) => [s.vi, s.en])]), undefined); assert.equal(seat({ vi: 'ghế 2 m' }), '2 m');
});
test('what later questions ask stays out of the part before them', () => {
  const part = texts([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + texts(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/kim đồng hồ|clockwise|gấp đôi|doubles|vuông góc với mặt cửa|bao cát|sandbag|một nửa|\bhalf\b|60 N|nhẹ hơn phải ngồi/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with praise', () => {
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Tốt lắm|Right|Correct|Great)/); else if (id !== 'c-arm') assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  assert.doesNotMatch(JSON.stringify(Q['p8-lev-whatif-left-closer'].options.slice(1)), /1[,.]8|nhỏ hơn|drops/); assert.doesNotMatch(JSON.stringify(Q['a-wheelbarrow'].options[1].feedback), /gấp đôi|doubles|twice/); assert.doesNotMatch(JSON.stringify(Q['p8-lev-apply-park-seesaw'].options.slice(1)), /xa trục hơn|farther/);
});
