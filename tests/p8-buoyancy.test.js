'use strict';
/* p8-buoyancy: words, force arrows measured in the SVG, two guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-buoyancy', WIDGET = ID + '/float-sink';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, M = KL.widgets[WIDGET].model;
/* numbersIn reads "0,005" as thousands, so that one decimal gets a point here */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ').replace(/(?<!\d)0,005(?!\d)/g, '0.005')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);
const spaces = (s) => s.replace(/\u00a0/g, ' ');

/* ---------- drawings read back ---------- */
const tagsOf = (svg, cls) => [...svg.matchAll(new RegExp('<\\w+ class="' + cls + '"([^>]*)/>', 'g'))].map((m) => m[1]);
const box = (svg, cls, i) => { const t = tagsOf(svg, cls)[i || 0], x = H.num(t, 'x'), y = H.num(t, 'y'), w = H.num(t, 'width'), h = H.num(t, 'height'); return { x: x + w / 2, y: y + h / 2, w, h, top: y, bottom: y + h }; };
/** Arrows of a class: a line and the head right after it; tail, tip, whole length, up or down. */
function arrows(svg, cls) {
  return [...svg.matchAll(new RegExp('<line class="' + cls + '"([^>]*)/><polygon points="([^" ]+)', 'g'))].map((m) => {
    const tail = { x: H.num(m[1], 'x1'), y: H.num(m[1], 'y1') }, tip = { x: +m[2].split(',')[0], y: +m[2].split(',')[1] };
    assert.equal(tail.x, tip.x, 'vertical'); return { tail, tip, len: Math.abs(tip.y - tail.y), up: tip.y < tail.y };
  });
}
const one = (svg, cls) => { const a = arrows(svg, cls); assert.equal(a.length, 1, 'one arrow ' + cls); return a[0]; };

test('schema, version, ids', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4); assert.equal(S.explore.widget, WIDGET);
  assert.deepEqual(Object.keys(Q), ['chk1', 'chk2', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'p8bu-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5, 6].map((n) => 'p8bu-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['float', true], ['sink', true], ['switch', true]]);
});

test('pure model: F_A = d*V, P = 10*D*V, float or sink, part under water', () => {
  assert.equal(M.buoyant(10000, 120), 1.2); assert.equal(M.buoyant(8000, 100), 0.8); assert.equal(M.buoyant(10300, 100), 1.03);
  assert.equal(M.weight(600, 150), 0.9); assert.equal(M.weight(2700, 100), 2.7);
  assert.equal(M.floats(950, 920), false); assert.equal(M.floats(950, 1000), true);
  assert.equal(M.submergedFraction(600, 1000), 0.6); assert.equal(M.submergedFraction(2700, 1000), 1);
  assert.deepEqual(Object.keys(M.LIQUIDS).map((k) => M.LIQUIDS[k].D), [920, 1000, 1030]);
  near(M.sphereDepth(0.5), 0.5, 1e-6); const h = M.sphereDepth(0.95); near(h * h * (3 - 2 * h), 0.95, 1e-6);
  assert.deepEqual(Object.keys(M.tasksDone({})), []);
});

test('textbook line, sources, safety, links, why lines', () => {
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT · Bài 17/); ['cdc.gov/drowning', 'fao.org/4/y2774e', 'nsta.org'].forEach((x) => assert.ok(src.includes(x), x));
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-fluid-pressure', 'p8-density', 'p8-thermal-expansion']);
  const call = (k) => S.why.blocks.find((b) => b.kind === k).text;
  assert.match(call('warning').vi, /không thay được áo phao/); assert.match(call('warning').en, /not life jackets/); assert.match(call('myth').vi, /vật nặng luôn chìm/);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  assert.deepEqual(S.why.blocks.map((b) => b.type), ['chain', 'check', 'chain', 'callout', 'callout', 'check']);
  assert.deepEqual(chains.map((b) => b.items.length), [3, 3]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14)); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
  /* going up needs "fully under"; at rest the forces are equal */
  assert.match(lines[3].text.vi, /chìm hẳn.*lớn hơn trọng lượng P thì vật nổi lên/); ['vi', 'en'].forEach((l) => assert.match(lines[4].text[l], /F_A = P/));
  assert.match(S.review.cards[3].back.vi, /chìm hẳn: F_A > P.*Khi nổi yên trên mặt, F_A = P/);
  assert.doesNotMatch(JSON.stringify(lesson), /SGK|textbook/);
});

