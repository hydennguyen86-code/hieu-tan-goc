/* [Fable] Shared SVG + interaction helpers for widgets and diagrams. Browser only.
 * Everything a widget draws should go through here so all lessons look like one family.
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;
  var NS = 'http://www.w3.org/2000/svg';
  var uid = 0;

  /** el('circle', {cx:10, cy:10, r:4, class:'x'}, [children]) -> SVG element. `text` attr sets textContent. */
  function el(tag, attrs, children) {
    var n = doc.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') n.textContent = v;
      else if (k.slice(0, 2) === 'on' && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  /** Root <svg> that scales to its container width. w/h are viewBox units. `alt` (Bi) becomes the accessible name. */
  function create(w, h, opts) {
    opts = opts || {};
    var s = el('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'kl-svg ' + (opts.class || ''), role: 'img',
      preserveAspectRatio: 'xMidYMid meet' });
    if (opts.alt) s.setAttribute('aria-label', KL.i18n.plain(opts.alt));
    if (opts.maxWidth) s.style.maxWidth = opts.maxWidth + 'px';
    return s;
  }

  /** Bilingual SVG label: Vietnamese line + smaller English line below. CSS shows the right one(s).
   *  opts: { size=16, anchor='middle', weight, fill, class, gap } */
  function biText(x, y, bi, opts) {
    opts = opts || {};
    var size = opts.size || 16;
    var common = { x: x, 'text-anchor': opts.anchor || 'middle', fill: opts.fill || null, 'font-weight': opts.weight || null };
    var g = el('g', { class: 'bi-svg ' + (opts.class || '') });
    if (typeof bi === 'string') bi = { vi: bi, en: bi };
    var vi = el('text', Object.assign({}, common, { y: y, 'font-size': size, class: bi.en !== bi.vi ? 'vi' : null, text: KL.i18n.strip(bi.vi) }));
    g.appendChild(vi);
    if (bi.en !== bi.vi) {
      g.appendChild(el('text', Object.assign({}, common, { y: y + (opts.gap || Math.round(size * 1.05)),
        'font-size': Math.round(size * 0.8), class: 'en', text: KL.i18n.strip(bi.en) })));
    } else {
      g.setAttribute('class', 'bi-svg bi-same ' + (opts.class || ''));
    }
    return g;
  }

  /** Adds an arrowhead <marker> to the svg and returns its url(#id) reference for marker-end. */
  function arrowMarker(svg, color, opts) {
    var id = 'kl-arrow-' + (++uid);
    var defs = svg.querySelector('defs') || svg.insertBefore(el('defs'), svg.firstChild);
    if (opts && opts.size) {   // fixed-size head in viewBox units, whatever the stroke width: use for FORCE arrows so the shaft carries the magnitude.
      // The head starts at the end of the line and extends opts.size beyond it: end your line `size` short of the tip.
      defs.appendChild(el('marker', { id: id, viewBox: '0 0 10 10', refX: 0, refY: 5, markerUnits: 'userSpaceOnUse', markerWidth: opts.size, markerHeight: opts.size, orient: 'auto' },
        [el('path', { d: 'M0,0 L10,5 L0,10 z', fill: color || '#334155' })]));
      return 'url(#' + id + ')';
    }
    defs.appendChild(el('marker', { id: id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' },
      [el('path', { d: 'M0,0 L10,5 L0,10 z', fill: color || '#334155' })]));
    return 'url(#' + id + ')';
  }

  /** Convert a pointer event to viewBox coordinates of `svg`. */
  function point(svg, evt) {
    var ctm = svg.getScreenCTM();
    if (!ctm) return { x: 0, y: 0 };
    var p = svg.createSVGPoint();
    p.x = evt.clientX; p.y = evt.clientY;
    var r = p.matrixTransform(ctm.inverse());
    return { x: r.x, y: r.y };
  }

  /** Make `target` draggable with mouse, touch and pen (pointer events).
   *  handlers: { start(pt, evt), move(pt, evt), end(pt, evt) } - pt is in viewBox units of `svg`.
   *  Also makes it focusable; pass handlers.key(dx, dy, evt) to support arrow keys. Returns a dispose function. */
  function drag(svg, target, handlers) {
    var active = false;
    target.style.touchAction = 'none';
    target.style.cursor = 'grab';
    function down(e) {
      active = true;
      try { target.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ }
      target.style.cursor = 'grabbing';
      if (handlers.start) handlers.start(point(svg, e), e);
      e.preventDefault();
    }
    function move(e) { if (active && handlers.move) handlers.move(point(svg, e), e); }
    function up(e) {
      if (!active) return;
      active = false;
      target.style.cursor = 'grab';
      if (handlers.end) handlers.end(point(svg, e), e);
    }
    function key(e) {
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (d && handlers.key) { handlers.key(d[0], d[1], e); e.preventDefault(); }
    }
    target.addEventListener('pointerdown', down);
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerup', up);
    target.addEventListener('pointercancel', up);
    if (handlers.key) { target.setAttribute('tabindex', '0'); target.addEventListener('keydown', key); }
    return function () {
      target.removeEventListener('pointerdown', down);
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerup', up);
      target.removeEventListener('pointercancel', up);
      target.removeEventListener('keydown', key);
    };
  }

  /** Point on a circle. Angle in degrees, 0 = right, counter-clockwise positive (maths convention, y flipped for SVG). */
  function polar(cx, cy, r, deg) {
    var a = deg * Math.PI / 180;
    return { x: cx + r * Math.cos(a), y: cy - r * Math.sin(a) };
  }

  /** Path "d" for a circular arc from angle a0 to a1 (degrees, maths convention). */
  function arcPath(cx, cy, r, a0, a1) {
    var p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
    var large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    return 'M' + p0.x.toFixed(2) + ',' + p0.y.toFixed(2) + ' A' + r + ',' + r + ' 0 ' + large + ' ' + sweep + ' ' + p1.x.toFixed(2) + ',' + p1.y.toFixed(2);
  }

  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  /** requestAnimationFrame loop that stops itself when `host` leaves the document. Returns stop(). */
  function animate(host, frame) {
    var running = true, last = null;
    function tick(ts) {
      if (!running) return;
      if (!host.isConnected) { running = false; return; }
      var dt = last == null ? 0 : Math.min(0.05, (ts - last) / 1000);
      last = ts;
      frame(dt, ts / 1000);
      root.requestAnimationFrame(tick);
    }
    root.requestAnimationFrame(tick);
    return function () { running = false; };
  }

  /** True when the user asked the OS to reduce motion - widgets should then skip decorative animation. */
  function reducedMotion() {
    try { return root.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /** STRING version of biText for static SVG figures written as strings in lesson.js (no DOM needed):
   *  KL.svg.t(120, 40, 'Lực kéo', 'Pull', { size: 16, anchor: 'middle', fill: '#2563eb', weight: 700 }) */
  function t(x, y, vi, en, opts) {
    opts = opts || {};
    var size = opts.size || 16;
    var a = ' x="' + x + '" text-anchor="' + (opts.anchor || 'middle') + '"' + (opts.fill ? ' fill="' + opts.fill + '"' : '') + (opts.weight ? ' font-weight="' + opts.weight + '"' : '');
    var out = '<g class="bi-svg"><text' + (en && en !== vi ? ' class="vi"' : '') + a + ' y="' + y + '" font-size="' + size + '">' + esc(vi) + '</text>';
    if (en && en !== vi) out += '<text class="en"' + a + ' y="' + (y + Math.round(size * 1.05)) + '" font-size="' + Math.round(size * 0.8) + '">' + esc(en) + '</text>';
    return out + '</g>';
  }

  /* ---------- Picture-first kit (SPEC §21): STRING helpers for picture cards in lesson.js ---------- */
  /** A picture card: '<svg viewBox="0 0 400 H">' with a soft rounded background. inner = SVG markup string. */
  function card(inner, height) {
    var h = height || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  /** A straight arrow from (x1,y1) to (x2,y2) with an open head, as a path string. */
  function arrow(x1, y1, x2, y2, color, width) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 14;
    var hx = x2 - L * Math.cos(a - 0.5), hy = y2 - L * Math.sin(a - 0.5), kx = x2 - L * Math.cos(a + 0.5), ky = y2 - L * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) +
      '" fill="none" stroke="' + (color || '#64748b') + '" stroke-width="' + (width || 5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** k small things in a tidy heap centred on (cx,cy): draw(x, y, i) returns the markup of one thing. Exactly k are drawn. */
  function heap(cx, cy, k, draw, gap) {
    var s = '', cols = k > 4 ? 3 : 2, rows = Math.ceil(k / cols), g = gap || 24;
    for (var i = 0; i < k; i++) {
      var r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, k - r * cols);
      s += draw(cx + (c - (inRow - 1) / 2) * g, cy + (r - (rows - 1) / 2) * g, i);
    }
    return s;
  }
  /** Point on a circle (degrees clockwise from 12 o'clock): use for clock hands and angles drawn to measure. */
  function onCircle(cx, cy, r, deg) {
    var a = (deg - 90) * Math.PI / 180;
    return { x: +(cx + r * Math.cos(a)).toFixed(2), y: +(cy + r * Math.sin(a)).toFixed(2) };
  }

  /** EN mode hides the Vietnamese line of a label pair (<g class="bi-svg"><text class="vi"/><text class="en"/></g>, from
   *  KL.svg.t, biText or written out in lesson.js). Its English line was drawn one line lower and lighter, as a subtitle, so
   *  in EN mode it sat low in its box with a gap above. Here each English line learns where its Vietnamese line is
   *  (--en-up) and how bold it is (--en-w); css/app.css uses them only in EN mode. The font size stays, so no label gets wider. */
  function pairLabels(node) {
    if (!node || !node.querySelectorAll) return;
    var groups = node.matches && node.matches('g.bi-svg') ? [node] : node.querySelectorAll('g.bi-svg');
    Array.prototype.forEach.call(groups, function (g) {
      var vi = g.querySelector(':scope > text.vi'), en = g.querySelector(':scope > text.en');
      if (!vi || !en || en.hasAttribute('data-en-up')) return;
      var up = parseFloat(vi.getAttribute('y')) - parseFloat(en.getAttribute('y'));
      en.setAttribute('data-en-up', '');
      if (up < 0 && up > -80) en.style.setProperty('--en-up', up + 'px');
      var w = vi.getAttribute('font-weight');
      if (w && !en.getAttribute('font-weight')) { en.style.setProperty('--en-w', w); en.setAttribute('data-en-w', ''); }
    });
  }
  if (doc && root.MutationObserver) {
    var watch = function () {
      pairLabels(doc.body);
      new root.MutationObserver(function (list) {
        list.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1) pairLabels(n); }); });
      }).observe(doc.body, { childList: true, subtree: true });
    };
    if (doc.body) watch(); else doc.addEventListener('DOMContentLoaded', watch);
  }

  KL.svg = { NS: NS, t: t, pairLabels: pairLabels, card: card, arrow: arrow, heap: heap, onCircle: onCircle, esc: esc, el: el, create: create, biText: biText, arrowMarker: arrowMarker, point: point, drag: drag,
    polar: polar, arcPath: arcPath, clear: clear, animate: animate, reducedMotion: reducedMotion,
    /** Palette shared by all diagrams (same values as CSS variables in css/app.css). */
    colors: { ink: '#1e293b', muted: '#64748b', line: '#94a3b8', paper: '#ffffff', soft: '#f1f5f9',
      red: '#dc2626', blue: '#2563eb', green: '#16a34a', orange: '#ea580c', yellow: '#f59e0b', purple: '#7c3aed', teal: '#0d9488', grey: '#94a3b8' } };
})(typeof window !== 'undefined' ? window : globalThis);
