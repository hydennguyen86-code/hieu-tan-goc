'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-life-history';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b9lh-c1': 1, 'b9lh-c2': 2, 'b9lh-p3': 0, 'b9lh-p4': 1, 'b9lh-p5': 3, 'b9lh-p6': 0, 'b9lh-a1': 2, 'b9lh-a2': 3 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const M = plainCopy(H.mount().model);
const near = (a, b, e, m) => assert.ok(Math.abs(a - b) <= e, (m || '') + ' ' + a + ' / ' + b);
/* Dates in million years, typed here from the sources listed at the top of lesson.js. */
const DATE = { earth: 4500, life: 3500, oxygen: 2400, oxygenEnd: 2100, nucleus: 1650, large: 575, plants: 470, dino: 230, dinoEnd: 66, human: 0.3 };

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, eleven questions, fixed right places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.deepEqual(Object.keys(Q).sort(), ['a1', 'a2', 'a3', 'c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'].map((x) => 'b9lh-' + x));
  assert.deepEqual([0, 1, 2, 3].map((n) => Object.values(PLACES).filter((x) => x === n).length), [2, 2, 2, 2], 'right places spread evenly');
  const kinds = Object.values(Q).map((q) => q.kind); ['find-error', 'what-if', 'compute'].forEach((k) => assert.equal(kinds.filter((x) => x === k).length, 1));
  assert.equal(S.hook.answer, 2);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'b9lh-r' + n));
});

test(ID + ': wrong-option feedback does not print the right option; right feedback has no praise', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Chính xác)/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
  })));
});

test(ID + ': three videos, each with a name and a check date, no search link', () => {
  assert.equal(lesson.videos.length, 3); assert.deepEqual(lesson.videos.map((v) => v.lang), ['vi', 'vi', 'en']);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

/* ===== Numbers ===== */
test(ID + ': hook, 300 000 years of 4.5 billion are about 6 seconds of a day', () => {
  const sec = DATE.human / DATE.earth * 86400; near(sec, 6, 0.5);
  ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(S.hook.reveal[l]), [6, 300000, 4.5]));
});

test(ID + ': p2 worked out again from the prompt, with its common mistakes', () => {
  ['vi', 'en'].forEach((l) => {
    const [m, billion, ago] = H.numbersIn(Q['b9lh-p2'].prompt[l]); assert.deepEqual([m, billion, ago], [9, 4.5, DATE.plants]);
    const cm = ago / (billion * 1000) * m * 100; near(cm, Q['b9lh-p2'].answer, 1e-9);
    assert.deepEqual(Q['b9lh-p2'].commonErrors.map((e) => e.value), [m * 100 - Math.round(cm), 0.94, 9.4]);
  });
  [Q['b9lh-p2'].wrongFeedback, ...Q['b9lh-p2'].commonErrors.map((e) => e.feedback)].forEach((f) => assert.doesNotMatch(f.vi + f.en, /94/));
});

