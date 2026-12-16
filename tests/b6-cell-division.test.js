/* Divider model (2^n cells), the grow/divide state machine, drawn figures (cells and nuclei counted from the SVG strings),
 * questions/answers recomputed, structure, and the widget run in a fake DOM for b6-cell-division (KHTN 6 Bài 20).
 * Vietnamese wording is NOT checked (only non-empty / both languages present). Expected values are worked out here, not read from the code. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

const LESSON = 'b6-cell-division';
const { KL, ctx, run } = load({ lessons: [LESSON, 'b6-cells'] });
const W = KL.widgets[LESSON + '/divider'];
const M = W.model;
const lesson = KL.lessons[LESSON];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps === undefined ? 0.15 : eps), (msg || '') + ' expected ' + b + ' got ' + a);
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const supOf = (n) => String(n).split('').map((d) => SUPS[+d]).join('');
const supVal = (s) => Number(s.split('').map((c) => SUPS.indexOf(c)).join(''));
const spaced = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const count = (s, re) => (s.match(re) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };

/* ---------- reading SVG strings ---------- */
const nucOf = (s) => count(s, /<circle class="nuc"/g);
const cellsOf = (s) => count(s, /<g class="cell">/g);
const cell2Of = (s) => count(s, /<g class="cell2">/g);
const textsAll = (s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsVi = (s) => [...s.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const textsEn = (s) => [...s.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]);
const attr = (tag, k) => { const m = tag.match(new RegExp('\\s' + k + '="([^"]*)"')); return m ? m[1] : null; };
/** the <g class="cell"> groups of a figure, each with its outer shape and nuclei */
function groups(s, cls) {
  return [...s.matchAll(new RegExp('<g class="' + cls + '">(.*?)</g>', 'g'))].map((m) => {
    const inner = m[1];
    const shape = inner.match(/<(circle|rect|ellipse)\b(?![^>]*class="nuc")[^>]*>/)[0];
    const kind = shape.match(/^<(\w+)/)[1];
    const nuc = [...inner.matchAll(/<circle class="nuc"[^>]*>/g)].map((n) => ({ cx: +attr(n[0], 'cx'), cy: +attr(n[0], 'cy'), r: +attr(n[0], 'r') }));
    const o = { kind, nuc, fill: attr(shape, 'fill') };
    if (kind === 'circle') Object.assign(o, { cx: +attr(shape, 'cx'), cy: +attr(shape, 'cy'), r: +attr(shape, 'r'), w: 2 * +attr(shape, 'r'), h: 2 * +attr(shape, 'r') });
    else if (kind === 'ellipse') Object.assign(o, { cx: +attr(shape, 'cx'), cy: +attr(shape, 'cy'), rx: +attr(shape, 'rx'), ry: +attr(shape, 'ry'), w: 2 * +attr(shape, 'rx'), h: 2 * +attr(shape, 'ry') });
    else Object.assign(o, { x: +attr(shape, 'x'), y: +attr(shape, 'y'), w: +attr(shape, 'width'), h: +attr(shape, 'height'), cx: +attr(shape, 'x') + attr(shape, 'width') / 2, cy: +attr(shape, 'y') + attr(shape, 'height') / 2 });
    return o;
  });
}
const area = (g) => (g.kind === 'circle' ? Math.PI * g.r * g.r : g.kind === 'ellipse' ? Math.PI * g.rx * g.ry : g.w * g.h);
const pathsOf = (s, stroke) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L(-?[\d.]+),(-?[\d.]+)" stroke="([^"]*)" stroke-width="([\d.]+)"/g)]
  .filter((m) => !stroke || m[5] === stroke).map((m) => ({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4], w: +m[6] }));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const [growPic, limitPic] = chains[0].items.map(svgOf);
const [splitPic, doublePic, powersPic] = chains[1].items.map(svgOf);
const [bodyPic, singlePic, scratchPic, replacePic] = chains[2].items.map(svgOf);
const hookPic = svgOf(steps.hook.figure);
const mapPic = svgOf(steps.summary.figure);

/* ---------- every question ---------- */
const qHook = steps.hook;
const questions = [].concat(checks, practice, apply);
const q = (id) => questions.find((x) => x.id === id);

/* ---------- every string of the lesson (both languages) ---------- */
const pairs = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if ('vi' in o || 'en' in o) { pairs.push({ where, o }); return; }
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson, 'lesson');
const everyText = [];            // {where, lang, text}: pairs, svg text, widget messages
pairs.forEach(({ where, o }) => { everyText.push({ where, lang: 'vi', text: o.vi }); everyText.push({ where, lang: 'en', text: o.en }); });
figures.forEach(({ where, fig }) => { textsVi(fig.svg).forEach((t) => everyText.push({ where: where + ' svg', lang: 'vi', text: t })); textsEn(fig.svg).forEach((t) => everyText.push({ where: where + ' svg', lang: 'en', text: t })); });
const widgetMessages = [];
['grew', 'full', 'too-small', 'divided', 'max', 'reset'].forEach((ev) => { for (let n = ev === 'divided' ? 1 : 0; n <= 10; n++) widgetMessages.push({ ev, n, m: M.message(ev, { n, mature: false }) }); });
widgetMessages.forEach(({ ev, n, m }) => { everyText.push({ where: 'message ' + ev + ' n=' + n, lang: 'vi', text: m.vi }); everyText.push({ where: 'message ' + ev + ' n=' + n, lang: 'en', text: m.en }); });

/* ================= 1. structure ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, LESSON);
  assert.equal(typeof W, 'function', 'widget registered');
  assert.equal(steps.explore.widget, LESSON + '/divider');
  assert.equal(chains.length, 3);
  same(chains.map((c) => c.items.length), [2, 3, 4]);
  assert.equal(checks.length, 2);
  same(blocks.filter((b) => b.type === 'callout').map((b) => b.kind), ['myth', 'myth', 'myth', 'tip', 'model']);
  assert.equal(practice.length, 7);
  assert.equal(apply.length, 3);
  assert.equal(steps.summary.keyPoints.length, 5);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
});

test('manifest: grade 6 biology, needs b6-cells', () => {
  const n = KL.nodes[LESSON];
  assert.ok(n, 'in the manifest');
  assert.equal(n.grade, 6);
  assert.equal(n.subject, 'biology');
  same(n.prerequisites, ['b6-cells']);
  assert.ok(KL.nodeOrder.includes(LESSON));
  assert.ok(KL.nodeOrder.indexOf('b6-cells') < KL.nodeOrder.indexOf(LESSON), 'prerequisite comes first');
});

test('summary.links includes b6-cells (and b7-growth); there is a kind "connect" question about b6-cells', () => {
  const links = steps.summary.links.map((l) => l.lesson);
  assert.ok(links.includes('b6-cells'));
  assert.ok(links.includes('b7-growth'));
  links.forEach((id) => { assert.ok(KL.nodes[id], 'link target in manifest: ' + id); assert.ok(KL.nodeOrder.includes(id)); });
  steps.summary.links.forEach((l) => assert.ok(l.note.vi.trim() && l.note.en.trim(), 'link note'));
  const connect = [qHook].concat(questions).filter((x) => x.kind === 'connect');
  assert.ok(connect.length >= 1, 'at least one connect question');
  assert.equal(connect[0].id, 'p-connect-parts');
  assert.equal(connect[0].type, 'mcq');
  // it asks about the parts of a cell (the previous lesson) and the right answer is the nucleus
  const right = connect[0].options.filter((o) => o.correct);
  assert.equal(right.length, 1);
  assert.ok(/nucleus/i.test(right[0].text.en));
  assert.equal(right[0].text.vi, 'Nhân');
  assert.ok(steps.review.cards.some((c) => c.id === 'to-cells'), 'a review card also connects back');
});

test('ids are unique: questions, explore tasks, review cards', () => {
  const qids = questions.map((x) => x.id);
  assert.equal(new Set(qids).size, qids.length, 'question ids');
  qids.forEach((id) => assert.ok(id && typeof id === 'string'));
  same(qids, ['c-four', 'c-adult', 'p-steps', 'p-six', 'p-five', 'p-reach', 'p-no-divide', 'p-grow-or-divide', 'p-connect-parts', 'a-scratch', 'a-breakfast', 'a-soup']);
  const tids = steps.explore.tasks.map((t) => t.id);
  assert.equal(new Set(tids).size, tids.length, 'task ids');
  same(tids, ['grow-limit', 'first-split', 'three', 'reach']);
  steps.explore.tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' is ticked by the widget'));
  const cids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cids).size, cids.length, 'card ids');
  assert.equal(cids.length, 8);
});

test('terms exist in both languages and include the textbook words', () => {
  const en = lesson.terms.map((t) => t.en.toLowerCase());
  ['daughter cell', 'parent cell', 'mature cell', 'metabolism', 'cell division', 'nucleus', 'cytoplasm', 'multicellular organism', 'single-celled organism', 'growth']
    .forEach((w) => assert.ok(en.includes(w), 'term ' + w));
  assert.equal(lesson.terms.length, 10);
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim().length > 0 && t.en.trim().length > 0); assert.ok(!VN.test(t.en), 'en term has Vietnamese letters: ' + t.en); });
  assert.equal(new Set(lesson.terms.map((t) => t.vi)).size, lesson.terms.length, 'no repeated term');
});

/* ================= 2. both languages everywhere, number formats, nothing scary ================= */
test('every string has both vi and en, `en` has no Vietnamese letters, decimals follow each language', () => {
  const plainKeys = new Set(['id', 'kind', 'lang', 'source', 'verified', 'url', 'svg', 'widget', 'type', 'lesson', 'bucket']);
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) { assert.equal(typeof o.vi, 'string', where + ' vi'); assert.equal(typeof o.en, 'string', where + ' en'); return; }
    Object.keys(o).forEach((k) => {
      if (typeof o[k] === 'string') assert.ok(plainKeys.has(k), where + '.' + k + ' is a plain string without vi/en');
      else walk(o[k], where + '.' + k);
    });
  })(lesson, 'lesson');
  assert.ok(pairs.length > 100, 'many bilingual pairs: ' + pairs.length);
  everyText.forEach(({ where, lang, text }) => {
    assert.ok(text.trim().length > 0, where + ' ' + lang + ' empty');
    if (lang === 'en') { assert.ok(!VN.test(text), where + ' en has Vietnamese letters: ' + text); assert.ok(!/\d,\d/.test(text), where + ' en decimal comma: ' + text); }
    else assert.ok(!/\d\.\d/.test(text), where + ' vi decimal point: ' + text);
  });
});

