'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-vision';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8vs-c1': 2, 'b8vs-c2': 0, 'b8vs-p1': 3, 'b8vs-p4': 1, 'b8vs-p5': 2, 'b8vs-p6': 0, 'b8vs-a1': 3, 'b8vs-a2': 1 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['b8vs-c1', 'b8vs-c2', 'b8vs-p1', 'b8vs-p2', 'b8vs-p3', 'b8vs-p4', 'b8vs-p5', 'b8vs-p6', 'b8vs-a1', 'b8vs-a2', 'b8vs-a3']);
  assert.deepEqual([Q['b8vs-p2'].type, Q['b8vs-p3'].type, Q['b8vs-a3'].type, Q['b8vs-p4'].kind, Q['b8vs-p6'].kind], ['order', 'numeric', 'open', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  [0, 1, 2, 3].forEach((p) => assert.equal(Object.values(PLACES).filter((x) => x === p).length, 2, 'place ' + p));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-vision'[^\n]*'(b8vs-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Eye drawings ===== */
/** Every eye of a picture: front, retina on the axis, lens place, focus, and the slopes of the upper ray in turn. */
function eyes(svg) {
  const balls = Array.from(svg.matchAll(/<ellipse class="ball" cx="([\d.]+)" cy="([\d.]+)" rx="([\d.]+)"/g)), out = [];
  balls.forEach((b, i) => {
    const part = svg.slice(b.index, i + 1 < balls.length ? balls[i + 1].index : undefined), cx = +b[1], cy = +b[2], rx = +b[3];
    const f = part.match(/class="focus" cx="([\d.]+)"/), ray = part.match(/class="ray" d="M([^"]+)"/), g = part.match(/class="glass" data-k="(\w+)"/), lens = part.match(/class="lens" cx="([\d.]+)" cy="[\d.]+" rx="([\d.]+)"/);
    out.push({ xf: cx - rx, xr: cx + rx, cy, rx, fx: f && +f[1], ray: ray && ray[1].split(' L').map((p) => p.split(',').map(Number)), glass: g && g[1], xl: +lens[1], round: +lens[2] > 10 });
  });
  return out;
}
const slope = (a, b) => (b[1] - a[1]) / (b[0] - a[0]);
function checkEye(e, where) {
  const p = e.ray, at = p.findIndex((q) => Math.abs(q[0] - e.xl) < 0.01), last = p[p.length - 1], into = slope(p[at - 2], p[at - 1]), mid = slope(p[at - 1], p[at]), out = slope(p[at], p[at + 1]);
  assert.ok(at >= 2, where); assert.ok(mid > into && out > mid, where + ' both the cornea and the lens gather light');
  assert.ok(Math.abs((mid - into) / (out - into) - 2 / 3) < 0.03, where + ' cornea share ' + (mid - into) / (out - into));
  assert.ok(Math.abs(p[at][1] + out * (e.fx - e.xl) - e.cy) < 0.6, where + ' the ray aims at the focus');
  assert.ok(Math.abs(last[0] - e.xr) < 0.01, where + ' the ray stops on the retina');
  if (e.glass) { const before = slope(p[0], p[1]), after = slope(p[1], p[2]); assert.equal(before, 0); assert.ok(e.glass === 'conc' ? after < 0 : after > 0, where + ' glass'); }   // y grows downwards: the upper ray going up = spreading
}
test(ID + ': every eye is drawn right: cornea two thirds of the bend, focus on the ray, glasses spread or gather', () => {
  let n = 0; H.allSvgs(lesson).forEach(([where, svg]) => eyes(svg).forEach((e) => { n++; checkEye(e, where); })); assert.ok(n >= 12);
  const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { guess(w, c, a); eyes(w.svg()).forEach((e) => checkEye(e, 'widget ' + g + c)); }); });
  const place = (i) => { const e = eyes(chain[i].svg)[0]; return Math.sign(Math.round(e.fx - e.xr)); };
  assert.deepEqual([place(0), place(1), place(4), place(5)], [0, 0, -1, 1], 'normal far, normal near, short sight, long sight');
  assert.ok(eyes(chain[1].svg)[0].round && !eyes(chain[0].svg)[0].round, 'the lens is rounder for the near book');
  assert.ok(eyes(chain[4].svg)[0].rx > eyes(chain[0].svg)[0].rx && eyes(chain[5].svg)[0].rx < eyes(chain[0].svg)[0].rx);
  assert.deepEqual(eyes(chain[7].svg).map((e) => [e.glass, Math.round(e.fx - e.xr)]), [['conc', 0], ['conv', 0]]);
  const p6 = eyes(Q['b8vs-p6'].figure.svg)[0]; assert.equal(p6.glass, 'conc'); assert.ok(p6.fx > p6.xr + 15);
  const smear = Array.from(chain[3].svg.matchAll(/class="smear"[^>]*height="([\d.]+)"/g), (m) => +m[1]); assert.ok(Math.abs(smear[0] / smear[1] - 36 / 10) < 0.1, 'smudge as wide as the beam, in proportion');
  assert.throws(() => checkEye(Object.assign({}, p6, { fx: p6.fx - 30 }), 'negative'));
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe', () => {
  const [sun, now] = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text);
  assert.match(sun.vi, /Không bao giờ nhìn Mặt Trời, kể cả qua lỗ nhỏ/); assert.match(sun.en, /Never look at the Sun, not even through a small hole/);
  assert.match(now.vi, /mờ mắt.*loé sáng.*bị thương.*cấp cứu ngay.*rửa liên tục/); assert.match(now.en, /blur.*flashes.*injury.*at once.*rinsing/i);
  assert.match(S.apply.mission.vi, /người lớn.*không nhìn Mặt Trời/); assert.match(Q['b8vs-a3'].model.vi, /đi đo mắt trước/);
  assert.doesNotMatch(words(lesson), /SGK|đi-ốp|diop|tiêu cự|chữa khỏi được|paracetamol/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 5600);
  ['nei.nih.gov', 'who.int', 'suckhoedoisong.vn', 'nhs.uk', 'openstax', 'JAMA', '2026-12-26', 'giả sử'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(Q['b8vs-p3'].prompt.vi, /[Gg]iả sử/); assert.match(Q['b8vs-p3'].prompt.en, /[Ss]uppose/);
});

