/* p7-magnet: Nam chau va tu truong (KHTN 7 KNTT, Bai 18 "Nam cham" + Bai 19 "Tu truong").
 * v2 (30/11/2026, upgrade-u2): free-drag compass, iron-filings pattern with field lines, materials, Earth's field,
 * balanced option lengths, real misconceptions as distractors.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  function bi(vi, en) { return { vi: vi, en: en }; }

  function option(vi, en, feedVi, feedEn, correct) {
    return { text: bi(vi, en), feedback: bi(feedVi, feedEn), correct: !!correct };
  }

  function q(id, kind, vi, en, options, whyVi, whyEn) {
    return { id: id, type: 'mcq', kind: kind, prompt: bi(vi, en), options: options, explain: bi(whyVi, whyEn) };
  }

  function card(id, askVi, askEn, answerVi, answerEn) {
    return { id: id, front: bi(askVi, askEn), back: bi(answerVi, answerEn) };
  }

  function svg(content, height) {
    return '<svg viewBox="0 0 640 ' + height + '" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="640" height="' + height + '" rx="12" fill="#f8fafc"/>' + content + '</svg>';
  }

  function label(x, y, vi, en, color, size) {
    return T(x, y, vi, en, { size: size || 17, fill: color || '#172554', weight: 700 });
  }

  function bar(x, y, width, reverse) {
    var left = reverse ? 'N' : 'S';
    var right = reverse ? 'S' : 'N';
    var colors = { N: '#b91c1c', S: '#1d4ed8' };
    return '<rect x="' + x + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[left] + '"/>' +
      '<rect x="' + (x + width / 2) + '" y="' + y + '" width="' + width / 2 + '" height="38" fill="' + colors[right] + '"/>' +
      label(x + width / 4, y + 25, left, left, '#fff', 19) + label(x + 3 * width / 4, y + 25, right, right, '#fff', 19);
  }

  var hookFig = svg(
    '<rect x="337" y="32" width="23" height="138" rx="8" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>' +
    bar(117, 66, 164, false) + bar(416, 66, 112, true) +
    label(199, 150, 'Nam châm cầm tay', 'Handheld magnet') +
    label(472, 150, 'Nam châm trên xe', 'Magnet on cart') +
    '<path d="M408 107h128v10H408z" fill="#475569"/><circle cx="432" cy="118" r="7" fill="#172554"/><circle cx="512" cy="118" r="7" fill="#172554"/>' +
    label(310, 30, 'Bìa', 'Card', '#78350f', 16), 180);

  // A bar broken in two: each piece still has an N and an S pole.
  var breakFig = svg(
    bar(220, 24, 200, false) +
    '<path d="M320 14v58" stroke="#0f172a" stroke-width="3" stroke-dasharray="6 5"/>' +
    label(320, 104, 'Bẻ đôi thanh nam châm', 'Break the magnet in two', '#172554', 16) +
    '<path d="M320 124v22m-8-8l8 8 8-8" fill="none" stroke="#475569" stroke-width="3"/>' +
    bar(110, 166, 190, false) + bar(340, 166, 190, false) +
    label(205, 232, 'Mảnh trái: có đủ S và N', 'Left piece: both S and N', '#1e3a8a', 16) +
    label(435, 232, 'Mảnh phải: có đủ S và N', 'Right piece: both S and N', '#1e3a8a', 16), 270);

  /* ---- Picture cards (v3, picture-first). Field shapes come from the lab model, so they match the widgets. ---- */
  var LAB = KL.widgets['p7-magnet/lab'].model;
  var EARTH_DIR = KL.widgets['p7-magnet/earth'].model.dipoleNeedle;
  var RED = '#b91c1c', BLUE = '#1d4ed8', INK = '#172554', MUTED = '#475569', TEAL = '#0f766e', GREEN = '#15803d';
  function f1(n) { return Math.round(n * 10) / 10; }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lb(color, size) { return { size: size || 17, weight: 800, fill: color || INK }; }
  function grp(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + inner + '</g>'; }
  function seg(x1, y1, x2, y2, color, w, extra) {
    return '<line x1="' + f1(x1) + '" y1="' + f1(y1) + '" x2="' + f1(x2) + '" y2="' + f1(y2) + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function head(x, y, ang, color, size) {
    size = size || 12;
    var a1 = ang + 2.6, a2 = ang - 2.6;
    return '<path d="M' + f1(x) + ' ' + f1(y) + 'L' + f1(x + size * Math.cos(a1)) + ' ' + f1(y + size * Math.sin(a1)) +
      'L' + f1(x + size * Math.cos(a2)) + ' ' + f1(y + size * Math.sin(a2)) + 'Z" fill="' + color + '"/>';
  }
  function arrow(x1, y1, x2, y2, color, w, hs, extra) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    w = w || 4; hs = hs || 8 + 2 * w;
    return seg(x1, y1, x2 - 0.6 * hs * Math.cos(a), y2 - 0.6 * hs * Math.sin(a), color, w, extra) + head(x2, y2, a, color, hs);
  }
  /* Bar magnet lying flat; nRight = N pole on the right. */
  function magnet(x, y, w, h, nRight, size) {
    var l = nRight ? 'S' : 'N', r = nRight ? 'N' : 'S', C = { N: RED, S: BLUE };
    size = size || 18;
    return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w / 2) + '" height="' + f1(h) + '" fill="' + C[l] + '"/>' +
      '<rect x="' + f1(x + w / 2) + '" y="' + f1(y) + '" width="' + f1(w / 2) + '" height="' + f1(h) + '" fill="' + C[r] + '"/>' +
      '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="none" stroke="#0f172a" stroke-width="2"/>' +
      T(x + w / 4, y + h / 2 + size * 0.36, l, l, { size: size, weight: 800, fill: '#fff' }) +
      T(x + 3 * w / 4, y + h / 2 + size * 0.36, r, r, { size: size, weight: 800, fill: '#fff' });
  }
  /* Bar magnet standing up; nTop = N pole on top. */
  function magV(x, y, w, h, nTop, size) {
    var t = nTop ? 'N' : 'S', b = nTop ? 'S' : 'N', C = { N: RED, S: BLUE };
    size = size || 18;
    return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h / 2) + '" fill="' + C[t] + '"/>' +
      '<rect x="' + f1(x) + '" y="' + f1(y + h / 2) + '" width="' + f1(w) + '" height="' + f1(h / 2) + '" fill="' + C[b] + '"/>' +
      '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w) + '" height="' + f1(h) + '" fill="none" stroke="#0f172a" stroke-width="2"/>' +
      T(x + w / 2, y + h / 4 + size * 0.36, t, t, { size: size, weight: 800, fill: '#fff' }) +
      T(x + w / 2, y + 3 * h / 4 + size * 0.36, b, b, { size: size, weight: 800, fill: '#fff' });
  }
  /* Compass: the red half is the N end of the needle; deg on screen (0 = right, -90 = up). */
  function compass(x, y, r, deg, ring) {
    var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), w = r * 0.26;
    function P(px, py) { return f1(px) + ' ' + f1(py); }
    var tip = P(x + 0.84 * r * c, y + 0.84 * r * s), tail = P(x - 0.84 * r * c, y - 0.84 * r * s);
    var s1 = P(x - w * s, y + w * c), s2 = P(x + w * s, y - w * c);
    return (ring === false ? '' : '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5"/>') +
      '<path d="M' + tip + 'L' + s1 + 'L' + s2 + 'Z" fill="' + RED + '"/><path d="M' + tail + 'L' + s1 + 'L' + s2 + 'Z" fill="#94a3b8"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + f1(0.1 * r + 1.5) + '" fill="' + INK + '"/>';
  }
  /* Steel paper clip hanging from (cx, y). */
  function clip(cx, y, h, rot) {
    return '<g transform="rotate(' + (rot || 0) + ' ' + cx + ' ' + y + ')"><rect x="' + (cx - 7) + '" y="' + y + '" width="14" height="' + h + '" rx="7" fill="none" stroke="#64748b" stroke-width="3"/>' +
      seg(cx - 2, y + 7, cx - 2, y + h - 12, '#64748b', 2.5) + '</g>';
  }
  function hash(i) { var v = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return v - Math.floor(v); }

  /* The lab frame (640 x 320, N on the right) drawn at scale s from (ox, oy). */
  var LINES = LAB.fieldLines(false);
  /* Lines that leave the picture from N have mirror twins that come in to S (mirror across the middle, direction reversed). */
  var ALL_LINES = LINES.concat(LINES.filter(function (pts) {
    var e = pts[pts.length - 1];
    return Math.hypot(e.x - (LAB.MIDDLE.x - LAB.HALF_LENGTH), e.y - LAB.MIDDLE.y) > 8;
  }).map(function (pts) {
    return pts.map(function (p) { return { x: 2 * LAB.MIDDLE.x - p.x, y: p.y }; }).reverse();
  }));
  function pathOf(pts, s, ox, oy) {
    return pts.map(function (p, i) { return (i ? 'L' : 'M') + f1(ox + s * p.x) + ' ' + f1(oy + s * p.y); }).join('');
  }
  function barAt(s, ox, oy, size, faint) {
    var B = LAB.BAR, x = ox + s * B.x0, y = oy + s * B.y0, w = s * (B.x1 - B.x0), h = s * (B.y1 - B.y0);
    if (faint) return '<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(w / 2) + '" height="' + f1(h) + '" fill="' + BLUE + '" opacity="0.3"/>' +
      '<rect x="' + f1(x + w / 2) + '" y="' + f1(y) + '" width="' + f1(w / 2) + '" height="' + f1(h) + '" fill="' + RED + '" opacity="0.3"/>';
    return magnet(x, y, w, h, true, size || 18);
  }
  function fieldArt(s, ox, oy, opt) {
    opt = opt || {};
    var out = '';
    ALL_LINES.forEach(function (pts) {
      out += '<path d="' + pathOf(pts, s, ox, oy) + '" fill="none" stroke="' + TEAL + '" stroke-width="2.3"/>';
      if (opt.arrows !== false) {
        var k = Math.floor(pts.length * 0.5), m = pts[k], m2 = pts[Math.min(pts.length - 1, k + 3)];
        out += head(ox + s * m2.x, oy + s * m2.y, Math.atan2(m2.y - m.y, m2.x - m.x), TEAL, 11);
      }
    });
    out += barAt(s, ox, oy, opt.size);
    if (opt.inside) {
      var B = LAB.BAR, yc = oy + s * LAB.MIDDLE.y;
      out += arrow(ox + s * (LAB.MIDDLE.x - 22), yc + 0.5, ox + s * (LAB.MIDDLE.x + 22), yc + 0.5, '#fff', 2.5, 8, ' stroke-dasharray="4 3"');
    }
    return out;
  }
  function filings(s, ox, oy, aligned, box, step, len) {
    var out = '', i = 0;
    for (var y = box[1]; y <= box[3]; y += step) {
      for (var x = box[0]; x <= box[2]; x += step) {
        i++;
        var jx = x + (hash(i) - 0.5) * step * 0.8, jy = y + (hash(i + 999) - 0.5) * step * 0.8;
        if (LAB.insideBar(jx, jy, 6)) continue;
        var keep = aligned ? Math.min(1, 0.12 + 0.42 * Math.log(1 + LAB.barStrength(jx, jy)) / Math.LN10) : 0.5;
        if (hash(i + 555) > keep) continue;
        var f = LAB.fieldAt(jx, jy, false), a = aligned ? Math.atan2(f.y, f.x) : hash(i + 77) * Math.PI;
        var cx = ox + s * jx, cy = oy + s * jy;
        out += seg(cx - len * Math.cos(a), cy - len * Math.sin(a), cx + len * Math.cos(a), cy + len * Math.sin(a), '#334155', 1.8);
      }
    }
    return out;
  }

  /* Chain 1: two poles */
  var picHang = pic(seg(40, 204, 40, 28, '#78716c', 6) + seg(20, 204, 90, 204, '#78716c', 6) + seg(40, 30, 210, 30, '#78716c', 6) +
    seg(200, 30, 200, 92, MUTED, 2) + magnet(120, 92, 160, 34, true) +
    arrow(298, 109, 386, 109, GREEN, 5) + T(342, 146, 'phía Bắc', 'north', lb(GREEN, 17)) +
    T(232, 184, 'luôn có đủ N và S', 'always both N and S', lb(INK, 17)));
  function artPoles() {
    return magnet(30, 28, 140, 34, true) + magnet(230, 28, 140, 34, false) +
      arrow(140, 82, 60, 82, '#7c2d12', 4) + arrow(260, 82, 340, 82, '#7c2d12', 4) + T(200, 78, 'đẩy', 'repel', lb(RED, 18)) +
      magnet(30, 126, 140, 34, true) + magnet(230, 126, 140, 34, true) +
      arrow(70, 180, 146, 180, '#7c2d12', 4) + arrow(330, 180, 254, 180, '#7c2d12', 4) + T(200, 176, 'hút', 'attract', lb(BLUE, 18));
  }
  var picPoles = pic(artPoles(), 220);
  var picEqual = pic(magnet(40, 92, 130, 34, true) + magnet(230, 92, 130, 34, false) +
    arrow(150, 70, 60, 70, '#7c2d12', 5) + arrow(250, 70, 340, 70, '#7c2d12', 5) +
    '<rect x="50" y="122" width="56" height="34" rx="14" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/>' +
    '<rect x="64" y="152" width="28" height="56" fill="#fcd9b6" stroke="#9a3412" stroke-width="2.5"/>' +
    seg(64, 124, 64, 134, '#9a3412', 2) + seg(78, 123, 78, 134, '#9a3412', 2) + seg(92, 124, 92, 134, '#9a3412', 2) +
    T(262, 182, 'dài bằng nhau, ngược chiều', 'equal and opposite', lb(INK, 17)));
  var picGap = pic(magnet(12, 44, 90, 28, true, 18) + '<rect x="112" y="40" width="6" height="48" fill="#d6a756"/>' + magnet(128, 44, 90, 28, false, 18) +
    T(115, 18, 'bìa', 'card', lb('#92400e', 18)) +
    arrow(90, 100, 22, 100, '#7c2d12', 5) + arrow(140, 100, 208, 100, '#7c2d12', 5) + T(345, 64, 'gần: mạnh', 'close: strong', lb(RED, 18)) +
    magnet(12, 150, 90, 28, true, 18) + '<rect x="150" y="136" width="6" height="56" fill="#d6a756"/>' + magnet(206, 150, 90, 28, false, 18) +
    arrow(66, 204, 38, 204, '#7c2d12', 4, 13) + arrow(242, 204, 270, 204, '#7c2d12', 4, 13) + T(350, 168, 'xa: yếu', 'far: weak', lb(BLUE, 18)), 220);

  /* Chain 2: magnetisation */
  var picClipChain = pic(magV(172, 14, 50, 90, true) + clip(197, 100, 40) + clip(197, 136, 40, 6) + clip(193, 172, 36, -5) +
    T(318, 110, 'kẹp hút kẹp', 'clip picks up clip', lb(INK, 18)));
  var picTemp = pic(magV(76, 12, 44, 72, true, 18) + clip(98, 80, 34) + clip(98, 110, 34, 5) + clip(96, 140, 34, -4) +
    T(104, 206, 'gần: thành nam châm', 'near: tiny magnets', lb(GREEN, 18)) +
    T(200, 40, 'nhiễm từ', 'magnetisation', lb(INK, 19)) +
    '<rect x="276" y="8" width="44" height="60" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/>' + arrow(340, 66, 340, 14, '#94a3b8', 3, 12) +
    seg(250, 182, 360, 182, '#cbd5e1', 3) + clip(272, 168, 32, 78) + clip(312, 172, 32, 100) + clip(338, 164, 30, 64) +
    seg(296, 96, 296, 124, '#cbd5e1', 2.5) + seg(318, 100, 318, 136, '#cbd5e1', 2.5) +
    T(310, 206, 'xa: rơi', 'away: they fall', lb(RED, 18)), 228);
  function artWhich() {
    return magnet(40, 20, 150, 32, true) +
      '<rect x="69" y="52" width="26" height="7" fill="#64748b"/><rect x="78" y="58" width="8" height="58" fill="#64748b"/><path d="M78 116l4 10 4-10z" fill="#64748b"/>' +
      clip(150, 50, 46) + T(82, 150, 'Fe', 'Fe', lb(MUTED, 18)) + T(115, 192, 'bị hút', 'attracted', lb(GREEN, 18)) +
      seg(212, 126, 392, 126, '#94a3b8', 3) +
      '<rect x="222" y="74" width="34" height="52" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/><ellipse cx="239" cy="74" rx="17" ry="5" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' +
      '<ellipse cx="286" cy="104" rx="14" ry="6" fill="none" stroke="#c2410c" stroke-width="3"/><ellipse cx="286" cy="113" rx="14" ry="6" fill="none" stroke="#c2410c" stroke-width="3"/><ellipse cx="286" cy="122" rx="14" ry="4" fill="none" stroke="#c2410c" stroke-width="3"/>' +
      '<rect x="312" y="112" width="74" height="14" fill="#fde047" stroke="#a16207" stroke-width="2"/>' + seg(324, 112, 324, 118, '#a16207', 2) + seg(338, 112, 338, 118, '#a16207', 2) + seg(352, 112, 352, 118, '#a16207', 2) + seg(366, 112, 366, 118, '#a16207', 2) +
      seg(318, 100, 380, 94, '#92400e', 3) +
      T(239, 150, 'Al', 'Al', lb(MUTED, 18)) + T(286, 150, 'Cu', 'Cu', lb(MUTED, 18)) + T(302, 192, 'không bị hút', 'not attracted', lb(RED, 18));
  }
  var picWhich = pic(artWhich(), 220);
  var picSoftHard = pic(
    '<rect x="68" y="8" width="44" height="36" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    '<rect x="81" y="50" width="18" height="84" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/>' +
    seg(20, 192, 180, 192, '#cbd5e1', 3) + clip(60, 180, 30, 84) + clip(104, 184, 30, 96) + clip(146, 176, 30, 70) +
    T(100, 220, 'sắt non: mất nhanh', 'soft iron: loses it fast', lb(MUTED, 18)) +
    '<rect x="268" y="8" width="44" height="36" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/>' +
    '<rect x="281" y="50" width="18" height="84" rx="3" fill="#475569" stroke="#1e293b" stroke-width="2.5"/>' +
    clip(290, 132, 30) + clip(290, 158, 30, 5) +
    T(300, 220, 'thép: giữ lâu', 'steel: keeps it', lb(INK, 18)), 244);

  /* Chain 3: the field */
  var picRegion = pic('<ellipse cx="200" cy="112" rx="170" ry="92" fill="#ddd6fe" opacity="0.35"/><ellipse cx="200" cy="112" rx="122" ry="64" fill="#c4b5fd" opacity="0.35"/><ellipse cx="200" cy="112" rx="80" ry="40" fill="#a78bfa" opacity="0.3"/>' +
    magnet(148, 97, 104, 30, true) + T(200, 46, 'từ trường', 'magnetic field', lb('#5b21b6', 20)) +
    T(200, 172, 'vùng quanh nam châm', 'the space around a magnet', lb('#5b21b6', 18)));
  var picDetect = (function () {
    var deg = LAB.needleAngle(300 + 190, 82 + 34, false, false);
    return pic(magnet(60, 110, 140, 32, true) + compass(300, 82, 34, deg) +
      '<path d="M341 60A46 46 0 0 1 344 104" fill="none" stroke="#7c3aed" stroke-width="3"/>' + head(344, 106, 1.75, '#7c3aed', 11) +
      T(300, 158, 'kim quay', 'the needle turns', lb('#7c3aed', 18)));
  })();
  var picNeedle = pic(compass(110, 120, 80, -35) + arrow(176, 74, 246, 25, GREEN, 5) +
    T(300, 128, 'đầu N chỉ', 'the N end shows', lb(RED, 18)) + T(300, 176, 'hướng từ trường', 'the field direction', lb(GREEN, 18)));
  var picTrace = (function () {
    var s = 0.85, ox = -72, oy = 8, pts = LINES[5], out = '<path d="' + pathOf(pts, s, ox, oy) + '" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-dasharray="7 5"/>';
    out += seg(ox + s * 400, oy + s * 160, ox + s * 530, oy + s * 160, TEAL, 2.5, ' stroke-dasharray="7 5"') + compass(ox + s * 482, oy + s * 160, 17, LAB.needleAngle(482, 160, false, false));
    [0.1, 0.3, 0.5, 0.7, 0.9].forEach(function (fr) {
      var p = pts[Math.floor(pts.length * fr)];
      out += compass(ox + s * p.x, oy + s * p.y, 17, LAB.needleAngle(p.x, p.y, false, false));
    });
    return pic(out + barAt(s, ox, oy, 18) + T(200, 196, 'đường sức từ', 'a field line', lb(TEAL, 18)), 226);
  })();

  /* Chain 4: filings and field lines */
  var picSprinkle = (function () {
    var box = [122, 78, 518, 242];
    function panel(dx, aligned) {
      return '<rect x="' + (dx + 8) + '" y="16" width="176" height="124" rx="8" fill="#fef3c7" stroke="#d6a756" stroke-width="2"/>' +
        barAt(0.4, dx - 28, 14, 16, true) + filings(0.4, dx - 28, 14, aligned, box, 20, 3.4);
    }
    return pic(panel(0, false) + panel(200, true) + arrow(186, 78, 210, 78, MUTED, 3, 11) +
      T(96, 170, 'trước khi gõ', 'before tapping', lb(MUTED, 17)) + T(298, 170, 'sau khi gõ', 'after tapping', lb(INK, 17)));
  })();
  var picPattern = pic('<rect x="8" y="6" width="384" height="192" rx="10" fill="#fef3c7"/>' + filings(0.6, 8, 6, true, [14, 12, 626, 308], 15, 4.2) + barAt(0.6, 8, 6) +
    T(200, 226, 'từ phổ', 'the field pattern', lb('#92400e', 19)), 250);
  var picDense = pic(fieldArt(0.6, 8, 6, { arrows: false }) +
    '<circle cx="' + f1(8 + 0.6 * 390) + '" cy="' + f1(6 + 0.6 * 160) + '" r="26" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    '<circle cx="46" cy="164" r="24" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="6 4"/>' +
    T(300, 226, 'mau: mạnh', 'close: strong', lb(RED, 18)) + T(90, 226, 'thưa: yếu', 'spread: weak', lb(BLUE, 18)), 250);
  function artLoop() { return fieldArt(0.6, 8, 6, { inside: true }); }
  var picLoop = pic(artLoop() + T(110, 226, 'ra N, vào S', 'out of N, into S', lb(TEAL, 17)) +
    T(292, 226, 'mỗi điểm một hướng', 'one direction at each point', lb(INK, 18)), 250);

  /* Chain 5: the Earth */
  function earthLines(cx, cy, R, Ls, sides) {
    var out = '';
    Ls.forEach(function (L) {
      sides.forEach(function (side) {
        var top = Math.acos(Math.sqrt(1 / L)), d = '';
        for (var k = 0; k <= 40; k++) {
          var lat = -top + 2 * top * k / 40, r = R * L * Math.cos(lat) * Math.cos(lat);
          d += (k ? 'L' : 'M') + f1(cx + side * r * Math.cos(lat)) + ' ' + f1(cy - r * Math.sin(lat));
        }
        out += '<path d="' + d + '" fill="none" stroke="' + TEAL + '" stroke-width="2.2"/>' + head(cx + side * R * L, cy - 8, -Math.PI / 2, TEAL, 11);
      });
    });
    return out;
  }
  function earth(cx, cy, R) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#bfdbfe" stroke="#1e40af" stroke-width="3"/>' +
      '<path d="M' + f1(cx - 0.6 * R) + ' ' + f1(cy - 0.35 * R) + 'q' + f1(0.3 * R) + ' ' + f1(-0.3 * R) + ' ' + f1(0.5 * R) + ' 0t' + f1(0.1 * R) + ' ' + f1(0.45 * R) + 't' + f1(-0.5 * R) + ' ' + f1(0.1 * R) + 'z" fill="#86efac" opacity="0.8"/>' +
      magV(cx - 0.13 * R, cy - 0.62 * R, 0.26 * R, 1.24 * R, false, 18);
  }
  var picFar = pic('<rect x="0" y="168" width="400" height="52" fill="#bbf7d0"/><rect x="0" y="204" width="400" height="16" rx="0" fill="#bbf7d0"/>' +
    '<rect x="52" y="112" width="12" height="58" fill="#92400e"/><circle cx="58" cy="100" r="32" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>' +
    compass(200, 104, 54, -90) + arrow(340, 160, 340, 74, GREEN, 5) + T(340, 50, 'Bắc', 'North', lb(GREEN, 18)) +
    T(200, 198, 'xa mọi nam châm', 'far from all magnets', lb('#14532d', 17)), 220);
  function artEarth() {
    return earth(130, 128, 82) + T(130, 22, 'Bắc địa lí', 'geographic north', lb(GREEN, 17)) +
      compass(306, 112, 40, -90) + '<path d="M306 70Q240 22 160 66" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="7 5"/>' + head(156, 69, 2.6, '#7c3aed', 12) +
      T(306, 186, 'khác tên: hút', 'unlike poles attract', lb('#7c3aed', 17));
  }
  var picEarth = pic(artEarth(), 226);
  var picDip = (function () {
    var cx = 140, cy = 132, R = 56, out = earthLines(cx, cy, R, [1.5, 2.2], [1, -1]) + earth(cx, cy, R);
    function needleAt(lat, gap, r) {
      var a = lat * Math.PI / 180, n = EARTH_DIR(lat), x = cx + (R + gap) * Math.cos(a), y = cy - (R + gap) * Math.sin(a);
      return compass(f1(x), f1(y), r, Math.atan2(-n.y, n.x) * 180 / Math.PI);
    }
    [4, 7].forEach(function (L) {
      var top = Math.acos(Math.sqrt(1 / L)), from = L === 4 ? 0.72 : 0.95, d = '', mid;
      for (var k = 0; k <= 20; k++) {
        var lat = from + (top - from) * k / 20, r = R * L * Math.cos(lat) * Math.cos(lat), px = cx + r * Math.cos(lat), py = cy - r * Math.sin(lat);
        d += (k ? 'L' : 'M') + f1(px) + ' ' + f1(py);
        if (k === 10) mid = [px, py];
        if (k === 12) out += head(px, py, Math.atan2(py - mid[1], px - mid[0]), TEAL, 11);
      }
      out += '<path d="' + d + '" fill="none" stroke="' + TEAL + '" stroke-width="2.2"/>';
    });
    out += needleAt(52, 16, 16) + needleAt(0, 24, 17);
    return pic(out + T(140, 30, 'Bắc', 'North', lb(GREEN, 17)) + seg(250, 76, 204, 76, MUTED, 2, ' stroke-dasharray="4 4"') +
      T(320, 62, 'gần cực:', 'near a pole:', lb(INK, 17)) + T(320, 108, 'kim nghiêng', 'the needle tilts', lb(INK, 17)), 214);
  })();
  var picNear = pic('<rect x="20" y="10" width="170" height="200" rx="10" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2.5"/>' + seg(36, 60, 36, 150, '#94a3b8', 5) +
    magnet(120, 92, 66, 30, false, 18) + compass(262, 107, 40, 180) +
    '<path d="M262 61V25" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 4"/>' + head(262, 20, -Math.PI / 2, '#94a3b8', 11) + T(298, 30, 'Bắc', 'North', lb(MUTED, 18)) +
    T(104, 186, 'nam châm tủ lạnh', 'fridge magnet', lb(INK, 18)) + T(300, 186, 'kim lệch', 'the needle swings', lb(RED, 18)), 220);

  /* Summary map */
  var figMap = (function () {
    function panel(x, y, art, l) {
      return '<rect x="' + x + '" y="' + y + '" width="320" height="236" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>' + art +
        T(x + 160, y + 200, l[0], l[1], lb(l[2] || INK, 20));
    }
    return '<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="600" fill="#f8fafc"/>' +
      panel(10, 12, grp(26, 18, 0.72, artPoles()), ['Cùng tên đẩy, khác tên hút', 'Like repel, unlike attract']) +
      panel(430, 12, grp(446, 22, 0.72, artWhich()), ['Hút sắt, thép, niken, cobalt', 'Attracts iron, steel, nickel, cobalt']) +
      panel(10, 352, grp(26, 356, 0.72, artLoop()), ['Đường sức: ra N, vào S', 'Field lines: out of N, into S', TEAL]) +
      panel(430, 352, grp(456, 356, 0.68, artEarth()), ['Trái Đất: nam châm khổng lồ', 'The Earth: a giant magnet', GREEN]) +
      '<circle cx="380" cy="300" r="96" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(380, 298, 'Nam châm', 'Magnets', lb('#1e3a8a', 24)) +
      '</svg>';
  })();

  KL.registerLesson({
    id: 'p7-magnet',
    version: 4,
    minutes: 40,
    summary: bi('Hai nam châm đẩy nhau qua tấm bìa. Con sẽ lần ra vì sao, qua cực từ, từ trường vô hình, mạt sắt vẽ ra đường sức và la bàn chỉ Bắc.', 'Two magnets push each other through card. Find out why: poles, an invisible field, iron filings that draw field lines, and a compass that points north.'),
    terms: [
      { vi: 'nam châm', en: 'magnet' },
      { vi: 'cực từ (cực Bắc N, cực Nam S)', en: 'magnetic pole (north N, south S)' },
      { vi: 'vật liệu từ', en: 'magnetic material', note: bi('Sắt, thép, niken, cobalt và hợp kim của chúng.', 'Iron, steel, nickel, cobalt and their alloys.') },
      { vi: 'nhiễm từ', en: 'magnetisation', note: bi('Vật liệu từ đặt gần nam châm thì tạm thời thành nam châm.', 'A magnetic material near a magnet becomes a temporary magnet.') },
      { vi: 'từ trường', en: 'magnetic field' },
      { vi: 'đường sức từ', en: 'magnetic field line' },
      { vi: 'từ phổ', en: 'magnetic field pattern (iron filings)', note: bi('Hình mạt sắt tạo ra quanh nam châm.', 'The pattern iron filings make around a magnet.') },
      { vi: 'kim la bàn', en: 'compass needle' },
      { vi: 'từ trường Trái Đất', en: 'Earth\'s magnetic field' }
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Từ trường của nam châm', en: 'Magnetic fields' },
        url: 'https://www.youtube.com/watch?v=l7Ywy1MUdYc' },
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-11-30',
        title: { vi: 'Mạt sắt và từ phổ', en: 'Iron filings and field patterns' },
        url: 'https://www.youtube.com/watch?v=28dkzCBj2V0' },
      { kind: 'video', lang: 'en', source: 'Cognito', verified: '2026-11-30',
        title: { vi: 'Nam châm và đường sức từ', en: 'Magnets and magnetic field lines' },
        url: 'https://www.youtube.com/watch?v=3elpPfyHV0E' },
      { lang: 'en', kind: 'search', source: 'YouTube', title: bi('Vì sao la bàn chỉ Bắc: từ trường Trái Đất', 'Why a compass points north: Earth\'s field'),
        url: 'https://www.youtube.com/results?search_query=why+does+a+compass+point+north+earth+magnetic+field+explained' }
    ],
    steps: {
      hook: {
        scenario: bi('Một nam châm nằm trên xe đồ chơi. Con đưa thanh thứ hai lại gần, hai cực N đối diện nhau. Giữa chúng có một tấm bìa mỏng, không thanh nào chạm bìa.', 'One magnet sits on a toy cart. You bring another bar close so the N poles face. A thin sheet of card stands between them, and neither bar touches it.'),
        figure: { svg: hookFig, alt: bi('Hai cực N đối diện, tấm bìa đứng giữa. Nam châm bên phải đặt trên xe.', 'Both north poles face the card between them. The right magnet is on a cart.') },
        prompt: bi('Xe lăn rất dễ. Con đoán xe sẽ làm gì?', 'If the cart rolls freely, what might it do?'),
        options: [
          { text: bi('Lăn ra xa', 'Roll away') }, { text: bi('Lăn lại gần', 'Roll closer') }, { text: bi('Đứng yên vì bìa chắn lực', 'Stay still because the card stops the force') }
        ],
        answer: 0,
        reveal: bi('Hai cực N đẩy nhau. Nếu lực đủ mạnh hơn lực cản của xe thì xe lăn ra xa, dù hai thanh không chạm nhau và chỉ có bìa mỏng ở giữa. Lực ấy truyền qua khoảng trống bằng cách nào? Con sẽ tự tìm ra.', 'The N poles repel. If the force overcomes the cart\'s resistance, it rolls away even though the magnets do not touch and thin card is between them. How does that force cross the gap? You will find out.')
      },
      explore: {
        widget: 'p7-magnet/lab',
        intro: bi('Bàn thử có ba chế độ. Mỗi lần chỉ đổi một yếu tố. Ở chế độ La bàn, con tự kéo la bàn đi khắp nơi và để lại mũi tên. Không có mũi tên nào vẽ sẵn, hình từ trường do con tự dò ra.', 'The lab has three modes. Change one thing at a time. In Compass mode you drag the compass around and leave arrows yourself: no arrow is drawn for you, so you map the field.'),
        tasks: [
          { id: 'poles', auto: true, text: bi('Ở chế độ Hút và đẩy, con giữ nguyên khoảng cách, bấm Lật thanh bên phải rồi so hướng hai mũi tên lực trước và sau.', 'Push and pull mode. Keep the gap fixed, press Flip the right magnet and compare the two force arrows before and after.') },
          { id: 'distance', auto: true, text: bi('Giữ nguyên hai cực đối diện. Kéo thanh Khoảng cách từ xa vào gần, xem mũi tên lực dài ra hay ngắn lại.', 'Keep the same poles facing. Slide the gap from far to near and watch whether the force arrows grow or shrink.') },
          { id: 'probe', auto: true, text: bi('Ở chế độ La bàn, kéo la bàn đến ít nhất 4 vùng khác nhau (gần cực N, trên giữa thanh, gần cực S, phía dưới) và bấm Để lại mũi tên ở năm điểm.', 'Compass mode. Drag the compass to at least 4 different regions (near N, above the middle, near S, below) and press Leave an arrow at five points.') },
          { id: 'far', auto: true, text: bi('Bật Từ trường Trái Đất, rồi kéo la bàn ra thật xa thanh. Kim chỉ về đâu khi ở xa?', 'Switch Earth\'s field on, then drag the compass far from the bar. Where does the needle point when it is far away?') },
          { id: 'filings', auto: true, text: bi('Ở chế độ Mạt sắt, gõ nhẹ vào tờ bìa hai lần cho mạt sắt xếp hình, rồi bấm Hiện đường sức để so với các mũi tên con đã để lại.', 'Iron filings mode. Tap the card twice so the filings line up, then press Show field lines and compare with the arrows you left.') }
        ]
      },
      why: {
        blocks: [
          { type: 'chain', title: bi('Hai cực và lực giữa chúng', 'Two poles and the force between them'), items: [
            { svg: picHang, alt: bi('Thanh nam châm treo bằng sợi chỉ, đầu N quay về phía Bắc. Nam châm có đủ cực N và cực S.', 'A bar magnet hangs on a thread with its N end turned to the north. The magnet has both an N and an S pole.'),
              text: bi('Treo nam châm cho xoay tự do: một đầu quay về phía Bắc, gọi là **cực Bắc (N)**; đầu kia là **cực Nam (S)**.', 'Hang a magnet so it can turn freely: one end swings to the north. That is the **north pole (N)**; the other is the **south pole (S)**.') },
            { svg: picPoles, alt: bi('Trên: hai cực N đối diện, hai mũi tên đẩy ra xa. Dưới: cực N đối diện cực S, hai mũi tên kéo lại gần.', 'Top: two N poles face each other and the arrows push apart. Bottom: an N pole faces an S pole and the arrows pull together.'),
              text: bi('**Cùng tên** (N–N, S–S) thì **đẩy** nhau, **khác tên** (N–S) thì **hút** nhau. Nhìn hai đầu đối diện là đoán được.', '**Like poles** (N–N, S–S) **repel**; **unlike poles** (N–S) **attract**. Look at the two facing ends to predict which.') },
            { svg: picEqual, alt: bi('Hai nam châm đẩy nhau, hai mũi tên lực dài bằng nhau và ngược chiều. Một bàn tay giữ thanh bên trái.', 'Two magnets repel; the two force arrows are equal in length and opposite. A hand holds the left magnet.'),
              text: bi('Lực đặt lên cả hai thanh: hai mũi tên dài bằng nhau, ngược chiều. Tay giữ yên một thanh chỉ cân bằng lực ấy.', 'The force acts on both magnets: the arrows are equal and opposite. A hand holding one still just balances that force.') },
            { svg: picGap, alt: bi('Trên: hai nam châm gần nhau, tấm bìa ở giữa, mũi tên lực dài. Dưới: hai thanh xa nhau, mũi tên lực ngắn.', 'Top: two magnets close together with card between, long force arrows. Bottom: magnets far apart, short arrows.'),
              text: bi('Gần thì lực mạnh, xa thì yếu, và lực đi qua cả tấm bìa mỏng. Nam châm tác dụng từ xa, không cần chạm.', 'Close means strong, far means weak, and the force passes through thin card. A magnet acts at a distance, with no touching.') }
          ] },
          { type: 'figure', svg: breakFig, alt: bi('Một thanh nam châm bẻ đôi thành hai mảnh; mỗi mảnh vẫn có cực S và cực N.', 'A bar magnet broken into two pieces; each piece still has an S pole and an N pole.'), caption: bi('Bẻ đôi không tách được cực N khỏi cực S.', 'Breaking a magnet does not separate N from S.') },
          { type: 'callout', kind: 'myth', text: bi('**"Bẻ đôi thanh nam châm thì được một mảnh chỉ có cực N, một mảnh chỉ có cực S."** Không đúng, vì mỗi mảnh mới lại có đủ hai cực. Người ta chưa từng tìm thấy một cực từ đứng riêng một mình.', '**"Break a magnet and you get one piece with only N and one with only S."** Not so: each new piece again has both poles. A single pole on its own has never been found.') },
          { type: 'widget', widget: 'p7-magnet/materials' },
          { type: 'callout', kind: 'myth', text: bi('**"Nam châm hút mọi kim loại."** Thử với lon nước ngọt (nhôm) hay dây đồng: không hút. Chỉ sắt, thép, niken, cobalt và hợp kim của chúng mới là vật liệu từ. Kẹp giấy thép và lon đồ hộp có thép nên bị hút.', '**"A magnet attracts every metal."** Try a soft-drink can (aluminium) and copper wire: no clear pull. Only iron, steel, nickel, cobalt and their alloys are magnetic materials. Steel paper clips and food cans contain steel, so they are attracted.') },
          { type: 'chain', title: bi('Vì sao kẹp thép lại hút được kẹp thép khác?', 'Why can a steel clip pick up another steel clip?'), items: [
            { svg: picClipChain, alt: bi('Ba kẹp giấy thép treo nối nhau thành chuỗi dưới một nam châm.', 'Three steel paper clips hang in a chain under a magnet.'),
              text: bi('Chạm một kẹp thép vào nam châm: nó hút được kẹp thứ hai, rồi thứ ba, thành một chuỗi nhỏ.', 'Touch a steel clip to a magnet: it picks up a second clip, then a third, in a small chain.') },
            { svg: picTemp, alt: bi('Trái: kẹp treo dưới nam châm. Phải: nam châm nhấc đi, các kẹp rơi xuống bàn.', 'Left: clips hang under the magnet. Right: the magnet is lifted away and the clips fall.'),
              text: bi('Kéo nam châm ra, kẹp thường rơi. Vậy ở gần nam châm, mỗi kẹp thành nam châm yếu, tạm thời: đó là **nhiễm từ**.', 'Pull the magnet away and the clips usually fall. So near a magnet each clip is a weak, temporary magnet: **magnetisation**.') },
            { svg: picWhich, alt: bi('Đinh sắt và kẹp thép dính vào nam châm. Lon nhôm, dây đồng, thước nhựa, que gỗ nằm yên trên bàn.', 'An iron nail and a steel clip stick to the magnet. An aluminium can, copper wire, a plastic ruler and a wooden stick stay on the table.'),
              text: bi('Chỉ vật liệu từ mới nhiễm từ rõ. Nhôm, đồng, nhựa, gỗ thì không, nên nam châm không hút chúng.', 'Only magnetic materials magnetise clearly. Aluminium, copper, plastic and wood do not, so a magnet does not attract them.') },
            { svg: picSoftHard, alt: bi('Nam châm đã nhấc đi. Thanh sắt non thả rơi hết kẹp; thanh thép vẫn giữ kẹp.', 'The magnet has been taken away. The soft iron bar drops all its clips; the steel bar still holds its clips.'),
              text: bi('**Sắt non** nhiễm từ mạnh nhưng mất từ tính nhanh. **Thép** cứng khó nhiễm từ hơn nhưng giữ lâu, làm nam châm vĩnh cửu.', '**Soft iron** magnetises strongly but loses it fast. Hard **steel** is harder to magnetise but keeps it: permanent magnets.') }
          ] },
          { type: 'chain', title: bi('Từ lực đến hướng tại một điểm', 'From a force to a direction at a point'), items: [
            { svg: picRegion, alt: bi('Thanh nam châm ở giữa một vùng tô mờ quanh nó: từ trường.', 'A bar magnet in the middle of a shaded region around it: the magnetic field.'),
              text: bi('Không chạm mà vẫn đẩy hay hút: tác dụng lan ra trong không gian quanh nam châm. Vùng đó gọi là **từ trường**.', 'Push or pull with no touching: the effect spreads through the space around a magnet. That region is the **magnetic field**.') },
            { svg: picDetect, alt: bi('Một la bàn đặt gần thanh nam châm; kim xoay đi.', 'A compass placed near a bar magnet; the needle turns.'),
              text: bi('Từ trường không nhìn thấy, nhưng phát hiện được: đặt một kim nam châm nhỏ vào đó, kim bị lực từ làm quay.', 'The field cannot be seen, but we can detect it: put a small magnetic needle in it and the magnetic force turns it.') },
            { svg: picNeedle, alt: bi('Kim la bàn lớn; mũi tên xanh nối dài từ đầu N màu đỏ là hướng từ trường.', 'A large compass needle; a green arrow continuing from the red N end shows the field direction.'),
              text: bi('Kim la bàn quay tự do rồi đứng yên. Hướng đầu N của kim là **hướng của từ trường** tại chỗ đó (quy ước).', 'A freely turning needle settles. Where its N end points is **the field direction** at that spot (a convention).') },
            { svg: picTrace, alt: bi('Bốn la bàn nhỏ đặt dọc một đường cong nét đứt từ cực N vòng sang cực S; kim nào cũng chỉ dọc theo đường đó.', 'Four small compasses sit along a dashed curve from the N pole round to the S pole; each needle points along the curve.'),
              text: bi('Dời kim: ngoài cực N, kim chỉ ra xa; trên giữa thanh, kim chỉ về S. Nối các hướng lại: **đường sức từ**.', 'Move the needle: beyond N it points away; above the middle it points to S. Join the directions: a **field line**.') }
          ] },
          { type: 'check', question: q('c-gap', 'explain', 'Con đưa kim la bàn lại gần một thanh nam châm, không chạm. Kim xoay đi. Vì sao?', 'You bring a compass close to a bar magnet without touching it. The needle turns. Why?', [
            option('Từ trường của thanh tác dụng lực lên kim', 'The bar\'s magnetic field exerts a force on the needle', 'Kim là một nam châm nhỏ, xoay được trên trục. Lực từ của từ trường làm kim quay.', 'The needle is a small magnet free to pivot; the force from the field turns it.', true),
            option('Không khí giữa hai vật bị nén và đẩy kim xoay đi', 'Air between them is squeezed and pushes the needle round', 'Nếu là không khí thì kim phải xoay như nhau dù đổi cực. Nhưng đổi cực thanh thì kim đổi hướng, và kim vẫn xoay khi có tấm bìa ở giữa.', 'If air did it, the needle would turn the same way whichever pole faced it. But reversing the bar flips the needle, and it still turns with card in between.'),
            option('Kim bị hút bằng tĩnh điện như lược chải tóc hút giấy', 'The needle is pulled by static electricity, like a comb picking up paper', 'Tĩnh điện cần cọ xát và hút cả giấy vụn lẫn vật không từ tính. Ở đây không cọ xát, và nam châm không nhặt giấy.', 'Static needs rubbing and picks up scraps of paper and other non-magnetic things. There is no rubbing here, and a magnet does not pick up paper.')
          ], 'Kim quay tự do vẫn bị từ trường làm xoay, dù không chạm vào vật tạo ra từ trường.', 'A freely pivoting needle responds to a magnetic field without touching its source.') },
          { type: 'figure', widget: 'p7-magnet/fieldmap', alt: bi('Đường sức từ quanh thanh nam châm: đi ra từ N, đi vào S, mau ở gần cực.', 'Field lines around a bar magnet: leaving N, entering S, close together near the poles.'), caption: bi('Đường sức từ của thanh nam châm (hình dạng, không phải số đo).', 'Field lines of a bar magnet (shape only, not measurements).') },
          { type: 'chain', title: bi('Từ phổ và đường sức từ', 'The filings pattern and field lines'), items: [
            { svg: picSprinkle, alt: bi('Hai tấm bìa trên nam châm. Trước khi gõ, mạt sắt nằm lộn xộn. Sau khi gõ, mạt sắt xếp theo đường cong.', 'Two cards over a magnet. Before tapping, the filings lie every which way. After tapping, they line up in curves.'),
              text: bi('Rắc mạt sắt lên bìa trên nam châm, gõ nhẹ. Mỗi mạt nhiễm từ thành kim nam châm tí hon, xoay theo từ trường.', 'Sprinkle iron filings on card over a magnet and tap. Each filing becomes a tiny magnetic needle and turns with the field.') },
            { svg: picPattern, alt: bi('Mạt sắt xếp thành những đường cong nối cực N với cực S.', 'Iron filings form curves joining the N pole to the S pole.'),
              text: bi('Mạt sắt xếp thành những đường cong nối hai cực. Hình đó là **từ phổ**: nó cho thấy hình dạng đường sức từ.', 'The filings line up in curves joining the poles. This is the **field pattern**: it shows the shape of the field lines.') },
            { svg: picDense, alt: bi('Đường sức quanh thanh nam châm. Vòng đỏ ở cực N: đường sức mau. Vòng xanh ở xa: đường sức thưa.', 'Field lines around a bar magnet. Red ring at the N pole: lines close together. Blue ring far away: lines spread out.'),
              text: bi('Gần cực, mạt sắt dày, đường sức mau; xa dần thì thưa. Nơi đường sức mau, từ trường mạnh.', 'Near the poles the filings are dense and the lines close; farther away they spread out. Close lines mean a strong field.') },
            { svg: picLoop, alt: bi('Đường sức có mũi tên đi ra từ cực N, vòng sang cực S; trong thanh có mũi tên nét đứt từ S về N. Các đường không cắt nhau.', 'Field lines with arrows leave the N pole and curve round to the S pole; inside the bar a dashed arrow goes from S to N. The lines never cross.'),
              text: bi('Quy ước: ngoài thanh, đường sức ra từ N, vào S; trong thanh từ S về N, thành vòng kín. Chúng không cắt nhau.', 'Convention: outside the bar, lines leave N and enter S; inside, from S to N, making closed loops. They never cross.') }
          ] },
          { type: 'callout', kind: 'model', text: bi('Mô phỏng dựng đường sức từ hai cực ở hai đầu thanh, chỉ đúng hình bên ngoài; trong thanh vẽ nét đứt. Lực, độ mạnh, hình Trái Đất là mô hình lý tưởng, không phải số đo. Mạt sắt thật: rõ hay mờ tuỳ lượng.', 'The simulation builds field lines from two poles at the ends of the bar, so only the outside shape is right; the inside is dashed. Forces, field values and the Earth picture are an idealised model, not measurements. Real filings: clear or faint depending on how many.') },
          { type: 'chain', title: bi('La bàn chỉ Bắc vì Trái Đất là nam châm', 'A compass points north because the Earth is a magnet'), items: [
            { svg: picFar, alt: bi('La bàn đặt ngoài trời, xa mọi nam châm; kim chỉ về phía Bắc.', 'A compass outdoors, far from all magnets; the needle points north.'),
              text: bi('Đem la bàn ra xa mọi nam châm: kim vẫn chỉ Bắc–Nam. Phải có từ trường lớn chi phối kim: **từ trường Trái Đất**.', 'Take a compass far from all magnets: it still points north–south. A larger field must steer it: **the Earth\'s field**.') },
            { svg: picEarth, alt: bi('Trái Đất có một thanh nam châm bên trong, cực S ở phía Bắc địa lí, cực N ở phía Nam. Đầu N của kim la bàn bị hút về phía Bắc.', 'The Earth with a bar magnet inside: its S pole towards geographic north, its N pole towards the south. The compass needle\'s N end is drawn north.'),
              text: bi('Trái Đất như nam châm khổng lồ. Đầu N của kim bị hút về Bắc, nên gần Bắc địa lí là cực **loại S**.', 'The Earth acts like a giant magnet. The needle\'s N end is drawn north, so near geographic north is an **S-type** pole.') },
            { svg: picDip, alt: bi('Trái Đất với các đường sức từ. La bàn ở gần cực có kim chúc xuống đất; la bàn ở giữa có kim song song mặt đất.', 'The Earth with its field lines. A compass near a pole has its needle dipping into the ground; one in the middle has its needle level with the ground.'),
              text: bi('Kim chỉ gần Bắc địa lí, lệch tuỳ nơi (độ từ thiên), ở nước ta nhỏ. Gần cực, đường sức cắm xuống: kim nghiêng.', 'The needle points close to geographic north, off by an amount that depends on place (declination); small in Vietnam. Near the poles the lines dive down: the needle tilts.') },
            { svg: picNear, alt: bi('La bàn đặt cạnh nam châm trên cửa tủ lạnh; kim quay về phía nam châm thay vì chỉ Bắc.', 'A compass beside a magnet on a fridge door; the needle turns towards the magnet instead of north.'),
              text: bi('Từ trường Trái Đất khá yếu: nam châm nhỏ ở gần (loa, khoá túi) át được. Dò hướng: tránh xa nam châm, đồ sắt.', 'Earth\'s field is fairly weak: a small nearby magnet (speaker, bag clasp) overpowers it. To find direction, keep away from magnets and iron.') }
          ] },
          { type: 'widget', widget: 'p7-magnet/earth' },
          { type: 'check', question: q('c-earth', 'explain', 'Đầu N của kim la bàn chỉ về phía Bắc địa lí. Từ đó suy ra gì về từ cực của Trái Đất ở gần phía Bắc địa lí?', 'The N end of a compass points to geographic north. What follows about the Earth\'s magnetic pole near geographic north?', [
            option('Nó là cực loại S, vì cực khác tên mới hút đầu N', 'It is an S-type pole, because only an unlike pole draws the N end', 'Đầu N của kim bị hút về phía Bắc; cực khác tên mới hút nhau, nên từ cực ở đó là loại S.', 'The needle\'s N end is drawn north, and only unlike poles attract, so the pole there is of the S kind.', true),
            option('Nó thuộc loại cực N, vì tên của nó có chữ "Bắc"', 'It is an N-type pole, because its name has "north" in it', 'Tên cực của nam châm chỉ nói loại cực, không tuỳ theo chữ "Bắc" địa lí. Hai cực N sẽ đẩy nhau chứ không hút kim.', 'A magnet\'s pole name tells its kind, not a place name. Two N poles would repel the needle instead of drawing it.'),
            option('Nó đẩy đầu N của kim, nên kim quay ngược về phía Nam', 'It pushes the needle\'s N end, so the needle turns round to the south', 'Kim chỉ Bắc, tức đầu N bị kéo về phía đó chứ không bị đẩy. Cực đẩy đầu N phải là cực N, mà kim không chỉ về phía ấy.', 'The needle points north: its N end is pulled that way, not pushed. A pole that pushes the N end would have to be N, and the needle does not point there.')
          ], 'Kim la bàn bị kéo về phía Bắc, nên ở đó có cực từ khác tên với đầu N của kim: cực S theo cách gọi nam châm.', 'The needle is drawn north, so a pole unlike its N end sits there: an S pole in magnet terms.') }
        ]
      },
      summary: {
        figure: { svg: figMap, alt: bi('Sơ đồ: ở giữa là Nam châm, bốn nhánh. Một: hai cực cùng tên đẩy nhau, khác tên hút nhau. Hai: nam châm hút đinh sắt và kẹp thép, không hút lon nhôm, dây đồng, thước nhựa, que gỗ. Ba: đường sức đi ra từ N, vào S. Bốn: Trái Đất là nam châm khổng lồ, kéo đầu N của kim la bàn về phía Bắc.', 'Diagram: Magnets in the centre, four branches. One: like poles repel, unlike poles attract. Two: a magnet picks up an iron nail and a steel clip, not an aluminium can, copper wire, plastic ruler or wooden stick. Three: field lines leave N and enter S. Four: the Earth is a giant magnet that draws a compass needle\'s N end to the north.'),
          caption: bi('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picPoles, alt: bi('Cùng tên đẩy, khác tên hút.', 'Like poles repel, unlike poles attract.'),
            text: bi('Cùng tên đẩy nhau, khác tên hút nhau. Bẻ đôi vẫn đủ hai cực.', 'Like poles repel, unlike attract. A broken magnet still has both poles.') },
          { svg: picWhich, alt: bi('Nam châm hút sắt, thép; không hút nhôm, đồng, nhựa, gỗ.', 'A magnet attracts iron and steel, not aluminium, copper, plastic or wood.'),
            text: bi('Chỉ hút rõ sắt, thép, niken, cobalt; không hút nhôm, đồng, nhựa, gỗ.', 'It clearly attracts only iron, steel, nickel, cobalt; not aluminium, copper, plastic, wood.') },
          { svg: picNeedle, alt: bi('Đầu N của kim la bàn chỉ hướng từ trường.', 'The compass needle\'s N end shows the field direction.'),
            text: bi('Quanh nam châm có từ trường; đầu N la bàn chỉ hướng từ trường.', 'A magnet has a field around it; a compass N end shows its direction.') },
          { svg: picLoop, alt: bi('Đường sức đi ra từ N, vào S.', 'Field lines leave N and enter S.'),
            text: bi('Từ phổ cho thấy đường sức: ra N, vào S; mau là mạnh.', 'Filings show the field lines: out of N, into S; close means strong.') },
          { svg: picEarth, alt: bi('Trái Đất là nam châm khổng lồ; kim la bàn chỉ Bắc.', 'The Earth is a giant magnet; a compass points north.'),
            text: bi('Trái Đất là nam châm khổng lồ, nên la bàn chỉ Bắc.', 'The Earth is a giant magnet, so a compass points north.') }
        ],
        links: [
          { lesson: 'p7-electromagnet', note: bi('Bài sau: dòng điện cũng tạo ra từ trường. Ống dây quấn quanh lõi sắt non thành nam châm bật tắt được.', 'Next: an electric current also makes a field. A coil round a soft iron core becomes a magnet you can switch on and off.') }
        ]
      },
      practice: {
        questions: [
          q('p-two-s', 'what-if', 'Hai đầu N đẩy nhau. Nếu con lật cả hai thanh để hai đầu S đối diện, điều gì xảy ra?', 'Two N ends repel. If you flip both bars so two S ends face, what happens?', [
            option('Vẫn đẩy nhau, vì S đối diện S cũng là cùng tên', 'They still repel, because S facing S is also a like pair', 'Hai đầu đối diện cùng tên thì đẩy nhau, N–N hay S–S đều vậy, như bàn thử đã cho thấy.', 'Any facing pair with the same name repels; N–N or S–S, as the lab showed.', true),
            option('Chuyển sang hút, vì lật thanh làm lực đổi chiều', 'They attract, because flipping a bar reverses the force', 'Chỉ lật **một** thanh mới đổi đẩy thành hút. Lật cả hai thì hai đầu đối diện vẫn cùng tên.', 'Flipping ONE bar turns push into pull. Flip both and the facing ends still share a name.'),
            option('Hết lực, vì chỉ cực N mới đẩy được cực khác', 'The force vanishes, because only an N pole can push', 'Cực S cũng là cực từ thật sự và cũng đẩy cực S. Lật thanh không làm mất từ tính.', 'An S pole is just as real and also pushes another S pole. Flipping a bar does not remove magnetism.')
          ], 'Hãy so tên hai đầu đang đối diện. Quy tắc giống nhau với cặp N–N và cặp S–S.', 'Compare the names of the two facing ends. The rule is the same for N–N and S–S.'),
          q('p-two-arrows', 'find-error', 'Bình nói: "Tay mình giữ thanh này đứng yên, nên nó không chịu lực từ nào cả." Con kiểm tra lời Bình bằng cách nào?', 'Binh says: "My hand holds this magnet still, so it feels no magnetic force." How would you check his claim?', [
            option('Giữ chặt hơn, nếu thanh vẫn đứng yên thì chắc chắn không có lực', 'Hold it tighter; if it stays still there is surely no force', 'Giữ chặt hơn chỉ cho thấy tay cân bằng được lực, không cho biết lực có hay không.', 'Holding tighter only shows the hand balances the force; it cannot tell whether a force exists.'),
            option('Đặt thanh lên xe nhẹ, đưa thanh kia lại gần xem xe có lăn không', 'Put it on a light cart, bring the other bar near and see if the cart rolls', 'Bỏ tay ra và để thanh tự do thì lực không còn bị tay cân bằng, nên xe lăn chứng tỏ có lực.', 'With no hand balancing it, a rolling cart shows a force was there all along.', true),
            option('Chỉ nhìn thanh thứ hai, nếu nó chạy thì chỉ riêng nó chịu lực', 'Only watch the second bar: if it moves, only it feels a force', 'Lực từ luôn có ở cả hai thanh, bằng nhau và ngược chiều. Thanh thứ nhất bị tay giữ nên không chạy.', 'The force acts on both bars, equal and opposite. The first one just does not move because a hand holds it.')
          ], 'Một vật đứng yên vẫn có thể chịu lực. Lực từ lên hai thanh bằng nhau và ngược chiều, còn tay chỉ cân bằng lực lên thanh được giữ.', 'An object can feel a force while resting. The forces on the two magnets are equal and opposite; the hand just balances the force on the held bar.'),
          q('p-distance', 'explain', 'Muốn biết khoảng cách ảnh hưởng thế nào đến lực từ trong bàn thử, con chọn hai lượt nào?', 'Which two runs let you test the effect of distance on the magnetic force in the lab?', [
            option('Một lượt N–S ở gần và một lượt N–N ở xa', 'One N–S run close and one N–N run far', 'Đổi cả cực lẫn khoảng cách thì con không biết lực khác nhau là do cái nào.', 'Changing both the poles and the gap leaves you unable to tell which caused the difference.'),
            option('Hai lượt N–N ở đúng cùng một khoảng cách', 'Two N–N runs at exactly the same gap', 'Lặp lại giúp kiểm tra lại kết quả, nhưng khoảng cách chưa hề thay đổi.', 'Repeating checks consistency, but the gap has not changed.'),
            option('Hai lượt cùng cặp cực, một gần một xa', 'Two runs with the same poles, one close, one far', 'Giữ nguyên hai đầu và hai thanh, chỉ đổi khoảng cách, nên mọi khác biệt đến từ khoảng cách.', 'Same poles and bars, only the gap changes, so any difference comes from the gap.', true)
          ], 'Muốn thử một yếu tố, đổi đúng yếu tố đó và giữ các điều kiện còn lại như cũ.', 'To test one factor, change that factor and keep every other condition the same.'),
          q('p-compass-end', 'explain', 'Thanh nằm ngang, S bên trái, N bên phải. La bàn đặt trên trục của thanh, ngoài đầu N. Bỏ qua các từ trường khác. Đầu N của kim chỉ về đâu?', 'A horizontal bar has S on the left and N on the right. A compass is on the axis beyond N. Ignore other fields. Where does its N end point?', [
            option('Sang trái, vì đầu N của kim bị hút về cực S của thanh', 'Left, because the needle\'s N end is drawn to the bar\'s S pole', 'Cực S ở xa, còn cực N của thanh ở sát kim và đẩy đầu N mạnh hơn. Ở chế độ La bàn, kim ở đây chỉ ra xa thanh.', 'The S pole is far while the bar\'s N pole is right beside the needle and pushes its N end harder. In Compass mode the needle here points away from the bar.'),
            option('Sang phải, vì đầu N của kim bị cực N của thanh đẩy ra', 'Right, because the needle\'s N end is pushed away by the bar\'s N pole', 'Ngoài cực N trên trục, từ trường hướng ra khỏi thanh, nên đầu N của kim chỉ ra xa.', 'On the axis beyond N the field points out of the bar, so the needle\'s N end points away.', true),
            option('Lên trên trang giấy, vì kim luôn chỉ hướng Bắc', 'Up the page, because a compass always points north', 'Đề đã bỏ qua từ trường Trái Đất. Ngay sát thanh, từ trường thanh mạnh hơn nhiều nên kim chỉ theo thanh.', 'Earth\'s field is ignored here. Right next to the bar its field is far stronger, so the needle follows it.')
          ], 'Đầu N của kim chỉ hướng từ trường tại điểm đặt kim. Ngoài cực N trên trục, hướng đó đi ra xa thanh.', 'The N end follows the local field. On the axis beyond N, that direction is away from the magnet.'),
          q('p-move', 'what-if', 'Thanh vẫn có S bên trái, N bên phải. Con dời la bàn từ bên phải của thanh, trên trục, sang điểm ngay trên giữa thanh. Bỏ qua các từ trường khác. Đầu N của kim đổi thế nào?', 'Keep S on the left and N on the right. Move a compass from the right of the axis to directly above the middle. Ignore other fields. What happens to its N end?', [
            option('Ban đầu chỉ phải, sau đó chỉ trái', 'It points right first, then left', 'Ngoài đầu N, từ trường hướng ra xa thanh. Ngay trên giữa thanh, từ trường hướng từ phía N về phía S.', 'Beyond N the field points away from the bar. Directly above the middle it runs from the N side towards S.', true),
            option('Vẫn chỉ phải, vì thanh không bị lật', 'It still points right, because the bar was not flipped', 'Thanh giữ nguyên nhưng la bàn đã sang chỗ khác, và hướng từ trường đổi theo chỗ.', 'The bar is unchanged but the compass is somewhere else, and field direction depends on place.'),
            option('Chỉ thẳng xuống tâm thanh, vì thanh hút kim', 'It points straight down at the bar\'s centre, because the bar pulls it in', 'Kim không chỉ vào tâm thanh. Hai cực ở hai đầu cùng tác dụng, nên kim nằm song song với thanh.', 'The needle does not aim at the centre. Both end poles act, so it lies parallel to the bar.')
          ], 'Hướng từ trường khác nhau ở những chỗ khác nhau quanh cùng một thanh.', 'Field direction differs from place to place around the same magnet.'),
          { id: 'p-lines', type: 'mcq', kind: 'find-error',
            prompt: bi('Mai nói: "Giữa hai nét đường sức không có từ trường." Con dùng la bàn kiểm tra lời Mai ra sao?', 'Mai says: "There is no magnetic field between two drawn field lines." How could you check with a compass?'),
            options: [
              option('Đặt la bàn đúng lên một nét đã vẽ, kim chỉ dọc nét là đủ', 'Put the compass exactly on one drawn line; a needle along it is enough', 'Một điểm nằm trên nét không kiểm tra được chỗ ở giữa hai nét.', 'A point on a line cannot test the space between two lines.'),
              option('Đặt la bàn giữa hai nét, xem kim còn quay theo một hướng không', 'Put the compass between two lines and see if the needle still settles in one direction', 'Con đang thử đúng chỗ Mai nói không có từ trường.', 'You are testing exactly where Mai says there is no field.', true),
              option('Nhìn mạt sắt, chỗ nào không có mạt sắt thì không có từ trường', 'Look at iron filings: where there are none, there is no field', 'Mạt sắt chỉ là cách để ta nhìn thấy từ trường. Chỗ ít mạt vẫn có từ trường, chỉ là yếu hơn.', 'Filings are only a way of seeing the field; where there are few, the field is just weaker.')
            ],
            explain: bi('Đường sức chỉ vẽ một số hướng đại diện của từ trường. Từ trường vẫn có ở giữa các nét đã vẽ.', 'Field lines show only some sample directions. The field also exists between the drawn lines.') },
          { id: 'p-break', type: 'numeric', kind: 'predict',
            prompt: bi('Con bẻ một thanh nam châm thành 3 mảnh. Tổng cộng có bao nhiêu cực từ (tính cả cực N và cực S) trên ba mảnh?', 'You break a bar magnet into 3 pieces. How many magnetic poles (N and S together) are there on the three pieces in total?'),
            answer: 6, tolerance: 0, unit: bi('cực', 'poles'),
            commonErrors: [
              { value: 2, feedback: bi('2 cực là của thanh còn nguyên. Mỗi mảnh bẻ ra lại tự có đủ N và S.', '2 poles belong to the unbroken bar. Every new piece gets its own N and S.') },
              { value: 3, feedback: bi('Mỗi mảnh không chỉ có một cực. Mảnh nào cũng có cả N lẫn S, nên đếm 2 cực mỗi mảnh.', 'A piece does not have just one pole. Each has both N and S, so count 2 per piece.') },
              { value: 4, feedback: bi('4 cực là của hai mảnh. Có ba mảnh thì mỗi mảnh 2 cực.', '4 poles belong to two pieces. With three pieces, count 2 each.') }
            ],
            wrongFeedback: bi('Nhớ lại hình bẻ đôi: mỗi mảnh vẫn có đủ hai cực. Có mấy mảnh thì nhân với 2.', 'Recall the broken-magnet picture: each piece still has both poles. Multiply the number of pieces by 2.'),
            explain: bi('Cực N và cực S luôn đi cùng nhau. Có 3 mảnh, mỗi mảnh 2 cực, nên tổng cộng 6 cực.', 'N and S always come together: 3 pieces, 2 poles each, 6 poles in total.') },
          { id: 'p-materials', type: 'classify', kind: 'real-world',
            prompt: bi('Con đưa một nam châm tủ lạnh lại gần từng vật. Vật nào bị hút rõ?', 'You hold a fridge magnet near each object. Which are clearly attracted?'),
            buckets: [ { id: 'yes', label: bi('Bị hút rõ', 'Clearly attracted') }, { id: 'no', label: bi('Không bị hút rõ', 'Not clearly attracted') } ],
            items: [
              { text: bi('Ghim bấm giấy bằng thép', 'Steel staple'), bucket: 'yes', feedback: bi('Thép chứa sắt nên bị hút.', 'Steel contains iron, so it is attracted.') },
              { text: bi('Nồi nhôm', 'Aluminium pan'), bucket: 'no', feedback: bi('Nhôm không phải vật liệu từ, nồi nhôm không hút nam châm.', 'Aluminium is not a magnetic material, so the pan does not attract a magnet.') },
              { text: bi('Đinh sắt', 'Iron nail'), bucket: 'yes', feedback: bi('Sắt là vật liệu từ điển hình.', 'Iron is the classic magnetic material.') },
              { text: bi('Chìa khoá bằng đồng thau', 'Brass key'), bucket: 'no', feedback: bi('Đồng thau (đồng pha kẽm) không bị hút rõ.', 'Brass (copper and zinc) is not clearly attracted.') },
              { text: bi('Ly thuỷ tinh', 'Glass cup'), bucket: 'no', feedback: bi('Thuỷ tinh không phải vật liệu từ.', 'Glass is not a magnetic material.') },
              { text: bi('Lưỡi kéo bằng thép', 'Steel scissor blade'), bucket: 'yes', feedback: bi('Thép thường bị hút, và kéo còn dễ bị nhiễm từ nhẹ. Riêng inox (thép không gỉ), nhiều loại hút rất yếu hoặc không hút.', 'Ordinary steel is attracted; scissors can even pick up a little magnetism. Stainless steel is the exception: many kinds are weakly attracted or not at all.') },
              { text: bi('Thìa nhựa', 'Plastic spoon'), bucket: 'no', feedback: bi('Nhựa không bị nam châm hút dù là vật cứng.', 'Plastic is not attracted, however hard it is.') },
              { text: bi('Ốc vít sắt', 'Iron screw'), bucket: 'yes', feedback: bi('Ốc vít sắt bị hút như đinh sắt.', 'An iron screw is attracted like an iron nail.') }
            ],
            explain: bi('Vật bị hút rõ khi làm bằng sắt, thép, niken hoặc cobalt. Vật có là kim loại hay không thì chưa quyết định được.', 'A clear attraction needs iron, steel, nickel or cobalt; being a metal or not is not what decides.') }
        ]
      },
      apply: {
        intro: bi('Con có thể dùng một nam châm hoặc la bàn để kiểm tra các ý vừa học ở nhà và ngoài trời.', 'You can use a magnet or compass to test these ideas at home and outdoors.'),
        questions: [
          q('a-fridge', 'real-world', 'Nam châm dính vào cánh tủ lạnh qua một tờ giấy mỏng. Điều chắc chắn nhất con rút ra là gì?', 'A magnet sticks to a fridge door through a sheet of paper. What is the safest conclusion?', [
            option('Tờ giấy mỏng không chặn được lực từ', 'A thin sheet of paper does not block the magnetic force', 'Nam châm vẫn tác dụng qua một khoảng nhỏ, cũng như xe đồ chơi bị đẩy qua tấm bìa ở bước đầu.', 'The magnet still acts across a small gap, just like the toy cart pushed through card at the start.', true),
            option('Tờ giấy đã nhiễm từ nên hút cả nam châm', 'The paper has become magnetised and pulls the magnet', 'Giấy không phải vật liệu từ nên không nhiễm từ. Lực là giữa nam châm và cánh tủ bằng thép.', 'Paper is not a magnetic material, so it does not magnetise. The force is between the magnet and the steel door.'),
            option('Mọi vật bằng kim loại đều hút nam châm qua giấy', 'Every metal object attracts a magnet through paper', 'Chỉ cánh tủ bằng thép được thử. Nhôm hay đồng sẽ không giữ nam châm như vậy.', 'Only a steel door was tested. Aluminium or copper would not hold a magnet like this.')
          ], 'Nam châm có thể hút thép qua khoảng cách nhỏ. Một phép thử với một vật liệu chưa cho biết điều gì về mọi vật liệu.', 'A magnet can attract steel across a small gap. A test with one material says nothing about all materials.'),
          q('a-hike', 'real-world', 'Con đặt la bàn sát khoá túi có nam châm, kim lệch đi. Con nên làm gì trước khi dò đường?', 'Your compass shifts when it sits beside a magnetic bag clasp. What should you do before finding your way?', [
            option('Đọc ngay, vì Bắc địa lí đâu có đổi', 'Read it now, since geographic north does not change', 'Bắc địa lí không đổi, nhưng nam châm ở khoá đang kéo kim lệch khỏi hướng Bắc.', 'North does not change, but the clasp magnet is pulling the needle away from it.'),
            option('Đem la bàn ra xa khoá rồi đọc khi kim đứng yên', 'Move the compass away from the clasp and read it once the needle settles', 'Ra xa thì từ trường của khoá yếu đi, kim lại chủ yếu theo từ trường Trái Đất.', 'Farther away the clasp\'s field weakens and the needle mostly follows Earth\'s field again.', true),
            option('Xoay mặt số cho chữ N nằm trên cùng rồi đọc', 'Turn the dial so N is on top, then read it', 'Xoay mặt số chỉ đổi chỗ chữ, kim vẫn bị nam châm kéo lệch.', 'Turning the dial only moves the letters; the needle is still dragged off by the magnet.')
          ], 'Khi dò hướng, để la bàn xa nam châm và đồ sắt để kim theo từ trường Trái Đất.', 'To find a direction, keep a compass clear of magnets and iron so it follows Earth\'s field.'),
          { id: 'a-order', type: 'order', kind: 'real-world',
            prompt: bi('Con muốn nhìn từ phổ của một thanh nam châm. Sắp xếp các việc theo đúng thứ tự.', 'You want to see the filings pattern of a bar magnet. Put the steps in the right order.'),
            items: [
              { text: bi('Đặt một tờ bìa phẳng lên thanh nam châm', 'Lay a flat card on the bar magnet') },
              { text: bi('Rắc đều một lớp mạt sắt mỏng lên tờ bìa', 'Sprinkle a thin, even layer of iron filings on the card') },
              { text: bi('Gõ nhẹ vào mép tờ bìa vài lần', 'Tap the edge of the card a few times') },
              { text: bi('Nhìn các đường cong mạt sắt tạo ra giữa hai cực', 'Look at the curves the filings make between the poles') }
            ],
            wrongFeedback: bi('Phải có bìa nằm trên nam châm rồi mới rắc mạt sắt, và phải gõ nhẹ để mạt sắt xoay theo từ trường rồi mới quan sát.', 'The card must be on the magnet before the filings go on, and you must tap so the filings can turn with the field before you look.'),
            explain: bi('Tờ bìa đỡ mạt sắt, gõ nhẹ giúp mạt sắt thắng ma sát để xoay theo từ trường, và hình hiện ra là từ phổ.', 'The card carries the filings, tapping lets them overcome friction and turn with the field, and the pattern that appears is the field pattern.') },
          q('a-earth', 'real-world', 'Lan nói: "La bàn chỉ Bắc vì Trái Đất là một nam châm lớn." Hùng nói: "Vì cực Bắc hút mọi kim loại, kim cũng là kim loại." Ai gần đúng hơn?', 'Lan says: "A compass points north because the Earth is a big magnet." Hung says: "The north pole attracts every metal, and the needle is metal." Who is closer?', [
            option('Hùng, vì kim bằng kim loại nên bị cực Bắc hút', 'Hung, because the needle is metal and is drawn to the north pole', 'Nếu cực Bắc hút mọi kim loại thì nó phải hút cả lon nhôm và dây đồng, mà ta đã thấy chúng không bị hút.', 'If the north pole pulled every metal it would pull aluminium cans and copper wire, which we saw are not attracted.'),
            option('Lan, vì kim là nam châm nhỏ trong từ trường lớn', 'Lan, because the needle is a small magnet in a big field', 'Kim la bàn là một nam châm nhỏ quay tự do; từ trường Trái Đất làm nó xoay về hướng Bắc–Nam.', 'A compass needle is a small free magnet; Earth\'s field turns it north–south.', true),
            option('Cả hai sai, vì kim tự quay theo hướng Mặt Trời mọc', 'Both are wrong, because the needle turns by itself towards the sunrise', 'Kim vẫn chỉ Bắc ở trong nhà và ban đêm, không liên quan đến Mặt Trời.', 'The needle still points north indoors and at night, so the Sun is not the cause.')
          ], 'Kim la bàn là một nam châm nhỏ; từ trường Trái Đất làm nó xoay chỉ hướng Bắc–Nam.', 'The needle is a small magnet; Earth\'s field turns it to point north–south.'),
          q('a-safe', 'real-world', 'Nam châm tròn nhỏ rất mạnh bán làm đồ chơi hoặc đồ dùng. Cách dùng nào an toàn?', 'Small, very strong round magnets are sold as toys and gadgets. Which use is safe?', [
            option('Cho em bé chơi vì nam châm không có điện nên không nguy hiểm', 'Let a baby play with them, since a magnet carries no electricity and is harmless', 'Nuốt nhiều viên nam châm có thể làm chúng hút nhau qua thành ruột và gây tổn thương nặng.', 'Swallowing several can make them pull together through the gut wall and cause serious harm.'),
            option('Dán lên lưng điện thoại cho chắc, gần thẻ ngân hàng', 'Stick one on the back of a phone beside a bank card', 'Nam châm mạnh có thể làm hỏng dải từ của thẻ và làm la bàn trong điện thoại chỉ sai hướng.', 'A strong magnet can damage a card\'s magnetic strip and send a phone\'s compass in the wrong direction.'),
            option('Cất trong hộp, xa thẻ từ, điện thoại và tầm tay trẻ nhỏ', 'Store in a box, away from cards, phones and small children', 'Cất riêng tránh được cả hai nguy cơ: trẻ nhỏ nuốt phải và nam châm làm hỏng thẻ, la bàn.', 'Keeping them apart avoids both hazards: small children swallowing them, and damage to cards and compasses.', true)
          ], 'Nam châm mạnh nên cất riêng, xa thẻ có dải từ, điện thoại và trẻ nhỏ.', 'Keep strong magnets stored apart, away from magnetic-strip cards, phones and small children.')
        ],
        mission: bi('Đi quanh nhà với một nam châm tủ lạnh. Chọn 8 vật, đoán trước vật nào bị hút rồi mới thử và ghi vào bảng hút / không hút. Tìm một vật làm con bất ngờ. Giữ nam châm cách xa điện thoại và thẻ ngân hàng, không cho em nhỏ ngậm.', 'Walk round your home with a fridge magnet. Pick 8 objects, predict which will be attracted before testing, and record them in an attract / no-attract table. Find one that surprises you. Keep the magnet away from phones and bank cards, and do not let small children put it in their mouths.')
      },
      review: {
        cards: [
          card('r-poles', 'Hai nam châm đặt N đối diện N, rồi N đối diện S. Lực khác nhau thế nào?', 'Two magnets face N to N, then N to S. How does the force differ?', 'N–N (cùng tên) đẩy nhau; N–S (khác tên) hút nhau. S–S cũng đẩy.', 'N–N (like) repels; N–S (unlike) attracts. S–S also repels.'),
          card('r-break', 'Bẻ đôi một thanh nam châm thì được gì?', 'What do you get by breaking a magnet in two?', 'Hai nam châm nhỏ, mỗi cái có đủ cực N và cực S. Không tách riêng được một cực.', 'Two smaller magnets, each with both N and S. A pole cannot be separated on its own.'),
          card('r-metal', 'Nam châm có hút mọi kim loại không? Cho ví dụ.', 'Does a magnet attract every metal? Give an example.', 'Không. Hút rõ sắt, thép, niken, cobalt (kẹp thép bị hút); nhôm và đồng thì không.', 'No. Iron, steel, nickel, cobalt are attracted (a steel clip is); aluminium and copper are not.'),
          card('r-induce', 'Vì sao một kẹp thép chạm nam châm lại hút được kẹp khác?', 'Why can a steel clip touching a magnet pick up another clip?', 'Nó bị nhiễm từ, tạm thời thành nam châm yếu; kéo nam châm ra thì mất.', 'It is magnetised and becomes a weak temporary magnet; it fades when the magnet is removed.'),
          card('r-field', 'Đầu N của kim la bàn đứng yên cho ta biết gì?', 'What does the N end of a settled compass needle tell you?', 'Hướng của từ trường tại chỗ đặt kim.', 'The direction of the magnetic field where the needle sits.'),
          card('r-lines', 'Đường sức từ ngoài thanh nam châm đi theo chiều nào, mau hay thưa nói lên điều gì?', 'Which way do field lines run outside a bar magnet, and what does their spacing tell you?', 'Đi ra từ N, vào S. Mau là từ trường mạnh (gần cực), thưa là yếu (xa).', 'Out of N, into S. Close together means strong (near poles), spread out means weak (far).'),
          card('r-filings', 'Làm sao thấy được hình dạng của từ trường bằng mạt sắt?', 'How can iron filings show the shape of a field?', 'Rắc mạt sắt lên bìa đặt trên nam châm, gõ nhẹ: mạt sắt xoay theo từ trường, tạo từ phổ.', 'Sprinkle filings on card over a magnet and tap: they turn with the field and make the pattern.'),
          card('r-earth', 'Vì sao la bàn chỉ hướng Bắc?', 'Why does a compass point north?', 'Kim là nam châm nhỏ; Trái Đất như nam châm khổng lồ nên từ trường của nó xoay kim về Bắc–Nam.', 'The needle is a small magnet; the Earth acts like a giant magnet and its field turns the needle north–south.'),
          card('r-hike', 'Vì sao khi dò hướng phải để la bàn xa nam châm và đồ sắt?', 'Why keep a compass away from magnets and iron when finding direction?', 'Từ trường Trái Đất yếu; nam châm gần kim át được nó và làm kim lệch khỏi hướng Bắc.', 'Earth\'s field is weak; a magnet near the needle overpowers it and pulls the needle off north.'),
          card('r-next', 'Dòng điện chạy trong dây có tạo ra từ trường không? (nối sang bài sau)', 'Does a current in a wire make a magnetic field? (link to the next lesson)', 'Có: đặt la bàn gần dây có dòng, kim lệch. Quấn dây quanh lõi sắt non ta được nam châm điện.', 'Yes: a compass near a live wire turns. Wind the wire round a soft iron core for an electromagnet.')
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("p7-magnet", {
 "figures": {
  "p-two-arrows": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"36\" y=\"132\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"94\" y=\"132\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"65\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"123\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"216\" y=\"132\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"274\" y=\"132\" width=\"58\" height=\"32\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"245\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"303\" y=\"154\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"74\" y=\"24\" width=\"252\" height=\"62\" rx=\"12\" fill=\"#ffffff\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"50\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#c2410c\">Thanh trái không chịu lực?</text><text class=\"en\" x=\"200\" y=\"69\" text-anchor=\"middle\" font-size=\"14\" fill=\"#c2410c\">No force on left bar?</text></g><circle cx=\"356\" cy=\"148\" r=\"20\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"356\" y=\"156\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Hai thanh nam châm gần nhau, tay Bình giữ chặt thanh trái kèm câu hỏi không chịu lực từ.",
    "en": "Two bar magnets close together, left one held still by Binh asking if it feels no magnetic force."
   }
  },
  "p-move": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"110\" y=\"118\" width=\"75\" height=\"34\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"185\" y=\"118\" width=\"75\" height=\"34\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"147.5\" y=\"141\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"222.5\" y=\"141\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><circle cx=\"326\" cy=\"135\" r=\"24\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><path d=\"M322,108 Q304,44 206,52\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/><circle cx=\"185\" cy=\"54\" r=\"26\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><text x=\"185\" y=\"63\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Nam châm S–N với mũi tên nét đứt dời la bàn sang vị trí mới kèm dấu hỏi.",
    "en": "Bar magnet S–N with dashed arrow moving a compass from the N end to a new spot with ?."
   }
  },
  "p-lines": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"74\" y=\"102\" width=\"60\" height=\"32\" rx=\"3\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><rect x=\"134\" y=\"102\" width=\"60\" height=\"32\" rx=\"3\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"2\"/><text x=\"104\" y=\"125\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">N</text><text x=\"164\" y=\"125\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">S</text><path d=\"M84,102 C84,60 184,60 184,102\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"140,70 130,65 130,75\" fill=\"#475569\"/><path d=\"M76,102 C38,26 230,26 192,102\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"140,44 130,39 130,49\" fill=\"#475569\"/><path d=\"M84,134 C84,176 184,176 184,134\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"140,166 130,161 130,171\" fill=\"#475569\"/><path d=\"M76,134 C38,210 230,210 192,134\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"140,192 130,187 130,197\" fill=\"#475569\"/><circle cx=\"134\" cy=\"58\" r=\"4.5\" fill=\"#dc2626\"/><text x=\"150\" y=\"63\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">X</text><rect x=\"230\" y=\"18\" width=\"162\" height=\"100\" rx=\"12\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"48\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">Mai: \"Ở X không</text><text class=\"en\" x=\"311\" y=\"66\" text-anchor=\"middle\" font-size=\"13\" fill=\"#9a3412\">Mai: \"No field</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"311\" y=\"88\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#9a3412\">có từ trường?\"</text><text class=\"en\" x=\"311\" y=\"106\" text-anchor=\"middle\" font-size=\"13\" fill=\"#9a3412\">at X?\"</text></g></svg>",
   "alt": {
    "vi": "Thanh nam châm có vài đường sức từ cong, chấm điểm X giữa hai đường kèm câu hỏi của Mai.",
    "en": "Bar magnet with curved field lines and point X between lines, with Mai asking if there is no field."
   }
  },
  "a-fridge": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"76\" y=\"20\" width=\"180\" height=\"180\" rx=\"12\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2.5\"/><rect x=\"116\" y=\"54\" width=\"96\" height=\"106\" rx=\"4\" fill=\"#fef9c3\" stroke=\"#ca8a04\" stroke-width=\"2\"/><circle cx=\"164\" cy=\"68\" r=\"12\" fill=\"#dc2626\" stroke=\"#991b1b\" stroke-width=\"2\"/><circle cx=\"320\" cy=\"110\" r=\"24\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><text x=\"320\" y=\"119\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "Viên nam châm gắn giữ tờ giấy ghi chú lên cánh cửa tủ lạnh kim loại kèm dấu hỏi.",
    "en": "Fridge magnet holding a paper note onto a metal refrigerator door with a question mark."
   }
  },
  "a-hike": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"34\" y=\"42\" width=\"116\" height=\"136\" rx=\"16\" fill=\"#3b82f6\" stroke=\"#1e3a8a\" stroke-width=\"2.5\"/><rect x=\"136\" y=\"96\" width=\"22\" height=\"28\" rx=\"4\" fill=\"#475569\"/><circle cx=\"242\" cy=\"110\" r=\"42\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"3\"/><line x1=\"242\" y1=\"110\" x2=\"216\" y2=\"110\" stroke=\"#dc2626\" stroke-width=\"4\"/><polygon points=\"208,110 216,106.4 216,113.6\" fill=\"#dc2626\"/><circle cx=\"342\" cy=\"110\" r=\"22\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"342\" y=\"118\" text-anchor=\"middle\" font-size=\"26\" font-weight=\"700\" fill=\"#ea580c\">?</text></svg>",
   "alt": {
    "vi": "La bàn đặt sát khoá nam châm ba lô, kim lệch về phía khoá kèm dấu hỏi.",
    "en": "Compass next to a magnetic backpack clasp with its needle pulled off-course and ?."
   }
  }
 },
 "cards": {
  "r-poles": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"24\" y=\"34\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"72\" y=\"34\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"48\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"96\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"206\" y=\"34\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"254\" y=\"34\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"230\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"278\" y=\"55\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><line x1=\"130\" y1=\"49\" x2=\"151\" y2=\"49\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"158,49 151,52.2 151,45.9\" fill=\"#16a34a\"/><line x1=\"196\" y1=\"49\" x2=\"175\" y2=\"49\" stroke=\"#16a34a\" stroke-width=\"3\"/><polygon points=\"168,49 175,45.9 175,52.2\" fill=\"#16a34a\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"348\" y=\"46\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#166534\">Hút</text><text class=\"en\" x=\"348\" y=\"65\" text-anchor=\"middle\" font-size=\"14\" fill=\"#166534\">Attract</text></g><rect x=\"24\" y=\"130\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"72\" y=\"130\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"48\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"96\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"206\" y=\"130\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"254\" y=\"130\" width=\"48\" height=\"30\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"230\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><text x=\"278\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><line x1=\"158\" y1=\"145\" x2=\"135\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"128,145 135,141.9 135,148.2\" fill=\"#dc2626\"/><line x1=\"168\" y1=\"145\" x2=\"191\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"3\"/><polygon points=\"198,145 191,148.2 191,141.9\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"348\" y=\"142\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Đẩy</text><text class=\"en\" x=\"348\" y=\"161\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Repel</text></g></svg>",
   "alt": {
    "vi": "Hai cặp nam châm: khác cực hút nhau ở trên, cùng cực đẩy nhau ở dưới.",
    "en": "Two magnet pairs: unlike poles attract on top, like poles repel below."
   }
  },
  "r-break": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"116\" y=\"34\" width=\"84\" height=\"34\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"200\" y=\"34\" width=\"84\" height=\"34\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"158\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"242\" y=\"57\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><line x1=\"200\" y1=\"74\" x2=\"200\" y2=\"107\" stroke=\"#475569\" stroke-width=\"3\"/><polygon points=\"200,114 196.9,107 203.2,107\" fill=\"#475569\"/><rect x=\"56\" y=\"128\" width=\"58\" height=\"34\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"128\" width=\"58\" height=\"34\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"85\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"143\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"228\" y=\"128\" width=\"58\" height=\"34\" rx=\"4\" fill=\"#2563eb\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><rect x=\"286\" y=\"128\" width=\"58\" height=\"34\" rx=\"4\" fill=\"#dc2626\" stroke=\"#1e293b\" stroke-width=\"1.5\"/><text x=\"257\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"315\" y=\"151\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e40af\">Mỗi mảnh đều có 2 cực</text><text class=\"en\" x=\"200\" y=\"209\" text-anchor=\"middle\" font-size=\"14\" fill=\"#1e40af\">Each piece has 2 poles</text></g></svg>",
   "alt": {
    "vi": "Một thanh nam châm S–N bẻ đôi thành hai mảnh nhỏ, mỗi mảnh đều có đủ hai cực S–N.",
    "en": "Bar magnet broken into two pieces, each becoming a complete S–N magnet."
   }
  },
  "r-lines": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"140\" y=\"92\" width=\"60\" height=\"32\" rx=\"3\" fill=\"#ef4444\" stroke=\"#991b1b\" stroke-width=\"2\"/><rect x=\"200\" y=\"92\" width=\"60\" height=\"32\" rx=\"3\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"2\"/><text x=\"170\" y=\"115\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">N</text><text x=\"230\" y=\"115\" text-anchor=\"middle\" font-size=\"20\" font-weight=\"700\" fill=\"#ffffff\">S</text><path d=\"M150,92 C150,50 250,50 250,92\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"206,60 196,55 196,65\" fill=\"#475569\"/><path d=\"M142,92 C104,16 296,16 258,92\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"206,34 196,29 196,39\" fill=\"#475569\"/><path d=\"M150,124 C150,166 250,166 250,124\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"206,156 196,151 196,161\" fill=\"#475569\"/><path d=\"M142,124 C104,200 296,200 258,124\" fill=\"none\" stroke=\"#475569\" stroke-width=\"2\"/><polygon points=\"206,182 196,177 196,187\" fill=\"#475569\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"202\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Ra từ cực N, vào cực S</text><text class=\"en\" x=\"200\" y=\"217\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Out of N, into S</text></g></svg>",
   "alt": {
    "vi": "Thanh nam châm S–N có đường sức từ cong đi ra từ cực N và vào cực S.",
    "en": "Bar magnet with curved field lines exiting the red N pole and entering the blue S pole."
   }
  },
  "r-earth": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"152\" cy=\"110\" r=\"76\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"2.5\"/><rect x=\"136\" y=\"54\" width=\"32\" height=\"56\" rx=\"4\" fill=\"#2563eb\"/><rect x=\"136\" y=\"110\" width=\"32\" height=\"56\" rx=\"4\" fill=\"#dc2626\"/><text x=\"152\" y=\"88\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><text x=\"152\" y=\"144\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"62\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#0369a1\">Cực Bắc địa lí</text><text class=\"en\" x=\"310\" y=\"81\" text-anchor=\"middle\" font-size=\"14\" fill=\"#0369a1\">Geo. North</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"310\" y=\"152\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#dc2626\">Cực Nam địa lí</text><text class=\"en\" x=\"310\" y=\"171\" text-anchor=\"middle\" font-size=\"14\" fill=\"#dc2626\">Geo. South</text></g></svg>",
   "alt": {
    "vi": "Trái Đất có thanh nam châm tưởng tượng bên trong với cực Nam từ ở gần cực Bắc địa lí.",
    "en": "Earth with an imaginary inner magnet having magnetic S near geographic North."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Khi đi dã ngoại dùng la bàn tìm đường, vì sao con phải để la bàn tránh xa điện thoại, khoá túi có nam châm và các cột sắt lớn?",
   "en": "When using a compass on a hike, why must you keep it away from mobile phones, magnetic bag clasps, and large iron poles?"
  },
  "points": [
   {
    "vi": "La bàn chỉ đúng hướng Bắc – Nam địa lí nhờ chịu tác dụng của từ trường Trái Đất.",
    "en": "A compass aligns North–South because it responds to Earth's magnetic field."
   },
   {
    "vi": "Nam châm, điện thoại (có loa nam châm) và vật sắt ở gần tạo từ trường mạnh hơn tại chỗ.",
    "en": "Nearby magnets, phone speakers, and iron objects create stronger local magnetic fields."
   },
   {
    "vi": "Kim la bàn bị lệch theo từ trường gần đó nên chỉ sai phương hướng thực tế.",
    "en": "The compass needle deflects toward those nearby objects and points the wrong way."
   }
  ],
  "model": {
   "vi": "Kim la bàn tự quay về hướng Bắc – Nam là nhờ từ trường Trái Đất. Nếu đặt sát nam châm, điện thoại hay cột sắt, từ trường hoặc vật nhiễm từ ở ngay gần đó mạnh hơn từ trường Trái Đất tại chỗ đặt la bàn, làm kim bị hút lệch và chỉ sai hướng.",
   "en": "A compass needle points North–South due to Earth's magnetic field. Placing it near magnets, phones, or iron poles introduces stronger local magnetic effects that pull the needle off course and give false directions."
  },
  "explain": {
   "vi": "Kim la bàn luôn định hướng theo từ trường mạnh nhất tại vị trí đặt nó, nên vật từ ở gần sẽ làm sai lệch kết quả.",
   "en": "A compass needle aligns with the strongest magnetic field around it, so nearby magnetic objects disturb readings."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"200\" cy=\"112\" r=\"56\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/><circle cx=\"200\" cy=\"112\" r=\"28\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"2.5\"/><polygon points=\"200,88 206,112 194,112\" fill=\"#ef4444\"/><polygon points=\"200,136 206,112 194,112\" fill=\"#3b82f6\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"186\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">La bàn</text><text class=\"en\" x=\"200\" y=\"204\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Compass</text></g><rect x=\"44\" y=\"24\" width=\"32\" height=\"50\" rx=\"6\" fill=\"#334155\"/><rect x=\"48\" y=\"30\" width=\"24\" height=\"36\" rx=\"2\" fill=\"#93c5fd\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"60\" y=\"98\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Điện thoại</text><text class=\"en\" x=\"60\" y=\"115\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Phone</text></g><rect x=\"292\" y=\"32\" width=\"36\" height=\"26\" rx=\"2\" fill=\"#ef4444\"/><text x=\"310\" y=\"51\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">N</text><rect x=\"328\" y=\"32\" width=\"36\" height=\"26\" rx=\"2\" fill=\"#3b82f6\"/><text x=\"346\" y=\"51\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#ffffff\">S</text><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"80\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Nam châm</text><text class=\"en\" x=\"328\" y=\"97\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Magnet</text></g><rect x=\"316\" y=\"126\" width=\"24\" height=\"42\" rx=\"3\" fill=\"#64748b\" stroke=\"#334155\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"328\" y=\"190\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"700\" fill=\"#1e293b\">Cột sắt</text><text class=\"en\" x=\"328\" y=\"207\" text-anchor=\"middle\" font-size=\"13\" fill=\"#1e293b\">Iron post</text></g></svg>",
   "alt": {
    "vi": "La bàn ở giữa, xung quanh là điện thoại, khoá nam châm và cột sắt có vòng ngăn khoảng cách.",
    "en": "Compass in the centre surrounded by a phone, magnetic clasp, and iron post outside a dashed circle."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("p7-magnet", [
 {
  "q": "p-two-arrows",
  "img": "hand-holding-bar-magnet",
  "h": 225,
  "alt": {
   "vi": "Bàn tay học sinh giữ chặt một thanh nam châm đỏ xanh trên mặt bàn gỗ trong khi thanh nam châm thứ hai đặt sát bên cạnh.",
   "en": "A student hand holding one red and blue bar magnet firmly on a wooden table while a second bar magnet rests nearby."
  }
 },
 {
  "q": "a-fridge",
  "img": "fridge-magnet-holding-paper",
  "h": 225,
  "alt": {
   "vi": "Một viên nam châm tròn màu đỏ hít chặt trên cánh cửa tủ lạnh bạc, giữ phẳng một tờ giấy vàng nhạt trơn.",
   "en": "A small round red magnet sticking to a silver metal refrigerator door holding a blank pale yellow sheet of paper flat."
  }
 },
 {
  "q": "a-safe",
  "img": "shiny-small-disc-magnets",
  "h": 400,
  "alt": {
   "vi": "Ba viên nam châm tròn nhỏ màu bạc sáng bóng xếp gọn trên mặt bàn gỗ trong ánh sáng dịu.",
   "en": "Three small shiny silver disc magnets stacked neatly on a clean wooden tabletop in soft daylight."
  }
 },
 {
  "at": "steps.why.blocks.5.items.0",
  "img": "magnet-chain-paper-clips",
  "h": 400,
  "alt": {
   "vi": "Một nam châm chữ U đỏ xanh giữ thẳng đứng phía trên, bên dưới có ba chiếc kẹp giấy kim loại treo nối nhau thành chuỗi.",
   "en": "A red and blue horseshoe magnet held vertically with three silver metal paper clips hanging linked in a vertical chain beneath it."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
