'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-energy-sources';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9es-c1': 0, 'p9es-p1': 0, 'p9es-p2': 0, 'p9es-p3': 0, 'p9es-p4': 0, 'p9es-p5': 0, 'p9es-p6': 0, 'p9es-a1': 0, 'p9es-a2': 0, 'p9es-a3': 0 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);
const callouts = S.why.blocks.filter((b) => b.type === 'callout');
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, e = 0.06) => assert.ok(Math.abs(a - b) <= e, a + ' ~ ' + b);
const rects = (svg, cls) => Array.from(svg.matchAll(new RegExp('<rect[^>]*class="' + cls + '"[^>]*>', 'g')), (m) => m[0]);
const wd = (r) => +H.attr(r, 'width'), ht = (r) => +H.attr(r, 'height');
/* Our World in Data / Ember, electricity made in 2025, TWh (typed again from the source) */
const TWH = {
  world: { coal: 10471.53, gas: 6921.14, oil: 841.62, nuclear: 2811.57, hydro: 4434.97, wind: 2713.14, solar: 2778.64, bio: 710.41, other: 89.33 },
  vn: { coal: 149.24, gas: 19.34, oil: 0.62, nuclear: 0, hydro: 102.35, wind: 14.37, solar: 23.04, bio: 1.03, other: 0 }
};
const share = (w, keys) => 100 * keys.reduce((s, k) => s + TWH[w][k], 0) / Object.values(TWH[w]).reduce((a, b) => a + b, 0);

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.ok(Object.values(Q).filter((x) => x.type !== 'open').length >= 9);
  assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  callouts.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(['myth', 'warning'].map((k) => callouts.filter((b) => b.kind === k).length), [2, 1]);
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p9-induction-ac', 'p9-mechanical-energy']);
});

test(ID + ': each question still measures the skill it is filed under', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  assert.match(src, /'p9-es-fossil', 'p9-energy-sources',[^\n]*'p9es-c1 p9es-p2 p9es-p5 p9es-a3'/);
  assert.match(src, /'p9-es-renew', 'p9-energy-sources',[^\n]*'p9es-p1 p9es-p3 p9es-p4 p9es-p6 p9es-a1 p9es-a2 p9es-a4'/);
  const about = { 'p9es-c1': /than/, 'p9es-p2': /dầu/, 'p9es-p5': /than/, 'p9es-a3': /diesel/, 'p9es-p1': /mọc lại/, 'p9es-p3': /thế năng/, 'p9es-p4': /tua-bin gió/, 'p9es-p6': /hiệu quả/, 'p9es-a1': /mặt trời/, 'p9es-a2': /sóng/ };
  Object.keys(about).forEach((id) => assert.match(Q[id].prompt.vi + ' ' + Q[id].options[0].text.vi, about[id], id));
});

test(ID + ': shares of electricity agree with the source; capacity and energy are kept apart', () => {
  const fossil = ['coal', 'gas', 'oil'], rest = ['wind', 'solar', 'bio', 'other'], svg = chains[1][1].svg;
  const want = [['world', [fossil, ['hydro'], rest, ['nuclear']]], ['vn', [fossil, ['hydro'], rest]]].flatMap(([w, g]) => g.map((k) => Math.round(share(w, k))));
  assert.deepEqual(want, [57, 14, 20, 9, 55, 33, 12]);
  assert.deepEqual(Array.from(svg.matchAll(/<rect class="mix[^>]*>/g), (m) => Math.round(wd(m[0]) / 3.45)), want);
  ['vi', 'en'].forEach((l) => { want.forEach((n) => assert.ok(H.numbersIn(chains[1][1].alt[l]).includes(n), l + n)); assert.deepEqual(H.numbersIn(chains[2][3].text[l]), [2025, 28, 12]); });
  near(24453 / 87600 * 100, 27.9); near(share('vn', rest), 12.4);
  const cap = chains[2][3].svg; near(wd(rects(cap, 'cap')[0]) / 3.3, 28); near(wd(rects(cap, 'made')[0]) / 3.3, 12);
  const tip = callouts.find((b) => b.kind === 'tip').text; assert.match(tip.vi, /MW,.*MWh/); assert.match(tip.en, /MW,.*MWh/);
  assert.deepEqual(rects(chains[2][1].svg, 'life').map((r) => Math.round(wd(r) / 0.26)), [820, 48, 11]); assert.ok(820 / 48 > 10 && 820 / 11 > 10);
});

test(ID + ': answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    const oil = n('p9es-p2').filter((x) => x > 3); assert.deepEqual(oil, [20, 45, 70]);
    assert.deepEqual(opt('p9es-p2'), [Math.max(...oil), 135 / 3, Math.min(...oil), oil.reduce((a, b) => a + b)]);
    const [hA, fA, hB, fB] = n('p9es-p3').filter((x) => x > 3); assert.deepEqual([hA, fA, hB, fB], [40, 30, 100, 15]); assert.ok(hB * fB > hA * fA);
    assert.ok([hA * fA, hB * fB].every((x) => H.numbersIn(Q['p9es-p3'].explain[l]).includes(x)));
    const [mw, land, sea] = n('p9es-p4'); assert.deepEqual([mw, land, sea], [5, 13000, 20000]); assert.ok(land < sea && sea < mw * 8760 * 0.6 && land > mw * 8760 * 0.2, 'possible for a real turbine');
    assert.deepEqual(n('p9es-p6').slice(0, 2), [2, 1]);
    assert.ok(n('p9es-a1').includes(11) && n('p9es-a1').includes(2023));
  });
  const f = Q['p9es-p3'].figure.svg, lakes = rects(f, 'lake').map(ht), flow = Array.from(f.matchAll(/class="flow"[^>]*stroke-width="([\d.]+)"/g), (m) => +m[1]);
  assert.deepEqual(lakes.map((h) => (h - 16) / 1.2).map(Math.round), [40, 100]); near(flow[0] / flow[1], 30 / 15, 1e-9);
});

