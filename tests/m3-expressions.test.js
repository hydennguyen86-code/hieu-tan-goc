/* [Claude] m3-expressions: the order-lab model, every number in the questions re-computed from its expression with an
 * evaluator written here (independent of the widget model), the pictures' objects counted, registration and word limits. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const id = 'm3-expressions';
const { KL } = load({ lessons: ['m3-ops-100000', 'm3-muldiv-100000', id] });
const lesson = KL.lessons[id];
const steps = lesson.steps;
const m = KL.widgets[id + '/order-lab'].model;
const checks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const questions = checks.concat(steps.practice.questions, steps.apply.questions);
const question = (qid) => { const q = questions.find((x) => x.id === qid); assert.ok(q, qid); return q; };
const correctOf = (q) => q.options.find((o) => o.correct);
const wrongOf = (q) => q.options.filter((o) => !o.correct);
const plain = (x) => JSON.parse(JSON.stringify(x));
const deq = (a, b, msg) => assert.deepEqual(plain(a), plain(b), msg);
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;

/* ---------- an evaluator of its own (recursive descent), plus the two classic mistakes ---------- */
function lex(text) {
  const out = [], re = /\d{1,3}(?: \d{3})+|\d+|[+−×:÷()-]/g; let mt;
  const rest = text.replace(re, '').trim();
  if (rest) throw new Error('cannot read "' + rest + '" in ' + text);
  while ((mt = re.exec(text))) out.push(/\d/.test(mt[0]) ? Number(mt[0].replace(/ /g, '')) : ({ '-': '−', '÷': ':' }[mt[0]] || mt[0]));
  return out;
}
function evalTokens(tk) {
  let i = 0;
  const atom = () => { const t = tk[i++]; if (t === '(') { const v = sum(); assert.equal(tk[i++], ')'); return v; } assert.equal(typeof t, 'number'); return t; };
  const prod = () => { let v = atom(); while (tk[i] === '×' || tk[i] === ':') { const op = tk[i++], b = atom(); v = op === '×' ? v * b : v / b; } return v; };
  function sum() { let v = prod(); while (tk[i] === '+' || tk[i] === '−') { const op = tk[i++], b = prod(); v = op === '+' ? v + b : v - b; } return v; }
  const v = sum();
  assert.equal(i, tk.length, 'whole expression read');
  return v;
}
const ev = (text) => evalTokens(lex(text));
/** the mistake "always left to right" (brackets kept, but no × before +) */
function leftToRight(text) {
  const tk = lex(text).filter((t) => t !== '(' && t !== ')');
  let v = tk[0];
  for (let i = 1; i < tk.length; i += 2) { const op = tk[i], b = tk[i + 1]; v = op === '+' ? v + b : op === '−' ? v - b : op === '×' ? v * b : v / b; }
  return v;
}
/** the mistake "ignore the brackets" (then the rules) */
const noBrackets = (text) => evalTokens(lex(text).filter((t) => t !== '(' && t !== ')'));
/** the expression written in a prompt: the longest run of numbers and signs that holds a sign */
function exprIn(text) {
  const runs = text.match(/[\d(][\d ()+−×:÷]*[\d)]/g) || [];
  const withOp = runs.filter((r) => /[+−×:÷]/.test(r)).sort((a, b) => b.length - a.length);
  assert.ok(withOp.length, 'no expression in: ' + text);
  return withOp[0].trim();
}
const numbersIn = (text) => (text.match(/\d{1,3}(?: \d{3})+|\d+/g) || []).map((s) => Number(s.replace(/ /g, '')));
const firstNumber = (text) => numbersIn(text)[0];

/* ---------- the model ---------- */
test('model: tokens, formatting and values agree with the independent evaluator', () => {
  deq([...m.tokenize('(2 000 + 3 000) × 2')], ['(', 2000, '+', 3000, ')', '×', 2]);
  assert.equal(m.format(m.tokenize('12 000 : 2 × 3'), 'vi'), '12 000 : 2 × 3');
  assert.equal(m.format(m.tokenize('12 000 : 2 × 3'), 'en'), '12 000 ÷ 2 × 3');
  assert.equal(m.format(m.tokenize('(5 000 + 3 000) × 2 − 4 000')), '(5 000 + 3 000) × 2 − 4 000');
  const samples = ['2 000 + 3 000 × 2', '(2 000 + 3 000) × 2', '10 000 − 4 000 + 2 000', '12 000 : 2 × 3', '20 000 − 12 000 : 4',
    '9 000 − 6 000 : 2', '(9 000 − 3 000) : 2', '(5 000 + 3 000) × 2 − 4 000', '16 000 : 2 × 4', '3 000 + 5 000 × 4', '40 : (2 + 3) × 4'];
  for (const s of samples) assert.equal(m.evaluate(s), ev(s), s);
  // every pair of operations on small numbers, with and without brackets on the first two
  const ops = ['+', '−', '×', ':'];
  for (const a of ops) for (const b of ops) for (const br of [false, true]) {
    const s = br ? `(24 ${a} 6) ${b} 2` : `24 ${a} 6 ${b} 2`;
    assert.equal(m.evaluate(s), ev(s), s);
  }
});

