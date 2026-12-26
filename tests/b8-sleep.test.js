'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-sleep';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8sl-c1': 2, 'b8sl-c2': 1, 'b8sl-p1': 3, 'b8sl-p3': 0, 'b8sl-p5': 2, 'b8sl-p6': 1, 'b8sl-a1': 0, 'b8sl-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['b8sl-c1', 'b8sl-c2', 'b8sl-p1', 'b8sl-p2', 'b8sl-p3', 'b8sl-p4', 'b8sl-p5', 'b8sl-p6', 'b8sl-a1', 'b8sl-a2', 'b8sl-a3']);
  assert.deepEqual([Q['b8sl-p4'].type, Q['b8sl-p2'].type, Q['b8sl-a3'].type, Q['b8sl-p1'].kind, Q['b8sl-p3'].kind, Q['b8sl-p5'].kind, Q['b8sl-p6'].kind], ['numeric', 'order', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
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
  const ids = Array.from(src.matchAll(/'b8-sleep'[^\n]*'(b8sl-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8sl-r' + n).back;
  assert.match(by('warning')[0].vi, /Đừng tự uống thuốc ngủ hay viên melatonin.*bác sĩ đã khám/); assert.match(by('warning')[0].en, /Never take sleeping pills or melatonin.*doctor has examined/);
  assert.match(by('real')[0].vi, /một mình con không đổi được.*bố mẹ và thầy cô/); assert.match(by('myth')[0].vi, /vì lười\? Không/);
  assert.match(by('myth')[1].vi, /còn đang bàn/); assert.match(chain[4].text.vi, /Nghiên cứu cho thấy có lẽ/);   // uncertain science is labelled
  assert.match(chain[5].text.vi, /8 đến 10 giờ/); assert.match(chain[7].text.vi, /ít nhất 1 giờ trước khi ngủ/); assert.match(chain[11].text.vi, /nghẹn thở, mất ngủ nhiều tuần.*nói với người lớn để đi khám/);
  assert.match(card(5).vi, /Không tự uống thuốc ngủ hay melatonin/); assert.match(Q['b8sl-a2'].explain.vi, /có thể là ngưng thở khi ngủ.*Bác sĩ/);
  assert.match(Q['b8sl-p4'].explain.vi, /mỗi người một khác/); assert.match(Q['b8sl-a3'].model.vi, /không lười.*khoan đặt melatonin.*111/); assert.match(Q['b8sl-a3'].explain.vi, /làm đau mình, con báo ngay cho người lớn/);
  assert.doesNotMatch(words(lesson), /SGK|liều|viên mỗi ngày|chữa khỏi|con lười biếng/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['ninds.nih.gov', 'nhlbi.nih.gov', 'nichd.nih.gov', 'cdc.gov', 'healthychildren.org', 'j.pcl.2011.03.003', 'nure.12147', 'j.sleh.2024.05.001', 'NBK519490', 'benhviennhitrunguong.gov.vn', 'nhs.uk', 'nccih.nih.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
const hhmm = (svg) => Array.from(svg.matchAll(/class="clock" data-t="(\d+):(\d+)"/g), (m) => +m[1] * 60 + +m[2]), fills = (svg) => Array.from(svg.matchAll(/class="fill"[^>]* height="(\d+)"/g), (m) => +m[1]);
test(ID + ': p4 halved step by step from the prompt; the named slips are the real slips', () => {
  const n = Q['b8sl-p4'], [mg, half, from, to] = H.numbersIn(n.prompt.vi).filter((x) => x !== 0);
  assert.deepEqual([mg, half, from, to], [80, 5, 17, 3]);
  let left = mg; for (let t = from; t < to + 24; t += half) left /= 2;
  assert.equal(n.answer, left); assert.deepEqual(n.commonErrors.map((e) => e.value), [mg - 2 * mg / 2, mg / 2]);
  assert.match(n.prompt.vi, /Giả sử/); assert.match(n.prompt.en, /Suppose/);
});
test(ID + ': p3, hours awake follow from the times in the story', () => {
  const p = Q['b8sl-p3'], [up, bed, sun, night] = H.numbersIn(p.prompt.vi); assert.deepEqual([bed - up, night - sun], [16, 11]);
  assert.ok(H.numbersIn(H.right(p, 'vi')).includes(11) && H.numbersIn(p.options[0].feedback.vi).includes(16));
});
test(ID + ': p2 goes from the eyes to sleepiness', () => {
  const o = Q['b8sl-p2'].items.map((i) => i.text.vi); [/^Mắt/, /Dây thần kinh/, /Đồng hồ trong não/, /tiết melatonin vào máu/, /thấy buồn ngủ/].forEach((r, i) => assert.match(o[i], r));
});
test(ID + ': p1, two curves of the same height, B two hours later', () => {
  const c = Array.from(Q['b8sl-p1'].figure.svg.matchAll(/class="curve"[^>]* d="M([^"]*)"/g), (m) => m[1].split(' L').map((p) => p.split(',').map(Number)));
  assert.equal(c.length, 2); const top = c.map((l) => l[l.length - 1][1]), mid = c.map((l) => l.find((p) => p[1] <= 132)[0]);
  assert.ok(Math.abs(top[0] - top[1]) < 1); assert.ok(Math.abs((mid[1] - mid[0]) / 52 - 2) < 0.05); assert.match(Q['b8sl-p1'].prompt.vi, /giả sử/);
});
test(ID + ': clocks and tanks show what the text says', () => {
  assert.deepEqual(hhmm(S.hook.figure.svg), [21 * 60 + 30]);
  const f = fills(chain[0].svg); assert.ok(f[0] < f[1] && f[1] < f[2]);
  const t = hhmm(chain[3].svg); assert.ok(t[1] > t[0] && t[1] - t[0] <= 120, 'shift of at most 2 hours');
  const g = fills(chain[4].svg); assert.ok(g[0] > g[1]);
  assert.equal(hhmm(chain[9].svg)[1] - hhmm(chain[9].svg)[0], 45);   // Crowley and Carskadon 2010
  assert.deepEqual(hhmm(chain[5].svg), [360]); assert.ok(fills(chain[8].svg)[0] > 70);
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
  assert.doesNotMatch(H.svgWords(Q['b8sl-p1'].figure.svg, 'vi') + Q['b8sl-p1'].figure.alt.vi, /muộn|trễ|đủ|thiếu/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /dậy thì|đồng hồ trong não|dời/);
});

/* ===== Widget ===== */
const TASKS = ['b8sl-t1', 'b8sl-t2'];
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
  const three = (list, kinds) => { list.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), kinds); assert.equal(c.opts[c.answer], c.cause); }); kinds.forEach((k) => assert.equal(list.filter((c) => c.cause === k).length, 2)); };
  three(M.CAUSES, ['caf', 'clock', 'short']); three(M.LIGHTS, ['early', 'late', 'none']);
  // One rule each: a caffeine drink -> caffeine; sleep late in the day -> not awake long enough; hours of another place or shift -> clock.
  M.CAUSES.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /tăng lực|trà đặc/.test(t) ? 'caf' : /ngủ một giấc|ngủ gà ngủ gật/.test(t) ? 'short' : /bay từ Pháp|trực đêm/.test(t) ? 'clock' : '', c.id); });
  // Light at night -> later, light early in the morning -> earlier, no light -> no push.
  M.LIGHTS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /tắt hết đèn|mất điện/.test(t) ? 'none' : /sáng nào|sáng sớm/i.test(t) ? 'early' : /23 giờ/.test(t.replace(/\u00a0/g, ' ')) ? 'late' : '', c.id); assert.equal(c.icon, { none: 'dark', early: 'sun', late: 'lamp' }[c.cause]); });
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
  H.checkSeenBefore(lesson, states(), 'b8sl-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['hồi hộp', 'nội dung', 'cả lon', 'tuyến tùng', 'mỗi người', 'khai giảng', 'lái xe', 'đi vài giây', 'kéo rèm', 'đồ thị', 'cửa sổ'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
