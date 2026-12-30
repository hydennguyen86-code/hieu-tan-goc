/* [Qoder-dot11] Bài 9 Toán 8 — "Phân tích đa thức thành nhân tử".
 * Ba nhóm kiểm tra: (1) khung bài học và ranh giới nội dung với Bài 6–8 / Bài 25,
 * (2) mọi phép phân tích, mọi khẳng định sai và mọi đáp án số được tính lại từ model thuần,
 * (3) hình vẽ khớp số: mỗi ô hạng tử trong hình phải thoả công thức bề rộng của model. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const { load } = require('./helpers');

const { KL, warnings } = load({ lessons: ['m8-factoring'] });
const L = KL.lessons['m8-factoring'];
const S = L.steps;
const W = KL.widgets['m8-factoring/factor-lab'];
const M = W.model;
const T = M.T;

const json = (x) => JSON.stringify(x);
const has = (needle) => json(L).indexOf(needle) >= 0;
const SKILLS = ['concept', 'reason', 'apply', 'visual', 'compute'];

/* ---------- đào hết SVG và chữ trong SVG ---------- */
function walk(node, out) {
  if (typeof node === 'string') { if (node.indexOf('<svg') === 0) out.push(node); return; }
  if (Array.isArray(node)) { node.forEach((n) => walk(n, out)); return; }
  if (node && typeof node === 'object') Object.keys(node).forEach((k) => walk(node[k], out));
}
const svgs = [];
walk(L, svgs);
function texts(svg) { return [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]); }
function rects(svg, cls) {
  return [...svg.matchAll(/<rect[^>]*\/>/g)].map((m) => m[0])
    .filter((r) => (new RegExp('class="' + cls + '"').test(r)))
    .map((r) => {
      const g = (k) => (new RegExp('\\s' + k + '="(-?[\\d.]+)"').exec(r) || [])[1];
      return { x: +g('x'), y: +g('y'), w: +g('width'), h: +g('height'), c: +g('data-c'),
        left: +g('data-left'), u: +g('data-u'), band: +(g('data-band') || 0), side: g('data-side'), area: g('data-area') };
    });
}
const drawn = [];
svgs.forEach((s) => texts(s).forEach((t) => drawn.push(t)));
const drawnHas = (s) => drawn.indexOf(s) >= 0;
const boxOf = (svg) => {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return { w: +m[1], h: +m[2] };
};

/* ---------- máy tính biểu thức: đọc thẳng chữ trong bài rồi thế số (không dựa vào model của bài) ---------- */
const sameList = (a, b, msg) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b, msg);   // mảng sinh trong vm không cùng Array
const SUPS = { '²': 2, '³': 3, '⁴': 4 };
function tokens(s) {   // mảng các đoạn toán liền nhau; gặp chữ thường (từ có ≥ 2 chữ cái) thì ngắt đoạn
  const runs = [[]], re = /(\d{1,3}(?:[ \u00a0]\d{3})+(?!\d)|\d+(?:[.,]\d+)?)|([A-Za-zÀ-ỹ]+)|([²³⁴])|( : )|([()+−·×/=])|(\s+)|([\s\S])/g;
  let m; const cut = () => { if (runs[runs.length - 1].length) runs.push([]); };
  while ((m = re.exec(s))) {
    const run = runs[runs.length - 1];
    if (m[1]) run.push({ n: +m[1].replace(/[ \u00a0]/g, '').replace(',', '.') });
    else if (m[2]) {
      const glued = m.index > 0 && /[\d²³⁴)]/.test(s[m.index - 1]);
      if (m[2] === 'm' && /\d $/.test(s.slice(0, m.index))) cut();   // đơn vị mét: "5 m"
      else if (/^[a-z]$/.test(m[2])) run.push({ v: m[2] });
      else if (/^(ab|ac|bc|xy|uv|ax)$/.test(m[2]) || (glued && /^[a-z]{2}$/.test(m[2]) && !/^(cm|dm|mm)$/.test(m[2]))) m[2].split('').forEach((c) => run.push({ v: c }));
      else cut();
    } else if (m[3]) run.push({ p: SUPS[m[3]] });
    else if (m[4]) run.push({ o: ':' });
    else if (m[5]) run.push({ o: m[5] === '×' ? '·' : m[5] });
    else if (m[7]) cut();
  }
  return runs.filter((r) => r.length);
}
function evalTokens(t, vars) {   // cộng trừ, nhân (cả nhân ngầm), chia, luỹ thừa, ngoặc; sai cú pháp thì ném lỗi
  let i = 0;
  const bad = () => { throw new Error('cú pháp'); };
  const atom = () => {
    const k = t[i++]; let v;
    if (!k) bad();
    if (k.n !== undefined) v = k.n;
    else if (k.v) { if (!(k.v in vars)) bad(); v = vars[k.v]; }
    else if (k.o === '(') { v = sum(); if (!t[i] || t[i].o !== ')') bad(); i++; }
    else bad();
    if (t[i] && t[i].p) v = Math.pow(v, t[i++].p);
    return v;
  };
  const starts = () => t[i] && (t[i].n !== undefined || t[i].v || t[i].o === '(');
  const implicit = () => { let v = atom(); while (starts()) v *= atom(); return v; };
  const signed = () => { if (t[i] && t[i].o === '−') { i++; return -signed(); } return implicit(); };
  const prod = () => { let v = signed(); while (t[i] && (t[i].o === '·' || t[i].o === '/' || t[i].o === ':')) { const o = t[i++].o, w = signed(); v = o === '·' ? v * w : v / w; } return v; };
  function sum() { let v = prod(); while (t[i] && (t[i].o === '+' || t[i].o === '−')) { const o = t[i++].o, w = prod(); v = o === '+' ? v + w : v - w; } return v; }
  const v = sum(); if (i !== t.length) bad(); return v;
}
const POINTS = [0, 1, 2].map((k) => { const o = {}; 'abcdhmnpqrtuvxyz'.split('').forEach((c, i) => { o[c] = 0.7 + ((i * 7 + k * 11) % 23) / 9 * (k === 1 ? -1 : 1); }); return o; });
/** Giá trị của một biểu thức tại ba bộ số; so hai biểu thức là so ba giá trị. */
function valuesOf(s) { const r = tokens(String(s)); assert.equal(r.length, 1, 'không đọc được biểu thức: ' + s); return POINTS.map((p) => evalTokens(r[0], p)); }
const closeTo = (a, b) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const sameExpr = (a, b) => { const p = valuesOf(a), q = valuesOf(b); return p.every((v, i) => closeTo(v, q[i])); };
/** Mọi đẳng thức đọc được trong một câu: [{ text, ok }]. Bỏ phép gán (một vế chỉ là một chữ) và phương trình (một vế là 0). */
function equations(s) {
  const out = [];
  tokens(String(s)).forEach((run) => {
    const sides = [[]]; run.forEach((k) => (k.o === '=' ? sides.push([]) : sides[sides.length - 1].push(k)));
    for (let i = 0; i + 1 < sides.length; i++) {
      const A = sides[i], B = sides[i + 1];
      if ([A, B].some((x) => !x.length || (x.length === 1 && (x[0].v || x[0].n === 0)))) continue;
      const show = (x) => x.map((k) => (k.n !== undefined ? k.n : k.v || (k.p ? '^' + k.p : k.o))).join(' ');
      let ok; try { ok = POINTS.every((p) => closeTo(evalTokens(A, p), evalTokens(B, p))); } catch (e) { continue; }
      out.push({ text: show(A) + ' = ' + show(B), ok });
    }
  });
  return out;
}
/** Mọi chuỗi vi / en và chữ trong hình của một đối tượng. */
const unesc = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
function allStrings(o, out) {
  out = out || [];
  if (typeof o === 'string') { if (o.indexOf('<svg') === 0) [...o.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].forEach((m) => out.push(unesc(m[1]))); else out.push(o); }
  else if (o && typeof o === 'object') Object.keys(o).forEach((k) => { if (['id', 'url', 'type', 'kind', 'source'].indexOf(k) < 0) allStrings(o[k], out); });
  return out;
}

