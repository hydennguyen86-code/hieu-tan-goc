'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b9-translation-mutation';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b9tm-c1': 0, 'b9tm-c2': 0, 'b9tm-p1': 0, 'b9tm-p2': 0, 'b9tm-p3': 0, 'b9tm-p4': 0, 'b9tm-p5': 0, 'b9tm-p6': 0, 'b9tm-a1': 0, 'b9tm-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;

/* ===== The complete standard genetic code (NCBI translation table 1), bases in the order U, C, A, G ===== */
const ORDER = 'UCAG', ONE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const THREE = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', '*': 'STOP', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly' };
const CODE = {};
[...ORDER].forEach((a, i) => [...ORDER].forEach((b, j) => [...ORDER].forEach((c, k) => { CODE[a + b + c] = THREE[ONE[16 * i + 4 * j + k]]; })));
const cut = (seq) => seq.match(/.{1,3}/g) || [];
/** Reads from the first letter; stops at a stop codon; an unfinished codon is not read. */
function read(seq) { const out = []; for (const c of cut(seq)) { if (c.length < 3 || CODE[c] === 'STOP') break; out.push(CODE[c]); } return out; }
const toRNA = (template) => template.replace(/[ATGC]/g, (c) => ({ A: 'U', T: 'A', G: 'C', C: 'G' }[c]));
const codons = (svg) => Array.from(svg.matchAll(/class="codon[^"]*" data-c="([A-Z]+)"/g), (m) => m[1]);
const beads = (svg) => Array.from(svg.matchAll(/data-a="([A-Za-z]+)"/g), (m) => m[1]);
const stops = (svg) => (svg.match(/class="stop"/g) || []).length;
/* Amino acid names (Met, Ser…) are the same in both languages; the shared rule takes them for untranslated words. Same width in capitals. */
const NAMES = new RegExp('>(' + Object.values(THREE).filter((x) => x !== 'STOP').join('|') + ')</text>', 'g');
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(NAMES, (m, a) => '>' + a.toUpperCase() + '</text>'), where);

test(ID + ': the code table of this test is the standard one', () => {
  assert.equal(Object.keys(CODE).length, 64);
  assert.deepEqual(Object.keys(CODE).filter((c) => CODE[c] === 'STOP').sort(), ['UAA', 'UAG', 'UGA']);
  assert.equal(new Set(Object.values(CODE)).size, 21);
  assert.deepEqual(['AUG', 'UUU', 'CCC', 'UGG', 'GAG', 'GUG', 'AAA', 'GGC'].map((c) => CODE[c]), ['Met', 'Phe', 'Pro', 'Trp', 'Glu', 'Val', 'Lys', 'Gly']);
});

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
});

/* ===== Every sequence in words ===== */
test(ID + ': statements about codons agree with the full table', () => {
  assert.match(chain[1].text.vi, /^61 codon.*UAA, UAG, UGA/); assert.equal(Object.values(CODE).filter((a) => a !== 'STOP').length, 61);
  const tip = S.why.blocks.find((b) => b.kind === 'tip'); assert.match(tip.text.vi, /toàn chữ U.*UUU ứng với Phe/); assert.equal(CODE.UUU, 'Phe');
  assert.match(chain[10].text.vi, /GAG thành GUG, Glu thành Val/); assert.deepEqual([CODE.GAG, CODE.GUG], ['Glu', 'Val']);
  assert.deepEqual([toRNA('CTC'), toRNA('CAC')], ['GAG', 'GUG'], 'template T replaced by A, as in the T–A to A–T pair change');
  /* no RNA codon printed with T anywhere, except the wrong option of p5 */
  const all = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.deepEqual(Array.from(all.matchAll(/(?<![A-ZÀ-Ỹ])[ACGU]*T[ACGTU]*(?![A-ZÀ-Ỹ])/g), (m) => m[0]).filter((x) => x.length === 3 && x !== 'CAT'), ['GGT', 'GGT']);
});

