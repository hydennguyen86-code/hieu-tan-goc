'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-touch';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8tu-c1': 2, 'b8tu-c2': 0, 'b8tu-p2': 1, 'b8tu-p3': 3, 'b8tu-p4': 0, 'b8tu-p5': 2, 'b8tu-a1': 1, 'b8tu-a2': 3 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const count = (svg, s) => svg.split(s).length - 1;

/* ===== Lesson data ===== */
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'b8tu-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a3'].map((k) => Q['b8tu-' + k].type + '/' + Q['b8tu-' + k].kind), ['order/explain', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'numeric/compute', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.deepEqual(['myth', 'warning', 'real'].map((k) => S.why.blocks.filter((b) => b.kind === k).length), [2, 1, 1]);
  assert.equal(chain.length, 13);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-touch'[^\n]*'(b8tu-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

test(ID + ': the title, summary and hook story keep the hook answer', () => {
  const KL = load({ lessons: [ID] }).KL, title = KL.nodes && KL.nodes[ID] ? KL.nodes[ID].title.vi : '';
  [title, lesson.summary.vi, S.hook.scenario.vi, S.hook.prompt.vi, S.hook.figure.alt.vi].forEach((t) => assert.doesNotMatch(t, /lướt|sang ngang|chuyển động|đưa nhẹ/i));
  assert.equal(S.hook.answer, 2); assert.match(S.hook.options[2].text.vi, /sang ngang/);
});

/* ===== Facts and safety ===== */
test(ID + ': facts and safety lines are right and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8tu-r' + n).back;
  ['chạm', 'ép', 'rung', 'ấm', 'lạnh', 'đau'].forEach((w) => [chain[0].text.vi, card(1).vi, H.svgWords(chain[0].svg, 'vi')].forEach((t) => assert.ok(t.toLowerCase().includes(w), w)));
  assert.match(by('myth')[0].vi, /Không phải.*môi của họ chỉ tinh ngang môi người sáng mắt/);
  assert.match(by('myth')[1].vi, /Chưa chắc.*bị tê/);
  assert.match(by('warning')[0].vi, /Đừng thử da bằng kim, compa nhọn, dao hay nước nóng.*đi khám/);
  assert.match(by('real')[0].vi, /đừng vuốt, đừng gọi, đừng cho ăn.*đừng kéo tay/);
  assert.match(chain[10].text.vi, /nhắm mắt.*hai đầu tù, chạm nhẹ, không ấn/); assert.match(chain[12].text.vi, /hỏi trước khi giúp.*khuỷu tay/);
  assert.match(H.right(Q['b8tu-a2'], 'vi'), /Dừng lại, báo có bậc đi lên/); assert.match(S.apply.mission.vi, /tăm bông.*nhắm mắt.*Không chạm gần mắt/);
  assert.match(Q['b8tu-p4'].explain.vi, /cả kẽ ngón.*đi khám ngay/); assert.match(card(4).vi, /Không đi chân đất/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa|chữa khỏi|khỏi hẳn|người mù/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['nba.uth.tmc.edu', 'faculty.washington.edu', 'villanova.edu', 'PMC7382890', 'PMC6703211', 'medlineplus.gov/genetics', 'niddk.nih.gov', 'cdc.gov', 'vinmec.com', 'unsw.edu.au', 'nemours.org', 'visionaustralia.org', 'cnib.ca', 'vov.vn', 'brailleauthority.org', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 order recomputed from the picture; gaps drawn to one scale and shown out of order', () => {
  const svg = Q['b8tu-p1'].figure.svg, rows = Array.from(svg.matchAll(/class="spot" data-mm="(\d+)"><circle[^>]*cx="([\d.]+)"[^>]*\/><circle[^>]*cx="([\d.]+)"/g), (m) => [+m[1], +m[3] - +m[2]]);
  assert.equal(rows.length, 5); rows.forEach(([mm, w]) => assert.ok(Math.abs(w / mm - 2.4) < 0.05, mm + ' ' + w));
  const at = Object.fromEntries(Array.from(Q['b8tu-p1'].figure.alt.vi.toLowerCase().matchAll(/([^\d,.]+?) (\d+) mm/g), (m) => [m[1].trim(), +m[2]]));
  const order = Q['b8tu-p1'].items.map((i) => at[i.text.vi.toLowerCase()]);
  assert.deepEqual(order, [3, 10, 20, 35, 45]); assert.deepEqual(rows.map((r) => r[0]).sort((a, b) => a - b), order);
  assert.notDeepEqual(rows.map((r) => r[0]), order); assert.notDeepEqual(rows.map((r) => r[0]), order.slice().reverse());
});
test(ID + ': p6 recomputed from the columns of the picture; the named slips are real slips', () => {
  const n = Q['b8tu-p6'], need = +n.prompt.vi.match(/ít nhất (\d+) trong 10/)[1];
  const bars = Array.from(n.figure.svg.matchAll(/class="bar" data-mm="(\d+)">([\s\S]*?)<\/g>/g), (m) => ({ mm: +m[1], hit: count(m[2], 'class="hit"'), all: count(m[2], '<rect') }));
  assert.equal(bars.length, 5); bars.forEach((b, i) => { assert.equal(b.all, 10); if (i) assert.ok(b.mm > bars[i - 1].mm && b.hit >= bars[i - 1].hit); });
  const pass = bars.filter((b) => b.hit >= need); assert.equal(n.answer, pass[0].mm);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [bars[0].mm, bars.find((b) => b.hit > 5).mm, bars.find((b) => b.hit === 10).mm, pass[0].hit]);
  assert.ok(n.figure.alt.vi.includes('lần lượt là ' + bars.map((b) => b.hit).join(', '))); bars.forEach((b, i) => assert.equal(b.mm, 5 + 5 * i)); assert.match(H.svgWords(n.figure.svg, 'vi').replace(/\u00a0/g, ' '), /khoảng cách: \+5 mm mỗi cột/);
  assert.match(n.prompt.vi, /giả sử/);
});
test(ID + ': pictures say what the text says', () => {
  const n = (svg, c) => count(svg, 'class="' + c + '"');
  assert.deepEqual([n(chain[2].svg, 'end6'), n(chain[2].svg, 'end2')], [36, 4]); assert.match(chain[2].alt.vi, /36 ô nhỏ.*4 ô to/);
  // Two points: the same gap on both sides; two different patches on the finger, one patch on the back.
  const tips = Array.from(chain[3].svg.matchAll(/class="tip" cx="([\d.]+)"/g), (m) => +m[1]), rects = (c) => Array.from(chain[3].svg.matchAll(new RegExp('class="' + c + '" x="([\\d.]+)" y="[\\d.]+" width="([\\d.]+)"', 'g')), (m) => [+m[1], +m[1] + +m[2]]);
  const inside = (c, x) => rects(c).findIndex(([a, b]) => x > a && x < b);
  assert.equal(tips[1] - tips[0], tips[3] - tips[2]); assert.notEqual(inside('fine', tips[0]), inside('fine', tips[1])); assert.equal(inside('wide', tips[2]), inside('wide', tips[3])); assert.ok(inside('wide', tips[2]) >= 0);
  // The hook page spells t-a-y in braille: 4 + 1 + 5 raised dots of 18.
  assert.deepEqual([n(S.hook.figure.svg, 'raised'), n(S.hook.figure.svg, 'flat')], [10, 8]);
  const share = Array.from(chain[4].svg.matchAll(/class="share"[^>]*width="(\d+)"/g), (m) => +m[1]); assert.ok(share[1] > share[2] && share[2] > 3 * share[0], 'hand, face, then a short back');
  const area = Array.from(chain[7].svg.matchAll(/class="area"[^>]*rx="(\d+)"/g), (m) => +m[1]); assert.ok(area[1] > area[0]);
  assert.equal(n(chain[11].svg, 'slip'), 6); assert.equal(n(chain[10].svg, 'shut'), 1);
  assert.doesNotMatch(Q['b8tu-p2'].figure.alt.vi, /thần kinh|chân tóc|đau/); assert.doesNotMatch(H.svgWords(Q['b8tu-p2'].figure.svg, 'vi'), /đau|chân tóc/);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')));
});
test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

/* ===== Widget ===== */
const TASKS = ['b8tu-t1', 'b8tu-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': widget answers follow from the case data', () => {
  const M = plainCopy(model());
  M.GAMES.forEach((g) => { assert.equal(g.cases.length, 6); [0, 1, 2].forEach((k) => assert.equal(g.cases.filter((c) => c.answer === k).length, 2)); });
  assert.notDeepEqual(answers(0), answers(1));
  [[M.NEWS, M.WHO], [M.SPOTS, M.WHERE]].forEach(([cases, names]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), Object.keys(names).sort()); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], names[c.cause]); });
    Object.keys(names).forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2, k));
  });
  // Blood or a needle: pain. Tea and fridge: warm or cold. A shaking phone and a hair: touch.
  M.NEWS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /giọt máu|chấm máu/.test(t) ? 'pain' : /trà|tủ lạnh/.test(t) ? 'temp' : /điện thoại|sợi tóc/i.test(t) ? 'touch' : '', c.id); });
  // Two points are felt where the gap is wider than one patch.
  M.SPOTS.forEach((c) => {
    assert.equal(+c.ask.vi.match(/(\d+)\smm/)[1], c.mm);
    const feel = M.SITES.filter((s) => c.mm > s.mm).map((s) => s.id).join('+');
    assert.equal(c.cause, { finger: 'finger', 'finger+palm': 'palm', 'finger+palm+back': 'all' }[feel], c.id);
  });
  const later = [3, 10, 20, 35, 45, 5, 15, 25]; M.SPOTS.forEach((c) => assert.ok(!later.includes(c.mm), 'numbers of p1 and p6 are not used here'));
});

