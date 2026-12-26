'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-tipping';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8tp-c1': 0, 'p8tp-c2': 3, 'p8tp-p1': 1, 'p8tp-p3': 2, 'p8tp-p4': 0, 'p8tp-p5': 1, 'p8tp-p6': 2, 'p8tp-a1': 3, 'p8tp-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const near = (a, b, e) => Math.abs(a - b) <= (e || 0.06);

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8tp-' + k));
  assert.deepEqual(['p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8tp-' + k].type + '/' + Q['p8tp-' + k].kind), ['numeric/compute', 'mcq/find-error', 'mcq/connect', 'mcq/what-if', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 3, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-tipping'[^\n]*'(p8tp-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': furniture advice is there, sources are named, nothing dangerous to try at home', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /Đừng leo tủ, đừng đu.*một ngăn.*người lớn neo/); assert.match(warn.en, /Never climb.*one drawer at a time.*anchor/);
  assert.match(Q['p8tp-a3'].points[1].vi, /người lớn neo tủ và ti-vi vào tường/); assert.match(Q['p8tp-p3'].explain.vi, /phải được giữ từ trước/);
  assert.match(Q['p8tp-a2'].explain.vi, /việc của người lớn/); assert.match(Q['p8tp-c2'].explain.vi, /tay vẫn phải nắm chắc/);
  assert.match(S.apply.mission.vi, /chai nhựa/); assert.doesNotMatch(S.apply.mission.vi, /tủ|thang|ghế/);
  assert.doesNotMatch(words(lesson), /SGK|sin |cos |tan /);
  assert.equal(words(lesson).split('trọng tâm').length - 1, 1, 'the term of a higher grade appears once, in the word list');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['canada.ca', 'cpsc.gov', 'healthychildren.org', 'gov.uk', 'schoolphysics.co.uk', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
/** Every leaning thing in a picture: rim (edge), weight point, and whether the point is past the rim. */
function leans(svg) {
  const w = Array.from(svg.matchAll(/class="weight" cx="([\d.-]+)" cy="([\d.-]+)"/g), (m) => [+m[1], +m[2]]), r = Array.from(svg.matchAll(/class="rim" cx="([\d.-]+)" cy="([\d.-]+)"/g), (m) => [+m[1], +m[2]]);
  assert.equal(w.length, r.length); return w.map((p, i) => +(p[0] - r[i][0]).toFixed(1));
}
test(ID + ': the hook, box A comes back and box B falls at the drawn lean', () => {
  const M = model(), deg = Array.from(S.hook.figure.svg.matchAll(/rotate\(([\d.]+)\)/g), (m) => +m[1]); assert.equal(deg.length, 2); assert.equal(deg[0], deg[1]);
  const mid = Array.from(S.hook.figure.svg.matchAll(/y="(-\d+)" width="42" height="30"/g), (m) => -(+m[1] + 15)); assert.deepEqual(mid, [19, 111]);
  assert.deepEqual(mid.map((h) => M.fate(26, h, deg[0])), ['back', 'fall']); assert.equal(S.hook.answer, 2);
});
test(ID + ': c1, the weight point of P is past the lower wheel, that of Q is not, and Q is on the steeper slope', () => {
  const [p, z] = leans(Q['p8tp-c1'].figure.svg); assert.ok(p > 6 && z < -5, p + ' ' + z);
  const deg = Array.from(Q['p8tp-c1'].figure.svg.matchAll(/rotate\(([\d.]+)\)/g), (m) => +m[1]); assert.ok(deg[0] < deg[1]);
  assert.match(H.right(Q['p8tp-c1'], 'vi'), /Chỉ xe P/); assert.doesNotMatch(Q['p8tp-c1'].figure.svg, /stroke-dasharray/, 'the line down is for the pupil to draw');
});
test(ID + ': p2, the stack falls at the 7th book, worked out book by book; the slips are real slips', () => {
  const n = Q['p8tp-p2'], [wide, out] = Array.from(n.prompt.vi.matchAll(/(\d+) cm/g), (m) => +m[1]); assert.deepEqual([wide, out], [20, 3]);
  /** the first number of books for which some upper part has its middle past the edge of the book below it */
  const falls = (total) => { for (let k = 0; k < total - 1; k++) { let s = 0; for (let j = k + 1; j < total; j++) s += (j - k) * out; if (s / (total - 1 - k) > wide / 2) return true; } return false; };
  let t = 2; while (!falls(t)) t++; assert.equal(t, n.answer);
  const top = Math.floor(wide / 2 / out) + 2, clear = Math.floor(wide / out) + 2;   // top book's middle past the edge; top book wholly outside
  assert.deepEqual(n.commonErrors.map((e) => e.value), [top, n.answer - 1, clear]);
  assert.match(n.explain.vi, /lệch 9 cm.*lệch 10,5 cm/); assert.equal((3 + 15) / 2, 9); assert.equal((3 + 18) / 2, 10.5);
  const x = Array.from(n.figure.svg.matchAll(/class="book" x="(\d+)" y="\d+" width="(\d+)"/g), (m) => [+m[1], +m[2]]); assert.equal(x.length, 4);
  x.forEach((b, i) => { assert.equal(b[1] / 8, wide); if (i) assert.equal((b[0] - x[i - 1][0]) / 8, out); });
});
test(ID + ': p3, the lever arm of the weight gets shorter all the way to the edge', () => {
  const M = model(); let last = Infinity; for (let d = 0; d < M.limit(20, 60); d++) { const arm = -M.weightAt(20, 60, d).x, push = arm / (120 * Math.cos(d * Math.PI / 180) + 40 * Math.sin(d * Math.PI / 180)); assert.ok(push < last); last = push; }
});
test(ID + ': a1, only the open chest loses, from the numbers of the picture', () => {
  const a = Q['p8tp-a1'], [P, C] = Array.from(a.prompt.vi.matchAll(/(\d+) N/g), (m) => +m[1]), f = H.svgWords(a.figure.svg, 'vi'), g = Array.from(f.matchAll(/tủ (\d+) cm/g), (m) => m[1] / 100), c = Array.from(f.matchAll(/bé (\d+) cm/g), (m) => m[1] / 100);
  assert.deepEqual([P, C, g, c], [400, 120, [0.2, 0.08], [0.15, 0.4]]);
  assert.deepEqual([0, 1].map((i) => C * c[i] > P * g[i]), [false, true]); assert.match(H.right(a, 'vi'), /Chỉ lúc mở/);
  [[P, g], [C, c]].forEach(([w, d]) => d.forEach((x) => assert.ok(a.explain.en.includes(w + ' · ' + x + ' = ' + Math.round(w * x)), w + ' ' + x)));
  // drawn to scale: 1.6 units a centimetre from each edge O
  const rim = Array.from(a.figure.svg.matchAll(/class="rim" cx="(\d+)"/g), (m) => +m[1]), dot = Array.from(a.figure.svg.matchAll(/class="weight" cx="([\d.]+)"/g), (m) => +m[1]); rim.forEach((r, i) => assert.ok(near((r - dot[i]) / 1.6, g[i] * 100, 0.1)));
});
test(ID + ': a2, the highest place where the cupboard slides before it tips', () => {
  const a = Q['p8tp-a2'], [P, F] = Array.from(a.prompt.vi.matchAll(/(\d+) N/g), (m) => +m[1]), deep = +a.prompt.vi.match(/sâu (\d+) cm/)[1] / 100, hold = P * deep / 2; assert.deepEqual([P, F, hold], [600, 200, 150]);
  const h = a.options.map((o) => +o.text.en.match(/[\d.]+/)[0]), ok = h.filter((x) => F * x < hold); assert.equal(Math.max(...ok), 0.6); assert.equal(h[PLACES['p8tp-a2']], 0.6);
  assert.ok(h.some((x) => F * x > hold && F * x < P * deep), 'the slip "whole depth" has its own option'); assert.match(a.explain.vi, /150 N·m.*120 N·m.*180 N·m/);
});
test(ID + ': pictures of the learning part say what their lines say', () => {
  const all = chain.map((c) => c.svg);
  assert.deepEqual(leans(all[3]).map((x, i, v) => (i ? x > v[i - 1] : x < 0)), [true, true, true], 'the dot moves towards the edge'); assert.ok(leans(all[3])[2] < 0);
  assert.ok(leans(all[4])[0] < -5); assert.ok(leans(all[5])[0] > 5);
  [6, 7].forEach((i) => { leans(all[i]).forEach((x) => assert.ok(near(x, 0, 0.1), 'on the edge')); const d = Array.from(all[i].matchAll(/rotate\(([\d.]+)\)/g), (m) => +m[1]); assert.ok(d[1] > 1.5 * d[0]); });
  const s = leans(all[10]); assert.ok(s[0] < s[1] && s[1] < 0, 'the tall load is nearer the lower wheel');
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
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8tp-t1', 'p8tp-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the size of each thing', () => {
  const M = plainCopy(model()), tan = (w, h) => Math.atan(w / h) * 180 / Math.PI;
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.LETGO.forEach((c) => { const d = c.deg - tan(c.w, c.h), want = near(d, 0, 1e-6) ? 'edge' : d > 0 ? 'fall' : 'back'; assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.FATES[want]); if (want !== 'edge') assert.ok(Math.abs(d) > 7, c.id + ' is clear to the eye'); });
  M.CHANGE.forEach((c) => { const d = tan(...c.b) - tan(...c.a), want = near(d, 0, 1e-6) ? 'same' : d > 0 ? 'more' : 'less'; assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.CHANGES[want]); if (want !== 'same') assert.ok(Math.abs(d) > 6, c.id + ' ' + d); });
  ['fall', 'back', 'edge'].forEach((k) => assert.equal(M.LETGO.filter((c) => c.cause === k).length, 2)); ['more', 'less', 'same'].forEach((k) => assert.equal(M.CHANGE.filter((c) => c.cause === k).length, 2));
  // what the texts say: the bottle leans more than the block of case 1, the carton about as much
  assert.ok(M.LETGO[3].deg > M.LETGO[0].deg + 5); assert.ok(Math.abs(M.LETGO[1].deg - M.LETGO[0].deg) <= 2);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="found"|stroke-dasharray/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg(), x = leans(svg);
    assert.equal(svg.match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    if (!gi) assert.ok(c.cause === 'edge' ? near(x[0], 0, 0.1) : c.cause === 'fall' ? x[0] > 4 : x[0] < -4, c.id + ' ' + x[0]);
    else x.forEach((d) => assert.ok(near(d, 0, 0.1), 'both drawn at the last safe lean'));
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
  H.checkSeenBefore(lesson, states(), 'p8tp-p1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['xe buýt', 'phanh', 'đối trọng', 'chân chống', 'chằng', 'ngắn lại', 'ngắn dần', 'mũi bàn chân', '7', '0,6', '400', '600', 'một chân trước', 'mở ba ngăn'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
