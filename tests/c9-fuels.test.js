'use strict';
/* c9-fuels: equations balanced, numbers recomputed, pictures measured, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-fuels';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c9-fuels/distillation-tower'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain');
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);
const nums = (s, re) => [...s.matchAll(re)].map((m) => Number(m[1]));

/* ===== Checks kept from the first version ===== */
test('widget model fraction() returns qualitative distillation fractions', () => {
  [[1, 1], [3, 3], [5, 5], [30, 1], [380, 5]].forEach(([t, level]) => assert.equal(model.fraction(t).level, level));
});
test('the deposit picture has three layers: gas over oil over salt water, in porous rock', () => {
  const svg = chains[0].items[1].svg;
  assert.ok(svg.indexOf('class="gas"') < svg.indexOf('class="oil"') && svg.indexOf('class="oil"') < svg.indexOf('class="brine"'));
  assert.match(svg, /class="oil" d="M52,84 H196 L232,112 V140/); assert.match(svg, /class="brine" x="16" y="140"/);
  const ys = nums(svg, /class="grain" cx="[\d.]+" cy="(\d+)"/g);
  assert.ok(ys.some((y) => y < 84) && ys.some((y) => y > 84 && y < 140) && ys.some((y) => y > 140), 'grains in every layer');
  assert.notEqual(S.hook.figure.svg, svg);
});
test('question count and review cards meet the minimum', () => {
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9); assert.ok(S.review.cards.length >= 5);
});
test('schema, version, hook', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
});

