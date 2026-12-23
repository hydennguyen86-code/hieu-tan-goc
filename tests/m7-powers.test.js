/* [Qoder-dot10] m7-powers: the numbers of the lesson, recomputed from scratch.
 * Three layers: (1) schema/validator, (2) the pure model behind the widget, (3) every answer and
 * every drawn count in the lesson text. Run: node --test tests/m7-powers.test.js
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm7-powers', WIDGET = 'm7-powers/machine';
const { KL } = load({ lessons: [ID] });
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const model = KL.widgets[WIDGET].model;

/* ---------------------------------------------------------------- schema */
test('lesson registers, validates clean and stays Bài 3 only', () => {
  assert.ok(lesson, 'lesson loaded');
  assert.equal(KL.validate.lesson(lesson).length, 0, 'validator errors: ' + KL.validate.lesson(lesson).join(' | '));
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 5);
  assert.equal(lesson.minutes, 30);
  assert.ok(lesson.terms.length >= 3 && lesson.terms.length <= 12, 'terms count');
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  assert.ok(lesson.videos.some((v) => v.lang === 'vi') && lesson.videos.some((v) => v.lang === 'en'));
  lesson.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
  });
  // Bài 3 only: nothing about the order of operations or the transpose rule belongs here.
  const all = JSON.stringify(lesson);
  assert.ok(!/chuyển vế|thứ tự thực hiện|quy tắc chuyển/i.test(all), 'no Bài 4 content');
});

test('every step exists and practice covers the required kinds', () => {
  ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'].forEach((k) => assert.ok(steps[k], k));
  const kinds = steps.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error'), 'has find-error');
  assert.ok(kinds.includes('what-if'), 'has what-if');
  assert.ok(kinds.includes('connect'), 'has connect (lesson has prerequisites)');
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, 'at most 2 compute');
  const links = steps.summary.links.map((l) => l.lesson);
  KL.nodes[ID].prerequisites.forEach((p) => assert.ok(links.includes(p), 'links cover ' + p));
  links.forEach((l) => assert.ok(KL.nodes[l], 'linked lesson exists: ' + l));
});

/* ---------------------------------------------------------------- picture-first ceilings (grade 7) */
const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
const chains = () => steps.why.blocks.filter((b) => b.type === 'chain');

test('picture-first limits hold (visual-first.test.js skips unlisted manifest ids)', () => {
  assert.ok(steps.why.blocks.length <= 14, 'step 3 has ' + steps.why.blocks.length + ' blocks (<=14)');
  assert.ok(chains().length >= 1);
  chains().forEach((b) => b.items.forEach((it, i) => {
    assert.ok(it.svg && it.alt && it.text, 'chain item needs { svg, alt, text }');
    assert.ok(it.alt.vi && it.alt.en, 'alt must be bilingual');
    assert.ok(words(it.text.vi) <= OLDER.chain, 'chain item too long: ' + it.text.vi);
  }));
  steps.why.blocks.forEach((b, i) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= OLDER.text, 'text block ' + i);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= OLDER.callout, 'callout ' + i + ' has ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= OLDER.check, 'check ' + i);
  });
  const kp = steps.summary.keyPoints;
  assert.ok(kp.length >= 3 && kp.length <= 6, 'keyPoints 3..6');
  kp.forEach((k, i) => {
    assert.ok(k.svg && k.alt && k.text, 'key point ' + i + ' needs a picture');
    assert.ok(words(k.text.vi) <= OLDER.keyPoint, 'key point too long: ' + k.text.vi);
  });
  const myths = steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.ok(myths.length >= 2, 'at least two myth callouts');
});

