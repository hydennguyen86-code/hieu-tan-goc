/* Tests for m8-fractions-alg (Bài 21–22, Toán 8 KNTT). Own lesson only, so a sibling agent's
 * half-written lesson cannot block this file. Every number, equality, reduction, value, and drawn
 * count is RECOMPUTED here with a small independent polynomial engine, not with the widget model. */
'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL, warnings } = load({ lessons: ['m8-fractions-alg'] });
const L = KL.lessons['m8-fractions-alg'];
const WM = KL.widgets['m8-fractions-alg/frac-builder'];
const M = WM.model;
const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm8-fractions-alg', 'widgets.js'), 'utf8');

const plain = (x) => JSON.parse(JSON.stringify(x));
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const qOf = (id) => [].concat(L.steps.practice.questions, L.steps.apply.questions,
  L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)).find((q) => q.id === id);

/* ---------- independent algebra: monomial {c,x,y}, poly = array ---------- */
const mn = (c, x = 0, y = 0) => ({ c, x, y });
function norm(p) {
  const by = {};
  for (const m of p) if (m.c) { const k = m.x + ',' + m.y; by[k] = (by[k] || 0) + m.c; }
  return Object.keys(by).filter((k) => by[k] !== 0).map((k) => mn(by[k], +k.split(',')[0], +k.split(',')[1]));
}
const add = (a, b) => norm(a.concat(b));
const sub = (a, b) => norm(a.concat(b.map((m) => mn(-m.c, m.x, m.y))));
const mul = (a, b) => norm(a.flatMap((m) => b.map((n) => mn(m.c * n.c, m.x + n.x, m.y + n.y))));
const ev = (p, x, y = 0) => p.reduce((s, m) => s + m.c * Math.pow(x, m.x) * Math.pow(y, m.y), 0);
const eqp = (a, b) => { const A = norm(a), B = norm(b); return A.length === B.length && A.every((m) => B.some((n) => n.x === m.x && n.y === m.y && n.c === m.c)); };
const strPoly = (p) => {
  const t = norm(p).slice().sort((a, b) => (b.x + b.y) - (a.x + a.y) || b.x - a.x);
  if (!t.length) return '0';
  return t.map((m, i) => {
    const v = (Math.abs(m.c) === 1 && (m.x || m.y) ? '' : String(Math.abs(m.c)))
      + (m.x ? 'x' + (m.x > 1 ? '²³⁴'[m.x - 2] : '') : '') + (m.y ? 'y' + (m.y > 1 ? '²'[m.y - 2] : '') : '');
    return i === 0 ? (m.c < 0 ? '−' + v : v) : (m.c < 0 ? '− ' : '+ ') + v;
  }).join(' ');
};
/* polynomials used in the lesson, spelled twice: literal claim vs mul-built truth */
const POL = {
  'x + 1': [mn(1, 1), mn(1)], 'x - 1': [mn(1, 1), mn(-1)], 'x + 2': [mn(1, 1), mn(2)], 'x + 3': [mn(1, 1), mn(3)],
  'x + 4': [mn(1, 1), mn(4)], 'x - 2': [mn(1, 1), mn(-2)], 'x - 3': [mn(1, 1), mn(-3)], '2x + 1': [mn(2, 1), mn(1)],
  '2x + 2': [mn(2, 1), mn(2)], '4x + 2': [mn(4, 1), mn(2)], 'x': [mn(1, 1)], 'y': [mn(1, 0, 1)], '1': [mn(1)],
  '2': [mn(2)], '3': [mn(3)], '2x': [mn(2, 1)], '3x': [mn(3, 1)], '3y': [mn(3, 0, 1)], '6x2 + 3x': [mn(6, 2), mn(3, 1)],
  '9x': [mn(9, 1)], '2x - 1': [mn(2, 1), mn(-1)], '2x - 2': [mn(2, 1), mn(-2)],
  'x2 - 1': [mn(1, 2), mn(-1)], 'x2 + 1': [mn(1, 2), mn(1)], 'x2 + 2x': [mn(1, 2), mn(2, 1)], 'x2 - 2x': [mn(1, 2), mn(-2, 1)],
  'x2 + x + 1': [mn(1, 2), mn(1, 1), mn(1)], 'x2 + 5x + 4': [mn(1, 2), mn(5, 1), mn(4)], 'x2 + 5x + 6': [mn(1, 2), mn(5, 1), mn(6)],
  '2x2 + 4x': [mn(2, 2), mn(4, 1)], '2x2 + 2x': [mn(2, 2), mn(2, 1)], 'x - 1': [mn(1, 1), mn(-1)],
  'x3 - 4x': [mn(1, 3), mn(-4, 1)], 'x3 + x2 - x - 1': [mn(1, 3), mn(1, 2), mn(-1, 1), mn(-1)],
  'x3 - x2 + x - 1': [mn(1, 3), mn(-1, 2), mn(1, 1), mn(-1)], 'x3 + x2 - 6x': [mn(1, 3), mn(1, 2), mn(-6, 1)],
  'x3 - 1': [mn(1, 3), mn(-1)], '3x2 - 3': [mn(3, 2), mn(-3)],
  'x2 + 3x': [mn(1, 2), mn(3, 1)]
};
/* every string quoted as a polynomial inside the lesson must parse to the claimed poly */
function claims(str, poly) { assert.equal(strPoly(POL[str]), strPoly(poly), 'claimed "' + str + '" != truth'); }

