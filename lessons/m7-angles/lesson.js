/* [Sonnet-A] m7-angles - lesson: supplementary (adjacent) angles, vertical angles, and angle bisector.
 * NC-NEON-30 (version 6), source: SGK Toán 7 Tập 1 (Kết nối tri thức với cuộc sống, Chương III).
 * - p-fan: three lines through one point; p-whatif: bent half-bar; p-measure: one misread angle; a-own: circular proof.
 * - Kept numeric answers 145 (p-compute) and 38 (p-bisect).
 * - Every Vietnamese label sits in <g class="bi-svg"> with class vi and its English pair with class en.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#15803d', MUTED = '#64748b', RED = '#dc2626', PURPLE = '#7c3aed';

  /* ---------- small SVG string helpers (Luật 91: VI >= 21, EN >= 18, gap >= 1.1x) ---------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function T(x, y, vi, en, o) {
    o = o || {};
    var fs = Math.max(21, o.size || 21);
    var enFs = Math.max(18, o.enSize || 18);
    var dy = o.dy || Math.ceil(fs * 1.15);
    var anc = o.anchor || 'middle';
    var w = o.weight ? ' font-weight="' + o.weight + '"' : '';
    var fill = o.fill || INK;
    var enFill = o.enFill || '#475569';
    return '<g class="bi-svg"><text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anc + '" font-size="' + fs + '"' + w + ' fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + dy) + '" text-anchor="' + anc + '" font-size="' + enFs + '" fill="' + enFill + '">' + esc(en) + '</text></g>';
  }
  function f(n) { return Math.round(n * 10) / 10; }
  function P(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [f(cx + r * Math.cos(a)), f(cy - r * Math.sin(a))]; }
  function sec(cx, cy, r, a0, a1, color, op) {
    var p0 = P(cx, cy, r, a0), p1 = P(cx, cy, r, a1);
    return '<path d="M' + cx + ',' + cy + ' L' + p0[0] + ',' + p0[1] + ' A' + r + ',' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 0 ' + p1[0] + ',' + p1[1] + ' Z" fill="' + color + '" fill-opacity="' + (op || 0.28) + '" stroke="' + color + '" stroke-width="2"/>';
  }
  function arc(cx, cy, r, a0, a1, color, w) {
    var p0 = P(cx, cy, r, a0), p1 = P(cx, cy, r, a1);
    return '<path d="M' + p0[0] + ',' + p0[1] + ' A' + r + ',' + r + ' 0 ' + ((a1 - a0) > 180 ? 1 : 0) + ' 0 ' + p1[0] + ',' + p1[1] + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 3) + '"/>';
  }
  function ln(x1, y1, x2, y2, color, w, dash) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function ray(cx, cy, r, deg, color, w, dash) { var p = P(cx, cy, r, deg); return ln(cx, cy, p[0], p[1], color, w, dash); }
  function dot(x, y, r, color) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5) + '" fill="' + (color || INK) + '"/>'; }
  function L(x, y, s, color, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + Math.max(21, size || 21) + '" font-weight="800" fill="' + (color || INK) + '" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">' + esc(s) + '</text>';
  }
  function pic(inner, h, bg) {
    h = h || 230;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="' + (bg || '#f8fafc') + '"/>' + inner + '</svg>';
  }
  function mid(cx, cy, r, a0, a1) { return P(cx, cy, r, (a0 + a1) / 2); }
  function lab(p, s, color, size) { return L(p[0], p[1] + 7, s, color, size || 21); }
  function rightMark(cx, cy, d, size, color) {
    var a = P(cx, cy, size, d), b = P(cx, cy, size * Math.SQRT2, d + 45), c = P(cx, cy, size, d + 90);
    return '<path d="M' + a[0] + ',' + a[1] + ' L' + b[0] + ',' + b[1] + ' L' + c[0] + ',' + c[1] + '" fill="none" stroke="' + (color || INK) + '" stroke-width="2.5"/>';
  }
  function crossing(cx, cy, theta, len, o) {
    o = o || {};
    var a = [0, theta, 180, 180 + theta], names = ['A', 'B', 'C', 'D'], s = '';
    var secs = [[0, theta, BLUE], [theta, 180, ORANGE], [180, 180 + theta, BLUE], [180 + theta, 360, ORANGE]];
    if (!o.noSectors) secs.forEach(function (x, i) { if (!o.only || o.only.indexOf(i) >= 0) s += sec(cx, cy, o.r || 48, x[0], x[1], x[2], o.op); });
    s += ln(P(cx, cy, len, 0)[0], P(cx, cy, len, 0)[1], P(cx, cy, len, 180)[0], P(cx, cy, len, 180)[1], INK, 4);
    s += ln(P(cx, cy, len, theta)[0], P(cx, cy, len, theta)[1], P(cx, cy, len, 180 + theta)[0], P(cx, cy, len, 180 + theta)[1], INK, 4);
    if (o.names !== false) {
      a.forEach(function (d, i) { var p = P(cx, cy, len + 18, d); s += L(p[0], p[1] + 7, names[i], INK, 21); });
      s += dot(cx, cy, 5) + L(cx + 18, cy + 24, 'O', INK, 21);
    } else {
      s += dot(cx, cy, 5);
    }
    return s;
  }

  /* Figure: scissors (hook) — viewBox 400×300, exact trig th = 24° */
  var figScissors = (function () {
    var cx = 200, cy = 150, th = 24, s = '';
    s += sec(cx, cy, 54, 180 - th, 180 + th, BLUE, 0.28) + sec(cx, cy, 54, -th, th, BLUE, 0.28);
    [th, -th, 180 - th, 180 + th].forEach(function (d) { s += ray(cx, cy, 134, d, '#475569', 9); });
    [180 - th, 180 + th].forEach(function (d) { var p = P(cx, cy, 158, d); s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="22" ry="16" fill="none" stroke="#475569" stroke-width="7"/>'; });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="9" fill="#e2e8f0" stroke="#334155" stroke-width="3.5"/>';
    s += arc(cx, cy, 68, 180 - th + 2, 180 + th - 2, BLUE, 3.5) + arc(cx, cy, 68, -th + 2, th - 2, BLUE, 3.5);
    s += T(94, 24, 'Tay cầm', 'Handles', { size: 21, weight: 800, fill: INK });
    s += T(306, 24, 'Lưỡi kéo', 'Blades', { size: 21, weight: 800, fill: INK });
    s += T(94, 264, 'Mở +10°', 'Open +10°', { size: 21, weight: 800, fill: BLUE });
    s += T(306, 264, 'Lưỡi: ?°', 'Blades: ?°', { size: 21, weight: 800, fill: BLUE });
    return pic(s, 300);
  })();

  /* Figure: straight angle split by a ray (62° / 118°) — viewBox 400×236 */
  var figStraight = (function () {
    var cx = 200, cy = 148, th = 62, s = '';
    s += sec(cx, cy, 78, 0, th, BLUE, 0.28) + sec(cx, cy, 78, th, 180, ORANGE, 0.28);
    s += ln(40, cy, 360, cy, INK, 4) + ray(cx, cy, 112, th, INK, 4);
    s += dot(cx, cy, 5) + L(cx + 4, cy + 26, 'O', INK, 21) + L(376, cy + 7, 'A', INK, 21) + L(24, cy + 7, 'C', INK, 21);
    var pb = P(cx, cy, 126, th); s += L(pb[0], pb[1] + 6, 'B', INK, 21);
    s += L(cx + 56, cy - 18, 'AOB', '#1d4ed8', 21) + L(cx - 60, cy - 42, 'BOC', '#c2410c', 21);
    s += T(200, 198, 'Góc bẹt AOC = 180°', 'Straight AOC = 180°', { size: 21, weight: 800, fill: INK });
    return pic(s, 236);
  })();

  /* Figure: three-step proof (theta = 50°) — viewBox 400×286 */
  var figProof = (function () {
    var cx = 200, cy = 112, th = 50, s = '';
    s += sec(cx, cy, 62, th, 180, ORANGE, 0.3) + sec(cx, cy, 50, 0, th, BLUE, 0.3) + sec(cx, cy, 50, 180, 180 + th, BLUE, 0.3);
    s += crossing(cx, cy, th, 102, { noSectors: true });
    s += arc(cx, cy, 30, 2, th - 2, BLUE, 3) + arc(cx, cy, 30, 182, 180 + th - 2, BLUE, 3) + arc(cx, cy, 30, th + 2, 178, ORANGE, 3) + arc(cx, cy, 37, th + 2, 178, ORANGE, 3);
    s += L(cx + 76, cy - 22, 'AOB', '#1d4ed8', 21) + L(cx - 76, cy + 36, 'COD', '#1d4ed8', 21) + L(cx - 34, cy - 70, 'BOC', '#c2410c', 21);
    s += '<rect x="18" y="216" width="364" height="58" rx="12" fill="#ecfdf5" stroke="' + GREEN + '" stroke-width="2"/>';
    s += T(200, 240, 'Cùng kề bù BOC ⇒ AOB = COD', 'Linear pairs with BOC ⇒ equal', { size: 21, weight: 800, fill: '#14532d' });
    return pic(s, 286);
  })();

  /* Figure: lines AD, BE, CF through O, rays at 15°, 70°, 130°, 195°, 250°, 310°; AOB blue, DOF orange — viewBox 400×280 */
  var figThree = (function () {
    var cx = 200, cy = 140, r = 108, rays = { A: 15, B: 70, C: 130, D: 195, E: 250, F: 310 };
    var s = sec(cx, cy, 46, rays.A, rays.B, BLUE, 0.3) + sec(cx, cy, 46, rays.D, rays.F, ORANGE, 0.3);
    ['AD', 'BE', 'CF'].forEach(function (k) {
      var p = P(cx, cy, r, rays[k[0]]), q = P(cx, cy, r, rays[k[1]]);
      s += ln(p[0], p[1], q[0], q[1], INK, 4);
    });
    s += dot(cx, cy, 5);
    Object.keys(rays).forEach(function (k) { s += lab(P(cx, cy, r + 20, rays[k]), k, INK, 23); });
    return pic(s + L(170, 137, 'O', INK, 22), 280);
  })();

  /* Figure: same 40° angle, different arm lengths — viewBox 400×244 */
  var figArms = (function () {
    var s = '';
    s += sec(36, 174, 48, 0, 40, BLUE, 0.28) + ln(36, 174, 180, 174, INK, 4) + ray(36, 174, 144, 40, INK, 4) + dot(36, 174, 5) + arc(36, 174, 34, 2, 38, BLUE, 3);
    s += sec(236, 174, 48, 0, 40, BLUE, 0.28) + ln(236, 174, 304, 174, INK, 4) + ray(236, 174, 68, 40, INK, 4) + dot(236, 174, 5) + arc(236, 174, 34, 2, 38, BLUE, 3);
    s += L(110, 156, '40°', '#1d4ed8', 21) + L(320, 156, '40°', '#1d4ed8', 21);
    s += T(108, 30, 'Cạnh dài', 'Long arms', { size: 21, weight: 800, fill: INK });
    s += T(296, 30, 'Cạnh ngắn', 'Short arms', { size: 21, weight: 800, fill: INK });
    s += T(200, 208, 'Cùng 40°', 'Both 40°', { size: 21, weight: 800, fill: GREEN });
    return pic(s, 244);
  })();

  /* Figure: crossing lines with one known angle (35°) — viewBox 400×236 */
  function figCross(theta, label) {
    var cx = 200, cy = 118, s = '';
    s += crossing(cx, cy, theta, 140, { op: 0.28, r: 52 });
    s += arc(cx, cy, 32, 2, theta - 2, BLUE, 3);
    var m = P(cx, cy, 86, theta / 2); s += L(m[0] + 6, m[1] + 6, label, '#1d4ed8', 21);
    return pic(s, 236);
  }

  /* Figure: bisector of a 76° angle (0°, 38°, 76°) — viewBox 400×272 */
  var figBisect = (function () {
    var cx = 62, cy = 234, s = '';
    s += sec(cx, cy, 94, 0, 38, BLUE, 0.28) + sec(cx, cy, 94, 38, 76, ORANGE, 0.28);
    s += ray(cx, cy, 204, 0, INK, 4) + ray(cx, cy, 160, 76, INK, 4) + ray(cx, cy, 184, 38, GREEN, 4, '9 6');
    s += dot(cx, cy, 5) + L(cx - 12, cy + 24, 'O', INK, 21);
    var px = P(cx, cy, 220, 0), pt = P(cx, cy, 198, 38), py = P(cx, cy, 174, 76);
    s += L(px[0], px[1] + 7, 'x', INK, 21) + L(pt[0] + 4, pt[1] + 4, 't', GREEN, 21) + L(py[0], py[1] + 2, 'y', INK, 21);
    s += lab(mid(cx, cy, 122, 0, 38), '?', '#1d4ed8', 22) + lab(mid(cx, cy, 122, 38, 76), '?', '#c2410c', 22);
    s += L(298, 30, 'xOy = 76°', INK, 21) + T(298, 60, 'Tia phân giác Ot', 'Bisector Ot', { size: 21, weight: 800, fill: GREEN });
    return pic(s, 272);
  })();

  /* Figure: folding chair, lead picture of the apply step (56° below the pivot, ? at the side) — viewBox 400×248 */
  var figChair = (function () {
    var cx = 200, cy = 132, th = 56, s = '';
    s += '<rect x="28" y="218" width="344" height="8" rx="4" fill="#cbd5e1"/>';
    var tl = P(cx, cy, 92, 90 + th / 2), tr = P(cx, cy, 92, 90 - th / 2), bl = P(cx, cy, 92, 270 - th / 2), br = P(cx, cy, 92, 270 + th / 2);
    s += sec(cx, cy, 44, 270 - th / 2, 270 + th / 2, BLUE, 0.28);
    s += sec(cx, cy, 44, 90 + th / 2, 270 - th / 2, ORANGE, 0.30);
    s += ln(tl[0], tl[1], br[0], br[1], '#92400e', 8) + ln(tr[0], tr[1], bl[0], bl[1], '#92400e', 8);
    s += ln(tl[0] - 10, tl[1], tr[0] + 10, tr[1], '#92400e', 10);
    s += dot(cx, cy, 7, '#e2e8f0') + '<circle cx="' + cx + '" cy="' + cy + '" r="7" fill="none" stroke="#334155" stroke-width="3"/>';
    s += L(cx, cy + 68, '56°', '#1d4ed8', 21);
    s += L(cx - 64, cy + 8, '?', '#c2410c', 24);
    return pic(s, 248);
  })();

  /* ---------- Picture-first kit (Luật 91: 400×232, VI >= 21, EN >= 18) ---------- */
  var LP = 52;
  function pairScene(cx, cy, len, o) {
    var s = '';
    if (o.sectors) s += sec(cx, cy, len * 0.44, 0, LP, BLUE, 0.3) + sec(cx, cy, len * 0.37, LP, 180, ORANGE, 0.3);
    if (o.line) s += arc(cx, cy, len * 0.3, 2, 178, PURPLE, 3);
    s += ln(cx - len, cy, cx + len, cy, o.line ? PURPLE : INK, o.line ? 6 : 4);
    s += ray(cx, cy, len * 0.85, LP, o.ob ? GREEN : (o.line ? MUTED : INK), o.ob ? 6 : 4, o.line ? '9 7' : null);
    s += dot(cx, cy, 5);
    if (o.names !== false) {
      var pb = P(cx, cy, len * 0.85 + 18, LP);
      s += L(cx + len + 16, cy + 7, 'A', INK, 21) + L(cx - len - 16, cy + 7, 'C', INK, 21) + L(pb[0], pb[1] + 6, 'B', INK, 21) + L(cx + 4, cy + 28, 'O', INK, 21);
    }
    if (o.nums) {
      var m1 = P(cx, cy, len * 0.62, LP / 2), m2 = P(cx, cy, len * 0.55, (LP + 180) / 2);
      s += L(m1[0], m1[1] + 7, LP + '°', '#1d4ed8', 21) + L(m2[0], m2[1] + 7, (180 - LP) + '°', '#c2410c', 21);
    }
    return s;
  }
  function xScene(cx, cy, len, theta, paint, o) {
    o = o || {};
    var s = '', spans = { AOB: [0, theta], BOC: [theta, 180], COD: [180, 180 + theta], DOA: [180 + theta, 360] };
    Object.keys(paint || {}).forEach(function (k) { s += sec(cx, cy, o.r || len * 0.5, spans[k][0], spans[k][1], paint[k][0], paint[k][1] || 0.3); });
    var a0 = P(cx, cy, len, 0), a1 = P(cx, cy, len, 180), b0 = P(cx, cy, len, theta), b1 = P(cx, cy, len, 180 + theta);
    s += ln(a0[0], a0[1], a1[0], a1[1], o.hl === 'AC' ? PURPLE : INK, o.hl === 'AC' ? 6 : 4);
    s += ln(b0[0], b0[1], b1[0], b1[1], o.hl === 'BD' ? PURPLE : INK, o.hl === 'BD' ? 6 : 4);
    if (o.names !== false) [['A', 0], ['B', theta], ['C', 180], ['D', 180 + theta]].forEach(function (n) { var p = P(cx, cy, len + 18, n[1]); s += L(p[0], p[1] + 7, n[0], INK, 21); });
    s += dot(cx, cy, 5);
    if (o.names !== false) s += L(cx + 22, cy + 24, 'O', INK, 21);
    return s;
  }

  var picShare = pic(pairScene(200, 170, 152, { sectors: true, ob: true }) +
    T(116, 30, 'Chung cạnh OB', 'Shared side OB', { size: 21, weight: 800, fill: GREEN }), 232);
  var picStraight = pic(pairScene(200, 170, 152, { line: true }) +
    L(152, 114, '180°', PURPLE, 21) + T(120, 30, 'Góc bẹt AOC', 'Straight AOC', { size: 21, weight: 800, fill: PURPLE }), 232);
  var picLinear = pic(pairScene(200, 170, 152, { sectors: true, nums: true }) +
    L(132, 36, LP + '° + ' + (180 - LP) + '° = 180°', INK, 21), 232);

  var XC = 200, XY = 118, XL = 92;
  var picThird = pic(xScene(XC, XY, XL, LP, { BOC: [ORANGE, 0.35], AOB: [BLUE, 0.12], COD: [BLUE, 0.12] }) +
    lab(mid(XC, XY, 64, 0, LP), '?', '#1d4ed8', 22) + lab(mid(XC, XY, 64, 180, 180 + LP), '?', '#1d4ed8', 22) +
    T(92, 30, 'Góc trung gian', 'Third angle', { size: 21, weight: 800, fill: '#c2410c' }) + lab(mid(XC, XY, 66, LP, 180), 'BOC', '#c2410c', 21), 232);
  var picStepA = pic(xScene(XC, XY, XL, LP, { AOB: [BLUE, 0.35], BOC: [ORANGE, 0.35] }, { hl: 'AC' }) +
    L(280, 216, 'AOB = 180° − BOC', '#1d4ed8', 21), 232);
  var picStepC = pic(xScene(XC, XY, XL, LP, { COD: [BLUE, 0.35], BOC: [ORANGE, 0.35] }, { hl: 'BD' }) +
    L(280, 216, 'COD = 180° − BOC', '#1d4ed8', 21), 232);
  var picEqual = pic(xScene(XC, XY, XL, LP, { AOB: [BLUE, 0.4], COD: [BLUE, 0.4] }) +
    L(306, 216, 'AOB = COD', GREEN, 22) + '<path d="M36,56 l12,14 l24,-30" fill="none" stroke="' + GREEN + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>', 232);

  var picFold = pic('<path d="M84,196 L' + P(84, 196, 168, 0).join(',') + ' A168,168 0 0 0 ' + P(84, 196, 168, 70).join(',') + ' Z" fill="#fef3c7" stroke="#b45309" stroke-width="3"/>' +
    ray(84, 196, 184, 35, GREEN, 4, '10 7') + arc(84, 196, 114, 8, 62, MUTED, 4) +
    dot(84, 196, 5) + T(318, 76, 'Nếp gấp', 'Crease', { size: 21, weight: 800, fill: GREEN }) + T(318, 148, 'Gấp đôi', 'Fold half', { size: 21, weight: 700, fill: MUTED }), 232);
  var picBisect = pic(sec(66, 196, 116, 0, 35, BLUE, 0.3) + sec(66, 196, 116, 35, 70, ORANGE, 0.3) +
    ray(66, 196, 232, 0, INK, 4) + ray(66, 196, 158, 70, INK, 4) + ray(66, 196, 184, 35, GREEN, 4, '10 7') + dot(66, 196, 5) +
    L(310, 202, 'x', INK, 21) + lab(P(66, 196, 174, 70), 'y', INK, 21) + lab(P(66, 196, 200, 35), 't', GREEN, 21) + L(50, 216, 'O', INK, 21) +
    lab(mid(66, 196, 90, 0, 35), '35°', '#1d4ed8', 21) + lab(mid(66, 196, 90, 35, 70), '35°', '#c2410c', 21) +
    L(312, 36, '70° : 2 = 35°', INK, 21), 232);
  var picHalfStraight = pic(sec(200, 176, 58, 0, 90, BLUE, 0.3) + sec(200, 176, 58, 90, 180, ORANGE, 0.3) +
    ln(40, 176, 360, 176, INK, 4) + ray(200, 176, 134, 90, GREEN, 4, '10 7') + rightMark(200, 176, 0, 20) + rightMark(200, 176, 90, 20) + dot(200, 176, 5) +
    lab(mid(200, 176, 90, 0, 90), '90°', '#1d4ed8', 21) + lab(mid(200, 176, 90, 90, 180), '90°', '#c2410c', 21) +
    L(112, 36, '180° : 2 = 90°', INK, 21), 232);

  var picFanCard = pic(sec(248, 208, 112, 40, 80, BLUE, 0.3) + sec(248, 208, 112, 80, 120, ORANGE, 0.3) +
    ray(248, 208, 144, 40, INK, 4) + ray(248, 208, 144, 80, INK, 4) + ray(248, 208, 144, 120, INK, 4) + dot(248, 208, 5) +
    lab(mid(248, 208, 84, 40, 80), '40°', '#1d4ed8', 21) + lab(mid(248, 208, 84, 80, 120), '40°', '#c2410c', 21) +
    '<path d="M22,26 l24,24 M46,26 l-24,24" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>' +
    T(56, 36, 'Không đối đỉnh', 'Not vertical', { size: 21, weight: 800, fill: RED, anchor: 'start' }), 232);
  var picRight = pic(xScene(XC, XY, XL, 90, { AOB: [BLUE, 0.3], BOC: [ORANGE, 0.3], COD: [BLUE, 0.3], DOA: [ORANGE, 0.3] }, { names: false, r: 40 }) +
    [0, 90, 180, 270].map(function (d) { return rightMark(XC, XY, d, 18); }).join('') +
    [45, 135, 225, 315].map(function (d) { return lab(P(XC, XY, 64, d), '90°', d % 180 === 45 ? '#1d4ed8' : '#c2410c', 21); }).join(''), 232);

  /* Summary map — viewBox 400×364 (Luật 91: 4 thẻ gọn trong khung 400) */
  var figMap = (function () {
    var s = T(200, 28, 'Hai đường thẳng cắt nhau', 'Two crossing lines', { size: 22, weight: 800, fill: '#4c1d95' });
    function tile(x, y, stroke, bg, vi, en, ink) {
      return '<rect x="' + x + '" y="' + y + '" width="364" height="62" rx="12" fill="' + bg + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
        T(200, y + 26, vi, en, { size: 21, weight: 800, fill: ink || INK });
    }
    s += tile(18, 70, ORANGE, '#fff7ed', '1. Kề bù: tổng 180°', '1. Linear pair: sum 180°', '#9a3412');
    s += tile(18, 142, BLUE, '#eff6ff', '2. Đối đỉnh: bằng nhau', '2. Vertical: equal', '#1d4ed8');
    s += tile(18, 214, GREEN, '#f0fdf4', '3. Phân giác: chia đôi góc', '3. Bisector: halves angle', '#14532d');
    s += tile(18, 286, PURPLE, '#f5f3ff', '4. Một góc 90° ⇒ cả bốn 90°', '4. One 90° ⇒ all four 90°', '#4c1d95');
    return pic(s, 364);
  })();

  /* Figure for a-bisect: exact trig (80°, bisector Ot at 40°, opposite ray Ot' at 220°, NO leaked 40° answer!) */
  var figABisect = (function () {
    var cx = 200, cy = 140, th = 80, s = '';
    s += sec(cx, cy, 56, 0, th, BLUE, 0.22) + sec(cx, cy, 56, 180, 180 + th, GREEN, 0.22);
    s += crossing(cx, cy, th, 102, { noSectors: true });
    s += ray(cx, cy, 106, 40, BLUE, 3.5, '8 5') + ray(cx, cy, 106, 220, GREEN, 3.5, '8 5');
    var pt = P(cx, cy, 122, 40), pt2 = P(cx, cy, 122, 220);
    s += L(pt[0], pt[1] + 6, 't', BLUE, 21) + L(pt2[0], pt2[1] + 6, "t'", GREEN, 21);
    s += L(326, 32, 'AOB = 80°', '#1d4ed8', 21);
    s += lab(P(cx, cy, 80, 200), '?', GREEN, 22) + lab(P(cx, cy, 80, 240), '?', GREEN, 22);
    return pic(s, 280);
  })();

  KL.registerLesson({
    id: 'm7-angles',
    version: 6,
    minutes: 34,
    summary: { vi: 'Vì sao con mở tay cầm kéo ra bao nhiêu thì lưỡi kéo cũng mở ra đúng bấy nhiêu, và vì sao điều đó đúng với mọi cặp đường thẳng cắt nhau.', en: 'Why opening the handles of scissors opens the blades by exactly the same angle, and why that holds for any two crossing lines.' },

    terms: [
      { vi: 'góc', en: 'angle', note: { vi: 'hình gồm hai tia có chung gốc', en: 'two rays that start at the same point' } },
      { vi: 'đỉnh, cạnh của góc', en: 'vertex, sides of an angle' },
      { vi: 'độ (°)', en: 'degree (°)', note: { vi: 'một vòng tròn đầy là 360°', en: 'a full turn is 360°' } },
      { vi: 'góc bẹt', en: 'straight angle', note: { vi: 'góc 180°, hai cạnh là hai tia đối nhau', en: 'a 180° angle whose sides are opposite rays' } },
      { vi: 'hai tia đối nhau', en: 'opposite rays' },
      { vi: 'hai góc kề bù', en: 'adjacent supplementary angles', note: { vi: 'sách tiếng Anh gọi là linear pair', en: 'also called a linear pair' } },
      { vi: 'hai góc bù nhau', en: 'supplementary angles', note: { vi: 'tổng 180°, không cần kề nhau', en: 'sum 180°, they need not be adjacent' } },
      { vi: 'hai góc đối đỉnh', en: 'vertical angles', note: { vi: 'còn gọi là vertically opposite angles', en: 'also called vertically opposite angles' } },
      { vi: 'hai đường thẳng cắt nhau', en: 'intersecting lines' },
      { vi: 'tia phân giác của một góc', en: 'angle bisector', note: { vi: 'tia nằm giữa hai cạnh, chia góc thành hai góc bằng nhau', en: 'a ray between the sides that splits the angle into two equal angles' } }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Hai góc kề bù', en: 'Adjacent supplementary angles' },
        url: 'https://www.youtube.com/watch?v=svUvQ5yvIEk' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-11-30',
        title: { vi: 'Hai góc đối đỉnh', en: 'Vertically opposite angles' },
        url: 'https://www.youtube.com/watch?v=N8NfhlCwaio' },
      { kind: 'video', lang: 'en', source: 'Khan Academy', verified: '2026-11-30',
        title: { vi: 'Góc đối đỉnh và góc kề bù', en: 'Vertical angles and linear pairs' },
        url: 'https://www.youtube.com/watch?v=vAlazPPFlyY' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con cầm cái kéo cắt giấy. Hai tay cầm ở phía con, hai lưỡi kéo ở phía bên kia chốt. Con khép tay cầm thì lưỡi kéo khép lại, mở tay cầm thì lưỡi kéo mở ra. Bây giờ con mở hai tay cầm rộng thêm đúng 10°.', en: 'You hold scissors to cut paper. The two handles are on your side, the two blades are on the far side of the pivot. Squeeze the handles and the blades close; open the handles and the blades open. Now you open the handles exactly 10° wider than before.' },
        figure: { svg: figScissors, alt: { vi: 'Cái kéo vẽ như hai đường thẳng bắt chéo nhau tại chốt: hai tay cầm bên trái mở thêm 10 độ, góc mở giữa hai lưỡi kéo bên phải có dấu hỏi.', en: 'Scissors drawn as two lines crossing at the pivot: handles on the left open 10 degrees wider, blade opening on the right has a question mark.' } },
        prompt: { vi: 'Hai lưỡi kéo sẽ mở rộng thêm bao nhiêu?', en: 'By how much do the blades open wider?' },
        options: [
          { text: { vi: 'Nhiều hơn 10°, vì đầu lưỡi kéo ở xa chốt nên phóng đại chuyển động.', en: 'More than 10°, because blade tips are far from the pivot.' } },
          { text: { vi: 'Đúng 10°, bằng đúng phần góc mà hai tay cầm vừa mở thêm.', en: 'Exactly 10°, matching the extra angle opened by the handles.' } },
          { text: { vi: 'Ít hơn 10°, vì chiều dài lưỡi kéo ngắn hơn phần tay cầm.', en: 'Less than 10°, because the blades are shorter than handles.' } }
        ],
        answer: 1,
        reveal: { vi: 'Hai tay cầm và hai lưỡi kéo nằm trên hai đường thẳng cắt nhau ở chốt. Góc giữa hai tay cầm và góc giữa hai lưỡi là hai góc **đối đỉnh**, và hai góc đối đỉnh luôn bằng nhau. Cạnh dài hay ngắn thì góc cũng không đổi. Hôm nay con sẽ tự thấy vì sao điều này đúng với mọi cặp đường thẳng cắt nhau.', en: 'The handles and the blades lie on two lines that cross at the pivot. The angle between the handles and the angle between the blades are **vertical angles**, and vertical angles are always equal. The length of the sides does not change the angle. Today you will see why this holds for any two crossing lines.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O. Con **kéo điểm B** (hoặc dùng thanh trượt) để xoay đường BD. Hai góc **cùng màu** là một cặp. Thanh dài ở dưới cho con thấy hai góc kề nhau ghép lại thế nào. Hãy thử mọi thứ trước khi trả lời.', en: 'Lines AC and BD cross at O. **Drag point B** (or use the slider) to turn line BD. Two angles of the **same colour** form a pair. The long bar below shows how two neighbouring angles fit together. Try everything before you answer.' },
        widget: 'm7-angles/crossing',
        tasks: [
          { id: 'sum', auto: true, text: { vi: 'Xoay BD sang ít nhất 3 vị trí mới, cách nhau từ 10° trở lên. Mỗi lần, nhìn thanh 180°: hai góc kề nhau cộng lại bằng bao nhiêu?', en: 'Turn BD to at least 3 new positions, at least 10° apart. Each time, look at the 180° bar: what do two neighbouring angles add up to?' } },
          { id: 'spin', auto: true, text: { vi: 'Bấm "Xoay nửa vòng quanh O". Hai hình mờ rơi vào đâu? Điều đó nói gì về hai góc đối đỉnh?', en: 'Press "Half-turn about O". Where do the two faint shapes land? What does that say about vertical angles?' } },
          { id: 'predict', auto: true, text: { vi: 'Bấm "Thử thách". Máy cho trước góc AOB. Con đoán ba góc còn lại mà không nhìn số, rồi bấm Kiểm tra.', en: 'Press "Challenge". Given angle AOB, predict all three other angles without seeing numbers, then press Check.' } },
          { id: 'right', auto: true, text: { vi: 'Xoay để một góc đúng 90°. Ba góc còn lại là bao nhiêu? Con đoán được trước không?', en: 'Turn until one angle is exactly 90°. What are the other three? Could you have guessed?' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: '**Góc** là hai tia chung gốc, gốc là **đỉnh**. Đo góc bằng **độ**; nửa vòng là 180°. Hai cạnh trên cùng một đường thẳng, về hai phía của đỉnh, là **hai tia đối nhau** và tạo **góc bẹt** 180°.', en: 'An **angle** is two rays from one point, the **vertex**. We measure it in **degrees**; a half-turn is 180°. Two sides on one line, on either side of the vertex, are **opposite rays** and make a **straight angle** of 180°.' } },
          { type: 'figure', svg: figStraight,
            alt: { vi: 'Đường thẳng AC đi qua O. Tia OB chia góc bẹt AOC thành hai góc: AOB màu xanh và BOC màu cam.', en: 'Line AC passes through O. Ray OB splits the straight angle AOC into two angles: AOB in blue and BOC in orange.' },
            caption: { vi: 'Tia OB chia góc bẹt thành hai phần.', en: 'Ray OB cuts the straight angle into two parts.' } },
          { type: 'chain', title: { vi: 'Vì sao hai góc kề nhau cộng lại được 180°?', en: 'Why do two neighbouring angles add up to 180°?' }, items: [
            { svg: picShare, alt: { vi: 'Góc AOB màu xanh và góc BOC màu cam nằm sát nhau, chung cạnh OB tô xanh lá.', en: 'Angle AOB in blue and angle BOC in orange sit side by side, sharing side OB in green.' },
              text: { vi: 'AOB và BOC **chung cạnh OB**: chúng nằm sát nhau, không chồng lên nhau.', en: 'AOB and BOC **share side OB**: they sit side by side without overlapping.' } },
            { svg: picStraight, alt: { vi: 'Đường thẳng AC tô tím, cung nửa vòng ghi 180°: A, O, C thẳng hàng, tạo góc bẹt AOC.', en: 'Line AC in purple with a half-turn arc marked 180°: A, O, C lie on one line and make the straight angle AOC.' },
              text: { vi: 'Hai cạnh còn lại OA, OC là **hai tia đối nhau**: A, O, C thẳng hàng, tạo **góc bẹt** AOC = 180°.', en: 'The other sides, OA and OC, are **opposite rays**: A, O, C are on one line, making the **straight angle** AOC = 180°.' } },
            { svg: picLinear, alt: { vi: 'Góc AOB = 52° và góc BOC = 128° lấp đầy góc bẹt: 52° + 128° = 180°.', en: 'Angle AOB = 52° and angle BOC = 128° fill the straight angle: 52° + 128° = 180°.' },
              text: { vi: 'OB chỉ chia góc bẹt làm hai, không thêm, không bớt: AOB + BOC = 180°. Đó là **hai góc kề bù**.', en: 'OB only splits the straight angle in two, adding and losing nothing: AOB + BOC = 180°. They are **adjacent supplementary angles**.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai góc cộng lại 180° thì là kề bù."** Chưa chắc. Góc 100° vẽ ở nhà và góc 80° ở sân trường **bù nhau** (tổng 180°) nhưng không kề nhau, không ghép thành góc bẹt. Kề bù cần cả hai: **kề nhau** và **tổng 180°**.', en: '**"Two angles that add to 180° are a linear pair."** Not necessarily. A 100° angle drawn at home and an 80° angle drawn in the school yard are **supplementary** (sum 180°), but they are not neighbours, so they do not fill a straight angle. A linear pair needs both: **adjacent** and **sum 180°**.' } },
          { type: 'check', question: { id: 'c-adj', type: 'mcq',
            prompt: { vi: 'Bác thợ mộc ghép hai thanh gỗ sát nhau tại O, tạo hai góc kề nhau 72° và 98°. Hai mép ngoài có nằm trên một đường thẳng không?', en: 'A carpenter joins two boards side by side at O, making adjacent angles of 72° and 98°. Do the two outer edges lie on one straight line?' },
            options: [
              { text: { vi: 'Không, vì tổng hai góc chưa đủ 180°', en: 'No, because the sum is less than 180°' }, correct: true, feedback: { vi: 'Đúng. 72° + 98° = 170°, còn thiếu 10° mới thành góc bẹt.', en: 'Right. 72° + 98° = 170°, which is 10° short of a straight angle.' } },
              { text: { vi: 'Không, vì hai góc này không bằng nhau', en: 'No, because the two angles are not equal' }, feedback: { vi: 'Hai góc kề bù không cần bằng nhau. Con xét tổng của chúng.', en: 'A linear pair need not be equal. Look at the sum.' } },
              { text: { vi: 'Có, vì hai góc này đã nằm kề sát nhau', en: 'Yes, because the angles sit side by side' }, feedback: { vi: 'Kề nhau mới chỉ cho một cạnh chung. Hai cạnh ngoài còn phải tạo góc bẹt.', en: 'Side by side only gives a shared side. The outer sides must also make a straight angle.' } }
            ],
            explain: { vi: 'Hai cạnh ngoài nằm trên một đường thẳng khi tổng hai góc kề nhau đúng bằng 180°.', en: 'The outer sides lie on one line when two adjacent angles total exactly 180°.' } } },
          { type: 'text', text: { vi: 'Hai đường thẳng cắt nhau tại O: OA đối OC, OB đối OD. AOB và COD nằm đối diện nhau qua O, mỗi cạnh góc này là tia đối của một cạnh góc kia. Đó là **hai góc đối đỉnh**.', en: 'Two lines cross at O: OA is opposite OC, OB is opposite OD. AOB and COD face each other across O, and each side of one is the opposite ray of a side of the other. They are **vertical angles**.' } },
          { type: 'chain', title: { vi: 'Vì sao hai góc đối đỉnh bằng nhau?', en: 'Why are vertical angles equal?' }, items: [
            { svg: picThird, alt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O. Góc BOC tô cam nằm giữa hai góc AOB và COD, hai góc này có dấu hỏi.', en: 'Lines AC and BD cross at O. Angle BOC in orange sits between angles AOB and COD, which are marked with question marks.' },
              text: { vi: 'Nhìn góc thứ ba **BOC**, nằm giữa AOB và COD.', en: 'Look at a third angle, **BOC**, between AOB and COD.' } },
            { svg: picStepA, alt: { vi: 'Góc AOB (xanh) và BOC (cam) ghép thành góc bẹt trên đường AC: AOB = 180° − BOC.', en: 'Angles AOB (blue) and BOC (orange) fill the straight angle on line AC: AOB = 180° − BOC.' },
              text: { vi: 'AOB và BOC kề bù (lấp đầy góc bẹt AOC), nên AOB = 180° − BOC.', en: 'AOB and BOC are a linear pair (they fill the straight angle AOC), so AOB = 180° − BOC.' } },
            { svg: picStepC, alt: { vi: 'Góc COD (xanh) và BOC (cam) ghép thành góc bẹt trên đường BD: COD = 180° − BOC.', en: 'Angles COD (blue) and BOC (orange) fill the straight angle on line BD: COD = 180° − BOC.' },
              text: { vi: 'COD và BOC cũng kề bù (chung cạnh OC; OB, OD là hai tia đối nhau), nên COD = 180° − BOC.', en: 'COD and BOC are a linear pair too (they share side OC; OB and OD are opposite rays), so COD = 180° − BOC.' } },
            { svg: picEqual, alt: { vi: 'Hai góc đối đỉnh AOB và COD cùng tô xanh: AOB = COD.', en: 'The vertical angles AOB and COD, both in blue: AOB = COD.' },
              text: { vi: 'Hai góc cùng bằng 180° − BOC, nên **AOB = COD**. Không đo gì cả, và đúng với mọi góc BOC.', en: 'Both equal 180° − BOC, so **AOB = COD**. We measured nothing, and it works for every angle BOC.' } }
          ] },
          { type: 'figure', svg: figProof,
            alt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O. Góc BOC màu cam kề bù với cả AOB và COD màu xanh, suy ra AOB bằng COD.', en: 'Two lines AC and BD cross at O. The orange angle BOC is supplementary to both blue angles AOB and COD, so AOB equals COD.' },
            caption: { vi: 'Góc cam là "người trung gian".', en: 'The orange angle is the "go-between".' } },
          { type: 'check', question: { id: 'c-proof', type: 'order',
            prompt: { vi: 'Dùng góc trung gian AOB, sắp xếp các bước để chứng minh cặp góc đối đỉnh còn lại BOC = DOA (bắt đầu từ bước xét BOC).', en: 'Using AOB as the go-between angle, order the steps to prove the other vertical pair BOC = DOA (start with BOC).' },
            items: [
              { text: { vi: 'BOC và AOB kề bù trên đường AC, nên BOC = 180° − AOB.', en: 'BOC and AOB form a linear pair on line AC, so BOC = 180° − AOB.' } },
              { text: { vi: 'DOA và AOB kề bù trên đường BD, nên DOA = 180° − AOB.', en: 'DOA and AOB form a linear pair on line BD, so DOA = 180° − AOB.' } },
              { text: { vi: 'Cả BOC và DOA cùng bằng 180° − AOB, nên BOC = DOA.', en: 'Both BOC and DOA equal 180° − AOB, so BOC = DOA.' } }
            ],
            wrongFeedback: { vi: 'Bước nào phải dùng kết quả của hai bước kia? Đặt bước đó sau cùng.', en: 'Which step needs the results of the other two? Put it last.' },
            explain: { vi: 'Cùng một cách lập luận dùng góc trung gian AOB chứng minh được ngay cặp góc đối đỉnh còn lại BOC = DOA.', en: 'The same go-between method using AOB proves the other pair of vertical angles BOC = DOA.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Hai góc bằng nhau và chung đỉnh thì đối đỉnh."** Sai. Hai nan quạt giấy cạnh nhau tạo hai góc 40° chung đỉnh O, nhưng chúng kề nhau. Đối đỉnh cần **cạnh này là tia đối của cạnh kia**, không chỉ cần bằng nhau.', en: '**"Equal angles with the same vertex are vertical."** Wrong. Two neighbouring slats of a paper fan make two 40° angles at O, but they are neighbours. Vertical angles need **each side to be the opposite ray of a side of the other**, not just equal size.' } },
          { type: 'figure', svg: figArms,
            alt: { vi: 'Hai góc cùng 40 độ: một góc vẽ với hai cạnh dài, một góc vẽ với hai cạnh ngắn.', en: 'Two angles of 40 degrees: one drawn with long sides, one with short sides.' },
            caption: { vi: 'Cạnh vẽ dài hay ngắn thì góc cũng không đổi. Cạnh là tia, kéo dài mãi.', en: 'Long or short drawn sides do not change the angle. A side is a ray.' } },
          { type: 'callout', kind: 'model', text: { vi: 'Hình vẽ chỉ là một ví dụ. Thước đo góc chỉ cho số gần đúng (lệch vài độ là thường). Lập luận kề bù thì **đúng cho mọi hình**. Kéo thật gần đúng là hai thanh cứng quay quanh chốt.', en: 'A drawing is only one example. A protractor gives approximate values (a few degrees off is normal). The linear-pair argument is **true for every picture**. Real scissors are roughly two rigid bars turning about the pivot.' } },
          { type: 'chain', title: { vi: 'Tia phân giác chia đôi một góc', en: 'Angle bisector: cutting an angle in half' }, items: [
            { svg: picFold, alt: { vi: 'Tờ giấy hình góc được gấp đôi, nếp gấp nét đứt đi từ đỉnh, nằm giữa hai cạnh.', en: 'A paper angle folded in half; the dashed crease runs from the vertex between the two sides.' },
              text: { vi: 'Gấp tờ giấy hình góc cho hai cạnh trùng nhau. Nếp gấp là một tia từ đỉnh, nằm giữa hai cạnh.', en: 'Fold a paper angle so its two sides land on each other. The crease is a ray from the vertex, between the sides.' } },
            { svg: picBisect, alt: { vi: 'Góc xOy = 70°, tia Ot chia nó thành hai góc 35°.', en: 'Angle xOy = 70°; ray Ot splits it into two 35° angles.' },
              text: { vi: 'Hai nửa trùng khít nên **bằng nhau**: nếp gấp là **tia phân giác**. xOy = 70° thì xOt = tOy = 35°.', en: 'The halves match exactly, so they are **equal**: the crease is the **angle bisector**. If xOy = 70°, then xOt = tOy = 35°.' } },
            { svg: picHalfStraight, alt: { vi: 'Góc bẹt 180° có tia phân giác vuông góc với đường thẳng, chia thành hai góc 90°.', en: 'A 180° straight angle; its bisector is perpendicular to the line and makes two 90° angles.' },
              text: { vi: 'Góc bẹt cũng có phân giác: mỗi nửa 90°, nên nó vuông góc với đường thẳng. Mỗi góc chỉ có **một** tia phân giác.', en: 'A straight angle has a bisector too: each half is 90°, so it is perpendicular to the line. Every angle has exactly **one** bisector.' } }
          ] },
          { type: 'callout', kind: 'real', text: { vi: 'Kéo, ghế xếp chữ X, kìm, cầu thang xếp: đều là hai thanh cắt nhau. Một góc mở thêm bao nhiêu thì góc đối đỉnh của nó mở thêm đúng bấy nhiêu.', en: 'Scissors, an X-shaped folding chair, pliers, a folding ladder: all are two crossing bars. Open one angle by some amount and its vertical partner opens by exactly as much.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: { vi: 'Sơ đồ bốn ý chính khi hai đường thẳng cắt nhau: kề bù tổng 180 độ, đối đỉnh bằng nhau, tia phân giác chia đôi góc, một góc vuông thì cả bốn góc vuông.', en: 'Summary map of four key ideas for crossing lines: linear pair sums to 180 degrees, vertical angles are equal, bisector halves an angle, one right angle makes all four right.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picLinear, alt: { vi: 'Hai góc kề bù 52° và 128° lấp đầy góc bẹt.', en: 'A linear pair, 52° and 128°, fills a straight angle.' },
            text: { vi: 'Kề bù: chung một cạnh, hai cạnh kia đối nhau, tổng 180°.', en: 'Linear pair: one shared side, opposite outer sides, sum 180°.' } },
          { svg: picEqual, alt: { vi: 'Hai góc đối đỉnh AOB và COD tô cùng màu.', en: 'The vertical angles AOB and COD in the same colour.' },
            text: { vi: 'Hai góc đối đỉnh luôn bằng nhau.', en: 'Vertical angles are always equal.' } },
          { svg: picThird, alt: { vi: 'Góc BOC nằm giữa AOB và COD.', en: 'Angle BOC sits between AOB and COD.' },
            text: { vi: 'Vì sao: cả hai cùng kề bù với góc thứ ba BOC.', en: 'Why: both form a linear pair with the third angle BOC.' } },
          { svg: picFanCard, alt: { vi: 'Hai góc 40° kề nhau trong chiếc quạt, chung đỉnh nhưng không đối đỉnh.', en: 'Two neighbouring 40° angles in a fan: same vertex, but not vertical.' },
            text: { vi: 'Bằng nhau, chung đỉnh chưa chắc đối đỉnh; tổng 180° chưa chắc kề bù.', en: 'Equal with one vertex is not always vertical; sum 180° is not always a linear pair.' } },
          { svg: picBisect, alt: { vi: 'Tia Ot chia góc 70° thành hai góc 35°.', en: 'Ray Ot splits 70° into two 35° angles.' },
            text: { vi: 'Tia phân giác chia góc thành hai góc bằng nhau.', en: 'The bisector splits an angle into two equal angles.' } },
          { svg: picRight, alt: { vi: 'Hai đường thẳng vuông góc tạo bốn góc 90°.', en: 'Two perpendicular lines make four 90° angles.' },
            text: { vi: 'Một góc vuông thì cả bốn góc đều vuông.', en: 'One right angle means all four are right angles.' } }
        ],
        links: [
          { lesson: 'm7-parallel', note: { vi: 'Bài Góc so le trong và hai đường thẳng song song dùng kề bù và đối đỉnh để suy ra các cặp góc mới.', en: 'The lesson on alternate interior angles and parallel lines uses linear pairs and vertical angles to find new angle pairs.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi mô tả vào đúng nhóm.', en: 'Put each description in the right group.' },
            buckets: [
              { id: 'adj', label: { vi: 'Kề bù', en: 'Linear pair' } },
              { id: 'vert', label: { vi: 'Đối đỉnh', en: 'Vertical' } },
              { id: 'none', label: { vi: 'Cả hai đều không', en: 'Neither' } }
            ],
            items: [
              { text: { vi: 'Hai góc chung cạnh OB; hai cạnh còn lại OA và OC là hai tia đối nhau.', en: 'Two angles share side OB; the other sides OA and OC are opposite rays.' }, bucket: 'adj', feedback: { vi: 'Hai góc chung một cạnh, còn hai cạnh kia ghép thành đường thẳng AC, nên đó là hai góc kề bù.', en: 'One shared side and the other two sides form line AC: a linear pair.' } },
              { text: { vi: 'Hai góc mà hai cạnh của góc này là hai tia đối của hai cạnh góc kia.', en: 'Two angles whose sides are the opposite rays of the other angle\'s sides.' }, bucket: 'vert', feedback: { vi: 'Đúng định nghĩa góc đối đỉnh. Hai góc này đứng đối diện nhau qua đỉnh.', en: 'This is exactly the definition of vertical angles: they face each other across the vertex.' } },
              { text: { vi: 'Góc AOB và góc BOC, với tia OB nằm trong góc vuông AOC.', en: 'Angles AOB and BOC, with ray OB inside right angle AOC.' }, bucket: 'none', feedback: { vi: 'Hai góc chung cạnh OB nhưng tổng chỉ 90°, nên không kề bù.', en: 'They share side OB but total only 90°, so they are not a linear pair.' } },
              { text: { vi: 'Góc ở đỉnh A và góc ở đỉnh B của một hình chữ nhật.', en: 'The angles at corners A and B of a rectangle.' }, bucket: 'none', feedback: { vi: 'Tổng là 180° nhưng hai góc khác đỉnh, nên không kề bù và cũng không đối đỉnh.', en: 'They total 180° but have different vertices, so they are neither a linear pair nor vertical.' } },
              { text: { vi: 'Hai đường chéo hình chữ nhật cắt nhau tại I: góc bên trái và góc bên phải điểm I.', en: 'The diagonals of a rectangle cross at I: the angle to the left and the angle to the right of I.' }, bucket: 'vert', feedback: { vi: 'Hai góc đối diện nhau qua I, các cạnh là những tia đối nhau, nên chúng đối đỉnh.', en: 'They face each other across I and their sides are opposite rays, so they are vertical.' } },
              { text: { vi: 'Góc xOy và góc yOx\', trong đó xx\' là một đường thẳng và O nằm giữa x và x\'.', en: 'Angle xOy and angle yOx\', where xx\' is a line and O lies between x and x\'.' }, bucket: 'adj', feedback: { vi: 'Hai góc chung cạnh Oy, còn Ox và Ox\' là hai tia đối nhau vì xx\' là đường thẳng, nên chúng kề bù.', en: 'They share side Oy; Ox and Ox\' are opposite because xx\' is a line: a linear pair.' } }
            ],
            explain: { vi: 'Con hãy luôn tự hỏi hai điều. Hai góc có chung cạnh không? Các cạnh còn lại có là tia đối nhau không? Số đo chỉ là hệ quả.', en: 'Always ask two questions: do they share a side, and are the remaining sides opposite rays? The sizes are only a consequence.' } },

          { id: 'p-fan', type: 'mcq', kind: 'find-error',
            figure: { svg: figThree, alt: { vi: 'Ba đường thẳng AD, BE, CF cùng đi qua O. Góc AOB tô xanh, góc DOF tô cam.', en: 'Three lines AD, BE and CF pass through O. Angle AOB is blue and angle DOF is orange.' } },
            prompt: { vi: 'Ba đường thẳng AD, BE, CF cùng đi qua O như hình. Mai nói: “Góc AOB và góc DOF là hai góc đối đỉnh.” Mai sai ở đâu?', en: 'Three lines AD, BE and CF pass through O as shown. Mai says: “Angles AOB and DOF are vertical angles.” What is wrong?' },
            options: [
              { text: { vi: 'Tia đối của OB là OE, không phải OF', en: 'The opposite ray of OB is OE, not OF' }, correct: true, feedback: { vi: 'Đúng. OA đối OD, OB đối OE, nên góc đối đỉnh với AOB là DOE.', en: 'Right. OA is opposite OD and OB is opposite OE, so the vertical partner of AOB is DOE.' } },
              { text: { vi: 'Tia đối của OA là OF, không phải OD', en: 'The opposite ray of OA is OF, not OD' }, feedback: { vi: 'A, O, D nằm trên một đường thẳng nên OD mới là tia đối của OA.', en: 'A, O, D lie on one line, so OD is the opposite ray of OA.' } },
              { text: { vi: 'Ba đường thẳng không tạo góc đối đỉnh', en: 'Three lines cannot make vertical angles' }, feedback: { vi: 'Lấy hai đường bất kì trong ba đường, con vẫn có hai cặp góc đối đỉnh.', en: 'Take any two of the three lines and you still get two vertical pairs.' } },
              { text: { vi: 'Góc AOB và góc DOF có chung một cạnh', en: 'Angles AOB and DOF share the same side' }, feedback: { vi: 'Cạnh của AOB là OA, OB. Cạnh của DOF là OD, OF. Không có cạnh nào chung.', en: 'AOB has sides OA, OB; DOF has sides OD, OF. No side is shared.' } }
            ],
            explain: { vi: 'Muốn tìm góc đối đỉnh, con kéo dài từng cạnh qua đỉnh: OA thành OD, OB thành OE.', en: 'To find the vertical partner, extend each side through the vertex: OA to OD, OB to OE.' } },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Hai thanh AC và BD bắt chéo tại O. Nếu nửa thanh OD bị bẻ lệch đi 10°, còn A, O, C vẫn thẳng hàng, cặp góc nào chắc chắn vẫn có tổng 180°?', en: 'Bars AC and BD cross at O. If half-bar OD is bent aside by 10° while A, O, C stay in line, which pair surely still adds to 180°?' },
            options: [
              { text: { vi: 'AOB và BOC', en: 'AOB and BOC' }, correct: true, feedback: { vi: 'Đúng. Hai cạnh ngoài là OA và OC, vẫn thẳng hàng.', en: 'Right. The outer sides are OA and OC, still in line.' } },
              { text: { vi: 'BOC và COD', en: 'BOC and COD' }, feedback: { vi: 'Hai cạnh ngoài là OB và OD. OD đã lệch nên chúng không còn đối nhau.', en: 'The outer sides are OB and OD. OD has moved, so they are no longer opposite.' } },
              { text: { vi: 'COD và AOB', en: 'COD and AOB' }, feedback: { vi: 'Hai góc này không có cạnh chung. Tổng của chúng tuỳ độ mở của hai thanh.', en: 'These share no side. Their sum depends on how far the bars open.' } },
              { text: { vi: 'DOA và AOB', en: 'DOA and AOB' }, feedback: { vi: 'Hai cạnh ngoài là OD và OB. OD đã lệch nên tổng không còn là 180°.', en: 'The outer sides are OD and OB. OD has moved, so the sum is no longer 180°.' } }
            ],
            explain: { vi: 'Tổng 180° là nhờ hai cạnh ngoài đối nhau. Chỉ các cặp có cạnh ngoài OA, OC còn giữ được.', en: 'The 180° comes from opposite outer sides. Only pairs with outer sides OA and OC keep it.' } },

          { id: 'p-total', type: 'mcq', kind: 'predict',
            prompt: { vi: 'Hai đường thẳng cắt nhau tại O. Con cộng cả bốn góc quanh O lại. Dự đoán kết quả trước khi tính.', en: 'Two lines cross at O. You add up all four angles around O. Predict the result before calculating.' },
            options: [
              { text: { vi: 'Luôn bằng 360°, bất kể hai đường nghiêng thế nào.', en: 'Always 360°, no matter how the two lines are tilted.' }, correct: true, feedback: { vi: 'Ghép thành hai cặp kề bù thì 180° + 180° = 360°, đúng một vòng quanh O.', en: 'Pair them as two linear pairs: 180° + 180° = 360°, one full turn around O.' } },
              { text: { vi: 'Luôn bằng 180°, bằng đúng số đo của một góc bẹt.', en: 'Always 180°, equal to the size of a straight angle.' }, feedback: { vi: '180° chỉ là tổng của một cặp kề bù (nửa vòng). Bốn góc quanh O gồm hai cặp kề bù như thế.', en: '180° is only one supplementary pair (half a turn). Four angles around O make two such pairs.' } },
              { text: { vi: 'Thay đổi theo độ nghiêng giữa hai đường thẳng cắt nhau.', en: 'Changes depending on how slanted the crossing lines are.' }, feedback: { vi: 'Khi xoay đường thẳng, hai góc tăng thì hai góc kia giảm đúng bấy nhiêu, nên tổng bốn góc không đổi.', en: 'As you rotate the lines, two angles grow by the exact amount the other two shrink, so the total stays constant.' } }
            ],
            explain: { vi: 'Quanh một điểm luôn đủ một vòng 360°. Hai đường cắt nhau chỉ chia vòng đó thành bốn phần, tổng vẫn không đổi.', en: 'There is always one full turn of 360° around a point. Crossing lines only cut it into four parts without changing the total.' } },

          { id: 'p-measure', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Tuấn đo bốn góc quanh chỗ hai đường thẳng AC, BD cắt nhau: AOB = 50°, BOC = 130°, COD = 50°, DOA = 120°. Tuấn chỉ đọc nhầm một góc. Đó là góc nào?', en: 'Tuan measures the four angles where lines AC and BD cross: AOB = 50°, BOC = 130°, COD = 50°, DOA = 120°. He misread just one. Which one?' },
            options: [
              { text: { vi: 'Góc DOA, vì nó phải bằng góc BOC', en: 'Angle DOA, as it must equal BOC' }, correct: true, feedback: { vi: 'Đúng. DOA đối đỉnh với BOC và kề bù với AOB, nên phải là 130°.', en: 'Right. DOA is vertical to BOC and forms a linear pair with AOB, so it must be 130°.' } },
              { text: { vi: 'Góc BOC, vì nó phải bằng góc DOA', en: 'Angle BOC, as it must equal DOA' }, feedback: { vi: 'Nếu BOC là 120° thì tổng với AOB chỉ còn 170°, chưa thành góc bẹt.', en: 'If BOC were 120°, its sum with AOB would be only 170°, not a straight angle.' } },
              { text: { vi: 'Góc COD, vì nó phải kề bù với DOA', en: 'Angle COD, as it must pair with DOA' }, feedback: { vi: 'COD bằng AOB và cộng với BOC đủ 180°, nên số đo này đúng.', en: 'COD equals AOB and makes 180° with BOC, so this reading fits.' } },
              { text: { vi: 'Góc AOB, vì nó phải bằng góc COD', en: 'Angle AOB, as it must equal COD' }, feedback: { vi: 'AOB và COD cùng là 50°, đã bằng nhau rồi.', en: 'AOB and COD are both 50°, already equal.' } }
            ],
            explain: { vi: 'Ba số 50°, 130°, 50° khớp nhau. Chỉ 120° không khớp. Lập luận giúp con tìm ra số đọc nhầm mà không cần đo lại.', en: 'The readings 50°, 130°, 50° agree; only 120° does not. Reasoning finds the slip without measuring again.' } },

          { id: 'p-compute', type: 'numeric', kind: 'compute',
            figure: { svg: figCross(35, '35°'), alt: { vi: 'Lối đi thẳng AC cắt đường ống BD tại O, góc nhọn AOB = 35 độ.', en: 'Straight path AC crosses pipe BD at O; acute angle AOB = 35 degrees.' } },
            prompt: { vi: 'Lối đi thẳng AC cắt đường ống thẳng BD tại O, góc AOB = 35°. Bác thợ cắt viên gạch vừa khít góc BOC bên cạnh. Góc BOC bằng bao nhiêu độ?', en: 'Straight path AC crosses straight pipe BD at O, with angle AOB = 35°. A builder cuts a tile to fit angle BOC next to it. How many degrees is BOC?' },
            answer: 145, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 55, feedback: { vi: 'Con lấy 90° trừ 35°. Nhưng BOC và AOB ghép thành góc bẹt (180°), không phải góc vuông (90°).', en: 'You did 90° − 35°. But BOC and AOB make a straight angle (180°), not a right angle (90°).' } },
              { value: 35, feedback: { vi: 'BOC không đối đỉnh với AOB mà kề bù với nó. Góc đối đỉnh với AOB là COD.', en: 'BOC is not vertical to AOB; it is supplementary to it. The vertical partner of AOB is COD.' } },
              { value: 325, feedback: { vi: 'Con lấy 360° trừ 35°. Nhưng BOC và AOB chỉ ghép thành nửa vòng (180°), không phải cả vòng.', en: 'You did 360° − 35°. But BOC and AOB make only a half-turn (180°), not a full turn.' } }
            ],
            wrongFeedback: { vi: 'BOC và AOB là hai góc kề bù, ghép thành góc bẹt. Vậy BOC = 180° trừ góc đã biết.', en: 'BOC and AOB are a linear pair making a straight angle. So BOC = 180° minus the known angle.' },
            explain: { vi: 'BOC = 180° − 35° = 145°. Nhờ biết góc kề bù, bác thợ cắt gạch đúng 145° mà không cần đo lại nhiều lần.', en: 'BOC = 180° − 35° = 145°. Using linear pairs, the builder cuts the tile to 145° cleanly.' } },

          { id: 'p-bisect', type: 'numeric', kind: 'compute',
            figure: { svg: figBisect, alt: { vi: 'Khung góc gỗ xOy = 76 độ, đường cưa Ot là tia phân giác chia góc thành hai phần bằng nhau.', en: 'Wooden corner xOy = 76 degrees; cut line Ot is the bisector splitting the angle into two equal parts.' } },
            prompt: { vi: 'Góc khung gỗ xOy = 76° được ghép từ hai thanh giống nhau, đường nối Ot là tia phân giác của góc xOy. Góc cắt xOt của mỗi thanh bằng bao nhiêu độ?', en: 'Wooden corner xOy = 76° is made of two matching strips that meet along Ot, the bisector of angle xOy. How many degrees is the cut angle xOt of each strip?' },
            answer: 38, tolerance: 0, unit: { vi: 'độ', en: 'degrees' },
            commonErrors: [
              { value: 76, feedback: { vi: 'Đó là cả góc xOy. Tia phân giác chia góc làm hai phần bằng nhau, nên xOt chỉ là một phần.', en: 'That is the whole angle xOy. The bisector splits it into two equal parts, so xOt is only one part.' } },
              { value: 104, feedback: { vi: 'Con đã lấy 180° trừ 76°. Nhưng ở đây hai góc không ghép thành góc bẹt. Ta đang chia đôi góc 76°.', en: 'You did 180° − 76°. But nothing makes a straight angle here; we are cutting the 76° angle in half.' } },
              { value: 152, feedback: { vi: 'Con đã nhân đôi. Chia đôi một góc thì mỗi phần nhỏ hơn góc ban đầu, không lớn hơn.', en: 'You doubled it. Cutting an angle in half makes each part smaller than the original, not bigger.' } }
            ],
            wrongFeedback: { vi: 'Phân giác chia góc làm hai góc bằng nhau, nên xOt = góc xOy chia 2.', en: 'The bisector splits the angle into two equal angles, so xOt = angle xOy divided by 2.' },
            explain: { vi: 'xOt = 76° : 2 = 38°, và tOy cũng 38°. Hai góc cắt vát ghép lại vừa khít 38° + 38° = 76°.', en: 'xOt = 76° : 2 = 38°, and tOy is also 38°. The two mitred cuts fit together as 38° + 38° = 76°.' } },

          { id: 'p-multi', type: 'multi', kind: 'explain',
            prompt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O, biết AOB = 70°. Chọn **tất cả** khẳng định đúng.', en: 'Lines AC and BD cross at O and AOB = 70°. Choose **all** the true statements.' },
            options: [
              { text: { vi: 'COD = 70°, vì đối đỉnh với AOB', en: 'COD = 70°, because it is vertical to AOB' }, correct: true, feedback: { vi: 'Đúng, hai góc đối đỉnh thì bằng nhau.', en: 'True: vertical angles are equal.' } },
              { text: { vi: 'BOC = 110°, vì kề bù với AOB', en: 'BOC = 110°, because it is supplementary to AOB' }, correct: true, feedback: { vi: 'Đúng, vì 180° − 70° = 110°.', en: 'True: 180° − 70° = 110°.' } },
              { text: { vi: 'DOA = 110°, vì đối đỉnh với BOC', en: 'DOA = 110°, because it is vertical to BOC' }, correct: true, feedback: { vi: 'Đúng, vì DOA đối đỉnh với BOC = 110° nên cũng bằng 110°.', en: 'True: DOA is vertical to BOC = 110°, so it is 110° too.' } },
              { text: { vi: 'BOC = 70°, vì hai góc ở trên đường thẳng AC bằng nhau', en: 'BOC = 70°, because the two angles above line AC are equal' }, feedback: { vi: 'Hai góc cạnh nhau trên một đường thẳng chỉ bằng nhau khi mỗi góc 90°. Ở đây chúng cộng thành 180°, mà 70° + 70° = 140°.', en: 'Two neighbours on a line are equal only when each is 90°. Here they add to 180°, but 70° + 70° = 140°.' } },
              { text: { vi: 'AOB + COD = 180°, vì hai góc này bù nhau', en: 'AOB + COD = 180°, because these two angles are supplementary' }, feedback: { vi: 'AOB và COD là đối đỉnh, mỗi góc 70°, tổng 140°. Cặp kề bù luôn cộng thành 180°, còn cặp đối đỉnh này thì không.', en: 'AOB and COD are vertical, each 70°, total 140°. A linear pair always adds to 180°; this vertical pair does not.' } }
            ],
            explain: { vi: 'Biết một góc là suy ra cả bốn: hai góc 70° (đối đỉnh) và hai góc 110° (kề bù với 70°, và đối đỉnh với nhau).', en: 'One angle gives all four: two 70° angles (vertical) and two 110° angles (supplementary to 70°, and vertical to each other).' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Quanh con có rất nhiều đường thẳng cắt nhau và các góc cần chia đều trong thực tế. Hãy dùng kề bù, đối đỉnh và tia phân giác để giải quyết từng tình huống.', en: 'Crossing lines and angles to split evenly appear everywhere around you. Use linear pairs, vertical angles, and bisectors to solve each real situation.' },
        figure: { svg: figChair, alt: { vi: 'Ghế xếp chữ X: hai thanh gỗ bắt chéo nhau tại chốt. Góc giữa hai chân ghế phía dưới là 56 độ; góc bên hông giữa hai thanh có dấu hỏi.', en: 'An X-shaped folding chair: two wooden bars cross at the pivot. The angle between the legs below is 56 degrees; the side angle between the bars has a question mark.' } },
        questions: [
          { id: 'a-chair', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Góc giữa hai chân ghế xếp chữ X, phía dưới chốt, là 56°. Con mở ghế thêm để góc này thành 70°. Góc bên hông, kề với góc đó, thay đổi thế nào?', en: 'The angle between the legs of an X-shaped folding chair, below the pivot, is 56°. You open it to 70°. How does the side angle next to it change?' },
            options: [
              { text: { vi: 'Giảm 14°, vì tổng hai góc kề nhau vẫn là 180°', en: 'Drops by 14°, as the two still total 180°' }, correct: true, feedback: { vi: 'Đúng. Góc bên hông từ 124° xuống 110°.', en: 'Right. The side angle goes from 124° to 110°.' } },
              { text: { vi: 'Tăng 14°, vì ghế mở ra thì mọi góc đều rộng hơn', en: 'Grows by 14°, as opening widens every angle' }, feedback: { vi: 'Góc dưới chốt và góc bên hông chung một thanh thẳng. Góc này rộng ra thì góc kia hẹp lại.', en: 'The two angles share one straight bar. When one widens, the other narrows.' } },
              { text: { vi: 'Giữ nguyên, vì chỉ góc trên và góc dưới mở ra', en: 'Stays the same, as only top and bottom open' }, feedback: { vi: 'Bốn góc quanh chốt luôn đủ 360°. Góc trên và góc dưới rộng ra thì hai góc bên hông hẹp lại.', en: 'The four angles always total 360°. If top and bottom widen, the sides must narrow.' } }
            ],
            explain: { vi: 'Lúc đầu: 180° − 56° = 124°. Lúc sau: 180° − 70° = 110°. Góc bên hông giảm 14°.', en: 'Before: 180° − 56° = 124°. After: 180° − 70° = 110°. The side angle drops by 14°.' } },

          { id: 'a-scissors', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Lối xe đạp OB rẽ ra từ vỉa hè thẳng AC, góc AOB = 30°. Hàng đèn đặt dọc tia phân giác của góc BOC bên cạnh. Hàng đèn tạo với OC góc bao nhiêu độ?', en: 'Bike lane OB branches off straight pavement AC, with angle AOB = 30°. Lights stand along the bisector of angle BOC next to it. What angle do the lights make with OC?' },
            options: [
              { text: { vi: '75°', en: '75°' }, correct: true, feedback: { vi: 'Chuẩn xác! BOC kề bù với AOB = 30° nên BOC = 180° − 30° = 150°. Tia phân giác chia đôi BOC thành hai góc 75°.', en: 'Spot on! BOC is supplementary to AOB = 30°, so BOC = 150°. Its bisector splits it into two 75° angles.' } },
              { text: { vi: '15°', en: '15°' }, feedback: { vi: '15° là một nửa của góc AOB. Hàng đèn lại nằm trên tia phân giác của góc BOC bên cạnh.', en: '15° is half of AOB. The lights run along the bisector of angle BOC next to it.' } },
              { text: { vi: '60°', en: '60°' }, feedback: { vi: 'Con lấy 90° trừ 30°. Nhưng vỉa hè AC là đường thẳng (180°). Con tìm góc BOC trước rồi chia đôi.', en: 'You did 90° − 30°. But pavement AC is a straight line (180°). Find angle BOC first, then halve it.' } }
            ],
            explain: { vi: 'Kết hợp hai bước: trước hết tìm góc kề bù BOC = 180° − 30° = 150°, sau đó lấy phân giác 150° : 2 = 75°.', en: 'Two steps: first find linear pair BOC = 180° − 30° = 150°, then bisect it: 150° : 2 = 75°.' } },

          { id: 'a-measure', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Lan chứng minh hai góc đối đỉnh AOB và COD bằng nhau nhờ góc BOC. Huy muốn dùng góc DOA thay cho góc BOC. Cách của Huy có được không?', en: 'Lan proves that vertical angles AOB and COD are equal by using angle BOC. Huy wants to use angle DOA instead of BOC. Does Huy’s way work?' },
            options: [
              { text: { vi: 'Được, vì DOA cũng kề bù với cả hai góc đó', en: 'Yes, as DOA also forms linear pairs with both' }, correct: true, feedback: { vi: 'Đúng. AOB và COD cùng bằng 180° − DOA, nên vẫn bằng nhau.', en: 'Right. AOB and COD both equal 180° − DOA, so they are still equal.' } },
              { text: { vi: 'Được, vì DOA và BOC cùng là hai góc tù', en: 'Yes, as DOA and BOC are both obtuse angles' }, feedback: { vi: 'Góc nhọn hay góc tù không quan trọng. Con cần xét góc nào kề bù với góc nào.', en: 'Acute or obtuse does not matter. Check which angles form linear pairs.' } },
              { text: { vi: 'Không, vì DOA không chung cạnh với góc COD', en: 'No, as DOA does not share a side with COD' }, feedback: { vi: 'DOA và COD có chung cạnh OD. Con nhìn lại tên hai góc.', en: 'DOA and COD share side OD. Look at their names again.' } }
            ],
            explain: { vi: 'Góc trung gian chỉ cần kề bù với cả hai góc đang xét. BOC và DOA đều làm được việc đó.', en: 'The go-between only has to form a linear pair with both angles. BOC and DOA both do.' } },

          { id: 'a-bisect', type: 'mcq', kind: 'connect',
            figure: { svg: figABisect, alt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O có góc AOB = 80 độ, tia phân giác Ot của AOB kéo dài thành tia đối Ot phẩy chia góc COD thành hai góc dấu hỏi.', en: 'Lines AC and BD cross at O with AOB = 80 degrees; bisector Ot of AOB extends as opposite ray Ot-prime splitting COD into two question-mark angles.' } },
            prompt: { vi: 'Hai đường thẳng AC và BD cắt nhau tại O, AOB = 80°, tia Ot là phân giác của góc AOB. Tia đối của tia Ot sẽ chia góc COD như thế nào?', en: 'Lines AC and BD cross at O and AOB = 80°. Ray Ot is the bisector of AOB. If you extend Ot to the other side of O, what does the opposite ray do to angle COD?' },
            options: [
              { text: { vi: 'Chia COD thành hai góc 40° bằng nhau.', en: 'Splits COD into two equal 40° angles.' }, correct: true, feedback: { vi: 'COD đối đỉnh với AOB nên cũng 80°. Tia đối của Ot tạo với OC và OD hai góc, mỗi góc đối đỉnh với một góc 40°, nên mỗi góc cũng bằng 40°.', en: 'COD is vertical to AOB so it is 80° too. The opposite ray of Ot makes angles with OC and OD vertical to the two 40° angles, so each is 40°.' } },
              { text: { vi: 'Chia COD thành hai góc 50° bằng nhau.', en: 'Splits COD into two equal 50° angles.' }, feedback: { vi: 'Con đã lấy 100° : 2 rồi. Góc COD đối đỉnh với AOB nên bằng 80°, con chia đôi lại nhé.', en: 'You halved 100°. Angle COD is vertically opposite AOB so it is 80°; halve that instead.' } },
              { text: { vi: 'Chia COD thành hai góc không bằng nhau.', en: 'Splits COD into two unequal angles.' }, feedback: { vi: 'Hai nửa của AOB bằng nhau (40° và 40°). Xoay nửa vòng quanh O đưa AOB lên COD, nên hai nửa cũng bằng nhau.', en: 'The two halves of AOB are equal (40° and 40°). A half-turn about O carries AOB onto COD, so its two halves are equal too.' } }
            ],
            explain: { vi: 'Hai góc đối đỉnh luôn bằng nhau, nên tia phân giác của một góc, khi kéo dài về phía bên kia, cũng chia đôi góc đối đỉnh với góc đó.', en: 'Vertical angles are equal, so the extended bisector of an angle also bisects its vertical partner.' } }
        ],
        mission: { vi: 'Con lấy hai chiếc đũa hoặc hai cây thước, đặt bắt chéo nhau trên một tờ giấy. Con dùng thước đo góc đo cả bốn góc và ghi lại. Nếu nhà không có thước đo góc, con gấp tờ giấy sao cho hai cạnh của một góc trùng nhau: nếp gấp chính là tia phân giác. Sau đó xoay một chiếc đi một chút rồi đo lại để xem cặp góc nào luôn bằng nhau, cặp nào luôn cộng thành 180°.', en: 'Take two chopsticks or two rulers and lay them crossed on a sheet of paper. Use a protractor to measure all four angles and write them down. If you have no protractor, fold a sheet so the two sides of an angle land on each other: the crease is the bisector. Then turn one a little and check which pairs stay equal and which always sum to 180°.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'straight', front: { vi: 'Góc bẹt là gì? Hai cạnh của nó có đặc điểm gì?', en: 'What is a straight angle? What is special about its sides?' }, back: { vi: 'Góc bẹt bằng 180° (nửa vòng). Hai cạnh của nó là hai tia đối nhau, nằm trên cùng một đường thẳng.', en: 'A straight angle is 180° (a half-turn). Its two sides are opposite rays on one line.' } },
          { id: 'adj-def', front: { vi: 'Hai góc kề bù cần thoả hai điều kiện nào?', en: 'What two conditions make two angles a linear pair?' }, back: { vi: 'Chung một cạnh, và hai cạnh còn lại là hai tia đối nhau. Khi đó tổng của chúng là 180°.', en: 'They share one side, and their other two sides are opposite rays. Then they add up to 180°.' } },
          { id: 'adj-why', front: { vi: 'Vì sao hai góc kề bù cộng lại là 180°?', en: 'Why does a linear pair add up to 180°?' }, back: { vi: 'Hai cạnh ngoài tạo thành góc bẹt (180°), còn cạnh chung chỉ chia góc bẹt làm hai phần.', en: 'The outer sides make a straight angle (180°), and the shared side just splits it into two parts.' } },
          { id: 'vert-why', front: { vi: 'Vì sao hai góc đối đỉnh luôn bằng nhau?', en: 'Why are vertical angles always equal?' }, back: { vi: 'Cả hai đều kề bù với một góc thứ ba, nên cùng bằng 180° trừ góc thứ ba đó.', en: 'Both are supplementary to the same third angle, so both equal 180° minus that angle.' } },
          { id: 'myth-fan', front: { vi: 'Hai góc bằng nhau và chung đỉnh có chắc là đối đỉnh không? Cho ví dụ.', en: 'Are equal angles with a shared vertex always vertical? Give an example.' }, back: { vi: 'Không. Hai nan cạnh nhau của chiếc quạt cho hai góc bằng nhau, chung đỉnh nhưng kề nhau, không đối nhau.', en: 'No. Two neighbouring slats of a fan give equal angles with a shared vertex, but they are neighbours, not facing each other.' } },
          { id: 'myth-sum', front: { vi: 'Hai góc cộng lại 180° có chắc là kề bù không?', en: 'Do two angles adding to 180° have to be a linear pair?' }, back: { vi: 'Không. Chúng chỉ "bù nhau". Muốn kề bù, hai góc còn phải kề nhau, tức là chung một cạnh, không chồng lên nhau, và hai cạnh còn lại là hai tia đối nhau.', en: 'No. They are only "supplementary". To be a linear pair they must also be neighbours: share one side, not overlap, and their other two sides must be opposite rays.' } },
          { id: 'total', front: { vi: 'Hai đường thẳng cắt nhau tạo bốn góc. Tổng bốn góc là bao nhiêu, vì sao?', en: 'Two crossing lines make four angles. What is their total, and why?' }, back: { vi: '360°, vì có hai cặp kề bù, mỗi cặp 180°. Đó cũng là một vòng đầy quanh điểm O.', en: '360°: two linear pairs of 180° each. It is also one full turn around point O.' } },
          { id: 'bisect', front: { vi: 'Tia phân giác của một góc là gì? Nếu góc 70° thì mỗi nửa bao nhiêu?', en: 'What is an angle bisector? If the angle is 70°, how big is each half?' }, back: { vi: 'Là tia nằm giữa hai cạnh và chia góc thành hai góc bằng nhau. Góc 70° được chia thành hai góc 35°.', en: 'A ray between the sides that splits the angle into two equal angles. A 70° angle splits into two 35° angles.' } },
          { id: 'next', front: { vi: 'Con sẽ dùng kề bù và đối đỉnh ở bài nào tiếp theo? Để làm gì?', en: 'In which next lesson will you use supplementary and vertical angles? For what?' }, back: { vi: 'Bài "Góc so le trong và hai đường thẳng song song", để suy ra góc so le trong từ góc đồng vị.', en: 'The lesson "Alternate interior angles and parallel lines": to get alternate angles from corresponding angles.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("m7-angles", {
 "figures": {
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 280\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"280\" rx=\"16\" fill=\"#f8fafc\"/><line x1=\"50\" y1=\"140\" x2=\"350\" y2=\"140\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"140\" x2=\"255\" y2=\"44.7\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"200\" y1=\"140\" x2=\"145\" y2=\"235.3\" stroke=\"#94a3b8\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-dasharray=\"8 8\"/><line x1=\"200\" y1=\"140\" x2=\"162.4\" y2=\"243.4\" stroke=\"#ea580c\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"140\" r=\"5\" fill=\"#1e293b\"/><text x=\"370\" y=\"148\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">A</text><text x=\"30\" y=\"148\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">C</text><text x=\"265\" y=\"35.4\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">B</text><text x=\"159.8\" y=\"271.6\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#c2410c\">D</text><text x=\"224\" y=\"168\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1e293b\">O</text><text x=\"110\" y=\"224\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#c2410c\">10°</text></svg>",
   "alt": {
    "vi": "Thanh AC nằm ngang qua O, tia OB chếch lên. Nửa thanh OD lệch 10° so với nét đứt kéo dài từ OB.",
    "en": "Bar AC lies flat through O with OB slanting up. Half-bar OD is 10° away from the dashed extension of OB."
   }
  },
  "p-measure": {
   "svg": "<svg viewBox=\"0 0 400 248\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"248\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M200,122 L234,122 A34,34 0 0 0 221.9,96 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M200,122 L166,122 A34,34 0 0 0 178.1,148 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M200,122 L221.9,96 A34,34 0 0 0 166,122 Z\" fill=\"#ea580c\" fill-opacity=\"0.3\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M200,122 L178.1,148 A34,34 0 0 0 234,122 Z\" fill=\"#ea580c\" fill-opacity=\"0.3\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"350\" y1=\"122\" x2=\"50\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"261.7\" y1=\"48.5\" x2=\"138.3\" y2=\"195.5\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"122\" r=\"5\" fill=\"#1e293b\"/><text x=\"368\" y=\"130\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">A</text><text x=\"32\" y=\"130\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">C</text><text x=\"273.3\" y=\"42.7\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">B</text><text x=\"126.7\" y=\"217.3\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">D</text><text x=\"261.6\" y=\"101.3\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1d4ed8\">50°</text><text x=\"174.6\" y=\"75.6\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#c2410c\">130°</text><text x=\"138.4\" y=\"158.7\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1d4ed8\">50°</text><text x=\"225.4\" y=\"184.4\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#c2410c\">120°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"88\" y=\"32\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1e293b\">Tuấn đọc</text><text class=\"en\" x=\"88\" y=\"58\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Tuan reads</text></g></svg>",
   "alt": {
    "vi": "Hai đường thẳng AC, BD cắt nhau tại O, bốn góc ghi 50°, 130°, 50°, 120° theo số Tuấn đọc.",
    "en": "Lines AC and BD cross at O; the four angles carry Tuan’s readings 50°, 130°, 50°, 120°."
   }
  },
  "a-chair": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#fefce8\"/><line x1=\"112\" y1=\"30\" x2=\"112\" y2=\"92\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"112\" y1=\"92\" x2=\"238\" y2=\"92\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"149.4\" y1=\"92\" x2=\"208.6\" y2=\"203.2\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"208.6\" y1=\"92\" x2=\"149.4\" y2=\"203.2\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"179\" cy=\"147.6\" r=\"5.5\" fill=\"#dc2626\"/><path d=\"M179,147.6 L166.8,170.6 A26,26 0 0 0 191.2,170.6 Z\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M179,147.6 L166.8,124.6 A26,26 0 0 0 166.8,170.6 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><text x=\"179\" y=\"202\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#2563eb\">56°</text><text x=\"132\" y=\"154\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#ea580c\">?</text><line x1=\"268\" y1=\"147.6\" x2=\"198\" y2=\"147.6\" stroke=\"#dc2626\" stroke-width=\"2\"/><polygon points=\"191,147.6 198,144.2 198,151\" fill=\"#dc2626\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"326\" y=\"144\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#dc2626\">Chốt</text><text class=\"en\" x=\"326\" y=\"170\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Pivot</text></g></svg>",
   "alt": {
    "vi": "Ghế xếp chữ X nhìn ngang: góc giữa hai chân dưới chốt là 56 độ, góc bên hông có dấu hỏi.",
    "en": "Side view of an X-shaped folding chair: 56 degrees between the legs below the pivot, a question mark at the side angle."
   }
  }
 },
 "cards": {
  "straight": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f0f9ff\"/><line x1=\"36\" y1=\"154\" x2=\"364\" y2=\"154\" stroke=\"#1e293b\" stroke-width=\"3\"/><polygon points=\"36,154 48,148 48,160\" fill=\"#1e293b\"/><polygon points=\"364,154 352,148 352,160\" fill=\"#1e293b\"/><path d=\"M200,154 L254,154 A54,54 0 0 0 146,154 Z\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><circle cx=\"200\" cy=\"154\" r=\"5\" fill=\"#dc2626\"/><text x=\"200\" y=\"184\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#dc2626\">O</text><text x=\"52\" y=\"182\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">x</text><text x=\"348\" y=\"182\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">y</text><text x=\"200\" y=\"130\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#2563eb\">180°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"34\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1e293b\">Hai tia đối nhau</text><text class=\"en\" x=\"200\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Opposite rays</text></g></svg>",
   "alt": {
    "vi": "Đường thẳng ngang có điểm O ở giữa, hai tia đối nhau Ox, Oy tạo góc bẹt 180 độ.",
    "en": "Horizontal straight line with midpoint O and opposite rays forming a 180 degree straight angle."
   }
  },
  "adj-def": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#f0fdf4\"/><line x1=\"36\" y1=\"160\" x2=\"364\" y2=\"160\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"200\" y1=\"160\" x2=\"282.5\" y2=\"61.7\" stroke=\"#059669\" stroke-width=\"3.5\"/><path d=\"M200,160 L248,160 A48,48 0 0 0 230.9,123.2 Z\" fill=\"#ffedd5\" stroke=\"#ea580c\" stroke-width=\"2\"/><path d=\"M200,160 L230.9,123.2 A48,48 0 0 0 152,160 Z\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"160\" r=\"4.5\" fill=\"#1e293b\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"102\" y=\"38\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#059669\">Cạnh chung</text><text class=\"en\" x=\"102\" y=\"64\" text-anchor=\"middle\" font-size=\"18\" fill=\"#059669\">Shared side</text></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"194\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#1e293b\">Tổng 180°</text><text class=\"en\" x=\"200\" y=\"220\" text-anchor=\"middle\" font-size=\"18\" fill=\"#475569\">Sum 180°</text></g></svg>",
   "alt": {
    "vi": "Đường thẳng ngang qua O và tia Oz chia góc bẹt thành hai góc kề bù màu xanh và cam.",
    "en": "Horizontal line through O and ray Oz splitting a straight angle into blue and orange adjacent angles."
   }
  },
  "vert-why": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#fff7ed\"/><line x1=\"20\" y1=\"118\" x2=\"204\" y2=\"118\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><line x1=\"52.9\" y1=\"188.5\" x2=\"171.1\" y2=\"47.5\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M112,118 L146,118 A34,34 0 0 0 133.9,92 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M112,118 L78,118 A34,34 0 0 0 90.1,144 Z\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M112,118 L133.9,92 A34,34 0 0 0 78,118 Z\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"2\"/><text x=\"158\" y=\"104\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#2563eb\">1</text><text x=\"66\" y=\"148\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#2563eb\">3</text><text x=\"96\" y=\"82\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#a16207\">2</text><text x=\"298\" y=\"86\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">∠1 + ∠2 = 180°</text><text x=\"298\" y=\"132\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"700\" fill=\"#1e293b\">∠3 + ∠2 = 180°</text><text x=\"298\" y=\"178\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#2563eb\">⇒ ∠1 = ∠3</text></svg>",
   "alt": {
    "vi": "Hai đường cắt tại O tô màu góc đối đỉnh 1, 3 và góc kề bù 2.",
    "en": "Intersecting lines at O with vertical angles 1 and 3 in blue and angle 2 in yellow."
   }
  },
  "bisect": {
   "svg": "<svg viewBox=\"0 0 400 236\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"236\" rx=\"16\" fill=\"#eff6ff\"/><line x1=\"54\" y1=\"182\" x2=\"260\" y2=\"182\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"54\" y1=\"182\" x2=\"108.7\" y2=\"31.7\" stroke=\"#1e293b\" stroke-width=\"3\"/><line x1=\"54\" y1=\"182\" x2=\"201.4\" y2=\"78.8\" stroke=\"#dc2626\" stroke-width=\"3.5\"/><path d=\"M114,182 A60,60 0 0 0 103.1,147.6\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M111.3,141.9 A70,70 0 0 0 77.9,116.2\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"152\" y=\"160\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#2563eb\">35°</text><text x=\"122\" y=\"100\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#2563eb\">35°</text><g class=\"bi-svg\"><text class=\"vi\" x=\"298\" y=\"96\" text-anchor=\"middle\" font-size=\"21\" font-weight=\"800\" fill=\"#dc2626\">Tia phân giác</text><text class=\"en\" x=\"298\" y=\"122\" text-anchor=\"middle\" font-size=\"18\" fill=\"#dc2626\">Angle bisector</text></g></svg>",
   "alt": {
    "vi": "Góc 70 độ có tia phân giác đỏ chia thành hai góc 35 độ đánh dấu bằng nhau.",
    "en": "A 70 degree angle split by a red bisector ray into two equal 35 degree angles."
   }
  }
 },
 "games": [
  {
   "step": "apply",
   "replace": null,
   "q": {
    "id": "a-angle-sort",
    "type": "classify",
    "kind": "connect",
    "prompt": {
     "vi": "Xếp mỗi vật thật quanh con vào cặp góc mà nó tạo ra (nối hình học với đời sống).",
     "en": "Sort each everyday object by the angle pair it forms."
    },
    "explain": {
     "vi": "Hai đường cắt nhau tạo góc đối đỉnh; một tia gặp đường thẳng tạo hai góc kề bù; tia chia đôi một góc là tia phân giác.",
     "en": "Crossing lines make vertical angles, a ray meeting a straight line makes a linear pair, and a ray halving an angle is its bisector."
    },
    "buckets": [
     {
      "id": "b1",
      "label": {
       "vi": "Góc đối đỉnh",
       "en": "Vertical angles"
      }
     },
     {
      "id": "b2",
      "label": {
       "vi": "Góc kề bù",
       "en": "Linear pair"
      }
     },
     {
      "id": "b3",
      "label": {
       "vi": "Tia phân giác",
       "en": "Angle bisector"
      }
     }
    ],
    "items": [
     {
      "text": {
       "vi": "Hai đường ray cắt chéo nhau",
       "en": "Two rail tracks crossing"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M100,70 L145.8,98.6 A54,54 0 0 0 145.8,41.4 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M100,70 L54.2,41.4 A54,54 0 0 0 54.2,98.6 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"174.6\" y1=\"23.4\" x2=\"25.4\" y2=\"116.6\" stroke=\"#b08968\" stroke-width=\"24\" stroke-linecap=\"butt\" stroke-dasharray=\"5 11\"/><line x1=\"174.6\" y1=\"23.4\" x2=\"25.4\" y2=\"116.6\" stroke=\"#64748b\" stroke-width=\"14\" stroke-linecap=\"butt\"/><line x1=\"174.6\" y1=\"23.4\" x2=\"25.4\" y2=\"116.6\" stroke=\"#f8fafc\" stroke-width=\"7\" stroke-linecap=\"butt\"/><line x1=\"25.4\" y1=\"23.4\" x2=\"174.6\" y2=\"116.6\" stroke=\"#b08968\" stroke-width=\"24\" stroke-linecap=\"butt\" stroke-dasharray=\"5 11\"/><line x1=\"25.4\" y1=\"23.4\" x2=\"174.6\" y2=\"116.6\" stroke=\"#64748b\" stroke-width=\"14\" stroke-linecap=\"butt\"/><line x1=\"25.4\" y1=\"23.4\" x2=\"174.6\" y2=\"116.6\" stroke=\"#f8fafc\" stroke-width=\"7\" stroke-linecap=\"butt\"/></svg>",
      "alt": {
       "vi": "Hai đường ray cắt nhau, tô hai góc đối diện qua chỗ cắt.",
       "en": "Two tracks crossing, with the two facing angles coloured."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai đường thẳng cắt nhau tạo hai góc đối đỉnh ở hai phía.",
       "en": "Two crossing lines make vertical angles on either side."
      }
     },
     {
      "text": {
       "vi": "Cành cây mọc từ thân thẳng",
       "en": "Branch on straight trunk"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M76,74 L106.1,58.2 A34,34 0 0 0 76,40 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M76,74 L76,108 A34,34 0 0 0 106.1,58.2 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"76\" y1=\"16\" x2=\"76\" y2=\"126\" stroke=\"#92400e\" stroke-width=\"9\" stroke-linecap=\"round\"/><line x1=\"76\" y1=\"74\" x2=\"156\" y2=\"32\" stroke=\"#92400e\" stroke-width=\"7\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Thân cây thẳng đứng có một cành chếch ra tạo hai góc kề nhau.",
       "en": "Straight tree trunk with a slanted branch forming two adjacent angles."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Thân cây thẳng và cành chung cạnh tạo hai góc kề bù tổng 180°.",
       "en": "A straight trunk and branch share a side to make a 180° linear pair."
      }
     },
     {
      "text": {
       "vi": "Thân mũi tên và đầu nhọn",
       "en": "Arrow shaft and arrow tip"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M168,70 L131.2,39.1 A48,48 0 0 0 120,70 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M168,70 L120,70 A48,48 0 0 0 131.2,100.9 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"168\" y1=\"70\" x2=\"24\" y2=\"70\" stroke=\"#64748b\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"70\" x2=\"109.8\" y2=\"21.1\" stroke=\"#64748b\" stroke-width=\"7\" stroke-linecap=\"round\"/><line x1=\"168\" y1=\"70\" x2=\"109.8\" y2=\"118.9\" stroke=\"#64748b\" stroke-width=\"7\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Mũi tên có thân nằm chính giữa hai cạnh của đầu nhọn.",
       "en": "An arrow whose shaft runs midway between the two edges of its tip."
      },
      "bucket": "b3",
      "feedback": {
       "vi": "Thân mũi tên chia góc ở đầu nhọn thành hai góc bằng nhau.",
       "en": "The shaft splits the tip angle into two equal angles."
      }
     },
     {
      "text": {
       "vi": "Vạch sơn chữ X trên đường",
       "en": "An X painted on the road"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"14\" y=\"8\" width=\"172\" height=\"124\" rx=\"10\" fill=\"#475569\"/><path d=\"M100,70 L124.1,43.2 A36,36 0 0 0 75.9,43.2 Z\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#93c5fd\" stroke-width=\"2\"/><path d=\"M100,70 L75.9,96.8 A36,36 0 0 0 124.1,96.8 Z\" fill=\"#93c5fd\" fill-opacity=\"0.9\" stroke=\"#93c5fd\" stroke-width=\"2\"/><line x1=\"141.5\" y1=\"23.9\" x2=\"58.5\" y2=\"116.1\" stroke=\"#facc15\" stroke-width=\"10\" stroke-linecap=\"round\"/><line x1=\"58.5\" y1=\"23.9\" x2=\"141.5\" y2=\"116.1\" stroke=\"#facc15\" stroke-width=\"10\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Hai vạch sơn bắt chéo hình chữ X, tô góc trên và góc dưới.",
       "en": "Two painted stripes crossing in an X, with the top and bottom angles coloured."
      },
      "bucket": "b1",
      "feedback": {
       "vi": "Hai vạch cắt nhau nên góc trên và góc dưới đối đỉnh.",
       "en": "The stripes cross, so the top and bottom angles are vertical."
      }
     },
     {
      "text": {
       "vi": "Cọc cắm nghiêng trên đất phẳng",
       "en": "A slanted post in flat ground"
      },
      "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"12\" y=\"108\" width=\"176\" height=\"20\" fill=\"#d6c3a5\"/><path d=\"M88,108 L122,108 A34,34 0 0 0 106,79.2 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M88,108 L106,79.2 A34,34 0 0 0 54,108 Z\" fill=\"#2563eb\" fill-opacity=\"0.35\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"12\" y1=\"108\" x2=\"188\" y2=\"108\" stroke=\"#64748b\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"88\" y1=\"108\" x2=\"139.9\" y2=\"24.9\" stroke=\"#92400e\" stroke-width=\"9\" stroke-linecap=\"round\"/></svg>",
      "alt": {
       "vi": "Cọc cắm nghiêng trên mặt đất phẳng, tô hai góc ở hai bên chân cọc.",
       "en": "A slanted post in flat ground, with the angles on both sides of its foot coloured."
      },
      "bucket": "b2",
      "feedback": {
       "vi": "Mặt đất phẳng là một đường thẳng, cọc chia góc bẹt thành hai góc kề bù.",
       "en": "Flat ground is a straight line; the post splits the straight angle into a linear pair."
      }
     }
    ]
   }
  }
 ],
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "find-error",
  "prompt": {
   "vi": "Khôi chứng minh AOB = COD: (1) AOB kề bù với BOC nên AOB = 180° − BOC. (2) COD đối đỉnh với AOB nên COD = AOB. Bước nào không hợp lệ? Con sửa lại.",
   "en": "Khoi proves AOB = COD: (1) AOB and BOC are a linear pair, so AOB = 180° − BOC. (2) COD is vertical to AOB, so COD = AOB. Which step is not valid? Fix it."
  },
  "points": [
   {
    "vi": "Bước 2 không hợp lệ, vì nó lấy luôn điều đang cần chứng minh",
    "en": "Step 2 is not valid: it uses the very thing being proved"
   },
   {
    "vi": "Sửa lại: COD kề bù với BOC vì chung cạnh OC, còn OB và OD là hai tia đối nhau",
    "en": "Fix: COD and BOC are a linear pair, sharing OC, with OB and OD opposite rays"
   },
   {
    "vi": "Vậy COD = 180° − BOC, nên AOB = COD",
    "en": "So COD = 180° − BOC, and AOB = COD"
   }
  ],
  "model": {
   "vi": "Bước 2 không hợp lệ vì \"đối đỉnh thì bằng nhau\" chính là điều đang chứng minh. Sửa lại: COD và BOC kề bù (chung cạnh OC; OB, OD là hai tia đối nhau) nên COD = 180° − BOC. AOB cũng bằng 180° − BOC, nên AOB = COD.",
   "en": "Step 2 is not valid because “vertical angles are equal” is what we are proving. Fix: COD and BOC are a linear pair (they share OC; OB and OD are opposite rays), so COD = 180° − BOC. AOB is also 180° − BOC, so AOB = COD."
  },
  "explain": {
   "vi": "Khi chứng minh, mỗi bước chỉ được dùng điều đã biết từ trước.",
   "en": "In a proof, each step may use only what is already known."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 244\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"244\" rx=\"16\" fill=\"#fff7ed\"/><path d=\"M200,122 L246,122 A46,46 0 0 0 225.7,83.9 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M200,122 L154,122 A46,46 0 0 0 174.3,160.1 Z\" fill=\"#2563eb\" fill-opacity=\"0.3\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M200,122 L221.2,90.5 A38,38 0 0 0 162,122 Z\" fill=\"#ea580c\" fill-opacity=\"0.3\" stroke=\"#ea580c\" stroke-width=\"2\"/><line x1=\"350\" y1=\"122\" x2=\"50\" y2=\"122\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"253.7\" y1=\"42.4\" x2=\"146.3\" y2=\"201.6\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"200\" cy=\"122\" r=\"5\" fill=\"#1e293b\"/><text x=\"368\" y=\"130\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">A</text><text x=\"32\" y=\"130\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">C</text><text x=\"263.7\" y=\"35.5\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">B</text><text x=\"136.3\" y=\"224.5\" text-anchor=\"middle\" font-size=\"23\" font-weight=\"800\" fill=\"#1e293b\">D</text><text x=\"222\" y=\"150\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1e293b\">O</text></svg>",
   "alt": {
    "vi": "Hai đường thẳng AC, BD cắt nhau tại O; góc BOC nằm giữa hai góc AOB và COD.",
    "en": "Lines AC and BD cross at O; angle BOC sits between AOB and COD."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
