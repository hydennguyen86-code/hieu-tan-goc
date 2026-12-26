'use strict';
/* c9-organic-alkanes: valences counted on every drawn molecule, equations balanced, numbers recomputed, widget played with real presses,
 * nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c9-organic-alkanes';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID, 'c9-nonmetals'] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/alkane-builder'].model;
const chains = S.why.blocks.filter((b) => b.type === 'chain');
const nums = (s, re) => [...s.matchAll(re)].map((m) => Number(m[1]));

/* ===== Checks kept from the first version ===== */
test('schema, version, hook, number of questions', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9); assert.equal(S.review.cards.length, 6);
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
});
test('widget model computes C_n H_{2n+2} and names accurately', () => {
  assert.deepEqual([1, 2, 3, 4].map((n) => model.formula(n).ascii), ['CH4', 'C2H6', 'C3H8', 'C4H10']);
  assert.deepEqual([1, 2, 3, 4].map((n) => model.formula(n).name), ['Methane', 'Ethane', 'Propane', 'Butane']);
  assert.equal(model.formula(4).singleBonds, 13); assert.equal(model.formula(3).condensed, 'CH₃–CH₂–CH₃'); assert.equal(model.formula(4).condensed, 'CH₃–CH₂–CH₂–CH₃');
});

/* ===== Chemistry and numbers ===== */
const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉'].map((c, i) => [c, i])), VAL = { C: 4, N: 3, O: 2, H: 1, Cl: 1 };
function atoms(f) {   // brackets with a number after them are multiplied out
  f = f.replace(/[₀-₉]/g, (c) => SUB[c]).replace(/[–=]/g, '').replace(/\(([^)]*)\)(\d*)/g, (_, g, n) => g.repeat(Number(n || 1)));
  const o = {}; for (const a of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) o[a[1]] = (o[a[1]] || 0) + Number(a[2] || 1); return o;
}
function side(s) {
  const out = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/); Object.entries(atoms(m[2])).forEach(([k, n]) => { out[k] = (out[k] || 0) + n * Number(m[1] || 1); }); });
  return Object.entries(out).sort();
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*)+', EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*', 'g');
test('every equation is balanced, in texts, pictures and cards', () => {
  const seen = new Set(); let arrows = 0;
  (function walk(o) {
    if (typeof o === 'string') { const m = o.match(EQ) || []; arrows += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })([S, model.BUILD, model.SORT]);
  assert.equal(arrows, 0, 'every → belongs to a full equation');
  assert.deepEqual([...seen].sort(), ['2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O', '2H₂ + O₂ → 2H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O']);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  assert.notDeepEqual(side('C₃H₈ + 4O₂'), side('3CO₂ + 4H₂O'), 'negative');
});
/** Reads a drawn structure back: letters are atoms, lines of class cls join the two atoms they point at; returns the molecules. */
function structures(svg, cls) {
  const at = [...svg.matchAll(/<text x="([\d.]+)"[^>]*? y="([\d.]+)"[^>]*>(C|H|O|N|Cl)<\/text>/g)].map((m) => ({ x: +m[1], y: +m[2] - 8, e: m[3], n: 0, to: new Set() }));
  const lines = [...svg.matchAll(/<line class="(\w+)" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g)].filter((m) => cls.includes(m[1]));
  lines.forEach((m) => {
    const [x1, y1, x2, y2] = m.slice(2).map(Number), end = (x, y) => at.map((a, i) => [Math.hypot(a.x - x, a.y - y), i]).sort((a, b) => a[0] - b[0])[0];
    const a = end(x1, y1), b = end(x2, y2); assert.ok(a[0] < 25 && b[0] < 25 && a[1] !== b[1], 'bond ends at atoms');
    at[a[1]].n++; at[b[1]].n++; at[a[1]].to.add(b[1]); at[b[1]].to.add(a[1]);
  });
  const left = new Set(at.keys()), out = [];
  while (left.size) {
    const todo = [left.values().next().value], mol = []; left.delete(todo[0]);
    while (todo.length) { const i = todo.pop(); mol.push(at[i]); at[i].to.forEach((j) => { if (left.delete(j)) todo.push(j); }); }
    out.push(mol);
  }
  return out.map((m) => ({ full: m.every((a) => a.n === VAL[a.e]), over: m.some((a) => a.n > VAL[a.e]), count: m.reduce((o, a) => ({ ...o, [a.e]: (o[a.e] || 0) + 1 }), {}) }));
}
test('figures: structures have full valences and the right atoms', () => {
  const [org, fam] = chains;
  assert.deepEqual(structures(org.items[3].svg, ['bd']), [1, 2].map(() => ({ full: true, over: false, count: { C: 2, O: 1, H: 6 } })).map((m, i) => (i ? { ...m, count: { C: 2, H: 6, O: 1 } } : m)));
  assert.deepEqual(structures(fam.items[2].svg, ['bd']), [{ full: true, over: false, count: { C: 4, H: 10 } }]);
  assert.equal((fam.items[2].svg.match(/class="pair"/g) || []).length, 4); assert.equal((fam.items[2].svg.match(/class="end"/g) || []).length, 2);
  const three = structures(org.items[2].svg, ['bd']); assert.equal(three.length, 3); three.forEach((m) => { assert.deepEqual(m.count, { C: 4 }); assert.equal(m.over, false); });
  assert.deepEqual((org.items[2].svg.match(/class="bd"/g) || []).length, 3 + 3 + 4, 'chain, branched chain, ring');
  Object.entries({ C: 4, N: 3, O: 2, H: 1 }).forEach(([e, n]) => assert.equal((org.items[1].svg.match(new RegExp('class="stub ' + e + '"', 'g')) || []).length, n, e));
  const four = H.svgWords(fam.items[1].svg, 'vi').split(' · ');
  assert.equal(four.length, 8); for (let i = 0; i < 4; i++) { const n = i + 1; assert.deepEqual(atoms(four[2 * i]), { C: n, H: 2 * n + 2 }); assert.deepEqual(atoms(four[2 * i + 1]), atoms(four[2 * i])); }
  ['C₃H₈', 'C₈H₁₈', 'C₂₅H₅₂'].forEach((f) => { assert.ok(chains[2].items[4].svg.includes(f)); const a = atoms(f); assert.equal(a.H, 2 * a.C + 2, f); });
});
test('c1, p1: the right option follows from counting atoms and bonds', () => {
  const key = (f) => JSON.stringify(Object.entries(atoms(f)).sort()), flip = (f) => f.split('–').reverse().map((g) => (g === 'OH' ? 'HO' : g === 'HO' ? 'OH' : g)).join('–');
  assert.deepEqual(Q['c9oa-c1'].options.map((o) => { const [a, b] = o.text.vi.replace(/\u2060/g, '').split(' và '); return key(a) === key(b) && flip(a) !== b; }), [true, false, false, false]);
  const wrong = Q['c9oa-p1'].prompt.vi.match(/CH₃–CH₃–CH₃/)[0].split('–'), bonds = wrong.map((g, i) => atoms(g).H + (i ? 1 : 0) + (i < wrong.length - 1 ? 1 : 0));
  assert.deepEqual(bonds, [4, 5, 4]);
});
test('p2, p5, a1, a3: answers recomputed from the prompt', () => {
  const h = nums(Q['c9oa-p2'].prompt.vi, /chứa (\d+) nguyên tử hydrogen/g)[0]; assert.equal(Q['c9oa-p2'].answer, (h - 2) / 2);
  const m = nums(Q['c9oa-p5'].prompt.vi, /(\d+) mol propane/g)[0]; assert.equal(Q['c9oa-p5'].answer, m * atoms('C₃H₈').C);
  const [air, pro, bu] = Q['c9oa-a1'].prompt.en.match(/−[\d.]+/g).map((s) => -Number(s.slice(1))); assert.ok(pro < air && air < bu, 'propane is a gas, butane is not');
  const heat = [...Q['c9oa-a3'].prompt.en.matchAll(/about ([\d,]+) kJ/g)].map((x) => Number(x[1].replace(',', '')));
  assert.ok(Math.abs(heat[0] - 890.7) < 5 && Math.abs(heat[1] - 2877.5) < 5, 'NIST');
  assert.ok(heat[0] / atoms('CH₄').C > heat[1] / atoms('C₄H₁₀').C); assert.equal(heat[1] / 4, 720);
});
test('safety and myths', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /không tự châm bếp gas, bật lửa hay xăng.*đừng chạm vào công tắc điện.*mở cửa, ra ngoài rồi báo người lớn/);
  assert.match(w[0].en, /Never light.*do not touch any electric switch.*go outside and tell an adult/);
  assert.match(S.hook.reveal.vi, /đừng nghịch bật lửa/); assert.match(Q['c9oa-a1'].explain.vi, /không mang vào lều/);
  assert.doesNotMatch(S.apply.mission.vi, /gas|lửa|đốt/); assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { build: [2, 0, 0, 1, 1, 2], sort: [0, 1, 1, 2, 2, 0] }, GAMES = ['build', 'sort'], TASK = { build: 'c9oa-t1', sort: 'c9oa-t2' };
const LIST = { build: model.BUILD, sort: model.SORT };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from valences and from the composition', () => {
  model.BUILD.forEach((c, i) => {
    const used = Array.from(c.atoms, () => 0); c.bonds.forEach((b) => { used[b[0]] += b[2]; used[b[1]] += b[2]; });
    const need = c.atoms.reduce((s, a, k) => s + VAL[a[0]] - used[k], 0);
    assert.equal(c.answer, OK.build[i], c.id); assert.equal(c.picks[c.answer], need, c.id); assert.equal(atoms(c.f).H, need, c.f);
  });
  model.SORT.forEach((c, i) => {
    const a = atoms(c.f), carbonate = /CO₃/.test(c.f), alkane = Object.keys(a).sort().join() === 'C,H' && a.H === 2 * a.C + 2 && !/=/.test(c.f);
    assert.equal(c.answer, OK.sort[i], c.id); assert.equal(c.out, carbonate ? 'ino' : alkane ? 'alk' : 'org', c.f);
  });
  GAMES.forEach((g) => LIST[g].forEach((c) => assert.equal(new Set(c.options.map((o) => o.vi)).size, 3)));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?( H)?</); assert.doesNotMatch(w.svg(), /class="(bh|mark)"/); assert.ok(!w.says('vi').includes(LIST[g][i].why.vi)); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task text says completes it', () => {
  GAMES.forEach((g, k) => {
    assert.match(S.explore.tasks[k].text.vi, /4 (câu|chất) khác nhau/); assert.ok(S.explore.tasks[k].text.vi.includes(k ? 'Xếp nhóm' : 'Gắn H'));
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
  ['alk', 'org', 'ino'].forEach((k) => { const w = open('sort'); model.SORT.forEach((c, i) => play(w, 'sort', i, c.picks.indexOf(k))); assert.deepEqual(w.calls, [], k); });
  [0, 1, 2].forEach((r) => { const w = open('build'); model.BUILD.forEach((c, i) => play(w, 'build', i, c.picks.indexOf(Array.from(c.picks).sort((a, b) => a - b)[r]))); assert.deepEqual(w.calls, [], 'always the smallest, middle or largest number'); });
  const w = open('sort', (s) => s.replace('lock[id] = true;', '')); OK.sort.forEach((_, i) => { press(w, 'sort-case', i); [0, 1, 2].forEach((p) => press(w, 'sort-pick', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once', () => {
  const w = open('build'), before = w.buttons();
  model.BUILD.forEach((c, i) => {
    press(w, 'build-case', i); assert.equal(structures(w.svg(), ['bd', 'bh'])[0].full, false, c.id);
    press(w, 'build-pick', OK.build[i]); const m = structures(w.svg(), ['bd', 'bh']); assert.equal(m.length, 1); assert.ok(m[0].full, c.id + ' every valence is full'); assert.deepEqual(m[0].count, atoms(c.f));
  });
  press(w, 'mode', 'sort');
  model.SORT.forEach((c, i) => {
    play(w, 'sort', i, OK.sort[i]); const s = w.svg(); assert.match(s, new RegExp('class="zone ' + c.out + ' hit"'));
    const mark = s.match(/class="mark" cx="(\d+)" cy="(\d+)"/).slice(1).map(Number), inside = (k) => { const z = s.match(new RegExp('class="zone ' + k + '(?: hit)?" x="(\\d+)" y="(\\d+)" width="(\\d+)" height="(\\d+)"')).slice(1).map(Number); return mark[0] > z[0] && mark[0] < z[0] + z[2] && mark[1] > z[1] && mark[1] < z[1] + z[3]; };
    assert.deepEqual(['ino', 'org', 'alk'].map(inside), { ino: [true, false, false], org: [false, true, false], alk: [false, true, true] }[c.out], c.f);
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
  const ids = ['c9oa-c1', 'c9oa-p1', 'c9oa-p3', 'c9oa-p4', 'c9oa-p6', 'c9oa-a1', 'c9oa-a2', 'c9oa-a3'];
  assert.deepEqual(Object.keys(Q).sort(), ids.concat('c9oa-p2', 'c9oa-p5', 'c9oa-a4').sort());
  H.checkQuestions(lesson, Object.fromEntries(ids.map((id) => [id, 0]))); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'c9oa-a2');
  assert.ok(H.wordCount(Q['c9oa-c1'].prompt.vi) <= 35);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, H.wordCount(k.text[l]) + k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/C₁₂H₂₆|C₃H₈O|CH₃–O–CH₂|năm liên kết|five bonds|3CO₂|hơ nóng|lỗ khí|air hole|−42|−0,5|890|2 880/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; hints hold no result', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 18, q.id + H.wordCount(o.feedback[l])); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right|Chính xác|Correct)/); }
  })));
  ['c9oa-p2', 'c9oa-p5'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(!H.numbersIn(Q[id].wrongFeedback[l]).includes(Q[id].answer), id)));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en.replace(/Wöhler/g, ''), /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹì]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|Textbook|Bảng \d)/i, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
