'use strict';
/* c9-alkenes: equations balanced, valence IV in every drawn molecule, numbers recomputed, widget played with real presses, nothing answered early. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-alkenes';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c9-alkenes/bromine-test'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain');
const count = (s, re) => (s.match(re) || []).length;

/* ===== Checks kept from the first version ===== */
test('widget model decolorises() distinguishes alkanes and alkenes', () => {
  assert.deepEqual(['methane', 'ethane', 'ethylene', 'propylene'].map(model.decolorises), [false, false, true, true]);
});
test('schema, version, hook, minimum counts', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.notEqual(S.hook.figure.svg, chains[0].items[0].svg);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9); assert.ok(S.review.cards.length >= 5);
});

/* ===== Chemistry ===== */
const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉'].map((c, i) => [c, i]));
function atoms(f) { const o = {}; for (const a of f.replace(/[₀-₉]/g, (c) => SUB[c]).matchAll(/([A-Z][a-z]?)(\d*)/g)) o[a[1]] = (o[a[1]] || 0) + Number(a[2] || 1); return o; }
function side(s) {
  const out = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/); Object.entries(atoms(m[2])).forEach(([k, n]) => { out[k] = (out[k] || 0) + n * Number(m[1] || 1); }); });
  return Object.entries(out).sort();
}
const mass = (f) => { const a = atoms(f); return 12 * (a.C || 0) + (a.H || 0); };
/** bonds of each C in a condensed row such as CH₂=CH–CH₃ */
function valences(f) {
  const parts = f.split(/([–=])/), n = (b) => (b === '=' ? 2 : b === '–' ? 1 : 0);
  return parts.filter((_, i) => i % 2 === 0).map((g, i) => ({ g, v: (atoms(g).H || 0) + n(parts[2 * i - 1]) + n(parts[2 * i + 1]) })).filter((x) => x.g[0] === 'C').map((x) => x.v);
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*)+', EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*', 'g');
test('every equation is balanced', () => {
  const seen = new Set(); let odd = [];
  (function walk(o) {
    if (typeof o === 'string') { const m = o.match(EQ) || []; m.forEach((e) => seen.add(e)); if (count(o, /→/g) !== m.length) odd.push(o); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })([S.hook, S.explore, S.why, S.summary, S.practice, S.apply, model.BROMINE, model.HCOUNT]);
  assert.deepEqual([...seen].sort(), ['C₂H₄ + 3O₂ → 2CO₂ + 2H₂O', 'C₂H₄ + Br₂ → C₂H₄Br₂', 'C₂H₄ + H₂O → C₂H₆O']);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  assert.ok(odd.every((s) => s.includes('nCH₂=CH₂ → (–CH₂–CH₂–)ₙ')), odd.join());
  assert.notDeepEqual(side('C₂H₄ + 2O₂'), side('2CO₂ + 2H₂O'), 'negative');
});
/** molecules of a figure: atoms and bonds joined by their coordinates */
function molecules(svg) {
  const A = [...svg.matchAll(/data-at="([A-Z][a-z]?),(-?\d+),(-?\d+)"/g)].map((m) => ({ s: m[1], x: +m[2], y: +m[3], v: 0, set: null }));
  const at = (x, y) => { const a = A.find((o) => Math.hypot(o.x - x, o.y - y) < 1); return a; };
  const B = [...svg.matchAll(/data-n="(\d)" data-ends="([^"]+)" d="([^"]+)"/g)].map((m) => { const e = m[2].split(',').map(Number); assert.equal(count(m[3], /M/g), Number(m[1]), 'lines drawn'); return { n: +m[1], a: at(e[0], e[1]), b: at(e[2], e[3]), e }; }).filter((b) => b.a && b.b);
  A.forEach((a, i) => { a.set = i; });
  B.forEach((b) => { b.a.v += b.n; b.b.v += b.n; const o = b.b.set, k = b.a.set; A.forEach((a) => { if (a.set === o) a.set = k; }); });
  const M = {}; A.forEach((a) => { (M[a.set] = M[a.set] || []).push(a); });
  A.forEach((a) => assert.equal(a.v, { C: 4, H: 1, Br: 1 }[a.s] - (a.lone || 0), a.s + ' at ' + a.x + ',' + a.y));
  return Object.values(M).map((g) => { const n = {}; g.forEach((a) => { n[a.s] = (n[a.s] || 0) + 1; }); return ['C', 'H', 'Br'].filter((k) => n[k]).map((k) => k + n[k]).join(''); }).sort();
}
test('drawn molecules: four bonds at every C, right number of H', () => {
  const [a, b] = chains;
  assert.deepEqual(molecules(a.items[0].svg), ['C2H4', 'C2H6']);
  assert.deepEqual(molecules(a.items[1].svg), ['C3H6', 'C3H8']); assert.equal(count(a.items[1].svg, /class="away"/g), 2);
  assert.deepEqual(molecules(Q['c9al-p6'].figure.svg), ['C3H6']); assert.equal(count(Q['c9al-p6'].figure.svg, /data-n="2"/g), 0);
  /* the Br₂ bond is drawn from edge to edge of the letters: joined here by hand */
  assert.deepEqual(molecules(b.items[1].svg.replace('data-ends="270,68,328,68"', 'data-ends="262,68,336,68"')), ['Br2', 'C2H4', 'C2H4Br2']);
  assert.throws(() => molecules(a.items[0].svg.replace('data-n="2"', 'data-n="1"')), 'negative');
  const burn = b.items[3].svg, [l, r] = [burn.split('class="left"')[1].split('</g>')[0], burn.split('class="right"')[1].split('</g>')[0]];
  ['c', 'h', 'o'].forEach((k) => assert.equal(count(l, new RegExp('class="' + k + '"', 'g')), count(r, new RegExp('class="' + k + '"', 'g')), k));
  assert.equal(count(l, /class="c"/g), 2); assert.equal(count(l, /class="h"/g), 4); assert.equal(count(l, /class="o"/g), 6);
});
test('answers worked out again', () => {
  Q['c9al-c1'].options.forEach((o, i) => { const f = o.text.vi, ok = valences(f).every((v) => v === 4) && count(f, /=/g) === 1 && valences(f).length === 4; assert.equal(ok, i === 0, f); });
  assert.deepEqual(valences('CH₃=CH–CH₂–CH₃'), [5, 4, 4, 4], 'negative');
  const share = (f) => 12 * atoms(f).C / mass(f); assert.ok(Math.abs(share('C₂H₄') - share('C₃H₆')) < 1e-12); assert.equal((100 * share('C₂H₄')).toFixed(1), '85.7'); assert.match(Q['c9al-p1'].explain.vi, /24\/28.*36\/42.*85,7%/);
  const jars = Object.fromEntries([...Q['c9al-p3'].figure.alt.en.matchAll(/([XYZT]) is (C\S*?H[₀-₉]+)/g)].map((m) => [m[1], atoms(m[2])]));
  assert.deepEqual(Object.keys(jars).filter((k) => jars[k].H === 2 * jars[k].C), ['Y', 'T']); assert.ok(['X', 'Z'].every((k) => jars[k].H === 2 * jars[k].C + 2));
  const all = Number(Q['c9al-p4'].prompt.vi.match(/\d+/)[0]); assert.equal(Q['c9al-p4'].answer, 2 * all / 3); assert.equal(Q['c9al-p4'].answer, 2 * 4);
  const co2 = Number(Q['c9al-p5'].prompt.vi.match(/\d+/)[0]); assert.equal(Q['c9al-p5'].answer, co2 / 2 * 3); assert.equal(Q['c9al-p5'].answer, 5 * 3);
  const want = side('C₂H₄ + H₂O'); Q['c9al-a3'].options.forEach((o, i) => assert.equal(JSON.stringify(side(o.text.vi.replace(/[–=]/g, ''))) === JSON.stringify(want), i === 0, o.text.vi));
});
test('safety', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /Bromine độc, gây bỏng.*Chỉ thầy cô.*tủ hút/); assert.match(w[0].en, /toxic, burns skin.*Only a teacher.*fume cupboard/);
  assert.match(w[1].vi, /CaC₂.*acetylene, không phải ethylene.*Đừng dùng/); assert.match(w[1].en, /acetylene, not ethylene.*Do not ripen fruit/);
  assert.match(S.apply.mission.vi, /túi giấy.*không dùng hoá chất/); assert.match(Q['c9al-a4'].points[0].vi, /có thể nổ/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { bromine: [0, 2, 2, 1, 1, 0], count: [1, 0, 0, 2, 2, 1] }, GAMES = ['bromine', 'count'], TASK = { bromine: 'c9al-t1', count: 'c9al-t2' };
const LIST = { bromine: model.BROMINE, count: model.HCOUNT };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the double bonds and from valence IV', () => {
  model.BROMINE.forEach((c, i) => {
    assert.ok(c.gas === 'CH₄' || valences(c.gas).every((v) => v === 4), c.gas);
    const left = c.br - Math.min(c.br, count(c.gas, /=/g) * c.n), out = left === c.br ? 'same' : left ? 'fade' : 'gone';
    assert.equal(c.picks[c.answer], out, c.id); assert.equal(c.answer, OK.bromine[i]);
  });
  model.HCOUNT.forEach((c, i) => {
    const bonds = Array.from({ length: c.n }, (_, k) => (k > 0) + (k < c.n - 1) + (k === c.d || k === c.d + 1) + (k === c.branch));
    assert.equal(c.picks[c.answer], 4 - bonds[c.at], c.id); assert.equal(c.answer, OK.count[i]);
    const C = c.n + (c.branch === undefined ? 0 : 1), hs = bonds.reduce((s, b) => s + 4 - b, 0) + (c.branch === undefined ? 0 : 3); assert.equal(hs, 2 * C); assert.ok(c.full.vi.includes(C + ' C và ' + hs + ' H'));
  });
  GAMES.forEach((g) => LIST[g].forEach((c) => assert.equal(new Set(c.options.map((o) => o.vi)).size, 3)));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.doesNotMatch(w.svg(), /class="(added|h|h mine|water gone|water fade|water same)"/); assert.ok(!w.says('vi').includes(LIST[g][i].full.vi)); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task text says completes it', () => {
  GAMES.forEach((g, k) => {
    assert.match(S.explore.tasks[k].text.vi, /4 câu khác nhau/); assert.equal(model.NEED, 4);
    const w = open(g); [5, 4, 3].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 5, OK[g][5]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 0, OK[g][0]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 0, ok[0]); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    [2, 0, 3, 4, 5].forEach((i) => play(w, g, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok', 'right ones stay right');
    assert.deepEqual(w.calls, []); [0, 2, 3].forEach((i) => play(w, g, i, ok[i])); assert.deepEqual(done(w), [TASK[g]]);
    const x = open(g); for (let r = 0; r < 3; r++) ok.forEach((_, i) => play(x, g, i, bad(i))); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => [0, 1].forEach((back) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, back ? 5 - i : i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); }));
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  ['gone', 'fade', 'same'].forEach((k) => { const w = open('bromine'); model.BROMINE.forEach((c, i) => play(w, 'bromine', i, c.picks.indexOf(k))); assert.deepEqual(w.calls, [], k); });
  const w = open('count', (s) => s.replace('lock[id] = true;', '')); OK.count.forEach((_, i) => { press(w, 'count-case', i); [0, 1, 2].forEach((p) => press(w, 'count-pick', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once', () => {
  const w = open('bromine'), before = w.buttons();
  model.BROMINE.forEach((c, i) => {
    press(w, 'bromine-case', i); assert.equal(count(w.svg(), /class="br2"/g), c.br); assert.equal(count(w.svg(), /class="gas"/g), c.n);
    press(w, 'bromine-pick', OK.bromine[i]); const added = count(w.svg(), /class="added"/g); assert.equal(count(w.svg(), /class="br2"/g) + added, c.br); assert.ok(w.svg().includes('class="water ' + c.out + '"'));
  });
  press(w, 'mode', 'count');
  model.HCOUNT.forEach((c, i) => { play(w, 'count', i, OK.count[i]); assert.equal(count(w.svg(), /class="h mine"/g), c.out); assert.equal(count(w.svg(), /class="h( mine)?"/g), model.total(c)); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const bad = [], check = (svg, where) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } };
  H.allSvgs(S).forEach((f) => check(f[1], f[0])); states().forEach((s, i) => check(s.svg, 'widget state ' + i));
  assert.deepEqual(bad, []);
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  const ids = ['c9al-c1', 'c9al-p1', 'c9al-p2', 'c9al-p3', 'c9al-p6', 'c9al-a1', 'c9al-a2', 'c9al-a3'];
  assert.deepEqual(Object.keys(Q).sort(), ids.concat('c9al-p4', 'c9al-p5', 'c9al-a4').sort());
  H.checkQuestions(lesson, Object.fromEntries(ids.map((id) => [id, 0]))); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c9al-a2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/C₄H₈|CH₃–CH=CH–CH₃|CH₂–OH|C₂H₅OH|85[.,]7|cùng tỉ lệ|có thể nổ|explode|thoáng gió|màng PE|tam giác/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 18, q.id + H.wordCount(o.feedback[l])); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Chính xác|Correct)/); }
  })));
  ['c9al-p4', 'c9al-p5'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(!H.numbersIn(Q[id].wrongFeedback[l]).includes(Q[id].answer))));
});
test('both languages everywhere, no school-book or lesson codes, widget lines are not Vietnamese in EN', () => {
  const VN = /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, VN, at); if (!/review/.test(at)) assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|Textbook|Bảng \d)/i, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
  states().forEach((s) => assert.doesNotMatch(s.en, VN));
});
