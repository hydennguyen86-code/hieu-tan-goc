'use strict';
/* c8-heat-reactions: degrees recomputed, curves read back from the pictures, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-heat-reactions';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
/* no-break spaces keep a number and its unit together on a phone; the checks read them as spaces */
const raw = JSON.stringify(H.readLesson()), lesson = JSON.parse(raw.replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/heat-lab'].model, plainCopy = (x) => JSON.parse(JSON.stringify(x));
const PLACES = { 'c8er-c1': 1, 'c8er-c2': 0, 'c8er-p2': 2, 'c8er-p3': 0, 'c8er-p5': 1, 'c8er-p6': 2, 'c8er-a1': 1, 'c8er-a2': 0 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const pathOf = (svg, cls) => svg.match(new RegExp('<path d="([^"]+)"[^>]*class="' + cls + '"'))[1];

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8er-' + k));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(callouts('myth').length, 2); assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-reactions', 'c6-oxygen-air']);
  assert.ok(!/\d (°C|mL|phút)/.test(raw), 'a number and its unit stay on one line');
});

test('p1: the reaction alone, worked out from the prompt and from the picture', () => {
  ['vi', 'en'].forEach((l) => {
    const [a, b, c, d] = H.numbersIn(Q['c8er-p1'].prompt[l]); assert.deepEqual([a, b, c, d], [28, 27, 28, 22]);
    assert.equal((c - d) - (a - b), Q['c8er-p1'].answer);
    assert.deepEqual(Q['c8er-p1'].commonErrors.map((e) => e.value), [c - d, a - b]);
    assert.deepEqual(H.numbersIn(H.svgWords(Q['c8er-p1'].figure.svg, l)), [28, 27, 28, 22]);
  });
});
test('graphs: the powder passes the plate; the cup never drops below the room', () => {
  const s = Q['c8er-c1'].figure.svg, plate = Number(pathOf(s, 'plate').match(/,([\d.]+)/)[1]), peak = Number(s.match(/data-peak="([\d.]+)"/)[1]);
  assert.ok(peak < plate - 30, 'higher on the page = hotter');
  const end = pathOf(s, 'powder').match(/,([\d.]+) H384$/); assert.equal(Number(end[1]), plate, 'back to the plate');
  const g = Q['c8er-p2'].figure.svg, room = Number(pathOf(g, 'room').match(/,([\d.]+)/)[1]), nums = pathOf(g, 'reading').match(/[\d.]+,[\d.]+/g).map((p) => Number(p.split(',')[1]));
  assert.equal(nums[0], room); nums.forEach((y) => assert.ok(y <= room, 'never colder than the room')); assert.ok(room - nums[nums.length - 1] < 2, 'ends at room temperature'); assert.ok(Math.min(...nums) < room - 100);
});
test('a1: only one case has something new AND ends below the room', () => {
  const room = H.numbersIn(Q['c8er-a1'].prompt.vi)[0], r = H.numbersIn(H.svgWords(Q['c8er-a1'].figure.svg, 'vi')), fresh = [false, true, false];
  assert.deepEqual([0, 1, 2].map((i) => fresh[i] && r[2 * i + 1] < room), Q['c8er-a1'].options.map((o) => !!o.correct));
  assert.ok([0, 1, 2].every((i) => r[2 * i + 1] < r[2 * i])); assert.ok(r[4] - r[5] > r[2] - r[3], 'the biggest fall among the cold ones is not the answer');
});
test('energy parts, thermometers and bars are drawn as said', () => {
  const bonds = chains[0][2]; assert.equal((bonds.svg.match(/class="part"/g) || []).length, 8); assert.deepEqual(H.numbersIn(bonds.alt.vi), [3, 5]);
  const t = (svg) => Number(svg.match(/data-t="(-?\d+)"/)[1]); assert.ok(t(chains[0][0].svg) > 26 && t(chains[0][1].svg) < 26);
  const all = H.allSvgs(S).map((f) => f[1]).concat(model.CUPS.map((c) => '<svg>' + model.GAMES[0].draw(c, true) + '</svg>'));
  all.forEach((s) => [...s.matchAll(/data-t="(-?\d+)".*?class="column"[^>]* height="([\d.]+)"/g)].forEach((m) => { assert.ok(Math.abs(Number(m[2]) - 0.75 * (Number(m[1]) + 20)) < 0.06); assert.ok(Number(m[2]) > 0 && Number(m[2]) <= 92); }));
  const w = [...chains[3][1].svg.matchAll(/class="bar"[^>]* width="(\d+)"/g)].map((m) => Number(m[1])); assert.ok(w[0] > w[1]);
});
test('safety, honest limits, sources', () => {
  const w = callouts('warning'); assert.equal(w.length, 1);
  assert.match(w[0].text.vi, /không đụng vào vôi sống.*nước mát 20 phút.*115/); assert.match(w[0].text.en, /Never touch quicklime.*20 minutes.*115/);
  assert.match(chains[1][2].text.vi, /chưa gọi là phản ứng hoá học/);
  assert.match(S.apply.mission.vi, /bố mẹ.*cốc hở, không đậy nắp/); assert.doesNotMatch(S.apply.mission.vi, /vôi|acid|urea|magnesium/i);
  assert.match(Q['c8er-a3'].explain.vi, /115, phủi hết bột khô.*ít nhất 20 phút.*tới khi có người cấp cứu/);
  assert.match(Q['c8er-a2'].explain.vi, /tối đa 20 phút/); assert.match(Q['c8er-c2'].explain.vi, /đừng ôm túi khi ngủ/);
  assert.doesNotMatch(raw + JSON.stringify(model.CUPS), /ammonium nitrate|amoni nitrat|barium|Chính xác!/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4200);
  ['cameochemicals.noaa.gov', 'edu.rsc.org', 'fireandemergency.nz', 'nhs.uk/conditions/burns', 'nhs.uk/conditions/acid', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Widget ===== */
const OK = [[2, 0, 0, 1, 1, 2], [0, 1, 1, 2, 2, 0]], TASKS = ['c8er-t1', 'c8er-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the readings and from the two bars', () => {
  model.CUPS.forEach((c, i) => assert.equal(c.order.indexOf(!c.fresh ? 'none' : c.to > c.from ? 'exo' : 'endo'), OK[0][i], c.id));
  model.PACKS.forEach((c, i) => assert.equal(c.order.indexOf(c.made > c.lost ? 'up' : c.made < c.lost ? 'down' : 'same'), OK[1][i], c.id));
  assert.ok(model.CUPS.some((c) => !c.fresh && c.to > c.from), 'warming without a reaction is among the cases');
  model.GAMES.forEach((g) => { g.list.forEach((c) => assert.equal(new Set(c.order).size, 3)); Object.keys(g.labels).forEach((k) => assert.equal(g.list.filter((c) => g.end(c) === k).length, 2)); });
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  const bar = (s) => [...s.matchAll(/class="bar"[^>]* width="(\d+)"/g)].map((m) => Number(m[1]) / 28);
  [0, 1].forEach((g) => {
    const w = open(g);
    model.GAMES[g].list.forEach((c, i) => {
      press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      if (g === 0) assert.doesNotMatch(w.svg(), /[Cc]hất mới/); else assert.deepEqual(bar(w.svg()), [5, 5]);
    });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); assert.ok(w.says('vi').includes(c.why.vi));
      if (g === 0) assert.equal(/Chất vẫn cũ/.test(w.svg()), !c.fresh); else assert.deepEqual(bar(w.svg()), [c.made, c.lost]);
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
  const out = [], sp = (s) => s.replace(/\u00a0/g, ' ');
  [0, 1].forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: sp(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: sp(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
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
  H.checkSeenBefore(lesson, states(), 'c8er-p2');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/rơm|straw|giẻ|\brag|dầu lanh|linseed|cổ chân|ankle|sưng|hộp cơm|viên sủi|fizzy tablet|hố vôi|lime pit|nước chanh|lemon/i); assert.equal(hit && hit[0], null);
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
      assert.doesNotMatch(o.en.replace(/Sa Pa/g, ''), /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
