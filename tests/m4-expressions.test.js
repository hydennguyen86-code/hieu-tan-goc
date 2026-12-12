/* Pure model, picture counts and answers for the m4-expressions lesson (Toán 4, Biểu thức chứa chữ).
 * No Vietnamese wording is asserted: only numbers, structure, SVG counts and ids. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-expressions'] });
const M = KL.widgets['m4-expressions/value-machine'].model;
const lesson = KL.lessons['m4-expressions'];
const steps = lesson.steps;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const checkOf = (id) => whyChecks.find((q) => q.id === id);
const chains = steps.why.blocks.filter((b) => b.type === 'chain');
const figures = steps.why.blocks.filter((b) => b.type === 'figure');

/* ---------- reference evaluator, written independently of the model ---------- */
function refEval(text, vars) {
  const toks = [];
  const s = String(text).replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/:/g, '/');
  const re = /\s*(\d+|[a-wyz]|[-+*/()]|x)/gy;
  let mt;
  while ((mt = re.exec(s))) toks.push(mt[1] === 'x' ? '*' : mt[1]);
  let i = 0;
  const atom = () => {
    const t = toks[i++];
    if (t === '(') { const v = sum(); assert.equal(toks[i++], ')'); return v; }
    if (/^\d+$/.test(t)) return Number(t);
    assert.ok(t in vars, 'letter ' + t + ' has a value');
    return vars[t];
  };
  const prod = () => {
    let v = atom();
    while (toks[i] === '*' || toks[i] === '/') { const op = toks[i++]; const r = atom(); v = op === '*' ? v * r : v / r; }
    return v;
  };
  const sum = () => {
    let v = prod();
    while (toks[i] === '+' || toks[i] === '-') { const op = toks[i++]; const r = prod(); v = op === '+' ? v + r : v - r; }
    return v;
  };
  const v = sum();
  assert.equal(i, toks.length, 'all tokens consumed in ' + text);
  return v;
}

/* seeded random numbers so a failure is reproducible */
let seed = 20261203;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const int = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));

/* a random expression tree; each node renders itself with brackets only where the tree needs them (or sometimes extra) */
function genTree(depth) {
  if (depth === 0 || rnd() < 0.25) return rnd() < 0.55 ? { k: 'var', v: pick(['a', 'b', 'c']) } : { k: 'num', v: int(1, 12) };
  return { k: 'op', op: pick(['+', '+', '−', '×', '×', ':']), l: genTree(depth - 1), r: genTree(depth - 1) };
}
const PREC = { '+': 1, '−': 1, '×': 2, ':': 2 };
const SYMBOLS = [{ '+': '+', '−': '−', '×': '×', ':': ':' }, { '+': '+', '−': '-', '×': '*', ':': '/' }, { '+': '+', '−': '-', '×': 'x', ':': '÷' }];
function render(t, sym, parentOp, side) {
  if (t.k !== 'op') return String(t.v);
  const left = render(t.l, sym, t.op, 'l'), right = render(t.r, sym, t.op, 'r');
  let out = left + ' ' + sym[t.op] + ' ' + right;
  // brackets are needed when the child binds looser, or equally on the right of - and : (left-to-right rule)
  const need = parentOp && (PREC[t.op] < PREC[parentOp] || (PREC[t.op] === PREC[parentOp] && side === 'r' && (parentOp === '−' || parentOp === ':' || t.op === '−' || t.op === ':')));
  return need ? '(' + out + ')' : out;
}
/* value with every sub-result kept a non-negative whole number (the model works on school numbers) */
function treeValue(t, vars) {
  if (t.k === 'num') return t.v;
  if (t.k === 'var') return vars[t.v];
  const l = treeValue(t.l, vars), r = treeValue(t.r, vars);
  if (l === null || r === null) return null;
  if (t.op === '+') return l + r;
  if (t.op === '−') return l - r >= 0 ? l - r : null;
  if (t.op === '×') return l * r;
  return r !== 0 && l % r === 0 ? l / r : null;
}

/* ---------- pure model ---------- */
test('constants and expression table', () => {
  assert.equal(M.MIN, 1);
  assert.equal(M.MAX, 10);
  const ids = M.EXPRS.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, 'unique expression ids');
  assert.deepEqual([...M.EXPRS.map((e) => e.text)], ['5 + a', 'a + b', 'a + b + c', 'a × 4', '(a + b) × 2', 'a + b × 2']);
  for (const e of M.EXPRS) {
    assert.equal(M.exprText(e.id), e.text);
    assert.equal(M.exprText(e.text), e.text, 'a text passes through');
  }
  assert.deepEqual([...M.lettersOf('five-plus-a')], ['a']);
  assert.deepEqual([...M.lettersOf('a-plus-b')], ['a', 'b']);
  assert.deepEqual([...M.lettersOf('a-plus-b-plus-c')], ['a', 'b', 'c']);
  assert.deepEqual([...M.lettersOf('square')], ['a']);
  assert.deepEqual([...M.lettersOf('rect')], ['a', 'b']);
  assert.deepEqual([...M.lettersOf('rect-no-brackets')], ['a', 'b']);
  assert.deepEqual([...M.lettersOf('12 − 3')], []);
  assert.equal(M.clamp(-4), 1);
  assert.equal(M.clamp(0), 1);
  assert.equal(M.clamp(6), 6);
  assert.equal(M.clamp(11), 10);
  assert.equal(M.clamp(999), 10);
});

