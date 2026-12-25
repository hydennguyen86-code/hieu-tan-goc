'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-chromosome-mutation';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b9cm-c1': 2, 'b9cm-c2': 1, 'b9cm-p1': 1, 'b9cm-p2': 0, 'b9cm-p3': 1, 'b9cm-p4': 2, 'b9cm-p5': 2, 'b9cm-p6': 1, 'b9cm-a1': 0, 'b9cm-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const model = () => H.mount().model;
const plainCopy = (x) => JSON.parse(JSON.stringify(x));

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1);
  assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(S.hook.reveal[l]) <= 60));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
});

test(ID + ': the 9–22 translocation goes with CHRONIC myeloid leukaemia everywhere', () => {
  const all = JSON.stringify(lesson);
  assert.match(Q['b9cm-p5'].prompt.vi, /mạn tính/); assert.match(Q['b9cm-p5'].prompt.en, /Chronic myeloid/);
  const card = S.review.cards.find((c) => c.id === 'b9cm-r4');
  assert.match(card.back.vi, /9 và 22.*mạn tính/); assert.match(card.back.en, /9 and 22.*chronic myeloid/);
  /* "acute" is left only in the note about the school book */
  assert.equal((all.match(/cấp tính/g) || []).length, 1); assert.match(Q['b9cm-p5'].explain.vi, /có thể ghi “cấp tính”/);
  assert.equal((all.match(/acute/gi) || []).length, 1); assert.match(Q['b9cm-p5'].explain.en, /may say “acute”/);
  assert.doesNotMatch(all, /bất thường|dị dạng|abnormal|SGK/);
});

/* ===== Answers worked out again from the prompts ===== */
test(ID + ': chromosome counts are recomputed from the numbers in the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), r = (id) => H.numbersIn(H.right(Q[id], l))[0], all = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    const beet = n('b9cm-p3').find((x) => x > 4), mouse = n('b9cm-p4').find((x) => x > 4);
    assert.equal(r('b9cm-p3'), 3 * beet / 2);
    assert.deepEqual(all('b9cm-p3'), [beet + 1, 3 * beet / 2, 2 * beet, 3 * beet]);
    assert.equal(r('b9cm-p4'), (mouse / 2 + 1) + mouse / 2);
    assert.deepEqual(all('b9cm-p4'), [mouse - 1, mouse, mouse + 1, 3 * mouse / 2]);
    const c2 = n('b9cm-c2'); assert.deepEqual(c2.slice(0, 4), [2, 24, 12, 26]);
    assert.equal(24 / 2, 12); assert.ok(![3, 4].some((k) => k * 12 === 26));
  });
  assert.match(Q['b9cm-p4'].explain.vi, /21 \+ 20 = 41/);
  assert.match(S.why.blocks[2].items[0].alt.vi, /24 NST.*23 NST.*47 NST/); assert.equal(24 + 23, 47); assert.equal(46 / 2 + 1, 24);
});

test(ID + ': c1 is an inversion and nothing else', () => {
  const seq = Array.from(Q['b9cm-c1'].prompt.vi.matchAll(/[A-Z](?:-[A-Z])+/g), (m) => m[0].split('-'));
  assert.equal(seq.length, 2);
  const [a, b] = seq;
  assert.deepEqual(b.slice().sort(), a.slice().sort());
  assert.deepEqual(b, [a[0]].concat(a.slice(1, 5).reverse(), a[5]));
});

/* ===== Pictures ===== */
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const rects = (svg, cls) => Array.from(svg.matchAll(new RegExp('<rect class="' + cls + '" x="([\\d.]+)" y="([\\d.]+)" width="([\\d.]+)" height="([\\d.]+)"', 'g')), (m) => m.slice(1).map(Number));

test(ID + ': rule 91 on every figure, with its negative cases', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson);
  assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  chain.forEach((it) => assert.notEqual(it.svg, S.hook.figure.svg));
});

