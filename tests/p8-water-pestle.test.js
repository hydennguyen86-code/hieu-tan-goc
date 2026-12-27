'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-water-pestle';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {
  'p8wp-c1': 1, 'p8wp-c2': 0, 'p8wp-p1': 2, 'p8wp-p2': 3,
  'p8wp-p3': 1, 'p8wp-p6': 2, 'p8wp-a1': 0, 'p8wp-a2': 3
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8wp-' + k));
  assert.deepEqual(['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8wp-' + k].type + '/' + Q['p8wp-' + k].kind),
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
    assert.ok(H.wordCount(Q['p8wp-c1'].prompt[l]) <= 35 && H.wordCount(Q['p8wp-c2'].prompt[l]) <= 35, 'c1/c2 prompt ' + l);
    Object.values(Q).forEach((q) => assert.ok(H.wordCount(q.prompt[l]) <= 40, q.id + ' ' + l));
  });
  Q['p8wp-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90 && p.en.length <= 90, p.vi));
  assert.ok(Q['p8wp-a3'].model.vi.length <= 280 && Q['p8wp-a3'].model.en.length <= 280, 'a3 model length');
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8wp-r1', 'p8wp-r2', 'p8wp-r3', 'p8wp-r4', 'p8wp-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-lever', 'p8-density']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-water-pestle'[^\n]*'(p8wp-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không thò tay vào cối/i, /không đứng dưới đòn/i, /không ra suối một mình/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /bút chì tròn/i);
  assert.match(S.apply.mission.vi, /nắp chai nhựa/i);
  assert.match(S.apply.mission.vi, /lau khô/i);
  assert.match(lesson.summary.vi, /mở rộng/i);
  assert.match(lesson.summary.en, /extension/i);
  assert.match(S.explore.intro.vi, /giả sử/i);
  assert.match(S.apply.intro.vi, /giả sử/i);
  assert.match(Q['p8wp-c1'].prompt.vi, /giả sử/i);
  assert.match(Q['p8wp-p4'].prompt.vi, /giả sử/i);
  assert.match(Q['p8wp-p6'].prompt.vi, /giả sử/i);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|ngon hơn|bổ hơn/i);
  assert.doesNotMatch(lesson.summary.vi, /16 giây|80 N|72 N·m|chày treo/i);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['IPhO/2008', 'dsvh.sonla.gov.vn', 'qdnd.vn', 'baotuyenquang.com.vn', '10.1038/127974a0', 'mcve.org.vn', 'nabunken.go.jp', '2026-12-27', 'giả sử'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const a = Q['p8wp-p4'];
  const [fPestle, g10] = nums(a.prompt.vi, /(\d+) N/g);
  const [dPestle, dScoop] = nums(a.prompt.vi, /(\d+,\d+) m/g);
  const [rate] = nums(a.prompt.vi, /(\d+,\d+) kg/g);
  assert.deepEqual([fPestle, dPestle, dScoop, rate, g10], [60, 1.2, 0.9, 0.5, 10]);
  const mPestle = fPestle * dPestle;
  const fWater = mPestle / dScoop;
  const mWater = fWater / g10;
  const sec = mWater / rate;
  assert.equal(sec, a.answer);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [
    (fPestle / g10) / rate,
    ((fPestle * dScoop) / dPestle / g10) / rate,
    fWater / rate
  ]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /\b16\b|\b72\b|\b80\b|\b12\b|\b160\b/);
});

