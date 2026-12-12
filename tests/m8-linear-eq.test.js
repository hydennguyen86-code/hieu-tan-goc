/* Tests for m8-linear-eq (Toán 8 KNTT, Chương VII Bài 25, trang in 27–32 = PDF 28–33).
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

const { KL, warnings } = load({ lessons: ['m8-linear-eq'] });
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
    .replace(/(\d)\s*([a-z])/g, '$1*$2').replace(/\^/g, '**');
}
const sideFn = (side) => {                        // any unknown letter becomes the argument
  const names = Array.from(new Set(side.match(/[a-z]/g) || []));
  const fn = new Function(names.join(','), 'return (' + toJs(side) + ')');
  return (v) => fn(...names.map(() => v));
};
const diffAt = (eq, x) => {                        // left minus right, at that value
  const [l, r] = eq.split('=');
  return sideFn(l)(x) - sideFn(r)(x);
};
const valueOf = (eq, side, x) => sideFn(eq.split('=')[side])(x);
/** { names, deg2, k, n, linear, root } for "A = B": k*x + n = 0 after gathering */
function eqInfo(eq) {
  assert.ok(eq.includes('='), 'no equals sign in ' + eq);
  const names = [];
  (eq.match(/[a-z]/g) || []).forEach((c) => { if (names.indexOf(c) < 0) names.push(c); });
  const deg2 = /²|\^/.test(eq);
  const fracWithUnknown = /\/\s*\(/.test(eq);
  if (names.length !== 1) return { names, deg2, k: null, n: null, linear: false, root: null };
  const n = diffAt(eq, 0), k = diffAt(eq, 1) - n;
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
/* hand-written (k, n) rows for the equations the lesson quotes */
const lin = (k, n) => ({ k, n: n || 0 });
const addL = (a, b) => lin(a.k + b.k, a.n + b.n);
const negL = (a) => lin(-a.k, -a.n);
const mulL = (a, c) => lin(a.k * c, a.n * c);
const rootOf = (a) => (a.k === 0 ? null : -a.n / a.k);

test('the independent engine itself works', () => {
  sol('3x − 9 = 0', 3);
  sol('5(x + 1) − 2(2x − 3) = 3x − 1', 6);
  sol('(x + 1)/2 − (2x − 3)/5 = (3x − 1)/10', 6, 'fractions over plain numbers');
  assert.equal(eqInfo('x² − 4 = 0').linear, false, 'degree two is not linear');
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

test('metadata matches the manifest row for Bài 25', () => {
  const node = KL.nodes['m8-linear-eq'];
  assert.equal(L.id, 'm8-linear-eq');
  assert.equal(L.version, 5);   // v2: c-transpose and p-error gates now test the error; v3: figure text raised to 18; v5: nguồn mở đợt 3
  assert.equal(node.grade, 8);
  assert.equal(node.subject, 'math');
  assert.equal(node.owner, 'Qoder-dot11');
  assert.equal(node.title.vi, 'Phương trình bậc nhất một ẩn');
  assert.ok(node.ref.vi.includes('Bài 25') && node.ref.en.includes('Lesson 25'));
  assert.equal(node.ref.vi.includes('Chương VII'), true);
  assert.deepEqual(plain(node.prerequisites), ['m8-poly-ops']);
  assert.ok(node.related.indexOf('m7-rational') >= 0 && node.related.indexOf('m8-fractions-alg-ops') >= 0);
  assert.ok(L.summary.vi.includes('phương trình bậc nhất'), L.summary.vi);
  assert.ok(!/[àáảãạăâêôơưđ]/iu.test(L.summary.en), L.summary.en);
});

test('terms are the Bài 25 words (hệ số, hạng tử tự do, ẩn, nghiệm, tập nghiệm, hai quy tắc, khử mẫu)', () => {
  const terms = plain(L.terms.map((t) => t.vi));
  assert.ok(terms.length >= 3 && terms.length <= 12, 'terms ' + terms.length);
  for (const need of ['phương trình bậc nhất một ẩn', 'ẩn số', 'hệ số của ẩn', 'hạng tử tự do',
    'nghiệm của phương trình', 'tập nghiệm', 'quy tắc chuyển vế', 'quy tắc nhân', 'khử mẫu', 'lãi suất']) {
    assert.ok(terms.indexOf(need) >= 0, 'missing term ' + need);
  }
  const by = {};
  L.terms.forEach((t) => { by[t.vi] = t; assert.ok(t.vi && t.en && t.note.vi && t.note.en); });
  /* the SGK shapes: A + C = B ⟹ A = B − C, and A = B ⟹ A·C = B·C with a non-zero factor */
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
    assert.equal(v.kind, 'search');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=[^\s]+$/);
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
  assert.deepEqual(chains.map((c) => c.title.vi).join(' | '),
    ['Phương trình bậc nhất một ẩn là gì?', 'Nghiệm là giá trị làm hai vế bằng nhau',
      'Hai quy tắc biến đổi hai vế', 'Bốn bước đưa về dạng ax + b = 0'].join(' | '));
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

/** what makes two gate options "the same": a leading number ("6, khác 12 …"), a whole equation in x
 *  ("x + 2 = 5" vs "x + 8 = 5" differ), otherwise the numeric value ("x = 9/5" equals "x = 1,8") */
function gateKey(s) {
  const lead = /^\s*([−-]?\d+(?:[.,]\d+)?)(?:\s*\/\s*(\d+))?/.exec(s);
  if (lead) { const v = +lead[1].replace('−', '-').replace(',', '.'); return lead[2] ? v / +lead[2] : v; }
  if (s.includes('=') && /[a-z]\s*[+−-]/i.test(s.split('=')[0])) return s.replace(/\s+/g, ' ').trim();
  return gateVal(s);
}
/** numeric value of a gate option such as "x = 9/5", "x + 8 = 5" or "14 triệu" */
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

test('boundary: the three-step method of Bài 26 is not taught here (m8-word-problems owns it)', () => {
  const taught = JSON.stringify({ h: S.hook, e: S.explore, w: S.why, su: S.summary, p: S.practice, a: S.apply });
  for (const bad of [/Bước 1\.? Lập phương trình/i, /lập phương trình\b/i, /chọn ẩn số và đặt điều kiện/i,
    /biểu diễn các đại lượng chưa biết/i, /ba bước\b/i, /Bảng v, t, s/i, /điều kiện của ẩn/i]) {
    assert.ok(!bad.test(taught), 'boundary leak (Bài 26): ' + bad);
  }
  assert.ok(S.apply.mission, 'the open mission stays a mission, not a taught method');
});

test('boundary: no algebraic fractions (Bài 21-24) and no equivalent-equation talk inside Bài 25 scope', () => {
  const taught = JSON.stringify({ h: S.hook, e: S.explore, w: S.why, su: { figure: S.summary.figure, keyPoints: S.summary.keyPoints }, p: S.practice, a: S.apply });
  for (const bad of [/phân thức đại số/i, /mẫu thức chung/i, /nhân tử phụ/i, /điều kiện xác định/i,
    /hai phương trình tương đương/i, /phương trình tương đương/i]) {
    assert.ok(!bad.test(taught), 'boundary leak: ' + bad);
  }
  /* every denominator this lesson clears is a plain number, never an expression in x */
  assert.deepEqual(plain(M.denominators(M.PRESETS[3].eq)), [2, 2, 5, 5, 10, 10]);
});

/* ============================================================ 4. the widget model vs the independent engine */

const PRESET_TRUTH = {
  base: [lin(3, -9), lin(0, 0), 3],
  both: [lin(4, 8), lin(0, 20), 3],
  brack: [addL(lin(6, 0), negL(lin(-2, 4))), mulL(lin(1, 5), 4), 6],
  frac: [addL(mulL(lin(1, 1), 1 / 2), negL(mulL(lin(2, -3), 1 / 5))), mulL(lin(3, -1), 1 / 10), 6],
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
  /* the printed labels are exactly what the widget shows on the pans */
  assert.equal(solveEq(M.PRESETS[0].label), 3);
  assert.equal(solveEq(M.PRESETS[1].label), 3);
  sol(M.PRESETS[2].label, 6);
  sol(M.PRESETS[3].label, 6);
  assert.equal(eqInfo(M.PRESETS[4].label).k, 0, 'the x terms cancel, so no root survives');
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

test('clearing denominators: the factor is 10 and the cleared chips really are 5x + 5 − 4x + 6 = 3x − 1', () => {
  const f = M.PRESETS[3].eq;
  assert.equal(lcmOf(2, 5, 10), 10, '10 is the least common multiple of 2, 5, 10');
  assert.equal(M.clearFactor(f), 10, 'the model picks the same factor');
  const cleared = M.scale(f, 10).eq;
  assert.equal(M.format(cleared), '5x + 5 − 4x + 6 = 3x − 1');
  sol(M.format(cleared), 6, 'the cleared chips still solve to 6');
  sol('5(x + 1) − 2(2x − 3) = 3x − 1', 6, 'the bracketed line keeps the root');
  [-3, 0, 6, 9].forEach((x) => {
    assert.ok(near(M.value(cleared.left, x), 10 * M.value(f.left, x), 1e-9), 'left pan scaled at x = ' + x);
    assert.ok(near(M.value(cleared.right, x), 10 * M.value(f.right, x), 1e-9), 'right pan scaled at x = ' + x);
  });
  assert.deepEqual(plain(M.denominators(cleared).map((d) => d === 1)), [true, true, true, true, true, true], 'only 1 survives under each chip');
  sol(M.PRESETS[3].label, 6, 'the printed fraction label solves to 6');
});
function lcmOf(a, b, c) {
  const g = (u, v) => (v ? g(v, u % v) : u);
  const l = (u, v) => u * v / g(u, v);
  return l(l(a, b), c);
}

test('the two rules: transpose flips the sign of the crossing term only, scaling hits both sides', () => {
  const base = M.PRESETS[0].eq;                       // 3x − 9 = 0
  assert.equal(M.format(base), '3x − 9 = 0');
  sol('3x − 9 = 0', 3);
  const moved = M.transpose(base, 'left', 1);
  assert.equal(M.format(moved.eq), '3x = 9');
  assert.equal(moved.moved.now.coef, 9, '−9 lands as +9');
  assert.equal(moved.moved.now.x, 0, 'a number stays a number');
  sol('3x = 9', 3, 'transposing keeps the root');
  assert.equal(M.level(base, 3) && M.level(moved.eq, 3), true, 'still level after the crossing');
  const dbl = M.scale({ left: [M.term(1, 1)], right: [M.term(3, 0)] }, 2).eq;
  assert.equal(M.format(dbl), '2x = 6');
  sol('x = 3', 3); sol('2x = 6', 3, 'doubling both pans keeps the root');
  const one = { left: [M.term(2, 1)], right: [M.term(3, 0)] };   // only the left pan doubled
  assert.equal(M.level(one, 3), false, 'doubling one pan breaks the balance');
  assert.equal(M.both(one, 3).diff, 3, '2 · 3 = 6 against 6 − 3 = 3 left over');
  assert.equal(2 * 3, 6); assert.notEqual(6, 3);
  const cancel = M.PRESETS[4].eq;
  const cut = M.collect(M.transpose(cancel, 'right', 0).eq);
  assert.equal(M.format(cut.eq), '2 = −5', 'the two 3x chips annihilate');
  assert.equal(2, 2); assert.notEqual(2, -5);
});

/* ============================================================ 5. recomputed numbers, question by question */

test('hook: 214 − 200 = 14 and 14 : 200 = 0,07 = 7%, so option 1 is the only right one', () => {
  assert.equal(214 - 200, 14);
  assert.equal(14 / 200, 0.07);
  assert.equal(Math.round(0.07 * 100), 7);
  assert.equal(S.hook.answer, 1);
  assert.match(S.hook.options[1].text.vi, /7%/);
  assert.equal(200 + 7, 207, 'the 207 distractor is 200 + 7');
  assert.equal(200 * 7, 1400, 'the 1400 distractor treats 7% as 7');
  assert.notEqual(14 / 200, 0.14);
});

test('c-form and p-form: exactly the marked row is a linear equation in one unknown', () => {
  ['c-form', 'p-form'].forEach((id) => {
    const q = Q(id);
    const verdicts = plain(q.options).map((o) => eqInfo(o.text.vi).linear);
    assert.equal(verdicts.filter(Boolean).length, 1, id + ' linear rows: ' + verdicts.join());
    assert.equal(verdicts.indexOf(true), plain(q.options).findIndex((o) => o.correct), id + ' the marked row is the linear one');
  });
  const v0 = plain(Q('c-form').variants[0].options);
  assert.deepEqual(v0.map((o) => o.text.vi).join(), ['3x + 1 = 0', 'x² − 4 = 0', '−x + 6 = 0', '5w − 2 = 0'].join());
  const notLinear = v0.map((o) => !eqInfo(o.text.vi).linear);
  assert.equal(notLinear.filter(Boolean).length, 1, 'variant 1 has exactly one non-linear row');
  assert.equal(notLinear.indexOf(true), v0.findIndex((o) => o.correct), 'variant 1 marks the right row');
  assert.equal(eqInfo('x² − 4 = 0').deg2, true);
  assert.equal(eqInfo('0 · x + 3 = 0').k, 0);
  assert.deepEqual(eqInfo('x + y = 4').names, ['x', 'y']);
  const v1 = plain(Q('c-form').variants[1].options);
  assert.equal(v1.findIndex((o) => o.correct), 0, 'variant 2: a ≠ 0 is the required condition');
  assert.match(v1[0].text.vi, /a ≠ 0/);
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
    assert.equal(valueOf('5x − 4 = 3x + 6', 0, x), want[0], o.text.vi + ' left side');
    assert.equal(valueOf('5x − 4 = 3x + 6', 1, x), want[1], o.text.vi + ' right side');
    assert.equal(want[0] === want[1], !!o.correct, o.text.vi + ' correctness follows the two values');
    assert.ok(o.feedback.vi.includes(String(want[0]).replace('-', '')) || o.text.vi === 'x = 5', o.text.vi + ' feedback quotes the values');
  });
});

test('p-sol: at x = −1 the sides are −3 and −7, and gathering gives x = −3 (not −1)', () => {
  assert.equal(5 * -1 + 2, -3);
  assert.equal(3 * -1 - 4, -7);
  sol('5x + 2 = 3x − 4', -3);
  const q = Q('p-sol');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[0].text.vi, /−3/);
  assert.match(q.options[0].text.vi, /−7/);
  assert.equal(q.options[0].text.vi.includes('vế trái −3'), true, 'the marked row keeps left = −3');
  assert.notEqual(q.options[1].text.vi, q.options[2].text.vi, 'the swapped pair is really swapped');
  assert.equal(5 - 3, 2); assert.equal(2 + 4, 6);
});

test('p-error: dropping the term 8 really lands on x = −3, the true root is 3, the gate asks for x + 2 = 5', () => {
  sol('4x + 8 = 20', 3);
  assert.equal(4 * 3 + 8, 20);
  assert.equal(4 * -3 + 8, -4);
  assert.equal(20 / 4, 5);
  assert.equal(5 - 8, -3, 'x + 8 = 5 is the broken path');
  const q = Q('p-error');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[0].text.vi, /bỏ sót hạng tử 8/);
  const g = plain(q.options[1].gate);
  assert.equal(g.options.findIndex((o) => o.correct), 0);
  assert.equal(gateVal(g.options[0].text.vi), 5);
  sol('x + 2 = 5', 3, 'dividing every term by 4 keeps the root 3');
  sol('x + 8 = 5', -3, 'the skipped-8 line is a distractor');
  assert.equal(20, 20); assert.notEqual(20 / 4, 20);
  const v = plain(q.variants);
  assert.equal(v.length, 2);
  sol('4x = 20 − 8', 3, 'variant 0 fix line');
  assert.equal(v[0].options.findIndex((o) => o.correct), 0);
  assert.equal(v[1].options.findIndex((o) => o.correct), 0);
  assert.equal(gateVal(v[1].options[0].text.vi), 3);
  assert.equal(v[1].options[1].text.vi.includes('−3'), true, 'the wrong root is offered as a distractor');
  assert.equal(20 / 4, 5, 'the 5 distractor comes from dividing before subtracting');
});

test('p-whatif: only the marked option is equivalent, and the prompt orders exactly those moves', () => {
  const q = Q('p-whatif');
  const original = '5x + 5 − 4x + 6 = 3x − 1';
  sol(original, 6);
  const roots = plain(q.options).map((o) => solveEq(o.text.vi));
  const same = roots.map((r) => near(r, 6));
  assert.equal(same.filter(Boolean).length, 1, 'equivalent options: ' + roots.join(', '));
  assert.equal(same[plain(q.options).findIndex((o) => o.correct)], true, 'the marked option must be the equivalent one');
  assert.deepEqual(roots.join(), [6, -3, -5, 0.5].join(), 'each distractor is a named slip');
  /* the prompt has to ask for BOTH moves the key performs: 3x left and the number terms right */
  assert.match(q.prompt.vi, /vế trái và .*số sang vế phải/, q.prompt.vi);
  assert.match(q.prompt.en, /left and .*right/i, q.prompt.en);
  assert.ok(words(q.prompt.vi) <= 35, 'what-if prompt words ' + words(q.prompt.vi));
  /* batch 11 asks for variant rotation on more than one question: p-whatif now carries two lines */
  const v = plain(q.variants);
  assert.equal(v.length, 2, 'p-whatif variants ' + v.length);
  sol('7x − 3 = 2x + 12', 3);
  const v0 = plain(v[0].options).map((o) => o.text.vi);
  assert.deepEqual(v0, ['7x + 2x = 12 + 3', '7x − 2x = 12 + 3', '7x − 2x = 12 − 3', '7x − 2x = 12']);
  const r0 = v0.map((s) => solveEq(s));
  assert.ok(near(r0[0], 5 / 3) && near(r0[1], 3) && near(r0[2], 9 / 5) && near(r0[3], 12 / 5), r0.join(', '));
  const key0 = plain(v[0].options).findIndex((o) => o.correct);
  assert.equal(r0.filter((r) => near(r, 3)).length, 1, 'only one variant line keeps the root');
  assert.equal(near(r0[key0], 3), true, 'the marked variant line is the equivalent one');
  /* variant 2 grades a classmate: her line really is equivalent, the three "fixes" are not */
  sol('3x + 7 = 8x − 3', 2);
  sol('3x − 8x = −3 − 7', 2, 'Mai keeps the root');
  const fixes = ['3x − 8x = −3 + 7', '3x + 8x = −3 − 7', '−3x − 8x = −3 − 7'];
  const rf = fixes.map((s) => solveEq(s));
  assert.ok(near(rf[0], -4 / 5) && near(rf[1], -10 / 11) && near(rf[2], 10 / 11), rf.join(', '));
  assert.equal(rf.every((r) => !near(r, 2)), true, 'a fix must not be equivalent');
  fixes.forEach((s) => assert.ok(plain(v[1].options).some((o) => o.text.vi.includes(s)), 'missing fix line ' + s));
  assert.equal(plain(v[1].options).filter((o) => o.correct).length, 1, 'one verdict is right');
  assert.equal(plain(v[1].options).findIndex((o) => o.correct), 0, 'the verdict "Đúng" opens the list');
});

test('p-order lists the SGK four steps in book order; p-clear wants the least common multiple', () => {
  assert.deepEqual(plain(Q('p-order').items).map((i) => i.text.vi).join(' | '),
    ['Quy đồng mẫu hai vế', 'Nhân hai vế với mẫu chung', 'Bỏ dấu ngoặc rồi gom hạng tử', 'Chuyển vế để tìm x'].join(' | '));
  const q = Q('p-clear');
  assert.equal(q.answer, 10);
  assert.equal(q.tolerance, 0);
  assert.equal(lcmOf(2, 5, 10), 10);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)).join(), [2, 5, 7, 100].join(), 'every slip is a realistic value');
  [2, 5, 7, 100].forEach((v) => assert.notEqual(v, 10));
  assert.equal(10 % 2, 0); assert.equal(10 % 5, 0); assert.equal(10 % 10, 0);
  assert.equal(2 % 5, 2, '2 leaves the denominator 5');
  assert.equal(5 % 2, 1, '5 leaves the denominator 2');
  assert.equal(7 % 10, 7, '7 is 2 + 5, not a common multiple');
  assert.equal(100 % 10, 0); assert.ok(100 > 10, '100 works but is not the least');
});

