const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function makeStrictDom() {
  class TextNode {
    constructor(text) {
      this.nodeType = 3;
      this.textContent = String(text);
    }
  }
  class Fragment {
    constructor() {
      this.nodeType = 11;
      this.children = [];
    }
    appendChild(c) {
      if (c && c.nodeType === 11) {
        c.children.forEach((ch) => this.children.push(ch));
        c.children = [];
      } else if (c) {
        this.children.push(c);
      }
      return c;
    }
  }
  class El {
    constructor(tag) {
      if (typeof tag !== 'string' || !/^[a-z][a-z0-9-]*$/i.test(tag)) {
        const err = new Error("Failed to execute 'createElement' on 'Document': The tag name provided ('" + tag + "') is not a valid name.");
        err.name = 'InvalidCharacterError';
        throw err;
      }
      this.nodeType = 1;
      this.tagName = tag.toUpperCase();
      this.className = '';
      this.lang = '';
      this.children = [];
      this.attrs = {};
      this.listeners = {};
      this.style = {};
      this.hidden = false;
      this._text = '';
      this._html = '';
    }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k) ? this.attrs[k] : null; }
    hasAttribute(k) { return Object.prototype.hasOwnProperty.call(this.attrs, k); }
    appendChild(c) {
      if (c && c.nodeType === 11) {
        c.children.forEach((ch) => this.children.push(ch));
        c.children = [];
      } else if (c) {
        this.children.push(c);
      }
      return c;
    }
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this })); }
    get classList() {
      const self = this;
      return {
        toggle(cls, force) {
          const set = new Set(self.className.split(/\s+/).filter(Boolean));
          if (force === true) set.add(cls);
          else if (force === false) set.delete(cls);
          else if (set.has(cls)) set.delete(cls);
          else set.add(cls);
          self.className = Array.from(set).join(' ');
        },
        contains(cls) { return self.className.split(/\s+/).includes(cls); }
      };
    }
    set innerHTML(v) { this._html = String(v); this.children = []; }
    get innerHTML() { return this._html; }
    set textContent(v) { this._text = String(v); this.children = []; }
    get textContent() {
      return this._text + this.children.map((c) => c.textContent).join('');
    }
    querySelectorAll(sel) {
      const out = [];
      const match = (el) => {
        if (el.nodeType !== 1) return false;
        if (sel.startsWith('.')) return el.classList.contains(sel.slice(1));
        const m = sel.match(/^([a-z]+)?(?:\.([a-z0-9_-]+))?(?:\[([^=\]]+)(?:="([^"]+)")?\])?$/i);
        if (!m) return false;
        if (m[1] && el.tagName !== m[1].toUpperCase()) return false;
        if (m[2] && !el.classList.contains(m[2])) return false;
        if (m[3]) {
          const val = el.getAttribute(m[3]);
          if (val === null) return false;
          if (m[4] !== undefined && val !== m[4]) return false;
        }
        return true;
      };
      const walk = (el) => {
        for (const c of el.children) {
          if (match(c)) out.push(c);
          if (c.children) walk(c);
        }
      };
      walk(this);
      return out;
    }
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  }
  const docEl = new El('html');
  const body = new El('body');
  return {
    createElement: (t) => new El(t),
    createDocumentFragment: () => new Fragment(),
    createTextNode: (s) => new TextNode(s),
    documentElement: docEl,
    body,
    addEventListener: () => {},
    El
  };
}