test('model: the steps follow the grade-3 rules one at a time', () => {
  const rules = (s) => Array.from(m.steps(s).steps, (x) => x.rule);
  deq(rules('2 000 + 3 000 × 2'), ['muldiv-first', 'last']);
  deq(rules('10 000 − 4 000 + 2 000'), ['left-right', 'last']);
  deq(rules('12 000 : 2 × 3'), ['left-right', 'last']);
  deq(rules('(5 000 + 3 000) × 2 − 4 000'), ['brackets', 'muldiv-first', 'last']);
  const st = m.steps('(5 000 + 3 000) × 2 − 4 000').steps;
  deq(st.map((x) => x.value), [8000, 16000, 12000]);
  assert.equal(m.kind('2 000 + 3 000 × 2'), 'mixed');
  assert.equal(m.kind('12 000 : 2 × 3'), 'same');
  assert.equal(m.kind('(2 000 + 3 000) × 2'), 'brackets');
});

test('widget examples: every kind of mission, mental numbers, and every wrong tap shows a different value or why it cannot be done', () => {
  assert.deepEqual([...new Set(m.EXAMPLES.map(m.kind))].sort(), ['brackets', 'mixed', 'same']);
  let differentWhole = 0;
  for (const text of m.EXAMPLES) {
    const right = ev(text);
    assert.equal(m.evaluate(text), right);
    assert.ok(Number.isInteger(right) && right > 0 && right <= m.MAX, text);
    for (const n of numbersIn(text)) assert.ok(n <= 20000 && (n < 10 || n % 1000 === 0), 'mental number ' + n);
    let tk = m.tokenize(text);
    while (m.opIndexes(tk).length) {
      const at = m.nextAt(tk);
      assert.equal(m.whyWrong(tk, at), null);
      for (const other of m.opIndexes(tk)) {
        if (other === at) continue;
        assert.ok(['brackets', 'muldiv-first', 'left-right'].includes(m.whyWrong(tk, other)));
        const w = m.wrongPath(tk, other);
        if (w.ok) {
          const flat = tk.filter((t) => t !== '(' && t !== ')'), k = m.opIndexes(tk).indexOf(other);
          // recompute the wrong order by hand: do that one step on the flat line, then the rules
          const fi = m.opIndexes(flat)[k], a = flat[fi - 1], op = flat[fi], b = flat[fi + 1];
          const v = op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b;
          assert.equal(w.value, evalTokens(flat.slice(0, fi - 1).concat([v], flat.slice(fi + 2))));
          assert.notEqual(w.value, m.evaluate(tk), text + ': the wrong order must give another value');
          differentWhole++;
        } else assert.ok(w.first.value < 0 || !Number.isInteger(w.first.value), 'impossible only for a negative or a fraction');
      }
      tk = m.reduceAt(tk, at).tokens;
    }
  }
  assert.ok(differentWhole >= 6);
  // the exam's classic mistake: 2 000 + 3 000 × 2 left to right is 10 000
  assert.equal(m.wrongPath(m.tokenize('2 000 + 3 000 × 2'), 1).value, 10000);
});

test('explore has the four auto missions the widget ticks', () => {
  assert.equal(steps.explore.widget, id + '/order-lab');
  assert.equal(typeof KL.widgets[id + '/order-lab'], 'function');
  deq(Array.from(steps.explore.tasks, (t) => t.id), ['mixed', 'left-right', 'brackets', 'compare']);
  for (const t of steps.explore.tasks) assert.equal(t.auto, true, t.id);
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', id, 'widgets.js'), 'utf8');
  for (const t of ['compare', 'left-right']) assert.ok(src.includes("'" + t + "'"), t);
  assert.ok(/ctx\.done\(k === 'same' \? 'left-right' : k\)/.test(src), 'mixed / brackets / left-right tick from the expression kind');
});

