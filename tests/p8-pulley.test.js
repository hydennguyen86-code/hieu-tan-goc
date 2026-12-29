'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-pulley';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8pu-c1': 1, 'p8pu-c2': 2, 'p8pu-p2': 3, 'p8pu-p3': 1, 'p8pu-p5': 2, 'p8pu-p6': 0, 'p8pu-a1': 0, 'p8pu-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8pu-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8pu-' + k].type + '/' + Q['p8pu-' + k].kind), ['numeric/compute', 'mcq/find-error', 'mcq/what-if', 'numeric/real-world', 'mcq/connect', 'mcq/real-world', 'open/explain']);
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
  const ids = Array.from(src.matchAll(/'p8-pulley'[^\n]*'(p8pu-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, no formula of work, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  assert.match(warn, /Không ai được đứng dưới vật đang treo/); assert.match(warn, /Đừng quấn dây quanh bàn tay/); assert.match(warn, /người hay vật nặng là việc của người lớn/);
  assert.match(S.apply.mission.vi, /chỉ nhìn, không leo trèo, không đu dây/); assert.match(lesson.summary.vi, /mở rộng/); assert.match(lesson.summary.en, /extension/);
  assert.match(S.why.blocks.map((b) => b.text && b.text.vi).join(' '), /bỏ qua ma sát và khối lượng ròng rọc/);
  assert.doesNotMatch(words(lesson), /SGK|\bA = F|F · s|công suất|công của lực|\bjun\b|joule/);
  ['c2', 'p2', 'a2'].forEach((k) => assert.match(Q['p8pu-' + k].prompt.vi, /[Bb]ỏ qua ma sát và khối lượng ròng rọc/)); assert.match(S.explore.intro.vi, /giả sử, bỏ qua ma sát và khối lượng ròng rọc/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['openstax.org', 'teachengineering.org', 'frostburg.edu', 'osha.gov', 'hse.gov.uk', 'animatedknots.com', 'explainthatstuff.com', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers recomputed ===== */
const newtons = (s) => nums(s, /(\d[\d ]*) N(?!\w)/g);
test(ID + ': p1 and p4, answers and slips recomputed from the prompts', () => {
  const a = Q['p8pu-p1'], [load, wheel] = newtons(a.prompt.vi); assert.deepEqual([load, wheel], [160, 20]);
  assert.equal((load + wheel) / 2, a.answer); assert.deepEqual(a.commonErrors.map((e) => e.value), [load / 2, load / 2 + wheel, load + wheel]);
  const b = Q['p8pu-p4'], [car, one, counter] = newtons(b.prompt.vi), people = nums(b.prompt.vi, /(\d+) người,/g)[0]; assert.deepEqual([car, people, one, counter], [6000, 6, 500, 8000]);
  assert.equal(car + people * one - counter, b.answer); assert.deepEqual(b.commonErrors.map((e) => e.value), [car + people * one, counter - car, car + people * one + counter]);
  assert.ok(counter >= car + 0.4 * people * one && counter < car + people * one, 'a believable counterweight');
  assert.equal((b.figure.svg.match(/r="5\.5"/g) || []).length, people, 'six people drawn');
});
test(ID + ': c1, c2, a1, a2: only the right option fits the numbers', () => {
  const [me, crate] = newtons(Q['p8pu-c1'].prompt.vi); assert.ok(me < crate); assert.match(H.right(Q['p8pu-c1'], 'vi'), /thùng nằm yên/);
  const [load, most] = newtons(Q['p8pu-c2'].prompt.vi), sys = [{ n: 1, down: true }, { n: 2, down: false }, { n: 2, down: true }];
  assert.deepEqual(sys.map((x) => load / x.n <= most && x.down), [false, false, true]);
  const high = nums(Q['p8pu-a1'].prompt.vi, /(\d+) m/g)[0], coils = Q['p8pu-a1'].options.map((o) => nums(o.text.vi, /(\d+) m/g)[0]), reach = 2, low = 0.5;
  const need = 2 * (high - low) + high - reach, enough = coils.filter((c) => c >= need); assert.ok(need > 18 + 2); assert.equal(Math.min(...enough), coils[PLACES['p8pu-a1']]);
  const w = newtons(Q['p8pu-a2'].prompt.vi)[0], hooks = Q['p8pu-a2'].options.map((o) => newtons(o.text.vi)[0]); assert.equal(Math.min(...hooks.filter((h) => h >= 2 * w)), hooks[PLACES['p8pu-a2']]);
  const [weight, up] = newtons(Q['p8pu-p5'].prompt.vi); assert.ok(up > weight);
});

/* The rope read from a picture: vertical pieces that end at the moving wheel or at the load (not the one that only goes to the hand) */
const kinds = (svg) => Array.from(svg.matchAll(/class="rope" data-kind="(\w+)"/g), (m) => m[1]);
const wheels = (svg) => Array.from(svg.matchAll(/class="wheel" data-moving="(\d)" cx="([\d.]+)" cy="([\d.]+)"/g), (m) => ({ moving: m[1] === '1', x: +m[2], y: +m[3] }));
/** n from the drawing alone: how many vertical rope pieces touch the moving block (its wheel, its bar), or the load if no wheel moves */
function holding(svg) {
  const w = wheels(svg), mov = w.find((x) => x.moving), d = svg.match(/class="rope" data-kind="\w+" d="([^"]+)"/)[1], xs = new Set();
  const load = svg.match(/class="load" data-x="([\d.]+)" data-top="([\d.]+)"/);
  let x = 0, y = 0; const seg = [];
  Array.from(d.matchAll(/([MVHA])([^MVHA]*)/g)).forEach((m) => { const v = m[2].trim().split(/[\s,]+/).map(Number); const a = [x, y]; if (m[1] === 'M') [x, y] = v; else if (m[1] === 'V') { y = v[0]; seg.push([x, a[1], y]); } else if (m[1] === 'H') x = v[0]; else { x = v[5]; y = v[6]; } });
  seg.forEach(([sx, y1, y2]) => { const end = Math.max(y1, y2); if (mov ? (Math.abs(sx - mov.x) === 20 && end === mov.y) || end === mov.y + 32 : end === +load[2] && sx === +load[1]) xs.add(sx); });
  return { n: xs.size, moving: w.filter((k) => k.moving).length, fixed: w.filter((k) => !k.moving).length };
}
test(ID + ': question pictures show the systems of the text, and not the result', () => {
  const fig = (k) => Q['p8pu-' + k].figure.svg;
  assert.deepEqual(kinds(fig('c2')), ['fix1', 'mov1', 'mov2']); assert.deepEqual(kinds(fig('a3')), ['fix1', 'mov2']); assert.deepEqual(kinds(fig('a1')), ['mov2']);
  assert.deepEqual(holding(fig('p1')), { n: 2, moving: 1, fixed: 0 }); assert.equal(wheels(fig('p2')).length, 3); assert.equal(wheels(fig('p2')).filter((w) => w.moving).length, 1);
  assert.equal(holding(fig('p2')).n, 2); assert.equal(holding(fig('a1')).n, 2);
  assert.doesNotMatch(H.svgWords(fig('p1'), 'vi'), /90|180/); assert.equal(H.svgWords(fig('p2'), 'vi'), ''); assert.doesNotMatch(H.svgWords(fig('a2'), 'vi'), /600|800/); assert.equal(H.svgWords(fig('p6'), 'vi'), '');
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '150 N · ?');
  /* learning part: the hand moves twice as far as the load, drawn to scale */
  const arrows = Array.from(chain[6].svg.matchAll(/d="M([\d.]+),([\d.]+) L\1,([\d.]+) M/g), (m) => Math.abs(m[3] - m[2])); assert.deepEqual(arrows, [80, 40]);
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
const TASKS = ['p8pu-t1', 'p8pu-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the rope drawn in each case', () => {
  const M = plainCopy(model()), w = H.mount();
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); const n = holding(w.svg()).n; assert.equal(new Set(c.keys).size, 3); assert.equal(n, M.KIND[c.k].ropes.length, c.id);
    if (!gi) { assert.equal(c.keys[c.answer], n, c.id); assert.deepEqual(c.opts[c.answer], M.PULL[n]); return; }
    const asked = nums(c.ask.vi.replace(/\u00a0/g, ' '), /(\d+) cm/g)[0]; assert.equal(asked, c.d); assert.equal(c.keys[c.answer], c.give === 'hand' ? c.d / n : c.d * n, c.id); assert.equal(c.opts[c.answer].vi.replace(/\u00a0/g, ' '), c.keys[c.answer] + ' cm');
    press(w, 'pick', c.answer); const len = (k) => { const m = w.svg().match(new RegExp('class="' + k + '"><path d="M[\\d.]+,([\\d.]+) L[\\d.]+,([\\d.]+)')); return Math.abs(m[2] - m[1]); };
    assert.ok(Math.abs(len('pull') / len('rise') - n) < 1e-6, 'arrows to scale ' + c.id);
  }); });
  [1, 2, 3].forEach((n) => assert.equal(M.HARD.filter((c) => M.KIND[c.k].ropes.length === n).length, 2));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="found"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(+w.svg().match(/class="found" data-n="(\d)"/)[1], w.model.KIND[c.k].ropes.length); if (!gi) assert.equal((w.svg().match(/class="hold"/g) || []).length, w.model.KIND[c.k].ropes.length);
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
  H.checkSeenBefore(lesson, states(), 'p8pu-p6');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['lơ lửng', 'cọc', '24 m', 'cái móc', 'sát sàn', 'ban công', 'xà phải gánh', '600 N', 'đếm bánh', 'đối trọng nặng hơn', 'ma sát quay sang'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