test(ID + ': dates in the lesson agree with each other', () => {
  const all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.match(all, /1,85 tỉ năm.*345 triệu/); assert.equal(DATE.life - DATE.nucleus, 1850); assert.equal(DATE.large - DATE.dino, 345);
  assert.ok(DATE.dino - DATE.dinoEnd > 160); assert.ok(DATE.life - DATE.dino > 3000); assert.ok((DATE.dinoEnd - DATE.human) / DATE.human > 200);
  const by = Object.values(DATE); by.slice(1).forEach((d, i) => assert.ok(d < by[i], 'order'));
  assert.doesNotMatch(all, /SGK|Thượng đế|God\b/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 6500);
  ['usgs.gov', 'asm.org', 'news.ucsb.edu', 'nhm.ac.uk', 'humanorigins.si.edu', 'pnas.1401745111', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': the long timeline is to scale; the other two say or show that they are not', () => {
  const fig = S.why.blocks.find((b) => b.id === 'b9lh-fig-scale'), svg = fig.svg;
  const bars = (c) => Array.from(svg.matchAll(new RegExp('class="' + c + '" x="([\\d.]+)" y="\\d+" width="([\\d.]+)"', 'g')), (m) => [+m[1], +m[1] + +m[2]]);
  const ticks = [4, 3, 2, 1, 0].map((g) => +svg.match(new RegExp('<text x="(\\d+)"[^>]*font-size="22">' + g + '</text>'))[1]);
  const unit = ticks[1] - ticks[0]; ticks.forEach((x, i) => { assert.equal(x, ticks[0] + unit * i); assert.ok(svg.includes('M' + x + ',397 V411')); });
  const ago = (x) => (ticks[4] - x) / unit * 1000;
  const want = [[DATE.life, 0], [DATE.oxygenEnd, 0], [DATE.nucleus, 0], [DATE.large, 0], [DATE.dino, DATE.dinoEnd]];
  bars('sure').forEach((b, i) => { near(ago(b[0]), want[i][0], 2); near(ago(b[1]), want[i][1], 3); }); assert.equal(bars('sure').length, 5);
  [[4100, 3500], [2400, 2100], [2300, 1650]].forEach((w, i) => { near(ago(bars('maybe')[i][0]), w[0], 2); near(ago(bars('maybe')[i][1]), w[1], 2); });
  assert.match(fig.caption.vi, /đúng tỉ lệ/); assert.ok(DATE.human / 1000 * unit < 0.1, 'our species is thinner than a line');
  assert.match(H.svgWords(S.summary.figure.svg, 'vi'), /không theo tỉ lệ/); assert.match(H.svgWords(S.summary.figure.svg, 'en'), /not to scale/);
  const dots = Array.from(Q['b9lh-p3'].figure.svg.matchAll(/<circle cx="34" cy="(\d+)"/g), (m) => +m[1]);
  assert.equal(dots.length, 4); dots.slice(1).forEach((y, i) => assert.equal(y - dots[i], dots[1] - dots[0], 'An draws equal gaps')); assert.match(Q['b9lh-p3'].explain.vi, /không theo tỉ lệ/);
});

/* ===== Widget ===== */
const TASKS = ['b9lh-t1', 'b9lh-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => M.GAMES[g].cases.map((c) => c.answer);
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  const x = H.mount(); [0, 1].forEach((g) => { press(x, 'mode', g); answers(g).forEach((a, c) => { guess(x, c, (a + 1) % 3); H.checkRule91Svg(x.svg(), 'wrong guess'); }); });
  return out;
}

test(ID + ': clock times follow from the dates; the mark stands where the sum says', () => {
  const min = (s) => { const [h, m] = s.split(':').map(Number); return 60 * h + m; }, dates = [DATE.life, DATE.oxygen, DATE.nucleus, DATE.large, DATE.plants, DATE.dino];
  assert.equal(1000 / 4500 * 1440, 5 * 60 + 20); assert.equal(100 / 4500 * 1440, 32);
  const w = H.mount();
  M.DAYS.forEach((c, i) => {
    assert.equal(c.ago, dates[i]); const t = (4500 - c.ago) / 4500 * 1440;
    c.options.forEach((o, k) => assert.equal(Math.abs(min(o) - t) <= 5, k === c.answer, c.id + ' ' + o));
    const len = c.id === 'd1' ? t : c.ago / 4500 * 1440, [hh, mm] = c.why.vi.match(/(\d+) giờ (\d+) phút/).slice(1).map(Number); near(60 * hh + mm, len, 5, c.id);
    press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="mark"/); assert.ok(!w.says('vi').includes(c.why.vi));
    press(w, 'pick', c.answer); near(+w.svg().match(/class="mark" d="M([\d.]+),/)[1], 26 + 348 * t / 1440, 0.1); assert.doesNotMatch(w.svg(), /class="guess"/);
  });
});

test(ID + ': cliff answers worked out again from the layers', () => {
  const w = H.mount(); press(w, 'mode', 1);
  M.ROCKS.forEach((c, i) => {
    const order = c.turned ? c.layers.slice().reverse() : c.layers, seen = order.flatMap((l, d) => (typeof l === 'number' ? [] : l.map((n) => [n, d]))), ash = order.flatMap((l, d) => (typeof l === 'number' ? [[l, d]] : []));
    const right = c.options[c.answer].vi, deepest = Math.max(...seen.map((s) => s[1])), NAME = { shell: 'Con ốc', fish: 'Con cá', leaf: 'Chiếc lá' };
    if (ash.length) {
      const d = seen[0][1], min = ash.filter((a) => a[1] < d).map((a) => a[0])[0], max = ash.filter((a) => a[1] > d).map((a) => a[0])[0];
      assert.equal(right, min && max ? `Từ ${min} đến ${max} triệu năm` : min ? `Hơn ${min} triệu năm` : `Dưới ${max} triệu năm`);
    } else if (seen.length === 2 && seen[0][1] === seen[1][1]) assert.equal(right, 'Gần như cùng thời');
    else assert.equal(right, NAME[seen.find((s) => s[1] === deepest)[0]]);
    assert.equal(/lật úp/.test(c.ask.vi), !!c.turned); assert.equal(/chưa bị xáo trộn/.test(c.ask.vi), !c.turned);
    press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="(hot|young)"/); assert.ok(!w.says('vi').includes(c.why.vi)); assert.equal((w.svg().match(/class="layer"/g) || []).length, 4);
    press(w, 'pick', c.answer); assert.match(w.svg(), new RegExp('data-to="' + (c.turned ? 'down' : 'up') + '"')); assert.match(w.svg(), /class="hot"/);
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(M.GAMES[i].name.vi) && t.text.en.includes(M.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g); for (let c = 0; c < 6; c++) press(w, 'case', c);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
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
  H.checkSeenBefore(lesson, states(), 'b9lh-p5');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v)), early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['pyrite', 'cá vây tay', 'ma mút', 'thỏ', '94', 'bảo tàng', 'coelacanth'].forEach((x) => assert.ok(!early.includes(x), x));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < M.NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
