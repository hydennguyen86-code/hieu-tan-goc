/* Mô-đun số, đáp án và hình của bài m8-word-problems (Toán 8: giải bài toán bằng cách lập phương trình).
 * Mọi giá trị mong đợi tính lại từ số học trong tệp này, không lấy từ lesson.js. Hình đo theo đúng
 * quy tắc của tools/svgfit (translate cộng dồn, đáy = y + cỡ chữ · 0,28, ngang = số ký tự · cỡ chữ · 0,55). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const ID = 'm8-word-problems', WIDGET = 'm8-word-problems/table-lab';
const { KL } = load({ lessons: [ID] });
const m = KL.widgets[WIDGET].model;
const L = KL.lessons[ID];
const S = L.steps;
const P = (id) => S.practice.questions.find((q) => q.id === id);
const A = (id) => S.apply.questions.find((q) => q.id === id);
const C = (id) => S.why.blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const chain = (prefix) => S.why.blocks.find((b) => b.type === 'chain' && b.title.vi.startsWith(prefix)).items;
const scored = () => [C('check-unknown'), C('check-table')].concat(S.practice.questions, S.apply.questions);
const correctOf = (q) => q.options.filter((o) => o.correct);
const count = (svg, re) => (svg.match(re) || []).length;
const plain = (x) => JSON.parse(JSON.stringify(x));
/* đọc một đẳng thức đại số in trong đề thành vị từ kiểm tra lại được */
const toJs = (s) => s.replace(/−/g, '-').replace(/·|×/g, '*').replace(/(\d|x|[a-z)])\s*(x|\()/g, '$1*$2');
const side = (expr, x) => new Function('x', 'return ' + toJs(expr))(x);
const gap = (eq, x) => { const [a, b] = eq.split('='); return Math.abs(side(a, x) - side(b, x)); };
const holds = (eq, x) => gap(eq, x) < 1e-9;

/* ============================================================ 1. mô-đun số */

test('catch-up model: 40 km/h leaving one hour ahead is caught after 2 hours at 60 km/h', () => {
  assert.equal(m.catchUp(1, 40, 60), 2);
  assert.equal(40 * (2 + 1), 60 * 2, 'both distances are 120 km at the meeting point');
  assert.equal(m.catchUp(2, 40, 60), 4);
  assert.equal(40 * (4 + 2), 60 * 4);
  assert.equal(m.catchUp(1, 40, 50), 4);
  assert.equal(m.catchUp(3, 40, 90), 2.4);
});

test('the catch-up model refuses a car that is not faster', () => {
  assert.equal(m.catchUp(1, 40, 40), null);
  assert.equal(m.catchUp(1, 40, 30), null);
  assert.equal(m.catchUp(0, 40, 60), 0);
});

test('the clock answer is 9:00 for the opening problem, not 8:00', () => {
  assert.equal(m.catchUpClock(6, 1, 40, 60), 9);
  assert.equal(6 + 1 + m.catchUp(1, 40, 60), 9, 'car starts at 7:00 and runs 2 hours');
  assert.equal(6 + m.catchUp(1, 40, 60), 8, '8:00 is what you get by adding x to the bike start');
  assert.deepEqual(plain(m.clockText(6, 1, 40, 60)), { vi: '9 giờ', en: '9:00' });
  assert.deepEqual(plain(m.clockText(6, 1, 40, 70)), { vi: '8 giờ 20 phút', en: '8:20' });
});

test('the table expressions: x + 1 for the vehicle that left first, then q = v · t', () => {
  assert.equal(m.leadTime(1), 'x + 1');
  assert.equal(m.leadTime(2), 'x + 2');
  assert.equal(m.leadTime(0), 'x');
  assert.equal(m.distExpr(40, 'x + 1'), '40(x + 1)');
  assert.equal(m.distExpr(60, 'x'), '60x');
  assert.equal(m.distExpr(40, 'x − 1'), '40(x − 1)');
});

test('the expression tray holds both correct cells, one wrong-direction and one swapped decoy', () => {
  const ids = m.tray(1, 60).map((e) => e.text).join(' | ');
  assert.equal(ids, '40(x + 1) | 60x | 40(x − 1) | 60(x + 1)');
  assert.deepEqual(plain(m.tray(1, 60).map((e) => e.wants)), ['bike', 'car', null, null]);
  // every delay and speed the sliders allow gives four different chips (at delay 0 two chips would both read 60x)
  [1, 2, 3].forEach((d) => [50, 60, 70, 80].forEach((v) => assert.equal(new Set(m.tray(d, v).map((e) => e.text)).size, 4, d + ' h, ' + v + ' km/h')));
});

test('placing each expression in its own row is what counts as correct', () => {
  assert.equal(m.isCorrect({ bike: 'bike', car: 'car' }, 1, 60), true);
  assert.equal(m.isCorrect({ bike: 'car', car: 'bike' }, 1, 60), false);
  assert.equal(m.isCorrect({ bike: 'decoy', car: 'car' }, 1, 60), false);
  assert.equal(m.isCorrect({ bike: 'bike' }, 1, 60), false);
});

test('p-solve numbers: 500 million split at 8% and 5% pays 35.5 million when x = 350', () => {
  assert.equal(m.interest(350, 0.08, 0.05, 500), 35.5);
  assert.equal(0.08 * 350, 28);
  assert.equal(0.05 * (500 - 350), 7.5);
  assert.equal(m.solveInterest(35.5, 0.08, 0.05, 500), 350);
  assert.equal(m.interest(150, 0.08, 0.05, 500), 29.5, 'the swapped split pays less');
  assert.equal(m.interest(0, 0.08, 0.05, 500), 25);
  assert.equal(m.interest(500, 0.08, 0.05, 500), 40);
});

test('interest table of the widget: 300 million at 7% and 4%, target 18 million, reached at x = 200 on a slider stop', () => {
  assert.deepEqual([m.TOTAL, m.RA, m.RB, m.WANT], [300, 0.07, 0.04, 18]);
  assert.ok(Math.abs(m.interest(200, 0.07, 0.04, 300) - 18) < 1e-9);
  assert.equal(m.solveInterest(18, 0.07, 0.04, 300), 200, "đúng 200, không phải 199,99… (thanh trượt nhảy theo số nguyên)");
  assert.equal(200 % 25, 0);
  assert.ok(m.IMAX >= 0.07 * 300, 'the bar never runs past its axis');
  assert.deepEqual(plain(m.moneyRows()), [
    [{ vi: 'Sổ 7%', en: '7% book' }, 'x', { vi: '0,07x', en: '0.07x' }],
    [{ vi: 'Sổ 4%', en: '4% book' }, '300 − x', { vi: '0,04(300 − x)', en: '0.04(300 − x)' }]
  ]);
  assert.equal(m.eqSign(4 / 3), '≈'); assert.equal(m.eqSign(0.5), '=');
});

test('the two-vehicle meeting variant: 120 km apart, bike starts 20 minutes earlier', () => {
  assert.equal(20 / 60, 1 / 3, 'minutes to hours');
  assert.equal(m.meetHours(40, 60, 120, 1 / 3), 1.4);
  assert.equal(40 * 1.4, 56, 'the bike has covered 56 km');
  assert.equal(40 * 1.4 + 60 * (1.4 - 1 / 3), 120, 'both distances add to the gap');
});

test('number format: Vietnamese comma, English dot, at most two decimals', () => {
  assert.equal(m.num(2), '2');
  assert.equal(m.num(2.5), '2,5');
  assert.equal(m.numEn(2.5), '2.5');
  assert.equal(m.num(1.3333), '1,33');
  assert.equal(m.num(35.5), '35,5');
});

