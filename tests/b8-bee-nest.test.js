'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-bee-nest';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8ob-c1': 2, 'b8ob-c2': 0, 'b8ob-p1': 1, 'b8ob-p2': 3, 'b8ob-p3': 0, 'b8ob-p6': 2, 'b8ob-a1': 3, 'b8ob-a2': 1 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8ob-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['b8ob-' + k].type + '/' + Q['b8ob-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  assert.ok(lesson.summary.vi.length <= 160 && lesson.summary.en.length <= 160, 'summary length <= 160');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    const hLens = S.hook.options.map((o) => o.text[l].length);
    assert.ok(hLens[S.hook.answer] <= Math.max(...hLens.filter((_, i) => i !== S.hook.answer)), l + ' hook right option not longest');
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Object.values(Q).forEach((q) => {
    assert.ok(H.wordCount(q.prompt.vi) <= 40 && H.wordCount(q.prompt.en) <= 40, q.id + ' prompt <= 40 words');
  });
  ['b8ob-c1', 'b8ob-c2'].forEach((id) => {
    assert.ok(H.wordCount(Q[id].prompt.vi) <= 35 && H.wordCount(Q[id].prompt.en) <= 35, id + ' prompt <= 35 words');
  });
  S.why.blocks.filter((b) => b.type === 'chain').forEach((b) => {
    assert.ok(b.items.length >= 2);
    b.items.forEach((it) => assert.ok(H.wordCount(it.text.vi) <= 22, it.text.vi));
  });
  Q['b8ob-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['b8ob-a3'].model.vi.length <= 280 && Q['b8ob-a3'].model.en.length <= 280, 'a3 model length ' + Q['b8ob-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['b8ob-r1', 'b8ob-r2', 'b8ob-r3', 'b8ob-r4', 'b8ob-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-homeostasis', 'b8-populations-communities']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-29');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-bee-nest'[^\n]*'(b8ob-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/đứng xa/i, /không chọc/i, /người lớn/i, /bị đốt/i, /khó thở/i, /choáng/i, /115/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /không lại gần tổ ong/i);
  assert.match(S.apply.mission.vi, /người lớn/i);
  assert.match(S.apply.mission.vi, /hai cốc nhựa/i);
  assert.match(S.apply.mission.vi, /khăn giấy/i);
  assert.match(S.apply.mission.vi, /tờ bìa quạt/i);
  assert.match(S.apply.mission.vi, /10 phút/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['b8ob-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['b8ob-c2'].prompt.vi, /giả sử/i);
  assert.match(Q['b8ob-p3'].prompt.vi, /giả sử/i);
  assert.match(Q['b8ob-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['b8ob-p6'].prompt.vi, /giả sử/i);
  const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
  (function checkEn(v) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.ok(!VN.test(v.en), 'Vietnamese char in EN: ' + v.en);
    Object.values(v).forEach(checkEn);
  })([lesson, plainCopy(model().GAMES)]);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|nội nhiệt|siêu cơ thể|ngưỡng kích thích|chữa bệnh/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'pmc.ncbi.nlm.nih.gov/articles/PMC8079341/',
    'journals.plos.org/plosone/article?id=10.1371/journal.pone.0008967',
    'frontiersin.org/journals/microbiology/articles/10.3389/fmicb.2018.00722/full',
    'doi.org/10.1051/apido:2002017',
    'dsvh.gov.vn/nghe-gac-keo-ong-3206',
    '[trích]', '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['b8ob-p4'];
  const [totalMl, perTripMl] = nums(p4.prompt.vi, /(\d+(?:,\d+)?) ml/gi);
  const [tripsPerBee] = nums(p4.prompt.vi, /(\d+) chuyến/gi);
  assert.deepEqual([totalMl, perTripMl, tripsPerBee], [200, 0.04, 50]);
  const totalTrips = Math.round(totalMl / perTripMl);
  assert.equal(totalTrips, 5000);
  const beesNeeded = totalTrips / tripsPerBee;
  assert.equal(beesNeeded, p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [
    totalTrips,
    totalMl / tripsPerBee,
    Math.round(perTripMl * tripsPerBee * totalMl)
  ]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /(?<![,.])\b100\b|(?<![,.])\b5000\b|(?<![,.])\b400\b|(?<![,.])\b4\b/i);
  assert.match(p4.wrongFeedback.vi, /\?$/);
});

test(ID + ': c1, c2, p1, p2, p3, p5 order items, p6 four-colony table, a1 and a2 verified against prompts', () => {
  const c1 = Q['b8ob-c1'];
  assert.deepEqual(nums(c1.prompt.vi, /(\d+) °C/gi), [40, 35]);
  assert.match(H.right(c1, 'vi'), /đẩy gió.*nước bốc hơi/i);

  const c2 = Q['b8ob-c2'];
  assert.match(H.right(c2, 'vi'), /rung cơ để sinh nhiệt/i);
  c2.options.filter((o) => !o.correct).forEach((o) => assert.match(o.feedback.vi, /\?$/));

  const p1 = Q['b8ob-p1'];
  assert.match(H.right(p1, 'vi'), /lệch khỏi mức hợp.*phản ứng kéo/i);
  assert.doesNotMatch(p1.figure.svg, /#fef2f2|#dcfce7|#eff6ff/i);

  const p2 = Q['b8ob-p2'];
  assert.match(H.right(p2, 'vi'), /ong chúa lo đẻ trứng.*không chỉ huy/i);

  const p3 = Q['b8ob-p3'];
  assert.match(H.right(p3, 'vi'), /lên xuống mạnh hơn/i);

  ['c1', 'c2', 'p1', 'p2', 'p3', 'p6', 'a1', 'a2'].forEach((k) => {
    ['vi', 'en'].forEach((l) => {
      const sents = Q['b8ob-' + k].explain[l].split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
      assert.ok(sents.length <= 3, k + ' ' + l + ' explain sentences: ' + sents.length);
    });
  });

  const p5 = Q['b8ob-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => {
    assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }');
    assert.doesNotMatch(it.text.vi, /^(đầu tiên|tiếp theo|sau đó|cuối cùng|\d)/i);
    assert.doesNotMatch(it.text.en, /^(first|next|then|finally|\d)/i);
  });
  assert.match(p5.items[0].text.vi, /nắng trưa.*nóng dần/i);
  assert.match(p5.items[1].text.vi, /vài ong thợ bắt đầu.*quạt cánh/i);
  assert.match(p5.items[2].text.vi, /nhiều ong thợ khác.*quạt cánh/i);
  assert.match(p5.items[3].text.vi, /lấy nước rải lên bánh tổ.*bay hơi/i);
  assert.match(p5.items[4].text.vi, /dịu về mức hợp.*giảm dần/i);

  const p6 = Q['b8ob-p6'];
  const hives = [
    { id: 'A', noon: 38, dawn: 34 },
    { id: 'B', noon: 35, dawn: 33.5 },
    { id: 'C', noon: 35.5, dawn: 29 },
    { id: 'D', noon: 39, dawn: 27 }
  ];
  const goodHives = hives.filter((h) => h.noon >= 33 && h.noon <= 36 && h.dawn >= 33 && h.dawn <= 36);
  assert.deepEqual(goodHives.map((h) => h.id), ['B']);
  assert.match(H.right(p6, 'vi'), /đàn b,/i);
  assert.doesNotMatch(p6.figure.svg, /#fee2e2|#fef2f2|#dcfce7/i);
  /* p6 numbers must not collide with p4 numbers */
  const p4Nums = new Set(H.numbersIn(Q['b8ob-p4'].prompt.vi).concat([Q['b8ob-p4'].answer], Q['b8ob-p4'].commonErrors.map((e) => e.value)));
  const p6Nums = H.numbersIn(p6.prompt.vi + ' ' + H.svgWords(p6.figure.svg, 'vi'));
  p6Nums.forEach((n) => assert.ok(!p4Nums.has(n), 'p6 number ' + n + ' collides with p4'));

  const a1 = Q['b8ob-a1'];
  assert.match(a1.prompt.vi, /phơi nắng/i);
  assert.match(H.right(a1, 'vi'), /che bóng mát.*khay nước có đá cuội/i);

  const a2 = Q['b8ob-a2'];
  assert.match(a2.prompt.vi, /gác kèo/i);
  assert.match(H.right(a2, 'vi'), /còn ong non.*đủ con giữ tổ/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match data, proportional thermometers, and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  const smoothSvg = S.why.blocks.filter((b) => b.type === 'chain')[1].items[2].svg;
  const t1 = +smoothSvg.match(/class="step-t1"[^>]*data-level="([\d.]+)"/)[1];
  const t2 = +smoothSvg.match(/class="step-t2"[^>]*data-level="([\d.]+)"/)[1];
  const t3 = +smoothSvg.match(/class="step-t3"[^>]*data-level="([\d.]+)"/)[1];
  assert.ok(t1 < t2 && t2 < t3, 'thermometer levels rise across fanning steps');

  const c1Svg = Q['b8ob-c1'].figure.svg;
  const hotLvl = +c1Svg.match(/class="c1-hot"[^>]*data-level="([\d.]+)"/)[1];
  const nestLvl = +c1Svg.match(/class="c1-nest"[^>]*data-level="([\d.]+)"/)[1];
  assert.ok(hotLvl > nestLvl, 'lone box 40 C drawn hotter than bee nest 35 C');

  const p4Svg = Q['b8ob-p4'].figure.svg;
  assert.equal((p4Svg.match(/class="p4-tile"/g) || []).length, 3);
  const say = (k) => H.svgWords(Q['b8ob-' + k].figure.svg, 'vi');
  assert.match(say('p4'), /200 ml/i);
  assert.match(say('p4'), /0,04 ml/i);
  assert.match(say('p4'), /50 chuyến/i);
  assert.doesNotMatch(say('p4'), /(?<![,.])\b100\b|(?<![,.])\b5000\b|(?<![,.])\b400\b|(?<![,.])\b4\b/i);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.ok(say(k).includes('?'), k));
  assert.match(say('a3'), /^\?.*không chỉ huy, sao ổn\?/i);
  assert.doesNotMatch(Q['b8ob-a3'].figure.svg, /#dcfce7|#fee2e2/i);
});

test(ID + ': wrong-option feedback does not print the right option; right feedback avoids "Đúng."/"Right."', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/i);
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
const TASKS = ['b8ob-t1', 'b8ob-t2'];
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

test(ID + ': widget answers match rhythm-proof sequences and required game setup', () => {
  const M = plainCopy(model());
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  M.GAMES[0].cases.forEach((c) => assert.match(c.ask.vi, /giả sử/i, c.id + ' supposed model'));
  M.GAMES[1].cases.forEach((c) => assert.doesNotMatch(c.ask.vi, /giả sử/i, c.id + ' observation'));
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
  H.checkSeenBefore(lesson, states(), 'b8ob-p2');
  const beforeC1 = (words([S.hook, S.explore, S.why.blocks.slice(0, 3)]) + words(states())).toLowerCase();
  ['khay nhộng', '40 °c', '35 °c'].forEach((x) => assert.ok(!beforeC1.includes(x), 'leaked before c1: ' + x));
  const beforeC2 = (words([S.hook, S.explore, S.why.blocks.slice(0, 7)]) + words(states())).toLowerCase();
  ['ô kính', 'đêm lạnh, bác nuôi ong'].forEach((x) => assert.ok(!beforeC2.includes(x), 'leaked before c2: ' + x));
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['200 ml', '0,04 ml', '50 chuyến', '100 con', 'đàn b,', 'đá cuội'].forEach((x) => assert.ok(!learn.includes(x), x));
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
