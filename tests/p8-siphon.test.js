'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-siphon';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8si-c1': 2, 'p8si-c2': 1, 'p8si-p3': 3, 'p8si-p5': 0, 'p8si-p6': 1, 'p8si-a1': 0, 'p8si-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8si-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8si-' + k].type + '/' + Q['p8si-' + k].kind), ['numeric/compute', 'order/compute', 'mcq/find-error', 'numeric/real-world', 'mcq/what-if', 'mcq/connect', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 1]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1); assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5); assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-siphon'[^\n]*'(p8si-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': no sucking by mouth, petrol advice, careful physics, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  assert.match(warn, /Không bao giờ mút ống bằng miệng/); assert.match(warn, /gọi 115 ngay/); assert.match(warn, /Đừng bắt người ấy nôn/);
  assert.match(S.apply.mission.vi, /Không mút ống bằng miệng/); assert.match(Q['p8si-a2'].explain.vi, /người lớn làm.*rút phích cắm/);
  assert.match(S.why.blocks.map((b) => b.text && b.text.vi).join(' '), /tối đa khoảng 10 m/);
  assert.doesNotMatch(words(lesson), /SGK|chỉ nhờ (không khí|khí quyển)|Bernoulli|chân không hút/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['uky.edu', 'sfu.ca', 'ucsc.edu', 'PMC4667279', 'poison.org', 'medlineplus.gov', 'cdc.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p1, the surface falls to the level of the outer end; the slips are real slips', () => {
  const n = Q['p8si-p1'], base = nums(n.prompt.vi, /([\d ]+) cm²/g)[0], [deep, end] = nums(n.prompt.vi, /(\d+) cm(?!²)/g); assert.deepEqual([base, deep, end], [2400, 40, 25]);
  assert.equal(base * (deep - end) / 1000, n.answer); assert.deepEqual(n.commonErrors.map((e) => e.value), [base * deep / 1000, base * end / 1000, base * (deep - end)]);
  assert.match(n.explain.vi, /2 400 · 15 = 36 000 cm³, bằng 36 lít/); assert.match(n.explain.en, /36,000 cm³/);
});
test(ID + ': p2, order by the difference of the two surfaces; other rules give another order', () => {
  const rows = Q['p8si-p2'].items.map((i) => nums(i.text.vi, /(\d+) cm/g)), rising = (f) => rows.every((r, i) => !i || f(rows[i - 1]) < f(r));
  assert.equal(rows.length, 4); rows.forEach(([tank, pail, end]) => assert.ok(tank > pail && pail > end, 'the end is under water'));
  assert.deepEqual(rows.map((r) => r[0] - r[1]), [10, 30, 50, 70]); assert.ok(rising((r) => r[0] - r[1]));
  assert.ok(!rising((r) => r[0] - r[2]) && !rising((r) => r[0]) && !rising((r) => -r[1]) && !rising((r) => -r[2]) && !rising((r) => -r[0]), 'no short cut');
  assert.match(Q['p8si-p2'].explain.vi, /10, 30, 50 và 70 cm/);
});
test(ID + ': p4, the depth that is left is the height of the inner end', () => {
  const n = Q['p8si-p4'], deep = nums(n.prompt.vi, /(\d+) cm/g)[0], part = nums(n.prompt.vi, /(\d+) ?%/g)[0]; assert.deepEqual([deep, part], [32, 25]);
  assert.equal(deep * (100 - part) / 100, n.answer); assert.equal(n.commonErrors[0].value, deep * part / 100);
});

/* The heights drawn in a figure: tank surface, second surface, hose ends */
const surfaces = (svg) => Array.from(svg.matchAll(/class="water" x="([\d.]+)" y="([\d.]+)"/g), (m) => ({ x: +m[1], y: +m[2] })).sort((a, b) => a.x - b.x).map((w) => w.y);
const ends = (svg) => { const d = svg.match(/class="hose" data-fill="(\w+)" d="M([\d.]+),([\d.]+)[^"]* V([\d.]+)" /); return { fill: d[1], inner: +d[3], outer: +d[4] }; };
test(ID + ': question pictures show the heights that the text says, and not the result', () => {
  const fig = (k) => Q['p8si-' + k].figure.svg;
  let e = ends(fig('c1')), s = surfaces(fig('c1')); assert.ok(s[0] < e.outer && e.outer < e.inner, 'below the surface, above the inner end');
  e = ends(fig('p1')); s = surfaces(fig('p1')); assert.ok(Math.abs((180 - e.outer) / (180 - s[0]) - 25 / 40) < 0.1, 'drawn to scale');
  e = ends(fig('p5')); s = surfaces(fig('p5')); assert.ok(s[0] < s[1] && e.inner > s[0] && e.outer > s[1], 'clean bucket higher, both ends under water');
  e = ends(fig('a1')); s = surfaces(fig('a1')); assert.equal(s[0], s[1]); assert.ok(e.inner > s[0] && e.outer > s[1] && e.fill === 'water');
  e = ends(fig('a3')); s = surfaces(fig('a3')); assert.ok(e.outer < s[0] && e.inner > s[0] && e.fill === 'gap', 'the two faults of a3');
  assert.doesNotMatch(H.svgWords(fig('p1'), 'vi'), /36|15/); assert.equal(H.svgWords(fig('a1'), 'vi'), '');
  const h = S.hook.figure.svg; e = ends(h); assert.ok(e.outer > surfaces(h)[0]); assert.equal(H.svgWords(h, 'vi'), 'bịt kín');
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8si-t1', 'p8si-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the heights drawn in each case', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  const count = (list) => list.reduce((o, c) => { o[c.cause] = (o[c.cause] || 0) + 1; return o; }, {});
  assert.deepEqual(count(M.OPEN), { out: 2, back: 2, none: 2 }); assert.deepEqual(count(M.HALT), { lift: 2, level: 2, gas: 2 });
  const w = H.mount();
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); const svg = w.svg(), s = surfaces(svg), e = ends(svg), low = s[1] !== undefined && e.outer > s[1] ? s[1] : e.outer;   // read from the picture
    const want = gi ? (e.fill === 'gap' ? 'gas' : e.inner < s[0] ? 'lift' : low === s[0] ? 'level' : 'running') : e.fill === 'air' || low === s[0] ? 'none' : low > s[0] ? 'out' : 'back';
    assert.equal(c.cause, want, c.id); assert.equal(c.keys[c.answer], want, c.id); assert.deepEqual(c.opts[c.answer], (gi ? M.STOP : M.GO)[want]);
    if (!gi && c.cause !== 'none') assert.ok(Math.abs(low - s[0]) >= 25, 'clear to the eye ' + c.id);
    if (!gi) assert.ok(e.inner > s[0], 'inner end under water'); if (c.cause === 'gas') assert.ok(low - s[0] > 50, 'only the air can be the cause');
  }); });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="found"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(w.svg().match(/class="found" data-cause="(\w+)"/)[1], c.cause);
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'p8si-p6');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['vết nứt', 'nặng hơn', 'thay xô', 'mất điện', 'xô sạch', 'múc bớt', '25%', 'gần đáy', 'mồi lại', 'ngón tay bịt đầu ngoài'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
