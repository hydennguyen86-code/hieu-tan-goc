'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

function loadLessonEnv() {
  const ctx = {
    window: null,
    globalThis: null,
    KL: {
      lessons: {},
      widgets: {},
      models: {},
      registerLesson(l) { this.lessons[l.id] = l; },
      registerWidget(id, fn) { this.widgets[id] = fn; },
      i18n: {
        plain(b) { return typeof b === 'string' ? b : (b && (b.vi || b.en)) || ''; },
        strip(s) { return String(s || ''); },
        node(b) { return { nodeType: 3, textContent: typeof b === 'string' ? b : (b && b.vi) || '' }; }
      }
    }
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  ctx.document = {
    createElementNS(ns, tag) {
      const attrs = {};
      const children = [];
      return {
        tagName: tag,
        attrs,
        children,
        style: {},
        setAttribute(k, v) { attrs[k] = String(v); },
        getAttribute(k) { return attrs[k]; },
        appendChild(c) { children.push(c); return c; }
      };
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/svg.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/p7-eratosthenes/widgets.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'lessons/p7-eratosthenes/lesson.js'), 'utf8'), ctx);
  return ctx;
}

function makeFakeDoc() {
  function makeEl(tag) {
    const attrs = {};
    const listeners = {};
    const children = [];
    const cls = new Set();
    return {
      tagName: tag,
      attrs,
      children,
      style: {},
      disabled: false,
      value: '',
      _html: '',
      set innerHTML(v) { this._html = String(v); if (!v) this.children.length = 0; },
      get innerHTML() { return this._html; },
      set className(v) { cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach((c) => cls.add(c)); },
      get className() { return Array.from(cls).join(' '); },
      classList: { toggle(c, f) { if (f) cls.add(c); else cls.delete(c); } },
      setAttribute(k, v) { attrs[k] = String(v); },
      getAttribute(k) { return attrs[k]; },
      appendChild(c) { if (c && c.nodeType === 3) { this.textContent = (this.textContent || '') + c.textContent; } children.push(c); return c; },
      addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatch(ev) { (listeners[ev] || []).forEach((fn) => fn({ target: this })); }
    };
  }
  return {
    createElement: makeEl,
    createElementNS(ns, tag) { return makeEl(tag); }
  };
}

function walkElements(node, out) {
  out.push(node);
  (node.children || []).forEach((c) => walkElements(c, out));
  return out;
}