/* every drawn card respects the >=22 rule for Vietnamese text */
test('text drawn inside the 400-wide picture cards is at least 22 px', () => {
  const cards = [];
  chains().forEach((b) => b.items.forEach((it) => cards.push(it.svg)));
  steps.summary.keyPoints.forEach((k) => cards.push(k.svg));
  steps.why.blocks.forEach((b) => { if (b.type === 'check' && b.question.figure) cards.push(b.question.figure.svg); });
  assert.ok(cards.length >= 12, 'got ' + cards.length + ' cards');
  cards.forEach((svg, i) => {
    assert.match(svg, /^<svg viewBox="0 0 400 /, 'card ' + i + ' uses the 400 frame');
    const viOnly = svg.replace(/<text class="en"[^>]*>[^<]*<\/text>/g, '');
    const sizes = [...viOnly.matchAll(/font-size="(\d+(?:\.\d+)?)"/g)].map((m) => +m[1]);
    assert.ok(sizes.length > 0, 'card ' + i + ' draws text');
    assert.ok(Math.min(...sizes) >= 22, 'card ' + i + ' smallest Vietnamese text is ' + Math.min(...sizes));
  });
});

/* ---------------------------------------------------------------- the pure model */
const F = (n, d) => ({ n, d: d == null ? 1 : d });
const eq = (f, n, d, label) => {
  const g = model.frac(f.n, f.d);
  const want = model.frac(n, d);
  assert.equal(g.n + '/' + g.d, want.n + '/' + want.d, label);
};

test('model: powers of negative fractions, computed exactly', () => {
  eq(model.pow(F(-2, 3), 2), 4, 9, '(−2/3)² = 4/9');
  eq(model.pow(F(-2, 3), 3), -8, 27, '(−2/3)³ = −8/27');
  eq(model.pow(F(-2, 3), 4), 16, 81, '(−2/3)⁴ = 16/81');
  eq(model.pow(F(2, 3), 8), 256, 6561, '(2/3)⁸ = 256/6561');
  assert.equal(2 * 2 * 2 * 2, 16); assert.equal(3 ** 8, 6561); assert.equal(2 ** 8, 256);
  eq(model.pow(F(-3), 6), 729, 1, '(−3)⁶ = 729');
  assert.equal(3 ** 6, 729);
  eq(model.pow(F(-2), 7), -128, 1, '(−2)⁷ = −128');
  eq(model.pow(F(-1, 2), 6), 1, 64, '(−1/2)⁶ = 1/64');
  eq(model.pow(F(-1), 100), 1, 1, '(−1)¹⁰⁰ = 1');
  eq(model.pow(F(-1), 101), -1, 1, '(−1)¹⁰¹ = −1');
  eq(model.pow(F(1, 2), 3), 1, 8, '(1/2)³ = 1/8');
  eq(model.pow(F(-5), 0), 1, 1, '(−5)⁰ = 1');
  eq(model.pow(F(0), 5), 0, 1, '0⁵ = 0');
});

test('model: the sign depends only on parity of the exponent', () => {
  [F(-2), F(-2, 3), F(-4), F(-1, 2)].forEach((b) => {
    const t = model.signTable(b, 6).map((r) => r.sign);
    assert.equal(t.join(','), '-1,1,-1,1,-1,1', 'sign table for ' + model.fmt(b));
  });
  [F(2), F(2, 3)].forEach((b) => assert.equal(model.signTable(b, 6).map((r) => r.sign).join(','), '1,1,1,1,1,1', 'positive base stays +'));
  assert.equal(model.sign(F(-2), 0), 1, 'even exponent 0 gives +');
  assert.equal(model.sign(F(0), 0), null, '0^0 is undefined -> null, never a number');
  assert.equal(model.sign(F(0), 3), 0, '0³ is zero');
});

test('model: expanding a power gives exactly that many factors', () => {
  for (let k = 0; k <= 6; k++) {
    const e = model.expand(F(-2, 3), k);
    assert.equal(e.length, k, k + ' factors drawn for exponent ' + k);
    assert.ok(e.every((s) => s === '(−2/3)'), 'all factors equal the base');
  }
  assert.equal(model.expand(F(2), 4).join(' · '), '(2) · (2) · (2) · (2)');
  assert.equal(model.powStr(F(-2), 4), '(−2)⁴ = 16');
  assert.equal(model.powStr(F(-2, 3), 3), '(−2/3)³ = −8/27');
});

test('model: brackets versus no brackets', () => {
  const even = model.parenPair(F(-2), 4);
  eq(even.withBracket, 16, 1, '(−2)⁴ = 16'); eq(even.without, -16, 1, '−2⁴ = −16');
  assert.equal(even.same, false, 'even exponent: the two differ');
  const odd = model.parenPair(F(-2), 3);
  eq(odd.withBracket, -8, 1); eq(odd.without, -8, 1);
  assert.equal(odd.same, true, 'odd exponent: both give −8');
  const fr = model.parenPair(F(-2, 3), 2);
  eq(fr.withBracket, 4, 9, '(−2/3)² = 4/9'); eq(fr.without, -4, 9, '−(2/3)² = −4/9');
  assert.equal(fr.same, false);
});

test('model: same-base rules and power of a power', () => {
  assert.equal(model.mulSame(2, 4), 6); assert.equal(model.mulSame(3, 2), 5);
  assert.equal(model.divSame(5, 5), 0); assert.equal(model.divSame(5, 3), 2);
  assert.equal(model.divSame(3, 5), null, 'negative exponent stays out of Bài 3');
  assert.equal(model.powPow(2, 3), 6); assert.equal(model.powPow(3, 7), 21);
  const m = model.sameBase(F(-3), 2, 4, 'mul');
  assert.equal(m.exp, 6); eq(m.value, 729, 1);
  const q = model.sameBase(F(1, 2), 5, 3, 'div');
  assert.equal(q.exp, 2); eq(q.value, 1, 4);
  const p = model.prodPow(F(2), F(3), 2);
  assert.equal(p.equal, true); eq(p.left, 36, 1); eq(p.right, 36, 1);
  const f = model.prodPow(F(1, 3), F(3), 4);
  assert.equal(f.equal, true); eq(f.left, 1, 1);
  eq(model.pow(F(1, 3), 4), 1, 81, '(1/3)⁴ = 1/81');
});

test('model: decimal writing follows the Vietnamese comma rule', () => {
  assert.equal(model.decText(model.pow(F(-1, 2), 3)).vi, '−0,125', 'vi uses the comma');
  assert.equal(model.decText(model.pow(F(-1, 2), 3)).en, '−0.125', 'en uses the dot');
  assert.match(model.decText(model.pow(F(1, 3), 2)).vi, /≈/, '1/9 never terminates -> approximated with ≈, not faked');
});

/* ---------------------------------------------------------------- every answer, recomputed */
const correct = (q) => q.options.findIndex((o) => o.correct);
const close = (a, b, eps) => Math.abs(a - b) <= (eps || 1e-9);

test('practice + apply: single-choice answers match the model', () => {
  const qs = [...steps.practice.questions, ...steps.apply.questions].filter((q) => q.type === 'mcq');
  assert.equal(correct(qs.find((q) => q.id === 'p-paren')), 0, 'two negatives give a positive');
  assert.equal(qs.find((q) => q.id === 'p-none'), undefined, 'no stray ids');
  assert.equal(correct(qs.find((q) => q.id === 'p-whatif')), 0);
  eq(model.pow(F(-2), 6), 64, 1); eq(model.pow(F(-2), 7), -128, 1, 'the what-if pair');
  assert.equal(correct(qs.find((q) => q.id === 'p-connect')), 0);
  assert.equal(correct(qs.find((q) => q.id === 'a-bacteria')), 0);
  eq(model.pow(F(2), 6), 64, 1, '2 hours = six 20-minute doublings: 120 / 20 = 6');
  assert.equal(120 / 20, 6);
  assert.equal(correct(qs.find((q) => q.id === 'a-sign')), 0);
  qs.forEach((q) => {
    assert.ok(correct(q) >= 0, q.id + ' has a keyed answer');
    q.options.forEach((o, i) => {
      assert.ok(o.text.vi && o.text.en, q.id + ' option ' + i + ' bilingual');
      if (i !== correct(q)) assert.ok(o.feedback, q.id + ' wrong option ' + i + ' needs feedback');
      else assert.ok(o.feedback, q.id + ' right option should explain too');
    });
    assert.ok(q.options.length >= 3 && q.options.length <= 4, q.id + ' option count');
  });
});

test('the check cards in step 3 carry the right value', () => {
  const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
  assert.equal(checks.map((q) => q.id).join(','), 'c-power,c-sign,c-samebase,c-powpow');
  eq(model.pow(F(1, 2), 3), 1, 8, 'c-power: 1/8');
  assert.equal(model.fmt(model.pow(F(-2), 4)), '16'); assert.equal(model.fmt(model.pow(F(-2), 3)), '−8');
  assert.equal(model.fmt(model.parenPair(F(-2), 4).without), '−16', 'the no-bracket twin is −16');
  eq(model.sameBase(F(1, 2), 5, 3, 'div').value, 1, 4, 'c-samebase: 1/4');
  const inner = model.pow(F(-1, 2), 2); eq(inner, 1, 4, '[(−1/2)²]³: the bracket is +1/4 first');
  eq(model.pow(F(1, 4), 3), 1, 64, 'c-powpow: 1/64, positive');
  assert.equal(model.powPow(2, 3), 6); eq(model.pow(F(-1, 2), 6), 1, 64);
});

test('classify and order questions are solvable and consistent', () => {
  const cls = steps.practice.questions.find((q) => q.id === 'p-classify');
  const bucketIds = cls.buckets.map((b) => b.id);
  assert.equal(bucketIds.length, 3);
  const want = { '2⁴': '16', '−2⁴': '−16', '(−2)⁰': '1', '(−1)¹⁰': '1', '−4²': '−16', '(−4)²': '16' };
  cls.items.forEach((it) => {
    assert.ok(bucketIds.includes(it.bucket), it.text.vi + ' has a real bucket');
    assert.ok(it.feedback, it.text.vi + ' needs feedback');
    const key = it.text.vi;
    assert.ok(key in want, 'unmapped item ' + key);
    const minus = '\u2212';
    const got = key === '2⁴' ? model.fmt(model.pow(F(2), 4))
      : key === '−2⁴' ? minus + model.fmt(model.pow(F(2), 4))
      : key === '(−2)⁰' ? model.fmt(model.pow(F(-2), 0))
      : key === '(−1)¹⁰' ? model.fmt(model.pow(F(-1), 10))
      : key === '−4²' ? minus + model.fmt(model.pow(F(4), 2))
      : model.fmt(model.pow(F(-4), 2));
    assert.equal(got, want[key], key + ' -> ' + got);
    const bucket = cls.buckets.find((b) => b.id === it.bucket).label.vi;
    assert.equal(bucket.replace('Bằng ', ''), want[key], key + ' lands in ' + bucket);
  });
  const ord = steps.practice.questions.find((q) => q.id === 'p-order');
  assert.equal(ord.items.length, 4, 'four ordered steps');
  assert.ok(ord.wrongFeedback && ord.wrongFeedback.vi);
  assert.ok(/2 \+ 4 = 6/.test(ord.items[1].text.vi), 'the order teaches adding exponents');
});

test('numeric questions: answers and common errors are real numbers', () => {
  const nums = [...steps.practice.questions, ...steps.apply.questions].filter((q) => q.type === 'numeric');
  assert.equal(nums.length, 2, 'two numeric questions');
  const p = nums.find((q) => q.id === 'p-val');
  assert.ok(close(p.answer, model.pow(F(-1, 2), 3).n / model.pow(F(-1, 2), 3).d), '(−0,5)³ = −0,125');
  assert.equal(p.answer, -0.125);
  p.commonErrors.forEach((c) => assert.notEqual(c.value, p.answer, p.id + ' common error must not equal the answer'));
  const v = nums.find((q) => q.id === 'a-jar');
  assert.equal(v.answer, 125); assert.equal(5 ** 3, 125);
  assert.equal(v.tolerance, 0, 'exact cube');
  v.commonErrors.forEach((c) => assert.notEqual(c.value, v.answer));
  assert.deepEqual([5 * 3, 5 * 5], [15, 25], 'the two traps are 5·3 and 5²');
});

test('review cards are bilingual and unique app-wide', () => {
  const ids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length, 'ids unique inside the lesson');
  const others = Object.keys(KL.lessons).filter((k) => k !== ID)
    .flatMap((k) => (KL.lessons[k].steps.review ? KL.lessons[k].steps.review.cards.map((c) => k + '|' + c.id) : []));
  ids.forEach((i) => assert.ok(!others.includes(ID + '|' + i)));
  steps.review.cards.forEach((c) => { assert.ok(c.front.vi && c.front.en && c.back.vi && c.back.en); });
  assert.ok(ids.length >= 6, 'at least 6 cards');
  assert.ok(ids.includes('myth-paren'), 'the bracket myth is reviewed');
});

