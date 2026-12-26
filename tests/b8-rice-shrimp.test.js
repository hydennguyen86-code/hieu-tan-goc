'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-rice-shrimp';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8rs-c1': 2, 'b8rs-c2': 0, 'b8rs-p1': 1, 'b8rs-p2': 3, 'b8rs-p3': 0, 'b8rs-p6': 2, 'b8rs-a1': 3, 'b8rs-a2': 1 };
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines, videos, links', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8rs-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['b8rs-' + k].type + '/' + Q['b8rs-' + k].kind),
    ['mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'order/explain', 'mcq/real-world', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => {
    assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + ' ' + H.wordCount(S.hook.reveal[l]));
    const hLens = S.hook.options.map((o) => o.text[l].length);
    assert.ok(hLens[S.hook.answer] <= Math.max(...hLens.filter((_, i) => i !== S.hook.answer)), l + ' hook right option not longest');
    S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l]));
  });
  Q['b8rs-a3'].points.forEach((p) => assert.ok(p.vi.length <= 90, p.vi));
  assert.ok(Q['b8rs-a3'].model.vi.length <= 280, 'a3 model length ' + Q['b8rs-a3'].model.vi.length);
  assert.match(Q['b8rs-a3'].model.vi, /^Em ơi/);
  assert.ok(S.why.blocks.filter((b) => b.kind === 'myth').length >= 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 2);
  assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.review.cards.map((c) => c.id), ['b8rs-r1', 'b8rs-r2', 'b8rs-r3', 'b8rs-r4', 'b8rs-r5']);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['b8-ecosystem', 'b8-populations-communities']);
  assert.equal(lesson.videos.length, 2);
  lesson.videos.forEach((v) => {
    assert.equal(v.kind, 'video');
    assert.equal(v.verified, '2026-12-27');
    assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
  });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-rice-shrimp'[^\n]*'(b8rs-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': safety, extension, assumptions, clean style, verified sources named', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text.vi).join(' ');
  [/không tự lội/i, /mương/i, /hoá chất/i, /thuốc trừ sâu/i, /không ăn tôm sống/i, /người lớn/i].forEach((re) => assert.match(warn, re));
  assert.match(S.apply.mission.vi, /12 tháng/);
  assert.doesNotMatch(S.apply.mission.vi, /hoá chất|thuốc trừ sâu|tôm sống|lội/i);
  assert.match(lesson.summary.vi, /mở rộng/);
  assert.match(lesson.summary.en, /extension/);
  assert.match(S.explore.intro.vi, /giả sử/);
  assert.match(S.apply.intro.vi, /giả sử/);
  assert.match(Q['b8rs-p4'].prompt.vi, /Giả sử/);
  assert.doesNotMatch(words(lesson), /SGK|Kết nối tri thức|Chân trời sáng tạo|Cánh diều|khôn lường|tuyệt đối|vô cùng|đóng vai trò|tồn lưu|phân tầng|ưu tiên|tận dụng|mật độ sâu|8–20‰|10‰ xuống 1‰/);
  assert.doesNotMatch(words(S.why.blocks.filter((b) => !b.question)), /dưới 2‰|≤ 2‰|nước rịn/);
  assert.doesNotMatch(lesson.summary.vi, /18 ngày|145 ngày|2,5‰|6,5‰/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), head = raw.slice(0, raw.indexOf('(function (root)'));
  [
    'khuyennongangiang.com.vn/huong-dan-cach-rua-man-tom-lua-mang-lai-hieu-qua-cao/',
    'khuyennongvn.gov.vn/portals/0/tailieu/2014/12/host/ts40_tomlua_2013.pdf',
    'nongthonmoi.hatinh.gov.vn/Khoa-hoc-cong-nghe/Cham-soc-tom-nuoi-trong-mua-mua-6589.html',
    'khoathuysan.vnua.edu.vn/bien-dong-moi-truong-va-quan-ly-ao-nuoi-tom-khi-mua-dau-mua.html',
    'aciar.gov.au/publication/rice-shrimp-farming-mekong-delta-biophysical-and-socioeconomic-issues',
    '2026-12-27', 'giả sử'
  ].forEach((x) => assert.ok(head.includes(x), x));
});

/* ===== Answers recomputed ===== */
test(ID + ': p4 numeric answer and common errors recomputed from prompt', () => {
  const p4 = Q['b8rs-p4'];
  const [grow, flush, total] = nums(p4.prompt.vi, /(\d+) ngày/g);
  assert.deepEqual([grow, flush, total], [105, 22, 145]);
  assert.equal(total - (grow + flush), p4.answer);
  assert.deepEqual(p4.commonErrors.map((e) => e.value), [total - grow, grow + flush, total - flush]);
  assert.doesNotMatch(p4.wrongFeedback.vi + ' ' + p4.hint.vi, /\b18\b|\b127\b/);
});

