'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-night-light';
const H = require('./lesson-rules')(ID);

/* No-break spaces (10\u00a0giờ) are read as plain spaces by the shared rules. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8nl-c1': 0, 'b8nl-c2': 2, 'b8nl-p1': 1, 'b8nl-p2': 3, 'b8nl-p3': 1, 'b8nl-p5': 2, 'b8nl-p6': 0, 'b8nl-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8nl-c1', 'b8nl-c2', 'b8nl-p1', 'b8nl-p2', 'b8nl-p3', 'b8nl-p4', 'b8nl-p5', 'b8nl-p6', 'b8nl-a1', 'b8nl-a2', 'b8nl-a3']);
  assert.deepEqual([Q['b8nl-p4'].type, Q['b8nl-a1'].type, Q['b8nl-a3'].type, Q['b8nl-p3'].kind, Q['b8nl-p6'].kind, Q['b8nl-p1'].kind], ['numeric', 'numeric', 'open', 'find-error', 'what-if', 'connect']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => { const n = Object.values(PLACES).filter((x) => x === p).length; assert.equal(n, 2, 'place ' + p); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 1);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-night-light'[^\n]*'(b8nl-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts, advice, sources ===== */
test(ID + ': safety, honesty and sources', () => {
  const by = (k) => S.why.blocks.find((b) => b.kind === k).text;
  assert.match(by('warning').vi, /không mang đèn pin.*người lớn.*vườn quốc gia/); assert.match(by('warning').en, /Do not take a torch.*adult.*national park/);
  assert.match(S.apply.mission.vi, /cùng người lớn.*ban công hoặc vỉa hè.*không leo lên/); assert.match(S.apply.mission.en, /with an adult.*do not climb/);
  assert.match(by('real').vi, /Côn Đảo.*rùa xanh/);
  assert.match(chain[7].text.vi, /không có nghĩa là vô hại/); assert.match(chain[5].text.vi, /Con người vẫn cần đèn/);
  assert.match(Q['b8nl-a2'].explain.vi, /không phải chọn người hay chọn vật/); assert.match(Q['b8nl-p2'].explain.vi, /tuỳ loài/);
  assert.match(chain[4].text.vi, /có thể bật sớm tới 7,5 ngày/);
  ['b8nl-p3', 'b8nl-p4', 'b8nl-p5', 'b8nl-a1'].forEach((id) => { assert.match(Q[id].prompt.vi, /giả sử/i, id); assert.match(Q[id].prompt.en, /suppose|assumed/i, id); });
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|melatonin|đáp án/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['iucn.org', 'planning.org', 'conserveturtles.org', 'fmars.2020.00221', 'j.jphotobiol.2017.06.006', 'nhandan.vn', 'pnas.1708574114', 'pnas.2101666118', 'imperial.ac.uk', 'nature23288', 'sciadv.abi8322', 'rsos.220468', 'j.cub.2009.05.058', 'j.cub.2010.08.028', 'rspb.2016.0813', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});
test(ID + ': numbers never split from their unit on a phone', () => {
  const bad = [];
  (function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string') { const m = o.vi.match(/\d (?:\d{3}|lux|giờ|phút|ngày|con|lượt|năm)(?![\wà-ỹ])/); if (m && !o.vi.startsWith('<svg')) bad.push(o.vi); } Object.values(o).forEach(walk); })([H.readLesson().steps, H.mount().model.GAMES]);
  assert.deepEqual(bad, []);
});

/* ===== Answers worked out again ===== */
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ' + b);
const mins = (s) => Array.from(s.matchAll(/(\d{1,2}):(\d\d)/g), (m) => +m[1] * 60 + +m[2]);
const errs = (id) => plainCopy(Q[id].commonErrors.map((e) => e.value));
test(ID + ': p4 and a1 from the numbers in the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const [on, off] = mins(Q['b8nl-p4'].prompt[l]), [n, m] = Q['b8nl-p4'].prompt[l].replace(/\d+:\d\d/g, '').match(/\d+/g).map(Number);
    const before = (off - on + 1440) % 1440, after = n * m;
    near((before - after) / 60, Q['b8nl-p4'].answer); assert.deepEqual(errs('b8nl-p4'), [after / 60, before - after]);
    const t = mins(Q['b8nl-a1'].prompt[l]), start = Math.min(...t), end = Math.max(...t), out = t.find((x) => x !== start && x !== end);
    near((out - start) / (end - start) * 100, Q['b8nl-a1'].answer); assert.deepEqual(errs('b8nl-a1'), [100 - Q['b8nl-a1'].answer, out - start]);
  });
});
test(ID + ': p5 the right lamp follows from the table and the 10 lux limit', () => {
  ['vi', 'en'].forEach((l) => {
    const c = H.svgWords(Q['b8nl-p5'].figure.svg, l).split(' · ').map((s) => s.trim()).slice(-12), rows = [0, 3, 6, 9].map((i) => ({ id: c[i], lux: parseInt(c[i + 1], 10), bugs: +c[i + 2] }));
    assert.deepEqual(rows.map((r) => r.id), ['A', 'B', 'C', 'D']);
    assert.deepEqual(Q['b8nl-p5'].figure.alt[l].match(/\d+/g).map(Number), rows.flatMap((r) => [r.lux, r.bugs]));
    const limit = +Q['b8nl-p5'].prompt[l].match(/(\d+) lux/)[1], best = rows.filter((r) => r.lux >= limit).sort((a, b) => a.bugs - b.bugs)[0];
    assert.ok(H.right(Q['b8nl-p5'], l).endsWith(best.id)); assert.notEqual(rows.slice().sort((a, b) => a.bugs - b.bugs)[0].id, best.id, 'fewest insects alone is not enough');
  });
});
test(ID + ': p1 the right plant is the one visited at night', () => {
  const s = Q['b8nl-p1'].figure.alt.vi.split('. ').filter(Boolean); assert.deepEqual(s.map((x) => /đêm/.test(x)), [false, true, false]); assert.equal(H.right(Q['b8nl-p1'], 'vi').match(/\d/)[0], s[1].match(/\d/)[0]);
});
test(ID + ': pictures: hatchlings face the brighter side; five moths at the white lamp, two at the yellow', () => {
  const faces = (svg) => Array.from(svg.matchAll(/scale\((-?)0\.6 0\.6\)/g), (m) => (m[1] ? -1 : 1)); assert.deepEqual(faces(chain[1].svg), [1, 1, 1]); assert.deepEqual(faces(chain[2].svg), [-1, -1, -1]);
  const x = Array.from(chain[7].svg.matchAll(/translate\((\d+) \d+\) scale\(0\.7 0\.7\)/g), (m) => +m[1]); assert.deepEqual([x.filter((v) => v < 200).length, x.filter((v) => v > 200).length], [5, 2]);
  assert.equal((S.hook.figure.svg.match(/scale\(0\.8 0\.8\)/g) || []).length, 4);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(Q['b8nl-p1'].figure.svg, /#fde047/, 'no lamp drawn'); assert.doesNotMatch(Q['b8nl-p1'].figure.alt.vi, /quả|đèn/); assert.doesNotMatch(S.hook.figure.alt.vi, /vòng|chậm/);
});

/* ===== Widget ===== */
const TASKS = ['b8nl-t1', 'b8nl-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers match the studies; drawn numbers agree with them', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort((a, b) => a - b), [-1, 0, 1]));
    [-1, 0, 1].forEach((v) => assert.equal(g.cases.filter((c) => c.opts[c.answer] === v).length, 2, g.id + ' ' + v)); });
  const val = (list) => Object.fromEntries(list.map((c) => [c.art || c.set + '/' + c.item, c.opts[c.answer]]));
  assert.deepEqual(val(M.WHERE), { hatch: 1, mother: -1, dune: 0, moth: 1, noon: 0, bat: -1 });
  assert.deepEqual(val(M.COUNT), { 'meadow/moth': -1, 'sand/crab': 1, 'window/moth': 0, 'hedge/worm': -1, 'tower/bird': 1, 'sand/turtle': 0 });
  M.COUNT.filter((c) => c.tag).forEach((c) => { const n = c.tag.match(/\d+/)[0]; assert.ok(c.why.vi.includes(n + '%') && c.why.en.includes(n + '%')); assert.equal(c.opts[c.answer], -1); });
  const w = H.mount(); press(w, 'mode', 1);
  M.COUNT.forEach((c, i) => { press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="one"/); press(w, 'pick', c.answer); const x = Array.from(w.svg().matchAll(/class="one"><g transform="translate\((\d+)/g), (m) => +m[1]);
    const l = x.filter((v) => v < 200).length, r = x.filter((v) => v > 200).length; assert.equal(Math.sign(r - l) + 0, c.opts[c.answer] + 0, c.id + ' ' + l + '/' + r); });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="move"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.equal(+w.svg().match(/class="move" data-v="(-?\d)"/)[1], c.opts[c.answer], c.id + ' drawn');
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b8nl-c1');
  const early = words([S.hook, S.explore, chain, S.summary.keyPoints]) + words(states());
  ['đom đóm', 'đêm trăng non', 'thụ phấn', 'hẻm', 'tắt đèn 20', 'đi tiếp trong', 'cửa hang', '13%', 'đèn cam'].forEach((x) => assert.ok(!early.toLowerCase().includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