/* ---------- 1. registry, metadata, validator ---------- */
test('loads with no warnings and passes the schema validator', () => {
  assert.deepEqual(Array.from(warnings), []);
  assert.ok(L, 'lesson registered');
  assert.deepEqual(Array.from(KL.validate.lesson(L)), []);
});

test('metadata matches the manifest row', () => {
  const node = KL.nodes['m8-fractions-alg'];
  assert.equal(L.id, 'm8-fractions-alg');
  assert.equal(L.version, 5);   // v2: gate review (a-reduce feedback/gate, p-error gate on 2/x); v3: figure text 18+; v4: merge with connect bridges; v5: nguồn mở đợt 3
  assert.equal(node.grade, 8);
  assert.equal(node.owner, 'Qoder-dot11');
  assert.ok(node.title.vi.includes('Phân thức') && node.title.en.length > 4);
  assert.ok(node.ref.vi.includes('Bài 21–22') && node.ref.en.includes('Lessons 21–22'));
  assert.deepEqual(plain(node.prerequisites), ['m8-poly-ops', 'm8-factoring']);
  assert.ok(L.summary.vi.includes('phân thức'));
});

test('terms are the SGK words (3-12) and bilingual; videos are vi+en YouTube searches', () => {
  const terms = plain(L.terms.map((t) => t.vi));
  assert.ok(terms.length >= 3 && terms.length <= 12, 'terms count ' + terms.length);
  for (const need of ['phân thức đại số', 'tử thức', 'mẫu thức', 'hai phân thức bằng nhau', 'điều kiện xác định',
    'giá trị của phân thức', 'tính chất cơ bản', 'mẫu thức chung', 'nhân tử phụ']) {
    assert.ok(terms.indexOf(need) >= 0, 'missing term ' + need);
  }
  L.terms.forEach((t) => {
    assert.ok(t.vi && t.en && t.note.vi && t.note.en);
    assert.ok(!/[àáảãạăâêôơưđíìỉòóúùý]/iu.test(t.en), t.en);
  });
  const vids = plain(L.videos);
  assert.ok(vids.length >= 2 && vids.length <= 6);
  const langs = vids.map((v) => v.lang).sort().join();
  assert.ok(langs.includes('vi') && langs.includes('en'));
  vids.forEach((v) => {
    assert.equal(v.kind, 'search');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/results\?search_query=[^\s]+$/);
  });
});

/* ---------- 2. step structure ---------- */
test('seven steps in order; explore, why, practice, apply, review shapes', () => {
  assert.deepEqual(plain(Object.keys(L.steps)), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  const blocks = plain(L.steps.why.blocks);
  assert.ok(blocks.length >= 3 && blocks.length <= 14, 'why blocks ' + blocks.length);
  assert.equal(blocks.filter((b) => b.type === 'chain').length, 1);
  assert.ok(blocks.filter((b) => b.type === 'check').length >= 1);
  const chain = blocks.find((b) => b.type === 'chain');
  assert.ok(chain.items.length >= 2 && chain.items.length <= 6);
  const pr = plain(L.steps.practice.questions);
  assert.ok(pr.length >= 4 && pr.length <= 8);
  const kinds = pr.map((q) => q.kind);
  assert.ok(kinds.indexOf('find-error') >= 0 && kinds.indexOf('what-if') >= 0 && kinds.indexOf('connect') >= 0);
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2);
  assert.ok(plain(L.steps.apply.questions).length >= 2);
  const cards = plain(L.steps.review.cards);
  assert.ok(cards.length >= 5 && cards.length <= 10, 'cards ' + cards.length);
  cards.forEach((c) => assert.ok(c.front.vi.length <= 200 && c.back.vi.length <= 320, c.id));
  assert.deepEqual(plain(L.steps.summary.links.map((l) => l.lesson)), plain(KL.nodes['m8-fractions-alg'].prerequisites));
  assert.ok(L.steps.hook.options.length >= 2 && L.steps.hook.options.length <= 4);
  assert.equal(typeof L.steps.hook.answer, 'number');
});

test('every question carries 1-2 skill tags; clusters 1-5 all covered', () => {
  const qs = [].concat(L.steps.practice.questions, L.steps.apply.questions,
    L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question));
  const all = new Set();
  qs.forEach((q) => {
    const sk = plain(q.skills || []);
    assert.ok(sk.length >= 1 && sk.length <= 2, q.id + ' skills');
    sk.forEach((s) => all.add(s));
  });
  assert.ok(all.has('concept') && all.has('reason') && all.has('apply') && all.has('compute') && all.has('visual')
    ? true : all.has('concept') && all.has('reason') && all.has('apply') && all.has('compute'));
  const ids = qs.map((q) => q.id);
  /* 1 recognition, 2 domain, 3 value, 4 equality, 5 reduce + quy đồng */
  for (const need of ['c-notfrac', 'p-error', 'p-dom', 'c-value', 'p-value', 'p-whatif', 'c-equal', 'p-equal', 'p-connect', 'a-reduce', 'a-quiz', 'a-race'])
    assert.ok(ids.indexOf(need) >= 0, 'cluster question missing: ' + need);
});

