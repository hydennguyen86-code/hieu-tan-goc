/* Pure model, exact vertical-division column alignment checks, recalculated answers,
 * Rule 91 SVG validator + negative self-tests, and real-path widget task test
 * for m4-divide-2digit (Chương trình GDPT 2018 lớp 4). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-divide-2digit'] });
const M = KL.widgets['m4-divide-2digit/trial-quotient'].model;
const lesson = KL.lessons['m4-divide-2digit'];
const steps = lesson.steps;

const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allScored = [...steps.practice.questions, ...steps.apply.questions];
const findQ = (id) => [...whyChecks, ...allScored].find((q) => q.id === id);

test('version is bumped to 2 and lesson validates cleanly', () => {
  assert.equal(lesson.version, 2);
  assert.deepStrictEqual([...KL.validate.lesson(lesson)], []);
});

/* ================= Rule 91 on EVERY figure and widget state: width <= 400; VI >= 21, EN >= 18; text width 0.55 x size x characters; 2 px
 * from the canvas edges; inside a box at most box width - 16 and 6 px off the sides; no two labels on top of each other in VI, EN or
 * VI+EN mode; nested translate/scale measured (text and shapes); VI/EN lines >= 1.1 x size apart; a "vi" text always has its "en" partner (text that is the
 * same in both languages carries no class, or css/app.css hides it in EN mode); no text over a stroke or the edge of a shape unless a
 * filled shape painted later sits behind it ================= */