test(ID + ': lettered strips show the change they name', () => {
  const lines = (svg) => {
    const out = {}, re = /<rect class="seg" x="(\d+)" y="(\d+)"[^>]*\/><g class="bi-svg"><text[^>]*>([A-Z])<\/text>/g;
    Array.from(svg.matchAll(re)).forEach((m) => { const k = m[2] + (m[1] < 200 ? 'L' : 'R'); out[k] = (out[k] || '') + m[3]; });
    return out;
  };
  assert.deepEqual(lines(chain[1].svg), { '62L': 'GHIKL', '62R': 'GKL', '174L': 'GHI', '174R': 'GHIHI' });
  assert.deepEqual(lines(chain[2].svg), { '62L': 'GHIK', '62R': 'GIHK', '174L': 'GHIK', '222L': 'UV', '174R': 'GHI', '222R': 'UVK' });
});

test(ID + ': chromosomes in the pictures are counted and measured', () => {
  const hook = S.hook.figure.svg; assert.ok(count(hook, 'seed') === 12 && count(hook, 'coat') > 0 && count(hook, 'coat') < 6);
  assert.equal(count(chain[5].svg, 'rod') / 2, 2 + 1 + 3, 'egg 2, sperm 1, zygote 3');
  assert.deepEqual(['g1', 'g2', 'g3', 'g4'].map((c) => count(chain[6].svg, c) / 2), [2, 2, 3, 2]);
  const poly = chain[7].svg; ['s1', 's2', 's3'].forEach((c) => assert.equal(count(poly, c) / 2, 2 + 3 + 4));
  [2, 3, 4].forEach((k) => assert.ok(poly.includes(k + 'n = ' + 11 * k)));
  assert.equal(count(chain[9].svg, 'odd') / 2, 3 + 2 + 1);
  const five = rects(chain[3].svg, 'five'); assert.ok(five[2][3] < five[0][3] && five[3][3] === five[1][3], 'only the short arm is shorter');
  /* p5: 0.9 unit for 1 million base pairs; the two chromosomes swap ends, so the total length stays the same */
  const ph = rects(Q['b9cm-p5'].figure.svg, 'ph').map((r) => r[3] / 0.9), len = [0, 1, 2, 3].map((i) => Math.round(ph[2 * i] + ph[2 * i + 1]));
  assert.deepEqual(len, [138, 161, 51, 28]); assert.equal(len[0] + len[2], len[1] + len[3]); assert.ok(len[1] > len[0] && len[3] < len[2]);
});

/* ===== Widget ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const TASKS = ['b9cm-t1', 'b9cm-t2', 'b9cm-t3'];
const answers = (g) => model().GAMES[g].cases.map((c) => c.answer);
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1, 2].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b9cm-p5');
});

test(ID + ': model.mutate keeps its first version', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/chrom-editor'].model, after = (k) => Array.from(m.mutate(k).after).join('');
  assert.equal(Array.from(m.mutate('deletion').before).join(''), 'ABCDE');
  assert.deepEqual(['deletion', 'duplication', 'inversion', 'translocation'].map(after), ['ABDE', 'ABCCDE', 'ADCBE', 'ABCDEM']);
  assert.deepEqual(['deletion', 'duplication', 'inversion', 'translocation'].map((k) => m.mutate(k).afterLength), [4, 6, 5, 6]);
});

/* The kind of change, worked out from the letters alone. */
function kindOf(before, after) {
  const flat = (x) => x.join('').split('').sort().join('');
  if (before.length === 2) { assert.equal(flat(before), flat(after)); return 'translocation'; }
  const a = before[0], b = after[0];
  if (b.length < a.length) return a.split('').filter((c) => b.includes(c)).join('') === b ? 'deletion' : 'none';
  if (b.length > a.length) { for (let i = 0; i < a.length; i++) for (let j = i + 1; j <= a.length; j++) if (a.slice(0, j) + a.slice(i) === b) return 'duplication'; return 'none'; }
  for (let i = 0; i < a.length; i++) for (let j = i + 2; j <= a.length; j++) if (a.slice(0, i) + a.slice(i, j).split('').reverse().join('') + a.slice(j) === b) return 'inversion';
  return 'none';
}
test(ID + ': widget answers follow from the letters and the counts', () => {
  const m = plainCopy(model());
  m.NAMES.forEach((c) => assert.equal(c.options[c.answer], kindOf(c.before, c.after), c.id));
  m.ORDERS.forEach((c) => {
    const word = { 'mất': 'deletion', 'đảo': 'inversion', 'lặp': 'duplication', 'đổi': 'translocation' }[c.ask.vi.match(/mất|đảo|lặp|đổi/)[0]];
    assert.equal(kindOf(c.before, c.after), word, c.id);
    const rows = c.options.map((o) => (o.vi || o).replace(/-/g, '').split(' và ').join('|'));
    assert.deepEqual(rows.map((r) => r === c.after.join('|')), rows.map((_, i) => i === c.answer), c.id);
  });
  m.CELLS.forEach((c) => {
    const same = c.sets.every((n) => n === c.sets[0]);
    assert.equal(c.options[c.answer], !same ? 'aneuploid' : c.sets[0] === 2 ? 'normal' : 'polyploid', c.id);
  });
  /* six pictures a game: no place and no name is right four times */
  m.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < m.NEED));
    if (g.id !== 'order') Object.keys(m.NAME).forEach((k) => assert.ok(g.cases.filter((c) => c.options[c.answer] === k).length < m.NEED, k));
  });
});

