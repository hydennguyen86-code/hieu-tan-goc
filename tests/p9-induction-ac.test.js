'use strict';
/* p9-induction-ac v2: induction, alternating current, its four effects. Shared checks: tests/lesson-rules.js. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const ID = 'p9-induction-ac';
const WIDGET = ID + '/magnet-coil';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks[0].items;
const TASKS = ['p9ia-t1', 'p9ia-t2'];
const model = () => load({ lessons: [ID] }).KL.widgets[WIDGET].model;
const near = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, (msg || '') + ' ' + a + ' / ' + b);

/* ===== Kept from the first version ===== */
test('schema valid, version 2, at least 9 closed questions and 5 cards', () => {
  const { KL } = load({ lessons: [ID] });
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 2);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.ok(S.review.cards.length >= 5);
});

test('model: sign of the induced current and 2 changes of direction in each cycle', () => {
  const m = model();
  assert.equal(m.inducedSign(25), 1);
  assert.equal(m.inducedSign(-25), -1);
  assert.equal(m.inducedSign(0), 0);
  assert.equal(m.reversalsPerSec(50), 100);
});

test('p3: count the sign changes of a 50 Hz sine during 1 second', () => {
  ['vi', 'en'].forEach((l) => {
    const f = H.numbersIn(Q['p9ia-p3'].prompt[l]).find((n) => n !== 1);
    let flips = 0, last = Math.sign(Math.cos(0));
    for (let i = 1; i <= f * 40; i++) { const s = Math.sign(Math.cos(2 * Math.PI * f * (i + 0.5) / (f * 40))); if (s !== last) flips++; last = s; }
    assert.equal(flips, Q['p9ia-p3'].answer);
    assert.ok(!H.numbersIn(Q['p9ia-p3'].wrongFeedback[l]).includes(100), 'the hint keeps the answer');
  });
});

