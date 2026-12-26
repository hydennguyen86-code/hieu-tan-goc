'use strict';
/* c8-lab-safety v3: safety words, numbers of the questions done again here, figures read back from their SVG, widget played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'c8-lab-safety';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const raw = H.readLesson(), lesson = JSON.parse(JSON.stringify(raw).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['c8-lab-safety/lab-check'].model, chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const ids = (n) => n.map((x) => 'c8ls-' + x), near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, (m || '') + ' ' + a + ' vs ' + b);
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const poly = (svg, part) => svg.match(new RegExp('data-part="' + part + '"[^>]*? points="([^"]+)"'))[1].split(' ').map((p) => p.split(',').map(Number));
const mid = (p) => [0, 1].map((k) => p.reduce((s, v) => s + v[k], 0) / p.length);
/** angle of a needle "M x,y L x,y" from straight up, clockwise, in degrees */
const needles = (svg) => [...svg.matchAll(/data-part="needle"(?: data-max="([\d.]+)")? d="M([\d.]+),([\d.]+)L([\d.]+),([\d.]+)"/g)].map((m) => ({ max: +m[1], a: Math.atan2(m[4] - m[2], m[3] - m[5]) * 180 / Math.PI }));

test('schema, version, hook, ids, links', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(Object.keys(Q), ids(['c1', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2']));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['chemical', true], ['electric', true], ['four', true]]);
  assert.deepEqual(S.review.cards.map((c) => c.id), ids(['r1', 'r2', 'r3', 'r4', 'r5', 'r6'])); assert.equal(lesson.videos.length, 5);
  assert.deepEqual(S.summary.links.map((x) => x.lesson), ['c8-reactions', 'p8-circuits']);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
});
test('hook: the scene before the result; label on the upper side; the reason only in the reveal', () => {
  const pic = S.hook.figure.svg, bottle = pic.match(/<polygon points="([^"]+)"/)[1].split(' ').map((p) => p.split(',').map(Number));
  assert.ok(mid(poly(pic, 'label'))[1] < mid(bottle)[1] - 30, 'label above the middle of the bottle'); assert.doesNotMatch(pic, /data-part="drip"/);
  assert.match(S.hook.scenario.vi, /cô giáo rót/);
  ['vi', 'en'].forEach((l) => { assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); assert.doesNotMatch(words([S.hook.scenario, S.hook.prompt, S.hook.figure], l), /giọt|ướt|mờ|drip|drop|wet/i); });
});
test('safety words: only the teacher, no tasting, no sniffing, no mixing back, skin, eyes, water near 220 V', () => {
  const warn = S.why.blocks.filter((b) => b.kind === 'warning').map((b) => b.text), all = { vi: warn.map((w) => w.vi).join(' '), en: warn.map((w) => w.en).join(' ') }; assert.equal(warn.length, 4);
  assert.match(all.vi, /Không tự làm thí nghiệm .*hoá chất, đèn cồn hay điện 220 V ở nhà.*lùi ra, báo thầy cô.*Chỉ thầy cô pha loãng acid: rót từ từ acid vào nước, không ngược lại/);
  assert.match(all.en, /Never experiment at home .*alcohol lamps, or 220 V.*tell the teacher.*Only the teacher dilutes acid: acid slowly into water, never the reverse/);
  const r6 = S.review.cards.find((c) => c.id === 'c8ls-r6').back;
  [all, r6, Q['c8ls-p2'].explain].forEach((t) => {
    assert.match(t.vi, /dưới vòi nước chảy nhiều phút.*mắt: rửa nước sạch ít nhất 15 phút, giữ mi mắt mở, rồi đi khám/); assert.match(t.vi, /thầy cô/);
    assert.match(t.en, /running water for many minutes.*eyes: rinse with clean water for at least 15 minutes, .*eyelids open, then get medical help/); assert.match(t.en, /teacher/);
  });
  assert.match(all.vi, /không tự trung hoà/); assert.match(r6.vi, /chỉ thầy cô rót từ từ acid vào nước, không bao giờ ngược lại/);
  assert.match(items[1].text.vi, /không chạm tay, không nếm, không ngửi/); assert.match(items[2].text.vi, /không đổ lại lọ/); assert.match(items[0].text.vi, /không mở, báo thầy cô/);
  /* nobody is ever told to smell, not even by wafting */
  assert.doesNotMatch(words(S, 'vi'), /phẩy tay|phẩy nhẹ/); assert.doesNotMatch(words(S, 'en'), /waft/i);
  assert.match(Q['c8ls-c1'].prompt.vi, /^Thầy cô/); assert.match(Q['c8ls-c1'].explain.vi, /NaOH chỉ do thầy cô lấy/); assert.match(Q['c8ls-c1'].explain.en, /Only the teacher handles NaOH/);
  assert.match(Q['c8ls-p3'].prompt.vi, /^Thầy cô đun/); assert.match(Q['c8ls-p3'].explain.vi, /Đèn cồn chỉ do thầy cô dùng/);
  const a2 = Q['c8ls-a2']; assert.equal(a2.type, 'open'); assert.equal(a2.points.length, 3);
  assert.match(a2.model.vi, /lùi ra.*gọi thầy cô; thầy cô ngắt điện ở cầu dao trước/); assert.match(a2.model.en, /Step back.*switches off the power at the breaker first/);
  assert.match(a2.points[0].vi, /^Không chạm phích cắm/); assert.match(a2.points[2].vi, /không đổ bồn rửa, không đổ lại lọ/); assert.match(a2.explain.vi, /không chạm vào gì/);
  /* the games: a flame, copper sulfate or zinc only in the teacher's hands; a broken cable is never touched */
  const say = (g, id) => M.GAMES[g].list.find((c) => c.id === id).say.vi.replace(/\u00a0/g, ' ');
  [['take', 'powder'], ['take', 'lump'], ['risk', 'hair'], ['risk', 'vapour'], ['risk', 'mouth']].forEach((x) => assert.match(say(...x), /thầy cô/i, x[1]));
  const cable = M.GAMES.wire.list.find((c) => c.id === 'cable'); assert.match(cable.order[cable.right].vi, /Không chạm, báo thầy cô/);
});
test('learning part: two chains with the check between, each line its own picture', () => {
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'myth', 'warning', 'check', 'chain', 'warning', 'warning', 'warning']);
  assert.deepEqual(chains.map((c) => c.items.length), [3, 4]); assert.equal(new Set(items.map((i) => i.svg)).size, 7);
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('figures of the learning part: signs, tools, clamp at 1/3, poles, needles', () => {
  const [label, haz, left, heat, drop, supply, scale] = items.map((i) => i.svg);
  assert.ok(label.includes('data-sign="corrosive"'), 'concentrated HCl carries the corrosion sign');
  assert.deepEqual([...haz.matchAll(/data-hazard="([^"]+)"/g)].map((m) => m[1]), ['flammable', 'corrosive', 'toxic']);
  ['data-sign="flame"', 'data-sign="corrosive"', 'data-part="bar"', 'data-part="hand"', 'data-sign="skull"'].forEach((k) => assert.equal(haz.split(k).length, 2, k));
  assert.equal((haz.match(/<polygon data-hazard="[a-z]+" [^>]*fill="#ffffff" stroke="#dc2626"/g) || []).length, 3, 'red frame, white field');
  assert.equal((S.summary.keyPoints[2].svg.match(/data-tool="/g) || []).length, 4);
  assert.equal((left.match(/data-part="stray"/g) || []).length, 3); assert.ok(left.includes('data-part="no"'));
  /* the clamp is one third of the way from the mouth to the bottom of the tube, and the mouth is higher than the bottom */
  const t = poly(heat, 'tube'), mouth = mid([t[0], t[5]]), end = mid([t[2], t[3]]), c = mid(poly(heat, 'clamp')), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  near(d(mouth, c) / d(mouth, end), 1 / 3, 0.005); assert.ok(mouth[1] < end[1]);
  const liq = heat.match(/<polygon points="([^"]+)" fill="#7dd3fc"/)[1].split(' ').map((p) => +p.split(',')[1]); near(liq[0], liq[5], 1, 'the liquid stays level');
  const bulbs = [...drop.matchAll(/data-part="bulb"[^>]* rx="(\d+)"/g)].map((m) => +m[1]); assert.ok(bulbs[0] < bulbs[1]); assert.equal(drop.split('data-part="liquid"').length, 2);
  assert.match(supply, /data-pole="plus" cx="212"[^>]*fill="#dc2626"/); assert.match(supply, /data-pole="minus" cx="314"[^>]*fill="#0f172a"/); assert.ok(supply.indexOf('>+<') < supply.indexOf('>–<'));
  const n = needles(scale); assert.deepEqual(n.map((x) => x.max), [0.6, 3]); assert.ok(n[0].a > 60, 'past the last mark'); near(n[1].a, -60 + 120 * 0.8 / 3, 0.1);
});
test('p5 figure: from the red + along the top wire, the LED comes before the resistor', () => {
  const c = Q['c8ls-p5'].figure.svg; assert.ok(c.includes('DC 6 V') && c.includes('data-pole="plus" d="M48,118H64M56,110V126"') && c.includes('data-pole="minus" d="M48,190H64"'));
  const plus = /<circle cx="56" cy="(\d+)" r="15" fill="#dc2626"/.exec(c), minus = /<circle cx="56" cy="(\d+)" r="15" fill="#0f172a"/.exec(c); assert.ok(+plus[1] < +minus[1], '+ on the top wire');
  const led = /<circle cx="(\d+)" cy="220" r="18"/.exec(c), res = /<rect x="(\d+)" y="210" width="54"/.exec(c); assert.ok(+led[1] > +res[1] + 54, 'LED first, then the resistor');
  assert.ok(c.includes('<polygon points="300,213 300,227 288,220"'), 'the LED points along the current, to the left');
});
test('questions: each number worked out from its prompt', () => {
  ['vi', 'en'].forEach((l) => {
    let n = H.numbersIn(Q['c8ls-p6'].prompt[l]); assert.deepEqual(n, [6, 1.5, 0]);
    assert.deepEqual(Q['c8ls-p6'].options.map((o) => H.numbersIn(o.text[l])[0] * n[1] === n[0] && o.text[l].includes('Reset')), [false, true, false]);
    n = H.numbersIn(Q['c8ls-a1'].prompt[l]); assert.deepEqual(n, [6, 3, 15]);
    assert.deepEqual(Q['c8ls-a1'].options.map((o) => H.numbersIn(o.text[l].split(/;|,/).pop()).pop() > n[0]), [false, true, false]);
    assert.deepEqual(H.numbersIn(Q['c8ls-p1'].options[1].text[l]).sort(), [100, 37]); assert.equal(H.numbersIn(Q['c8ls-p1'].options[1].feedback[l]).pop(), 100 - 37);
    const f = H.numbersIn(Q['c8ls-p1'].options[0].feedback[l]); assert.deepEqual(f, [100 + 37, 37, Math.round(3700 / 137)]);
  });
});

/* ===== Widget ===== */
const OK = { take: [1, 0, 0, 2, 2, 1], wire: [0, 2, 2, 1, 1, 0], risk: [2, 0, 0, 1, 1, 2] }, GAMES = Object.keys(OK), TASK = { take: 'chemical', wire: 'electric', risk: 'four' };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'mode', g); return w; }
const done = (w) => Array.from(new Set(w.calls)), nb = (s) => s.replace(/\u00a0/g, ' ');
function states() {
  const out = [];
  GAMES.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = () => out.push({ svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(); press(w, g + '-pick', p); snap();
  }));
  return out;
}
test('widget: right places, three different options, ids', () => {
  GAMES.forEach((g) => {
    const list = Array.from(M.GAMES[g].list); assert.equal(M.GAMES[g].task, TASK[g]); assert.deepEqual(list.map((c) => c.right), OK[g]); assert.equal(new Set(list.map((c) => c.id)).size, 6);
    list.forEach((c) => ['vi', 'en'].forEach((l) => { assert.equal(new Set(Array.from(c.order, (o) => o[l])).size, 3); assert.ok(H.wordCount(c.say[l]) <= 30, c.say[l]); }));
  });
  /* the right option is not the only longest in more than half of the cases */
  ['vi', 'en'].forEach((l) => GAMES.forEach((g) => assert.ok(Array.from(M.GAMES[g].list).filter((c) => c.order.every((o, i) => i === c.right || o[l].length < c.order[c.right][l].length)).length <= 3, g + ' ' + l)));
});
test('widget: nothing done and no result before the guess', () => {
  GAMES.forEach((g) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); assert.doesNotMatch(w.svg(), /data-part="(result|needle)"/); assert.ok(!nb(w.says('vi')).includes(nb(M.GAMES[g].list[i].why.vi))); }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => { assert.match(t.text.vi, /đúng ngay lần đầu 4 câu/); assert.match(t.text.en, /4 cases right on the first guess/); ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('“' + find(H.mount(), 'mode', GAMES[i]).text(l) + '”'))); });
  GAMES.forEach((g) => {
    const w = open(g);
    [0, 1, 2].forEach((i) => play(w, g, i, OK[g][i])); play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, 3, OK[g][3]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  GAMES.forEach((g) => {
    const w = open(g), ok = OK[g], bad = (i) => (ok[i] + 1) % 3;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    play(w, g, 2, bad(2)); [0, 3, 4, 5].forEach((i) => play(w, g, i, ok[i])); assert.equal(find(w, g + '-case', 1).getAttribute('data-mark'), 'ok');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  GAMES.forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  GAMES.forEach((g) => assert.ok(most(OK[g], 3) < M.NEED, g)); assert.equal(new Set(GAMES.map((g) => OK[g].join(''))).size, 3); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: pictures agree with the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('take'); const before = w.buttons(), pics = {};
  GAMES.forEach((g) => { press(w, 'mode', g); M.GAMES[g].list.forEach((c, i) => { play(w, g, i, OK[g][i]); pics[c.id] = w.svg(); assert.match(pics[c.id], /data-part="(result|needle)"/, c.id); }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  const y = (v) => +pics.measure.match(new RegExp('data-ml="' + v + '" d="M288,([\\d.]+)H'))[1], level = +pics.measure.match(/data-part="level" x="288" y="([\d.]+)"/)[1];
  near(level, y(30), 0.01, 'the level stands at the 30 mL mark'); near(y(10) - y(20), y(40) - y(50), 0.01);
  near(needles(pics.knob)[0].a, -125 + 50 * [3, 6, 9, 12, 18, 24].indexOf(9), 0.1, 'the knob points at 9');
  needles(pics.fine).forEach((n) => near(n.a, -60 + 120 * 0.2 / n.max, 0.1)); assert.equal(needles(pics.fine).length, 2);
  w = open('take', (s) => s.replace('lock[id] = true;', '')); OK.take.forEach((_, i) => { press(w, 'take-case', i); [0, 1, 2].forEach((p) => press(w, 'take-pick', p)); }); assert.ok(w.calls.length);
});
test('widget: what later questions ask for never shows', () => {
  states().forEach((s) => {
    assert.doesNotMatch(s.vi, /NaOH|nhôm|thép|bấc|37%|điện trở|Reset|viên pin|15 V|cầu dao|bồn rửa|trước khi nhúng/i); assert.doesNotMatch(s.en, /NaOH|alumin|steel|wick|37%|resistor|Reset|15 V|breaker|sink|dipping/i);
  });
});
const sameUnit = (svg) => svg.replace(/(\d) mL</g, '$1 ML<');   // mL is the same in both languages
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0])); states().forEach((s, i) => H.checkRule91Svg(sameUnit(s.svg), 'widget state ' + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'c8ls-c1': 1, 'c8ls-p1': 1, 'c8ls-p2': 0, 'c8ls-p3': 1, 'c8ls-p4': 1, 'c8ls-p5': 0, 'c8ls-p6': 1, 'c8ls-a1': 1 }); H.checkBalance(lesson);
  H.checkSeenBefore(lesson, states(), 'c8ls-a1');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
  ['p5', 'p6'].forEach((x) => Q['c8ls-' + x].options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi, /Reset|như nhau|cả mạch/)));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' ? undefined : v)), hit = src.match(/.{0,20}\d (?:V|A|g|mL)(?![\p{L}])/u); assert.equal(hit && hit[0], null);
  GAMES.forEach((g) => M.GAMES[g].list.forEach((c) => assert.doesNotMatch(c.say.vi + c.why.vi + c.order.map((o) => o.vi).join(' '), /\d (?:V|A|mL)(?![\p{L}])/u)));
});