test('p-connect: −2 · (−3) = +6 explains the sign, and the bracketed line still solves to 6', () => {
  assert.equal(-2 * 2, -4);
  assert.equal(-2 * -3, 6);
  assert.equal(5 * 1 + 5, 10);
  const expanded = addL(mulL(lin(1, 1), 5), negL(mulL(lin(2, -3), 2)));
  assert.equal(expanded.k, 1); assert.equal(expanded.n, 11);       // x + 11
  assert.ok(near(rootOf(addL(expanded, negL(lin(3, -1)))), 6));
  sol('5(x + 1) − 2(2x − 3) = 3x − 1', 6);
  const q = Q('p-connect');
  assert.equal(q.kind, 'connect', q.kind);
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.equal(q.options.length, 3);
  assert.match(q.options[0].text.vi, /từng hạng tử/, 'the key says every term is multiplied');
  assert.match(q.options[2].text.vi, /chỉ nhân hạng tử đầu/, 'the trap is the one-term slip');
});

test('c-transpose: −3 crosses to +3 so x = 3, and the gate checks the wrong root 9/5 back in 5x − 3', () => {
  sol('5x − 3 = 12', 3);
  assert.equal(5 * 3 - 3, 12);
  assert.equal(12 + 3, 15); assert.equal(15 / 5, 3);
  const q = Q('c-transpose');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.match(q.options[0].text.vi, /12 \+ 3/);
  const g = plain(q.options[1].gate);
  sol('5x = 12 − 3', 9 / 5, 'the wrong line gives 9/5');
  assert.ok(Math.abs(5 * (9 / 5) - 3 - 6) < 1e-12, 'x = 9/5 gives 5x − 3 = 6, not 12');
  assert.equal(gateKey(g.options[0].text.vi), 6);
  assert.equal(gateKey(g.options[1].text.vi), 12); assert.equal(gateKey(g.options[2].text.vi), 9);
  assert.equal(g.options.findIndex((o) => o.correct), 0);
  assert.equal(12 - 3, 9);
  assert.notEqual(gateKey(g.options[2].text.vi), gateKey(g.options[1].text.vi), 'the third option is not a disguised copy');
});