function resolveRealJs(rel) {
  const candidates = [
    path.resolve(__dirname, '..', rel)
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('Real app script not found for ' + rel);
}

function loadLessonEnv() {
  const dom = makeStrictDom();
  const widgets = {};
  let lesson = null;
  const ctxObj = {
    document: dom,
    localStorage: { getItem: () => null, setItem: () => {} },
    location: { search: '' },
    KL: {
      models: {},
      registerWidget(name, fn) { widgets[name] = fn; },
      registerLesson(l) { lesson = l; }
    }
  };
  ctxObj.window = ctxObj;
  ctxObj.globalThis = ctxObj;

  // Load real js/i18n.js and js/svg.js from repo to catch any API signature mismatch
  const i18nPath = resolveRealJs('js/i18n.js');
  const svgPath = resolveRealJs('js/svg.js');
  vm.runInNewContext(fs.readFileSync(i18nPath, 'utf8'), ctxObj, { filename: i18nPath });
  vm.runInNewContext(fs.readFileSync(svgPath, 'utf8'), ctxObj, { filename: svgPath });

  const dir = __dirname;
  const wPath = fs.existsSync(path.join(dir, 'widgets.js'))
    ? path.join(dir, 'widgets.js')
    : path.resolve(dir, '../lessons/m4-flag-gaps/widgets.js');
  const lPath = fs.existsSync(path.join(dir, 'lesson.js'))
    ? path.join(dir, 'lesson.js')
    : path.resolve(dir, '../lessons/m4-flag-gaps/lesson.js');
  vm.runInNewContext(fs.readFileSync(wPath, 'utf8'), ctxObj, { filename: wPath });
  vm.runInNewContext(fs.readFileSync(lPath, 'utf8'), ctxObj, { filename: lPath });
  return { dom, widgets, lesson, models: ctxObj.KL.models, KL: ctxObj.KL };
}

function assertBilingualNode(el, label) {
  const vi = el.querySelector('.vi');
  const en = el.querySelector('.en');
  assert.ok(vi && vi.lang === 'vi' && vi.textContent.trim().length > 0, label + ' must render real .vi span');
  assert.ok(en && en.lang === 'en' && en.textContent.trim().length > 0, label + ' must render real .en span');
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

test('m4-flag-gaps: real i18n.node signature guard catches invalid tag names', () => {
  const { dom, KL } = loadLessonEnv();
  assert.throws(() => dom.createElement('Stage 1 — Predict'), { name: 'InvalidCharacterError' });
  assert.throws(() => KL.i18n.node('Xin chào', 'Hello world'), { name: 'InvalidCharacterError' });
  const okNode = KL.i18n.node({ vi: 'Xin chào', en: 'Hello' });
  assert.equal(okNode.className, 'bi');
  assertBilingualNode(okNode, 'KL.i18n.node({vi,en})');
});

test('m4-flag-gaps: model math, n=1 edge case, and rope fit checks', () => {
  const { models } = loadLessonEnv();
  const { stringLength, fitCheck } = models['m4-flag-gaps/bunting-string'];

  // Edge case: 1 flag has 0 internal gaps
  const one = stringLength(1, 15, 5, 10);
  assert.equal(one.gaps, 0);
  assert.equal(one.gapsTotal, 0);
  assert.equal(one.total, 35);
  assert.equal(stringLength(1, 15, 10, 10).total, 35);

  // Baseline 3 flags
  const base = stringLength(3, 15, 5, 10);
  assert.equal(base.gaps, 2);
  assert.equal(base.total, 75);
  const fBase = fitCheck(base.total, 100);
  assert.equal(fBase.diff, 25);
  assert.equal(fBase.status, 'enough');

  // 5 flags short on 100 cm rope
  const five = stringLength(5, 15, 5, 10);
  assert.equal(five.gaps, 4);
  assert.equal(five.total, 115);
  const fFive = fitCheck(five.total, 100);
  assert.equal(fFive.diff, -15);
  assert.equal(fFive.status, 'short');

  // Stage 4 solve case: 5 flags (16 cm flag, 6 cm gap, 12 cm ends) vs 120 cm
  const s4 = stringLength(5, 16, 6, 12);
  assert.equal(s4.total, 128);
  const fS4 = fitCheck(s4.total, 120);
  assert.equal(fS4.diff, -8);
  assert.equal(fS4.status, 'short');

  // Practice p1 and p6 verification
  assert.equal(stringLength(6, 14, 4, 11).total, 126);
  assert.equal(stringLength(13, 12, 5, 10).total, 236); // <= 240
  assert.equal(stringLength(14, 12, 5, 10).total, 253); // > 240
  assert.equal(stringLength(5, 10, 4, 7).total, 80); // p2
  assert.equal(stringLength(4, 10, 4, 7).total, 66); // p2 variant
});

test('m4-flag-gaps: widget mounts with real i18n/svg, completes 4 stages once each, and renders bilingual captions', () => {
  const { dom, widgets } = loadLessonEnv();
  const host = dom.createElement('div');
  const doneIds = [];
  widgets['m4-flag-gaps/bunting-string'](host, { done: (id) => doneIds.push(id) });

  const s1 = host.querySelector('.w-stage-1');
  const s2 = host.querySelector('.w-stage-2');
  const s3 = host.querySelector('.w-stage-3');
  const s4 = host.querySelector('.w-stage-4');

  // Bilingual titles in all 4 stages rendered via real KL.i18n.node
  assertBilingualNode(s1.querySelector('.w-stage-title'), 'Stage 1 title');
  assertBilingualNode(s2.querySelector('.w-stage-title'), 'Stage 2 title');
  assertBilingualNode(s3.querySelector('.w-stage-title'), 'Stage 3 title');
  assertBilingualNode(s4.querySelector('.w-stage-title'), 'Stage 4 title');

  // Bilingual SVG markup inside Stage 2
  const svgMarkup = s2.querySelector('.w-svg-box').innerHTML;
  assert.ok(svgMarkup.includes('<g class="bi-svg">'), 'SVG must use bi-svg groups');
  assert.ok(svgMarkup.includes('class="vi"') && svgMarkup.includes('class="en"'), 'SVG must include both VI and EN labels');

  // Initially only Stage 1 is visible
  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s2.getAttribute('aria-hidden'), 'true');
  assert.equal(s2.style.display, 'none');
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Premature clicks in Stages 2/3/4 are ignored
  host.querySelector('button[data-n="5"]').click();
  host.querySelector('button[data-exp="n_minus_1"]').click();
  host.querySelector('button[data-solve="128_short"]').click();
  assert.deepEqual(doneIds, []);

  // Stage 1 accepts ANY prediction (even 'enough') and unlocks Stage 2; second click does not duplicate ctx.done
  host.querySelector('button[data-pred="enough"]').click();
  host.querySelector('button[data-pred="short"]').click();
  assert.deepEqual(doneIds, ['predict']);
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);
  assertBilingualNode(s1.querySelector('.w-feedback'), 'Stage 1 feedback');

  // Stage 2 requires BOTH 5 flags AND 1 flag before unlocking Stage 3
  host.querySelector('button[data-n="5"]').click();
  assert.equal(s3.hidden, true);
  assertBilingualNode(s2.querySelector('.w-readout'), 'Stage 2 readout');
  host.querySelector('button[data-n="1"]').click();
  assert.equal(s3.hidden, false);
  assert.deepEqual(doneIds, ['predict', 'try']);
  assertBilingualNode(s2.querySelector('.w-feedback'), 'Stage 2 hint');

  // Stage 3 wrong explanation keeps Stage 4 hidden
  host.querySelector('button[data-exp="equal_n"]').click();
  assert.equal(s4.hidden, true);

  // Stage 3 right explanation unlocks Stage 4
  host.querySelector('button[data-exp="n_minus_1"]').click();
  assert.equal(s4.hidden, false);
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  assertBilingualNode(s3.querySelector('.w-feedback'), 'Stage 3 feedback');

  // Stage 4 wrong answer does not mark solve; right answer completes the widget once
  host.querySelector('button[data-solve="134_short"]').click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  host.querySelector('button[data-solve="128_short"]').click();
  host.querySelector('button[data-solve="128_short"]').click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve']);
  assertBilingualNode(s4.querySelector('.w-feedback'), 'Stage 4 feedback');
});

