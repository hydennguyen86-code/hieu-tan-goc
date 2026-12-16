(function (root) {
  'use strict';
  /* KHTN 7 KNTT Bai 15 "Nang luong anh sang. Tia sang, vung toi". v2: energy, straight path, beam types,
   * umbra/penumbra with a measurable rule, eclipses and tree shadows (descriptive), myth callouts, numeric + classify. */
  var KL = root.KL, T = KL.svg.t;
  var ink = '#172554', edge = '#334155', gold = '#b45309', ray = '#9a3412';

  function bi(vi, en) { return { vi: vi, en: en }; }
  function a(vi, en, fv, fe, correct) {
    return { text: bi(vi, en), feedback: bi(fv, fe), correct: correct === true };
  }
  function q(id, kind, vi, en, options, ev, ee, extra) {
    return Object.assign({ id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(ev, ee) }, extra || {});
  }
  function card(id, vi, en, bv, be) { return { id: id, front: bi(vi, en), back: bi(bv, be) }; }
  function label(x, y, vi, en, size, fill) { return T(x, y, vi, en, { fill: fill || ink, weight: 700, size: size }); }
  function line(x1, y1, x2, y2, color, width, extra) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + width + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (extra || '') + '/>';
  }
  function circle(x, y, r, fill, stroke) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2"' : '') + '/>';
  }
  function panel(x, y, width, height) {
    return '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" rx="12" fill="#fff" stroke="#94a3b8"/>';
  }
  function canvas(w, h, content) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="#f8fafc"/>' + content + '</svg>';
  }
  function poly(points, fill, opacity) {
    return '<polygon points="' + points.map(function (p) { return p.join(','); }).join(' ') + '" fill="' + fill + '"' + (opacity ? ' opacity="' + opacity + '"' : '') + '/>';
  }

  /* source / blocker / screen cross-section used by several figures */
  function diagram(x, width, lampHalf, mid) {
    var middle = mid || 156, source = x + 22, object = x + 114, screen = x + width - 16;
    var ratio = (screen - source) / (object - source);
    var block = 18, lamp = lampHalf || 22;
    var outer = -lamp + ratio * (block + lamp), inner = lamp + ratio * (block - lamp);
    var shapes = '<path d="M' + object + ' ' + (middle - block) + ' L' + screen + ' ' + (middle - outer) +
      ' V' + (middle + outer) + ' L' + object + ' ' + (middle + block) + ' Z" fill="#93c5fd"/>' +
      '<path d="M' + object + ' ' + (middle - block) + ' L' + screen + ' ' + (middle - inner) +
      ' V' + (middle + inner) + ' L' + object + ' ' + (middle + block) + ' Z" fill="#1e293b"/>';
    [-lamp, lamp].forEach(function (s) {
      [-block, block].forEach(function (b) {
        shapes += line(source, middle + s, screen, middle + s + ratio * (b - s), gold, 1.4);
      });
    });
    return shapes + line(source, middle - lamp, source, middle + lamp, gold, 7) +
      line(object, middle - block, object, middle + block, edge, 8) +
      line(screen, middle - outer - 8, screen, middle + outer + 8, edge, 2);
  }

  /* ---------- figures ---------- */
  var hookFigure = {
    svg: canvas(640, 250, panel(8, 10, 624, 232) +
      circle(150, 90, 13, '#fde68a', gold) + line(150, 103, 150, 118, edge, 4) + rect(100, 118, 100, 10, edge, ' rx="3"') +
      rect(380, 84, 190, 22, '#fef9c3', ' stroke="' + gold + '" stroke-width="2" rx="6"') +
      rect(105, 168, 90, 22, '#fcd9b6', ' stroke="#9a3412" stroke-width="1.5" rx="10"') +
      rect(425, 168, 90, 22, '#fcd9b6', ' stroke="#9a3412" stroke-width="1.5" rx="10"') +
      rect(30, 200, 580, 8, '#cbd5e1') +
      label(150, 36, 'Đèn bàn nhỏ', 'Small desk lamp', 16) + label(475, 36, 'Đèn tuýp dài', 'Long tube light', 16) +
      label(150, 232, 'Bàn tay cách mặt bàn 10 cm', 'Hand 10 cm above the table', 16) + label(475, 232, 'Bàn tay cách mặt bàn 10 cm', 'Hand 10 cm above the table', 16)),
    alt: bi('Hai bàn tay đặt cách mặt bàn như nhau: một bàn tay dưới đèn bàn nhỏ, một bàn tay dưới đèn tuýp dài.', 'Two hands at the same height above a table: one under a small desk lamp, one under a long tube light.')
  };

  function cardRow(y, off, pass) {
    var out = circle(64, y, 9, '#fde68a', gold);
    [190, 310, 430].forEach(function (x, i) {
      var hy = y + (i === 1 ? off : 0);
      out += rect(x - 6, y - 40, 12, hy - 7 - (y - 40), edge) + rect(x - 6, hy + 7, 12, y + 40 - hy - 7, edge);
    });
    out += line(74, y, pass ? 515 : 304, y, ray, 3);
    out += rect(515, y - 40, 12, 80, pass ? '#fef3c7' : '#e2e8f0', ' stroke="' + edge + '" stroke-width="2"');
    out += pass ? circle(521, y, 7, '#f59e0b') : circle(296, y, 5, '#f59e0b');
    return out;
  }
  var figStraight = {
    svg: canvas(640, 300, panel(8, 8, 624, 284) + cardRow(105, 0, true) + cardRow(238, 20, false) +
      label(580, 103, 'Màn sáng', 'Screen lit', 16) + label(580, 236, 'Màn tối', 'Screen dark', 16) +
      label(320, 30, 'Ba lỗ thẳng hàng thì ánh sáng tới màn', 'Holes in line: light reaches the screen', 16) +
      label(320, 172, 'Lỗ giữa lệch thì bìa đặc chặn chùm', 'Middle hole off: solid card stops the beam', 16)),
    alt: bi('Ở hàng trên, ba tấm bìa có lỗ thẳng hàng nên chùm hẹp tới màn. Ở hàng dưới, lỗ giữa lệch nên chùm bị chặn ở tấm bìa thứ hai.', 'Top row: three cards with holes in line, the narrow beam reaches the screen. Bottom row: the middle hole is off, the beam is stopped at the second card.')
  };

  function beamPanel(x, type) {
    var x0 = x + 26, x1 = x + 196, cy = 120, out = '';
    var offs = [-48, -24, 0, 24, 48];
    function y(off, t) { return cy + (type === 'parallel' ? off : type === 'convergent' ? off * (1 - t / 0.7) : off * t); }
    var top = [], bot = [];
    for (var i = 0; i <= 10; i++) { top.push([x0 + (x1 - x0) * i / 10, y(-48, i / 10)]); bot.unshift([x0 + (x1 - x0) * i / 10, y(48, i / 10)]); }
    out += poly(top.concat(bot), '#fde68a', 0.6);
    offs.forEach(function (o) {
      out += line(x0, y(o, 0), x1, y(o, 1), ray, 1.8);
      var mx = x0 + (x1 - x0) * 0.5, my = y(o, 0.5);
      out += '<path d="M' + (mx - 7) + ' ' + (my - 4) + ' L' + (mx + 3) + ' ' + my + ' L' + (mx - 7) + ' ' + (my + 4) + '" fill="none" stroke="' + ray + '" stroke-width="1.8" transform="rotate(' +
        Math.round(Math.atan2(y(o, 0.55) - y(o, 0.45), (x1 - x0) * 0.1) * 57.3) + ' ' + mx + ' ' + my + ')"/>';
    });
    out += type === 'divergent' ? circle(x0, cy, 8, '#fde68a', gold) : line(x0, cy - 54, x0, cy + 54, gold, 8, ' stroke-linecap="round"');
    if (type === 'convergent') out += circle(x0 + (x1 - x0) * 0.7, cy, 5, '#dc2626');
    return out;
  }
  var figBeams = {
    svg: canvas(700, 262, panel(6, 8, 224, 246) + panel(238, 8, 224, 246) + panel(470, 8, 224, 246) +
      beamPanel(6, 'parallel') + beamPanel(238, 'convergent') + beamPanel(470, 'divergent') +
      label(118, 204, 'Chùm song song', 'Parallel beam', 17) + label(350, 204, 'Chùm hội tụ', 'Convergent beam', 17) + label(582, 204, 'Chùm phân kì', 'Divergent beam', 17)),
    alt: bi('Ba chùm sáng: song song (các tia cách đều nhau), hội tụ (các tia gặp nhau ở một điểm) và phân kì (các tia tỏa ra từ một điểm).', 'Three beams: parallel (rays stay the same distance apart), convergent (rays meet at a point) and divergent (rays spread from a point).')
  };

  var shadowFigure = {
    svg: canvas(640, 330, panel(8, 8, 624, 314) +
      label(320, 34, 'Nguồn rộng tạo vùng nửa tối', 'Wide sources create partial shadow', 20) +
      diagram(113, 385, 10, 190) +
      label(135, 304, 'Nguồn', 'Source', 16) + label(227, 304, 'Vật chắn', 'Blocker', 16) + label(482, 304, 'Màn', 'Screen', 16) +
      label(570, 132, 'Nửa tối', 'Partial', 14, '#1d4ed8') + label(570, 196, 'Tối', 'Full', 14) + label(570, 262, 'Nửa tối', 'Partial', 14, '#1d4ed8')),
    alt: bi('Bốn tia biên đi từ hai đầu nguồn qua hai mép vật chắn. Trên màn, vùng tối nằm giữa hai vùng nửa tối.', 'Four boundary rays run from the ends of the source past the blocker’s edges. On the screen, full shadow lies between two partial shadows.')
  };

  var eclipseFigure = (function () {
    var x0 = 90, x1 = 380, x2 = 560, cy = 140, H = 60, b = 26, r = (x2 - x0) / (x1 - x0);
    var outer = -H + r * (b + H), inner = Math.max(0, H + r * (b - H));
    var s = poly([[x1, cy - b], [x2, cy - outer], [x2, cy + outer], [x1, cy + b]], '#93c5fd', 0.7) +
      poly([[x1, cy - b], [x2, cy - inner], [x2, cy + inner], [x1, cy + b]], '#1e293b', 0.9);
    [[-H, -b], [-H, b], [H, -b], [H, b]].forEach(function (p) { s += line(x0, cy + p[0], x2, cy + p[0] + r * (p[1] - p[0]), gold, 1.2); });
    return {
      svg: canvas(700, 306, panel(8, 8, 684, 290) + s +
        circle(x0, cy, H, '#fde68a', gold) + circle(x1, cy, b, '#94a3b8', edge) + circle(600, cy, 44, '#bfdbfe', '#1d4ed8') +
        label(116, 236, 'Mặt Trời (nguồn rộng)', 'Sun (wide source)', 17) + label(x1, 236, 'Mặt Trăng', 'Moon', 17) + label(618, 236, 'Trái Đất', 'Earth', 17) +
        label(476, 36, 'Vùng nửa tối cho nhật thực một phần', 'Partial shadow: partial solar eclipse', 17, '#1d4ed8') +
        label(476, 276, 'Vùng tối (rất nhỏ) cho nhật thực toàn phần', 'Full shadow (tiny): total solar eclipse', 17) +
        label(116, 40, 'Không theo tỉ lệ', 'Not to scale', 17, edge)),
      alt: bi('Mặt Trời là nguồn rộng, Mặt Trăng là vật chắn, Trái Đất là màn. Vùng nửa tối rộng, vùng tối rất nhỏ chạm tới Trái Đất. Hình không theo tỉ lệ.', 'The Sun is a wide source, the Moon is the blocker and the Earth is the screen. A broad partial shadow and a tiny full shadow reach the Earth. Not to scale.')
    };
  })();

  function treePanel(px, elevDeg, lbVi, lbEn) {
    var gy = 205, top = 125, hgt = gy - top, len = hgt / Math.tan(elevDeg * Math.PI / 180), tx = px + 90;
    var tipX = tx + len, k = (gy - 40) / hgt, sunX = tipX - len * k, sunY = gy - hgt * k;
    sunY = Math.max(sunY, 34);
    var kk = (gy - sunY) / hgt; sunX = tipX - len * kk;
    return line(px, gy, px + 300, gy, '#94a3b8', 3) + line(sunX, sunY, tipX, gy, '#f59e0b', 1.8, ' stroke-dasharray="5 4"') +
      line(tx, gy, tx + len, gy, '#1e293b', 7) + rect(tx - 4, top, 8, hgt, '#78350f') + circle(tx, top - 12, 22, '#4d7c0f') +
      circle(sunX, sunY, 14, '#fde68a', gold) + label(px + 150, 244, lbVi, lbEn, 17);
  }
  var treeFigure = {
    svg: canvas(700, 280, panel(8, 8, 342, 264) + panel(358, 8, 334, 264) + treePanel(26, 62, 'Lúc trưa Mặt Trời cao, bóng ngắn', 'Noon: Sun high, short shadow') +
      treePanel(372, 30, 'Lúc chiều Mặt Trời thấp, bóng dài', 'Afternoon: Sun low, long shadow')),
    alt: bi('Hai cây giống nhau. Trưa Mặt Trời cao, bóng ngắn. Chiều Mặt Trời thấp, bóng dài hơn nhiều.', 'Two identical trees. At noon the Sun is high and the shadow is short. In the afternoon the Sun is low and the shadow is much longer.')
  };

  var overview = {
    svg: canvas(700, 300, panel(8, 10, 220, 280) + panel(240, 10, 220, 280) + panel(472, 10, 220, 280) +
      label(118, 40, 'Ánh sáng đi thẳng', 'Light travels straight', 16) +
      line(34, 110, 200, 110, ray, 2) + line(34, 140, 200, 140, ray, 2) + line(34, 170, 200, 170, ray, 2) + line(34, 95, 34, 185, gold, 7) +
      '<path d="M120 105l8 5-8 5m0 20l8 5-8 5m0 20l8 5-8 5" fill="none" stroke="' + ray + '" stroke-width="2"/>' +
      label(118, 224, 'Tia chỉ hướng đi', 'Ray: direction', 14) + label(118, 256, 'Chùm có bề rộng', 'Beam: has width', 14) +
      label(350, 40, 'Vật chắn tạo bóng', 'A blocker casts a shadow', 16) + diagram(240, 220) +
      label(350, 256, 'Tối giữa, nửa tối hai bên', 'Dark centre, partial sides', 14) +
      label(582, 40, 'Ánh sáng mang năng lượng', 'Light carries energy', 16) +
      circle(510, 130, 16, '#fde68a', gold) + line(530, 120, 590, 100, ray, 2) + line(530, 130, 590, 130, ray, 2) + line(530, 140, 590, 160, ray, 2) +
      rect(596, 80, 70, 52, '#1e3a8a', ' rx="4"') + rect(596, 152, 70, 40, '#0f172a', ' rx="3"') +
      label(582, 224, 'Pin ra điện, bìa đen nóng', 'Panel: electricity. Black card: warmth', 14)),
    alt: bi('Ba nhóm ý: ánh sáng đi thẳng (tia và chùm), vật chắn tạo vùng tối và nửa tối, ánh sáng mang năng lượng tới pin và bìa đen.', 'Three ideas: light travels straight (rays and beams), a blocker makes full and partial shadow, and light carries energy to a panel and a black card.')
  };

  /* ---------- Picture-first kit (v3): one idea per 400-wide card, big shapes, short labels.
   * KL.svg.t puts the English line UNDER the Vietnamese one (VI+EN mode), so every label keeps ~1 font-size free below it. */
  var BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', SUN = '#fde68a', PEN = '#93c5fd', UMB = '#1e293b';
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lb(color, size) { return { size: size || 18, weight: 800, fill: color || ink }; }
  function grp(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function f1(n) { return Math.round(n * 10) / 10; }
  /* a light ray: straight line with a small arrowhead in the middle (direction of travel) */
  function rayLine(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), mx = x1 + (x2 - x1) * 0.55, my = y1 + (y2 - y1) * 0.55, k = 12;
    return line(f1(x1), f1(y1), f1(x2), f1(y2), color || ray, w || 3.5, ' stroke-linecap="round"') +
      '<path d="M' + f1(mx - k * Math.cos(a - 0.5)) + ',' + f1(my - k * Math.sin(a - 0.5)) + ' L' + f1(mx) + ',' + f1(my) + ' L' + f1(mx - k * Math.cos(a + 0.5)) + ',' + f1(my - k * Math.sin(a + 0.5)) +
      '" fill="none" stroke="' + (color || ray) + '" stroke-width="' + (w || 3.5) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function bulb(x, y, r) { return circle(x, y, r || 16, SUN, gold) + '<circle cx="' + x + '" cy="' + y + '" r="' + ((r || 16) + 7) + '" fill="none" stroke="' + SUN + '" stroke-width="4" opacity="0.7"/>'; }
  function sunAt(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fcd34d" stroke="' + gold + '" stroke-width="3"/>'; }
  function heat(x, y, n) {
    var s = '';
    for (var i = 0; i < (n || 3); i++) s += '<path d="M' + (x + i * 14) + ',' + y + ' q6,-7 0,-14 q-6,-7 0,-14" fill="none" stroke="' + RED + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }
  function fan(x, y, spin, stick) {
    var s = '';
    [0, 120, 240].forEach(function (a) { s += '<ellipse cx="' + x + '" cy="' + (y - 15) + '" rx="7" ry="15" fill="#60a5fa" stroke="' + BLUE + '" stroke-width="2" transform="rotate(' + a + ' ' + x + ' ' + y + ')"/>'; });
    s += circle(x, y, 5, ink) + (stick ? line(x, y + 5, x, y + 44, edge, 4) : '');
    if (spin) s += '<path d="M' + (x + 26) + ',' + (y - 22) + ' A34,34 0 0 1 ' + (x + 30) + ',' + (y + 18) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M' + (x + 22) + ',' + (y + 12) + ' L' + (x + 30) + ',' + (y + 18) + ' L' + (x + 36) + ',' + (y + 9) + '" fill="none" stroke="' + GREEN + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
    return s;
  }
  function thermo(x, y, hot) {
    return '<rect x="' + (x - 7) + '" y="' + y + '" width="14" height="70" rx="7" fill="#fff" stroke="' + edge + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 3) + '" y="' + (y + (hot ? 10 : 42)) + '" width="6" height="' + (hot ? 62 : 30) + '" fill="' + (hot ? RED : '#2563eb') + '"/>' +
      circle(x, y + 76, 11, hot ? RED : '#2563eb', edge);
  }

  /* --- rays and beams --- */
  var picRay = pic(bulb(60, 100, 18) + rayLine(86, 100, 370, 100, ray, 4.5) +
    T(225, 54, 'tia sáng', 'light ray', lb(ray, 22)) +
    T(210, 160, 'đường thẳng + mũi tên', 'straight line + arrow', lb(ink, 19)));
  function artBeam() {
    return '<path d="M96,74 L380,26 L380,174 L96,126 Z" fill="' + SUN + '" opacity="0.7"/>' +
      '<rect x="22" y="84" width="58" height="32" rx="6" fill="#475569"/><path d="M80,80 L98,68 L98,132 L80,120 Z" fill="#334155"/>' +
      rayLine(100, 82, 380, 44) + rayLine(100, 100, 380, 100) + rayLine(100, 118, 380, 156);
  }
  var picBeam = pic(artBeam() + T(220, 206, 'chùm sáng: vô số tia', 'a beam: countless rays', lb(ink, 19)), 236);
  var picParallel = pic(sunAt(40, 38, 24) + line(20, 160, 390, 160, '#a16207', 4) +
    [0, 1, 2, 3, 4].map(function (k) { return rayLine(70 + 58 * k, 30, 130 + 58 * k, 156); }).join('') +
    T(200, 196, 'song song: bề rộng không đổi', 'parallel: the width stays the same', lb(ink, 18)), 228);
  var picConverge = pic('<ellipse cx="130" cy="100" rx="11" ry="76" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="3"/>' +
    [44, 72, 100, 128, 156].map(function (y) { return rayLine(20, y, 128, y) + rayLine(134, y, 300, 100); }).join('') +
    line(300, 50, 300, 150, '#a16207', 4) + circle(300, 100, 8, '#f59e0b') +
    T(200, 206, 'hội tụ: gặp nhau ở một điểm', 'convergent: the rays meet at a point', lb(ink, 18)), 236);
  var picDiverge = pic(bulb(70, 100, 14) +
    [30, 65, 100, 135, 170].map(function (y) { return rayLine(92, 100 + (y - 100) * 0.08, 370, y); }).join('') +
    T(220, 210, 'phân kì: toả ra từ một điểm', 'divergent: spreading from a point', lb(ink, 18)), 236);
  function artThree() {
    return grp(4, 4, 0.58, beamPanel(0, 'parallel')) + grp(136, 4, 0.58, beamPanel(0, 'convergent')) + grp(268, 4, 0.58, beamPanel(0, 'divergent'));
  }
  var picThree = pic(artThree() + T(70, 140, 'song song', 'parallel', lb(ink, 18)) + T(200, 140, 'hội tụ', 'convergent', lb(ink, 18)) + T(332, 140, 'phân kì', 'divergent', lb(ink, 18)) +
    T(200, 200, 'mỗi tia vẫn là đường thẳng', 'every ray is still straight', lb(ray, 19)), 230);

  /* --- shadows: one cross-section used by several cards (to scale, computed, not drawn by eye) ---
   * source at x=60 (half-width a), blocker at x=180 (half-height 22), screen at x=340, axis y=100 */
  var SX = 60, BX = 180, WX = 340, CY = 100, BH = 22;
  function onScreen(sy, by) { return sy + (by - sy) * (WX - SX) / (BX - SX); }   /* y where the ray (SX,sy)->(BX,by) meets the screen */
  function atBlocker(px, py, sy) { return py + (sy - py) * (px - BX) / (px - SX); } /* y at the blocker of the sight line from P to (SX,sy) */
  function shadowArt(a, rays) {
    var top = CY - BH, bot = CY + BH, oT = onScreen(CY + a, top), oB = onScreen(CY - a, bot), iT = onScreen(CY - a, top), iB = onScreen(CY + a, bot);
    var s = poly([[BX, top], [WX, oT], [WX, oB], [BX, bot]], PEN, 0.85) + poly([[BX, top], [WX, iT], [WX, iB], [BX, bot]], UMB);
    if (rays) [[CY - a, top], [CY - a, bot], [CY + a, top], [CY + a, bot]].forEach(function (p) { s += line(SX, p[0], WX, f1(onScreen(p[0], p[1])), gold, 1.6); });
    s += rect(WX + 2, 12, 12, f1(oT - 12), '#facc15') + rect(WX + 2, f1(oB), 12, f1(188 - oB), '#facc15') +
      rect(WX + 2, f1(oT), 12, f1(iT - oT), PEN) + rect(WX + 2, f1(iB), 12, f1(oB - iB), PEN) + rect(WX + 2, f1(iT), 12, f1(iB - iT), UMB);
    s += line(WX, 12, WX, 188, edge, 3) + line(BX, top, BX, bot, edge, 10, ' stroke-linecap="round"');
    s += a ? line(SX, CY - a, SX, CY + a, gold, 9, ' stroke-linecap="round"') : circle(SX, CY, 8, SUN, gold);
    return s;
  }
  function dot(x, y, c) { return circle(x, f1(y), 6, c || RED, '#fff'); }
  function cross(x, y) { return '<path d="M' + (x - 8) + ',' + f1(y - 8) + ' l16,16 m0,-16 l-16,16" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>'; }
  function sight(px, py, sy) {     /* from P back towards the source end sy: blocked or not */
    var yb = atBlocker(px, py, sy), hit = Math.abs(yb - CY) <= BH;
    return hit ? line(px, py, BX, f1(yb), MUTED, 3, ' stroke-dasharray="7 5"') + cross(BX - 12, yb)
      : line(px, py, SX, sy, '#f59e0b', 3.5, ' stroke-dasharray="7 5"');
  }

  /* opaque, transparent, translucent */
  var picMaterials = pic([['đục', 'opaque', '#92400e', 0], ['trong suốt', 'transparent', '#bfdbfe', 2], ['mờ', 'translucent', '#e2e8f0', 1]].map(function (m, i) {
    var cx = 67 + i * 133, s = bulb(cx, 36, 12) + rect(cx - 54, 140, 108, 8, ['#334155', '#fde68a', '#facc15'][m[3]], ' rx="3"');
    [-16, 0, 16].forEach(function (d) {
      var x2 = cx + d * (140 - 44) / (80 - 44);
      s += m[3] ? line(cx, 44, f1(x2), 140, '#f59e0b', m[3] === 2 ? 3.5 : 2.5, m[3] === 1 ? ' stroke-dasharray="5 5"' : '') : line(cx, 44, cx + d, 80, '#f59e0b', 3.5);
    });
    return s + rect(cx - 40, 80, 80, 18, m[2], ' stroke="' + edge + '" stroke-width="2" rx="4"' + (m[3] === 2 ? ' opacity="0.8"' : '')) + T(cx, 180, m[0], m[1], lb(ink, 18));
  }).join(''));
  var picLookP = pic(shadowArt(24) + dot(WX, 50, '#7c3aed') + T(WX - 14, 44, 'P', 'P', { size: 20, weight: 800, fill: '#7c3aed', anchor: 'end' }) +
    T(380, 66, '?', '?', { size: 30, weight: 800, fill: '#7c3aed' }) +
    T(60, 214, 'nguồn', 'source', lb(gold, 17)) + T(180, 214, 'vật chắn', 'blocker', lb(ink, 17)) + T(330, 214, 'màn', 'screen', lb(ink, 17)), 240);
  var picUmbra = pic(shadowArt(24) + sight(WX, 100, CY - 24) + sight(WX, 100, CY + 24) + dot(WX, 100, '#7c3aed') + T(WX + 22, 92, 'P', 'P', { size: 18, weight: 800, fill: '#7c3aed' }) +
    T(200, 214, 'che cả nguồn: vùng tối', 'whole source hidden: full shadow', lb(ink, 18)), 240);
  var picPenumbra = pic(shadowArt(24) + sight(WX, 50, CY - 24) + sight(WX, 50, CY + 24) + dot(WX, 50, '#7c3aed') + T(WX + 22, 42, 'P', 'P', { size: 18, weight: 800, fill: '#7c3aed' }) +
    T(200, 214, 'che một phần: vùng nửa tối', 'part hidden: partial shadow', lb(BLUE, 18)), 240);
  var picPoint = pic(shadowArt(0, true) + T(200, 214, 'nguồn điểm: rìa bóng sắc', 'point source: sharp edge', lb(ink, 18)), 240);

  /* --- why the partial shadow widens (upper band only; same geometry) --- */
  var oTop = onScreen(CY + 24, CY - BH), iTop = onScreen(CY - 24, CY - BH);
  var picEdgeRays = pic(shadowArt(24) + line(SX, CY + 24, WX, f1(oTop), RED, 4) + line(SX, CY - 24, WX, f1(iTop), BLUE, 4) +
    '<path d="M' + (WX + 20) + ',' + f1(oTop) + ' h10 V' + f1(iTop) + ' h-10" fill="none" stroke="' + ink + '" stroke-width="2.5"/>' +
    T(200, 214, 'hai tia biên kẹp dải nửa tối', 'two edge rays frame the band', lb(ink, 18)), 240);
  var picSameEdge = pic(line(40, 64, 40, 136, gold, 9, ' stroke-linecap="round"') + line(180, 100, 180, 190, edge, 10, ' stroke-linecap="round"') +
    line(40, 64, 380, f1(100 + (100 - 64) / 140 * 200), BLUE, 4) + line(40, 136, 380, f1(100 - (136 - 100) / 140 * 200), RED, 4) + circle(180, 100, 7, '#fff', ink) +
    T(290, 34, 'cùng một mép', 'the same edge', lb(ink, 18)) + T(110, 214, 'thẳng, tách đều', 'straight, spreading evenly', lb(ink, 18)), 240);
  var picDouble = (function () {
    var ex = 60, ey = 150, k1 = -46 / 120, k2 = 2 / 120, s = '';
    function band(x, lab) {
      var y1 = ey + k1 * (x - ex), y2 = ey + k2 * (x - ex);
      return line(x, f1(y1 - 16), x, f1(y2 + 16), edge, 3) + rect(x + 2, f1(y1), 10, f1(y2 - y1), PEN) +
        T(x + 18, f1((y1 + y2) / 2 + 6), lab, lab, { size: 20, weight: 800, fill: BLUE, anchor: 'start' });
    }
    s += line(ex, ey, ex, 196, edge, 10, ' stroke-linecap="round"') + line(ex, ey, 380, f1(ey + k1 * 320), RED, 3.5) + line(ex, ey, 380, f1(ey + k2 * 320), BLUE, 3.5) +
      band(180, 'w') + band(300, '2w') + T(180, 84, 'd', 'd', lb(ink, 20)) + T(300, 30, '2d', '2d', lb(ink, 20));
    return pic(s + T(220, 214, 'xa gấp đôi → rộng gấp đôi', 'twice as far → twice as wide', lb(ink, 18)), 240);
  })();
  var picFormula = (function () {
    var sx = 40, s1 = 112, s2 = 148, bx = 150, by = 118, wx = 330;
    var yO = by + (by - s2) / (bx - sx) * (wx - bx), yI = by + (by - s1) / (bx - sx) * (wx - bx);
    return pic(T(200, 32, 'dải = s × d2 : d1', 'band = s × d2 / d1', lb(BLUE, 22)) +
      poly([[bx, by], [wx, f1(yO)], [wx, f1(yI)]], PEN, 0.85) + line(sx, s2, wx, f1(yO), RED, 3) + line(sx, s1, wx, f1(yI), BLUE, 3) +
      line(sx, s1, sx, s2, gold, 9, ' stroke-linecap="round"') + line(bx, by, bx, 176, edge, 10, ' stroke-linecap="round"') + line(wx, 56, wx, 180, edge, 3) +
      T(22, 136, 's', 's', { size: 20, weight: 800, fill: gold, anchor: 'end' }) + T(366, f1((yO + yI) / 2), 'dải', 'band', lb(BLUE, 17)) +
      line(sx, 200, bx, 200, ink, 2.5) + line(sx, 192, sx, 208, ink, 2.5) + line(bx, 192, bx, 208, ink, 2.5) + line(wx, 192, wx, 208, ink, 2.5) + line(bx, 200, wx, 200, ink, 2.5) +
      T(95, 226, 'd1', 'd1', lb(ink, 18)) + T(240, 226, 'd2', 'd2', lb(ink, 18)), 240);
  })();

  /* --- light carries energy --- */
  var picEnergy = pic(bulb(44, 60, 14) + rayLine(66, 54, 158, 46) + rayLine(66, 70, 292, 96) + fan(190, 46, true) + rect(300, 70, 30, 44, '#0f172a', ' rx="3"') + heat(342, 110, 2) +
    bulb(44, 166, 14) + line(66, 166, 102, 166, ray, 3.5) + rect(106, 130, 14, 72, '#94a3b8', ' stroke="' + edge + '" stroke-width="2" rx="3"') + fan(190, 160, false) + rect(300, 150, 30, 44, '#0f172a', ' rx="3"') +
    T(113, 228, 'tấm chắn', 'shield', lb(ink, 18)) + T(286, 228, 'quạt đứng, bìa nguội', 'fan stops, card stays cool', lb(MUTED, 18)), 252);
  var picEclipseSmall = pic(
    poly([[180, 108], [326, 68], [326, 176], [180, 136]], '#93c5fd', 0.7) +
    poly([[180, 108], [326, 118], [326, 126], [180, 136]], '#1e293b', 0.9) +
    line(54, 88, 326, 118, gold, 1.2) + line(54, 156, 326, 126, gold, 1.2) +
    line(54, 88, 326, 176, gold, 1.2) + line(54, 156, 326, 68, gold, 1.2) +
    circle(54, 122, 34, '#fde68a', gold) + circle(180, 122, 14, '#94a3b8', edge) + circle(336, 122, 30, '#bfdbfe', '#1d4ed8') +
    T(108, 28, 'nửa tối: một phần', 'partial shadow', lb('#1d4ed8', 18)) +
    T(302, 28, 'vùng tối: toàn phần', 'full shadow', lb(ink, 18)) +
    T(54, 194, 'Mặt Trời', 'Sun', lb('#b45309', 18)) +
    T(180, 194, 'Mặt Trăng', 'Moon', lb(ink, 18)) +
    T(336, 194, 'Trái Đất', 'Earth', lb('#1d4ed8', 18)), 230);
  var picBlackWhite = pic(bulb(200, 40, 16) + rayLine(186, 58, 116, 136) + rayLine(214, 58, 284, 136) +
    rect(70, 140, 90, 22, '#0f172a', ' rx="4"') + heat(74, 128, 3) + rect(240, 140, 90, 22, '#ffffff', ' stroke="' + edge + '" stroke-width="2" rx="4"') + rayLine(290, 138, 350, 70, '#f59e0b', 2.5) +
    T(115, 196, 'bìa đen: ấm hơn', 'black card: warmer', lb(RED, 17)) + T(290, 196, 'bìa trắng: ấm ít', 'white card: less warm', lb(MUTED, 17)), 226);
  function artSolar() {
    return sunAt(44, 44, 26) + rayLine(66, 60, 130, 96) + rayLine(54, 74, 116, 118) + rayLine(76, 46, 154, 76) +
      '<path d="M96,140 L150,66 L210,90 L156,164 Z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="3"/><path d="M123,103 L183,127 M126,153 L180,78" stroke="#93c5fd" stroke-width="2"/>' +
      '<path d="M190,128 C240,150 260,120 300,118" fill="none" stroke="' + edge + '" stroke-width="3.5"/>' + fan(322, 86, true, true);
  }
  var picSolar = pic(artSolar() + T(200, 204, 'ánh sáng → điện', 'light → electricity', lb(GREEN, 20)), 232);
  var picShade = (function () {
    var g = 170, s = sunAt(40, 36, 24) + line(10, g, 390, g, '#a16207', 4);
    s += '<ellipse cx="238" cy="' + g + '" rx="66" ry="7" fill="' + UMB + '" opacity="0.45"/>';
    s += rect(165, 112, 10, g - 112, '#78350f') + circle(170, 92, 32, '#4d7c0f');
    s += rayLine(70, 110, 130, g, '#f59e0b', 3) + rayLine(72, 42, 148, 118, '#f59e0b', 3) + rayLine(240, 40, 370, g, '#f59e0b', 3);
    s += thermo(40, 84, true) + thermo(250, 84, false);
    return pic(s + T(60, 200, 'nắng: nóng', 'sun: hot', lb(RED, 17)) + T(250, 200, 'bóng râm: mát', 'shade: cooler', lb('#2563eb', 17)), 228);
  })();

  /* Summary: the whole lesson as a picture map */
  var figMap = (function () {
    function panel(x, y, art, l) {
      return '<rect x="' + x + '" y="' + y + '" width="320" height="236" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' + art +
        T(x + 160, y + 196, l[0], l[1], lb(l[2] || ink, 20));
    }
    return '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="600" fill="#f8fafc"/>' +
      panel(10, 12, grp(20, 18, 0.75, artBeam()), ['Ánh sáng truyền thẳng', 'Light travels straight', ray]) +
      panel(430, 12, grp(440, 24, 0.75, artThree()), ['Song song, hội tụ, phân kì', 'Parallel, convergent, divergent']) +
      panel(10, 352, grp(30, 362, 0.72, shadowArt(24, true)), ['Vùng tối và vùng nửa tối', 'Full and partial shadow', BLUE]) +
      panel(430, 352, grp(450, 360, 0.72, artSolar()), ['Mang năng lượng: nóng, điện', 'Carries energy: heat, electricity', GREEN]) +
      '<circle cx="380" cy="300" r="96" fill="#fef3c7" stroke="' + gold + '" stroke-width="4"/>' + circle(380, 262, 14, SUN, gold) +
      T(380, 306, 'Ánh sáng', 'Light', lb(ink, 24)) +
      '</svg>';
  })();

  KL.registerLesson({
    id: 'p7-light-shadow', version: 4, minutes: 34,
    summary: bi('Vì sao bóng có khi viền sắc, có khi mờ? Con tự đo bóng và tìm ra quy luật từ những tia sáng đi thẳng.', 'Why do some shadows have sharp edges while others are soft? Measure shadows and find the rule from straight rays of light.'),
    terms: [bi('nguồn sáng', 'light source'), bi('năng lượng ánh sáng', 'light energy'), bi('tia sáng', 'light ray'),
      bi('chùm sáng', 'light beam'), bi('chùm song song', 'parallel beam'), bi('chùm hội tụ', 'convergent beam'), bi('chùm phân kì', 'divergent beam'),
      bi('vùng tối', 'umbra (full shadow)'), bi('vùng nửa tối', 'penumbra (partial shadow)'), bi('nhật thực', 'solar eclipse'), bi('nguyệt thực', 'lunar eclipse')],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Tia sáng và vùng tối, phần 1', en: 'Light rays and shadows, part 1' },
        url: 'https://www.youtube.com/watch?v=a18y7VbjyzI' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Tia sáng và vùng tối, phần 2', en: 'Light rays and shadows, part 2' },
        url: 'https://www.youtube.com/watch?v=kZvI2X7rXU0' },
      { kind: 'video', lang: 'en', source: 'ThinkTac', verified: '2026-11-30',
        title: { vi: 'Vùng tối và vùng nửa tối', en: 'Umbra and penumbra' },
        url: 'https://www.youtube.com/watch?v=rgzCJMITswA' },
      { kind: 'search', lang: 'vi', source: 'YouTube', title: bi('Nhật thực và nguyệt thực giải thích bằng bóng', 'Solar and lunar eclipse explained with shadows (Vietnamese)'),
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('nhật thực toàn phần một phần vùng tối nửa tối giải thích lớp 7') }
    ],
    steps: {
      hook: {
        scenario: bi('Con giơ bàn tay dưới đèn bàn nhỏ, bóng trên mặt bàn có viền rõ nét. Rồi con giơ đúng bàn tay ấy, ở đúng độ cao ấy, dưới một đèn tuýp dài.', 'You hold a hand under a small desk lamp and the shadow on the table has a clear edge. Then you hold the same hand at the same height under a long tube light.'),
        figure: hookFigure,
        prompt: bi('Viền bóng bàn tay sẽ ra sao khi đổi sang đèn tuýp?', 'What will the edge of the hand’s shadow look like under the tube light?'),
        options: [{ text: bi('Viền bóng mờ đi', 'The edge gets blurry') },
          { text: bi('Viền bóng sắc hơn', 'The edge gets sharper') },
          { text: bi('Viền bóng giữ nguyên', 'The edge stays the same') }],
        answer: 0,
        reveal: bi('Đèn tuýp là nguồn rộng. Chỗ gần viền bóng chỉ bị che một phần của đèn nên vẫn nhận ánh sáng, và viền thành một dải mờ. Con sẽ tự đo dải ấy ở bước sau.', 'The tube is a wide source. Spots near the edge of the shadow are hidden from only part of the tube, so they still get light and the edge becomes a soft band. You will measure that band next.')
      },
      explore: {
        intro: bi('Bốn phần thí nghiệm, mỗi phần đổi một thứ. Phần 1 và 2 cho con thấy ánh sáng đi thế nào. Phần 3 nói về bóng, con hãy đọc các số đo. Phần 4 nói về năng lượng.', 'Four parts, each changing one thing. Parts 1 and 2 show how light travels. Part 3 is about shadows: read the measurements. Part 4 is about energy.'),
        widget: 'p7-light-shadow/shadow-lab',
        tasks: [
          { id: 'straight', auto: true, text: bi('Ở phần 1, con dời lỗ của bìa 2. Hãy tìm lúc chùm hẹp tới màn và lúc nó bị chặn.', 'Part 1: move the hole of card 2. Find when the narrow beam reaches the screen and when it is stopped.') },
          { id: 'beams', auto: true, text: bi('Ở phần 2, con xem cả ba loại chùm. Chùm nào thu hẹp dần, chùm nào mở rộng dần?', 'Part 2: view all three beams. Which one narrows, which one widens?') },
          { id: 'compare-source', auto: true, text: bi('Ở phần 3, con so rìa bóng của nguồn điểm (0 cm) với nguồn rộng.', 'Part 3: compare the shadow edge for a point source (0 cm) with a wide source.') },
          { id: 'compare-screen', auto: true, text: bi('Cũng ở phần 3, con giữ nguồn rộng rồi dời màn gần, sau đó dời xa. Ghi lại bề rộng mỗi dải nửa tối.', 'Part 3: keep the source wide and move the screen near, then far. Note the width of each partial-shadow band.') },
          { id: 'energy', auto: true, text: bi('Ở phần 4, con bật đèn rồi đặt tấm chắn. Điều gì xảy ra với quạt và bìa đen?', 'Part 4: switch the lamp on, then put in the shield. What happens to the fan and the black card?') }
        ]
      },
      why: {
        blocks: [
          { type: 'text', text: bi('Ở phần 1, chùm hẹp chỉ tới màn khi ba lỗ **thẳng hàng**. Lệch lỗ giữa một chút là bìa chặn ngay. Vệt nắng qua khe cửa cũng thẳng. Vậy trong không khí, ánh sáng truyền theo **đường thẳng**.', 'In part 1 the narrow beam reached the screen only when the three holes were **in line**. Move the middle hole a little and the card stops it. A sunbeam through a door gap is straight too. So in air, light travels in **straight lines**.') },
          Object.assign({ type: 'figure' }, figStraight),
          { type: 'chain', title: bi('Từ đường thẳng đến tia và chùm', 'From straight lines to rays and beams'), items: [
            { svg: picRay, alt: bi('Một bóng đèn và một đường thẳng có mũi tên đi ra: tia sáng.', 'A bulb and a straight line with an arrow coming out: a light ray.'),
              text: bi('Ta vẽ đường đi của ánh sáng bằng đường thẳng có mũi tên: **tia sáng**. Tia chỉ là nét vẽ, không phải sợi dây.', 'We draw the path of light as a straight line with an arrow: a **light ray**. A ray is only a drawn line, not a real thread.') },
            { svg: picBeam, alt: bi('Đèn pin phát ra một chùm sáng rộng màu vàng, bên trong vẽ ba tia đại diện.', 'A flashlight sends out a wide yellow beam, with three sample rays drawn inside.'),
              text: bi('Đèn pin phát ra cả **chùm sáng** có bề rộng, gồm vô số tia. Khi vẽ, ta chỉ chọn vài tia đại diện.', 'A flashlight sends out a whole **beam** with width, made of countless rays. In a drawing we pick a few sample rays.') },
            { svg: picParallel, alt: bi('Các tia nắng song song chiếu xuống mặt đất.', 'Parallel rays of sunlight falling on the ground.'),
              text: bi('Chùm **song song**: các tia không gặp nhau, chùm giữ nguyên bề rộng. Nắng tới mặt đất gần như thế.', 'A **parallel** beam: the rays never meet and the beam keeps its width. Sunlight on the ground is almost like this.') },
            { svg: picConverge, alt: bi('Các tia song song đi qua kính lúp rồi gặp nhau ở một chấm sáng trên tờ giấy.', 'Parallel rays pass through a magnifying glass and meet at one bright spot on the paper.'),
              text: bi('Chùm **hội tụ**: các tia gặp nhau ở một điểm, như kính lúp gom nắng thành chấm nhỏ.', 'A **convergent** beam: the rays meet at one point, like a magnifying glass gathering sunlight into a small spot.') },
            { svg: picDiverge, alt: bi('Các tia toả ra từ một bóng đèn nhỏ.', 'Rays spreading out from a small bulb.'),
              text: bi('Chùm **phân kì**: các tia toả ra từ một điểm, như ánh sáng của một bóng đèn nhỏ.', 'A **divergent** beam: the rays spread out from one point, like light from a small bulb.') },
            { svg: picThree, alt: bi('Ba chùm song song, hội tụ, phân kì; trong mỗi chùm, tia nào cũng là đường thẳng.', 'Parallel, convergent and divergent beams; in each one every ray is a straight line.'),
              text: bi('Loại chùm nào thì mỗi tia vẫn là đường thẳng. Chỉ cách các tia xếp cạnh nhau là khác.', 'Whatever the beam, each ray is still a straight line. Only how the rays sit next to each other differs.') }
          ] },
          Object.assign({ type: 'figure' }, figBeams),
          { type: 'callout', kind: 'myth', text: bi('**Ngộ nhận:** ánh sáng chỉ có ở mấy nét con vẽ. Không phải: ánh sáng lấp đầy cả chùm, tia chỉ là vài nét đại diện. Rọi đèn pin lên tường, con thấy một mảng sáng liền, không phải vài chấm.', '**Myth:** light exists only along the few lines you draw. Not true: light fills the whole beam; rays are just a few sample lines. Shine a flashlight on a wall and you see one lit patch, not a few dots.') },
          { type: 'chain', title: bi('Theo tia để giải thích bóng', 'Follow rays to explain shadows'), items: [
            { svg: picMaterials, alt: bi('Ba bóng đèn chiếu xuống: tấm gỗ đục chặn hết, mặt sàn tối; kính trong cho ánh sáng qua; kính mờ cho qua một phần.', 'Three bulbs shine down: an opaque wooden board stops all light and the floor is dark; clear glass lets light through; frosted glass lets some through.'),
              text: bi('Vật **đục** (gỗ, bìa) chặn ánh sáng; vật **trong suốt** (kính trong) cho qua gần hết; vật **mờ** cho qua một phần.', 'An **opaque** object (wood, card) stops light; a **transparent** one (clear glass) lets almost all through; a **translucent** one lets some through.') },
            { svg: picLookP, alt: bi('Nguồn sáng rộng, vật chắn và màn. Điểm P trên màn có dấu hỏi.', 'A wide light source, a blocker and a screen. Point P on the screen has a question mark.'),
              text: bi('Ánh sáng không uốn quanh vật đục. Điểm P sáng hay tối? Đứng ở P nhìn về nguồn, còn thấy phần nào?', 'Light does not bend round an opaque object. Is point P lit or dark? Standing at P and looking at the source, what can you still see?') },
            { svg: picUmbra, alt: bi('Từ P ở giữa bóng, cả hai đường nhìn về hai đầu nguồn đều bị vật chắn chặn. P ở vùng tối.', 'From P in the middle of the shadow, both sight lines to the two ends of the source are stopped by the blocker. P is in full shadow.'),
              text: bi('Thấy cả nguồn thì P sáng đầy đủ. Vật chắn che cả nguồn: mọi đường sáng tới P bị chặn, P ở **vùng tối**.', 'If P sees the whole source, it is fully lit. If the blocker hides the whole source, every light path is cut: P is in **full shadow**.') },
            { svg: picPenumbra, alt: bi('Từ P gần rìa bóng, đường nhìn tới đầu trên của nguồn vẫn thông, đường tới đầu dưới bị chặn. P ở vùng nửa tối.', 'From P near the edge of the shadow, the sight line to the top of the source is clear and the one to the bottom is blocked. P is in partial shadow.'),
              text: bi('Vật chắn chỉ che **một phần** nguồn: phần còn lại vẫn chiếu tới P. P ở **vùng nửa tối**, sáng hơn vùng tối.', 'If the blocker hides only **part** of the source, the rest still lights P. P is in **partial shadow**, brighter than full shadow.') },
            { svg: picPoint, alt: bi('Nguồn điểm, vật chắn và màn: bóng có rìa sắc, không có vùng nửa tối.', 'A point source, a blocker and a screen: the shadow has a sharp edge and no partial shadow.'),
              text: bi('Nguồn điểm không có "một phần": nó hoặc bị che, hoặc không. Vì vậy chỉ nguồn có bề rộng mới tạo vùng nửa tối.', 'A point source has no "part": it is either hidden or not. So only a source with width makes partial shadow.') }
          ] },
          Object.assign({ type: 'figure' }, shadowFigure),
          { type: 'callout', kind: 'model', text: bi('Hình là một mặt cắt. Vật chắn không cho ánh sáng qua. Ta chỉ xét ánh sáng trực tiếp của một nguồn, bỏ qua ánh sáng hắt từ tường. Màu xanh nhạt đánh dấu vùng nửa tối; bóng thật chuyển độ sáng dần.', 'The diagram is a cross-section. The blocker lets no light through. We count only direct light from one source and ignore light bouncing off walls. Pale blue marks partial shadow; real brightness changes gradually.') },
          { type: 'check', question: q('c-source', 'explain', 'Từ điểm P trên màn, vật chắn che đúng một nửa nguồn rộng. Tại P có ánh sáng thế nào?', 'From screen point P, the blocker hides exactly half of a wide source. What is it like at P?', [
            a('P vẫn nhận ánh sáng trực tiếp từ nửa nguồn còn lộ', 'P still gets direct light from the visible half of the source', 'Đúng vì đường sáng từ nửa nguồn lộ ra không bị chặn, nên P thuộc vùng nửa tối.', 'Right: paths from the visible half are not blocked, so P is in partial shadow.', true),
            a('P tối hẳn, vì chỉ cần che một phần là mất hết ánh sáng', 'P is fully dark, because hiding any part removes all the light', 'Mỗi phần của nguồn gửi ánh sáng riêng. Che nửa này không làm mất ánh sáng của nửa kia, như phần 3 của thí nghiệm cho thấy.', 'Each part of the source sends its own light. Hiding one half does not remove the other half’s light, as part 3 of the lab showed.'),
            a('P sáng bằng chỗ không bị chắn, vì nguồn rộng vẫn đủ sáng', 'P is as bright as unshaded ground, because a wide source is bright enough', 'Một nửa nguồn bị che thì ánh sáng tới P ít hơn chỗ thấy cả nguồn. Trên màn thí nghiệm, vùng nửa tối đậm hơn vùng sáng.', 'With half the source hidden, P gets less light than a spot that sees all of it. On the lab screen the partial shadow is darker than the lit area.')
          ], 'P thuộc vùng nửa tối vì một phần nguồn vẫn có đường sáng tới P.', 'P is in partial shadow because light from part of the source can still reach it.') },
          { type: 'chain', title: bi('Vì sao dải nửa tối rộng ra khi màn xa?', 'Why does partial shadow widen when the screen moves away?'), items: [
            { svg: picEdgeRays, alt: bi('Tia đỏ từ đầu dưới nguồn và tia xanh từ đầu trên nguồn cùng đi sát mép trên vật chắn; giữa hai tia là dải nửa tối trên màn.', 'A red ray from the bottom of the source and a blue ray from the top both graze the top edge of the blocker; between them is the partial-shadow band on the screen.'),
              text: bi('Mỗi dải nửa tối nằm giữa hai **tia biên**: từ hai đầu nguồn, cùng đi sát một mép vật chắn.', 'Each partial-shadow band lies between two **edge rays**: from the two ends of the source, both grazing one edge of the blocker.') },
            { svg: picSameEdge, alt: bi('Hai tia biên cắt nhau ở mép vật chắn rồi đi thẳng, tách xa nhau đều.', 'The two edge rays cross at the blocker’s edge, then go straight and spread apart evenly.'),
              text: bi('Hai tia rời mép vật chắn ở cùng một chỗ, rồi tách xa nhau đều đặn vì ánh sáng đi thẳng.', 'The two rays leave the blocker’s edge at the same spot, then spread apart steadily, because light goes straight.') },
            { svg: picDouble, alt: bi('Màn ở khoảng cách d: dải nửa tối rộng w. Màn ở 2d: dải rộng 2w.', 'Screen at distance d: the band is w wide. Screen at 2d: the band is 2w wide.'),
              text: bi('Màn xa gấp đôi thì hai tia cách nhau gấp đôi. Dải nửa tối rộng tỉ lệ với khoảng cách vật chắn – màn.', 'Twice as far, twice as far apart. So the band’s width is proportional to the blocker-to-screen distance.') },
            { svg: picFormula, alt: bi('Nguồn rộng s, cách vật chắn d1; vật chắn cách màn d2. Dải nửa tối bằng s nhân d2 chia d1.', 'A source of width s, d1 from the blocker; the blocker is d2 from the screen. The band equals s times d2 divided by d1.'),
              text: bi('Nguồn rộng gấp đôi, dải gấp đôi; đèn xa vật chắn, dải hẹp lại. **Mở rộng** (khi còn vùng tối): xem công thức.', 'A source twice as wide gives a band twice as wide; a lamp farther from the blocker narrows it. **Extension** (while a full shadow remains): see the formula.') }
          ] },
          { type: 'callout', kind: 'myth', text: bi('**Ngộ nhận:** bóng mờ rìa vì ánh sáng yếu. Trong thí nghiệm, độ sáng nguồn không đổi mà rìa vẫn đổi khi đổi bề rộng nguồn. Mặt Trời rất sáng, vậy mà bóng ngoài nắng vẫn hơi mờ rìa, nhất là bóng ở xa vật.', '**Myth:** a shadow edge is soft because the light is weak. In the lab the brightness never changed, yet the edge changed with the source width. The Sun is very bright, yet outdoor shadows are slightly soft, especially far from the object.') },
          { type: 'check', question: q('c-band', 'predict', 'Giữ nguyên nguồn rộng và vật chắn, rồi tăng khoảng cách từ vật chắn tới màn lên gấp đôi. Mỗi dải nửa tối sẽ thế nào?', 'Keep the wide source and blocker fixed and double the distance from the blocker to the screen. What happens to each partial-shadow band?', [
            a('Hẹp lại, vì ánh sáng tới màn xa thì yếu đi', 'It narrows, because light is weaker at a far screen', 'Độ yếu của ánh sáng không quyết định bề rộng dải. Hãy nhìn khoảng cách giữa hai tia biên ở phần 3.', 'Weaker light does not set the band’s width. Look at the gap between the two edge rays in part 3.'),
            a('Rộng gấp đôi, vì hai tia biên tách đều', 'It is twice as wide, because the two edge rays spread steadily', 'Đúng vì xa gấp đôi thì hai tia biên cách nhau gấp đôi.', 'Right: twice as far means the edge rays are twice as far apart.', true),
            a('Giữ nguyên, vì nguồn vẫn rộng như cũ', 'It stays the same, because the source is as wide as before', 'Nguồn không đổi nhưng màn cắt hai tia biên ở chỗ khác. Thử kéo thanh trượt vật chắn–màn để thấy số đo đổi.', 'The source is the same, but the screen cuts the two edge rays at another place. Drag the blocker-to-screen slider and watch the reading change.')
          ], 'Dải nửa tối rộng tỉ lệ với khoảng cách từ vật chắn tới màn.', 'Band width is proportional to the blocker-to-screen distance.') },
          { type: 'chain', title: bi('Ánh sáng mang năng lượng', 'Light carries energy'), items: [
            { svg: picEnergy, alt: bi('Trên: đèn chiếu tới, quạt quay, bìa đen nóng lên. Dưới: có tấm chắn, quạt đứng yên, bìa không nóng.', 'Top: the lamp shines, the fan turns, the black card warms up. Bottom: with a shield, the fan stops and the card stays cool.'),
              text: bi('Đèn bật: quạt quay, bìa đen ấm lên. Có tấm chắn: cả hai đứng yên. Vậy ánh sáng mang **năng lượng**.', 'Lamp on: the fan turns and the black card warms. With the shield: neither changes. So light carries **energy**.') },
            { svg: picBlackWhite, alt: bi('Đèn chiếu xuống bìa đen và bìa trắng. Bìa đen nóng lên nhiều hơn.', 'A lamp shines on a black card and a white card. The black card warms up more.'),
              text: bi('Vật hấp thụ ánh sáng thì nhận năng lượng và nóng lên. Bìa đen hấp thụ nhiều hơn bìa trắng nên ấm hơn.', 'An object that absorbs light gains energy and warms up. Black card absorbs more than white card, so it warms more.') },
            { svg: picSolar, alt: bi('Nắng chiếu vào tấm pin mặt trời, dây điện nối tới quạt nhỏ đang quay.', 'Sunlight falls on a solar panel; a wire leads to a small fan that turns.'),
              text: bi('Pin mặt trời biến một phần năng lượng ánh sáng thành điện, đủ cho quạt nhỏ quay. Ít ánh sáng thì ít điện.', 'A solar panel turns part of the light energy into electricity, enough for a small fan. Less light, less electricity.') },
            { svg: picShade, alt: bi('Cái cây chắn nắng tạo bóng râm. Nhiệt kế ngoài nắng chỉ cao, nhiệt kế trong bóng chỉ thấp hơn.', 'A tree blocks the sunlight and makes shade. The thermometer in the sun reads high; the one in the shade reads lower.'),
              text: bi('Che ánh sáng là cắt đường truyền năng lượng. Vì thế chỗ trong bóng mát hơn chỗ nắng.', 'Blocking light cuts the path of the energy. That is why a spot in shadow stays cooler than a sunny spot.') }
          ] },
          { type: 'callout', kind: 'real', text: bi('Máy nước nóng năng lượng mặt trời trên mái nhà dùng ống màu tối hấp thụ nắng để làm nóng nước. Tấm pin mặt trời thì biến nắng thành điện. Cả hai đều lấy năng lượng từ ánh sáng.', 'A rooftop solar water heater uses dark tubes that absorb sunlight to heat the water. A solar panel turns sunlight into electricity. Both take their energy from light.') }
        ]
      },
      summary: {
        figure: { svg: figMap,
          alt: bi('Sơ đồ: ở giữa là Ánh sáng, bốn nhánh. Một: đèn pin phát chùm sáng, các tia thẳng. Hai: ba loại chùm song song, hội tụ, phân kì. Ba: nguồn rộng, vật chắn, màn có vùng tối ở giữa và vùng nửa tối hai bên. Bốn: nắng chiếu tấm pin làm quạt quay.',
            'Diagram: Light in the centre, four branches. One: a flashlight beam with straight rays. Two: parallel, convergent and divergent beams. Three: a wide source, a blocker and a screen with full shadow in the middle and partial shadow on each side. Four: sunlight on a solar panel turns a fan.'),
          caption: bi('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picRay, alt: bi('Tia sáng: đường thẳng có mũi tên.', 'A light ray: a straight line with an arrow.'),
            text: bi('Trong không khí, ánh sáng đi thẳng; tia sáng là nét vẽ chỉ hướng.', 'In air, light travels straight; a ray is a drawn line showing direction.') },
          { svg: picThree, alt: bi('Ba loại chùm sáng.', 'Three kinds of beam.'),
            text: bi('Chùm sáng song song, hội tụ hoặc phân kì; mỗi tia vẫn thẳng.', 'Beams are parallel, convergent or divergent; every ray is still straight.') },
          { svg: pic(shadowArt(24, true) + T(200, 214, 'tối giữa, nửa tối hai bên', 'full in the middle, partial at the sides', lb(ink, 18)), 240), alt: bi('Vùng tối ở giữa, vùng nửa tối hai bên.', 'Full shadow in the middle, partial shadow on each side.'),
            text: bi('Che cả nguồn: vùng tối. Che một phần nguồn: vùng nửa tối.', 'Whole source hidden: full shadow. Part hidden: partial shadow.') },
          { svg: picDouble, alt: bi('Màn xa gấp đôi, dải nửa tối rộng gấp đôi.', 'Twice as far, the band is twice as wide.'),
            text: bi('Nguồn điểm: bóng sắc. Nguồn rộng: dải nửa tối, rộng hơn khi màn xa.', 'Point source: sharp shadow. Wide source: a band that widens with a farther screen.') },
          { svg: picSolar, alt: bi('Nắng làm quạt chạy nhờ pin mặt trời.', 'Sunlight runs a fan through a solar panel.'),
            text: bi('Ánh sáng mang năng lượng: làm vật nóng lên, pin mặt trời tạo điện.', 'Light carries energy: it warms things, and solar panels make electricity.') },
          { svg: picEclipseSmall, alt: eclipseFigure.alt,
            text: bi('Nhật thực, bóng cây dài ngắn: đều là bóng, giải thích bằng tia thẳng.', 'Eclipses and changing tree shadows are all shadows, explained by straight rays.') }
        ],
        links: [{ lesson: 'p7-reflection', note: bi('Bài sau, tia sáng chạm gương rồi đổi hướng. Ta vẫn dùng mô hình tia thẳng của bài này.', 'Next, a ray hits a mirror and changes direction. We keep this lesson’s straight-ray model.') }]
      },
      practice: {
        questions: [
          q('p-beam', 'find-error', 'Nam vẽ ba tia đại diện cho chùm đèn pin rồi nói rằng ánh sáng chỉ có ở ba nét đó. Con góp ý gì cho Nam?', 'Nam draws three sample rays for a flashlight beam and says light exists only along those three lines. What would you tell Nam?', [
            a('Ba nét chỉ là mẫu, khoảng giữa vẫn sáng', 'The lines only sample the direction; the space between them is lit too', 'Đúng vì tia chỉ là nét đại diện; cả chùm đều có ánh sáng, như vệt sáng liền trên tường.', 'Right: rays are just samples; the whole beam carries light, like the continuous patch on a wall.', true),
            a('Nam đúng, vì trên tường chỉ hiện ba chấm sáng', 'Nam is right, the wall can only show three bright dots', 'Rọi đèn pin lên tường là thấy một mảng sáng liền, không phải ba chấm. Số nét vẽ không bằng số chỗ có ánh sáng.', 'Shine a flashlight on a wall and you see one lit patch, not three dots. The number of lines drawn is not the number of lit places.'),
            a('Ba nét nghĩa là chiếc đèn pin này có đúng ba nguồn sáng', 'Three lines mean this flashlight has exactly three sources', 'Một nguồn sáng phát ánh sáng theo nhiều hướng. Số nét vẽ không phải số nguồn sáng.', 'One source sends light in many directions. The number of lines is not the number of sources.')
          ], 'Tia đại diện chỉ giúp theo dõi hướng truyền; không đếm được chỗ có ánh sáng.', 'Sample rays help track direction; they do not count where light exists.'),
          q('p-point', 'what-if', 'Giữ vật chắn và màn, thay nguồn rộng bằng nguồn điểm đặt ở giữa nguồn cũ. Rìa bóng ra sao?', 'Keep the blocker and screen, and replace the wide source with a point source at its centre. What happens to the edge?', [
            a('Hết dải nửa tối, rìa bóng sắc', 'The partial-shadow band is gone and the edge is sharp', 'Đúng vì từ mỗi chỗ trên màn, điểm nguồn hoặc bị che hoặc không, nên không còn "một phần nguồn".', 'Right: from each screen spot the point is either hidden or visible, so there is no "part of the source".', true),
            a('Dải nửa tối rộng thêm vì nguồn nhỏ đi', 'The partial-shadow band gets wider because the source is smaller', 'Dải nửa tối cần nguồn có bề rộng. Trong thí nghiệm, kéo bề rộng nguồn về 0 thì dải co lại thành 0.', 'Partial shadow needs a source with width. In the lab, sliding the width to 0 shrinks the band to 0.'),
            a('Bóng biến mất vì nguồn quá nhỏ để chiếu tới', 'The shadow disappears because the source is too small to reach', 'Vật chắn vẫn ở chỗ cũ và vẫn chặn các tia từ điểm nguồn đi thẳng qua nó. Bóng vẫn còn.', 'The blocker is still there and still stops the rays that go straight from the point past it. The shadow remains.')
          ], 'Với nguồn điểm, một điểm trên màn hoặc nhận hoặc không nhận ánh sáng trực tiếp.', 'With a point source, a screen point either gets direct light or does not.'),
          q('p-screen', 'predict', 'Giữ nguồn rộng, vật chắn và màn đứng yên. Dời đèn ra xa vật chắn hơn. Mỗi dải nửa tối thế nào?', 'Keep the wide source, blocker and screen where they are, and move the lamp farther from the blocker. What happens to each partial-shadow band?', [
            a('Hẹp lại, vì từ xa nguồn trông nhỏ hơn', 'It narrows, because the source looks smaller from far away', 'Đúng vì đèn càng xa thì từ vật chắn nhìn về nguồn, nguồn trông càng nhỏ, nên dải nửa tối hẹp lại.', 'Right: the farther the lamp, the smaller the source looks from the blocker, so the penumbra narrows.', true),
            a('Rộng ra, vì đèn xa thì các tia tách nhau nhiều hơn', 'It widens, because rays from a far lamp spread apart more', 'Đèn càng xa thì các tia từ hai đầu nguồn tới mép vật chắn càng gần song song, nên dải hẹp lại. Thử kéo thanh trượt nguồn–vật chắn.', 'The farther the lamp, the closer to parallel the rays from the two ends are, so the band narrows. Try the source-to-blocker slider.'),
            a('Không đổi, vì màn đứng yên', 'It stays the same, because the screen has not moved', 'Màn đứng yên nhưng góc giữa hai tia biên đổi, nên chúng cắt màn ở chỗ khác. Số đo ở phần 3 đổi theo.', 'The screen stays put but the angle between the two edge rays changes, so they cut the screen elsewhere. The part 3 readout changes.')
          ], 'Dời đèn ra xa vật chắn làm dải nửa tối hẹp lại.', 'Moving the lamp away from the blocker narrows the partial shadow.'),
          q('p-dark', 'explain', 'Khi nào điểm P nằm trong vùng tối của một nguồn rộng duy nhất?', 'When is point P in full shadow from one wide light source?', [
            a('Khi từ P không còn thấy phần nào của nguồn', 'When no part of the source can be seen from P', 'Đúng vì không còn đường sáng trực tiếp nào từ nguồn tới P.', 'Right: no direct light path from the source reaches P.', true),
            a('Khi từ P chỉ còn thấy một nửa của nguồn', 'When only half of the source can be seen from P', 'Còn thấy một nửa nguồn tức còn đường sáng trực tiếp tới P, nên P ở vùng nửa tối.', 'Seeing half the source means direct light still reaches P, so P is in partial shadow.'),
            a('Khi P nằm ngay sau vật chắn, bất kể P thấy được gì của nguồn', 'When P is right behind the blocker, whatever it sees of the source', 'Nằm sau vật chắn chưa đủ, vì chỗ ấy có thể vẫn thấy một phần nguồn. Phải xét xem từ P nhìn thấy gì.', 'Being behind the blocker is not enough: the spot may still see part of the source. What matters is what P can see.')
          ], 'Vùng tối là nơi vật chắn chặn mọi đường ánh sáng trực tiếp từ nguồn.', 'Full shadow is where the blocker stops every direct light path from the source.'),
          q('p-energy', 'explain', 'Hai tấm bìa giống nhau để trong một phòng. Một tấm được rọi đèn, và sau ít phút tấm đó ấm hơn tấm kia. Quan sát này ủng hộ điều gì?', 'Two matching cards sit in the same room. A lamp shines on one, and a few minutes later it is warmer than the other. What does this support?', [
            a('Ánh sáng đã truyền năng lượng cho tấm bìa', 'Light transferred energy to the card', 'Đúng vì hai tấm khác nhau chỉ ở chỗ có ánh sáng tới, nên năng lượng ấm lên đến từ ánh sáng hấp thụ.', 'Right: the cards differ only in whether light reaches them, so the warmth comes from absorbed light.', true),
            a('Tấm bìa tự nóng lên nếu để trong phòng đủ lâu', 'A card warms up by itself if left in a room long enough', 'Tấm bìa kia cũng ở trong phòng đó mà không ấm hơn. Khác biệt duy nhất là có ánh sáng rọi vào.', 'The other card sat in the same room and did not warm. The only difference is the light on it.'),
            a('Ánh sáng chỉ giúp ta nhìn thấy bìa, không truyền năng lượng', 'Light only lets us see the card and carries no energy', 'Nếu ánh sáng không mang năng lượng thì bìa không ấm lên. Pin mặt trời tạo điện từ ánh sáng cũng cho thấy điều đó.', 'If light carried no energy the card would not warm up. A solar panel making electricity from light shows it too.')
          ], 'Ánh sáng mang năng lượng; năng lượng hấp thụ làm vật ấm lên.', 'Light carries energy; absorbed energy warms the object.'),
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: bi('Mỗi vật sau cho ánh sáng đi qua thế nào?', 'How much light does each object let through?'),
            buckets: [{ id: 'clear', label: bi('Cho qua gần hết', 'Lets almost all through') }, { id: 'some', label: bi('Cho qua một phần', 'Lets some through') }, { id: 'none', label: bi('Không cho qua', 'Lets none through') }],
            items: [
              { text: bi('Kính cửa sổ trong', 'Clear window glass'), bucket: 'clear', feedback: bi('Nhìn rõ cảnh bên ngoài nghĩa là gần hết ánh sáng đi thẳng qua kính.', 'Seeing the scene outside clearly means almost all the light goes straight through.') },
              { text: bi('Nước trong ly', 'Clear water in a glass'), bucket: 'clear', feedback: bi('Ta nhìn xuyên qua nước trong thấy đáy ly, tức ánh sáng đi qua gần hết.', 'We see the bottom of the glass through clear water, so almost all light passes.') },
              { text: bi('Giấy can (giấy bóng mờ)', 'Tracing paper'), bucket: 'some', feedback: bi('Có ánh sáng lọt qua nhưng hình phía sau nhòe, nên chỉ một phần ánh sáng đi qua.', 'Some light gets through but the view behind is blurred: only part passes.') },
              { text: bi('Kính nhám cửa phòng tắm', 'Frosted bathroom glass'), bucket: 'some', feedback: bi('Phòng vẫn sáng nhưng không nhìn rõ người bên trong, nên đây là vật mờ.', 'The room stays bright but you cannot see a person clearly: it is translucent.') },
              { text: bi('Tấm gỗ', 'A wooden board'), bucket: 'none', feedback: bi('Đặt tấm gỗ trước đèn pin thì phía sau tối, nên gỗ là vật đục.', 'Put a board in front of a flashlight and the far side is dark: wood is opaque.') },
              { text: bi('Bìa các tông', 'Cardboard'), bucket: 'none', feedback: bi('Bìa các tông chặn gần hết ánh sáng; thí nghiệm ba lỗ cũng dùng tính chất này.', 'Cardboard stops nearly all light; the three-hole experiment relies on this.') }
            ],
            explain: bi('Vật trong suốt cho ánh sáng đi qua gần hết, vật mờ cho qua một phần, vật đục không cho qua.', 'A transparent object passes almost all light, a translucent one passes some, an opaque one passes none.') },
          q('p-band', 'what-if', 'Giữ nguyên vị trí vật chắn và màn, thay đèn tuýp bằng một đèn tuýp dài gấp đôi, cùng độ sáng. Mỗi dải nửa tối thế nào?', 'Keep the blocker and screen where they are and swap the tube light for one twice as long with the same brightness. What happens to each partial-shadow band?', [
            a('Rộng hơn, vì hai tia biên xuất phát xa nhau hơn', 'It gets wider, because the two edge rays start farther apart', 'Đúng vì nguồn rộng hơn thì hai tia biên từ hai đầu nguồn tách nhau nhiều hơn, dải nửa tối rộng ra.', 'Right: a wider source means the edge rays from its two ends spread farther apart, so the penumbra widens.', true),
            a('Hẹp lại, vì đèn dài thì ánh sáng đều hơn', 'It narrows, because a longer tube gives more even light', 'Độ đều của ánh sáng không quyết định bề rộng dải. Trong thí nghiệm, kéo rộng nguồn là dải rộng ra.', 'How even the light is does not set the band width. In the lab, widening the source widened the band.'),
            a('Không đổi, vì độ sáng đèn vẫn như cũ', 'It stays the same, because the brightness is unchanged', 'Độ sáng giữ nguyên nhưng bề rộng nguồn đổi, mà rìa bóng phụ thuộc bề rộng nguồn chứ không phải độ sáng.', 'Brightness is unchanged but the source width changed, and the edge depends on width, not brightness.')
          ], 'Nguồn càng rộng thì dải nửa tối càng rộng.', 'The wider the source, the wider the penumbra.'),
          { id: 'p-height', type: 'numeric', kind: 'compute',
            prompt: bi('(Mở rộng, không bắt buộc) Một đèn rất nhỏ đặt cách một tấm bìa cao 10 cm là 20 cm. Tường nằm sau tấm bìa, cách tấm bìa 40 cm. Bóng của tấm bìa trên tường cao bao nhiêu cm?', '(Extension, optional) A tiny lamp is 20 cm from a card 10 cm tall. The wall is 40 cm behind the card. How tall is the card’s shadow on the wall, in cm?'),
            answer: 30, tolerance: 0, unit: bi('cm', 'cm'),
            commonErrors: [
              { value: 10, feedback: bi('Bóng cao bằng vật chỉ khi các tia song song. Ở đây các tia từ đèn nhỏ tỏa ra nên bóng lớn hơn vật.', 'A shadow equals the object only for parallel rays. Here the rays spread from a small lamp, so the shadow is bigger.') },
              { value: 20, feedback: bi('Con mới nhân 10 với 40 ÷ 20. Hãy tính tỉ số cả đoạn từ đèn tới tường (60 cm) so với đoạn từ đèn tới bìa (20 cm).', 'You multiplied 10 by 40 ÷ 20 only. Compare the whole lamp-to-wall length (60 cm) with the lamp-to-card length (20 cm).') },
              { value: 50, feedback: bi('Con đã cộng 40 vào 10. Bóng lớn lên theo tỉ số, không phải cộng thêm khoảng cách.', 'You added 40 to 10. A shadow grows by a ratio, not by adding the distance.') }
            ],
            wrongFeedback: bi('Vẽ tia từ đèn qua mép trên tấm bìa tới tường. Tỉ số chiều cao bằng tỉ số khoảng cách tính từ đèn.', 'Draw the ray from the lamp past the top of the card to the wall. Heights scale like distances measured from the lamp.'),
            explain: bi('Tường cách đèn 20 + 40 = 60 cm, gấp 3 lần khoảng đèn–bìa, nên bóng cao 10 × 3 = 30 cm.', 'The wall is 20 + 40 = 60 cm from the lamp, 3 times the lamp-to-card distance, so the shadow is 10 × 3 = 30 cm tall.') }
        ]
      },
      apply: {
        intro: bi('Nhật thực, bóng cây ngoài sân, tấm pin trên mái nhà và ánh đèn khi chụp ảnh đều dựa vào cùng các tia thẳng ấy.', 'Eclipses, tree shadows in the yard, roof solar panels and photography lighting all rest on the same straight rays.'),
        figure: eclipseFigure,
        questions: [
          q('a-eclipse', 'real-world', 'Trong hình (không theo tỉ lệ), một người đứng trong vùng nửa tối của Mặt Trăng trên Trái Đất. Người ấy thấy gì?', 'In the figure (not to scale), a person on Earth stands inside the Moon’s partial shadow. What do they see?', [
            a('Mặt Trời bị che một phần, tức nhật thực một phần', 'The Sun is partly hidden: a partial solar eclipse', 'Đúng vì ở vùng nửa tối chỉ một phần Mặt Trời bị Mặt Trăng che, như điểm P ở bước 3.', 'Right: in partial shadow the Moon hides only part of the Sun, like point P in step 3.', true),
            a('Mặt Trời bị che hoàn toàn, tức nhật thực toàn phần', 'The Sun is completely hidden: a total solar eclipse', 'Che hoàn toàn chỉ xảy ra trong vùng tối, và vùng ấy trên hình rất nhỏ. Hãy xem người ấy đứng ở dải nào.', 'Complete hiding happens only in full shadow, which is tiny in the figure. Check which band the person stands in.'),
            a('Mặt Trời sáng như thường vì Mặt Trăng ở quá xa', 'The Sun looks normal because the Moon is too far away', 'Dải nửa tối chính là chỗ ánh sáng Mặt Trời đã bị chắn bớt. Chỗ ấy không còn thấy cả Mặt Trời.', 'The partial-shadow band is exactly where some sunlight is blocked. There the whole Sun is no longer visible.')
          ], 'Vùng tối cho nhật thực toàn phần, vùng nửa tối cho nhật thực một phần. Nguyệt thực xảy ra khi Mặt Trăng đi vào vùng tối của Trái Đất. Không bao giờ nhìn thẳng vào Mặt Trời.', 'Full shadow gives a total solar eclipse, partial shadow a partial one. A lunar eclipse happens when the Moon enters Earth’s full shadow. Never look straight at the Sun.'),
          q('a-solar', 'real-world', 'Một tấm pin mặt trời cấp điện cho quạt nhỏ dưới đèn. Con dùng bìa đặc che hết ánh sáng tới pin. Vì sao quạt chậm lại rồi dừng?', 'A solar panel powers a small fan under a lamp. You use solid card to block all the light reaching the panel. Why does the fan slow down and stop?', [
            a('Pin hết ánh sáng để biến thành điện', 'The panel no longer gets light energy to make electricity', 'Đúng vì pin biến năng lượng ánh sáng thành điện; cắt ánh sáng là cắt nguồn năng lượng của quạt.', 'Right: the panel turns light energy into electricity; cutting the light cuts the fan’s energy supply.', true),
            a('Bìa chặn gió nên cánh quạt không còn quay được nữa', 'The card blocks the air, so the blades can no longer spin', 'Bìa nằm trên đường ánh sáng từ đèn tới pin, xa cánh quạt. Quạt chạy bằng điện của pin, không bằng gió.', 'The card sits in the light path between lamp and panel, away from the blades. The fan runs on the panel’s electricity, not on wind.'),
            a('Pin cần hơi nóng của đèn chứ không phải ánh sáng', 'The panel needs the lamp’s heat, not its light', 'Pin mặt trời tạo điện nhờ ánh sáng; đèn ít toả nhiệt vẫn chạy được pin. Che sáng mới làm pin hết điện.', 'A solar panel works from light; even a cool lamp can drive it. Blocking the light is what removes its electricity.')
          ], 'Pin nhận năng lượng ánh sáng rồi chuyển một phần thành điện cho quạt.', 'The panel receives light energy and turns part of it into electricity for the fan.'),
          q('a-street', 'connect', 'Trên sân có hai đèn đặt ở hai phía của một cái cột. Một điểm nằm trong bóng cột của đèn A, nhưng vẫn sáng khi đèn B bật. Lời giải thích nào hợp lí?', 'On a court, two lamps stand on opposite sides of a pole. A point behind the pole as seen from lamp A is still lit when lamp B is on. What explains it?', [
            a('Đèn B chiếu tới điểm đó qua đường không vướng cột', 'Lamp B’s light reaches the point along a path clear of the pole', 'Đúng vì mỗi đèn có bóng riêng; chỗ nằm trong bóng của A vẫn có đường thẳng từ B tới.', 'Right: each lamp casts its own shadow; a spot in A’s shadow can still have a straight path from B.', true),
            a('Cột trở nên trong suốt khi đèn thứ hai được bật lên', 'The pole becomes transparent once the second lamp is on', 'Bật thêm đèn không đổi vật liệu của cột. Cột vẫn chặn ánh sáng đi qua nó.', 'Switching on another lamp does not change the pole’s material. It still blocks light passing through it.'),
            a('Ánh sáng đèn A uốn quanh cột để tới được điểm đó', 'Lamp A’s light bends around the pole to reach the point', 'Ánh sáng đi thẳng, không uốn quanh vật đục. Thí nghiệm ba lỗ cho thấy chỉ cần lệch một chút là bị chặn.', 'Light travels straight and does not bend round an opaque object. The three-hole lab showed a small offset is enough to block it.')
          ], 'Hãy xét riêng từng nguồn. Một điểm có thể ở trong bóng của đèn này mà vẫn sáng nhờ đèn kia.', 'Treat each source separately: a point can be in one lamp’s shadow and still lit by the other.'),
          q('a-noon', 'real-world', 'Hai cây cao bằng nhau. Vì sao bóng cây lúc chiều dài hơn bóng cây lúc trưa?', 'Two trees have the same height. Why is a tree’s shadow longer in the afternoon than at noon?', [
            a('Chiều Mặt Trời thấp hơn nên tia nắng nghiêng hơn', 'In the afternoon the Sun is lower, so its rays slant more', 'Đúng vì tia nắng đi thẳng sát đỉnh cây, và khi nghiêng hơn thì nó chạm đất ở xa hơn, như hình vẽ.', 'Right: a straight ray past the treetop lands farther away when it slants more, as in the drawing.', true),
            a('Chiều Mặt Trời ở xa Trái Đất hơn nên kéo bóng dài ra', 'In the afternoon the Sun is farther from Earth, stretching the shadow', 'Khoảng cách Trái Đất–Mặt Trời gần như không đổi trong một ngày. Điều đổi là độ cao của Mặt Trời trên bầu trời.', 'The Earth-Sun distance barely changes in a day. What changes is the Sun’s height in the sky.'),
            a('Chiều nắng yếu hơn nên bóng loang rộng ra', 'In the afternoon the light is weaker, so the shadow spreads out', 'Độ mạnh của nắng không quyết định chiều dài bóng. Hãy nhìn góc nghiêng của tia nắng sát đỉnh cây.', 'The strength of sunlight does not set a shadow’s length. Look at the slant of the ray touching the treetop.')
          ], 'Mặt Trời càng thấp, tia nắng càng nghiêng, bóng càng dài.', 'The lower the Sun, the more the rays slant, and the longer the shadow.', { figure: treeFigure }),
          q('a-photo', 'real-world', 'Thợ ảnh đặt tấm tán sáng trắng trước đèn, và bóng của người mẫu trên phông có rìa mềm hơn. Vì sao?', 'A photographer puts a white diffuser in front of the lamp, and the model’s shadow on the backdrop gets a softer edge. Why?', [
            a('Tấm tán là nguồn rộng, nên ở rìa bóng chỉ che được một phần nguồn', 'The diffuser is a wide source, so near the shadow edge only part of it is hidden', 'Đúng vì ánh sáng đến từ cả mặt tấm tán, tạo dải nửa tối ở rìa như đèn tuýp.', 'Right: light comes from the whole diffuser face, making a penumbra at the edge like the tube light.', true),
            a('Tấm tán làm đèn yếu đi nên cả bóng lẫn rìa nhạt hơn', 'The diffuser dims the lamp, so the shadow gets fainter', 'Đèn yếu đi thì cả bóng lẫn vùng sáng cùng tối đi, nhưng rìa không tự mềm hơn. Rìa chỉ mềm khi nguồn rộng ra.', 'A dimmer lamp darkens both the shadow and the lit area, but the edge does not soften by itself. It softens when the source gets wider.'),
            a('Tấm tán làm ánh sáng đi vòng qua người mẫu để tới phông', 'The diffuser makes the light go around the model', 'Ánh sáng vẫn đi thẳng. Rìa mềm đến từ nhiều đường thẳng đi từ nhiều điểm của tấm tán.', 'Light still travels straight. The soft edge comes from many straight paths from many points of the diffuser.')
          ], 'Nguồn rộng hơn cho dải nửa tối rộng hơn, nên rìa bóng mềm hơn.', 'A wider source gives a wider penumbra, so a softer shadow edge.')
        ],
        mission: bi('Con làm hai việc nhỏ. (1) Dưới đèn bàn (đừng chạm vào bóng đèn đang nóng), con giơ bàn tay cách mặt bàn 5 cm rồi 20 cm, và so độ mờ của rìa bóng. (2) Ngoài sân nắng, con cắm một que thẳng đứng, đánh dấu đầu bóng lúc gần trưa và lúc chiều, rồi đo độ dài hai bóng. Hãy đặt đèn thật chắc, đừng chiếu vào mắt và tuyệt đối không nhìn thẳng vào Mặt Trời.', 'Two small jobs. (1) Under a desk lamp (do not touch the hot bulb) hold a hand 5 cm and then 20 cm above the table; compare how blurry the shadow edge is. (2) Out in the sun, stand a stick upright; mark the end of its shadow near noon and in the afternoon, then measure both. Set the lamp down securely, keep it out of eyes, and never look straight at the Sun.')
      },
      review: {
        cards: [
          card('r-energy', 'Nêu một dấu hiệu cho thấy ánh sáng mang năng lượng.', 'Give one sign that light carries energy.', 'Pin mặt trời tạo điện khi được chiếu sáng, hoặc bìa đen ấm lên dưới đèn.', 'A solar panel makes electricity when lit, or black card warms up under a lamp.'),
          card('r-ray', 'Tia sáng và chùm sáng khác nhau thế nào? Kể ba loại chùm.', 'How do a ray and a beam differ? Name three kinds of beam.', 'Tia là nét vẽ chỉ đường đi thẳng; chùm có bề rộng. Chùm song song, hội tụ và phân kì.', 'A ray is a drawn straight path; a beam has width. Parallel, convergent and divergent.'),
          card('r-beam', 'Con đã thấy bằng chứng nào cho thấy ánh sáng đi thẳng?', 'Light travels straight: what evidence have you seen?', 'Ba lỗ thẳng hàng cho ánh sáng qua; lệch lỗ thì bị chặn. Vệt nắng qua khe cửa cũng thẳng.', 'Three aligned holes let light through; shift one and it is blocked. A sunbeam through a gap is straight too.'),
          card('r-dark', 'Khi nào một điểm nằm trong vùng tối của một nguồn?', 'When is a point in full shadow from a source?', 'Khi vật chắn che mọi đường ánh sáng trực tiếp từ nguồn đến điểm.', 'When the blocker stops every direct path from that source to the point.'),
          card('r-partial', 'Tại sao vùng nửa tối vẫn nhận được ánh sáng trực tiếp?', 'Why does partial shadow still receive direct light?', 'Vật chắn chỉ che một phần nguồn. Phần nguồn còn lộ vẫn chiếu tới đó.', 'The blocker hides only part of the source. The visible part still lights the point.'),
          card('r-point', 'Vì sao bóng của nguồn điểm có rìa sắc trong mô hình?', 'Why does a point source cast a sharp-edged shadow in the model?', 'Điểm nguồn chỉ có thể bị che hoặc không bị che từ một chỗ trên màn.', 'From each screen point, the single source point is either hidden or visible.'),
          card('r-wall', 'Giữ nguồn rộng và vật chắn, đưa màn ra xa. Dải nửa tối đổi ra sao, vì sao?', 'Keep the wide source and blocker fixed and move the screen away. What happens to the partial shadow, and why?', 'Dải rộng ra tỉ lệ với khoảng cách vật chắn–màn, vì hai tia biên tách đều ra.', 'It widens in proportion to the blocker-to-screen distance, because the two edge rays spread steadily.'),
          card('r-lamps', 'Một điểm trong bóng của đèn A có thể được đèn B chiếu sáng không?', 'Can lamp B light a point in lamp A’s shadow?', 'Có, nếu đường thẳng từ đèn B đến điểm ấy không bị chắn.', 'Yes, if the straight path from lamp B to the point stays open.'),
          card('r-soft', 'Bóng mờ rìa có phải vì ánh sáng yếu không?', 'Is a soft shadow edge caused by weak light?', 'Không. Rìa mờ vì nguồn có bề rộng nên tạo vùng nửa tối.', 'No. The edge is soft because the source has width, which creates partial shadow.'),
          card('r-eclipse', 'Nhật thực toàn phần và một phần khác nhau thế nào về vùng bóng?', 'How do total and partial solar eclipses differ in terms of shadow?', 'Nhật thực toàn phần là khi đứng trong vùng tối của Mặt Trăng. Nhật thực một phần là khi đứng trong vùng nửa tối.', 'Total: standing in the Moon’s full shadow. Partial: standing in its partial shadow.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-light-shadow", {
 "figures": {
  "p-beam": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"106\" width=\"56\" height=\"28\" rx=\"6\" fill=\"#475569\"/><polygon points=\"80,104 96,94 96,146 80,136\" fill=\"#facc15\" stroke=\"#ca8a04\" stroke-width=\"2\"/><polygon points=\"96,94 366,56 366,184 96,146\" fill=\"#fef9c3\" fill-opacity=\"0.7\"/><line x1=\"102\" y1=\"108\" x2=\"347\" y2=\"78.8\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"354,78 347.4,82 346.7,75.7\" fill=\"#eab308\"/><line x1=\"102\" y1=\"120\" x2=\"347\" y2=\"120\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"354,120 347,123.2 347,116.9\" fill=\"#eab308\"/><line x1=\"102\" y1=\"132\" x2=\"347\" y2=\"161.2\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"354,162 346.7,164.3 347.4,158\" fill=\"#eab308\"/><rect x=\"128\" y=\"18\" width=\"244\" height=\"52\" rx=\"10\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"250\" y=\"40\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Chỉ có 3 tia sáng?</text><text class=\"en\" x=\"250\" y=\"59\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Only 3 rays exist?</text></g></svg>",
   "alt": {
    "vi": "Đèn pin chiếu chùm sáng rộng có 3 tia đại diện kèm câu hỏi của Nam.",
    "en": "Torch shining a wide beam with three representative rays and Nam asking a question."
   }
  },
  "p-point": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"60\" cy=\"110\" r=\"24\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><rect x=\"174\" y=\"76\" width=\"16\" height=\"68\" rx=\"4\" fill=\"#334155\"/><rect x=\"344\" y=\"34\" width=\"14\" height=\"152\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"60\" y1=\"86\" x2=\"344\" y2=\"56\" stroke=\"#eab308\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><line x1=\"60\" y1=\"134\" x2=\"344\" y2=\"164\" stroke=\"#eab308\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"116\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#2563eb\">Đổi nguồn điểm</text><text class=\"en\" x=\"116\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#2563eb\">Use a point source</text></g><circle cx=\"300\" cy=\"110\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Nguồn sáng rộng chiếu qua vật chắn tròn lên màn, mũi tên đổi sang nguồn điểm kèm dấu hỏi.",
    "en": "Wide light source shining past a disc to a screen, switching to a point source with ?."
   }
  },
  "p-screen": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"96\" cy=\"110\" r=\"22\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><line x1=\"68\" y1=\"110\" x2=\"34\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"26,110 34,106.4 34,113.6\" fill=\"#dc2626\"/><rect x=\"196\" y=\"76\" width=\"16\" height=\"68\" rx=\"4\" fill=\"#334155\"/><rect x=\"344\" y=\"34\" width=\"14\" height=\"152\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"292\" cy=\"110\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"292\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"96\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Kéo đèn lùi xa</text><text class=\"en\" x=\"96\" y=\"203\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Move lamp back</text></g></svg>",
   "alt": {
    "vi": "Nguồn sáng rộng chiếu qua vật chắn lên màn, mũi tên kéo đèn lùi ra xa kèm dấu hỏi.",
    "en": "Wide light source behind an obstacle with an arrow moving the lamp farther away and ?."
   }
  },
  "a-eclipse": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"48\" cy=\"110\" r=\"34\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><circle cx=\"176\" cy=\"110\" r=\"14\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"316\" cy=\"110\" r=\"32\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"176,96 346,56 346,164 176,124\" fill=\"#94a3b8\" fill-opacity=\"0.35\"/><polygon points=\"176,98 316,104 316,116 176,122\" fill=\"#1e293b\" fill-opacity=\"0.6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"52\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Mặt Trời</text><text class=\"en\" x=\"52\" y=\"192\" text-anchor=\"middle\" font-size=\"13\" fill=\"#854d0e\">Sun</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"176\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Mặt Trăng</text><text class=\"en\" x=\"176\" y=\"192\" text-anchor=\"middle\" font-size=\"13\" fill=\"#475569\">Moon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"316\" y=\"174\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Trái Đất</text><text class=\"en\" x=\"316\" y=\"192\" text-anchor=\"middle\" font-size=\"13\" fill=\"#0369a1\">Earth</text></g></svg>",
   "alt": {
    "vi": "Mặt Trời, Mặt Trăng và Trái Đất thẳng hàng có vùng tối đen và vùng nửa tối xám.",
    "en": "Sun, Moon, and Earth aligned showing dark umbra and grey penumbra on Earth."
   }
  }
 },
 "cards": {
  "r-ray": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"100\" x2=\"360\" y2=\"100\" stroke=\"#ea580c\" stroke-width=\"5\"/><polygon points=\"214,100 194,88 194,112\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"158\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Tia sáng: đường truyền ánh sáng</text><text class=\"en\" x=\"200\" y=\"177\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Light ray: path of light</text></g></svg>",
   "alt": {
    "vi": "Đoạn thẳng vàng cam có mũi tên ở giữa hướng sang phải biểu diễn tia sáng.",
    "en": "Orange-yellow straight line with a middle arrowhead pointing right representing a light ray."
   }
  },
  "r-beam": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"24\" y1=\"62\" x2=\"108\" y2=\"62\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"114,62 108,64.7 108,59.3\" fill=\"#eab308\"/><line x1=\"24\" y1=\"92\" x2=\"108\" y2=\"92\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"114,92 108,94.7 108,89.3\" fill=\"#eab308\"/><line x1=\"24\" y1=\"122\" x2=\"108\" y2=\"122\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"114,122 108,124.7 108,119.3\" fill=\"#eab308\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"69\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Song song</text><text class=\"en\" x=\"69\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#854d0e\">Parallel</text></g><line x1=\"150\" y1=\"56\" x2=\"240.4\" y2=\"89.9\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,92 239.4,92.4 241.3,87.4\" fill=\"#ea580c\"/><line x1=\"150\" y1=\"92\" x2=\"240\" y2=\"92\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,92 240,94.7 240,89.3\" fill=\"#ea580c\"/><line x1=\"150\" y1=\"128\" x2=\"240.4\" y2=\"94.1\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,92 241.3,96.6 239.4,91.6\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Hội tụ</text><text class=\"en\" x=\"200\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">Converging</text></g><line x1=\"280\" y1=\"92\" x2=\"370.4\" y2=\"58.1\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"376,56 371.3,60.6 369.4,55.6\" fill=\"#2563eb\"/><line x1=\"280\" y1=\"92\" x2=\"370\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"376,92 370,94.7 370,89.3\" fill=\"#2563eb\"/><line x1=\"280\" y1=\"92\" x2=\"370.4\" y2=\"125.9\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"376,128 369.4,128.4 371.3,123.4\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"166\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Phân kì</text><text class=\"en\" x=\"328\" y=\"185\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Diverging</text></g></svg>",
   "alt": {
    "vi": "Ba chùm sáng cạnh nhau: song song, hội tụ và phân kì.",
    "en": "Three light beams side by side: parallel, converging, and diverging."
   }
  },
  "r-dark": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"48\" cy=\"100\" r=\"8\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><polygon points=\"168,72 360,36 360,164 168,128\" fill=\"#1e293b\"/><circle cx=\"168\" cy=\"100\" r=\"28\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Vùng tối: không nhận ánh sáng</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e293b\">Umbra: receives no light</text></g></svg>",
   "alt": {
    "vi": "Nguồn sáng nhỏ chiếu qua quả bóng tạo vùng tối đen hoàn toàn phía sau.",
    "en": "Small light source shining past a ball creating a completely dark umbra behind it."
   }
  },
  "r-partial": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"100\" r=\"26\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><polygon points=\"174,76 360,26 360,174 174,124\" fill=\"#cbd5e1\"/><polygon points=\"174,76 360,88 360,112 174,124\" fill=\"#1e293b\"/><circle cx=\"174\" cy=\"100\" r=\"24\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Vùng nửa tối: nhận một phần sáng</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">Penumbra: partial light</text></g></svg>",
   "alt": {
    "vi": "Nguồn sáng rộng chiếu qua bóng tạo vùng tối ở lõi và viền nửa tối xám nhạt xung quanh.",
    "en": "Wide light source casting a dark umbra core surrounded by a lighter grey penumbra."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "real-world",
  "prompt": {
   "vi": "Trên bàn học, vì sao dùng đèn tuýp dài hoặc đèn học có chao tán sáng rộng lại ít bị bóng bàn tay che tối trang vở hơn so với một bóng đèn nhỏ xíu?",
   "en": "At a study desk, why does a long tube lamp or wide diffuser cast less dark hand shadow on your notebook than a tiny bare bulb?"
  },
  "points": [
   {
    "vi": "Đèn tuýp dài hay chao tán sáng rộng là nguồn sáng rộng (nhiều điểm cùng phát sáng).",
    "en": "A long tube or wide diffuser acts as an extended light source with many emitting points."
   },
   {
    "vi": "Khi bàn tay che ánh sáng từ một đầu đèn, ánh sáng từ phần còn lại vẫn chiếu tới trang vở.",
    "en": "When your hand blocks one part of the lamp, light from other parts still reaches the page."
   },
   {
    "vi": "Nhờ đó vùng tối thu nhỏ lại và vùng nửa tối rộng ra, bóng tay mờ dịu không che tối chữ.",
    "en": "Thus the dark umbra shrinks and the softer penumbra spreads, keeping text readable."
   }
  ],
  "model": {
   "vi": "Đèn tuýp dài hay chao rộng là nguồn sáng rộng. Khi bàn tay chắn tia sáng từ một phần đèn, ánh sáng từ các phần khác của đèn vẫn chiếu xuống trang vở nên chỉ tạo bóng nửa tối mờ nhạt, giúp mắt dễ nhìn hơn hẳn bóng đen gắt của đèn nhỏ.",
   "en": "A long tube or wide diffuser is a broad light source. When your hand blocks light from one part, rays from other parts still reach the notebook, leaving only a soft penumbra instead of a harsh dark shadow."
  },
  "explain": {
   "vi": "Nguồn sáng rộng tạo vùng nửa tối lớn và làm giảm vùng tối đậm phía sau vật cản.",
   "en": "A broad light source creates a wide penumbra and reduces harsh dark shadows behind obstacles."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"200\" y1=\"16\" x2=\"200\" y2=\"204\" stroke=\"#cbd5e1\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"100\" cy=\"36\" r=\"9\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><ellipse cx=\"100\" cy=\"96\" rx=\"22\" ry=\"12\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"42\" y=\"138\" width=\"116\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><ellipse cx=\"100\" cy=\"149\" rx=\"28\" ry=\"7\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"100\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Bóng đèn nhỏ</text><text class=\"en\" x=\"100\" y=\"205\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">Small bulb</text></g><rect x=\"236\" y=\"28\" width=\"128\" height=\"14\" rx=\"7\" fill=\"#ffffff\" stroke=\"#eab308\" stroke-width=\"2.5\"/><ellipse cx=\"300\" cy=\"96\" rx=\"22\" ry=\"12\" fill=\"#fde68a\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"242\" y=\"138\" width=\"116\" height=\"22\" rx=\"4\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"2\"/><ellipse cx=\"300\" cy=\"149\" rx=\"34\" ry=\"7\" fill=\"#cbd5e1\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Đèn tuýp dài</text><text class=\"en\" x=\"300\" y=\"205\" text-anchor=\"middle\" font-size=\"14\" fill=\"#334155\">Long tube</text></g></svg>",
   "alt": {
    "vi": "Trái: đèn nhỏ rọi tay tạo bóng đậm trên vở; phải: đèn tuýp dài rọi tay tạo bóng mờ nhạt.",
    "en": "Left: tiny bulb casts a sharp dark hand shadow; right: long tube lamp casts a soft faint shadow."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-light-shadow", [
 {
  "q": "p-energy",
  "img": "desk-lamp-two-cardboards",
  "h": 225,
  "alt": {
   "vi": "Hai tấm bìa vuông màu xám giống nhau đặt cách nhau trên bàn gỗ, một chiếc đèn bàn bật sáng chiếu thẳng xuống tấm bên trái.",
   "en": "Two identical gray cardboard squares placed apart on a wooden desk with a bright white desk lamp shining down onto the left one."
  }
 },
 {
  "q": "a-solar",
  "img": "cardboard-blocking-solar-panel",
  "h": 225,
  "alt": {
   "vi": "Tấm pin mặt trời nhỏ nối dây với quạt mini trên bàn gỗ dưới ánh đèn, bàn tay cầm tấm bìa nâu che phía trên tấm pin.",
   "en": "A small dark blue solar panel wired to a mini desk fan under a lamp with a hand holding brown cardboard above the panel."
  }
 },
 {
  "q": "a-street",
  "img": "pillar-between-two-lamps",
  "h": 225,
  "alt": {
   "vi": "Một khoảng sân trường lát gạch lúc chập tối có chiếc cột tròn đứng giữa hai cột đèn sáng vàng đặt ở hai phía đối diện.",
   "en": "A quiet paved school courtyard at dusk with a tall concrete pillar standing between two glowing warm street lamps on opposite sides."
  }
 },
 {
  "q": "a-photo",
  "img": "studio-softbox-diffuser-lamp",
  "h": 225,
  "alt": {
   "vi": "Một chiếc đèn chụp ảnh trên chân máy gắn tấm tán sáng vải trắng vuông lớn phía trước, chiếu về phía chiếc ghế gỗ trước phông trơn.",
   "en": "A photography studio lamp on a tripod with a large glowing white square softbox diffuser aimed toward a wooden stool against a plain backdrop."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
