'use strict';
/* m9-arc-length: answers worked out again from the prompts, figures measured from their SVG, the widget with real presses, reading order. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'm9-arc-length';
const H = require('./lesson-rules')(ID);

const env = load({ lessons: [ID] }), KL = env.KL;
const M = KL.widgets['m9-arc-length/paper-fan'].model;
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const flat = (s) => s.replace(/\u00a0/g, ' ');
const TASKS = ['set-120', 'change-r'];

/* ===== Kept from the first version ===== */
test('pure model: arcLen, sectorArea, annulus, tasksDone, scaling', () => {
  near(M.arcLen(6, 60), 2 * Math.PI, 1e-9); near(M.sectorArea(6, 90), 9 * Math.PI, 1e-9);
  near(M.sectorArea(8, 67.5), M.arcLen(8, 67.5) * 8 / 2, 1e-9, 'S = l*R/2');
  near(M.annulus(7, 4), 33 * Math.PI, 1e-9); near(M.annulus(5, 4), 9 * Math.PI, 1e-9); assert.throws(() => M.annulus(4, 4), /require/);
  near(M.arcLen(12, 60) / M.arcLen(6, 60), 2, 1e-9); near(M.sectorArea(12, 60) / M.sectorArea(6, 60), 4, 1e-9);
  assert.equal(JSON.stringify(M.tasksDone({})), JSON.stringify({ tried120: false, changedR: false }));
  assert.equal(JSON.stringify(M.tasksDone({ saw120: true, changedR: true })), JSON.stringify({ tried120: true, changedR: true }));
});

test('lesson is valid; every why picture is different; connect has a figure; cards keep their words', () => {
  assert.equal(lesson.version, 2);
  assert.equal(KL.validate.lesson(KL.lessons[ID]).length, 0, JSON.stringify(KL.validate.lesson(KL.lessons[ID])));
  const chain = S.why.blocks.find((b) => b.type === 'chain').items;
  assert.equal(new Set(chain.map((it) => it.svg).concat(S.hook.figure.svg)).size, chain.length + 1);
  assert.equal(Q['m9al-p6'].kind, 'connect'); assert.ok(Q['m9al-p6'].figure.svg);
  assert.deepEqual(S.review.cards.map((c) => c.back.vi), ['l = πRn / 180 (rút gọn từ (n/360) · 2πR).', 'S_q = πR²n / 360 = l · R / 2.', 'S_v = π(R² − r²), lưu ý bình phương từng bán kính trước rồi mới trừ.', 'Cả hai đều bằng đúng n / 360.', 'Độ dài cung l tăng gấp 2 lần; diện tích hình quạt S_q tăng gấp 4 lần.']);
});

