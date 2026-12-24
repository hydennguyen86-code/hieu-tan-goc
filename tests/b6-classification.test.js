/* Key-lab model, drawings (read from the SVG strings), questions, structure, rule 91 on every figure and
 * widget state, and the two games played with the app's real KL.ui and KL.svg for b6-classification.
 * Every expected value below comes from biology (the TRUTH table and the lion/tiger/cat classification), not from what the code returns.
 * Vietnamese wording is checked only where a message must name something; elsewhere only non-empty. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');
const { load, ROOT } = require('./helpers');

const ID = 'b6-classification';
const WIDGET = ID + '/key-lab';
const { KL } = load({ lessons: [ID] });
const W = KL.widgets[WIDGET];
const M = W.model;
const D = M.draw;
const lesson = KL.lessons[ID];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checks = blocks.filter((b) => b.type === 'check').map((b) => b.question);
const callouts = blocks.filter((b) => b.type === 'callout');
const practice = steps.practice.questions;
const apply = steps.apply.questions;
const byId = (list, id) => { const q = list.find((x) => x.id === id); assert.ok(q, 'question ' + id); return q; };
const same = (a, b, msg) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)), msg);
const bi = (x, where) => { assert.ok(x && typeof x.vi === 'string' && x.vi.trim().length > 0 && typeof x.en === 'string' && x.en.trim().length > 0, where + ' bilingual'); };
const VN = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;

/* ---------- biology, written down independently of the code ---------- */
const SIX = ['cat', 'bird', 'fish', 'frog', 'butterfly', 'worm'];
const HAS = {   // which animals have each feature (cat = house cat, bird = sparrow, fish = carp, worm = earthworm)
  legs: ['cat', 'bird', 'frog', 'butterfly'],
  wings: ['bird', 'butterfly'],
  feathers: ['bird'],
  fur: ['cat'],
  fins: ['fish'],
  fourLegs: ['cat', 'frog'],
  sixLegs: ['butterfly']
};
const REAL = Object.keys(HAS);
const has = (o, t) => HAS[t].includes(o);
const ANSWERS = { cat: [true, false, true], bird: [true, true, true], butterfly: [true, true, false], frog: [true, false, false], fish: [false, true], worm: [false, false] };
const FULL = { cat: ['mèo nhà', 'house cat'], bird: ['chim sẻ', 'sparrow'], fish: ['cá chép', 'carp'], frog: ['ếch', 'frog'], butterfly: ['bướm', 'butterfly'], worm: ['giun đất', 'earthworm'] };
const SHORT = { cat: ['mèo', 'cat'], bird: ['chim', 'bird'], fish: ['cá', 'fish'], frog: ['ếch', 'frog'], butterfly: ['bướm', 'butterfly'], worm: ['giun', 'worm'] };
const QTEXT = { legs: ['Có chân?', 'Legs?'], wings: ['Có cánh?', 'Wings?'], feathers: ['Có lông vũ?', 'Feathers?'], fur: ['Có lông mao?', 'Fur?'], fins: ['Có vây?', 'Fins?'], fourLegs: ['Có 4 chân?', '4 legs?'], sixLegs: ['Có 6 chân?', '6 legs?'] };
const subsets = (arr) => { const out = []; for (let m = 1; m < (1 << arr.length); m++) out.push(arr.filter((_, i) => m & (1 << i))); return out; };

/* a plain tree: { q, yes, no } | { org } | { group } */
const members = (n) => (n.org ? [n.org] : n.group ? n.group : members(n.yes).concat(members(n.no)));
const sorted = (a) => a.slice().sort();
function walkTree(tree, id) {   // the leaf an animal reaches by its real features
  let n = tree;
  while (n.q) n = has(id, n.q) ? n.yes : n.no;
  return n;
}
/* every question splits its group in two non-empty groups by a real feature; every animal appears once and its real features lead to its own leaf */
function checkTree(tree, opts, where) {
  opts = opts || {};
  const all = members(tree);
  same(sorted(all), sorted(SIX), where + ': each of the six animals exactly once');
  let questionsN = 0, leavesN = 0;
  (function walk(n, p) {
    if (n.org) { leavesN++; assert.ok(SIX.includes(n.org), where + ': leaf ' + p + ' is an animal'); assert.ok(!n.yes && !n.no); return; }
    if (n.group) { assert.ok(opts.groups, where + ': no unfinished group in a finished key'); assert.ok(n.group.length >= 2, where + ': a group has at least 2'); leavesN++; return; }
    questionsN++;
    assert.ok(REAL.includes(n.q), where + ': ' + n.q + ' is a real yes/no feature');
    assert.ok(n.yes && n.no, where + ': binary node at "' + p + '"');
    const here = members(n), yes = members(n.yes), no = members(n.no);
    assert.ok(yes.length >= 1 && no.length >= 1, where + ': both parts non-empty at "' + p + '"');
    same(sorted(yes), sorted(here.filter((o) => has(o, n.q))), where + ': yes part of ' + n.q + ' at "' + p + '"');
    same(sorted(no), sorted(here.filter((o) => !has(o, n.q))), where + ': no part of ' + n.q + ' at "' + p + '"');
    walk(n.yes, p + 'y'); walk(n.no, p + 'n');
  })(tree, '');
  if (!opts.groups) {
    assert.equal(leavesN, 6, where + ': 6 leaves');
    assert.equal(questionsN, 5, where + ': 5 questions (leaves - 1)');
    SIX.forEach((o) => assert.equal(walkTree(tree, o).org, o, where + ': ' + o + ' reaches its own leaf'));
  } else {
    assert.equal(leavesN, questionsN + 1, where + ': a binary tree has one more leaf than questions');
  }
  return { questions: questionsN, leaves: leavesN };
}

/* ---------- reading SVG strings ---------- */
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const count = (s, re) => (s.match(re) || []).length;
const viewBox = (s) => { const m = s.match(/^<svg viewBox="0 0 (\d+) (\d+)"/); assert.ok(m, 'svg has a viewBox'); return { w: +m[1], h: +m[2] }; };
const GROUPS = (s, cls) => [...s.matchAll(new RegExp('<g class="((?:' + cls + ')[ \\w-]*)" transform="translate\\((-?[\\d.]+),(-?[\\d.]+)\\) scale\\(([\\d.]+)\\)"', 'g'))]
  .map((r) => ({ cls: r[1], id: r[1].split(' ')[1].replace(/^[a-z]+-/, ''), x: +r[2], y: +r[3], s: +r[4], at: r.index }));
const animals = (s) => GROUPS(s, 'animal').map((a) => ({ ...a, id: a.cls.split('animal-')[1] }));
const orgs = (s) => GROUPS(s, 'org').map((a) => ({ ...a, id: a.cls.split('org-')[1] }));
const faces = (s) => GROUPS(s, 'face').map((a) => ({ ...a, id: a.cls.split('face-')[1] }));
const unesc = (t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
/* every label made by T(): { vi, en (null when the same), x, y, anchor, size } */
function labels(s) {
  return [...s.matchAll(/<g class="bi-svg">(.*?)<\/g>/g)].map((m) => {
    const t = [...m[1].matchAll(/<text( class="(vi|en)")? x="(-?[\d.]+)" text-anchor="(\w+)"[^>]* y="(-?[\d.]+)" font-size="([\d.]+)">([^<]*)<\/text>/g)];
    const vi = t.find((r) => r[2] !== 'en'), en = t.find((r) => r[2] === 'en');
    assert.ok(vi, 'label has a first text');
    return { vi: unesc(vi[7]), en: en ? unesc(en[7]) : null, x: +vi[3], y: +vi[5], anchor: vi[4], size: +vi[6], enY: en ? +en[5] : null, enSize: en ? +en[6] : null, n: t.length };
  });
}
const label = (s, vi) => { const l = labels(s).filter((x) => x.vi === vi); assert.equal(l.length, 1, 'one label "' + vi + '" got ' + l.length); return l[0]; };
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps === undefined ? 0.2 : eps), (msg || '') + ' expected ' + b + ' got ' + a);
const brackets = (s) => [...s.matchAll(/<path d="M(-?[\d.]+),(-?[\d.]+) L-?[\d.]+,(-?[\d.]+) L(-?[\d.]+),\3 L-?[\d.]+,\2"/g)].map((r) => ({ x1: +r[1], x2: +r[4], y: +r[2] }));

/* the key figures: rebuild the tree from kq / kleaf / kgroup elements */
function parseKey(svg) {
  const starts = [...svg.matchAll(/<g class="(kq|kleaf|kgroup)"/g)].map((m) => ({ kind: m[1], at: m.index }));
  const nodes = {};
  starts.forEach((st, i) => {
    const seg = svg.slice(st.at, i + 1 < starts.length ? starts[i + 1].at : svg.length);
    const p = seg.match(/data-path="([yn]*)"/)[1];
    assert.ok(!(p in nodes), 'path "' + p + '" used twice');
    if (st.kind === 'kq') {
      const r = seg.match(/<g class="vi"><rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)"/);
      const ty = seg.match(/<text class="vi"[^>]* y="(-?[\d.]+)"/);
      const vi = seg.match(/<text class="vi"[^>]*>([^<]*)<\/text>/)[1], en = seg.match(/<text class="en"[^>]*>([^<]*)<\/text>/)[1];
      nodes[p] = { kind: 'q', q: seg.match(/data-q="(\w+)"/)[1], left: +r[1], x: +r[1] + r[3] / 2, y: +ty[1], w: +r[3], vi, en, fill: r ? seg.match(/fill="(#[0-9a-f]+)"/)[1] : null };
    } else if (st.kind === 'kleaf') {
      const a = animals(seg);
      assert.equal(a.length, 1, 'one animal in a leaf');
      assert.equal(a[0].id, seg.match(/data-org="(\w+)"/)[1], 'the drawing matches data-org');
      const box = seg.match(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="\d+" rx="12" fill="#fff" stroke="(#[0-9a-f]+)" stroke-width="(\d)"/);
      nodes[p] = { kind: 'org', org: a[0].id, x: a[0].x, y: a[0].y, left: +box[1], top: +box[2], boxW: +box[3], stroke: box[4], strokeW: +box[5], texts: [...seg.matchAll(/<text( class="(vi|en)")?[^>]* font-size="([\d.]+)">([^<]*)<\/text>/g)].map((r) => ({ cls: r[2], size: +r[3], t: r[4] })) };
    } else {
      const a = animals(seg);
      const g = seg.match(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)"/);
      nodes[p] = { kind: 'group', left: +g[1], top: +g[2], boxW: +g[3], ids: a.map((x) => x.id), xs: a.map((x) => x.x), strokeW: /stroke-dasharray="7 5"/.test(seg) ? +seg.match(/stroke-width="(\d)" stroke-dasharray/)[1] : 0, vi: [...seg.matchAll(/<text class="vi"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]), en: [...seg.matchAll(/<text class="en"[^>]*>([^<]*)<\/text>/g)].map((r) => r[1]) };
    }
  });
  const seen = new Set();
  function build(p) {
    const n = nodes[p];
    assert.ok(n, 'figure has a node at "' + p + '"');
    seen.add(p);
    if (n.kind === 'q') return { q: n.q, yes: build(p + 'y'), no: build(p + 'n'), path: p };
    if (n.kind === 'org') return { org: n.org, path: p };
    return { group: n.ids, path: p };
  }
  const tree = build('');
  assert.equal(seen.size, Object.keys(nodes).length, 'no orphan nodes in the figure');
  return { tree, nodes };
}
const badges = (svg) => [...svg.matchAll(/<g class="badge-(yes|no)"><circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)].map((r) => ({ kind: r[1], x: +r[2], y: +r[3] }));

/* ---------- every figure of the lesson ---------- */
const figures = [];
(function walk(o, where) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') figures.push({ where, fig: o });
  Object.keys(o).forEach((k) => walk(o[k], where + '.' + k));
})(lesson.steps, 'steps');

const hookPic = svgOf(steps.hook.figure);
const [picMess, picSorted] = chains[0].items.map(svgOf);
const [picRanks, picCanids, picSci] = chains[1].items.map(svgOf);
const [picProk, picProtist, picThree] = chains[2].items.map(svgOf);
const [picStep1, picStep2, picKey] = chains[3].items.map(svgOf);
const mapPic = svgOf(steps.summary.figure);
const picFive = svgOf(steps.summary.keyPoints[2]);
const keyFigures = figures.filter((f) => /class="(kq|kleaf|kgroup)"/.test(f.fig.svg));

