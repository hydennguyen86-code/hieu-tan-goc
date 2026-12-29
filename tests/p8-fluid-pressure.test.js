'use strict';
/* p8-fluid-pressure: numbers recomputed, pictures measured from the SVG, three games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-fluid-pressure', WIDGET = ID + '/diver-depth';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, model = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items), calls = S.why.blocks.filter((b) => b.type === 'callout');
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const attr = H.attr, num = H.num;
/** The one element with this class, as an attribute string. */
const byClass = (svg, cls) => { const m = [...svg.matchAll(new RegExp('<\\w+ class="' + cls + '"([^>]*)/>', 'g'))]; assert.equal(m.length, 1, cls); return m[0][1]; };
/** Arrows of one class: tail, tip, whole length with the head. */
const arrows = (svg, cls) => [...svg.matchAll(new RegExp('<line class="' + cls + '"([^>]*)/><polygon points="([^" ]+)', 'g'))].map((m) => {
  const a = { x: num(m[1], 'x1'), y: num(m[1], 'y1') }, t = m[2].split(',').map(Number), b = { x: t[0], y: t[1] }, e = { x: num(m[1], 'x2'), y: num(m[1], 'y2') };
  near(Math.hypot(a.x - e.x, a.y - e.y) + Math.hypot(e.x - b.x, e.y - b.y), Math.hypot(a.x - b.x, a.y - b.y), 0.15, cls + ' head in line');
  return { tail: a, tip: b, len: Math.hypot(a.x - b.x, a.y - b.y) };
});
const one = (svg, cls) => { const a = arrows(svg, cls); assert.equal(a.length, 1, cls); return a[0]; };

test('schema, version, ids, curriculum, old model functions', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(Object.keys(Q), ['chk1', 'chk2', 'p1', 'p2', 'p3', 'p4', 'p5', 'a1', 'a2', 'a3'].map((x) => 'p8fp-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5, 6].map((n) => 'p8fp-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['deep', true], ['ear', true], ['pascal', true]]);
  assert.equal(/p\s*=\s*d\s*[·*×.]?\s*h/i.test(JSON.stringify(lesson)), false, 'no p = d·h');
  ['p8-pressure', 'p8-density'].forEach((id) => assert.ok(S.summary.links.some((l) => l.lesson === id)));
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n')[0], /KHTN 8 KNTT · Bài 16/);
  assert.deepEqual([0, 4, 10, 15].map((d) => model.depthLevel(d).code), ['surface', 'low', 'medium', 'high']);
  assert.equal(model.arrowLen(0), 6); near(model.arrowLen(10), 17, 1e-9); assert.equal(model.arrowLen(99), 28);
  assert.deepEqual([[0, 2], [5, 10], [0, 6], [14, 4]].map((x) => model.earAlert(x[0], x[1])), [false, false, true, true]);
  assert.deepEqual({ ...model.transmit(100, 20, 80) }, { p: 5, F2: 400, ratio: 4 }); assert.equal(model.transmit(60, 0, 50).F2, 0);
  assert.deepEqual(Array.from(model.tasksDone({ deep: 3, ear: 2, pascal: 4 })), ['deep', 'pascal']);
});

test('why: one idea a line, own pictures, safety kept', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.type + (b.kind || '')), ['figure', 'chain', 'calloutmyth', 'check', 'chain', 'calloutreal', 'calloutwarning', 'check']);
  assert.deepEqual(chains.map((b) => b.items.length), [3, 3]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  lines.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, i.text.vi));
  [/Càng sâu.*áp suất càng lớn/, /sâu 3 m.*như nhau/, /mọi phương.*từ dưới lên/, /bình kín.*nguyên vẹn.*mọi hướng/, /pit-tông nhỏ phải đi dài hơn/, /không khí.*mọi phương/].forEach((re, i) => assert.match(lines[i].text.vi, re));
  calls.forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  assert.match(calls[2].text.vi, /người hướng dẫn.*ngoi lên từ từ.*đừng cố thổi mạnh.*Nghẹt mũi thì không lặn.*báo người lớn/); assert.match(calls[2].text.en, /instructor.*come up slowly.*do not blow hard.*blocked nose.*Tell an adult/);
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});

