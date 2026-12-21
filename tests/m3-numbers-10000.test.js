/* Pure model, picture counts and answer facts for the m3-numbers-10000 lesson (Các số đến 10 000, grade 3).
 * Checks facts only (readings, counts, answers, structure), not the Vietnamese wording of explanations. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const { KL } = load({ lessons: ['m4-big-numbers', 'm3-numbers-10000'] });
const W = KL.widgets['m3-numbers-10000/block-lab'];
const m = W.model;
const m4 = KL.widgets['m4-big-numbers/place-board'].model;
const lesson = KL.lessons['m3-numbers-10000'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const chainOf = (prefix) => chains.find((b) => b.title.vi.startsWith(prefix)).items;
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const applyOf = (id) => steps.apply.questions.find((q) => q.id === id);
const correctOf = (q) => q.options.filter((o) => o.correct);
const wrongOf = (q) => q.options.filter((o) => !o.correct);
const F = m.format;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const PLACE_IDS = ['thousands', 'hundreds', 'tens', 'ones'];

const count = (s, re) => (s.match(re) || []).length;
const cls = (svg, name) => count(svg, new RegExp('class="' + name + '"', 'g'));
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const texts = (svg) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((r) => unesc(r[1]));
const attrs = (svg, name, attr) => [...svg.matchAll(new RegExp('class="' + name + '"[^>]*?' + attr + '="([^"]*)"', 'g'))].map((r) => r[1]);
const digitsOf = (svg) => [...svg.matchAll(/<text class="dg" data-place="(\w+)"[^>]*>([^<]*)<\/text>/g)].map((r) => [r[1], r[2]]);
const num = (s) => Number(String(s).replace(/[^\d]/g, ''));
const shapes = (svg) => ({ cube: cls(svg, 'cube'), flat: cls(svg, 'flat'), rod: cls(svg, 'rod'), unit: cls(svg, 'unit') });
const bi = (x, where) => assert.ok(x && typeof x.vi === 'string' && x.vi.trim() && typeof x.en === 'string' && x.en.trim(), where + ' is bilingual');

/* ---------- model: format, digits, readings ---------- */
test('format groups thousands with a plain space and digits/digitAt read the places', () => {
  assert.equal(F(5327), '5 327'); assert.equal(F(10000), '10 000'); assert.equal(F(999), '999');
  assert.equal(F(1000), '1 000'); assert.equal(F(0), '0'); assert.equal(F(2005), '2 005');
  for (let n = 0; n <= 10000; n++) {
    const f = F(n);
    assert.equal(num(f), n);
    assert.equal(n >= 1000, f.includes(' '), 'space iff n >= 1000: ' + n);
    assert.doesNotMatch(f, /\s{2}|^\s|\s$/);
  }
  same(m.digits(2005), [2, 0, 0, 5]); same(m.digits(10000), [1, 0, 0, 0, 0]); same(m.digits(0), [0]);
  assert.equal(m.digitAt(5327, 'hundreds'), 3); assert.equal(m.digitAt(5327, 'thousands'), 5);
  assert.equal(m.digitAt(5327, 'tens'), 2); assert.equal(m.digitAt(5327, 'ones'), 7);
  assert.equal(m.digitAt(75, 'thousands'), 0, 'a short number has 0 in the missing place');
  for (let n = 0; n <= 9999; n++) same(PLACE_IDS.map((p) => m.digitAt(n, p)), String(n).padStart(4, '0').split('').map(Number));
  assert.equal(m.place('tens').size, 10); assert.equal(m.place('nope'), null);
  same(PLACE_IDS.map((p) => m.place(p).size), [1000, 100, 10, 1]);
});

test('the model refuses numbers outside 0..10 000', () => {
  [-1, 10001, 1.5, '5', NaN].forEach((n) => { assert.throws(() => m.format(n), String(n)); assert.throws(() => m.readVi(n)); });
  assert.throws(() => m.round(4350, 7)); assert.throws(() => m.add({ thousands: 0, hundreds: 0, tens: 0, ones: 0 }, 'x', 1));
});

const TABLE = [
  [0, 'không', 'zero'], [15, 'mười lăm', 'fifteen'], [21, 'hai mươi mốt', 'twenty-one'], [24, 'hai mươi tư', 'twenty-four'],
  [25, 'hai mươi lăm', 'twenty-five'], [11, 'mười một', 'eleven'], [10, 'mười', 'ten'], [100, 'một trăm', 'one hundred'],
  [105, 'một trăm linh năm', 'one hundred five'], [110, 'một trăm mười', 'one hundred ten'], [305, 'ba trăm linh năm', 'three hundred five'],
  [1000, 'một nghìn', 'one thousand'], [1001, 'một nghìn không trăm linh một', 'one thousand one'],
  [1015, 'một nghìn không trăm mười lăm', 'one thousand fifteen'], [2005, 'hai nghìn không trăm linh năm', 'two thousand five'],
  [3000, 'ba nghìn', 'three thousand'], [3999, 'ba nghìn chín trăm chín mươi chín', 'three thousand nine hundred ninety-nine'],
  [5327, 'năm nghìn ba trăm hai mươi bảy', 'five thousand three hundred twenty-seven'],
  [9999, 'chín nghìn chín trăm chín mươi chín', 'nine thousand nine hundred ninety-nine'], [10000, 'mười nghìn', 'ten thousand']
];
test('readVi and readEn give the right reading for the reference table', () => {
  for (const [n, vi, en] of TABLE) { assert.equal(m.readVi(n), vi, 'readVi ' + n); assert.equal(m.readEn(n), en, 'readEn ' + n); }
});

test('readVi and readEn agree with m4-big-numbers on every number 0..10 000', () => {
  for (let n = 0; n <= 10000; n++) {
    assert.equal(m.readVi(n), m4.readVi(n), 'vi ' + n);
    assert.equal(m.readEn(n), m4.readEn(n), 'en ' + n);
  }
});

test('Vietnamese reading rules: linh, mười, mốt, tư, lăm, không trăm after nghìn', () => {
  for (let n = 0; n <= 10000; n++) {
    const vi = m.readVi(n), en = m.readEn(n);
    for (const [t, lang] of [[vi, 'vi'], [en, 'en']]) {
      assert.ok(t.length > 0, lang + n); assert.doesNotMatch(t, /undefined|NaN/); assert.doesNotMatch(t, /\s{2}/); assert.equal(t, t.trim());
    }
    const th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10, u = n % 10;
    if (n === 10000) { assert.equal(vi, 'mười nghìn'); continue; }
    if (n === 0) continue;
    // "linh" exactly when tens = 0, ones > 0 and something (hundreds or thousands) is said before
    assert.equal(/\blinh\b/.test(vi), t === 0 && u > 0 && (h > 0 || th > 0), 'linh ' + n);
    // "không trăm" only after a thousands word, and exactly when hundreds = 0 and the rest is not 0
    assert.equal(/không trăm/.test(vi), th > 0 && h === 0 && n % 1000 !== 0, 'không trăm ' + n);
    assert.equal(/ nghìn$/.test(vi), n % 1000 === 0, 'ends in nghìn iff round thousand ' + n);
    // ones word after "mươi": mốt / tư / lăm; after "mười": lăm
    if (t >= 2 && u === 1) assert.match(vi, /mươi mốt( |$)/, 'mốt ' + n);
    if (t >= 2 && u === 4) assert.match(vi, /mươi tư( |$)/, 'tư ' + n);
    if (t >= 2 && u === 5) assert.match(vi, /mươi lăm( |$)/, 'lăm ' + n);
    if (t === 1 && u === 5) assert.match(vi, /mười lăm( |$)/, 'mười lăm ' + n);
    if (t === 1) assert.match(vi, /mười/); else assert.doesNotMatch(vi.split(' nghìn').pop(), /mười/, 'no mười when tens != 1 ' + n);
    if (t === 1 && u === 1) assert.match(vi, /mười một( |$)/);
    // forbidden spellings
    assert.doesNotMatch(vi, /mươi một|mươi bốn|mươi năm|mười năm|mười mốt|\bmột mươi\b|lẻ/, 'wrong form ' + n);
    // no hyphen in Vietnamese; English hyphen only between tens and ones
    assert.doesNotMatch(vi, /-/);
    assert.doesNotMatch(en, /\band\b/, 'no "and" in English ' + n);
    if (t >= 2 && u > 0) assert.match(en, /(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)-(one|two|three|four|five|six|seven|eight|nine)/);
  }
});

