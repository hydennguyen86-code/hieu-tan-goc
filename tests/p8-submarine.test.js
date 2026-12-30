'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-submarine';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8sm-c1': 2, 'p8sm-c2': 0, 'p8sm-p1': 1, 'p8sm-p2': 3, 'p8sm-p3': 0, 'p8sm-p6': 1, 'p8sm-a1': 3, 'p8sm-a2': 2 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8sm-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8sm-' + k].type + '/' + Q['p8sm-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(Q['p8sm-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8sm-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l + ' ' + H.wordCount(q.prompt[l])));
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  chain.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22, 'chain vi > 22: ' + it.text.vi));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  Q['p8sm-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8sm-a3'].model.vi.length <= 280 && Q['p8sm-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-buoyancy', 'p8-density']);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8sm-r1', 'p8sm-r2', 'p8sm-r3', 'p8sm-r4', 'p8sm-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-29');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-submarine'[^\n]*'(p8sm-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, Kilo facts, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/người lớn/i, /bơi/i, /lặn/i, /thùng/i, /hộp kín/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /chai nhựa/i);
  assert.match(S.apply.mission.vi, /nắp bút/i);
  assert.match(S.apply.mission.vi, /đất nặn/i);
  assert.match(S.apply.mission.vi, /bọt khí/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.match(S.hook.scenario.vi, /Kilo/i);
  assert.match(S.hook.scenario.vi, /2 300/);
  assert.match(S.hook.scenario.vi, /3 100/);
  assert.match(S.hook.scenario.vi, /3 950/);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.explore.intro.vi, /coi như/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['p8sm-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['p8sm-p6'].prompt.vi, /giả sử/i);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|ngư lôi|tên lửa|chiến tranh|tỉ đô|thiệt mạng/i);
  assert.doesNotMatch(lesson.summary.vi, /5 200|41 200|bơm bớt nước/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['usna.edu', 'history.navy.mil', 'legacy.maritime.org', 'vnexpress.net', 'dantri.com.vn', '2026-12-27', '[trích]', '1 030 kg/m³'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['p8sm-p4'];
  const v = nums(p4.prompt.vi, /(\d[\d ]*) m³/g)[0];
  const mEmpty = nums(p4.prompt.vi, /(\d[\d ]*) kg\b/g)[0];
  const D = nums(p4.prompt.vi, /(\d[\d ]*) kg\/m³/g)[0];
  assert.deepEqual([v, mEmpty, D], [40, 36000, 1030]);
  const mWaterTotal = v * D;
  const need = mWaterTotal - mEmpty;
  assert.equal(need, p4.answer);
  assert.equal(p4.tolerance, 1);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [v * 1000 - mEmpty, mWaterTotal, mWaterTotal + mEmpty]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /5 200|41 200/);
});

test(ID + ': p6 table recomputed from SVG and uses distinct numbers from p4', () => {
  const p6 = Q['p8sm-p6'];
  const D = nums(p6.prompt.vi, /(\d[\d ]*) kg\/m³/g)[0];
  assert.equal(D, 1030);
  const txt = H.svgWords(p6.figure.svg, 'vi');
  const vols = nums(txt, /(\d[\d ]*) m³/g);
  const masses = nums(txt, /(\d[\d ]*) kg/g);
  assert.deepEqual(vols, [20, 30, 50, 60]);
  assert.deepEqual(masses, [20000, 30900, 52500, 60000]);
  const states = vols.map((v, i) => (v * D === masses[i] ? 'hover' : v * D > masses[i] ? 'rise' : 'sink'));
  assert.deepEqual(states, ['rise', 'hover', 'sink', 'rise']);
  assert.match(H.right(p6, 'vi'), /Tàu B/i);
  /* p6 numbers must not repeat p4 numbers */
  const p4Nums = new Set([40, 36000, 5200, 41200, 4000, 77200]);
  vols.concat(masses).forEach((n) => assert.ok(!p4Nums.has(n), 'p6 shares number with p4: ' + n));
});

test(ID + ': p1, p5 (order), and c2 verified against their prompts', () => {
  assert.deepEqual(nums(Q['p8sm-p1'].prompt.vi, /(\d+) m/g), [20, 100]);
  assert.match(H.right(Q['p8sm-p1'], 'vi'), /Bằng nhau/i);
  assert.match(H.right(Q['p8sm-c2'], 'vi'), /Bơm bớt/i);

  const p5 = Q['p8sm-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi, /^\d|^(Đầu tiên|Trước hết|Sau đó|Tiếp theo|Cuối cùng)/i);
  });
  assert.match(p5.items[0].text.vi, /Đóng.*van/i);
  assert.match(p5.items[1].text.vi, /khí nén/i);
  assert.match(p5.items[2].text.vi, /lỗ đáy/i);
  assert.match(p5.items[3].text.vi, /nhẹ hơn.*đi lên/i);
  assert.match(p5.items[4].text.vi, /Quạt/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures have equal balance arrows, sized diver vests, and hide answers (incl. a3)', () => {
  /* figHover: upward F_A arrow and downward P arrow have equal length */
  const hov = chain[3].svg;
  const fa = hov.match(/d="M280,(\d+) L280,(\d+) M/), pw = hov.match(/d="M340,(\d+) L340,(\d+) M/);
  assert.ok(fa && pw);
  assert.equal(Math.abs(+fa[1] - +fa[2]), Math.abs(+pw[2] - +pw[1]));
  /* figA1: inflated vest drawn visibly larger than flat vest */
  const vests = Array.from(Q['p8sm-a1'].figure.svg.matchAll(/class="vest" data-w="(\d+)" data-h="(\d+)"/g), (m) => [+m[1], +m[2]]);
  assert.equal(vests.length, 2);
  assert.ok(vests[1][0] > vests[0][0] && vests[1][1] > vests[0][1], 'inflated vest bigger than flat vest');
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8sm-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /5 200|41 200/);
  assert.match(say('p1'), /20 m/);
  assert.match(say('p1'), /100 m/);
  assert.match(say('p1'), /\?/);
  assert.match(say('a3'), /\?/);
  assert.doesNotMatch(say('a3'), /bằng nhau|không tăng|khí nén/i);
  assert.doesNotMatch(Q['p8sm-a3'].figure.svg, /#15803d|#16a34a|#dcfce7|check|cross/i);
});

test(ID + ': wrong-option feedback does not print right option; right feedback avoids "Đúng."/"Right."', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Rule 91 on every figure ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson);
  assert.ok(figs.length >= 22, 'expected at least 22 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8sm-t1', 'p8sm-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));

function states() {
  const w = H.mount(), out = [];
  const snap = () => {
    H.checkRule91Svg(w.svg(), 'widget');
    out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') });
  };
  [0, 1].forEach((g) => {
    press(w, 'mode', g);
    answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); });
  });
  return out;
}

