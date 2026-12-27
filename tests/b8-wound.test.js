'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'b8-wound';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'b8wd-c1': 2, 'b8wd-c2': 0, 'b8wd-p3': 1, 'b8wd-p4': 3, 'b8wd-p5': 2, 'b8wd-p6': 1, 'b8wd-a1': 0, 'b8wd-a2': 3 };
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
  assert.deepEqual(Object.keys(Q), ['b8wd-c1', 'b8wd-c2', 'b8wd-p1', 'b8wd-p2', 'b8wd-p3', 'b8wd-p4', 'b8wd-p5', 'b8wd-p6', 'b8wd-a1', 'b8wd-a2', 'b8wd-a3']);
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p6', 'a3'].map((k) => Q['b8wd-' + k].type + '/' + Q['b8wd-' + k].kind), ['order/explain', 'numeric/connect', 'mcq/what-if', 'mcq/find-error', 'mcq/find-error', 'open/explain']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 2, 2]);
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
  const ids = Array.from(src.matchAll(/'b8-wound'[^\n]*'(b8wd-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Health advice ===== */
test(ID + ': health lines are safe and carry their sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text), card = (n) => S.review.cards.find((c) => c.id === 'b8wd-r' + n).back;
  assert.match(by('warning')[0].vi, /vọt thành tia.*ép liền 10 phút.*gọi 115.*con vật cắn thì đi khám ngay/); assert.match(by('warning')[0].en, /call 115.*animal bite.*doctor at once/);
  assert.match(by('tip')[0].vi, /chưa hề đứt.*tắc mạch não hay mạch tim/);
  assert.match(by('myth')[0].vi, /thuốc lào.*Đừng.*nhiễm trùng/); assert.match(by('myth')[1].vi, /rửa sạch, được băng/);
  assert.match(chain[6].text.vi, /Rửa tay.*xà phòng.*đừng chạm tay trần vào máu, gọi người lớn/); assert.match(chain[7].text.vi, /ép liền mấy phút, đừng nhấc ra/); assert.match(chain[8].text.vi, /dưới vòi nước sạch/);
  assert.match(chain[9].text.vi, /Thay băng mỗi ngày/); assert.match(chain[10].text.vi, /tiêm đủ vaccine/); assert.match(chain[11].text.vi, /có mủ hay sốt thì phải đi khám/);
  assert.match(H.right(Q['b8wd-c2'], 'vi'), /Để yên.*người lớn.*khám/); assert.match(Q['b8wd-p6'].explain.vi, /đi khám ngay hôm đó.*Bác sĩ sẽ xem/); assert.match(Q['b8wd-p4'].explain.vi, /nước sạch.*nhân viên y tế dặn/); assert.match(card(4).vi, /115.*đi khám/);
  // No drug dose, no promise of a cure, no textbook name, no self-made wound.
  assert.doesNotMatch(words(lesson), /SGK|\bmg\b|liều|chữa khỏi|tự rạch|tự cắt|tự làm đau|self-harm|cut yourself/i);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['msdmanuals.com', 'lumenlearning.com', 'medlineplus.gov', 'nhs.uk', 'aad.org', 'clevelandclinic.org', 'tamanhhospital.vn', 'daibieunhandan.vn', 'who.int', 'cdc.gov', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
test(ID + ': p2 recomputed from the ruler in the picture and the prompt; the named slips are the real slips', () => {
  const n = Q['b8wd-p2'], svg = n.figure.svg, tick = Array.from(svg.matchAll(/d="M(\d+),122 V138"[^>]*class="tick"/g), (m) => +m[1]), raw = svg.match(/class="raw" x="(\d+)" y="\d+" width="(\d+)"/).slice(1).map(Number);
  const at = (x) => (x - tick[0]) / (tick[1] - tick[0]), left = at(raw[0]), right = at(raw[0] + raw[1]), rate = +n.prompt.vi.match(/(\d+,\d+) mm/)[1].replace(',', '.');
  assert.deepEqual([left, right, rate], [2, 6, 0.4]); assert.match(n.prompt.vi, /mỗi mép/); assert.match(n.prompt.en, /each edge/);
  const days = (w, edges) => +(w / (rate * edges)).toFixed(6);
  assert.equal(n.answer, days(right - left, 2)); assert.deepEqual(n.commonErrors.map((e) => e.value), [days(right - left, 1), days(right, 2), days(right, 1)]);
  assert.ok(n.explain.vi.includes('4 : 0,8 = 5') && n.explain.en.includes('4 ÷ 0.8 = 5'));
});
test(ID + ': p5, the border shrinks up to evening 3 and doubles or more on evening 4', () => {
  const svg = Q['b8wd-p5'].figure.svg, h = Array.from(svg.matchAll(/class="day"[^>]* height="(\d+)"/g), (m) => +m[1] / 22);
  assert.deepEqual(h, [3, 3, 2, 6]); assert.ok(h.slice(1, 3).every((v, i) => v <= h[i]) && h[3] >= 2 * h[2]);
  h.forEach((v, i) => assert.ok(Q['b8wd-p5'].figure.alt.vi.includes('tối ' + (i + 1) + ' là ' + v + ' mm'))); assert.match(H.right(Q['b8wd-p5'], 'vi'), /Tối thứ tư/);
});
test(ID + ': p1, five scenes in the order the lesson teaches', () => {
  const o = Q['b8wd-p1'].items.map((i) => i.text.vi); assert.equal(o.length, 5);
  [/thu nhỏ/, /mềm/, /hồng cầu mắc/, /khô cứng/, /rơi ra/].forEach((re, i) => assert.match(o[i], re));
});
test(ID + ': pictures of the tear say what the text says', () => {
  const plt = (s) => count(s, 'class="plt"'), net = (s) => count(s, 'class="net"');
  assert.deepEqual(chain.slice(0, 4).map((c) => [plt(c.svg) > 0, net(c.svg) > 0, count(c.svg, 'class="held"') > 0]), [[false, false, false], [true, false, false], [true, true, false], [true, true, true]]);
  const inside = Array.from(chain[0].svg.matchAll(/height="(\d+)" rx="0" fill="#fee2e2"/g), (m) => +m[1]); assert.equal(inside.length, 2); assert.ok(inside[0] > 2 * inside[1] - 1, 'the cut vessel is narrower');
  assert.equal(count(chain[4].svg, 'class="scab"'), 1); assert.equal(count(chain[5].svg, 'class="fresh"'), 4);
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
  assert.doesNotMatch(S.hook.figure.alt.vi, /nút|tiểu cầu|ngừng/);
});

/* ===== Widget ===== */
const TASKS = ['b8wd-t1', 'b8wd-t2'];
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
  [[M.JOBS, M.WHO, ['fib', 'plt', 'skin']], [M.CARE, M.DO, ['call', 'doc', 'home']]].forEach(([cases, set, keys]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), keys); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], set[c.cause]); });
    keys.forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2));
  });
  // Spurting or more than 10 minutes: 115. Bite or gaping: doctor. Shallow, clean, stopped: home.
  M.CARE.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /vọt ra từng nhịp|hơn 10 phút mà máu vẫn chảy/.test(t) ? 'call' : /cắn|há ra/.test(t) ? 'doc' : 'home', c.id); });
  M.JOBS.forEach((c) => { const t = c.ask.vi; assert.equal(c.cause, /trước tiên|chưa cần đến lưới/.test(t) ? 'plt' : /chằng|giữ chúng/.test(t) ? 'fib' : 'skin', c.id); });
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
    if (!gi) assert.ok(svg.includes({ plt: 'class="plt"', fib: 'class="net"', skin: 'class="fresh"' }[c.cause]), c.id);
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
  H.checkSeenBefore(lesson, states(), 'b8wd-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['oxy già', 'cồn', 'viên sạn', 'máu khó đông', 'giẫm', 'bóc', 'gỡ', '0,4', 'dã ngoại', 'vỏ lon', 'lớp lót', 'mạch lành'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn.replace(/"alt":\{[^}]*\}/g, '')), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