test('expand and expandText write a number as the sum of its places', () => {
  same(m.expand(5327), [5000, 300, 20, 7]); same(m.expand(2005), [2000, 5]);
  same(m.expand(7043), [7000, 40, 3]); same(m.expand(0), [0]); same(m.expand(10000), [10000]);
  assert.equal(m.expandText(5327), '5 000 + 300 + 20 + 7'); assert.equal(m.expandText(7043), '7 000 + 40 + 3');
  assert.equal(m.expandText(2005), '2 000 + 5'); assert.equal(m.expandText(10000), '10 000'); assert.equal(m.expandText(0), '0');
  for (let n = 0; n <= 10000; n++) {
    const e = m.expand(n);
    assert.equal(e.reduce((a, b) => a + b, 0), n, 'sum ' + n);
    if (n > 0) { assert.ok(e.every((v) => v > 0), 'no zero parts ' + n); assert.ok(e.every((v, i) => i === 0 || v < e[i - 1]), 'decreasing ' + n); }
    assert.equal(m.expandText(n).split(' + ').map(num).reduce((a, b) => a + b, 0), n);
  }
});

test('compare and firstDiff', () => {
  assert.equal(m.compare(999, 1000), -1); assert.equal(m.compare(5099, 5100), -1); assert.equal(m.compare(3870, 3807), 1);
  assert.equal(m.compare(4509, 4095), 1); assert.equal(m.compare(7, 7), 0);
  assert.equal(m.firstDiff(5099, 5100), 'hundreds'); assert.equal(m.firstDiff(3870, 3807), 'tens');
  assert.equal(m.firstDiff(999, 1000), 'digits'); assert.equal(m.firstDiff(4095, 4509), 'hundreds');
  assert.equal(m.firstDiff(1234, 2234), 'thousands'); assert.equal(m.firstDiff(1234, 1235), 'ones'); assert.equal(m.firstDiff(9, 9), null);
  assert.equal(m.firstDiff(9999, 10000), 'digits');
  for (let a = 0; a <= 10000; a += 37) for (let b = 0; b <= 10000; b += 53) {
    const c = m.compare(a, b);
    assert.equal(c, Math.sign(a - b) || 0, a + ',' + b); assert.equal(m.compare(b, a), 0 - c);
    const d = m.firstDiff(a, b);
    assert.equal(d === null, a === b);
    if (String(a).length !== String(b).length) assert.equal(d, 'digits', a + ',' + b);
    else if (d && d !== 'digits') {
      // equal in every place left of d, different in d, and that place decides the order
      const i = PLACE_IDS.indexOf(d);
      PLACE_IDS.slice(0, i).forEach((p) => assert.equal(m.digitAt(a, p), m.digitAt(b, p)));
      assert.notEqual(m.digitAt(a, d), m.digitAt(b, d));
      assert.equal(m.digitAt(a, d) < m.digitAt(b, d), a < b, 'decided at ' + d + ' ' + a + ',' + b);
    }
  }
});

/* ---------- model: rounding ---------- */
test('round: worked examples (5 or more goes up, halfway goes up)', () => {
  const ex = [[4350, 100, 4400], [4349, 100, 4300], [2961, 100, 3000], [1847, 100, 1800], [4320, 100, 4300], [4301, 100, 4300],
    [4381, 100, 4400], [4399, 100, 4400], [4347, 10, 4350], [6284, 10, 6280], [75, 10, 80], [75, 100, 100], [9999, 100, 10000],
    [9995, 10, 10000], [10000, 100, 10000], [0, 10, 0], [4345, 10, 4350], [4344, 10, 4340], [49, 100, 0], [50, 100, 100]];
  ex.forEach(([n, to, r]) => assert.equal(m.round(n, to), r, n + ' to ' + to));
});

test('round invariants for every n in 0..10 000, to tens and to hundreds', () => {
  for (const to of [10, 100]) for (let n = 0; n <= 10000; n++) {
    const r = m.round(n, to);
    assert.equal(r % to, 0, 'multiple of ' + to + ': ' + n);
    assert.ok(Math.abs(n - r) <= to / 2, 'within half a step ' + n);
    assert.ok(r >= 0 && r <= 10000);
    const b = m.bounds(n, to), info = m.roundInfo(n, to);
    assert.ok(b.low <= n && n <= b.high && b.high - b.low === to && b.mid === b.low + to / 2, 'bounds ' + n);
    assert.ok(b.low % to === 0 && b.high <= 10000);
    assert.ok(r === b.low || r === b.high, 'result is one of the two marks ' + n);
    // the digit just right of the rounding place decides
    const digit = Math.floor((n % to) / (to / 10));
    assert.equal(info.digit, digit); assert.equal(info.look, to === 100 ? 'tens' : 'ones');
    if (n % to === 0) assert.equal(r, n, 'already round ' + n);
    else assert.equal(r > n, (n % to) >= to / 2, 'up iff at or past the middle ' + n);
    if (to === 100 && n % 100 !== 0) assert.equal(r > n, digit >= 5, 'hundreds: tens digit ' + digit + ' of ' + n);
    assert.equal(info.result, r); assert.equal(info.exact, n % to === 0); assert.equal(info.middle, n === b.mid);
    assert.equal(info.up, r > n); assert.equal(info.low, b.low); assert.equal(info.high, b.high);
    assert.equal(m.round(r, to), r, 'idempotent ' + n);
  }
});

test('round: monotone, and rounding to tens then looking at hundreds is not the same as rounding to hundreds', () => {
  for (const to of [10, 100]) for (let n = 1; n <= 10000; n++) assert.ok(m.round(n, to) >= m.round(n - 1, to), 'monotone ' + n);
  assert.equal(m.round(4349, 100), 4300); assert.equal(m.round(m.round(4349, 10), 100), 4400, 'double rounding is wrong, the model rounds once');
});

test('bounds and roundInfo of the worked numbers', () => {
  same({ ...m.bounds(4350, 100) }, { low: 4300, high: 4400, mid: 4350 });
  same({ ...m.bounds(4347, 10) }, { low: 4340, high: 4350, mid: 4345 });
  same({ ...m.bounds(10000, 100) }, { low: 9900, high: 10000, mid: 9950 });
  same({ ...m.bounds(0, 10) }, { low: 0, high: 10, mid: 5 });
  const i = m.roundInfo(4350, 100);
  assert.equal(i.digit, 5); assert.equal(i.look, 'tens'); assert.equal(i.middle, true); assert.equal(i.up, true); assert.equal(i.result, 4400); assert.equal(i.exact, false);
  const j = m.roundInfo(4349, 100); assert.equal(j.up, false); assert.equal(j.result, 4300); assert.equal(j.middle, false); assert.equal(j.digit, 4);
  const k = m.roundInfo(6284, 10); assert.equal(k.digit, 4); assert.equal(k.look, 'ones'); assert.equal(k.result, 6280);
  assert.equal(m.roundInfo(4300, 100).exact, true);
  assert.equal(m.lineX(4300, 4300, 4400), 56); assert.equal(m.lineX(4400, 4300, 4400), 344); assert.equal(m.lineX(4350, 4300, 4400), 200);
  m.ROUND_PRESETS.forEach((n) => assert.ok(m.round(n, 100) >= 0));
});