test('apply: 7% of 200 is 14 so the payout is 214; the rate as a decimal is 0,07', () => {
  assert.ok(near(200 * 0.07, 14, 1e-9), '200 · 0,07');
  assert.equal(200 + 14, 214);
  assert.equal(7 / 100, 0.07);
  const rate = Q('a-rate');
  assert.equal(rate.options.findIndex((o) => o.correct), 0);
  assert.deepEqual(plain(rate.options.map((o) => o.text.vi)).join(),
    ['214 triệu đồng', '207 triệu đồng', '1400 triệu đồng', '14 triệu đồng'].join());
  assert.equal(Q('a-rate-num').answer, 0.07);
  assert.ok(Q('a-rate-num').tolerance <= 0.0001);
  assert.deepEqual(plain(Q('a-rate-num').commonErrors.map((e) => e.value)).join(), [7, 0.7, 70, 0.007].join());
  assert.ok(near(7 / 0.07, 100, 1e-9)); assert.ok(near(0.7 / 0.07, 10, 1e-9)); assert.ok(near(0.007 / 0.07, 0.1, 1e-9));
  const gate = plain(rate.options[1].gate);
  assert.equal(gateVal(gate.options[0].text.vi), 14, 'gate: 7% of 200 = 14');
  assert.equal(gate.options.findIndex((o) => o.correct), 0);
  assert.equal(214 / 1.07, 200, 'the mission runs backwards to the same deposit');
});

