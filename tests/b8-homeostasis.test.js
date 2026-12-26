'use strict';
/* b8-homeostasis v3: ranges and unit changes worked out again here, figures read back from their SVG, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-homeostasis';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const raw = H.readLesson(), lesson = JSON.parse(nb(JSON.stringify(raw))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-homeostasis/lab-reader'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const ids = (n) => n.map((x) => 'b8ho-' + x), words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const tag = (svg, cls) => [...svg.matchAll(new RegExp('<\\w+ class="' + cls + '"([^>]*)/>', 'g'))].map((m) => m[1]);
/* the limits of the textbook, typed again */
const GLU = [3.9, 6.4], MAN = [210, 420], WOMAN = [150, 350];
const side = (v, r) => (v < r[0] ? 'low' : v > r[1] ? 'high' : 'normal');

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(Object.keys(Q), ids(['c1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['normal-glucose', true], ['high-glucose', true], ['female-uric', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5', 'r6'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-excretion', 'b8-circulation', 'c8-acids-bases']);
  assert.doesNotMatch(JSON.stringify(lesson), /gần trung tính/i, 'blood pH is slightly alkaline');
});
test('hook: an everyday guess, no number, no lesson term, and the kidney question stays open', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const before = words([S.hook.scenario, S.hook.prompt, S.hook.options, S.hook.figure], l);
    assert.deepEqual(H.numbersIn(before), []); assert.doesNotMatch(before, /môi trường trong|cân bằng|internal environment|homeostasis/i);
    assert.doesNotMatch(words(S.hook, l), /thận|nước tiểu|kidney|urine/i);
  });
});
test('learning part: two chains with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'myth', 'warning']); assert.deepEqual(chains.map((c) => c.items.length), [3, 5]);
  assert.equal(new Set(items.map((i) => i.svg)).size, 8);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['**Máu**', '**nước mô**', '**bạch huyết**', '**môi trường trong**', 'glucose, muối, urea, uric acid và pH', '**cân bằng môi trường trong**', '7,35–7,45', 'hơi kiềm', '**gout**', '**lúc đói** 3,9–6,4 mmol/L', 'nam 210–420, nữ 150–350 μmol/L'].forEach((x) => assert.ok(all.includes(x), x));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});

/* owner's rule for the glucose range */
function rangeRule(les, all) {
  const bad = [], src = { vi: /theo SGK/, en: /textbook/ }, lab = { vi: /có thể khác/, en: /may differ/ }, fast = { vi: /lúc đói/, en: /fasting/ };
  ['vi', 'en'].forEach((l) => {
    [les.steps.why.blocks[2].items[4], les.steps.review.cards[2]].forEach((x, i) => { const t = words(x, l); if (!src[l].test(t) || !lab[l].test(t) || !fast[l].test(t)) bad.push(l + ' range without its three labels ' + i); });
    all.forEach((s) => { if (/3[.,]9 – 6[.,]4/.test(s[l]) && !(src[l].test(s[l]) && lab[l].test(s[l]) && fast[l].test(s[l]))) bad.push(l + ' widget state without labels'); });
  });
  Object.values(H.questions(les)).forEach((q) => { if (/glucose|đường huyết/i.test(q.prompt.vi)) H.numbersIn(q.prompt.vi).forEach((n) => { if (n > 5.6 && n < 6.9 && n !== 6.4) bad.push(q.id + ' asks about ' + n); }); });
  return bad;
}
test('the fasting range always carries "textbook", "fasting" and "each lab may differ"; no reading between 5.6 and 6.9', () => {
  assert.deepEqual(rangeRule(lesson, states()), []); M.SLIP.forEach((c) => assert.ok(!(c.mmol > 5.6 && c.mmol < 6.9), c.id));
  const copy = JSON.parse(JSON.stringify(lesson)); copy.steps.practice.questions[0].prompt.vi = copy.steps.practice.questions[0].prompt.vi.replace('5,2', '6,1');
  assert.deepEqual(rangeRule(copy, []), ['b8ho-p1 asks about 6.1']);
  copy.steps.why.blocks[2].items[4].svg = '<svg></svg>'; assert.ok(rangeRule(copy, []).length > 1, 'negative: range without labels');
});
test('only doctors decide; nobody is told to take medicine, to fast or to give a drip', () => {
  assert.match(Q['b8ho-a1'].model.vi, /lúc đói.*vừa ăn xong.*Một lần đo.*bác sĩ.*không tự mua thuốc/); assert.equal(Q['b8ho-a1'].points.length, 3);
  assert.match(Q['b8ho-p3'].options[2].feedback.vi, /bác sĩ kê/); assert.match(Q['b8ho-a2'].explain.vi, /không tự truyền ở nhà/); assert.match(Q['b8ho-a3'].explain.en, /trouble breathing needs a doctor at once/);
  assert.match(S.why.blocks[4].text.vi, /để bác sĩ đọc, đừng tự đoán bệnh/); assert.match(S.why.blocks[3].text.vi, /Chưa chắc/);
  states().forEach((s) => assert.doesNotMatch(s.vi + s.en, /mắc bệnh|bị tiểu đường|has diabetes|healthy|khoẻ mạnh/i));
});