test('the worked example of the model: (a + b) × 2 with a = 5, b = 3', () => {
  assert.deepEqual([...M.steps('rect', { a: 5, b: 3 })], ['(a + b) × 2', '(5 + 3) × 2', '8 × 2', '16']);
  assert.equal(M.line('rect', { a: 5, b: 3 }), '(a + b) × 2 = (5 + 3) × 2 = 8 × 2 = 16');
  assert.equal(M.substitute('rect', { a: 5, b: 3 }), '(5 + 3) × 2');
  assert.deepEqual([...M.trace('rect', { a: 5, b: 3 }).map((s) => s.kind)], ['start', 'substitute', 'brackets', 'muldiv']);
  assert.deepEqual([...M.steps('rect-no-brackets', { a: 5, b: 3 })], ['a + b × 2', '5 + 3 × 2', '5 + 6', '11']);
  assert.deepEqual([...M.trace('rect-no-brackets', { a: 5, b: 3 }).map((s) => s.kind)], ['start', 'substitute', 'muldiv', 'addsub']);
  assert.deepEqual([...M.steps('five-plus-a', { a: 3 })], ['5 + a', '5 + 3', '8']);
  assert.deepEqual([...M.steps('a-plus-b-plus-c', { a: 2, b: 3, c: 4 })], ['a + b + c', '2 + 3 + 4', '5 + 4', '9']);
  assert.deepEqual([...M.steps('12 − 3 + 4')], ['12 − 3 + 4', '9 + 4', '13'], 'no letters: no substitute line');
  assert.deepEqual([...M.steps('7')], ['7']);
});

test('tokenize and format accept SGK and ASCII symbols', () => {
  assert.deepEqual([...M.tokenize('(a + b) × 2')], ['(', 'a', '+', 'b', ')', '×', 2]);
  assert.deepEqual([...M.tokenize('20 - a * 2')], [20, '−', 'a', '×', 2]);
  assert.deepEqual([...M.tokenize('20 − a x 2')], [20, '−', 'a', '×', 2]);
  assert.deepEqual([...M.tokenize('12 ÷ 3')], [12, ':', 3]);
  assert.deepEqual([...M.tokenize('12 / 3')], [12, ':', 3]);
  assert.deepEqual([...M.tokenize('12 : 3')], [12, ':', 3]);
  assert.deepEqual([...M.tokenize('(12+3)*2')], ['(', 12, '+', 3, ')', '×', 2]);
  assert.throws(() => M.tokenize('3 ? 4'));
  assert.equal(M.format(M.tokenize('( 5+3 )*2')), '(5 + 3) × 2');
});

test('substitute throws when a letter has no number', () => {
  assert.throws(() => M.substitute('five-plus-a', {}));
  assert.throws(() => M.substitute('five-plus-a', { b: 3 }));
  assert.throws(() => M.substitute('rect', { a: 5 }), 'b is missing');
  assert.throws(() => M.substitute('five-plus-a', { a: '3' }), 'a string is not a number');
  assert.throws(() => M.substitute('five-plus-a', { a: NaN }));
  assert.throws(() => M.substitute('five-plus-a', { a: Infinity }));
  assert.throws(() => M.substitute('five-plus-a'));
  assert.throws(() => M.evaluate('a + b', { a: 1 }));
  assert.doesNotThrow(() => M.substitute('5 + 3', {}), 'no letters need no values');
});

