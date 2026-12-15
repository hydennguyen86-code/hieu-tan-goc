/* [Opus-B] p7-reflection - Sự phản xạ ánh sáng / Reflection of light (KHTN 7 Bài 16-17).
 * Content only (graph data lives in lessons/manifest.js). All words and figures are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, P = KL.svg.polar, ARC = KL.svg.arcPath;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', ORANGE = '#ea580c', YELLOW = '#d97706';

  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function marker(id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker>';
  }
  function f1(n) { return (Math.round(n * 10) / 10).toString(); }
  function ln(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  /** A light ray: straight line with an arrowhead in the middle showing the direction of travel. */
  function ray(x1, y1, x2, y2, color, id, w) {
    var mx = x1 + (x2 - x1) * 0.56, my = y1 + (y2 - y1) * 0.56;
    return ln(x1, y1, x2, y2, color, w) + ln(x1 + (x2 - x1) * 0.44, y1 + (y2 - y1) * 0.44, mx, my, color, w, ' marker-end="url(#' + id + ')"');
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

  /* Hook: a mirror and a sheet of white paper under the same lamp */
  var figHook = '<svg viewBox="0 0 640 260" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="260" fill="#f8fafc"/>' + lamp(320, 46) +
    '<rect x="70" y="80" width="190" height="150" rx="10" fill="#e0f2fe" stroke="#0f172a" stroke-width="4"/>' +
    '<circle cx="165" cy="140" r="34" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/><circle cx="153" cy="134" r="4" fill="#0f172a"/><circle cx="177" cy="134" r="4" fill="#0f172a"/><path d="M151,152 Q165,162 179,152" fill="none" stroke="#9a3412" stroke-width="3"/>' +
    T(165, 252, 'Gương cho thấy mặt mình', 'Mirror: you see your face', { size: 15, weight: 700, fill: INK }) +
    '<rect x="380" y="80" width="190" height="150" rx="4" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' +
    T(475, 160, '?', '?', { size: 40, weight: 800, fill: '#cbd5e1' }) +
    T(475, 252, 'Giấy trắng không cho thấy mặt', 'White paper: no face', { size: 15, weight: 700, fill: INK }) +
    '</svg>';

  /* Why: how we see a non-glowing object */
  var figSee = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-y', YELLOW) + marker('rf-o', ORANGE) + marker('rf-g', '#cbd5e1') + '</defs>' +
    '<rect width="640" height="300" fill="#f8fafc"/>' + lamp(80, 70) + T(80, 140, 'Nguồn sáng', 'Light source', { size: 16, weight: 700, fill: YELLOW }) +
    '<rect x="290" y="200" width="90" height="60" rx="6" fill="#86efac" stroke="#166534" stroke-width="3"/>' + T(335, 278, 'Quyển sách (không tự phát sáng)', 'A book (gives off no light of its own)', { size: 16, weight: 700, fill: '#166534' }) +
    ray(118, 92, 300, 202, YELLOW, 'rf-y') +
    ray(352, 200, 540, 120, ORANGE, 'rf-o') +
    ray(330, 200, 300, 120, '#fdba74', 'rf-o', 3) + ray(370, 200, 420, 130, '#fdba74', 'rf-o', 3) + ray(316, 204, 220, 170, '#fdba74', 'rf-o', 3) +
    eye(570, 106, true) + T(570, 150, 'Mắt', 'Eye', { size: 16, weight: 700, fill: INK }) +
    ln(530, 70, 410, 70, '#cbd5e1', 3, ' stroke-dasharray="6 6" marker-end="url(#rf-g)"') +
    ln(455, 56, 485, 84, RED, 4) + ln(485, 56, 455, 84, RED, 4) +
    T(470, 38, 'Mắt không phát tia ra', 'The eye does NOT send rays out', { size: 16, weight: 700, fill: RED }) +
    '</svg>';

  /* Why: the law of reflection, angles from the normal */
  var I = { x: 320, y: 290 }, Lp = P(320, 290, 220, 130), Rp = P(320, 290, 220, 50);
  var figLaw = '<svg viewBox="0 0 640 350" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r', RED) + marker('rf-o2', ORANGE) + '</defs>' +
    '<rect width="640" height="350" fill="#f8fafc"/>' + mirrorH(70, 570, 290) +
    dashed(320, 290, 320, 56, '#475569', 3) + T(320, 38, 'pháp tuyến', 'normal', { size: 16, weight: 800, fill: '#475569' }) +
    ray(Lp.x, Lp.y, I.x, I.y, RED, 'rf-r') + ray(I.x, I.y, Rp.x, Rp.y, ORANGE, 'rf-o2') +
    T(Lp.x - 6, Lp.y - 14, 'tia tới', 'incident ray', { size: 16, weight: 800, fill: RED }) +
    T(Rp.x + 6, Rp.y - 14, 'tia phản xạ', 'reflected ray', { size: 16, weight: 800, fill: ORANGE }) +
    '<path d="' + ARC(320, 290, 74, 90, 130) + '" fill="none" stroke="' + RED + '" stroke-width="3.5"/>' +
    '<path d="' + ARC(320, 290, 74, 50, 90) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3.5"/>' +
    T(282, 196, 'i', 'i', { size: 20, weight: 800, fill: RED }) + T(360, 196, "i'", "i'", { size: 20, weight: 800, fill: ORANGE }) +
    '<path d="' + ARC(320, 290, 44, 130, 180) + '" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 4"/>' +
    T(140, 256, 'góc với mặt gương', 'angle with the mirror', { size: 16, fill: MUTED }) +
    T(140, 218, 'không phải góc tới', 'NOT the angle of incidence', { size: 16, weight: 800, fill: MUTED }) +
    '<circle cx="320" cy="290" r="5" fill="' + INK + '"/>' + T(340, 326, 'điểm tới', 'point of incidence', { size: 16, fill: MUTED, anchor: 'start' }) +
    T(560, 334, "i' = i", "i' = i", { size: 18, weight: 800, fill: INK, anchor: 'end' }) +
    '</svg>';

  /* Why: specular vs diffuse reflection */
  /* Computed with the same geometry as the lab (law of reflection at each local facet), not hand-drawn. */
  function panel(x0, bumpy) {
    var M = KL.widgets['p7-reflection/mirror-lab'].model, y0 = 250, inc = 30, rad = inc * Math.PI / 180;
    var pts = bumpy ? M.bumpy(x0 + 20, x0 + 310, 22, 6, y0, 5) : M.flat(x0 + 20, x0 + 310, y0);
    var d = 'M' + pts.map(function (p) { return f1(p.x) + ',' + f1(p.y); }).join(' L');
    var s = '<path d="' + d + ' L' + (x0 + 310) + ',' + (y0 + 30) + ' L' + (x0 + 20) + ',' + (y0 + 30) + ' Z" fill="' + (bumpy ? '#e7e5e4' : '#cbd5e1') + '"/>' +
      '<path d="' + d + '" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>';
    M.beam(pts, inc, [70, 110, 150, 190, 230].map(function (a) { return x0 + a; }), y0).forEach(function (r) {
      s += ray(r.p.x - Math.sin(rad) * 160, r.p.y - Math.cos(rad) * 160, r.p.x, r.p.y, '#f87171', 'rf-r3', 3);
      s += ray(r.p.x, r.p.y, r.p.x + r.out.x * 120, r.p.y + r.out.y * 120, '#fb923c', 'rf-o3', 3);
      if (bumpy) s += dashed(r.p.x, r.p.y, r.p.x + r.n.x * 40, r.p.y + r.n.y * 40, '#475569', 2.5);
    });
    return s;
  }
  var figDiffuse = '<svg viewBox="0 0 680 330" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r3', '#f87171') + marker('rf-o3', '#fb923c') + '</defs>' +
    '<rect width="680" height="330" fill="#f8fafc"/>' +
    T(170, 28, 'Mặt nhẵn (phản xạ gương)', 'Smooth: specular reflection', { size: 16, weight: 800, fill: INK }) +
    T(510, 28, 'Mặt gồ ghề (phản xạ khuếch tán)', 'Bumpy: diffuse reflection', { size: 16, weight: 800, fill: INK }) +
    panel(10, false) + panel(350, true) +
    T(170, 304, 'tia tới song song, tia phản xạ song song', 'parallel in, parallel out', { size: 16, fill: MUTED }) +
    T(510, 304, 'mỗi chỗ một pháp tuyến nên tia toả mọi hướng', 'each spot its own normal: rays scatter', { size: 16, fill: MUTED }) +
    '</svg>';

  /* Why: how a plane mirror forms an image (two rays, dashed extensions meet behind the mirror) */
  var figImage = '<svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r4', RED) + marker('rf-o4', ORANGE) + '</defs>' +
    '<rect width="640" height="360" fill="#f8fafc"/>' + mirrorV(380, 46, 300) + T(380, 20, 'gương phẳng', 'plane mirror', { size: 16, weight: 700, fill: INK }) +
    ln(20, 290, 620, 290, '#cbd5e1', 2.5) +
    upArrow(220, 290, 100, BLUE) + T(220, 160, 'Vật', 'Object', { size: 16, weight: 800, fill: BLUE }) +
    upArrow(540, 290, 100, '#64748b', true) + T(540, 160, 'Ảnh ảo', 'Virtual image', { size: 16, weight: 800, fill: '#475569' }) +
    ray(220, 190, 380, 153.3, RED, 'rf-r4', 3.5) + ray(380, 153.3, 104, 90, ORANGE, 'rf-o4', 3.5) +
    ray(220, 190, 380, 230, RED, 'rf-r4', 3.5) + ray(380, 230, 250, 262.5, ORANGE, 'rf-o4', 3.5) +
    dashed(380, 153.3, 540, 190, '#94a3b8') + dashed(380, 230, 540, 190, '#94a3b8') +
    eye(80, 90, false) + T(80, 134, 'Mắt', 'Eye', { size: 16, weight: 700, fill: INK }) +
    ln(222, 318, 376, 318, BLUE, 3) + ln(384, 318, 538, 318, '#64748b', 3, ' stroke-dasharray="6 4"') +
    T(300, 344, 'd', 'd', { size: 17, weight: 800, fill: BLUE }) + T(460, 344, 'd', 'd', { size: 17, weight: 800, fill: '#475569' }) +
    '</svg>';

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

  /* --- how we see --- */
  var picLampBook = pic(lamp(66, 64) + rl(96, 86, 214, 150, YELLOW, 4.5) + book(210, 150) +
    T(280, 56, 'sách không tự phát sáng', 'the book gives no light', lb('#166534', 17)));
  var picScatter = pic(lamp(50, 52) + rl(76, 72, 178, 150, YELLOW, 4) + book(160, 150) +
    rl(196, 150, 140, 96, '#fdba74', 3) + rl(206, 150, 196, 84, '#fdba74', 3) + rl(222, 150, 262, 98, '#fdba74', 3) +
    rl(214, 150, 330, 74, ORANGE, 4.5) + eye(358, 66, true) +
    T(328, 206, 'một phần vào mắt', 'some enters the eye', lb(ORANGE, 16)), 234);
  function artSee(ox, oy, sc) {
    return grp(ox, oy, sc || 1, lamp(40, 50) + rl(66, 70, 128, 132, YELLOW, 4) + book(110, 132) + rl(200, 140, 300, 92, ORANGE, 4.5) + eye(326, 88, true));
  }
  var picToEye = pic(book(40, 120) + rl(130, 128, 290, 104, ORANGE, 5) + eye(322, 100, true) +
    '<ellipse cx="300" cy="40" rx="56" ry="28" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/><circle cx="300" cy="78" r="5" fill="#fff" stroke="' + MUTED + '" stroke-width="2"/>' +
    '<rect x="278" y="28" width="44" height="22" rx="3" fill="#86efac" stroke="#166534" stroke-width="2.5"/>' +
    T(200, 196, 'ánh sáng: vật → mắt', 'light: object → eye', lb(ORANGE, 20)));
  var picDark = pic('<rect x="8" y="8" width="384" height="204" rx="12" fill="#0f172a"/>' +
    '<circle cx="70" cy="50" r="20" fill="#334155" stroke="#475569" stroke-width="3"/>' + book(60, 116, true) + eye(320, 100, true) +
    ln(292, 100, 170, 128, '#94a3b8', 3.5, ' stroke-dasharray="8 6"') + xMark(232, 114) +
    T(200, 186, 'tối om: không thấy gì', 'pitch dark: you see nothing', lb('#f8fafc', 18)));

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
      T(IX, 226, 'cùng nằm trên một mặt phẳng', 'all in one flat plane', lb(BLUE, 18)), 252);
  })();
  function artLaw(ox, oy, s) {
    return grp(ox, oy, s, lawBase(40) + pair(40, 150, RED, 4, ORANGE) + arc(IX, IY, 62, 90, 130, RED) + arc(IX, IY, 62, 50, 90, ORANGE));
  }
  var picLaw = pic(artLaw(0, 0, 1) + T(345, 120, "i' = i", "i' = i", lb(INK, 28)) + T(IX, 204, 'góc phản xạ = góc tới', 'reflection angle = incidence angle', lb(INK, 18)), 236);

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
    return pic(s + T(a1.x - 6, a1.y + 6, '45°', '45°', lb(RED, 18)) + T(a2.x - 4, a2.y + 10, '45°', '45°', lb(ORANGE, 18)) +
      T(112, 140, 'Gương nghiêng 45°', '45° flat mirror', lb(INK, 18)) + T(112, 184, 'Rẽ đúng 90°', 'Turns 90°', lb(ORANGE, 18)) +
      T(397, 128, 'Minh hoạ', 'Diagram', { size: 18, weight: 800, fill: MUTED, anchor: 'end' }));
  })();

  /* --- smooth vs bumpy, from the lab model (the law applied at each tiny facet) --- */
  function artSurface(x0, bumpy, wid) {
    var M = KL.widgets['p7-reflection/mirror-lab'].model, y0 = 150, inc = 30, rad = inc * Math.PI / 180, w = wid || 180;
    var pts = bumpy ? M.bumpy(x0, x0 + w, 20, 6, y0, 5) : M.flat(x0, x0 + w, y0);
    var d = 'M' + pts.map(function (p) { return f1(p.x) + ',' + f1(p.y); }).join(' L');
    var s = '<path d="' + d + ' L' + (x0 + w) + ',' + (y0 + 26) + ' L' + x0 + ',' + (y0 + 26) + ' Z" fill="' + (bumpy ? '#e7e5e4' : '#cbd5e1') + '"/>' +
      '<path d="' + d + '" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linejoin="round"/>';
    M.beam(pts, inc, [0.25, 0.4, 0.55, 0.7].map(function (k) { return x0 + w * k; }), y0).forEach(function (r) {
      s += rl(r.p.x - Math.sin(rad) * 120, r.p.y - Math.cos(rad) * 120, r.p.x, r.p.y, '#f87171', 3);
      s += rl(r.p.x, r.p.y, r.p.x + r.out.x * 64, r.p.y + r.out.y * 64, '#fb923c', 3, 0.5);
    });
    return s;
  }
  var picSurfaces = pic(artSurface(14, false) + artSurface(206, true) +
    T(104, 206, 'nhẵn: gương', 'smooth: specular', lb(INK, 17)) + T(296, 206, 'gồ ghề: khuếch tán', 'bumpy: diffuse', lb(INK, 17)), 236);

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
    T(312, 110, 'mỗi tia theo', 'each ray obeys', lb(INK, 16)) + T(312, 150, 'định luật', 'the law', lb(INK, 16)), 220);
  var picTraceBack = pic(mirror() + objArrow() + rl(S.x, S.y, MX, M1, RED, 3.5) + rl(MX, M1, EYE.x + 22, outTo(M1, EYE.x + 22).y, ORANGE, 3.5, 0.5) + eye(EYE.x, EYE.y, false) +
    dashed(MX, M1, SI.x, SI.y, '#7c3aed', 3) + '<circle cx="' + SI.x + '" cy="' + SI.y + '" r="6" fill="#7c3aed"/>' +
    T(320, 56, 'mắt lần ngược', 'the eye traces back', lb('#7c3aed', 17)) + T(320, 160, 'theo đường thẳng', 'in a straight line', lb('#7c3aed', 16)));
  var picMeet = pic(mirror() + objArrow() + imgArrow() + rl(S.x, S.y, MX, M1, RED, 3.5) + rl(MX, M1, EYE.x + 22, outTo(M1, EYE.x + 22).y, ORANGE, 3.5, 0.5) +
    rl(S.x, S.y, MX, M2, RED, 3.5) + rl(MX, M2, 140, outTo(M2, 140).y, ORANGE, 3.5, 0.5) + eye(EYE.x, EYE.y, false) +
    dashed(MX, M1, SI.x, SI.y, '#94a3b8', 3) + dashed(MX, M2, SI.x, SI.y, '#94a3b8', 3) + '<circle cx="' + SI.x + '" cy="' + SI.y + '" r="6" fill="#475569"/>' +
    T(SI.x, 74, 'ảnh', 'image', lb('#475569', 18)));
  var picNoScreen = pic(mirrorV(MX, 24, 194) + '<rect x="' + (MX + 8) + '" y="24" width="10" height="166" fill="#475569"/>' + ln(10, BASE, 390, BASE, '#cbd5e1', 2.5) + objArrow() + imgArrow() +
    '<rect x="' + (SI.x + 12) + '" y="70" width="12" height="120" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' + xMark(SI.x + 18, 50) +
    T(292, 220, 'màn không hứng được', 'a screen catches nothing', lb(RED, 17)), 240);
  function artImage(ox, oy, s) {
    return grp(ox, oy, s, mirror() + objArrow() + imgArrow() +
      ln(S.x + 2, 206, MX - 4, 206, BLUE, 3) + ln(MX + 4, 206, SI.x - 2, 206, '#64748b', 3, ' stroke-dasharray="6 4"'));
  }
  var picSymmetry = pic(artImage(0, 0, 1) + T(165, 228, 'd', 'd', lb(BLUE, 20)) + T(275, 228, 'd', 'd', lb('#475569', 20)) +
    T(S.x - 18, 150, 'h', 'h', { size: 20, weight: 800, fill: BLUE, anchor: 'end' }) + T(SI.x + 20, 150, 'h', 'h', { size: 20, weight: 800, fill: '#475569', anchor: 'start' }), 240);

  /* Summary: the whole lesson as a picture map */
  var figMap = (function () {
    function panel(x, y, art, l) {
      return '<rect x="' + x + '" y="' + y + '" width="320" height="236" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' + art +
        T(x + 160, y + 196, l[0], l[1], lb(l[2] || INK, 20));
    }
    return '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="600" fill="#f8fafc"/>' +
      panel(10, 12, artSee(24, 14, 0.82), ['Ánh sáng từ vật vào mắt', 'Light goes from object to eye', ORANGE]) +
      panel(430, 12, artLaw(450, 30, 0.7), ["i' = i, đo từ pháp tuyến", "i' = i, from the normal"]) +
      panel(10, 352, grp(30, 330, 0.72, artSurface(14, false) + artSurface(206, true)), ['Phản xạ gương / khuếch tán', 'Specular / diffuse reflection']) +
      panel(430, 352, artImage(466, 352, 0.66), ['Ảnh ảo, bằng vật, đối xứng', 'Virtual image, same size, mirrored', GREEN]) +
      '<circle cx="380" cy="300" r="100" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(380, 292, 'Phản xạ ánh sáng', 'Reflection of light', lb('#1e3a8a', 21)) +
      '</svg>';
  })();

  /* Apply: how tall must a mirror be to see yourself head to toe? */
  var figFull = '<svg viewBox="0 0 640 320" xmlns="http://www.w3.org/2000/svg"><defs>' + marker('rf-r5', RED) + marker('rf-o5', ORANGE) + '</defs>' +
    '<rect width="640" height="320" fill="#f8fafc"/>' + ln(20, 300, 620, 300, '#cbd5e1', 2.5) +
    '<circle cx="180" cy="56" r="18" fill="#fcd9b6" stroke="#9a3412" stroke-width="3"/>' + ln(180, 74, 180, 200, '#334155', 8) + ln(180, 200, 166, 298, '#334155', 7) + ln(180, 200, 194, 298, '#334155', 7) +
    mirrorV(380, 45, 175) +
    ray(180, 38, 380, 45, RED, 'rf-r5', 2.5) + ray(380, 45, 190, 52, ORANGE, 'rf-o5', 2.5) +
    ray(180, 298, 380, 175, RED, 'rf-r5', 2.5) + ray(380, 175, 190, 52, ORANGE, 'rf-o5', 2.5) +
    dashed(400, 45, 470, 45, '#475569') + dashed(400, 175, 470, 175, '#475569') + ln(460, 51, 460, 169, '#475569', 3) +
    T(474, 122, 'cao bao nhiêu?', 'how tall?', { size: 16, weight: 800, fill: INK, anchor: 'start' }) +
    '</svg>';

  KL.registerLesson({
    id: 'p7-reflection',
    version: 6,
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
          { id: 'equal', auto: true, text: { vi: 'Ở phần 1, con kéo đèn laze tới ít nhất ba chỗ khác nhau. So sánh góc tới và góc phản xạ mỗi lần.', en: 'Part 1: drag the laser to at least three different places. Compare the angle of incidence and the angle of reflection each time.' } },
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
            alt: { vi: 'Tia tới màu đỏ chạm gương ở điểm tới, pháp tuyến nét đứt vuông góc với gương, tia phản xạ màu cam. Góc i và góc i phẩy đo từ pháp tuyến và bằng nhau. Góc với mặt gương vẽ bằng nét xám, kèm ghi chú "không phải góc tới".', en: 'A red incident ray meets the mirror at the point of incidence, a dashed normal stands at right angles to the mirror, an orange reflected ray leaves. Angles i and i prime are measured from the normal and are equal. The angle with the mirror surface is grey and labelled as not the angle of incidence.' } },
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
            prompt: { vi: 'Một tia sáng chiếu tới gương phẳng, hợp với mặt gương một góc 30°. Góc phản xạ bằng bao nhiêu?', en: 'A ray hits a plane mirror making 30° with the MIRROR SURFACE. What is the angle of reflection?' },
            options: [
              { text: { vi: '60°', en: '60°' }, correct: true, feedback: { vi: 'Góc tới đo từ pháp tuyến: 90° − 30° = 60°. Góc phản xạ bằng góc tới nên cũng là 60°.', en: 'The angle of incidence is measured from the normal: 90° − 30° = 60°. The angle of reflection equals it, so 60° too.' } },
              { text: { vi: '30°', en: '30°' }, feedback: { vi: '30° là góc với mặt gương, không phải góc tới. Phải đo từ pháp tuyến (nét đứt vuông góc với gương).', en: '30° is the angle with the mirror, not the angle of incidence. Measure from the normal (the dashed line at right angles to the mirror).' } },
              { text: { vi: '120°', en: '120°' }, feedback: { vi: 'Góc tới và góc phản xạ đều nhỏ hơn 90°, vì cả hai nằm giữa pháp tuyến và mặt gương. 120° là góc giữa hai tia (60° + 60°).', en: 'The angles of incidence and reflection are both under 90°, since each lies between the normal and the mirror. 120° is the angle between the two rays: 60° + 60° = 120°.' } }
            ],
            explain: { vi: 'Luôn tìm pháp tuyến trước, rồi mới đo góc. Góc với mặt gương và góc tới cộng lại bằng 90°.', en: 'Always find the normal first, then measure. The angle with the mirror and the angle of incidence add up to 90°.' } } },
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
            prompt: { vi: 'Con đứng cách gương 1 m. Bạn con vòng ra sau gương, cầm một tấm bìa trắng đặt cách gương 1 m, đúng chỗ ảnh của con. Trên tấm bìa có gì?', en: 'You stand 1 m from a mirror. A friend goes behind the mirror and holds a white card 1 m behind it, exactly where your image is. What appears on the card?' },
            options: [
              { text: { vi: 'Không có gì, vì ánh sáng từ con không đi tới chỗ đó', en: 'Nothing: light from you does not reach that spot' }, correct: true, feedback: { vi: 'Ánh sáng bị gương hắt lại về phía con, không đi ra sau gương. Ảnh chỉ là chỗ các đường kéo dài gặp nhau, nên là ảnh ảo.', en: 'The mirror bounces the light back towards you; none goes behind it. The image is only where the extended lines meet, so it is virtual.' } },
              { text: { vi: 'Hình của con hiện lên mờ mờ trên tấm bìa, vì có chút ánh sáng lọt qua', en: 'A faint picture of you appears on the card, because a little light leaks through' }, feedback: { vi: 'Muốn hiện hình trên bìa thì phải có ánh sáng thật từ vật chiếu tới bìa. Thí nghiệm màn chắn cho thấy màn đặt ở chỗ ảnh không hiện ảnh của vật.', en: 'For a picture to appear on the card, real light from the object must reach the card. The screen in the lab showed it: a screen at the image shows no image of the object.' } },
              { text: { vi: 'Hình của con hiện lên rõ nét, vì ảnh nằm đúng chỗ đó, cách gương 1 m', en: 'A sharp picture of you, because the image is right there, 1 m behind the mirror' }, feedback: { vi: 'Ảnh "nằm" đó chỉ trong mắt người nhìn vào gương. Không có tia sáng nào thật sự đi qua chỗ đó.', en: 'The image is "there" only for someone looking into the mirror. No ray of light actually passes through that spot.' } }
            ],
            explain: { vi: 'Ảnh ảo không hứng được trên màn chắn, vì ánh sáng không thật sự đi tới đó.', en: 'A virtual image cannot be caught on a screen, because light does not really get there.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ: ở giữa là Phản xạ ánh sáng, bốn nhánh. Một: đèn chiếu sách, ánh sáng từ sách vào mắt. Hai: gương, pháp tuyến, góc phản xạ bằng góc tới. Ba: mặt nhẵn cho tia song song, mặt gồ ghề làm tia toả ra. Bốn: vật và ảnh ảo đối xứng qua gương phẳng.', en: 'Diagram: Reflection of light in the centre, four branches. One: a lamp lights a book and light goes from the book into the eye. Two: a mirror, the normal, angle of reflection equals angle of incidence. Three: a smooth surface keeps rays parallel, a bumpy one scatters them. Four: an object and its virtual image, symmetrical about a plane mirror.' },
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
              { text: { vi: 'Mũi tên phải đi từ cốc vào mắt, vì ánh sáng hắt từ cốc đi vào mắt', en: 'The arrow should go from the cup into the eye: light bounced off the cup enters the eye' }, correct: true, feedback: { vi: 'Mũi tên chỉ hướng ánh sáng đi. Ánh sáng đi từ nguồn tới cốc, rồi từ cốc vào mắt Tuấn.', en: 'The arrow shows which way light travels. Light goes from the source to the cup, then from the cup into Tuan\'s eye.' } },
              { text: { vi: 'Không sai, vì mắt phải phát ra tia sáng tới cốc thì mới nhìn thấy được cốc', en: 'Nothing is wrong: the eye must send out a ray to the cup to see the cup' }, feedback: { vi: 'Nếu mắt tự chiếu tia thì trong phòng tối ta vẫn nhìn thấy cốc. Thực tế tắt đèn là không thấy gì, dù mắt vẫn mở.', en: 'If eyes shone their own rays, we would see the cup in a dark room. In reality, lights off means you see nothing, eyes open or not.' } },
              { text: { vi: 'Chỉ cần vẽ thêm mũi tên ở cả hai đầu, vì ánh sáng đi qua lại giữa mắt và cốc', en: 'It just needs arrowheads at both ends, because light goes back and forth between eye and cup' }, feedback: { vi: 'Ánh sáng không đi qua lại giữa mắt và cốc. Chỉ có một chiều đúng: từ vật vào mắt.', en: 'Light does not travel back and forth between the eye and the cup. There is only one right direction: from the object into the eye.' } }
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
              { text: { vi: 'Tăng thêm 20°, từ 60° lên 80°', en: 'It grows by 20°, from 60° to 80°' }, correct: true, feedback: { vi: 'Góc giữa hai tia = góc tới + góc phản xạ = 2 lần góc tới. Góc tới tăng 10° thì góc phản xạ cũng tăng 10°, tổng tăng 20°.', en: 'The angle between the rays = incidence + reflection = twice the incidence. Incidence up 10° means reflection up 10° too, so 20° in total.' } },
              { text: { vi: 'Tăng thêm 10°', en: 'It grows by 10°' }, feedback: { vi: 'Con mới tính phần của tia tới. Tia phản xạ cũng xoay theo để góc phản xạ bằng góc tới, nên nó cũng thêm 10°.', en: 'You counted only the incident ray. The reflected ray also turns to keep the angles equal, adding another 10°.' } },
              { text: { vi: 'Không đổi, vì gương không đổi', en: 'It stays the same, because the mirror has not changed' }, feedback: { vi: 'Gương đứng yên nhưng tia tới đổi hướng. Trong thí nghiệm, kéo đèn là tia phản xạ xoay theo ngay.', en: 'The mirror stays put but the incident ray changes direction. In the lab, moving the laser turned the reflected ray straight away.' } }
            ],
            explain: { vi: 'Vì góc phản xạ luôn bằng góc tới, góc giữa hai tia bằng hai lần góc tới.', en: 'Since reflection always equals incidence, the angle between the two rays is twice the angle of incidence.' } },

          { id: 'p-straight', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Chiếu đèn laze thẳng góc vào gương (dọc theo pháp tuyến). Tia phản xạ đi đâu?', en: 'Shine a laser straight at a mirror (along the normal). Where does the reflected ray go?' },
            options: [
              { text: { vi: 'Hắt ngược lại đúng đường cũ, về phía đèn', en: 'Straight back along the same path, towards the laser' }, correct: true, feedback: { vi: 'Góc tới bằng 0° nên góc phản xạ cũng bằng 0°, và tia phản xạ nằm ngay trên pháp tuyến, đi ngược lại.', en: 'The angle of incidence is 0°, so the angle of reflection is 0° too: the reflected ray lies on the normal, going back.' } },
              { text: { vi: 'Đi lướt dọc theo mặt gương, vì tia chiếu thẳng không có hướng nào để lệch', en: 'Along the mirror surface, because a straight-on ray has no direction to tilt to' }, feedback: { vi: 'Lướt dọc mặt gương nghĩa là góc phản xạ 90°, trong khi góc tới là 0°. Hai góc phải bằng nhau.', en: 'Skimming along the mirror would mean a 90° angle of reflection, while the incidence is 0°. The angles must be equal.' } },
              { text: { vi: 'Xuyên qua gương sang phía sau, vì tia chiếu thẳng góc thì không bị chặn', en: 'Straight through to the back of the mirror, because a straight-on ray is not blocked' }, feedback: { vi: 'Lớp tráng kim loại ở mặt sau gương chắn sáng nên ánh sáng bị hắt lại chứ không đi xuyên qua.', en: 'The coating on the back blocks light; the light bounces back rather than passing through.' } }
            ],
            explain: { vi: 'Định luật vẫn đúng cả khi góc tới bằng 0°. Khi đó tia phản xạ trùng với tia tới nhưng đi ngược chiều.', en: 'The law still holds at 0°: the reflected ray lies along the incident ray but travels the other way.' } },

          { id: 'p-diffuse-law', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Tờ giấy hắt ánh sáng đi lung tung vì ở đó ánh sáng không tuân theo định luật phản xạ." Câu này sai ở đâu?', en: 'Lan says: "Paper scatters light every which way because there light does not obey the law of reflection." What is wrong?' },
            options: [
              { text: { vi: 'Mỗi tia vẫn theo định luật, chỉ là pháp tuyến mỗi chỗ gồ ghề một hướng', en: 'Each ray still obeys the law; the normal points a different way at each bump' }, correct: true, feedback: { vi: 'Ở phần 2 của thí nghiệm, tia đậm trên mặt gồ ghề vẫn có góc tới bằng góc phản xạ, đo từ pháp tuyến tại chỗ nó chạm.', en: 'In part 2 of the lab, the bold ray on the bumpy surface still had equal angles, measured from the normal where it landed.' } },
              { text: { vi: 'Không sai, vì định luật chỉ áp dụng cho mặt gương nhẵn, mặt giấy thì không theo', en: 'Nothing is wrong: the law only applies to smooth mirrors, paper does not follow it' }, feedback: { vi: 'Định luật đúng với mọi chỗ ánh sáng bị hắt lại. Nếu giấy "phá luật" thì phóng to lên ta sẽ thấy tia hắt ra bất kì, nhưng thực tế mỗi mặt nhỏ vẫn hắt đúng luật.', en: 'The law holds wherever light bounces. If paper "broke the rule" we would see random rays even up close, but each tiny face still reflects by the law.' } },
              { text: { vi: 'Sai vì giấy không hề hắt ánh sáng, mà chỉ hút ánh sáng vào trong giấy', en: 'Wrong because paper does not bounce light at all, it only soaks light into itself' }, feedback: { vi: 'Giấy trắng hắt rất nhiều ánh sáng, nên mới trông sáng trắng và đọc được chữ trên đó từ mọi phía.', en: 'White paper bounces back lots of light; that is why it looks bright and you can read it from any side.' } }
            ],
            explain: { vi: 'Phản xạ gương và phản xạ khuếch tán theo cùng một định luật. Chỉ khác nhau ở bề mặt, nhẵn hay gồ ghề.', en: 'Specular and diffuse reflection obey the same law. The only difference is the surface: smooth or bumpy.' } },

          { id: 'p-mirror-point', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Có một cách dựng ảnh nhanh. Ảnh S\' là điểm đối xứng của S qua gương, nên đường nối SS\' vuông góc với gương và gương cắt đoạn SS\' ở chính giữa. Một bóng đèn nhỏ S đặt trước gương phẳng, cách gương 4 ô vuông (1 ô = 10 cm). Khoảng cách từ S tới ảnh S\' là bao nhiêu ô?', en: 'A quick way to find an image: the image S\' is the mirror-symmetric point of S, so the line SS\' is at right angles to the mirror and the mirror cuts SS\' exactly in the middle. A small lamp S stands in front of a plane mirror, 4 grid squares away (1 square = 10 cm). How many squares is it from S to its image S\'?' },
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
            prompt: { vi: 'Con đứng cách gương phẳng 2 m, rồi bước lại gần gương thêm 0,5 m. Bây giờ con cách ảnh của mình bao nhiêu mét?', en: 'You stand 2 m from a plane mirror, then step 0.5 m closer. How many metres are you from your image now?' },
            answer: 3, tolerance: 0, unit: { vi: 'm', en: 'm' },
            commonErrors: [
              { value: 1.5, feedback: { vi: '1,5 m là khoảng cách từ con tới gương (và từ ảnh tới gương). Khoảng cách tới ảnh gồm cả hai đoạn.', en: '1.5 m is from you to the mirror (and from the image to the mirror). The distance to the image is both stretches together.' } },
              { value: 4, feedback: { vi: '4 m là lúc chưa bước. Con lại gần 0,5 m thì ảnh cũng lại gần gương 0,5 m.', en: '4 m was before the step. You moved 0.5 m closer, and so did your image.' } },
              { value: 3.5, feedback: { vi: 'Khi con bước tới, ảnh cũng tiến về gương đúng bằng đoạn đó. Khoảng cách giảm hai lần 0,5 m.', en: 'As you step forward, the image also moves towards the mirror by the same amount. The gap shrinks by twice 0.5 m.' } }
            ],
            wrongFeedback: { vi: 'Hãy tính khoảng cách từ con tới gương sau khi bước, rồi nhớ ảnh ở sau gương cũng xa đúng bằng thế.', en: 'Work out you-to-mirror after the step, then remember the image is just as far behind.' },
            explain: { vi: 'Con cách gương 1,5 m nên ảnh cũng cách gương 1,5 m, tổng cộng là 3 m.', en: 'You are 1.5 m from the mirror, so the image is 1.5 m behind it: 3 m in total.' } }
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
              { text: { vi: 'Khoảng 0,85 m (nửa chiều cao), xa hay gần đều được', en: 'About 0.85 m (half his height), near or far' }, correct: true, feedback: { vi: 'Tia từ chân tới mắt phản xạ ở điểm giữa chân và mắt; tia từ đỉnh đầu phản xạ ở điểm giữa đầu và mắt. Hai điểm đó cách nhau nửa chiều cao người, dù đứng ở đâu.', en: 'The ray from the feet to the eye reflects halfway between feet and eye; the ray from the head reflects halfway between head and eye. Those points are half his height apart, wherever he stands.' } },
              { text: { vi: 'Ít nhất 1,7 m, vì ảnh lớn bằng vật nên gương cũng phải lớn bằng người', en: 'At least 1.7 m, because the image is as big as the object so the mirror must be as big as the person' }, feedback: { vi: 'Ảnh cao 1,7 m thật, nhưng ảnh ở xa mắt gấp đôi khoảng cách từ mắt tới gương. Các tia vào mắt chỉ cần một mảnh gương bằng nửa chiều cao.', en: 'The image is 1.7 m tall, but it is twice as far from the eye as the mirror is. The rays reaching the eye only need a strip of mirror half that height.' } },
              { text: { vi: 'Tuỳ, đứng càng xa thì gương càng nhỏ cũng đủ, vì ảnh bé đi khi lùi ra', en: 'It depends: the further away, the smaller the mirror can be, since the image shrinks as you step back' }, feedback: { vi: 'Lùi ra xa thì ảnh lùi theo, hai hiệu ứng bù nhau đúng hết. Con có thể thử bằng nhiệm vụ ở nhà, vì dấu băng dính trên gương không phải dời đi.', en: 'Step back and the image steps back too; the two effects cancel exactly. Try it with the mission at home: the tape marks on the mirror do not need moving.' } }
            ],
            explain: { vi: 'Nhờ góc tới bằng góc phản xạ, mỗi tia vào mắt chạm gương ở điểm "chính giữa". Kết quả là chỉ cần gương cao bằng nửa người.', en: 'Because the angles are equal, each ray to the eye lands on the mirror at the "halfway" point. Result: the mirror only needs to be half your height.' } },

          { id: 'a-ambulance', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở nhiều nước, chữ AMBULANCE (xe cứu thương) ở đầu xe được viết ngược như trong gương. Vì sao?', en: 'In many countries the word AMBULANCE on the front of the vehicle is written reversed, as in a mirror. Why?' },
            options: [
              { text: { vi: 'Để người lái xe phía trước thấy chữ xuôi qua gương chiếu hậu và nhường đường', en: 'So drivers ahead see it the right way round in their rear-view mirror and make way' }, correct: true, feedback: { vi: 'Giống như áp tờ giấy còn ướt mực lên kính: chữ in sang bị ngược. Gương cũng đảo chiều trước – sau, nên chữ viết ngược trông thành xuôi trong gương.', en: 'It is like pressing a sheet of wet ink onto glass: the print comes out reversed. A mirror also reverses front and back, so reversed writing looks normal in the mirror.' } },
              { text: { vi: 'Để chữ trông lạ mắt, dễ gây chú ý hơn trên đường, chứ không liên quan tới gương', en: 'Just to make the word look odd and catch attention on the road, nothing to do with mirrors' }, feedback: { vi: 'Nếu chỉ cần lạ mắt thì có nhiều cách khác. Chữ được viết ngược đúng kiểu ảnh trong gương vì người phía trước thường nhìn thấy xe phía sau qua gương chiếu hậu.', en: 'There are many other ways to stand out. It is reversed exactly like a mirror image because people ahead usually see vehicles behind them in a mirror.' } },
              { text: { vi: 'Vì gương lộn ngược ảnh trên – dưới, nên phải viết lộn ngược để chữ thành đứng', en: 'Because a mirror turns images upside down, so the word is written flipped to come out upright' }, feedback: { vi: 'Gương phẳng không lộn ngược trên – dưới, vì đầu con vẫn ở trên trong ảnh. Thứ bị đảo là chiều trước – sau, theo hướng vuông góc với mặt gương.', en: 'A plane mirror does not flip top and bottom: your head is still on top in the image. What is reversed is front and back, along the direction at right angles to the mirror.' } }
            ],
            explain: { vi: 'Ta hay nói gương "đổi trái – phải", nhưng chính xác hơn là gương đảo trước – sau. Khi ta quay người lại để so sánh với ảnh, trái và phải mới có vẻ bị đổi.', en: 'People say a mirror "swaps left and right", but more exactly it reverses front and back. Left and right only seem swapped when we turn around in our heads to compare ourselves with the image.' } },

          { id: 'p7-ref-apply-corner-mirror', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ở góc hành lang chữ L (vuông 90°), người ta đặt gương phẳng nghiêng đúng 45° để người đi tới thấy phía nhánh kia. Vì sao đặt nghiêng 45°?', en: 'At a 90° L-shaped hallway corner, a flat mirror is set at exactly 45° to both corridors so walkers can see around the bend. Why 45°?' },
            figure: { svg: picCorner,
              alt: { vi: 'Sơ đồ nhìn từ trên xuống góc hành lang chữ L: gương phẳng đặt nghiêng đúng 45° bẻ tia sáng đi ngang thành tia đi thẳng xuống, tạo góc 90°.', en: 'Top-down diagram of an L-shaped hallway corner: a flat mirror tilted at 45° reflects a horizontal ray straight down by 90°.' } },
            options: [
              { text: { vi: 'Tia tới có góc tới 45° nên phản xạ 45°, bẻ góc đúng 90°', en: 'Rays hit at 45° incidence and reflect at 45°, turning exactly 90°' }, correct: true, feedback: { vi: "Tia sáng đi dọc nhánh này gặp gương nghiêng 45° có góc tới i = 45°, góc phản xạ i' = 45°, nên tia đổi hướng đúng 45° + 45° = 90° sang nhánh kia.", en: "A ray along one corridor hits the 45° mirror at i = 45° and reflects at i' = 45°, turning a total of 90° down the other corridor." } },
              { text: { vi: 'Vì gương phẳng chỉ phản xạ ánh sáng khi đặt nghiêng đúng 45°', en: 'Because a flat mirror only reflects light when tilted at 45°' }, feedback: { vi: "Gương phẳng phản xạ ánh sáng ở mọi góc tới. Đặt 45° riêng cho góc vuông chữ L để tổng i + i' đúng bằng 90°.", en: "Flat mirrors reflect at any angle. Tilting at 45° is chosen specifically so i + i' = 90° matches the right-angle corner." } },
              { text: { vi: 'Vì đặt nghiêng 45° giúp ánh sáng đi chậm lại ở khúc cua hẹp', en: 'Because a 45° tilt slows light down around the tight corner' }, feedback: { vi: 'Gương phẳng chỉ đổi hướng truyền tia sáng chứ không làm ánh sáng chậm lại; góc 45° giúp bẻ tia rẽ đúng góc vuông 90°.', en: 'A flat mirror redirects light without slowing it; 45° turns the beam by exactly 90°.' } }
            ],
            explain: { vi: "Gương phẳng nghiêng 45° tạo góc tới i = 45° và góc phản xạ i' = 45°, bẻ hướng tia sáng đúng 90° (cùng nguyên lí kính tiềm vọng).", en: "A flat mirror tilted at 45° gives i = 45° and i' = 45°, turning the light beam by exactly 90° (just like a periscope)." } },

          { id: 'a-wet-road', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Ban đêm trời mưa, mặt đường phủ một lớp nước phẳng. Người lái xe thấy mặt đường trước mặt tối hẳn, vạch kẻ đường khó nhìn, còn đèn xe ngược chiều thì loá mắt hơn. Vì sao?', en: 'On a rainy night the road is covered by a flat film of water. Drivers find the road ahead looks dark, the lane markings are hard to see, and oncoming headlights dazzle more. Why?' },
            options: [
              { text: { vi: 'Mặt đường ướt nhẵn như gương nên ánh đèn hắt về phía trước thay vì về mắt, còn đèn xe đối diện hắt thẳng vào mắt', en: 'The wet road is smooth like a mirror: headlight light bounces forward instead of back to the driver, while oncoming light bounces straight into the eye' }, correct: true, feedback: { vi: 'Đường khô gồ ghề nên khuếch tán, một phần ánh đèn quay về mắt người lái. Đường ướt phẳng thì phản xạ gương: tia đèn chiếu xiên xuống sẽ hắt xiên lên phía trước, không quay lại.', en: 'A dry road is bumpy, so it scatters light and some returns to the driver. A wet, flat road reflects like a mirror: a headlight ray slanting down bounces up and forward, not back.' } },
              { text: { vi: 'Nước hút hết ánh sáng chiếu xuống nên đường tối; đèn xe ngược chiều loá vì mắt nhạy hơn khi trời mưa', en: 'Water swallows the light shining down so the road is dark; oncoming lights dazzle because eyes are more sensitive in rain' }, feedback: { vi: 'Nếu nước hút hết ánh sáng thì đèn xe đối diện đã không loá hơn. Ánh sáng không mất đi, nó bị hắt đi theo một hướng khác.', en: 'If water swallowed the light, oncoming headlights would not dazzle more. The light is not lost; it is bounced off in another direction.' } },
              { text: { vi: 'Mưa làm đèn xe yếu đi nên đường tối hơn, còn đèn xe ngược chiều loá vì giọt mưa phóng to ánh sáng', en: 'Rain makes headlights weaker so the road is darker, while oncoming lights dazzle because raindrops magnify the glow' }, feedback: { vi: 'Đèn vẫn sáng như cũ. Thứ thay đổi là mặt đường: từ gồ ghề (khuếch tán) thành nhẵn (phản xạ gương).', en: 'The lamps are as bright as before. What changes is the road: from bumpy (diffuse) to smooth (specular).' } }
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
    "en": "Cup under a lit bulb with an arrow drawn backward from Tuan eye to the cup and ?."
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"60\" y1=\"176\" x2=\"340\" y2=\"176\" stroke=\"#334155\" stroke-width=\"4\"/><line x1=\"200\" y1=\"176\" x2=\"200\" y2=\"34\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"140\" y1=\"72\" x2=\"200\" y2=\"176\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"123\" y1=\"84\" x2=\"200\" y2=\"176\" stroke=\"#ea580c\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><path d=\"M150,86 A95,95 0 0,0 136,96\" fill=\"none\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"108\" y=\"80\" text-anchor=\"end\" font-size=\"16\" font-weight=\"700\" fill=\"#ea580c\">+10°</text><text x=\"180\" y=\"106\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#1e40af\">30°</text><line x1=\"200\" y1=\"176\" x2=\"262\" y2=\"96\" stroke=\"#16a34a\" stroke-width=\"3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"330\" y=\"102\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#166534\">Góc mới: ?</text><text class=\"en\" x=\"330\" y=\"118\" text-anchor=\"middle\" font-size=\"13\" fill=\"#166534\">New angle: ?</text></g></svg>",
   "alt": {
    "vi": "Tia tới góc 30 độ xoay tăng thêm 10 độ kèm dấu hỏi góc giữa hai tia.",
    "en": "Incident ray at 30° incidence rotated by +10° with ? for the angle between incident and reflected rays."
   }
  },
  "p-step": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"24\" x2=\"200\" y2=\"184\" stroke=\"#0284c7\" stroke-width=\"5\"/><line x1=\"24\" y1=\"184\" x2=\"376\" y2=\"184\" stroke=\"#94a3b8\" stroke-width=\"2\"/><circle cx=\"80\" cy=\"106\" r=\"14\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><line x1=\"80\" y1=\"120\" x2=\"80\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"8\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"160\" x2=\"68\" y2=\"182\" stroke=\"#1e293b\" stroke-width=\"4\"/><line x1=\"80\" y1=\"160\" x2=\"92\" y2=\"182\" stroke=\"#1e293b\" stroke-width=\"4\"/><line x1=\"80\" y1=\"68\" x2=\"124\" y2=\"68\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"130,68 122,72 122,64\" fill=\"#ea580c\"/><text x=\"104\" y=\"54\" text-anchor=\"middle\" font-size=\"17\" font-weight=\"700\" fill=\"#ea580c\">+0,5 m</text><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"208\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Ban đầu: 2 m</text><text class=\"en en-swap\" x=\"96\" y=\"208\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">At first: 2 m</text></g><circle cx=\"320\" cy=\"106\" r=\"14\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"3 2\"/><line x1=\"320\" y1=\"120\" x2=\"320\" y2=\"160\" stroke=\"#94a3b8\" stroke-width=\"8\" stroke-linecap=\"round\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"296\" y=\"208\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#ea580c\">Khoảng cách ảnh: ? m</text><text class=\"en en-swap\" x=\"296\" y=\"208\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#ea580c\">Image distance: ? m</text></g></svg>",
   "alt": {
    "vi": "Học sinh đứng cách gương phẳng 2 m bước lại gần 0,5 m, bên phải là bóng ảnh đối xứng.",
    "en": "Student standing 2 m from a flat mirror steps 0.5 m closer, with symmetric image and ? m."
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
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><line x1=\"26\" y1=\"138\" x2=\"174\" y2=\"138\" stroke=\"#0284c7\" stroke-width=\"4\"/><line x1=\"36\" y1=\"74\" x2=\"68.9\" y2=\"128.9\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"72,134 66.6,130.2 71.2,127.5\" fill=\"#eab308\"/><line x1=\"72\" y1=\"134\" x2=\"104.9\" y2=\"79.1\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"108,74 107.2,80.5 102.6,77.8\" fill=\"#ea580c\"/><line x1=\"86\" y1=\"74\" x2=\"118.9\" y2=\"128.9\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"122,134 116.6,130.2 121.2,127.5\" fill=\"#eab308\"/><line x1=\"122\" y1=\"134\" x2=\"154.9\" y2=\"79.1\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"158,74 157.2,80.5 152.6,77.8\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Phản xạ gương</text><text class=\"en\" x=\"100\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Specular</text></g><polyline points=\"226,138 244,128 264,142 288,126 312,140 338,128 368,138\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"4\"/><line x1=\"242\" y1=\"72\" x2=\"263.8\" y2=\"128.4\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"266,134 261.3,129.4 266.4,127.4\" fill=\"#eab308\"/><line x1=\"266\" y1=\"134\" x2=\"242.7\" y2=\"87.4\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"240,82 245.1,86.2 240.3,88.6\" fill=\"#ea580c\"/><line x1=\"292\" y1=\"72\" x2=\"312\" y2=\"128.3\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"314,134 309.4,129.2 314.5,127.4\" fill=\"#eab308\"/><line x1=\"314\" y1=\"134\" x2=\"361.2\" y2=\"97.7\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"366,94 362.9,99.8 359.6,95.5\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#92400e\">Khuếch tán</text><text class=\"en\" x=\"300\" y=\"193\" text-anchor=\"middle\" font-size=\"14\" fill=\"#92400e\">Diffuse</text></g></svg>",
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
       "vi": "Gương chiếu hậu rất phẳng và nhẵn bóng, cho phản xạ gương tạo ảnh rõ nét.",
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
   "vi": "Trên đầu nhiều xe cứu thương, chữ AMBULANCE được viết ngược trái – phải. Nhờ tính chất nào của ảnh qua gương phẳng mà tài xế xe đi trước lại đọc được chữ xuôi bình thường?",
   "en": "On the front of many ambulances, AMBULANCE is printed backwards left-to-right. Which property of a plane-mirror image lets drivers ahead read it normally?"
  },
  "points": [
   {
    "vi": "Ảnh qua gương phẳng luôn đối xứng với vật qua mặt gương (đảo ngược trái – phải).",
    "en": "A plane mirror forms an image symmetrical across the mirror, flipping left and right."
   },
   {
    "vi": "Chữ viết ngược sẵn trên đầu xe khi soi qua gương chiếu hậu sẽ đảo ngược thêm lần nữa.",
    "en": "Printing the letters backwards means the rear-view mirror flips them a second time."
   },
   {
    "vi": "Hai lần đảo trái – phải làm chữ hiện đúng chiều xuôi để tài xế đọc ngay.",
    "en": "Flipping left-to-right twice restores normal text so drivers recognise it fast and give way."
   }
  ],
  "model": {
   "vi": "Ảnh qua gương phẳng luôn đối xứng với vật qua mặt gương nên bị đảo ngược chiều trái – phải. Khi chữ AMBULANCE viết ngược sẵn ở đầu xe, hình ảnh trong gương chiếu hậu sẽ đảo ngược thêm một lần nữa thành chữ xuôi, giúp tài xế xe trước đọc ngay và nhường đường kịp thời.",
   "en": "A plane mirror reverses left and right because the image is symmetrical to the object. Printing AMBULANCE backwards lets the rear-view mirror flip it back to normal, so drivers ahead recognise it instantly and give way."
  },
  "explain": {
   "vi": "Ảnh qua gương phẳng đối xứng với vật qua mặt gương nên chiều trái – phải của ảnh ngược với vật.",
   "en": "A plane-mirror image is symmetrical to the object, reversing left and right."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"22\" y=\"54\" width=\"158\" height=\"110\" rx=\"14\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2.5\"/><rect x=\"78\" y=\"34\" width=\"46\" height=\"18\" rx=\"6\" fill=\"#ef4444\"/><rect x=\"34\" y=\"68\" width=\"134\" height=\"44\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><text transform=\"translate(202,0) scale(-1,1)\" x=\"101\" y=\"142\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">AMBULANCE</text><g class=\"bi-svg\"><text class=\"vi\" x=\"101\" y=\"186\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Đầu xe cứu thương</text><text class=\"en\" x=\"101\" y=\"201\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Ambulance front</text></g><line x1=\"186\" y1=\"108\" x2=\"216\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"3\"/><polygon points=\"222,108 214,112 214,104\" fill=\"#2563eb\"/><rect x=\"228\" y=\"68\" width=\"154\" height=\"76\" rx=\"14\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"3\"/><text x=\"305\" y=\"113\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"700\" fill=\"#dc2626\">AMBULANCE</text><g class=\"bi-svg\"><text class=\"vi\" x=\"305\" y=\"174\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"#1e293b\">Trong gương xe</text><text class=\"en\" x=\"305\" y=\"189\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">In rear-view mirror</text></g></svg>",
   "alt": {
    "vi": "Xe cứu thương có chữ viết ngược chiếu vào gương chiếu hậu hiện thành AMBULANCE xuôi.",
    "en": "Ambulance with reversed lettering reflected in a rear-view mirror as normal AMBULANCE."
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
   "vi": "Một bạn nữ học sinh đứng thẳng cách chiếc gương phẳng chữ nhật cao một khoảng trong căn phòng sáng.",
   "en": "A Vietnamese middle school girl in a uniform standing upright in front of a tall rectangular flat mirror in a bright room."
  }
 },
 {
  "q": "a-wet-road",
  "img": "rainy-night-wet-road",
  "h": 225,
  "alt": {
   "vi": "Mặt đường nhựa ướt phẳng vào ban đêm trời mưa, ánh đèn pha xe đi ngược chiều hắt bóng loáng dài trên mặt đường.",
   "en": "A dark asphalt street covered with a smooth wet water film at night with oncoming car headlights reflecting brightly across the road."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