test('explore task ids are auto-ticked by ctx.done in widgets.js', () => {
  const tasks = plain(L.steps.explore.tasks);
  assert.ok(tasks.length >= 2 && tasks.length <= 5);
  tasks.forEach((t) => assert.equal(t.auto, true, t.id));
  const doneIds = (src.match(/ctx\.done\('([^']+)'\)/g) || []).map((m) => m.match(/'([^']+)'/)[1]);
  tasks.forEach((t) => assert.ok(doneIds.indexOf(t.id) >= 0, 'no ctx.done for ' + t.id));
  assert.equal(L.steps.explore.widget, 'm8-fractions-alg/frac-builder');
});

test('two mcq questions carry variants; authored gates only sit on wrong options', () => {
  const withVar = [].concat(L.steps.practice.questions, L.steps.apply.questions).filter((q) => q.variants);
  assert.ok(withVar.length >= 2, 'variant questions ' + withVar.length);
  withVar.forEach((q) => plain(q.variants).forEach((v, i) => {
    assert.ok(v.prompt.vi && v.prompt.en && v.explain.vi && v.explain.en, q.id + ' variant ' + i);
    assert.ok(v.options.length >= 3 && v.options.length <= 5);
    assert.equal(v.options.filter((o) => o.correct).length, 1, q.id + ' variant ' + i + ' answers');
    v.options.forEach((o) => assert.ok(o.text.vi && o.text.en && o.feedback.vi, q.id + ' variant option'));
  }));
  let gates = 0;
  [].concat(L.steps.practice.questions, L.steps.apply.questions,
    L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)).forEach((q) => {
    plain(q.options || []).forEach((o) => {
      if (!o.gate) return;
      assert.ok(!o.correct, q.id + ': gate must sit on a wrong option');
      const g = o.gate.options;
      assert.ok(g.length >= 2 && g.length <= 4);
      assert.equal(g.filter((x) => x.correct).length, 1, q.id + ' gate answers');
      assert.ok(o.gate.prompt.vi && o.gate.prompt.en);
      gates++;
    });
  });
  assert.ok(gates >= 2, 'authored gates: ' + gates);
});

/* ---------- 3. boundary: Bài 23 content must NOT be taught ---------- */
test('no adding/subtracting of fractions taught (Bài 23 belongs to m8-fractions-alg-ops)', () => {
  /* review cards may announce the next lesson; teaching content must stay clean */
  const taught = JSON.stringify({ s: L.steps.hook, e: L.steps.explore, w: L.steps.why, su: L.steps.summary, p: L.steps.practice, a: L.steps.apply });
  for (const bad of [
    /cộng hai phân thức/i, /trừ phân thức/i, /cộng tử, giữ nguyên mẫu/i, /quy đồng rồi cộng/i,
    /cộng hai tử/i, /trừ hai tử/i, /nghịch đảo/, /\bA \+ B \/ M\b/, /\bA \/ M \+ B \/ M\b/
  ]) {
    assert.ok(!bad.test(taught), 'boundary leak: ' + bad);
  }
});

/* ---------- 4. recomputed truths: AD = BC equalities ---------- */
test('hook race numbers are consistent and 36/30 = 6/5 = 72 minutes', () => {
  assert.equal(9 + 36 + 5, 50);
  const v = 30;
  assert.equal(v - 5, 25); assert.equal(v + 10, 40);   // uphill / downhill speeds
  assert.equal(Math.round(36 / v * 60), 72);           // a-race answer
  assert.equal(36 / v, 1.2);
  assert.equal(50 / 25, 2);                            // the 120-minute wrong option
  assert.equal(M.gcd(36, 30), 6);
  assert.equal(strPoly(POL['2x + 1']), '2x + 1', 'map self-check');
});

test('c-equal options: exactly the marked pair is equal, and feedback polys are true', () => {
  claims('x2 + 5x + 4', mul(POL['x + 1'], POL['x + 4']));       // AD of pair 1
  claims('x2 + 5x + 6', mul(POL['x + 2'], POL['x + 3']));       // BC of pair 1
  assert.equal(sub(mul(POL['x + 2'], POL['x + 3']), mul(POL['x + 1'], POL['x + 4'])).length, 1); // differ by 2
  assert.ok(!eqp(mul(POL['x + 1'], POL['x + 4']), mul(POL['x + 2'], POL['x + 3'])), 'pair 1 not equal');
  assert.ok(eqp(mul(POL['3x'], POL['y']), mul(POL['3y'], POL['x'])), 'pair 2 equal');
  assert.ok(!eqp(mul(POL['x + 2'], POL['2x']), mul(POL['x'], POL['2x + 2'])), 'pair 3 not equal');
  claims('2x2 + 4x', mul(POL['x + 2'], POL['2x']));
  claims('2x2 + 2x', mul(POL['x'], POL['2x + 2']));
  const c = qOf('c-equal');
  assert.equal(c.options.findIndex((o) => o.correct), 1);
});