test('m4-flag-gaps: lesson version, answers, counterexample, and disjoint numeric targets', () => {
  const { lesson } = loadLessonEnv();
  assert.equal(lesson.id, 'm4-flag-gaps');
  assert.equal(lesson.version, 2);
  assert.equal(lesson.grade, 4);
  const p1 = lesson.steps.practice.questions.find((q) => q.id === 'm4fg-p1');
  const p6 = lesson.steps.practice.questions.find((q) => q.id === 'm4fg-p6');
  assert.equal(p1.answer, 126);
  assert.equal(p6.answer, 13);
  const a2 = lesson.steps.apply.questions.find((q) => q.id === 'm4fg-a2');
  /* 90 cm rope, 4 flags of 15 cm: two gap sizes give two different end lengths, so the ends are not fixed */
  const endOf = (gap) => (90 - 4 * 15 - 3 * gap) / 2;
  assert.equal(endOf(0), 15);
  assert.equal(endOf(4), 9);
  assert.equal(a2.options.filter((o) => o.correct).length, 1);
  assert.equal(a2.options.find((o) => o.correct).text.vi, 'Chưa chắc, vì chưa biết khoảng hở');
  assert.match(a2.explain.vi, /hở 4 cm thì mỗi đầu chỉ còn 9 cm/);
  assert.match(a2.explain.en, /4 cm gap leaves 9 cm ends/);
  assert.ok(a2.options.every((o) => !/\d+ cm.*\d+ cm/.test(o.text.vi)), 'no option carries the calculation');
});

