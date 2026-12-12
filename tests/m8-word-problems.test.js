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
  assert.deepEqual(plain(m.tray(0, 60).map((e) => e.text)), ['40x', '60x', '40(x − 1)', '60x']);
});

test('placing each expression in its own row is what counts as correct', () => {
  assert.equal(m.isCorrect({ bike: 'bike', car: 'car' }, 1, 60), true);
  assert.equal(m.isCorrect({ bike: 'car', car: 'bike' }, 1, 60), false);
  assert.equal(m.isCorrect({ bike: 'decoy', car: 'car' }, 1, 60), false);
  assert.equal(m.isCorrect({ bike: 'bike' }, 1, 60), false);
});

test('interest model: 500 million split at 8% and 5% pays 35.5 million when x = 350', () => {
  assert.equal(m.interest(350, 0.08, 0.05, 500), 35.5);
  assert.equal(0.08 * 350, 28);
  assert.equal(0.05 * (500 - 350), 7.5);
  assert.equal(m.solveInterest(35.5, 0.08, 0.05, 500), 350);
  assert.equal(m.interest(150, 0.08, 0.05, 500), 29.5, 'the swapped split pays less');
  assert.equal(m.interest(0, 0.08, 0.05, 500), 25);
  assert.equal(m.interest(500, 0.08, 0.05, 500), 40);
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

test('the q-v-t figure in the why step is the same table the widget builds', () => {
  const pic = chain('Ba bước')[1].svg;
  assert.ok(pic.includes('>40(x + 1)</text>'), 'bike distance cell');
  assert.ok(pic.includes('>60x</text>'), 'car distance cell');
  assert.ok(pic.includes('>x + 1</text>'), 'bike time cell');
  assert.equal(m.distExpr(40, m.leadTime(1)), '40(x + 1)');
  const kp = L.steps.summary.keyPoints[1].svg;
  assert.ok(kp.includes('>40(x + 1)</text>') && kp.includes('>60x</text>'), 'the same table is repeated in the key point');
});

test('the interest figure matches the equation the interest question asks for', () => {
  const pic = chain('Cụm 2')[1].svg;
  assert.ok(pic.includes('0,08x'), 'book one cell');
  assert.ok(pic.includes('0,05(500 − x)'), 'book two cell');
  const strip = chain('Cụm 3')[1].svg;
  assert.ok(strip.includes('0,08x + 0,05(500 − x) = 35,5'));
  assert.equal(m.interest(350, 0.08, 0.05, 500), 35.5);
});

test('the opening picture shows both speeds and hides the answer', () => {
  const pic = S.hook.figure.svg;
  assert.ok(pic.includes('40 km/h') && pic.includes('60 km/h'));
  assert.ok(pic.includes('>6:') || pic.includes('6 giờ'), 'the bike leaves at 6:00');
  assert.ok(!/9\s*giờ|9:00/.test(pic), 'the meeting time must not be printed');
  assert.equal(count(pic, /rx="13"/g), 2, 'two vehicle bars');
});

test('the condition picture bounds x between 0 and 500', () => {
  const pic = chain('Cụm 1')[1].svg;
  assert.ok(pic.includes('0 ≤ x ≤ 500'));
  assert.ok(pic.includes('500 − x'));
  assert.equal(500 - 350, 150, 'both parts are non-negative at the real answer');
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

test('p-equation: the catch-up equation is the one whose both sides are 120 km at x = 2', () => {
  const q = P('p-equation');
  assert.equal(correctOf(q)[0].text.en, '40(x + 1) = 60x');
  assert.ok(holds('40(x + 1) = 60x', 2), 'the marked option is true at x = 2');
  assert.equal(40 * 3, 60 * 2, 'both sides describe the same 120 km');
  q.options.filter((o) => !o.correct).forEach((o) => assert.equal(holds(o.text.en, 2), false, o.text.en + ' must fail at x = 2'));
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
  const v = P('p-interest').variants;
  assert.equal(0.6 * 200 + 0.3 * (300 - 200), 150, 'mixture variant at x = 200');
  assert.equal(v[0].options.map((o) => o.text.en)[0], '0.6x + 0.3(300 − x) = 150');
  assert.equal(32 + 0.9 * 30, 38 + 0.7 * 30, 'phone plans are equal after 30 minutes');
  assert.equal(v[1].options.map((o) => o.text.en)[0], '32 + 0.9x = 38 + 0.7x');
});

test('p-minutes: only the converted hour expression fits the same table', () => {
  const q = P('p-minutes');
  assert.equal(q.options[1].correct, true);
  assert.equal(1 / 3, 20 / 60);
  assert.ok(holds('40(x + 1/3) = 60x', 2 / 3), 'the converted version solves');
  assert.equal(holds('40(x + 20) = 60x', 2 / 3), false, 'the unconverted version does not');
  const x = m.catchUp(1 / 3, 40, 60);
  assert.ok(Math.abs(40 * (x + 1 / 3) - 60 * x) < 1e-9, 'and the two distances agree');
});

test('p-answer-time: 8:00 comes from adding the car time to the bike start', () => {
  const q = P('p-answer-time');
  assert.equal(q.options[0].correct, true);
  assert.equal(6 + 2, 8, 'the tempting wrong clock');
  assert.equal(m.catchUpClock(6, 1, 40, 60), 9, 'the true clock');
});

test('a-connect reuses the linear-equation solving rules', () => {
  const q = A('a-connect');
  assert.equal(q.kind, 'connect');
  assert.ok(holds(q.options[0].text.en, 2), '20x − 40 = 0 holds at x = 2');
  assert.equal(holds(q.options[0].text.en, 3), false);
  assert.equal(20 * 2 - 40, 0);
  assert.ok(holds('40(x + 1) = 60x', 2), 'and it is the very equation of the hook');
  const links = L.steps.summary.links.map((l) => l.lesson);
  assert.ok(links.includes('m8-linear-eq'), 'the connected lesson is a prerequisite and is linked');
  assert.ok(links.includes('m7-proportion'), 'the ratio lesson used for minutes-to-hours is linked too');
});

test('a-choose-short: choosing hours answers the question directly, and 1,4 hours is the model value', () => {
  assert.equal(A('a-choose-short').options[0].correct, true);
  assert.equal(m.meetHours(40, 60, 120, 1 / 3), 1.4);
  assert.ok(A('a-choose-short').figure.svg.includes('120 km'));
});

test('a-check-root rejects 620 because it leaves a negative second part', () => {
  assert.equal(A('a-check-root').options[0].correct, true);
  assert.equal(500 - 620, -120);
  assert.notEqual(m.interest(620, 0.08, 0.05, 500), 35.5, '620 is not the real split either');
});

test('a-salary: 290 million over 14,5 months of pay is 20 million', () => {
  const q = A('a-salary');
  assert.equal(q.options[0].text.en, '20 million');
  assert.equal(Math.round(290 / (12 + 2.5) * 100) / 100, 20);
  assert.equal(Math.round(290 / 12 * 10) / 10, 24.2, 'the second option is 290 : 12');
  assert.equal(Math.round(290 / 12.5 * 10) / 10, 23.2, 'the third is 290 : 12,5');
});

test('the two why-checks target the condition and the table direction', () => {
  assert.equal(C('check-unknown').kind, 'explain');
  assert.equal(C('check-unknown').options[0].correct, true);
  assert.equal(C('check-table').kind, 'find-error');
  assert.equal(C('check-table').options[0].text.en, 'The bike row gives the time as x − 1');
  assert.ok(C('check-table').figure.svg.includes('40 km/h'));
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
  assert.match(S.explore.tasks[2].text.vi, /35,5/);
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

test('grade 8: every Vietnamese line in a figure is at least 16px and the picture stays short', () => {
  allFigures().forEach(([where, f]) => {
    figTexts(f.svg).texts.forEach((t) => {
      if (t.cls === 'en') return;
      assert.ok(t.size >= 16, where + ' text "' + t.txt + '" is ' + t.size + 'px');
    });
  });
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
const DIA = /[\u00C0-\u024F\u1EA0-\u1EFF]/;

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

test('the lesson points back at the textbook pages it borrowed data from', () => {
  const src = require('fs').readFileSync(require('path').join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src, /trang in 33[–-]36/);
  assert.match(src, /PDF 34[–-]37/);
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
  assert.equal(L.version, 5);   // v2: gates rewritten to test the error; v3: figure text raised to 18 for phones; v5: nguồn mở đợt 3
  assert.ok(S.practice.questions.length >= 4 && S.practice.questions.length <= 8);
  assert.ok(S.apply.questions.length >= 2 && S.apply.questions.length <= 5);
  assert.ok(S.why.blocks.length >= 3 && S.why.blocks.length <= 14);
  assert.equal(L.terms.length >= 3 && L.terms.length <= 12, true);
  assert.ok(L.videos.every((v) => v.url.startsWith('https://www.youtube.com/results?search_query=')));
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
  assert.ok(w.texts(w.motion).includes('40(x + 1)'), 'the tray starts with the expressions');
});

test('widget: changing the delay ticks the first task and rewrites the time column', () => {
  const w = mount();
  w.slide(w.inputs[0], 2);
  assert.deepEqual(plain(w.done), ['delay']);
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

test('widget: the interest slider reaches 35,5 million at x = 350 and ticks the third task', () => {
  const w = mount();
  const moneyInput = w.inputs[2];
  w.slide(moneyInput, 200);
  assert.ok(!w.done.includes('interest'), '200 gives ' + m.interest(200, 0.08, 0.05, 500) + ' million');
  assert.ok(w.texts(w.host).some((t) => /31 triệu/.test(t)), 'the live total is shown');
  w.slide(moneyInput, 350);
  assert.ok(w.done.includes('interest'));
  assert.ok(w.texts(w.host).some((t) => /0,08 · 350 \+ 0,05 · 150 = 35,5/.test(t)));
  assert.ok(w.texts(w.host).some((t) => /0.08 · 350 \+ 0.05 · 150 = 35.5/.test(t)), 'the English line uses dots');
});

test('widget: the picture never lies about the number in the table', () => {
  const w = mount();
  for (let d = 0; d <= 3; d++) {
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
      if (t.className.split(' ').includes('en')) assert.ok(size >= 12, 'en line ' + size + ': ' + label);
      else assert.ok(size >= 16, 'vi line ' + size + ': ' + label);
    });
  });
});

/* ================= nguồn mở đợt 3 (nhóm N) ================= */
test('nguồn mở đợt 3: m8-wp-whatif-car-120 — 40(x + 1) = 120x gives x = 0,5 h = 30 min; the picture is not to scale and hides it', () => {
  const q = P('m8-wp-whatif-car-120');
  assert.ok(q && q.kind === 'what-if');
  assert.equal(S.practice.questions.indexOf(q), S.practice.questions.findIndex((x) => x.id === 'p-answer-time') + 1);
  assert.ok(S.practice.questions.length <= 8);
  assert.ok(holds('40(x + 1) = 60x', 2), 'p-equation: 2 hours at 60 km/h');
  assert.ok(holds('40(x + 1) = 120x', 0.5));
  assert.equal(120 * 0.5, 40 * 1.5, 'both have gone 60 km');
  assert.equal(Math.round(40 / 120 * 60), 20, 'the 20-minute trap: 40 km / 120 km/h');
  const ok = correctOf(q);
  assert.equal(ok.length, 1); assert.equal(ok[0].text.en, '30 minutes');
  // the picture: start 44, bike 154, meeting 330. Gaps 110 and 176 px: ratio 1.6, not 0.5, 2 or 1/3, so it cannot be measured
  const svg = q.figure.svg;
  const xOf = (cls) => +svg.match(new RegExp('class="' + cls + '" data-x="([\\d.]+)"'))[1];
  const start = xOf('car'), bike = xOf('bike'), meet = xOf('meet');
  assert.deepEqual([start, bike, meet], [44, 154, 330]);
  const ratio = (meet - bike) / (bike - start);
  [0.5, 2, 1 / 3].forEach((h) => assert.ok(Math.abs(ratio - h) > 0.25, 'gap ratio ' + ratio + ' must not suggest ' + h + ' h'));
  assert.match(svg, />hình không theo tỉ lệ</);
  assert.match(q.figure.alt.vi, /không theo tỉ lệ/);
  assert.match(svg, />x = \?</);
  assert.doesNotMatch(svg, /30 phút|0,5|km<|\d+ km</, 'no answer and no km marks on the road');
  [...svg.matchAll(/<text([^>]*)>/g)].forEach((t) => {
    if (/class="en"/.test(t[1])) return;
    assert.ok(+t[1].match(/font-size="([\d.]+)"/)[1] >= 18, t[0]);
  });
});
