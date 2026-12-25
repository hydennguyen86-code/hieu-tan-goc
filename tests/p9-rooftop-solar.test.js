'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p9-rooftop-solar';
const H = require('./lesson-rules')(ID);

const lesson = H.readLesson(), Q = H.questions(lesson), S = lesson.steps;
const PLACES = { 'p9rs-w1': 1, 'p9rs-p2': 1, 'p9rs-p3': 1, 'p9rs-p5': 1, 'p9rs-p6': 1, 'p9rs-a1': 2, 'p9rs-a2': 0, 'p9rs-a3': 0, 'p9rs-a4': 0 };
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const callouts = S.why.blocks.filter((b) => b.type === 'callout');
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const near = (a, b, e = 0.06) => assert.ok(Math.abs(a - b) <= e, a + ' ~ ' + b);
const rects = (svg, cls) => Array.from(svg.matchAll(new RegExp('<rect[^>]*' + cls + '[^>]*>', 'g')), (m) => m[0]);
const wd = (r) => +H.attr(r, 'width'), xOf = (r) => +H.attr(r, 'x');
/* EVN, theoretical monthly PVout 2026, kWh/kWp, January to December (typed again from the table, not read from the lesson) */
const EVN = {
  'Thái Nguyên': [51, 36, 51, 65, 101, 102, 119, 105, 104, 91, 78, 60], 'Cao Bằng': [57, 54, 62, 77, 108, 115, 115, 114, 110, 98, 86, 69], 'Lào Cai': [89, 92, 104, 111, 120, 113, 114, 108, 101, 92, 91, 88],
  'Điện Biên': [110, 112, 129, 133, 139, 112, 123, 118, 123, 117, 111, 104], 'Bắc Ninh': [47, 35, 49, 63, 98, 100, 108, 102, 95, 89, 75, 55], 'Quảng Ninh': [55, 43, 57, 69, 98, 102, 109, 105, 100, 95, 81, 63],
  'Hà Nội': [44, 33, 47, 63, 100, 105, 110, 104, 96, 85, 73, 52], 'Hưng Yên': [45, 31, 45, 62, 99, 106, 109, 103, 93, 84, 72, 52], 'Thanh Hoá': [64, 45, 61, 80, 123, 129, 132, 115, 107, 90, 82, 66],
  'Hà Tĩnh': [80, 62, 84, 118, 121, 133, 123, 120, 101, 77, 69, 64], 'Huế': [93, 83, 99, 116, 131, 135, 119, 135, 106, 89, 88, 84], 'Đà Nẵng': [97, 86, 113, 131, 144, 139, 125, 139, 120, 95, 95, 86],
  'Gia Lai': [120, 116, 138, 150, 143, 133, 119, 141, 119, 113, 106, 98], 'Khánh Hoà': [111, 115, 146, 152, 155, 152, 145, 153, 135, 117, 100, 94], 'Lâm Đồng': [139, 139, 161, 152, 142, 129, 118, 130, 115, 121, 117, 120],
  'TP.HCM': [119, 110, 132, 126, 133, 120, 115, 123, 106, 116, 112, 114], 'Cần Thơ': [111, 108, 121, 121, 118, 103, 99, 106, 94, 97, 97, 102], 'Cà Mau': [109, 104, 117, 120, 119, 99, 96, 100, 90, 97, 95, 101]
};
const year = (p) => EVN[p].reduce((a, b) => a + b, 0);

/* ===== Lesson data ===== */
test(ID + ': version 2, valid, right options in their fixed places, balanced lengths, short lines', () => {
  assert.equal(lesson.version, 2);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.hook.answer, 2); assert.equal(S.hook.options.length, 4);
  assert.equal(S.practice.questions.length, 6); assert.equal(S.apply.questions.length, 4);
  callouts.forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60, 'reveal ' + H.wordCount(S.hook.reveal[l])); S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); });
  assert.equal(callouts.filter((b) => b.kind === 'myth').length, 2);
  assert.equal(callouts.filter((b) => b.kind === 'warning').length, 1);
  assert.deepEqual(S.summary.links.map((l) => l.lesson), ['p9-electric-power', 'm9-inequalities']);
});

