'use strict';
/* c9-nonmetals: equations balanced, pictures measured, widget played with real presses, nothing answered before its question. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c9-nonmetals';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter(function (b) { return b.type === 'chain'; });
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }
function model() { return load({ lessons: [ID] }).KL.widgets[ID + '/element-sorter'].model; }
function circles(svg, cls) { return Array.from(svg.matchAll(new RegExp('<circle class="' + cls + '" cx="([-\\d.]+)" cy="([-\\d.]+)" r="([\\d.]+)"', 'g')), function (m) { return m.slice(1).map(Number); }); }

test(ID + ': schema, version, number of questions', function () {
  const KL = load({ lessons: [ID, 'c9-metals'] }).KL;
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2);
  assert.ok(Object.values(Q).filter(function (q) { return q.type !== 'open'; }).length >= 9);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
});

test('widget model distinguishes metals and non-metals', function () {
  const m = model();
  ['Fe', 'Cu', 'Mg', 'Na', 'Al', 'Hg', 'K', 'Ca'].forEach(function (e) { assert.equal(m.isMetal(e), true, e); });
  ['C', 'S', 'Cl', 'Br', 'I', 'O', 'H'].forEach(function (e) { assert.equal(m.isMetal(e), false, e); });
});

/* ===== Chemistry ===== */
const SUB = { '₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9 };
function countAtoms(side) {
  const out = {};
  side.split(' + ').forEach(function (term) {
    const m = term.trim().match(/^(\d*)(.+)$/), k = Number(m[1] || 1);
    let f = m[2].replace(/[₀-₉]/g, function (c) { return SUB[c]; });
    f = f.replace(/\(([^)]+)\)(\d+)/g, function (_, g, n) { return g.repeat(Number(n)); });
    Array.from(f.matchAll(/([A-Z][a-z]?)(\d*)/g)).forEach(function (a) { out[a[1]] = (out[a[1]] || 0) + k * Number(a[2] || 1); });
  });
  return out;
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z][A-Za-z₀-₉]*\\)[₀-₉]*)+';
const EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*(?![⁺⁻²])', 'g');
test('every equation in the lesson and the widget is balanced', function () {
  const seen = new Set();
  (function walk(o) { if (typeof o === 'string') { if (o.indexOf('<svg') !== 0) (o.match(EQ) || []).forEach(function (e) { if (/ \+ /.test(e)) seen.add(e); }); } else if (o && typeof o === 'object') Object.keys(o).forEach(function (k) { walk(o[k]); }); })([S, model().PAIRS]);
  const list = Array.from(seen);
  ['2Mg + O₂ → 2MgO', 'S + O₂ → SO₂', 'Mg + Cl₂ → MgCl₂', 'CaO + H₂O → Ca(OH)₂', 'P₂O₅ + 3H₂O → 2H₃PO₄', '2Na + Cl₂ → 2NaCl', '2K + Br₂ → 2KBr', 'H₂ + Cl₂ → 2HCl', 'Ca + S → CaS', 'C + O₂ → CO₂', '2H₂ + O₂ → 2H₂O'].forEach(function (e) { assert.ok(list.includes(e), 'found ' + e + ' in ' + list.join(' ; ')); });
  list.forEach(function (e) { const p = e.split(' → '); assert.deepEqual(Object.entries(countAtoms(p[0])).sort(), Object.entries(countAtoms(p[1])).sort(), e); });
  assert.notDeepEqual(countAtoms('Mg + O₂'), countAtoms('MgO'), 'negative');
});