/* ---------- every answer re-computed ---------- */
test('hook: 1 pen at 2 000 and 2 notebooks at 3 000 cost 8 000, not 10 000', () => {
  const expr = exprIn(steps.hook.scenario.vi);
  assert.equal(expr, '2 000 + 3 000 × 2');
  assert.equal(firstNumber(steps.hook.options[steps.hook.answer].text.vi), ev(expr));
  deq(steps.hook.options.map((o) => firstNumber(o.text.vi)), [ev(expr), leftToRight(expr), 2000 + 3000]);
  assert.ok(steps.hook.reveal.vi.includes('10 000'));
});

/* [question, expected wrong values in option order] for the mcq "work it out" questions (and their variants) */
/** the mistake for steps of the same kind: doing the second step first, a op1 (b op2 c) */
function secondFirst(text) { const [a, o1, b, o2, c] = lex(text); return evalTokens([a, o1, '(', b, o2, c, ')']); }
const firstStep = (text) => m.steps(text).steps[0].value;
const MCQ = [
  ['c-left', (e) => [secondFirst(e), firstStep(e)]],
  ['c-mixed', (e) => [leftToRight(e), firstStep(e)]],
  ['c-brackets', (e) => [noBrackets(e), firstStep(e)]],
  ['p-left', (e) => [secondFirst(e), firstStep(e)]]
];
test('quick checks and p-left: the right option is the value, the wrong ones are the real mistakes', () => {
  for (const [qid, mistakes] of MCQ) {
    const q = question(qid);
    for (const item of [q].concat(q.variants || [])) {
      const e = exprIn(item.prompt.vi);
      assert.equal(exprIn(item.prompt.en).replace(/÷/g, ':'), e, qid + ' same expression in both languages');
      assert.equal(firstNumber(correctOf(item).text.vi), ev(e), qid + ': ' + e);
      assert.equal(m.evaluate(e), ev(e));
      deq(wrongOf(item).map((o) => firstNumber(o.text.vi)), mistakes(e), qid + ': ' + e);
      for (const o of item.options) assert.equal(o.text.vi.replace(/ /g, ''), o.text.en.replace(/ /g, ''));
    }
  }
  // the same-kind mistakes: doing the second step first
  assert.equal(ev('9 000 − (5 000 + 3 000)'), 1000);
  assert.equal(ev('16 000 : (2 × 4)'), 2000);
});

test('numeric practice: p-mixed and p-brackets', () => {
  const mixed = question('p-mixed'), br = question('p-brackets');
  for (const [q, mistake] of [[mixed, leftToRight], [br, noBrackets]]) {
    const e = exprIn(q.prompt.vi);
    assert.equal(q.answer, ev(e), q.id);
    deq(q.commonErrors.map((c) => c.value), [mistake(e), m.steps(e).steps[0].value], q.id);
    assert.ok(q.explain.vi.includes(KL.widgets[id + '/order-lab'].model.fmt(q.answer)));
  }
  assert.equal(question('p-mixed').answer, 8000);
  assert.equal(question('p-brackets').answer, 4000);
});

test('p-first, p-error, p-whatif and p-order', () => {
  const first = question('p-first'), e1 = exprIn(first.prompt.vi), s1 = m.steps(e1).steps[0];
  assert.equal(correctOf(first).text.vi, m.fmt(s1.a) + ' ' + s1.op + ' ' + m.fmt(s1.b));
  assert.ok(correctOf(first).feedback.vi.includes(m.fmt(ev(e1))));
  const wrongWay = (5000 + 12000) / 4;
  assert.equal(wrongWay, 4250);
  assert.ok(wrongOf(first)[1].feedback.vi.includes('4 250') && wrongOf(first)[1].feedback.vi.includes(m.fmt(ev(e1))));

  const err = question('p-error'), e2 = '1 000 + 4 000 × 2';
  assert.ok(err.prompt.vi.includes(e2 + ' = 5 000 × 2 = ' + m.fmt(leftToRight(e2))));
  assert.ok(correctOf(err).feedback.vi.endsWith(m.fmt(ev(e2)) + '.'));

  const wi = question('p-whatif');
  assert.equal(ev('3 000 + 2 000 × 4'), 11000);
  assert.equal(firstNumber(correctOf(wi).text.vi), ev('(3 000 + 2 000) × 4'));
  deq(wrongOf(wi).map((o) => firstNumber(o.text.vi)), [ev('3 000 + 2 000 × 4'), 3000 + 2000]);

  const ord = question('p-order'), e3 = exprIn(ord.prompt.vi);
  deq(ord.items.map((it) => it.text.vi),
    m.steps(e3).steps.map((s) => m.fmt(s.a) + ' ' + s.op + ' ' + m.fmt(s.b) + ' = ' + m.fmt(s.value)));
  assert.equal(ev(e3), 12000);
});

