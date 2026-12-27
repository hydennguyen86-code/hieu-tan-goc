'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-lake-bloom';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0giờ) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8lb-c1': 1, 'b8lb-c2': 0, 'b8lb-p1': 2, 'b8lb-p4': 3, 'b8lb-p5': 2, 'b8lb-a1': 1, 'b8lb-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8lb-c1', 'b8lb-c2', 'b8lb-p1', 'b8lb-p2', 'b8lb-p3', 'b8lb-p4', 'b8lb-p5', 'b8lb-p6', 'b8lb-a1', 'b8lb-a2', 'b8lb-a3']);
  assert.deepEqual([Q['b8lb-p2'].type, Q['b8lb-p3'].type, Q['b8lb-p6'].type, Q['b8lb-a3'].type, Q['b8lb-p4'].kind, Q['b8lb-p6'].kind, Q['b8lb-p1'].kind], ['order', 'numeric', 'numeric', 'open', 'find-error', 'what-if', 'connect']);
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
  const ids = Array.from(src.matchAll(/'b8-lake-bloom'[^\n]*'(b8lb-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety and fairness lines', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text, real = S.why.blocks.find((b) => b.kind === 'real').text;
  assert.match(warn.vi, /không bơi, không chạm, không ăn cá.*chó mèo tránh xa.*người lớn/); assert.match(warn.en, /do not swim, touch it or eat fish.*pets away.*adult/);
  assert.match(real.vi, /6\/2019.*Thạc Gián.*Cơ quan môi trường nói/); assert.match(real.en, /June 2019.*Officials said/);
  assert.match(chain[8].text.vi, /Vài loại.*Chỉ xét nghiệm nước mới biết chắc/); assert.match(chain[8].text.en, /Some.*Only a water test/);
  assert.match(S.apply.mission.vi, /người lớn.*xa mép nước/); assert.match(Q['b8lb-a3'].model.vi, /chưa biết vì sao.*đừng vớt cá về ăn/);
  assert.match(Q['b8lb-p5'].explain.vi, /chưa vội đổ lỗi/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|nông dân|oxi hoà|nitơ|photpho|ôxy/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['oceanservice.noaa.gov', 'epa.gov', 'cdc.gov', 'nmsu.edu', 'pca.state.mn.us', 'kingcounty.gov', 'vietnamplus.vn', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  ['b8lb-c1', 'b8lb-p1', 'b8lb-p3', 'b8lb-p5', 'b8lb-p6'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = H.readLesson(), bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|mg|kg|m|giờ)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw.steps);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
test(ID + ': p3 hours, p6 kilograms, p2 order', () => {
  const clean = (s) => s.replace(/^.*?(?=nước ao|a pond)/, '');
  const p3 = { vi: H.numbersIn(clean(Q['b8lb-p3'].prompt.vi)), en: H.numbersIn(Q['b8lb-p3'].prompt.en.replace('18:00', '')) };
  ['vi', 'en'].forEach((l) => { const [start, loss, low] = p3[l]; assert.ok(Math.abs((start - low) / loss - Q['b8lb-p3'].answer) < 1e-9, l + p3[l]); });
  assert.equal((18 + Q['b8lb-p3'].answer) % 24, 4); assert.match(Q['b8lb-p3'].explain.vi, /4 giờ sáng/); assert.match(Q['b8lb-p3'].explain.en, /4 a\.m\./);
  ['vi', 'en'].forEach((l) => { const [waste, rain, feed, pc] = H.numbersIn(Q['b8lb-p6'].prompt[l]); assert.ok(Math.abs(waste * (100 - pc) / 100 + rain + feed - Q['b8lb-p6'].answer) < 1e-9); assert.ok(rain > waste * (100 - pc) / 100 && rain > feed, 'rain is now the biggest part'); });
  const o = Q['b8lb-p2'].items.map((i) => i.text.vi); [/^Thức ăn cá thừa/, /^Tảo sinh sôi/, /tảo chết hàng loạt/, /^Vi khuẩn ăn xác tảo/, /cạn oxygen/].forEach((r, i) => assert.match(o[i], r));
});
const texts = (svg) => H.svgWords(svg, 'vi').split(' · ').map((s) => s.trim());
test(ID + ': p1 jars differ in one thing only for the right pair, and the numbers point to bacteria', () => {
  const has = { A: 'b', B: 'bd', C: 'd' }, diff = (x, y) => ['b', 'd'].filter((k) => has[x].includes(k) !== has[y].includes(k));
  const svg = Q['b8lb-p1'].figure.svg, parts = svg.split('height="120"').slice(1);
  ['A', 'B', 'C'].forEach((k, i) => { assert.equal(/class="bug"/.test(parts[i]), has[k].includes('b'), k); assert.equal(/class="dead"/.test(parts[i]), has[k].includes('d'), k); });
  assert.deepEqual(diff('B', 'C'), ['b']); assert.deepEqual(diff('A', 'B'), ['d']); assert.equal(diff('A', 'C').length, 2);
  assert.match(H.right(Q['b8lb-p1'], 'vi'), /B.*C/);
  const v = texts(svg).filter((s) => /^\d/.test(s)).map((s) => H.numbersIn(s)[0]); assert.deepEqual(v, [7.5, 1, 7.8]); assert.ok(v.every((x) => x < 8));
});
test(ID + ': p5 the jump is between B and C, D is the mix of A and C, and the places lie on the streams', () => {
  const svg = Q['b8lb-p5'].figure.svg, v = {}; texts(svg).forEach((s, i, all) => { if (/^[A-D]$/.test(s)) v[s] = H.numbersIn(all[i + 1])[0]; });
  assert.deepEqual(v, { A: 0.05, B: 0.06, C: 0.45, D: 0.25 }); assert.ok(v.C / v.B > 5 && Math.abs((v.A + v.C) / 2 - v.D) < 1e-9);
  const alt = H.numbersIn(Q['b8lb-p5'].figure.alt.vi); assert.deepEqual(alt, [0.05, 0.06, 0.45, 0.25]);
  const at = Array.from(svg.matchAll(/class="spot" cx="([\d.]+)" cy="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  const bend = (a, b, c) => Array.from({ length: 201 }, (_, i) => { const t = i / 200, w = 1 - t; return [0, 1].map((k) => w * w * a[k] + 2 * w * t * b[k] + t * t * c[k]); });
  const off = (p, line) => Math.min(...line.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1])));
  const left = bend([70, 16], [90, 110], [200, 166]), rightArm = bend([330, 16], [312, 110], [200, 166]);
  assert.ok(off(at[0], left) < 5 && off(at[1], rightArm) < 5 && off(at[2], rightArm) < 5 && at[3][0] === 200 && at[3][1] > 166); assert.ok(at[1][1] < at[2][1], 'B upstream of C');
});
test(ID + ': Lake Washington discs are drawn to scale', () => {
  const y = Array.from(chain[7].svg.matchAll(/class="disc" cx="\d+" cy="([\d.]+)"/g), (m) => (+m[1] - 40) / 40);
  assert.ok(Math.abs(y[0] - 30 * 0.0254) < 0.05 && Math.abs(y[1] - 10 * 0.3048) < 0.1 && y[2] > 17 * 0.3048 && y[2] < 20 * 0.3048, y.join());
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
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(H.svgWords(Q['b8lb-p1'].figure.svg, 'vi') + Q['b8lb-p1'].figure.alt.vi, /vi khuẩn|dùng/); assert.doesNotMatch(Q['b8lb-p5'].figure.alt.vi, /nguồn/);
  assert.doesNotMatch(S.hook.figure.alt.vi + H.svgWords(S.hook.figure.svg, 'vi'), /oxygen|ngạt/);
});

/* ===== Widget ===== */
const TASKS = ['b8lb-t1', 'b8lb-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from sun, nutrients and algae, or from what each action does', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  /* algae need added nutrients; oxygen of a thick lake rises in the sun and falls at night; light falls with algae */
  M.CHANGE.forEach((c) => { const v = c.what === 'algae' ? (c.add ? 1 : 0) : c.what === 'light' ? -c.green : c.green * (c.sky === 'sun' ? 1 : -1); assert.equal(c.opts[c.answer] + 0, v + 0, c.id); });
  const into = { net: 0, bag: 1, gate: -1, jet: 0, feed: 1, grass: -1 }; M.SOURCE.forEach((c) => assert.equal(c.opts[c.answer], into[c.act], c.id));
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
  H.checkSeenBefore(lesson, states(), 'b8lb-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['pha loãng', 'thuốc', 'bùn', 'nhả dần', 'sục', 'xoay vòng', 'lở loét', 'cá to', 'đổ lỗi', 'không hôi'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