test(ID + ': answers worked out again from the prompts', () => {
  /* c1: 2 letters, 20 amino acids */
  let len = 1; while (Math.pow(2, len) < 20) len++;
  assert.equal(H.numbersIn(H.right(Q['b9tm-c1'], 'vi'))[0], len);
  let four = 1; while (Math.pow(4, four) < 20) four++; assert.equal(four, 3, 'real life: triplets');
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['b9tm-p1'].prompt[l]); assert.deepEqual(n, [456]); assert.equal(n[0] % 3, 0);
    assert.deepEqual(Q['b9tm-p1'].options.map((o) => H.numbersIn(o.text[l])[0]), [n[0] / 3 - 1, n[0] / 3, n[0] / 3 - 2, n[0]]);
    /* p2 */
    const seq = Q['b9tm-p2'].prompt[l].match(/[ACGU]{3}(?:-[ACGU]{3})+/)[0].replace(/-/g, '');
    assert.deepEqual(read(seq), ['Met', 'Ala']); assert.equal(CODE[cut(seq)[2]], 'STOP'); assert.equal(CODE[cut(seq)[3]], 'Pro');
    assert.match(Q['b9tm-p2'].explain[l], /Met – Ala[,;]/);
    /* p5 */
    const [from, to] = Q['b9tm-p5'].prompt[l].match(/\b[ACGT]{3}\b/g).filter((x) => x !== 'DNA');
    const opts = Q['b9tm-p5'].options.map((o) => o.text[l].match(/[ACGTU]{3}/g).concat(o.text[l].match(/[A-Z][a-z]{2}$/)[0]));
    assert.deepEqual(opts.map((o) => o[0] === toRNA(from) && o[1] === toRNA(to) && CODE[o[1]] === o[2]), [true, false, false, false]);
    assert.equal(CODE[toRNA(from)], CODE[toRNA(to)], 'silent');
  });
});

test(ID + ': c2 and p3 hold for any sequence: 3 lost letters keep the frame, 1 shifts it, earlier means more', () => {
  const seq = 'AUGGCUCAAUGGACUCGUAUUCACGAUCCUAGCUUUGUA', w = cut(seq);
  assert.deepEqual(cut(seq.slice(0, 6) + seq.slice(9)).slice(2), w.slice(3));
  const lose = (p) => { const m = cut(seq.slice(0, p) + seq.slice(p + 1)); return w.filter((c, i) => c !== m[i]).length; };
  assert.ok(lose(4) > lose(33)); assert.ok(lose(4) >= w.length - 2);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]))));
});

test(ID + ': facts: no health promise, no blame, both copies for the disease', () => {
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(S.hook.scenario.vi + S.hook.reveal.vi, /sức khoẻ|sức khỏe|5–6|5 đến 6/);
  assert.doesNotMatch(text, /SGK|bất thường|dị dạng|abnormal|Chính xác!|Chuẩn/);
  assert.match(text, /từ cả bố và mẹ.*không phải lỗi của ai/); assert.match(text, /both parents.*nobody’s fault/);
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /bóng râm.*bác sĩ/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4200);
  ['PMC5539196', 'clinvar', 'medlineplus.gov', 'who.int', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => rule91(svg, where));
});

