'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-invasive';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0năm) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8iv-c1': 1, 'b8iv-c2': 3, 'b8iv-p1': 2, 'b8iv-p3': 0, 'b8iv-p5': 1, 'b8iv-p6': 2, 'b8iv-a1': 3, 'b8iv-a2': 0 };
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
  assert.deepEqual(Object.keys(Q), ['b8iv-c1', 'b8iv-c2', 'b8iv-p1', 'b8iv-p2', 'b8iv-p3', 'b8iv-p4', 'b8iv-p5', 'b8iv-p6', 'b8iv-a1', 'b8iv-a2', 'b8iv-a3']);
  assert.deepEqual([Q['b8iv-p2'].type, Q['b8iv-p4'].type, Q['b8iv-a3'].type, Q['b8iv-p3'].kind, Q['b8iv-p5'].kind, Q['b8iv-p1'].kind], ['numeric', 'numeric', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['real', 'myth', 'myth', 'warning']);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-invasive'[^\n]*'(b8iv-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, kindness and fairness lines', () => {
  const callouts = S.why.blocks.filter((b) => b.type === 'callout'), warn = callouts.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /không tự bắt con vật lạ, không đánh nó, không đụng vào thuốc/); assert.match(warn.en, /Do not catch or hit.*never touch snail or weed poison/);
  assert.match(callouts[2].text.vi, /không hành hạ/); assert.match(callouts[2].text.en, /without cruelty/);
  ['rùa tai đỏ', 'ốc bươu vàng', 'mai dương', 'tôm càng đỏ', 'bèo tây'].forEach((x) => assert.ok(callouts[0].text.vi.includes(x), x));
  assert.match(chain[6].text.vi, /Lòng thương con vật rất đáng quý/); assert.match(chain[9].text.vi, /báo ngay uỷ ban xã, phường gần nhất\. Con nhờ người lớn/);
  assert.match(S.review.cards[4].back.vi, /Không bắt, không đánh.*người lớn/); assert.match(Q['b8iv-a3'].points[0].vi, /không chê việc phóng sinh/);
  assert.match(Q['b8iv-p5'].explain.vi, /thành công ở nhiều nơi/, 'biological control is not painted as always bad');
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|mê tín|tiêu diệt|giết|đập chết|Thông tư|phạt tù/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 7000);
  ['47/2026/TT-BNNMT', '15/12/2026', '73-vbhn-vpqh', 'eurekalert.org', 'PMC6698372', 'eppo.int', 'doc.govt.nz', 'dfo-mpo.gc.ca', 'fws.gov', '285/HĐTS-VP1', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  ['b8iv-p1', 'b8iv-p2', 'b8iv-p4', 'b8iv-p5', 'b8iv-a2'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = H.readLesson(), bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|\d{4}|con|năm|tháng|trứng|giờ|loài|nghìn|triệu|m²|m|°C)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 eggs, p4 cost, p5 tank test', () => {
  ['vi', 'en'].forEach((l) => {
    const [eggs, home, away] = H.numbersIn(Q['b8iv-p2'].prompt[l]);
    assert.ok(Math.abs(eggs * (100 - away) / 100 - eggs * (100 - home) / 100 - Q['b8iv-p2'].answer) < 1e-9, l);
    const [area, one, price, months] = H.numbersIn(Q['b8iv-p4'].prompt[l].replace(/m²/g, 'm')); assert.equal(one, 1);
    let later = area; for (let i = 0; i < months; i++) later *= 2;
    assert.equal((later - area) * price / 1000, Q['b8iv-p4'].answer, l);
    const n = H.numbersIn(Q['b8iv-p5'].prompt[l]); assert.deepEqual(n, [40, 40, 37, 8]); assert.ok(n[1] - n[3] > 5 * (n[0] - n[2]));
    assert.match(Q['b8iv-p5'].options[1].feedback[l], /32.* 3 /);
  });
});
test(ID + ': p1 only fish C has nothing but food the new fish also eats; the alt says the same', () => {
  const svg = Q['b8iv-p1'].figure.svg, rows = {}; let key = '';
  Array.from(svg.matchAll(/class="vi"[^>]*>([^<]*)<|<g class="(weed|snail|shrimp)">/g)).forEach((m) => { if (m[1]) rows[key = m[1]] = []; else rows[key].push(m[2]); });
  assert.deepEqual(rows, { 'loài mới': ['weed', 'snail'], 'cá A': ['snail', 'shrimp'], 'cá B': ['shrimp'], 'cá C': ['weed'] });
  const free = Object.keys(rows).slice(1).filter((k) => rows[k].every((f) => rows['loài mới'].includes(f))); assert.deepEqual(free, ['cá C']);
  assert.match(Q['b8iv-p1'].figure.alt.vi, /loài cá mới ăn rong và ốc\. Cá A ăn ốc và tép\. Cá B ăn tép\. Cá C ăn rong\./i);
});
test(ID + ': learning pictures show the numbers in their lines', () => {
  assert.equal(count(chain[1].svg, 'fine'), 9); assert.equal(count(chain[1].svg, 'bad'), 1); assert.match(chain[1].text.vi, /mười loài ngoại lai mới có một loài/);
  assert.ok(Math.abs(3500 / 37000 - 0.1) < 0.01); assert.equal(count(chain[8].svg, 'clump'), 14); assert.equal(count(chain[3].svg, 'ear'), 2);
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
  assert.doesNotMatch(Q['b8iv-p1'].figure.alt.vi, /chỉ|thiếu|cùng/); assert.doesNotMatch(S.hook.figure.alt.vi + H.svgWords(S.hook.figure.svg, 'vi'), /giành|hại|chết/);
});

/* ===== Widget ===== */
const TASKS = ['b8iv-t1', 'b8iv-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from climate and self-reliance, or from what enters and leaves the lake', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  M.ARRIVE.forEach((c) => assert.equal(c.opts[c.answer], c.fit ? (c.alone ? 1 : 0) : -1, c.id));
  const lake = { free: 1, give: 0, trap: -1, flood: 1, litter: 0, clear: -1 }; M.LAKE.forEach((c) => assert.equal(c.opts[c.answer], lake[c.act], c.id));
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
    const later = count(w.svg(), 'later'); if (gi === 0) assert.equal(later, v > 0 ? 14 : v < 0 ? 0 : 2, c.id); else assert.equal(Math.sign(later - count(w.svg(), 'was')), v, c.id);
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
  H.checkSeenBefore(lesson, states(), 'b8iv-c1', null, /b8iv-p1(?: prints its own answer|: "cá c")/);   // 'cá C' is a label in its own picture, and the first letters of 'cá cảnh', 'cá con'
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['Nam quên', 'chuột', 'phơi khô', 'cá X', 'bờ đông', 'ao A', 'bà ơi', 'gấp đôi', 'lứa'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
