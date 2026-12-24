/* Tests for s4-food-label (Khoa học 4 · Thực phẩm an toàn · Chương trình GDPT 2018). */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function makeDoc() {
  class TextNode { constructor(t) { this.nodeType = 3; this.textContent = String(t); } }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const e = new Error('Invalid tag: ' + tag); e.name = 'InvalidCharacterError'; throw e;
      }
      this.nodeType = 1; this.tagName = tag.toUpperCase(); this.className = '';
      this.attrs = {}; this.style = {}; this.children = []; this.listeners = {};
      this._text = ''; this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    appendChild(c) {
      if (c && c.nodeType === 11) { c.children.forEach((ch) => this.children.push(ch)); c.children = []; }
      else if (c) this.children.push(c);
      return c;
    }
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; }
    get firstChild() { return this.children[0] || null; }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() {
      if (typeof this.onclick === 'function') this.onclick({ target: this });
      (this.listeners.click || []).forEach((fn) => fn({ target: this }));
    }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); }
  }
  return {
    head: new El('head'), body: new El('body'), documentElement: new El('html'),
    createElement: (t) => new El(t), createElementNS: (_ns, t) => new El(t),
    createTextNode: (s) => new TextNode(s),
    createDocumentFragment: () => ({ nodeType: 11, children: [], appendChild(c) { this.children.push(c); return c; } }),
    getElementById: () => null, querySelector: () => null
  };
}
function find(el, pred) {
  const out = [];
  (function walk(n) { if (!n || typeof n !== 'object') return; if (pred(n)) out.push(n); (n.children || []).forEach(walk); })(el);
  return out;
}

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\bcm\b/g;   // units are the same in both languages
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
      const a = tok[2], m = shift(top.m, a), k = m[0], txt = tok[3].replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
      if (!txt) continue;
      assert.ok(Math.abs(m[1]) < 1e-9 && Math.abs(m[2]) < 1e-9 && k > 0 && Math.abs(k - m[3]) < 1e-9, where + ' "' + txt + '": text inside a turned group is not measured');
      const cls = (attr(a, 'class') || '').split(' '), fs = k * num(a, 'font-size', 0), w = txt.length * 0.55 * fs + k * num(a, 'letter-spacing', 0) * (txt.length - 1), x = m[4] + k * num(a, 'x', 0), y = m[5] + k * num(a, 'y', 0);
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
const viTexts91 = (svg) => checkRule91Svg(svg, 'vi').filter((t) => !t.en).map((t) => t.txt);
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
}

const { KL, ctx, run } = load({ lessons: ['s4-food-label'] });
const lesson = KL.lessons['s4-food-label'];
const W = KL.widgets['s4-food-label/fridge-check'];
const M = W.model;

function allQuestions() {
  const s = lesson.steps;
  return s.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)
    .concat(s.practice.questions, s.apply.questions);
}

test('s4-food-label: lesson version 2 and model rules for fridge items and shifting days', () => {
  assert.deepStrictEqual([...KL.validate.lesson(lesson)], []);
  assert.equal(lesson.version, 2);
  assert.equal(M.ITEMS.length, 4);
  assert.equal(M.statusFor(M.itemById('juice'), 12), 'discard');
  assert.equal(M.statusFor(M.itemById('can'), 12), 'discard');
  assert.equal(M.statusFor(M.itemById('yogurt'), 12), 'soon');
  assert.equal(M.statusFor(M.itemById('cheese'), 12), 'ok');
  assert.equal(M.statusFor(M.itemById('yogurt'), 15), 'discard');
});

test('s4-food-label: widget mounts and completes all 3 auto tasks once via ctx.done', () => {
  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  run('js/i18n.js'); run('js/svg.js'); run('js/components.js');
  const host = doc.createElement('div');
  const done = [];
  const handle = W(host, { done: (id) => done.push(id) });
  assert.equal(typeof handle.destroy, 'function');

  // Wrong pick must not complete judge-one
  find(host, (n) => n.attrs && n.attrs['data-item'] === 'juice')[0].click();
  find(host, (n) => n.attrs && n.attrs['data-choice'] === 'ok')[0].click();
  assert.deepEqual(done, []);

  find(host, (n) => n.attrs && n.attrs['data-day'] === 'next')[0].click();
  find(host, (n) => n.attrs && n.attrs['data-day'] === 'next')[0].click();
  assert.deepEqual(done, ['shift-day']);

  // On day 14: yogurt is 0 days left ('soon'), juice & can 'discard', cheese 'ok'
  const expect14 = { juice: 'discard', yogurt: 'soon', can: 'discard', cheese: 'ok' };
  Object.keys(expect14).forEach((id) => {
    find(host, (n) => n.attrs && n.attrs['data-item'] === id)[0].click();
    find(host, (n) => n.attrs && n.attrs['data-choice'] === expect14[id])[0].click();
  });
  assert.deepEqual([...done].sort(), ['judge-one', 'shift-day', 'sort-all']);
});