test('numbers of 1 000 and more use a space as thousands separator (lesson text, figure text, widget messages)', () => {
  everyText.forEach(({ where, lang, text }) => {
    assert.ok(!/(?<![\d.,])\d{4,}(?![\d.,])/.test(text), where + ' ' + lang + ' has an unspaced number: ' + text);
    assert.ok(!/\d[.,]\d{3}(?!\d)/.test(text), where + ' ' + lang + ' has . or , as thousands separator: ' + text);
  });
  // the widget's own formatter, checked against an independent spaced() function
  [0, 7, 999, 1000, 1024, 12345, 1000000].forEach((n) => assert.equal(M.fmt(n), spaced(n)));
  assert.equal(M.fmt(1024), '1 024');
  // and it really appears in the widget text at 10 divisions
  assert.ok(M.message('max', { n: 10, mature: false }).vi.includes('1 024'));
  assert.ok(M.message('max', { n: 10, mature: false }).en.includes('1 024'));
});

test('nothing scary: no tumour / cancer words anywhere (text, alt, svg, widget messages)', () => {
  const SCARY = /ung thư|khối u|cancer|tumo|carcinom|u ác/i;
  assert.ok(!SCARY.test(JSON.stringify(lesson)), 'lesson');
  everyText.forEach(({ where, text }) => assert.ok(!SCARY.test(text), where + ': ' + text));
  assert.ok(!SCARY.test(JSON.stringify(M.TARGETS)));
});

test('every figure has a bilingual alt, vi/en texts come in pairs, svg is well formed', () => {
  assert.equal(figures.length, 22);
  figures.forEach(({ where, fig }) => {
    assert.ok(fig.alt && fig.alt.vi.trim() && fig.alt.en.trim(), where + ' alt');
    assert.ok(!VN.test(fig.alt.en), where + ' alt en has Vietnamese letters');
    assert.ok(fig.svg.startsWith('<svg') && fig.svg.endsWith('</svg>'), where + ' svg');
    assert.equal(textsVi(fig.svg).length, textsEn(fig.svg).length, where + ' vi/en text count');
    assert.ok(textsVi(fig.svg).length >= 1 || textsAll(fig.svg).length === 0, where + ' has labels');
    assert.equal(count(fig.svg, /<g\b/g), count(fig.svg, /<\/g>/g), where + ' <g> balanced');
    assert.equal(count(fig.svg, /<svg\b/g), 1);
  });
});

test('every shape stays inside its viewBox', () => {
  figures.forEach(({ where, fig }) => {
    const vb = fig.svg.match(/viewBox="0 0 (\d+) (\d+)"/); const VW = +vb[1], VH = +vb[2];
    [...fig.svg.matchAll(/<circle\b[^>]*>/g)].forEach((m) => {
      const cx = +attr(m[0], 'cx'), cy = +attr(m[0], 'cy'), r = +attr(m[0], 'r');
      assert.ok(cx - r >= -0.5 && cx + r <= VW + 0.5 && cy - r >= -0.5 && cy + r <= VH + 0.5, where + ' circle ' + m[0]);
    });
    [...fig.svg.matchAll(/<ellipse\b[^>]*>/g)].forEach((m) => {
      const cx = +attr(m[0], 'cx'), cy = +attr(m[0], 'cy'), rx = +attr(m[0], 'rx'), ry = +attr(m[0], 'ry');
      assert.ok(cx - rx >= -0.5 && cx + rx <= VW + 0.5 && cy - ry >= -0.5 && cy + ry <= VH + 0.5, where + ' ellipse ' + m[0]);
    });
    [...fig.svg.matchAll(/<rect\b[^>]*>/g)].forEach((m) => {
      const x = +attr(m[0], 'x') || 0, y = +attr(m[0], 'y') || 0, w = +attr(m[0], 'width'), h = +attr(m[0], 'height');
      assert.ok(x >= -0.5 && y >= -0.5 && x + w <= VW + 0.5 && y + h <= VH + 0.5, where + ' rect ' + m[0]);
    });
  });
});

/* ================= 3. the pure model ================= */
test('model constants', () => {
  assert.equal(M.MAX_N, 10);
  same(M.TARGETS, [100, 10, 30, 500, 1000]);
  same(M.STAGES, ['grow', 'nucleus', 'cytoplasm']);
  assert.equal(M.TARGETS[0], 100, 'the first target is the one in the "reach" task');
  assert.ok(/100/.test(steps.explore.tasks[3].text.vi) && /100/.test(steps.explore.tasks[3].text.en));
  same(M.start(), { n: 0, mature: false });
  assert.notEqual(M.start(), M.start(), 'fresh object each time');
});

