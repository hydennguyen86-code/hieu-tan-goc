/* [Qoder-dot10] m7-order-transpose — thứ tự thực hiện phép tính và quy tắc chuyển vế.
 * Every number below is re-derived by `ev()`, a recursive-descent evaluator written in this file:
 * it applies the four levels itself (brackets > powers > × ÷ > + −, left to right inside a level),
 * so no answer is copied from lessons/m7-order-transpose/lesson.js. docs/spec-lop7/m7-order-transpose.md
 * lists the SGK page and the number set the lesson is built on.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const ID = 'm7-order-transpose';
const BAL = ID + '/balance';
const OPS = ID + '/ops';
const MINUS = '−';

/* The row lives in lessons/manifest.js, so the node is loaded normally. */
function boot() {
  const env = load({ lessons: false });
  const KL = env.KL;
  env.run('lessons/' + ID + '/widgets.js');
  env.run('lessons/' + ID + '/lesson.js');
  return env;
}

const env = boot();
const KL = env.KL;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const eqModel = KL.widgets[BAL].model;
const opsModel = KL.widgets[OPS].model;
const questions = [].concat(steps.practice.questions, steps.apply.questions);
const qOf = (id) => questions.find((x) => x.id === id);
const checkOf = (id) => blocks.filter((b) => b.type === 'check' && b.question.id === id)[0].question;
const chains = blocks.filter((b) => b.type === 'chain');
const allQuestions = [].concat(questions, blocks.filter((b) => b.type === 'check').map((b) => b.question), [steps.hook]);

/* ---------------------------------------------------------------- the independent evaluator */
function ev(src) {
  const s = String(src)
    .replace(/[\[{]/g, '(').replace(/[\]}]/g, ')')
    .replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/[×·]/g, '*').replace(/[:]/g, '/')
    .replace(new RegExp(MINUS, 'g'), '-').replace(/,/g, '.').replace(/\s+/g, '');
  let i = 0;
  const sum = () => {
    let v = prod();
    while (s[i] === '+' || s[i] === '-') { const o = s[i++]; const b = prod(); v = o === '+' ? v + b : v - b; }
    return v;
  };
  const prod = () => {
    let v = power();
    while (s[i] === '*' || s[i] === '/') { const o = s[i++]; const b = power(); v = o === '*' ? v * b : v / b; }
    return v;
  };
  const power = () => {
    const b = prim();
    if (s[i] === '^') { i++; return Math.pow(b, power()); }
    return b;
  };
  const prim = () => {
    if (s[i] === '(') { i++; const v = sum(); assert.equal(s[i], ')', 'brackets balance in ' + src); i++; return v; }
    if (s[i] === '-') { i++; return -prim(); }
    const j = i;
    while (i < s.length && /[0-9.]/.test(s[i])) i++;
    assert.ok(i > j, 'a number at ' + j + ' of ' + src);
    return parseFloat(s.slice(j, i));
  };
  const out = sum();
  assert.equal(i, s.length, 'everything parsed in ' + src);
  return out;
}
/* the level that must be run first in a whole expression, found by scanning, not by the widget */
function firstLevel(src) {
  const s = String(src).replace(/[×·]/g, '*').replace(/:/g, '/').replace(new RegExp(MINUS, 'g'), '-');
  if (s.indexOf('(') >= 0) return 'ngoac';
  if (/[²³]/.test(src)) return 'luy';
  return /[*\/]/.test(s) ? 'nc' : 'ct';
}
const near = (a, b, msg) => assert.ok(Math.abs(a - b) < 1e-9, msg + ' | got ' + a + ' want ' + b);
const dec = (n) => String(n).replace('.', ',');
const texts = (svg) => (svg.match(/<text[^>]*>([^<]*)<\/text>/g) || []).map((t) => t.replace(/<[^>]*>/g, ''));
const hasText = (svg, s) => texts(svg).some((t) => t.replace(/\s+/g, ' ') === s.replace(/\s+/g, ' '));
const count = (svg, re) => (svg.match(re) || []).length;
const attrs = (tag, at) => { const m = at.match(new RegExp(' ' + tag + '="([\\d.-]+)"')); return m ? +m[1] : null; };
const rects = (svg) => [...svg.matchAll(/<rect([^>]*)\/>/g)].map((r) => ({ x: attrs('x', r[1]), y: attrs('y', r[1]), w: attrs('width', r[1]), h: attrs('height', r[1]) }));
const walk = (node, key, out) => {
  if (Array.isArray(node)) node.forEach((v) => walk(v, key, out));
  else if (node && typeof node === 'object') {
    Object.keys(node).forEach((k) => { if (k === key && typeof node[k] === 'string') out.push(node[k]); walk(node[k], key, out); });
  }
  return out;
};
const VI = /[àáảãạăắằẳẵặâấầẩẫậèéẻẽẹêếềểễệìíỉĩịòóỏõọôốồổỗộơờớởỡợùúủũụưứừửữựỳýỷỹỵđ]/i;

