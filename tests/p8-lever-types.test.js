'use strict';
/* p8-lever-types: force and distance ratios recomputed, levers in the pictures measured, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-lever-types';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
/* Numbers use no-break spaces so a value never splits across lines; the rules below read them as plain spaces. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/lever-lab'].model, plainCopy = (x) => JSON.parse(JSON.stringify(x));
const PLACES = { 'p8lt-c1': 2, 'p8lt-c2': 1, 'p8lt-p3': 0, 'p8lt-p5': 2, 'p8lt-p6': 1, 'p8lt-a1': 0, 'p8lt-a2': 1 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const N = (id, l) => H.numbersIn(Q[id].prompt[l]);
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' / ' + b);
const attrs = (svg, cls, keys) => [...svg.matchAll(new RegExp('class="' + cls + '"([^>]*)>', 'g'))].map((m) => keys.map((k) => Number(m[1].match(new RegExp('(?:^|[ -])' + k + '="(-?[\\d.]+)"'))[1])));

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8lt-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(callouts('myth').length, 2); assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-lever', 'b8-movement']);
});

test('numbers: every answer worked out again from its prompt', () => {
  const sorted = (id, l) => [...new Set(N(id, l))].sort((a, b) => a - b);
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(sorted('p8lt-c2', l), [3, 10, 27]); assert.equal(H.numbersIn(H.right(Q['p8lt-c2'], l))[0], 10 * 27 / 3);
    const [hand, load, up] = N('p8lt-p2', l); assert.deepEqual([hand, load, up], [50, 300, 4]); assert.equal(up * load / hand, Q['p8lt-p2'].answer);
    assert.deepEqual(Q['p8lt-p2'].commonErrors.map((e) => e.value), [up, load / hand]);
    const ratio = Q['p8lt-p4'].items.map((i) => { const [h, j] = H.numbersIn(i.text[l]); return h / j; }); assert.deepEqual(ratio, [1.5, 2, 3, 6]);
    const len = Q['p8lt-p4'].items.map((i) => H.numbersIn(i.text[l])[0]); assert.notDeepEqual(len, [...len].sort((a, b) => a - b), 'the handle length alone does not give the order');
    assert.deepEqual(sorted('p8lt-a1', l), [5, 15, 80]); assert.deepEqual([1, 2, 3].map((n) => 5 * (80 - 20 * n) / (20 * n) >= 15), [true, false, false]);
    assert.deepEqual(sorted('p8lt-a2', l), [3, 4, 7, 20]); assert.deepEqual(Q['p8lt-a2'].options.map((o) => { const k = H.numbersIn(o.text[l])[0]; return 3 * k >= 7 && 20 / k >= 4; }), [false, true, false]);
  });
});
test('pictures: levers, marks and bars measured in the drawing', () => {
  const m = (svg) => attrs(svg, 'mini', ['hand', 'load']).map((v) => v.map((x) => x / 40));
  assert.deepEqual(m(Q['p8lt-c1'].figure.svg), [[7, 3], [3, 3], [2, 5]]);
  assert.deepEqual(m(chains[0][3].svg), [[7, 2], [2, 7]]); assert.deepEqual(m(chains[3][1].svg), [[4, 2], [8, 2]]);
  [chains[1][0].svg, chains[1][2].svg].forEach((s) => { const [[h, l, a, b]] = attrs(s, 'ends', ['hand', 'load', 'a', 'b']); near(h / l, a / b, 1e-9); });
  const v = [...chains[1][1].svg.matchAll(/width="([\d.]+)" height="26" fill="[^"]+" data-v="(\d+)"/g)].map((x) => [Number(x[1]), Number(x[2])]); assert.deepEqual(v.map((x) => x[1]), [2, 6, 30, 10]);
  near(v[0][0] / v[0][1], v[1][0] / v[1][1], 1e-9); near(v[2][0] / v[2][1], v[3][0] / v[3][1], 1e-9); assert.equal(v[0][1] * v[2][1], v[1][1] * v[3][1], 'force ratio = distance ratio');
  const tongs = attrs(S.hook.figure.svg, 'tongs', ['o', 'hand', 'load']); assert.ok(tongs[0][1] > tongs[0][2] && tongs[1][1] < tongs[1][2]);
  const gap = attrs(chains[2][2].svg, 'gap', ['d']).flat(); assert.ok(gap[1] > 2 * gap[0]);
  assert.deepEqual(attrs(Q['p8lt-a1'].figure.svg, 'place', ['x']).flat(), [130, 200, 270]); assert.match(Q['p8lt-a1'].figure.svg, /d="M60,184 H340"/);
});
test('safety, one neutral note on names, no formula of later grades, sources', () => {
  const w = callouts('warning'); assert.equal(w.length, 1); assert.match(w[0].text.vi, /không để ngón tay.*nhờ người lớn/); assert.match(w[0].text.en, /fingers out.*adults/);
  assert.match(callouts('tip')[0].text.vi, /có sách chia hai loại, có sách chia ba/); assert.match(Q['p8lt-p6'].explain.vi, /việc của thợ/); assert.match(S.apply.mission.vi, /kẹp phơi đồ/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /loại (1|2|3|I|II|III)\b|(first|second|third)[- ]class|\bjun\b|joule|công suất|sinh công|nhón gót|tiptoe|Chính xác!/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2600);
  ['openstax.org/books/college-physics-2e/pages/9-5', 'pages/9-6', 'wikipedia.org/wiki/Lever', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Widget ===== */
