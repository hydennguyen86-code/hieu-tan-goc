'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'c8-salt-water';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'c8sw-c1': 1, 'c8sw-c2': 2, 'c8sw-p1': 3, 'c8sw-p3': 0, 'c8sw-p5': 1, 'c8sw-p6': 2, 'c8sw-a1': 0, 'c8sw-a2': 2 };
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'c8sw-' + k));
  assert.deepEqual(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a3'].map((k) => Q['c8sw-' + k].type + '/' + Q['c8sw-' + k].kind), ['mcq/connect', 'numeric/compute', 'mcq/find-error', 'order/explain', 'mcq/explain', 'mcq/what-if', 'open/real-world']);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual([0, 1, 2, 3].map((p) => Object.values(PLACES).filter((x) => x === p).length), [2, 2, 3, 1]);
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
  const ids = Array.from(src.matchAll(/'c8-salt-water'[^\n]*'(c8sw-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
});

/* ===== Facts and safety ===== */
test(ID + ': the core facts and the safety lines are there, with sources', () => {
  const by = (k) => S.why.blocks.filter((b) => b.kind === k).map((b) => b.text);
  assert.match(chain[0].text.vi, /4‰ .*1 000 g .*4 g muối.*0,4%/); assert.match(chain[1].text.vi, /35‰.*dưới 1‰/);
  assert.match(chain[4].text.vi, /thường nhạt hơn, nhưng không phải/); assert.match(chain[6].text.vi, /chỉ có nước bay hơi/); assert.match(chain[7].text.vi, /khó hút nước/);
  assert.match(by('myth')[0].vi, /Đun sôi.*Không\./); assert.match(by('myth')[1].vi, /Nếm.*Chưa chắc/);
  assert.match(by('warning')[0].vi, /Đừng uống nước sông bị mặn.*đậy kín.*muỗi.*em nhỏ/); assert.match(by('warning')[0].en, /Do not drink.*covered.*mosquitoes.*small children/);
  assert.match(S.apply.mission.vi, /đừng uống/);
  assert.doesNotMatch(words(lesson), /SGK|sách giáo khoa/i);
  // Title and summary leave the open questions open.
  assert.doesNotMatch(lesson.summary.vi, /biển|triều|muối|bay hơi|đun|đậy/);
  assert.doesNotMatch(S.hook.scenario.vi + S.hook.figure.alt.vi, /triều|nước biển/);
  const raw = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8'), src = raw.slice(0, raw.indexOf('(function (root)'));
  ['baodongkhoi.vn', 'sofri.org.vn', 'baovinhlong.com.vn', 'mard.gov.vn', 'oceanservice.noaa.gov', 'usgs.gov', 'michigan.gov', 'fao.org', 'khuyennongvn.gov.vn', 'hanoicdc.gov.vn', 'unicef.org', '2026-12-26', 'giả sử'].forEach((x) => assert.ok(src.includes(x), x));
});

/* ===== Answers and pictures ===== */
/** Highest salinity advised by the Ben Tre agriculture department, 2022 (coconut: the level it recommends for long salty seasons). */
const LIMIT = { rambutan: 0.3, durian: 0.3, longan: 1, banana: 1, pomelo: 1, rice: 1, mango: 3, soursop: 3, coconut: 2 };
const num = (s) => +s.replace(',', '.');
test(ID + ': p2 recomputed from the prompt; the named slips are the real slips', () => {
  const n = Q['c8sw-p2'], m = n.prompt.vi.match(/(\d+) kg nước tưới có độ mặn ([\d,]+)‰\. Suốt (\d+) ngày/), kg = +m[1], s = num(m[2]), days = +m[3];
  const day = kg * 1000 * s / 1000;
  assert.equal(n.answer, day * days);
  assert.deepEqual(n.commonErrors.map((e) => e.value), [day, kg * 1000 * s / 100 * days, n.answer / 1000]);
  assert.ok(n.explain.vi.includes('40 · 1,5 = 60') && n.explain.vi.includes('30 · 60 = 1 800') && n.explain.en.includes('30 · 60 = 1,800'));
});
test(ID + ': c1, c2, p3, p5, p6 agree with the numbers', () => {
  const c1 = Q['c8sw-c1'].prompt.vi, pm = num(c1.match(/([\d,]+)%/)[1]) * 10, gate = num(c1.match(/vượt ([\d,]+)‰/)[1]);
  assert.ok(pm > gate); assert.ok(H.right(Q['c8sw-c1'], 'vi').includes(String(pm).replace('.', ',') + '‰'));
  const c2 = Q['c8sw-c2'].prompt.vi; assert.ok(num(c2.match(/được ([\d,]+)‰/)[1]) > LIMIT.pomelo); assert.ok(c2.includes('dưới ' + LIMIT.pomelo + '‰'));
  // p3: 100 kg at 2 parts per thousand + 100 kg of rain: same grams, half the salinity.
  const g = 100000 * 2 / 1000; assert.equal(g / 200000 * 1000, 1);
  // p5: pond fits durian, canal fits coconut only, and the smallest share of canal water that spoils the mixture is small.
  const alt = Q['c8sw-p5'].figure.alt.vi, v = Array.from(alt.matchAll(/([\d,]+)‰/g), (m) => num(m[1])); assert.deepEqual(v, [0.2, 1.8, LIMIT.durian, LIMIT.coconut]);
  assert.ok(v[0] < v[2] && v[1] > v[2] && v[1] < v[3]); assert.ok((v[2] - v[0]) / (v[1] - v[0]) < 0.1);
  H.svgWords(Q['c8sw-p5'].figure.svg, 'vi').split(' · ').forEach((t) => { const x = t.match(/([\d,]+)‰/); if (x) assert.ok(v.includes(num(x[1])), t); });
  // p6: losing only a fifth of the water takes 0.8 to the limit of 1.
  assert.ok(Math.abs(0.8 / (1 - 0.2) - 1) < 1e-9); assert.match(Q['c8sw-p6'].prompt.vi, /0,8‰.*dưới 1‰/);
});
test(ID + ': a2, the lowest bar among the days the pond lasts; bars are to scale', () => {
  const q2 = Q['c8sw-a2'], last = +q2.prompt.vi.match(/cho (\d) ngày/)[1], days = Array.from(q2.figure.alt.vi.matchAll(/\d,\d/g), (m) => num(m[0]));
  assert.equal(days.length, 6); const ok = days.slice(0, last), best = ok.indexOf(Math.min(...ok)) + 1;
  assert.equal(H.right(q2, 'vi'), 'Ngày ' + best); assert.ok(Math.min(...days) < Math.min(...ok), 'the freshest day of all comes too late');
  const bars = Array.from(q2.figure.svg.matchAll(/class="day"[^>]*height="([\d.]+)"/g), (m) => +m[1]); days.forEach((d, i) => assert.ok(Math.abs(bars[i] / d - 60) < 1e-6));
});
test(ID + ': p4, the order goes from the forecast to measuring while pumping', () => {
  const o = Q['c8sw-p4'].items.map((i) => i.text.vi); assert.equal(o.length, 5);
  [/bản tin/, /đợi nước ròng/, /^Đo nước/, /bắt đầu bơm/, /^Đang bơm/].forEach((re, i) => assert.match(o[i], re));
});
test(ID + ': pictures say what the text says', () => {
  const salt = (s) => count(s, 'class="salt"'), waters = (s) => Array.from(s.matchAll(/class="water"[^>]*height="([\d.]+)"/g), (m) => +m[1]);
  const [dil, dry] = [chain[5].svg, chain[6].svg]; assert.equal(salt(dil), 16); assert.equal(salt(dry), 16);
  assert.ok(waters(dil)[1] > waters(dil)[0]); assert.ok(waters(dry)[1] < waters(dry)[0]);
  const bars = Array.from(chain[1].svg.matchAll(/class="bar"[^>]*height="([\d.]+)"/g), (m) => +m[1]); assert.deepEqual(bars.map((b) => b / 4), [1, 4, 35]);
  const lim = Array.from(chain[8].svg.matchAll(/class="limit"[^>]*? width="([\d.]+)"/g), (m) => +m[1] / 50); assert.deepEqual(lim, [LIMIT.rambutan, LIMIT.rice, LIMIT.mango]);
  const edge = (s) => +s.match(/class="fresh" x="(\d+)"/)[1]; assert.ok(edge(chain[3].svg) > 200 && edge(chain[4].svg) < 200, 'salt goes further in at high tide');
  assert.equal(count(chain[10].svg, 'gate-shut'), 1); assert.equal(count(chain[11].svg, 'class="lid"'), 1);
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
  assert.doesNotMatch(Q['c8sw-p1'].figure.svg, /class="salt"/); assert.doesNotMatch(Q['c8sw-p1'].figure.alt.vi, /ngọt|mặn hơn/);
});

/* ===== Widget ===== */
const TASKS = ['c8sw-t1', 'c8sw-t2'];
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
  [[M.MIX, M.MOVE, ['down', 'same', 'up']], [M.FIELD, M.CARE, ['go', 'test', 'wait']]].forEach(([cases, set, keys]) => {
    cases.forEach((c) => { assert.deepEqual(c.keys.slice().sort(), keys); assert.equal(c.keys[c.answer], c.cause); assert.deepEqual(c.opts[c.answer], set[c.cause]); });
    keys.forEach((k) => assert.equal(cases.filter((c) => c.cause === k).length, 2));
  });
  // Dots for each unit of water height: more, fewer or as many as the 8 in 50 at the start.
  M.MIX.forEach((c) => { const r = (c.more[0] / c.more[1]) / (8 / 50); assert.equal(c.cause, Math.abs(r - 1) < 0.01 ? 'same' : r > 1 ? 'up' : 'down', c.id); });
  M.FIELD.forEach((c) => {
    const [crop, max, now] = c.more, said = Array.from(c.ask.vi.matchAll(/([\d,]+)‰/g), (m) => num(m[1]));
    assert.equal(max, LIMIT[crop], c.id); assert.equal(said[0], max);
    assert.equal(c.cause, now === null ? 'test' : now < max ? 'go' : 'wait', c.id);
    if (now !== null) assert.equal(said[1], now); else assert.match(c.ask.vi, /tuần trước|lên lưỡi/);
  });
});

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="found"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); const found = w.svg().split('class="found"')[1];
    assert.ok(found.startsWith(' data-cause="' + c.cause + '"'));
    if (gi) assert.ok(found.includes({ go: 'class="drop"', wait: 'gate-shut', test: 'class="screen"' }[c.cause]), c.id);
    else assert.equal(count(found, 'class="salt"'), c.more[0], c.id);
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
  H.checkSeenBefore(lesson, states(), 'c8sw-c1');
  const learn = (words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states())).toLowerCase();
  ['chưng cất', 'ngưng tụ', 'sầu riêng', 'bưởi', 'gió chướng', 'tháo nước', 'ao rộng', 'nông thay', 'dự báo', 'bơm'].forEach((x) => assert.ok(!new RegExp('(^|[^\\p{L}])' + x + '([^\\p{L}]|$)', 'u').test(learn), x));
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