test('operator precedence and brackets: fixed cases against hand-checked values', () => {
  const cases = [
    ['a + b × 2', { a: 5, b: 3 }, 11],
    ['(a + b) × 2', { a: 5, b: 3 }, 16],
    ['20 − a × 2', { a: 3 }, 14],
    ['(20 − a) × 2', { a: 3 }, 34],
    ['15 − a', { a: 3 }, 12],
    ['a + 1 × 3', { a: 3 }, 6],
    ['(a + 1) × 3', { a: 3 }, 12],
    ['a × 5', { a: 3 }, 15],
    ['a + 9', { a: 3 }, 12],
    ['a : 2 + 1', { a: 8 }, 5],
    ['a : (2 + 2)', { a: 8 }, 2],
    ['a × 4 : 2', { a: 3 }, 6],
    ['a : 3 × 2', { a: 9 }, 6],
    ['a : 3 × 2', { a: 6 }, 4],
    ['12 − a − 2', { a: 3 }, 7],
    ['12 − (a − 2)', { a: 3 }, 11],
    ['12 − (a + 2)', { a: 3 }, 7],
    ['a × (b + 1) − 2', { a: 3, b: 4 }, 13],
    ['((a + b) × 2 + 1) × 3', { a: 1, b: 2 }, 21],
    ['(a + 0)', { a: 4 }, 4]
  ];
  for (const [text, vars, want] of cases) {
    assert.equal(M.evaluate(text, vars), want, text + ' ' + JSON.stringify(vars));
    assert.equal(refEval(text, vars), want, 'reference agrees on ' + text);
  }
  assert.notEqual(M.evaluate('a + b × 2', { a: 5, b: 3 }), M.evaluate('(a + b) × 2', { a: 5, b: 3 }));
});

test('the model agrees with a reference evaluator on many random expressions and every symbol style', () => {
  let checked = 0, tries = 0;
  while (checked < 600 && tries++ < 20000) {
    const tree = genTree(int(1, 3));
    const vars = { a: int(1, 10), b: int(1, 10), c: int(1, 10) };
    const want = treeValue(tree, vars);
    if (want === null || tree.k !== 'op') continue;
    const sym = pick(SYMBOLS);
    const text = render(tree, sym, null, null);
    assert.equal(refEval(text, vars), want, 'reference vs tree: ' + text);
    const got = M.evaluate(text, vars);
    assert.equal(got, want, `${text} with ${JSON.stringify(vars)}`);
    // every other symbol style gives the same value
    for (const other of SYMBOLS) assert.equal(M.evaluate(render(tree, other, null, null), vars), want, 'symbol style of ' + text);
    // the steps: first = the text as written, last = the value, and every line has the same value
    const lines = M.steps(text, vars);
    assert.equal(lines[0], M.format(M.tokenize(text)));
    assert.equal(lines[lines.length - 1], String(want));
    for (const line of lines.slice(M.lettersOf(text).length ? 1 : 0)) {
      assert.equal(refEval(line, vars), want, `line "${line}" of ${text}`);
    }
    // each calculation line is no longer than the one before (something was calculated)
    const count = (l) => M.tokenize(l).length;
    for (let i = 1; i < lines.length; i++) {
      if (i === 1 && M.lettersOf(text).length) assert.equal(count(lines[1]), count(lines[0]), 'substituting keeps the shape');
      else assert.ok(count(lines[i]) < count(lines[i - 1]), `shrinks: "${lines[i - 1]}" -> "${lines[i]}"`);
    }
    // no letters left after the substitution line
    for (const line of lines.slice(1)) assert.ok(!M.tokenize(line).some((t) => typeof t === 'string' && /[a-z]/.test(t)), 'no letters in ' + line);
    assert.equal(M.line(text, vars), lines.join(' = '));
    checked++;
  }
  assert.equal(checked, 600);
});

test('precedence families over every number the machine allows (1..10)', () => {
  for (let a = M.MIN; a <= M.MAX; a++) {
    assert.equal(M.evaluate('five-plus-a', { a }), 5 + a);
    assert.equal(M.evaluate('square', { a }), a * 4);
    assert.equal(M.evaluate('20 − a × 2', { a }), 20 - a * 2);
    assert.equal(M.evaluate('15 − a', { a }), 15 - a);
    assert.equal(M.evaluate('a × 6 : 3', { a }), a * 2);
    assert.equal(M.evaluate('a + 12 : 4', { a }), a + 3);
    assert.equal(M.evaluate('(a + 8) : 2 + 1', { a: a * 2 }), (a * 2 + 8) / 2 + 1);
    for (let b = M.MIN; b <= M.MAX; b++) {
      assert.equal(M.evaluate('a-plus-b', { a, b }), a + b);
      assert.equal(M.evaluate('rect', { a, b }), (a + b) * 2);
      assert.equal(M.evaluate('rect-no-brackets', { a, b }), a + b * 2);
      assert.equal(M.evaluate('a + b × 2', { a, b }), a + b * 2);
      assert.equal(M.evaluate('a × b + 2', { a, b }), a * b + 2);
      assert.equal(M.evaluate('(a + b) × 2 − a', { a, b }), (a + b) * 2 - a);
      assert.equal(M.evaluate('a × b : b', { a, b }), a);
      for (let c = M.MIN; c <= M.MAX; c += 3) assert.equal(M.evaluate('a-plus-b-plus-c', { a, b, c }), a + b + c);
    }
  }
});

