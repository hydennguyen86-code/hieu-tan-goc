'use strict';
/* b8-nerves-senses v6: right places and limits, optics and anatomy read back from the SVG, four games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');
const ID = 'b8-nerves-senses';
const H = require('./lesson-rules')(ID);
const { KL } = load({ lessons: [ID] });
const nb = (s) => s.replace(/\u00a0/g, ' ');
const raw = H.readLesson(), lesson = JSON.parse(nb(JSON.stringify(raw))), Q = H.questions(lesson), S = lesson.steps;
const M = KL.widgets['b8-nerves-senses/signal-lab'].model, D = M.draw, G = M.GAMES;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), items = chains.flatMap((c) => c.items);
const words = (o, l) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, l) : k === (l === 'vi' ? 'en' : 'vi') ? undefined : v));
const count = (svg, re) => (svg.match(re) || []).length;

test('schema, version, ids, blocks', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 6); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 4);
  assert.deepEqual(S.practice.questions.map((q) => q.id), ['p-order-signal', 'p-sort-ns', 'p-myopia', 'p-ear-order', 'p-whatif', 'b8-ns-whatif-blind-bag', 'p-error']);
  assert.deepEqual(S.apply.questions.map((q) => q.id), ['a-hot-pan', 'a-sound-link', 'a-eye-care', 'a-addict']);
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), [['predict', true], ['signal', true], ['eye', true], ['ear', true]]);
  assert.deepEqual(S.why.blocks.map((b) => b.kind || b.type), ['chain', 'check', 'chain', 'check', 'chain', 'myth', 'chain']);
  assert.equal(lesson.videos.length, 4); assert.equal(S.review.cards.length, 6);
  assert.deepEqual(Q['p-sort-ns'].items.map((i) => i.bucket), ['cns', 'cns', 'pns', 'pns']);
  assert.equal(Q['p-order-signal'].items.length, 5); assert.match(Q['p-order-signal'].prompt.vi, /chủ động/);
  assert.match(Q['p-order-signal'].items[2].text.vi, /^Não/); assert.match(Q['p-ear-order'].items[2].text.vi, /^Ốc tai/);
  assert.doesNotMatch(JSON.stringify(lesson), /kính lão|xung điện/i);
});
test('hook: an everyday guess before any lesson word; the times are right', () => {
  ['vi', 'en'].forEach((l) => {
    const before = words([S.hook.scenario, S.hook.prompt, S.hook.figure, S.hook.options], l);
    assert.doesNotMatch(before, /thần kinh|não|tuỷ|phản xạ|nerve|brain|spinal|reflex|signal|tín hiệu/i); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60);
    assert.deepEqual(H.numbersIn(S.hook.reveal[l]), [0.1, 0.2]);
  });
  const fall = Math.sqrt(2 * 0.132 / 2 / 9.8); assert.ok(fall > 0.1 && fall < 0.15, 'free fall over half of a 132 mm note: ' + fall);
  assert.equal(count(S.hook.figure.svg, /class="note"/g), 1);
});
test('learning part: short lines, each its own picture, nothing of the curriculum lost', () => {
  assert.deepEqual(chains.map((c) => c.items.length), [4, 2, 4, 4]); assert.equal(new Set(items.map((i) => i.svg)).size, 14);
  items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24 && H.wordCount(i.text.en) <= 26, H.wordCount(i.text.vi) + '/' + H.wordCount(i.text.en) + ' ' + i.text.vi));
  const all = items.map((i) => i.text.vi).join(' ');
  ['**trung ương**', '**ngoại biên**', '**Dây cảm giác**', '**Dây vận động**', '**tuỷ sống**', '**não**', '**Giác mạc**', '**thể thuỷ tinh**', '**màng lưới (võng mạc)**', '**Dây thần kinh thị giác**', '**Cận thị**', '**Viễn thị**', '**Kính phân kì**', '**Kính hội tụ**', '**màng nhĩ**', 'xương tai', '**ốc tai**', '**xung thần kinh**', '**Nicotine**', '**rượu bia**', '**ma tuý**', 'đủ sáng', 'âm lượng vừa phải', 'ngủ đủ giấc'].forEach((x) => assert.ok(all.includes(x), x));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])));
});
test('no full order of the ear or of the voluntary path in the learning part', () => {
  const order = { vi: /vành tai.*màng nhĩ.*ốc tai.*não|cảm giác.*(?:não|trung ương).*vận động/i, en: /pinna.*eardrum.*cochlea.*brain|sensory.*(?:brain|centre).*motor/i };
  ['vi', 'en'].forEach((l) => items.concat(S.summary.keyPoints).forEach((i) => assert.doesNotMatch(i.text[l], order[l])));
  assert.match('Vành tai → màng nhĩ → ốc tai → não', order.vi); assert.match('dây cảm giác, não, dây vận động', order.vi);
});
test('safety lines stay', () => {
  assert.match(Q['a-sound-link'].explain.vi, /không nhét vật gì vào tai.*nói với bố mẹ/); assert.match(Q['a-eye-care'].explain.vi, /không bao giờ nhìn thẳng vào Mặt Trời/);
  assert.match(Q['p-whatif'].explain.en, /tell an adult at once/); assert.match(Q['p-error'].explain.vi, /không thử.*người lớn tin cậy để được giúp/);
  assert.match(H.right(Q['a-addict'], 'vi'), /Từ chối.*rời đi.*báo ngay cho người lớn/); assert.match(Q['a-addict'].options[2].feedback.vi, /Đừng nhận/);
  assert.match(S.apply.mission.vi, /25–30 cm.*20 phút/);
});

/* ===== Figures ===== */
const attrs = (svg, re) => [...svg.matchAll(re)].map((m) => m[1]);
const tags = (svg, kind) => attrs(svg, new RegExp('<' + kind + '\\b([^>]*)/>', 'g'));
const byClass = (svg, kind, c) => tags(svg, kind).filter((t) => (H.attr(t, 'class') || '').split(' ').includes(c));
/** Points along a path of M L H Q C Z (capital letters). */
function pathPoints(d) {
  const out = []; let at = [0, 0], start = at;
  for (const m of d.matchAll(/([A-Z])([^A-Z]*)/g)) {
    const v = (m[2].match(/-?[\d.]+/g) || []).map(Number), P = m[1] === 'Z' ? [start] : m[1] === 'H' ? [[v[0], at[1]]] : v.flatMap((x, i) => (i % 2 ? [] : [[x, v[i + 1]]]));
    if (m[1] === 'M') { at = start = P[0]; continue; }
    assert.match(m[1], /[LHQCZ]/, 'path command not measured');
    const n = { Q: 2, C: 3 }[m[1]] || 1;
    for (let k = 0; k < P.length; k += n) { const c = [at].concat(P.slice(k, k + n)); for (let u = 0; u <= 1.0001; u += 0.01) { let z = c; while (z.length > 1) z = z.slice(1).map((q, j) => [z[j][0] + (q[0] - z[j][0]) * u, z[j][1] + (q[1] - z[j][1]) * u]); out.push(z[0]); } at = c[n]; }
  }
  return out;
}
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, (msg || '') + ' ' + a + ' vs ' + b);
const WHERE = { normal: 'on', myopia: 'front', myopia_fix: 'on', hyperopia: 'behind', hyperopia_fix: 'on', long: 'front', short: 'behind', worn: 'on' };
function checkEye(svg, where) {
  const ball = byClass(svg, 'circle', 'eyeball')[0] || byClass(svg, 'ellipse', 'eyeball')[0], cx = H.num(ball, 'cx'), cy = H.num(ball, 'cy'), rx = H.num(ball, 'r', H.num(ball, 'rx')), ry = H.num(ball, 'r', H.num(ball, 'ry')), back = cx + rx;
  near(cx - rx, 176, 0.1, 'front of the eye'); const dot = byClass(svg, 'circle', 'focus-dot')[0], fx = H.num(dot, 'cx'); assert.equal(H.num(dot, 'cy'), cy);
  pathPoints(H.attr(byClass(svg, 'path', 'retina')[0], 'd')).forEach((p) => { near(Math.hypot((p[0] - cx) / rx, (p[1] - cy) / ry), 1, 0.02, 'the retina lines the eyeball'); assert.ok(p[0] > cx, 'at the back'); });
  if (where === 'front') assert.ok(fx < back - 30, 'in front of the retina'); else if (where === 'behind') assert.ok(fx > back + 30, 'behind the retina'); else near(fx, back, 3, 'on the retina');
  const rays = byClass(svg, 'path', 'ray').map((t) => H.attr(t, 'd').match(/-?[\d.]+,-?[\d.]+/g).map((s) => s.split(',').map(Number))); assert.equal(rays.length, 2);
  rays.forEach((r) => {
    assert.equal(r[0][1], r[1][1], 'light from far away comes in parallel'); const k = r.findIndex((p) => p[0] === 194), a = r[k], b = r[k + 1];
    near(a[1] + (cy - a[1]) * (b[0] - a[0]) / (fx - a[0]), b[1], 0.06, 'after the lens the ray aims at the focus'); assert.ok(r[r.length - 1][0] <= back + 0.1, 'a full line never leaves the eye');
    const glass = byClass(svg, 'path', 'glasses-lens')[0]; if (glass) { const out = Math.abs(r[2][1] - cy) - Math.abs(r[1][1] - cy); assert.ok(H.attr(glass, 'data-lens') === 'concave' ? out > 0 : out < 0, 'diverging spreads, converging gathers'); }
  });
  assert.equal(byClass(svg, 'path', 'ray-beyond').length, where === 'behind' ? 2 : 0, 'dashed beyond the eye');
}
const width = (d, y) => { const x = pathPoints(d).filter((p) => Math.abs(p[1] - y) < 3).map((p) => p[0]); return Math.max(...x) - Math.min(...x); };
test('optics: the light meets where the words say; the glasses have the right shape', () => {
  Object.keys(WHERE).forEach((m) => checkEye(D.eyeSvg(m), WHERE[m]));
  [[4, 'on'], [6, 'front'], [7, 'behind'], [9, 'on']].forEach(([i, w]) => checkEye(items[i].svg, w));
  assert.throws(() => checkEye(D.eyeSvg('myopia'), 'on'), /on the retina/); assert.throws(() => checkEye(D.eyeSvg('long'), 'behind'), /behind/);
  const thin = H.attr(byClass(items[8].svg, 'path', 'lens-thin')[0], 'd'), thick = H.attr(byClass(items[8].svg, 'path', 'lens-thick')[0], 'd');
  assert.ok(width(thin, 92) < width(thin, 46)); assert.ok(width(thick, 92) > width(thick, 46));
  const fix = H.attr(byClass(items[9].svg, 'path', 'glasses-lens')[0], 'd'); assert.ok(width(fix, 118) < width(fix, 74), 'thin middle for myopia');
});
function checkArc(svg) {
  const cord = byClass(svg, 'ellipse', 'cord')[0], cx = H.num(cord, 'cx'), cy = H.num(cord, 'cy'), nerve = (n) => pathPoints(H.attr(tags(svg, 'path').find((t) => H.attr(t, 'data-nerve') === n), 'd'));
  const inside = (p) => Math.pow((p[0] - cx) / H.num(cord, 'rx'), 2) + Math.pow((p[1] - cy) / H.num(cord, 'ry'), 2) < 1, s = nerve('sensory'), m = nerve('motor'), g = byClass(svg, 'ellipse', 'ganglion')[0];
  assert.match(H.svgWords(svg, 'vi'), /Phía lưng/);
  assert.ok(!inside(s[0]) && inside(s[s.length - 1]) && s[s.length - 1][1] < cy, 'sensory ends in the cord at the back (top)');
  assert.ok(inside(m[0]) && m[0][1] > cy && !inside(m[m.length - 1]), 'motor starts in the cord at the front (bottom)');
  assert.ok(s.some((p) => Math.hypot(p[0] - H.num(g, 'cx'), p[1] - H.num(g, 'cy')) < 8), 'the ganglion sits on the sensory nerve');
}
test('reflex arc: sensory in at the back, motor out at the front, the brain knows later', () => {
  const svg = items[2].svg; checkArc(svg); assert.match(H.svgWords(svg, 'vi'), /Não biết nóng sau một chút/);
  assert.throws(() => checkArc(svg.replace('data-nerve="sensory"', 'data-nerve="x"').replace('data-nerve="motor"', 'data-nerve="sensory"').replace('data-nerve="x"', 'data-nerve="motor"')), /sensory ends/);
});
test('question figures only ask', () => {
  const q = Q['b8-ns-whatif-blind-bag'], svg = q.figure.svg; ['arm', 'bag', 'guess', 'marble', 'closed-eyes'].forEach((c) => assert.match(svg, new RegExp('class="' + c + '"'), c));
  assert.match(svg, />Cơ quan nào\?</); assert.doesNotMatch(svg, /\bda\b|skin|xúc giác|touch|tai|ear/i); assert.doesNotMatch(H.right(q, 'vi') + q.options[0].feedback.vi + q.explain.vi, /mùi|khứu/);
  const a = Q['a-sound-link']; assert.match(H.right(a, 'vi'), /ốc tai/); assert.ok(count(a.figure.svg, />\?</g) >= 3);
  assert.doesNotMatch(words(a.figure, 'vi') + words(a.figure, 'en'), /hại|hỏng|tổn thương|harm|damage/i);
});

