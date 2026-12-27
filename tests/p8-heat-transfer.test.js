'use strict';
/* p8-heat-transfer: words, pictures measured from the SVG, game played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-heat-transfer', WIDGET = ID + '/heat-paths';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, model = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const count = (svg, k) => (svg.match(new RegExp('class="' + k + '"', 'g')) || []).length;
/** first and last point of each straight arrow with this class */
const shafts = (svg, cls) => [...svg.matchAll(new RegExp('<path class="' + cls + '" d="M([\\d.-]+),([\\d.-]+) L([\\d.-]+),([\\d.-]+)', 'g'))].map((m) => ({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] }));
const circles = (svg, cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '" cx="([\\d.]+)" cy="([\\d.]+)" r="([\\d.]+)"', 'g'))].map((m) => ({ x: +m[1], y: +m[2], r: +m[3] }));

test('schema, version, ids, old model functions', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'p8ht-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8ht-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-conduction', true], ['t-convection', true], ['t-radiation', true]]);
  assert.equal(model.mainWay('metal-rod'), 'conduction'); assert.equal(model.mainWay('water-pot'), 'convection'); assert.equal(model.mainWay('sun-earth'), 'radiation');
  assert.deepEqual(['radiation', 'conduction', 'convection'].map(model.canTravelInVacuum), [true, false, false]);
  assert.equal(model.check('metal-rod', 'convection'), false); assert.equal(model.check('sun-earth', 'radiation'), true);
  assert.deepEqual(plainObj(model.tasksDone({ solved: {} })), {});
});

test('textbook line, safety, links, correct wording', () => {
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8'), all = JSON.stringify(lesson);
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương VI Bài 28 \(Sự truyền nhiệt\)/);
  const w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(w[0].vi, /Không chạm.*người lớn nhấc đồ nóng.*lửa chỉ để thầy cô/); assert.match(w[0].en, /Never touch.*adult to lift.*Only teachers do flame/);
  assert.match(w[1].vi, /xả nước mát khoảng 20 phút.*người lớn/); assert.match(w[1].en, /cool running water for about 20 minutes.*adult/);
  assert.match(Q['p8ht-p3'].prompt.vi, /Thầy giáo/);
  assert.ok(S.summary.links.some((x) => x.lesson === 'p8-thermal-energy')); assert.ok(S.practice.questions.some((q) => q.kind === 'connect' && q.figure));
  const slip = all.match(/nhiệt (?:bốc|bay|đi) lên|[Hh]eat rises|nhẹ hơn|lighter|a → e|chiếc đinh|\bpins?\b|thanh đồng|copper/); assert.equal(slip && slip[0], null);
});

