'use strict';
/* c8-fertilizers v3: every label calculation done again here, figures read back from their SVG, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-fertilizers';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const raw = H.readLesson(), lesson = JSON.parse(JSON.stringify(raw).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-fertilizers/npk-reader'].model, chains = S.why.blocks.filter((b) => b.type === 'chain');
const ids = (n) => n.map((x) => 'c8fe-' + x), words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const widths = (svg, cls) => [...svg.matchAll(new RegExp('class="' + cls + '"[^>]*? width="([\\d.]+)"', 'g'))].map((m) => +m[1]);
const nut = (blend) => blend.split('-').map(Number);

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ids(['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-16168', true], ['t-highk', true], ['t-25kg', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-salts', 'c8-solutions']);
});
test('hook: a guess before any formula, and the kilogram reading is impossible', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const h = H.numbersIn(S.hook.scenario[l]); assert.deepEqual(h, [30, 18, 9, 12]); assert.equal(h[1] + h[2] + h[3], 39); assert.ok(39 > h[0]); assert.ok(S.hook.reveal[l].includes('18 + 9 + 12 = 39'));
    assert.doesNotMatch(words([S.hook.scenario, S.hook.prompt, S.hook.options], l), /P₂O₅|K₂O/); assert.doesNotMatch(words(S.hook.figure, l), /%|phần trăm|percent|P₂O₅|K₂O/);
    ['c8fe-p2', 'c8fe-p4'].forEach((id) => H.numbersIn(Q[id].prompt[l]).forEach((v) => assert.ok(!h.includes(v), id + ' ' + v)));
  });
});
test('safety: adults only, storage, no lime, wash hands, label dose, no brand', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning'); assert.equal(w.length, 1);
  [/Chỉ người lớn bón phân/, /găng, khẩu trang/, /trẻ em, đồ ăn, nguồn nước, lửa/, /Không trộn với vôi/, /rửa tay/].forEach((re) => assert.match(w[0].text.vi, re));
  [/Only adults spread/, /gloves and a mask/, /children, food, water sources and fire/, /Never mix it with lime/, /Wash hands/].forEach((re) => assert.match(w[0].text.en, re));
  assert.match(Q['c8fe-a3'].explain.vi, /việc bón phân là của người lớn/i); assert.match(Q['c8fe-a1'].prompt.vi, /nhờ người lớn/); assert.match(Q['c8fe-a1'].explain.vi, /đeo găng.*rửa tay bằng xà phòng/);
  assert.match(Q['c8fe-a2'].explain.vi, /Liều bón thì theo nhãn hoặc hỏi cán bộ nông nghiệp/);
  assert.doesNotMatch(words(S, 'vi'), /muối ăn|nước tiểu|nếm|nổ|SGK|Bảng \d|Bài \d/i); assert.doesNotMatch(words(S, 'en'), /table salt|urine|taste|explo[ds]|textbook|Table \d|Lesson \d/i);
});
test('learning part: two chains with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type), ['chain', 'text', 'check', 'chain', 'callout', 'callout']); assert.deepEqual(chains.map((c) => c.items.length), [3, 4]);
  const items = chains.flatMap((c) => c.items), all = items.map((i) => i.text.vi).join(' '); assert.equal(new Set(items.map((i) => i.svg)).size, 7);
  ['thân, rễ, lá', 'nở hoa, đậu quả', 'chịu lạnh', 'nước ngầm', 'ammonia', 'đúng liều, đúng loại, đúng lúc, đúng nơi'].forEach((x) => assert.ok(all.includes(x), x));
  assert.match(S.why.blocks[1].text.vi, /đa lượng.*trung lượng.*vi lượng/); assert.match(S.why.blocks[4].text.vi, /nước bị rút khỏi rễ/);
});
test('figures of the learning part agree with the numbers', () => {
  const [n, p, k, label, calc, run] = chains.flatMap((c) => c.items).map((i) => i.svg);
  /* label: 8 units for each 1%; the dark part is the element, from atomic masses P 31, K 39, O 16 */
  const P = 62 / 142, K = 78 / 94, bars = widths(label, 'npk-bar'), dark = widths(label, 'element');
  assert.deepEqual(bars, [144, 72, 96]); [144, 72 * P, 96 * K].forEach((v, i) => near(dark[i], v, 0.5)); near(9 * P, 4, 0.1, 'nearly 4% P');
  ['18%', '9%', '12%'].forEach((x) => assert.ok(label.includes('>' + x + '<')));
  assert.equal(widths(calc, 'share')[0] / widths(calc, 'whole')[0], 0.18); near(5 * 18 / 100, 0.9, 1e-9);
  assert.match(chains[1].items[1].text.vi, /5 × 18% = 0,9 kg/); assert.match(chains[1].items[1].text.en, /5 × 18% = 0\.9 kg/);
  /* old leaves carry the sign, young ones do not; low P has short roots and no flower; low K leans */
  const plant = (svg, kind) => svg.split('<g class="plant-').find((x) => x.startsWith(kind + '"')), fills = (g, c) => new Set([...g.matchAll(new RegExp('class="' + c + '"[^>]*fill="(#\\w+)"[^>]*stroke="(#\\w+)"', 'g'))].map((m) => m[1] + m[2]));
  assert.notDeepEqual(fills(plant(n, 'n'), 'old'), fills(plant(n, 'n'), 'young')); assert.deepEqual(fills(plant(n, 'ok'), 'old'), fills(plant(n, 'ok'), 'young'));
  assert.notDeepEqual(fills(plant(p, 'p'), 'old'), fills(plant(p, 'p'), 'young')); assert.notDeepEqual(fills(plant(k, 'k'), 'old'), fills(plant(k, 'k'), 'young'));
  assert.ok(plant(p, 'ok').includes('class="bloom"') && !plant(p, 'p').includes('class="bloom"'));
  const depth = (g) => Math.max(...[...g.match(/class="root" d="([^"]+)"/)[1].matchAll(/,([\d.]+)/g)].map((m) => +m[1])); assert.ok(depth(plant(p, 'ok')) > depth(plant(p, 'p')) + 20);
  assert.match(plant(k, 'k'), /d="M282,146Q282,96 /); assert.ok(run.includes('class="algae"') && run.includes('class="grain"'));
  assert.equal((S.summary.keyPoints[0].svg.match(/class="plant-pot"/g) || []).length, 4);
});
test('figures of the questions show the situation, not the answer', () => {
  const pots = Q['c8fe-chk1'].figure.svg.split('<g class="trial">').slice(1); assert.equal(pots.length, 3);
  const drawing = (p, c) => p.replace(/<g class="bi-svg.*?<\/g>/, '').replace(/ cx="([\d.]+)"/g, (_, x) => ' cx="' + (x - c) + '"').replace(/([MLH])([\d.]+)/g, (_, k, x) => k + (x - c).toFixed(1));
  assert.equal(drawing(pots[0], 70), drawing(pots[1], 200)); assert.notEqual(drawing(pots[0], 70), drawing(pots[2], 330));
  assert.deepEqual(pots.map((p) => (p.match(/class="bloom"/g) || []).length), [1, 1, 3]);
  const P1 = Q['c8fe-p1'].figure.svg, f = P1.split('<g class="field">').slice(1); assert.ok(f.length === 2 && f[0].includes('pH 5') && f[1].includes('pH 8')); assert.equal((P1.match(/Ca₃\(PO₄\)₂/g) || []).length, 2);
  ['vi', 'en'].forEach((l) => { assert.doesNotMatch(H.svgWords(P1, l), /chua|kiềm|tan|acid|alkal|dissol/i); assert.doesNotMatch(H.svgWords(Q['c8fe-chk1'].figure.svg, l), /thiếu|rễ|low|root/i); });
  const A2 = Q['c8fe-a2'].figure.svg, line = +A2.match(/class="enough" d="M(\d+),/)[1];
  assert.deepEqual([...A2.matchAll(/class="soil" x="(\d+)"[^>]*?width="(\d+)"/g)].map((x) => Math.sign(+x[1] + +x[2] - line)), [1, 0, -1]);
});
test('questions: each answer computed from its prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const d = H.numbersIn(Q['c8fe-p2'].prompt[l]); assert.deepEqual([d[0], d[4], d[0] * d[1] / 100, d[4] * d[5] / 100], [20, 40, 5, 6]); assert.ok(d[1] > d[5]);
    [Q['c8fe-p2'].explain[l], Q['c8fe-p2'].options[0].feedback[l]].forEach((t) => assert.ok(t.includes('20 × 25% = 5 kg') && t.includes('40 × 15% = 6 kg')));
    const p = H.numbersIn(Q['c8fe-p4'].prompt[l]); assert.deepEqual(p, [7, 50, 20, 20, 15]); assert.equal(Q['c8fe-p4'].answer, p[1] * p[2] / 100);
    assert.ok(Q['c8fe-p4'].explain[l].includes('50 × 20% = 10 kg') && Q['c8fe-p4'].explain[l].includes('10 − 7 = 3 kg')); assert.deepEqual(H.numbersIn(Q['c8fe-p4'].wrongFeedback[l]), []);
    assert.deepEqual(Q['c8fe-a2'].options.map((o) => nut(o.text[l]).map((v) => v > 0)), [[false, false, true], [true, false, false], [false, true, false]]);
  });
  assert.match(H.right(Q['c8fe-chk1'], 'vi'), /có thể/); assert.match(H.right(Q['c8fe-chk1'], 'en'), /may/); assert.match(Q['c8fe-chk1'].explain.vi, /đo đất/);
  const a3 = Q['c8fe-a3']; assert.equal(a3.points.length, 2); ['Sai liều', 'Sai lúc', 'Sai nơi'].forEach((t) => assert.ok(a3.model.vi.includes(t)));
});

