'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-rice-pests';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0giờ) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8pp-c1': 1, 'b8pp-c2': 3, 'b8pp-p1': 2, 'b8pp-p3': 0, 'b8pp-p5': 2, 'b8pp-p6': 1, 'b8pp-a1': 0, 'b8pp-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8pp-c1', 'b8pp-c2', 'b8pp-p1', 'b8pp-p2', 'b8pp-p3', 'b8pp-p4', 'b8pp-p5', 'b8pp-p6', 'b8pp-a1', 'b8pp-a2', 'b8pp-a3']);
  assert.deepEqual([Q['b8pp-p2'].type, Q['b8pp-p4'].type, Q['b8pp-a3'].type, Q['b8pp-p3'].kind, Q['b8pp-p6'].kind, Q['b8pp-p1'].kind], ['numeric', 'numeric', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => { const n = Object.values(PLACES).filter((x) => x === p).length; assert.equal(n, 2, 'place ' + p); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-rice-pests'[^\n]*'(b8pp-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, fairness and sources', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text, real = S.why.blocks.find((b) => b.kind === 'real').text;
  assert.match(warn.vi, /không pha, không phun, không cầm chai.*115.*nhãn thuốc/); assert.match(warn.en, /Never mix, spray or handle.*115.*label/);
  assert.match(real.vi, /có thể cứu một vụ lúa/); assert.match(real.en, /can save a crop/);
  assert.match(Q['b8pp-c2'].explain.vi, /tránh xa lúc đang phun và một thời gian sau/);
  assert.match(Q['b8pp-a2'].explain.vi, /Không phun lần nào chưa chắc đã tốt/); assert.match(Q['b8pp-a3'].points[0].vi, /Từ chối/);
  assert.match(S.apply.mission.vi, /không vừa phun thuốc.*không chạm.*rửa rau quả/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|chết người|cách ly/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['fao.org', 'lucidcentral.org', 'ricetoday.irri.org', 'nplants.2016.14', 'ppd.gov.vn', 'vietnamplus.vn', 'who.int', 'aap.org', 'epa.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
  ['b8pp-c1', 'b8pp-p1', 'b8pp-p2', 'b8pp-p4', 'b8pp-p5', 'b8pp-p6', 'b8pp-a2'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
  assert.match(S.explore.intro.vi, /trò 1 là giả sử/);
});
test(ID + ': title and summary do not tell why', () => {
  const m = load({ lessons: [ID] }).KL, meta = [lesson.summary.vi, S.hook.scenario.vi, S.hook.prompt.vi].join(' ');
  assert.ok(m.lessons[ID]); assert.doesNotMatch(meta, /nhện|ong|thiên địch|trứng|kháng/);
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const raw = [H.readLesson().steps, H.mount().model.GAMES], bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|m²|con|rầy|nhện|khóm|ngày|tuần|năm|loài|lứa)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })(raw);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ' + b);
const texts = (svg, l) => H.svgWords(svg, l || 'vi').split(' · ').map((s) => s.trim());
const ints = (svg, l) => texts(svg, l).filter((s) => /^\d+( ngày| days|%)?$/.test(s)).map((s) => parseInt(s, 10));
test(ID + ': p2 one generation in two fields', () => {
  ['vi', 'en'].forEach((l) => {
    const [n, times, eatA, kill, eatB] = H.numbersIn(Q['b8pp-p2'].prompt[l]), a = n * times * (1 - eatA / 100), b = n * (1 - kill / 100) * times * (1 - eatB / 100);
    near(+(b - a).toFixed(6), Q['b8pp-p2'].answer);
    assert.deepEqual(plainCopy(Q['b8pp-p2'].commonErrors.map((e) => e.value)), [+b.toFixed(6), +(n * times * (1 - eatB / 100) - a).toFixed(6)]);
  });
});
test(ID + ': p4 mean of the drawn counts, then per square metre', () => {
  ['vi', 'en'].forEach((l) => {
    const c = ints(Q['b8pp-p4'].figure.svg, l); assert.equal(c.length, 5); assert.deepEqual(H.numbersIn(Q['b8pp-p4'].figure.alt[l]), c);
    const [k, per] = H.numbersIn(Q['b8pp-p4'].prompt[l]), sum = c.reduce((x, y) => x + y, 0); assert.equal(k, c.length);
    near(sum / k * per, Q['b8pp-p4'].answer); assert.deepEqual(plainCopy(Q['b8pp-p4'].commonErrors.map((e) => e.value)), [sum * per, sum / k]);
  });
});
test(ID + ': p5 exactly one field meets both conditions, and it is not the fullest', () => {
  ['vi', 'en'].forEach((l) => {
    const v = ints(Q['b8pp-p5'].figure.svg, l), rows = [0, 1, 2, 3].map((i) => v.slice(2 * i, 2 * i + 2)); assert.equal(v.length, 8); assert.deepEqual(H.numbersIn(Q['b8pp-p5'].figure.alt[l]), v);
    const [least, times] = H.numbersIn(Q['b8pp-p5'].prompt[l]), hit = rows.map((r, i) => (r[0] > least && r[0] > times * r[1] ? i : -1)).filter((i) => i >= 0);
    assert.deepEqual(hit, [PLACES['b8pp-p5']]); assert.notEqual(rows.findIndex((r) => r[0] === Math.max(...rows.map((x) => x[0]))), hit[0]);
    assert.ok(rows.some((r) => r[0] <= least && r[0] > times * r[1]), 'a field that meets only the second condition');
  });
});
test(ID + ': p6 only one product is strong, gentle to spiders and ready before harvest', () => {
  ['vi', 'en'].forEach((l) => {
    const v = ints(Q['b8pp-p6'].figure.svg, l), rows = [0, 1, 2, 3].map((i) => v.slice(3 * i, 3 * i + 3)); assert.equal(v.length, 12); assert.deepEqual(H.numbersIn(Q['b8pp-p6'].figure.alt[l]), v);
    const days = H.numbersIn(Q['b8pp-p6'].prompt[l])[0], ok = rows.map((r, i) => (r[0] >= 80 && r[1] <= 30 && r[2] <= days ? i : -1)).filter((i) => i >= 0); assert.deepEqual(ok, [PLACES['b8pp-p6']]);
    assert.equal(rows[2][1], Math.min(...rows.filter((r) => r[0] >= 80).map((r) => r[1])), 'M was a sensible plan before'); assert.ok(rows[2][2] > days);
  });
});
test(ID + ': c1 the spray lowers the count under the net and raises it outside', () => {
  ['vi', 'en'].forEach((l) => { const [ns, nu, os, ou] = ints(Q['b8pp-c1'].figure.svg, l); assert.ok(ns < nu && os > ou && nu > ou); assert.deepEqual(H.numbersIn(Q['b8pp-c1'].figure.alt[l]), [ns, nu, os, ou]); });
});
test(ID + ': animals have the right number of legs', () => {
  const w = H.mount(); press(w, 'mode', 1); press(w, 'case', 0);
  const d = w.svg().match(/<g class="nhen">.*?<path d="([^"]+)"/)[1]; assert.equal((d.match(/M/g) || []).length, 8, 'a spider has eight legs');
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17, figs.length + ' figures');
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  ['b8pp-c1', 'b8pp-p1', 'b8pp-p4', 'b8pp-p5', 'b8pp-p6'].forEach((id) => assert.doesNotMatch(Q[id].figure.alt.vi, /bùng|vượt|nên chọn|600|tăng|giảm/));
});

/* ===== Widget ===== */
const TASKS = ['b8pp-t1', 'b8pp-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget: each answer and each place comes twice; drawn numbers follow the answer', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  const truth = { spider: 1, dragonfly: 1, mirid: 0, wasp: 0, folder: -1, white: -1 }; M.ANIMALS.forEach((c) => assert.equal(c.opts[c.answer], truth[c.art], c.id));
  const field = { spray: 1, feed: 1, snail: 0, worm: 0, duck: -1, shield: -1 }; M.FIELDS.forEach((c) => assert.equal(c.opts[c.answer], field[c.art], c.id));
  const w = H.mount(); M.FIELDS.forEach((c, i) => { guess(w, i, c.answer); const [mine, twin] = ['mine', 'twin'].map((k) => (w.svg().split('class="' + k + '"')[1].split(k === 'mine' ? 'class="twin"' : 'class="move"')[0].match(/class="ray"/g) || []).length); assert.equal(Math.sign(mine - twin) + 0, c.opts[c.answer] + 0, c.id); });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], c.opts[c.answer], c.id + ' drawn');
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
  H.checkSeenBefore(lesson, states(), 'b8pp-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['quây', 'diều', 'muỗi nhỏ', 'mỗi mét vuông', 'góc đông', 'phun phòng', 'quá sớm', '4–8', 'gió'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
