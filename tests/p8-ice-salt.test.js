'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-ice-salt';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8is-c1': 2, 'p8is-c2': 0, 'p8is-p2': 2, 'p8is-p3': 3, 'p8is-p4': 0, 'p8is-p5': 1, 'p8is-a1': 1, 'p8is-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const said = (s) => s.replace(/\u00a0/g, ' ').replace(/−/g, '-');
const nums = (s, re) => Array.from(said(s).matchAll(re), (m) => Number(m[1].replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8is-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p6', 'a3'].map((k) => Q['p8is-' + k].type + '/' + Q['p8is-' + k].kind), ['order/explain', 'mcq/what-if', 'mcq/find-error', 'mcq/connect', 'numeric/real-world', 'open/explain']);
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
  const ids = Array.from(src.matchAll(/'p8-ice-salt'[^\n]*'(p8is-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, sources and careful wording', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text; assert.match(warn.vi, /Không áp đá trộn muối lên da.*bỏng lạnh.*đừng ăn/); assert.match(warn.en, /Never hold ice and salt on your skin.*Do not eat/);
  assert.match(S.why.blocks.find((b) => b.kind === 'myth').text.vi, /Không\. Đá vừa lấy khỏi ngăn đông/);
  assert.match(Q['p8is-a2'].explain.vi, /NHS.*không nóng, không xoa và không hơ lửa.*bệnh viện/); assert.match(Q['p8is-c2'].explain.vi, /FAO.*ngấm muối/);
  assert.match(S.apply.mission.vi, /Cùng người lớn.*Đeo găng.*xuống cống/); assert.doesNotMatch(S.apply.mission.vi, /bếp|lửa|ổ điện/);
  assert.match(S.summary.links[0].note.vi, /mở rộng từ bài Năng lượng nhiệt/); [S.explore.intro.vi, S.hook.scenario.vi, S.apply.intro.vi].forEach((t) => assert.match(t, /giả sử/i));
  assert.doesNotMatch(words(lesson), /SGK|nhiệt ẩn|nhiệt nóng chảy|điểm eutecti|entanpi/);
  ['title', 'summary'].forEach((k) => { if (lesson[k]) assert.doesNotMatch(lesson[k].vi, /tan nhanh|lấy nhiệt|dưới 0|găng|lạnh hơn/); });
  assert.doesNotMatch(S.hook.scenario.vi + S.hook.figure.alt.vi, /đá tan|lạnh hơn/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['hyperphysics', 'unibl.org', 'fhwa.dot.gov', 'fao.org', 'nhs.uk', 'sciencebuddies.org', 'uoguelph.ca', 'daibieunhandan.vn', '10.1515/ijamh-2015-0007', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p6, the least salt from the table for the ice at hand', () => {
  const n = Q['p8is-p6'], fig = H.svgWords(n.figure.svg, 'vi'), g = nums(fig, /(\d+) g(?![a-z])/g), T = nums(fig, /(-?\d+) °C/g);
  assert.deepEqual(g, [50, 100, 200, 300]); assert.deepEqual(T, [-4, -8, -13, -17]);
  const limit = nums(n.prompt.vi, /(-\d+) °C/g)[0], ice = nums(n.prompt.vi, /(\d+) g /g)[0]; assert.equal(limit, -10); assert.equal(ice, 400);
  const row = T.findIndex((t) => t <= limit); assert.equal(g[row] * ice / 1000, n.answer);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [g[row], g[row - 1] * ice / 1000, g[row + 1] * ice / 1000]);
  T.forEach((t) => assert.ok(t > -21, 'never below the limit of table salt'));
});
test(ID + ': the salt water graph follows the sources; the temperatures in the questions agree with it', () => {
  const svg = chain.find((c) => c.text.vi.includes('mức thấp nhất')).svg, p = Array.from(svg.match(/class="brine" d="([^"]+)"/)[1].matchAll(/([\d.]+),([\d.]+)/g), (m) => [(+m[1] - 106) / 11, (34 - +m[2]) / 6.4]);
  const src = [[0, 0], [5, -3], [10, -6], [13.5, -9.4], [20, -16], [23, -21]];   // FHWA: 5, 13.5, 23 %; HyperPhysics: 10, 20 %
  assert.equal(p.length, src.length); p.forEach((v, i) => { assert.ok(Math.abs(v[0] - src[i][0]) < 0.05 && Math.abs(v[1] - src[i][1]) < 0.05, String(v)); });
  assert.ok(nums(Q['p8is-a1'].prompt.vi, /(-\d+) °C/g)[0] < -21); assert.ok(nums(Q['p8is-p1'].prompt.vi, /(-\d+) °C/g)[0] > -9, 'salt still works at this road temperature (FHWA)');
  assert.ok(nums(Q['p8is-p2'].prompt.vi, /(-\d+) °C/g)[0] < 0);
});
test(ID + ': p1, the order runs from dry salt to a frozen road', () => {
  const t = Q['p8is-p1'].items.map((i) => i.text.vi); assert.equal(t.length, 5);
  ['Hạt muối tan', 'Băng quanh', 'Tuyết mới', 'nhạt dần', 'đóng băng trở lại'].forEach((x, i) => assert.ok(t[i].includes(x), t[i]));
});
test(ID + ': pictures of the questions agree with the text and give no hint', () => {
  const tub = Q['p8is-p5'].figure.svg; assert.doesNotMatch(tub, /class="ice"/); assert.ok((tub.match(/class="salt"/g) || []).length >= 6);
  assert.match(S.hook.figure.svg, /class="ice"/); assert.doesNotMatch(S.hook.figure.svg, /class="salt"/);
  const b = Q['p8is-p4'].figure.svg, W = '#d97706', T = '#cbd5e1', wall = Array.from(b.matchAll(/<rect x="[\d.]+" y="(34|20)" width="(112|44)"[^>]*fill="(#\w+)"/g), (m) => m[3]);
  assert.deepEqual(wall, [W, T, T, W, T, T], 'outer then inner, sets 1 to 3');
  const cold = chain.find((c) => c.text.vi.includes('**lạnh dưới 0 °C**')).svg, col = Array.from(cold.matchAll(/class="column"[^>]*height="([\d.]+)"/g), (m) => +m[1]); assert.equal(col[0], col[1], 'both cubes equally cold');
  Object.values(Q).filter((q) => q.figure).forEach((q) => assert.doesNotMatch(q.figure.svg, /stroke="#f97316"|#15803d" stroke-width="5"\/><\/g>/, q.id + ' shows no heat arrow'));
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
const TASKS = ['p8is-t1', 'p8is-t2'];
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
  /* salt works only when it is mixed in, there is ice to melt, enough of it and enough contact; amount of plain ice and shaking do not count */
  const cold = (o) => (!o.salt ? 0 : !o.ice ? 1 : o.salt === 1 || o.ice === 1 ? 2 : 3);
  M.BAGS.forEach((c) => {
    const [a, b] = c.temp, want = a === b ? 'same' : a < b ? 'A' : 'B', x = cold(c.a), y = cold(c.b); assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.PICK[want]);
    assert.equal(want, x === y ? 'same' : x > y ? 'A' : 'B', c.id); [[a, x], [b, y]].forEach(([t, k]) => { assert.equal(t === 0, k === 0); assert.ok(t > -21); }); if (want !== 'same') assert.ok(Math.abs(a - b) >= 3);
  });
  assert.deepEqual(Object.keys(M.TUBS).map((k) => M.TUBS[k].t), [0, -6, -14]);
  M.JOBS.forEach((c) => {
    const fit = ['zero', 'mid', 'deep'].filter((k) => (c.hard ? M.TUBS[k].t < c.fp : M.TUBS[k].t >= c.fp)); assert.equal(c.cause, fit[0]); assert.equal(c.keys[c.answer], fit[0]); assert.deepEqual(c.opts[c.answer], M.TUBS[fit[0]].name);
    assert.ok(said(c.ask.vi).includes(c.fp + ' °C') && said(c.ask.en).includes(c.fp + ' °C'), c.id);
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="found"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(w.svg().match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    if (!gi) c.temp.forEach((n) => assert.ok(said(H.svgWords(w.svg(), 'vi')).includes(n + ' °C')));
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
  H.checkSeenBefore(lesson, states(), 'p8is-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['gỗ', 'tôn', 'cát', 'dính', 'nước ấm', 'xoa', 'ướp', 'ngâm', 'tuyết', 'đóng băng trở lại', 'thêm đá', '80 g', '−28', '400'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
