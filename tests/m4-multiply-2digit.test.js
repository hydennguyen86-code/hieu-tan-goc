/* Pure model, proportional area-grid checks, exact digit x-coordinate column alignment checks,
 * recalculated answers, and real-path widget task test for m4-multiply-2digit (Toán 4, Chương trình GDPT 2018 lớp 4). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const { KL } = load({ lessons: ['m4-multiply-2digit'] });
const M = KL.widgets['m4-multiply-2digit/area-grid'].model;
const lesson = KL.lessons['m4-multiply-2digit'];
const steps = lesson.steps;

const whyChecks = steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question);
const allScored = [...steps.practice.questions, ...steps.apply.questions];
const findQ = (id) => [...whyChecks, ...allScored].find((q) => q.id === id);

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

test('pure model: areaParts, mulSteps, estimate match independent arithmetic', () => {
  const cases = [
    [32, 12], [24, 13], [25, 14], [34, 13], [24, 23],
    [36, 23], [42, 15], [28, 14], [49, 21], [47, 13], [37, 22],
    [16, 27], [37, 20], [57, 19], [45, 34], [17, 24], [19, 22]
  ];
  for (const [a, b] of cases) {
    const p = M.areaParts(a, b);
    assert.equal(p.aTens + p.aOnes, a);
    assert.equal(p.bTens + p.bOnes, b);
    assert.equal(p.tt + p.ot + p.to + p.oo, a * b);
    assert.equal(p.p1, a * (b % 10));
    assert.equal(p.p2, a * Math.floor(b / 10) * 10);
    assert.equal(p.p1 + p.p2, a * b);
    assert.equal(p.total, a * b);

    const st = M.mulSteps(a, b);
    assert.equal(st.total, a * b);
    assert.equal(st.p1 + st.p2Value, a * b);
    assert.equal(st.wrongNoShift, st.p1 + st.p2Digits);
    assert.ok(st.wrongNoShift < st.total, 'forgetting shift always underestimates when b >= 10');
  }
  const p57 = M.areaParts(57, 19);
  assert.equal(p57.tt, 500);
  assert.equal(p57.ot, 70);
  assert.equal(p57.to, 450);
  assert.equal(p57.oo, 63);
  assert.equal(p57.total, 1083);

  assert.equal(M.estimate(36, 23), 800);
  assert.equal(M.estimate(48, 23), 1000);
  assert.equal(M.estimate(29, 41), 1200);
  assert.throws(() => M.mulSteps(12, 9));
});

test('area grid SVGs draw every cell strictly proportional to tens and ones', () => {
  const cellRe = /<rect class="area-cell" data-part="(\w+)" data-w="(\d+)" data-h="(\d+)" data-value="(\d+)" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g;
  function checkArea(svg, a, b, label) {
    const cells = [...svg.matchAll(cellRe)].map((m) => ({
      part: m[1], dw: Number(m[2]), dh: Number(m[3]), val: Number(m[4]),
      w: Number(m[7]), h: Number(m[8])
    }));
    assert.equal(cells.length, 4, label + ' has 4 cells');
    const sumVal = cells.reduce((s, c) => s + c.val, 0);
    assert.equal(sumVal, a * b, label + ' cell values sum to product');
    const scaleX = cells[0].w / cells[0].dw;
    const scaleY = cells[0].h / cells[0].dh;
    for (const c of cells) {
      assert.equal(c.dw * c.dh, c.val, `${label} ${c.part}: ${c.dw}*${c.dh} = ${c.val}`);
      assert.ok(Math.abs(c.w / c.dw - scaleX) < 0.08, `${label} ${c.part} width proportional`);
      assert.ok(Math.abs(c.h / c.dh - scaleY) < 0.08, `${label} ${c.part} height proportional`);
    }
  }
  for (const [a, b] of [[24, 13], [25, 14], [34, 13], [24, 23], [36, 23], [57, 19]]) {
    checkArea(M.areaSvg(a, b), a, b, `areaSvg(${a},${b})`);
  }
  const areaItem = steps.why.blocks.filter((b) => b.type === 'chain')[0].items[1];
  checkArea(areaItem.svg, 36, 23, 'lesson chain1 area');
  const p5Fig = findQ('m4x2-p5').figure.svg;
  checkArea(p5Fig, 57, 19, 'lesson p5 area');
  assert.ok(!/>450</.test(p5Fig), 'p5 area grid hides 450 behind ?');
  assert.ok(/>\?</.test(p5Fig), 'p5 area grid draws ?');
  const map = steps.summary.figure.svg;
  checkArea(map, 36, 23, 'summary map area');
  assert.throws(() => checkArea(map.replace('width="24"', 'width="56"'), 36, 23, 'neg'), /proportional/);
});

test('column multiplication SVGs align every digit to exact column x-coordinates and shift p2 left by 1', () => {
  const dgRe = /<text class="dg" data-row="(\w+)" data-col="(\d+)" x="([\d.]+)" y="([\d.]+)"[^>]*>(\d)<\/text>/g;
  const svgs = [];
  (function walk(o) {
    if (!o || typeof o !== 'object') return;
    for (const [k, v] of Object.entries(o)) {
      if (k === 'svg' && typeof v === 'string' && v.includes('class="col-mul"')) svgs.push(v);
      else walk(v);
    }
  })(lesson);
  assert.ok(svgs.length >= 6, 'found column multiplication SVGs: ' + svgs.length);

  for (const svg of svgs) {
    const blocks = svg.split('<g class="col-mul"').slice(1);
    for (const blk of blocks) {
      const meta = /data-a="(\d+)" data-b="(\d+)" data-shift="(\d)"/.exec(blk);
      assert.ok(meta, 'col-mul has metadata');
      const shift = Number(meta[3]);
      const end = blk.indexOf('</g>');
      const slice = end >= 0 ? blk.slice(0, end) : blk;
      const digits = [...slice.matchAll(dgRe)].map((m) => ({
        row: m[1], col: Number(m[2]), x: Number(m[3]), y: Number(m[4]), d: m[5]
      }));
      assert.ok(digits.length >= 4);
      const colXs = new Map();
      for (const dg of digits) {
        if (colXs.has(dg.col)) {
          assert.equal(dg.x, colXs.get(dg.col), `col ${dg.col} misaligned: ${dg.x} vs ${colXs.get(dg.col)}`);
        } else {
          colXs.set(dg.col, dg.x);
        }
      }
      const sortedCols = [...colXs.keys()].sort((a, b) => a - b);
      for (let i = 1; i < sortedCols.length; i++) {
        assert.ok(colXs.get(sortedCols[i]) < colXs.get(sortedCols[i - 1]), 'higher place sits strictly to the left');
      }
      const p2 = digits.filter((d) => d.row === 'p2');
      if (p2.length) {
        const minP2Col = Math.min(...p2.map((d) => d.col));
        assert.equal(minP2Col, shift, `p2 min col ${minP2Col} === shift ${shift}`);
      }
    }
  }
});

test('recalculate every question answer independently', () => {
  assert.equal(lesson.version, 2);
  // Hook: 12 buses × 32 seats = 384 >= 350 -> index 2
  assert.equal(steps.hook.answer, 2);
  assert.equal(32 * 12, 384);
  assert.ok(384 > 350);

  // c1: 42 × 15 = 42 × 10 + 42 × 5 = 630
  assert.equal(42 * 10 + 42 * 5, 42 * 15);
  assert.equal(findQ('m4x2-c1').options.find((o) => o.correct).text.vi, '42 × 10 + 42 × 5');

  // c2: 28 × 14 -> 2nd partial product is 28 × 10 = 280
  assert.equal(28 * 10, 280);
  assert.equal(findQ('m4x2-c2').options.find((o) => o.correct).text.vi, '280');

  // p1: one ticket fewer than 50 x 21 saves one price
  const p1 = checkMcq('m4x2-p1', 0);
  for (const lg of ['vi', 'en']) {
    assert.deepEqual(nums(p1.prompt[lg]).sort((x, y) => x - y), [21, 49, 50, 1050]);
    assert.deepEqual(optNums(p1, lg), [50 * 21 - 49 * 21, 1, 49, 50]);
  }
  assert.equal(50 * 21, 1050);
  assert.ok(nums(p1.explain.vi).includes(49 * 21));

  // p2: find-error 47 x 13: Nam forgets the carry 2 in 47 x 3 (121 instead of 141); the figure must not point at the row
  const p2 = checkMcq('m4x2-p2', 0);
  const noCarry = (4 * 3) * 10 + (7 * 3) % 10;
  assert.equal(noCarry, 121);
  assert.equal(noCarry + 470, 591);
  assert.equal(141 + 470, 47 * 13);
  assert.equal(p2.kind, 'find-error');
  assert.ok(nums(p2.prompt.vi).includes(noCarry + 470));
  assert.ok(nums(p2.explain.vi).includes(47 * 13));
  const rowOf = (svg, row) => [...svg.matchAll(new RegExp('data-row="' + row + '"[^>]*>(\\d)<', 'g'))].map((m) => m[1]).reverse().join('');
  assert.deepEqual(['a', 'b', 'p1', 'p2', 'res'].map((r) => rowOf(p2.figure.svg, r)), ['47', '13', '121', '47', '591']);
  assert.equal(new Set([...p2.figure.svg.matchAll(/<text class="dg"[^>]*fill="([^"]+)"/g)].map((m) => m[1])).size, 1, 'p2 figure: every digit in one colour');
  assert.doesNotMatch(p2.figure.svg, /hi-p/, 'p2 figure: no row framed');
  assert.doesNotMatch(p2.prompt.vi + p2.prompt.en, /lùi|shift/, 'p2 prompt does not rule out an option');

  // p3: numeric 16 × 27 = 432
  assert.equal(16 * 27, 432);
  const p3 = findQ('m4x2-p3');
  assert.equal(p3.answer, 432);
  assert.ok(p3.commonErrors.some((e) => e.value === 392));

  // p4: 37 a box, 2 boxes = 74 -> 22 boxes
  const p4 = checkMcq('m4x2-p4', 0);
  assert.equal(37 * 2, 74);
  for (const lg of ['vi', 'en']) assert.deepEqual(optNums(p4, lg), [37 * 22, 74 + 74, 37 * 20, 37 * 20 + 20]);

  // p5: connect area grid 57 × 19 = (50 + 7) × (10 + 9) -> missing cell 50 × 9 = 450 (zero overlap with widget cells)
  const p5 = findQ('m4x2-p5');
  assert.equal(p5.kind, 'connect');
  assert.ok(p5.figure && typeof p5.figure.svg === 'string');
  assert.equal(50 * 9, 450);
  assert.equal(p5.options.find((o) => o.correct).text.vi, '450');

  // a1: change from 1 600 after 34 tickets at 45; each wrong total comes from one known slip
  const a1 = checkMcq('m4x2-a1', 0);
  const cost = 45 * 34, noShift = 45 * 4 + 45 * 3;
  assert.equal(cost, 1530);
  assert.equal(noShift, 315);
  for (const lg of ['vi', 'en']) {
    assert.deepEqual(nums(a1.prompt[lg]).sort((x, y) => x - y), [34, 45, 1600]);
    assert.deepEqual(optNums(a1, lg), [1600 - cost, 1600 - noShift, 1600 - (cost - 100), cost]);
  }

  // a2: classify 6 invoice estimates
  const a2 = findQ('m4x2-a2');
  assert.equal(a2.type, 'classify');
  assert.equal(38 * 21, 798);
  assert.equal(52 * 19, 988);
  assert.equal(61 * 32, 1952);
  assert.notEqual(48 * 23, 240);
  assert.notEqual(72 * 31, 288);
  assert.notEqual(29 * 41, 11890);
  for (const it of a2.items) for (const lg of ['vi', 'en']) {
    const [x, y, shown] = nums(it.text[lg]);
    assert.equal(it.bucket, x * y === shown ? 'ok' : 'bad', it.text[lg]);
    if (it.bucket === 'bad') assert.ok(shown < M.estimate(x, y) / 2 || shown > M.estimate(x, y) * 2, 'far from the estimate: ' + it.text[lg]);
    assert.ok(nums(it.feedback[lg]).includes(M.estimate(x, y)));
  }
  assert.deepEqual([[48, 23, 240], [72, 31, 288]].map(([x, y]) => M.mulSteps(x, y).wrongNoShift), [240, 288], 'slips are real missing shifts');
  assert.equal(a2.items.filter((i) => i.bucket === 'ok').length, 3);
  assert.equal(a2.items.filter((i) => i.bucket === 'bad').length, 3);

  // a3: compare 17 × 24 = 408 vs 19 × 22 = 418 -> Store B by 10 bottles
  assert.equal(17 * 24, 408);
  assert.equal(19 * 22, 418);
  assert.equal(418 - 408, 10);
  assert.match(findQ('m4x2-a3').options.find((o) => o.correct).text.vi, /B.*10/);

  // Summary links cover both related lessons
  const linkIds = steps.summary.links.map((l) => l.lesson);
  assert.ok(linkIds.includes('m3-muldiv-100000'));
  assert.ok(linkIds.includes('m4-big-numbers'));
});

test('font sizes and viewBox width <= 400 across all lesson and widget SVGs (Rules 21, 77)', () => {
  const svgs = allSvgs(lesson).map((f) => f[1]);
  svgs.push(M.areaSvg(24, 13));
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

test('c2: the arrow points at the second partial product, not at 112', () => {
  const svg = findQ('m4x2-c2').figure.svg;
  const rowY = (row) => Number(new RegExp('data-row="' + row + '"[^>]* y="([\\d.]+)"').exec(svg)[1]) - 9;   // middle of the digits
  const tip = /<path d="M[\d.]+,([\d.]+) L([\d.]+),([\d.]+) M/.exec(svg);
  assert.equal(tip[1], tip[3], 'level arrow');
  const y = Number(tip[3]), box = /class="hi-p2" x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/.exec(svg).slice(1).map(Number);
  assert.ok(Math.abs(y - rowY('p2')) < 4 && Math.abs(y - rowY('p1')) > 25, 'arrow at row 2');
  assert.ok(y > box[1] && y < box[1] + box[3] && Number(tip[2]) > box[0] + box[2], 'arrow ends beside the framed row');
});

test('prompts are short and no answer was printed before its question', () => {
  for (const q of whyChecks) for (const lg of ['vi', 'en']) assert.ok(words(q.prompt[lg]) <= 22, q.id + ' ' + lg + ' ' + words(q.prompt[lg]));
  for (const id of ['m4x2-p1', 'm4x2-p2', 'm4x2-p4', 'm4x2-a1']) for (const lg of ['vi', 'en']) assert.ok(words(findQ(id).prompt[lg]) <= 25, id + ' ' + lg + ' ' + words(findQ(id).prompt[lg]));
  const answers = { 'm4x2-c2': 280, 'm4x2-p1': 1029, 'm4x2-p2': 141, 'm4x2-p3': 432, 'm4x2-p4': 814, 'm4x2-p5': 450, 'm4x2-a1': 1530, 'm4x2-a3': 418 };
  for (const [id, n] of Object.entries(answers)) for (const lg of ['vi', 'en']) {
    const seen = nums(readBefore(id, lg));
    assert.ok(!seen.includes(n), id + ' ' + lg + ': ' + n + ' already seen');
  }
});

test('Rule 91: every lesson figure and every reachable widget picture', () => {
  const figs = allSvgs(lesson);
  assert.ok(figs.length >= 18, 'figures found: ' + figs.length);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  for (let a = M.MIN; a <= M.MAX; a++) for (let b = M.MIN; b <= M.MAX; b++) checkRule91Svg(M.areaSvg(a, b), 'widget ' + a + ' x ' + b);
  const hook = steps.hook.figure.svg;
  for (const part of ['bus', 'students', 'note']) assert.match(hook, new RegExp('data-part="' + part + '"'), 'hook draws the ' + part);
  assert.ok(checkRule91Svg(hook, 'hook').some((t) => t.txt === '× 12' && !t.vi && !t.en), '× 12 stays visible in EN mode');
});

test('Rule 91 validator catches each kind of defect', rule91Negatives);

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
  function findRole(root, role) {
    if (root.attrs && root.attrs['data-role'] === role) return root;
    for (const c of root.children || []) { const r = findRole(c, role); if (r) return r; }
    return null;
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
  run('lessons/m4-multiply-2digit/widgets.js');

  const host = mkEl('div');
  const doneIds = [];
  const ctx = { done(id) { if (!doneIds.includes(id)) doneIds.push(id); } };
  const inst = box.KL.widgets['m4-multiply-2digit/area-grid'](host, ctx);
  assert.equal(typeof inst.destroy, 'function');
  assert.equal(doneIds.length, 0);

  const pic = () => {   // the picture really drawn in the widget
    const g = (function find(n) { if (n.tagName === 'G' && n.innerHTML) return n; for (const c of n.children || []) { const r = find(c); if (r) return r; } return null; })(host);
    return checkRule91Svg('<svg viewBox="0 0 400 248">' + g.innerHTML + '</svg>', 'drawn').map((t) => t.txt).join(' ');
  };
  assert.match(pic(), /24 × 13 = 312/);
  findRole(host, 'a-p1').click();
  findRole(host, 'b-p1').click();
  assert.match(pic(), /25 × 14 = 350/);
  assert.ok(doneIds.includes('t-25-14'));

  findRole(host, 'reset').click();
  findRole(host, 'a-p10').click();
  assert.ok(doneIds.includes('t-34-13'));
  assert.match(pic(), /34 × 13 = 442/);

  findRole(host, 'reset').click();
  findRole(host, 'b-p10').click();
  assert.ok(doneIds.includes('t-24-23'));
  assert.match(pic(), /24 × 23 = 552/);

  assert.deepEqual([...doneIds].sort(), [...steps.explore.tasks.map((t) => t.id)].sort());
});

