'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-cold-box';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8cb-c1': 1, 'p8cb-c2': 3, 'p8cb-p1': 0, 'p8cb-p3': 1, 'p8cb-p4': 2, 'p8cb-p6': 0, 'p8cb-a1': 3, 'p8cb-a2': 2 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8cb-' + k));
  assert.deepEqual(['p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8cb-' + k].type + '/' + Q['p8cb-' + k].kind), ['numeric/compute', 'mcq/find-error', 'mcq/connect', 'numeric/real-world', 'mcq/what-if', 'open/explain']);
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
  const ids = Array.from(src.matchAll(/'p8-cold-box'[^\n]*'(p8cb-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': health lines are careful, sources are named, no formula of a higher grade', () => {
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /quá 2 giờ.*quá 1 giờ.*32 °C/);
  const a2 = Q['p8cb-a2'].explain.vi; assert.match(a2, /Tổ chức Y tế Thế giới/); assert.match(a2, /nhân viên y tế làm/); assert.match(a2, /hỏi dược sĩ/);
  assert.match(Q['p8cb-p6'].explain.vi, /cá thịt.*đừng để ngâm/);
  assert.doesNotMatch(words(lesson), /SGK|đá khô|λ|nhiệt nóng chảy riêng/);
  assert.doesNotMatch(S.apply.mission.vi, /bếp|lửa|ổ điện/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['fao.org', 'openstax.org', 'fda.gov', 'WHO', 'umaine.edu', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': the hook, equal amounts at 0 °C; the ice cannot all melt in five hours, the water warms', () => {
  const s = S.hook.scenario.vi; assert.deepEqual(nums(s, /(\d+) kg/g), [2, 2]); assert.deepEqual(nums(s, /(\d+) °C/g), [33, 0, 0]);
  const leak = 3.44 * 334 / 24 * 33 / 35;                       // OpenStax ice box, kJ an hour, scaled to 33 °C
  assert.ok(leak * 5 < 2 * 334); assert.ok(33 * (1 - Math.exp(-leak * 5 / 33 / (2 * 4.18))) > 10); assert.equal(S.hook.answer, 0);
});
test(ID + ': the numbers of the learning part agree with 334 kJ/kg and 4.18 kJ/(kg·K)', () => {
  const line = chain.map((c) => c.text.vi).find((t) => t.includes('330 kJ')); assert.match(line, /gần 80 °C/);
  assert.ok(Math.abs(334 - 330) < 5); assert.ok(330 / 4.18 > 78 && 330 / 4.18 < 80);
});
test(ID + ': p2, heat of 6 hours shared out by 330 kJ a kilogram; the slips are real slips', () => {
  const n = Q['p8cb-p2'], [rate, per] = nums(n.prompt.vi, /(\d+) kJ/g), h = nums(n.prompt.vi, /(\d+) giờ/g)[0]; assert.deepEqual([rate, per, h], [220, 330, 6]);
  assert.equal(rate * h / per, n.answer); assert.deepEqual(n.commonErrors.map((e) => e.value), [rate * h, per / rate * h, per / rate]);
  assert.match(n.explain.vi, /220 · 6 = 1 320 kJ.*1 320 : 330 = 4/); assert.match(n.explain.en, /1,320 kJ/);
});
test(ID + ': p5, walls + openings + what must be left', () => {
  const n = Q['p8cb-p5'], h = nums(n.prompt.vi, /(\d+) giờ/g)[0], [wall, open, left] = nums(n.prompt.vi, /([\d,]+) kg/g), k = nums(n.prompt.vi, /(\d+) lần/g)[0];
  assert.deepEqual([h, wall, open, left, k], [8, 0.5, 0.1, 2, 10]); assert.equal(h * wall + k * open + left, n.answer);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [h * wall + k * open, h * wall + left, h * wall]);
  assert.match(n.explain.vi, /bớt được 0,8 kg/); assert.ok(Math.abs((k - 2) * open - 0.8) < 1e-9);
});
test(ID + ': question pictures show the situation and not the result', () => {
  const zero = H.svgWords(Q['p8cb-a1'].figure.svg, 'vi'); assert.equal(zero.split('0 °C').length - 1, 2); assert.ok(!Q['p8cb-a1'].figure.svg.includes('class="ice"'), 'the ice left is not shown');
  const doors = Q['p8cb-p4'].figure.svg; assert.doesNotMatch(doors, /marker|<polygon/); assert.match(H.svgWords(doors, 'vi'), /nắp ở trên.*cửa ở bên/);
  assert.equal(Q['p8cb-c1'].figure.svg.match(/class="ice"/g).length, 10, 'the same ice in both basins');
  const melt = chain.map((c) => c.svg).find((s) => H.svgWords(s, 'vi').split('0 °C').length === 4), col = Array.from(melt.matchAll(/class="column" x="[\d.]+" y="([\d.]+)"/g), (m) => m[1]); assert.equal(col.length, 3); assert.equal(new Set(col).size, 1, 'the same reading in all three glasses');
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
const TASKS = ['p8cb-t1', 'p8cb-t2'];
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
  M.PAIRS.forEach((c) => {
    const [a, b] = c.melt, want = a === b ? 'same' : a < b ? 'A' : 'B'; assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.PICK[want]);
    assert.ok(Math.max(a, b) < M.START, 'some ice is left'); if (want !== 'same') assert.ok(Math.abs(a - b) >= 1, 'clear to the eye');
    const worse = (o, p) => (o.t || 14) < (p.t || 14) || (o.sun && !p.sun) || (o.ajar && !p.ajar) || (o.wall === '#94a3b8' && !p.wall);
    assert.equal(want, worse(c.a, c.b) ? 'B' : worse(c.b, c.a) ? 'A' : 'same', c.id);
  });
  M.TEMPS.forEach((c) => {
    const want = c.from === c.to ? 'same' : c.from < c.to ? 'up' : 'down'; assert.equal(c.cause, want); assert.equal(c.keys[c.answer], want); assert.deepEqual(c.opts[c.answer], M.MOVE[want]);
    if (/melt|more/.test(c.scene)) assert.deepEqual([c.from, c.to], [0, 0], 'melting ice stays at 0'); if (c.scene === 'frozen') assert.ok(c.to < 0); if (/water|drop|bottle/.test(c.scene)) assert.ok(c.to > 0);
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="found"/); if (!gi) assert.doesNotMatch(w.svg(), /class="ice"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(w.svg().match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    const said = H.svgWords(w.svg(), 'vi').replace(/\u00a0/g, ' ').replace(/−/g, '-');
    if (!gi) { const l = c.melt.map((m) => (M.START - m).toFixed(1)); l.forEach((n) => assert.ok(said.includes(n.replace('.', ',') + ' kg'), said)); assert.equal(w.svg().match(/class="ice"/g).length, l.reduce((s, n) => s + Math.round(n * 4), 0)); }
    else assert.ok(said.includes(c.to + ' °C'), said);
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
  H.checkSeenBefore(lesson, states(), 'p8cb-p1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['quạt', 'giấy báo', 'ngấm nước', 'khối lượng riêng', 'cửa bên', 'đổ hết nước', 'vắc-xin', 'dược sĩ', '−20', '220', 'còn ít đá'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