/* ================= measuring and mounting tools ================= */
const H = (function () {
/* ================= Rule 91 on every figure and widget state. Text width = 0.55 x size x characters (0.62 for what stands side by side); VI and shared text >= 21, EN >= 18
 * at width 400; 2 px from all four edges; nested <g translate/scale> measured; no two labels on top of each other in VI, EN or VI+EN mode;
 * no drawn stroke or shape edge through a label; text shared by both languages carries no vi/en class (css hides it otherwise).
 * Lines with class "strike" cross a number out on purpose: they may run over a bare number, never over words. ===== */
var VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
function attr(tag, k) { var x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; }
function num(tag, k, d) { var v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; }
function segment(a, b) {
  var n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, function (_, i) { return [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]; });
}
function pts(tag) { return attr(tag, 'points').trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }); }
/** Points along a path (M L H V Q C A Z, capital or small letters): one list for each stroke piece. Arcs are measured as circles. */
function pathPoints(d) {
  assert.match(d, /^(?:[MLHVQCAZmlhvqcaz]|-?[\d.]+|[\s,])+$/, 'path command not measured: ' + d);
  var out = [], at = [0, 0], start = [0, 0], SIZE = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 };
  Array.from(d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/gi)).forEach(function (c) {
    var up = c[1].toUpperCase(), rel = c[1] !== up, all = (c[2].match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    if (up === 'Z') { out.push(segment(at, start)); at = start; return; }
    assert.ok(all.length && all.length % SIZE[up] === 0, 'path numbers: ' + c[0]);
    for (var n = 0; n < all.length; n += SIZE[up]) {
      var v = all.slice(n, n + SIZE[up]), a = at, q = [], k = up === 'M' && n ? 'L' : up;
      if (k === 'H') v = [v[0] + (rel ? a[0] : 0), a[1]];
      else if (k === 'V') v = [a[0], v[0] + (rel ? a[1] : 0)];
      else if (k === 'A') { if (rel) { v[5] += a[0]; v[6] += a[1]; } }
      else if (rel) v = v.map(function (z, i) { return z + a[i % 2]; });
      if (k === 'M') { at = start = v; continue; }
      if (k === 'L' || k === 'H' || k === 'V') { out.push(segment(a, v)); at = v; continue; }
      if (k === 'A') { out.push(arcPoints(a, v)); at = [v[5], v[6]]; continue; }
      for (var i = 0; i <= 100; i++) {
        var u = i / 100, w = 1 - u;
        q.push([0, 1].map(function (z) { return k === 'Q' ? w * w * a[z] + 2 * u * w * v[z] + u * u * v[2 + z] : w * w * w * a[z] + 3 * u * w * w * v[z] + 3 * u * u * w * v[2 + z] + u * u * u * v[4 + z]; }));
      }
      out.push(q); at = v.slice(-2);
    }
  });
  return out;
}
function arcPoints(a, v) {
  var r = v[0], b = [v[5], v[6]], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
  assert.equal(v[0], v[1], 'only round arcs are measured');
  r = Math.max(r, d / 2);
  var h = Math.sqrt(r * r - d * d / 4) * (v[3] === v[4] ? -1 : 1), c = [(a[0] + b[0]) / 2 - h * dy / d, (a[1] + b[1]) / 2 + h * dx / d];
  var s = Math.atan2(a[1] - c[1], a[0] - c[0]), e = Math.atan2(b[1] - c[1], b[0] - c[0]);
  if (v[4] && e < s) e += 2 * Math.PI; if (!v[4] && e > s) e -= 2 * Math.PI;
  return Array.from({ length: 101 }, function (_, i) { var t = s + (e - s) * i / 100; return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]; });
}
function outline(kind, tag) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    var x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    return c.flatMap(function (a, i) { return segment(a, c[(i + 1) % 4]); });
  }
  if (kind === 'path') return pathPoints(attr(tag, 'd')).flat();
  if (kind === 'circle' || kind === 'ellipse') {
    var rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 180 }, function (_, i) { return [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 90), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 90)]; });
  }
  var p = pts(tag);
  return p.flatMap(function (a, i) { return i + 1 < p.length ? segment(a, p[i + 1]) : kind === 'polygon' ? segment(a, p[0]) : [a]; });
}
function checkRule91Svg(svg, where) {
  var vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  var W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;|<tspan/, where + ': broken or unmeasured markup');
  assert.ok(W <= 400, where + ': viewBox width ' + W);
  /** m = [a, b, c, d, e, f] as in SVG matrix(); k = size factor */
  function shift(top, tag) {
    var m = top.m;
    function mul(p, q) { return [p[0] * q[0] + p[2] * q[1], p[1] * q[0] + p[3] * q[1], p[0] * q[2] + p[2] * q[3], p[1] * q[2] + p[3] * q[3], p[0] * q[4] + p[2] * q[5] + p[4], p[1] * q[4] + p[3] * q[5] + p[5]]; }
    Array.from((attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)).forEach(function (t) {
      var v = t[2].trim().split(/[\s,]+/).map(Number);
      assert.ok(v.every(Number.isFinite), where + ': ' + t[0]);
      if (t[1] === 'translate') m = mul(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') { var g = v[0] * Math.PI / 180, x = v[1] || 0, y = v[2] || 0; m = mul(mul(mul(m, [1, 0, 0, 1, x, y]), [Math.cos(g), Math.sin(g), -Math.sin(g), Math.cos(g), 0, 0]), [1, 0, 0, 1, -x, -y]); }
      else assert.fail(where + ': ' + t[0] + ' is not measured');
    });
    return { m: m, k: Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) };
  }
  function place(t, q) { return [t.m[0] * q[0] + t.m[2] * q[1] + t.m[4], t.m[1] * q[0] + t.m[3] * q[1] + t.m[5]]; }
  var shapes = [], texts = [], stack = [{ m: [1, 0, 0, 1, 0, 0], k: 1, bi: 0 }], biId = 0, order = 0;
  Array.from(svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)).forEach(function (tok) {
    var top = stack[stack.length - 1], t;
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); return; }
    if (tok[1] !== undefined) {
      t = shift(top, tok[1]);
      t.bi = (attr(tok[1], 'class') || '').split(' ').includes('bi-svg') ? ++biId : top.bi;
      stack.push(t); return;
    }
    if (tok[2]) {
      t = shift(top, tok[3]);
      var p = outline(tok[2], tok[3]).map(function (q) { return place(t, q); });
      var xs = p.map(function (v) { return v[0]; }), ys = p.map(function (v) { return v[1]; }), fill = attr(tok[3], 'fill');
      shapes.push({ order: order, strike: attr(tok[3], 'class') === 'strike', kind: tok[2], p: p, l: Math.min.apply(null, xs), r: Math.max.apply(null, xs), t: Math.min.apply(null, ys), b: Math.max.apply(null, ys),
        solid: tok[2] === 'rect' && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
      return;
    }
    t = shift(top, tok[4]);
    var txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
    if (!txt) return;
    var cls = (attr(tok[4], 'class') || '').split(' '), size = t.k * num(tok[4], 'font-size', 0), w = txt.length * 0.55 * size;
    assert.ok(Math.abs(t.m[1]) < 1e-9 && t.m[0] > 0 && Math.abs(t.m[0] - t.m[3]) < 1e-9, where + ': turned or mirrored label');
    var xy = place(t, [num(tok[4], 'x', 0), num(tok[4], 'y', 0)]), x = xy[0], y = xy[1], anchor = attr(tok[4], 'text-anchor') || 'start';
    var l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    var w2 = txt.length * 0.62 * size, l2 = anchor === 'middle' ? x - w2 / 2 : anchor === 'end' ? x - w2 : x;   // the app's bold letters
    texts.push({ wl: l2, wr: l2 + w2, txt: txt, y: y, fs: size, l: l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  });
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (var id = 1; id <= biId; id++) {
    var mine = texts.filter(function (t) { return t.bi === id; }), v = mine.find(function (t) { return t.vi; }), e = mine.find(function (t) { return t.en; });
    if (mine.length === 1 && !v && !e) continue;   // the same text in both languages: one line without a class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 0.98 * v.fs, where + ': VI-EN gap "' + e.txt + '"');
  }
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    if (t.vi || t.en) assert.ok(t.bi, name + ': vi/en class outside bi-svg');
    else { var same = t.txt.replace(/(?<![a-zà-ỹ])[ck]?m(?![a-zà-ỹ])/g, '').replace(/^(?:Canis|lupus|aureus|Vulpes|vulpes|Panthera|leo|Panthera leo)$/, '');   // cm, m, km are the same in both languages
      assert.ok(!(VN.test(same) || /\d[,.]\d/.test(same) || /[a-z]{2}/.test(same)), name + ': no vi/en class'); }
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d(?!\d))/.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow [' + t.t.toFixed(1) + ', ' + t.b.toFixed(1) + '] of ' + H);
    var back = Math.max.apply(null, [0].concat(shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }).map(function (s) { return s.order; })));
    var hit = shapes.find(function (s) { return s.order > back && !(s.strike && /^\d+$/.test(t.txt)) && s.p.some(function (q) { return q[0] > t.l + 1 && q[0] < t.r - 1 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  var modes = { vi: function (t) { return !t.en; }, en: function (t) { return !t.vi; }, both: function () { return true; } };
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"');
      });
    });
  });
  /* The app's bold letters are wider than 0.55: with 0.62 a character, 7 px stay free beside every label (next label, frame, stroke, canvas). */
  texts.forEach(function (t) {
    var name = where + ' "' + t.txt + '"';
    assert.ok(t.wl >= 7 && t.wr <= W - 7, name + ': too close to the canvas edge [' + t.wl.toFixed(1) + ', ' + t.wr.toFixed(1) + ']');
    var hold = shapes.filter(function (s) { return s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b; }), last = hold[hold.length - 1];
    if (last) assert.ok(t.wl - last.l >= 7 && last.r - t.wr >= 7, name + ': too close to its frame [' + (t.wl - last.l).toFixed(1) + ', ' + (last.r - t.wr).toFixed(1) + ']');
    if (last) assert.ok(t.t - last.t >= 3 && last.b - t.b >= 3, name + ': touches the top or bottom of its frame');
    var near = shapes.find(function (s) { return s.order > (last ? last.order : 0) && !s.strike && s.p.some(function (q) { return q[0] > t.wl - 7 && q[0] < t.wr + 7 && q[1] > t.t + 1 && q[1] < t.b - 1; }); });
    assert.ok(!near, name + ': too close to a drawn ' + (near && near.kind));
  });
  Object.keys(modes).forEach(function (m) {
    var on = texts.filter(modes[m]);
    on.forEach(function (a, i) {
      on.slice(i + 1).forEach(function (b) {
        if (a.b <= b.t + 1 || b.b <= a.t + 1) return;
        var gap = Math.max(b.wl - a.wr, a.wl - b.wr);
        assert.ok(gap >= 7, where + ' (' + m + '): labels run together "' + a.txt + '" "' + b.txt + '" ' + gap.toFixed(1));
      });
    });
  });
  return texts;
}
function rule91Negatives() {
  function svg(inner, w) { return '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>'; }
  function text(x, y, s, extra, size) { return '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="' + (size || 23) + '">' + s + '</text>'; }
  function pair(enSize, enY, viSize, vi, en) {
    return '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="' + (viSize || 23) + '">' + (vi || 'Cạnh đáy') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Base side') + '</text></g>';
  }
  function bad(s, re) { assert.throws(function () { checkRule91Svg(s, 'neg'); }, re); }
  checkRule91Svg(svg('<rect width="400" height="120" fill="#fff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>' + text(40, 40, 'AB')), 'pos');
  bad(svg(text(385, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(15, 56, 'ABCD')), /canvas overflow/);
  bad(svg(text(200, 15, 'ABCD')), /vertical overflow/);
  bad(svg(text(200, 117, 'ABCD')), /vertical overflow/);
  bad(svg('<g transform="translate(180,0)"><g transform="translate(190 0)">' + text(5, 56, 'ABCD', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, 'AB') + '</g>'), /font-size/);
  bad(svg(text(200, 56, 'AB', '', 20)), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 65, 20)), /font-size 20/);
  checkRule91Svg(svg(text(200, 56, '42') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), 'strike');
  bad(svg(text(200, 56, 'AB') + '<line class="strike" x1="180" y1="60" x2="220" y2="40"/>'), /over a drawn line/);
  bad(svg(text(200, 56, 'AB') + text(210, 62, 'CD')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, 'AB')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="23">Đường cao</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Height</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'AB') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<polygon points="200,10 100,110 300,110"/>' + text(160, 56, 'D')), /over a drawn polygon/);
  bad(svg('<polyline points="180,20 200,50 180,90"/>' + text(200, 56, 'AB')), /over a drawn polyline/);
  bad(svg('<path d="M180,50 H230 V90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M 180 20 Q 200 20 210 90"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<rect x="150" y="20" width="60" height="60" fill="#fff"/>' + text(200, 56, 'ABCD')), /over a drawn rect/);
  bad(svg('<path d="m180 50 h50 v40"/>' + text(200, 56, 'AB')), /over a drawn path/);
  bad(svg('<path d="M180,50 a20,20 0 0 1 40,0" fill="none"/>' + text(200, 46, 'AB')), /over a drawn path/);
  bad(svg('<g transform="translate(220 50) scale(-1 1) rotate(90)"><line x1="0" y1="-20" x2="0" y2="60"/></g>' + text(200, 56, 'AB')), /over a drawn line/);
  bad(svg('<g transform="translate(200 50) scale(-1 1)">' + text(0, 0, 'AB') + '</g>'), /mirrored/);
  bad(svg(text(200, 56, '1,2 N')), /no vi\/en class/);
  bad(svg(pair(18, 65, 23, '1,2 N', '1,2 N')), /same text twice/);
  bad(svg(pair(18, 65, 23, 'nặng 1,2 N', 'weighs 1,2 N')), /Vietnamese in EN/);
  bad(svg(pair(18, 65, 23, 'DE // BC', 'DE // BC')), /same text twice/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="23">DE</text>'), /outside bi-svg/);
  bad(svg('<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="23">3 N</text></g>'), /without both languages/);
  bad(svg(text(200, 56, 'Kênh')), /no vi\/en class/);
  bad(svg(text(200, 56, 'AB'), 480), /width 480/);
  bad(svg(text(200, 56, '−2') + text(226, 56, '0')), /run together/);   // reads "−20" in the app
  bad(svg(text(20, 56, 'AB')), /canvas edge/);
  bad(svg('<rect x="153" y="20" width="94" height="60" fill="#fff"/>' + text(200, 56, 'ABCDEF')), /close to its frame/);
  bad(svg('<rect x="100" y="20" width="200" height="42" fill="#fff"/>' + text(200, 56, 'AB')), /top or bottom of its frame/);
  bad(svg(text(200, 56, 'ABCD') + '<line x1="232" y1="20" x2="232" y2="90"/>'), /close to a drawn line/);
}
function allSvgs(root) {
  var figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    Object.keys(v).forEach(function (k) {
      if (typeof v[k] === 'string' && v[k].indexOf('<svg') === 0) figs.push([trail + '.' + k, v[k]]);
      else walk(v[k], trail + '.' + ((v[k] && v[k].id) || k));
    });
  })(root, 'steps');
  return figs;
}

/* ================= The widget with the app's own KL.ui (js/components.js listens to addEventListener(k.slice(2))) on a small DOM ===== */
function makeDoc() {
  function El(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.ls = {}; this.className = ''; this.own = ''; this.html = ''; this.value = ''; this.parentNode = null; this.hidden = false; this.disabled = false; this.style = {}; }
  El.prototype = {
    get firstChild() { return this.children[0] || null; },
    get textContent() { return this.own + this.children.map(function (c) { return c.textContent; }).join(''); },
    set textContent(v) { this.own = String(v); this.children = []; },
    get innerHTML() { return this.html; },
    set innerHTML(v) { this.html = String(v); this.children = []; },
    setAttribute: function (k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); if (k === 'value') this.value = String(v); if (k === 'disabled') this.disabled = true; },
    getAttribute: function (k) { return k in this.attrs ? this.attrs[k] : null; },
    addEventListener: function (k, f) { (this.ls[k] = this.ls[k] || []).push(f); },   // case-sensitive, as in a browser
    appendChild: function (c) {
      if (c.tag === '#frag') { c.children.slice().forEach(this.appendChild, this); return c; }
      this.children.push(c); c.parentNode = this; return c;
    },
    removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); c.parentNode = null; return c; },
    focus: function () { El.focused = this; },
    dispatch: function (type) { var me = this; if (me.disabled) return; (this.ls[type] || []).forEach(function (f) { f({ type: type, target: me, currentTarget: me }); }); },
    all: function (pred, out) { out = out || []; if (pred(this)) out.push(this); this.children.forEach(function (c) { c.all(pred, out); }); return out; },
    text: function (lang) { return this.hidden || this.className === (lang === 'vi' ? 'en' : 'vi') ? '' : this.own + this.children.map(function (c) { return c.text(lang); }).join(''); }
  };
  return {
    createElement: function (t) { return new El(t); },
    createElementNS: function (_, t) { return new El(t); },
    createTextNode: function (s) { var n = new El('#text'); n.own = String(s); return n; },
    createDocumentFragment: function () { return new El('#frag'); },
    getElementById: function () { return null; }, head: new El('head'), body: new El('body'), documentElement: new El('html')
  };
}
/** Any node built with KL.svg.el, as markup (for the rule-91 measure of widget states). */
function markup(n) {
  if (n.tag === '#text') return esc(n.own);
  var a = Object.keys(n.attrs).map(function (k) { return ' ' + k + '="' + esc(n.attrs[k]) + '"'; }).join(''), inner = esc(n.own) + n.children.map(markup).join('');
  return '<' + n.tag + a + (inner || n.tag === 'g' || n.tag === 'text' ? '>' + inner + '</' + n.tag + '>' : '/>');
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
/** The lesson as plain data of this realm. */
function readLesson() { return JSON.parse(JSON.stringify(load({ lessons: [ID] }).KL.lessons[ID])); }
/** Mounts the lesson's widget; edit(source) lets a negative case break the file first. */
function mount(edit) {
  var env = load({ lessons: [ID] }), KL = env.KL, calls = [];
  env.ctx.document = makeDoc();
  env.run('js/i18n.js');
  env.run('js/svg.js');   // keeps its document from loading time
  env.run('js/components.js');
  var src = fs.readFileSync(path.join(env.ROOT, 'lessons', ID, 'widgets.js'), 'utf8');
  if (edit) { var changed = edit(src); assert.notEqual(changed, src, 'the negative case edits the file'); src = changed; }
  delete KL.widgets[KL.lessons[ID].steps.explore.widget];   // registerWidget keeps the first one
  vm.runInContext(src, env.ctx, { filename: 'widgets.js' });
  var root = env.ctx.document.createElement('div');
  KL.widgets[KL.lessons[ID].steps.explore.widget](root, { done: function (t) { calls.push(t); } });
  function byTag(t) { return root.all(function (e) { return e.tag === t; }); }
  return {
    env: env, root: root, calls: calls, model: KL.widgets[KL.lessons[ID].steps.explore.widget].model, KL: KL,
    buttons: function () { return byTag('button'); },
    slider: function () { return byTag('input')[0]; },
    /** a button found by its data-* values, clicked like a mouse or the space key does */
    press: function (data) {
      var b = byTag('button').filter(function (x) { return Object.keys(data).every(function (k) { return x.getAttribute('data-' + k) === data[k]; }); });
      assert.equal(b.length, 1, 'one button ' + JSON.stringify(data)); b[0].dispatch('click'); return b[0];
    },
    role: function (r) { return root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === r; })[0]; },
    shown: function (e) { for (; e; e = e.parentNode) if (e.hidden) return false; return true; },
    /** the picture on screen, as an svg string */
    svg: function () { var me = this, p = root.all(function (e) { return e.getAttribute && e.getAttribute('data-role') === 'picture' && me.shown(e); })[0]; return '<svg viewBox="' + p.getAttribute('viewBox') + '">' + p.innerHTML + '</svg>'; },
    says: function (lang) { return root.children.map(function (e) { return e.text(lang); }).filter(Boolean).join(' | '); }
  };
}
/* ================= Reading order: what a pupil has already seen before each question ================= */
function svgWords(svg, lang) {
  return Array.from(svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)).filter(function (m) { return attr(m[1], 'class') !== (lang === 'vi' ? 'en' : 'vi'); }).map(function (m) { return m[2]; }).join(' · ');
}
function wordsIn(v, lang) {
  var out = [];
  (function walk(o) {
    if (o == null) return;
    if (typeof o === 'string') { if (o.indexOf('<svg') === 0) out.push(svgWords(o, lang)); return; }
    if (typeof o !== 'object') return;
    if (typeof o[lang] === 'string') { out.push(o[lang]); return; }
    Object.keys(o).forEach(function (k) { walk(o[k]); });
  })(v);
  return out.join(' · ');
}
/** Scenes in the order of the app: hook, explore + widget states, chain links, callout, check, summary, practice, apply. */
function scenes(lesson, states, lang) {
  var S = lesson.steps, out = [];
  function add(name, v, q) { out.push({ name: name, text: typeof v === 'string' ? v : wordsIn(v, lang), q: q || null }); }
  add('hook', S.hook);
  add('explore', [S.explore.intro, S.explore.tasks]);
  states.forEach(function (s, i) { add('widget state ' + i, s[lang]); });
  S.why.blocks.forEach(function (b, i) {
    if (b.type === 'chain') b.items.forEach(function (it, j) { add('chain ' + (j + 1), it); });
    else add(b.question ? b.question.id : 'why ' + i, b.question || b, b.question);
  });
  S.summary.keyPoints.forEach(function (k, i) { add('key point ' + (i + 1), k); });
  add('summary', [S.summary.figure, S.summary.links]);
  S.practice.questions.concat(S.apply.questions).forEach(function (q) { add(q.id, q, q); });
  return out;
}
function plain(s) { return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').toLowerCase(); }
function numbersIn(s) {   // "1 000" is a thousand in VI, "1,000" in EN; any other comma is the Vietnamese decimal comma
  s = s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
  return Array.from(plain(s).matchAll(/(?<![\d.])\d+(?:\.\d+)?/g), function (m) { return Number(m[0]); });
}
function right(q, lang) { return q.options.find(function (o) { return o.correct; }).text[lang]; }
function grams(s) { var w = plain(s).replace(/[.,:;?!“”"()]/g, ' ').split(/\s+/).filter(Boolean); return w.slice(2).map(function (_, i) { return w.slice(i, i + 3).join(' '); }); }
var UNIT = { vi: '%', en: '%' };
/** Lists every question whose result, or whose whole set of given numbers, was already seen earlier (a figure, a widget state, a chain
 *  line, a callout, another question with its feedback and explanation), or whose right option copies a sentence already read. */
function seenBefore(lesson, states, skipData) {   // skipData(scene, question): pairs whose shared numbers mean nothing
  var bad = [];
  ['vi', 'en'].forEach(function (lang) {
    var list = scenes(lesson, states, lang);
    list.forEach(function (sc, i) {
      var q = sc.q; if (!q || !(q.type === 'mcq' || q.type === 'numeric')) return;
      var fig = q.figure ? svgWords(q.figure.svg, lang) + ' ' + q.figure.alt[lang] : '', own = plain(q.prompt[lang] + ' ' + fig), given = Array.from(new Set(numbersIn(q.prompt[lang])));
      var ans = q.type === 'numeric' ? String(q.answer) : plain(right(q, lang)), g = q.type === 'numeric' ? [] : grams(ans);
      var re = q.type === 'numeric' ? new RegExp('(?:[=≈] ?' + ans.replace('.', '\\.') + '(?![\\d.])|(?<![\\d.])' + ans.replace('.', '\\.') + ' ?' + (q.unit || UNIT)[lang].toLowerCase() + '(?![a-zà-ỹ/]))') : null;
      function has(t) { return re ? re.test(t) : t.includes(ans); }
      if (has(own)) bad.push(lang + ' ' + q.id + ' prints its own answer');
      list.slice(0, i).forEach(function (old) {
        var t = plain(old.text), nums = numbersIn(old.text), og = grams(old.text);
        if (has(t)) bad.push(lang + ' ' + q.id + ': "' + ans + '" already in ' + old.name);
        else if (g.length >= 3 && g.filter(function (x) { return og.includes(x); }).length / g.length >= 0.6) bad.push(lang + ' ' + q.id + ': option copied from ' + old.name);
        if (!(skipData && skipData(old.name, q.id)) && given.length >= 2 && given.every(function (n) { return nums.includes(n); })) bad.push(lang + ' ' + q.id + ': data ' + given.join(', ') + ' already in ' + old.name);
      });
    });
  });
  return bad;
}
function checkSeenBefore(lesson, states, id, skipData, allowed) {
  assert.deepEqual(seenBefore(lesson, states, skipData).filter(function (m) { return !(allowed && allowed.test(m)); }), []);   // allowed: a named coincidence of numbers
  /* negative cases: a result in a widget line, the right option in a chain line */
  var Q = questions(lesson), ans = { vi: right(Q[id], 'vi'), en: right(Q[id], 'en') };
  assert.ok(seenBefore(lesson, states.concat([ans])).some(function (m) { return m.includes(id) && /already in widget/.test(m); }), 'negative: result shown by the widget');
  var copy = JSON.parse(JSON.stringify(lesson));
  copy.steps.why.blocks.find(function (b) { return b.items; }).items[0].text = ans;
  assert.ok(seenBefore(copy, states).some(function (m) { return m.includes(id) && /already in chain 1/.test(m); }), 'negative: right option printed in the chain');
}

function questions(lesson) {
  var all = lesson.steps.why.blocks.filter(function (b) { return b.question; }).map(function (b) { return b.question; }).concat(lesson.steps.practice.questions, lesson.steps.apply.questions), by = {};
  all.forEach(function (q) { by[q.id] = q; });
  return by;
}
/** Sorted numbers of a text; "9 giờ" and "9:00", "10 giờ 17 phút" and "10:17" are the same time. */
function clocks(s) { return numbersIn(s.replace(/(\d+):00/g, '$1').replace(/(\d+):(\d\d)/g, '$1 h $2')).sort(function (a, b) { return a - b; }); }
function wordCount(s) { return s.split(/\s+/).filter(Boolean).length; }
/** One correct option at its fixed place, options all different, numbers equal in VI and EN, prompts and lines short. */
function checkQuestions(lesson, places) {
  var Q = questions(lesson);
  Object.keys(places).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(q.options.map(function (o) { return !!o.correct; }), q.options.map(function (_, i) { return i === places[id]; }), id + ' correct place');
    ['vi', 'en'].forEach(function (l) { assert.equal(new Set(q.options.map(function (o) { return o.text[l]; })).size, q.options.length, id + ' options differ'); });
  });
  Object.keys(Q).forEach(function (id) {
    var q = Q[id];
    assert.deepEqual(clocks(q.prompt.vi), clocks(q.prompt.en), id + ' same numbers in VI and EN');
    (q.options || []).forEach(function (o, i) { assert.deepEqual(clocks(o.text.vi), clocks(o.text.en), id + ' option ' + i); });
    assert.ok(wordCount(q.prompt.vi) <= 45 && wordCount(q.prompt.en) <= 45, id + ' prompt ' + wordCount(q.prompt.vi) + '/' + wordCount(q.prompt.en));
  });
  lesson.steps.why.blocks.forEach(function (b) { (b.items || []).forEach(function (it) { assert.ok(wordCount(it.text.vi) <= 24 && wordCount(it.text.en) <= 26, 'chain line: ' + it.text.vi); }); });
  return Q;
}
/** Correct option the only longest in at most half of the questions, the only shortest in at most a third, in each language. */
function checkBalance(lesson) {
  var Q = questions(lesson), qs = Object.keys(Q).map(function (k) { return Q[k]; }).filter(function (q) { return q.type === 'mcq'; });
  ['vi', 'en'].forEach(function (l) {
    var long = 0, short = 0;
    qs.forEach(function (q) {
      var len = right(q, l).length, rest = q.options.filter(function (o) { return !o.correct; }).map(function (o) { return o.text[l].length; });
      if (rest.every(function (r) { return r < len; })) long++;
      if (rest.every(function (r) { return r > len; })) short++;
    });
    assert.ok(long <= qs.length / 2 && short <= qs.length / 3, l + ' option lengths: longest ' + long + ', shortest ' + short + ' of ' + qs.length);
  });
}


  return { attr, num, checkRule91Svg, rule91Negatives, allSvgs, markup, readLesson, mount, seenBefore, checkSeenBefore, checkQuestions, checkBalance, questions, wordCount, numbersIn, plain, svgWords, right };
}());