/* ===== Pictures ===== */
test('chain 1: the lines drawn through the loop are the lines counted in the label', () => {
  const svg = chain[0].svg;
  const all = Array.from(svg.matchAll(/class="(in|out)" d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"/g), (m) => ({ kind: m[1], p: m.slice(2).map(Number) }));
  assert.equal(all.length, 18);
  const counted = [[66, 262], [186, 156]].map(([cy, ring]) => all.filter((l) => l.p[1] === cy).filter((l) => {
    const [x, y, x2, y2] = l.p, at = y + (y2 - y) * (ring - x) / (x2 - x), through = Math.abs(at - cy) < 40;
    assert.equal(through, l.kind === 'in'); if (through) assert.ok(x2 >= ring, 'the line reaches the loop');
    return through;
  }).length);
  assert.ok(counted[1] > counted[0]);
  assert.deepEqual(H.numbersIn(H.svgWords(svg, 'vi')), counted);
  assert.deepEqual(H.numbersIn(chain[0].alt.vi), counted);
});

test('chain 4: one full cycle from crest to crest, both circles where the curve crosses the axis', () => {
  const svg = chain[3].svg, w = Array.from(svg.match(/<path d="([^"]+)"[^>]*class="wave"/)[1].matchAll(/([\d.]+),([\d.]+)/g), (m) => [+m[1], +m[2]]);
  const rings = Array.from(svg.matchAll(/class="flip" cx="([\d.]+)" cy="104"/g), (m) => +m[1]), cross = [];
  for (let i = 1; i < w.length; i++) if ((w[i - 1][1] - 104) * (w[i][1] - 104) <= 0 && w[i][1] !== 104) cross.push((w[i][0] + w[i - 1][0]) / 2);
  assert.equal(cross.length, 2); cross.forEach((x, i) => near(x, rings[i], 5));
  assert.equal(w[0][1], w[w.length - 1][1]); assert.equal(Math.min(...w.map((p) => p[1])), w[0][1]);
});

test('needles in the chain: moving in and coming near swing right, going away left, stopped 0; hook shows no needle', () => {
  const tilt = (svg) => Array.from(svg.matchAll(/class="needle" d="M([\d.]+),[\d.]+ L([\d.]+),/g), (m) => Math.sign(m[2] - m[1]));
  assert.deepEqual(tilt(chain[1].svg), [1, 0]);
  assert.deepEqual(tilt(chain[2].svg), [1, -1]);
  assert.deepEqual(tilt(S.hook.figure.svg), []);
});

test('p2 picture: the two LEDs point opposite ways', () => {
  const led = Array.from(Q['p9ia-p2'].figure.svg.matchAll(/class="led" points="([^"]+)"/g), (m) => m[1].split(' ').map((s) => +s.split(',')[1]));
  assert.equal(led.length, 2); assert.equal(Math.sign(led[0][2] - led[0][0]), -Math.sign(led[1][2] - led[1][0]));
});

/* ===== Widget: physics ===== */
test('the needle follows the change of the field lines, and is back at 0 when everything is at rest', () => {
  const m = model();
  m.GAMES.forEach((g) => g.cases.forEach((c) => {
    assert.ok(Math.abs(m.needle(c, 1)) < 1, c.id + ' ends at 0');
    assert.ok(Math.abs(m.needle(c, 0)) < 1, c.id + ' starts at 0');
    for (let p = 0.05; p < 1; p += 0.05) {
      const d = m.lines(c, p + 0.001) - m.lines(c, p - 0.001);
      if (Math.abs(d) > 1e-4) assert.equal(Math.sign(m.needle(c, p)), c.open ? 0 : m.inducedSign(d), c.id + ' ' + p);
    }
    const w = m.swings(c), R = w.right > 1e-6, L = w.left > 1e-6;
    if (g.id === 'side') assert.equal(c.right, R ? (L ? 'both' : 'right') : L ? 'left' : 'none', c.id);
    else assert.equal(c.right, R && L ? 'both' : R || L ? 'once' : 'none', c.id);
  }));
  const push = m.GAMES[1].cases[0];
  assert.ok(m.gap(push, 0) > 0 && m.gap(push, 1) < 0, 'the pole really goes into the coil');
  assert.equal(m.GAMES[1].cases.filter((c) => c.open).length, 1);
});

/* ===== Widget: play ===== */
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => find(w, role, v).dispatch('click');
const pos = (g, i) => { const c = model().GAMES[g].cases[i]; return c.order.indexOf(c.right); };
const RIGHT = [0, 1].map((g) => [0, 1, 2, 3, 4].map((i) => pos(g, i)));
const play = (w, i, k) => { press(w, 'case', i); if (find(w, 'case', i).getAttribute('data-mark') !== 'lock') press(w, 'pick', k); };

test('opens with nothing done and no result; watching before a guess shows nothing', () => {
  const w = H.mount();
  assert.deepEqual(w.calls, []);
  [0, 1].forEach((g) => { press(w, 'game', g); [0, 1, 2, 3, 4].forEach((i) => { press(w, 'case', i); w.role('replay').dispatch('click'); assert.match(w.says('vi'), /đoán trước/); assert.doesNotMatch(w.svg(), /ghost/); }); });
  assert.deepEqual(w.calls, []);
});

test('the tasks can be done as their texts say: 4 right first guesses in each game', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, g) => {
    assert.ok(t.text.vi.includes(w.model.GAMES[g].name.vi) && t.text.en.includes(w.model.GAMES[g].name.en));
    assert.deepEqual([H.numbersIn(t.text.vi), H.numbersIn(t.text.en)], [[w.model.NEED], [w.model.NEED]]);
    press(w, 'game', g);
    play(w, 0, RIGHT[g][0]); play(w, 0, RIGHT[g][0]); play(w, 1, RIGHT[g][1]); play(w, 3, RIGHT[g][3]);
    assert.equal(w.calls.includes(t.id), false, 'the same experiment does not count twice');
    play(w, 2, RIGHT[g][2]); assert.ok(w.calls.includes(t.id));
  });
  assert.deepEqual([...new Set(w.calls)], TASKS);
});

test('a miss locks the experiment until a new one is right; a second guess does not count', () => {
  const w = H.mount();
  play(w, 0, (RIGHT[0][0] + 1) % 3); assert.match(w.says('vi'), /Chưa đúng/); assert.match(w.svg(), /ghost/);
  press(w, 'pick', RIGHT[0][0]); press(w, 'case', 0); assert.match(w.says('vi'), /để sau/);
  play(w, 1, RIGHT[0][1]); assert.match(w.says('vi'), /mở lại/);
  play(w, 2, RIGHT[0][2]); play(w, 3, RIGHT[0][3]); assert.deepEqual(w.calls, [], '3 right so far');
  play(w, 0, RIGHT[0][0]); assert.deepEqual(w.calls, ['p9ia-t1']);
});

test('all wrong: nothing done, never stuck', () => {
  [0, 1].forEach((g) => {
    const w = H.mount(); press(w, 'game', g);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) play(w, i, (RIGHT[g][i] + 1) % 3);
    assert.deepEqual(w.calls, []);
    /* the last one missed can be guessed again without leaving it */
    press(w, 'pick', RIGHT[g][4]);
    for (let i = 0; i < 4; i++) play(w, i, RIGHT[g][i]);
    assert.ok(w.calls.includes(TASKS[g]));
  });
});

