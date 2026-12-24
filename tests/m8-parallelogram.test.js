'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const load = require('./helpers').load;

const ID = 'm8-parallelogram';
const PLAY = [
  ['shear', /Kéo lệch cạnh trên AB/, (w) => w.drag(5)],
  ['trap', /"Hình thang cân \(bẫy\)"/, (w) => w.click(/^Hình thang cân \(bẫy\)$/)],
  ['rect', /"Hình bình hành góc vuông"/, (w) => w.click(/^Hình bình hành góc vuông$/)]
];
/* numbers each question gives and the result it asks for */
const NUMBERS = {
  'm8pa-c1': { given: ['70°'], result: ['110°'] },
  'm8pa-p1': { given: ['9cm', '6cm'], result: ['30cm'] },
  'm8pa-p2': { given: ['6cm', '10cm', '5cm'], result: [] },
  'm8pa-p3': { given: ['15°'], result: [] },
  'm8pa-p4': { given: ['75°', '105°'], result: [] },
  'm8pa-p5': { given: [], result: [] },
  'm8pa-p6': { given: ['8cm', '10cm', '20cm'], result: ['7cm'] },
  'm8pa-a1': { given: ['30cm', '12cm', '32cm'], result: [] },
  'm8pa-a2': { given: ['25cm', '18cm'], result: ['50cm', '36cm'] }
};
const ALLOWED = {};

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /(?:Δ?\b[A-Z]{1,4}\b|\bcm\b)/g;   // names of points, sides, shapes and units: the same in both languages
function mul91(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
function pathPoints91(d) {   // absolute and relative M L H V Q C A Z, one point every few px
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'path number in ' + d); return v; };
  const go = (f, len) => { const k = Math.max(2, Math.ceil(len / 2)); for (let j = 1; j <= k; j++) sub.push(f(j / k)); };
  const lineTo = (a, b) => { const p = x, q = y; go((t) => [p + (a - p) * t, q + (b - q) * t], Math.hypot(a - p, b - q)); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') lineTo(ox + n(), oy + n());
    else if (C === 'H') lineTo(ox + n(), y);
    else if (C === 'V') lineTo(x, oy + n());
    else if (C === 'Z') { lineTo(sx, sy); c = ''; }
    else if (C === 'Q' || C === 'C') {
      const p = [[x, y]]; for (let j = 0; j < (C === 'Q' ? 2 : 3); j++) p.push([ox + n(), oy + n()]);
      const at = (t) => { let r = p; while (r.length > 1) r = r.slice(1).map((b, j) => [r[j][0] + (b[0] - r[j][0]) * t, r[j][1] + (b[1] - r[j][1]) * t]); return r[0]; };
      go(at, p.slice(1).reduce((s, b, j) => s + Math.hypot(b[0] - p[j][0], b[1] - p[j][1]), 0)); [x, y] = p[p.length - 1];
    } else if (C === 'A') {   // circular arcs only
      let r = n(); const r2 = n(); n(); const large = n(), sweep = n(), a = ox + n(), b = oy + n(), h = Math.hypot(a - x, b - y) / 2;
      assert.ok(Math.abs(r - r2) < 0.01, 'only circular arcs are measured: ' + d); r = Math.max(r, h);
      const s = (large !== sweep ? 1 : -1) * Math.sqrt(Math.max(0, r * r - h * h)) / (h || 1), cx = (x + a) / 2 - s * (b - y) / 2, cy = (y + b) / 2 + s * (a - x) / 2;
      const t0 = Math.atan2(y - cy, x - cx); let dt = Math.atan2(b - cy, a - cx) - t0; if (sweep && dt < 0) dt += 2 * Math.PI; if (!sweep && dt > 0) dt -= 2 * Math.PI;
      go((t) => [cx + r * Math.cos(t0 + dt * t), cy + r * Math.sin(t0 + dt * t)], Math.abs(dt) * r); x = a; y = b;
    } else assert.fail('path command ' + c + ' in ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
function inside91(p, poly) { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; }
function dark91(fill) { const m = /^#([0-9a-f]{6})$/i.exec(fill || ''); if (!m) return false; const v = parseInt(m[1], 16); return (0.299 * (v >> 16) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) < 150; }
function checkRule91Svg(svg, where) {
  const vb = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  assert.ok(vb, where + ': missing viewBox');
  const W = +vb[1], H = +vb[2];
  assert.doesNotMatch(svg, /&amp;amp;/, where + ': contains &amp;amp;');
  assert.ok(W <= 400, where + ': viewBox width ' + W + ' > 400');
  const attr = (tag, k) => { const x = tag.match(new RegExp('(?:^|\\s)' + k + '="([^"]*)"')); return x ? x[1] : null; };
  const num = (tag, k, d) => { const v = parseFloat(attr(tag, k)); return Number.isNaN(v) ? d : v; };
  const shift = (m, tag) => {
    for (const t of (attr(tag, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number), a = v[0] * Math.PI / 180;
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (t[1] === 'rotate') m = mul91(mul91(mul91(m, [1, 0, 0, 1, v[1] || 0, v[2] || 0]), [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), [1, 0, 0, 1, -(v[1] || 0), -(v[2] || 0)]);
      else assert.fail(where + ': transform ' + t[0] + ' is not measured');
    }
    return m;
  };
  const rects = [], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { stack.pop(); assert.ok(stack.length, where + ': extra </g>'); }
    else if (tok[1] !== undefined) stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi });
    else if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), g = (k, d) => num(a, k, d === undefined ? 0 : d);
      let subs;
      if (tok[4] === 'rect') {
        const x = g('x'), y = g('y'), w = g('width'), h = g('height');
        subs = pathPoints91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z');
        if (!m[1] && !m[2] && m[0] > 0 && m[3] > 0) rects.push({ x: m[4] + m[0] * x, y: m[5] + m[3] * y, w: m[0] * w, h: m[3] * h });
        if (m[0] * w >= W - 1) continue;
      } else if (tok[4] === 'line') subs = pathPoints91('M' + g('x1') + ',' + g('y1') + ' L' + g('x2') + ',' + g('y2'));
      else if (tok[4] === 'path') subs = pathPoints91(attr(a, 'd'));
      else if (tok[4] === 'polygon' || tok[4] === 'polyline') subs = pathPoints91('M' + attr(a, 'points').trim() + (tok[4] === 'polygon' ? ' Z' : ''));
      else { const rx = g('rx', g('r')), ry = g('ry', g('r')); subs = [Array.from({ length: 73 }, (_, i) => [g('cx') + rx * Math.cos(i * Math.PI / 36), g('cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      subs.forEach((s) => s.forEach((p) => assert.ok(p[0] >= -1 && p[0] <= W + 1 && p[1] >= -1 && p[1] <= H + 1, where + ': drawing leaves the canvas at ' + p.map(Math.round))));
      const fill = attr(a, 'fill') || (tok[4] === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, fill, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 });
    } else {
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      assert.doesNotMatch(tok[3], /<tspan/, where + ': tspan is not measured');
      if (!txt) continue;
      assert.ok(Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && k > 0 && Math.abs(k - m[3]) < 1e-9, where + ' "' + txt + '": text inside a turned group is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = [...txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '')].length * 0.55 * fs, x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
      const anchor = attr(a, 'text-anchor') || 'start', l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
      texts.push({ order, txt, x, y, fs, w, l, r: l + w, t: y - 0.76 * fs, b: y + 0.2 * fs, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi, rim: /paint-order="stroke"/.test(a) });
    }
  }
  assert.equal(stack.length, 1, where + ': missing </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    assert.ok((v && e) || all.every((t) => !t.vi && !t.en), where + ': "vi" label without its "en" partner "' + all[0].txt + '"');
    if (v) { assert.notEqual(v.txt, e.txt, where + ': same words, needs no class'); assert.ok(e.y - v.y >= 1.1 * v.fs - 1e-6, where + ': VI-EN gap ' + (e.y - v.y) + ' "' + e.txt + '"'); }
  }
  const boxes = rects.filter((r) => r.w > 40 && r.h > 25 && r.w < W - 1);
  texts.forEach((t) => {
    const name = where + ' "' + t.txt + '"', plain = t.txt.replace(NAMES91, '');
    assert.ok(t.fs >= (t.en ? 18 : 21) - 1e-6, name + ': font-size ' + t.fs);
    assert.ok(t.vi || t.en ? t.bi : true, name + ': vi/en class outside bi-svg');
    if (!t.vi && !t.en) assert.ok(!(VN91.test(plain) || /\d,\d/.test(plain) || /[a-zà-ỹ]{2}/i.test(plain)), name + ': no vi/en class');
    if (t.en) assert.ok(!VN91.test(t.txt) && !/\d,\d(?!\d\d)/.test(t.txt), name + ': Vietnamese or decimal comma in EN');
    if (t.vi) assert.ok(!/\d\.\d(?!\d\d)/.test(t.txt), name + ': decimal point in VI');
    assert.ok(t.l >= 2 && t.r <= W - 2, name + ': canvas overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + ']');
    assert.ok(t.t >= 2 && t.b <= H - 2, name + ': vertical overflow y=' + t.y);
    const box = boxes.filter((r) => t.x >= r.x && t.x <= r.x + r.w && t.y >= r.y && t.y <= r.y + r.h).sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (box) {
      assert.ok(t.w <= box.w - 16 + 1e-6, name + ': box overflow, ' + t.w.toFixed(1) + ' > ' + box.w + ' - 16');
      assert.ok(t.l >= box.x + 6 && t.r <= box.x + box.w - 6, name + ': box overflow [' + t.l.toFixed(1) + ', ' + t.r.toFixed(1) + '] in [' + box.x + ', ' + (box.x + box.w) + ']');
      assert.ok(t.t >= box.y + 2 && t.b <= box.y + box.h - 2, name + ': box top/bottom');
    }
    const mid = [(t.l + t.r) / 2, t.y - 0.35 * t.fs], under = shapes.filter((s) => s.solid && s.order < t.order && s.subs.some((p) => inside91(mid, p))).pop();
    if (t.en && under) assert.ok(!dark91(under.fill), name + ': English on a dark shape ' + under.fill);
    if (!t.rim) shapes.forEach((s) => s.subs.forEach((sub) => sub.forEach((p) => {
      if (p[0] <= t.l + 1 || p[0] >= t.r - 1 || p[1] <= t.y - 0.7 * t.fs || p[1] >= t.y) return;
      const hidden = shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q)));
      assert.ok(hidden, name + ': an outline runs through the label at ' + p.map(Math.round));
    })));
  });
  const modes = { vi: (t) => !t.en, en: (t) => !t.vi, both: () => true };
  for (const m of Object.keys(modes)) {
    const on = texts.filter(modes[m]);
    on.forEach((a, i) => on.slice(i + 1).forEach((b) => assert.ok(a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t + 1 || b.b <= a.t + 1, where + ' (' + m + '): label overlap "' + a.txt + '" x "' + b.txt + '"')));
  }
  return texts;
}
function allSvgs91(root) {   // every svg string below the lesson steps, whatever its key path (block figures, cards, games and open question too)
  const figs = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    for (const [k, c] of Object.entries(v)) {
      if (typeof c === 'string' && c.startsWith('<svg')) figs.push([trail + '.' + k, c]); else walk(c, trail + '.' + ((c && c.id) || k));
    }
  })(root, 'steps');
  return figs;
}
const enTexts91 = (svg) => checkRule91Svg(svg, 'en').filter((t) => !t.vi).map((t) => t.txt);
function rule91Negatives() {   // at least one failing picture per kind of defect
  const svg = (inner, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + inner + '</svg>';
  const text = (x, y, s, extra) => '<text x="' + x + '" y="' + y + '" ' + (extra || 'text-anchor="middle"') + ' font-size="21">' + s + '</text>';
  const pair = (enSize, enY, vi, en) => '<g class="bi-svg"><text class="vi" x="100" y="40" text-anchor="middle" font-size="21">' + (vi || 'Nước') + '</text><text class="en" x="100" y="' + enY + '" text-anchor="middle" font-size="' + enSize + '">' + (en || 'Water') + '</text></g>';
  checkRule91Svg(svg('<rect x="100" y="12" width="200" height="90" fill="#ffffff"/><g transform="translate(100 10)">' + pair(18, 65) + '</g>'), 'pos');
  checkRule91Svg(svg('<g transform="translate(90 20) rotate(20) scale(-1 1)"><rect width="60" height="60"/></g>' + text(300, 56, '1234')), 'pos-turned-drawing');
  checkRule91Svg(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '18°', 'text-anchor="middle" paint-order="stroke"')), 'pos-rim');
  checkRule91Svg(svg('<g class="bi-svg">' + text(200, 56, '95%') + '</g>'), 'pos-same-words');
  const bad = (s, re) => assert.throws(() => checkRule91Svg(s, 'neg'), re);
  bad(svg(text(385, 56, '1234')), /canvas overflow/);
  bad(svg(text(15, 56, '1234')), /canvas overflow/);
  bad(svg(text(30, 56, '1234', 'text-anchor="end"')), /canvas overflow/);
  bad(svg(text(200, 14, '1234')), /vertical overflow/);
  bad(svg(text(200, 117, '1234')), /vertical overflow/);
  bad(svg('<rect x="20" y="20" width="60" height="60"/>' + text(50, 56, '1234')), /- 16/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(100, 56, '1234')), /box overflow \[/);
  bad(svg('<rect x="20" y="20" width="100" height="60"/>' + text(70, 78, '1234')), /box top\/bottom/);
  bad(svg('<g transform="translate(180 0)"><g transform="translate(190 0)">' + text(5, 56, '1234', 'text-anchor="start"') + '</g></g>'), /canvas overflow/);
  bad(svg('<g transform="scale(0.8)">' + text(200, 56, '1234') + '</g>'), /font-size/);
  bad(svg('<g transform="rotate(20)">' + text(200, 56, '1234') + '</g>'), /turned group/);
  bad(svg('<g transform="scale(-1 1)">' + text(-200, 56, '1234') + '</g>'), /turned group/);
  bad(svg(text(200, 56, '1234') + text(220, 62, '5678')), /\(vi\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="300" y="40" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="68" text-anchor="middle" font-size="18">Soil</text></g>'), /\(en\): label overlap/);
  bad(svg(pair(18, 65) + '<g class="bi-svg"><text class="vi" x="110" y="66" text-anchor="middle" font-size="21">Đất</text><text class="en" x="110" y="100" text-anchor="middle" font-size="18">Soil</text></g>'), /\(both\): label overlap/);
  bad(svg('<line x1="10" y1="50" x2="390" y2="50"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="200" cy="80" r="30" fill="#ffffff"/>' + text(200, 56, '1234')), /outline runs through/);
  bad(svg('<circle cx="390" cy="60" r="30"/>'), /leaves the canvas/);
  bad(svg('<rect x="20" y="10" width="200" height="90" fill="#15803d"/>' + pair(18, 65)), /English on a dark shape/);
  bad(svg(pair(16, 65)), /font-size 16/);
  bad(svg(pair(18, 60)), /VI-EN gap/);
  bad(svg(text(200, 56, 'Mưa nhiều')), /no vi\/en class/);
  bad(svg(text(200, 56, '2,5 kg')), /no vi\/en class/);
  bad(svg('<g class="bi-svg"><text class="vi" x="200" y="40" text-anchor="middle" font-size="21">95%</text></g>'), /without its "en" partner/);
  bad(svg(pair(18, 65, '95%', '95%')), /same words/);
  bad(svg(pair(18, 65, '2,5 kg', '2,5 kg nước')), /Vietnamese or decimal comma in EN/);
  bad(svg(pair(18, 65, '2.5 kg', '2.5 kg of water')), /decimal point in VI/);
  bad(svg(text(200, 56, '1234'), 480), /width 480/);
  bad(svg(text(200, 56, '1 &amp;amp; 2')), /amp/);
  bad(svg(pair(18, 65) + text(100, 44, 'AB')), /label overlap/);
  bad(svg('<text class="vi" x="200" y="56" text-anchor="middle" font-size="21">AB // CD</text>'), /outside bi-svg/);
  bad(svg(text(200, 56, '1234').replace('21', '19')), /font-size 19/);
  bad(svg('<polygon points="40,50 360,50 360,100"/>' + text(200, 56, 'ABC')), /outline runs through/);
}

/* ================= Real events. ui.h below follows js/components.js exactly: any key that starts with "on" is listened to with
 * addEventListener(k.slice(2)), so a key written with a capital ("onClick") listens to an event that never happens ================= */
class El {
  constructor(tag) { this.tag = tag; this.attrs = {}; this.children = []; this.listeners = {}; this.parent = null; this.value = ''; this.disabled = false; this.innerHTML = ''; this.text = ''; }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'value') this.value = String(v); if (k === 'disabled') this.disabled = true; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  removeAttribute(k) { delete this.attrs[k]; if (k === 'disabled') this.disabled = false; }
  addEventListener(k, f) { (this.listeners[k] = this.listeners[k] || []).push(f); }
  appendChild(c) { if (c.parent) c.parent.removeChild(c); this.children.push(c); c.parent = this; return c; }
  removeChild(c) { this.children = this.children.filter((x) => x !== c); c.parent = null; return c; }
  get firstChild() { return this.children[0] || null; }
  dispatch(k) { if (!this.disabled) (this.listeners[k] || []).forEach((f) => f({ type: k, target: this, currentTarget: this })); }
  all(p, o) { o = o || []; if (p(this)) o.push(this); this.children.forEach((c) => c.all(p, o)); return o; }
  words(lang) { if ((this.attrs.class || '').split(' ').includes(lang === 'vi' ? 'en' : 'vi')) return ''; return this.text + this.children.map((c) => c.words(lang)).join(''); }
}
function fakeUi() {
  const word = (s) => { const e = new El('#text'); e.text = String(s); return e; };
  const add = (el, c) => { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach((x) => add(el, x)); else el.appendChild(typeof c === 'string' ? word(c) : c); };
  return {
    h(spec, attrs, children) {
      const p = spec.split('.'), el = new El(p[0] || 'div');
      if (p.length > 1) el.setAttribute('class', p.slice(1).join(' '));
      Object.keys(attrs || {}).forEach((k) => {
        const v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'text') el.text = v;
        else el.setAttribute(k, v === true ? '' : v);
      });
      add(el, children);
      return el;
    },
    bi(b) { const e = new El('span'); ['vi', 'en'].forEach((l) => { const s = new El('span'); s.setAttribute('class', l); s.appendChild(word(b[l])); e.appendChild(s); }); return e; },
    clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }
  };
}
const widgetSource = () => fs.readFileSync(path.join(__dirname, '..', 'lessons', ID, 'widgets.js'), 'utf8');
/** Mounts the widget; `change` rewrites its source first (used for the broken copies). */
function mount(change) {
  const env = load({ lessons: [ID] }), KL = env.KL;
  if (change) {
    const name = KL.lessons[ID].steps.explore.widget, text = change(widgetSource());
    assert.notEqual(text, widgetSource(), 'the broken copy is different');
    delete KL.widgets[name];   // KL keeps the first widget registered under a name
    vm.runInContext(text, env.ctx);
  }
  KL.ui = fakeUi();
  const host = new El('div'), done = [];
  KL.widgets[KL.lessons[ID].steps.explore.widget](host, { done: (t) => done.push(t) });
  const w = {
    host, done, KL, lesson: KL.lessons[ID],
    buttons: () => host.all((e) => e.tag === 'button'),
    slider: () => host.all((e) => e.tag === 'input')[0],
    button(re) { const b = w.buttons().find((x) => re.test(x.words('vi'))); assert.ok(b, 'button ' + re); return b; },
    click(re) { w.button(re).dispatch('click'); },
    drag(v) { const s = w.slider(); s.value = String(v); s.dispatch('input'); },
    svg: () => host.all((e) => /<svg/.test(e.innerHTML))[0].innerHTML,
    words: (l) => host.all((e) => /wk-(value|msg)/.test(e.attrs.class || '')).map((e) => e.words(l)).join(' ')
  };
  return w;
}
/** Plays every task the way its own text says, with real click / input events. PLAY = [[task id, words the task must contain, action]]. */
function playAll(change) {
  const w = mount(change), tasks = w.lesson.steps.explore.tasks;
  assert.deepEqual(w.done, [], 'nothing is done on opening');
  assert.deepEqual(Array.from(tasks, (t) => t.id), PLAY.map((p) => p[0]));
  const slider = w.slider(), buttons = w.buttons();
  PLAY.forEach(([id, words, act], i) => {
    assert.ok(tasks[i].auto === true && words.test(tasks[i].text.vi), id + ': the task names the control');
    assert.ok(!w.done.includes(id), id + ' waits for its own action');
    act(w); act(w);
    assert.equal(w.done.filter((d) => d === id).length, 1, id + ' is reported once');
  });
  assert.equal(w.slider(), slider, 'the slider is never replaced');
  buttons.forEach((b, i) => { assert.equal(w.buttons()[i], b, 'buttons are never replaced'); assert.ok(b.parent, 'still on the page'); });
  return w;
}
/** Every state the pupil can reach: [name, svg, words vi, words en]. */
function allStates() {
  const w = mount(), out = [], seen = new Set();
  const keep = (name) => { const s = [name, w.svg(), w.words('vi'), w.words('en')]; const look = s.slice(1).join(); if (!seen.has(look)) { seen.add(look); out.push(s); } };
  keep('open');
  const sweep = (name) => { const s = w.slider(); if (!s || s.disabled) return; const back = s.value; for (let v = +s.attrs.min; v <= +s.attrs.max; v += +s.attrs.step) { w.drag(v); keep(name + ' ' + v); } w.drag(back); };
  sweep('open');
  for (let round = 0; round < 2; round++) w.buttons().forEach((b, i) => { b.dispatch('click'); keep('button ' + i + ' round ' + round); sweep('button ' + i); });
  return out;
}

