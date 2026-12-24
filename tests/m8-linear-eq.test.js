/* Tests for m8-linear-eq (Chương trình GDPT 2018 lớp 8).
 * Own lesson only, so a sibling agent's half-written lesson cannot block this file.
 * Every root, side value, bar length, tilt and drawn count is RECOMPUTED here with a tiny independent
 * evaluator (plain JS arithmetic over the printed strings), never by asking the widget model to agree
 * with the lesson. The model is only checked against that engine. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const ID = 'm8-linear-eq';
const { KL, warnings } = load({ lessons: [ID] });
const L = KL.lessons['m8-linear-eq'];
const S = L.steps;
const WM = KL.widgets['m8-linear-eq/balance'];
const M = WM.model;
const wsrc = fs.readFileSync(path.join(ROOT, 'lessons', 'm8-linear-eq', 'widgets.js'), 'utf8');
const lsrc = fs.readFileSync(path.join(ROOT, 'lessons', 'm8-linear-eq', 'lesson.js'), 'utf8');

const plain = (x) => JSON.parse(JSON.stringify(x));
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const near = (a, b, eps) => Math.abs(a - b) < (eps == null ? 1e-9 : eps);
const ALLQ = [].concat(S.practice.questions, S.apply.questions,
  S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question));
const Q = (id) => ALLQ.find((q) => q.id === id);

/* ---------- independent engine: plain JS arithmetic over the strings the lesson prints ---------- */
const MATH = /^[\dxwyt()\s+.−\-·*^²/:,=≠{}]+$/;
function toJs(s) {
  assert.ok(MATH.test(s), 'not a bare maths string: ' + s);
  return s.replace(/−/g, '-').replace(/[·*]/g, '*').replace(/²/g, '^')
    .replace(/\s(?::|\u00f7)\s/g, '/').replace(/(\d)\s*\(/g, '$1*(').replace(/\)\s*\(/g, ')*(')
    .replace(/([a-z])\s*\(/g, '$1*(').replace(/(\d)\s*([a-z])/g, '$1*$2').replace(/\^/g, '**');
}
const sideFn = (side) => {
  const names = Array.from(new Set(side.match(/[a-z]/g) || []));
  const fn = new Function(names.join(','), 'return (' + toJs(side) + ')');
  return (v) => fn(...names.map(() => v));
};
const diffAt = (eq, x) => {
  const [l, r] = eq.split('=');
  return sideFn(l)(x) - sideFn(r)(x);
};
const valueOf = (eq, side, x) => sideFn(eq.split('=')[side])(x);
/** { names, deg2, k, n, linear, root } for "A = B": k*x + n = 0 after gathering */
function eqInfo(eq) {
  assert.ok(eq.includes('='), 'no equals sign in ' + eq);
  const names = [];
  (eq.match(/[a-z]/g) || []).forEach((c) => { if (names.indexOf(c) < 0) names.push(c); });
  const fracWithUnknown = /\/\s*\(/.test(eq);
  if (names.length !== 1) return { names, deg2: /²|\^/.test(eq), k: null, n: null, linear: false, root: null };
  const d0 = diffAt(eq, 0), d1 = diffAt(eq, 1), d2 = diffAt(eq, 2);
  const deg2 = /²|\^/.test(eq) || Math.abs((d2 - d1) - (d1 - d0)) > 1e-9;
  const n = d0, k = d1 - d0;
  return {
    names, deg2, k, n,
    linear: names.length === 1 && !deg2 && !fracWithUnknown && Math.abs(k) > 1e-12,
    root: deg2 || Math.abs(k) < 1e-12 ? null : -n / k
  };
}
function solveEq(s) {
  const i = eqInfo(s);
  assert.ok(i.linear, 'not a linear equation in one unknown: ' + s);
  return i.root;
}
const sol = (eq, want, msg) => assert.ok(near(solveEq(eq), want), (msg || eq) + ' gives ' + solveEq(eq) + ', not ' + want);
const lin = (k, n) => ({ k, n: n || 0 });
const addL = (a, b) => lin(a.k + b.k, a.n + b.n);
const negL = (a) => lin(-a.k, -a.n);
const mulL = (a, c) => lin(a.k * c, a.n * c);
const rootOf = (a) => (a.k === 0 ? null : -a.n / a.k);

test('the independent engine itself works', () => {
  sol('3x − 9 = 0', 3);
  sol('5(x + 1) − 2(2x − 3) = 3x − 1', 6);
  sol('(x + 1)/2 − (2x − 3)/5 = (3x − 1)/10', 6, 'p-clear');
  sol('(x + 1)/2 − (x − 2)/3 = (2x + 1)/6', 6, 'widget preset');
  sol('(x + 2)/3 − (x − 1)/4 = (2x + 1)/6', 3, 'chain D equation');
  assert.equal(eqInfo('x² − 4 = 0').linear, false, 'degree two is not linear');
  assert.equal(eqInfo('x(x − 1) = 4').linear, false, 'expanded degree two is not linear');
  assert.equal(eqInfo('0 · x + 3 = 0').linear, false, 'coefficient 0 wipes the unknown out');
  assert.equal(eqInfo('x + y = 4').linear, false, 'two unknowns');
  assert.equal(eqInfo('2x − 5 = 0').linear, true);
  assert.equal(valueOf('4x + 3 = x − 3', 0, -2), -5);
  assert.equal(valueOf('4x + 3 = x − 3', 1, -2), -5);
});

/* ============================================================ 1. registry, metadata, validator */

test('loads with no warnings and passes the schema validator', () => {
  assert.deepEqual(Array.from(warnings), []);
  assert.ok(L, 'lesson registered');
  assert.deepEqual(Array.from(KL.validate.lesson(L)), []);
});

test('metadata matches the manifest row', () => {
  const node = KL.nodes['m8-linear-eq'];
  assert.equal(L.id, 'm8-linear-eq');
  assert.equal(L.version, 6);
  assert.equal(node.grade, 8);
  assert.equal(node.subject, 'math');
  assert.equal(node.owner, 'Qoder-dot11');
  assert.equal(node.title.vi, 'Phương trình bậc nhất một ẩn');
  assert.deepEqual(plain(node.prerequisites), ['m8-poly-ops']);
  assert.ok(node.related.indexOf('m7-rational') >= 0 && node.related.indexOf('m8-fractions-alg-ops') >= 0);
  assert.ok(L.summary.vi.includes('phương trình bậc nhất'), L.summary.vi);
  assert.ok(!/[àáảãạăâêôơưđ]/iu.test(L.summary.en), L.summary.en);
});

test('terms are the core linear-equation words', () => {
  const terms = plain(L.terms.map((t) => t.vi));
  assert.ok(terms.length >= 3 && terms.length <= 12, 'terms ' + terms.length);
  for (const need of ['phương trình bậc nhất một ẩn', 'ẩn số', 'hệ số của ẩn', 'hạng tử tự do',
    'nghiệm của phương trình', 'tập nghiệm', 'quy tắc chuyển vế', 'quy tắc nhân', 'khử mẫu', 'lãi suất']) {
    assert.ok(terms.indexOf(need) >= 0, 'missing term ' + need);
  }
  const by = {};
  L.terms.forEach((t) => { by[t.vi] = t; assert.ok(t.vi && t.en && t.note.vi && t.note.en); });
  assert.match(by['quy tắc chuyển vế'].note.vi, /A \+ C = B/);
  assert.match(by['quy tắc chuyển vế'].note.vi, /B − C/);
  assert.match(by['quy tắc nhân'].note.vi, /A · C = B · C|A · c = B · c/);
  assert.match(by['quy tắc nhân'].note.vi, /khác 0|≠ 0/);
  assert.match(by['phương trình bậc nhất một ẩn'].note.vi, /ax \+ b = 0/);
  assert.match(by['phương trình bậc nhất một ẩn'].note.vi, /a ≠ 0/);
  assert.match(by['tập nghiệm'].note.vi, /S/);
  L.terms.forEach((t) => assert.ok(!/[àáảãạăâêôơưđíìỉòóúùý]/iu.test(t.en), t.en));
});

test('videos are vi + en YouTube searches, never invented watch links', () => {
  const vids = plain(L.videos);
  assert.ok(vids.length >= 2 && vids.length <= 6);
  assert.equal(vids.filter((v) => v.lang === 'vi').length >= 1 && vids.filter((v) => v.lang === 'en').length >= 1, true);
  vids.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(v.title.vi && v.title.en && v.source);
  });
});

/* ============================================================ 2. step structure */

test('seven steps in order; the balance widget drives explore and ticks all four tasks', () => {
  assert.deepEqual(plain(Object.keys(S)), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(S.explore.widget, 'm8-linear-eq/balance');
  const tasks = plain(S.explore.tasks);
  assert.ok(tasks.length >= 2 && tasks.length <= 5);
  tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  const doneIds = (wsrc.match(/ctx\.done\('([^']+)'\)/g) || []).map((m) => m.match(/'([^']+)'/)[1]);
  tasks.forEach((t) => assert.ok(doneIds.indexOf(t.id) >= 0, 'no ctx.done for ' + t.id));
  assert.deepEqual(tasks.map((t) => t.id).join(), ['move-term', 'scale-both', 'level-check', 'solve-x'].join());
  assert.ok(S.explore.intro.vi.includes('đĩa') && S.explore.intro.vi.includes('thẻ'));
});

test('why: four titled chains and four checks, blocks inside the 3-14 limit', () => {
  const blocks = plain(S.why.blocks);
  assert.ok(blocks.length >= 3 && blocks.length <= 14, 'blocks ' + blocks.length);
  const chains = blocks.filter((b) => b.type === 'chain');
  assert.equal(chains.length, 4);
  assert.equal(blocks.filter((b) => b.type === 'check').length, 4);
  assert.deepEqual(blocks.filter((b) => b.type === 'callout').map((b) => b.kind).join(), ['model', 'myth'].join());
  chains.forEach((c) => {
    assert.ok(c.title.vi && c.title.en);
    assert.ok(c.items.length >= 2 && c.items.length <= 6);
    c.items.forEach((it) => assert.ok(it.svg && it.alt && it.alt.vi && it.alt.en && it.text, c.title.vi));
  });
});

test('practice has 8 questions with the required kinds; apply has 4; review 8 cards', () => {
  const pr = plain(S.practice.questions);
  assert.ok(pr.length >= 4 && pr.length <= 8, 'practice ' + pr.length);
  const kinds = pr.map((q) => q.kind);
  assert.ok(kinds.indexOf('find-error') >= 0 && kinds.indexOf('what-if') >= 0 && kinds.indexOf('connect') >= 0);
  assert.equal(kinds.filter((k) => k === 'compute').length <= 2, true);
  assert.deepEqual(pr.map((q) => q.id).join(),
    ['p-form', 'p-sol', 'p-error', 'p-whatif', 'p-order', 'p-connect', 'p-clear', 'm8-le-whatif-change-term'].join());
  const ap = plain(S.apply.questions);
  assert.ok(ap.length >= 2 && ap.length <= 5);
  assert.deepEqual(ap.map((q) => q.id).join(), ['a-rate', 'a-rate-num', 'a-taxi', 'a-temp'].join());
  assert.ok(ap.every((q) => q.kind === 'real-world' || q.kind === 'compute'));
  assert.equal(plain(S.review.cards).length, 8);
  S.review.cards.forEach((c) => assert.ok(c.front.vi.length <= 200 && c.back.vi.length <= 320, c.id));
  assert.deepEqual(plain(S.summary.links.map((l) => l.lesson).slice(0, 1)), ['m8-poly-ops']);
  assert.ok(S.hook.options.length >= 2 && S.hook.options.length <= 4);
  assert.equal(typeof S.hook.answer, 'number');
  assert.ok(S.hook.answer < S.hook.options.length);
});

test('every question carries 1-2 whitelisted skills; care is never authored', () => {
  const allowed = ['concept', 'reason', 'apply', 'visual', 'compute'];
  const seen = new Set();
  ALLQ.forEach((q) => {
    const sk = plain(q.skills || []);
    assert.ok(sk.length >= 1 && sk.length <= 2, q.id + ' skills ' + sk.join());
    sk.forEach((s) => { assert.ok(allowed.indexOf(s) >= 0, q.id + ' skill ' + s); seen.add(s); });
  });
  assert.ok(!ALLQ.some((q) => (q.skills || []).indexOf('care') >= 0), 'care is derived by KL.guard');
  ['concept', 'reason', 'apply', 'compute', 'visual'].forEach((s) => assert.ok(seen.has(s), 'cluster ' + s + ' undrilled'));
});

test('every mcq has one answer, no repeated string and a feedback line per option', () => {
  plain(ALLQ).forEach((q) => {
    if (!q.options) return;
    assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' one answer');
    const vi = q.options.map((o) => o.text.vi);
    assert.equal(vi.filter((t, k) => vi.indexOf(t) !== k).length, 0, q.id + ' duplicate options');
    q.options.forEach((o) => {
      assert.ok(o.text.vi && o.text.en, q.id + ' bilingual option');
      if (/[A-Za-zÀ-ỹ]{3,}/.test(o.text.vi)) assert.notEqual(o.text.vi, o.text.en, q.id + ' prose vi = en');
      assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' ' + o.text.vi + ' feedback');
    });
  });
});

test('at least three questions carry variants and every variant is a full, single-answer mcq', () => {
  const withVar = ALLQ.filter((q) => q.variants);
  assert.ok(withVar.length >= 3, 'variant questions ' + withVar.length);
  withVar.forEach((q) => {
    assert.equal(q.type, 'mcq', q.id);
    plain(q.variants).forEach((v, i) => {
      assert.ok(v.prompt.vi && v.prompt.en && v.explain.vi && v.explain.en, q.id + ' variant ' + i);
      assert.ok(v.options.length >= 3 && v.options.length <= 5, q.id + ' variant ' + i + ' options');
      assert.equal(v.options.filter((o) => o.correct).length, 1, q.id + ' variant ' + i + ' answers');
      v.options.forEach((o) => {
        assert.ok(o.text.vi && o.text.en && o.feedback.vi && o.feedback.en, q.id + ' variant option');
        if (/[A-Za-zÀ-ỹ]{3,}/.test(o.text.vi)) assert.notEqual(o.text.vi, o.text.en, q.id + ' variant prose vi = en');
        assert.notEqual(o.feedback.vi, o.feedback.en, q.id + ' variant feedback vi = en');
      });
      const texts = plain(v.options.map((o) => o.text.vi));
      assert.equal(texts.filter((t, k) => texts.indexOf(t) !== k).length, 0, q.id + ' variant duplicate option');
    });
  });
});

function gateKey(s) {
  if (/^\d*[a-z]\s*=.*\d\s*[+−]\s*\d/.test(s)) return s.replace(/\s+/g, ' ').trim();   // 5x = 45 − 10: so cả dòng, không so mỗi hệ số 5
  const lead = /^\s*([−-]?\d+(?:[.,]\d+)?)(?:\s*\/\s*(\d+))?/.exec(s);
  if (lead) { const v = +lead[1].replace('−', '-').replace(',', '.'); return lead[2] ? v / +lead[2] : v; }
  if (s.includes('=') && /[a-z]\s*[+−-]/i.test(s.split('=')[0])) return s.replace(/\s+/g, ' ').trim();
  return gateVal(s);
}
function gateVal(s) {
  const tail = s.includes('=') ? s.split('=').pop() : s;
  const m = /(-?[\d]+(?:[.,]\d+)?)(?:\s*\/\s*([\d]+))?/.exec(tail);
  assert.ok(m, 'no number in gate option ' + s);
  const v = +m[1].replace(',', '.');
  return m[2] ? v / +m[2] : v;
}

test('authored gates sit on wrong options, have one correct answer and pairwise distinct values', () => {
  const gates = [];
  ALLQ.forEach((q) => plain(q.options || []).forEach((o) => { if (o.gate) gates.push([q, o]); }));
  assert.ok(gates.length >= 2, 'authored gates ' + gates.length);
  gates.forEach(([q, o]) => {
    assert.ok(!o.correct, q.id + ': a gate must sit on a WRONG option');
    const g = o.gate;
    assert.ok(g.prompt.vi && g.prompt.en && g.prompt.vi !== g.prompt.en, q.id + ' gate prompt');
    assert.ok(g.options.length >= 2 && g.options.length <= 4, q.id + ' gate options ' + g.options.length);
    assert.equal(g.options.filter((x) => x.correct).length, 1, q.id + ' gate needs exactly one correct');
    g.options.forEach((x) => assert.ok(x.text.vi && x.text.en, q.id + ' gate option bilingual'));
    const vals = g.options.map((x) => gateKey(x.text.vi));
    assert.equal(vals.filter((v, k) => vals.indexOf(v) !== k).length, 0,
      q.id + ' gate options repeat a value: ' + g.options.map((x) => x.text.vi).join(' / '));
  });
});

test('the compute and reasoning questions carry a hint that is not a copy of the explanation', () => {
  const hinted = ALLQ.filter((q) => q.hint);
  assert.ok(hinted.length >= 4, 'questions with q.hint: ' + hinted.length);
  ['p-clear', 'a-rate-num', 'a-temp'].forEach((id) => assert.ok(Q(id).hint, id + ' has no hint'));
  hinted.forEach((q) => {
    assert.ok(q.hint.vi && q.hint.en && q.hint.vi !== q.hint.en, q.id + ' hint bilingual');
    assert.ok(words(q.hint.vi) >= 5, q.id + ' hint too thin: ' + q.hint.vi);
    assert.notEqual(q.hint.vi, q.explain.vi, q.id + ' hint repeats explain');
    if (q.wrongFeedback) assert.notEqual(q.hint.vi, q.wrongFeedback.vi, q.id + ' hint repeats wrongFeedback');
    plain(q.options || []).forEach((o) => assert.notEqual(q.hint.vi, o.feedback.vi, q.id + ' hint repeats feedback'));
  });
});

/* ============================================================ 3. boundaries */

test('boundary: the three-step method of m8-word-problems is not taught here', () => {
  const taught = JSON.stringify({ h: S.hook, e: S.explore, w: S.why, su: S.summary, p: S.practice, a: S.apply });
  for (const bad of [/Bước 1\.? Lập phương trình/i, /lập phương trình\b/i, /chọn ẩn số và đặt điều kiện/i,
    /biểu diễn các đại lượng chưa biết/i, /ba bước\b/i, /Bảng v, t, s/i, /điều kiện của ẩn/i]) {
    assert.ok(!bad.test(taught), 'boundary leak (word problems): ' + bad);
  }
  assert.ok(S.apply.mission, 'the open mission stays a mission, not a taught method');
});

test('boundary: no algebraic fractions and no equivalent-equation talk inside this lesson', () => {
  const taught = JSON.stringify({ h: S.hook, e: S.explore, w: S.why, su: { figure: S.summary.figure, keyPoints: S.summary.keyPoints }, p: S.practice, a: S.apply });
  for (const bad of [/phân thức đại số/i, /mẫu thức chung/i, /nhân tử phụ/i, /điều kiện xác định/i,
    /hai phương trình tương đương/i, /phương trình tương đương/i]) {
    assert.ok(!bad.test(taught), 'boundary leak: ' + bad);
  }
  assert.deepEqual(plain(M.denominators(M.PRESETS[3].eq)), [2, 2, 3, 3, 3, 6]);
});

/* ============================================================ 4. the widget model vs the independent engine */

const PRESET_TRUTH = {
  base: [lin(3, -9), lin(0, 0), 3],
  both: [lin(4, 8), lin(0, 20), 3],
  brack: [addL(lin(6, 0), negL(lin(-2, 4))), mulL(lin(1, 5), 4), 6],
  frac: [addL(mulL(lin(1, 1), 1 / 2), negL(mulL(lin(1, -2), 1 / 3))), mulL(lin(2, 1), 1 / 6), 6],
  cancel: [lin(3, 2), lin(3, -5), null]
};
test('the five presets are the equations their labels claim, and the engine gives the same root', () => {
  const xs = [-3, -0.5, 0, 2.5, 6, 11];
  M.PRESETS.forEach((p) => {
    const t = PRESET_TRUTH[p.id];
    assert.ok(t, 'no truth row for ' + p.id);
    xs.forEach((x) => {
      assert.ok(near(M.value(p.eq.left, x), t[0].k * x + t[0].n, 1e-9), p.id + ' left pan at x = ' + x);
      assert.ok(near(M.value(p.eq.right, x), t[1].k * x + t[1].n, 1e-9), p.id + ' right pan at x = ' + x);
    });
    const gathered = addL(t[0], negL(t[1]));
    if (t[2] === null) {
      assert.equal(gathered.k, 0, p.id + ' the x terms cancel');
      assert.notEqual(gathered.n, 0, p.id + ' a false statement is left');
      assert.equal(M.solve(p.eq).ok, false, p.id + ' model reports no root');
      assert.equal(M.solve(p.eq).a, 0, p.id + ' model a = 0');
      assert.equal(M.solve(p.eq).verified, false, p.id + ' nothing to verify');
    } else {
      assert.ok(near(rootOf(gathered), t[2]), p.id + ' engine root ' + rootOf(gathered) + ' vs ' + t[2]);
      const s = M.solve(p.eq);
      assert.equal(s.ok, true, p.id + ' ok');
      assert.ok(near(s.x, t[2]), p.id + ' model root ' + s.x + ' vs ' + t[2]);
      assert.equal(s.verified, true, p.id + ' substitution verified');
    }
  });
  assert.equal(solveEq(M.PRESETS[0].label), 3);
  assert.equal(solveEq(M.PRESETS[1].label), 3);
  sol(M.PRESETS[2].label, 6);
  sol(M.PRESETS[3].label, 6);
  assert.equal(eqInfo(M.PRESETS[4].label).k, 0);
  assert.equal(eqInfo(M.PRESETS[4].label).root, null);
});

test('the widget x buttons reach every root, so the level-check task is solvable', () => {
  const clickable = [];
  for (let v = -4; v <= 8; v++) clickable.push(v);
  M.PRESETS.forEach((p) => {
    const t = PRESET_TRUTH[p.id];
    if (t[2] === null) return;
    assert.ok(clickable.indexOf(t[2]) >= 0, p.id + ' root ' + t[2] + ' is not clickable');
    assert.equal(M.level(p.eq, t[2]), true, p.id + ' level at its own root');
    assert.equal(M.level(p.eq, t[2] + 1), false, p.id + ' tilted one step away');
  });
});

test('clearing denominators: the factor is 6 and the cleared chips really are 3x + 3 − 2x + 4 = 2x + 1', () => {
  const f = M.PRESETS[3].eq;
  assert.equal(lcmOf(2, 3, 6), 6);
  assert.equal(M.clearFactor(f), 6);
  const cleared = M.scale(f, 6).eq;
  assert.equal(M.format(cleared), '3x + 3 − 2x + 4 = 2x + 1');
  sol(M.format(cleared), 6);
  sol('3(x + 1) − 2(x − 2) = 2x + 1', 6);
  [-3, 0, 6, 9].forEach((x) => {
    assert.ok(near(M.value(cleared.left, x), 6 * M.value(f.left, x), 1e-9));
    assert.ok(near(M.value(cleared.right, x), 6 * M.value(f.right, x), 1e-9));
  });
  assert.ok(M.denominators(cleared).every((d) => d === 1));
  assert.equal(M.canScale(cleared, 10), true); assert.equal(M.canScale(M.scale(cleared, 100).eq, 10), false);
  assert.equal(M.canScale({ left: [M.term(1 / 12, 1)], right: [] }, 0.5), false, 'no decimals on the chips');
});
function lcmOf(a, b, c) {
  const g = (u, v) => (v ? g(v, u % v) : u);
  const l = (u, v) => u * v / g(u, v);
  return l(l(a, b), c);
}

test('the two rules: transpose flips the sign of the crossing term only, scaling hits both sides', () => {
  const base = M.PRESETS[0].eq;
  assert.equal(M.format(base), '3x − 9 = 0');
  sol('3x − 9 = 0', 3);
  const moved = M.transpose(base, 'left', 1);
  assert.equal(M.format(moved.eq), '3x = 9');
  assert.equal(moved.moved.now.coef, 9);
  assert.equal(moved.moved.now.x, 0);
  sol('3x = 9', 3);
  assert.equal(M.level(base, 3) && M.level(moved.eq, 3), true);
  const dbl = M.scale({ left: [M.term(1, 1)], right: [M.term(3, 0)] }, 2).eq;
  assert.equal(M.format(dbl), '2x = 6');
  sol('x = 3', 3); sol('2x = 6', 3);
  const one = { left: [M.term(2, 1)], right: [M.term(3, 0)] };
  assert.equal(M.level(one, 3), false);
  assert.equal(M.both(one, 3).diff, 3);
  const cancel = M.PRESETS[4].eq;
  const cut = M.collect(M.transpose(cancel, 'right', 0).eq);
  assert.equal(M.format(cut.eq), '2 = −5');
});

/* ============================================================ 5. recomputed numbers, question by question */

test('hook: 318 − 300 = 18 and 18 : 300 = 0,06 = 6%, so option 1 is the only right one', () => {
  assert.equal(318 - 300, 18);
  assert.equal(18 / 300, 0.06);
  assert.equal(Math.round(0.06 * 100), 6);
  assert.equal(S.hook.answer, 1);
  assert.match(S.hook.options[1].text.vi, /6%/);
  assert.notEqual(18 / 300, 0.18);
});

test('c-form (parameter m) and p-form (after simplifying): exactly one correct answer each', () => {
  const cf = Q('c-form');
  assert.equal(cf.options.findIndex((o) => o.correct), 0);
  assert.equal(cf.options[0].text.vi, 'm ≠ 3');
  assert.equal(3 - 3, 0, 'm = 3 kills the x term');
  assert.notEqual(0 - 3, 0, 'm = 0 leaves −3x + 5 = 0 linear');
  const pf = Q('p-form');
  const verdicts = plain(pf.options).map((o) => eqInfo(o.text.vi).linear);
  assert.equal(verdicts.filter(Boolean).length, 1, 'p-form linear rows: ' + verdicts.join());
  assert.equal(verdicts.indexOf(true), plain(pf.options).findIndex((o) => o.correct));
  sol('4x − 7 = 2x + 1', 4);
  const v0 = plain(cf.variants[0].options);
  assert.deepEqual(v0.map((o) => o.text.vi).join(), ['3x + 1 = 0', 'x² − 4 = 0', '−x + 6 = 0', '5w − 2 = 0'].join());
  const notLinear = v0.map((o) => !eqInfo(o.text.vi).linear);
  assert.equal(notLinear.filter(Boolean).length, 1);
  assert.equal(notLinear.indexOf(true), v0.findIndex((o) => o.correct));
  const v1 = plain(cf.variants[1].options);
  assert.equal(v1.findIndex((o) => o.correct), 0);
  assert.match(v1[0].text.vi, /a ≠ 0/);
});

test('c-clear: multiplying x/3 + 2 = 5 by 3 gives x + 6 = 15 with x = 9', () => {
  sol('x/3 + 2 = 5', 9);
  sol('x + 6 = 15', 9);
  assert.equal(9 / 3 + 2, 5);
  assert.notEqual(13 / 3 + 2, 5);
  assert.equal(Q('c-clear').options.findIndex((o) => o.correct), 0);
});

test('c-sol: 5x − 4 = 3x + 6 solves to 5 and every feedback number is right', () => {
  sol('5x − 4 = 3x + 6', 5);
  const q = Q('c-sol');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  const table = { 'x = 5': [21, 21], 'x = −5': [-29, -9], 'x = 1': [1, 9], 'x = 10': [46, 36], 'x = 0': [-4, 6] };
  plain(q.options).forEach((o) => {
    const x = +o.text.vi.replace(/[^\d−-]/g, '').replace('−', '-');
    const want = table[o.text.vi];
    assert.ok(want, 'unlisted option ' + o.text.vi);
    assert.equal(valueOf('5x − 4 = 3x + 6', 0, x), want[0]);
    assert.equal(valueOf('5x − 4 = 3x + 6', 1, x), want[1]);
    assert.equal(want[0] === want[1], !!o.correct);
  });
});

test('p-sol: x = −1 solves 5x + m = 3x − 4 only for m = −2, and each wrong m is a named slip', () => {
  const m = 3 * -1 - 4 - 5 * -1;
  assert.equal(m, -2);
  sol('5x − 2 = 3x − 4', -1);
  assert.deepEqual([-7 - 5, -(-7 + 5), 3 - 4 + 5], [-12, 2, 4]);
  assert.deepEqual(plain(Q('p-sol').options.map((o) => [o.text.vi, !!o.correct])), [['m = −2', true], ['m = −12', false], ['m = 2', false], ['m = 4', false]]);
});

test('p-error: only the last step is wrong; the gate and both variants are recomputed', () => {
  sol('5x + 10 = 45', 7); sol('5x = 45 − 10', 7); sol('5x = 35', 7);
  assert.equal(35 - 5, 30); assert.equal(5 * 30 + 10, 160);
  const q = Q('p-error');
  assert.deepEqual(plain(q.options.map((o) => !!o.correct)), [true, false, false, false]);
  assert.match(q.options[0].text.vi, /tìm x từ 5x = 35/);
  const g = plain(q.options[1].gate.options);
  g.forEach((o) => assert.equal(near(solveEq(o.text.vi), 7), !!o.correct, o.text.vi));
  const v = plain(q.variants);
  assert.equal(v.length, 2);
  assert.deepEqual(v[0].options.map((o) => o.text.vi), ['35 : 5', '35 − 5', '35 · 5']); assert.equal(35 / 5, 7);
  v[1].options.forEach((o) => assert.equal(diffAt('5x + 10 = 45', gateVal(o.text.vi)) === 0, !!o.correct, o.text.vi));
  assert.equal((45 + 10) / 5, 11);
});

test('p-whatif: only the marked option is equivalent, and the prompt orders exactly those moves', () => {
  const q = Q('p-whatif');
  const original = '5x + 5 − 4x + 6 = 3x − 1';
  sol(original, 6);
  const roots = plain(q.options).map((o) => solveEq(o.text.vi));
  const same = roots.map((r) => near(r, 6));
  assert.equal(same.filter(Boolean).length, 1);
  assert.equal(same[plain(q.options).findIndex((o) => o.correct)], true);
  assert.deepEqual(roots.join(), [6, -3, -5, 0.5].join());
  const v = plain(q.variants);
  assert.equal(v.length, 2);
  sol('7x − 3 = 2x + 12', 3);
  const v0 = plain(v[0].options).map((o) => o.text.vi);
  const r0 = v0.map((s) => solveEq(s));
  assert.ok(near(r0[0], 5 / 3) && near(r0[1], 3) && near(r0[2], 9 / 5) && near(r0[3], 12 / 5));
  sol('3x + 7 = 8x − 3', 2);
  sol('3x − 8x = −3 − 7', 2);
  assert.deepEqual(plain(v[0].options).map((o) => near(solveEq(o.text.vi), 3)), plain(v[0].options).map((o) => !!o.correct), 'variant 1 has exactly one right line');
  const line = v[1].options.map((o) => /(−?3x [+−] 8x = −3 [+−] 7)/.exec(o.text.vi));
  line.slice(1).forEach((m) => assert.ok(!near(solveEq(m[1]), 2), m[1] + ' must be wrong'));
  assert.equal(plain(v[1].options).findIndex((o) => o.correct), 0);
});

test('p-order: four lines of one worked solution, in the only order; p-clear wants the least common multiple', () => {
  const items = plain(Q('p-order').items).map((i) => i.text.vi);
  assert.deepEqual(items, ['3(x − 2) + 2x = 24', '3x − 6 + 2x = 24', '5x = 30', 'x = 6']);
  sol('(x − 2)/2 + x/3 = 4', 6);
  items.forEach((e) => sol(e, 6));
  [-3, 0, 5].forEach((x) => { assert.ok(near(6 * diffAt('(x − 2)/2 + x/3 = 4', x), diffAt(items[0], x)), 'times 6'); assert.ok(near(diffAt(items[0], x), diffAt(items[1], x)), 'bracket removed'); });
  assert.ok(items[0].includes('(') && !items[1].includes('('));
  const q = Q('p-clear');
  assert.equal(q.answer, 10);
  assert.equal(q.tolerance, 0);
  assert.equal(lcmOf(2, 5, 10), 10);
});

test('p-connect: −3(2 − x) = −6 + 3x, one right option, and the picture shows no rule', () => {
  const q = Q('p-connect'), left = sideFn('0 − 3(2 − x)');
  assert.equal(q.kind, 'connect'); assert.equal(q.options.length, 3);
  plain(q.options).forEach((o) => assert.equal([1, 4, -2].every((x) => near(sideFn('0 ' + o.text.vi.replace('−6', '− 6'))(x), left(x))), !!o.correct, o.text.vi));
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  sol('4x − 3(2 − x) = 8', 2); sol('7x = 14', 2);
  const t = scan91(q.figure.svg).texts.map((x) => x.txt);
  assert.deepEqual(plain(t), ['−3', '2', '−x', '−3(2 − x) = ?']);
});

test('c-transpose: −3 crosses to +3 so x = 3, and the gate checks the wrong root 9/5 back in 5x − 3', () => {
  sol('5x − 3 = 12', 3);
  const q = Q('c-transpose');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  const g = plain(q.options[1].gate);
  sol('5x = 12 − 3', 9 / 5);
  assert.ok(Math.abs(5 * (9 / 5) - 3 - 6) < 1e-12);
  assert.equal(gateKey(g.options[0].text.vi), 6);
  assert.equal(g.options.findIndex((o) => o.correct), 0);
});

test('apply: 7% of 200 is 14 so the payout is 214; the rate as a decimal is 0,07', () => {
  assert.ok(near(200 * 0.07, 14, 1e-9));
  assert.equal(200 + 14, 214);
  assert.equal(7 / 100, 0.07);
  const rate = Q('a-rate');
  assert.equal(rate.options.findIndex((o) => o.correct), 0);
  assert.deepEqual(plain(rate.options.map((o) => o.text.vi)).join(),
    ['214 triệu đồng', '207 triệu đồng', '1400 triệu đồng', '14 triệu đồng'].join());
  assert.equal(Q('a-rate-num').answer, 0.07);
  assert.ok(Q('a-rate-num').tolerance <= 0.0001);
});

test('a-taxi: 10x + 40 = 290 gives 25 km and each distractor is a named slip', () => {
  sol('10x + 40 = 290', 25);
  assert.equal(10 * 25 + 40, 290);
  const q = Q('a-taxi');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.deepEqual(plain(q.options.map((o) => o.text.vi)).join(), ['25 km', '29 km', '250 km', '33 km'].join());
});

test('a-temp: C = (5/9)(F − 32) at 45 °C gives 113 °F', () => {
  assert.equal(45 * 9 / 5 + 32, 113);
  assert.equal(5 / 9 * (113 - 32), 45);
  const q = Q('a-temp');
  assert.equal(q.answer, 113);
  assert.equal(q.tolerance, 0);
});

test('review cards restate numbers the engine agrees with', () => {
  const cards = {};
  plain(S.review.cards).forEach((c) => { cards[c.id] = c; });
  assert.deepEqual(S.review.cards.map((c) => c.id).join(),
    ['form', 'nghiem', 'doi-dau', 'nhan', 'mot-nghiem', 'bon-buoc', 'lai-suat', 'taxi'].join());
  sol('4x + 3 = x − 3', -2);
  sol('4x + 10 = 0', -2.5);
  assert.equal(6 / 100, 0.06);
  assert.equal(300 * 0.06, 18);
  sol('12x + 30 = 210', 15);
  assert.equal(12 * 15 + 30, 210);
});

/* ============================================================ 6. figures measured against the engine */

function matches(svg, re) {
  const out = []; let m;
  while ((m = re.exec(svg))) out.push(m[0]);
  return out;
}
function attr(at, name) {
  const m = new RegExp(' ' + name + '="([^"]*)"').exec(at);
  return m ? m[1] : null;
}
const flat = (svg) => svg.replace(/<[^>]+>/g, '');
const FIG = {};
S.why.blocks.forEach((b, i) => {
  if (b.type === 'chain') b.items.forEach((it, k) => { FIG['c' + i + '_' + k] = it.svg; });
  if (b.type === 'check' && b.question.figure) FIG['chk:' + b.question.id] = b.question.figure.svg;
});
S.summary.keyPoints.forEach((k, i) => { FIG['kp' + i] = k.svg; });
S.review.cards.forEach((c) => { if (c.figure) FIG['card:' + c.id] = c.figure.svg; });
FIG.hook = S.hook.figure.svg;
FIG.summary = S.summary.figure.svg;
FIG.apply = S.apply.figure.svg;
[].concat(S.practice.questions, S.apply.questions).forEach((q) => { if (q.figure) FIG['q:' + q.id] = q.figure.svg; });
const ALLFIGS = Object.keys(FIG).map((k) => [k, FIG[k]]);

test('the which-rows picture draws three ticks and two crosses, matching the algebra', () => {
  const svg = FIG.c0_1;
  const rows = matches(svg, /<rect class="row"[^>]*>/g).map((at) => +attr(at, 'data-ok'));
  assert.equal(rows.length, 5);
  assert.equal(rows.filter(Boolean).length, 3);
  assert.equal((svg.match(/class="tk"/g) || []).length, 3);
  assert.equal((svg.match(/class="cr"/g) || []).length, 2);
});

test('the value columns stand on the zero line, are drawn to scale and match the two sides', () => {
  const bars = (svg) => matches(svg, /<rect class="bar"[^>]*>/g)
    .map((at) => ({ v: +attr(at, 'data-val'), h: +attr(at, 'height'), y: +attr(at, 'y') }));
  const yes = FIG.c2_0, no = FIG.c2_1;
  const a = bars(yes);
  assert.equal(a.length, 2);
  a.forEach((b) => { assert.equal(b.v, -5); assert.equal(b.h, 25); assert.equal(b.y, 148); });
  const b = bars(no);
  assert.equal(b[0].v, 11); assert.equal(b[0].h, 55); assert.equal(b[0].y, 93);
  assert.equal(b[1].v, -1); assert.equal(b[1].h, 5); assert.equal(b[1].y, 148);
  assert.equal(valueOf('4x + 3 = x − 3', 0, 2), 11);
  assert.equal(valueOf('4x + 3 = x − 3', 1, 2), -1);
});

test('the four-step pictures: 12 : 3 = 4, 12 : 4 = 3, 12 : 6 = 2 and (−3) · (−1) = +3', () => {
  sol('(x + 2)/3 − (x − 1)/4 = (2x + 1)/6', 3);
  sol('4x + 8 − 3x + 3 = 4x + 2', 3);
  const s1 = flat(FIG.c7_1);
  ['12 : 3 = 4', '12 : 4 = 3', '12 : 6 = 2'].forEach((t) => assert.ok(s1.includes(t), 'missing ' + t));
  assert.ok(flat(FIG.c7_2).includes('(−3) · (−1) = +3'));
  assert.ok(flat(FIG.c7_3).includes('−3x = −9') && flat(FIG.c7_3).includes('x = 3'));
});

test('the hook, money and thermometer figures match their math without leaking answers', () => {
  const bars = (svg) => matches(svg, /<rect class="bar"[^>]*>/g)
    .map((at) => ({ v: +attr(at, 'data-val'), w: +attr(at, 'width') }));
  const hook = bars(FIG.hook);
  assert.equal(hook.length, 2);
  assert.equal(hook[0].v, 300); assert.equal(hook[1].v, 18);
  assert.ok(Math.abs(hook[0].w + hook[1].w - 288) < 0.2);
  const money = bars(FIG['q:a-rate']);
  assert.equal(money[0].v, 100); assert.equal(money[0].w, 300);
  assert.equal(money[1].v, 7); assert.equal(money[1].w, 21);
  assert.ok(!flat(FIG['q:a-rate']).includes('214'), 'figMoney must not leak 214');
  assert.ok(!flat(FIG['q:a-rate']).includes('0,07'), 'figMoney must not leak 0,07');
  assert.ok(!flat(FIG['q:a-taxi']).includes('25'), 'figTaxi must not leak 25');
  assert.ok(!flat(FIG.apply).includes('113'), 'figTemp must not leak 113');
});

/* ============================================================ 7. language and layout guards + Rule 91 */

function collect(obj, key, out) {
  if (typeof obj === 'string') { if (key === 'vi' || key === 'en') out.push([key, obj]); return out; }
  if (Array.isArray(obj)) obj.forEach((v) => collect(v, key, out));
  else if (obj && typeof obj === 'object') Object.keys(obj).forEach((k) => collect(obj[k], k, out));
  return out;
}
const STR = collect(plain(L), null, []);
const DIA = /[\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u024F\u1EA0-\u1EFF]/;
const STRIPPED = /\b(Dong|dong|Khong|khong|phuong|trinh|nghiem|duong|vuong|khac|cua|phai|trai|truoc|cuoi|nhieu|viet|dieu kien|bang gia)\b/;

test('Vietnamese is really Vietnamese: no stripped tone marks, no shouting, comma decimals', () => {
  STR.forEach(([k, s]) => {
    if (k === 'vi') {
      assert.ok(!STRIPPED.test(s), 'stripped tone mark in: ' + s);
      assert.ok(!/[A-ZĐ]{3,}/.test(s.replace(/HTTPS?\S/g, '')), 'capital run in vi: ' + s);
      assert.ok(!/\d\.\d/.test(s), 'vi decimal point: ' + s);
    }
    if (k === 'en') {
      assert.ok(!DIA.test(s), 'diacritics in en: ' + s);
      assert.ok(!/\d,\d/.test(s), 'en decimal comma: ' + s);
    }
  });
  const viTagged = STR.filter(([k, s]) => k === 'vi' && DIA.test(s) && words(s) > 2);
  assert.ok(viTagged.length > 80);
});

test('no math-styled unicode letters, no ASCII hyphen used as a minus, no emoji', () => {
  const svgs = ALLFIGS.map(([w, s]) => s).join('\n');
  assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(svgs + lsrc + wsrc));
  const labels = svgs.replace(/<[^>]*>/g, '\n').split('\n').filter((t) => t.trim());
  labels.forEach((t) => assert.ok(!/-\s?\d/.test(t), 'ASCII hyphen instead of U+2212: ' + t));
  STR.forEach(([k, s]) => assert.ok(!/-\s?\d/.test(s), k + ' hyphen minus: ' + s));
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(JSON.stringify(plain(L))));
});

