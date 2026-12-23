'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = fs.existsSync(path.join(__dirname, 'lesson.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 'p7-tempo-pitch');
const lessonSrc = fs.readFileSync(path.join(dir, 'lesson.js'), 'utf8');
const widgetSrc = fs.readFileSync(path.join(dir, 'widgets.js'), 'utf8');

function makeMiniDom() {
  function El(tag) {
    this.tagName = String(tag).toUpperCase();
    this.className = '';
    this.attrs = {};
    this.style = {};
    this.hidden = false;
    this.children = [];
    this.listeners = {};
    this._text = '';
    this._html = '';
  }
  El.prototype = {
    get textContent() {
      if (this.children.length) return this.children.map((c) => c.textContent).join('');
      return this._text;
    },
    set textContent(v) { this._text = String(v); this.children = []; },
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] ?? null; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this, currentTarget: this })); },
    findAll(pred, out = []) {
      if (pred(this)) out.push(this);
      for (const c of this.children) if (c && c.findAll) c.findAll(pred, out);
      return out;
    }
  };
  const doc = {
    createElement(tag) { return new El(tag); },
    createElementNS(_ns, tag) { return new El(tag); },
    createTextNode(t) { const n = new El('#text'); n._text = String(t); return n; }
  };
  const host = new El('div');
  host.ownerDocument = doc;
  return { doc, host };
}

/* Count exact wave cycles from a polyline points string by counting upward zero-crossings around yMid */
function countWaveCycles(svgStr, waveName) {
  const re = new RegExp(`<polyline[^>]*data-wave="${waveName}"[^>]*points="([^"]+)"`);
  const m = svgStr.match(re);
  assert.ok(m, `polyline data-wave="${waveName}" found`);
  const pts = m[1].trim().split(/\s+/).map((p) => p.split(',').map(Number));
  const ys = pts.map((p) => p[1]);
  const yMid = (Math.min(...ys) + Math.max(...ys)) / 2;
  let crests = 0;
  for (let i = 1; i < ys.length - 1; i++) {
    if (ys[i] < ys[i - 1] && ys[i] <= ys[i + 1] && ys[i] < yMid - 2) crests += 1;
  }
  return crests;
}

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b(?:dB|Hz|BPM|ms)\b/g;   // units: the same in both languages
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
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs, x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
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
}

const beatsDrawn = (svg, name) => [...svg.matchAll(new RegExp('<circle data-beat="' + name + '" cx="([\\d.]+)"', 'g'))].map((m) => Number(m[1]));
/** n beats at equal steps, the first one at t = 0 and the next beat after the strip at its right end. */
function checkBeats(svg, name, n, x0, w) {
  const x = beatsDrawn(svg, name);
  assert.equal(x.length, n, name + ': beats drawn');
  x.forEach((v, k) => assert.ok(Math.abs(v - (x0 + k * w / n)) < 0.06, name + ': beat ' + k + ' to scale'));
}