test('perimeters, matchsticks and the open fence', () => {
  for (let a = M.MIN; a <= M.MAX; a++) {
    assert.equal(M.perimeterSquare(a), a * 4, 'square ' + a);
    assert.equal(M.matches(a), 1 + a * 3, 'matches ' + a);
    for (let b = M.MIN; b <= M.MAX; b++) {
      assert.equal(M.perimeterRect(a, b), (a + b) * 2, `rect ${a}x${b}`);
      assert.equal(M.perimeterRect(a, b), M.perimeterRect(b, a));
      const f = M.fenceSides(a, b);
      assert.deepEqual({ ...f }, { top: a, left: b, right: b, bottom: 0, total: a + b * 2 }, `fence ${a}x${b}`);
      assert.equal(f.total, f.top + f.left + f.right + f.bottom);
      assert.equal(M.perimeterRect(a, b) - f.total, a, 'the missing long side is a');
    }
  }
  assert.equal(M.matches(1), 4);
  assert.equal(M.matches(2), 7);
  assert.equal(M.matches(3), 10);
  assert.equal(M.matches(4), 13);
  assert.equal(M.matches(5), 16);
});

/* ---------- SVG ---------- */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
function counts(figure, name, expected) {
  assert.equal(typeof figure?.svg, 'string', name + ' has an SVG');
  for (const [cls, n] of Object.entries(expected)) assert.equal(count(figure.svg, cls), n, `${name}: ${cls}`);
}
/* the count of every counted class; "ids" in expected are the ones that must be exactly this, others are not checked */

test('model picture helpers draw exactly what they say', () => {
  for (let k = 0; k <= 12; k++) assert.equal(count(M.applesSvg(100, 100, k), 'apple'), k, k + ' apples');
  assert.equal(count(M.appleSvg(10, 10), 'apple'), 1);
  const closed = M.bagSvg(100, 100, 'a', null), open = M.bagSvg(100, 100, 'b', 4);
  assert.equal(count(closed, 'bag') + count(open, 'bag'), 2);
  assert.match(closed, /class="bag" data-letter="a"/);
  assert.match(open, /class="bag" data-letter="b"/);
  assert.equal(count(closed, 'apple'), 0, 'a closed bag shows no apples');
  assert.equal(count(open, 'apple'), 4);
  for (let w = 1; w <= 6; w++) for (let h = 1; h <= 6; h++) {
    assert.equal(count(M.gridSvg(0, 0, 20, w, h, { border: 'none' }), 'cell'), w * h);
    const all = M.gridSvg(0, 0, 20, w, h, { border: 'all' }), fence = M.gridSvg(0, 0, 20, w, h, { border: 'fence' });
    assert.equal(count(all, 'edge-on'), 4); assert.equal(count(all, 'edge-off'), 0);
    assert.equal(count(fence, 'edge-on'), 3); assert.equal(count(fence, 'edge-off'), 1);
    assert.equal(count(M.shapeSvg(w, h, { x: 0, y: 0, w: 200, h: 200 }).svg, 'cell'), w * h);
  }
  assert.equal(count(M.matchSvg(0, 0, 30, 0), 'match'), 1);
});

test('matchstick rows: data-n = n draws exactly matches(n) sticks', () => {
  for (let n = 1; n <= M.MAX; n++) {
    const svg = M.matchRowSvg(n, 10, 10, 40);
    assert.equal(count(svg, 'match-row'), 1);
    assert.match(svg, new RegExp('class="match-row" data-n="' + n + '"'));
    assert.equal(count(svg, 'match'), M.matches(n), n + ' squares');
  }
});

test('every matchstick row in the lesson has data-n sticks of 1 + n × 3', () => {
  let rows = 0;
  const all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? v : v)); // keep the svg strings
  const svgs = [];
  (function walk(o) { if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === 'svg' && typeof v === 'string') svgs.push(v); else walk(v); } })(lesson);
  assert.ok(all.length > 0 && svgs.length > 10, 'the lesson has figures');
  for (const svg of svgs) {
    const parts = svg.split('<g class="match-row"').slice(1);
    for (const part of parts) {
      const n = Number(/^ data-n="(\d+)"/.exec(part)[1]);
      const upToNext = part; // each row segment ends where the next begins
      assert.equal(count(upToNext, 'match'), M.matches(n), 'row of ' + n);
      rows++;
    }
  }
  assert.ok(rows >= 4, 'rows found: ' + rows);
});