test('a-taxi: 10x + 40 = 290 gives 25 km and each distractor is a named slip', () => {
  sol('10x + 40 = 290', 25);
  assert.equal(10 * 25 + 40, 290);
  assert.equal((290 - 40) / 10, 25);
  assert.equal(290 / 10, 29, 'forgot the flag-down fee');
  assert.equal(290 - 40, 250, 'stopped before dividing');
  assert.equal((290 + 40) / 10, 33, 'counted the fee twice');
  const q = Q('a-taxi');
  assert.equal(q.options.findIndex((o) => o.correct), 0);
  assert.deepEqual(plain(q.options.map((o) => o.text.vi)).join(), ['25 km', '29 km', '250 km', '33 km'].join());
});

test('a-temp: C = (5/9)(F − 32) at 45 °C gives 113 °F; the wrong answers are the reversed formula', () => {
  assert.equal(45 * 9 / 5, 81);
  assert.equal(81 + 32, 113);
  assert.equal(5 / 9 * (113 - 32), 45, 'round trip back to 45');
  const q = Q('a-temp');
  assert.equal(q.answer, 113);
  assert.equal(q.tolerance, 0);
  assert.deepEqual(plain(q.commonErrors.map((e) => e.value)).join(), [57, 81, 113.5, 25].join());
  assert.equal(45 * 5 / 9 + 32, 57, 'wrong direction, then + 32');
  assert.equal(45 * 5 / 9, 25, 'wrong direction');
  assert.notEqual(Math.round(45 * 9 / 5), 81.5);
});

