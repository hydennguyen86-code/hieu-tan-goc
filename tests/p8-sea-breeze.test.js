'use strict';
/* p8-sea-breeze: temperature rise, order and curves recomputed from the numbers, winds read from the pictures, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-sea-breeze';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const clean = (x) => JSON.parse(JSON.stringify(x).replace(/\u00a0/g, ' '));   // no-break spaces read as spaces
const raw = H.readLesson(), lesson = clean(raw), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/breeze-lab'].model;
const PLACES = { 'p8sb-c1': 2, 'p8sb-c2': 0, 'p8sb-p2': 1, 'p8sb-p3': 0, 'p8sb-p4': 2, 'p8sb-p5': 1, 'p8sb-a1': 2, 'p8sb-a2': 0 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const all = (s, re) => [...s.matchAll(re)].map((m) => m[1]);
const way = (s, k) => all(s, new RegExp('class="' + k + '" data-(?:way|side)="(\\w+)"', 'g'))[0] || null;
const columns = (s) => all(s, /class="column"[^>]* height="([\d.]+)"/g).map(Number);

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(clean(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['p8sb-c1', 'p8sb-c2', 'p8sb-p1', 'p8sb-p2', 'p8sb-p3', 'p8sb-p4', 'p8sb-p5', 'p8sb-p6', 'p8sb-a1', 'p8sb-a2', 'p8sb-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-heat-transfer', 'p8-thermal-energy']);
});
test('numbers and units never split across lines in Vietnamese', () => {
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') { assert.doesNotMatch(o.vi, /\d (kg|°C|giờ|phút|mét)(?![\wà-ỹ])/, o.vi); return; }
    Object.values(o).forEach(walk);
  })(raw);
});
test('p1: rise worked out again from the prompt', () => {
  ['vi', 'en'].forEach((l) => {
    const x = Q['p8sb-p1'], [, times, sand, water, up] = H.numbersIn(x.prompt[l]);
    assert.deepEqual([times, sand, water, up], [5, 8, 4, 15]);
    assert.equal(sand * up / (water * times), x.answer);
    assert.deepEqual(x.commonErrors.map((e) => e.value), [up / times, up * sand / water, up * times]);
  });
});
test('p6: order follows land minus sea, not the hottest land; a2: water still holds the most heat', () => {
  ['vi', 'en'].forEach((l) => {
    const d = Q['p8sb-p6'].items.map((x) => H.numbersIn(x.text[l])), diff = d.map(([a, b]) => a - b);
    assert.deepEqual(diff, [...diff].sort((a, b) => a - b)); assert.equal(new Set(diff).size, 4);
    assert.notDeepEqual(d.map((x) => x[0]), d.map((x) => x[0]).sort((a, b) => a - b)); assert.notEqual(Math.max(...d.map((x) => x[0])), d[3][0]);
    assert.deepEqual(H.numbersIn(Q['p8sb-p6'].explain[l]).slice(0, 4), diff);
    const kg = Q['p8sb-a2'].options.map((o) => H.numbersIn(o.text[l])[0]), heat = kg.map((m, i) => m * (i === 0 ? model.C.water : model.C.sand));
    assert.equal(heat.indexOf(Math.max(...heat)), 0);
  });
  assert.ok(Math.abs(model.C.water / model.C.sand - 5) < 0.1, 'about five times');
});
test('a1: B swings most, C least, read from the curves', () => {
  const swing = {};
  [...Q['p8sb-a1'].figure.svg.matchAll(/<path d="([^"]+)"[^>]*class="curve" data-name="(\w)"/g)].forEach((m) => { const y = all(m[1], /[ML][\d.]+,([\d.]+)/g).map(Number); swing[m[2]] = Math.max(...y) - Math.min(...y); assert.ok(Math.abs(y[0] - y[24]) < 0.5, 'one full day'); });
  assert.deepEqual(Object.keys(swing).sort((a, b) => swing[b] - swing[a]), ['B', 'A', 'C']); assert.ok(swing.B > 2 * swing.A && swing.A > 2 * swing.C);
});
test('pictures: equal heat, columns and winds as the text says', () => {
  const up = columns(chains[0][0].svg), down = columns(chains[3][0].svg);
  assert.ok(Math.abs((up[0] - 20) / (up[1] - 20) - 5) < 0.1); assert.ok(Math.abs((100 - down[0]) / (100 - down[1]) - 5) < 0.1);
  const [push, loop, night] = [chains[1][1].svg, chains[2][0].svg, chains[2][1].svg];
  assert.deepEqual([way(push, 'low'), way(push, 'up'), way(push, 'high')], ['in', 'land', null], 'the return wind stays hidden until after c2');
  assert.deepEqual(['low', 'up', 'high', 'down'].map((k) => way(loop, k)), ['in', 'land', 'out', 'sea']);
  assert.deepEqual(['low', 'up', 'high', 'down'].map((k) => way(night, k)), ['out', 'sea', 'in', 'land']);
  const r = all(chains[3][1].svg, /class="range"[^>]* height="(\d+)"/g).map(Number); assert.ok(r[0] < r[1]);
  const e = Q['p8sb-p2'].figure.svg; assert.equal(columns(e).length, 0);
});
test('safety and sources', () => {
  const w = callouts('warning').map((b) => b.text.vi); assert.equal(w.length, 3); assert.equal(callouts('myth').length, 1);
  assert.match(w[0], /đi dép.*ít nhất 20 phút, không chườm đá/); assert.match(w[1], /đừng bơi ngược dòng.*bơi ngang theo bờ.*thả nổi.*gọi cứu hộ/); assert.match(w[2], /lên bờ ngay.*30 phút/);
  assert.match(Q['p8sb-a3'].explain.vi, /không được vùi trong cát/); assert.match(S.apply.mission.vi, /bên cạnh người lớn/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4500);
  ['noaa.gov/jetstream', 'people.ohio.edu', 'manoa.hawaii.edu', 'nsidc.org', 'epa.gov', 'ripcurrent-surviving', 'lightning-tips', 'healthychildren.org', 'nhs.wales', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
  const seen = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v)); assert.equal((seen.match(/nhiệt dung riêng/g) || []).length, 1, 'one neutral note only');
  const reasons = S.review.cards[0].back.vi; [/nhiều nhiệt hơn/, /xuống sâu/, /sóng trộn/, /bay hơi/].forEach((r) => assert.match(reasons, r));
});

/* ===== Widget ===== */
const OK = [[1, 0, 0, 2, 2, 1], [0, 1, 1, 2, 2, 0]], TASKS = ['p8sb-t1', 'p8sb-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from heat needed per degree and from the two temperatures', () => {
  const per = { sand: 0.83, soil: 0.8, stone: 0.8, water: 4.18 };
  model.PAIRS.forEach((c, i) => { const [a, b] = [c.a, c.b].map((x) => 1 / (x[1] * per[x[0]])); assert.equal(c.order.indexOf(Math.abs(a - b) < 1e-9 ? 'same' : a > b ? 'L' : 'R'), OK[0][i], c.id); });
  model.WINDS.forEach((c, i) => assert.equal(c.order.indexOf(c.land > c.sea ? 'in' : c.land < c.sea ? 'out' : 'none'), OK[1][i], c.id));
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g), start = {};
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      if (g === 0) { start[c.id] = columns(w.svg()); assert.deepEqual(start[c.id], [c.a[2], c.b[2]]); } else assert.equal(way(w.svg(), 'low'), null);
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.ok(w.says('vi').includes(c.why.vi));
      if (g === 0) { const d = columns(s).map((y, k) => Math.abs(y - start[c.id][k])), end = c.order[OK[0][i]]; assert.equal(end, Math.abs(d[0] - d[1]) < 0.2 ? 'same' : d[0] > d[1] ? 'L' : 'R', c.id); assert.ok(columns(s).every((y, k) => (c.cool ? y < start[c.id][k] : y > start[c.id][k]))); }
      else { const end = c.order[OK[1][i]]; assert.equal(way(s, 'low'), end === 'none' ? null : end); assert.equal(way(s, 'up'), end === 'none' ? null : end === 'in' ? 'land' : 'sea'); assert.equal(way(s, 'high'), null, 'c2 asks about the wind high up'); }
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
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 20);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('nothing seen before its question; what later questions ask stays out of the learning part', () => {
  H.checkSeenBefore(lesson, states(), 'p8sb-p5');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/mùa đông|winter|thuyền|boat|buồm|phù sa|muddy|nhà kính|greenhouse|bê tông|concrete|khói|smoke|nướng|grill/i); assert.equal(hit && hit[0], null);
  const early = words([S.hook, S.explore, S.why.blocks.slice(0, S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8sb-c2')).filter((b) => !b.question)]); assert.doesNotMatch(early, /trên cao|high up|hạ xuống/);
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
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<![\wà-ỹ])[Ee]m(?![\wà-ỹ])/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
