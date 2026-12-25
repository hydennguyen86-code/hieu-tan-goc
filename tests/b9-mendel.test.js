'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-mendel';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'check-gamete': 0, 'unknown-yellow': 0, hidden: 0, 'test-cross': 0, ratio: 0, 'b9-men-whatif-parent-dominant': 0, green: 0, sample: 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
/** Offspring counted here, not with the widget's own function: pairs of one allele from each parent. */
function offspring(a, b) {
  const n = { AA: 0, Aa: 0, aa: 0 };
  for (const x of a) for (const y of b) n[x === y ? x + y : 'Aa']++;
  return n;
}
const seeds = (svg) => Array.from(svg.matchAll(/class="seed" data-g="([^"]+)"/g), (m) => m[1]);
const count = (svg, re) => (svg.match(re) || []).length;
/* The genotype aa is the same in both languages; the shared rule takes it for an untranslated word. Same width in capitals. */
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(/>aa<\/text>/g, '>AA</text>').replace(/>(AA|Aa) × aa<\/text>/g, '>$1 × AA</text>'), where);
/* Pictures written by hand; photos from <anh-ai> carry no labels. */
const drawn = () => H.allSvgs(lesson).filter(([, svg]) => !/<image /.test(svg));

/* ===== Lesson data ===== */
test(ID + ': version 6, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 6);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q).sort(), Object.keys(PLACES).sort());
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['b7-reproduction', 'm7-probability']);
});

test(ID + ': each parent gives one allele (old checks of model.cross)', () => {
  const { cross, kindOf } = load({ lessons: [ID] }).KL.widgets[ID + '/cross-lab'].model, G = ['AA', 'Aa', 'aa'];
  G.forEach((a) => G.forEach((b) => {
    const r = cross(a, b), n = offspring(a, b);
    assert.deepEqual({ ...r.counts }, n); assert.equal(r.yellow, n.AA + n.Aa); assert.equal(r.green, n.aa);
    assert.equal(kindOf(a, b), { 4: 'all', 3: 'three', 2: 'half', 0: 'none' }[n.AA + n.Aa]);
  }));
  assert.deepEqual(offspring('AA', 'aa'), { AA: 0, Aa: 4, aa: 0 });
  assert.deepEqual(offspring('Aa', 'Aa'), { AA: 1, Aa: 2, aa: 1 });
});

test(ID + ': Mendel’s numbers (1866) are right wherever they are printed, and the source is named', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8');
  ['PMC5068836', 'mendelweb.org', '2026-12-25'].forEach((s) => assert.ok(src.slice(0, 2600).includes(s), s));
  assert.equal(6022 + 2001, 8023); assert.equal(5474 + 1850, 7324);
  assert.equal((6022 / 2001).toFixed(2), '3.01'); assert.equal((5474 / 1850).toFixed(2), '2.96');
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(H.numbersIn(S.hook.scenario[l]), [258, 8023]); assert.deepEqual(H.numbersIn(S.hook.reveal[l]), [2001]);
    assert.ok(H.numbersIn(chain[6].text[l]).includes(3.01));
    assert.deepEqual(H.numbersIn(chain[5].text[l]).slice(-4), [20, 19, 32, 1]);
  });
  assert.ok(Math.abs(2001 / 8023 - 1 / 4) < 0.001, 'hook: about one quarter');
});

test(ID + ': answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const nums = (o) => H.numbersIn(o.text ? o.text[l] : o);
    /* 400 pollen grains of an Aa plant: half and half */
    const [pollen] = nums(Q['check-gamete'].prompt[l]);
    assert.deepEqual(nums(Q['check-gamete'].options[0]), [pollen / 2, pollen / 2]);
    /* 7 seeds, 6 yellow and 1 green, tester aa: which genotype can give this at all? */
    const [all, yellow, green] = nums(Q['unknown-yellow'].prompt[l]); assert.equal(all, yellow + green); assert.ok(yellow > 0 && green > 0);
    assert.deepEqual(['AA', 'Aa'].filter((g) => offspring(g, 'aa').aa > 0), ['Aa']); assert.match(H.right(Q['unknown-yellow'], l), /Aa$/);
    /* 200 seeds of Aa × aa */
    const [total] = nums(Q['test-cross'].prompt[l]);
    assert.deepEqual(Q['test-cross'].options.map((o) => nums(o)[0]), [total * offspring('Aa', 'aa').aa / 4, total * offspring('Aa', 'Aa').aa / 4, total * 3 / 4]);
    /* AA × Aa */
    const n = offspring('AA', 'Aa'); assert.deepEqual(n, { AA: 2, Aa: 2, aa: 0 });
    assert.equal(H.right(Q['b9-men-whatif-parent-dominant'], l), n.AA / 2 + ' AA : ' + n.Aa / 2 + ' Aa');
  });
  /* only aa breeds true among plants from green seeds; among yellow ones Aa does not */
  assert.deepEqual(offspring('aa', 'aa'), { AA: 0, Aa: 0, aa: 4 }); assert.ok(offspring('Aa', 'Aa').aa > 0); assert.equal(offspring('AA', 'AA').aa, 0);
});

