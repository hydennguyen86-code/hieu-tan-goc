'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-food-safety';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8fs-c1': 1, 'b8fs-c2': 3, 'b8fs-p3': 0, 'b8fs-p4': 2, 'b8fs-p5': 3, 'b8fs-p6': 0, 'b8fs-a1': 2, 'b8fs-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8fs-c1', 'b8fs-c2', 'b8fs-p1', 'b8fs-p2', 'b8fs-p3', 'b8fs-p4', 'b8fs-p5', 'b8fs-p6', 'b8fs-a1', 'b8fs-a2', 'b8fs-a3']);
  assert.deepEqual([Q['b8fs-p1'].type, Q['b8fs-p2'].type, Q['b8fs-a3'].type, Q['b8fs-p5'].kind, Q['b8fs-p3'].kind], ['order', 'numeric', 'open', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-food-safety'[^\n]*'(b8fs-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Drawings ===== */
const count = (svg, cls) => svg.split('class="' + cls + '"').length - 1;
const at = (svg, re) => Array.from(svg.matchAll(re), (m) => m.slice(1).map(Number));
test(ID + ': drawings show the right change of germs, toxin, time and temperature', () => {
  const [zone, cold, boil, toxin, cross, two] = chain.map((c) => c.svg);
  const z = at(zone, /class="zone"[^>]* y="([\d.]+)"[^>]* height="([\d.]+)"/g)[0], T = (y) => (230 - y) / 2; assert.deepEqual([T(z[0]), T(z[0] + z[1])], [60, 4]);
  const temps = at(zone, /class="live" cx="[\d.]+" cy="([\d.]+)"/g).map((y) => T(y[0])); assert.equal(temps.filter((t) => t > 4 && t < 60).length, 22); assert.equal(temps.filter((t) => t < 4).length, 6);
  assert.ok(at(zone, /class="dead" cx="[\d.]+" cy="([\d.]+)"/g).every((y) => T(y[0]) > 60));
  const x = at(cold, /class="live" cx="([\d.]+)"/g).map((v) => v[0]); assert.deepEqual([x.filter((v) => v < 200).length, x.filter((v) => v > 200).length], [6, 30]);
  assert.equal(count(boil, 'live'), 0); assert.ok(count(boil, 'dead') > 0);
  const d = at(toxin, /class="toxin" d="M([\d.]+),/g).map((v) => v[0]); assert.equal(d.filter((v) => v < 200).length, d.filter((v) => v > 200).length, 'boiling leaves the toxin');
  assert.ok(at(toxin, /class="live" cx="([\d.]+)"/g).every((v) => v[0] < 200)); assert.ok(at(toxin, /class="dead" cx="([\d.]+)"/g).every((v) => v[0] > 200));
  assert.ok(at(cross, /class="live" cx="([\d.]+)"/g).some((v) => v[0] > 260), 'germs reach the salad');
  assert.deepEqual(at(two, /class="shade" data-h="(\d)"/g), [[2], [1]]); assert.equal(count(two, 'sun'), 1);
  /* clock hands: 12 o'clock and 6 o'clock in the opening picture */
  const h = Array.from(S.hook.figure.svg.matchAll(/class="hand" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/g), (m) => m.slice(1).map(Number)); assert.ok(h[0][3] < h[0][1] && h[2][3] > h[2][1] && Math.abs(h[2][2] - h[2][0]) < 0.2);
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /nôn liên tục.*ra máu.*sốt cao.*tiểu rất ít.*115/); assert.match(warn.en, /vomiting.*bloody.*fever.*urine.*115/);
  assert.match(chain[7].text.vi, /báo người lớn ngay.*từng ngụm/); assert.match(Q['b8fs-p5'].explain.vi, /hỏi bác sĩ trước, kể cả kháng sinh.*không tự móc họng/); assert.match(Q['b8fs-p5'].explain.en, /Do not try to make him vomit/);
  assert.match(S.explore.intro.vi, /không để đồ ăn ra ngoài để thử/); assert.match(S.apply.mission.vi, /người lớn.*không nếm thử/); assert.match(S.hook.reveal.vi, /nên bỏ nồi thịt.*thói quen tốt/);
  assert.doesNotMatch(words(lesson), /SGK|paracetamol|loperamide|\b113\b|bẩn thỉu|keo kiệt/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['cfs.gov.hk', 'cdc.gov', 'nhs.uk', 'canada.ca', 'who.int', 'Cục An toàn thực phẩm', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(Q['b8fs-p2'].prompt.vi, /giả sử/); assert.match(Q['b8fs-p2'].prompt.en, /made-up/);
});

/* ===== Answers worked out again ===== */
const danger = (t) => t > 4 && t < 60;
test(ID + ': p2 from the graph, a1 from temperature and time, a3 from the clock, p1 order, p4 places', () => {
  const pts = Array.from(Q['b8fs-p2'].figure.svg.matchAll(/class="point" data-t="(\d+)" cx="([\d.]+)" cy="([\d.]+)"/g), (m) => ({ t: +m[1], h: (m[2] - 92) / 35, y: +m[3] }));
  pts.forEach((p) => assert.equal((214 - p.y) / 2, p.t)); pts.slice(1).forEach((p, i) => assert.ok(p.t < pts[i].t, 'it cools'));
  assert.equal(pts.find((p) => p.t === 4).h - pts.find((p) => p.t === 60).h, Q['b8fs-p2'].answer);
  const cards = Q['b8fs-a1'].figure.alt.vi.split('. ').slice(1).map((c) => { const [t, n] = H.numbersIn(c); return { t, min: /phút/.test(c) ? n : n * 60 }; });
  assert.deepEqual(cards.map((c) => c.t), at(Q['b8fs-a1'].figure.svg, /class="tray" data-t="(\d+)"/g).map((v) => v[0]));
  assert.deepEqual(cards.map((c) => danger(c.t) && c.min > 120), [0, 1, 2, 3].map((i) => i === PLACES['b8fs-a1']));
  const now = 12.5, out = [now - 11, now - 9]; assert.ok(out[0] < 2 && out[1] > 2); assert.deepEqual(out, [1.5, 3.5]);
  assert.match(Q['b8fs-a3'].points[0].vi, /1 giờ rưỡi.*13 giờ/); assert.match(Q['b8fs-a3'].points[1].vi, /3 giờ rưỡi/);
  const o = Q['b8fs-p1'].items.map((i) => i.text.vi); [/Rửa tay/, /Thái dưa/, /Cất đĩa dưa/, /Thái gà/, /Rửa dao/].forEach((r, i) => assert.match(o[i], r));
  const spots = at(Q['b8fs-p4'].figure.svg, /<circle cx="([\d.]+)" cy="([\d.]+)" r="20"/g); assert.equal(spots.length, 4); assert.equal(Math.max(...spots.map((s) => s[1])), spots[PLACES['b8fs-p4']][1], 'place 3 is the lowest');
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(Q['b8fs-p4'].figure.alt.vi, /nên|đúng|an toàn/); assert.doesNotMatch(H.svgWords(Q['b8fs-a1'].figure.svg, 'vi') + Q['b8fs-a1'].figure.alt.vi, /nguy hiểm|bỏ/);
  assert.match(S.hook.figure.alt.vi, /12 giờ trưa tới 6 giờ tối/);
});

/* ===== Widget ===== */
const TASKS = ['b8fs-t1', 'b8fs-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from temperature and time', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); assert.equal(new Set(g.cases.map((c) => c.opts.slice().sort().join())).size, 1); });
  M.GERMS.forEach((c) => { assert.equal(c.opts[c.answer], danger(c.t) ? 'grow' : c.t >= 75 ? 'die' : 'sleep', c.id); ['vi', 'en'].forEach((l) => assert.ok(c.ask[l].includes(String(c.t).replace('-', '−') + ' °C'), c.id)); });
  M.DISHES.forEach((c) => {
    const max = c.fridge ? 2 * 24 * 60 : c.air > 32 ? 60 : 120; assert.equal(model().limit(c), max);
    assert.equal(c.opts[c.answer], c.min > max ? 'toss' : c.fridge ? 'heat' : 'store', c.id);
    if (!c.fridge) ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(c.ask[l]).sort((a, b) => a - b), [c.min, c.air].sort((a, b) => a - b), c.id));
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="dead"|class="zone"|class="used"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const kind = c.opts[c.answer], s = w.svg();
    if (gi === 0) assert.deepEqual([count(s, 'live') - 12, count(s, 'dead') > 0], [M.ALIVE[kind], kind === 'die'], c.id + ' drawn');
    else assert.equal(/class="used"[^>]*#fca5a5/.test(s), kind === 'toss', c.id + ' bar');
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
  H.checkSeenBefore(lesson, states(), 'b8fs-c1');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['cầm tiêu chảy', 'rã đông', 'ngăn dưới', 'rỉ', 'mất nước', 'mua sau cùng', 'thớt sạch'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
