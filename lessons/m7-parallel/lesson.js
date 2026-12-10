/* [Sonnet-A] m7-parallel - lesson: alternate interior angles, corresponding angles and parallel lines.
 * Original content and figures. Angle numbering used EVERYWHERE (figures, widget, text):
 *   at P (on a): 1 = upper right, 2 = upper left, 3 = lower left, 4 = lower right;
 *   at Q (on b): 5, 6, 7, 8 in the same positions.
 *   alternate interior (Z): (3,5) and (4,6)   corresponding (F): (1,5) (2,6) (3,7) (4,8)   co-interior (C): (3,6) and (4,5)
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', PURPLE = '#7c3aed', RED = '#dc2626', TEAL = '#0d9488';
  var RAD = Math.PI / 180;
  var uid = 0;

  function f(n) { return Math.round(n * 10) / 10; }
  function box(x, y, w, h, fill, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 18) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + s + '</text>';
  }

  /** Fragment: lines a, b (turned by `tilt`) and c (direction gamma); optional rotation / flip of the WHOLE figure, extra noise lines,
   *  numbered angles, coloured marks [{k, color, text}] and a Z / F / C shape for two angle numbers.
   *  Figure space is 620 × 300; clipped. Angle numbering: see file header. */
  function tf(o) {
    var W = o.W || 620, H = o.H || 300, CX = o.CX || 310, CY = o.CY || 150, G = o.G || 100, MR = o.mr || 40, LR = o.lr || 62, LS = o.ls || 19, g = o.gamma || 60, t = o.tilt || 0, rot = o.rot || 0, flip = !!o.flip, id = 'tfc' + (++uid);
    function dirT(d) { return flip ? 180 - (d - rot) : d - rot; }
    function T0(p) {
      var dx = p.x - CX, dy = p.y - CY, x, y;
      if (rot === 90) { x = -dy; y = dx; } else if (rot === 180) { x = -dx; y = -dy; } else if (rot === 270) { x = dy; y = -dx; } else { x = dx; y = dy; }
      if (flip) x = -x;
      return { x: CX + x, y: CY + y };
    }
    function pol(v, r, deg) { var a = deg * RAD; return { x: v.x + r * Math.cos(a), y: v.y - r * Math.sin(a) }; }
    function sect(v, r, start, size, color, op) {
      var s0 = flip ? dirT(start + size) : dirT(start), p0 = pol(v, r, s0), p1 = pol(v, r, s0 + size);
      return '<path d="M' + f(v.x) + ',' + f(v.y) + ' L' + f(p0.x) + ',' + f(p0.y) + ' A' + r + ',' + r + ' 0 ' + (size > 180 ? 1 : 0) + ' 0 ' + f(p1.x) + ',' + f(p1.y) + ' Z" fill="' + color + '" fill-opacity="' + op + '" stroke="' + color + '" stroke-width="2"/>';
    }
    function line(v, d, color, w, dash) {
      var a = dirT(d) * RAD, N = 900;
      return '<line x1="' + f(v.x - N * Math.cos(a)) + '" y1="' + f(v.y + N * Math.sin(a)) + '" x2="' + f(v.x + N * Math.cos(a)) + '" y2="' + f(v.y - N * Math.sin(a)) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
    }
    function ray(v, d, len, color, w, op) { var e = pol(v, len, dirT(d)); return '<line x1="' + f(v.x) + '" y1="' + f(v.y) + '" x2="' + f(e.x) + '" y2="' + f(e.y) + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-opacity="' + op + '"/>'; }
    function region(k, rho) {
      var u = g - rho, kk = ((k - 1) % 4) + 1;
      return [{ start: rho, size: u }, { start: g, size: 180 - u }, { start: rho + 180, size: u }, { start: g + 180, size: 180 - u }][kk - 1];
    }
    var off = (G / 2) / Math.tan(g * RAD);
    var Pb = { x: CX + off, y: CY - G / 2 }, Qb = { x: CX - off, y: CY + G / 2 }, P = T0(Pb), Q = T0(Qb), s = '';
    s += '<clipPath id="' + id + '"><rect width="' + W + '" height="' + H + '"/></clipPath><g clip-path="url(#' + id + ')">';
    if (o.noise) {
      var n1 = T0({ x: CX - 140, y: CY - 70 }), n2 = T0({ x: CX + 150, y: CY + 90 });
      s += '<line x1="' + f(n1.x - (n2.x - n1.x)) + '" y1="' + f(n1.y - (n2.y - n1.y)) + '" x2="' + f(n2.x + (n2.x - n1.x)) + '" y2="' + f(n2.y + (n2.y - n1.y)) + '" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="9 7"/>';
    }
    var marked = {};
    (o.marks || []).forEach(function (m) { marked[m.k] = m; });
    for (var k = 1; k <= 8; k++) {
      var v = k <= 4 ? P : Q, rg = region(k, k <= 4 ? 0 : t), m = marked[k], mid = dirT(rg.start + rg.size / 2);
      if (m) s += sect(v, MR, rg.start, rg.size, m.color, 0.35);
      else if (o.nums) s += sect(v, 28, rg.start, rg.size, '#94a3b8', 0.12);
      var lp = pol(v, m ? LR : (o.nr || 50), mid);
      if (m) s += L(lp.x, lp.y + 6, m.text, m.color, LS);
      else if (o.nums) s += L(lp.x, lp.y + 6, String(k), MUTED, 17);
    }
    if (o.shape) {
      var col = o.shapeColor || BLUE;
      s += '<line x1="' + f(P.x) + '" y1="' + f(P.y) + '" x2="' + f(Q.x) + '" y2="' + f(Q.y) + '" stroke="' + col + '" stroke-width="10" stroke-linecap="round" stroke-opacity="0.4"/>';
      o.shape.forEach(function (k2, i) {
        var v2 = i === 0 ? P : Q, rg2 = region(k2, i === 0 ? 0 : t);
        s += ray(v2, rg2.start, o.sl || 105, col, 10, 0.4) + ray(v2, rg2.start + rg2.size, o.sl || 105, col, 10, 0.4);
      });
    }
    if (o.under) s += o.under({ P: P, Q: Q, line: line, pol: pol, sect: sect, region: region, dirT: dirT });
    s += line(P, 0, INK, 4) + (o.noB ? '' : line(Q, t, INK, 4)) + line(P, g, GREEN, 4);
    if (o.over) s += o.over({ P: P, Q: Q, line: line, pol: pol, sect: sect, region: region, dirT: dirT });
    var LA = o.laX || 135, LB = o.lbX || 140, LC = o.lcR || 72;
    var la = T0({ x: Pb.x - LA, y: Pb.y - 14 }), lb = T0({ x: Qb.x + LB * Math.cos(t * RAD) + 4, y: Qb.y - LB * Math.sin(t * RAD) - 14 }), lc = T0({ x: Pb.x + LC * Math.cos(g * RAD) + 12, y: Pb.y - LC * Math.sin(g * RAD) });
    // noLineNames: the caller writes a, b itself (small panels, where these spots fall outside the clip)
    if (!o.noLineNames) s += L(la.x, la.y, 'a', INK, 22) + (o.noB ? '' : L(lb.x, lb.y, 'b', INK, 22)) + (o.bare ? '' : L(lc.x, lc.y, 'c', GREEN, 22));
    s += '<circle cx="' + f(P.x) + '" cy="' + f(P.y) + '" r="6" fill="' + INK + '"/><circle cx="' + f(Q.x) + '" cy="' + f(Q.y) + '" r="6" fill="' + INK + '"/>';
    if (!o.bare) s += L(P.x + (flip ? -16 : 16) * (rot === 0 || rot === 180 ? 1 : 0.2), P.y - 16, 'P', INK, 18) + L(Q.x - (flip ? -16 : 16) * (rot === 0 || rot === 180 ? 1 : 0.2), Q.y + 28, 'Q', INK, 18);
    return s + '</g>';
  }
  function svgOf(frag, bg) { return '<svg viewBox="0 0 620 300" xmlns="http://www.w3.org/2000/svg"><rect width="620" height="300" fill="' + (bg || '#f8fafc') + '"/>' + frag + '</svg>'; }

  function cap(x, vi, en, color) { return '<rect x="0" y="254" width="620" height="46" fill="#f8fafc" fill-opacity="0.92"/>' + T(x, 276, vi, en, { size: 16, weight: 700, fill: color || MUTED }); }
  var figHook = svgOf(tf({ gamma: 62, tilt: 2, marks: [{ k: 1, color: BLUE, text: '?' }, { k: 5, color: ORANGE, text: '?' }] }) +
    cap(310, 'hai thanh gỗ a và b, thanh ngang c', 'two wooden bars a and b, cross bar c', MUTED));
  var figEight = svgOf(tf({ gamma: 60, tilt: 0, nums: true }));
  var figSlide = svgOf(tf({ gamma: 62, tilt: 0, marks: [{ k: 1, color: PURPLE, text: '1' }, { k: 5, color: PURPLE, text: '5' }] }) +
    '<path d="M375,100 L270,214" stroke="' + PURPLE + '" stroke-width="5" stroke-dasharray="10 8" fill="none" marker-end="url(#sl-ar)"/>' +
    '<defs><marker id="sl-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + PURPLE + '"/></marker></defs>' +
    T(490, 138, 'trượt xuống dọc c', 'slide down along c', { size: 16, weight: 800, fill: PURPLE }));
  // recognition figures: rotated / flipped, with a distracting extra line
  var figRecogZ = svgOf(tf({ gamma: 55, tilt: 0, rot: 90, noise: true, marks: [{ k: 4, color: BLUE, text: 'x' }, { k: 6, color: BLUE, text: 'y' }] }));
  var figRecogF = svgOf(tf({ gamma: 118, tilt: 0, flip: true, noise: true, marks: [{ k: 2, color: ORANGE, text: 'x' }, { k: 6, color: ORANGE, text: 'y' }] }));
  var figRecogC = svgOf(tf({ gamma: 70, tilt: 0, rot: 180, marks: [{ k: 3, color: TEAL, text: 'x' }, { k: 6, color: TEAL, text: 'y' }] }));
  var figConnect = svgOf(tf({ gamma: 65, tilt: 0, marks: [{ k: 1, color: BLUE, text: '65°' }, { k: 6, color: ORANGE, text: '?' }] }) +
    cap(310, 'a // b', 'a // b', GREEN));
  var figCompute = svgOf(tf({ gamma: 72, tilt: -3, marks: [{ k: 3, color: BLUE, text: '72°' }, { k: 5, color: ORANGE, text: '75°' }] }));
  var figRail = svgOf(tf({ gamma: 88, tilt: -2, marks: [{ k: 1, color: BLUE, text: '88°' }, { k: 5, color: ORANGE, text: '90°' }] }) +
    cap(310, 'hai thanh ray a, b và thanh tà vẹt c', 'two rails a, b and a cross sleeper c', MUTED));
  var figShelf = svgOf(tf({ gamma: 50, tilt: 0, marks: [{ k: 3, color: BLUE, text: '50°' }, { k: 5, color: ORANGE, text: '?' }] }) +
    cap(310, 'kệ sách: hai thanh ngang song song', 'bookshelf: two parallel shelves', MUTED));
  /* ---------- Added 10/12/2026 (idea only from Illustrative Mathematics 6–8, v3, grade 8 unit 1, CC BY 4.0; words and picture our own) ---------- */
  /* apply: iron gate, a // b, diagonal c through P(214, 66) and Q(154.6, 154): 56° at Q (upper right), ? = co-interior angle at P (lower right) */
  var picGateCoInt = (function () {
    function sector(cx, cy, r, a0, a1, color) {
      var p0 = [cx + r * Math.cos(a0 * RAD), cy - r * Math.sin(a0 * RAD)], p1 = [cx + r * Math.cos(a1 * RAD), cy - r * Math.sin(a1 * RAD)];
      return '<path d="M' + cx + ',' + cy + ' L' + f(p0[0]) + ',' + f(p0[1]) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + f(p1[0]) + ',' + f(p1[1]) + ' Z" fill="' + color + '" fill-opacity="0.3" stroke="' + color + '" stroke-width="2"/>';
    }
    var s = '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" rx="16" fill="#f8fafc"/>';
    s += sector(154.6, 154, 34, 0, 56, BLUE) + sector(214, 66, 30, 236, 360, ORANGE);
    s += '<line class="bar-a" x1="50" y1="66" x2="350" y2="66" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line class="bar-b" x1="50" y1="154" x2="350" y2="154" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<line class="bar-c" x1="241" y1="26" x2="127.6" y2="194" stroke="' + MUTED + '" stroke-width="5" stroke-linecap="round"/>';
    s += L(36, 73, 'a', INK, 20) + L(36, 161, 'b', INK, 20) + L(256, 34, 'c', MUTED, 20);
    s += L(98, 116, 'a // b', TEAL, 18);
    s += L(214, 140, '56°', '#1d4ed8', 20) + L(238, 115, '?', '#c2410c', 22);
    return s + '</svg>';
  })();

  /* ---------- Picture-first kit (SPEC §21): 400 × 260 cards, same numbering and colours as the big figures ---------- */
  var CARD = { W: 400, H: 260, CX: 200, CY: 135, G: 100, mr: 36, lr: 56, ls: 19, sl: 90 };
  function card(o, extra) {
    var k, opt = {};
    for (k in CARD) opt[k] = CARD[k];
    for (k in o) opt[k] = o[k];
    return '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="260" rx="16" fill="#f8fafc"/>' + tf(opt) + (extra || '') + '</svg>';
  }
  var G62 = 62;   // direction of c in every card (as in the big figures)
  function eq(x, y, s, color, anchor) { return L(x, y, s, color || INK, 21, anchor); }
  /* the slid copy of a through Q (dashed purple) and a few other lines through Q that are NOT parallel to a */
  function copyAt(c) { return c.line(c.Q, 0, PURPLE, 4, '12 8'); }
  function others(c) { return [-26, -13, 13, 26].map(function (d) { var a = c.pol(c.Q, 130, d), b = c.pol(c.Q, -130, d); return '<line x1="' + f(a.x) + '" y1="' + f(a.y) + '" x2="' + f(b.x) + '" y2="' + f(b.y) + '" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 6"/>'; }).join(''); }
  var ALL4 = [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }, { k: 2, color: BLUE, text: '2' }, { k: 6, color: BLUE, text: '6' },
    { k: 3, color: TEAL, text: '3' }, { k: 7, color: TEAL, text: '7' }, { k: 4, color: PURPLE, text: '4' }, { k: 8, color: PURPLE, text: '8' }];
  function arrowAlongC(x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = function (d) { return f(x2 - 15 * Math.cos(a + d)) + ',' + f(y2 - 15 * Math.sin(a + d)); };
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + ' M' + h(0.5) + ' L' + x2 + ',' + y2 + ' L' + h(-0.5) + '" stroke="' + PURPLE + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  }
  function cluster(at) { return [1, 2, 3, 4].map(function (k) { return { k: k + at, color: PURPLE, text: String(k + at) }; }); }

  /* chain 1: why corresponding angles are equal when a // b */
  var picSlide = card({ gamma: G62, noB: true, marks: cluster(0), mr: 30, lr: 48 },
    arrowAlongC(275, 126, 241, 189) + T(338, 100, 'trượt dọc c', 'slide along c', { size: 18, weight: 800, fill: PURPLE }));
  var picCopy = card({ gamma: G62, noB: true, marks: cluster(4), mr: 30, lr: 48, over: copyAt },
    T(322, 226, 'qua Q, // a', 'through Q, // a', { size: 18, weight: 800, fill: PURPLE }));
  var picOnly = card({ gamma: G62, under: others, over: copyAt },
    T(100, 30, 'chỉ một đường // a', 'only one line // a', { size: 18, weight: 800, fill: PURPLE }));
  var picFit = card({ gamma: G62, marks: ALL4, mr: 30, lr: 47, ls: 18 }, eq(340, 34, '∠1 = ∠5', '#c2410c'));

  /* chain 2: alternate interior from corresponding + vertical */
  var picAltGoal = card({ gamma: G62, marks: [{ k: 3, color: BLUE, text: '3' }, { k: 5, color: BLUE, text: '5' }], shape: [3, 5], shapeColor: BLUE },
    eq(340, 34, '∠3 = ∠5 ?', '#1d4ed8') + eq(72, 34, 'a // b', GREEN));
  var picAltVert = card({ gamma: G62, marks: [{ k: 1, color: BLUE, text: '1' }, { k: 3, color: BLUE, text: '3' }] },
    eq(340, 34, '∠3 = ∠1', '#1d4ed8') + T(330, 232, 'đối đỉnh', 'vertical angles', { size: 18, weight: 800, fill: '#1d4ed8' }));
  var picAltCorr = card({ gamma: G62, marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }] },
    eq(340, 34, '∠1 = ∠5', '#c2410c') + T(330, 232, 'đồng vị', 'corresponding', { size: 18, weight: 800, fill: '#c2410c' }));
  var picAltDone = card({ gamma: G62, marks: [{ k: 3, color: GREEN, text: '3' }, { k: 5, color: GREEN, text: '5' }], shape: [3, 5], shapeColor: GREEN },
    eq(330, 60, '∠3 = ∠1 = ∠5', '#14532d'));

  /* chain 3: the test (equal angles => a // b) */
  var labB2 = function (c) { return L(c.Q.x + 170, c.Q.y - 10, "b'", PURPLE, 22); };
  var picB2 = card({ gamma: G62, noB: true, over: function (c) { return copyAt(c) + labB2(c); } }, eq(330, 34, "b' // a", PURPLE));
  var picB2Corr = card({ gamma: G62, noB: true, marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '=' }], over: function (c) { return copyAt(c) + labB2(c); } },
    T(300, 236, "góc giữa b' và c", "angle of b' with c", { size: 18, weight: 800, fill: '#c2410c' }));
  var picSame = card({ gamma: G62, marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }], over: copyAt },
    eq(340, 34, '∠5 = ∠1', '#c2410c') + T(86, 238, "b và b' trùng", "b and b' coincide", { size: 18, weight: 800, fill: PURPLE }));
  var picOneB = card({ gamma: G62, under: others, marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }] },
    eq(326, 60, 'b // a', GREEN) + '<path d="M366,48 l10,12 l20,-24" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
    T(106, 30, 'chỉ một đường qua Q', 'only one line through Q', { size: 18, weight: 800, fill: INK }));

  /* key-point extras: Z and F side by side, co-interior, and "a drawing cannot prove parallel" */
  var picZF = '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="260" rx="16" fill="#f8fafc"/>' +
    tf({ W: 200, H: 200, CX: 100, CY: 100, G: 90, gamma: G62, noLineNames: true, mr: 26, lr: 42, ls: 18, sl: 70, marks: [{ k: 3, color: BLUE, text: '3' }, { k: 5, color: BLUE, text: '5' }], shape: [3, 5], shapeColor: BLUE }) +
    '<g transform="translate(200,0)">' + tf({ W: 200, H: 200, CX: 100, CY: 100, G: 90, gamma: G62, noLineNames: true, mr: 26, lr: 42, ls: 18, sl: 70, marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }], shape: [1, 5], shapeColor: ORANGE }) + '</g>' +
    '<line x1="200" y1="10" x2="200" y2="250" stroke="#cbd5e1" stroke-width="2"/>' +
    L(22, 44, 'a', INK, 20) + L(22, 134, 'b', INK, 20) + L(222, 44, 'a', INK, 20) + L(222, 134, 'b', INK, 20) +
    T(100, 226, 'chữ Z', 'Z shape', { size: 19, weight: 800, fill: '#1d4ed8' }) + T(300, 226, 'chữ F', 'F shape', { size: 19, weight: 800, fill: '#c2410c' });
  var picCoInt = card({ gamma: G62, marks: [{ k: 4, color: TEAL, text: '4' }, { k: 5, color: TEAL, text: '5' }] }, eq(300, 238, '∠4 + ∠5 = 180°', '#115e59'));
  /* a and b drawn really 2° apart: close up they look parallel; zoomed out they meet (angles do not change when zooming) */
  var picLooks = (function () {
    var s = '<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="260" rx="16" fill="#f8fafc"/>', tn = Math.tan(2 * RAD);
    s += '<line x1="60" y1="40" x2="340" y2="40" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<line x1="60" y1="96" x2="340" y2="' + f(96 - 280 * tn) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
    s += L(40, 46, 'a', INK, 20) + L(40, 102, 'b', INK, 20) + L(372, 80, '?', PURPLE, 30);
    s += '<line x1="20" y1="168" x2="380" y2="168" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="6 6"/>';
    var g0 = 340 * tn;     // gap that closes after 340 units at 2°
    s += '<line x1="20" y1="190" x2="360" y2="190" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<line x1="20" y1="' + f(190 + g0) + '" x2="360" y2="190" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>';
    s += '<circle cx="360" cy="190" r="7" fill="none" stroke="' + RED + '" stroke-width="3"/>';
    s += T(200, 136, 'nhìn gần: như song song', 'close up: look parallel', { size: 18, weight: 800, fill: INK });
    s += T(200, 228, 'thu xa: cắt nhau', 'zoomed out: they meet', { size: 18, weight: 800, fill: RED });
    return s + '</svg>';
  })();

  /* Summary map: the eight angles in the middle, four branches around (each a small diagram + a short label) */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 760 580" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="580" fill="#f8fafc"/>';
    var MINI = { W: 230, H: 170, CX: 115, CY: 88, G: 80, gamma: G62, mr: 28, lr: 44, ls: 17, sl: 68, laX: 95, lbX: 95, bare: true };
    function mini(x, y, o) { var k, opt = {}; for (k in MINI) opt[k] = MINI[k]; for (k in o) opt[k] = o[k]; return '<g transform="translate(' + x + ',' + y + ')">' + tf(opt) + '</g>'; }
    function cell(x, y, stroke, inner, formula, fcolor, vi, en, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="236" height="250" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' +
        mini(x + 3, y + 6, inner) + (formula ? L(x + 118, y + 196, formula, fcolor, 18) : '') +
        T(x + 118, formula ? y + 222 : y + 206, vi, en, { size: 17, weight: 800, fill: ink || INK });
    }
    s += T(380, 30, 'ĐƯỜNG c CẮT a VÀ b: 8 GÓC', 'LINE c CUTS a AND b: 8 ANGLES', { size: 19, weight: 800, fill: '#4c1d95' });
    s += '<g stroke="#94a3b8" stroke-width="3" fill="none"><path d="M270,240 L246,200"/><path d="M490,240 L514,200"/><path d="M270,400 L246,440"/><path d="M490,400 L514,440"/></g>';
    s += '<rect x="262" y="180" width="236" height="270" rx="18" fill="#ede9fe" stroke="' + PURPLE + '" stroke-width="3"/>';
    s += '<g transform="translate(264,190)">' + tf({ W: 232, H: 250, CX: 116, CY: 125, G: 110, gamma: G62, nums: true, nr: 44, lbX: 100, lcR: 50 }) + '</g>';
    s += cell(10, 70, BLUE, { marks: [{ k: 3, color: BLUE, text: '3' }, { k: 5, color: BLUE, text: '5' }], shape: [3, 5], shapeColor: BLUE }, '', '', 'So le trong: chữ Z', 'Alternate interior: Z', '#1d4ed8');
    s += cell(10, 325, ORANGE, { marks: [{ k: 1, color: ORANGE, text: '1' }, { k: 5, color: ORANGE, text: '5' }], shape: [1, 5], shapeColor: ORANGE }, '', '', 'Đồng vị: chữ F', 'Corresponding: F', '#c2410c');
    s += cell(514, 70, GREEN, { marks: [{ k: 1, color: GREEN, text: '1' }, { k: 5, color: GREEN, text: '5' }] }, 'a // b ⇒ ∠1 = ∠5', '#14532d', 'Tính chất', 'Property', '#14532d');
    s += cell(514, 325, '#b45309', { marks: [{ k: 3, color: '#b45309', text: '3' }, { k: 5, color: '#b45309', text: '5' }] }, '∠3 = ∠5 ⇒ a // b', '#78350f', 'Dấu hiệu', 'Test', '#78350f');
    s += T(380, 500, 'Tính chất và dấu hiệu:', 'Property and test:', { size: 17, weight: 800, fill: INK }) + T(380, 546, 'hai chiều ngược nhau', 'opposite directions', { size: 17, weight: 800, fill: INK });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'm7-parallel',
    version: 5,
    minutes: 40,
    summary: { vi: 'Làm sao biết hai thanh đã song song mà không cần kéo dài mãi? Con sẽ trượt một góc xuống và nhìn thấy "góc so le trong" là gì.', en: 'How can you tell two bars are parallel without extending them forever? You will slide an angle down and see what "alternate interior angles" really are.' },

    terms: [
      { vi: 'hai đường thẳng song song', en: 'parallel lines', note: { vi: 'không bao giờ cắt nhau dù kéo dài mãi', en: 'never meet, however far they are extended' } },
      { vi: 'cát tuyến', en: 'transversal', note: { vi: 'đường thẳng cắt hai đường thẳng khác', en: 'a line that cuts two other lines' } },
      { vi: 'góc so le trong', en: 'alternate interior angles', note: { vi: 'ở giữa hai đường, hai phía khác nhau của cát tuyến (chữ Z)', en: 'between the two lines, on opposite sides of the transversal (Z shape)' } },
      { vi: 'góc đồng vị', en: 'corresponding angles', note: { vi: 'cùng vị trí ở hai chỗ cắt (chữ F)', en: 'same position at the two crossings (F shape)' } },
      { vi: 'góc trong cùng phía', en: 'co-interior (same-side interior) angles', note: { vi: 'ở giữa hai đường, cùng một phía của cát tuyến', en: 'between the two lines, on the same side of the transversal' } },
      { vi: 'tiên đề Euclid', en: 'parallel postulate', note: { vi: 'qua một điểm ngoài đường thẳng chỉ có một đường song song', en: 'through a point off a line there is exactly one parallel' } },
      { vi: 'tính chất', en: 'property', note: { vi: 'đã biết song song, suy ra góc bằng nhau', en: 'we know the lines are parallel and conclude the angles are equal (or add to 180°)' } },
      { vi: 'dấu hiệu nhận biết', en: 'test (criterion)', note: { vi: 'thấy một cặp so le trong (hoặc đồng vị) bằng nhau, kết luận song song', en: 'we see one equal alternate (or corresponding) pair and conclude the lines are parallel' } },
      { vi: 'góc đối đỉnh', en: 'vertical angles' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Góc so le trong và góc đồng vị', en: 'Alternate interior and corresponding angles' },
        url: 'https://www.youtube.com/watch?v=6pOcN34pQgo' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Dấu hiệu hai đường thẳng song song', en: 'Tests for parallel lines' },
        url: 'https://www.youtube.com/watch?v=J1vk4mcEDH0' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Các cặp góc khi một đường cắt hai đường thẳng', en: 'Angle pairs formed by a transversal' },
        url: 'https://www.youtube.com/watch?v=H-E5rlpCVu4' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Bố đang đóng một cái kệ sách. Hai thanh gỗ a và b trông có vẻ song song. Nhưng nếu chúng lệch nhau dù chỉ một chút thì kệ sẽ bị xiêu, mà muốn thấy chúng cắt nhau, con có thể phải kéo dài ra cả trăm mét. Bố chỉ có một cái thước đo góc và một thanh gỗ thứ ba là c, cắt ngang qua cả hai thanh.', en: 'Dad is building a bookshelf. Two wooden bars a and b look parallel. If they are even slightly off, the shelf will lean, and you might have to extend them a hundred metres to see them meet. All Dad has is a protractor and a third bar c crossing both.' },
        figure: { svg: figHook, alt: { vi: 'Hai thanh a và b gần như nằm ngang, thanh c cắt ngang cả hai. Hai góc ở cùng vị trí (phía trên bên phải của hai chỗ cắt) được đánh dấu bằng dấu hỏi.', en: 'Bars a and b are almost horizontal and bar c crosses both. The two angles in the same position (upper right of each crossing) are marked with question marks.' } },
        prompt: { vi: 'Làm sao biết a và b có song song không mà không cần kéo dài chúng?', en: 'How can you tell whether a and b are parallel without extending them?' },
        options: [
          { text: { vi: 'Nhìn thật kĩ từ xa, nếu thấy song song thì là song song.', en: 'Look carefully from far away: if they look parallel, they are parallel.' } },
          { text: { vi: 'Đo hai góc ở cùng vị trí tại hai chỗ c cắt, nếu bằng nhau thì song song.', en: 'Measure the two angles in the same position at the two crossings; if they are equal, the bars are parallel.' } },
          { text: { vi: 'Đo chiều dài hai thanh, nếu dài bằng nhau thì song song.', en: 'Measure the length of the two bars; if they are equally long, they are parallel.' } }
        ],
        answer: 1,
        reveal: { vi: 'Hai góc ở cùng vị trí như thế gọi là **góc đồng vị**. Nếu chúng bằng nhau thì a // b, và ngược lại, nếu a // b thì chúng bằng nhau. Mắt nhìn thì không đủ tin cậy, vì lệch 1° là mắt không thấy. Còn độ dài thì chẳng liên quan, vì hai thanh dài bằng nhau vẫn có thể chéo nhau. Hôm nay con sẽ **trượt** một góc xuống để tự thấy vì sao.', en: 'Two angles in the same position like that are called **corresponding angles**. If they are equal then a // b, and the other way round: if a // b then they are equal. The eye is not reliable (a 1° error is invisible), and length is irrelevant: two equally long bars can still be slanted. Today you will **slide** an angle down to see why.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đường c cắt a tại P và cắt b tại Q, tạo tám góc đánh số 1 đến 8 (1 đến 4 ở P, 5 đến 8 ở Q). **Cụm góc màu tím** là bản sao của các góc ở P. Con hãy trượt cụm này dọc theo c xuống Q. Sau đó con xoay b, xoay c, tô màu các cặp góc và xoay cả hình.', en: 'Line c cuts a at P and b at Q, making eight angles numbered 1 to 8 (1 to 4 at P, 5 to 8 at Q). The **purple cluster** is a copy of the angles at P: slide it down c to Q. Then turn b, turn c, colour pairs of angles and turn the whole figure.' },
        widget: 'm7-parallel/transversal',
        tasks: [
          { id: 'slide', auto: true, text: { vi: 'Khi b đang nghiêng, trượt cụm góc tím xuống Q. Nó có khít với các góc ở Q không? Lệch bao nhiêu độ?', en: 'With b tilted, slide the purple cluster down to Q. Does it fit the angles at Q? By how many degrees is it off?' } },
          { id: 'fit', auto: true, text: { vi: 'Xoay b về 0° rồi trượt lại. Điều gì xảy ra với cụm góc? Lúc đó hai đường a, b thế nào?', en: 'Turn b to 0° and slide again. What happens to the cluster? What are a and b doing now?' } },
          { id: 'alt', auto: true, text: { vi: 'Chọn "So le trong (Z)". Khi b nghiêng, hai góc so le trong thế nào? Rồi xoay b cho chúng bằng nhau. Lúc đó b đã song song với a chưa?', en: 'Choose "Alternate interior (Z)". While b is tilted, how do the alternate angles compare? Then turn b until they are equal: is b parallel to a?' } },
          { id: 'rotate', auto: true, text: { vi: 'Con tô màu một kiểu cặp góc, rồi bấm "Xoay hình 90°" hoặc "Lật hình". Chữ Z (hay F) còn nhận ra được không?', en: 'With a type of pair coloured, press "Turn figure 90°" or "Flip figure". Can you still see the Z (or F)?' } },
          { id: 'far', auto: true, text: { vi: 'Chọn "Thu xa". Khi b nghiêng ít, a và b cắt nhau ở đâu? Rồi đưa b về 0°. Giao điểm còn không?', en: 'Choose "Zoom out". With b tilted a little, where do a and b meet? Then bring b to 0°: is there still a meeting point?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Tám góc được gọi tên theo **vị trí**. **Trong**: giữa a và b. **So le**: hai phía khác nhau của c. **Đồng vị**: cùng vị trí ở hai chỗ cắt. **Trong cùng phía**: giữa a và b, cùng phía c.', en: 'The eight angles are named by **position**. **Interior**: between a and b. **Alternate**: on opposite sides of c. **Corresponding**: the same position at the two crossings. **Co-interior**: between a and b, on the same side of c.' } },
          { type: 'figure', svg: figEight,
            alt: { vi: 'Đường c cắt a tại P và b tại Q. Tám góc được đánh số: 1 phía trên bên phải, 2 trên trái, 3 dưới trái, 4 dưới phải tại P; 5, 6, 7, 8 cùng vị trí tại Q.', en: 'Line c cuts a at P and b at Q. The eight angles are numbered: 1 upper right, 2 upper left, 3 lower left, 4 lower right at P; 5, 6, 7, 8 in the same positions at Q.' },
            caption: { vi: 'Cách đánh số góc dùng trong cả bài.', en: 'The numbering used in this whole lesson.' } },
          { type: 'figure', svg: picZF,
            alt: { vi: 'Bên trái, chữ Z tô xanh: góc 3 và 5 so le trong, nằm giữa a và b, hai phía khác nhau của c. Bên phải, chữ F tô cam: góc 1 và 5 đồng vị, cùng ở phía trên bên phải của hai chỗ cắt.', en: 'Left, a blue Z: angles 3 and 5 are alternate interior, between a and b on opposite sides of c. Right, an orange F: angles 1 and 5 are corresponding, both upper right at the two crossings.' },
            caption: { vi: 'So le trong: chữ Z. Đồng vị: chữ F. Xoay hay lật hình vẫn vậy.', en: 'Alternate interior: a Z. Corresponding: an F. Still true when the figure is turned or flipped.' } },
          { type: 'text', text: { vi: 'Ý then chốt là một **tiên đề** (điều ta chấp nhận), gọi là tiên đề Euclid: **qua một điểm nằm ngoài đường thẳng a, chỉ có đúng một đường thẳng song song với a**.', en: 'The key idea is an **axiom** (something we accept), the parallel postulate due to Euclid: **through a point off line a there is exactly one line parallel to a**.' } },
          { type: 'chain', title: { vi: 'Vì sao a // b thì hai góc đồng vị bằng nhau?', en: 'Why are corresponding angles equal when a // b?' }, items: [
            { svg: picSlide, alt: { vi: 'Cụm bốn góc tím tại P, do a và c tạo ra; mũi tên tím chỉ hướng trượt dọc c xuống Q.', en: 'The purple cluster of four angles at P, made by a and c; a purple arrow points down along c to Q.' },
              text: { vi: 'Lấy cụm góc tại P, **trượt** nó dọc c xuống Q, không xoay. Trượt không làm đổi số đo góc nào.', en: 'Take the cluster of angles at P and **slide** it along c down to Q, without turning. Sliding changes no angle.' } },
            { svg: picCopy, alt: { vi: 'Cụm góc đã tới Q; nét ngang của nó là đường nét đứt tím qua Q, song song với a.', en: 'The cluster has reached Q; its horizontal line is the dashed purple line through Q, parallel to a.' },
              text: { vi: 'Tới Q, nét ngang của cụm là một đường đi qua Q và song song với a (chỉ dời đi, không xoay).', en: 'At Q, the cluster\'s horizontal line passes through Q and is parallel to a (it was only moved, not turned).' } },
            { svg: picOnly, alt: { vi: 'Qua Q có nhiều đường thẳng (nét xám), nhưng chỉ đường nét đứt tím song song với a; b nằm đúng trên đường đó.', en: 'Many lines pass through Q (grey), but only the dashed purple one is parallel to a; b lies exactly on it.' },
              text: { vi: 'Tiên đề Euclid: qua Q chỉ có một đường song song với a. Nếu b // a thì b **trùng** nét ngang ấy.', en: 'Parallel postulate: only one line through Q is parallel to a. If b // a, then b **coincides** with that line.' } },
            { svg: picFit, alt: { vi: 'Tám góc tô theo cặp cùng màu: 1 và 5 cam, 2 và 6 xanh dương, 3 và 7 xanh ngọc, 4 và 8 tím.', en: 'The eight angles coloured in pairs: 1 and 5 orange, 2 and 6 blue, 3 and 7 teal, 4 and 8 purple.' },
              text: { vi: 'Cụm góc khít các góc ở Q: ∠1 = ∠5, ∠2 = ∠6, ∠3 = ∠7, ∠4 = ∠8. **Đồng vị bằng nhau.**', en: 'The cluster fits the angles at Q: ∠1 = ∠5, ∠2 = ∠6, ∠3 = ∠7, ∠4 = ∠8. **Corresponding angles are equal.**' } }
          ] },
          { type: 'figure', svg: figSlide,
            alt: { vi: 'Góc 1 ở P được trượt dọc đường c xuống Q và chồng khít lên góc 5 khi a song song b.', en: 'Angle 1 at P slides along c down to Q and fits exactly on angle 5 when a is parallel to b.' },
            caption: { vi: 'Hai góc đồng vị thực ra là cùng một góc, chỉ bị trượt đi.', en: 'Corresponding angles are the same angle, just slid along.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình "trượt" là cách nhìn trực quan, chưa phải toàn bộ chứng minh. Sách giáo khoa chứng minh chặt chẽ hơn từ tiên đề Euclid. Hình trượt giúp con thấy **vì sao** nó đúng và nhớ lâu.', en: 'The "slide" picture is an intuition, not the whole proof. Textbooks prove this more formally from the parallel postulate. The slide helps you see **why** it is true and remember it.' } },
          { type: 'check', question: { id: 'c-corr', type: 'mcq',
            prompt: { vi: 'Biết a // b và ∠1 = 65°. Góc ∠5 (đồng vị với ∠1) bằng bao nhiêu?', en: 'We know a // b and ∠1 = 65°. How big is ∠5 (corresponding to ∠1)?' },
            options: [
              { text: { vi: '65°', en: '65°' }, correct: true, feedback: { vi: 'Vì a // b nên cụm góc ở P trượt xuống là khít với các góc ở Q, tức là góc đồng vị bằng nhau.', en: 'a // b, so the cluster at P slides down and fits at Q: corresponding angles are equal.' } },
              { text: { vi: '115°', en: '115°' }, feedback: { vi: '115° = 180° − 65° là góc kề bù với ∠1 (tức ∠2 ở P hoặc ∠6 ở Q), không phải góc đồng vị.', en: '115° = 180° − 65° is the supplementary neighbour of ∠1 (∠2 at P, or ∠6 at Q), not the corresponding angle.' } },
              { text: { vi: '25°', en: '25°' }, feedback: { vi: 'Con lấy 90° trừ 65°. Hình này không có góc vuông nào, nên không có lí do gì để lấy 90° trừ đi.', en: 'That is 90° − 65°. There is no right angle in this figure, so 90° has no role here.' } }
            ],
            explain: { vi: 'Song song → trượt khít → đồng vị bằng nhau.', en: 'Parallel → the slide fits → corresponding angles are equal.' } } },
          { type: 'chain', title: { vi: 'Từ đồng vị suy ra so le trong (dùng bài trước)', en: 'From corresponding to alternate interior (using the last lesson)' }, items: [
            { svg: picAltGoal, alt: { vi: 'Chữ Z tô xanh: hai góc so le trong 3 và 5, kèm câu hỏi ∠3 = ∠5? khi a // b.', en: 'A blue Z: the alternate interior angles 3 and 5, with the question ∠3 = ∠5? when a // b.' },
              text: { vi: 'Giả sử a // b. Ta muốn chứng tỏ cặp so le trong ∠3 và ∠5 bằng nhau.', en: 'Suppose a // b. We want to show that the alternate interior angles ∠3 and ∠5 are equal.' } },
            { svg: picAltVert, alt: { vi: 'Tại P, góc 1 và góc 3 đối đỉnh, tô cùng màu xanh: ∠3 = ∠1.', en: 'At P, angles 1 and 3 are vertical angles, both blue: ∠3 = ∠1.' },
              text: { vi: '∠3 và ∠1 là hai góc **đối đỉnh** ở P (bài trước), nên ∠3 = ∠1.', en: '∠3 and ∠1 are **vertical angles** at P (previous lesson), so ∠3 = ∠1.' } },
            { svg: picAltCorr, alt: { vi: 'Góc 1 ở P và góc 5 ở Q là hai góc đồng vị, tô cùng màu cam: ∠1 = ∠5.', en: 'Angle 1 at P and angle 5 at Q are corresponding angles, both orange: ∠1 = ∠5.' },
              text: { vi: '∠1 và ∠5 là hai góc đồng vị, mà a // b, nên ∠1 = ∠5.', en: '∠1 and ∠5 are corresponding angles, and a // b, so ∠1 = ∠5.' } },
            { svg: picAltDone, alt: { vi: 'Chữ Z tô xanh lá: ∠3 = ∠1 = ∠5.', en: 'A green Z: ∠3 = ∠1 = ∠5.' },
              text: { vi: 'Vậy ∠3 = ∠1 = ∠5, tức là hai góc so le trong bằng nhau. Cặp ∠4 và ∠6 cũng làm y như vậy.', en: 'So ∠3 = ∠1 = ∠5: the alternate interior angles are equal. The pair ∠4, ∠6 works the same way.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai góc so le trong lúc nào cũng bằng nhau."** Không. Chúng chỉ bằng nhau **khi a // b**. Khi b nghiêng 15°, chúng lệch nhau đúng 15°, như con đã thấy trên thanh trượt.', en: '**"Alternate interior angles are always equal."** No. They are equal only **when a // b**. When b is tilted by 15°, they differ by exactly 15°, as you saw with the slider.' } },
          { type: 'chain', title: { vi: 'Chiều ngược lại, góc bằng nhau thì a // b (dấu hiệu)', en: 'The other direction: equal angles mean a // b (the test)' }, items: [
            { svg: picB2, alt: { vi: 'Qua Q vẽ đường b\' nét đứt tím, song song với a.', en: 'Through Q, the dashed purple line b\' is drawn parallel to a.' },
              text: { vi: 'Qua Q, vẽ đường b\' song song với a. Tiên đề Euclid: có đúng một đường như thế.', en: 'Through Q draw the line b\' parallel to a. By the parallel postulate there is exactly one.' } },
            { svg: picB2Corr, alt: { vi: 'Góc 1 ở P và góc giữa b\' với c ở Q tô cùng màu cam, bằng nhau.', en: 'Angle 1 at P and the angle between b\' and c at Q, both orange and equal.' },
              text: { vi: 'Vì b\' // a, góc đồng vị của ∠1 tại Q (giữa b\' và c) bằng ∠1.', en: 'Since b\' // a, the corresponding angle of ∠1 at Q (between b\' and c) equals ∠1.' } },
            { svg: picSame, alt: { vi: 'Đo được ∠5 = ∠1: đường b đi qua Q, nằm đúng trên đường b\' nét đứt.', en: 'We measure ∠5 = ∠1: line b through Q lies exactly on the dashed line b\'.' },
              text: { vi: 'Giả sử đo được ∠5 = ∠1. Vậy b và b\' cùng qua Q, cùng phía, tạo với tia Qc hai góc bằng nhau.', en: 'Suppose we measure ∠5 = ∠1. Then b and b\' both pass through Q and make equal angles with ray Qc, on the same side.' } },
            { svg: picOneB, alt: { vi: 'Các đường xám qua Q đều tạo góc khác; chỉ b tạo đúng góc ấy, và b song song với a.', en: 'The grey lines through Q all make other angles; only b makes that angle, and b is parallel to a.' },
              text: { vi: 'Qua Q chỉ có một đường tạo với tia Qc góc như vậy, nên b trùng b\', tức **b // a**.', en: 'Only one line through Q makes that angle with ray Qc, so b is b\', that is, **b // a**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Nhìn hình thấy không cắt nhau là song song."** Không. Lệch 1° hay 2° thì mắt không thấy, nhưng bấm "Thu xa" sẽ thấy chúng cắt nhau ở rất xa. Ta chỉ biết song song nhờ lập luận hoặc dấu hiệu góc.', en: '**"If they do not seem to meet in the picture, they are parallel."** No. A 1° or 2° tilt is invisible to the eye, but press "Zoom out" and you see them meet far away. We only know lines are parallel from an argument or an angle test.' } },
          { type: 'figure', svg: picLooks,
            alt: { vi: 'Trên: hai đường a, b lệch nhau 2°, nhìn gần như song song. Dưới: thu xa, hai đường ấy cắt nhau.', en: 'Top: lines a and b, 2° apart, look parallel close up. Bottom: zoomed out, the same lines meet.' },
            caption: { vi: 'Hai đường lệch nhau 2°, vẽ đúng góc.', en: 'Two lines 2° apart, drawn at the true angle.' } },
          { type: 'check', question: { id: 'c-sign', type: 'mcq',
            prompt: { vi: 'Thợ đo được hai góc so le trong ∠3 = 70° và ∠5 = 70° (dụng cụ chính xác). Kết luận nào đúng?', en: 'A builder measures the alternate interior angles ∠3 = 70° and ∠5 = 70° (with an accurate tool). Which conclusion is correct?' },
            options: [
              { text: { vi: 'a // b, theo dấu hiệu nhận biết hai đường thẳng song song.', en: 'a // b, by the test for parallel lines.' }, correct: true, feedback: { vi: 'Một cặp so le trong bằng nhau đủ để kết luận a // b, không cần kéo dài.', en: 'One equal pair of alternate interior angles is enough to conclude a // b, with no extending needed.' } },
              { text: { vi: 'Chưa kết luận được, phải kéo dài a và b thật xa xem có cắt nhau không.', en: 'No conclusion yet: we must extend a and b far away to see whether they meet.' }, feedback: { vi: 'Không cần. Chính dấu hiệu góc cho ta biết trước kết quả của việc kéo dài vô tận.', en: 'Not needed. The angle test tells us in advance what endless extending would show.' } },
              { text: { vi: 'Chỉ biết hai góc bằng nhau, không suy ra gì về a và b.', en: 'We only know two angles are equal; nothing follows about a and b.' }, feedback: { vi: 'Đây chính là điều dấu hiệu cho phép: góc so le trong bằng nhau thì hai đường song song.', en: 'That is exactly what the test allows: equal alternate interior angles mean parallel lines.' } }
            ],
            explain: { vi: 'Dấu hiệu đi từ góc bằng nhau ra song song. Tính chất đi từ song song ra góc bằng nhau. Hai chiều này khác nhau.', en: 'The test: equal angles ⇒ parallel. The property: parallel ⇒ equal angles. Two different directions.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: giữa là đường c cắt a và b tạo tám góc đánh số 1 đến 8. Bốn nhánh: so le trong (chữ Z, góc 3 và 5); đồng vị (chữ F, góc 1 và 5); tính chất a // b ⇒ ∠1 = ∠5; dấu hiệu ∠3 = ∠5 ⇒ a // b. Tính chất và dấu hiệu là hai chiều ngược nhau.', en: 'Map: in the middle, line c cuts a and b and makes eight angles numbered 1 to 8. Four branches: alternate interior (Z, angles 3 and 5); corresponding (F, angles 1 and 5); the property a // b ⇒ ∠1 = ∠5; the test ∠3 = ∠5 ⇒ a // b. The property and the test go in opposite directions.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picZF, alt: { vi: 'Bên trái chữ Z: góc 3 và 5 so le trong. Bên phải chữ F: góc 1 và 5 đồng vị.', en: 'Left, a Z: angles 3 and 5 are alternate interior. Right, an F: angles 1 and 5 are corresponding.' },
            text: { vi: 'So le trong: hình chữ Z. Đồng vị: hình chữ F.', en: 'Alternate interior: a Z shape. Corresponding: an F shape.' } },
          { svg: picFit, alt: { vi: 'Khi a // b, tám góc bằng nhau theo từng cặp đồng vị.', en: 'When a // b, the eight angles are equal in corresponding pairs.' },
            text: { vi: 'Tính chất: a // b ⇒ so le trong, đồng vị bằng nhau.', en: 'Property: a // b ⇒ alternate and corresponding angles are equal.' } },
          { svg: picCoInt, alt: { vi: 'Góc 4 và góc 5 trong cùng phía, tổng 180° khi a // b.', en: 'Angles 4 and 5 are co-interior; they add to 180° when a // b.' },
            text: { vi: 'Khi a // b, hai góc trong cùng phía bù nhau: tổng 180°.', en: 'When a // b, co-interior angles add to 180°.' } },
          { svg: picOneB, alt: { vi: 'Chỉ một đường qua Q tạo đúng góc ấy: b // a.', en: 'Only one line through Q makes that angle: b // a.' },
            text: { vi: 'Dấu hiệu: so le trong (hoặc đồng vị) bằng nhau ⇒ a // b.', en: 'Test: equal alternate (or corresponding) angles ⇒ a // b.' } },
          { svg: picSlide, alt: { vi: 'Cụm góc tại P trượt dọc c xuống Q.', en: 'The cluster of angles at P slides along c to Q.' },
            text: { vi: 'Vì sao: trượt cụm góc dọc c, cộng thêm góc đối đỉnh.', en: 'Why: slide the angle cluster along c, plus vertical angles.' } },
          { svg: picLooks, alt: { vi: 'Hai đường lệch 2° trông như song song nhưng thu xa thì cắt nhau.', en: 'Two lines 2° apart look parallel but meet when zoomed out.' },
            text: { vi: 'Hình vẽ không chứng minh được song song: lệch 2° mắt không thấy.', en: 'A drawing cannot prove lines are parallel: a 2° tilt is invisible.' } }
        ],
        links: [
          { lesson: 'm7-angles', note: { vi: 'Dùng góc đối đỉnh (∠3 = ∠1) và kề bù (∠6 = 180° − ∠5) để đi từ đồng vị sang các góc còn lại.', en: 'Vertical angles (∠3 = ∠1) and linear pairs (∠6 = 180° − ∠5) take us from corresponding angles to all the others.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-recog-z', type: 'mcq', kind: 'explain',
            figure: { svg: figRecogZ, alt: { vi: 'Hình bị xoay 90° và có thêm một đường nét đứt nhiễu. Hai góc x và y được tô xanh nằm giữa hai đường song song, ở hai phía khác nhau của đường cắt.', en: 'A figure turned 90° with a distracting dashed line. Angles x and y, shaded blue, lie between the two parallel lines on opposite sides of the cutting line.' } },
            prompt: { vi: 'Hai góc x và y trong hình (đã bị xoay, có thêm đường nét đứt không liên quan) là cặp góc nào?', en: 'Which kind of pair are angles x and y in this figure (turned, with an unrelated dashed line)?' },
            options: [
              { text: { vi: 'So le trong', en: 'Alternate interior' }, correct: true, feedback: { vi: 'Cả hai nằm giữa hai đường và ở hai phía khác nhau của đường cắt, đó là chữ Z bị xoay. Đường nét đứt không tham gia nên con bỏ qua.', en: 'Both lie between the two lines and on opposite sides of the cutting line: a Z (turned). The dashed line takes no part, so ignore it.' } },
              { text: { vi: 'Đồng vị', en: 'Corresponding' }, feedback: { vi: 'Góc đồng vị phải cùng phía của đường cắt và cùng vị trí (một góc nằm trong, một góc nằm ngoài). Ở đây cả hai đều nằm giữa hai đường.', en: 'Corresponding angles are on the same side of the cutting line, one inside and one outside. Here both are between the two lines.' } },
              { text: { vi: 'Trong cùng phía', en: 'Co-interior' }, feedback: { vi: 'Trong cùng phía thì hai góc ở **cùng** một phía của đường cắt. Hai góc này ở hai phía khác nhau.', en: 'Co-interior angles are on the SAME side of the cutting line. These two are on opposite sides.' } }
            ],
            explain: { vi: 'Con hỏi lần lượt hai điều. Hai góc có nằm giữa hai đường không (trong)? Có ở hai phía khác nhau của đường cắt không (so le)? Xoay hình thì câu trả lời vẫn vậy.', en: 'Ask in turn: between the two lines (interior)? On opposite sides of the cutting line (alternate)? Turning the figure does not change the answer.' } },

          { id: 'p-recog-f', type: 'mcq', kind: 'explain',
            figure: { svg: figRecogF, alt: { vi: 'Hình bị lật và có thêm đường nét đứt. Hai góc x và y tô cam: sau khi lật, cả hai cùng ở phía trên bên phải của hai chỗ cắt.', en: 'A flipped figure with a dashed distraction. Angles x and y, shaded orange, are both upper right after the flip, the same position at the two crossings.' } },
            prompt: { vi: 'Hai góc x và y tô cam là cặp góc nào?', en: 'Which kind of pair are the orange angles x and y?' },
            options: [
              { text: { vi: 'Đồng vị', en: 'Corresponding' }, correct: true, feedback: { vi: 'Hai góc cùng vị trí ở hai chỗ cắt và cùng phía của đường cắt, đó là chữ F bị lật. Một góc nằm giữa hai đường, một góc nằm phía ngoài.', en: 'The same position at the two crossings, on the same side of the cutting line: an F (flipped). One is between the lines, the other outside.' } },
              { text: { vi: 'So le trong', en: 'Alternate interior' }, feedback: { vi: 'So le trong thì cả hai nằm giữa hai đường và ở hai phía khác nhau. Ở đây một góc nằm ngoài.', en: 'Alternate interior angles are both between the lines, on opposite sides. Here one angle is outside.' } },
              { text: { vi: 'Hai góc kề bù', en: 'A linear pair' }, feedback: { vi: 'Kề bù cần chung đỉnh. Hai góc này ở hai đỉnh khác nhau (P và Q).', en: 'A linear pair needs a shared vertex. These angles have different vertices (P and Q).' } }
            ],
            explain: { vi: 'Đồng vị nghĩa là "cùng một chỗ" ở hai ngã cắt. Lật hay xoay hình thì chữ F vẫn là chữ F.', en: 'Corresponding = "the same spot" at the two crossings. Flip or turn the figure and the F is still an F.' } },

          { id: 'p-reverse', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Đề cho hai đường a, b bị c cắt và ∠3 = 70°, ngoài ra không nói gì thêm. Nam thấy a, b trông song song nên viết: "Vì hai góc so le trong bằng nhau nên ∠5 = ∠3 = 70°." Nam sai ở đâu?', en: 'The problem gives lines a and b cut by c and ∠3 = 70°, nothing more. Nam writes: "Alternate interior angles are equal, so ∠5 = ∠3 = 70°." (Nam thinks a and b look parallel.) What is wrong?' },
            options: [
              { text: { vi: 'Đề chưa cho a // b, và "trông song song" không phải bằng chứng.', en: 'The problem does not say a // b, and "looks parallel" is no evidence.' }, correct: true, feedback: { vi: 'Đúng. Nam dùng tính chất (song song ⇒ góc bằng nhau) khi chưa có điều kiện của nó. Trên thanh trượt, b lệch 1° là mắt không thấy mà góc đã khác.', en: 'Right. Nam used the property (parallel ⇒ equal angles) without its condition. With the slider, a 1° tilt is invisible yet the angles already differ.' } },
              { text: { vi: 'Chỉ góc đồng vị mới bằng nhau, còn so le trong thì không bằng.', en: 'Only corresponding angles can be equal; alternate interior angles cannot.' }, feedback: { vi: 'Khi a // b, cả so le trong lẫn đồng vị đều bằng nhau. Lỗi không nằm ở tên góc mà ở điều kiện song song.', en: 'When a // b, both alternate and corresponding angles are equal. The mistake is not the name of the angles but the missing parallel condition.' } },
              { text: { vi: 'Nam không sai, vì hai góc so le trong lúc nào cũng bằng nhau.', en: 'Nam is not wrong: alternate interior angles are always equal.' }, feedback: { vi: 'Con thử nghiêng b đi 15°, hai góc so le trong sẽ lệch nhau 15°. Vậy chúng không "luôn" bằng nhau.', en: 'Counter-example: tilt b by 15° and the alternate interior angles differ by 15°. They are not "always" equal.' } },
              { text: { vi: 'Nam sai vì phải lấy ∠5 = 180° − 70° = 110°, không phải 70°.', en: 'Nam is wrong: it should be ∠5 = 180° − 70° = 110°, not 70°.' }, feedback: { vi: '∠5 = 110° có thể xảy ra, nhưng không suy ra được từ đề. ∠3 và ∠5 không kề nhau (khác đỉnh) nên không có lí do để lấy 180° trừ đi, mà đề cũng chưa cho a // b.', en: '∠5 = 110° is possible, but it does not follow from the given facts: ∠3 and ∠5 are not neighbours (different vertices), so there is no basis for subtracting from 180°, and a // b is not given either.' } }
            ],
            explain: { vi: 'Con luôn tự hỏi: "Đề có cho a // b không?" Nếu có thì dùng tính chất. Nếu muốn chứng minh a // b thì dùng dấu hiệu.', en: 'Always ask: "Is a // b given?" If yes, use the property; if you want to prove a // b, use the test.' } },

          { id: 'p-whatif5', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Ban đầu a // b, nên ∠3 = ∠5 = 70°. Con xoay b thêm 5° quanh Q (a và c giữ nguyên). Điều nào đúng?', en: 'At first a // b, so ∠3 = ∠5 = 70°. You turn b by 5° about Q (a and c stay put). Which statement is right?' },
            options: [
              { text: { vi: 'Mọi cặp so le trong và đồng vị lệch đúng 5°; chỉ cặp đối đỉnh tại Q còn bằng nhau.', en: 'All alternate and corresponding pairs now differ by exactly 5°; only vertical pairs at the same crossing (like ∠5 and ∠7) are still equal.' }, correct: true, feedback: { vi: 'Đúng. Các góc ở P không đổi, còn mọi góc ở Q đổi đúng 5°. Cặp ở hai chỗ cắt khác nhau thì lệch 5°. Hai góc đối đỉnh ở cùng Q thì vẫn bằng nhau.', en: 'Right. Angles at P do not change, while every angle at Q changes by exactly 5°, so pairs across the two crossings differ by 5°. Vertical angles at the same crossing Q stay equal.' } },
              { text: { vi: 'Góc so le trong vẫn bằng nhau, chỉ các cặp góc đồng vị bị lệch 5°.', en: 'Alternate angles stay equal; only corresponding angles change.' }, feedback: { vi: 'Hai loại cặp này cùng phụ thuộc vào một điều kiện, đó là b có song song với a hay không. Nên chúng hoặc cùng bị lệch, hoặc cùng bằng nhau.', en: 'Both kinds of pairs depend on the same condition (whether b is parallel to a). They are either both equal or both off.' } },
              { text: { vi: 'Cả so le trong và đồng vị vẫn bằng nhau, vì tổng các góc quanh Q vẫn là 360°.', en: 'Alternate and corresponding pairs stay equal because the angles around Q still total 360°.' }, feedback: { vi: 'Tổng 360° quanh một điểm luôn đúng, nhưng nó không nói gì về việc các góc ở P và Q có bằng nhau không.', en: 'The 360° total around a point is always true, but it says nothing about whether the angles at P and Q match.' } },
              { text: { vi: 'Mọi cặp góc ở Q đều lệch nhau 5°, kể cả hai góc đối đỉnh, vì b đã xoay.', en: 'Every pair of angles at Q is now 5° apart, even the vertical angles.' }, feedback: { vi: 'Hai góc đối đỉnh luôn bằng nhau dù hai đường xoay thế nào (bài trước). Chỉ cặp góc ở hai chỗ cắt khác nhau mới lệch.', en: 'Vertical angles are always equal however the lines turn (previous lesson). Only pairs across different crossings differ.' } }
            ],
            explain: { vi: 'Nếu xoay b thêm một góc t thì mọi cặp so le trong và đồng vị đều lệch đúng t, và a, b không còn song song.', en: 'Turn b by an angle t and every alternate/corresponding pair differs by exactly t, and a and b are no longer parallel.' } },

          { id: 'p-connect', type: 'numeric', kind: 'connect',
            figure: { svg: figConnect, alt: { vi: 'Hai đường a // b bị c cắt. ∠1 = 65° tại P; cần tìm ∠6 tại Q (phía trên bên trái).', en: 'Parallel lines a // b cut by c. ∠1 = 65° at P; find ∠6 at Q (upper left).' } },
            prompt: { vi: 'Cho a // b và ∠1 = 65°. Tính ∠6 (đơn vị độ). Gợi ý: con dùng góc đồng vị, rồi dùng góc kề bù ở bài trước.', en: 'Given a // b and ∠1 = 65°, find ∠6 (in degrees). Hint: use corresponding angles, then supplementary angles from the previous lesson.' },
            answer: 115, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 65, feedback: { vi: 'Con đang coi ∠6 bằng ∠1. Nhưng ∠6 không đồng vị với ∠1. ∠6 kề bù với ∠5, còn ∠5 mới đồng vị với ∠1.', en: 'You treated ∠6 as equal to ∠1. But ∠6 is not corresponding to ∠1; it is the supplementary neighbour of ∠5 (which corresponds to ∠1).' } },
              { value: 25, feedback: { vi: 'Con lấy 90° trừ 65°. Hai góc kề bù cộng thành 180°, không phải 90°.', en: 'You did 90° − 65°. A linear pair adds up to 180°, not 90°.' } }
            ],
            wrongFeedback: { vi: 'Trước hết, ∠5 đồng vị với ∠1 và a // b nên ∠5 = 65°. Sau đó, ∠5 và ∠6 kề bù nên ∠6 = 180° − 65°.', en: 'Step 1: ∠5 corresponds to ∠1 and a // b, so ∠5 = 65°. Step 2: ∠5 and ∠6 are a linear pair, so ∠6 = 180° − 65°.' },
            explain: { vi: '∠5 = ∠1 = 65° (đồng vị), ∠6 = 180° − 65° = 115° (kề bù). Hai bài học nối với nhau.', en: '∠5 = ∠1 = 65° (corresponding), ∠6 = 180° − 65° = 115° (linear pair). The two lessons link up.' } },

          { id: 'p-compute', type: 'numeric', kind: 'compute',
            figure: { svg: figCompute, alt: { vi: 'Hai thanh a, b bị c cắt. Đo được hai góc so le trong ∠3 = 72° và ∠5 = 75°.', en: 'Bars a and b cut by c. The alternate interior angles measure ∠3 = 72° and ∠5 = 75°.' } },
            prompt: { vi: 'Đo được ∠3 = 72° và ∠5 = 75° (so le trong). Hai thanh a và b lệch nhau bao nhiêu độ?', en: 'You measure ∠3 = 72° and ∠5 = 75° (alternate interior). By how many degrees are bars a and b off from being parallel?' },
            answer: 3, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 147, feedback: { vi: 'Con cộng hai góc. Nhưng độ lệch là hiệu của hai góc so le trong, không phải tổng.', en: 'You added the angles. But the deviation is the difference of the alternate angles, not the sum.' } },
              { value: 0, feedback: { vi: 'Hai góc không bằng nhau nên a, b không song song, vì vậy độ lệch khác 0.', en: 'The angles are not equal, so a and b are not parallel; the deviation is not 0.' } }
            ],
            wrongFeedback: { vi: 'Nếu a // b thì hai góc so le trong bằng nhau. Chúng lệch nhau bao nhiêu thì hai đường lệch nhau bấy nhiêu.', en: 'If a // b the alternate angles are equal. Whatever they differ by is how far the lines are from parallel.' },
            explain: { vi: '75° − 72° = 3°. Hai thanh không song song, nên kéo dài đủ xa thì chúng sẽ cắt nhau.', en: '75° − 72° = 3°. The bars are not parallel; extended far enough they will meet.' } },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: { vi: 'Cho a // b bị c cắt, c không vuông góc với a (đánh số như trong bài). Chọn **tất cả** khẳng định đúng.', en: 'Given a // b cut by c, with c not perpendicular to a (numbered as in the lesson). Choose **all** the true statements.' },
            options: [
              { text: { vi: '∠3 = ∠5 (so le trong)', en: '∠3 = ∠5 (alternate interior)' }, correct: true, feedback: { vi: 'Đúng, vì a // b nên so le trong bằng nhau.', en: 'True: a // b, so alternate interior angles are equal.' } },
              { text: { vi: '∠2 = ∠6 (đồng vị)', en: '∠2 = ∠6 (corresponding)' }, correct: true, feedback: { vi: 'Đúng, vì ∠2 và ∠6 cùng vị trí (trên trái) nên bằng nhau.', en: 'True: ∠2 and ∠6 are in the same position (upper left), so they are equal.' } },
              { text: { vi: '∠3 + ∠6 = 180° (trong cùng phía)', en: '∠3 + ∠6 = 180° (co-interior)' }, correct: true, feedback: { vi: 'Đúng, vì ∠3 = ∠5 và ∠5 + ∠6 = 180° (kề bù) nên ∠3 + ∠6 = 180°.', en: 'True: ∠3 = ∠5 and ∠5 + ∠6 = 180° (linear pair), so ∠3 + ∠6 = 180°.' } },
              { text: { vi: '∠3 = ∠6 (trong cùng phía)', en: '∠3 = ∠6 (co-interior)' }, feedback: { vi: 'Hai góc trong cùng phía cộng thành 180°, chỉ bằng nhau khi cùng là 90°.', en: 'Co-interior angles add to 180°; they are equal only when both are 90°.' } },
              { text: { vi: '∠4 = ∠5', en: '∠4 = ∠5' }, feedback: { vi: '∠4 và ∠5 là hai góc trong cùng phía, cộng thành 180°. Chúng bằng nhau chỉ khi đường c vuông góc.', en: '∠4 and ∠5 are co-interior angles that add to 180°. They are equal only if c is perpendicular.' } }
            ],
            explain: { vi: 'Khi a // b, các cặp so le trong bằng nhau, các cặp đồng vị bằng nhau, và các cặp trong cùng phía bù nhau (tổng 180°).', en: 'When a // b: alternate pairs are equal, corresponding pairs are equal, co-interior pairs add to 180°.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Hai đường song song có ở khắp nơi, như thanh ray, bậc thang, kệ sách, vạch kẻ đường. Con hãy dùng đúng chiều của mệnh đề. Khi đã biết song song thì dùng **tính chất**. Khi muốn kiểm tra xem có song song không thì dùng **dấu hiệu**.', en: 'Parallel lines are everywhere: rails, stair steps, shelves, road markings. Use the right direction: the **property** when parallel is known, the **test** when you want to check.' },
        figure: { svg: figRail, alt: { vi: 'Hai thanh ray a, b gần nằm ngang, thanh tà vẹt c gần thẳng đứng cắt cả hai. Hai góc đồng vị đo được 88° tại P và 90° tại Q.', en: 'Two rails a, b nearly horizontal, and a sleeper c nearly vertical cutting both. The corresponding angles measure 88° at P and 90° at Q.' } },
        questions: [
          { id: 'a-rail', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Thợ đặt hai thanh ray a, b và dùng dụng cụ chính xác đo hai góc đồng vị với thanh tà vẹt c và được 88° và 90°. Kết luận đúng là gì?', en: 'A worker lays two rails a and b and uses an accurate tool to measure the corresponding angles with the sleeper c: 88° and 90°. What is the right conclusion?' },
            options: [
              { text: { vi: 'Hai ray không song song (lệch 2°), kéo dài đủ xa sẽ cắt nhau, cần chỉnh lại.', en: 'The rails are not parallel (2° off); left like this and extended far enough they would meet, so they need adjusting.' }, correct: true, feedback: { vi: 'Đồng vị không bằng nhau nên a, b không song song. Lệch 2° thì mắt khó thấy nhưng tàu thì "thấy".', en: 'Corresponding angles are not equal, so a and b are not parallel. 2° is hard for the eye, but a train will notice.' } },
              { text: { vi: 'Hai ray song song, vì 88° và 90° chỉ khác nhau một chút, đo thế là chính xác rồi.', en: 'The rails are parallel, because 88° and 90° differ only slightly, which is accurate enough.' }, feedback: { vi: '"Gần bằng" không phải "bằng". Dấu hiệu song song đòi hỏi hai góc bằng nhau. Chỉ cần lệch 1° là hai đường sẽ cắt nhau ở đâu đó.', en: '"Nearly equal" is not "equal". The test needs the angles equal; even 1° off and the lines meet somewhere.' } },
              { text: { vi: 'Chưa kết luận được, phải đo thêm độ dài hai ray và khoảng cách giữa chúng.', en: 'Nothing can be said yet; we must also measure the rail lengths and the gap between them.' }, feedback: { vi: 'Độ dài không liên quan đến việc song song. Chỉ cần cặp góc đồng vị (hoặc so le trong).', en: 'Length is irrelevant to being parallel. One pair of corresponding (or alternate) angles is enough.' } }
            ],
            explain: { vi: 'Đo hai góc đồng vị rồi so: bằng nhau thì song song, lệch bao nhiêu thì hai đường lệch bấy nhiêu.', en: 'Measure two corresponding angles and compare: equal means parallel; the difference is how far off the lines are.' } },

          { id: 'a-shelf', type: 'mcq', kind: 'real-world',
            figure: { svg: figShelf, alt: { vi: 'Kệ sách có hai thanh ngang a // b và thanh chéo c. Góc ∠3 = 50° tại P; cần tìm ∠5 tại Q.', en: 'A bookshelf with two parallel shelves a // b and a diagonal bar c. ∠3 = 50° at P; find ∠5 at Q.' } },
            prompt: { vi: 'Kệ sách có hai thanh ngang a // b và một thanh chéo c. Góc ∠3 = 50°. Góc ∠5 (so le trong với ∠3) là bao nhiêu và vì sao?', en: 'A bookshelf has two parallel shelves a // b and a diagonal bar c. ∠3 = 50°. How big is ∠5 (alternate interior to ∠3) and why?' },
            options: [
              { text: { vi: '50°, vì a // b nên hai góc so le trong bằng nhau.', en: '50°, because a // b so alternate interior angles are equal.' }, correct: true, feedback: { vi: 'Đã biết a // b nên dùng tính chất: so le trong bằng nhau.', en: 'a // b is given, so use the property: alternate interior angles are equal.' } },
              { text: { vi: '130°, vì a // b nên ∠3 và ∠5 phải bù nhau, cộng thành 180°.', en: '130°, because a // b makes ∠3 and ∠5 supplementary, adding to 180°.' }, feedback: { vi: 'Hai góc bù nhau là trong cùng phía (∠3 với ∠6). ∠3 và ∠5 là so le trong nên bằng nhau.', en: 'The supplementary pair is the co-interior one (∠3 with ∠6). ∠3 and ∠5 are alternate interior, so equal.' } },
              { text: { vi: 'Không tính được, vì chưa biết độ dài thanh chéo c và khoảng cách a, b.', en: 'It cannot be found without the length of the diagonal bar c and the gap between a and b.' }, feedback: { vi: 'Số đo góc không phụ thuộc độ dài cạnh. Chỉ cần a // b và ∠3.', en: 'An angle does not depend on the length of its sides. a // b and ∠3 are enough.' } }
            ],
            explain: { vi: 'Khi đã biết song song, ta dùng tính chất so le trong bằng nhau, rồi dùng kề bù và đối đỉnh để tìm các góc còn lại.', en: 'Knowing parallel, use the property: alternate interior angles are equal, then use supplementary and vertical angles for the rest.' } },

          { id: 'a-eye', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hai vạch kẻ trên đường "trông" song song. Cách kiểm tra ngắn nhất bằng thước đo góc mà không kéo dài vạch là gì?', en: 'Two painted road lines "look" parallel. What is the shortest way to check with a protractor without extending them?' },
            options: [
              { text: { vi: 'Vẽ một đường cắt ngang cả hai, đo một cặp so le trong (hoặc đồng vị) rồi so.', en: 'Draw a line cutting both, measure one alternate interior (or corresponding) pair, then compare.' }, correct: true, feedback: { vi: 'Hai góc bằng nhau (trong sai số của thước đo) thì song song; lệch rõ rệt thì không. Chỉ một cặp là đủ, không cần kéo dài.', en: 'Equal within the protractor\'s error means parallel; a clear difference means not. One pair is enough; no extending needed.' } },
              { text: { vi: 'Đứng thật xa nhìn dọc theo hai vạch xem chúng có hội tụ về một điểm không.', en: 'Stand far away and look along the lines to see whether they seem to meet at a point.' }, feedback: { vi: 'Mắt không phân biệt được độ lệch 1° hay 2°, nên cách này không đủ tin cậy.', en: 'The eye cannot tell 1° or 2° off, so this is not reliable.' } },
              { text: { vi: 'Đo khoảng cách giữa hai vạch ở một chỗ, nếu đủ rộng như một làn xe thì song song.', en: 'Measure the distance between the lines at one place; if it is as wide as a traffic lane they are parallel.' }, feedback: { vi: 'Đo ở **một** chỗ không cho biết gì. Phải đo ở nhiều chỗ, và vẫn khó. Dấu hiệu góc nhanh hơn nhiều.', en: 'Measuring at ONE place says nothing. You would need many places, and it is still hard. The angle test is much quicker.' } }
            ],
            explain: { vi: 'Dấu hiệu góc biến câu hỏi "kéo dài mãi" thành phép đo hai góc ngay chỗ ta đứng. Nhưng con nhớ là thước đo luôn có sai số nhỏ.', en: 'The angle test turns the "extend forever" question into measuring two angles right where you stand; remember a protractor always has a small error.' } },

          { id: 'm7-par-apply-gate-cointerior', type: 'mcq', kind: 'real-world',
            figure: { svg: picGateCoInt, alt: { vi: 'Hai thanh ngang song song a và b cắt bởi thanh chéo c tạo góc trong 56° ở thanh dưới và góc trong cùng phía đánh dấu hỏi ở thanh trên.', en: 'Parallel bars a and b cut by diagonal bar c forming an interior 56° angle at the bottom bar and a question-marked co-interior angle at the top bar.' } },
            prompt: { vi: 'Cổng sắt có hai thanh ngang a // b và thanh chéo c. Góc trong giữa c và thanh dưới là 56° (minh hoạ). Góc trong cùng phía ở thanh trên bằng bao nhiêu?', en: 'An iron gate has parallel bars a // b and a diagonal bar c. The interior angle between c and the lower bar is 56° (illustrative). What is the co-interior angle at the upper bar?' },
            options: [
              { text: { vi: '124°', en: '124°' }, correct: true, feedback: { vi: 'Đúng. Vì a // b nên hai góc trong cùng phía bù nhau: 180° − 56° = 124°.', en: 'Right. Since a // b, co-interior angles are supplementary: 180° − 56° = 124°.' } },
              { text: { vi: '56°', en: '56°' }, feedback: { vi: '56° là góc so le trong (nằm khác phía thanh c). Hai góc nằm cùng một phía giữa a và b là góc trong cùng phía, có tổng 180°.', en: '56° is the alternate interior angle (across bar c). Two angles on the same side between a and b are co-interior and sum to 180°.' } },
              { text: { vi: '34°', en: '34°' }, feedback: { vi: 'Con lấy 90° − 56° = 34°. Hai góc trong cùng phía bù nhau (tổng 180°), nên phải tính 180° − 56° = 124°.', en: 'You computed 90° − 56° = 34°. Co-interior angles sum to 180°, so compute 180° − 56° = 124°.' } }
            ],
            explain: { vi: 'Vì a // b, hai góc trong cùng phía có tổng 180°, nên góc ở thanh trên bằng 180° − 56° = 124°.', en: 'Since a // b, co-interior angles sum to 180°, so the upper angle equals 180° − 56° = 124°.' } }
        ],
        mission: { vi: 'Con lấy một trang vở kẻ ngang (các dòng kẻ song song). Con vẽ một đường thẳng cắt qua hai dòng, rồi dùng thước đo góc đo hai góc so le trong và hai góc đồng vị. Sau đó con vẽ hai đường nghiêng nhau chừng 3° (gần như song song) và cũng đo như vậy. Con rút ra điều gì về tính chất và dấu hiệu?', en: 'Take a page of lined paper (the lines are parallel). Draw a line cutting two lines and measure two alternate interior angles and two corresponding angles with a protractor. Then draw two lines about 3° apart (almost parallel) and measure the same way. What do you learn about the property and the test?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'name-alt', front: { vi: 'Hai góc so le trong nằm ở đâu? Nhận ra chúng bằng hình gì?', en: 'Where are alternate interior angles? What shape helps you spot them?' }, back: { vi: 'Nằm giữa hai đường, ở hai phía khác nhau của cát tuyến. Chúng tạo thành chữ Z (hoặc Z ngược), xoay hay lật vẫn vậy.', en: 'Between the two lines, on opposite sides of the transversal. They form a Z (or mirrored Z); turned or flipped it is the same.' } },
          { id: 'name-corr', front: { vi: 'Hai góc đồng vị là gì? Nhận ra chúng bằng hình gì?', en: 'What are corresponding angles? What shape helps?' }, back: { vi: 'Hai góc cùng vị trí ở hai chỗ cắt (ví dụ cùng ở phía trên bên phải). Chúng tạo thành chữ F.', en: 'Two angles in the same position at the two crossings (for example both upper right). They form an F.' } },
          { id: 'property', front: { vi: 'Tính chất của hai đường thẳng song song bị cát tuyến cắt là gì?', en: 'What is the property of two parallel lines cut by a transversal?' }, back: { vi: 'Nếu a // b thì các cặp so le trong bằng nhau, các cặp đồng vị bằng nhau, các cặp trong cùng phía bù nhau (tổng 180°).', en: 'If a // b: alternate interior angles are equal, corresponding angles are equal, co-interior angles add to 180°.' } },
          { id: 'test', front: { vi: 'Dấu hiệu nhận biết hai đường thẳng song song là gì? Khác gì tính chất?', en: 'What is the test for parallel lines? How is it different from the property?' }, back: { vi: 'Nếu một cặp so le trong (hoặc đồng vị) bằng nhau thì a // b. Dấu hiệu ngược chiều với tính chất, tức là góc bằng nhau ⇒ song song.', en: 'If one pair of alternate (or corresponding) angles is equal then a // b. It runs the opposite way to the property: equal angles ⇒ parallel.' } },
          { id: 'slide', front: { vi: 'Vì sao góc đồng vị bằng nhau khi a // b? Hãy giải thích bằng hình "trượt".', en: 'Why are corresponding angles equal when a // b? (use the "slide" picture)' }, back: { vi: 'Trượt cụm góc ở P dọc cát tuyến xuống Q. Vì qua Q chỉ có một đường song song với a, nên b trùng với đường đó và cụm góc khít vào các góc ở Q.', en: 'Slide the cluster at P along the transversal down to Q. Only one line through Q is parallel to a, so b is that line and the cluster fits.' } },
          { id: 'alt-from-corr', front: { vi: 'Làm sao suy ra so le trong bằng nhau từ đồng vị?', en: 'How do you get alternate angles equal from corresponding angles?' }, back: { vi: '∠3 = ∠1 (đối đỉnh) và ∠1 = ∠5 (đồng vị), nên ∠3 = ∠5.', en: '∠3 = ∠1 (vertical) and ∠1 = ∠5 (corresponding), so ∠3 = ∠5.' } },
          { id: 'myth-always', front: { vi: 'So le trong có luôn bằng nhau không? Nếu b nghiêng thêm t° thì sao?', en: 'Are alternate interior angles always equal? What if b is tilted by t°?' }, back: { vi: 'Không, chỉ khi a // b. Nếu b nghiêng thêm t° thì hai góc lệch nhau đúng t°.', en: 'No, only when a // b. If b is tilted by t°, the two angles differ by exactly t°.' } },
          { id: 'myth-look', front: { vi: 'Hai đường "trông song song" trong hình có chắc song song không?', en: 'Do two lines that "look parallel" in a drawing have to be parallel?' }, back: { vi: 'Không. Hai đường lệch 1° vẫn trông song song nhưng sẽ cắt nhau rất xa. Phải dùng dấu hiệu góc.', en: 'No. Lines 1° apart still look parallel but meet very far away. Use the angle test.' } },
          { id: 'postulate', front: { vi: 'Phát biểu tiên đề Euclid về đường thẳng song song.', en: 'State the parallel postulate.' }, back: { vi: 'Qua một điểm nằm ngoài một đường thẳng, có đúng một đường thẳng song song với đường thẳng đó.', en: 'Through a point not on a line, there is exactly one line parallel to that line.' } },
          { id: 'link-angles', front: { vi: 'Hai điều của bài "Góc kề bù, góc đối đỉnh" được dùng ở đâu trong bài này?', en: 'Where did this lesson use the two facts from "Supplementary and vertical angles"?' }, back: { vi: 'Góc đối đỉnh giúp đổi ∠1 thành ∠3 để có cặp so le trong. Góc kề bù giúp tìm ∠6 = 180° − ∠5 từ ∠5.', en: 'Vertical: turn ∠1 into ∠3 to get alternate angles. Supplementary: from ∠5 find ∠6 = 180° − ∠5.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-parallel", {
 "figures": {
  "p-whatif5": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"66\" x2=\"360\" y2=\"66\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"40\" y1=\"154\" x2=\"360\" y2=\"154\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"157.8\" y1=\"204\" x2=\"225.5\" y2=\"18\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"40\" y1=\"165.9\" x2=\"360\" y2=\"137.9\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"6,4\"/><path d=\"M208,66 L184,66 A24,24 0 0 0 199.8,88.6 Z\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"2\"/><path d=\"M176,154 L200,154 A24,24 0 0 0 184.2,131.4 Z\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"2\"/><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">a</text><text x=\"54\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">b</text><text x=\"242\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">c</text><text x=\"166\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">70°</text><text x=\"220\" y=\"138\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">70°</text><text x=\"340\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">+5°</text></svg>",
   "alt": {
    "vi": "Hai đường song song a, b bị cát tuyến c cắt 70 độ, đường b phẩy lệch 5 độ.",
    "en": "Parallel lines a and b cut by transversal c at 70 degrees, with dashed line tilted by 5 degrees."
   }
  },
  "a-rail": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"34\" y1=\"74\" x2=\"366\" y2=\"74\" stroke=\"#475569\" stroke-width=\"7\"/><line x1=\"34\" y1=\"152\" x2=\"366\" y2=\"152\" stroke=\"#475569\" stroke-width=\"7\"/><line x1=\"130\" y1=\"202\" x2=\"262\" y2=\"24\" stroke=\"#92400e\" stroke-width=\"10\" stroke-linecap=\"round\"/><path d=\"M224,74 L248,74 A24,24 0 0 0 238.1,54.6 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M166,152 L190,152 A24,24 0 0 0 180.1,132.6 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"264\" y=\"60\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">=</text><text x=\"206\" y=\"138\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">=</text><g class=\"bi-svg\"><text class=\"vi\" x=\"78\" y=\"36\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Ray a</text><text class=\"en\" x=\"78\" y=\"55\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Rail a</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"78\" y=\"180\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Ray b</text><text class=\"en\" x=\"78\" y=\"199\" text-anchor=\"middle\" font-size=\"14\" fill=\"#475569\">Rail b</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"314\" y=\"114\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Tà vẹt</text><text class=\"en\" x=\"314\" y=\"133\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Sleeper</text></g></svg>",
   "alt": {
    "vi": "Hai thanh ray tàu song song có thanh tà vẹt cắt chéo tạo góc đồng vị bằng nhau.",
    "en": "Parallel train rails a and b crossed by a wooden sleeper with equal corresponding angles."
   }
  }
 },
 "cards": {
  "name-alt": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><line x1=\"34\" y1=\"68\" x2=\"366\" y2=\"68\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"34\" y1=\"156\" x2=\"366\" y2=\"156\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"112\" y1=\"204\" x2=\"268\" y2=\"20\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><polyline points=\"72,68 228,68 152,156 322,156\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M228,68 L202,68 A26,26 0 0 0 211.3,87.9 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M152,156 L178,156 A26,26 0 0 0 168.7,136.1 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Chữ Z</text><text class=\"en\" x=\"310\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Z shape</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">So le trong</text><text class=\"en\" x=\"300\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">Alt. interior</text></g></svg>",
   "alt": {
    "vi": "Hai đường thẳng bị cát tuyến cắt, tô đậm chữ Z xanh dương nối hai góc so le trong.",
    "en": "Two lines cut by a transversal with a bold blue Z highlighting alternate interior angles."
   }
  },
  "name-corr": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0fdf4\"/><line x1=\"34\" y1=\"68\" x2=\"366\" y2=\"68\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"34\" y1=\"156\" x2=\"366\" y2=\"156\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"112\" y1=\"204\" x2=\"268\" y2=\"20\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><path d=\"M126,186 L254,36 M228,68 L342,68 M152,156 L342,156\" fill=\"none\" stroke=\"#059669\" stroke-width=\"5\"/><path d=\"M228,68 L254,68 A26,26 0 0 0 244.7,48.1 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M152,156 L178,156 A26,26 0 0 0 168.7,136.1 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"86\" y=\"42\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Chữ F</text><text class=\"en\" x=\"86\" y=\"61\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">F shape</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Đồng vị</text><text class=\"en\" x=\"298\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Corresponding</text></g></svg>",
   "alt": {
    "vi": "Hai đường thẳng bị cát tuyến cắt, tô đậm chữ F xanh lá chỉ hai góc đồng vị.",
    "en": "Two lines cut by a transversal with a bold green F highlighting corresponding angles."
   }
  },
  "property": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><rect x=\"18\" y=\"42\" width=\"128\" height=\"134\" rx=\"12\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"38\" y1=\"78\" x2=\"126\" y2=\"78\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"38\" y1=\"102\" x2=\"126\" y2=\"102\" stroke=\"#2563eb\" stroke-width=\"3\"/><text x=\"82\" y=\"146\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#2563eb\">a // b</text><line x1=\"152\" y1=\"108\" x2=\"193\" y2=\"108\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"202,108 193,112.1 193,104\" fill=\"#ea580c\"/><rect x=\"208\" y=\"42\" width=\"174\" height=\"134\" rx=\"12\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">So le trong =</text><text class=\"en\" x=\"295\" y=\"95\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Alt. interior =</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"295\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#059669\">Đồng vị =</text><text class=\"en\" x=\"295\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Corresponding =</text></g></svg>",
   "alt": {
    "vi": "Sơ đồ a // b suy ra các cặp góc so le trong và đồng vị bằng nhau.",
    "en": "Diagram from a // b implying equal alternate interior and corresponding angles."
   }
  },
  "test": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff7ed\"/><rect x=\"16\" y=\"42\" width=\"184\" height=\"134\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"108\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">1 cặp so le =</text><text class=\"en\" x=\"108\" y=\"95\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">1 alt. pair =</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"108\" y=\"134\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">hoặc đồng vị =</text><text class=\"en\" x=\"108\" y=\"153\" text-anchor=\"middle\" font-size=\"14\" fill=\"#ea580c\">or corr. pair =</text></g><line x1=\"206\" y1=\"108\" x2=\"241\" y2=\"108\" stroke=\"#059669\" stroke-width=\"3.5\"/><polygon points=\"250,108 241,112.1 241,104\" fill=\"#059669\"/><rect x=\"256\" y=\"42\" width=\"128\" height=\"134\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#059669\" stroke-width=\"2.5\"/><text x=\"320\" y=\"100\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#059669\">a // b</text><g class=\"bi-svg\"><text class=\"vi\" x=\"320\" y=\"136\" text-anchor=\"middle\" font-size=\"18\" fill=\"#059669\">Song song</text><text class=\"en\" x=\"320\" y=\"155\" text-anchor=\"middle\" font-size=\"14\" fill=\"#059669\">Parallel</text></g></svg>",
   "alt": {
    "vi": "Dấu hiệu nhận biết: một cặp so le trong hoặc đồng vị bằng nhau suy ra a // b.",
    "en": "Parallel test diagram: one equal alternate or corresponding pair implies a // b."
   }
  }
 },
 "games": [
  {
   "step": "practice",
   "replace": null,
   "q": {
    "id": "p-pair-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi cặp góc tạo bởi cát tuyến c cắt hai đường a, b vào đúng nhóm (nối với bài góc đối đỉnh, kề bù).",
     "en": "Sort each angle pair formed by transversal c cutting lines a and b into the right group."
    },
    "explain": {
     "vi": "So le trong (chữ Z) và đồng vị (chữ F) nối hai giao điểm khác nhau; còn đối đỉnh và kề bù nằm ở cùng một giao điểm.",
     "en": "Alternate interior (Z) and corresponding (F) link two intersections, whereas vertical and linear pairs share one vertex."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "So le trong (chữ Z)",
       "en": "Alternate interior"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Đồng vị (chữ F)",
       "en": "Corresponding"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Đối đỉnh hoặc kề bù",
       "en": "Vertical or linear"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Giữa a, b, hai phía c",
       "en": "Between a, b on opposite sides of c"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><polyline points=\"36,30 132,30 68,96 164,96\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3.5\"/><path d=\"M132,30 L112,30 A20,20 0 0 0 118.4,44.6 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M68,96 L88,96 A20,20 0 0 0 81.6,81.4 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">M</text></svg>",
      "alt": {
       "vi": "Hình chữ Z tô sáng hai góc bên trong đối phía.",
       "en": "Z shape highlighting two alternate interior angles."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai góc nằm giữa hai đường và ở hai phía cát tuyến là cặp so le trong.",
       "en": "Angles between the lines on opposite sides of the transversal are alternate interior."
      }
     },
     {
      "text": {
       "vi": "Cùng vị trí trên phải",
       "en": "Both top-right at the two intersections"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M52,110 L124,16 M100,46 L172,46 M68,92 L172,92\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3.5\"/><path d=\"M100,46 L118,46 A18,18 0 0 0 110.3,31.3 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M68,92 L86,92 A18,18 0 0 0 78.3,77.3 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">N</text></svg>",
      "alt": {
       "vi": "Hình chữ F đánh dấu hai góc cùng ở vị trí trên phải.",
       "en": "F shape marking two angles in the top-right position."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Hai góc ở cùng một vị trí tại hai giao điểm gọi là hai góc đồng vị.",
       "en": "Angles in the same position at both intersections are corresponding."
      }
     },
     {
      "text": {
       "vi": "Chung đỉnh P, đối diện nhau",
       "en": "Opposite angles sharing vertex P"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"32\" y1=\"32\" x2=\"168\" y2=\"100\" stroke=\"#64748b\" stroke-width=\"3.5\"/><line x1=\"32\" y1=\"100\" x2=\"168\" y2=\"32\" stroke=\"#64748b\" stroke-width=\"3.5\"/><path d=\"M100,66 L80.4,56 A22,22 0 0 0 80.4,76 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M100,66 L119.6,76 A22,22 0 0 0 119.6,56 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">P</text></svg>",
      "alt": {
       "vi": "Hai đường thẳng cắt tại P đánh dấu cặp góc đối đỉnh.",
       "en": "Two lines intersecting at P with vertical angles marked."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Hai góc tại cùng một giao điểm đối diện nhau là cặp góc đối đỉnh.",
       "en": "Opposite angles at the same intersection are vertical angles."
      }
     },
     {
      "text": {
       "vi": "Chung đỉnh Q, thành đường thẳng",
       "en": "Adjacent angles at Q forming a line"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"22\" y1=\"94\" x2=\"178\" y2=\"94\" stroke=\"#64748b\" stroke-width=\"3.5\"/><line x1=\"100\" y1=\"94\" x2=\"148\" y2=\"32\" stroke=\"#64748b\" stroke-width=\"3.5\"/><path d=\"M100,94 L126,94 A26,26 0 0 0 116,73.5 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M100,94 L116,73.5 A26,26 0 0 0 74,94 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><text x=\"100\" y=\"124\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Q</text></svg>",
      "alt": {
       "vi": "Giao điểm Q có hai góc kề bù tạo thành đường thẳng.",
       "en": "Intersection Q showing two supplementary angles along a straight line."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Hai góc chung đỉnh ghép thành đường thẳng là hai góc kề bù.",
       "en": "Two angles at one vertex forming a straight line are a linear pair."
      }
     }
    ]
   }
  },
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-test-order",
    "type": "order",
    "kind": "explain",
    "prompt": {
     "vi": "Xếp các bước kiểm tra hai thanh gỗ a và b trên khung cửa có thật sự song song hay không.",
     "en": "Order the steps to test whether two wooden door rails a and b are truly parallel."
    },
    "explain": {
     "vi": "Để kiểm hai đường có song song không, kẻ cát tuyến cắt cả hai rồi kiểm xem một cặp góc đồng vị hoặc so le trong có bằng nhau không.",
     "en": "To test parallelism, draw a transversal and check whether one pair of corresponding or alternate interior angles is equal."
    },
    "items": [
     {
      "text": {
       "vi": "Đặt thước c cắt a, b",
       "en": "Place straight edge c across both a and b"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"22\" y1=\"46\" x2=\"178\" y2=\"46\" stroke=\"#64748b\" stroke-width=\"5\"/><line x1=\"22\" y1=\"98\" x2=\"178\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"5\"/><line x1=\"72\" y1=\"126\" x2=\"132\" y2=\"16\" stroke=\"#64748b\" stroke-width=\"4\"/><text x=\"34\" y=\"38\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">a</text><text x=\"34\" y=\"90\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">b</text><text x=\"144\" y=\"28\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">c</text></svg>",
      "alt": {
       "vi": "Hai thanh gỗ a, b và thước thẳng c đặt cắt ngang qua cả hai.",
       "en": "Two wooden bars a and b crossed by straightedge c."
      }
     },
     {
      "text": {
       "vi": "Chọn cặp đồng vị, so le",
       "en": "Pick one corresponding or alternate pair"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"22\" y1=\"46\" x2=\"178\" y2=\"46\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"22\" y1=\"98\" x2=\"178\" y2=\"98\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"72\" y1=\"126\" x2=\"132\" y2=\"16\" stroke=\"#64748b\" stroke-width=\"2.5\"/><path d=\"M116,46 L134,46 A18,18 0 0 0 124.7,30.3 Z\" fill=\"#fecaca\" stroke=\"#64748b\" stroke-width=\"2\"/><path d=\"M87,98 L105,98 A18,18 0 0 0 95.7,82.3 Z\" fill=\"#fecaca\" stroke=\"#64748b\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Đánh dấu cặp góc đồng vị tại hai giao điểm.",
       "en": "Marking a pair of corresponding angles at the two intersections."
      }
     },
     {
      "text": {
       "vi": "Đo hai góc bằng thước đo",
       "en": "Measure both angles with a protractor"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M40,104 A60,60 0 0 1 160,104 Z\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"100\" y1=\"104\" x2=\"146\" y2=\"46\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"100\" y=\"92\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">°</text></svg>",
      "alt": {
       "vi": "Thước đo góc đặt vào góc để đo số đo chính xác.",
       "en": "Protractor placed over an angle to measure it accurately."
      }
     },
     {
      "text": {
       "vi": "Góc bằng nhau suy a//b",
       "en": "If both angles match, conclude a // b"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><text x=\"52\" y=\"76\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e293b\">∠1 = ∠2</text><line x1=\"96\" y1=\"70\" x2=\"121\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"2.5\"/><polygon points=\"128,70 121,73.2 121,66.9\" fill=\"#475569\"/><text x=\"162\" y=\"76\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">a // b</text></svg>",
      "alt": {
       "vi": "Dấu bằng giữa hai góc suy ra a song song b.",
       "en": "Equals sign between two angles implying a is parallel to b."
      }
     }
    ],
    "wrongFeedback": {
     "vi": "Trước hết cần có một cát tuyến c cắt cả hai đường a và b.",
     "en": "First place a transversal c that cuts both rails a and b."
    }
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Bình nhìn hình hai đường thẳng a, b bị đường c cắt và nói: \"Vì có cặp góc so le trong nên hai góc đó chắc chắn bằng nhau.\" Bình đúng hay sai? Giải thích.",
   "en": "Binh looks at lines a and b cut by c and says: \"Since they are alternate interior angles, they must be equal.\" Is Binh right? Explain."
  },
  "points": [
   {
    "vi": "Hai góc so le trong chỉ luôn bằng nhau khi hai đường thẳng a và b song song",
    "en": "Alternate interior angles are equal only when lines a and b are parallel"
   },
   {
    "vi": "Khi a và b không song song, vẫn có cặp góc so le trong nhưng số đo khác nhau",
    "en": "Non-parallel lines still form alternate interior angles, yet their measures differ"
   },
   {
    "vi": "Bình sai vì nhầm tên vị trí góc với tính chất của hai đường thẳng song song",
    "en": "Binh is wrong to confuse angle position names with the parallel lines property"
   }
  ],
  "model": {
   "vi": "Bình sai. \"So le trong\" chỉ là tên vị trí của cặp góc khi hai đường thẳng bị cắt. Chúng chỉ bằng nhau khi biết a // b; nếu a và b không song song thì hai góc so le trong có thể là 65° và 78°.",
   "en": "Binh is wrong. \"Alternate interior\" only names the angles' positions. They are equal only when a // b; if a and b are not parallel, those angles can measure 65° and 78°."
  },
  "explain": {
   "vi": "Tên cặp góc (so le trong, đồng vị) luôn tồn tại khi có cát tuyến, nhưng bằng nhau thì chỉ đúng khi hai đường song song.",
   "en": "Angle pair names always exist for any transversal, but equality holds only when the two lines are parallel."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><line x1=\"36\" y1=\"68\" x2=\"364\" y2=\"68\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"36\" y1=\"154\" x2=\"364\" y2=\"154\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"146\" y1=\"204\" x2=\"254\" y2=\"18\" stroke=\"#2563eb\" stroke-width=\"3\"/><path d=\"M225,68 L201,68 A24,24 0 0 0 213,88.8 Z\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"2\"/><path d=\"M175,154 L199,154 A24,24 0 0 0 187,133.2 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"184\" y=\"102\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">∠1</text><text x=\"218\" y=\"138\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">∠2</text><text x=\"54\" y=\"56\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">a</text><text x=\"54\" y=\"142\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">b</text><text x=\"270\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">c</text></svg>",
   "alt": {
    "vi": "Hai đường thẳng a, b bị c cắt với hai góc so le trong góc 1, góc 2.",
    "en": "Two lines a and b cut by transversal c with alternate interior angles labeled angle 1 and angle 2."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