test(ID + ': province numbers agree with the EVN table', () => {
  assert.deepEqual(['Lâm Đồng', 'Điện Biên', 'TP.HCM', 'Cần Thơ', 'Bắc Ninh', 'Hà Nội'].map(year), [1583, 1431, 1426, 1277, 916, 912]);
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]);
    assert.ok(n('p9rs-p1').includes(year('TP.HCM'))); assert.ok(n('p9rs-a4').includes(year('Lâm Đồng')) && Math.max(...Object.keys(EVN).map(year)) === year('Lâm Đồng'));
    assert.ok([EVN['Thanh Hoá'][5], EVN['Thanh Hoá'][1]].every((x) => n('p9rs-w1').includes(x)));
    const b = EVN['Bắc Ninh']; assert.equal(Math.min(...b), b[1]); assert.ok([b[1], b[6], Math.round(year('Bắc Ninh') / 12)].every((x) => n('p9rs-a1').includes(x)));
    assert.ok(H.numbersIn(chain[2].text[l]).includes(year('Cần Thơ'))); near(year('Cần Thơ') / 365, 3.5, 0.005);
    ['Lâm Đồng', 'Hà Nội'].forEach((p) => assert.ok(H.numbersIn(S.review.cards[1].back[l]).includes(+(year(p) / 365).toFixed(1)), p));
  });
  const nums = Array.from(Q['p9rs-p3'].figure.svg.matchAll(/>(\d+)<\/text>/g), (m) => +m[1]);
  const t = ['Lâm Đồng', 'Điện Biên', 'TP.HCM', 'Hà Nội'].map((p) => [EVN[p][1], EVN[p][6]]);
  assert.deepEqual(nums, t.flat());
  /* p3: only the second sentence is true */
  const gap = t.map(([a, b]) => Math.abs(a - b)); assert.equal(Math.max(...gap), gap[3]); assert.equal(gap.filter((g) => g === gap[3]).length, 1);
  assert.ok(!t.every(([a, b]) => b > a)); assert.ok(t[1][0] > t[2][0], 'Dien Bien is not low'); assert.ok(t[3][0] / t[0][0] < 0.3, 'not half');
  /* hook: below 3 kWh and below half of 6.6; the best month of the city stays below too */
  const daily = 0.55 * year('TP.HCM') / 365; assert.ok(daily < 3 && daily < 6.6 / 2 && 0.55 * Math.max(...EVN['TP.HCM']) / 28 < 3);
});

test(ID + ': answers worked out again from the prompts', () => {
  ['vi', 'en'].forEach((l) => {
    const n = (id) => H.numbersIn(Q[id].prompt[l]), opt = (id) => Q[id].options.map((o) => H.numbersIn(o.text[l])[0]);
    near(0.55 * 12, 6.6, 1e-9);
    assert.equal(+(1426 / 365).toFixed(1), Q['p9rs-p1'].answer); assert.equal(Q['p9rs-p1'].answer, 3.9);
    const [wp, y] = n('p9rs-p4'); near(wp / 1000 * y, Q['p9rs-p4'].answer, 1e-9); assert.equal(Q['p9rs-p4'].answer, 2.15); assert.ok(wp / 1000 * y * 12 > 20, 'the unused 12 h gives a very different number');
    const p2 = n('p9rs-p2'), W = 400, k = 0.35, hot = 65; assert.ok([400, 0.35, 25, 1, 1000, 65].every((v) => p2.includes(v)), String(p2));
    const loss = k / 100 * (hot - 25); assert.deepEqual(opt('p9rs-p2').map(Math.round), [W * (1 + loss), W * (1 - loss), W, W - 100 * loss].map(Math.round));
    const [need, per] = n('p9rs-p6'); near(need / per, 4.2, 1e-9); assert.ok(4 * per < need && 5 * per >= need);
    const a1 = n('p9rs-a1'), size = a1[a1.length - 1]; assert.equal(size, 0.5);
    const cnt = (v) => Math.ceil(150 / (size * v)); assert.deepEqual(opt('p9rs-a1'), [cnt(76), cnt(108), cnt(35), cnt(35) - 1]);
    near(129 / 30, 4.3, 0.001); near(45 / 28, 1.6, 0.01);
  });
  /* p5: three equal groups, one covered cell */
  const f = Q['p9rs-p5'].figure.svg; assert.equal(rects(f, 'class="group"').length, 3); assert.equal((f.match(/class="cell( dark)?"/g) || []).length, 60); assert.equal((f.match(/class="cell dark"/g) || []).length, 1); assert.equal((f.match(/class="leaf"/g) || []).length, 1);
  /* a2: both places lose the same time, but not the same energy */
  const g = Q['p9rs-a2'].figure.svg, sh = rects(g, 'class="shade"').map((r) => [6 + (xOf(r) - 56) / 26, wd(r) / 26]);
  assert.deepEqual(sh, [[6, 1], [17, 1], [11, 2]]); rects(g, 'class="day"').forEach((r) => assert.equal(wd(r), 26 * 12));
  const e = (a, b) => { let s = 0; for (let t = a; t < b; t += 0.01) s += Math.sin(Math.PI * (t - 6) / 12); return s; }; assert.ok(e(6, 7) + e(17, 18) < e(11, 13) / 5);
});

