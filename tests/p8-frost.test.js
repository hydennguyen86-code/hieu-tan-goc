'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-frost';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8fr-c1': 2, 'p8fr-c2': 0, 'p8fr-p2': 3, 'p8fr-p3': 1, 'p8fr-p4': 1, 'p8fr-p5': 3, 'p8fr-a1': 0, 'p8fr-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8fr-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p6', 'a3'].map((k) => Q['p8fr-' + k].type + '/' + Q['p8fr-' + k].kind), ['numeric/compute', 'mcq/find-error', 'mcq/what-if', 'mcq/connect', 'numeric/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1); assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5); assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-frost'[^\n]*'(p8fr-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, sources and careful wording', () => {
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /không đốt lửa, đốt than.*CO/);
  assert.match(S.why.blocks.find((b) => b.kind === 'myth').text.vi, /mặn\? Không/);
  assert.match(Q['p8fr-a1'].explain.vi, /người lớn rút điện.*đừng lấy dao/); assert.match(Q['p8fr-a2'].explain.vi, /FAO.*không có ích/);
  assert.match(S.summary.links[0].note.vi, /mở rộng từ bài Sự truyền nhiệt/); assert.match(S.explore.intro.vi, /giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|điểm sương|nhiệt ẩn|ngưng hoa|thăng hoa/); assert.doesNotMatch(S.apply.mission.vi, /bếp|lửa|ổ điện/); assert.match(S.apply.mission.vi, /Cùng người lớn/);
  ['title', 'summary'].forEach((k) => { if (lesson[k]) assert.doesNotMatch(lesson[k].vi, /băng|hơi nước|bức xạ|trùm|chỗ trũng/); });
  assert.doesNotMatch(S.hook.scenario.vi + S.hook.figure.alt.vi, /băng|sương muối/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['fao.org', 'metoffice.gov.uk', 'weather.gov', 'ifas.ufl.edu', 'khuyennongvn.gov.vn', 'baolaocai.vn', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p1, net loss of each night; the made-up numbers sit in the range of the FAO book', () => {
  const n = Q['p8fr-p1'], [out, clear, cloud] = nums(n.prompt.vi, /(\d+) J/g); assert.deepEqual([out, clear, cloud], [310, 230, 300]);
  assert.equal((out - clear) / (out - cloud), n.answer); assert.deepEqual(n.commonErrors.map((e) => e.value), [cloud - clear, out - clear, out - cloud]);
  assert.ok(out - clear >= 73 && out - clear <= 95 && out - cloud === 10); assert.ok(Math.abs(5.67e-8 * 273 ** 4 - out) < 10, 'a surface near 0 °C');
  assert.match(n.explain.vi, /310 − 230 = 80 J.*310 − 300 = 10 J.*80 : 10 = 8 lần/);
});
test(ID + ': p6, the gap of the nights like tonight, read from the table', () => {
  const n = Q['p8fr-p6'], t = nums(H.svgWords(n.figure.svg, 'vi').replace(/\u00a0/g, ' '), /(\d+) °C/g); assert.deepEqual(t, [9, 4, 7, 6, 6, 1]);
  const gap = [0, 2, 4].map((i) => t[i] - t[i + 1]); assert.deepEqual(gap, [5, 1, 5]); assert.equal(gap[0], gap[2]); assert.equal(gap[0], n.answer);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [0, gap[1]]); assert.match(H.svgWords(n.figure.svg, 'vi'), /quang, lặng gió.*nhiều mây.*quang, lặng gió/); assert.ok(gap[0] <= 5.6, 'NWS: up to 10 °F');
});
test(ID + ': p3, the graph starts below zero and the three lines go down, a little up, far up', () => {
  const svg = Q['p8fr-p3'].figure.svg, Y = (y) => 10 - (y - 40) / 10, ways = Array.from(svg.matchAll(/class="way" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/g), (m) => m.slice(1).map(Number));
  assert.equal(ways.length, 3); const from = ways.map((w) => Y(w[1])), to = ways.map((w) => Y(w[3]));
  assert.deepEqual(from, [-1, -1, -1]); assert.ok(to[0] < -1 && to[1] > -1 && to[1] <= 3 && to[2] === 10); assert.match(svg, /class="night" d="M78,40 /);
});
test(ID + ': p4, the beds stand above, just above and below the wall; no hint in the picture', () => {
  const svg = Q['p8fr-p4'].figure.svg; assert.match(H.svgWords(svg, 'vi'), /1.*2.*3/); assert.doesNotMatch(svg, /marker|<polygon|#ffffff" stroke-width="5"/);
  const xs = Array.from(svg.matchAll(/translate\((\d+) (\d+)\)/g), (m) => [+m[1], +m[2]]), wall = 239; assert.equal(xs.length, 3); assert.ok(xs[0][0] < xs[1][0] && xs[1][0] < wall && xs[2][0] > wall); assert.ok(wall - xs[1][0] < 60 && xs[0][1] < xs[1][1] && xs[1][1] < xs[2][1]);
});
test(ID + ': the learning pictures agree with the text', () => {
  const layer = chain.find((c) => c.text.vi.includes('dù nhiệt kế')); const n = H.svgWords(layer.svg, 'vi').replace(/\u00a0/g, ' '); assert.match(n, /3 °C/); assert.match(n, /−2 °C/);
  const col = Array.from(layer.svg.matchAll(/class="column"[^>]*height="([\d.]+)"/g), (m) => +m[1]); assert.ok(col[0] > col[1], 'the lower reading has the shorter column');
  const dew = chain.find((c) => c.text.vi.includes('sương thường thấy')), ice = chain.find((c) => c.text.vi.includes('**sương muối**')); assert.ok(dew.svg.includes('class="drop"') && !dew.svg.includes('class="ice"')); assert.ok(ice.svg.includes('class="ice"') && !ice.svg.includes('class="drop"'));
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8fr-t1', 'p8fr-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the data of each case, and the data follow the physics', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  const warm = (o) => !!(o.cloud || o.wind || o.tree || o.high);   // moonlight and a tiny LED do not count
  M.PAIRS.forEach((c) => {
    const [a, b] = c.temp, want = a === b ? 'same' : a < b ? 'A' : 'B'; assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.PICK[want]);
    assert.equal(want, warm(c.a) === warm(c.b) ? 'same' : warm(c.a) ? 'B' : 'A', c.id); if (want !== 'same') assert.ok(Math.abs(a - b) >= 3);
  });
  M.MORNS.forEach((c) => {
    const want = !c.damp || c.own >= c.air ? 'none' : c.own < 0 ? 'ice' : 'drop'; assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.SEE[want]);
    const said = c.ask.vi.replace(/\u00a0/g, ' ').replace(/−/g, '-'); assert.ok(said.includes(c.own + ' °C'), said); assert.equal(/rất khô/.test(said), !c.damp);
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="(found|ice|drop)"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(w.svg().match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    const said = H.svgWords(w.svg(), 'vi').replace(/\u00a0/g, ' ').replace(/−/g, '-');
    if (!gi) c.temp.forEach((n) => assert.ok(said.includes(n + ' °C'), said)); else assert.equal((w.svg().match(/class="(ice|drop)"/g) || []).length, c.cause === 'none' ? 0 : 5);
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
  H.checkSeenBefore(lesson, states(), 'p8fr-p2', undefined, /p8fr-p6: data 0, 2 already/);   // 0 °C = freezing point, 2 m = height of the station: named facts, not the answer
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['kính trước', 'kính cửa', 'bức tường', 'buộc túm', 'tận đất', 'sát đất', 'rơm', 'khói', 'ngăn đá', 'đậy kín', 'mưa phùn', 'chậu ớt', 'ngang tầm lá', '310', 'mây kéo tới', 'mây dày kéo'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