const NAMES = /\b(?:Minh|Nam|Lan|Huy)\b/g;   // children's names are the same in both languages
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function outline(kind, tag, where) {   // points every 2 px along the drawn stroke
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    return [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x + w, y + h], [x, y + h]], [[x, y + h], [x, y]]].flatMap((s) => segment(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon') { const p = attr(tag, 'points').trim().split(/\s+/).map((s) => s.split(',').map(Number)); return p.flatMap((a, i) => segment(a, p[(i + 1) % p.length])); }
  const d = attr(tag, 'd'), out = []; let at = [0, 0], start = at;
  assert.match(d, /^[MLlHVQZ\d\s.,-]+$/, where + ': only M L l H V Q Z paths are measured');
  for (const c of d.matchAll(/([MLlHVQZ])([^MLlHVQZ]*)/g)) {
    const v = c[2].trim().split(/[\s,]+/).map(Number);
    if (c[1] === 'M') { at = start = [v[0], v[1]]; }
    else if (c[1] === 'L') { out.push(...segment(at, [v[0], v[1]])); at = [v[0], v[1]]; }
    else if (c[1] === 'l') { const to = [at[0] + v[0], at[1] + v[1]]; out.push(...segment(at, to)); at = to; }
    else if (c[1] === 'H') { out.push(...segment(at, [v[0], at[1]])); at = [v[0], at[1]]; }
    else if (c[1] === 'V') { out.push(...segment(at, [at[0], v[0]])); at = [at[0], v[0]]; }
    else if (c[1] === 'Q') { for (let i = 0; i <= 24; i++) { const t = i / 24, u = 1 - t; out.push([u * u * at[0] + 2 * u * t * v[0] + t * t * v[2], u * u * at[1] + 2 * u * t * v[1] + t * t * v[3]]); } at = [v[2], v[3]]; }
    else { out.push(...segment(at, start)); at = start; }
  }
  return out;
}
function checkRule91Svg(svg, where) {
  svg = svg.replace(/<rect width=/g, '<rect x="0" y="0" width=');
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.doesNotMatch(svg, /NaN|undefined/, where + ': NaN or undefined');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, odd: top.odd };
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && (v.length === 1 || v[0] === v[1]) && v[0] > 0) r.k *= v[0];
      else r.odd = t[0];
    }
    return r;
  };
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }], groups = {};
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|path)\b([^>]*)\/>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) {
      const cls = (attr(tok[1], 'class') || '').split(' '), bi = cls.includes('bi-svg') ? ++biId : top.bi;
      if (cls.includes('bi-svg')) groups[bi] = cls.includes('bi-same');
      stack.push(Object.assign(shift(top, tok[1]), { bi }));
    } else if (tok[2]) {
      const t = shift(top, tok[3]);
      assert.ok(!t.odd, where + ': shape inside ' + t.odd + ' is not measured');
      const p = outline(tok[2], tok[3], where).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]);
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attr(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys), solid: ['rect', 'circle'].includes(tok[2]) && fill && fill !== 'none' && attr(tok[3], 'fill-opacity') === null });
    } else {
      const a = tok[4], t = shift(top, a), txt = tok[5].replace(/<tspan fill="[^"]*">|<\/tspan>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[5], /<tspan (?!fill="[^"]*">)/, where + ': only colour tspans are measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attr(a, 'class') || '').split(' '), size = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * size, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, fs: size, w, l, r: l + w, t: y - 0.76 * size, b: y + 0.2 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (groups[id]) { assert.ok(!v && !e, where + ': bi-same text must carry no vi/en class'); continue; }
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 40 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN.test(t.txt) || /\d[,.]\d/.test(t.txt) || /[a-zà-ỹ]{2}/i.test(t.txt.replace(NAMES, ''))), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.l && t.x <= r.r && t.y >= r.t && t.y <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (box && !shapes.some((s) => s.kind === 'circle' && s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b)) {
      assert.ok(t.w <= box.r - box.l - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + (box.r - box.l) + ' - 16');
      assert.ok(t.l >= box.l + 6 && t.r <= box.r - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.l + ', ' + box.r + ']');
      assert.ok(t.t >= box.t + 2 && t.b <= box.b - 2, name + ': box top/bottom');
    }
    const back = Math.max(0, ...shapes.filter((s) => s.solid && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).map((s) => s.order));
    const hit = shapes.find((s) => s.order > back && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs(root) {   // every svg string of the lesson, whatever its key path
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'lesson');
  return figs;
}
function rule91Negatives() {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h, extra) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff"' + (extra || '') + '/>';
  checkRule91Svg(svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="20" fill="#fff"/>' + text(200, 57, '?')), 'pos-backed');
  checkRule91Svg(svg('<g class="bi-svg bi-same">' + text(200, 56, 'H = t × n') + '</g>'), 'pos-same');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg(box(20, 20, 60, 60) + text(50, 56, '1234')), /- 16/);
  bad(svg(box(20, 20, 100, 60) + text(94, 56, '1234')), /box overflow \[/);
  bad(svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="68" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text></g>'), /without both languages/);
  bad(svg('<g class="bi-svg bi-same"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">10</text></g>'), /no vi\/en class/);
  bad(svg(pair(18, 65, '2,5 g', '2,5 mg')), /decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 g', '2.5 mg')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<path d="M150 50 Q200 40 250 50"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg('<circle cx="180" cy="50" r="20" fill="#fff"/>' + text(200, 56, '1234')), /over a drawn circle/);
  bad(svg('<path d="M150 50 l100 0"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg('<path d="M200 20 V90"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg(text(200, 56, '<tspan x="9">12</tspan>')), /colour tspans/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
}
/** Every number a child has read before question `id`: text, feedback and figure labels of one language. */
function readBefore(id, lang) {
  const out = [];
  let stop = false;
  (function walk(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg') out.push(...checkRule91Svg(v, 'read').filter((t) => (lang === 'vi' ? !t.en : !t.vi)).map((t) => t.txt)); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.keys(v).forEach((k) => walk(v[k], k));
  })(steps, '');
  assert.ok(stop, id + ' not found');
  return out.join(' \n ');
}
const nums = (s) => (s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1').match(/\d+/g) || []).map(Number);
const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
function optNums(q, lang) { return Array.from(q.options, (o) => nums(o.text[lang])[0]); }
function checkMcq(id, correct) {   // place of the right option, exactly one, all options different, same numbers in VI and EN
  const q = findQ(id);
  assert.deepEqual(Array.from(q.options, (o) => o.correct === true), Array.from(q.options, (_, i) => i === correct), id + ' correct place');
  for (const lg of ['vi', 'en']) assert.equal(new Set(q.options.map((o) => o.text[lg])).size, q.options.length, id + ' ' + lg + ' options differ');
  const sorted = (t) => [...new Set(nums(t))].filter((n) => n > 1).sort((a, b) => a - b);   // 1 may be written as a word
  q.options.forEach((o) => assert.deepEqual(sorted(o.text.vi), sorted(o.text.en), id + ' option VI = EN'));
  assert.deepEqual(sorted(q.prompt.vi), sorted(q.prompt.en), id + ' prompt VI = EN');
  assert.deepEqual(sorted(q.explain.vi), sorted(q.explain.en), id + ' explanation VI = EN');
  return q;
}

test('pure model: tryQuotient, divSteps, checkDiv, round10 agree with JS arithmetic', () => {
  assert.equal(M.round10(22), 20);
  assert.equal(M.round10(28), 30);
  assert.equal(M.round10(34), 30);
  assert.equal(M.round10(38), 40);

  assert.equal(M.tryQuotient(162, 27, 5).status, 'too-small');
  assert.equal(M.tryQuotient(162, 27, 6).status, 'ok');
  assert.equal(M.tryQuotient(162, 27, 7).status, 'too-big');

  assert.equal(M.tryQuotient(192, 34, 6).status, 'too-big');
  assert.equal(M.tryQuotient(192, 34, 6).over, 12);
  assert.equal(M.tryQuotient(192, 34, 5).status, 'ok');
  assert.equal(M.tryQuotient(192, 34, 5).rem, 22);

  assert.equal(M.tryQuotient(315, 38, 7).status, 'too-small');
  assert.equal(M.tryQuotient(315, 38, 7).rem, 49);
  assert.equal(M.tryQuotient(315, 38, 8).status, 'ok');
  assert.equal(M.tryQuotient(315, 38, 8).rem, 11);

  const pairs = [
    [215, 28], [176, 22], [234, 39], [172, 24], [165, 29],
    [4896, 24], [288, 32], [218, 36], [335, 43], [344, 43],
    [5185, 17], [713, 23], [835, 25], [670, 46], [882, 21],
    [130, 23], [150, 24], [185, 28], [260, 45], [205, 33], [290, 39], [331, 47]
  ];
  for (const [a, d] of pairs) {
    const r = M.divSteps(a, d);
    assert.equal(r.quotient, Math.floor(a / d), `${a} / ${d} quotient`);
    assert.equal(r.remainder, a % d, `${a} % ${d} remainder`);
    assert.equal(M.checkDiv(a, d, r.quotient, r.remainder), true);
    assert.equal(M.checkDiv(a, d, r.quotient - 1, r.remainder + d), false, 'rem >= d rejected');
  }
  assert.throws(() => M.divSteps(100, 9));
});

test('vertical division SVGs align every digit cleanly to its column x-coordinate', () => {
  const dgRe = /<text class="dg" data-row="([\w-]+)" data-col="(\d+)" x="([\d.]+)" y="([\d.]+)"[^>]*>(\d+)<\/text>/g;
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string' && v.includes('class="col-div"')) svgs.push(v);
      else walk(v);
    }
  })(lesson);
  for (const p of M.PRESETS) svgs.push(M.trialSvg(p.a, p.d, p.startQ));
  assert.ok(svgs.length >= 9, 'found vertical division SVGs: ' + svgs.length);

  for (const svg of svgs) {
    const digits = [...svg.matchAll(dgRe)].map((m) => ({
      row: m[1], col: Number(m[2]), x: Number(m[3]), y: Number(m[4]), txt: m[5]
    }));
    const leftSide = digits.filter((d) => d.row !== 'd' && d.row !== 'q');
    assert.ok(leftSide.length >= 2);
    const colXs = new Map();
    for (const dg of leftSide) {
      if (colXs.has(dg.col)) {
        assert.equal(dg.x, colXs.get(dg.col), `col ${dg.col} misaligned in ${dg.row}: ${dg.x} vs ${colXs.get(dg.col)}`);
      } else {
        colXs.set(dg.col, dg.x);
      }
    }
    const qDigits = digits.filter((d) => d.row === 'q').sort((x, y) => x.col - y.col);
    for (let i = 1; i < qDigits.length; i++) {
      assert.ok(qDigits[i].x > qDigits[i - 1].x, 'quotient digits go left to right');
    }
  }
});

test('font sizes and viewBox width <= 400 across all lesson and widget SVGs (Rules 21, 77)', () => {
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string') svgs.push(v);
      else walk(v);
    }
  })(lesson);
  svgs.push(M.trialSvg(162, 27, 5));
  for (const svg of svgs) {
    const vb = /viewBox="0 0 (\d+) (\d+)"/.exec(svg);
    assert.ok(vb);
    const w = Number(vb[1]);
    assert.ok(w <= 400, 'viewBox width <= 400');
    for (const m of svg.matchAll(/<text([^>]*)>/g)) {
      if (/class="en"/.test(m[1])) continue;
      const sz = Number(/font-size="([\d.]+)"/.exec(m[1])[1]);
      assert.ok(sz >= 22, 'font-size >= 22, got ' + sz);
      assert.ok(sz * 340 / w >= 17.5);
    }
  }
});

