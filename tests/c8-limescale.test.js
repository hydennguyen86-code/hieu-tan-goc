'use strict';
/* c8-limescale: equations and numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-limescale';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c8-limescale/kettle-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'c8ls-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8ls-r' + n));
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
test('every equation is balanced; the three of the lesson are there', () => {
  const seen = new Set(); let loose = 0;
  (function walk(o, k) {
    if (k === 'svg') return;
    if (typeof o === 'string') { const m = o.match(EQ) || []; loose += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); } else if (o && typeof o === 'object') Object.keys(o).forEach((x) => walk(o[x], x));
  })([S, model.WATERS, model.POURS]);
  assert.equal(loose, 0);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  ['Ca(HCO₃)₂ → CaCO₃ + CO₂ + H₂O', 'CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + CO₂ + H₂O', 'NaHCO₃ + CH₃COOH → CH₃COONa + CO₂ + H₂O'].forEach((e) => assert.ok(seen.has(e), e));
  assert.notDeepEqual(side('CaCO₃ + CH₃COOH'), side('(CH₃COO)₂Ca + CO₂ + H₂O'), 'negative');
  const acid = H.svgWords(S.why.blocks.filter((b) => b.type === 'chain')[2].items[0].svg, 'vi');
  assert.ok(acid.includes('CaCO₃ + 2CH₃COOH →') && acid.includes('(CH₃COO)₂Ca + CO₂ + H₂O'));
});
test('p4 recomputed from the prompt, with its usual mistakes', () => {
  const p = Q['c8ls-p4'], n = H.numbersIn(p.prompt.vi), mass = { Ca: 40, C: 12, O: 16, H: 1 };
  const M = (f) => { const x = atoms(f); return Object.keys(x).reduce((s, k) => s + mass[k] * x[k], 0); };
  assert.equal(M('CaCO₃'), 100); assert.equal(M('Ca(HCO₃)₂'), 162);
  [0.02, 3, 10, 100].forEach((v) => assert.ok(n.includes(v), String(v)));
  const mol = 0.02 / 10 * 3 * 10, near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' ' + y);
  near(mol * M('CaCO₃'), p.answer);
  [mol, mol / 10 * 100, mol * M('Ca(HCO₃)₂')].forEach((v, i) => near(p.commonErrors[i].value, v));
});
test('solubility table, soap foam and filters fit their questions', () => {
  const words = [...Q['c8ls-p1'].figure.svg.matchAll(/class="vi"[^>]*>([^<]+)</g)].map((m) => m[1]);
  assert.deepEqual(words, ['tan', 'tan', 'tan', 'không tan']);
  const svg = Q['c8ls-a1'].figure.svg, get = (re) => [...svg.matchAll(re)].map((m) => Number(m[1]));
  const foam = get(/class="foam"[^>]* height="([\d.]+)"/g), water = get(/height="([\d.]+)" rx="6"[^>]*/g);
  assert.equal(foam.length, 3); assert.equal(foam.indexOf(Math.max(...foam)), Q['c8ls-a1'].options.findIndex((o) => o.correct));
  assert.equal(new Set(water).size, 1); assert.match(Q['c8ls-a1'].prompt.vi, /giả sử/);
  const soft = [...S.why.blocks.filter((b) => b.type === 'chain')[1].items[0].svg.matchAll(/class="foam"[^>]* height="([\d.]+)"/g)].map((m) => Number(m[1]));
  assert.ok(soft[0] > soft[1], 'soft water foams more');
  const f = Q['c8ls-a2'].options.findIndex((o) => o.correct), rows = H.svgWords(Q['c8ls-a2'].figure.svg, 'vi');
  assert.equal('ABC'[f], 'B'); assert.match(rows, /Giữ Ca²⁺, thả Na⁺/);
  const hole = [...S.why.blocks.filter((b) => b.type === 'chain')[1].items[1].svg.matchAll(/class="hole"[^>]* r="(\d+)"/g)].map((m) => Number(m[1])); assert.ok(hole[0] > hole[1]);
});
test('order question: calcium enters the water before it can leave it', () => {
  assert.deepEqual(Q['c8ls-p3'].items.map((i) => (/ngấm/.test(i.text.vi) ? 1 : /hoà tan/.test(i.text.vi) ? 2 : /thoát/.test(i.text.vi) ? 3 : 4)), [1, 2, 3, 4]);
});
test('safety', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /cùng người lớn.*Không dùng hydrochloric acid.*Không trộn giấm với Javel hay nước tẩy bồn cầu.*nhôm/); assert.match(w.en, /Only with an adult.*Never use hydrochloric acid.*bleach/);
  const how = S.why.blocks.filter((b) => b.type === 'chain')[2].items[1].text.vi; assert.match(how, /Rút điện, chờ ấm nguội.*Tráng kĩ.*đổ bỏ/);
  assert.match(H.right(Q['c8ls-p6'], 'vi'), /hở/); assert.match(S.review.cards[4].back.vi, /áp suất/);
  model.POURS.filter((c) => c.result !== 'stop').forEach((c) => assert.match(c.kind.vi, /nguội và rút điện\. Người lớn/, c.id));
  assert.doesNotMatch(S.apply.mission.vi, /giấm|acid|Javel|đun/); assert.match(S.apply.mission.vi, /không uống/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { boil: [0, 2, 2, 1, 1, 0], pour: [1, 0, 0, 2, 2, 1] }, GAMES = ['boil', 'pour'];
const LIST = { boil: model.WATERS, pour: model.POURS }, TASKS = { boil: ['boil-four', 'boil-all'], pour: ['pour-four', 'pour-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  LIST.boil.forEach((c, i) => {
    const want = /HCO3/.test(c.id) ? 'crust' : /Cl/.test(c.id) ? 'dry' : 'none';   // heat breaks hydrogencarbonates down; chlorides stay dissolved; no salt, no layer
    assert.equal(c.result, want, c.id); assert.equal(c.order.indexOf(c.result), OK.boil[i]);
  });
  const act = { lemon: 'fizz', citric: 'fizz', salt: 'still', soap: 'still', javel: 'stop', plug: 'stop' };
  LIST.pour.forEach((c, i) => { assert.equal(c.result, act[c.id]); assert.equal(c.order.indexOf(c.result), OK.pour[i]); });
  GAMES.forEach((g) => LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), g === 'boil' ? /class="layer"/ : /class="(alarm|bubble)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.boil.concat(TASKS.pour));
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
  let w = open('boil'); const before = w.buttons(), layers = () => (w.svg().match(/class="layer"/g) || []).length, depth = () => Number(w.svg().match(/class="layer"[^>]* height="(\d+)"/)[1]);
  LIST.boil.forEach((c, i) => { play(w, 'boil', i, OK.boil[i]); assert.equal(layers(), { crust: 2, dry: 1, none: 0 }[c.result], c.id); });
  press(w, 'mode', 'pour');
  LIST.pour.forEach((c, i) => {
    press(w, 'pour-case', i); const d = depth(); press(w, 'pour-pick', OK.pour[i]);
    assert.equal(depth() < d, c.result === 'fizz', c.id); assert.equal(/class="bubble"/.test(w.svg()), c.result === 'fizz'); assert.equal(/class="alarm"/.test(w.svg()), c.result === 'stop');
  });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('boil', (s) => s.replace('lock[id] = true;', '')); OK.boil.forEach((_, i) => { press(w, 'boil-case', i); [0, 1, 2].forEach((p) => press(w, 'boil-pick', p)); }); assert.ok(w.calls.length);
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
  H.checkQuestions(lesson, { 'c8ls-c1': 2, 'c8ls-c2': 1, 'c8ls-p1': 0, 'c8ls-p2': 1, 'c8ls-p5': 0, 'c8ls-p6': 2, 'c8ls-a1': 1, 'c8ls-a2': 1 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8ls-p2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/baking soda|NaHCO₃|phích nước|vacuum flask|Na₂CO₃|nhũ đá|stalactite|lõi lọc|filter that|vặn chặt|để hở|leave .* open|áp suất|pressure|nước giặt/i); assert.equal(hit && hit[0], null);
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
