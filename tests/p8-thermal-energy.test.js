'use strict';
/* p8-thermal-energy: words, numbers recomputed, pictures measured from the SVG, three games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-thermal-energy', WIDGET = ID + '/heat-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, model = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const at = (tag, k) => { const m = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return m ? m[1] : null; };
const drawn = (svg, kind, cls) => [...svg.matchAll(new RegExp('<' + kind + '\\b([^>]*)/>', 'g'))].map((m) => m[1]).filter((t) => !cls || at(t, 'class') === cls);
const water = (svg) => drawn(svg, 'rect', 'water').map((t) => ({ l: +at(t, 'x'), t: +at(t, 'y'), w: +at(t, 'width'), h: +at(t, 'height'), r: +at(t, 'x') + +at(t, 'width'), b: +at(t, 'y') + +at(t, 'height') }));
/** every molecule with its arrow, from its centre to the tip */
const motions = (svg) => [...svg.matchAll(/<path (?:class="motion" )?d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+) M[^"]*"[^>]*\/><circle class="(mol[a-z-]*)" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => {
  assert.deepEqual([m[1], m[2]], [m[6], m[7]], 'the arrow starts at its molecule');
  return { x: +m[1], y: +m[2], tx: +m[3], ty: +m[4], cls: m[5], r: +m[8], len: Math.hypot(m[3] - m[1], m[4] - m[2]) };
});
/** "Joulemeter" is the same word in both languages; the shared rule only knows short symbols, so measure it in capitals. */
const rule91 = (svg, where) => H.checkRule91Svg(svg.replace(/>Joulemeter</g, '>JOULEMETER<'), where);

test('schema, version, header, ids, old model functions', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.match(fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('\n')[0], /KHTN 8 KNTT, Chương VI Bài 26–27 \(Năng lượng nhiệt và nội năng\)/);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'p8te-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8te-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['t-heat', true], ['t-hot', true], ['t-mass', true]]);
  assert.ok(model.speedAt(80) > model.speedAt(25)); assert.equal(model.heat(1, 21), 1260); assert.equal(model.heat(3, 21), 3780); assert.equal(model.POWER, 21); assert.equal(model.START, 25);
  assert.equal(model.tempRise(1260, 100), 3); assert.equal(model.tempRise(1260, 200), 1.5);
  assert.deepEqual(plainObj(model.tasksDone({})), {}); assert.deepEqual(plainObj(model.tasksDone({ coil: 2, speed: 3, total: 2 })), { 't-hot': true });
});

test('safety, joulemeter, links, wording', () => {
  const all = JSON.stringify(lesson), w = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  [/cùng người lớn/, /Không chạm tay/, /12 V/].forEach((re) => assert.match(w[0].vi, re)); [/with an adult/, /Never touch/, /12 V/].forEach((re) => assert.match(w[0].en, re));
  [/báo người lớn/, /nước mát khoảng 20 phút/, /không chườm đá/].forEach((re) => assert.match(w[1].vi, re)); [/tell an adult/, /cool water over it about 20 minutes/, /no ice/].forEach((re) => assert.match(w[1].en, re));
  assert.match(S.hook.scenario.vi, /Người lớn rót.*lượng nước bằng nhau/); [0, 2].forEach((i) => assert.match(S.apply.questions[i].prompt.vi, /^Người lớn/));
  [lines[5].text, S.summary.keyPoints[3].text, S.review.cards[4].back].forEach((t) => { assert.match(t.vi, /điện năng cấp cho dây đốt/); assert.match(t.en, /electrical energy supplied to the coil/); });
  assert.doesNotMatch(all, /[Jj]oulemeter đo năng lượng nhiệt|joulemeter measures thermal|[Hh]eat rises/);
  assert.ok(S.summary.links.some((x) => x.lesson === 'c7-molecules')); assert.ok(S.practice.questions.some((q) => q.kind === 'connect' && q.figure));
  assert.doesNotMatch(lesson.summary.vi + lesson.summary.en, /nhanh|fast/);
});