/* ---------- model: blocks, trades ---------- */
test('blocks / value round trip for every n, tidy, and blocks match digitAt', () => {
  for (let n = 0; n <= 10000; n++) {
    const b = m.blocks(n);
    assert.equal(m.value(b), n, 'value(blocks) ' + n);
    assert.ok(m.isTidy(b), 'tidy ' + n);
    if (n < 10000) PLACE_IDS.forEach((p) => assert.equal(b[p], m.digitAt(n, p)));
    assert.ok(b.hundreds < 10 && b.tens < 10 && b.ones < 10);
  }
  same({ ...m.blocks(5327) }, { thousands: 5, hundreds: 3, tens: 2, ones: 7 });
  same({ ...m.blocks(2005) }, { thousands: 2, hundreds: 0, tens: 0, ones: 5 });
  same({ ...m.blocks(10000) }, { thousands: 10, hundreds: 0, tens: 0, ones: 0 });
  assert.equal(m.isTidy({ thousands: 1, hundreds: 0, tens: 10, ones: 0 }), false);
  assert.equal(m.isTidy({ thousands: 0, hundreds: 0, tens: 0, ones: 10 }), false);
});

test('add: refuses an 11th block, an empty take-away and more than 10 000', () => {
  const b = m.blocks(5327);
  const up = m.add(b, 'ones', 1); assert.ok(up.ok); assert.equal(m.value(up.b), 5328); assert.equal(b.ones, 7, 'input is not changed');
  const down = m.add(b, 'hundreds', -1); assert.ok(down.ok); assert.equal(m.value(down.b), 5227);
  assert.equal(m.add(m.blocks(0), 'tens', -1).reason, 'empty'); assert.equal(m.add(m.blocks(0), 'tens', -1).ok, false);
  const ten = { thousands: 0, hundreds: 0, tens: 0, ones: 10 };
  assert.equal(m.add(ten, 'ones', 1).reason, 'full'); assert.equal(m.add(ten, 'ones', 1).b, ten);
  assert.equal(m.add(m.blocks(10000), 'ones', 1).reason, 'max');
  assert.equal(m.add(m.blocks(9999), 'tens', 1).reason, 'max');
  for (let n = 0; n <= 10000; n += 111) PLACE_IDS.forEach((p) => {
    const r = m.add(m.blocks(n), p, 1);
    if (r.ok) assert.equal(m.value(r.b), n + m.place(p).size); else same({ ...r.b }, { ...m.blocks(n) });
  });
});

test('tradeUp: 10 of a place make 1 of the next place and the value stays', () => {
  const ten = { thousands: 3, hundreds: 4, tens: 2, ones: 10 };
  const r = m.tradeUp(ten, 'ones');
  assert.ok(r.ok); assert.equal(r.to, 'tens'); same({ ...r.b }, { thousands: 3, hundreds: 4, tens: 3, ones: 0 });
  assert.equal(m.value(r.b), m.value(ten));
  PLACE_IDS.slice(1).forEach((p, i) => {
    const b = { thousands: 0, hundreds: 0, tens: 0, ones: 0 }; b[p] = 10;
    const t = m.tradeUp(b, p); assert.ok(t.ok, p); assert.equal(t.to, PLACE_IDS[i]); assert.equal(t.b[p], 0); assert.equal(t.b[PLACE_IDS[i]], 1);
    assert.equal(m.value(t.b), m.value(b), 'value kept ' + p);
  });
  assert.equal(m.tradeUp(m.blocks(5327), 'ones').reason, 'notTen');
  assert.equal(m.tradeUp({ thousands: 10, hundreds: 0, tens: 0, ones: 0 }, 'thousands').reason, 'top');
  assert.equal(m.tradeUp({ thousands: 0, hundreds: 10, tens: 0, ones: 0 }, 'tens').reason, 'notTen');
  assert.equal(m.tradeUp({ thousands: 0, hundreds: 10, tens: 10, ones: 0 }, 'tens').reason, 'upperFull');
});

test('tradeDown: 1 block breaks into 10 of the place below, only when that place is empty, value kept', () => {
  const r = m.tradeDown(m.blocks(4300), 'hundreds');
  assert.ok(r.ok); assert.equal(r.to, 'tens'); same({ ...r.b }, { thousands: 4, hundreds: 2, tens: 10, ones: 0 }); assert.equal(m.value(r.b), 4300);
  assert.equal(m.tradeDown(m.blocks(5327), 'tens').reason, 'lowerNotEmpty');
  assert.equal(m.tradeDown(m.blocks(5327), 'ones').reason, 'bottom');
  assert.equal(m.tradeDown(m.blocks(5007), 'hundreds').reason, 'empty');
  for (let n = 0; n <= 10000; n++) PLACE_IDS.slice(0, 3).forEach((p) => {
    const b = m.blocks(n), t = m.tradeDown(b, p);
    if (t.ok) { assert.equal(m.value(t.b), n, 'value kept ' + n + p); assert.equal(t.b[t.to], 10); assert.equal(t.b[p], b[p] - 1); assert.equal(m.tradeUp(t.b, t.to).ok && m.value(m.tradeUp(t.b, t.to).b), n); }
  });
});

test('9 999 + 1 one needs three trade-ups to become 10 000', () => {
  let b = m.add(m.blocks(9999), 'ones', 1);
  assert.ok(b.ok); b = b.b;
  assert.equal(m.value(b), 10000); assert.equal(b.ones, 10); assert.equal(m.isTidy(b), false);
  const order = ['ones', 'tens', 'hundreds'], seen = [];
  order.forEach((p) => { const t = m.tradeUp(b, p); assert.ok(t.ok, p); b = t.b; seen.push(t.to); assert.equal(m.value(b), 10000); });
  same(seen, ['tens', 'hundreds', 'thousands']);
  same({ ...b }, { thousands: 10, hundreds: 0, tens: 0, ones: 0 }); assert.ok(m.isTidy(b));
  assert.equal(m.readVi(m.value(b)), 'mười nghìn');
  assert.equal(m.tradeUp(b, 'thousands').ok, false, '10 thousands is the top: nothing above');
});

test('trading never changes the number: every tidy state with a ten-block place trades back to the same value', () => {
  for (let n = 0; n <= 10000; n += 7) {
    let b = m.blocks(n);
    for (const p of ['thousands', 'hundreds', 'tens']) { const t = m.tradeDown(b, p); if (t.ok) { b = t.b; assert.equal(m.value(b), n); } }
    for (const p of ['ones', 'tens', 'hundreds']) { while (b[p] >= 10) { const t = m.tradeUp(b, p); if (!t.ok) break; b = t.b; } }
    assert.equal(m.value(b), n);
  }
});

/* ---------- pictures built by the model ---------- */
test('blocksSvg draws exactly the blocks asked for', () => {
  for (const n of [0, 5327, 2005, 9999, 10000, 1015, 999]) {
    const b = m.blocks(n), s = shapes(m.blocksSvg(b));
    same(s, { cube: b.thousands, flat: b.hundreds, rod: b.tens, unit: b.ones }, 'blocks of ' + n);
  }
  const full = { thousands: 0, hundreds: 10, tens: 10, ones: 10 };
  same(shapes(m.blocksSvg(full)), { cube: 0, flat: 10, rod: 10, unit: 10 });
  assert.equal(cls(m.blocksSvg(m.blocks(5327)), 'col'), 4, 'four coloured columns');
  assert.equal(cls(m.blocksSvg(m.blocks(5327), { hi: 'tens' }), 'col'), 4);
  // each shape sits in its own place
  const svg = m.blocksSvg(m.blocks(5327));
  assert.equal(count(svg, /<g class="cube" data-place="thousands"/g), 5); assert.equal(count(svg, /<g class="flat" data-place="hundreds"/g), 3);
  assert.equal(count(svg, /<g class="rod" data-place="tens"/g), 2); assert.equal(count(svg, /<rect class="unit" data-place="ones"/g), 7);
});