/* ================= 1. structure ================= */
test('the lesson validates and has the expected structure', () => {
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.id, ID);
  assert.equal(lesson.version, 5);
  assert.equal(lesson.minutes, 30);
  assert.ok(KL.nodeOrder.includes(ID), 'listed in the manifest');
  assert.equal(typeof W, 'function', 'widget registered');
  same(chains.map((c) => c.items.length), [2, 3, 3, 3]);
  assert.equal(blocks.length, 11);
  assert.equal(blocks[0].type, 'text');
  same(callouts.map((b) => b.kind), ['tip', 'myth', 'myth', 'model']);
  same(checks.map((c) => c.id), ['c-rank', 'c-split']);
  assert.equal(steps.explore.widget, WIDGET);
  assert.equal(practice.length, 8);
  assert.equal(apply.length, 3);
  assert.equal(steps.summary.keyPoints.length, 5);
  assert.equal(steps.review.cards.length, 9);
  assert.ok(lesson.videos.length >= 2 && lesson.videos.length <= 6);
  same(lesson.videos.map((v) => v.lang), ['vi', 'vi', 'vi', 'en', 'en']);
  lesson.videos.forEach((v) => { bi(v.title, 'video'); });
});

test('terms: the 12 terms are in SGK order and the 7 ranks match the model', () => {
  same(lesson.terms.map((t) => t.en), ['biological classification', 'taxonomic rank', 'kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species', 'scientific name', 'local name', 'dichotomous key']);
  same(lesson.terms.slice(2, 9).map((t) => t.vi), ['giới', 'ngành', 'lớp', 'bộ', 'họ', 'chi (giống)', 'loài']);
  same(lesson.terms.slice(2, 9).map((t) => t.en), M.RANKS.map((r) => r.en));
  same(lesson.terms.slice(2, 9).map((t) => t.vi), M.RANKS.map((r) => r.vi));
  lesson.terms.forEach((t) => { assert.ok(t.vi.trim() && t.en.trim()); if (t.note) bi(t.note, 'term note'); });
  assert.match(lesson.terms.find((t) => t.en === 'kingdom').note.en, /largest/);
  assert.match(lesson.terms.find((t) => t.en === 'species').note.en, /smallest/);
});

test('ids are unique: questions, explore tasks, review cards', () => {
  const qids = [steps.hook].concat(checks, practice, apply).map((q) => q.id).filter(Boolean);
  assert.equal(new Set(qids).size, qids.length, 'question ids');
  same(qids, ['c-rank', 'c-split', 'p-order', 'p-kingdom', 'p-bacteria', 'p-error', 'p-whatif', 'p-split', 'p-related', 'p-count', 'a-names', 'a-walk', 'a-mushroom']);
  const tids = steps.explore.tasks.map((t) => t.id);
  same(tids, ['walk', 'three', 'vague', 'build']);
  const cids = steps.review.cards.map((c) => c.id);
  assert.equal(new Set(cids).size, cids.length, 'card ids');
});

test('every string has both vi and en (lesson and model); `en` has no Vietnamese letters', () => {
  let pairs = 0;
  function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if ('vi' in o || 'en' in o) {
      if (typeof o.vi === 'string' && typeof o.en === 'string' && Object.keys(o).filter((k) => k !== 'vi' && k !== 'en').length === 0) {
        pairs++;
        assert.ok(o.vi.trim().length > 0, where + ' vi empty');
        assert.ok(o.en.trim().length > 0, where + ' en empty');
        assert.ok(!VN.test(o.en), where + ' en has Vietnamese letters: ' + o.en);
        return;
      }
    }
    Object.keys(o).forEach((k) => { if (k !== 'svg') walk(o[k], where + '.' + k); });
  }
  walk(lesson, 'lesson');
  assert.ok(pairs > 150, 'checked ' + pairs + ' pairs');
  let m = 0;
  [M.ORGANISMS, M.TRAITS, M.KINGDOMS, M.RANKS].forEach((list, i) => list.forEach((x) => {
    const where = ['organism', 'trait', 'kingdom', 'rank'][i] + ' ' + x.id;
    assert.ok(typeof x.vi === 'string' || x.short, where);
    const pairsHere = [];
    (function collect(o) { if (!o || typeof o !== 'object') return; if (typeof o.vi === 'string' && typeof o.en === 'string') pairsHere.push(o); Object.keys(o).forEach((k) => { if (k !== 'traits') collect(o[k]); }); })(x);
    pairsHere.forEach((p) => { m++; assert.ok(p.vi.trim() && p.en.trim() && !VN.test(p.en), where + ' bilingual'); });
  }));
  Object.keys(M.TAXA).forEach((k) => { bi(M.TAXA[k], 'taxon ' + k); assert.equal(M.TAXA[k].path.length, 7); assert.equal(M.TAXA[k].viPath.length, 7); });
  assert.ok(m > 40, 'checked ' + m + ' model pairs');
  [steps.hook].concat(checks, practice, apply).forEach((q) => {
    bi(q.prompt, q.id || 'hook prompt');
    (q.options || []).forEach((o, i) => { bi(o.text, (q.id || 'hook') + ' option ' + i); if (q.id) bi(o.feedback, q.id + ' feedback ' + i); });
    if (q.id) bi(q.explain, q.id + ' explain');
  });
  bi(steps.hook.scenario, 'scenario'); bi(steps.hook.reveal, 'reveal'); bi(steps.explore.intro, 'intro'); bi(steps.apply.mission, 'mission'); bi(steps.apply.intro, 'apply intro');
  steps.review.cards.forEach((c) => { bi(c.front, c.id + ' front'); bi(c.back, c.id + ' back'); });
  figures.forEach((f) => bi(f.fig.alt, f.where + ' alt'));
});

test('every drawing: labels come in vi + en pairs, no Vietnamese in en, every shape sits inside the picture', () => {
  assert.ok(figures.length >= 20, 'found ' + figures.length + ' figures');
  figures.forEach(({ where, fig }) => {
    const s = fig.svg, vb = viewBox(s);
    const ls = labels(s);
    assert.equal(count(s, /<text[ >]/g), ls.reduce((a, l) => a + l.n, 0), where + ': every text is in a bi-svg label');
    ls.forEach((l) => {
      assert.ok(l.vi.trim().length > 0, where + ' empty label');
      if (l.en !== null) { assert.ok(l.en.trim().length > 0 && l.en !== l.vi, where + ' en label'); assert.ok(!VN.test(l.en), where + ' en has Vietnamese letters: ' + l.en); assert.equal(l.n, 2); }
      else assert.equal(l.n, 1);
      assert.ok(l.y > 0 && l.y < vb.h, where + ' label "' + l.vi + '" y inside');
      assert.ok(l.x >= 0 && l.x <= vb.w, where + ' label "' + l.vi + '" x inside');
    });
    [].concat(animals(s), orgs(s), faces(s)).forEach((a) => {
      assert.ok(a.x >= 10 && a.x <= vb.w - 10 && a.y >= 10 && a.y <= vb.h - 10, where + ' ' + a.cls + ' at ' + a.x + ',' + a.y + ' is inside ' + vb.w + 'x' + vb.h);
    });
  });
});

/* Rule 91: SVG text 4-edge fit, font-size >= 18 for both VI and EN, line spacing >= 1.1 * size, synthetic self-test */
function checkSvgFit(svgStr, where) {
  const vb = viewBox(svgStr);
  const texts = [...svgStr.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)].map((m) => {
    const attr = ' ' + m[1];
    const x = +(attr.match(/\sx="(-?[\d.]+)"/) || [0, 0])[1];
    const y = +(attr.match(/\sy="(-?[\d.]+)"/) || [0, 0])[1];
    const size = +(attr.match(/\sfont-size="([\d.]+)"/) || [0, 18])[1];
    const anchor = (attr.match(/\stext-anchor="(\w+)"/) || [0, 'start'])[1];
    const cls = (attr.match(/\sclass="([^"]+)"/) || [0, ''])[1];
    const raw = unesc(m[2].replace(/<[^>]+>/g, ''));
    return { x, y, size, anchor, cls, raw };
  });
  texts.forEach((t) => {
    assert.ok(t.size >= 18, where + ' font-size >= 18 for "' + t.raw + '" (got ' + t.size + ')');
    const w = t.raw.length * t.size * 0.55;
    const left = t.anchor === 'middle' ? t.x - w / 2 : t.anchor === 'end' ? t.x - w : t.x;
    const right = left + w;
    const top = t.y - t.size * 0.85;
    const bottom = t.y + t.size * 0.25;
    assert.ok(left >= 2, where + ' left overflow (' + left.toFixed(1) + ') for "' + t.raw + '"');
    assert.ok(right <= vb.w - 2, where + ' right overflow (' + right.toFixed(1) + ' > ' + (vb.w - 2) + ') for "' + t.raw + '"');
    assert.ok(top >= 2, where + ' top overflow (' + top.toFixed(1) + ') for "' + t.raw + '"');
    assert.ok(bottom <= vb.h - 2, where + ' bottom overflow (' + bottom.toFixed(1) + ' > ' + (vb.h - 2) + ') for "' + t.raw + '"');
  });
  labels(svgStr).forEach((l) => {
    if (l.en !== null) {
      assert.ok(l.enSize >= 18, where + ' EN font-size >= 18 for "' + l.en + '"');
      assert.ok(l.enY - l.y >= l.size * 1.1, where + ' VI/EN spacing >= 1.1*size for "' + l.vi + '" (' + (l.enY - l.y) + ' vs ' + (l.size * 1.1).toFixed(1) + ')');
    }
  });
}