test('widget pictures: every expression at several numbers', () => {
  for (let a = 1; a <= 10; a += 3) for (let b = 1; b <= 10; b += 3) for (let c = 1; c <= 10; c += 4) {
    const v = { a, b, c };
    assert.equal(count(M.pictureSvg('five-plus-a', v), 'apple'), 5 + a);
    assert.equal(count(M.pictureSvg('five-plus-a', v), 'bag'), 1);
    assert.equal(count(M.pictureSvg('a-plus-b', v), 'apple'), a + b);
    assert.equal(count(M.pictureSvg('a-plus-b', v), 'bag'), 2);
    assert.equal(count(M.pictureSvg('a-plus-b-plus-c', v), 'apple'), a + b + c);
    assert.equal(count(M.pictureSvg('a-plus-b-plus-c', v), 'bag'), 3);
    assert.equal(count(M.pictureSvg('square', v), 'cell'), a * a);
    assert.equal(count(M.pictureSvg('square', v), 'edge-on'), 4);
    assert.equal(count(M.pictureSvg('rect', v), 'cell'), a * b);
    assert.equal(count(M.pictureSvg('rect', v), 'edge-on'), 4);
    const fence = M.pictureSvg('rect-no-brackets', v);
    assert.equal(count(fence, 'cell'), a * b);
    assert.equal(count(fence, 'edge-on'), 3);
    assert.equal(count(fence, 'edge-off'), 1);
  }
  assert.throws(() => M.pictureSvg('nope', { a: 1 }));
});

test('pictures in step 3 (why) count what the numbers say', () => {
  assert.equal(chains.length, 3);
  const [bags, sticks, perimeter] = chains.map((c) => c.items);
  assert.equal(bags.length, 5);
  counts(bags[0], 'bag chain 1', { apple: 5, bag: 1 });
  counts(bags[1], 'bag chain 2', { apple: 5 + 3, bag: 1 });
  counts(bags[2], 'bag chain 3', { apple: 5 + 7, bag: 1 });
  assert.equal(bags[1].svg.includes('data-letter="a"'), true);
  counts(bags[3], 'bag chain 4 (table)', { apple: 0, bag: 0 });
  counts(bags[4], 'bag chain 5', { apple: 2 + 3 + 4, bag: 3 });
  for (const letter of ['a', 'b', 'c']) assert.equal(bags[4].svg.includes('data-letter="' + letter + '"'), true, 'bag ' + letter);

  assert.equal(sticks.length, 4);
  counts(sticks[0], 'matches 1', { match: M.matches(1) + M.matches(2) + M.matches(3), 'match-row': 3 });
  assert.equal(M.matches(1) + M.matches(2) + M.matches(3), 21);
  assert.deepEqual([...sticks[0].svg.matchAll(/class="match-row" data-n="(\d+)"/g)].map((x) => Number(x[1])), [1, 2, 3]);
  counts(sticks[1], 'matches 2', { match: 13, 'match-row': 1 });
  counts(sticks[2], 'matches 3', { match: 13, 'match-row': 1 });
  assert.equal(M.matches(4), 13);
  assert.match(sticks[1].svg, /data-n="4"/);
  assert.match(sticks[2].svg, /data-n="4"/);
  counts(sticks[3], 'matches 4 (steps)', { match: 0 });

  assert.equal(perimeter.length, 4);
  counts(perimeter[0], 'perimeter square 3', { cell: 9, 'edge-on': 4, 'edge-off': 0 });
  counts(perimeter[1], 'perimeter square a', { cell: 16, 'edge-on': 4, 'edge-off': 0 });
  counts(perimeter[2], 'perimeter rect 5x3', { cell: 15, 'edge-on': 4, 'edge-off': 0 });
  counts(perimeter[3], 'perimeter rect a x b', { cell: 15, 'edge-on': 4, 'edge-off': 0 });

  assert.equal(figures.length, 2);
  counts(figures[0], 'two 5x3 rectangles: open fence and full perimeter', { cell: 30, 'edge-on': 7, 'edge-off': 1 });
  counts(figures[1], '5 x a with a = 3', { plate: 3, apple: 5 * 3 });
});

test('questions and summary figures', () => {
  counts(checkOf('c-rect').figure, 'c-rect', { cell: 6 * 2, 'edge-on': 4, 'edge-off': 0 });
  counts(steps.summary.figure, 'summary', { apple: 3, bag: 1, cell: 17, 'edge-on': 8 });
  counts(applyOf('a-fence').figure, 'a-fence', { cell: 8 * 5, 'edge-on': 4, 'edge-off': 0 });
  counts(practiceOf('p-matches').figure, 'p-matches', { match: 13, 'match-row': 1 });
  assert.match(practiceOf('p-matches').figure.svg, /data-n="4"/);
  for (const card of steps.review.cards) if (card.figure) assert.equal(typeof card.figure.svg, 'string', 'review figure ' + card.id);
});