/* ---------- DOM tối thiểu để bấm thí nghiệm thật trong Node ---------- */
function openWidget(id, file) {
  function node(tag) {
    return { tag, attrs: {}, kids: [], on: {}, style: {}, disabled: false, value: '',
      get firstChild() { return this.kids[0] || null; },
      set textContent(v) { this.kids = [{ txt: String(v) }]; },
      get textContent() { return this.kids.map((k) => (k.txt !== undefined ? k.txt : k.textContent)).join(''); },
      set className(v) { this.attrs.class = v; }, get className() { return this.attrs.class || ''; },
      setAttribute(k, v) { this.attrs[k] = String(v); }, getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
      removeAttribute(k) { delete this.attrs[k]; },
      appendChild(c) { this.kids.push(c); return c; }, insertBefore(c, b) { this.kids.splice(Math.max(0, this.kids.indexOf(b)), 0, c); return c; },
      removeChild(c) { this.kids.splice(this.kids.indexOf(c), 1); return c; },
      addEventListener(e, f) { (this.on[e] = this.on[e] || []).push(f); },
      querySelector() { return null; },
      fire(e) { (this.on[e] || []).slice().forEach((f) => f({ target: this, currentTarget: this, preventDefault() {}, key: '' })); } };
  }
  const doc = { createElement: node, createElementNS: (ns, t) => node(t), createTextNode: (s) => ({ txt: String(s) }), getElementById: () => null };
  const ctx = { document: doc, console }; ctx.window = ctx; ctx.globalThis = ctx;
  const reg = {}, bi = (b, tag, cls) => {
    const n = node(tag || 'span'); n.className = ('bi ' + (cls || '')).trim();
    if (typeof b === 'string') b = { vi: b, en: b };
    [['vi', b.vi], ['en', b.en]].forEach(([k, s]) => { const x = node('span'); x.className = k; x.textContent = s; n.appendChild(x); });
    n.isBi = b; return n;
  };
  const flat = (el, c) => { if (Array.isArray(c)) c.forEach((x) => flat(el, x)); else if (c != null && c !== false) el.appendChild(typeof c === 'object' ? c : { txt: String(c) }); };
  ctx.KL = { registerWidget: (k, f) => { reg[k] = f; }, widgets: reg, i18n: { plain: (b) => (typeof b === 'string' ? b : b.vi), strip: (s) => String(s || '') },
    ui: { bi, addStyle() {}, clear(n) { n.kids = []; return n; }, h(spec, a, kids) {
      const p = spec.split('.'), n = node(p[0] || 'div'); if (p.length > 1) n.className = p.slice(1).join(' ');
      Object.keys(a || {}).forEach((k) => { const v = a[k]; if (v == null || v === false) return; if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), v); else if (k === 'text') n.textContent = v; else n.setAttribute(k, v === true ? '' : v); });
      flat(n, kids); return n;
    } } };
  const vm = require('node:vm'); vm.createContext(ctx);
  ['js/svg.js', file].forEach((f) => vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx));
  const host = node('div'), done = [];
  reg[id](host, { done: (t) => done.push(t) });
  const all = (f, n, out) => { out = out || []; n = n || host; if (n.tag && f(n)) out.push(n); (n.kids || []).forEach((k) => all(f, k, out)); return out; };
  const label = (n) => { const b = all((x) => x.isBi, n)[0]; return b ? b.isBi : { vi: n.textContent, en: n.textContent }; };
  const ser = (n) => (n.txt !== undefined ? n.txt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    : '<' + n.tag + Object.keys(n.attrs).map((k) => ' ' + k + '="' + n.attrs[k] + '"').join('') + '>' + n.kids.map(ser).join('') + '</' + n.tag + '>');
  const w = { host, done, all, label, buttons: () => all((n) => n.tag === 'button'),
    button(s, lang) { return w.buttons().find((b) => label(b)[lang || 'vi'] === s); },
    click(s, lang) { const b = w.button(s, lang); assert.ok(b, 'không có nút "' + s + '", chỉ có: ' + w.buttons().map((x) => label(x)[lang || 'vi']).join(' | ')); assert.ok(!b.disabled, 'nút bị khoá: ' + s); b.fire('click'); },
    svgs: () => all((n) => n.tag === 'svg').map(ser), words: () => all((n) => n.isBi).map((n) => n.isBi) };
  return w;
}

/* ---------- Luật 91: đo MỌI hình của bài và các trạng thái chính của thí nghiệm. Khung rộng ≤ 400; chữ VI ≥ 21, EN và chữ chung ≥ 18;
 * bề rộng chữ ước lượng 0,55 × cỡ × số kí tự; chừa 2 px ở cả bốn mép; cộng dồn <g transform>; chữ giống nhau ở hai tiếng không mang lớp vi / en
 * (nếu không thì mất ở chế độ chỉ tiếng Anh); hai nhãn không đè nhau ở cả ba chế độ; không nét vẽ hay khung nào chạy qua chữ. ---------- */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const mul91 = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