/* ================= No set of numbers, result or answer sentence may have been solved or shown earlier in the lesson ================= */
const svgWords = (s) => [...String(s || '').matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].filter((m) => !/class="en"/.test(m[1])).map((m) => m[2]).join(' ; ');
const tokens = (s) => new Set([...String(s).replace(/(?:Định lí|Toán|Grade|lớp|Bài) \d+|\b4 (?:góc|cạnh|đỉnh|angles|sides)/g, '').matchAll(/(\d+(?:[.,]\d+)?)\s*(°|cm\b)?/g)].map((m) => m[1].replace(',', '.') + (m[2] || '')));
const GENERIC = new Set(['90°', '180°', '360°', '1', '2', '3', '4']);
const questionWords = (q) => [q.prompt.vi, svgWords(q.figure && q.figure.svg)].concat((q.options || []).map((o) => o.text.vi + ' ; ' + o.feedback.vi), q.explain.vi, q.model ? q.model.vi : [], (q.points || []).map((p) => p.vi)).join(' ; ');
function timeline(lesson, states) {
  const st = lesson.steps, out = [];
  const say = (where, ...t) => out.push({ where, words: t.join(' ; ') });
  say('hook', st.hook.scenario.vi, st.hook.prompt.vi, svgWords(st.hook.figure.svg), ...Array.from(st.hook.options, (o) => o.text.vi), st.hook.reveal.vi);
  say('tasks', st.explore.intro.vi, ...Array.from(st.explore.tasks, (t) => t.text.vi));
  states.forEach((s) => say('widget ' + s[0], s[2], svgWords(s[1])));
  st.why.blocks.forEach((b) => {
    if (b.type === 'chain') b.items.forEach((it, i) => say('chain ' + (i + 1), it.text.vi, svgWords(it.svg), it.alt.vi));
    else if (b.type === 'callout') say('callout', b.text.vi);
    else out.push({ where: b.question.id, words: questionWords(b.question), q: b.question });
  });
  say('summary', svgWords(st.summary.figure.svg), ...Array.from(st.summary.keyPoints, (k) => k.text.vi), ...Array.from(st.summary.links, (l) => l.note.vi));
  st.practice.questions.concat(st.apply.questions).forEach((q) => out.push({ where: q.id, words: questionWords(q), q }));
  return out;
}
const flat = (s) => String(s).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}°≠⊥=/]+/gu, ' ').trim();
/** NUMBERS = { id: { given, result } }; ALLOWED = { 'id|where|value': reason }. Returns the list of repeats. */
function repeats(line, spec, allowed) {
  const bad = [];
  line.forEach((e, i) => {
    if (!e.q) return;
    const sp = spec[e.where], right = (e.q.options || []).find((o) => o.correct);
    line.slice(0, i).forEach((old) => {
      const had = tokens(old.words);
      if (sp.given.length && sp.given.every((g) => had.has(g))) bad.push(e.where + ': numbers ' + sp.given + ' already in ' + old.where);
      sp.result.forEach((r) => { if (had.has(r) && !(allowed[e.where + '|' + old.where + '|' + r])) bad.push(e.where + ': result ' + r + ' already in ' + old.where); });
      if (right && flat(right.text.vi).length > 14 && flat(old.words).includes(flat(right.text.vi))) bad.push(e.where + ': answer sentence already in ' + old.where);
    });
  });
  return bad;
}
function checkNoRepeat(spec, allowed) {
  const w = mount(), line = timeline(w.lesson, allStates()), qs = line.filter((e) => e.q);
  assert.deepEqual(qs.map((e) => e.where).sort(), Object.keys(spec).sort(), 'every question has its numbers listed');
  qs.forEach((e) => {
    const sp = spec[e.where], shown = [...tokens(e.q.prompt.vi + ' ; ' + svgWords(e.q.figure && e.q.figure.svg))].filter((t) => !GENERIC.has(t));
    assert.deepEqual(shown.sort(), sp.given.filter((g) => !GENERIC.has(g) && !(sp.inOptions || []).includes(g)).sort(), e.where + ': numbers in the prompt and figure');
    const all = tokens(e.words); sp.given.concat(sp.result).forEach((g) => assert.ok(all.has(g), e.where + ' really uses ' + g));
  });
  assert.deepEqual(repeats(line, spec, allowed), []);
  /* a copy that shows a result, a number set or an answer too early must be caught */
  const q = qs.find((e) => spec[e.where].result.length && e.q.options), r = q.q.options.find((o) => o.correct).text.vi;
  assert.ok(repeats([{ where: 'early', words: 'x = ' + spec[q.where].result[0] }].concat(line), spec, allowed).length > 0, 'an early result is caught');
  assert.ok(repeats([{ where: 'early', words: spec[q.where].given.join(' ; ') }].concat(line), spec, allowed).length > 0, 'an early number set is caught');
  assert.ok(flat(r).length <= 14 || repeats([{ where: 'early', words: r }].concat(line), spec, allowed).length > 0, 'an early answer sentence is caught');
}
/** VI and EN tell the same numbers. */
function checkSameNumbers(lesson) {
  const st = lesson.steps, pairs = [];
  (function walk(v, trail) { if (!v || typeof v !== 'object') return; if (typeof v.vi === 'string' && typeof v.en === 'string') pairs.push([trail, v]); else Object.keys(v).forEach((k) => walk(v[k], trail + '.' + ((v[k] && v[k].id) || k))); })({ why: st.why, practice: st.practice, apply: st.apply, review: st.review }, '');
  assert.ok(pairs.length > 60);
  pairs.forEach(([where, b]) => {
    const n = (s) => [...tokens(s)].filter((t) => !GENERIC.has(t) && !/^[14]$/.test(t)).sort().join(' ');
    assert.equal(n(b.vi), n(b.en), where + ': ' + b.vi + ' | ' + b.en);
  });
}