test('electron counts: outer electrons, charges, kind of bond', function () {
  const m = model(), OUTER = { H: 1, C: 4, O: 6, S: 6, Cl: 7, Br: 7, K: 1, Mg: 2, Ca: 2 };   // groups 1, 14, 16, 17, 1, 2
  Object.keys(OUTER).forEach(function (e) { assert.equal(m.OUTER[e], OUTER[e], e); });
  m.PAIRS.forEach(function (p) {
    const a = m.isMetal(p.a), b = m.isMetal(p.b);
    assert.equal(p.kind, a ? 'ab' : b ? 'ba' : 'share', p.id);
    if (p.kind === 'share') return;
    const give = a ? p.a : p.b, take = a ? p.b : p.a, n = OUTER[give];
    assert.equal(OUTER[take] + n, 8, p.id + ' fills the shell');
    const up = n === 1 ? '' : '²';
    ['vi', 'en'].forEach(function (l) { assert.ok(p.why[l].includes(give + up + '⁺') && p.why[l].includes(take + up + '⁻'), p.id); });
  });
  /* p3: 2 electrons from Mg fill two Cl; p2: Ca is a metal, P is not */
  assert.equal(OUTER.Mg / (8 - OUTER.Cl), 2);
  assert.match(H.right(Q['c9nm-p3'], 'vi'), /2 electron.*hai Cl/); assert.match(H.right(Q['c9nm-p3'], 'en'), /2 electrons.*two Cl/);
  assert.match(H.right(Q['c9nm-p2'], 'vi'), /A xanh.*B đỏ/); assert.match(H.right(Q['c9nm-p2'], 'en'), /A blue.*B red/);
  /* the error of version 1: SO₂ called a result of taking electrons */
  assert.doesNotMatch(JSON.stringify(lesson), /nhận e → Cl⁻, SO₂|nhận e tạo ion âm và oxide acid/i);
});

test('rules that have exceptions say "thường / usually"', function () {
  [chains[1].items[3], S.summary.keyPoints[4]].forEach(function (x) { assert.equal(x.text.vi.match(/thường/g).length, 2); assert.equal(x.text.en.match(/usually/g).length, 2); });
});

test('safety: bleach, acids, burning, mains', function () {
  const w = S.why.blocks.find(function (b) { return b.kind === 'warning'; }).text;
  assert.match(w.vi, /chlorine và SO₂ đều độc.*Không trộn nước Javel.*bồn cầu.*acid.*Không đốt/); assert.match(w.en, /toxic.*Never mix bleach.*toilet cleaner.*acid.*Never burn/);
  assert.match(S.hook.scenario.vi, /Chỉ làm với pin nhỏ, không bao giờ với ổ điện/);
  model().SAMPLES.filter(function (x) { return /^(Hg|Br)$/.test(x.id); }).forEach(function (x) { assert.match(x.why.vi, /độc/); assert.match(x.why.en, /toxic/); });
  assert.match(Q['c9nm-a3'].explain.vi, /ra chỗ thoáng ngay và báo người lớn/);
  assert.doesNotMatch(S.apply.mission.vi, /đốt|trộn|Javel|ổ điện/);
  assert.equal(S.why.blocks.filter(function (b) { return b.kind === 'myth'; }).length, 2);
});

/* ===== Pictures ===== */
test('melting-point bars are to scale', function () {
  const svg = chains[1].items[0].svg, w = Array.from(svg.matchAll(/class="melt"[^>]*width="([\d.]+)"/g), function (m) { return Number(m[1]); });
  [1538, 1085, 115, 114].forEach(function (t, i) { near(w[i], t * 0.125, 0.06); assert.ok(H.svgWords(svg, 'vi').replace(/ /g, '').includes(t + '°C')); });
});
test('adsorption: stuck molecules touch the pore wall from inside, pores stay inside the grain', function () {
  const svg = chains[0].items[1].svg, pores = circles(svg, 'pore'), stuck = circles(svg, 'stuck');
  assert.equal(stuck.length, pores.length * 4);
  stuck.forEach(function (d, i) { const p = pores[Math.floor(i / 4)]; near(Math.hypot(d[0] - p[0], d[1] - p[1]) + d[2], p[2], 0.15); });
  pores.forEach(function (p, i) { pores.slice(i + 1).forEach(function (o) { assert.ok(Math.hypot(p[0] - o[0], p[1] - o[1]) > p[2] + o[2]); }); });
  assert.ok(circles(svg, 'free').length >= 3);
});
test('atoms are drawn with the right number of outer electrons', function () {
  function split(svg) { const e = circles(svg, 'e'); return [e.filter(function (d) { return d[0] < 200; }).length, e.filter(function (d) { return d[0] > 200; }).length]; }
  assert.deepEqual(split(chains[1].items[2].svg), [1, 7]);
  assert.deepEqual(split(Q['c9nm-p3'].figure.svg), [2, 7]);
  assert.equal(circles(chains[0].items[2].svg, 's').length, 6);
});
test('hook picture shows no result', function () {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?')); assert.doesNotMatch(S.hook.figure.svg, /#fde047/);
  chains.forEach(function (c) { c.items.forEach(function (it) { assert.notEqual(it.svg, S.hook.figure.svg); }); });
});