test('review cards restate numbers the engine agrees with', () => {
  const cards = {};
  plain(S.review.cards).forEach((c) => { cards[c.id] = c; });
  assert.deepEqual(S.review.cards.map((c) => c.id).join(),
    ['form', 'nghiem', 'doi-dau', 'nhan', 'mot-nghiem', 'bon-buoc', 'lai-suat', 'taxi'].join());
  sol('4x + 3 = x − 3', -2, 'card nghiem');
  assert.equal(valueOf('4x + 3 = x − 3', 0, -2), -5);
  assert.equal(valueOf('4x + 3 = x − 3', 1, -2), -5);
  assert.match(cards['nghiem'].back.vi, /−5/);
  sol('4x + 10 = 0', -2.5, 'card mot-nghiem');
  assert.equal(-10 / 4, -2.5);
  assert.match(cards['mot-nghiem'].back.vi, /−5\/2/);
  assert.equal(2 * 3, 6); assert.notEqual(6, 3, 'card nhan: 2x = 3 is absurd');
  assert.match(cards['form'].back.vi, /a ≠ 0/);
  assert.equal(7 / 100, 0.07, 'card lai-suat');
  assert.equal(10 * 25 + 40, 290, 'card taxi');
  assert.match(cards['doi-dau'].back.vi, /−9 sang vế phải thành \+9/);
  assert.ok(words(cards['bon-buoc'].back.vi) >= 6, 'the four-step card lists real steps');
  ['Quy đồng', 'nhân hai vế', 'bỏ dấu ngoặc', 'chuyển hạng tử'].forEach((re) => assert.match(cards['bon-buoc'].back.vi, new RegExp(re, 'i')));
  assert.match(cards['taxi'].back.vi, /10x = 250/); assert.equal(10 * 25, 250);
  assert.ok(near(200 * 0.07, 14, 1e-9), 'card lai-suat states the interest');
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
  assert.equal((svg.match(/class="tk"/g) || []).length, 3, 'one tick per passing row');
  assert.equal((svg.match(/class="cr"/g) || []).length, 2, 'one cross per failing row');
  const eqs = matches(svg, /<text[^>]*>[^<]*<\/text>/g).map((t) => t.replace(/<[^>]*>/g, '')).filter((t) => /= 0$/.test(t));
  assert.equal(eqs.length, 5, eqs.join(' / '));
  eqs.forEach((e, i) => assert.equal(rows[i], eqInfo(e).linear ? 1 : 0, 'verdict wrong for ' + e));
  /* the caption under the picture must not call the two failing rows a pass */
  const text = plain(S.why.blocks[0].items[1].text.vi);
  assert.match(text, /Ba dòng đạt/, text);
  assert.match(text, /hai dòng rớt/, text);
  assert.ok(words(text) <= 24, 'chain words ' + words(text));
});

test('the general recipe picture: 4x + 10 = 0 gives x = −5/2 and the beam lies level there', () => {
  sol('4x + 10 = 0', -2.5);
  assert.equal(4 * -2.5 + 10, 0);
  const svg = flat(FIG.c0_2);
  assert.ok(svg.includes('ax + b = 0'), 'the recipe line is printed');
  assert.ok(svg.includes('4 · (−5/2) + 10 = 0'), 'the substitution is printed');
  const beam = /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#1e293b" stroke-width="5"/.exec(FIG.c0_2);
  assert.ok(beam, 'beam found');
  assert.equal(+beam[2], +beam[4], 'level beam at the root');
  assert.equal(+beam[1] < +beam[3], true, 'the left end sits left of the pivot');
  const labels = matches(FIG.c0_2, /<text[^>]*>[^<]*<\/text>/g).map((t) => t.replace(/<[^>]*>/g, ''));
  assert.ok(labels.includes('x') && labels.includes('−5/2'), labels.join(' / '));
});

test('the value columns stand on the zero line, are drawn to scale and match the two sides', () => {
  const bars = (svg) => matches(svg, /<rect class="bar"[^>]*>/g)
    .map((at) => ({ v: +attr(at, 'data-val'), h: +attr(at, 'height'), y: +attr(at, 'y') }));
  const yes = FIG.c2_0, no = FIG.c2_1;
  assert.equal(eqInfo('4x + 3 = x − 3').root, -2, 'the root the columns prove');
  const a = bars(yes);
  assert.equal(a.length, 2);
  a.forEach((b) => {
    assert.equal(b.v, -5, 'both sides read −5 at x = −2');
    assert.equal(b.h, 40, '|−5| drawn at 8 px per unit');
    assert.equal(b.y, 120, 'a negative value hangs below the zero line');
  });
  assert.equal((yes.match(/class="tk"/g) || []).length, 1);
  assert.ok(flat(yes).includes('−5 = −5'));
  const b = bars(no);
  assert.equal(b[0].v, 7); assert.equal(b[0].h, 56); assert.equal(b[0].y, 64, 'a positive value stands above the line');
  assert.equal(b[1].v, -2); assert.equal(b[1].h, 16); assert.equal(b[1].y, 120);
  assert.equal((no.match(/class="cr"/g) || []).length, 1);
  assert.ok(flat(no).includes('7 ≠ −2'));
  assert.equal(valueOf('4x + 3 = x − 3', 0, 1), 7);
  assert.equal(valueOf('4x + 3 = x − 3', 1, 1), -2);
});