test(ID + ': widget sequences, ballast fills, and sign labels are consistent', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  assert.notDeepEqual(answers(0), answers(1));
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  press(w, 'mode', 0);
  M.BALLAST_CASES.forEach((c, i) => {
    guess(w, i, c.answer);
    const f = Number(w.svg().match(/class="found" data-fill="([\d.]+)"/)[1]);
    if (c.answer === 0) assert.ok(f > 0.5, c.id + ' more water');
    else if (c.answer === 1) assert.equal(f, 0.5, c.id + ' same water');
    else assert.ok(f < 0.5, c.id + ' less water');
  });
  press(w, 'mode', 1);
  M.SIGN_CASES.forEach((c, i) => {
    guess(w, i, c.answer);
    const letter = w.svg().match(/class="found" data-ans="([ABC])"/)[1];
    assert.equal(letter, 'ABC'[c.answer], c.id);
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="found"/);
    });
  });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer);
      assert.ok(w.says('vi').includes(c.why.vi));
      assert.match(w.svg(), /class="found"/);
    });
  });
});

test(ID + ': tasks complete as described; a second guess on the same case does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => {
    assert.match(t.text.vi, /ngay lần đầu ở 4 câu/i);
    assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en));
  });
  [0, 1].forEach((g) => {
    press(w, 'mode', g);
    const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g]));
    guess(w, 3, a[3]);
    assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': wrong first guess locks the case; all wrong finishes nothing and never gets stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount();
    const a = answers(g);
    press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]);
    assert.match(w.says('vi'), /đã hiện kết quả/i);
    guess(w, 0, a[0]);
    assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/i);
    guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []);
    guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);

    w = H.mount();
    press(w, 'mode', g);
    a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/i);
    assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c]));
    assert.deepEqual(w.calls, [TASKS[g]]);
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
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons();
  guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons();
  assert.equal(now.length, before.length);
  now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', ''));
  guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0);
  assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'p8sm-p2');
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 7)]) + words(states())).toLowerCase();
  assert.ok(!beforeC2.includes('bơm bớt'), 'c2 adjustment leaked before c2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['5 200', '41 200', '36 000', '30 900', '52 500', 'chân vịt', 'áo phao lặn', 'hộp nhựa'].forEach((x) => assert.ok(!learn.includes(x), x));
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => {
    const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) {
      P.push(a.map((_, i) => (s + d * i) % n));
      P.push(a.map((_, i) => (i % 2 ? d : s)));
    }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length));
  };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join('')));
  assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