function assertHorizontalRays(svg, label) {
  const re = /<line[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"[^>]*data-(?:sun-)?ray=/g;
  let m, count = 0;
  while ((m = re.exec(svg)) !== null) {
    count++;
    assert.equal(parseFloat(m[2]), parseFloat(m[4]), `${label}: sun ray must be strictly horizontal (parallel)`);
  }
  assert.ok(count >= 2, `${label}: expected >= 2 parallel sun rays`);
}

test('p7-eratosthenes: pure model checks 7.2 deg -> 40000 km, 18 deg -> 20 wedges, no 7.2 preset, Rule 60 no-leak', () => {
  const ctx = loadLessonEnv();
  const M = ctx.KL.models['p7-eratosthenes/eratosthenes-lab'];
  assert.ok(M, 'model registered');
  assert.ok(!M.PRESETS.includes(7.2), 'Rule 52: 7.2 preset removed so p1 is not leaked');
  assert.ok(!M.PRESETS.includes(10), 'Rule 74: 10 preset replaced by 12 so p4 is not duplicated');
  assert.ok(M.PRESETS.includes(12));

  const e72 = M.computeFromAngle(7.2);
  assert.equal(e72.wedges, 50);
  assert.equal(e72.distKm, 800);
  assert.equal(e72.circKm, 40000);

  const e9 = M.computeFromAngle(9);
  assert.equal(e9.distKm, 1000);

  const st = M.createModel();
  const wrong = M.submitGuess(st, 10);
  assert.equal(wrong.correct, false);
  assert.ok(!/\b20\b/.test(wrong.msg.vi), 'Rule 60: wrong guess must not leak 20');

  const right = M.submitGuess(st, 20);
  assert.equal(right.correct, true);
  assert.equal(M.getTaskStates(st)['predict-wedges'], true);
  assert.equal(M.getTaskStates(st)['drag-angle'], false);

  M.setAngle(st, 12);
  M.setAngle(st, 24);
  assert.equal(M.getTaskStates(st)['drag-angle'], true);
});

test('p7-eratosthenes: widget uses ctx.done(id) exactly once per task, never leaks C ≈ 40 000, draws Z-arcs and horizontal rays', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['p7-eratosthenes'];
  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  const doneCalls = [];
  ctx.KL.widgets['p7-eratosthenes/eratosthenes-lab'](host, { done(id) { doneCalls.push(id); } });

  const all = walkElements(host, []);
  assert.deepEqual(doneCalls, [], 'mounting reports nothing');
  const btn10 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-guess') === '10');
  const btn20 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-guess') === '20');
  const p12 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-angle') === '12');
  const p15 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-angle') === '15');
  const p24 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-angle') === '24');
  const p30 = all.find((e) => e.tagName === 'button' && e.getAttribute('data-angle') === '30');
  const stats = all.filter((e) => e.className === 'wk-msg').pop();

  assert.equal(p12.disabled, true);
  assert.ok(!/40\s*000/.test(stats.textContent || ''), 'Rule 52: C ≈ 40 000 never leaked');

  btn10.dispatch('click');
  assert.deepEqual(doneCalls, [], 'wrong guess must not call ctx.done');

  btn20.dispatch('click');
  btn20.dispatch('click');
  assert.equal(p12.disabled, false);
  assert.deepEqual(doneCalls, ['predict-wedges'], 'predict-wedges must fire ctx.done exactly once');
  assert.ok(!/40\s*000/.test(stats.textContent || ''), 'Rule 52: C ≈ 40 000 stays hidden after Step 1 so p1 is not leaked');

  p12.dispatch('click');
  assert.deepEqual(doneCalls, ['predict-wedges'], 'one new angle (12°) next to 18° is not enough');
  p24.dispatch('click');
  p15.dispatch('click');
  p30.dispatch('click');
  assert.deepEqual(doneCalls, ['predict-wedges', 'drag-angle'], 'each task must fire ctx.done exactly once');
  assert.deepEqual(doneCalls, Array.from(L.steps.explore.tasks, (t) => t.id), 'done IDs must match lesson explore tasks');

  const svgWrap = all.find((e) => e.className === 'wk-svg-wrap');
  const svgHtml = svgWrap.children[0].innerHTML;
  assertHorizontalRays(svgHtml, 'widget');
  assert.ok(svgHtml.includes('data-z-arc="O"') && svgHtml.includes('data-z-arc="B"'), 'Z-pair arcs rendered');
});

test('p7-eratosthenes: version 2, Rule 75 figConnect exact 10 deg, magnified label, Sun safety, Vinh 18.7 -> 2.3 deg & videos', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['p7-eratosthenes'];
  assert.ok(L);
  assert.equal(L.version, 2);

  assert.ok(L.steps.hook.figure.svg.includes('vẽ phóng to'), 'figHook must label magnified small angle');
  const warnCallout = L.steps.why.blocks.find((b) => b.type === 'callout' && b.kind === 'warning');
  assert.ok(warnCallout && /Mặt Trời/.test(warnCallout.text.vi) && /bóng/.test(warnCallout.text.vi), 'Sun safety warning required');
  assert.ok(/Mặt Trời/.test(L.steps.apply.mission.vi) && /bóng/.test(L.steps.apply.mission.vi), 'apply.mission must include Sun safety');

  const connectSvg = L.steps.practice.questions.find((x) => x.id === 'p7er-p4').figure.svg;
  assertHorizontalRays(L.steps.hook.figure.svg, 'hook');
  assertHorizontalRays(L.steps.why.blocks[0].items[0].svg, 'why-0');
  assertHorizontalRays(connectSvg, 'connect');

  /* Rule 75: verify drawn angle of stick B in figConnect is ≈ 10 deg */
  const mB = connectSvg.match(/<line[^>]*x1="([\d.]+)"[^>]*y1="([\d.]+)"[^>]*x2="([\d.]+)"[^>]*y2="([\d.]+)"[^>]*data-connect-stick="B"/);
  assert.ok(mB, 'figConnect must tag stick B with data-connect-stick="B"');
  const dx = parseFloat(mB[1]) - parseFloat(mB[3]);
  const dy = parseFloat(mB[2]) - parseFloat(mB[4]);
  const deg = Math.atan2(dy, dx) * 180 / Math.PI;
  assert.ok(Math.abs(deg - 10) < 0.5, `figConnect stick B drawn at ${deg.toFixed(2)}° instead of ~10°`);

  /* Check Vinh latitude updated to 18.7° -> 2.3° */
  const a1 = L.steps.apply.questions.find((x) => x.id === 'p7er-a1');
  assert.ok(a1.prompt.vi.includes('18,7°') && a1.options[0].text.vi.includes('2,3°'));
  assert.ok(a1.prompt.en.includes('18.7°') && a1.options[0].text.en.includes('2.3°'));
  assert.equal(Math.round((21 - 18.7) * 10) / 10, 2.3);

  const p1 = L.steps.practice.questions.find((x) => x.id === 'p7er-p1');
  const p2 = L.steps.practice.questions.find((x) => x.id === 'p7er-p2');
  assert.ok(!p1.prompt.vi.includes('= 50'), 'Rule 52: p1 must not leak 360/7.2 = 50');
  assert.equal(p1.answer, Math.round(800 * (360 / 7.2)));
  assert.equal(p2.answer, Math.round(40000 * (9 / 360)));

  assert.ok(L.videos.every((v) => v.kind === 'search' || (v.kind === 'video' && v.verified && /^https:\/\/www\.youtube\.com\/watch\?v=/.test(v.url))));
});

