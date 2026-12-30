'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-floating-house';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p8fh-c1': 2, 'p8fh-c2': 0, 'p8fh-p2': 1, 'p8fh-p3': 3, 'p8fh-p5': 2, 'p8fh-a1': 0, 'p8fh-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'p8fh-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['p8fh-' + k].type + '/' + Q['p8fh-' + k].kind),
    ['numeric/compute', 'mcq/what-if', 'mcq/find-error', 'numeric/real-world', 'mcq/connect', 'order/explain', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 1]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['p8fh-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['p8fh-a3'].model.vi.length <= 280, 'a3 model length ' + Q['p8fh-a3'].model.vi.length);
  assert.match(Q['p8fh-a3'].model.vi, /^Em ơi/);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['p8fh-r1', 'p8fh-r2', 'p8fh-r3', 'p8fh-r4', 'p8fh-r5']);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'p8-floating-house'[^\n]*'(p8fh-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, real Tan Hoa facts, clean style, sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/lệnh sơ tán/, /kể cả nhà mình có nhà nổi/, /áo phao/, /không tự đóng bè/, /nước lũ/, /chậu nước nông/, /người lớn/].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /chậu nước nông/);
  assert.match(S.apply.mission.vi, /hộp nhựa/);
  assert.match(S.apply.mission.vi, /người lớn/);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.match(S.hook.scenario.vi, /Tân Hoá \(Quảng Bình cũ, nay thuộc Quảng Trị\)/);
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['p8fh-p1'].prompt.vi, /Giả sử/);
  assert.match(Q['p8fh-p4'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|luôn đặt lên hàng đầu|tuyệt đối|chiếm nước/);
  assert.doesNotMatch(lesson.summary.vi, /nhiều hơn 10|18 thùng|1,2 m³/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  ['tuoitre.vn', 'dantri.com.vn', 'vietnamnet.vn', '2026-12-27', 'giả sử', '10 N/kg', '10 000 N/m³'].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p1 and p4 numeric answers and common errors recomputed from prompts', () => {
  const a = Q['p8fh-p1'];
  const m1 = nums(a.prompt.vi, /(\d[\d ]*) kg/g)[0], g1 = nums(a.prompt.vi, /g ≈ (\d+) N\/kg/g)[0], d1 = nums(a.prompt.vi, /d = (\d[\d ]*) N\/m³/g)[0];
  assert.deepEqual([m1, g1, d1], [1200, 10, 10000]);
  assert.equal((m1 * g1) / d1, a.answer);
  assert.deepEqual(a.commonErrors.map((e) => e.value), [m1 / d1, (m1 * g1) / 1000, m1 * g1]);

  const b = Q['p8fh-p4'];
  const m2 = nums(b.prompt.vi, /(\d[\d ]*) kg/g)[0], g2 = nums(b.prompt.vi, /g ≈ (\d+) N\/kg/g)[0],
    d2 = nums(b.prompt.vi, /d = (\d[\d ]*) N\/m³/g)[0], v1 = nums(b.prompt.vi, /(\d+,\d+) m³/g)[0];
  assert.deepEqual([m2, g2, d2, v1], [2700, 10, 10000, 0.3]);
  const vNeed = (m2 * g2) / d2;
  assert.equal(Math.round(vNeed / (v1 / 2)), b.answer);
  assert.deepEqual(b.commonErrors.map((e) => e.value), [Math.round(vNeed / v1), b.answer * 2, Math.round(vNeed / (v1 / 10))]);
  assert.doesNotMatch(b.wrongFeedback.vi + ' ' + b.hint.vi, /0,15|2,7|18/);
});

test(ID + ': c1, p6 (order), and a1 (sign reading) verified against their prompts', () => {
  const [h1, h2] = nums(Q['p8fh-c1'].prompt.vi, /(\d+,\d+) m/g);
  assert.deepEqual([h1, h2], [1.4, 2.8]);
  assert.match(H.right(Q['p8fh-c1'], 'vi'), /Vẫn chìm đúng một nửa/);

  const p6 = Q['p8fh-p6'];
  assert.equal(p6.items.length, 4);
  p6.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p6.items[0].text.vi, /Xem lại từng thùng/);
  assert.match(p6.items[1].text.vi, /Thay chiếc thùng hỏng/);
  assert.match(p6.items[2].text.vi, /Chuyển các bao gạo nặng/);
  assert.match(p6.items[3].text.vi, /nhìn mực nước trên thùng/);

  const a1 = Q['p8fh-a1'];
  assert.deepEqual(nums(a1.prompt.vi, /(\d+,\d+) m/g), [0.5]);
  assert.match(H.right(a1, 'vi'), /Nhà nặng thêm hoặc đã có thùng bị nước tràn vào/);
});

