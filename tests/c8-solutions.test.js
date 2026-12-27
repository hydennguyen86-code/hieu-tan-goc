'use strict';
/* c8-solutions v3: every result recomputed from its prompt, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-solutions';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-solutions/mix-lab'].model, chains = S.why.blocks.filter((b) => b.type === 'chain');
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'c8so-' + x));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), ['t-percent', 't-saturated', 't-molar']); assert.ok(S.explore.tasks.every((t) => t.auto === true));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8so-r' + n));
  assert.ok(S.summary.links.some((x) => x.lesson === 'c8-mole')); assert.equal(lesson.videos.length, 5);
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('? g đường')); assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /200|204/);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60);
});
test('safety: home-made salt water is never for the nose, the eyes or a drip', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /Acid, muối đồng chỉ thầy cô pha.*không vô trùng.*rửa mũi, nhỏ mắt hay truyền/); assert.match(w.en, /not sterile.*nasal rinses, eye drops or IV/);
  assert.match(Q['c8so-a3'].explain.vi, /không dùng rửa mũi hay nhỏ mắt/); assert.match(Q['c8so-a3'].explain.en, /never for the nose or eyes/);
  assert.ok(S.why.blocks.indexOf(S.why.blocks.find((b) => b.kind === 'warning')) === 1, 'right after the 0.9% line');
});
test('learning part: formulas, two chain blocks with the check between, numbers of the pictures', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type), ['chain', 'callout', 'check', 'chain', 'callout']); assert.deepEqual(chains.map((c) => c.items.length), [3, 4]);
  const all = chains.flatMap((c) => c.items.map((i) => i.text.vi)).join(' ');
  ['C% = (m_ct / m_dd) × 100%', 'C_M = n / V', 'S = (m_ct / m_nước) × 100', 'đồng nhất', 'bão hoà'].forEach((x) => assert.ok(all.includes(x), x));
  assert.equal(M.percent(0.9, 0.9 + 99.1), 0.9); assert.equal(M.molar(0.5, 2), 0.25); assert.equal(M.solubility(32, 100), 32);
  const even = chains[0].items[0].svg; assert.equal((even.match(/class="salt"/g) || []).length, 6);
  const dyn = chains[1].items[0].svg, len = (k) => { const m = dyn.match(new RegExp('class="' + k + '" d="M[\\d.]+,([\\d.]+) V([\\d.]+)')); return Number(m[2]) - Number(m[1]); };
  assert.equal(len('out'), -len('back'), 'as fast out as back');
  const bars = [...chains[1].items[2].svg.matchAll(/data-g="(\d+)"[^>]* height="([\d.]+)"/g)].map((m) => Number(m[2]) / Number(m[1])); assert.equal(bars.length, 2); near(bars[0], bars[1], 1e-9);
  const sat = S.summary.keyPoints[0].svg; assert.equal((sat.match(/class="crystal"/g) || []).length, 4);
  H.allSvgs(S).forEach((f) => assert.doesNotMatch(H.svgWords(f[1], 'vi') + H.svgWords(f[1], 'en'), /_/, f[0]));
});
test('questions: every result recomputed from the prompt, with the usual mistakes', () => {
  const values = (id, l) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]), r4 = (x) => Number(x.toFixed(4));
  const hasAll = (text, list) => list.forEach((x) => assert.ok(H.numbersIn(text).includes(x), x + ' in ' + text));
  ['vi', 'en'].forEach((l) => {
    let n = H.numbersIn(Q['c8so-chk1'].prompt[l]);
    assert.deepEqual(values('c8so-chk1', l), [M.percent(n[0], n[0] + n[1]), M.solubility(n[0], n[1]), M.percent(n[1], n[0] + n[1])]);
    n = H.numbersIn(Q['c8so-p1'].prompt[l]); assert.deepEqual(n, [54, 180, 0.2]); assert.equal(6 * 12 + 12 + 6 * 16, n[1]);
    assert.deepEqual(values('c8so-p1', l), [M.molar(n[0] / n[1], n[2]), r4(n[0] / n[1] * n[2]), r4(n[0] / n[2])]);
    n = H.numbersIn(Q['c8so-p2'].prompt[l]); assert.deepEqual(n, [20, 100, 36, 25, 50, 25, 36]);
    const most = M.dissolvedMass(n[3], n[4], n[2]); assert.equal(most, 18);
    hasAll(Q['c8so-p2'].options[0].feedback[l], [most, n[3] - most]); hasAll(Q['c8so-p2'].explain[l], [most, n[3], n[1], n[4]]);
    /* p4: 0.0008 is written with 4 decimals, so read it as plain text */
    n = H.numbersIn(Q['c8so-p4'].prompt[l]);
    assert.deepEqual(Q['c8so-p4'].options.map((o) => parseFloat(o.text[l].replace(',', '.'))), [M.molar(n[0], n[1] / 1000), r4(n[0] / n[1]), r4(n[0] * n[1] / 1000)]);
    n = H.numbersIn(Q['c8so-a1'].prompt[l]);
    const sugar = n[0] * n[1] / 100, total = sugar * 100 / n[2]; near(total, 175, 1e-9);
    values('c8so-a1', l).forEach((v, i) => near(v, [total - n[0], total, sugar][i], 1e-9));
    [1, 2].forEach((i) => { const said = H.numbersIn(Q['c8so-a1'].options[i].feedback[l]).pop(); near(said, M.percent(sugar, n[0] + values('c8so-a1', l)[i]), 0.05); assert.notEqual(said, n[2]); });
    assert.equal((Q['c8so-a2'].prompt[l].match(/5 °C/g) || []).length, 2, 'the temperature stays the same');
    Q['c8so-p3'].options.forEach((o) => assert.doesNotMatch(o.feedback[l], /áp suất|pressure/i, 'p3 must not give a2 away'));
    assert.match(Q['c8so-p3'].prompt[l], /Một nguyên nhân|one reason/); assert.match(Q['c8so-p3'].explain[l], /một nguyên nhân|only one cause/);
  });
  assert.doesNotMatch(Q['c8so-p1'].figure.svg, /1[.,]5\s*M/);
});