test('figures: cells in the fluid, dials in the green, pH and ranges at scale', () => {
  const fl = items[2].svg, box = (t) => ['x', 'y', 'width', 'height'].map((k) => H.num(t, k, 0)), tissue = box(tag(fl, 'tissue')[0]), cells = tag(fl, 'cell');
  assert.equal(cells.length, 4); assert.ok(box(tag(fl, 'blood')[0])[1] + 34 < tissue[1]);
  cells.forEach((c) => { const x = H.num(c, 'cx'), y = H.num(c, 'cy'); assert.ok(x - 18 > tissue[0] && x + 18 < tissue[0] + tissue[2] && y - 18 > tissue[1] && y + 18 < tissue[1] + tissue[3]); });
  const dials = items[3].svg, needles = [...dials.matchAll(/class="needle" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/g)]; assert.equal(needles.length, 5);
  needles.forEach((n) => assert.ok(Math.abs(Math.atan2(n[3] - n[1], n[2] - n[4])) * 180 / Math.PI < 30, 'needle in the green zone'));
  const pH = items[4].svg, acid = box(tag(pH, 'acid')[0]), base = box(tag(pH, 'base')[0]), at = (+pH.match(/class="blood-ph" d="M([\d.]+),/)[1] - acid[0]) / (acid[2] + base[2]) * 14;
  near(at, 7.4, 0.01); assert.equal(acid[2], base[2]);
  const bars = tag(items[7].svg, 'ref'); [[GLU, 2, 10], [MAN, 80, 520], [WOMAN, 80, 520]].forEach((s, i) => { near(H.num(bars[i], 'x'), 18 + 364 * (s[0][0] - s[1]) / (s[2] - s[1]), 0.06); near(H.num(bars[i], 'width'), 364 * (s[0][1] - s[0][0]) / (s[2] - s[1]), 0.06); });
  /* loop: more salt grains in the first drop than in the last */
  const grains = tag(items[5].svg, 'salt').map((g) => H.num(g, 'y')); assert.ok(grains.filter((y) => y < 120).length > grains.filter((y) => y > 120).length);
  const f = Q['b8ho-p5'].figure; assert.match(f.svg, />\?</); assert.doesNotMatch(H.svgWords(f.svg, 'vi') + H.svgWords(f.svg, 'en') + f.alt.vi + f.alt.en, /nước tiểu|urine|thải|ra ngoài|leaves/i);
});
test('questions: each reading compared again with its range', () => {
  ['vi', 'en'].forEach((l) => {
    const p1 = H.numbersIn(Q['b8ho-p1'].prompt[l]); assert.deepEqual(p1, [5.2, ...GLU]); assert.equal(side(p1[0], GLU), 'normal');
    const p4 = H.numbersIn(Q['b8ho-p4'].prompt[l]); assert.deepEqual(p4, [390, ...WOMAN, ...MAN]); assert.equal(side(390, WOMAN), 'high'); assert.equal(side(390, MAN), 'normal');
    const p6 = H.numbersIn(Q['b8ho-p6'].prompt[l]); assert.deepEqual(p6, [4.8, 7.3]); assert.equal(side(p6[0], GLU), 'normal');
    assert.deepEqual(H.numbersIn(Q['b8ho-a1'].prompt[l]), [7.6, ...GLU]);
  });
});

/* ===== Widget ===== */
const OK = { body: [0, 2, 2, 1, 1, 0], slip: [1, 0, 0, 2, 2, 1], uric: [2, 1, 1, 0, 0, 2] }, GAMES = Object.keys(OK);
const LIST = { body: M.BODY, slip: M.SLIP, uric: M.URIC }, TASK = { body: 'normal-glucose', slip: 'high-glucose', uric: 'female-uric' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('model keeps the textbook ranges', () => {
  [['glucose', 3.5, 'low'], ['glucose', 3.9, 'normal'], ['glucose', 5.2, 'normal'], ['glucose', 6.4, 'normal'], ['glucose', 7.6, 'high']].forEach((c) => assert.equal(M.status(c[0], c[1]), c[2]));
  [[390, 'male', 'normal'], [390, 'female', 'high'], [140, 'female', 'low'], [200, 'male', 'low']].forEach((c) => assert.equal(M.status('uricAcid', c[0], c[1]), c[2]));
  assert.equal(M.getBounds('glucose').min, 3.9); assert.equal(M.RANGES.glucose.diabetesFast, 7);
});
test('widget: each right answer worked out again', () => {
  /* C6H12O6: 6 x 12 + 12 x 1 + 6 x 16 = 180 g/mol, so 1 mmol/L = 180 mg/L = 18 mg/dL */
  assert.equal((6 * 12 + 12 + 6 * 16) / 10, 18);
  M.SLIP.forEach((c) => { const n = H.numbersIn(nb(c.say.vi)), v = c.mg ? n[0] / 18 : n[0], r = n.slice(-2); assert.equal(c.result, side(v, r), c.id); near(c.mmol, v, 1e-9); assert.deepEqual(r, c.id === 'own' ? [3.5, 5.5] : GLU); assert.deepEqual(H.numbersIn(nb(c.say.en)), n); });
  assert.equal(side(3.7, GLU), 'low', 'the printed range decides'); assert.equal(side(90, GLU), 'high', 'a pupil who ignores the unit is wrong'); assert.equal(side(54, GLU), 'high');
  M.URIC.forEach((c) => { const m = side(c.value, MAN) === c.ask, f = side(c.value, WOMAN) === c.ask; assert.ok(m || f); assert.equal(c.result, m && f ? 'both' : m ? 'male' : 'female', c.id); });
  M.URIC.forEach((c) => assert.ok(!(c.value > 350 && c.value <= 420), 'the case of b8ho-p4 is left for the question'));
  /* the body always pulls back: a pair for each quantity, in opposite directions */
  const PULL = { fast: -1, slow: 1, shiver: 1, sweat: -1, little: 1, lots: -1 };
  M.BODY.forEach((c) => assert.equal(PULL[c.result], c.side === 'high' ? -1 : 1, c.id)); assert.equal(new Set(M.BODY.map((c) => c.what.vi + c.side)).size, 6);
  GAMES.forEach((g) => { assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]); LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(pin|back)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'))); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  ['slip', 'uric'].forEach((g) => LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' always ' + k); }));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('body'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg(), pins = [...svg.matchAll(/class="pin" data-x="([\d.]+)"/g)].map((m) => +m[1]), bands = tag(svg, 'band').map((t) => [H.num(t, 'x'), H.num(t, 'x') + H.num(t, 'width')]);
    if (g === 'body') { const x = +svg.match(/class="drift" data-x="(\d+)"/)[1]; assert.equal(side(x, bands[0]), c.side); const b = svg.match(/class="back" d="M(\d+),\d+ L(\d+)/); assert.equal(Math.sign(b[2] - b[1]), c.side === 'high' ? -1 : 1, 'the arrow goes back'); }
    if (g === 'slip') { assert.equal(pins.length, 1); near(pins[0], 30 + 340 * (c.mmol - 2) / 8, 0.06); assert.equal(side(pins[0], bands[0]), c.result); }
    if (g === 'uric') { assert.equal(pins.length, 2); pins.forEach((x) => near(x, 30 + 340 * (c.value - 80) / 440, 0.06)); assert.equal(side(pins[0], bands[0]), side(c.value, MAN)); assert.equal(side(pins[1], bands[1]), side(c.value, WOMAN)); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('body', (s) => s.replace('lock[id] = true;', '')); OK.body.forEach((_, i) => { press(w, 'body-case', i); [0, 1, 2].forEach((p) => press(w, 'body-pick', p)); }); assert.ok(w.calls.length);
});
test('widget: the answers and numbers of later questions never show', () => {
  states().forEach((s) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(s[l], /(?<![\d.,])(5[.,]2|390|4[.,]8|7[.,]3|7[.,]6)(?![\d.,]\d)|chất đệm|buffer|muối|salt|dạ dày|stomach/i, s[l])));
});

/* The substance names and units below are the same in both languages; capitals keep their length and tell the shared rule so. */
const same = (svg) => svg.replace(/>(Glucose|Urea|Uric acid)</g, (m) => m.toUpperCase());
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(same(f[1]), f[0])); states().forEach((s, i) => H.checkRule91Svg(same(s.svg), 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8ho-c1': 1, 'b8ho-p1': 1, 'b8ho-p2': 0, 'b8ho-p3': 1, 'b8ho-p4': 1, 'b8ho-p5': 0, 'b8ho-p6': 0, 'b8ho-a2': 1, 'b8ho-a3': 0 }); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'b8ho-p5');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
  assert.doesNotMatch(Q['b8ho-p5'].options.slice(1).map((o) => o.feedback.vi + o.feedback.en).join(), /thải|ra ngoài|let the extra|passed out/i);
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (mmol|μmol|mg)/u); assert.equal(hit && hit[0], null);
  M.SLIP.concat(M.URIC).forEach((c) => assert.doesNotMatch(c.say.vi + c.why.vi, /\d (mmol|μmol|mg)/));
});