test(ID + ': exceptions, both sides, safety and sources', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4600);
  ['ourworldindata.org', 'nhandan.vn', 'ipcc.ch', 'eia.gov', 'tethys-engineering.pnnl.gov', 'vnexpress.net', 'irena.org', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(chains[0][4].text.vi, /địa nhiệt.*thuỷ triều.*Mặt Trăng.*hạt nhân/);
  assert.match(chains[1][0].text.vi, /cất được/); assert.match(chains[1][2].text.vi, /CO₂.*SO₂/); assert.match(chains[2][0].text.vi, /bù lại/); assert.match(chains[2][4].text.vi, /ngập đất.*chim.*rác/);
  const w = callouts.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /CO không mùi.*trong nhà.*dây điện.*nhìn thẳng Mặt Trời/); assert.match(w.en, /CO.*indoors.*power lines.*Sun/);
  assert.match(S.apply.mission.vi, /không chạm vào công tơ hay ổ điện/); assert.match(Q['p9es-a3'].explain.vi, /ngoài trời/);
  const text = JSON.stringify(Object.assign({}, lesson, { videos: [], steps: Object.assign({}, S, { review: null }) }), (k, v) => (k === 'svg' ? undefined : v));
  const bad = text.match(/SGK|textbook|Bài \d|Lesson \d|Chính xác!|Đúng rồi|(?<!\p{L})em(?!\p{L})/u); assert.equal(bad && bad[0], null);
});

test(ID + ': wrong-option feedback does not print the answer', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => {
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]));
    assert.doesNotMatch(q.options[0].feedback[l], /^(Đúng|Right)\b/);
  }));
});

test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ===== Widget ===== */
const TASKS = ['p9es-t1', 'p9es-t2'];
const model = () => H.mount().model;
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': pure model of the first version still gives a source with both sides', () => {
  const m = model();
  assert.deepEqual(['sunny', 'windy', 'river', 'wave'].map((s) => m.suggest(s).id), ['solar', 'wind', 'hydro', 'wave']);
  ['sunny', 'windy', 'river', 'wave'].forEach((s) => { const r = m.suggest(s); assert.ok(r.pro.vi && r.con.vi && r.pro.en && r.con.en, s); });
});

test(ID + ': answers of the places follow from their figures; bars to scale; results only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  M.PLACES.forEach((c) => {
    const fit = c.data.map((v, i) => v >= M.LIMIT[i] && i !== c.snag).map((ok, i) => (ok ? i : -1)).filter((i) => i >= 0);
    assert.deepEqual(fit, [c.answer], c.id); if (c.snag >= 0) assert.ok(c.data[c.snag] >= M.LIMIT[c.snag], c.id + ' the problem source has enough');
    ['vi', 'en'].forEach((l) => c.data.forEach((v) => assert.ok(H.numbersIn(w.model.ask(c)[l]).includes(v), c.id)));
  });
  M.LINKS.forEach((c) => { assert.equal(c.path.length, 4); assert.equal(new Set(c.picks.map((p) => p.vi)).size, 3); });
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => { press(w, 'case', i); if (!gi) assert.match(w.svg(), /class="blank"/); assert.doesNotMatch(w.svg(), /class="(best|snag|low)"/); assert.ok(!w.says('vi').includes(c.why.vi)); });
  });
  assert.deepEqual(w.calls, [], 'opening questions does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer); const s = w.svg(); assert.ok(w.says('vi').includes(c.why.vi)); assert.doesNotMatch(s, /class="blank"/);
      if (!gi) { assert.equal(rects(s, 'tile').length, 4); return; }
      assert.equal((s.match(/class="best"/g) || []).length, 1); assert.equal((s.match(/class="snag"/g) || []).length, c.snag < 0 ? 0 : 1);
      rects(s, 'bar').forEach((r) => { const k = +H.attr(r, 'data-row'); near(wd(r) / 140 * M.LIMIT[k], c.data[k]); });
    });
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  S.explore.tasks.forEach((t, i) => { assert.equal(t.id, TASKS[i]); assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3, 4, 5].forEach((c) => guess(w, c, (a[c] + 1) % 3));   // right ones are kept
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok'); assert.deepEqual(w.calls, []);
    [5, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]].forEach((cases) => {
    [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
      assert.deepEqual(w.calls, [], cases + ' / ' + beat);
    });
    [[0, 1, 2], [2, 1, 0]].forEach((picks) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
      assert.deepEqual(w.calls, [], 'every button once');
    });
  });
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => { H.checkSeenBefore(lesson, states(), 'p9es-a2'); });

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});
