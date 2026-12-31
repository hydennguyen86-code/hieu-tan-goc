'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-steelyard';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8st-c1': 1, 'p8st-c2': 0, 'p8st-p1': 2, 'p8st-p2': 3,
  'p8st-p3': 0, 'p8st-p6': 1, 'p8st-a1': 2, 'p8st-a2': 3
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8st-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8st-' + k].type + '/' + Q['p8st-' + k].kind),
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
    assert.ok(H.wordCount(Q['p8st-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8st-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8st-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8st-a3'].model.vi.length <= 280 && Q['p8st-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8st-r1', 'p8st-r2', 'p8st-r3', 'p8st-r4', 'p8st-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.match(v.verified, /^2026-12-(29|30)$/);
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-lever', 'p8-density']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-steelyard'[^\n]*'(p8st-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không đứng dưới hàng/i, /không đu lên cán/i, /dập chân/i, /người lớn khiêng/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /25–30 cm/i);
  assert.match(S.apply.mission.vi, /5 cm/i);
  assert.match(S.apply.mission.vi, /đất nặn/i);
  assert.match(S.apply.mission.vi, /kẹp giấy/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.ok(lesson.summary.vi.length <= 160 && H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p6', 'a1', 'a2'].forEach((k) => assert.match(Q['p8st-' + k].prompt.vi, /giả sử/i));
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|giết mổ|gian lận|chính xác hơn cân điện tử/i);
  const withoutLinks = words(Object.assign({}, lesson, { steps: Object.assign({}, S, { summary: Object.assign({}, S.summary, { links: [] }) }) }));
  assert.doesNotMatch(withoutLinks, /cờ lê|cờ-lê|bập bênh|xe cút kít|vó bè|cối giã gạo nước|thanh chắn cổng bãi xe/i);
  assert.doesNotMatch(lesson.summary.vi, /24 kg|66 kg|58 kg|cây B/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['baovinhlong.com.vn', 'vovgiaothong.vn', 'baotangtpcantho.cantho.gov.vn', 'jacobchiu.com', 'bowers.org', '2026-12-27', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8st-p4'];
  const [dHook] = nums(a.prompt.vi, /móc hàng cách dây xách (\d+) cm/gi);
  const [mWt] = nums(a.prompt.vi, /quả cân (\d+) kg/gi);
  const [dWt] = nums(a.prompt.vi, /đặt cách dây xách (\d+) cm/gi);
  assert.deepEqual([dHook, mWt, dWt], [5, 2, 60]);
  const prod = mWt * dWt;
  const ans = prod / dHook;
  assert.equal(ans, a.answer);
  assert.equal(a.tolerance, 0);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [
    prod,
    dWt / dHook,
    ans + mWt
  ]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /(?<![\d.])(24|120|12|26)(?![\d.])/);
});

test(ID + ': p5 (order) and p6 (steelyard table) verified against their prompts', () => {
  const p5 = Q['p8st-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /treo bao hàng vào móc/i);
  assert.match(p5.items[1].text.vi, /nhấc dây xách/i);
  assert.match(p5.items[2].text.vi, /đẩy quả cân trượt/i);
  assert.match(p5.items[3].text.vi, /nằm ngang hẳn và đứng yên/i);
  assert.match(p5.items[4].text.vi, /đọc vạch khắc/i);

  const p6 = Q['p8st-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-scale="([A-D])" data-hook="(\d+)" data-w="(\d+)" data-max="(\d+)"/g),
    (m) => ({ name: m[1], hook: +m[2], w: +m[3], max: +m[4] }));
  assert.deepEqual(rows, [
    { name: 'A', hook: 6, w: 2, max: 120 },
    { name: 'B', hook: 4, w: 3, max: 88 },
    { name: 'C', hook: 10, w: 5, max: 100 },
    { name: 'D', hook: 8, w: 6, max: 72 }
  ]);
  const [pig] = nums(p6.prompt.vi, /con lợn (\d+) kg/gi);
  assert.equal(pig, 58);
  const valid = rows.filter((r) => (r.w * r.max) / r.hook >= pig);
  assert.equal(valid.length, 1);
  assert.equal(valid[0].name, 'B');
  assert.equal((valid[0].w * valid[0].max) / valid[0].hook, 66);
  assert.match(H.right(p6, 'vi'), /Cây B/i);
  assert.match(H.right(Q['p8st-c1'], 'vi'), /xa dây xách hơn/i);
  assert.match(H.right(Q['p8st-c2'], 'vi'), /đẩy quả cân ra xa/i);
  assert.match(H.right(Q['p8st-p1'], 'vi'), /gấp đôi/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match steelyard scale, neutral table rows, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figP4: exact scale 4 px/cm from loop O (x = 100): hook at 80 (5 cm), weight at 340 (60 cm) */
  const p4Svg = Q['p8st-p4'].figure.svg;
  const loopX = +p4Svg.match(/class="loop" data-x="([\d.]+)"/)[1];
  const hookX = +p4Svg.match(/class="hook" data-x="([\d.]+)"/)[1];
  const wtX = +p4Svg.match(/class="wt" data-x="([\d.]+)"/)[1];
  assert.equal((wtX - loopX) / (loopX - hookX), 60 / 5);
  /* figP6: all four rows share identical neutral styling */
  const p6Rows = Array.from(Q['p8st-p6'].figure.svg.matchAll(/<rect[^>]*class="trow"[^>]*\/>/g), (m) => m[0]);
  assert.equal(p6Rows.length, 4);
  p6Rows.forEach((tag) => {
    assert.match(tag, /fill="#ffffff"/);
    assert.match(tag, /stroke="#94a3b8"/);
  });
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8st-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /(?<![\d.])(24|120|12|26)(?![\d.])/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'a1', 'a2', 'a3'].forEach((k) => assert.match(say(k), /\?/));
  assert.doesNotMatch(say('c2'), /đẩy ra xa/i);
  assert.doesNotMatch(say('a2'), /chai nước|1 lít|vạch 0/i);
  assert.doesNotMatch(Q['p8st-a3'].figure.svg, /#16a34a|#15803d/);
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
const TASKS = ['p8st-t1', 'p8st-t2'];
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

test(ID + ': widget answers, fixed places, and drawn position markers/badges follow physics', () => {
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
        const m = w.svg().match(/class="posdot" data-x="(\d+)"/);
        assert.ok(m, c.id + ' posdot');
        assert.equal(+m[1], dotByAns[c.answer], c.id + ' posdot x');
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
      assert.doesNotMatch(w.svg(), /class="(found|posdot)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8st-p2');
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8st-c1');
  const idxC2 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8st-c2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC2)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /bao khoai 20 kg|quả cân 2 kg/i);
  assert.doesNotMatch(beforeC2, /đẩy quả cân ra xa/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['24 kg', '60 cm', '58 kg', '66 kg', 'chai nước 1 lít', 'quả nhẹ hơn thì vạch', 'dây gần móc hơn để cân vật nặng'].forEach((x) => assert.ok(!learn.includes(x), x));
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
