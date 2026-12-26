'use strict';
/* p8-charges: words, charges counted in the SVG, two guess-first games played with real presses. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'p8-charges', WIDGET = ID + '/friction-lab';
const H = require('./lesson-rules')(ID);
const env = load({ lessons: [ID] }), KL = env.KL, M = KL.widgets[WIDGET].model;
const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chains = S.why.blocks.filter((b) => b.type === 'chain'), lines = chains.flatMap((b) => b.items);
const plainObj = (x) => JSON.parse(JSON.stringify(x));
const circles = (svg, cls) => [...svg.matchAll(new RegExp('<circle class="' + cls + '"([^>]*)/>', 'g'))].map((m) => ({ x: H.num(m[1], 'cx'), y: H.num(m[1], 'cy'), r: H.num(m[1], 'r'), fill: H.attr(m[1], 'fill') }));
const count = (svg, cls) => circles(svg, cls).length;
const counts = (svg, list) => list.map((c) => count(svg, c));
const RED = '#dc2626', BLUE = '#2563eb';

test('schema, version, ids', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(KL.lessons[ID])), []);
  assert.equal(lesson.version, 3); assert.equal(S.hook.answer, 0); assert.equal(S.hook.options.length, 3);
  assert.deepEqual(Object.keys(Q), ['chk1', 'p1', 'p2', 'p3', 'p4', 'a1', 'a2'].map((x) => 'p8ch-' + x));
  assert.deepEqual(S.review.cards.map((c) => c.id), [1, 2, 3, 4, 5].map((n) => 'p8ch-r' + n));
  assert.deepEqual(S.explore.tasks.map((t) => [t.id, t.auto]), ['t-plastic', 't-glass', 't-repel', 't-attract'].map((t) => [t, true]));
});

test('pure model: charge is conserved, only electrons move, like repel, unlike attract', () => {
  assert.equal(M.pairs().length, 2);
  ['plastic-wool', 'glass-silk'].forEach((p) => { for (let n = 0; n <= 3; n++) {
    const r = M.rub(p, n), s = p === 'plastic-wool' ? -1 : 1;
    assert.equal(M.charge(r.a) + 0, s * n + 0); assert.equal(r.a.q + r.b.q, 0); assert.equal(r.a.protons, 4); assert.equal(r.b.protons, 4); assert.equal(r.a.electrons + r.b.electrons, 8);
  } });
  assert.deepEqual([[-2, -2], [2, 2], [-2, 2], [0, -2]].map((q) => M.interaction(q[0], q[1])), ['repel', 'repel', 'attract', 'none']);
  assert.deepEqual(['glass', 'wool', 'plastic', 'silk', 'new'].map((m) => Math.sign(M.signOf(m))), [1, 1, -1, -1, 0]);
  assert.deepEqual(plainObj(M.tasksDone({})), {});
});

test('textbook line, safety, links, why lines', () => {
  const src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'lesson.js'), 'utf8');
  assert.match(src.split('\n')[0], /KHTN 8 KNTT, Chương V Bài 20 \(Hiện tượng nhiễm điện do cọ xát\)/);
  const box = (k) => S.why.blocks.find((b) => b.kind === k).text;
  assert.match(box('warning').vi, /Không thử với ổ điện.*xăng/); assert.match(box('warning').en, /Never with sockets.*gasoline/);
  assert.match(box('myth').vi, /tổng điện tích hai vật không đổi/); assert.match(box('tip').vi, /thuỷ tinh cọ lụa nhiễm điện dương.*nhựa cọ len nhiễm điện âm/);
  assert.match(Q['p8ch-a1'].explain.vi, /Khi lau quạt phải nhờ người lớn rút điện\./); assert.match(Q['p8ch-a1'].explain.en, /an adult must unplug it first/);
  assert.match(Q['p8ch-a2'].prompt.vi, /không gắn đèn điện/); assert.match(Q['p8ch-a2'].prompt.en, /without electric lights/);
  ['c7-atom', 'p8-circuits'].forEach((l) => assert.ok(S.summary.links.some((x) => x.lesson === l)));
  assert.ok(S.practice.questions.some((q) => q.kind === 'connect' && q.figure));
  assert.deepEqual(chains.map((b) => b.items.length), [4, 2]); assert.equal(new Set(lines.map((i) => i.svg)).size, 6);
  const order = S.why.blocks.map((b) => b.type); assert.ok(order.indexOf('check') > order.indexOf('chain') && order.indexOf('check') < order.lastIndexOf('chain'));
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140 && H.wordCount(b.text.en) <= 45, b.text.vi));
  ['vi', 'en'].forEach((l) => { S.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text[l]) <= 14)); assert.ok(H.wordCount(S.hook.reveal[l]) <= 60); assert.ok(H.wordCount(Q['p8ch-chk1'].prompt[l]) <= 35); });
});

test('figures: signs counted, nearer means pulled, powder flies to an earthed frame', () => {
  const low = (s) => [...s.matchAll(/<polygon class="paper" points="([^"]+)"/g)].map((m) => Math.max(...m[1].split(' ').map((p) => +p.split(',')[1])));
  let svg = S.hook.figure.svg;
  assert.equal(low(svg).length, 3); assert.ok(low(svg).every((y) => Math.abs(y - 168) < 2), 'bits on the table'); assert.doesNotMatch(H.svgWords(svg, 'vi') + H.svgWords(svg, 'en') + S.hook.figure.alt.vi + S.hook.figure.alt.en, /hút|bay|attract|lift|pull/);
  assert.ok(low(S.summary.keyPoints[0].svg).every((y) => y < 130));
  assert.deepEqual(counts(lines[0].svg, ['n-plus', 'n-minus']), [5, 5]);
  assert.deepEqual(counts(lines[1].svg, ['p-plus', 'p-minus', 'w-plus', 'w-minus']), [4, 6, 4, 2]);
  const b = circles(lines[2].svg, 'ball'); assert.equal(b.length, 4); assert.equal(b[0].fill, b[1].fill); assert.notEqual(b[2].fill, b[3].fill);
  assert.ok(b[1].x - b[0].x > 40 && b[3].x - b[2].x < 52, 'threads are 40 and 52 apart at the top');
  svg = lines[3].svg; const plus = circles(svg, 'g-plus'), minus = circles(svg, 'g-minus'), comb = circles(svg, 'c-minus');
  assert.equal(plus.length, minus.length, 'the paper stays neutral'); assert.ok(comb.length && comb.every((c) => c.fill === BLUE)); assert.ok(plus.every((p, i) => p.fill === RED && p.x === minus[i].x && p.y < minus[i].y && p.y > comb[0].y));
  const shaft = (cls) => { const m = svg.match(new RegExp('class="' + cls + '" d="M[\\d.]+,([\\d.]+) V([\\d.]+)')); return m[2] - m[1]; };
  assert.ok(shaft('pull') < 0 && shaft('push') > 0 && -shaft('pull') > 1.5 * shaft('push'));
  assert.ok(circles(lines[4].svg, 's-minus').every((c) => c.x > 40 && c.x < 156));
  svg = lines[5].svg; const wire = svg.match(/class="wire" d="M([\d.]+),[\d.]+ H[\d.]+ V([\d.]+)/), ground = svg.match(/class="ground" x="[\d.]+" y="([\d.]+)"/);
  assert.equal(+wire[1], 340, 'from the frame edge'); assert.equal(wire[2], ground[1], 'down to the ground'); assert.ok(circles(svg, 'powder').every((c) => c.fill === BLUE && c.x < 240));
  /* p1: 6 protons in the nucleus, 2 + 4 electrons on the shells */
  svg = Q['p8ch-p1'].figure.svg; const core = circles(svg, 'nucleus')[0], sh = circles(svg, 'shell').map((c) => c.r), d = (p) => Math.hypot(p.x - core.x, p.y - core.y);
  assert.deepEqual(counts(svg, ['proton', 'electron']), [6, 6]); assert.ok(circles(svg, 'proton').every((p) => d(p) + p.r <= core.r)); assert.deepEqual(sh.map((r) => circles(svg, 'electron').filter((e) => Math.abs(d(e) - r) < 0.2).length), [2, 4]);
  /* p4: the rod touches the knob, the leaves are apart, and no sign on them gives the answer away */
  svg = Q['p8ch-p4'].figure.svg; const knob = circles(svg, 'knob')[0], rod = svg.match(/<rect class="rod" x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)"/).slice(1).map(Number);
  assert.ok(Math.hypot(rod[0] + rod[2] - knob.x, rod[1] + rod[3] / 2 - knob.y) <= knob.r + 0.1); assert.equal((svg.match(/class="leaf"/g) || []).length, 2);
  assert.ok(circles(svg, 'rod-sign').length === 4 && !/leaf-sign/.test(svg)); assert.doesNotMatch(Q['p8ch-p4'].figure.alt.vi + Q['p8ch-p4'].figure.alt.en, /dấu trừ|cùng dấu|both|marked/);
});