test(ID + ': sequences drawn in the figures are read right', () => {
  const [size, codes, ribo, fold, , , types, cause, three, shift, sick] = chain.map((c) => c.svg);
  assert.deepEqual([4, 16, 64].map((n) => (size.match(new RegExp('class="n' + n + '"', 'g')) || []).length), [4, 4 * 4, 4 * 4 * 4]);
  assert.equal((size.match(/class="n64"[^>]*fill="#fbbf24"/g) || []).length, 20);
  assert.deepEqual(codons(codes).map((c) => CODE[c]), beads(codes).concat('STOP')); assert.equal(stops(codes), 1);
  /* ribosome: 4 codons, then 2 anticodons; antiparallel pairing drawn letter above letter */
  const r = codons(ribo); assert.deepEqual(r.slice(4).map((a) => a.replace(/./g, (c) => ({ A: 'U', U: 'A', G: 'C', C: 'G' }[c]))), r.slice(1, 3)); assert.deepEqual(beads(ribo), r.slice(0, 3).map((c) => CODE[c]));
  assert.deepEqual(codons(fold).map((c) => CODE[c]), ['His', 'Phe', 'STOP']); assert.deepEqual(beads(fold), ['Met', 'His', 'Phe']);
  /* three results of one swap */
  const t = codons(three), diff = (a, b) => [...a].filter((x, i) => x !== b[i]).length;
  t.slice(1).forEach((c) => assert.equal(diff(t[0], c), 1)); assert.deepEqual(t.map((c) => CODE[c]), ['Leu', 'Leu', 'Ser', 'STOP']); assert.deepEqual(beads(three), ['Leu', 'Leu', 'Ser']);
  /* fourth letter lost */
  const s = codons(shift), before = s.slice(0, 4).join(''), after = s.slice(4).join('');
  assert.equal(before.slice(0, 3) + before.slice(4), after); assert.deepEqual(beads(shift), read(before).concat(read(after)));
  assert.deepEqual(codons(sick).map((c) => CODE[c]), beads(sick));
  /* base pairs: A–T and G–C in every drawn pair; three kinds of change */
  const letters = (svg) => Array.from(svg.matchAll(/class="pair" x="(\d+)" y="(\d+)"[^>]*\/>.*?>([ATGC])<\/text><\/g>.*?>([ATGC])<\/text>/g), (m) => ({ x: +m[1], y: +m[2], p: m[3] + m[4] }));
  letters(types).concat(letters(cause)).forEach((m) => assert.ok(['AT', 'TA', 'GC', 'CG'].includes(m.p), m.p));
  const panel = (left, top) => letters(types).filter((m) => (m.x < 200) === left && (m.y < 150) === top).map((m) => m.p[0]).join('');
  assert.deepEqual([panel(true, true), panel(false, true), panel(true, false), panel(false, false)], ['GACT', 'GGCT', 'GTACT', 'GCT']);
  /* summary: template, mRNA, chain */
  const sum = S.summary.figure.svg, c = codons(sum); assert.deepEqual(c.slice(0, 4).map(toRNA), c.slice(4)); assert.deepEqual(read(c.slice(4).join('')), beads(sum)); assert.equal(CODE[c[7]], 'STOP'); assert.equal(stops(sum), 1);
  /* p2 shows the wrong work without the stop sign; p5 shows two true rows of the table */
  assert.deepEqual(codons(Q['b9tm-p2'].figure.svg), ['AUG', 'GCA', 'UGA', 'CCU']); assert.equal(stops(Q['b9tm-p2'].figure.svg), 0);
  const cells = Array.from(Q['b9tm-p5'].figure.svg.matchAll(/class="cell".*?>([ACGU]{3})<\/text>/g), (m) => CODE[m[1]]);
  assert.deepEqual(cells, Array(4).fill('Gly').concat(Array(4).fill('Pro')));
});

