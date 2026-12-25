'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-human-genetics';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b9hg-c1': 0, 'b9hg-c2': 1, 'b9hg-p1': 1, 'b9hg-p2': 0, 'b9hg-p3': 0, 'b9hg-p4': 1, 'b9hg-p5': 0, 'b9hg-p6': 0, 'b9hg-a1': 1, 'b9hg-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const GAMES = H.mount().model.GAMES;
const names = ['gen', 'way', 'home'], TASK = { gen: 'b9hg-t1', way: 'b9hg-t2', home: 'b9hg-t3' };

/* ===== helpers for the widget ===== */
function btn(w, role, v) { return w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0]; }
function click(w, role, v) { btn(w, role, v).dispatch('click'); }
function check(w) { w.role('check').dispatch('click'); }
function place(g, i) { const c = GAMES[g].cases[i]; return c.order.indexOf(c.answer); }
function play(w, g, i, right) { click(w, 'mode', g); click(w, 'case', i); click(w, 'pick', right ? place(g, i) : (place(g, i) + 1) % 3); check(w); }
function mark(w, i) { return btn(w, 'case', i).getAttribute('data-mark'); }
const STATES = [];
names.forEach((g) => GAMES[g].cases.forEach((c, i) => {
  const w = H.mount(); click(w, 'mode', g); click(w, 'case', i);
  STATES.push({ where: g + i, svg: w.svg(), vi: w.says('vi'), en: w.says('en') });
  click(w, 'pick', place(g, i)); check(w);
  STATES.push({ where: g + i + ' open', svg: w.svg(), vi: w.says('vi'), en: w.says('en') });
}));

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(JSON.parse(JSON.stringify(KL.validate.lesson(KL.lessons[ID]))), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1);
  assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(new Set(chain.map((i) => i.svg)).size, chain.length, 'one own picture for each line');
});

test(ID + ': facts that were wrong before stay out', () => {
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /cấp tính|acute|bất thường|dị dạng|abnormal|SGK|Bài \d|Bảng \d|Hình \d/i);
  /* 35: one wrong option about the law, its correction, the curve; never as a rule */
  const card = S.review.cards.find((c) => c.id === 'b9hg-r4');
  assert.doesNotMatch(card.back.vi + card.back.en + JSON.stringify(Q['b9hg-a3']), /35/);
  assert.match(card.back.vi, /Luật không cấm sinh con theo tuổi/);
  assert.match(Q['b9hg-p4'].explain.vi, /không phải điều luật/); assert.match(Q['b9hg-p4'].explain.en, /not a law/);
  /* the book's 20–30 % only in the note of c1 */
  assert.equal((all.match(/20–30/g) || []).length, 2);
  assert.match(Q['b9hg-c1'].explain.vi, /có thể ghi 20–30/);
  /* gene therapy: only the approved eye disease, nothing about cystic fibrosis as a treatment in use */
  assert.doesNotMatch(all, /xơ nang|cystic/i);
});

test(ID + ': the law picture holds three generations and the ages 20 and 18', () => {
  const law = chain.find((i) => /cấm cưới/.test(i.text.vi));
  [/3/, /20/, /18/].forEach((re) => assert.match(law.svg, re));
  assert.match(law.svg, /Nam 20\+/); assert.match(law.svg, /Nữ 18\+/);
  assert.match(law.text.vi, /ba đời.*Nam đủ 20, nữ đủ 18/); assert.match(law.text.en, /Men must be 20 and women 18/);
});