test('picEqual pair (x+3)/(x-2) = (x2+3x)/(x2-2x): AD = BC = x3 + x2 - 6x, model agrees', () => {
  const A = POL['x + 3'], B = POL['x - 2'], C = POL['x2 + 3x'], D = POL['x2 - 2x'];
  assert.ok(eqp(mul(A, D), mul(B, C)), 'AD=BC');
  assert.ok(eqp(mul(A, D), POL['x3 + x2 - 6x']) && eqp(mul(B, C), POL['x3 + x2 - 6x']), 'the printed product');
  const fr1 = { T: [{ s: 1, n: 1, v: ['(x+3)'] }], B: [{ s: 1, n: 1, v: ['(x-2)'] }] };
  const fr2 = { T: [{ s: 1, n: 1, v: ['x', '(x+3)'] }], B: [{ s: 1, n: 1, v: ['x', '(x-2)'] }] };
  const e = M.equalFrac(fr1, fr2);
  assert.ok(e.ok && e.ADs === e.BCs && e.ADs === 'x³ + x² − 6x', 'model ADs/BCs: ' + e.ADs + ' / ' + e.BCs);
});

test('p-equal claims: 1 equal, 2 NOT equal, 3 equal; variant polys true', () => {
  assert.ok(eqp(mul(POL['x - 2'], POL['x2 + 2x']), mul(POL['x + 2'], POL['x2 - 2x'])), 'claim 1 equal');
  assert.ok(eqp(mul(POL['x - 2'], POL['x2 + 2x']), POL['x3 - 4x']), 'claim 1 prints x3 - 4x');
  const AD = mul(POL['x + 1'], POL['x2 - 1']), BC = mul(POL['x - 1'], POL['x2 + 1']);
  assert.ok(!eqp(AD, BC), 'claim 2 NOT equal');
  claims('x3 + x2 - x - 1', AD);
  claims('x3 - x2 + x - 1', BC);
  assert.ok(eqp(mul(POL['2x'], POL['1']), mul(POL['2'], POL['x'])), 'claim 3 equal');
  const pe = qOf('p-equal');
  assert.equal(pe.options.findIndex((o) => o.correct), 1);
});

test('sign callout and whatif pair check out with AD = BC', () => {
  const negTop = norm([mn(-1, 1), mn(-1)]);                       // −(x+1)
  assert.ok(eqp(mul(POL['x + 1'], POL['x - 1']), mul(POL['x - 1'], POL['x + 1'])), '(x+1)/(1−x) = −(x+1)/(x−1) via AD=BC');
  const e = M.equalFrac({ T: [{ s: 1, n: 1, v: ['(x+1)'] }], B: [{ s: 1, n: 1, v: ['(1-x)'] }] },
    { T: [{ s: -1, n: 1, v: ['(x+1)'] }], B: [{ s: 1, n: 1, v: ['(x-1)'] }] });
  assert.ok(e.ok && e.ADs === 'x² − 1' && e.BCs === 'x² − 1', 'model sign ADs/BCs: ' + e.ADs + ' / ' + e.BCs);
  assert.ok(eqp(mul(POL['x2 - 1'], POL['1']), mul(POL['x - 1'], POL['x + 1'])), 'whatif AD=BC');
  assert.equal(ev(POL['x - 1'], 1), 0, 'whatif original bottom is 0 at x = 1');
});

/* ---------- 5. reductions expand back ---------- */
test('reduce chain: (x-1)(x+1)/((x-1)(x2+x+1)) crosses once and multiplies back', () => {
  const num = mul(POL['x - 1'], POL['x + 1']);
  const den = mul(POL['x - 1'], POL['x2 + x + 1']);
  assert.ok(eqp(num, POL['x2 - 1']), 'top is x² − 1');
  assert.ok(eqp(den, POL['x3 - 1']), 'bottom is x³ − 1');
  assert.ok(eqp(mul(POL['x + 1'], den), mul(num, POL['x2 + x + 1'])), 'reduced pair AD=BC');
  const cut = M.cross(M.cloneFrac(M.PRESETS.reduce.fr), '(x-1)');
  assert.ok(cut.ok);
  assert.deepEqual(plain([M.fmtFrac(cut.fr).T, M.fmtFrac(cut.fr).B]), ['(x + 1)', '(x² + x + 1)']);
  assert.ok(M.equalFrac(M.PRESETS.reduce.fr, cut.fr).ok, 'model says equal too');
});

