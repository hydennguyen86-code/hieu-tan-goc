'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-sand-roast';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8sr-c1': 1, 'p8sr-c2': 2, 'p8sr-p1': 0, 'p8sr-p2': 3,
  'p8sr-p3': 1, 'p8sr-p6': 2, 'p8sr-a1': 0, 'p8sr-a2': 3
};
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8sr-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => Q['p8sr-' + k].type + '/' + Q['p8sr-' + k].kind),
    ['mcq/explain', 'mcq/explain', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'mcq/real-world', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => {
    assert.ok(b.items.length >= 2);
    b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22, it.text.vi));
  });
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
    assert.ok(H.wordCount(Q['p8sr-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8sr-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8sr-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8sr-a3'].model.vi.length <= 280 && Q['p8sr-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8sr-r1', 'p8sr-r2', 'p8sr-r3', 'p8sr-r4', 'p8sr-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.match(v.verified, /^2026-12-(29|30)$/);
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-heat-transfer', 'p8-thermal-energy']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-sand-roast'[^\n]*'(p8sr-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, facts, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/nước sôi/i, /người lớn/i, /đứng xa/i, /không chạm nồi/i].forEach((re) => assert.match(warn, re));
  assert.doesNotMatch(warn, /sơ cứu|xả nước|chườm đá/i);
  assert.match(S.apply.mission.vi, /người lớn/i);
  assert.match(S.apply.mission.vi, /muỗng/i);
  assert.match(S.apply.mission.vi, /tô gạo khô/i);
  assert.match(S.apply.mission.vi, /đũa/i);
  assert.match(S.apply.mission.vi, /3 phút/i);
  assert.doesNotMatch(S.apply.mission.vi, /bếp lửa|đun nóng/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['p8sr-' + k].prompt.vi, /giả sử/i));
  const allText = words(lesson);
  assert.doesNotMatch(allText, /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|ở câu trên|nhiệt dung riêng|hệ số truyền nhiệt|tầng sôi|bổ dưỡng|sức khoẻ|bắp nổ|cát dẫn nhiệt tốt(?!( hơn cả sắt))/i);
  assert.match(allText, /Bắc Gianh/i);
  assert.match(allText, /Quảng Trị/i);
  assert.match(allText, /15 : 1/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['vnexpress.net', 'link.springer.com', '10.1111/jfpp.16891', '10.35219/foodtechnology', '2026-12-27', '[trích]', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8sr-p4'];
  const perKg = nums(a.prompt.vi, /toả (\d+) J/gi)[0];
  const mass = nums(a.prompt.vi, /có (\d+) kg cát/gi)[0];
  const t0 = nums(a.prompt.vi, /ở (\d+) °C/gi)[0];
  const energy = nums(a.prompt.vi, /truyền cho bắp ([\d ]+) J/gi)[0];
  assert.deepEqual([perKg, mass, t0, energy], [800, 6, 220, 96000]);
  const drop = energy / (perKg * mass);
  const tLeft = t0 - drop;
  assert.equal(tLeft, a.answer);
  assert.equal(a.tolerance, 0);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [drop, t0 + drop, t0 - energy / perKg]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /(?<![\d.])(200|20|240|100|4800|4 800)(?![\d.])/);
});

test(ID + ': p5 (order) and p6 (batch table) verified against prompts and separated from p4', () => {
  const p5 = Q['p8sr-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /rửa sạch cát.*phơi.*khô/i);
  assert.match(p5.items[1].text.vi, /rang riêng cát.*nóng đều/i);
  assert.match(p5.items[2].text.vi, /đổ hạt bắp.*đảo.*liên tục/i);
  assert.match(p5.items[3].text.vi, /nhấc nồi.*đổ.*ra sàng/i);
  assert.match(p5.items[4].text.vi, /lắc sàng.*cát.*lọt/i);

  const p6 = Q['p8sr-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-batch="([A-D])" data-sand="(dry|wet)" data-ratio="(\w+)" data-stir="(still|stir)"/g),
    (m) => ({ name: m[1], sand: m[2], ratio: m[3], stir: m[4] }));
  assert.deepEqual(rows.map((r) => [r.name, r.sand, r.ratio, r.stir]), [
    ['A', 'dry', '12', 'still'],
    ['B', 'wet', '12', 'stir'],
    ['C', 'dry', '12', 'stir'],
    ['D', 'dry', 'equal', 'stir']
  ]);
  const best = rows.filter((r) => r.sand === 'dry' && r.ratio === '12' && r.stir === 'stir');
  assert.equal(best.length, 1);
  assert.equal(best[0].name, 'C');
  assert.match(H.right(p6, 'vi'), /Mẻ C/i);

  /* p6 numbers must not collide with p4 numbers */
  const p4Nums = new Set([1, 800, 6, 220, 96000, 200, 20, 240, 100]);
  H.numbersIn(H.svgWords(p6.figure.svg, 'vi') + ' ' + p6.prompt.vi).forEach((n) => {
    assert.ok(!p4Nums.has(n), 'p6 number overlaps p4: ' + n);
  });
});

/* ===== Pictures geometry, relative sizes & no leaks ===== */
function checkRelativeSizes(svg, where) {
  const grains = Array.from(svg.matchAll(/<circle[^>]*r="([\d.]+)"[^>]*data-grain="1"/g), (m) => +m[1]);
  const kernels = Array.from(svg.matchAll(/class="kernel" data-r="([\d.]+)"/g), (m) => +m[1]);
  const pebbles = Array.from(svg.matchAll(/class="pebble" data-r="([\d.]+)"/g), (m) => +m[1]);
  if (grains.length && kernels.length) {
    assert.ok(Math.min(...kernels) > Math.max(...grains) * 2, where + ': kernels must be much larger than sand grains');
  }
  if (pebbles.length && kernels.length) {
    assert.ok(Math.min(...pebbles) > Math.max(...kernels) * 2, where + ': egg-sized pebbles must be much larger than kernels');
  }
}

test(ID + ': pictures have valid proportions, neutral table & a3, and hide answers', () => {
  assert.match(H.svgWords(S.hook.figure.svg, 'vi'), /\?/);
  H.allSvgs(lesson).forEach(([where, svg]) => checkRelativeSizes(svg, where));
  /* figC2: pot B has noticeably more sand than pot A */
  const c2Sand = Array.from(Q['p8sr-c2'].figure.svg.matchAll(/class="pot-scene" data-sand="([\d.]+)"/g), (m) => +m[1]);
  assert.equal(c2Sand.length, 2);
  assert.ok(c2Sand[1] > c2Sand[0] * 2);
  /* figP6: all four rows share identical neutral styling */
  const p6Rows = Array.from(Q['p8sr-p6'].figure.svg.matchAll(/<rect[^>]*class="trow"[^>]*\/>/g), (m) => m[0]);
  assert.equal(p6Rows.length, 4);
  p6Rows.forEach((tag) => {
    assert.match(tag, /fill="#ffffff"/);
    assert.match(tag, /stroke="#94a3b8"/);
  });
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8sr-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /(?<![\d.])(200|20|240|100|4800|4 800)(?![\d.])/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].forEach((k) => assert.match(say(k), /\?/));
  /* figA3 must be neutral: no green, blue or purple answer cues */
  assert.doesNotMatch(Q['p8sr-a3'].figure.svg, /#16a34a|#15803d|#1d4ed8|#2563eb|#7c3aed/);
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
  assert.ok(figs.length >= 23, 'expected at least 23 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8sr-t1', 'p8sr-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));

function states() {
  const w = H.mount(), out = [];
  const snap = () => {
    const svg = w.svg();
    H.checkRule91Svg(svg, 'widget');
    checkRelativeSizes(svg, 'widget');
    out.push({ vi: w.says('vi') + ' · ' + H.svgWords(svg, 'vi'), en: w.says('en') + ' · ' + H.svgWords(svg, 'en') });
  };
  [0, 1].forEach((g) => {
    press(w, 'mode', g);
    answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); });
  });
  return out;
}

test(ID + ': widget answers, proportions and drawn markers follow heat-transfer physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  assert.equal(M.NEED, 4);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(c.opts.length, 3);
      checkRelativeSizes(w.svg(), c.id + ' before');
      press(w, 'pick', c.answer);
      checkRelativeSizes(w.svg(), c.id + ' after');
      if (!gi) {
        assert.match(w.svg(), new RegExp('class="badge" data-ans="' + c.answer + '"'), c.id + ' badge');
      } else {
        assert.match(w.svg(), new RegExp('>' + 'ABC'[c.answer] + '</text>'), c.id + ' clue letter');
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
      assert.doesNotMatch(w.svg(), /class="(found|badge)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8sr-p2');
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8sr-c1');
  const idxC2 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8sr-c2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC2)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /hạt ở mẻ b chạm cát nóng khắp vỏ/i);
  assert.doesNotMatch(beforeC2, /cùng nhường nhiệt, nồi b nhiều cát/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['200 °c', '240 °c', '96 000', '800 j', '6 kg', '220 °c'].forEach((x) => assert.ok(!learn.includes(x), x));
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
