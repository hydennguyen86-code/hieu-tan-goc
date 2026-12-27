'use strict';
/* p8-circuit-protection: ratings recomputed, circuits in the pictures traced, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-circuit-protection';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/guard-lab'].model, plainCopy = (x) => JSON.parse(JSON.stringify(x));
const PLACES = { 'p8cp-c1': 1, 'p8cp-c2': 0, 'p8cp-p1': 2, 'p8cp-p3': 1, 'p8cp-p5': 0, 'p8cp-p6': 2, 'p8cp-a1': 2, 'p8cp-a2': 1 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const amps = (s) => [...s.matchAll(/(\d+(?:[.,]\d+)?) A\b/g)].map((m) => Number(m[1].replace(',', '.')));

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['p8cp-c1', 'p8cp-c2', 'p8cp-p1', 'p8cp-p2', 'p8cp-p3', 'p8cp-p4', 'p8cp-p5', 'p8cp-p6', 'p8cp-a1', 'p8cp-a2', 'p8cp-a3']);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(callouts('myth').length, 2); assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-circuits', 'p7-electromagnet']);
});

test('ratings: answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const [normal, wire] = amps(Q['p8cp-p2'].prompt[l]), kinds = H.numbersIn(Q['p8cp-p2'].prompt[l]).slice(-4);
    assert.deepEqual([normal, wire, ...kinds], [4, 9, 3, 6, 10, 16]);
    assert.deepEqual(kinds.filter((f) => f > normal && f < wire), [Q['p8cp-p2'].answer]);
    assert.deepEqual(Q['p8cp-p2'].commonErrors.map((e) => e.value), kinds.filter((f) => f !== Q['p8cp-p2'].answer));
    const [oldWire, oldBreaker, need] = amps(Q['p8cp-a1'].prompt[l]); assert.ok(need > oldWire && need > oldBreaker);
    assert.deepEqual(Q['p8cp-a1'].options.map((o) => { const [w, b] = amps(o.text[l]); return b > need && b < w; }), [false, false, true]);
  });
  const band = amps(H.svgWords(chains[1][3].svg, 'vi')); assert.ok(band[0] < band[1] && band[1] < band[2]);
  const load3 = amps(H.svgWords(chains[0][2].svg, 'vi')); assert.equal(load3[0] + load3[1] + load3[2], load3[3]);
});
const bars = (svg) => [...svg.matchAll(/class="bar"[^>]* width="(\d+)"/g)].map((m) => Number(m[1]));
test('bars are drawn to scale', () => {
  const b = bars(chains[1][3].svg), n = amps(H.svgWords(chains[1][3].svg, 'vi')); b.forEach((w, i) => assert.equal(w / n[i], b[0] / n[0]));
  model.FUSES.forEach((c) => assert.deepEqual(bars(model.GAMES[0].draw(c, false)), [c.now, c.fuse, c.wire].map((v) => 4 * v)));
});
test('pictures: short before the lamp, traces against the rating, relay contacts', () => {
  const short = chains[0][1].svg; assert.match(short, /class="bridge"/); assert.match(short, /data-lit="0"/);
  const [fast, slow] = chains[2].map((c) => Number(c.svg.match(/data-trip="(\d+)"/)[1])); assert.ok(slow - 90 > 10 * (fast - 120));
  const lit = (s) => s.match(/data-lit="(\d)"/)[1], touch = (s) => [...s.matchAll(/data-touch="(\d)"/g)].map((m) => m[1]).join('');
  assert.deepEqual(chains[3].slice(0, 2).map((c) => lit(c.svg) + touch(c.svg)), ['00', '11']);
  assert.equal(touch(chains[3][2].svg), '1', 'the bell rests with its contact closed');
  assert.equal(touch(Q['p8cp-a2'].figure.svg), '01'); assert.equal(touch(Q['p8cp-p5'].figure.svg), '0');
  assert.deepEqual([model.relayState({ k: 1, copper: 1 }).lit, model.relayState({ k: 1 }).lit], [false, true], 'p5: copper is not pulled');
  /* a2: house power = K closed; the lamp must be off with power and on without */
  assert.deepEqual([0, 1].map((nc) => [1, 0].map((k) => model.relayState({ k, nc }).lit)), [[true, false], [false, true]]);
  assert.deepEqual([...Q['p8cp-p6'].figure.svg.matchAll(/data-on="(\d)"/g)].map((m) => m[1]), ['0']);
});
test('safety, honest limits, no formula of later grades, sources', () => {
  const w = callouts('warning'); assert.equal(w.length, 1);
  assert.match(w[0].text.vi, /không mở tủ điện, không thay cầu chì.*gọi người lớn và thợ điện.*4,5 V, có người lớn/); assert.match(w[0].text.en, /Never open a fuse box.*electrician.*4\.5 V, with an adult/);
  assert.match(callouts('myth')[1].text.vi, /điện giật.*chống dòng rò/); assert.match(S.apply.mission.vi, /chỉ đứng nhìn, không chạm/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /Ohm|\bôm\b|công suất|điện trở|\bP =|\bW\b|Chính xác!/);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 2600);
  ['cpsc.gov', 'wa.gov.au', 'wikipedia.org/wiki/Relay', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], TASKS = ['p8cp-t1', 'p8cp-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the numbers and from the circuits', () => {
  model.FUSES.forEach((c, i) => {
    const want = c.now > c.fuse ? 'cut' : c.now > c.wire ? 'hot' : 'run';
    assert.equal(c.order.indexOf(want), OK[0][i], c.id); if (want === 'cut') assert.ok(c.now >= 2 * c.fuse && c.fuse < c.wire, 'far above, so a real fuse blows too');
    ['vi', 'en'].forEach((l) => amps(c.why[l]).forEach((n) => assert.ok([c.now, c.fuse, c.wire].includes(n), c.id)));
  });
  model.RELAYS.forEach((c, i) => {
    const lit = (o) => { const pull = !!o.k && !o.dead; return (o.nc ? !pull : pull) && !o.cut; }, a = lit(c.before), b = lit(c.after);
    assert.equal(c.order.indexOf(a === b ? 'same' : b ? 'on' : 'off'), OK[1][i], c.id); assert.notEqual(!!c.before.k, !!c.after.k);
  });
  model.GAMES.forEach((g) => g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)));
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g);
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      if (g === 0) { assert.match(w.svg(), />\?</); assert.match(w.svg(), /data-blown="0"/); assert.match(w.svg(), /data-hot="0"/); } else assert.match(w.svg(), new RegExp('data-lit="' + (model.relayState(c.before).lit ? 1 : 0) + '"'));
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); const s = w.svg(); assert.ok(w.says('vi').includes(c.why.vi));
      if (g === 0) { const e = model.outcome(c); assert.deepEqual([/data-blown="1"/.test(s), /data-hot="1"/.test(s), /data-lit="1"/.test(s)], [e === 'cut', e === 'hot', e !== 'cut'], c.id); } else assert.match(s, new RegExp('data-lit="' + (model.relayState(c.after).lit ? 1 : 0) + '"'));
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
  /* "Circuit 6" on a button runs into "A current…" and reads "6 A": no case uses 6 A. The 1 and 2 of a2 are only the names of the circuits. */
  model.FUSES.forEach((c) => assert.ok(![c.now, c.fuse, c.wire].includes(6)));
  H.checkSeenBefore(lesson, states(), 'p8cp-p6', (_, id) => id === 'p8cp-a2', /^en p8cp-p2: "6" already in widget state/);
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/dây đồng|lá đồng|copper|phao|float|máy bơm|pump|cầu thang|power cut|mất điện nữa|phích|chỗ rẽ|fork/i); assert.equal(hit && hit[0], null);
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