test(ID + ': units, safety and sources', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'lesson.js'), 'utf8').slice(0, 4200);
  ['364/EVN-KDMBD', 'en.evn.com.vn', 'vietnamnet.vn', 'pveducation.org', 'psu.edu', 'ohioline.osu.edu', '2026-12-25'].forEach((s) => assert.ok(src.includes(s), s));
  assert.match(callouts.find((b) => b.kind === 'warning').text.vi, /Còn nắng.*còn điện.*ngắt cầu dao.*Đừng trèo mái.*đừng chạm dây.*thợ/);
  assert.match(S.apply.mission.vi, /đứng dưới đất.*Không trèo mái, không nhìn thẳng vào Mặt Trời/); assert.match(S.apply.mission.en, /on the ground.*Do not climb the roof or look straight at the Sun/);
  assert.match(callouts.find((b) => b.kind === 'tip').text.vi, /Giờ nắng đỉnh đo ánh sáng.*Sản lượng riêng đo điện/);
  assert.equal(Q['p9rs-p1'].unit.vi, 'kWh/kWp/ngày'); assert.equal(Q['p9rs-p4'].unit.vi, 'kWh/ngày');
  const text = JSON.stringify(Object.assign({}, lesson, { videos: [] }), (k, v) => (k === 'svg' ? undefined : v));
  assert.doesNotMatch(text, /giờ nắng tương đương|equivalent (peak )?sun hours|NREL|SGK|Chính xác!|\bem\b|đồng\/kWh/);
});

test(ID + ': wrong-option feedback, wrongFeedback do not print the answer', () => {
  Object.values(Q).forEach((q) => ['vi', 'en'].forEach((l) => {
    if (q.options) q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]));
    if (q.wrongFeedback) assert.ok(!H.numbersIn(q.wrongFeedback[l]).includes(q.answer), q.id);
  }));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  figs.forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': what the figures draw is true', () => {
  const [, day, , , count, heat, series, bypass] = chain.map((c) => c.svg);
  const p = day.match(/class="power" points="([^"]+)"/)[1].split(' ').map((s) => s.split(',').map(Number));
  assert.equal(p[0][0], 50); assert.equal(p[p.length - 1][0], 346); p.forEach(([, y]) => assert.ok(y > 76 && y <= 186, 'below the label value'));
  const top = p.reduce((a, b) => (b[1] < a[1] ? b : a)); near(top[0], 198, 8);
  const at = (h) => p.find(([x]) => Math.abs(x - (50 + 296 * (h - 6) / 12)) < 0.1)[1]; assert.ok(at(14.5) > at(13.5) + 20 && at(14.5) > at(15.5) + 10, 'the cloud'); near(at(8), 186 - 110 * 0.86 * Math.pow(0.5, 1.3), 0.2);
  const u = rects(count, 'class="unit"'); assert.equal(u.length, 13); u.forEach((r) => assert.equal(wd(r), 40));
  assert.ok(50 + 6 * 40 < 310 && 50 + 7 * 40 > 310 && 50 + 13 * 20 === 310);
  const w = rects(heat, 'class="watt"').map((r) => +H.attr(r, 'height')); assert.equal(w[0], 100); near(w[1], 100 * (1 - 0.0035 * 30), 0.06);
  assert.deepEqual([series, bypass].map((s) => [(s.match(/class="cell( dark)?"/g) || []).length, (s.match(/class="cell dark"/g) || []).length]), [[5, 1], [6, 1]]);
});

