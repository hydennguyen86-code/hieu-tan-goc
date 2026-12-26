'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-dihybrid';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b9dh-c1': 0, 'b9dh-c2': 0, 'b9dh-p1': 0, 'b9dh-p2': 0, 'b9dh-p3': 0, 'b9dh-p4': 0, 'b9dh-p5': 0, 'b9dh-p6': 0, 'b9dh-a1': 0, 'b9dh-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
/* Genotypes (ab, aaBB…) are the same in both languages; the shared rule takes two small letters for an untranslated word. Capitals are at least as wide. */
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(/>([AaBb×+ ]+)<\/text>/g, (m, a) => '>' + a.toUpperCase() + '</text>'), where);

/* ===== Genetics worked out again, without the widget's code ===== */
const pairs = (g) => g.match(/../g);
/** All gametes, one for each way of taking one allele of each pair. */
const make = (g) => pairs(g).reduce((out, p) => out.flatMap((x) => [x + p[0], x + p[1]]), ['']);
const kinds = (g) => Array.from(new Set(make(g)));
const child = (a, b) => [...a].map((x, i) => [x, b[i]].sort().join('')).join('');
const cross = (p, q) => make(p).flatMap((a) => make(q).map((b) => child(a, b)));
const look = (g) => (/A/.test(g) ? 'Y' : 'G') + (/B/.test(g) ? 'R' : 'W');
const tally = (p, q) => { const n = { YR: 0, YW: 0, GR: 0, GW: 0 }; cross(p, q).forEach((g) => { n[look(g)]++; }); return Object.values(n); };
const small = (n) => { const g = (a, b) => (b ? g(b, a % b) : a), d = n.reduce(g); return n.map((x) => x / d); };
const seeds = (svg) => Array.from(svg.matchAll(/class="seed" data-p="(\w\w)"/g), (m) => m[1]);
const first = (id, l) => H.numbersIn(H.right(Q[id], l))[0];

test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.ok(S.summary.links.some((l) => l.lesson === 'b9-mendel'));
  assert.ok(S.practice.questions.some((q) => q.kind === 'connect' && q.figure && q.figure.svg));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, !!t.auto]), [['b9dh-t1', true], ['b9dh-t2', true], ['b9dh-t3', false]]);
});

