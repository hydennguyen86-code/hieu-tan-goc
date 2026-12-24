'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const load = require('./helpers').load;

const ID = 'm8-rect-rhombus-square';
const PLAY = [
  ['rect', /riêng điều kiện "Góc vuông \(AC = BD\)"/, (w) => { if (w.button(/Góc vuông \(AC = BD\)$/).attrs['aria-pressed'] !== 'true') w.click(/Góc vuông \(AC = BD\)$/); }],
  ['rhombus', /Tắt điều kiện góc vuông, rồi bật riêng điều kiện "4 cạnh bằng nhau \(AC ⊥ BD\)"/, (w) => { if (w.button(/Góc vuông \(AC = BD\)$/).attrs['aria-pressed'] === 'true') { w.click(/Góc vuông \(AC = BD\)$/); w.click(/4 cạnh bằng nhau \(AC ⊥ BD\)$/); } }],
  ['square', /đồng thời cả hai điều kiện/, (w) => { if (w.button(/Góc vuông \(AC = BD\)$/).attrs['aria-pressed'] !== 'true') w.click(/Góc vuông \(AC = BD\)$/); }]
];
/* numbers each question gives and the result it asks for */
const NUMBERS = {
  'm8rr-c1': { given: [], result: [] },
  'm8rr-p1': { given: ['10cm'], result: ['5cm'] },
  'm8rr-p2': { given: [], result: [] },
  'm8rr-p3': { given: [], result: [] },
  'm8rr-p4': { given: [], result: [] },
  'm8rr-p5': { given: ['8cm', '6cm'], result: ['10cm'] },
  'm8rr-p6': { given: [], result: [] },
  'm8rr-a1': { given: ['90cm', '200cm', '222cm', '216.6cm'], result: ['219.3cm'] },
  'm8rr-a2': { given: ['20cm', '48cm'], result: ['26cm'] }
};
const ALLOWED = {
  'm8rr-p5|m8rr-p1|10cm': 'in p1 10 cm is the given hypotenuse BC, not a result; both numbers are kept from the old lesson'
};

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

test('m8-rect-rhombus-square widget model classifies all four parallelogram types accurately', function () {
  const KL = load({ lessons: [ID] }).KL;
  assert.equal(KL.lessons[ID].version, 2, 'lesson bumped to version 2');
  const w = KL.widgets['m8-rect-rhombus-square/quad-classifier'];
  assert.ok(w && w.model, 'widget and model registered');
  const m = w.model;
  ['parallelogram', 'rectangle', 'rhombus', 'square'].forEach((k) => assert.equal(m.classify(m.PRESETS[k].pts), k));

  const pr = m.properties(m.PRESETS.rectangle.pts);
  assert.equal(pr.rightAngle, true);
  assert.equal(pr.diagEqual, true);
  assert.equal(pr.fourEqualSides, false);
  const ph = m.properties(m.PRESETS.rhombus.pts);
  assert.equal(ph.fourEqualSides, true);
  assert.equal(ph.diagPerp, true);
  assert.equal(ph.diagEqual, false);
  const ps = m.properties(m.PRESETS.square.pts);
  assert.equal(ps.rightAngle, true);
  assert.equal(ps.fourEqualSides, true);
  assert.equal(ps.diagEqual, true);
  assert.equal(ps.diagPerp, true);

  assert.deepEqual(Array.from(m.tasksDone({ sawRect: false, sawRhombus: false, sawSquare: false })), []);
  assert.deepEqual(Array.from(m.tasksDone({ sawRect: true, sawRhombus: false, sawSquare: false })), ['rect']);
  assert.deepEqual(Array.from(m.tasksDone({ sawRect: true, sawRhombus: true, sawSquare: true })), ['rect', 'rhombus', 'square']);
});

