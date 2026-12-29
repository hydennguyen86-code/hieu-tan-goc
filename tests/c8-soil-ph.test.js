'use strict';
/* c8-soil-ph: equations and numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-soil-ph';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c8-soil-ph/soil-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'c8sp-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8sp-r' + n));
  assert.equal(lesson.videos.length, 3); assert.equal(lesson.videos[0].lang, 'vi');
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); assert.equal(v.verified, '2026-12-26'); });
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
});

/* ===== Chemistry ===== */
const SUB = Object.fromEntries([...'₀₁₂₃₄₅₆₇₈₉'].map((c, i) => [c, i]));
function atoms(formula) {
  const out = {}, f = formula.replace(/[₀-₉]/g, (c) => SUB[c]).replace(/\(([^)]+)\)(\d+)/g, (_, g, n) => g.repeat(Number(n)));
  Array.from(f.matchAll(/([A-Z][a-z]?)(\d*)/g)).forEach((a) => { out[a[1]] = (out[a[1]] || 0) + Number(a[2] || 1); });
  return out;
}
function side(s) {
  const out = {};
  s.split(' + ').forEach((t) => { const m = t.trim().match(/^(\d*)(.+)$/), a = atoms(m[2]); Object.keys(a).forEach((k) => { out[k] = (out[k] || 0) + Number(m[1] || 1) * a[k]; }); });
  return Object.entries(out).sort();
}
const TERM = '\\d*(?:[A-Z][a-z]?[₀-₉]*|\\([A-Z][A-Za-z₀-₉]*\\)[₀-₉]*)+';
const EQ = new RegExp(TERM + '(?: \\+ ' + TERM + ')* → ' + TERM + '(?: \\+ ' + TERM + ')*', 'g');
test('every equation is balanced; the two of the lesson are there', () => {
  const seen = new Set(); let loose = 0;
  (function walk(o, k) {
    if (k === 'svg') return;
    if (typeof o === 'string') { const m = o.match(EQ) || []; loose += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); } else if (o && typeof o === 'object') Object.keys(o).forEach((x) => walk(o[x], x));
  })([S, model.TESTS, model.MIXES]);
  assert.equal(loose, 0);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  ['CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O', '2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2NH₃ + 2H₂O'].forEach((e) => assert.ok(seen.has(e), e));
  assert.notDeepEqual(side('NH₄Cl + Ca(OH)₂'), side('CaCl₂ + NH₃ + H₂O'), 'negative');
  const lime = H.svgWords(S.why.blocks.filter((b) => b.type === 'chain')[2].items[0].svg, 'vi'); ['CaCO₃', 'H₂SO₄', 'CaSO₄ + CO₂ + H₂O'].forEach((x) => assert.ok(lime.includes(x), x));
});
test('p4 recomputed from the prompt, with its usual mistakes', () => {
  const p = Q['c8sp-p4'], num = (l, re) => Number(p.prompt[l].match(re)[1].replace(/[ ,]/g, ''));
  const dose = num('vi', /bón ([\d ]+) kg bột đá vôi cho mỗi héc-ta/), area = num('vi', /rộng (\d+) m²/), HA = 10000;
  assert.equal(dose, num('en', /recommends ([\d,]+) kg/)); assert.equal(area, num('en', /is (\d+) m²/)); assert.match(p.prompt.vi, /hai lần \(giả sử\)/);
  const all = dose * area / HA;
  assert.equal(all / 2, p.answer);
  assert.deepEqual(p.commonErrors.map((e) => e.value), [all, dose * area / 1000 / 2, dose / 2]);
  assert.match(p.explain.vi, /1 ha = 10 000 m².*= 36 kg.*= 18 kg/);
  assert.ok(dose / 1000 >= 0.5 && dose / 1000 <= 3, 'a real-world dose, tonnes per hectare');
});
const why = S.why.blocks.filter((b) => b.type === 'chain'), nums = (svg, re) => [...svg.matchAll(re)].map((m) => Number(m[1]));
test('pictures: spots, roots, stored acid, map and crop ranges drawn from their numbers', () => {
  assert.equal((why[0].items[0].svg.match(/class="spot"/g) || []).length, 5);
  const cups = nums(why[0].items[1].svg, /class="part"[^>]* height="(\d+)"/g); assert.equal(cups.length, 2); assert.equal(cups[0], cups[1], 'equal soil and water');
  const root = nums(why[1].items[0].svg, /class="root" d="M[\d.]+,[\d.]+ v(\d+)/g); assert.ok(root[0] > 3 * root[1]);
  assert.ok([...why[1].items[0].svg.matchAll(/class="al" cx="(\d+)"/g)].every((m) => Number(m[1]) > 208), 'aluminium only on the acid side');
  const store = nums(why[2].items[1].svg, /class="store" cx="([\d.]+)"/g); assert.ok(store.filter((x) => x > 208).length > 3 * store.filter((x) => x < 200).length);
  const map = H.svgWords(Q['c8sp-p1'].figure.svg, 'vi'), read = [...map.matchAll(/([A-E]): (\d,\d)/g)].map((m) => Number(m[2].replace(',', '.')));
  assert.equal(read.length, 5); assert.ok(read.slice(0, 4).every((v) => v < 5.5) && read[4] > 8);
  assert.ok(read.reduce((x, y) => x + y) / 5 > Math.max(...read.slice(0, 4)), 'the average fits no ordinary spot');
  const svg = Q['c8sp-a2'].figure.svg, ph = (x) => 4 + (x - 60) / 96, near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' ' + y);
  const bands = [...svg.matchAll(/class="band" x="([\d.]+)"[^>]* width="([\d.]+)"/g)].map((m) => [ph(Number(m[1])), ph(Number(m[1]) + Number(m[2]))]);
  [[4.5, 5.5], [5.5, 6.5]].forEach((r, i) => r.forEach((v, k) => near(bands[i][k], v))); near(ph(nums(svg, /class="soil" d="M([\d.]+)/g)[0]), 5);
});
test('order question: set, rinse, first, rinse, second', () => {
  assert.deepEqual(Q['c8sp-p3'].items.map((i) => (/chỉnh/.test(i.text.vi) ? 1 : /tráng hết dung dịch chuẩn/.test(i.text.vi) ? 2 : /thứ nhất, chờ/.test(i.text.vi) ? 3 : /^Tráng/.test(i.text.vi) ? 4 : 5)), [1, 2, 3, 4, 5]);
});
test('p6: the ditch stays above the pyrite layer', () => {
  const deep = Number(H.svgWords(Q['c8sp-p6'].figure.svg, 'vi').match(/dày (\d+) cm/)[1]);
  assert.deepEqual(Q['c8sp-p6'].options.map((o) => Number(o.text.vi.match(/(\d+) cm/)[1]) < deep && /luôn có nước/.test(o.text.vi)), [false, false, true]);
});
test('safety', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /người lớn.*kính, khẩu trang, găng tay.*lặng gió.*bỏng da và mắt/); assert.match(w.en, /for adults.*goggles, mask and gloves.*calm day.*burn/);
  assert.match(Q['c8sp-p4'].prompt.vi, /người lớn rải/);
  assert.doesNotMatch(S.apply.mission.vi, /rải vôi|bón vôi|vôi sống|giấm/); assert.match(S.apply.mission.vi, /người lớn đeo găng.*rửa tay/);
  assert.match(S.review.cards[4].back.vi, /15 ngày/); assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { test: [1, 1, 0, 0, 2, 2], mix: [2, 0, 0, 1, 1, 2] }, GAMES = ['test', 'mix'];
const LIST = { test: model.TESTS, mix: model.MIXES }, TASKS = { test: ['test-four', 'test-all'], mix: ['mix-four', 'mix-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  const want = { well: 'high', flood: 'high', ten: 'right', double: 'right', lemon: 'low', vinegar: 'low', shell: 'up', dolomite: 'up', sand: 'same', gypsum: 'same', sulfur: 'down', ammonium: 'down' };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.result, want[c.id], c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3);
    assert.equal(Math.sign(c.read - 5), { high: 1, up: 1, right: 0, same: 0, low: -1, down: -1 }[c.result], c.id);
    if (g === 'mix') assert.equal(c.result === 'up', /CO₃/.test(c.kind.vi), 'only carbonates raise the pH: ' + c.id);
  }));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.match(w.svg(), />\?</); assert.doesNotMatch(w.svg(), /class="seen"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.test.concat(TASKS.mix));
  GAMES.forEach((g) => {
    const list = LIST[g], a = list[0].result, b = list[1].result, two = list.map((_, i) => i).filter((i) => [a, b].includes(list[i].result)), last = list.findIndex((c) => ![a, b].includes(c.result));
    const w = open(g); assert.equal(two.length, 4);
    two.slice(0, 3).forEach((i) => play(w, g, i, OK[g][i])); play(w, g, two[0], OK[g][two[0]]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, two[3], OK[g][two[3]]); assert.deepEqual(done(w), [TASKS[g][0]]);
    play(w, g, last, OK[g][last]); assert.deepEqual(done(w), TASKS[g]);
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
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), TASKS[g]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    LIST[g][0].order.forEach((k) => { const w = open(g); LIST[g].forEach((c, i) => play(w, g, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], g + ' ' + k); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < model.NEED, g)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the arrow follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('test'); const before = w.buttons(), at = (k) => Number(w.svg().match(new RegExp('class="' + k + '" data-x="([\\d.]+)"'))[1]);
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => { play(w, g, i, OK[g][i]); assert.ok(Math.abs((at('seen') - at('true')) / 60 - (c.read - 5)) < 1e-9, c.id); }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('test', (s) => s.replace('lock[id] = true;', '')); OK.test.forEach((_, i) => { press(w, 'test-case', i); [0, 1, 2].forEach((p) => press(w, 'test-pick', p)); }); assert.ok(w.calls.length);
});

function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'c8sp-c1': 1, 'c8sp-c2': 0, 'c8sp-p1': 2, 'c8sp-p2': 1, 'c8sp-p5': 0, 'c8sp-p6': 2, 'c8sp-a1': 2, 'c8sp-a2': 1 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8sp-p2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/NH₃|NH₄Cl|mùi khai|15 ngày|15 days|cây chè|\btea\b|tro bếp|\bash\b|dung dịch chuẩn|\bxô\b.*vôi|đo riêng|ngập nước trong mương|10 000 m²/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 16, id + ' ' + l); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (!/videos/.test(at)) { assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /(?<!\p{L})[Ee]m(?!\p{L})/u, at); }
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