test(ID + ': Mendel’s counts as in his paper, in the figures, the note and the review card', () => {
  const N = { YR: 315, YW: 101, GR: 108, GW: 32 };
  assert.equal(N.YR + N.YW + N.GR + N.GW, 556); assert.match(chain[1].text.vi, /15 cây F₁.*556 hạt/);
  const bars = Array.from(chain[1].svg.matchAll(/class="bar" data-n="(\d+)"[^>]*? width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  assert.deepEqual(bars.map((b) => b[0]), Object.values(N)); assert.deepEqual(seeds(chain[1].svg), Object.keys(N));
  bars.forEach((b) => assert.ok(Math.abs(b[1] - 0.29 * b[0]) < 0.06));
  const parts = (svg) => Array.from(svg.matchAll(/class="part" data-n="(\d+)"[^>]*? width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  const one = parts(chain[2].svg), two = parts(chain[3].svg);
  assert.deepEqual(one.map((p) => p[0]), [N.YR + N.YW, N.GR + N.GW, N.YR + N.GR, N.YW + N.GW]); assert.deepEqual(two.map((p) => p[0]), Object.values(N));
  [one, two].forEach((p) => [0, 2].forEach((i) => { const r = p[i][0] / p[i + 1][0]; assert.ok(r > 2.9 && r < 3.5, 'near 3 : 1'); assert.ok(Math.abs(p[i][1] / p[i + 1][1] - r) < 0.03, 'to scale'); }));
  assert.match(S.why.blocks.find((b) => b.kind === 'tip').text.vi, /gốc của Mendel ghi 101 vàng, nhăn và 108 xanh, trơn/);
  assert.match(S.review.cards[0].back.vi, /315 vàng trơn : 101 vàng nhăn : 108 xanh trơn : 32 xanh nhăn/); assert.match(S.review.cards[0].back.en, /101 Y-wrinkled : 108 G-round/);
  /* no question uses the two numbers on which books differ */
  Object.values(Q).forEach((q) => assert.doesNotMatch(JSON.stringify(q, (k, v) => (k === 'svg' ? undefined : v)), /\b(101|108|416|423|133|140)\b/, q.id));
  assert.ok(fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2500).includes('mendelweb.org'));
});

test(ID + ': rules and cards agree with a full count of the crosses', () => {
  assert.deepEqual(tally('AaBb', 'AaBb'), [9, 3, 3, 1]); assert.equal(new Set(cross('AaBb', 'AaBb')).size, 9);
  assert.match(S.summary.keyPoints[2].text.vi, /16 ô, 9 kiểu gene, 4 kiểu hình/);
  assert.deepEqual(kinds('AaBb'), ['AB', 'Ab', 'aB', 'ab']); assert.deepEqual(small(tally('AaBb', 'aabb')), [1, 1, 1, 1]);
  assert.deepEqual(Array.from(chain[4].svg.matchAll(/class="unit hit"/g)).length, 9); assert.equal(seeds(chain[4].svg).length, 9);
});

test(ID + ': answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const F2 = tally('AaBb', 'AaBb');
    /* c1: A tall, B red; dwarf and red = GR */
    const [n] = H.numbersIn(Q['b9dh-c1'].prompt[l]).filter((x) => x > 16); assert.equal(n, 320);
    assert.deepEqual(Q['b9dh-c1'].options.map((o) => H.numbersIn(o.text[l])[0]), [F2[2] / 16 * n, F2[0] / 16 * n, n / 4, F2[3] / 16 * n]);
    /* p1 */
    const [p, q] = Q['b9dh-p1'].prompt[l].match(/[Aa]{2}[Bb]{2}/g); assert.equal(H.right(Q['b9dh-p1'], l), small(tally(p, q)).join(' : '));
    /* p4 */
    const all = cross('AaBb', 'AaBb'); assert.equal(H.right(Q['b9dh-p4'], l), all.filter((g) => g === 'AaBb').length + '/' + all.length);
    /* p5 */
    const g = Q['b9dh-p5'].prompt[l].match(/(?:[A-Ea-e]{2}){4}/)[0]; assert.equal(first('b9dh-p5', l), kinds(g).length); assert.equal(first('b9dh-p5', l), 8);
    /* a2 */
    const want = H.numbersIn(Q['b9dh-a2'].prompt[l]).find((x) => x === 15);
    assert.deepEqual(Q['b9dh-a2'].options.map((o) => H.numbersIn(o.text[l])[0]), [want * 16 / F2[3], want * 4, want * 16 / F2[1], want * F2[0]]);
    /* a3 */
    assert.ok(H.numbersIn(Q['b9dh-a3'].model[l]).includes(Math.pow(2, 10)));
  });
  /* p3: which yellow, round plant gives half YR, half YW with aabb? */
  const found = ['AABB', 'AABb', 'AaBB', 'AaBb'].filter((g) => { const t = tally(g, 'aabb'); return t[0] === 8 && t[1] === 8; }); assert.deepEqual(found, ['AABb']);
  assert.match(H.right(Q['b9dh-p3'], 'vi'), /^Đồng hợp về màu, dị hợp về dạng/);
  /* c2: P = AAbb x aaBB (A purple, B smooth): new kinds are YR and GW */
  const fresh = ['YR', 'YW', 'GR', 'GW'].filter((k) => ![look('AAbb'), look('aaBB')].includes(k)); assert.deepEqual(fresh, ['YR', 'GW']); assert.equal(H.right(Q['b9dh-c2'], 'vi'), 'Tím, trơn và trắng, nhăn');
  /* a1: A tall, B resists; dwarf and resistant (GR) appears only in F2 of lines 1 and 2 */
  const line = { 1: 'AABB', 2: 'aabb', 3: 'AAbb' }, f1 = (a, b) => cross(line[a], line[b])[0], has = (list) => list.some((g) => look(g) === 'GR');
  assert.deepEqual(Q['b9dh-a1'].options.map((o) => { const [a, b] = o.text.vi.match(/\d/g), x = f1(a, b); return has(/F₂/.test(o.text.vi) ? cross(x, x) : [x]); }), [true, false, false, false]);
  assert.deepEqual(Array.from(Q['b9dh-a1'].figure.svg.matchAll(/data-tall="(\d)"/g), (m) => m[1]), ['1', '0', '1']);
});

