'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-asthma';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8as-c1': 2, 'b8as-c2': 3, 'b8as-p2': 1, 'b8as-p3': 0, 'b8as-p4': 2, 'b8as-p5': 1, 'b8as-p6': 3, 'b8as-a1': 0, 'b8as-a2': 1 };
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
  assert.deepEqual(Object.keys(Q), ['b8as-c1', 'b8as-c2', 'b8as-p1', 'b8as-p2', 'b8as-p3', 'b8as-p4', 'b8as-p5', 'b8as-p6', 'b8as-a1', 'b8as-a2', 'b8as-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p5', 'p6', 'a3'].map((k) => Q['b8as-' + k].type + '/' + Q['b8as-' + k].kind), ['numeric/compute', 'mcq/connect', 'mcq/find-error', 'mcq/what-if', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 3, 2, 2]);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(S.why.blocks.filter((b) => b.kind === 'warning').length, 1);
  chain.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, H.wordCount(i.text.vi) + ' ' + i.text.vi));
  assert.equal(S.review.cards.length, 5);
  assert.equal(lesson.videos.length, 3);
  lesson.videos.forEach((v) => { assert.equal(v.kind, 'video'); assert.equal(v.verified, '2026-12-26'); assert.match(v.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/); });
});

test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'b8-asthma'[^\n]*'(b8as-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe, kind and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8as-r' + n).back;
  assert.match(by('warning')[0].vi, /gọi 115 ngay.*ở cạnh bạn/); assert.match(by('warning')[0].en, /call 115 at once.*stay with your friend/);
  assert.match(by('myth')[0].vi, /Hen không lây, và chẳng phải lỗi của ai/); assert.match(by('myth')[1].vi, /kiểm soát tốt thì vẫn chạy.*Bác sĩ sẽ dặn/);
  assert.match(chain[8].text.vi, /đừng tự đổi, tự thêm hay tự bỏ thuốc/); assert.match(chain[8].text.en, /Never change, add or stop medicine/);
  assert.match(chain[9].text.vi, /bình tĩnh.*ngồi thẳng.*gọi người lớn.*Đừng để bạn ở một mình/); assert.match(chain[10].text.vi, /của chính bạn ấy.*kế hoạch/);
  assert.match(chain[11].text.vi, /đứt từng tiếng, môi tái xám, lơ mơ, hay dùng thuốc rồi mà không đỡ/);
  assert.match(H.right(Q['b8as-c2'], 'vi'), /115 ngay/); assert.match(Q['b8as-p5'].explain.vi, /khám sớm.*2 ngày/); assert.match(Q['b8as-p6'].explain.vi, /hơn 2 lần một tuần.*vẫn dùng thuốc đúng như kế hoạch/);
  assert.match(Q['b8as-a3'].explain.vi, /người lớn mà con tin/); assert.match(card(5).vi, /không có thuốc bên mình\. Gọi ngay/);
  // No dose, no drug name, no promise of a cure, no textbook name.
  assert.doesNotMatch(words(lesson), /SGK|salbutamol|ventolin|corticoid|steroid|\bmg\b|mcg|nhát|puffs?\b|liều|chữa khỏi|khỏi bệnh/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['ginasthma.org', 'who.int', 'nhlbi.nih.gov', 'msdmanuals.com', 'nhs.uk', 'asthmaandlung.org.uk', 'betterhealth.vic.gov.au', 'medlineplus.gov', '5850/QĐ-BYT', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p1 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['b8as-p1'], [into, out] = Array.from(n.prompt.vi.matchAll(/(\d+) mL/g), (m) => +m[1]), times = +n.prompt.vi.match(/Sau (\d+) nhịp/)[1];
  assert.deepEqual([into, out, times], [420, 390, 8]); assert.equal(n.answer, (into - out) * times); assert.deepEqual(n.commonErrors.map((e) => e.value), [into - out, out * times]);
  ['vi', 'en'].forEach((l) => assert.ok(n.explain[l].includes('420 − 390 = 30') && n.explain[l].includes('240')));
});
test(ID + ': c1, 1 mm is half of the narrow tube and a twelfth of the wide one', () => {
  const [wide, thin, , lost] = Array.from(Q['b8as-c1'].prompt.vi.matchAll(/(\d+) mm/g), (m) => +m[1]).concat(1); assert.deepEqual([wide, thin], [12, 2]); assert.equal(lost, 1);
  assert.equal(lost / thin, 0.5); assert.ok(lost / wide < 0.1); assert.match(H.right(Q['b8as-c1'], 'vi'), /2 mm.*một nửa/);
});
test(ID + ': p2, both lines reach 3 L; after 1 s P is nearly done and Q is under half', () => {
  const svg = Q['b8as-p2'].figure.svg, read = (c) => svg.match(new RegExp('class="' + c + '" d="M([^"]+)"'))[1].split(' L').map((p) => p.split(',').map(Number)).map(([x, y]) => [(x - 60) / 50, (210 - y) / 50]);
  const at = (c, t) => read(c).find((p) => Math.abs(p[0] - t) < 0.01)[1];
  assert.ok(Math.abs(at('curveP', 6) - 3) < 0.01 && Math.abs(at('curveQ', 6) - 3) < 0.01);
  assert.ok(at('curveP', 1) > 2.7); assert.ok(at('curveQ', 1) < 1.5 && at('curveQ', 1) > 1.2);
  assert.match(svg, /class="curveQ"[^>]*stroke-dasharray/); assert.doesNotMatch(H.svgWords(svg, 'vi'), /hẹp|hen/);
});
test(ID + ': a2, the night cough is in the yellow box only', () => {
  const w = H.svgWords(Q['b8as-a2'].figure.svg, 'vi'); assert.match(w, /xanh[^]*ngủ ngon, chơi khoẻ[^]*vàng[^]*khò khè, ho đêm[^]*đỏ[^]*nói đứt hơi, môi tái/); assert.equal(count(w, 'ho đêm'), 1);
  assert.match(Q['b8as-a2'].prompt.vi, /nói trọn câu.*đêm qua Hân ho, tỉnh giấc/); assert.match(H.right(Q['b8as-a2'], 'vi'), /ô vàng/);
});
test(ID + ': pictures of the airway say what the text says', () => {
  const r = (svg, c) => Array.from(svg.matchAll(new RegExp('class="' + c + '"[^>]* r="([\\d.]+)"', 'g')), (m) => +m[1]), attack = chain[2].svg, way = r(attack, 'way'), mus = r(attack, 'muscle'), lin = r(attack, 'lining');
  assert.ok(way[0] > 2 * way[1], 'way much narrower'); assert.ok(mus[1] - lin[1] > mus[0] - lin[0], 'muscle ring thicker'); assert.ok(lin[1] - way[1] > lin[0] - way[0], 'lining thicker'); assert.equal(count(attack, 'class="mucus"'), 3);
  const io = r(chain[3].svg, 'way'); assert.ok(io[0] > io[1], 'breathing in opens the tube'); assert.ok(count(chain[4].svg, 'class="old"') >= 12); assert.ok(count(chain[5].svg, 'class="old"') === 10);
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
  assert.doesNotMatch(S.hook.figure.alt.vi, /hen|hẹp|còn nhiều/);
});