/* ===== Figures worked out again from the drawing ===== */
test(ID + ': the age curve follows Morris 2002 and climbs without a step', () => {
  const risk = (a) => 1 / (1 + Math.exp(7.330 - 4.211 / (1 + Math.exp(-0.282 * (a - 37.23)))));
  const item = chain.find((i) => /class="curve"/.test(i.svg));
  const p = Array.from(item.svg.match(/class="curve" d="([^"]+)"/)[1].matchAll(/([\d.]+),([\d.]+)/g), (m) => [+m[1], +m[2]]);
  assert.equal(p.length, 26);
  p.forEach(([x, y], i) => { assert.equal(x, 60 + 12 * i); assert.ok(Math.abs((196 - y) / 6000 - risk(20 + i)) < 2e-5, 'age ' + (20 + i)); });
  for (let i = 1; i < p.length; i++) assert.ok(p[i][1] <= p[i - 1][1], 'never falls');
  for (let a = 21; a <= 45; a++) assert.ok(risk(a) / risk(a - 1) < 1.4, 'no cliff at ' + a);
  [[30, 940], [35, 350], [40, 85]].forEach(([a, n]) => {
    assert.ok(Math.abs(1 / risk(a) - n) / n < 0.02, a + ' → 1/' + n);
    assert.match(item.svg, new RegExp('>1/' + n + '<')); assert.match(item.alt.vi, new RegExp(a + ' tuổi 1/' + n));
  });
  const dots = Array.from(item.svg.matchAll(/class="dot" cx="([\d.]+)"/g), (m) => (+m[1] - 60) / 12 + 20);
  assert.deepEqual(dots, [30, 35, 40]);
});

function bands(svg, who) { return Array.from(svg.matchAll(new RegExp('class="band ' + who + '" data-k="(\\d)" x="[\\d.]+" y="(\\d+)"', 'g')), (m) => { assert.equal(+m[2], 72 + 20 * (m[1] - 1)); return +m[1]; }); }
test(ID + ': DNA bands: every child band comes from a parent, only man 2 fits', () => {
  const ex = chain.find((i) => /class="band child"/.test(i.svg)).svg;
  const [m0, c0, d0] = ['mum', 'child', 'dad'].map((k) => bands(ex, k));
  assert.ok(c0.every((k) => m0.includes(k) !== d0.includes(k)), 'example: each band from exactly one parent');
  assert.equal(c0.filter((k) => m0.includes(k)).length, 2);
  const svg = Q['b9hg-a1'].figure.svg, mum = bands(svg, 'mum'), child = bands(svg, 'child');
  const must = child.filter((k) => !mum.includes(k));
  assert.equal(must.length, 2);
  const fits = [1, 2, 3, 4].filter((n) => { const b = bands(svg, 'man' + n); assert.equal(b.length, 4); return must.every((k) => b.includes(k)); });
  assert.deepEqual(fits, [2]);
  assert.equal(Q['b9hg-a1'].options[PLACES['b9hg-a1']].text.vi, 'Người ' + fits[0]);
  /* man 4 shares as many bands with the child as man 2, so counting shared bands does not give the answer */
  const shared = (n) => bands(svg, 'man' + n).filter((k) => child.includes(k)).length;
  assert.ok(shared(4) >= shared(2));
});

test(ID + ': p1 karyotype is 45, one X; only one pair of gametes gives it', () => {
  const svg = Q['b9hg-p1'].figure.svg;
  assert.equal((svg.match(/class="auto"/g) || []).length, 44);
  assert.equal((svg.match(/class="sex"/g) || []).length, 1);
  const count = (t) => { const [egg, sperm] = t.split(','); const n = (s, k) => /không/.test(s) ? 0 : !new RegExp('(chiếc|một) ' + k).test(s) ? 0 : /hai/.test(s) ? 2 : 1; return [n(egg, 'X') + n(sperm, 'X'), n(egg, 'Y') + n(sperm, 'Y')]; };
  const got = Q['b9hg-p1'].options.map((o) => count(o.text.vi));
  assert.deepEqual(got, [[3, 0], [1, 0], [0, 1], [1, 1]]);
  const down = chain.find((i) => /class="three"/.test(i.svg)).svg;
  assert.equal((down.match(/class="two"/g) || []).length, 2); assert.equal((down.match(/class="three"/g) || []).length, 3);
});

