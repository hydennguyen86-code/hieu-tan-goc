'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-exercise';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8ex-c1': 2, 'b8ex-c2': 0, 'b8ex-p2': 0, 'b8ex-p3': 3, 'b8ex-p5': 1, 'b8ex-p6': 2, 'b8ex-a1': 3, 'b8ex-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8ex-c1', 'b8ex-c2', 'b8ex-p1', 'b8ex-p2', 'b8ex-p3', 'b8ex-p4', 'b8ex-p5', 'b8ex-p6', 'b8ex-a1', 'b8ex-a2', 'b8ex-a3']);
  assert.deepEqual([Q['b8ex-p1'].type, Q['b8ex-p4'].type, Q['b8ex-a3'].type, Q['b8ex-p2'].kind, Q['b8ex-p3'].kind, Q['b8ex-p5'].kind, Q['b8ex-p6'].kind], ['numeric', 'order', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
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
  const ids = Array.from(src.matchAll(/'b8-exercise'[^\n]*'(b8ex-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text);
  assert.match(by('warning')[0].vi, /Tức ngực, ngất, khớp đau nhói: dừng ngay, báo người lớn.*115/); assert.match(by('warning')[0].en, /stop and tell an adult.*115/);
  assert.match(chain[4].text.vi, /nhiều nguyên nhân/); assert.match(chain[5].text.vi, /rách rất nhỏ.*sửa/);
  assert.match(chain[7].text.vi, /5 đến 10 phút/); assert.match(chain[8].text.vi, /một phần mười/); assert.match(chain[9].text.vi, /một, hai ngày/);
  assert.match(chain[11].text.vi, /5 đến 17 .*trung bình ít nhất 60 phút mỗi ngày/); assert.match(chain[11].text.en, /average of at least 60 minutes/);
  assert.match(Q['b8ex-a2'].explain.vi, /Bác sĩ khám và cho phép/); assert.match(Q['b8ex-a3'].model.vi, /dừng chạy đã.*đi khám/);
  assert.doesNotMatch(words(lesson) + words(model().GAMES), /SGK|giảm cân|béo|gầy|calo|protein|tạ |thực phẩm bổ sung|weight|fat\b|supplement|slim/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['openstax.org', 'PMC3518787', 'clevelandclinic.org', 'heart.org', 'nemours.org', 'healthychildren.org', 'who.int', 'nhs.uk', 'daidoanket.vn', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8ex-p1'], [total, before, beats, now] = H.numbersIn(n.prompt.vi);
  assert.deepEqual([total, before, beats, now], [4800, 60, 80, 75]); assert.equal(before * beats, total); assert.equal(n.answer, total / now);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [beats * now / before, beats - (now - before)]);
});
test(ID + ': p4 pulse goes up gently and comes down gently', () => {
  const o = Q['b8ex-p4'].items.map((i) => i.text.vi); [/chạy chậm/, /Xoay cổ chân/, /hết sức/, /chậm dần/, /kéo dãn/].forEach((r, i) => assert.match(o[i], r));
});
test(ID + ': p2 graph, delivery is below need only in part 1, level in 2, above in 3', () => {
  const svg = Q['b8ex-p2'].figure.svg, pts = (c) => svg.match(new RegExp('<path d="([^"]+)"[^>]*class="' + c + '"'))[1];
  assert.equal(pts('need'), 'M44,158 H70 V52 H270 V158 H374'); const got = pts('got').match(/[\d.]+/g).map(Number);
  assert.deepEqual(got, [44, 158, 70, 92, 152, 104, 58, 146, 54, 270, 292, 58, 300, 140, 366, 156]);   // y grows downwards
  assert.ok(got[8] - 52 <= 2 && 152 > 52 && 58 < 158 && 156 <= 158);
  assert.doesNotMatch(H.svgWords(svg, 'vi') + Q['b8ex-p2'].figure.alt.vi, /không cần oxygen|thiếu|chưa kịp/);
});
test(ID + ': p5 jump is four-fold as the option says', () => {
  const [a, b] = Array.from(Q['b8ex-p5'].prompt.vi.matchAll(/(\d+) phút/g), (m) => +m[1]); assert.equal(b / a, 4); assert.match(H.right(Q['b8ex-p5'], 'vi'), /gấp bốn/);
});
test(ID + ': pictures show what the text says', () => {
  const w = (svg, c) => Array.from(svg.matchAll(new RegExp('class="' + c + '"[^>]* width="([\\d.]+)"', 'g')), (m) => +m[1]);
  const need = w(chain[1].svg, 'need'), got = w(chain[1].svg, 'got'); assert.equal(need[0], got[0]); assert.ok(need[1] > got[1]);
  assert.equal(count(chain[2].svg, 'class="oxy"'), 0); assert.equal(count(chain[2].svg, 'class="lact"'), 3); assert.equal(count(chain[0].svg, 'class="oxy"'), 1);
  assert.equal(count(chain[6].svg, 'class="vessel"'), 7);
  const h = Array.from(chain[8].svg.matchAll(/height="(\d+)"[^>]*/g), (m) => +m[1]).filter((x) => x >= 100 && x <= 130); assert.deepEqual(h, [100, 110, 120, 130]);
  [20, 22, 24, 26].reduce((a, b) => { assert.ok(b / a <= 1.1 + 1e-9); return b; });
  assert.deepEqual([count(chain[9].svg, 'class="day"'), count(chain[9].svg, 'class="off"')], [5, 2]);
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
test(ID + ': a connect question has a figure', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')));
});

/* ===== Widget ===== */
const TASKS = ['b8ex-t1', 'b8ex-t2'];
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
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.equal(c.opts[c.answer], c.cause)); });
  assert.notDeepEqual(answers(0), answers(1));
  M.AIR.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['back', 'late', 'ok']); assert.equal(c.cause, c.need === c.got ? 'ok' : c.need > c.got ? 'late' : 'back');
    assert.equal(c.cause, /vừa/.test(c.ask.vi) && /thở/.test(c.ask.vi) && c.pose === 'bent' ? 'back' : /bứt tốc|hết cỡ/.test(c.ask.vi) ? 'late' : 'ok', c.id); });
  M.SIGNS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['go', 'less', 'stop']); assert.equal(c.cause, /ngực đau|đau nhói/.test(c.ask.vi) ? 'stop' : /ê đều|từng tiếng/.test(c.ask.vi) ? 'less' : 'go', c.id); });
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
  H.checkSeenBefore(lesson, states(), 'b8ex-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['tối sầm', 'gấp bốn', 'nín thở', 'mười phút sau', 'thứ bảy', 'một giờ sau', '15 giây', 'cẳng chân', 'nhảy kém'].forEach((x) => assert.ok(!learn.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
