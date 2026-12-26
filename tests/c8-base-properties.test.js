'use strict';
/* c8-base-properties: formulas and equations recomputed, colours follow one rule, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-base-properties';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c8-base-properties/base-lab'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain');

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'c8bs-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8bs-r' + n));
  assert.equal(lesson.videos.length, 3); assert.equal(lesson.videos[0].lang, 'vi');
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); assert.equal(v.verified, '2026-12-26'); });
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
});

/* ===== Chemistry ===== */
const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉'].map((c, i) => [c, i]));
function atoms(formula) {
  const out = {}, f = formula.replace(/[₀-₉]/g, (c) => SUB[c]).replace(/\(([^)]+)\)(\d+)/g, (_, g, n) => g.repeat(Number(n)));
  Array.from(f.matchAll(/([A-Z][a-z]?)(\d*)/g)).forEach((a) => { out[a[1]] = (out[a[1]] || 0) + Number(a[2] || 1); });
  return out;
}
function side(s) {
  const out = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atoms(m[2]); Object.keys(a).forEach((k) => { out[k] = (out[k] || 0) + Number(m[1] || 1) * a[k]; }); });
  return Object.entries(out).sort();
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z][A-Za-z₀-₉]*\\)[₀-₉]*)+';
const EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*', 'g');
test('every equation is balanced, except the one the pupil must repair', () => {
  const seen = new Set(); let loose = 0;
  (function walk(o) {
    if (typeof o === 'string') { const m = o.match(EQ) || []; loose += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); } else if (o && typeof o === 'object') Object.values(o).forEach(walk);
  })([S, model.LIQUIDS, model.MIXES]);
  assert.equal(loose, 0);
  const bad = [...seen].filter((e) => { const p = e.split(' → '); try { assert.deepEqual(side(p[0]), side(p[1])); return false; } catch (x) { return true; } });
  assert.deepEqual(bad, ['Al(OH)₃ + HCl → AlCl₃ + H₂O']); assert.ok(Q['c8bs-p4'].prompt.vi.includes(bad[0]));
  ['Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O', 'Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O', 'Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O'].forEach((e) => assert.ok(seen.has(e), e));
});
test('formulas follow from charge balance; only one label is a base', () => {
  const rows = [...chains[0].items[1].svg.matchAll(/>([^<]+)<\/text>/g)].map((m) => m[1]);
  const oh = rows.reduce((a, t) => { if (t === 'OH⁻') a.n++; else if (/⁺$/.test(t)) a.n = 0, a.c = Number({ '²': 2, '³': 3 }[t.slice(-2, -1)] || 1); else a.out.push([a.c, a.n, t]); return a; }, { out: [] }).out;
  assert.equal(oh.length, 3);
  oh.forEach(([charge, n, f]) => { assert.equal(charge, n, f); assert.equal(atoms(f).H, n, f); });
  const METAL = /^(Na|K|Ca|Ba|Mg|Al|Cu|Fe|Ni)/, isBase = (f) => METAL.test(f) && /^[A-Z][a-z]?(OH|\(OH\)[₂₃])$/.test(f);
  assert.deepEqual(Q['c8bs-c1'].options.map((o) => isBase(o.text.vi)), [false, false, true]);
  ['NaOH', 'KOH', 'Ba(OH)₂', 'Ca(OH)₂', 'Mg(OH)₂', 'Cu(OH)₂', 'Fe(OH)₂', 'Fe(OH)₃'].forEach((f) => { assert.ok(isBase(f)); assert.ok(H.svgWords(chains[1].items[1].svg, 'vi').includes(f), f); });
});
test('numbers of the questions, recomputed', () => {
  const p5 = Q['c8bs-p5'], [m, M] = H.numbersIn(p5.prompt.vi).filter((n) => n === 0.58 || n === 58);
  const mass = { Mg: 24, O: 16, H: 1 }, at = atoms('Mg(OH)₂');
  assert.equal(Object.keys(at).reduce((a, k) => a + mass[k] * at[k], 0), M);
  assert.ok(Math.abs(m / M * at.H - p5.answer) < 1e-9); assert.deepEqual(p5.commonErrors.map((e) => e.value), [0.01, 0.005]);
  assert.match(H.right(Q['c8bs-p6'], 'vi'), /20/); assert.match(Q['c8bs-p6'].prompt.vi, /20 giọt/);
});
test('cabbage colours: order question runs down the pH scale from 12', () => {
  const g = [...chains[1].items[3].svg.matchAll(/data-ph="(\d+)".*?class="vi"[^>]*>([^<]+)</g)].map((m) => [Number(m[1]), m[2]]);
  assert.deepEqual(g.map((x) => x[0]), [1, 2, 4, 6, 8, 10, 12, 14]);
  const ph = Q['c8bs-p2'].items.map((i) => g.find((x) => x[1].toLowerCase() === i.text.vi.toLowerCase().replace('xanh ', ''))[0]);
  assert.deepEqual(ph, [12, 10, 6, 2]);
  assert.doesNotMatch(H.svgWords(Q['c8bs-p2'].figure.svg, 'vi'), /Lục|Lam|Tím|Hồng/);
});
test('concrete cores: only in the right one has the colourless part reached the steel, and it is not the thickest', () => {
  const svg = Q['c8bs-a1'].figure.svg, n = (re) => [...svg.matchAll(re)].map((m) => Number(m[1]));
  const depth = n(/class="plain"[^>]* height="([\d.]+)"/g).map((h) => h / 20), steel = n(/class="steel"[^>]* cy="([\d.]+)"/g).map((y) => (y - 64) / 20);
  assert.deepEqual(depth, [3, 4, 2.5]); assert.deepEqual(steel, [5, 6, 2]);
  assert.deepEqual(depth.map((d, i) => d >= steel[i]), [false, false, true]); assert.ok(depth[2] < Math.min(depth[0], depth[1]));
  assert.deepEqual(H.numbersIn(Q['c8bs-a1'].figure.alt.vi), [3, 5, 4, 6, 2.5, 2]);
});
test('safety', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /xả nước sạch ngay, ít nhất 20 phút.*115.*Đừng bôi giấm/); assert.match(w.en, /at once, at least 20 minutes/);
  assert.match(S.apply.mission.vi, /Nhờ người lớn.*ba cốc riêng.*Không uống, không dùng chất tẩy mạnh/); assert.doesNotMatch(S.apply.mission.vi, /NaOH|HCl|thông cống/);
  assert.match(Q['c8bs-a3'].points[2].vi, /người lớn đưa/);
  ['c2', 'p2', 'p3', 'p6'].forEach((k) => assert.match(Q['c8bs-' + k].prompt.vi, /[Cc]ô /, k));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { pair: [1, 0, 0, 2, 2, 1], mix: [2, 0, 0, 1, 1, 2] }, GAMES = ['pair', 'mix'];