test(ID + ': sample: half green is quite possible with 8 seeds and practically impossible with 800', () => {
  const tail = (n, k) => { let p = 0, lg = (m) => { let s = 0; for (let i = 2; i <= m; i++) s += Math.log(i); return s; }; for (let i = k; i <= n; i++) p += Math.exp(lg(n) - lg(i) - lg(n - i) + i * Math.log(0.25) + (n - i) * Math.log(0.75)); return p; };
  const N = Array.from(H.svgWords(Q.sample.figure.svg, 'vi').matchAll(/đếm (\d+) hạt/g), (m) => +m[1]); assert.deepEqual(N, [8, 800]);
  assert.ok(tail(N[0], N[0] / 2) > 0.1); assert.ok(tail(N[1], N[1] / 2) < 1e-20);
  const w = Array.from(Q.sample.figure.svg.matchAll(/class="half"[^>]*width="(\d+)"/g), (m) => +m[1]); assert.equal(new Set(w).size, 1); assert.equal(w.length, 4);
  assert.match(H.right(Q.sample, 'vi'), /Bình/);
});

test(ID + ': feedback: wrong options do not print the answer, right ones do not start with praise; no human trait as an example', () => {
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct|Yes)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
  })));
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /SGK|cuộn lưỡi|dái tai|tongue|earlobe|nhóm máu/);
  assert.match(text, /mắt ở người do nhiều gene/); assert.match(text, /thụ tinh là một lần may rủi riêng, không bù/);
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every drawn figure', () => {
  H.rule91Negatives();
  const figs = drawn(); assert.ok(figs.length >= 19, String(figs.length));
  figs.forEach(([where, svg]) => rule91(svg, where));
});