test('hook and first figure: same bottle, taped first, then exact jets to one scale', () => {
  const hook = S.hook.figure.svg, svg = S.why.blocks[0].svg;
  assert.doesNotMatch(hook, /water-jet/); assert.equal((hook.match(/class="tape"/g) || []).length, 3); assert.match(hook, />\?</);
  assert.doesNotMatch(JSON.stringify([S.hook.scenario, S.hook.prompt, S.hook.figure.alt]), /áp suất|pressure/i);
  const surface = num(byClass(svg, 'surface'), 'y1'), floor = num(byClass(svg, 'floor'), 'y1'), block = byClass(svg, 'block'), px = num(block, 'height') / 18;
  near(num(block, 'y') + num(block, 'height'), floor, 0.01);
  const reach = [...svg.matchAll(/<path class="water-jet"([^>]*)\/>/g)].map((m, i) => {
    const v = attr(m[1], 'd').match(/[\d.]+/g).map(Number), h = (v[1] - surface) / px, fall = (floor - v[1]) / px;
    near(h, [5, 10, 15][i], 0.02); near((v[4] - v[0]) / px, 2 * Math.sqrt(h * fall), 0.05, 'range'); near(v[3], v[1], 0.01); near(v[2] - v[0], (v[4] - v[0]) / 2, 0.06); near(v[5], floor, 0.01);
    const tape = [...hook.matchAll(/class="tape"([^>]*)\//g)][i][1]; near(num(tape, 'y') + num(tape, 'height') / 2, v[1], 1.1, 'the tape covers the hole');
    return v[4] - v[0];
  });
  assert.ok(reach.length === 3 && reach[0] < reach[1] && reach[1] < reach[2]);
});

test('why figures: weight, equal depth, boat, press 1 : 4, equal volume', () => {
  let svg = lines[0].svg; [2, 5].forEach((n) => assert.equal((svg.match(new RegExp('class="block-' + n + '"', 'g')) || []).length, n)); near(one(svg, 'load-5').len / one(svg, 'load-2').len, 5 / 2, 1e-6);
  svg = lines[1].svg; const p = [...svg.matchAll(/class="point" cx="(\d+)" cy="(\d+)"/g)], a = arrows(svg, 'same'); assert.equal(p[0][2], p[1][2]); assert.equal(a.length, 8); a.forEach((x) => near(x.len, a[0].len, 0.01)); near(num(byClass(svg, 'depth'), 'y2'), +p[0][2], 0.01);
  svg = lines[2].svg; const y0 = num(byClass(svg, 'surface'), 'y1'), up = arrows(svg, 'hull-bottom'), side = arrows(svg, 'hull-side'); assert.ok(up.length === 2 && side.length === 2);
  up.concat(side).forEach((x) => near(x.len / ((x === up[0] || x === up[1] ? 180 : x.tip.y) - y0), 0.6, 0.01, 'longer when deeper')); assert.ok(up.every((x) => x.tip.y < x.tail.y)); assert.ok(side[0].tip.x > side[0].tail.x && side[1].tip.x < side[1].tail.x);
  side.forEach((x) => near((x.tip.x - x.tail.x) * (x.tip.x < 200 ? 40 : -40) + (x.tip.y - x.tail.y) * 90, 0, 12, 'square to the hull')); [...svg.matchAll(/class="leak" d="([^"]+)"/g)].forEach((m) => m[1].match(/[\d.]+/g).map(Number).forEach((v, i) => { if (i % 2) assert.ok(v > y0, 'no higher than the water outside'); }));
  svg = lines[3].svg; near(num(byClass(svg, 'piston-large'), 'width') / num(byClass(svg, 'piston-small'), 'width'), 4, 1e-9); near(one(svg, 'force-f2').len / one(svg, 'force-f1').len, 400 / 100, 1e-6);
  svg = lines[4].svg; const w = ['travel-small', 'travel-large'].map((c) => num(byClass(svg, c), 'width')), d = [one(svg, 'travel-down').len, one(svg, 'travel-up').len]; near(w[0] * d[0], w[1] * d[1], 1e-6, 'same volume'); near(d[0] / d[1], 8 / 2, 1e-6); near(num(byClass(svg, 'travel-small'), 'y') - num(byClass(svg, 'travel-large'), 'y'), d[0] + d[1], 1e-6);
  svg = S.summary.keyPoints[0].svg; const t = one(svg, 'press-top'), s0 = num(byClass(svg, 'surface'), 'y1'); ['press-left', 'press-right', 'press-bottom'].forEach((n) => near(one(svg, n).len / (one(svg, n).tip.y - s0), t.len / (t.tip.y - s0), 0.002, n));
  svg = Q['p8fp-p1'].figure.svg; near(num(byClass(svg, 'connect-s2'), 'width') / num(byClass(svg, 'connect-s1'), 'width'), 5, 1e-9);
});

/* ===== Widget ===== */
const GAMES = ['deep', 'ear', 'pascal'], OK = { deep: [2, 1, 1, 0], ear: [0, 1, 1, 2], pascal: [1, 1, 0, 0] };
const press = (w, role, v) => { const b = w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; assert.ok(b, role + ' ' + v); b.dispatch('click'); return b; };
const play = (w, g, i, p) => { press(w, g + '-case', i); return press(w, g + '-pick', p); };
const open = (g) => { const w = H.mount(); press(w, 'mode', g); return w; };
const msg = (w, g, l) => w.role('msg-' + g).text(l || 'vi').replace(/\u00a0/g, ' ');

test('widget: right places follow from the drawings and from physics worked out here', () => {
  model.GAMES.deep.list.forEach((c, i) => {
    const svg = model.picture('deep', c, true), depth = ['A', 'B'].map((n) => num(byClass(svg, 'point-' + n), 'cy') - num(byClass(svg, 'depth-' + n), 'y1')), bar = ['A', 'B'].map((n) => num(byClass(svg, 'bar-' + n), 'width'));
    [c.a, c.b].forEach((d, k) => near(depth[k], d * c.px, 0.06, c.id)); near(bar[0] * c.b, bar[1] * c.a, 2, 'bars'); assert.equal(Math.abs(depth[0] - depth[1]) < 0.1 ? 1 : depth[0] > depth[1] ? 0 : 2, OK.deep[i]);
  });
  /* the tilted bottle holds the same water: area of the two water shapes */
  const area = [...model.picture('deep', model.GAMES.deep.list[3], false).matchAll(/class="water" d="([^"]+)"/g)].map((m, i) => { if (!i) { assert.equal(m[1], 'M 40 70 H 100 V 200 H 40 Z'); return 60 * 130; } const v = m[1].match(/[\d.]+/g).map(Number), p = [0, 2, 4, 6].map((k) => [v[k], v[k + 1]]); near(p[0][1], 70, 0.1); near(p[3][1], 70, 0.1); return Math.abs(p.reduce((s, q, k) => { const r = p[(k + 1) % 4]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2; });
  near(area[0], area[1], 25, 'same water');
  model.GAMES.ear.list.forEach((c, i) => {
    const svg = model.picture('ear', c, true), out = one(svg, 'from-out').len, inn = one(svg, 'from-in').len, mid = +attr(byClass(svg, 'drum'), 'd').match(/Q ([\d.]+)/)[1];
    assert.equal(out > inn ? 0 : out < inn ? 2 : 1, OK.ear[i]); assert.equal(Math.sign(mid - 200), 1 - OK.ear[i], 'bulges away from the harder push');
  });
  const ans = [20 / 5 * 30, 70, 12 * 6 / 24, 240 / 45 * 15];
  model.GAMES.pascal.list.forEach((c, i) => {
    near(c.choices[OK.pascal[i]], ans[i], 1e-9); near(model.result(c), ans[i], 1e-9); const svg = model.picture('pascal', c, true);
    near(num(byClass(svg, 'right'), 'width') / num(byClass(svg, 'left'), 'width'), c.s[1] / c.s[0], 1e-9);
    if (c.f) near(one(svg, 'f2').len / one(svg, 'f1').len, ans[i] / c.f, 0.02); else { near(one(svg, 'go-down').len / one(svg, 'go-up').len, 4, 1e-6); near(num(byClass(svg, 'left'), 'y') - 130, one(svg, 'go-down').len, 1e-6); near(130 - num(byClass(svg, 'right'), 'y'), one(svg, 'go-up').len, 1e-6); }
  });
  GAMES.forEach((g) => { assert.equal(model.GAMES[g].list.length, 4); model.GAMES[g].list.forEach((c, i) => assert.equal(model.answer(g, c), OK[g][i], c.id)); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => {
    press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:bar-A|depth-A|from-out|from-in|f2|go-up)"/); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /F₂|A: /); assert.doesNotMatch(msg(w, g), /Đúng\.|Chưa đúng/);
    if (g === 'ear') assert.match(w.svg(), /Q 200 127/); assert.match(w.role(g + '-pick').parentNode.parentNode.all((x) => x.getAttribute('data-role') === 'picture')[0].getAttribute('aria-label'), /Chưa hiện kết quả|No result yet/);
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the words say completes each task', () => {
  S.explore.tasks.forEach((t, k) => { assert.match(t.text.vi, /đoán đúng 3 câu/); assert.ok(t.text.vi.includes('Trò **' + model.GAMES[GAMES[k]].tab.vi + '**')); assert.ok(t.text.en.includes('**' + model.GAMES[GAMES[k]].tab.en + '**')); });
  const w = H.mount();
  GAMES.forEach((g, k) => { press(w, 'mode', g); play(w, g, 0, OK[g][0]); play(w, g, 0, OK[g][0]); play(w, g, 1, OK[g][1]); assert.equal(w.calls.length, k, 'the same case does not count twice'); play(w, g, 3, OK[g][3]); assert.deepEqual(w.calls, GAMES.slice(0, k + 1)); play(w, g, 2, OK[g][2]); assert.equal(w.calls.length, k + 1); });
  assert.equal(press(w, 'ear-case', 3).getAttribute('data-mark'), 'ok'); assert.match(msg(w, 'ear'), /đẩy ra ngoài/);
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, w = open(g);
    play(w, g, 0, bad(0)); assert.match(msg(w, g), /^Chưa đúng\. /); press(w, g + '-pick', ok[0]); assert.match(msg(w, g), /để sau/);
    play(w, g, 1, ok[1]); assert.match(msg(w, g), /đã mở lại/); [2, 0].forEach((i) => play(w, g, i, ok[i])); assert.equal(w.calls.length, 1);
    const x = open(g); [0, 1, 2, 3].forEach((i) => play(x, g, i, bad(i))); assert.match(msg(x, g), /thử lại các câu sai/); assert.deepEqual(x.calls, []); [0, 1, 2, 3].forEach((i) => play(x, g, i, ok[i])); assert.equal(x.calls.length, 1);
  });
});
test('widget: pressing without thinking, or in a simple rhythm, finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0], [0, 2], [2, 0]].forEach((b) => { const w = open(g); [0, 1, 2, 3].forEach((i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); [0, 1, 2, 3].forEach((i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.equal(new Set(GAMES.map((g) => String(OK[g]))).size, 3); assert.ok(most([0, 1, 2, 0], 3) >= 3, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); GAMES.forEach((g) => { press(w, 'mode', g); OK[g].forEach((p, i) => play(w, g, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 3 + 3 * 7);
  w = H.mount((s) => s.replace('lock[id] = true;', '')); [0, 1, 2, 3].forEach((i) => { press(w, 'deep-case', i); [0, 1, 2].forEach((p) => press(w, 'deep-pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK.deep.forEach((p, i) => play(w, 'deep', i, p)); assert.deepEqual(w.calls, []);
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => [null, p, (p + 1) % 3].forEach((k) => {
    const w = open(g); press(w, g + '-case', i); if (k !== null) press(w, g + '-pick', k);
    const say = (l) => (['ask-', 'msg-'].map((r) => w.role(r + g).text(l)).join(' | ') + ' | ' + H.svgWords(w.svg(), l)).replace(/\u00a0/g, ' ');
    out.push({ svg: w.svg(), vi: say('vi'), en: say('en') });
  })));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); const bad = []; H.allSvgs(S).concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
});

/* ===== Questions ===== */
test('questions: right places, balance, results recomputed, nothing seen before its question', () => {
  const at0 = {}; ['chk1', 'chk2', 'p2', 'p3', 'p4', 'a1', 'a2'].forEach((k) => { at0['p8fp-' + k] = 0; }); H.checkQuestions(lesson, at0); H.checkBalance(lesson);
  ['vi', 'en'].forEach((l) => {
    const n = H.numbersIn(Q['p8fp-p1'].prompt[l]).filter((x) => x >= 10); assert.deepEqual(n, [10, 50, 60]); assert.equal(Q['p8fp-p1'].answer, n[2] * n[1] / n[0]);
    const v = H.numbersIn(Q['p8fp-p5'].prompt[l]).filter((x) => x), ok = [20, 40, 60, 80, 100].filter((s) => v[1] / v[0] * s >= 1200); assert.deepEqual(v, [5, 100, 20, 40, 60, 80, 100, 1200]); assert.equal(Q['p8fp-p5'].answer, ok.length); ok.concat(20).forEach((s) => assert.ok(H.numbersIn(Q['p8fp-p5'].explain[l]).includes(s)));
    const lake = l === 'vi' ? /Hồ (\w) rộng (\d+) (km|m), sâu (\d+) m/g : /Lake (\w) is (\d+) (km|m) wide and (\d+) m deep/g, L = [...Q['p8fp-p4'].prompt[l].matchAll(lake)].map((m) => ({ name: m[1], wide: m[2] * (m[3] === 'km' ? 1000 : 1), deep: +m[4] })).sort((a, b) => b.deep - a.deep);
    assert.ok(L.length === 2 && L[0].deep > L[1].deep && L[0].wide < L[1].wide); assert.ok(H.right(Q['p8fp-p4'], l).endsWith(' ' + L[0].name));
  });
  H.checkSeenBefore(lesson, states(), 'p8fp-p4');
});
test('what later questions ask stays out of the part before them', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v)), part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/chân đập|\bdams?\b|cáp treo|cable car|ống hút|\bstraws?\b|bình xịt|sprayer|đệm khí|hovercraft|nghiêng.{0,20}màng|tilted.{0,20}membrane/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with praise', () => {
  const tell = /không khí bên ngoài|khí quyển|outside air|atmospher|khí nén|compressed|không phụ thuộc|does not depend|đệm khí|air cushion|cân bằng|balance/i;
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Tốt lắm|Right|Correct|Exactly|Great)/); else { assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id); assert.doesNotMatch(o.feedback[l], tell, id); }
  })));
  assert.doesNotMatch(Q['p8fp-p1'].wrongFeedback.vi + Q['p8fp-p1'].wrongFeedback.en, /5|300/);
});
