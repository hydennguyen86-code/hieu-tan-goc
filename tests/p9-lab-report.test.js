'use strict';
/* p9-lab-report: the tables, means, graphs and light rays worked out again; the widget with real button presses. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'p9-lab-report';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const TASKS = ['p9lr-t1', 'p9lr-t2'], PLACES = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]];
function model() { return load({ lessons: [ID] }).KL.widgets['p9-lab-report/report-order'].model; }
const plain = (v) => JSON.parse(JSON.stringify(v));
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const near = (a, b, eps, m) => assert.ok(Math.abs(a - b) <= eps, (m || '') + ' ' + a + ' / ' + b);
const uniq = (a) => Array.from(new Set(a));

/* ===== Checks kept from the first version ===== */
test('model.reportOrder returns 8 sections in order; evaluateOrder and swapOrder work', () => {
  const m = model(), order = plain(m.reportOrder()), ids = order.map((s) => s.id);
  assert.deepEqual(ids, ['title', 'abstract', 'intro', 'methods', 'results', 'discuss', 'conclude', 'refs']);
  assert.deepEqual([0, 3, 4, 7].map((i) => order[i].vi), ['Tiêu đề', 'Phương pháp', 'Kết quả', 'Tài liệu tham khảo']);
  assert.equal(m.evaluateOrder(ids).correctCount, 8); assert.equal(m.evaluateOrder(ids).allCorrect, true);
  const swapped = plain(m.swapOrder(ids, 3, 4));
  assert.deepEqual(swapped.slice(3, 5), ['results', 'methods']);
  assert.equal(m.evaluateOrder(swapped).correctCount, 6); assert.equal(m.evaluateOrder(swapped).allCorrect, false);
  assert.equal(m.evaluateOrder(plain(m.DEFAULT_SHUFFLED)).allCorrect, false);
});
test('structure: valid, version 2, warning, two myths, connect figure, link', () => {
  const { KL } = load({ lessons: [ID] });
  assert.deepEqual(plain(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2);
  const warn = S.why.blocks.filter((b) => b.kind === 'warning'); assert.equal(warn.length, 1);
  assert.match(warn[0].text.vi, /laser vào mắt.*Đọc nhãn.*không nếm.*không tự trộn.*thầy cô/); assert.match(warn[0].text.en, /laser into eyes.*label first.*never taste or mix.*teacher/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.equal(Q['p9lr-k1'].kind, 'connect'); assert.match(Q['p9lr-k1'].figure.svg, /^<svg/);
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p6-intro-safety']);
  assert.match(S.apply.mission.vi, /đừng trèo lên ghế/); assert.match(S.apply.mission.en, /not on a chair/);
});
test('immersion oil belongs to the 100x objective, never to a total of 100 times', () => {
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(H.numbersIn(Q['p9lr-p4'].prompt[l]), [10, 10, 100]);
    assert.match(Q['p9lr-p4'].explain[l], l === 'vi' ? /10 × 10 = 100 lần.*vật kính có ghi 100x.*1 000 lần/ : /10 × 10 = 100 times.*objective marked 100x.*1,000 times/);
  });
  assert.match(S.why.blocks.filter((b) => b.items)[1].items[3].text.vi, /^Vật kính 100x/);
});

/* ===== Numbers and pictures ===== */
const all = (svg, re) => Array.from(svg.matchAll(re));
const lines = (svg, cls) => all(svg, new RegExp('<line class="' + cls + '"[^>]*>', 'g')).map((m) => ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(m[0], k)));
const dots = (svg, cls) => all(svg, new RegExp('<circle class="' + cls + '"[^>]*>', 'g')).map((m) => [H.num(m[0], 'cx'), H.num(m[0], 'cy')]);
const chains = S.why.blocks.filter((b) => b.items).map((b) => b.items);