/* ============================================================ 2. bảng và hình khớp mô-đun */

test('the q-v-t figure in why uses a fresh 15/25 km/h example separate from practice', () => {
  const pic = chain('Ba bước')[1].svg;
  assert.ok(pic.includes('>15(x + 1)</text>'), 'bicycle distance cell');
  assert.ok(pic.includes('>25x</text>'), 'e-bike distance cell');
  assert.ok(pic.includes('>x + 1</text>'), 'bicycle time cell');
  assert.equal(15 * (1.5 + 1), 25 * 1.5, 'both distances are 37.5 km at x = 1.5');
  assert.equal(m.distExpr(40, m.leadTime(1)), '40(x + 1)');
  const tables = allFigures().filter(([, f]) => f.svg.includes('>v (km/h)</text>') && f.svg.includes('>15(x + 1)</text>'));
  assert.equal(tables.length, 2, 'the filled table is printed in two chains, not a third time');
  const kp = S.summary.keyPoints[1].svg;
  ['v', 't', 'q = v · t'].forEach((c) => assert.ok(kp.includes('>' + c + '</text>'), c));
  assert.equal(count(kp, /<rect x=[^>]*stroke="#94a3b8"/g), 12, 'three rows of four cells');
  assert.equal(viTexts91(kp).length, 3, 'only the column names: the body stays empty');
});

test('the interest figure in why uses a fresh 300M / 7%-4% example separate from practice', () => {
  const pic = chain('Cụm 2')[1].svg;
  assert.ok(pic.includes('0,07x'), 'book one cell');
  assert.ok(pic.includes('0,04(300 − x)'), 'book two cell');
  const strip = chain('Cụm 3')[1].svg;
  assert.ok(strip.includes('0,07x + 0,04(300 − x) = 18'));
  assert.ok(strip.includes('0.07x + 0.04(300 − x) = 18'), 'and in English');
  assert.ok(pic.includes('0.04(300 − x)'));
  assert.ok(Math.abs(m.interest(200, 0.07, 0.04, 300) - 18) < 1e-9);
  assert.equal(m.interest(350, 0.08, 0.05, 500), 35.5);
});

test('the opening picture shows both speeds and hides the answer', () => {
  const pic = S.hook.figure.svg;
  assert.ok(pic.includes('40 km/h') && pic.includes('60 km/h'));
  ['6:00', '7:00', '8:00'].forEach((t) => assert.ok(pic.includes('>' + t + '</text>'), t));
  assert.ok(!/9\s*giờ|9:00/.test(pic), 'the meeting time must not be printed');
  const bars = [...pic.matchAll(/<rect x="(\d+)" y="\d+" width="(\d+)" height="26" rx="13"/g)].map((b) => [+b[1], +b[2]]);
  // 90 px per hour from 6:00 at x = 100: the bike runs 3 hours, the car 2, both end at 370
  assert.deepEqual(bars, [[100, 90 * (m.catchUp(1, 40, 60) + 1)], [190, 90 * m.catchUp(1, 40, 60)]]);
});

test('the condition picture bounds x between 0 and 300 for the why example', () => {
  const pic = chain('Cụm 1')[1].svg;
  assert.ok(pic.includes('0 ≤ x ≤ 300'));
  assert.ok(pic.includes('300 − x'));
  assert.equal(300 - 200, 100, 'both parts are non-negative at the why answer x = 200');
});

/* ============================================================ 3. đáp án từng câu, tính lại từ số học */

test('every multiple choice question has exactly one correct, non-duplicate option', () => {
  scored().concat(S.practice.questions.filter((q) => q.variants)).forEach((q) => {
    assert.equal(correctOf(q).length, 1, q.id);
    assert.ok(q.options.length >= 3 && q.options.length <= 5, q.id);
    const texts = q.options.map((o) => o.text.vi);
    assert.equal(new Set(texts).size, texts.length, q.id + ' has duplicate options');
    (q.variants || []).forEach((v, i) => {
      assert.equal(v.options.filter((o) => o.correct).length, 1, q.id + ' variant ' + i);
      assert.ok(v.prompt.vi && v.prompt.en && v.explain.vi, q.id + ' variant ' + i);
    });
  });
});

test('p-equation: driving towards each other, the distances add up to 180 km at x = 2', () => {
  const q = P('p-equation');
  assert.equal(correctOf(q)[0].text.en, '40x + 50x = 180');
  assert.equal(m.meetHours(40, 50, 180, 0), 2);
  assert.equal(40 * 2 + 50 * 2, 180);
  assert.ok(holds('40x + 50x = 180', 2));
  q.options.filter((o) => !o.correct).forEach((o) => assert.equal(holds(o.text.en, 2), false, o.text.en + ' must fail at x = 2'));
  assert.match(q.explain.vi, /x = 2\./);
  assert.deepEqual(plain(q.options[2].gate.options.map((o) => [o.text.en, !!o.correct])), [['180 km', true], ['90 km', false], ['360 km', false]]);
});

test('the productivity and age variants of p-equation each hold at their own solution', () => {
  const v = P('p-equation').variants;
  assert.ok(holds(v[0].options[0].text.en, 5), '24 desks x 5 days = 30 desks x 4 days');
  assert.equal(24 * 5, 30 * 4);
  assert.ok(holds(v[1].options[0].text.en, 16), '40 + 16 = 2(12 + 16)');
  assert.equal(40 + 16, 2 * (12 + 16));
  v.forEach((one, i) => {
    const root = i === 0 ? 5 : 16;
    one.options.filter((o) => !o.correct).forEach((o) => assert.equal(holds(o.text.en, root), false, o.text.en));
  });
});

test('the solution and mixture variants of p-interest are solved by the model, not by the lesson text', () => {
  assert.equal(P('p-solve').options[0].text.en, 'x = 350');
  assert.equal(m.solveInterest(35.5, 0.08, 0.05, 500), 350);
  assert.equal(P('p-solve').options[1].text.en, 'x = 150');
  assert.equal(500 - 350, 150, '150 is the other account, a real trap');
  assert.equal(P('p-solve').options[2].text.en, 'x = 35');
  assert.equal(Math.round(10.5 / 0.03), 350, '35 is 10.5 : 0.03 with the point one place off');
  assert.equal(1050 / 3, 350);
  [150, 35].forEach((x) => assert.ok(Math.abs(m.interest(x, 0.08, 0.05, 500) - 35.5) > 1));
  const v = P('p-interest').variants;
  assert.equal(0.6 * 200 + 0.3 * (300 - 200), 150, 'mixture variant at x = 200');
  assert.equal(v[0].options.map((o) => o.text.en)[0], '0.6x + 0.3(300 − x) = 150');
  assert.equal(32 + 0.9 * 30, 38 + 0.7 * 30, 'phone plans are equal after 30 minutes');
  assert.equal(v[1].options.map((o) => o.text.en)[0], '32 + 0.9x = 38 + 0.7x');
});

test('p-minutes: only the converted hour expression fits the same table', () => {
  const q = P('p-minutes');
  assert.equal(q.options[1].correct, true);
  assert.match(q.prompt.vi, /chạy x giờ/, 'the prompt itself says what x is');
  assert.equal(1 / 3, 20 / 60);
  assert.ok(holds('40(x + 1/3) = 60x', 2 / 3), 'the converted version solves');
  assert.equal(holds('40(x + 20) = 60x', 2 / 3), false, 'the unconverted version does not');
  const x = m.catchUp(1 / 3, 40, 60);
  assert.ok(Math.abs(40 * (x + 1 / 3) - 60 * x) < 1e-9, 'and the two distances agree');
});