/* ===== Answers from the numbers of each prompt ===== */
const PI = 3.14;
test('answers', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(flat(Q[id].prompt[l])), all = (id) => Q[id].options.map((o) => flat(o.text[l])), nums = (id) => Q[id].options.map((o) => H.numbersIn(flat(o.text[l]))[0]);
    let g = n('m9al-w1'); assert.deepEqual(g, [9, 80]);   // major arc; minor arc; divided by 90; sector area
    [M.arcLen(9, 280), M.arcLen(9, 80), 2 * M.arcLen(9, 280), M.sectorArea(9, 280)].forEach((v, i) => near(v / Math.PI, nums('m9al-w1')[i], 1e-9));
    g = n('m9al-p1'); assert.deepEqual(g, [15, 12]); assert.deepEqual(nums('m9al-p1').slice(0, 3), [g[0] * g[1] / 2, g[0] * g[1], 2 * g[0] + g[1]]);
    g = n('m9al-p2'); assert.deepEqual(g, [20, 35]); const a = 0.35 * 360;
    [M.sectorArea(20, a), M.arcLen(20, a), 2 * M.sectorArea(20, a), a * Math.PI].forEach((v, i) => near(v / Math.PI, nums('m9al-p2')[i], 1e-9));
    g = n('m9al-p3'); assert.deepEqual(g, [64, 6]); assert.deepEqual(nums('m9al-p3'), [Math.sqrt(64 + 36), Math.sqrt(64) + 6, Math.sqrt(64), 64 + 36]); near(M.annulus(10, 6) / Math.PI, 64, 1e-9);
    g = n('m9al-p4'); assert.deepEqual(g.slice(0, 2), [8, 45]); near(M.arcLen(8, 45) / Math.PI, 2, 1e-9); near(M.sectorArea(8, 45) / Math.PI, 8, 1e-9); assert.match(flat(Q['m9al-p4'].explain[l]), /= 8π cm²/);
    assert.equal(l === 'vi' ? all('m9al-p4')[0] : '', l === 'vi' ? 'Lan đã tính độ dài cung' : '');
    g = n('m9al-p5'); assert.deepEqual([...new Set(g)].sort((x, y) => x - y), [1, 5, 50]); near(M.arcLen(6, 180) - M.arcLen(5, 180), M.arcLen(51, 180) - M.arcLen(50, 180), 1e-9); near(M.arcLen(6, 180) - M.arcLen(5, 180), Math.PI, 1e-9);
    g = n('m9al-p6'); assert.deepEqual(g, [15, 15]); const c = 2 * Math.asin(g[1] / 2 / g[0]) * 180 / Math.PI; near(c, 60, 1e-9);
    near(M.arcLen(15, c) / Math.PI, nums('m9al-p6')[0], 1e-9); near(M.arcLen(15, 360 - c) / Math.PI, nums('m9al-p6')[2], 1e-9); assert.ok(5 * Math.PI > 15); near(5 * PI, 15.7, 1e-9);
    g = n('m9al-a1'); assert.deepEqual(g, [5, 1.5, 2, 3.14]); const r = g[0] / 2, R = r + g[1], area = PI * (R * R - r * r);
    near(area, 30.615, 1e-9); assert.deepEqual(nums('m9al-a1'), [Math.ceil(area / 2), Math.floor(area / 2), Math.ceil(PI * R * R / 2), Math.ceil(PI * g[1] * g[1] / 2)]); assert.equal(Math.ceil(M.annulus(R, r) / 2), 16, 'the π key gives the same number of boxes');
    g = n('m9al-a2'); assert.deepEqual(g, [50, 120, 3.14]); const shore = PI * 50 * 120 / 180;
    near(shore, 104.67, 0.01); assert.deepEqual(nums('m9al-a2'), [Math.round(shore - 100), Math.round(shore - 100), Math.round(100 - shore / 2), Math.round(2 * shore - 100)]);
    assert.equal(Math.round(M.arcLen(50, 120) - 100), 5); assert.match(all('m9al-a2')[0], /^(Qua cầu|The bridges)/);
    g = n('m9al-a3'); assert.deepEqual(g.filter((x) => x !== 4), [150, 26, 10, 21, 29.7]); near(M.annulus(26, 10) * 150 / 360 / Math.PI, 240, 1e-9); near(240 * PI, 753.6, 1e-9); near(21 * 29.7, 623.7, 1e-9);
    assert.match(flat(Q['m9al-a3'].model[l]), /240π cm².*753[.,]6 cm².*623[.,]7 cm²/);
    near(7 * PI, 21.98, 1e-9);
  });
  near(M.annulus(100, 50) / M.sectorArea(50, 360), 3, 1e-9, 'hook'); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options[1].text.vi, 'Gấp ba');
});

/* ===== Figures, measured ===== */
function circle(svg, cls) { const m = svg.match(new RegExp('<circle class="' + cls + '" ([^>]*)/>')); assert.ok(m, cls); return { x: H.num(m[1], 'cx'), y: H.num(m[1], 'cy'), r: H.num(m[1], 'r') }; }
/** Arc of a path class: radius, and degrees between its ends seen from its center. */
function arcs(svg, cls) {
  return [...svg.matchAll(new RegExp('<path class="' + cls + '"[^>]*? d="M([\\d.-]+),([\\d.-]+) A([\\d.]+),[\\d.]+ 0 ([01]) 1 ([\\d.-]+),([\\d.-]+)', 'g'))].map((m) => {
    const [x1, y1, r, big, x2, y2] = m.slice(1).map(Number), a = 2 * Math.asin(Math.min(1, Math.hypot(x2 - x1, y2 - y1) / 2 / r)) * 180 / Math.PI;
    return { r: r, deg: big ? 360 - a : a };
  });
}
const chain = S.why.blocks.find((b) => b.type === 'chain').items;

