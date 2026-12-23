(function (root) {
  'use strict';
  /* KHTN 7 KNTT Bai 15 "Nang luong anh sang. Tia sang, vung toi". v2: energy, straight path, beam types,
   * umbra/penumbra with a measurable rule, eclipses and tree shadows (descriptive), myth callouts, numeric + classify. */
  var KL = root.KL;
  /* like KL.svg.t, but both lines stay readable on a phone: VI and EN at least 18 at width 400, lines at least 1.1 font sizes apart */
  function T(x, y, vi, en, o) {
    o = o || {};
    var size = Math.max(18, o.size || 18);
    var at = ' x="' + x + '" text-anchor="' + (o.anchor || 'middle') + '"' + (o.fill ? ' fill="' + o.fill + '"' : '') + (o.weight ? ' font-weight="' + o.weight + '"' : '');
    if (en === vi) return '<text' + at + ' y="' + y + '" font-size="' + size + '">' + vi + '</text>';
    return '<g class="bi-svg"><text class="vi"' + at + ' y="' + y + '" font-size="' + size + '">' + vi + '</text>' +
      '<text class="en"' + at + ' y="' + (y + Math.ceil(size * 1.12)) + '" font-size="18">' + en + '</text></g>';
  }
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
  function grp(x, y, s, inner) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function canvas(w, h, content) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="' + w + '" height="' + h + '" rx="14" fill="#f8fafc"/>' + content + '</svg>';
  }
  function f1(n) { return Math.round(n * 10) / 10; }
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
    svg: canvas(400, 256, panel(6, 6, 388, 244) +
      label(100, 34, 'Đèn bàn nhỏ', 'Small desk lamp') + label(300, 34, 'Đèn tuýp dài', 'Long tube light') +
      circle(100, 84, 12, '#fde68a', gold) + line(100, 96, 100, 108, edge, 4) + rect(68, 108, 64, 8, edge, ' rx="3"') +
      rect(222, 78, 156, 18, '#fef9c3', ' stroke="' + gold + '" stroke-width="2" rx="6"') +
      rect(66, 142, 68, 18, '#fcd9b6', ' stroke="#9a3412" stroke-width="1.5" rx="9"') +
      rect(266, 142, 68, 18, '#fcd9b6', ' stroke="#9a3412" stroke-width="1.5" rx="9"') +
      rect(20, 186, 360, 8, '#cbd5e1') +
      label(200, 218, 'Hai tay đều cách bàn 10 cm', 'Both hands 10 cm above the table')),
    alt: bi('Hai bàn tay đặt cách mặt bàn như nhau: một bàn tay dưới đèn bàn nhỏ, một bàn tay dưới đèn tuýp dài.', 'Two hands at the same height above a table: one under a small desk lamp, one under a long tube light.')
  };

  function cardRow(y, off, pass) {
    var out = circle(34, y, 9, '#fde68a', gold);
    [118, 198, 278].forEach(function (x, i) {
      var hy = y + (i === 1 ? off : 0);
      out += rect(x - 6, y - 36, 12, hy - 7 - (y - 36), edge) + rect(x - 6, hy + 7, 12, y + 36 - hy - 7, edge);
    });
    out += line(44, y, pass ? 352 : 192, y, ray, 3);
    out += rect(352, y - 36, 12, 72, pass ? '#fef3c7' : '#e2e8f0', ' stroke="' + edge + '" stroke-width="2"');
    out += pass ? circle(358, y, 7, '#f59e0b') : circle(185, y, 5, '#f59e0b');
    return out;
  }
  var figStraight = {
    svg: canvas(400, 304, panel(6, 6, 388, 292) +
      label(200, 34, 'Lỗ thẳng hàng: màn sáng', 'Holes in line: screen lit') + cardRow(106, 0, true) +
      label(200, 178, 'Lỗ giữa lệch: màn tối', 'Middle hole off: screen dark') + cardRow(250, 19, false)),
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
    svg: canvas(400, 326, [['parallel', 'Chùm song song', 'Parallel beam'], ['convergent', 'Chùm hội tụ', 'Convergent beam'], ['divergent', 'Chùm phân kì', 'Divergent beam']].map(function (b, i) {
      var y = 6 + i * 106;
      return panel(6, y, 388, 102) + grp(4, y - 45, 0.8, beamPanel(0, b[0])) + label(288, y + 46, b[1], b[2]);
    }).join('')),
    alt: bi('Ba chùm sáng: song song (các tia cách đều nhau), hội tụ (các tia gặp nhau ở một điểm) và phân kì (các tia tỏa ra từ một điểm).', 'Three beams: parallel (rays stay the same distance apart), convergent (rays meet at a point) and divergent (rays spread from a point).')
  };

  var shadowFigure = {
    svg: canvas(400, 296, panel(6, 6, 388, 284) +
      label(200, 32, 'Nguồn rộng tạo vùng nửa tối', 'Wide sources create partial shadow', 20) +
      diagram(22, 281, 10, 158) +
      label(44, 260, 'Nguồn', 'Source') + label(136, 260, 'Vật chắn', 'Blocker') + label(287, 260, 'Màn', 'Screen') +
      T(302, 100, 'Nửa tối', 'Partial', { weight: 700, fill: '#1d4ed8', anchor: 'start' }) + T(302, 154, 'Tối', 'Full', { weight: 700, fill: ink, anchor: 'start' }) +
      T(302, 208, 'Nửa tối', 'Partial', { weight: 700, fill: '#1d4ed8', anchor: 'start' })),
    alt: bi('Bốn tia biên đi từ hai đầu nguồn qua hai mép vật chắn. Trên màn, vùng tối nằm giữa hai vùng nửa tối.', 'Four boundary rays run from the ends of the source past the blocker’s edges. On the screen, full shadow lies between two partial shadows.')
  };

  var eclipseFigure = (function () {
    var x0 = 52, x1 = 206, x2 = 306, cy = 124, H = 34, b = 15, r = (x2 - x0) / (x1 - x0);
    var outer = -H + r * (b + H), inner = Math.max(0, H + r * (b - H));
    var s = poly([[x1, cy - b], [x2, cy - outer], [x2, cy + outer], [x1, cy + b]], '#93c5fd', 0.7) +
      poly([[x1, cy - b], [x2, cy - inner], [x2, cy + inner], [x1, cy + b]], '#1e293b', 0.9);
    [[-H, -b], [-H, b], [H, -b], [H, b]].forEach(function (p) { s += line(x0, cy + p[0], x2, cy + p[0] + r * (p[1] - p[0]), gold, 1.2); });
    return {
      svg: canvas(400, 284, panel(6, 6, 388, 272) + s +
        circle(x0, cy, H, '#fde68a', gold) + circle(x1, cy, b, '#94a3b8', edge) + circle(334, cy, 28, '#bfdbfe', '#1d4ed8') +
        line(180, 60, 236, 122, ink, 2) + circle(236, 122, 3.5, '#fff', ink) + line(306, 60, 288, 98, '#1d4ed8', 2) + circle(288, 98, 3.5, '#fff', '#1d4ed8') +
        label(166, 32, 'Vùng tối', 'Full shadow') + label(312, 32, 'Vùng nửa tối', 'Partial shadow', 18, '#1d4ed8') +
        label(56, 196, 'Mặt Trời', 'Sun') + label(x1, 196, 'Mặt Trăng', 'Moon') + label(334, 196, 'Trái Đất', 'Earth') +
        label(200, 246, 'Không theo tỉ lệ', 'Not to scale', 18, edge)),
      alt: bi('Mặt Trời là nguồn rộng, Mặt Trăng là vật chắn. Sau Mặt Trăng có vùng tối và vùng nửa tối hướng về Trái Đất. Hình không theo tỉ lệ.', 'The Sun is a wide source and the Moon is the blocker. Behind the Moon, a full shadow and a partial shadow point toward the Earth. Not to scale.')
    };
  })();

  /* the ray grazes the top of a cone-shaped tree 60 high; the shadow ends where that ray meets the ground */
  function treePanel(py, elevDeg, lbVi, lbEn) {
    var gy = py + 146, hgt = 60, top = gy - hgt, tx = 156, t = Math.tan(elevDeg * Math.PI / 180), len = hgt / t;
    var sunY = py + 28, sunX = f1(tx + len - (gy - sunY) / t), tip = f1(tx + len);
    return panel(6, py, 388, 162) + line(18, gy, 382, gy, '#94a3b8', 3) + line(tx, gy, tip, gy, '#1e293b', 8) +
      rect(tx - 4, gy - 18, 8, 18, '#78350f') + poly([[tx, top], [tx - 18, gy - 16], [tx + 18, gy - 16]], '#4d7c0f') +
      line(sunX, sunY, tip, gy, '#f59e0b', 2, ' stroke-dasharray="6 4"') + circle(sunX, sunY, 14, '#fde68a', gold) +
      label(330, py + 58, lbVi, lbEn);
  }
  var treeFigure = {
    svg: canvas(400, 340, treePanel(6, 62, 'Trưa', 'Noon') + treePanel(172, 30, 'Chiều', 'Afternoon')),
    alt: bi('Hai cây giống nhau, một cây lúc trưa, một cây lúc chiều, mỗi cây có tia nắng đi sát ngọn.', 'Two identical trees, one at noon and one in the afternoon, each with a sun ray grazing its top.')
  };

  /* ---------- Picture-first kit (v3): one idea per 400-wide card, big shapes, short labels.
   * T puts the English line UNDER the Vietnamese one (VI+EN mode), so every label keeps ~1 font-size free below it. */
  var BLUE = '#1d4ed8', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b', SUN = '#fde68a', PEN = '#93c5fd', UMB = '#1e293b';
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lb(color, size) { return { size: size || 18, weight: 800, fill: color || ink }; }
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
    T(215, 28, 'cùng một mép', 'the same edge', lb(ink, 18)) + T(200, 214, 'thẳng, tách đều', 'straight, spreading evenly', lb(ink, 18)), 240);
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
    T(113, 224, 'tấm chắn', 'shield', lb(ink, 18)) + T(288, 224, 'quạt đứng, bìa nguội', 'no spin, stays cool', lb(MUTED, 18)), 252);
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
    T(115, 196, 'bìa đen: ấm hơn', 'black: warmer', lb(RED)) + T(290, 196, 'bìa trắng: ấm ít', 'white: less warm', lb(MUTED)), 226);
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
    function part(x, y, art, l) { return panel(x, y, 188, 156) + art + T(x + 94, y + 122, l[0], l[1], lb(l[2])); }
    return canvas(400, 398, rect(120, 6, 160, 54, '#fef3c7', ' rx="16" stroke="' + gold + '" stroke-width="3"') + T(200, 28, 'Ánh sáng', 'Light', lb(ink, 20)) +
      part(8, 70, grp(16, 78, 0.44, artBeam()), ['Truyền thẳng', 'Goes straight', ray]) +
      part(204, 70, grp(211, 86, 0.435, artThree()), ['Ba loại chùm', 'Three beams']) +
      part(8, 234, grp(8, 240, 0.46, shadowArt(24, true)), ['Vùng tối, nửa tối', 'Full, partial', BLUE]) +
      part(204, 234, grp(211, 244, 0.46, artSolar()), ['Mang năng lượng', 'Carries energy', GREEN]));
  })();

  KL.registerLesson({
    id: 'p7-light-shadow', version: 5, minutes: 34,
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
          { type: 'check', question: q('c-source', 'explain', 'Nhìn từ điểm P trên màn chỉ thấy một phần tư nguồn rộng. Nhìn từ điểm Q thấy ba phần tư. So sánh P và Q.', 'From point P on the screen you can see one quarter of a wide source. From Q you can see three quarters. Compare P and Q.', [
            a('Q sáng hơn P, và cả hai đều ở vùng nửa tối', 'Q is brighter than P, and both are in partial shadow', 'Cả hai đều chỉ thấy một phần nguồn. Q thấy phần lớn hơn nên nhận nhiều ánh sáng hơn.', 'Both see only part of the source. Q sees a bigger part, so it gets more light.', true),
            a('P và Q sáng bằng nhau vì cùng ở vùng nửa tối', 'P and Q are equally bright, both in partial shadow', 'Vùng nửa tối không sáng đều. Chỗ nào thấy nhiều nguồn hơn thì sáng hơn.', 'Partial shadow is not equally bright. Spots that see more of the source are brighter.'),
            a('P ở vùng tối, chỉ có Q mới ở vùng nửa tối', 'P is in full shadow; only Q is in partial shadow', 'P vẫn nhận ánh sáng từ một phần tư nguồn nên chưa phải vùng tối.', 'P still gets light from a quarter of the source, so it is not full shadow.')
          ], 'Từ mép vùng tối ra ngoài, phần nguồn nhìn thấy lớn dần nên bóng nhạt dần.', 'Moving out from the full shadow, more of the source comes into view, so the shadow fades.') },
          { type: 'chain', title: bi('Vì sao dải nửa tối rộng ra khi màn xa?', 'Why does partial shadow widen when the screen moves away?'), items: [
            { svg: picEdgeRays, alt: bi('Tia đỏ từ đầu dưới nguồn và tia xanh từ đầu trên nguồn cùng đi sát mép trên vật chắn; giữa hai tia là dải nửa tối trên màn.', 'A red ray from the bottom of the source and a blue ray from the top both graze the top edge of the blocker; between them is the partial-shadow band on the screen.'),
              text: bi('Mỗi dải nửa tối nằm giữa hai **tia biên**: từ hai đầu nguồn, cùng đi sát một mép vật chắn.', 'Each partial-shadow band lies between two **edge rays**: from the two ends of the source, both grazing one edge of the blocker.') },
            { svg: picSameEdge, alt: bi('Hai tia biên cắt nhau ở mép vật chắn rồi đi thẳng, tách xa nhau đều.', 'The two edge rays cross at the blocker’s edge, then go straight and spread apart evenly.'),
              text: bi('Hai tia rời mép vật chắn ở cùng một chỗ, rồi tách xa nhau đều đặn vì ánh sáng đi thẳng.', 'The two rays leave the blocker’s edge at the same spot, then spread apart steadily, because light goes straight.') },
            { svg: picDouble, alt: bi('Màn ở khoảng cách d: dải nửa tối rộng w. Màn ở 2d: dải rộng 2w.', 'Screen at distance d: the band is w wide. Screen at 2d: the band is 2w wide.'),
              text: bi('Màn xa gấp đôi thì hai tia cách nhau gấp đôi. Dải nửa tối rộng tỉ lệ với khoảng cách vật chắn – màn.', 'Twice as far, twice as far apart. So the band’s width is proportional to the blocker-to-screen distance.') },
            { svg: picFormula, alt: bi('Nguồn rộng s, cách vật chắn d1; vật chắn cách màn d2. Dải nửa tối bằng s nhân d2 chia d1.', 'A source of width s, d1 from the blocker; the blocker is d2 from the screen. The band equals s times d2 divided by d1.'),
              text: bi('Dải còn phụ thuộc bề rộng nguồn và khoảng cách đèn – vật chắn. **Mở rộng** (khi còn vùng tối): xem công thức.', 'The band also depends on the source width and the lamp-to-blocker distance. **Extension** (while a full shadow remains): see the formula.') }
          ] },
          { type: 'callout', kind: 'myth', text: bi('**Ngộ nhận:** bóng mờ rìa vì ánh sáng yếu. Trong thí nghiệm, độ sáng nguồn không đổi mà rìa vẫn đổi khi đổi bề rộng nguồn. Mặt Trời rất sáng, vậy mà bóng ngoài nắng vẫn hơi mờ rìa, nhất là bóng ở xa vật.', '**Myth:** a shadow edge is soft because the light is weak. In the lab the brightness never changed, yet the edge changed with the source width. The Sun is very bright, yet outdoor shadows are slightly soft, especially far from the object.') },
          { type: 'check', question: q('c-band', 'predict', 'Con chơi rối bóng với đèn bàn có chao rộng. Bóng con rối trên màn bị mờ rìa. Vẫn dùng đèn ấy, làm sao để rìa bóng rõ hơn?', 'You play shadow puppets with a wide desk lamp. The puppet’s shadow has a blurry edge. With the same lamp, how do you make the edge sharper?', [
            a('Đưa con rối lại gần đèn, vì ở đó ánh sáng mạnh hơn', 'Move the puppet near the lamp, where the light is stronger', 'Lại gần đèn thì bóng to ra nhưng rìa còn mờ hơn. Ánh sáng mạnh không làm rìa rõ.', 'Near the lamp the shadow grows, but its edge gets blurrier. Stronger light does not sharpen it.'),
            a('Đưa con rối lại sát màn, vì hai tia biên chưa kịp tách xa', 'Move the puppet near the screen, so edge rays barely spread', 'Hai tia biên rời mép con rối rồi mới tách dần. Màn càng gần thì dải nửa tối càng hẹp.', 'The edge rays separate only after leaving the puppet’s edge. The nearer the screen, the narrower the band.', true),
            a('Để yên con rối, vì bề rộng của đèn không hề thay đổi', 'Leave the puppet there, because the lamp width is unchanged', 'Đèn không đổi, nhưng dải nửa tối còn phụ thuộc chỗ đặt con rối.', 'The lamp is the same, but the band also depends on where the puppet is.')
          ], 'Vật chắn càng gần màn thì dải nửa tối càng hẹp, rìa bóng càng rõ.', 'The closer the blocker is to the screen, the narrower the band and the sharper the edge.') },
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
          alt: bi('Sơ đồ: trên cùng là Ánh sáng, bên dưới bốn ô. Một: đèn pin phát chùm sáng, các tia thẳng. Hai: ba loại chùm song song, hội tụ, phân kì. Ba: nguồn rộng, vật chắn, màn có vùng tối ở giữa và vùng nửa tối hai bên. Bốn: nắng chiếu tấm pin làm quạt quay.',
            'Diagram: Light at the top, four boxes below. One: a flashlight beam with straight rays. Two: parallel, convergent and divergent beams. Three: a wide source, a blocker and a screen with full shadow in the middle and partial shadow on each side. Four: sunlight on a solar panel turns a fan.'),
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
          q('p-beam', 'find-error', 'Nam vẽ chùm đèn pin bằng ba tia. Sau đó Nam vẽ lại thành mười tia và bảo đèn pin giờ sáng hơn. Thật ra đèn pin thế nào?', 'Nam draws a flashlight beam with three rays, then redraws it with ten and says the flashlight is now brighter. What is really true of the flashlight?', [
            a('Sáng như cũ, vì tia vẽ ra chỉ để chỉ hướng đi', 'Just as bright: drawn rays only show the direction', 'Số nét trên giấy do Nam chọn. Đèn pin thật không đổi.', 'Nam chose how many lines to draw. The real flashlight has not changed.', true),
            a('Sáng hơn, vì càng nhiều tia thì càng nhiều ánh sáng', 'Brighter: more rays mean the torch gives more light', 'Chùm sáng thật gồm vô số tia. Ba hay mười nét đều chỉ là vài tia đại diện.', 'A real beam has countless rays. Three or ten lines are only samples.'),
            a('Rộng hơn, vì mười tia chiếm chỗ hơn ba tia', 'Wider: ten rays take up more room than three do', 'Bề rộng chùm do hai tia ngoài cùng cho biết, không do số nét ở giữa.', 'The two outer rays show the width, not the number of lines between them.')
          ], 'Tia sáng là nét vẽ để chỉ hướng truyền, không dùng để đếm ánh sáng.', 'A ray is a drawn line showing direction; it does not count light.'),
          q('p-point', 'what-if', 'Con muốn bóng cây bút chì trên tường có rìa thật sắc nét. Nên dùng nguồn sáng nào?', 'You want a pencil’s shadow on the wall to have a really sharp edge. Which light source should you use?', [
            a('Đèn flash nhỏ ở mặt lưng điện thoại', 'The tiny flash on the back of a phone', 'Đèn flash rất nhỏ nên gần như một nguồn điểm. Dải nửa tối rất hẹp.', 'The flash is so small that it acts almost like a point source. The band is very narrow.', true),
            a('Cửa sổ lớn vào một ngày nhiều mây', 'A large window on a very cloudy day', 'Ánh sáng đến từ cả khung cửa sổ, nên từ rìa bóng vẫn thấy một phần cửa sổ. Rìa bị mờ.', 'Light comes from the whole window, so from the rim you still see part of it. The edge is blurry.'),
            a('Dãy đèn tuýp dài trên trần lớp học', 'A long row of tubes on the ceiling', 'Dãy đèn dài gửi ánh sáng từ nhiều chỗ, nên rìa bóng bị nhoè.', 'A long row sends light from many places, which blurs the edge.')
          ], 'Nguồn càng gần giống một điểm thì rìa bóng càng sắc nét.', 'The more a source is like a single point, the sharper the shadow edge.'),
          q('p-screen', 'predict', 'An giữ đèn bàn có chao rộng phía trên cây bút chì. Bóng trên vở bị mờ rìa. Nếu nâng đèn lên cao hơn, dải mờ ở viền bóng thay đổi thế nào?', 'An holds a wide-shaded desk lamp above a pencil. The shadow on the notebook has a blurry edge. If An raises the lamp higher, how does the blurry rim change?', [
            a('Hẹp lại, vì từ xa chao đèn trông nhỏ hơn trước', 'It narrows, because the lamp shade looks smaller from farther up', 'Đúng vì đèn càng xa thì từ bút chì nhìn lên chao đèn, nguồn trông càng nhỏ nên dải nửa tối hẹp lại.', 'Right: the higher the lamp, the smaller the shade looks from the pencil, so the penumbra narrows.', true),
            a('Rộng ra, vì đèn ở xa thì các tia tách nhau mạnh hơn', 'It widens, because rays from a higher lamp spread apart much more', 'Đèn càng xa thì các tia từ hai mép chao đèn tới bút chì càng gần song song, nên dải nửa tối hẹp lại chứ không rộng ra.', 'The higher the lamp, the closer to parallel the rays from the shade edges are, so the band narrows instead of widening.'),
            a('Không đổi, vì cuốn vở và cây bút vẫn đứng yên', 'It stays the same, because the pencil and notebook did not move', 'Vở và bút đứng yên nhưng góc giữa hai tia biên nhỏ đi khi đèn lên cao, nên dải mờ trên vở hẹp lại.', 'The pencil and notebook stay put, but the angle between the edge rays shrinks as the lamp rises, narrowing the rim.')
          ], 'Đưa nguồn sáng rộng ra xa vật chắn làm dải nửa tối hẹp lại.', 'Moving a wide source farther from the blocker narrows the partial shadow.'),
          q('p-dark', 'explain', 'Một bóng đèn tròn rộng chiếu vào quả bóng tennis trước tường trắng. Điểm M nằm giữa bóng đen kịt, điểm N nằm ở viền xám nhạt quanh bóng. Nhận xét nào đúng?', 'A wide round lamp shines on a tennis ball in front of a white wall. Point M lies in the pitch-dark center and point N lies in the pale-gray rim. Which statement is right?', [
            a('M không nhận tia trực tiếp nào từ đèn, N nhận từ một phần đèn', 'M gets no direct rays from the lamp, while N gets light from part of it', 'Đúng: M ở vùng tối vì quả bóng che toàn bộ đèn; N ở vùng nửa tối vì vẫn nhận tia trực tiếp từ phần đèn còn lộ.', 'Right: M is in full shadow with the whole lamp hidden; N is in partial shadow receiving direct light from part of the lamp.', true),
            a('Cả M và N đều bị che hết tia sáng, nhưng N gần vùng sáng ngoài tường', 'Both M and N are fully blocked, but N is closer to the bright wall area', 'N sáng hơn M không chỉ vì gần vùng sáng mà vì từ N vẫn có đường thẳng không bị chắn tới một phần bóng đèn.', 'N is brighter than M because straight unblocked paths still reach N from part of the lamp, not just because it is near the lit wall.'),
            a('M nhận ánh sáng yếu từ tâm đèn, còn N nhận đủ ánh sáng từ đèn', 'M gets dim light from the lamp center, while N gets full light from it', 'M ở vùng tối nên không nhận tia trực tiếp nào từ đèn; còn N chỉ nhận một phần, không phải toàn bộ bóng đèn.', 'M is in full shadow so it gets no direct rays at all; N receives only part of the lamp, not all of it.')
          ], 'Vùng tối không nhận tia sáng trực tiếp nào từ nguồn; vùng nửa tối nhận ánh sáng trực tiếp từ một phần nguồn.', 'Full shadow receives no direct light from the source; partial shadow receives direct light from part of it.'),
          q('p-energy', 'explain', 'Hai tấm bìa giống nhau để trong một phòng. Một tấm được rọi đèn, và sau ít phút tấm đó ấm hơn tấm kia. Quan sát này ủng hộ điều gì?', 'Two matching cards sit in the same room. A lamp shines on one, and a few minutes later it is warmer than the other. What does this support?', [
            a('Ánh sáng từ đèn đã truyền năng lượng làm ấm tấm bìa', 'Light from the lamp transferred energy that warmed the card', 'Đúng vì hai tấm khác nhau chỉ ở chỗ có ánh sáng tới, nên năng lượng ấm lên đến từ ánh sáng hấp thụ.', 'Right: the cards differ only in whether light reaches them, so the warmth comes from absorbed light.', true),
            a('Tấm bìa tự nóng lên dần nếu để trong phòng đủ lâu', 'Any cardboard warms up by itself if left in a room long enough', 'Tấm bìa kia cũng ở trong phòng đó mà không ấm hơn. Khác biệt duy nhất là có ánh sáng rọi vào.', 'The other card sat in the same room and did not warm. The only difference is the light on it.'),
            a('Ánh sáng chỉ giúp mắt nhìn thấy bìa, không mang năng lượng', 'Light only lets us see the card and carries no energy at all', 'Nếu ánh sáng không mang năng lượng thì bìa không ấm lên. Pin mặt trời tạo điện từ ánh sáng cũng cho thấy điều đó.', 'If light carried no energy the card would not warm up. A solar panel making electricity from light shows it too.')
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
          q('p-band', 'what-if', 'Bố thay đèn tròn rộng 10 cm bằng đèn rộng 20 cm, cùng độ sáng, cùng độ cao, phía trên một đĩa rộng 25 cm. Dải nửa tối quanh bóng đĩa thay đổi thế nào?', 'Dad swaps a round lamp 10 cm wide for one 20 cm wide, equally bright and equally high above a plate 25 cm wide. How does the partial-shadow band around the plate’s shadow change?', [
            a('Rộng hơn, vì hai tia biên xuất phát xa nhau hơn', 'It gets wider, because the two edge rays start farther apart', 'Đúng vì nguồn rộng hơn thì hai tia biên từ hai mép đèn tách nhau nhiều hơn, dải nửa tối rộng ra.', 'Right: a wider source means the edge rays from its two edges spread farther apart, so the band widens.', true),
            a('Hẹp lại, vì đèn to hơn thì tỏa ánh sáng đều hơn', 'It narrows, because a bigger lamp spreads light more evenly', 'Độ đều của ánh sáng không quyết định bề rộng dải. Nguồn càng rộng thì dải nửa tối càng rộng.', 'How even the light is does not set the band width. A wider source produces a wider partial shadow.'),
            a('Không đổi, vì độ sáng của đèn vẫn giữ như cũ', 'It stays the same, because the brightness has not changed', 'Độ sáng giữ nguyên nhưng bề rộng nguồn đổi, mà rìa bóng phụ thuộc bề rộng nguồn chứ không phải độ sáng.', 'Brightness is unchanged but the source width changed, and the edge depends on width, not brightness.')
          ], 'Nguồn càng rộng thì dải nửa tối càng rộng.', 'The wider the source, the wider the penumbra.'),
          { id: 'p-height', type: 'numeric', kind: 'compute',
            prompt: bi('(Mở rộng, không bắt buộc) Đèn rất nhỏ ở trước tấm bìa cao 10 cm, cách bìa 20 cm. Tường ở sau bìa, cách bìa 40 cm. Bóng bìa trên tường cao bao nhiêu cm?', '(Extension, optional) A tiny lamp is 20 cm from a card 10 cm tall. The wall is 40 cm behind the card. How tall is the card’s shadow on the wall, in cm?'),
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
          q('a-eclipse', 'real-world', 'Khi có nhật thực toàn phần, vì sao phần lớn các nơi trên Trái Đất không thấy Mặt Trời bị che hết?', 'During a total solar eclipse, why do most places on Earth not see the Sun completely hidden?', [
            a('Vùng tối của Mặt Trăng chỉ phủ một vùng nhỏ trên Trái Đất', 'The Moon’s full shadow covers only a small area on Earth', 'Chỉ ai đứng trong vùng tối nhỏ ấy mới thấy Mặt Trời bị che hết.', 'Only people inside that small full shadow see the Sun completely hidden.', true),
            a('Mặt Trăng chỉ che được Mặt Trời ở những nơi đang có trăng tròn', 'The Moon hides the Sun only where there is a full Moon', 'Khi có nhật thực, Mặt Trăng ở giữa Trái Đất và Mặt Trời, nên không thể là trăng tròn.', 'In a solar eclipse the Moon is between Earth and the Sun, so it cannot be a full Moon.'),
            a('Những nơi khác ở xa Mặt Trời hơn nên không bị Mặt Trăng che', 'Other places are farther from the Sun, so it is not hidden', 'Mọi nơi trên Trái Đất cách Mặt Trời gần như nhau. Điều quan trọng là có nằm trong vùng tối không.', 'All places on Earth are almost equally far from the Sun. What matters is being inside the full shadow.')
          ], 'Quanh vùng tối là vùng nửa tối, ở đó chỉ thấy Mặt Trời bị che một phần. (Nguyệt thực thì khác: Mặt Trăng đi vào vùng tối của Trái Đất.) Không bao giờ nhìn thẳng vào Mặt Trời, kể cả lúc nhật thực; phải có kính xem nhật thực đạt chuẩn và người lớn đi cùng.', 'Around the full shadow lies partial shadow, where the Sun is only partly hidden. (A lunar eclipse is different: the Moon enters Earth’s full shadow.) Never look straight at the Sun, even during an eclipse; use certified eclipse glasses, with an adult.'),
          q('a-solar', 'real-world', 'Tấm bìa đặc che hết ánh sáng tới tấm pin mặt trời nên quạt dừng. Con đặt thêm một túi chườm ấm lên tấm pin, vẫn che bìa. Quạt thế nào?', 'Solid card blocks all the light reaching the solar panel, so the fan stops. You put a warm pack on the panel, with the card still in place. What does the fan do?', [
            a('Không quay, vì tấm pin cần ánh sáng chứ không cần hơi ấm', 'It stays still: the panel needs light, not warmth', 'Tấm pin mặt trời biến năng lượng ánh sáng thành điện. Túi ấm không thay được ánh sáng.', 'A solar panel turns light energy into electricity. Warmth cannot replace the light.', true),
            a('Quay lại như cũ, vì hơi ấm cũng là một dạng năng lượng', 'It turns as before: warmth is energy as well', 'Hơi ấm đúng là năng lượng, nhưng loại pin này chỉ dùng được ánh sáng.', 'Warmth is energy, but this kind of panel can only use light.'),
            a('Quay chậm, vì hơi ấm thay được một nửa phần ánh sáng', 'It turns slowly: warmth replaces half the light', 'Không có ánh sáng tới thì tấm pin không tạo ra điện, dù ấm hay lạnh.', 'With no light arriving, the panel makes no electricity, warm or cold.')
          ], 'Tấm pin mặt trời cần ánh sáng tới mặt pin. Che hết ánh sáng thì quạt không có điện.', 'A solar panel needs light on its surface. Block the light and the fan has no electricity.'),
          q('a-street', 'connect', 'Trên sân có hai đèn đặt ở hai phía của một cái cột. Một điểm nằm trong bóng cột của đèn A, nhưng vẫn sáng khi đèn B bật. Lời giải thích nào hợp lí?', 'On a court, two lamps stand on opposite sides of a pole. A point behind the pole as seen from lamp A is still lit when lamp B is on. What explains it?', [
            a('Ánh sáng đèn B đi thẳng tới điểm đó mà không vướng cột', 'Lamp B shines straight to the point without hitting the pole', 'Đúng vì mỗi đèn có bóng riêng; chỗ nằm trong bóng của A vẫn có đường thẳng từ B tới.', 'Right: each lamp casts its own shadow; a spot in A’s shadow can still have a straight path from B.', true),
            a('Hai đèn cộng lại đủ mạnh nên ánh sáng xuyên qua được cột', 'Both lamps together are bright enough to shine through the pole', 'Cột là vật đục. Đèn sáng thêm bao nhiêu thì cột vẫn chặn ánh sáng đi qua nó.', 'The pole is opaque. However bright the lamps are, it still blocks light passing through it.'),
            a('Ánh sáng đèn A uốn vòng quanh cột để chiếu tới điểm đó', 'Lamp A’s light bends around the pole to reach that spot', 'Ánh sáng đi thẳng, không uốn quanh vật đục. Thí nghiệm ba lỗ cho thấy chỉ cần lệch một chút là bị chặn.', 'Light travels straight and does not bend round an opaque object. The three-hole lab showed a small offset is enough to block it.')
          ], 'Hãy xét riêng từng nguồn. Một điểm có thể ở trong bóng của đèn này mà vẫn sáng nhờ đèn kia.', 'Treat each source separately: a point can be in one lamp’s shadow and still lit by the other.'),
          q('a-noon', 'real-world', 'Hai cây cao bằng nhau. Vì sao bóng cây lúc chiều dài hơn bóng cây lúc trưa?', 'Two trees have the same height. Why is a tree’s shadow longer in the afternoon than at noon?', [
            a('Chiều Mặt Trời thấp hơn nên tia nắng nghiêng hơn', 'In the afternoon the Sun is lower, so its rays slant more', 'Đúng vì tia nắng đi thẳng sát đỉnh cây, và khi nghiêng hơn thì nó chạm đất ở xa hơn, như hình vẽ.', 'Right: a straight ray past the treetop lands farther away when it slants more, as in the drawing.', true),
            a('Chiều Mặt Trời ở xa Trái Đất hơn nên kéo bóng dài ra', 'In the afternoon the Sun is farther away, stretching the shadow', 'Khoảng cách Trái Đất–Mặt Trời gần như không đổi trong một ngày. Điều đổi là độ cao của Mặt Trời trên bầu trời.', 'The Earth-Sun distance barely changes in a day. What changes is the Sun’s height in the sky.'),
            a('Chiều ánh nắng yếu hơn nên bóng cây loang rộng ra', 'In the afternoon the weaker sunlight makes the shadow spread', 'Độ mạnh của nắng không quyết định chiều dài bóng. Hãy nhìn góc nghiêng của tia nắng sát đỉnh cây.', 'The strength of sunlight does not set a shadow’s length. Look at the slant of the ray touching the treetop.')
          ], 'Mặt Trời càng thấp, tia nắng càng nghiêng, bóng càng dài.', 'The lower the Sun, the more the rays slant, and the longer the shadow.', { figure: treeFigure }),
          q('a-photo', 'real-world', 'Thợ ảnh đặt tấm tán sáng trắng trước đèn, và bóng của người mẫu trên phông có rìa mềm hơn. Vì sao?', 'A photographer puts a white diffuser in front of the lamp, and the model’s shadow on the backdrop gets a softer edge. Why?', [
            a('Tấm tán là nguồn rộng, ở rìa bóng chỉ bị che một phần', 'The diffuser is a wide source, only partly hidden at the rim', 'Đúng vì ánh sáng đến từ cả mặt tấm tán, tạo dải nửa tối ở rìa như đèn tuýp.', 'Right: light comes from the whole diffuser face, making a penumbra at the edge like the tube light.', true),
            a('Tấm tán làm đèn yếu đi nên cả bóng lẫn rìa đều nhạt hơn', 'The diffuser dims the lamp, making the whole shadow look fainter', 'Đèn yếu đi thì cả bóng lẫn vùng sáng cùng tối đi, nhưng rìa không tự mềm hơn. Rìa chỉ mềm khi nguồn rộng ra.', 'A dimmer lamp darkens both the shadow and the lit area, but the edge does not soften by itself. It softens when the source gets wider.'),
            a('Tấm tán làm ánh sáng đi vòng qua người mẫu để tới phông', 'The diffuser bends the light around the model onto the backdrop', 'Ánh sáng vẫn đi thẳng. Rìa mềm đến từ nhiều đường thẳng đi từ nhiều điểm của tấm tán.', 'Light still travels straight. The soft edge comes from many straight paths from many points of the diffuser.')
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
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"20\" y=\"43\" width=\"54\" height=\"26\" rx=\"6\" fill=\"#475569\"/><polygon points=\"74,41 90,33 90,79 74,71\" fill=\"#334155\"/><polygon points=\"90,33 262,14 262,98 90,79\" fill=\"#fef9c3\"/><line x1=\"94\" y1=\"37\" x2=\"256\" y2=\"18\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"56\" x2=\"256\" y2=\"56\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"75\" x2=\"256\" y2=\"94\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><rect x=\"20\" y=\"153\" width=\"54\" height=\"26\" rx=\"6\" fill=\"#475569\"/><polygon points=\"74,151 90,143 90,189 74,181\" fill=\"#334155\"/><polygon points=\"90,143 262,124 262,208 90,189\" fill=\"#fef9c3\"/><line x1=\"94\" y1=\"147\" x2=\"256\" y2=\"128\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"151.2\" x2=\"256\" y2=\"136.4\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"155.4\" x2=\"256\" y2=\"144.9\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"159.7\" x2=\"256\" y2=\"153.3\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"163.9\" x2=\"256\" y2=\"161.8\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"168.1\" x2=\"256\" y2=\"170.2\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"172.3\" x2=\"256\" y2=\"178.7\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"176.6\" x2=\"256\" y2=\"187.1\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"180.8\" x2=\"256\" y2=\"195.6\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><line x1=\"94\" y1=\"185\" x2=\"256\" y2=\"204\" stroke=\"#ca8a04\" stroke-width=\"2.5\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"52\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">3 tia</text><text class=\"en\" x=\"328\" y=\"74\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">3 rays</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">→ 10 tia?</text><text class=\"en\" x=\"328\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">→ 10 rays?</text></g></svg>",
   "alt": {
    "vi": "Đèn pin vẽ hai lần, một lần ba tia, một lần mười tia.",
    "en": "A flashlight drawn twice, once with three rays and once with ten."
   }
  },
  "p-point": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"316\" y=\"16\" width=\"26\" height=\"178\" rx=\"3\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/><line x1=\"20\" y1=\"194\" x2=\"380\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"4\"/><rect x=\"186\" y=\"66\" width=\"16\" height=\"128\" fill=\"#fbbf24\" stroke=\"#b45309\" stroke-width=\"2\"/><rect x=\"186\" y=\"176\" width=\"16\" height=\"18\" fill=\"#f472b6\" stroke=\"#b45309\" stroke-width=\"2\"/><polygon points=\"186,66 194,36 202,66\" fill=\"#fde7c7\" stroke=\"#b45309\" stroke-width=\"2\"/><polygon points=\"191.3,46 194,36 196.7,46\" fill=\"#1e293b\"/><circle cx=\"72\" cy=\"110\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"72\" y=\"118\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Cây bút chì đứng trước bức tường, bên cạnh có dấu hỏi.",
    "en": "A pencil standing in front of a wall with a question mark beside it."
   }
  },
  "p-screen": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"120\" y=\"44\" width=\"96\" height=\"18\" rx=\"8\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><line x1=\"168\" y1=\"38\" x2=\"168\" y2=\"14\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><polygon points=\"168,8 162,18 174,18\" fill=\"#dc2626\"/><rect x=\"146\" y=\"106\" width=\"44\" height=\"10\" rx=\"4\" fill=\"#334155\"/><rect x=\"88\" y=\"144\" width=\"160\" height=\"16\" rx=\"4\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"320\" cy=\"92\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"320\" y=\"100\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Nâng chao đèn lên cao</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Raise the lamp higher</text></g></svg>",
   "alt": {
    "vi": "Đèn bàn có chao rộng phía trên cây bút chì và quyển vở, mũi tên nâng đèn lên cao kèm dấu hỏi.",
    "en": "Wide desk lamp above a pencil and notebook with an upward arrow raising the lamp and ?."
   }
  },
  "a-eclipse": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"52\" cy=\"100\" r=\"34\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2.5\"/><circle cx=\"180\" cy=\"100\" r=\"14\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"2\"/><circle cx=\"320\" cy=\"100\" r=\"32\" fill=\"#38bdf8\" stroke=\"#0284c7\" stroke-width=\"2\"/><polygon points=\"180,86 350,46 350,154 180,114\" fill=\"#94a3b8\" fill-opacity=\"0.35\"/><polygon points=\"180,88 320,94 320,106 180,112\" fill=\"#1e293b\" fill-opacity=\"0.6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"56\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Mặt Trời</text><text class=\"en\" x=\"56\" y=\"200\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">Sun</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"180\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#475569\">Mặt Trăng</text><text class=\"en\" x=\"180\" y=\"200\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Moon</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"320\" y=\"176\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Trái Đất</text><text class=\"en\" x=\"320\" y=\"200\" text-anchor=\"middle\" font-size=\"18\" fill=\"#0369a1\">Earth</text></g></svg>",
   "alt": {
    "vi": "Mặt Trời, Mặt Trăng và Trái Đất thẳng hàng có vùng tối đen và vùng nửa tối xám.",
    "en": "Sun, Moon, and Earth aligned showing dark umbra and grey penumbra on Earth."
   }
  }
 },
 "cards": {
  "r-ray": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"40\" y1=\"96\" x2=\"360\" y2=\"96\" stroke=\"#ea580c\" stroke-width=\"5\"/><polygon points=\"214,96 194,84 194,108\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"160\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Tia sáng: đường truyền sáng</text><text class=\"en\" x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Light ray: path of light</text></g></svg>",
   "alt": {
    "vi": "Đoạn thẳng vàng cam có mũi tên ở giữa hướng sang phải biểu diễn tia sáng.",
    "en": "Orange-yellow straight line with a middle arrowhead pointing right representing a light ray."
   }
  },
  "r-beam": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"24\" y1=\"56\" x2=\"108\" y2=\"56\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"114,56 108,58.7 108,53.3\" fill=\"#eab308\"/><line x1=\"24\" y1=\"86\" x2=\"108\" y2=\"86\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"114,86 108,88.7 108,83.3\" fill=\"#eab308\"/><line x1=\"24\" y1=\"116\" x2=\"108\" y2=\"116\" stroke=\"#eab308\" stroke-width=\"2.5\"/><polygon points=\"114,116 108,118.7 108,113.3\" fill=\"#eab308\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"69\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#854d0e\">Song song</text><text class=\"en\" x=\"69\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#854d0e\">Parallel</text></g><line x1=\"150\" y1=\"50\" x2=\"240.4\" y2=\"83.9\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,86 239.4,86.4 241.3,81.4\" fill=\"#ea580c\"/><line x1=\"150\" y1=\"86\" x2=\"240\" y2=\"86\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,86 240,88.7 240,83.3\" fill=\"#ea580c\"/><line x1=\"150\" y1=\"122\" x2=\"240.4\" y2=\"88.1\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><polygon points=\"246,86 241.3,90.6 239.4,85.6\" fill=\"#ea580c\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Hội tụ</text><text class=\"en\" x=\"200\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#c2410c\">Converging</text></g><line x1=\"280\" y1=\"86\" x2=\"370.4\" y2=\"52.1\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"376,50 371.3,54.6 369.4,49.6\" fill=\"#2563eb\"/><line x1=\"280\" y1=\"86\" x2=\"370\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"376,86 370,88.7 370,83.3\" fill=\"#2563eb\"/><line x1=\"280\" y1=\"86\" x2=\"370.4\" y2=\"119.9\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><polygon points=\"376,122 369.4,122.4 371.3,117.4\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"164\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Phân kì</text><text class=\"en\" x=\"328\" y=\"188\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e40af\">Diverging</text></g></svg>",
   "alt": {
    "vi": "Ba chùm sáng cạnh nhau: song song, hội tụ và phân kì.",
    "en": "Three light beams side by side: parallel, converging, and diverging."
   }
  },
  "r-dark": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"48\" cy=\"94\" r=\"8\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><polygon points=\"168,66 360,30 360,158 168,122\" fill=\"#1e293b\"/><circle cx=\"168\" cy=\"94\" r=\"28\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Vùng tối: không nhận ánh sáng</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Umbra: receives no light</text></g></svg>",
   "alt": {
    "vi": "Nguồn sáng nhỏ chiếu qua quả bóng tạo vùng tối đen hoàn toàn phía sau.",
    "en": "Small light source shining past a ball creating a completely dark umbra behind it."
   }
  },
  "r-partial": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"54\" cy=\"94\" r=\"26\" fill=\"#fde047\" stroke=\"#eab308\" stroke-width=\"2\"/><polygon points=\"174,70 360,20 360,168 174,118\" fill=\"#cbd5e1\"/><polygon points=\"174,70 360,82 360,106 174,118\" fill=\"#1e293b\"/><circle cx=\"174\" cy=\"94\" r=\"24\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#334155\">Vùng nửa tối: nhận phần sáng</text><text class=\"en\" x=\"200\" y=\"210\" text-anchor=\"middle\" font-size=\"18\" fill=\"#334155\">Penumbra: partial light</text></g></svg>",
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
   "vi": "Buổi tối, bốn cụm đèn ở bốn góc sân bóng cùng bật. Mỗi cầu thủ có bốn cái bóng nhạt trên cỏ. Hãy giải thích vì sao có bốn bóng và vì sao bóng nhạt.",
   "en": "At night, four groups of lamps at the corners of a football pitch are on. Each player has four faint shadows on the grass. Explain why there are four, and why they are faint."
  },
  "points": [
   {
    "vi": "Ánh sáng truyền thẳng, cơ thể cầu thủ là vật đục nên chắn ánh sáng.",
    "en": "Light travels straight and the player’s body is opaque, so it blocks light."
   },
   {
    "vi": "Mỗi cụm đèn tạo một bóng ở phía đối diện với nó, nên có bốn bóng.",
    "en": "Each lamp group makes one shadow on the side opposite to it, so there are four."
   },
   {
    "vi": "Chỗ bị che khỏi một cụm đèn vẫn được ba cụm kia chiếu tới, nên bóng nhạt.",
    "en": "A spot hidden from one group is still lit by the other three, so the shadow is faint."
   }
  ],
  "model": {
   "vi": "Ánh sáng từ mỗi cụm đèn truyền thẳng tới sân và bị cơ thể cầu thủ chắn lại, tạo một bóng ở phía bên kia. Bốn cụm đèn ở bốn phía nên có bốn bóng. Trong mỗi bóng chỉ thiếu ánh sáng của một cụm, ba cụm còn lại vẫn chiếu tới, vì thế bóng nhạt chứ không tối hẳn.",
   "en": "Light from each group travels straight and is blocked by the player’s body, making a shadow on the far side. Four groups on four sides make four shadows. Each shadow lacks the light of only one group while the other three still reach it, so it is faint, not fully dark."
  },
  "explain": {
   "vi": "Che một phần nguồn sáng thì được bóng nhạt, giống vùng nửa tối.",
   "en": "Hiding only part of the light gives a faint shadow, like partial shadow."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 226\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"226\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"44\" y=\"30\" width=\"312\" height=\"166\" fill=\"#86efac\" stroke=\"#fff\" stroke-width=\"3\"/><line x1=\"200\" y1=\"30\" x2=\"200\" y2=\"196\" stroke=\"#fff\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"113\" r=\"32\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.5\"/><rect x=\"44\" y=\"72\" width=\"38\" height=\"82\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.5\"/><rect x=\"318\" y=\"72\" width=\"38\" height=\"82\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.5\"/><rect x=\"8\" y=\"7\" width=\"44\" height=\"26\" rx=\"5\" fill=\"#334155\"/><circle cx=\"18\" cy=\"20\" r=\"5\" fill=\"#fde047\"/><circle cx=\"30\" cy=\"20\" r=\"5\" fill=\"#fde047\"/><circle cx=\"42\" cy=\"20\" r=\"5\" fill=\"#fde047\"/><rect x=\"348\" y=\"7\" width=\"44\" height=\"26\" rx=\"5\" fill=\"#334155\"/><circle cx=\"358\" cy=\"20\" r=\"5\" fill=\"#fde047\"/><circle cx=\"370\" cy=\"20\" r=\"5\" fill=\"#fde047\"/><circle cx=\"382\" cy=\"20\" r=\"5\" fill=\"#fde047\"/><rect x=\"8\" y=\"193\" width=\"44\" height=\"26\" rx=\"5\" fill=\"#334155\"/><circle cx=\"18\" cy=\"206\" r=\"5\" fill=\"#fde047\"/><circle cx=\"30\" cy=\"206\" r=\"5\" fill=\"#fde047\"/><circle cx=\"42\" cy=\"206\" r=\"5\" fill=\"#fde047\"/><rect x=\"348\" y=\"193\" width=\"44\" height=\"26\" rx=\"5\" fill=\"#334155\"/><circle cx=\"358\" cy=\"206\" r=\"5\" fill=\"#fde047\"/><circle cx=\"370\" cy=\"206\" r=\"5\" fill=\"#fde047\"/><circle cx=\"382\" cy=\"206\" r=\"5\" fill=\"#fde047\"/><ellipse cx=\"200\" cy=\"113\" rx=\"17\" ry=\"8\" fill=\"#dc2626\" stroke=\"#7f1d1d\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"113\" r=\"7\" fill=\"#78350f\"/><circle cx=\"258\" cy=\"113\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"258\" y=\"121\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Sân bóng nhìn từ trên xuống, bốn góc có bốn cụm đèn, một cầu thủ đứng giữa sân.",
    "en": "A football pitch from above with a lamp group at each corner and one player in the middle."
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
   "vi": "Hai tấm bìa xám giống nhau. Trước tấm bên trái có một chiếc đèn bàn đang sáng, đặt trên bàn gỗ.",
   "en": "Two identical gray cards. In front of the left one, a lit desk lamp stands on a wooden table."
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
   "vi": "Một chiếc cột đá xám đứng giữa hai cột đèn đang sáng ở hai phía.",
   "en": "A gray stone pillar standing between two lit street lamps, one on each side."
  }
 },
 {
  "q": "a-photo",
  "img": "studio-softbox-diffuser-lamp",
  "h": 225,
  "alt": {
   "vi": "Tấm tán sáng vuông màu trắng trên chân đỡ, phía trước có chiếc ghế gỗ.",
   "en": "A white square diffuser on a stand with a wooden stool in front."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