test('Rule 91: every figure and every key a child can build (type >= 23 VI and >= 18 EN, four edges, overlaps, 7 px free), with negative cases', () => {
  figures.forEach(({ where, fig }) => checkSvgFit(fig.svg, where));
  const badCentered = '<svg viewBox="0 0 400 100"><g class="bi-svg"><text class="vi" x="380" text-anchor="middle" y="40" font-size="20">Overflowing label</text></g></svg>';
  assert.throws(() => checkSvgFit(badCentered, 'synthetic'), /right overflow/);
  H.rule91Negatives();
  const seen = new Set(), measure = (svg, where) => H.checkRule91Svg(svg, where).forEach((t) => assert.ok(t.en || t.fs >= 23, where + ' ' + t.txt + ' ' + t.fs));
  H.allSvgs(H.readLesson().steps).filter(([, x]) => !/<image/.test(x)).forEach(([where, x]) => { seen.add(x); measure(x, where); });
  assert.equal(seen.size, 17, 'different figures');
  const trees = new Set();
  (function go(tree) {
    const k = JSON.stringify(tree); if (trees.has(k)) return; trees.add(k);
    const p = M.openPath(tree); measure(D.keySvg(tree, { legend: true, focus: p }), k);
    if (p !== null) REAL.forEach((t) => { const r = M.applySplit(tree, p, t); if (!r.reason) go(r.tree); });
  })(M.startBuild(M.ALL));
  assert.ok(trees.size > 1000, trees.size + ' keys, half built or finished');
  // the defects the old pictures had: a name outside its box, "không" against the question, type under 23, a face over the letters
  assert.throws(() => measure(picKey.replace(/(data-org="butterfly"[^>]*><rect x="[\d.]+" y="[\d.]+" width=")[\d.]+/, '$1100'), 'neg'), /frame|drawn/);
  assert.throws(() => measure(picKey.replace(/<text class="vi" x="318"/, '<text class="vi" x="306"'), 'neg'), /close to|over a drawn/);
  assert.throws(() => measure(picKey.replace(/font-size="23">Có cánh/, 'font-size="18">Có cánh'), 'neg'));
  assert.throws(() => measure(picSci.replace(/translate\(62,44\)/, 'translate(116,176)'), 'neg'), /over a drawn|close to/);
});

/* ================= 2. ranks ================= */
test('ranks: seven, largest first, in SGK order', () => {
  same(M.RANKS.map((r) => r.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  same(M.RANKS.map((r) => r.vi), ['giới', 'ngành', 'lớp', 'bộ', 'họ', 'chi (giống)', 'loài']);
  same(M.RANKS.map((r) => r.en), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  M.RANKS.forEach((r, i) => assert.equal(M.rankIndex(r.id), i));
  assert.equal(M.rankIndex('kingdom'), 0);
  assert.equal(M.rankIndex('species'), 6);
  assert.equal(M.rankIndex('nonsense'), -1);
  assert.equal(M.larger('order', 'family'), 'order');
  assert.equal(M.larger('family', 'order'), 'order');
  assert.equal(M.larger('species', 'genus'), 'genus');
  assert.equal(M.larger('kingdom', 'species'), 'kingdom');
  assert.equal(M.larger('class', 'class'), 'class');
  for (let i = 0; i < 7; i++) for (let j = i + 1; j < 7; j++) assert.equal(M.larger(M.RANKS[j].id, M.RANKS[i].id), M.RANKS[i].id);
});

test('lion, tiger and house cat: classification and the rank they share', () => {
  same(M.TAXA.lion.path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera leo']);
  same(M.TAXA.tiger.path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Panthera', 'Panthera tigris']);
  same(M.TAXA.cat.path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Felidae', 'Felis', 'Felis catus']);
  same(M.TAXA.lion.viPath, ['Động vật', 'Dây sống', 'Động vật có vú', 'Ăn thịt', 'Mèo', 'Báo', 'Sư tử']);
  same(Object.keys(M.TAXA), ['lion', 'tiger', 'cat', 'wolf', 'jackal', 'fox']);
  [['wolf', 'Canis', 'Canis lupus'], ['jackal', 'Canis', 'Canis aureus'], ['fox', 'Vulpes', 'Vulpes vulpes']].forEach(([k, g, n]) => same(M.TAXA[k].path, ['Animalia', 'Chordata', 'Mammalia', 'Carnivora', 'Canidae', g, n]));
  assert.equal(M.sharedRank('wolf', 'jackal'), 'genus'); assert.equal(M.sharedRank('wolf', 'fox'), 'family'); assert.equal(M.sharedRank('jackal', 'fox'), 'family'); assert.equal(M.sharedRank('wolf', 'cat'), 'order');
  assert.equal(M.sharedRank('lion', 'tiger'), 'genus');
  assert.equal(M.sharedRank('tiger', 'lion'), 'genus');
  assert.equal(M.sharedRank('lion', 'cat'), 'family');
  assert.equal(M.sharedRank('tiger', 'cat'), 'family');
  assert.equal(M.sharedRank('cat', 'cat'), 'species');
  assert.equal(M.sharedRank('lion', 'lion'), 'species');
  assert.ok(M.rankIndex(M.sharedRank('lion', 'tiger')) > M.rankIndex(M.sharedRank('lion', 'cat')));
  Object.keys(M.TAXA).forEach((k) => {
    const t = M.TAXA[k];
    assert.ok(M.isSciName(t.path[6]), k + ' scientific name is "Genus species": ' + t.path[6]);
    assert.equal(t.path[6].split(' ')[0], t.path[5], k + ': binomial starts with its genus');
    t.path.slice(0, 6).forEach((n) => assert.match(n, /^[A-Z][a-z]+$/, k + ': taxon name ' + n + ' is capitalised'));
  });
});

test('the five kingdoms: order, nuclei and cells', () => {
  same(M.KINGDOMS.map((k) => k.en), ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia']);
  same(M.KINGDOMS.map((k) => k.vi), ['Khởi sinh', 'Nguyên sinh', 'Nấm', 'Thực vật', 'Động vật']);
  same(M.KINGDOMS.map((k) => k.nucleus), [false, true, true, true, true]);
  same(M.KINGDOMS.map((k) => k.cells), ['one', 'mostly-one', 'one-or-many', 'many', 'many']);
  M.KINGDOMS.forEach((k) => { bi(k.text, k.id + ' text'); bi(k.example, k.id + ' example'); assert.match(k.en, /^[A-Z][a-z]+$/); });
  assert.equal(M.KINGDOMS.filter((k) => !k.nucleus).length, 1, 'only Monera is prokaryotic');
  assert.match(M.KINGDOMS[0].text.en, /prokaryotic/);
  M.KINGDOMS.slice(1).forEach((k) => assert.match(k.text.en, /eukaryotic/));
  assert.match(M.KINGDOMS[3].text.en, /mostly many-celled/);
  assert.match(M.KINGDOMS[4].text.en, /many-celled/);
});

test('scientific names are written "Genus species"', () => {
  assert.equal(M.sciName('panthera', 'Leo'), 'Panthera leo');
  assert.equal(M.sciName('PANTHERA', 'LEO'), 'Panthera leo');
  assert.equal(M.sciName(' felis ', ' catus '), 'Felis catus');
  assert.equal(M.sciName('Panthera', 'tigris'), 'Panthera tigris');
  ['Panthera leo', 'Panthera tigris', 'Felis catus', 'Channa striata', 'Canis lupus', 'Canis aureus', 'Vulpes vulpes', 'Oryza sativa'].forEach((n) => assert.equal(M.isSciName(n), true, n));
  ['oryza Sativa', 'panthera Leo', 'panthera leo', 'Panthera Leo', 'PANTHERA LEO', 'Panthera', 'Panthera  leo', 'Panthera leo ', 'Panthera leo tigris', '', 'lion'].forEach((n) => assert.equal(M.isSciName(n), false, JSON.stringify(n)));
});

/* ================= 3. animals and traits ================= */
test('the six animals have their real features', () => {
  same(M.ALL, SIX);
  same(M.ORGANISMS.map((o) => o.id), SIX);
  SIX.forEach((id) => {
    assert.equal(M.organism(id).id, id);
    REAL.forEach((t) => assert.equal(M.has(id, t), has(id, t), id + ' ' + t));
    assert.equal(M.organism(id).vi, SHORT[id][0]);
    assert.equal(M.organism(id).en, SHORT[id][1]);
    assert.equal(M.organism(id).full.vi, FULL[id][0]);
    assert.equal(M.organism(id).full.en, FULL[id][1]);
  });
  assert.equal(M.organism('dragon'), null);
  assert.equal(M.has('cat', 'fur'), true); assert.equal(M.has('cat', 'fourLegs'), true); assert.equal(M.has('cat', 'legs'), true);
  assert.equal(M.has('cat', 'feathers'), false); assert.equal(M.has('cat', 'wings'), false); assert.equal(M.has('cat', 'fins'), false);
  assert.equal(M.has('bird', 'feathers'), true); assert.equal(M.has('bird', 'wings'), true); assert.equal(M.has('bird', 'fur'), false);
  assert.equal(M.has('bird', 'fourLegs'), false, 'a bird has two legs, not four');
  assert.equal(M.has('butterfly', 'wings'), true); assert.equal(M.has('butterfly', 'feathers'), false); assert.equal(M.has('butterfly', 'sixLegs'), true);
  assert.equal(M.has('butterfly', 'fourLegs'), false); assert.equal(M.has('butterfly', 'fur'), false);
  assert.equal(M.has('frog', 'fur'), false); assert.equal(M.has('frog', 'fourLegs'), true); assert.equal(M.has('frog', 'wings'), false);
  assert.equal(M.has('fish', 'fins'), true); assert.equal(M.has('fish', 'legs'), false); assert.equal(M.has('fish', 'fourLegs'), false);
  assert.equal(M.has('worm', 'legs'), false); assert.equal(M.has('worm', 'fins'), false);
  REAL.forEach((t) => assert.equal(M.has('worm', t), false, 'an earthworm has none of: ' + t));
  same(SIX.filter((o) => M.has(o, 'fins')), ['fish']);
  same(SIX.filter((o) => M.has(o, 'fur')), ['cat']);
  same(SIX.filter((o) => M.has(o, 'feathers')), ['bird']);
  SIX.forEach((o) => { ['fourLegs', 'sixLegs'].forEach((t) => { if (M.has(o, t)) assert.ok(M.has(o, 'legs'), o + ' ' + t + ' implies legs'); }); });
  SIX.forEach((o) => assert.ok(!(M.has(o, 'fourLegs') && M.has(o, 'sixLegs')), o + ' cannot have both 4 and 6 legs'));
  SIX.forEach((o) => assert.ok(!(M.has(o, 'fins') && M.has(o, 'legs')), o + ': fins and legs (this class of animals)'));
  SIX.forEach((o) => { if (M.has(o, 'feathers')) assert.ok(M.has(o, 'wings'), 'feathers only on a winged animal here'); });
});

test('traits: seven real yes/no features, one vague, one mixed', () => {
  same(M.TRAITS.map((t) => t.id), ['legs', 'wings', 'feathers', 'fur', 'fins', 'fourLegs', 'sixLegs', 'big', 'wingsOrBig']);
  M.TRAITS.forEach((t) => { bi(t.short, t.id + ' short'); bi(t.ask, t.id + ' ask'); });
  REAL.forEach((id) => {
    const t = M.trait(id);
    bi(t.question, id + ' question'); bi(t.yes, id + ' yes'); bi(t.no, id + ' no');
    assert.equal(t.short.vi, QTEXT[id][0]);
    assert.equal(t.short.en, QTEXT[id][1]);
    assert.ok(!t.vague && !t.mixed);
  });
  assert.equal(M.trait('big').vague, true);
  assert.equal(M.trait('wingsOrBig').mixed, true);
  assert.equal(M.trait('nonsense'), null);
  assert.equal(M.has('cat', 'big'), undefined, 'a vague feature has no true/false answer');
  assert.equal(M.has('cat', 'wingsOrBig'), undefined);
  assert.equal(M.has('cat', 'nonsense'), undefined);
  assert.equal(M.has('nonsense', 'legs'), undefined);
});

/* ================= 4. the key ================= */
test('KEY: legs? yes -> wings? (feathers? bird | butterfly ; fur? cat | frog) ; no -> fins? fish | worm', () => {
  const K = JSON.parse(JSON.stringify(M.KEY));
  same(K, { q: 'legs',
    yes: { q: 'wings', yes: { q: 'feathers', yes: { org: 'bird' }, no: { org: 'butterfly' } }, no: { q: 'fur', yes: { org: 'cat' }, no: { org: 'frog' } } },
    no: { q: 'fins', yes: { org: 'fish' }, no: { org: 'worm' } } });
  assert.equal(M.isKey(M.KEY), true);
  assert.equal(M.questions(M.KEY), 5);
  assert.equal(M.depth(M.KEY), 3);
  assert.equal(M.leaves(M.KEY).length, 6);
  same(sorted(M.organismsIn(M.KEY)), sorted(SIX));
  assert.equal(M.questions(M.KEY), SIX.length - 1, 'a binary tree with n leaves has n - 1 questions');
  const r = checkTree(M.KEY, {}, 'KEY');
  assert.equal(r.questions, 5);
  SIX.forEach((id) => {
    const f = M.follow(id);
    assert.equal(f.organism, id);
    same(f.answers, ANSWERS[id], id + ' answers');
  });
  assert.equal(M.nodeAt(M.KEY, '').q, 'legs');
  assert.equal(M.nodeAt(M.KEY, 'y').q, 'wings');
  assert.equal(M.nodeAt(M.KEY, 'yy').q, 'feathers');
  assert.equal(M.nodeAt(M.KEY, 'yyy').org, 'bird');
  assert.equal(M.nodeAt(M.KEY, 'yyn').org, 'butterfly');
  assert.equal(M.nodeAt(M.KEY, 'yn').q, 'fur');
  assert.equal(M.nodeAt(M.KEY, 'yny').org, 'cat');
  assert.equal(M.nodeAt(M.KEY, 'ynn').org, 'frog');
  assert.equal(M.nodeAt(M.KEY, 'ny').org, 'fish');
  assert.equal(M.nodeAt(M.KEY, 'nn').org, 'worm');
  assert.equal(M.nodeAt(M.KEY, 'nnn'), null);
});

test('identify: follows the answers; stops at a leaf; ignores non-boolean answers', () => {
  assert.equal(M.identify([true, false, true]).organism, 'cat');
  assert.equal(M.identify([true, false, true]).done, true);
  assert.equal(M.identify([true, false, true]).used, 3);
  assert.equal(M.identify([false, true]).organism, 'fish');
  assert.equal(M.identify([false, true]).used, 2);
  assert.equal(M.identify([false, false]).organism, 'worm');
  assert.equal(M.identify([true, true, true]).organism, 'bird');
  assert.equal(M.identify([true, true, false]).organism, 'butterfly');
  assert.equal(M.identify([true, false, false]).organism, 'frog');
  const r0 = M.identify([]);
  assert.equal(r0.done, false); assert.equal(r0.question, 'legs'); assert.equal(r0.used, 0); assert.equal(r0.organism, null);
  const r1 = M.identify([true]);
  assert.equal(r1.done, false); assert.equal(r1.question, 'wings');
  const r2 = M.identify([true, true]);
  assert.equal(r2.question, 'feathers');
  assert.equal(M.identify([true, false]).question, 'fur');
  assert.equal(M.identify([false]).question, 'fins');
  assert.equal(M.identify([false, true, true, true]).organism, 'fish');
  assert.equal(M.identify([false, true, true, true]).used, 2);
  assert.equal(M.identify([true, 'x', true]).used, 1);
  assert.equal(M.identify(undefined).question, 'legs');
  SIX.forEach((id) => assert.equal(M.identify(ANSWERS[id]).organism, id, 'following the real answers of ' + id));
});

test('firstWrong: the wrong walk for the cat (yes, no, no) ends at the frog and points at "Fur?"', () => {
  assert.equal(M.identify([true, false, false]).organism, 'frog');
  assert.equal(M.firstWrong('cat', [true, false, false]), 2);
  assert.equal(M.nodeAt(M.KEY, 'yn').q, 'fur', 'question 2 on that path is the fur question');
  assert.equal(M.firstWrong('cat', [true, false, true]), -1);
  assert.equal(M.firstWrong('cat', [false]), 0, 'the cat has legs');
  assert.equal(M.firstWrong('worm', [true]), 0);
  assert.equal(M.firstWrong('frog', [true, true]), 1, 'a frog has no wings');
  assert.equal(M.firstWrong('bird', [true, true, false]), 2, 'a bird has feathers');
  assert.equal(M.firstWrong('butterfly', [true, true, true]), 2, 'a butterfly has no feathers');
  assert.equal(M.firstWrong('fish', [false, false]), 1);
  assert.equal(M.firstWrong('cat', []), -1);
  SIX.forEach((id) => assert.equal(M.firstWrong(id, ANSWERS[id]), -1, id));
});

test('splits and splitReason: one real feature, both parts non-empty (checked over all 63 groups)', () => {
  assert.equal(M.splitReason(M.ALL, 'big'), 'vague');
  assert.equal(M.splitReason(M.ALL, 'wingsOrBig'), 'mixed');
  assert.equal(M.splitReason(['cat', 'frog'], 'legs'), 'nosplit');
  assert.equal(M.splitReason(['cat', 'frog'], 'fourLegs'), 'nosplit');
  assert.equal(M.splitReason(['cat', 'frog'], 'fur'), null);
  assert.equal(M.splitReason(['fish', 'worm'], 'fins'), null);
  assert.equal(M.splitReason(['fish', 'worm'], 'wings'), 'nosplit');
  assert.equal(M.splitReason(['cat'], 'fur'), 'single');
  assert.equal(M.splitReason([], 'fur'), 'single');
  assert.equal(M.splitReason(M.ALL, 'nonsense'), 'vague');
  same(M.splits(M.ALL, 'legs'), { yes: ['cat', 'bird', 'frog', 'butterfly'], no: ['fish', 'worm'] });
  same(M.splits(M.ALL, 'wings'), { yes: ['bird', 'butterfly'], no: ['cat', 'fish', 'frog', 'worm'] });
  same(M.splits(['cat', 'bird', 'frog', 'butterfly'], 'fourLegs'), { yes: ['cat', 'frog'], no: ['bird', 'butterfly'] });
  assert.equal(M.splits(M.ALL, 'big'), null);
  assert.equal(M.splits(M.ALL, 'wingsOrBig'), null);
  let checked = 0;
  subsets(SIX).forEach((g) => {
    REAL.forEach((t) => {
      const yes = g.filter((o) => has(o, t)), no = g.filter((o) => !has(o, t));
      same(M.splits(g, t), { yes, no }, g + ' ' + t);
      const expect = g.length < 2 ? 'single' : (yes.length && no.length) ? null : 'nosplit';
      assert.equal(M.splitReason(g, t), expect, g + ' ' + t);
      assert.equal(M.isValidSplit(g, t), expect === null);
      checked++;
    });
    ['big', 'wingsOrBig'].forEach((t) => {
      assert.equal(M.splitReason(g, t), g.length < 2 ? 'single' : t === 'big' ? 'vague' : 'mixed', g + ' ' + t);
      assert.equal(M.isValidSplit(g, t), false);
    });
  });
  assert.equal(checked, 63 * 7);
});

test('isKey rejects broken keys', () => {
  const K = () => JSON.parse(JSON.stringify(M.KEY));
  assert.equal(M.isKey(K()), true);
  let k = K(); k.yes.yes.yes = { org: 'butterfly' }; k.yes.yes.no = { org: 'bird' };
  assert.equal(M.isKey(k), false, 'bird and butterfly swapped');
  k = K(); k.yes.yes.no = { org: 'bird' };
  assert.equal(M.isKey(k), false, 'bird twice, butterfly missing');
  k = K(); k.yes.yes = { org: 'bird' };
  assert.equal(M.isKey(k), true, 'a valid key for the five animals that remain (isKey does not demand all six)');
  assert.throws(() => checkTree(k, {}, 'five animals'), /exactly once/, 'but it is not a key for the six');
  k = K(); k.q = 'big';
  assert.equal(M.isKey(k), false, 'a vague root question');
  k = K(); k.q = 'wingsOrBig';
  assert.equal(M.isKey(k), false);
  k = K(); k.no = { q: 'wings', yes: { org: 'fish' }, no: { org: 'worm' } };
  assert.equal(M.isKey(k), false, 'wings do not split the fish from the worm');
  k = K(); k.yes.no = { group: ['cat', 'frog'] };
  assert.equal(M.isKey(k), false, 'an unfinished group');
  k = K(); delete k.no;
  assert.equal(M.isKey(k), false, 'a missing branch');
  k = K(); k.yes.no.yes = { org: 'dragon' };
  assert.equal(M.isKey(k), false, 'unknown animal');
  assert.equal(M.isKey({ org: 'cat' }), true, 'one animal is a (trivial) key');
  assert.equal(M.isKey(null), false);
  const alt = { q: 'legs', yes: { q: 'fourLegs', yes: { q: 'fur', yes: { org: 'cat' }, no: { org: 'frog' } }, no: { q: 'feathers', yes: { org: 'bird' }, no: { org: 'butterfly' } } }, no: { q: 'fins', yes: { org: 'fish' }, no: { org: 'worm' } } };
  assert.equal(M.isKey(alt), true);
  checkTree(alt, {}, 'alt key');
});

test('building: legs, wings, feathers, fur, fins (always the first open group) gives KEY; every complete key has 5 questions', () => {
  let t = M.startBuild(M.ALL);
  same(t, { group: M.ALL });
  assert.equal(M.openPath(t), '');
  assert.equal(M.isComplete(t), false);
  ['legs', 'wings', 'feathers', 'fur', 'fins'].forEach((trait) => {
    const p = M.openPath(t);
    assert.notEqual(p, null);
    const r = M.applySplit(t, p, trait);
    assert.equal(r.reason, null, trait);
    t = r.tree;
  });
  assert.equal(M.isComplete(t), true);
  assert.equal(M.openPath(t), null);
  same(t, M.KEY);
  const start = M.startBuild(M.ALL);
  ['big', 'wingsOrBig'].forEach((tr) => { const r = M.applySplit(start, '', tr); assert.equal(r.reason, tr === 'big' ? 'vague' : 'mixed'); same(r.tree, start); });
  const afterLegs = M.applySplit(start, '', 'legs').tree;
  assert.equal(M.applySplit(afterLegs, 'y', 'legs').reason, 'nosplit');
  assert.equal(M.applySplit(afterLegs, 'n', 'wings').reason, 'nosplit');
  assert.equal(M.applySplit(afterLegs, 'yy', 'legs').reason, 'single', 'no group at that path');
  assert.equal(M.applySplit(M.KEY, '', 'legs').reason, 'single', 'a finished key has nothing to split');
  const copy = JSON.stringify(afterLegs);
  M.applySplit(afterLegs, 'y', 'wings');
  assert.equal(JSON.stringify(afterLegs), copy);
  let keys = 0;
  (function grow(tree) {
    const p = M.openPath(tree);
    if (p === null) {
      keys++;
      assert.equal(M.isKey(tree), true);
      assert.equal(M.questions(tree), 5);
      checkTree(JSON.parse(JSON.stringify(tree)), {}, 'built key ' + keys);
      return;
    }
    const group = M.organismsIn(M.nodeAt(tree, p));
    const valid = REAL.filter((tr) => { const y = group.filter((o) => has(o, tr)); return y.length > 0 && y.length < group.length; });
    const invalid = REAL.filter((tr) => !valid.includes(tr));
    assert.ok(valid.length > 0, 'every group can be split: ' + group);
    invalid.forEach((tr) => assert.equal(M.applySplit(tree, p, tr).reason, 'nosplit'));
    valid.forEach((tr) => grow(M.applySplit(tree, p, tr).tree));
  })(start);
  assert.ok(keys > 20, 'many different complete keys: ' + keys);
});

/* ================= 5. figures ================= */
test('hook figure: the six animals, then the "big ones" / "small ones" boxes', () => {
  const s = hookPic, top = animals(s).filter((a) => a.y < 200);
  same(top.map((a) => a.id), SIX);
  SIX.forEach((id) => { const a = top.find((x) => x.id === id), l = label(s, SHORT[id][0]); assert.equal(l.en, SHORT[id][1]); near(l.x, a.x, id + ' label under its animal'); assert.ok(l.y - a.y > 30 && l.y - a.y < 60); });
  assert.equal(count(s, /stroke-dasharray="7 5"/g), 2, 'two dashed boxes');
  const big = label(s, 'con to'), small = label(s, 'con nhỏ');
  assert.equal(big.en, 'big ones'); assert.equal(small.en, 'small ones');
  const cat = animals(s).filter((a) => a.id === 'cat' && a.y > 200);
  assert.equal(cat.length, 1, 'a second cat stands between the boxes');
  assert.ok(cat[0].x > big.x && cat[0].x < small.x, 'the cat is between "big" and "small"');
  label(s, '?');
});

test('mess and sorted pictures: the same 10 living things, 2 fungi, 2 plants, 6 animals', () => {
  [picMess, picSorted].forEach((s, i) => {
    const a = animals(s), o = orgs(s);
    assert.equal(a.length + o.length, 10, 'picture ' + i + ' has 10 drawings');
    assert.equal(o.filter((x) => x.id === 'mushroom').length, 2, 'two fungi');
    assert.equal(o.filter((x) => x.id === 'plant').length, 2, 'two plants');
    assert.equal(a.length, 6);
    same(sorted(a.map((x) => x.id)), sorted(SIX), 'the six different animals');
    assert.equal(count(s, /class="animal /g), 6);
    assert.equal(count(s, /class="org /g), 4);
  });
  assert.equal(count(picMess, /#78716c/g) >= 1, true, 'a grey mushroom cap');
  assert.equal(count(picMess, /#ca8a04/g) >= 1, true, 'one plant has a flower');
  assert.ok(labels(picMess).some((l) => l.vi === '?'));
});

test('sorted picture: fungi box, plants box, animals box, each with its own members and label', () => {
  const s = picSorted;
  const boxes = [...s.matchAll(/<rect x="(\d+)" y="10" width="(\d+)" height="160" rx="14" fill="(#[0-9a-f]+)" stroke="(#[0-9a-f]+)"/g)].map((r) => ({ x1: +r[1], x2: +r[1] + +r[2] }));
  assert.equal(boxes.length, 3);
  const inBox = (b, x) => x > b.x1 && x < b.x2;
  const want = [{ ids: ['mushroom', 'mushroom'], vi: 'Nấm', en: 'Fungi' }, { ids: ['plant', 'plant'], vi: 'Thực vật', en: 'Plants' }, { ids: SIX, vi: 'Động vật', en: 'Animals' }];
  boxes.forEach((b, i) => {
    const mem = [].concat(animals(s), orgs(s)).filter((x) => inBox(b, x.x));
    same(sorted(mem.map((x) => x.id)), sorted(want[i].ids), 'box ' + i + ' members');
    const l = label(s, want[i].vi);
    assert.equal(l.en, want[i].en);
    assert.ok(inBox(b, l.x), 'label ' + want[i].vi + ' is under its own box');
    mem.forEach((x) => assert.ok(x.y > 10 && x.y < 170, 'inside box height'));
  });
  assert.ok(boxes[0].x2 <= boxes[1].x1 && boxes[1].x2 <= boxes[2].x1, 'boxes do not overlap');
  const alt = chains[0].items[1].alt;
  assert.match(alt.en, /Fungi 2, Plants 2, Animals 6/);
  assert.match(alt.vi, /Nấm có 2, Thực vật có 2, Động vật có 6/);
});

test('ranks picture: 7 nested boxes largest first, labelled with the lion\'s own ranks, lion face innermost', () => {
  const s = picRanks;
  const boxes = [...s.matchAll(/<g class="rank" data-rank="(\w+)"><rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)]
    .map((r) => ({ id: r[1], x: +r[2], y: +r[3], w: +r[4], h: +r[5] }));
  assert.equal(count(s, /class="rank"/g), 7);
  same(boxes.map((b) => b.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  for (let i = 1; i < 7; i++) {
    const o = boxes[i - 1], n = boxes[i];
    assert.ok(n.x > o.x && n.y > o.y && n.x + n.w < o.x + o.w && n.y + n.h < o.y + o.h, M.RANKS[i].id + ' sits strictly inside ' + M.RANKS[i - 1].id);
  }
  const vi = ['Giới Động vật', 'Ngành Dây sống', 'Lớp Động vật có vú', 'Bộ Ăn thịt', 'Họ Mèo', 'Giống Báo (Panthera)', 'Loài Sư tử'];
  const en = ['Kingdom Animalia', 'Phylum Chordata', 'Class Mammalia', 'Order Carnivora', 'Family Felidae', 'Genus Panthera', 'Species Panthera leo'];
  const ls = labels(s);
  assert.equal(ls.length, 7);
  ls.forEach((l, i) => {
    assert.equal(l.vi, vi[i]); assert.equal(l.en, en[i]);
    const b = boxes[i];
    assert.ok(l.x > b.x && l.x < b.x + b.w && l.y > b.y && l.y < b.y + 42, 'label ' + i + ' sits at the top of its own box');
    assert.equal(l.anchor, 'start');
  });
  const f = faces(s);
  assert.equal(f.length, 1); assert.equal(f[0].id, 'lion');
  const inner = boxes[6];
  assert.ok(f[0].x > inner.x && f[0].x < inner.x + inner.w && f[0].y > inner.y && f[0].y < inner.y + inner.h, 'the lion is inside the species box');
  const fills = [...s.matchAll(/<g class="rank"[^>]*><rect[^>]* fill="(#[0-9a-f]+)"/g)].map((r) => r[1]);
  assert.equal(new Set(fills).size, 7);
});

test('wolf / jackal / fox picture: faces, binomial names of the model in italics, the genus and family brackets, the jackal\'s ears', () => {
  const s = picCanids, f = faces(s), ids = ['wolf', 'jackal', 'fox'], names = [['sói xám', 'grey wolf'], ['chó rừng', 'golden jackal'], ['cáo đỏ', 'red fox']];
  same(f.map((x) => x.id), ids);
  const latin = labels(s).filter((l) => l.en === null);
  assert.equal(latin.length, 6);
  f.forEach((face, i) => {
    const l = label(s, names[i][0]); assert.equal(l.en, names[i][1]); near(l.x, face.x, 'label under face ' + i);
    same([M.TAXA[ids[i]].vi, M.TAXA[ids[i]].en], names[i]);
    const mine = latin.filter((x) => Math.abs(x.x - face.x) < 0.2).sort((a, b) => a.y - b.y);
    assert.equal(mine.map((x) => x.vi).join(' '), M.TAXA[ids[i]].path[6]); assert.ok(M.isSciName(mine.map((x) => x.vi).join(' ')));
    mine.forEach((x) => assert.match(s, new RegExp('<g font-style="italic"><g class="bi-svg"><text x="' + x.x + '"[^>]*y="' + x.y + '"')));
  });
  const b = brackets(s).sort((p, q) => p.y - q.y);
  assert.equal(b.length, 2);
  const [genus, family] = b;
  assert.ok(genus.x1 < f[0].x && f[0].x < genus.x2 && genus.x1 < f[1].x && f[1].x < genus.x2, 'the genus bracket covers wolf and jackal');
  assert.ok(f[2].x > genus.x2, 'but not the red fox');
  f.forEach((x) => assert.ok(family.x1 < x.x && x.x < family.x2, 'the family bracket covers ' + x.id));
  const gl = label(s, 'cùng giống Canis'), fl = label(s, 'cùng họ Chó (Canidae)');
  assert.equal(gl.en, 'same genus Canis'); assert.equal(fl.en, 'same family Canidae');
  assert.ok(gl.y > genus.y && gl.y < family.y && gl.x > genus.x1 && gl.x < genus.x2); assert.ok(fl.y > family.y);
  // upright ears: both ear triangles end above the head, no face of a house dog is left
  const ears = D.face('jackal', 0, 0, 1).match(/<path d="M136,86 L(\d+),(\d+) L182,58 Z M264,86 L(\d+),(\d+) L218,58 Z"/).slice(1).map(Number);
  assert.ok(ears[1] < 40 && ears[3] < 40, 'the tips stand above the top of the head (y 54)');
  assert.doesNotMatch(s, /face-dog/); const alt = chains[1].items[1].alt; assert.match(alt.vi, /chó rừng lông vàng tai dựng nhọn/); assert.match(alt.en, /golden jackal with pointed, upright ears/);
});

test('scientific-name picture: genus first with a capital, species in lower case, labels under the right part, no drawing over the letters', () => {
  const s = picSci;
  const g = [...s.matchAll(/<text x="(-?[\d.]+)" text-anchor="(\w+)"[^>]*font-size="34">(\w+)<\/text>/g)].map((r) => ({ x: +r[1], anchor: r[2], t: r[3] }));
  same(g.map((x) => x.t), ['Panthera', 'leo']);
  assert.match(g[0].t, /^[A-Z]/); assert.match(g[1].t, /^[a-z]+$/);
  assert.equal(M.isSciName(g[0].t + ' ' + g[1].t), true);
  assert.equal(g[0].t + ' ' + g[1].t, M.TAXA.lion.path[6]);
  assert.ok(g[0].x < g[1].x, 'the genus is written first');
  assert.ok(s.indexOf('<g font-style="italic">') < s.indexOf('>Panthera<'), 'in italics');
  const lines = [...s.matchAll(/<path d="M(\d+),154 L(\d+),154"/g)].map((m) => [+m[1], +m[2]]);
  assert.equal(lines.length, 2); g.forEach((x, i) => near((lines[i][0] + lines[i][1]) / 2, x.x, 'the line is under ' + x.t));
  [['chi (giống)', 'genus'], ['P viết hoa', 'capital P']].forEach((l) => { assert.equal(label(s, l[0]).en, l[1]); near(label(s, l[0]).x, g[0].x); });
  [['loài', 'species'], ['viết thường', 'lower case']].forEach((l) => { assert.equal(label(s, l[0]).en, l[1]); near(label(s, l[0]).x, g[1].x); });
  const f = faces(s); assert.equal(f.length, 1); assert.equal(f[0].id, 'lion'); assert.ok(f[0].y + 33 * f[0].s < 100, 'the face stays above the name');
  assert.equal(label(s, 'sư tử').en, 'lion');
});

test('kingdom pictures: bacterium has no nucleus, the eukaryotes have one; labels under their drawings', () => {
  const nucleus = '#a78bfa';
  const one = (s, id) => { const a = s.split('<g class="org org-' + id + '"')[1]; assert.ok(a, id); return a.split('</g>')[0]; };
  assert.equal(one(picProk, 'bacterium').includes(nucleus), false, 'a bacterium has no nucleus');
  assert.equal(one(picProk, 'cell').includes(nucleus), true, 'the cell on the right has a nucleus');
  assert.equal(one(picProtist, 'paramecium').includes(nucleus), true);
  assert.equal(one(picProtist, 'amoeba').includes(nucleus), true);
  const o = orgs(picProk), divider = 200;
  same(o.map((x) => x.id), ['bacterium', 'cell']);
  assert.ok(o[0].x < divider && o[1].x > divider);
  const mon = label(picProk, 'Khởi sinh'); assert.equal(mon.en, 'Monera'); near(mon.x, o[0].x, 'Monera', 8);
  const sub = label(picProk, 'nhân sơ'); assert.equal(sub.en, 'prokaryotic'); near(sub.x, mon.x);
  const rest = label(picProk, 'bốn giới kia'); assert.equal(rest.en, 'the other four'); assert.ok(rest.x > divider);
  const eu = label(picProk, 'nhân thực'); assert.equal(eu.en, 'eukaryotic'); near(eu.x, rest.x);
  const nu = label(picProk, 'nhân'); assert.equal(nu.en, 'nucleus');
  const pm = picProk.match(/<path d="M(\d+),(\d+) L(\d+),(\d+)" stroke="#6d28d9"/);
  assert.ok(pm, 'pointer line');
  const cell = o[1], nx = cell.x + 3 * cell.s, ny = cell.y - 2 * cell.s, nr = 8 * cell.s;
  assert.ok(Math.hypot(+pm[1] - nx, +pm[2] - ny) < nr, 'the pointer starts on the nucleus');
  assert.ok(Math.hypot(+pm[3] - nu.x, +pm[4] - nu.y) < 60, 'and ends near its label');
  const p = orgs(picProtist);
  same(p.map((x) => x.id), ['paramecium', 'amoeba']);
  const l1 = label(picProtist, 'trùng giày'), l2 = label(picProtist, 'trùng biến hình');
  assert.equal(l1.en, 'paramecium'); assert.equal(l2.en, 'amoeba');
  near(l1.x, p[0].x, '', 6); near(l2.x, p[1].x, '', 6);
  const cap = label(picProtist, 'phần lớn đơn bào'); assert.equal(cap.en, 'mostly one cell');
  const t = [orgs(picThree).find((x) => x.id === 'mushroom'), orgs(picThree).find((x) => x.id === 'plant'), animals(picThree)[0]];
  assert.equal(animals(picThree).length, 1); assert.equal(animals(picThree)[0].id, 'cat');
  assert.equal(orgs(picThree).length, 2);
  [['Nấm', 'Fungi'], ['Thực vật', 'Plants'], ['Động vật', 'Animals']].forEach((n, i) => { const l = label(picThree, n[0]); assert.equal(l.en, n[1]); near(l.x, t[i].x, n[0] + ' under its drawing'); });
  const cellsUnder = (x) => labels(picThree).filter((l) => Math.abs(l.x - x) < 0.2 && /bào|lớn/.test(l.vi));
  same(cellsUnder(t[0].x).map((l) => l.vi), ['đơn bào', 'hay đa bào']);
  same(cellsUnder(t[0].x).map((l) => l.en), ['one cell', 'or many']);
  same(cellsUnder(t[1].x).map((l) => l.vi), ['phần lớn', 'đa bào']); same(cellsUnder(t[1].x).map((l) => l.en), ['mostly', 'many cells']);
  same(cellsUnder(t[2].x).map((l) => l.vi), ['đa bào']); same(cellsUnder(t[2].x).map((l) => l.en), ['many cells']);
});

test('five kingdoms picture: one drawing and one label per kingdom, in SGK order', () => {
  const s = picFive;
  const drawn = [].concat(orgs(s), animals(s)).sort((a, b) => a.at - b.at);
  same(drawn.map((d) => d.cls.split(/ (animal|org)-/).pop() || d.id), ['bacterium', 'paramecium', 'mushroom', 'plant', 'cat']);
  const ls = labels(s);
  same(ls.map((l) => l.vi), ['Khởi sinh', 'Nguyên sinh', 'Nấm', 'Thực vật', 'Động vật']);
  same(ls.map((l) => l.en), ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia']);
  same(ls.map((l) => l.vi), M.KINGDOMS.map((k) => k.vi));
  ls.forEach((l, i) => { near(l.x, drawn[i].x, l.vi + ' label under its drawing'); assert.ok(l.y > drawn[i].y, 'label below the drawing'); });
  assert.ok(orgs(s).find((o) => o.id === 'plant') && s.includes('#fde047'), 'the plant has a flower');
});

test('map picture: 7 ranks (shrinking bars), 5 kingdoms, a one-question key, and the scientific name', () => {
  const s = mapPic;
  const bars = [...s.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="11" rx="5" fill="(#[0-9a-f]+)"/g)].map((r) => ({ x: +r[1], y: +r[2], w: +r[3] }));
  assert.equal(bars.length, M.RANKS.length);
  for (let i = 1; i < bars.length; i++) { assert.ok(bars[i].w < bars[i - 1].w, 'bars shrink from kingdom to species'); assert.ok(bars[i].y > bars[i - 1].y); near(bars[i].x + bars[i].w / 2, bars[0].x + bars[0].w / 2, 'bars are centred'); }
  const seven = label(s, '7 đơn vị'); assert.equal(seven.en, '7 ranks');
  const t1 = label(s, 'lớn đến nhỏ'); assert.equal(t1.en, 'large to small');
  const five = label(s, '5 giới'); assert.equal(five.en, '5 kingdoms');
  const small = [].concat(orgs(s), animals(s)).filter((x) => x.s < 0.65 && x.y < 200 && x.x > 206).sort((a, b) => a.at - b.at);
  same(small.map((x) => x.cls.split(/ (animal|org)-/).pop()), ['bacterium', 'paramecium', 'mushroom', 'plant', 'cat']);
  assert.equal(label(s, 'có giới Nấm').en, 'Fungi included');
  const wl = label(s, 'Có cánh?'); assert.equal(wl.en, 'Wings?');
  const by = badges(s).filter((b) => b.y > 330 && b.y < 440);
  const yes = by.find((b) => b.kind === 'yes'), no = by.find((b) => b.kind === 'no');
  assert.ok(yes && no);
  const bird = animals(s).find((a) => a.id === 'bird'), fish = animals(s).find((a) => a.id === 'fish');
  near(yes.x, bird.x); near(no.x, fish.x);
  assert.equal(M.has('bird', 'wings'), true); assert.equal(M.has('fish', 'wings'), false);
  assert.ok(yes.x < no.x, 'yes is on the left');
  const sci = label(s, 'Panthera leo'); assert.equal(sci.en, null);
  assert.ok(s.indexOf('<g font-style="italic">') < s.indexOf('>Panthera leo<'), 'scientific name in italics');
  const lion = faces(s); assert.equal(lion.length, 1); assert.equal(lion[0].id, 'lion'); assert.ok(lion[0].x < 100 && Math.abs(lion[0].y - sci.y) < 50, 'the lion stands beside its name');
  assert.equal(label(s, 'Tên khoa học').en, 'Scientific name');
  assert.equal(label(s, 'mỗi lần tách hai').en, 'split in two');
  assert.equal(M.RANKS.length, 7); assert.equal(M.KINGDOMS.length, 5);
});

/* ================= 6. the key figures ================= */
test('there are key figures in the why step, the summary, the what-if question and the apply step', () => {
  const where = keyFigures.map((f) => f.where);
  assert.ok(where.some((w) => /why\.blocks\.7/.test(w)), 'why chain');
  assert.ok(where.some((w) => /summary\.keyPoints/.test(w)), 'summary key point');
  assert.ok(where.some((w) => /practice\.questions\.4\.figure/.test(w)), 'what-if question');
  assert.ok(where.some((w) => /apply\.figure/.test(w)), 'apply figure');
  assert.equal(keyFigures.length, 6, 'step 1, step 2, and the full key four times');
  assert.equal(new Set(keyFigures.map((f) => f.fig.svg)).size, 3);
});

test('step 1 figure: one question "Legs?" splits the six into two groups', () => {
  const { tree, nodes } = parseKey(picStep1);
  assert.equal(count(picStep1, /class="kq"/g), 1);
  assert.equal(count(picStep1, /class="kgroup"/g), 2);
  assert.equal(count(picStep1, /class="kleaf"/g), 0);
  assert.equal(tree.q, 'legs');
  same(sorted(tree.yes.group), sorted(['cat', 'bird', 'frog', 'butterfly']));
  same(sorted(tree.no.group), sorted(['fish', 'worm']));
  checkTree(tree, { groups: true }, 'step 1');
  assert.equal(nodes[''].vi, 'Có chân?'); assert.equal(nodes[''].en, 'Legs?');
  assert.equal(count(picStep1, /<g class="badge-yes">/g), 2, 'one on the branch, one in the legend');
  assert.equal(count(picStep1, /<g class="badge-no">/g), 2);
});

test('step 2 figure: three questions, groups [bird, butterfly], [cat, frog] and leaves fish and worm', () => {
  const { tree, nodes } = parseKey(picStep2);
  assert.equal(count(picStep2, /class="kq"/g), 3);
  assert.equal(count(picStep2, /class="kgroup"/g), 2);
  assert.equal(count(picStep2, /class="kleaf"/g), 2);
  assert.equal(tree.q, 'legs'); assert.equal(tree.yes.q, 'wings'); assert.equal(tree.no.q, 'fins');
  same(sorted(tree.yes.yes.group), ['bird', 'butterfly']);
  same(sorted(tree.yes.no.group), ['cat', 'frog']);
  assert.equal(tree.no.yes.org, 'fish'); assert.equal(tree.no.no.org, 'worm');
  checkTree(tree, { groups: true }, 'step 2');
  assert.equal(nodes['y'].vi, 'Có cánh?'); assert.equal(nodes['n'].vi, 'Có vây?');
});

test('full key figure: 5 questions, 6 leaves, 5 yes and 5 no branch marks (plus the legend), no groups', () => {
  const s = picKey, { tree } = parseKey(s);
  assert.equal(count(s, /class="kq"/g), 5);
  assert.equal(count(s, /class="kleaf"/g), 6);
  assert.equal(count(s, /class="kgroup"/g), 0);
  assert.equal(count(s, /<g class="badge-yes">/g), 5 + 1, '5 branch marks + 1 legend mark');
  assert.equal(count(s, /<g class="badge-no">/g), 5 + 1);
  assert.equal(badges(s).filter((b) => b.y > 30).filter((b) => b.kind === 'yes').length, 5);
  assert.equal(badges(s).filter((b) => b.y > 30).filter((b) => b.kind === 'no').length, 5);
  checkTree(tree, {}, 'full key figure');
});

test('every key figure is a binary tree: right questions and names, branches one step to the right of and below their question, "yes" first, EN names inside their boxes', () => {
  keyFigures.forEach(({ where, fig }) => {
    const s = fig.svg, { tree, nodes } = parseKey(s);
    const full = !/class="kgroup"/.test(s);
    checkTree(JSON.parse(JSON.stringify(tree)), { groups: !full }, where);
    const vb = viewBox(s), topOf = (n) => (n.kind === 'q' ? n.y - 22 : n.top);
    Object.keys(nodes).forEach((p) => {
      const n = nodes[p], up = p ? nodes[p.slice(0, -1)] : null;
      if (up) { assert.ok(n.left > up.left, where + ' branch to the right of its question'); assert.ok(topOf(n) > topOf(up), where + ' and below it'); }
      if (n.kind === 'q') {
        assert.equal(n.vi, QTEXT[n.q][0], where + ' question label vi'); assert.equal(n.en, QTEXT[n.q][1], where + ' question label en');
        assert.ok(n.left >= 0 && n.left + n.w <= vb.w, where + ' pill inside');
        const y = nodes[p + 'y'], no = nodes[p + 'n'];
        assert.ok(topOf(y) < topOf(no) || (topOf(y) === topOf(no) && y.left + y.boxW < no.left), where + ' yes comes before no at "' + p + '"');
        assert.ok(y.left === no.left || topOf(y) === topOf(no), where + ' the two branches line up');
      } else if (n.kind === 'org') {
        const names = n.texts.filter((t) => t.cls === 'vi' || !t.cls).map((t) => t.t), en = n.texts.filter((t) => t.cls === 'en').map((t) => t.t);
        same(names, [SHORT[n.org][0]], where + ' leaf name'); same(en, [SHORT[n.org][1]], where + ' leaf name en');
        const start = +s.match(new RegExp('data-org="' + n.org + '"[\\s\\S]*?<text class="en" x="([\\d.]+)"'))[1];
        n.texts.filter((t) => t.cls === 'en').forEach((t) => { assert.ok(t.size >= 18, where + ' "' + t.t + '" >= 18px'); assert.ok(start + t.t.length * t.size * 0.62 + 7 <= n.left + n.boxW, where + ' "' + t.t + '" ends inside its box'); });
      } else {
        n.ids.forEach((id, i) => { assert.equal(n.vi[i], SHORT[id][0], where + ' group name'); assert.equal(n.en[i], SHORT[id][1]); });
      }
    });
    const tops = Object.values(nodes).map((n) => [topOf(n), n.left, n.left + (n.w || n.boxW)]);
    tops.forEach((a, i) => tops.slice(i + 1).forEach((b) => assert.ok(Math.abs(a[0] - b[0]) >= 50 || a[2] + 7 <= b[1] || b[2] + 7 <= a[1], where + ' boxes keep apart')));
    const marks = badges(s).filter((b) => b.y > 30), children = Object.keys(nodes).filter((p) => p.length > 0);
    assert.equal(marks.length, children.length, where + ': one mark per branch');
    children.forEach((p) => {
      const kind = p.endsWith('y') ? 'yes' : 'no', n = nodes[p];
      assert.ok(marks.some((m) => m.kind === kind && n.left - m.x > 9 && n.left - m.x < 22 && m.y > topOf(n) && m.y < topOf(n) + 40), where + ': ' + kind + ' mark in front of ' + p);
    });
  });
});

test('the picture of the full key uses all six animals with the right drawings (legs, wings, fins, fur)', () => {
  const s = picKey;
  const a = animals(s);
  same(sorted(a.map((x) => x.id)), sorted(SIX));
  const draw = (id) => D.animal(id, 0, 0, 1);
  assert.equal(count(draw('cat'), /<rect x="-?\d+" y="4" width="6" height="19"/g), 4, 'a cat has four legs');
  assert.ok(draw('cat').includes('#c2410c'), 'the cat has fur strokes');
  ['bird', 'fish', 'frog', 'butterfly', 'worm'].forEach((id) => assert.ok(!draw(id).includes('#c2410c') || id === 'fish', id + ' has no fur strokes (fish scales are the same orange)'));
  const legsGroup = draw('butterfly').match(/<g stroke="#1e293b" stroke-width="1.7" stroke-linecap="round">(.*?)<\/g>/)[1];
  assert.equal(count(legsGroup, /M/g), 6, 'a butterfly has six legs');
  assert.equal(count(draw('butterfly'), /<ellipse[^>]*transform="rotate/g) + count(draw('butterfly'), /<ellipse cx="-?10" cy="10"/g), 4, 'four wings');
  const birdLegs = draw('bird').match(/<path d="(M-3,10[^"]*)" stroke="#b45309"/)[1];
  assert.equal(count(birdLegs, /M/g), 4, 'two legs, each with a foot line');
  assert.equal(count(birdLegs, /L-?\d+,22 M|L-?\d+,22$/g) >= 2, true);
  assert.ok(draw('bird').includes('#f59e0b'), 'a beak');
  assert.ok(count(draw('fish'), /<path d="M[^"]*" fill="#(?:ea580c|f97316|fdba74)"/g) >= 4, 'the fish has four fins');
  assert.equal(count(draw('fish'), /<rect/g), 0, 'a fish has no leg rectangles');
  const worm = draw('worm');
  assert.equal(count(worm, /<(rect|ellipse|circle)/g), 0, 'an earthworm is only a tube');
  assert.equal(count(worm, /<path/g), 4);
  assert.ok(!draw('frog').includes('#c2410c'));
  assert.ok(count(draw('frog'), /stroke-linecap="round"/g) >= 2, 'the frog has legs');
  a.forEach((x) => assert.ok(s.includes(D.animal(x.id, x.x, x.y, x.s)), x.id + ' drawn by the model'));
});

test('walk figure for each key figure is wired to the same tree as the model KEY', () => {
  const { tree } = parseKey(D.keySvg(M.KEY, { legend: true }));
  assert.equal(JSON.stringify(tree), JSON.stringify(parseKey(picKey).tree));
  const walked = D.keySvg(M.KEY, { path: 'yn', current: 'yn', legend: true });
  assert.equal(count(walked, /stroke="#2563eb" stroke-width="5"/g) > 0, true, 'walked branches are blue');
  assert.equal(parseKey(walked).nodes['yn'].fill, '#fde68a', 'the question being asked is highlighted');
  assert.equal(parseKey(walked).nodes['y'].fill, '#e0e7ff');
  const ok = parseKey(D.keySvg(M.KEY, { path: 'yny', reached: 'yny', wrong: false })).nodes['yny'];
  assert.equal(ok.stroke, '#2563eb'); assert.equal(ok.strokeW, 4); assert.equal(ok.org, 'cat');
  const bad = parseKey(D.keySvg(M.KEY, { path: 'ynn', reached: 'ynn', wrong: true })).nodes['ynn'];
  assert.equal(bad.stroke, '#dc2626'); assert.equal(bad.strokeW, 4); assert.equal(bad.org, 'frog');
  const none = parseKey(D.keySvg(M.KEY, {})).nodes['yny'];
  assert.equal(none.stroke, '#cbd5e1'); assert.equal(none.strokeW, 2);
  assert.equal(count(D.keySvg(M.KEY, {}), /<g class="badge-yes">/g), 5, 'no legend unless asked');
  const part = parseKey(D.keySvg(M.applySplit(M.startBuild(M.ALL), '', 'legs').tree, { focus: 'y' }));
  assert.equal(part.nodes['y'].strokeW, 4); assert.equal(part.nodes['n'].strokeW, 2);
  assert.equal(count(D.keySvg(M.startBuild(M.ALL), {}), /class="kgroup"/g), 1);
  assert.equal(count(D.keySvg({ org: 'cat' }, {}), /class="kleaf"/g), 1);
});

/* ================= 7. ranks in the right order everywhere they are listed ================= */
const RANK_VI = [['kingdom', /giới/], ['phylum', /ngành/], ['class', /lớp/], ['order', /bộ/], ['family', /họ/], ['genus', /chi|giống(?! nhau)/], ['species', /loài/]];
const RANK_EN = [['kingdom', /kingdom/], ['phylum', /phylum/], ['class', /class/], ['order', /order/], ['family', /family/], ['genus', /genus/], ['species', /species/]];
function rankTokens(str, table) {
  const found = [];
  table.forEach(([id, re], i) => {
    const m = new RegExp('(?<![\\p{L}])(?:' + re.source + ')(?![\\p{L}])', 'iu').exec(str);
    if (m) found.push({ id, i, at: m.index });
  });
  return found;
}
function inOrder(str, table) {
  const pos = table.map(([id, re]) => ({ id, at: [...str.matchAll(new RegExp('(?<![\\p{L}])(?:' + re.source + ')(?![\\p{L}])', 'giu'))].map((m) => m.index) })).filter((x) => x.at.length);
  let last = -1;
  for (const p of pos) { const next = p.at.find((a) => a > last); if (next === undefined) return false; last = next; }
  return true;
}
function collectStrings(root, skipSvg) {
  const out = [];
  (function walk(o, where) {
    if (!o || typeof o !== 'object') return;
    if (typeof o.vi === 'string' && typeof o.en === 'string') { out.push({ where, vi: o.vi, en: o.en }); return; }
    Object.keys(o).forEach((k) => { if (!(skipSvg && k === 'svg')) walk(o[k], where + '.' + k); });
  })(root, '');
  return out;
}
test('ranks listed in text always appear largest first (any string that names 5 or more ranks)', () => {
  const strs = collectStrings(lesson, true);
  let lists = 0;
  strs.forEach((s) => {
    [['vi', RANK_VI], ['en', RANK_EN]].forEach(([lang, table]) => {
      const f = rankTokens(s[lang], table);
      if (f.length >= 5) {
        lists++;
        assert.ok(inOrder(s[lang], table), s.where + ' (' + lang + '): ranks not listed from kingdom to species: ' + s[lang]);
      }
    });
  });
  assert.ok(lists >= 8, 'found ' + lists + ' lists of ranks in the text');
  assert.match(lesson.terms[1].note.vi, /giới, ngành, lớp, bộ, họ, chi \(giống\), loài/);
  assert.match(lesson.terms[1].note.en, /kingdom, phylum, class, order, family, genus, species/);
});

test('ranks in the pictures: the labels read kingdom ... species from the outside in', () => {
  const vi = [].concat(labels(picRanks).map((l) => l.vi)).join(' | '), en = labels(picRanks).map((l) => l.en).join(' | ');
  same(rankTokens(vi, RANK_VI).map((x) => x.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  same(rankTokens(en, RANK_EN).map((x) => x.id), ['kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species']);
  ['vi', 'en'].forEach((lang, k) => {
    const f = rankTokens(k ? en : vi, k ? RANK_EN : RANK_VI);
    same(f.map((x) => x.at), f.map((x) => x.at).slice().sort((a, b) => a - b));
  });
  const ranks = M.RANKS.map((r) => r.id);
  same(ranks, RANK_EN.map((r) => r[0]));
  assert.match(steps.summary.keyPoints[1].text.vi, /Giới, ngành, lớp, bộ, họ, chi \(giống\), loài: từ lớn đến nhỏ/);
  assert.match(steps.summary.keyPoints[1].text.en, /Kingdom, phylum, class, order, family, genus, species: largest to smallest/);
  const card = steps.review.cards.find((c) => c.id === 'ranks');
  assert.match(card.back.vi, /^Giới, ngành, lớp, bộ, họ, chi \(giống\), loài\.$/);
  assert.match(card.back.en, /^Kingdom, phylum, class, order, family, genus, species\.$/);
  assert.match(card.front.vi, /từ lớn đến nhỏ/); assert.match(card.front.en, /largest to smallest/);
});

/* ================= 8. questions ================= */
const expectedMcq = {
  'c-rank': 'The same order',
  'c-split': 'Has scales or has no scales?',
  'p-bacteria': 'Kingdom Monera',
  'p-error': 'Swapped case: write “Oryza sativa”',
  'p-whatif': 'Butterfly box; needs a new split',
  'p-split': 'Has a tail or has no tail?',
  'p-related': 'The tiger (same genus Panthera)',
  'a-names': 'Use one shared scientific name',
  'a-walk': 'The question “Wings?”',
  'a-mushroom': 'From the log they are growing on'
};
test('single-choice questions: exactly one correct option, three options, no distractor equals the correct answer', () => {
  const all = checks.concat(practice, apply).filter((q) => q.type === 'mcq');
  same(all.map((q) => q.id).sort(), Object.keys(expectedMcq).sort());
  all.forEach((q) => {
    assert.equal(q.options.length, 3, q.id + ' has 3 options');
    const right = q.options.filter((o) => o.correct === true);
    assert.equal(right.length, 1, q.id + ' exactly one correct');
    assert.equal(right[0].text.en, expectedMcq[q.id], q.id + ' the right option');
    q.options.filter((o) => !o.correct).forEach((o) => {
      assert.notEqual(o.text.vi, right[0].text.vi, q.id + ' distractor equals the answer (vi)');
      assert.notEqual(o.text.en, right[0].text.en, q.id + ' distractor equals the answer (en)');
      assert.ok(o.feedback.vi.trim() && o.feedback.en.trim(), q.id + ' a wrong option explains why');
    });
    assert.equal(new Set(q.options.map((o) => o.text.en)).size, 3, q.id + ' options differ');
    assert.equal(new Set(q.options.map((o) => o.text.vi)).size, 3);
    assert.ok(right[0].feedback.en.trim(), q.id + ' the right option has feedback');
  });
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 1);
  assert.match(steps.hook.options[1].text.en, /depends on what you compare with/);
  assert.equal(new Set(steps.hook.options.map((o) => o.text.en)).size, 3);
});

test('the answers agree with the biology and the model', () => {
  assert.equal(M.larger('order', 'family'), 'order');
  const valid = (g) => REAL.filter((t) => { const y = g.filter((o) => has(o, t)); return y.length && y.length < g.length; });
  same(valid(['fish', 'worm']), ['fins'], 'only fins split a carp from an earthworm');
  assert.ok(valid(['fish', 'worm']).includes('fins'));
  assert.ok(!valid(['fish', 'worm']).includes('wings'), 'neither has wings');
  assert.equal(M.splitReason(['fish', 'worm'], 'fins'), null);
  assert.equal(M.splitReason(['fish', 'worm'], 'wings'), 'nosplit');
  assert.equal(M.splitReason(['fish', 'worm'], 'big'), 'vague');
  assert.equal(M.splitReason(['cat', 'frog'], 'fur'), null);
  assert.equal(M.splitReason(['cat', 'frog'], 'fourLegs'), 'nosplit');
  assert.equal(has('cat', 'fourLegs') && has('frog', 'fourLegs'), true, 'both have 4 legs');
  assert.equal(M.KINGDOMS.find((k) => !k.nucleus).en, 'Monera');
  // c-split and p-split ask about features the game does not have (scales, tail); the wrong options really do not split
  const SCALES = ['fish'], TAIL = ['cat', 'bird', 'fish'];
  assert.ok(SCALES.includes('fish') !== SCALES.includes('worm')); assert.ok(TAIL.includes('cat') !== TAIL.includes('frog'));
  assert.ok(!M.TRAITS.some((t) => /vảy|đuôi|scale|tail/i.test(JSON.stringify(t))));
  assert.equal(has('fish', 'legs'), has('worm', 'legs'));
  assert.match(byId(checks, 'c-split').options[2].text.en, /legs/i); assert.match(byId(practice, 'p-split').options[1].text.en, /4 legs/);
  assert.equal(M.sciName('oryza', 'Sativa'), 'Oryza sativa');
  const err = byId(practice, 'p-error');
  assert.match(err.prompt.vi, /“oryza Sativa”/); assert.match(err.prompt.en, /“oryza Sativa”/);
  assert.equal(M.isSciName('oryza Sativa'), false);
  assert.match(err.options.find((o) => o.correct).text.en, /“Oryza sativa”/);
  assert.equal(M.isSciName('Oryza sativa'), true);
  const dragonfly = { legs: true, wings: true, feathers: false, fur: false };
  let n = M.KEY;
  while (n.q) n = dragonfly[n.q] ? n.yes : n.no;
  assert.equal(n.org, 'butterfly');
  const wi = byId(practice, 'p-whatif');
  assert.match(wi.prompt.en, /6 legs, 4 wings, no feathers/);
  assert.equal(wi.figure.svg, picKey);
  assert.ok(M.rankIndex(M.sharedRank('lion', 'tiger')) > M.rankIndex(M.sharedRank('lion', 'cat')));
  assert.equal(M.TAXA.lion.path[5], M.TAXA.tiger.path[5]);
  assert.notEqual(M.TAXA.lion.path[5], M.TAXA.cat.path[5]);
  assert.match(byId(practice, 'p-related').prompt.en, /Panthera leo.*Panthera tigris.*Felis catus/);
  const dog = { legs: true, wings: false, fur: true };
  n = M.KEY; while (n.q) n = dog[n.q] ? n.yes : n.no;
  assert.equal(n.org, 'cat');
  const frogFeatures = { legs: true, wings: false, fur: false };
  n = M.KEY; while (n.q) n = frogFeatures[n.q] ? n.yes : n.no;
  assert.equal(n.org, 'frog');
  assert.equal(M.KINGDOMS[2].en, 'Fungi');
  assert.match(byId(apply, 'a-mushroom').explain.en, /Never pick or eat unknown wild mushrooms/); assert.match(byId(apply, 'a-mushroom').explain.vi, /Không hái, không ăn nấm lạ/); assert.match(byId(apply, 'a-mushroom').prompt.vi, /^Giả sử/);
  // a-walk: a sparrow that ends at the frog box went wrong at "Wings?", and never meets "Fur?" on its own path
  const wrongWalk = [true, false, false];
  assert.equal(M.identify(wrongWalk).organism, 'frog'); assert.equal(M.firstWrong('bird', wrongWalk), 1); assert.equal(M.KEY.yes.q, 'wings'); assert.equal(M.KEY.yes.yes.q, 'feathers');
  assert.match(byId(apply, 'a-names').options.find((o) => o.correct).feedback.en, /Channa striata/);
  assert.equal(M.isSciName('Channa striata'), true);
  /* p-bacteria figure must NOT reveal the answer "Khởi sinh" or "Monera" */
  const pb = byId(practice, 'p-bacteria');
  assert.ok(!/Khởi sinh|Monera/i.test(pb.figure.svg), 'p-bacteria SVG does not spoil answer');
  assert.ok(!/Khởi sinh|Monera/i.test(pb.figure.alt.vi + pb.figure.alt.en), 'p-bacteria alt does not spoil answer');
});

test('p-order: six groups that hold the grey wolf, each inside the one before, phylum to species of the model', () => {
  const q = byId(practice, 'p-order');
  assert.equal(q.type, 'order');
  const en = q.items.map((i) => i.text.en), vi = q.items.map((i) => i.text.vi);
  assert.equal(en.length, 6); assert.equal(new Set(en).size, 6);
  const key = [/chordate phylum/, /^Mammals:/, /order Carnivora/, /dog family/, /genus Canis/, /Grey wolves only/]; key.forEach((re, i) => assert.match(en[i], re));
  [/dây sống/, /con thú/, /bộ Ăn thịt/, /họ Chó/, /giống Canis/, /loài sói xám/].forEach((re, i) => assert.match(vi[i], re));
  same(M.TAXA.wolf.path.slice(1), ['Chordata', 'Mammalia', 'Carnivora', 'Canidae', 'Canis', 'Canis lupus']);
  // every example really belongs: class and order by biology
  const inside = { frogs: 1, bats: 2, elephants: 2, bears: 3, cats: 3, foxes: 4, jackals: 5 };   // how many of the six groups hold it
  Object.keys(inside).forEach((a) => { const at = en.findIndex((t) => t.includes(a)); assert.ok(at >= 0 && at < inside[a], a); en.forEach((t, i) => { if (t.includes(a)) assert.ok(i < inside[a], a + ' in ' + t); }); });
  assert.match(q.prompt.vi, /nhiều loài nhất đến ít loài nhất/); assert.match(q.prompt.en, /most species to fewest/);
  assert.doesNotMatch(q.wrongFeedback.vi + q.wrongFeedback.en, /ngành|lớp|bộ|họ|phylum|class|order|family/);
});

test('p-kingdom: every living thing goes to its real kingdom', () => {
  const q = byId(practice, 'p-kingdom');
  assert.equal(q.type, 'classify');
  same(q.buckets.map((b) => b.id), ['fungi', 'plantae', 'animalia']);
  same(q.buckets.map((b) => b.label.en), ['Fungi', 'Plantae', 'Animalia']);
  same(q.buckets.map((b) => b.id), M.KINGDOMS.slice(2).map((k) => k.id));
  const truth = { 'straw mushroom': 'fungi', 'baker\'s yeast': 'fungi', 'green mould on old bread': 'fungi', moss: 'plantae', 'rice plant': 'plantae', snail: 'animalia', earthworm: 'animalia' };
  assert.equal(q.items.length, 7);
  q.items.forEach((it) => {
    assert.equal(it.bucket, truth[it.text.en], it.text.en);
    assert.ok(q.buckets.some((b) => b.id === it.bucket));
    bi(it.feedback, it.text.en + ' feedback');
  });
  same(sorted(q.items.map((i) => i.text.en)), sorted(Object.keys(truth)));
  q.buckets.forEach((b) => assert.ok(q.items.some((i) => i.bucket === b.id), b.id + ' bucket is not empty'));
  assert.equal(new Set(q.items.map((i) => i.text.en)).size, q.items.length);
  assert.equal(q.items.filter((i) => i.bucket === 'fungi').length, 3, 'more than one fungus that is not a mushroom cap');
});

test('p-count: 9 species, 3 questions written, 5 missing; the game and the chain print no number of questions', () => {
  const q = byId(practice, 'p-count'), n = q.prompt.vi.match(/(\d) loài chim.*viết (\d) câu hỏi/).slice(1).map(Number);
  same(q.prompt.en.match(/\d/g).slice(1).map(Number), n);
  let groups = 1, asked = 0; while (groups < n[0]) { groups++; asked++; }   // each question adds one group
  assert.equal(q.type, 'numeric'); assert.equal(q.answer, asked - n[1]); assert.equal(q.answer, 5); assert.equal(q.tolerance, 0);
  same(q.commonErrors.map((c) => c.value), [n[0] - n[1], n[1]]);
  q.commonErrors.forEach((c) => { assert.notEqual(c.value, q.answer); bi(c.feedback, 'common error ' + c.value); assert.doesNotMatch(c.feedback.vi + c.feedback.en, /\b[58]\b/); });
  bi(q.wrongFeedback, 'wrong feedback'); assert.doesNotMatch(q.wrongFeedback.vi, /[5689]/);
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8').split('the widget */')[1];
  assert.doesNotMatch(src, /Số câu hỏi|Questions: |questions\(st\.tree\)|câu hỏi cho 6|r\.used/);
  assert.ok(!/5 câu hỏi|5 questions/.test(JSON.stringify([steps.why, steps.summary, steps.explore])));
});

test('texts say what the model says: names, numbers and facts', () => {
  const model = callouts[3].text;
  assert.match(model.en, /Whittaker/); assert.match(model.en, /1969/); assert.match(model.vi, /1969/);
  assert.match(model.en, /two: plants and animals/); assert.match(model.en, /three domains/);
  assert.equal(callouts[1].kind, 'myth');
  assert.match(callouts[1].text.en, /Fungi have no green chlorophyll/); assert.match(callouts[1].text.en, /kingdom of their own/);
  /* myth 2 uses distinct vague/mixed examples (not duplicating "big or small?") */
  assert.match(callouts[2].text.en, /Pretty or ugly\?/); assert.match(callouts[2].text.en, /Swims, or lives long\?/);
  assert.match(callouts[0].text.vi, /chi.*giống/); assert.match(callouts[0].text.en, /italics/);
  assert.match(byId(checks, 'c-rank').options[0].feedback.en, /Each family sits wholly inside one order/);
  assert.match(byId(checks, 'c-split').options.find((o) => o.correct).feedback.en, /carp is covered in scales and the earthworm has bare, moist skin/);
  assert.match(chains[2].items[0].text.en, /Monera.*single-celled, prokaryotic/);
  assert.match(chains[2].items[0].text.en, /other four kingdoms are all eukaryotic/);
  assert.match(chains[2].items[1].text.en, /Protista.*mostly single-celled, eukaryotic/);
  assert.match(chains[2].items[2].text.en, /Fungi.*single- and many-celled/);
  assert.match(chains[2].items[2].text.en, /Plantae.*mostly many-celled.*Animalia.*many-celled/);
  /* chain 1 uses wolf/jackal/fox so p-related (lion/tiger/cat) is not spoiled */
  assert.match(chains[1].items[1].text.en, /wolf and golden jackal share the genus Canis\. The red fox is in another genus but the same family/);
  const alt = chains[3].items[2].alt;
  assert.match(alt.en, /Legs\? No: fins\? Yes is the fish, no is the earthworm\. Legs: wings\? With wings: feathers\? Yes is the bird, no is the butterfly\. No wings: fur\? Yes is the cat, no is the frog\./);
  assert.match(alt.vi, /Có chân\? Không: có vây\? Có là cá, không là giun đất\. Có chân: có cánh\? Có cánh: có lông vũ\? Có là chim, không là bướm\. Không cánh: có lông mao\? Có là mèo, không là ếch\./);
  [steps.summary.keyPoints[4].alt, steps.apply.figure.alt, byId(practice, 'p-whatif').figure.alt].forEach((a) => same(a, alt));
  assert.match(steps.hook.scenario.en, /cat, a sparrow, a carp, a frog, a butterfly and an earthworm/);
  assert.match(steps.apply.mission.en, /6 things/);
  // p-related's rule is not read out before it
  assert.doesNotMatch(JSON.stringify(chains.map((c) => c.items.map((i) => i.text))), /càng giống nhau|more alike\./);
  assert.doesNotMatch(JSON.stringify(lesson.steps), /[Bb]ậc/, '"đơn vị phân loại" as in the textbook');
  const known = Object.values(M.TAXA).map((t) => t.path[6]).concat('Channa striata', 'Oryza sativa');
  const wrong = [];
  collectStrings(lesson, true).forEach((s) => ['vi', 'en'].forEach((l) => {
    [...s[l].matchAll(/\b(Panthera|Felis|Channa|Canis|Vulpes|Oryza)\s+([A-Za-z]{3,})(?!\p{L})/giu)].forEach((m) => { if (/^(is|and|share|starts)$/.test(m[2])) return; if (!M.isSciName(m[0]) || !known.includes(m[0])) wrong.push(s.where + ': ' + m[0]); });
  }));
  same(wrong, ['.steps.practice.questions.3.prompt: oryza Sativa', '.steps.practice.questions.3.prompt: oryza Sativa']);
});

test('drawn questions: scales, rings and no eyes in c-split; long fin and rounded tail in a-names; four cells without a nucleus in p-bacteria', () => {
  const c = byId(checks, 'c-split').figure, worm = c.svg.split('class="earthworm"')[1].split('</g>')[0], carp = c.svg.split('class="carp"')[1].split('class="earthworm"')[0];
  assert.ok(count(carp, /class="scale"/g) >= 25, 'scales you can see'); assert.equal(count(worm, /class="scale"/g), 0); assert.ok(count(worm, /class="ring"/g) >= 10); assert.doesNotMatch(worm, /<circle|<ellipse/);
  same(labels(c.svg).map((l) => [l.vi, l.en]), [['cá chép', 'carp'], ['giun đất', 'earthworm']]);
  assert.doesNotMatch(c.alt.vi + c.alt.en, /vảy|scale/i, 'the alt does not say the answer');
  const n = byId(apply, 'a-names').figure, box = (cls) => { const p = n.svg.match(new RegExp('class="' + cls + '" d="([^"]*)"'))[1].match(/-?\d+,-?\d+/g).map((x) => x.split(',').map(Number)); return [Math.min(...p.map((x) => x[0])), Math.max(...p.map((x) => x[0]))]; };
  assert.ok(box('dorsal')[1] - box('dorsal')[0] > 180, 'the back fin runs along the body'); assert.match(n.svg.match(/class="tail" d="([^"]*)"/)[1], /^M318,112 C350,86 384,100 384,124 C384,148 350,162 318,136 Z$/, 'one round lobe, not forked');
  assert.doesNotMatch(H.svgWords(n.svg, 'vi') + n.alt.vi + H.svgWords(n.svg, 'en') + n.alt.en, /khoa học|scientific|Channa/i);
  const b = byId(practice, 'p-bacteria').figure; assert.equal(count(b.svg, /class="cyano"/g), 4); assert.equal(count(b.svg, /class="dna"/g), 4); assert.doesNotMatch(b.svg, /#a78bfa/, 'no nucleus');
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'lesson.js'), 'utf8').split('<anh-ai>')[1]; assert.doesNotMatch(src, /carp-and-earthworm|snakehead-fish-pond/); assert.match(src, /cat-and-frog[\s\S]*đuôi vằn cong lên[\s\S]*không có đuôi/);
});

/* ================= 9. the two games, played with the app's real KL.ui and KL.svg and real click events ================= */
// named coincidences: the 6 animals and "4 legs" on the buttons of the game; the name of a kingdom or of a question of the key, which the child has to know before choosing among them
const ALLOWED = /p-whatif: data 6, 4 already in widget state|p-bacteria: "(?:giới khởi sinh|kingdom monera)" already in (?:chain 1|summary)$|a-walk: "câu “có cánh\?”" already in (?:chain 2|summary|p-whatif)$/;
function lab(edit) {
  const w = H.mount(edit), role = (r) => { const e = w.role(r); assert.ok(e, 'role ' + r); return e; };
  const o = {
    w, role, done: () => [...new Set(w.calls)],
    btn: (r, v) => { const b = role(r).children.find((x) => x.getAttribute('data-value') === String(v)); assert.ok(b, r + ' ' + v); return b; },
    tap(r, v) { const b = v === undefined ? role(r) : o.btn(r, v); assert.ok(w.shown(b) && !b.disabled, r + ' ' + v + ' can be pressed'); b.dispatch('click'); return o; },
    msg: (l) => role(w.shown(role('walk-pane')) ? 'walk-msg' : 'build-msg').text(l || 'vi'),
    svg: (r) => role(r).children[0].innerHTML.replace(/^<svg[^>]*viewBox="([^"]*)"[^>]*>/, '<svg viewBox="$1">'),
    walk(id, answers) { o.tap('animal', id); (answers || ANSWERS[id]).forEach((a) => o.tap(a ? 'yes' : 'no')); return o; },
    build() { return o.tap('view', 'build'); },
    /** the group with the thick border, read from the key on screen */
    group: () => { const n = Object.values(parseKey(o.svg('build-fig')).nodes).filter((x) => x.kind === 'group' && x.strokeW === 4); return n.length ? n[0].ids : null; },
    asks: () => w.shown(role('count-box')), why: () => w.shown(role('why-box')),
    truth: (t) => o.group().filter((id) => has(id, t)).length,
    /** a split: the question, then a number (default: the right one) */
    split(t, n) { const real = o.truth(t); o.tap('traits', t); if (o.asks()) o.tap('yes-count', n === undefined ? real : n); return o; },
    reason(q, r) { return o.tap('traits', q).tap('vague-why', r); }
  };
  return o;
}
const ORDER5 = ['legs', 'wings', 'feathers', 'fur', 'fins'], REASON = { big: 'vague', wingsOrBig: 'mixed' };
const wrongWalkOf = (id) => ANSWERS[id].map((a, i) => (i === ANSWERS[id].length - 1 ? !a : a));

test('games: at the start a specimen without a name, the first question, nothing ticked; the names are not shown', () => {
  const g = lab(); same(g.done(), []); assert.match(g.msg(), /Con vật có chân không\?/); assert.match(g.msg('en'), /Does it have legs\?/);
  same(g.role('animal').children.map((b) => b.text('vi')), [1, 2, 3, 4, 5, 6].map((i) => 'Mẫu ' + i)); assert.doesNotMatch(g.msg() + g.role('animal').text('vi'), /mèo|chim|cá|ếch|bướm|giun/);
  assert.ok(!g.w.shown(g.role('build-pane'))); g.build(); assert.ok(!g.w.shown(g.role('walk-pane'))); same(sorted(g.group()), sorted(SIX)); assert.ok(!g.asks() && !g.why());
});

test('game 1: "walk" and "three" as their texts say; the bird and the worm, answered with one button, do not tick "walk"', () => {
  const t = steps.explore.tasks; assert.match(t[0].text.vi, /cả “Có” lẫn “Không”/); assert.match(t[1].text.vi, /3 mẫu khác nhau/);
  SIX.forEach((id) => { const g = lab().walk(id); same(g.done(), ['bird', 'worm'].includes(id) ? [] : ['walk'], id); assert.match(g.msg(), new RegExp('đúng con ' + FULL[id][0])); assert.match(g.msg('en'), new RegExp(FULL[id][1])); assert.doesNotMatch(g.msg(), /\d/, 'no number of questions'); });
  same(lab().walk('bird').walk('worm').done(), []); same(lab().walk('bird').walk('worm').walk('fish').done().sort(), ['three', 'walk']);
  same(lab().walk('cat').walk('cat').walk('cat').walk('frog').done(), ['walk'], 'the same specimen again is not another one');
});

test('game 1: a wrong walk names the first wrong answer and locks the specimen until a NEW one is right', () => {
  const g = lab().walk('cat', [true, false, false]); assert.match(g.msg(), /Khoá dẫn tới con ếch, không khớp với hình\. Ở câu “Có lông mao\?” con chọn “Không”, nhưng con vật trong hình có lông mao\. Con làm đúng một mẫu mới rồi hãy quay lại\./);
  assert.match(g.msg('en'), /Get a new specimen right, then come back\./); same(g.done(), []);
  [['restart'], ['view', 'build', 'walk'], []].forEach(([r, ...v]) => { if (r && v.length) v.forEach((x) => g.tap(r, x)); else if (r) g.tap(r); g.walk('cat'); same(g.done(), [], 'copied after ' + r); assert.match(g.msg(), /chưa tính lại được/); });
  g.walk('bird'); same(g.done(), []); g.walk('cat'); same(g.done(), ['walk']);
  // a specimen that was right already does not open a locked one
  const k = lab().walk('frog').walk('cat', [true, false, false]).walk('frog').walk('cat').walk('fish'); same(k.done(), ['walk']); assert.match(k.role('walk-out').text('vi'), /2\/6/);
  // frog with wings, worm with legs, butterfly with feathers
  [['frog', [true, true, false], /không có cánh/], ['worm', [true, false, false], /không có chân/], ['butterfly', [true, true, true], /không có lông vũ/]].forEach(([id, a, re]) => assert.match(lab().walk(id, a).msg(), re));
});

test('game 1: all six wrong opens them all again; one button only, or one fixed pattern, never finds three', () => {
  const g = lab(); SIX.forEach((id, i) => { g.walk(id, wrongWalkOf(id)); assert.match(g.msg(), i < 5 ? /rồi hãy quay lại/ : /Con được thử lại tất cả các ca\./); }); assert.match(g.msg('en'), /You can try every case again\./);
  g.walk('cat').walk('frog').walk('fish'); same(g.done().sort(), ['three', 'walk']);
  for (let m = 0; m < 8; m++) {   // every pattern of three answers, started again at every specimen, six rounds
    const p = [m & 4, m & 2, m & 1].map(Boolean), k = lab(); for (let r = 0; r < 6; r++) SIX.forEach((id) => { k.tap('animal', id); p.forEach((a) => { if (!k.role('yes').disabled) k.tap(a ? 'yes' : 'no'); }); });
    assert.ok(!k.done().includes('three'), 'pattern ' + p);
    if (p[0] === p[1] && p[1] === p[2]) same(k.done(), [], 'one button all the time');
  }
});

test('game 2: "vague" needs the right reason for BOTH questions; the first button is wrong for both', () => {
  assert.match(steps.explore.tasks[2].text.vi, /cả hai câu/);
  ['big', 'wingsOrBig'].forEach((q, i, both) => { const g = lab().build().reason(q, REASON[q]); same(g.done(), []); assert.match(g.msg(), /^Đúng\./); g.reason(both[1 - i], REASON[both[1 - i]]); same(g.done(), ['vague']); });
  const first = lab().build().role('vague-why').children.map((b) => b.getAttribute('data-value')); assert.ok(!Object.values(REASON).includes(first[0]));
  first.forEach((r) => { const g = lab().build(); for (let i = 0; i < 12; i++) ['big', 'wingsOrBig'].forEach((q) => { g.tap('traits', q); if (g.why()) g.tap('vague-why', r); }); same(g.done(), [], 'always "' + r + '"'); });
  // locked: a wrong reason, then the same question again
  const g = lab().build().reason('big', 'same'); assert.match(g.msg(), /Con chọn đúng lí do của câu “Có cánh hay to\?” rồi hãy quay lại\./); g.tap('traits', 'big'); assert.ok(!g.why()); assert.match(g.msg(), /đang khoá/); g.tap('reset').tap('view', 'walk').tap('view', 'build').tap('traits', 'big'); assert.ok(!g.why());
  g.reason('wingsOrBig', 'mixed'); same(g.done(), []); g.reason('big', 'vague'); same(g.done(), ['vague']);
  // both wrong: both open again, and both have to be right
  const k = lab().build().reason('big', 'same').reason('wingsOrBig', 'same'); assert.match(k.msg(), /Con được thử lại tất cả các ca\./); k.reason('big', 'vague'); same(k.done(), []); k.reason('wingsOrBig', 'mixed'); same(k.done(), ['vague']);
  const m = lab().build().reason('big', 'vague').reason('wingsOrBig', 'same'); assert.match(m.msg(), /thử lại tất cả/); m.reason('wingsOrBig', 'mixed'); same(m.done(), [], 'after a miss with nothing new left both count again'); m.reason('big', 'vague'); same(m.done(), ['vague']);
});

test('game 2: the machine asks for the number first, and nothing splits before the guess', () => {
  const g = lab().build(), before = g.svg('build-fig'); g.tap('traits', 'legs'); assert.ok(g.asks()); assert.equal(g.svg('build-fig'), before); assert.match(g.msg(), /đang chờ con đoán/);
  assert.match(g.role('count-box').text('vi'), /“Có chân\?” Trong nhóm này, mấy con trả lời “Có”\?/); assert.match(g.role('count-box').text('en'), /In this group, how many answer “Yes”\?/); same(g.role('yes-count').children.map((b) => b.text('vi')), ['0', '1', '2', '3', '4']);
  g.tap('yes-count', 4); assert.match(g.msg(), /^Dự đoán của con đúng\. Có: .*Không: /); assert.match(g.msg('en'), /^Your prediction is right\./); same(sorted(g.group()), ['bird', 'butterfly', 'cat', 'frog']);
  g.split('wings', 3); assert.match(g.msg(), /^Con đoán 3, kết quả là 2\. Con làm đúng một lần tách mới rồi hãy quay lại\./); assert.match(g.msg('en'), /^You predicted 3; the result is 2\. Get a new split right, then come back\./);
  // a question that does not split: the guess is answered, the group stays
  const k = lab().build().split('legs'); k.split('fins', 0); assert.match(k.msg(), /cũng trả lời “không”, nên câu .* không tách được nhóm/); same(sorted(k.group()), ['bird', 'butterfly', 'cat', 'frog']); k.tap('undo'); same(sorted(k.group()), sorted(SIX)); same(k.done(), []);
  // the right number of every feature in every group is 0-4, so there is always a button for it
  const seen = new Set(); (function go(grp) { const key = grp.join(); if (grp.length < 2 || seen.has(key)) return; seen.add(key); REAL.forEach((t) => { const y = grp.filter((id) => has(id, t)); assert.ok(y.length <= 4); if (y.length && y.length < grp.length) { go(y); go(grp.filter((id) => !has(id, t))); } }); })(SIX);
});

test('game 2: "build" as its text says; five questions from left to right, or one fixed number, never finish it', () => {
  assert.match(steps.explore.tasks[3].text.vi, /đoán mấy con trả lời “Có”.*hai lần tách đoán đúng ngay lần đầu, với hai số khác nhau/);
  same(ORDER5.map((t) => SIX.filter((id) => has(id, t)).length), [4, 2, 1, 1, 1]);
  let g = lab().build(); ORDER5.forEach((t) => g.split(t)); same(g.done(), ['build']); assert.match(g.msg(), /Xong! Mỗi nhóm chỉ còn một con vật\.$/); assert.match(g.msg('en'), /Done! Every group has just one animal\.$/); assert.doesNotMatch(g.msg() + g.role('build-out').text('vi'), /câu hỏi|[1-5] /);
  g = lab().build(); ['legs', 'fourLegs', 'fur', 'sixLegs', 'fins'].forEach((t) => g.split(t)); same(g.done(), ['build'], 'another valid key');
  g = lab().build(); ORDER5.forEach((t, i) => g.split(t, i < 2 ? 0 : undefined)); same(g.done(), [], 'right three times, but always 1'); assert.match(g.msg(), /hai số khác nhau\. Con bấm “Làm lại từ đầu”/);
  for (let n = 0; n <= 4; n++) { const k = lab().build(); for (let r = 0; r < 12; r++) { ORDER5.forEach((t) => k.split(t, n)); k.tap('reset'); } same(k.done(), [], 'always ' + n); }
  // other left-to-right play over all seven real questions with one number
  for (let n = 0; n <= 4; n++) { const k = lab().build(); for (let r = 0; r < 12; r++) { for (let i = 0; i < 4 && k.group(); i++) REAL.forEach((t) => { if (k.group()) k.split(t, n); }); k.tap('reset'); } same(k.done(), [], 'all questions, always ' + n); }
});

test('game 2: a wrong split stays locked until a new one is right: undo, start over and the other game do not help', () => {
  const g = lab().build().split('legs', 3); ['undo', 'reset'].forEach((r) => { g.tap(r); g.tap('traits', 'legs'); assert.ok(!g.asks(), 'it runs, but does not count'); assert.match(g.msg(), /chưa tính lại được/); });
  g.tap('view', 'walk').walk('cat').tap('view', 'build').tap('reset').tap('traits', 'legs'); assert.ok(!g.asks());
  g.split('wings', 0).split('feathers', 3).split('fur', 3).split('fins', 3); assert.ok(!g.done().includes('build')); g.tap('reset').split('wings'); assert.match(g.msg(), /^Dự đoán của con đúng/); g.tap('reset').tap('traits', 'legs'); assert.ok(g.asks(), 'open again');
  // never stuck: after any 60 random moves a good key can still be made
  let seed = 11; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
  for (let run = 0; run < 25; run++) {
    const k = lab().build(); for (let i = 0; i < 60; i++) { if (!k.group()) k.tap('reset'); k.split(REAL[rnd(7)], rnd(5)); }
    for (let r = 0; r < 8 && !k.done().includes('build'); r++) { k.tap('reset'); const tries = r % 2 ? ORDER5 : ['wings', 'legs', 'fourLegs', 'sixLegs', 'feathers', 'fur', 'fins']; for (let i = 0; i < 4 && k.group(); i++) tries.forEach((t) => { if (k.group() && k.truth(t) && k.truth(t) < k.group().length) k.split(t); }); }
    assert.ok(k.done().includes('build'), 'run ' + run);
  }
  // every split of the game guessed wrong: they all open again
  const z = lab().build(), said = []; const all = new Set();
  (function go(moves) { z.tap('reset'); moves.forEach((t) => z.tap('traits', t)); if (!z.group()) return; REAL.forEach((t) => {
    z.tap('reset'); moves.forEach((x) => z.tap('traits', x)); const grp = z.group(), y = z.truth(t); if (!y || y === grp.length) return; const key = sorted(grp).join() + t; if (all.has(key)) return; all.add(key); z.split(t, (y + 1) % 5); said.push(z.msg()); go(moves.concat(t)); }); })([]);
  assert.ok(all.size >= 40, 'cases ' + all.size); assert.ok(said.slice(0, -1).every((m) => /rồi hãy quay lại/.test(m))); assert.match(said[said.length - 1], /Con được thử lại tất cả các ca\./);
});

test('games: real events and classes, a pressed button that can be read, hidden boxes really hidden', () => {
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8'), g = lab();
  assert.doesNotMatch(src, /className:|onClick/);
  ['view', 'animal', 'traits', 'vague-why', 'yes-count'].forEach((r) => assert.equal(g.role(r).className, 'wk-seg', r));
  same(g.role('view').children.map((b) => b.getAttribute('aria-pressed')), ['true', 'false']); g.build().tap('traits', 'wings'); same(g.role('traits').children.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.getAttribute('data-value')), ['wings']);
  // negative case: a capital letter in the event name leaves the buttons dead
  const dead = lab((s) => s.replace("onclick: function () { onpick(o.value); }", "onClick: function () { onpick(o.value); }")); dead.btn('view', 'build').dispatch('click'); assert.ok(!dead.w.shown(dead.role('build-pane')));
  const css = fs.readFileSync(path.join(ROOT, 'css/app.css'), 'utf8'); assert.match(css, /\.wk-seg button\[aria-pressed="true"\]/); assert.doesNotMatch(src, /aria-pressed="true"\]/);
  same([...new Set([...src.matchAll(/ctx\.done\('([\w-]+)'\)/g)].map((r) => r[1]))].sort(), steps.explore.tasks.map((t) => t.id).sort());
  steps.explore.tasks.forEach((t) => { assert.equal(t.auto, true); bi(t.text, t.id); });
  const all = lab().walk('cat').walk('frog').walk('fish').build().reason('big', 'vague').reason('wingsOrBig', 'mixed'); ORDER5.forEach((t) => all.split(t)); same(all.done().sort(), ['build', 'three', 'vague', 'walk']);
});

test('pressed buttons stay readable: dark and grey text on the pale blue of the app', () => {
  const css = fs.readFileSync(path.join(ROOT, 'css/app.css'), 'utf8'), root = (css.match(/(?:^|\n)\s*:root \{[^}]*\}/g) || []).join(' ');
  const v = (n) => [...root.matchAll(new RegExp('--' + n + ': (#\\w{6})', 'g'))].pop()[1];   // the last :root rule wins
  const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  assert.match(css, /\.wk-seg button\[aria-pressed="true"\] \{[^}]*background: var\(--subj-soft/);
  assert.ok(ratio(v('subj-soft'), v('ink')) >= 4.5); assert.ok(ratio(v('subj-soft'), v('muted')) >= 4.5);
  assert.ok(ratio(v('subj-soft'), '#ffffff') < 4.5, 'negative case: white letters could not be read');
  const src = fs.readFileSync(path.join(ROOT, 'lessons', ID, 'widgets.js'), 'utf8'); const mine = [...src.matchAll(/wk-seg button[^{}]*\{([^}]*)\}/g)]; assert.ok(mine.length); mine.forEach((m) => assert.doesNotMatch(m[1], /color|background/, 'the widget does not repaint them')); assert.doesNotMatch(src, /\[aria-pressed[^{};\n]*\{/);
});

/* ================= 10. reading order, wording, balance ================= */
test('wording limits, option balance, nothing given away before a question', () => {
  const Ls = H.readLesson(), states = [], look = (g) => states.push({ vi: g.w.says('vi'), en: g.w.says('en') });
  SIX.forEach((id) => { const g = lab(); look(g); look(g.walk(id)); look(lab().walk(id, wrongWalkOf(id))); });
  const b = lab().build(); look(b); ORDER5.forEach((t) => { b.tap('traits', t); look(b); b.tap('yes-count', b.truth(t)); look(b); }); look(lab().build().reason('big', 'vague')); look(lab().build().reason('wingsOrBig', 'same'));
  const Q = H.checkQuestions(Ls, { 'c-rank': 0, 'c-split': 0, 'p-bacteria': 0, 'p-error': 0, 'p-whatif': 0, 'p-split': 0, 'p-related': 0, 'a-names': 0, 'a-walk': 0, 'a-mushroom': 0 });
  H.checkBalance(Ls);
  H.checkSeenBefore(Ls, states, 'a-mushroom', null, ALLOWED);
  ['c-rank', 'c-split'].forEach((id) => assert.ok(H.wordCount(Q[id].prompt.vi) <= 35, id));
  Ls.steps.why.blocks.forEach((x) => { if (x.type === 'callout') assert.ok(H.wordCount(x.text.vi) <= 45, x.text.vi); if (x.type === 'chain') x.items.forEach((i) => assert.ok(H.wordCount(i.text.vi) <= 24, i.text.vi)); });
  Ls.steps.summary.keyPoints.forEach((k) => assert.ok(H.wordCount(k.text.vi) <= 14, k.text.vi));
  Ls.steps.explore.tasks.forEach((t) => assert.ok(H.wordCount(t.text.vi) <= 40, t.text.vi));
  // nothing before the questions names what they ask about
  const before = JSON.stringify([Ls.steps.hook, Ls.steps.explore, states, Ls.steps.why.blocks.slice(0, 9), Ls.steps.summary]);
  assert.doesNotMatch(JSON.stringify([Ls.steps.hook, Ls.steps.explore, states, Ls.steps.why.blocks.slice(0, 9)]).replace(/"svg":"(?:[^"\\]|\\.)*"/g, ''), /vảy|\bscales\b/i, 'c-split asks about a new feature');
  [/có đuôi|\btail\b/i, /[Oo]ryza/, /vi khuẩn lam|cyanobact/i, /khúc gỗ|\blog\b/, /chim sẻ.*ô ếch/].forEach((re) => assert.doesNotMatch(before.replace(/"svg":"(?:[^"\\]|\\.)*"/g, ''), re));
  // a wrong option's feedback does not name the right one
  assert.doesNotMatch(JSON.stringify(Q['p-related'].options.slice(1).map((o) => o.feedback)), /hổ|tiger|Panthera/i);
});