/* ================= Geometry read back from the drawings ================= */
const polygons = (svg) => [...svg.matchAll(/<polygon points="([^"]+)"/g)].map((m) => m[1].trim().split(/\s+/).map((s) => { const p = s.split(',').map(Number); return { x: p[0], y: p[1] }; }));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b);
const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angle = (p, at, q) => { const u = [p.x - at.x, p.y - at.y], v = [q.x - at.x, q.y - at.y]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180 / Math.PI; };
/** The four corners in the order of `names`: each letter must stand next to its own corner. */
function corners(svg, names, index, dx) {
  const poly = polygons(svg)[index || 0], letters = checkRule91Svg(svg, names).filter((t) => !dx || dx(t));
  assert.equal(poly.length, names.length, names);
  [...names].forEach((n, i) => {
    const t = letters.find((x) => x.txt === n);
    assert.ok(t, names + ': letter ' + n);
    const c = { x: (t.l + t.r) / 2, y: t.y - 0.35 * t.fs }, d = poly.map((p) => gap(p, c));
    assert.equal(d.indexOf(Math.min(...d)), i, names + ': ' + n + ' stands at its corner');
    assert.ok(d[i] < 32, names + ': ' + n + ' is close to its corner');
  });
  return poly;
}
const question = (lesson, id) => lesson.steps.practice.questions.concat(lesson.steps.apply.questions, lesson.steps.why.blocks.filter((b) => b.question).map((b) => b.question)).find((q) => q.id === id);