test('why: one idea a line, each with its own picture, nothing lost', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'myth', 'warning', 'warning']);
  assert.deepEqual(chains.map((b) => b.items.length), [3, 3]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  [/luôn chuyển động hỗn loạn/, /trung bình càng nhanh.*năng lượng nhiệt/, /động năng.*thế năng.*nội năng/, /nhiều phân tử hơn/, /nhận nhiệt.*Cọ xát/, /Joulemeter.*Một phần/].forEach((re, i) => assert.match(lines[i].text.vi, re));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); });
});

test('figures: equal cups, longer arrows when hot, tea at one temperature, p1 picture without molecules', () => {
  let svg = S.hook.figure.svg; const ink = drawn(svg, 'circle', 'ink'), hw = water(svg);
  assert.equal(ink.length, 2); assert.equal(at(ink[0], 'r'), at(ink[1], 'r')); assert.deepEqual([hw[0].t, hw[0].h, hw[0].w], [hw[1].t, hw[1].h, hw[1].w]);
  /* dust: every molecule heads for the speck */
  svg = lines[0].svg; const d = drawn(svg, 'circle', 'dust')[0], dx = +at(d, 'cx'), dy = +at(d, 'cy'), hit = motions(svg); assert.equal(hit.length, 6);
  hit.forEach((m) => assert.ok(Math.hypot(m.tx - dx, m.ty - dy) < Math.hypot(m.x - dx, m.y - dy) - 10)); assert.ok(hit.some((m) => m.x < dx) && hit.some((m) => m.x > dx) && hit.some((m) => m.y < dy) && hit.some((m) => m.y > dy));
  svg = lines[1].svg; const cold = motions(svg).filter((m) => m.cls === 'mol-cold'), hot = motions(svg).filter((m) => m.cls === 'mol-hot'), box = water(svg);
  assert.equal(cold.length, 6); assert.equal(hot.length, 6); cold.forEach((m, i) => assert.ok(hot[i].len > 1.5 * m.len && hot[i].r === m.r));
  [[cold, box[0]], [hot, box[1]]].forEach(([l, b]) => l.forEach((m) => assert.ok(m.tx > b.l && m.tx < b.r && m.ty > b.t && m.ty < b.b, 'arrow inside the water')));
  /* tea: same temperature, so arrows of one length; more molecules in the pot */
  svg = lines[3].svg; const tea = motions(svg); tea.forEach((m) => near(m.len, tea[0].len, 0.1)); assert.equal(tea.filter((m) => m.x < 210).length, 12); assert.equal(tea.filter((m) => m.x > 280).length, 3);
  assert.equal((H.svgWords(svg, 'vi').match(/70/g) || []).length, 2);
  assert.equal(drawn(lines[5].svg, 'path', 'loss').length, 3);
  /* p1 asks what stays the same: the picture must not show equal numbers of molecules */
  svg = Q['p8te-p1'].figure.svg; assert.equal(drawn(svg, 'circle').length, 2, 'only the two bulbs'); assert.doesNotMatch(H.svgWords(svg, 'vi') + Q['p8te-p1'].figure.alt.vi, /phân tử/);
  const w = water(svg); assert.deepEqual([w[0].h, w[0].w], [w[1].h, w[1].w]);
});

/* ===== Widget ===== */
const GAMES = { coil: [0, 1, 1, 2], speed: [2, 2, 1, 1], total: [2, 2, 0, 0] }, KEYS = Object.keys(GAMES), TASK = { coil: 't-heat', speed: 't-hot', total: 't-mass' }, TASKS = ['t-heat', 't-hot', 't-mass'];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, k, i, p) => { press(w, 'mode', k); press(w, k + '-case', i); press(w, k + '-pick', p); };
const says = (w, l) => w.says(l).replace(/\u00a0/g, ' ');

