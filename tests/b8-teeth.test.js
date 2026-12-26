'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-teeth';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8te-c1': 1, 'b8te-c2': 3, 'b8te-p3': 2, 'b8te-p4': 0, 'b8te-p5': 3, 'b8te-p6': 1, 'b8te-a1': 0, 'b8te-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, s) => svg.split(s).length - 1;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8te-c1', 'b8te-c2', 'b8te-p1', 'b8te-p2', 'b8te-p3', 'b8te-p4', 'b8te-p5', 'b8te-p6', 'b8te-a1', 'b8te-a2', 'b8te-a3']);
  assert.deepEqual([Q['b8te-p1'].type, Q['b8te-p2'].type, Q['b8te-a3'].type, Q['b8te-p3'].kind, Q['b8te-p4'].kind, Q['b8te-p6'].kind], ['order', 'numeric', 'open', 'connect', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-teeth'[^\n]*'(b8te-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe and carry their sources', () => {
  const warn = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(warn.vi, /khó thở, khó nuốt.*115/); assert.match(warn.en, /breathing, swallowing.*115/);
  const card = S.review.cards.find((c) => c.id === 'b8te-r4').back;
  assert.match(card.vi, /Răng vĩnh viễn: cầm thân răng.*sữa.*Răng sữa: không cắm lại/); assert.match(card.en, /Permanent tooth: hold the crown.*milk.*Baby tooth: do not put it back/);
  assert.match(Q['b8te-a3'].model.vi, /đừng cắm lại.*nha sĩ/); assert.match(Q['b8te-a3'].explain.vi, /115/);
  assert.match(Q['b8te-p4'].explain.vi, /súc miệng bằng nước, chờ ít nhất 30 phút/); assert.match(Q['b8te-a1'].explain.vi, /đừng xông thử/);
  assert.match(Q['b8te-p5'].explain.vi, /Từ 3 đến 6 tuổi lấy cỡ hạt đậu\. Dưới 3 tuổi chỉ phết một lớp mỏng, hỏi nha sĩ/);
  assert.doesNotMatch(words(lesson), /SGK|paracetamol|ibuprofen|kháng sinh|\bmg\b|răng xấu|xấu xí|nhà nghèo|lười/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', 'nidcr.nih.gov', 'nhs.uk', 'ada.org', 'cdc.gov', 'IADT', 'benhvien108.vn', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers worked out again ===== */
test(ID + ': p2 minutes under attack, counted one by one; the picture shows the same times', () => {
  const q = Q['b8te-p2'];
  ['vi', 'en'].forEach((l) => {
    const last = +q.prompt[l].match(/(\d+) (?:phút|minutes)/)[1], at = Array.from(q.prompt[l].matchAll(/(\d+):(\d\d)/g), (m) => +m[1] * 60 + +m[2]);
    assert.equal(at.length, 3);
    let n = 0; for (let m = 0; m < 1440; m++) if (at.some((t) => m >= t && m < t + last)) n++;
    assert.equal(n, q.answer); assert.equal(at.length * last, q.commonErrors[0].value); assert.match(q.prompt[l], /[Gg]iả sử|[Ss]uppose/);
    const xs = Array.from(q.figure.svg.matchAll(/<circle cx="([\d.]+)" cy="58"/g), (m) => +m[1]);
    xs.forEach((x, i) => assert.ok(Math.abs(x - (50 + (at[i] - 840) / 60 * 100)) < 0.1));
  });
});
test(ID + ': p3 curve lies under 5.5 only between B and D', () => {
  const svg = Q['b8te-p3'].figure.svg, d = svg.match(/d="(M62,[^"]+)"/)[1].match(/-?[\d.]+/g).map(Number);
  const line = +svg.match(/d="M60,([\d.]+) H384"[^>]*stroke-dasharray/)[1], mark = Array.from(svg.matchAll(/class="mark" data-ph="([\d.]+)" cx="([\d.]+)" cy="([\d.]+)"/g), (m) => m.slice(1).map(Number));
  const ph = (y) => 5.5 - (y - line) / 50; mark.forEach((m) => assert.ok(Math.abs(ph(m[2]) - m[0]) < 0.01));
  let p = [d[2], d[1]], n = 0; const curve = d.slice(3, 27);
  for (let i = 0; i + 5 < curve.length; i += 6) {
    const c = curve.slice(i, i + 6);
    for (let t = 0.02; t < 1; t += 0.02) {
      const u = 1 - t, x = u ** 3 * p[0] + 3 * u * u * t * c[0] + 3 * u * t * t * c[2] + t ** 3 * c[4], y = u ** 3 * p[1] + 3 * u * u * t * c[1] + 3 * u * t * t * c[3] + t ** 3 * c[5];
      if (x > mark[1][1] + 1 && x < mark[3][1] - 1) { assert.ok(y > line, 'below 5.5 at ' + x); n++; } else if (x < mark[1][1] - 1 || x > mark[3][1] + 1) assert.ok(y < line, 'above 5.5 at ' + x);
    }
    p = [c[4], c[5]];
  }
  assert.ok(n > 50); assert.equal(H.right(Q['b8te-p3'], 'vi'), 'Từ B đến D');
});
test(ID + ': p1 goes inwards; hook and chain pictures match their words', () => {
  const o = Q['b8te-p1'].items.map((i) => i.text.vi); [/ngậm kẹo/, /đốm trắng/, /lỗ bé tí.*bình thường/, /buốt nhói rồi hết/, /đau nhức cả đêm/].forEach((r, i) => assert.match(o[i], r));
  assert.equal(count(S.hook.figure.svg, 'class="candy"'), 12, '6 sweets each');
  assert.equal(count(chain[4].svg, 'class="hit"'), 1 + 6);
  [2, 3].forEach((i) => assert.equal(count(chain[i].svg, 'class="loose"'), 3)); assert.equal(count(chain[2].svg, 'class="grain"'), 19);
  const depth = (i) => +(chain[i].svg.match(/data-depth="(\d+)"/) || [0, 0])[1]; assert.ok(chain[5].svg.includes('class="spot"') && depth(5) === 0);
  assert.ok(depth(6) > 36 && depth(6) < 62, 'in the dentine'); assert.ok(depth(7) > 62, 'in the pulp');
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.equal(H.svgWords(Q['b8te-a2'].figure.svg, 'vi'), ''); assert.doesNotMatch(Q['b8te-a2'].figure.alt.vi, /sữa|thân răng/);
  assert.doesNotMatch(Q['b8te-p5'].figure.alt.vi, /hạt đậu/); assert.doesNotMatch(Q['b8te-p2'].figure.svg, /class="(hit|acid)"/);
  assert.doesNotMatch(Q['b8te-p3'].figure.alt.vi, /mất khoáng/);
});

/* ===== Widget ===== */
const TASKS = ['b8te-t1', 'b8te-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the times and the layer', () => {
  const M = plainCopy(model());
  const slow = (list) => { let n = 0; for (let m = 0; m < 400; m++) if (list.some((e) => m >= e[0] && m < e[1] + M.HIT)) n++; return n; };
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  M.DAYS.forEach((c) => {
    const a = slow(c.a), b = slow(c.b); assert.deepEqual(c.opts.slice().sort(), ['a', 'b', 'same']);
    assert.equal(c.opts[c.answer], a > b ? 'a' : a < b ? 'b' : 'same', c.id); assert.ok(a === b || Math.abs(a - b) >= 20, c.id + ' clear difference'); assert.ok(Math.max(...c.a.concat(c.b).flat()) + M.HIT <= 240);
  });
  M.DEPTH.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['dentine', 'enamel', 'pulp']); assert.equal(c.opts[c.answer], c.layer); });
  assert.ok(M.DEEP.enamel < 36 && M.DEEP.dentine > 36 && M.DEEP.dentine < 62 && M.DEEP.pulp > 62);
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="acid"|class="cavity"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    if (c.layer) assert.equal(+svg.match(/data-depth="(\d+)"/)[1], M.DEEP[c.layer]);
    else {
      const red = (r) => Array.from(svg.matchAll(new RegExp('class="acid" data-row="' + r + '"[^>]* width="([\\d.]+)"', 'g')), (m) => +m[1]).reduce((s, x) => s + x, 0) / 1.25;
      const [a, b] = w.says('vi').match(/A bị (\d+)\s*phút, B bị (\d+)\s*phút/).slice(1).map(Number); assert.deepEqual([red('A'), red('B')], [a, b], c.id + ' drawn');
    }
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
  H.checkSeenBefore(lesson, states(), 'b8te-c1');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['hạt đậu', 'sữa tươi', 'chờ ít nhất', 'răng sữa', 'cầm thân', '100 phút', 'đối chứng', 'cồn'].forEach((x) => assert.ok(!early.toLowerCase().includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