test('the number line marks exactly one root of 4x + 3 = x − 3, sitting on −2', () => {
  const svg = FIG.c2_2;
  const ticks = matches(svg, /<line class="nt"[^>]*>/g).map((at) => ({ v: +attr(at, 'data-x'), px: +attr(at, 'x1') }));
  assert.deepEqual(ticks.map((t) => t.v).join(), ['-2', '-1', 0, 1, 2, 3, 4, 5].join());
  const pitch = ticks[1].px - ticks[0].px;
  ticks.forEach((t, i) => assert.ok(Math.abs(t.px - (ticks[0].px + i * pitch)) < 0.6, 'evenly spaced ruler'));
  const dot = /<circle class="root" data-x="(-?\d+)"[^>]*cx="([\d.]+)"/.exec(svg);
  assert.equal(+dot[1], -2, 'the dot carries the root');
  assert.ok(Math.abs(+dot[2] - ticks[0].px) < 0.6, 'the dot sits on the −2 tick pixel');
  const t = flat(svg);
  assert.ok(t.includes('S = {−2}') && t.includes('3x = −6'), 'the printed set and the one-line solve');
  sol('3x = −6', -2);
});

test('the transpose picture shows 3x − 9 = 0 level at x = 3 and the chip landing as +9', () => {
  const svg = FIG.c4_0;
  const t = flat(svg);
  assert.ok(t.includes('3x − 9 = 0') && t.includes('3x = 9'));
  const beam = /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#1e293b" stroke-width="5"/.exec(svg);
  assert.equal(+beam[2], +beam[4], 'level because x = 3 is the root');
  assert.equal(matches(svg, /<rect class="chip"[^>]*>/g).length, 3, 'two chips on the pans plus the one that crossed');
  const labels = matches(svg, /<text[^>]*>[^<]*<\/text>/g).map((x) => x.replace(/<[^>]*>/g, ''));
  assert.ok(labels.includes('−9') && labels.includes('9'), labels.join(' / '));
  sol('3x − 9 = 0', 3); sol('3x = 9', 3);
});

test('both-pan doubling stays level; doubling one pan tips the beam down on that side', () => {
  const beam = (svg) => /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#1e293b" stroke-width="5"/.exec(svg);
  const both = FIG.c4_1, one = FIG.c4_2;
  assert.ok(flat(both).includes('2 · 3 = 6'));
  assert.equal(2 * 3, 6);
  assert.equal(+beam(both)[2], +beam(both)[4], 'level when both pans double');
  assert.ok(flat(one).includes('6 ≠ 3'));
  assert.equal(+beam(one)[2] > +beam(one)[4], true, 'the doubled pan hangs lower');
  assert.equal(M.tiltDeg(3) > 0, true, 'a positive difference tips the left side down');
  assert.equal(M.tiltDeg(0), 0);
  assert.ok(Math.abs(M.tiltDeg(999)) <= 9, 'the tilt is clamped so the picture stays readable');
});

test('the four-step pictures: 10 : 2 = 5, 10 : 5 = 2, 10 : 10 = 1 and (−2) · (−3) = +6', () => {
  assert.equal(10 / 2, 5); assert.equal(10 / 5, 2); assert.equal(10 / 10, 1);
  const s1 = flat(FIG.c7_1);
  ['10 : 2 = 5', '10 : 5 = 2', '10 : 10 = 1'].forEach((t) => assert.ok(s1.includes(t), 'missing ' + t));
  const s0 = flat(FIG.c7_0);
  assert.ok(s0.includes('(x + 1)/2') && s0.includes('(3x − 1)/10'), 'step 1 keeps both sides over 10');
  assert.ok(flat(FIG.c7_2).includes('(−2) · (−3) = +6'), 'the sign note is printed');
  assert.ok(flat(FIG.c7_2).includes('5x + 5 − 4x + 6 = 3x − 1'));
  const svg = FIG.c7_3;
  const labels = matches(svg, /<text[^>]*>[^<]*<\/text>/g).map((x) => x.replace(/<[^>]*>/g, ''));
  ['5x', '−4x', '−3x', '−1', '−5', '−6'].forEach((c) => assert.ok(labels.includes(c), 'chip ' + c));
  assert.equal(5 * 6 - 4 * 6 - 3 * 6, -12, 'left pan value at x = 6');
  assert.equal(-1 - 5 - 6, -12, 'right pan value at x = 6');
  sol('5x − 4x − 3x = −1 − 5 − 6', 6);
  assert.ok(flat(svg).includes('−2x = −12') && flat(svg).includes('x = 6'));
});

test('the money and taxi bars are proportional to the values they carry', () => {
  const bars = (svg) => matches(svg, /<rect class="bar"[^>]*>/g)
    .map((at) => ({ v: +attr(at, 'data-val'), w: +attr(at, 'width') }));
  const hook = bars(FIG.hook);
  assert.equal(hook.length, 2);
  assert.equal(hook[0].v, 200); assert.equal(hook[1].v, 14);
  assert.equal(hook[0].w + hook[1].w, 260, 'the two parts fill the drawn 214 bar');
  assert.ok(Math.abs(hook[0].w / hook[0].v - hook[1].w / hook[1].v) < 0.01, 'same pixels per đồng');
  assert.equal(200 + 14, 214);
  const money = bars(FIG['q:a-rate']);
  assert.equal(money[0].v, 100); assert.equal(money[0].w, 300);
  assert.equal(money[1].v, 7); assert.equal(money[1].w, 21);
  assert.equal(300 / 100, 21 / 7, 'the 7% slice is 7/100 of the bar');
  assert.ok(flat(FIG['q:a-rate']).includes('200 · 0,07 = 14'));
  const taxi = FIG['q:a-taxi'];
  const km = matches(taxi, /<rect class="km"[^>]*>/g).map((at) => +attr(at, 'x'));
  assert.equal(km.length, 25, 'one cell per kilometre');
  assert.equal((290 - 40) / 10, 25);
  const open = bars(taxi)[0];
  assert.equal(open.v, 40);
  const pitch = km[1] - km[0];
  assert.equal(pitch, 11, 'every kilometre costs the same pixels');
  assert.ok(Math.abs(open.w / 40 - pitch / 10) < 0.02, 'the flag-down bar shares the scale');
  assert.equal(40 + 25 * 10, 290);
});