/* ===== Widget ===== */
const OK = [[1, 0, 0, 2, 2, 1], [0, 1, 1, 2, 2, 0]], LISTS = [M.RUB, M.HANG], TASKS = ['t-plastic', 't-glass', 't-repel', 't-attract'];
const btn = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = btn(w, role, v); assert.ok(b, role + ' ' + v); b.dispatch('click'); };
const play = (w, i, p) => { press(w, 'case', i); press(w, 'pick', p); };
const start = (g, edit) => { const w = H.mount(edit); press(w, 'game', g); return w; };

test('widget: right answers worked out here again', () => {
  /* who holds electrons more tightly gains them: plastic from wool, silk from glass */
  const q = { plastic: -2, wool: 2, glass: 3, silk: -3 };
  M.RUB.forEach((c, i) => {
    const t = c.id.split('-').reduce((s, k) => s + q[k], 0), key = t > 0 ? 'pos' : t < 0 ? 'neg' : 'zero';
    assert.equal(c.order.indexOf(key), OK[0][i], c.id); assert.equal(new Set(c.order).size, 3);
    if (!c.id.includes('-')) ['vi', 'en'].forEach((l) => { const n = c.why[l].match(/(\d) (?:dấu \+|plus) (?:và|and) (\d)/); assert.equal(n[1] - n[2], t); assert.ok(c.why[l].includes(t > 0 ? '+' + t : '−' + -t)); });
  });
  M.HANG.forEach((c, i) => { const s = c.two.map((m) => Math.sign(q[m] || 0)), k = !s[0] || !s[1] ? 'none' : s[0] === s[1] ? 'repel' : 'attract'; assert.equal(c.order.indexOf(k), OK[1][i], c.id); });
});
test('widget: nothing done and no result before the guess', () => {
  [0, 1].forEach((g) => { const w = start(g); LISTS[g].forEach((c, i) => {
    press(w, 'case', i); assert.doesNotMatch(w.svg(), /class="to-[ab]"/); assert.ok(!w.says('vi').includes(c.why.vi)); assert.doesNotMatch(w.says('vi'), /Đúng\.|Chưa đúng/);
    if (g) assert.ok(circles(w.svg(), 'ball').every((b) => b.fill === '#e2e8f0' && b.y === 118) && />\?</.test(w.svg())); else assert.deepEqual(counts(w.svg(), ['a-plus', 'a-minus', 'b-plus', 'b-minus']), [4, 4, 4, 4]);
  }); assert.deepEqual(w.calls, []); });
});
test('widget: doing what the words say completes each task', () => {
  assert.match(S.explore.intro.vi, /Đúng đủ 4 câu trong một trò/); S.explore.tasks.forEach((t) => assert.match(t.text.vi, /đoán đúng 2 câu/));
  const w = H.mount(); [0, 2, 0, 1].forEach((i) => play(w, i, OK[0][i])); assert.deepEqual(w.calls, [], 'the same question does not count twice');
  play(w, 4, OK[0][4]); assert.deepEqual(w.calls, TASKS.slice(0, 2)); press(w, 'game', 1);
  [0, 1, 2].forEach((i) => play(w, i, OK[1][i])); assert.equal(w.calls.length, 2); play(w, 5, OK[1][5]); assert.deepEqual(w.calls, TASKS);
  press(w, 'game', 0); press(w, 'case', 0); assert.match(w.says('vi'), /Âm \(−\)\. Nhựa giữ chặt hơn/); assert.equal(btn(w, 'pick', OK[0][0]).getAttribute('aria-pressed'), 'true');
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
    LISTS[g][0].order.forEach((k) => { const w = start(g); for (let n = 0; n < 3; n++) LISTS[g].forEach((c, i) => play(w, i, c.order.indexOf(k))); assert.deepEqual(w.calls, [], 'always ' + k); });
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
    out.push({ g, i, k, svg: w.svg(), vi: w.says('vi') + ' | ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' | ' + H.svgWords(w.svg(), 'en') });
  })));
  return out;
}
test('widget pictures after the guess: electrons, arrow, swing and signs agree with the words', () => {
  states().filter((s) => s.k !== null).forEach((s) => {
    const c = LISTS[s.g][s.i];
    if (!s.g) { const r = M.rub(c.pair, c.moved); assert.deepEqual(counts(s.svg, ['a-plus', 'a-minus', 'b-plus', 'b-minus']), [4, r.a.electrons, 4, r.b.electrons]); assert.equal(/class="to-a"/.test(s.svg), c.pair === 'plastic-wool'); assert.equal(/class="to-b"/.test(s.svg), c.pair === 'glass-silk'); return; }
    const b = circles(s.svg, 'ball'), gap = b[1].x - b[0].x, way = M.rightOf(c);
    assert.ok(gap > 2 * b[0].r, 'pieces do not overlap'); assert.ok(way === 'repel' ? gap > 100 : way === 'attract' ? gap < 100 : gap === 100);
    if (way !== 'none') { assert.equal(b[0].fill === b[1].fill, way === 'repel'); assert.deepEqual(b.map((x) => x.fill), [0, 1].map((n) => (M.signOf(c.two[n]) > 0 ? RED : BLUE))); }
  });
});
test('rule 91: every drawn figure and widget picture', () => {
  H.rule91Negatives();
  /* "proton" and "electron" are spelled alike in both languages: measured in capitals, which the shared rule lets through without a class */
  H.allSvgs(S).forEach((f) => H.checkRule91Svg(f[1].replace(/>(proton|electron)</g, (m) => m.toUpperCase()), f[0]));
  states().forEach((s, i) => H.checkRule91Svg(s.svg, 'widget state ' + i));
});

