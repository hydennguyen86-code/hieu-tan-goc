/* Hình bộ ôn tập TNXH 3 · nhóm 2: bài s3-day-night, s3-climate-zones, s3-landforms, s3-directions, s3-circulation (drills/tnxh3-on-tap.js đọc KL.tnxh3Art). */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {}, T = KL.svg.t, card = KL.svg.card;
  var A = KL.tnxh3Art = KL.tnxh3Art || {};
  function small(inner) { return '<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="140" rx="14" fill="#f8fafc"/>' + inner + '</svg>'; }

  /* ---------- Bộ vẽ dùng lại ---------- */
  var K = '#1e293b';
  function r1(n) { return Math.round(n * 10) / 10; }
  function g(x, y, s, inner) { return '<g transform="translate(' + r1(x) + ',' + r1(y) + ') scale(' + s + ')">' + inner + '</g>'; }
  function P(d, fill, stroke, sw, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function C(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(r) + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + (extra || '') + '/>';
  }
  function E(cx, cy, rx, ry, fill, stroke, sw, rot) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + (rot ? ' transform="rotate(' + rot + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '') + '/>';
  }
  function R(x, y, w, h, rx, fill, stroke, sw) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '"' : '') + '/>';
  }
  function L(x1, y1, x2, y2, stroke, sw, extra) {
    return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + stroke + '" stroke-width="' + (sw || 2.5) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  /* Mũi tên đặc (đầu tam giác) từ (x1,y1) tới (x2,y2). */
  function arr(x1, y1, x2, y2, color, sw, head) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = head || 12, bx = x2 - h * Math.cos(a), by = y2 - h * Math.sin(a);
    var px = Math.sin(a) * h * 0.6, py = -Math.cos(a) * h * 0.6;
    return L(x1, y1, bx, by, color, sw || 4) + P('M' + r1(x2) + ',' + r1(y2) + ' L' + r1(bx + px) + ',' + r1(by + py) + ' L' + r1(bx - px) + ',' + r1(by - py) + 'Z', color, color, 2);
  }
  /* Mặt cười: s ~ bán kính mặt. mode: 'smile' | 'sleep' | 'calm' */
  function face(x, y, s, mode) {
    var e = s * 0.34, ey = y - s * 0.12, w = s * 0.15, sw = r1(Math.max(1.6, s * 0.1)), out = '';
    if (mode === 'sleep') {
      out += P('M' + r1(x - e - w) + ',' + r1(ey) + ' q' + r1(w) + ',' + r1(w * 1.1) + ' ' + r1(2 * w) + ',0 M' + r1(x + e - w) + ',' + r1(ey) + ' q' + r1(w) + ',' + r1(w * 1.1) + ' ' + r1(2 * w) + ',0', null, K, sw);
      out += C(x, y + s * 0.3, s * 0.1, K);
    } else {
      out += P('M' + r1(x - e - w) + ',' + r1(ey) + ' q' + r1(w) + ',' + r1(-w * 1.3) + ' ' + r1(2 * w) + ',0 M' + r1(x + e - w) + ',' + r1(ey) + ' q' + r1(w) + ',' + r1(-w * 1.3) + ' ' + r1(2 * w) + ',0', null, K, sw);
      if (mode === 'calm') out += P('M' + r1(x - s * 0.2) + ',' + r1(y + s * 0.3) + ' h' + r1(s * 0.4), null, K, sw);
      else out += P('M' + r1(x - s * 0.3) + ',' + r1(y + s * 0.2) + ' q' + r1(s * 0.3) + ',' + r1(s * 0.32) + ' ' + r1(s * 0.6) + ',0', null, K, sw);
    }
    out += C(x - s * 0.55, y + s * 0.12, s * 0.13, '#fb7185', null, 0, ' opacity="0.55"') + C(x + s * 0.55, y + s * 0.12, s * 0.13, '#fb7185', null, 0, ' opacity="0.55"');
    return out;
  }
  function sun(cx, cy, r, o) {
    o = o || {};
    var fill = o.fill || '#fde047', st = o.stroke || '#f59e0b', out = '', n = o.rays === 0 ? 0 : 10;
    for (var i = 0; i < n; i++) {
      var a = i * Math.PI * 2 / n;
      out += L(cx + Math.cos(a) * (r + 5), cy + Math.sin(a) * (r + 5), cx + Math.cos(a) * (r + r * 0.45 + 6), cy + Math.sin(a) * (r + r * 0.45 + 6), st, Math.max(2.5, r * 0.12));
    }
    out += C(cx, cy, r, fill, st, 3);
    if (o.face !== false) out += face(cx, cy + r * 0.05, r * 0.7, o.face || 'smile');
    return out;
  }
  /* Mặt Trời nhô lên/lặn sau đường chân trời (chỉ nửa trên). */
  function halfSun(cx, cy, r, fill, st) {
    var out = '';
    for (var i = 1; i < 6; i++) {
      var a = Math.PI + i * Math.PI / 6;
      out += L(cx + Math.cos(a) * (r + 5), cy + Math.sin(a) * (r + 5), cx + Math.cos(a) * (r * 1.45 + 6), cy + Math.sin(a) * (r * 1.45 + 6), st, 3.5);
    }
    out += P('M' + (cx - r) + ',' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ',' + cy + 'Z', fill, st, 3);
    out += face(cx, cy - r * 0.45, r * 0.5, 'smile');
    return out;
  }
  function earth(cx, cy, r) {
    var out = C(cx, cy, r, '#38bdf8', '#0369a1', 3);
    out += E(cx - r * 0.38, cy - r * 0.38, r * 0.3, r * 0.18, '#4ade80', '#15803d', 2, -20);
    out += E(cx + r * 0.32, cy - r * 0.08, r * 0.24, r * 0.36, '#4ade80', '#15803d', 2, 15);
    out += E(cx - r * 0.28, cy + r * 0.38, r * 0.22, r * 0.16, '#4ade80', '#15803d', 2, 10);
    return out;
  }
  /* Nửa hình tròn (side 'left' | 'right'). */
  function half(cx, cy, r, side, fill, op) {
    return P('M' + r1(cx) + ',' + r1(cy - r) + ' A' + r + ' ' + r + ' 0 0 ' + (side === 'right' ? 1 : 0) + ' ' + r1(cx) + ',' + r1(cy + r) + 'Z', fill, null, 0, op != null ? ' opacity="' + op + '"' : '');
  }
  /* Nửa bị che: tấm phủ sáng nét đứt + dấu ? */
  function hiddenHalf(cx, cy, r, side) {
    var x = side === 'right' ? cx + r * 0.5 : cx - r * 0.5;
    return half(cx, cy, r - 1, side, '#f1f5f9') + P('M' + cx + ',' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 ' + (side === 'right' ? 1 : 0) + ' ' + cx + ',' + (cy + r) + 'Z', null, '#64748b', 3, ' stroke-dasharray="8 6"') +
      T(x, cy + 15, '?', '?', { size: 44, weight: 900, fill: '#f97316' });
  }
  function qBadge(x, y, r) {
    r = r || 20;
    return C(x, y, r, '#f97316', '#c2410c', 3) + T(x, y + r * 0.42, '?', '?', { size: Math.max(22, Math.round(r * 1.3)), weight: 900, fill: '#ffffff' });
  }
  /* Bạn nhỏ: chân ở (x,y), cao ~85·s. o: shirt, hair, girl, back, arms, legs, mode, bag */
  function kid(x, y, s, o) {
    o = o || {};
    var shirt = o.shirt || '#60a5fa', hair = o.hair || '#4a2c1a', skin = '#fcd9b6', out = '';
    var LG = { stand: 'M-6,-22 L-7,-3 M6,-22 L7,-3', run: 'M-5,-22 L-17,-6 M5,-22 L13,-12 L21,-4', sit: 'M-6,-22 L12,-21 L12,-3 M6,-22 L24,-21 L24,-3', jump: 'M-6,-22 L-11,-8 M6,-22 L11,-8', walk: 'M-5,-22 L-12,-3 M5,-22 L11,-3' };
    var AR = { down: 'M-12,-44 L-20,-26 M12,-44 L20,-26', out: 'M-12,-44 L-40,-50 M12,-44 L40,-50', up: 'M-12,-44 L-22,-72 M12,-44 L22,-72', wave: 'M-12,-44 L-20,-26 M12,-44 L25,-68',
      wrist: 'M-12,-44 L-14,-30 L6,-32 M12,-44 L14,-34 L3,-33', run: 'M-12,-44 L-24,-34 M12,-44 L22,-58', hold: 'M-12,-44 L-24,-36 M12,-44 L28,-46', rope: 'M-12,-44 L-26,-30 M12,-44 L26,-30', point: 'M-12,-44 L-22,-27 M12,-44 L42,-54' };
    if (o.bag) out += R(-22, -50, 16, 26, 5, o.bag, K, 2.5);
    out += P(LG[o.legs || 'stand'], null, '#1e3a8a', 6.5);
    var arms = AR[o.arms || 'down'];
    out += P(arms, null, '#c2410c', 8) + P(arms, null, skin, 5);
    out += R(-13, -50, 26, 30, 9, shirt, K, 2.5);
    if (o.bag) out += L(-9, -49, -9, -30, '#7c2d12', 2.5) + L(9, -49, 9, -30, '#7c2d12', 2.5);
    if (o.girl) out += C(-15, -72, 6, hair, K, 2) + C(15, -72, 6, hair, K, 2);
    out += C(0, -65, 15, skin, '#c2410c', 2);
    if (o.back) {
      out += P('M-15,-63 Q-16,-82 0,-81 Q16,-82 15,-63 Q14,-54 0,-53 Q-14,-54 -15,-63Z', hair, K, 2);
    } else {
      out += P('M-15,-66 Q-15,-82 0,-81 Q15,-82 15,-66 Q8,-73 0,-72 Q-8,-73 -15,-66Z', hair, K, 2);
      out += face(0, -63, 12, o.mode || 'smile');
    }
    return g(x, y, s, out);
  }
  function cloud(x, y, s, fill) {
    return g(x, y, s, P('M-26,8 Q-34,8 -32,0 Q-32,-10 -20,-9 Q-16,-22 -2,-18 Q8,-26 18,-14 Q32,-14 30,-2 Q34,8 24,8Z', fill || '#ffffff', '#94a3b8', 2.5));
  }
  function tree(x, y, s, crown) {
    return g(x, y, s, R(-4, -22, 8, 22, 2, '#a16207', '#713f12', 2) + C(0, -32, 15, crown || '#4ade80', '#15803d', 2.5) + C(-9, -26, 9, crown || '#4ade80', '#15803d', 2.5) + C(9, -26, 9, crown || '#4ade80', '#15803d', 2.5));
  }
  function pine(x, y, s, snow) {
    var out = R(-3, -10, 6, 10, 1, '#92400e', '#713f12', 2) + P('M0,-48 L-14,-26 L-8,-26 L-18,-10 L18,-10 L8,-26 L14,-26Z', '#16a34a', '#14532d', 2.5);
    if (snow) out += P('M0,-48 L-7,-37 Q0,-33 7,-37Z M-11,-26 Q0,-21 11,-26 L8,-26 Q0,-23 -8,-26Z', '#ffffff', '#94a3b8', 1.5);
    return g(x, y, s, out);
  }
  function house(x, y, s, roof, wall) {
    return g(x, y, s, R(-16, -22, 32, 22, 2, wall || '#fef3c7', '#92400e', 2.5) + P('M-21,-21 L0,-38 L21,-21Z', roof || '#ef4444', '#991b1b', 2.5) + R(-5, -13, 10, 13, 2, '#a16207', '#713f12', 2) + R(7, -17, 6, 6, 1, '#bae6fd', '#0369a1', 1.5));
  }
  function mountain(x, y, w, h, o) {
    o = o || {};
    var out = P('M' + (x - w / 2) + ',' + y + ' L' + x + ',' + (y - h) + ' L' + (x + w / 2) + ',' + y + 'Z', o.fill || '#a8a29e', o.stroke || '#57534e', 3);
    if (o.snow) {
      var k = 0.28, sx = w / 2 * k, sy = y - h + h * k;
      out += P('M' + x + ',' + (y - h) + ' L' + r1(x - sx) + ',' + r1(sy) + ' L' + r1(x - sx / 3) + ',' + r1(sy - 5) + ' L' + r1(x + sx / 4) + ',' + r1(sy + 2) + ' L' + r1(x + sx) + ',' + r1(sy) + 'Z', '#ffffff', '#94a3b8', 2);
    }
    return out;
  }
  function heart(cx, cy, s, fill, mode) {
    var out = P('M0,22 C-34,2 -30,-24 -12,-24 C-4,-24 0,-18 0,-12 C0,-18 4,-24 12,-24 C30,-24 34,2 0,22Z', fill || '#ef4444', '#991b1b', 3);
    if (mode) out += face(0, -5, 9, mode);
    return g(cx, cy, s, out);
  }
  function palm(x, y, s) {
    return g(x, y, s, P('M0,0 Q-4,-30 6,-56', null, '#92400e', 7) + P('M6,-56 Q-14,-66 -30,-50 Q-12,-58 6,-56 Q-4,-74 -20,-80 Q2,-76 6,-56 Q18,-76 34,-72 Q16,-66 6,-56 Q26,-62 36,-44 Q20,-56 6,-56Z', '#22c55e', '#15803d', 2.5) +
      C(2, -54, 4, '#92400e', '#713f12', 1.5) + C(10, -53, 4, '#92400e', '#713f12', 1.5));
  }
  function penguin(x, y, s) {
    return g(x, y, s, E(0, -22, 15, 22, '#1e293b', K, 2) + E(0, -18, 10, 16, '#ffffff') + C(0, -42, 12, '#1e293b') + E(0, -40, 8, 7, '#ffffff') +
      C(-3, -42, 1.8, K) + C(3, -42, 1.8, K) + P('M-3,-37 L0,-33 L3,-37Z', '#f97316', '#c2410c', 1.2) + E(-6, -1, 6, 3, '#f97316', '#c2410c', 1.5) + E(6, -1, 6, 3, '#f97316', '#c2410c', 1.5) +
      P('M-14,-28 Q-22,-18 -16,-10', null, '#1e293b', 5) + P('M14,-28 Q22,-18 16,-10', null, '#1e293b', 5) + C(-7, -36, 2, '#fb7185', null, 0, ' opacity="0.6"') + C(7, -36, 2, '#fb7185', null, 0, ' opacity="0.6"'));
  }
  function snowflake(x, y, s, col) {
    var out = '';
    for (var i = 0; i < 3; i++) out += '<g transform="rotate(' + (i * 60) + ')">' + L(0, -10, 0, 10, col || '#7dd3fc', 2.5) + L(-3, -7, 0, -4, col || '#7dd3fc', 2) + L(3, -7, 0, -4, col || '#7dd3fc', 2) + L(-3, 7, 0, 4, col || '#7dd3fc', 2) + L(3, 7, 0, 4, col || '#7dd3fc', 2) + '</g>';
    return g(x, y, s, out);
  }
  function stars(list) {
    var out = '';
    for (var i = 0; i < list.length; i++) {
      var x = list[i][0], y = list[i][1], k = list[i][2] || 6;
      out += P('M' + x + ',' + (y - k) + ' L' + r1(x + k * 0.3) + ',' + r1(y - k * 0.3) + ' L' + (x + k) + ',' + y + ' L' + r1(x + k * 0.3) + ',' + r1(y + k * 0.3) + ' L' + x + ',' + (y + k) + ' L' + r1(x - k * 0.3) + ',' + r1(y + k * 0.3) + ' L' + (x - k) + ',' + y + ' L' + r1(x - k * 0.3) + ',' + r1(y - k * 0.3) + 'Z', '#fde047', '#ca8a04', 1.2);
    }
    return out;
  }
  function moon(x, y, r) {
    return P('M' + x + ',' + (y - r) + ' A' + r + ' ' + r + ' 0 1 0 ' + (x + r * 0.9) + ',' + (y + r * 0.45) + ' A' + (r * 0.8) + ' ' + (r * 0.8) + ' 0 0 1 ' + x + ',' + (y - r) + 'Z', '#fef08a', '#ca8a04', 2.5);
  }
  /* Thân người (sơ đồ): tâm ngực (cx,cy), cao ~170·s. */
  function body(cx, cy, s, fill) {
    var f = fill || '#fde7d3', st = '#c2410c';
    return g(cx, cy, s, C(0, -62, 18, f, st, 2.5) + R(-8, -46, 16, 10, 3, f, st, 2.5) +
      P('M-30,-38 Q0,-44 30,-38 L28,30 Q0,36 -28,30Z', f, st, 2.5) +
      P('M-30,-34 L-46,20 L-38,22 L-24,-14 M30,-34 L46,20 L38,22 L24,-14', f, st, 2.5) +
      P('M-26,28 L-24,100 L-10,100 L-4,34 M26,28 L24,100 L10,100 L4,34', f, st, 2.5) + face(0, -60, 13, 'smile'));
  }
  /* Ruột (cuộn ống hồng). */
  function gut(cx, cy, s) {
    return g(cx, cy, s, P('M-34,-30 Q-40,-40 -26,-42 L26,-42 Q40,-40 34,-28 L34,26 Q34,38 22,36 L-24,36 Q-36,34 -34,22Z', '#fbcfe8', '#be185d', 6) +
      P('M-20,-24 Q-24,-8 -10,-12 Q4,-16 0,-2 Q-6,12 8,8 Q22,4 18,20 Q12,28 -2,22 Q-16,16 -20,26', null, '#be185d', 6) +
      P('M-20,-24 Q-24,-8 -10,-12 Q4,-16 0,-2 Q-6,12 8,8 Q22,4 18,20 Q12,28 -2,22 Q-16,16 -20,26', null, '#f9a8d4', 3));
  }
  function waves(x1, x2, y, col, amp) {
    var d = 'M' + x1 + ',' + y, k = amp || 5;
    for (var x = x1; x < x2; x += 20) d += ' q5,' + (-k) + ' 10,0 q5,' + k + ' 10,0';
    return P(d, null, col || '#ffffff', 2.5);
  }
  function ship(x, y, s) {
    return g(x, y, s, P('M-30,-10 L30,-10 L22,4 L-22,4Z', '#ef4444', '#991b1b', 2.5) + R(-14, -26, 22, 16, 2, '#ffffff', '#475569', 2.5) + R(-6, -36, 7, 10, 1, '#fbbf24', '#b45309', 2) + C(-7, -19, 3, '#7dd3fc', '#0369a1', 1.5) + C(2, -19, 3, '#7dd3fc', '#0369a1', 1.5));
  }
  function rice(x, y, s) {
    return g(x, y, s, P('M0,0 L0,-16 M0,-8 L-6,-16 M0,-8 L6,-16', null, '#16a34a', 2.5));
  }
  /* Hoa gió nhỏ: chỉ ghi chữ B (Bắc) trên đầu mũi tên. */
  function northRose(x, y, r) {
    return C(x, y, r, '#ffffff', '#475569', 2.5) + P('M' + x + ',' + (y - r + 4) + ' L' + (x + 7) + ',' + y + ' L' + x + ',' + (y + r - 4) + ' L' + (x - 7) + ',' + y + 'Z', '#cbd5e1', '#475569', 2) +
      P('M' + x + ',' + (y - r + 4) + ' L' + (x + 7) + ',' + y + ' L' + (x - 7) + ',' + y + 'Z', '#ef4444', '#991b1b', 2) + L(x - r + 6, y, x + r - 6, y, '#94a3b8', 2);
  }

  /* ===================== s3-day-night ===================== */
  A['s3-dn-spin-de1'] = {
    svg: card(
      kid(62, 205, 1.3, { shirt: '#34d399', arms: 'wave' }) + T(62, 58, 'Nam', 'Nam', { size: 24, weight: 800, fill: K }) +
      C(110, 120, 5, '#ffffff', '#94a3b8', 2) + C(122, 104, 8, '#ffffff', '#94a3b8', 2) +
      E(250, 98, 122, 84, '#ffffff', '#94a3b8', 3) +
      earth(250, 102, 30) +
      E(250, 102, 92, 46, null, '#f59e0b', 3) + P('M' + 342 + ',' + 98 + ' l-6,12 l10,-2Z', '#f59e0b', '#f59e0b', 2) +
      P('M206,60 l12,-4 l-4,12Z', '#f59e0b', '#f59e0b', 2) +
      sun(176, 66, 17, { face: 'smile' }) +
      qBadge(374, 196, 18), 220),
    vi: 'Bong bóng ý nghĩ của Nam: Mặt Trời bay vòng quanh Trái Đất.',
    en: 'Nam\'s thought bubble: the Sun flying in a circle around Earth.'
  };
  A['s3-dn-spin-de2'] = {
    svg: card(
      R(0, 0, 400, 150, 16, '#fef3c7') +
      halfSun(318, 150, 40, '#fb923c', '#ea580c') +
      P('M0,150 Q60,120 130,148 Q200,125 260,150Z', '#86efac', '#16a34a', 2.5) +
      R(0, 148, 400, 72, 0, '#bbf7d0') + L(0, 150, 400, 150, '#16a34a', 3) +
      P('M60,220 Q140,180 250,152 L290,152 Q200,186 170,220Z', '#e7d3b0', '#a16207', 2.5) +
      tree(30, 168, 1.1) + house(370, 178, 1.1) +
      kid(150, 205, 1.25, { shirt: '#f472b6', girl: true, legs: 'walk', bag: '#3b82f6' }) +
      T(300, 40, 'Mặt Trời mọc', 'Sunrise', { size: 22, weight: 800, fill: K }) +
      qBadge(372, 96, 20), 220),
    vi: 'Bạn nhỏ đeo cặp đi học sáng sớm, Mặt Trời đang nhô lên sau đồi.',
    en: 'A child walks to school early; the Sun is rising behind the hills.'
  };
  A['s3-dn-time-de1'] = {
    svg: card(
      T(120, 30, 'Quay 1 vòng', 'One full spin', { size: 22, weight: 800, fill: K }) +
      L(112, 66, 128, 196, '#475569', 3) +
      earth(120, 131, 58) +
      P('M64,138 Q120,172 176,138', null, '#f97316', 4, ' stroke-dasharray="2 0"') + P('M176,138 l-14,-1 l8,12Z', '#f97316', '#f97316', 2) +
      C(300, 120, 66, '#ffffff', '#334155', 5) + C(300, 120, 58, '#fef9c3', null) +
      L(300, 66, 300, 74, '#334155', 3) + L(354, 120, 346, 120, '#334155', 3) + L(300, 174, 300, 166, '#334155', 3) + L(246, 120, 254, 120, '#334155', 3) +
      L(300, 120, 300, 82, '#334155', 4) + L(300, 120, 328, 120, '#334155', 5) + C(300, 120, 5, '#334155') +
      R(292, 182, 16, 10, 2, '#334155') +
      qBadge(370, 52, 22), 220),
    vi: 'Trái Đất tự quay quanh trục, bên cạnh là chiếc đồng hồ có dấu hỏi.',
    en: 'Earth spinning on its axis, next to a clock with a question mark.'
  };
  A['s3-dn-time-de2'] = {
    svg: card(
      sun(58, 110, 36) +
      arr(110, 70, 182, 70, '#f59e0b', 4) + arr(110, 110, 170, 110, '#f59e0b', 4) + arr(110, 150, 182, 150, '#f59e0b', 4) +
      earth(265, 110, 90) + half(265, 110, 90, 'left', '#fde047', 0.35) +
      hiddenHalf(265, 110, 90, 'right'), 220),
    vi: 'Mặt Trời bên trái chiếu nắng vào nửa trái Trái Đất; nửa phải bị che, có dấu hỏi.',
    en: 'The Sun on the left lights Earth\'s left half; the right half is covered with a question mark.'
  };
  var DN = { cx: 262, cy: 112, r: 86 };
  var DNP = [[218, 100], [304, 96], [300, 160]];
  function flashScene(cx, cy, r, sc) {
    var fx = cx - r - 120 * sc;
    return P('M' + r1(fx + 92 * sc) + ',' + r1(cy - 14 * sc) + ' L' + r1(cx) + ',' + r1(cy - r) + ' L' + r1(cx) + ',' + r1(cy + r) + ' L' + r1(fx + 92 * sc) + ',' + r1(cy + 14 * sc) + 'Z', '#fef08a', null, 0, ' opacity="0.7"') +
      g(fx, cy, sc, R(0, -12, 70, 24, 6, '#3b82f6', '#1e3a8a', 3) + P('M70,-12 L92,-22 L92,22 L70,12Z', '#93c5fd', '#1e3a8a', 3) + R(26, -18, 14, 6, 2, '#f97316', '#9a3412', 2)) +
      earth(cx, cy, r) + half(cx, cy, r, 'left', '#fef08a', 0.5) + half(cx, cy, r, 'right', '#1e293b', 0.6);
  }
  A['s3-dn-apply-de1'] = {
    svg: card(
      flashScene(DN.cx, DN.cy, DN.r, 1) +
      C(DNP[0][0], DNP[0][1], 16, '#ffffff', K, 3) + T(DNP[0][0], DNP[0][1] + 8, '1', '1', { size: 22, weight: 900, fill: K }) +
      C(DNP[1][0], DNP[1][1], 16, '#ffffff', K, 3) + T(DNP[1][0], DNP[1][1] + 8, '2', '2', { size: 22, weight: 900, fill: K }) +
      C(DNP[2][0], DNP[2][1], 16, '#ffffff', K, 3) + T(DNP[2][0], DNP[2][1] + 8, '3', '3', { size: 22, weight: 900, fill: K }), 220),
    vi: 'Đèn pin chiếu vào quả địa cầu nửa sáng nửa tối, có ba điểm số 1, 2, 3.',
    en: 'A flashlight shines on a globe, half lit, half dark, with points numbered 1, 2, 3.'
  };
  function dnPick(i) {
    var sc = 0.62, cx = 128, cy = 70, r = DN.r * sc, out = flashScene(cx, cy, r, sc);
    for (var j = 0; j < 3; j++) {
      var x = cx + (DNP[j][0] - DN.cx) * sc, y = cy + (DNP[j][1] - DN.cy) * sc;
      if (j === i) out += C(x, y, 15, 'none', '#ef4444', 4) + C(x, y, 7, '#ef4444', '#ffffff', 2.5);
      else out += C(x, y, 5, '#ffffff', '#64748b', 2);
    }
    return small(out);
  }
  A['s3-dn-apply-de1:A'] = { svg: dnPick(2), vi: 'Quả địa cầu, vòng đỏ khoanh điểm ở phía dưới bên phải.', en: 'The globe with a red ring around the lower right point.' };
  A['s3-dn-apply-de1:B'] = { svg: dnPick(0), vi: 'Quả địa cầu, vòng đỏ khoanh điểm ở nửa phía đèn pin.', en: 'The globe with a red ring around the point on the flashlight side.' };
  A['s3-dn-apply-de1:C'] = { svg: dnPick(1), vi: 'Quả địa cầu, vòng đỏ khoanh điểm ở giữa nửa bên phải.', en: 'The globe with a red ring around the point in the middle of the right half.' };
  A['s3-dn-apply-de2'] = {
    svg: card(
      earth(215, 120, 86) + half(215, 120, 86, 'left', '#0f172a', 0.65) +
      moon(178, 70, 13) + stars([[150, 92, 5], [196, 104, 4], [160, 184, 4]]) +
      g(178, 140, 1, R(-30, 2, 58, 12, 4, '#a16207', '#713f12', 2) + R(-32, -6, 16, 10, 4, '#ffffff', '#64748b', 2) + C(-20, -8, 9, '#fcd9b6', '#c2410c', 2) + face(-20, -8, 7, 'sleep') + R(-12, -6, 40, 10, 4, '#f472b6', '#9d174d', 2)) +
      hiddenHalf(215, 120, 86, 'right') +
      T(66, 46, 'Việt Nam', 'Vietnam', { size: 22, weight: 800, fill: K }) + arr(84, 78, 140, 132, '#475569', 3, 10), 220),
    vi: 'Nửa trái Trái Đất là Việt Nam trời tối, bé đang ngủ; nửa phải bị che, có dấu hỏi.',
    en: 'Earth\'s dark left half is Vietnam, a child asleep; the right half is hidden by a question mark.'
  };

  /* ===================== s3-climate-zones ===================== */
  function equator(cx, cy, r, col) { return P('M' + (cx - r) + ',' + cy + ' Q' + cx + ',' + (cy + r * 0.28) + ' ' + (cx + r) + ',' + cy, null, col || '#dc2626', 5); }
  A['s3-cz-map-de1'] = {
    svg: card(earth(170, 112, 90) + equator(170, 112, 90) + arr(326, 70, 264, 116, '#475569', 4) + qBadge(342, 52, 24), 220),
    vi: 'Quả địa cầu có một đường đỏ nằm ngang chia đôi, mũi tên chỉ vào có dấu hỏi.',
    en: 'A globe split in half by a red line across the middle, with an arrow and a question mark.'
  };
  A['s3-cz-map-de2'] = {
    svg: card(earth(150, 112, 90) + equator(150, 112, 90) +
      C(182, 96, 7, '#facc15', '#a16207', 3) +
      T(318, 52, 'Việt Nam', 'Vietnam', { size: 22, weight: 800, fill: K }) + L(268, 72, 190, 94, '#475569', 3) +
      T(318, 150, 'Xích đạo', 'Equator', { size: 22, weight: 800, fill: '#dc2626' }) + L(268, 140, 236, 116, '#dc2626', 3), 220),
    vi: 'Quả địa cầu có đường Xích đạo đỏ; chấm vàng Việt Nam ở ngay phía trên.',
    en: 'A globe with the red Equator; a yellow dot for Vietnam sits just above it.'
  };
  function caps(cx, cy, r) {
    var h = r * 0.72, w = Math.sqrt(r * r - h * h);
    return P('M' + r1(cx - w) + ',' + r1(cy - h) + ' A' + r + ' ' + r + ' 0 0 1 ' + r1(cx + w) + ',' + r1(cy - h) + 'Z', '#f0f9ff', '#7dd3fc', 2.5) +
      P('M' + r1(cx - w) + ',' + r1(cy + h) + ' A' + r + ' ' + r + ' 0 0 0 ' + r1(cx + w) + ',' + r1(cy + h) + 'Z', '#f0f9ff', '#7dd3fc', 2.5);
  }
  A['s3-cz-zones-de1'] = {
    svg: card(earth(170, 112, 92) + caps(170, 112, 92) + arr(318, 96, 206, 34, '#475569', 4) + arr(318, 128, 206, 190, '#475569', 4) + qBadge(340, 112, 24), 220),
    vi: 'Quả địa cầu có hai chỏm trắng ở hai đầu, mũi tên chỉ vào kèm dấu hỏi.',
    en: 'A globe with white caps at both ends; arrows point to them with a question mark.'
  };
  A['s3-cz-zones-de2'] = {
    svg: card(
      '<clipPath id="tnxh3-czz2"><circle cx="200" cy="112" r="92"/></clipPath>' +
      '<g clip-path="url(#tnxh3-czz2)">' + R(100, 0, 200, 220, 0, '#e0f2fe') + R(100, 46, 200, 132, 0, '#86efac') + R(100, 86, 200, 52, 0, '#fdba74') + '</g>' +
      C(200, 112, 92, null, '#0369a1', 3) + L(108, 86, 292, 86, '#c2410c', 2) + L(108, 138, 292, 138, '#c2410c', 2) +
      snowflake(200, 112, 1.3, '#0284c7') + T(232, 124, '?', '?', { size: 30, weight: 900, fill: '#dc2626' }) +
      T(52, 40, 'Đới lạnh', 'Cold zone', { size: 22, weight: 800, fill: '#0369a1' }) + L(96, 40, 160, 36, '#0369a1', 2.5) +
      T(52, 118, 'Đới nóng', 'Hot zone', { size: 22, weight: 800, fill: '#c2410c' }) + L(106, 112, 130, 112, '#c2410c', 2.5) +
      T(350, 68, 'Ôn hoà', 'Temperate', { size: 22, weight: 800, fill: '#15803d' }) + L(304, 70, 268, 70, '#15803d', 2.5), 220),
    vi: 'Quả địa cầu tô ba đới khí hậu; Nam đặt bông tuyết có dấu hỏi lên dải đới nóng.',
    en: 'A globe coloured in three climate zones; Nam puts a snowflake with a question mark on the hot zone.'
  };
  A['s3-cz-apply-de1'] = {
    svg: card(
      R(32, 120, 150, 84, 10, '#f97316', '#9a3412', 3) + R(44, 130, 126, 64, 6, '#fed7aa', '#9a3412', 2) +
      P('M32,120 L50,64 L200,64 L182,120Z', '#fb923c', '#9a3412', 3) + R(92, 54, 46, 12, 5, '#9a3412') +
      R(222, 26, 158, 160, 10, '#ffffff', '#475569', 3) + R(232, 36, 138, 140, 4, '#bfdbfe') +
      mountain(300, 150, 120, 84, { fill: '#e2e8f0', stroke: '#64748b', snow: true }) + R(232, 140, 138, 36, 0, '#ffffff') + L(232, 140, 370, 140, '#cbd5e1', 2) +
      pine(254, 160, 0.9, true) + pine(350, 164, 0.8, true) +
      snowflake(256, 56, 0.6, '#ffffff') + snowflake(346, 62, 0.7, '#ffffff') + snowflake(306, 46, 0.5, '#ffffff') +
      qBadge(107, 160, 22), 220),
    vi: 'Chiếc va li đang mở bên cạnh bức ảnh núi tuyết, cây phủ tuyết.',
    en: 'An open suitcase next to a picture of snowy mountains and snowy trees.'
  };
  A['s3-cz-apply-de1:A'] = {
    svg: small(
      P('M30,30 L48,24 Q58,36 68,24 L86,30 L84,46 L82,46 L82,110 L34,110 L34,46 L32,46Z', '#fde047', '#a16207', 3) +
      P('M114,50 L174,50 L176,108 L150,108 L144,74 L138,108 L112,108Z', '#38bdf8', '#0369a1', 3) + sun(166, 22, 10, { face: false })),
    vi: 'Áo ba lỗ mỏng màu vàng và quần đùi xanh.', en: 'A thin yellow tank top and blue shorts.'
  };
  A['s3-cz-apply-de1:B'] = {
    svg: small(
      P('M40,36 Q60,28 80,36 L104,62 L94,72 L84,62 L84,122 L36,122 L36,62 L26,72 L16,62Z', '#ef4444', '#991b1b', 3) +
      L(60, 38, 60, 122, '#991b1b', 2.5) + L(38, 60, 82, 60, '#fca5a5', 3) + L(38, 84, 82, 84, '#fca5a5', 3) + L(38, 106, 82, 106, '#fca5a5', 3) +
      P('M126,50 Q150,10 174,50Z', '#a78bfa', '#5b21b6', 3) + R(122, 46, 56, 12, 5, '#ddd6fe', '#5b21b6', 2.5) + C(150, 20, 7, '#ffffff', '#5b21b6', 2.5) +
      P('M120,82 Q150,94 180,82 L180,94 Q150,106 120,94Z', '#22c55e', '#15803d', 3) + P('M160,98 L156,128 L170,128 L172,96Z', '#22c55e', '#15803d', 3)),
    vi: 'Áo phao dày màu đỏ, mũ len tím và khăn quàng cổ xanh.', en: 'A thick red puffer coat, a purple wool hat and a green scarf.'
  };
  A['s3-cz-apply-de1:C'] = {
    svg: small(
      C(64, 74, 40, '#f472b6', '#9d174d', 3) + C(64, 74, 18, '#f8fafc', '#9d174d', 3) + P('M40,44 L48,54 M88,44 L80,54 M40,104 L48,94 M88,104 L80,94', null, '#ffffff', 7) +
      C(140, 72, 16, '#7dd3fc', '#0369a1', 3) + C(176, 72, 16, '#7dd3fc', '#0369a1', 3) + L(156, 72, 160, 72, '#0369a1', 4) + P('M124,72 Q114,60 124,50 M192,72 Q200,60 192,50', null, '#0369a1', 3)),
    vi: 'Phao bơi hồng và kính bơi xanh.', en: 'A pink swim ring and blue swimming goggles.'
  };
  A['s3-cz-apply-de2'] = {
    svg: card(
      sun(44, 96, 26) +
      arr(84, 62, 254, 62, '#f59e0b', 4) + arr(84, 125, 220, 125, '#f59e0b', 4) + arr(84, 96, 228, 96, '#fbbf24', 3) +
      earth(300, 125, 75) + equator(300, 125, 75) + C(300, 50, 5, '#dc2626', '#ffffff', 2) +
      T(300, 22, 'Cực Bắc', 'North Pole', { size: 22, weight: 800, fill: K }) +
      T(150, 160, 'Xích đạo', 'Equator', { size: 22, weight: 800, fill: '#dc2626' }), 220),
    vi: 'Tia nắng song song: chiếu thẳng vào Xích đạo, chiếu xiên vào gần Cực Bắc.',
    en: 'Parallel sun rays hit the Equator straight on and hit near the North Pole at a slant.'
  };
  /* Cảnh cho đáp án đới khí hậu và thẻ địa hình */
  A['s3-cz-zones-de1:A'] = {
    svg: small(R(0, 0, 200, 80, 14, '#bae6fd') + R(0, 70, 200, 28, 0, '#38bdf8') + waves(0, 200, 78, '#ffffff', 3) + R(0, 96, 200, 44, 0, '#fde68a') + P('M0,96 L200,96', null, '#f59e0b', 2) +
      sun(166, 30, 14, { face: 'smile' }) + palm(52, 126, 1) + palm(100, 130, 0.8) + E(146, 120, 14, 5, '#fb7185', '#be123c', 2)),
    vi: 'Bãi biển nắng vàng có hàng dừa xanh.', en: 'A sunny beach with green palm trees.'
  };
  A['s3-cz-zones-de1:B'] = {
    svg: small(R(0, 0, 200, 140, 14, '#fef3c7') + R(0, 108, 200, 32, 0, '#d9f99d') + L(0, 108, 200, 108, '#65a30d', 2) +
      tree(40, 120, 1.25, '#fb923c') + tree(100, 116, 1.45, '#facc15') + tree(160, 120, 1.25, '#f97316') +
      E(70, 128, 5, 3, '#f97316', '#c2410c', 1.5, 30) + E(130, 126, 5, 3, '#facc15', '#a16207', 1.5, -20) + E(186, 130, 5, 3, '#fb923c', '#c2410c', 1.5, 10)),
    vi: 'Khu rừng cây lá vàng cam, lá rơi trên cỏ.', en: 'A wood of orange and yellow leaves falling on the grass.'
  };
  A['s3-cz-zones-de1:C'] = {
    svg: small(R(0, 0, 200, 140, 14, '#dbeafe') + P('M0,104 Q100,92 200,104 L200,140 L0,140Z', '#ffffff', '#93c5fd', 2) +
      P('M18,106 L40,50 L62,62 L80,106Z', '#e0f2fe', '#38bdf8', 3) + P('M40,50 L48,78 L62,62', null, '#7dd3fc', 2) +
      penguin(130, 118, 1.1) + penguin(170, 116, 0.75) +
      snowflake(100, 26, 0.6, '#60a5fa') + snowflake(160, 20, 0.5, '#60a5fa') + snowflake(30, 24, 0.5, '#60a5fa') + snowflake(186, 56, 0.45, '#60a5fa')),
    vi: 'Tảng băng, tuyết rơi và chim cánh cụt.', en: 'An iceberg, falling snow and penguins.'
  };

  /* ===================== s3-landforms ===================== */
  function peak(cl) {
    return R(0, 0, 200, 140, 14, '#e0f2fe') + R(0, 112, 200, 28, 0, '#bbf7d0') +
      mountain(100, 124, 150, 112, { fill: '#a8a29e', stroke: '#57534e', snow: true }) + mountain(40, 124, 80, 54, { fill: '#86efac', stroke: '#15803d' }) +
      (cl ? cloud(150, 38, 0.8) + cloud(52, 30, 0.6) : '');
  }
  function plain(withRiver) {
    var out = R(0, 0, 200, 60, 14, '#e0f2fe') + R(0, 58, 200, 82, 0, '#86efac') + L(0, 60, 200, 60, '#15803d', 2.5);
    for (var y = 74; y < 140; y += 14) for (var x = 8; x < 200; x += 18) out += rice(x + (y % 28 ? 6 : 0), y, 0.9);
    if (withRiver) out += P('M150,60 Q130,90 160,110 Q190,128 170,140', null, '#38bdf8', 10);
    return out + sun(170, 28, 12, { face: 'smile' }) + cloud(50, 30, 0.6);
  }
  function hillPic() {
    return R(0, 0, 200, 140, 14, '#e0f2fe') + R(0, 110, 200, 30, 0, '#bbf7d0') +
      P('M20,118 Q20,48 100,46 Q180,48 180,118Z', '#4ade80', '#15803d', 3) + tree(70, 76, 0.5) + tree(126, 74, 0.5) + tree(100, 60, 0.5) + cloud(170, 26, 0.6);
  }
  A['s3-lf-land-de1'] = {
    svg: card(
      P('M90,40 L160,56 L230,40 L300,56 L300,190 L230,174 L160,190 L90,174Z', '#fef9c3', '#a16207', 3) +
      L(160, 56, 160, 190, '#ca8a04', 2.5) + L(230, 40, 230, 174, '#ca8a04', 2.5) +
      P('M100,150 Q130,120 150,140', null, '#38bdf8', 5) + P('M240,80 l10,-16 l10,16Z', '#a8a29e', '#57534e', 2) + C(118, 76, 8, '#86efac', '#15803d', 2) +
      qBadge(195, 115, 30) +
      g(318, 150, 1, C(0, 0, 18, '#e0f2fe', '#334155', 4) + L(13, 13, 30, 30, '#334155', 7)), 220),
    vi: 'Tấm bản đồ gấp, ở giữa có dấu hỏi to, bên cạnh là kính lúp.',
    en: 'A folded map with a big question mark and a magnifying glass.'
  };
  A['s3-lf-land-de1:A'] = { svg: small(peak(true)), vi: 'Ngọn núi cao đỉnh nhọn có mây.', en: 'A tall pointed mountain with clouds.' };
  A['s3-lf-land-de1:B'] = { svg: small(plain(false)), vi: 'Cánh đồng lúa xanh rộng và phẳng.', en: 'A wide, flat green rice field.' };
  A['s3-lf-land-de1:C'] = { svg: small(hillPic()), vi: 'Quả đồi tròn, sườn thoải, có vài cây.', en: 'A round hill with gentle slopes and a few trees.' };
  A['s3-lf-land-de2'] = {
    svg: card(
      R(0, 0, 400, 80, 16, '#e0f2fe') + mountain(60, 82, 100, 34, { fill: '#cbd5e1', stroke: '#94a3b8' }) + mountain(340, 82, 120, 30, { fill: '#cbd5e1', stroke: '#94a3b8' }) +
      R(0, 80, 400, 140, 0, '#d6a671') + L(0, 80, 400, 80, '#92400e', 2.5) +
      L(0, 120, 400, 120, '#b45309', 2, ' stroke-dasharray="10 8"') + L(0, 165, 400, 165, '#b45309', 2, ' stroke-dasharray="10 8"') +
      P('M180,80 Q150,120 220,150 Q290,180 250,220', null, '#0284c7', 20) + P('M180,80 Q150,120 220,150 Q290,180 250,220', null, '#38bdf8', 14) +
      sun(340, 36, 16) + cloud(140, 36, 0.8) + house(40, 112, 0.9) +
      g(110, 200, 1, R(-4, -60, 8, 60, 2, '#a16207', '#713f12', 2)) + qBadge(110, 136, 26), 220),
    vi: 'Vùng đồng bằng rộng, đất nâu, có dòng sông chảy qua; cắm biển dấu hỏi.',
    en: 'A wide plain of brown soil with a river running through and a question-mark sign.'
  };
  function drop(cx, cy, s, inner) {
    return g(cx, cy, s, P('M0,-60 Q-44,-4 -40,22 Q-36,52 0,52 Q36,52 40,22 Q44,-4 0,-60Z', '#7dd3fc', '#0369a1', 3) + E(-16, 4, 7, 14, '#ffffff', null, 0, 20) + face(0, 18, 18, 'smile') + (inner || ''));
  }
  A['s3-lf-water-de1'] = {
    svg: card(
      drop(150, 125, 1.4) + P('M200,140 L246,112', null, '#0369a1', 6) +
      R(236, 40, 130, 84, 10, '#ffffff', '#475569', 3) + T(301, 100, '?', '?', { size: 56, weight: 900, fill: '#f97316' }) + C(246, 112, 6, '#7dd3fc', '#0369a1', 2.5), 220),
    vi: 'Giọt nước tươi cười cầm tấm bảng có dấu hỏi.',
    en: 'A smiling water drop holding a sign with a question mark.'
  };
  function riverPic(village) {
    var out = R(0, 0, 200, 140, 14, '#bbf7d0') + R(0, 0, 200, 34, 14, '#e0f2fe') + L(0, 34, 200, 34, '#15803d', 2) +
      P('M60,34 Q20,60 80,80 Q150,100 110,140', null, '#0284c7', 18) + P('M60,34 Q20,60 80,80 Q150,100 110,140', null, '#38bdf8', 12);
    if (village) out += house(150, 64, 0.8) + house(176, 76, 0.7, '#f97316') + tree(30, 112, 0.7) + rice(150, 120, 1) + rice(166, 126, 1) + rice(182, 120, 1);
    else out += tree(160, 70, 0.8) + tree(30, 120, 0.7) + tree(176, 124, 0.6);
    return out;
  }
  A['s3-lf-water-de1:A'] = { svg: small(riverPic(true)), vi: 'Dòng sông xanh uốn lượn qua nhà cửa và ruộng lúa.', en: 'A blue river winding past houses and rice fields.' };
  A['s3-lf-water-de1:B'] = {
    svg: small(R(0, 0, 200, 140, 14, '#bbf7d0') + E(100, 74, 62, 34, '#38bdf8', '#0369a1', 3) + E(84, 66, 18, 5, '#bae6fd') +
      tree(26, 86, 0.8) + tree(172, 86, 0.8) + tree(100, 40, 0.7) + tree(60, 134, 0.7) + tree(140, 134, 0.7) + tree(40, 40, 0.6) + tree(160, 40, 0.6)),
    vi: 'Mặt hồ tròn yên ả, cây xanh mọc kín quanh bờ.', en: 'A calm round lake with trees all around its shore.'
  };
  function seaPic(withShip) {
    return R(0, 0, 200, 140, 14, '#e0f2fe') + R(0, 50, 200, 90, 0, '#0ea5e9') + L(0, 50, 200, 50, '#0369a1', 2) +
      waves(0, 200, 74, '#ffffff', 5) + waves(10, 200, 98, '#ffffff', 5) + waves(0, 200, 122, '#ffffff', 5) +
      (withShip ? ship(120, 52, 1) : '') + cloud(40, 26, 0.6) + sun(170, 22, 10, { face: false });
  }
  A['s3-lf-water-de1:C'] = { svg: small(seaPic(true)), vi: 'Biển rộng mênh mông có sóng bạc đầu và con tàu.', en: 'A vast sea with white-capped waves and a ship.' };
  A['s3-lf-water-de2'] = {
    svg: card(
      R(0, 0, 400, 70, 16, '#e0f2fe') + R(0, 68, 400, 70, 0, '#0ea5e9') + waves(0, 400, 92, '#ffffff', 5) + waves(10, 400, 116, '#ffffff', 5) +
      P('M0,138 Q100,126 200,136 Q300,146 400,132 L400,220 L0,220Z', '#fde68a', '#f59e0b', 2.5) +
      sun(350, 34, 16) + cloud(80, 34, 0.8) + palm(46, 212, 1.1) +
      kid(220, 210, 1.15, { shirt: '#f97316', arms: 'hold' }) + g(258, 157, 1, P('M-8,-12 L8,-12 L6,10 L-6,10Z', '#e0f2fe', '#475569', 2.5) + R(-6, -2, 12, 11, 0, '#38bdf8')) +
      T(170, 140, 'Bi', 'Bi', { size: 24, weight: 800, fill: K }) + qBadge(316, 140, 22), 220),
    vi: 'Bãi biển có sóng vỗ, bạn Bi cầm cốc múc nước biển.',
    en: 'A beach with waves; Bi holds a cup of seawater.'
  };
  A['s3-lf-land-game1:1'] = { svg: small(peak(false) + cloud(150, 34, 0.7)), vi: 'Ngọn núi cao đỉnh phủ tuyết.', en: 'A tall mountain with a snowy top.' };
  A['s3-lf-land-game1:2'] = { svg: small(plain(false)), vi: 'Cánh đồng lúa phẳng và rộng.', en: 'A wide, flat rice field.' };
  A['s3-lf-land-game1:3'] = { svg: small(riverPic(false)), vi: 'Dòng sông xanh uốn lượn.', en: 'A winding blue river.' };
  A['s3-lf-land-game1:4'] = { svg: small(seaPic(false)), vi: 'Biển xanh có sóng vỗ.', en: 'A blue sea with waves.' };

  /* ===================== s3-day-night · trò chơi xếp thứ tự ===================== */
  function rooster(x, y, s) {
    return g(x, y, s, E(0, -14, 14, 11, '#ffffff', '#475569', 2) + C(10, -28, 7, '#ffffff', '#475569', 2) + P('M6,-36 l3,-6 l3,4 l3,-5 l2,6Z', '#ef4444', '#991b1b', 1.5) +
      P('M17,-29 l6,2 l-6,2Z', '#f59e0b', '#b45309', 1) + C(12, -29, 1.5, K) + P('M-13,-18 Q-24,-34 -16,-38 Q-14,-28 -9,-22Z', '#22c55e', '#15803d', 1.5) + L(-3, -4, -4, 4, '#f59e0b', 2.5) + L(4, -4, 5, 4, '#f59e0b', 2.5));
  }
  A['s3-dn-spin-game2:1'] = {
    svg: small(R(0, 0, 200, 140, 14, '#fde68a') + R(0, 60, 200, 40, 0, '#fed7aa') + halfSun(56, 104, 26, '#fb923c', '#ea580c') +
      R(0, 102, 200, 38, 0, '#86efac') + L(0, 104, 200, 104, '#16a34a', 2.5) + rooster(140, 124, 1.2) + cloud(160, 30, 0.6)),
    vi: 'Mặt Trời vừa nhô lên ở chân trời, chú gà trống đứng trên cỏ.', en: 'The Sun just peeks over the horizon; a rooster stands on the grass.'
  };
  A['s3-dn-spin-game2:2'] = {
    svg: small(R(0, 0, 200, 140, 14, '#bae6fd') + R(0, 104, 200, 36, 0, '#86efac') + L(0, 104, 200, 104, '#16a34a', 2.5) + sun(100, 32, 18) +
      tree(50, 116, 0.9) + E(50, 118, 12, 3, '#15803d', null, 0) + kid(140, 128, 0.55, { shirt: '#f472b6', girl: true, arms: 'wave' }) + E(140, 129, 10, 2.5, '#15803d')),
    vi: 'Mặt Trời ở trên cao đỉnh đầu, bóng cây ngắn.', en: 'The Sun high overhead, with short shadows.'
  };
  A['s3-dn-spin-game2:3'] = {
    svg: small(R(0, 0, 200, 140, 14, '#fdba74') + R(0, 50, 200, 54, 0, '#fca5a5') + halfSun(148, 104, 26, '#ef4444', '#b91c1c') +
      R(0, 102, 200, 38, 0, '#4d7c0f') + L(0, 104, 200, 104, '#365314', 2.5) + house(50, 124, 1.1, '#b91c1c', '#fde68a') + P('M14,30 q6,-5 12,0 q6,-5 12,0', null, '#7c2d12', 2.5)),
    vi: 'Mặt Trời đỏ đang khuất dần ở chân trời, chim bay về tổ.', en: 'A red Sun sinking at the horizon; birds fly home.'
  };
  A['s3-dn-spin-game2:4'] = {
    svg: small(R(0, 0, 200, 140, 14, '#1e3a8a') + moon(150, 36, 18) + stars([[30, 26, 6], [70, 46, 5], [100, 20, 6], [186, 80, 5], [40, 76, 4]]) +
      R(0, 104, 200, 36, 0, '#14532d') + house(76, 126, 1.2, '#7c3aed', '#fde68a') + R(80, 103, 6, 6, 0, '#fde047')),
    vi: 'Bầu trời tối có trăng và sao, ngôi nhà sáng đèn.', en: 'A dark sky with the Moon and stars; a house with its light on.'
  };

  /* ===================== s3-directions ===================== */
  A['s3-dr-four-de1'] = {
    svg: card(
      C(200, 112, 30, '#fef9c3', '#ca8a04', 3) +
      arr(200, 96, 200, 74, '#ef4444', 7, 16) + arr(216, 112, 296, 112, '#3b82f6', 7, 18) + arr(200, 128, 200, 162, '#22c55e', 7, 18) + arr(184, 112, 104, 112, '#a855f7', 7, 18) +
      C(200, 112, 8, '#ca8a04') +
      T(200, 30, 'Bắc', 'North', { size: 26, weight: 900, fill: '#dc2626' }) +
      T(340, 116, 'Đông', 'East', { size: 26, weight: 900, fill: '#2563eb' }) +
      T(254, 172, 'Nam', 'South', { size: 26, weight: 900, fill: '#16a34a' }) +
      qBadge(66, 112, 26), 220),
    vi: 'Bốn mũi tên chỉ bốn phương: trên là Bắc, phải là Đông, dưới là Nam, bên trái là dấu hỏi.',
    en: 'Four arrows: top North, right East, bottom South, and a question mark on the left.'
  };
  A['s3-dr-four-de2'] = {
    svg: card(
      R(0, 0, 400, 220, 16, '#fff7ed') + R(0, 60, 400, 80, 0, '#fed7aa') +
      halfSun(250, 142, 40, '#fb923c', '#ea580c') +
      mountain(170, 146, 170, 70, { fill: '#a78bfa', stroke: '#6d28d9' }) + mountain(330, 146, 160, 56, { fill: '#c4b5fd', stroke: '#6d28d9' }) +
      R(0, 144, 400, 76, 0, '#bef264') + L(0, 146, 400, 146, '#4d7c0f', 3) +
      kid(110, 222, 1.25, { back: true, girl: true, shirt: '#f472b6' }) +
      P('M20,18 L170,18 Q182,18 182,30 L182,66 Q182,78 170,78 L120,78 L112,96 L106,78 L20,78 Q8,78 8,66 L8,30 Q8,18 20,18Z', '#ffffff', '#475569', 2.5) +
      T(95, 46, 'Phương Đông!', 'East!', { size: 22, weight: 800, fill: K }) +
      T(318, 40, 'Mặt Trời lặn', 'Sunset', { size: 22, weight: 800, fill: '#c2410c' }), 220),
    vi: 'Lan nhìn Mặt Trời đang lặn sau dãy núi trước mặt và nói “Phương Đông!”.',
    en: 'Lan looks at the Sun setting behind the mountains ahead and says "East!".'
  };
  A['s3-dr-map-de1'] = {
    svg: card(
      R(0, 0, 400, 220, 16, '#f0fdf4') +
      P('M200,120 L200,58 M200,120 L330,120', null, '#d6d3d1', 14) +
      tree(186, 52, 0.8) + tree(214, 52, 0.8) + tree(200, 40, 0.7, '#22c55e') +
      T(292, 40, 'Công viên', 'Park', { size: 22, weight: 800, fill: '#15803d' }) +
      house(200, 136, 1.4, '#ef4444') + T(200, 168, 'Nhà An', 'An House', { size: 22, weight: 800, fill: K }) +
      g(332, 136, 1, R(-26, -32, 52, 32, 3, '#fde68a', '#92400e', 2.5) + P('M-30,-31 L0,-50 L30,-31Z', '#3b82f6', '#1e3a8a', 2.5) + R(-6, -16, 12, 16, 1, '#a16207', '#713f12', 2) + L(0, -50, 0, -64, '#475569', 2) + P('M0,-64 L14,-60 L0,-56Z', '#ef4444') + R(-20, -26, 8, 8, 1, '#bae6fd', '#0369a1', 1.5) + R(12, -26, 8, 8, 1, '#bae6fd', '#0369a1', 1.5)) +
      T(332, 168, 'Trường học', 'School', { size: 22, weight: 800, fill: K }) +
      northRose(56, 116, 30) + T(56, 48, 'Bắc', 'North', { size: 22, weight: 900, fill: '#dc2626' }), 220),
    vi: 'Sơ đồ khu phố: Nhà An ở giữa, trường bên phải, công viên phía trên, hoa gió chỉ Bắc.',
    en: 'Neighbourhood map: An\'s house in the middle, school to the right, park above, a rose showing North up.'
  };
  function compass(cx, cy, r, deg, spin) {
    var out = C(cx, cy, r, '#fde68a', '#92400e', 5) + C(cx, cy, r - 10, '#ffffff', '#d6d3d1', 2);
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; out += L(cx + Math.cos(a) * (r - 18), cy + Math.sin(a) * (r - 18), cx + Math.cos(a) * (r - 12), cy + Math.sin(a) * (r - 12), '#94a3b8', 2.5); }
    out += '<g transform="rotate(' + deg + ' ' + cx + ' ' + cy + ')">' + P('M' + cx + ',' + (cy - r + 22) + ' L' + (cx + 10) + ',' + cy + ' L' + (cx - 10) + ',' + cy + 'Z', '#ef4444', '#991b1b', 2.5) +
      P('M' + cx + ',' + (cy + r - 22) + ' L' + (cx + 10) + ',' + cy + ' L' + (cx - 10) + ',' + cy + 'Z', '#e2e8f0', '#475569', 2.5) + '</g>' + C(cx, cy, 6, '#475569');
    if (spin) out += P('M' + (cx - r - 12) + ',' + (cy - 30) + ' A' + (r + 12) + ' ' + (r + 12) + ' 0 0 1 ' + (cx - 30) + ',' + (cy - r - 12), null, '#f59e0b', 4) +
      P('M' + (cx + r + 12) + ',' + (cy + 30) + ' A' + (r + 12) + ' ' + (r + 12) + ' 0 0 1 ' + (cx + 30) + ',' + (cy + r + 12), null, '#f59e0b', 4);
    return out;
  }
  A['s3-dr-map-de2'] = {
    svg: card(compass(150, 112, 80, 50, true) +
      T(312, 120, 'Đầu kim đỏ?', 'Red tip?', { size: 22, weight: 800, fill: '#dc2626' }) + arr(266, 96, 206, 76, '#dc2626', 3, 12), 220),
    vi: 'La bàn đặt ngang, kim còn đang quay, một đầu kim sơn đỏ.',
    en: 'A compass held flat with its needle still turning; one tip is painted red.'
  };
  function dirPick(dx, dy, col) {
    var cx = 100, cy = 70, out = C(cx, cy, 52, '#ffffff', '#cbd5e1', 2.5);
    out += L(cx, cy - 44, cx, cy + 44, '#e2e8f0', 6) + L(cx - 44, cy, cx + 44, cy, '#e2e8f0', 6);
    out += arr(cx, cy, cx + dx * 56, cy + dy * 56, col, 9, 22) + C(cx, cy, 7, '#475569');
    return small(out);
  }
  A['s3-dr-map-de2:A'] = { svg: dirPick(0, 1, '#22c55e'), vi: 'Mũi tên to chỉ xuống dưới.', en: 'A big arrow pointing down.' };
  A['s3-dr-map-de2:B'] = { svg: dirPick(0, -1, '#ef4444'), vi: 'Mũi tên to chỉ lên trên.', en: 'A big arrow pointing up.' };
  A['s3-dr-map-de2:C'] = { svg: dirPick(-1, 0, '#a855f7'), vi: 'Mũi tên to chỉ sang trái.', en: 'A big arrow pointing left.' };
  A['s3-dr-apply-de1'] = {
    svg: card(
      R(0, 0, 400, 220, 16, '#fefce8') + R(0, 90, 400, 64, 0, '#fde68a') +
      halfSun(352, 152, 30, '#fb923c', '#ea580c') +
      R(0, 150, 400, 70, 0, '#bbf7d0') + L(0, 152, 400, 152, '#16a34a', 3) +
      P('M150,220 L194,152 L206,152 L250,220Z', '#e7d3b0', '#a16207', 2.5) + tree(40, 168, 0.9) + tree(90, 160, 0.7) +
      kid(200, 222, 1.35, { back: true, arms: 'out', shirt: '#22c55e' }) +
      arr(262, 152, 312, 150, '#ea580c', 3, 10) +
      T(300, 46, 'Mặt Trời mọc', 'Sunrise', { size: 22, weight: 800, fill: '#c2410c' }) +
      qBadge(200, 62, 24), 220),
    vi: 'Bạn nhỏ quay lưng, dang hai tay; tay phải chỉ về Mặt Trời đang mọc; phía trước có dấu hỏi.',
    en: 'A child seen from behind, arms out; the right hand points to the rising Sun; a question mark ahead.'
  };
  A['s3-dr-apply-de2'] = {
    svg: card(
      R(0, 0, 400, 220, 16, '#f0f9ff') +
      g(70, 132, 1, R(-38, -46, 76, 46, 3, '#fde68a', '#92400e', 2.5) + P('M-44,-45 L0,-70 L44,-45Z', '#8b5cf6', '#5b21b6', 2.5) + R(-8, -22, 16, 22, 1, '#a16207', '#713f12', 2) +
        g(-24, -28, 1, R(-8, -8, 16, 14, 1, '#ef4444', '#991b1b', 1.5) + L(0, -8, 0, 6, '#991b1b', 1.5)) + g(24, -28, 1, R(-8, -8, 16, 14, 1, '#3b82f6', '#1e3a8a', 1.5) + L(0, -8, 0, 6, '#1e3a8a', 1.5))) +
      T(70, 166, 'Thư viện', 'Library', { size: 22, weight: 800, fill: K }) +
      g(228, 132, 1, R(-44, -60, 12, 60, 2, '#94a3b8', '#334155', 2.5) + R(32, -60, 12, 60, 2, '#94a3b8', '#334155', 2.5) + R(-48, -70, 96, 14, 4, '#ef4444', '#991b1b', 2.5) +
        P('M-32,-2 L-32,-46 L32,-46 L32,-2', null, '#475569', 2.5) + L(-16, -46, -16, -2, '#475569', 2) + L(0, -46, 0, -2, '#475569', 2) + L(16, -46, 16, -2, '#475569', 2)) +
      T(228, 166, 'Cổng trường', 'School Gate', { size: 22, weight: 800, fill: K }) +
      arr(176, 112, 124, 112, '#f97316', 5, 14) +
      northRose(352, 116, 28) + T(352, 54, 'Bắc', 'North', { size: 22, weight: 900, fill: '#dc2626' }), 220),
    vi: 'Sơ đồ trường: cổng ở giữa, mũi tên sang thư viện bên trái, hoa gió chỉ Bắc.',
    en: 'School map: the gate in the middle, an arrow to the library on the left, a rose showing North up.'
  };

  /* ===================== s3-circulation ===================== */
  A['s3-cr-flow-de1'] = {
    svg: card(
      body(140, 100, 1) +
      P('M138,80 L108,68 L99,118 M142,80 L172,68 L181,118 M136,90 L127,130 L125,196 M144,90 L153,130 L155,196 M140,76 L140,48', null, '#ef4444', 3) +
      P('M138,88 L112,74 L104,118 M142,88 L168,74 L176,118 M132,92 L121,130 L119,196 M148,92 L159,130 L161,196', null, '#3b82f6', 3) +
      heart(140, 84, 0.42, '#dc2626') +
      arr(300, 70, 158, 84, '#475569', 4) + qBadge(318, 62, 24), 220),
    vi: 'Sơ đồ cơ thể có mạch máu đỏ, xanh khắp tay chân; mũi tên chỉ một bộ phận ở ngực.',
    en: 'Body diagram with red and blue vessels to arms and legs; an arrow points at an organ in the chest.'
  };
  A['s3-cr-flow-de2'] = {
    svg: card(
      gut(84, 120, 1.25) + T(84, 34, 'Ruột', 'Intestines', { size: 22, weight: 800, fill: '#be185d' }) +
      arr(146, 120, 262, 120, '#94a3b8', 5, 16) +
      C(168, 108, 6, '#facc15', '#a16207', 2) + C(190, 132, 6, '#4ade80', '#15803d', 2) + C(214, 108, 6, '#fb923c', '#c2410c', 2) + C(236, 132, 6, '#a78bfa', '#5b21b6', 2) +
      qBadge(204, 70, 22) +
      body(324, 106, 0.9), 220),
    vi: 'Ruột cho các hạt chất dinh dưỡng đi theo mũi tên tới khắp cơ thể; có dấu hỏi.',
    en: 'Nutrients leave the intestines along an arrow towards the whole body; a question mark.'
  };
  A['s3-cr-pulse-de1'] = {
    svg: card(
      R(200, 0, 200, 220, 0, '#ecfccb') + L(200, 10, 200, 210, '#cbd5e1', 3, ' stroke-dasharray="6 6"') +
      R(46, 172, 100, 12, 4, '#a16207', '#713f12', 2.5) + L(56, 184, 56, 206, '#713f12', 4) + L(136, 184, 136, 206, '#713f12', 4) +
      kid(86, 196, 1.25, { shirt: '#60a5fa', legs: 'sit', arms: 'down' }) +
      T(100, 36, '85 lần/phút', '85 per min', { size: 22, weight: 800, fill: '#dc2626' }) + heart(26, 30, 0.42, '#ef4444') +
      P('M220,206 Q300,180 390,206', null, '#f97316', 4, ' stroke-dasharray="10 8"') +
      kid(300, 200, 1.25, { shirt: '#f97316', arms: 'wrist', mode: 'smile' }) +
      E(270, 106, 3, 5, '#38bdf8') + E(332, 100, 3, 5, '#38bdf8') +
      qBadge(300, 44, 24), 220),
    vi: 'Trái: bé ngồi nghỉ, mạch 85 lần mỗi phút. Phải: bé vừa chạy xong, bắt mạch cổ tay.',
    en: 'Left: a child resting, pulse 85 per minute. Right: a child just ran and checks the wrist pulse.'
  };
  A['s3-cr-pulse-de2'] = {
    svg: card(
      R(0, 150, 400, 70, 0, '#bbf7d0') + L(0, 152, 400, 152, '#16a34a', 3) + tree(370, 160, 1) + sun(40, 40, 18) +
      E(120, 118, 48, 86, null, '#a855f7', 4) +
      kid(120, 190, 1.3, { shirt: '#facc15', girl: true, legs: 'jump', arms: 'rope' }) + E(120, 196, 24, 5, '#15803d', null, 0) +
      E(290, 182, 58, 14, '#ffffff', '#64748b', 3) +
      C(262, 166, 12, '#22c55e', '#15803d', 2.5) + C(274, 158, 10, '#22c55e', '#15803d', 2.5) + R(266, 168, 6, 10, 1, '#15803d') +
      P('M292,176 L304,146 L316,176Z', '#f97316', '#c2410c', 2.5) + P('M300,146 l-4,-8 M304,146 l0,-9 M308,146 l4,-8', null, '#16a34a', 2.5) +
      C(330, 168, 10, '#ef4444', '#991b1b', 2.5) + L(330, 158, 332, 152, '#15803d', 2.5) +
      heart(300, 76, 1.1, '#f87171') + T(300, 86, '?', '?', { size: 30, weight: 900, fill: '#ffffff' }), 220),
    vi: 'Bạn nhỏ nhảy dây ngoài trời, bên cạnh là đĩa rau quả và trái tim có dấu hỏi.',
    en: 'A child skipping rope outdoors, next to a plate of vegetables and a heart with a question mark.'
  };
})(typeof window === 'undefined' ? globalThis : window);