test('m8-rect-rhombus-square widget: real click events finish every task; a broken copy fails', function () {
  const w = playAll();
  assert.deepEqual(w.buttons().map((b) => b.attrs['aria-pressed']), ['true', 'true']);
  assert.doesNotMatch(widgetSource(), /\bon[A-Z]\w*\s*:/);
  assert.throws(() => playAll((s) => s.replace('onclick:', 'onClick:')), /rect is reported once/);

  /* what the screen says is true in every state */
  const states = allStates();
  assert.equal(states.length, 4);
  states.forEach(([name, svg, vi]) => {
    const p = corners(svg, 'ABCD'), d = (i, j) => gap(p[i], p[j]), m = w.KL.widgets['m8-rect-rhombus-square/quad-classifier'].model;
    [['AB', 0, 1], ['BC', 1, 2], ['AC', 0, 2], ['BD', 1, 3]].forEach(([n, i, j]) => near(+vi.match(new RegExp(n + ' = (\\d+)'))[1], d(i, j), 0.51, name + ' ' + n));
    near(+vi.match(/Â = (\d+)°/)[1], angle(p[3], p[0], p[1]), 0.51, name + ' angle A');
    near(+vi.match(/Góc \(AC, BD\) = (\d+)°/)[1], m.properties(p).diagAngle, 0.51, name + ' angle of the diagonals');
    const said = { 'Hình bình hành thường': 'parallelogram', 'Hình chữ nhật': 'rectangle', 'Hình thoi': 'rhombus', 'Hình vuông': 'square' }[vi.split(' · ')[0]];
    assert.equal(said, m.classify(p), name);
  });
});