test('one fixed place, one fixed answer or every button once in order finishes nothing', () => {
  [0, 1].forEach((g) => {
    for (let k = 0; k < 3; k++) {
      const w = H.mount(); press(w, 'game', g);
      for (let n = 0; n < 25; n++) play(w, n % 5, k);
      assert.deepEqual(w.calls, [], 'always place ' + k);
      const x = H.mount(), G = x.model.GAMES[g], key = Object.keys(G.opts)[k]; press(x, 'game', g);
      for (let n = 0; n < 25; n++) play(x, n % 5, G.cases[n % 5].order.indexOf(key));
      assert.deepEqual(x.calls, [], 'always ' + key);
    }
  });
  const w = H.mount(); w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
  const y = H.mount();
  [0, 1].forEach((g) => { press(y, 'game', g); [0, 1, 2, 3, 4].forEach((i) => [0, 1, 2].forEach((k) => play(y, i, k))); });
  assert.deepEqual(y.calls, [], 'case by case, each option in order');
});

test('buttons are made once; the lock is what stops a second try (negative case)', () => {
  const w = H.mount(), before = w.buttons();
  play(w, 0, 0); press(w, 'game', 1); play(w, 3, 1);
  assert.deepEqual(w.buttons().map((b, i) => b === before[i]), before.map(() => true));
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));
  [0, 1, 2, 3].forEach((i) => [0, 1, 2].forEach((k) => play(x, i, k)));
  assert.ok(x.calls.includes('p9ia-t1'));
  const css = fs.readFileSync(path.join(load({}).ROOT, 'lessons', ID, 'widgets.js'), 'utf8').match(/addStyle\([^;]*?'(\.p9ia[^']+)'\)/)[1];
  assert.match(css, /min-height:46px/); assert.doesNotMatch(css, /[;{]color|background/);
});

function states() {
  const out = [];
  [0, 1].forEach((g) => [0, 1, 2, 3, 4].forEach((i) => {
    const w = H.mount(), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'game', g); press(w, 'case', i); snap(); press(w, 'pick', RIGHT[g][i]); snap();
  }));
  return out;
}

test('rule 91: every figure and every widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 14);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Words ===== */
test('right options stay in place, lengths balanced, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p9ia-c1': 0, 'p9ia-p1': 0, 'p9ia-p2': 0, 'p9ia-p4': 0, 'p9ia-p5': 0, 'p9ia-p6': 0, 'p9ia-a1': 0, 'p9ia-a2': 0, 'p9ia-a3': 0 });
  H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'p9ia-c1');
  ['vi', 'en'].forEach((l) => {
    const before = [lesson.summary[l], S.hook.scenario[l], S.hook.prompt[l], S.hook.figure.alt[l]].join(' ');
    assert.doesNotMatch(before, /vạch 0|đứng yên thì|stays at 0|points to 0/);
    assert.doesNotMatch(S.hook.reveal[l], /^(Đúng|Right|Correct)/);
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 150, b.text.vi.length + ' ' + b.text.vi));
});

test('feedback of a wrong option never states the right option', () => {
  Object.values(Q).forEach((q) => (q.options || []).filter((o) => !o.correct).forEach((o) => ['vi', 'en'].forEach((l) => {
    assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
  })));
});

test('safety: warning about sockets, generators, transformers, power banks; the mission only looks', () => {
  const w = S.why.blocks.find((b) => b.kind === 'warning').text;
  assert.match(w.vi, /ổ điện.*máy phát điện.*máy biến áp.*sạc dự phòng/); assert.match(w.en, /socket.*generator.*transformer.*power bank/);
  assert.match(S.apply.mission.vi, /chỉ nhìn.*không tháo.*không chạm vào ổ điện/); assert.match(S.apply.mission.en, /Only look.*do not open/);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
});

test('MRI and defibrillators are never given as AC devices', () => {
  const txt = JSON.stringify([S.practice, S.apply, S.review, S.summary]);
  assert.doesNotMatch(txt, /MRI/);
  assert.match(S.review.cards[5].back.vi, /xung điện ngắn/);
});

test('both languages everywhere, plain words, no book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      if (/videos/.test(at)) return;
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at);
      assert.doesNotMatch(o.vi, /\b(HS|GV|SGK|AC|DC)\b|Bài \d|×|->|Tuyệt vời|Chuẩn xác|Rất đúng/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});

test('widget: no simple rhythm of places (same, fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  const m = model(), games = [0, 1].map((g) => [m.GAMES[g].id, RIGHT[g], 3, m.NEED]);
  games.forEach(([name, a, n, need]) => { assert.ok(a.every((v) => v >= 0 && v < n) && most(a, n) < need, name + ' ' + a.join('')); });
  assert.ok(most([2, 0, 1, 0, 2], 3) >= 4, 'negative: the old places can be beaten');
});