test('Rule 91: every lesson figure and every reachable widget picture', () => {
  const figs = allSvgs(lesson);
  assert.ok(figs.length >= 19, 'figures found: ' + figs.length);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  const seen = new Set();
  for (const p of M.PRESETS) for (let q = 1; q <= 9; q++) {   // too big, too much left and just right
    const svg = M.trialSvg(p.a, p.d, q);
    checkRule91Svg(svg, 'widget ' + p.id + ' try ' + q);
    seen.add(M.tryQuotient(p.a, p.d, q).status);
  }
  assert.deepEqual([...seen].sort(), ['ok', 'too-big', 'too-small']);
  const hook = steps.hook.figure.svg;
  for (const part of ['ticket', 'envelope', 'paper']) assert.match(hook, new RegExp('data-part="' + part + '"'), 'hook draws the ' + part);
});

test('Rule 91 validator catches each kind of defect', rule91Negatives);

test('no negative number and no Vietnamese division sign in EN labels, in any picture', () => {
  const svgs = allSvgs(lesson);
  for (const p of M.PRESETS) for (let q = 1; q <= 9; q++) svgs.push(['widget ' + p.id + q, M.trialSvg(p.a, p.d, q)]);
  for (const [where, svg] of svgs) for (const t of checkRule91Svg(svg, where)) {
    assert.ok(!/^[−-]\s*\d/.test(t.txt), where + ': negative number ' + t.txt);
    if (!t.vi) assert.ok(!/\d : \d/.test(t.txt), where + ': ":" shown in EN mode: ' + t.txt);
    if (t.en) assert.ok(!/\dk\b/.test(t.txt), where + ': "k" for thousand ' + t.txt);
  }
  const big = checkRule91Svg(M.trialSvg(172, 24, 8), 'too big').map((t) => t.txt);
  assert.ok(big.includes('quá to') && big.includes('too big') && big.some((t) => /Vượt 20/.test(t)));
});

