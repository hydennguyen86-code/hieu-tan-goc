'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-anemia';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8an-c1': 1, 'b8an-c2': 3, 'b8an-p2': 2, 'b8an-p3': 0, 'b8an-p5': 2, 'b8an-p6': 1, 'b8an-a1': 0, 'b8an-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['b8an-c1', 'b8an-c2', 'b8an-p1', 'b8an-p2', 'b8an-p3', 'b8an-p4', 'b8an-p5', 'b8an-p6', 'b8an-a1', 'b8an-a2', 'b8an-a3']);
  assert.deepEqual([Q['b8an-p1'].type, Q['b8an-p4'].type, Q['b8an-a3'].type, Q['b8an-p2'].kind, Q['b8an-p3'].kind, Q['b8an-p5'].kind, Q['b8an-p6'].kind], ['numeric', 'order', 'open', 'connect', 'find-error', 'find-error', 'what-if']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-anemia'[^\n]*'(b8an-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8an-r' + n).back;
  assert.match(by('warning')[0].vi, /khó thở, tức ngực, ngất.*gọi người lớn và 115 ngay.*xa em nhỏ/); assert.match(by('warning')[0].en, /adult and 115 now.*away from small children/);
  assert.match(by('real')[0].vi, /chép bài hộ.*Đừng trêu/); assert.match(by('real')[0].en, /Never tease/);
  assert.match(chain[4].text.vi, /gene nhận từ bố mẹ/); assert.match(chain[5].text.vi, /cả bố lẫn mẹ thì mắc bệnh.*người mang gene, thường vẫn khoẻ/);
  assert.match(chain[8].text.vi, /2 lần theo trạm y tế/); assert.match(chain[9].text.vi, /báo bố mẹ đưa đi khám/); assert.match(chain[10].text.vi, /hại gan\. Có người y tế hướng dẫn mới uống/);
  assert.match(chain[11].text.vi, /truyền máu đều đặn và dùng thuốc thải sắt.*vẫn học, vẫn chơi/); assert.match(card(5).vi, /Để bác sĩ quyết định/);
  assert.match(Q['b8an-p2'].explain.vi, /không tự kết luận bệnh/); assert.match(Q['b8an-p5'].explain.vi, /hơn 7 ngày.*1 đến 2 giờ.*nên đi khám.*không có gì xấu hổ/);
  assert.match(Q['b8an-p6'].explain.vi, /do bác sĩ quyết định.*đừng tự bỏ/); assert.match(Q['b8an-a3'].model.vi, /Không lây.*đi khám, thử máu/);
  assert.doesNotMatch(words(lesson), /SGK|Punnett|\bmg\b|liều|chết người|chữa khỏi|viên mỗi ngày/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['who.int', '376196', 'medlineplus.gov', 'ods.od.nih.gov', 'nhs.uk', 'nhlbi.nih.gov', 'acog.org', 'vienhuyethoc.vn', 'viendinhduong.vn', 'cdc.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8an-p1'], [need, has] = Array.from(n.prompt.vi.matchAll(/(\d+) g\/L/g), (m) => +m[1]);
  assert.deepEqual([need, has], [120, 84]); assert.equal(n.answer, Math.round(has / need * 100)); assert.equal(has * 100 % need, 0);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [100 - n.answer, need - has]); assert.match(n.explain.vi, /84 : 120 = 0,7/); assert.match(n.explain.en, /0\.7/);
});
test(ID + ': p4 goes from telling the parents to the second test', () => {
  const o = Q['b8an-p4'].items.map((i) => i.text.vi); [/kể cho bố mẹ/, /đi khám/, /lấy một ít máu/, /kho sắt cạn/, /uống thuốc theo đơn rồi thử máu lại/].forEach((r, i) => assert.match(o[i], r));
});
test(ID + ': p2, both sheets are low, only one iron store is empty', () => {
  const w = H.svgWords(Q['b8an-p2'].figure.svg, 'vi'), hb = w.match(/\b\d{3}\b/g).map(Number);
  assert.deepEqual(hb, [104, 102]); hb.forEach((v) => assert.ok(v < 120 && v >= 80)); assert.match(w, /nhỏ[^]*nhỏ[^]*cạn[^]*đủ/);
});
test(ID + ': pictures show less oxygen, the iron store and the genes as the text says', () => {
  const [ok, low] = chain[1].svg.split('y="210"'); assert.ok(low);
  assert.deepEqual([ok, low].map((x) => [count(x, 'class="cell"'), count(x, 'class="oxy"')]), [[4, 20], [4, 8]]);
  const [full, empty] = chain[2].svg.split('y="128"'); assert.deepEqual([count(full, 'class="iron"'), count(empty, 'class="iron"')], [6, 1]);
  const r = Array.from(chain[2].svg.matchAll(/class="cell"[^>]* r="(\d+)"/g), (m) => +m[1]); assert.ok(r[0] > r[1]);
  // Family picture: ill child has two marked genes, one from each parent; carrier has one.
  const g = Array.from(chain[5].svg.matchAll(/class="(bad|good)"/g), (m) => m[1] === 'bad' ? 1 : 0), pair = (i) => g[2 * i] + g[2 * i + 1];
  assert.equal(g.length, 12); assert.deepEqual([0, 1, 2, 3, 4, 5].map(pair), [1, 1, 2, 1, 0, 1]);
  assert.equal(count(chain[4].svg, 'class="broken"'), 1); assert.equal(count(chain[10].svg, 'class="iron"'), 6);
});