test('m4-flag-gaps: every multiple-choice answer is recomputed; options carry no reasons', () => {
  const { lesson, models } = loadLessonEnv();
  const { stringLength } = models['m4-flag-gaps/bunting-string'];
  const qs = lesson.steps.why.blocks.filter((b) => b.type === 'check').map((b) => b.question).concat(lesson.steps.practice.questions, lesson.steps.apply.questions);
  const byId = (id) => qs.find((q) => q.id === id);
  const only = (o, value, vi, en, name) => {   // the one correct option is the computed value, every option is just a number and its unit
    const right = o.options.filter((x) => x.correct);
    assert.equal(right.length, 1, name);
    assert.equal(right[0].text.vi, vi(value), name); assert.equal(right[0].text.en, en(value), name);
    o.options.forEach((x) => { const n = Number(x.text.vi.match(/\d+/)[0]); assert.equal(x.text.vi, vi(n), name); assert.equal(x.text.en, en(n), name); });
    assert.equal(new Set(o.options.map((x) => x.text.vi)).size, 4, name);
  };
  const cm = (n) => n + ' cm';
  const flagsFor = (gaps) => { let n = 1; while (stringLength(n, 1, 1, 1).gaps < gaps) n++; return n; };
  assert.equal(flagsFor(6), 7);
  only(byId('m4fg-w1'), flagsFor(6), (n) => n + ' lá cờ', (n) => n + ' flags', 'w1');
  only(byId('m4fg-w2'), stringLength(1, 18, 5, 9).total, cm, cm, 'w2');
  const inner = 5 * 10 + 4 * 4;
  assert.equal(inner, 66);
  assert.equal(stringLength(5, 10, 4, 7).total - 2 * 7, inner);
  only(byId('m4fg-p2'), inner, cm, cm, 'p2');
  only(byId('m4fg-p2').variants[0], stringLength(5, 10, 4, 7).total - stringLength(4, 10, 4, 7).total, (n) => 'Ngắn đi ' + cm(n), (n) => cm(n) + ' shorter', 'p2 variant');
  assert.doesNotMatch(JSON.stringify(byId('m4fg-p2').variants), /66/, 'the variant does not print the answer of the main question');
  assert.doesNotMatch(byId('m4fg-p2').figure.svg + JSON.stringify(byId('m4fg-p2').figure.alt), /66|4 khoảng|4 gaps/);
  assert.ok(byId('m4fg-p4').prompt.vi.includes('4 lá cờ') && byId('m4fg-p4').prompt.vi.includes('thêm 7 cm'));
  only(byId('m4fg-p4'), stringLength(4, 12, 5 + 7, 10).total - stringLength(4, 12, 5, 10).total, cm, cm, 'p4');
  only(byId('m4fg-p5'), 8, (n) => n + ' khoảng hở', (n) => n + ' gaps', 'p5');
  const cut = { 'Cắt mỗi đầu dây 6 cm': 2 * 6, 'Cắt mỗi đầu dây 3 cm': 2 * 3, 'Thu mỗi khoảng hở 2 cm': 4 * 2, 'Thu mỗi khoảng hở 1 cm': 4 * 1 };
  byId('m4fg-a1').options.forEach((o) => { assert.ok(o.text.vi in cut, o.text.vi); assert.equal(o.correct, cut[o.text.vi] === 6); });
  assert.doesNotMatch(byId('m4fg-p1').wrongFeedback.vi + byId('m4fg-p1').wrongFeedback.en, /\b5\b/, 'the hint does not count the gaps for the child');
  const alt = lesson.steps.hook.figure.alt;
  assert.doesNotMatch(alt.vi + alt.en, /3 khoảng|3 gaps|83/, 'the hook alt text does not give half of the answer');
});

