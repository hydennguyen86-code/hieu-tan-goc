'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-blood-groups';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8bg-c1': 2, 'b8bg-c2': 0, 'b8bg-p2': 3, 'b8bg-p3': 1, 'b8bg-p4': 0, 'b8bg-p5': 3, 'b8bg-a1': 2, 'b8bg-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));

/* ===== The ABO system written out again, independent of the widget ===== */
const AG = { A: 'A', B: 'B', AB: 'AB', O: '' }, GROUPS = Object.keys(AG);
const absent = (has, all) => [...(all || 'AB')].filter((k) => !has.includes(k));
const fits = (patientHas, donorHas, all) => absent(patientHas, all).every((k) => !donorHas.includes(k));
const typed = (a, b) => GROUPS.find((g) => AG[g].includes('A') === a && AG[g].includes('B') === b);
/* "anti-A" and "anti-B" are the same in both languages; the shared rule takes them for untranslated words. Same width in capitals. */
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(/>anti-([AB])<\/text>/g, '>ANTI-$1</text>'), where);
const count = (svg, re) => (svg.match(re) || []).length;
/** Every drawn red cell carries just the antigens of its group. */
function cellsOK(svg, where) {
  const all = Array.from(svg.matchAll(/<g class="cell" data-g="(A|B|AB|O)">([\s\S]*?)<\/g>/g));
  all.forEach((m) => assert.equal(Array.from(new Set(Array.from(m[2].matchAll(/data-k="(\w)"/g), (x) => x[1]))).sort().join(''), AG[m[1]], where + ' cell ' + m[1]));
  return all.map((m) => m[1]);
}
const drops = (svg) => Array.from(svg.matchAll(/class="drop" data-s="(\w+)"/g), (m) => m[1]);

test(ID + ': version 1, valid, right options in their places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'b8bg-' + x));
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'b8bg-r' + n));
});

test(ID + ': the rule worked out here equals Circular 26/2013, Art. 44, for red cells and for plasma', () => {
  const red = GROUPS.map((p) => GROUPS.filter((d) => fits(AG[p], AG[d])).join());
  assert.deepEqual(red, ['A,O', 'B,O', 'A,B,AB,O', 'O']);
  const plasma = GROUPS.map((p) => GROUPS.filter((d) => absent(AG[d]).every((k) => !AG[p].includes(k))).join());
  assert.deepEqual(plasma, ['A,AB', 'B,AB', 'AB', 'A,B,AB,O']);
});

test(ID + ': answers worked out again from the prompts', () => {
  assert.equal(fits(AG.A, AG.AB), false, 'hook');
  ['vi', 'en'].forEach((l) => {
    /* c2: the anti-A drop is even, anti-B unknown */
    const could = GROUPS.filter((g) => !AG[g].includes('A'));
    assert.deepEqual(Q['b8bg-c2'].options.map((o) => could.every((g) => new RegExp('\\b' + g + '\\b').test(o.text[l])) && !/\bA\b|\bAB\b/.test(o.text[l])), [true, false, false, false]);
    /* p1 */
    const [a, b, ab, o] = H.numbersIn(Q['b8bg-p1'].prompt[l].replace(/^.*?:/, '')), stock = { A: a, B: b, AB: ab, O: o };
    assert.deepEqual(stock, { A: 7, B: 5, AB: 4, O: 8 });
    const n = GROUPS.filter((d) => fits(AG.B, AG[d])).reduce((s, d) => s + stock[d], 0);
    assert.equal(Q['b8bg-p1'].answer, n); assert.match(Q['b8bg-p1'].explain[l], new RegExp(b + ' \\+ ' + o + ' = ' + n));
    assert.deepEqual(Q['b8bg-p1'].commonErrors.map((e) => e.value), [b, b + ab, ab + b + o, a + b + ab + o]);
    /* p2: three antigens; what the person has is read from the option */
    const has = Q['b8bg-p2'].options.map((x) => Array.from(x.text[l].matchAll(/\b[ABX]\b/g), (m) => m[0]).join(''));
    assert.deepEqual(has, ['AB', 'BX', '', 'ABX']); assert.deepEqual(has.map((x) => fits(x, 'AX', 'ABX')), [false, false, false, true]);
    /* p3: antibodies of the bag against the patient's cells */
    const bags = Q['b8bg-p3'].options.slice(0, 3).map((x) => x.text[l].match(/\b(AB|A|B|O)\b/)[0]);
    assert.deepEqual(bags.map((d) => !absent(AG[d]).includes('A')), [false, true, false]);
    /* a1: patient-bag pairs */
    Q['b8bg-a1'].options.forEach((x) => {
      const p = Array.from(x.text[l].matchAll(/\b(AB|A|B|O)\b/g), (m) => m[0]); assert.deepEqual([p[0], p[2], p[4]], ['O', 'A', 'AB']); assert.deepEqual([p[1], p[3], p[5]].sort(), ['A', 'B', 'O']);
      assert.equal([0, 2, 4].every((i) => fits(AG[p[i]], AG[p[i + 1]])), !!x.correct, x.text[l]);
    });
    /* a2: only one kind of cells is safe for all four groups */
    assert.deepEqual(GROUPS.filter((d) => GROUPS.every((p) => fits(AG[p], AG[d]))), ['O']); assert.match(H.right(Q['b8bg-a2'], l), /\bO\b/);
  });
  assert.equal(new Set([13, ...Q['b8bg-p1'].commonErrors.map((e) => e.value)]).size, 5);
});