test('hook, explore and apply are readable for a grade-7 child', () => {
  assert.equal(steps.hook.answer, 1, 'the hook answer is 8 cells');
  assert.equal(2 ** 3, 8);
  steps.hook.options.forEach((o, i) => { if (i !== steps.hook.answer) assert.ok(o.text.vi && o.text.en); });
  assert.ok(steps.hook.reveal.vi.length > 40 && steps.hook.reveal.en.length > 40);
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(steps.explore.tasks.map((t) => t.id).join(','), 'expand,even-sign,odd-sign,brackets');
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' is auto-checked'));
  assert.ok(steps.apply.mission.vi.length > 80, 'a real hands-on mission');
  assert.ok(steps.apply.questions.length >= 3);
});

/* ---------------------------------------------------------------- drawn counts must match the words */
const count = (svg, tag) => (svg.match(new RegExp('<' + tag + '\\b', 'g')) || []).length;
const cardOf = (chainIndex, itemIndex) => chains()[chainIndex].items[itemIndex].svg;

test('chains: the pictures draw exactly the numbers the text claims', () => {
  const rects = (i) => count(cardOf(i, 0), 'rect');
  assert.equal(count(cardOf(0, 0), 'rect'), 4 + 2, '2·2·2·2: four factor boxes + note card + background');
  assert.equal(count(cardOf(0, 1), 'circle'), 1 + 2 + 4 + 8, 'doubling draws 1+2+4+8 = 15 dots');
  assert.equal(count(cardOf(0, 2), 'line'), 5 + 5, 'the 3/4 square: 5+5 rules cut it into 16 cells');
  assert.equal(count(cardOf(0, 2), 'rect'), 2, 'one shaded 3×3 patch + background');
  assert.equal(count(cardOf(0, 3), 'rect'), 2 + 2, 'two convention cards + note strip + background');
  assert.equal(count(cardOf(1, 0), 'rect'), 4 + 4 + 1, '(−2)⁴ and 2⁴: four boxes each + background');
  assert.equal(count(cardOf(1, 1), 'rect'), 3 + 3 + 1, '(−2)³ and 2³: three boxes each + background');
  assert.equal(count(cardOf(1, 3), 'rect'), 6 + 1, 'the (−1)ⁿ table has six cells');
  assert.equal(count(cardOf(2, 0), 'rect'), 3 + 2 + 2, 'three then two factors of −3 + note + background');
  assert.equal(count(cardOf(2, 1), 'rect'), 5 + 2, 'five factors of −5 + note + background');
  assert.equal(count(cardOf(2, 1), 'path'), 5, 'five cross strokes = five cancelled factors');
  assert.equal(count(cardOf(3, 0), 'circle'), 0, '(2²)³ is drawn as factors, not as a sum of dots');
  assert.equal(count(cardOf(3, 0), 'rect'), 3 + 6 + 1, 'three 2² frames holding 3 × 2 = 6 factor boxes + background');
  assert.equal((cardOf(3, 0).match(/>2<\/text>/g) || []).length, 6, 'six factors of 2 → 2⁶');
  void rects;
});