test(ID + ': game 2 is drawn to scale: the two tips share a patch exactly where one point is felt', () => {
  const w = H.mount(); press(w, 'mode', 1);
  plainCopy(w.model.SPOTS).forEach((c, i) => {
    guess(w, i, c.answer); const svg = w.svg();
    plainCopy(w.model.SITES).forEach((s) => {
      const strip = svg.split('class="strip" data-site="' + s.id + '"')[1].split('</g>')[0], edges = Array.from(strip.matchAll(/class="edge" d="M([\d.]+),/g), (m) => +m[1]);
      const f = svg.split('class="found" data-site="' + s.id + '"')[1].split('</g>')[0], x = Array.from(f.matchAll(/cx="([\d.]+)"/g), (m) => +m[1]);
      assert.equal(x.length, 2); assert.equal((x[1] - x[0]) / c.mm, 4);
      const between = edges.filter((e) => e > x[0] && e < x[1]).length; assert.equal(between > 0 ? '2' : '1', f.match(/data-feel="(\d)"/)[1], c.mm + ' ' + s.id);
    });
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="found"/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi));
    if (!gi) assert.deepEqual(Array.from(new Set(Array.from(w.svg().matchAll(/class="found" data-cause="(\w+)"/g), (m) => m[1]))), [c.cause]);
    if (!gi) assert.equal(count(w.svg(), 'class="found"'), 1, 'one kind of ending answers');
  }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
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
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'b8tu-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['chân tóc', 'gốc lông', 'giật', 'đồng hồ', 'giày', 'đếm', 'cùng một lúc', 'cùng lúc', 'lệch', 'đoán bừa', 'ướt', 'ẩm', 'ủ ấm', 'cầu thang', 'bậc', 'hạt lạc', 'bắp chân'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
