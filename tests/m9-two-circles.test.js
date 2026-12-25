'use strict';
/* m9-two-circles: answers worked out again from the prompts, figures measured from their SVG, the widget with real presses, reading order. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-two-circles';
const H = require('./lesson-rules')(ID);

const env = load({ lessons: [ID] }), KL = env.KL;
const M = KL.widgets['m9-two-circles/drag-center'].model;
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const kind = (d, R, r) => M.twoCircles(d, R, r).kind;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);

/* ===== Kept from the first version ===== */
test('pure model: twoCircles and tasksDone', () => {
  [[10, 'external-disjoint', 0], [8, 'external-tangent', 1], [5, 'intersecting', 2], [2, 'internal-tangent', 1], [1, 'containing', 0], [0, 'concentric', 0]].forEach(([d, k, n]) => {
    assert.equal(kind(d, 5, 3), k); assert.equal(kind(d, 3, 5), k, 'the order of the radii does not matter'); assert.equal(M.twoCircles(d, 5, 3).intersections, n);
  });
  assert.equal(kind(0, 5, 5), 'coincident'); assert.equal(kind(-1, 5, 3), 'invalid');
  assert.equal(JSON.stringify(M.tasksDone({ seen: ['intersecting'] })), JSON.stringify({ hitExt: false, hitInt: false }));
  assert.equal(JSON.stringify(M.tasksDone({ seen: ['external-tangent', 'internal-tangent'] })), JSON.stringify({ hitExt: true, hitInt: true }));
});

test('lesson is valid; hook figure differs from every why figure; connect has a figure', () => {
  assert.equal(lesson.version, 2);
  assert.equal(KL.validate.lesson(KL.lessons[ID]).length, 0, JSON.stringify(KL.validate.lesson(KL.lessons[ID])));
  const chain = S.why.blocks.find((b) => b.type === 'chain').items;
  chain.forEach((it) => assert.notEqual(it.svg, S.hook.figure.svg));
  assert.equal(new Set(chain.map((it) => it.svg)).size, chain.length, 'each link has its own picture');
  assert.equal(Q['m9tc-p2'].kind, 'connect'); assert.ok(Q['m9tc-p2'].figure.svg);
});

/* ===== Answers from the numbers of each prompt ===== */
test('answers', () => {
  const VI = { 'internal-tangent': 'Tiếp xúc trong', containing: '(O) đựng (O′)' }, EN = { 'internal-tangent': 'Internally tangent', containing: '(O) contains (O′)' };
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l].replace(/−/g, ' ')), right = (id) => H.right(Q[id], l).replace(/\s/g, ' '), name = l === 'vi' ? VI : EN;
    let g = n('m9tc-w1'); assert.deepEqual(g, [15, 6, 9]); assert.equal(right('m9tc-w1'), name[kind(g[2], g[0], g[1])]);
    g = n('m9tc-w2'); assert.deepEqual(g, [17, 8, 20]); assert.equal(M.twoCircles(g[2], g[0], g[1]).intersections, 2); assert.match(right('m9tc-w2'), /hai|Two/);
    g = n('m9tc-p1'); assert.deepEqual(g, [14, 5, 7]); assert.equal(right('m9tc-p1'), name[kind(g[2], g[0], g[1])]);
    g = n('m9tc-p2'); assert.deepEqual(g, [16, 9]); assert.equal(right('m9tc-p2'), Math.sqrt((g[0] + g[1]) ** 2 - (g[0] - g[1]) ** 2) + ' cm');
    g = n('m9tc-p3'); assert.deepEqual(g.slice(0, 3), [8, 18, 6]); assert.equal(8 + 18, 26); assert.equal(kind(g[2], g[0], g[1]), 'containing');
    g = n('m9tc-p4'); assert.deepEqual(g, [16, 3, 6]); assert.equal(right('m9tc-p4'), name[kind(g[0] + g[1] - g[2], g[0], g[1])]);
    g = n('m9tc-p5'); assert.deepEqual(g, [5, 22]);
    const radii = []; for (let r = 1; r < 100; r++) if (/tangent/.test(kind(g[1], g[0], r))) radii.push(r);
    assert.deepEqual(H.numbersIn(right('m9tc-p5')), radii);
    g = n('m9tc-a1'); assert.deepEqual(g, [8, 5.5, 1]);
    assert.deepEqual(Q['m9tc-a1'].options.map((o) => H.numbersIn(o.text[l])[0]).map((d) => d >= g[0] + g[1] && d - g[0] - g[1] <= g[2]), [true, false, false]);
    g = n('m9tc-a2').sort((a, b) => a - b); assert.deepEqual(g, [4, 10, 50]); assert.equal(right('m9tc-a2'), g[2] - g[0] - g[1] + ' cm');
    const e = H.numbersIn(Q['m9tc-a3'].model[l]); assert.deepEqual(e.slice(0, 3), [10, 2, 3]); assert.equal(kind(3, 10, 2), 'containing'); assert.equal(kind(8, 10, 2), 'internal-tangent');
    assert.deepEqual(H.numbersIn(S.apply.mission[l]), [4, 2.5, 1, 5, 6.5]);
  });
  for (let r = 1; r < 20; r++) for (let d = 1; d < 50; d++) assert.notEqual(kind(d, r, r), 'internal-tangent', 'p6');
  assert.deepEqual([1, 5, 6.5].map((d) => M.twoCircles(d, 4, 2.5).intersections), [0, 2, 1]);
});