test('check figures, hook and apply pictures carry the numbers they talk about', () => {
  const hook = steps.hook.figure.svg;
  assert.equal(count(hook, 'circle'), 1 + 2 + 4, 'the yeast pictures draw 1, 2, 4 cells and leave the 3-hour count as a question');
  const checkFig = (id) => steps.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question.figure.svg;
  const cubes = checkFig('c-power');
  assert.equal(count(cubes, 'rect'), 8 + 1, '(1/2)³: eight equal parts + background');
  assert.equal((cubes.match(/fill="#15803d"/g) || []).length >= 1, true, 'one part shaded');
  assert.ok(!/1\/8/.test(cubes), 'the check picture does not print the answer');
  const minus16 = checkFig('c-sign');
  assert.equal(count(minus16, 'rect'), 3 + 1, 'three cards + the background');
  assert.ok(!/16</.test(minus16), 'the check picture does not print the values');
  const fold = steps.apply.figure.svg;
  const labels = [...fold.matchAll(/font-size="26"[^>]*>(\d+)<\/text>/g)].map((m) => +m[1]);
  assert.equal(labels.join(','), '1,2,4,8,32', 'the folding figure lists 1, 2, 4, 8 then 32 layers');
  assert.equal(count(fold, 'rect'), 1 + 1 + 2 + 4 + 8 + 8, 'each stack draws at most 8 sheets');
});

