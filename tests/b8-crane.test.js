'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-crane';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8sx-c1': 2, 'b8sx-c2': 0, 'b8sx-p1': 1, 'b8sx-p2': 3, 'b8sx-p3': 0, 'b8sx-p6': 2, 'b8sx-a1': 3, 'b8sx-a2': 1 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.').replace('−', '-')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8sx-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['b8sx-' + k].type + '/' + Q['b8sx-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  ['b8sx-c1', 'b8sx-c2'].forEach((id) => ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(Q[id].prompt[l]) <= 35, id + ' ' + l + ' ' + H.wordCount(Q[id].prompt[l]));
  }));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    const hLens = S.hook.options.map((o) => o.text[l].length);
    assert.ok(hLens[S.hook.answer] <= Math.max(...hLens.filter((_, i) => i !== S.hook.answer)), l + ' hook right option not longest');
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['b8sx-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['b8sx-a3'].model.vi.length <= 280, 'a3 model length ' + Q['b8sx-a3'].model.vi.length);
  assert.match(Q['b8sx-a3'].model.vi, /^Em ơi/);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['b8sx-r1', 'b8sx-r2', 'b8sx-r3', 'b8sx-r4', 'b8sx-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-ecosystem', 'b8-ecological-factors', 'b8-populations-communities']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-crane'[^\n]*'(b8sx-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không tự đốt cỏ/i, /không lội xuống đồng/i, /không lại gần hay cho sếu ăn/i, /người lớn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /hai chậu/);
  assert.match(S.apply.mission.vi, /1–2 tuần/);
  assert.match(S.apply.mission.vi, /lăng quăng/);
  assert.match(S.apply.mission.vi, /người lớn/);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.ok(H.wordCount(lesson.summary.vi) <= 18 && H.wordCount(lesson.summary.en) <= 18, 'short summary');
  assert.equal(S.why.blocks.filter((b) => b.type === 'chain')[1].items.length, 3, 'chain 2 has 3 items without p2 leak');
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['b8sx-p4'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|100 ha|220 ha|1 000 ha|mực nước biển/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'seudongthap.vn/images/docfile/de-an-bao-ton-04-11-lgv.pdf',
    'gfmc.online/wp-content/uploads/Tram-Chim-Water-and-Fire-Management-Strategy.pdf',
    'vietnamplus.vn/hoi-sinh-he-sinh-thai-dat-ngap-nuoc-ben-vung-o-vuon-quoc-gia-tram-chim-post1102639.vnp',
    'baodongthap.vn/kien-tri-voi-hanh-trinh-dua-dan-seu-tro-ve-a248561.html',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['b8sx-p4'];
  const [above, below, rate] = nums(p4.prompt.vi, /(\d+(?:,\d+)?) cm/g);
  assert.deepEqual([above, below, rate], [40, 35, 1.25]);
  assert.equal((above + below) / rate, p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [
    above / rate,
    below / rate,
    (above - below) / rate,
    above + below
  ]);
  p4.commonErrors.forEach((e) => {
    assert.match(e.feedback.vi, /\?$/);
    assert.doesNotMatch(e.feedback.vi, /\b60\b/);
  });
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b60\b|\b75\b/);
  assert.match(p4.wrongFeedback.vi, /\?$/);
  assert.match(p4.hint.vi, /\?$/);
});

test(ID + ': c2, p2, p3, p5 order items, p6 water-level table, and a2 plan verified against prompts', () => {
  const c2 = Q['b8sx-c2'];
  assert.match(c2.prompt.vi, /cỏ khô dày sát lối tham quan/);
  assert.match(H.right(c2, 'vi'), /dọn hoặc đốt có kiểm soát góc ấy/);

  const p2 = Q['b8sx-p2'];
  assert.match(p2.prompt.vi, /Campuchia – Việt Nam.*2013/);
  assert.match(H.right(p2, 'vi'), /một nguyên nhân/);
  assert.match(p2.explain.vi, /một nguyên nhân chính, không phải duy nhất/);

  const p3 = Q['b8sx-p3'];
  assert.match(p3.prompt.vi, /mọc từ hạt.*củ cũ đã chết/);
  assert.match(H.right(p3, 'vi'), /nhiều mùa khô/);

  const p5 = Q['b8sx-p5'];
  assert.equal(p5.items.length, 4);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /hạ nước từ từ/);
  assert.match(p5.items[1].text.vi, /đốt có kiểm soát/);
  assert.match(p5.items[2].text.vi, /Trồng thêm cỏ năng/);
  assert.match(p5.items[3].text.vi, /thả đàn sếu/);

  const p6 = Q['b8sx-p6'];
  const levels = nums(p6.prompt.vi, /([+−-]\d+) cm/g);
  assert.deepEqual(levels, [92, 25, -36, -5]);
  const fits = levels.map((v) => v <= -30 && v >= -40);
  assert.deepEqual(fits, [false, false, true, false]);
  assert.match(H.right(p6, 'vi'), /^Khu C/);
  p6.options.filter((o) => !o.correct).forEach((o) => assert.match(o.feedback.vi, /\?$/));

  const a2 = Q['b8sx-a2'];
  assert.deepEqual(nums(a2.prompt.vi, /(\d+) con/g), [100, 50]);
  assert.match(H.right(a2, 'vi'), /Phục hồi nhịp nước, đồng cỏ năng/);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match data and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  /* Chain 1 item 5: 3 bars for 550, 103, 13 */
  const barSvg = S.why.blocks.filter((b) => b.type === 'chain')[0].items[4].svg;
  assert.equal((barSvg.match(/class="bar-c"/g) || []).length, 3);
  /* figP4: gauge ticks at +40, 0, -35 drawn to scale without printing 60 or 75 */
  const p4Svg = Q['b8sx-p4'].figure.svg;
  const ticks = Array.from(p4Svg.matchAll(/d="M\d+,(\d+) H\d+"[^>]*class="tick" data-cm="(-?\d+)"/g), (m) => [+m[2], +m[1]]);
  assert.deepEqual(ticks, [[40, 58], [0, 122], [-35, 178]]);
  assert.equal((ticks[1][1] - ticks[0][1]) / (ticks[2][1] - ticks[1][1]), 40 / 35);
  const say = (k) => H.svgWords(Q['b8sx-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b60\b|\b75\b/);
  ['c1', 'c2', 'p1', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.ok(say(k).includes('?'), k));
  assert.equal(say('a3'), '');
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
  assert.ok(figs.length >= 24, 'expected at least 24 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['b8sx-t1', 'b8sx-t2'];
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

test(ID + ': widget answers match rhythm-proof sequences and obey wetland feeding & cause-effect rules', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  M.FEED.forEach((c) => {
    const expected = c.prevCm > 0 ? 2 : c.nowCm >= 80 ? 1 : 0;
    assert.equal(c.answer, expected, c.id + ' feed answer matches rule');
  });
  M.EFFECT.forEach((c) => {
    assert.equal(c.rows.length, 3, c.id + ' three rows');
    assert.equal(new Set(c.rows.map((r) => r[1])).size, 3, c.id + ' unique VI rows');
    assert.equal(new Set(c.rows.map((r) => r[2])).size, 3, c.id + ' unique EN rows');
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
      assert.doesNotMatch(w.svg(), /fill="#dc2626"|fill="#15803d"/, 'no red/green answer colour before guess');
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
  H.checkSeenBefore(lesson, states(), 'b8sx-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['60 ngày', '1,25 cm', 'lối tham quan', '−36 cm', '+92 cm', '18 cm', '1,2 m', '100 con', 'campuchia'].forEach((x) => assert.ok(!learn.includes(x), x));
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
