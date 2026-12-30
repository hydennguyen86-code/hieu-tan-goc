/* [Opus-B] p7-reflection - Sự phản xạ ánh sáng / Reflection of light (KHTN 7 Bài 16-17).
 * Content only (graph data lives in lessons/manifest.js). All words and figures are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T0 = KL.svg.t, P = KL.svg.polar, ARC = KL.svg.arcPath;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', ORANGE = '#ea580c', YELLOW = '#d97706';

  /* KL.svg.t draws the English line at 0.8 of the Vietnamese size (14 for 18): too small on a phone. Here both lines are at least 18. */
  function T(x, y, vi, en, o) {
    if (!en || en === vi) return T0(x, y, vi, en, o);
    var size = Math.max(18, o.size || 18), a = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '" fill="' + (o.fill || INK) + '" font-weight="' + (o.weight || 700) + '"';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="' + size + '">' + KL.svg.esc(vi) + '</text>' +
      '<text class="en"' + a + ' y="' + (y + Math.ceil(size * 1.15)) + '" font-size="18">' + KL.svg.esc(en) + '</text></g>';
  }

  function f1(n) { return (Math.round(n * 10) / 10).toString(); }
  function ln(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function dashed(x1, y1, x2, y2, color, w) { return ln(x1, y1, x2, y2, color, w || 2.5, ' stroke-dasharray="7 6"'); }
  function mirrorH(x0, x1, y) {
    var s = '<rect x="' + x0 + '" y="' + y + '" width="' + (x1 - x0) + '" height="8" fill="#cbd5e1"/>';
    for (var x = x0 + 6; x < x1; x += 14) s += ln(x, y + 8, x - 8, y + 20, '#94a3b8', 2.5);
    return s + ln(x0, y, x1, y, '#0f172a', 4);
  }
  function mirrorV(x, y0, y1) {
    var s = '<rect x="' + x + '" y="' + y0 + '" width="8" height="' + (y1 - y0) + '" fill="#cbd5e1"/>';
    for (var y = y0 + 6; y < y1; y += 14) s += ln(x + 8, y, x + 20, y - 8, '#94a3b8', 2.5);
    return s + ln(x, y0, x, y1, '#0f172a', 4);
  }
  function eye(x, y, flip) {
    var k = flip ? -1 : 1;
    return '<path d="M' + (x - 26 * k) + ',' + y + ' Q' + x + ',' + (y - 22) + ' ' + (x + 26 * k) + ',' + y + ' Q' + x + ',' + (y + 22) + ' ' + (x - 26 * k) + ',' + y + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<circle cx="' + (x + 8 * k) + '" cy="' + y + '" r="8" fill="#1d4ed8"/><circle cx="' + (x + 10 * k) + '" cy="' + y + '" r="3.5" fill="#0f172a"/>';
  }
  function upArrow(x, base, h, color, dash) {
    return ln(x, base, x, base - h + 14, color, 6, dash ? ' stroke-dasharray="7 6"' : '') +
      '<path d="M' + (x - 13) + ',' + (base - h + 18) + ' L' + x + ',' + (base - h) + ' L' + (x + 13) + ',' + (base - h + 18) + (dash ? '' : ' Z') + '" fill="' + (dash ? 'none' : color) + '" stroke="' + color + '" stroke-width="' + (dash ? 4 : 2) + '"' + (dash ? ' stroke-dasharray="6 5"' : '') + ' stroke-linejoin="round"/>';
  }
  function lamp(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="22" fill="#fde68a" stroke="' + YELLOW + '" stroke-width="3"/>' +
      [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var p = P(x, y, 30, a), q = P(x, y, 42, a); return ln(p.x, p.y, q.x, q.y, YELLOW, 3); }).join('');
  }

  /* ---------- Picture-first kit (v3): one idea per 400-wide card, big shapes, short labels.
   * KL.svg.t puts the English line UNDER the Vietnamese one (VI+EN mode), so every label keeps ~1 font-size free below it.
   * Rays here carry their own arrowheads (no <marker>), so a card can be reused anywhere. Angles are computed, not drawn by eye. */
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lb(color, size) { return { size: size || 18, weight: 800, fill: color || INK }; }
  function grp(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function rl(x1, y1, x2, y2, color, w, at) {
    var a = Math.atan2(y2 - y1, x2 - x1), t = at || 0.55, mx = x1 + (x2 - x1) * t, my = y1 + (y2 - y1) * t, k = 12, sw = w || 4;
    return ln(x1, y1, x2, y2, color, sw) +
      '<path d="M' + f1(mx - k * Math.cos(a - 0.5)) + ',' + f1(my - k * Math.sin(a - 0.5)) + ' L' + f1(mx) + ',' + f1(my) + ' L' + f1(mx - k * Math.cos(a + 0.5)) + ',' + f1(my - k * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function arc(cx, cy, r, a0, a1, color, dash) { return '<path d="' + ARC(cx, cy, r, a0, a1) + '" fill="none" stroke="' + color + '" stroke-width="3.5"' + (dash ? ' stroke-dasharray="4 4"' : '') + '/>'; }
  function book(x, y, dim) {
    return '<rect x="' + x + '" y="' + y + '" width="96" height="44" rx="5" fill="' + (dim ? '#334155' : '#86efac') + '" stroke="' + (dim ? '#475569' : '#166534') + '" stroke-width="3"/>' +
      ln(x + 12, y + 4, x + 12, y + 40, dim ? '#475569' : '#166534', 3);
  }
  function xMark(x, y, c) { return '<path d="M' + (x - 10) + ',' + (y - 10) + ' l20,20 m0,-20 l-20,20" stroke="' + (c || RED) + '" stroke-width="5" stroke-linecap="round"/>'; }

  /* Hook: a mirror and a sheet of white paper under the same lamp */
  var figHook = pic(lamp(200, 50) +
    '<rect x="16" y="96" width="172" height="124" rx="10" fill="#e0f2fe" stroke="#0f172a" stroke-width="4"/>' +
    '<circle cx="102" cy="156" r="36" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="89" cy="150" r="4" fill="#0f172a"/><circle cx="115" cy="150" r="4" fill="#0f172a"/><path d="M87,168 Q102,179 117,168" fill="none" stroke="#9a3412" stroke-width="3"/>' +
    '<rect x="212" y="96" width="172" height="124" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' + T(298, 172, '?', '?', { size: 40, weight: 800, fill: '#94a3b8' }) +
    T(102, 248, 'Gương: thấy mặt', 'Mirror: a face', lb(INK, 18)) + T(298, 248, 'Giấy: không thấy', 'Paper: no face', lb(INK, 18)), 282);

  /* Why: how we see a non-glowing object */
  var figSee = pic(lamp(56, 58) + T(64, 126, 'Nguồn sáng', 'Light source', lb('#b45309', 18)) +
    rl(86, 80, 178, 180, YELLOW, 4) + rl(192, 180, 156, 126, '#fdba74', 3) + rl(206, 180, 218, 124, '#fdba74', 3) + rl(224, 184, 324, 138, ORANGE, 4) + book(152, 182) +
    eye(352, 128, true) + T(350, 174, 'Mắt', 'Eye', lb(INK, 18)) +
    ln(322, 110, 226, 88, '#94a3b8', 3, ' stroke-dasharray="6 6"') + xMark(272, 99) +
    T(270, 34, 'Mắt không phát tia', 'Eyes send out no rays', lb(RED, 18)) +
    T(200, 252, 'Sách không tự phát sáng', 'The book gives off no light', lb('#166534', 18)), 286);

  /* --- how we see --- */
  var picLampBook = pic(lamp(66, 64) + rl(96, 86, 214, 150, YELLOW, 4.5) + book(210, 150) +
    T(280, 56, 'sách không tự phát sáng', 'the book gives no light', lb('#166534', 18)));
  var picScatter = pic(lamp(50, 52) + rl(76, 72, 178, 150, YELLOW, 4) + book(160, 150) +
    rl(196, 150, 140, 96, '#fdba74', 3) + rl(206, 150, 196, 84, '#fdba74', 3) + rl(222, 150, 262, 98, '#fdba74', 3) +
    rl(214, 150, 330, 74, ORANGE, 4.5) + eye(358, 66, true) +
    T(300, 214, 'một phần vào mắt', 'some enters the eye', lb(ORANGE, 18)), 246);
  function artSee(ox, oy, sc) {
    return grp(ox, oy, sc || 1, lamp(40, 50) + rl(66, 70, 128, 132, YELLOW, 4) + book(110, 132) + rl(200, 140, 300, 92, ORANGE, 4.5) + eye(326, 88, true));
  }
  var picToEye = pic(book(40, 120) + rl(130, 128, 290, 104, ORANGE, 5) + eye(322, 100, true) +
    '<ellipse cx="300" cy="40" rx="56" ry="28" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/><circle cx="300" cy="78" r="5" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect x="278" y="28" width="44" height="22" rx="3" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
    T(200, 196, 'ánh sáng: vật → mắt', 'light: object → eye', lb(ORANGE, 20)), 230);
  var picDark = pic('<rect x="8" y="8" width="384" height="204" rx="12" fill="#0f172a"/>' +
    '<circle cx="70" cy="50" r="20" fill="#334155" stroke="#475569" stroke-width="3"/>' + book(60, 116, true) + eye(320, 100, true) +
    ln(292, 100, 170, 128, '#94a3b8', 3.5, ' stroke-dasharray="8 6"') + xMark(232, 114) +
    T(200, 180, 'tối om: không thấy gì', 'pitch dark: you see nothing', lb('#f8fafc', 18)));

  /* --- the law of reflection: mirror along y = 160, point of incidence I = (200, 160), normal straight up --- */
  var IX = 200, IY = 160;
  function lawBase(normalTop) {
    return mirrorH(36, 364, IY) + dashed(IX, IY, IX, normalTop || 40, '#475569', 3) + '<circle cx="' + IX + '" cy="' + IY + '" r="5" fill="' + INK + '"/>';
  }
  function pair(deg, len, color, w, out) {   /* incident from the left, reflected to the right, both deg from the normal */
    var a = P(IX, IY, len, 90 + deg), b = P(IX, IY, len, 90 - deg);
    return rl(a.x, a.y, IX, IY, color, w) + rl(IX, IY, b.x, b.y, out || color, w, 0.5);
  }
  var picNormal = pic(lawBase(60) + rl(P(IX, IY, 150, 130).x, P(IX, IY, 150, 130).y, IX, IY, RED) +
    '<path d="M' + IX + ',' + (IY - 16) + ' h16 v16" fill="none" stroke="#475569" stroke-width="2.5"/>' +
    T(IX, 34, 'pháp tuyến', 'normal', lb('#475569', 18)) + T(IX, 204, 'điểm tới', 'point of incidence', lb(INK, 18)), 236);
  var picAngles = pic(lawBase(40) + pair(40, 150, RED, 4, ORANGE) +
    arc(IX, IY, 62, 90, 130, RED) + arc(IX, IY, 62, 50, 90, ORANGE) +
    T(P(IX, IY, 84, 110).x, P(IX, IY, 84, 110).y + 8, 'i', 'i', lb(RED, 22)) + T(P(IX, IY, 84, 70).x, P(IX, IY, 84, 70).y + 8, "i'", "i'", lb(ORANGE, 22)) +
    T(IX, 204, 'đo từ pháp tuyến', 'measured from the normal', lb(INK, 18)), 236);
  var picManyAngles = pic(lawBase(30) + pair(22, 140, '#7c3aed', 3.5) + pair(48, 140, RED, 3.5) + pair(70, 140, '#0891b2', 3.5) +
    T(IX, 204, "góc nào cũng có i' = i", "i' = i at every angle", lb(INK, 18)), 236);
  var picPlane = (function () {
    var y = 168, s = '<path d="M36,196 L292,196 L364,140 L108,140 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="72" y="26" width="256" height="' + (y - 26) + '" fill="#bfdbfe" opacity="0.45" stroke="' + BLUE + '" stroke-width="2.5"/>' + ln(72, y, 328, y, BLUE, 2.5);
    var a = P(IX, y, 140, 130), b = P(IX, y, 140, 50);
    return pic(s + dashed(IX, y, IX, 34, '#475569', 3) + rl(a.x, a.y, IX, y, RED, 4) + rl(IX, y, b.x, b.y, ORANGE, 4, 0.5) +
      T(IX, 226, 'cùng nằm trên một mặt phẳng', 'all in one flat plane', lb(BLUE, 18)), 256);
  })();
  function artLaw(ox, oy, s) {
    return grp(ox, oy, s, lawBase(40) + pair(40, 150, RED, 4, ORANGE) + arc(IX, IY, 62, 90, 130, RED) + arc(IX, IY, 62, 50, 90, ORANGE));
  }
  var picLaw = pic(artLaw(0, 0, 1) + T(345, 120, "i' = i", "i' = i", lb(INK, 28)) + T(IX, 204, 'góc phản xạ = góc tới', 'reflection angle = incidence angle', lb(INK, 18)), 236);

  /* the whole law on one card: names of the rays, both angles from the normal, and the grey angle that is NOT i */
  var figLaw = (function () {
    var X = 200, Y = 212, a = P(X, Y, 160, 130), b = P(X, Y, 160, 50), c1 = P(X, Y, 92, 110), c2 = P(X, Y, 92, 70);
    return pic(mirrorH(36, 364, Y) + dashed(X, Y, X, 54, '#475569', 3) + rl(a.x, a.y, X, Y, RED) + rl(X, Y, b.x, b.y, ORANGE, 4, 0.5) +
      arc(X, Y, 70, 90, 130, RED) + arc(X, Y, 70, 50, 90, ORANGE) + arc(X, Y, 44, 130, 180, '#94a3b8', true) + ln(120, 186, 152, 195, '#94a3b8', 2) +
      '<circle cx="' + X + '" cy="' + Y + '" r="5" fill="' + INK + '"/>' +
      T(X, 24, 'pháp tuyến', 'normal', lb('#475569', 18)) + T(78, 52, 'tia tới', 'incident ray', lb(RED, 18)) + T(318, 52, 'tia phản xạ', 'reflected ray', lb(ORANGE, 18)) +
      T(c1.x, c1.y + 6, 'i', 'i', lb(RED, 22)) + T(c2.x, c2.y + 6, "i'", "i'", lb(ORANGE, 22)) +
      T(68, 160, 'không phải i', 'this is not i', lb(MUTED, 18)) + T(330, 184, "i' = i", "i' = i", lb(INK, 24)) +
      T(X, 256, 'điểm tới', 'point of incidence', lb(INK, 18)), 290);
  })();

  /* apply (added 08/12/2026, idea only from OpenSciEd 6.1 Light & Matter, CC BY-NC 4.0; words and picture our own):
   * L-shaped hallway seen from above, plane mirror at exactly 45° in the corner: i = i' = 45°, so the ray turns 90°. */
  var picCorner = (function () {
    var C = { x: 275, y: 61 }, A = { x: 240, y: 26 }, B = { x: 310, y: 96 }, WALL = '#cbd5e1', n = P(C.x, C.y, 48, 225), s = '';
    s += '<path d="M8,14 L323,14 L323,214 L222,214 L222,108 L8,108 Z" fill="#e2e8f0"/>' +
      '<path d="M8,26 L318,26 L318,214 M8,96 L234,96 L234,214" fill="none" stroke="' + WALL + '" stroke-width="10"/>' +
      '<path d="M8,26 L318,26 L318,214 M8,96 L234,96 L234,214" fill="none" stroke="#94a3b8" stroke-width="2"/>';
    for (var k = 0.1; k < 1; k += 0.16) { var q = { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k }, h = P(q.x, q.y, 11, 45); s += ln(q.x, q.y, h.x, h.y, '#94a3b8', 2.5); }
    s += ln(A.x, A.y, B.x, B.y, '#0f172a', 5) + dashed(C.x, C.y, n.x, n.y, '#475569', 3) +
      arc(C.x, C.y, 34, 180, 225, RED) + arc(C.x, C.y, 34, 225, 270, ORANGE) +
      rl(40, C.y, C.x, C.y, RED, 4, 0.5) + rl(C.x, C.y, C.x, 164, ORANGE, 4, 0.5) +
      grp(C.x, 190, 1, '<g transform="rotate(-90)">' + eye(0, 0, false) + '</g>') +
      '<circle cx="' + C.x + '" cy="' + C.y + '" r="5" fill="' + INK + '"/>';
    var a1 = P(C.x, C.y, 56, 202.5), a2 = P(C.x, C.y, 56, 247.5);
    return pic(s +
      '<text x="' + f1(a1.x - 6) + '" y="' + f1(a1.y + 6) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + RED + '">?</text>' +
      '<text x="' + f1(a2.x - 4) + '" y="' + f1(a2.y + 10) + '" text-anchor="middle" font-size="18" font-weight="800" fill="' + ORANGE + '">?</text>' +
      '<g class="bi-svg"><text class="vi" x="108" y="134" text-anchor="middle" font-size="18" font-weight="800" fill="' + INK + '">Gương 45°</text><text class="en" x="108" y="156" text-anchor="middle" font-size="18" font-weight="700" fill="' + INK + '">45° mirror</text></g>' +
      '<g class="bi-svg"><text class="vi" x="108" y="182" text-anchor="middle" font-size="18" font-weight="800" fill="' + MUTED + '">Minh hoạ</text><text class="en" x="108" y="204" text-anchor="middle" font-size="18" font-weight="700" fill="' + MUTED + '">Diagram</text></g>', 226);
  })();

  /* --- smooth vs bumpy, from the lab model (the law applied at each tiny facet) --- */
  function artSurface(x0, bumpy, wid) {
    var M = KL.widgets['p7-reflection/mirror-lab'].model, y0 = 150, inc = 30, rad = inc * Math.PI / 180, w = wid || 180;
    var pts = bumpy ? M.bumpy(x0, x0 + w, 20, 6, y0, 5) : M.flat(x0, x0 + w, y0);
    var d = 'M' + pts.map(function (p) { return f1(p.x) + ',' + f1(p.y); }).join(' L');
    var s = '<path d="' + d + ' L' + (x0 + w) + ',' + (y0 + 26) + ' L' + x0 + ',' + (y0 + 26) + ' Z" fill="' + (bumpy ? '#e7e5e4' : '#cbd5e1') + '"/>' +
      '<path d="' + d + '" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>';
    M.beam(pts, inc, [0.25, 0.4, 0.55, 0.7].map(function (k) { return x0 + w * k; }), y0).forEach(function (r) {
      s += rl(r.p.x - Math.sin(rad) * 98, r.p.y - Math.cos(rad) * 98, r.p.x, r.p.y, '#f87171', 3);
      s += rl(r.p.x, r.p.y, r.p.x + r.out.x * 64, r.p.y + r.out.y * 64, '#fb923c', 3, 0.5);
    });
    return s;
  }
  var picSurfaces = pic(artSurface(14, false) + artSurface(206, true) +
    T(104, 206, 'nhẵn: gương', 'smooth: specular', lb(INK, 18)) + T(296, 206, 'gồ ghề: khuếch tán', 'bumpy: diffuse', lb(INK, 18)), 236);

  /* specular vs diffuse: two stacked cards, rays computed with the lab model (the law at each local facet), not hand-drawn */
  var figDiffuse = (function () {
    var M = KL.widgets['p7-reflection/mirror-lab'].model, inc = 30, rad = inc * Math.PI / 180;
    function panel(top, bumpy, title, foot) {
      var y0 = top + 156, x0 = 40, x1 = 360, pts = bumpy ? M.bumpy(x0, x1, 22, 6, y0, 5) : M.flat(x0, x1, y0);
      var d = 'M' + pts.map(function (p) { return f1(p.x) + ',' + f1(p.y); }).join(' L');
      var s = '<path d="' + d + ' L' + f1(pts[pts.length - 1].x) + ',' + (y0 + 20) + ' L' + x0 + ',' + (y0 + 20) + ' Z" fill="' + (bumpy ? '#e7e5e4' : '#cbd5e1') + '"/><path d="' + d + '" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>';
      M.beam(pts, inc, [80, 125, 170, 215, 260], y0).forEach(function (r) {
        s += rl(r.p.x - Math.sin(rad) * 106, r.p.y - Math.cos(rad) * 106, r.p.x, r.p.y, '#f87171', 3) + rl(r.p.x, r.p.y, r.p.x + r.out.x * 82, r.p.y + r.out.y * 82, '#fb923c', 3, 0.6);
        if (bumpy) s += dashed(r.p.x, r.p.y, r.p.x + r.n.x * 40, r.p.y + r.n.y * 40, '#475569', 2.5);
      });
      return s + T(200, top + 24, title[0], title[1], lb(INK, 18)) + T(200, top + 200, foot[0], foot[1], lb(MUTED, 18));
    }
    return pic(panel(0, false, ['Mặt nhẵn: phản xạ gương', 'Smooth: specular reflection'], ['tia phản xạ vẫn song song', 'reflected rays stay parallel']) +
      ln(20, 236, 380, 236, '#cbd5e1', 2, ' stroke-dasharray="5 5"') +
      panel(238, true, ['Mặt gồ ghề: khuếch tán', 'Bumpy: diffuse reflection'], ['mỗi chỗ một pháp tuyến', 'each spot has its own normal']), 474);
  })();

  /* --- image in a plane mirror: mirror at x = 220, object tip S = (110, 100), image S' = (330, 100) --- */
  var MX = 220, S = { x: 110, y: 100 }, SI = { x: 2 * MX - 110, y: 100 }, BASE = 190, EYE = { x: 36, y: 60 };
  function onMirror(from, y) { return { x: MX, y: y }; }
  function aimY(e) { return SI.y + (e.y - SI.y) * (SI.x - MX) / (SI.x - e.x); }   /* where the ray to the eye meets the mirror */
  function outTo(my, x) { return { x: x, y: my + (my - SI.y) * (x - MX) / (MX - SI.x) }; } /* reflected ray from (MX,my) continued to x: it points away from S' */
  var M1 = aimY(EYE), M2 = 146;
  function objArrow() { return upArrow(S.x, BASE, BASE - S.y, BLUE); }
  function imgArrow() { return upArrow(SI.x, BASE, BASE - SI.y, '#64748b', true); }
  function mirror() { return mirrorV(MX, 24, 200) + ln(10, BASE, 390, BASE, '#cbd5e1', 2.5); }
  var picFan = pic(mirror() + objArrow() + rl(S.x, S.y, MX, M1, RED, 3.5) + rl(MX, M1, EYE.x + 22, outTo(M1, EYE.x + 22).y, ORANGE, 3.5, 0.5) +
    rl(S.x, S.y, MX, M2, RED, 3.5) + rl(MX, M2, 140, outTo(M2, 140).y, ORANGE, 3.5, 0.5) +
    rl(S.x, S.y, 70, 30, '#fca5a5', 3) + rl(S.x, S.y, 40, 130, '#fca5a5', 3) + rl(S.x, S.y, 170, 30, '#fca5a5', 3) + eye(EYE.x, EYE.y, false) +
    T(318, 100, 'mỗi tia theo', 'each ray obeys', lb(INK, 18)) + T(318, 146, 'định luật', 'the law', lb(INK, 18)), 220);
  var picTraceBack = pic(mirror() + objArrow() + rl(S.x, S.y, MX, M1, RED, 3.5) + rl(MX, M1, EYE.x + 22, outTo(M1, EYE.x + 22).y, ORANGE, 3.5, 0.5) + eye(EYE.x, EYE.y, false) +
    dashed(MX, M1, SI.x, SI.y, '#7c3aed', 3) + '<circle cx="' + SI.x + '" cy="' + SI.y + '" r="6" fill="#7c3aed"/>' +
    T(320, 50, 'mắt lần ngược', 'eye traces back', lb('#7c3aed', 18)) + T(320, 148, 'theo tia thẳng', 'a straight line', lb('#7c3aed', 18)));
  var picMeet = pic(mirror() + objArrow() + imgArrow() + rl(S.x, S.y, MX, M1, RED, 3.5) + rl(MX, M1, EYE.x + 22, outTo(M1, EYE.x + 22).y, ORANGE, 3.5, 0.5) +
    rl(S.x, S.y, MX, M2, RED, 3.5) + rl(MX, M2, 140, outTo(M2, 140).y, ORANGE, 3.5, 0.5) + eye(EYE.x, EYE.y, false) +
    dashed(MX, M1, SI.x, SI.y, '#94a3b8', 3) + dashed(MX, M2, SI.x, SI.y, '#94a3b8', 3) + '<circle cx="' + SI.x + '" cy="' + SI.y + '" r="6" fill="#475569"/>' +
    T(SI.x, 54, 'ảnh', 'image', lb('#475569', 18)));
  var picNoScreen = pic(mirrorV(MX, 24, 194) + '<rect x="' + (MX + 8) + '" y="24" width="10" height="166" fill="#475569"/>' + ln(10, BASE, 390, BASE, '#cbd5e1', 2.5) + objArrow() + imgArrow() +
    '<rect x="' + (SI.x + 12) + '" y="70" width="12" height="120" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + xMark(SI.x + 18, 50) +
    T(270, 220, 'màn không hứng được', 'a screen catches nothing', lb(RED, 18)), 252);
  function artImage(ox, oy, s) {
    return grp(ox, oy, s, mirror() + objArrow() + imgArrow() +
      ln(S.x + 2, 206, MX - 4, 206, BLUE, 3) + ln(MX + 4, 206, SI.x - 2, 206, '#64748b', 3, ' stroke-dasharray="6 4"'));
  }
  var picSymmetry = pic(artImage(0, 0, 1) + T(165, 228, 'd', 'd', lb(BLUE, 20)) + T(275, 228, 'd', 'd', lb('#475569', 20)) +
    T(S.x - 18, 150, 'h', 'h', { size: 20, weight: 800, fill: BLUE, anchor: 'end' }) + T(SI.x + 20, 150, 'h', 'h', { size: 20, weight: 800, fill: '#475569', anchor: 'start' }), 240);

  /* the image, complete: two rays, their dashed extensions meet at the image tip; equal distances d */
  var figImage = pic(grp(0, 42, 1, mirror() + objArrow() + imgArrow() + rl(S.x, S.y, MX, M1, RED, 3.5) + rl(MX, M1, EYE.x + 22, outTo(M1, EYE.x + 22).y, ORANGE, 3.5, 0.5) +
      rl(S.x, S.y, MX, M2, RED, 3.5) + rl(MX, M2, 140, outTo(M2, 140).y, ORANGE, 3.5, 0.5) + eye(EYE.x, EYE.y, false) +
      dashed(MX, M1, SI.x, SI.y, '#94a3b8', 3) + dashed(MX, M2, SI.x, SI.y, '#94a3b8', 3) +
      ln(S.x + 2, 210, MX - 4, 210, BLUE, 3) + ln(MX + 4, 210, SI.x - 2, 210, '#64748b', 3, ' stroke-dasharray="6 4"')) +
    T(MX, 24, 'gương phẳng', 'plane mirror', lb(INK, 18)) + T(36, 146, 'Mắt', 'Eye', lb(INK, 18)) +
    T(165, 274, 'd', 'd', lb(BLUE, 20)) + T(275, 274, 'd', 'd', lb('#475569', 20)) +
    T(S.x, 300, 'Vật', 'Object', lb(BLUE, 18)) + T(SI.x - 8, 300, 'Ảnh ảo', 'Virtual image', lb('#475569', 18)), 334);

  /* Summary: the whole lesson as a picture map (400 wide, four cards) */
  var figMap = (function () {
    function card(x, y, art, l) {
      return '<rect x="' + x + '" y="' + y + '" width="186" height="156" rx="14" fill="#fff" stroke="#94a3b8" stroke-width="2.5"/><g transform="translate(' + x + ' ' + y + ')">' + art + T(93, 122, l[0], l[1], lb(l[2] || INK, 18)) + '</g>';
    }
    return pic('<path d="M200,60 V330 M190,150 H210 M190,322 H210" stroke="#64748b" stroke-width="4"/>' +
      '<rect x="92" y="8" width="216" height="56" rx="26" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' + T(200, 32, 'Phản xạ ánh sáng', 'Reflection of light', lb('#1e3a8a', 18)) +
      card(8, 76, artSee(6, 4, 0.49), ['ánh sáng vào mắt', 'light enters eye', ORANGE]) +
      card(206, 76, artLaw(-3, -6, 0.48), ["luật: i' = i", "law: i' = i"]) +
      card(8, 248, grp(2, 14, 0.45, artSurface(14, false) + artSurface(206, true)), ['nhẵn, gồ ghề', 'smooth, bumpy']) +
      card(206, 248, artImage(-7, -4, 0.48), ['ảnh ảo, đối xứng', 'virtual, mirrored', GREEN]), 412);
  })();

  /* Apply: how tall must a mirror be? Head top y = 30, eye y = 44, feet y = 280: rays land halfway, at y = 37 and y = 162 */
  var figFull = pic(ln(10, 282, 390, 282, '#cbd5e1', 2.5) +
    '<circle cx="90" cy="45" r="15" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' + ln(90, 62, 90, 184, '#334155', 8) + ln(90, 184, 78, 278, '#334155', 7) + ln(90, 184, 102, 278, '#334155', 7) +
    mirrorV(240, 37, 162) + rl(90, 30, 240, 37, RED, 2.5) + rl(240, 37, 98, 44, ORANGE, 2.5) + rl(90, 280, 240, 162, RED, 2.5) + rl(240, 162, 98, 44, ORANGE, 2.5) +
    dashed(262, 37, 290, 37, '#475569') + dashed(262, 162, 290, 162, '#475569') + ln(280, 44, 280, 155, '#475569', 3) +
    T(340, 96, 'bao nhiêu?', 'how tall?', lb(INK, 18)), 292);

  KL.registerLesson({
    id: 'p7-reflection',
    version: 7,
    minutes: 35,
    summary: { vi: 'Tờ giấy trắng cũng hắt lại ánh sáng, vậy sao chỉ gương mới cho con thấy mặt mình?', en: 'White paper bounces light back too, so why does only the mirror show you your face?' },

    terms: [
      { vi: 'nguồn sáng', en: 'light source' },
      { vi: 'tia sáng', en: 'light ray', note: { vi: 'mô hình: đường thẳng có mũi tên chỉ hướng truyền', en: 'a model: a straight line with an arrow for the direction' } },
      { vi: 'sự phản xạ ánh sáng', en: 'reflection of light' },
      { vi: 'tia tới, tia phản xạ', en: 'incident ray, reflected ray' },
      { vi: 'điểm tới', en: 'point of incidence' },
      { vi: 'pháp tuyến', en: 'normal', note: { vi: 'đường vuông góc với mặt gương tại điểm tới', en: 'the line at right angles to the mirror at the point of incidence' } },
      { vi: 'góc tới, góc phản xạ', en: 'angle of incidence, angle of reflection' },
      { vi: 'phản xạ gương', en: 'specular (mirror) reflection' },
      { vi: 'phản xạ khuếch tán', en: 'diffuse reflection' },
      { vi: 'gương phẳng', en: 'plane mirror' },
      { vi: 'ảnh ảo', en: 'virtual image' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Phản xạ ánh sáng', en: 'Reflection of light' },
        url: 'https://www.youtube.com/watch?v=CyAGq_XNrE4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Ảnh qua gương phẳng', en: 'Images in plane mirrors' },
        url: 'https://www.youtube.com/watch?v=6a9gBJ_Wcq0' },
      { kind: 'video', lang: 'en', source: 'Khan Academy India - English', verified: '2026-11-30',
        title: { vi: 'Định luật phản xạ ánh sáng', en: 'Law of reflection' },
        url: 'https://www.youtube.com/watch?v=9rV_mijMF0Y' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Buổi sáng con soi gương và thấy rõ mặt mình. Rồi con cầm một tờ giấy trắng tinh đưa lên trước mặt, dưới cùng ngọn đèn. Tờ giấy trông sáng trắng. Vậy mà trong tờ giấy chẳng có khuôn mặt nào.', en: 'In the morning you look in the mirror and see your face clearly. Then you hold up a clean sheet of white paper under the same lamp. The paper looks bright white. Yet there is no face in the paper.' },
        figure: { svg: figHook, alt: { vi: 'Bên trái, gương cho thấy khuôn mặt. Bên phải, tờ giấy trắng sáng nhưng không có khuôn mặt nào.', en: 'Left: a mirror shows a face. Right: a bright white sheet of paper shows no face.' } },
        prompt: { vi: 'Vì sao tờ giấy không cho con thấy mặt mình?', en: 'Why does the paper not show you your face?' },
        options: [
          { text: { vi: 'Giấy không hắt ánh sáng, nó hút hết ánh sáng chiếu vào.', en: 'Paper does not bounce light back; it soaks up all the light that hits it.' } },
          { text: { vi: 'Giấy cũng hắt ánh sáng, nhưng hắt tứ tung nên hình mặt con không hiện ra.', en: 'Paper bounces light too, but all over the place, so your face does not show up.' } },
          { text: { vi: 'Gương tự phát ra ánh sáng để soi, còn giấy thì không tự phát sáng.', en: 'A mirror gives off light of its own to show you; paper gives off none.' } }
        ],
        answer: 1,
        reveal: { vi: 'Cả gương và giấy đều hắt ánh sáng. Mặt gương nhẵn nên các tia từ mặt con hắt ra vẫn giữ đúng trật tự, và mắt con dựng lại được khuôn mặt. Mặt giấy nhìn kĩ thì gồ ghề, mỗi chỗ nghiêng một kiểu, nên các tia toả đi tứ tung và "bức hình" bị xáo trộn. Đó là phản xạ khuếch tán, và từng tia vẫn tuân theo cùng một định luật.', en: 'Both the mirror and the paper bounce light back. The mirror is smooth, so the rays from your face come off in the same order and your eye can rebuild your face. Paper, seen up close, is bumpy, each spot tilted differently, so the rays fly off every which way and the "picture" is jumbled. That is diffuse reflection, and each ray still obeys the very same law.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Phòng thí nghiệm gương có ba phần. Mỗi tia sáng là một đường thẳng có **mũi tên chỉ hướng ánh sáng đi**. Nét đứt dọc là **pháp tuyến**, tức đường vuông góc với mặt gương tại chỗ tia chạm vào.', en: 'The mirror lab has three parts. Each light ray is a straight line with an **arrow showing which way the light goes**. The dashed upright line is the **normal**: the line at right angles to the mirror where the ray lands.' },
        widget: 'p7-reflection/mirror-lab',
        tasks: [
          { id: 'equal', auto: true, text: { vi: 'Ở phần 1, con kéo đèn laze tới ít nhất ba chỗ khác nhau. So sánh góc tới và góc phản xạ mỗi lần. Ngoài đời, không bao giờ chiếu laze vào mắt ai, kể cả qua gương.', en: 'Part 1: drag the laser to at least three different places. Compare the angle of incidence and the angle of reflection each time. In real life, never shine a laser into anyone\'s eyes, not even off a mirror.' } },
          { id: 'graze', auto: true, text: { vi: 'Chiếu tia gần như lướt sát mặt gương. Góc tới lúc đó lớn hay nhỏ? Góc với mặt gương thì sao?', en: 'Make the ray almost skim the mirror. Is the angle of incidence large or small then? And the angle with the mirror surface?' } },
          { id: 'rough', auto: true, text: { vi: 'Ở phần 2, con đổi sang mặt gồ ghề. Các tia phản xạ còn song song không? Tia đậm có còn góc tới bằng góc phản xạ không?', en: 'Part 2: switch to the bumpy surface. Are the reflected rays still parallel? Does the bold ray still have equal angles?' } },
          { id: 'image', auto: true, text: { vi: 'Ở phần 3, con kéo vật lại gần rồi ra xa gương. Ảnh di chuyển thế nào? So sánh hai khoảng cách.', en: 'Part 3: drag the object closer to and further from the mirror. How does the image move? Compare the two distances.' } },
          { id: 'screen', auto: true, text: { vi: 'Đặt một màn chắn đúng chỗ ảnh. Màn có hứng được ảnh không?', en: 'Put a screen exactly where the image is. Does the screen catch the image?' } }
        ],
        phet: {
          sim: 'bending-light', locale: 'vi',
          title: { vi: 'Khúc xạ ánh sáng (chỉ xem tia phản xạ)', en: 'Bending Light (look only at the reflected ray)' },
          task: { vi: 'Mở màn đầu tiên (Intro). Bật đèn laze, lấy thước đo góc đặt ở điểm tới. Đo góc giữa tia tới và pháp tuyến, rồi góc giữa tia phản xạ (tia hắt ngược lên) và pháp tuyến. Đổi góc chiếu vài lần. Tia đi xuống phía dưới là khúc xạ, con sẽ học sau.', en: 'Open the first screen (Intro). Turn on the laser and put the protractor at the point where the ray lands. Measure the angle between the incoming ray and the normal, then between the reflected ray (the one bouncing back up) and the normal. Try several angles. The ray going down into the lower material is refraction, for later.' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Mặt Trời, bóng đèn, ngọn nến tự phát sáng: đó là **nguồn sáng**. Trong không khí, ánh sáng đi theo **đường thẳng**, nên vật chắn sáng tạo ra bóng. Ta vẽ đường đi ấy bằng **tia sáng**.', en: 'The Sun, a bulb and a candle give off light of their own: they are **light sources**. In air light travels in **straight lines**, so an object that blocks light casts a shadow. We draw that path as a **light ray**.' } },
          { type: 'chain', title: { vi: 'Vì sao con nhìn thấy quyển sách?', en: 'Why can you see a book?' }, items: [
            { svg: picLampBook, alt: { vi: 'Đèn chiếu ánh sáng tới quyển sách. Quyển sách không tự phát sáng.', en: 'A lamp shines on a book. The book gives off no light of its own.' },
              text: { vi: 'Quyển sách không tự phát sáng. Ánh sáng từ đèn chiếu tới nó.', en: 'A book gives off no light of its own. Light from the lamp falls on it.' } },
            { svg: picScatter, alt: { vi: 'Mặt sách hắt ánh sáng ra nhiều hướng; một tia đi vào mắt.', en: 'The book bounces light off in many directions; one ray goes into the eye.' },
              text: { vi: 'Mặt sách hắt ánh sáng đó ra nhiều hướng. Một phần đi thẳng vào mắt con.', en: 'The book bounces that light off in many directions. Some of it goes straight into your eye.' } },
            { svg: picToEye, alt: { vi: 'Ánh sáng từ quyển sách đi vào mắt; trong bong bóng suy nghĩ là hình quyển sách.', en: 'Light from the book goes into the eye; a thought bubble shows the book.' },
              text: { vi: 'Mắt nhận ánh sáng đó và não "vẽ" ra quyển sách. Ta **nhìn thấy vật khi có ánh sáng từ vật truyền vào mắt**.', en: 'Your eye receives that light and your brain "draws" the book. We **see an object when light from it enters our eyes**.' } },
            { svg: picDark, alt: { vi: 'Phòng tối, đèn tắt. Mắt mở nhưng không thấy quyển sách; mũi tên từ mắt ra bị gạch chéo.', en: 'A dark room with the lamp off. The eye is open but cannot see the book; an arrow out of the eye is crossed out.' },
              text: { vi: 'Bằng chứng: phòng tối om thì mở to mắt cỡ nào cũng không thấy sách. Mắt chỉ nhận ánh sáng, không phát ra.', en: 'Evidence: in a pitch-dark room you cannot see the book however wide you open your eyes. The eye only receives light; it sends nothing out.' } }
          ] },
          { type: 'figure', svg: figSee,
            alt: { vi: 'Ánh sáng từ đèn chiếu tới quyển sách, sách hắt ánh sáng ra nhiều hướng, một tia vào mắt. Mũi tên từ mắt ra bị gạch chéo.', en: 'Light from a lamp falls on a book, the book bounces light many ways, one ray enters the eye. An arrow going out of the eye is crossed out.' },
            caption: { vi: 'Mũi tên luôn đi từ vật tới mắt.', en: 'The arrow always goes FROM the object TO the eye.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Mắt phát ra tia nhìn tới vật."** Người xưa từng nghĩ vậy. Nếu đúng thế, trong phòng tối ta vẫn thấy mọi thứ. Mũi tên luôn chỉ từ nguồn tới vật, rồi từ vật vào mắt.', en: '**"The eye sends out rays to things."** People long ago believed this. If it were true, we would see everything in a dark room. The arrow always points from the source to the object, then from the object into the eye.' } },
          { type: 'callout', kind: 'model', text: { vi: '**Tia sáng** là mô hình: ánh sáng thật đi thành chùm có bề rộng. Tia chỉ vẽ *hướng đi*. Laze cho chùm rất hẹp nên trông gần như một tia. Bài này coi không khí quanh gương là đồng đều.', en: 'A **light ray** is a model: real light travels as a beam with some width. A ray only shows the *direction*. A laser beam is very narrow, so it looks almost like a ray. Here the air around the mirror is taken as uniform.' } },
          { type: 'figure', svg: figLaw,
            alt: { vi: 'Tia tới màu đỏ chạm gương ở điểm tới, pháp tuyến nét đứt vuông góc với gương, tia phản xạ màu cam. Góc i và góc i phẩy đo từ pháp tuyến và bằng nhau. Góc với mặt gương vẽ bằng nét xám, kèm ghi chú "không phải i".', en: 'A red incident ray meets the mirror at the point of incidence, a dashed normal stands at right angles to the mirror, an orange reflected ray leaves. Angles i and i prime are measured from the normal and are equal. The angle with the mirror surface is grey and labelled "this is not i".' } },
          { type: 'chain', title: { vi: 'Định luật phản xạ ánh sáng', en: 'The law of reflection' }, items: [
            { svg: picNormal, alt: { vi: 'Tia tới chạm gương ở điểm tới. Pháp tuyến nét đứt dựng vuông góc với gương tại điểm đó.', en: 'An incident ray meets the mirror at the point of incidence. A dashed normal stands at right angles to the mirror there.' },
              text: { vi: 'Chỗ tia chạm gương là **điểm tới**. Tại đó dựng **pháp tuyến**: đường vuông góc với mặt gương, dùng làm "thước" đo góc.', en: 'Where the ray meets the mirror is the **point of incidence**. There we draw the **normal**: the line at right angles to the mirror, our "ruler" for angles.' } },
            { svg: picAngles, alt: { vi: 'Góc i giữa tia tới và pháp tuyến, góc i phẩy giữa tia phản xạ và pháp tuyến.', en: 'Angle i between the incident ray and the normal; angle i prime between the reflected ray and the normal.' },
              text: { vi: '**Góc tới** i: giữa tia tới và pháp tuyến. **Góc phản xạ** i\': giữa tia phản xạ và pháp tuyến (không phải mặt gương).', en: 'The **angle of incidence** i: between the incident ray and the normal. The **angle of reflection** i\': between the reflected ray and the normal (not the mirror).' } },
            { svg: picManyAngles, alt: { vi: 'Ba cặp tia ở ba góc khác nhau; mỗi cặp đối xứng qua pháp tuyến.', en: 'Three pairs of rays at three different angles; each pair is symmetrical about the normal.' },
              text: { vi: 'Kéo đèn laser tới đâu, hai góc cũng luôn bằng nhau. Chiếu vuông góc (góc tới 0°) thì tia hắt ngược đúng đường cũ.', en: 'Wherever you dragged the laser, the two angles were equal. Shine straight in (incidence 0°) and the ray bounces straight back.' } },
            { svg: picPlane, alt: { vi: 'Tia tới, pháp tuyến và tia phản xạ cùng nằm trên một tấm phẳng dựng đứng trên mặt gương.', en: 'The incident ray, the normal and the reflected ray all lie on one flat sheet standing on the mirror.' },
              text: { vi: 'Tia tới, pháp tuyến và tia phản xạ luôn nằm trên **cùng một mặt phẳng**, như cùng vẽ trên một tờ giấy.', en: 'The incident ray, the normal and the reflected ray always lie in **one flat plane**, as if drawn on one sheet of paper.' } },
            { svg: picLaw, alt: { vi: 'Tia tới và tia phản xạ đối xứng qua pháp tuyến: góc phản xạ i phẩy bằng góc tới i.', en: 'The incident and reflected rays are symmetrical about the normal: the angle of reflection i prime equals the angle of incidence i.' },
              text: { vi: '**Định luật phản xạ**: tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến; **góc phản xạ bằng góc tới**.', en: '**Law of reflection**: the reflected ray lies in the plane of the incident ray and the normal; **the angle of reflection equals the angle of incidence**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Góc tới là góc giữa tia sáng và mặt gương."** Sai, lỗi hay gặp nhất. Tia lướt sát gương: góc với mặt gương rất nhỏ, còn góc tới gần 90°. Hai góc này luôn cộng lại bằng 90°.', en: '**"The angle of incidence is between the ray and the mirror."** Wrong, the most common slip. When a ray skims the mirror, the angle with the mirror is tiny but the angle of incidence is close to 90°. The two always add up to 90°.' } },
          { type: 'check', question: { id: 'c-angle', type: 'mcq',
            prompt: { vi: 'Một tia sáng chiếu tới gương phẳng sao cho góc tạo bởi tia tới và tia phản xạ là 70°. Góc tới bằng bao nhiêu?', en: 'A light ray hits a plane mirror so the angle between the incident and reflected rays is 70°. What is the angle of incidence?' },
            options: [
              { text: { vi: '35°', en: '35°' }, correct: true, feedback: { vi: 'Góc giữa tia tới và tia phản xạ bằng tổng góc tới và góc phản xạ (hai góc bằng nhau), nên mỗi góc là 70° : 2 = 35°.', en: 'The angle between the two rays equals incidence plus reflection (which are equal), so each angle is 70° / 2 = 35°.' } },
              { text: { vi: '70°', en: '70°' }, feedback: { vi: '70° là tổng cả góc tới lẫn góc phản xạ. Vì hai góc bằng nhau, con chia đôi 70° để tìm góc tới.', en: '70° is the sum of the angles of incidence and reflection. Since they are equal, halve 70° to find the angle of incidence.' } },
              { text: { vi: '55°', en: '55°' }, feedback: { vi: '55° là góc giữa tia tới và mặt gương (90° − 35°), không phải góc tới đo từ pháp tuyến.', en: '55° is the angle with the mirror surface (90° − 35°), not the angle of incidence from the normal.' } }
            ],
            explain: { vi: 'Góc tới bằng góc phản xạ nên góc giữa hai tia gấp đôi góc tới; suy ra góc tới là 70° : 2 = 35°.', en: 'Incidence equals reflection, so the angle between the two rays is twice incidence: 70° / 2 = 35°.' } } },
          { type: 'figure', svg: figDiffuse,
            alt: { vi: 'Bên trái là mặt nhẵn, các tia tới song song hắt ra vẫn song song. Bên phải là mặt gồ ghề, mỗi chỗ có pháp tuyến riêng nên các tia hắt ra toả nhiều hướng.', en: 'Left: a smooth surface, parallel rays come off still parallel. Right: a bumpy surface, each spot has its own normal and the rays scatter.' },
            caption: { vi: 'Giấy, vải, tường, da người phóng to lên đều gồ ghề, nên chúng phản xạ khuếch tán.', en: 'Paper, cloth, walls and skin are all bumpy when magnified: they reflect diffusely.' } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Phản xạ khuếch tán không theo định luật."** Sai. Ở phần 2, tia đậm trên mặt gồ ghề vẫn có góc tới bằng góc phản xạ, đo từ pháp tuyến *ngay chỗ nó chạm*. Pháp tuyến mỗi chỗ một hướng nên tia toả ra.', en: '**"Diffuse reflection does not obey the law."** Wrong. In part 2, the bold ray on the bumpy surface still had equal angles, measured from the normal *right where it landed*. The normals point every way, so the rays spread out.' } },
          { type: 'chain', title: { vi: 'Vì sao thấy ảnh "ở sau gương"?', en: 'Why does the image seem to be "behind the mirror"?' }, items: [
            { svg: picFan, alt: { vi: 'Từ đầu mũi tên, ánh sáng toả ra nhiều hướng; hai tia tới gương bị hắt lại, một tia vào mắt.', en: 'Light spreads from the arrow tip in many directions; two rays reach the mirror and bounce off, one into the eye.' },
              text: { vi: 'Từ đầu mũi tên (vật), ánh sáng toả ra nhiều hướng. Tia nào tới gương thì bị hắt lại, theo đúng định luật.', en: 'Light spreads in many directions from the arrow tip (the object). Rays that reach the mirror bounce off, each obeying the law.' } },
            { svg: picTraceBack, alt: { vi: 'Mắt lần ngược tia phản xạ theo đường thẳng, nét đứt kéo ra phía sau gương.', en: 'The eye traces the reflected ray back in a straight line; a dashed line goes behind the mirror.' },
              text: { vi: 'Mắt và não luôn "tin" ánh sáng đi thẳng, nên lần ngược tia vào mắt theo đường thẳng, ra sau gương.', en: 'The eye and brain always "assume" light goes straight, so they trace the ray back in a straight line, to behind the mirror.' } },
            { svg: picMeet, alt: { vi: 'Hai đường kéo dài nét đứt của hai tia phản xạ gặp nhau tại đầu ảnh sau gương.', en: 'The dashed extensions of the two reflected rays meet at the tip of the image behind the mirror.' },
              text: { vi: 'Kéo dài ngược các tia phản xạ (nét đứt): chúng gặp nhau tại một điểm sau gương. Đó là **ảnh**.', en: 'Extend the reflected rays backwards (dashed): they meet at one point behind the mirror. That is the **image**.' } },
            { svg: picNoScreen, alt: { vi: 'Sau gương là lớp tráng đục. Màn đặt đúng chỗ ảnh nhưng không hứng được gì.', en: 'Behind the glass is an opaque coating. A screen placed right at the image catches nothing.' },
              text: { vi: 'Không tia sáng nào tới chỗ đó (sau gương là lớp tráng đục). Màn đặt ở đó không hứng được gì: **ảnh ảo**.', en: 'No light reaches that spot (behind the glass is an opaque coating). A screen there catches nothing: a **virtual image**.' } },
            { svg: picSymmetry, alt: { vi: 'Vật và ảnh cao bằng nhau (h), cách gương bằng nhau (d).', en: 'The object and the image are the same height (h) and the same distance from the mirror (d).' },
              text: { vi: 'Góc tới bằng góc phản xạ nên hình đối xứng qua gương: ảnh **lớn bằng vật**, **cách gương bằng vật**.', en: 'The angles are equal, so the drawing is symmetrical: the image is **the same size** and **as far behind** as the object is in front.' } }
          ] },
          { type: 'figure', svg: figImage,
            alt: { vi: 'Vật là mũi tên xanh trước gương phẳng dựng đứng. Hai tia từ đầu mũi tên tới gương và hắt ra, một tia vào mắt. Đường kéo dài nét đứt của hai tia phản xạ gặp nhau ở đầu ảnh sau gương. Ảnh nét đứt cao bằng vật; hai khoảng cách d bằng nhau.', en: 'The object is a blue arrow in front of an upright plane mirror. Two rays from its tip reflect off the mirror, one into the eye. The dashed backward extensions of the two reflected rays meet at the tip of the image behind the mirror. The dashed image is as tall as the object; the two distances d are equal.' },
            caption: { vi: 'Nét liền: đường ánh sáng đi thật. Nét đứt: đường kéo dài và ảnh ảo.', en: 'Solid lines: where light really goes. Dashed: extensions and the virtual image.' } },
          { type: 'check', question: { id: 'c-screen', type: 'mcq',
            prompt: { vi: 'Con đứng cách gương phẳng 1 m. Bạn con đứng lệch sang một bên cũng nhìn thấy ảnh của con trong gương. Với bạn ấy, ảnh của con ở đâu?', en: 'You stand 1 m from a plane mirror. A friend standing off to one side can also see your image in it. For that friend, where is your image?' },
            options: [
              { text: { vi: 'Vẫn sau gương 1 m, vì gương và con không đổi chỗ', en: 'Still 1 m behind it: you and the mirror did not move' }, correct: true, feedback: { vi: 'Vị trí ảnh do vật và gương quyết định, không do người nhìn.', en: 'The object and the mirror set the image\'s position, not the viewer.' } },
              { text: { vi: 'Lệch về phía bạn, vì bạn nhìn gương từ hướng khác', en: 'Shifted towards the friend, who looks from another side' }, feedback: { vi: 'Bạn nhìn theo hướng khác nhưng các đường kéo dài vẫn gặp nhau ở cùng một chỗ.', en: 'The friend looks along other lines, but the extended lines still meet at the same spot.' } },
              { text: { vi: 'Ngay trên mặt gương, vì ánh sáng bị hắt lại ở đó', en: 'Right on the mirror surface, where light bounces back' }, feedback: { vi: 'Mặt gương là chỗ tia đổi hướng. Ảnh nằm ở sau gương, nơi các đường kéo dài gặp nhau.', en: 'The surface is where rays turn. The image lies behind it, where the extended lines meet.' } }
            ],
            explain: { vi: 'Ai nhìn thấy ảnh cũng thấy nó ở cùng một chỗ sau gương, cách gương bằng vật.', en: 'Everyone who can see the image sees it at the same place, as far behind the mirror as the object is in front.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: trên cùng là Phản xạ ánh sáng, bốn nhánh. Một: đèn chiếu sách, ánh sáng từ sách vào mắt. Hai: gương, pháp tuyến, góc phản xạ bằng góc tới. Ba: mặt nhẵn cho tia song song, mặt gồ ghề làm tia toả ra. Bốn: vật và ảnh ảo đối xứng qua gương phẳng.', en: 'Diagram: Reflection of light at the top, four branches. One: a lamp lights a book and light goes from the book into the eye. Two: a mirror, the normal, angle of reflection equals angle of incidence. Three: a smooth surface keeps rays parallel, a bumpy one scatters them. Four: an object and its virtual image, symmetrical about a plane mirror.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picToEye, alt: { vi: 'Ánh sáng từ sách vào mắt.', en: 'Light from the book enters the eye.' },
            text: { vi: 'Ta thấy vật khi ánh sáng từ vật truyền vào mắt.', en: 'We see an object when light from it enters the eye.' } },
          { svg: picLaw, alt: { vi: 'Góc phản xạ bằng góc tới.', en: 'The angle of reflection equals the angle of incidence.' },
            text: { vi: 'Định luật: góc phản xạ bằng góc tới, cùng một mặt phẳng.', en: 'The law: reflection angle equals incidence angle, all in one plane.' } },
          { svg: picAngles, alt: { vi: 'Hai góc đo từ pháp tuyến.', en: 'Both angles are measured from the normal.' },
            text: { vi: 'Hai góc đo từ pháp tuyến, không đo từ mặt gương.', en: 'Both angles are measured from the normal, not the mirror.' } },
          { svg: picSurfaces, alt: { vi: 'Mặt nhẵn: tia phản xạ song song. Mặt gồ ghề: tia toả ra.', en: 'Smooth: reflected rays stay parallel. Bumpy: they scatter.' },
            text: { vi: 'Nhẵn: phản xạ gương. Gồ ghề: khuếch tán, từng tia vẫn đúng luật.', en: 'Smooth: specular. Bumpy: diffuse, and each ray still obeys the law.' } },
          { svg: picSymmetry, alt: { vi: 'Vật và ảnh đối xứng qua gương.', en: 'Object and image are symmetrical about the mirror.' },
            text: { vi: 'Ảnh qua gương phẳng: ảnh ảo, lớn bằng vật, cách gương bằng vật.', en: 'Plane mirror image: virtual, same size, as far behind as the object is in front.' } }
        ],
        links: [
          { lesson: 'm7-angles', note: { vi: 'Pháp tuyến vuông góc với gương, nên góc tới + góc với mặt gương = 90°. Dùng cách tính góc của bài Toán.', en: 'The normal is at right angles to the mirror, so incidence angle + angle with the mirror = 90°. Use the angle reasoning from maths.' } },
          { lesson: 'p7-friction', note: { vi: 'Như mặt bàn phóng to ở bài ma sát: trông nhẵn mà thật ra gồ ghề, nên ánh sáng bị khuếch tán.', en: 'Like the magnified table top in the friction lesson: smooth-looking surfaces are bumpy, so light scatters.' } },
          { lesson: 'p7-sound', note: { vi: 'Âm cũng phản xạ (tiếng vang). Khác biệt: ánh sáng đi qua chân không, âm thì không.', en: 'Sound reflects too (echoes). The difference: light crosses a vacuum, sound does not.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-eye-arrow', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Để giải thích vì sao nhìn thấy cái cốc trên bàn, Tuấn vẽ một mũi tên từ mắt mình tới cái cốc. Hình vẽ sai ở đâu?', en: 'To explain how he sees a cup on the table, Tuan draws an arrow from his eye to the cup. What is wrong with the drawing?' },
            options: [
              { text: { vi: 'Mũi tên phải đi từ cốc vào mắt, vì ánh sáng hắt từ cốc tới mắt', en: 'The arrow must point from cup to eye, as light reflects to eye' }, correct: true, feedback: { vi: 'Mũi tên chỉ hướng ánh sáng đi. Ánh sáng đi từ nguồn tới cốc, rồi từ cốc vào mắt Tuấn.', en: 'The arrow shows which way light travels. Light goes from the source to the cup, then from the cup into Tuan\'s eye.' } },
              { text: { vi: 'Không sai, vì mắt phải tự phát tia sáng tới cốc thì mới thấy cốc', en: 'Nothing is wrong: the eye sends out rays to the cup to see it well' }, feedback: { vi: 'Nếu mắt tự chiếu tia thì trong phòng tối ta vẫn nhìn thấy cốc. Thực tế tắt đèn là không thấy gì, dù mắt vẫn mở.', en: 'If eyes shone their own rays, we would see the cup in a dark room. In reality, lights off means you see nothing, eyes open or not.' } },
              { text: { vi: 'Cần vẽ mũi tên hai đầu vì ánh sáng đi qua lại giữa mắt và cốc', en: 'It needs two arrowheads since light goes back and forth there' }, feedback: { vi: 'Ánh sáng không đi qua lại giữa mắt và cốc. Chỉ có một chiều đúng: từ vật vào mắt.', en: 'Light does not travel back and forth between the eye and the cup. There is only one right direction: from the object into the eye.' } }
            ],
            explain: { vi: 'Ta nhìn thấy vật khi có ánh sáng từ vật vào mắt. Mũi tên trên tia sáng luôn chỉ hướng ánh sáng truyền.', en: 'Seeing = light from the object entering the eye. The arrow on a ray always shows the direction light travels.' } },

          { id: 'p-surface', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Tia sáng chiếu tới gương phẳng, hợp với mặt gương một góc 25°. Góc phản xạ bằng bao nhiêu độ?', en: 'A ray hits a plane mirror making 25° with the mirror surface. How many degrees is the angle of reflection?' },
            answer: 65, tolerance: 0, unit: { vi: '°', en: '°' },
            commonErrors: [
              { value: 25, feedback: { vi: '25° là góc với mặt gương. Góc tới và góc phản xạ đo từ pháp tuyến, tức đường vuông góc với gương.', en: '25° is the angle with the mirror. Incidence and reflection are measured from the normal, the line at right angles to the mirror.' } },
              { value: 130, feedback: { vi: '130° là góc giữa tia tới và tia phản xạ (65° + 65°). Câu hỏi chỉ hỏi góc phản xạ.', en: '130° is the angle between the incident and reflected rays (65° + 65°). The question asks only for the angle of reflection.' } },
              { value: 50, feedback: { vi: '50° là hai lần góc với mặt gương. Hãy dựng pháp tuyến rồi đo góc từ pháp tuyến.', en: '50° is twice the angle with the mirror. Draw the normal and measure from it.' } }
            ],
            wrongFeedback: { vi: 'Dựng pháp tuyến trước. Pháp tuyến hợp với mặt gương 90°, vậy tia tới hợp với pháp tuyến bao nhiêu độ?', en: 'Draw the normal first. It makes 90° with the mirror, so what angle does the ray make with the normal?' },
            explain: { vi: 'Góc tới là 90° − 25° = 65°, và góc phản xạ bằng góc tới nên cũng là 65°.', en: 'Angle of incidence = 90° − 25° = 65°. The angle of reflection equals it: 65°.' } },

          { id: 'p-turn', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Lúc đầu góc tới là 30°. Nếu con xoay đèn để góc tới tăng thêm 10° thì góc giữa tia tới và tia phản xạ thay đổi thế nào?', en: 'At first the angle of incidence is 30°. If you turn the lamp so the angle of incidence grows by 10°, how does the angle between the incident and reflected rays change?' },
            options: [
              { text: { vi: 'Tăng thêm 20°, từ 60° lên thành 80°', en: 'Grows by 20°, from 60° up to 80°' }, correct: true, feedback: { vi: 'Góc giữa hai tia = góc tới + góc phản xạ = 2 lần góc tới. Góc tới tăng 10° thì góc phản xạ cũng tăng 10°, tổng tăng 20°.', en: 'The angle between the rays = incidence + reflection = twice the incidence. Incidence up 10° means reflection up 10° too, so 20° in total.' } },
              { text: { vi: 'Tăng thêm đúng 10°, từ 60° lên 70°', en: 'Grows by 10°, from 60° to 70°' }, feedback: { vi: 'Con mới tính phần của tia tới. Tia phản xạ cũng xoay theo để góc phản xạ bằng góc tới, nên nó cũng thêm 10°.', en: 'You counted only the incident ray. The reflected ray also turns to keep the angles equal, adding another 10°.' } },
              { text: { vi: 'Giữ nguyên 60° do gương đứng yên', en: 'Stays 60° since mirror is still' }, feedback: { vi: 'Gương đứng yên nhưng tia tới đổi hướng. Trong thí nghiệm, kéo đèn là tia phản xạ xoay theo ngay.', en: 'The mirror stays put but the incident ray changes direction. In the lab, moving the laser turned the reflected ray straight away.' } }
            ],
            explain: { vi: 'Vì góc phản xạ luôn bằng góc tới, góc giữa hai tia bằng hai lần góc tới.', en: 'Since reflection always equals incidence, the angle between the two rays is twice the angle of incidence.' } },

          { id: 'p-straight', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Phòng tối, An đứng bên trái, chiếu tia đèn pin hẹp xiên vào giữa gương treo tường. Bình cầm tờ giấy để hứng tia phản xạ. Bình nên đứng ở đâu?', en: 'In a dark room, An stands on the left and shines a narrow torch beam slantwise at the middle of a wall mirror. Binh holds a sheet of paper to catch the reflected ray. Where should Binh stand?' },
            options: [
              { text: { vi: 'Bên phải, đối xứng với An qua đường vuông góc giữa gương', en: 'On the right, mirroring An across the line square to the glass' }, correct: true, feedback: { vi: 'Đường vuông góc ấy là pháp tuyến. Tia phản xạ nằm ở bên kia pháp tuyến, lệch đúng bằng tia tới.', en: 'That line is the normal. The reflected ray is on its other side, at the same angle as the incident ray.' } },
              { text: { vi: 'Ngay cạnh An, vì gương hắt tia sáng quay về phía cây đèn', en: 'Right beside An, because mirrors send rays back to the lamp' }, feedback: { vi: 'Tia chỉ quay về phía đèn khi chiếu vuông góc với gương. Ở đây An chiếu xiên.', en: 'The ray returns to the lamp only when it hits the mirror at right angles. Here An shines it slantwise.' } },
              { text: { vi: 'Phía sau gương, vì ảnh của cây đèn pin hiện ra ở đó', en: 'Behind the mirror, because the image of the lamp appears there' }, feedback: { vi: 'Ảnh ở sau gương là ảnh ảo, không có tia sáng nào đi tới đó.', en: 'The image behind the mirror is virtual; no light goes there.' } }
            ],
            explain: { vi: 'Tia chiếu xiên từ bên trái thì phản xạ sang bên phải với góc bằng nhau. Nhớ không chiếu đèn vào mắt nhau.', en: 'A ray slanting in from the left reflects to the right at an equal angle. Never shine a light into anyone\'s eyes.' } },

          { id: 'p-diffuse-law', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Hai tia song song chiếu xuống giấy nhám. Giấy gồ ghề nên góc tới ở A là 20°, ở B là 45°. Lan ghi cả hai góc phản xạ là 20°. Lan sai ở đâu?', en: 'Two parallel rays hit rough paper. The surface is bumpy, so the angle of incidence is 20° at A and 45° at B. Lan writes 20° for both angles of reflection. What is wrong?' },
            options: [
              { text: { vi: 'Ở B góc phản xạ phải là 45°, theo góc tới ngay tại B', en: 'At B the reflection must be 45°, from the incidence at B' }, correct: true, feedback: { vi: 'Mỗi chỗ có pháp tuyến riêng, và ở chỗ nào hai góc cũng bằng nhau.', en: 'Each spot has its own normal, and the two angles are equal at every spot.' } },
              { text: { vi: 'Ở A góc phản xạ cũng là 45°, vì phải lấy góc tới lớn hơn', en: 'At A the reflection is 45° too, as the larger angle is used' }, feedback: { vi: 'Không lấy góc của chỗ này cho chỗ kia. Ở A góc tới là 20° nên góc phản xạ là 20°.', en: 'One spot\'s angle is not used for another. At A the incidence is 20°, so the reflection is 20°.' } },
              { text: { vi: 'Cả A và B đều sai, vì giấy nhám không theo định luật', en: 'Both A and B are wrong: rough paper does not obey the law' }, feedback: { vi: 'Từng tia trên giấy nhám vẫn đúng định luật. Lan ghi đúng ở A.', en: 'Every ray on rough paper still obeys the law. Lan is right at A.' } }
            ],
            explain: { vi: 'Tia tới song song nhưng góc phản xạ mỗi chỗ một khác, nên ánh sáng toả ra nhiều hướng.', en: 'The incoming rays are parallel but the reflection angles differ from spot to spot, so the light spreads out.' } },

          { id: 'p-mirror-point', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một bóng đèn nhỏ S đặt trước gương phẳng, cách gương 4 ô vuông (1 ô = 10 cm). Khoảng cách từ S tới ảnh S\' của nó là bao nhiêu ô?', en: 'A small lamp S stands in front of a plane mirror, 4 grid squares away (1 square = 10 cm). How many squares is it from S to its image S\'?' },
            answer: 8, tolerance: 0, unit: { vi: 'ô', en: 'squares' },
            commonErrors: [
              { value: 4, feedback: { vi: '4 ô chỉ là khoảng cách từ S tới gương. Ảnh nằm sau gương, cũng cách gương 4 ô, nên phải cộng cả hai đoạn.', en: '4 squares is only the distance from S to the mirror. The image is behind the mirror, also 4 squares from it, so add both stretches.' } },
              { value: 0, feedback: { vi: 'Ảnh không nằm ngay trên gương. Ảnh ảo nằm sau gương, cách gương đúng bằng khoảng cách từ vật tới gương.', en: 'The image is not on the mirror itself. The virtual image sits behind it, as far behind as the object is in front.' } },
              { value: 16, feedback: { vi: '16 là nhân đôi một lần quá nhiều. Mỗi bên gương có 4 ô, cộng lại là 8.', en: '16 doubles one time too many. Each side of the mirror has 4 squares; together that is 8.' } }
            ],
            wrongFeedback: { vi: 'S cách gương 4 ô, ảnh S\' đối xứng nên nằm sau gương cũng 4 ô. Cộng hai đoạn lại.', en: 'S is 4 squares from the mirror; S\' is symmetric so it lies 4 squares behind it. Add the two stretches.' },
            explain: { vi: 'S\' nằm sau gương, cách gương 4 ô, nên SS\' = 4 + 4 = 8 ô (80 cm). Để vẽ, con hạ đường vuông góc từ S xuống gương rồi kéo dài thêm đúng một đoạn như thế ra sau gương, ta được S\'. Nối S\' với mắt thì chỗ đường nối cắt gương là điểm tới của tia phản xạ.', en: 'S\' is behind the mirror, 4 squares from it, so SS\' = 4 + 4 = 8 squares (80 cm). To draw it: drop a perpendicular from S to the mirror and extend it by the same length behind the mirror; that is S\'. Join S\' to the eye: where that line crosses the mirror is the point where the reflected ray leaves.' } },

          { id: 'p-image-facts', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi câu sau về ảnh của một vật qua gương phẳng là đúng hay sai?', en: 'Is each statement about the image of an object in a plane mirror true or false?' },
            buckets: [ { id: 'yes', label: { vi: 'Đúng', en: 'True' } }, { id: 'no', label: { vi: 'Sai', en: 'False' } } ],
            items: [
              { text: { vi: 'Ảnh là ảnh ảo', en: 'The image is virtual' }, bucket: 'yes', feedback: { vi: 'Chỉ các đường kéo dài gặp nhau ở chỗ ảnh, ánh sáng không thật sự tới đó.', en: 'Only the extended lines meet at the image; light does not really get there.' } },
              { text: { vi: 'Ảnh hứng được trên màn chắn đặt sau gương', en: 'The image can be caught on a screen behind the mirror' }, bucket: 'no', feedback: { vi: 'Màn chắn đặt ở chỗ ảnh không hiện ảnh của vật, vì không có ánh sáng từ vật đi ra sau gương.', en: 'A screen at the image shows no image of the object, since no light from the object goes behind the mirror.' } },
              { text: { vi: 'Ảnh lớn bằng vật', en: 'The image is the same size as the object' }, bucket: 'yes', feedback: { vi: 'Hình đối xứng qua gương nên đầu và chân của ảnh cách nhau đúng như của vật.', en: 'The drawing is symmetrical about the mirror, so the image is exactly as tall as the object.' } },
              { text: { vi: 'Ảnh nằm ngay trên mặt gương', en: 'The image lies on the surface of the mirror' }, bucket: 'no', feedback: { vi: 'Ảnh nằm sau gương, cách gương đúng bằng vật cách gương. Trong thí nghiệm, kéo vật ra xa là ảnh lùi sâu vào sau gương.', en: 'The image is behind the mirror, as far behind as the object is in front. In the lab, moving the object away pushed the image deeper behind the mirror.' } },
              { text: { vi: 'Khoảng cách từ ảnh tới gương bằng khoảng cách từ vật tới gương', en: 'The image is as far from the mirror as the object is' }, bucket: 'yes', feedback: { vi: 'Giống như hai số đo khoảng cách luôn bằng nhau ở phần 3 của thí nghiệm.', en: 'Just like the two distance readings that always matched in part 3 of the lab.' } },
              { text: { vi: 'Vật ra xa gương thì ảnh nhỏ lại', en: 'When the object moves away, its image gets smaller' }, bucket: 'no', feedback: { vi: 'Ảnh vẫn lớn bằng vật. Nó chỉ *trông* nhỏ hơn vì ở xa mắt hơn, giống như mọi vật ở xa.', en: 'The image stays the same size as the object. It only *looks* smaller because it is further from your eye, like anything far away.' } }
            ],
            explain: { vi: 'Ảnh qua gương phẳng là ảnh ảo, lớn bằng vật và đối xứng với vật qua mặt gương.', en: 'Image in a plane mirror: virtual, same size, and the mirror image of the object across the mirror surface.' } },

          { id: 'p-step', type: 'numeric', kind: 'what-if',
            prompt: { vi: 'Con đứng cách gương phẳng 2,5 m, rồi bước lại gần gương thêm 0,6 m. Bây giờ con cách ảnh của mình bao nhiêu mét?', en: 'You stand 2.5 m from a plane mirror, then step 0.6 m closer. How many metres are you from your image now?' },
            answer: 3.8, tolerance: 0.01, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 1.9, feedback: { vi: '1,9 m là khoảng cách từ con tới gương. Còn phải cộng đoạn từ gương tới ảnh.', en: '1.9 m is from you to the mirror. Add the stretch from the mirror to the image.' } },
              { value: 5, feedback: { vi: '5 m là lúc chưa bước. Con lại gần thì ảnh cũng lại gần gương.', en: '5 m was before the step. As you move closer, so does your image.' } },
              { value: 4.4, feedback: { vi: 'Con mới trừ 0,6 m một lần. Ảnh cũng tiến lại 0,6 m nên phải trừ hai lần.', en: 'You subtracted 0.6 m only once. The image moved 0.6 m too, so subtract it twice.' } }
            ],
            wrongFeedback: { vi: 'Hãy tính khoảng cách từ con tới gương sau khi bước, rồi nhớ ảnh ở sau gương cũng xa đúng bằng thế.', en: 'Work out you-to-mirror after the step, then remember the image is just as far behind.' },
            explain: { vi: 'Con còn cách gương 2,5 − 0,6 = 1,9 m, ảnh cũng cách gương 1,9 m, nên cách nhau 3,8 m.', en: 'You are 2.5 − 0.6 = 1.9 m from the mirror and so is the image, so you are 3.8 m apart.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Gương và sự phản xạ có mặt ở khắp nơi, từ phòng tắm, xe cộ đến mặt đường lúc mưa đêm. Định luật phản xạ giải thích được hết.', en: 'Mirrors and reflection are everywhere: the bathroom, vehicles, a road on a rainy night. The law of reflection explains them all.' },
        questions: [
          { id: 'a-full', type: 'mcq', kind: 'real-world',
            figure: { svg: figFull, alt: { vi: 'Một người đứng trước gương dựng đứng. Một tia từ đỉnh đầu và một tia từ bàn chân phản xạ trên gương vào mắt.', en: 'A person stands in front of an upright mirror. A ray from the top of the head and one from the feet reflect off the mirror into the eye.' } },
            prompt: { vi: 'Bố cao 1,7 m muốn treo gương để soi được từ đầu tới chân. Gương phải cao ít nhất bao nhiêu?', en: 'Dad is 1.7 m tall and wants a mirror to see himself from head to toe. How tall must it be at least?' },
            options: [
              { text: { vi: 'Khoảng 0,85 m (nửa chiều cao), dù đứng gần hay đứng xa gương', en: 'About 0.85 m (half his height), whether standing near or far' }, correct: true, feedback: { vi: 'Tia từ chân tới mắt phản xạ ở điểm giữa chân và mắt; tia từ đỉnh đầu phản xạ ở điểm giữa đầu và mắt. Hai điểm đó cách nhau nửa chiều cao người, dù đứng ở đâu.', en: 'The ray from the feet to the eye reflects halfway between feet and eye; the ray from the head reflects halfway between head and eye. Those points are half his height apart, wherever he stands.' } },
              { text: { vi: 'Ít nhất 1,7 m, vì ảnh qua gương cao bằng vật nên gương phải bằng người', en: 'At least 1.7 m, since the image equals the person so must the glass' }, feedback: { vi: 'Ảnh cao 1,7 m thật, nhưng ảnh ở xa mắt gấp đôi khoảng cách từ mắt tới gương. Các tia vào mắt chỉ cần một mảnh gương bằng nửa chiều cao.', en: 'The image is 1.7 m tall, but it is twice as far from the eye as the mirror is. The rays reaching the eye only need a strip of mirror half that height.' } },
              { text: { vi: 'Tuỳ vị trí, càng lùi xa gương thì chỉ cần mảnh gương càng nhỏ cũng đủ', en: 'It depends: stepping further back lets a much smaller mirror show all' }, feedback: { vi: 'Lùi ra xa thì ảnh lùi theo, hai hiệu ứng bù nhau đúng hết. Con có thể thử bằng nhiệm vụ ở nhà, vì dấu băng dính trên gương không phải dời đi.', en: 'Step back and the image steps back too; the two effects cancel exactly. Try it with the mission at home: the tape marks on the mirror do not need moving.' } }
            ],
            explain: { vi: 'Nhờ góc tới bằng góc phản xạ, mỗi tia vào mắt chạm gương ở điểm "chính giữa". Kết quả là chỉ cần gương cao bằng nửa người.', en: 'Because the angles are equal, each ray to the eye lands on the mirror at the "halfway" point. Result: the mirror only needs to be half your height.' } },

          { id: 'a-ambulance', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở nhiều nước, chữ AMBULANCE (xe cứu thương) ở đầu xe được viết ngược như trong gương. Vì sao?', en: 'In many countries the word AMBULANCE on the front of the vehicle is written reversed, as in a mirror. Why?' },
            options: [
              { text: { vi: 'Để tài xế xe trước nhìn qua gương chiếu hậu thấy chữ xuôi và nhường đường', en: 'So drivers ahead read it normally in their rear-view mirror and give way' }, correct: true, feedback: { vi: 'Giống như áp tờ giấy còn ướt mực lên kính: chữ in sang bị ngược. Gương cũng đảo chiều trước – sau, nên chữ viết ngược trông thành xuôi trong gương.', en: 'It is like pressing a sheet of wet ink onto glass: the print comes out reversed. A mirror also reverses front and back, so reversed writing looks normal in the mirror.' } },
              { text: { vi: 'Chỉ để dòng chữ trông khác lạ, dễ gây chú ý hơn trên đường phố chứ không vì gương', en: 'Just to make the lettering look unusual on the road, with nothing to do with mirrors' }, feedback: { vi: 'Nếu chỉ cần lạ mắt thì có nhiều cách khác. Chữ được viết ngược đúng kiểu ảnh trong gương vì người phía trước thường nhìn thấy xe phía sau qua gương chiếu hậu.', en: 'There are many other ways to stand out. It is reversed exactly like a mirror image because people ahead usually see vehicles behind them in a mirror.' } },
              { text: { vi: 'Vì gương chiếu hậu lộn ngược trên dưới nên phải viết ngược để chữ đứng', en: 'Because mirrors flip top and bottom, so letters are flipped to stand' }, feedback: { vi: 'Gương phẳng không lộn ngược trên – dưới, vì đầu con vẫn ở trên trong ảnh. Thứ bị đảo là chiều trước – sau, theo hướng vuông góc với mặt gương.', en: 'A plane mirror does not flip top and bottom: your head is still on top in the image. What is reversed is front and back, along the direction at right angles to the mirror.' } }
            ],
            explain: { vi: 'Ta hay nói gương "đổi trái – phải", nhưng chính xác hơn là gương đảo trước – sau. Khi ta quay người lại để so sánh với ảnh, trái và phải mới có vẻ bị đổi.', en: 'People say a mirror "swaps left and right", but more exactly it reverses front and back. Left and right only seem swapped when we turn around in our heads to compare ourselves with the image.' } },

          { id: 'p7-ref-apply-corner-mirror', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở góc hành lang chữ L, người ta đặt một gương phẳng nghiêng 45° để thấy người đi tới từ nhánh bên kia. Vì sao chọn góc nghiêng 45°?', en: 'At the corner of an L-shaped hallway, a flat mirror is tilted at 45° so you can see people coming from the other corridor. Why choose 45°?' },
            figure: { svg: picCorner,
              alt: { vi: 'Sơ đồ hành lang chữ L nhìn từ trên xuống, ở góc có gương phẳng đặt nghiêng, một tia sáng đi tới gương rồi sang nhánh kia.', en: 'An L-shaped corridor from above with a tilted flat mirror at the corner; a light ray reaches the mirror and goes down the other corridor.' } },
            options: [
              { text: { vi: 'Góc tới và góc phản xạ đều 45° nên tia đổi hướng đúng 90°', en: 'Incidence and reflection are both 45°, so the ray turns 90°' }, correct: true, feedback: { vi: 'Tia sáng đi dọc một nhánh có góc tới i = 45°, góc phản xạ i\' = 45°, nên đổi hướng 45° + 45° = 90° sang nhánh kia.', en: 'A ray along one corridor hits the mirror at i = 45° and reflects at i\' = 45°, turning 45° + 45° = 90° into the other corridor.' } },
              { text: { vi: 'Chỉ khi đặt nghiêng 45° thì gương phẳng mới phản xạ ánh sáng', en: 'A flat mirror reflects light only when it is tilted at 45°' }, feedback: { vi: 'Gương phẳng phản xạ ánh sáng ở mọi góc tới. Góc 45° được chọn cho hợp với góc vuông của hành lang.', en: 'A flat mirror reflects at any angle of incidence. 45° is chosen to suit the right-angled corner.' } },
              { text: { vi: 'Khi đặt nghiêng 45° thì ảnh trong gương to hơn nên dễ nhìn', en: 'At a 45° tilt the image in the mirror is larger and clearer' }, feedback: { vi: 'Ảnh qua gương phẳng luôn lớn bằng vật, dù gương nghiêng góc nào.', en: 'The image in a flat mirror is always the same size as the object, whatever the tilt.' } }
            ],
            explain: { vi: 'Gương phẳng nghiêng 45° tạo góc tới i = 45° và góc phản xạ i\' = 45°, đổi hướng tia sáng đúng 90° (cùng nguyên lí kính tiềm vọng).', en: 'A flat mirror tilted at 45° gives i = 45° and i\' = 45°, turning the light ray by exactly 90° (just like a periscope).' } },

          { id: 'a-wet-road', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Đêm mưa, mặt đường phủ một lớp nước phẳng. Người lái xe thấy đường phía trước tối hẳn, vạch kẻ khó nhìn, còn đèn xe ngược chiều thì loá mắt hơn. Vì sao?', en: 'On a rainy night a flat film of water covers the road. The road ahead looks dark, the lane markings are hard to see, and oncoming headlights dazzle more. Why?' },
            options: [
              { text: { vi: 'Mặt đường ướt nhẵn phản xạ gương: đèn mình hắt đi trước, đèn đối diện hắt vào mắt', en: 'Wet asphalt acts like a mirror: your beams bounce ahead, oncoming ones hit your eyes' }, correct: true, feedback: { vi: 'Đường khô gồ ghề nên khuếch tán, một phần ánh đèn quay về mắt người lái. Đường ướt phẳng thì phản xạ gương: tia đèn chiếu xiên xuống sẽ hắt xiên lên phía trước, không quay lại.', en: 'A dry road is bumpy, so it scatters light and some returns to the driver. A wet, flat road reflects like a mirror: a headlight ray slanting down bounces up and forward, not back.' } },
              { text: { vi: 'Lớp nước trên đường hút hết ánh sáng đèn xe, còn mắt người lái thì nhạy hơn khi trời mưa', en: 'Water on the road absorbs all headlight beams while drivers\' eyes grow far more sensitive' }, feedback: { vi: 'Nếu nước hút hết ánh sáng thì đèn xe đối diện đã không loá hơn. Ánh sáng không mất đi, nó bị hắt đi theo một hướng khác.', en: 'If water swallowed the light, oncoming headlights would not dazzle more. The light is not lost; it is bounced off in another direction.' } },
              { text: { vi: 'Hạt mưa làm đèn xe mình yếu đi và phóng to ánh sáng đèn xe đi ngược chiều', en: 'Rain weakens your headlights while raindrops magnify oncoming headlight glare' }, feedback: { vi: 'Đèn vẫn sáng như cũ. Thứ thay đổi là mặt đường: từ gồ ghề (khuếch tán) thành nhẵn (phản xạ gương).', en: 'The lamps are as bright as before. What changes is the road: from bumpy (diffuse) to smooth (specular).' } }
            ],
            explain: { vi: 'Cùng một định luật phản xạ, nhưng bề mặt nhẵn hay gồ ghề quyết định ánh sáng đi về đâu. Vì thế đêm mưa phải đi chậm và cẩn thận hơn.', en: 'The same law of reflection, but whether the surface is smooth or bumpy decides where the light goes. That is why you must drive slower and more carefully on rainy nights.' } }
        ],
        mission: { vi: 'Con đứng trước gương soi trong nhà tắm và nhờ người lớn dán hai mẩu băng dính lên mặt gương, một mẩu ở chỗ con thấy đỉnh đầu, một mẩu ở chỗ con thấy cằm. Hãy đo khoảng cách giữa hai mẩu băng dính và so với chiều dài khuôn mặt con. Sau đó lùi ra xa hai bước. Đỉnh đầu và cằm trong gương còn nằm đúng ở hai mẩu băng dính không?', en: 'Stand in front of the bathroom mirror. Ask an adult to stick two bits of tape on the glass: one where you see the top of your head, one where you see your chin. Measure the gap between the tapes and compare it with the length of your face. Now take two steps back: are the top of your head and your chin still at the two tapes?' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'see', front: { vi: 'Khi nào ta nhìn thấy một vật không tự phát sáng, như quyển sách?', en: 'When do we see an object that gives off no light, such as a book?' },
            back: { vi: 'Khi ánh sáng (từ một nguồn sáng) chiếu tới vật, bị vật hắt lại và truyền vào mắt ta.', en: 'When light (from a light source) falls on it, bounces off it and travels into our eyes.' } },
          { id: 'eye-myth', front: { vi: 'Câu sau đúng hay sai? "Mắt phát ra tia nhìn tới vật." Hãy nêu bằng chứng.', en: 'True or false: "The eye sends out rays to objects." Give evidence.' },
            back: { vi: 'Sai. Trong phòng tối om, mở mắt vẫn không thấy gì. Mắt chỉ nhận ánh sáng từ vật.', en: 'False. In a pitch-dark room you see nothing with open eyes. The eye only receives light from objects.' } },
          { id: 'normal', front: { vi: 'Pháp tuyến là gì, và vì sao cần nó?', en: 'What is the normal, and why do we need it?' },
            back: { vi: 'Đường vuông góc với mặt gương tại điểm tới. Góc tới và góc phản xạ đều đo từ nó.', en: 'The line at right angles to the mirror at the point of incidence. Both angles are measured from it.' } },
          { id: 'law', front: { vi: 'Phát biểu định luật phản xạ ánh sáng.', en: 'State the law of reflection.' },
            back: { vi: 'Tia phản xạ nằm trong mặt phẳng chứa tia tới và pháp tuyến tại điểm tới; góc phản xạ bằng góc tới.', en: 'The reflected ray lies in the plane of the incident ray and the normal at the point of incidence; the angle of reflection equals the angle of incidence.' },
            figure: { svg: figLaw, alt: { vi: 'Tia tới, pháp tuyến, tia phản xạ và hai góc bằng nhau.', en: 'Incident ray, normal, reflected ray and the two equal angles.' } } },
          { id: 'from-surface', front: { vi: 'Tia sáng hợp với mặt gương 40°. Góc tới bằng bao nhiêu? Vì sao?', en: 'A ray makes 40° with the mirror surface. What is the angle of incidence? Why?' },
            back: { vi: '50°. Góc tới đo từ pháp tuyến, mà pháp tuyến vuông góc với gương, nên góc tới là 90° − 40° = 50°.', en: '50°. The angle of incidence is measured from the normal, which is at right angles to the mirror: 90° − 40° = 50°.' } },
          { id: 'diffuse', front: { vi: 'Vì sao giấy trắng không cho ảnh như gương? Giấy có "phá" định luật phản xạ không?', en: 'Why does white paper not form an image like a mirror? Does paper "break" the law of reflection?' },
            back: { vi: 'Mặt giấy gồ ghề, pháp tuyến mỗi chỗ một hướng nên tia toả mọi hướng (khuếch tán). Từng tia vẫn theo định luật.', en: 'Paper is bumpy, with normals pointing every way, so rays scatter (diffuse). Each ray still obeys the law.' } },
          { id: 'image', front: { vi: 'Nêu ba đặc điểm của ảnh qua gương phẳng.', en: 'Give three features of the image in a plane mirror.' },
            back: { vi: 'Ảnh ảo (không hứng được trên màn), lớn bằng vật, cách gương bằng khoảng cách từ vật tới gương.', en: 'Virtual (cannot be caught on a screen), same size as the object, as far behind the mirror as the object is in front.' },
            figure: { svg: figImage, alt: { vi: 'Dựng ảnh qua gương phẳng bằng hai tia phản xạ kéo dài.', en: 'Finding the image in a plane mirror with two extended reflected rays.' } } },
          { id: 'virtual-why', front: { vi: 'Vì sao ảnh qua gương phẳng gọi là ảnh ảo?', en: 'Why is the image in a plane mirror called virtual?' },
            back: { vi: 'Không có ánh sáng nào thật sự tới chỗ ảnh. Chỉ các đường kéo dài của tia phản xạ gặp nhau ở đó, nên màn chắn không hứng được.', en: 'No light really reaches the image; only the backward extensions of the reflected rays meet there, so a screen catches nothing.' } },
          { id: 'front-back', front: { vi: 'Gương phẳng thật ra đảo chiều nào của vật? Cho một ví dụ trong đời sống.', en: 'Which direction does a plane mirror really reverse? Give an everyday example.' },
            back: { vi: 'Gương đảo chiều trước – sau (vuông góc với gương), chứ không đảo trên – dưới. Ví dụ, chữ AMBULANCE viết ngược để đọc được qua gương chiếu hậu.', en: 'Front and back (at right angles to the mirror), not top and bottom. Example: AMBULANCE written reversed so it reads correctly in a rear-view mirror.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-reflection", {
 "figures": {
  "p-eye-arrow": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"104\" cy=\"40\" r=\"14\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><rect x=\"80\" y=\"114\" width=\"48\" height=\"58\" rx=\"6\" fill=\"#60a5fa\" stroke=\"#1e40af\" stroke-width=\"2\"/><line x1=\"40\" y1=\"172\" x2=\"176\" y2=\"172\" stroke=\"#92400e\" stroke-width=\"4\"/><ellipse cx=\"316\" cy=\"126\" rx=\"28\" ry=\"16\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"308\" cy=\"126\" r=\"8\" fill=\"#1e293b\"/><line x1=\"282\" y1=\"126\" x2=\"146\" y2=\"133.6\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"138,134 145.8,130 146.2,137.2\" fill=\"#ea580c\"/><circle cx=\"212\" cy=\"88\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"212\" y=\"96\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cốc dưới đèn sáng, mắt Tuấn có mũi tên ngược từ mắt tới cốc kèm dấu hỏi.",
    "en": "A cup under a lit bulb, with an arrow drawn from Tuan's eye to the cup and a question mark."
   }
  },
  "p-surface": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"36\" y1=\"166\" x2=\"364\" y2=\"166\" stroke=\"#0284c7\" stroke-width=\"5\"/><line x1=\"200\" y1=\"166\" x2=\"200\" y2=\"28\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"M200,154 L188,154 L188,166\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"68.6\" y1=\"104.7\" x2=\"192.8\" y2=\"162.6\" stroke=\"#eab308\" stroke-width=\"3\"/><polygon points=\"200,166 191.2,165.9 194.3,159.4\" fill=\"#eab308\"/><line x1=\"200\" y1=\"166\" x2=\"324.2\" y2=\"108.1\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"331.4,104.7 325.7,111.3 322.6,104.8\" fill=\"#ea580c\"/><path d=\"M149.2,142.3 A56,56 0 0 0 144,166\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M239.9,147.4 A44,44 0 0 0 200,122\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"116\" y=\"156\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">25°</text><text x=\"244\" y=\"118\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">i' = ?°</text><text x=\"200\" y=\"22\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">N</text><text x=\"200\" y=\"192\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">I</text><text x=\"62.599999999999994\" y=\"98.7\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#b45309\">S</text><text x=\"337.4\" y=\"98.7\" text-anchor=\"start\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">R</text></svg>",
   "alt": {
    "vi": "Gương phẳng ngang, pháp tuyến IN, tia tới SI hợp mặt gương 25 độ, góc phản xạ ghi ?.",
    "en": "Flat horizontal mirror, normal IN, incident ray SI at 25° to mirror, reflected angle marked ?."
   }
  },
  "p-turn": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"60\" y1=\"176\" x2=\"340\" y2=\"176\" stroke=\"#334155\" stroke-width=\"4\"/><line x1=\"200\" y1=\"176\" x2=\"200\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"140\" y1=\"72\" x2=\"200\" y2=\"176\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"123\" y1=\"84\" x2=\"200\" y2=\"176\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><path d=\"M150,86 A95,95 0 0,0 136,96\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"108\" y=\"80\" text-anchor=\"end\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">+10°</text><text x=\"180\" y=\"106\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">30°</text><line x1=\"200\" y1=\"176\" x2=\"264.3\" y2=\"99.4\" stroke=\"#16a34a\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"96\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Góc mới: ?</text><text class=\"en\" x=\"328\" y=\"120\" text-anchor=\"middle\" font-size=\"18\" fill=\"#166534\">New angle: ?</text></g></svg>",
   "alt": {
    "vi": "Tia tới góc 30 độ xoay tăng thêm 10 độ kèm dấu hỏi góc giữa hai tia.",
    "en": "Incident ray at 30° incidence rotated by +10° with ? for the angle between incident and reflected rays."
   }
  },
  "p-straight": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"84\" y=\"26\" width=\"232\" height=\"8\" fill=\"#cbd5e1\"/><line x1=\"92\" y1=\"28\" x2=\"100\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"106\" y1=\"28\" x2=\"114\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"120\" y1=\"28\" x2=\"128\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"134\" y1=\"28\" x2=\"142\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"148\" y1=\"28\" x2=\"156\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"162\" y1=\"28\" x2=\"170\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"176\" y1=\"28\" x2=\"184\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"190\" y1=\"28\" x2=\"198\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"204\" y1=\"28\" x2=\"212\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"218\" y1=\"28\" x2=\"226\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"232\" y1=\"28\" x2=\"240\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"246\" y1=\"28\" x2=\"254\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"260\" y1=\"28\" x2=\"268\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"274\" y1=\"28\" x2=\"282\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"288\" y1=\"28\" x2=\"296\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"302\" y1=\"28\" x2=\"310\" y2=\"18\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"84\" y1=\"34\" x2=\"316\" y2=\"34\" stroke=\"#0f172a\" stroke-width=\"4\"/><line x1=\"86\" y1=\"148\" x2=\"193.6\" y2=\"40.4\" stroke=\"#dc2626\" stroke-width=\"4\"/><polygon points=\"200,34 196.8,44.9 189.1,37.2\" fill=\"#dc2626\"/><rect x=\"68\" y=\"146\" width=\"26\" height=\"12\" rx=\"3\" fill=\"#1e293b\" transform=\"rotate(-45 81 152)\"/><ellipse cx=\"66\" cy=\"176\" rx=\"24\" ry=\"12\" fill=\"#60a5fa\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"66\" cy=\"176\" r=\"10\" fill=\"#fcd9b6\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"130\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"200\" y=\"138\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text x=\"66\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">An</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"354\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Gương</text><text class=\"en\" x=\"354\" y=\"81\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Mirror</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"290\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Bình đứng ở đâu?</text><text class=\"en\" x=\"290\" y=\"207\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Where is Binh?</text></g></svg>",
   "alt": {
    "vi": "Hình nhìn từ trên xuống: gương treo tường, An ở bên trái chiếu tia đèn pin xiên vào giữa gương, dấu hỏi về chỗ Bình đứng.",
    "en": "Seen from above: a wall mirror, An on the left shining a torch ray slantwise at its middle, and a question mark for where Binh stands."
   }
  },
  "p-step": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"24\" x2=\"200\" y2=\"178\" stroke=\"#0284c7\" stroke-width=\"5\"/><line x1=\"24\" y1=\"178\" x2=\"376\" y2=\"178\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"100\" r=\"14\" fill=\"#fde68a\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"80\" y1=\"114\" x2=\"80\" y2=\"154\" stroke=\"#2563eb\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M68,176 L80,154 L92,176\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"4\"/><circle cx=\"320\" cy=\"100\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><line x1=\"320\" y1=\"114\" x2=\"320\" y2=\"154\" stroke=\"#94a3b8\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M308,176 L320,154 L332,176\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"4\"/><line x1=\"100\" y1=\"80\" x2=\"136\" y2=\"80\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"144,80 134,85 134,75\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"104\" y=\"34\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">bước 0,6 m</text><text class=\"en\" x=\"104\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">step 0.6 m</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ban đầu: 2,5 m</text><text class=\"en\" x=\"96\" y=\"223\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">At first: 2.5 m</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">Tới ảnh: ? m</text><text class=\"en\" x=\"300\" y=\"223\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ea580c\">To image: ? m</text></g></svg>",
   "alt": {
    "vi": "Một bạn đứng cách gương phẳng 2,5 m, bước lại gần 0,6 m; sau gương là ảnh vẽ nét nhạt, khoảng cách tới ảnh ghi dấu hỏi.",
    "en": "A student 2.5 m from a flat mirror steps 0.6 m closer; a pale image stands behind the mirror, its distance marked with a question mark."
   }
  }
 },
 "cards": {
  "normal": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"162\" x2=\"360\" y2=\"162\" stroke=\"#0284c7\" stroke-width=\"5\"/><line x1=\"200\" y1=\"162\" x2=\"200\" y2=\"28\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><line x1=\"109.5\" y1=\"71.5\" x2=\"194.3\" y2=\"156.3\" stroke=\"#eab308\" stroke-width=\"3\"/><polygon points=\"200,162 191.8,158.9 196.9,153.8\" fill=\"#eab308\"/><line x1=\"200\" y1=\"162\" x2=\"284.8\" y2=\"77.2\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"290.5,71.5 287.4,79.7 282.3,74.6\" fill=\"#ea580c\"/><path d=\"M200,116 A46,46 0 0 0 167.5,129.5\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><path d=\"M232.5,129.5 A46,46 0 0 0 200,116\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><text x=\"172\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#2563eb\">i</text><text x=\"228\" y=\"108\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#dc2626\">i'</text><text x=\"200\" y=\"196\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#1e293b\">i = i'</text><text x=\"200\" y=\"22\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">N</text></svg>",
   "alt": {
    "vi": "Gương phẳng, pháp tuyến IN, tia tới SI và tia phản xạ IR đối xứng với i = i'.",
    "en": "Flat mirror with normal IN and symmetric incident and reflected rays showing i = i'."
   }
  },
  "diffuse": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"210\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"26\" y1=\"138\" x2=\"174\" y2=\"138\" stroke=\"#0284c7\" stroke-width=\"4\"/><line x1=\"36\" y1=\"74\" x2=\"68.9\" y2=\"128.9\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"72,134 66.6,130.2 71.2,127.5\" fill=\"#eab308\"/><line x1=\"72\" y1=\"134\" x2=\"104.9\" y2=\"79.1\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"108,74 107.2,80.5 102.6,77.8\" fill=\"#ea580c\"/><line x1=\"86\" y1=\"74\" x2=\"118.9\" y2=\"128.9\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"122,134 116.6,130.2 121.2,127.5\" fill=\"#eab308\"/><line x1=\"122\" y1=\"134\" x2=\"154.9\" y2=\"79.1\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"158,74 157.2,80.5 152.6,77.8\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Phản xạ gương</text><text class=\"en\" x=\"100\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Specular</text></g><polyline points=\"226,138 244,128 264,142 288,126 312,140 338,128 368,138\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"4\"/><line x1=\"242\" y1=\"72\" x2=\"263.8\" y2=\"128.4\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"266,134 261.3,129.4 266.4,127.4\" fill=\"#eab308\"/><line x1=\"266\" y1=\"134\" x2=\"242.7\" y2=\"87.4\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"240,82 245.1,86.2 240.3,88.6\" fill=\"#ea580c\"/><line x1=\"292\" y1=\"72\" x2=\"312\" y2=\"128.3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"314,134 309.4,129.2 314.5,127.4\" fill=\"#eab308\"/><line x1=\"314\" y1=\"134\" x2=\"361.2\" y2=\"97.7\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"366,94 362.9,99.8 359.6,95.5\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Khuếch tán</text><text class=\"en\" x=\"300\" y=\"198\" text-anchor=\"middle\" font-size=\"18\" fill=\"#92400e\">Diffuse</text></g></svg>",
   "alt": {
    "vi": "Trái: phản xạ gương hắt tia song song; phải: phản xạ khuếch tán hắt nhiều hướng.",
    "en": "Left: specular reflection keeps rays parallel; right: diffuse reflection scatters rays in many directions."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-reflect-type-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi hiện tượng đời sống vào đúng kiểu phản xạ ánh sáng: Phản xạ gương hay Phản xạ khuếch tán.",
     "en": "Sort each everyday example into Specular reflection or Diffuse reflection."
    },
    "explain": {
     "vi": "Mặt phẳng nhẵn tạo phản xạ gương cho ảnh rõ (dễ gây chói), còn mặt nhám tạo phản xạ khuếch tán giúp nhìn rõ vật từ nhiều phía.",
     "en": "Smooth surfaces give specular reflection with clear images (and glare), while rough surfaces give diffuse reflection visible from many angles."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Phản xạ gương",
       "en": "Specular reflection"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Phản xạ khuếch tán",
       "en": "Diffuse reflection"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Soi mặt trên mặt hồ lặng",
       "en": "Seeing your face in still water"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"18\" y=\"74\" width=\"164\" height=\"48\" rx=\"6\" fill=\"#7dd3fc\"/><circle cx=\"100\" cy=\"48\" r=\"20\" fill=\"#22c55e\"/><circle cx=\"100\" cy=\"96\" r=\"18\" fill=\"#16a34a\" fill-opacity=\"0.45\"/></svg>",
      "alt": {
       "vi": "Mặt hồ phẳng lặng in rõ bóng cây và mây trời.",
       "en": "Still lake surface clearly reflecting a tree and sky."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Mặt hồ phẳng lặng phản xạ tia sáng theo một hướng đều đặn nên tạo ảnh rõ (phản xạ gương).",
       "en": "Still water is smooth and reflects rays evenly, forming a clear image (specular reflection)."
      }
     },
     {
      "text": {
       "vi": "Đọc chữ trên trang giấy trắng",
       "en": "Reading text on white paper"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"30\" y=\"54\" width=\"68\" height=\"62\" rx=\"4\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"102\" y=\"54\" width=\"68\" height=\"62\" rx=\"4\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"28\" r=\"11\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/></svg>",
      "alt": {
       "vi": "Trang sách mở đặt dưới đèn học không bị chói loá.",
       "en": "Open book page under a study lamp without harsh glare."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Bề mặt giấy gồ ghề ở mức vi mô nên hắt ánh sáng đi nhiều hướng, giúp đọc được từ nhiều góc.",
       "en": "Paper is microscopically rough and scatters light in all directions so you can read from any angle."
      }
     },
     {
      "text": {
       "vi": "Nhìn xe qua gương chiếu hậu",
       "en": "Checking traffic in a side mirror"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"68\" rx=\"64\" ry=\"38\" fill=\"#e0f2fe\" stroke=\"#334155\" stroke-width=\"4\"/><rect x=\"74\" y=\"60\" width=\"52\" height=\"22\" rx=\"5\" fill=\"#2563eb\"/><circle cx=\"86\" cy=\"84\" r=\"6\" fill=\"#1e293b\"/><circle cx=\"114\" cy=\"84\" r=\"6\" fill=\"#1e293b\"/></svg>",
      "alt": {
       "vi": "Gương chiếu hậu xe máy hiện rõ ảnh chiếc xe phía sau.",
       "en": "Motorbike rear-view mirror clearly showing the vehicle behind."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Mặt gương chiếu hậu nhẵn bóng nên phản xạ gương, cho ảnh rõ nét.",
       "en": "A smooth side mirror gives specular reflection and a clear rear image."
      }
     },
     {
      "text": {
       "vi": "Nhìn bảng viết phấn cuối lớp",
       "en": "Seeing a matte chalkboard from back"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"28\" width=\"152\" height=\"84\" rx=\"6\" fill=\"#166534\" stroke=\"#92400e\" stroke-width=\"5\"/><line x1=\"48\" y1=\"56\" x2=\"132\" y2=\"56\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"48\" y1=\"78\" x2=\"110\" y2=\"78\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Tấm bảng chống loá màu xanh dịu trong lớp học.",
       "en": "Matte anti-glare green chalkboard inside a classroom."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Mặt bảng chống loá tạo phản xạ khuếch tán để học sinh ngồi mọi dãy đều nhìn rõ không bị chói.",
       "en": "A matte board uses diffuse reflection so students in every row see clearly without glare."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Mèo con thấy một “bạn mèo” trong gương, chạy vòng ra sau gương thì không thấy gì. Vì sao nó thấy như có bạn ở sau gương, mà ở đó lại không có?",
   "en": "A kitten sees “another kitten” in a mirror, runs round behind it and finds nothing. Why does there seem to be a kitten behind the mirror, and why is nothing there?"
  },
  "points": [
   {
    "vi": "Ánh sáng từ mèo con tới gương rồi phản xạ vào mắt nó.",
    "en": "Light from the kitten goes to the mirror and reflects into its eyes."
   },
   {
    "vi": "Tia phản xạ như đi ra từ sau gương, nên ảnh ở đó, bằng mèo và cách gương bằng mèo.",
    "en": "The rays seem to come from behind the mirror, so the image is there: same size and distance."
   },
   {
    "vi": "Đó là ảnh ảo, không có ánh sáng thật nào đi ra sau gương.",
    "en": "It is a virtual image; no real light goes behind the mirror."
   }
  ],
  "model": {
   "vi": "Ánh sáng từ mèo con tới gương và phản xạ lại vào mắt nó. Các tia ấy như đi thẳng từ phía sau gương tới, nên mèo con thấy một con mèo bằng mình, ở sau gương và cách gương đúng bằng mình. Nhưng đó là ảnh ảo: ánh sáng không đi ra sau gương, nên ở đó không có gì.",
   "en": "Light from the kitten reaches the mirror and reflects into its eyes. The rays seem to come straight from behind the mirror, so it sees a kitten of its own size, as far behind the mirror as it is in front. But that image is virtual: no light goes behind the mirror, so nothing is there."
  },
  "explain": {
   "vi": "Ảnh qua gương phẳng là ảnh ảo, bằng vật, cách gương bằng vật.",
   "en": "A plane mirror's image is virtual, the same size as the object and equally far from the mirror."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"16\" y1=\"180\" x2=\"384\" y2=\"180\" stroke=\"#94a3b8\" stroke-width=\"3\"/><path d=\"M58,150 Q28,140 34,108\" fill=\"none\" stroke=\"#c2410c\" stroke-width=\"9\" stroke-linecap=\"round\"/><ellipse cx=\"88\" cy=\"138\" rx=\"36\" ry=\"38\" fill=\"#fdba74\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><path d=\"M92,72 L88,42 L108,58 M126,56 L142,40 L144,70\" fill=\"#fdba74\" stroke=\"#9a3412\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"118\" cy=\"84\" r=\"30\" fill=\"#fdba74\" stroke=\"#9a3412\" stroke-width=\"2.5\"/><circle cx=\"116\" cy=\"80\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"136\" cy=\"80\" r=\"4\" fill=\"#0f172a\"/><path d=\"M127,90 l4,5 l4,-5 Z\" fill=\"#9a3412\"/><path d=\"M106,92 L90,88 M106,97 L90,100 M144,94 L160,90 M144,99 L160,102\" stroke=\"#9a3412\" stroke-width=\"2\"/><ellipse cx=\"74\" cy=\"172\" rx=\"16\" ry=\"7\" fill=\"#fed7aa\" stroke=\"#9a3412\" stroke-width=\"2\"/><ellipse cx=\"108\" cy=\"172\" rx=\"16\" ry=\"7\" fill=\"#fed7aa\" stroke=\"#9a3412\" stroke-width=\"2\"/><rect x=\"232\" y=\"30\" width=\"8\" height=\"150\" fill=\"#cbd5e1\"/><line x1=\"240\" y1=\"40\" x2=\"250\" y2=\"32\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"54\" x2=\"250\" y2=\"46\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"68\" x2=\"250\" y2=\"60\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"82\" x2=\"250\" y2=\"74\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"96\" x2=\"250\" y2=\"88\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"110\" x2=\"250\" y2=\"102\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"124\" x2=\"250\" y2=\"116\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"138\" x2=\"250\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"152\" x2=\"250\" y2=\"144\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"166\" x2=\"250\" y2=\"158\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"232\" y1=\"30\" x2=\"232\" y2=\"180\" stroke=\"#0f172a\" stroke-width=\"4\"/><circle cx=\"318\" cy=\"104\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"318\" y=\"112\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Mèo con</text><text class=\"en\" x=\"96\" y=\"225\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Kitten</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"232\" y=\"204\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Gương</text><text class=\"en\" x=\"232\" y=\"225\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Mirror</text></g></svg>",
   "alt": {
    "vi": "Mèo con ngồi trước một chiếc gương đứng, phía sau gương có dấu hỏi.",
    "en": "A kitten sitting in front of an upright mirror, with a question mark behind it."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-reflection", [
 {
  "q": "p-eye-arrow",
  "img": "ceramic-cup-under-lamp",
  "h": 225,
  "alt": {
   "vi": "Một bạn nam ngồi bên bàn gỗ nhìn chiếc cốc sứ trắng đang được chiếc đèn bàn đặt gần đó chiếu sáng.",
   "en": "A Vietnamese teenage boy sitting at a wooden desk looking at a white ceramic cup illuminated by a glowing desk lamp."
  }
 },
 {
  "q": "p-diffuse-law",
  "img": "matte-white-paper-desk",
  "h": 225,
  "alt": {
   "vi": "Một tờ giấy trắng bề mặt nhám đặt phẳng trên mặt bàn gỗ nâu dưới ánh đèn bàn bật sáng.",
   "en": "A single sheet of plain matte white paper lying flat on a brown wooden desk under a warm lit desk lamp."
  }
 },
 {
  "q": "p-step",
  "img": "student-standing-tall-mirror",
  "h": 225,
  "alt": {
   "vi": "Một bạn nữ đứng quay mặt vào chiếc gương cao.",
   "en": "A girl standing facing a tall mirror."
  }
 },
 {
  "q": "a-wet-road",
  "img": "rainy-night-wet-road",
  "h": 225,
  "alt": {
   "vi": "Ban đêm, một chiếc ô tô bật đèn pha đi trên con đường tối, ánh đèn hắt xuống mặt đường.",
   "en": "At night, a car with its headlights on drives along a dark road, the light falling on the road surface."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