test(ID + ': p5 (order) and p6 (flow table) verified against their prompts', () => {
  const p5 = Q['p8wp-p5'];
  assert.equal(p5.items.length, 5);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /máng đang rỗng/i);
  assert.match(p5.items[1].text.vi, /moment phía máng tăng dần/i);
  assert.match(p5.items[2].text.vi, /nhấc chày lên cao/i);
  assert.match(p5.items[3].text.vi, /đổ hết ra ngoài/i);
  assert.match(p5.items[4].text.vi, /giáng xuống cối/i);

  const p6 = Q['p8wp-p6'];
  const rows = Array.from(p6.figure.svg.matchAll(/class="trow" data-rate="([\d.]+)" data-beats="(\d+)"/g), (m) => [+m[1], +m[2]]);
  assert.deepEqual(rows, [[0.3, 3], [0.6, 6], [0.9, 8], [1.4, 0]]);
  const best = rows.reduce((bi, r, i) => (r[1] > rows[bi][1] ? i : bi), 0);
  assert.equal(best, PLACES['p8wp-p6']);
  assert.match(H.right(p6, 'vi'), /Mức C \(0,9 kg\/s\)/i);
  assert.match(H.right(Q['p8wp-c1'], 'vi'), /xa hơn.*moment/i);
  assert.match(H.right(Q['p8wp-c2'], 'vi'), /gạt bớt dòng nước/i);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match lever-arm scale, pivot shift, table rows, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figP3: new axle sits closer to the scoop (larger x) than old axle */
  const xOld = +Q['p8wp-p3'].figure.svg.match(/cx="([\d.]+)"[^>]*class="axle-old"/)[1];
  const xNew = +Q['p8wp-p3'].figure.svg.match(/cx="([\d.]+)"[^>]*class="axle-new"/)[1];
  assert.ok(xNew > xOld, 'axle moved closer to right scoop');
  /* figP4: lever arms drawn to scale (1.2 m -> 120 px, 0.9 m -> 90 px) */
  const leftM = Q['p8wp-p4'].figure.svg.match(/d="M(\d+),\d+ V\d+ M\d+,\d+ H(\d+)[^"]*"[^>]*class="arm-left" data-m="([\d.]+)"/);
  const rightM = Q['p8wp-p4'].figure.svg.match(/d="M(\d+),\d+ V\d+ M\d+,\d+ H(\d+)[^"]*"[^>]*class="arm-right" data-m="([\d.]+)"/);
  assert.ok(leftM && rightM);
  assert.ok((+leftM[2] - +leftM[1]) > (+rightM[2] - +rightM[1]), '1.2 m bracket longer than 0.9 m bracket');
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8wp-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b16\b|\b72\b|\b80\b|\b160\b/);
  assert.match(say('c1'), /\?/);
  assert.match(say('c2'), /\?/);
  assert.match(say('p2'), /\?/);
  assert.match(say('p3'), /\?/);
  assert.match(say('a1'), /\?/);
  assert.match(say('a2'), /\?/);
  assert.equal(say('a3'), '?');
  assert.doesNotMatch(say('c2'), /gạt bớt/i);
  assert.doesNotMatch(say('a2'), /nhẹ hơn|hạ thấp/i);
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
  assert.ok(figs.length >= 25, 'expected at least 25 SVGs, got ' + figs.length);
  const bad = [];
  figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['p8wp-t1', 'p8wp-t2'];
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

test(ID + ': widget answers, fixed places, and drawn rate bars/badges follow physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [0, 2, 2, 1, 1, 0]);
  assert.deepEqual(answers(1), [2, 0, 0, 1, 1, 2]);
  assert.equal(M.NEED, 4);
  const barByAns = { 0: 84, 1: 52, 2: 22 };
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(c.opts.length, 3);
      press(w, 'pick', c.answer);
      if (!gi) {
        const m = w.svg().match(/class="ratebar" data-h="(\d+)"/);
        assert.ok(m, c.id + ' ratebar');
        assert.equal(+m[1], barByAns[c.answer], c.id + ' ratebar height');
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
      assert.doesNotMatch(w.svg(), /class="(found|ratebar)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8wp-p2');
  const idxC1 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8wp-c1');
  const idxC2 = S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8wp-c2');
  const beforeC1 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC1)]).toLowerCase();
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, idxC2)]).toLowerCase();
  assert.doesNotMatch(beforeC1, /8 kg|12 kg|không cần nặng bằng/i);
  assert.doesNotMatch(beforeC2, /chày treo|gạt bớt dòng nước/i);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['16 giây', '72 n·m', '80 n', '0,5 kg mỗi giây', '0,9 kg/s', '8 nhịp', 'bập bênh', 'mùa cạn', 'gạo giã ra bị nát'].forEach((x) => assert.ok(!learn.includes(x), x));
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
