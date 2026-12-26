'use strict';
/* c8-acid-rain: equations and numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-acid-rain';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c8-acid-rain/rain-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'c8ar-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8ar-r' + n));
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
test('every equation is balanced; the three of the lesson are there', () => {
  const seen = new Set(); let loose = 0;
  (function walk(o, k) {
    if (k === 'svg') return;
    if (typeof o === 'string') { const m = o.match(EQ) || []; loose += (o.match(/→/g) || []).length - m.length; m.forEach((e) => seen.add(e)); } else if (o && typeof o === 'object') Object.keys(o).forEach((x) => walk(o[x], x));
  })([S, model.SOURCES, model.THINGS]);
  assert.equal(loose, 0);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  assert.deepEqual(Array.from(seen).sort(), ['2CaCO₃ + 2SO₂ + O₂ → 2CaSO₄ + 2CO₂', '2SO₂ + O₂ + 2H₂O → 2H₂SO₄', 'CaCO₃ + H₂SO₄ → CaSO₄ + CO₂ + H₂O'].sort());
  assert.notDeepEqual(side('SO₂ + O₂ + H₂O'), side('H₂SO₄'), 'negative');
});
const list = (s, l) => (l === 'vi' ? s.match(/\d,\d/g).map((x) => Number(x.replace(',', '.'))) : s.match(/\d\.\d/g).map(Number));
test('p2 and a1 recomputed from their prompts, with the usual mistakes', () => {
  const p = Q['c8ar-p2'], a = Q['c8ar-a1'], v = list(p.prompt.vi, 'vi'), r = list(a.prompt.vi, 'vi');
  assert.deepEqual(v, list(p.prompt.en, 'en')); const steps = Math.round((v[0] - v[1]) * 10) / 10;
  assert.equal(steps, 3); assert.equal(p.answer, 10 ** steps); assert.deepEqual(p.commonErrors.map((e) => e.value), [steps, 10 * steps, 10 ** (steps - 1)]); assert.match(p.explain.vi, /1 000 lần/); assert.match(p.explain.en, /1,000 times/);
  assert.equal(r.length, 8); assert.deepEqual(r, list(a.prompt.en, 'en')); const share = (f) => r.filter(f).length / r.length * 100;
  assert.equal(a.answer, share((x) => x < 5.6)); assert.deepEqual(a.commonErrors.map((e) => e.value), [share((x) => x < 7), share((x) => x <= 5.6), r.filter((x) => x < 5.6).length]);
  assert.match(a.explain.vi, /Chỉ 5,1 và 4,7/);
});
const why = S.why.blocks.filter((b) => b.type === 'chain');
test('pictures: ten times per pH unit, the year curve, the dusty town, the two statues', () => {
  const ten = why[1].items[0].svg; [1, 10, 100].forEach((n) => assert.equal((ten.match(new RegExp('class="h' + n + '"', 'g')) || []).length, n));
  assert.ok(Math.abs(Number(why[1].items[1].svg.match(/class="limit" d="M(\d+)/)[1]) - (50 + 1.6 * 100)) < 1e-9);
  const svg = Q['c8ar-p4'].figure.svg, pts = svg.match(/class="curve" d="M([^"]+)"/)[1].split(' L').map((p) => p.split(',').map(Number)), ph = pts.map((p) => 7 - (p[1] - 40) / 44);
  const band = svg.match(/class="spawn" x="([\d.]+)"[^>]* width="([\d.]+)"/).slice(1).map(Number), inside = pts.map((p) => p[0] > band[0] && p[0] < band[0] + band[1]);
  assert.equal(pts.length, 12); assert.equal((ph.reduce((x, y) => x + y) / 12).toFixed(1), '6.2'); assert.match(Q['c8ar-p4'].prompt.vi, /là 6,2/); assert.match(Q['c8ar-p4'].prompt.en, /is 6\.2/);
  ph.forEach((v, i) => assert.equal(v < 5, inside[i], 'month ' + (i + 1))); assert.equal(inside.filter(Boolean).length, 1);
  assert.ok([...Q['c8ar-p1'].figure.svg.matchAll(/class="dust" cx="(\d+)"/g)].every((m) => Number(m[1]) > 200), 'dust only in town B');
  const c = Q['c8ar-p6'].figure.svg, x = (k) => Number(c.match(new RegExp('class="' + k + '" d="M([\\d.]+)'))[1]);
  assert.ok(x('detail') < 200 && x('black') < 200); assert.equal((c.match(/class="detail"/g) || []).length, 1);
});
test('order question: hot engine, NOₓ, wind, acid in the cloud, rain in the stream', () => {
  assert.deepEqual(Q['c8ar-p3'].items.map((i) => [/máy xe rất nóng/, /thành NOₓ/, /ống xả.*gió/, /HNO₃.*mây/, /pH của suối giảm/].findIndex((r) => r.test(i.text.vi))), [0, 1, 2, 3, 4]);
});
test('facts from the sources, and safety', () => {
  const t = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text.vi).join(' | ');
  assert.match(t('real'), /2005–2018, 23 trạm.*5,83.*dưới 5,6: Huế 46%, Láng \(Hà Nội\) 17%/); assert.match(t('real'), /Năm 1979.*giảm từ 80% trở lên.*1980–1990/);
  assert.match(t('warning'), /không tự pha acid.*không đốt lưu huỳnh/); assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(S.apply.mission.vi, /không có sấm sét, con cùng người lớn.*Một lần đo chưa chứng minh được gì.*Đừng uống.*rửa tay/); assert.match(S.apply.mission.en, /without thunder.*with an adult.*One reading proves nothing.*Do not drink.*wash your hands/);
  assert.doesNotMatch(S.apply.mission.vi, /giấm|chanh|H₂SO₄/);
});

/* ===== Widget ===== */
const OK = { gas: [1, 1, 0, 0, 2, 2], land: [2, 0, 0, 1, 1, 2] }, GAMES = ['gas', 'land'];
const LIST = { gas: model.SOURCES, land: model.THINGS }, TASKS = { gas: ['gas-four', 'gas-all'], land: ['land-four', 'land-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  const want = { smelter: 'so2', volcano: 'so2', lightning: 'nox', petrol: 'nox', wind: 'none', soda: 'none', marble: 'stone', shell: 'stone', zinc: 'metal', rail: 'metal', granite: 'none', gold: 'none' };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => {
    assert.equal(c.result, want[c.id], c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3);
    if (g === 'land') { assert.equal(c.result === 'stone', /CaCO₃/.test(c.kind.vi), c.id); assert.equal(c.result === 'metal', /Zn|Fe/.test(c.kind.vi), c.id); }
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
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.gas.concat(TASKS.land));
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
test('widget: the picture shows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('gas'); const before = w.buttons(), SEEN = { so2: 'data-gas="SO₂"', nox: 'data-gas="NOₓ"', none: '="none"', stone: 'data-end="stone"', metal: 'data-end="metal"' };
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => { play(w, g, i, OK[g][i]); assert.ok(w.svg().includes(SEEN[c.result]), c.id); }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('gas', (s) => s.replace('lock[id] = true;', '')); OK.gas.forEach((_, i) => { press(w, 'gas-case', i); [0, 1, 2].forEach((p) => press(w, 'gas-pick', p)); }); assert.ok(w.calls.length);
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
  H.checkQuestions(lesson, { 'c8ar-c1': 1, 'c8ar-c2': 0, 'c8ar-p1': 2, 'c8ar-p4': 1, 'c8ar-p5': 0, 'c8ar-p6': 2, 'c8ar-a2': 1 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8ar-p4');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/hydrogen|xe điện|electric car|vỏ đen|black crust|gypsum|cá đẻ|spawning|sương mù|fog|1.?000 (lần|times)|miệng ống khói|ống khói.{0,12}cao|tall chimney|bụi đá vôi trong không khí|xe tải|lorr/i); assert.equal(hit && hit[0], null);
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
