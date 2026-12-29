'use strict';
/* c8-acid-properties: equations balanced, particles counted, answers worked out again, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-acid-properties';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const copy = (x) => JSON.parse(JSON.stringify(x));
const PLACES = { 'c8ac-c1': 1, 'c8ac-c2': 2, 'c8ac-p1': 1, 'c8ac-p3': 0, 'c8ac-p4': 2, 'c8ac-p5': 0, 'c8ac-p6': 1, 'c8ac-a1': 2, 'c8ac-a2': 0 };
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

test('schema, version, ids, kinds, places, balance, limits', () => {
  assert.deepEqual(copy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['c8ac-c1', 'c8ac-c2', 'c8ac-p1', 'c8ac-p2', 'c8ac-p3', 'c8ac-p4', 'c8ac-p5', 'c8ac-p6', 'c8ac-a1', 'c8ac-a2', 'c8ac-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2].map((p) => Object.values(PLACES).filter((x) => x === p).length), [3, 3, 3]);
  assert.equal(Q['c8ac-p2'].type, 'numeric'); assert.equal(Q['c8ac-a3'].type, 'open'); assert.equal(Q['c8ac-p3'].kind, 'find-error'); assert.equal(Q['c8ac-p5'].kind, 'what-if');
  assert.equal(Q['c8ac-p1'].kind, 'connect'); assert.match(Q['c8ac-p1'].figure.svg, /^<svg/);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(b.question.prompt[l]) <= 35, b.question.id + l)));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8ac-r' + n));
});

/* ===== Chemistry ===== */
const SUB = { '₀': 0, '₁': 1, '₂': 2, '₃': 3, '₄': 4, '₅': 5, '₆': 6, '₇': 7, '₈': 8, '₉': 9 };
function atoms(side) {
  const out = {};
  side.split(' + ').forEach((term) => {
    const m = term.trim().match(/^(\d*)(.+)$/), k = Number(m[1] || 1);
    const f = m[2].replace(/[₀-₉]/g, (c) => SUB[c]).replace(/\(([^)]+)\)(\d+)/g, (_, g, n) => g.repeat(Number(n)));
    [...f.matchAll(/([A-Z][a-z]?)(\d*)/g)].forEach((a) => { out[a[1]] = (out[a[1]] || 0) + k * Number(a[2] || 1); });
  });
  return Object.entries(out).sort();
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z][A-Za-z₀-₉]*\\)[₀-₉]*)+', SIDE = TERM + '(?: \\+ ' + TERM + ')*', EQ = new RegExp(SIDE + ' → ' + SIDE, 'g');
const REAL = ['Zn + 2HCl → ZnCl₂ + H₂', 'Mg + 2HCl → MgCl₂ + H₂', 'Fe + H₂SO₄ → FeSO₄ + H₂', 'Zn + 2CH₃COOH → (CH₃COO)₂Zn + H₂', 'Fe + 2HCl → FeCl₂ + H₂'];
const FALSE_ONE = 'Cu + H₂SO₄ → CuSO₄ + H₂';
test('every equation is balanced; the only false one is Lan\'s', () => {
  const seen = new Set(); let loose = 0;
  (function walk(o) {
    if (typeof o === 'string') { const m = o.match(EQ) || []; loose += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); }
    else if (o && typeof o === 'object') Object.keys(o).forEach((k) => walk(o[k]));
  })([S, H.mount().model.METALS]);
  assert.equal(loose, 0); assert.deepEqual([...seen].sort(), REAL.concat(FALSE_ONE).sort());
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(atoms(p[0]), atoms(p[1]), e); });
  const others = copy(S); others.practice.questions = others.practice.questions.filter((x) => x.id !== 'c8ac-p3'); assert.ok(!JSON.stringify(others).includes(FALSE_ONE));
  assert.notDeepEqual(atoms('Cu + O₂'), atoms('CuO'), 'negative');
});
test('particles in the pictures: 6 Zn, 4 H⁺, 4 Cl⁻ before; 4 Zn, 2 Zn²⁺, 2 H₂, 4 Cl⁻ after (one more of each in the key)', () => {
  const [a, b] = [chain[3].svg, chain[4].svg];
  assert.deepEqual(['zn', 'h-ion', 'anion', 'h2', 'zn-ion'].map((c) => count(a, c)), [7, 5, 5, 0, 0]);
  assert.deepEqual(['zn', 'h-ion', 'anion', 'h2', 'zn-ion'].map((c) => count(b, c)), [4, 0, 4, 3, 3]);
  assert.equal(count(chain[8].svg, 'bubble'), 0); assert.ok(count(chain[7].svg, 'bubble') > 0);
  assert.equal((H.svgWords(chain[1].svg, 'vi').match(/H⁺/g) || []).length, 4);
});
test('answers worked out again', () => {
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['c8ac-p2'].prompt[l]); assert.deepEqual(n.slice(0, 2), [10, 10]); assert.equal(n[1] * 2 / 2 - n[0] * 1 / 2, Q['c8ac-p2'].answer);
    /* p1: open and unchanged = no gas; the closed one proves nothing */
    const fig = Q['c8ac-p1'].figure.svg, read = [...H.svgWords(fig, l).matchAll(/(\d+)[.,](\d+) g/g)].map((m) => Number(m[1] + '.' + m[2])), start = H.numbersIn(Q['c8ac-p1'].prompt[l])[0];
    assert.equal(start, 150); assert.equal(count(fig, 'lid'), 1); const lidX = Number(fig.match(/class="lid" x="(\d+)"/)[1]) + 18, xs = [68, 200, 332];
    const cu = read.map((r, i) => r === start && xs[i] !== lidX); assert.deepEqual(cu, [false, true, false]);
    assert.ok(H.right(Q['c8ac-p1'], l).endsWith('Y')); assert.ok(Math.abs(start - read[0] - 0.02) < 1e-9);
  });
  assert.ok(Q['c8ac-p2'].commonErrors.every((c) => c.value !== 5));
});
test('safety and sources', () => {
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /Không đựng acid trong đồ kim loại.*nhãn.*không trộn.*Javel.*chlorine/); assert.match(w[1].vi, /ít nhất 20 phút.*115/); assert.match(w[1].en, /at least 20 minutes.*115/); assert.match(w[2].vi, /thầy cô.*Ở nhà.*giấm hoặc chanh/);
  assert.match(S.apply.mission.vi, /giấm.*chanh.*không nếm.*rửa tay/); assert.doesNotMatch(S.apply.mission.vi, /HCl|H₂SO₄|kim loại|lửa|Javel/);
  ['c8ac-c1', 'c8ac-p2', 'c8ac-a1'].forEach((id) => assert.match(Q[id].prompt.vi, /[Cc]ô( giáo)? (cho|thả|cắt)/, id));
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4500); ['nhs.uk', 'healthdirect.gov.au', 'poison.org', 'bfr.bund.de', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); });
});

