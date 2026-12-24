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
const ID = 'm8-fractions-alg';
const L = KL.lessons[ID];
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
  assert.equal(L.version, 7);   // v7: NC-NEON-41 nâng cấp chống lộ đáp án, tách ý trùng, hỏi ngược, luật 91 SVG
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
    require('./helpers').assertVideo(v);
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
  assert.ok(gates >= 5, 'authored gates: ' + gates);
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
  assert.match(bad.why.vi, /Không phải hạng tử nào của tử cũng chia hết cho x\./);
  assert.deepEqual(plain(M.commonFactors(M.PRESETS.trap.fr)), []);
  const good = M.factorOut(M.cloneFrac(M.PRESETS.fac.fr), 'T');
  assert.ok(good.ok);
  assert.equal(M.fmtFrac(good.fr).T, '2(x + 1)');
  const done = M.cross(good.fr, '(x+1)');
  assert.deepEqual(plain([M.fmtFrac(done.fr).T, M.fmtFrac(done.fr).B]), ['2', '1']);
  assert.deepEqual(plain(M.commonFactors(done.fr)), []);
  assert.ok(M.equalFrac(M.PRESETS.fac.fr, done.fr).ok, '2 is the equal reduced fraction');
});

test('p-connect: x + 6 is the only common factor of x² − 36 and 3x + 18', () => {
  const p6 = [mn(1, 1), mn(6)], m6 = [mn(1, 1), mn(-6)], top = [mn(1, 2), mn(-36)], bot = [mn(3, 1), mn(18)];
  assert.ok(eqp(mul(m6, p6), top) && eqp(mul([mn(3)], p6), bot));
  assert.equal(ev(top, -6), 0); assert.equal(ev(bot, -6), 0);
  assert.equal(ev(top, 6), 0); assert.equal(ev(bot, 6), 36, 'x − 6 does not divide the bottom');
  assert.ok(top.some((m) => m.c % 6) && bot.some((m) => m.c % 6), '6 divides neither side as a whole');
  const cut = M.cross({ T: [{ s: 1, n: 1, v: ['(x-6)', '(x+6)'] }], B: [{ s: 1, n: 3, v: ['(x+6)'] }] }, '(x+6)');
  assert.ok(cut.ok && M.fmtFrac(cut.fr).T === '(x − 6)' && M.fmtFrac(cut.fr).B === '3');
  assert.equal(okOpt(qOf('p-connect')).text.vi, 'x + 6');
});

test('c-notfrac: only 2x − 2x is the zero polynomial', () => {
  assert.equal(norm([mn(2, 1), mn(-2, 1)]).length, 0);
  assert.equal(okOpt(qOf('c-notfrac')).text.vi, '(x + 1)/(2x − 2x)');
  assert.equal(qOf('c-notfrac').options.length, 3);
});