/* ================= Rule 91: EVERY figure of the lesson, measured in VI, EN and VI+EN mode. ViewBox <= 400 wide; VI >= 21, EN >= 18; text width
 * estimated at 0.55 x size x characters; four edges of the canvas (2 px); inside a box the text is at most box width - 16 and stays 6 px off its
 * sides; no two labels on top of each other; no outline (line, circle, path, box edge) running through a label unless the label has a white rim;
 * no English on a dark shape (css/app.css paints it grey); nested <g transform> measured; VI/EN lines >= 1.1 x size apart; a "vi" text always has
 * its "en" partner, and a label that is the same in both languages has no class, so English mode cannot hide it ================= */
const VN91 = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NAMES91 = /\b(?:Na|Cl|kg)\b/g;   // chemical symbols and units: the same in both languages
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

const lines = (svg, key) => [...svg.matchAll(new RegExp('<line x1="([\\d.]+)" y1="([\\d.]+)" x2="([\\d.]+)" y2="([\\d.]+)"[^>]*' + key, 'g'))].map((m) => m.slice(1, 5).map(Number));
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, msg + ': ' + a + ' vs ' + b);
const leftDeg = (x1, y1, x2, y2) => Math.atan2(y1 - y2, x1 - x2) * 180 / Math.PI;   // angle above "left" of the ray 1 -> 2
/** The arc M..A.. with radius r seen from its centre c: start and end angles in degrees above "left". */
function arcAngles(svg, key, c) {
  const m = svg.match(new RegExp('<path d="M([\\d.]+),([\\d.]+) A([\\d.]+),[\\d.]+ 0 0 [01] ([\\d.]+),([\\d.]+)"[^>]*' + key));
  assert.ok(m, key);
  const v = m.slice(1).map(Number);
  near(Math.hypot(v[0] - c[0], v[1] - c[1]), v[2], 0.2, key + ' starts on its circle');
  near(Math.hypot(v[3] - c[0], v[4] - c[1]), v[2], 0.2, key + ' ends on its circle');
  return [leftDeg(c[0], c[1], v[0], v[1]), leftDeg(c[0], c[1], v[3], v[4])];
}
/** Z shape: both purple arcs have the size of the angle between the red radius and the rays. */
function checkZ(svg, where) {
  const [top] = lines(svg, 'data-ray="top"'), [bot] = lines(svg, 'data-ray="bot"'), [rad] = lines(svg, 'data-radius="B"');
  assert.ok(top[1] === top[3] && bot[1] === bot[3], where + ': rays are parallel');
  const O = [bot[2], bot[3]];
  assert.deepEqual([rad[2], rad[3]], O, where + ': the radius ends at O');
  const deg = leftDeg(rad[2], rad[3], rad[0], rad[1]), k = (O[1] - top[1]) / (O[1] - rad[1]), P = [O[0] + (rad[0] - O[0]) * k, top[1]];
  const atO = arcAngles(svg, 'data-z-arc="O"', O), atB = arcAngles(svg, 'data-z-arc="B"', P);
  near(atO[1] - atO[0], deg, 0.6, where + ' angle at O');
  near(((atB[1] - atB[0]) % 360 + 360) % 360, deg, 0.6, where + ' angle at B');
}