const OK = [[2, 0, 0, 1, 1, 2], [0, 1, 1, 2, 2, 0]], TASKS = ['p8lt-t1', 'p8lt-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the distances to O', () => {
  model.FORCES.forEach((c, i) => {
    const f = model.WEIGHT * c.b / c.a; assert.equal(c.order.indexOf(f < 12 ? 'save' : f > 12 ? 'cost' : 'even'), OK[0][i], c.id); assert.ok(Number.isInteger(f), c.id);
  });
  model.MOVES.forEach((c, i) => assert.equal(c.order.indexOf(c.move * c.b / c.a), OK[1][i], c.id));
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
  ['min', 'max'].forEach((k) => assert.ok(model.MOVES.filter((c) => model.reach(c) === Math[k](...c.order)).length < model.NEED, 'always the ' + k));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g);
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      if (g === 0) { assert.match(w.svg(), />\?</); assert.equal(w.svg().match(/class="force"/g).length, 1); } else assert.match(w.svg(), /data-hand="0" data-load="0"/);
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.ok(w.says('vi').includes(c.why.vi));
      if (g === 0) assert.deepEqual([...s.matchAll(/class="force"[^>]* width="([\d.]+)"/g)].map((x) => x[1] / 5.5), [12, 12 * c.b / c.a]);
      else assert.deepEqual(attrs(s, 'ends', ['hand', 'load'])[0], [3 * c.move, 3 * c.move * c.b / c.a]);
    });
  });
});
test('widget: tasks as written; a wrong guess waits for a new right one, never gets stuck', () => {
  S.explore.tasks.slice(0, 2).forEach((t, g) => { assert.match(t.text.vi, /đoán đúng ngay lần đầu 4/); assert.ok(t.text.vi.includes(model.GAMES[g].name.vi) && t.text.en.includes(model.GAMES[g].name.en)); });
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    let w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, ok[i])); play(w, g, 0, ok[0]); assert.deepEqual(w.calls, []); play(w, g, 3, ok[3]); assert.deepEqual(done(w), [TASKS[g]]);
    w = open(g); play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); play(w, g, 0, ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, 'case' + g, 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, 'case' + g, 0).getAttribute('data-mark'), '');
    w = open(g); ok.forEach((_, i) => play(w, g, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(w.calls, []);
    const before = w.buttons(); ok.forEach((p, i) => play(w, g, i, p)); assert.deepEqual(done(w), [TASKS[g]]); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  [0, 1].forEach((g) => {
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, 'case' + g, i); all.forEach((p) => press(w, 'pick' + g, p)); }); assert.deepEqual(w.calls, []); });
    const list = model.GAMES[g].list; [0, 1, 2].forEach((k) => { const w = open(g); list.forEach((c, i) => play(w, g, i, c.order.indexOf(g ? [...c.order].sort((a, b) => a - b)[k] : list[0].order[k]))); assert.deepEqual(w.calls, [], k); });
  });
  const w = open(0, (s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(w, 'case0', i); [0, 1, 2].forEach((p) => press(w, 'pick0', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < model.NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'case' + g, i); snap(); press(w, 'pick' + g, p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 24);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('nothing seen before its question; what later questions ask stays out of the learning part', () => {
  H.checkSeenBefore(lesson, states(), 'p8lt-a2');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/cần câu|fishing|phanh|brake|bơm|pump|thùng rác|\bbin\b|chổi|broom|búa|hammer|đũa|chopstick|kìm|pliers|\bchai\b|bottle|cơ sau khuỷu|triceps|gói đường|sugar/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.values(Q).filter((x) => x.options).forEach((x) => x.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(x, l))), x.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 18, x.id); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