/* ===== Widget ===== */
const LAMP_OK = [1, 1, 2, 0, 0, 1, 0, 2], MOVE_OK = [0, 2, 2, 1, 1, 0], OK = { lamp: LAMP_OK, move: MOVE_OK };
function find(w, role, v) { return w.role(role).all(function (x) { return x.tag === 'button' && x.getAttribute('data-value') === String(v); })[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g) { const w = H.mount(); if (g === 'move') press(w, 'mode', 'move'); return w; }
const TASK = { lamp: 'c9nm-t1', move: 'c9nm-t2' };

test('widget: right places follow from the chemistry', function () {
  const m = model(), RES = { S: 'off', Cu: 'bright', graphite: 'dim', I: 'off', Hg: 'bright', diamond: 'off', Al: 'bright', Br: 'off' };
  m.SAMPLES.forEach(function (s, i) {
    assert.equal(s.result, RES[s.id]); assert.equal(s.result === 'bright', m.isMetal(s.el));
    assert.equal(s.order.indexOf(s.result), LAMP_OK[i], s.id); assert.equal(new Set(s.order).size, 3);
  });
  m.PAIRS.forEach(function (p, i) { assert.equal(p.order.indexOf(p.kind), MOVE_OK[i], p.id); assert.equal(new Set(p.order).size, 3); });
});

test('widget: opens with nothing done and no result', function () {
  ['lamp', 'move'].forEach(function (g) {
    const w = open(g); assert.deepEqual(w.calls, []);
    OK[g].forEach(function (_, i) { press(w, g + '-case', i); assert.match(H.svgWords(w.svg(), 'vi'), /\?/); assert.doesNotMatch(w.svg(), /class="ray"/); assert.doesNotMatch(w.says('vi'), /Đúng\.|→/); });
    assert.deepEqual(w.calls, []);
  });
});

test('widget: doing what the task texts say completes them', function () {
  assert.match(S.explore.tasks[0].text.vi, /5 mẫu.*cả kim loại và phi kim/); assert.match(S.explore.tasks[1].text.vi, /4 cặp/);
  let w = open('lamp');
  [0, 2, 3, 5, 7].forEach(function (i) { play(w, 'lamp', i, LAMP_OK[i]); }); assert.deepEqual(w.calls, [], 'five non-metals are not enough');
  play(w, 'lamp', 1, 1); assert.deepEqual(Array.from(new Set(w.calls)), ['c9nm-t1']);
  press(w, 'mode', 'move'); [0, 1, 2].forEach(function (i) { play(w, 'move', i, MOVE_OK[i]); }); assert.ok(!w.calls.includes('c9nm-t2'));
  play(w, 'move', 2, MOVE_OK[2]); assert.ok(!w.calls.includes('c9nm-t2'), 'the same pair does not count twice');
  play(w, 'move', 3, MOVE_OK[3]); assert.ok(w.calls.includes('c9nm-t2'));
});

test('widget: a wrong guess is explained, waits for a new right one, and never gets stuck', function () {
  ['lamp', 'move'].forEach(function (g) {
    const w = open(g), ok = OK[g], bad = function (i) { return (ok[i] + 1) % 3; };
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 0, ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach(function (_, i) { play(x, g, i, bad(i)); });
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach(function (p, i) { play(x, g, i, p); }); assert.ok(x.calls.includes(TASK[g]));
  });
});

test('widget: no fixed place, no rhythm, no pressing of every button finishes a task', function () {
  const beats = [[0], [1], [2], [0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [2, 1, 0], [1, 0, 2]];
  ['lamp', 'move'].forEach(function (g) {
    beats.forEach(function (b) { const w = open(g); OK[g].forEach(function (_, i) { play(w, g, i, b[i % b.length]); }); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach(function (all) { const w = open(g); OK[g].forEach(function (_, i) { press(w, g + '-case', i); all.forEach(function (p) { press(w, g + '-pick', p); }); }); assert.deepEqual(w.calls, []); });
    /* the same words every time */
    const m = model(), list = g === 'lamp' ? m.SAMPLES : m.PAIRS;
    ['bright', 'dim', 'off', 'ab', 'ba', 'share'].filter(function (k) { return list[0].order.includes(k); }).forEach(function (k) {
      const w = open(g); list.forEach(function (c, i) { play(w, g, i, c.order.indexOf(k)); }); assert.deepEqual(w.calls, [], g + ' ' + k);
    });
  });
});

test('widget: the picture follows the result; electrons are neither lost nor made', function () {
  const w = open('lamp'), m = model();
  m.SAMPLES.forEach(function (s, i) { play(w, 'lamp', i, LAMP_OK[i]); assert.equal((w.svg().match(/class="ray"/g) || []).length, { bright: 8, dim: 4, off: 0 }[s.result], s.id); });
  press(w, 'mode', 'move');
  m.PAIRS.forEach(function (p, i) {
    press(w, 'move-case', i); const before = circles(w.svg(), 'e').length; assert.equal(before, m.OUTER[p.a] + m.OUTER[p.b], p.id);
    press(w, 'move-pick', MOVE_OK[i]); const after = circles(w.svg(), 'e').length;
    if (p.kind !== 'share') assert.equal(after, before, p.id); else assert.equal(after, { HCl: 2, CO2: 8, H2O: 4 }[p.id], p.id);
  });
});

test('widget: buttons are made once; negative: a file that never locks', function () {
  const w = open('lamp'), before = w.buttons(); play(w, 'lamp', 0, 0); press(w, 'mode', 'move'); play(w, 'move', 0, 0);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach(function (b, i) { assert.equal(b, before[i]); });
  const x = H.mount(function (s) { return s.replace('lock[id] = true;', ''); });
  LAMP_OK.forEach(function (_, i) { press(x, 'lamp-case', i); [0, 1, 2].forEach(function (p) { press(x, 'lamp-pick', p); }); }); assert.ok(x.calls.includes('c9nm-t1'));
  const css = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\('c9-nonmetals-w', (.*)\);/)[1];
  assert.match(css, /min-height:46px/); assert.doesNotMatch(css, /[;{]color|background/);
});

function states() {
  const out = [];
  ['lamp', 'move'].forEach(function (g) {
    OK[g].forEach(function (p, i) {
      const w = open(g); function snap() { out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') }); }
      press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
    });
  });
  return out;
}
test('rule 91: every figure and widget picture', function () {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 15); figs.forEach(function (f) { H.checkRule91Svg(f[1], f[0]); });
  states().forEach(function (s, i) { H.checkRule91Svg(s.svg, 'widget state ' + i); });
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', function () {
  const at = {}; Object.keys(Q).forEach(function (id) { if (Q[id].type === 'mcq') at[id] = 0; }); assert.equal(Object.keys(at).length, 10);
  H.checkQuestions(lesson, at); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'c9nm-p5');
  S.why.blocks.filter(function (b) { return b.type === 'callout'; }).forEach(function (b) { assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi); });
  ['vi', 'en'].forEach(function (l) { S.summary.keyPoints.forEach(function (k) { assert.ok(H.wordCount(k.text[l]) <= 14); }); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('words that would answer a later question stay out of the learning part', function () {
  const part = JSON.stringify([S.hook, S.explore, S.why.blocks.filter(function (b) { return !b.question; }), S.summary, states().map(function (s) { return [s.vi, s.en]; })]);
  assert.ok(!/MgCl|P₂O₅|CaO/.test(part));
  const hit = part.match(/gallium|giấm|vinegar|quỳ|litmus|ắc quy|battery case|chổi than|carbon brush|đun sôi|boil it|bề mặt rộng|lượng rất nhỏ|tiny amount|sắp xếp|arranged/i); assert.equal(hit && hit[0], null);
});
test('feedback of a wrong option does not state the right one', function () {
  Object.keys(Q).forEach(function (id) { (Q[id].options || []).forEach(function (o) { ['vi', 'en'].forEach(function (l) { if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id); else assert.ok(H.wordCount(o.feedback[l]) <= 16, id); }); }); });
});
test('both languages everywhere, no school-book or lesson codes', function () {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at); }
      return;
    }
    Object.keys(o).forEach(function (k) { walk(o[k], at + '.' + k); });
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = model(), games = [['lamp', Array.from(m.SAMPLES, (s) => s.order.indexOf(s.result)), 3, m.NEED.lamp], ['move', Array.from(m.PAIRS, (p) => p.order.indexOf(p.kind)), 3, m.NEED.move]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 1, 2, 0, 0, 1, 2, 2], 3) >= 4, 'negative: the old places can be beaten');
});
