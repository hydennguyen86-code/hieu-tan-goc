'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-hearing';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8hr-c1': 1, 'b8hr-c2': 3, 'b8hr-p1': 0, 'b8hr-p2': 2, 'b8hr-p4': 3, 'b8hr-p5': 1, 'b8hr-p6': 2, 'b8hr-a1': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8hr-c1', 'b8hr-c2', 'b8hr-p1', 'b8hr-p2', 'b8hr-p3', 'b8hr-p4', 'b8hr-p5', 'b8hr-p6', 'b8hr-a1', 'b8hr-a2', 'b8hr-a3']);
  assert.deepEqual([Q['b8hr-p3'].type, Q['b8hr-a2'].type, Q['b8hr-a3'].type, Q['b8hr-p4'].kind, Q['b8hr-p6'].kind], ['numeric', 'numeric', 'open', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-hearing'[^\n]*'(b8hr-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Drawings carry the right data ===== */
const tags = (svg, cls) => Array.from(svg.matchAll(new RegExp('<\\w+ class="' + cls + '"[^>]*>', 'g')), (m) => m[0]);
const num = (tag, k) => +tag.match(new RegExp(' ' + k + '="([\\d.]+)"'))[1];
test(ID + ': eardrum and window, damaged hairs, tubes, blocked ears', () => {
  const area = (c) => { const e = tags(chain[1].svg, c)[0]; return num(e, 'rx') * num(e, 'ry'); };
  assert.ok(Math.abs(area('drum') / area('oval') - 17) < 1, 'eardrum about 17 times the window');
  const flat = tags(Q['b8hr-p1'].figure.svg, 'flat').map((x) => num(x, 'data-i')), up = tags(Q['b8hr-p1'].figure.svg, 'tuft').map((x) => num(x, 'data-i'));
  assert.deepEqual(flat, [0, 1, 2, 3, 4, 5, 6, 7, 8]); assert.equal(up.length, 15); assert.ok(Math.max(...flat) < Math.min(...up), 'the damaged part is next to the window');
  assert.match(Q['b8hr-p1'].figure.alt.vi, /Chín túm lông/); assert.equal(tags(chain[2].svg, 'flat').length, 0);
  const [kid, adult] = tags(Q['b8hr-p5'].figure.svg, 'tube').map((x) => { const [a, b, c, d] = x.match(/ d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/).slice(1).map(Number); return { slope: Math.atan2(d - b, c - a) * 180 / Math.PI, len: Math.hypot(c - a, d - b), w: num(x, 'data-w') }; });
  assert.ok(kid.slope < 12 && kid.slope > 0 && adult.slope > 35, 'level and steep'); assert.ok(kid.len < adult.len && kid.w < adult.w, 'shorter and narrower');
  assert.equal(tags(chain[4].svg, 'wax').length, 1); assert.equal(tags(chain[0].svg, 'wax').length, 0);
  assert.match(tags(chain[5].svg, 'middle')[0], /#bae6fd/); assert.match(tags(chain[0].svg, 'middle')[0], /#fef9c3/);
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe and respectful, sources listed', () => {
  const now = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(now.vi, /Không cho vật gì vào ống tai.*Đau tai.*chảy dịch.*bỗng nhiên nghe kém.*khám ngay/); assert.match(now.en, /nothing into the ear canal.*pain.*fluid.*sudden hearing loss.*doctor at once/);
  assert.match(S.apply.mission.vi, /khe khẽ.*Chỉ ấn nắp tai, không đưa ngón tay hay vật gì vào ống tai/); assert.match(Q['b8hr-a3'].model.vi, /không ngoáy.*khám ngay/);
  assert.match(S.explore.tasks[2].text.vi, /búng tay nhẹ/);
  assert.doesNotMatch(words(lesson), /SGK|câm|tàn tật|bất hạnh|đáng thương|khiếm khuyết|kháng sinh|paracetamol|nhỏ thuốc/i);
  assert.doesNotMatch(words(lesson), /suffer|tragic|deaf-mute|disabled/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['nidcd.nih.gov', 'who.int', 'tuoitre.vn', 'nhs.uk', 'openstax', 'clevelandclinic', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(Q['b8hr-p3'].prompt.vi, /[Gg]iả sử/); assert.match(Q['b8hr-p3'].prompt.en, /[Ss]uppose/);
});

/* ===== Answers worked out again ===== */
test(ID + ': p3 pressure ratio, a2 weekly limit', () => {
  ['vi', 'en'].forEach((l) => {
    const [drum, oval, lever] = H.numbersIn(Q['b8hr-p3'].prompt[l].replace(/mm²/g, '')); assert.ok(Math.abs(lever / oval * drum - Q['b8hr-p3'].answer) < 1e-9);
    const [h80, d80, h90, d90, used, dUsed, dAsk] = H.numbersIn(Q['b8hr-a2'].prompt[l]); assert.deepEqual([d80, d90, dUsed, dAsk], [80, 90, 90, 80]);
    assert.ok(Math.abs((1 - used / h90) * h80 - Q['b8hr-a2'].answer) < 1e-9);
  });
  /* The WHO figures follow the equal-energy rule: 3 dB more halves the time; 10 dB more leaves about a tenth. */
  assert.ok(Math.abs(40 / Math.pow(2, 10 / 3) - 4) < 0.1);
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 17);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  const p1 = Q['b8hr-p1'].figure, p5 = Q['b8hr-p5'].figure;
  assert.doesNotMatch(H.svgWords(p1.svg, 'vi') + p1.alt.vi, /âm cao|âm thấp|bổng|trầm/); assert.doesNotMatch(p5.alt.vi + H.svgWords(p5.svg, 'vi'), /nằm ngang|dốc hơn|ngắn hơn/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /to hơn|nhỏ/);
});

/* ===== Widget ===== */
const TASKS = ['b8hr-t1', 'b8hr-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

const ZONE = (x) => (x < 184 ? 'outer' : x < 264 ? 'middle' : 'inner');
test(ID + ': widget answers follow from the place of the block and from the distances', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  M.STUCK.forEach((c) => { assert.equal(c.opts[c.answer], ZONE(c.stop), c.id); assert.deepEqual(c.opts.slice().sort(), ['inner', 'middle', 'outer']); });
  ['outer', 'middle', 'inner'].forEach((z) => assert.equal(M.STUCK.filter((c) => c.opts[c.answer] === z).length, 2));
  M.FIRST.forEach((c) => {
    const p = plainCopy(model().plan(c)), d = (e) => Math.hypot(p.bell[0] - p[e][0], p.bell[1] - p[e][1]), gap = d('left') - d('right');
    assert.equal(c.opts[c.answer], Math.abs(gap) < 0.5 ? 'same' : gap < 0 ? 'left' : 'right', c.id); assert.deepEqual(c.opts.slice().sort(), ['left', 'right', 'same']);
    /* the left ear is on the left hand of the nose (y grows downwards) */
    const nose = [p.nose[0] - 200, p.nose[1] - 116], left = [p.left[0] - 200, p.left[1] - 116]; assert.ok(nose[0] * left[1] - nose[1] * left[0] < 0, c.id + ' left ear');
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="stop"|class="way-/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const s = w.svg();
    if (!gi) { assert.equal(ZONE(num(tags(s, 'stop')[0], 'cx')), c.opts[c.answer]); return; }
    const near = ['left', 'right'].filter((e) => new RegExp('class="way-' + e + '" data-near="true"').test(s)); assert.equal(near.length === 2 ? 'same' : near[0], c.opts[c.answer], c.id + ' drawn');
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
  H.checkSeenBefore(lesson, states(), 'b8hr-c1');
  const before = S.why.blocks.slice(0, S.why.blocks.findIndex((b) => b.question));
  assert.ok(!/xoay|turn/i.test(words([S.hook, S.explore, before]) + words(states())), 'c1: turning the head');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['tăm bông', 'máy ghi âm', 'nằm ngang', 'tín hiệu điện', 'dế', 'dưới nước', '75 dB', '40 giờ', 'móc tai', 'ấn sâu'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
