'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-bike-gears';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8ge-c1': 2, 'p8ge-c2': 0, 'p8ge-p2': 3, 'p8ge-p3': 1, 'p8ge-p5': 2, 'p8ge-p6': 0, 'p8ge-a1': 3, 'p8ge-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8ge-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8ge-' + k].type + '/' + Q['p8ge-' + k].kind), ['numeric/compute', 'mcq/find-error', 'mcq/what-if', 'numeric/real-world', 'mcq/connect', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1); assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5); assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-bike-gears'[^\n]*'(p8ge-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, regional names, no formula of work, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/Không đưa tay lại gần xích/, /dừng hẳn/, /nhờ người lớn/, /nhét gọn ống quần/, /dây giày/, /thử cả hai phanh/, /mũ bảo hiểm/].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /xe đứng yên, nhờ người lớn/); assert.match(S.apply.mission.vi, /đừng chạm vào xích/); assert.match(lesson.summary.vi, /mở rộng/); assert.match(lesson.summary.en, /extension/);
  assert.match(S.why.blocks.map((b) => b.text && b.text.vi).join(' '), /còn gọi là dĩa.*còn gọi là sên/); assert.match(S.why.blocks.map((b) => b.text && b.text.vi).join(' '), /bỏ qua ma sát/);
  assert.match(S.explore.intro.vi, /giả sử, bỏ qua ma sát/); assert.match(S.apply.intro.vi, /giả sử/); assert.match(Q['p8ge-p4'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|\bA = F|F · s|công suất|công của lực|\bjun\b|joule/);
  /* the title asks about the hill: the summary shown beside it must not answer */
  assert.doesNotMatch(lesson.summary.vi, /líp to|líp nhỏ|đĩa to|đĩa nhỏ|nhẹ/); assert.doesNotMatch(S.hook.scenario.vi + S.hook.prompt.vi, /líp to|líp nhỏ/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['utexas.edu', 'libretexts.org', 'wvu.edu', 'exploratorium.edu', 'cyclinguk.org', 'trekbikes.com', 'giant.vn', 'giant-bicycles.com', 'britishcycling.org.uk', 'medlineplus.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
const teeth = (s) => nums(s, /(\d+) răng/g);
test(ID + ': p1 and p4, answers and slips recomputed from the prompts', () => {
  const a = Q['p8ge-p1'], [front, rear] = teeth(a.prompt.vi), [roll, way] = nums(a.prompt.vi, /(\d+) m(?!\w)/g); assert.deepEqual([front, rear, roll, way], [36, 18, 2, 60]);
  assert.equal(way / (roll * front / rear), a.answer); assert.deepEqual(a.commonErrors.map((e) => e.value), [way / roll, way / (roll * rear / front), way * roll]);
  const b = Q['p8ge-p4'], old = teeth(b.prompt.vi)[0], [f1, f2] = nums(b.prompt.vi, /(\d+) N(?!\w)/g); assert.deepEqual([old, f1, f2], [18, 300, 200]);
  assert.equal(old * f1 / f2, b.answer); assert.deepEqual(b.commonErrors.map((e) => e.value), [old * f2 / f1, old * 2]);
});
test(ID + ': c1, p3, a1, a2: only the right option fits the numbers', () => {
  const [front, r1, r2] = teeth(Q['p8ge-c1'].prompt.vi); assert.equal(r2 / r1, 2); assert.deepEqual([front / r1, front / r2], [3, 1.5]); assert.match(H.right(Q['p8ge-c1'], 'vi'), /đúng như cũ/);
  const [f1, b1, f2, b2] = teeth(Q['p8ge-p3'].prompt.vi); assert.equal(f1 / b1, f2 / b2); assert.match(H.right(Q['p8ge-p3'], 'vi'), /y như/);
  const [an, binh] = nums(Q['p8ge-a1'].prompt.vi, /quay (\d+) vòng/g); assert.equal(an / binh, 2);
  const [most, least] = [1, 2.5], bikes = Q['p8ge-a2'].options.map((o) => nums(o.text.vi, /(\d+)/g)); assert.match(Q['p8ge-a2'].prompt.vi, /không quá 1 vòng.*ít nhất 2,5 vòng/);
  assert.deepEqual(bikes.map(([f, small, large]) => f / large <= most && f / small >= least), [false, true, false, false]);
  assert.ok(bikes.every(([f, small, large]) => f / large <= most || f / small >= least), 'each wrong bike fails just one need');
});

/** Teeth read from the drawn discs, left to right in the order drawn (sprocket first in a pair) */
const discs = (svg) => Array.from(svg.matchAll(/class="gear" data-teeth="(\d+)" cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g), (m) => ({ n: +m[1], x: +m[2], y: +m[3], r: +m[4] }));
test(ID + ': pictures: radius in proportion to teeth, one dash per tooth, numbers of the prompt, no result', () => {
  H.allSvgs(lesson).forEach(([where, svg]) => {
    const d = discs(svg).filter((x) => x.n), rate = d.map((x) => x.r / x.n);   // discs shown together share one scale
    d.forEach((x, i) => assert.ok(rate.some((k, j) => j !== i && Math.abs(k - rate[i]) < 0.012), where + ' ' + x.n));
    Array.from(svg.matchAll(/data-teeth="(\d+)"[^>]*\/><circle[^>]*r="([\d.]+)"[^>]*stroke-dasharray="([\d.]+) /g)).forEach((m) => { if (+m[1]) assert.ok(Math.abs(2 * Math.PI * m[2] / (2 * m[3]) - m[1]) < 0.35, where + ' ' + m[1]); });
  });
  const fig = (k) => discs(Q['p8ge-' + k].figure.svg).map((d) => d.n), say = (k) => H.svgWords(Q['p8ge-' + k].figure.svg, 'vi');
  assert.deepEqual(fig('c1'), [12, 36, 24, 36]); assert.deepEqual(fig('p1'), [18, 36]); assert.deepEqual(fig('p3'), [24, 48, 12, 24]); assert.deepEqual(fig('p4'), [18, 42, 42]);
  assert.doesNotMatch(say('p1'), /\b(15|30|4)\b/); assert.doesNotMatch(say('p4'), /27/); assert.equal(say('p2'), ''); assert.equal(say('p5'), ''); assert.equal(say('p6'), ''); assert.equal(say('c2'), ''); assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* learning part: 4 and 2 wheel turns for 40 : 10 and 40 : 20; easy gear 6 turns and half the arrow of the hard gear with 3 turns */
  const n = (svg) => (svg.match(/class="turn"/g) || []).length;
  assert.deepEqual(discs(chain[3].svg).map((d) => d.n), [10, 40, 20, 40]); assert.equal(n(chain[3].svg), 40 / 10 + 40 / 20); assert.equal(n(chain[4].svg), 40 / 10); assert.equal(n(chain[6].svg), 9);
  const push = Array.from(chain[6].svg.matchAll(/d="M136,(\d+) L(\d+),\1 M/g), (m) => m[2] - 136); assert.equal(push[1] / push[0], 6 / 3);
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 24);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8ge-t1', 'p8ge-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the teeth drawn in each case', () => {
  const M = plainCopy(model()), w = H.mount();
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); const d = discs(w.svg()).map((x) => x.n); assert.equal(new Set(c.keys).size, 3);
    if (!gi) {
      assert.deepEqual(d, [c.rear, c.front]); assert.deepEqual(nums(c.ask.vi, /(\d+)/g), [c.front, c.rear, c.pedal]); assert.deepEqual(nums(c.ask.en, /(\d+)/g), [c.front, c.rear, c.pedal]);
      assert.equal(c.keys[c.answer], c.pedal * c.front / c.rear, c.id);
      press(w, 'pick', c.answer); assert.equal((w.svg().match(/class="turn"/g) || []).length, c.keys[c.answer], c.id); return;
    }
    const ratio = [0, 1, 2].map((k) => d[2 * k + 1] / d[2 * k]); assert.deepEqual(c.gears.flatMap(([f, r]) => [r, f]), d);
    assert.equal(ratio.indexOf(Math.min(...ratio)), c.answer, c.id); assert.ok(ratio.every((x, k) => k === c.answer || x - ratio[c.answer] > 0.3), c.id + ' clearly the easiest');
    press(w, 'pick', c.answer); const len = Array.from(w.svg().matchAll(/d="M318,(\d+) L([\d.]+),\1 M/g), (m) => m[2] - 318);
    assert.equal(len.length, 3); len.forEach((x, k) => assert.ok(Math.abs(x - M.SCALE * ratio[k]) < 0.06, 'arrows to scale ' + c.id));
  }); });
  /* traps: the easiest gear is not always the smallest chainring, nor the largest sprocket */
  const P = M.PUSHES, at = (c, i) => c.gears.map((g) => g[i]);
  assert.ok(P.some((c) => at(c, 0).indexOf(Math.min(...at(c, 0))) !== c.answer) && P.some((c) => at(c, 1).indexOf(Math.max(...at(c, 1))) !== c.answer));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="(found|best|turn)"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => { guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.match(w.svg(), /class="found"/); }); });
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
  H.checkSeenBefore(lesson, states(), 'p8ge-p6');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['ngược lại với', 'ghì', '15 vòng', '27', 'gió', 'sỏi', 'đèo', 'y như lúc trước', 'ngang nhau', 'đạp êm', 'dập nát', 'ngón tay', 'lật ngửa'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