/* ===== Figures, measured ===== */
function circles(svg, cls) { return [...svg.matchAll(new RegExp('<circle class="' + cls + '" ([^>]*)/>', 'g'))].map((m) => ({ x: H.num(m[1], 'cx'), y: H.num(m[1], 'cy'), r: H.num(m[1], 'r') })); }
/** position read from a drawing: 0.3 units of rounding allowed */
function drawn(b, s) { const d = Math.hypot(b.x - s.x, b.y - s.y); return Math.abs(d - b.r - s.r) < 0.3 ? 'external-tangent' : Math.abs(d - Math.abs(b.r - s.r)) < 0.3 ? 'internal-tangent' : kind(d, b.r, s.r); }
const bars = (svg, cls) => [...svg.matchAll(new RegExp('class="' + cls + '" d="M([\\d.]+),[\\d.]+ H([\\d.]+)"', 'g'))].map((m) => m[2] - m[1]);

test('hook: the small spot is still outside and stops at the middle', () => {
  const f = S.hook.figure.svg, b = circles(f, 'big')[0], s = circles(f, 'small')[0], t = circles(f, 'target')[0];
  assert.equal(drawn(b, s), 'external-disjoint'); assert.deepEqual([t.x, t.y], [b.x, b.y]);
});

test('chain: each picture shows the position its line names; bars are R, r, d', () => {
  const items = S.why.blocks.find((b) => b.type === 'chain').items;
  ['external-disjoint', 'external-tangent', 'intersecting', 'internal-tangent', 'containing'].forEach((want, i) => {
    const f = items[i].svg, b = circles(f, 'big')[0], s = circles(f, 'small')[0];
    assert.equal(drawn(b, s), want); near(bars(f, 'd')[0], s.x - b.x, 0.01);
    if (i !== 2) { near(bars(f, 'R')[0], b.r, 0.01); near(bars(f, 'r')[0], s.r, 0.01); }
    circles(f, 'common').forEach((p) => { near(Math.hypot(p.x - b.x, p.y - b.y), b.r, 0.2); near(Math.hypot(p.x - s.x, p.y - s.y), s.r, 0.2); });
    assert.equal(circles(f, 'common').length, M.twoCircles(s.x - b.x, b.r, s.r).intersections);
  });
});

test('summary, key point and question pictures', () => {
  const f = S.summary.figure.svg, b = circles(f, 'big'), s = circles(f, 'small');
  assert.deepEqual(b.map((x, i) => drawn(x, s[i])), ['containing', 'internal-tangent', 'intersecting', 'external-tangent', 'external-disjoint']);
  const mark = circles(f, 'mark').map((p) => p.x); near(mark[0], 125, 0); assert.ok(b[0].x < mark[0] && b[2].x > mark[0] && s[2].x < mark[1] && b[4].x > mark[1]);
  [[1, ['external-tangent', 'internal-tangent']], [2, ['external-disjoint', 'containing']]].forEach(([k, want]) => { const g = S.summary.keyPoints[k].svg, B = circles(g, 'big'), C = circles(g, 'small'); assert.deepEqual(B.map((x, i) => drawn(x, C[i])), want); });
  /* pipes 16 : 9, touching each other and the floor, contact points 24 cm apart */
  const p = Q['m9tc-p2'].figure.svg, P = circles(p, 'big')[0], p2 = circles(p, 'small')[0], foot = circles(p, 'foot');
  assert.equal(drawn(P, p2), 'external-tangent'); near(P.r / p2.r, 16 / 9, 0.01); near(P.y + P.r, foot[0].y, 0.1); near(p2.y + p2.r, foot[1].y, 0.1); near((foot[1].x - foot[0].x) / (P.r / 16), 24, 0.05);
  assert.equal(H.svgWords(p, 'vi'), '16 cm · 9 cm · ?');
  const w = Q['m9tc-a1'].figure.svg; near(circles(w, 'big')[0].r / circles(w, 'small')[0].r, 8 / 5.5, 0.001);
  const a = Q['m9tc-a2'].figure.svg, T = circles(a, 'table')[0], h = circles(a, 'hole')[0]; near(T.r / h.r, 50 / 4, 0.001); assert.ok(Math.hypot(T.x - h.x, T.y - h.y) / 2 <= 36);
});