/* ===== Widget ===== */
const TASKS = ['b9tm-t1', 'b9tm-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function change(c) { return c.seq.slice(0, c.pos) + (c.kind === 'del' ? '' : c.base) + c.seq.slice(c.kind === 'ins' ? c.pos : c.pos + 1); }
function states() {
  const w = H.mount(), out = [], snap = () => { rule91(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': model.mutate keeps its first version', () => {
  const m = load({ lessons: [ID] }).KL.widgets[ID + '/point-mutation'].model, run = (k) => plainCopy(m.mutate('AUGCCCGAA', k, 3));
  const sub = run('sub'), ins = run('ins'), del = run('del');
  assert.equal(sub.original, 'AUGCCCGAA'); assert.equal(sub.mutated.length, 9); assert.equal(sub.frameshift, false); assert.deepEqual(sub.affectedCodonIndices, [1]);
  assert.equal(ins.mutated.length, 10); assert.equal(ins.frameshift, true); assert.equal(ins.origCodons[0], ins.mutCodons[0]); assert.ok(ins.affectedCount >= 2);
  assert.equal(del.mutated.length, 8); assert.equal(del.frameshift, true); assert.equal(del.mutCodons.length, 2); assert.ok(del.affectedCount >= 2);
});

test(ID + ': widget table and all twelve answers follow from the standard code', () => {
  const m = model(), M = plainCopy(m);
  Object.keys(M.TABLE).forEach((c) => assert.equal(M.TABLE[c] || 'STOP', CODE[c], c));
  M.SWAPS.forEach((c) => {
    const a = read(c.seq), b = read(change(c));
    assert.equal(c.seq.length, 15); assert.equal(c.seq.slice(0, 3), 'AUG'); assert.equal(CODE[c.seq.slice(-3)], 'STOP'); assert.equal(a.length, 4); assert.notEqual(c.seq[c.pos], c.base);
    const kind = b.length < a.length ? 'stop' : a.join() === b.join() ? 'same' : 'change';
    if (kind === 'change') assert.equal(a.filter((x, i) => x !== b[i]).length, 1);
    assert.equal(c.options[c.answer], kind, c.id); assert.equal(m.after(c), change(c));
  });
  M.SHIFTS.forEach((c) => {
    assert.equal(c.seq.length, 12); assert.equal(read(c.seq).length, 4); assert.equal(m.after(c), change(c));
    assert.deepEqual(c.options.map((o) => o === read(change(c)).join(' – ')), c.options.map((_, i) => i === c.answer), c.id);
    assert.equal(new Set(c.options).size, 3);
  });
  /* the reason names real codons with their real meaning */
  M.SWAPS.concat(M.SHIFTS).forEach((c) => c.why.vi.match(/[ACGU]{3}/g).forEach((x) => assert.ok(cut(c.seq).concat(cut(change(c))).includes(x), c.id + ' ' + x)));
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.ok(g.cases.filter((c) => c.answer === k).length < M.NEED)); });
  Object.keys(M.KINDS).forEach((k) => assert.ok(M.SWAPS.filter((c) => c.options[c.answer] === k).length < M.NEED));
});

test(ID + ': the picture shows both rows right, and the new row only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.match(w.svg(), /class="blank"/); assert.deepEqual(codons(w.svg()), cut(c.seq)); assert.deepEqual(beads(w.svg()), read(c.seq));
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      const listed = Array.from(w.role('table').text('vi').matchAll(/([ACGU]{3}) (?:là ([A-Z][a-z]{2})|báo dừng)/g));
      assert.deepEqual(listed.map((x) => x[1]), Array.from(new Set(cut(c.seq).concat(cut(change(c)).filter((x) => x.length === 3)))).sort());
      listed.forEach((x) => assert.equal(x[2] || 'STOP', CODE[x[1]], c.id + ' ' + x[0]));
    });
  });
  assert.deepEqual(w.calls, [], 'opening pieces does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer); const n = change(c), all = cut(c.seq).concat(cut(n));
      assert.doesNotMatch(w.svg(), /class="blank"/); assert.deepEqual(codons(w.svg()), all, 'left-over letters are drawn too'); assert.deepEqual(beads(w.svg()), read(c.seq).concat(read(n)));
      const hot = Array.from(w.svg().matchAll(/class="codon hot" data-c="([A-Z]+)"/g), (x) => x[1]), a = cut(c.seq);
      assert.deepEqual(hot, cut(n).filter((x, k) => x !== a[k]));
      if (gi === 0) assert.equal(hot.length, 1);
    });
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 đoạn/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the piece; all wrong finishes nothing and is never stuck', () => {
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
  /* c1 and c2 hold only counts below 21 (2 kinds of letter, 20 amino acids; 3 pairs, 1 pair): the same small numbers elsewhere mean nothing */
  H.checkSeenBefore(lesson, states(), 'b9tm-c2', (scene, id) => id === 'b9tm-c1' || id === 'b9tm-c2');
  /* sequences of the questions are not used earlier */
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['UGA-CCU', 'GGU', 'CCG', '151 amino', 'aflatoxin', 'gamma', 'cẩm tú cầu'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
