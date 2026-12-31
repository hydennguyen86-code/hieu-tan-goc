'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-ship-lock';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8al-c1': 2, 'p8al-c2': 0, 'p8al-p1': 3, 'p8al-p2': 0,
  'p8al-p3': 2, 'p8al-p6': 1, 'p8al-a1': 3, 'p8al-a2': 1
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8al-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8al-' + k].type + '/' + Q['p8al-' + k].kind),
    ['mcq/explain', 'mcq/real-world', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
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
    assert.ok(H.wordCount(Q['p8al-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8al-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8al-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8al-a3'].model.vi.length <= 280 && Q['p8al-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8al-r1', 'p8al-r2', 'p8al-r3', 'p8al-r4', 'p8al-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-29');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-fluid-pressure', 'p8-buoyancy']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-ship-lock'[^\n]*'(p8al-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, facts, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không tắm/i, /không trèo lan can/i, /đứng sát mép âu/i, /nước xoáy/i, /tường buồng trơn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /hai chai nhựa/i);
  assert.match(S.apply.mission.vi, /nắp chai/i);
  assert.match(S.apply.mission.vi, /10 giây/i);
  assert.match(S.apply.mission.vi, /lau khô sàn/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  assert.match(S.hook.scenario.vi, /Nghĩa Hưng/i);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['p8al-' + k].prompt.vi, /giả sử/i));
  const allText = words(lesson);
  assert.doesNotMatch(allText, /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng/i);
  assert.doesNotMatch(allText, /âu Nghĩa Hưng không dùng bơm|Nghĩa Hưng không cần bơm/i);
  const withoutLinks = words(Object.assign({}, lesson, { steps: Object.assign({}, S, { summary: Object.assign({}, S.summary, { links: [] }) }) }));
  assert.doesNotMatch(withoutLinks, /thùng phuy|khoang dằn|chân đê|đài nước|đồng hồ nước|bể nước trên cao/i);
  assert.doesNotMatch(lesson.summary.vi, /6 phút|2 160|thời điểm B/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['tuoitre.vn', 'baoxaydung.vn', 'baochinhphu.vn', 'nrc.gov', 'pancanal.com', 'canalrivertrust.org.uk', '2026-12-27', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8al-p4'];
  const [len] = nums(a.prompt.vi, /dài (\d+) m/gi);
  const [wid] = nums(a.prompt.vi, /rộng (\d+) m/gi);
  const [rise] = nums(a.prompt.vi, /thêm (\d+,\d+) m/gi);
  const [rate] = nums(a.prompt.vi, /chảy đều (\d+) m³/gi);
  assert.deepEqual([len, wid, rise, rate], [120, 12, 1.5, 360]);
  const area = len * wid;
  const vol = area * rise;
  const ans = vol / rate;
  assert.equal(ans, a.answer);
  assert.equal(a.tolerance, 0.05);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [
    vol,
    area / rate,
    vol * rate
  ]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /(?<![\d.])(6|2160|2 160|4|777600|1440)(?![\d.])/);
});

test(ID + ': p5 (order) and p6 (water-level table) verified against their prompts', () => {
  const p5 = Q['p8al-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /sông thấp chạy vào/i);
  assert.match(p5.items[1].text.vi, /cửa thép phía sông thấp đóng/i);
  assert.match(p5.items[2].text.vi, /van nối với sông cao mở/i);
  assert.match(p5.items[3].text.vi, /dâng lên ngang bằng/i);
  assert.match(p5.items[4].text.vi, /cửa thép phía sông cao mở/i);

  const p6 = Q['p8al-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-moment="([A-D])" data-lock="([\d.]+)" data-river="([\d.]+)" data-gate="(closed|open)"/g),
    (m) => ({ name: m[1], lock: +m[2], river: +m[3], gate: m[4] }));
  assert.deepEqual(rows, [
    { name: 'A', lock: 2.1, river: 3.4, gate: 'closed' },
    { name: 'B', lock: 3.4, river: 3.4, gate: 'closed' },
    { name: 'C', lock: 3.1, river: 3.4, gate: 'closed' },
    { name: 'D', lock: 2.1, river: 3.4, gate: 'open' }
  ]);
  const valid = rows.filter((r) => r.lock === r.river && r.gate === 'closed');
  assert.equal(valid.length, 1);
  assert.equal(valid[0].name, 'B');
  assert.match(H.right(p6, 'vi'), /Thời điểm B/i);
  assert.match(H.right(Q['p8al-c1'], 'vi'), /ngang mực thì hai bên cân nhau/i);
  assert.match(H.right(Q['p8al-c2'], 'vi'), /nới dần/i);
  assert.match(H.right(Q['p8al-p1'], 'vi'), /Bằng nhau/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match equal force arrows, ship sizing, neutral table rows, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figShipFloat: upward F_A arrow and downward P arrow have equal length */
  const chain1 = S.why.blocks.find((b) => b.type === 'chain').items;
  const floatSvg = chain1[2].svg;
  const fa = floatSvg.match(/d="M310,(\d+) L310,(\d+) M/);
  const pw = floatSvg.match(/d="M356,(\d+) L356,(\d+) M/);
  assert.ok(fa && pw, 'F_A and P arrows found');
  assert.equal(Math.abs(+fa[1] - +fa[2]), Math.abs(+pw[2] - +pw[1]));
  /* figP2: 2 000 tonne ship drawn clearly wider than 200 tonne ship */
  const shipWidths = Array.from(Q['p8al-p2'].figure.svg.matchAll(/class="ship"[^>]*data-w="([\d.]+)"/g), (m) => +m[1]);
  assert.equal(shipWidths.length, 2);
  assert.ok(shipWidths[0] >= shipWidths[1] * 2, 'big ship visibly larger than small ship');
  /* figP6: all four rows share identical neutral styling */
  const p6Rows = Array.from(Q['p8al-p6'].figure.svg.matchAll(/<rect[^>]*class="trow"[^>]*\/>/g), (m) => m[0]);
  assert.equal(p6Rows.length, 4);
  p6Rows.forEach((tag) => {
    assert.match(tag, /fill="#ffffff"/);
    assert.match(tag, /stroke="#94a3b8"/);
  });
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8al-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /(?<![\d.])(6|2160|2 160|4|777600|1440)(?![\d.])/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'a1', 'a2', 'a3'].forEach((k) => assert.match(say(k), /\?/));
  assert.doesNotMatch(say('c2'), /nới dần|buộc chặt/i);
  assert.doesNotMatch(Q['p8al-a3'].figure.svg, /#16a34a|#15803d/);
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
const TASKS = ['p8al-t1', 'p8al-t2'];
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

test(ID + ': widget answers, fixed places, and drawn pace markers/badges follow physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  assert.equal(M.NEED, 4);
  const dotByAns = { 0: 370, 1: 346, 2: 322 };
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(c.opts.length, 3);
      press(w, 'pick', c.answer);
      if (!gi) {
        const m = w.svg().match(/class="pacedot" data-x="(\d+)"/);
        assert.ok(m, c.id + ' pacedot');
        assert.equal(+m[1], dotByAns[c.answer], c.id + ' pacedot x');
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
      assert.doesNotMatch(w.svg(), /class="(found|pacedot)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8al-p2');
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8al-c1');
  const idxC2 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8al-c2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC2)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /động cơ kéo mãi|không nhúc nhích|lực hai bên cân nhau/i);
  assert.doesNotMatch(beforeC2, /dây neo|trụ cố định|nới dần/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['2 160', '777 600', '360 m³', 'thời điểm b', '2 000 tấn', '200 tấn'].forEach((x) => assert.ok(!learn.includes(x), x));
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
