'use strict';
/* p8-current-effects: words, circuits read from the SVG, two guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-current-effects', WIDGET = ID + '/device-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, M = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const file = (f) => fs.readFileSync(path.join(env.ROOT, 'lessons', ID, f), 'utf8');

/* ----- reading a drawing ----- */
const tags = (svg, kind, cls) => [...svg.matchAll(new RegExp('<' + kind + ' class="' + cls + '"([^>]*)/>', 'g'))].map((m) => m[1]);
const boxes = (svg, cls) => tags(svg, 'rect', cls).map((t) => ({ x: H.num(t, 'x'), y: H.num(t, 'y'), w: H.num(t, 'width'), h: H.num(t, 'height') }));
const mid = (b) => b.x + b.w / 2;
const labels = (svg) => [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ txt: m[2], x: H.num(m[1], 'x'), y: H.num(m[1], 'y') }));
/** Straight pieces (M, H, V, L) of every wire, and of the switch: a drawn wire is one conductor. */
function conductors(svg) {
  return [...svg.matchAll(/<path class="(?:wire|switch|coil|filament)" d="([^"]+)"/g)].flatMap((m) => m[1].split(/(?=M)/).map((d) => {
    const p = []; let at = [0, 0];
    [...d.matchAll(/([MHVLQ])([^MHVLQ]*)/g)].forEach((c) => { const v = c[2].match(/-?[\d.]+/g).map(Number); at = c[1] === 'H' ? [v[0], at[1]] : c[1] === 'V' ? [at[0], v[0]] : v.slice(-2); p.push(at); });
    return p;
  }));
}
const onPiece = (q, p) => p.some((a, i) => { const b = p[i + 1] || a, l = Math.hypot(b[0] - a[0], b[1] - a[1]), d = l ? ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / (l * l) : 0, t = Math.max(0, Math.min(1, d)); return Math.hypot(a[0] + t * (b[0] - a[0]) - q[0], a[1] + t * (b[1] - a[1]) - q[1]) < 3; });
/** Are two points joined by wires (and a closed switch)? The source and the LED are not conductors here. */
function joined(svg, from, to, extra) {
  const all = conductors(svg).concat(extra || []), seen = new Set(), todo = all.filter((p) => onPiece(from, p)); todo.forEach((p) => seen.add(p));
  while (todo.length) { const u = todo.pop(); if (onPiece(to, u)) return true; all.forEach((v) => { if (!seen.has(v) && ([u[0], u[u.length - 1]].some((e) => onPiece(e, v)) || [v[0], v[v.length - 1]].some((e) => onPiece(e, u)))) { seen.add(v); todo.push(v); } }); }
  return false;
}
const UP = [64, 60], LOW = [64, 100];

test('schema, version, ids, old pure model', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2', 'a3'].map((x) => 'p8ce-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8ce-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), ['t-thermal', 't-light', 't-chemical', 't-physio'].map((t) => [t, true]));
  assert.deepEqual(plainObj(M.EFFECTS), ['thermal', 'light', 'chemical', 'physiological']); assert.equal(M.devices().length, 4);
  assert.deepEqual(['kettle', 'led', 'plating', 'therapy'].map(M.mainEffect), plainObj(M.EFFECTS)); assert.equal(M.isUseful('kettle', 'thermal'), true); assert.equal(M.isUseful('led', 'thermal'), false);
  assert.deepEqual(plainObj(M.tasksDone({})), {});
});