test('question figures do not give the verdict: c2 trial and the two notebooks of a1', () => {
  const c2 = findQ('m4d2-c2').figure.svg, words2 = checkRule91Svg(c2, 'c2').map((t) => t.txt).join(' ');
  assert.doesNotMatch(words2, /tăng|giảm|Dư|Rem|≥|to|big|[+−]1/i);
  assert.equal(new Set([...c2.matchAll(/data-row="(?:prod|rem|q)"[^>]*fill="([^"]+)"/g)].map((m) => m[1])).size, 1, 'no verdict colour');
  assert.doesNotMatch(c2, /#c2410c|#dc2626|#15803d/);
  assert.match(M.trialSvg(218, 36, 5), /tăng 1/, 'the teaching picture still has the verdict');
  const a1 = findQ('m4d2-a1').figure.svg;
  const books = [...a1.matchAll(/<g data-part="notebook">([\s\S]*?)<\/g>/g)].map((m) => [...m[1].matchAll(/(?:fill|stroke|width|height)="[^"]*"/g)].join());
  assert.equal(books.length, 2);
  assert.equal(books[0], books[1], 'both notebooks drawn the same way');
  const t = checkRule91Svg(a1, 'a1');
  assert.deepEqual(t.filter((x) => !x.en).map((x) => x.txt), ['Lan', '835 : 25', '33 dư 10', 'Huy', '835 : 25', '32 dư 35']);
  assert.doesNotMatch(a1, /#15803d|#dc2626|<path/, 'no tick and no right/wrong colour');
});

test('prompts are short and no answer was printed before its question', () => {
  for (const q of whyChecks) for (const lg of ['vi', 'en']) assert.ok(words(q.prompt[lg]) <= 22, q.id + ' ' + lg);
  for (const id of ['m4d2-p1', 'm4d2-p3', 'm4d2-p5', 'm4d2-a1']) for (const lg of ['vi', 'en']) assert.ok(words(findQ(id).prompt[lg]) <= 25, id + ' ' + lg + ' ' + words(findQ(id).prompt[lg]));
  const answers = { 'm4d2-c2': 216, 'm4d2-p3': 595, 'm4d2-p4': 31, 'm4d2-p5': 331, 'm4d2-a1': 835, 'm4d2-a2': 670, 'm4d2-a3': 882 };
  for (const [id, n] of Object.entries(answers)) for (const lg of ['vi', 'en']) assert.ok(!nums(readBefore(id, lg)).includes(n), id + ' ' + lg + ': ' + n + ' already seen');
});

test('recalculate every question answer independently', () => {
  // Hook: 215 ÷ 28 = 7 r 19 (index 0)
  assert.equal(steps.hook.answer, 0);
  assert.equal(Math.floor(215 / 28), 7);
  assert.equal(215 % 28, 19);
  assert.ok(28 * 8 > 215);

  // c1: 288 ÷ 32 -> round 32 -> 30, 270 ÷ 30 = 9 (32 * 9 = 288)
  assert.equal(M.round10(32), 30);
  assert.equal(270 / 30, 9);
  assert.equal(288 / 32, 9);
  const c1 = checkMcq('m4d2-c1', 0);
  for (const lg of ['vi', 'en']) assert.deepEqual(Array.from(c1.options, (o) => o.text[lg]), ['30', '40', '20']);

  // c2: 218 ÷ 36 try 5 -> 180 rem 38 >= 36 -> raise to 6 (36 * 6 = 216 r 2)
  assert.equal(218 - 36 * 5, 38);
  assert.equal(Math.floor(218 / 36), 6);
  assert.equal(218 % 36, 2);
  assert.match(findQ('m4d2-c2').options.find((o) => o.correct).text.vi, /6/);

  // p1: classify 6 trials; the child must multiply, so no product is printed
  const p1 = findQ('m4d2-p1');
  assert.equal(p1.type, 'classify');
  assert.deepEqual(Array.from(p1.buckets, (b) => b.id), ['too-big', 'ok', 'too-small']);
  assert.equal(M.tryQuotient(130, 23, 6).status, 'too-big');
  assert.equal(M.tryQuotient(150, 24, 6).status, 'ok');
  assert.equal(M.tryQuotient(185, 28, 5).status, 'too-small');
  assert.equal(M.tryQuotient(260, 45, 6).status, 'too-big');
  assert.equal(M.tryQuotient(205, 33, 6).status, 'ok');
  assert.equal(M.tryQuotient(290, 39, 6).status, 'too-small');
  for (const it of p1.items) for (const lg of ['vi', 'en']) {
    const n = nums(it.text[lg]);
    assert.equal(n.length, 3, 'only dividend, divisor, trial: ' + it.text[lg]);
    const [a, d, q] = n, r = M.tryQuotient(a, d, q);
    assert.equal(r.status, it.bucket, it.text[lg]);
    assert.ok(nums(it.feedback[lg]).includes(r.prod), 'feedback shows the product ' + r.prod);
    if (r.rem != null) assert.ok(nums(it.feedback[lg]).includes(r.rem), 'feedback shows what is left ' + r.rem);
    if (r.status !== 'ok') assert.equal(nums(it.feedback[lg]).pop(), Math.floor(a / d), 'feedback ends with the right quotient');
  }
  assert.equal(p1.items.filter((i) => i.bucket === 'too-big').length, 2);
  assert.equal(p1.items.filter((i) => i.bucket === 'ok').length, 2);
  assert.equal(p1.items.filter((i) => i.bucket === 'too-small').length, 2);

  // p2: what-if 335 ÷ 43 = 7 r 34 -> add 9 -> 344 ÷ 43 = 8 r 0
  assert.equal(Math.floor(335 / 43), 7);
  assert.equal(335 % 43, 34);
  assert.equal(335 + 9, 344);
  assert.equal(344 / 43, 8);
  assert.equal(344 % 43, 0);
  assert.match(findQ('m4d2-p2').options.find((o) => o.correct).text.vi, /Thương 8, chia hết/);

  // p3: find-error 5 185 ÷ 17 = 305 (Minh wrote 35, missed 0): multiply back
  assert.equal(5185 / 17, 305);
  const p3 = checkMcq('m4d2-p3', 0);
  assert.equal(p3.kind, 'find-error');
  for (const lg of ['vi', 'en']) {
    assert.deepEqual(nums(p3.options[0].text[lg]), [35, 35 * 17]);
    assert.deepEqual(nums(p3.prompt[lg]), [5185, 17, 35]);
    assert.ok(nums(p3.explain[lg]).includes(305) && !nums(p3.prompt[lg]).includes(305));
  }
  assert.match(p3.figure.svg, /data-a="5185" data-d="17" data-q="35"/);

  // p4: numeric 713 ÷ 23 = 31
  assert.equal(713 / 23, 31);
  assert.equal(findQ('m4d2-p4').answer, 31);

  // p5: order: round 47 to 50, try 6, 331 - 282 = 49 is left, one more 47 fits -> 7 r 2
  const p5 = findQ('m4d2-p5');
  assert.equal(p5.type, 'order');
  assert.equal(p5.items.length, 4);
  assert.equal(M.round10(47), 50);
  assert.equal(Math.floor(331 / 50), 6);
  assert.equal(331 - 47 * 6, 49);
  assert.equal(M.tryQuotient(331, 47, 6).status, 'too-small');
  assert.deepEqual([M.tryQuotient(331, 47, 7).prod, M.tryQuotient(331, 47, 7).rem], [329, 2]);
  for (const lg of ['vi', 'en']) {
    assert.deepEqual(Array.from(p5.items, (it) => nums(it.text[lg])), [[47, 50], [6, 47, 6], [331, 49], [1]]);
    assert.ok(p5.items.every((it) => !nums(it.text[lg]).some((n) => [282, 329, 7].includes(n))), 'no result printed');
    assert.deepEqual(nums(p5.wrongFeedback[lg]), [], 'the hint does not list the steps');
  }

  // a1: 33 r 10 and 32 r 35 both check to 835, only 10 < 25
  const a1 = checkMcq('m4d2-a1', 0);
  assert.equal(a1.kind, 'connect');
  assert.ok(a1.figure && typeof a1.figure.svg === 'string');
  assert.equal(33 * 25 + 10, 835);
  assert.equal(32 * 25 + 35, 835);
  assert.equal(M.checkDiv(835, 25, 33, 10), true);
  assert.equal(M.checkDiv(835, 25, 32, 35), false);
  for (const lg of ['vi', 'en']) assert.equal(a1.options.find((o) => o.correct).text[lg], 'Lan');

  // a2: round-up real-world — 670 ÷ 46 = 14 r 26 -> need 14 + 1 = 15 buses
  assert.equal(Math.floor(670 / 46), 14);
  assert.equal(670 % 46, 26);
  assert.equal(Math.ceil(670 / 46), 15);
  const a2Right = findQ('m4d2-a2').options.find((o) => o.correct).text.vi;
  assert.equal(a2Right, '15 xe buýt');

  // a3: numeric 882 ÷ 21 = 42 km/day
  assert.equal(882 / 21, 42);
  assert.equal(findQ('m4d2-a3').answer, 42);

  // Summary links point to both related lessons
  const linkIds = steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.includes('m3-mul-div'));
  assert.ok(linkIds.includes('m3-muldiv-100000'));
});

test('widget real execution path: button clicks complete all 3 auto tasks via ctx.done (Rules 78, 81)', () => {
  function mkEl(tag) {
    return {
      tagName: String(tag).toUpperCase(),
      attrs: {}, children: [], listeners: {}, style: {}, className: '', disabled: false, _text: '', _inner: '',
      setAttribute(k, v) { this.attrs[k] = String(v); },
      getAttribute(k) { return this.attrs[k]; },
      appendChild(c) { this.children.push(c); return c; },
      removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); },
      addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
      click() { if (!this.disabled) (this.listeners.click || []).forEach((fn) => fn({ target: this })); },
      get firstChild() { return this.children[0] || null; },
      get textContent() { return this._text; },
      set textContent(v) { this._text = String(v); this.children = []; },
      get innerHTML() { return this._inner; },
      set innerHTML(v) { this._inner = String(v); }
    };
  }
  function findAll(root, pred, acc) {
    acc = acc || [];
    if (pred(root)) acc.push(root);
    (root.children || []).forEach((c) => findAll(c, pred, acc));
    return acc;
  }
  const fakeDoc = {
    createElement: mkEl,
    createElementNS: (_, tag) => mkEl(tag),
    createTextNode: (t) => ({ nodeType: 3, textContent: String(t), children: [] }),
    createDocumentFragment: () => mkEl('#frag')
  };

  const vm = require('node:vm');
  const box = { document: fakeDoc, Math, JSON, Date, Object, Array, String, Number };
  box.globalThis = box; box.window = box;
  vm.createContext(box);
  const run = (rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), box, { filename: rel });
  run('js/kl.js');
  run('js/i18n.js');
  run('js/svg.js');
  box.KL.ui = {
    h(spec, attrs, children) {
      const parts = spec.split('.'), el = fakeDoc.createElement(parts[0] || 'div');
      if (parts.length > 1) el.className = parts.slice(1).join(' ');
      if (attrs) Object.keys(attrs).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'text') el.textContent = v;
        else el.setAttribute(k, v);
      });
      if (children != null) (Array.isArray(children) ? children : [children]).forEach((c) => {
        if (c) el.appendChild(typeof c === 'string' ? fakeDoc.createTextNode(c) : c);
      });
      return el;
    },
    bi: (text, tag, cls) => box.KL.i18n.node(text, tag, cls),
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; },
    addStyle() {}
  };
  run('lessons/m4-divide-2digit/widgets.js');

  const host = mkEl('div');
  const doneIds = [];
  const ctx = { done(id) { doneIds.push(id); } };
  const inst = box.KL.widgets['m4-divide-2digit/trial-quotient'](host, ctx);
  assert.equal(typeof inst.destroy, 'function');
  assert.equal(doneIds.length, 0);

  const btnPlus = findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'q-plus')[0];
  const btnMinus = findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'q-minus')[0];
  const presetBtn = (val) => findAll(host, (n) => n.attrs && n.attrs['data-value'] === val)[0];

  const textOf = (n) => (n.children && n.children.length ? n.children.map(textOf).join(' ') : (n.textContent || ''));
  const msg = () => textOf(findAll(host, (n) => n.attrs && n.attrs['data-role'] === 'msg')[0]);
  const pic = () => checkRule91Svg('<svg viewBox="0 0 400 224">' + findAll(host, (n) => n.tagName === 'G' && n.innerHTML)[0].innerHTML + '</svg>', 'drawn').map((t) => t.txt).join(' ');
  assert.match(pic(), /Dư 27 ≥ 27/);
  btnPlus.click();
  assert.match(pic(), /Vừa đúng! Dư 0 < 27/);
  assert.ok(doneIds.includes('t-162-27'));
  // Re-clicking same solved state does not duplicate ctx.done
  btnMinus.click();
  btnPlus.click();
  assert.equal(doneIds.filter((x) => x === 't-162-27').length, 1);

  presetBtn('p192').click();
  assert.match(pic(), /Quá to! Vượt 12/);
  btnPlus.click();   // even farther off: the message must talk about 7, not about the rounded estimate
  assert.match(msg(), /Thử 7: 34 × 7 = 238, lớn hơn 192/);
  assert.match(msg(), /Try 7: 34 × 7 = 238, more than 192/);
  assert.doesNotMatch(msg(), /Làm tròn|Rounding/);
  btnMinus.click();
  btnMinus.click();
  assert.ok(doneIds.includes('t-192-34'));

  presetBtn('p315').click();
  btnPlus.click();
  assert.ok(doneIds.includes('t-315-38'));

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});
