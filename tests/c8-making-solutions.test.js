'use strict';
/* c8-making-solutions: every amount worked out again, pictures measured, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-making-solutions';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const copy = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const PLACES = { 'c8mk-c1': 1, 'c8mk-c2': 0, 'c8mk-p3': 2, 'c8mk-p5': 0, 'c8mk-p6': 1, 'c8mk-a1': 2, 'c8mk-a2': 1 };
const rects = (svg, cls) => [...svg.matchAll(new RegExp('<rect class="' + cls + '"[^>]*>', 'g'))].map((m) => ({ x: H.num(m[0], 'x', 0), y: H.num(m[0], 'y', 0), w: H.num(m[0], 'width', 0), h: H.num(m[0], 'height', 0) }));
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

test('schema, version, ids, kinds, places, balance, limits', () => {
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['c8mk-c1', 'c8mk-c2', 'c8mk-p1', 'c8mk-p2', 'c8mk-p3', 'c8mk-p4', 'c8mk-p5', 'c8mk-p6', 'c8mk-a1', 'c8mk-a2', 'c8mk-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(Q['c8mk-p2'].type, 'order'); assert.equal(Q['c8mk-a3'].type, 'open'); assert.equal(Q['c8mk-p5'].kind, 'find-error'); assert.equal(Q['c8mk-p6'].kind, 'what-if');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8mk-r' + n));
});

test('hook: 100 g sugar + 100 g water, density of a 50 % solution', () => {
  const v = 200 / 1.2295; near(v, 163, 0.5);
  assert.equal(S.hook.answer, 1); assert.match(S.hook.options[1].text.vi, /160 mL/); assert.match(S.hook.reveal.vi, /163 mL/);
  assert.doesNotMatch(H.svgWords(S.hook.figure.svg, 'vi'), /16\d/);
  /* both cylinders on one scale */
  const [a, b] = rects(S.why.blocks.find((x) => x.id === 'c8mk-volume').svg, 'liquid'); near(b.h / a.h, 1.63, 0.005); near(a.y + a.h, b.y + b.h, 0.1);
});

test('answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    let n = H.numbersIn(Q['c8mk-p1'].prompt[l]); assert.deepEqual(n, [24, 3]); assert.equal(n[0] / n[1] * 100 - n[0], Q['c8mk-p1'].answer);
    n = H.numbersIn(Q['c8mk-p2'].prompt[l]); assert.deepEqual(n, [150, 6]); assert.ok(Q['c8mk-p2'].items[1].text[l].includes(n[0] * n[1] / 100 + ' g')); assert.ok(Q['c8mk-p2'].items[2].text[l].includes(n[0] + ' g'));
    n = H.numbersIn(Q['c8mk-p4'].prompt[l]); assert.deepEqual(n, [160, 5, 20]); const x = Q['c8mk-p4'].answer; near((n[0] * n[1] / 100 + x) / (n[0] + x), n[2] / 100, 1e-12);
    n = H.numbersIn(Q['c8mk-a1'].prompt[l]); assert.deepEqual(n, [2, 0.4, 250, 10, 58.5]); const m = n[0] * n[2] / 1000 * n[1] * n[4]; near(m, 11.7, 1e-9); assert.ok(m > n[3] && m / 2 < n[3], 'one bottle can still be made');
    assert.deepEqual(H.numbersIn(H.right(Q['c8mk-a1'], l)), [11.7]);
    assert.deepEqual(Q['c8mk-c2'].options.map((o) => H.numbersIn(o.text[l])[0]), [20 * 5, 20 + 20 * 5, 20 * 4]);
  });
  Q['c8mk-p4'].commonErrors.concat(Q['c8mk-p1'].commonErrors).forEach((c) => assert.ok(![30, 776].includes(c.value)));
  /* p5: two cups of 100 g at 10 % stay 10 %, and so do four */
  [2, 4].forEach((k) => assert.equal(k * 10 / (k * 100), 0.1));
  /* a2: caps left per 5 L after each proposal; only one gives the label rate */
  const caps = [[4 * 5 / 10, 5], [4 * 5 / 10, 10], [4 * 8 / 10, 10]].map(([c, L]) => c / L * 5); assert.deepEqual(caps.map((c) => c === 1), [false, true, false]);
});