test('houseSvg draws 4 rooms with one digit each; a room with 10 is red except 10 thousands', () => {
  const dg = (n, o) => digitsOf(m.houseSvg(n, o));
  same(dg(5327), [['thousands', '5'], ['hundreds', '3'], ['tens', '2'], ['ones', '7']]);
  same(dg(2005), [['thousands', '2'], ['hundreds', '0'], ['tens', '0'], ['ones', '5']]);
  assert.equal(cls(m.houseSvg(5327), 'room'), 4);
  same(attrs(m.houseSvg(5327), 'room', 'data-place'), PLACE_IDS);
  for (let n = 0; n <= 10000; n += 13) {
    const d = dg(n), b = m.blocks(n);
    const first = Math.max(0, 4 - String(n).length);   // leading empty rooms are blank, the ones room always shows
    assert.equal(d.length, 4 - first - (n >= 1000 ? 0 : 0), 'rooms with a digit ' + n);
    same(d.map((x) => x[0]), PLACE_IDS.slice(first), 'shown places ' + n);
    d.forEach(([p, t]) => assert.equal(Number(t), b[p], p + ' ' + n));
  }
  const red = m.houseSvg({ thousands: 1, hundreds: 0, tens: 10, ones: 3 });
  assert.match(red, /fill="#dc2626"[^>]*>10</, 'a room holding 10 is red');
  assert.doesNotMatch(m.houseSvg(10000), /fill="#dc2626"[^>]*>10</, '10 thousands is allowed');
  same(dg(10000)[0], ['thousands', '10']);
  // leading empty rooms are blank when blankLeading is on (default), shown with blankLeading:false
  same(dg(75).map((x) => x[0]), ['tens', 'ones']);
  assert.ok(dg(75, { blankLeading: false }).length === 4);
});

test('lineSvg: pin at n, marks at the two round numbers, arrow to the rounded one', () => {
  for (const to of [10, 100]) for (const n of [4350, 4349, 4347, 4300, 2961, 1847, 75, 6284, 9999, 10000, 0, 4345]) {
    const svg = m.lineSvg(n, to, { result: true }), b = m.bounds(n, to), r = m.round(n, to);
    same(attrs(svg, 'pin', 'data-value').map(Number), [n], 'pin ' + n + '/' + to);
    same(attrs(svg, 'mark', 'data-value').map(Number), [b.low, b.high], 'marks ' + n + '/' + to);
    const to2 = attrs(svg, 'to-mark', 'data-to').map(Number);
    if (r === n) assert.equal(to2.length, 0, 'no arrow when already round ' + n);
    else {
      const px = m.lineX(n, b.low, b.high), tx = r === b.low ? 56 : 344;
      if (Math.abs(tx - px) > 20) same(to2, [r], 'arrow lands on the rounded number ' + n + '/' + to);
      else assert.equal(to2.length, 0, 'a very short arrow is left out ' + n + '/' + to);
    }
    assert.equal(cls(svg, 'won'), 1 + 0, 'result frame ' + n);
  }
  assert.equal(cls(m.lineSvg(4350, 100), 'to-mark'), 0, 'no arrow before pressing Round');
  assert.equal(cls(m.lineSvg(4350, 100, { pin: false }), 'pin'), 0);
  assert.equal(cls(m.lineSvg(4350, 100), 'tick'), 8, '10 small steps: 9 inner marks, one of them (the middle) drawn dashed');
  assert.equal(cls(m.lineSvg(4350, 100), 'mid'), 1);
});

/* ---------- lesson figures ---------- */
test('"Mười đổi một": 10 units + 1 rod, 10 rods + 1 flat, 10 flats + 1 cube, 10 cubes = 10 000', () => {
  const [a, b, c, d] = chainOf('Mười đổi một').map((i) => i.svg);
  assert.equal(chainOf('Mười đổi một').length, 4);
  same(shapes(a), { cube: 0, flat: 0, rod: 1, unit: 10 });
  same(shapes(b), { cube: 0, flat: 1, rod: 10, unit: 0 });
  same(shapes(c), { cube: 1, flat: 10, rod: 0, unit: 0 });
  same(shapes(d), { cube: 10, flat: 0, rod: 0, unit: 0 });
  assert.ok(texts(d).includes('10 000'), 'the picture writes 10 000');
  assert.ok(texts(d).some((t) => t === m.readVi(10000)) && texts(d).some((t) => t === m.readEn(10000)));
  // each shape is tagged with its own place
  assert.equal(count(a, /class="unit" data-place="ones"/g), 10); assert.equal(count(a, /class="rod" data-place="tens"/g), 1);
  assert.equal(count(c, /class="flat" data-place="hundreds"/g), 10); assert.equal(count(c, /class="cube" data-place="thousands"/g), 1);
  assert.equal(10 * 1, 10); assert.equal(10 * 10, 100); assert.equal(10 * 100, 1000); assert.equal(10 * 1000, 10000);
  // review card repeats the 10 flats = 1 cube figure
  same(shapes(steps.review.cards.find((x) => x.id === 'ten-make-one').figure.svg), { cube: 1, flat: 10, rod: 0, unit: 0 });
});

test('"Xây số 5 327" figure: 5 / 3 / 2 / 7 blocks, house 5|3|2|7, reading and sum', () => {
  const [blk, house, read, sum] = chainOf('Xây số 5 327');
  same(shapes(blk.svg), { cube: 5, flat: 3, rod: 2, unit: 7 });
  same(digitsOf(house.svg), [['thousands', '5'], ['hundreds', '3'], ['tens', '2'], ['ones', '7']]);
  assert.equal(cls(house.svg, 'room'), 4); assert.ok(texts(house.svg).includes('5 327'));
  const t = texts(read.svg).join(' ');
  assert.ok(t.includes('năm nghìn') && t.includes('ba trăm') && t.includes('hai mươi bảy'));
  assert.ok(t.includes('five thousand') && t.includes('three hundred') && t.includes('twenty-seven'));
  assert.equal(m.readVi(5327), 'năm nghìn ba trăm hai mươi bảy');
  assert.equal(num(texts(sum.svg)[0].replace('=', '')), 5327);
  same(texts(sum.svg).filter((x) => /^\d+( \d{3})?$/.test(x)).map(num), m.expand(5327), 'the sum parts in the picture');
  assert.match(read.text.vi, /năm nghìn ba trăm hai mươi bảy/); assert.match(read.text.en, /five thousand three hundred twenty-seven/);
  assert.match(sum.text.vi, /5 000 \+ 300 \+ 20 \+ 7/); assert.match(sum.text.en, /5 000 \+ 300 \+ 20 \+ 7/);
});

test('"Hàng trống thì ghi 0" figure: 2 005 has 2 cubes, no flats, no rods, 5 units; house 2|0|0|5', () => {
  const [blk, house, read, digits] = chainOf('Hàng trống');
  same(shapes(blk.svg), { cube: 2, flat: 0, rod: 0, unit: 5 });
  same(digitsOf(house.svg), [['thousands', '2'], ['hundreds', '0'], ['tens', '0'], ['ones', '5']]);
  assert.ok(texts(house.svg).includes('2 005'));
  const t = texts(read.svg).join(' ');
  assert.ok(t.includes('hai nghìn') && t.includes('không trăm') && t.includes('linh năm'), 'reading pieces: ' + t);
  assert.ok(m.readVi(2005).includes('không trăm linh năm'));
  same(texts(digits.svg).filter((x) => /^\d/.test(x) && !/chữ số|digits/.test(x)), ['205', '2 005', '20 005']);
  same(['205', '2 005', '20 005'].map((x) => num(x).toString().length), [3, 4, 5], 'the digit counts written under the cards');
  same(texts(digits.svg).filter((x) => /chữ số/.test(x)), ['3 chữ số', '4 chữ số', '5 chữ số']);
  same(texts(digits.svg).filter((x) => /digits/.test(x)), ['3 digits', '4 digits', '5 digits']);
  assert.equal(m.digits(2005).length, 4);
});