test('p7-eratosthenes: Rule 91 on every lesson figure and every widget state', () => {
  const ctx = loadLessonEnv();
  const L = ctx.KL.lessons['p7-eratosthenes'];
  const figs = allSvgs91(L.steps);
  assert.equal(figs.length, 8);
  for (const part of ['steps.hook', 'steps.why', 'steps.summary.figure', 'steps.summary.keyPoints', 'steps.practice']) assert.ok(figs.some(([w]) => w.startsWith(part)), part);
  figs.forEach(([where, svg]) => checkRule91Svg(svg, where));
  /* formulas are the same in both languages, so they must be there in English mode */
  assert.ok(enTexts91(L.steps.summary.figure.svg).includes('C = d × (360° / α)'));
  assert.ok(['C/d = 360°/α', 'C = d×(360°/α)'].every((t) => enTexts91(L.steps.why.blocks[0].items[1].svg).includes(t)));

  const doc = makeFakeDoc();
  ctx.document = doc;
  const host = doc.createElement('div');
  host.ownerDocument = doc;
  ctx.KL.widgets['p7-eratosthenes/eratosthenes-lab'](host, { done() {} });
  const all = walkElements(host, []);
  const press = (k, v) => all.find((e) => e.tagName === 'button' && e.getAttribute(k) === v).dispatch('click');
  const wrap = all.find((e) => e.className === 'wk-svg-wrap');
  const state = () => { const el = wrap.children[0]; return `<svg viewBox="${el.attrs.viewBox}">${el.innerHTML}</svg>`; };
  checkRule91Svg(state(), 'widget-start');
  assert.ok(!viTexts91(state()).some((t) => /°/.test(t)), 'no angle is printed before the prediction');
  press('data-guess', '10');
  checkRule91Svg(state(), 'widget-wrong-guess');
  press('data-guess', '20');
  for (const deg of ctx.KL.models['p7-eratosthenes/eratosthenes-lab'].PRESETS) {
    press('data-angle', String(deg));
    const svg = state();
    checkRule91Svg(svg, 'widget-' + deg);
    assert.equal(viTexts91(svg).filter((t) => t === deg + '°').length, 2, 'both angles are labelled ' + deg);
    const [b] = lines(svg, 'data-stick="B"'), [tip] = lines(svg, 'data-sun-ray="tip"');
    near(leftDeg(...b), deg, 0.2, 'stick B drawn at');
    assert.equal(tip[1], b[3], 'the ray passes the tip of stick B');
  }
  assert.doesNotMatch(fs.readFileSync(path.join(ROOT, 'lessons/p7-eratosthenes/widgets.js'), 'utf8'), /\bcon hãy\b/, 'the lesson says "em"');
});

test('p7-eratosthenes: Rule 91 validator negative self-tests', rule91Negatives);