test('m4-flag-gaps: one wording of the gap rule in the lesson and the widget', () => {
  const { lesson } = loadLessonEnv();
  const src = ['lesson.js', 'widgets.js'].map((n) => fs.readFileSync([path.join(__dirname, n), path.resolve(__dirname, '../lessons/m4-flag-gaps', n)].find((p) => fs.existsSync(p)), 'utf8')).join('\n');
  assert.doesNotMatch(src, /ít hơn/);
  assert.doesNotMatch(src, /0 gap\b(?!s)|\b0 hở|Các hở|Đếm hở/);
  assert.ok((src.match(/kém số cờ 1 đơn vị/g) || []).length >= 10);
  assert.match(lesson.steps.why.blocks[0].items[0].text.vi, /^Số khoảng hở kém số cờ 1 đơn vị/);
  assert.equal(lesson.steps.summary.keyPoints[0].text.en, 'There is 1 fewer gap than flags.');
});

test('m4-flag-gaps: SVG drawings have exact flag counts, gap counts, and scale proportions', () => {
  const { lesson, models } = loadLessonEnv();
  const { renderBuntingSvg } = models['m4-flag-gaps/bunting-string'];

  function inspectBunting(svg) {
    const flags = [...svg.matchAll(/<polygon class="flag" points="([\d.]+),[\d.]+ ([\d.]+),/g)]
      .map((m) => Number(m[2]) - Number(m[1]));
    const gaps = [...svg.matchAll(/<line class="gap" x1="([\d.]+)"[^>]*x2="([\d.]+)"/g)]
      .map((m) => Number(m[2]) - Number(m[1]));
    return { flags, gaps };
  }

  // Hook: 4 flags (12 cm), 3 gaps (5 cm) -> ratio 12:5 = 2.4
  const hook = inspectBunting(lesson.steps.hook.figure.svg);
  assert.equal(hook.flags.length, 4);
  assert.equal(hook.gaps.length, 3);
  assert.ok(Math.abs(hook.flags[0] / hook.gaps[0] - 12 / 5) < 0.05);

  // p2: 5 flags (10 cm), 4 gaps (4 cm) -> ratio 10:4 = 2.5
  const p2 = lesson.steps.practice.questions.find((q) => q.id === 'm4fg-p2');
  const p2Svg = inspectBunting(p2.figure.svg);
  assert.equal(p2Svg.flags.length, 5);
  assert.equal(p2Svg.gaps.length, 4);
  assert.ok(Math.abs(p2Svg.flags[0] / p2Svg.gaps[0] - 10 / 4) < 0.05);

  // Widget: 5 flags (15 cm), 4 gaps (5 cm) -> ratio 3:1; and 1 flag -> 0 gaps
  const w5 = inspectBunting(renderBuntingSvg(5, 5, 100));
  assert.equal(w5.flags.length, 5);
  assert.equal(w5.gaps.length, 4);
  assert.ok(Math.abs(w5.flags[0] / w5.gaps[0] - 3) < 0.05);

  const w1 = inspectBunting(renderBuntingSvg(1, 5, 100));
  assert.equal(w1.flags.length, 1);
  assert.equal(w1.gaps.length, 0);
});

test('m4-flag-gaps: Rule 91 on every lesson figure and every widget state', () => {
  const { lesson, models } = loadLessonEnv();
  const { renderBuntingSvg } = models['m4-flag-gaps/bunting-string'];
  const figs = allSvgs91(lesson.steps);
  assert.equal(figs.length, 9);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  for (const n of [1, 3, 4, 5]) for (const gap of [5, 10]) {
    const svg = renderBuntingSvg(n, gap, 100);
    checkRule91Svg(svg, 'widget ' + n + ' flags, gap ' + gap);
    const head = enTexts91(svg)[0];
    assert.equal(head, n + (n === 1 ? ' flag, ' : ' flags, ') + (n - 1) + ' gaps (' + gap + ' cm)');
  }
  assert.equal(enTexts91(lesson.steps.practice.questions.find((q) => q.id === 'm4fg-p2').figure.svg).filter((t) => t === '7 cm').length, 2, 'both end lengths stay visible in English mode');
});

test('m4-flag-gaps: Rule 91 validator negative self-tests', rule91Negatives);
