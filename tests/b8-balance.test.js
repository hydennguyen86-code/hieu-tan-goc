'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-balance';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8bl-c1': 2, 'b8bl-c2': 1, 'b8bl-p2': 3, 'b8bl-p3': 0, 'b8bl-p4': 1, 'b8bl-p5': 2, 'b8bl-a1': 3, 'b8bl-a2': 0 };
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
  assert.deepEqual(Object.keys(Q), ['b8bl-c1', 'b8bl-c2', 'b8bl-p1', 'b8bl-p2', 'b8bl-p3', 'b8bl-p4', 'b8bl-p5', 'b8bl-p6', 'b8bl-a1', 'b8bl-a2', 'b8bl-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a2', 'a3'].map((k) => Q['b8bl-' + k].type + '/' + Q['b8bl-' + k].kind), ['numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'classify/real-world', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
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
  const ids = Array.from(src.matchAll(/'b8-balance'[^\n]*'(b8bl-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health and safety advice ===== */
test(ID + ': health and safety lines are safe and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8bl-r' + n).back;
  assert.match(by('warning')[0].vi, /nói khó, nhìn mờ, yếu tay chân, ngất, hay sau cú va đầu: gọi 115 ngay.*đi khám/); assert.match(by('warning')[0].en, /call 115 now.*see a doctor/);
  assert.match(by('real')[0].vi, /cách giải thích say xe được nhiều nhà khoa học theo nhất/); assert.match(by('real')[0].en, /most scientists accept/);
  assert.match(chain[4].text.vi, /nhiều người nôn nao/); assert.match(chain[6].text.vi, /Cài dây/);
  assert.match(chain[8].text.vi, /người lớn hỏi bác sĩ hoặc dược sĩ trước. Con không tự mua, tự uống/); assert.match(chain[8].text.en, /Never buy or take it yourself/);
  assert.match(chain[11].text.vi, /ngồi xuống ngay.*thật chậm/); assert.match(card(5).vi, /Nói khó.*yếu tay chân.*va đầu/);
  // The law on children in cars, the free space for VR.
  assert.match(Q['b8bl-c2'].prompt.vi, /dưới 10 tuổi và thấp hơn 1,35 m/); assert.match(H.right(Q['b8bl-c2'], 'vi'), /ghế trẻ em ở hàng sau/); assert.match(Q['b8bl-a1'].explain.vi, /chỗ trống.*người đứng trông/);
  // Nobody is told to spin; no medicine is named, no dose advised, no textbook named.
  const say = words(lesson) + words(model().GAMES.map((g) => g.cases.map((c) => [c.ask, c.why])));
  assert.doesNotMatch(say, /SGK|scopolamin|dimenhydrinat|cinnarizin|promethazin|\bmg\b|liều|miếng dán|con xoay người|tự xoay/i);
  assert.match(S.apply.mission.vi, /cốc nhựa.*xoay cốc/); assert.match(S.explore.tasks[2].text.vi, /^Ngồi trên ghế, nhắm mắt/);
  assert.equal(lesson.terms.length, 3);   // only the first two are new words
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['nidcd.nih.gov', 'nasa.gov', 'cdc.gov/yellow-book', 'nhs.uk/conditions/motion-sickness', 'nhs.uk/conditions/vertigo', 'who.int', 'medlineplus.gov', '36/2024/QH15', '118/2025/QH15', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
/** Points of the drawn ride, back in seconds and km/h by the labelled ticks. */
function ride(svg) {
  const at = (n) => { const m = Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).find((x) => x[2] === n); return [H.num(m[1], 'x'), H.num(m[1], 'y')]; };
  const x10 = at('10')[0], x50 = at('50')[0], pts = svg.match(/class="ride" d="M([^"]+)"/)[1].split(' L').map((p) => p.split(',').map(Number)), per = (x50 - x10) / 40;
  return pts.map(([x, y]) => [Math.round(10 + (x - x10) / per), y]);
}
test(ID + ': p1 recomputed from the drawn graph; the named slips are the real slips', () => {
  const n = Q['b8bl-p1'], pts = ride(n.figure.svg); assert.deepEqual(pts.map((p) => p[0]), [0, 10, 25, 30, 45, 50]);
  const parts = pts.slice(1).map((p, i) => ({ s: p[0] - pts[i][0], change: Math.abs(p[1] - pts[i][1]) > 0.5 })), sum = (f) => parts.filter(f).reduce((a, p) => a + p.s, 0);
  assert.equal(n.answer, sum((p) => p.change)); assert.deepEqual(n.commonErrors.map((e) => e.value), [sum(() => true), sum((p) => !p.change), parts[0].s]);
  ['vi', 'en'].forEach((l) => assert.match(n.explain[l], /10 \+ 5 \+ 5 = 20/));
  pts.forEach((p) => assert.ok(!p[0] || n.figure.alt.vi.includes(p[0] + ' giây'), 'alt ' + p[0]));
});
test(ID + ': p4, B is the middle of the boat with a view, D is shut in near the bow', () => {
  const svg = Q['b8bl-p4'].figure.svg, hull = [22, 366], place = {}; Array.from(svg.matchAll(/<text\b([^>]*)>([ABCD])<\/text>/g)).forEach((m) => { place[m[2]] = H.num(m[1], 'x'); });
  const off = (k) => Math.abs(place[k] - (hull[0] + hull[1]) / 2); assert.ok(['A', 'C', 'D'].every((k) => off(k) > 2 * off('B') + 40)); assert.match(H.right(Q['b8bl-p4'], 'vi'), /Chỗ B/);
});
test(ID + ': p6, five cases, every bucket used, feedback gives no bucket away', () => {
  const p = Q['b8bl-p6']; assert.deepEqual(p.items.map((i) => i.bucket), ['call', 'call', 'doctor', 'rest', 'rest']); assert.deepEqual(p.buckets.map((b) => b.id), ['call', 'doctor', 'rest']);
  p.items.forEach((i) => { assert.doesNotMatch(i.feedback.vi, /115|đi khám|ngồi nghỉ/i); assert.doesNotMatch(i.feedback.en, /115|check-up|see a doctor|\brest\b/i); });
});
test(ID + ': pictures of the ear say what the text says', () => {
  const bend = (svg) => Array.from(svg.matchAll(/data-bend="(-?\d+)"/g), (m) => +m[1]), slide = Array.from(chain[2].svg.matchAll(/data-slide="(-?\d+)"/g), (m) => +m[1]);
  assert.equal(bend(chain[1].svg)[0], 0); assert.ok(bend(chain[1].svg)[1] > 0, 'the loop turns clockwise, so its bottom goes left and the tip of the hairs lags to the right'); assert.ok(bend(chain[5].svg)[0] < 0, 'after the stop the hairs lean the other way');
  assert.ok(slide[0] === 0 && slide[1] > 0, 'the grains slide to the low side'); assert.equal(count(chain[0].svg, 'data-on="0"'), 2);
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
  assert.doesNotMatch(S.hook.figure.alt.vi, /não|tai|tin/);
  assert.doesNotMatch(H.svgWords(Q['b8bl-p2'].figure.svg, 'vi'), /chất lỏng|lông/);
});

/* ===== Widget ===== */
const TASKS = ['b8bl-t1', 'b8bl-t2'];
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
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.equal(c.keys[c.answer], c.cause)); });
  assert.notDeepEqual(answers(0), answers(1));
  ['canal', 'sac', 'none'].forEach((k) => assert.equal(M.EARS.filter((c) => c.cause === k).length, 2));
  ['same', 'earOnly', 'eyeOnly'].forEach((k) => assert.equal(M.PAIRS.filter((c) => c.cause === k).length, 2));
  // Turning -> loops; tilted or speeding up -> sacs; steady or still -> neither.
  M.EARS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /bắt đầu quay|lắc đầu/.test(t) ? 'canal' : /ngả đầu|nhanh dần/.test(t) ? 'sac' : 'none', c.id); assert.deepEqual(c.opts[c.answer], M.PARTS[c.cause]); });
  // Head moving? Scene before the eyes moving? The two together give the case.
  const head = { g1: true, g2: true, g3: false, g4: true, g5: false, g6: true }, view = { g1: false, g2: true, g3: true, g4: false, g5: true, g6: true };
  M.PAIRS.forEach((c) => assert.equal(c.cause, head[c.id] === view[c.id] ? 'same' : head[c.id] ? 'earOnly' : 'eyeOnly', c.id));
  // Red dots: even gaps when steady, growing gaps when speeding up.
  const gaps = (s) => { const x = Array.from(s.matchAll(/class="mark" cx="(-?\d+)"/g), (m) => +m[1]); return x.slice(1).map((v, i) => x[i] - v); };
  const D = model().draw.SCENE; assert.equal(new Set(gaps(D.steady)).size, 1); gaps(D.faster).reduce((a, b) => { assert.ok(a > b); return b; });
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
    if (gi) assert.deepEqual([svg.includes('data-eyes="true"'), svg.includes('data-ears="true"')], [c.cause !== 'earOnly', c.cause !== 'eyeOnly']);
    else assert.equal(count(svg, 'data-on="1"'), c.cause === 'none' ? 0 : 1);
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
  H.checkSeenBefore(lesson, states(), 'b8bl-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['thang máy', 'phi công', 'mây', 'sân ga', 'bập bênh', 'giữa tàu', 'chạy kịp', 'nửa viên', 'ghế trẻ em', 'bước tới', '20 giây', 'chân tê', 'nhìn đôi', 'hẹn'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
