'use strict';
/* p9-lenses v2: every ray and image is measured again from the drawn lines with 1/f = 1/d + 1/d'. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const H = require('./lesson-rules')('p9-lenses');

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const model = load({ lessons: ['p9-lenses'] }).KL.widgets['p9-lenses/drag-object'].model;
function near(a, b, eps, msg) { assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b); }

/* ===== Checks kept from the first version ===== */
test('schema valid, version 2, enough questions and cards', () => {
  const { KL } = load({ lessons: ['p9-lenses'] });
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons['p9-lenses'])), []);
  assert.equal(lesson.version, 2);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.ok(S.review.cards.length >= 5);
  assert.ok(S.why.blocks.some((b) => b.kind === 'warning' && /Mặt Trời/.test(b.text.vi) && /bỏng/.test(b.text.vi) && /cháy/.test(b.text.vi) && /burn/.test(b.text.en) && /fire/.test(b.text.en)));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

test('model: converging, diverging, G and Silbermann', () => {
  const m = model;
  const kind = (d, t) => { const r = m.imageOf(d, 10, t); return [r.kind, r.orientation, r.size].join(); };
  assert.equal(kind(25, 'converging'), 'real,inverted,smaller');
  assert.equal(kind(20, 'converging'), 'real,inverted,equal');
  assert.equal(kind(15, 'converging'), 'real,inverted,larger');
  assert.equal(kind(6, 'converging'), 'virtual,upright,larger');
  assert.equal(m.imageOf(10, 10, 'converging').kind, 'infinity');
  [2, 9, 10, 18, 300].forEach((d) => assert.equal(kind(d, 'diverging'), 'virtual,upright,smaller'));
  near(m.imageOf(12, 10, 'converging').dPrime, 60, 1e-9);
  assert.equal(m.magnifierG(5), 5);
  assert.equal(m.silbermannF(24, 24), 12);
});

/* ===== Drawn lines ===== */
/** Lines of one class: [x1, y1, x2, y2]. */
function lines(svg, cls) {
  return Array.from(svg.matchAll(/<line\b[^>]*\/>/g), (m) => m[0]).filter((t) => H.attr(t, 'class') === cls).map((t) => ['x1', 'y1', 'x2', 'y2'].map((k) => H.num(t, k)));
}
function one(svg, cls) { const l = lines(svg, cls); assert.equal(l.length, 1, cls + ': ' + l.length); return l[0]; }
function at(l, x) { return l[1] + (l[3] - l[1]) * (x - l[0]) / (l[2] - l[0]); }
/** How far a point is from the (long) line through l. */
function off(l, x, y) { return Math.abs((l[2] - l[0]) * (y - l[1]) - (l[3] - l[1]) * (x - l[0])) / Math.hypot(l[2] - l[0], l[3] - l[1]); }
/** Checks a whole ray diagram. n = class names of the parallel ray after the lens, the ray through O, their back lines. */
function diagram(svg, f, n, clipped, where) {
  const ox = one(svg, 'lens')[0], ay = one(svg, 'axis')[1], ob = one(svg, 'object'), d = ox - ob[0], h = ob[1] - ob[3];
  assert.equal(ob[1], ay); assert.ok(d > 0 && h > 0);
  const in1 = one(svg, n.in), o1 = one(svg, n.out), r2 = one(svg, n.centre);
  assert.deepEqual(in1, [ob[0], ob[3], ox, ob[3]], where + ': parallel ray from the tip');
  near(off(o1, ox + f, ay), 0, 0.1, where + ': the parallel ray goes through F\' (or comes from F)'); assert.equal(o1[0], ox); near(o1[1], ob[3], 0.02);
  near(off(r2, ox, ay), 0, 0.1, where + ': straight through O'); near(r2[0], ob[0], 0.02); near(r2[1], ob[3], 0.02);
  lines(svg, n.back1).forEach((l) => near(off(o1, l[2], l[3]), 0, 0.15, where + ': traced back in line'));
  lines(svg, n.back2).forEach((l) => near(off(r2, l[2], l[3]), 0, 0.15, where + ': traced back in line'));
  const im = lines(svg, 'image');
  if (Math.abs(d - f) < 0.01) { assert.equal(im.length, 0); near((o1[3] - o1[1]) / (o1[2] - o1[0]), (r2[3] - r2[1]) / (r2[2] - r2[0]), 0.002, 'parallel'); return null; }
  const p = d * f / (d - f), x = ox + p, y = ay + h * p / d;
  if (!im.length) { assert.ok(clipped && (x < 14 || x > 386 || y < 8 || y > 212), where + ': image left out only when it is outside the frame'); return null; }
  near(im[0][0], x, 0.05, where + ': image place'); near(im[0][3], y, 0.05, where + ': image height');
  near(off(o1, im[0][2], im[0][3]), 0, 0.15, where + ': tip on ray 1'); near(off(r2, im[0][2], im[0][3]), 0, 0.15, where + ': tip on ray 2');
  const dash = /<line class="image"[^>]*stroke-dasharray/.test(svg);
  assert.equal(dash, p < 0, where + ': dashed only for a virtual image');
  if (p > 0) { near(o1[2], x, 0.05); near(r2[2], x, 0.05); } else assert.ok(o1[2] > ox && r2[2] > ox);
  return { d: d, h: h, p: p, scale: p / d };
}
const LES = { in: 'in1', out: 'out1', centre: 'ray2', back1: 'back1', back2: 'back2' }, WID = { in: 'in', out: 'ray1', centre: 'ray2', back1: 'back1', back2: 'back2' };
const chain = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items);