test('games: the right button recomputed from the numbers the child reads', () => {
  const g = plainObj(model.GAMES); assert.deepEqual(Object.keys(g), KEYS); assert.equal(model.NEED, 3);
  /* same coil: energy ~ minutes; rise = energy : (mass x 4.2); the trial is 100 g, 1 minute, 3 °C */
  g.coil.list.forEach((c, i) => { const rise = 3 * c.minutes * 100 / c.mass; near(21 * 60 * c.minutes / (4.2 * c.mass), rise, 1e-9); assert.equal(plainObj(model.RISES)[GAMES.coil[i]], rise); });
  g.speed.list.forEach((c, i) => assert.equal(GAMES.speed[i], c.a[1] === c.b[1] ? 1 : c.a[1] > c.b[1] ? 0 : 2));
  assert.ok(g.speed.list.filter((c) => c.a[1] === c.b[1]).every((c) => c.a[0] !== c.b[0]), 'more water, same speed');
  g.total.list.forEach((c, i) => {   // exactly one of mass and temperature differs, so the comparison is certain
    const dm = c.a[0] - c.b[0], dt = c.a[1] - c.b[1]; assert.ok((dm === 0) !== (dt === 0)); assert.equal(GAMES.total[i], dm + dt > 0 ? 0 : 2);
  });
  KEYS.forEach((k) => g[k].list.forEach((c, i) => assert.equal(model.answer(k, c), GAMES[k][i], k + i)));
});
test('widget: nothing done and no result before the guess', () => {
  const w = H.mount();
  KEYS.forEach((k) => GAMES[k].forEach((_, i) => {
    press(w, 'mode', k); press(w, k + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="sign"/);
    if (k !== 'coil') assert.doesNotMatch(w.svg(), /class="motion"/); else assert.match(says(w, 'vi'), /Đun nước/);
    ['vi', 'en'].forEach((l) => assert.ok(!says(w, l).includes(model.GAMES[k].why(model.GAMES[k].list[i])[l].replace(/\u00a0/g, ' '))));
    if (k === 'coil') { assert.match(H.svgWords(w.svg(), 'vi'), /Chưa đun/); assert.match(H.svgWords(w.svg(), 'vi'), /· 0\u00a0?\s?J/); }
  }));
  assert.deepEqual(w.calls, []);
});
test('widget: doing what the words say completes each task, and only its own', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đoán đúng 3 câu/); assert.ok(t.text.vi.startsWith('Trò ' + model.GAMES[KEYS[i]].tab.vi + ':')); assert.ok(t.text.en.startsWith(model.GAMES[KEYS[i]].tab.en + ':')); });
  KEYS.forEach((k) => {
    const w = H.mount(); play(w, k, 0, GAMES[k][0]); play(w, k, 1, GAMES[k][1]); play(w, k, 1, GAMES[k][1]); assert.deepEqual(w.calls, [], 'the same case does not count twice');
    play(w, k, 2, GAMES[k][2]); assert.deepEqual([...new Set(w.calls)], [TASK[k]]);
    press(w, k + '-case', 0); assert.equal(btn(w, k + '-pick', GAMES[k][0]).getAttribute('aria-pressed'), 'true');
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  KEYS.forEach((k) => {
    const ok = GAMES[k], bad = (i) => (ok[i] + 1) % 3, w = H.mount();
    play(w, k, 0, bad(0)); assert.match(says(w, 'vi'), /Chưa đúng\./); press(w, k + '-pick', ok[0]); assert.match(says(w, 'vi'), /để sau/); assert.equal(btn(w, k + '-case', 0).getAttribute('data-mark'), 'lock');
    play(w, k, 1, ok[1]); assert.match(says(w, 'vi'), /đã mở lại/); assert.equal(btn(w, k + '-case', 0).getAttribute('data-mark'), '');
    [2, 0].forEach((i) => play(w, k, i, ok[i])); assert.ok(w.calls.includes(TASK[k]));
    const x = H.mount(); ok.forEach((_, i) => play(x, k, i, bad(i))); assert.match(says(x, 'vi'), /thử lại các câu sai trước đó/); assert.deepEqual(x.calls, []);
    assert.deepEqual([0, 1, 2, 3].map((i) => btn(x, k + '-case', i).getAttribute('data-mark')), ['', '', '', 'lock']);
    ok.forEach((p, i) => play(x, k, i, p)); assert.ok(x.calls.includes(TASK[k])); [0, 1, 2, 3].forEach((i) => assert.equal(btn(x, k + '-case', i).getAttribute('data-mark'), 'ok'));
    const z = H.mount(); [0, 1, 2].forEach((i) => play(z, k, i, ok[i])); play(z, k, 3, bad(3)); assert.match(says(z, 'vi'), /thử lại câu này/); play(z, k, 3, ok[3]); assert.equal(btn(z, k + '-case', 3).getAttribute('data-mark'), 'ok');
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  KEYS.forEach((k) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = H.mount(); GAMES[k].forEach((_, i) => play(w, k, i, b[i % b.length])); assert.deepEqual(w.calls, [], k + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = H.mount(); GAMES[k].forEach((_, i) => all.forEach((p) => play(w, k, i, p))); assert.deepEqual(w.calls, [], k + ' all'); });
    [0, 1, 2].forEach((p) => { const w = H.mount(); for (let n = 0; n < 4; n++) GAMES[k].forEach((_, i) => play(w, k, i, p)); assert.deepEqual(w.calls, [], k + ' always ' + p); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  KEYS.forEach((k) => assert.ok(most(GAMES[k], 3) < model.NEED, k)); assert.equal(new Set(KEYS.map((k) => GAMES[k].join())).size, 3); assert.ok(most([0, 1, 2, 0], 3) >= 3, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); KEYS.forEach((k) => GAMES[k].forEach((p, i) => play(w, k, i, p)));
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); assert.ok(b.parentNode.getAttribute('aria-label').length > 5); }); assert.equal(before.length, 3 + 3 * 7);
  assert.deepEqual([...new Set(w.calls)], TASKS);
  w = H.mount((s) => s.replace('lock[id] = true;', '')); GAMES.coil.forEach((_, i) => [0, 1, 2].forEach((p) => play(w, 'coil', i, p))); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); GAMES.coil.forEach((p, i) => play(w, 'coil', i, p)); assert.deepEqual(w.calls, []);
});

