'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-mangrove';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0năm) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8mg-c1': 2, 'b8mg-c2': 3, 'b8mg-p1': 0, 'b8mg-p3': 1, 'b8mg-p5': 0, 'b8mg-a1': 3, 'b8mg-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, name) => (svg.match(new RegExp('class="' + name + '"', 'g')) || []).length;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8mg-c1', 'b8mg-c2', 'b8mg-p1', 'b8mg-p2', 'b8mg-p3', 'b8mg-p4', 'b8mg-p5', 'b8mg-p6', 'b8mg-a1', 'b8mg-a2', 'b8mg-a3']);
  assert.deepEqual([Q['b8mg-p2'].type, Q['b8mg-p4'].type, Q['b8mg-p6'].type, Q['b8mg-a3'].type, Q['b8mg-p3'].kind, Q['b8mg-p5'].kind, Q['b8mg-a1'].kind, Q['b8mg-p1'].kind], ['numeric', 'numeric', 'order', 'open', 'find-error', 'what-if', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.ok([1, 2].includes(Object.values(PLACES).filter((x) => x === p).length), 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['real', 'myth', 'real', 'myth', 'warning']);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-mangrove'[^\n]*'(b8mg-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, honest limits, sources, made-up data marked', () => {
  const callouts = S.why.blocks.filter((b) => b.type === 'callout'), warn = callouts.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /không tự ra bãi lầy.*triều lên rất nhanh.*sơ tán/); assert.match(warn.en, /Never go onto a mudflat alone.*evacuate/);
  assert.match(callouts[0].text.vi, /13–66%.*5–50 cm/); assert.match(callouts[1].text.vi, /Vẫn cần đê, cần tin báo bão và đi sơ tán/); assert.match(callouts[1].text.en, /still needed/);
  assert.match(S.review.cards[2].back.vi, /chỉ hạ được một phần nước dâng/); assert.match(Q['b8mg-a3'].points[0].vi, /không tự ra bãi lầy/);
  assert.match(S.apply.mission.vi, /^Cùng bố mẹ.*khay/); assert.doesNotMatch(S.apply.mission.vi, /bãi lầy|ra biển|lội/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|chặn hết sóng|chắn được mọi/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 7000);
  ['171 296', '25 922', 'ecss.2019.04.003', 'ecss.2019.106263', 'SOWM-2024', 'iucn.org', 'TR06-Technical_6', 'ocean.si.edu', 'hmcoastguard', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  ['b8mg-p1', 'b8mg-p2', 'b8mg-p4', 'b8mg-p5', 'b8mg-a1', 'b8mg-a2'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|made up/i, id); });
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = H.readLesson(), bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|\d{4}|ha|km|cm|m|cây|nhà|năm)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 wave, p4 forest share, p3 surge left', () => {
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['b8mg-p2'].prompt[l]).sort((a, b) => a - b); assert.deepEqual(n, [50, 80, 100, 150]);
    let h = n[2]; for (let i = 0; i < n[3] / n[0]; i++) h *= n[1] / 100;
    assert.ok(Math.abs(h - Q['b8mg-p2'].answer) < 1e-9, l); assert.equal(n[2] - 3 * (n[2] - n[1]), Q['b8mg-p2'].commonErrors[0].value);
    const [share, plot, ponds] = H.numbersIn(Q['b8mg-p4'].prompt[l]);
    assert.ok(Math.abs(plot * share / 100 - (plot - ponds) - Q['b8mg-p4'].answer) < 1e-9, l);
    assert.match(Q['b8mg-p3'].explain[l], /2[.,]5 m/); assert.equal(3 - 0.5, 2.5);
  });
});
test(ID + ': p1 the picture has 35, 0.5 and 4 g and salt only on the leaves of tree 2', () => {
  const svg = Q['b8mg-p1'].figure.svg, t = H.svgWords(svg, 'vi');
  ['35 g', '0,5 g', '4 g'].forEach((x) => assert.ok(t.includes(x), x));
  const xs = Array.from(svg.matchAll(/class="salt" x="(\d+)"/g), (m) => +m[1]); assert.equal(xs.length, 3); xs.forEach((x) => assert.ok(x > 200));
  assert.match(Q['b8mg-p1'].figure.alt.vi, /35 g muối.*0,5 g.*4 g/);
});
test(ID + ': the carbon picture shows about eight parts in ten in the mud', () => { assert.equal(count(chain[7].svg, 'down'), 8); assert.equal(count(chain[7].svg, 'up'), 2); });

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 19);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.doesNotMatch(Q['b8mg-p1'].figure.alt.vi, /chặn|thải/); assert.doesNotMatch(S.hook.figure.alt.vi + H.svgWords(S.hook.figure.svg, 'vi'), /chết|hỏng/);
});

/* ===== Widget ===== */
const TASKS = ['b8mg-t1', 'b8mg-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from what is in the way of the wave, and from the site', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  const more = { wide: 1, dense: 1, long: 0, bare: 0, young: -1, deep: -1 }; M.WAVES.forEach((c) => assert.equal(c.opts[c.answer], more[c.kind], c.id));
  const site = { gap: 1, fenced: 1, edge: 0, open: 0, flat: -1, closed: -1 }; M.PLANT.forEach((c) => assert.equal(c.opts[c.answer], site[c.site], c.id));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"|class="later"|class="after"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const v = c.opts[c.answer];
    if (gi === 0) { const ht = (n) => +w.svg().match(new RegExp('class="' + n + '" data-h="(\\d+)"'))[1]; assert.equal(Math.sign(ht('ref') - ht('after')), v, c.id + ' drawn'); assert.ok(ht('after') < 34); }
    else { assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], v, c.id + ' drawn'); assert.equal(count(w.svg(), 'later'), 3); }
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
  H.checkSeenBefore(lesson, states(), 'b8mg-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['nạo kênh', 'Đội A', 'chú Tư', 'cô Út', 'kho giống', 'thượng nguồn', 'Bốn mươi', 'Minh'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