test(ID + ': seeds, gametes and bars in the pictures have the right counts and colours', () => {
  const [f1, f2, split, square, three, few, many, , meet, cross] = chain.map((c) => c.svg);
  assert.deepEqual(seeds(f1), ['AA', 'aa', 'Aa']);
  H.allSvgs(lesson).forEach(([w, svg]) => Array.from(svg.matchAll(/class="seed" data-g="([^"]+)"[^>]*fill="([^"]+)"/g)).forEach((m) => assert.ok(m[1] === '?' || (m[1] === 'aa') === (m[2] === '#84cc16'), w + ' ' + m[1])));
  /* bars: one scale for all four counts */
  const bars = Array.from(f2.matchAll(/class="bar" data-n="(\d+)"[^>]*? width="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  assert.deepEqual(bars.map((b) => b[0]), [6022, 2001, 5474, 1850]); bars.forEach(([n, w]) => assert.ok(Math.abs(w / n - bars[0][1] / bars[0][0]) < 1e-4));
  assert.deepEqual(['A', 'a'].map((a) => count(split, new RegExp('class="gamete" data-a="' + a + '"', 'g'))), [3, 3]);
  const n = offspring('Aa', 'Aa'); [square, three].forEach((svg) => Object.keys(n).forEach((g) => assert.equal(seeds(svg).filter((x) => x === g).length, n[g], g)));
  assert.deepEqual([count(few, /class="ydot"/g), count(few, /class="gdot"/g)], [20 + 32, 19 + 1]);
  const part = Array.from(many.matchAll(/class="share"[^>]*? width="([\d.]+)"/g), (m) => +m[1]); assert.ok(Math.abs(part[0] / (part[0] + part[1]) - 6022 / 8023) < 1e-3);
  const mark = +many.match(/class="mark" d="M([\d.]+)/)[1]; assert.equal((mark - 20) / (part[0] + part[1]), 0.75);
  assert.deepEqual(seeds(meet), ['Aa', 'aa']);
  const o = seeds(cross); assert.deepEqual(o, ['Aa', 'Aa', 'Aa', 'Aa', 'Aa', 'Aa', 'aa', 'aa']);
  assert.deepEqual(seeds(S.summary.figure.svg), ['AA', 'aa', 'Aa', 'AA', 'Aa', 'Aa', 'aa']);
});

test('nguồn mở đợt 3: AA × Aa; the square leaves all four cells as "?"', () => {
  const svg = Q['b9-men-whatif-parent-dominant'].figure.svg;
  assert.equal(count(svg, /class="men-cell"/g), 4); assert.equal(count(svg, />\?<\/text>/g), 4);
  const at = (c) => Array.from(svg.matchAll(new RegExp('<g class="' + c + '"><circle class="gamete" data-a="(\\w)"', 'g')), (m) => m[1]);
  assert.deepEqual(at('men-top'), ['A', 'A']); assert.deepEqual(at('men-side'), ['A', 'a']); assert.deepEqual(seeds(svg), []);
});

test(ID + ': the two photos still belong to questions about yellow and green seeds', () => {
  assert.match(Q['unknown-yellow'].figure.svg, /yellow-pea-seeds\.jpg/); assert.match(Q['unknown-yellow'].prompt.vi, /hạt vàng giống trong hình/);
  assert.match(Q.green.figure.svg, /yellow-and-green-peas\.jpg/); assert.match(Q.green.prompt.vi, /hạt vàng, hạt xanh trên thớt/);
});

/* ===== Widget ===== */
const TASKS = ['first', 'second'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
const inBoxes = (svg) => Array.from(svg.matchAll(/class="cell" data-g="([^"]+)"/g), (m) => m[1]);
function states() {
  const w = H.mount(), out = [], snap = () => { rule91(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': all twelve widget answers follow from the crosses; exactly one option fits', () => {
  const M = plainCopy(model()), share = { all: 1, three: 0.75, half: 0.5, none: 0 };
  M.GAMES[0].cases.forEach((c) => {
    const n = offspring(...c.p), d = (n.AA + n.Aa) / 4;
    assert.deepEqual(c.options.map((o) => share[o] === d), c.options.map((_, i) => i === c.answer), c.id);
  });
  M.GAMES[1].cases.forEach((c) => {
    const d = c.n[0] / (c.n[0] + c.n[1]), total = c.n[0] + c.n[1]; assert.ok(total > 150);
    /* within 2 standard deviations of the right cross, more than 7 away from the others */
    const z = c.options.map((o) => { const n = offspring(...o.split(' × ')), p = (n.AA + n.Aa) / 4, sd = Math.sqrt(p * (1 - p) / total); return sd ? Math.abs(d - p) / sd : d === p ? 0 : Infinity; });
    z.forEach((v, i) => assert.ok(i === c.answer ? v < 2 : v > 7, c.id + ' ' + c.options[i] + ' ' + v));
  });
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); g.cases.forEach((c) => assert.equal(new Set(c.options).size, 3)); });
  /* the cross of a later question is never used */
  M.GAMES.forEach((g) => g.cases.forEach((c) => assert.notEqual((c.p || c.options[c.answer].split(' × ')).slice().sort().join(), 'AA,Aa')));
});

test(ID + ': the picture hides gametes and boxes until the guess, then shows the true ones', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => { press(w, 'case', i); assert.deepEqual(inBoxes(w.svg()), ['?', '?', '?', '?']); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); if (gi) assert.doesNotMatch(w.svg(), /class="parent" data-g="[Aa]/); });
  });
  assert.deepEqual(w.calls, [], 'opening questions does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer);
      const p = c.p || c.options[c.answer].split(' × '), n = offspring(...p), b = inBoxes(w.svg());
      Object.keys(n).forEach((k) => assert.equal(b.filter((x) => x === k).length, n[k], c.id));
      assert.ok(w.says('vi').includes(c.why.vi) && w.says('en').includes(c.why.en));
      const row = H.svgWords(w.svg(), 'vi').split(' · ').slice(-3); assert.deepEqual(row, c.n ? [String(c.n[0]), ':', String(c.n[1])] : [String(n.AA + n.Aa), ':', String(n.aa)]);
    });
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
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
  H.checkSeenBefore(lesson, states(), 'hidden');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