test('apply: the shop, the connect question, the sets and the piggy banks', () => {
  const shop = question('a-shop'), e = '3 000 + 5 000 × 4';
  for (const n of [3000, 5000, 4]) assert.ok(numbersIn(shop.prompt.vi).includes(n));
  assert.equal(shop.answer, ev(e));
  deq(shop.commonErrors.map((c) => c.value), [leftToRight(e), 5000 * 4, 3000 + 5000]);

  const con = question('a-connect'), ec = exprIn(con.prompt.vi.split('Vậy')[1]);
  assert.equal(ev('20 000 × 3'), 60000);
  assert.equal(firstNumber(correctOf(con).text.vi), ev(ec));
  deq(wrongOf(con).map((o) => firstNumber(o.text.vi)), [leftToRight(ec), 60000]);

  const sets = question('a-sets'), es = '(4 000 + 6 000) × 3';
  for (const n of [4000, 6000, 3]) assert.ok(numbersIn(sets.prompt.vi).includes(n));
  assert.equal(sets.answer, ev(es));
  deq(sets.commonErrors.map((c) => c.value), [noBrackets(es), 4000 + 6000]);

  const pig = question('a-write');
  assert.equal(correctOf(pig).text.vi, '(5 000 + 3 000) : 2');
  assert.ok(correctOf(pig).feedback.vi.includes('= ' + m.fmt(ev('(5 000 + 3 000) : 2'))));
  assert.equal(ev('5 000 + 3 000 : 2'), 6500);   // shares only the 3 000
});

/* Every "a = b = c" written in the lesson's words is true (Nam's wrong working in p-error excepted). */
test('every equation written in the text is true', () => {
  const skip = question('p-error').prompt;   // Nam's wrong working
  assert.ok(skip.vi.includes('= 5 000 × 2'));
  let n = 0;
  function walk(v, path) {
    if (v === null || typeof v !== 'object') return;
    if (typeof v.vi === 'string' && typeof v.en === 'string' && v !== skip) {
      for (const lang of ['vi', 'en']) {
        for (const run of v[lang].match(/[\d(][\d ()+−×:÷=]*[\d)]/g) || []) {
          if (!run.includes('=')) continue;
          const parts = run.split('=').map((p) => p.replace(/^[^\d(]+|[^\d)]+$/g, '').trim()).filter(Boolean);
          if (parts.length < 2) continue;
          const vals = parts.map((p) => ev(p));
          for (const x of vals) assert.equal(x, vals[0], path + '.' + lang + ': ' + run);
          n++;
        }
      }
    }
    for (const [k, c] of Object.entries(v)) if (k !== 'svg') walk(c, path + '.' + k);
  }
  walk(lesson, 'lesson');
  assert.ok(n > 30, 'checked ' + n + ' equations');
});