test('cellsAfter: the textbook values and 2^n over a range of n and start', () => {
  [[0, 1], [1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [6, 64], [7, 128], [10, 1024]].forEach(([n, c]) => assert.equal(M.cellsAfter(n), c, n + ' divisions'));
  assert.equal(M.cellsAfter(2, 3), 12);
  assert.equal(M.cellsAfter(0, 7), 7);
  for (let s = 1; s <= 20; s++) for (let n = 0; n <= 30; n++) assert.equal(M.cellsAfter(n, s), s * 2 ** n, 'start ' + s + ', n ' + n);
  for (let n = 1; n <= 30; n++) assert.equal(M.cellsAfter(n), 2 * M.cellsAfter(n - 1), 'doubles at n=' + n);
  assert.equal(M.cellsAfter(3, undefined), 8);
  assert.equal(M.cellsAfter(3, null), 8);
});

test('divisionsToReach: textbook values and ceil(log2(target/start)) over a range', () => {
  assert.equal(M.divisionsToReach(100), 7);
  assert.equal(M.divisionsToReach(1000), 10);
  assert.equal(M.divisionsToReach(1), 0);
  assert.equal(M.divisionsToReach(100, 3), 6);
  assert.equal(M.divisionsToReach(64), 6);
  assert.equal(M.divisionsToReach(65), 7);
  assert.equal(M.divisionsToReach(0), 0);
  for (let s = 1; s <= 12; s++) for (let t = 1; t <= 2500; t++) {
    const n = M.divisionsToReach(t, s);
    assert.equal(n, t <= s ? 0 : Math.ceil(Math.log2(t / s) - 1e-12), 'target ' + t + ' start ' + s);
    assert.ok(s * 2 ** n >= t, 'enough: ' + t + '/' + s);
    assert.ok(n === 0 || s * 2 ** (n - 1) < t, 'the fewest: ' + t + '/' + s);
  }
  // exact powers of two sit exactly on the boundary
  for (let k = 0; k <= 20; k++) { assert.equal(M.divisionsToReach(2 ** k), k); assert.equal(M.divisionsToReach(2 ** k + 1), k + 1); }
  assert.equal(M.divisionsToReach(10, 0), Infinity, 'no cells to start with can never reach anything');
});

test('every quiz target is reachable inside the widget (at most MAX_N divisions)', () => {
  const fewest = { 100: 7, 10: 4, 30: 5, 500: 9, 1000: 10 };   // 128, 16, 32, 512, 1024
  M.TARGETS.forEach((t) => { assert.equal(M.divisionsToReach(t), fewest[t], 'target ' + t); assert.ok(fewest[t] <= M.MAX_N); });
  assert.equal(new Set(M.TARGETS).size, M.TARGETS.length);
});

test('table(n, start): rows n = 0..n with start·2^n cells', () => {
  same(M.table(3), [{ n: 0, cells: 1 }, { n: 1, cells: 2 }, { n: 2, cells: 4 }, { n: 3, cells: 8 }]);
  same(M.table(0), [{ n: 0, cells: 1 }]);
  same(M.table(2, 5), [{ n: 0, cells: 5 }, { n: 1, cells: 10 }, { n: 2, cells: 20 }]);
  for (let n = 0; n <= 10; n++) {
    const t = M.table(n);
    assert.equal(t.length, n + 1);
    t.forEach((r, i) => { assert.equal(r.n, i); assert.equal(r.cells, 2 ** i); });
  }
  same(M.table(5).map((r) => r.cells), [1, 2, 4, 8, 16, 32], 'the table figure');
});

test('sup and fmt', () => {
  for (let n = 0; n <= 20; n++) assert.equal(M.sup(n), supOf(n));
  assert.equal(M.sup(10), '¹⁰');
  assert.equal(M.sup(3), '³');
});

test('layout: square slots, as big as fit, never overflow the box, wider grid on a tie', () => {
  const w = 600, h = 308, maxSlot = 150;
  for (let count = 1; count <= 1024; count++) {
    const L = M.layout(count, w, h, maxSlot);
    let best = 0;
    for (let cols = 1; cols <= count; cols++) best = Math.max(best, Math.min(w / cols, h / Math.ceil(count / cols), maxSlot));
    near(L.slot, best, 'count ' + count, 1e-9);
    assert.ok(L.cols * L.rows >= count, 'enough slots for ' + count);
    assert.equal(L.rows, Math.ceil(count / L.cols));
    assert.ok(L.cols * L.slot <= w + 1e-6 && L.rows * L.slot <= h + 1e-6, 'fits for ' + count);
    assert.ok(L.slot <= maxSlot + 1e-9);
  }
  same(M.layout(1, w, h, maxSlot), { cols: 1, rows: 1, slot: 150 });
  same(M.layout(2, w, h, maxSlot), { cols: 2, rows: 1, slot: 150 }, 'tie: the wider grid');
  assert.equal(M.layout(4, w, h, maxSlot).slot, 150);
  assert.equal(M.layout(8, w, h, maxSlot).slot, 150);                       // 4 x 2 -> 150
  assert.equal(M.layout(16, w, h, maxSlot).slot, 100);                      // 6 x 3: 600 / 6 = 100 (3 rows of 100 fit in 308)
  assert.equal(M.layout(1, 100, 80).slot, 80, 'no maxSlot: limited by the box');
});

test('act: the table of what each button does in each state', () => {
  const expect = (state, action, event, to) => { const r = M.act(state, action); assert.equal(r.event, event, JSON.stringify(state) + ' ' + action); same(r.state, to, JSON.stringify(state) + ' ' + action); };
  for (let n = 0; n <= 10; n++) {
    expect({ n, mature: false }, 'grow', 'grew', { n, mature: true });
    expect({ n, mature: true }, 'grow', 'full', { n, mature: true });
    expect({ n, mature: false }, 'divide', 'too-small', { n, mature: false });
    expect({ n, mature: true }, 'divide', n < 10 ? 'divided' : 'max', n < 10 ? { n: n + 1, mature: false } : { n, mature: true });
    [false, true].forEach((m) => expect({ n, mature: m }, 'reset', 'reset', { n: 0, mature: false }));
    [false, true].forEach((m) => expect({ n, mature: m }, 'jump', 'none', { n, mature: m }));
  }
});

test('act: the cell never divides before it has grown (random walk, plus the shortest way to the top)', () => {
  let seed = 20261203;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  let s = M.start(), grownSince = false, divides = 0;
  for (let i = 0; i < 20000; i++) {
    const a = ['grow', 'divide', 'grow', 'divide', 'divide', 'reset'][Math.floor(rnd() * 6)];
    const before = JSON.parse(JSON.stringify(s));
    const r = M.act(s, a);
    same(s, before, 'act does not mutate its input');
    if (a === 'reset') { grownSince = false; divides = 0; }
    if (a === 'grow' && r.event === 'grew') grownSince = true;
    if (r.event === 'divided') {
      assert.ok(grownSince, 'divided without growing first at step ' + i);
      assert.equal(before.mature, true);
      assert.equal(r.state.n, before.n + 1);
      assert.equal(r.state.mature, false, 'daughter cells start small');
      grownSince = false; divides++;
    } else if (a !== 'reset') assert.equal(r.state.n, before.n, 'n only changes when a division happens: ' + a + ' ' + r.event);
    assert.ok(r.state.n >= 0 && r.state.n <= 10);
    assert.equal(r.state.n, divides, 'n counts the divisions since the last reset');
    if (r.state.n > 0) assert.ok(r.state.mature === false || grownSince, 'mature again only after a grow');
    assert.equal(M.cellsAfter(r.state.n), 2 ** divides);
    s = r.state;
  }
  // shortest way to n divisions is grow, divide, grow, divide ...
  s = M.start();
  for (let n = 1; n <= 10; n++) { s = M.act(s, 'grow').state; s = M.act(s, 'divide').state; assert.equal(s.n, n); assert.equal(M.cellsAfter(s.n), 2 ** n); }
  assert.equal(M.act(M.act(s, 'grow').state, 'divide').event, 'max');
  // divide, divide, divide on a young cell never gets anywhere
  s = M.start();
  for (let i = 0; i < 5; i++) { const r = M.act(s, 'divide'); assert.equal(r.event, 'too-small'); s = r.state; }
  same(s, { n: 0, mature: false });
});

test('checkReach: enough / fewest / ok for every target and k', () => {
  same(M.checkReach(100, 6), { cells: 64, enough: false, fewest: 7, ok: false });
  same(M.checkReach(100, 7), { cells: 128, enough: true, fewest: 7, ok: true });
  same(M.checkReach(100, 8), { cells: 256, enough: true, fewest: 7, ok: false });
  M.TARGETS.forEach((t) => {
    let fewest = 0; while (2 ** fewest < t) fewest++;
    for (let k = 0; k <= 14; k++) {
      const r = M.checkReach(t, k);
      assert.equal(r.cells, 2 ** k);
      assert.equal(r.enough, 2 ** k >= t, t + ' k=' + k);
      assert.equal(r.fewest, fewest);
      assert.equal(r.ok, k === fewest, t + ' k=' + k);
      assert.ok(!r.ok || r.enough, 'ok implies enough');
    }
    assert.equal([...Array(15).keys()].filter((k) => M.checkReach(t, k).ok).length, 1, 'exactly one right answer for ' + t);
  });
  same(M.checkReach(100, 5, 3), { cells: 96, enough: false, fewest: 6, ok: false });
  same(M.checkReach(100, 6, 3), { cells: 192, enough: true, fewest: 6, ok: true });
});

test('message: every event has both languages, numbers come from the state', () => {
  ['grew', 'full', 'too-small', 'divided', 'max', 'reset', 'none'].forEach((ev) => {
    const m = M.message(ev, { n: 3, mature: false });
    if (ev === 'none') { assert.equal(m.vi, ''); assert.equal(m.en, ''); } else { assert.ok(m.vi.length > 10 && m.en.length > 10, ev); assert.ok(!VN.test(m.en), ev + ' en'); }
  });
  for (let n = 1; n <= 10; n++) {
    const m = M.message('divided', { n, mature: false });
    assert.ok(m.vi.includes(spaced(2 ** (n - 1)) + ' → ' + spaced(2 ** n)), 'divided vi n=' + n + ': ' + m.vi);
    assert.ok(m.en.includes(spaced(2 ** (n - 1)) + ' → ' + spaced(2 ** n)), 'divided en n=' + n);
  }
  assert.ok(M.message('max', { n: 10, mature: true }).vi.includes('10 lần') && M.message('max', { n: 10, mature: true }).vi.includes('1 024 tế bào'));
  assert.ok(M.message('max', { n: 10, mature: true }).en.includes('10 divisions, 1 024 cells'));
  // singular / plural: one cell at the start, "each cell" afterwards
  assert.ok(M.message('grew', { n: 0, mature: false }).en.includes('the cell got bigger'));
  assert.ok(M.message('grew', { n: 2, mature: false }).en.includes('each cell got bigger'));
  assert.ok(M.message('grew', { n: 2, mature: false }).vi.includes('mỗi tế bào'));
  assert.ok(!M.message('grew', { n: 0, mature: false }).vi.includes('mỗi tế bào'));
  // the science in the messages: grows both parts, nucleus first
  assert.ok(M.message('grew', { n: 0, mature: false }).vi.includes('nhân') && M.message('grew', { n: 0, mature: false }).en.includes('nucleus'));
  assert.ok(M.message('divided', { n: 1, mature: false }).en.indexOf('nucleus') < M.message('divided', { n: 1, mature: false }).en.indexOf('cytoplasm'));
  assert.ok(M.message('divided', { n: 1, mature: false }).vi.indexOf('Nhân chia trước') === 0);
});

/* ================= 4. the figures (counted from the SVG strings) ================= */
test('in EVERY figure: nuclei = normal cells + 2 x dividing cells, and every cell has exactly its nuclei', () => {
  let withCells = 0;
  figures.forEach(({ where, fig }) => {
    const s = fig.svg;
    assert.equal(nucOf(s), cellsOf(s) + 2 * cell2Of(s), where + ': nuclei vs cells');
    groups(s, 'cell').forEach((g) => assert.equal(g.nuc.length, 1, where + ' a normal cell has one nucleus'));
    groups(s, 'cell2').forEach((g) => assert.equal(g.nuc.length, 2, where + ' a dividing cell has two nuclei'));
    assert.equal(groups(s, 'cell').length, cellsOf(s));
    assert.equal(groups(s, 'cell2').length, cell2Of(s));
    if (cellsOf(s) + cell2Of(s) > 0) withCells++;
  });
  assert.ok(withCells >= 12, 'figures with cells: ' + withCells);
});

test('every nucleus lies inside its cell, is smaller than it, and the two nuclei of a dividing cell are apart', () => {
  figures.forEach(({ where, fig }) => {
    groups(fig.svg, 'cell').concat(groups(fig.svg, 'cell2')).forEach((g) => {
      g.nuc.forEach((n) => {
        if (g.kind === 'circle') assert.ok(Math.hypot(n.cx - g.cx, n.cy - g.cy) + n.r <= g.r + 0.01, where + ' nucleus inside circle');
        else if (g.kind === 'ellipse') {
          assert.ok(Math.abs(n.cx - g.cx) + n.r <= g.rx + 0.01 && Math.abs(n.cy - g.cy) + n.r <= g.ry + 0.01, where + ' nucleus inside ellipse');
        } else assert.ok(Math.abs(n.cx - g.cx) + n.r <= g.w / 2 + 0.01 && Math.abs(n.cy - g.cy) + n.r <= g.h / 2 + 0.01, where + ' nucleus inside box');
        assert.ok(2 * n.r < Math.min(g.w, g.h), where + ' nucleus smaller than its cell');
      });
      if (g.nuc.length === 2) assert.ok(Math.hypot(g.nuc[0].cx - g.nuc[1].cx, g.nuc[0].cy - g.nuc[1].cy) >= g.nuc[0].r + g.nuc[1].r, where + ' two nuclei do not overlap');
    });
  });
});

test('doubling figure: 1 -> 2 -> 4 -> 8 = 15 cells, 15 nuclei, labels 1, 2, 4, 8, groups of the right size', () => {
  assert.equal(cellsOf(doublePic), 15);
  assert.equal(nucOf(doublePic), 15);
  assert.equal(cell2Of(doublePic), 0);
  const cs = groups(doublePic, 'cell').map((g) => g.cx).sort((a, b) => a - b);
  const clusters = []; cs.forEach((x, i) => { if (i === 0 || x - cs[i - 1] > 40) clusters.push(0); clusters[clusters.length - 1]++; });
  same(clusters, [1, 2, 4, 8]);
  same(textsAll(doublePic).filter((t) => /^\d+$/.test(t)), ['1', '2', '4', '8']);
  same(textsVi(doublePic).filter((t) => /^lần/.test(t)), ['lần 1', 'lần 2', 'lần 3']);
  same(textsEn(doublePic).filter((t) => /^\d/.test(t)).filter((t) => !/^\d+$/.test(t)), ['1st', '2nd', '3rd']);
  // all the cells in the doubling picture have the same size (the groups are cell counts, not cell sizes)
  assert.equal(new Set(groups(doublePic, 'cell').map((g) => g.w + 'x' + g.h)).size, 1);
});

test('powers table figure: n = 0..5 gives 1, 2, 4, 8, 16, 32 and the highlighted column is n = 3 (8)', () => {
  assert.equal(cellsOf(powersPic), 0);
  const nums = textsVi(powersPic).concat(textsAll(powersPic).filter((t) => /^\d+$/.test(t)));
  const cellsTexts = [...powersPic.matchAll(/<text[^>]*x="([\d.]+)"[^>]*y="106"[^>]*>(\d+)<\/text>/g)].map((m) => ({ x: +m[1], v: +m[2] }));
  same(cellsTexts.map((c) => c.v), [1, 2, 4, 8, 16, 32]);
  const nRow = [...powersPic.matchAll(/<text[^>]*x="([\d.]+)"[^>]*y="54"[^>]*>(\d+)<\/text>/g)].map((m) => ({ x: +m[1], v: +m[2] }));
  same(nRow.map((c) => c.v), [0, 1, 2, 3, 4, 5]);
  nRow.forEach((r, i) => { assert.equal(r.x, cellsTexts[i].x, 'columns line up'); assert.equal(cellsTexts[i].v, 2 ** r.v); });
  const hl = powersPic.match(/<rect x="([\d.]+)" y="21" width="([\d.]+)" height="102" fill="#ede9fe"\/>/);
  const col = nRow.filter((r) => r.x > +hl[1] && r.x < +hl[1] + +hl[2]);
  same(col.map((r) => r.v), [3], 'the highlighted column is n = 3');
  assert.ok(nums.length > 0);
  assert.ok(textsVi(powersPic).includes('2³ = 2 · 2 · 2 = 8') || textsAll(powersPic).includes('2³ = 2 · 2 · 2 = 8'));
  assert.ok(textsVi(powersPic).includes('sau n lần: 2ⁿ tế bào'));
});

test('tissue figure: 2 x 2 = 4 young cells and 4 x 4 = 16 older cells (20 cells, 20 nuclei), older cells are bigger', () => {
  assert.equal(cellsOf(bodyPic), 20);
  assert.equal(nucOf(bodyPic), 20);
  const gs = groups(bodyPic, 'cell');
  const small = gs.filter((g) => g.cx < 120), big = gs.filter((g) => g.cx > 120);
  assert.equal(small.length, M.cellsAfter(2));
  assert.equal(big.length, M.cellsAfter(4));
  assert.ok(big[0].w > small[0].w && big[0].h > small[0].h, '"to hơn": the cells of the grown body are bigger');
  const nums = textsAll(bodyPic).filter((t) => /^\d+$/.test(t));
  same(nums.sort(), ['16', '4']);
  // the 4 and the 16 are written above the group they count
  const lab = (v) => +[...bodyPic.matchAll(/<text[^>]*x="([\d.]+)"[^>]*>(\d+)<\/text>/g)].find((m) => m[2] === v)[1];
  assert.ok(lab('4') < 120 && lab('16') > 120);
});

test('splitting figure: 3 normal cells + 1 dividing cell, 5 nuclei, steps 1-2-3 in order, daughters are half of the mother', () => {
  assert.equal(cellsOf(splitPic), 3);
  assert.equal(cell2Of(splitPic), 1);
  assert.equal(nucOf(splitPic), 5);
  const cs = groups(splitPic, 'cell'), c2 = groups(splitPic, 'cell2');
  const all = cs.concat(c2).sort((a, b) => a.cx - b.cx);
  assert.equal(all[1], c2[0], 'the dividing cell is in the middle');
  assert.equal(all[0].nuc.length, 1); assert.equal(all[3].nuc.length, 1);
  // two daughters together hold about the area of the mother (within 5 %)
  near((2 * area(all[2])) / area(all[0]), 1, 'two daughters vs mother', 0.05);
  assert.equal(all[2].w, all[3].w, 'the two daughters are the same size');
  assert.ok(c2[0].w > all[0].w, 'the dividing cell is stretched');
  same(textsAll(splitPic).filter((t) => /^\d$/.test(t)), ['1', '2', '3', '1', '2', '3']);
  const order = ['nhân chia trước', 'tế bào chất chia sau'].map((t) => textsVi(splitPic).indexOf(t));
  assert.ok(order[0] >= 0 && order[1] > order[0], 'nucleus step before cytoplasm step');
});

test('limit figure: 1 mother and 2 daughters, each daughter has half the mother area, daughters touch, the mother is inside the dashed ring', () => {
  assert.equal(cellsOf(limitPic), 3);
  assert.equal(nucOf(limitPic), 3);
  const gs = groups(limitPic, 'cell');
  const mother = gs.find((g) => g.cx < 150), daughters = gs.filter((g) => g.cx > 150);
  assert.equal(daughters.length, 2);
  near((daughters[0].r ** 2 + daughters[1].r ** 2) / mother.r ** 2, 1, 'areas add up', 0.01);
  near(daughters[0].r, mother.r / Math.SQRT2, 'R / √2', 0.06);
  near(Math.abs(daughters[1].cx - daughters[0].cx), 2 * daughters[0].r, 'daughters touch', 0.01);
  const ring = limitPic.match(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-dasharray/);
  assert.ok(ring, 'dashed ring');
  assert.ok(+ring[3] > mother.r, 'the mother is smaller than the ring');
  assert.equal(+ring[1], mother.cx);
  assert.ok(textsVi(limitPic).includes('kích thước nhất định'));
});

test('growing figure: three cells getting bigger, nucleus grows with the cell (about a third of the radius)', () => {
  assert.equal(cellsOf(growPic), 3);
  assert.equal(nucOf(growPic), 3);
  const gs = groups(growPic, 'cell').sort((a, b) => a.cx - b.cx);
  assert.ok(gs[0].r < gs[1].r && gs[1].r < gs[2].r);
  gs.forEach((g) => near(g.nuc[0].r / g.r, 0.32, 'nucleus / cell radius', 0.01));
  assert.ok(gs[0].nuc[0].r < gs[1].nuc[0].r && gs[1].nuc[0].r < gs[2].nuc[0].r, 'the nucleus also grows');
  same(textsEn(growPic).filter((t) => ['daughter cell', 'growing', 'mature', 'nucleus', 'cytoplasm'].includes(t)), ['daughter cell', 'growing', 'mature', 'nucleus', 'cytoplasm']);
});

test('single-celled figure: 2 cells, 2 nuclei, the second is bigger', () => {
  assert.equal(cellsOf(singlePic), 2);
  assert.equal(nucOf(singlePic), 2);
  const gs = groups(singlePic, 'cell').sort((a, b) => a.cx - b.cx);
  assert.ok(gs[1].rx > gs[0].rx && gs[1].ry > gs[0].ry);
  near(gs[1].rx / gs[1].ry, gs[0].rx / gs[0].ry, 'same shape', 0.05);
});

test('scratch figure: 24 cells, 6 lost = 18, then 24 cells with 6 new ones = 42 cells, 42 nuclei', () => {
  assert.equal(cellsOf(scratchPic), 42);
  assert.equal(nucOf(scratchPic), 42);
  const gs = groups(scratchPic, 'cell');
  const before = gs.filter((g) => g.cx < 215), after = gs.filter((g) => g.cx > 215);
  assert.equal(before.length, 6 * 4 - 6);
  assert.equal(after.length, 6 * 4);
  const fresh = after.filter((g) => g.fill === '#bbf7d0');
  assert.equal(fresh.length, 6, 'six new (green) cells');
  assert.equal(before.filter((g) => g.fill === '#bbf7d0').length, 0);
  assert.equal(after.length - fresh.length, before.length, 'the old cells are the same ones');
  // the new cells sit where cells were missing: same rows/columns as the holes
  const key = (g, ox) => Math.round((g.cx - ox) / 27) + ',' + Math.round(g.cy / 22);
  const occupied = new Set(before.map((g) => key(g, 20)));
  fresh.forEach((g) => assert.ok(!occupied.has(key(g, 232)), 'a new cell fills a gap, not an occupied place'));
});

test('replacing figure (adult skin): 18 normal cells + 2 dividing cells, 22 nuclei', () => {
  assert.equal(cellsOf(replacePic), 18);
  assert.equal(cell2Of(replacePic), 2);
  assert.equal(nucOf(replacePic), 22);
  assert.equal(nucOf(replacePic), cellsOf(replacePic) + 2 * cell2Of(replacePic));
  assert.equal(count(replacePic, /fill="#e5e7eb"/g), 5, 'dead flat cells (grey) have no nucleus: 4 in the row + 1 flaking off');
  assert.equal(replacePic.match(/transform="rotate/g).length, 1, 'one flake is tilted');
});

test('summary map: 30 cells + 1 dividing cell, 32 nuclei; doubling box 1, 2, 4, 8; meaning box 1 -> 4 cells', () => {
  assert.equal(cellsOf(mapPic), 30);
  assert.equal(cell2Of(mapPic), 1);
  assert.equal(nucOf(mapPic), 32);
  const gs = groups(mapPic, 'cell');
  // doubling box (left, lower half): rows with 1, 2, 4, 8 cells
  const dbl = gs.filter((g) => g.cx < 200 && g.cy > 270);
  const rows = {}; dbl.forEach((g) => { rows[g.cy] = (rows[g.cy] || 0) + 1; });
  same(Object.keys(rows).map(Number).sort((a, b) => a - b).map((y) => rows[y]), [1, 2, 4, 8]);
  same(textsAll(mapPic).filter((t) => /^\d+$/.test(t)), ['1', '2', '4', '8']);
  // meaning box (right, lower half): 1 cell becomes 2 x 2 = 4, plus a row of 6 with 2 new (green) ones
  const mean = gs.filter((g) => g.cx > 204 && g.cy > 270);
  assert.equal(mean.length, 1 + 4 + 6);
  assert.equal(mean.filter((g) => g.fill === '#bbf7d0').length, 2);
  const small = mean.filter((g) => g.cx < 285 && g.cy < 340), grown = mean.filter((g) => g.cx > 300 && g.cy < 340);
  assert.equal(small.length, 1); assert.equal(grown.length, 4);
  // top row: grow, divide in two steps, daughters hold the area of the mother
  const top = gs.filter((g) => g.cy < 200).sort((a, b) => a.cx - b.cx);
  assert.equal(top.length, 4);
  assert.ok(top[0].r < top[1].r, 'small cell grows');
  near((2 * top[2].r ** 2) / top[1].r ** 2, 1, 'two daughters vs the mature cell', 0.03);
  assert.equal(top[2].r, top[3].r);
});

test('hook figure: baby 50 cm and child 142 cm drawn at the same scale (1 cm = 1.3 px), ratio "almost 3"', () => {
  const ori = pathsOf(hookPic, '#c2410c').filter((p) => p.w === 2.5);
  const baby = ori.find((p) => p.y1 === p.y2), tall = ori.find((p) => p.x1 === p.x2 && Math.abs(p.y2 - p.y1) > 100);
  assert.ok(baby && tall);
  const babyPx = Math.abs(baby.x2 - baby.x1), kidPx = Math.abs(tall.y2 - tall.y1);
  near(babyPx / 50, 1.3, 'px per cm (baby)', 0.001);
  near(kidPx / 142, 1.3, 'px per cm (child)', 0.01);
  near(kidPx / babyPx, 142 / 50, 'ratio', 0.01);
  assert.ok(kidPx / babyPx > 2.5 && kidPx / babyPx < 3, 'almost three times, not more');
  assert.equal(tall.y2, 222, 'the ruler stands on the ground line');
  assert.ok(textsAll(hookPic).includes('50 cm') && textsVi(hookPic).includes('gần × 3'));
  assert.equal(cellsOf(hookPic), 1, 'one magnified cell');
  assert.ok(Math.abs(kidPx / babyPx - 3) < 0.2);
});

/* ================= 5. questions and answers ================= */
test('single-choice questions: exactly one correct option, no distractor equals the correct answer', () => {
  const mcq = questions.filter((x) => x.type === 'mcq');
  same(mcq.map((x) => x.id), ['c-four', 'c-adult', 'p-six', 'p-no-divide', 'p-connect-parts', 'a-scratch', 'a-breakfast', 'a-soup']);
  mcq.forEach((x) => {
    assert.equal(x.options.filter((o) => o.correct === true).length, 1, x.id + ' exactly one correct');
    assert.ok(x.options.length >= 3 && x.options.length <= 4, x.id + ' options');
    const right = x.options.find((o) => o.correct);
    x.options.forEach((o) => {
      assert.ok(o.text.vi.trim() && o.text.en.trim() && o.feedback.vi.trim() && o.feedback.en.trim(), x.id + ' option text and feedback in both languages');
      if (o !== right) {
        assert.notEqual(o.text.vi.trim().toLowerCase(), right.text.vi.trim().toLowerCase(), x.id + ' distractor equals answer (vi)');
        assert.notEqual(o.text.en.trim().toLowerCase(), right.text.en.trim().toLowerCase(), x.id + ' distractor equals answer (en)');
        assert.ok(!o.correct, x.id);
      }
    });
    assert.equal(new Set(x.options.map((o) => o.text.vi)).size, x.options.length, x.id + ' options differ');
    assert.ok(x.explain.vi.trim() && x.explain.en.trim());
  });
});

test('hook: one answer index, in range, and it is the "cells grow and divide" option', () => {
  assert.equal(qHook.options.length, 3);
  assert.ok(Number.isInteger(qHook.answer) && qHook.answer >= 0 && qHook.answer < 3);
  assert.equal(qHook.answer, 1);
  assert.ok(/divided/.test(qHook.options[1].text.en) && /more cells/.test(qHook.options[1].text.en));
  assert.ok(/three times bigger/.test(qHook.options[0].text.en), 'the tempting wrong answer is "each cell three times bigger"');
  assert.equal(new Set(qHook.options.map((o) => o.text.vi)).size, 3);
  qHook.options.forEach((o) => assert.ok(o.text.vi.trim() && o.text.en.trim()));
  assert.ok(qHook.reveal.vi.trim() && qHook.reveal.en.trim());
});

test('c-four: 4 divisions -> 16 cells; the distractors are the classic slips (8 = after 3, 5 = 1 + 4, 32 = after 5)', () => {
  const x = q('c-four');
  assert.ok(/4 /.test(x.prompt.vi) && /4 /.test(x.prompt.en));
  const right = x.options.find((o) => o.correct);
  assert.ok(right.text.vi.startsWith(String(2 ** 4) + ' ') && right.text.en.startsWith('16 '));
  same(x.options.map((o) => parseInt(o.text.vi, 10)), [16, 8, 5, 32]);
  same(x.options.map((o) => parseInt(o.text.vi, 10)).filter((v) => v === 2 ** 4).length, 1);
  assert.equal(parseInt(x.options[1].text.vi, 10), 2 ** 3);
  assert.equal(parseInt(x.options[2].text.vi, 10), 1 + 4);
  assert.equal(parseInt(x.options[3].text.vi, 10), 2 ** 5);
  assert.ok(right.feedback.vi.includes('1 → 2 → 4 → 8 → 16') && right.feedback.vi.includes('2⁴ = 16'));
});

test('p-five: 5 divisions -> 32 (numeric, tolerance 0); wrong values are the slips they say they are', () => {
  const x = q('p-five');
  assert.equal(x.type, 'numeric');
  assert.ok(/5 lần/.test(x.prompt.vi) && /5 /.test(x.prompt.en));
  assert.equal(x.answer, 2 ** 5);
  assert.equal(x.tolerance, 0);
  assert.equal(x.answer, M.cellsAfter(5));
  same(x.commonErrors.map((e) => e.value), [10, 16, 25, 64]);
  const slips = { 10: 2 * 5, 16: 2 ** 4, 25: 5 ** 2, 64: 2 ** 6 };
  x.commonErrors.forEach((e) => { assert.equal(e.value, slips[e.value] === undefined ? NaN : slips[e.value]); assert.notEqual(e.value, x.answer); assert.ok(e.feedback.vi.trim() && e.feedback.en.trim()); });
  assert.equal(new Set(x.commonErrors.map((e) => e.value)).size, x.commonErrors.length);
  assert.ok(x.explain.vi.includes('2⁵ = 2 · 2 · 2 · 2 · 2 = 32'));
  assert.ok(x.unit.vi.trim() && x.unit.en.trim());
});

test('p-reach: from 1 cell to 100 or more needs 7 divisions (2^6 = 64 < 100 <= 128 = 2^7)', () => {
  const x = q('p-reach');
  assert.equal(x.type, 'numeric');
  assert.ok(/100/.test(x.prompt.vi) && /100/.test(x.prompt.en));
  assert.equal(x.answer, 7);
  assert.equal(x.tolerance, 0);
  assert.equal(x.answer, Math.ceil(Math.log2(100)));
  assert.equal(x.answer, M.divisionsToReach(100));
  assert.ok(2 ** 6 < 100 && 2 ** 7 >= 100);
  same(x.commonErrors.map((e) => e.value), [6, 50, 8]);
  x.commonErrors.forEach((e) => assert.notEqual(e.value, x.answer));
  assert.ok(2 ** 6 < 100, '6 is not enough');
  assert.equal(100 / 2, 50);
  assert.ok(2 ** 8 >= 100 && 2 ** 7 >= 100, '8 is enough but not the fewest');
  const f = (v) => x.commonErrors.find((e) => e.value === v).feedback.vi;
  assert.ok(f(6).includes('2⁶ = 64'));
  assert.ok(f(8).includes('256') && f(8).includes('128'));
  assert.ok(x.explain.vi.includes('2⁶ = 64') && x.explain.vi.includes('2⁷ = 128'));
  assert.ok(x.hint.vi.includes('64'));
  // the same number as the widget's first quiz target
  assert.equal(x.answer, M.checkReach(M.TARGETS[0], x.answer).fewest);
});

test('a-soup: 1 hour / 20 minutes = 3 divisions -> 8 bacteria; distractors are 3 (divisions), 6 (2 x 3), 60 (minutes)', () => {
  const x = q('a-soup');
  const mins = Number(x.prompt.vi.match(/(\d+) phút/)[1]), hours = Number(x.prompt.vi.match(/(\d+) giờ/)[1]);
  assert.equal(mins, 20); assert.equal(hours, 1);
  const divisions = (hours * 60) / mins;
  assert.equal(divisions, 3);
  const right = x.options.find((o) => o.correct);
  assert.equal(parseInt(right.text.vi, 10), 2 ** divisions);
  assert.equal(parseInt(right.text.en, 10), 8);
  same(x.options.map((o) => parseInt(o.text.vi, 10)), [8, 3, 6, 60]);
  assert.equal(parseInt(x.options[1].text.vi, 10), divisions);
  assert.equal(parseInt(x.options[2].text.vi, 10), 2 * divisions);
  assert.equal(parseInt(x.options[3].text.vi, 10), hours * 60);
  assert.ok(right.feedback.vi.includes('2³ = 8'));
  assert.ok(/20 minutes/.test(x.prompt.en) && /1 hour/.test(x.prompt.en));
});

test('p-six: 2 · 2 · 2 = 8, not 2 · 3 = 6; the other options are 6, 7 = 6 + 1, 9 = 3 · 3', () => {
  const x = q('p-six');
  assert.ok(x.prompt.vi.includes('2 · 3 = 6') && x.prompt.en.includes('2 · 3 = 6'));
  assert.equal(2 * 3, 6); assert.equal(2 * 2 * 2, 8); assert.notEqual(2 * 3, 2 * 2 * 2);
  const right = x.options.find((o) => o.correct);
  assert.ok(right.text.vi.includes('2 · 2 · 2') && right.text.en.includes('2 · 2 · 2'));
  assert.ok(right.feedback.vi.includes('2 · 2 · 2 = 8'));
  assert.ok(x.options[1].text.vi.includes('6 tế bào') && x.options[1].text.en.includes('6 cells'));
  assert.ok(x.options[2].text.vi.includes('6 + 1') && 6 + 1 === 7);
  assert.ok(x.options[3].text.vi.includes('9') && 3 * 3 === 9);
  assert.ok(!x.options.slice(1).some((o) => /2 · 2 · 2/.test(o.text.vi)));
  // the widget agrees: 3 divisions -> 8, and the myth callout says 2, 4, 8
  assert.equal(M.cellsAfter(3), 8);
  const myth = blocks.find((b) => b.type === 'callout' && b.kind === 'myth');
  assert.ok(myth.text.vi.includes('2, 4, 8') && myth.text.en.includes('2, 4, 8'));
});

test('p-steps (order): grow before divide, nucleus before cytoplasm', () => {
  const x = q('p-steps');
  assert.equal(x.items.length, 5);
  const keys = [/mới hình thành/, /lớn dần/, /kích thước nhất định/, /Nhân phân chia/, /Tế bào chất phân chia/];
  keys.forEach((re, i) => assert.ok(re.test(x.items[i].text.vi), 'item ' + i + ': ' + x.items[i].text.vi));
  const en = ['newly formed', 'grows', 'certain size', 'nucleus', 'cytoplasm'];
  en.forEach((w, i) => assert.ok(x.items[i].text.en.toLowerCase().includes(w), 'en item ' + i));
  assert.ok(x.wrongFeedback.vi.trim() && x.wrongFeedback.en.trim());
});

test('p-grow-or-divide (classify): 3 grow + 3 divide, each in the bucket a biologist would choose', () => {
  const x = q('p-grow-or-divide');
  same(x.buckets.map((b) => b.id), ['grow', 'divide']);
  assert.equal(x.items.length, 6);
  assert.equal(x.items.filter((i) => i.bucket === 'grow').length, 3);
  assert.equal(x.items.filter((i) => i.bucket === 'divide').length, 3);
  const expected = [['to dần', 'grow'], ['Khối lượng', 'grow'], ['nhỏ thành tế bào trưởng thành', 'grow'], ['mẹ tạo thành hai', 'divide'], ['tách thành hai nhân', 'divide'], ['gấp đôi', 'divide']];
  expected.forEach(([w, b]) => { const it = x.items.find((i) => i.text.vi.includes(w)); assert.ok(it, w); assert.equal(it.bucket, b, w); });
  x.items.forEach((i) => assert.ok(i.feedback.vi.trim() && i.feedback.en.trim() && i.text.en.trim()));
  x.buckets.forEach((b) => assert.ok(b.label.vi.trim() && b.label.en.trim()));
  assert.equal(new Set(x.items.map((i) => i.text.vi)).size, 6);
});

test('numeric questions: unit, hint, wrong-answer feedback present in both languages', () => {
  ['p-five', 'p-reach'].forEach((id) => {
    const x = q(id);
    ['unit', 'hint', 'wrongFeedback', 'explain'].forEach((k) => assert.ok(x[k].vi.trim() && x[k].en.trim(), id + ' ' + k));
    assert.ok(Number.isInteger(x.answer));
    x.commonErrors.forEach((e) => assert.ok(!VN.test(e.feedback.en), id + ' en feedback'));
  });
});

test('every "2ⁿ = value" and every "a → b → c" in the lesson text is true', () => {
  const POW = /2([⁰¹²³⁴⁵⁶⁷⁸⁹]+)((?: = \d+(?: \d{3})*(?: · \d+)*)+)/g;
  let powers = 0, chainsChecked = 0;
  everyText.forEach(({ where, text }) => {
    for (const m of text.matchAll(POW)) {
      const e = supVal(m[1]);
      m[2].split(' = ').slice(1).forEach((seg) => {
        const v = seg.split(' · ').reduce((p, f) => p * Number(f.replace(/ /g, '')), 1);
        assert.equal(v, 2 ** e, where + ': 2' + m[1] + ' = ' + seg);
      });
      powers++;
    }
    for (const m of text.matchAll(/\d+(?: \d{3})*(?: → \d+(?: \d{3})*)+/g)) {
      const nums = m[0].split(' → ').map((s) => Number(s.replace(/ /g, '')));
      for (let i = 1; i < nums.length; i++) assert.equal(nums[i], 2 * nums[i - 1], where + ' doubling chain: ' + m[0]);
      chainsChecked++;
    }
  });
  assert.ok(powers >= 15, 'powers checked: ' + powers);
  assert.ok(chainsChecked >= 10, 'chains checked: ' + chainsChecked);
});

test('"x là sau n lần" statements in the feedback agree with 2^n', () => {
  const all = JSON.stringify(questions);
  const found = [...all.matchAll(/(\d+) là sau (\d+) lần/g)];
  assert.ok(found.length >= 3);
  found.forEach((m) => assert.equal(+m[1], 2 ** +m[2], m[0]));
  [...all.matchAll(/(\d+) lần cho (\d+) tế bào/g)].forEach((m) => assert.equal(+m[2], 2 ** +m[1], m[0]));
  [...all.matchAll(/(\d+) lần đã có (\d+)/g)].forEach((m) => assert.equal(+m[2], 2 ** +m[1], m[0]));
  [...all.matchAll(/Sau (\d+) lần chỉ có/g)].forEach((m) => assert.ok(m));
  // worked sequence in the p-five hint: 2, 4, 8, 16, 32 is five doublings
  assert.ok(JSON.stringify(q('p-five').wrongFeedback).length > 0);
  assert.ok(JSON.stringify(q('p-five').commonErrors).includes('2, 4, 8, 16, 32') || JSON.stringify(q('p-five').commonErrors.map((e) => e.feedback)).includes('2, 4, 8, 16, 32'));
  const five = [2, 4, 8, 16, 32]; assert.equal(five.length, 5); assert.equal(five[4], 2 ** 5);
  const lst = ['1, 2, 4, 8, 16, 32, 64'].map((s) => s.split(', ').map(Number));
  lst[0].forEach((v, i) => assert.equal(v, 2 ** i));
  assert.ok(q('p-reach').hint.vi.includes('1, 2, 4, 8, 16, 32, 64'));
});

test('review cards: both languages, the power card is right, the connecting card names the three parts', () => {
  steps.review.cards.forEach((c) => ['front', 'back'].forEach((k) => assert.ok(c[k].vi.trim() && c[k].en.trim(), c.id + ' ' + k)));
  const power = steps.review.cards.find((c) => c.id === 'power');
  assert.ok(power.back.vi.includes('2³ = 8') && power.back.vi.includes('2⁵ = 32'));
  assert.equal(2 ** 3, 8); assert.equal(2 ** 5, 32);
  const six = steps.review.cards.find((c) => c.id === 'six-myth');
  assert.ok(six.back.vi.includes('2, 4, 8'));
  const toCells = steps.review.cards.find((c) => c.id === 'to-cells');
  assert.ok(/Màng tế bào, tế bào chất, nhân/.test(toCells.back.vi) && /nhân chia trước/.test(toCells.back.vi));
  assert.ok(/membrane, cytoplasm, nucleus/.test(toCells.back.en.replace('cell membrane', 'membrane')) || /nucleus/.test(toCells.back.en));
});

test('callouts and checks: three myths about 6 cells, only growing, shrinking daughters; kind and wording', () => {
  const myths = blocks.filter((b) => b.type === 'callout' && b.kind === 'myth');
  assert.equal(myths.length, 3);
  assert.ok(myths[0].text.vi.includes('6 tế bào') && myths[0].text.en.includes('6 cells'));
  assert.ok(/chỉ vì tế bào to ra/.test(myths[1].text.vi));
  assert.ok(/nhỏ dần/.test(myths[2].text.vi));
  const adult = q('c-adult');
  assert.ok(adult.options[0].correct && adult.options.length === 3);
  assert.equal(blocks.filter((b) => b.type === 'check').length, 2);
});

/* ================= 6. the widget in a fake DOM ================= */
class FakeNode {
  constructor(tag, type) { this.nodeType = type || 1; this.tagName = tag; this.children = []; this.attrs = {}; this.listeners = {}; this.parentNode = null; this.style = {}; this.className = ''; this.hidden = false; this.innerHTML = ''; }
  get firstChild() { return this.children[0] || null; }
  appendChild(c) {
    if (c.tagName === '#fragment') { c.children.slice().forEach((k) => this.appendChild(k)); return c; }
    if (c.parentNode) c.parentNode.removeChild(c);
    c.parentNode = this; this.children.push(c); return c;
  }
  insertBefore(c, ref) { if (!ref) return this.appendChild(c); if (c.parentNode) c.parentNode.removeChild(c); c.parentNode = this; this.children.splice(this.children.indexOf(ref), 0, c); return c; }
  removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) { this.children.splice(i, 1); c.parentNode = null; } return c; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  addEventListener(t, fn) { (this.listeners[t] = this.listeners[t] || []).push(fn); }
  click() { if (this.attrs.disabled !== undefined || this.disabled) return; (this.listeners.click || []).forEach((f) => f({ target: this })); }
  get textContent() { return this.nodeType === 3 ? this.data : this.children.map((c) => c.textContent).join(''); }
  set textContent(v) { this.children = []; if (v !== '' && v != null) this.appendChild(Object.assign(new FakeNode('#text', 3), { data: String(v) })); }
}
function makeDocument() {
  const doc = {
    createElement: (t) => new FakeNode(String(t).toUpperCase()),
    createElementNS: (ns, t) => new FakeNode(t),
    createTextNode: (s) => Object.assign(new FakeNode('#text', 3), { data: String(s) }),
    createDocumentFragment: () => new FakeNode('#fragment', 11),
    getElementById: () => null,
  };
  doc.head = doc.createElement('head');
  return doc;
}
function makeUi(doc) {
  function add(el, children) {
    if (children == null) return el;
    (Array.isArray(children) ? children : [children]).forEach((c) => { if (c == null || c === false) return; if (Array.isArray(c)) add(el, c); else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c); });
    return el;
  }
  function h(spec, attrs, children) {
    const parts = spec.split('.'), el = doc.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    if (attrs) Object.keys(attrs).forEach((k) => {
      const v = attrs[k];
      if (v == null || v === false) return;
      if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'text') el.textContent = v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    return add(el, children);
  }
  function bi(text, tag, cls) {
    const el = doc.createElement(tag || 'span'); el.className = 'bi' + (cls ? ' ' + cls : '');
    if (typeof text === 'string') text = { vi: text, en: text };
    if (text.vi === text.en) { el.className += ' bi-same'; const s = doc.createElement('span'); s.textContent = text.vi; el.appendChild(s); return el; }
    const vi = doc.createElement('span'), en = doc.createElement('span'); vi.className = 'vi'; en.className = 'en'; vi.textContent = text.vi; en.textContent = text.en;
    el.appendChild(vi); el.appendChild(en); return el;
  }
  const clear = (el) => { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  return { h, bi, clear, add, addStyle() {} };
}
function langText(node, lang) {
  if (node.nodeType === 3) return node.data;
  const cls = ' ' + node.className + ' ';
  if (cls.includes(' bi ')) {
    if (cls.includes(' bi-same ')) return node.textContent;
    return node.children.filter((c) => c.className === lang).map((c) => c.textContent).join('');
  }
  return node.children.map((c) => langText(c, lang)).join('');
}
const walkNodes = (n, fn) => { fn(n); n.children.forEach((c) => walkNodes(c, fn)); };
const findAll = (n, pred) => { const out = []; walkNodes(n, (x) => { if (x.nodeType === 1 && pred(x)) out.push(x); }); return out; };
const findOne = (n, pred, msg) => { const r = findAll(n, pred); assert.equal(r.length, 1, msg || 'exactly one match'); return r[0]; };
const byRole = (n, role) => findOne(n, (x) => x.attrs['data-role'] === role, 'data-role=' + role);

/** mount the registered widget in the fake DOM. opts.reduced = true: no animation (division is instant); false: animated, timers are queued by hand */
function mount(opts) {
  opts = opts || {};
  const m = load({ lessons: [LESSON] });
  const doc = makeDocument();
  m.ctx.document = doc;
  m.run('js/svg.js');
  m.KL.ui = makeUi(doc);
  m.ctx.matchMedia = () => ({ matches: opts.reduced !== false });
  const timers = [];
  m.ctx.setTimeout = (fn, ms) => { timers.push({ fn, ms, live: true }); return timers.length; };
  m.ctx.clearTimeout = (id) => { if (timers[id - 1]) timers[id - 1].live = false; };
  const done = [];
  const host = doc.createElement('div');
  const handle = m.KL.widgets[LESSON + '/divider'](host, { done: (t) => { if (!done.includes(t)) done.push(t); } });
  const flush = () => { while (timers.some((t) => t.live)) { const t = timers.find((x) => x.live); t.live = false; t.fn(); } };
  const flushOne = () => { const t = timers.find((x) => x.live); assert.ok(t, 'a timer is pending'); t.live = false; t.fn(); return t.ms; };
  return { host, done, KL: m.KL, timers, flush, flushOne, handle };
}
const svgNode = (host) => findOne(host, (n) => n.tagName === 'svg');
const shapeOf = (g) => g.children.find((c) => c.tagName === 'rect');
function cellsIn(host) {
  const svg = svgNode(host);
  const cell = findAll(svg, (n) => n.tagName === 'g' && n.className === 'cell'), cell2 = findAll(svg, (n) => n.tagName === 'g' && n.className === 'cell2');
  const nuc = findAll(svg, (n) => n.tagName === 'circle' && n.className === 'nuc');
  const box = (g) => { const r = shapeOf(g).attrs; return { x: +r.x, y: +r.y, w: +r.width, h: +r.height, g }; };
  return { cell, cell2, nuc, boxes: cell.concat(cell2).map(box) };
}
const clickRole = (host, role) => byRole(host, role).click();
const readout = (host, lang) => langText(byRole(host, 'readout'), lang);
const message = (host, lang) => langText(byRole(host, 'msg'), lang);
const tableRows = (host) => findAll(byRole(host, 'table'), (n) => n.tagName === 'TR').map((tr) => tr.children.map((c) => c.textContent));
const viewBtn = (host, v) => findOne(byRole(host, 'view'), (n) => n.tagName === 'BUTTON' && n.attrs['data-value'] === v);
const growDivide = (host, times) => { for (let i = 0; i < times; i++) { clickRole(host, 'grow'); clickRole(host, 'divide'); } };

function checkPicture(host, label, n, mature) {
  const { cell, cell2, nuc, boxes } = cellsIn(host);
  assert.equal(cell.length, 2 ** n, label + ' cells');
  assert.equal(cell2.length, 0, label + ' no dividing cells at rest');
  assert.equal(nuc.length, cell.length + 2 * cell2.length, label + ' nuclei = cells + 2 x dividing');
  cell.forEach((g) => assert.equal(findAll(g, (x) => x.className === 'nuc').length, 1, label + ' one nucleus per cell'));
  boxes.forEach((b) => assert.ok(b.x >= 19 && b.y >= 15 && b.x + b.w <= 621 && b.y + b.h <= 325, label + ' inside the box'));
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    assert.ok(a.x + a.w <= b.x + 0.01 || b.x + b.w <= a.x + 0.01 || a.y + a.h <= b.y + 0.01 || b.y + b.h <= a.y + 0.01, label + ' cells ' + i + ' and ' + j + ' overlap');
  }
  return boxes;
}

test('widget: mounts, shows 1 young cell with 1 nucleus, divisions 0, table 1 cell, nothing ticked', () => {
  const { host, done } = mount();
  checkPicture(host, 'start', 0);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 0') && readout(host, 'vi').includes('Số tế bào: 2⁰ = 1'));
  assert.ok(readout(host, 'en').includes('Divisions: 0') && readout(host, 'en').includes('Cells: 2⁰ = 1'));
  same(tableRows(host).map((r) => r.slice(1)), [['0'], ['1']]);
  assert.ok(message(host, 'vi').includes('Bấm “Lớn lên”') && message(host, 'en').includes('Press “Grow”'));
  same(done, []);
  assert.equal(byRole(host, 'grow').disabled, false);
  assert.equal(byRole(host, 'divide').disabled, false);
  assert.equal(findAll(host, (n) => n.className === 'cd-pane').map((n) => n.hidden).join(), 'false,true', 'cells pane shown, quiz pane hidden');
  assert.equal(svgNode(host).attrs.viewBox, '0 0 640 340');
  assert.ok(svgNode(host).attrs['aria-label'].length > 10);
});

test('widget: Grow makes the cell bigger (young is about half the area of a mature cell), a second Grow does nothing and ticks "grow-limit"', () => {
  const { host, done } = mount();
  const young = cellsIn(host).boxes[0];
  clickRole(host, 'grow');
  const mature = cellsIn(host).boxes[0];
  assert.ok(mature.w > young.w && mature.h > young.h, 'cell got bigger');
  const ratio = (young.w * young.h) / (mature.w * mature.h);
  assert.ok(ratio > 0.45 && ratio < 0.6, 'young cell area / mature cell area = ' + ratio);
  assert.ok(message(host, 'vi').includes('trao đổi chất') && message(host, 'en').includes('metabolism'));
  assert.ok(message(host, 'en').includes('the cell got bigger'));
  same(done, [], 'one Grow does not tick the task');
  clickRole(host, 'grow');
  const again = cellsIn(host).boxes[0];
  assert.equal(again.w, mature.w, 'does not grow forever'); assert.equal(again.h, mature.h);
  assert.ok(message(host, 'en').includes('does not grow any more'));
  same(done, ['grow-limit']);
  assert.equal(checkPicture(host, 'still one cell', 0).length, 1);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 0'), 'no division happened');
});

test('widget: Divide on a young cell is refused ("grow first"), nothing changes, nothing ticked', () => {
  const { host, done } = mount();
  clickRole(host, 'divide');
  assert.ok(message(host, 'en').includes('must grow first') && message(host, 'vi').includes('phải lớn lên trước'));
  checkPicture(host, 'unchanged', 0);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 0'));
  same(done, []);
  // after a division the daughters are young again: Divide is refused again
  growDivide(host, 1);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 1'));
  clickRole(host, 'divide');
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 1'), 'still 1: the daughters have not grown');
  assert.ok(message(host, 'en').includes('daughter cells are still small'));
  checkPicture(host, 'two young cells', 1);
});

test('widget: 3 rounds of Grow + Divide give 1, 2, 4, 8 cells, one nucleus each, table and readout agree, tasks tick', () => {
  const { host, done } = mount();
  for (let n = 1; n <= 3; n++) {
    clickRole(host, 'grow');
    const matureBoxes = checkPicture(host, 'n=' + (n - 1) + ' mature', n - 1);
    clickRole(host, 'divide');
    const boxes = checkPicture(host, 'n=' + n, n);
    assert.equal(boxes.length, 2 ** n);
    assert.ok(readout(host, 'vi').includes('Số lần phân chia: ' + n) && readout(host, 'vi').includes('Số tế bào: 2' + supOf(n) + ' = ' + 2 ** n));
    assert.ok(readout(host, 'en').includes('Cells: 2' + supOf(n) + ' = ' + 2 ** n));
    assert.ok(message(host, 'vi').includes(2 ** (n - 1) + ' → ' + 2 ** n));
    const rows = tableRows(host);
    same(rows.map((r) => r.slice(1)), [[...Array(n + 1).keys()].map(String), [...Array(n + 1).keys()].map((i) => String(2 ** i))]);
    assert.equal(matureBoxes.length, 2 ** (n - 1));
  }
  same(tableRows(host).map((r) => r.slice(1)), [['0', '1', '2', '3'], ['1', '2', '4', '8']]);
  // only the last column is highlighted
  const tds = findAll(byRole(host, 'table'), (n) => n.tagName === 'TD');
  assert.equal(tds.filter((t) => t.className === 'cd-now').length, 2);
  same(tds.filter((t) => t.className === 'cd-now').map((t) => t.textContent), ['3', '8']);
  assert.ok(done.includes('first-split') && done.includes('three'));
  assert.ok(!done.includes('reach') && !done.includes('grow-limit'));
  assert.equal(8, 2 * 2 * 2);
});

test('widget: "three" is ticked exactly when the third division happens, "first-split" at the first', () => {
  const { host, done } = mount();
  growDivide(host, 1); same(done, ['first-split']);
  growDivide(host, 1); same(done, ['first-split']);
  growDivide(host, 1); same(done, ['first-split', 'three']);
  growDivide(host, 1); same(done, ['first-split', 'three']);
});

test('widget: all the way to 10 divisions = 1 024 cells (space as thousands separator), then "full" and Start again', () => {
  const { host } = mount();
  for (let n = 1; n <= 10; n++) {
    growDivide(host, 1);
    checkPicture(host, 'n=' + n, n);
    const t = tableRows(host);
    assert.equal(t[1][n + 1], spaced(2 ** n), 'table cell at n=' + n);
    assert.ok(readout(host, 'vi').includes(spaced(2 ** n)));
    assert.ok(!/\d{4,}/.test(readout(host, 'vi') + readout(host, 'en') + message(host, 'vi') + message(host, 'en') + tableRows(host).flat().join(' ')), 'no unspaced 4-digit number at n=' + n);
  }
  assert.equal(cellsIn(host).cell.length, 1024);
  assert.equal(cellsIn(host).nuc.length, 1024);
  assert.ok(readout(host, 'vi').includes('2¹⁰ = 1 024') && readout(host, 'en').includes('Cells: 2¹⁰ = 1 024'));
  same(tableRows(host)[1].slice(1), [1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024].map(spaced));
  clickRole(host, 'grow');
  clickRole(host, 'divide');
  assert.ok(message(host, 'vi').includes('10 lần phân chia, 1 024 tế bào') && message(host, 'en').includes('10 divisions, 1 024 cells'));
  assert.equal(cellsIn(host).cell.length, 1024, 'not 2048');
  clickRole(host, 'reset');
  checkPicture(host, 'after reset', 0);
  same(tableRows(host).map((r) => r.slice(1)), [['0'], ['1']]);
  assert.ok(message(host, 'en').includes('newly formed daughter cell'));
});

test('widget: Start again at any point returns to one small cell', () => {
  const { host } = mount();
  growDivide(host, 4); clickRole(host, 'grow');
  clickRole(host, 'reset');
  const boxes = checkPicture(host, 'reset', 0);
  const young = boxes[0];
  clickRole(host, 'grow');
  assert.ok(cellsIn(host).boxes[0].w > young.w, 'the new cell is young again');
});

test('widget animated division: nucleus first (every cell has 2 nuclei), then cytoplasm (2x cells, 1 nucleus each); nuclei = cells + 2 x dividing at every stage', () => {
  const m = mount({ reduced: false });
  const { host, done } = m;
  clickRole(host, 'grow');
  clickRole(host, 'divide');
  // stage 1: nucleus
  let c = cellsIn(host);
  assert.equal(c.cell.length, 0); assert.equal(c.cell2.length, 1); assert.equal(c.nuc.length, 2);
  assert.equal(c.nuc.length, c.cell.length + 2 * c.cell2.length);
  assert.ok(message(host, 'vi').includes('Bước 1: nhân phân chia trước') && message(host, 'en').includes('Step 1: the nucleus divides first'));
  assert.equal(byRole(host, 'grow').disabled, true); assert.equal(byRole(host, 'divide').disabled, true);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 0'), 'the count changes at the end');
  same(m.timers.map((t) => t.ms), [700, 1400]);
  // pressing again during the animation does nothing
  clickRole(host, 'divide'); clickRole(host, 'reset');
  assert.equal(cellsIn(host).cell2.length, 1);
  assert.equal(m.flushOne(), 700);
  // stage 2: cytoplasm
  c = cellsIn(host);
  assert.equal(c.cell2.length, 0); assert.equal(c.cell.length, 2); assert.equal(c.nuc.length, 2);
  assert.ok(message(host, 'vi').includes('Bước 2: tế bào chất chia sau') && message(host, 'en').includes('Step 2: then the cytoplasm divides'));
  same(done, []);
  assert.equal(m.flushOne(), 1400);
  c = cellsIn(host);
  assert.equal(c.cell.length, 2); assert.equal(c.nuc.length, 2);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 1'));
  same(done, ['first-split']);
  assert.equal(byRole(host, 'grow').disabled, false); assert.equal(byRole(host, 'divide').disabled, false);
  // second round with two cells: both are caught mid-division at once
  clickRole(host, 'grow'); clickRole(host, 'divide');
  c = cellsIn(host);
  assert.equal(c.cell2.length, 2); assert.equal(c.cell.length, 0); assert.equal(c.nuc.length, 4);
  c.boxes.forEach((b) => { assert.ok(b.x >= 19 && b.x + b.w <= 621 && b.y >= 15 && b.y + b.h <= 325); });
  c.cell2.forEach((g) => { const nn = findAll(g, (x) => x.className === 'nuc'); assert.equal(nn.length, 2); const r = +shapeOf(g).attrs.width / 2, cx = +shapeOf(g).attrs.x + r; nn.forEach((n) => assert.ok(Math.abs(+n.attrs.cx - cx) + +n.attrs.r <= r)); });
  m.flushOne();
  c = cellsIn(host);
  assert.equal(c.cell.length, 4); assert.equal(c.nuc.length, 4);
  m.flushOne();
  checkPicture(host, 'n=2 after animation', 2);
  assert.ok(readout(host, 'vi').includes('Số lần phân chia: 2'));
});

test('widget animated: every stage of every division stays inside the box and keeps nuclei = cells + 2 x dividing (n = 0..9)', () => {
  const m = mount({ reduced: false });
  const { host } = m;
  for (let n = 0; n < 10; n++) {
    clickRole(host, 'grow'); clickRole(host, 'divide');
    let c = cellsIn(host);
    assert.equal(c.cell2.length, 2 ** n, 'dividing cells at n=' + n);
    assert.equal(c.nuc.length, 2 ** (n + 1));
    c.boxes.forEach((b) => assert.ok(b.x >= 19 && b.y >= 15 && b.x + b.w <= 621 && b.y + b.h <= 325, 'nucleus stage in the box n=' + n));
    m.flushOne();
    c = cellsIn(host);
    assert.equal(c.cell.length, 2 ** (n + 1)); assert.equal(c.cell2.length, 0); assert.equal(c.nuc.length, c.cell.length);
    c.boxes.forEach((b) => assert.ok(b.x >= 19 && b.y >= 15 && b.x + b.w <= 621 && b.y + b.h <= 325, 'cytoplasm stage in the box n=' + n));
    m.flushOne();
    checkPicture(host, 'n=' + (n + 1), n + 1);
  }
});

test('widget: destroy() cancels pending animation timers', () => {
  const m = mount({ reduced: false });
  clickRole(m.host, 'grow'); clickRole(m.host, 'divide');
  assert.equal(m.timers.filter((t) => t.live).length, 2);
  m.handle.destroy();
  assert.equal(m.timers.filter((t) => t.live).length, 0);
});

test('widget quiz: switching view, the target, − and + (0..14), Check says not enough / not the fewest / right, ticks "reach"', () => {
  const { host, done } = mount();
  viewBtn(host, 'quiz').click();
  const [cellsPane, quizPane] = findAll(host, (n) => n.className === 'cd-pane');
  assert.equal(cellsPane.hidden, true); assert.equal(quizPane.hidden, false);
  assert.ok(langText(byRole(host, 'target'), 'vi').includes('ít nhất mấy lần phân chia để có từ 100 tế bào'));
  assert.ok(langText(byRole(host, 'target'), 'en').includes('fewest number of divisions to get 100 cells or more'));
  assert.equal(byRole(host, 'k').textContent, '0');
  clickRole(host, 'k-minus'); assert.equal(byRole(host, 'k').textContent, '0', 'not below 0');
  for (let i = 0; i < 6; i++) clickRole(host, 'k-plus');
  assert.equal(byRole(host, 'k').textContent, '6');
  clickRole(host, 'check');
  assert.ok(langText(byRole(host, 'quiz-msg'), 'vi').includes('Chưa đủ') && langText(byRole(host, 'quiz-msg'), 'vi').includes('2⁶ = 64'));
  assert.ok(langText(byRole(host, 'quiz-msg'), 'en').includes('Not enough') && langText(byRole(host, 'quiz-msg'), 'en').includes('2⁶ = 64'));
  same(done, []);
  clickRole(host, 'k-plus');                           // 7
  assert.ok(langText(byRole(host, 'quiz-msg'), 'vi').includes('Chọn số lần'), 'changing k clears the verdict');
  clickRole(host, 'check');
  assert.ok(langText(byRole(host, 'quiz-msg'), 'vi').includes('Đúng!') && langText(byRole(host, 'quiz-msg'), 'vi').includes('2⁷ = 128') && langText(byRole(host, 'quiz-msg'), 'vi').includes('2⁶ = 64'));
  assert.ok(langText(byRole(host, 'quiz-msg'), 'en').includes('Right!'));
  same(done, ['reach']);
});

test('widget quiz: 8 is enough but not the fewest and does NOT tick; the + button stops at 14', () => {
  const { host, done } = mount();
  viewBtn(host, 'quiz').click();
  for (let i = 0; i < 8; i++) clickRole(host, 'k-plus');
  clickRole(host, 'check');
  assert.ok(langText(byRole(host, 'quiz-msg'), 'vi').includes('chưa phải ít nhất') && langText(byRole(host, 'quiz-msg'), 'vi').includes('chỉ 7 lần'));
  assert.ok(langText(byRole(host, 'quiz-msg'), 'en').includes('not the fewest') && langText(byRole(host, 'quiz-msg'), 'en').includes('7 divisions already give 2⁷ = 128'));
  same(done, []);
  for (let i = 0; i < 20; i++) clickRole(host, 'k-plus');
  assert.equal(byRole(host, 'k').textContent, '14');
});

test('widget quiz: "Another number" cycles 100, 10, 30, 500, 1000; for each target the fewest k is right and wording uses a space in 1 000', () => {
  const { host, done } = mount();
  viewBtn(host, 'quiz').click();
  const fewest = [7, 4, 5, 9, 10];
  [100, 10, 30, 500, 1000, 100].forEach((t, i) => {
    assert.ok(langText(byRole(host, 'target'), 'vi').includes('có từ ' + spaced(t) + ' tế bào trở lên'), 'target ' + t);
    assert.ok(langText(byRole(host, 'target'), 'en').includes('get ' + spaced(t) + ' cells or more'));
    assert.equal(byRole(host, 'k').textContent, '0', 'k resets with a new number');
    if (i < 5) {
      const k = fewest[i];
      for (let j = 0; j < k; j++) clickRole(host, 'k-plus');
      clickRole(host, 'check');
      const vi = langText(byRole(host, 'quiz-msg'), 'vi');
      assert.ok(vi.includes('Đúng!') && vi.includes('2' + supOf(k) + ' = ' + spaced(2 ** k)) && vi.includes('2' + supOf(k - 1) + ' = ' + spaced(2 ** (k - 1)) + ' thì chưa đủ ' + spaced(t)), 'right at ' + t + ': ' + vi);
      assert.ok(2 ** k >= t && 2 ** (k - 1) < t);
      assert.ok(!/\d{4,}/.test(vi + langText(byRole(host, 'quiz-msg'), 'en')));
      clickRole(host, 'next');
    }
  });
  same(done, ['reach']);
});

test('widget: switching back from the quiz shows the cell picture again with its state kept', () => {
  const { host } = mount();
  growDivide(host, 2);
  viewBtn(host, 'quiz').click();
  viewBtn(host, 'cells').click();
  const [cellsPane, quizPane] = findAll(host, (n) => n.className === 'cd-pane');
  assert.equal(cellsPane.hidden, false); assert.equal(quizPane.hidden, true);
  checkPicture(host, 'kept', 2);
  assert.equal(viewBtn(host, 'cells').attrs['aria-pressed'], 'true');
  assert.equal(viewBtn(host, 'quiz').attrs['aria-pressed'], 'false');
});

test('widget: all four lesson tasks can be ticked, and nothing else is reported', () => {
  const { host, done } = mount();
  clickRole(host, 'grow'); clickRole(host, 'grow');         // grow-limit
  clickRole(host, 'divide');                                // first-split
  growDivide(host, 2);                                      // three
  viewBtn(host, 'quiz').click();
  for (let i = 0; i < 7; i++) clickRole(host, 'k-plus');
  clickRole(host, 'check');                                 // reach
  same(done.slice().sort(), steps.explore.tasks.map((t) => t.id).sort());
});
