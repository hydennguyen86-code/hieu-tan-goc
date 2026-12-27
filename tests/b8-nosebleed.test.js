'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-nosebleed';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8nb-c1': 1, 'b8nb-c2': 3, 'b8nb-p2': 0, 'b8nb-p3': 2, 'b8nb-p4': 2, 'b8nb-p5': 0, 'b8nb-p6': 3, 'b8nb-a1': 1, 'b8nb-a2': 0 };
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
  assert.deepEqual(Object.keys(Q), ['b8nb-c1', 'b8nb-c2', 'b8nb-p1', 'b8nb-p2', 'b8nb-p3', 'b8nb-p4', 'b8nb-p5', 'b8nb-p6', 'b8nb-a1', 'b8nb-a2', 'b8nb-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a3'].map((k) => Q['b8nb-' + k].type + '/' + Q['b8nb-' + k].kind), ['numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [3, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2); assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  chain.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, H.wordCount(i.text.vi) + ' ' + i.text.vi));
  assert.equal(chain.length, 14); assert.equal(S.review.cards.length, 5); assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
  // Title, summary and story do not give the hook answer away.
  assert.doesNotMatch(lesson.summary.vi + lesson.summary.en, /cúi|ngửa|forward|lean/);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-nosebleed'[^\n]*'(b8nb-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text)[0], card = (n) => S.review.cards.find((c) => c.id === 'b8nb-r' + n).back, line = (re) => chain.filter((c) => re.test(c.text.vi));
  assert.match(by('warning').vi, /115 ngay, đừng chờ.*đập vào đầu.*rất nhiều.*choáng, tái nhợt, khó thở/); assert.match(by('warning').en, /call 115 at once/);
  assert.match(by('tip').vi, /Gọi thầy cô.*Đừng chạm tay trần vào máu/); assert.match(by('myth').vi, /Thường thì không/);
  assert.equal(line(/ngồi thẳng, hơi cúi đầu ra trước, thở bằng miệng/).length, 1); assert.equal(line(/chỗ mềm, liền 10 phút.*đừng hé/).length, 1);
  assert.equal(line(/thêm một lượt 10 phút.*tới viện ngay/).length, 1); assert.equal(line(/^Đừng ngửa đầu hay nằm ngửa/).length, 1); assert.equal(line(/^Đừng nhét giấy, lá hay bông/).length, 1);
  assert.equal(line(/24 giờ, đừng xì, đừng ngoáy/).length, 1); assert.equal(line(/chỉ dùng khi người lớn hoặc bác sĩ dặn/).length, 1); assert.equal(line(/dưới 2 tuổi: đi khám.*chống đông máu thì gọi bác sĩ ngay/).length, 1);
  assert.match(card(3).vi, /hơi cúi ra trước.*10 phút/); assert.match(card(5).vi, /hai lượt.*đập đầu.*choáng, tái, khó thở/); assert.match(H.right(Q['b8nb-a2'], 'vi'), /115 ngay/); assert.match(Q['b8nb-a1'].explain.vi, /nên đi khám/);
  // Nobody in the lesson is told to tip the head back; no medicine named, no promise, no textbook name.
  assert.match(Q['b8nb-a3'].model.vi, /^Đừng kéo đầu Vy ra sau/); assert.doesNotMatch(words(lesson), /SGK|kháng sinh|aspirin|ibuprofen|warfarin|oxymetazolin|\bmg\b|liều|khỏi hẳn/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['benhviennhitrunguong.gov.vn', 'tudu.com.vn', 'bachmai.gov.vn', 'nhs.uk/conditions/nosebleed', 'healthychildren.org', 'medlineplus.gov', 'redcross.org.uk', 'clevelandclinic.org', 'bjaed.org', 'KHÁC NHAU', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8nb-p1'], [full, room] = Array.from(n.prompt.vi.matchAll(/(\d+) g/g), (m) => +m[1]), vol = +n.prompt.vi.match(/(\d+) m³ khí/)[1];
  assert.deepEqual([full, room, vol], [44, 8, 3]); assert.equal(n.answer, (full - room) * vol); assert.deepEqual(n.commonErrors.map((e) => e.value), [full * vol, full - room]);
  assert.match(n.prompt.vi, /Giả sử/); assert.match(n.explain.vi, /44 − 8 = 36 g.*36 × 3 = 108 g/);
});
test(ID + ': p2, only spot 1 lies low at the front, spot 2 is by the bone, spot 3 at the back', () => {
  const svg = Q['b8nb-p2'].figure.svg, at = Array.from(svg.matchAll(/class="spot" cx="(\d+)" cy="(\d+)"/g), (m) => [+m[1], +m[2]]);
  assert.equal(at.length, 3); assert.ok(at[0][0] > at[1][0] && at[1][0] > at[2][0], 'front to back'); assert.ok(at[0][1] > at[1][1] + 30, '1 is lower than 2');
  assert.equal(count(svg, 'class="bone"'), 1); assert.match(H.right(Q['b8nb-p2'], 'vi'), /số 1.*thấp.*phía trước/); assert.doesNotMatch(H.svgWords(svg, 'vi'), /[a-zà-ỹ]/);
});
test(ID + ': p4, the ten minutes start again at the second pinch', () => {
  const [h, m1, , m2] = Q['b8nb-p4'].prompt.vi.match(/\d+/g).map(Number), at = (o) => o.text.vi.match(/\d+/g).map(Number)[1], o = Q['b8nb-p4'].options;
  assert.deepEqual([h, m1, m2], [9, 2, 6]); assert.deepEqual(o.map(at), [m2 + (m2 - m1), m1 + 10, m2 + 10, m2 + 20]); assert.equal(at(o.find((x) => x.correct)), m2 + 10);
});
test(ID + ': a1, only the cooler row matches the nosebleed row; the made-up data points the true way', () => {
  const svg = Q['b8nb-a1'].figure.svg, rows = {};
  Array.from(svg.matchAll(/class="on" data-row="(\w+)" data-night="(\d)"/g)).forEach((m) => (rows[m[1]] = rows[m[1]] || []).push(+m[2]));
  assert.deepEqual(rows.bleed, rows.cooler); ['football', 'late'].forEach((k) => assert.notDeepEqual(rows[k], rows.bleed));
  [1, 2, 3, 4, 5, 6].forEach((d) => assert.ok(['football', 'late', 'cooler'].some((k) => rows[k].includes(d)), 'option 4: one habit every day'));
  assert.ok(!rows.bleed.includes(1) && !rows.bleed.includes(5)); assert.ok(rows.bleed.includes(2) && !rows.late.includes(2) && rows.late.includes(4) && !rows.bleed.includes(4));
  assert.match(Q['b8nb-a1'].prompt.vi, /giả sử/); Object.entries({ football: 'Đá bóng', late: 'Thức khuya', cooler: 'Máy lạnh', bleed: 'Chảy máu' }).forEach(([k, n]) => assert.ok(Q['b8nb-a1'].figure.alt.vi.includes(n + ': ' + rows[k].join(', ')), n));
});
test(ID + ': clocks show ten minutes, the linings show what the text says', () => {
  const mins = H.allSvgs(lesson).flatMap(([, s]) => Array.from(s.matchAll(/data-min="(\d+)"/g), (m) => +m[1])); assert.ok(mins.length >= 5); mins.forEach((m) => assert.equal(m, 10));
  const st = (s) => Array.from(s.matchAll(/data-state="(\w+)"/g), (m) => m[1]); assert.deepEqual(st(chain[2].svg), ['moist', 'dry']); assert.deepEqual(st(S.summary.figure.svg), ['dry', 'broken']);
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
  assert.doesNotMatch(S.hook.figure.alt.vi, /đúng|sai|họng/); assert.doesNotMatch(S.hook.figure.svg, /class="drop"/);
});

/* ===== Widget ===== */
const TASKS = ['b8nb-t1', 'b8nb-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the case data', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.LINING.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['broken', 'dry', 'moist']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.OUT[c.cause]); });
  // Nails or hard blowing break the lining; dry air with hands off dries it; humid air and gentle care keep it whole.
  M.LINING.forEach((c) => { const x = c.ask.vi; assert.equal(c.cause, /móng dài|xì mũi thật mạnh/.test(x) ? 'broken' : /hanh/.test(x) ? 'dry' : /ẩm/.test(x) ? 'moist' : '', c.id); });
  M.NEXT.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['home', 'now', 'visit']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.DO[c.cause]); });
  // Two failed rounds or a pale, faint person: now. Under 2 or every week: a visit. The rest stopped after one round.
  M.NEXT.forEach((c) => { const x = c.ask.vi; assert.equal(c.cause, /hai lượt|choáng/.test(x) ? 'now' : /14 tháng|tuần nào/.test(x) ? 'visit' : /một lượt/.test(x) ? 'home' : '', c.id); });
  [M.LINING, M.NEXT].forEach((g) => new Set(g.map((c) => c.cause)).forEach((k) => assert.equal(g.filter((c) => c.cause === k).length, 2)));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="found"/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    assert.equal(svg.match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    if (!gi) assert.deepEqual(Array.from(svg.matchAll(/data-state="(\w+)"/g), (m) => m[1]), [c.from, c.cause]);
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
  H.checkSeenBefore(lesson, states(), 'b8nb-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['nhổ', 'súc miệng', 'da cánh tay', 'lạnh và khô', 'xương', 'nhầm chỗ', 'máy lạnh', 'thức khuya', 'nuốt liên tục', 'bật ra', 'nghẹt', 'hơi nước', '115 ngay, giữ'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