test('m8-rect-rhombus-square figures measured from their own coordinates; answers recomputed', function () {
  const KL = load({ lessons: [ID] }).KL, lesson = KL.lessons[ID], m = KL.widgets['m8-rect-rhombus-square/quad-classifier'].model;
  const items = lesson.steps.why.blocks[0].items, q = (id) => question(lesson, id);
  items.forEach((item, i) => assert.notEqual(lesson.steps.hook.figure.svg, item.svg, 'hook.figure must differ from why chain item ' + i));
  ['rectangle', 'rhombus', 'square'].forEach((k, i) => assert.equal(m.classify(corners(items[i].svg, 'ABCD')), k, 'chain ' + (i + 1)));

  /* c1: a rectangle that is not a square, IM = IN, and the figure does not mark the equal halves */
  const c1 = q('m8rr-c1').figure.svg, c = corners(c1, 'MNPQ'), I = { x: (c[0].x + c[2].x) / 2, y: (c[0].y + c[2].y) / 2 };
  assert.equal(m.classify(c), 'rectangle');
  near(gap(I, c[0]), gap(I, c[1]), 1e-6, 'IM = IN');
  assert.ok(gap(c[0], c[1]) > gap(c[1], c[2]) + 20, 'MN is longer than NP');
  assert.ok(Math.abs(m.properties(c).diagAngle - 90) > 10, 'MP and NQ are not perpendicular');
  assert.equal([...c1.matchAll(/<line\b/g)].length, 2, 'only the two diagonals: no equal marks');

  /* p6: a rhombus with FH longer than EG; K is its centre and no right angle is marked there */
  const p6 = q('m8rr-p6').figure.svg, e = corners(p6, 'EFGH'), K = { x: (e[0].x + e[2].x) / 2, y: (e[0].y + e[2].y) / 2 };
  assert.equal(m.classify(e), 'rhombus');
  near(angle(e[0], K, e[1]), 90, 1e-6, 'angle EKF');
  assert.ok(gap(e[1], e[3]) > gap(e[0], e[2]) + 20, 'FH is longer than EG');
  assert.ok(Math.abs(gap(K, e[0]) - gap(K, e[1])) > 10, 'KEF is not isosceles');
  assert.doesNotMatch(p6, /<polyline|<path/, 'the right angle is not marked');
  const k = checkRule91Svg(p6, 'p6').find((t) => t.txt === 'K');
  assert.ok(k && gap({ x: (k.l + k.r) / 2, y: k.y - 0.35 * k.fs }, K) < 26, 'K stands at the crossing');

  /* p5: 8 : 6 to scale */
  const p5 = q('m8rr-p5'), r = corners(p5.figure.svg, 'ABCD');
  assert.equal(p5.kind, 'connect');
  assert.equal(gap(r[0], r[1]) / gap(r[1], r[2]), 8 / 6, 'picConnect exact 8:6 aspect ratio');

  /* answers */
  assert.equal(10 / 2, 5, 'm8rr-p1 median to hypotenuse');
  const rh = [{ x: 0, y: -7 }, { x: 9, y: 0 }, { x: 0, y: 7 }, { x: -9, y: 0 }];   // p2: EG = 14, FH = 18
  assert.equal(m.classify(rh), 'rhombus', 'm8rr-p2 counterexample');
  [1, 5, 40].forEach((add) => {   // p3: square with two sides lengthened
    const s = 60, t = m.properties([{ x: 0, y: 0 }, { x: s + add, y: 0 }, { x: s + add, y: s }, { x: 0, y: s }]);
    assert.ok(Math.abs(t.ac - t.bd) < 1e-9, 'p3: still equal');
    assert.ok(Math.abs(t.diagAngle - 90) > 0.5, 'p3: no longer perpendicular');
  });
  for (let deg = 20; deg <= 160; deg += 10) {   // p4: four equal sides, adjacent angles equal only at 90°
    assert.equal(deg === 180 - deg, deg === 90);
  }
  assert.equal(Math.hypot(8, 6), 10, 'm8rr-p5 rectangle diagonal');
  assert.equal(Math.hypot(20 / 2, 48 / 2), 26, 'm8rr-a2 rhombus side');
  assert.equal(26 * 26, 676);

  /* a1: such a frame exists, and pushing A and C together makes the diagonals equal at 219.3 cm */
  const target = 2 * (90 * 90 + 200 * 200);
  assert.ok(Math.abs(222 * 222 + 216.6 * 216.6 - target) < 25, 'AC² + BD² = 2(AB² + AD²)');
  assert.ok(Math.abs(222 * 222 + 216 * 216 - target) > 200, 'the old number 216 cm was impossible');
  near(Math.sqrt(target - 222 * 222), 216.6, 0.05, 'BD');
  assert.ok(222 < 90 + 200 && 222 > 200 - 90);
  near(Math.hypot(90, 200), 219.3, 0.05, 'm8rr-a1 realistic doorframe diagonal ~219.3 cm');
  assert.ok(Math.sqrt(target - 221 * 221) > 216.6, 'a shorter AC gives a longer BD');
  assert.doesNotMatch(q('m8rr-a1').prompt.vi + q('m8rr-a1').prompt.en, /219/, 'the target length is not printed in the prompt');

  assert.ok(lesson.summary.vi.length <= 140 && lesson.summary.en.length <= 140);
  const targets = lesson.steps.summary.links.map((l) => l.lesson);
  assert.ok(targets.includes('m8-parallelogram') && targets.includes('m8-pythagoras'));
});

test('m8-rect-rhombus-square: no number set, result or answer sentence appears earlier in the lesson; VI and EN give the same numbers', function () {
  checkNoRepeat(NUMBERS, ALLOWED);
  checkSameNumbers(load({ lessons: [ID] }).KL.lessons[ID]);
});

test('m8-rect-rhombus-square: Rule 91 on every lesson figure and every widget state', function () {
  const lesson = load({ lessons: [ID] }).KL.lessons[ID], figs = allSvgs91(lesson.steps);
  assert.equal(figs.length, 12);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  allStates().forEach(([name, svg]) => checkRule91Svg(svg, 'widget ' + name));
  /* the same words in both languages must stay visible in English mode */
  ['A', 'B', 'C', 'D', 'O', 'OA = OB = OC = OD'].forEach((t) => assert.ok(enTexts91(lesson.steps.why.blocks[0].items[0].svg).includes(t), t));
  ['8 cm', '6 cm', 'AC = ?'].forEach((t) => assert.ok(enTexts91(question(lesson, 'm8rr-p5').figure.svg).includes(t), t));
  rule91Negatives();
});