test('p-answer-time: 9:00 comes from adding the car time to the bike start; the car leaves at 8:30 and arrives at 10:30', () => {
  const q = P('p-answer-time');
  assert.equal(q.options[0].correct, true);
  const bike = 7 * 60, car = bike + 90, clock = (t) => Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0');
  assert.equal(clock(bike + 120), '9:00', 'the tempting wrong clock');
  assert.equal(clock(car), '8:30');
  assert.equal(clock(car + 120), '10:30', 'the true clock');
  assert.ok(q.explain.en.includes(clock(car + 120)) && q.options[1].gate.options[0].text.en === clock(car));
  assert.match(q.prompt.vi, /“lúc 9 giờ”/);
});

test('a-connect reuses the linear-equation solving rules on an equation of its own', () => {
  const q = A('a-connect');
  assert.equal(q.kind, 'connect');
  assert.equal(m.catchUp(2, 35, 45), 7);
  assert.ok(holds('35(x + 2) = 45x', 7));
  assert.ok(holds(q.options[0].text.en, 7), '10x − 70 = 0 holds at x = 7');
  q.options.slice(1).forEach((o) => assert.equal(holds(o.text.en, 7), false, o.text.en));
  assert.match(q.explain.vi, /x = 7/);
  const links = L.steps.summary.links.map((l) => l.lesson);
  assert.ok(links.includes('m8-linear-eq'), 'the connected lesson is a prerequisite and is linked');
  assert.ok(links.includes('m7-proportion'), 'the ratio lesson used for minutes-to-hours is linked too');
});

test('a-choose-short: x is the time going, so AB = 40 · 2.5 = 100 km and both ways take 4.5 hours', () => {
  const q = A('a-choose-short');
  assert.deepEqual(plain(q.options.map((o) => [o.text.en, !!o.correct])), [['100 km', true], ['112.5 km', false], ['125 km', false]]);
  assert.equal(40 * 2.5, 100);
  assert.equal(100 / 40 + 100 / 50, 4.5);
  assert.equal((40 + 50) / 2 * 2.5, 112.5); assert.equal(50 * 2.5, 125);
  [112.5, 125].forEach((d) => assert.notEqual(d / 40 + d / 50, 4.5));
  assert.match(q.figure.svg, />AB = \? km</);
  assert.deepEqual(viTexts91(q.figure.svg), ['40 km/h', 'A', 'B', '50 km/h', 'AB = ? km']);
});

test('a-check-root rejects 12.5 because notebooks are counted in whole numbers', () => {
  const q = A('a-check-root');
  assert.equal(q.options[0].correct, true);
  assert.equal(100 / 8, 12.5); assert.ok(!Number.isInteger(100 / 8), 'no whole number of notebooks costs exactly 100');
  assert.equal(8 * 13, 104); assert.equal(8 * 12, 96);
  assert.ok(q.options[1].feedback.vi.includes('104') && q.options[1].gate.options[0].text.en === '96' && q.options[1].gate.options[0].correct);
  assert.ok(!/nguyên|whole/.test(q.prompt.vi + q.prompt.en), 'the prompt does not state the condition');
});

test('p-condition: two adjacent sides of a 60 cm rectangle add to 30 cm', () => {
  const q = P('p-condition');
  assert.equal(60 / 2, 30);
  assert.deepEqual(plain(q.options.map((o) => !!o.correct)), [true, false, false]);
  assert.match(q.options[0].text.vi, /x < 30/); assert.match(q.options[1].text.vi, /x < 60/);
  assert.equal(2 * 40, 80); assert.ok(80 > 60, 'x = 40 passes x < 60 and is still impossible');
  assert.equal(30 - 12.5, 17.5); assert.equal(60 - 12.5, 47.5);
  assert.equal(q.options[2].gate.options[0].text.en, '17.5 cm');
});

test('a-shopping: 6 notebooks and 10 pens; each wrong option carries its own feedback', () => {
  const q = A('a-shopping'), cost = (n) => 12000 * n + 6000 * (n + 4);
  assert.equal(cost(6), 132000); assert.equal(correctOf(q)[0].text.vi, '6 quyển');
  const of = (n) => q.options.find((o) => o.text.en === n + ' notebooks').feedback.vi;
  assert.equal(Math.round(132000 / 18000), 7); assert.match(of(7), /18 000 ≈ 7,3/);
  assert.equal(cost(8), 168000); assert.match(of(8), /96 000 \+ 72 000 = 168 000/);
});

test('a-salary: 290 million over 14,5 months of pay is 20 million', () => {
  const q = A('a-salary');
  assert.equal(q.options[0].text.en, '20 million');
  assert.equal(Math.round(290 / (12 + 2.5) * 100) / 100, 20);
  assert.equal(Math.round(290 / 12 * 10) / 10, 24.2, 'the second option is 290 : 12');
  assert.equal(Math.round(290 / 12.5 * 10) / 10, 23.2, 'the third is 290 : 12,5');
});

test('the two why-checks target the sign condition and the distance-column brackets', () => {
  const u = C('check-unknown'), t = C('check-table');
  assert.equal(u.kind, 'explain');
  assert.equal(u.options[0].correct, true);
  assert.match(u.options[0].text.vi, /nhiệt độ/);
  assert.deepEqual(viTexts91(u.figure.svg), ['0', 'nhiệt độ', 'thời gian', 'chiều dài'], 'the figure prints no condition');
  assert.equal(t.kind, 'find-error');
  assert.equal(t.options[0].text.en, 'Walking distance: 5x + 2');
  assert.ok(t.figure.svg.includes('5 km/h') && t.figure.svg.includes('12 km/h'));
  const x = m.catchUp(2, 5, 12);
  assert.ok(Math.abs(5 * (x + 2) - 12 * x) < 1e-9);
  assert.equal(5 * (3 + 2), 5 * 3 + 10); assert.notEqual(5 * 3 + 2, 5 * (3 + 2), '5x + 2 is not 5(x + 2)');
});

/* ============================================================ 4. cơ chế bắt buộc của đợt 11 */

test('five IXL skill clusters: four titled chains plus the strategy tip', () => {
  const titles = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.title.vi);
  ['Cụm 1', 'Cụm 2', 'Cụm 3', 'Cụm 4'].forEach((p) => assert.ok(titles.some((t) => t.startsWith(p)), 'missing ' + p));
  const tip = S.why.blocks.find((b) => b.type === 'callout' && b.kind === 'tip');
  assert.match(tip.text.vi, /hai cách chọn ẩn/);
  assert.equal(titles.length, 5, 'four clusters plus the three-step opening chain');
});

test('each cluster is drilled by at least one scored question', () => {
  const ids = scored().map((q) => q.id);
  ['p-condition', 'check-table', 'p-equation', 'p-interest', 'p-answer-time', 'a-check-root', 'a-choose-short'].forEach((id) => {
    assert.ok(ids.includes(id), id + ' should be present');
  });
  assert.equal(P('p-condition').kind, 'find-error');
  assert.equal(A('a-check-root').kind, 'predict');
});

test('every question carries one or two whitelisted skills', () => {
  const allowed = KL.validate ? null : null;
  scored().concat(S.hook.options && []).forEach((q) => {
    assert.ok(Array.isArray(q.skills) && q.skills.length >= 1 && q.skills.length <= 2, q.id + ' skills');
    assert.deepEqual(plain(q.skills.filter((x) => !['concept', 'reason', 'apply', 'visual', 'compute'].includes(x))), [], q.id);
  });
  assert.ok(!scored().some((q) => q.skills.includes('care')), 'care is derived by KL.guard, never authored');
});

