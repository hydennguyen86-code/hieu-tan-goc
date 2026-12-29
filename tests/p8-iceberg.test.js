'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-iceberg';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8ib-c1': 2, 'p8ib-c2': 0, 'p8ib-p2': 1, 'p8ib-p3': 3, 'p8ib-p6': 2, 'p8ib-a1': 1, 'p8ib-a2': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8ib-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a3'].map((k) => Q['p8ib-' + k].type + '/' + Q['p8ib-' + k].kind),
    ['numeric/compute', 'mcq/find-error', 'mcq/what-if', 'numeric/real-world', 'order/explain', 'mcq/real-world', 'mcq/connect', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 1]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  chain.forEach((it) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(it.text[l]) <= 22, l + ' chain ' + H.wordCount(it.text[l]) + ': ' + it.text[l])));
  ['p8ib-c1', 'p8ib-c2'].forEach((id) => ['vi', 'en'].forEach((l) => assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l + ' ' + H.wordCount(Q[id].prompt[l]))));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['p8ib-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['p8ib-a3'].model.vi.length <= 280, 'a3 model length ' + Q['p8ib-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 1);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'warning').length >= 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8ib-r1', 'p8ib-r2', 'p8ib-r3', 'p8ib-r4', 'p8ib-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-buoyancy', 'p8-density', 'p8-thermal-expansion']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-iceberg'[^\n]*'(p8ib-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/đồ điện/, /lau khô/, /trượt/].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /hai cốc/);
  assert.match(S.apply.mission.vi, /rây|hòn đá/);
  assert.match(S.apply.mission.vi, /lau khô|trượt/);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['p8ib-p1'].prompt.vi, /Giả sử/);
  assert.match(Q['p8ib-p4'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|Phù kế|Hydrometer|p8-hydrometer|b8-climate-change/);
  assert.doesNotMatch(lesson.summary.vi, /460|160|200|1 025|2,6|1,1/);
  assert.ok(H.wordCount(lesson.summary.vi) <= 15 && H.wordCount(lesson.summary.en) <= 15, 'short summary');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['nsidc.org', 'sealevel.nasa.gov', '2026-12-27', '[trích]', 'giả sử', '1 000 kg/m³', '920 kg/m³', '1 025 kg/m³'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p1 and p4 numeric answers and common errors recomputed from prompts', () => {
  const a = Q['p8ib-p1'];
  const vIce = nums(a.prompt.vi, /(\d+) cm³/g)[0];
  const dIce = nums(a.prompt.vi, /(\d+,\d+) g\/cm³/g)[0];
  const dWat = nums(a.prompt.vi, /\((\d+) g\/cm³\)/g)[0];
  assert.deepEqual([vIce, dIce, dWat], [500, 0.92, 1]);
  const vSub = Math.round((vIce * dIce) / dWat);
  assert.equal(vSub, a.answer);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [vIce, vIce - vSub, Math.round(vSub / 10)]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /460|40|0,92/);

  const b = Q['p8ib-p4'];
  const area = nums(b.prompt.vi, /(\d+) cm²/g)[0];
  const vol = nums(b.prompt.vi, /(\d+) cm³/g)[0];
  assert.deepEqual([area, vol], [200, 160]);
  const hCm = vol / area, hMm = Math.round(hCm * 10);
  assert.equal(hMm, b.answer);
  assert.deepEqual(b.commonErrors.map((e) => e.value), [hCm, hMm * 10, +(area / vol).toFixed(2)]);
  assert.doesNotMatch(b.wrongFeedback.vi + ' ' + b.hint.vi, /0,8|\b8\b|80|V\s*\/\s*S/);
});

