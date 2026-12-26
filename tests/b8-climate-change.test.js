'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-climate-change';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0năm) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8cc-c1': 1, 'b8cc-c2': 0, 'b8cc-p1': 3, 'b8cc-p3': 2, 'b8cc-p4': 1, 'b8cc-p5': 0, 'b8cc-p6': 2, 'b8cc-a1': 3, 'b8cc-a2': 0 };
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
  assert.deepEqual(Object.keys(Q), ['b8cc-c1', 'b8cc-c2', 'b8cc-p1', 'b8cc-p2', 'b8cc-p3', 'b8cc-p4', 'b8cc-p5', 'b8cc-p6', 'b8cc-a1', 'b8cc-a2', 'b8cc-a3']);
  assert.deepEqual([Q['b8cc-p2'].type, Q['b8cc-a3'].type, Q['b8cc-p3'].kind, Q['b8cc-p6'].kind, Q['b8cc-p1'].kind], ['numeric', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => { const n = Object.values(PLACES).filter((x) => x === p).length; assert.ok(n >= 2 && n <= 3, 'place ' + p); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(S.why.blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['real', 'myth', 'real', 'myth', 'warning']);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-climate-change'[^\n]*'(b8cc-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': facts, safety, no blame and no doom', () => {
  const calls = S.why.blocks.filter((b) => b.type === 'callout'), warn = calls[4].text;
  assert.match(warn.vi, /10 tới 16 giờ, uống nước đều.*115 ngay/); assert.match(warn.en, /10:00 to 16:00.*water often.*115 at once/);
  assert.match(calls[0].text.vi, /2025.*1850–1900.*1,43 °C/); assert.match(calls[0].text.en, /1\.43 °C/);
  assert.match(calls[1].text.vi, /ozone.*Không phải/); assert.match(calls[2].text.vi, /4 °C.*dưới 3 °C.*Vẫn cao/); assert.match(calls[3].text.vi, /người lớn, công ty và nhà nước/);
  assert.match(chain[0].text.vi, /30 năm/); assert.match(chain[4].text.vi, /con người là nguyên nhân chính/); assert.match(chain[9].text.vi, /cả hai/);
  assert.match(Q['b8cc-a2'].explain.vi, /chỉ thợ có đồ nghề.*đừng tự tháo/); assert.match(Q['b8cc-a2'].explain.en, /must not open the pipes/);
  assert.match(Q['b8cc-p5'].explain.vi, /cán bộ nông nghiệp/); assert.match(Q['b8cc-p2'].explain.vi, /một tháng cũng chưa phải khí hậu/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|Trung Quốc|Hoa Kỳ|Ấn Độ|China|India|United States|tận thế|diệt vong|doomed/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 7000);
  ['wmo.int', 'ipcc.ch', 'science.nasa.gov', 'data.giss.nasa.gov', 'gml.noaa.gov', 'oceanservice.noaa.gov', 'who.int', 'imh.ac.vn', 'unfccc.int', 'unep.org', 'irri.org', 'khuyennongvn.gov.vn', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  ['b8cc-p2', 'b8cc-p5', 'b8cc-p6'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
  assert.match(Q['b8cc-p1'].prompt.vi, /nhiệt độ thật.*NASA/);
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = H.readLesson(), bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|°C|năm|cm|m|kg|ngày|giờ|lần|phần|g)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 month, p5 harvest days', () => {
  ['vi', 'en'].forEach((l) => {
    const [days, cold, rest, usual, normal] = H.numbersIn(Q['b8cc-p2'].prompt[l]); assert.equal(rest, days - 1);
    assert.ok(Math.abs((rest * usual + cold) / days - normal - Q['b8cc-p2'].answer) < 1e-9, l);
    const month = (x) => (/November|Mười một/.test(x) ? 10 : /October|Mười/.test(x) ? 9 : NaN), late = Date.UTC(2027, 1, 10);
    Q['b8cc-p5'].options.forEach((o) => {
      const n = H.numbersIn(o.text[l]), sown = Date.UTC(2026, month(o.text[l]), n[1]), cut = sown + n[0] * 864e5;
      assert.equal(cut < late, !!o.correct, l + ' ' + o.text[l]); if (o.correct) assert.equal(new Date(cut).toISOString().slice(5, 10), '01-28');
    });
  });
});
test(ID + ': p1 graph holds 56 yearly values; only piece D ends clearly lower than it starts', () => {
  const svg = Q['b8cc-p1'].figure.svg, y = svg.match(/class="data" d="([^"]*)"/)[1].match(/,[\d.]+/g).map((v) => (186 - Number(v.slice(1))) / 100), T = (a) => y[a - 1970];
  assert.equal(y.length, 56); assert.ok(Math.abs(T(2024) - 1.28) < 0.006 && Math.abs(T(1970) - 0.03) < 0.006);
  Q['b8cc-p1'].options.forEach((o) => { const [a, b] = H.numbersIn(o.text.vi.replace(/–/, ' - ')); assert.equal(T(b) < T(a), !!o.correct, o.text.vi); });
  assert.doesNotMatch(Q['b8cc-p1'].figure.alt.vi, /giảm|thấp hơn|đỉnh/);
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
  assert.doesNotMatch(Q['b8cc-p5'].figure.alt.vi + H.svgWords(Q['b8cc-p5'].figure.svg, 'vi'), /gieo|gặt|95|120/); assert.doesNotMatch(S.hook.figure.alt.vi, /thời tiết|khí hậu/);
});

/* ===== Widget ===== */
const TASKS = ['b8cc-t1', 'b8cc-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the data', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  M.RECORDS.forEach((c) => {
    const n = c.v.length, t = c.v.reduce((s, v, i) => s + (i - (n - 1) / 2) * v, 0) / c.v.reduce((s, v, i) => s + (i - (n - 1) / 2) ** 2, 0) * (n - 1);   // rise along the fitted line
    assert.equal(c.opts[c.answer], c.years < 30 ? -1 : t > 0.3 * (c.hi - c.lo) ? 1 : 0, c.id + ' ' + t);
    if (c.years < 30) assert.match(c.ask.vi, /Giả sử/); c.v.forEach((v) => assert.ok(v > c.lo && v < c.hi));
  });
  const does = { warn: -1, wind: 1, mangrove: 0, salt: -1, paddy: 0, factory: 1 }; M.HELPS.forEach((c) => assert.equal(c.opts[c.answer], does[c.act], c.id));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const v = c.opts[c.answer];
    assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], v, c.id + ' drawn');
if (gi === 1) assert.equal((w.svg().match(/stroke="#166534" stroke-width="7"/g) || []).length, v === 0 ? 2 : 1, c.id);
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
  H.checkSeenBefore(lesson, states(), 'b8cc-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['trên cao lạnh', 'lạnh đi', 'mái lá', 'rùa', 'bồn nước', 'thợ', 'điều hoà', 'gieo', 'con chim', 'sâu nở', 'chọn khéo'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