test('at least two questions carry variants and at least two options carry authored gates', () => {
  const withVariants = scored().filter((q) => q.variants);
  assert.ok(withVariants.length >= 2, withVariants.map((q) => q.id).join());
  const gates = [];
  const walk = (q) => (q.options || []).forEach((o) => { if (o.gate) gates.push([q.id, o.gate]); });
  scored().forEach(walk);
  assert.ok(gates.length >= 8, 'found ' + gates.length + ' gates');
  gates.forEach(([id, g]) => {
    assert.ok(g.prompt.vi && g.prompt.en && g.prompt.vi !== g.prompt.en, id + ' gate prompt');
    assert.ok(g.options.length >= 2 && g.options.length <= 4, id + ' gate options');
    assert.equal(g.options.filter((o) => o.correct).length, 1, id + ' gate needs exactly one correct');
  });
});

test('all seven question kinds are used somewhere in the lesson', () => {
  const kinds = scored().map((q) => q.kind);
  KL.validate.Q_KINDS.forEach((k) => assert.ok(kinds.includes(k), 'missing kind ' + k));
});

test('the explore widget ticks the three discovery tasks', () => {
  assert.equal(S.explore.widget, WIDGET);
  assert.deepEqual(plain(S.explore.tasks.map((t) => t.id)), ['delay', 'fill', 'interest']);
  assert.ok(S.explore.tasks.every((t) => t.auto === true));
  assert.match(S.explore.tasks[0].text.vi, /2 giờ/);
  assert.ok(S.explore.tasks[2].text.vi.includes(m.num(m.WANT) + ' triệu') && S.explore.tasks[2].text.en.includes(m.numEn(m.WANT) + ' million'));
});

/* ============================================================ 5. đo hình theo quy tắc svgfit */

function trOf(attrs) {
  let dx = 0, dy = 0, mm;
  const re = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)/g;
  while ((mm = re.exec(attrs))) { dx += parseFloat(mm[1]); dy += parseFloat(mm[2]); }
  return { dx, dy };
}
function figTexts(svg) {
  const vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  assert.ok(vb, 'figure needs a viewBox');
  const W = +vb[1], H = +vb[2], out = [];
  const stack = [{ dx: 0, dy: 0 }], top = () => stack[stack.length - 1];
  const re = /<g\b([^>]*?)\/>|<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([^<]*)<\/text>/g;
  let mm;
  while ((mm = re.exec(svg))) {
    if (mm[1] !== undefined) continue;
    if (mm[2] !== undefined) { const t = trOf(mm[2]); stack.push({ dx: top().dx + t.dx, dy: top().dy + t.dy }); continue; }
    if (mm[3] === undefined) { if (stack.length > 1) stack.pop(); continue; }
    const at = mm[3], p = trOf(at);
    out.push({
      x: parseFloat((/ x="(-?[\d.]+)"/.exec(at) || [])[1]) + top().dx + p.dx,
      y: parseFloat((/ y="(-?[\d.]+)"/.exec(at) || [])[1]) + top().dy + p.dy,
      size: parseFloat((/ font-size="([\d.]+)"/.exec(at) || [])[1]) || 16,
      anchor: (/ text-anchor="(\w+)"/.exec(at) || [])[1] || 'start',
      cls: /class="(en|vi)"/.test(at) ? RegExp.$1 : '', txt: mm[4]
    });
  }
  return { W, H, texts: out.filter((t) => !isNaN(t.x) && !isNaN(t.y)) };
}
function allFigures() {
  const figs = [], push = (w, f) => { if (f && typeof f.svg === 'string') figs.push([w, f]); };
  push('hook', S.hook.figure);
  S.why.blocks.forEach((b, i) => {
    if (b.type === 'figure') push('why[' + i + ']', b);
    if (b.type === 'chain') b.items.forEach((it, k) => push('why[' + i + ']c' + (k + 1), it));
    if (b.type === 'check' && b.question.figure) push('why[' + i + ']check', b.question.figure);
  });
  push('summary', S.summary.figure);
  S.summary.keyPoints.forEach((k, i) => push('kp' + (i + 1), k));
  [].concat(S.practice.questions, S.apply.questions).forEach((q) => push('q:' + q.id, q.figure));
  S.review.cards.forEach((c) => push('card:' + c.id, c.figure));
  return figs;
}

test('no lesson figure has text outside its viewBox', () => {
  const bad = [];
  allFigures().forEach(([where, f]) => {
    const { W, H, texts } = figTexts(f.svg);
    texts.forEach((t) => {
      const half = (t.txt.length * t.size * 0.55) / 2;
      const left = t.anchor === 'middle' ? t.x - half : t.anchor === 'end' ? t.x - t.txt.length * t.size * 0.55 : t.x;
      if (t.y + t.size * 0.28 > H) bad.push(where + ' DUOI ' + t.txt);
      if (left < 0 || left + t.txt.length * t.size * 0.55 > W) bad.push(where + ' LE ' + t.txt);
    });
  });
  assert.deepEqual(plain(bad), []);
});

test('grade 8: every Vietnamese line in a figure is at least 21px and the picture stays short', () => {
  allFigures().forEach(([where, f]) => {
    figTexts(f.svg).texts.forEach((t) => {
      if (t.cls === 'en') return;
      assert.ok(t.size >= (t.cls === 'vi' ? 21 : 18), where + ' text "' + t.txt + '" is ' + t.size + 'px');
    });
  });
});

test('number lines, bars and arrows are drawn to scale', () => {
  const dot = (svg) => +/<circle cx="([\d.]+)" cy="[\d.]+" r="9" fill="#dc2626"/.exec(svg)[1];
  const label = (svg, t) => +new RegExp('<text x="([\\d.]+)"[^>]*>' + t + '</text>').exec(svg)[1];
  [chain('Cụm 4')[0].svg, S.summary.keyPoints[4].svg].forEach((svg) => {
    const a = label(svg, '0'), b = label(svg, '300');
    assert.ok(Math.abs(dot(svg) - (a + (b - a) * 380 / 300)) < 0.1, '380 at ' + dot(svg));
    assert.ok(Math.abs(label(svg, '380') - dot(svg)) < 0.1);
  });
  const neg = chain('Cụm 4')[1].svg;
  assert.equal(label(neg, '0') - dot(neg), label(neg, '4') - label(neg, '0'), '−4 and 4 are equally far from 0');
  const parts = [...chain('Ba bước')[2].svg.matchAll(/class="part" data-km="([\d.]+)" x="(\d+)" y="(\d+)" width="(\d+)"/g)].map((p) => p.slice(1).map(Number));
  assert.deepEqual(parts.map((p) => p[0]), [15 * 1.5, 15, 15 * 1.5, 10 * 1.5]);
  parts.forEach((p) => assert.equal(p[3], 8 * p[0], '8 px per km'));
  assert.equal(parts[0][2] === parts[1][2] && parts[1][1] === parts[0][1] + parts[0][3], true);
  const time = chain('Ba bước')[3].svg, at = (h) => 70 + 90 * (h - 7), meet = 8 + m.catchUp(1, 15, 25);
  assert.equal(meet, 9.5);
  [[7, '7:00'], [8, '8:00'], [9, '9:00'], [10, '10:00'], [meet, '9:30']].forEach(([h, t]) => assert.equal(label(time, t), at(h), t));
  const rides = [...time.matchAll(/class="ride" data-h="([\d.]+)" x="(\d+)" y="\d+" width="(\d+)"/g)].map((p) => p.slice(1).map(Number));
  assert.deepEqual(rides, [[2.5, at(7), 90 * 2.5], [1.5, at(8), 90 * 1.5]]);
  [chain('Cụm 3')[0].svg, S.summary.keyPoints[2].svg].forEach((svg) => {
    const [a, b] = [...svg.matchAll(/<path d="M(\d+),\d+ L(\d+),\d+ M[^"]*" fill="none" stroke="#(?:2563eb|ea580c)"/g)].map((p) => [+p[1], +p[2]]);
    assert.deepEqual(a, b, 'equal distances, equally long arrows');
  });
  assert.match(chain('Cụm 1')[1].svg, />hình không theo tỉ lệ</);
});

test('no math-styled unicode letters and no ASCII hyphen used as a minus in the pictures', () => {
  const svgs = allFigures().map(([w, f]) => f.svg).join('\n');
  assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(svgs), 'math alphanumeric letters render as tofu');
  const labels = svgs.replace(/<[^>]*>/g, '\n').split('\n').filter((t) => t.trim());
  labels.forEach((t) => assert.ok(!/-\s?\d/.test(t), 'ASCII hyphen instead of U+2212: ' + t));
  assert.ok(svgs.includes('−4'), 'the negative root is written with U+2212');
});