test('why: one idea a line, each with its own picture, nothing lost', () => {
  assert.deepEqual(chains.map((b) => b.items.length), [4, 2]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  const order = S.why.blocks.map((b) => b.type + (b.kind || '')); assert.ok(order.indexOf('check') > order.indexOf('chain') && order.indexOf('check') < order.lastIndexOf('chain'));
  [/Dẫn nhiệt.*va vào/, /Không khí dẫn nhiệt kém vì/, /Đối lưu.*khối lượng riêng nhỏ/, /Bức xạ nhiệt.*chân không/, /Mặt sẫm.*hấp thụ/, /Hiệu ứng nhà kính/].forEach((re, i) => assert.match(lines[i].text.vi, re));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});

test('figures: equal glasses, wax in order, far-apart air, loops, rays, plates, spoon', () => {
  let svg = S.hook.figure.svg;
  const ice = [...svg.matchAll(/<rect class="ice" x="([\d.]+)" y="([\d.]+)"/g)].map((m) => [+m[1], +m[2]]);
  assert.equal(ice.length, 6); ice.slice(0, 3).forEach((p, i) => assert.deepEqual(ice[i + 3], [p[0] + 200, p[1]])); assert.equal(count(svg, 'glass'), 2); assert.equal(count(svg, 'scarf'), 1);
  assert.doesNotMatch(H.svgWords(svg, 'vi') + H.svgWords(svg, 'en') + S.hook.figure.alt.vi, /chậm|nhanh|slow|fast/i);
  svg = lines[0].svg; assert.deepEqual([...svg.matchAll(/data-melt="(\d)"/g)].map((m) => +m[1]), [2, 1, 0, 0]); assert.equal(count(svg, 'flame'), 1);
  /* metal: neighbours nearly touch; air: every molecule far from the next */
  svg = lines[1].svg; const gap = (list) => Math.min(...list.map((a, i) => Math.min(...list.filter((_, j) => j !== i).map((b) => Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r))));
  assert.ok(gap(circles(svg, 'atom')) < 6); assert.ok(gap(circles(svg, 'air')) > 30); assert.equal(circles(svg, 'atom').length, 35);
  /* convection: up over the flame, down at both sides */
  svg = lines[2].svg; const up = shafts(svg, 'up'), down = shafts(svg, 'down');
  assert.equal(up.length, 1); assert.ok(up[0].y2 < up[0].y1 - 40); assert.equal(down.length, 2); assert.ok(down.every((d) => d.y2 > d.y1 + 30)); assert.equal(count(svg, 'loop'), 2); assert.ok(down[0].x1 < up[0].x1 && down[1].x1 > up[0].x1);
  svg = lines[3].svg; const sun = circles(svg, 'sun')[0], earth = circles(svg, 'earth')[0], rays = shafts(svg, 'ray'); assert.equal(rays.length, 3);
  rays.forEach((r) => assert.ok(r.x1 > sun.x + sun.r && r.x2 < earth.x - earth.r && r.x2 > r.x1 && r.y1 === r.y2 && Math.abs(r.y2 - earth.y) < earth.r));
  svg = lines[4].svg; const inn = shafts(svg, 'in'), out = shafts(svg, 'out'), side = (l, k, s) => l.filter((a) => (a[k] < 200) === s).length;
  assert.deepEqual([side(inn, 'x2', true), side(inn, 'x2', false), side(out, 'x1', true), side(out, 'x1', false)], [4, 4, 1, 3]); assert.ok(inn.every((a) => a.y2 > a.y1) && out.every((a) => a.y2 < a.y1));
  /* ground: sunlight down, thermal rays up; no ray comes back down (p4 asks that) */
  svg = lines[5].svg; assert.ok(shafts(svg, 'sunray')[0].y2 > shafts(svg, 'sunray')[0].y1); assert.equal(shafts(svg, 'groundray').length, 3); assert.ok(shafts(svg, 'groundray').every((r) => r.y2 < r.y1));
  const d = model.draw; assert.ok(lines[0].svg.includes(d.rod([2, 1, 0, 0], true)) && lines[2].svg.includes(d.pot(95, true)) && lines[3].svg.includes(d.sun(70, 334, 84, true)), 'lesson and widget draw alike');
  svg = Q['p8ht-p1'].figure.svg; const sp = shafts(svg, 'spoon')[0], fl = shafts(svg, 'flow')[0], off = (x, y) => Math.abs((sp.x2 - sp.x1) * (y - sp.y1) - (sp.y2 - sp.y1) * (x - sp.x1)) / Math.hypot(sp.x2 - sp.x1, sp.y2 - sp.y1);
  assert.ok(off(fl.x1, fl.y1) < 6 && off(fl.x2, fl.y2) < 6 && fl.y2 < fl.y1); assert.ok(off(fl.x1 + 20, fl.y1) > 6, 'negative');
});

/* ===== Widget ===== */
const OK = [1, 0, 0, 2, 2, 1], WAYS = ['conduction', 'convection', 'radiation'], TASKS = ['t-conduction', 't-convection', 't-radiation'];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, i, p) => { press(w, 'case', i); press(w, 'pick', p); };
const scene = (id) => model.CASES.findIndex((c) => c.id === id);