/* ===== Widget ===== */
const OK = { percent: [0, 2, 2, 1, 1, 0], saturated: [1, 0, 0, 2, 2, 1], molar: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK);
const LIST = { percent: M.CUPS, saturated: M.MIX, molar: M.FLASK }, TASK = { percent: 't-percent', saturated: 't-saturated', molar: 't-molar' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the numbers the child reads', () => {
  const n = (s) => H.numbersIn(s.replace(/\u00a0/g, ' ').replace(/₃/g, ''));
  const want = {
    percent: (c) => { const v = n(c.say.vi), A = v[0] / (v[0] + v[1]), B = v.length === 4 ? v[2] / (v[2] + v[3]) : v[2] / 100; return Math.abs(A - B) < 1e-9 ? 'same' : A > B ? 'a' : 'b'; },
    saturated: (c) => { const v = n(c.say.vi), most = v[3] * v[2] / 100; return v[1] > most + 1e-9 ? 'left' : Math.abs(v[1] - most) < 1e-9 ? 'full' : 'room'; },
    molar: (c) => { const v = n(c.say.vi), V = / mL /.test(c.say.vi.replace(/\u00a0/g, ' ')) ? v[0] / 1000 : v[0], x = (c.g ? v[1] / v[2] : v[1]) / V; return Math.abs(x - 1) < 1e-9 ? 'one' : x < 1 ? 'low' : 'high'; }
  };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.result, want[g](c), g + ' ' + c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3);
    assert.deepEqual(n(c.say.vi), n(c.say.en), c.id); assert.doesNotMatch(c.say.en + c.why.en, /\d,\d/); assert.doesNotMatch(c.say.vi + c.why.vi, /\d\.\d/);
  }));
  /* rounded table values, g per 100 g of water */
  M.MIX.forEach((c) => near(c.S, { 'baking soda': 9.6, 'potassium chloride (KCl)': 34.2, 'potassium nitrate (KNO₃)': c.t === 50 ? 85.5 : 31.6 }[c.sub.vi], 0.51, c.id));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(dot-A|solute|rest|at)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); });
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
    LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('percent'); const before = w.buttons(), count = (re) => (w.svg().match(re) || []).length;
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]);
    if (g === 'percent') { assert.equal(count(/class="dot-A"/g), Math.round(M.percent(c.a[0], c.a[1]))); assert.equal(count(/class="dot-B"/g), Math.round(M.percent(c.b[0], c.b[1]))); }
    if (g === 'saturated') assert.equal(count(/class="rest"/g), c.result === 'left' ? 1 : 0, c.id);
    if (g === 'molar') near((Number(w.svg().match(/class="at" data-x="([\d.]+)"/)[1]) - 190) / 80, c.n / c.V, 1e-9, c.id);
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('percent', (s) => s.replace('lock[id] = true;', '')); OK.percent.forEach((_, i) => { press(w, 'percent-case', i); [0, 1, 2].forEach((p) => press(w, 'percent-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [], nb = (s) => s.replace(/\u00a0/g, ' ');
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2'].map((x) => ['c8so-' + x, 0])));
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8so-p4');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/oxygen|(?<!\p{L})(ao|cá)(?!\p{L})|\bpond\b|\bfish\b|nước ngọt|fizzy|CO₂|glucose|pha loãng|dilut/iu); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(H.readLesson(), (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (?:g|mL|L|mol|M|°C)(?![\p{L}\d])/u); assert.equal(hit && hit[0], null);
});