/* ===== Widget ===== */
const OK = { road: [2, 0, 0, 1, 1, 2], order: [0, 2, 2, 1, 1, 0], eye: [1, 0, 0, 2, 2, 1], ear: [1, 1, 0, 0, 2, 2] }, KEYS = Object.keys(OK);
const TASK = { road: 'predict', order: 'signal', eye: 'eye', ear: 'ear' };
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
function press(w, role, v) { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); }
function play(w, g, i, p) { press(w, g + '-case', i); press(w, g + '-pick', p); }
function open(g, edit) { const w = H.mount(edit); press(w, 'view', g); return w; }
const done = (w) => Array.from(new Set(w.calls));
function states() {
  const out = [];
  KEYS.forEach((g) => OK[g].forEach((p, i) => {
    const w = open(g), snap = (after) => out.push({ g, after, svg: w.svg(), vi: nb(w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi')), en: nb(w.says('en') + ' | ' + H.svgWords(w.svg(), 'en')) });
    press(w, g + '-case', i); snap(false); press(w, g + '-pick', p); snap(true);
  }));
  return out;
}
const ST = states();
test('widget: right places, options differ, targets', () => {
  assert.deepEqual(Object.keys(G), KEYS);
  KEYS.forEach((g) => { assert.equal(G[g].task, TASK[g]); assert.deepEqual(Array.from(G[g].list, (c) => c.order.indexOf(c.result)), OK[g]); G[g].list.forEach((c) => { assert.equal(new Set(c.order).size, c.order.length); c.order.forEach((o) => assert.ok(G[g].labels[o], o)); }); });
  G.eye.list.forEach((c) => assert.equal(c.result, WHERE[c.mode], c.id));
});
test('widget: nothing done and no result before the guess', () => {
  KEYS.forEach((g) => {
    const w = open(g);
    OK[g].forEach((_, i) => {
      press(w, g + '-case', i); const svg = w.svg();
      assert.doesNotMatch(svg, /class="glow"|focus-dot|class="ray"/); assert.doesNotMatch(w.says('vi'), /Đúng\. /); if (g !== 'ear') assert.match(svg, />\?</);
    });
    assert.deepEqual(w.calls, []);
  });
});
test('widget: doing what the task texts say completes them', () => {
  S.explore.tasks.forEach((t, i) => {
    const g = KEYS[i], need = G[g].need;
    assert.ok(t.text.vi.includes('đúng ngay lần đầu ' + need + ' câu')); assert.ok(t.text.en.includes(need + ' questions right on the first guess'));
    ['vi', 'en'].forEach((l) => assert.ok(t.text[l].includes('**' + find(H.mount(), 'view', g).text(l) + '**'), t.text[l]));
    const w = open(g); for (let k = 0; k < need - 1; k++) play(w, g, k, OK[g][k]);
    play(w, g, 0, OK[g][0]); assert.deepEqual(w.calls, [], 'the same one does not count twice');
    play(w, g, need - 1, OK[g][need - 1]); assert.deepEqual(done(w), [TASK[g]]);
  });
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  KEYS.forEach((g) => {
    const w = open(g), ok = OK[g], n = G[g].list[0].order.length, bad = (i) => (ok[i] + 1) % n;
    play(w, g, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng/); press(w, g + '-pick', ok[0]); assert.match(w.says('vi'), /để sau/);
    play(w, g, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(find(w, g + '-case', 0).getAttribute('data-mark'), '');
    const x = open(g); ok.forEach((_, i) => play(x, g, i, bad(i)));
    assert.match(x.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(x.calls, []);
    ok.forEach((p, i) => play(x, g, i, p)); assert.deepEqual(done(x), [TASK[g]]);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  KEYS.forEach((g) => {
    const n = G[g].list[0].order.length, up = [...Array(n).keys()], down = up.slice().reverse();
    up.map((p) => [p]).concat([up, down]).forEach((b) => { const w = open(g); OK[g].forEach((_, i) => play(w, g, i, b[i % b.length])); assert.deepEqual(w.calls, [], g + ' ' + b); });
    [up, down].forEach((all) => { const w = open(g); OK[g].forEach((_, i) => { press(w, g + '-case', i); all.forEach((p) => press(w, g + '-pick', p)); }); assert.deepEqual(w.calls, []); });
    Object.keys(G[g].labels).forEach((k) => assert.ok(G[g].list.filter((c) => c.result === k).length < G[g].need, 'always ' + k));
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  KEYS.forEach((g) => assert.ok(most(OK[g], G[g].list[0].order.length) < G[g].need, g)); assert.equal(new Set(KEYS.map((g) => OK[g].join(''))).size, 4); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: the picture follows the result; buttons are made once; negative: a file that never locks', () => {
  let w = open('road'); const before = w.buttons();
  KEYS.forEach((g) => { press(w, 'view', g); G[g].list.forEach((c, i) => {
    play(w, g, i, OK[g][i]); const svg = w.svg();
    if (g === 'eye') checkEye(svg, c.result); else assert.deepEqual(attrs(svg, /data-lit="(\w+)"/g), g === 'order' && c.result === 'brain' ? [] : [c.result], c.id);
    if (g === 'order') assert.equal(/class="glow"/.test(svg), true);
    if (c.mode === 'worn') assert.doesNotMatch(svg, /glasses-lens/, 'the shape of the glasses is for later');
  }); });
  w.buttons().forEach((b, i) => assert.equal(b, before[i])); assert.deepEqual(done(w).sort(), Object.values(TASK).sort());
  w = open('order', (s) => s.replace('lock[id] = true;', '')); OK.order.forEach((_, i) => { press(w, 'order-case', i); [0, 1, 2].forEach((p) => press(w, 'order-pick', p)); }); assert.ok(w.calls.length);
});
test('widget: the answers of later questions never show', () => {
  ST.forEach((s) => assert.doesNotMatch(s.vi + s.en, /phân kì|hội tụ|diverging|converging|giữa mỏng|thin middle|hại|hỏng|harm|damage|ngoại biên|peripheral|cảm biến|sensor\b|thị giác|optic|màng lưới đổi|nicotine/i));
});

test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives(); H.allSvgs(S).filter((f) => !/<image/.test(f[1])).forEach((f) => H.checkRule91Svg(f[1], f[0])); ST.forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + s.g + i));
});

/* ===== Words ===== */
test('right places, balance, limits, nothing seen before its question', () => {
  const at = {}; Object.keys(Q).filter((id) => Q[id].type === 'mcq').forEach((id) => { at[id] = 0; }); assert.equal(Object.keys(at).length, 10);
  H.checkQuestions(lesson, at); H.checkBalance(lesson); H.checkSeenBefore(lesson, ST, 'p-error');
});
test('feedback: a wrong option never states the right one; a right one does not open with praise', () => {
  Object.keys(Q).filter((id) => Q[id].type === 'mcq').forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/, id);
  })));
  const wrong = (id) => Q[id].options.filter((o) => !o.correct).map((o) => o.feedback.vi + o.feedback.en).join();
  assert.doesNotMatch(wrong('a-sound-link'), /ốc tai|cochlea/i); assert.doesNotMatch(wrong('b8-ns-whatif-blind-bag'), /\bda\b|skin/i); assert.doesNotMatch(wrong('a-hot-pan'), /mắt|eye/i); assert.doesNotMatch(wrong('a-addict'), /người lớn|adult/i);
  ['p-order-signal', 'p-ear-order'].forEach((id) => assert.doesNotMatch(Q[id].wrongFeedback.vi, /→|não|ốc tai|dây/i, id));
});
test('a no-break space between a number and its unit in Vietnamese', () => {
  /* the mission keeps plain spaces: tests/drills-sinh8-co-the.test.js reads "25–30 cm" and "20 phút" from the file */
  const src = JSON.stringify(raw, (k, v) => (k === 'svg' || k === 'videos' || k === 'en' || k === 'mission' ? undefined : v)), hit = src.match(/.{0,20}\d (?:giây|cm|000|phút)(?![a-zà-ỹ])/u); assert.equal(hit && hit[0], null);
});