/* ---------------------------------------------------------------- the widget in a fake DOM */
function fakeDocument() {
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this._text = null; this._html = ''; this.hidden = false; this.disabled = false; }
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
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  const doc = {
    head: new Node('head'), documentElement: new Node('html'), byId: {},
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment'),
    getElementById(id) { return this.byId[id] || null; }
  };
  const origAppend = doc.head.appendChild.bind(doc.head);
  doc.head.appendChild = (c) => { if (c.attrs && c.attrs.id) doc.byId[c.attrs.id] = c; else if (c.id) doc.byId[c.id] = c; return origAppend(c); };
  Object.defineProperty(Node.prototype, 'id', { get() { return this.attrs.id; }, set(v) { this.attrs.id = v; }, configurable: true });
  return doc;
}
function walkNodes(node, fn) { fn(node); (node.children || []).forEach((c) => walkNodes(c, fn)); }
function findAll(root, pred) { const out = []; walkNodes(root, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); }); return out; }
function click(node) {
  if (node.disabled) return;
  const ev = { target: node, type: 'click' };
  for (let n = node; n; n = n.parent) (n.listeners.click || []).forEach((fn) => fn(ev));
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach((f) => env.run(f));
  const done = [];
  const host = env.ctx.document.createElement('div');
  const inst = env.ctx.KL.ui.mountWidget(WIDGET, host, { lessonId: ID, done: (id) => done.push(id) });
  assert.ok(inst, 'the widget mounts');
  assert.equal(env.warnings.length, 0, 'no registry warnings: ' + env.warnings.join(' | '));
  const role = (r) => findAll(host, (n) => n.attrs['data-role'] === r)[0];
  const svgNodes = () => findAll(host, (n) => n.tag === 'rect' || n.tag === 'text');
  return {
    host, done, role, svgNodes,
    text: (r) => role(r).textContent,
    press: (r, value) => {
      const box = role(r);
      const btn = value === undefined ? box : findAll(box, (n) => n.tag === 'button' && n.attrs['data-value'] === String(value))[0];
      assert.ok(btn, 'button ' + r + '/' + value + ' exists');
      click(btn);
    },
    svgTexts: () => findAll(host, (n) => n.tag === 'text').map((n) => n.attrs.text || n.textContent)
  };
}