/* ---------- answers ---------- */
function mcqOf(q) {
  assert.equal(q.type, 'mcq', q.id);
  assert.ok(q.options.length >= 3, q.id + ' has options');
  assert.equal(q.options.filter((o) => o.correct).length, 1, q.id + ' has exactly one correct option');
  for (const o of q.options) {
    assert.equal(typeof o.text, 'object', q.id + ' option text is bilingual');
    assert.ok(o.text.vi && o.text.en, q.id + ' option has both languages');
    assert.ok(o.feedback && o.feedback.vi && o.feedback.en, `${q.id}: option "${o.text.en}" has feedback in both languages`);
  }
  const texts = q.options.map((o) => o.text.en);
  assert.equal(new Set(texts).size, texts.length, q.id + ' options are different');
  return q;
}
const firstNumber = (o) => Number(/-?\d+/.exec(o.text.en)[0]);
const correct = (q) => firstNumber(q.options.find((o) => o.correct));
const allMcq = [...whyChecks, ...steps.practice.questions.filter((q) => q.type === 'mcq'), ...steps.apply.questions.filter((q) => q.type === 'mcq')];

test('every multiple-choice question has one correct option and feedback on every wrong one', () => {
  assert.equal(allMcq.length, 2 + 5 + 4);   // + m4-ex-whatif-matches, m4-ex-apply-shop (nguồn mở đợt 3)
  allMcq.forEach(mcqOf);
  const ids = [...whyChecks, ...steps.practice.questions, ...steps.apply.questions].map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
});

test('the hook: three answers, the open one is correct', () => {
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 2);
  // both children are right because a can be 3 (5 + 3 = 8) and 7 (5 + 7 = 12)
  assert.equal(M.evaluate('five-plus-a', { a: 3 }), 8);
  assert.equal(M.evaluate('five-plus-a', { a: 7 }), 12);
  counts(steps.hook.figure, 'hook', { apple: 0, bag: 0 });
});

test('numeric answers come from the model', () => {
  assert.equal(correct(checkOf('c-value')), M.evaluate('five-plus-a', { a: 4 }));
  assert.equal(correct(checkOf('c-value')), 9);
  assert.equal(correct(checkOf('c-rect')), M.perimeterRect(6, 2));
  assert.equal(correct(checkOf('c-rect')), 16);
  assert.equal(correct(practiceOf('p-abc')), M.evaluate('a-plus-b-plus-c', { a: 2, b: 5, c: 4 }));
  assert.equal(correct(practiceOf('p-abc')), 11);
  assert.equal(correct(practiceOf('p-53')), M.evaluate('5 × a', { a: 3 }));
  assert.equal(correct(practiceOf('p-53')), 15);
  assert.equal(correct(practiceOf('p-whatif')), M.perimeterSquare(7) - M.perimeterSquare(6));
  assert.equal(correct(practiceOf('p-whatif')), 4);
  assert.equal(correct(applyOf('a-fence')), M.perimeterRect(8, 5));
  assert.equal(correct(applyOf('a-fence')), 26);
  assert.equal(correct(applyOf('a-frame')), M.perimeterSquare(15));
  assert.equal(correct(applyOf('a-frame')), 60);
});

test('wrong options of the number questions are the classic mistakes, never the right value', () => {
  // c-value 5 + a, a = 4: 54 is glued digits, 20 is 5 × 4
  const values = (q) => q.options.map((o) => o.text.en);
  assert.ok(values(checkOf('c-value')).includes('54'));
  assert.ok(values(checkOf('c-value')).includes('20'));
  // c-rect: (6 + 2) × 2 = 16; 10 = 6 + 2 × 2; 12 = 6 × 2; 8 = 6 + 2
  const rect = values(checkOf('c-rect')).map((t) => Number(/\d+/.exec(t)[0]));
  assert.ok(rect.includes(M.evaluate('6 + 2 × 2')) && rect.includes(6 * 2) && rect.includes(6 + 2));
  // a-fence: 8 + 5 × 2 = 18 is the "forgot brackets" answer
  const fence = values(applyOf('a-fence')).map((t) => Number(/\d+/.exec(t)[0]));
  assert.ok(fence.includes(M.fenceSides(8, 5).total) && fence.includes(8 * 5) && fence.includes(8 + 5));
  // p-error: Lan wrote 7 + 3 × 2 = 13 but the right line is (7 + 3) × 2 = 20
  assert.equal(M.evaluate('7 + 3 × 2'), 13);
  assert.equal(M.evaluate('(a + b) × 2', { a: 7, b: 3 }), 20);
  // p-53: 5 × a with a = 3
  const p53 = values(practiceOf('p-53'));
  assert.ok(p53.includes('53') && p53.includes('8'));
  // a-frame: a × 4 with a = 15
  const frame = values(applyOf('a-frame')).map((t) => Number(/\d+/.exec(t)[0]));
  assert.ok(frame.includes(15 * 2) && frame.includes(15 + 4) && frame.includes(15 * 15));
});