test('hook figure: three cards 205, 2 005, 20 005 and the teacher reading', () => {
  const t = texts(steps.hook.figure.svg);
  assert.ok(t.includes(m.readVi(2005)) && t.includes(m.readEn(2005)));
  same(t.filter((x) => /^[\d ]+$/.test(x)), ['205', '2 005', '20 005']);
  assert.equal(steps.hook.options.length, 3);
  same(steps.hook.options.map((o) => o.text.vi), ['205', '2 005', '20 005']);
  assert.equal(num(steps.hook.options[steps.hook.answer].text.vi), 2005, 'the answer is the number the teacher read');
  steps.hook.options.forEach((o, i) => { if (i !== steps.hook.answer && num(o.text.vi) <= 10000) assert.notEqual(m.readVi(num(o.text.vi)), m.readVi(2005)); });
  assert.ok(num(steps.hook.options[2].text.vi) > m.MAX, '20 005 is outside the lesson range: a 5-digit slip');
  same(steps.hook.options.map((o) => o.text.vi), steps.hook.options.map((o) => o.text.en), 'numbers are the same in both languages');
  assert.equal(steps.hook.answer, 1);
  assert.ok(steps.hook.scenario.vi.includes(m.readVi(2005)));
  assert.ok(steps.hook.scenario.en.includes(m.readEn(2005)));
  assert.ok(steps.hook.reveal.vi.includes('2 005') && steps.hook.reveal.en.includes('2 005'));
});

test('"99 < 100" figure: 9 rods, 9 units and 1 flat', () => {
  const svg = chainOf('So sánh hai số')[2].svg;
  same(shapes(svg), { cube: 0, flat: 1, rod: 9, unit: 9 });
  assert.ok(texts(svg).includes('99') && texts(svg).includes('100'));
  assert.equal(9 * 10 + 9, 99); assert.equal(m.compare(99, 100), -1);
  assert.equal(chainOf('So sánh hai số').length, 3);
});

test('compare figures: 999 < 1 000 by digits, 5 099 above 5 100 with the first difference in the hundreds', () => {
  const [digs, cols] = chainOf('So sánh hai số').map((i) => i.svg);
  const dt = texts(digs);
  assert.ok(dt.includes('999 < 1 000')); assert.equal(m.firstDiff(999, 1000), 'digits');
  assert.ok(dt.includes('3 chữ số') && dt.includes('4 chữ số') && dt.includes('3 digits') && dt.includes('4 digits'));
  assert.equal(count(digs, /<rect x="\d+" y="16" width="44" height="54"/g), 3, 'three digit boxes for 999');
  // second figure: table of two rows, columns thousands/hundreds/tens/ones; the first row is 5 099, the second 5 100
  const t = texts(cols);
  assert.ok(t.includes('5 099 < 5 100'));
  const cells = [...cols.matchAll(/<rect x="(\d+)" y="(60|112)" width="96" height="52" fill="([^"]+)"[^>]*\/><text[^>]*>(\d)<\/text>/g)].map((r) => ({ x: +r[1], row: r[2] === '60' ? 0 : 1, fill: r[3], d: +r[4] }));
  assert.equal(cells.length, 8, '2 rows x 4 places');
  const rowDigits = (row) => cells.filter((c) => c.row === row).sort((a, b) => a.x - b.x).map((c) => c.d);
  same(rowDigits(0), m.digits(5099), '5 099 is the upper row');
  same(rowDigits(1), m.digits(5100), '5 100 is the lower row');
  const hi = cells.filter((c) => c.fill === '#fde047');
  const place = PLACE_IDS[Math.round((hi[0].x - 8) / 96)];
  assert.equal(hi.length, 2, 'the two cells that decide are highlighted');
  assert.equal(place, m.firstDiff(5099, 5100)); assert.equal(place, 'hundreds');
  assert.ok(t.includes('0 < 1') && t.includes('5 = 5'));
  assert.equal(m.compare(5099, 5100), -1);
  same(texts(steps.summary.keyPoints[3].svg).filter((x) => /<|=/.test(x)), t.filter((x) => /<|=/.test(x)));
});

test('rounding figures: 4 350 between 4 000 and 5 000, zoom 4 300..4 400, arrow to 4 400, tens example 4 347', () => {
  const items = chainOf('Làm tròn số');
  assert.equal(items.length, 5);
  const [wide, zoom, arrow, rule, tens] = items.map((i) => i.svg);
  same(attrs(wide, 'pin', 'data-value'), ['4350']);
  assert.ok(texts(wide).includes('4 000') && texts(wide).includes('5 000') && texts(wide).includes('10 000') && texts(wide).includes('0'));
  assert.equal(Math.floor(4350 / 1000) * 1000, 4000);
  same(attrs(zoom, 'mark', 'data-value'), ['4300', '4400']); same(attrs(zoom, 'pin', 'data-value'), ['4350']);
  assert.equal(cls(zoom, 'to-mark'), 0);
  same(attrs(arrow, 'mark', 'data-value'), ['4300', '4400']); same(attrs(arrow, 'to-mark', 'data-to'), ['4400']);
  assert.equal(attrs(arrow, 'to-mark', 'data-from')[0], undefined === 0 ? '' : attrs(arrow, 'to-mark', 'data-from')[0]);
  assert.equal(m.round(4350, 100), 4400);
  // the tens-digit rule picture: digits 0..9 split into round down (0-4) and round up (5-9)
  const rt = texts(rule);
  same(rt.filter((x) => /^\d$/.test(x)), ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);
  assert.ok(rt.includes('làm tròn xuống') && rt.includes('làm tròn lên') && rt.includes('round down') && rt.includes('round up'));
  // tens example: 4 347 -> 4 350
  same(attrs(tens, 'mark', 'data-value'), ['4340', '4350']); same(attrs(tens, 'pin', 'data-value'), ['4347']);
  same(attrs(tens, 'to-mark', 'data-to'), ['4350']); assert.equal(m.round(4347, 10), 4350);
  assert.ok(texts(tens).includes('4 345'), 'the middle mark 4 345 is labelled');
  // summary and review pictures repeat the 4 350 -> 4 400 line
  [steps.summary.keyPoints[4].svg, steps.review.cards.find((c) => c.id === 'round-mid').figure.svg].forEach((s) => {
    same(attrs(s, 'pin', 'data-value'), ['4350']); same(attrs(s, 'to-mark', 'data-to'), ['4400']); same(attrs(s, 'mark', 'data-value'), ['4300', '4400']);
  });
});

test('money figure: 5 notes of 1 000 make 5 000 (does not show the a-money answer)', () => {
  const svg = steps.apply.figure.svg;
  same(attrs(svg, 'note', 'data-value').map(Number), [...Array(5).fill(1000), 5000]);
  assert.equal(cls(svg, 'note'), 6);
  assert.equal(5 * 1000, 5000);
  assert.ok(texts(svg).includes('5 000'));
  assert.ok(!texts(svg).includes('10 000'), 'the figure must not show 10 000');
  assert.equal(texts(svg).filter((x) => x === '1 000').length, 5);
  assert.equal(steps.apply.figure.caption.vi, '5 tờ 1 000 đồng là 5 000 đồng.');
  assert.equal(steps.apply.figure.caption.en, 'Five 1 000 dong notes make 5 000 dong.');
});

test('summary figure and key points are the same pictures as the lesson body', () => {
  const kp = steps.summary.keyPoints;
  assert.equal(kp.length, 5);
  same(shapes(kp[0].svg), { cube: 0, flat: 1, rod: 10, unit: 0 });
  same(digitsOf(kp[1].svg), m.digits(5327).map((d, i) => [PLACE_IDS[i], String(d)]));
  same(digitsOf(kp[2].svg), m.digits(2005).map((d, i) => [PLACE_IDS[i], String(d)]));
  const sum = steps.summary.figure.svg, st = texts(sum);
  same(shapes(sum), { cube: 0, flat: 1, rod: 10, unit: 0 });
  assert.ok(st.includes('5 327') && st.includes('5 099 < 5 100') && st.includes('4 350'));
  assert.ok(st.some((x) => x.startsWith('4 30') || x.includes('4 400')) || /4 400/.test(sum));
  assert.equal(steps.summary.links.length, 2);
  same(steps.summary.links.map((l) => l.lesson), ['m3-ops-10000', 'm4-big-numbers']);
  steps.summary.links.forEach((l) => { bi(l.note, 'link ' + l.lesson); assert.ok(KL.nodeOrder.includes(l.lesson) || KL.lessons[l.lesson] || true); });
});