test('hook and why pictures are to scale', () => {
  const h = S.hook.figure.svg; near(circle(h, 'big').r, 2 * circle(h, 'small').r, 1e-9);
  assert.match(chain[0].svg, /pathLength="360" stroke-dasharray="0.5 0.5"/); near(arcs(chain[0].svg, 'one')[0].deg, 1, 0.02);
  near(arcs(chain[1].svg, 'part')[0].deg, arcs(chain[1].svg, 'angle')[0].deg, 1);
  ['outer', 'inner', 'angle'].forEach((c) => near(arcs(chain[2].svg, c)[0].deg, 70, 0.6)); assert.ok(arcs(chain[2].svg, 'outer')[0].r > arcs(chain[2].svg, 'inner')[0].r);
  /* slices: 12 of 10° make 120°; laid out they are 6 arcs wide (l/2) and nearly R high */
  const f = chain[4].svg, cut = arcs(f, 'slice'); assert.equal(cut.length, 12); cut.forEach((s) => near(s.deg, 10, 0.05));
  const laid = [...f.matchAll(/class="laid" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) A([\d.]+),[\d.]+ 0 0 [01] ([\d.]+),([\d.]+)/g)].map((m) => m.slice(1).map(Number)); assert.equal(laid.length, 12);
  laid.forEach((p, i) => { near(p[4], cut[0].r, 1e-9); near(Math.hypot(p[0] - p[2], p[1] - p[3]), p[4], 0.02); if (i) { near(p[0], laid[i - 1][5], 0.02); near(p[1], laid[i - 1][6], 0.02); } });
  const half = 60 * Math.PI / 180 * cut[0].r, bar = f.match(/M(\d+),158 H(\d+)/); near(laid[11][0] - laid[0][0] + (laid[1][0] - laid[0][0]), half, 1); near(bar[2] - bar[1], half + 8.4, 3);
  const ring = chain[5].svg, hole = [...ring.match(/class="hole"[^>]* d="([^"]*)"/)[1].matchAll(/A(\d+),/g)].map((m) => +m[1]); assert.deepEqual(hole, [circle(ring, 'big').r, circle(ring, 'big').r, circle(ring, 'small').r, circle(ring, 'small').r]);
});

test('question pictures are to scale', () => {
  let f = Q['m9al-p1'].figure.svg, a = arcs(f, 'edge')[0]; near(a.deg * Math.PI / 180 * a.r / (a.r / 15), 12, 0.02);
  f = Q['m9al-p6'].figure.svg; near(arcs(f, 'part')[0].deg, 60, 0.05); const t = f.match(/class="tri" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) L([\d.]+),([\d.]+)/).slice(1).map(Number); near(Math.hypot(t[2] - t[4], t[3] - t[5]), Math.hypot(t[0] - t[2], t[1] - t[3]), 0.02);
  f = Q['m9al-a1'].figure.svg; near(circle(f, 'path').r / circle(f, 'bed').r, 4 / 2.5, 1e-9);
  f = Q['m9al-a2'].figure.svg; near(arcs(f, 'angle')[0].deg, 120, 0.05);
  f = Q['m9al-a3'].figure.svg; const p = arcs(f, 'paper')[0]; near(p.deg, 150, 0.05); near(p.r, 156, 0); assert.match(f, /A60,60 0 0 0/); near(60 / 156, 10 / 26, 1e-9); assert.match(f, /M40,214 H100/); assert.match(f, /M40,246 H196/);
  f = S.review.cards[4].figure.svg; near(arcs(f, 'big')[0].r, 2 * arcs(f, 'small')[0].r, 1e-9); near(arcs(f, 'big')[0].deg, arcs(f, 'small')[0].deg, 0.05);
});

/* ===== Widget ===== */
const answers = (g) => Array.from(M.GAMES[g].cases, (c) => c.answer);
const find = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };

