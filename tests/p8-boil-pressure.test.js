'use strict';
/* p8-boil-pressure: numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'p8-boil-pressure';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['p8-boil-pressure/boil-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'p8pb-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8pb-r' + n));
  assert.equal(lesson.videos.length, 3); assert.equal(lesson.videos[0].lang, 'vi');
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); assert.equal(v.verified, '2026-12-26'); });
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
});

/* ===== Physics: vapour pressure of water (kPa), engineeringtoolbox.com, opened 2026-12-26 ===== */
const VAPOUR = [[60, 19.95], [70, 31.2], [80, 47.41], [90, 70.18], [96, 87.77], [100, 101.42], [110, 143.38], [120, 198.67], [130, 270.28]];
/** boiling point at a pressure: straight line in ln(p) between two rows */
function boils(p) {
  const i = VAPOUR.findIndex((r, k) => k && r[1] >= p), a = VAPOUR[i - 1], b = VAPOUR[i];
  return a[0] + (b[0] - a[0]) * Math.log(p / a[1]) / Math.log(b[1] / a[1]);
}
const near = (x, y, tol, at) => assert.ok(Math.abs(x - y) <= (tol || 1e-6), (at || '') + ' ' + x + ' ' + y);
const dec = (s) => Number(s.replace(/ /g, '').replace(',', '.'));
const nums = (svg, re) => [...svg.matchAll(re)].map((m) => Number(m[1]));
const count = (svg, k) => (svg.match(new RegExp('class="' + k + '"', 'g')) || []).length;
const why = S.why.blocks.filter((b) => b.type === 'chain');

test('p2 recomputed: valve, outside air, table', () => {
  const p = Q['p8pb-p2'], F = dec(p.prompt.vi.match(/nặng ([\d,]+) N/)[1]), A = dec(p.prompt.vi.match(/lỗ ([\d,]+) m²/)[1]), air = Number(p.prompt.vi.match(/van (\d+) kPa/)[1]);
  near(A, 10 / 1e6); const valve = Math.round(F / A / 1000), total = valve + air; near(valve, 43); near(total, 143);
  const cells = H.svgWords(p.figure.svg, 'vi').match(/kPa.*/)[0].match(/\d+/g).map(Number), table = cells.reduce((o, v, i) => { if (i % 2) o[cells[i - 1]] = v; return o; }, {});
  Object.keys(table).forEach((k) => near(boils(Number(k)), table[k], 0.6, k));
  assert.equal(table[total], p.answer); assert.deepEqual(p.commonErrors.map((e) => e.value), [table[valve], table[air], total]);
});
test('p6 recomputed from the picture', () => {
  const p = Q['p8pb-p6'], big = nums(p.figure.svg, /class="big"[^>]* width="([\d.]+)"/g).map((w) => w / 4.6), small = nums(p.figure.svg, /class="small"[^>]* width="([\d.]+)"/g).map((w) => w / 4.6);
  const [gb, gs] = p.prompt.vi.match(/(\d+) g/g).map((x) => parseInt(x, 10)), use = big.map((b, i) => b * gb + small[i] * gs);
  assert.match(p.prompt.vi, /giả sử/); near(use[0], 100); near(use[1], 80); near(use[0] - use[1], p.answer);
  [(small[0] - small[1]) * gs, big[0] + small[0] - big[1] - small[1], (big[0] + small[0] - big[1] - small[1]) * gb].forEach((v, i) => near(p.commonErrors[i].value, v, 1e-6, 'error ' + i));
  assert.match(p.explain.vi, /70 phút.*280 g/); near((big[0] + small[0]) * gb, 280);
});
test('a1, p3, lid force and heights agree with the vapour table', () => {
  near(boils(101 + 104), 121, 0.5); assert.ok(boils(85 + 104) < 119); assert.match(Q['p8pb-a1'].explain.vi, /205 kPa.*189 kPa/);
  near(boils(20.3), 60, 0.5); near(20.3 / 101.3, 1 / 5, 0.01);
  const f = why[2].items[0].text; near(dec(f.vi.match(/80 000 Pa/)[0].replace(' Pa', '')) * dec(f.vi.match(/Nắp ([\d,]+) m²/)[1]), 3200); assert.match(f.vi, /3 200 N.*320 kg/);
  near(boils(84.5), 95, 0.5); near(boils(69), 89.5, 0.5);   // about 1 500 m and 3 147 m
});
test('p1: the pressure rises along the right order', () => {
  const at = [61.6, 87.7, 101.3, 200, 101.3 + 2000 * 10]; at.reduce((a, b) => { assert.ok(a < b); return b; });
  assert.deepEqual(Q['p8pb-p1'].items.map((i) => (i.text.vi.match(/4 000|1 200|2 000|áp suất/) || ['mở'])[0]), ['4 000', '1 200', 'mở', 'áp suất', '2 000']);
});
test('pictures: curve, heights, fill marks and the pins are right', () => {
  const g = why[0].items[2].svg, px = (p) => 60 + (p - 60) * 1.9, py = (t) => 238 - (t - 80) * 4;
  const marks = [...g.matchAll(/data-p="(\d+)" data-t="(\d+)" cx="([\d.]+)" cy="([\d.]+)"/g)].map((m) => m.slice(1).map(Number)); assert.equal(marks.length, 3);
  marks.forEach((m) => { near(m[2], px(m[0]), 0.06); near(m[3], py(m[1])); near(boils(m[0]), m[1], 0.6); });
  const curve = g.match(/class="curve" d="M([^"]+)"/)[1].split(' L').map((s) => s.split(',').map(Number)); curve.forEach((c) => near(boils((c[0] - 60) / 1.9 + 60), 80 + (238 - c[1]) / 4, 0.6)); curve.reduce((a, b) => { assert.ok(b[0] > a[0] && b[1] < a[1]); return b; });
  const m = why[1].items[0].svg; near((240 - nums(m, /class="sapa" cx="[\d.]+" cy="([\d.]+)"/g)[0]) / 186, 1500 / 3147, 0.002);
  const f = why[2].items[3].svg; near(nums(f, /class="two-thirds"[^>]* height="([\d.]+)"/g)[0], 60); near(nums(f, /class="half"[^>]* height="([\d.]+)"/g)[0], 45);
  assert.equal(count(why[2].items[4].svg, 'pin-up'), 1); assert.equal(count(why[2].items[4].svg, 'pin-down'), 1); assert.equal(count(Q['p8pb-p5'].figure.svg, 'pin-up'), 1);
});
test('safety', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /Chỉ người lớn.*Không bao giờ bẩy nắp hay bịt van/); assert.match(w[0].en, /Only adults.*Never force the lid or cover the valve/);
  assert.match(w[1].vi, /nước vòi mát 20 phút, gọi người lớn. Không đá, kem đánh răng, nước mắm.*115/); assert.match(w[1].en, /cool running water for 20 minutes.*No ice, toothpaste or fish sauce.*115/);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.match(S.apply.mission.vi, /chỉ nhìn và hỏi, không đun, không tự tháo.*nguội và để trống.*người lớn/); assert.match(S.explore.intro.vi, /không thử với nồi thật/);
  assert.match(Q['p8pb-c1'].explain.vi, /con không đun bình kín/);
});

