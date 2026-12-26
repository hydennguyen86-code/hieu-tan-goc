'use strict';
/* b8-biosphere v3: climate cards and depths checked against ranges typed again here, figures read back from their SVG, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-biosphere';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const raw = H.readLesson(), lesson = JSON.parse(nb(JSON.stringify(raw))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-biosphere/biome-trek'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const ids = (n) => n.map((x) => 'b8bi-' + x), words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(Object.keys(Q), ids(['c1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['rainforest', true], ['extreme', true], ['marine', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5', 'r6'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-ecosystem', 'b8-ecological-factors']);
  assert.doesNotMatch(JSON.stringify(lesson), /10[ ,]000 m|hàng chục nghìn mét/, 'the deepest sea is about 11 000 m');
});
test('hook: an everyday guess, no lesson term, the answer is not shown before it, the mountain question stays open', () => {
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    const before = words([S.hook.scenario, S.hook.prompt, S.hook.figure], l);
    assert.doesNotMatch(before, /mưa|khô hạn|sinh quyển|khu sinh học|\brain|\bdry|biosphere|biome/i);
    assert.doesNotMatch(words(S.hook, l), /lên cao|lạnh hơn|colder|higher up/i);
  });
  assert.doesNotMatch(S.hook.figure.svg, /#0284c7/, 'no rain drawn');
});
test('learning part: two chains with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'tip', 'check', 'chain', 'myth']); assert.deepEqual(chains.map((c) => c.items.length), [5, 3]);
  assert.equal(new Set(items.map((i) => i.svg)).size, 8);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['Sinh quyển', 'thạch quyển', 'khí quyển', 'thuỷ quyển', 'nhiệt độ', 'độ ẩm', 'khu sinh học', 'rừng mưa nhiệt đới', 'savan', 'sa mạc', 'rừng lá kim', 'đồng rêu hàn đới', 'rừng ôn đới', 'đồng cỏ ôn đới', 'nước ngọt', 'biển', 'tầng mặt', 'tầng giữa', 'tầng đáy', 'vùng ven bờ', 'vùng khơi'].forEach((x) => assert.ok(all.includes('**' + x + '**'), x));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});

/* What later questions ask for, in the words a child would meet too early. */
const EARLY = { vi: /tảo|algae|lên cao|độ cao|(?:ven bờ|gần bờ)[^.]*(?:giàu|nhiều loài|phong phú)|nước đứng|nước chảy|(?<![\d ])100 m(?!m)/i, en: /algae|higher up|altitude|(?:coast)[^.]*(?:richer|more species)|still water|flowing water|(?<![\d,])100 m(?!m)/i };
const COLD = { vi: ['đồng rêu', 'rừng lá kim', 'rừng ôn đới', 'rừng mưa nhiệt đới'], en: ['tundra', 'coniferous forest', 'temperate forest', 'tropical rainforest'] };
test('nothing before practice gives the answers of p1, p2, p4, p5 or the order asked in p6', () => {
  const inOrder = (t, l) => { const at = COLD[l].map((x) => t.toLowerCase().indexOf(x)); return at.every((x, i) => x >= 0 && (i === 0 || x > at[i - 1])); };
  ['vi', 'en'].forEach((l) => {
    const learn = words([S.hook, S.explore, S.why, S.summary], l), play = states().map((s) => s[l]);
    assert.doesNotMatch(learn, EARLY[l]); play.forEach((t) => assert.doesNotMatch(t, EARLY[l]));
    const chain = items.map((i) => i.text[l]).join(' '); assert.ok(!inOrder(chain, l), l + ' chain lists the biomes from cold to warm');
    assert.ok(!inOrder(M.CARD.map((c) => M.BIOMES[c.result][l]).join(' '), l), l + ' cards run from cold to warm');
  });
  assert.ok(inOrder('Tundra, coniferous forest, temperate forest, tropical rainforest', 'en'), 'negative'); assert.match('Tảo ở 100 m', EARLY.vi);
});