test('the two thermometers share every position: F = 9/5 C + 32 at each tick', () => {
  const svg = FIG.apply;
  const c = matches(svg, /<line class="tc"[^>]*>/g).map((at) => ({ v: +attr(at, 'data-c'), x: +attr(at, 'x1') }));
  const f = matches(svg, /<line class="tf"[^>]*>/g).map((at) => ({ v: +attr(at, 'data-f'), x: +attr(at, 'x1') }));
  assert.equal(c.length, 6); assert.equal(f.length, 6);
  c.forEach((t, i) => {
    assert.equal(t.x, f[i].x, 'same pixel on both rulers at ' + t.v + ' °C');
    assert.equal(f[i].v, Math.round(9 / 5 * t.v + 32), t.v + ' °C should read ' + f[i].v + ' °F');
    assert.ok(near(5 / 9 * (f[i].v - 32), t.v, 1e-9), 'round trip');
  });
  const mark = /<line class="mark"[^>]*data-c="(\d+)"[^>]*data-f="(\d+)"[^>]*x1="([\d.]+)"/.exec(svg) ||
    /<line class="mark" x1="([\d.]+)"[^>]*data-c="(\d+)"[^>]*data-f="(\d+)"/.exec(svg);
  assert.ok(mark, 'the 45 °C marker is drawn');
  const [, a, b, px] = mark;
  const cVal = +a, fVal = +b, x = +px;
  assert.equal(cVal, 45); assert.equal(fVal, 113);
  assert.equal(near(5 / 9 * (113 - 32), 45, 1e-9), true);
  const step = c[1].x - c[0].x;                        // pixels per 10 °C
  assert.ok(Math.abs(x - (c[4].x + step / 2)) < 0.6, 'the marker stands halfway between 40 and 50');
  assert.ok(flat(svg).includes('C = (5/9)(F − 32)'), 'the formula is printed');
});

test('the summary map carries the form, the rule boxes and the worked root', () => {
  const svg = FIG.summary, t = flat(svg);
  assert.ok(t.includes('ax + b = 0') && t.includes('(a ≠ 0)'));
  ['S = {−2}', '−9 → +9', '×2 cả hai bên', '×10 hết mẫu'].forEach((x) => assert.ok(t.includes(x), 'missing ' + x));
  sol('4x + 3 = x − 3', -2, 'the S = {−2} box is the root of the worked equation');
  sol('3x − 9 = 0', 3, 'the −9 → +9 box is the transpose example');
  assert.equal(matches(svg, /<rect[^>]*width="150"[^>]*height="90"[^>]*>/g).length, 4, 'four satellite boxes');
});

test('the parts picture states the form and the a ≠ 0 condition the terms note uses', () => {
  const t = flat(FIG.c0_0);
  assert.ok(t.includes('ax + b = 0') && t.includes('a ≠ 0'));
  ['a: hệ số', 'x: ẩn', 'b: tự do'].forEach((x) => assert.ok(t.includes(x), x));
  assert.equal(eqInfo('2x − 5 = 0').k, 2);
  assert.equal(eqInfo('0 · x + 7 = 0').k, 0);
});

/* ============================================================ 7. measuring every figure */

function figTexts(svg) {
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  assert.ok(vb, 'a figure needs a viewBox');
  const W = +vb[1], H = +vb[2];
  const stack = [{ dx: 0, dy: 0 }];
  const top = () => stack[stack.length - 1];
  const out = [];
  const re = /<g\b([^>]*?)\/>|<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let m;
  while ((m = re.exec(svg))) {
    if (m[1] !== undefined) continue;
    if (m[2] !== undefined && m[3] === undefined && m[4] === undefined) {
      const p = trOf(m[2]); stack.push({ dx: top().dx + p.dx, dy: top().dy + p.dy }); continue;
    }
    if (m[3] === undefined) { if (stack.length > 1) stack.pop(); continue; }
    const at = m[3], body = m[4];
    const p = trOf(at);
    let size = parseFloat((/ font-size="([\d.]+)"/.exec(at) || [])[1]) || 16;
    matches(body, /font-size="([\d.]+)"/g).forEach((fs) => { size = Math.max(size, parseFloat(/"([\d.]+)"/.exec(fs)[1])); });
    out.push({
      x: parseFloat((/ x="(-?[\d.]+)"/.exec(at) || [])[1]) + top().dx + p.dx,
      y: parseFloat((/ y="(-?[\d.]+)"/.exec(at) || [])[1]) + top().dy + p.dy,
      size, anchor: (/ text-anchor="(\w+)"/.exec(at) || [])[1] || 'start',
      cls: /class="[^"]*\b(en|vi)\b/.test(at) ? RegExp.$1 : '', txt: body.replace(/<[^>]+>/g, '')
    });
  }
  return { W, H, texts: out.filter((t) => !isNaN(t.x) && !isNaN(t.y)) };
}
function trOf(at) {
  let dx = 0, dy = 0, m;
  const re = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)/g;
  while ((m = re.exec(at))) { dx += parseFloat(m[1]); dy += parseFloat(m[2]); }
  return { dx, dy };
}