test('taught numbers and formulas', () => {
  assert.equal(300 * 4 / 100, 12); assert.match(chain[0].text.vi, /12 g muối.*288 g/);
  const p = rects(chain[0].svg, 'part'); near(p[0].w / (p[0].w + p[1].w), 0.04, 0.002);
  near(0.5 * 0.1 * 60, 3, 1e-9); assert.match(H.svgWords(chain[1].svg, 'vi'), /100 mL.*0,5 M.*0,05 mol.*3 g.*M = 60/);
  const d = chain[7].svg, [a, b] = rects(d, 'liquid'); near(b.h / a.h, 3, 0.01); near(0.6 * 50, 0.2 * 150, 1e-9); assert.equal(count(d, 'solute'), 24);
  assert.equal(count(chain[8].svg, 'solute'), 28); assert.equal(count(chain[9].svg, 'solute'), 6 + 14);
  assert.equal(count(Q['c8mk-p5'].figure.svg, 'solute'), 16); assert.equal(count(Q['c8mk-a2'].figure.svg, 'cap'), 4);
});

test('p3: the line of sight crosses the wall on the mark and ends at a lower surface', () => {
  const svg = Q['c8mk-p3'].figure.svg, s = svg.match(/class="sight" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/).slice(1).map(Number), m = svg.match(/class="mark" d="M[\d.]+,([\d.]+) H([\d.]+)"/).slice(1).map(Number);
  near(s[1] + (s[3] - s[1]) * (m[1] - s[0]) / (s[2] - s[0]), m[0], 0.2); assert.ok(s[3] > m[0] + 15, 'water below the mark');
  /* the surface is a curve whose lowest point is where the eye looks: Q 122, 146, 122 at the middle */
  near((122 + 2 * 146 + 122) / 4, s[3], 0.1); near((86 + 2 * 114 + 86) / 4, 100, 0.1);
});

test('safety', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /Chỉ thầy cô.*acid.*Không nếm.*đường hoặc muối ăn/); assert.match(w[1].vi, /Người lớn.*đúng như gói ghi.*Không bao giờ tự chế/);
  assert.doesNotMatch(S.apply.mission.vi, /acid|lửa|đun|nếm|uống/);
  const all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)); assert.doesNotMatch(all, /súc miệng|rửa mũi|gargle|thìa muối/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 3600); ['benhviennhitrunguong', 'edu.rsc.org', 'msf.org', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); });
});

/* ===== Widget ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, c, p) => { press(w, 'case-' + g, c); press(w, 'pick-' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], TASKS = ['c8mk-t1', 'c8mk-t2'], M = H.mount().model;

test('widget: plans and slips worked out again', () => {
  M.PLANS.forEach((c, i) => {
    assert.equal(c.order.indexOf('ok'), OK[0][i], c.id);
    const t = c.order.map((k) => M.planText(c, k)), n = H.numbersIn(t[OK[0][i]].vi);
    if (c.type === 'pct') { near(n[0] / (n[0] + n[1]), c.pct / 100, 1e-9, c.id); assert.equal(n[0] + n[1], c.total); }
    else { near(n[0], c.cm * c.ml / 1000 * c.M, 1e-9, c.id); assert.equal(n[1], c.ml); assert.match(t[OK[0][i]].vi, /tới vạch/); }
    ['vi', 'en'].forEach((l) => assert.equal(new Set(t.map((x) => x[l])).size, 3, c.id));
    assert.ok(c.order.length === 3);
  });
  /* molar masses */
  const A = { H: 1, C: 12, N: 14, O: 16, K: 39 };
  assert.deepEqual([6 * A.C + 12 * A.H + 6 * A.O, A.K + A.N + 3 * A.O, A.C + A.O + 2 * (A.N + 2 * A.H)], [180, 101, 60]);
  assert.deepEqual(copy(M.PLANS.filter((c) => c.M).map((c) => c.M)), [180, 101, 60]);
  const want = { over: 'weak', evap: 'strong', half: 'same', spill: 'weak', lid: 'same', scale: 'strong' };
  M.BATCH.forEach((c, i) => { assert.equal(M.kindOf(c), want[c.id]); assert.equal(c.order.indexOf(want[c.id]), OK[1][i], c.id); assert.equal(new Set(c.order).size, 3); });
});