test(ID + ': p4 and p5 are read from their pictures', () => {
  const four = drops(Q['b8bg-p4'].figure.svg); assert.deepEqual(four, ['smooth', 'clump']); assert.equal(typed(false, true), 'B'); assert.match(Q['b8bg-p4'].explain.vi, /nhóm B\.$/);
  const d = drops(Q['b8bg-p5'].figure.svg).map((s) => s === 'clump'); assert.equal(d.length, 4);
  const agree = GROUPS.filter((g) => AG[g].includes('A') === d[0] && AG[g].includes('B') === d[1] && absent(AG[g]).includes('A') === d[2] && absent(AG[g]).includes('B') === d[3]);
  assert.deepEqual(agree, [], 'no group fits all four drops'); assert.equal(typed(d[0], d[1]), 'A');
});

test(ID + ': wrong-option feedback does not print the right option; no praise; safe wording', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Chính xác|Correct)\b/);
  })));
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /SGK|di truyền|inherit|con ruột|bố mẹ nhóm/);
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /không tự chích máu.*cơ sở y tế/);
  assert.match(S.apply.mission.vi, /Chỉ chơi bằng giấy, không dùng máu/); assert.match(S.apply.mission.en, /never blood/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4200);
  ['26/2013/TT-BYT', 'cdn.who.int', 'nhs.uk', '10.4992/jjpsy.85.13016', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  assert.ok(lesson.videos.every((v) => v.kind === 'video' && v.verified === '2026-12-26'));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure; every drawn cell carries the antigens of its group', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  figs.forEach(([where, svg]) => { rule91(svg, where); cellsOK(svg, where); });
});

test(ID + ': figures show the right groups, antibodies and results', () => {
  const [one, groups, plasma, , , card, rule, same, rh] = chain.map((c) => c.svg);
  assert.deepEqual(cellsOK(one), ['AB']); assert.deepEqual(cellsOK(groups), GROUPS);
  [plasma, S.summary.figure.svg].forEach((svg) => {
    assert.deepEqual(cellsOK(svg), GROUPS);
    const tubes = svg.split('class="plasma"').slice(1).map((p) => [p.match(/data-g="(\w+)"/)[1], Array.from(p.split('class="cell"')[0].matchAll(/class="anti" data-k="(\w)"/g), (m) => m[1])]);
    assert.equal(tubes.length, 4); tubes.forEach(([g, ks]) => assert.deepEqual(Array.from(new Set(ks)).sort(), absent(AG[g]), g));
  });
  assert.deepEqual(drops(card), ['clump', 'smooth']);
  const cells = cellsOK(rule); assert.deepEqual(cells.map((d) => fits(AG.B, AG[d])), Array.from(rule.matchAll(/class="(yes|no)"/g), (m) => m[1] === 'yes'));
  assert.equal(count(rule, /class="anti" data-k="A"/g), 3); assert.equal(count(rule, /class="anti" data-k="B"/g), 0);
  assert.match(same, /class="pick"[^>]*\/><rect class="bag" data-g="B"/); assert.equal(count(same, /class="bag"/g), 4);
  assert.equal(count(rh, /data-k="D"/g), 5);
});

