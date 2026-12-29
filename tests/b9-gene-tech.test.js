'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-gene-tech';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b9gt-c1': 2, 'b9gt-c2': 0, 'b9gt-p2': 1, 'b9gt-p3': 3, 'b9gt-p4': 2, 'b9gt-p5': 0, 'b9gt-p6': 3, 'b9gt-a1': 1, 'b9gt-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const COMP = { A: 'T', T: 'A', G: 'C', C: 'G' };
const comp = (s) => [...s].map((c) => COMP[c]).join('');
const words = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((k) => assert.ok(Object.values(PLACES).filter((p) => p === k).length >= 2, 'place ' + k));
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'b9gt-' + x));
  assert.equal(S.hook.answer, 1); assert.equal(S.review.cards.length, 5);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2); assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  const kinds = Object.values(Q).map((q) => q.kind); ['find-error', 'what-if', 'compute'].forEach((k) => assert.ok(kinds.includes(k), k));
});

test(ID + ': numeric answer worked out again; common errors are not the answer', () => {
  const p = Q['b9gt-p1'];
  ['vi', 'en'].forEach((l) => { const n = H.numbersIn(p.prompt[l]).filter((x) => x > 1); assert.deepEqual(n.slice(), [10000, 2000000]); assert.equal(n[1] / n[0], p.answer); });
  assert.equal(p.commonErrors[1].value, 2000000 - p.answer); p.commonErrors.forEach((c) => assert.notEqual(c.value, p.answer));
});

test(ID + ': wrong-option feedback does not print the right option; the right one does not repeat the app’s praise', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Correct)\b/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
  })));
});

test(ID + ': facts carry a date and a source; ethics has no forced side', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5000);
  ['2026-12-26', '15/2018/NĐ-CP', '15/2026/NQ-CP', '356/2025/NĐ-CP', 'pnas.0405154101', 'who.int', '100-years-insulin', 'PMC8152450'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(S.why.blocks.find((b) => b.kind === 'tip').text.vi, /năm 2026.*trên 5%.*miễn/);
  assert.match(Q['b9gt-a3'].explain.vi, /không có một đáp án duy nhất/); assert.match(Q['b9gt-a3'].model.vi, /“chưa đồng ý” cũng hợp lí/);
  assert.doesNotMatch(words, /SGK|Kết nối tri thức|Chính xác!/);
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /đừng nuôi vi khuẩn.*bác sĩ kê/);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); });
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': the figures are right: same codon, staggered cut, one cell in fifteen, order of steps', () => {
  const [, code, cutFig, join, enter, plate] = chain.map((c) => c.svg);
  assert.deepEqual(Array.from(code.matchAll(/data-c="([A-Z]+)"/g), (m) => m[1]), ['GAA', 'GAA']);   // GAA = Glu, standard code
  assert.deepEqual(Array.from(code.matchAll(/data-a="([A-Z]+)"/g), (m) => m[1]), ['GLU', 'GLU']);
  /* letters by row and column: two full strands, then left and right pieces */
  const b = Array.from(cutFig.matchAll(/data-b="([ATGC])" x="(\d+)" y="(\d+)"/g), (m) => ({ b: m[1], x: +m[2], y: +m[3] }));
  const line = (y) => b.filter((c) => c.y === y).sort((p, r) => p.x - r.x), str = (y) => line(y).map((c) => c.b).join('');
  assert.equal(str(24), 'GAATTC'); assert.equal(str(54), comp('GAATTC')); assert.equal(str(140), 'GAATTC'); assert.equal(str(170), comp('GAATTC'));
  const gap = (y) => { const c = line(y); return c.findIndex((v, i) => i && v.x - c[i - 1].x > 28); };
  assert.deepEqual([gap(140), gap(170)], [1, 5]); assert.equal([...str(24)].reverse().join(''), comp(str(24)), 'palindrome: both hanging ends fit');
  assert.match(cutFig, new RegExp('class="cut" d="M' + (116 + 28) + ',12 V54 H' + (116 + 5 * 28) + ' V96"'));
  assert.equal((join.match(/class="gene"/g) || []).length, 2);
  assert.equal((enter.match(/class="cell"/g) || []).length, 15); assert.equal((enter.match(/class="gene"/g) || []).length, 1);
  assert.equal((plate.match(/class="colony"/g) || []).length, 5);
  assert.deepEqual(H.svgWords(S.summary.figure.svg, 'vi').match(/\d/g), ['1', '2', '3', '4', '5']);
});

