/* [Fable] p7-friction - GOLD-STANDARD lesson. Copy the structure, not the words.
 * Content only: graph data (title, grade, prerequisites) lives in lessons/manifest.js.
 * All explanations, questions and figures here are original (no textbook text or pictures).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var INK = '#1e293b', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', MUTED = '#64748b';

  /* ---------- small SVG string helpers (static figures) ---------- */
  function arrow(x1, y1, x2, y2, color, id) {
    return '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="6" stroke-linecap="round" marker-end="url(#' + id + ')"/>';
  }
  function box(x, y, w, h, fill, stroke) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function jag(x0, x1, y, amp, step, phase) {
    var d = 'M' + x0 + ',' + y, i = 0;
    for (var x = x0; x <= x1; x += step, i++) d += ' L' + x + ',' + (y + ((i + phase) % 2 ? amp : -amp));
    return d;
  }

  /* Figure 1: what "smooth" looks like when magnified */
  var figZoom = '<svg viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="300" fill="#f8fafc"/>' +
    // left: what the eye sees
    '<rect x="40" y="170" width="200" height="16" fill="#b7791f"/>' +
    '<rect x="90" y="110" width="100" height="60" rx="8" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>' +
    '<circle cx="140" cy="170" r="26" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="160" y1="188" x2="232" y2="236" stroke="' + INK + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    T(140, 60, 'Mắt thấy phẳng lì', 'To the eye: perfectly flat', { size: 17, weight: 700, fill: INK }) +
    // right: magnified view inside a big lens
    '<circle cx="440" cy="165" r="118" fill="#ffffff" stroke="' + INK + '" stroke-width="4"/>' +
    '<clipPath id="fz-clip"><circle cx="440" cy="165" r="116"/></clipPath>' +
    '<g clip-path="url(#fz-clip)">' +
      '<path d="' + jag(310, 580, 150, 13, 22, 0) + ' L580,40 L310,40 Z" fill="#fdba74" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="' + jag(310, 580, 168, 13, 22, 1) + ' L580,300 L310,300 Z" fill="#e7c08a" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    '</g>' +
    T(440, 92, 'đáy hộp', 'bottom of the box', { size: 15, fill: '#7c2d12', weight: 700 }) +
    T(440, 232, 'mặt bàn', 'table top', { size: 15, fill: '#7c2d12', weight: 700 }) +
    T(440, 22, 'Phóng to thì gồ ghề, cài nhau', 'Magnified: bumpy and interlocked', { size: 17, weight: 700, fill: INK }) +
    '</svg>';

  /* Figure 2: friction can push you FORWARD */
  var figWalk = '<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="280" fill="#f8fafc"/>' +
    '<rect x="0" y="190" width="640" height="90" fill="#d6d3d1"/>' +
    '<path d="' + jag(0, 640, 190, 3, 10, 0) + '" fill="none" stroke="#78716c" stroke-width="3"/>' +
    // shoe pushing off
    '<path d="M250,186 L250,150 Q252,128 276,130 L304,134 Q318,150 352,160 Q378,166 378,186 Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>' +
    '<rect x="250" y="180" width="128" height="8" fill="#facc15"/>' +
    '<path d="M262,128 L262,60 L300,60 L300,132" fill="#93c5fd" stroke="#1e40af" stroke-width="3"/>' +
    arrow(470, 46, 590, 46, GREEN, 'fw-go') + T(530, 76, 'Hướng con đi', 'You walk this way', { size: 15, fill: GREEN, weight: 700 }) +
    arrow(300, 222, 180, 222, BLUE, 'fw-push') + T(150, 250, 'Chân đạp đất ra phía sau', 'Foot pushes the ground BACKWARD', { size: 15, fill: BLUE, weight: 700 }) +
    arrow(330, 204, 450, 204, RED, 'fw-fric') + T(500, 232, 'Ma sát nghỉ đẩy chân ra trước', 'Static friction pushes the foot FORWARD', { size: 15, fill: RED, weight: 700 }) +
    '</svg>';

  /* Figure 3 (summary): one-picture map of the lesson */
  var figMap = '<svg viewBox="0 0 760 470" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="760" height="470" fill="#f8fafc"/>' +
    '<g stroke="#94a3b8" stroke-width="3" fill="none">' +
      '<path d="M380,176 L128,128"/><path d="M380,176 L380,128"/><path d="M380,176 L632,128"/>' +
      '<path d="M380,290 L190,330"/><path d="M380,290 L570,330"/>' +
    '</g>' +
    box(205, 176, 350, 114, '#dbeafe', BLUE) +
    T(380, 208, 'LỰC MA SÁT', 'FRICTION', { size: 22, weight: 800, fill: '#1e3a8a' }) +
    T(380, 258, 'chống lại sự trượt giữa hai mặt tiếp xúc', 'resists sliding between two touching surfaces', { size: 13.5, fill: INK }) +
    box(10, 26, 236, 102, '#ffffff', MUTED) +
    T(128, 56, 'Ma sát nghỉ', 'Static friction', { size: 17, weight: 800, fill: INK }) +
    T(128, 100, 'bằng đúng lực kéo, tới mức tối đa', 'equals the pull, up to a limit', { size: 12.5, fill: INK }) +
    box(262, 26, 236, 102, '#ffffff', MUTED) +
    T(380, 56, 'Ma sát trượt', 'Sliding friction', { size: 17, weight: 800, fill: INK }) +
    T(380, 100, 'nhỏ hơn mức tối đa của ma sát nghỉ', 'below the static limit', { size: 12.5, fill: INK }) +
    box(514, 26, 236, 102, '#ffffff', MUTED) +
    T(632, 56, 'Ma sát lăn', 'Rolling friction', { size: 17, weight: 800, fill: INK }) +
    T(632, 100, 'nhỏ hơn ma sát trượt rất nhiều', 'far smaller than sliding friction', { size: 12.5, fill: INK }) +
    box(20, 330, 340, 124, '#fef3c7', '#b45309') +
    T(190, 356, 'Lớn hay nhỏ là do đâu?', 'What makes it big or small?', { size: 16, weight: 800, fill: '#78350f' }) +
    T(190, 394, 'Có: mặt nhám hơn, ép mạnh hơn', 'YES: rougher surface, harder pressing', { size: 13.5, fill: INK }) +
    T(190, 428, 'Gần như không: diện tích tiếp xúc', 'ALMOST NOT: contact area', { size: 13.5, fill: INK }) +
    box(400, 330, 340, 124, '#dcfce7', GREEN) +
    T(570, 356, 'Có lợi hay có hại?', 'Helpful or harmful?', { size: 16, weight: 800, fill: '#14532d' }) +
    T(570, 394, 'Lợi (đi, cầm, phanh): làm nhám, ép mạnh', 'Helpful (walk, grip, brake): roughen, press', { size: 13, fill: INK }) +
    T(570, 428, 'Hại (mòn, nóng): bôi trơn, dùng bánh xe', 'Harmful (wear, heat): oil it, use wheels', { size: 13, fill: INK }) +
    '</svg>';

  /* Figure 4 (apply): braking on a dry and a wet road */
  var figBrake = '<svg viewBox="0 0 640 256" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="640" height="256" fill="#f8fafc"/>' +
    [0, 1].map(function (i) {
      var y = 30 + i * 118, len = i ? 430 : 250, col = i ? '#93c5fd' : '#d6d3d1';
      return '<rect x="20" y="' + (y + 34) + '" width="600" height="16" fill="' + col + '"/>' +
        '<circle cx="62" cy="' + (y + 24) + '" r="11" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="104" cy="' + (y + 24) + '" r="11" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
        '<path d="M62,' + (y + 24) + ' L78,' + (y + 4) + ' L98,' + (y + 4) + ' L104,' + (y + 24) + ' M78,' + (y + 4) + ' L86,' + (y + 24) + ' L62,' + (y + 24) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<line x1="118" y1="' + (y + 58) + '" x2="' + (118 + len) + '" y2="' + (y + 58) + '" stroke="' + RED + '" stroke-width="5"/>' +
        '<line x1="118" y1="' + (y + 50) + '" x2="118" y2="' + (y + 66) + '" stroke="' + RED + '" stroke-width="4"/><line x1="' + (118 + len) + '" y1="' + (y + 50) + '" x2="' + (118 + len) + '" y2="' + (y + 66) + '" stroke="' + RED + '" stroke-width="4"/>' +
        T(118 + len / 2, y + 80, i ? 'Đường ướt, quãng đường phanh dài hơn' : 'Đường khô, quãng đường phanh ngắn', i ? 'Wet road: longer braking distance' : 'Dry road: short braking distance', { size: 14, fill: RED, weight: 700 });
    }).join('') +
    '</svg>';

  /* ---------- Picture-first kit (SPEC §21): one idea per picture, short labels ---------- */
  var ORANGE = '#fb923c', BROWN = '#9a3412', TAN = '#e7c08a', GROUND = '#d6d3d1';
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  /* force arrow with a filled head; the length of the arrow carries the size of the force */
  function force(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 15, hw = 9, bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a), px = -Math.sin(a) * hw, py = Math.cos(a) * hw;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + color + '" stroke-width="' + (w || 6) + '" stroke-linecap="round"/>' +
      '<path d="M' + x2 + ',' + y2 + ' L' + (bx + px).toFixed(1) + ',' + (by + py).toFixed(1) + ' L' + (bx - px).toFixed(1) + ',' + (by - py).toFixed(1) + ' Z" fill="' + color + '"/>';
  }
  function block(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + ORANGE + '" stroke="' + BROWN + '" stroke-width="3"/>'; }
  function ground(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="12" fill="' + GROUND + '" stroke="#78716c" stroke-width="2"/>'; }
  function wheel(cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#334155" stroke="#0f172a" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (r / 3).toFixed(1) + '" fill="#cbd5e1"/>'; }
  function shoe(x, y, k) {   // sole bottom-left corner at (x, y), scale k
    function p(px, py) { return (x + px * k).toFixed(1) + ',' + (y + py * k).toFixed(1); }
    return '<path d="M' + p(0, 0) + ' L' + p(0, -40) + ' Q' + p(2, -60) + ' ' + p(26, -58) + ' L' + p(52, -54) + ' Q' + p(66, -36) + ' ' + p(100, -26) + ' Q' + p(126, -20) + ' ' + p(126, 0) + ' Z" fill="#334155" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="' + x + '" y="' + (y - 6 * k).toFixed(1) + '" width="' + (126 * k).toFixed(1) + '" height="' + (6 * k).toFixed(1) + '" fill="#facc15"/>';
  }
  var LBL = { size: 18, weight: 700, fill: INK }, LRED = { size: 18, weight: 800, fill: RED }, LBLUE = { size: 18, weight: 800, fill: BLUE };

  /* 1. Looks flat, is bumpy */
  var picLook = pic(
    '<rect x="20" y="120" width="150" height="14" fill="#b7791f"/>' + block(50, 78, 80, 42) +
    '<circle cx="90" cy="120" r="20" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
    '<line x1="108" y1="110" x2="198" y2="70" stroke="' + INK + '" stroke-width="3" stroke-dasharray="6 5"/>' +
    '<rect x="200" y="14" width="184" height="136" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="' + jag(202, 382, 78, 12, 20, 0) + ' L382,16 L202,16 Z" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="' + jag(202, 382, 88, 12, 20, 0) + ' L382,148 L202,148 Z" fill="' + TAN + '" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    T(95, 178, 'Mắt thường: phẳng', 'To the eye: flat', LBL) + T(292, 182, 'Phóng to: lồi lõm', 'Magnified: bumpy', LBL));

  /* 2. Bumps fit into dips; at the real contact points the surfaces stick a little */
  var picLock = pic(
    '<path d="' + jag(20, 380, 96, 18, 40, 0) + ' L380,16 L20,16 Z" fill="#fdba74" stroke="' + BROWN + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="' + jag(20, 380, 104, 18, 40, 0) + ' L380,178 L20,178 Z" fill="' + TAN + '" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>' +
    [140, 220, 300].map(function (x) { return '<circle cx="' + x + '" cy="118" r="7" fill="' + GREEN + '" stroke="#fff" stroke-width="2"/>'; }).join('') +
    T(200, 52, 'đáy hộp', 'box bottom', { size: 18, weight: 700, fill: '#7c2d12' }) + T(200, 150, 'mặt bàn', 'table top', { size: 18, weight: 700, fill: '#7c2d12' }) +
    '<circle cx="120" cy="198" r="7" fill="' + GREEN + '"/>' + T(136, 204, 'chỗ bám dính', 'sticky contact spot', { size: 18, weight: 700, fill: GREEN, anchor: 'start' }), 236);

  /* 3. Pull one way: friction at the contact surface pulls back */
  var picResist = pic(ground(20, 140, 360) + block(140, 80, 120, 60) +
    force(260, 110, 370, 110, BLUE) + T(318, 70, 'lực kéo', 'pull', LBLUE) +
    force(200, 140, 90, 140, RED) + T(110, 180, 'lực ma sát', 'friction', LRED));

  /* 4. Press harder or rougher surface: deeper interlocking, more friction */
  var picMore = pic(
    '<line x1="200" y1="14" x2="200" y2="236" stroke="#cbd5e1" stroke-width="2"/>' +
    T(100, 32, 'Ép mạnh hơn', 'Press harder', LBL) + T(300, 32, 'Mặt nhám hơn', 'Rougher surface', LBL) +
    ground(10, 112, 180) + block(100, 80, 60, 32) + force(130, 112, 95, 112, RED) +
    ground(10, 222, 180) + block(100, 158, 60, 32) + block(100, 190, 60, 32) + force(130, 222, 60, 222, RED) +
    ground(210, 112, 180) + block(300, 80, 60, 32) + force(330, 112, 295, 112, RED) +
    '<path d="' + jag(210, 390, 228, 8, 12, 0) + ' L390,236 L210,236 Z" fill="' + GROUND + '" stroke="#78716c" stroke-width="2"/>' + block(300, 188, 60, 32) + force(330, 220, 260, 220, RED) +
    force(120, 256, 70, 256, RED, 5) + T(130, 262, 'ma sát', 'friction', { size: 17, weight: 800, fill: RED, anchor: 'start' }), 290);

  /* 5. Static friction matches the push (20 N and 50 N from the hook) */
  var picStatic = pic(
    ground(20, 80, 360) + block(160, 40, 80, 40) + force(240, 60, 290, 60, BLUE) + T(298, 66, '20 N', '20 N', { size: 20, weight: 800, fill: BLUE, anchor: 'start' }) +
    force(200, 80, 150, 80, RED) + T(140, 72, '20 N', '20 N', { size: 20, weight: 800, fill: RED, anchor: 'end' }) +
    ground(20, 176, 360) + block(160, 136, 80, 40) + force(240, 156, 365, 156, BLUE) + T(300, 140, '50 N', '50 N', { size: 20, weight: 800, fill: BLUE }) +
    force(200, 176, 75, 176, RED) + T(112, 162, '50 N', '50 N', { size: 20, weight: 800, fill: RED }) +
    T(200, 214, 'Vẫn đứng yên: hai lực bằng nhau', 'Still at rest: the forces are equal', { size: 17, weight: 700, fill: INK }), 240);

  /* 6. Friction against pull: grows with the pull, peaks, then drops a little and stays (sliding) */
  var picGraph = pic(
    '<line x1="60" y1="190" x2="380" y2="190" stroke="' + INK + '" stroke-width="3"/><line x1="60" y1="190" x2="60" y2="40" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M60,190 L220,80" fill="none" stroke="' + BLUE + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M220,80 L236,100 L370,100" fill="none" stroke="' + RED + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="220" cy="80" r="7" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
    T(68, 30, 'ma sát', 'friction', { size: 17, weight: 700, fill: INK, anchor: 'start' }) +
    T(240, 42, 'mức lớn nhất', 'largest value', { size: 17, weight: 800, fill: INK }) +
    T(118, 108, 'nghỉ', 'static', { size: 18, weight: 800, fill: BLUE, anchor: 'end' }) +
    T(306, 130, 'trượt', 'sliding', { size: 18, weight: 800, fill: RED }) +
    T(380, 214, 'lực kéo', 'pull', { size: 17, weight: 700, fill: INK, anchor: 'end' }), 240);

  /* 7. Sliding versus rolling: the same box, a much smaller resisting force on wheels */
  function motion(x, y) { return force(x, y, x + 60, y, GREEN, 4); }
  var picRoll = pic(
    ground(20, 90, 360) + block(170, 50, 90, 40) + motion(185, 34) + force(215, 90, 85, 90, RED) + T(60, 56, 'trượt', 'sliding', { size: 18, weight: 800, fill: INK }) +
    ground(20, 200, 360) + block(170, 152, 90, 34) + wheel(192, 192, 9) + wheel(238, 192, 9) + motion(185, 138) + force(215, 200, 190, 200, RED) +
    T(60, 166, 'lăn', 'rolling', { size: 18, weight: 800, fill: INK }) +
    T(200, 240, 'ma sát nhỏ hơn rất nhiều', 'far less friction', { size: 17, weight: 800, fill: RED }), 266);

  /* check: a crate on an accelerating truck */
  var picTruck = pic(ground(10, 172, 380) +
    '<rect x="40" y="110" width="220" height="40" rx="6" fill="#93c5fd" stroke="#1e40af" stroke-width="3"/>' +
    '<path d="M260,150 L260,82 L320,82 L346,112 L346,150 Z" fill="#93c5fd" stroke="#1e40af" stroke-width="3" stroke-linejoin="round"/>' +
    wheel(90, 160, 14) + wheel(300, 160, 14) + block(110, 70, 80, 40) +
    T(150, 98, '?', '?', { size: 26, weight: 800, fill: '#7c2d12' }) +
    force(240, 40, 350, 40, GREEN, 5) + T(170, 46, 'xe tăng tốc', 'speeding up', { size: 18, weight: 800, fill: GREEN }), 196);

  /* myth: lying flat or standing up, the same pull starts the slide */
  var picArea = pic(
    ground(10, 120, 180) + block(40, 90, 110, 30) + force(150, 105, 190, 105, BLUE) + T(95, 160, 'nằm', 'flat', LBL) +
    ground(210, 120, 180) + block(255, 40, 40, 80) + force(295, 80, 335, 80, BLUE) + T(275, 160, 'dựng', 'upright', LBL) +
    T(200, 90, '=', '=', { size: 34, weight: 800, fill: INK }) +
    T(200, 204, 'lực kéo để trượt gần như bằng nhau', 'about the same pull to slide', { size: 17, weight: 700, fill: INK }), 236);

  /* friend or enemy */
  var picHelpHarm = pic(
    '<rect x="10" y="10" width="185" height="216" rx="14" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="3"/>' +
    '<rect x="205" y="10" width="185" height="216" rx="14" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
    T(102, 38, 'Có lợi', 'Helpful', { size: 20, weight: 800, fill: GREEN }) + T(298, 38, 'Có hại', 'Harmful', { size: 20, weight: 800, fill: RED }) +
    ground(24, 140, 156) + shoe(40, 140, 0.95) + force(112, 156, 160, 156, RED, 5) +
    T(102, 190, 'Tăng: nhám, ép mạnh', 'More: rough, press hard', { size: 16, weight: 700, fill: INK }) +
    '<circle cx="262" cy="110" r="34" fill="#e2e8f0" stroke="#334155" stroke-width="4"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { var a = i * Math.PI / 3; return '<circle cx="' + (262 + 22 * Math.cos(a)).toFixed(1) + '" cy="' + (110 + 22 * Math.sin(a)).toFixed(1) + '" r="7" fill="#94a3b8" stroke="#334155" stroke-width="2"/>'; }).join('') +
    '<circle cx="262" cy="110" r="10" fill="#334155"/>' +
    '<path d="M346,80 Q336,98 336,108 A10,10 0 0 0 356,108 Q356,98 346,80 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>' +
    T(298, 190, 'Giảm: dầu, ổ bi', 'Less: oil, bearings', { size: 16, weight: 700, fill: INK }), 236);

  /* walking: the ground's friction pushes the foot forward */
  var picWalkSmall = pic(ground(10, 150, 380) + shoe(120, 150, 1.25) +
    force(200, 166, 330, 166, RED) + T(270, 196, 'ma sát đẩy chân tới', 'friction pushes the foot ahead', { size: 17, weight: 800, fill: RED }) +
    force(250, 40, 350, 40, GREEN, 5) + T(170, 46, 'hướng đi', 'way you walk', { size: 18, weight: 800, fill: GREEN }), 226);

  /* the three kinds side by side: largest static, sliding a little less, rolling far less */
  function bars(x, y, s, gap) {   // x,y = bottom-left; s = scale; gap = distance between bars (bar heights are a sketch, not data)
    var hs = [100, 82, 12], cols = [BLUE, RED, GREEN], bw = 32 * s;
    return hs.map(function (h, i) { return '<rect x="' + (x + i * gap) + '" y="' + (y - h * s) + '" width="' + bw + '" height="' + (h * s) + '" rx="4" fill="' + cols[i] + '"/>'; }).join('') +
      '<line x1="' + (x - 10) + '" y1="' + y + '" x2="' + (x + 2 * gap + bw + 10) + '" y2="' + y + '" stroke="' + INK + '" stroke-width="3"/>';
  }
  var picKinds = pic(bars(60, 160, 1.3, 120) +
    T(81, 188, 'nghỉ (lớn nhất)', 'static (max)', { size: 16, weight: 800, fill: BLUE }) + T(201, 188, 'trượt', 'sliding', { size: 16, weight: 800, fill: RED }) +
    T(321, 188, 'lăn', 'rolling', { size: 16, weight: 800, fill: GREEN }) + T(380, 34, 'độ lớn ma sát', 'size of friction', { size: 16, weight: 700, fill: MUTED, anchor: 'end' }), 220);

  /* Summary map: friction in the middle, five picture branches */
  var figMap2 = (function () {
    function cell(x, y, inner, vi, en, stroke, w) {
      w = w || 240;
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="190" rx="18" fill="#fff" stroke="' + stroke + '" stroke-width="3"/>' + inner +
        T(x + w / 2, y + 152, vi, en, { size: 20, weight: 800, fill: INK });
    }
    var s = '<svg viewBox="0 0 760 580" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="580" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4" fill="none"><path d="M380,290 L130,200"/><path d="M380,290 L380,200"/><path d="M380,290 L630,200"/><path d="M380,290 L230,380"/><path d="M380,290 L530,380"/></g>';
    s += cell(10, 20, ground(30, 120, 200) + block(95, 70, 70, 50) + force(165, 95, 225, 95, BLUE) + force(130, 120, 70, 120, RED),
      'Nghỉ = lực kéo', 'Static = pull', BLUE);
    s += cell(260, 20, bars(300, 125, 0.9, 62), 'Nghỉ > trượt ≫ lăn', 'Static > sliding >> rolling', RED);
    s += cell(510, 20, '<path d="' + jag(530, 730, 120, 7, 10, 0) + ' L730,132 L530,132 Z" fill="' + GROUND + '" stroke="#78716c" stroke-width="2"/>' + block(600, 36, 60, 40) + block(600, 76, 60, 40) +
      force(630, 116, 550, 116, RED), 'Nhám, ép mạnh: tăng', 'Rough, pressed: more', '#b45309');
    s += cell(85, 380, ground(110, 486, 240) + block(140, 450, 100, 36) + T(270, 476, '≈', '≈', { size: 34, weight: 800, fill: INK }) + block(300, 410, 40, 76),
      'Diện tích: gần như không', 'Area: hardly matters', MUTED, 290);
    s += cell(385, 380, ground(420, 486, 140) + shoe(430, 486, 0.85) + '<path d="M610,410 Q592,442 592,458 A18,18 0 0 0 628,458 Q628,442 610,410 Z" fill="#facc15" stroke="#a16207" stroke-width="2.5"/>',
      'Có lợi và có hại', 'Helpful and harmful', GREEN, 290);
    s += '<rect x="270" y="245" width="220" height="90" rx="18" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="4"/>' +
      T(380, 288, 'LỰC MA SÁT', 'FRICTION', { size: 28, weight: 800, fill: '#1e3a8a' });
    return s + '</svg>';
  })();

  KL.registerLesson({
    id: 'p7-friction',
    version: 3,
    minutes: 30,
    summary: { vi: 'Vì sao tủ nặng đẩy mãi không đi, và vì sao không có ma sát thì con không thể bước nổi một bước.', en: 'Why a heavy cupboard refuses to move, and why you could not take one step without friction.' },

    terms: [
      { vi: 'lực ma sát', en: 'friction' },
      { vi: 'ma sát nghỉ', en: 'static friction' },
      { vi: 'ma sát trượt', en: 'sliding friction', note: { vi: 'sách tiếng Anh còn gọi là kinetic friction', en: 'also called kinetic friction' } },
      { vi: 'ma sát lăn', en: 'rolling friction' },
      { vi: 'bề mặt tiếp xúc', en: 'contact surface' },
      { vi: 'lực ép', en: 'pressing force', note: { vi: 'lực vật ép vuông góc lên mặt đỡ', en: 'how hard the object presses straight into the surface' } },
      { vi: 'lực kéo', en: 'pulling force' },
      { vi: 'bôi trơn', en: 'lubrication' },
      { vi: 'quãng đường phanh', en: 'braking distance' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Thầy Nguyễn Chí Sơn', verified: '2026-11-30',
        title: { vi: 'Ôn lực ma sát theo Kết nối tri thức', en: 'Friction review' },
        url: 'https://www.youtube.com/watch?v=8F5j4vxGIDc' },
      { kind: 'video', lang: 'vi', source: 'BÀI GIẢNG KHOA HỌC TỰ NHIÊN', verified: '2026-11-30',
        title: { vi: 'Thí nghiệm đo ma sát nghỉ và trượt', en: 'Measuring static and sliding friction' },
        url: 'https://www.youtube.com/watch?v=CAqygy0KeSI' },
      { kind: 'video', lang: 'en', source: 'MooMooMath and Science', verified: '2026-11-30',
        title: { vi: 'Các loại lực ma sát', en: 'Types of friction' },
        url: 'https://www.youtube.com/watch?v=R10tuvCdl8c' }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con giúp bố đẩy một tủ sách nặng. Con đẩy nhẹ thì tủ không nhúc nhích. Đẩy mạnh hơn một chút, tủ vẫn không nhúc nhích. Lạ thật, con đẩy thật mà tủ cứ đứng im. Chắc có một lực nào đó đang chống lại con.', en: 'You help Dad push a heavy bookcase. A gentle push: it does not budge. A slightly harder push: still nothing. Strange: you really are pushing, yet it stays put, so some force must be pushing back.' },
        prompt: { vi: 'Lúc tủ còn đứng yên, lực ma sát của sàn nhà tác dụng lên tủ lớn bao nhiêu?', en: 'While the bookcase stays still, how big is the friction from the floor on it?' },
        options: [
          { text: { vi: 'Bằng 0, vì tủ có chuyển động đâu mà có ma sát.', en: 'Zero, because nothing is moving so there is no friction.' } },
          { text: { vi: 'Đúng bằng lực con đẩy. Con đẩy mạnh hơn thì nó cũng lớn hơn.', en: 'Exactly equal to your push. Push harder and it gets bigger too.' } },
          { text: { vi: 'Đúng bằng trọng lượng của tủ, dù con đẩy nhẹ hay đẩy mạnh.', en: 'Exactly equal to the weight of the bookcase, however gently or hard you push.' } }
        ],
        answer: 1,
        reveal: { vi: 'Khi tủ đứng yên, lực ma sát nghỉ đúng bằng lực con đẩy và ngược hướng với nó. Con đẩy 20 N thì sàn "đẩy lại" 20 N, con đẩy 50 N thì sàn đẩy lại 50 N. Chỉ khi lực đẩy vượt mức lớn nhất mà ma sát nghỉ đạt được, tủ mới bắt đầu trượt.', en: 'While the bookcase is still, static friction is exactly equal to your push and points the opposite way. Push with 20 N and the floor pushes back with 20 N; push with 50 N and it pushes back with 50 N. Only when your push beats the largest static friction does the bookcase start to slide.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Đây là phòng thí nghiệm của con, có một khối hộp, một lực kế lò xo và bốn loại mặt sàn. Mũi tên **xanh** là lực con kéo, mũi tên **đỏ** là lực ma sát. Con hãy kéo thật chậm và xem mũi tên đỏ thay đổi thế nào. Lưu ý, các con số lực ở đây chỉ để minh hoạ, mặt sàn thật có thể cho số khác.', en: 'This is your lab: a block, a spring scale and four kinds of floor. The **blue** arrow is your pull and the **red** arrow is friction. Pull slowly and watch what the red arrow does. Note: the forces in this lab are illustrative numbers; real floors can give different values.' },
        widget: 'p7-friction/pull-lab',
        tasks: [
          { id: 'hold', auto: true, text: { vi: 'Con kéo nhẹ (khoảng 2 N) và giữ nguyên. Khối chưa đi, vậy mũi tên đỏ có dài bằng mũi tên xanh không?', en: 'Pull gently (about 2 N) and hold. The block stays: is the red arrow as long as the blue one?' } },
          { id: 'slip', auto: true, text: { vi: 'Tăng lực kéo từ từ cho đến khi khối bắt đầu trượt. Ngay lúc đó, mũi tên đỏ thay đổi thế nào?', en: 'Slowly increase the pull until the block starts sliding. What happens to the red arrow at that moment?' } },
          { id: 'compare', auto: true, text: { vi: 'Đổi mặt sàn hoặc khối lượng rồi tìm lại lực làm khối bắt đầu trượt. Rồi so sánh các số trong sổ ghi.', en: 'Change the floor or the mass and find the pull that starts the slide again. Compare in the notebook.' } },
          { id: 'area', auto: true, text: { vi: 'Giữ nguyên mặt sàn và khối lượng, thử cả hai cách đặt: nằm và dựng. Lực cần để trượt có khác nhau không?', en: 'Keep the floor and mass the same and try both placements: flat and upright. Does the pull needed to slide change?' } },
          { id: 'wheels', auto: true, text: { vi: 'Lắp bánh xe rồi kéo. Cần bao nhiêu niutơn thì khối chạy?', en: 'Put it on wheels and pull. How many newtons does it take to get going?' } }
        ],
        phet: {
          sim: 'forces-and-motion-basics', locale: 'vi',
          title: { vi: 'Lực và chuyển động: Phần cơ bản', en: 'Forces and Motion: Basics' },
          task: { vi: 'Chọn màn **Ma sát** (Friction). Đẩy thùng gỗ, rồi kéo thanh "Ma sát" về gần mức "Không có". Khi thùng đang chạy mà con ngừng đẩy, thùng còn đi được bao xa?', en: 'Open the **Friction** screen. Push the crate, then slide the "Friction" control down towards "None". Once it is moving and you stop pushing, how far does the crate keep going?' }
        }
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Nhắc lại: **lực** là đẩy hoặc kéo, đo bằng niutơn (N). Mũi tên chỉ hướng; mũi tên càng dài, lực càng mạnh. Thí nghiệm cho thấy một lực không ai tạo ra: lực ma sát. Nó từ đâu ra?', en: 'Recall: a **force** is a push or a pull, measured in newtons (N). The arrow shows its direction; a longer arrow means a stronger force. The lab showed a force nobody made by hand: friction. Where does it come from?' } },
          { type: 'chain', title: { vi: 'Vì sao có lực ma sát?', en: 'Why does friction exist?' }, items: [
            { svg: picLook,
              alt: { vi: 'Bên trái: hộp trên bàn trông phẳng. Bên phải: phóng to chỗ tiếp xúc, hai mặt lởm chởm như răng cưa.', en: 'Left: a box on a table looks flat. Right: the contact magnified, two jagged surfaces like saw teeth.' },
              text: { vi: 'Nhìn bằng mắt, mặt bàn phẳng lì. Phóng to rất nhiều lần thì mặt nào cũng lồi lõm như dãy núi tí hon.', en: 'To the eye a table top is flat. Magnified many times, every surface is bumpy, like a tiny mountain range.' } },
            { svg: picLock,
              alt: { vi: 'Phóng to: răng của đáy hộp cài vào răng của mặt bàn. Chấm xanh là những chỗ hai mặt bám dính.', en: 'Magnified: the teeth of the box bottom fit into the teeth of the table. Green dots are spots where the surfaces stick.' },
              text: { vi: 'Chỗ lồi mặt này cài vào chỗ lõm mặt kia. Ở điểm chạm thật, hai mặt còn dính nhau một chút.', en: 'The bumps of one surface fit into the dips of the other. Where they really touch, they also stick together a little.' } },
            { svg: picResist,
              alt: { vi: 'Hộp trên sàn. Mũi tên xanh: lực kéo sang phải. Mũi tên đỏ ở mặt tiếp xúc: lực ma sát sang trái.', en: 'A box on the floor. Blue arrow: the pull to the right. Red arrow at the contact surface: friction to the left.' },
              text: { vi: 'Muốn trượt, con phải làm các chỗ cài và chỗ dính bật ra. Hai mặt chống lại: đó là **lực ma sát**.', en: 'To slide, you must pull those interlocked, sticky spots apart. The surfaces resist: that is **friction**.' } },
            { svg: picMore,
              alt: { vi: 'Bên trái: một hộp, rồi hai hộp chồng nhau; mũi tên ma sát của hai hộp dài gấp đôi. Bên phải: mặt nhẵn và mặt nhám; trên mặt nhám mũi tên ma sát dài hơn.', en: 'Left: one box, then two stacked boxes; the friction arrow for two boxes is twice as long. Right: a smooth and a rough floor; on the rough one the friction arrow is longer.' },
              text: { vi: 'Ép mạnh hơn (vật nặng hơn) hoặc mặt nhám hơn thì cài sâu hơn: ma sát lớn hơn. Đúng như sổ ghi!', en: 'Press harder (a heavier object) or use a rougher surface and they interlock more deeply: more friction. Just like your notebook!' } }
          ] },
          { type: 'callout', kind: 'model', text: { vi: 'Hình "núi cài vào nhau" là mô hình đơn giản hoá. Thật ra ma sát chủ yếu do lực hút giữa nguyên tử ở điểm chạm, nên hai tấm kim loại rất nhẵn, sạch vẫn ma sát rất lớn. Ở bài này, thế là đủ.', en: 'The "interlocking mountains" picture is a simplified model. Most friction really comes from attraction between atoms at the contact points, so two very smooth, clean metal plates can still have very high friction. For this lesson the model is good enough.' } },
          { type: 'chain', title: { vi: 'Ba kiểu ma sát con vừa gặp', en: 'The three kinds of friction you just met' }, items: [
            { svg: picStatic,
              alt: { vi: 'Kéo 20 N: ma sát nghỉ 20 N ngược lại. Kéo 50 N: ma sát nghỉ 50 N. Hộp vẫn đứng yên, hai mũi tên luôn dài bằng nhau.', en: 'Pull 20 N: static friction 20 N the other way. Pull 50 N: static friction 50 N. The box stays still; the two arrows are always equal.' },
              text: { vi: '**Ma sát nghỉ**: con kéo mà vật chưa trượt. Kéo bao nhiêu, nó chống lại đúng bấy nhiêu, nên vật đứng yên.', en: '**Static friction**: you pull but the object has not slid yet. It resists exactly as hard as you pull, so the object stays still.' } },
            { svg: picGraph,
              alt: { vi: 'Đồ thị ma sát theo lực kéo. Đoạn nghỉ đi lên cùng lực kéo tới mức lớn nhất, rồi tụt xuống một chút thành đoạn trượt nằm ngang. Vì thế làm tủ bắt đầu đi thì khó, giữ cho nó đi tiếp lại dễ hơn.', en: 'Graph of friction against pull. The static part rises with the pull up to its largest value, then drops a little to a flat sliding part. That is why getting a cupboard moving is hard but keeping it moving is easier.' },
              text: { vi: 'Ma sát nghỉ có **mức lớn nhất**. Kéo vượt mức ấy, vật trượt. **Ma sát trượt** gần như không đổi, nhỏ hơn một chút.', en: 'Static friction has a **largest value**. Pull harder than that and the object slides. **Sliding friction** stays about the same, a little smaller.' } },
            { svg: picRoll,
              alt: { vi: 'Cùng một hộp. Trượt trên sàn: mũi tên ma sát dài. Lăn trên bánh xe: mũi tên ma sát rất ngắn. Nói đơn giản, lực cản khi lăn chủ yếu do bánh xe và mặt đường hơi lún ở chỗ tiếp xúc. Vì thế con người phát minh ra bánh xe.', en: 'The same box. Sliding on the floor: a long friction arrow. Rolling on wheels: a very short one. Put simply, rolling resistance comes mainly from the wheel and road squashing slightly where they touch. That is why people invented the wheel.' },
              text: { vi: '**Ma sát lăn**: vật lăn trên bánh xe, hai mặt không bị kéo trượt. Lực cản nhỏ hơn ma sát trượt rất nhiều.', en: '**Rolling friction**: the object rolls on wheels, so the surfaces are not dragged across each other. It is far smaller than sliding friction.' } }
          ] },
          { type: 'check', question: { id: 'c-static', type: 'mcq',
            prompt: { vi: 'Con đẩy ngang thùng hàng với lực 50 N, thùng không nhúc nhích. Ma sát nghỉ của sàn lên thùng lúc này bằng bao nhiêu?', en: 'You push a crate sideways with 50 N and it does not budge. How big is the static friction from the floor on it right now?' },
            options: [
              { text: { vi: '0 N', en: '0 N' }, feedback: { vi: 'Nếu ma sát bằng 0 thì chỉ còn mỗi lực đẩy 50 N của con, và thùng đã phải chuyển động rồi. Thùng đứng yên, tức là có một lực khác cân bằng với lực đẩy.', en: 'If friction were zero, your 50 N push would be the only sideways force and the crate would already be moving. Staying still means another force balances your push.' } },
              { text: { vi: '50 N', en: '50 N' }, correct: true, feedback: { vi: 'Thùng đứng yên nên hai lực ngang phải cân bằng. Ma sát nghỉ là 50 N, ngược hướng với lực đẩy.', en: 'The crate is at rest, so the sideways forces balance: 50 N of static friction, opposite to your push.' } },
              { text: { vi: 'Lớn hơn 50 N', en: 'More than 50 N' }, feedback: { vi: 'Nếu ma sát lớn hơn lực đẩy thì thùng sẽ bị đẩy ngược về phía con! Ma sát nghỉ không bao giờ "thắng" lực kéo, nó chỉ hoà.', en: 'If friction were larger than your push, the crate would move back towards you! Static friction never "wins" against the pull; it only ties.' } }
            ],
            explain: { vi: 'Vật đứng yên thì các lực tác dụng lên nó cân bằng nhau. Ma sát nghỉ tự điều chỉnh để bằng đúng lực kéo, cho tới mức lớn nhất của nó.', en: 'An object at rest has balanced forces. Static friction adjusts itself to equal the pull, up to its largest value.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Ma sát luôn cản trở chuyển động."** Chưa đúng. Ma sát chống lại sự *trượt giữa hai mặt*. Bước đi, chân con đạp đất về phía sau; đất không cho đế giày trượt, nên ma sát nghỉ đẩy chân về phía **trước**.', en: '**"Friction always opposes motion."** Not quite. Friction opposes *sliding between two surfaces*. When you walk, your foot pushes the ground backward; the ground will not let your sole slide, so static friction pushes your foot **forward**.' } },
          { type: 'figure', svg: figWalk,
            alt: { vi: 'Một chiếc giày đang đạp trên mặt đất. Mũi tên xanh dương: chân đạp đất về phía sau. Mũi tên đỏ: ma sát nghỉ của mặt đất đẩy chân về phía trước, cùng hướng con đi. Mũi tên xanh lá: hướng con đi.', en: 'A shoe pushing off the ground. Blue arrow: the foot pushes the ground backward. Red arrow: static friction from the ground pushes the foot forward, the way you walk. Green arrow: the way you walk.' },
            caption: { vi: 'Trên băng trơn, ma sát quá nhỏ: chân trượt ra sau, người không tiến lên được.', en: 'On slippery ice friction is too small: the foot slides back and you go nowhere.' } },
          { type: 'check', question: { id: 'c-truck', type: 'mcq',
            figure: { svg: picTruck, alt: { vi: 'Xe tải tăng tốc sang phải. Một thùng hàng nằm trên sàn xe, dấu hỏi ở chỗ thùng chạm sàn.', en: 'A truck speeding up to the right. A crate on its floor, with a question mark where the crate touches the floor.' } },
            prompt: { vi: 'Thùng hàng nằm trên sàn xe tải. Xe tăng tốc về phía trước, thùng đi cùng xe, không trượt. Ma sát của sàn xe lên thùng hướng về đâu?', en: 'A crate sits on a truck floor. The truck speeds up forward and the crate goes along without sliding. Which way does friction from the floor act on the crate?' },
            options: [
              { text: { vi: 'Về phía trước, cùng hướng xe chạy', en: 'Forward, the way the truck moves' }, correct: true, feedback: { vi: 'Nếu không có ma sát, sàn xe sẽ chạy đi còn thùng ở lại và trượt về phía đuôi xe. Ma sát chống lại sự trượt đó nên nó kéo thùng về phía trước.', en: 'Without friction the floor would drive away and leave the crate sliding towards the back. Friction opposes that sliding, so it pulls the crate forward.' } },
              { text: { vi: 'Về phía sau, ngược hướng xe chạy', en: 'Backward, against the motion' }, feedback: { vi: 'Đây là suy nghĩ "ma sát luôn ngược hướng chuyển động". Nhưng nếu lực duy nhất theo phương ngang hướng về phía sau thì thùng không thể tăng tốc về phía trước cùng xe được.', en: 'This is the "friction always points against motion" idea. But if the only sideways force pointed backward, the crate could not speed up forward with the truck.' } },
              { text: { vi: 'Không có ma sát vì thùng không trượt', en: 'There is no friction because the crate is not sliding' }, feedback: { vi: 'Không trượt chính là nhờ có ma sát nghỉ. Thùng đang tăng tốc nên phải có lực đẩy nó, và lực đó là ma sát nghỉ.', en: 'Not sliding is exactly what static friction achieves. The crate is speeding up, so something must push it: static friction.' } }
            ],
            explain: { vi: 'Muốn biết hướng của ma sát, hãy hỏi: "Nếu trơn tuột thì bề mặt này sẽ trượt về phía nào?" Ma sát hướng ngược lại với phía đó.', en: 'To find the direction of friction, ask: "If it were perfectly slippery, which way would this surface slide?" Friction points the opposite way.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Diện tích tiếp xúc càng lớn thì ma sát càng lớn."** Vật rắn, khô: gần như không. Đặt nằm: rộng nhưng lực ép dàn mỏng. Dựng đứng: hẹp nhưng mỗi chỗ ép mạnh hơn. Hai điều bù nhau. (Lốp cao su phức tạp hơn.)', en: '**"A bigger contact area means more friction."** For dry, solid objects: almost not. Lying flat: a wide area, but the pressing force is spread thin. Standing up: narrow, but each spot is pressed harder. The two cancel. (Tyre rubber is more complicated.)' } },
          { type: 'figure', svg: picArea,
            alt: { vi: 'Cùng một khối hộp, đặt nằm và dựng đứng. Lực kéo cần để nó bắt đầu trượt gần như bằng nhau.', en: 'The same block lying flat and standing upright. The pull needed to start it sliding is about the same.' } },
          { type: 'figure', svg: picHelpHarm,
            alt: { vi: 'Hai ô. Có lợi: đế giày bám đất; muốn tăng thì làm nhám, ép mạnh. Có hại: trục bánh xe mòn, nóng, quay tốn sức; muốn giảm thì tra dầu, dùng ổ bi.', en: 'Two boxes. Helpful: a sole gripping the ground; to increase it, roughen or press harder. Harmful: a worn, hot axle that wastes effort; to reduce it, oil it or use ball bearings.' } },
          { type: 'text', text: { vi: 'Ma sát là bạn hay thù? Cả hai. **Có lợi** khi cần bám: đi bộ, cầm bút, phanh xe, giữ đinh trong tường. **Có hại** khi làm mòn, nóng máy. Muốn giảm: làm nhẵn, bôi trơn, đổi trượt thành lăn.', en: 'Is friction a friend or an enemy? Both. It **helps** when we need grip: walking, holding a pen, braking, a nail staying in a wall. It **harms** when it wears parts and heats machines. To reduce it: smooth, lubricate, roll instead of slide.' } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap2,
          alt: { vi: 'Sơ đồ: LỰC MA SÁT ở giữa, chống trượt. Năm nhánh: ma sát nghỉ bằng lực kéo tới mức lớn nhất; cột so sánh: nghỉ lớn nhất cao nhất, trượt thấp hơn một chút, lăn rất thấp; mặt nhám hơn, ép mạnh hơn thì ma sát lớn hơn; diện tích tiếp xúc gần như không ảnh hưởng; ma sát vừa có lợi vừa có hại.', en: 'Diagram: FRICTION in the middle, resisting sliding. Five branches: static friction equals the pull up to a largest value; bars: the static maximum is tallest, sliding a little lower, rolling very low; rougher surfaces and harder pressing give more friction; contact area hardly matters; friction is both helpful and harmful.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picResist, alt: { vi: 'Lực kéo sang phải, ma sát ở mặt tiếp xúc sang trái.', en: 'Pull to the right, friction at the contact surface to the left.' },
            text: { vi: 'Ma sát ở chỗ hai mặt tiếp xúc, chống lại sự trượt.', en: 'Friction acts where two surfaces touch and resists sliding.' } },
          { svg: picStatic, alt: { vi: 'Kéo 20 N, ma sát 20 N; kéo 50 N, ma sát 50 N.', en: 'Pull 20 N, friction 20 N; pull 50 N, friction 50 N.' },
            text: { vi: 'Ma sát nghỉ bằng đúng lực kéo, tới một mức lớn nhất.', en: 'Static friction equals the pull, up to a largest value.' } },
          { svg: picKinds, alt: { vi: 'Ba cột: nghỉ lớn nhất cao nhất, trượt thấp hơn một chút, lăn rất thấp.', en: 'Three bars: static maximum tallest, sliding a little lower, rolling very low.' },
            text: { vi: 'Trượt nhỏ hơn mức nghỉ lớn nhất; lăn nhỏ hơn rất nhiều.', en: 'Sliding is below the static limit; rolling is far smaller.' } },
          { svg: picMore, alt: { vi: 'Hai hộp chồng nhau và mặt nhám cho mũi tên ma sát dài hơn.', en: 'Two stacked boxes and a rough floor give longer friction arrows.' },
            text: { vi: 'Mặt nhám, ép mạnh: ma sát lớn. Diện tích gần như không ảnh hưởng.', en: 'Rougher, pressed harder: more friction. Contact area hardly matters.' } },
          { svg: picWalkSmall, alt: { vi: 'Chân bước đi, ma sát của mặt đất đẩy chân về phía trước.', en: 'A foot walking; friction from the ground pushes it forward.' },
            text: { vi: 'Ma sát không luôn cản: nhờ nó ta bước đi, xe phanh được.', en: 'It does not always oppose motion: it lets us walk and lets vehicles brake.' } }
        ],
        links: [
          { lesson: 'p7-braking', note: { vi: 'Quãng đường phanh dài hay ngắn là do ma sát giữa lốp và mặt đường.', en: 'Braking distance is set by the friction between tyres and road.' } }
        ]
      },
      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-slope', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Quyển sách nằm yên trên mặt bàn hơi nghiêng mà không tuột xuống. Lực nào giữ nó lại, và lực đó hướng về đâu?', en: 'A book rests on a slightly tilted desk without sliding down. Which force holds it, and which way does that force point?' },
            options: [
              { text: { vi: 'Ma sát nghỉ, hướng dọc mặt bàn lên phía trên dốc', en: 'Static friction, pointing up the slope along the desk' }, correct: true, feedback: { vi: 'Nếu trơn tuột, sách sẽ trượt xuống dốc. Ma sát chống lại sự trượt đó nên hướng lên dốc.', en: 'If it were slippery the book would slide down the slope. Friction resists that slide, so it points up the slope.' } },
              { text: { vi: 'Ma sát trượt, hướng xuống dưới dốc', en: 'Sliding friction, pointing down the slope' }, feedback: { vi: 'Sách chưa trượt nên chưa có ma sát trượt. Và một lực hướng xuống dốc sẽ kéo sách tuột nhanh hơn chứ không giữ nó lại.', en: 'The book is not sliding, so there is no sliding friction. And a force pointing down the slope would pull the book down faster, not hold it.' } },
              { text: { vi: 'Không cần lực nào, vật đứng yên thì không có lực', en: 'No force is needed; things at rest have no forces on them' }, feedback: { vi: 'Trọng lực vẫn đang kéo sách xuống dốc. Sách đứng yên vì có lực khác cân bằng lại, chứ không phải vì không có lực.', en: 'Gravity is still pulling the book down the slope. It stays because another force balances that pull, not because there are no forces.' } }
            ],
            explain: { vi: 'Đứng yên không có nghĩa là không có lực, mà là các lực cân bằng nhau. Ở đây ma sát nghỉ cân bằng với phần trọng lực kéo sách xuống dốc.', en: 'At rest does not mean no forces; it means balanced forces. Here static friction balances the part of gravity pulling the book down the slope.' } },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Nam đẩy thùng hàng mà thùng không đi. Nam nói: "Thùng không nhúc nhích vì lực ma sát **lớn hơn** lực đẩy của tớ." Câu nói sai ở đâu?', en: 'Nam pushes a crate and it does not move. He says: "It won\'t budge because friction is **bigger than** my push." What is wrong with that?' },
            options: [
              { text: { vi: 'Thùng đứng yên thì ma sát nghỉ đúng bằng lực đẩy, không lớn hơn', en: 'A still crate means static friction equals the push, not exceeds it' }, correct: true, feedback: { vi: 'Nếu ma sát lớn hơn lực đẩy thì tổng lực sẽ hướng về phía Nam và thùng phải chạy ngược lại, điều chưa ai thấy bao giờ.', en: 'If friction were bigger than the push, the net force would point back at Nam and the crate would move towards him, which nobody has ever seen.' } },
              { text: { vi: 'Không sai: ma sát phải lớn hơn lực đẩy thì thùng mới đứng yên được', en: 'Nothing wrong: friction must be bigger than the push for the crate to stay still' }, feedback: { vi: 'Nghe thì hợp lí, nhưng hãy thử nghĩ: nếu một lực lớn hơn lực kia thì vật có đứng yên được không?', en: 'It sounds reasonable, but think: if one force were bigger than the other, could the object stay at rest?' } },
              { text: { vi: 'Vật đứng yên thì không có ma sát, vì ma sát chỉ xuất hiện khi vật đang trượt', en: 'An object at rest has no friction, because friction only appears while sliding' }, feedback: { vi: 'Nếu không có ma sát thì lực đẩy của Nam đã làm thùng chuyển động rồi. Vậy ma sát nghỉ đang làm gì để thùng đứng yên?', en: 'With no friction, Nam\'s push would already have moved the crate. So what is static friction doing to keep it still?' } },
              { text: { vi: 'Thùng không đi là vì trọng lực chứ không liên quan đến ma sát', en: 'The crate stays because of gravity, nothing to do with friction' }, feedback: { vi: 'Trọng lực hướng thẳng xuống, không thể cân bằng với một lực đẩy theo phương ngang. Vậy lực ngang nào cân bằng với lực đẩy, và nó lớn cỡ nào?', en: 'Gravity points straight down and cannot balance a sideways push. Which sideways force balances the push, and how big is it?' } }
            ],
            explain: { vi: 'Thùng không đi vì lực đẩy **chưa vượt qua mức lớn nhất** của ma sát nghỉ. Còn tại lúc đó, hai lực bằng nhau.', en: 'The crate stays because the push **has not beaten the largest value** static friction can reach. At that moment the two forces are equal.' } },

          { id: 'p-double', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Cần kéo 6 N thì một thùng bắt đầu trượt trên sàn gỗ. Nếu chồng thêm một thùng y hệt lên trên (lực ép gấp đôi), cần kéo khoảng bao nhiêu để cả chồng bắt đầu trượt?', en: 'It takes a 6 N pull to start one box sliding on a wooden floor. If you stack an identical box on top (double the pressing force), about how much pull starts the stack sliding?' },
            options: [
              { text: { vi: 'Khoảng 12 N', en: 'About 12 N' }, correct: true, feedback: { vi: 'Lực ép gấp đôi thì hai mặt cài vào nhau nhiều gấp đôi, ma sát nghỉ lớn nhất cũng khoảng gấp đôi.', en: 'Double the pressing force and the surfaces grip about twice as much, so the largest static friction roughly doubles.' } },
              { text: { vi: 'Vẫn 6 N, vì mặt sàn và đáy thùng không đổi', en: 'Still 6 N, because the floor and the box bottom are unchanged' }, feedback: { vi: 'Hai mặt vẫn thế, nhưng chúng bị ép vào nhau mạnh hơn. Trong thí nghiệm, khối 2 kg cần lực kéo lớn hơn khối 1 kg trên cùng mặt sàn.', en: 'The surfaces are the same, but they are pressed together harder. In the lab the 2 kg block needed a bigger pull than the 1 kg block on the same floor.' } },
              { text: { vi: 'Khoảng 3 N, vì thùng nặng hơn thì dễ trượt hơn', en: 'About 3 N, because heavier things slide more easily' }, feedback: { vi: 'Ngược lại: nặng hơn thì ép mạnh hơn, khó trượt hơn. Kéo một chiếc ghế trống dễ hơn nhiều so với khi có người ngồi trên.', en: 'The opposite: heavier means pressed harder and harder to slide. An empty chair is far easier to drag than one with someone sitting on it.' } }
            ],
            explain: { vi: 'Với cùng hai bề mặt, lực ma sát tăng theo lực ép: ép mạnh gấp đôi thì ma sát cũng khoảng gấp đôi.', en: 'For the same pair of surfaces friction grows with the pressing force: twice the pressing, about twice the friction.' } },

          { id: 'p-area', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Một viên gạch đang nằm (mặt rộng tiếp xúc với sàn). Con dựng nó đứng lên mặt hẹp nhất rồi kéo. So với lúc nằm, lực cần để viên gạch bắt đầu trượt sẽ thế nào?', en: 'A brick lies flat (its widest face on the floor). You stand it on its narrowest face and pull. Compared with lying flat, the pull needed to start it sliding is...' },
            options: [
              { text: { vi: 'Gần như không đổi', en: 'About the same' }, correct: true, feedback: { vi: 'Viên gạch vẫn nặng như cũ. Diện tích nhỏ đi nhưng mỗi chỗ tiếp xúc bị ép mạnh hơn, hai điều bù nhau.', en: 'The brick weighs the same. The area is smaller but each contact spot is pressed harder, and the two effects cancel.' } },
              { text: { vi: 'Nhỏ hơn nhiều, vì diện tích tiếp xúc nhỏ hơn', en: 'Much smaller, because the contact area is smaller' }, feedback: { vi: 'Đây là ngộ nhận phổ biến nhất về ma sát. Hãy xem lại sổ ghi: cùng sàn, cùng khối lượng, đổi cách đặt thì lực kéo lúc trượt được ghi thế nào?', en: 'This is the most common misconception about friction. Check your notebook: same floor, same mass — what pull was logged for each placement?' } },
              { text: { vi: 'Lớn hơn nhiều, vì viên gạch cao hơn', en: 'Much larger, because the brick is taller' }, feedback: { vi: 'Chiều cao làm viên gạch dễ đổ hơn, nhưng không làm hai bề mặt bám nhau hơn. Lực ép lên sàn vẫn bằng trọng lượng viên gạch.', en: 'Height makes the brick easier to tip over, but it does not make the surfaces grip more. The pressing force is still the brick\'s weight.' } }
            ],
            explain: { vi: 'Với vật rắn khô, ma sát phụ thuộc vào loại bề mặt và lực ép, gần như không phụ thuộc diện tích tiếp xúc.', en: 'For dry solid objects friction depends on the kind of surfaces and the pressing force, and hardly at all on contact area.' } },

          { id: 'p-number', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một hộp nằm trên sàn. Khi kéo 3 N, hộp đứng yên. Khi kéo 5 N, hộp vẫn đứng yên. Khi kéo 6,5 N, hộp bắt đầu trượt. Khi con đang kéo 5 N, lực ma sát tác dụng lên hộp là bao nhiêu niutơn?', en: 'A box sits on the floor. Pull with 3 N: it stays. Pull with 5 N: it still stays. Pull with 6.5 N: it starts sliding. While you pull with 5 N, how many newtons of friction act on the box?' },
            answer: 5, tolerance: 0, unit: { vi: 'N', en: 'N' },
            commonErrors: [
              { value: 6.5, feedback: { vi: '6,5 N là mức lớn nhất mà ma sát nghỉ đạt được. Khi con mới kéo 5 N, nó chưa cần lớn tới mức đó.', en: '6.5 N is the largest value static friction can reach. While you pull with only 5 N it does not need to be that big.' } },
              { value: 0, feedback: { vi: 'Nếu ma sát bằng 0 thì lực kéo 5 N đã làm hộp chuyển động rồi.', en: 'If friction were zero, the 5 N pull would already have moved the box.' } },
              { value: 3, feedback: { vi: '3 N là ma sát lúc con kéo 3 N. Giờ con kéo 5 N, ma sát nghỉ đã tự lớn lên theo.', en: '3 N was the friction when you pulled with 3 N. Now you pull with 5 N and static friction has grown to match.' } }
            ],
            wrongFeedback: { vi: 'Hộp đang đứng yên. Vậy lực ma sát phải thế nào so với lực kéo 5 N?', en: 'The box is at rest. So how must friction compare with the 5 N pull?' },
            explain: { vi: 'Hộp đứng yên nên ma sát nghỉ đúng bằng lực kéo: 5 N. Không cần công thức, chỉ cần lí lẽ "đứng yên thì lực cân bằng".', en: 'The box is at rest, so static friction equals the pull: 5 N. No formula needed, only the reasoning "at rest means balanced forces".' } },

          { id: 'p-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Con hãy sắp xếp theo lực kéo cần dùng, từ **nhỏ nhất** đến **lớn nhất** (các thùng giống hệt nhau).', en: 'Put these in order of the pull needed, from SMALLEST to LARGEST (all boxes are identical):' },
            items: [
              { text: { vi: 'Một thùng đặt trên xe đẩy có bánh, trên sàn gạch', en: 'One box on a wheeled trolley, on a tiled floor' } },
              { text: { vi: 'Một thùng trượt trên sàn gạch nhẵn', en: 'One box sliding on a smooth tiled floor' } },
              { text: { vi: 'Một thùng trượt trên thảm nhám', en: 'One box sliding on a rough carpet' } },
              { text: { vi: 'Hai thùng chồng lên nhau, trượt trên thảm nhám', en: 'Two stacked boxes sliding on a rough carpet' } }
            ],
            wrongFeedback: { vi: 'Hãy so từng cặp: lăn hay trượt? Mặt nào nhám hơn? Trường hợp nào ép lên sàn mạnh hơn?', en: 'Compare in pairs: rolling or sliding? Which surface is rougher? Which case presses harder on the floor?' },
            explain: { vi: 'Lăn nhỏ hơn trượt rất nhiều; cùng là trượt thì mặt nhám hơn cho ma sát lớn hơn; cùng mặt thì ép mạnh hơn cho ma sát lớn hơn.', en: 'Rolling is far below sliding; when sliding, a rougher surface gives more friction; on the same surface, pressing harder gives more friction.' } },

          { id: 'p-sort', type: 'classify', kind: 'real-world',
            prompt: { vi: 'Ở mỗi chỗ sau, ma sát là có lợi (người ta muốn nó lớn) hay có hại (người ta tìm cách giảm)?', en: 'In each place, is friction helpful (people want more of it) or harmful (people try to reduce it)?' },
            buckets: [ { id: 'good', label: { vi: 'Có lợi (muốn lớn)', en: 'Helpful: want more' } }, { id: 'bad', label: { vi: 'Có hại (muốn giảm)', en: 'Harmful: want less' } } ],
            items: [
              { text: { vi: 'Đế giày và mặt đường', en: 'Shoe sole and road' }, bucket: 'good', feedback: { vi: 'Không có ma sát ở đây thì chân trượt ra sau và con không bước tới được.', en: 'Without friction here your foot slips backward and you cannot step forward.' } },
              { text: { vi: 'Má phanh và vành bánh xe', en: 'Brake pad and wheel rim' }, bucket: 'good', feedback: { vi: 'Phanh làm xe chậm lại nhờ ma sát. Phanh dính dầu là rất nguy hiểm.', en: 'Brakes slow the bike by friction. Oily brakes are very dangerous.' } },
              { text: { vi: 'Bàn tay và nắp chai cần vặn', en: 'Hand and a bottle cap you twist' }, bucket: 'good', feedback: { vi: 'Tay ướt và trơn thì vặn mãi không được, vì ta cần ma sát để nắm chặt.', en: 'With wet, slippery hands the cap will not turn: we need friction to grip.' } },
              { text: { vi: 'Trục bánh xe và ổ trục', en: 'Wheel axle and its bearing' }, bucket: 'bad', feedback: { vi: 'Ma sát ở trục làm bánh quay nặng và mòn trục, nên người ta dùng ổ bi và tra dầu mỡ.', en: 'Friction at the axle makes the wheel hard to turn and wears it out, so people use ball bearings and grease.' } },
              { text: { vi: 'Các mắt xích xe đạp', en: 'Links of a bicycle chain' }, bucket: 'bad', feedback: { vi: 'Xích khô thì kêu, mòn nhanh và đạp nặng. Tra dầu là để giảm ma sát ở đây.', en: 'A dry chain squeaks, wears quickly and makes pedalling hard. Oiling it reduces friction here.' } },
              { text: { vi: 'Đáy tủ và sàn khi cần dời tủ', en: 'Cupboard base and floor when moving it' }, bucket: 'bad', feedback: { vi: 'Lúc cần dời tủ, ma sát bắt ta tốn sức và làm xước sàn. Người ta lót vải hoặc lắp bánh xe.', en: 'When moving a cupboard friction wastes effort and scratches the floor. People put cloth or wheels underneath.' } }
            ],
            explain: { vi: 'Cùng một lực ma sát, ở chỗ cần bám thì nó là bạn, ở chỗ cần chuyển động trơn tru thì nó là thứ phải giảm.', en: 'The same friction is a friend where we need grip and something to reduce where we need smooth motion.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Ma sát quyết định chuyện an toàn trên đường. Xe chỉ dừng được nhờ ma sát giữa lốp và mặt đường. Từ lúc bóp phanh đến lúc dừng hẳn, xe còn đi thêm một đoạn gọi là **quãng đường phanh**. Ma sát càng nhỏ thì quãng đường này càng dài.', en: 'Friction decides how safe we are on the road. A vehicle can stop only because of friction between tyres and road. From braking until fully stopped it travels a further stretch called the **braking distance**: the smaller the friction, the longer this stretch.' },
        figure: { svg: figBrake,
          alt: { vi: 'Hai chiếc xe đạp cùng tốc độ bóp phanh: trên đường khô quãng đường phanh ngắn, trên đường ướt quãng đường phanh dài hơn nhiều.', en: 'Two bicycles braking from the same speed: a short braking distance on a dry road, a much longer one on a wet road.' },
          caption: { vi: 'Cùng tốc độ, cùng xe, chỉ khác mặt đường.', en: 'Same speed, same bike, only the road surface differs.' } },
        questions: [
          { id: 'a-rain', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 132\" role=\"img\" aria-label=\"Sơ đồ nối lực ma sát với khoảng cách phanh khi trời mưa\"><rect x=\"14\" y=\"18\" width=\"166\" height=\"96\" rx=\"10\" fill=\"#EFF6FF\" stroke=\"#2563EB\" stroke-width=\"1.8\"/><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"vi\">Đường ướt (Ma sát giảm)</text><text x=\"97\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#1D4ED8\" class=\"en\">Wet road (Less friction)</text><text x=\"97\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#1E3A8A\">F_ms nhỏ hơn</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"vi\">Bánh xe dễ trượt</text><text x=\"97\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\" class=\"en\">Tyres slip more easily</text><path d=\"M184 66 H212\" stroke=\"#64748B\" stroke-width=\"2\" fill=\"none\"/><polygon points=\"212,61 222,66 212,71\" fill=\"#64748B\"/><rect x=\"226\" y=\"18\" width=\"160\" height=\"96\" rx=\"10\" fill=\"#ECFDF5\" stroke=\"#059669\" stroke-width=\"1.8\"/><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"vi\">Bài sau: Phanh an toàn</text><text x=\"306\" y=\"40\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"#047857\" class=\"en\">Next: Safe braking</text><text x=\"306\" y=\"68\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"#065F46\">s_phanh tăng lên</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"vi\">Đi chậm, giữ khoảng cách</text><text x=\"306\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" class=\"en\">Slow down, keep space</text></svg>", alt: {"vi":"Nước mưa làm giảm ma sát lốp–đường nên quãng đường phanh dài hơn.","en":"Rain lowers tyre–road friction, so braking distance gets longer."} },
            prompt: { vi: 'Vì sao khi trời mưa, người lái xe phải đi chậm hơn và giữ khoảng cách với xe trước xa hơn?', en: 'Why must drivers go slower and keep a bigger gap to the vehicle ahead when it rains?' },
            options: [
              { text: { vi: 'Nước làm giảm ma sát giữa lốp và đường nên xe dừng xa hơn', en: 'Water lowers friction between tyre and road, so the vehicle stops further away' }, correct: true, feedback: { vi: 'Nước lấp vào các chỗ gồ ghề và ngăn bớt cao su chạm vào mặt đường, giống như một lớp bôi trơn.', en: 'Water fills the bumps and keeps some rubber from touching the road, acting like a lubricant.' } },
              { text: { vi: 'Mưa làm xe nặng hơn nhiều, nên xe cần quãng đường dài hơn để dừng lại', en: 'Rain makes the vehicle much heavier, so it needs a longer distance to stop' }, feedback: { vi: 'Vài giọt nước không làm xe nặng thêm bao nhiêu. Và nếu chỉ nặng hơn thì lực ép và ma sát cũng tăng theo.', en: 'A few drops barely add weight. And extra weight alone would also raise the pressing force and the friction.' } },
              { text: { vi: 'Mưa làm ma sát tăng lên nên xe dễ bị khựng lại đột ngột và lật nhào', en: 'Rain increases friction, so the vehicle jerks to a sudden stop and tips over' }, feedback: { vi: 'Ngược lại, đường ướt thì trơn hơn, tức là ma sát giảm. Con thử nhớ lúc bước trên nền nhà tắm ướt xem.', en: 'The opposite: a wet road is more slippery, meaning less friction. Remember walking on a wet bathroom floor.' } }
            ],
            explain: { vi: 'Nước đóng vai trò chất bôi trơn giữa lốp và đường. Ma sát nhỏ hơn thì cần quãng đường dài hơn mới dừng được, nên phải đi chậm và giữ khoảng cách xa.', en: 'Water acts as a lubricant between tyre and road. With less friction it takes a longer distance to stop, hence slower speeds and bigger gaps.' } },

          { id: 'a-tread', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Lốp xe có các rãnh (gai lốp). Khi nào lốp mòn nhẵn hết rãnh nguy hiểm nhất, và vì sao?', en: 'Tyres have grooves (tread). When is a tyre worn completely smooth most dangerous, and why?' },
            options: [
              { text: { vi: 'Đường ướt, xe chạy nhanh, vì hết rãnh thoát nước nên nước kẹt dưới lốp', en: 'Wet road, fast vehicle: no grooves to drain water, so it is trapped under the tyre' }, correct: true, feedback: { vi: 'Rãnh lốp là đường thoát nước. Mất rãnh thì lốp như lướt trên một màng nước và mất bám rất nhiều. Đó là hiện tượng trượt nước. Ở tốc độ thấp, lốp mòn trên đường ướt vẫn bám, chỉ kém đi.', en: 'The grooves are drains. Without them the tyre rides on a film of water and loses much of its grip (aquaplaning; at low speed a worn tyre on a wet road still grips, only worse).' } },
              { text: { vi: 'Khi đường khô, vì lốp nhẵn tiếp xúc với đường ít hơn lốp có rãnh nên dễ trơn', en: 'On dry roads: a smooth tyre touches less of the road than a grooved one, so it slips' }, feedback: { vi: 'Trên đường khô, lốp nhẵn vẫn chạm mặt đường rất nhiều; nó không tự nhiên trơn hẳn đi. Chỗ nguy hiểm thật sự là khi có nước.', en: 'On a dry road a smooth tyre still touches plenty of road; it does not suddenly become slippery. The real danger is when there is water.' } },
              { text: { vi: 'Lúc nào cũng như nhau, vì rãnh lốp chỉ để cho lốp trông đẹp và chạy êm', en: 'It never matters, because the grooves are only for looks and a quiet ride' }, feedback: { vi: 'Rãnh lốp có nhiệm vụ rõ ràng: dẫn nước ra khỏi chỗ lốp chạm đường. Luật giao thông ở nhiều nước còn quy định độ sâu rãnh tối thiểu.', en: 'The grooves have a clear job: carrying water out from under the tyre. Traffic law in many countries sets a minimum groove depth.' } }
            ],
            explain: { vi: 'Muốn có ma sát thì cao su phải chạm được vào mặt đường. Rãnh lốp giúp đẩy nước đi để việc đó xảy ra.', en: 'For friction the rubber has to reach the road. Tread grooves push the water away so that it can.' } },

          { id: 'a-lock', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Bóp phanh quá gấp có thể làm bánh xe bị khoá cứng và trượt lết trên đường. Trên đường nhựa, so với phanh vừa đủ để bánh vẫn lăn mà không trượt, điều gì xảy ra?', en: 'Braking too hard can lock the wheels so they skid along the road. On tarmac, compared with braking just enough that the wheels keep rolling without slipping, what happens?' },
            options: [
              { text: { vi: 'Xe dừng xa hơn và khó lái, vì ma sát trượt nhỏ hơn mức tối đa của ma sát nghỉ', en: 'The vehicle stops further and is hard to steer, because sliding friction is below the maximum static friction' }, correct: true, feedback: { vi: 'Bánh còn lăn thì chỗ lốp chạm đường không trượt, nên đường tạo ra ma sát nghỉ, và lực này có thể đạt mức lớn nhất. Bánh trượt lết thì chỉ còn ma sát trượt, nhỏ hơn.', en: 'While the wheel rolls, the patch touching the road does not slide: the road supplies static friction, which can reach its largest value. A skidding wheel gets only sliding friction, which is smaller.' } },
              { text: { vi: 'Xe dừng nhanh hơn, vì bánh đã ngừng quay nên không còn gì kéo xe đi tiếp', en: 'It stops sooner, because the wheels have stopped turning so nothing pulls the vehicle on' }, feedback: { vi: 'Bánh ngừng quay không có nghĩa là xe ngừng đi. Thứ làm xe chậm lại là lực ma sát của mặt đường, và khi trượt lết lực này nhỏ đi.', en: 'Wheels that stop turning do not mean the vehicle stops moving. What slows it is friction from the road, and in a skid that force gets smaller.' } },
              { text: { vi: 'Không khác gì, vì cùng loại lốp và cùng mặt đường nên lực của đường lên xe vẫn như nhau', en: 'No difference, since the tyres and road are the same so the force of the road on the vehicle is the same' }, feedback: { vi: 'Cùng hai bề mặt nhưng hai loại ma sát khác nhau. Hãy nhớ lại thí nghiệm: lúc khối bắt đầu trượt, mũi tên đỏ thay đổi thế nào?', en: 'Same surfaces, but two different kinds of friction. Recall the lab: what did the red arrow do when the block began to slide?' } }
            ],
            explain: { vi: 'Đây là lí do xe hiện đại có hệ thống chống bó cứng phanh (ABS). Hệ thống này nhả rồi bóp phanh rất nhanh để bánh không bị trượt lết.', en: 'This is why modern vehicles have anti-lock brakes (ABS): they release and reapply the brake very quickly so the wheels never skid.' } },

          { id: 'a-increase', type: 'multi', kind: 'real-world',
            prompt: { vi: 'Những việc nào sau đây làm **tăng** ma sát?', en: 'Which of these are done to INCREASE friction?' },
            options: [
              { text: { vi: 'Rải cát lên đoạn đường đóng băng hoặc dính dầu', en: 'Spreading sand on an icy or oily stretch of road' }, correct: true, feedback: { vi: 'Cát tạo ra một bề mặt nhám để lốp và đế giày bám vào.', en: 'Sand makes a rough surface for tyres and soles to grip.' } },
              { text: { vi: 'Làm đế giày thể thao có nhiều rãnh và gai', en: 'Giving sports shoes grooved, studded soles' }, correct: true, feedback: { vi: 'Đế có gai bám mặt sân tốt hơn, giúp chạy và đổi hướng không bị trượt.', en: 'Studded soles grip the ground better so you can run and turn without slipping.' } },
              { text: { vi: 'Vận động viên xoa bột phấn vào tay trước khi lên xà', en: 'Gymnasts rubbing chalk on their hands before the bar' }, correct: true, feedback: { vi: 'Bột phấn hút mồ hôi, tay khô thì bám xà chắc hơn.', en: 'Chalk soaks up sweat, and dry hands grip the bar more firmly.' } },
              { text: { vi: 'Tra dầu vào bản lề cửa', en: 'Oiling a door hinge' }, feedback: { vi: 'Dầu là chất bôi trơn, làm giảm ma sát để cửa quay nhẹ và hết kêu.', en: 'Oil is a lubricant: it reduces friction so the door swings easily and stops squeaking.' } },
              { text: { vi: 'Lắp bánh xe dưới đáy vali', en: 'Fitting wheels under a suitcase' }, feedback: { vi: 'Bánh xe đổi ma sát trượt thành ma sát lăn, nhỏ hơn rất nhiều, tức là giảm ma sát.', en: 'Wheels swap sliding friction for rolling friction, which is far smaller, so this reduces friction.' } }
            ],
            explain: { vi: 'Muốn tăng ma sát thì làm nhám, làm khô, ép mạnh hơn. Muốn giảm thì làm nhẵn, bôi trơn, đổi trượt thành lăn.', en: 'More friction: rougher, drier, pressed harder. Less friction: smoother, lubricated, rolling instead of sliding.' } }
        ],
        mission: { vi: 'Con buộc một sợi dây thun vào quyển sách dày rồi kéo ngang trên mặt bàn. Lúc sách bắt đầu trượt, dây thun giãn dài bao nhiêu? Con thử lại hai lần nữa: (1) chồng thêm một quyển sách lên trên, (2) lót vài cây bút chì tròn bên dưới. Dây thun giãn càng dài thì lực kéo càng lớn.', en: 'Tie a rubber band to a thick book and pull it sideways across a table. How far does the band stretch when the book starts to slide? Try again with (1) a second book stacked on top; (2) a few round pencils underneath. A longer stretch means a bigger pull.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'what', front: { vi: 'Lực ma sát là gì? Nó xuất hiện ở đâu?', en: 'What is friction? Where does it appear?' },
            back: { vi: 'Là lực xuất hiện ở chỗ hai bề mặt tiếp xúc nhau, chống lại sự trượt giữa hai bề mặt đó.', en: 'A force that appears where two surfaces touch and resists sliding between them.' } },
          { id: 'static-size', front: { vi: 'Con đẩy tủ 30 N mà tủ đứng yên. Ma sát nghỉ là bao nhiêu? Vì sao?', en: 'You push a cupboard with 30 N and it stays still. How big is the static friction? Why?' },
            back: { vi: '30 N. Vật đứng yên thì các lực cân bằng; ma sát nghỉ tự điều chỉnh để bằng đúng lực đẩy.', en: '30 N. At rest the forces balance; static friction adjusts itself to equal the push.' } },
          { id: 'three-kinds', front: { vi: 'Con hãy xếp ba loại ma sát từ lớn đến nhỏ (cùng vật, cùng mặt sàn; với ma sát nghỉ thì lấy mức lớn nhất của nó).', en: 'Put the three kinds of friction in order from largest to smallest (same object, same floor; for static friction, use its largest value).' },
            back: { vi: 'Mức lớn nhất của ma sát nghỉ đứng đầu, rồi đến ma sát trượt (nhỏ hơn một chút), rồi đến ma sát lăn (nhỏ hơn rất nhiều).', en: 'The largest value static friction can reach is biggest, then sliding friction (a little smaller), then rolling friction (far smaller).' } },
          { id: 'depends', front: { vi: 'Lực ma sát lớn hay nhỏ phụ thuộc vào những gì?', en: 'What does the size of friction depend on?' },
            back: { vi: 'Phụ thuộc loại bề mặt (nhám hay nhẵn, khô hay ướt) và lực ép hai mặt vào nhau. Gần như không phụ thuộc diện tích tiếp xúc.', en: 'The kind of surfaces (rough or smooth, dry or wet) and how hard they are pressed together. Hardly at all on contact area.' } },
          { id: 'why', front: { vi: 'Vì sao có ma sát? Giải thích bằng hình ảnh phóng to.', en: 'Why does friction exist? Explain with the magnified picture.' },
            back: { vi: 'Phóng to lên, mặt nào cũng gồ ghề. Các chỗ lồi lõm cài vào nhau và bám dính ở điểm chạm, còn muốn trượt thì phải làm chúng bật ra. (Đây là mô hình đơn giản hoá.)', en: 'Magnified, every surface is bumpy. The bumps interlock and stick at the contact points; sliding means tearing them apart. (This is a simplified model.)' },
            figure: { svg: figZoom, alt: { vi: 'Hai bề mặt gồ ghề cài vào nhau khi phóng to.', en: 'Two bumpy surfaces interlocking when magnified.' } } },
          { id: 'direction', front: { vi: 'Câu "Ma sát luôn ngược hướng chuyển động của vật" đúng hay sai? Cho một ví dụ.', en: 'True or false: "Friction always points against an object\'s motion." Give an example.' },
            back: { vi: 'Sai. Ma sát chống lại việc trượt giữa hai mặt. Khi đi bộ, chân đạp đất ra sau và ma sát nghỉ đẩy chân về phía trước.', en: 'False. Friction resists sliding between surfaces. When walking, the foot pushes the ground back and static friction pushes the foot forward.' } },
          { id: 'change', front: { vi: 'Nêu hai cách tăng và hai cách giảm ma sát.', en: 'Give two ways to increase friction and two ways to reduce it.' },
            back: { vi: 'Tăng: làm mặt nhám hơn, ép mạnh hơn. Giảm: bôi trơn bằng dầu mỡ, đổi trượt thành lăn (bánh xe, ổ bi).', en: 'Increase: rougher surfaces, pressing harder. Reduce: lubricate with oil or grease, replace sliding by rolling (wheels, bearings).' } },
          { id: 'wet-road', front: { vi: 'Vì sao đường ướt thì phải đi chậm và giữ khoảng cách xa hơn?', en: 'Why go slower and keep a bigger gap on a wet road?' },
            back: { vi: 'Nước làm giảm ma sát giữa lốp và mặt đường, nên quãng đường phanh dài hơn.', en: 'Water lowers the friction between tyres and road, so the braking distance is longer.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