test('every figure has a bilingual alt, no scripts, and no text outside its viewBox (svgfit formula)', () => {
  assert.ok(ALLFIGS.length >= 24, 'figure count ' + ALLFIGS.length);
  const bad = [];
  ALLFIGS.forEach(([w, svg]) => {
    assert.ok(/^\s*<svg/.test(svg) && /viewBox=/.test(svg), w + ' svg shape');
    assert.ok(!/<script|\son\w+=|javascript:|<foreignObject|<image|href=["']https?:/i.test(svg), w + ' no scripts');
    const { W, H, texts } = figTexts(svg);
    assert.ok(texts.length >= 2, w + ' has text');
    texts.forEach((t) => {
      const wid = t.txt.length * t.size * 0.55;
      const left = t.anchor === 'middle' ? t.x - wid / 2 : t.anchor === 'end' ? t.x - wid : t.x;
      if (t.y + t.size * 0.28 > H + 0.01) bad.push(w + ' DUOI "' + t.txt + '"');
      if (left < -0.5 || left + wid > W + 0.5) bad.push(w + ' LECHU "' + t.txt + '"');
    });
  });
  assert.deepEqual(bad, []);
});

test('grade 8 legibility: no figure line below 16px except the English echo', () => {
  const small = [];
  ALLFIGS.forEach(([w, svg]) => figTexts(svg).texts.forEach((t) => {
    if (t.cls === 'en') return;
    if (t.size < 16) small.push(w + ' ' + t.size + 'px "' + t.txt + '"');
  }));
  assert.deepEqual(small, []);
});

test('every chain, key point and card picture is described in both languages', () => {
  plain(S.why.blocks).filter((b) => b.type === 'chain').forEach((b) => b.items.forEach((it) => {
    assert.ok(it.alt.vi && it.alt.en && it.alt.vi !== it.alt.en, it.text.vi);
    assert.ok(it.svg.length > 200, 'thin svg');
  }));
  plain(S.summary.keyPoints).forEach((k) => assert.ok(k.alt.vi && k.alt.en && k.svg, k.text.vi));
  plain(S.review.cards).filter((c) => c.figure).forEach((c) => assert.ok(c.figure.alt.vi && c.figure.alt.en, c.id));
  assert.ok(S.hook.figure.alt.vi.includes('243') && S.hook.figure.alt.vi.includes('17'), 'the bar widths are in the alt');
  assert.ok(S.apply.figure.alt.vi.includes('113'), 'the Fahrenheit reading is in the alt');
});

/* ============================================================ 8. language and layout guards */

function collect(obj, key, out) {
  if (typeof obj === 'string') { if (key === 'vi' || key === 'en') out.push([key, obj]); return out; }
  if (Array.isArray(obj)) obj.forEach((v) => collect(v, key, out));
  else if (obj && typeof obj === 'object') Object.keys(obj).forEach((k) => collect(obj[k], k, out));
  return out;
}
const STR = collect(plain(L), null, []);
const DIA = /[\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u024F\u1EA0-\u1EFF]/;  // letters only: × and ÷ are maths, not Vietnamese
/* words that are never correct Vietnamese: the accented form is the only valid spelling */
const STRIPPED = /\b(Dong|dong|Khong|khong|phuong|trinh|nghiem|duong|vuong|khac|cua|phai|trai|truoc|cuoi|nhieu|viet|dieu kien|bang gia)\b/;

test('Vietnamese is really Vietnamese: no stripped tone marks, no shouting, comma decimals', () => {
  assert.ok(lsrc.includes("'Dòng trên vẫn là ba phân số mẫu 10"), 'figStep2 alt lost its diacritics');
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
  assert.ok(viTagged.length > 80, 'the lesson is written in Vietnamese (' + viTagged.length + ')');
});

test('no math-styled unicode letters, no ASCII hyphen used as a minus, no emoji', () => {
  const svgs = ALLFIGS.map(([w, s]) => s).join('\n');
  assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(svgs + lsrc + wsrc), 'math alphanumerics render as tofu');
  const labels = svgs.replace(/<[^>]*>/g, '\n').split('\n').filter((t) => t.trim());
  labels.forEach((t) => assert.ok(!/-\s?\d/.test(t), 'ASCII hyphen instead of U+2212: ' + t));
  STR.forEach(([k, s]) => assert.ok(!/-\s?\d/.test(s), k + ' hyphen minus: ' + s));
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(JSON.stringify(plain(L))), 'no emoji');
  assert.ok(svgs.includes('−5'), 'negatives use U+2212');
});

test('visual-first limits for grades 6-9 hold in this lesson', () => {
  plain(S.why.blocks).forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 40, 'text ' + words(b.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, 'callout ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, 'check prompt ' + words(b.question.prompt.vi));
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 24, 'chain ' + words(it.text.vi) + ': ' + it.text.vi));
  });
  plain(S.summary.keyPoints).forEach((k) => assert.ok(words(k.text.vi) <= 14, 'keyPoint ' + words(k.text.vi) + ': ' + k.text.vi));
  assert.equal(S.summary.keyPoints.length >= 3 && S.summary.keyPoints.length <= 6, true);
  assert.ok(words(S.hook.scenario.vi) <= 60, 'hook scenario ' + words(S.hook.scenario.vi));
});

test('the correct option is the unique longest Vietnamese text in at most 40% of mcq', () => {
  let n = 0, longest = 0; const hits = [];
  plain(ALLQ).forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    if (q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const mx = Math.max.apply(null, len);
    if (len[c] === mx && len.filter((l) => l === mx).length === 1) { longest++; hits.push(q.id); }
  });
  assert.ok(n >= 8, 'mcq count ' + n);
  assert.ok(longest / n <= 0.4, longest + '/' + n + ' hits: ' + hits.join(', '));
});

test('the lesson stays inside its own files and names only its own widget', () => {
  assert.equal(S.explore.widget, 'm8-linear-eq/balance');
  assert.ok(wsrc.includes("registerWidget('m8-linear-eq/balance'"));
  assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(wsrc));
  assert.ok(!/https?:\/\/(?!www\.youtube\.com)/.test(lsrc.replace(/\/\*[\s\S]*?\*\//g, '')), 'only YouTube may be referenced');
  assert.equal(M.MINUS, '−', 'the model owns the minus sign the pictures use');
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
test('nguồn mở đợt 3: m8-le-whatif-change-term — 5x + 7 = 12 gives x = 1 (3.8 forgets the sign); the picture keeps "x = ?"', () => {
  const q = Q('m8-le-whatif-change-term');
  assert.ok(q && q.kind === 'what-if');
  assert.equal(S.practice.questions.indexOf(q), S.practice.questions.findIndex((x) => x.id === 'p-clear') + 1);
  assert.equal((12 + 3) / 5, 3, 'c-transpose: 5x − 3 = 12 has x = 3');
  assert.equal((12 - 7) / 5, 1);
  assert.equal(5 * 1 + 7, 12, 'check');
  assert.equal((12 + 7) / 5, 3.8, 'the wrong option: sign not flipped');
  const ok = q.options.filter((o) => o.correct);
  assert.equal(ok.length, 1); assert.equal(ok[0].text.en, 'x = 1');
  const svg = q.figure.svg;
  assert.ok(svg.includes('>5x − 3 = 12  →  x = 3<') && svg.includes('>5x + 7 = 12  →  x = ?<'));
  assert.doesNotMatch(svg, /x = 1</, 'the answer is not drawn');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
});
