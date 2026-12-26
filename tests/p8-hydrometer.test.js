'use strict';
/* p8-hydrometer: numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'p8-hydrometer';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['p8-hydrometer/float-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'p8hy-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8hy-r' + n));
  assert.equal(lesson.videos.length, 3); assert.equal(lesson.videos[0].lang, 'vi');
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); assert.equal(v.verified, '2026-12-26'); });
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
});

/* ===== Physics ===== */
const why = S.why.blocks.filter((b) => b.type === 'chain'), nums = (svg, re) => [...svg.matchAll(re)].map((m) => Number(m[1])), near = (x, y, m) => assert.ok(Math.abs(x - y) < 1e-6, (m || '') + ' ' + x + ' ' + y);
const val = (s) => Number(s.replace(/ (?=\d{3})/g, '').replace(',', '.'));
test('worked examples recomputed: F_A = d · V, sunk length, thin stem', () => {
  const t = why[0].items.slice(1).map((i) => i.text.vi), P = 0.2;
  [[t[0], 10000, 20], [t[1], 12500, 16]].forEach((r) => {
    assert.equal(val(r[0].match(/d = ([\d ]+) N/)[1]), r[1]); const V = P / r[1];
    near(val(r[0].match(/= (0,0\d+) m³/)[1]), V); near(val(r[0].match(/= (\d+) cm³/)[1]), V * 1e6); near(r[2], V * 1e6);
  });
  const m = why[1].items[0].text.vi.match(/chìm (\d+) cm trong nước, (\d+) cm.*= ([\d ]+) kg/); assert.equal(1000 * m[1] / m[2], val(m[3])); assert.equal(val(m[3]) * 10, 12500, 'the same syrup as before');
  assert.match(why[1].items[3].text.vi, /1 cm³: thân 1 cm² lên 1 cm, thân 0,25 cm² lên tới 4 cm/); assert.equal(1 / 0.25, 4);
});
test('p1 recomputed from the prompt, with its usual mistakes', () => {
  const p = Q['p8hy-p1'], a = val(p.prompt.vi.match(/chìm (\d+) cm/)[1]), b = val(p.prompt.vi.match(/chỉ chìm ([\d,]+) cm/)[1]);
  assert.equal(1000 * a / b, p.answer); assert.deepEqual(p.commonErrors.map((e) => e.value), [Math.round(1000 * b / a), 1000 + 100 * (a - b)]);
  const d = nums(p.figure.svg, /class="size" d="M\d+,\d+ V(\d+)/g).map((y) => (y - 50) / 12); assert.deepEqual(d, [a, b]);
});
test('p2: the middle of two marks is less than the middle density', () => {
  const h = (D) => 1 / D, mid = 1 / ((h(1000) + h(1160)) / 2); assert.equal(Math.round(mid), 1074); assert.ok(mid < 1080 && h(1080) < (h(1000) + h(1160)) / 2);
  assert.match(Q['p8hy-p2'].explain.vi, /khoảng 1 074/); assert.equal((1000 + 1160) / 2, 1080);
});
test('p6: ten degrees explain the drop (UNESCO 1980 equation)', () => {
  const rho = (s, t) => 999.842594 + 6.793952e-2 * t - 9.09529e-3 * t ** 2 + 1.001685e-4 * t ** 3 - 1.120083e-6 * t ** 4 + 6.536332e-9 * t ** 5 + (0.824493 - 4.0899e-3 * t + 7.6438e-5 * t ** 2 - 8.2467e-7 * t ** 3 + 5.3875e-9 * t ** 4) * s + (-5.72466e-3 + 1.0227e-4 * t - 1.6546e-6 * t ** 2) * s ** 1.5 + 4.8314e-4 * s * s;
  assert.equal(Math.round(rho(28, 25)), 1018); assert.equal(Math.round(rho(28, 35)), 1015); assert.equal(Math.round(rho(4, 25) - rho(0, 25)), 3);
});
test('a1: only the right brine separates the two seeds', () => {
  const seeds = [...H.svgWords(Q['p8hy-a1'].figure.svg, 'vi').matchAll(/1 \d{3}/g)].map((m) => val(m[0])); assert.deepEqual(seeds, [1000, 1050, 1150]);
  assert.deepEqual(Q['p8hy-a1'].options.map((o) => val(o.text.vi) > seeds[1] && val(o.text.vi) < seeds[2]), [false, true, false]);
  const x = nums(Q['p8hy-a1'].figure.svg, /class="seed" cx="([\d.]+)"/g); near((x[1] - x[0]) / 1.6, 100);
});
test('pictures drawn from their numbers', () => {
  const up = why[0].items[0].svg; assert.equal(up.match(/class="up" d="M\d+,150 V66/g).length, 1); assert.equal(up.match(/class="down" d="M\d+,66 V150/g).length, 1);
  const g = nums(why[1].items[4].svg, /class="mark" d="M([\d.]+)/g).map((x) => 360 - x); near(g[0] * 1000, g[1] * 1500); near(g[1] * 1500, g[2] * 2000);
  const r = [...why[1].items[3].svg.matchAll(/class="rise"[^>]* width="(\d+)" height="(\d+)"/g)].map((m) => m[1] ** 2 * m[2]); assert.equal(r[0], r[1], 'the same volume comes out');
  const c = Q['p8hy-c2'].figure.svg, marks = [...c.matchAll(/data-d="(\d+)" d="M178,([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]), surf = Number(c.match(/class="surface"/) && c.match(/d="M62,([\d.]+)/)[1]);
  assert.equal(marks.length, 9); marks.slice(1).forEach((m, i) => assert.ok(m[1] > marks[i][1], 'numbers grow downwards')); assert.equal(marks.find((m) => m[1] === surf)[0], val(H.right(Q['p8hy-c2'], 'vi')));
  const two = Q['p8hy-p5'].figure.svg, stems = [...two.matchAll(/class="stem"[^>]* y="(\d+)"/g)].map((m) => m[1]); assert.equal(stems[0], stems[1], 'same reading');
  const sea = why[2].items[2].svg; near((Number(sea.match(/class="sea" d="M([\d.]+)/)[1]) - 36) / 11, 2.5); near((Number(sea.match(/class="crystal" x="([\d.]+)"/)[1]) - 36) / 11, 25);
  const pr = why[2].items[3].svg.match(/class="range" x="([\d.]+)"[^>]* width="([\d.]+)"/); near((pr[1] - 32) / 9.6, 15); near(pr[2] / 9.6, 10);
});
test('order question: stir, pour, twirl, wait, read', () => {
  assert.deepEqual(Q['p8hy-p4'].items.map((i) => [/^Khuấy/, /^Rót/, /xoay/, /^Chờ/, /^Đặt mắt/].findIndex((r) => r.test(i.text.vi))), [0, 1, 2, 3, 4]);
});
test('safety and facts with their year', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text; assert.match(w.vi, /đừng nếm.*trứng sống.*rửa tay/); assert.match(w.en, /Never taste.*Wash your hands/);
  assert.match(S.apply.mission.vi, /Không ai uống.*trứng sống.*rửa tay/); assert.match(S.explore.intro.vi, /giả sử/); ['a1', 'p6'].forEach((k) => assert.match(Q['p8hy-' + k].prompt.vi, /giả sử/));
  assert.match(S.why.blocks.find((b) => b.kind === 'real').text.vi, /2019–2020.*4 g\/L.*78 km.*Hàm Luông/); assert.match(why[2].items[3].text.vi, /2013.*15–25‰/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { water: [1, 1, 0, 0, 2, 2], error: [2, 0, 0, 1, 1, 2] }, GAMES = ['water', 'error'];
const LIST = { water: model.WATERS, error: model.ERRORS }, TASKS = { water: ['water-four', 'water-all'], error: ['error-four', 'error-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the physics', () => {
  const want = { sugar: 'up', sea: 'up', tub: 'same', pebble: 'same', oil: 'down', hot: 'down', bubbles: 'high', bottom: 'high', less: 'right', wait: 'right', leak: 'low', mud: 'low' };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.result, want[c.id], c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3);
    assert.equal(Math.sign(g === 'water' ? 80 - c.depth : c.read - 1020), { high: 1, up: 1, right: 0, same: 0, low: -1, down: -1 }[c.result], c.id);
  }));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(seen|after)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.water.concat(TASKS.error));
  GAMES.forEach((g) => {
    const list = LIST[g], a = list[0].result, b = list[1].result, two = list.map((_, i) => i).filter((i) => [a, b].includes(list[i].result)), last = list.findIndex((c) => ![a, b].includes(c.result));
    const w = open(g); assert.equal(two.length, 4);
    two.slice(0, 3).forEach((i) => play(w, g, i, OK[g][i])); play(w, g, two[0], OK[g][two[0]]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, two[3], OK[g][two[3]]); assert.deepEqual(done(w), [TASKS[g][0]]);
    play(w, g, last, OK[g][last]); assert.deepEqual(done(w), TASKS[g]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), TASKS[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('water'); const before = w.buttons(), at = (re) => Number(w.svg().match(re)[1]);
  OK.water.forEach((p, i) => { play(w, 'water', i, p); assert.equal(at(/class="before" data-depth="(\d+)"/), 80); assert.equal(at(/class="after" data-depth="(\d+)"/), model.WATERS[i].depth); });
  press(w, 'mode', 'error');
  OK.error.forEach((p, i) => { play(w, 'error', i, p); assert.ok(Math.abs((at(/class="seen" data-y="([\d.]+)"/) - at(/class="true" data-y="([\d.]+)"/)) / 3.6 - (model.ERRORS[i].read - 1020)) < 1e-9); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('water', (s) => s.replace('lock[id] = true;', '')); OK.water.forEach((_, i) => { press(w, 'water-case', i); [0, 1, 2].forEach((p) => press(w, 'water-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8hy-c1': 1, 'p8hy-c2': 2, 'p8hy-p2': 0, 'p8hy-p3': 2, 'p8hy-p5': 0, 'p8hy-p6': 1, 'p8hy-a1': 1, 'p8hy-a2': 0 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'p8hy-p2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/1 025|1,025|1 100|1,100|1 200|1,200|7,5 cm|lơ lửng|hover|hai lớp|dẫn điện|conduct|điểm giữa|hạt lửng|thóc|rice seed|ống hút của|máy bơm|\bpump/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, id + ' ' + l); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<!\p{L})[Ee]m(?!\p{L})/u, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