/* ---------- pictures draw exactly what the words count ---------- */
test('pictures draw exactly the pens, notebooks and boxes their words count', () => {
  const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
  const chain = (start) => steps.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(start)).items;
  const hook = steps.hook.figure.svg;
  deq([count(hook, 'pen'), count(hook, 'book')], [1, 2], 'hook: 1 pen + 2 notebooks');
  const [m1, m2, m3] = chain('Có cộng và nhân');
  deq([count(m1.svg, 'pen'), count(m1.svg, 'book'), count(m1.svg, 'box')], [1, 2, 2], '2 000 (pen) + 3 000 × 2 (2 notebooks), two coloured boxes');
  assert.ok(/data-from="2" data-to="4"/.test(m1.svg), 'the orange box goes round 3 000 × 2');
  for (const it of [m2, m3]) assert.equal(count(it.svg, 'box'), 2, 'the part done first and its result');
  assert.ok(/data-from="2" data-to="4"/.test(m2.svg));
  const [b1, b2, b3] = chain('Có ngoặc');
  deq([count(b1.svg, 'pen'), count(b1.svg, 'book')], [2, 2], '(2 000 + 3 000) × 2: 2 sets of a pen and a notebook');
  assert.ok(/data-from="0" data-to="4"/.test(b2.svg), 'the box goes round the whole bracket');
  assert.ok(b3.svg.includes('>10 000<'));
  const cmp = steps.why.blocks.find((b) => b.type === 'figure' && b.svg.includes('class="pen"')).svg;
  deq([count(cmp, 'pen'), count(cmp, 'book')], [1 + 2, 2 + 2], 'top: 1 pen 2 notebooks; bottom: 2 pens 2 notebooks');
  assert.ok(cmp.includes('>8 000<') && cmp.includes('>10 000<'));
  const [l1, , l3] = chain('Phép tính cùng loại');
  assert.ok(/data-from="0" data-to="2"/.test(l1.svg) && /data-from="0" data-to="2"/.test(l3.svg), 'left part boxed first');
  assert.ok(l3.svg.includes('>45 000<'));
  const shop = steps.apply.figure.svg;
  deq([count(shop, 'ruler'), count(shop, 'pen')], [1, 1]);
  // every number in a picture line is space-grouped and none is drawn below 22 in a 400-wide card
  for (const svg of [hook, m1.svg, m2.svg, b1.svg, b2.svg, cmp, shop, steps.summary.figure.svg]) {
    assert.match(svg, /viewBox="0 0 400 /);
    for (const size of (svg.match(/font-size="(\d+)"/g) || []).map((s) => +s.match(/\d+/)[0])) assert.ok(size >= 17, 'font ' + size);
    for (const t of (svg.match(/<text class="vi"[^>]*font-size="(\d+)"/g) || [])) assert.ok(+t.match(/font-size="(\d+)"/)[1] >= 22, t);
  }
});

/* ---------- the two skills (registered in js/skill-map.js by the owner) ---------- */
const SKILLS = {
  mixed: ['c-mixed', 'm3-exp-check-two-kids', 'p-first', 'p-mixed', 'p-error', 'a-shop', 'a-connect', 'm3-exp-apply-bar-snacks', 'p-expr-sort'],
  'brackets-left': ['c-brackets', 'c-left', 'p-left', 'p-brackets', 'p-whatif', 'p-order', 'a-sets', 'a-write', 'a-own']
};
test('every question belongs to one of the two skills, each with a start check and enough questions', () => {
  const all = Object.values(SKILLS).flat();
  deq([...all].sort(), questions.map((q) => q.id).sort());
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const [skill, ids] of Object.entries(SKILLS)) {
    assert.ok(ids.length >= 5, skill);
    assert.ok(ids[0].startsWith('c-') && question(ids[0]).type === 'mcq', skill + ': start check');
    assert.ok(ids.filter((x) => x.startsWith('p-')).length >= 3, skill + ': a practice session');
  }
});

/* ---------- registration, words, numbers ---------- */
test('validator, manifest (after the two prerequisites) and practice shape', () => {
  deq(Array.from(KL.validate.lesson(lesson)), []);
  const row = KL.nodes[id];
  assert.equal(row.grade, 3); assert.equal(row.subject, 'math'); assert.equal(row.owner, 'Claude');
  deq([...row.prerequisites], ['m3-ops-100000', 'm3-muldiv-100000']);
  for (const pre of row.prerequisites) assert.ok(KL.nodeOrder.indexOf(pre) < KL.nodeOrder.indexOf(id), pre + ' comes first');
  deq(steps.summary.links.map((l) => l.lesson), row.prerequisites.slice());
  assert.ok(steps.practice.questions.filter((q) => q.kind === 'compute').length <= 2);
  for (const k of ['find-error', 'what-if']) assert.ok(steps.practice.questions.some((q) => q.kind === k), k);
  assert.ok(steps.apply.questions.some((q) => q.kind === 'connect'));
});

test('grade-3 word limits (picture first)', () => {
  assert.ok(steps.why.blocks.length <= 14);
  for (const b of steps.why.blocks) {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= 20, b.text.vi);
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= 32, b.text.vi);
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= 22, b.question.prompt.vi);
    if (b.type === 'chain') for (const it of b.items) { assert.ok(it.svg); assert.ok(words(it.text.vi) <= 14, it.text.vi); }
  }
  for (const k of steps.summary.keyPoints) { assert.ok(k.svg); assert.ok(words(k.text.vi) <= 8, k.text.vi); }
  assert.ok(steps.why.blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length >= 2);
});