test('m8-parallelogram version and widget model detects parallelograms and rejects traps', function () {
  const KL = load({ lessons: [ID] }).KL;
  assert.equal(KL.lessons[ID].version, 2, 'lesson version bumped to 2');
  const w = KL.widgets['m8-parallelogram/para-signs'];
  assert.ok(w && w.model, 'widget and model registered');
  const m = w.model;

  const para = m.PRESETS.para.pts, sp = m.signs(para);
  assert.equal(m.isParallelogram(para), true);
  assert.equal(sp.bothParallel, true);
  assert.equal(sp.oppSidesEqual, true);
  assert.equal(sp.diagBisect, true);
  assert.equal(sp.diagEqual, false);

  const trap = m.PRESETS.isoTrap.pts, st = m.signs(trap);
  assert.equal(m.isParallelogram(trap), false);
  assert.ok(Math.abs(st.da - st.bc) < 1e-6, 'trap has equal legs AD = BC');
  assert.equal(st.diagBisect, false);

  assert.equal(m.isParallelogram(m.PRESETS.kite.pts), false);
  const rect = m.PRESETS.rect.pts;
  assert.equal(m.isParallelogram(rect), true);
  assert.equal(m.signs(rect).diagEqual, true);

  assert.deepEqual(Array.from(m.tasksDone({ sheared: false, checkedTrap: false, checkedRect: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ sheared: true, checkedTrap: true, checkedRect: true })), ['shear', 'trap', 'rect']);
});

