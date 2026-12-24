/* Pure model, counted objects and air-flow arrows in the figures, answers, explore tasks,
 * adult-supervision safety checks, and Rule 91 SVG validator + 5 negative self-tests for s4-wind v4. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');

const { KL, ROOT } = load({ lessons: ['s4-wind'] });
const M = KL.widgets['s4-wind/wind-box'].model;
const lesson = KL.lessons['s4-wind'];
const steps = lesson.steps;
const blocks = steps.why.blocks;
const chains = blocks.filter((b) => b.type === 'chain');
const checkOf = (id) => blocks.find((b) => b.type === 'check' && b.question.id === id).question;
const practiceOf = (id) => steps.practice.questions.find((q) => q.id === id);
const plain = (a) => JSON.parse(JSON.stringify(a));
const same = (a, b, msg) => assert.deepStrictEqual(plain(a), plain(b), msg);
const near = (a, b, msg, eps) => assert.ok(Math.abs(a - b) <= (eps == null ? 0.2 : eps), (msg || '') + ' ' + a + ' vs ' + b);

const count = (svg, cls) => (svg.match(new RegExp('class="' + cls + '"', 'g')) || []).length;
const svgOf = (x) => { assert.equal(typeof x?.svg, 'string', 'has an svg'); return x.svg; };
const nums = (s) => (s.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
const tags = (svg, tag, cls) => [...svg.matchAll(new RegExp('<' + tag + ' class="' + cls + '"([^>]*)>', 'g'))].map((m) => m[1]);
const attr = (s, name) => { const m = s.match(new RegExp('(?:^|\\s)' + name + '="([^"]*)"')); return m ? m[1] : null; };
const arrowOf = (s) => { const n = nums(attr(s, 'd')); return { x1: n[0], y1: n[1], x2: n[2], y2: n[3] }; };
const arrowsOf = (svg, cls) => tags(svg, 'path', cls).map(arrowOf);
const flameX = (svg) => { const f = tags(svg, 'path', 'flame'); assert.equal(f.length, 1, 'one flame'); return nums(attr(f[0], 'd'))[0]; };
const chimneyX = (svg, name) => { const r = tags(svg, 'rect', 'chimney chimney-' + name); assert.equal(r.length, 1, 'chimney ' + name); return +attr(r[0], 'x') + +attr(r[0], 'width') / 2; };
const sideOfX = (x) => (Math.abs(x - M.CH_X.left) < 1 ? 'left' : Math.abs(x - M.CH_X.right) < 1 ? 'right' : null);

/* ================= Rule 91 on every figure and widget state: width <= 400; VI >= 21, EN >= 18; text width 0.55 x size x characters;
 * 2 px from the four canvas edges; inside a box at most box width - 16 and 6 px off its sides; no two labels on top of each other in
 * VI, EN or VI+EN mode; nested translate/scale added up; VI/EN lines >= 1.1 x size apart; words that are the same in both languages
 * carry no class (css hides .vi in EN mode); no text over a frame line or a drawn stroke; enough contrast, also for the grey EN line ================= */