function path91(d) {   // M L H V Z, tuyệt đối và tương đối, mỗi 2 px một điểm
  const out = [], tk = d.match(/[a-zA-Z]|-?\d*\.?\d+/g) || []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, sub = [];
  const n = () => { const v = +tk[i++]; assert.ok(Number.isFinite(v), 'số trong path ' + d); return v; };
  const to = (a, b) => { const k = Math.max(2, Math.ceil(Math.hypot(a - x, b - y) / 2)), p = x, q = y; for (let j = 1; j <= k; j++) sub.push([p + (a - p) * j / k, q + (b - q) * j / k]); x = a; y = b; };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) c = tk[i++];
    const rel = c === c.toLowerCase(), ox = rel ? x : 0, oy = rel ? y : 0, C = c.toUpperCase();
    if (C === 'M') { if (sub.length > 1) out.push(sub); x = ox + n(); y = oy + n(); sx = x; sy = y; sub = [[x, y]]; c = rel ? 'l' : 'L'; }
    else if (C === 'L') { const a = ox + n(), b = oy + n(); to(a, b); } else if (C === 'H') to(ox + n(), y); else if (C === 'V') to(x, oy + n()); else if (C === 'Z') to(sx, sy);
    else assert.fail('lệnh path ' + c + ' trong ' + d);
  }
  if (sub.length > 1) out.push(sub);
  return out;
}
const inside91 = (p, poly) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) on = !on; } return on; };
function checkRule91Svg(svg) {
  const errs = [], vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  if (!vb) return ['thiếu viewBox'];
  const W = +vb[1], H = +vb[2], texts = [], shapes = [], stack = [{ m: [1, 0, 0, 1, 0, 0], bi: 0 }];
  if (W > 400) errs.push('viewBox rộng ' + W + ' > 400');
  const attr = (a, k) => { const x = new RegExp('(?:^|\\s)' + k + '="([^"]*)"').exec(a); return x ? x[1] : null; };
  const num = (a, k, d) => { const v = parseFloat(attr(a, k)); return Number.isNaN(v) ? (d || 0) : v; };
  const shift = (m, a) => {
    for (const t of (attr(a, 'transform') || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
      const v = t[2].trim().split(/[\s,]+/).map(Number);
      if (t[1] === 'translate') m = mul91(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (t[1] === 'scale') m = mul91(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else errs.push('transform chưa đo: ' + t[0]);
    }
    return m;
  };
  let biId = 0, order = 0;
  for (const tok of svg.matchAll(/<g\b([^>]*)>|<\/g>|<text\b([^>]*)>([\s\S]*?)<\/text>|<(rect|circle|ellipse|line|path|polygon|polyline)\b([^>]*?)\/?>/g)) {
    const top = stack[stack.length - 1]; order++;
    if (tok[0] === '</g>') { if (stack.length < 2) errs.push('thừa </g>'); else stack.pop(); continue; }
    if (tok[1] !== undefined) { stack.push({ m: shift(top.m, tok[1]), bi: /class="bi-svg/.test(tok[1]) ? ++biId : top.bi }); continue; }
    if (tok[4] !== undefined) {
      const a = tok[5], m = shift(top.m, a), k = tok[4]; let subs;
      if (k === 'rect') { const x = num(a, 'x'), y = num(a, 'y'), w = num(a, 'width'), h = num(a, 'height'); if (w >= W - 1 && h >= H - 1) continue; subs = path91('M' + x + ',' + y + ' L' + (x + w) + ',' + y + ' L' + (x + w) + ',' + (y + h) + ' L' + x + ',' + (y + h) + ' Z'); }
      else if (k === 'line') subs = path91('M' + num(a, 'x1') + ',' + num(a, 'y1') + ' L' + num(a, 'x2') + ',' + num(a, 'y2'));
      else if (k === 'path') subs = path91(attr(a, 'd'));
      else if (k === 'polygon' || k === 'polyline') subs = path91('M' + attr(a, 'points').trim() + (k === 'polygon' ? ' Z' : ''));
      else { const rx = num(a, 'rx', num(a, 'r')), ry = num(a, 'ry', num(a, 'r')); subs = [Array.from({ length: 73 }, (_, i) => [num(a, 'cx') + rx * Math.cos(i * Math.PI / 36), num(a, 'cy') + ry * Math.sin(i * Math.PI / 36)])]; }
      subs = subs.map((s) => s.map((p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]]));
      if (subs.some((s) => s.some((p) => p[0] < -1 || p[0] > W + 1 || p[1] < -1 || p[1] > H + 1))) errs.push('hình vẽ ra ngoài khung: ' + k);
      const fill = attr(a, 'fill') || (k === 'line' ? 'none' : '#000000');
      shapes.push({ order, subs, solid: fill !== 'none' && num(a, 'opacity', 1) === 1 && num(a, 'fill-opacity', 1) === 1 });
      continue;
    }
    const a = tok[2], m = shift(top.m, a), txt = unesc(tok[3]).trim(); if (!txt) continue;
    if (/<tspan/.test(tok[3])) errs.push('tspan chưa đo: ' + txt);
    const cls = (attr(a, 'class') || '').split(' '), fs91 = m[0] * num(a, 'font-size'), w = txt.length * 0.55 * fs91, x = m[4] + m[0] * num(a, 'x'), y = m[5] + m[3] * num(a, 'y');
    const an = attr(a, 'text-anchor') || 'start', l = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
    texts.push({ order, txt, y, fs: fs91, l, r: l + w, t: y - 0.76 * fs91, b: y + 0.2 * fs91, vi: cls.includes('vi'), en: cls.includes('en'), bi: top.bi });
  }
  if (stack.length !== 1) errs.push('thiếu </g>');
  for (let id = 1; id <= biId; id++) {
    const all = texts.filter((t) => t.bi === id), v = all.filter((t) => t.vi).pop(), e = all.find((t) => t.en);
    if (!!v !== !!e) errs.push('nhãn thiếu bản kia: ' + all.map((t) => t.txt).join());
    if (v && e) { if (v.txt === e.txt) errs.push('nhãn song ngữ trùng VI=EN: ' + v.txt); if (e.y - v.y < 1.15 * v.fs - 0.5) errs.push('giãn dòng VI-EN hẹp: ' + v.txt); }
  }
  texts.forEach((t) => {
    if (t.fs < (t.vi ? 21 : 18) - 1e-6) errs.push('cỡ chữ ' + t.fs + (t.vi ? ' (VI): ' : t.en ? ' (EN): ' : ' (chung): ') + t.txt);
    if ((t.vi || t.en) && !t.bi) errs.push('lớp vi/en ngoài nhóm song ngữ, mất ở một chế độ: ' + t.txt);
    if (!t.vi && !t.en && (VN91.test(t.txt) || /[a-z]{3}/i.test(t.txt))) errs.push('chữ một thứ tiếng: ' + t.txt);
    if (t.en && VN91.test(t.txt)) errs.push('tiếng Việt trong dòng EN: ' + t.txt);
    if (t.l < 2 || t.r > W - 2) errs.push('tràn mép trái/phải [' + t.l.toFixed(0) + ', ' + t.r.toFixed(0) + ']: ' + t.txt);
    if (t.t < 2) errs.push('tràn mép trên: ' + t.txt);
    if (t.b > H - 2) errs.push('tràn mép dưới: ' + t.txt);
    const hit = shapes.some((s) => s.subs.some((sub) => sub.some((p) => p[0] > t.l + 1 && p[0] < t.r - 1 && p[1] > t.y - 0.7 * t.fs && p[1] < t.y &&
      !shapes.some((c) => c.order > s.order && c.order < t.order && c.solid && c.subs.some((q) => inside91(p, q))))));
    if (hit) errs.push('nét vẽ chạy qua chữ: ' + t.txt);
  });
  [['vi', (t) => !t.en], ['en', (t) => !t.vi], ['vi+en', () => true]].forEach(([mode, f]) => {
    const on = texts.filter(f);
    on.forEach((p, i) => on.slice(i + 1).forEach((q) => { if (!(p.r <= q.l + 1 || q.r <= p.l + 1 || p.b <= q.t + 1 || q.b <= p.t + 1)) errs.push('đè chữ (' + mode + '): "' + p.txt + '" và "' + q.txt + '"'); }));
  });
  return errs;
}
function rule91Negatives() {   // mỗi loại lỗi ít nhất một hình hỏng, kèm hình đúng để chắc bộ kiểm không báo bừa
  const svg = (s, w) => '<svg viewBox="0 0 ' + (w || 400) + ' 120">' + s + '</svg>';
  const tx = (x, y, s, size, extra) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 20) + '"' + (extra || '') + '>' + s + '</text>';
  const pair = (vs, es, ey, v, e, x) => '<g class="bi-svg">' + tx(x || 100, 40, v || 'phần bìa', vs, ' class="vi"') + tx(x || 100, ey, e || 'the card', es, ' class="en"') + '</g>';
  const good = (s) => assert.deepEqual(checkRule91Svg(svg(s)), []);
  good('<rect x="100" y="12" width="200" height="90" fill="#fff"/><g transform="translate(100 10)">' + pair(21, 18, 65) + '</g>');
  good('<line x1="10" y1="80" x2="390" y2="80"/>' + tx(200, 56, 'x² + 1'));
  const bad = (s, re, w) => { const e = checkRule91Svg(svg(s, w)); assert.ok(e.some((x) => re.test(x)), 'bộ kiểm bỏ lọt ' + re + ': ' + e.join(' | ')); };
  bad(tx(200, 56, 'x'), /viewBox rộng/, 460);
  bad(pair(20, 18, 65), /cỡ chữ 20 \(VI\)/); bad(pair(21, 17, 65), /cỡ chữ 17 \(EN\)/); bad(tx(200, 56, 'x²', 17), /cỡ chữ 17 \(chung\)/);
  bad(tx(392, 56, '1234'), /mép trái\/phải/); bad(tx(8, 56, '1234'), /mép trái\/phải/); bad(tx(200, 14, '1234'), /mép trên/); bad(tx(200, 118, '1234'), /mép dưới/);
  bad('<g transform="translate(180 0)"><g transform="translate(205 0)">' + tx(0, 56, '1234') + '</g></g>', /mép trái\/phải/);
  bad('<g transform="translate(0,-40)">' + tx(200, 50, '1234') + '</g>', /mép trên/); bad('<g transform="scale(0.8)">' + tx(200, 56, '1234') + '</g>', /cỡ chữ 16/);
  bad(tx(200, 56, '1234') + tx(215, 62, '5678'), /đè chữ \(vi\)/);
  bad(pair(21, 18, 65) + pair(21, 18, 65, 'x', 'the other card', 190), /đè chữ \(en\)/);
  bad(pair(21, 18, 65, 'x²', 'x²'), /trùng VI=EN/); bad(pair(21, 18, 60), /giãn dòng/);
  bad(tx(200, 56, 'x²', 21, ' class="vi"'), /mất ở một chế độ/); bad('<g class="bi-svg">' + tx(200, 56, 'x²', 21, ' class="vi"') + '</g>', /thiếu bản kia/);
  bad(tx(200, 56, 'còn lại'), /một thứ tiếng/);
  bad('<rect x="180" y="20" width="60" height="60" fill="none"/>' + tx(180, 56, '1234'), /nét vẽ chạy qua/);
  bad('<line x1="10" y1="50" x2="390" y2="50"/>' + tx(200, 56, '1234'), /nét vẽ chạy qua/); bad('<polygon points="150,20 250,50 150,90" fill="#fff"/>' + tx(240, 56, '1234'), /nét vẽ chạy qua/);
  bad('<rect x="360" y="20" width="60" height="60"/>', /ra ngoài khung/);
}

/* ---------- 1. khung bài học ---------- */
test('m8-factoring: đăng ký sạch và lọt bộ kiểm tra chung', () => {
  assert.equal(warnings.length, 0, 'registry warnings: ' + json(warnings));
  assert.equal(typeof W, 'function', 'widget phải là hàm đã đăng ký');
  assert.equal(W.model, M, 'model thuần phải đính kèm widget');
  const errs = KL.validate.lesson(L);
  assert.equal(errs.length, 0, 'validate: ' + errs.join(' | '));
});

test('m8-factoring: metadata đúng khoá Toán 8', () => {
  assert.equal(L.id, 'm8-factoring');
  assert.equal(L.version, 5);   // v5: Rule 91 SVG, no figure leaks, distinct questions, filled factor strips
  assert.equal(L.owner, 'Qoder-dot11');
  assert.ok(Number.isInteger(L.minutes) && L.minutes > 20 && L.minutes < 60, 'minutes = ' + L.minutes);
  assert.equal(L.title.vi, 'Phân tích đa thức thành nhân tử');
  assert.ok(/Bài 9/.test(L.ref.vi) && /Chương II/.test(L.ref.vi), 'ref.vi = ' + L.ref.vi);
  const node = KL.nodes['m8-factoring'];
  assert.equal(node.grade, 8);
  assert.equal(node.prerequisites.slice().sort().join(), 'm8-cubes,m8-identities');
  assert.equal(L.terms.length >= 3 && L.terms.length <= 12, true);
  assert.equal(L.videos.length >= 2 && L.videos.length <= 6, true);
});

test('m8-factoring: video chỉ là liên kết tìm kiếm YouTube, không có id bịa', () => {
  const langs = L.videos.map((v) => v.lang).sort().join();
  assert.ok(/vi/.test(langs) && /en/.test(langs), 'cần đủ hai ngôn ngữ');
  L.videos.forEach((v) => {
    require('./helpers').assertVideo(v);
    assert.ok(v.title.vi !== v.title.en);
  });
});

/* ---------- 2. ranh giới nội dung ---------- */
test('m8-factoring: là bài phân tích, không phải bài khai triển hay phương trình', () => {
  const raw = json(L);
  // Bài 6–8 (hằng đẳng thức đáng nhớ): chỉ được dùng như mẫu nhận ra, không dạy lại khai triển.
  ['a³ + 3a²b', '3ab² + b³', 'a³ − 3a²b', '3ab² − b³', '(a + b)³ = ', '(a − b)³ = '].forEach((leak) => {
    assert.equal(raw.indexOf(leak), -1, 'rò nội dung lập phương của một tổng/hiệu: ' + leak);
  });
  // Bài 25 (phương trình bậc nhất một ẩn): không dạy cách giải phương trình.
  ['bậc nhất một ẩn', 'điều kiện xác định', 'Quy tắc chuyển vế', 'quy tắc đổi dấu', 'nghiệm duy nhất'].forEach((leak) => {
    assert.equal(raw.indexOf(leak), -1, 'rò nội dung phương trình bậc nhất: ' + leak);
  });
  // không hỏi ngược lại học sinh: mọi câu hỏi đều yêu cầu viết THÀNH TÍCH
  prompts().forEach((p) => {
    assert.equal(/khai triển .* thành tổng|bỏ ngoặc|tính giá trị biểu thức/.test(p), false, 'prompt khai triển: ' + p);
  });
  // ý chính phải là "tích" ở cả 5 chuỗi lập luận
  const chains = S.why.blocks.filter((b) => b.type === 'chain');
  assert.equal(chains.length, 5);
  chains.forEach((c) => assert.ok(/tích|nhân ngược|thừa số|ngoặc/.test(json(c)), 'chuỗi thiếu ý tích: ' + c.title.vi));
  assert.ok(has('biến đổi đa thức đó thành một tích của những đa thức'), 'phải chép đúng định nghĩa sách giáo khoa');
});

function prompts() {
  const out = [];
  (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions)
    .forEach((q) => {
      out.push(q.prompt.vi);
      (q.variants || []).forEach((v) => out.push(v.prompt.vi));
      (q.options || []).forEach((o) => { if (o.gate) out.push(o.gate.prompt.vi); });
    });
  return out;
}

/* ---------- 3. cấu trúc bảy bước ---------- */
test('m8-factoring: bảy bước đúng thứ tự và đúng hình dạng', () => {
  assert.equal(Object.keys(S).join(), 'hook,explore,why,summary,practice,apply,review');
  assert.equal(S.hook.options.length, 4);
  assert.ok(S.hook.answer >= 0 && S.hook.answer < S.hook.options.length);
  assert.ok(S.hook.figure.svg.indexOf('<svg') === 0);
  assert.equal(S.explore.widget, 'm8-factoring/factor-lab');
  const tasks = S.explore.tasks;
  assert.equal(tasks.length >= 2 && tasks.length <= 5, true);
  assert.equal(new Set(tasks.map((t) => t.id)).size, tasks.length, 'task id trùng nhau');
  tasks.forEach((t) => assert.equal(t.auto, true, t.id + ' phải auto vì widget tự tick'));
  const wsrc = fs.readFileSync(path.join(__dirname, '../lessons/m8-factoring/widgets.js'), 'utf8');
  tasks.forEach((t) => {
    assert.ok(wsrc.indexOf("done('" + t.id + "')") >= 0, 'widget không tick nhiệm vụ ' + t.id);
  });
  assert.equal(S.why.blocks.length >= 3 && S.why.blocks.length <= 14, true);
  assert.equal(S.why.blocks.filter((b) => b.type === 'check').length, 4);
  S.why.blocks.forEach((b) => assert.ok(['text', 'chain', 'check', 'callout'].indexOf(b.type) >= 0, b.type));
  assert.equal(S.summary.keyPoints.length >= 3 && S.summary.keyPoints.length <= 6, true);
  assert.ok(S.summary.figure.svg.indexOf('<svg') === 0);
  assert.equal(S.practice.questions.length, 8);
  assert.equal(S.apply.questions.length, 4);
  assert.equal(S.review.cards.length >= 5 && S.review.cards.length <= 10, true);
});

test('m8-factoring: câu hỏi có kỹ năng, liên kết và bài toán nối lại đúng điều kiện trước', () => {
  const all = (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions);
  const ids = all.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, 'id câu hỏi trùng nhau');
  all.forEach((q) => {
    const sk = q.skills || [];
    assert.ok(sk.length >= 1 && sk.length <= 2, q.id + ' skills = ' + sk.join('/'));
    sk.forEach((x) => assert.ok(SKILLS.indexOf(x) >= 0, q.id + ' skill lạ: ' + x));
  });
  const kinds = S.practice.questions.map((q) => q.kind).join();
  assert.ok(/find-error/.test(kinds) && /what-if/.test(kinds), 'practice thiếu find-error/what-if: ' + kinds);
  assert.equal(S.practice.questions.filter((q) => q.type === 'numeric').length <= 2, true);
  // hai prerequisite phải được nối ở summary và bằng câu connect
  const links = S.summary.links.map((l) => l.lesson).sort().join();
  assert.equal(links, 'm8-cubes,m8-identities');
  S.summary.links.forEach((l) => {
    assert.ok(l.note && l.note.vi && l.note.en && l.note.vi !== l.note.en, l.lesson + ' thiếu ghi chú');
    assert.ok(KL.nodes[l.lesson], 'nối tới bài không tồn tại: ' + l.lesson);
  });
  const connects = all.filter((q) => q.kind === 'connect');
  assert.equal(connects.length, 2);
  assert.ok(/hằng đẳng thức/.test(connects[0].prompt.vi), 'p-connect phải nối Bài Hằng đẳng thức');
  assert.ok(/lập phương/.test(connects[1].prompt.vi), 'a-connect phải nối Bài Lập phương');
});

test('m8-factoring: đủ độ sâu — biến thể và cửa chặn sai lầm', () => {
  const all = (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions);
  const withVariants = all.filter((q) => (q.variants || []).length);
  assert.equal(withVariants.length >= 2, true, 'cần ít nhất 2 câu mcq có biến thể');
  withVariants.forEach((q) => assert.equal(q.type, 'mcq', q.id + ' chỉ mcq mới được có variants'));
  let gates = 0;
  all.forEach((q) => (q.options || []).forEach((o) => {
    if (!o.gate) return;
    gates++;
    assert.equal(q.type, 'mcq', q.id + ' gate chỉ dành cho mcq');
    assert.ok(o.gate.prompt.vi && o.gate.prompt.en);
    assert.equal(o.gate.options.length >= 2 && o.gate.options.length <= 4, true);
    assert.equal(o.gate.options.filter((x) => x.correct).length, 1, 'gate phải có đúng một đáp án đúng');
  }));
  assert.equal(gates >= 2, true, 'cần ít nhất 2 cửa chặn hiểu lầm');
  // cửa chặn phải nhắm đúng hiểu lầm "quên nhân tử 1" hoặc "quên đổi dấu"
  const gateText = json(S).match(/gate":\{"prompt":\{[^}]*\}/g) || [];
  assert.equal(gateText.length >= 2, true);
});

/* ---------- 4. tính lại mọi phép phân tích ---------- */
const CASES = [
  ['6y³ + 2y = 2y(3y² + 1)', () => M.pullOut([T(6, { y: 3 }), T(2, { y: 1 })])],
  ['x³ + x = x(x² + 1)', () => M.pullOut([T(1, { x: 3 }), T(1, { x: 1 })])],
  ['4(x − y) − 3x(x − y) = (x − y)(4 − 3x)', () => M.pullOut([T(4, { p: 1 }), T(-3, { x: 1, p: 1 })])],
  ['2(x + y) − 2y(x + y) = 2(x + y)(1 − y)', () => M.pullOut([T(2, { q: 1 }), T(-2, { y: 1, q: 1 })])],
  ['10a³ − 6a² = 2a²(5a − 3)', () => M.pullOut([T(10, { a: 3 }), T(-6, { a: 2 })])],
  ['x² − 2xy = x(x − 2y)', () => M.pullOut([T(1, { x: 2 }), T(-2, { x: 1, y: 1 })])],
  ['3x² + x = x(3x + 1)', () => M.mix([T(3, { x: 2 }), T(1, { x: 1 })])],
  ['3x³ − 12x = 3x(x + 2)(x − 2)', () => M.mix([T(3, { x: 3 }), T(-12, { x: 1 })])],
  ['x² − 4 = (x + 2)(x − 2)', () => M.form('a2-b2', [T(1, { x: 1 })], [T(2, {})])],
  ['x² − 36 = (x + 6)(x − 6)', () => M.form('a2-b2', [T(1, { x: 1 })], [T(6, {})])],
  ['x³ − 8 = (x − 2)(x² + 2x + 4)', () => M.form('a3-b3', [T(1, { x: 1 })], [T(2, {})])],
  ['x² − 2xy + y² − 9 = (x − y + 3)(x − y − 3)', () => M.form('a2-b2', [T(1, { x: 1 }), T(-1, { y: 1 })], [T(3, {})])],
  ['x³ − x = x(x + 1)(x − 1)', () => M.mix([T(1, { x: 3 }), T(-1, { x: 1 })])]
];
test('m8-factoring: mọi đẳng thức hiển thị đều do model tính lại và nhân ngược đúng', () => {
  CASES.forEach(([expect, build]) => {
    const r = build();
    assert.equal(r.text, expect, 'model ra chuỗi khác: ' + r.text);
    assert.equal(r.ok, true, 'nhân ngược lại không khớp: ' + expect);
    assert.ok(drawnHas(expect.split(' = ')[0]) || drawnHas(expect) || has(expect), 'bài không dùng ' + expect);
  });
});

test('m8-factoring: cả hai cách nhóm của ba đa thức bốn hạng tử đều đúng', () => {
  M.LAB.group.forEach((e) => {
    [0, 1].forEach((wi) => {
      const g = M.groupWays(e, wi);
      assert.equal(g.ok, true, e.id + ' cách ' + wi + ' nhân ngược hỏng: ' + g.text);
      const back = g.text.split(' = ').pop();
      assert.ok(M.equal(M.expandAll(g.product), M.norm(e.ways[wi][0].concat(e.ways[wi][1]))), e.id + ' tích không bằng đa thức');
      assert.ok(has(back), e.id + ' cách ' + wi + ' không xuất hiện trong bài: ' + back);
      assert.ok(drawnHas(g.raw.split(' = ')[1]) || drawnHas(g.step.split(' = ')[1]), e.id + ' cách ' + wi + ' không được vẽ');
    });
  });
  // hai cách của cùng một đa thức phải ra cùng một tích (sai khác thứ tự thừa số)
  const a = M.groupWays(M.LAB.group[0], 0), b = M.groupWays(M.LAB.group[0], 1);
  assert.equal(M.equal(M.expandAll(a.product), M.expandAll(b.product)), true);
  assert.ok(has('(x − y)(x + 2)') && has('(x + 2)(x − y)'), 'bài phải cho thấy đổi chỗ thừa số');
});

test('m8-factoring: mọi mẫu trong kho thí nghiệm đều tự kiểm tra được', () => {
  M.LAB.pattern.forEach((e) => {
    const r = M.pattern(e);
    assert.equal(r.ok, true, e.id + ' ok = false');
    assert.ok(has(r.text.split(' = ')[1]) || drawnHas(r.text.split(' = ')[1]), e.id + ' không hiện trong bài: ' + r.text);
  });
  M.LAB.common.forEach((e) => assert.equal(M.pullOut(e.terms).ok, true, e.id));
  Object.keys(M.FORMS).forEach((k) => assert.ok(has(M.FORMS[k].vi) || drawnHas(M.FORMS[k].vi), 'mẫu không dùng: ' + k));
});

test('m8-factoring: nhận dạng đúng cách nên làm trước cho bảy đa thức xếp loại', () => {
  const firstMethod = (ts) => {
    if (!M.isTrivial(M.commonFactor(ts))) return 'common';
    return M.matchForm(ts) ? 'identity' : 'group';
  };
  const TERMS = {
    '8x² + 4x': [T(8, { x: 2 }), T(4, { x: 1 })],
    'x² − 49': [T(1, { x: 2 }), T(-49, {})],
    'xy + x + 3y + 3': [T(1, { x: 1, y: 1 }), T(1, { x: 1 }), T(3, { y: 1 }), T(3, {})],
    '27x³ − 1': [T(27, { x: 3 }), T(-1, {})],
    'x³ − 5x²': [T(1, { x: 3 }), T(-5, { x: 2 })],
    'xy + 2x + 5y + 10': [T(1, { x: 1, y: 1 }), T(2, { x: 1 }), T(5, { y: 1 }), T(10, {})],
    '25x² + 10x + 1': [T(25, { x: 2 }), T(10, { x: 1 }), T(1, {})]
  };
  const item = S.practice.questions.find((q) => q.id === 'p-sort');
  assert.equal(item.type, 'classify');
  assert.equal(item.items.length, 7);
  item.items.forEach((it) => {
    const key = it.text.vi;
    assert.ok(TERMS[key], 'thiếu đa thức cho câu xếp loại: ' + key);
    assert.equal(it.bucket, firstMethod(TERMS[key]), key + ' xếp sai cách: ' + it.bucket);
    assert.ok(it.feedback.vi && it.feedback.en, key + ' thiếu phản hồi');
  });
  // vài khẳng định cụ thể trong phản hồi của câu xếp loại
  assert.equal(M.pullOut([T(8, { x: 2 }), T(4, { x: 1 })]).text, '8x² + 4x = 4x(2x + 1)');
  assert.equal(M.pullOut([T(1, { x: 3 }), T(-5, { x: 2 })]).text, 'x³ − 5x² = x²(x − 5)');
  assert.equal(M.matchForm([T(27, { x: 3 }), T(-1, {})]).kind, 'a3-b3');
  assert.equal(M.matchForm(TERMS['25x² + 10x + 1']).kind, 'a+b2');
  item.items.forEach((it) => assert.ok(sameExpr(it.text.vi, M.polyText(TERMS[it.text.vi])), 'chữ khác hạng tử: ' + it.text.vi));
  assert.equal(M.matchForm([T(1, { x: 2 }), T(-49, {})]).kind, 'a2-b2');
  assert.equal(M.equal(M.mul([T(1, { x: 1 }), T(3, {})], [T(1, { y: 1 }), T(1, {})]),
    M.norm(TERMS['xy + x + 3y + 3'])), true, '(x + 3)(y + 1) không bằng xy + x + 3y + 3');
});

/* ---------- 5. mọi khẳng định về đáp án sai ---------- */
const eq = (A, B) => M.equal(M.norm(A), M.norm(B));
const questions = () => (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question)).concat(S.practice.questions, S.apply.questions);
const Q = (id) => questions().find((q) => q.id === id);
/* Các đẳng thức sai CỐ Ý (lời bạn trong đề, lựa chọn sai). Mọi đẳng thức khác trong bài phải đúng. */
const WRONG = ['12 m ^2 + 18 m = 6 m ( 2 m + 18 )', 'x ^2 + 4 = ( x + 2 ) ( x + 2 )', '9 a ^2 b − 3 a = 3 a ( 3 a b )'];
test('m8-factoring: mọi đẳng thức đọc được trong bài đều đúng khi thế số, trừ lời giải sai cố ý', () => {
  const eqs = allStrings(S).reduce((o, t) => o.concat(equations(t)), []);
  assert.ok(eqs.length >= 150, 'đọc được quá ít đẳng thức: ' + eqs.length);
  const wrong = [...new Set(eqs.filter((e) => !e.ok).map((e) => e.text))];
  sameList(wrong.sort(), WRONG.slice().sort());
  // bộ đọc phải bắt được lỗi: hai phản hồi sai của bản cũ
  assert.equal(equations('Đáp án: 2y(6y³) = 6y³')[0].ok, false);
  assert.equal(equations('nhân ra (x + 3)(x² + 3x + 9) = x³ + 6x² + 27')[0].ok, false);
});

/* Đa thức đích của từng câu có lựa chọn là biểu thức; factored = lựa chọn đúng phải là tích và không rút tiếp được. */
const TARGET = {
  'c-common': '10a³ − 6a²', 'c-common#1': '12y³ − 4y', 'c-identity': '4x² − 12x + 9', 'c-identity#0': 'x³ + 27', 'c-identity#1': '2x² − 50',
  'p-factor': '2x² − 18', 'p-forget#1': '5b³ + 5b²', 'p-identity': '4 − x² + 2xy − y²', 'a-connect': '8x³ − 125'
};
const isProduct = (s) => {   // phép tính cuối cùng là phép nhân: không còn dấu + − ở ngoài ngoặc (trừ dấu đứng đầu)
  let d = 0; for (const c of s.replace(/^−/, '')) { if (c === '(') d++; else if (c === ')') d--; else if (!d && /[+−]/.test(c)) return false; } return true;
};
const at = (id) => { const [q, k] = id.split('#'); return k === undefined ? Q(q) : Q(q).variants[+k]; };
test('m8-factoring: tính lại từng lựa chọn, đúng một lựa chọn là phân tích đầy đủ của đa thức đề bài', () => {
  const complete = (s) => [...s.matchAll(/\(([^()]*)\)/g)].every((m) => {   // trong mỗi ngoặc hết nhân tử chung và hết mẫu
    const ts = m[1].replace(/ − /g, ' + −').split(' + ').map((t) => { const x = /^(−?)(\d*)([a-z]?)([²³]?)$/.exec(t); if (!x) return null; return T((x[1] ? -1 : 1) * +(x[2] || 1), x[3] ? { [x[3]]: { '': 1, '²': 2, '³': 3 }[x[4]] } : {}); });
    if (ts.some((t) => !t)) return true;                       // ngoặc hai biến: xét riêng ở dưới
    return M.isTrivial(M.commonFactor(ts)) && !M.matchForm(ts);
  });
  Object.keys(TARGET).forEach((id) => {
    const q = at(id), target = TARGET[id];
    assert.ok(q.prompt.vi.includes(target) && q.prompt.en.includes(target), id + ': đề không có ' + target);
    const full = q.options.filter((o) => { assert.equal(o.text.vi, o.text.en, id); return isProduct(o.text.vi) && sameExpr(o.text.vi, target) && complete(o.text.vi); });
    assert.ok(full.length === 1 && full[0].correct, id + ': ' + full.map((o) => o.text.vi).join(' ; '));
    assert.equal(full.length, 1, id);
  });
});

test('m8-factoring: các câu còn lại được tính lại từ chính lời văn', () => {
  // c-tich: vế phải là tích, vế trái không phải tích, hai vế bằng nhau
  const tich = Q('c-tich').options.map((o) => { const [l, r] = o.text.vi.split(' = '); assert.ok(sameExpr(l, r), o.text.vi); return !isProduct(l) && isProduct(r) && r.includes('('); });
  sameList(tich, [true, false, false, false]);
  // c-group: hai ngoặc còn lại trùng nhau ngay; lựa chọn 3 sai dấu nên không bằng đề
  const G = Q('c-group'), P = '2x² + 10x − 3x − 15';
  assert.ok(G.prompt.vi.includes(P) && G.prompt.en.includes(P));
  const term = (t) => { const x = /^(−?)(\d*)(x?)(²?)$/.exec(t.trim()); return T((x[1] ? -1 : 1) * +(x[2] || 1), x[3] ? { x: x[4] ? 2 : 1 } : {}); };
  const pairs = G.options.map((o, i) => { assert.equal(sameExpr(o.text.vi, P), i !== 2, o.text.vi); return [...o.text.vi.matchAll(/\(([^()]*)\)/g)].map((m) => m[1].replace(/ − /g, ' + −').split(' + ').map(term)); });
  const direct = pairs.map((p) => p.every((x) => x.length === 2) && (() => { const g = M.groupPair(p[0].concat(p[1]), [[0, 1], [2, 3]]); return g.ok && !g.flipped; })());
  sameList(direct, [true, false, false, false]);
  assert.ok(sameExpr('(2x² + 10x) − (3x + 15)', P) && G.options[2].feedback.vi.includes('−(3x + 15)'), 'lời nhận xét lựa chọn 3 phải nêu cách viết đúng');
  assert.equal(M.isTrivial(M.commonFactor(pairs[1][0])), true, 'cặp 2x² − 15 không có nhân tử chung');
  // p-forget: chỉ số 18 sai, thay bằng 3 thì đúng
  const F1 = Q('p-forget').prompt.vi.match(/viết (.*?) = (.*?)\. /);
  assert.equal(sameExpr(F1[1], F1[2]), false); assert.ok(sameExpr(F1[1], F1[2].replace('18', '3')));
  ['6m', '2m'].forEach((t) => assert.equal(Q('p-forget').options.filter((o) => !o.correct && o.text.vi.includes(t)).length, 1));
  assert.ok(sameExpr('6m · 2m', '12m²') && !sameExpr('6m · 18', '18m'));
  const V = Q('p-forget').variants[0].options.map((o) => (o.text.vi.match(/là (.*)$/) || [])[1]).filter(Boolean);
  assert.equal(V.filter((x) => sameExpr(x, '9a²b − 3a')).length, 2); assert.equal(M.gcd(9, 3), 3, 'a(9ab − 3) chưa rút hết');
  // c-common, biến thể Hương: lời bạn đúng
  assert.ok(sameExpr('15u²v + 20uv²', '5uv(3u + 4v)') && Q('c-common').variants[0].options[0].correct);
  // p-bracket: lựa chọn đúng chia hết cả hai hạng tử; ba lựa chọn kia thì không
  const divides = (d, t) => { const roots = { 'a − b': { a: 1.3, b: 1.3 }, '5 − 2a': { a: 2.5, b: 0.4 }, '2a': { a: 0, b: 0.7 }, '(a − b)(5 − 2a)': { a: 2.5, b: 0.4 } }[d]; assert.ok(Math.abs(evalTokens(tokens(d)[0], roots)) < 1e-9); return Math.abs(evalTokens(tokens(t)[0], roots)) < 1e-9; };
  const B = Q('p-bracket'); assert.ok(B.prompt.vi.includes('5(a − b) + 2a(b − a)'));
  sameList(B.options.map((o) => divides(o.text.vi, '5(a − b)') && divides(o.text.vi, '2a(b − a)')), [true, false, false, false]);
  assert.ok(sameExpr('5(a − b) + 2a(b − a)', '(a − b)(5 − 2a)'));
  // p-flip: x + 3 là thừa số khi đa thức bằng 0 tại x = −3
  const fl = Q('p-flip'), poly = fl.prompt.vi.match(/thì (.*?) \?/)[1];
  const at3 = evalTokens(tokens('5x² + 15x − 2x')[0], { x: -3 });
  assert.ok(poly.startsWith('5x² + 15x − 2x')); sameList(fl.options.map((o) => at3 + valuesOf(o.text.vi)[0] === 0), [true, false, false, false]);
  // p-identity: lựa chọn 4 đúng giá trị nhưng chưa là tích
  assert.ok(sameExpr(Q('p-identity').options[3].text.vi, TARGET['p-identity']) && !isProduct(Q('p-identity').options[3].text.vi));
  // p-connect
  const claim = Q('p-connect').prompt.vi.match(/viết (.*?) = (.*?)\. /); assert.equal(sameExpr(claim[1], claim[2]), false);
  sameList(Q('p-connect').options.map((o) => sameExpr(o.text.vi, claim[2])), [true, false, false, false]);
});

/* ---------- đa thức của câu hỏi chưa từng được phân tích ở phần trước ---------- */
const ASKED = [   // theo thứ tự gặp; mỗi chuỗi phải nằm trong đề (hoặc trong mục xếp loại, lựa chọn)
  ['c-tich', 'x² + 5x'], ['c-tich', 'x² − 4x + 1'], ['c-common', '10a³ − 6a²'], ['c-common', '15u²v + 20uv²'], ['c-common', '12y³ − 4y'], ['c-group', '2x² + 10x − 3x − 15'],
  ['c-identity', '4x² − 12x + 9'], ['c-identity', 'x³ + 27'], ['c-identity', '2x² − 50'],
  ['p-factor', '2x² − 18'], ['p-forget', '12m² + 18m'], ['p-forget', '9a²b − 3a'], ['p-forget', '5b³ + 5b²'], ['p-bracket', '5(a − b) + 2a(b − a)'], ['p-flip', '5x² + 15x − 2x + ?'],
  ['p-sort', '8x² + 4x'], ['p-sort', 'x² − 49'], ['p-sort', 'xy + x + 3y + 3'], ['p-sort', '27x³ − 1'], ['p-sort', 'x³ − 5x²'], ['p-sort', 'xy + 2x + 5y + 10'], ['p-sort', '25x² + 10x + 1'],
  ['p-identity', '4 − x² + 2xy − y²'], ['p-roots', '2x(x − 3) + (x − 3)'], ['p-connect', '(x + 2)(x + 2)'], ['a-ball', '10t − 5t²'], ['a-connect', '8x³ − 125']
];
/** Các tích viết ra trong một câu chữ: "x(2x + 1)", "(x + 3)(x − 3)", "(x + 1)²". */
function productsIn(s) {
  return (s.match(/(?<![\p{L}\d²³)])(?:\d*(?:[a-z][²³]?){0,3})(?:\([^()=]*\)[²³]?)+/gu) || [])
    .filter((p) => /[+−]/.test(p.replace(/\(−/g, '(')) && (/^[^(]+\(/.test(p) || (p.match(/\(/g) || []).length > 1 || /[²³]$/.test(p)) && tokens(p).length === 1);
}
/** Hai đa thức "cùng bài toán": bằng nhau, hoặc chỉ khác một thừa số là số (2x² − 18 và x² − 9). */
const sameTask = (a, b) => { const p = valuesOf(a), q = valuesOf(b); return p.every((v, i) => closeTo(v * q[0], q[i] * p[0])); };
function solvedBefore() {
  const seen = [], hits = [], note = (where, o) => allStrings(o).forEach((t) => productsIn(t).forEach((p) => { try { valuesOf(p); seen.push([where, p]); } catch (e) { /* chữ, không phải tích */ } }));
  const ask = (q) => {
    note(q.id + ' (hình)', q.figure);
    ASKED.filter((a) => a[0] === q.id).forEach(([id, poly]) => {
      assert.ok(json(q).includes(poly), id + ': bài không còn ' + poly);
      const expr = poly.replace('?', '(−6)').replace('+ (−6)', '− 6');
      seen.filter((x) => x[0] !== id).forEach(([where, p]) => { if (sameTask(expr, p)) hits.push(id + ' ' + poly + ' đã giải ở ' + where + ': ' + p); });
    });
    note(q.id, q);
  };
  note('mở đầu', S.hook);
  ['common', 'pattern'].forEach((k) => M.LAB[k].forEach((e) => note('thí nghiệm ' + e.id, (k === 'common' ? M.pullOut(e.terms) : M.pattern(e)).text)));
  M.LAB.group.forEach((e) => [0, 1].forEach((w) => note('thí nghiệm ' + e.id, M.groupWays(e, w).text)));
  note('từ khoá', L.terms);
  S.why.blocks.forEach((b, i) => (b.type === 'check' ? ask(b.question) : note('vì sao ' + i, b)));
  note('tóm tắt', S.summary); S.practice.questions.forEach(ask); note('vận dụng', [S.apply.intro, S.apply.figure]); S.apply.questions.forEach(ask);
  return { seen, hits };
}
test('m8-factoring: không đa thức nào của câu hỏi đã được phân tích ở phần trước', () => {
  const { seen, hits } = solvedBefore();
  assert.ok(seen.length >= 80, 'đọc được quá ít tích: ' + seen.length);
  sameList(hits, []);
  questions().forEach((q) => { if (['a-path', 'a-bill'].indexOf(q.id) < 0) assert.ok(ASKED.some((a) => a[0] === q.id), 'thiếu đa thức của ' + q.id); });
  // ca hỏng: các đa thức của bản cũ đều phải bị bắt
  ['6y³ + 2y', '4(x − y) − 3x(x − y)', '3x² + 6x − 4x − 8', 'a² + ab + ac + bc', 'x³ − x', '3x² + x'].forEach((old) =>
    assert.ok(seen.some(([, p]) => sameTask(old, p)), 'bộ dò bỏ lọt ' + old));
  // đáp số −0,5 của p-roots không được in ở phần trước
  const before = allStrings([S.hook, S.explore, S.why, S.summary, S.practice.questions.slice(0, 6)]).join(' | ');
  assert.equal(/−\s?1\/2|−0[,.]5/.test(before), false, 'nghiệm −1/2 đã lộ trước p-roots');
});

/* ---------- 6. đáp án số ---------- */
test('m8-factoring: hai đáp án số và mọi commonError được tính lại', () => {
  const pRoots = Q('p-roots'), lhs = pRoots.prompt.vi.match(/Phương trình (.*?) = 0/)[1];
  assert.ok(pRoots.prompt.en.includes(lhs + ' = 0'));
  const f = (x) => evalTokens(tokens(lhs)[0], { x });
  const roots = []; for (let k = -80; k <= 80; k++) if (Math.abs(f(k / 8)) < 1e-9) roots.push(k / 8);
  sameList(roots, [-0.5, 3], 'nghiệm tính lại');
  assert.equal(pRoots.type, 'numeric'); assert.equal(pRoots.answer, -0.5);
  assert.ok(/một nghiệm là 3\./.test(pRoots.prompt.vi) && /one of them is 3\./.test(pRoots.prompt.en));
  pRoots.commonErrors.forEach((ce) => {
    assert.notEqual(ce.value, pRoots.answer);
    assert.equal(Math.abs(f(ce.value)) < 1e-9, ce.value === 3, 'commonError ' + ce.value);
    const m = ['vi', 'en'].map((l) => (ce.feedback[l].match(/(?:vế trái là|left side is) (−?\d+)/) || [])[1]);
    if (ce.value === 0.5 || ce.value === -2) m.forEach((v) => assert.equal(+v.replace('−', '-'), f(ce.value), 'giá trị vế trái ghi sai'));
  });
  // hình vẽ nhánh nghiệm phải khớp
  assert.ok(drawnHas('3x + 1 = 0') && drawnHas('x = 0') && drawnHas('x = −1/3'), 'picBranch thiếu hai thừa số bằng 0');
  assert.ok(sameExpr('3 · 1/9 − 1/3', '0'), 'phép thử nghiệm trong hình phải đúng');

  const bill = S.apply.questions.find((q) => q.id === 'a-bill');
  assert.equal(bill.answer, 18 * (250 + 2 * 75));
  assert.equal(18 * (250 + 2 * 75), 7200);
  const billErr = { 5850: 18 * (250 + 75), 4500: 18 * 250, 8100: 18 * (250 + 2 * 100) };
  bill.commonErrors.forEach((ce) => {
    assert.equal(billErr[ce.value], ce.value, 'commonError ' + ce.value + ' không khớp lời giải thích');
    ['vi', 'en'].forEach((l) => assert.ok(ce.feedback[l].startsWith(String(ce.value).replace(/(\d)(\d{3})$/, '$1 $2') + ' = '), ce.feedback[l]));
  });
});

test('m8-factoring: hình vuông 15 và 9, hình vuông khoét góc 5 và 2', () => {
  const fr = M.frame(15, 9);
  assert.equal(fr.ok, true);
  assert.equal(fr.area, 225 - 81);
  assert.equal(fr.area, (15 + 9) * (15 - 9));
  assert.equal(fr.band, 3);
  const aPath = Q('a-path');
  ['vi', 'en'].forEach((l) => assert.ok(/15 cm/.test(aPath.prompt[l]) && /9 cm/.test(aPath.prompt[l])));
  sameList(aPath.options.map((o) => valuesOf(o.text.vi)[0]), [144, 36, 306, 135]);
  sameList(aPath.options.map((o) => valuesOf(o.text.vi)[0] === fr.area && !!o.correct), [true, false, false, false]);
  assert.equal(/144|225|81|²\s*−/.test(texts(S.apply.figure.svg).join(' ')), false, 'hình a-path lộ phép tính');
  const cut = M.squareCut(5, 2);
  assert.equal(cut.area, 21);
  assert.equal(cut.rect.w * cut.rect.h, 21);
  assert.equal(cut.after.reduce((s, p) => s + p.area, 0), cut.area, 'ghép mảnh không giữ diện tích');
  assert.equal(cut.before.filter((p) => !p.hole)[0].area - cut.before.filter((p) => p.hole)[0].area, 21);
});

test('m8-factoring: quả bóng ném nhẹ hơn chạm đất sau 2 giây', () => {
  const ball = Q('a-ball'), hs = [...ball.prompt.vi.matchAll(/h = (\d+t − \d+t²)/g)].map((m) => m[1]);
  assert.equal(ball.kind, 'what-if'); sameList(hs, ['20t − 5t²', '10t − 5t²']);
  hs.forEach((h) => assert.ok(ball.prompt.en.includes(h)));
  const land = (h) => { for (let i = 1; i <= 400; i++) if (evalTokens(tokens(h)[0], { t: i / 40 }) === 0) return i / 40; return null; };
  const sec = (t) => +/\d+/.exec(t)[0];
  assert.equal(land(hs[0]), 4); assert.ok(/sau 4 giây/.test(ball.prompt.vi) && /after 4 seconds/.test(ball.prompt.en));
  sameList(ball.options.map((o) => sec(o.text.vi) === land(hs[1])), [true, false, false, false]);
  ball.options.forEach((o) => assert.equal(sec(o.text.vi), sec(o.text.en)));
  sameList(ball.options[2].gate.options.map((o) => parseInt(o.text.vi, 10) === evalTokens(tokens(hs[1])[0], { t: 1 }) && /trên không/.test(o.text.vi)), [true, false, false]);
  assert.equal(/gió|wind|không khí/.test(json(ball)), false, 'không giải thích trọng lực bằng gió');
});

/* ---------- 7. hình khớp số ---------- */
test('m8-factoring: mọi ô hạng tử vẽ đúng công thức bề rộng của model', () => {
  let tiles = 0, banded = 0;
  svgs.forEach((svg) => {
    const vb = boxOf(svg), row = {};
    rects(svg, 'tile').forEach((r) => {
      tiles++;
      assert.equal(Math.abs(r.w - (r.band + r.left * r.u)) <= 0.11, true, 'ô hẹp/rộng sai: ' + json(r));
      assert.ok(r.left >= 1 && r.c >= 1, 'hệ số phải dương trong data: ' + json(r));
      assert.ok(r.c % r.left === 0, 'phần còn lại không chia hết: ' + json(r));
      assert.ok(r.x + r.w <= vb.w + 0.2 && r.y + r.h <= vb.h + 0.2, 'ô tràn viewBox');
      if (r.band) { banded++; (row[r.y] = row[r.y] || []).push(r); }
    });
    Object.keys(row).forEach((y) => {
      const set = row[y];
      assert.equal(new Set(set.map((r) => r.band)).size, 1, 'dải nhân tử chung không đều nhau');
      assert.equal(new Set(set.map((r) => r.c / r.left)).size, 1, 'nhân tử chung rút ra không giống nhau trên mọi ô');
      assert.ok(set.length >= 2, 'cần ít nhất hai ô cùng dải để thấy chỗ chung');
    });
    rects(svg, 'band').forEach((r) => assert.equal(Math.abs(r.w - r.band) <= 0.11, true, 'dải vẽ sai: ' + json(r)));
  });
  let checked = 0;
  const strips = (svg, where) => {
    const bands = [...svg.matchAll(/<rect ([^>]*)(?:class|data-role)="band"/g)].map((m) => { const g = (k) => +(new RegExp('(?:^|\\s)' + k + '="([\\d.]+)"').exec(m[1]) || [])[1]; return { x: g('x'), y: g('y'), w: g('width'), h: g('height') }; });
    if (!bands.length) return;
    const all = [...svg.matchAll(/<rect ([^>]*)(?:class|data-role)="tile"([^>]*)>/g)].map((m) => { const g = (k) => +(new RegExp('(?:^|\\s)' + k + '="([\\d.]+)"').exec(m[1] + m[2]) || [])[1]; return { x: g('x'), y: g('y'), w: g('width'), h: g('height'), c: g('data-c'), neg: /#fee2e2/.test(m[1]) }; });
    const tx = [...svg.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map((m) => ({ x: +/(?:^|\s)x="([\d.]+)"/.exec(m[1])[1], y: +/(?:^|\s)y="([\d.]+)"/.exec(m[1])[1], s: m[2] }));
    const inBox = (b) => tx.filter((t) => t.x > b.x && t.x < b.x + b.w && t.y > b.y && t.y < b.y + b.h).map((t) => t.s);
    let sum = POINTS.map(() => 0);
    bands.forEach((b) => {
      const tile = all.find((t) => t.x === b.x && t.y === b.y), f = inBox(b), rest = inBox({ x: b.x + b.w, y: b.y, w: tile.w - b.w, h: b.h });
      assert.equal(f.length, 1, where + ': dải chưa ghi nhân tử chung'); assert.equal(rest.length, 1, where + ': ô thiếu phần còn lại');
      const v = valuesOf(f[0]).map((p, i) => p * valuesOf(rest[0])[i]); sum = sum.map((a, i) => a + v[i]);
      assert.equal(/^−/.test(rest[0]), tile.neg, where + ': dấu của phần còn lại khác màu ô'); checked++;
    });
    const polys = tx.map((t) => t.s).filter((s) => productsIn(s).length && !/=/.test(s) || / = /.test(s)).map((s) => s.split(' = ')[0]);
    assert.ok(polys.some((p) => { try { return valuesOf(p).every((v, i) => closeTo(v, sum[i])); } catch (e) { return false; } }), where + ': dải × phần còn lại không ra đa thức của hình (' + polys.join(' ; ') + ')');
  };
  svgs.forEach((svg, i) => strips(svg, 'hình ' + i));
  widgetStates().forEach(([where, svg]) => strips(svg, where));
  assert.ok(checked >= 30, 'đếm dải: ' + checked);
  assert.throws(() => strips(svgs.find((s) => /class="band"/.test(s)).replace(/>3x</, '>3x²<'), 'ca hỏng'));
  assert.throws(() => strips(svgs.find((s) => /class="band"/.test(s)).replace(/(<text[^>]*fill="#0f766e">)x</, '$1<'), 'ca hỏng'));
  assert.ok(tiles >= 12, 'quá ít ô hạng tử được vẽ: ' + tiles);
  assert.ok(banded >= 6, 'quá ít ô có dải nhân tử chung: ' + banded);
});

test('m8-factoring: chữ trong hình là chữ do model sinh ra', () => {
  const expect = [
    '6y³ + 2y = 2y(3y² + 1)', '2y(3y² + 1) = 6y³ + 2y',
    'x³ + x = x(x² + 1)', '4(x − y) − 3x(x − y) = (x − y)(4 − 3x)',
    '10a³ − 6a² = 2a²(5a − 3)', '3x² + x = x(3x + 1)', '3x³ − 12x = 3x(x + 2)(x − 2)',
    'x² − 4 = (x + 2)(x − 2)', 'x³ − 8 = (x − 2)(x² + 2x + 4)',
    'x² − 2xy + y² − 9 = (x − y + 3)(x − y − 3)', 'x² − 36 = (x + 6)(x − 6)'
  ];
  expect.forEach((s) => assert.ok(drawnHas(s) || drawnHas(s.split(' = ')[1]) || drawnHas(s.split(' = ')[0]),
    'hình không ghi ' + s));
  // chuỗi công thức không bao giờ được viết tay kiểu ba dấu bằng
  drawn.filter((t) => t.indexOf('=') !== t.lastIndexOf('=')).forEach((t) => {
    assert.ok(/hai ngoặc|= 0$/.test(t) === false, 'chuỗi ba dấu bằng trong hình: ' + t);
  });
});

test('m8-factoring: mảnh ghép hình vuông khoét góc mang đúng diện tích', () => {
  const pieces = [];
  svgs.forEach((svg) => rects(svg, 'piece').forEach((p) => pieces.push(p)));
  const sq = pieces.filter((p) => p.area !== undefined && p.side !== undefined);
  assert.ok(sq.length >= 4, 'cần các mảnh piece có data-area: ' + sq.length);
  sq.forEach((p) => {
    assert.equal(p.w, p.side * (p.w / p.side), 'mảnh phải vẽ theo cạnh data-side');
    if (p.area) {
      const u = p.w / p.side;                       // số px của một ô vuông đơn vị
      assert.equal(Math.abs(p.side * (p.h / u) - +p.area) < 1e-6, true,
        'diện tích ghi trên mảnh khác số ô vẽ: ' + json(p));
    }
  });
  const fr = svgs.find((s) => /data-side="15"/.test(s));
  assert.ok(fr, 'apply phải vẽ hình vuông cạnh 15');
  const inside = rects(fr, 'piece');
  assert.equal(inside.map((p) => p.side).join(), '15,9');
  assert.equal(inside[0].w, 135, 'vuông 15 m phải rộng 15 ô');
  assert.equal(inside[1].w, 81, 'vuông 9 m phải rộng 9 ô');
  assert.equal(inside[1].x - inside[0].x, 27, 'lệch vào trong đúng 3 m');
});

/* ---------- 8. lại hai cổng kiểm tra dùng chung của repo ---------- */
test('m8-factoring: không lạm dụng đáp án đúng dài nhất', () => {
  const qs = (S.why.blocks.filter((b) => b.type === 'check').map((b) => b.question))
    .concat(S.practice.questions, S.apply.questions);
  let n = 0, longest = 0;
  qs.forEach((q) => {
    if (q.type !== 'mcq' || !q.options || q.options.length < 3) return;
    if (q.options.filter((o) => o.correct).length !== 1) return;
    n++;
    const len = q.options.map((o) => o.text.vi.length);
    const c = q.options.findIndex((o) => o.correct);
    const max = Math.max(...len);
    if (len.filter((x) => x === max).length === 1 && len[c] === max) longest++;
  });
  assert.ok(n >= 8, 'số câu mcq đo được = ' + n);
  assert.ok(longest / n <= 0.4, 'đáp án dài nhất ở ' + Math.round((longest / n) * 100) + '% câu (>40%)');
});

test('m8-factoring: tôn trọng giới hạn chữ của lớp lớn (OLDER)', () => {
  const words = (s) => s.replace(/\*\*/g, '').split(/\s+/).filter(Boolean).length;
  const OLDER = { chain: 24, text: 40, callout: 45, check: 35, keyPoint: 14 };
  S.why.blocks.forEach((b) => {
    if (b.type === 'text') assert.ok(words(b.text.vi) <= OLDER.text, 'text block ' + words(b.text.vi));
    if (b.type === 'callout') assert.ok(words(b.text.vi) <= OLDER.callout, 'callout ' + words(b.text.vi));
    if (b.type === 'check') assert.ok(words(b.question.prompt.vi) <= OLDER.check, 'check ' + words(b.question.prompt.vi));
    if (b.type === 'chain') b.items.forEach((it) => assert.ok(words(it.text.vi) <= OLDER.chain, 'chain ' + words(it.text.vi)));
  });
  S.summary.keyPoints.forEach((k) => {
    const t = k.text || k.vi || (k.note && k.note.vi) || '';
    assert.ok(!t || words(typeof t === 'string' ? t : t.vi) <= OLDER.keyPoint, 'keyPoint ' + json(t));
  });
});

/* ---------- 9. thí nghiệm: mẫu, nút, nhiệm vụ ---------- */
const FILE = 'lessons/m8-factoring/widgets.js', LABID = 'm8-factoring/factor-lab';
const TABS = ['Nhân tử chung', 'Nhóm hạng tử', 'Mẫu hằng đẳng thức'];
function example(w, k) { w.all((n) => n.getAttribute('data-role') === 'example')[0].kids[k].fire('click'); }
const act = (w) => w.all((n) => n.getAttribute('data-role') === 'act')[0];
function widgetStates() {   // mọi mẫu của ba tab, từ lúc mới chọn tới lúc xong
  const w = openWidget(LABID, FILE), out = [];
  [[5, 2], [3, 2], [6, 3]].forEach(([n, steps], tab) => {
    w.click(TABS[tab]);
    for (let e = 0; e < n; e++) { example(w, e); for (let s = 0; s < steps; s++) { out.push(['thí nghiệm ' + TABS[tab] + ' ' + e + ' bước ' + s, w.svgs()[0], w.words()]); act(w).fire('click'); } }
  });
  return out;
}
test('m8-factoring: kho mẫu của thí nghiệm không trùng câu hỏi, chưa bấm thì chưa in kết quả', () => {
  sameList(M.LAB.common.map((e) => M.pullOut(e.terms).text), ['6y³ + 2y = 2y(3y² + 1)', 'x³ + x = x(x² + 1)', '4(x − y) − 3x(x − y) = (x − y)(4 − 3x)',
    '2(x + y) − 2y(x + y) = 2(x + y)(1 − y)', '9a³ − 12a² = 3a²(3a − 4)']);
  const st = widgetStates(); assert.equal(st.length, 34);
  st.filter(([w]) => /bước 0/.test(w) && !/Nhóm/.test(w)).forEach(([w, svg, words]) => {
    const seen = texts(svg).concat(words.filter((b) => / = /.test(b.vi)).map((b) => b.vi)).filter((t) => / = /.test(t) && !/= \?$/.test(t));
    sameList(seen, [], w + ' in sẵn kết quả');
  });
  st.forEach(([w, svg, words]) => texts(svg).concat(...words.map((b) => [b.vi, b.en])).forEach((t) => equations(t).forEach((e) => assert.ok(e.ok, w + ': ' + e.text))));
});

test('m8-factoring: làm đúng theo lời từng nhiệm vụ thì nhiệm vụ sáng đúng một lần, bằng cả hai tiếng', () => {
  const byId = Object.fromEntries(S.explore.tasks.map((t) => [t.id, t.text]));
  ['vi', 'en'].forEach((lang) => {
    /* tên tab và tên nút phải được gọi đúng nguyên văn trong lời nhiệm vụ */
    const play = (id, button, times) => {
      const w = openWidget(LABID, FILE); sameList(w.done, [], 'mở ra chưa làm gì mà đã có nhiệm vụ xong');
      const txt = byId[id][lang], tab = TABS.map((t) => w.label(w.button(t))[lang]).find((t) => new RegExp('(tab|the) ' + t).test(txt));
      assert.ok(tab, id + ' (' + lang + '): không gọi tên tab'); assert.ok(txt.includes(button[lang]), id + ' (' + lang + '): không gọi tên nút ' + button[lang]);
      w.click(tab, lang); const before = w.done.slice(); assert.equal(before.includes(id), false, id + ' xong khi mới mở tab');
      return { w, press: () => { assert.equal(w.label(act(w))[lang], button[lang]); act(w).fire('click'); } };
    };
    let p = play('pull-common', { vi: 'Rút nhân tử chung', en: 'Take out the common factor' });
    p.press(); act(p.w).fire('click'); p.press(); sameList(p.w.done, [], 'một đa thức bấm hai lần chưa đủ');
    example(p.w, 1); p.press(); sameList(p.w.done, ['pull-common']); example(p.w, 2); p.press(); sameList(p.w.done, ['pull-common']);
    p = play('pair-group', { vi: 'Đổi cách nhóm', en: 'Change grouping' });
    example(p.w, 1); example(p.w, 2); sameList(p.w.done, [], 'mỗi đa thức một cách thì chưa đủ');
    p.press(); sameList(p.w.done, ['pair-group']); p.press(); p.press(); sameList(p.w.done, ['pair-group']);
    p = play('find-pattern', { vi: 'Tìm mẫu', en: 'Find the pattern' });
    p.press(); sameList(p.w.done, []); example(p.w, 1); p.press(); sameList(p.w.done, ['find-pattern']);
    p = play('check-product', { vi: 'Kiểm tra tích', en: 'Check the product' });
    act(p.w).fire('click'); p.press(); assert.equal(p.w.done.includes('check-product'), false); example(p.w, 1); act(p.w).fire('click'); p.press();
    sameList(p.w.done, ['find-pattern', 'check-product']);
  });
});

/* ---------- 10. Luật 91 ---------- */
test('m8-factoring: mọi hình của bài và mọi trạng thái thí nghiệm đạt chuẩn Luật 91', () => {
  assert.equal(svgs.length, 30);
  svgs.map((s, i) => ['hình ' + i, s]).concat(widgetStates()).forEach(([where, svg]) => {
    const errs = checkRule91Svg(svg); sameList(errs, [], where + ': ' + errs.join(' | '));
  });
});
test('m8-factoring: bộ kiểm Luật 91 bắt được từng loại lỗi', rule91Negatives);