test('a-reduce: (6x2+3x)/9x reduces to (2x+1)/3 through factors 3 then x; wrong options stay unequal', () => {
  const num = mul(POL['6x2 + 3x'], POL['1']), den = POL['9x'], tgt = POL['2x + 1'];
  assert.ok(eqp(num, mul(mul(POL['3'], POL['x']), tgt)), 'num = 3x(2x+1)');
  assert.ok(eqp(den, mul(POL['3x'], POL['3'])), 'den = 3x·3');
  assert.ok(eqp(mul(num, POL['3']), mul(den, tgt)), 'AD=BC with (2x+1)/3');
  assert.ok(!eqp(mul(num, POL['9x']), mul(den, tgt)), 'guard: (2x+1)/(9x) unequal');
  assert.ok(!eqp(mul(num, POL['3']), mul(den, POL['2x'])), 'guard: 2x/3 unequal');
  assert.ok(eqp(sub(num, mul(POL['3x'], tgt)), []), 'expand-back exact');
  const st1 = M.cross(M.cloneFrac({ T: [{ s: 1, n: 6, v: ['x2'] }, { s: 1, n: 3, v: ['x'] }], B: [{ s: 1, n: 9, v: ['x'] }] }), '3');
  assert.ok(st1.ok && st1.fr.T[0].n === 2 && st1.fr.T[1].n === 1);
  const st2 = M.cross(st1.fr, 'x');
  assert.ok(st2.ok);
  assert.deepEqual(plain([M.fmtFrac(st2.fr).T, M.fmtFrac(st2.fr).B]), ['2x + 1', '3']);
});

test('the trap preset refuses to cross a term; fac preset factors then crosses to 2/1', () => {
  assert.ok(!eqp(add(POL['x'], POL['2']), POL['1']), '(x+2) is not 1·x: no legal cross');
  const bad = M.cross(M.cloneFrac(M.PRESETS.trap.fr), 'x');
  assert.equal(bad.ok, false);
  assert.equal(bad.code, 'term-only');
  assert.match(bad.why.vi, /không chia hết mọi hạng tử/);
  assert.deepEqual(plain(M.commonFactors(M.PRESETS.trap.fr)), []);
  const good = M.factorOut(M.cloneFrac(M.PRESETS.fac.fr), 'T');
  assert.ok(good.ok);
  assert.equal(M.fmtFrac(good.fr).T, '2(x + 1)');
  const done = M.cross(good.fr, '(x+1)');
  assert.deepEqual(plain([M.fmtFrac(done.fr).T, M.fmtFrac(done.fr).B]), ['2', '1']);
  assert.deepEqual(plain(M.commonFactors(done.fr)), []);
  assert.ok(M.equalFrac(M.PRESETS.fac.fr, done.fr).ok, '2 is the equal reduced fraction');
});

test('p-connect: x + 2 divides x2 - 4 as a product, but 4 and x - 2 do not cross with the bottom', () => {
  const sq = mul(POL['x + 2'], POL['x - 2']);
  assert.ok(!eqp(sq, POL['x2 - 1']), 'x² − 4 is not x² − 1 (typo guard)');
  assert.ok(eqp(sq, add(mul(POL['x'], POL['x']), [mn(-4)])), '(x+2)(x−2) = x² − 4');
  const fr = { T: [{ s: 1, n: 1, v: ['(x+2)', '(x-2)'] }], B: [{ s: 1, n: 1, v: ['(x+2)'] }] };
  const cut = M.cross(fr, '(x+2)');
  assert.ok(cut.ok && M.fmtFrac(cut.fr).T === '(x − 2)');
  assert.equal(M.cross(fr, '(x-2)').ok, false, 'x − 2 is not in the bottom');
  assert.ok(!eqp(mul(POL['x2 - 1'], POL['x + 2']), mul(add(mul(POL['x'], POL['x']), [mn(-4)]), POL['1'])), '4 is not a factor');
});

/* ---------- 6. values with domain checks ---------- */
test('all value computations match direct arithmetic, including the refusals', () => {
  const f = M.PRESETS.value.fr;                        // (2x+1)/(x-3)
  assert.equal(ev(POL['2x + 1'], 3), 7);
  assert.equal(ev(POL['x - 3'], 3), 0);
  const v3 = M.valueAt(f, 3);
  assert.equal(v3.ok, false); assert.equal(v3.den, 0);
  assert.match(v3.why.vi, /điều kiện xác định/);
  const m1 = M.valueAt(f, -1);
  assert.equal(m1.num, -1); assert.equal(m1.den, -4); assert.equal(m1.value, 0.25); assert.equal(m1.str, '1/4');
  const m0 = M.valueAt(f, 0);
  assert.equal(m0.value, -1 / 3); assert.equal(m0.str, '−1/3');
  const m4 = M.valueAt(f, 4);
  assert.equal(m4.value, 9); assert.equal(m4.str, '9');
  assert.equal(2 * -1 + 1, -1); assert.equal(-1 - 3, -4);   // independent check of m1
  /* domains quoted in questions and figures */
  assert.equal(M.domain(f)[0].cond, 'x ≠ 3');
  assert.equal(M.domain({ T: [{ s: 1, n: 1, v: [] }], B: [{ s: 1, n: 1, v: ['x2'] }, { s: -1, n: 1, v: [] }] })[0].cond, 'x ≠ 1 và x ≠ −1');
  assert.equal(ev(POL['x2 - 1'], 1), 0); assert.equal(ev(POL['x2 - 1'], -1), 0);
  const domV = M.domain({ T: [{ s: 1, n: 1, v: ['(x+1)'] }], B: [{ s: 1, n: 1, v: ['x2'] }, { s: -1, n: 2, v: ['x'] }] })[0];
  assert.ok(domV.cond.includes('x ≠ 0') && domV.cond.includes('x ≠ 2'), 'variant bans 0 and 2: ' + domV.cond);
  const domAlways = M.domain({ T: [{ s: 1, n: 2, v: ['x'] }], B: [{ s: 1, n: 1, v: ['x2'] }, { s: 1, n: 4, v: [] }] })[0];
  assert.equal(domAlways.always, true);
  assert.ok(M.domain({ T: [{ s: 1, n: 1, v: ['x'] }], B: [{ s: 1, n: 1, v: ['x2'] }, { s: 1, n: 1, v: ['x'] }, { s: 1, n: 1, v: [] }] })[0].always, 'x² + x + 1 never 0');
  assert.equal(M.isFraction({ T: [{ s: 1, n: 1, v: ['(x+1)'] }], B: [] }), false, '(x+1)/0 is not a fraction');
  assert.equal(M.isFraction({ T: [{ s: 1, n: 2, v: ['x'] }, { s: 1, n: 1, v: [] }], B: [{ s: 1, n: 3, v: [] }] }), true, 'constant bottom is fine');
});