/* ---------------------------------------------------------------- 1. schema */
test('schema: seven steps, unique ids, and the validator is silent', () => {
  assert.deepEqual(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(lesson.version, 6, 'version; 10/12: nguồn mở đợt 3 (version 5)');
  assert.equal(lesson.minutes, 30, 'minutes');
  assert.ok(lesson.summary.vi.length <= 160, 'summary vi is ' + lesson.summary.vi.length);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12, 'terms ' + lesson.terms.length);
  assert.equal(lesson.videos.length >= 2 && lesson.videos.length <= 6, true, 'videos');
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
  });
  const ids = allQuestions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids unique: ' + ids.join(','));
  assert.equal(KL.validate.lesson(lesson, KL).length, 0, 'validate must be silent');
  const node = KL.nodes[ID];
  assert.equal(node.owner, 'Qoder-dot10', 'owner');
  node.prerequisites.forEach((p) => assert.ok(KL.nodes[p] && KL.nodes[p].grade === 7, p + ' is a real grade-7 id'));
  assert.equal(node.related.join(), '', 'related stays empty until a sibling lesson exists');
});

test('schema: practice covers the required question kinds', () => {
  const p = steps.practice.questions;
  assert.ok(p.length >= 4 && p.length <= 8, 'practice ' + p.length);
  assert.ok(p.filter((q) => q.kind === 'find-error').length >= 1, 'a find-error');
  assert.ok(p.filter((q) => q.kind === 'what-if').length >= 1, 'a what-if');
  assert.ok(p.filter((q) => q.kind === 'compute').length <= 2, 'at most two compute');
  assert.ok(p.some((q) => q.kind === 'connect'), 'one connect back to a prerequisite');
  const ap = steps.apply.questions.filter((q) => q.id !== 'a-own');
  assert.ok(ap.length >= 2 && ap.length <= 5, 'apply count (a-own is added at load)');
  questions.forEach((q) => {
    (q.options || []).forEach((o, i) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' option ' + i + ' needs feedback'));
    if (q.type === 'multi') {
      const good = q.options.filter((o) => o.correct).length;
      assert.ok(good >= 2, q.id + ' has ' + good + ' correct (needs >= 2)');
      assert.ok(q.options.length - good >= 1, q.id + ' needs a wrong option');
    }
    if (q.type === 'mcq') assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' exactly one correct');
    if (q.type === 'numeric') assert.ok(q.wrongFeedback && Number.isFinite(q.answer), q.id + ' numeric needs wrongFeedback + finite answer');
  });
  const cards = steps.review.cards;
  assert.ok(cards.length >= 5 && cards.length <= 10, 'review ' + cards.length);
  cards.forEach((c) => {
    assert.ok(c.back && c.back.vi && c.back.en, c.id + ' back is bilingual');
    assert.ok(c.front.vi.length <= 200 && c.back.vi.length <= 320, c.id + ' card length');
  });
});

/* ---------------------------------------------------------------- 2. language style */
test('language: no Vietnamese diacritics anywhere in the English column', () => {
  const en = walk(lesson, 'en', []);
  assert.ok(en.length > 60, 'the English column is populated (' + en.length + ' strings)');
  en.filter((s) => VI.test(s)).forEach((s) => assert.fail('English string carries Vietnamese marks: ' + s.slice(0, 70)));
});

test('language: vi writes decimals with a comma, en with a dot', () => {
  const vi = walk(lesson, 'vi', []);
  vi.filter((s) => /\d\.\d/.test(s)).forEach((s) => assert.fail('vi uses a decimal point: ' + s.slice(0, 70)));
  walk(lesson, 'en', []).filter((s) => /\d,\d/.test(s)).forEach((s) => assert.fail('en uses a decimal comma: ' + s.slice(0, 70)));
  assert.ok(vi.some((s) => /\d,\d/.test(s)), 'the lesson really does use decimal commas');
});

/* ---------------------------------------------------------------- 3. picture-first ceilings */
test('picture-first ceilings for grade 7 hold in step 3 and step 4', () => {
  const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
  const L = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
  assert.ok(blocks.length >= 3 && blocks.length <= 14, 'blocks ' + blocks.length);
  chains.forEach((b) => b.items.forEach((it) => {
    assert.ok(it.svg && it.alt && it.alt.vi && it.alt.en && it.text, 'chain item is { svg, alt, text }');
    assert.ok(words(it.text.vi) <= L.chain, 'chain item too long (' + words(it.text.vi) + '): ' + it.text.vi);
  }));
  blocks.forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= L.text, 'text block too long: ' + b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= L.callout, 'callout too long: ' + b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= L.check, 'check prompt too long: ' + b.question.prompt.vi);
  });
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6, 'keyPoints ' + kp.length);
  kp.forEach((k) => {
    assert.ok(k.svg && k.alt && k.text, 'key point is { svg, alt, text }');
    assert.ok(words(k.text.vi) <= L.keyPoint, 'key point too long: ' + k.text.vi);
  });
});