test('widget: nothing done and no result before the guess; the picture follows the case', () => {
  [0, 1].forEach((g) => {
    const w = open(g), list = g ? M.BATCH : M.PLANS;
    list.forEach((c, i) => { press(w, 'case-' + g, i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(part|pile)"/); assert.ok(!w.role('msg-' + g).text('vi').includes('Đúng.')); });
    assert.deepEqual(w.calls, []);
    list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.doesNotMatch(s, />\?</);
      if (g) { assert.equal(count(s, 'solute'), 12 + c.n); const [a, b] = rects(s, 'fill'); near(b.h / a.h, c.v / 100, 0.01); }
      else if (c.type === 'pct') { const [a, b] = rects(s, 'part'); near(a.w / (a.w + b.w), c.pct / 100, 0.002); }
      else assert.equal(count(s, 'pile'), 1);
    });
  });
});

test('widget: doing what the task texts say completes them, a repeated case does not count', () => {
  [0, 1].forEach((g) => {
    assert.match(S.explore.tasks[g].text.vi, /ngay lần đầu ở 4/); assert.ok(S.explore.tasks[g].text.vi.startsWith(M.GAMES[g].name.vi)); assert.ok(S.explore.tasks[g].text.en.startsWith(M.GAMES[g].name.en));
    const w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, []);
    play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, w = open(g);
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, 'pick-' + g, ok[0]); assert.match(w.says('vi'), /để sau/);
    assert.equal(find(w, 'case-' + g, 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, 'case-' + g, 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); play(w, g, 3, ok[3]); assert.equal(find(w, 'case-' + g, 1).getAttribute('data-mark'), 'ok', 'right ones stay right');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    [0, 1, 2, 3].forEach((i) => play(x, g, i, ok[i])); assert.deepEqual(x.calls, [TASKS[g]]);
  });
});

test('widget: blind pressing and simple rhythms finish nothing', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  [0, 1].forEach((g) => {
    assert.ok(most(OK[g], 3) < M.NEED);
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, []); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, 'case-' + g, i); all.forEach((p) => press(w, 'pick-' + g, p)); }); assert.deepEqual(w.calls, []); });
  });
  ['weak', 'same', 'strong'].forEach((k) => { const w = open(1); M.BATCH.forEach((c, i) => play(w, 1, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); });
  const x = open(0, (s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(x, 'case-0', i); [0, 1, 2].forEach((p) => press(x, 'pick-0', p)); }); assert.ok(x.calls.length, 'negative: a file that never locks');
});

test('widget: buttons are made once', () => { const w = H.mount(), before = w.buttons(); play(w, 0, 0, 1); press(w, 'mode', 1); play(w, 1, 1, 1); w.buttons().forEach((b, i) => assert.equal(b, before[i])); });

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'case-' + g, i); snap(); press(w, 'pick-' + g, p); snap();
  }));
  return out;
}
test('rule 91: every figure and widget picture', () => {
  H.rule91Negatives(); const bad = [];
  H.allSvgs(S).concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual([...new Set(bad)], []);
});

/* ===== Words ===== */
test('nothing seen before its question; feedback never states the right option', () => {
  H.checkSeenBefore(lesson, states(), 'c8mk-c1');
  Object.values(Q).filter((q) => q.options).forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, q.id + ' ' + l); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = early.match(/ẩm|damp|nắp phân|lettuce|11,7|58,5|776|nhìn từ trên|looking down|10% \+/i); assert.equal(hit && hit[0], null);
});
test('both languages everywhere, no school-book names or codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