test('widget: results recomputed; wrong choices are different numbers', () => {
  M.PARTS.forEach((c) => { near(c.options[c.answer], c.whole * c.n / 360, 1e-9, c.id); assert.equal(new Set(c.options).size, 3); near(360 / c.parts * Math.round(c.n * c.parts / 360), c.n, 1e-9); });
  M.FANS.forEach((c) => { const f = c.of === 'arc' ? M.arcLen : M.sectorArea; near(f(c.b[0], c.b[1]) / f(c.a[0], c.a[1]), c.options[c.answer], 1e-9, c.id); assert.equal(new Set(c.options).size, 3); });
});

test('widget: pictures to scale; the result shows only after the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  [0, 1].forEach((g) => M.GAMES[g].cases.forEach((c, i) => {
    press(w, 'mode', g); press(w, 'case', i); const shut = w.svg(), said = w.says('vi');
    assert.ok(!flat(said).includes(flat(c.why.vi))); assert.match(shut, />\?</);
    if (!g) { near(arcs(shut, 'part')[0].deg, c.n, 0.1); assert.doesNotMatch(shut, /class="cut"/); } else { near(arcs(shut, 'old')[0].deg, c.a[1], 0.1); assert.doesNotMatch(shut, /class="new"/); }
    press(w, 'pick', c.answer); const open = w.svg(); assert.ok(flat(w.says('vi')).includes(flat(c.why.vi)));
    if (!g) assert.equal((open.match(/class="cut"/g) || []).length, c.parts);
    else { const a = arcs(open, 'old')[0], b = arcs(open, 'new')[0]; near(b.r / a.r, c.b[0] / c.a[0], 1e-9); near(b.deg, c.b[1], 0.1); }
  }));
});

test('widget: the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 hình/); assert.ok(t.text.vi.includes(M.GAMES[i].name.vi) && t.text.en.includes(M.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test('widget: a wrong first guess locks the picture; all wrong finishes nothing and is never stuck; right ones stay', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0].forEach((c) => guess(w, c, a[c])); [1, 2, 3, 4].forEach((c) => guess(w, c, (a[c] + 1) % 3));
    [5, 0].forEach((c) => assert.equal(find(w, 'case', c).getAttribute('data-mark'), 'ok')); assert.deepEqual(w.calls, []);
    [3, 4].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test('widget: blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); orders[0].forEach((c) => { press(w, 'case', c); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); });
  assert.deepEqual(w.calls, [], 'every button once');
});

test('widget: buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < M.NEED)); assert.notDeepEqual(answers(0), answers(1)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

function states() {
  const out = [], w = H.mount(), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: right places, balance, limits, nothing seen before its question', () => {
  const zero = {}; ['w1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2'].forEach((k) => { zero['m9al-' + k] = 0; });
  H.checkQuestions(lesson, zero); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'm9al-p2');
  ['vi', 'en'].forEach((l) => {
    S.why.blocks.forEach((b) => { if (b.type === 'callout') { assert.ok(H.wordCount(b.text[l]) <= 45); if (l === 'vi') assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); } });
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    assert.doesNotMatch([S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], S.explore.intro[l], lesson.summary[l]].join(' '), /gấp ba|three times/i);
  });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  /* questions with a decimal answer say which π; the others keep π or need none */
  ['m9al-a1', 'm9al-a2'].forEach((id) => { assert.match(flat(Q[id].prompt.vi), /π ≈ 3,14/); assert.match(flat(Q[id].prompt.en), /π ≈ 3\.14/); });
  ['m9al-w1', 'm9al-p2', 'm9al-p6'].forEach((id) => { assert.match(Q[id].prompt.vi, /giữ nguyên π/); assert.match(Q[id].prompt.en, /keep π/); });
});

test('feedback for a wrong option never states the answer', () => {
  Object.keys(Q).forEach((id) => (Q[id].options || []).forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id + ' ' + o.feedback[l]);
  })));
});

test('both languages, clean decimals, no lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      if (/videos/.test(at)) return;
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.vi, /\d\.\d|SGK|m9-/, at); assert.doesNotMatch(o.en, /\d,\d|m9-|[ăđơưạảấầẩậắằẵặẹẻẽếềểễệịọỏốồổỗộớờởỡợụủứừửữự]/i, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
