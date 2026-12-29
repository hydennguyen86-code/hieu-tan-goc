'use strict';
/* c8-reaction-rate v3: results worked out again from the words, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-reaction-rate';
const H = require('./lesson-rules')(ID);
const { KL, ROOT } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const lesson = JSON.parse(nb(JSON.stringify(H.readLesson()))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-reaction-rate/rate-lab'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), line = chains.flatMap((c) => c.items);
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);
const byClass = (svg, c) => Array.from(svg.matchAll(new RegExp('<(?:circle|rect|g|path)[^>]*class="' + c + '"[^>]*>', 'g')), (m) => m[0]);

test('schema, version, ids, links, hook before its result', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'c8rr-' + x));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), ['t-conc', 't-surface', 't-cat']); assert.ok(S.explore.tasks.every((t) => t.auto === true));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8rr-r' + n));
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-reactions', 'p8-thermal-energy']); assert.equal(lesson.videos.length, 5);
  const sticks = byClass(S.hook.figure.svg, 'stick'); assert.equal(sticks.length, 2); assert.equal(sticks[0], sticks[1], 'drawn equally bright');
  assert.doesNotMatch(S.hook.figure.alt.vi + S.hook.scenario.vi + S.hook.prompt.vi, /sáng hơn|mờ|nhanh|chậm/);
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60);
});
test('learning part: pictures and numbers agree, the curriculum words stay, safety', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type), ['chain', 'callout', 'callout', 'check', 'chain']); assert.deepEqual(chains.map((c) => c.items.length), [5, 2]);
  const all = line.map((i) => i.text.vi).join(' ');
  ['Tốc độ phản ứng', 'khí hay kết tủa', 'đặc hơn', 'Nóng lên', 'diện tích bề mặt tiếp xúc', 'Chất xúc tác'].forEach((x) => assert.ok(all.includes(x), x));
  assert.equal(new Set(line.map((i) => i.svg)).size, 7, 'each line has its own picture');
  assert.equal(byClass(line[1].svg, 'bubble-low').length, 3); assert.equal(byClass(line[1].svg, 'bubble-high').length, 9); assert.equal((line[1].svg.match(/data-nail="1"/g) || []).length, 2);
  const len = byClass(line[2].svg, 'speed').map((t) => Number(H.attr(t, 'data-len'))); assert.equal(len.length, 6); assert.ok(Math.min(...len.slice(3)) > Math.max(...len.slice(0, 3)), 'hot particles have longer arrows');
  /* cube of 2 cm against 8 cubes of 1 cm: same volume, twice the surface */
  const side = (c) => H.num(line[3].svg.split('class="' + c + '"')[1].match(/<rect[^>]*>/)[0], 'width');
  assert.equal(byClass(line[3].svg, 'cube-big').length, 1); assert.equal(byClass(line[3].svg, 'cube-small').length, 8); assert.equal(side('cube-big'), 2 * side('cube-small'));
  assert.equal(2 ** 3, 8 * 1 ** 3); assert.deepEqual([6 * 2 * 2, 8 * 6].map((n) => H.svgWords(line[3].svg, 'vi').includes(n + ' cm²')), [true, true]);
  assert.equal(H.svgWords(line[4].svg, 'vi').split('2,0 g').length, 3); assert.equal(H.svgWords(line[4].svg, 'en').split('2.0 g').length, 3);
  /* key point: one lump and four pieces with the same drawn area */
  const surf = S.summary.keyPoints[2].svg, area = (c) => byClass(surf, c).reduce((a, t) => a + H.num(t, 'width') * H.num(t, 'height'), 0); assert.equal(byClass(surf, 'piece-crushed').length, 4); assert.equal(area('piece-whole'), area('piece-crushed'));
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /Đèn cồn, đốt than trong oxygen, H₂O₂ với MnO₂, acid HCl chỉ thầy cô làm.*không bao giờ tự đun hay tự trộn/); assert.match(w.en, /for the teacher only.*Never heat or mix/);
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)), /MnO2|H2O2|CaCO3|CO2/, 'subscripts');
  assert.ok(fs.readFileSync(path.join(ROOT || path.join(__dirname, '..'), 'lessons', ID, 'widgets.js'), 'utf8').includes('chỉ là mô hình minh hoạ chiều tăng giảm theo SGK'));
});
test('questions: amounts recomputed from the prompts, picture of p1 gives nothing away', () => {
  ['vi', 'en'].forEach((l) => {
    /* p2: 2 g of CaCO₃ gives about 496 mL of CO₂ at 25 °C and 1 bar, so neither cup had finished at 1 minute */
    let n = H.numbersIn(Q['c8rr-p2'].prompt[l]); assert.deepEqual(n, [2, 2, 1, 200, 100]);
    const total = n[0] / (40 + 12 + 3 * 16) * 24.79 * 1000; near(total, 495.8, 0.1); assert.ok(n[3] < total && n[4] < total);
    /* p4: equal H₂O₂, equal oxygen; the common errors are slips with the numbers of the prompt */
    n = H.numbersIn(Q['c8rr-p4'].prompt[l].replace(/[HMO][A-Za-z₂]*₂/g, '')); assert.deepEqual(n, [1, 0.5, 0.2, 2, 2]); assert.equal(Q['c8rr-p4'].answer, n[1]);
    [n[1] + n[2], n[1] - n[2], 2 * n[1]].forEach((v, i) => near(Q['c8rr-p4'].commonErrors[i].value, v, 1e-9));
  });
  assert.doesNotMatch(Q['c8rr-p4'].wrongFeedback.vi + Q['c8rr-p4'].wrongFeedback.en, /0[.,]5|bằng nhau|equal/);
  const f = Q['c8rr-p1'].figure; assert.equal(byClass(f.svg, 'tablet').length, 2); assert.equal((f.svg.match(/<polygon|<line/g) || []).length, 0, 'no moving particles');
  const red = byClass(f.svg, 'thermo-level').map((t) => H.num(t, 'height')); assert.ok(red[1] > red[0]); assert.match(Q['c8rr-p1'].explain.vi, /chỉ dùng khi người lớn đưa/);
});