/* ===== Questions ===== */
test('right places, balance, charges recomputed, nothing seen before its question', () => {
  H.checkQuestions(lesson, { 'p8ch-chk1': 0, 'p8ch-p1': 0, 'p8ch-p2': 0, 'p8ch-p3': 0, 'p8ch-p4': 0, 'p8ch-a1': 0, 'p8ch-a2': 0 });
  H.checkBalance(lesson);
  ['vi', 'en'].forEach((l) => {
    const q = Q['p8ch-chk1'], n = H.numbersIn(q.prompt[l]), moved = H.numbersIn(q.options[0].text[l])[0]; assert.equal(n[0], n[1], 'neutral');
    assert.equal(M.charge({ protons: n[0], electrons: n[1] - moved }), n[2]); assert.ok(q.prompt[l].includes('+' + n[2]));
    assert.deepEqual(H.numbersIn(q.options[0].feedback[l]), [moved, n[0], n[1] - moved, n[2]]); assert.deepEqual(H.numbersIn(q.options[1].feedback[l]), [moved, n[0], n[1] + moved, n[2]]); assert.ok(moved > 3, 'more than the game moves');
  });
  H.checkSeenBefore(lesson, states(), 'p8ch-chk1');
});
test('what later questions ask stays out of the learning part', () => {
  const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? H.svgWords(v, 'vi') + H.svgWords(v, 'en') : v));
  const part = words([S.hook, S.explore, S.why.blocks.filter((b) => !b.question), S.summary]) + words(states().map((s) => [s.vi, s.en]));
  const hit = part.match(/proton|[Cc]hỉ (?:các |có )?electron|only electrons|hai (?:thanh|đũa) nhựa|two plastic rods|điện nghiệm|electroscope|lá kim loại|cánh quạt|\bfan\b|bụi|dust|hơi ẩm|damp|humid|gương|mirror/i); assert.equal(hit && hit[0], null);
});
test('feedback: a wrong option never states the right one; a right one does not start with "Đúng"', () => {
  Object.keys(Q).forEach((id) => Q[id].options.forEach((o) => ['vi', 'en'].forEach((l) => {
    if (o.correct) assert.doesNotMatch(o.feedback[l], /^(Đúng|Chính xác|Chuẩn|Right|Correct)/);
    else assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(Q[id], l))), id);
  })));
  const wrong = (id) => JSON.stringify(Q[id].options.slice(1).map((o) => o.feedback));
  assert.doesNotMatch(wrong('p8ch-p2'), /trung hoà|neutral/); assert.doesNotMatch(wrong('p8ch-p4'), /cùng dấu|same charge/); assert.doesNotMatch(wrong('p8ch-a1'), /cọ xát|tĩnh điện|rubbing|friction/); assert.doesNotMatch(wrong('p8ch-p3'), /đẩy|repel|repuls/);
});