test('p7-tempo-pitch: version 2, BPM/Hz math, cycle counting, single-variable gating, silent fallback, Rule 91', () => {
  const registered = {};
  const widgets = {};
  const KL = {
    i18n: {
      node(bi) {
        return { textContent: bi.vi, bi };
      }
    },
    svg: {
      t(x, y, vi, en, opts = {}) {
        return `<text x="${x}" y="${y}" font-size="${opts.size || 21}" text-anchor="${opts.anchor || 'start'}">${vi}</text>`;
      }
    },
    registerLesson(l) { registered[l.id] = l; },
    registerWidget(id, fn) { widgets[id] = fn; },
    models: {}
  };
  const ctx = { window: { KL }, KL, Math, Number, String, Array, Object, Boolean, encodeURIComponent, setInterval, clearInterval };
  vm.runInNewContext(lessonSrc, ctx);
  vm.runInNewContext(widgetSrc, ctx);

  const lesson = registered['p7-tempo-pitch'];
  assert.ok(lesson, 'Lesson registered');
  assert.equal(lesson.version, 2);
  assert.equal(lesson.grade, 7);
  assert.equal(lesson.steps.hook.answer, 1, 'Hook answer at index 1');

  const { BASELINE, computeMetrics } = KL.models['p7-tempo-pitch/tempo-pitch-lab'];
  assert.equal(BASELINE.bpm, 90);
  assert.equal(BASELINE.hz, 300);

  // Verify two-timescale math
  const base = computeMetrics(90, 300);
  assert.equal(base.beatsPerSec, 1.5);
  assert.equal(base.beatsIn2s, 3);
  assert.equal(base.cyclesIn10ms, 3);

  const fastSamePitch = computeMetrics(120, 300);
  assert.equal(fastSamePitch.beatsPerSec, 2);
  assert.equal(fastSamePitch.beatsIn2s, 4);
  assert.equal(fastSamePitch.cyclesIn10ms, 3, 'Changing BPM does not change cycles in 10 ms');

  const sameTempoHighPitch = computeMetrics(90, 500);
  assert.equal(sameTempoHighPitch.beatsIn2s, 3, 'Changing Hz does not change beats in 2 s');
  assert.equal(sameTempoHighPitch.cyclesIn10ms, 5);

  // Verify counterexample p7tp-p5: 120 BPM can have lower or equal Hz than 60 BPM
  const clipXLow = computeMetrics(120, 150);
  const clipYHigh = computeMetrics(60, 600);
  const clipXEq = computeMetrics(120, 300);
  const clipYEq = computeMetrics(60, 300);
  assert.ok(clipXLow.bpm > clipYHigh.bpm && clipXLow.hz < clipYHigh.hz);
  assert.ok(clipXEq.bpm > clipYEq.bpm && clipXEq.hz === clipYEq.hz);

  // Verify practice numeric answer 24 & wave cycle counts in connectP2Svg
  assert.equal((96 / 60) * 15, 24);
  assert.equal(lesson.steps.practice.questions[0].answer, 24);
  assert.equal(lesson.steps.practice.questions.length, 5);
  assert.ok(!lesson.steps.practice.questions.some((q) => q.id === 'p7tp-p6'), 'p6 removed');

  const p2Svg = lesson.steps.practice.questions[1].figure.svg;
  assert.equal(countWaveCycles(p2Svg, 'A'), computeMetrics(80, 400).cyclesIn10ms, 'Tone A (400 Hz in 10 ms) draws exactly 4 cycles');
  assert.equal(countWaveCycles(p2Svg, 'B'), computeMetrics(80, 800).cyclesIn10ms, 'Tone B (800 Hz in 10 ms) draws exactly 8 cycles');
  assert.match(lesson.steps.practice.questions[1].options[0].text.vi, /400 Hz.*800 Hz/);

  // Every question: exactly one correct option, at the same place as before
  const qs = lesson.steps.why.blocks.filter((b) => b.question).map((b) => b.question).concat(Array.from(lesson.steps.practice.questions), Array.from(lesson.steps.apply.questions));
  const pos = {};
  qs.filter((q) => q.options).forEach((q) => [q, ...(q.variants || [])].forEach((v, i) => {
    assert.equal(v.options.length, 4); assert.equal(v.options.filter((o) => o.correct).length, 1, q.id);
    pos[q.id + (i ? '-v' + i : '')] = v.options.findIndex((o) => o.correct);
  }));
  assert.deepEqual(pos, { 'p7tp-w1': 1, 'p7tp-w2': 2, 'p7tp-p2': 0, 'p7tp-p2-v1': 1, 'p7tp-p3': 0, 'p7tp-p3-v1': 0, 'p7tp-p4': 1, 'p7tp-p5': 1, 'p7tp-a1': 0, 'p7tp-a2': 1 });
  const Q = (id) => qs.find((q) => q.id === id);

  // p1: the hint gives neither the answer nor the calculation
  assert.ok(!/24|96|0,25|0\.25|[×*]/.test(JSON.stringify(Q('p7tp-p1').wrongFeedback)));

  // w2: the right pair changes BPM and keeps Hz; no other offered pair does
  const trials = [...Q('p7tp-w2').prompt.vi.matchAll(/\((\d)\) (\d+) BPM, (\d+) Hz/g)].map((m) => m.slice(1).map(Number));
  assert.equal(trials.length, 4);
  Q('p7tp-w2').options.forEach((o) => {
    const [i, j] = o.text.vi.match(/\d/g).map((n) => trials[n - 1]);
    assert.equal(i[1] !== j[1] && i[2] === j[2], o.correct, o.text.vi);
    assert.deepEqual(o.text.en.match(/\d/g).join(), o.text.vi.match(/\d/g).join());
  });

  // p2 variant: cycles in 10 ms -> Hz, and no frequency already shown by the widget (200, 300, 500, 600 Hz)
  const v2 = Q('p7tp-p2').variants[0], n2 = Number(v2.prompt.vi.match(/đúng (\d+) chu kì/)[1]), hz2 = Math.round(n2 / 0.01);
  assert.equal(v2.options[1].text.vi, hz2 + ' Hz');
  assert.equal(computeMetrics(80, hz2).cyclesIn10ms, n2);
  [400, 800, hz2].forEach((hz) => assert.ok(!widgetSrc.includes(hz + ' Hz'), hz + ' Hz is not given away by the widget'));

  // p3 and its variant: same cycles in the same window, more beats; every wrong option is a true fact that does not settle pitch
  const p3 = Q('p7tp-p3');
  assert.equal(p3.variants.length, 1);
  [p3, p3.variants[0]].forEach((v) => {
    const t = [...v.prompt.vi.matchAll(/(\d+) BPM, (\d+) chu kì trong (\d+) ms/g)].map((m) => m.slice(1).map(Number));
    assert.equal(t.length, 2);
    assert.ok(t[1][0] > t[0][0] && t[0][1] === t[1][1] && t[0][2] === t[1][2]);
    const hz = Math.round(t[0][1] / (t[0][2] / 1000));
    assert.ok(v.explain.vi.includes(hz + ' Hz') && v.explain.en.includes(hz + ' Hz'));
    assert.ok(v.explain.vi.includes(String(t[0][2] / 1000).replace('.', ',') + ' s'));
    assert.ok(v.options[1].text.vi.includes(t[1][0] - t[0][0] + ' BPM'));
    assert.ok(v.options[2].text.vi.includes(t[0][2] + ' ms') && t[0][2] < 60000 / t[1][0], 'the window is shorter than one beat');
    const p3Wrong = v.options[3];
    assert.equal(p3Wrong.correct, false);
    assert.ok(/nhiều phách hơn/.test(p3Wrong.text.vi));
    assert.match(p3Wrong.feedback.vi, /(Lan|Huy) đã nói điều đó rồi/);
  });

  // p4: 60 BPM, 300 Hz -> 120 BPM, 150 Hz
  const before = computeMetrics(60, 300), after = computeMetrics(120, 150);
  assert.equal(after.beatsIn2s, 2 * before.beatsIn2s);
  assert.equal(after.cyclesIn10ms, before.cyclesIn10ms / 2);
  assert.match(Q('p7tp-p4').options[1].text.vi, /Phách trong 2 s tăng đôi; sóng 10 ms giảm nửa/);
  assert.equal(440 / computeMetrics(120, 440).beatsPerSec, 220);
  assert.match(Q('p7tp-a1').options[0].text.vi, /220 lần/);
  assert.ok(!/thang/.test(Q('p7tp-a1').options[0].feedback.vi), 'a1 does not answer a3');
  assert.equal(computeMetrics(180, 300).beatsPerSec, 3);

  // Figures are drawn to scale: beats in 2 s and cycles in 10 ms come from the model
  const chain = lesson.steps.why.blocks[0].items, kp = lesson.steps.summary.keyPoints;
  checkBeats(lesson.steps.hook.figure.svg, 'hook60', computeMetrics(60, 300).beatsIn2s, 32, 144);
  checkBeats(lesson.steps.hook.figure.svg, 'hook120', computeMetrics(120, 300).beatsIn2s, 224, 144);
  checkBeats(chain[0].svg, 'why90', computeMetrics(90, 300).beatsIn2s, 134, 224);
  checkBeats(chain[0].svg, 'why150', computeMetrics(150, 300).beatsIn2s, 134, 224);
  assert.equal(countWaveCycles(chain[1].svg, 'why200'), computeMetrics(90, 200).cyclesIn10ms);
  assert.equal(countWaveCycles(chain[1].svg, 'why500'), computeMetrics(90, 500).cyclesIn10ms);
  assert.deepEqual([0, 1, 2].map((i) => [beatsDrawn(chain[2].svg, 'fair' + i).length, countWaveCycles(chain[2].svg, 'fair' + i)]), [[3, 3], [5, 3], [3, 5]], 'one quantity changes per row');
  assert.ok(countWaveCycles(kp[1].svg, 'high') > countWaveCycles(kp[1].svg, 'low'));
  const ticks = [...kp[0].svg.matchAll(/<line x1="([\d.]+)"[^>]*data-tick/g)].map((m) => Number(m[1]));
  assert.equal(ticks.length - 1, 60, 'one minute = 60 seconds');
  const sec = kp[0].svg.match(/data-second="1" x="([\d.]+)"[^>]*width="([\d.]+)"/).slice(1).map(Number);
  assert.deepEqual([sec[0], sec[0] + sec[1]], ticks.slice(0, 2));

  const hookWrong = lesson.steps.hook.options[3];
  assert.equal(hookWrong.correct, false);
  assert.ok(/Bổng hơn một chút/.test(hookWrong.text.vi));

  // Lan's graph math
  const lan = computeMetrics(90, 600);
  assert.equal(lan.cyclesIn10ms, 2 * base.cyclesIn10ms);
  assert.equal(lan.beatsIn2s, base.beatsIn2s);

  // Rule 91 on every lesson figure
  const figs = allSvgs91(lesson.steps);
  assert.equal(figs.length, 9);
  figs.forEach(([name, svg]) => checkRule91Svg(svg, name));

  // DOM 4-stage widget test (ctx.done once per stage; silent fallback)
  const { host } = makeMiniDom();
  const doneIds = [], seen = {};
  /* what the child sees at the moment a stage is reported */
  widgets['p7-tempo-pitch/tempo-pitch-lab'](host, { done(id) { doneIds.push(id); seen[id] = host.textContent + host.findAll((e) => e.tagName === 'SVG').map((e) => e.innerHTML).join(''); } });

  const stages = host.findAll((el) => el.className && el.className.includes('kl-stage '));
  assert.equal(stages.length, 4);
  const [s1, s2, s3, s4] = stages;

  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  s2.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s3.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s4.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  assert.deepEqual(doneIds, []);

  // Stage 1
  s1.findAll((e) => e.tagName === 'BUTTON')[0].click();
  assert.deepEqual(doneIds, ['predict']);
  assert.match(seen.predict, /Đã ghi nhận dự đoán/);
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);

  // Stage 2: check explicit axis labels, wave cycle counts, and Rule 91
  const svg = s2.findAll((e) => e.tagName === 'SVG')[0];
  assert.ok(svg.innerHTML.includes('t (s)'), 'SVG must label beat axis t (s)');
  assert.ok(svg.innerHTML.includes('t (ms)'), 'SVG must label wave axis t (ms)');
  assert.equal(countWaveCycles(svg.innerHTML, 'base'), 3, 'Baseline wave draws 3 cycles');
  assert.equal(countWaveCycles(svg.innerHTML, 'cur'), 3, 'Initial wave draws 3 cycles');
  checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-main-base');

  const s2Btns = s2.findAll((e) => e.tagName === 'BUTTON');
  const b120 = s2Btns.find((b) => b.textContent === '120 BPM');
  const b500 = s2Btns.find((b) => b.textContent === '500 Hz');
  const bReset = s2Btns.find((b) => b.textContent.includes('Về mẫu gốc'));
  const bPlay = s2Btns.find((b) => b.textContent.includes('Nghe mẫu đang thử'));
  const bStop = s2Btns.find((b) => b.textContent.includes('Dừng tiếng'));

  b120.click();
  assert.equal(s3.hidden, true, 'Needs both BPM-only and Hz-only trials');
  assert.equal(countWaveCycles(svg.innerHTML, 'cur'), 3, '120 BPM still draws 3 cycles at 300 Hz');

  b500.click();
  assert.equal(s3.hidden, true, 'Confounded change must not unlock Stage 3');
  assert.equal(countWaveCycles(svg.innerHTML, 'cur'), 5, '500 Hz draws exactly 5 cycles in 10 ms');
  checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget-main-500');

  bPlay.click();
  bStop.click();

  // Rule 91 in every reachable state of the main figure, drawn from the model
  [60, 90, 120].forEach((bpm) => [200, 300, 500].forEach((hz) => {
    const press = (t) => s2Btns.find((b) => b.textContent.startsWith(t)).click();
    press('300 Hz'); press(bpm + ' BPM');
    if (bpm !== 90) press(hz + ' Hz');   // Hz alone comes later: it would finish the stage
    checkRule91Svg(`<svg viewBox="${svg.getAttribute('viewBox')}">${svg.innerHTML}</svg>`, 'widget ' + bpm + ' ' + hz);
  }));

  bReset.click();
  b500.click();
  assert.deepEqual(doneIds, ['predict', 'try']);
  assert.match(seen.try, /Thử: 90 BPM · 500 Hz/, 'the Hz-only trial is drawn before the report');
  assert.match(seen.try, /Đã hoàn tất cả 2 phép thử/);
  assert.equal(s3.hidden, false);
  assert.equal(s4.hidden, true);

  // Stage 3
  const s3Btns = s3.findAll((e) => e.tagName === 'BUTTON');
  s3Btns[0].click(); s3Btns[2].click();
  assert.equal(s4.hidden, true);
  assert.deepEqual(doneIds, ['predict', 'try'], 'wrong explanations must not finish');
  s3Btns[1].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  assert.equal(s4.hidden, false);

  // Stage 4: Lan's graph has 6 cycles vs 3 baseline
  const lanSvg = s4.findAll((e) => e.tagName === 'SVG')[0];
  assert.ok(lanSvg && lanSvg.innerHTML.includes('10 ms'), 'Stage 4 shows the ms-scale graph');
  assert.equal(countWaveCycles(lanSvg.innerHTML, 'lan-base'), 3, 'Lan baseline draws 3 cycles');
  assert.equal(countWaveCycles(lanSvg.innerHTML, 'lan-cur'), 6, 'Lan wave draws 6 cycles');
  checkRule91Svg(`<svg viewBox="${lanSvg.getAttribute('viewBox')}">${lanSvg.innerHTML}</svg>`, 'widget-lan');

  assert.match(seen.explain, /BPM chi phối thang giây/);
  assert.ok(/Lan đã đổi gì/.test(s4.textContent), 'Stage 4 asks what Lan changed');
  assert.ok(!/gấp đôi/.test(s4.textContent), 'Stage 4 lets the child count the cycles');
  const s4Btns = s4.findAll((e) => e.tagName === 'BUTTON');
  assert.equal(s4Btns.length, 3);
  s4Btns[0].click(); s4Btns[2].click();
  assert.ok(!/gấp đôi|600 Hz|doubled/.test(s4.children[s4.children.length - 1].textContent), 'the hint does not give the answer');
  assert.deepEqual(doneIds, ['predict', 'try', 'explain'], 'Wrong option must not finish');
  const right = s4Btns.find((b) => b.textContent === 'Đổi Hz lên 600 Hz');
  assert.ok(right, 'Correct option is a button');
  right.click();
  right.click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve'], 'ctx.done fires once per stage');
  assert.match(seen.solve, /6 chu kì thay vì 3/);
  assert.deepEqual(doneIds, Array.from(lesson.steps.explore.tasks, (t) => t.id));
  assert.match(widgetSrc, /osc\.stop\(now \+ 0\.12\)/, 'a tone lasts 0.12 s');
  assert.match(widgetSrc, /gain\.gain\.value = 0\.1;/, 'and is quiet');
});

test('p7-tempo-pitch: Rule 91 checker rejects each kind of defect', rule91Negatives);