test('p7-eratosthenes: every picture is drawn to scale: rays, sticks, shadow, Z angles, wedge', () => {
  const L = loadLessonEnv().KL.lessons['p7-eratosthenes'];
  /* a stick stands on the circle, points away from its centre and leans by the angle it declares; a ray runs through its tip */
  const sticks = (svg, where) => {
    const st = [...svg.matchAll(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*data-stick="([AB])" data-deg="([\d.]+)"/g)].map((m) => ({ v: m.slice(1, 5).map(Number), id: m[5], deg: +m[6] }));
    assert.deepEqual(st.map((x) => x.id), ['A', 'B'], where);
    st.forEach((x) => near(leftDeg(...x.v), x.deg, 0.6, where + ' stick ' + x.id));
    const rays = lines(svg, 'data-ray=');
    assert.ok(rays.length >= 3 && rays.every((r) => r[1] === r[3]), where + ': parallel rays');
    st.forEach((x) => assert.ok(rays.some((r) => Math.abs(r[1] - x.v[3]) < 0.06 && r[2] >= x.v[2] - 0.06), where + ': a ray reaches the tip of ' + x.id));
    return { st, rays };
  };
  const hook = L.steps.hook.figure.svg, { st, rays } = sticks(hook, 'hook');
  assert.equal(st[0].deg, 0, 'stick A points straight at the Sun');
  const A = st[0].v, B = st[1].v, c = [360, 204], R = 128;
  near(Math.hypot(A[0] - c[0], A[1] - c[1]), R, 0.1, 'A stands on the ground'); near(Math.hypot(B[0] - c[0], B[1] - c[1]), R, 0.1, 'B stands on the ground');
  near(Math.hypot(A[2] - A[0], A[3] - A[1]), Math.hypot(B[2] - B[0], B[3] - B[1]), 0.1, 'equal sticks');
  const sh = hook.match(/<path d="M([\d.]+),([\d.]+) A128,128 0 0 1 ([\d.]+),([\d.]+)"[^>]*data-shadow="B"/).slice(1).map(Number);
  near(Math.hypot(sh[0] - B[0], sh[1] - B[1]), 0, 0.1, 'the shadow starts at the foot of B');
  const tipRay = rays.find((r) => Math.abs(r[1] - B[3]) < 0.06);
  near(sh[2], tipRay[2], 0.2, 'the shadow ends where the ray past the tip hits the ground'); near(sh[3], tipRay[1], 0.2, 'shadow end height');
  near(Math.hypot(sh[2] - c[0], sh[3] - c[1]), R, 0.2, 'shadow end lies on the ground');
  assert.equal((hook.match(/data-shadow/g) || []).length, 1, 'only stick B has a shadow');

  checkZ(L.steps.why.blocks[0].items[0].svg, 'why-0');
  checkZ(L.steps.summary.figure.svg, 'summary');
  checkZ(L.steps.summary.keyPoints[1].svg, 'keyPoint-2');
  sticks(L.steps.summary.figure.svg.split('data-ray="top"')[0], 'summary');
  sticks(L.steps.summary.keyPoints[0].svg, 'keyPoint-1');

  const ratio = L.steps.why.blocks[0].items[1].svg, w = arcAngles(ratio, 'data-arc="d"', [90, 172]), wedge = w[1] - w[0];
  near(wedge, 40, 0.6, 'the wedge');
  assert.equal(lines(ratio, 'data-wedge').length + 2, Math.round(360 / wedge), 'the wedges fill the circle');
  lines(ratio, 'data-wedge').forEach((l, i) => near(((leftDeg(...l) - w[1]) % 360 + 360) % 360, 40 * (i + 1), 0.8, 'wedge edge ' + i));

  const con = L.steps.practice.questions.find((x) => x.id === 'p7er-p4').figure.svg, [a] = lines(con, 'data-connect-stick="A"'), [b] = lines(con, 'data-connect-stick="B"');
  near(leftDeg(...a), 0, 1e-9, 'A'); near(leftDeg(...b), 10, 0.05, 'B');
  assert.deepEqual(lines(con, 'data-ray').map((r) => r[1]), [b[3], a[3]], 'one ray per stick tip');
});