test(ID + ': c1, c2, p5 order items, and a2 seepage salinity decision verified against prompts', () => {
  assert.match(H.right(Q['b8rs-c1'], 'vi'), /Khoáng từ bùn vơi dần/);
  assert.match(H.right(Q['b8rs-c2'], 'vi'), /chạy quạt nước/);
  assert.doesNotMatch(Q['b8rs-c2'].prompt.vi, /nhờ người lớn/);

  const p5 = Q['b8rs-p5'];
  assert.equal(p5.items.length, 4);
  p5.items.forEach((it) => { assert.ok(it.text && it.text.vi && it.text.en, 'order item has { text: Bi }'); });
  assert.match(p5.items[0].text.vi, /Thu hoạch hết tôm/);
  assert.match(p5.items[1].text.vi, /rửa trảng/);
  assert.match(p5.items[2].text.vi, /Đo độ mặn.*0‰/);
  assert.match(p5.items[3].text.vi, /Gieo giống lúa/);

  const a2 = Q['b8rs-a2'];
  const [top, soil, canal] = nums(a2.prompt.vi, /(\d+(?:,\d+)?)‰/g);
  assert.deepEqual([top, soil, canal], [0, 2.5, 6.5]);
  assert.ok(top === 0 && soil > 0 && canal > soil);
  assert.match(H.right(a2, 'vi'), /Ngâm nước ngọt.*đo lại nước trong đất/);
});

/* ===== Pictures geometry & no leaks ===== */
test(ID + ': pictures match data and hide answers', () => {
  assert.ok(H.svgWords(S.hook.figure.svg, 'vi').includes('?'));
  /* figA1: field X has 3 shrimp + 2 rice bars; field Y has 5 shrimp bars */
  const a1Svg = Q['b8rs-a1'].figure.svg;
  assert.equal((a1Svg.match(/class="seg-s"/g) || []).length, 8);
  assert.equal((a1Svg.match(/class="seg-r"/g) || []).length, 2);
  /* question figures never reveal answers */
  const say = (k) => H.svgWords(Q['b8rs-' + k].figure.svg, 'vi');
  assert.doesNotMatch(say('p4'), /\b18\b|\b127\b/);
  ['c1', 'c2', 'p1', 'p2', 'p3', 'p6', 'a2'].forEach((k) => assert.ok(say(k).includes('?'), k));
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
const TASKS = ['b8rs-t1', 'b8rs-t2'];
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

test(ID + ': widget answers match required sequences and game 2 bars follow 0‰ rice & shrimp rules', () => {
  const M = plainCopy(model()), w = H.mount();
  assert.deepEqual(answers(0), [2, 0, 0, 1, 1, 2]);
  assert.deepEqual(answers(1), [0, 1, 1, 2, 2, 0]);
  M.GAMES.forEach((g) => {
    assert.equal(g.cases.length, 6);
    [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2));
  });
  press(w, 'mode', 1);
  M.READY.forEach((c, i) => {
    press(w, 'case', i);
    const fits = c.rows.map(([sal, st]) => (c.crop === 'rice' ? sal === 0 && st === 'drained' : sal >= 10 && sal <= 18 && st === 'clean'));
    assert.equal(fits.filter(Boolean).length, 1, c.id + ' unique ready field');
    assert.equal(fits.indexOf(true), c.answer, c.id + ' answer matches rule');
    press(w, 'pick', c.answer);
    const widths = Array.from(w.svg().matchAll(/width="([\d.]+)"[^>]*class="salbar"/g), (m) => +m[1]);
    assert.equal(widths.length, 3);
    widths.forEach((bw, k) => assert.ok(Math.abs(bw - M.BAR * Math.min(c.rows[k][0], M.MAX_SAL) / M.MAX_SAL) < 0.15, 'salbar to scale ' + c.id));
  });
  /* traps: 0‰ flooded is not ready for rice; right salinity with spray/raw straw is not ready for shrimp */
  assert.ok(M.READY.filter((c) => c.crop === 'rice').some((c) => {
    const sals = c.rows.map((r) => r[0]);
    return sals.indexOf(Math.min(...sals)) !== c.answer;
  }));
  assert.ok(M.READY.filter((c) => c.crop === 'shrimp').some((c) => c.rows.some((r, idx) => idx !== c.answer && r[0] >= 10 && r[0] <= 18)));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model);
  assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      press(w, 'case', i);
      assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en));
      assert.doesNotMatch(w.svg(), /class="(found|best|salbar)"/);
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
  H.checkSeenBefore(lesson, states(), 'b8rs-p2');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase().replace(/"alt":\{[^}]*\}/g, '');
  ['18 ngày', '145 ngày', '127 ngày', '2,5‰', '6,5‰', 'nước rịn', 'hố nhỏ', 'vơi dần', 'chạy quạt nước', 'chú bảy', 'bác tám'].forEach((x) => assert.ok(!learn.includes(x), x));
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