test(ID + ': wrong options do not print the answer; no praise; no school-book name', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Correct)/);
  })));
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)), /SGK|Chính xác|Tuyệt vời|cuộn lưỡi|màu mắt/);
});

test(ID + ': rule 91 on every figure; drawn genotypes and seeds agree', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17); figs.forEach(([where, svg]) => rule91(svg, where));
  const [f1, , , , , all, gam, sq, tc, mix] = chain.map((c) => c.svg);
  assert.deepEqual(seeds(f1), ['YR', 'GW', 'YR', 'YR', 'YR', 'YR']); assert.deepEqual(seeds(all), ['YR', 'GR', 'YW', 'GW']);
  assert.deepEqual(Array.from(gam.matchAll(/data-g="(\w\w)"/g), (m) => m[1]).sort(), kinds('AaBb').slice().sort());
  const cells = Array.from(sq.matchAll(/class="box" data-p="(\w\w)".*?>([ABab]{4})<\/text>/g), (m) => [m[1], m[2]]);
  assert.deepEqual(cells.map((c) => c[1]), cross('AaBb', 'AaBb')); cells.forEach((c) => assert.equal(c[0], look(c[1])));
  assert.deepEqual(seeds(tc), kinds('AaBb').map((g) => look(child(g, 'ab')))); assert.deepEqual(seeds(mix), ['YR', 'GW', 'YW', 'GR']);
  assert.deepEqual(seeds(S.hook.figure.svg), ['YR', 'GW', 'YR'], 'the pod keeps its secret');
  assert.deepEqual(seeds(S.summary.figure.svg), ['YR', 'YW', 'GR', 'GW']);
});

/* ===== Widget ===== */
const TASKS = ['b9dh-t1', 'b9dh-t2'];
const model = () => H.mount().model;
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = (pic) => { if (pic) rule91(w.svg(), 'widget'); out.push({ vi: w.says('vi') + (pic ? ' · ' + H.svgWords(w.svg(), 'vi') : ''), en: w.says('en') + (pic ? ' · ' + H.svgWords(w.svg(), 'en') : '') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(true); press(w, 'pick', a); snap(true); }); });
  press(w, 'mode', 2); snap();
  return out;
}

test(ID + ': the old model functions still work', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/punnett-4x4'].model, run = (a, b) => plainCopy(m.punnett(a, b));
  const r = run('AaBb', 'AaBb'); assert.equal(r.total, 16); assert.equal(r.uniqueGenotypes, 9); assert.deepEqual(r.counts, { YR: 9, YW: 3, GR: 3, GW: 1 }); assert.deepEqual(r.ratio, { YR: 9, YW: 3, GR: 3, GW: 1 });
  assert.deepEqual(run('AaBb', 'aabb').ratio, { YR: 1, YW: 1, GR: 1, GW: 1 });
  const f = run('AABB', 'aabb'); assert.deepEqual(f.counts, { YR: 16, YW: 0, GR: 0, GW: 0 }); assert.equal(f.uniqueGenotypes, 1);
});