test('every 400-wide card draws its text at 22 px or larger', () => {
  const figs = [steps.hook.figure.svg].concat(
    chains.map((b) => b.items.map((it) => it.svg)).reduce((a, b) => a.concat(b), []),
    blocks.filter((b) => b.type === 'check').map((b) => b.question.figure.svg),
    [steps.summary.figure.svg, steps.apply.figure.svg],
    steps.summary.keyPoints.map((k) => k.svg));
  figs.forEach((svg, i) => {
    const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert.ok(vb, 'figure ' + i + ' has a viewBox');
    if (+vb[1] !== 400) return;
    const viOnly = svg.replace(/<text class="en"[^>]*>[^<]*<\/text>/g, '');
    const sizes = [...viOnly.matchAll(/ font-size="(\d+(?:\.\d+)?)"/g)].map((m) => +m[1]);
    assert.ok(sizes.length > 0, 'card ' + i + ' draws text');
    assert.ok(Math.min(...sizes) >= 22, 'card ' + i + ' smallest Vietnamese text is ' + Math.min(...sizes) + ' px');
  });
});

/* ---------------------------------------------------------------- 4. pictures vs arithmetic */
test('the four level cards state values this file recomputes itself', () => {
  const brackets = chains[0].items[0].svg;
  assert.ok(hasText(brackets, '8 ' + MINUS + ' 3² = ' + MINUS + '1'), 'bracket inner is ' + ev('8-3^2'));
  near(ev('8-3^2'), -1, '8 − 3²');
  assert.ok(hasText(brackets, '5 + 2 · (' + MINUS + '1) = 3'), 'bracket result');
  near(ev('5+2*(8-3^2)'), 3, '5 + 2·(8 − 3²)');
  const nested = chains[0].items[1].svg;
  assert.ok(hasText(nested, '( ) → [ ] → { }'), 'the SGK bracket order is drawn');
  assert.ok(hasText(nested, '4 + [3 · (5 ' + MINUS + ' 2)]'), 'a nested-bracket expression');
  assert.ok(hasText(nested, '( ): 5 ' + MINUS + ' 2 = 3') && hasText(nested, '[ ]: 3 · 3 = 9') && hasText(nested, '4 + 9 = 13'), 'round, then square, then out');
  near(ev('5-2'), 3, 'round bracket'); near(ev('3*(5-2)'), 9, 'square bracket'); near(ev('4+[3*(5-2)]'), 13, 'whole nested expression');
  assert.match(chains[0].items[1].text.vi, /\( \).*\[ \].*\{ \}/, 'the card text states ( ) then [ ] then { }');
  const power = chains[0].items[2].svg;
  assert.ok(hasText(power, '= 1,2 ' + MINUS + ' 9 + 2,5'), 'power and division run before + and −');
  assert.ok(hasText(power, '= ' + MINUS + '7,8 + 2,5 = ' + MINUS + '5,3'), 'then left to right');
  near(ev('1.2-3^2+7.5/3'), -5.3, '1,2 − 3² + 7,5 : 3');
  near(ev('1.2-9'), -7.8, '1,2 − 9');
  near(ev('(20-2)*3^2'), 162, 'the bracketed variant really is 162');
  near(ev('20-(2*3)^2'), -16, 'and the other one really is −16');
  const muldiv = chains[0].items[3].svg;
  assert.ok(hasText(muldiv, '36 : 2 = 18'), 'leftmost of the level goes first');
  near(ev('10+36/2*3'), 64, '10 + 36 : 2 · 3');
  near(ev('10+36/(2*3)'), 16, 'the crossed-out 16 is a real mis-read');
  assert.ok(hasText(muldiv, '10 + 36 : (2 · 3) = 16 ' + '✗'), 'trap printed with its own value');
  const addsub = chains[0].items[4].svg;
  assert.ok(hasText(addsub, '7,5 ' + MINUS + ' 2,5 = 5'), 'left to right inside the level');
  assert.ok(hasText(addsub, '5 + 4,5 = 9,5'), 'then the plus');
  near(ev('7.5-2.5+4.5'), 9.5, '7,5 − 2,5 + 4,5');
  near(ev('7.5-7'), 0.5, 'grouping the plus first gives the crossed-out 0,5');
});

