'use strict';
/* p8-lightning: numbers recomputed, charges and paths in the pictures counted, safety lines pinned, widget played with real presses, nothing answered before its question. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-lightning';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
/* Numbers use no-break spaces so a value never splits across lines; the rules below read them as plain spaces. */
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const model = KL.widgets[ID + '/storm-lab'].model, plainCopy = (x) => JSON.parse(JSON.stringify(x));
const PLACES = { 'p8li-c1': 1, 'p8li-c2': 2, 'p8li-p1': 0, 'p8li-p3': 2, 'p8li-p5': 1, 'p8li-a1': 0, 'p8li-a2': 1 };
const chains = S.why.blocks.filter((b) => b.type === 'chain').map((b) => b.items), callouts = (k) => S.why.blocks.filter((b) => b.kind === k);
const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;

test('schema, version, ids, hook, limits', () => {
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 1);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((x) => 'p8li-' + x));
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.equal(S.hook.answer, 1); assert.equal(S.hook.options.length, 3);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, l); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  S.why.blocks.filter((b) => b.question).forEach((b) => assert.ok(H.wordCount(b.question.prompt.vi) <= 35, b.question.id));
  assert.equal(callouts('myth').length, 3); assert.equal(S.review.cards.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['p8-charges', 'p7-sound']);
});