test('textbook line, safety, links, why lines', () => {
  assert.match(file('lesson.js').split('\n')[0], /KHTN 8 KNTT, Chương V Bài 23 \(Tác dụng của dòng điện\)/);
  const box = (k) => S.why.blocks.find((b) => b.kind === k).text;
  assert.match(box('warning').vi, /220 V.*Không bao giờ cho dòng điện chạy qua cơ thể/); assert.match(box('warning').en, /220 V.*Never pass a current through the body/);
  assert.match(box('myth').vi, /^\*\*Chỉ bàn là, ấm đun.*Sai\./);
  assert.match(Q['p8ce-chk1'].explain.vi, /thầy cô/); assert.match(Q['p8ce-p3'].explain.vi, /chỉ thợ và thầy cô/);
  /* "not with wet hands" alone would tell a child that dry hands may touch: never without the full ban */
  assert.match(Q['p8ce-a1'].explain.vi, /Không chạm vào quạt đang cắm điện.*người lớn rút điện trước/); assert.match(Q['p8ce-a1'].explain.en, /Never touch a fan that is plugged in.*adult to unplug/);
  assert.doesNotMatch(JSON.stringify([Q['p8ce-a1'], Q['p8ce-a3']]), /khi tay ướt|with wet hands|tay khô|dry hands/); assert.match(Q['p8ce-a3'].model.vi, /không chạm vào đồ đang cắm điện/);
  assert.match(Q['p8ce-a2'].explain.vi, /tuyệt đối không tự thử/); assert.match(Q['p8ce-a2'].explain.en, /Never test electric pulses on the body/);
  /* public defibrillators are for anyone to use: nothing may say that only medical staff may touch one */
  assert.doesNotMatch(JSON.stringify([Q['p8ce-a2'].explain, Q['p8ce-a2'].options]), /chỉ (bác sĩ|dành cho nhân viên)|only trained/i);
  assert.ok(S.summary.links.some((x) => x.lesson === 'p8-circuits')); assert.ok(S.practice.questions.some((q) => q.kind === 'connect' && q.figure));
  assert.deepEqual(chains.map((b) => b.items.length), [4, 2]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  const order = S.why.blocks.map((b) => b.type); assert.ok(order.indexOf('check') > order.indexOf('chain') && order.indexOf('check') < order.lastIndexOf('chain'));
  ['nhiệt', 'phát sáng', 'hoá học', 'sinh lí'].forEach((k) => assert.equal(lines.filter((i) => i.text.vi.includes('**tác dụng ' + k + '**')).length, 1, k));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi.length + ' ' + b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14, k.text[l])); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); assert.ok(H.wordCount(Q['p8ce-chk1'].prompt[l]) <= 35); });
});