/* ===== Widget ===== */
const TASKS = ['size-lam-dong', 'size-hcm'];
const model = () => H.mount().model;
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': pure model keeps its first version', () => {
  const m = model(), roof = (city, panels) => m.evaluateRoof({ city, panels });
  [['lamdong', 6], ['hcm', 7], ['hanoi', 11]].forEach(([c, n]) => { assert.equal(roof(c, n - 1).met, false); assert.equal(roof(c, n).met, true); assert.equal(roof(c, n).minNeeded, n); });
  assert.equal(roof('hanoi', 10).monthly, 299.8);
  assert.equal(m.stepPanels({ city: 'hcm', panels: 12 }, 1).panels, 12); assert.equal(m.stepPanels({ city: 'hcm', panels: 1 }, -1).panels, 1);
  assert.deepEqual(plainCopy(m.getTaskStates({ city: 'hanoi', panels: 11 })), { 'size-lam-dong': false, 'size-hcm': true });
});

test(ID + ': all twelve answers worked out again; pictures to scale and only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model), seen = (p) => EVN[p.vi][p.month - 1];
  M.NEEDS.forEach((c) => { assert.equal(c.at.y, seen(c.at), c.id); const n = Math.ceil(c.need / (0.4 * c.at.y)); assert.equal(c.counts[c.answer], n, c.id); assert.notEqual(c.need % (0.4 * c.at.y), 0); assert.deepEqual(c.counts.slice().sort((a, b) => a - b), c.counts); });
  M.PAIRS.forEach((c) => { [c.a, c.b].forEach((d) => assert.equal(d.at.y, seen(d.at), c.id)); const A = c.a.kwp * c.a.at.y, B = c.b.kwp * c.b.at.y; assert.equal(c.answer, A > B ? 0 : B > A ? 1 : 2, c.id); assert.ok(A === B || Math.abs(A - B) / Math.max(A, B) > 0.08, c.id + ' clear'); });
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => { press(w, 'case', i); assert.match(w.svg(), /class="blank"/); assert.doesNotMatch(w.svg(), /class="(unit|energy|fits|short)"/); assert.ok(!w.says('vi').includes(w.model.why(c).vi)); });
  });
  assert.deepEqual(w.calls, [], 'opening questions does nothing');
  M.GAMES.forEach((g, gi) => {
    press(w, 'mode', gi);
    g.cases.forEach((c, i) => {
      guess(w, i, c.answer); const s = w.svg(); assert.doesNotMatch(s, /class="blank"/); assert.ok(w.says('vi').includes(w.model.why(c).vi));
      if (!gi) {
        c.counts.forEach((n) => { const u = rects(s, 'data-row="' + n + '"'); assert.equal(u.length, n); near(xOf(u[n - 1]) + wd(u[n - 1]), 56 + 200 * n * 0.4 * c.at.y / c.need, 0.1); });
        assert.equal((s.match(/class="fits"/g) || []).length, c.counts.filter((n) => n * 0.4 * c.at.y >= c.need).length); return;
      }
      [c.a, c.b].forEach((d, k) => { assert.equal(rects(s, 'data-side="' + 'AB'[k] + '"').length, d.kwp); near(wd(rects(s, 'class="energy"')[k]) / 0.28, d.kwp * d.at.y, 0.2); });
    });
  });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.forEach((t, i) => { assert.equal(t.id, TASKS[i]); assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the question; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    /* right ones are kept when the rest opens again */
    w = H.mount(); press(w, 'mode', g); guess(w, 0, a[0]); [1, 2, 3, 4, 5].forEach((c) => guess(w, c, (a[c] + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'ok'); assert.deepEqual(w.calls, []);
    [5, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => {
    [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
      assert.deepEqual(w.calls, [], cases + ' / ' + beat);
    });
    [[0, 1, 2], [2, 1, 0]].forEach((picks) => {
      const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
      assert.deepEqual(w.calls, [], 'every button once');
    });
  });
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'p9rs-a1');
});

test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const L = a.length, P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length), L ? 0 : NaN); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED)); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
  assert.notDeepEqual(answers(0), answers(1));
});