test('s4-food-label: recalculate date answers and verify figure object counts', () => {
  const qs = allQuestions();
  assert.equal(qs.length, 10);
  const p2 = qs.find((q) => q.id === 's4fl-p2');
  const p2Days = 17 - 14;
  assert.equal(p2Days, 3);
  assert.equal(p2.options.find((o) => o.correct).text.vi, 'Hộp A, còn ' + p2Days + ' ngày');
  assert.equal(p2.options.find((o) => o.correct).text.en, 'Cup A, ' + p2Days + ' days left');
  assert.equal(p2.options[0].text.vi, 'Hộp B, còn ' + (22 - 14) + ' ngày');
  assert.match(p2.figure.svg, /HSD: 17\/03/); assert.match(p2.figure.svg, /HSD: 22\/03/);
  assert.equal((p2.figure.svg.match(/obj-box-[ab]/g) || []).length, 2);

  const a1 = qs.find((q) => q.id === 's4fl-a1');
  const daysAfterSep30 = (30 - 30) + 2;
  assert.equal(daysAfterSep30, 2);
  const breakfast = new Date(2026, 8, 30);
  assert.ok(new Date(2026, 8, 28) < breakfast && breakfast < new Date(2026, 9, 2));
  assert.match(a1.figure.svg, /HSD: 28\/09/); assert.match(a1.figure.svg, /HSD: 02\/10/);
  assert.equal(a1.options.find((o) => o.correct).text.vi, 'Chọn Túi 2');
  assert.equal((a1.figure.svg.match(/obj-bag-[12]/g) || []).length, 2);

  assert.equal(lesson.steps.summary.links.length, 3);
});

test('s4-food-label: pictures and wording do not give the answer away', () => {
  const byId = (id) => allQuestions().find((q) => q.id === id);
  allQuestions().filter((q) => q.type === 'mcq').forEach((q) => assert.equal(q.options.filter((o) => o.correct).length, 1, q.id));
  // a1: both bags and both dates in the same colours
  const bags = byId('s4fl-a1').figure.svg;
  const bag = [1, 2].map((n) => bags.match(new RegExp('<path class="obj-bag-' + n + '"[^>]*fill="([^"]+)" stroke="([^"]+)"')).slice(1).join());
  assert.equal(bag[0], bag[1]);
  assert.equal((bags.match(/class="loaf"/g) || []).length, 2); assert.equal((bags.match(/class="bag-label"/g) || []).length, 2);
  const dates = [...bags.matchAll(/<text class="vi"[^>]*fill="([^"]+)"[^>]*>HSD:/g)].map((x) => x[1]);
  assert.equal(dates.length, 2); assert.equal(dates[0], dates[1]);
  // a2: the right card only asks
  const cups = byId('s4fl-p2').figure.svg;
  const box = ['a', 'b'].map((k) => cups.match(new RegExp('<rect class="obj-box-' + k + '"[^>]*(fill="[^"]+" stroke="[^"]+")'))[1]);
  assert.equal(box[0], box[1], 'both yogurts look alike');
  const card = byId('s4fl-a2').figure;
  assert.match(card.svg, /class="obj-pack"/, 'a torn packet is drawn');
  assert.deepEqual(viTexts91(card.svg), ['Không nhãn', 'Con chọn?', '?']);
  const frames = [...card.svg.matchAll(/<rect [^>]*width="176"[^>]*stroke="([^"]+)"/g)].map((x) => x[1]);
  assert.equal(frames.length, 2); assert.equal(frames[0], frames[1], 'no red or green card');
  assert.doesNotMatch(card.svg + JSON.stringify(card.alt), /an toàn|Rõ NSX|Bao bì kín|Safe|Clear dates|Sealed/);
  assert.deepEqual(enTexts91(card.svg).slice(-2), ['Your choice?', '?']);
  // p4: no picture of the signs of fresh food next to the question
  assert.equal(byId('s4fl-p4').figure, undefined);
  // c1: day 6, month 11; no option explains the order
  const c1 = byId('s4fl-c1'), [d, mo, y] = c1.prompt.vi.match(/(\d\d)\/(\d\d)\/(\d{4})/).slice(1).map(Number);
  assert.equal(c1.options.find((o) => o.correct).text.vi, 'Ngày ' + d + ' tháng ' + mo + ' năm ' + y);
  assert.equal(c1.options.find((o) => o.correct).text.en, d + ' November ' + y);
  c1.options.forEach((o) => { assert.match(o.text.vi, /^Ngày \d+ tháng \d+ năm 2026$/); assert.match(o.text.en, /^\d+ [A-Z][a-z]+ 2026$/); });
  // p1: "best before" food was thrown away too soon, expired food was not
  assert.equal(byId('s4fl-p1').options.find((o) => o.correct).text.vi, 'Bánh quy');
  // the official text of the decree could not be read, so it is not named on screen
  assert.doesNotMatch(JSON.stringify(lesson), /37\/2026|Nghị định|Decree/);
});