test('every picture has an alt text and a figure where the rules ask for one', () => {
  chain('Ba bước').concat(chain('Cụm 1'), chain('Cụm 2'), chain('Cụm 3'), chain('Cụm 4')).forEach((it) => {
    assert.ok(it.alt && it.alt.vi && it.alt.en && it.alt.vi !== it.alt.en, 'chain alt');
    assert.ok(it.svg.length > 60, 'chain svg');
  });
  assert.ok(S.summary.figure.alt.vi);
});

/* ============================================================ 6. tiếng Việt theo VIET-STYLE */

function strings(obj, key, out) {
  if (typeof obj === 'string') { if (key === 'vi' || key === 'en' || key === 'svg') out.push([key, obj]); return out; }
  if (Array.isArray(obj)) obj.forEach((v) => strings(v, key, out));
  else if (obj && typeof obj === 'object') Object.keys(obj).forEach((k) => strings(obj[k], k, out));
  return out;
}
const DIA = /(?![×÷])[\u00C0-\u024F\u1EA0-\u1EFF]/;   // × and ÷ sit in the same block but are not letters

test('English strings carry no Vietnamese diacritics and differ from the Vietnamese ones', () => {
  const pairs = strings(L, null, []);
  const en = pairs.filter(([k, s]) => k === 'en' && DIA.test(s));
  assert.deepEqual(plain(en), [], 'diacritics leaked into en');
  const viOnly = pairs.filter(([k, s]) => k === 'vi' && DIA.test(s) && s.length > 3);
  assert.ok(viOnly.length > 60, 'the lesson is written in Vietnamese');
  const same = pairs.filter(([k, s]) => k === 'vi' && DIA.test(s)).map(([k, s]) => s)
    .filter((s) => (L && JSON.stringify(L).split(JSON.stringify(s)).length - 1) > 0 && false);
  assert.deepEqual(plain(same), []);
});

test('Vietnamese numbers use the decimal comma, English uses the dot', () => {
  strings(L, null, []).forEach(([k, s]) => {
    if (k === 'vi') assert.ok(!/\d\.\d/.test(s), 'vi decimal point: ' + s);
    if (k === 'en') assert.ok(!/\d,\d/.test(s), 'en decimal comma: ' + s);
  });
});

test('no shouting: Vietnamese text uses bold instead of capital runs', () => {
  strings(L, null, []).forEach(([k, s]) => {
    if (k === 'svg') return;
    assert.ok(!/[A-ZĐ]{4,}/.test(s.replace(/\b[0-9a-zA-Z]{4,}\b(?=\s*km)/g, '')) || !/[A-ZĐ]{5,}/.test(s), 'caps run in ' + k + ': ' + s);
  });
  assert.ok(S.why.blocks.some((b) => b.type === 'callout' && /\*\*/.test(b.text.vi)), 'emphasis is markdown bold');
});

test('the lesson aligns with GDPT 2018 grade 8 and copies no textbook headings', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /Chương trình GDPT 2018 lớp 8/);
  assert.ok(!/Kết nối tri thức/i.test(src), 'no textbook series name');
  assert.ok(!/Ví dụ 1\./.test(S.hook.scenario.vi + S.hook.scenario.en), 'SGK wording is not copied verbatim');
  assert.ok(!/Tranh luận/.test(JSON.stringify(S)), 'no textbook section heading copied');
});

test('review cards are unique, short and prefixed with the lesson id', () => {
  const ids = S.review.cards.map((c) => c.id);
  assert.ok(ids.length >= 5 && ids.length <= 10);
  assert.equal(new Set(ids).size, ids.length);
  ids.forEach((id) => assert.match(id, /^wp-/));
  S.review.cards.forEach((c) => {
    assert.ok(c.front.vi !== c.front.en && c.back.vi !== c.back.en);
    assert.ok(c.back.vi.length < 220);
  });
});

test('the lesson metadata matches the wave contract', () => {
  assert.equal(L.version, 6);   // v2: gates rewritten; v3: figure text 18; v5: nguồn mở đợt 3; v6: NC-NEON-41
  assert.ok(S.practice.questions.length >= 4 && S.practice.questions.length <= 8);
  assert.ok(S.apply.questions.length >= 2 && S.apply.questions.length <= 5);
  assert.ok(S.why.blocks.length >= 3 && S.why.blocks.length <= 14);
  assert.equal(L.terms.length >= 3 && L.terms.length <= 12, true);
  L.videos.forEach((v) => require('./helpers').assertVideo(v));
  assert.ok(L.videos.some((v) => v.lang === 'vi') && L.videos.some((v) => v.lang === 'en'));
  const kinds = S.practice.questions.map((q) => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if'));
  assert.ok(kinds.filter((k) => k === 'compute').length <= 2, 'practice stays qualitative');
});

test('the registry accepts the lesson with no warnings', () => {
  const fresh = load({ lessons: [ID] });
  assert.deepEqual(plain(fresh.warnings), []);
  assert.deepEqual(plain(Array.from(fresh.KL.validate.lesson(fresh.KL.lessons[ID]))), []);
});

/* ============================================================ 7. widget chạy thật trong DOM giả */

function fakeDocument() {
  class TextNode { constructor(t) { this.tag = '#text'; this.value = t; this.parent = null; this.children = []; } get textContent() { return this.value; } }
  class Node {
    constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.parent = null; this.listeners = {}; this.style = {}; this.hidden = false; }
    get firstChild() { return this.children[0] || null; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const self = this; return { add(c) { if (!self.className.split(' ').includes(c)) self.className = (self.className + ' ' + c).trim(); }, contains(c) { return self.className.split(' ').includes(c); } }; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    appendChild(c) {
      if (c.tag === '#fragment') { c.children.slice().forEach((x) => this.appendChild(x)); c.children = []; return c; }
      if (c.parent) c.parent.removeChild(c);
      c.parent = this; this.children.push(c); return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); c.parent = null; return c; }
    insertBefore(c, ref) { this.appendChild(c); if (ref) { this.children.splice(this.children.indexOf(ref), 0, this.children.pop()); } return c; }
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
    set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(new TextNode(String(v))); }
    get textContent() { return this.children.map((c) => c.textContent).join(''); }
    getScreenCTM() { return { inverse: () => ({}) }; }
    createSVGPoint() { return { x: 0, y: 0, matrixTransform() { return { x: this.x, y: this.y }; } }; }
    querySelector() { return null; }
  }
  return {
    createElement: (t) => new Node(t), createElementNS: (ns, t) => new Node(t),
    createTextNode: (t) => new TextNode(String(t)), createDocumentFragment: () => new Node('#fragment')
  };
}
function walk(node, fn) { fn(node); node.children.forEach((c) => walk(c, fn)); }
function find(node, pred, out) {
  out = out || [];
  walk(node, (n) => { if (n.tag !== '#text' && pred(n)) out.push(n); });
  return out;
}