test('p5: exactly one point of the graph disagrees with the table, and it is the right option', () => {
  const svg = Q['p9lr-p5'].figure.svg, lv = lines(svg, 'level').map((l) => l[1]), pts = dots(svg, 'point');
  const n = H.numbersIn(Q['p9lr-p5'].prompt.vi), table = [0, 1, 2, 3].map((i) => [n[2 * i], n[2 * i + 1]]);
  assert.deepEqual(table, [[0, 52], [5, 45], [10, 40], [15, 37]]);
  const read = pts.map((p) => 35 + 20 * (p[1] - lv[0]) / (lv[4] - lv[0])), wide = (pts[3][0] - pts[0][0]) / 15;
  pts.forEach((p, i) => near((p[0] - pts[0][0]) / wide, table[i][0], 0.01));
  const bad = table.filter((t, i) => Math.abs(read[i] - t[1]) > 0.1); assert.deepEqual(bad, [[5, 45]]); near(read[1], 50, 0.01);
  assert.equal(H.numbersIn(H.right(Q['p9lr-p5'], 'vi'))[0], 5);
  /* cooling is plausible: the gap to a 28 degree room shrinks by about the same factor each 5 minutes */
  const gap = table.map((t) => t[1] - 28); [1, 2, 3].forEach((i) => near(gap[i] / gap[i - 1], 0.72, 0.04));
});
test('p6: the difference is right; only the right option gives a cause', () => {
  const v = (i) => H.numbersIn(Q['p9lr-p6'].options[i].text.vi);
  near(v(1)[1] - v(2)[0], v(3)[0], 1e-9); assert.deepEqual([v(1)[1], v(2)[0], v(3)[0]], [14.2, 9.1, 5.1]); assert.deepEqual(v(0), []);
});
test('why pictures: refraction, oil, mean and measured range follow from the numbers', () => {
  const semi = chains[1][0].svg, a = lines(semi, 'in')[0], b = lines(semi, 'out')[0], angle = (l) => Math.atan2(l[3] - l[1], l[2] - l[0]);
  near(Math.sin(angle(a)), 1.5 * Math.sin(angle(b)), 0.01, 'sin i = 1.5 sin r'); near(angle(a) * 180 / Math.PI, 50, 0.1);
  const oil = chains[1][3].svg, g = lines(oil, 'glass'), o = lines(oil, 'after'), fromUp = (l) => Math.abs(Math.atan2(l[2] - l[0], l[1] - l[3]));
  [0, 1].forEach((i) => near(Math.sin(fromUp(o[i])), 1.5 * Math.sin(fromUp(g[i])), 0.01, 'glass to air')); [2, 3].forEach((i) => near(fromUp(o[i]), fromUp(g[i]), 0.01, 'glass to oil'));
  assert.ok(Math.abs(o[0][2] - 102) > 34 && Math.abs(o[2][2] - 298) < 34, 'without oil the light misses the lens');
  const pic = chains[2][1], t = dots(pic.svg, 'trial').map((p) => p[0]), v = [2, 2.3, 2.4]; near(lines(pic.svg, 'mean')[0][0], mean(t), 0.02);
  near((t[1] - t[0]) / (t[2] - t[0]), (v[1] - v[0]) / (v[2] - v[0]), 0.001); assert.equal(mean(v).toFixed(1), '2.2'); assert.match(pic.alt.vi, /2,0; 2,3 và 2,4 giây.*2,2 giây/);
  const r = chains[2][2].svg, k = all(r, /<rect class="known"[^>]*>/g)[0][0], p = dots(r, 'point').map((q) => q[0]); assert.deepEqual([Math.min(...p), Math.max(...p)], [H.num(k, 'x'), H.num(k, 'x') + H.num(k, 'width')]);
});
test('galvanometer: 2 marks right in the question; the two pictured needles are mirror images', () => {
  const needle = (svg) => lines(svg, 'needle').map((l) => Math.atan2(l[2] - l[0], l[1] - l[3]) * 180 / Math.PI);
  near(needle(Q['p9lr-c2'].figure.svg)[0], 36, 0.1); const two = needle(chains[1][1].svg); near(two[0], -two[1], 0.01);
  const k = lines(Q['p9lr-p2'].figure.svg, 'knob')[0]; assert.equal(k[0], k[2], 'the knob points straight up at 200 mA'); assert.match(Q['p9lr-p2'].figure.svg, />200 mA</);
});

