'use strict';
/* p8-pressure: numbers recomputed, pictures measured from the SVG, five guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-pressure', WIDGET = ID + '/sand';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, m = KL.widgets[WIDGET].model;
const raw = H.readLesson(), lesson = JSON.parse(JSON.stringify(raw).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const data = (x) => JSON.parse(JSON.stringify(x));
const same = (a, b, msg) => assert.deepEqual(data(a), data(b), msg);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);
const nums = (s) => H.numbersIn(s);
/** all strings of one language, svg words included */
function words(o, l, out = []) {
  if (typeof o === 'string') { if (o.startsWith('<svg')) out.push(H.svgWords(o, l)); return out; }
  if (o && typeof o === 'object') { if (typeof o[l] === 'string') out.push(o[l]); else Object.values(o).forEach((v) => words(v, l, out)); }
  return out;
}
const figures = H.allSvgs(S).filter((f) => !/<image /.test(f[1]));
const tags = (svg, cls) => [...svg.matchAll(/<(?:rect|line|path)\b([^>]*)\/>/g)].map((x) => x[1]).filter((t) => (H.attr(t, 'class') || '').split(' ').includes(cls));

test('schema, version, ids and places that children\'s progress depends on', () => {
  same(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 7); assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3); assert.equal(S.explore.widget, WIDGET);
  assert.deepEqual(Object.keys(Q), ['c-double', 'c-convert', 'p-meaning', 'p-stack', 'p-error', 'p-sort', 'p-order', 'p-box', 'p-foot', 'p-friction', 'a-feet', 'a-ski', 'a-pin', 'a-density']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), ['faces', 'explain', 'stack', 'same-p', 'deepest'].map((t) => [t, true]));
  assert.deepEqual(S.review.cards.map((c) => c.id), ['force', 'pressure', 'units', 'brick', 'myth-force', 'raise', 'lower', 'one-foot']);
  assert.deepEqual(S.summary.links.map((l) => l.lesson).sort(), ['p7-friction', 'p8-density']);
});

test('model: weight, p = F/S, cm² to m², the nine old setups, number text', () => {
  assert.equal(m.weight(3), 30); assert.equal(m.weight(50), 500);
  [[30, 0.02, 1500], [30, 0.01, 3000], [30, 0.005, 6000], [0, 1, 0]].forEach(([F, A, p]) => assert.equal(m.pressure(F, A), p));
  [0, -1, NaN, undefined].forEach((A) => assert.ok(Number.isNaN(m.pressure(30, A)))); [NaN, undefined, Infinity].forEach((F) => assert.ok(Number.isNaN(m.pressure(F, 0.02))));
  [1, 50, 200, 12345].forEach((x) => near(m.m2ToCm2(m.cm2ToM2(x)), x, 1e-6)); assert.equal(m.cm2ToM2(10000), 1);
  same(m.FACES.map((f) => [f.id, f.w, f.d, f.h]), [['big', 20, 10, 5], ['mid', 20, 5, 10], ['small', 10, 5, 20]]);
  assert.equal(m.area('top'), null); assert.equal(m.deepestFace(), 'small');
  const want = { big: 1500, mid: 3000, small: 6000 };
  Object.keys(want).forEach((id) => [1, 2, 3].forEach((n) => { const r = m.brick(id, n); assert.equal(r.p, want[id] * n); assert.equal(r.F, 30 * n); near(r.p * r.S, r.F, 1e-9); }));
  [0, 4, 1.5, '2', undefined].forEach((n) => assert.equal(m.brick('big', n), null)); assert.equal(m.brick('top', 1), null);
  same(m.setups().map((x) => x.p), [1500, 3000, 3000, 4500, 6000, 6000, 9000, 12000, 18000]);
  assert.equal(m.sinkDepth(1500), 9); [0, -5, NaN, null].forEach((p) => assert.equal(m.sinkDepth(p), 0));
  assert.equal(m.num(18000, 'vi'), '18 000'); assert.equal(m.num(18000, 'en'), '18,000'); assert.equal(m.num(6000, 'en'), '6000'); assert.equal(m.num(22.5, 'vi'), '22,5'); assert.equal(m.num(12500.5, 'en'), '12,500.5');
});

