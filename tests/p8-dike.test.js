'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-dike';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8dk-c1': 2, 'p8dk-c2': 0, 'p8dk-p2': 0, 'p8dk-p4': 3, 'p8dk-p5': 2, 'p8dk-a1': 1, 'p8dk-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8dk-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8dk-' + k].type + '/' + Q['p8dk-' + k].kind),
    ['numeric/compute', 'mcq/find-error', 'numeric/real-world', 'mcq/what-if', 'mcq/connect', 'order/explain', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 1]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['p8dk-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['p8dk-a3'].model.vi.length <= 280, 'a3 model length ' + Q['p8dk-a3'].model.vi.length);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8dk-r1', 'p8dk-r2', 'p8dk-r3', 'p8dk-r4', 'p8dk-r5']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p8-fluid-pressure', 'p8-pressure']);
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-dike'[^\n]*'(p8dk-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không ra đê/, /mạch sủi/, /báo người lớn/, /lệnh sơ tán/, /đi ngay/].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /khay/);
  assert.match(S.apply.mission.vi, /người lớn/);
  assert.match(S.apply.mission.vi, /không ra bờ sông/);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['p8dk-p1'].prompt.vi, /Giả sử/);
  assert.match(Q['p8dk-p3'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|luôn đặt lên hàng đầu|xử lí triệt để|vật tư|kĩ thuật|tập kết|cấm[^"]*trồng cây/);
  assert.doesNotMatch(lesson.summary.vi, /35 000|16 000|gấp 3 lần|không bịt kín/);
  assert.ok(H.wordCount(lesson.summary.vi) <= 22 && H.wordCount(lesson.summary.en) <= 22, 'short summary');
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['TCVN 9902:2023', 'vanban.chinhphu.vn', '29595', 'stowa.nl', 'jomc.02.2026.1223', 'USACE', '2026-12-27', 'giả sử', '10 000 N/m³'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p1 and p3 numeric answers and common errors recomputed from prompts', () => {
  const a = Q['p8dk-p1'];
  const [h1, h2] = nums(a.prompt.vi, /(\d+,\d+) m/g), d1 = nums(a.prompt.vi, /d = (\d[\d ]*) N\/m³/g)[0];
  assert.deepEqual([h1, h2, d1], [2.2, 5.7, 10000]);
  assert.equal(Math.round((h2 - h1) * d1), a.answer);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [h1 * d1, h2 * d1, Math.round((h2 - h1) * d1 / 10), +(h2 - h1).toFixed(1)]);
  assert.doesNotMatch(a.wrongFeedback.vi + ' ' + a.hint.vi, /3,5|35 000|2,2|5,7/);

  const b = Q['p8dk-p3'];
  const s = nums(b.prompt.vi, /(\d+,\d+) m²/g)[0], h = nums(b.prompt.vi, /(\d+,\d+) m /g)[0], d2 = nums(b.prompt.vi, /d = (\d[\d ]*) N\/m³/g)[0];
  assert.deepEqual([s, h, d2], [0.5, 3.2, 10000]);
  const p = d2 * h;
  assert.equal(Math.round(p * s), b.answer);
  assert.deepEqual(b.commonErrors.map((e) => e.value), [p, Math.round(p / s), Math.round(p * s / 10)]);
  assert.doesNotMatch(b.wrongFeedback.vi + ' ' + b.hint.vi, /32 000|16 000/);
});

test(ID + ': c1 and p6 (order) verified against their prompts', () => {
  const [dm, dn, dw] = nums(Q['p8dk-c1'].prompt.vi, /(\d+,\d+) m/g);
  assert.deepEqual([dm, dn, dw], [2.4, 4.8, 1.2]);
  assert.equal((dn - dw) / (dm - dw), 3);
  assert.match(H.right(Q['p8dk-c1'], 'vi'), /Gấp 3 lần/);

  const p6 = Q['p8dk-p6'];
  assert.equal(p6.items.length, 4);
  p6.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p6.items[0].text.vi, /Lùi ra xa/);
  assert.match(p6.items[1].text.vi, /Lực lượng hộ đê có mặt/);
  assert.match(p6.items[2].text.vi, /Quây giếng lọc/);
  assert.match(p6.items[3].text.vi, /Bắc máng dẫn/);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match ratios, growing arrows, and hide answers', () => {
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figDepth: three horizontal arrows grow longer from top to bottom */
  const depthLens = Array.from(chain[0].svg.matchAll(/d="M(\d+),(\d+) L(\d+),\2 M/g), (m) => +m[3] - +m[1]);
  assert.equal(depthLens.length, 3);
  assert.ok(depthLens[0] < depthLens[1] && depthLens[1] < depthLens[2], 'arrows grow with depth: ' + depthLens);
  /* figC1: points M and N stand at y=114 and y=186 below water surface y=78 -> depth ratio 3:1 */
  const ys = Array.from(Q['p8dk-c1'].figure.svg.matchAll(/class="pt" data-y="(\d+)"/g), (m) => +m[1]);
  assert.deepEqual(ys, [114, 186]);
  assert.equal((ys[1] - 78) / (ys[0] - 78), 3);
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8dk-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p1'), /3,5|35 000/);
  assert.doesNotMatch(say('p3'), /32 000|16 000/);
  assert.equal(say('p2'), '?');
  assert.equal(say('p4'), '?');
  assert.match(say('a1'), /\?/);
  assert.match(say('a2'), /\?/);
  assert.doesNotMatch(say('a2'), /canh tiếp|bịt kín|dỡ vòng/);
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
const TASKS = ['p8dk-t1', 'p8dk-t2'];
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

test(ID + ': widget answers, fixed places, and drawn arrows/bars follow physics', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [1, 0, 0, 2, 2, 1]);
  assert.deepEqual(answers(1), [0, 2, 2, 1, 1, 0]);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(new Set(c.keys).size, 3);
      if (!gi) {
        assert.equal(c.keys[c.answer], Math.round(c.dotDepth * 10000), c.id);
        press(w, 'pick', c.answer);
        const arrow = w.svg().match(/d="M([\d.]+),([\d.]+) L([\d.]+),\2 M/);
        assert.ok(arrow, c.id + ' pressure arrow');
        assert.ok(Math.abs((+arrow[3] - +arrow[1]) - Math.round(c.dotDepth * M.ARROW_SCALE)) < 0.2, c.id + ' arrow length');
        return;
      }
      const grads = c.rows.map(([h, L]) => h / L);
      assert.equal(grads.indexOf(Math.min(...grads)), c.answer, c.id);
      assert.ok(grads.every((x, k) => k === c.answer || x - grads[c.answer] >= 0.09), c.id + ' clearly slowest');
      press(w, 'pick', c.answer);
      const widths = Array.from(w.svg().matchAll(/width="([\d.]+)"[^>]*class="seepbar"/g), (m) => +m[1]);
      assert.equal(widths.length, 3);
      widths.forEach((bw, k) => assert.ok(Math.abs(bw - Math.min(1, grads[k] / M.MAX_GRAD) * M.BAR) < 0.2, 'bar to scale ' + c.id));
    });
  });
  const P = M.SEEP;
  assert.ok(P.some((c) => c.rows.map((r) => r[0]).indexOf(Math.min(...c.rows.map((r) => r[0]))) !== c.answer));
  assert.ok(P.some((c) => c.rows.map((r) => r[1]).indexOf(Math.max(...c.rows.map((r) => r[1]))) !== c.answer));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="(found|best|seepbar)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8dk-p2');
  const beforeC2 = words([S.hook, S.explore, S.why.blocks.slice(0, S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8dk-c2'))]).toLowerCase();
  assert.doesNotMatch(beforeC2, /cát đục|cuốn theo hạt cát|khoét rỗng/);
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['35 000', '16 000', '2,2', '5,7', '3,2', '0,5', 'gấp 3 lần', 'bật gốc', 'vết bánh', 'lún nứt', 'rút nhanh', 'ngậm nước', 'sau 2 giờ'].forEach((x) => assert.ok(!learn.includes(x), x));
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
