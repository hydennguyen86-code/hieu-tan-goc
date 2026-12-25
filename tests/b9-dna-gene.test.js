'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const ID = 'b9-dna-gene';
const H = require('./lesson-rules')(ID);
const lesson = H.readLesson(), S = lesson.steps, Q = H.questions(lesson);
const PLACES = { 'b9dg-chk1': 0, 'b9dg-chk2': 0, 'b9dg-p1': 0, 'b9dg-p2': 0, 'b9dg-p3': 0, 'b9dg-p4': 0, 'b9dg-p5': 0, 'b9dg-p6': 0, 'b9dg-a1': 0, 'b9dg-a2': 0 };
const DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }, RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
const pair = (s, m) => [...s].map((c) => m[c]).join('');
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const right = (id) => Q[id].options[PLACES[id]].text.vi;

/* ---------- reading letters and bonds off a drawing ---------- */
function strands(svg) {   // { name: { seq, y, x: [...] } }
  const by = {};
  Array.from(svg.matchAll(/<rect class="base"([^>]*)\/>/g)).forEach((m) => {
    const s = H.attr(m[1], 'data-s'), o = by[s] = by[s] || { seq: '', y: H.num(m[1], 'y'), x: [], w: H.num(m[1], 'width') };
    o.seq += H.attr(m[1], 'data-b') || '_'; o.x.push(H.num(m[1], 'x'));
  });
  return by;
}
/** The letter printed on a tile is its data-b. */
function printed(svg) {
  Array.from(svg.matchAll(/<rect class="base"([^>]*)\/><g class="bi-svg"><text[^>]*>([^<]*)</g)).forEach((m) => assert.equal(H.attr(m[1], 'data-b') || '?', m[2]));
}
/** Row a pairs with row b by map; n = bonded places, each with 2 (A–T, A–U) or 3 (G–C) lines between the rows. */
function paired(svg, a, b, map, n) {
  const st = strands(svg), A = st[a], B = st[b], len = n === undefined ? A.seq.length : n;
  assert.ok(A && B, a + ' ' + b);
  assert.equal(pair(A.seq.slice(0, B.seq.length), map), B.seq, a + ' with ' + b);
  const lines = Array.from(svg.matchAll(/<line class="bond"([^>]*)\/>/g), (m) => ({ x: H.num(m[1], 'x1'), y: (H.num(m[1], 'y1') + H.num(m[1], 'y2')) / 2 }));
  const lo = Math.min(A.y, B.y), hi = Math.max(A.y, B.y);
  A.x.forEach((x, i) => {
    const k = lines.filter((l) => l.y > lo && l.y < hi && l.x > x && l.x < x + A.w).length;
    assert.equal(k, i >= len ? 0 : 'GC'.includes(A.seq[i]) ? 3 : 2, a + ' bonds at ' + (i + 1));
  });
}