test('bilingual text: English without Vietnamese marks, numbers space-grouped and within 100 000', () => {
  const vn = (s) => /[đ\p{M}]/iu.test(s.normalize('NFD'));
  (function walk(v, path) {
    if (v === null || typeof v !== 'object') return;
    if (typeof v.vi === 'string' || typeof v.en === 'string') {
      for (const lang of ['vi', 'en']) {
        assert.ok(typeof v[lang] === 'string' && v[lang].trim(), path + '.' + lang);
        assert.ok(!/\d{4}/.test(v[lang]), path + '.' + lang + ': write big numbers in groups of three (12 000): ' + v[lang]);
        for (const n of numbersIn(v[lang])) assert.ok(n <= 100000, path + ': ' + n);
      }
      assert.equal(vn(v.en), false, path + '.en: ' + v.en);
    }
    if (typeof v.svg === 'string') for (const t of v.svg.match(/<text class="en"[^>]*>[^<]*</g) || []) assert.equal(vn(t), false, path + ' svg: ' + t);
    for (const [k, c] of Object.entries(v)) walk(c, path + '.' + k);
  })(lesson, 'lesson');
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 3, idea only; see docs/spec-lop3/m3-expressions.md). */
test('nguồn mở đợt 3: segment diagrams to scale, two children, answers recomputed', () => {
  assert.equal(lesson.version, 5);
  const segs = (svg) => Array.from(svg.matchAll(/class="seg" data-value="(\d+)" x="[^"]+" y="[^"]+" width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  const bar = steps.why.blocks.find((b) => b.type === 'figure' && b.svg.includes('class="seg"'));
  deq(segs(bar.svg).map(([v]) => v), [2000, 3000, 3000]);
  segs(bar.svg).forEach(([v, w]) => assert.equal(w, v / 1000 * 44));
  assert.ok(bar.svg.includes('>3 000 × 2 = 6 000<') && bar.svg.includes('>2 000 + 6 000 = 8 000<'));
  assert.equal(3000 * 2, 6000); assert.equal(2000 + 6000, 8000);
  const kids = question('m3-exp-check-two-kids');
  assert.equal(kids.options.find((o) => o.correct).text.vi.slice(0, 7), 'An đúng');
  assert.equal(12000 - 2000 * 4, 4000); assert.equal((12000 - 2000) * 4, 40000);
  const snacks = question('m3-exp-apply-bar-snacks');
  deq(segs(snacks.figure.svg).map(([v]) => v), [10000, 4000, 4000, 4000]);
  const [[, wMilk], [, wSnack]] = segs(snacks.figure.svg);
  assert.ok(Math.abs(wMilk / wSnack - 10000 / 4000) < 0.03, 'milk : snack drawn as 10 000 : 4 000');
  assert.equal(snacks.options.find((o) => o.correct).text.vi, '10 000 + 4 000 × 3');
  assert.match(snacks.explain.vi, /= 22 000 đồng/); assert.equal(10000 + 4000 * 3, 22000);
  assert.ok(!/22 000/.test(snacks.figure.svg), 'the picture does not show the total');
});

test('luật 91: mọi chữ nằm trong ô chữ nhật SVG đều vừa bề rộng ô', () => {
  const svgs = [];
  (function walk(v, p) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string') svgs.push({ p, svg: v.svg });
    Object.keys(v).forEach((k) => walk(v[k], p + '.' + k));
  })(lesson, 'lesson');
  assert.ok(svgs.length > 0);
  const num = (tag, k) => { const mm = tag.match(new RegExp(k + '="([\\d.]+)"')); return mm ? +mm[1] : null; };
  const bad = [];
  svgs.forEach(({ p, svg }) => {
    const rects = [...svg.matchAll(/<rect\b[^>]*>/g)].map((x) => ({
      x: num(x[0], 'x') || 0, y: num(x[0], 'y') || 0, w: num(x[0], 'width') || 0, h: num(x[0], 'height') || 0,
      fill: (x[0].match(/fill="([^"]+)"/) || [])[1] || ''
    })).filter((r) => r.w > 0 && r.h > 0 && r.w < 380 && r.fill !== 'none');
    [...svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].forEach((x) => {
      const attrs = x[1], txt = x[2].replace(/<[^>]+>/g, '').trim();
      if (!txt) return;
      const tx = num(attrs, 'x'), ty = num(attrs, 'y'), fs = num(attrs, 'font-size');
      if (tx === null || ty === null || fs === null) return;
      const isEn = /\bclass="[^"]*\ben\b/.test(attrs);
      const box = rects.filter((r) => tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h)
        .sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!box) return;
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) bad.push(p + ': "' + txt + '" est=' + est.toFixed(1) + ' >= ' + (box.w - 16));
    });
  });
  assert.deepEqual(bad, [], bad.join('\n'));
});
