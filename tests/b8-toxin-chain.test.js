'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-toxin-chain';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0giờ) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8tc-c1': 1, 'b8tc-c2': 3, 'b8tc-p1': 2, 'b8tc-p3': 0, 'b8tc-p4': 1, 'b8tc-a1': 3, 'b8tc-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8tc-c1', 'b8tc-c2', 'b8tc-p1', 'b8tc-p2', 'b8tc-p3', 'b8tc-p4', 'b8tc-p5', 'b8tc-p6', 'b8tc-a1', 'b8tc-a2', 'b8tc-a3']);
  assert.deepEqual([Q['b8tc-p5'].type, Q['b8tc-p2'].type, Q['b8tc-p6'].type, Q['b8tc-a3'].type, Q['b8tc-p3'].kind, Q['b8tc-p6'].kind, Q['b8tc-p1'].kind], ['order', 'numeric', 'numeric', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => { const n = Object.values(PLACES).filter((x) => x === p).length; assert.ok(n === 1 || n === 2, 'place ' + p); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-toxin-chain'[^\n]*'(b8tc-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, fairness and sources', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text, micro = S.why.blocks.find((b) => b.kind === 'real').text;
  assert.match(warn.vi, /không chạm, không ngửi.*gọi người lớn/); assert.match(warn.en, /do not touch or sniff.*call an adult/);
  assert.match(micro.vi, /vẫn đang được nghiên cứu/); assert.match(micro.en, /still being studied/);
  assert.equal(words(lesson).split('vi nhựa').length - 1 + words(lesson).split('Vi nhựa').length - 1, 2, 'one line and the term, no more');
  assert.match(chain[6].text.vi, /không bỏ cá/); assert.match(chain[7].text.vi, /lời khuyên y tế/);
  assert.match(Q['b8tc-c2'].explain.vi, /không cần hoảng.*bác sĩ/); assert.match(Q['b8tc-a3'].model.vi, /vẫn nên ăn cá.*bác sĩ/);
  assert.match(Q['b8tc-p5'].explain.vi, /Máy hút bụi.*cống/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|chết người|thủy ngân|đừng ăn cá/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['who.int', 'epa.gov', 'fda.gov', 'fws.gov', 'npic.orst.edu', 'QCVN 8-2:2011/BYT', 'pone.0240792', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
  ['b8tc-p1', 'b8tc-p2', 'b8tc-p3', 'b8tc-p4', 'b8tc-p6'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
  assert.match(S.explore.intro.vi, /trò 1 là giả sử/);
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = [H.readLesson().steps, H.mount().model.GAMES], bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|mg|kg|g|tuổi|năm|ngày|cặp|viên)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ' + b);
test(ID + ': p2, p3, p6 from the numbers in the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const [eaten, each, weight] = H.numbersIn(Q['b8tc-p2'].prompt[l]); assert.match(Q['b8tc-p2'].prompt[l], /một nửa|half/);
    near(eaten * each / 2 / weight, Q['b8tc-p2'].answer); near(Q['b8tc-p2'].answer / each, 7.5);
    assert.deepEqual(plainCopy(Q['b8tc-p2'].commonErrors.map((e) => e.value)), [+(eaten * each / 2).toFixed(3), +(eaten * each / weight).toFixed(3)]);
    const [g, hi, swap, lo] = H.numbersIn(Q['b8tc-p6'].prompt[l]);
    near((g - swap) / 1000 * hi + swap / 1000 * lo, Q['b8tc-p6'].answer); near(g / 1000 * hi, 0.3); assert.ok(Q['b8tc-p6'].answer < 0.3 / 3);
    const [m1, t1, m2, t2] = H.numbersIn(Q['b8tc-p3'].prompt[l]); near(t1 / m1, 0.02); near(t2 / m2, 1); assert.ok(t1 > t2); near((t2 / m2) / (t1 / m1), 50);
  });
});
const texts = (svg, l) => H.svgWords(svg, l || 'vi').split(' · ').map((s) => s.trim());
test(ID + ': p4 the factor is largest between shrimp and small fish, the added amount is not', () => {
  ['vi', 'en'].forEach((l) => { const v = texts(Q['b8tc-p4'].figure.svg, l).filter((s) => /^\d/.test(s)).map((s) => parseFloat(s.replace(',', '.')));
    assert.deepEqual(v, [0.002, 0.006, 0.03, 0.12]); assert.deepEqual(Q['b8tc-p4'].figure.alt[l].match(/\d[.,]\d+/g).map((s) => parseFloat(s.replace(',', '.'))), v);
    const f = [1, 2, 3].map((i) => +(v[i] / v[i - 1]).toFixed(6)); assert.deepEqual(f, [3, 5, 4]); near(f[0] * f[1] * f[2], 60); assert.ok(v[3] - v[2] > v[2] - v[1]); });
});
test(ID + ': p1 the eagle stands on the longest chain; p5 order', () => {
  const alt = Q['b8tc-p1'].figure.alt.vi.split('. '); assert.deepEqual(alt.map((s) => s.split(' ăn ').length - 1), [1, 2, 3]); assert.match(alt[2], /^Đại bàng/); assert.match(H.right(Q['b8tc-p1'], 'vi'), /^Đại bàng/);
  const o = Q['b8tc-p5'].items.map((i) => i.text.vi); [/ra khỏi phòng/, /báo ngay/, /mở cửa sổ/, /gom các hạt/, /cả ngày/].forEach((x, i) => assert.match(o[i], x));
});
test(ID + ': red dots grow along the summary picture', () => {
  const n = S.summary.figure.svg.split('<rect x="').slice(1).filter((p) => /width="184"/.test(p.slice(0, 60))).map((p) => (p.match(/class="hg"/g) || []).length);
  assert.equal(n.length, 4); n.slice(1).forEach((x, i) => assert.ok(i === 0 ? x < 16 : x > n[i], n.join()));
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(Q['b8tc-p1'].figure.svg, /class="hg"/); assert.doesNotMatch(Q['b8tc-p1'].figure.alt.vi, /thuỷ ngân|nhiều/); assert.doesNotMatch(Q['b8tc-p4'].figure.alt.vi, /gấp|lần/);
});

/* ===== Widget ===== */
const TASKS = ['b8tc-t1', 'b8tc-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from intake against loss, or from the measured values', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  M.BUILD.forEach((c) => assert.equal(c.opts[c.answer] + 0, Math.sign(c.into - c.out) + 0, c.id));   // what goes in against what goes out
  const fda = { 'cá cơm': 0.016, 'cá kiếm': 0.995, 'cá mòi': 0.013, 'cá rô phi': 0.013, 'cá mập': 0.979, 'cá hồi': 0.022 };
  M.PAIRS.filter((c) => c.nums).forEach((c) => { assert.deepEqual(c.nums, c.names.map((n) => fda[n.vi])); const [a, b] = c.nums; assert.equal(c.opts[c.answer] + 0, a > 5 * b ? 1 : b > 5 * a ? -1 : 0, c.id); });
  assert.equal(M.PAIRS.filter((c) => c.nums).length, 4);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], c.opts[c.answer], c.id + ' drawn');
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
  H.checkSeenBefore(lesson, states(), 'b8tc-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['tổng', 'cống', 'nướng', 'lột da', 'phường', 'xét nghiệm', 'thoáng', 'gấp', 'Pyrethrin'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