/* ---------- widget helpers ---------- */
const GAMES = H.mount().model.GAMES, names = Object.keys(GAMES);
const btn = (w, role, v) => w.role(role).all((e) => e.tag === 'button' && e.getAttribute('data-value') === String(v))[0];
const click = (w, role, v) => btn(w, role, v).dispatch('click');
const press = (w, role) => w.role(role).dispatch('click');
const answer = (g, i) => pair(GAMES[g].cases[i], g === 'dna' ? DNA : RNA);
const mark = (w, i) => btn(w, 'case', i).getAttribute('data-mark');
function type(w, s) { [...s].forEach((c) => click(w, 'letter', c)); press(w, 'check'); }
function play(w, g, i, ok) { click(w, 'mode', g); click(w, 'case', i); type(w, ok === true ? answer(g, i) : ok || GAMES[g].cases[i]); }
const STATES = [];
function keep(w, where) { STATES.push({ where, svg: w.svg(), vi: w.says('vi') + ' ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' ' + H.svgWords(w.svg(), 'en') }); }
names.forEach((g) => GAMES[g].cases.forEach((c, i) => {
  let w = H.mount(); click(w, 'mode', g); click(w, 'case', i); keep(w, g + i + ' start');
  click(w, 'letter', 'A'); click(w, 'letter', 'U'); keep(w, g + i + ' two letters');
  [true, c, 'UUUUU', 'TTTTT', 'CCCCC'].forEach((t) => { w = H.mount(); play(w, g, i, t); keep(w, g + i + ' open ' + t); });
}));

test(ID + ': version, valid data, options and balance', () => {
  assert.equal(lesson.version, 2);
  assert.deepEqual(Array.from(H.mount().KL.validate.lesson(H.mount().KL.lessons[ID])), []);
  H.checkQuestions(lesson, PLACES); H.checkBalance(lesson);
  assert.ok(Object.values(Q).filter((q) => q.type !== 'open').length >= 9);
  assert.ok(S.summary.links.some((x) => x.lesson === 'b9-genetics-intro'));
  assert.ok(H.wordCount(S.hook.reveal.vi) <= 60 && H.wordCount(S.hook.reveal.en) <= 60, 'reveal length');
  S.why.blocks.filter((b) => b.type === 'callout').forEach((b) => assert.ok(b.text.vi.length <= 140, b.text.vi.length + ' ' + b.text.vi));
  chain.forEach((i) => assert.ok(i.svg));
  assert.equal(S.why.blocks.filter((b) => b.kind === 'myth').length, 2);
  assert.match(S.why.blocks.find((b) => b.kind === 'warning').text.vi, /nấm mọc hoang.*nấu chín vẫn độc.*bệnh viện/);
});

test(ID + ': facts follow the sources', () => {
  const real = S.why.blocks.find((b) => b.kind === 'real').text;
  assert.equal((249e6 * 3.4e-8).toFixed(1), '8.5');   // chromosome 1 in cm: pairs x 3.4 Å
  assert.match(real.vi, /8,5 cm/); assert.match(real.en, /8\.5 cm/);
  assert.ok(Math.abs(19433 - 20000) / 20000 < 0.05);
  const all = JSON.stringify(lesson);
  assert.doesNotMatch(all, /micromet|1 500 cặp|1,500/);
  assert.equal((all.match(/21 300/g) || []).length, 1, 'the school-book value stands once, in the note');
  assert.match(S.hook.reveal.vi, /4 chữ/); assert.equal(1000 * 0.004, 4);
  assert.ok(3e9 * 0.004 > 1e6, 'millions of differences');
  assert.match(chain.find((i) => /sinh đôi/.test(i.text.vi)).text.vi, /cùng trứng/);
});

test(ID + ': every drawn pair and bond is right', () => {
  const by = (re) => chain.find((i) => re.test(i.svg)).svg;
  H.allSvgs(S).forEach(([, svg]) => printed(svg));
  let svg = by(/rule-left/), st = strands(svg);
  assert.equal(st['rule-left'].seq, 'AT'.replace('T', 'G')); assert.equal(st['rule-right'].seq, 'TC');
  const ys = Array.from(svg.matchAll(/class="bond"[^>]*y1="([\d.]+)"/g), (m) => +m[1]);
  assert.deepEqual([ys.filter((y) => y < 100).length, ys.filter((y) => y > 100).length], [2, 3]);
  svg = by(/open-top/); st = strands(svg);
  assert.equal(pair(st['open-top'].seq, DNA), st['open-low'].seq);
  assert.equal((svg.match(/class="bond"/g) || []).length, [...st['open-top'].seq.slice(0, 3)].reduce((n, c) => n + ('GC'.includes(c) ? 3 : 2), 0));
  const ends = Array.from(svg.matchAll(/x="(\d+)"[^>]*y="(\d+)"[^>]*>([35])′/g), (m) => [+m[1] < 200 ? 'L' : 'R', +m[2] < 120 ? 'top' : 'low', m[3]].join());
  assert.deepEqual(ends.sort(), ['L,low,3', 'L,top,5', 'R,low,5', 'R,top,3'], 'the strands run in opposite directions');
  svg = by(/f-old1/); st = strands(svg);
  assert.equal(pair(st['f-old1'].seq, DNA), st['f-old2'].seq);
  paired(svg, 'f-old1', 'f-new1', DNA, 4); paired(svg, 'f-old2', 'f-new2', DNA, 4);
  svg = by(/kid1-top/); st = strands(svg);
  ['mum', 'kid1', 'kid2'].forEach((k) => { paired(svg, k + '-top', k + '-low', DNA); assert.equal(st[k + '-top'].seq, st['mum-top'].seq); });
  svg = by(/t-rna/); st = strands(svg);
  paired(svg, 't-old', 't-rna', RNA); assert.equal(pair(st['t-other'].seq, DNA), st['t-old'].seq);
  assert.ok(new Set(st['t-old'].seq).size === 4, 'all four pairings are shown');
  st = strands(by(/twin1/)); assert.equal(st.twin1.seq, st.twin2.seq);
  st = strands(by(/id0/)); assert.equal(st.id0.seq, st.id2.seq); assert.notEqual(st.id0.seq, st.id1.seq);
});

test(ID + ': the helix is right-handed and to scale', () => {
  const svg = chain.find((i) => /class="rung"/.test(i.svg)).svg;
  const front = Array.from(svg.matchAll(/d="M([\d.]+),([\d.]+) L([\d.]+),([\d.]+)"[^>]*class="front"/g), (m) => m.slice(1).map(Number));
  assert.ok(front.length >= 78);
  front.forEach(([x1, y1, x2, y2]) => assert.ok(x2 > x1 && y2 >= y1, 'front strands run down to the right'));
  const w = svg.match(/d="M80,(\d+) V(\d+)[^>]*class="wide"/), t = svg.match(/d="M(\d+),150 H(\d+)[^>]*class="turn"/);
  assert.equal((w[2] - w[1]) / (t[2] - t[1]), 20 / 34);
  const rungs = Array.from(svg.matchAll(/class="rung" x1="([\d.]+)"/g), (m) => +m[1]);
  assert.equal(rungs.filter((x) => x >= +t[1] && x < +t[2]).length, 10, 'ten pairs in one turn');
});

test(ID + ': answers worked out again', () => {
  /* chk1: equal counts, equal bonds, another order */
  let svg = Q['b9dg-chk1'].figure.svg, st = strands(svg);
  paired(svg, 'x-top', 'x-low', DNA); paired(svg, 'y-top', 'y-low', DNA);
  const count = (s, set) => [...s].filter((c) => set.includes(c)).length, sorted = (s) => [...s].sort().join('');
  ['x-top', 'y-top'].forEach((k) => { assert.equal(count(st[k].seq, 'AT'), 4); assert.equal(count(st[k].seq, 'GC'), 4); assert.match(Q['b9dg-chk1'].figure.alt.vi, new RegExp(st[k].seq)); });
  assert.equal(sorted(st['x-top'].seq), sorted(st['y-top'].seq));
  assert.notEqual(st['x-top'].seq, st['y-top'].seq); assert.notEqual([...st['x-top'].seq].reverse().join(''), st['y-top'].seq);
  assert.notEqual([...st['x-low'].seq].reverse().join(''), st['y-top'].seq, 'not the same piece turned round');
  /* p1 */
  const tpl = Q['b9dg-p1'].prompt.vi.match(/[ATGC](?:–[ATGC])+/)[0].replace(/–/g, '');
  assert.equal(strands(Q['b9dg-p1'].figure.svg)['p1-old'].seq, tpl);
  const fits = Q['b9dg-p1'].options.map((o) => o.text.vi.replace(/–/g, '') === pair(tpl, DNA)); assert.deepEqual(fits, [true, false, false, false]);
  /* p2: one wrong place, and only the right option both names it and mends it */
  st = strands(Q['b9dg-p2'].figure.svg);
  const t = st['p2-old'].seq, m = st['p2-rna'].seq, bad = [...t].map((c, i) => (RNA[c] === m[i] ? 0 : i + 1)).filter(Boolean);
  assert.equal(bad.length, 1);
  Q['b9dg-p2'].options.forEach((o, i) => { const [, n, c, fix] = o.text.vi.match(/Ô (\d): khuôn là ([ATGC]) nên phải ghi ([ATGCU])/); assert.equal(t[n - 1], c); assert.equal(RNA[c] === fix && +n === bad[0], i === 0); });
  assert.match(Q['b9dg-p2'].explain.vi, new RegExp([...pair(t, RNA)].join('–')));
  /* p3 */
  const a = H.numbersIn(Q['b9dg-p3'].prompt.vi)[0], g = (100 - 2 * a) / 2;
  assert.equal(right('b9dg-p3'), g + '%'); assert.equal(2 * a + 2 * g, 100);
  /* p4: two rounds with old (1) and new (0) strands */
  let mol = [[1, 1]]; for (let i = 0; i < 2; i++) mol = mol.flatMap(([x, y]) => [[x, 0], [0, y]]);
  assert.equal(mol.length, 4); assert.equal(right('b9dg-p4'), mol.filter((p) => p[0] + p[1]).length + ' phân tử');
  /* p6 */
  const [len, xat, xgc, yat, ygc] = H.numbersIn(Q['b9dg-p6'].prompt.vi), X = 2 * xat + 3 * xgc, Y = 2 * yat + 3 * ygc;
  assert.equal(xat + xgc, len); assert.equal(yat + ygc, len); assert.ok(X < Y);
  assert.match(right('b9dg-p6'), /Đoạn X.*ít liên kết hydrogen/); assert.match(Q['b9dg-p6'].explain.vi, new RegExp('= ' + X + '.*= ' + Y));
  /* a1 */
  const need = H.numbersIn(Q['b9dg-a1'].prompt.vi)[0]; let n = 0, c = 1; while (c < need) { c *= 2; n++; }
  assert.equal(need, 2000); assert.equal(right('b9dg-a1'), n + ' vòng'); assert.match(Q['b9dg-a1'].explain.vi, /1 024.*2 048/); assert.equal(c, 2048);
  Array.from(Q['b9dg-a1'].figure.svg.matchAll(/data-n="(\d)">(.*?)<\/g>/g)).forEach((r) => assert.equal((r[2].match(/<line/g) || []).length, 2 * r[1]));
  /* a2: 100 %, heights to scale, U present, partners unequal; rounded from the reference genome */
  const part = Array.from(Q['b9dg-a2'].figure.svg.matchAll(/class="part" data-b="(.)"[^>]*height="(\d+)"/g), (r) => [r[1], r[2] / 4]), P = Object.fromEntries(part);
  assert.deepEqual(P, { A: Math.round(29.94), U: Math.round(32.08), G: Math.round(19.61), C: Math.round(18.37) });
  assert.equal(P.A + P.U + P.G + P.C, 100); assert.ok(P.A !== P.U && P.G !== P.C && !('T' in P));
  part.forEach(([b, v]) => assert.match(Q['b9dg-a2'].figure.alt.vi, new RegExp(b + ' ' + v + '%')));
  assert.equal(right('b9dg-a2'), 'RNA một mạch');
});

test(ID + ': labels of all figures and widget states', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(S); assert.ok(figs.length >= 24);
  figs.concat(STATES.map((s) => [s.where, s.svg])).forEach(([where, svg]) => H.checkRule91Svg(svg, where));
});

test(ID + ': no answer can be read before its question', () => {
  H.checkSeenBefore(lesson, STATES.map((s) => ({ vi: s.vi, en: s.en })), 'b9dg-chk1');
  const early = ['b9dg-p1', 'b9dg-p2'].map((id) => strands(Q[id].figure.svg)).flatMap((s) => Object.values(s).map((r) => r.seq));
  names.forEach((g) => GAMES[g].cases.forEach((c) => early.forEach((s) => assert.ok(!s.includes(c), c + ' is not in a later question'))));
});

/* ===== Widget ===== */
test(ID + ': the model pairs letters', () => {
  const m = H.mount().model;
  assert.equal(m.complement('ATGCTA'), 'TACGAT'); assert.equal(m.transcribe('ATGCTA'), 'UACGAU');
  assert.equal(m.complement('TACGGC'), 'ATGCCG'); assert.equal(m.transcribe('TACGGC'), 'AUGCCG'); assert.equal(m.transcribe('gctacg'), 'CGAUGC');
  names.forEach((g) => { const cs = GAMES[g].cases; assert.equal(new Set(cs).size, 4); cs.forEach((c, i) => { assert.equal(GAMES[g].make(c), answer(g, i)); assert.equal(new Set(c).size, 4); }); });
});

test(ID + ': the picture shows the rule on the sample, the partner strand only after the check', () => {
  STATES.forEach((s) => {
    const g = s.where.slice(0, 3), i = +s.where[3], map = g === 'dna' ? DNA : RNA, st = strands(s.svg);
    paired(s.svg, 'sample-top', 'sample-bottom', map); assert.equal(st['work-top'].seq, GAMES[g].cases[i]); printed(s.svg);
    if (/open/.test(s.where)) paired(s.svg, 'work-top', 'work-bottom', map);
    else assert.equal(st['work-bottom'].seq, /start/.test(s.where) ? '_____' : 'AU___');
    const red = (s.svg.match(/stroke="#b91c1c"/g) || []).length, typed = s.where.split('open ')[1];
    if (typed && typed !== 'true') assert.equal(red, [...typed].filter((c, k) => c !== answer(g, i)[k]).length, s.where);
    else assert.equal(red, 0);
  });
});

test(ID + ': two first checks finish each task; nothing is done at the start', () => {
  const w = H.mount(); assert.deepEqual(w.calls, []);
  press(w, 'check'); assert.match(w.says('vi'), /đủ năm chữ/); assert.deepEqual(w.calls, []);
  names.forEach((g) => {
    const v = H.mount(); play(v, g, 0, true); play(v, g, 0, true); assert.deepEqual(v.calls, [], 'the same piece twice counts once');
    play(v, g, 3, true); assert.deepEqual([...new Set(v.calls)], [GAMES[g].task]);
  });
  const u = H.mount(); click(u, 'letter', 'A'); press(u, 'undo'); type(u, answer('dna', 0)); assert.equal(mark(u, 0), 'ok', 'undo takes a letter back');
});

test(ID + ': a miss locks the piece until a new one is right; all reopen when none is left', () => {
  names.forEach((g) => {
    const w = H.mount();
    play(w, g, 0, false); assert.equal(mark(w, 0), 'lock'); assert.match(w.says('vi'), /Chưa đúng.*y hệt mạch khuôn/);
    type(w, answer(g, 0)); assert.equal(mark(w, 0), 'lock', 'a second try is not counted');
    click(w, 'case', 1); click(w, 'case', 0); assert.match(w.says('vi'), /để sau/);
    type(w, answer(g, 1)); assert.equal(mark(w, 0), ''); assert.equal(mark(w, 1), 'ok'); assert.match(w.says('vi'), /đã mở lại/);
    [0, 2, 3].forEach((i) => play(w, g, i, false));
    assert.match(w.says('vi'), /thử lại các đoạn còn lại/); [0, 2, 3].forEach((i) => assert.equal(mark(w, i), ''));
    assert.deepEqual(w.calls, []);
    type(w, answer(g, 3)); assert.equal(mark(w, 3), 'ok', 'the piece on screen starts afresh');
    assert.deepEqual([...new Set(w.calls)], [GAMES[g].task]);
  });
});

test(ID + ': all wrong, one letter everywhere, or every button in order does not finish a task', () => {
  names.forEach((g) => ['', 'AAAAA', 'TTTTT', 'GGGGG', 'CCCCC', 'UUUUU', 'ATGCU'].forEach((s) => {
    const w = H.mount(); for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) play(w, g, i, s || false);
    assert.deepEqual(w.calls, [], g + ' ' + s);
  }));
  const w = H.mount(); for (let r = 0; r < 4; r++) w.buttons().forEach((b) => b.dispatch('click')); assert.deepEqual(w.calls, []);
});

test(ID + ': wrong letters get their own reason; buttons are kept', () => {
  const say = (g, s) => { const w = H.mount(); play(w, g, 0, s); return w.says('vi'); };
  assert.match(say('dna', 'GUACU'), /DNA không có chữ U/); assert.match(say('rna', 'ATGCT'), /RNA không có chữ T/); assert.match(say('dna', 'GTCCT'), /Ô 3: chữ T trên khuôn ghép với A/);
  const w = H.mount(), before = w.buttons(); play(w, 'rna', 1, true); play(w, 'dna', 2, false);
  assert.ok(w.buttons().every((b, i) => b === before[i]));
  assert.equal(btn(w, 'mode', 'dna').getAttribute('aria-pressed'), 'true');
});
