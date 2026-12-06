/* Câu sinh Toán 7, nhóm "số" (js/gen-toan7-so.js): r-sign, r-frac, pow-sign, pow-rules, pow-value, ot-order, ot-move, real-sqrt, real-round, real-sets.
 * Đáp số của mọi mẫu được tính lại ĐỘC LẬP từ chính đề tiếng Anh (không gọi lại make). Fake data only. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const SEEDS = 600;
const LESSONS = ['m7-rational', 'm7-powers', 'm7-order-transpose', 'm7-real'];
function setup() {
  const env = load({ lessons: LESSONS, now: '2027-01-10T09:00:00' });
  ['js/skill-map.js', 'js/gen.js', 'js/gen-toan7-so.js', 'js/today.js'].forEach(env.run);
  return { KL: env.KL, G: env.KL.gen, T: env.KL.today };
}

const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const IDS = ['t7-rsign-add', 't7-rsign-sub', 't7-rsign-mul', 't7-rsign-div', 't7-rfrac-add', 't7-rfrac-sub', 't7-rfrac-mul', 't7-rfrac-div',
  't7-powsign-int', 't7-powsign-minus', 't7-powsign-combo', 't7-powrules-mul', 't7-powrules-div', 't7-powrules-pow', 't7-powrules-mix',
  't7-powval-dec2', 't7-powval-dec3', 't7-powval-frac', 't7-otorder-1', 't7-otorder-2', 't7-otorder-3', 't7-otmove-add', 't7-otmove-mul', 't7-otmove-both',
  't7-sqrt-int', 't7-sqrt-dec', 't7-sqrt-sum', 't7-round-dec', 't7-round-int', 't7-round-div', 't7-abs-basic', 't7-abs-sum', 't7-abs-diff'];
const SKILL_OF = { 't7-rsign': 'r-sign', 't7-rfrac': 'r-frac', 't7-powsign': 'pow-sign', 't7-powrules': 'pow-rules', 't7-powval': 'pow-value', 't7-otorder': 'ot-order', 't7-otmove': 'ot-move', 't7-sqrt': 'real-sqrt', 't7-round': 'real-round', 't7-abs': 'real-sets' };

/* ---------- independent evaluation of an English prompt ---------- */
const plain = (s) => s.replace(/ /g, '').replace(/−/g, '-');
function exprOf(en) {   // "Compute X." | "What is the value of X?" | "What is X?" (+ optional "Write the answer as a decimal.")
  const s = en.replace(/ Write the answer as a decimal\.$/, '');
  const m = s.match(/^Compute (.+)\.$/) || s.match(/^What is the value of (.+)\?$/) || s.match(/^What is (.+)\?$/);
  assert.ok(m, 'frame: ' + en);
  return m[1];
}
function ev(expr) {   // numbers with a dot, "·" "×" "÷" operators, superscript powers, √ and |abs|
  let s = plain(expr).replace(/[×·]/g, '*').replace(/÷/g, '/');
  s = s.replace(new RegExp('[' + SUPD + ']+', 'g'), (m) => '**' + [...m].map((c) => SUPD.indexOf(c)).join(''));
  s = s.replace(/√([\d.]+)/g, 'Math.sqrt($1)').replace(/\|([^|]+)\|/g, 'Math.abs($1)');
  assert.match(s, /^[\d\s.+\-*/()Math.sqrtabs]+$/, s);
  return Function('"use strict"; return (' + s + ')')();
}
function linear(side) {   // "5x + 3" -> value as a function of x
  const s = plain(side).replace(/(\d)x/g, '$1*x');
  return (x) => Function('x', '"use strict"; return (' + s + ')')(x);
}
const decimalsOf = (s) => { const m = plain(s).match(/\.(\d+)$/); return m ? m[1].length : 0; };
function roundHalfUp(str, places) {   // string based, no floats: "3.14159", 2 -> "3.14"
  const [w, f = ''] = plain(str).split('.');
  const digits = (w + f.padEnd(places + 1, '0')).split('').map(Number), cut = w.length + places, next = digits[cut];
  const kept = BigInt(digits.slice(0, cut).join('')) + (next >= 5 ? 1n : 0n);
  let t = kept.toString().padStart(places + 1, '0');
  return Number(places ? t.slice(0, t.length - places) + '.' + t.slice(t.length - places) : t);
}
function divideRound(a, b, places) {   // BigInt long division, round half up: a/b to `places` decimals
  const A = BigInt(a), Bn = BigInt(b), P = 10n ** BigInt(places);
  const scaled = (A * P * 2n + Bn) / (2n * Bn);
  return Number(scaled) / Number(P);
}
const tenth = { 'tenth': 1, 'hundredth': 2, 'thousandth': 3 };