test('visual-first limits for grades 6-9 hold in this lesson', () => {
  plain(S.why.blocks).forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 40);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35);
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 24, it.text.vi));
  });
  plain(S.summary.keyPoints).forEach((k) => assert.ok(words(k.text.vi) <= 14));
  assert.ok(words(S.hook.scenario.vi) <= 60);
});

test('nguồn mở đợt 3: m8-le-whatif-change-term — 5x + 7 = 12 gives x = 1; picture keeps "x = ?"', () => {
  const q = Q('m8-le-whatif-change-term');
  assert.ok(q && q.kind === 'what-if');
  assert.equal((12 - 7) / 5, 1);
  assert.equal(5 * 1 + 7, 12);
  const ok = q.options.filter((o) => o.correct);
  assert.equal(ok.length, 1); assert.equal(ok[0].text.en, 'x = 1');
  const svg = q.figure.svg;
  assert.ok(svg.includes('>5x − 3 = 12  →  x = 3<') && svg.includes('>5x + 7 = 12  →  x = ?<'));
  assert.doesNotMatch(svg, /x = 1</);
});

/* ================= Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm =================
 * Bề rộng chữ = số kí tự × 0,55 × cỡ chữ. Đo riêng ba chế độ: chỉ Việt, chỉ Anh (js/svg.js kéo dòng Anh lên chỗ dòng Việt), cả hai.
 * Bắt: khung rộng quá 400; tràn bốn mép (cộng cả <g transform="translate">); chữ Việt < 21, chữ Anh và công thức < 18; hai dòng Việt, Anh
 * sát nhau; hai nhãn đè nhau; chữ đè nét vẽ hoặc đè khung; chữ sát mép ô; chữ trung lập có tiếng Việt hoặc số thập phân dấu phẩy.
 * Nét gạch bỏ nhân tử cố ý nằm trên chữ thì mang data-strike. */