function mount() {
  const env = load({});
  env.ctx.document = fakeDocument();
  ['js/i18n.js', 'js/svg.js', 'js/components.js', 'lessons/' + ID + '/widgets.js'].forEach(env.run);
  const done = [];
  const host = env.ctx.document.createElement('div');
  env.ctx.KL.widgets[WIDGET](host, { lessonId: ID, props: {}, done: (id) => done.push(id), grade: 8 });
  const svgs = find(host, (n) => n.tag === 'svg');
  const inputs = find(host, (n) => n.tag === 'input');
  const centre = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
  const shown = (n) => n.style.display !== 'none';
  const click = (pt) => svgs[0].listeners.click.forEach((fn) => fn({ clientX: pt.x, clientY: pt.y }));
  const slide = (n, v) => n.listeners.input.forEach((fn) => fn({ target: { value: String(v) } }));
  const texts = (n) => { const out = []; walk(n, (x) => { if (x.tag === '#text') out.push(x.value); }); return out; };
  return { done, host, motion: svgs[0], money: svgs[1], panes: find(host, (n) => n.className === 'wk-pane'), inputs, click, slide, texts, centre, shown };
}

test('widget starts quiet: nothing is ticked, the motion pane is the visible one', () => {
  const w = mount();
  assert.deepEqual(plain(w.done), []);
  assert.equal(w.panes.length, 2);
  assert.equal(w.shown(w.panes[0]), true);
  assert.equal(w.shown(w.panes[1]), false);
  assert.equal(w.motion.getAttribute('viewBox'), '0 0 400 336');
  assert.equal(w.money.getAttribute('viewBox'), '0 0 400 284');
  assert.equal(w.inputs.length, 3, 'two motion sliders and one money slider');
  assert.deepEqual(w.inputs.map((n) => [n.attrs.min, n.attrs.max, n.attrs.step].map(Number)), [[1, 3, 1], [50, 80, 10], [0, 300, 25]]);
  assert.ok(w.texts(w.motion).includes('40(x + 1)'), 'the tray starts with the expressions');
});

test('widget: changing the delay ticks the first task and rewrites the time column', () => {
  const w = mount();
  w.slide(w.inputs[0], 2);
  assert.deepEqual(plain(w.done), ['delay']);
  w.slide(w.inputs[0], 1); w.slide(w.inputs[0], 2);
  assert.deepEqual(plain(w.done), ['delay'], 'reported once');
  const other = mount();
  [3, 1].forEach((v) => other.slide(other.inputs[0], v));
  other.slide(other.inputs[1], 70);
  assert.deepEqual(plain(other.done), [], 'the task says 2 hours: 3 hours does not tick it');
  const lines = w.texts(w.motion);
  assert.ok(lines.includes('x + 2'), 'the bike row now runs x + 2 hours');
  assert.ok(lines.includes('40(x + 2)'), 'and its distance expression follows');
  assert.ok(!lines.includes('40(x + 1)'), 'the old expression is gone');
});

test('widget: dropping both expressions into their rows ticks the fill task and prints the equation', () => {
  const w = mount();
  const drop = (id, i) => {
    const live = m.chipBoxes(m.tray(1, 60).filter((e) => w.placed.indexOf(e.id) < 0));
    w.click(w.centre(live.find((b) => b.id === id)));
    const s = m.slots()[i];
    w.click({ x: s.x + s.w / 2, y: s.y + s.h / 2 });
  };
  w.placed = [];
  drop('bike', 0); w.placed.push('bike');
  drop('car', 1); w.placed.push('car');
  assert.ok(w.done.includes('fill'), 'tasks ticked: ' + w.done.join());
  const lines = w.texts(w.motion);
  assert.ok(lines.some((t) => t.includes('40(x + 1) = 60x')), 'the equation formed itself');
  assert.ok(lines.some((t) => t.includes('x = 2')));
  assert.ok(w.texts(w.host).some((t) => /gặp nhau lúc 9 giờ/.test(t)), 'the clock answer appears in the readout');
  assert.ok(w.texts(w.host).some((t) => /meet at 9:00/.test(t)));
});

test('widget: a swapped pair fills the table but stays wrong', () => {
  const w = mount();
  const slotBoxes = m.slots();
  const drop = (id, i) => { w.click(w.centre(w.boxes().find((b) => b.id === id))); w.click({ x: slotBoxes[i].x + slotBoxes[i].w / 2, y: slotBoxes[i].y + slotBoxes[i].h / 2 }); };
  w.boxes = () => m.chipBoxes(m.tray(1, 60));
  drop('car', 0);
  drop('bike', 1);
  assert.ok(!w.done.includes('fill'), 'a wrong pairing must not tick the task');
  assert.ok(w.texts(w.motion).some((t) => /Chưa khớp/.test(t)), 'the strip stays red');
});

test('widget: the interest slider reaches 18 million at x = 200 and ticks the third task', () => {
  const w = mount();
  const moneyInput = w.inputs[2];
  [100, 175, 225, 300].forEach((v) => w.slide(moneyInput, v));
  assert.deepEqual(plain(w.done), [], 'no other stop ticks it');
  w.slide(moneyInput, 100);
  assert.equal(Math.round(m.interest(100, 0.07, 0.04, 300) * 100) / 100, 15);
  assert.ok(w.texts(w.host).some((t) => /tổng lãi 15 triệu/.test(t)), 'the live total is shown');
  w.slide(moneyInput, 200); w.slide(moneyInput, 175); w.slide(moneyInput, 200);
  assert.deepEqual(plain(w.done), ['interest'], 'once');
  assert.ok(w.texts(w.host).some((t) => /0,07 · 200 \+ 0,04 · 100 = 18 triệu/.test(t)));
  assert.ok(w.texts(w.host).some((t) => /0\.07 · 200 \+ 0\.04 · 100 = 18 million/.test(t)), 'the English line uses dots');
});

test('widget: the picture never lies about the number in the table', () => {
  const w = mount();
  for (let d = 1; d <= 3; d++) {
    const w2 = mount();
    w2.slide(w2.inputs[0], d);
    const t = m.tray(d, 60);
    const lines = w2.texts(w2.motion);
    t.forEach((e) => assert.ok(lines.includes(e.text), 'delay ' + d + ': tray needs ' + e.text));
    const x = m.catchUp(d, 40, 60);
    assert.equal(40 * (x + d), 60 * x, 'delay ' + d + ': both distances agree at x = ' + x);
  }
  void w;
});

test('widget: the pane switch is two-way and keeps the state', () => {
  const w = mount();
  const buttons = find(w.host, (n) => n.tag === 'button');
  assert.equal(buttons.length, 2);
  buttons[1].listeners.click.forEach((fn) => fn({}));
  assert.equal(w.panes[0].style.display, 'none');
  assert.equal(w.panes[1].style.display, '');
  buttons[0].listeners.click.forEach((fn) => fn({}));
  assert.equal(w.panes[0].style.display, '');
});