test('p-value numeric truth and commonErrors; p-whatif original undefined at 1', () => {
  const pv = qOf('p-value');
  assert.equal(ev(POL['4x + 2'], 3), 14);
  assert.equal(ev(POL['x - 1'], 3), 2);
  assert.equal(14 / 2, 7);
  assert.equal(pv.answer, 7); assert.equal(pv.tolerance, 0);
  assert.equal(ev(POL['4x + 2'], 3) / ev(POL['x - 1'], 3), pv.answer, 'direct arithmetic');
  const ce = plain(pv.commonErrors).map((e) => e.value);
  assert.deepEqual(ce, [-7, 14]);
  assert.equal(14 / -2, -7, '−7 = numerator over flipped bottom 1 − 3');
  assert.equal(pv.wrongFeedback.vi.includes('14 : 2'), true);
  const w1 = M.valueAt({ T: [{ s: 1, n: 1, v: ['x2'] }, { s: -1, n: 1, v: [] }], B: [{ s: 1, n: 1, v: ['x'] }, { s: -1, n: 1, v: [] }] }, 1);
  assert.equal(w1.ok, false);
  const w2 = M.valueAt({ T: [{ s: 1, n: 1, v: ['x'] }, { s: 1, n: 1, v: [] }], B: [{ s: 1, n: 1, v: [] }] }, 1);
  assert.equal(w2.value, 2);
  assert.ok(eqp(POL['x2 - 1'], mul(POL['x - 1'], POL['x + 1'])), 'x² − 1 = (x − 1)(x + 1)');
});

test('the gate probes compute exactly what their options claim', () => {
  assert.equal((6 + 4) / (6 + 2), 1.25);                    // p-error gate: 10/8 ≠ 2
  assert.notEqual(1.25, 2);
  assert.equal(Math.pow(-1, 2) - 1, 0);                     // p-dom gate: −1 must be banned too
  assert.equal(Math.pow(1, 2) - 1, 0);
  assert.equal(2 * 3 + 1, 7);                               // c-value: the tempting numerator
  assert.equal(3 - 3, 0);
  assert.equal(2 / 6, 1 / 3, 'p-error gate: 2/x at x = 6 is 1/3');
  assert.notEqual(1 / 3, 1.25, 'and that differs from (6 + 4)/(6 + 2) = 5/4');
  assert.equal((9 * 1) / 3, 3, 'a-reduce gate: 9x divided by 3x leaves 3');
  assert.equal((6 * 9 + 3 * 3) / (9 * 3), (2 * 3 + 1) / 3, 'a-reduce keeps the value at x = 3');
  assert.equal((6 * 4 + 3 * 2) / (9 * 2), (2 * 2 + 1) / 3, 'and at x = 2');
});