function states() {
  const out = [];
  KEYS.forEach((k) => GAMES[k].forEach((p, i) => [null, p, (p + 1) % 3].forEach((g) => {
    const w = H.mount(); press(w, 'mode', k); press(w, k + '-case', i); if (g !== null) press(w, k + '-pick', g);
    out.push({ k, i, seen: g !== null, svg: w.svg(), vi: says(w, 'vi') + ' | ' + H.svgWords(w.svg(), 'vi').replace(/\u00a0/g, ' '), en: says(w, 'en') + ' | ' + H.svgWords(w.svg(), 'en').replace(/\u00a0/g, ' ') });
  })));
  return out;
}
test('widget pictures agree with the numbers', () => {
  states().forEach((s) => {
    const c = plainObj(model.GAMES[s.k].list[s.i]), m = motions(s.svg), box = water(s.svg), where = s.k + s.i + s.seen;
    if (s.k === 'coil') {
      const rise = s.seen ? 3 * c.minutes * 100 / c.mass : 0;
      assert.equal(m.length, 6 * c.mass / 100); assert.equal(box[0].h, 70 * c.mass / 100);
      near(+at(drawn(s.svg, 'rect', 'mercury')[0], 'y'), 196 - 7.5 * (5 + rise), 0.01, where); assert.ok(H.svgWords(s.svg, 'en').replace(/\u00a0/g, ' ').includes(25 + rise + ' °C'));
      if (s.seen) { assert.ok(s.vi.includes('Joulemeter chỉ ' + (c.minutes === 2 ? '2 520' : '5 040') + ' J')); assert.ok(s.en.includes(c.minutes === 2 ? '2,520 J' : '5,040 J')); }
      m.forEach((a) => assert.ok(a.tx > box[0].l + 2 && a.tx < box[0].r - 2 && a.ty > box[0].t && a.ty < box[0].b - 2, where));
      return;
    }
    assert.equal(box.length, 2); [c.a, c.b].forEach((z, j) => {
      assert.equal(box[j].h, 68 * z[0] / 100); assert.ok(s.vi.includes(z[0] + ' g, ' + z[1] + ' °C'));
      const inside = drawn(s.svg, 'circle', 'mol').filter((t) => +at(t, 'cx') > box[j].l && +at(t, 'cx') < box[j].r); assert.equal(inside.length, 6 * z[0] / 100, where);
      const own = m.filter((a) => a.x > box[j].l && a.x < box[j].r); assert.equal(own.length, s.seen ? 6 * z[0] / 100 : 0);
      own.forEach((a) => { near(a.len, model.cupArrow(z[1]), 0.12, where); assert.ok(a.tx > box[j].l + 2 && a.tx < box[j].r - 2 && a.ty > box[j].t && a.ty < box[j].b - 2, where + ' arrow in the water ' + [a.x, a.y]);
        own.forEach((o) => { if (o !== a) assert.ok(Math.hypot(o.x - a.tx, o.y - a.ty) > 8, where + ' arrow runs into a molecule ' + [a.x, a.y, o.x, o.y]); }); });
    });
    const sign = s.svg.match(/data-sign="(\w+)"/); assert.equal(sign && sign[1], s.seen ? ['gt', 'eq', 'lt'][GAMES[s.k][s.i]] : null);
  });
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => rule91(f[1], f[0]));
  states().forEach((s, i) => rule91(s.svg, 'widget state ' + i));
});