test('figures: one marine picture for lesson and summary, light fades, the hot panels get drier', () => {
  const light = items[6].svg, rays = [...light.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="[\d.]+" y2="([\d.]+)"[^>]*stroke="(#facc15|#fde68a)"/g)].map((m) => [+m[2], +m[3]]);
  const inBand = (a, b) => rays.filter((r) => r[0] >= a && r[1] <= b).length; assert.ok(inBand(40, 100) > inBand(100, 176) && inBand(100, 176) > 0); assert.equal(inBand(176, 400), 0);
  assert.equal(items[7].svg, S.summary.keyPoints[2].svg);
  const drops = (svg, a, b) => [...svg.matchAll(/<line x1="([\d.]+)"[^>]*stroke="#0284c7"/g)].filter((m) => +m[1] > a && +m[1] < b).length, hot = items[2].svg;
  assert.deepEqual([drops(hot, 8, 130), drops(hot, 139, 261), drops(hot, 270, 392)], [6, 2, 0]);
  const f = Q['b8bi-p5'].figure; assert.doesNotMatch(H.svgWords(f.svg, 'vi') + H.svgWords(f.svg, 'en') + f.alt.vi + f.alt.en, /lạnh|cold/i);
});

/* ===== Widget ===== */
const OK = { card: [0, 2, 2, 1, 1, 0], life: [1, 0, 0, 2, 2, 1], sea: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK);
const LIST = { card: M.CARD, life: M.LIFE, sea: M.SEA }, TASK = { card: 'rainforest', life: 'extreme', sea: 'marine' };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
let seen = null;
function states() {
  if (seen) return seen;
  seen = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => seen.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return seen;
}
test('model: biomes by temperature and rain, layers, every depth inside its own layer', () => {
  [['polar', 'wet', 'tundra'], ['subpolar', 'dry', 'taiga'], ['temperate', 'wet', 'temperate-forest'], ['temperate', 'medium', 'temperate-grassland'], ['temperate', 'dry', 'desert'], ['tropical', 'wet', 'tropical-rainforest'], ['tropical', 'medium', 'savanna'], ['tropical', 'dry', 'desert']].forEach((c) => assert.equal(M.biomeOf(c[0], c[1]).id, c[2]));
  [[0, 'surface'], [200, 'surface'], [201, 'middle'], [1500, 'middle'], [1501, 'bottom'], [11000, 'bottom']].forEach((c) => assert.equal(M.marineZone(c[0]), c[1]));
  assert.equal(M.MAX_DEPTH, 11000);
  const bands = { surface: [12, 78], middle: [78, 144], bottom: [144, 216] };
  for (let d = 0, last = 0; d <= 11000; d += 100) { const y = M.yOf(d), b = bands[M.marineZone(d)]; assert.ok(y >= b[0] - 0.01 && y <= b[1] + 0.01 && y >= last, d + ' m'); last = y; }
});
test('widget: each right answer checked against ranges typed again', () => {
  /* yearly rain (mm) and yearly mean temperature (°C) of the sources in lesson.js */
  const R = { 'tropical-rainforest': [20, 34, 1250, 6600], savanna: [20, 30, 500, 1270], 'temperate-grassland': [3, 18, 250, 750], 'temperate-forest': [3, 18, 750, 1500], taiga: [-6, 3, 400, 1000], tundra: [-20, -5, 150, 250], desert: [-5, 40, 0, 250] };
  const fits = (c, r) => c.temp >= r[0] && c.temp <= r[1] && c.rain >= r[2] && c.rain <= r[3];
  M.CARD.forEach((c) => {
    assert.ok(fits(c, R[c.result]), c.id); c.order.forEach((o) => { if (o !== c.result && o !== 'desert') assert.ok(!fits(c, R[o]), c.id + ' also fits ' + o); });
    ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(nb(c.say[l])), [Math.abs(c.temp), c.rain], c.id));
  });
  const frozen = M.CARD.find((c) => c.id === 'frozen'); assert.match(frozen.say.vi, /đóng băng/); assert.ok(frozen.order.includes('desert'), 'little rain alone would say desert');
  const twins = M.CARD.filter((c) => c.rain === 500); assert.equal(twins.length, 2); assert.notEqual(twins[0].result, twins[1].result, 'the same rain, another temperature, another biome');
  assert.deepEqual(Array.from(M.LIFE, (c) => c.result), ['desert', 'tropical-rainforest', 'tundra', 'tundra', 'tropical-rainforest', 'desert']);
  const DEPTH = { whale: [600, 600], eggs: [0, 200], tubeworm: [1900, 3600], lanternfish: [300, 1500], cucumber: [1501, 11000], flying: [0, 20] }, mid = (d) => (d <= 200 ? 'surface' : d <= 1500 ? 'middle' : 'bottom');
  M.SEA.forEach((c) => { const d = DEPTH[c.id]; assert.ok(c.depth >= d[0] && c.depth <= d[1], c.id); assert.equal(mid(d[1]), c.result); });
  GAMES.forEach((g) => { assert.deepEqual(Array.from(LIST[g], (c) => c.order.indexOf(c.result)), OK[g]); LIST[g].forEach((c) => assert.equal(new Set(c.order).size, 3)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(home|there)"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /[Đđ]úng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'))); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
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
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  ['life', 'sea'].forEach((g) => LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' always ' + k); }));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('card'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg(), bar = (k) => { const t = svg.match(new RegExp('<rect class="' + k + '"([^>]*)/>'))[1]; return H.num(t, 'width'); };
    assert.doesNotMatch(svg, />\?</);
    if (g === 'card') { near(bar('temp'), 340 * (c.temp + 20) / 55, 0.06); near(bar('rain'), 340 * c.rain / 3000, 0.06); }
    if (g === 'life') assert.equal(svg.match(/data-home="([\w-]+)"/)[1], c.result);
    if (g === 'sea') {
      const m = svg.match(/class="there" data-x="([\d.]+)" data-y="([\d.]+)"/), y = +m[2], b = { surface: [12, 78], middle: [78, 144], bottom: [144, 216] }[c.result]; assert.ok(y >= b[0] && y <= b[1], c.id);
      if (c.result === 'bottom') { const f = svg.match(/M112,144L390,208/); assert.ok(f); near(y, 144 + (+m[1] - 112) / 278 * 64, 0.1, 'stands on the floor'); }
    }
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('card', (s) => s.replace('lock[id] = true;', '')); OK.card.forEach((_, i) => { press(w, 'card-case', i); [0, 1, 2].forEach((p) => press(w, 'card-pick', p)); }); assert.ok(w.calls.length);
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'b8bi-c1': 1, 'b8bi-p1': 1, 'b8bi-p2': 0, 'b8bi-p3': 1, 'b8bi-p4': 1, 'b8bi-p5': 0, 'b8bi-p6': 1, 'b8bi-a2': 1, 'b8bi-a3': 0 }); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'b8bi-p5');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + ' ' + o.feedback.en).join(' ');
  assert.doesNotMatch(wrong('b8bi-p5'), /lạnh|colder|nhiệt độ|temperature/i); assert.doesNotMatch(wrong('b8bi-a2'), /quyển|sphere/i);
});
test('children never clean up a shore alone', () => { assert.match(Q['b8bi-a1'].model.vi, /luôn đi cùng bố mẹ hoặc thầy cô/); assert.match(Q['b8bi-a1'].points[2].en, /never pick up trash alone/); });
test('a no-break space inside long numbers and between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), re = /.{0,20}(?:\d \d{3}(?!\d)|\d (?:mm|cm|m|°C)(?![a-zà-ỹ]))/u, hit = src.match(re); assert.equal(hit && hit[0], null);
  M.CARD.concat(M.LIFE, M.SEA).forEach((c) => assert.doesNotMatch(c.say.vi + c.why.vi, re));
});