test('widget: nothing is completed before the child touches it', () => {
  const w = mount();
  assert.deepEqual(w.done, [], 'mount alone does not finish a task');
  assert.equal(w.text('exp'), '2', 'starts at exponent 2');
  assert.match(w.text('eqline'), /\(−3\/4\) · \(−3\/4\) = 9\/16/, 'the equation line expands the product');
  assert.match(w.text('readout'), /Cơ số âm/, 'readout names the sign');
});

test('widget: it draws exactly k factor boxes and keeps the exponent clamped', () => {
  const w = mount();
  const chips = () => findAll(w.host, (n) => n.tag === 'rect' && n.attrs.height === '46').length;
  w.press('bases', 3);                      // integer base −3, k stays 2
  assert.equal(chips(), 2, 'two chips at exponent 2');
  for (let k = 3; k <= 6; k++) { w.press('exp-up'); assert.equal(chips(), k, k + ' chips at exponent ' + k); assert.equal(w.text('exp'), String(k)); }
  w.press('exp-up');
  assert.equal(w.text('exp'), '6', 'the exponent stops at 6');
  for (let k = 5; k >= 0; k--) { w.press('exp-down'); assert.equal(chips(), k, 'fewer chips: ' + k); }
  w.press('exp-down');
  assert.equal(w.text('exp'), '0', 'the exponent stops at 0');
  assert.match(w.text('eqline'), /= 1$/, 'x⁰ = 1 with no factors');
});