test('s4-food-label: game pictures look alike before sorting; last valid day has its own message', () => {
  const pics = {};
  M.ITEMS.forEach((it) => {
    const svg = M.itemSvg(it, 14);
    const frame = svg.match(/^<rect [^>]*>/)[0];
    assert.match(frame, /fill="#f0f9ff" stroke="#0284c7"/);
    assert.equal(frame, M.itemSvg(M.ITEMS[0], 14).match(/^<rect [^>]*>/)[0], it.id + ': same frame colours and size');
    const words = [...svg.matchAll(/<text class="vi"[^>]*fill="([^"]+)"/g)].map((x) => x[1]).join();
    assert.equal(words, '#475569,#1e293b,#475569', it.id + ': same text colours');
    const pic = pics[it.id] = svg.match(/<g class="item-pic"[^>]*>([\s\S]*?)<\/g>/)[1];
    assert.deepEqual([...new Set([...pic.matchAll(/stroke="([^"]+)"/g)].map((x) => x[1]))], ['#475569'], it.id + ': same outline colour');
    assert.doesNotMatch(svg, /#dc2626|#fee2e2|#fef2f2|#16a34a|#15803d/, it.id + ': no red or green hint');
    assert.equal((pic.match(/class="dent"/g) || []).length, it.id === 'can' ? 1 : 0, it.id + ': dent only on the can');
    assert.equal(/class="rust"/.test(pic), it.id === 'can', it.id + ': rust only on the can');
  });
  assert.equal(new Set(Object.values(pics)).size, M.ITEMS.length, 'each item has its own drawing');

  const doc = makeDoc();
  ctx.document = doc; ctx.window = ctx;
  const host = doc.createElement('div');
  W(host, { done() {} });
  const press = (k, v) => find(host, (n) => n.attrs && n.attrs[k] === v)[0].click();
  const msg = () => find(host, (n) => n.attrs && n.attrs['data-role'] === 'msg')[0].textContent;
  press('data-item', 'yogurt'); press('data-day', 'next');
  press('data-choice', 'soon');
  assert.match(msg(), /Còn 1 ngày/); assert.match(msg(), /Only 1 day until/);
  press('data-day', 'next');
  for (const c of ['ok', 'soon']) { press('data-choice', c); assert.match(msg(), /ngày cuối còn hạn/); assert.doesNotMatch(msg(), /\b0 (?:ngày|day)/); }
  press('data-day', 'next'); press('data-choice', 'discard');
  assert.match(msg(), /đã qua HSD 14\/05/);
});

test('s4-food-label: Rule 91 on every lesson figure and every widget state', () => {
  const figs = allSvgs91(lesson.steps);
  assert.equal(figs.length, 11);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  M.ITEMS.forEach((it) => { for (let d = M.MIN_DAY; d <= M.MAX_DAY; d++) checkRule91Svg('<svg viewBox="0 0 400 236">' + M.itemSvg(it, d) + '</svg>', 'widget ' + it.id + ' day ' + d); });
});

test('s4-food-label: Rule 91 validator negative self-tests', rule91Negatives);