/* ===== Widget ===== */
const OK = { label: [1, 0, 0, 2, 2, 1], setup: [0, 2, 2, 1, 1, 0], two: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK);
const LIST = { label: M.LABEL, setup: M.SETUP, two: M.TWO }, TASK = { label: 't-16168', setup: 't-highk', two: 't-25kg' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [], nb = (s) => s.replace(/\u00a0/g, ' ');
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}

test('model: masses from percentages', () => {
  assert.equal(M.nutrientKg(50, 16), 8); assert.equal(M.nutrientKg(25, 16), 4); assert.equal(M.nutrientKg(20, 25), 5); assert.equal(M.nutrientKg(40, 15), 6);
  const parts = (...a) => JSON.parse(JSON.stringify(M.bagBreakdown(...a)));
  assert.deepEqual(parts(50, 16, 16, 8), { nKg: 8, pKg: 8, kKg: 4, otherKg: 30 }); assert.deepEqual(parts(25, 6, 12, 24), { nKg: 1.5, pKg: 3, kKg: 6, otherKg: 14.5 });
});
test('widget: each right answer worked out from the labels', () => {
  const best = (f) => (bags) => { const v = bags.map((b) => f(...nut(b))), m = Math.max(...v); assert.equal(v.filter((x) => x === m).length, 1); return bags[v.indexOf(m)]; };
  const only = (f) => (bags) => { const ok = bags.filter((b) => f(...nut(b))); assert.equal(ok.length, 1); return ok[0]; };
  const RULE = { 'most-k': best((n, p, k) => k), 'most-n': best((n) => n), 'no-p': only((n, p) => p === 0), double: only((n, p) => p === 2 * n), total: best((n, p, k) => n + p + k), 'low-n': best((n, p, k) => k - 100 * n) };
  M.LABEL.forEach((c) => assert.equal(RULE[c.id](Array.from(c.order)), c.result, c.id));
  const low = M.LABEL.find((c) => c.id === 'low-n').order; assert.equal(Math.max(...Array.from(low, (b) => nut(b)[2])), 24);
  /* setup: each calculation done; only the right one gives the mass asked for */
  const run = (s) => { const m = s.match(/^([\d.]+) (×|:|−) ([\d.]+)(%?)$/), b = m[3] / (m[4] ? 100 : 1); return m[2] === '×' ? m[1] * b : m[2] === ':' ? m[1] / b : m[1] - b; };
  const ANS = { 'k-bag': 50 * 0.08, part: 4 * 0.3, back: 3 / 0.12, small: 5 * 0.14, rest: 50 - 50 * 0.4, 'p-bag': 25 * 0.08 };
  M.SETUP.forEach((c) => {
    assert.deepEqual(Array.from(c.order).filter((s) => Math.abs(run(s) - ANS[c.id]) < 1e-9), [c.result], c.id);
    assert.ok(H.numbersIn(c.why.vi.replace(/\u00a0/g, ' ')).some((v) => Math.abs(v - ANS[c.id]) < 1e-9), c.id + ' result told');
  });
  M.TWO.forEach((c) => {
    const v = [c.a, c.b].map((b) => (c.by === '%' ? 1 : b[0] / 100) * nut(b[1])[c.at]); near(c.val[0], v[0], 1e-9); near(c.val[1], v[1], 1e-9);
    assert.equal(c.result, Math.abs(v[0] - v[1]) < 1e-9 ? 'same' : v[0] > v[1] ? 'a' : 'b'); assert.match(c.say.vi, c.by === '%' ? /phần trăm/ : /ki-lô-gam/);
  });
  GAMES.forEach((g) => { assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]); LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), /\?/); assert.doesNotMatch(w.svg(), /class="(col|part|amount|pick)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); }); assert.deepEqual(w.calls, []); });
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
  ['a', 'b', 'same'].forEach((k) => { const w = open('two'); M.TWO.forEach((c, i) => play(w, 'two', i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('label'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg();
    if (g === 'label') { assert.deepEqual([...svg.matchAll(/class="col" data-v="(\d+)"[^>]* height="(\d+)"/g)].map((m) => { assert.equal(+m[2], 4 * m[1]); return +m[1]; }), Array.from(c.order).flatMap(nut).filter(Boolean)); assert.equal(widths(svg, 'pick').length, 1); }
    if (g === 'setup') near(widths(svg, 'part')[0] / widths(svg, 'all')[0], c.pct / 100, 1e-3);
    if (g === 'two') { const a = widths(svg, 'amount'); near(a[0] / a[1], c.val[0] / c.val[1], 0.01); }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('label', (s) => s.replace('lock[id] = true;', '')); OK.label.forEach((_, i) => { press(w, 'label-case', i); [0, 1, 2].forEach((p) => press(w, 'label-pick', p)); }); assert.ok(w.calls.length);
});
test('widget: the answers and bags of later questions never show', () => {
  states().forEach((s) => ['vi', 'en'].forEach((l) => assert.doesNotMatch(s[l], /(?<![\d.,])10(?:[.,]0)? ?kg|(?<![\d.,])20 ?%|20-20-15|25-10-5|15-15-15|0-0-60|46-0-0|0-16-0/, s[l])));
});
/* kg is the same word in both languages; capitals keep its length and tell the shared rule so */
const sameKg = (svg) => svg.replace(/([\d?]) kg/g, '$1 KG');
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(sameKg(f[1]), f[0])); states().forEach((s, i) => H.checkRule91Svg(sameKg(s.svg), 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(ids(['chk1', 'p1', 'p2', 'p3', 'a1', 'a2']).map((x) => [x, 0]))); H.checkBalance(lesson);
  /* a1 asks to pick one of the three things its text names, so the right one is named together with both wrong ones */
  ['vi', 'en'].forEach((l) => Q['c8fe-a1'].options.forEach((o) => assert.ok(H.plain(Q['c8fe-a1'].prompt[l]).includes(H.plain(o.text[l])))));
  H.checkSeenBefore(lesson, states(), 'c8fe-p2', null, /c8fe-a1 prints its own answer/);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d kg/u); assert.equal(hit && hit[0], null);
});