test('m8-parallelogram widget: real click and input events finish every task; broken copies fail', function () {
  const w = playAll();
  assert.equal(w.slider().disabled, true);
  assert.equal(w.slider().value, '0');
  assert.deepEqual(w.buttons().map((b) => b.attrs['aria-pressed']), ['false', 'false', 'false', 'true']);
  w.click(/^Hình bình hành$/);
  assert.equal(w.slider().disabled, false);
  assert.ok(w.slider().attrs['aria-label'].includes('Kéo lệch cạnh trên AB') && w.slider().attrs['aria-label'].includes('Shear top side AB'));
  assert.doesNotMatch(widgetSource(), /\bon[A-Z]\w*\s*:/);
  assert.throws(() => playAll((s) => s.replace('onclick:', 'onClick:')), /trap is reported once/);
  assert.throws(() => playAll((s) => s.replace('oninput:', 'onInput:')), /shear is reported once/);

  /* what the screen says is true in every state */
  allStates().forEach(([name, svg, vi, en]) => {
    const p = corners(svg, 'ABCD'), d = (i, j) => gap(p[i], p[j]);
    [['AB', 0, 1], ['CD', 2, 3], ['AD', 0, 3], ['BC', 1, 2], ['AC', 0, 2], ['BD', 1, 3]].forEach(([n, i, j]) => near(+vi.match(new RegExp(n + ' = (\\d+)'))[1], d(i, j), 0.51, name + ' ' + n));
    const meet = Math.hypot(p[0].x + p[2].x - p[1].x - p[3].x, p[0].y + p[2].y - p[1].y - p[3].y) < 1e-9;
    assert.equal(/Là hình bình hành/.test(vi), meet, name);
    assert.equal(/^.*Parallelogram: both/.test(en), meet, name);
    assert.equal(/Ở hình này AC = BD/.test(vi), Math.abs(d(0, 2) - d(1, 3)) < 1e-6, name);
  });
});