/* ===== Widget ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, c, p) => { press(w, 'case-' + g, c); press(w, 'pick-' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], TASKS = ['c8ac-t1', 'c8ac-t2'], M = H.mount().model;

test('widget: results follow from the rules', () => {
  M.METALS.forEach((c, i) => {
    const want = ['Mg', 'Zn', 'Fe'].includes(c.metal) ? 'h2' : 'none'; assert.equal(c.result, want, c.id); assert.equal(c.order.indexOf(want), OK[0][i], c.id); assert.equal(new Set(c.order).size, 3);
    assert.ok(c.salt.includes(c.metal) && c.salt.includes(M.ACIDS[c.acid])); assert.equal(/→/.test(c.why.vi), want === 'h2');
  });
  assert.equal(M.METALS.filter((c) => c.result === 'none').length, 3);
  M.JOBS.forEach((c, i) => {
    const fit = Object.keys(M.ACIDS).filter((a) => c.salt.includes(M.ACIDS[a])); assert.deepEqual(copy(fit), [c.result], c.id); assert.equal(c.order.indexOf(c.result), OK[1][i], c.id); assert.equal(new Set(c.order).size, 3);
    assert.ok(c.say.vi.includes(c.salt) && !c.say.vi.includes(c.result));
  });
});
test('widget: nothing done and no result before the guess; the picture follows the case', () => {
  [0, 1].forEach((g) => {
    const w = open(g), list = g ? M.JOBS : M.METALS;
    list.forEach((c, i) => { press(w, 'case-' + g, i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(h2|gone)"/); assert.doesNotMatch(w.role('msg-' + g).text('vi'), /Đúng\.|→/); });
    assert.deepEqual(w.calls, []);
    list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.doesNotMatch(s, />\?</);
      if (g) assert.ok(s.includes('>' + c.result + '<')); else assert.deepEqual(['solid', 'gone', 'h2', 'h-ion'].map((k) => count(s, k)), c.result === 'h2' ? [4, 2, 2, 0] : [6, 0, 0, 4], c.id);
    });
  });
});
test('widget: doing what the task texts say completes them, a repeated case does not count', () => {
  [0, 1].forEach((g) => {
    assert.match(S.explore.tasks[g].text.vi, /ngay lần đầu ở 4/); assert.ok(S.explore.tasks[g].text.vi.startsWith(M.GAMES[g].name.vi)); assert.ok(S.explore.tasks[g].text.en.startsWith(M.GAMES[g].name.en));
    const w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, []);
    play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, w = open(g);
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, 'pick-' + g, ok[0]); assert.match(w.says('vi'), /để sau/);
    assert.equal(find(w, 'case-' + g, 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, 'case-' + g, 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); play(w, g, 3, ok[3]); assert.equal(find(w, 'case-' + g, 1).getAttribute('data-mark'), 'ok', 'right ones stay right');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i))); assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    [0, 1, 2, 3].forEach((i) => play(x, g, i, ok[i])); assert.deepEqual(x.calls, [TASKS[g]]);
  });
});
test('widget: blind pressing and simple rhythms finish nothing', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  [0, 1].forEach((g) => {
    assert.ok(most(OK[g], 3) < M.NEED);
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, []); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, 'case-' + g, i); all.forEach((p) => press(w, 'pick-' + g, p)); }); assert.deepEqual(w.calls, []); });
    const list = g ? M.JOBS : M.METALS; list[0].order.forEach((k) => { const w = open(g); list.forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); });
  });
  const x = open(0, (s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(x, 'case-0', i); [0, 1, 2].forEach((p) => press(x, 'pick-0', p)); }); assert.ok(x.calls.length, 'negative: a file that never locks');
});
test('widget: buttons are made once', () => { const w = H.mount(), before = w.buttons(); play(w, 0, 0, 1); press(w, 'mode', 1); play(w, 1, 1, 1); w.buttons().forEach((b, i) => assert.equal(b, before[i])); });

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'case-' + g, i); snap(); press(w, 'pick-' + g, p); snap();
  }));
  return out;
}
test('rule 91: every figure and widget picture', () => {
  H.rule91Negatives(); const bad = [];
  H.allSvgs(S).concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual([...new Set(bad)], []);
});

/* ===== Words ===== */
test('nothing seen before its question; feedback never states the right option', () => {
  H.checkSeenBefore(lesson, states(), 'c8ac-c1');
  Object.values(Q).filter((q) => q.options).forEach((q) => q.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, q.id + ' ' + l); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const early = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = early.match(/lớp phủ|coating|quỳ ẩm|damp|nhôm|aluminium|máy mài|grinder|nổ(?!i)|explo|vòng|bracelet|150,00|hết rát|chỗ thoáng|fresh air/i); assert.equal(hit && hit[0], null);
});
test('both languages everywhere, no school-book names or codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