/* ===== Chemistry and numbers ===== */
const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉'].map((c, i) => [c, i]));
function atoms(f) { const o = {}; for (const a of f.replace(/[₀-₉]/g, (c) => SUB[c]).matchAll(/([A-Z][a-z]?)(\d*)/g)) o[a[1]] = (o[a[1]] || 0) + Number(a[2] || 1); return o; }
function side(s) {
  const out = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/); Object.entries(atoms(m[2])).forEach(([k, n]) => { out[k] = (out[k] || 0) + n * Number(m[1] || 1); }); });
  return Object.entries(out).sort();
}
const molar = (f) => Object.entries(atoms(f)).reduce((s, [k, n]) => s + n * { C: 12, H: 1, O: 16 }[k], 0);
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*)+', EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*', 'g');
test('every equation is balanced, in texts, pictures and widget', () => {
  const seen = new Set(); let arrows = 0;
  (function walk(o) {
    if (typeof o === 'string') { const m = o.match(EQ) || []; arrows += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })([S, model.TOWER, model.LEAK]);
  assert.equal(arrows, 0, 'every → belongs to a full equation');
  assert.deepEqual([...seen].sort(), ['2CH₄ + 3O₂ → 2CO + 4H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O']);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  assert.notDeepEqual(side('CH₄ + O₂'), side('CO₂ + 2H₂O'), 'negative');
});
test('figures: methane shares, carbon beads, molar masses', () => {
  const g = chains[0].items[2].svg, count = (c) => (g.match(new RegExp('class="' + c + '"', 'g')) || []).length;
  assert.deepEqual([count('a ch4') / 20, count('a other') / 20, count('b ch4') / 20, count('b other') / 20], [0.75, 0.25, 0.95, 0.05]);
  assert.match(H.svgWords(g, 'vi'), /75% CH₄.*95% CH₄/);
  const m = chains[1].items[0].svg;
  ['C₃H₈', 'C₈H₁₈', 'C₁₂H₂₆'].forEach((f) => { const a = atoms(f); assert.equal((m.match(new RegExp('class="c' + a.C + '"', 'g')) || []).length, a.C, f); assert.equal(a.H, 2 * a.C + 2); assert.ok(m.includes(f)); });
  assert.deepEqual([molar('CH₄'), molar('C₃H₈'), molar('C₄H₁₀')], [16, 44, 58]);
  assert.match(H.svgWords(chains[2].items[3].svg, 'vi'), /M = 16.*M = 44, 58/);
});
test('p3, p5, a1: answers recomputed from the data shown', () => {
  const rows = [...Q['c9fu-p3'].figure.alt.vi.matchAll(/(\d+) mL (C\S*?H[₀-₉]+)/g)].map((m) => [m[2], Number(m[1])]), A = Object.fromEntries(rows.slice(0, 4)), B = Object.fromEntries(rows.slice(4));
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0), lpg = (o) => o['C₃H₈'] + o['C₄H₁₀'];
  assert.deepEqual([sum(A), sum(B), lpg(A), lpg(B)], [100, 100, 2, 14]);
  assert.ok(Math.abs(B['CH₄'] - 75) < 5 && Math.abs(A['CH₄'] - 95) < 5);
  assert.deepEqual(nums(Q['c9fu-p3'].figure.svg, />(\d+) mL</g), ['CH₄', 'C₂H₆', 'C₃H₈', 'C₄H₁₀'].flatMap((k) => [A[k], B[k]]));
  const [need] = nums(Q['c9fu-p5'].prompt.vi, /(\d+) kJ/g), [gas] = nums(Q['c9fu-p5'].prompt.vi, /(\d+) g /g), per = nums(Q['c9fu-p5'].prompt.vi, /(\d+) kJ/g)[1];
  near(2219.2 / molar('C₃H₈'), per, 0.6, 'kJ per gram of propane (NIST)');
  assert.equal(need / (gas * per), 0.5); assert.ok(Q['c9fu-p5'].options[0].feedback.vi.includes(gas + ' · ' + per + ' = ' + gas * per));
  const each = Q['c9fu-a1'].options.map((o) => { const [l, n] = o.text.en.match(/\d+/g).map(Number); return l / n; });
  assert.deepEqual(each, [0.75, 2, 1, 1.75]); assert.equal(each.indexOf(Math.min(...each)), 0);
});
test('safety', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /mở cửa, khoá van, không bật tắt công tắc hay quạt, ra ngoài báo người lớn.*không tự đốt/);
  assert.match(w[0].en, /open the doors, close the valve, touch no switch or fan, go outside and tell an adult.*Never burn/);
  assert.match(w[1].vi, /không màu, không mùi.*than hay chạy bếp trong phòng đóng kín, không thông gió/);
  assert.match(w[1].en, /no colour and no smell.*closed room without ventilation/);
  assert.doesNotMatch(JSON.stringify(lesson), /indoors/i, 'gas stoves at home are not forbidden');
  assert.match(S.review.cards[5].back.en, /closed, unventilated room/);
  assert.match(S.apply.mission.vi, /người lớn.*không tự vặn van hay châm lửa/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { tower: [0, 2, 2, 1, 1, 0], leak: [1, 0, 0, 2, 2, 1] }, GAMES = ['tower', 'leak'], TASK = { tower: 'c9fu-t1', leak: 'c9fu-t2' };
const LIST = { tower: model.TOWER, leak: model.LEAK };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from boiling points and molar masses', () => {
  const cuts = [30, 190, 270, 350], out = (t) => 1 + cuts.filter((c) => t >= c).length;
  model.TOWER.forEach((c, i) => {
    assert.equal(c.answer, OK.tower[i], c.id);
    if (c.subs) assert.deepEqual(Array.from(c.subs, (s) => out(s[1]) === 3), [true, false, false]);
    else { assert.equal(c.picks[c.answer], out(c.boil)); const a = atoms(c.name); assert.equal(a.H, 2 * a.C + 2, c.name); }
  });
  const byC = model.TOWER.flatMap((c) => (c.subs ? Array.from(c.subs, (s) => [atoms(s[0]).C, s[1]]) : [[atoms(c.name).C, c.boil]])).sort((a, b) => a[0] - b[0]);
  byC.slice(1).forEach((p, i) => assert.ok(p[1] > byC[i][1], 'longer boils higher'));
  model.LEAK.forEach((c, i) => { assert.equal(c.M, molar(c.gas), c.gas); assert.equal(c.picks[c.answer], c.M > 35 ? 'down' : c.M < 23 ? 'up' : 'even'); assert.equal(c.answer, OK.leak[i]); });
  GAMES.forEach((g) => LIST[g].forEach((c) => assert.equal(new Set(c.options.map((o) => o.vi)).size, 3)));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(drop|gas)"/); assert.ok(!w.says('vi').includes(LIST[g][i].why.vi)); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task text says completes it', () => {
  GAMES.forEach((g, k) => {
    assert.match(S.explore.tasks[k].text.vi, /4 câu khác nhau/);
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
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  ['up', 'down', 'even'].forEach((k) => { const w = open('leak'); model.LEAK.forEach((c, i) => play(w, 'leak', i, c.picks.indexOf(k))); assert.deepEqual(w.calls, [], k); });
  const w = open('leak', (s) => s.replace('lock[id] = true;', '')); OK.leak.forEach((_, i) => { press(w, 'leak-case', i); [0, 1, 2].forEach((p) => press(w, 'leak-pick', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once', () => {
  const w = open('tower'), before = w.buttons();
  model.TOWER.forEach((c, i) => {
    play(w, 'tower', i, OK.tower[i]); const y = nums(w.svg(), /class="door hit" x="298" y="(\d+)"/g); assert.deepEqual(y, [26 + 50 * (c.out - 1)], c.id);
    if (!c.subs) nums(w.svg(), /class="drop" cx="\d+" cy="(\d+)"/g).forEach((v) => assert.ok(v > y[0] - 6 && v < y[0] + 44));
  });
  press(w, 'mode', 'leak');
  model.LEAK.forEach((c, i) => {
    play(w, 'leak', i, OK.leak[i]); const y = nums(w.svg(), /class="gas" cx="\d+" cy="(\d+)"/g);
    assert.deepEqual([Math.min(...y) < 60, Math.max(...y) > 170], { up: [true, false], down: [false, true], even: [true, true] }[c.out], c.id);
  });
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
  const ids = ['c9fu-c1', 'c9fu-p1', 'c9fu-p2', 'c9fu-p3', 'c9fu-p4', 'c9fu-p5', 'c9fu-p6', 'c9fu-a1', 'c9fu-a2', 'c9fu-a3'];
  assert.deepEqual(Object.keys(Q), ids.concat('c9fu-a4'));
  H.checkQuestions(lesson, Object.fromEntries(ids.map((id) => [id, 0]))); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c9fu-p2');
  assert.ok(H.wordCount(Q['c9fu-c1'].prompt.vi) <= 35);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal'); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/đầu báo|alarm|đau đầu|headache|xe buýt|\bbus\b|áo mưa|raincoat|tia lửa|spark|dâng lên|một nửa nhiệt/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, q.id + H.wordCount(o.feedback[l])); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Chính xác|Correct)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en.replace(/Vũng Tàu|Bạch Hổ/g, ''), /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|Textbook|Bảng \d)/i, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