/* ===== Old pure functions of the model ===== */
test('model: each factor alone makes it faster, more bubbles only for a faster setting', () => {
  const base = { conc: 'low', temp: 'cold', surface: 'chunk', catalyst: false }, all = [];
  [{ conc: 'high' }, { temp: 'warm' }, { temp: 'hot' }, { surface: 'powder' }, { catalyst: true }].forEach((o) => assert.equal(M.compare({ ...base, ...o }, base), 'faster'));
  assert.equal(M.compare(base, base), 'same'); assert.equal(M.compare(base, { ...base, catalyst: true }), 'slower'); assert.deepEqual(Object.keys(M.tasksDone({})), []);
  ['low', 'high'].forEach((conc) => ['cold', 'warm', 'hot'].forEach((temp) => ['chunk', 'powder'].forEach((surface) => [false, true].forEach((catalyst) => all.push({ conc, temp, surface, catalyst })))));
  all.forEach((a) => all.forEach((b) => assert.equal(Math.sign(M.bubbles(a) - M.bubbles(b)), Math.sign(M.rate(a) - M.rate(b)))));
});

/* ===== Widget ===== */
const OK = { conc: [0, 2, 2, 1, 1, 0], surface: [1, 0, 0, 2, 2, 1], cat: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK);
const LIST = { conc: M.CONC, surface: M.SURF, cat: M.CAT }, TASK = { conc: 't-conc', surface: 't-surface', cat: 't-cat' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the numbers and facts the child reads', () => {
  const than = (a, b) => (Math.abs(a - b) < 1e-9 ? 'same' : a > b ? 'a' : 'b'), n = (c) => H.numbersIn(nb(c.say.vi).replace(/₂/g, ''));
  const want = {
    /* molarity around the metal; with equal molarity, the warmer cup */
    water: (v) => than(v[0] * v[1] / (v[0] + v[2]), v[1]), volume: (v) => than(v[1], v[3]), ice: () => 'a', mol: (v) => than(v[0] / v[1], v[2] / v[3]), weak: (v) => than(v[1], v[3]), warm: (v) => than(v[2], v[3]),
    /* surface: 8 small cubes have 8 × 6 / 4 / 6 = 2 times the faces; half of 20 cm² is under; a 6 g zinc cube has about 5.4 cm², 3 g of 0.1 mm grains about 250 cm² */
    cut: (v) => than(v[0] * 6 * 0.25, 6), thick: () => 'same', powder: () => 'b', fold: () => 'a', half: (v) => than(v[0], v[1] / 2), heavy: (v) => than(6 * (v[0] / 7.14) ** (2 / 3), 6 / 0.01 * v[1] / 7.14)
  };
  [M.CONC, M.SURF].forEach((list) => list.forEach((c) => assert.equal(c.result, want[c.id](n(c)), c.id)));
  /* catalyst: gas needs H₂O₂, and MnO₂ or the enzyme of raw potato makes it fast */
  assert.deepEqual(M.CAT.map((c) => c.id + ':' + c.result).join(' '), 'mno2:b alone:same raw:a water:a boiled:same lump:b');
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3); assert.equal(c.result, than(c.a.n, c.b.n), 'bubbles follow the result');
    assert.deepEqual(n(c), H.numbersIn(c.say.en.replace(/₂/g, '')), c.id); assert.doesNotMatch(c.say.en + c.why.en, /\d,\d/); assert.doesNotMatch(c.say.vi + c.why.vi, /\d\.\d/);
  }));
});
test('widget: nothing done and no bubble before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="bubble-/); assert.doesNotMatch(w.says('vi'), /Đúng\.|sủi nhanh hơn\./); }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); });
  const tabs = H.mount(); GAMES.forEach((g, i) => assert.ok(S.explore.tasks[i].text.vi.includes(find(tabs, 'mode', g).text('vi')), g));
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
    ['a', 'b', 'same'].forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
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
  let w = open('conc'); const before = w.buttons(), count = (re) => (w.svg().match(re) || []).length;
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const A = count(/class="bubble-A"/g), B = count(/class="bubble-B"/g);
    assert.equal(A === B ? 'same' : A > B ? 'a' : 'b', c.result, c.id); assert.ok(w.svg().includes('>' + { a: '&gt;', b: '&lt;', same: '=' }[c.result] + '<'), c.id);
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('conc', (s) => s.replace('lock[id] = true;', '')); OK.conc.forEach((_, i) => { press(w, 'conc-case', i); [0, 1, 2].forEach((p) => press(w, 'conc-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [];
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
  H.checkQuestions(lesson, Object.fromEntries(['chk1', 'p1', 'p2', 'p3', 'a1', 'a2'].map((x) => ['c8rr-' + x, 0])));
  /* p4 states 0.5 g for the first portion on purpose: seeing that the second must give the same is the question */
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8rr-p2', null, /c8rr-p4 prints its own answer/);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question && b.kind !== 'warning'), S.summary.keyPoints]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/tủ lạnh|fridge|ôi thiu|spoil|(?<!\p{L})men(?!\p{L})|yeast|amylase|nước bọt|saliva|sinh học|biological|củi|firewood|đốt than|charcoal|va chạm|collide|tổng lượng|total/iu); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(H.readLesson(), (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), re = /.{0,20}\d (?:g|mL|L|mol|M|°C|cm²?)(?![\p{L}\d])/u, hit = src.match(re); assert.equal(hit && hit[0], null);
  GAMES.forEach((g) => LIST[g].forEach((c) => assert.doesNotMatch(c.say.vi + c.why.vi, re)));
});