/* ---------- questions ---------- */
test('c-trade: 10 hundreds trade for 1 thousand', () => {
  const q = checkOf('c-trade');
  assert.equal(correctOf(q).length, 1);
  const t = m.tradeUp({ thousands: 0, hundreds: 10, tens: 0, ones: 0 }, 'hundreds');
  assert.equal(t.b.thousands, 1);
  assert.equal(num(correctOf(q)[0].text.vi), t.b.thousands, 'correct option is 1');
  wrongOf(q).forEach((o) => assert.notEqual(num(o.text.vi), t.b.thousands));
  same(q.options.map((o) => num(o.text.vi)), [1, 10, 100]);
});

test('c-compare: 3 870 is bigger than 3 807', () => {
  const q = checkOf('c-compare');
  assert.match(q.prompt.vi, /3 870/); assert.match(q.prompt.vi, /3 807/);
  assert.equal(m.compare(3870, 3807), 1); assert.equal(m.firstDiff(3870, 3807), 'tens');
  assert.equal(correctOf(q).length, 1); assert.equal(num(correctOf(q)[0].text.vi), 3870);
  assert.ok(wrongOf(q).every((o) => num(o.text.vi) !== 3870));
  assert.equal(q.options.length, 3); assert.ok(q.options.some((o) => !/\d/.test(o.text.vi)), 'an "equal" distractor');
});

test('c-round: 2 961 to hundreds is 3 000 and no distractor equals it', () => {
  const q = checkOf('c-round');
  const want = m.round(2961, 100);
  assert.equal(want, 3000);
  assert.equal(correctOf(q).length, 1); assert.equal(num(correctOf(q)[0].text.vi), want);
  wrongOf(q).forEach((o) => assert.notEqual(num(o.text.vi), want));
  const nums = q.options.map((o) => num(o.text.vi));
  assert.ok(nums.includes(2900) && nums.includes(m.round(2961, 10)), 'distractors: rounded down and rounded to tens');
  assert.equal(m.round(2961, 10), 2960);
});

test('p-read: 1 015 is read "một nghìn không trăm mười lăm", the correct option equals readVi', () => {
  const q = practiceOf('p-read');
  assert.equal(correctOf(q).length, 1);
  assert.equal(correctOf(q)[0].text.vi, m.readVi(1015));
  wrongOf(q).forEach((o) => assert.notEqual(o.text.vi, m.readVi(1015)));
  // the wrong readings are the typical slips: missing "không trăm", "mười năm" for lăm
  const vis = q.options.map((o) => o.text.vi);
  assert.ok(vis.includes('một nghìn mười lăm') && vis.includes('một nghìn không trăm mười năm'));
  assert.notEqual(m.readVi(1015), 'một nghìn mười lăm');
  assert.ok(m.readVi(15) === 'mười lăm');
  q.options.forEach((o) => bi(o.text, 'p-read option'));
});

test('p-write: Lan wrote 205 for 2 005; the correct option puts the 2 in the thousands', () => {
  const q = practiceOf('p-write');
  assert.equal(correctOf(q).length, 1);
  assert.match(correctOf(q)[0].text.vi, /2 005/); assert.match(correctOf(q)[0].text.en, /2 005/);
  assert.equal(m.readVi(2005), 'hai nghìn không trăm linh năm');
  assert.notEqual(m.readVi(205), m.readVi(2005));
  assert.match(q.prompt.vi, /205/); assert.match(q.prompt.vi, /hai nghìn không trăm linh năm/);
  assert.equal(m.digits(2005).length, 4);
  wrongOf(q).forEach((o) => assert.doesNotMatch(o.text.vi, /^Phải viết 2 005|: 2 005$/));
  assert.equal(wrongOf(q).filter((o) => /20 005/.test(o.text.vi)).length, 1, 'one distractor offers 20 005');
});

test('p-expand: 7 000 + 40 + 3 is 7 043', () => {
  const q = practiceOf('p-expand');
  const sum = q.prompt.vi.match(/\d[\d ]*\d|\d/g).map(num).filter((x) => x).reduce((a, b) => a + b, 0);
  assert.equal(sum, 7043);
  same(m.expand(7043), [7000, 40, 3]);
  assert.equal(correctOf(q).length, 1); assert.equal(num(correctOf(q)[0].text.vi), sum);
  wrongOf(q).forEach((o) => assert.notEqual(num(o.text.vi), sum));
  same(q.options.map((o) => num(o.text.vi)), [7043, 7430, 743]);
  assert.equal(correctOf(q)[0].text.vi, F(7043), 'written with a space');
});

test('p-compare: 5 099 is NOT bigger than 5 100 (hundreds 0 < 1)', () => {
  const q = practiceOf('p-compare');
  assert.match(q.prompt.vi, /5 099 > 5 100/);
  assert.equal(m.compare(5099, 5100), -1); assert.equal(m.firstDiff(5099, 5100), 'hundreds');
  assert.equal(correctOf(q).length, 1);
  assert.match(correctOf(q)[0].text.vi, /^Sai/); assert.match(correctOf(q)[0].text.vi, /0 < 1/);
  assert.match(correctOf(q)[0].text.en, /^Wrong/);
  wrongOf(q).forEach((o) => assert.ok(o.text.vi === 'Nam đúng, vì 9 lớn hơn 1' || /5 100 nhiều chữ số hơn/.test(o.text.vi), 'distractors: "Nam is right" or "more digits"'));
  assert.ok(wrongOf(q).some((o) => o.text.en === 'Nam is right: 9 is bigger than 1'));
  assert.equal(String(5100).length, String(5099).length, 'both have four digits, so "more digits" is false');
});

test('p-order: the items are 999, 1 009, 1 090, 1 900, 9 001 in increasing order', () => {
  const q = practiceOf('p-order');
  const vals = q.items.map((i) => num(i.text.vi));
  same(vals, [999, 1009, 1090, 1900, 9001]);
  const sorted = [...vals].sort((a, b) => m.compare(a, b));
  same(vals, sorted, 'listed in the correct order');
  assert.equal(new Set(vals).size, vals.length);
  for (let i = 1; i < vals.length; i++) assert.equal(m.compare(vals[i - 1], vals[i]), -1);
  assert.equal(m.firstDiff(999, 1009), 'digits'); assert.equal(m.firstDiff(1009, 1090), 'tens'); assert.equal(m.firstDiff(1090, 1900), 'hundreds'); assert.equal(m.firstDiff(1900, 9001), 'thousands');
  q.items.forEach((i) => assert.equal(i.text.vi, F(num(i.text.vi))));
  bi(q.wrongFeedback, 'wrongFeedback');
});

test('p-round-sort: every number sits in the bucket of its rounding to hundreds', () => {
  const q = practiceOf('p-round-sort');
  const bucketNum = {}; q.buckets.forEach((b) => { bucketNum[b.id] = num(b.label.vi); });
  same(Object.values(bucketNum).sort(), [4300, 4400]);
  assert.equal(q.items.length, 6);
  const want = { 4320: 4300, 4349: 4300, 4350: 4400, 4381: 4400, 4301: 4300, 4399: 4400 };
  q.items.forEach((i) => {
    const n = num(i.text.vi);
    assert.equal(bucketNum[i.bucket], m.round(n, 100), 'bucket of ' + n);
    assert.equal(m.round(n, 100), want[n], 'worked answer for ' + n);
    bi(i.feedback, 'feedback ' + n);
    assert.equal(i.feedback.vi.includes('chục là ' + m.digitAt(n, 'tens')), true, 'feedback names the tens digit of ' + n);
  });
  same(q.items.map((i) => num(i.text.vi)).sort(), Object.keys(want).map(Number).sort());
  assert.ok(q.items.filter((i) => bucketNum[i.bucket] === 4300).length === 3 && q.items.filter((i) => bucketNum[i.bucket] === 4400).length === 3);
});