/** the answer computed from the English prompt alone */
function expected(id, en) {
  let m;
  switch (id) {
    case 't7-powsign-minus': { m = plain(exprOf(en)).match(new RegExp('^-(\\d+)([' + SUPD + ']+)$')); assert.ok(m, en); return -(Number(m[1]) ** Number([...m[2]].map((c) => SUPD.indexOf(c)).join(''))); }
    case 't7-powrules-mul': case 't7-powrules-div': case 't7-powrules-pow': case 't7-powrules-mix': {
      m = en.match(/^Find n such that (.+) = (.+)ⁿ\.$/); assert.ok(m, en);
      const big = (e) => Function('"use strict"; return (' + plain(e).replace(new RegExp('[' + SUPD + ']+', 'g'), (x) => '**' + [...x].map((c) => SUPD.indexOf(c)).join('') + '').replace(/(\d+)/g, '$1n').replace(/÷/g, '/').replace(/·/g, '*') + ')')();
      const lhs = big(m[1]), base = BigInt(plain(m[2]).replace(/[()]/g, ''));
      let k = 0, v = 1n; while (v !== lhs && k < 60) { v *= base; k++; }
      assert.equal(v, lhs, 'the left side is a power of the base: ' + en);
      return k;
    }
    case 't7-otmove-add': case 't7-otmove-mul': case 't7-otmove-both': {
      m = en.match(/^Find x if (.+) = (.+)\.$/); assert.ok(m, en);
      const f = linear(m[1]), g = linear(m[2]), h = (x) => f(x) - g(x);
      return -h(0) / (h(1) - h(0));
    }
    case 't7-round-dec': { m = en.match(/^Round ([\d.]+) to the nearest (tenth|hundredth|thousandth)\.$/); assert.ok(m, en); return roundHalfUp(m[1], tenth[m[2]]); }
    case 't7-round-int': {
      m = en.match(/^Round ([\d. ]+) to the nearest (whole number|ten|hundred)\.$/); assert.ok(m, en);
      const v = plain(m[1]), pl = { 'whole number': 0, 'ten': -1, 'hundred': -2 }[m[2]], unit = 10 ** -pl;
      const [w, f] = v.split('.'), X = BigInt(w) * 10n + BigInt(f || '0');   // tenths
      const U = BigInt(unit) * 10n;
      return Number((X + U / 2n) / U * U) / 10;
    }
    case 't7-round-div': {
      m = en.match(/^Work out (\d+) ÷ (\d+), then round the result to the nearest (tenth|hundredth|thousandth)\.$/); assert.ok(m, en);
      return divideRound(m[1], m[2], tenth[m[3]]);
    }
    default: return ev(exprOf(en));
  }
}
/* ---------- checks for issues found in review ---------- */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function checkExtra(id, q, where) {
  const en = q.prompt.en, codes = q.commonErrors.map((e) => e.code);
  if (/^t7-rfrac-/.test(id)) {   // every fraction in the question is in lowest terms
    const fr = [...en.matchAll(/(\d+)\/(\d+)/g)];
    assert.ok(fr.length === 2, where + ' two fractions');
    fr.forEach((m) => assert.equal(gcd(Number(m[1]), Number(m[2])), 1, where + ' fraction ' + m[0] + ' in lowest terms'));
  }
  if (id === 't7-rfrac-div') {   // the explanation keeps the sign of the divisor
    const neg = /÷ \(−/.test(en);
    assert.equal(/^Dividing by \(−/.test(q.explain.en), neg, where + ' divisor sign in the explanation: ' + q.explain.en);
  }
  if (id === 't7-rsign-mul') {
    const f = plain(exprOf(en)).replace(/[()]/g, '').split('×');
    f.forEach((x) => assert.ok(Math.abs(Number(x)) !== 1, where + ' no factor ±1'));
    const bothDec = f.every((x) => !Number.isInteger(Number(x)));
    assert.equal(codes.includes('point'), bothDec, where + ' "point" error only when both factors have a decimal digit');
  }
  if (id === 't7-otorder-1') assert.ok(!/· \(?−?1\)?(?![\d.])/.test(en), where + ' no "· 1"');
  if (id === 't7-sqrt-sum') assert.ok(!codes.includes('merge'), where + ' no "merge" error');
  if (id === 't7-powrules-div') {
    const m = en.match(/\)?([⁰¹²³⁴⁵⁶⁷⁸⁹]+) ÷ \(?−?\d+\)?([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/), num = (x) => Number([...x].map((c) => SUPD.indexOf(c)).join(''));
    assert.ok(m, where);
    assert.equal(codes.includes('divide-exp'), num(m[1]) % num(m[2]) === 0 && num(m[1]) / num(m[2]) !== q.answer, where + ' "divide-exp" only when the exponents divide');
  }
  if (/^t7-round-/.test(id)) {
    const wp = q.commonErrors.find((e) => e.code === 'wrong-place'), m = en.match(/^Round (.+?) to /);
    if (wp && id !== 't7-round-div') assert.ok(Math.abs(wp.value - Number(m[1].replace(/[^\d.]/g, ''))) > 1e-9, where + ' "wrong-place" is not the number itself');
    if (wp) assert.ok(!/sai hàng/.test(wp.feedback.vi) && /^Con làm tròn đến hàng/.test(wp.feedback.vi), where + ' wrong-place names the place: ' + wp.feedback.vi);
  }
  if (id === 't7-rsign-add') {   // "add-abs" carries the sign of the number with the larger absolute value
    const nums = plain(exprOf(en)).replace(/[()]/g, '').split('+').map(Number), big = Math.abs(nums[0]) > Math.abs(nums[1]) ? nums[0] : nums[1];
    const e = q.commonErrors.find((x) => x.code === 'add-abs');
    if (e) assert.equal(Math.sign(e.value), Math.sign(big), where + ' add-abs sign');
  }
}
const numbersIn = (s) => (plain(s).replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []);
const supsIn = (s) => (s.match(new RegExp('[' + SUPD + 'ⁿ]+', 'g')) || []);
const words = (s) => s.trim().split(/\s+/).length;
const VI = /[àáạảãăâđèéẹẻẽêìíịỉĩòóọỏõôơùúụủũưỳýỵỷỹ]/i;

test('every template: 600 seeds build, right maths (recomputed from the English prompt), tidy numbers, bilingual text', () => {
  const { KL, G, T } = setup();
  const all = G.templates().filter((t) => t.id.indexOf('t7-') === 0 && IDS.indexOf(t.id) >= 0);
  assert.equal(all.length, IDS.length, 'all templates of the group are defined');
  all.forEach((t) => {
    assert.ok(KL.lessons[t.lesson], t.id + ': lesson exists');
    assert.ok(!t.yccd, t.id + ': no yccd in the template (the conductor adds it)');
    assert.ok(t.level >= 1 && t.level <= 3, t.id + ' level');
    const sk = T.SKILLS.find((s) => s.id === t.skill);
    assert.ok(sk && sk.course === 'toan7' && sk.lesson === t.lesson, t.id + ': skill ' + t.skill + ' of toan7 in ' + t.lesson);
    assert.equal(t.skill, SKILL_OF[t.id.split('-').slice(0, 2).join('-')], t.id + ': skill by name');
    const prompts = new Set(), answers = new Set();
    let built = 0;
    for (let seed = 1; seed <= SEEDS; seed++) {
      const id = G.idOf(t.id, seed), q = G.question(t.lesson, id);
      if (!q) continue;
      built++;
      const where = id + ' "' + q.prompt.en + '"';
      assert.equal(q.type, 'numeric'); assert.equal(q.num, 'real'); assert.equal(q.gen, true);
      assert.ok(Number.isFinite(q.answer) && Math.abs(q.answer) < 100000, where + ' answer');
      assert.ok(Math.abs(q.answer * 1000 - Math.round(q.answer * 1000)) < 1e-6, where + ' at most 3 decimals: ' + q.answer);
      if (Number.isInteger(q.answer)) assert.equal(q.tolerance, 0); else assert.ok(q.tolerance > 0 && q.tolerance < 0.0005, where + ' tolerance');
      // 2. answer recomputed independently from the English prompt
      const want = expected(t.id, q.prompt.en);
      assert.ok(Math.abs(want - q.answer) < 1e-7, where + ': expected ' + want + ', got ' + q.answer);
      // 3. same numbers in vi and en; length; no Vietnamese in en
      assert.deepEqual(numbersIn(q.prompt.vi), numbersIn(q.prompt.en), where + ' same numbers');
      assert.deepEqual(supsIn(q.prompt.vi), supsIn(q.prompt.en), where + ' same exponents');
      assert.ok(words(q.prompt.vi) <= 35, where + ' prompt length');
      // 4. common errors
      assert.ok(q.commonErrors.length >= 1 && q.commonErrors.length <= 3, where + ' 1-3 errors, got ' + q.commonErrors.length);
      const vals = q.commonErrors.map((e) => e.value);
      vals.forEach((v, i) => { assert.ok(Number.isFinite(v), where + ' error finite'); assert.ok(Math.abs(v - q.answer) > 1e-9, where + ' error = answer'); vals.forEach((w, j) => { if (i !== j) assert.ok(Math.abs(v - w) > 1e-9, where + ' errors differ'); }); });
      q.commonErrors.forEach((e) => { assert.ok(e.code && e.feedback.vi.length > 10 && e.feedback.en.length > 10, where + ' error text'); assert.ok(!VI.test(e.feedback.en), where + ' en feedback has Vietnamese: ' + e.feedback.en); });
      ['prompt', 'wrongFeedback', 'explain'].forEach((k) => { assert.ok(q[k].vi && q[k].en && !VI.test(q[k].en), where + ' ' + k + ' en'); assert.ok(!/NaN|undefined|Infinity/.test(q[k].vi + q[k].en + JSON.stringify(q.commonErrors)), where + ' ' + k + ' text'); });
      // style: division is ÷ in English; a negative number after ×, ·, :, ÷ sits in brackets; no CAPITALS for emphasis
      const allText = [q.prompt, q.explain, q.wrongFeedback].concat(q.commonErrors.map((e) => e.feedback));
      assert.ok(!/ : /.test(q.prompt.en + q.explain.en), where + ' en uses ÷, not ":"');
      allText.forEach((x) => [x.vi, x.en].forEach((s) => {
        assert.ok(!/[×·÷] −|[\d)⁰¹²³⁴⁵⁶⁷⁸⁹] : −/.test(s), where + ' negative number after an operator needs brackets: ' + s);
        assert.ok(!/\p{Lu}{3,}/u.test(s.replace(/\*\*/g, '')), where + ' no capitals for emphasis: ' + s);
      }));
      checkExtra(t.id, q, where);
      // 5. explanation ends on the answer
      assert.ok(q.explain.vi.endsWith(G.dec(q.answer).vi + '.'), where + ' vi explanation ends: ' + q.explain.vi);
      assert.ok(q.explain.en.endsWith(G.dec(q.answer).en + '.'), where + ' en explanation ends: ' + q.explain.en);
      prompts.add(q.prompt.vi); answers.add(q.answer);
    }
    assert.ok(built >= SEEDS * 0.95, t.id + ' builds for ' + built + ' of ' + SEEDS + ' seeds');
    assert.ok(prompts.size >= 60 && answers.size >= 8, t.id + ' gives many different questions (' + prompts.size + ' prompts, ' + answers.size + ' answers)');
  });
});

test('each assigned skill has 2 to 4 templates with levels going up from 1', () => {
  const { G } = setup();
  Object.keys(SKILL_OF).forEach((k) => {
    const skill = SKILL_OF[k], list = G.templates(skill).filter((t) => IDS.indexOf(t.id) >= 0);
    assert.ok(list.length >= 2 && list.length <= 4, skill + ': ' + list.length + ' templates');
    const levels = list.map((t) => t.level);
    assert.equal(Math.min.apply(null, levels), 1, skill + ' starts at level 1');
    assert.deepEqual(levels.slice().sort(), levels, skill + ' levels in order of definition');
    assert.ok(Math.max.apply(null, levels) >= 2, skill + ' has a harder template');
  });
});

test('ids are the same question every time; forSkill hands out fresh questions of the skill', () => {
  const { G } = setup();
  const id = G.idOf('t7-powrules-mul', 42);
  assert.deepEqual(G.question('m7-powers', id), G.question('m7-powers', id));
  assert.equal(G.question('m7-real', id), null, 'a wrong lesson gives null');
  Object.keys(SKILL_OF).forEach((k) => {
    const skill = SKILL_OF[k], a = G.forSkill(skill, 6, null, 'child-a'), b = G.forSkill(skill, 6, null, 'child-b');
    assert.equal(a.length, 6, skill); assert.equal(new Set(a).size, 6);
    assert.deepEqual(new Set(a.map((x) => G.skillOf(x))), new Set([skill]));
    assert.notDeepEqual(a, b);
    G.forSkill(skill, 4, a.slice(0, 3), 'child-a').forEach((x) => assert.ok(!a.slice(0, 3).includes(x)));
  });
});

test('hand-checked examples (the wording the children will see)', () => {
  const { G } = setup();
  const by = (tplId, test) => { for (let s = 1; s <= SEEDS; s++) { const q = G.question(null, G.idOf(tplId, s)); if (q && test(q)) return q; } return null; };
  const sqrt004 = by('t7-sqrt-dec', (q) => q.prompt.vi.indexOf('0,04') >= 0 || q.prompt.vi.indexOf('0,25') >= 0);
  assert.ok(sqrt004, 'a square root of a decimal like 0,04 or 0,25 shows up');
  const pr = by('t7-powrules-mul', (q) => /^Find n such that 3⁵ · 3² = 3ⁿ\.$/.test(q.prompt.en));
  if (pr) { assert.equal(pr.answer, 7); assert.equal(pr.commonErrors[0].value, 10); }
  const neg = by('t7-powsign-int', (q) => /\(−2\)⁴/.test(q.prompt.en));
  if (neg) assert.equal(neg.answer, 16);
  const mv = by('t7-otmove-add', (q) => /x \+ 6 = −9/.test(q.prompt.en));
  if (mv) assert.equal(mv.answer, -15);
});
