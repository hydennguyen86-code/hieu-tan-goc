'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-food-energy';
const H = require('./lesson-rules')(ID);

/* No-break spaces (12\u00a0kg) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8fe-c1': 2, 'b8fe-c2': 1, 'b8fe-p1': 0, 'b8fe-p3': 3, 'b8fe-p5': 2, 'b8fe-p6': 0, 'b8fe-a1': 3, 'b8fe-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, name) => (svg.match(new RegExp('class="' + name + '"', 'g')) || []).length;
const widths = (svg, name) => Array.from(svg.matchAll(new RegExp('class="' + name + '"[^>]* width="([\\d.]+)"', 'g')), (m) => +m[1]);
const callouts = S.why.blocks.filter((b) => b.type === 'callout');

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8fe-c1', 'b8fe-c2', 'b8fe-p1', 'b8fe-p2', 'b8fe-p3', 'b8fe-p4', 'b8fe-p5', 'b8fe-p6', 'b8fe-a1', 'b8fe-a2', 'b8fe-a3']);
  assert.deepEqual(['p2', 'p4', 'a3'].map((k) => Q['b8fe-' + k].type), ['numeric', 'numeric', 'open']);
  assert.deepEqual(['p1', 'p3', 'p5'].map((k) => Q['b8fe-' + k].kind), ['connect', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  callouts.forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  chain.forEach((c) => assert.ok(H.wordCount(c.text.vi) <= 24, H.wordCount(c.text.vi) + ' ' + c.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(callouts.map((b) => b.kind), ['myth', 'real', 'myth', 'warning']);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-food-energy'[^\n]*'(b8fe-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': balanced and kind about meals, rough average said, sources listed', () => {
  assert.match(callouts[0].text.vi, /số trung bình rất thô/); assert.match(callouts[2].text.vi, /ăn thịt là xấu\? Không.*đạm tốt và sắt/); assert.match(callouts[2].text.en, /bad\? No.*protein and iron/);
  assert.match(callouts[3].text.vi, /đừng tự bỏ hẳn.*hỏi bác sĩ/); assert.match(callouts[3].text.en, /Do not drop.*ask a doctor/);
  assert.match(chain[8].text.vi, /người không ăn được/); assert.match(Q['b8fe-a3'].points[2].vi, /Không chê bữa ăn của nhà ai/); assert.match(S.review.cards[4].back.vi, /đừng tự bỏ/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|nên ăn chay|ngừng ăn thịt|Đáp án [A-D]/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 7000);
  ['openstax.org', 'nationalgeographic.org', 'feed-required-to-produce', 'Alexander', 'Mottet', 'pnas.0306210101', 'science.156.3776.821', 'epa.gov', 'UNEP', 'fao.org', 'healthychildren.org', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
  ['p1', 'p2', 'p4', 'p5', 'p6', 'c2'].forEach((k) => { const p = Q['b8fe-' + k].prompt; assert.match(p.vi, /giả sử/i, k); assert.match(p.en, /suppose|assumed/i, k); });
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string' && !o.vi.startsWith('<svg') && /\d (?:\d{3}|kg|g|J|con|người|phần|tuổi|km²)(?![\wà-ỹ])/.test(o.vi)) bad.push(o.vi); Object.values(o).forEach(walk); })([H.readLesson(), model().GAMES]);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 caterpillars, p4 tigers', () => {
  ['vi', 'en'].forEach((l) => {
    const [eat, out, live, n] = H.numbersIn(Q['b8fe-p2'].prompt[l]);
    assert.equal((eat - out - live) * n, Q['b8fe-p2'].answer, l); assert.equal((eat - out - live) / eat, 0.16);
    const [one, prey, share] = H.numbersIn(Q['b8fe-p4'].prompt[l]);
    assert.equal(prey * share / 100 / one, Q['b8fe-p4'].answer, l); assert.equal(one * 100 / share, 500);
  });
});
test(ID + ': p1 both bars show 100 J, equal droppings, a longer living part for the duck', () => {
  const svg = Q['b8fe-p1'].figure.svg, out = widths(svg, 'out'), live = widths(svg, 'live'), grow = widths(svg, 'grow');
  assert.equal(out[0], out[1]); assert.ok(live[1] > live[0]);
  [0, 1].forEach((i) => assert.equal(out[i] + live[i] + grow[i], 300));
  assert.doesNotMatch(Q['b8fe-p1'].figure.alt.vi, /ấm|dài hơn|nhiều hơn/);
});
test(ID + ': learning pictures are drawn to the numbers in their lines', () => {
  assert.equal(count(chain[3].svg, 'kept'), 10); assert.equal(count(chain[3].svg, 'spent'), 90);
  assert.deepEqual(widths(chain[4].svg, 'layer'), [3, 30, 300]);
  const f = widths(chain[7].svg, 'feed'); [3.3, 6.4, 25].forEach((kg, i) => assert.ok(Math.abs(f[i] - 7 * kg) < 1e-6, 'feed ' + kg));
  assert.equal(count(chain[9].svg, 'ddt'), 1 + 5 + 16); assert.equal(count(chain[5].svg, 'bug'), 24);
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
  assert.doesNotMatch(S.hook.figure.alt.vi + H.svgWords(S.hook.figure.svg, 'vi'), /13|60|hao|ít hơn/);
});

/* ===== Widget ===== */
const TASKS = ['b8fe-t1', 'b8fe-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from where the energy goes, or from the layers below the hunter', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  const goes = { w1: 1, w2: 0, w3: -1, w4: -1, w5: 0, w6: 1 }, food = { t1: 1, t2: -1, t3: 0, t4: 1, t5: 0, t6: -1 };
  M.WHERE.forEach((c) => assert.equal(c.opts[c.answer], goes[c.id], c.id)); M.TOP.forEach((c) => assert.equal(c.opts[c.answer], food[c.id], c.id));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"|class="later"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const v = c.opts[c.answer];
    assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], v, c.id + ' drawn');
    const later = count(w.svg(), 'later'); if (gi === 0) assert.equal(count(w.svg(), 'spark'), 6, c.id); else assert.equal(Math.sign(later - count(w.svg(), 'was')), v, c.id);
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
  H.checkSeenBefore(lesson, states(), 'b8fe-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['12 kg', 'con ve', 'cá chép', 'Tú viết', 'chất X', 'đồi A', 'gió lùa', 'tủ lạnh', 'ích kỉ', 'một chiều'].forEach((x) => assert.ok(!early.toLowerCase().includes(x.toLowerCase()), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