/* ===== Widget ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function guess(w, c, v) { press(w, 'case', c); if (find(w, 'case', c).getAttribute('aria-pressed') === 'true') press(w, 'pick', v); }

test('widget data: answers follow from the tables', () => {
  const m = model(), D = plain(m.DRAFTS), L = plain(m.LINES);
  assert.deepEqual([L.map((c) => c.answer), D.map((c) => c.answer)], PLACES);
  assert.deepEqual(L.map((c) => c.opts[c.answer]), ['methods', 'results', 'discuss', 'intro', 'conclude', 'refs']);
  L.concat(D).forEach((c) => assert.equal(new Set(c.opts.map((o) => JSON.stringify(o))).size, 3, c.id));
  near(mean(D[0].rows[0].t), 3.8 / 3, 1e-9); assert.equal(m.round1(mean(D[0].rows[0].t)), 1.3); assert.equal(D[0].opts[0].en, mean(D[0].rows[0].t).toFixed(4) + ' s');
  const t = D[1].rows[0].t; assert.ok(Math.abs(t[0] - t[1]) <= 0.2 && t[D[1].odd] < 1);
  assert.notEqual(D[2].rows[0].side, D[2].rows[1].side); assert.notEqual(D[2].rows[0].high, D[2].rows[1].high);
  assert.deepEqual(D[3].pts.map((p, i) => p[1] !== D[3].rows[i].mean), [false, false, true]);
  D[4].rows.forEach((r) => { assert.equal(m.round1(mean(r.t)), 1.8); assert.equal(r.high, 2); }); assert.ok(mean(D[4].rows[1].t) - mean(D[4].rows[0].t) < 0.2);
  assert.ok(mean(D[5].rows[0].t) < D[5].guess); near(mean(D[5].rows[0].t), 2.4, 1e-9);
  /* one story: 20, 30 and 40 cm from 2 m have the same means everywhere */
  D.forEach((d) => d.rows.forEach((r) => { if (d.odd === undefined && (r.high === 2 || r.mean)) near(r.mean || m.round1(mean(r.t)), { 20: 1.3, 30: 1.8, 31: 1.8, 40: 2.4 }[r.side], 1e-9); }));
  assert.match(L[1].text.vi, /30 cm.*1,8 giây/);
});
test('widget: nothing done or shown at the start; the tasks are done exactly as their texts say', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []); assert.doesNotMatch(w.svg(), /class="here"/);
  [0, 1].forEach((g) => { press(w, 'mode', g); for (let i = 0; i < 6; i++) { press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="(here|mean|odd|true)"/); } });
  assert.deepEqual(w.calls, [], 'opening every case does nothing');
  S.explore.tasks.slice(0, 2).forEach((t, i) => { const n = w.model.GAMES[i].name; assert.match(t.text.vi, /ngay lần đầu.* 4 câu/); assert.ok(t.text.vi.includes(n.vi) && t.text.en.includes(n.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = PLACES[g];
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(uniq(w.calls), TASKS);
});
test('widget: a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = PLACES[g]; press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng\./); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); guess(w, 0, (a[0] + 1) % 3); press(w, 'case', 1); press(w, 'case', 0); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    w = H.mount(); press(w, 'mode', g); for (let r = 0; r < 3; r++) a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /được thử lần nữa/); assert.deepEqual(w.calls, []); assert.equal(w.buttons().filter((b) => b.getAttribute('data-mark') === 'lock').length, 0);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});
test('widget: blind pressing does not finish a task; controls are made once', () => {
  [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]].forEach((cases) => {
    [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); }); assert.deepEqual(w.calls, [], cases + ' / ' + beat);
    });
    [[0, 1, 2], [2, 1, 0]].forEach((picks) => { const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); }); assert.deepEqual(w.calls, [], 'every button once'); });
  });
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1); const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, 1); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock', 'negative: a widget that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  PLACES.forEach((a) => assert.ok(most(a, 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget pictures: every dot, mean and point sits at its number', () => {
  plain(model().DRAFTS).forEach((d, c) => {
    const w = H.mount(); press(w, 'mode', 1); guess(w, c, 0); const svg = w.svg();
    if (d.pts) {
      const y = (s) => 214 - 66 * s; dots(svg, 'point').forEach((p, i) => near(p[1], y(d.pts[i][1]), 0.01));
      const [t] = dots(svg, 'true'); assert.equal(dots(svg, 'true').length, 1); near(t[1], y(2.4), 0.01); return;
    }
    const drops = dots(svg, 'drop').map((p) => (p[0] - 124) / 78); d.rows.flatMap((r) => r.t).forEach((t, i) => near(drops[i], t, 0.001));
    if (d.odd !== undefined) { assert.equal(lines(svg, 'mean').length, 0); near((dots(svg, 'odd')[0][0] - 124) / 78, d.rows[0].t[d.odd], 0.001); } else lines(svg, 'mean').forEach((l, i) => near((l[0] - 124) / 78, mean(d.rows[i].t), 0.001));
    all(svg, /class="canopy" d="M([\d.]+),[\d.]+ A[\d.,]+ 0 0 1 ([\d.]+),/g).forEach((m, i) => assert.equal(m[2] - m[1], 2 * d.rows[i].side));
  });
});

function states() {
  const out = []; let w;
  const snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  [0, 1].forEach((g) => { for (let i = 0; i < 6; i++) [PLACES[g][i], (PLACES[g][i] + 1) % 3].forEach((v) => { w = H.mount(); press(w, 'mode', g); press(w, 'case', i); snap(); press(w, 'pick', v); snap(); }); });
  return out;
}
test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 20); figs.forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: limits, places of the right options, balance, nothing seen before its question', () => {
  const places = {}; ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'k1', 'a1', 'a2'].forEach((k) => { places['p9lr-' + k] = 0; });
  H.checkQuestions(lesson, places); H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'p9lr-p6');
  assert.deepEqual([S.hook.options.length, S.hook.answer], [3, 0]); assert.ok(H.wordCount(S.hook.reveal.vi) <= 60);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.replace(/\*/g, '').length <= 140, b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
  /* ideas kept for the questions */
  const early = JSON.stringify([S.hook, S.explore, S.why.blocks.slice(0, 2), S.why.blocks.filter((b) => b.type !== 'check'), S.summary, states()]);
  ['giấy đen', 'đá viên', 'phản xạ', 'đổi chỗ', '200 mA', 'biểu đồ cột', 'tấm lót'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('feedback: a wrong option never states the right one; no praise at the start of the right one', () => {
  Object.values(Q).forEach((q) => (q.options || []).forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Right|Correct)\b/); else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id);
  })));
});
test('both languages everywhere, no lesson codes, right decimal marks', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at); if (/videos|terms/.test(at)) return;
      assert.doesNotMatch(o.vi, /(?<!\p{L})(SGK|HS|GV|em)(?!\p{L})|Bài \d|\d\.\d/u, at); assert.doesNotMatch(o.en, /[ăđơưạảấầậếềệọốộớợụứự]|textbook|Lesson \d|\d,\d(?!\d\d)/i, at); return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