/* ===== Widget ===== */
const EXT = [8, 7, 10, 9], INT = [2, 1, 4, 3];
const press = (w, role, v) => { const b = w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0]; assert.ok(b); b.dispatch('click'); };
function go(w, i, d) { press(w, 'pair', i); w.role('dist-input').value = String(d); w.press({ role: 'check' }); }
const again = (w, d) => { w.role('dist-input').value = String(d); w.press({ role: 'check' }); };

test('widget: nothing done at the start, no result before the check, no slider', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.equal(w.role('free').hidden, true);
  assert.match(w.svg(), /d = \?/); assert.equal(circles(w.svg(), 'common').length, 0);
  w.press({ role: 'check' }); assert.match(w.says('vi'), /Con gõ một số nguyên từ 0 đến 12/);
  ['13', '-1', '7.5', 'x'].forEach((v) => { again(w, v); assert.match(w.says('vi'), /số nguyên từ 0 đến 12/); });
  w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, [], 'every button once');
});

test('widget: answers of the pairs, all different, never in rising or falling order', () => {
  assert.deepEqual(Array.from(M.CASES.ext, (c) => c.R + c.r), EXT); assert.deepEqual(Array.from(M.CASES.int, (c) => c.R - c.r), INT);
  [EXT, INT].forEach((a) => { assert.equal(new Set(a).size, 4); const up = a.slice().sort((x, y) => x - y); assert.notDeepEqual(a, up); assert.notDeepEqual(a, up.reverse()); });
  Array.from(M.CASES.ext).forEach((c) => assert.equal(kind(M.answer('ext', c), c.R, c.r), 'external-tangent'));
  Array.from(M.CASES.int).forEach((c) => assert.equal(kind(M.answer('int', c), c.R, c.r), 'internal-tangent'));
});

test('widget: doing the tasks as their texts say completes them', () => {
  const w = H.mount(), t = S.explore.tasks;
  t.forEach((x) => { assert.match(x.text.vi, /ngay lần đầu ở 2 cặp khác nhau/); assert.match(x.text.en, /first time for 2 different pairs/); assert.equal(x.auto, true); });
  go(w, 0, 8); assert.deepEqual(w.calls, []); again(w, 8); assert.deepEqual(w.calls, [], 'the same pair does not count twice'); assert.equal(circles(w.svg(), 'common').length, 1);
  go(w, 2, 10); assert.deepEqual(w.calls, ['hit-ext']);
  press(w, 'mode', 'int'); go(w, 0, 2); assert.equal(w.calls.includes('hit-int'), false); go(w, 1, 1);
  assert.deepEqual([...new Set(w.calls)].sort(), t.map((x) => x.id).sort());
});

test('widget: a wrong first guess shows why and locks the pair until a new pair is right', () => {
  const w = H.mount(); go(w, 0, 4);
  assert.match(w.says('vi'), /Chưa đúng\. Với d = 4 cm, hai đường tròn tiếp xúc trong.*OO′ = 6 \+ 2 = 8 cm/); assert.match(w.says('en'), /Not yet\. With d = 4 cm.*6 \+ 2 = 8 cm/);
  again(w, 8); assert.match(w.says('vi'), /để sau/); press(w, 'pair', 1); go(w, 0, 8); assert.match(w.says('vi'), /để sau/);
  go(w, 1, 7); assert.match(w.says('vi'), /đã mở lại/); assert.deepEqual(w.calls, []); go(w, 0, 8); assert.deepEqual(w.calls, ['hit-ext']);
});