test('numeric answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const [full, takes, gain] = H.numbersIn(Q['p8li-p2'].prompt[l]), a = Q['p8li-p2'];
    let charge = full - takes, min = 0; while (charge < full) { charge += gain; min++; }
    assert.equal(min, a.answer); assert.deepEqual(a.commonErrors.map((e) => e.value), [full / gain, (full - takes) / gain]);
    const t = [...Q['p8li-p4'].prompt[l].matchAll(/(\d+):(\d\d)/g)].map((m) => 60 * m[1] + Number(m[2])), now = t.pop(), wait = Number(callouts('warning')[0].text[l].match(/30/)[0]);
    assert.equal(t.length, 3); assert.equal(Math.max(...t) + wait - now, Q['p8li-p4'].answer);
    assert.deepEqual(Q['p8li-p4'].commonErrors.map((e) => e.value), [t[1] + wait - now, wait], 'counting from the thunder before, counting from now');
  });
  assert.match(Q['p8li-p2'].explain.vi, /90 − 40 = 50.*40 : 5 = 8/); assert.match(Q['p8li-p4'].explain.vi, /16:06/);
});
test('pictures: charges counted, alt text agrees', () => {
  const [ , cloud, hold] = chains[0], [ground, strike] = chains[1];
  assert.deepEqual([count(cloud.svg, 'plus'), count(cloud.svg, 'minus')], H.numbersIn(cloud.alt.vi)); assert.ok(count(hold.svg, 'minus') > 0 && !count(hold.svg, 'plus'));
  assert.deepEqual([count(ground.svg, 'minus'), count(ground.svg, 'plus')], H.numbersIn(ground.alt.vi)); assert.equal(count(strike.svg, 'bolt'), 1);
  const field = Q['p8li-c1'].figure; assert.equal(count(field.svg, 'minus'), H.numbersIn(field.alt.vi)[0]); assert.equal(count(field.svg, 'plus'), 0, 'c1 must not show the answer');
  /* p1: three rows, same amounts, same distances; only the right row has opposite signs */
  const discs = [...Q['p8li-p1'].figure.svg.matchAll(/class="(plus|minus)" cx="(\d+)" cy="(\d+)"/g)].map((m) => ({ s: m[1], x: +m[2], y: +m[3] }));
  const rows = [...new Set(discs.map((d) => d.y))].sort((a, b) => a - b).map((y) => discs.filter((d) => d.y === y));
  assert.equal(rows.length, 3); rows.forEach((r) => assert.deepEqual(r.map((d) => d.x), rows[0].map((d) => d.x)));
  assert.deepEqual(rows.map((r) => r[0].s !== r[5].s), Q['p8li-p1'].options.map((o) => !!o.correct));
  assert.doesNotMatch(Q['p8li-p6'].figure.svg + Q['p8li-a1'].figure.svg, /class="bolt"/);
});
test('safety: what the lesson must say and must never say', () => {
  const w = callouts('warning'); assert.equal(w.length, 1);
  assert.match(w[0].text.vi, /Nghe sấm là vào chỗ trú ngay.*30 phút sau tiếng sấm cuối cùng.*Không bao giờ làm thí nghiệm/); assert.match(w[0].text.en, /30 minutes after the last thunder.*Never experiment/);
  const [tyre, crouch, phone] = callouts('myth').map((c) => c.text.vi);
  assert.match(tyre, /lốp cao su\? Không.*Vỏ kim loại/); assert.match(crouch, /Ngồi xổm hay nằm xuống là an toàn\? Không.*chỗ trú thật/); assert.match(phone, /hút sét\? Không.*115 thì cứ gọi/);
  assert.match(chains[3][1].text.vi, /Rút phích trước cơn dông, đừng rút lúc đang có sét/);
  assert.match(H.right(Q['p8li-a2'], 'vi'), /người lớn.*115/); assert.match(Q['p8li-a2'].explain.vi, /ép tim nếu cần.*ở trong nhà gọi 115.*đi viện/);
  assert.match(S.review.cards[4].back.vi, /^Không\. .*115/); assert.match(S.apply.mission.vi, /ngày trời đẹp/);
  const text = JSON.stringify(lesson, (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /Leyden|thả diều|Chính xác!|hãy ngồi xổm|squat/i);
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4200);
  ['phongchongthientai.mard.gov.vn', 'weather.gov/safety', 'cdc.gov/lightning', 'suckhoedoisong.vn', 'dir.ca.gov', '2026-12-26'].forEach((s) => assert.ok(src.includes(s), s));
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [1, 0, 0, 2, 2, 1]], TASKS = ['p8li-t1', 'p8li-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const play = (w, g, i, p) => { press(w, 'case' + g, i); press(w, 'pick' + g, p); };
const open = (g, edit) => { const w = H.mount(edit); press(w, 'mode', g); return w; };
const done = (w) => [...new Set(w.calls)];

test('widget: right places follow from the numbers and from the pictures', () => {
  model.GAPS.forEach((c, i) => {
    const sparks = c.rows.map(([charge, air]) => charge > 2 * air); assert.equal(sparks.filter(Boolean).length, 1, c.id); assert.ok(c.rows.every(([charge, air]) => charge !== 2 * air));
    assert.equal(sparks.indexOf(true), OK[0][i], c.id); assert.deepEqual(plainCopy(c.order), ['r0', 'r1', 'r2']);
    const svg = model.GAMES[0].draw(c, false); assert.equal(count(svg, 'air'), c.rows.reduce((n, r) => n + r[1], 0));
    assert.deepEqual([...svg.matchAll(/−(\d)</g)].map((m) => +m[1]), plainCopy(c.rows.map((r) => r[0])));
  });
  /* neither "most charge" nor "shortest gap" is enough */
  const pickBy = (f) => model.GAPS.filter((c, i) => { const v = c.rows.map(f), m = Math.max(...v); return v.filter((x) => x === m).length === 1 && v.indexOf(m) === OK[0][i]; }).length;
  assert.ok(pickBy((r) => r[0]) < model.NEED); assert.ok(pickBy((r) => -r[1]) < model.NEED);
  model.WAYS.forEach((c, i) => { assert.equal(c.order.indexOf(c.way), OK[1][i], c.id); assert.equal(new Set(c.order).size, 3); });
});
test('widget: nothing done and no result before the guess; the picture follows the result', () => {
  [0, 1].forEach((g) => {
    const w = open(g), mark = g ? /data-path=/ : /data-spark=/;
    model.GAMES[g].list.forEach((c, i) => { press(w, 'case' + g, i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), mark); });
    assert.deepEqual(w.calls, []);
    model.GAMES[g].list.forEach((c, i) => {
      play(w, g, i, OK[g][i]); assert.ok(w.says('vi').includes(c.why.vi));
      assert.match(w.svg(), g ? new RegExp('data-path="' + c.way + '"') : new RegExp('data-spark="' + OK[0][i] + '"'));
    });
  });
});
test('widget: tasks as written; a wrong guess waits for a new right one, never gets stuck', () => {
  S.explore.tasks.slice(0, 2).forEach((t, g) => { assert.match(t.text.vi, /đoán đúng ngay lần đầu 4/); assert.ok(t.text.vi.includes(model.GAMES[g].name.vi) && t.text.en.includes(model.GAMES[g].name.en)); });
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    let w = open(g); [0, 1, 2].forEach((i) => play(w, g, i, ok[i])); play(w, g, 0, ok[0]); assert.deepEqual(w.calls, []); play(w, g, 3, ok[3]); assert.deepEqual(done(w), [TASKS[g]]);
    w = open(g); play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); play(w, g, 0, ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(find(w, 'case' + g, 0).getAttribute('data-mark'), 'lock');
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, 'case' + g, 0).getAttribute('data-mark'), '');
    w = open(g); ok.forEach((_, i) => play(w, g, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(w.calls, []);
    const before = w.buttons(); ok.forEach((p, i) => play(w, g, i, p)); assert.deepEqual(done(w), [TASKS[g]]); w.buttons().forEach((b, i) => assert.equal(b, before[i]));
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  [0, 1].forEach((g) => {
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, 'case' + g, i); all.forEach((p) => press(w, 'pick' + g, p)); }); assert.deepEqual(w.calls, []); });
    const list = model.GAMES[g].list; Object.keys(model.GAMES[g].labels).forEach((k) => { const w = open(g); list.forEach((c, i) => play(w, g, i, Math.max(0, c.order.indexOf(k)))); assert.deepEqual(w.calls, [], k); });
  });
  const w = open(0, (s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(w, 'case0', i); [0, 1, 2].forEach((p) => press(w, 'pick0', p)); }); assert.ok(w.calls.length, 'negative: a file that never locks');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < model.NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
    press(w, 'case' + g, i); snap(); press(w, 'pick' + g, p); snap();
  }));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S), bad = []; assert.ok(figs.length >= 26);
  figs.concat(states().map((s, i) => ['widget state ' + i, s.svg])).forEach((f) => { try { H.checkRule91Svg(f[1], f[0]); } catch (e) { bad.push(e.message); } });
  assert.deepEqual(bad, []);
});
test('nothing seen before its question; what later questions ask stays out of the learning part', () => {
  H.checkSeenBefore(lesson, states(), 'p8li-p5');
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/trực thăng|helicopter|xe bồn|tanker|petrol|xăng|máng nước|gutter|còn điện|still charged|như đồng|copper|xe máy|motorbike|lán|leaf hut/i); assert.equal(hit && hit[0], null);
  const early = words([S.hook, S.explore, S.why.blocks.slice(0, S.why.blocks.findIndex((b) => b.question && b.question.id === 'p8li-c2')).filter((b) => !b.question)]) + words(states().map((s) => [s.vi, s.en]));
  assert.doesNotMatch(early, /ô tô|\bcar\b/i, 'c2 is met before the car is explained');
});
test('feedback: a wrong option never states the right one; a right one is short', () => {
  Object.values(Q).filter((x) => x.options).forEach((x) => x.options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(x, l))), x.id);
    else { assert.ok(H.wordCount(o.feedback[l]) <= 18, x.id); assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)/); }
  })));
});
test('both languages everywhere, no school-book or lesson codes', () => {
  (function walk(o, at) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string') {
      assert.ok(o.vi.trim() && o.en.trim(), at);
      assert.doesNotMatch(o.en, /[ăđơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i, at); assert.doesNotMatch(o.vi + o.en, /\b(SGK|Bài \d|Lesson \d|textbook)/, at); assert.doesNotMatch(o.vi, /\b[Ee]m\b/, at);
      return;
    }
    Object.keys(o).forEach((k) => walk(o[k], at + '.' + k));
  })(lesson, 'lesson');
});