test('hook, why, summary and question figures: every arrow to scale from the right point', () => {
  const hook = S.hook.figure.svg; assert.equal(box(hook, 'scale-air').h / 30, 3); near(box(hook, 'scale-water').h / 30, 1.8, 1e-9);
  assert.doesNotMatch(H.svgWords(hook, 'vi') + S.hook.figure.alt.vi + S.hook.options.map((o) => o.text.vi).join(), /1,2/);
  /* 1: arrow length grows with the depth of the face it touches */
  let f = lines[0].svg; const b = box(f, 'press-block'), y0 = box(f, 'liquid').top, t = arrows(f, 'press-top'), u = arrows(f, 'press-bottom');
  assert.ok(t.length === 3 && u.length === 3); t.forEach((a) => { assert.ok(!a.up && a.tip.y === b.top); near(a.len / (b.top - y0), 0.36, 1e-6); }); u.forEach((a) => { assert.ok(a.up && a.tip.y === b.bottom); near(a.len / (b.bottom - y0), 0.36, 1e-6); });
  /* 2: 120 cm³ in the cylinder */
  near(box(lines[1].svg, 'displaced-water').h / 0.8, 120, 1e-9); assert.ok(one(lines[1].svg, 'block-fa').up);
  /* 3: F_A follows the volume of the legs and body under the surface */
  f = lines[2].svg; const pool = [0, 1].map((i) => box(f, 'pool', i)), w = arrows(f, 'wade-fa'), vol = (y) => 28 * (210 - Math.max(150, y)) + 44 * Math.max(0, 150 - y);
  pool.forEach((p, i) => { assert.equal(p.bottom, 210); near(w[i].len, vol(p.top) / 45, 1e-6); near(w[i].tail.y, (p.top + 210) / 2, 0.01); assert.ok(w[i].up); });
  /* 4 and 5: fully under both forces start at the centre; at rest 60% is under and the forces are equal */
  const held = (svg, name, ratio) => { const k = box(svg, name + '-block'), P = one(svg, name + '-p'), F = one(svg, name + '-fa'); assert.ok(k.top > box(svg, 'liquid').top); near(P.tail.y, k.y, 0.01); near(F.tail.y, k.y, 0.01); assert.ok(F.up && !P.up); near(P.len / F.len, ratio, 1e-6, name); };
  held(lines[3].svg, 'wood', 0.6); held(lines[3].svg, 'stone', 2); held(lines[4].svg, 'up', 0.6);
  assert.throws(() => held(lines[3].svg.replace('class="wood-p"', 'class="x"').replace('class="stone-p"', 'class="wood-p"'), 'wood', 0.6), 'negative');
  const rest = (svg, name, top) => { const k = box(svg, name + '-block'), P = one(svg, name + '-p'), F = one(svg, name + '-fa'); near((k.bottom - top) / k.h, 0.6, 1e-9, 'submerged share'); near(P.tail.y, k.y, 0.01); near(F.tail.y, (top + k.bottom) / 2, 0.01); near(P.len, F.len, 1e-9, 'at rest F_A = P'); };
  rest(lines[4].svg, 'rest', box(lines[4].svg, 'liquid', 1).top); rest(S.summary.keyPoints[1].svg, 'wood', box(S.summary.keyPoints[1].svg, 'liquid').top);
  near(one(S.summary.keyPoints[1].svg, 'stone-p').len / one(S.summary.keyPoints[1].svg, 'stone-fa').len, 2, 1e-9);
  f = Q['p8bu-p1'].figure.svg; near(one(f, 'conn-water').len / one(f, 'conn-oil').len, 10000 / 8000, 1e-9);
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], LISTS = [M.FREE, M.CHANGE];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, i, p) => { press(w, 'case', i); press(w, 'pick', p); };
const start = (g, edit) => { const w = H.mount(edit); press(w, 'game', g); return w; };
const says = (w, l) => spaces(w.says(l));

