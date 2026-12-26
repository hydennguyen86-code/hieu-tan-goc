'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-voice';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8vo-c1': 1, 'b8vo-c2': 3, 'b8vo-p2': 2, 'b8vo-p3': 0, 'b8vo-p4': 1, 'b8vo-p5': 3, 'b8vo-p6': 0, 'b8vo-a1': 2, 'b8vo-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8vo-c1', 'b8vo-c2', 'b8vo-p1', 'b8vo-p2', 'b8vo-p3', 'b8vo-p4', 'b8vo-p5', 'b8vo-p6', 'b8vo-a1', 'b8vo-a2', 'b8vo-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a3'].map((k) => Q['b8vo-' + k].type + '/' + Q['b8vo-' + k].kind), ['numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 3, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  chain.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, H.wordCount(i.text.vi) + ' ' + i.text.vi));
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-voice'[^\n]*'(b8vo-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8vo-r' + n).back;
  assert.match(by('warning')[0].vi, /Khó thở, hay ho ra máu thì gọi người lớn và gọi 115 ngay/); assert.match(by('warning')[0].en, /call 115 at once/);
  assert.match(by('tip')[0].vi, /đừng nhại giọng ai/); assert.match(by('myth')[1].vi, /dậy thì.*bình thường/);
  assert.match(chain[8].text.vi, /nói ít thôi.*nhấp nước.*tránh chỗ có khói/); assert.match(chain[10].text.vi, /Trẻ em quá 1 tuần, người lớn quá 2 tuần/); assert.match(chain[10].text.en, /child .*1 week.*adult after 2 weeks/);
  assert.match(chain[11].text.vi, /khám sớm.*khó nuốt.*mất hẳn tiếng/); assert.match(card(5).vi, /1 tuần.*2 tuần.*Khó thở hay ho ra máu thì gọi 115 ngay/);
  assert.match(H.right(Q['b8vo-c2'], 'vi'), /Viết ra giấy/); assert.match(Q['b8vo-c2'].explain.vi, /đừng nói thầm khi khản/); assert.match(Q['b8vo-a3'].explain.vi, /đừng trêu/);
  // The calendar picture shows the same limits as the text.
  assert.equal(count(chain[10].svg, 'class="day"'), 7 + 14);
  // No medicine advised, no promise of a cure, no textbook name.
  assert.doesNotMatch(words(lesson), /SGK|kháng sinh|corticoid|paracetamol|ibuprofen|\bmg\b|liều|chữa khỏi|khỏi hẳn/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['nidcd.nih.gov', 'voicefoundation.org', 'hyperphysics', 'PMC8758045', 'nhs.uk/conditions/laryngitis', 'medlineplus.gov', 'tamanhhospital.vn', 'gosh.nhs.uk', 'nyulangone.org', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8vo-p1'], min = +n.prompt.vi.match(/(\d+) phút/)[1], rate = +n.prompt.vi.match(/(\d+) lần mỗi giây/)[1];
  assert.deepEqual([min, rate], [3, 200]); assert.match(n.prompt.vi, /một nửa thời gian/);
  assert.equal(n.answer, min * 60 / 2 * rate); assert.deepEqual(n.commonErrors.map((e) => e.value), [min * 60 * rate, min / 2 * rate]);
  assert.match(n.explain.vi, /90 × 200 = 18 000/); assert.match(n.explain.en, /90 × 200 = 18,000/); assert.ok(rate >= 100 && rate <= 300);
});
test(ID + ': p2, air rises in part 1, is still in part 2 and leaves in part 3 only', () => {
  const p = Q['b8vo-p2'].figure.svg.match(/class="air" d="M([^"]+)"/)[1].split(' L').map((s) => s.split(',').map(Number));
  assert.equal(p.length, 4); const go = [0, 1, 2].map((i) => Math.sign(p[i][1] - p[i + 1][1])); assert.deepEqual(go, [1, 0, -1]);
  assert.ok(p[3][0] - p[2][0] > 3 * (p[1][0] - p[0][0]), 'speaking lasts much longer than the breath in'); assert.match(H.right(Q['b8vo-p2'], 'vi'), new RegExp('^Đoạn ' + (go.indexOf(-1) + 1)));
  assert.doesNotMatch(H.svgWords(Q['b8vo-p2'].figure.svg, 'vi'), /nói|giọng|đọc/);
});
test(ID + ': p6 is past the limit for a child, a2 is inside the limit for an adult but has another sign', () => {
  const [age, from, to] = Q['b8vo-p6'].prompt.vi.match(/\d+/g).map(Number); assert.ok(age < 18); assert.ok(to - from > 7 && to - from < 14); assert.match(Q['b8vo-p6'].explain.vi, /^Mười ngày/); assert.equal(to - from, 10);
  assert.ok(+Q['b8vo-a2'].prompt.vi.match(/(\d+) ngày/)[1] < 14); assert.match(Q['b8vo-a2'].prompt.vi, /vẫn thở bình thường.*khó nuốt/);
});
test(ID + ': pictures of folds and waves say what the text says', () => {
  const n = (svg) => Array.from(svg.matchAll(/data-n="(\d+)" data-amp="(\d+)"/g), (m) => [+m[1], +m[2]]);
  const [hi, lo] = n(chain[3].svg), [soft, loud] = n(chain[4].svg);
  assert.ok(hi[0] > lo[0] && hi[1] === lo[1], 'tight: more swings, same height'); assert.ok(loud[1] > soft[1] && loud[0] === soft[0], 'strong breath: taller, same rate');
  assert.equal(count(chain[7].svg, '#f87171'), 2, 'two sore folds'); assert.ok(chain[7].svg.indexOf('khoẻ') < chain[7].svg.indexOf('>sưng'));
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
  assert.doesNotMatch(S.hook.figure.alt.vi, /sưng|dây thanh/); [lesson.summary, S.hook.scenario].forEach((x) => assert.doesNotMatch(x.vi, /sưng|rung/));
});

/* ===== Widget ===== */
const TASKS = ['b8vo-t1', 'b8vo-t2'];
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
  M.PITCH.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['high', 'loud', 'low']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.OUT[c.cause]); });
  // Tighter or thinner is higher; slacker or heavier is lower; stronger breath or a wider mouth is louder.
  M.PITCH.forEach((c) => { const x = c.ask.vi; assert.equal(c.cause, /căng hơn|mỏng hơn/.test(x) ? 'high' : /chùng xuống|nặng thêm/.test(x) ? 'low' : /mạnh hơn|há miệng to/.test(x) ? 'loud' : '', c.id); });
  M.PARTS.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['folds', 'lungs', 'mouth']); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], M.PART[c.cause]); });
  [M.PITCH, M.PARTS].forEach((g) => new Set(g.map((c) => c.cause)).forEach((k) => assert.equal(g.filter((c) => c.cause === k).length, 2)));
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
    if (!gi) { const [[n0, a0], [n1, a1]] = Array.from(svg.matchAll(/data-n="(\d+)" data-amp="(\d+)"/g), (m) => [+m[1], +m[2]]); assert.deepEqual([Math.sign(n1 - n0), Math.sign(a1 - a0)], { high: [1, 0], low: [-1, 0], loud: [0, 1] }[c.cause]); }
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
  H.checkSeenBefore(lesson, states(), 'b8vo-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['zzz', 'sss', 'thầm', 'viết ra', 'hắng giọng', 'phút', 'lọt', 'hết hơi', 'trống', 'vỗ tay', 'tivi', 'tiếng ồn', 'cái máy', 'không đau', 'một tháng'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