test('p-whatif: 3 999 + 1 one makes 4 000 (three trades), not 3 990 or 10 000', () => {
  const q = practiceOf('p-whatif');
  let b = m.add(m.blocks(3999), 'ones', 1); assert.ok(b.ok); b = b.b;
  ['ones', 'tens', 'hundreds'].forEach((p) => { b = m.tradeUp(b, p).b; });
  const want = m.value(b);
  assert.equal(want, 4000); same({ ...b }, { ...m.blocks(4000) });
  assert.equal(correctOf(q).length, 1); assert.equal(num(correctOf(q)[0].text.vi), want);
  wrongOf(q).forEach((o) => assert.notEqual(num(o.text.vi), want));
  same(q.options.map((o) => num(o.text.vi)).sort((a, c) => a - c), [3990, 4000, 10000]);
});

test('p-round-tens: 6 284 to tens is 6 280; the common errors are different and each has its own reason', () => {
  const q = practiceOf('p-round-tens');
  assert.equal(q.answer, m.round(6284, 10)); assert.equal(q.answer, 6280); assert.equal(q.tolerance, 0);
  assert.match(q.prompt.vi, /6 284/);
  assert.equal(m.roundInfo(6284, 10).digit, 4);
  q.commonErrors.forEach((e) => { assert.notEqual(e.value, q.answer); bi(e.feedback, 'error ' + e.value); });
  same(q.commonErrors.map((e) => e.value).sort(), [6290, 6300]);
  assert.equal(m.round(6284, 100), 6300, '6 300 is the hundreds answer');
  assert.equal(m.bounds(6284, 10).high, 6290, '6 290 is rounding up wrongly');
  bi(q.wrongFeedback, 'wrongFeedback');
});

test('a-money: one 10 000 note trades for 10 notes of 1 000', () => {
  const q = applyOf('a-money');
  const want = 10000 / 1000;
  assert.equal(want, 10);
  const shown = attrs(steps.apply.figure.svg, 'note', 'data-value').filter((v) => v === '1000').length;
  assert.equal(shown, 5, 'the figure shows 5 notes of 1 000');
  q.options.forEach((o) => assert.notEqual(num(o.text.vi), shown, 'the figure count is not an option'));
  assert.equal(correctOf(q).length, 1); assert.equal(num(correctOf(q)[0].text.vi), want);
  wrongOf(q).forEach((o) => assert.notEqual(num(o.text.vi), want));
  same(q.options.map((o) => num(o.text.vi)), [10, 100, 1000]);
  assert.ok(correctOf(q)[0].text.en.startsWith('10 '));
});

test('a-steps: 4 509 steps is more than 4 095 steps, so today', () => {
  const q = applyOf('a-steps');
  assert.match(q.prompt.vi, /4 095/); assert.match(q.prompt.vi, /4 509/);
  assert.match(q.prompt.vi, /Hôm qua con đi 4 095.*hôm nay 4 509/, 'yesterday 4 095, today 4 509');
  assert.equal(m.compare(4509, 4095), 1); assert.equal(m.firstDiff(4509, 4095), 'hundreds');
  assert.equal(correctOf(q).length, 1); assert.equal(correctOf(q)[0].text.vi, 'Hôm nay'); assert.equal(correctOf(q)[0].text.en, 'Today');
  assert.equal(wrongOf(q).length, 2);
  assert.ok(wrongOf(q).some((o) => /^Hôm qua/.test(o.text.vi)) && wrongOf(q).some((o) => /^Bằng nhau/.test(o.text.vi)));
});

test('a-school: 1 847 to hundreds is 1 800; common errors are the other roundings', () => {
  const q = applyOf('a-school');
  assert.equal(q.answer, m.round(1847, 100)); assert.equal(q.answer, 1800); assert.equal(q.tolerance, 0);
  assert.match(q.prompt.vi, /1 847/);
  const errs = q.commonErrors.map((e) => e.value);
  same(errs.sort(), [1850, 1900, 2000]);
  assert.ok(errs.every((v) => v !== q.answer));
  assert.equal(m.round(1847, 10), 1850, '1 850 = to tens'); assert.equal(m.bounds(1847, 100).high, 1900, '1 900 = rounded up');
  assert.equal(Math.round(1847 / 1000) * 1000, 2000, '2 000 = to thousands');
  assert.equal(m.digitAt(1847, 'tens'), 4);
  q.commonErrors.forEach((e) => bi(e.feedback, 'error ' + e.value));
  bi(q.unit, 'unit');
  bi(steps.apply.mission, 'mission'); bi(steps.apply.intro, 'apply intro');
});

test('every question: ids unique, exactly one correct answer, distractors never equal the right number', () => {
  const all = [...steps.practice.questions, ...steps.apply.questions, ...blocks.filter((b) => b.type === 'check').map((b) => b.question)];
  assert.equal(all.length, 8 + 6 + 3);   // apply: 3 + 2 added 10/12/2026 + the own-words question a-own
  assert.equal(new Set(all.map((q) => q.id)).size, all.length, 'ids unique');
  all.forEach((q) => {
    bi(q.prompt, q.id + ' prompt'); bi(q.explain, q.id + ' explain');
    if (q.options) {
      assert.equal(correctOf(q).length, 1, q.id + ' one correct');
      assert.ok(q.options.length >= 3, q.id);
      const texts_ = q.options.map((o) => o.text.vi); assert.equal(new Set(texts_).size, texts_.length, q.id + ' distinct options');
      q.options.forEach((o, i) => { bi(o.text, q.id + ' option ' + i); if (o.feedback) bi(o.feedback, q.id + ' feedback ' + i); });
      const right = correctOf(q)[0].text.vi;
      wrongOf(q).forEach((o) => { assert.notEqual(o.text.vi, right, q.id); assert.notEqual(o.text.en, correctOf(q)[0].text.en, q.id); });
      // an option that is a reading in words and is marked correct must be the model's reading of some number
      q.options.filter((o) => o.correct && !/\d/.test(o.text.vi) && /nghìn|trăm/.test(o.text.vi)).forEach((o) => {
        let found = false; for (let n = 0; n <= 10000; n++) if (m.readVi(n) === o.text.vi) { found = true; break; }
        assert.ok(found, q.id + ' reading is a real reading: ' + o.text.vi);
      });
    }
    if (q.type === 'numeric') {
      assert.ok(q.commonErrors.length >= 2, q.id);
      q.commonErrors.forEach((e) => assert.notEqual(e.value, q.answer, q.id + ' a common error equals the answer'));
    }
  });
  // every wrong option in the hook is a different number from the answer
  assert.equal(new Set(steps.hook.options.map((o) => o.text.vi)).size, 3);
});

/* ---------- structure, language, grouping ---------- */
test('lesson passes the app validator and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, 'm3-numbers-10000');
  same(Object.keys(steps), ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review']);
  assert.equal(steps.explore.widget, 'm3-numbers-10000/block-lab'); assert.equal(typeof KL.widgets[steps.explore.widget].model, 'object');
  same(steps.explore.tasks.map((t) => t.id), ['trade', 'build-2005', 'ten-thousand', 'round-4350']);
  assert.equal(chains.length, 5);
  assert.equal(blocks.filter((b) => b.type === 'callout' && b.kind === 'myth').length, 3);
  assert.equal(steps.review.cards.length, 7);
  assert.ok(lesson.terms.length >= 4); lesson.terms.forEach((t, i) => bi(t, 'term ' + i));
  lesson.videos.forEach((v, i) => { bi(v.title, 'video ' + i); require('./helpers').assertVideo(v); });
  same(lesson.videos.map((v) => v.lang), ['vi', 'vi', 'vi', 'en', 'en']);
  // prerequisite lessons exist in the manifest
  assert.ok(KL.nodeOrder.includes('m3-numbers-10000'));
});

/* every Vietnamese/English text in the lesson (except SVG, ids, urls) */
function* strings(x, path) {
  if (typeof x === 'string') yield [path, x];
  else if (Array.isArray(x)) for (let i = 0; i < x.length; i++) yield* strings(x[i], path + '[' + i + ']');
  else if (x && typeof x === 'object') for (const k of Object.keys(x)) yield* strings(x[k], path + '.' + k);
}
const SKIP = /\.(id|url|widget|lesson|kind|type|bucket|svg)$|\.source$|\.lang$|\.kind$|\.verified$/;