/* ===== Widget ===== */
const TASKS = ['b8bg-t1', 'b8bg-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const games = () => plainCopy(H.mount().model.GAMES), answers = (g) => games()[g].cases.map((c) => c.answer);
function states() {
  const w = H.mount(), out = [], snap = () => { rule91(w.svg(), 'widget'); cellsOK(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the antigens; order of options differs', () => {
  const G = games();
  assert.deepEqual(G.map((g) => [g.cases.length, g.need]), [[4, 3], [6, 4]]);
  G[0].cases.forEach((c) => { assert.equal(c.options[c.answer], c.cells); assert.equal(new Set(c.options).size, 4); assert.match(c.why.vi, new RegExp('nhóm ' + c.cells + '\\.$')); });
  G[1].cases.forEach((c) => {
    const hit = absent(AG[c.patient]).filter((k) => AG[c.donor].includes(k)); assert.ok(hit.length <= 1);
    assert.equal(c.options[c.answer], hit[0] || 'none', c.id); assert.equal(new Set(c.options).size, 3);
    assert.ok(!(c.patient === 'A' && c.donor === 'AB'), 'not the hook case');
  });
  G.forEach((g) => {
    assert.ok(new Set(g.cases.map((c) => c.options.join())).size >= 4);
    g.cases[0].options.forEach((_, k) => assert.ok(g.cases.filter((c) => c.answer === k).length < g.need));
    Object.keys(g.names).forEach((k) => assert.ok(g.cases.filter((c) => c.options[c.answer] === k).length < g.need, 'same words everywhere'));
  });
});

test(ID + ': the result is drawn only after the guess, and drawn right', () => {
  const w = H.mount(), G = games();
  G.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => { press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="clump"|class="free"|data-s="(clump|smooth)"/); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  G.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi));
    if (c.cells) return assert.deepEqual(drops(w.svg()), ['A', 'B'].map((k) => (AG[c.cells].includes(k) ? 'clump' : 'smooth')));
    const ok = fits(AG[c.patient], AG[c.donor]); assert.equal(/class="free"/.test(w.svg()), ok); assert.equal(/class="clump"/.test(w.svg()), !ok);
    const box = w.svg().split('class="plasma"')[1].split('class="clump"')[0]; assert.deepEqual(Array.from(new Set(Array.from(box.matchAll(/class="anti" data-k="(\w)"/g), (m) => m[1]))).sort(), absent(AG[c.patient]));
  }); });
});

test(ID + ': tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount(), G = games();
  [0, 1].forEach((g) => {
    const t = S.explore.tasks[g].text, a = answers(g), need = G[g].need;
    assert.match(t.vi, new RegExp('ngay lần đầu ở ' + need)); assert.ok(t.vi.includes(G[g].name.vi) && t.en.includes(G[g].name.en));
    press(w, 'mode', g); guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]);
    for (let i = 1; i < need - 1; i++) guess(w, i, a[i]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, need - 1, a[need - 1]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g), n = g ? 3 : 4, need = games()[g].need; press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % n); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    for (let i = 1; i < need; i++) guess(w, i, a[i]);
    assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % n));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    a.slice(0, need).forEach((x, c) => guess(w, c, x)); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task; no simple rhythm of places reaches the target', () => {
  [0, 1].forEach((g) => {
    const a = answers(g), n = g ? 3 : 4, need = games()[g].need, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    P.forEach((p) => assert.ok(p.filter((v, i) => v === a[i]).length < need, g + ' ' + p));
    [[...Array(n).keys()], [...Array(n).keys()].reverse()].forEach((picks) => {
      const w = H.mount(); press(w, 'mode', g); a.forEach((_, c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); assert.deepEqual(w.calls, []);
      const v = H.mount(); press(v, 'mode', g); a.forEach((_, c) => guess(v, c, picks[c % n])); assert.deepEqual(v.calls, []);
    });
  });
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 4); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b8bg-a2');
});