test('p-error: the worked correction in the lesson matches the model', () => {
  const q = practiceOf('p-error');
  mcqOf(q);
  const right = q.options.find((o) => o.correct).feedback.en;
  assert.ok(right.includes(M.line('(7 + 3) × 2')) || right.includes('(7 + 3) × 2 = 10 × 2 = 20'), right);
});

test('p-classify: every item sits in the bucket the model says when a = 3', () => {
  const q = practiceOf('p-classify');
  assert.equal(q.type, 'classify');
  const ids = q.buckets.map((b) => b.id);
  assert.deepEqual([...ids], ['twelve', 'other']);
  assert.ok(q.items.length >= 6);
  let twelve = 0, other = 0;
  for (const item of q.items) {
    const expr = item.text.en;
    const want = M.evaluate(expr, { a: 3 }) === 12 ? 'twelve' : 'other';
    assert.equal(item.bucket, want, `${expr} with a = 3 = ${M.evaluate(expr, { a: 3 })}`);
    assert.equal(refEval(expr, { a: 3 }) === 12 ? 'twelve' : 'other', want, 'reference agrees on ' + expr);
    assert.ok(item.feedback.vi && item.feedback.en, expr + ' has feedback');
    assert.equal(item.text.vi, item.text.en, 'an expression reads the same in both languages');
    item.bucket === 'twelve' ? twelve++ : other++;
  }
  assert.ok(twelve >= 2 && other >= 2, 'both buckets are used');
});

test('p-steps: the order is the model steps for (a + b) × 2 with a = 4, b = 6', () => {
  const q = practiceOf('p-steps');
  assert.equal(q.type, 'order');
  const want = M.steps('rect', { a: 4, b: 6 });
  assert.deepEqual([...want], ['(a + b) × 2', '(4 + 6) × 2', '10 × 2', '20']);
  assert.deepEqual([...q.items.map((i) => i.text.en)], [...want], 'items are listed in the right order');
  assert.deepEqual([...q.items.map((i) => i.text.vi)], [...want]);
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('p-matches: numeric 16, no tolerance, equals matches(5), each mistake is distinct and wrong', () => {
  const q = practiceOf('p-matches');
  assert.equal(q.type, 'numeric');
  assert.equal(q.answer, M.matches(5));
  assert.equal(q.answer, 16);
  assert.equal(q.tolerance, 0);
  assert.ok(q.commonErrors.length >= 2);
  const seen = new Set();
  for (const e of q.commonErrors) {
    assert.notEqual(e.value, q.answer, 'a common error is not the answer');
    assert.ok(!seen.has(e.value), 'distinct common error ' + e.value);
    seen.add(e.value);
    assert.ok(e.feedback.vi && e.feedback.en, 'feedback for ' + e.value);
  }
  assert.ok(seen.has(M.evaluate('(1 + n) × 3', { n: 5 })), 'brackets-first mistake 18');
  assert.ok(seen.has(5 * 3), 'forgot the first stick: 15');
  assert.ok(q.wrongFeedback.vi && q.wrongFeedback.en);
});

test('the lesson text quotes only values the model gives (numbers in explanations)', () => {
  // every "x = y" calculation line in an English explain/feedback that has letters-free arithmetic must be right
  const texts = [];
  (function walk(o) { if (o && typeof o === 'object') for (const v of Object.values(o)) { if (v && typeof v.en === 'string') texts.push(v.en); else walk(v); } })(lesson);
  let checked = 0;
  for (const t of texts) {
    for (const m of t.matchAll(/(\(?\d+(?:\s*[+−×:-]\s*\(?\d+\)?)+)\s*=\s*(\d+)(?![\d.]*\s*[+−×:])/g)) {
      const expr = m[1].replace(/^\((?=[^)]*$)/, '');
      if (/\(/.test(expr) !== /\)/.test(expr)) continue; // an unbalanced piece of a longer line
      assert.equal(M.evaluate(expr), Number(m[2]), `"${m[0]}" in: ${t}`);
      checked++;
    }
  }
  assert.ok(checked > 10, 'calculations checked: ' + checked);
});

/* ---------- explore ---------- */
test('every explore task id is one the widget ticks, and every tick is a task', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', 'm4-expressions', 'widgets.js'), 'utf8');
  const ticked = new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]));
  const tasks = steps.explore.tasks;
  assert.ok(tasks.length >= 3);
  const ids = tasks.map((t) => t.id);
  assert.equal(new Set(ids).size, ids.length, 'unique task ids');
  assert.deepEqual([...ids].sort(), [...ticked].sort());
  for (const t of tasks) assert.equal(t.auto, true, t.id + ' is ticked by the widget');
  assert.equal(steps.explore.widget, 'm4-expressions/value-machine');
  assert.equal(typeof KL.widgets[steps.explore.widget], 'function');
});