const LIST = { pair: model.LIQUIDS, mix: model.MIXES }, TASKS = { pair: ['pair-four', 'pair-all'], mix: ['mix-four', 'mix-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  const kind = { H2SO4: 'acid', HNO3: 'acid', BaOH2: 'alkali', CaOH2: 'alkali', CuOH2: 'neutral', KNO3: 'neutral' };
  LIST.pair.forEach((c, i) => { assert.equal(c.result, kind[c.id]); assert.equal(c.order.indexOf(c.result), OK.pair[i]); assert.equal(new Set(c.order).size, 3); });
  LIST.mix.forEach((c, i) => {
    assert.equal(c.oh, atoms(c.base).H, c.id); assert.equal(c.h, atoms(c.acid).H, c.id);
    const d = c.nb * c.oh - c.na * c.h; assert.equal(c.result, d > 0 ? 'left' : d ? 'over' : 'even'); assert.equal(model.endOf(c), c.result);
    assert.equal(c.order.indexOf(c.result), OK.mix[i]); assert.equal(new Set(c.order).size, 3);
  });
  const naive = LIST.mix.filter((c) => (c.nb > c.na ? 'left' : c.nb < c.na ? 'over' : 'even') === c.result).length;
  assert.ok(naive < model.NEED, 'counting formula units instead of ions is not enough');
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(dip|oh|h)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.pair.concat(TASKS.mix));
  GAMES.forEach((g) => {
    const list = LIST[g], a = list[0].result, b = list[1].result, two = list.map((_, i) => i).filter((i) => [a, b].includes(list[i].result)), last = list.findIndex((c) => ![a, b].includes(c.result));
    const w = open(g); assert.equal(two.length, 4);
    two.slice(0, 3).forEach((i) => play(w, g, i, OK[g][i])); play(w, g, two[0], OK[g][two[0]]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, two[3], OK[g][two[3]]); assert.deepEqual(done(w), [TASKS[g][0]]);
    play(w, g, last, OK[g][last]); assert.deepEqual(done(w), TASKS[g]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), TASKS[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('pair'); const before = w.buttons();
  LIST.pair.forEach((c, i) => { play(w, 'pair', i, OK.pair[i]); assert.equal(w.svg().includes(model.PINK), c.result === 'alkali', c.id); assert.equal(/class="solid"/.test(w.svg()), c.id === 'CuOH2'); });
  press(w, 'mode', 'mix');
  LIST.mix.forEach((c, i) => {
    play(w, 'mix', i, OK.mix[i]); const s = w.svg();
    assert.equal((s.match(/class="oh"/g) || []).length, c.nb * c.oh); assert.equal((s.match(/class="h"/g) || []).length, c.na * c.h);
    assert.equal(s.includes(model.PINK), c.result === 'left', c.id);
  });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('pair', (s) => s.replace('lock[id] = true;', '')); OK.pair.forEach((_, i) => { press(w, 'pair-case', i); [0, 1, 2].forEach((p) => press(w, 'pair-pick', p)); }); assert.ok(w.calls.length);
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
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'c8bs-c1': 2, 'c8bs-c2': 0, 'c8bs-p1': 1, 'c8bs-p3': 2, 'c8bs-p4': 1, 'c8bs-p6': 0, 'c8bs-a1': 2, 'c8bs-a2': 1 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8bs-p3');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/bê tông|concrete|Ni\(OH\)|C₂H₄|Al\(OH\)|toả nhiệt|heats? up|nước cất|distilled|thuốc thử|bồn cầu/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, id + ' ' + l); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