test('lesson ray diagrams: real, equal, virtual and diverging images are where the rays meet', () => {
  const real = diagram(chain[1][0].svg, 60, LES, false, 'd > f'), same = diagram(chain[1][1].svg, 60, LES, false, 'd = 2f'), virt = diagram(chain[1][2].svg, 100, LES, false, 'd < f'), div = diagram(chain[1][3].svg, -100, LES, false, 'diverging');
  assert.ok(real.d > 60 && real.scale > 0);
  near(same.d, 120, 1e-9); near(same.scale, 1, 1e-9);
  assert.ok(virt.d < 100 && virt.scale < -1); assert.ok(div.scale < 0 && div.scale > -1);
  const screen = chain[1][0].svg.match(/class="screen" x="([\d.]+)"/); near(Number(screen[1]) + 3, one(chain[1][0].svg, 'image')[0], 0.01, 'screen at the image');
});

test('lesson figures: beams, special rays, fan and prisms', () => {
  const t = chain[0][0].svg, outs = lines(t, 'out');
  assert.equal(outs.length, 6);
  outs.slice(0, 3).forEach((l) => near(off(l, 160, 84), 0, 0.05, 'gathers at F\''));
  outs.slice(3).forEach((l) => near(off(l, 292 - 80, 84), 0, 0.05, 'spreads from F'));
  const r = chain[0][2].svg; near(off(one(r, 'out1'), 260, 110), 0, 0.05); near(off(one(r, 'ray2'), 170, 110), 0, 0.05);
  const fan = lines(chain[0][3].svg, 'fan'), p = 130 * 70 / 60;
  assert.equal(fan.length, 12);
  fan.forEach((l, i) => { if (i % 2) { near(l[2], 170 + p, 0.02); near(l[3], 104 + 40 * p / 130, 0.02); } else assert.deepEqual([l[0], l[1]], [40, 64]); });
  const pr = lines(chain[0][1].svg, 'out');   // bends towards the red bases, both to one point of the axis
  assert.equal(pr.length, 2); assert.ok(pr[0][3] > pr[0][1] && pr[1][3] < pr[1][1]);
  const cross = (l) => l[0] + (130 - l[1]) * (l[2] - l[0]) / (l[3] - l[1]); near(cross(pr[0]), cross(pr[1]), 0.1);
  /* Snell at both faces of a prism with a 2 x 19.65 degree tip */
  const a = Math.atan(30 / 84), dev = Math.asin(1.5 * Math.sin(2 * a - Math.asin(Math.sin(a) / 1.5))) - a;
  near((pr[0][3] - pr[0][1]) / (pr[0][2] - pr[0][0]), Math.tan(dev), 0.001);
});