test(ID + ': widget opens with nothing done and shows nothing before the guess', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.svg(), /seg hot/); assert.doesNotMatch(w.says('vi'), /không còn nữa/);
  [0, 1, 2].forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3, 4, 5].forEach((c) => press(w, 'case', c)); });
  assert.deepEqual(w.calls, [], 'opening pictures does nothing');
  press(w, 'mode', 1); press(w, 'case', 1); assert.match(w.svg(), /class="blank"/); assert.equal(count(w.svg(), 'seg'), 6);
  press(w, 'pick', 2); assert.doesNotMatch(w.svg(), /class="blank"/); assert.match(w.svg(), /seg hot/);
  press(w, 'mode', 2);
  plainCopy(w.model.CELLS).forEach((c, i) => { press(w, 'case', i); c.sets.forEach((n, k) => assert.equal((w.svg().match(new RegExp('data-kind="' + k + '"', 'g')) || []).length, n)); });
});

test(ID + ': the tasks are done exactly as their texts say', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu.*4 hình/); assert.match(t.text.en, /4 pictures/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1, 2].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 3, a[3]);
    assert.equal(w.calls.includes(TASKS[g]), false, 'the same picture does not count twice');
    guess(w, 2, a[2]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the picture until a new one is right', () => {
  const w = H.mount(), a = answers(0), wrong = (c) => (a[c] + 1) % 3;
  guess(w, 0, wrong(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
  guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
  guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []);
  guess(w, 0, a[0]); assert.deepEqual(w.calls, ['b9cm-t1']);
});

test(ID + ': all wrong finishes nothing and is never stuck', () => {
  [0, 1, 2].forEach((g) => {
    const w = H.mount(), a = answers(g); press(w, 'mode', g);
    a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  [0, 1, 2].forEach((p) => {
    const w = H.mount();
    [0, 1, 2].forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3, 4, 5].forEach((c) => guess(w, c, p)); });
    assert.deepEqual(w.calls, [], 'always option ' + p);
  });
  const w = H.mount();   // every button once, in order
  [0, 1, 2].forEach((g) => { press(w, 'mode', g); [0, 1, 2, 3, 4, 5].forEach((c) => { press(w, 'case', c); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); });
  assert.deepEqual(w.calls, []);
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons();
  guess(w, 0, 0); press(w, 'mode', 2); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')), a = answers(0);
  guess(x, 0, (a[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': sources stand at the top of the lesson file', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2600);
  ['msdmanuals.com', 'medlineplus.gov', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
});

test(ID + ': ' + 'widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = plainCopy(model()), games = m.GAMES.map((g) => [g.id, g.cases.map((c) => c.answer), 3, m.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative: the old places can be beaten');
});