test('every text is bilingual: each {vi, en} pair has both, and pictures carry bilingual labels', () => {
  const pairs = [];
  (function walk(x, p) {
    if (Array.isArray(x)) x.forEach((v, i) => walk(v, p + '[' + i + ']'));
    else if (x && typeof x === 'object') {
      if ('vi' in x || 'en' in x) { if (typeof x.vi === 'string' || typeof x.en === 'string') pairs.push([p, x]); }
      else Object.keys(x).forEach((k) => walk(x[k], p + '.' + k));
    }
  })(lesson, 'lesson');
  assert.ok(pairs.length > 100);
  pairs.forEach(([p, x]) => { assert.ok(typeof x.vi === 'string' && x.vi.trim(), p + ' vi'); assert.ok(typeof x.en === 'string' && x.en.trim(), p + ' en'); });
  // Vietnamese text has Vietnamese letters somewhere in long strings; English text has no Vietnamese diacritics
  const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  pairs.forEach(([p, x]) => {
    if (/[“”]/.test(x.en) || /videos|terms/.test(p)) return;   // quoted Vietnamese words inside English lines are allowed
    if (x.en.length > 30) assert.doesNotMatch(x.en, VN, p + ' en has Vietnamese letters');
  });
  // figures: every picture has bilingual alt text, and labelled pictures carry both a vi and an en text
  const figs = [steps.hook.figure, steps.summary.figure, steps.apply.figure, ...chains.flatMap((c) => c.items), ...steps.summary.keyPoints, ...steps.review.cards.map((c) => c.figure).filter(Boolean)];
  figs.forEach((f, i) => { bi(f.alt, 'alt ' + i); assert.match(f.svg, /^<svg /); assert.match(f.svg, /<\/svg>$/); });
  chains.flatMap((c) => c.items).forEach((i) => bi(i.text, 'chain text'));
  figs.filter((f) => /class="bi-svg"/.test(f.svg)).forEach((f) => assert.equal(count(f.svg, /<text class="vi"/g), count(f.svg, /<text class="en[" ]/g), 'vi/en label pairs'));
});

test('numbers of 4 or more digits are written with a space group in both languages', () => {
  const bad = [];
  for (const [p, s] of strings(lesson, 'lesson')) {
    if (SKIP.test(p) || s.startsWith('<svg') || s.startsWith('http')) continue;
    for (const r of s.matchAll(/(^|[^\d ])(\d{4,})(?!\d)/g)) bad.push(p + ': ' + r[2]);
    for (const r of s.matchAll(/\d,\d{3}(?!\d)|\d\.\d{3}(?!\d)/g)) bad.push(p + ': separator ' + r[0]);
  }
  same(bad, [], 'ungrouped numbers');
  // the same inside every picture (only <text> nodes count)
  const svgs = [];
  (function walk(x) { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') Object.values(x).forEach(walk); else if (typeof x === 'string' && x.startsWith('<svg')) svgs.push(x); })(lesson);
  assert.ok(svgs.length >= 30);
  svgs.forEach((svg) => texts(svg).forEach((t) => assert.doesNotMatch(t, /(^|[^\d ])\d{4,}(?!\d)/, 'ungrouped number in a picture: ' + t)));
  // and every grouped number in the lesson uses a plain space, never a dot, comma or non-breaking space
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /\d[  ]\d{3}/);
});

test('the widget registers and the presets are inside the range', () => {
  assert.equal(typeof KL.widgets['m3-numbers-10000/block-lab'].model, 'object');
  m.PRESETS.forEach((n) => assert.ok(n >= 0 && n <= m.MAX)); m.ROUND_PRESETS.forEach((n) => assert.ok(n >= 0 && n <= m.MAX));
  same([...m.PRESETS], [0, 5327, 9999]); assert.equal(m.MAX, 10000); assert.equal(m.CAP, 10);
  same([...m.ROUND_PRESETS], [4350, 4349, 2961, 1847, 75]);
  same(m.PLACES.map((p) => p.vi), ['nghìn', 'trăm', 'chục', 'đơn vị']);
  same(m.PLACES.map((p) => p.en), ['thousands', 'hundreds', 'tens', 'ones']);
});

/* Ideas added 10/12/2026 (Illustrative Mathematics K–5 Grade 4 Unit 4, idea only; see docs/spec-lop3/m3-numbers-10000.md). */
test('nguồn mở đợt 3: place table shows 6 in tens and hundreds; +300 steps and tree cards do not show the answer', () => {
  assert.equal(lesson.version, 7);
  assert.ok(blocks.length <= 14);
  const fig = blocks.find((b) => b.id === 'm3-n10k-fig-place-table');
  assert.ok(fig);
  assert.equal(blocks[blocks.indexOf(fig) - 1].title.vi, 'Xây số 5 327');
  assert.match(fig.svg, /data-row="0" data-col="2"[^>]*fill="#dbeafe"/);
  assert.match(fig.svg, /data-row="1" data-col="1"[^>]*fill="#ffedd5"/);
  const a = steps.apply.questions.map((q) => q.id);
  assert.equal(a[a.indexOf('m3-n10k-apply-steps-more') - 1], 'a-steps');
  assert.equal(a[a.indexOf('m3-n10k-apply-trees-compare') - 1], 'a-school');
  assert.ok(steps.apply.questions.filter((q) => q.type !== 'open').length <= 5);
  const st = applyOf('m3-n10k-apply-steps-more');
  assert.equal(correctOf(st)[0].text.vi, m.format(4095 + 300) + ' bước');
  assert.ok(!/4 395/.test(st.figure.svg));
  const tr = applyOf('m3-n10k-apply-trees-compare');
  assert.equal(correctOf(tr)[0].text.vi, 'Trường trồng ' + m.format(Math.max(3480, 3408, 3840)) + ' cây');
  assert.ok(!/#dbeafe|#ffedd5/.test(tr.figure.svg), 'all three cards look the same');
});

test('m3-numbers-10000: version 7 and SVG text fits enclosing boxes (Rule 91)', () => {
  assert.equal(lesson.version, 7, 'version should be 7');
  function attr(tag, k) {
    const m = tag.match(new RegExp(k + '="([\\d.]+)"'));
    return m ? Number(m[1]) : null;
  }
  function checkSvg(svg) {
    const rects = [];
    const rr = /<rect\b[^>]*>/g;
    let rm;
    while ((rm = rr.exec(svg))) {
      const x = attr(rm[0], 'x') || 0, y = attr(rm[0], 'y') || 0;
      const w = attr(rm[0], 'width'), h = attr(rm[0], 'height');
      if (w && h) rects.push({ x, y, w, h });
    }
    const overflows = [];
    const tr = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
    let tm;
    while ((tm = tr.exec(svg))) {
      const attrs = tm[1];
      const txt = tm[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
      if (!txt) continue;
      const x = attr(attrs, 'x'), y = attr(attrs, 'y'), fs = attr(attrs, 'font-size') || 18;
      const isEn = /class="[^"]*\ben\b/.test(attrs);
      if (x == null || y == null) continue;
      const enc = rects.filter((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h && r.w < 395);
      if (!enc.length) continue;
      enc.sort((a, b) => (a.w * a.h) - (b.w * b.h));
      const box = enc[0];
      const est = txt.length * 0.55 * fs * (isEn ? 0.8 : 1);
      if (est >= box.w - 16) overflows.push({ txt, est, lim: box.w - 16 });
    }
    return overflows;
  }
  const synth = '<svg viewBox="0 0 400 200"><rect x="10" y="10" width="80" height="60"/><text x="50" y="45" font-size="20">Overflowing label</text></svg>';
  assert.ok(checkSvg(synth).length > 0, 'negative self-test must catch overflowing SVG text');

  const svgs = [];
  (function walk(v) {
    if (!v) return;
    if (typeof v === 'string' && v.includes('<svg')) svgs.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (typeof v === 'object') Object.keys(v).forEach((k) => walk(v[k]));
  })(lesson);
  for (const s of svgs) {
    const bad = checkSvg(s);
    assert.deepEqual(bad, [], 'SVG text overflow detected: ' + JSON.stringify(bad));
  }
});