test('the explore tasks can be reached with the model numbers', () => {
  assert.equal(M.perimeterRect(5, 3), 16, 'task rect-16');
  assert.equal(M.fenceSides(5, 3).total, 11, 'task fence-11');
  assert.equal(M.perimeterSquare(6), 24, 'task square-24 (a = 6 is within 1..10)');
  const reachable = [];
  for (let a = M.MIN; a <= M.MAX; a++) if (M.perimeterSquare(a) === 24) reachable.push(a);
  assert.deepEqual(reachable, [6]);
  const values = new Set();
  for (let a = M.MIN; a <= M.MAX; a++) values.add(M.evaluate('five-plus-a', { a }));
  assert.ok(values.size >= 3, 'task many-values needs 3 different values');
});

test('lesson metadata', () => {
  assert.equal(lesson.id, 'm4-expressions');
  assert.deepEqual(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.ok(steps.review.cards.length >= 5);
  for (const k of ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']) assert.ok(steps[k]);
});

/* Đợt nguồn mở 3 (Illustrative Mathematics K–5, Grade 4, CC BY 4.0, chỉ lấy ý): m4-ex-whatif-matches (bước 5, đổi n của p-matches)
 * và m4-ex-apply-shop (bước 6, 3 quyển vở giá a nghìn + bút 12 nghìn, a = 8). */
test('nguồn mở đợt 3: 1 + n × 3 for n = 6 is 19; 3 notebooks at 8 thousand plus a 12 thousand pen cost 36 thousand', () => {
  assert.equal(lesson.version, 2);
  const sizes = (svg) => [...svg.matchAll(/<text([^>]*)>/g)].filter((t) => !/class="en"/.test(t[1]))
    .map((t) => +t[1].match(/font-size="([\d.]+)"/)[1]);
  const val = (t) => Number(t.replace(/\D/g, ''));

  const w = practiceOf('m4-ex-whatif-matches');
  assert.equal(w.kind, 'what-if');
  const pr = steps.practice.questions;
  assert.equal(pr.indexOf(w), pr.findIndex((x) => x.id === 'p-matches') + 1, 'after p-matches');
  assert.ok(pr.length <= 8);
  assert.ok(pr.filter((x) => x.kind === 'compute').length <= 2);
  assert.equal(practiceOf('p-matches').answer, 1 + 5 * 3);
  const right = w.options.find((o) => o.correct);
  assert.equal(w.options.filter((o) => o.correct).length, 1);
  assert.equal(val(right.text.vi), 1 + 6 * 3);
  JSON.parse(JSON.stringify(w.options.filter((o) => !o.correct).map((o) => val(o.text.vi))))
    .forEach((v) => assert.ok([(1 + 6) * 3, 16 + 4].includes(v), 'wrong option ' + v));
  assert.match(w.figure.svg, />→  1 \+ 5 × 3 = 16</);
  assert.match(w.figure.svg, />→  1 \+ 6 × 3 = \?</);
  assert.doesNotMatch(w.figure.svg, />19</, 'the new value is not shown');
  sizes(w.figure.svg).forEach((s) => assert.ok(s >= 22, 'font ' + s));

  const a = applyOf('m4-ex-apply-shop');
  assert.equal(a.kind, 'real-world');
  const ap = steps.apply.questions;
  assert.equal(ap.indexOf(a), ap.findIndex((x) => x.id === 'a-ticket') + 1, 'after a-ticket');
  assert.ok(ap.filter((x) => x.type !== 'open').length <= 5);
  assert.equal(a.options.filter((o) => o.correct).length, 1);
  assert.equal(val(a.options.find((o) => o.correct).text.vi), 8 * 3 + 12);
  JSON.parse(JSON.stringify(a.options.filter((o) => !o.correct).map((o) => val(o.text.vi))))
    .forEach((v) => assert.ok([8 * 3, 8 + 3 + 12].includes(v), 'wrong option ' + v));
  assert.equal((a.figure.svg.match(/<rect class="book"/g) || []).length, 3, 'three notebooks');
  assert.equal((a.figure.svg.match(/<g class="pen"/g) || []).length, 1, 'one pen');
  assert.match(a.figure.svg, />12 nghìn</);
  assert.match(a.figure.svg, />Minh hoạ</);
  assert.doesNotMatch(a.figure.svg, />36|36 nghìn/, 'the total is not shown');
  assert.doesNotMatch(a.prompt.en, /costs a thousand/, 'the letter a is quoted so it is not read as an article');
  sizes(a.figure.svg).forEach((s) => assert.ok(s >= 22, 'font ' + s));
});