test('p-error: the first three expressions agree, the last step breaks the value', () => {
  const A = (x) => (x * x + 5 * x) / (x * x - 25), B = (x) => (x * (x + 5)) / ((x - 5) * (x + 5)), C = (x) => x / (x - 5);
  [10, 7, 2, -3, 11].forEach((x) => { assert.ok(Math.abs(A(x) - B(x)) < 1e-12 && Math.abs(B(x) - C(x)) < 1e-12); assert.ok(Math.abs(C(x) + 1 / 5) > 1e-9); });
  assert.equal(A(10), 2); assert.equal(C(10), 2);
  assert.match(okOpt(qOf('p-error')).text.vi, /cắt x để ra −1\/5/);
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
  assert.equal((6 + 4) / (6 + 2), 1.25);                    // callout: 10/8 ≠ 2
  assert.notEqual(1.25, 2);
  assert.equal((1 - 1) / (-1 - 1) + 0, -1 + 1);             // p-whatif: at x = −1 both expressions are 0
  assert.equal(Math.pow(-1, 2) - 1, 0);                     // p-dom gate: −1 must be banned too
  assert.equal(Math.pow(1, 2) - 1, 0);
  assert.equal(2 * 3 + 1, 7);                               // c-value: the tempting numerator
  assert.equal(3 - 3, 0);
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
  assert.ok(dom.includes('x ≠ 3') && dom.includes('x ≠ 2 và x ≠ −2') && dom.includes('luôn khác 0'), 'three domain rows');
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
  L.steps.practice.questions.concat(L.steps.apply.questions).forEach((q) => assert.ok(words(q.prompt.vi) <= 40, q.id + ' prompt ' + words(q.prompt.vi)));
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
test('nguồn mở đợt 3 (nâng cấp hỏi ngược): m8-fa-whatif-x-zero — (4x + 2)/(x − 1) = 3 gives x = −5; the picture keeps "?"', () => {
  const q = qOf('m8-fa-whatif-x-zero');
  assert.ok(q && q.kind === 'what-if');
  const pq = L.steps.practice.questions;
  assert.equal(pq.indexOf(q), pq.findIndex((x) => x.id === 'p-connect') + 1);
  assert.ok(pq.length <= 8);
  const f = (x) => (4 * x + 2) / (x - 1);
  assert.equal(f(3), 7, 'the old value of p-value');
  assert.equal(-5 - 1, -6, 'bottom is nonzero at x = −5');
  assert.equal(f(-5), 3);
  assert.equal(4 * -5 + 2, -18); assert.equal(f(5), 5.5); assert.equal(1 - 1, 0, 'x = 1 is banned');
  assert.equal(okOpt(q).text.en, 'x = −5');
  assert.equal(qOf('p-value').answer, 7);
  const svg = q.figure.svg;
  assert.match(svg, />x = 3 → 7</); assert.match(svg, />x = \? → 3</);
  assert.doesNotMatch(svg, />[^<]*[−-]5[^<]*</, 'the answer is not drawn');
  bigFonts(svg);
});

test('nguồn mở đợt 3 (nâng cấp quyết định): m8-fa-apply-shirt-avg — (600 + 80x)/x = 100 gives x = 30 shirts', () => {
  const q = qOf('m8-fa-apply-shirt-avg');
  assert.ok(q && q.kind === 'real-world');
  const aq = L.steps.apply.questions;
  assert.equal(aq.indexOf(q), aq.findIndex((x) => x.id === 'a-quiz') + 1);
  assert.ok(aq.filter((x) => x.type !== 'open').length <= 5);
  assert.ok(words(q.prompt.vi) <= 35, 'prompt ' + words(q.prompt.vi) + ' words');
  assert.match(q.prompt.vi, /^Giả sử/); assert.match(q.prompt.en, /^Suppose/);
  const avg = (x) => (600 + 80 * x) / x;
  assert.equal(avg(30), 100);
  assert.equal(avg(20), 110);
  assert.equal(avg(10), 140);
  assert.equal(okOpt(q).text.en, '30 shirts');
  const svg = q.figure.svg;
  assert.ok(svg.includes('>600 + 80x<') && svg.includes('>100k<'));
  assert.doesNotMatch(svg, />[^<]*30[^<]*</, 'the answer is not drawn');
  bigFonts(svg);
});

test('multi-value verification (>= 5 valid values) for reductions, race ratio, and c-value zero', () => {
  for (const x of [-4, -2, 2, 5, 7]) {
    assert.ok(Math.abs((6 * x * x + 3 * x) / (9 * x) - (2 * x + 1) / 3) < 1e-9, 'a-reduce at x=' + x);
    assert.ok(Math.abs(((x * x - 1) / (x - 1)) - (x + 1)) < 1e-9, 'p-whatif at x=' + x);
  }
  for (const v of [12, 18, 24, 30, 36]) {
    assert.ok(Math.abs((36 / (1.5 * v)) / (36 / v) - 2 / 3) < 1e-9, 'a-race ratio at v=' + v);
  }
  assert.ok(Math.abs((-3 * -3 - 9) / (-3 - 3)) < 1e-9, 'c-value zero at x = −3');
  assert.equal(3 - 3, 0, 'c-value undefined at x = 3');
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
    if (!t.lang && (VN91.test(t.txt) || /\d,\d/.test(t.txt) || /[a-z]{2}/i.test(t.txt.replace(/(?<![a-z])(?:km\/h|km|cm|AD|BC|AC|BD|xy)\b/gi, '')))) add('neutral text needs vi/en "' + t.txt + '"');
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
    svg: () => { const s = findAll(host, (n) => n.tag === 'svg' || /^<svg/.test(n.html)); assert.equal(s.length, 1); return s[0].html || markup(s[0]); },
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

test('Rule 91: every figure of the lesson, in VI, EN and VI+EN mode', () => {
  const figs = allSvgs91(L), errs = [];
  assert.equal(figs.length, 28, 'every figure is measured');
  figs.forEach(([k, svg]) => errs.push(...checkSvgRule91(svg, k)));
  assert.deepEqual(errs, []);
  assert.equal(figs.reduce((n, f) => n + (f[1].match(/data-strike/g) || []).length, 0), 6, 'only the crossed-out blocks may lie on text');
  negatives91();
});

test('figures match their text and give no answer away', () => {
  const words91 = (f) => scan91(f.svg).texts.map((t) => t.txt).join(' | ') + ' | ' + f.alt.vi + ' | ' + ((f.caption && f.caption.vi) || '');
  // tích chéo: mũi tên A → D và dòng AD cùng màu, B → C và dòng BC cùng màu
  const eqSvg = L.steps.why.blocks[4].svg, arrows = [...eqSvg.matchAll(/<path d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^>]*? stroke="(#\w+)"/g)].map((m) => m.slice(1, 6));
  const fill = (re) => re.exec(eqSvg)[1];
  const blue = fill(/fill="(#\w+)"[^>]*>AD = x/), green = fill(/fill="(#\w+)"[^>]*>BC = x/);
  assert.notEqual(blue, green);
  const main = arrows.filter((a) => +a[2] - +a[0] > 80);
  assert.equal(main.length, 2, 'two cross arrows: ' + JSON.stringify(arrows));
  main.forEach((a) => assert.equal(a[4], +a[3] > +a[1] ? blue : green, 'down = A to D, up = B to C'));
  [['A', blue], ['D', blue], ['B', green], ['C', green]].forEach((p) => assert.equal(fill(new RegExp('fill="(#\\w+)"[^>]*>' + p[0] + '<')), p[1], p[0]));
  // hình mở đầu: mỗi vận tốc nằm ngay dưới quãng đường của chặng đó
  const at = {}; scan91(L.steps.hook.figure.svg).texts.forEach((t) => { at[t.txt] = t; });
  [['9 km', 'v − 5'], ['36 km', 'v km/h'], ['5 km', 'v + 10']].forEach((p) => { assert.equal(at[p[0]].x, at[p[1]].x); assert.ok(at[p[1]].y > at[p[0]].y); });
  assert.ok(at['không theo tỉ lệ'] && at['not to scale']);
  assert.doesNotMatch(words91(qOf('c-notfrac').figure), /\/0/);
  assert.doesNotMatch(words91(qOf('p-whatif').figure), /x = |= 0|x ≠|bằng 0|cứu/);
  assert.doesNotMatch(words91(qOf('p-connect').figure), /x [+−] 6/);
  assert.equal(scan91(qOf('p-connect').figure.svg).texts.filter((t) => t.txt === '?').length, 3);
  assert.doesNotMatch(words91(qOf('a-quiz').figure), /6x²y/);
});

test('frac-builder: each task is done by doing what its text says, once, and never on opening', () => {
  const tap = (w, tok, side) => {
    const g = new RegExp('data-tok="' + tok.replace(/[()+]/g, '\\$&') + '" data-side="' + (side || '\\w') + '"');
    assert.match(w.svg(), g, tok + ' is on the board');
    w.click(w.all((n) => /^<svg/.test(n.html))[0], { closest: () => ({ getAttribute: (k) => (k === 'data-tok' ? tok : null) }) });
  };
  const errs = [], measure = (w, k) => errs.push(...checkSvgRule91(w.svg(), k));
  const task = (id) => L.steps.explore.tasks.find((t) => t.id === id).text;
  const names = (t, n) => { const [vi, en] = [n.children[0].children[0].textContent, n.children[0].children[1].textContent]; assert.ok(t.vi.includes(vi) || t.vi.toLowerCase().includes(vi.toLowerCase()), vi + ' in "' + t.vi + '"'); assert.ok(t.en.toLowerCase().includes(en.toLowerCase()), en + ' in "' + t.en + '"'); };

  let w = mount('frac-builder');
  assert.deepEqual(w.done, []); measure(w, 'open');
  names(task('factor'), w.by('data-preset', 'fac'));
  tap(w, '(x+1)', 'B'); assert.deepEqual(w.done, [], 'cannot cross before factoring');
  assert.match(w.say('readout'), /Không phải hạng tử nào của tử cũng chia hết cho \(x \+ 1\)/);
  names(L.steps.explore.intro, w.by('data-role', 'factor'));
  w.click(w.by('data-role', 'factor')); measure(w, 'factored'); assert.deepEqual(w.done, []);
  tap(w, '(x+1)', 'T'); measure(w, 'crossed'); assert.deepEqual(w.done, ['factor']);
  assert.match(w.say('readout'), /Đã cắt nhân tử chung \(x \+ 1\)\. Còn 2 \/ 1/);
  assert.ok(w.svg().includes('ĐKXĐ ban đầu: x ≠ −1') && w.svg().includes('Original domain: x ≠ −1'), 'crossing keeps the domain of the original fraction');
  tap(w, '1', 'B'); assert.match(w.say('readout'), /không đổi/);
  w.click(w.by('data-role', 'reset')); w.click(w.by('data-role', 'factor')); tap(w, '(x+1)', 'B');
  assert.deepEqual(w.done, ['factor'], 'reported once');

  w = mount('frac-builder');
  names(task('terms'), w.by('data-preset', 'trap'));
  w.click(w.by('data-preset', 'trap')); measure(w, 'trap');
  tap(w, '2', 'T'); assert.deepEqual(w.done, [], 'the text says the x block');
  tap(w, 'x', 'T'); tap(w, 'x', 'B'); assert.deepEqual(w.done, ['terms']);

  w = mount('frac-builder');
  w.click(w.by('data-mode', 'val')); measure(w, 'value');
  names(task('value'), w.by('data-mode', 'val')); names(task('value'), w.by('data-preset', 'value')); names(task('value'), w.by('data-role', 'compute'));
  w.click(w.by('data-preset', 'value')); w.click(w.by('data-role', 'compute')); assert.deepEqual(w.done, [], 'x = 2 has a value');
  w.click(w.by('data-role', 'x-up')); assert.deepEqual(w.done, []); measure(w, 'value 3');
  w.click(w.by('data-role', 'compute')); w.click(w.by('data-role', 'compute')); assert.deepEqual(w.done, ['value']);
  for (let i = 0; i < 12; i++) { w.click(w.by('data-role', 'x-down')); measure(w, 'value down ' + i); }
  w.click(w.by('data-role', 'compute')); assert.doesNotMatch(w.say('readout'), /-\d/, 'minus signs, not hyphens');

  ['reduce', 'sq'].forEach((p) => {
    w = mount('frac-builder'); w.click(w.by('data-preset', p)); measure(w, p);
    assert.ok(w.svg().includes('ĐKXĐ ban đầu: x ≠ 1<'), p + ' domain');
    tap(w, '(x-1)', 'T'); measure(w, p + ' cut'); assert.doesNotMatch(w.say('readout'), /x-1|x2/);
    assert.deepEqual(w.done, []);
  });
  assert.deepEqual(errs, []);
  // mọi nút có chữ Anh, và chữ Anh không dùng "-" hay "^"
  Object.keys(M.PRESETS).forEach((k) => assert.doesNotMatch(M.PRESETS[k].label.en, /-|\^/));
  findAll(mount('frac-builder').host, (n) => n.tag === 'button').forEach((b) => assert.ok(b.children[0] && b.children[0].children.length === 2, 'two languages on "' + b.textContent + '"'));
});

test('domain: product bottoms are read factor by factor, in both languages', () => {
  const B = (v) => M.domain({ T: [{ s: 1, n: 1, v: [] }], B: [{ s: 1, n: 1, v }] })[0];
  assert.equal(B(['(x-1)', '(x2+x+1)']).cond, 'x ≠ 1');
  assert.equal(B(['(x-1)', '(x-1)']).cond, 'x ≠ 1');
  assert.equal(B(['x', '(x-2)']).cond, 'x ≠ 0 và x ≠ 2');
  assert.equal(B(['x', '(x-2)']).en, 'x ≠ 0 and x ≠ 2');
  Object.keys(M.PRESETS).forEach((k) => { const d = M.domain(M.PRESETS[k].fr)[0]; assert.doesNotMatch(d.cond + d.en, /NaN|undefined/); assert.doesNotMatch(d.en, /và|luôn|mẫu/); });
});

test('no expression of a question was worked out earlier (chain, figures, widget, explanations); no answer was printed before', () => {
  const widget = Object.keys(M.PRESETS).map((k) => { const f = M.fmtFrac(M.PRESETS[k].fr); return '(' + f.T + ')/(' + f.B + ')'; });
  const at = seenBefore(L.steps, widget), hits = [];
  const allQ = L.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(L.steps.practice.questions, L.steps.apply.questions);
  allQ.forEach((q) => {
    const txt = at[q.id].flatMap(mathIn).join(' ');
    mathIn(q.prompt.vi).forEach((e) => { if (txt.includes(e)) hits.push(q.id + ' prompt ' + e); });
    (q.options || []).filter((o) => o.correct).forEach((o) => mathIn(o.text.vi).forEach((e) => { if (txt.includes(e)) hits.push(q.id + ' answer ' + e); }));
  });
  // ba chỗ trùng đã soát: câu hỏi ngược cho sẵn giá trị 7; hai phân thức kia chỉ từng đứng làm ví dụ (lời đổi dấu, phương án của c-notfrac), chưa ai giải
  assert.deepEqual(hits, ['p-equal answer (x+1)/(x−1)', 'm8-fa-whatif-x-zero prompt (4x+2)/(x−1)', 'a-reduce answer (2x+1)/3']);
  assert.doesNotMatch(at['a-reduce'].join(' '), /6x² \+ 3x|3x\(2x \+ 1\)/);
  const before = (id) => at[id].join(' \n ');
  assert.doesNotMatch(before('p-dom'), /x ≠ 1 và x ≠ −1|1\/\(x² − 1\)/);
  assert.doesNotMatch(before('a-quiz'), /6x²y/);
  assert.doesNotMatch(before('p-connect'), /x² − 36|3x \+ 18|\(x \+ 6\)/);
});