test(ID + ': p3: only the right enzyme opens the plasmid, cuts both sides and spares the gene', () => {
  const svg = Q['b9gt-p3'].figure.svg, rows = Array.from(svg.matchAll(/<g class="enzyme" data-e="(\w)" data-p="(\d)" data-d="([\d ]+)">(.*?)<\/g>(?=<g class="enzyme"|<\/svg>)/g));
  assert.equal(rows.length, 4);
  const good = rows.map((r) => {
    const g = r[4].match(/class="gene" x="(\d+)" y="[\d.]+" width="(\d+)"/), l = +g[1], e = l + +g[2], cuts = Array.from(r[4].matchAll(/class="mark" d="M(\d+),/g), (m) => +m[1]);
    assert.deepEqual(cuts, r[3].split(' ').map((d) => 174 + +d));
    return r[2] === '1' && cuts.some((x) => x < l) && cuts.some((x) => x > e) && !cuts.some((x) => x > l && x < e);
  });
  assert.deepEqual(good, [false, false, false, true]);
  rows.forEach((r, i) => assert.ok(Q['b9gt-p3'].options[i].text.vi.endsWith(r[1])));
});

/* ===== Widget ===== */
const TASKS = ['b9gt-t1', 'b9gt-t2'], NEED = 4;
const model = () => H.mount().model;
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  const x = H.mount(); answers(0).forEach((a, c) => { guess(x, c, (a + 1) % 3); H.checkRule91Svg(x.svg(), 'widget, wrong'); });
  return out;
}

test(ID + ': ends: real cutting places; exactly one option pairs in all four places', () => {
  /* EcoRI, BamHI, HindIII, XbaI, NcoI, XhoI: all cut after the first letter and leave four letters */
  const M = plainCopy(model());
  assert.deepEqual(M.ENDS.map((c) => c.site), ['GAATTC', 'GGATCC', 'AAGCTT', 'TCTAGA', 'CCATGG', 'CTCGAG']);
  M.ENDS.forEach((c) => {
    assert.equal([...c.site].reverse().join(''), comp(c.site)); assert.equal(c.hang, comp(c.site.slice(1, 5)));
    assert.deepEqual(c.options.map((o) => comp(o) === c.hang), c.options.map((_, i) => i === c.answer), c.id);
    assert.equal(new Set(c.options).size, 3); assert.ok(c.options.includes(c.hang), 'copying the letters is a wrong option');
  });
});

test(ID + ': plates: the six results follow from who has the resistance gene', () => {
  const M = plainCopy(model());
  M.PLATES.forEach((c) => {
    const share = { no: 0, plain: 0, res: 1e-5, all: 1 }[c.mix], alive = c.anti ? share : 1;
    assert.equal(c.options[c.answer], alive === 0 ? 'none' : alive === 1 ? 'full' : 'few', c.id);
    assert.deepEqual(c.options.slice().sort(), ['few', 'full', 'none']);
    assert.equal(/không có kháng sinh/.test(c.say.vi), !c.anti); assert.equal(/no antibiotic/.test(c.say.en), !c.anti);
  });
  assert.equal(M.NEED, NEED); M.GAMES.forEach((g) => assert.equal(g.cases.length, 6));
  ['none', 'few', 'full'].forEach((k) => assert.ok(M.PLATES.filter((c) => c.options[c.answer] === k).length < NEED));
});

test(ID + ': the result is drawn only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => { press(w, 'case', i); assert.match(w.svg(), /class="blank"/); assert.doesNotMatch(w.svg(), /class="(piece|colony|lawn)"/); assert.ok(!w.says('vi').includes(c.why.vi)); }); });
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer); const s = w.svg(), n = (k) => (s.match(new RegExp('class="' + k + '"', 'g')) || []).length;
      assert.equal(n('blank'), 0); assert.ok(w.says('vi').includes(c.why.vi) && w.says('en').includes(c.why.en));
      if (gi === 0) assert.deepEqual([n('piece'), n('fit'), n('miss')], [4, 4, 0]);
      else assert.deepEqual([n('colony') > 0, n('lawn') > 0], [c.options[c.answer] === 'few', c.options[c.answer] === 'full']);
    });
  });
  const x = H.mount(); guess(x, 0, 1); assert.equal((x.svg().match(/class="miss"/g) || []).length, 4);
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 ca/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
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
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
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
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, 1); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b9gt-p5');
  const text = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = text([S.hook, S.explore, S.why, S.summary]) + text(states());
  ['khép lại', 'nhóm so sánh', 'bể nước biển', '200 khuẩn', 'nước bọt', 'khoai tây', 'chuột'].forEach((x) => assert.ok(!early.includes(x), x));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < NEED)); assert.notDeepEqual(answers(0), answers(1)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