test('widget: six scenes, two for each way, the right button is where the test thinks', () => {
  const WAY = { 'rice-bowl': 0, 'metal-rod': 0, 'spin-lantern': 1, 'water-pot': 1, 'skin-meter': 2, 'sun-earth': 2 };   // by contact; by a rising current; without touch or matter
  assert.equal(model.CASES.length, 6);
  model.CASES.forEach((c, i) => { assert.equal(c.way, WAYS[WAY[c.id]]); assert.equal(c.order.indexOf(c.way), OK[i], c.id); assert.equal(new Set(c.order).size, 3); });
});
test('widget: nothing done, no path and no result before the guess', () => {
  const w = H.mount();
  OK.forEach((_, i) => {
    press(w, 'case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="(?:up|down|ray|loop|through|in)"/); assert.doesNotMatch(H.svgWords(w.svg(), 'vi'), /nhiệt|lưu/);
    assert.doesNotMatch(w.says('vi'), /Đúng\.|Chưa đúng/); assert.ok(!w.says('vi').includes(model.CASES[i].why.vi));
  });
  assert.deepEqual(w.calls, []);
});
test('widget: doing what the words say completes each task', () => {
  assert.match(S.explore.intro.vi, /Đúng đủ 4 cảnh thì nhiệm vụ mới bắt đầu được tích/); S.explore.tasks.forEach((t) => assert.match(t.text.vi, /Đoán đúng 2 cảnh/));
  const w = H.mount(), go = (id) => play(w, scene(id), OK[scene(id)]);
  go('rice-bowl'); go('metal-rod'); go('spin-lantern'); go('spin-lantern'); assert.deepEqual(w.calls, [], 'the same scene does not count twice');
  go('water-pot'); assert.deepEqual(w.calls, TASKS.slice(0, 2)); go('sun-earth'); assert.equal(w.calls.length, 2); go('skin-meter'); assert.deepEqual(w.calls, TASKS);
  press(w, 'case', 0); assert.match(w.says('vi'), /Dẫn nhiệt\. Cơm/); assert.equal(btn(w, 'pick', OK[0]).getAttribute('aria-pressed'), 'true');
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  const bad = (i) => (OK[i] + 1) % 3, w = H.mount();
  play(w, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng\. Dẫn nhiệt/); press(w, 'pick', OK[0]); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'lock');
  play(w, 1, OK[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), '');
  [2, 3, 4, 5, 0].forEach((i) => play(w, i, OK[i])); assert.deepEqual([...w.calls].sort(), TASKS);
  const x = H.mount(); OK.forEach((_, i) => play(x, i, bad(i))); assert.match(x.says('vi'), /thử lại các cảnh còn lại/); assert.deepEqual(x.calls, []);
  OK.forEach((p, i) => play(x, i, p)); assert.deepEqual([...x.calls].sort(), TASKS);
});
test('widget: pressing without thinking finishes nothing', () => {
  [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = H.mount(); OK.forEach((_, i) => play(w, i, b[i % b.length])); assert.deepEqual(w.calls, [], String(b)); });
  [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = H.mount(); OK.forEach((_, i) => { press(w, 'case', i); all.forEach((p) => press(w, 'pick', p)); }); assert.deepEqual(w.calls, []); });
  WAYS.forEach((k) => { const w = H.mount(); for (let n = 0; n < 3; n++) model.CASES.forEach((c, i) => play(w, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], 'always ' + k); });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  assert.ok(most(OK, 3) < model.NEED); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); OK.forEach((p, i) => play(w, i, p));
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 9);
  ['case', 'pick'].forEach((r) => assert.ok(w.role(r).getAttribute('aria-label').length > 5));
  w = H.mount((s) => s.replace('lock[id] = true;', '')); OK.forEach((_, i) => { press(w, 'case', i); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK.forEach((p, i) => play(w, i, p)); assert.deepEqual(w.calls, []);
});

function states() {
  const out = [];
  OK.forEach((p, i) => [null, p, (p + 1) % 3].forEach((g) => {
    const w = H.mount(); press(w, 'case', i); if (g !== null) press(w, 'pick', g);
    out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  }));
  return out;
}
test('widget pictures: the revealed path starts and ends where the words say', () => {
  const pic = (id) => model.picture(id, true);
  const thru = shafts(pic('rice-bowl'), 'through'); assert.equal(thru.length, 2); thru.forEach((a) => assert.ok(a.x1 < 220 && a.x2 > 262, 'from the rice into the fingers'));
  assert.equal(shafts(pic('spin-lantern'), 'up').length, 3); assert.ok(shafts(pic('spin-lantern'), 'up').every((a) => a.y2 < a.y1 && a.y2 > 62));
  const rays = shafts(pic('skin-meter'), 'ray'), face = circles(pic('skin-meter'), 'face')[0]; assert.equal(rays.length, 3); rays.forEach((r) => assert.ok(r.x1 > face.x + face.r && r.x2 < 252 && r.y1 >= 68 && r.y1 <= 98));
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Questions ===== */
test('right places, balance, fair test really fair, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8ht-chk1': 0, 'p8ht-p1': 0, 'p8ht-p2': 0, 'p8ht-p3': 0, 'p8ht-p4': 0, 'p8ht-a1': 0, 'p8ht-a2': 0 });
  H.checkBalance(lesson);
  assert.deepEqual(Q['p8ht-a1'].options.map((o) => [/khác màu|trắng.*đen/, /mỏng.*dày/, /trong râm.*ngoài nắng/].filter((re) => re.test(o.text.vi)).length), [1, 2, 2]);
  const added = WAYS.filter((w) => !model.canTravelInVacuum(w)); assert.equal(Q['p8ht-a2'].options[0].text.en.toLowerCase(), added.join(' and '));
  /* chk1 asks to name one of the three ways just taught: all three options are lesson terms, all seen before */
  assert.deepEqual(Q['p8ht-chk1'].options.map((o) => o.text.en).sort(), ['Conduction', 'Convection', 'Radiation']);
  H.checkSeenBefore(lesson, states(), 'p8ht-p1', null, /^(?:vi|en) p8ht-chk1: "(?:bức xạ nhiệt|radiation)" already in /);
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/dao động|vibrat|tại chỗ|cái lạnh|ống nghiệm|test tube|phát lại|re-emit|CO₂|đèn sưởi|heat lamp|phích|flask|điều hoà|conditioner|\bvải\b|cloth/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with "Đúng"', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  assert.doesNotMatch(JSON.stringify(Q['p8ht-p2'].options.slice(1)), /từ tay sang|from hand to/); assert.doesNotMatch(Q['p8ht-p1'].options[2].feedback.vi, /mạnh hơn/);
});