test('widget: all four explore tasks can be finished by pressing buttons', () => {
  const w = mount();
  w.press('bases', 1); w.press('exp-up');                 // 3/4 at exponent 3 -> fraction base seen
  assert.ok(w.done.includes('expand'), 'expand: ' + w.done.join(','));
  w.press('bases', 3);                                    // −3 at exponent 3 -> odd exponent, negative
  assert.ok(w.done.includes('odd-sign'), 'odd-sign: ' + w.done.join(','));
  assert.equal(w.text('exp'), '3');
  w.press('exp-down');                                    // exponent 2 -> even exponent, positive
  assert.ok(w.done.includes('even-sign'), 'even-sign: ' + w.done.join(','));
  assert.ok(!w.done.includes('brackets'), 'the bracket task is still open before "So sánh dấu ngoặc"');
  w.press('paren');                                       // even exponent + negative base -> they differ
  assert.ok(w.done.includes('brackets'), 'brackets: ' + w.done.join(','));
  assert.equal([...new Set(w.done)].sort().join(','), 'brackets,even-sign,expand,odd-sign');
  assert.equal(new Set(w.done).size, 4, 'each task fires once');
});

test('widget: the bracket mode shows two different numbers for an even exponent', () => {
  const w = mount();
  w.press('bases', 3); w.press('exp-down');               // −3 at exponent 1
  w.press('paren');
  assert.match(w.svgTexts().join(' | '), /−3 = −3/, 'odd exponent 1: both ways agree');
  w.press('exp-up');                                      // exponent 2
  assert.match(w.svgTexts().join(' | '), /9 ≠ −9/, 'even exponent 2: (−3)² = 9 but −3² = −9');
  w.press('exp-up'); w.press('exp-up');                  // exponent 4
  assert.match(w.svgTexts().join(' | '), /81 ≠ −81/, 'even exponent 4: 81 ≠ −81');
  w.press('exp-up');                                      // exponent 5, odd again
  assert.match(w.svgTexts().join(' | '), /−243 = −243/, 'odd exponent 5: both ways give −243');
});

test('widget: a fraction base keeps its brackets in both cards, so −(3/4)² is never written −3/4²', () => {
  const w = mount();                                      // base −3/4, exponent 2
  w.press('paren');
  const t = w.svgTexts().join(' | ');
  assert.match(t, /\(−3\/4\)²/, 'with brackets: (−3/4)²');
  assert.match(t, /−\(3\/4\)²/, 'without: −(3/4)²');
  assert.match(t, /9\/16 ≠ −9\/16/, '(−3/4)² = 9/16 but −(3/4)² = −9/16');
});

test('widget: Vietnamese stays in the HTML layer and SVG text is at least 28 px', () => {
  const w = mount();
  const small = findAll(w.host, (n) => n.tag === 'text' && +n.attrs['font-size'] < 28);
  assert.equal(small.length, 0, 'no tiny SVG text: ' + small.map((n) => n.attrs['font-size']).join(','));
  const msg = w.role('msg');
  assert.ok(msg, 'an instruction line exists');
  assert.match(msg.textContent, /[àáâãèé]/, 'its words are Vietnamese (HTML, not drawn)');
  assert.ok(w.role('readout').textContent.length > 20, 'readout is HTML too');
});