/* ===== Questions ===== */
test('right places, balance, values recomputed, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8te-chk1': 0, 'p8te-p1': 0, 'p8te-p2': 0, 'p8te-p3': 0, 'p8te-p4': 0, 'p8te-a1': 0, 'p8te-a2': 0 });
  H.checkBalance(lesson);
  ['vi', 'en'].forEach((l) => {
    const n = (s) => H.numbersIn(s);
    assert.deepEqual(n(Q['p8te-p2'].prompt[l]).slice(0, 4), [200, 80, 50000, 25]); assert.ok(n(Q['p8te-p2'].options[0].feedback[l]).includes(50000 / 0.2)); assert.deepEqual(n(Q['p8te-p2'].explain[l]), [50000, 0.2]);
    assert.deepEqual([...new Set(n(Q['p8te-p3'].prompt[l]))].sort((x, y) => x - y), [4, 6, 250, 4200]);
    assert.deepEqual(Q['p8te-p3'].options.map((o) => n(o.text[l])[0]), [4200 / 4 * 6, 4200 * 2, 4200 / 6 * 4]); near(6300 / (250 * 4.2), 6, 1e-9); near(4200 / (250 * 4.2), 4, 1e-9);
    assert.deepEqual(n(Q['p8te-a1'].prompt[l]), [55, 20]);
  });
  /* p4's option is the single word "Higher": the word alone in "the higher the temperature" says nothing about the reading */
  H.checkSeenBefore(lesson, states(), 'p8te-p3', null, /^en p8te-p4: "higher" already in /);
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/dao động|vibrat|nước đá|khối đá|\bice (?:cube|block)|bể bơi|\bpool\b|khuấy đều|before reading|lòng bàn tay|palms|số phân tử (?:giữ nguyên|không đổi)/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with "Đúng"', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi).join(' ');
  assert.doesNotMatch(wrong('p8te-a1'), /nội năng của (?:sữa giảm|nước tăng)/); assert.doesNotMatch(wrong('p8te-a2'), /nội năng (?:của da tay )?(?:đã )?tăng/); assert.doesNotMatch(wrong('p8te-p4'), /nóng hơn chỗ khác/); assert.doesNotMatch(wrong('p8te-chk1'), /dao động/);
});