test('widget: all wrong completes nothing and is never stuck; one fixed number never completes a task', () => {
  let w = H.mount(); [0, 1, 2, 3].forEach((i) => go(w, i, 12)); assert.match(w.says('vi'), /thử lại các cặp còn lại/); assert.deepEqual(w.calls, []);
  go(w, 3, 9); go(w, 2, 10); assert.deepEqual(w.calls, ['hit-ext']);
  for (let v = 0; v <= 12; v++) {
    w = H.mount(); ['ext', 'int'].forEach((m) => { press(w, 'mode', m); for (let k = 0; k < 16; k++) go(w, k % 4, v); }); assert.deepEqual(w.calls, [], 'always ' + v);
  }
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); go(x, 0, 1); again(x, 8); go(x, 1, 7); assert.deepEqual(x.calls, ['hit-ext'], 'negative: the lock is what stops a second try');
});

test('widget: the slider comes after the check, moves O′, completes nothing; controls are made once; Enter checks', () => {
  const w = H.mount(), all = () => w.root.all((e) => e.tag === 'button' || e.tag === 'input'), before = all();
  go(w, 1, 7); assert.equal(w.role('free').hidden, false); const sl = w.role('slide');
  [[0, /đồng tâm/], [1, /tiếp xúc trong/], [5, /cắt nhau, 2 điểm chung/], [7, /tiếp xúc ngoài/], [9, /ngoài nhau/]].forEach(([v, re]) => { sl.value = String(v); sl.dispatch('input'); assert.match(w.role('place').text('vi'), re); });
  assert.deepEqual(w.calls, []); assert.deepEqual(all(), before);
  const u = H.mount(); u.role('dist-input').value = '8'; u.role('dist-input').ls.keydown.forEach((f) => f({ key: 'Enter' })); assert.match(u.says('vi'), /Đúng\./);
});

test('widget picture is to scale for every pair and distance', () => {
  ['ext', 'int'].forEach((m) => Array.from(M.CASES[m]).forEach((c) => {
    for (let d = 0; d <= 12; d++) {
      const f = M.renderSvg(d, c.R, c.r, true), b = circles(f, 'big')[0], s = circles(f, 'small')[0], k = b.r / c.R, n = M.twoCircles(d, c.R, c.r).intersections;
      near(s.r / k, c.r, 0.01); near((s.x - b.x) / k, d, 0.01); assert.equal(circles(f, 'common').length, n);
      circles(f, 'common').forEach((p) => { near(Math.hypot(p.x - b.x, p.y - b.y) / k, c.R, 0.01); near(Math.hypot(p.x - s.x, p.y - s.y) / k, c.r, 0.01); });
    }
  }));
});

function states() {
  const out = []; let w;
  const snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  ['ext', 'int'].forEach((m) => [0, 1, 2, 3].forEach((i) => {
    w = H.mount(); press(w, 'mode', m); press(w, 'pair', i); snap(); go(w, i, (m === 'ext' ? EXT : INT)[i]); snap();
    for (let d = 0; d <= 12; d++) { w = H.mount(); press(w, 'mode', m); go(w, i, d); snap(); }
  }));
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 17); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
/* The names of the positions are the vocabulary of the lesson: a child must meet them before being asked which one fits. The data decide, not the name. */
const NAMES = /^(vi|en) m9tc-(w1|p4|p1): "(tiếp xúc trong|internally tangent|\(o\) đựng \(o′\)|\(o\) contains \(o′\))" already in /;
test('wording: right places, balance, limits, nothing seen before its question', () => {
  const zero = {}; ['w1', 'w2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].forEach((k) => { zero['m9tc-' + k] = 0; });
  H.checkQuestions(lesson, zero); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'm9tc-p2', null, NAMES);
  ['vi', 'en'].forEach((l) => {
    S.why.blocks.forEach((b) => { if (b.type === 'callout') { assert.equal(b.kind, 'myth'); assert.ok(H.wordCount(b.text[l]) <= 45); if (l === 'vi') assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); } });
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch([S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], S.explore.intro[l], lesson.summary[l]].join(' '), /hai lúc|twice|R\s[+−]\sr/i);
  });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => {
    if (o.correct) return;
    ['vi', 'en'].forEach((l) => { assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + o.feedback[l]); assert.doesNotMatch(o.feedback[l], /=/, id); });
  }));
});

test('both languages, clean decimals, no lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.vi, /\d\.\d|×|SGK|m9-/, at); assert.doesNotMatch(o.en, /\d,\d|×|m9-|[ăđơưạảấầẩậắằẵặẹẻẽếềểễệịọỏốồổỗộớờởỡợụủứừửữự]/i, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