test('p7-eratosthenes: numbers are recomputed from the text; nothing before a question gives its answer', () => {
  const L = loadLessonEnv().KL.lessons['p7-eratosthenes'];
  const w1 = L.steps.why.blocks.find((b) => b.type === 'check').question, P = L.steps.practice.questions, Q = L.steps.apply.questions;
  const by = (id) => [w1, ...P, ...Q].find((x) => x.id === id), right = (id) => by(id).options.find((o) => o.correct);
  const num = (s) => Number(s.replace(/[ \u00a0]/g, '').replace(',', '.'));
  const degs = (s) => [...s.matchAll(/(\d+(?:,\d+)?)°/g)].map((m) => num(m[1]));
  const kms = (s) => [...s.matchAll(/(\d[\d ]*) km/g)].map((m) => num(m[1]));

  assert.deepEqual([w1, ...P, ...Q].map((x) => x.id), ['p7er-w1', 'p7er-p1', 'p7er-p3', 'p7er-p4', 'p7er-p2', 'p7er-p5', 'p7er-p6', 'p7er-a1', 'p7er-a2', 'p7er-a3', 'p7er-a4']);
  assert.deepEqual(Array.from(P, (x) => x.kind), ['compute', 'find-error', 'connect', 'compute', 'what-if', 'explain']);
  assert.ok(Q.every((x) => x.kind === 'real-world'), 'all four apply questions are real-world, a4 too');

  assert.ok(right('p7er-w1').text.vi.startsWith(degs(w1.prompt.vi)[0] + '°'));
  assert.equal(P[0].answer, Math.round(kms(P[0].prompt.vi)[0] * 360 / degs(P[0].prompt.vi)[0]));
  assert.equal(by('p7er-p2').answer, kms(by('p7er-p2').prompt.vi)[0] * degs(by('p7er-p2').prompt.vi)[0] / 360);
  const [d6, c6] = kms(by('p7er-p6').prompt.vi), [true6, read6] = degs(by('p7er-p6').prompt.vi);
  assert.equal(d6 * 360 / true6, c6); assert.equal(kms(right('p7er-p6').text.vi)[0], d6 * 360 / read6);
  const [a, b] = degs(by('p7er-a1').prompt.vi);
  assert.equal(degs(right('p7er-a1').text.vi)[2], Math.round((a - b) * 10) / 10);
  const [centre, read] = degs(by('p7er-p4').prompt.vi);
  assert.equal(degs(right('p7er-p4').text.vi)[0], centre); assert.equal(degs(right('p7er-p4').feedback.vi)[0], read - centre);
  near(1110 * 360 / centre, 40000, 50, 'arc in the picture');
  assert.match(by('p7er-p4').prompt.vi, /trường A không có bóng/); assert.match(by('p7er-p4').prompt.en, /School A has no shadow/);
  const [n, s] = degs(by('p7er-a4').prompt.vi);
  assert.ok(by('p7er-a4').points[0].vi.includes(`${n}° + ${s}° = ${n + s}°`) && by('p7er-a4').model.vi.includes(`${n + s}°`));
  assert.ok(!by('p7er-a4').prompt.vi.includes(`${n + s}`));

  /* p3: its two conditions are not joined anywhere before it */
  const early = JSON.stringify([L.terms, L.steps.why.blocks.map((x) => [x.text, x.items, x.title]), L.steps.summary.figure, L.steps.summary.keyPoints]);
  assert.doesNotMatch(early, /cùng kinh tuyến|same meridian|one meridian/i);
  assert.match(L.steps.why.blocks.find((x) => x.kind === 'model').text.vi, /đúng hai nơi và đúng lúc/);
  /* wrong answers and hints do not hand over the result */
  by('p7er-p3').options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /kinh tuyến|meridian/));
  by('p7er-p6').options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /36[ ,]000/));
  by('p7er-a1').options.filter((o) => !o.correct).forEach((o) => assert.doesNotMatch(o.feedback.vi + o.feedback.en, /hiệu|difference|2[.,]3/));
  ['p7er-p1', 'p7er-p2'].forEach((id) => assert.doesNotMatch(by(id).wrongFeedback.vi + by(id).wrongFeedback.en, /\b50\b|\b40\b|nhân|chia|multiply|divide/i));

  const words = (t) => t.split(/\s+/).filter(Boolean).length;
  [w1, ...P, ...Q].forEach((x) => {
    assert.ok(words(x.prompt.vi) <= 35, x.id + ' prompt ' + words(x.prompt.vi));
    if (x.type !== 'mcq') return;
    assert.deepEqual(Array.from(x.options, (o) => o.correct === true), [true, false, false, false], x.id + ' correct place');
    for (const lg of ['vi', 'en']) { const k = Array.from(x.options, (o) => o.text[lg].length); assert.ok(Math.max(...k) <= 1.21 * Math.min(...k), x.id + ' ' + lg + ' ' + k); }
  });
  assert.match(L.steps.why.blocks.find((x) => x.kind === 'warning').text.vi, /KHÔNG BAO GIỜ nhìn thẳng vào Mặt Trời/);
});
