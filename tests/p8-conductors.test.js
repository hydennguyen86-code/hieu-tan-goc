'use strict';
/* p8-conductors: distance and adapter labels recomputed, poles and particles read from the pictures, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-conductors';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const clean = (x) => JSON.parse(JSON.stringify(x).replace(/\u00a0/g, ' '));   // no-break spaces read as spaces
const raw = H.readLesson(), lesson = clean(raw), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/carrier-lab'].model;
const PLACES = { 'p8cd-c1': 1, 'p8cd-c2': 2, 'p8cd-p2': 0, 'p8cd-p3': 2, 'p8cd-p4': 0, 'p8cd-p5': 2, 'p8cd-p6': 1, 'p8cd-a1': 1, 'p8cd-a2': 0 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const signs = (s) => [all(s, /class="(plus)"/g).length, all(s, /class="(minus)"/g).length];

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(clean(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['p8cd-c1', 'p8cd-c2', 'p8cd-p1', 'p8cd-p2', 'p8cd-p3', 'p8cd-p4', 'p8cd-p5', 'p8cd-p6', 'p8cd-a1', 'p8cd-a2', 'p8cd-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-charges', 'p8-circuits']);
});
test('numbers and units never split across lines in Vietnamese', () => {
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { assert.doesNotMatch(o.vi, /\d (mm|cm|m|V|A|giây|phút)(?![\wà-ỹ])/, o.vi); return; }
    Object.values(o).forEach(walk);
  })(raw);
});
test('p1: distance worked out again from the prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const [mm, min] = H.numbersIn(Q['p8cd-p1'].prompt[l]), cm = mm * min * 60 / 10;
    assert.ok(Math.abs(cm - Q['p8cd-p1'].answer) < 1e-9);
    assert.deepEqual(Q['p8cd-p1'].commonErrors.map((e) => e.value), [cm * 10, +(mm * min).toFixed(6), +(mm * min / 10).toFixed(6)]);
  });
  /* hook: at the measured 0.023 mm/s and even ten times faster, 5 m takes hours */
  assert.ok(5000 / 0.23 / 3600 > 2);
});
test('a2: only one adapter matches volts, poles and amperes', () => {
  const svg = Q['p8cd-a2'].figure.svg, v = all(H.svgWords(svg, 'vi'), /(\d+) V/g).map(Number), a = all(H.svgWords(svg, 'vi'), /(\d+) A/g).map(Number), pole = all(svg, /data-centre="(\w+)"/g);
  assert.deepEqual([v.length, a.length, pole.length], [4, 4, 4]);
  assert.deepEqual([0, 1, 2].map((i) => v[i] === v[3] && a[i] >= a[3] && pole[i] === pole[3]), [true, false, false]);
  assert.ok(v[2] === v[3] && a[2] === a[3], 'C is tempting: both numbers are equal');
});
test('pictures: poles, electrons in and out, one way or every way', () => {
  assert.deepEqual(all(Q['p8cd-p4'].figure.svg, /data-plus="(\w+)"/g), ['right', 'left']); assert.match(Q['p8cd-p4'].figure.svg, /data-lit="0"/);
  const free = signs(chains[0][1].svg); assert.deepEqual(free, [0, 13]);
  const keep = [...chains[1][2].svg.matchAll(/class="minus"><circle cx="(\d+)"/g)].map((m) => Number(m[1])); assert.equal(keep.filter((x) => x < 154).length, keep.filter((x) => x > 246).length);
  const way = (s) => [...s.matchAll(/<path d="M([\d.-]+),([\d.-]+) L([\d.-]+),([\d.-]+) M/g)].map((m) => Math.round(Math.atan2(m[4] - m[2], m[3] - m[1]) * 180 / Math.PI));
  assert.equal(new Set(way(chains[0][2].svg)).size, 1); const r = way(Q['p8cd-c1'].figure.svg); assert.equal(r.length, 6); assert.equal(new Set(r).size, 6);
  const sum = r.reduce((s, d) => [s[0] + Math.cos(d * Math.PI / 180), s[1] + Math.sin(d * Math.PI / 180)], [0, 0]); assert.ok(Math.hypot(...sum) < 1, 'no common direction');
  assert.match(chains[3][2].svg, /data-plus="right"/); assert.match(chains[1][0].svg, /data-plus="left"/);
  const bar = all(chains[4][1].svg, /class="bar"[^>]* width="(\d+)"/g).map(Number); assert.equal(bar[1] / bar[0], 3);
});
test('safety and sources', () => {
  const w = callouts('warning').map((b) => b.text.vi); assert.equal(w.length, 3); assert.equal(callouts('myth').length, 1);
  assert.match(w[0], /không thử với ổ điện, không mở pin hay bộ sạc/); assert.match(w[1], /đừng chạm, đừng sạc.*114/); assert.match(w[2], /115.*dù bé chưa đau.*Đừng gây nôn/);
  assert.match(S.apply.mission.vi, /Cùng người lớn.*chỉ nhìn, không tháo pin/); assert.match(Q['p8cd-p2'].explain.vi, /tay ướt vẫn luôn nguy hiểm/); assert.match(Q['p8cd-p3'].explain.vi, /không trèo cột, không dùng sào/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 3900);
  ['poison.org', 'cpsc.gov', 'firescotland.gov.uk', 'pfes.nt.gov.au', 'consumer.org.hk', 'Drift_velocity', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  assert.doesNotMatch(JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)), /Ohm|điện trở|công suất/);
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], TASKS = ['p8cd-t1', 'p8cd-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from what the clips touch and what is inside', () => {
  const bench = { key: ['metal', 'metal', 1], cable: ['plastic', 'plastic', 1], foil: ['metal', 'metal', 0], coins: ['metal', 'metal', 1], scissors: ['metal', 'plastic', 1], clips: ['metal', 'metal', 0] };
  model.BENCH.forEach((c, i) => { const [a, b, joined] = bench[c.id]; assert.equal(c.order.indexOf(a === 'plastic' || b === 'plastic' ? 'ins' : joined ? 'on' : 'gap'), OK[0][i], c.id); });
  const carrier = { al: 'e', steel: 'e', brine: 'ion', tap: 'ion', glass: 'none', salt: 'none' };
  model.INSIDE.forEach((c, i) => assert.equal(c.order.indexOf(carrier[c.id]), OK[1][i], c.id));
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g);
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      if (g === 0) assert.match(w.svg(), /data-lit="0"/); else { assert.match(w.svg(), />\?</); assert.deepEqual(signs(w.svg()), [0, 0]); }
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.ok(w.says('vi').includes(c.why.vi));
      if (g === 0) assert.match(s, new RegExp('data-lit="' + (c.end === 'on' ? 1 : 0) + '"'));
      else { const [p, m] = signs(s); assert.deepEqual([p > 0, m > 0], c.end === 'e' ? [false, true] : [true, true], c.id); }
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
    const list = model.GAMES[g].list; list[0].order.forEach((k) => { const w = open(g); list.forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], k); });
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
  /* "adapter a" is only the start of "adapter and" / "adapter are" */
  H.checkSeenBefore(lesson, states(), 'p8cd-p5', null, /^en p8cd-a2: "adapter a" already in chain/);
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/nước cất|distilled|\btre\b|bamboo|diều|kite|lắp ngược|backwards|pin cũ|old cell|lối ra|lối thoát|escape|\btán\b|shed|wifi|router|không sạc được/i); assert.equal(hit && hit[0], null);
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
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); if (!/apply\.questions\.2/.test(at)) assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at);   // a3 is about a little brother
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