test('why: one idea a line with its own picture, curriculum points kept, short words', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type + (b.kind || '')), ['text', 'chain', 'chain', 'check', 'chain', 'calloutmyth', 'check', 'calloutmyth', 'figure', 'chain', 'calloutmodel']);
  assert.deepEqual(chains.map((b) => b.items.length), [3, 3, 2, 3]); assert.equal(new Set(lines.map((i) => i.svg)).size, 11);
  [/vuông góc với mặt bàn.*áp lực/, /không phải lúc nào cũng hướng xuống/, /Không phải lực nào cũng là áp lực/, /càng nhỏ thì gạch lún càng sâu/, /mỗi ô chịu 7,5 N/, /p = F\/S.*pascal \(Pa\)/, /10 000 cm².*0,02 m²/, /p = 1500 Pa/, /Lưỡi dao sắc/, /Ván trượt tuyết.*Bánh xích/, /tăng F hoặc giảm S/].forEach((re, i) => assert.match(lines[i].text.vi, re));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
  assert.doesNotMatch(S.hook.reveal.vi + S.hook.reveal.en, /\d/, 'no numbers in the reveal');
});

test('numbers: no-break spaces in Vietnamese, comma thousands in English', () => {
  const noSvg = data(JSON.parse(JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' ? undefined : v))));
  const vi = words(noSvg, 'vi').concat(noSvg.steps.practice.questions.concat(noSvg.steps.apply.questions).flatMap((q) => (q.commonErrors || []).map((e) => e.feedback.vi)));
  assert.deepEqual(vi.filter((s) => /\d (?:N|Pa|cm²|m²|cm|kg)(?![\p{L}\d²³])|\d \d{3}(?!\d)/u.test(s)), []);
  assert.deepEqual(words(lesson, 'en').filter((s) => /\d \d{3}(?!\d)/.test(s)), []);
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8'); assert.match(src, /openstax\.org/);
});

/* ================= Answers ================= */
test('numeric and mcq answers recomputed from the prompts', () => {
  const p = (F, cm2) => F / (cm2 / 10000);
  let [FA, SA, FB, SB] = nums(Q['c-double'].prompt.en); near(p(FA, SA), 2000, 1e-6); near(p(FB, SB), 3000, 1e-6); assert.match(Q['c-double'].options[0].text.en, /^B's/); assert.ok(FB < FA);
  const conv = nums(Q['c-convert'].prompt.en)[0]; assert.deepEqual(Q['c-convert'].options.map((o) => nums(o.text.en)[0]), [conv / 100, conv / 10000, conv / 1000]);
  let q = Q['p-box']; const [F, a, b] = nums(q.prompt.en); near(p(F, a * b), q.answer, 1e-6); assert.equal(q.answer, 1000);
  [F / (a * b), F / (a * b / 100), F * a * b, F * a * b / 10000].forEach((v, i) => near(q.commonErrors[i].value, v, 1e-9));
  q = Q['a-feet']; near(p(500, 400), q.answer, 1e-6); [500 / 400, 500 / 4, 500 / 0.4, 500 * 400, 500 / 0.02].forEach((v, i) => near(q.commonErrors[i].value, v, 1e-6)); assert.deepEqual(nums(q.prompt.en), [50, 500, 400]);
  ['p-box', 'a-feet'].forEach((id) => Q[id].commonErrors.forEach((e) => assert.ok(Math.abs(e.value - Q[id].answer) > Q[id].tolerance)));
  const FS = Q['p-order'].items.map((it) => nums(it.text.en)), ps = FS.map(([f, s]) => Math.round(f / s)); assert.deepEqual(ps, [80, 2000, 5000, 20000]);
  [0, 1].forEach((k) => [1, -1].forEach((d) => assert.notDeepEqual([...FS].sort((x, y) => d * (x[k] - y[k])), FS, 'neither force nor area alone gives the order')));
  const [limit, W] = nums(Q['a-ski'].prompt.en); Q['a-ski'].options.forEach((o) => { const v = Math.round(W / nums(o.text.en)[0]); assert.equal(!!o.correct, v <= limit); assert.ok(o.feedback.en.includes(v + ' Pa') && o.feedback.vi.includes(v + ' Pa')); });
  near(1.8 * 10 / 0.01, 1800, 1e-9); assert.match(Q['p-error'].options[0].feedback.en, /1800 Pa/); near(8000 / 10000, 0.8, 1e-12);
  const [x, y, z, kg] = nums(Q['a-density'].prompt.en); assert.equal(nums(Q['a-density'].options[1].text.en)[0], kg * 1000 / (x * y * z) * 1000);
  assert.deepEqual(Q['p-sort'].items.map((i) => i.bucket), ['up', 'up', 'up', 'down', 'down', 'down', 'down', 'down']);
});

/* ================= Drawings ================= */
test('lesson pictures to scale: bricks, faces, dents proportional to p', () => {
  let bricks = 0, sinks = 0;
  figures.forEach(([where, svg]) => {
    const list = [...svg.matchAll(/<rect class="brick brick-(\w+)"([^>]*)\/>/g)];
    list.forEach((t) => { const f = m.face(t[1]); bricks++; assert.equal(H.num(t[2], 'data-w'), f.w); near(H.num(t[2], 'width') / f.w, H.num(t[2], 'height') / f.h, 1e-6, where); });
    tags(svg, 'sink').forEach((t) => {
      sinks++; const p = m.brick(H.attr(t, 'data-face'), H.num(t, 'data-n')).p, dep = H.num(t, 'y2') - H.num(t, 'y1');
      assert.equal(H.num(t, 'data-p'), p); near(dep, p * 0.006, 1e-6, where);
    });
    const feet = tags(svg, 'footprint'); feet.forEach((t) => near(H.num(t, 'width') * H.num(t, 'height') / H.num(t, 'data-cm2'), H.num(feet[0], 'width') * H.num(feet[0], 'height') / H.num(feet[0], 'data-cm2'), 1e-6, where));
  });
  assert.ok(bricks >= 15 && sinks >= 12);
  /* the cells picture: 30 N shared by 4, 2 and 1 cells of 50 cm² */
  const cells = tags(lines[4].svg, 'footprint').map((t) => H.num(t, 'data-cm2') / 50); assert.deepEqual(cells, [4, 2, 1]);
  cells.forEach((k) => assert.ok(nums(H.svgWords(lines[4].svg, 'en')).includes(30 / k)));
  /* 1 m²: the face is 2 of 100 squares */
  const g = lines[6].svg, big = g.match(/<rect[^>]*fill="#eff6ff"[^>]*>/)[0], foot = tags(g, 'footprint')[0];
  near(H.num(big, 'width') * H.num(big, 'height') / (H.num(foot, 'width') * H.num(foot, 'height')), 10000 / 200, 1e-6); assert.match(H.svgWords(lines[7].svg, 'en'), /30\/0\.02 = 1500 Pa/); assert.equal(30 / 0.02, 1500);
  const st = S.why.blocks.find((b) => b.type === 'figure'); assert.deepEqual(tags(st.svg, 'sink').map((t) => H.num(t, 'data-p')), [60 / 0.02, 30 / 0.005]);
  /* force arrows start at a dot on the pressed surface */
  [[0, 'cy', 140], [1, 'cx', 300], [2, 'cy', 170]].forEach(([i, k, v]) => assert.equal(H.num(lines[i].svg.match(/<circle ([^>]*)data-role="point"/)[1], k), v));
});

/* ================= Widget ================= */
const GAMES = ['face', 'force', 'stack', 'same', 'life'], TASKS = ['faces', 'explain', 'stack', 'same-p', 'deepest'];
const OK = { face: [0, 1, 1, 2], force: [1, 1, 2, 2], stack: [0, 0, 2, 2], same: [1, 1, 0, 0], life: [2, 1, 1, 0] };
const press = (w, role, v) => { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b, role + ' ' + v); b.dispatch('click'); return b; };
const play = (w, g, i, p) => { press(w, g + '-case', i); return press(w, g + '-pick', p); };
const open = (g) => { const w = H.mount(); press(w, 'mode', g); return w; };
const msg = (w, g, l) => w.role('msg-' + g).text(l || 'vi').replace(/\u00a0/g, ' ');
const AREA = { big: 200, mid: 100, small: 50 }, P = (s) => 30 * s[1] / AREA[s[0]];   // N on 1 cm²

test('widget: right places follow from physics worked out here', () => {
  ['face', 'stack'].forEach((g) => m.GAMES[g].list.forEach((c, i) => { const d = P(c.a) - P(c.b); assert.equal(Math.abs(d) < 1e-9 ? 1 : d > 0 ? 0 : 2, OK[g][i], c.id); }));
  m.GAMES.same.list.forEach((c, i) => assert.deepEqual(data(c.ask).map((k) => Math.abs(P([c.b, k]) - P(c.a)) < 1e-9), [0, 1, 2].map((k) => k === OK.same[i]), c.id));
  /* surfaces: wall on the right, table top, 30° slope going down to the right, ceiling: only the right arrow is perpendicular to it and points into it */
  const along = [90, 0, 30, 0], inside = [0, 90, 90, 270], cos = (a, b) => Math.cos((a - b) * Math.PI / 180);
  m.GAMES.force.list.forEach((c, i) => assert.deepEqual(data(c.dirs).map((d) => Math.abs(cos(d, along[i])) < 1e-9 && cos(d, inside[i]) > 0), [0, 1, 2].map((k) => k === OK.force[i]), c.id));
  m.GAMES.life.list.forEach((c, i) => { assert.equal(c.dent[1] > c.dent[0], OK.life[i] !== 2, c.id); });
  GAMES.forEach((g) => m.GAMES[g].list.forEach((c, i) => assert.equal(m.answer(g, c), OK[g][i])));
  /* "more bricks" alone or "smaller face" alone does not finish the stacking game; the same number of bricks is never right in "same" */
  [(c) => c.a[1] - c.b[1], (c) => AREA[c.b[0]] - AREA[c.a[0]]].forEach((rule) => assert.ok(m.GAMES.stack.list.filter((c, i) => 1 - Math.sign(rule(c)) === OK.stack[i]).length < m.NEED));
  m.GAMES.same.list.forEach((c, i) => assert.notEqual(c.ask[OK.same[i]], c.a[1]));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => {
    press(w, g + '-case', i); assert.doesNotMatch(msg(w, g), /Đúng\.|Chưa đúng/); assert.doesNotMatch(w.svg(), /class="(?:lit|square)"/); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /mỗi ô/);
    if (g === 'life') assert.equal(tags(w.svg(), 'dent').length, 1, 'only the dent before the change'); else assert.equal(tags(w.svg(), 'dent').length, 0);
    if (g !== 'force') assert.match(w.svg(), />\?</);
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the words say completes each task', () => {
  S.explore.tasks.forEach((t, k) => { assert.match(t.text.vi, /đoán đúng 3 câu/); assert.ok(t.text.vi.startsWith('Trò ' + m.GAMES[GAMES[k]].tab.vi)); assert.ok(t.text.en.startsWith(m.GAMES[GAMES[k]].tab.en)); });
  const w = H.mount();
  GAMES.forEach((g, k) => { press(w, 'mode', g); play(w, g, 0, OK[g][0]); play(w, g, 0, OK[g][0]); play(w, g, 1, OK[g][1]); assert.equal(w.calls.length, k, 'the same case does not count twice'); play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, TASKS.slice(0, k + 1)); play(w, g, 2, OK[g][2]); assert.equal(w.calls.length, k + 1); });
  press(w, 'mode', 'same'); assert.equal(press(w, 'same-case', 1).getAttribute('data-mark'), 'ok'); assert.match(msg(w, 'same'), /bên A chịu 30 N, mỗi ô bên B chịu 30 N/);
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
  const most = (a, n) => { const R = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { R.push(a.map((_, i) => (s + d * i) % n)); R.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => R.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...R.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < m.NEED, g)); assert.equal(new Set(GAMES.map((g) => String(OK[g]))).size, 5); assert.ok(most([0, 1, 2, 0], 3) >= 3, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 5 + 5 * 7);
  w = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { press(w, 'face-case', i); [0, 1, 2].forEach((p) => press(w, 'face-pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK.face.forEach((p, i) => play(w, 'face', i, p)); assert.deepEqual(w.calls, []);
});
test('widget pictures: bricks and cells to scale, dents proportional to p, the red arrow at right angles', () => {
  const check = (svg, sides) => {
    assert.deepEqual(tags(svg, 'dent').map((t) => H.num(t, 'data-depth')), sides.map((s) => P(s) * 60)); assert.equal(tags(svg, 'brick').length, sides[0][1] + sides[1][1]);
    tags(svg, 'brick').forEach((t) => { near(H.num(t, 'width'), 4 * H.num(t, 'data-w'), 1e-9); near(H.num(t, 'height'), 4 * H.num(t, 'data-h'), 1e-9); });
    assert.equal(tags(svg, 'cell').length, (AREA[sides[0][0]] + AREA[sides[1][0]]) / 50); tags(svg, 'cell').forEach((t) => assert.deepEqual([H.num(t, 'width'), H.num(t, 'height')], [30, 15]));
    sides.forEach((s) => assert.ok(nums(H.svgWords(svg, 'en')).includes(P(s) * 50)));
  };
  ['face', 'stack'].forEach((g) => m.GAMES[g].list.forEach((c) => check(m.picture(g, c, true, 0), [c.a, c.b])));
  m.GAMES.same.list.forEach((c) => c.ask.forEach((k, i) => check(m.picture('same', c, true, i), [c.a, [c.b, k]])));
  m.GAMES.force.list.forEach((c) => {
    const v = tags(m.picture('force', c, true, 0), 'lit')[0].match(/d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)/).slice(1).map(Number); assert.deepEqual(v.slice(0, 2), data(c.at));
    near(v[2] - v[0], 74 * Math.cos(c.into * Math.PI / 180), 0.02); near(v[3] - v[1], 74 * Math.sin(c.into * Math.PI / 180), 0.02);
  });
  const slope = m.picture('force', m.GAMES.force.list[2], false).match(/<polygon points="([\d.]+),([\d.]+) ([\d.]+),([\d.]+)/).slice(1).map(Number); near(Math.atan2(slope[3] - slope[1], slope[2] - slope[0]) * 180 / Math.PI, 30, 0.05);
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
  H.rule91Negatives(); figures.forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ================= Questions ================= */
test('right places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'c-double': 0, 'c-convert': 1, 'p-meaning': 0, 'p-stack': 0, 'p-error': 0, 'p-foot': 0, 'p-friction': 0, 'a-ski': 0, 'a-pin': 0, 'a-density': 1 }); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'p-friction');
});
test('what later questions ask stays out of the part before them', () => {
  const part = ['vi', 'en'].map((l) => words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary], l).join(' ; ') + states().map((s) => s[l]).join(' ; ')).join(' ; ');
  const hit = part.match(/gấp đôi|doubles|co một chân|one foot|bên cạnh|beside|ma sát trượt|sliding friction|ống hút|straw|giày gót|heel|ba lô|backpack|móng nhà|foundation|máy cày|tractor|mũi đinh|mũ đinh/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with praise', () => {
  Object.values(Q).filter((q) => q.type === 'mcq').forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Tốt lắm|Right|Correct|Exactly|Great|Yes)/); else assert.ok(o.feedback[l] && !H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
  })));
  const wrong = (id) => JSON.stringify(Q[id].options.filter((o) => !o.correct).map((o) => o.feedback));
  assert.doesNotMatch(wrong('p-friction'), /gần như|hardly/); assert.doesNotMatch(wrong('p-error'), /1[,.]8/); assert.doesNotMatch(wrong('p-foot'), /lớn lên|bigger/); assert.doesNotMatch(wrong('p-stack'), /bấy nhiêu|same factor/); assert.doesNotMatch(wrong('a-pin'), /p lớn|big p|như nhau|the same/);
});