test('question figures: Hai\'s one mistake, the ray to scale, the thickness to scale, nothing given away', () => {
  const p1 = Q['p9ln-p1'].figure.svg, i2 = one(p1, 'in2'), o2 = one(p1, 'out2'), o1 = one(p1, 'out1');
  near(off(o1, 250, 100), 0, 0.01, 'ray 1 is right'); assert.deepEqual([i2[2], i2[3]], [190, 100]);
  assert.ok(Math.abs(Math.atan((i2[3] - i2[1]) / (i2[2] - i2[0])) - Math.atan((o2[3] - o2[1]) / (o2[2] - o2[0]))) * 180 / Math.PI > 15, 'the bend of ray 2 can be seen');
  assert.deepEqual([o1[2], o1[3]], [o2[2], o2[3]]);
  const p4 = Q['p9ln-p4'].figure.svg, a = one(p4, 'in1'), b = one(p4, 'out1'); near(100 - a[1], 60, 0.01); near(100 - b[3], 20, 0.01); near(b[2] - b[0], 160, 0.01); near(at(b, 130 + 12 * 20), 100, 0.01);
  const g = Q['p9ln-p6'].figure.svg.match(/class="glass" d="M150,56 H210 Q234,128 210,200 H150 Q246,128 150,56 Z"/); assert.ok(g);
  near(210 - 150, 5 * 12, 0); near((210 + 234) / 2 - (150 + 246) / 2, 2 * 12, 0);
  const p5 = lines(Q['p9ln-p5'].figure.svg, 'out'); assert.ok(p5[0][3] < p5[0][1] && p5[1][3] > p5[1][1]); assert.doesNotMatch(Q['p9ln-p5'].figure.svg, /<polygon/);
});

/* ===== Answers ===== */
test('answers worked out again from the numbers of the prompts', () => {
  const n = (id, l) => H.numbersIn(Q[id].prompt[l]);
  ['vi', 'en'].forEach((l) => {
    assert.deepEqual(n('p9ln-p2', l), [50]); assert.equal(25 / (50 / 10), Q['p9ln-p2'].answer);
    const p4 = n('p9ln-p4', l); assert.deepEqual(p4, [3, 8, 1]); near(p4[0] * p4[1] / (p4[0] - p4[2]), Q['p9ln-p4'].answer, 1e-9);
    const p6 = n('p9ln-p6', l); assert.deepEqual(p6, [5, 2]); assert.ok(p6[0] > p6[1]); assert.match(H.right(Q['p9ln-p6'], l), /^(Phân kì|Diverging)/);
    const a1 = n('p9ln-a1', l).sort((x, y) => x - y); assert.deepEqual(a1, [3, 5, 10]); assert.ok(25 / 3 > 5 && 25 / 10 < 5); assert.match(H.right(Q['p9ln-a1'], l), /3x/);
    assert.deepEqual(n('p9ln-a2', l), [8]); near(model.imageOf(20000, 8, 'converging').dPrime, 8, 0.01); assert.deepEqual(H.numbersIn(H.right(Q['p9ln-a2'], l)), [8]);
  });
  near(25 / 3, 8.3, 0.05); assert.match(Q['p9ln-a1'].explain.vi, /8,3 cm.*2,5 cm/); assert.match(Q['p9ln-a1'].explain.en, /8\.3 cm.*2\.5 cm/);
  Q['p9ln-p2'].commonErrors.concat(Q['p9ln-p4'].commonErrors).forEach((e) => assert.ok(![5, 12].includes(e.value)));
});