/* ===== Widget ===== */
const OK = { boil: [0, 2, 2, 1, 1, 0], cook: [1, 0, 0, 2, 2, 1] }, GAMES = ['boil', 'cook'];
const LIST = { boil: model.PLACES, cook: model.COOKS }, TASKS = { boil: ['boil-four', 'boil-all'], cook: ['cook-four', 'cook-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the physics', () => {
  const act = { soup: 'small', rim: 'stop', start: 'wait', hiss: 'small', plug: 'stop', after: 'wait' };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.result, g === 'boil' ? model.level(boils(c.p)) : act[c.id], c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3);
    if (g === 'boil') { near(boils(c.p), c.t, 0.9, c.id); if (c.t !== 100) assert.match(c.why.vi + c.kind.vi, new RegExp(c.id === 'low' ? 'van vẫn reo' : c.t + '.°C')); }
  }));
  assert.equal(model.level(95), 'under', 'negative');
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:level|verdict)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.boil.concat(TASKS.cook));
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
test('widget: the picture follows the case; buttons are made once; negative: a file that never locks', () => {
  let w = open('boil'); const before = w.buttons();
  LIST.boil.forEach((c, i) => { play(w, 'boil', i, OK.boil[i]); assert.equal(count(w.svg(), 'flame'), c.fire); assert.deepEqual(nums(w.svg(), /class="level" data-t="(\d+)"/g), [c.t]); near((192 - nums(w.svg(), /class="level"[^>]* y="([\d.]+)"/g)[0]) / 3.5 + 80, c.t); near(131 - nums(w.svg(), /class="push" d="M[\d.]+,([\d.]+)/g)[0], c.p * 0.3, 0.06); });
  press(w, 'mode', 'cook'); LIST.cook.forEach((c, i) => { play(w, 'cook', i, OK.cook[i]); assert.ok(count(w.svg(), 'flame') >= c.fire); assert.equal(count(w.svg(), 'steam') > 0, !!c.steam, c.id); assert.match(w.svg(), new RegExp('data-k="' + c.result + '"')); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('boil', (s) => s.replace('lock[id] = true;', '')); OK.boil.forEach((_, i) => { press(w, 'boil-case', i); [0, 1, 2].forEach((p) => press(w, 'boil-pick', p)); }); assert.ok(w.calls.length);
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
  H.checkQuestions(lesson, { 'p8pb-c1': 1, 'p8pb-c2': 2, 'p8pb-p3': 0, 'p8pb-p4': 1, 'p8pb-p5': 2, 'p8pb-a1': 0, 'p8pb-a2': 1 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'p8pb-c2', null,
    /^(?:vi|en) (?:p8pb-p2 prints its own answer|p8pb-p4: data 2, 3 already in chain 4)$/);   // p2: 110 is one row of a table of five to look up; p4: the 2/3 line is the rule to apply
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/khoá ống|shuts the tube|khoai|potato|dứa|pineapple|hút bớt|pump|đáy biển|sea floor|khăn|cloth|trạm y tế|Hải Phòng|kim chỉ|0,43|143/i); assert.equal(hit && hit[0], null);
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