test('figures: copper is on the thing wired to the negative pole, particles go there', () => {
  /* p1: poles read from the wires */
  const check = (s) => {
    const rods = boxes(s, 'rod'), c = boxes(s, 'copper');
    assert.deepEqual(rods.map((r) => [joined(s, [mid(r), r.y], [160, 42]), joined(s, [mid(r), r.y], [240, 42])]), [[true, false], [false, true]], 'A on −, B on +');
    assert.deepEqual(rods.map((r) => c.some((k) => Math.abs(mid(k) - mid(r)) < 1)), [true, false], 'copper on A only');
  };
  const svg = Q['p8ce-p1'].figure.svg, at = (t) => labels(svg).find((x) => x.txt === t).x; check(svg);
  assert.ok(at('−') < 200 && at('+') > 200 && at('A') < 200 && at('B') > 200);
  assert.throws(() => check(svg.replace(/(class="switch" d="M261,42 L299),42/, '$1,20')), /A on −/); assert.throws(() => check(svg.replace('class="copper" x="68"', 'class="copper" x="308"')), /copper on A/);
  /* why line 4 */
  const s = lines[3].svg, pl = boxes(s, 'plate')[0], sg = labels(s), key = 312; assert.match(s, /class="copper" data-coat="3"/);
  assert.ok(Math.abs(sg.find((x) => x.txt === '−').x - key) < 30 && Math.abs(sg.find((x) => x.txt === '+').x - mid(pl)) < 30);
  const ions = tags(s, 'circle', 'ion').map((t) => H.num(t, 'cx')); assert.equal(ions.length, 4); assert.ok(ions.every((x) => x > pl.x + pl.w && x + 46 < key));
  /* why line 1: every electron arrow points at an atom at its own height */
  const atoms = tags(lines[0].svg, 'circle', 'atom').map((t) => [H.num(t, 'cx'), H.num(t, 'cy')]); tags(lines[0].svg, 'circle', 'electron').forEach((t) => assert.ok(atoms.some((a) => a[1] === H.num(t, 'cy') && a[0] - 14 - (H.num(t, 'cx') + 41) < 6 && a[0] > H.num(t, 'cx'))));
});

test('the shared drawing helpers of the lesson and of the widget stay the same', () => {
  const fn = (src, name) => { const i = src.indexOf('  function ' + name + '('); assert.ok(i >= 0, name); const end = src.indexOf('\n', i), one = src.slice(i, end); return /}$/.test(one) ? one : src.slice(i, src.indexOf('\n  }', i) + 4); };
  ['label', 'sign', 'line', 'wire', 'solution', 'heat', 'led', 'bulb', 'key', 'muscle', 'brain', 'pulses', 'contact', 'lever'].forEach((n) => assert.equal(fn(file('lesson.js'), n), fn(file('widgets.js'), n), n));
});

/* ===== Widget ===== */
const OK = [[0, 2, 2, 1, 1, 0], [2, 0, 0, 1, 1, 2]], LISTS = [M.WARM, M.BODY], TASKS = ['t-thermal', 't-light', 't-chemical', 't-physio'];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, i, p) => { press(w, 'case', i); press(w, 'pick', p); };
const start = (g, edit) => { const w = H.mount(edit); press(w, 'game', g); return w; };
const find = (id) => LISTS.flat().find((c) => c.id === id);

test('widget: right options at their places and true to the physics of the drawing', () => {
  LISTS.forEach((list, g) => { assert.deepEqual(plainObj(list.map(M.place)), OK[g]); list.forEach((c) => { assert.equal(new Set(c.opts.map((o) => o.vi)).size, 3); assert.equal(new Set(c.opts.map((o) => o.en)).size, 3); }); });
  assert.deepEqual(plainObj(LISTS.map((l) => l.map((c) => c.kind[0]).join(''))), ['tltltl', 'cpcpcp']);
  const at = (id, seen) => M.picture(find(id), seen);
  /* LED at (300, 136): + leg ends at (293, 180), other leg at (307, 168); the + pole is the upper wire; R is part of the way */
  const R = [[[196, 60], [244, 60]]], led = at('led-back', true);
  assert.equal(joined(led, UP, [307, 168], R), true, '+ pole to the − leg'); assert.equal(joined(led, LOW, [293, 180]), true, '− pole to the + leg'); assert.doesNotMatch(led, /class="rays"/); assert.equal(joined(at('led-back', false), UP, [307, 168], R), false, 'switch open');
  const two = at('two-lamps', true), base = [[[206, 140], [210, 128]], [[234, 140], [230, 128]]]; assert.equal(joined(two, UP, [337, 158], base), true, 'through the filament to the − leg'); assert.equal(joined(two, LOW, [323, 170]), true); assert.doesNotMatch(two, /class="rays"/);
  /* heater: one loop, red only when closed, also with the poles swapped */
  ['heater', 'heater-back'].forEach((id) => { [false, true].forEach((on) => { const s = at(id, on); assert.equal(joined(s, UP, LOW), on, id); assert.equal(/class="coil"[^>]*#dc2626/.test(s), on); assert.equal(/class="heat"/.test(s), on); }); });
  const signs = (id) => labels(at(id, false)).filter((t) => /^[+−]$/.test(t.txt) && t.x < 70).sort((a, b) => a.y - b.y).map((t) => t.txt).join(''); assert.equal(signs('heater'), '+−'); assert.equal(signs('heater-back'), '−+');
  /* baths: plate on +, key on −, coat only after the guess, the plate loses copper */
  ['key', 'plate'].forEach((id) => { const s = at(id, true); assert.equal(joined(s, UP, [216, 92]), true); assert.equal(joined(s, LOW, [322, 112]), true); assert.match(s, /data-coat="3"/); assert.doesNotMatch(at(id, false), /data-coat/); assert.equal(signs(id), '+−'); });
  assert.ok(boxes(at('plate', true), 'plate')[0].w < boxes(at('plate', false), 'plate')[0].w);
  const coats = [...at('time', true).matchAll(/data-coat="(\d)"/g)].map((m) => +m[1]), min = H.numbersIn(find('time').ask.vi).filter((n) => n > 2); assert.deepEqual(min, [5, 20]); assert.ok(coats[1] > coats[0]);
  /* a muscle gets shorter and thicker, the fingers fold */
  const width = (s) => { const p = s.match(/class="muscle" d="M([\d.]+),[\d.]+ Q[\d.]+,[\d.]+ ([\d.]+)/); return p[2] - p[1]; };
  ['muscle', 'nerve'].forEach((id) => assert.ok(width(at(id, true)) < width(at(id, false)))); assert.ok(boxes(at('hand', true), 'finger')[0].h < boxes(at('hand', false), 'finger')[0].h);
});
test('widget: nothing done and no result before the guess', () => {
  [0, 1].forEach((g) => { const w = start(g); LISTS[g].forEach((c, i) => {
    press(w, 'case', i); ['vi', 'en'].forEach((l) => { assert.ok(!w.says(l).includes(c.why[l])); assert.ok(!H.svgWords(w.svg(), l).includes(c.cap[l])); });
    assert.doesNotMatch(w.svg(), /class="(rays|heat|copper|pulses|clear|shock|before)"/); assert.doesNotMatch(w.says('vi'), /Đúng\.|Chưa đúng/); assert.match(w.says('vi').replace(/\u00a0/g, ' '), /không tháo đồ cắm điện 220 V và không tự dùng máy y tế/);
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the words say completes each task', () => {
  assert.match(S.explore.intro.vi, /Đúng đủ 4 câu trong một trò/);
  S.explore.tasks.forEach((t, k) => { assert.match(t.text.vi, /đoán đúng 2 câu/); ['vi', 'en'].forEach((l) => assert.equal(t.text[l].match(/\(([^)]+)\)/)[1], LISTS[k >> 1].filter((_, i) => i % 2 === k % 2).map((c) => c.name[l]).join(', '))); });
  const w = H.mount(); [0, 2, 4, 0].forEach((i) => play(w, i, OK[0][i])); assert.deepEqual(w.calls, [], 'the same question does not count twice');
  play(w, 1, OK[0][1]); assert.deepEqual(w.calls, ['t-thermal']); play(w, 3, OK[0][3]); assert.deepEqual(w.calls, TASKS.slice(0, 2)); press(w, 'game', 1);
  [0, 1, 2].forEach((i) => play(w, i, OK[1][i])); assert.equal(w.calls.length, 2); play(w, 3, OK[1][3]); assert.deepEqual(w.calls, TASKS);
  press(w, 'game', 0); press(w, 'case', 0); assert.match(w.says('vi'), /Dây đốt\. Dây đốt cản/); assert.equal(btn(w, 'pick', OK[0][0]).getAttribute('aria-pressed'), 'true');
});
test('widget: a wrong guess is explained, waits for a new right one, never gets stuck', () => {
  [0, 1].forEach((g) => {
    const ok = OK[g], bad = (i) => (ok[i] + 1) % 3, mine = TASKS.slice(2 * g, 2 * g + 2).sort(); let w = start(g);
    play(w, 0, bad(0)); assert.match(w.says('vi'), /Chưa đúng\./); press(w, 'pick', ok[0]); assert.match(w.says('vi'), /để sau/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), 'lock');
    play(w, 1, ok[1]); assert.match(w.says('vi'), /đã mở lại/); assert.equal(btn(w, 'case', 0).getAttribute('data-mark'), '');
    [2, 3, 4, 5, 0].forEach((i) => play(w, i, ok[i])); assert.deepEqual([...w.calls].sort(), mine);
    w = start(g); ok.forEach((_, i) => play(w, i, bad(i))); assert.match(w.says('vi'), /thử lại các câu còn lại/); assert.deepEqual(w.calls, []);
    ok.forEach((p, i) => play(w, i, p)); assert.deepEqual([...w.calls].sort(), mine);
  });
});
test('widget: pressing without thinking finishes nothing', () => {
  [0, 1].forEach((g) => {
    [[0], [1], [2], [0, 1, 2], [2, 1, 0]].forEach((b) => { const w = start(g); OK[g].forEach((_, i) => play(w, i, b[i % b.length])); assert.deepEqual(w.calls, [], String(b)); });
    [[0, 1, 2], [2, 1, 0]].forEach((all) => { const w = start(g); OK[g].forEach((_, i) => { press(w, 'case', i); all.forEach((p) => press(w, 'pick', p)); }); assert.deepEqual(w.calls, []); });
  });
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  OK.forEach((a) => assert.ok(most(a, 3) < M.NEED)); assert.notDeepEqual(OK[0], OK[1]); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
test('widget: buttons made once, labelled groups; negatives: no lock, camel-case events', () => {
  let w = H.mount(); const before = w.buttons(); [0, 1].forEach((g) => { press(w, 'game', g); OK[g].forEach((p, i) => play(w, i, p)); });
  w.buttons().forEach((b, i) => { assert.equal(b, before[i]); assert.match(b.getAttribute('aria-pressed'), /^(true|false)$/); }); assert.equal(before.length, 11);
  ['game', 'case', 'pick'].forEach((r) => assert.ok(w.role(r).getAttribute('aria-label').length > 5));
  w = H.mount((s) => s.replace('lock[id] = true;', '')); OK[0].forEach((_, i) => { press(w, 'case', i); [0, 1, 2].forEach((p) => press(w, 'pick', p)); }); assert.ok(w.calls.length);
  w = H.mount((s) => s.replace(/\bonclick:/g, 'onClick:')); OK[0].forEach((p, i) => play(w, i, p)); assert.deepEqual(w.calls, []);
});

function states() {
  const out = [];
  [0, 1].forEach((g) => OK[g].forEach((p, i) => [null, p, (p + 1) % 3].forEach((k) => {
    const w = start(g); press(w, 'case', i); if (k !== null) press(w, 'pick', k);
    const words = (l) => (w.says(l) + ' | ' + H.svgWords(w.svg(), l)).replace(/\u00a0/g, ' ');
    out.push({ svg: w.svg(), vi: words('vi'), en: words('en') });
  })));
  return out;
}
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1], f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Questions ===== */
test('right places, balance, readings compared, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8ce-chk1': 0, 'p8ce-p1': 0, 'p8ce-p2': 0, 'p8ce-p3': 0, 'p8ce-p4': 0, 'p8ce-a1': 0, 'p8ce-a2': 0 });
  H.checkBalance(lesson);
  ['vi', 'en'].forEach((l) => { const n = H.numbersIn(Q['p8ce-p4'].prompt[l]); assert.equal(n.length, 3); assert.ok(n[1] > 0 && n[1] < n[2], 'the LED warms its surroundings less, but not by zero'); assert.match(Q['p8ce-p4'].prompt[l], /[Gg]iả sử|[Ss]uppose/); });
  H.checkSeenBefore(lesson, states(), 'p8ce-p4');
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/thỏi than|carbon rod|đỏ nâu|red-brown|nickel|\bquạt|\bfans?\b|động cơ|\bmotor|hao phí|wasted|sốc điện|defibrill|cơ tim|heart muscle|ít toả nhiệt|less heat|tiết kiệm|energy-saving|có ích|có hại|useful|harmful/i); assert.equal(hit && hit[0], null);
  assert.doesNotMatch(JSON.stringify(Q['p8ce-p2']), /quạt|\bfans?\b|cấp cứu|emergency/i);
});
test('feedback: a wrong option never states the right one; a right one does not start with praise', () => {
  Object.keys(Q).filter((id) => Q[id].options).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct|Exact|Spot)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => JSON.stringify(Q[id].options.slice(1).map((o) => o.feedback));
  assert.doesNotMatch(wrong('p8ce-a1'), /tác dụng nhiệt|thermal|hao phí|waste/); assert.doesNotMatch(wrong('p8ce-a2'), /sinh lí|physiolog|cơ tim|heart muscle/);
});