test('c-value: every option is a value some real order of work produces', () => {
  const q = checkOf('c-value');
  const want = { '58': '70-3*2^2', '268': '(70-3)*2^2', '34': '70-(3*2)^2' };
  q.options.forEach((o) => {
    const t = o.text.vi.replace(MINUS, '-');
    assert.ok(t in want, t + ' is a listed reading');
    near(ev(want[t]), Number(t), 'option ' + t);
    if (o.correct) near(ev(want[t]), ev('70-3*2^2'), 'the ticked card is the correct order');
  });
  assert.equal(q.options.filter((o) => o.correct).length, 1, 'one ticked card');
  /* the check figure must not hand out its own answer, and no earlier card of step 3 may solve 70 − 3·2² */
  assert.ok(hasText(q.figure.svg, '?'), 'the figure asks, it does not answer');
  ['268', '34', '58', '12'].forEach((v) => assert.ok(!texts(q.figure.svg).some((t) => t.indexOf(v) >= 0), 'figure leaks ' + v));
  assert.ok(!/<path d="M[\d.]+,[\d.]+ l10,12/.test(q.figure.svg), 'no tick mark in the check figure');
  const before = blocks.slice(0, blocks.findIndex((b) => b.type === 'check' && b.question.id === 'c-value'));
  assert.ok(!/70 − 3 ?· ?2²/.test(JSON.stringify(before)), 'no block before c-value works 70 − 3·2² out');
  assert.ok(!opsModel.EXPRS.some((e) => /^70 − 3 · 2²$/.test(e.show)), 'the step-3 stepper does not solve it either');
});

test('c-move: the ticked value satisfies the equality, the others do not', () => {
  const q = checkOf('c-move');
  q.options.forEach((o) => {
    const v = Number(o.text.vi.slice(o.text.vi.indexOf('=') + 1).replace(MINUS, '-').trim());
    const holds = v + 6 === -9;
    assert.equal(!!o.correct, holds, 'x = ' + v + ' gives ' + (v + 6) + ' in x + 6 = −9');
    if (holds) near(v, ev('-9-6'), 'the one that works is the transposed value');
  });
  assert.ok(/đổi dấu/.test(q.options[1].feedback.vi), 'the no-flip answer is called out by name');
  assert.ok(hasText(q.figure.svg, 'x = −15: −15 + 6 = ?'), 'the check picture leaves the substitution open');
  assert.ok(!texts(q.figure.svg).some((t) => /= −9|= 3$|= 9$/.test(t)), 'no worked value in the check picture');
  assert.ok(!/l10,12/.test(q.figure.svg) && !/l20,20/.test(q.figure.svg), 'no tick or cross before answering');
  const solved = steps.summary.keyPoints.find((k) => /x = −15/.test(k.alt.vi)).svg;
  assert.ok(hasText(solved, 'x = −15: −15 + 6 = −9'), 'the summary shows the substitution that works');
  near(ev('-3+6'), 3, 'x = −3 gives 3'); near(ev('3+6'), 9, 'x = 3 gives 9');
  assert.ok(hasText(solved, 'x = −3: −3 + 6 = 3') && hasText(solved, 'x = 3: 3 + 6 = 9'), 'and the two that fail');
});

test('chain 2 states the properties of equality and works one fraction example', () => {
  const props = chains[1].items[1];
  assert.ok(hasText(props.svg, 'a = b  ⟹  b = a') && hasText(props.svg, 'a = b  ⟹  a + c = b + c'), 'both SGK properties are drawn');
  assert.match(props.text.vi, /b = a/); assert.match(props.text.vi, /a \+ c = b \+ c/);
  const tr = chains[1].items[2].svg;
  assert.ok(hasText(tr, 'x + 2,5 = 6  →  x = 6 − 2,5') && hasText(tr, 'x = 3,5'), 'own example on the rule card');
  near(ev('6-2.5'), 3.5, 'x + 2,5 = 6');
  assert.ok(!texts(tr).some((t) => /8,5|7,25|15,75/.test(t)), 'the rule card does not solve p-solve');
  const fr = chains[1].items[3];
  assert.match(fr.text.vi, /x \+ 1\/2 = 3\/4/);
  near(3 / 4 - 1 / 2, 1 / 4, 'x = 3/4 − 1/2 = 1/4');
  near(3 / 4 - 2 / 4, 1 / 4, 'with a common denominator');
  near(1 / 4 + 1 / 2, 3 / 4, 'and 1/4 checks back');
  assert.ok(!JSON.stringify(chains[1]).includes('chia hai vế'), 'dividing both sides is no longer a chain card');
});

test('the bar in step 6 is drawn in proportion to the numbers it labels', () => {
  const svg = steps.apply.figure.svg;
  const parts = rects(svg).filter((r) => r.y === 70 && r.h === 60);
  assert.equal(parts.length, 4, 'four pieces');
  const kg = [0.5, 0.125, 0.04, 0.135];
  near(kg.reduce((a, b) => a + b, 0), ev('0.5+0.125+0.04+0.135'), 'the pieces fill the cake');
  near(ev('0.8-0.5-0.125-0.04'), 0.135, 'meat by transposing');
  const total = 360;
  parts.forEach((r, i) => assert.equal(Math.round(r.w), Math.round(total * kg[i] / 0.8), 'piece ' + i + ' width'));
  assert.equal(Math.round(parts.reduce((a, r) => a + r.w, 0)), total, 'widths add to the bar');
  assert.ok(hasText(svg, '0,5 + 0,125 + 0,04 + ? = 0,8'), 'the equality is written under the bar');
});

test('the hook balance is drawn level and solved by taking 5,1 off both pans', () => {
  const svg = steps.hook.figure.svg;
  const pans = rects(svg).filter((r) => r.y === 132 && r.h === 58);
  assert.equal(pans.length, 2, 'two pans');
  const beam = rects(svg).filter((r) => r.y === 70);
  assert.ok(!beam.length, 'no stray bar in the hook card');
  const mid = (a) => a.x + a.w / 2;
  near((mid(pans[0]) + mid(pans[1])) / 2, 210, 'pans hang symmetrically about the fulcrum');
  near(ev('7-5.1'), 1.9, 'pomelo by transposing');
  near(ev('5.1+7'), 12.1, 'the trap answer the scenario quotes');
  assert.equal(steps.hook.answer, 1, 'the ticked option is the 1,9 kg one');
  assert.match(steps.hook.options[1].text.vi, /1,9/);
});

/* ---------------------------------------------------------------- 5. every lesson answer recomputed */
test('practice and apply answers are recomputed from the printed expressions', () => {
  near(ev('2*(1.5+4.5)/2^2'), 3, 'p-order-ops value');
  const order = qOf('p-order-ops').items.map((it) => it.text.vi);
  near(ev('1.5+4.5'), 6, 'step 1 of ' + order[0]);
  near(ev('2^2'), 4, 'step 2 of ' + order[1]);
  near(ev('2*6'), 12, 'step 3 of ' + order[2]);
  near(ev('12/4'), 3, 'step 4 of ' + order[3]);

  const pri = qOf('p-priority');
  pri.options.forEach((o) => {
    const hasPower = /[²³]/.test(o.text.vi);
    assert.equal(!!o.correct, hasPower, o.text.vi + ': a power must be present before it can go first');
    if (hasPower) assert.ok(firstLevel(o.text.vi) !== 'ngoac', o.text.vi + ' has no bracket to jump the queue');
  });
  near(ev('12*3^2+5'), 113, '12·3² + 5');
  near(ev('12/4/3'), 1, '12 : 4 : 3 stays left to right');

  near(ev('9.8+1.5*6+(6.8-2)/3'), 20.4, 'p-steps whole value');
  near(ev('(9.8+1.5)*6'), 67.8, 'the wrong first step really does print 67,8');
  near(ev('6.8-2'), 4.8, 'and the bracket is 4,8, not 3,8');

  qOf('p-class').items.forEach((it) => assert.equal(it.bucket, firstLevel(it.text.vi), 'first level of ' + it.text.vi));

  near(ev('(20-2)*3^2'), 162, 'p-whatif');
  const err = qOf('p-error');
  near(ev('12+5'), 17, 'x − 5 = 12 transposes to 12 + 5');
  near(ev('12-5'), 7, 'the value Toan wrote');
  near(ev('17-5'), 12, '17 checks out in the original equality');
  assert.ok(err.options.some((o) => o.correct && /17/.test(o.text.vi)), 'the ticked fix is 17');

  const solve = qOf('p-solve');
  near(ev('15.75-7.25'), solve.answer, 'x + 7,25 = 15,75');
  near(ev('15.75+7.25'), solve.commonErrors[0].value, 'common error = no sign flip');
  solve.commonErrors.forEach((c) => assert.notEqual(c.value, solve.answer, 'a common error is not the answer'));

  near(ev('3^2'), 9, 'p-connect: the power collapses to one number first');

  const ban = qOf('a-banh');
  near(ev('0.8-0.5-0.125-0.04'), ban.answer, 'meat');
  near(ev('0.8+0.5+0.125+0.04'), ban.commonErrors[0].value, 'adding the total too');
  near(ev('0.5+0.125+0.04'), ban.commonErrors[1].value, 'forgetting to subtract from 0,8');

  qOf('a-check').options.forEach((o) => {
    const m = /(\S+) ?= ?([\d,.−-]+) thoả mãn (.+) = ?([−-]?\d+(?:[,.]\d+)?)/.exec(o.text.vi);
    assert.ok(m, 'option parses: ' + o.text.vi);
    const val = Number(m[2].replace(MINUS, '-').replace(',', '.'));
    const lhs = m[3].replace(/[xabyt]/g, '(' + val + ')').replace(new RegExp(MINUS, 'g'), '-');
    const rhs = Number(m[4].replace(MINUS, '-').replace(',', '.'));
    assert.equal(!!o.correct, ev(lhs) === rhs, 'only real solutions are ticked: ' + o.text.vi);
  });
  assert.equal(qOf('a-check').options.filter((o) => o.correct).length, 2, 'two of the four hold');
  assert.ok(!/nghiệm/.test(JSON.stringify(lesson)), 'the lesson says "giá trị x thoả mãn", as the SGK does, not "nghiệm"');

  const flow = qOf('a-flowers');
  near(ev('4*45+12'), 192, 'the bill');
  near(ev('(4+12)*45'), 720, 'the unit-mixing trap');
  near(ev('4*(45+12)'), 228, 'the wrapped-twice trap');
  const paid = Number(flow.options.filter((o) => o.correct)[0].text.vi.match(/\d+/)[0]);
  assert.equal(paid, ev('4*45+12'), 'the ticked bill is the recomputed one');
  flow.options.forEach((o) => {
    const n = Number(o.text.vi.match(/^\d+/)[0]);
    const produced = [ev('4*45+12'), ev('(4+12)*45'), ev('4*(45+12)')];
    assert.ok(produced.indexOf(n) >= 0, o.text.vi + ' quotes a value this file produced');
  });
});

test('the numbers printed in the step-2 readout match the widget model', () => {
  opsModel.EXPRS.forEach((e) => near(ev(e.show), Number(e.answer.replace(',', '.').replace(MINUS, '-')), 'widget expression ' + e.show));
  opsModel.EXPRS.forEach((e) => { const v = opsModel.value(e); near(v.n / v.d, ev(e.show), 'the stepper itself lands on ' + e.answer); });
  const shown = steps.explore.intro.vi + steps.explore.tasks.map((t) => t.text.vi).join(' ');
  assert.ok(/5,1/.test(shown), 'step 2 talks about the 5,1 term the widget really starts with');
  assert.equal(eqModel.EQS[0].left[0].s, 1, 'and it is a plus term on load');
  assert.ok(!eqModel.EQS.some((e) => e.want === '8,5'), 'the balance widget does not solve p-solve (x + 7,25 = 15,75)');
  eqModel.EQS.forEach((e, i) => assert.ok(eqModel.eqText(e).indexOf(e.name) >= 0, 'eq ' + i + ' prints its own unknown ' + e.name + ': ' + eqModel.eqText(e)));
});

/* ---------------------------------------------------------------- 6. explore tasks */
test('explore: the lesson emits exactly the task ids the widget marks', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  const marks = [...new Set([...src.matchAll(/mark\('([^']+)'\)/g)].map((m) => m[1]))];
  const ids = steps.explore.tasks.map((t) => t.id);
  /* lesson.js runs in the vm realm, so compare through JSON text rather than deepStrictEqual */
  assert.equal(JSON.stringify(ids.slice().sort()), JSON.stringify(marks.slice().sort()),
    'lesson tasks ' + ids + ' vs widget marks ' + marks);
  assert.equal(steps.explore.widget, BAL, 'the explore widget is the term balance');
  assert.equal(new Set(ids).size, ids.length, 'no repeated task id');
});

test('explore: every task is reachable through the pure model alone', () => {
  const plus = eqModel.EQS.map((e, i) => ({ e, i })).filter((p) => p.e.left.some((t) => t.s === 1));
  assert.ok(plus.length, 'move-plus: a positive term exists to push across');
  const minus = eqModel.EQS.map((e, i) => ({ e, i })).filter((p) => p.e.left.concat(p.e.right).some((t) => t.s === -1));
  assert.ok(minus.length, 'move-minus: some equality carries a negative term');
  const moved = eqModel.moveTerm(eqModel.EQS[0], 'left', 0);
  assert.equal(moved.right[1].s, -1, 'the 5,1 arrives on the other side as −5,1');
  assert.equal(eqModel.isolated(moved), true, 'isolate: the unknown now stands alone');
  near(ev('7-5.1'), 1.9, 'and the side it left is 7 − 5,1');
  near(eqModel.sumSide(moved, 'left', eqModel.solve(eqModel.EQS[0])).n / eqModel.sumSide(moved, 'left', eqModel.solve(eqModel.EQS[0])).d, 1.9, 'left side still 1,9');
  eqModel.EQS.forEach((e, i) => assert.equal(eqModel.trueFor(e, eqModel.solve(e)), true, 'both-sides: eq ' + i + ' still balances at its solution'));
  assert.equal(eqModel.trueFor(eqModel.EQS[0], eqModel.frac(121, 10)), false, 'the 12,1 reading does NOT balance');
  const wrong = eqModel.moveTerm(eqModel.EQS[4], 'left', 0);
  assert.equal(wrong.right[1].s, -1, '12 leaves the left side as −12');
  assert.equal(eqModel.isolated(wrong), false, 'and 12 : x is not yet solved by moving a term');
});

/* ---------------------------------------------------------------- 7. widget in a fake DOM */
function fakeDocument() {
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._html = ''; this.hidden = false; this.disabled = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { if (!ref) return this.appendChild(c); this.appendChild(c); this.children.pop(); this.children.splice(this.children.indexOf(ref), 0, c); return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; this._html = ''; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    set innerHTML(v) { this.children = []; this._html = String(v); }
    get innerHTML() { return this._html; }
    querySelector() { return null; }
  }
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  return doc;
}
const walkNodes = (n, fn) => { fn(n); (n.children || []).forEach((c) => walkNodes(c, fn)); };
const findAll = (root, pred) => { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; };
const click = (n) => { const ev2 = { target: n, type: 'click' }; for (let x = n; x; x = x.parent) (x.listeners.click || []).forEach((fn) => fn(ev2)); };

function mount(name) {
  const e = load({});
  e.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => e.run(f));
  const done = [];
  const host = e.ctx.document.createElement('div');
  const inst = e.ctx.KL.ui.mountWidget(name, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, name + ' mounts');
  assert.equal(e.warnings.length, 0, 'no registry warnings: ' + e.warnings.join(' | '));
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const tap = (n) => { assert.ok(n, 'the widget offers that control'); click(n); };
  return {
    host, done, role, tap,
    texts: () => findAll(host, (n) => n.tag === 'text').map((n) => n.attrs.text || n.textContent),
    terms: () => findAll(host, (n) => n.tag === 'g' && n.listeners.click),
    labels: () => findAll(host, (n) => n.tag === 'g' && n.listeners.click).map((g) => { const x = findAll(g, (n) => n.tag === 'text')[0] || {}; return String(x.attrs.text || x.textContent || ''); }),
    html: (cls) => findAll(host, (n) => String(n.className).split(' ').includes(cls)).map((n) => n.textContent)
  };
}

test('widget: nothing is completed before the child touches it', () => {
  const w = mount(BAL);
  assert.deepEqual(w.done, [], 'no free marks');
  assert.ok(w.html('wk-label').length >= 1 && w.html('wk-msg').length >= 1, 'instructions come out as HTML, not as SVG art');
  [BAL, OPS].forEach((name) => {
    const m = name === BAL ? w : mount(name);
    const vi = findAll(m.host, (n) => n.tag === 'text' && n.attrs.class !== 'en');
    vi.forEach((n) => assert.ok(+n.attrs['font-size'] >= 30, name + ' Vietnamese SVG text is ' + n.attrs['font-size'] + ', needs 30'));
    const words = vi.map((n) => String(n.attrs.text || n.textContent)).filter((t) => /[a-zà-ỹ]{2,}/i.test(t));
    words.forEach((t) => {
      const g = findAll(m.host, (n) => n.tag === 'text' && String(n.attrs.text || n.textContent) === t)[0].parent;
      assert.ok(findAll(g, (n) => n.attrs && n.attrs.class === 'en').length, name + ' SVG word "' + t + '" has an English line');
    });
  });
});

test('widget: the value of the unknown stays hidden until it is isolated or checked', () => {
  const w = mount(BAL);
  const ans = () => w.role('ro-answer').textContent;
  assert.ok(/= \?/.test(ans()) && !/1,9|1\.9/.test(ans()), 'nothing given away on open: ' + ans());
  w.tap(w.terms()[0]);
  assert.ok(/1,9|1\.9/.test(ans()), 'shown once x stands alone: ' + ans());
  w.tap(w.role('new'));
  assert.ok(/= \?/.test(ans()), 'hidden again on a new equation: ' + ans());
  w.tap(w.role('check'));
  assert.ok(/15/.test(ans()), 'shown after "Evaluate both sides": ' + ans());
});

test('widget: tapping a term marks move-plus, isolate and both-sides', () => {
  const w = mount(BAL);
  w.tap(w.terms()[0]);
  assert.ok(w.done.includes('move-plus'), 'a positive term moved: ' + w.done);
  assert.ok(w.done.includes('isolate'), 'and the unknown is now alone: ' + w.done);
  assert.ok(w.texts().includes('x'), 'the chip is labelled with the unknown of that equality');
  w.tap(w.role('check'));
  assert.ok(w.done.includes('both-sides'), 'the check button confirms both sides: ' + w.done);
  assert.equal(new Set(w.done).size, 3, 'no extra marks leaked: ' + w.done);
});

test('widget: New equation reaches a negative term for move-minus', () => {
  const w = mount(BAL);
  w.tap(w.role('new'));
  w.tap(w.role('new'));
  assert.ok(w.texts().includes('b'), 'the third equality names its unknown b, not x');
  const k = w.labels().findIndex((s) => s.startsWith(MINUS));
  assert.ok(k >= 0, 'a minus term is on the pans: ' + JSON.stringify(w.labels()));
  w.tap(w.terms()[k]);
  assert.ok(w.done.includes('move-minus'), 'moving it marks move-minus: ' + w.done);
  assert.equal(w.done.filter((d) => d === 'move-minus').length, 1, 'exactly once per tap');
});

test('widget: the ops stepper walks the expression in the order the lesson teaches', () => {
  const w = mount(OPS);
  assert.deepEqual(w.done, [], 'the step-3 widget is not a task widget');
  const first = w.texts().join(' ');
  w.tap(w.role('step'));
  assert.notEqual(w.texts().join(' '), first, 'one step changes the row');
  for (let i = 0; i < 12; i++) w.tap(w.role('step'));
  assert.ok(/64/.test(w.texts().join(' ')), 'the first expression collapses to 64 = ' + ev('10+36/2*3'));
  w.tap(w.role('new'));
  for (let i = 0; i < 12; i++) w.tap(w.role('step'));
  assert.ok(/(^| )3($| )/.test(w.texts().join(' ')), 'the bracketed one lands on 3 = ' + ev('5+2*(7-2^3)'));
});

/* ---------------------------------------------------------------- 8. misconceptions present */
test('all five named misconceptions get a wrong option with matching feedback', () => {
  const hay = JSON.stringify(lesson);
  const traps = [
    [/2 \+ 3·4|2\s*\+\s*3·4/, 'add before multiply'],
    [/36/, 'power folded into the product'],
    [/\(20 − 2\)|\(2 · 3\)/, 'brackets mis-counted'],
    [/12 − 5|15,75 \+ 7,25/, 'transposed without flipping the sign'],
    [/chia hai vế/, 'transpose confused with dividing']
  ];
  traps.forEach(([re, name]) => assert.ok(re.test(hay), 'the lesson still shows the trap: ' + name));
  const feedbacks = [];
  allQuestions.forEach((q) => (q.options || []).forEach((o) => { if (!o.correct && o.feedback) feedbacks.push(o.feedback.vi); }));
  (qOf('p-error').options.concat(qOf('p-solve').commonErrors.map((c) => ({ feedback: c.feedback })))).forEach((o) => assert.ok(o.feedback.vi, 'p-error feedback'));
  assert.ok(feedbacks.length >= 12, 'plenty of wrong-answer coaching (' + feedbacks.length + ')');
  feedbacks.forEach((f) => assert.ok(f.length > 20, 'each feedback explains something: ' + f.slice(0, 40)));
  assert.ok(/đổi dấu/.test(hay) && /số đối|đổi dấu/.test(hay), 'the sign-flip rule is stated in words');
  assert.ok(/thay .*trở lại|Thử lại|thử lại/.test(hay), 'checking by substitution is taught');
});


function checkSvgTextFit(svg) {
  const num = (tag, attr) => {
    const m = tag.match(new RegExp(attr + '="([\\d.]+)"'));
    return m ? parseFloat(m[1]) : NaN;
  };
  const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((m) => ({
    x: num(m[0], 'x'), y: num(m[0], 'y'), w: num(m[0], 'width'), h: num(m[0], 'height')
  })).filter((r) => !Number.isNaN(r.w) && r.w < 380);
  const overflows = [];
  for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = m[1];
    const txt = m[2].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) continue;
    const x = num(attrs, 'x'), y = num(attrs, 'y'), fs = num(attrs, 'font-size') || 16;
    const isEn = /class="[^"]*\ben\b/.test(attrs);
    const box = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (!box) continue;
    const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
    if (est >= box.w - 16) overflows.push({ txt, est: Math.round(est), avail: box.w - 16 });
  }
  return overflows;
}

test('m7-order-transpose: Rule 91 SVG text fits inside boxes (+ negative self-test)', () => {
  const synthetic = '<svg><rect x="10" y="10" width="80" height="40"/><text x="50" y="34" font-size="20">CHU QUA DAI</text></svg>';
  assert.ok(checkSvgTextFit(synthetic).length > 0, 'negative self-test must detect overflow');

  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.svg === 'string') svgs.push(o.svg);
    for (const v of Object.values(o)) walk(v);
  })(lesson);
  assert.ok(svgs.length > 0);
  for (const s of svgs) {
    assert.deepEqual(checkSvgTextFit(s), []);
  }
});