/* ===== Widget ===== */
const TASKS = ['b8as-t1', 'b8as-t2'];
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
  M.TUBES.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), ['narrow', 'same', 'wide']); assert.equal(c.keys[c.answer], c.cause); assert.equal(c.cause, c.to > c.from ? 'wide' : c.to < c.from ? 'narrow' : 'same'); assert.deepEqual(c.opts[c.answer], M.WAYS[c.cause]); });
  ['wide', 'narrow', 'same'].forEach((k) => assert.equal(M.TUBES.filter((c) => c.cause === k).length, 2));
  // Breathing in opens, breathing out narrows; smoke narrows a sensitive tube; a neighbour and pats change nothing; the reliever opens.
  M.TUBES.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /hít vào|dãn ra/.test(t) ? 'wide' : /thở ra, ngực|Khói bếp/.test(t) ? 'narrow' : 'same', c.id); });
  const thing = { cat: /mèo/i, cold: /lạnh/i, dust: /chăn/i, smoke: /nhang/i, germ: /cảm/i, pollen: /hoa/i };
  assert.deepEqual(M.CLUES.map((c) => c.cause).sort(), Object.keys(thing).sort());
  M.CLUES.forEach((c) => { assert.match(c.opts[c.answer].vi, thing[c.cause]); assert.equal(c.opts.length, 3); });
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
    if (!gi) assert.deepEqual(Array.from(svg.matchAll(/class="way"[^>]* r="(\d+)"/g), (m) => +m[1]), [c.from, c.to]);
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
  H.checkSeenBefore(lesson, states(), 'b8as-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['12 mm', 'quên ở nhà', 'khăn ẩm', 'giá sách', 'bóng bay', 'nhà vệ sinh', '2 ngày', 'ho đêm', 'mL', 'một nửa', 'vẫn viêm', 'không có thuốc', 'chưa ổn'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