/* ===== Pictures geometry & no leaks ===== */
const drums = (svg) => Array.from(svg.matchAll(/class="drum" data-y="([\d.]+)" data-h="([\d.]+)"/g), (m) => ({ y: +m[1], h: +m[2] }));
test(ID + ': pictures match counts, equal balance arrows, red paint mark in a1, and hide answers', () => {
  assert.equal(drums(S.hook.figure.svg).length, 12);
  assert.equal(H.svgWords(S.hook.figure.svg, 'vi'), '?');
  /* figBalance: upward F_A arrow and downward P arrow have equal length */
  const bal = chain[1].svg;
  const fa = bal.match(/d="M300,(\d+) L300,(\d+) M/), pw = bal.match(/d="M348,(\d+) L348,(\d+) M/);
  assert.ok(fa && pw);
  assert.equal(Math.abs(+fa[1] - +fa[2]), Math.abs(+pw[2] - +pw[1]));
  /* figA1: yesterday mark sits at water surface (112), today mark (156) sits below water surface (142) */
  const marksA1 = Array.from(Q['p8fh-a1'].figure.svg.matchAll(/d="M\d+,(\d+) H\d+"[^>]*class="mark"/g), (m) => +m[1]);
  assert.deepEqual(marksA1, [112, 156]);
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['p8fh-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p1'), /1,2|12 000/);
  assert.doesNotMatch(say('p4'), /\b18\b|2,7|0,15/);
  assert.equal(say('p2'), '?');
  assert.equal(say('p5'), '?');
  assert.equal(say('a2'), '?');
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
const TASKS = ['p8fh-t1', 'p8fh-t2'];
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

test(ID + ': widget answers and drawn depths/bars follow from Archimedes law', () => {
  const M = plainCopy(model()), w = H.mount();
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  assert.notDeepEqual(answers(0), answers(1));
  const fracMap = { '1/4': 0.25, '1/2': 0.5, '3/4': 0.75 };
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.equal(new Set(c.keys).size, 3);
      if (!gi) {
        assert.equal(drums(w.svg()).length, c.drums, c.id + ' drum count');
        const frac = c.mass / (c.drums * 200);
        const key = c.keys[c.answer];
        if (key === 'over') assert.ok(frac > 1, c.id);
        else assert.ok(Math.abs(frac - fracMap[key]) < 1e-9, c.id);
        press(w, 'pick', c.answer);
        const d0 = drums(w.svg())[0];
        const expectedY = frac > 1 ? M.WATER_Y + 12 : Math.round(M.WATER_Y - (1 - frac) * M.DRUM_H);
        assert.equal(d0.y, expectedY, c.id + ' submerged depth in SVG');
        return;
      }
      assert.equal(drums(w.svg()).length, c.rows.reduce((s, r) => s + r[0], 0), c.id + ' total drums');
      const ratios = c.rows.map(([n, wt]) => wt / (n * 2000));
      assert.equal(ratios.indexOf(Math.min(...ratios)), c.answer, c.id);
      assert.ok(ratios.every((x, k) => k === c.answer || x - ratios[c.answer] >= 0.19), c.id + ' clearly highest');
      press(w, 'pick', c.answer);
      const widths = Array.from(w.svg().matchAll(/width="([\d.]+)"[^>]*class="subbar"/g), (m) => +m[1]);
      assert.equal(widths.length, 3);
      widths.forEach((bw, k) => assert.ok(Math.abs(bw - M.BAR * ratios[k]) < 0.15, 'bar to scale ' + c.id));
    });
  });
  const P = M.MARGIN;
  assert.ok(P.some((c) => c.rows.map((r) => r[1]).indexOf(Math.min(...c.rows.map((r) => r[1]))) !== c.answer));
  assert.ok(P.some((c) => c.rows.map((r) => r[0]).indexOf(Math.max(...c.rows.map((r) => r[0]))) !== c.answer));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="(found|best|subbar)"/);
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
  H.checkSeenBefore(lesson, states(), 'p8fh-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['1,2 m³', '18 thùng', '2 700', '1 200', 'vòng trượt', 'cọc cao', 'cột giữ', 'khúc gỗ', 'bao cát', 'vạch sơn'].forEach((x) => assert.ok(!learn.includes(x), x));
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