/* ===== Answers worked out again ===== */
test(ID + ': p3 proportion, a2 counts, p2 order, p5 lines', () => {
  ['vi', 'en'].forEach((l) => { const [pupil, smudge, hole] = H.numbersIn(Q['b8vs-p3'].prompt[l]); assert.ok(Math.abs(smudge * hole / pupil - Q['b8vs-p3'].answer) < 1e-9); });
  const red = Q['b8vs-a2'].figure.svg.split('class="near"').length - 1, all = red + Q['b8vs-a2'].figure.svg.split('class="ok"').length - 1;
  assert.deepEqual([red, all], [30 + 40, 200]); assert.deepEqual([Math.round(259 / 853 * 1000) / 10, Math.round(287 / 726 * 1000) / 10], [30.4, 39.5]); assert.ok(853 + 726 > 1500);
  assert.match(Q['b8vs-a2'].explain.vi, /30,4% và 39,5%/); assert.match(Q['b8vs-a2'].explain.en, /30\.4% and 39\.5%/);
  const o = Q['b8vs-p2'].items.map((i) => i.text.vi); [/dẹt.*ngọn cây/, /điện thoại.*loe hơn/, /chưa gặp nhau/, /Cơ.*phồng lên/, /đúng màng lưới/].forEach((r, i) => assert.match(o[i], r));
  const spokes = Array.from(Q['b8vs-p5'].figure.svg.matchAll(/class="spoke" data-a="([\d.]+)"[^>]*stroke="(#\w+)"/g), (m) => [+m[1], m[2]]);
  assert.equal(spokes.length, 8); assert.equal(spokes.find((s) => s[0] === 90)[1], '#0f172a'); assert.equal(spokes.find((s) => s[0] === 0)[1], '#94a3b8');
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
  assert.equal(H.svgWords(Q['b8vs-p5'].figure.svg, 'vi'), ''); assert.doesNotMatch(Q['b8vs-p5'].figure.alt.vi + Q['b8vs-p5'].prompt.vi, /loạn thị|giác mạc/);
  const r = Array.from(Q['b8vs-p1'].figure.svg.matchAll(/class="pupil"[^>]* r="(\d+)"/g), (m) => +m[1]); assert.ok(r[0] < r[1], 'small at noon');
  assert.match(S.hook.figure.alt.vi, /nhoè/); assert.doesNotMatch(S.hook.figure.alt.vi, /rõ/);
});

/* ===== Widget ===== */
const TASKS = ['b8vs-t1', 'b8vs-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the eye, the object and the glasses', () => {
  const M = plainCopy(model()), side = (v) => (v < 0 ? 'front' : v > 0 ? 'behind' : 'on');
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); g.cases.forEach((c) => assert.deepEqual(c.opts.slice().sort(), ['behind', 'front', 'on'])); });
  /* a near object or a short eyeball: the rays meet late; a round lens or a long eyeball: early */
  M.ADJUST.forEach((c) => assert.equal(c.opts[c.answer], side((c.near ? 1 : 0) - (c.round ? 1 : 0) + (c.len === 'short' ? 1 : c.len === 'long' ? -1 : 0)), c.id));
  M.GLASSES.forEach((c) => {
    assert.equal(c.opts[c.answer], side(c.off + c.move), c.id); assert.equal(side(c.off), { long: 'front', short: 'behind', normal: 'on' }[c.len]);
    assert.match(c.ask.vi, c.move > 0 ? /kính phân kì/ : /kính hội tụ/); assert.match(c.ask.en, c.move > 0 ? /diverging/i : /converging/i);
    ['vi', 'en'].forEach((l) => assert.deepEqual(H.numbersIn(c.ask[l]), c.off ? [Math.abs(c.off), Math.abs(c.move)] : [Math.abs(c.move)], c.id));
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="ray"|class="focus"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const e = eyes(w.svg())[0], d = e.fx - e.xr;
    assert.equal(c.opts[c.answer], Math.abs(d) < 1 ? 'on' : d < 0 ? 'front' : 'behind', c.id + ' drawn');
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
  H.checkSeenBefore(lesson, states(), 'b8vs-c1');
  const early = words([S.hook, S.explore, S.why, S.summary]) + words(states());
  ['đồng tử', 'lão thị', 'Quảng Châu', 'nheo mắt', 'kính bơi dưới', '15 cm', 'cứng', 'làm mắt yếu'].forEach((x) => assert.ok(!early.includes(x), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