test(ID + ': the twelve answers follow from the crosses; drawn result agrees and shows only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.MAKE.forEach((c) => { assert.deepEqual(c.options.map((o) => o === kinds(c.plant).join(', ')), c.options.map((_, i) => i === c.answer), c.id); assert.equal(new Set(c.options).size, 3); });
  M.COUNT.forEach((c) => { assert.equal(c.options[c.answer], cross(c.p1, c.p2).filter((g) => look(g) === c.ask).length, c.id); assert.equal(new Set(c.options).size, 3); });
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="gamete"|box hit/); if (gi) assert.doesNotMatch(w.svg(), />[ABab]{4}</); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
  }); });
  assert.deepEqual(w.calls, [], 'opening questions does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi));
    if (gi) { assert.equal((w.svg().match(/box hit/g) || []).length, c.options[c.answer]); assert.deepEqual(Array.from(w.svg().matchAll(/>([ABab]{4})</g), (m) => m[1]), cross(c.p1, c.p2)); }
    else assert.deepEqual(Array.from(w.svg().matchAll(/data-g="(\w\w)"/g), (m) => m[1]), kinds(c.plant));
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { const n = i < 2 ? w.model.GAMES[i].name : w.model.PAINT.name; assert.ok(t.text.vi.includes(n.vi) && t.text.en.includes(n.en)); if (i < 2) assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); });
  [0, 1].forEach((g) => { press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]); assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g])); });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); guess(w, 5, a[5]); [0, 1, 2, 3, 4].forEach((c) => guess(w, c, (a[c] + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []); assert.equal(find(w, 'case', 5).getAttribute('data-mark'), 'ok', 'a right one is kept');
    [0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 1, 2], [2, 1, 0]].forEach((picks) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); }); assert.deepEqual(w.calls, []);
  }));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => { assert.ok(most(answers(g), 3) < model().NEED); assert.ok(most(answers(g).reverse(), 3) < model().NEED); }); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test(ID + ': the table to colour is really checked', () => {
  const w = H.mount(), all = cross('AaBb', 'AaBb'), at = (k) => all.map((g, i) => (look(g) === k ? i : -1)).filter((i) => i >= 0);
  press(w, 'mode', 2); assert.deepEqual(w.role('grid').all((x) => x.tag === 'button').map((b) => b.text('vi')), all);
  const check = () => press(w, 'check', 'check');
  check(); assert.match(w.says('vi'), /chưa chọn ô nào/);
  const [a, b, c] = at('YW'); press(w, 'grid', a); press(w, 'grid', b); check(); assert.match(w.says('vi'), /vẫn còn thiếu/);
  press(w, 'grid', 0); press(w, 'grid', c); check(); assert.match(w.says('vi'), /chọn nhầm/); assert.doesNotMatch(w.says('vi'), /3 ô/);
  press(w, 'grid', 0); check(); assert.match(w.says('vi'), /đã đủ/); press(w, 'grid', a); assert.equal(find(w, 'grid', a).getAttribute('data-mark'), 'YW', 'a finished kind stays');
  press(w, 'brush', 'GR'); all.forEach((_, i) => press(w, 'grid', i)); check(); assert.match(w.says('vi'), /chọn nhầm/); all.forEach((_, i) => { if (look(all[i]) !== 'GR') press(w, 'grid', i); });
  check(); assert.match(w.says('vi'), /Mỗi kiểu có 3 ô trong 16 ô/); assert.deepEqual([at('YW').length, at('GR').length], [3, 3]); assert.deepEqual(w.calls, [], 'the third task is ticked by hand');
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1); press(w, 'mode', 2);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b9dh-p3');
  const early = JSON.stringify([S.hook, S.explore, S.why, S.summary], (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v)) + JSON.stringify(states());
  ['3 : 3 : 1 : 1', 'AaBb × Aabb', 'RrSs', 'cành giâm', 'kháng bệnh', '240', '1 024'].forEach((x) => assert.ok(!early.includes(x), x));
});