test(ID + ': p6 numbers are more boys than the natural 104–106', () => {
  const n = H.numbersIn(Q['b9hg-p6'].prompt.vi); assert.ok(n.includes(118) && 118 > 106);
  assert.match(Q['b9hg-p6'].explain.vi, /104–106/); assert.match(Q['b9hg-p6'].explain.en, /104–106/);
});

/* ===== Rule 91 and reading order ===== */
test(ID + ': labels of all figures and widget states', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  STATES.forEach((s) => H.checkRule91Svg(s.svg, s.where));
});

test(ID + ': no answer can be read before its question', () => {
  H.checkSeenBefore(lesson, STATES.map((s) => ({ vi: s.vi, en: s.en })), 'b9hg-c2');
  STATES.forEach((s) => assert.doesNotMatch(s.vi, /con cô,? con cậu/, 'the case of c1 is not in the widget'));
});

/* ===== Widget: answers worked out again from the trees ===== */
function up(T, id) { return T.k[id] || []; }
function gens(T, id) { return up(T, id).length ? 1 + Math.max(...up(T, id).map((p) => gens(T, p))) : 1; }   // the root is generation 1
function ways(T, from, to) { return from === to ? 1 : up(T, to).reduce((n, p) => n + ways(T, from, p), 0); }
/** Exact chance that the baby is aa: the genotype of every person is enumerated, founders Aa or AA as drawn, missing parent = AA. */
function chanceAA(T) {
  const ids = Object.keys(T.n).sort((a, b) => T.n[a][2] - T.n[b][2]);
  function go(i, g) {
    if (i === ids.length) return g.z === 2 ? 1 : 0;
    const id = ids[i], ps = up(T, id);
    if (!ps.length) return go(i + 1, { ...g, [id]: (T.aa || []).includes(id) ? 1 : 0 });
    const pass = [0, 1].map((k) => ps[k] ? g[ps[k]] / 2 : 0), p2 = pass[0] * pass[1], p0 = (1 - pass[0]) * (1 - pass[1]);
    return [[0, p0], [1, 1 - p0 - p2], [2, p2]].reduce((sum, [v, p]) => p ? sum + p * go(i + 1, { ...g, [id]: v }) : sum, 0);
  }
  return go(0, {});
}
test(ID + ': all 15 answers follow from the drawn trees', () => {
  GAMES.gen.cases.forEach((c) => {
    const g = Math.max(...c.pair.map((p) => gens(c.tree, p)));
    assert.equal(c.answer, g === 2 ? 'g2' : g === 3 ? 'g3' : 'out', c.id);
    assert.equal(/Luật cấm kết hôn/.test(c.why.vi), g <= 3, c.id);
  });
  GAMES.way.cases.forEach((c) => {
    assert.equal(c.answer, 'w' + ways(c.tree, c.tree.aa[0], 'z'), c.id);
    assert.equal(c.paths.length, ways(c.tree, c.tree.aa[0], 'z'));
    c.paths.forEach((p) => p.slice(1).forEach((id, i) => assert.ok(up(c.tree, id).includes(p[i]), c.id + ' path')));
  });
  GAMES.home.cases.forEach((c) => {
    const [a, b] = c.trees.map(chanceAA);
    assert.equal(c.answer, a === b ? 'same' : a > b ? 'A' : 'B', c.id);
    c.trees.forEach((T) => { const [n, d] = T.chance.split('/'); assert.equal(chanceAA(T), d ? n / d : 0, c.id + ' ' + T.chance); });
  });
  names.forEach((g) => {
    const cs = GAMES[g].cases;
    assert.equal(cs.length, 5);
    assert.equal(new Set(cs.map((c, i) => place(g, i))).size, 3, g + ' right place varies');
    assert.ok(new Set(cs.map((c) => c.order.join())).size >= 4, g + ' order varies');
  });
});