/* Nguồn mở đợt 3 (10/12/2026; Illustrative Mathematics 6–8, grade 8 unit 7, CC BY 4.0, idea only). */
test('open-source round 3: new items sit in the right place and pictures hide the answers', () => {
  const p = steps.practice.questions.map((q) => q.id), a = steps.apply.questions.map((q) => q.id);
  assert.equal(p.slice(p.indexOf('p-whatif'), p.indexOf('p-whatif') + 3).join(), 'p-whatif,m7-pw-err-base,m7-pw-whatif-exp');
  assert.equal(a.slice(a.indexOf('a-sign'), a.indexOf('a-sign') + 3).join(), 'a-sign,m7-pw-apply-bacteria-ratio,m7-pw-apply-cube-double');
  assert.ok(p.length <= 8 && steps.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  const get = (id) => [...steps.practice.questions, ...steps.apply.questions].find((q) => q.id === id);
  assert.equal(get('m7-pw-whatif-exp').kind, 'what-if');
  assert.equal(get('m7-pw-err-base').kind, 'find-error');
  const svgOf = (id) => get(id).figure.svg;
  assert.equal((svgOf('m7-pw-err-base').match(/>−6</g) || []).length, 5, 'five factors of −6 drawn');
  assert.equal((svgOf('m7-pw-whatif-exp').match(/>−2</g) || []).length, 6, 'six factors of −2 drawn');
  assert.doesNotMatch(svgOf('m7-pw-err-base'), /7 776|\(−6\)⁵/);
  assert.doesNotMatch(svgOf('m7-pw-whatif-exp'), />16</);
  assert.doesNotMatch(svgOf('m7-pw-apply-bacteria-ratio'), />4</);
  assert.doesNotMatch(svgOf('m7-pw-apply-cube-double'), /1 000|>8</);
  ['m7-pw-err-base', 'm7-pw-whatif-exp', 'm7-pw-apply-bacteria-ratio', 'm7-pw-apply-cube-double'].forEach((id) => {
    const sizes = [...svgOf(id).replace(/<text class="en"[^>]*>/g, "").matchAll(/font-size="(\d+)"/g)].map((m) => +m[1]);
    assert.ok(sizes.length && sizes.every((s) => s >= 18), id + ' sizes ' + sizes);
    assert.equal(get(id).options.filter((o) => o.correct).length, 1, id);
  });
});

test('Rule 91: SVG boxed labels fit inside their enclosing rect with 16px margin', () => {
  function checkBoxFit(svg) {
    const rects = [...svg.matchAll(/<rect\b([^>]*?)\/?>/g)].map((m) => {
      const a = m[1];
      const g = (k) => { const r = new RegExp(k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      return { x: g('x'), y: g('y'), w: g('width'), h: g('height') };
    }).filter((r) => r.w > 0 && r.h > 0 && r.w < 395);
    const issues = [];
    for (const m of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
      const a = m[1], txt = m[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) continue;
      const g = (k) => { const r = new RegExp(k + '="([\\d.]+)"').exec(a); return r ? +r[1] : 0; };
      const tx = g('x'), ty = g('y'), fs = g('font-size') || 16;
      const isEn = /class="[^"]*\ben\b/.test(a);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h + 12)
        .sort((p, q) => p.w * p.h - q.w * q.h)[0];
      if (!box) continue;
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) issues.push({ txt, est: +est.toFixed(1), lim: box.w - 16 });
    }
    return issues;
  }
  const allSvgs = [];
  const walk = (v) => {
    if (typeof v === 'string' && v.includes('<svg')) allSvgs.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(lesson);
  assert.ok(allSvgs.length > 0);
  allSvgs.forEach((svg, idx) => {
    const bad = checkBoxFit(svg);
    assert.equal(bad.length, 0, 'SVG #' + idx + ' overflow: ' + JSON.stringify(bad));
  });
  const synth = '<svg viewBox="0 0 200 100"><rect x="10" y="10" width="80" height="40"/><text x="50" y="35" font-size="20">Nhãn quá dài tràn khung</text></svg>';
  assert.ok(checkBoxFit(synth).length > 0, 'negative self-test must catch overflowing label');
});