/* ===== Widget ===== */
const RAY_OK = [2, 1, 1, 0, 0, 2], IMG_OK = [0, 2, 2, 1, 1, 0];
function btn(w, role, v) { return w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0]; }
function press(w, role, v) { const b = btn(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function open(kind) { const w = H.mount(); press(w, 'mode', kind); return w; }
function guess(w, kind, i, pick) { press(w, kind + '-case', i); press(w, kind + '-pick', pick); }
const SETS = [['rays', RAY_OK, 'p9ln-t1'], ['images', IMG_OK, 'p9ln-t2']];

test('widget: the pinned answers follow from the lens laws, places and meanings are spread', () => {
  assert.deepEqual(Array.from(model.RAYS, (c) => c.answer), RAY_OK); assert.deepEqual(Array.from(model.IMAGES, (c) => c.answer), IMG_OK);
  model.RAYS.forEach((c) => {
    const want = c.at === 0 ? 0.4 : (c.type === 'converging' ? 1 : -1) * c.at / 60; near(c.paths[c.answer], want, 1e-9, c.id);
    assert.ok(c.paths[0] < c.paths[1] && c.paths[1] < c.paths[2], 'A, B, C from top to bottom');
  });
  model.IMAGES.forEach((c) => { const p = c.d * (c.type === 'converging' ? 10 : -10) / (c.d - (c.type === 'converging' ? 10 : -10)); assert.equal(c.order[c.answer], p > 0 ? 'R' : p / c.d < -1 ? 'L' : 'S', c.id); });
  [RAY_OK, IMG_OK].forEach((a) => [0, 1, 2].forEach((p) => assert.equal(a.filter((x) => x === p).length, 2)));
  ['R', 'L', 'S'].forEach((k) => assert.equal(model.IMAGES.filter((c) => c.order[c.answer] === k).length, 2));
});

test('widget: opens with nothing done and nothing shown', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  assert.doesNotMatch(w.svg(), /class="out right"|class="back"/);
  press(w, 'mode', 'images'); model.IMAGES.forEach((c, i) => { press(w, 'images-case', i); assert.doesNotMatch(w.svg(), /class="(image|ray1|ray2)"/); });
  press(w, 'mode', 'free'); assert.match(w.says('vi'), /mở ra khi/); assert.equal(w.shown(w.role('free-d')), false); assert.deepEqual(w.calls, []);
});

SETS.forEach(([kind, OK, task]) => {
  test('widget ' + kind + ': right path, second guess, lock, never stuck, no blind path', () => {
    let w = open(kind);
    guess(w, kind, 0, OK[0]); assert.match(w.says('vi'), /Đúng\./); press(w, kind + '-pick', OK[0]); guess(w, kind, 0, OK[0]); guess(w, kind, 1, OK[1]); guess(w, kind, 3, OK[3]);
    assert.deepEqual(w.calls, [], 'the same picture counts once'); guess(w, kind, 2, OK[2]); assert.deepEqual(w.calls, [task]);
    /* a miss waits for a new right picture; the second guess does not count */
    w = open(kind); guess(w, kind, 0, (OK[0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng/); press(w, kind + '-pick', OK[0]); assert.match(w.says('vi'), /để sau/);
    guess(w, kind, 0, OK[0]); assert.equal(btn(w, kind + '-case', 0).getAttribute('data-mark'), 'lock');
    guess(w, kind, 1, OK[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, kind, 2, OK[2]); guess(w, kind, 3, OK[3]); assert.deepEqual(w.calls, []); guess(w, kind, 0, OK[0]); assert.deepEqual(w.calls, [task]);
    /* all wrong: nothing done, everything open again */
    w = open(kind); OK.forEach((a, i) => guess(w, kind, i, (a + 1) % 3)); assert.deepEqual(w.calls, []); assert.match(w.says('vi'), /đoán lại các hình/);
    [5, 0, 1, 2].forEach((i) => guess(w, kind, i, OK[i])); assert.deepEqual(w.calls, [task]);
    /* the same button everywhere, several rounds; every button once in order */
    [0, 1, 2].forEach((p) => { const x = open(kind); for (let k = 0; k < 24; k++) guess(x, kind, k % 6, p); assert.deepEqual(x.calls, [], 'always ' + p); });
    w = open(kind); for (let i = 0; i < 6; i++) [0, 1, 2].forEach((p) => guess(w, kind, i, p)); assert.deepEqual(w.calls, [], 'every button in order');
  });
});

test('widget: every picture obeys the lens laws at every distance, buttons are made once', () => {
  const w = open('images'), before = w.buttons();
  model.IMAGES.forEach((c, i) => { guess(w, 'images', i, IMG_OK[i]); const r = diagram(w.svg(), c.type === 'converging' ? 60 : -60, WID, false, c.id); near(r.d, c.d * 6, 1e-6); near(r.h, 30, 1e-6); });
  press(w, 'mode', 'free'); const s = w.role('free-d'); assert.ok(w.shown(s));
  let hidden = 0;
  model.FREE.forEach((d, i) => { s.value = String(i); s.dispatch('input'); if (!diagram(w.svg(), 60, WID, true, 'free ' + d)) { hidden++; assert.match(w.says('vi'), /ngoài khung|song song/); } });
  assert.ok(hidden >= 2); assert.deepEqual(w.buttons(), before);
  press(w, 'mode', 'rays');
  model.RAYS.forEach((c, i) => {
    guess(w, 'rays', i, RAY_OK[i]); const l = one(w.svg(), 'out right');
    near(off(l, c.at === 0 ? 200 : c.type === 'converging' ? 260 : 140, 110), 0, 0.05, c.id); if (c.at === 0) near((l[3] - l[1]) / (l[2] - l[0]), at(one(w.svg(), 'in'), 201) - at(one(w.svg(), 'in'), 200), 1e-6);
  });
});

test('negative: a clamped image, as in version 1, is caught', () => {
  const w = open('images'); guess(w, 'images', 3, IMG_OK[3]);
  const bad = w.svg().replace(/(<line class="image"[^>]*y2=")([\d.]+)/, (_, a, b) => a + (Number(b) - 12));
  assert.throws(() => diagram(bad, 60, WID, false, 'bad'), /image height/);
});

function states() {
  const out = [];
  SETS.forEach(([kind, OK]) => OK.forEach((a, i) => [a, (a + 1) % 3].forEach((p) => {
    const w = open(kind), snap = () => out.push({ svg: w.svg(), vi: w.says('vi'), en: w.says('en') });
    press(w, kind + '-case', i); snap(); press(w, kind + '-pick', p); snap();
  })));
  const w = open('images'); [0, 1, 2, 3].forEach((i) => guess(w, 'images', i, IMG_OK[i])); press(w, 'mode', 'free');
  model.FREE.forEach((d, i) => { const s = w.role('free-d'); s.value = String(i); s.dispatch('input'); out.push({ svg: w.svg(), vi: w.says('vi'), en: w.says('en') }); });
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  /* the shared rule knows cm and m as the same in both languages, not mm: "5 mm" is measured as "5 cm" (same width) */
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1].replace(/(\d) mm</g, '$1 cm<'), f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('wording: limits, right places, balance, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p9ln-c1': 0, 'p9ln-p1': 0, 'p9ln-p3': 0, 'p9ln-p5': 0, 'p9ln-p6': 0, 'p9ln-a1': 0, 'p9ln-a2': 0, 'p9ln-a3': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'p9ln-c1');
  S.why.blocks.forEach((b) => { if (b.kind || b.type === 'text') assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi); });
  ['vi', 'en'].forEach((l) => {
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    assert.doesNotMatch([S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l], S.explore.intro[l], lesson.summary[l]].join(' '), /nhỏ xíu|tiny|d [<>]/i);
  });
  assert.equal(S.hook.answer, 0);
});

test('feedback for a wrong option never states the answer', () => {
  Object.values(Q).forEach((q) => (q.options || []).forEach((o) => {
    if (o.correct) return;
    ['vi', 'en'].forEach((l) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id));
    assert.doesNotMatch(o.feedback.vi, /đáp án|mới đúng|phải là/i, q.id);
  }));
  ['p9ln-p2', 'p9ln-p4'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(!H.numbersIn([Q[id].wrongFeedback].concat(Q[id].commonErrors.map((e) => e.feedback)).map((t) => t[l]).join(' ')).includes(Q[id].answer), id)));
});

test('both languages: no lesson codes, right decimal marks, no × or ÷', () => {
  (function walk(o, p) {
    if (!o || typeof o !== 'object' || /videos/.test(p)) return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), p);
      assert.doesNotMatch(o.vi, /\d\.\d|×|÷|SGK|\(?Bài \d|\bem\b/, p); assert.doesNotMatch(o.en, /\d,\d|Lesson \d|×|÷|[ăđơư]/i, p);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const games = [['rays', Array.from(model.RAYS, (c) => c.answer), 3, model.NEED], ['images', Array.from(model.IMAGES, (c) => c.answer), 3, model.NEED]];
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([1, 0, 2, 2, 1, 0], 3) >= 4, 'negative: the old places can be beaten');
});