test(ID + ': riskLevel keeps its order from unrelated to close', () => {
  const [low, mid, high] = ['unrelated', 'distant', 'close'].map(H.mount().model.riskLevel);
  assert.deepEqual([low.level, mid.level, high.level], ['low', 'medium', 'high']);
  assert.ok(low.rank < mid.rank && mid.rank < high.rank && low.bars < mid.bars && mid.bars < high.bars);
  assert.equal(low.prohibited, false); assert.equal(high.prohibited, true);
});

/* ===== Widget: what counts ===== */
test(ID + ': four first guesses finish each task; nothing is done at the start', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  check(w); assert.match(w.says('vi'), /Con đoán trước/); assert.deepEqual(w.calls, []);
  names.forEach((g) => {
    const v = H.mount(); play(v, g, 0, true); play(v, g, 1, true); play(v, g, 2, true); assert.deepEqual(v.calls, []);
    play(v, g, 1, true); assert.deepEqual(v.calls, [], 'the same picture twice counts once');
    play(v, g, 4, true); assert.deepEqual([...new Set(v.calls)], [TASK[g]]);
  });
});

test(ID + ': a miss locks the picture until a new one is right; all reopen when none is left', () => {
  names.forEach((g) => {
    const w = H.mount();
    play(w, g, 0, false); assert.equal(mark(w, 0), 'lock'); assert.match(w.says('vi'), /Chưa đúng/);
    click(w, 'pick', place(g, 0)); check(w); assert.equal(mark(w, 0), 'lock', 'a second guess is not counted');
    click(w, 'case', 1); click(w, 'case', 0); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, true); assert.equal(mark(w, 0), ''); assert.equal(mark(w, 1), 'ok'); assert.match(w.says('vi'), /đã mở lại/);
    [0, 2, 3, 4].forEach((i) => play(w, g, i, false));
    assert.match(w.says('vi'), /thử lại các hình còn lại/);
    [0, 2, 3, 4].forEach((i) => assert.equal(mark(w, i), '')); assert.equal(mark(w, 1), 'ok');
    /* the last picture is still on screen: a new guess there starts it afresh */
    click(w, 'pick', place(g, 4)); check(w); assert.equal(mark(w, 4), 'ok');
  });
});

test(ID + ': one fixed option or pressing every button in order does not finish a task', () => {
  names.forEach((g) => [0, 1, 2].forEach((k) => {
    const w = H.mount(); click(w, 'mode', g);
    for (let i = 0; i < 5; i++) { click(w, 'case', i); click(w, 'pick', k); check(w); }
    assert.deepEqual(w.calls, [], g + ' place ' + k);
  }));
  names.forEach((g) => GAMES[g].cases[0].order.forEach((word) => {
    const w = H.mount(); click(w, 'mode', g);
    for (let i = 0; i < 5; i++) { click(w, 'case', i); click(w, 'pick', GAMES[g].cases[i].order.indexOf(word)); check(w); }
    assert.deepEqual(w.calls, [], g + ' always ' + word);
  }));
  const w = H.mount(); for (let r = 0; r < 3; r++) w.buttons().forEach((b) => b.dispatch('click'));
  assert.deepEqual(w.calls, []);
});

test(ID + ': the picture gives nothing away before the check; buttons are kept', () => {
  STATES.forEach((s) => { const open = /open/.test(s.where); if (/way|home/.test(s.where) && !open) assert.doesNotMatch(s.svg, /class="way"|1\/\d/, s.where); if (/gen/.test(s.where) && !open) assert.doesNotMatch(s.svg, /Đời/, s.where); });
  const w = H.mount(), before = w.buttons(); play(w, 'way', 1, true); play(w, 'home', 2, false);
  assert.deepEqual(w.buttons().map((b, i) => b === before[i]), before.map(() => true));
  assert.equal(btn(w, 'mode', 'home').getAttribute('aria-pressed'), 'true');
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
  assert.match(src, /min-height:46px/);
});

test(ID + ': ' + 'widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = names.map((g) => [g, Array.from(GAMES[g].cases, (c, i) => place(g, i)), 3, H.mount().model.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 2, 0, 0, 1], 3) >= 4, 'negative: the old places can be beaten');
});