test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 18);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});
test(ID + ': question pictures give data, not answers', () => {
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
  assert.doesNotMatch(H.svgWords(Q['b8an-p2'].figure.svg, 'vi') + Q['b8an-p2'].figure.alt.vi, /thiếu máu|thiếu sắt|thalassemia/);
  assert.doesNotMatch(S.hook.figure.alt.vi, /thiếu sắt|thalassemia|gene/);
});

/* ===== Widget ===== */
const TASKS = ['b8an-t1', 'b8an-t2'];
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
  M.CAUSES.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['gene', 'intake', 'loss']); assert.equal(c.opts[c.answer], c.cause); });
  ['gene', 'intake', 'loss'].forEach((k) => assert.equal(M.CAUSES.filter((c) => c.cause === k).length, 2));
  // One rule: relatives alike -> genes; worms or a bleeding ulcer -> loss; otherwise little iron in the food.
  M.CAUSES.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /anh trai Na cũng thế|cả ba người/.test(t) ? 'gene' : /giun móc|rỉ máu/.test(t) ? 'loss' : 'intake', c.id); });
  // WHO 2024: 115 at 5-11, 120 at 12-14 and for women, 130 for men; below 80 severe.
  const lim = (a, man) => (a <= 11 ? 115 : a <= 14 ? 120 : man ? 130 : 120), kind = (c) => (c.hb < 80 ? 'very' : c.hb < lim(c.age, c.man) ? 'low' : 'fine');
  M.SHEETS.forEach((c) => { assert.deepEqual(c.opts.slice().sort(), ['fine', 'low', 'very']); assert.equal(c.lim, lim(c.age, c.man)); assert.equal(kind(c), c.cause); assert.equal(c.opts[c.answer], c.cause); assert.ok(H.numbersIn(c.ask.vi).includes(c.age) && H.numbersIn(c.ask.vi).includes(c.hb)); assert.ok(![84, 104, 102, 70].includes(c.hb)); });
  [115, 120, 130, 80].forEach((v) => assert.ok(M.GAMES[1].rule.vi.includes(String(v)) && M.GAMES[1].rule.en.includes(String(v))));
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), RESULT = /class="found"/; assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), RESULT);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const svg = w.svg();
    assert.equal(svg.match(/class="found" data-cause="(\w+)"/)[1], c.cause);
    if (gi) assert.equal(+svg.match(/data-x="([\d.]+)"/)[1], 40 + (c.hb - 50) * 3.2);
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
  H.checkSeenBefore(lesson, states(), 'b8an-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['ổi', 'già đi', 'băng', '3 đến 6', 'sinh con', 'bán hàng', 'phần trăm', 'thử máu lại', 'nửa phần', 'chỗ ngồi'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
