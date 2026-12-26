'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-blood-pressure';
const H = require('./lesson-rules')(ID);

const plainCopy = (x) => JSON.parse(JSON.stringify(x).replace(/\u00a0/g, ' '));
const lesson = plainCopy(H.readLesson()), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8bp-c1': 2, 'b8bp-c2': 0, 'b8bp-p1': 3, 'b8bp-p2': 1, 'b8bp-p4': 2, 'b8bp-p5': 0, 'b8bp-p6': 3, 'b8bp-a1': 1, 'b8bp-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const callouts = S.why.blocks.filter((b) => b.type === 'callout');
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const LIMIT = { top: 140, low: 90 };   // Vietnamese guideline 2022, adults, at a clinic

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8bp-c1', 'b8bp-c2', 'b8bp-p1', 'b8bp-p2', 'b8bp-p3', 'b8bp-p4', 'b8bp-p5', 'b8bp-p6', 'b8bp-a1', 'b8bp-a2', 'b8bp-a3']);
  assert.deepEqual([Q['b8bp-p3'].type, Q['b8bp-a3'].type, Q['b8bp-p1'].kind, Q['b8bp-p2'].kind, Q['b8bp-p5'].kind, Q['b8bp-p6'].kind], ['numeric', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.ok(Object.values(PLACES).filter((x) => x === p).length >= 2, 'place ' + p));
  callouts.forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(callouts.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-blood-pressure'[^\n]*'(b8bp-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe and sourced', () => {
  const [child, stroke] = callouts.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(child.vi, /140 và 90 chỉ dành cho người lớn.*tuổi, giới tính và chiều cao/); assert.match(child.en, /adults only.*age, sex and height/);
  assert.match(stroke.vi, /không cho ăn, uống, dùng thuốc hay chích máu/); assert.match(stroke.en, /no food, drink or medicine and do not prick/);
  assert.match(callouts.find((b) => b.kind === 'myth').text.vi, /ngày khác.*không tự đoán bệnh/);
  assert.match(chain[11].text.vi, /^Chỉ cần một dấu hiệu là gọi 115/); assert.match(Q['b8bp-a3'].model.vi, /^Con gọi 115/);
  assert.match(Q['b8bp-p6'].explain.vi, /phải hỏi bác sĩ/); assert.match(S.apply.mission.vi, /giữ kín số đo/);
  assert.match(S.review.cards[2].back.vi, /Trẻ em không dùng mốc này/);
  assert.doesNotMatch(words(lesson), /SGK|béo|giảm cân|obes|overweight|amlodipin|aspirin|130\/80/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5200);
  ['who.int', 'PMC9532930', 'cdc.gov', 'heart.org', 'nhs.uk', 'nhlbi', 'dotquy.kcb.vn', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Answers worked out again ===== */
const shownNumbers = (svg) => Array.from(svg.matchAll(/<text(?![^>]*class="en")[^>]*>(\d+)(?:\sg)?<\/text>/g), (m) => +m[1]);
test(ID + ': p2 limits, p3 mean, a2 salt, all from the numbers shown', () => {
  const [top, low] = H.numbersIn(Q['b8bp-p2'].prompt.vi.match(/\d+\/\d+/)[0].replace('/', ' và ')); assert.ok(top < LIMIT.top && low >= LIMIT.low);
  const limits = Array.from(chain[6].svg.matchAll(/class="high" data-limit="(\d+)"[^>]*height="([\d.]+)"/g), (m) => [+m[1], +m[2]]);
  assert.deepEqual(limits.map((x) => x[0]), [LIMIT.top, LIMIT.low]);
  assert.deepEqual(limits.map((x) => Math.round(x[1])), [Math.round((200 - 140) / 140 * 168), Math.round((120 - 90) / 80 * 168)], 'scales drawn in proportion');
  const log = shownNumbers(Q['b8bp-p3'].figure.svg); assert.equal(log.length, 5);
  assert.equal(log.slice(1).reduce((a, b) => a + b) / 4, Q['b8bp-p3'].answer); assert.notEqual(log.reduce((a, b) => a + b) / 5, Q['b8bp-p3'].answer);
  ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(Q['b8bp-p3'].figure.alt[l]).filter((n) => n > 100), log));
  const [soup, fish, dip, pickles] = shownNumbers(Q['b8bp-a2'].figure.svg), cut = [pickles, soup / 2, dip / 2, fish / 2];
  assert.equal(cut.indexOf(Math.max(...cut)), PLACES['b8bp-a2']); assert.equal(new Set(cut).size, 4);
  assert.deepEqual([cut[0], cut[1], cut[3]], [3, 2, 2.5]); assert.match(Q['b8bp-a2'].explain.vi, /3 g, 2 g và 2,5 g/); assert.match(Q['b8bp-a2'].explain.en, /3 g, 2 g and 2\.5 g/);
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
test(ID + ': pictures show the science right', () => {
  const height = (svg) => { const m = svg.match(/class="artery" d="M150,(\d+) H384 V(\d+)/); return m[2] - m[1]; };
  assert.ok(height(chain[0].svg) > height(chain[1].svg), 'the artery is wider when the heart squeezes');
  const cuffY = (svg) => { const m = svg.match(/class="cuff" d="M[\d.]+,([\d.]+) L[\d.]+,([\d.]+)"/); return (+m[1] + +m[2]) / 2; };
  assert.ok(Math.abs(8 + 1.1 * cuffY(chain[5].svg) - 99) < 2, 'right posture: the cuff is on the heart line');
  assert.ok(8 + 1.1 * cuffY(Q['b8bp-p1'].figure.svg) > 86 + 10, 'p1: the cuff is below the heart');
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')));
  assert.doesNotMatch(words(Q['b8bp-p1'].figure), /cao hơn|áp suất|higher|pressure/);
  H.allSvgs(lesson).forEach(([where, svg]) => assert.doesNotMatch(svg, /M331,42[^>]*fill="#b91c1c"/, where + ': no red cross sign'));
});

/* ===== Widget ===== */
const TASKS = ['b8bp-t1', 'b8bp-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the numbers and the drawn person', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  M.CUFF.forEach((c) => {
    assert.equal(c.opts[c.answer], c.cuff > c.top ? 'none' : c.cuff > c.low ? 'burst' : 'free', c.id); assert.deepEqual(c.opts.slice().sort(), ['burst', 'free', 'none']);
    ['vi', 'en'].forEach((l) => assert.deepEqual((c.ask[l].match(/\d+/g) || []).map(Number), [c.top, c.low, c.cuff]));
    H.numbersIn(c.why.vi).forEach((n) => assert.ok([c.top, c.low, c.cuff].includes(n), c.id + ' ' + n));
  });
  const flaw = { talk: /nói chuyện/, legs: /Vắt chân/, sleeve: /tay áo/, stool: /tựa/, cup: /cà phê/, low: /khuỷu/ };
  M.SCENES.forEach((c) => { const k = Object.keys(flaw).filter((x) => c.look[x]); assert.equal(k.length, 1, c.id + ' one mistake'); assert.match(c.opts[c.answer].vi, flaw[k[0]]); });
  assert.doesNotMatch(words(M.SCENES), /buông|thõng|hang/, 'the hanging arm is kept for p1');
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = w.model; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="line"|class="spot"|class="top"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    if (gi) { assert.match(svg, /class="spot"/); return; }
    const line = +svg.match(/class="line" d="M12,([\d.]+)/)[1], ys = Array.from(svg.match(/class="wave" d="([^"]+)"/)[1].matchAll(/[\d.]+,([\d.]+)/g), (m) => +m[1]);
    assert.equal(c.opts[c.answer], line < Math.min(...ys) ? 'none' : line < Math.max(...ys) ? 'burst' : 'free', c.id + ' drawn');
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
  H.checkSeenBefore(lesson, states(), 'b8bp-c1');
  const early = words([S.hook, S.explore, S.why.blocks.slice(0, 1)]) + words(states()), all = words([S.hook, S.explore, S.summary, chain, callouts]) + words(states());
  assert.doesNotMatch(early, /co lại, ép|springs back/); assert.doesNotMatch(all, /buông|cột máu|hồi hộp|132|bỏ thuốc|trong đêm|dính chữ|137/);
  assert.doesNotMatch(words([S.hook, S.explore, chain.slice(0, 9), callouts.slice(0, 3)]) + words(states()), /máu đông|cục máu|\bclots?\b/);
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