test(ID + ': p5 (order), p6 (readings), and a1 (seawater density) verified against prompts', () => {
  const p5 = Q['p8ib-p5'];
  assert.equal(p5.items.length, 4);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /Đặt hòn đá/);
  assert.match(p5.items[1].text.vi, /Đánh dấu vạch/);
  assert.match(p5.items[2].text.vi, /Đặt khối băng/);
  assert.match(p5.items[3].text.vi, /Đo khoảng cách/);

  const p6Nums = nums(Q['p8ib-p6'].prompt.vi, /(\d+) mm/g);
  assert.deepEqual(p6Nums, [50, 57, 57]);
  assert.equal(p6Nums[1] - p6Nums[0], 7);
  assert.equal(p6Nums[2] - p6Nums[1], 0);
  assert.match(H.right(Q['p8ib-p6'], 'vi'), /lúc thả đá, không phải lúc tan/);

  const a1Nums = nums(Q['p8ib-a1'].prompt.vi, /(\d[\d ]*) kg\/m³/g);
  assert.deepEqual(a1Nums, [1025, 1000]);
  assert.ok(a1Nums[0] > a1Nums[1]);
  assert.match(H.right(Q['p8ib-a1'], 'vi'), /Dâng thêm một chút xíu/);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match counts, equal balance arrows, pebble drop, and hide answers', () => {
  /* figArchimedes: upward F_A arrow and downward P arrow have equal length */
  const bal = chain[1].svg;
  const fa = bal.match(/d="M296,(\d+) L296,(\d+) M/), pw = bal.match(/d="M350,(\d+) L350,(\d+) M/);
  assert.ok(fa && pw);
  assert.equal(Math.abs(+fa[1] - +fa[2]), Math.abs(+pw[2] - +pw[1]));
  /* figC1: 1 big cube above cup A (x < 200) and 4 small cubes above cup B (x > 200) */
  const c1Xs = Array.from(Q['p8ib-c1'].figure.svg.matchAll(/<rect x="([\d.]+)"[^>]*class="c1cube"/g), (m) => +m[1]);
  assert.equal(c1Xs.length, 5);
  assert.equal(c1Xs.filter((x) => x < 200).length, 1);
  assert.equal(c1Xs.filter((x) => x > 200).length, 4);
  /* figC2: 1 cube in cup A (x < 200) and 3 cubes in cup B (x > 200) */
  const cubeXs = Array.from(Q['p8ib-c2'].figure.svg.matchAll(/<rect x="([\d.]+)"[^>]*class="cube"/g), (m) => +m[1]);
  assert.equal(cubeXs.length, 4);
  assert.equal(cubeXs.filter((x) => x < 200).length, 1);
  assert.equal(cubeXs.filter((x) => x > 200).length, 3);
  /* figP3: pebble moves from inside ice (y < 140) to bottom of cup (y > 160) */
  const pebYs = Array.from(Q['p8ib-p3'].figure.svg.matchAll(/cy="([\d.]+)"[^>]*class="pebble"/g), (m) => +m[1]);
  assert.equal(pebYs.length, 2);
  assert.ok(pebYs[0] < 140 && pebYs[1] > 160);
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8ib-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('c1'), /bằng nhau|cao hơn/);
  assert.doesNotMatch(say('p1'), /460|40/);
  assert.doesNotMatch(say('p4'), /\b8\b|0,8|80/);
  assert.equal(say('p2'), '?');
  assert.match(say('p3'), /\?/);
  assert.match(say('a1'), /\?/);
  assert.doesNotMatch(say('a1'), /dâng|hạ|2,6/);
  assert.equal(say('a3'), '');
});

test(ID + ': wrong-option feedback does not print the right option; right feedback avoids "Đúng."/"Right."', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Rule 91 on every figure ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson);
  assert.ok(figs.length >= 24, 'expected at least 24 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8ib-t1', 'p8ib-t2'];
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

test(ID + ': widget answers, fixed places, and drawn states match physics and fair-test rules', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [1, 1, 0, 0, 2, 2]);
  assert.deepEqual(answers(1), [0, 1, 1, 2, 2, 0]);
  assert.notDeepEqual(answers(0), answers(1));
  M.GAMES.forEach((g, gi) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(new Set(c.keys).size, 3);
      press(w, 'pick', c.answer);
      if (!gi) {
        assert.match(w.svg(), new RegExp('class="found" data-dir="' + c.dir + '"'), c.id);
      } else {
        assert.match(w.svg(), /class="best"/, c.id);
        assert.match(w.svg(), /class="found"/, c.id);
      }
    });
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
      assert.doesNotMatch(w.svg(), /class="(found|best)"/);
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
    assert.match(t.text.vi, /ngay lần đầu ở 4 câu/);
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
    assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]);
    assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/);
    guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []);
    guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);

    w = H.mount();
    press(w, 'mode', g);
    a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/);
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
  H.checkSeenBefore(lesson, states(), 'p8ib-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['460', '500', '200', '160', '57 mm', '50 mm', '1 025', '2,6 %', 'hòn sỏi', 'bắc cực', 'phù kế'].forEach((x) => assert.ok(!learn.includes(x), x));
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