test('widget: right answers worked out here again; numbers in the words match', () => {
  /* game 1: compare the mass with the mass of the same volume of water, 1 g for each cm³ */
  M.FREE.forEach((c, i) => {
    const key = c.V > c.m ? 'up' : c.V < c.m ? 'down' : 'stay'; assert.equal(new Set(c.order).size, 3); assert.equal(c.order.indexOf(key), OK[0][i], c.id);
    ['vi', 'en'].forEach((l) => { const t = H.numbersIn(spaces(c.ask[l])).slice(0, 2); assert.deepEqual(t, /kg/.test(c.ask[l]) ? [c.m / 1000, c.V / 1000] : [c.m, c.id === 'box' ? c.V / 1000 : c.V], c.id); });
  });
  assert.deepEqual(Array.from(M.FREE, (c) => M.rightOf(c)).sort(), ['down', 'down', 'stay', 'up', 'up', 'up']);
  /* game 2: only d or the part under the surface can change the push */
  const D = { oil: 920, water: 1000, brine: 1030 }, F = (s) => Math.round(10 * D[s.liquid] * 300e-6 * s.under * 1000) / 1000;
  M.CHANGE.forEach((c, i) => { const d = F(c.to) - F(c.from); assert.equal(c.order.indexOf(d > 0 ? 'up' : d < 0 ? 'down' : 'same'), OK[1][i], c.id); assert.equal(new Set(c.order).size, 3);
    const diff = ['liquid', 'y', 'under', 'stand'].filter((k) => c.from[k] !== c.to[k]).filter((k, _, all) => !(k === 'y' && all.includes('under'))); assert.equal(diff.length, 1, c.id + ' one change');
    ['vi', 'en'].forEach((l) => { const n = H.numbersIn(spaces(c.why[l])); assert.ok(n.includes(F(c.to)), c.id); if (d) assert.ok(n.includes(F(c.from)), c.id); }); });
});
test('widget: nothing done and no result before the guess', () => {
  [0, 1].forEach((g) => { const w = start(g); LISTS[g].forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi)); assert.doesNotMatch(w.says('vi'), /Đúng\. |Chưa đúng/);
    if (!g) { assert.equal(arrows(w.svg(), 'free-fa').length, 0); assert.equal(tagsOf(w.svg(), 'obj').length, 1); }
    else { assert.equal(arrows(w.svg(), 'hang-fa').length, 1); assert.match(H.svgWords(w.svg(), 'vi'), /F_A = \?/); }
  }); assert.deepEqual(w.calls, []); });
  assert.match(start(0).says('vi'), /giả sử/); assert.match(start(0).says('en'), /assumed/);
});
test('widget: doing what the words say completes each task', () => {
  assert.match(S.explore.tasks[0].text.vi, /đúng 4 câu.*2 vật nổi lên/); assert.match(S.explore.tasks[1].text.vi, /4 câu trở lên.*2 vật chìm xuống/); assert.match(S.explore.tasks[2].text.vi, /Trò 2: đoán đúng 4 câu/);
  const w = H.mount(); [0, 2, 0, 4].forEach((i) => play(w, i, OK[0][i])); assert.deepEqual(w.calls, [], 'the same question does not count twice');
  play(w, 1, OK[0][1]); assert.deepEqual(w.calls, ['float']); assert.match(w.says('vi'), /Đã đúng 4 câu, có 2 vật nổi lên, 1 vật chìm xuống/); play(w, 3, OK[0][3]); assert.deepEqual(w.calls, ['float', 'sink']);
  press(w, 'game', 1); [0, 1, 2].forEach((i) => play(w, i, OK[1][i])); assert.equal(w.calls.length, 2); play(w, 5, OK[1][5]); assert.deepEqual(w.calls, ['float', 'sink', 'switch']);
  press(w, 'game', 0); press(w, 'case', 0); assert.match(w.says('vi'), /Nổi lên\. 10/); assert.equal(btn(w, 'pick', OK[0][0]).getAttribute('aria-pressed'), 'true');
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  const mine = [['float', 'sink'], ['switch']];
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3; let w = start(g);
    play(w, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng\./); press(w, 'pick', ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'lock');
    play(w, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), '');
    [2, 3, 4, 5, 0].forEach((i) => play(w, i, ok[i])); assert.deepEqual([...w.calls].sort(), mine[g]);
    w = start(g); ok.forEach((_, i) => play(w, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(w.calls, []);
    ok.forEach((p, i) => play(w, i, p)); assert.deepEqual([...w.calls].sort(), mine[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  [0, 1].forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = start(g); OK[g].forEach((_, i) => play(w, i, b[i % b.length])); assert.deepEqual(w.calls, [], String(b)); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = start(g); OK[g].forEach((_, i) => { press(w, 'case', i); all.forEach((p) => press(w, 'pick', p)); }); assert.deepEqual(w.calls, []); });
    LISTS[g][0].order.forEach((k) => { const w = start(g); for (let n = 0; n < 3; n++) LISTS[g].forEach((c, i) => play(w, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], 'always ' + k); });
  });
  /* "heavy sinks, light floats": kilograms sink, grams rise */
  const w = start(0); M.FREE.forEach((c, i) => play(w, i, c.order.indexOf(c.m > 1000 ? 'down' : 'up'))); assert.deepEqual(w.calls, []);
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < M.NEED)); assert.notDeepEqual(OK[0], OK[1]); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); [0, 1].forEach((g) => { press(w, 'game', g); OK[g].forEach((p, i) => play(w, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 11);
  ['game', 'case', 'pick'].forEach((r) => assert.ok(w.role(r).getAttribute('aria-label').length > 5));
  w = H.mount((s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(w, 'case', i); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK[0].forEach((p, i) => play(w, i, p)); assert.deepEqual(w.calls, []);
});

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => [null, p, (p + 1) % 3].forEach((k) => {
    const w = start(g); press(w, 'case', i); if (k !== null) press(w, 'pick', k);
    out.push({ g, i, k, alt: w.role('picture').getAttribute('aria-label'), svg: w.svg(), vi: says(w, 'vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: says(w, 'en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('widget pictures: forces to scale, resting place and part under water agree with the numbers', () => {
  states().forEach((s) => {
    const c = LISTS[s.g][s.i], svg = s.svg, top = box(svg, 'surface').top;
    if (s.g) {
      const a = arrows(svg, 'hang-fa'), seen = s.k !== null; assert.equal(a.length, seen ? 2 : 1);
      [c.from, c.to].slice(0, a.length).forEach((x, n) => { const b = box(svg, 'hung', n), under = Math.min(1, (b.bottom - top) / b.h); near(under, x.under, 0.02, c.id); near(a[n].len, 24 * M.pushOf(x), 0.01, c.id); assert.ok(a[n].up); near(a[n].tail.y, (Math.max(top, b.top) + b.bottom) / 2, 0.6, c.id); assert.equal(b.w * b.h, 70 * 35); });
      return;
    }
    if (s.k === null) return;
    const P = one(svg, 'free-p'), F = one(svg, 'free-fa'); assert.ok(F.up && !P.up); near(P.len / F.len, c.m / c.V, 1e-3, c.id); near(Math.max(P.len, F.len), 70, 0.01);
    const t = tagsOf(svg, 'obj')[1], h = H.num(t, 'ry') || H.num(t, 'height') / 2, y = H.num(t, 'cy') || H.num(t, 'y') + h, share = (y + h - top) / 2 / h;
    if (c.V > c.m) near(c.id === 'melon' ? share * share * (3 - 2 * share) : share, c.m / c.V, 0.003, c.id + ' under water'); else if (c.V === c.m) near(y, P.tail.y, 0.01); else near(y + h, 271, 0.02, 'on the floor');
  });
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1].replace(/kg\/m³/g, 'm m m'), f[0]));   // kg/m³ is the same in both languages; same width
  states().forEach((s) => H.checkRule91Svg(s.svg, 'widget ' + LISTS[s.g][s.i].id + ' ' + s.k));
});

/* ===== Questions ===== */
test('right places, balance, values recomputed, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8bu-chk1': 0, 'p8bu-chk2': 0, 'p8bu-p2': 0, 'p8bu-p3': 0, 'p8bu-a1': 0, 'p8bu-a2': 0 });
  H.checkBalance(lesson); assert.equal(Q['p8bu-p2'].options.length, 4);
  ['vi', 'en'].forEach((l) => {
    const N = (t) => H.numbersIn(t[l]), a = N(Q['p8bu-p1'].prompt); assert.deepEqual(a, [100, 800, 10]); assert.equal(Q['p8bu-p1'].answer, M.buoyant(a[1] * a[2], a[0]));
    const b = N(Q['p8bu-p2'].prompt); assert.deepEqual(b, [500, 10000, 350, 10000, 0.0005, 5]);
    assert.equal(M.buoyant(b[1], b[0]), b[5], 'Lan multiplies correctly'); assert.equal(b[0] / 1e6, b[4], 'and converts correctly'); assert.equal(M.buoyant(b[1], b[2]), 3.5);
    [3.5, 0.00035].forEach((x) => { assert.ok(N(Q['p8bu-p2'].explain).includes(x)); assert.ok(N(Q['p8bu-p2'].options[0].feedback).includes(x)); });
    const c = N(Q['p8bu-p4'].prompt); assert.deepEqual(c, [3.3, 130, 10000]); const F = M.buoyant(c[2], c[1]); near(Q['p8bu-p4'].answer, c[0] - F, 1e-9);
    assert.deepEqual(Q['p8bu-p4'].commonErrors.map((e) => e.value), [F, Number((c[0] + F).toFixed(3))]); Q['p8bu-p4'].commonErrors.forEach((e) => assert.ok(N(e.feedback).includes(e.value)));
  });
  H.checkSeenBefore(lesson, states(), 'p8bu-p3');
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en, s.alt]));
  const hit = part.match(/tàu ngầm|submarine|khinh khí cầu|balloon|bóng hơi|khối sắt|iron|nổi cao hơn|floats? higher|không phụ thuộc|cài chặt|người lớn trông/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with "Đúng"', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exactly|Spot)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => JSON.stringify(Q[id].options.slice(1).map((o) => o.feedback));
  assert.doesNotMatch(wrong('p8bu-chk1'), /bằng nhau|equal/); assert.doesNotMatch(wrong('p8bu-chk2'), /F_A lớn lên|bigger/); assert.doesNotMatch(wrong('p8bu-p3'), /V_chìm giảm|reduces/);
  assert.doesNotMatch(wrong('p8bu-a1'), /P[^.]{0,12}giảm|lowers/); assert.doesNotMatch(wrong('p8bu-a2'), /P lớn hơn|P greater|nặng thêm|gets heavier/);
});