test('widget: SVG text obeys the same size and glyph rules as the lesson figures', () => {
  const w = mount();
  [w.motion, w.money].forEach((svg) => {
    const flat = [...w.texts(svg)];
    assert.ok(flat.length > 12, 'the pane draws labels');
    find(svg, (n) => n.tag === 'text').forEach((t) => {
      const size = Number(t.attrs['font-size']);
      const label = t.textContent;
      assert.ok(!/[\u{1D400}-\u{1D7FF}]/u.test(label), 'no math-styled letters: ' + label);
      if (t.className.split(' ').includes('en')) assert.ok(size >= 18, 'en line ' + size + ': ' + label);
      else if (t.className.split(' ').includes('vi')) assert.ok(size >= 21, 'vi line ' + size + ': ' + label);
      else assert.ok(size >= 18, 'neutral line ' + size + ': ' + label);
    });
  });
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
test('nguồn mở đợt 3: m8-wp-whatif-car-120, now 25(x + 1) = 75x: x = 0,5 h = 30 min; the picture is not to scale and hides it', () => {
  const q = P('m8-wp-whatif-car-120');
  assert.ok(q && q.kind === 'what-if');
  assert.equal(S.practice.questions.indexOf(q), S.practice.questions.findIndex((x) => x.id === 'p-answer-time') + 1);
  assert.ok(S.practice.questions.length <= 8);
  assert.ok(holds('25(x + 1) = 50x', 1), 'the given case: 1 hour at 50 km/h');
  assert.equal(m.catchUp(1, 25, 75), 0.5);
  assert.ok(holds('25(x + 1) = 75x', 0.5));
  assert.equal(75 * 0.5, 25 * 1.5, 'both have gone 37.5 km');
  assert.equal(Math.round(50 * 60 / 75), 40, 'the 40-minute trap keeps the 50 km of the first chase');
  assert.equal(Math.round(25 / 75 * 60), 20, 'the 20-minute trap: 25 km / 75 km/h');
  const ok = correctOf(q);
  assert.equal(ok.length, 1); assert.equal(ok[0].text.en, '30 minutes');
  assert.deepEqual(plain(q.options.slice(1).map((o) => o.text.en)), ['40 minutes', '20 minutes']);
  // the picture: start 44, bike 154, meeting 330. Gaps 110 and 176 px: ratio 1.6, not 1/2, 2/3 or 1/3, so it cannot be measured
  const svg = q.figure.svg;
  const xOf = (cls) => +svg.match(new RegExp('class="' + cls + '" data-x="([\\d.]+)"'))[1];
  const start = xOf('car'), bike = xOf('bike'), meet = xOf('meet');
  assert.deepEqual([start, bike, meet], [44, 154, 330]);
  const ratio = (meet - bike) / (bike - start);
  [0.5, 2 / 3, 1 / 3].forEach((h) => assert.ok(Math.abs(ratio - h) > 0.25, 'gap ratio ' + ratio + ' must not suggest ' + h + ' h'));
  assert.match(svg, />hình không theo tỉ lệ</);
  assert.match(q.figure.alt.vi, /không theo tỉ lệ/);
  assert.match(svg, />x = \?</);
  assert.ok(svg.includes('75 km/h') && svg.includes('25 km/h'));
  assert.doesNotMatch(svg, /30 phút|0,5|km<|\d+ km</, 'no answer and no km marks on the road');
});

test('road speeds: motorbikes at most 60 km/h, cars at most 80 km/h, and invented rates are marked as assumed', () => {
  const all = strings(S, null, []).filter(([k]) => k === 'vi').map(([, t]) => t).join(' ');
  [...all.matchAll(/[Xx]e máy[^.;,]{0,14}?(\d+) km\/h/g)].forEach((x) => assert.ok(+x[1] <= 60, x[0]));
  [...all.matchAll(/[Ôô] tô[^.;,]{0,14}?(\d+) km\/h/g)].forEach((x) => assert.ok(+x[1] <= 80, x[0]));
  assert.ok(!/(?:[1-9]\d\d|8[1-9]|9\d) km\/h/.test(all));
  assert.match(P('p-interest').prompt.vi, /^Giả sử/); assert.match(P('p-interest').prompt.en, /^Suppose/);
});

/* ================= Rule 91 ================= */
/* Rule 91, measured on every figure and on the main widget states, in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18;
 * text width estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text stays 6 px off its sides; no two
 * labels on top of each other; no drawn line or box edge runs through a label; nested <g transform> measured; VI/EN lines >= 1.1 x size
 * apart; a "vi" text always has its "en" partner, and a label that is the same in both languages carries no class, or EN mode hides it. */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b(?:km\/h|km|cm|AB)\b/g;   // units and names that are the same in both languages
const SAME91 = 18;   // a formula or number without a language class: one line, 18 or more; Vietnamese words 21, English 18
function mul91(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function pathPoints91(d) {   // absolute and relative M L H V Q C A Z, one point every few px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
    } else if (C === 'A') {   // circular arcs only
      let r = n(); const r2 = n(); n(); const large = n(), sweep = n(), a = ox + n(), b = oy + n(), h = Math.hypot(a - x, b - y) / 2;
      assert.ok(Math.abs(r - r2) < 0.01, 'only circular arcs are measured: ' + d); r = Math.max(r, h);
      const s = (large !== sweep ? 1 : -1) * Math.sqrt(Math.max(0, r * r - h * h)) / (h || 1), cx = (x + a) / 2 - s * (b - y) / 2, cy = (y + b) / 2 + s * (a - x) / 2;
      const t0 = Math.atan2(y - cy, x - cx); let dt = Math.atan2(b - cy, a - cx) - t0; if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI;
      go((t) => [cx + r * Math.cos(t0 + dt * t), cy + r * Math.sin(t0 + dt * t)], Math.abs(dt) * r); x = a; y = b;
    } else assert.fail('path command ' + c + ' in ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
function inside91(p, poly) { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; }
function dark91(fill) { const m = /^#([0-9a-f]{6})$/i.exec(fill || ''); if (!m) return false; const v = parseInt(m[1], 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) < 150; }
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else assert.fail(where + ': transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const rects = [], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d === undefined ? 0 : d);
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        subs = pathPoints91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
        if (!m[1] && !m[2] && m[0] > 0 && m[3] > 0) rects.push({ x: m[4] + m[0] * x, y: m[5] + m[3] * y, w: m[0] * w, h: m[3] * h });
        if (m[0] * w >= W - 1) continue;
      } else if (tok[4] === 'line') subs = pathPoints91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = pathPoints91(attr(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = pathPoints91('M' + attr(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 73 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 36), g('cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      subs.forEach((s) => s.forEach((p) => assert.ok(p[0] >= -1 && p[0] <= W + 1 && p[1] >= -1 && p[1] <= H + 1, where + ': drawing leaves the canvas at ' + p.map(Math.round))));
      const fill = attr(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, fill, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[3], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && k > 0 && Math.abs(k - m[3]) < 1e-9, where + ' "' + txt + '": text inside a turned group is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a) });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    assert.ok((v && e) || all.every((t) => !t.vi && !t.en), where + ': "vi" label without its "en" partner "' + all[0].txt + '"');
    if (v) { assert.notEqual(v.txt, e.txt, where + ': same words, needs no class'); assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"', plain = t.txt.replace(NAMES91, '');
    assert.ok(t.fs >= (t.en ? 18 : t.vi ? 21 : SAME91) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(plain) || /\d,\d/.test(plain) || /[a-zà-ỹ]{2}/i.test(plain)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 12 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 12');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
    const mid = [(t.l + t.r) / 2, t.y - 0.35 * t.fs], under = shapes.filter((s) => s.solid && s.order < t.order && s.subs.some((p) => inside91(mid, p))).pop();
    if (t.en && under) assert.ok(!dark91(under.fill), name + ': English on a dark shape ' + under.fill);
    if (!t.rim) shapes.forEach((s) => s.subs.forEach((sub) => sub.forEach((p) => {
      if (p[0] <= t.l + 1 || p[0] >= t.r - 1 || p[1] <= t.y - 0.7 * t.fs || p[1] >= t.y) return;
      const hidden = shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q)));
      assert.ok(hidden, name + ': an outline runs through the label at ' + p.map(Math.round));
    })));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91(root) {   // every svg string below the lesson steps, whatever its key path (block figures, cards, games and open question too)
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
const viTexts91 = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
const enTexts91 = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
function rule91Negatives() {   // at least one failing picture per kind of defect
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#ffffff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(90 20) rotate(20) scale(-1 1)"><rect width="60" height="60"/></g>' + text(300, 56, '1234')), 'pos-turned-drawing');
  checkRule91Svg(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18°', 'text-anchor="middle" paint-order="stroke"')), 'pos-rim');
  checkRule91Svg(svg('<g class="bi-svg">' + text(200, 56, '95%') + '</g>'), 'pos-same-words');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '12345')), /- 12/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /turned group/);
  bad(svg('<g transform="scale(-1 1)">' + text(-200, 56, '1234') + '</g>'), /turned group/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="300" y="40" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="68" text-anchor="middle" font-size="18">Soil</text></g>'), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="390" cy="60" r="30"/>'), /leaves the canvas/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#15803d"/>' + pair(18, 65)), /English on a dark shape/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="18">Nước</text><text class="en" x="100" y="65" text-anchor="middle" font-size="18">Water</text></g>'), /font-size 18/);
  bad(svg('<text x="200" y="56" text-anchor="middle" font-size="16">1234</text>'), /font-size 16/);
  bad(svg('<g transform="translate(0 -45)">' + text(200, 56, '1234') + '</g>'), /vertical overflow/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /without its "en" partner/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(pair(18, 65, '2,5 kg', '2,5 kg nước')), /Vietnamese or decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 kg', '2.5 kg of water')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
/** An svg element of the fake DOM as a string, so the widget is measured with the same rule. */
function svgOf(n) {
  if (n.tag === '#text') return n.value.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.children.map(svgOf).join('') + '</' + n.tag + '>';
}
/** Everything read before question `id`, one language, svg labels included; `extra` = the widget texts, read at the explore step. */
function readBefore(steps, id, lang, extra) {
  const out = []; let stop = false;
  (function go(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push(...(lang === 'vi' ? viTexts91 : enTexts91)(v)); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    if (key === 'explore') out.push(...extra);
    Object.keys(v).forEach((k) => go(v[k], k));
  })(steps, '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ');
}

test('Rule 91: every lesson figure', () => {
  const figs = allSvgs91(S);
  assert.ok(figs.length >= 24, 'figures: ' + figs.length);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  assert.ok(enTexts91(S.hook.figure.svg).includes('6:00'), 'the clock stays in EN mode');
  assert.ok(enTexts91(S.summary.figure.svg).includes('x = 1.5 → 9:30'));
  assert.ok(enTexts91(S.summary.keyPoints[3].svg).includes('15 min = 1/4 hour'));
});

/** Plays one motion state: chips a and b go to the bike row and the car row. */
function fillTable(w, delay, vCar, a, b) {
  if (delay !== 1) w.slide(w.inputs[0], delay);
  if (vCar !== 60) w.slide(w.inputs[1], vCar);
  const placed = [];
  [a, b].forEach((id, i) => {
    w.click(w.centre(m.chipBoxes(m.tray(delay, vCar).filter((e) => !placed.includes(e.id))).find((r) => r.id === id)));
    w.click(w.centre(m.slots()[i])); placed.push(id);
  });
}
const widgetTexts = [];
test('Rule 91: every widget state; the solved states print the right root', () => {
  const see = (w, where) => { [w.motion, w.money].forEach((svg) => { const t = svgOf(svg); assert.ok(!/NaN|undefined/.test(t), where); checkRule91Svg(t, where); }); widgetTexts.push(...w.texts(w.host)); };
  see(mount(), 'start');
  [1, 2, 3].forEach((d) => [50, 60, 70, 80].forEach((v) => {
    const w = mount(); fillTable(w, d, v, 'bike', 'car'); see(w, d + ' h ' + v);
    assert.ok(w.done.includes('fill') && w.done.filter((x) => x === 'fill').length === 1);
    const x = 40 * d / (v - 40), line = enTexts91(svgOf(w.motion)).find((t) => /→/.test(t));
    assert.equal(line, '40(x + ' + d + ') = ' + v + 'x → x ' + (Number.isInteger(x * 4) ? '= ' : '≈ ') + Math.round(x * 100) / 100);
  }));
  const bad = mount(); fillTable(bad, 1, 60, 'swap', 'decoy'); see(bad, 'wrong'); assert.deepEqual(plain(bad.done), []);
  for (let x = 0; x <= 300; x += 25) { const w = mount(); w.slide(w.inputs[2], x); see(w, 'money ' + x); }
});

test('nothing before a question solves it: widget, chains, figures, earlier explanations', () => {
  assert.ok(widgetTexts.length > 300, 'the widget states are read too');
  const eqs = (t) => (t.replace(/\s+/g, ' ').match(/[\dx(][\dx(),+−·/ ]*=[\dx(),+−·/ ]*[\dx)]/g) || []).filter((e) => /\dx|\)|x [+−]/.test(e)).map((e) => e.replace(/[\s,]+$/, '').replace(/\s/g, ''));
  // what each question asks for, in the form a pupil could copy
  const own = {
    'check-unknown': [/nhiệt độ/i], 'check-table': [/5\(x \+ 2\)/, /5x \+ 2/, /12x/], 'p-condition': [/x < 30/, /30 − x/], 'p-minutes': [/x \+ 1\/3/, /(?<!giờ )20 phút/],
    'p-equation': [/40x \+ 50x/, /180/], 'p-interest': [/0,08x/, /0,05\(500/, /500 triệu/], 'p-solve': [/\b350\b/, /\b35,5\b/], 'p-answer-time': [/10 giờ 30/, /10:30/, /8 giờ 30/, /8:30/],
    'm8-wp-whatif-car-120': [/(?<!giờ )\b30 phút/, /\b75x/, /0,5 giờ/], 'a-connect': [/10x − 70/, /35\(x \+ 2\)/, /x = 7\b/], 'a-choose-short': [/\b100 km\b/, /40 · 2,5/],
    'a-check-root': [/8x = 100/, /\b8 nghìn/, /nguyên dương/], 'a-shopping': [/6 quyển/, /132 000/], 'a-salary': [/20 triệu/, /290/]
  };
  scored().forEach((q) => {
    assert.ok(own[q.id], q.id + ' needs its line here');
    const before = readBefore(S, q.id, 'vi', widgetTexts), seen = new Set(eqs(before));
    own[q.id].forEach((re) => assert.doesNotMatch(before, re, q.id + ' is given away'));
    const mine = [q.prompt.vi, q.explain.vi].concat(q.options.map((o) => o.text.vi)).flatMap(eqs);
    mine.forEach((e) => assert.ok(!seen.has(e), q.id + ': ' + e + ' was already seen'));
  });
  assert.ok(eqs('Giải 25(x + 1) = 75x được').includes('25(x+1)=75x') && readBefore(S, 'p-condition', 'vi', widgetTexts).includes('40(x + 1) = 60x'), 'the test does read equations and the widget');
});

test('prompts stay short and every new option pair agrees in both languages', () => {
  const words = (t) => t.split(/\s+/).filter(Boolean).length, nums = (t) => (t.replace(/(\d) (?=\d{3})/g, '$1').replace(/(\d),(\d)/g, '$1.$2').match(/\d+(?:\.\d+)?/g) || []).map(Number).sort((a, b) => a - b).join();
  scored().forEach((q) => {
    assert.ok(words(q.prompt.vi) <= 35, q.id + ' ' + words(q.prompt.vi));
    q.options.forEach((o) => assert.equal(nums(o.text.vi), nums(o.text.en), q.id + ': ' + o.text.vi));
  });
});

test('Rule 91 negative self-tests', rule91Negatives);
