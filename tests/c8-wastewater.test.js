'use strict';
/* c8-wastewater: equations and numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-wastewater';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c8-wastewater/water-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'c8ww-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8ww-r' + n));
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
test('every equation is balanced; those of the lesson are there', () => {
  const seen = new Set(); let loose = 0;
  (function walk(o, k) {
    if (k === 'svg') return;
    if (typeof o === 'string') { const m = o.match(EQ) || []; loose += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); } else if (o && typeof o === 'object') Object.keys(o).forEach((x) => walk(o[x], x));
  })([S, model.FILTERS, model.TANKS]);
  assert.equal(loose, 0);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  ['CuSO₄ + 2NaOH → Cu(OH)₂ + Na₂SO₄', '2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O', 'ZnCl₂ + 2NaOH → Zn(OH)₂ + 2NaCl', 'AgNO₃ + NaCl → AgCl + NaNO₃', 'ZnSO₄ + BaCl₂ → BaSO₄ + ZnCl₂', 'Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O', 'NiSO₄ + 2NaOH → Ni(OH)₂ + Na₂SO₄'].forEach((e) => assert.ok(seen.has(e), e));
  assert.notDeepEqual(side('CuSO₄ + NaOH'), side('Cu(OH)₂ + Na₂SO₄'), 'negative');
  const words = H.svgWords(S.why.blocks[0].items[1].svg, 'vi'); ['CuSO₄', '2NaOH', 'Cu(OH)₂', 'Na₂SO₄'].forEach((x) => assert.ok(words.includes(x), x));
});
const M = { Cu: 64, O: 16, H: 1, S: 32 }, mass = (f) => Object.entries(atoms(f)).reduce((t, a) => t + M[a[0]] * a[1], 0);
const near = (x, y, at) => assert.ok(Math.abs(x - y) < 1e-6, (at || '') + ' ' + x + ' ' + y);
const dec = (s) => Number(s.replace(',', '.'));
test('p3 recomputed from the prompt, with its usual mistakes', () => {
  const p = Q['c8ww-p3'], litres = Number(p.prompt.vi.match(/(\d+) L/)[1]), solid = dec(p.prompt.vi.match(/được ([\d,]+) g Cu/)[1]);
  assert.equal(solid, Number(p.prompt.en.match(/dry: ([\d.]+) g/)[1])); assert.match(p.prompt.vi, /giả sử.*Cu = 64, O = 16, H = 1/);
  const n = solid / mass('Cu(OH)₂'); near(n, 0.05); near(n * M.Cu / litres, p.answer);
  [n * M.Cu, solid / litres, n * mass('CuSO₄') / litres].forEach((v, i) => near(p.commonErrors[i].value, v, 'error ' + i));
});
test('a2 recomputed: diluting removes no gram', () => {
  const p = Q['c8ww-a2'], [waste, clean] = [...p.prompt.vi.matchAll(/(\d+) m³/g)].map((m) => Number(m[1])), c = Number(p.prompt.vi.match(/(\d+) mg/)[1]);
  assert.deepEqual([...p.prompt.en.matchAll(/(\d+) m³/g)].map((m) => Number(m[1])), [waste, clean]);
  near((waste + clean) * 1000 * c / 1000, p.answer); assert.deepEqual(p.commonErrors.map((e) => e.value), [waste * c, clean * c, (waste + clean) * 1000 * c]);
});
const why = S.why.blocks.filter((b) => b.type === 'chain'), nums = (svg, re) => [...svg.matchAll(re)].map((m) => Number(m[1]));
const count = (svg, k) => (svg.match(new RegExp('class="' + k + '"', 'g')) || []).length;
const width = (svg, k) => nums(svg, new RegExp('class="' + k + '"[^>]* width="([\\d.]+)"', 'g'))[0];
test('pictures: dots kept, bars to scale, table and curves right', () => {
  assert.equal(count(why[0].items[2].svg, 'float'), count(why[0].items[2].svg, 'settled'));
  const [mud, village, lead, child] = why[2].items.map((i) => i.svg);
  assert.equal(count(mud, 'before'), 6); assert.equal(count(mud, 'after'), 6); assert.match(H.svgWords(mud, 'vi'), /6 trong nước.*6 trong bùn/);
  near(width(village, 'part') / width(village, 'all'), 0.161); near(width(lead, 'part') / width(lead, 'all'), 207 / 317); assert.match(why[2].items[2].text.vi, /207 trong 317/);
  near(width(child, 'child') / width(child, 'adult'), 4); near((width(child, 'child') + width(child, 'more')) / width(child, 'adult'), 5);
  const bars = Q['c8ww-p1'].figure.svg; near(width(bars, 'copper') / 30, 6.4); near(width(bars, 'solid') / 30, 9.8); near(9.8 * M.Cu / mass('Cu(OH)₂'), 6.4);
  const t = H.svgWords(Q['c8ww-c2'].figure.svg, 'vi'); assert.match(t, /AgCl.*không tan.*Ag₂SO₄.*ít tan.*AgNO₃.*tan/);
  const g = Q['c8ww-p6'].figure.svg, best = nums(g, /data-best="(\d+)"/g), pass = 56 / 80, left = (m, ph) => Math.abs(ph - best[m]); assert.deepEqual(best, [8, 10]);
  assert.ok(left(0, 9) > pass && left(1, 9) > pass, 'pH 9 passes neither'); assert.ok(left(0, 10) > pass, 'pH 10 fails A'); assert.ok(left(1, 8) > pass, 'pH 8 fails B');
  [...g.matchAll(/data-best="(\d+)" d="M([\d.]+),76 L([\d.]+),236/g)].forEach((m) => { near((Number(m[3]) - 40) / 55 + 6, Number(m[1])); near((Number(m[2]) - 40) / 55 + 6, Number(m[1]) - 2); });
  assert.match(H.svgWords(Q['c8ww-a1'].figure.svg, 'vi'), /50.*49.*mg nickel trong 1 L/);
});
test('safety', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /Đừng đốt, đập hay tháo pin.*người lớn.*điểm thu gom/); assert.match(w.en, /Never burn, smash or open.*adult.*collection point/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(S.apply.mission.vi, /cùng người lớn.*đừng chạm vào/); assert.doesNotMatch(S.apply.mission.vi, /NaOH|CuSO₄|acid|dung dịch|ắc quy/);
  assert.match(Q['c8ww-a3'].model.vi, /khám và thử máu/);
});

/* ===== Widget ===== */
const OK = { filter: [1, 1, 0, 0, 2, 2], tank: [2, 0, 0, 1, 1, 2] }, GAMES = ['filter', 'tank'];
const LIST = { filter: model.FILTERS, tank: model.TANKS }, TASKS = { filter: ['filter-four', 'filter-all'], tank: ['tank-four', 'tank-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  const soluble = { iron: 'paper', salt: 'water', layers: 'water', half: 'split', cloudy: 'split', sulfate: 'paper' };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.result, g === 'filter' ? soluble[c.id] : model.verdict(c.ph, c.metal), c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3);
    if (g === 'filter') assert.equal(c.solid, { paper: 6, split: 3, water: 0 }[c.result], c.id);
  }));
  assert.match(S.explore.intro.vi, new RegExp('pH từ ' + model.RULE.low + ' đến ' + model.RULE.high + ' và kim loại không quá ' + model.RULE.metal + ' mg/L'));
  assert.equal(model.verdict(7, 1), 'go'); assert.equal(model.verdict(9.5, 0.2), 'acid', 'negative');
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); if (g === 'filter') assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:solid|ion|verdict)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.filter.concat(TASKS.tank));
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
  let w = open('filter'); const before = w.buttons();
  LIST.filter.forEach((c, i) => { play(w, 'filter', i, OK.filter[i]); assert.equal(count(w.svg(), 'solid'), c.solid, c.id); assert.equal(count(w.svg(), 'ion'), 6 - c.solid, c.id); });
  press(w, 'mode', 'tank'); LIST.tank.forEach((c, i) => { play(w, 'tank', i, OK.tank[i]); const x = nums(w.svg(), /class="now" data-x="([\d.]+)"/g); near((x[0] - 50) / 30 + 2, c.ph); near((x[1] - 50) / 30, c.metal); assert.match(w.svg(), new RegExp('data-k="' + c.result + '"')); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('filter', (s) => s.replace('lock[id] = true;', '')); OK.filter.forEach((_, i) => { press(w, 'filter-case', i); [0, 1, 2].forEach((p) => press(w, 'filter-pick', p)); }); assert.ok(w.calls.length);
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
  H.checkQuestions(lesson, { 'c8ww-c1': 2, 'c8ww-c2': 0, 'c8ww-p1': 1, 'c8ww-p2': 2, 'c8ww-p4': 0, 'c8ww-p5': 1, 'c8ww-p6': 0, 'c8ww-a1': 1 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8ww-p2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/BaCl₂|BaSO₄|AgCl|Ag₂SO₄|NiSO₄ \+|Ni\(OH\)₂|bể cát|sand bed|pH 8, lọc|nhóm OH|OH groups|đun cạn|CuSO₄ \+ 2H₂O|bể trộn|máy đo|m³/i); assert.equal(hit && hit[0], null);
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
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<!\p{L})[Ee]m(?!\p{L})/u, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
