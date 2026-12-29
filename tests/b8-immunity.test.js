'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-immunity';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8im-c1': 2, 'b8im-c2': 1, 'b8im-p1': 0, 'b8im-p3': 3, 'b8im-p5': 3, 'b8im-p6': 1, 'b8im-a1': 2, 'b8im-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8im-c1', 'b8im-c2', 'b8im-p1', 'b8im-p2', 'b8im-p3', 'b8im-p4', 'b8im-p5', 'b8im-p6', 'b8im-a1', 'b8im-a2', 'b8im-a3']);
  assert.deepEqual([Q['b8im-p2'].type, Q['b8im-p4'].type, Q['b8im-a3'].type, Q['b8im-p3'].kind, Q['b8im-p6'].kind], ['order', 'numeric', 'open', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-immunity'[^\n]*'(b8im-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines keep the safe limits and never advise skipping a vaccine', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /Khó thở.*sưng.*co giật.*115 ngay.*39 °C.*quá một ngày.*đi khám/); assert.match(warn.en, /breathing.*fit.*115 at once.*39 °C.*over a day.*doctor/i);
  assert.match(S.why.blocks.find((b) => b.kind === 'real').text.vi, /ít nhất 30 phút.*người lớn/);
  assert.match(Q['b8im-a3'].explain.vi, /theo lịch của trạm y tế/); assert.match(Q['b8im-a3'].model.vi, /39 °C.*115/);
  assert.match(Q['b8im-a1'].explain.vi, /15 phút.*đi khám ngay.*bác sĩ quyết định/);
  assert.doesNotMatch(words(lesson), /SGK|paracetamol|aspirin|không cần tiêm|nhóm máu|blood group|Chính xác!|kháng sinh/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5200);
  ['who.int', 'cdc.gov', '13/2026/TT-BYT', 'gov.uk', 'openstax', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  ['b8im-p4', 'b8im-p5', 'b8im-a2'].forEach((id) => { assert.match(Q[id].prompt.vi, /[Gg]iả sử/); assert.match(Q[id].prompt.en, /[Ss]uppose|made-up/); });
});

/* ===== Answers worked out again ===== */
/** Points of a drawn curve as [x, y]. */
const curve = (svg) => svg.match(/class="curve"[^>]* d="M([^"]+)"/)[1].split(' L').map((p) => p.split(',').map(Number));
test(ID + ': p4 read from the drawn graph', () => {
  const svg = Q['b8im-p4'].figure.svg, days = Array.from(svg.matchAll(/class="day" data-d="(\d+)" d="M([\d.]+),/g), (m) => [+m[1], +m[2]]);
  assert.deepEqual(days.map((d) => d[0]), Array.from({ length: 25 }, (_, i) => 2 * i + 2));
  const dx = (days[24][1] - days[0][1]) / 48, x0 = days[0][1] - 2 * dx; days.forEach(([d, x]) => assert.ok(Math.abs(x - x0 - dx * d) < 1e-6));
  const y = +svg.match(/class="limit" d="M[\d.]+,([\d.]+) H/)[1], p = curve(svg), up = [];
  p.slice(1).forEach((b, i) => { const a = p[i]; if (a[1] > y + 0.02 && b[1] <= y + 0.02) up.push(((b[0] - x0) / dx)); });
  assert.deepEqual(up.map((d) => +d.toFixed(2)), [16, 34], 'rising crossings lie on grid lines');
  assert.equal((up[0] - 0) - (up[1] - 30), Q['b8im-p4'].answer);
  assert.ok(p.filter((b) => (b[0] - x0) / dx >= 34.5).every((b) => b[1] < y), 'stays above after dose 2');
  assert.ok(p.some((b) => { const d = (b[0] - x0) / dx; return d > 20 && d < 30 && b[1] > y; }), 'falls below the line before dose 2');
  const top = (a, z) => Math.min(...p.filter((b) => { const d = (b[0] - x0) / dx; return d >= a && d < z; }).map((b) => b[1]));
  assert.ok(top(30, 51) < top(0, 30) - 60, 'second rise is much higher');
});

test(ID + ': p5 bars, a2 shares, p2 order', () => {
  const bars = Array.from(Q['b8im-p5'].figure.svg.matchAll(/class="share" data-v="(\d+)"[^>]*width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  assert.deepEqual(bars.map((b) => b[1] / 250 * 100), bars.map((b) => b[0])); assert.ok(bars[0][0] > 90 && bars[1][0] < 20);
  ['vi', 'en'].forEach((l) => {
    const [vac, not, a, b] = H.numbersIn(Q['b8im-a2'].prompt[l]); assert.deepEqual([vac, not, a, b], [900, 100, 18, 12]); assert.ok(a > b, 'the rumour uses a true count');
    assert.deepEqual(H.numbersIn(H.right(Q['b8im-a2'], l)), [a / vac * 100, b / not * 100]); assert.ok(H.numbersIn(Q['b8im-a2'].explain[l]).includes((b / not) / (a / vac)));
  });
  assert.equal((Q['b8im-a2'].figure.svg.match(/class="ten"/g) || []).length, 100);
  const o = Q['b8im-p2'].items.map((i) => i.text.vi); assert.match(o[0], /lớp nhầy/); assert.match(o[1], /Bạch cầu nuốt/); assert.match(o[2], /Kháng thể.*tăng/); assert.match(o[3], /dọn sạch/); assert.match(o[4], /tế bào nhớ/);
  assert.deepEqual(['tri', 'sq'].map((k) => (Q['b8im-p6'].figure.svg.match(new RegExp('class="bit" data-s="' + k + '"', 'g')) || []).length), [3, 1]);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': figures show what their lines say', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(Q['b8im-p1'].figure.svg, /class="(peg|ab)"/, 'p1 shows what was seen, not the reason');
  const change = chain[7].svg, pegs = Array.from(change.matchAll(/class="peg" data-s="(\w+)"/g), (m) => m[1]);
  assert.deepEqual([0, 8, 16, 24].map((i) => pegs[i]), ['tri', 'sq', 'round', 'round'], 'flu changes, measles does not');
  const p = curve(chain[5].svg), low = Math.min(...p.filter((b) => b[0] < 225).map((b) => b[1])), high = Math.min(...p.map((b) => b[1])), base = p[0][1];
  assert.ok(base - high > 2.5 * (base - low)); assert.ok(p[p.length - 1][1] < low, 'falls slowly');
});

/* ===== Widget ===== */
const TASKS = ['b8im-t1', 'b8im-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the shapes and the curves', () => {
  const M = plainCopy(model());
  M.FITS.forEach((c) => {
    assert.equal(new Set(c.opts).size, 3); assert.deepEqual(c.opts.map((o) => c.out.includes(o)), c.opts.map((_, i) => i === c.answer), c.id);
    if (c.inside) assert.ok(c.opts.includes(c.inside) && !c.out.includes(c.inside), 'the hidden part tempts');
  });
  Object.keys(M.SHAPES).forEach((k) => { const s = M.SHAPES[k]; assert.deepEqual([s[0], s[s.length - 1]], [[-18, 0], [18, 0]]); assert.equal(Math.max(...s.map((p) => p[1])), 26); });
  M.RISES.forEach((c) => assert.deepEqual(c.opts.slice().sort(), ['fast', 'flat', 'slow']));
  assert.deepEqual(M.RISES.map((c) => c.opts[c.answer]), ['fast', 'slow', 'flat', 'fast', 'slow', 'flat']);
  const L = model().level, peak = (k) => Array.from({ length: 101 }, (_, i) => L(k, i / 100)).reduce((a, v, i) => (v > a[0] + 1e-9 ? [v, i] : a), [-1, 0]);
  assert.ok(peak('fast')[0] > 2 * peak('slow')[0] && peak('fast')[1] < peak('slow')[1]); assert.ok(peak('flat')[0] < 10);
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < M.NEED)); });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="ab on"|class="curve"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const k = c.opts[c.answer];
    assert.ok(w.svg().includes(gi ? 'class="curve" data-k="' + k + '"' : 'class="ab on" data-s="' + k + '"'));
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  /* p4 and p6 give only the names of doses (1, 2); the data of p4 are in the graph */
  H.checkSeenBefore(lesson, states(), 'b8im-c2', (scene, id) => id === 'b8im-p4' || id === 'b8im-p6');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['đậu bò', 'đậu mùa', 'dại', '900', '12 ngày'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