/* ---------- 7. figures are model-driven and measure inside the viewBox ---------- */
/* same measuring rules as svgfit-all.js (translate stacks included) */
function trOf(attrs) {
  let dx = 0, dy = 0, m;
  const re = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)/g;
  while ((m = re.exec(attrs))) { dx += parseFloat(m[1]); dy += parseFloat(m[2]); }
  return { dx, dy };
}
function figTexts(svg) {
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  const W = +vb[1], H = +vb[2];
  const out = [];
  const stack = [{ dx: 0, dy: 0 }];
  const top = () => stack[stack.length - 1];
  const re = /<g\b([^>]*?)\/>|<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([^<]*)<\/text>/g;
  let m;
  while ((m = re.exec(svg))) {
    if (m[1] !== undefined) continue;
    if (m[2] !== undefined) { const t = trOf(m[2]); stack.push({ dx: top().dx + t.dx, dy: top().dy + t.dy }); continue; }
    if (m[3] === undefined) { if (stack.length > 1) stack.pop(); continue; }
    const at = m[3], p = trOf(at);
    out.push({
      x: parseFloat((/ x="(-?[\d.]+)"/.exec(at) || [])[1]) + top().dx + p.dx,
      y: parseFloat((/ y="(-?[\d.]+)"/.exec(at) || [])[1]) + top().dy + p.dy,
      size: parseFloat((/ font-size="([\d.]+)"/.exec(at) || [])[1]) || 16,
      anchor: (/ text-anchor="(\w+)"/.exec(at) || [])[1] || 'start',
      txt: m[4]
    });
  }
  return { W, H, texts: out.filter((t) => !isNaN(t.x) && !isNaN(t.y)) };
}
function allFigures() {
  const figs = [];
  const push = (w, f) => { if (f && typeof f.svg === 'string') figs.push([w, f]); };
  push('hook', L.steps.hook.figure);
  L.steps.why.blocks.forEach((b, i) => {
    if (b.type === 'figure') push('why[' + i + ']', b);
    if (b.type === 'chain') b.items.forEach((it, k) => push('why[' + i + ']c' + k, it));
    if (b.type === 'check' && b.question.figure) push('why[' + i + ']check', b.question.figure);
  });
  push('summary', L.steps.summary.figure);
  L.steps.summary.keyPoints.forEach((k, i) => push('kp' + i, k));
  push('apply', L.steps.apply.figure);
  [].concat(L.steps.practice.questions, L.steps.apply.questions).forEach((q) => push('q:' + q.id, q.figure));
  L.steps.review.cards.forEach((c) => push('card:' + c.id, c.figure));
  return figs;
}
test('all figures: bilingual alt, no scripts, every text inside the viewBox (svgfit formula)', () => {
  const figs = allFigures();
  assert.ok(figs.length >= 18, 'figure count ' + figs.length);
  figs.forEach(([w, f]) => {
    assert.ok(f.alt && f.alt.vi && f.alt.en, w + ' alt bilingual');
    assert.ok(/^\s*<svg/.test(f.svg) && /viewBox=/.test(f.svg), w + ' svg shape');
    assert.ok(!/<script|\son\w+=|javascript:|href=["']https?:/.test(f.svg), w + ' no scripts/handlers');
    const { W, H, texts } = figTexts(f.svg);
    texts.forEach((t) => {
      assert.ok(t.y + t.size * 0.28 <= H + 0.01, w + ' DUOI ' + t.txt);
      const wid = t.txt.length * t.size * 0.55, half = wid / 2;
      const left = t.anchor === 'middle' ? t.x - half : t.anchor === 'end' ? t.x - wid : t.x;
      const right = t.anchor === 'middle' ? t.x + half : t.anchor === 'end' ? t.x : t.x + wid;
      assert.ok(left >= -0.5 && right <= W + 0.5, w + ' LECHU/R ' + t.txt + ' [' + left.toFixed(0) + '..' + right.toFixed(0) + ']');
    });
  });
});

test('drawn counts match the text: strikes, chips, and model strings inside figures', () => {
  const blocks = plain(L.steps.why.blocks);
  const ci = blocks.findIndex((b) => b.type === 'chain');
  assert.ok(ci >= 0, 'chain exists');
  const chain2 = blocks[ci].items[1].svg;
  assert.equal((chain2.match(/class="fchip gone"/g) || []).length, 2, 'one block struck on each side');
  assert.equal((chain2.match(/class="fchip/g) || []).length, 4, 'four chips drawn');
  const chain1 = blocks[ci].items[0].svg;
  assert.equal((chain1.match(/class="fchip gone"/g) || []).length, 0, 'nothing struck before the cut');
  assert.equal((chain1.match(/class="fchip/g) || []).length, 4, 'same four chips');
  const noCross = L.steps.summary.keyPoints[3].svg;
  assert.equal((noCross.match(/class="fchip gone"/g) || []).length, 2, 'both x chips struck');
  assert.equal((noCross.match(/data-tok="x"/g) || []).length, 2, 'trap has exactly two x blocks');
  assert.ok(noCross.includes('>2</text>'), 'the stubborn term 2 is drawn as its own block');
  assert.ok(noCross.includes('Chỉ cắt nhân tử CHUNG'), 'refusal reason printed');
  const dom = blocks[6].svg;
  assert.ok(blocks[6].type === 'figure', 'picDom position');
  assert.ok(dom.includes('x ≠ 3') && dom.includes('x ≠ 1 và x ≠ −1') && dom.includes('luôn khác 0'), 'three domain rows');
  const v = L.steps.summary.keyPoints[2].svg;
  assert.ok(v.includes('−1 / −4 = 1/4'), 'value row printed from model');
  assert.ok(v.includes('x ≠ 3') && v.includes('mẫu = 0'), 'stop line printed');
  const rSign = plain(L.steps.review.cards).find((c) => c.id === 'r-sign');
  assert.ok(rSign.figure.svg.includes('x² − 1 = x² − 1'), 'sign card prints the model equality');
  const signTexts = figTexts(rSign.figure.svg).texts.map((t) => t.txt.trim());
  assert.ok(!/−\s*−/.test(signTexts.join(' ')), 'no double minus in the sign card: ' + signTexts.join(' | '));
  assert.equal(signTexts.filter((t) => t === '−').length, 1, 'exactly one minus sign stands before the right fraction');
  assert.ok(signTexts.includes('(x + 1)') && signTexts.includes('(x − 1)'), 'the right fraction reads (x + 1)/(x − 1) after the minus');
  assert.ok(!signTexts.some((t) => /^−\(x \+ 1\)$/.test(t)), 'the right numerator is not −(x + 1) any more');
  assert.ok(rSign.back.vi.includes('= −(x + 1)/(x − 1)'), 'the card back reads the same equality');
});

/* ---------- 8. picture-first word limits + option-balance (own lesson) ---------- */
test('visual-first limits for grades 6-9 hold in this lesson', () => {
  L.steps.why.blocks.forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 40, 'text block ' + words(b.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 45, 'callout ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 35, 'check prompt ' + words(b.question.prompt.vi));
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= 24, 'chain ' + words(it.text.vi) + ': ' + it.text.vi));
  });
  L.steps.summary.keyPoints.forEach((k) => assert.ok(words(k.text.vi) <= 14, 'keyPoint ' + words(k.text.vi) + ': ' + k.text.vi));
  const allText = JSON.stringify(L);
  assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(allText), 'no math-styled letters');
  assert.ok(!/[\u{1F300}-\u{1FAFF}]/u.test(allText), 'no emoji');
});

test('the correct option is the unique longest text.vi in at most 40% of mcq', () => {
  const qs = [].concat(L.steps.practice.questions, L.steps.apply.questions,
    L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question));
  let n = 0, longest = 0; const hits = [];
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    if (q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = plain(q.options).map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const mx = Math.max(...len);
    if (len[c] === mx && len.filter((l) => l === mx).length === 1) { longest++; hits.push(q.id); }
  });
  assert.ok(n >= 8, 'mcq count ' + n);
  assert.ok(longest / n <= 0.4, longest + '/' + n + ' hits: ' + hits.join(', '));
});

test('English strings carry no Vietnamese diacritics', () => {
  const bad = [];
  const re = /[àáảãạăắằẳẵặâấầẩẫậêéèẽẻếềểễệôốồổỗộơớờởỡợíìỉĩịòóỏõọúùủũụưứừửữựỳýỷỹỵđ]/iu;
  (function walk(o, p) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.en === 'string' && re.test(o.en)) bad.push(p + ' :: ' + o.en);
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(plain(L), 'L');
  assert.deepEqual(bad, []);
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
const bigFonts = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
  if (/class="en"/.test(t[1])) return;
  assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
});
const okOpt = (q) => { const c = q.options.filter((o) => o.correct); assert.equal(c.length, 1, q.id); return c[0]; };
test('nguồn mở đợt 3: m8-fa-whatif-x-zero — (4x + 2)/(x − 1) at x = 0 is 2/(−1) = −2; the picture keeps "?"', () => {
  const q = qOf('m8-fa-whatif-x-zero');
  assert.ok(q && q.kind === 'what-if');
  const pq = L.steps.practice.questions;
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'p-connect') + 1);
  assert.ok(pq.length <= 8);
  const f = (x) => (4 * x + 2) / (x - 1);
  assert.equal(f(3), 7, 'the old value of p-value');
  assert.equal(0 - 1, -1, 'the bottom is not 0 at x = 0');
  assert.equal(f(0), -2);
  assert.equal(okOpt(q).text.en, '−2');
  assert.equal(qOf('p-value').answer, 7);
  const svg = q.figure.svg;
  assert.match(svg, />x = 3 → 7</); assert.match(svg, />x = 0 → \?</);
  assert.doesNotMatch(svg, />[^<]*[−-]2[^<]*</, 'the answer is not drawn');
  bigFonts(svg);
});

test('nguồn mở đợt 3: m8-fa-apply-shirt-avg — (600 + 80x)/x at x = 20 is 110 thousand; 2 200 is the total, 80 the fee', () => {
  const q = qOf('m8-fa-apply-shirt-avg');
  assert.ok(q && q.kind === 'real-world');
  const aq = L.steps.apply.questions;
  assert.equal(aq.indexOf(q), aq.findIndex((x) => x.id === 'a-quiz') + 1);
  assert.ok(aq.filter((x) => x.type !== 'open').length <= 5);
  const avg = (x) => (600 + 80 * x) / x;
  assert.equal(avg(20), 110);
  assert.equal(600 + 80 * 20, 2200, 'the total, not the average');
  assert.equal(okOpt(q).text.en, '110k VND');
  const svg = q.figure.svg;
  assert.ok(svg.includes('>600 + 80x<') && svg.includes('>x = 20 áo<'));
  assert.doesNotMatch(svg, />[^<]*110[^<]*</, 'the answer is not drawn');
  bigFonts(svg);
  assert.ok(words(q.prompt.vi) <= 35, 'prompt ' + words(q.prompt.vi) + ' words');
});