const VN = /[ăâđêôơưáàảãạắằẳẵặấầẩẫậéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i;
const SAME_OK = /^(vitamin A|A|B|C|An|OK)$/i;   // words that are spelled alike in both languages
const attrOf = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
const num = (tag, k, d) => { const v = parseFloat(attrOf(tag, k)); return Number.isNaN(v) ? d : v; };
function segment(a, b) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2));
  return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
}
function outline(kind, tag, where) {   // points about every 2 px along the drawn edge
  if (kind === 'line') return segment([num(tag, 'x1', 0), num(tag, 'y1', 0)], [num(tag, 'x2', 0), num(tag, 'y2', 0)]);
  if (kind === 'rect') {
    const x = num(tag, 'x', 0), y = num(tag, 'y', 0), w = num(tag, 'width', 0), h = num(tag, 'height', 0);
    return [[[x, y], [x + w, y]], [[x + w, y], [x + w, y + h]], [[x + w, y + h], [x, y + h]], [[x, y + h], [x, y]]].flatMap((s) => segment(s[0], s[1]));
  }
  if (kind === 'circle' || kind === 'ellipse') {
    const rx = num(tag, kind === 'circle' ? 'r' : 'rx', 0), ry = num(tag, kind === 'circle' ? 'r' : 'ry', 0);
    return Array.from({ length: 72 }, (_, i) => [num(tag, 'cx', 0) + rx * Math.cos(i * Math.PI / 36), num(tag, 'cy', 0) + ry * Math.sin(i * Math.PI / 36)]);
  }
  if (kind === 'polygon' || kind === 'polyline') {
    const p = attrOf(tag, 'points').trim().split(/[\s,]+/).map(Number), q = [];
    for (let i = 0; i < p.length; i += 2) q.push([p[i], p[i + 1]]);
    return q.flatMap((a, i) => (kind === 'polyline' && i === q.length - 1 ? [] : segment(a, q[(i + 1) % q.length])));
  }
  const d = attrOf(tag, 'd'), out = [], T = Array.from({ length: 25 }, (_, i) => i / 24);
  assert.match(d, /^[MLHVQTCAZmlhvqtcaz\d\s.,-]+$/, where + ': unknown path command');
  let at = [0, 0], start = at, ctrl = null;
  for (const c of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const up = c[1].toUpperCase(), rel = c[1] !== up, v = (c[2].match(/-?\d*\.?\d+/g) || []).map(Number);
    if (up === 'Z') { out.push(...segment(at, start)); at = start; continue; }
    const size = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, A: 7 }[up];
    for (let i = 0; i < v.length; i += size) {
      const n = v.slice(i, i + size), o = rel ? at : [0, 0], pt = (k) => [n[k] + o[0], n[k + 1] + o[1]], a = at;
      if (up === 'M' && i === 0) { at = start = pt(0); continue; }
      if (up === 'M' || up === 'L') { at = pt(0); out.push(...segment(a, at)); }
      else if (up === 'H') { at = [n[0] + o[0], a[1]]; out.push(...segment(a, at)); }
      else if (up === 'V') { at = [a[0], n[0] + o[1]]; out.push(...segment(a, at)); }
      else if (up === 'C') { const p = pt(0), q = pt(2); at = pt(4); T.forEach((t) => { const u = 1 - t; out.push([0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * p[k] + 3 * u * t * t * q[k] + t * t * t * at[k])); }); }
      else if (up === 'A') {   // circular arcs only: centre from the two end points
        const e = pt(5), dx = (a[0] - e[0]) / 2, dy = (a[1] - e[1]) / 2, half = Math.hypot(dx, dy), R = Math.max(n[0], half), h = Math.sqrt(Math.max(0, R * R - half * half)) / (half || 1) * (n[3] === n[4] ? -1 : 1);
        assert.equal(n[0], n[1], where + ': only circular arcs are measured');
        const cx = (a[0] + e[0]) / 2 + h * dy, cy = (a[1] + e[1]) / 2 - h * dx, a0 = Math.atan2(a[1] - cy, a[0] - cx); let da = Math.atan2(e[1] - cy, e[0] - cx) - a0;
        if (n[4] && da < 0) da += 2 * Math.PI; if (!n[4] && da > 0) da -= 2 * Math.PI;
        T.forEach((t) => out.push([cx + R * Math.cos(a0 + da * t), cy + R * Math.sin(a0 + da * t)])); at = e;
      } else {
        const p = up === 'Q' ? pt(0) : ctrl ? [2 * a[0] - ctrl[0], 2 * a[1] - ctrl[1]] : a; at = pt(up === 'Q' ? 2 : 0);
        T.forEach((t) => { const u = 1 - t; out.push([0, 1].map((k) => u * u * a[k] + 2 * u * t * p[k] + t * t * at[k])); }); ctrl = p; continue;
      }
      ctrl = null;
    }
  }
  return out;
}
function luminance(hex) {
  const h = hex.replace('#', ''), f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const c = [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a, b) => { const x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /NaN|undefined|&amp;amp;/, where + ': NaN, undefined or double escape');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const shift = (top, tag) => {
    const r = { k: top.k, x: top.x, y: top.y, odd: top.odd, turn: top.turn };
    for (const t of (attrOf(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') { r.x += r.k * v[0]; r.y += r.k * (v[1] || 0); }
      else if (t[1] === 'scale' && (v.length === 1 || v[0] === v[1]) && v[0] > 0) r.k *= v[0];
      else if (t[1] === 'rotate' && !r.turn) { r.turn = [v[0] * Math.PI / 180, r.x + r.k * (v[1] || 0), r.y + r.k * (v[2] || 0)]; r.odd = t[0]; }
      else { r.odd = t[0]; r.turn = 'unknown'; }
    }
    return r;
  };
  const shapes = [], texts = [], stack = [{ k: 1, x: 0, y: 0, bi: 0, odd: '' }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<(rect|line|circle|ellipse|polygon|polyline|path)\b([^>]*?)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const top = stack[stack.length - 1];
    order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push(Object.assign(shift(top, tok[1]), { bi: / class="[^"]*\bbi-svg\b/.test(' ' + tok[1]) ? ++biId : top.bi }));
    else if (tok[2]) {
      const t = shift(top, tok[3]);
      assert.notEqual(t.turn, 'unknown', where + ': shape inside ' + t.odd + ' is not measured');
      const p = outline(tok[2], tok[3], where).map(([x, y]) => [t.x + t.k * x, t.y + t.k * y]).map(([x, y]) => { if (!t.turn) return [x, y]; const [g, cx, cy] = t.turn, c = Math.cos(g), s = Math.sin(g); return [cx + c * (x - cx) - s * (y - cy), cy + s * (x - cx) + c * (y - cy)]; });
      const xs = p.map((v) => v[0]), ys = p.map((v) => v[1]), fill = attrOf(tok[3], 'fill');
      shapes.push({ order, kind: tok[2], p, fill, l: Math.min(...xs), r: Math.max(...xs), t: Math.min(...ys), b: Math.max(...ys),
        solid: !t.turn && ['rect', 'circle'].includes(tok[2]) && /^#/.test(fill || '') && attrOf(tok[3], 'fill-opacity') === null && attrOf(tok[3], 'opacity') === null });
    } else {
      const a = tok[4], t = shift(top, a), txt = tok[5].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[5], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(!t.odd, where + ' "' + txt + '": text inside ' + t.odd + ' is not measured');
      const cls = (attrOf(a, 'class') || '').split(' '), size = t.k * num(a, 'font-size', 0), w = txt.length * 0.55 * size, x = t.x + t.k * num(a, 'x', 0), y = t.y + t.k * num(a, 'y', 0);
      const anchor = attrOf(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ txt, x, y, order, fs: size, w, l, r: l + w, t: y - 0.85 * size, b: y + 0.25 * size, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, fill: attrOf(a, 'fill') || '#1e293b' });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const mine = texts.filter((t) => t.bi === id), v = mine.find((t) => t.vi), e = mine.find((t) => t.en);
    if (mine.length && !v && !e) continue;   // same words for both languages: no class, always visible
    assert.ok(v && e, where + ': bi-svg group without both languages');
    assert.notEqual(v.txt, e.txt, where + ': same text twice');
    assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"');
  }
  const boxes = shapes.filter((r) => r.kind === 'rect' && r.r - r.l > 40 && r.b - r.t > 25 && r.r - r.l < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"';
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(SAME_OK.test(t.txt) || !(VN.test(t.txt) || /[a-zà-ỹ]{2}/i.test(t.txt)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN.test(t.txt), name + ': Vietnamese in EN');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const cy = (t.t + t.b) / 2, cx = (t.l + t.r) / 2;
    const box = boxes.filter((r) => cx >= r.l && cx <= r.r && cy >= r.t && cy <= r.b).sort((a, b) => (a.r - a.l) * (a.b - a.t) - (b.r - b.l) * (b.b - b.t))[0];
    if (box) {
      assert.ok(t.w <= box.r - box.l - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + (box.r - box.l) + ' - 16');
      assert.ok(t.l >= box.l + 6 && t.r <= box.r - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.l + ', ' + box.r + ']');
      assert.ok(t.t >= box.t + 2 && t.b <= box.b - 2, name + ': box top/bottom');
    }
    const under = shapes.filter((s) => s.solid && s.order < t.order && s.l <= t.l && s.r >= t.r && s.t <= t.t && s.b >= t.b).pop();
    const hit = shapes.find((s) => s.order > (under ? under.order : 0) && s.p.some(([x, y]) => x > t.l + 1 && x < t.r - 1 && y > t.t + 1 && y < t.b - 1));
    assert.ok(!hit, name + ': text over a drawn ' + (hit && hit.kind));
    const bg = under ? under.fill : '#f8fafc';
    [[t.fill, 3]].concat(t.en ? [['#64748b', 3.8]] : []).forEach(([c, min]) => assert.ok(contrast(c, bg) >= min, name + ': contrast ' + contrast(c, bg).toFixed(1) + ' of ' + c + ' on ' + bg));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l || b.r <= a.l || a.b <= b.t || b.b <= a.t, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function svgsOf(root) {   // every svg string below the lesson steps, whatever its key path
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
test('Rule 91 checker catches every kind of defect, the top edge included', () => {
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  const box = (x, y, w, h, fill) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || '#fff') + '"/>';
  checkRule91Svg(svg(box(100, 12, 200, 90) + '<g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<line x1="20" y1="50" x2="380" y2="50"/><circle cx="200" cy="50" r="24" fill="#fff"/>' + text(200, 57, '?')), 'pos-backed');
  checkRule91Svg(svg(text(200, 56, 'Vitamin A')), 'pos-same');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<g transform="translate(0 -30)">' + pair(18, 65) + '</g>'), /vertical overflow/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg(box(20, 20, 60, 60) + text(50, 56, '1234')), /- 16/);
  bad(svg(box(20, 20, 100, 60) + text(94, 56, '1234')), /box overflow \[/);
  bad(svg(box(20, 20, 100, 60) + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /not measured/);
  bad(svg(text(200, 56, '1234').replace('font-size="21"', 'font-size="20"')), /font-size 20/);
  bad(svg(pair(17, 65)), /font-size 17/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + text(100, 72, '1234')), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="100" y="70" text-anchor="middle" font-size="21">Đất</text><text class="en" x="100" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg(text(200, 56, 'Mưa')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="56" text-anchor="middle" font-size="21">25 m</text></g>'), /without both languages/);
  bad(svg(pair(18, 65, 'Oxi', 'Oxi')), /same text twice/);
  bad(svg(text(200, 56, '1234') + '<line x1="180" y1="20" x2="220" y2="90"/>'), /over a drawn line/);
  bad(svg('<path d="M150 50 Q200 40 250 50"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg(text(200, 56, '1234') + box(210, 10, 30, 80)), /over a drawn rect/);
  bad(svg(box(10, 10, 300, 100, '#0f172a') + pair(18, 65).replace(/font-size/g, 'fill="#fff" font-size')), /contrast/);
  bad(svg('<path d="M150,50 l80,0 q12,0 12,-8"/>' + text(200, 56, '1234')), /over a drawn path/);
  bad(svg('<g transform="rotate(90 200 50)"><line x1="160" y1="50" x2="240" y2="50"/></g>' + text(200, 56, '1234')), /over a drawn line/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
});

const allSvgs = [];
(function walk(o, p) {
  if (!o || typeof o !== 'object') return;
  if (typeof o.svg === 'string') allSvgs.push({ at: p, svg: o.svg });
  Object.keys(o).forEach((k) => walk(o[k], p + '.' + k));
})(plain(steps), 'steps');

const [picRise, picBoxFlow, picSmoke, picOutdoor] = chains[0].items.map(svgOf);
const [picDry, picSail, picTurbine] = chains[1].items.map(svgOf);
const [pic1, pic2, pic3] = chains[2].items.map(svgOf);
const [, picHouse, picKit, , picBoat] = chains[3].items.map(svgOf);
const picHook = svgOf(steps.hook.figure);
const picCheckB = svgOf(checkOf('c-box').figure);
const picCheckSafe = svgOf(checkOf('c-safe').figure);

test('the lesson v4 validates and has the expected blocks and chains', () => {
  assert.equal(lesson.version, 4);
  same([...KL.validate.lesson(lesson)], []);
  assert.equal(blocks.length, 12);
  same(chains.map((c) => c.items.length), [4, 3, 3, 5]);
  const last = blocks[blocks.length - 1];
  assert.equal(last.type, 'callout'); assert.equal(last.kind, 'warning');
  assert.ok(last.text.vi.includes('người lớn') && last.text.en.includes('adult'));
  assert.ok(/người lớn/i.test(steps.hook.scenario.vi) && steps.hook.scenario.en.includes('adult'));
  assert.ok(/người lớn/i.test(practiceOf('p-ash').prompt.vi) && practiceOf('p-ash').prompt.en.includes('adult'));
});

/* ================= 1. the pure model ================= */
test('flow: warm air rises at the candle chimney, cooler air comes in at the other; null = nothing moves', () => {
  ['left', 'right'].forEach((h) => {
    const f = M.flow(h), o = h === 'left' ? 'right' : 'left';
    assert.equal(f.hot, h); assert.equal(f.up, h); assert.equal(f.down, o);
    assert.equal(f.upName, h === 'left' ? 'A' : 'B'); assert.equal(f.downName, h === 'left' ? 'B' : 'A');
    assert.equal(f.inside, h === 'left' ? 'toLeft' : 'toRight');
    assert.equal(f.moving, true);
  });
  const none = M.flow(null);
  assert.equal(none.hot, null); assert.equal(none.up, null); assert.equal(none.down, null); assert.equal(none.inside, null); assert.equal(none.moving, false);
  assert.equal(M.flow('nonsense').moving, false);
  same(M.CHIMNEY, { left: 'A', right: 'B' });
  assert.ok(M.CH_X.left < M.CH_X.right, 'A is left of B');
});

test('smoke: through at the other chimney, up-fast above the candle, drift without a candle', () => {
  assert.equal(M.smoke('left', 'right'), 'through');
  assert.equal(M.smoke('right', 'left'), 'through');
  assert.equal(M.smoke('left', 'left'), 'up-fast');
  assert.equal(M.smoke('right', 'right'), 'up-fast');
  assert.equal(M.smoke(null, 'left'), 'drift');
  assert.equal(M.smoke(null, 'right'), 'drift');
  assert.ok(M.speed('up-fast') > M.speed('through'));
});

test('route: stays in the 400x270 frame; "through" goes down cold chimney, across to hot one, then up and out', () => {
  ['left', 'right'].forEach((hot) => {
    const inc = hot === 'left' ? 'right' : 'left';
    const pts = plain(M.route(hot, inc));
    pts.forEach((p) => { assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 270); });
    assert.ok(Math.abs(pts[0].x - M.CH_X[inc]) <= 30 && pts[0].y < 60);
    const dirs = [];
    for (let i = 1; i < pts.length; i++) {
      const dx = pts[i].x - pts[i - 1].x, dy = pts[i].y - pts[i - 1].y;
      const d = dy > 0 ? 'down' : dy < 0 ? 'up' : 'across';
      if (d === 'across') assert.equal(Math.sign(dx), Math.sign(M.CH_X[hot] - M.CH_X[inc]));
      if (dirs[dirs.length - 1] !== d) dirs.push(d);
    }
    same(dirs, ['down', 'across', 'up']);
    const end = pts[pts.length - 1];
    near(end.x, M.CH_X[hot], 'exits above the hot chimney', 1);
    assert.ok(end.y < 50);
    assert.ok(Math.max(...pts.map((p) => p.y)) > 120);
  });
  ['left', 'right'].forEach((c) => {
    const pts = plain(M.route(c, c));
    for (let i = 1; i < pts.length; i++) assert.ok(pts[i].y < pts[i - 1].y);
    pts.forEach((p) => assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 270));
    assert.ok(Math.abs(pts[pts.length - 1].x - M.CH_X[c]) <= 40);
  });
  const dr = plain(M.route(null, 'right'));
  assert.ok(dr[dr.length - 1].y < dr[0].y);
  dr.forEach((p) => assert.ok(p.x >= 0 && p.x <= 400 && p.y >= 0 && p.y <= 270));
});

test('arrows: in goes DOWN the cold chimney, across heads for the hot side, out goes UP the hot chimney; right = mirror of left', () => {
  assert.deepEqual(plain(M.arrows(null)), []);
  ['left', 'right'].forEach((hot) => {
    const cold = hot === 'left' ? 'right' : 'left';
    const a = plain(M.arrows(hot));
    same(a.map((x) => x.role), ['in', 'across', 'out']);
    const by = (r) => a.find((x) => x.role === r);
    const i = by('in'), c = by('across'), o = by('out');
    assert.equal(i.x1, M.CH_X[cold]); assert.equal(i.x2, M.CH_X[cold]); assert.ok(i.y2 > i.y1);
    assert.ok(Math.abs(o.x1 - M.CH_X[hot]) < 0.01 && Math.abs(o.x2 - M.CH_X[hot]) < 0.01); assert.ok(o.y2 < o.y1);
    assert.equal(c.y1, c.y2);
    assert.equal(Math.sign(c.x2 - c.x1), Math.sign(M.CH_X[hot] - M.CH_X[cold]));
    assert.ok(Math.min(c.x1, c.x2) > Math.min(M.CH_X.left, M.CH_X.right) - 1 && Math.max(c.x1, c.x2) < Math.max(M.CH_X.left, M.CH_X.right) + 1);
    a.forEach((x) => [x.x1, x.x2].forEach((v) => assert.ok(v >= 0 && v <= 400)));
    a.forEach((x) => [x.y1, x.y2].forEach((v) => assert.ok(v >= 0 && v <= 270)));
  });
  const L = plain(M.arrows('left')), R = plain(M.arrows('right'));
  L.forEach((l, k) => {
    assert.equal(R[k].role, l.role);
    near(R[k].x1, 400 - l.x1, 'x1 mirrored', 0.2); near(R[k].x2, 400 - l.x2, 'x2 mirrored', 0.2);
    assert.equal(R[k].y1, l.y1); assert.equal(R[k].y2, l.y2);
  });
  near(M.CH_X.left, 400 - M.CH_X.right, 'chimneys mirror', 0.01);
});

test('windLevel: clamps and rounds to 0..3; ids, bend, leaves, gusts and flags', () => {
  assert.equal(M.LEVELS, 4);
  same([-5, -1, 0, 0.4, 0.6, 1, 2.4, 3, 7, NaN, undefined].map((n) => M.windLevel(n).n), [0, 0, 0, 0, 1, 1, 2, 3, 3, 0, 0]);
  const ids = ['calm', 'light', 'strong', 'storm'], bend = [0, 6, 18, 34], leaves = [0, 2, 5, 9], gusts = [0, 2, 4, 6];
  for (let n = 0; n <= 3; n++) {
    const L = M.windLevel(n);
    assert.equal(L.id, ids[n]); assert.equal(L.bend, bend[n]); assert.equal(L.leaves, leaves[n]); assert.equal(L.gusts, gusts[n]);
    assert.equal(L.helpful, n === 1);
    assert.equal(L.danger, n >= 2); assert.equal(L.stayIndoors, n === 3); assert.equal(L.storm, n === 3);
    ['label', 'signs', 'advice'].forEach((k) => assert.ok(L[k].vi && L[k].en));
    if (n) { const P = M.windLevel(n - 1); assert.ok(L.bend >= P.bend && L.leaves >= P.leaves && L.gusts >= P.gusts); }
  }
});

test('drawing kit: boxSvg draws two chimneys and, when lit, one flame under the hot chimney', () => {
  ['left', 'right'].forEach((hot) => {
    const s = M.boxSvg(hot, { incense: 'left', arrows: true, smoke: 'trail', labels: true });
    assert.equal(count(s, 'chimney chimney-A'), 1); assert.equal(count(s, 'chimney chimney-B'), 1);
    assert.equal(count(s, 'flame'), 1);
    near(flameX(s), M.CH_X[hot], 'flame under the hot chimney', 0.5);
    near(chimneyX(s, M.CHIMNEY[hot]), M.CH_X[hot], 'chimney centre', 0.5);
    assert.equal(count(s, 'smoke-trail'), 1);
  });
  const unlit = M.boxSvg(null, { candleAt: 'left', incense: 'right', arrows: true, smoke: 'trail' });
  assert.equal(count(unlit, 'flame'), 0); assert.equal(count(unlit, 'flow flow-in') + count(unlit, 'flow flow-across') + count(unlit, 'flow flow-out'), 0);
  [0, 1, 2, 3].forEach((n) => {
    const s = M.sceneSvg(n), L = M.windLevel(n);
    assert.equal(attr(tags(s, 'g', 'tree')[0], 'data-bend'), String(L.bend));
    assert.equal(count(s, 'leaf-fly'), L.leaves); assert.equal(count(s, 'gust'), L.gusts);
    assert.equal(count(s, 'roof-off'), n === 3 ? 1 : 0); assert.equal(count(s, 'branch-down'), n === 3 ? 1 : 0); assert.equal(count(s, 'rain'), n === 3 ? 12 : 0);
  });
  assert.equal(count(M.houseSvg(200, 196), 'tie-rope'), 4); assert.equal(count(M.houseSvg(200, 196), 'sandbag'), 3);
});

/* ================= 2. the drawings ================= */
test('every unscaled box picture: flame under the hot chimney, flow-out goes up there, flow-in goes down the other, data-* equal model.arrows', () => {
  const boxes = allSvgs.filter((x) => x.svg.includes('flow flow-out') && !x.svg.includes('scale('));
  assert.ok(boxes.length >= 4, 'found ' + boxes.length + ' box pictures with arrows');
  boxes.forEach(({ at, svg }) => {
    const fx = flameX(svg), hot = sideOfX(fx);
    assert.ok(hot, at + ': the flame stands under a chimney (x=' + fx + ')');
    const cold = hot === 'left' ? 'right' : 'left';
    const out = arrowsOf(svg, 'flow flow-out'), inn = arrowsOf(svg, 'flow flow-in'), across = arrowsOf(svg, 'flow flow-across');
    assert.equal(out.length, 1, at); assert.equal(inn.length, 1, at); assert.equal(across.length, 1, at);
    near(out[0].x2, fx, at + ' flow-out above the flame', 0.5); near(out[0].x1, fx, at, 0.5);
    assert.ok(out[0].y2 < out[0].y1, at + ' out goes up');
    near(inn[0].x2, M.CH_X[cold], at + ' flow-in at the other chimney', 0.5); near(inn[0].x1, M.CH_X[cold], at, 0.5);
    assert.ok(inn[0].y2 > inn[0].y1, at + ' in goes down');
    assert.equal(Math.sign(across[0].x2 - across[0].x1), Math.sign(M.CH_X[hot] - M.CH_X[cold]), at + ' across toward the hot side');
    M.arrows(hot).forEach((a) => {
      const tag = tags(svg, 'path', 'flow flow-' + a.role)[0];
      ['x1', 'y1', 'x2', 'y2'].forEach((k) => assert.equal(+attr(tag, 'data-' + k), a[k], at + ' ' + a.role + ' data-' + k));
      const d = arrowOf(tag);
      ['x1', 'y1', 'x2', 'y2'].forEach((k) => assert.equal(d[k], a[k], at + ' ' + a.role + ' path ' + k));
    });
  });
});

test('hook: candle under A, incense at B, no arrows; the correct answer is index 0', () => {
  assert.equal(count(picHook, 'flame'), 1);
  near(flameX(picHook), M.CH_X.left, 'candle under A', 0.5);
  const inc = tags(picHook, 'g', 'incense'); assert.equal(inc.length, 1); assert.equal(attr(inc[0], 'data-side'), 'right');
  assert.equal(count(picHook, 'flow flow-in') + count(picHook, 'flow flow-across') + count(picHook, 'flow flow-out'), 0);
  assert.equal(count(picHook, 'smoke-trail'), 0);
  assert.equal(steps.hook.options.length, 3);
  assert.equal(steps.hook.answer, 0);
  assert.equal(M.smoke('left', 'right'), 'through');
  assert.equal(M.flow('left').downName, 'B'); assert.equal(M.flow('left').upName, 'A');
});

test('chain 1, picture 1 (candle on the table): 1 flame, 2 rise arrows up, 2 inflow arrows toward the flame, 5 warm + 6 cool particles', () => {
  const s = picRise, fx = flameX(s);
  assert.equal(count(s, 'flame'), 1);
  const rise = arrowsOf(s, 'rise'), inflow = arrowsOf(s, 'inflow');
  assert.equal(rise.length, 2); assert.equal(inflow.length, 2);
  rise.forEach((a) => { assert.equal(a.x1, a.x2); assert.ok(a.y2 < a.y1); });
  inflow.forEach((a) => {
    assert.equal(a.y1, a.y2);
    assert.ok(Math.abs(a.x2 - fx) < Math.abs(a.x1 - fx));
  });
  same(inflow.map((a) => [a.x1, a.x2]).sort((p, q) => p[0] - q[0]), [[98, 166], [302, 234]]);
  assert.equal(count(s, 'gas warm'), 5); assert.equal(count(s, 'gas cool'), 6);
  const cy = (cls) => [...s.matchAll(new RegExp('class="gas ' + cls + '" cx="[-\\d.]+" cy="([-\\d.]+)"', 'g'))].map((m) => +m[1]);
  assert.ok(Math.max(...cy('warm')) < Math.min(...cy('cool')));
  rise.forEach((a) => assert.ok(a.y1 < 204));
});

test('chain 1: picture 2 shows 3 flow arrows, picture 3 adds the smoke trail (cold B -> hot A); picture 4 is outdoor', () => {
  [picBoxFlow, picSmoke].forEach((s) => { assert.equal(count(s, 'flow flow-in'), 1); assert.equal(count(s, 'flow flow-across'), 1); assert.equal(count(s, 'flow flow-out'), 1); assert.equal(count(s, 'flame'), 1); });
  assert.equal(count(picBoxFlow, 'smoke-trail'), 0); assert.equal(count(picBoxFlow, 'incense'), 0);
  assert.equal(count(picSmoke, 'smoke-trail'), 1); assert.equal(count(picSmoke, 'incense'), 1);
  assert.equal(attr(tags(picSmoke, 'g', 'incense')[0], 'data-side'), 'right');
  const trail = nums(attr(tags(picSmoke, 'path', 'smoke-trail')[0], 'd'));
  same(trail, M.route('left', 'right').flatMap((p) => [p.x, p.y]));

  const rise = arrowsOf(picOutdoor, 'rise'), inflow = arrowsOf(picOutdoor, 'inflow');
  assert.equal(rise.length, 2); assert.equal(inflow.length, 1);
  rise.forEach((a) => { assert.equal(a.x1, a.x2); assert.ok(a.y2 < a.y1); });
  const a = inflow[0];
  assert.equal(a.y1, a.y2); assert.equal(a.x1, 296); assert.equal(a.x2, 186);
  const warmX = rise.map((r) => r.x1), mid = (warmX[0] + warmX[1]) / 2;
  assert.ok(Math.abs(a.x2 - mid) < Math.abs(a.x1 - mid));
  assert.ok(a.y1 > Math.max(...rise.map((r) => r.y2)));
});

test('c-box picture: hot water at B, no flame, incense at A; the correct option is "in at A, out of B" and the model agrees', () => {
  assert.equal(count(picCheckB, 'flame') + count(picCheckB, 'candle'), 0, 'no candle any more');
  const cup = tags(picCheckB, 'g', 'hot-cup'); assert.equal(cup.length, 1);
  near(+attr(cup[0], 'data-x'), M.CH_X.right, 'hot water under B', 0.5);
  assert.equal(count(picCheckB, 'steam'), 1);
  assert.equal(attr(tags(picCheckB, 'g', 'incense')[0], 'data-side'), 'left');
  assert.equal(count(picCheckB, 'flow flow-out'), 0);
  const q = checkOf('c-box');
  assert.equal(q.options.filter((o) => o.correct === true).length, 1);
  const good = q.options.find((o) => o.correct === true);
  assert.match(good.text.en, /\bA\b.*\bB\b/);
  q.options.filter((o) => !o.correct).forEach((o) => assert.ok(!/\bA\b.*\bB\b/.test(o.text.en) || /straight|not/i.test(o.text.en)));
  const f = M.flow('right');
  assert.equal(M.smoke('right', 'left'), 'through');
  assert.equal(f.downName, 'A'); assert.equal(f.upName, 'B');
});

test('chain 2: shirts on the line, a sail, and 7 blades (windmill 4 + turbine 3)', () => {
  assert.equal((picDry.match(/<g transform="rotate\(-22 /g) || []).length, 3);
  assert.equal(count(picDry, 'gust'), 3);
  assert.equal(count(picSail, 'sail'), 1);
  const blades = tags(picTurbine, 'path', 'blade');
  assert.equal(blades.length, 7);
  const ptsOf = (b) => { const n = nums(attr(b, 'd')); return [[n[0], n[1]], [n[2], n[3]], [n[4], n[5]], [n[6], n[7]]]; };
  const angle = (hub, p) => ((Math.atan2(p[1] - hub[1], p[0] - hub[0]) * 180 / Math.PI) % 360 + 360) % 360;
  const wm = blades.slice(0, 4).map((b) => { const p = ptsOf(b); assert.deepEqual(p[0], [114, 96]); return angle([114, 96], p[1]); }).sort((x, y) => x - y);
  for (let i = 0; i < 4; i++) near((wm[(i + 1) % 4] - wm[i] + 360) % 360, 90, 'windmill spacing', 0.6);
  const tb = blades.slice(4).map((b) => { const p = ptsOf(b); assert.deepEqual(p[0], [292, 86]); return angle([292, 86], p[2]); }).sort((x, y) => x - y);
  for (let i = 0; i < 3; i++) near((tb[(i + 1) % 3] - tb[i] + 360) % 360, 120, 'turbine spacing', 0.6);
});

test('chain 3: the three wind scenes (light, strong, storm) match the model', () => {
  [[pic1, 1], [pic2, 2], [pic3, 3]].forEach(([s, n]) => {
    const L = M.windLevel(n);
    assert.equal(attr(tags(s, 'g', 'tree')[0], 'data-bend'), String(L.bend));
    assert.equal(count(s, 'leaf-fly'), L.leaves);
    assert.equal(count(s, 'roof-off'), n === 3 ? 1 : 0); assert.equal(count(s, 'branch-down'), n === 3 ? 1 : 0); assert.equal(count(s, 'rain'), n === 3 ? 12 : 0);
  });
  same([pic1, pic2, pic3].map((s) => +attr(tags(s, 'g', 'tree')[0], 'data-bend')), [6, 18, 34]);
  same([pic1, pic2, pic3].map((s) => count(s, 'leaf-fly')), [2, 5, 9]);
  assert.equal(attr(tags(picCheckSafe, 'g', 'tree')[0], 'data-bend'), '18'); assert.equal(count(picCheckSafe, 'roof-off'), 0);
  assert.equal(count(picCheckSafe, 'leaf-fly'), 5); assert.doesNotMatch(picCheckSafe, /<text/, 'the c-safe scene has no label');
});

test('chain 4: house tied down with 4 ropes and 3 sandbags, 2 water bottles, 2 boats', () => {
  assert.equal(count(picHouse, 'tie-rope'), 4); assert.equal(count(picHouse, 'sandbag'), 3);
  assert.equal(count(picKit, 'bottle'), 2);
  assert.equal(count(picBoat, 'boat'), 2); assert.equal(count(picBoat, 'tie-rope'), 1);
  assert.equal(count(picHouse, 'adult'), 2, 'two adults do the work'); assert.equal(count(picHouse, 'pull-rope'), 1);
  tags(picHouse, 'path', 'tie-rope').forEach((r) => { const n = nums(attr(r, 'd')); assert.ok(n[3] > n[1]); });
  assert.equal(count(svgOf(steps.summary.keyPoints[5]), 'tie-rope'), 4); assert.equal(count(svgOf(steps.summary.keyPoints[5]), 'sandbag'), 3);
  assert.equal(count(svgOf(steps.summary.keyPoints[4]), 'rain'), 12);
});

/* ================= 3. answers ================= */
test('every multiple-choice question has exactly one correct option and feedback for each wrong one', () => {
  const all = [];
  blocks.filter((b) => b.type === 'check').forEach((b) => all.push(b.question));
  steps.practice.questions.forEach((q) => all.push(q));
  steps.apply.questions.forEach((q) => all.push(q));
  const mcq = all.filter((q) => q.type === 'mcq');
  assert.ok(mcq.length >= 9);
  mcq.forEach((q) => {
    assert.equal(q.options.filter((o) => o.correct === true).length, 1, q.id + ' has one correct option');
    q.options.filter((o) => !o.correct).forEach((o) => assert.ok(o.feedback && o.feedback.vi && o.feedback.en, q.id + ' wrong option has feedback'));
  });
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'question ids are unique');
});

test('p-order: four steps in authored order; p-help-harm: 3 helpful and 3 harmful; p-connect is a connect question', () => {
  const o = practiceOf('p-order');
  assert.equal(o.type, 'order'); assert.equal(o.items.length, 4);
  o.items.forEach((it) => assert.ok(it.text.vi && it.text.en));
  assert.match(o.items[0].text.en, /warm/i);
  assert.match(o.items[1].text.en, /rise/i);
  assert.match(o.items[2].text.en, /cooler/i);
  assert.match(o.items[3].text.en, /feather.*towards the heater/i);
  assert.match(o.items[3].text.vi, /lông vũ.*về phía lò/);
  assert.ok(o.wrongFeedback.vi && o.wrongFeedback.en);

  const hh = practiceOf('p-help-harm');
  assert.equal(hh.type, 'classify');
  const ids = hh.buckets.map((b) => b.id);
  same(ids, ['help', 'harm']);
  hh.items.forEach((it) => assert.ok(ids.includes(it.bucket)));
  assert.equal(hh.items.filter((it) => it.bucket === 'help').length, 3);
  assert.equal(hh.items.filter((it) => it.bucket === 'harm').length, 3);

  assert.equal(practiceOf('p-connect').kind, 'connect');
  assert.equal(practiceOf('p-connect').type, 'mcq');
});

test('summary links back to s4-air, has 6 key points; review has 8 cards', () => {
  assert.ok(steps.summary.links.some((l) => l.lesson === 's4-air'));
  steps.summary.links.forEach((l) => assert.ok(l.note.vi && l.note.en));
  assert.equal(steps.summary.keyPoints.length, 6);
  steps.summary.keyPoints.forEach((k) => assert.equal(typeof k.svg, 'string'));
  assert.equal(steps.review.cards.length, 8);
  assert.equal(new Set(steps.review.cards.map((c) => c.id)).size, 8);
});

/* ================= 4. explore tasks ================= */
test('explore tasks match ctx.done calls in widgets.js', () => {
  assert.equal(steps.explore.widget, 's4-wind/wind-box');
  const taskIds = steps.explore.tasks.map((t) => t.id);
  ['light-a', 'light-b', 'no-candle', 'storm'].forEach((id) => assert.ok(taskIds.includes(id), id + ' is a task'));
  assert.equal(new Set(taskIds).size, taskIds.length);
  const src = fs.readFileSync(path.join(ROOT, 'lessons/s4-wind/widgets.js'), 'utf8');
  const done = new Set([...src.matchAll(/ctx\.done\('([^']+)'\)/g)].map((m) => m[1]));
  taskIds.forEach((id) => assert.ok(done.has(id), 'widgets.js ticks ' + id));
  done.forEach((id) => assert.ok(taskIds.includes(id), 'widgets.js ticks only real tasks: ' + id));
});

/* ================= 5. Rule 91 on every figure and widget state ================= */
test('s4-wind: Rule 91 on all lesson figures, all box states and all wind levels', () => {
  const drawn = svgsOf(steps).filter(([, svg]) => !/<image\b/.test(svg));
  assert.ok(drawn.length >= 27, 'drawn figures: ' + drawn.length);
  drawn.forEach(([where, svg]) => checkRule91Svg(svg, where));
  const frame = (inner, h) => '<svg viewBox="0 0 400 ' + h + '">' + inner + '</svg>';
  ['left', 'right', null].forEach((hot) => ['left', 'right'].forEach((inc) => ['left', 'right'].forEach((candleAt) =>
    checkRule91Svg(frame(M.boxSvg(hot, { candleAt, incense: inc, arrows: true, labels: true }), 270), 'box ' + hot + '/' + inc))));
  [0, 1, 2, 3].forEach((n) => checkRule91Svg(frame(M.sceneSvg(n), 220), 'level ' + n));
  [pic1, pic2, pic3].forEach((svg) => assert.match(svg, /class="en" data-en-up="1" style="--en-up:-14px"/, 'EN-only label sits in the middle'));
  const map = steps.summary.figure.svg;
  assert.ok(+map.match(/viewBox="0 0 400 (\d+)"/)[1] <= 430, 'the summary is short enough to be read on a phone');
});

/* ================= 6. nothing gives an answer away; safety ================= */
const QS = blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(steps.practice.questions, steps.apply.questions);
const Q = Object.fromEntries(QS.map((q) => [q.id, q]));
function readBefore(id, lang) {
  const out = []; let stop = false;
  (function walk(v, key) {
    if (stop || v == null) return;
    if (typeof v === 'string') { if (key === 'svg' && !/<image\b/.test(v)) out.push(...checkRule91Svg(v, id).filter((t) => (lang === 'vi' ? !t.en : !t.vi)).map((t) => t.txt)); return; }
    if (typeof v !== 'object') return;
    if (v.id === id) { stop = true; return; }
    if (typeof v[lang] === 'string') { out.push(v[lang]); return; }
    Object.keys(v).forEach((k) => walk(v[k], k));
  })(steps, '');
  assert.ok(stop, id);
  return out.join(' \n ').toLowerCase();
}
test('right options stay first and were never printed before their question', () => {
  const mcq = QS.filter((q) => q.type === 'mcq');
  assert.equal(mcq.length, 9);
  mcq.forEach((q) => {
    same(q.options.map((o) => o.correct === true), [true, false, false], q.id);
    ['vi', 'en'].forEach((lg) => assert.ok(!readBefore(q.id, lg).includes(q.options[0].text[lg].toLowerCase()), q.id + ' ' + lg));
  });
  assert.doesNotMatch(readBefore('a-dry', 'vi'), /hơi nước/); assert.doesNotMatch(readBefore('a-dry', 'en'), /vapour/);
  const before = (lg) => readBefore('p-connect', lg) + Q['p-connect'].figure.alt[lg].toLowerCase();
  assert.doesNotMatch(before('vi'), /không khí mới/); assert.doesNotMatch(before('en'), /fresh air/);
});

test('safety in VI and EN: adults handle fire, hot water and the roof; indoors in a storm', () => {
  const both = (o, vi, en, name) => { assert.match(o.vi, vi, name + ' vi'); assert.match(o.en, en, name + ' en'); };
  both(blocks[blocks.length - 1].text, /Nến, hương, nước nóng, bếp củi: luôn để người lớn làm/, /Candles, incense, hot water and wood stoves: always let an adult do it/, 'warning');
  both(blocks[blocks.length - 1].text, /ở trong nhà cùng người lớn, tránh xa cửa kính/, /stay indoors with an adult, away from glass/, 'storm');
  both(lesson.summary, /Người lớn thắp nến/, /An adult lights a candle/, 'summary');
  both(steps.hook.scenario, /Người lớn thắp nến/, /The adult lights a candle/, 'hook');
  ['c-box', 'p-order', 'p-connect', 'p-ash'].forEach((id) => both(Q[id].prompt, /người lớn/i, /adult/i, id));
  both(chains[3].items[1].text, /Người lớn chằng/, /Adults tie down/, 'house');
  both(Q['a-forecast'].explain, /mái và ngoài sân là của người lớn/, /roof and outside is for adults/, 'a-forecast');
  both(Q['c-safe'].explain, /chỗ chắc chắn gần nhất, có người lớn/, /nearest sturdy building with an adult/, 'c-safe');
  both(Q['a-glass'].explain, /Ở trong nhà tới khi có tin bão tan/, /Stay in until the news says it is over/, 'a-glass');
  both(steps.apply.mission, /cùng người lớn.*Không làm khi có gió mạnh hay bão/, /with an adult.*Do not do this in a strong wind or a storm/, 'mission');
});