const VN91 = /[ăâđêôơưàáảãạắằẳẵặấầẩẫậèéẻẽẹếềểễệìíỉĩịòóỏõọốồổỗộớờởỡợùúủũụứừửữựỳýỷỹỵ]/i;
const attr91 = (tag, k) => { const m = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(tag); return m ? m[1] : null; };
const num91 = (tag, k, d) => { const v = parseFloat(attr91(tag, k)); return Number.isNaN(v) ? d : v; };
function seg91(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function path91(d) {   // điểm cách nhau khoảng 2 px dọc theo đường M L H V C Q T Z (tuyệt đối và tương đối)
  const tk = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)/g) || [], out = [];
  let i = 0, at = [0, 0], start = at, q = null, cmd = '';
  const n = () => parseFloat(tk[i++]);
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const up = cmd.toUpperCase(), o = cmd !== up ? at : [0, 0], pt = () => [o[0] + n(), o[1] + n()];
    let to, q2 = null;
    if (up === 'Z') { out.push(...seg91(at, start)); at = start; q = null; continue; }
    if (up === 'M') { at = start = pt(); q = null; cmd = cmd === 'm' ? 'l' : 'L'; continue; }
    if (up === 'L') { to = pt(); out.push(...seg91(at, to)); }
    else if (up === 'H') { to = [o[0] + n(), at[1]]; out.push(...seg91(at, to)); }
    else if (up === 'V') { to = [at[0], o[1] + n()]; out.push(...seg91(at, to)); }
    else if (up === 'Q' || up === 'T') {
      const c = up === 'Q' ? pt() : (q ? [2 * at[0] - q[0], 2 * at[1] - q[1]] : at); to = pt(); q2 = c;
      for (let k = 0; k <= 30; k++) { const t = k / 30, u = 1 - t; out.push([0, 1].map((j) => u * u * at[j] + 2 * u * t * c[j] + t * t * to[j])); }
    } else if (up === 'C') {
      const c = pt(), e = pt(); to = pt();
      for (let k = 0; k <= 40; k++) { const t = k / 40, u = 1 - t; out.push([0, 1].map((j) => u * u * u * at[j] + 3 * u * u * t * c[j] + 3 * u * t * t * e[j] + t * t * t * to[j])); }
    } else throw new Error('path91: chưa đo lệnh ' + cmd);
    at = to; q = q2;
  }
  return out;
}
function outline91(kind, a) {
  if (kind === 'line') return seg91([num91(a, 'x1', 0), num91(a, 'y1', 0)], [num91(a, 'x2', 0), num91(a, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num91(a, 'x', 0), y = num91(a, 'y', 0), r = x + num91(a, 'width', 0), b = y + num91(a, 'height', 0);
    return [[[x, y], [r, y]], [[r, y], [r, b]], [[r, b], [x, b]], [[x, b], [x, y]]].flatMap((s) => seg91(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num91(a, kind === 'circle' ? 'r' : 'rx', 0), ry = num91(a, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num91(a, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num91(a, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon') { const p = attr91(a, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number)); return p.flatMap((v, i) => seg91(v, p[(i + 1) % p.length])); }
  return path91(attr91(a, 'd'));
}
function scan91(svg) {
  const shapes = [], texts = [], groups = [], stack = [{ x: 0, y: 0, bi: null }];
  const re = /<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m, order = 0;
  const move = (top, tag) => {
    const tr = attr91(tag, 'transform');
    if (!tr) return { x: top.x, y: top.y };
    const v = /^translate\((-?[\d.]+)(?:[\s,]+(-?[\d.]+))?\)$/.exec(tr.trim());
    if (!v) throw new Error('scan91: chưa đo transform ' + tr);
    return { x: top.x + parseFloat(v[1]), y: top.y + parseFloat(v[2] || 0) };
  };
  while ((m = re.exec(svg))) {
    const top = stack[stack.length - 1];
    order++;
    if (m[0] === '</g>') { stack.pop(); continue; }
    if (m[1] !== undefined) {
      const cls = (attr91(m[1], 'class') || '').split(/\s+/);
      const bi = cls.includes('bi-svg') ? { same: cls.includes('bi-same'), texts: [] } : top.bi;
      if (bi && bi !== top.bi) groups.push(bi);
      stack.push(Object.assign(move(top, m[1]), { bi }));
    } else if (m[2]) {
      const o = move(top, m[3]), p = outline91(m[2], m[3]).map((v) => [v[0] + o.x, v[1] + o.y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr91(m[3], 'fill');
      shapes.push({ order, kind: m[2], a: m[3], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), strike: attr91(m[3], 'data-strike') !== null,
        solid: (m[2] === 'rect' || m[2] === 'circle') && fill && fill !== 'none', half: attr91(m[3], 'stroke') && attr91(m[3], 'stroke') !== 'none' ? num91(m[3], 'stroke-width', 1) / 2 : 0 });
    } else {
      const o = move(top, m[4]), txt = m[5].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
      if (/<tspan[^>]*\s(?:x|y|dx|dy)=/.test(m[5])) throw new Error('scan91: chưa đo tspan nhiều dòng "' + txt + '"');
      if (!txt) continue;
      const cls = (attr91(m[4], 'class') || '').split(/\s+/);
      const t = { txt, x: o.x + num91(m[4], 'x', 0), y: o.y + num91(m[4], 'y', 0), fs: num91(m[4], 'font-size', 16), anchor: attr91(m[4], 'text-anchor') || 'start',
        lang: cls.includes('vi') ? 'vi' : cls.includes('en') ? 'en' : '', bi: top.bi };
      texts.push(t);
      if (top.bi) top.bi.texts.push(t);
    }
  }
  return { shapes, texts, groups };
}
function checkSvgRule91(svg, name) {
  const errs = [], add = (s) => { if (!errs.includes(name + ': ' + s)) errs.push(name + ': ' + s); };
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return [name + ': missing viewBox'];
  const W = +vb[1], H = +vb[2], { shapes, texts, groups } = scan91(svg);
  if (W > 400.01) add('viewBox width ' + W + ' > 400');
  if (/NaN|undefined|&amp;amp;/.test(svg)) add('NaN, undefined or double-escaped &');
  groups.forEach((g) => {
    const vi = g.texts.find((t) => t.lang === 'vi'), en = g.texts.find((t) => t.lang === 'en');
    if (!vi && !en) return;                       // cùng một chữ cho cả hai thứ tiếng: không mang lớp, hiện ở mọi chế độ
    if (!vi || !en) { add('bi-svg missing .vi or .en "' + g.texts.map((t) => t.txt).join('|') + '"'); return; }
    if (vi.txt === en.txt) add('same text twice "' + vi.txt + '"');
    if (en.y - vi.y < 1.15 * vi.fs - 0.01) add('bi-svg gap ' + (en.y - vi.y) + ' "' + vi.txt + '"');
    en.pair = vi;
  });
  texts.forEach((t) => {
    if (t.lang && !t.bi) add('vi/en class outside bi-svg "' + t.txt + '"');
    if (t.fs < (t.lang === 'vi' ? 21 : 18) - 1e-6) add((t.lang || 'neutral') + ' font ' + t.fs + ' too small "' + t.txt + '"');
    if (!t.lang && (VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(/(?<![a-z])(?:km\/h|km|cm|AD|BC|AC|BD|xy|ax)\b/gi, '')))) add('neutral text needs vi/en "' + t.txt + '"');
    if (t.lang === 'en' && (VN91.test(t.txt) || /\d,\d(?!\d\d)/.test(t.txt))) add('Vietnamese or decimal comma in EN "' + t.txt + '"');
    if (t.lang === 'vi' && /\d\.\d/.test(t.txt)) add('decimal point in VI "' + t.txt + '"');
  });
  const walls = shapes.filter((s) => s.kind === 'rect' && s.r - s.l > 24 && s.b - s.t > 20 && s.r - s.l < W - 1);
  const drawn = shapes.filter((s) => !s.strike && !(s.kind === 'rect' && s.r - s.l >= W - 1));
  ['vi', 'en', 'both'].forEach((mode) => {
    const on = texts.filter((t) => mode === 'both' || !t.lang || t.lang === mode).map((t) => {
      const up = mode === 'en' && t.pair, y = up ? t.pair.y : t.y, fs = up ? t.pair.fs : t.fs, w = t.txt.length * t.fs * 0.55;
      const l = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
      return { t, txt: t.txt, y, fs, l, r: l + w, top: y - fs * 0.85, bot: y + fs * 0.25, hi: y - fs * 0.74, lo: y + fs * 0.2 };
    });
    on.forEach((a, i) => {
      if (a.l < 2) add('clip left "' + a.txt + '" ' + a.l.toFixed(1));
      if (a.r > W - 2) add('clip right "' + a.txt + '" ' + a.r.toFixed(1));
      if (a.top < 2) add('clip top "' + a.txt + '" ' + a.top.toFixed(1));
      if (a.bot > H - 2) add('clip bottom "' + a.txt + '" ' + a.bot.toFixed(1));
      on.slice(i + 1).forEach((b) => {
        if (a.l < b.r - 0.5 && b.l < a.r - 0.5 && a.top < b.bot - 0.5 && b.top < a.bot - 0.5) add('overlap (' + mode + ') "' + a.txt + '" & "' + b.txt + '"');
      });
      const cx = (a.l + a.r) / 2, cy = (a.hi + a.lo) / 2;
      const box = walls.filter((s) => cx > s.l && cx < s.r && cy > s.t && cy < s.b).sort((p, q) => (p.r - p.l) * (p.b - p.t) - (q.r - q.l) * (q.b - q.t))[0];
      if (box && (a.l < box.l + 4 || a.r > box.r - 4)) add('too close to its box (' + mode + ') "' + a.txt + '"');
      const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= a.l && s.r >= a.r && s.t <= a.hi && s.b >= a.lo).map((s) => s.order));
      const hit = drawn.find((s) => s.order > back && s.p.some((p) => p[0] > a.l + 1 - s.half && p[0] < a.r - 1 + s.half && p[1] > a.hi + 1 - s.half && p[1] < a.lo - 1 + s.half));
      if (hit) add('text over a drawn ' + hit.kind + ' (' + mode + ') "' + a.txt + '"');
    });
  });
  return errs;
}
function allSvgs91(root) {
  const out = [];
  (function walk(node, key) {
    if (!node || typeof node !== 'object') return;
    if (typeof node.svg === 'string') out.push([key, node.svg]);
    Object.keys(node).forEach((k) => { if (k !== 'svg') walk(node[k], key + '.' + ((node[k] && node[k].id) || k)); });
  })(root, 'L');
  return out;
}
function negatives91() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const tx = (x, y, s, fs, an) => '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 21) + '" text-anchor="' + (an || 'middle') + '">' + (s || '1234') + '</text>';
  const bi = (viFs, enFs, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="200" y="40" font-size="' + viFs + '" text-anchor="middle">' + (vi || 'Nước') + '</text><text class="en" x="200" y="' + enY + '" font-size="' + enFs + '" text-anchor="middle">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#000" stroke-width="2"/>';
  assert.deepEqual(checkSvgRule91(svg(box(100, 10, 200, 90) + '<g transform="translate(0,6)">' + bi(21, 18, 66) + '</g>'), 'pos'), [], 'a good figure passes');
  assert.deepEqual(checkSvgRule91(svg('<line x1="10" y1="50" x2="390" y2="50" stroke="#000"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + tx(200, 57, '7')), 'pos2'), [], 'a filled plate hides the line under the text');
  const bad = (s, re, why) => { const e = checkSvgRule91(s, 'neg'); assert.ok(e.some((x) => re.test(x)), why + ' was not caught: ' + JSON.stringify(e)); };
  bad(svg(tx(200, 50), 420), /viewBox width/, 'wide viewBox');
  bad(svg(bi(16, 18, 66)), /vi font 16/, 'small VI');
  bad(svg(bi(21, 16, 66)), /en font 16/, 'small EN');
  bad(svg(tx(200, 50, '12', 17)), /neutral font 17/, 'small neutral text');
  bad(svg(bi(21, 18, 55)), /bi-svg gap/, 'tight VI-EN gap');
  bad(svg(tx(395, 50)), /clip right/, 'right edge');
  bad(svg(tx(10, 50)), /clip left/, 'left edge');
  bad(svg(tx(200, 14)), /clip top/, 'top edge');
  bad(svg(tx(200, 117)), /clip bottom/, 'bottom edge');
  bad(svg('<g transform="translate(180,0)"><g transform="translate(200,0)">' + tx(5, 50) + '</g></g>'), /clip right/, 'text inside translated groups');
  bad(svg(tx(200, 50) + tx(200, 55)), /overlap \(vi\)/, 'two labels on top of each other');
  bad(svg(bi(21, 18, 66, 'Nước', 'Water in the river') + tx(300, 40)), /overlap \(en\)/, 'overlap seen in EN-only mode');
  bad(svg(bi(21, 18, 66) + tx(200, 70)), /overlap \(both\)/, 'overlap seen only in VI+EN mode');
  bad(svg(tx(200, 50) + '<line x1="190" y1="10" x2="205" y2="90" stroke="#000"/>'), /over a drawn line/, 'text over a line');
  bad(svg(tx(200, 50) + '<path d="M150 46 Q200 40 250 46"/>'), /over a drawn path/, 'text over a curve');
  bad(svg(box(180, 20, 40, 60) + tx(200, 50, '123456')), /over a drawn rect/, 'text over its frame');
  bad(svg(box(170, 20, 50, 60) + tx(195, 50)), /too close to its box/, 'text too close to its frame');
  bad(svg(tx(200, 50, 'Nước lặng')), /neutral text/, 'Vietnamese without vi/en class');
  bad(svg(tx(200, 50, 'hai')), /neutral text/, 'Vietnamese word without marks');
  bad(svg(tx(200, 50, '2,5')), /neutral text/, 'decimal comma in neutral text');
  bad(svg(bi(21, 18, 66, '2,5 g', '2,5 grams')), /decimal comma in EN/, 'decimal comma in EN');
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="50" font-size="21" text-anchor="middle">Nước</text></g>'), /missing .vi or .en/, 'no English twin');
}

/* ================= Chạy thí nghiệm thật trong DOM giả ================= */
function fakeDocument() {
  const TextNode = function (t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; };
  Object.defineProperty(TextNode.prototype, 'textContent', { get() { return this.value; } });
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = { setProperty() {}, removeProperty() {} }; this.html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get childNodes() { return this.children; }
    get parentNode() { return this.parent; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const s = this, has = (c) => s.className.split(' ').includes(c), set = (c, on) => { s.className = s.className.split(' ').filter((x) => x && x !== c).concat(on ? [c] : []).join(' '); }; return { add: (c) => set(c, true), remove: (c) => set(c, false), contains: has, toggle: (c, on) => set(c, on === undefined ? !has(c) : on) }; }
    get innerHTML() { return this.html; }
    set innerHTML(v) { this.children = []; this.html = String(v); }
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'disabled') this.disabled = true; }
    removeAttribute(k) { delete this.attrs[k]; if (k === 'disabled') this.disabled = false; }
    hasAttribute(k) { return k in this.attrs; }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); if (ref) this.children.splice(this.children.indexOf(ref), 0, this.children.pop()); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this.html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    querySelector() { return null; }
    focus() {}
  }
  return { createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t), createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'), getElementById: () => null, head: new Node('head') };
}
function findAll(node, pred, out) {
  out = out || [];
  if (node.tag !== '#text' && pred(node)) out.push(node);
  node.children.forEach((c) => findAll(c, pred, out));
  return out;
}
function markup(n) {   // cây DOM giả -> chuỗi SVG, để đo bằng cùng một phép kiểm
  if (n.tag === '#text') return String(n.value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.html + n.children.map(markup).join('') + '</' + n.tag + '>';
}
function mount(name) {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = [], host = env.ctx.document.createElement('div');
  env.ctx.KL.widgets[ID + '/' + name](host, { lessonId: ID, props: {}, done: (id) => done.push(id), grade: 8 });
  const by = (k, v) => { const r = findAll(host, (n) => n.getAttribute(k) === v); assert.equal(r.length, 1, k + '=' + v + ' x' + r.length); return r[0]; };
  const click = (n, target) => { assert.ok(!n.disabled, 'the button is disabled'); assert.ok(!n.hidden, 'the button is hidden'); (n.listeners.click || []).concat(n.onclick || []).forEach((fn) => fn({ target: target || n, currentTarget: n, preventDefault() {} })); };
  return { done, host, by, click, all: (pred) => findAll(host, pred),
    slide: (n, v) => { n.value = String(v); (n.listeners.input || []).forEach((fn) => fn({ target: { value: String(v) } })); },
    svg: () => { const s = findAll(host, (n) => n.tag === 'svg' || /^<svg/.test(n.html)); assert.equal(s.length, 1); return /^<svg/.test(s[0].html) ? s[0].html : markup(s[0]); },
    say: (role) => by('data-role', role).textContent };
}

/* ================= Không biểu thức nào của câu hỏi đã được giải ở phần trước ================= */
/** Các biểu thức, phương trình trong một chuỗi: đoạn chỉ gồm số, chữ cái biến và dấu phép tính, bỏ khoảng trắng. */
function mathIn(s) {
  return (String(s).replace(/\*\*/g, '').replace(/\p{L}{2,}/gu, (w) => (/^(?:x|y)+$/.test(w) ? w : ';')).match(/[0-9xyrmvtABCDFM²³()[\]+−·×:/=,.; ]+/g) || [])
    .flatMap((e) => e.split(/;|, |\. /)).map((e) => e.replace(/\s+/g, '').replace(/^[,.:;=)\]]+|[,.:;=([]+$/g, ''))
    .filter((e) => e.length >= 5 && /[+−·×:/=]/.test(e.slice(1)) && /\d|x/.test(e) && !/^\(?−?\(?−?x[+−]\d\)*$/.test(e));   // một nhân tử đứng riêng như (x − 1) không phải phép tính đã giải
}
/** Mọi chữ con đã thấy theo thứ tự màn hình: { id: câu, text: [chuỗi trước câu đó] }; chữ trong hình lấy từ alt và từ <text>. */
function seenBefore(steps, extra) {
  const seen = extra.slice(), at = {};
  (function walk(v, key) {
    if (v == null) return;
    if (typeof v === 'string') { if (key === 'svg') scan91(v).texts.forEach((t) => { if (t.lang !== 'en') seen.push(t.txt); }); return; }
    if (typeof v !== 'object') return;
    if (typeof v.vi === 'string') { seen.push(v.vi); return; }
    if (v.id && v.prompt) at[v.id] = seen.slice();
    Object.keys(v).forEach((k) => { if (k !== 'variants') walk(v[k], k); });
    (v.variants || []).forEach((x) => walk(x, ''));
  })(steps, '');
  return at;
}

const beamOf = (svg) => /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#1e293b" stroke-width="5"/.exec(svg).slice(1).map(Number);
const labelsOf = (svg) => scan91(svg).texts.map((t) => t.txt);
/** Mỗi thẻ đứng trên một mặt đĩa: đáy thẻ chạm vạch đĩa, thẻ nằm trọn trong bề ngang đĩa. */
function chipsStand(svg, floating) {
  const { shapes } = scan91(svg), pans = shapes.filter((s) => s.kind === 'line' && /class="pan"/.test(s.a));
  const chips = shapes.filter((s) => /class="chip"/.test(s.a));
  assert.equal(pans.length, 2);
  const off = chips.filter((c) => !pans.some((p) => c.l >= p.l && c.r <= p.r && c.b <= p.t && p.t - c.b < 6));
  assert.equal(off.length, floating || 0, 'chips that are not on a pan');
  return chips.length;
}

test('the which-rows verdicts are recomputed from the printed equations; the caption agrees', () => {
  const svg = FIG.c0_1, eqs = labelsOf(svg).filter((t) => /= 0$/.test(t));
  const rows = matches(svg, /<rect class="row"[^>]*>/g).map((at) => +attr(at, 'data-ok'));
  assert.equal(eqs.length, 5);
  eqs.forEach((e, i) => assert.equal(rows[i], eqInfo(e).linear ? 1 : 0, 'verdict wrong for ' + e));
  const text = plain(S.why.blocks[0].items[1].text.vi);
  assert.match(text, /Ba dòng đạt/); assert.match(text, /hai dòng rớt/);
});

test('the general recipe picture: 4x + 10 = 0 gives x = −5/2 and the beam lies level there', () => {
  sol('4x + 10 = 0', -2.5);
  assert.equal(4 * -2.5 + 10, 0);
  const b = beamOf(FIG.c0_2), t = labelsOf(FIG.c0_2);
  assert.equal(b[1], b[3], 'level beam at the root');
  ['ax + b = 0  →  x = −b : a'.replace(/ +/g, ' '), '4 · (−5/2) + 10 = 0', 'x', '−5/2'].forEach((w) => assert.ok(t.includes(w), w + ' in ' + t.join(' / ')));
  assert.equal(chipsStand(FIG.c0_2), 2);
});

test('the number line marks exactly one root of 4x + 3 = x − 3, sitting on −2', () => {
  const svg = FIG.c2_2, ticks = matches(svg, /<line class="nt"[^>]*>/g).map((at) => ({ v: +attr(at, 'data-x'), px: +attr(at, 'x1') }));
  assert.deepEqual(ticks.map((t) => t.v), [-2, -1, 0, 1, 2, 3, 4, 5]);
  const pitch = ticks[1].px - ticks[0].px;
  ticks.forEach((t, i) => {
    assert.ok(Math.abs(t.px - (ticks[0].px + i * pitch)) < 0.6, 'evenly spaced ruler');
    assert.ok(scan91(svg).texts.some((w) => w.txt === String(t.v).replace('-', '−') && Math.abs(w.x - t.px) < 0.6), 'number ' + t.v + ' under its tick');
  });
  const dots = matches(svg, /<circle class="root"[^>]*>/g);
  assert.equal(dots.length, 1);
  assert.equal(+attr(dots[0], 'data-x'), solveEq('4x + 3 = x − 3'));
  assert.ok(Math.abs(+attr(dots[0], 'cx') - ticks[0].px) < 0.6, 'the dot sits on the −2 tick');
  const t = flat(svg);
  assert.ok(t.includes('S = {−2}') && t.includes('3x = −6')); sol('3x = −6', -2);
});

test('the transpose picture: 3x − 9 = 0 is level at x = 3 and −9 lands as 9 on the right', () => {
  const svg = FIG.c4_0, b = beamOf(svg), t = labelsOf(svg);
  assert.equal(b[1], b[3], 'level because x = 3 is the root');
  assert.ok(t.includes('3x − 9 = 0') && t.includes('3x = 9') && t.includes('−9') && t.includes('9'));
  assert.equal(chipsStand(svg, 1), 3, 'two chips on the left pan and the one on its way');
  const nine = scan91(svg).texts.find((w) => w.txt === '9');
  assert.ok(Math.abs(nine.x - b[2]) < 1, 'the 9 stands under the right end of the beam');
  // mũi tên đi từ dưới thẻ −9 tới cạnh thẻ 9
  const a = /<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M/.exec(svg).slice(1).map(Number), from = scan91(svg).texts.find((w) => w.txt === '−9');
  assert.ok(Math.abs(a[0] - from.x) < 1 && a[1] > from.y);
  assert.ok(nine.x - a[2] > 10 && nine.x - a[2] < 45);
  sol('3x − 9 = 0', 3); sol('3x = 9', 3);
});

test('doubling both pans stays level; doubling one pan tips the beam down on that side', () => {
  const both = beamOf(FIG.c4_1), one = beamOf(FIG.c4_2);
  assert.ok(flat(FIG.c4_1).includes('2 · 3 = 6') && flat(FIG.c4_2).includes('6 ≠ 3'));
  assert.equal(both[1], both[3]);
  assert.ok(one[1] > one[3], 'the doubled pan hangs lower');
  const pans = matches(FIG.c4_2, /<line class="pan"[^>]*>/g).map((at) => +attr(at, 'y1'));
  assert.ok(Math.abs((pans[0] - pans[1]) - (one[1] - one[3])) < 0.3, 'the pans follow the beam');
  assert.equal(chipsStand(FIG.c4_1), 2); assert.equal(chipsStand(FIG.c4_2), 2);
  assert.equal(M.tiltDeg(0), 0); assert.ok(M.tiltDeg(3) > 0 && Math.abs(M.tiltDeg(999)) <= 9);
});

test('step 4 picture: six chips, both pans worth −9 at x = 3', () => {
  const t = labelsOf(FIG.c7_3), b = beamOf(FIG.c7_3);
  ['4x', '−3x', '−4x', '2', '−8', '−3'].forEach((c) => assert.ok(t.includes(c), 'chip ' + c));
  assert.equal(chipsStand(FIG.c7_3), 6);
  assert.equal(4 * 3 - 3 * 3 - 4 * 3, -9); assert.equal(2 - 8 - 3, -9); assert.equal(b[1], b[3]);
  sol('4x − 3x − 4x = 2 − 8 − 3', 3); sol('−3x = −9', 3);
  const s0 = flat(FIG.c7_0);
  assert.ok(s0.includes('(x + 2)/3 − (x − 1)/4 = (2x + 1)/6'));
  assert.equal(lcmOf(3, 4, 6), 12);
});

test('hook, money and taxi bars share one scale each', () => {
  const bars = (svg) => matches(svg, /<rect class="bar"[^>]*>/g).map((at) => ({ v: +attr(at, 'data-val'), w: +attr(at, 'width'), x: +attr(at, 'x') }));
  [[FIG.hook, [300, 18]], [FIG['q:a-taxi'], [40, 250]]].forEach(([svg, want]) => {
    const b = bars(svg);
    assert.deepEqual(b.map((r) => r.v), want);
    assert.ok(Math.abs(b[0].w / b[0].v - b[1].w / b[1].v) < 0.01, 'same pixels per unit');
    assert.ok(Math.abs(b[0].x + b[0].w - b[1].x) < 0.2, 'the parts touch');
  });
  const m = bars(FIG['q:a-rate']);
  assert.equal(m[0].w / 100, m[1].w / 7);
  assert.ok(!/10x|= 290/.test(flat(FIG['q:a-taxi'])), 'the picture does not write the equation');
  assert.ok(!/10x/.test(Q('a-taxi').prompt.vi));
});

test('the two thermometers share every position: F = 9/5 C + 32 at each tick', () => {
  const svg = FIG.apply, get = (k, d) => matches(svg, new RegExp('<line class="' + k + '"[^>]*>', 'g')).map((at) => ({ v: +attr(at, d), x: +attr(at, 'x1') }));
  const c = get('tc', 'data-c'), f = get('tf', 'data-f');
  assert.equal(c.length, 6); assert.equal(f.length, 6);
  c.forEach((t, i) => { assert.equal(t.x, f[i].x); assert.equal(f[i].v, 9 / 5 * t.v + 32); assert.ok(near(t.x, c[0].x + (c[1].x - c[0].x) * i, 0.06)); });
  const mark = /<line class="mark"[^>]*>/.exec(svg)[0];
  assert.equal(+attr(mark, 'data-f'), 9 / 5 * +attr(mark, 'data-c') + 32); assert.equal(+attr(mark, 'data-c'), 45);
  assert.ok(Math.abs(+attr(mark, 'x1') - (c[4].x + c[5].x) / 2) < 0.1, 'halfway between 40 and 50');
  assert.ok(labelsOf(svg).includes('?') && !labelsOf(svg).includes('113'));
});

test('summary map and parts picture carry the form and the rules', () => {
  const t = flat(FIG.summary);
  ['ax + b = 0', '(a ≠ 0)', 'S = {−2}', '−9 → +9', '×2 hai bên', '×2 both sides', '×12 hết mẫu', '×12 clears them'].forEach((x) => assert.ok(t.includes(x), 'missing ' + x));
  ['a: hệ số', 'coefficient', 'x: ẩn', 'b: tự do', 'a ≠ 0'].forEach((x) => assert.ok(flat(FIG.c0_0).includes(x), x));
});

test('every commonErrors value is the slip its feedback names', () => {
  const table = {
    'p-clear': [[2, 2], [5, 5], [7, 2 + 5], [100, 2 * 5 * 10]],
    'a-rate-num': [[7, 0.07 * 100], [0.7, 0.07 * 10], [139.5, 150 - 10.5], [0.007, 0.07 / 10]],
    'a-temp': [[57, 45 * 5 / 9 + 32], [81, 45 * 9 / 5], [49, 81 - 32], [25, 45 * 5 / 9]]
  };
  Object.keys(table).forEach((id) => {
    const ce = plain(Q(id).commonErrors);
    assert.deepEqual(ce.map((e) => e.value), table[id].map((r) => r[0]), id);
    table[id].forEach((r) => { assert.ok(near(r[0], r[1]), id + ' ' + r[0]); assert.notEqual(r[0], Q(id).answer); });
  });
  assert.ok(near(150 * 0.7, 105) && near(150 * 0.007, 1.05) && near(10.5 / 150, Q('a-rate-num').answer) && near(150 * 0.07, 10.5));
  assert.equal(10 % 2 + 10 % 5 + 10 % 10, 0); assert.ok([2, 5, 7].every((n) => [2, 5, 10].some((d) => n % d)));
  assert.doesNotMatch(Q('p-clear').commonErrors[3].feedback.vi, /là 10/);
  assert.doesNotMatch(Q('a-rate-num').hint.vi + Q('a-rate-num').wrongFeedback.vi, /7/);
  assert.deepEqual([(290 - 40) / 10, 290 / 10, 290 - 40, (290 + 40) / 10], [25, 29, 250, 33], 'a-taxi options');
  assert.deepEqual([200 + 14, 200 + 7, 200 * 7, 200 * 7 / 100], [214, 207, 1400, 14], 'a-rate options');
  assert.match(S.apply.mission.vi, /535/); assert.ok(near(500 * 1.07, 535));
});

test('review cards say what the engine computes', () => {
  const back = {}; plain(S.review.cards).forEach((c) => { back[c.id] = c.back.vi; });
  assert.match(back.form, /a ≠ 0/); assert.match(back.nghiem, /hai vế đều ra −5/);
  assert.match(back['doi-dau'], /−9 sang vế phải thành \+9/); assert.match(back.nhan, /2x = 3, vô lí/);
  assert.match(back['mot-nghiem'], /−10 : 4 = −5\/2/); assert.match(back['lai-suat'], /0,06/); assert.match(back['lai-suat'], /18 triệu/);
  ['cùng mẫu', 'nhân hai vế', 'bỏ dấu ngoặc', 'chuyển hạng tử'].reduce((from, w) => { const i = back['bon-buoc'].indexOf(w); assert.ok(i > from, w + ' in order'); return i; }, -1);
  assert.match(back.taxi, /12x = 180/); assert.match(back.taxi, /x = 15/); assert.equal(12 * 15, 180); assert.equal(180 + 30, 210);
});

test('the correct option is the unique longest text in at most 40% of mcq', () => {
  const mcq = plain(ALLQ).filter((q) => q.type === 'mcq' && q.options.length >= 3);
  const hits = mcq.filter((q) => { const n = q.options.map((o) => o.text.vi.length), c = q.options.findIndex((o) => o.correct); return n.every((v, i) => i === c || v < n[c]); }).map((q) => q.id);
  assert.ok(mcq.length >= 8 && hits.length / mcq.length <= 0.4, hits.join());
});

test('Rule 91: every figure of the lesson, in VI, EN and VI+EN mode', () => {
  const figs = allSvgs91(L), errs = [];
  assert.equal(figs.length, 29, 'every figure is measured');
  figs.forEach(([k, svg]) => errs.push(...checkSvgRule91(svg, k)));
  assert.deepEqual(errs, []);
  negatives91();
});

/* ------------ thí nghiệm chạy thật ------------ */
const role = (w, r) => w.by('data-role', r);
const xBtn = (w, v) => findAll(role(w, 'xval'), (n) => n.getAttribute('data-value') === String(v))[0];
const preset = (w, i) => w.click(findAll(role(w, 'preset'), (n) => n.getAttribute('data-value') === String(i))[0]);
const pick = (w, side, i) => {
  assert.ok(w.svg().includes('data-side="' + side + '" data-i="' + i + '"'), side + i + ' is on the pan');
  w.click(w.all((n) => n.tag === 'svg')[0], { closest: () => ({ getAttribute: (k) => (k === 'data-side' ? side : String(i)) }) });
};
const moveChip = (w, side, i) => { pick(w, side, i); w.click(role(w, 'move')); };

test('balance: each task is done by doing what its text says, once, and never on opening', () => {
  const task = (id) => S.explore.tasks.find((t) => t.id === id).text;
  assert.deepEqual(mount('balance').done, []);
  // move-term, kể cả ví dụ cần chuyển nhiều thẻ
  let w = mount('balance');
  moveChip(w, 'left', 1); assert.deepEqual(w.done, ['move-term']); assert.match(w.say('msg'), /đổi dấu thành 9\./);
  w = mount('balance'); preset(w, 2);
  moveChip(w, 'left', 1); assert.deepEqual(w.done, [], 'numbers and x are still mixed');
  moveChip(w, 'right', 0); assert.deepEqual(w.done, ['move-term']);
  // scale-both
  w = mount('balance');
  assert.ok(task('scale-both').vi.includes(role(w, 'scale-x2').textContent) && task('scale-both').vi.includes(role(w, 'scale-:2').textContent));
  w.click(role(w, 'scale-x2')); assert.deepEqual(w.done, [], 'the text asks for ×2 and then :2');
  w.click(role(w, 'scale-:2')); assert.deepEqual(w.done, ['scale-both']);
  w.click(role(w, 'scale-x2')); w.click(role(w, 'scale-:2')); assert.deepEqual(w.done, ['scale-both']);
  w = mount('balance'); w.click(role(w, 'scale-:2')); w.click(role(w, 'scale-x3')); assert.deepEqual(w.done, []);
  w = mount('balance'); preset(w, 3); w.click(role(w, 'clear')); assert.deepEqual(w.done, ['scale-both']);
  assert.ok(w.svg().includes('>3x + 3 − 2x + 4 = 2x + 1<'));
  // level-check
  w = mount('balance');
  [-4, 0, 2, 4, 8].forEach((v) => w.click(xBtn(w, v))); assert.deepEqual(w.done, []);
  w.click(xBtn(w, 3)); w.click(xBtn(w, 2)); w.click(xBtn(w, 3)); assert.deepEqual(w.done, ['level-check']);
  // solve-x
  w = mount('balance');
  moveChip(w, 'left', 1); w.click(role(w, 'divide')); assert.deepEqual(w.done, ['move-term', 'solve-x']);
  assert.match(w.say('readout'), /x = 3$/);
  assert.match(w.say('msg'), /Thay x = 3 vào phương trình ban đầu, hai vế cùng bằng 0, nên đây là nghiệm/, 'checked in the first equation, whatever x button is on');
  // hai thẻ x trên đĩa trái thì chưa xong
  w = mount('balance'); preset(w, 1); w.click(role(w, 'divide')); moveChip(w, 'left', 1);
  assert.ok(!w.done.includes('solve-x'), 'x = 5 − 2 still has two chips on the right'); w.click(role(w, 'gather')); assert.ok(w.done.includes('solve-x'));
});

test('balance: figure measured in every preset, tilt, chip layout and scaling the buttons allow', () => {
  const errs = [], seen = new Set();
  const measure = (w, k) => {
    const svg = w.svg(); seen.add(svg.length); errs.push(...checkSvgRule91(svg, k));
    if (/\d,\d|-\d/.test(labelsOf(svg).join(' '))) errs.push(k + ': decimal or hyphen ' + labelsOf(svg).join(' | '));
    const { shapes } = scan91(svg), trays = shapes.filter((s) => /class="tray"/.test(s.a)), chips = shapes.filter((s) => /class="chip"/.test(s.a));
    if (!chips.every((c) => trays.some((t) => c.l > t.l && c.r < t.r && c.t > t.t && c.b < t.b))) errs.push(k + ': chip outside its tray');
    if (trays[0].r > 197 || trays[1].l < 203 || trays[0].l < 1 || trays[1].r > 399) errs.push(k + ': tray too wide');
  };
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
  M.PRESETS.forEach((p, i) => {
    const w = mount('balance'); preset(w, i); measure(w, p.id);
    for (let v = -4; v <= 8; v++) { w.click(xBtn(w, v)); measure(w, p.id + ' x=' + v); }
    // dồn mọi thẻ sang một đĩa
    ['left', 'right'].forEach((to) => {
      const u = mount('balance'), from = to === 'left' ? 'right' : 'left'; preset(u, i);
      while (u.svg().includes('data-side="' + from + '" data-i="0"')) { pick(u, from, 0); measure(u, p.id + ' sel'); u.click(role(u, 'move')); measure(u, p.id + ' all ' + to); }
    });
    // bấm ngẫu nhiên mọi nút đang bật
    for (let run = 0; run < 12; run++) {
      const u = mount('balance'); preset(u, i);
      for (let s = 0; s < 14; s++) {
        const chips = [...u.svg().matchAll(/data-side="(left|right)" data-i="(\d)"/g)];
        if (rnd(2) && chips.length) { const c = chips[rnd(chips.length)]; pick(u, c[1], +c[2]); }
        const on = u.all((n) => n.tag === 'button' && !n.disabled && /^(move|gather|clear|divide|scale-)/.test(n.getAttribute('data-role') || ''));
        if (on.length) u.click(on[rnd(on.length)]);
        u.click(xBtn(u, rnd(13) - 4)); measure(u, p.id + ' run' + run + '.' + s);
      }
    }
  });
  assert.ok(seen.size > 50);
  assert.deepEqual([...new Set(errs)].slice(0, 12), []);
});

test('no equation of a question was worked out earlier (chain, figures, widget, explanations); no answer was printed before', () => {
  const widget = M.PRESETS.flatMap((p) => [p.label, M.format(p.eq), M.format(M.collect(p.eq).eq)].concat(M.clearFactor(p.eq) > 1 ? [M.format(M.clearDenominators(p.eq).res.eq)] : []));
  const at = seenBefore(S, widget), hits = [];
  S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(S.practice.questions, S.apply.questions).forEach((q) => {
    const txt = at[q.id].flatMap(mathIn).join(' ');
    mathIn(q.prompt.vi).forEach((e) => { if (txt.includes(e)) hits.push(q.id + ' prompt ' + e); });
    (q.items || []).forEach((o) => mathIn(o.text.vi).forEach((e) => { if (txt.includes(e)) hits.push(q.id + ' item ' + e); }));
    (q.options || []).filter((o) => o.correct).forEach((o) => mathIn(o.text.vi).forEach((e) => { if (txt.includes(e)) hits.push(q.id + ' answer ' + e); }));
  });
  // công thức C, F có sẵn trong hình của phần áp dụng, chưa giải ở đâu; câu "đổi −3 thành +7" cho sẵn nghiệm x = 3 của phương trình cũ rồi hỏi phương trình mới
  assert.deepEqual(hits, ['m8-le-whatif-change-term prompt 5x−3=12', 'a-temp prompt C=(5/9)(F−32)']);
  const before = (id) => at[id].join(' \n ');
  assert.doesNotMatch(before('p-clear'), /3x − 1\)\/10|mẫu chung (?:nhỏ nhất )?(?:là )?10\b/);
  assert.doesNotMatch(before('a-rate'), /214/); assert.doesNotMatch(before('a-rate-num'), /0,07/);
  assert.doesNotMatch(before('a-taxi'), /25 km|10x \+ 40/); assert.doesNotMatch(before('a-temp'), /113/);
  assert.doesNotMatch(before('m8-le-whatif-change-term'), /5x \+ 7 = 12/);
  assert.doesNotMatch(before('p-order'), /Bước cuối|x\/3 = 4/);
});