test('m8-parallelogram figures measured from their own coordinates; answers recomputed', function () {
  const lesson = load({ lessons: [ID] }).KL.lessons[ID], items = lesson.steps.why.blocks[0].items, q = (id) => question(lesson, id);
  items.forEach((item, i) => assert.notEqual(lesson.steps.hook.figure.svg, item.svg, 'hook.figure must differ from why chain item ' + i));
  const isPara = (p, msg) => { near(p[0].x + p[2].x, p[1].x + p[3].x, 1e-6, msg); near(p[0].y + p[2].y, p[1].y + p[3].y, 1e-6, msg); };

  polygons(lesson.steps.hook.figure.svg).slice(0, 2).forEach((p) => isPara(p, 'gate cell'));
  const c1 = corners(items[0].svg, 'ABCD');
  isPara(c1, 'chain 1');
  /* the two arcs mark the angles named in the caption: A and C */
  const marks = [...items[0].svg.matchAll(/<path d="M([\d.]+),([\d.]+) A22,22 0 0,1 ([\d.]+),([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
  assert.equal(marks.length, 2);
  marks.forEach((v, i) => [[v[0], v[1]], [v[2], v[3]]].forEach(([x, y]) => near(gap({ x, y }, c1[2 * i]), 22, 0.2, 'chain 1: arc ' + i)));
  const c2 = corners(items[1].svg, 'ABCD');
  isPara(c2, 'chain 2');
  assert.ok(Math.abs(gap(c2[0], c2[2]) - gap(c2[1], c2[3])) > 10, 'chain 2: AC and BD differ');
  /* chain 3: every point named in the captions stands at its corner */
  const good = corners(items[2].svg, 'ABCD'), trap = corners(items[2].svg, 'MNPQ', 1);
  isPara(good, 'chain 3 left');
  assert.ok(trap[0].y === trap[1].y && trap[2].y === trap[3].y, 'MN // QP');
  near(gap(trap[0], trap[3]), gap(trap[1], trap[2]), 1e-6, 'MQ = NP');
  assert.ok(gap(trap[2], trap[3]) - gap(trap[0], trap[1]) > 10, 'MN and QP differ');

  /* p2: EFGH to scale, 20 px for 1 cm */
  const e = corners(q('m8pa-p2').figure.svg, 'EFGH');
  assert.ok(Math.abs(e[0].y - e[1].y) < 0.1 && Math.abs(e[2].y - e[3].y) < 0.1, 'EF // HG');
  near(gap(e[0], e[1]), 6 * 20, 0.2, 'EF = 6 cm');
  near(gap(e[2], e[3]), 10 * 20, 0.2, 'HG = 10 cm');
  near(gap(e[0], e[3]), 5 * 20, 0.2, 'EH = 5 cm');
  near(gap(e[1], e[2]), 5 * 20, 0.2, 'FG = 5 cm');

  /* p5: angles 1 and 2 are drawn at A (between AB and AC) and at C (between CD and CA); nothing marks them as equal */
  const p5 = q('m8pa-p5'), p = corners(p5.figure.svg, 'ABCD');
  assert.equal(p5.kind, 'connect');
  isPara(p, 'p5');
  near(angle(p[1], p[0], p[2]), angle(p[3], p[2], p[0]), 1e-6, 'alternate interior angles');
  const arcs = [...p5.figure.svg.matchAll(/<path d="M([\d.]+),([\d.]+) A30,30 0 0,1 ([\d.]+),([\d.]+)"[^>]*stroke="(#\w+)"/g)].map((m) => m.slice(1));
  assert.equal(arcs.length, 2);
  assert.notEqual(arcs[0][4], arcs[1][4], 'two colours');
  [[0, 1, 2], [2, 3, 0]].forEach(([at, s, d], i) => {
    const a = { x: +arcs[i][0], y: +arcs[i][1] }, b = { x: +arcs[i][2], y: +arcs[i][3] };
    near(angle(p[s], p[at], a), 0, 1, 'arc ' + (i + 1) + ' starts on the side');
    near(angle(p[d], p[at], b), 0, 1.5, 'arc ' + (i + 1) + ' ends on AC');
  });

  assert.equal(180 - 70, 110, 'm8pa-c1 angle B');
  assert.equal(2 * (9 + 6), 30, 'm8pa-p1 perimeter');
  for (let a = 20; a <= 150; a += 10) {   // p3: a parallelogram before and after, any starting angle
    const four = (x) => [x, 180 - x, x, 180 - x], d = four(a + 15).map((v, i) => v - four(a)[i]);
    assert.deepEqual(d, [15, -15, 15, -15]);
  }
  assert.equal(360 - (75 + 105 + 75), 105, 'm8pa-p4 angle Q');
  assert.notEqual(75, 105, 'm8pa-p4 is not an isosceles trapezoid');
  assert.equal(20 - 8 - 10 / 2, 7, 'm8pa-p6 OA from perimeter of triangle OAB');
  assert.ok(5 + 7 > 8, 'm8pa-p6: triangle OAB exists');
  assert.equal(20 - 8 - 10, 2, 'm8pa-p6 wrong option 2 cm');

  /* a1: base joint 12, bars 30 and 32, head joint 12. In every position that can be reached the head joint is not parallel to the base joint */
  let seen = 0;
  for (let deg = 0; deg < 360; deg += 1) {
    const t = deg * Math.PI / 180, B1 = { x: 30 * Math.cos(t), y: 30 * Math.sin(t) }, A2 = { x: 0, y: 12 }, L = gap(B1, A2);
    if (L > 32 + 12 || L < 32 - 12) continue;
    const a = (32 * 32 - 12 * 12 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, 32 * 32 - a * a)), u = { x: (B1.x - A2.x) / L, y: (B1.y - A2.y) / L };
    [1, -1].forEach((s) => {
      const B2 = { x: A2.x + a * u.x - s * h * u.y, y: A2.y + a * u.y + s * h * u.x };
      near(gap(B1, B2), 12, 1e-6, 'head joint');
      if (B2.y > B1.y) { seen++; assert.ok(Math.abs(B2.x - B1.x) > 0.05, 'the head tilts at ' + deg); }
    });
  }
  assert.ok(seen > 60, 'the frame can still move');

  assert.equal(2 * 25, 50, 'm8pa-a2 AC');
  assert.equal(2 * 18, 36, 'm8pa-a2 BD');
  for (let deg = 10; deg < 180; deg += 10) {
    const t = deg * Math.PI / 180, v = [{ x: 25, y: 0 }, { x: 18 * Math.cos(t), y: 18 * Math.sin(t) }, { x: -25, y: 0 }, { x: -18 * Math.cos(t), y: -18 * Math.sin(t) }];
    isPara(v, 'a2 turned by ' + deg);
  }

  assert.match(q('m8pa-p4').explain.vi, /Định lí 3/);
  assert.match(lesson.steps.review.cards[1].front.vi, /\(Định lí 1\)/);
  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  const targets = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(targets.includes('m8-quadrilaterals') && targets.includes('m7-parallel'));
});

test('m8-parallelogram: no number set, result or answer sentence appears earlier in the lesson; VI and EN give the same numbers', function () {
  checkNoRepeat(NUMBERS, ALLOWED);
  checkSameNumbers(load({ lessons: [ID] }).KL.lessons[ID]);
});

test('m8-parallelogram: Rule 91 on every lesson figure and every widget state', function () {
  const lesson = load({ lessons: [ID] }).KL.lessons[ID], figs = allSvgs91(lesson.steps);
  assert.equal(figs.length, 10);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  allStates().forEach(([name, svg]) => checkRule91Svg(svg, 'widget ' + name));
  /* the same words in both languages must stay visible in English mode */
  ['A', 'B', 'C', 'D', 'M', 'N', 'P', 'Q', '✓ AB//CD, AB=CD', '✗ MN//QP, MQ=NP'].forEach((t) => assert.ok(enTexts91(lesson.steps.why.blocks[0].items[2].svg).includes(t), t));
  ['6 cm', '10 cm', '5 cm'].forEach((t) => assert.ok(enTexts91(question(lesson, 'm8pa-p2').figure.svg).includes(t), t));
  rule91Negatives();
});
