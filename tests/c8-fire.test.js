'use strict';
/* c8-fire: equations and numbers recomputed, pictures measured, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-fire';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets['c8-fire/fire-lab'].model;

test('schema, version, hook, ids, videos', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1); assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'c8fi-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'c8fi-r' + n));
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
test('every equation is balanced; the wrong products of p1 are not', () => {
  const seen = new Set();
  (function walk(o, k) {
    if (k === 'svg') return;
    if (typeof o === 'string') (o.match(EQ) || []).forEach((e) => seen.add(e)); else if (o && typeof o === 'object') Object.keys(o).forEach((x) => walk(o[x], x));
  })(S);
  seen.forEach((e) => { const p = e.split(' → '); assert.deepEqual(side(p[0]), side(p[1]), e); });
  ['C + O₂ → CO₂', '2C₃H₈ + 7O₂ → 6CO + 8H₂O'].forEach((e) => assert.ok(seen.has(e), e));
  const left = side('2C₃H₈ + 7O₂'), same = Q['c8fi-p1'].options.map((o) => JSON.stringify(side(o.text.vi.replace(' và ', ' + '))) === JSON.stringify(left));
  assert.deepEqual(same, Q['c8fi-p1'].options.map((o) => !!o.correct)); assert.ok(H.svgWords(Q['c8fi-p1'].figure.svg, 'vi').includes('2C₃H₈ + 7O₂ → ?'));
});
test('p3 recomputed from the prompt, with its usual mistakes', () => {
  const p = Q['c8fi-p3'], num = (l, re) => Number(p.prompt[l].match(re)[1]);
  const air = num('vi', /chứa (\d+) m³/), ox = num('vi', /có (\d+) m³ oxygen/), low = num('vi', /còn (\d+)%/) / 100, near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ' + b);
  near(air, num('en', /holds (\d+) m³/)); near(ox, num('en', /including (\d+) m³/)); near(low, num('en', /only (\d+)%/) / 100); assert.match(p.prompt.vi, /Giả sử/);
  near(ox / air, 0.2); near(ox / low - air, p.answer);
  [ox / low, 100 * (ox / air - low), air * low].forEach((v, i) => near(v, p.commonErrors[i].value));
});
const nums = (svg, re) => [...svg.matchAll(re)].map((m) => Number(m[1]));
test('pictures: CO holds most seats; only in room 2 is the person between the fire and the exit, without smoke', () => {
  const cell = S.why.blocks.filter((b) => b.type === 'chain').pop().items[0].svg;
  assert.equal(nums(cell, /class="co" cx="(\d+)"/g).length, 3); assert.equal(nums(cell, /class="ox" cx="(\d+)"/g).length, 1);
  const svg = Q['c8fi-p6'].figure.svg, who = nums(svg, /class="who" cx="\d+" cy="(\d+)"/g), fire = nums(svg, /class="flame" d="M\d+,(\d+)/g), clean = [...svg.matchAll(/class="plan"[^>]* fill="(#\w+)"/g)].map((m) => m[1] === '#ffffff');
  assert.equal(who.length, 3); assert.equal(fire.length, 3);
  const ok = who.map((y, i) => y > fire[i] && clean[i]);   // the exit is at the bottom wall
  assert.deepEqual(ok, [false, true, false]);
  Q['c8fi-p6'].options.forEach((o) => assert.equal(ok[Number(o.text.vi.match(/\d/)[0]) - 1], !!o.correct));
});
test('safety: a child warns, leaves, closes the door and calls 114; nothing invites a flame', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /người lớn.*rất nhỏ.*lối ra ở sau lưng.*báo, ra ngoài, khép cửa nếu kịp, gọi 114/); assert.match(w.en, /for adults.*tiny.*exit is behind.*warn, get out, close the door if safe, call 114/);
  assert.match(S.apply.mission.vi, /^Không cần lửa/); assert.doesNotMatch(S.apply.mission.vi, /nến|diêm|bật lửa|đốt|bình chữa cháy/);
  assert.match(S.review.cards[4].back.vi, /114/); assert.match(S.why.blocks.find((b) => b.kind === 'real').text.vi, /vẫn gọi 114.*113 trong năm 2027/);
  ['p2', 'p4', 'p6', 'a1', 'a2', 'c2'].forEach((x) => assert.match(Q['c8fi-' + x].explain.vi, /114|người lớn|ra ngay/, x));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

/* ===== Widget ===== */
const OK = { cut: [1, 1, 0, 0, 2, 2], act: [2, 0, 0, 1, 1, 2] }, GAMES = ['cut', 'act'];
const LIST = { cut: model.CUTS, act: model.FIRES }, TASKS = { cut: ['cut-four', 'cut-all'], act: ['act-four', 'act-all'] };
function find(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls));

test('widget: right places follow from the chemistry', () => {
  const want = { valve: 'fuel', sacks: 'fuel', blanket: 'oxygen', sand: 'oxygen', wood: 'heat', wall: 'heat', curtain: 'out', cooker: 'out', box: 'water', quilt: 'water', computer: 'co2', printer: 'co2' };
  GAMES.forEach((g) => LIST[g].forEach((c, i) => { assert.equal(c.result, want[c.id], c.id); assert.equal(c.order.indexOf(c.result), OK[g][i], c.id); assert.equal(new Set(c.order).size, 3); }));
  model.FIRES.forEach((c) => { if (c.result === 'co2') assert.match(c.kind.vi, /Phòng rộng, cửa ra ở sau lưng/); if (/cắm điện/.test(c.kind.vi)) assert.notEqual(c.result, 'water'); });
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.doesNotMatch(w.svg(), /class="gone"/); assert.match(w.svg(), /class="flame"/); assert.doesNotMatch(w.says('vi'), /Đúng\./); });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  [0, 2].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /ngay lần đầu 4/)); [1, 3].forEach((i) => assert.match(S.explore.tasks[i].text.vi, /4 câu đúng trở lên.*cả ba loại/));
  assert.deepEqual(S.explore.tasks.map((t) => t.id), TASKS.cut.concat(TASKS.act));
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
test('widget: the lost side is the result; the fire goes out only when it is put out; buttons made once; negative: a file that never locks', () => {
  let w = open('cut'); const before = w.buttons();
  GAMES.forEach((g) => { press(w, 'mode', g); LIST[g].forEach((c, i) => {
    play(w, g, i, OK[g][i]);
    if (g === 'cut') { assert.equal(w.svg().match(/class="gone" data-side="(\w+)"/)[1], c.result); assert.equal((w.svg().match(/class="side"/g) || []).length, 2); }
    assert.equal(/class="flame"/.test(w.svg()), c.result === 'out', c.id);
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  w = open('cut', (s) => s.replace('lock[id] = true;', '')); OK.cut.forEach((_, i) => { press(w, 'cut-case', i); [0, 1, 2].forEach((p) => press(w, 'cut-pick', p)); }); assert.ok(w.calls.length);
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
  H.checkQuestions(lesson, { 'c8fi-c1': 2, 'c8fi-c2': 0, 'c8fi-p1': 1, 'c8fi-p2': 2, 'c8fi-p4': 0, 'c8fi-p5': 1, 'c8fi-p6': 1, 'c8fi-a1': 2, 'c8fi-a2': 0 });
  H.checkBalance(lesson); H.checkSeenBefore(lesson, states(), 'c8fi-p2');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); });
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/6CO|thiếu oxygen, sinh|45 m³|15%|nitrogen|bồn rửa|kiểm lâm|xe điện|báo cũ|xới|ngắt điện/i); assert.equal(hit && hit[0], null);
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
