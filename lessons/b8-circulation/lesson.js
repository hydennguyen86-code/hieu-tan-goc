/* [Opus] b8-circulation - Blood and the circulatory system (Science 8, Chapter VII The human body).
 * All words, questions and pictures are original (no textbook text or figures).
 * Drawing kit: KL.widgets['b8-circulation/red-cell-trip'].model.draw (same diagram as the widget).
 * Colour code in every figure: red = blood rich in O2, blue-violet = blood poor in O2 (real blood is always red).
 * Hearts are drawn FROM THE FRONT: the left of the picture is the person's RIGHT side.
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t;
  var M = KL.widgets['b8-circulation/red-cell-trip'].model, D = M.draw, C = D.C;
  var circuit = D.circuit, heartBig = D.heartBig, rbc = D.rbc, rbcSide = D.rbcSide, wbc = D.wbc, platelet = D.platelet, germ = D.germ, chev = D.chev;
  var RICH = C.RICH, POOR = C.POOR, MIX = C.MIX, INK = C.INK, MUTED = C.MUTED, HEART = C.HEART, HEART_EDGE = C.HEART_EDGE;
  var TEAL = '#0f766e', GREEN = '#15803d', ORANGE = '#c2410c', PURPLE = '#7c3aed';
  var arrow = KL.svg.arrow;

  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function box(x, y, w, h, stroke, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function line(x1, y1, x2, y2, color, w, extra) {
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + color + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" fill="none"' + (extra || '') + '/>';
  }
  function cross(x, y, s) { s = s || 9; return line(x - s, y - s, x + s, y + s, RICH, 4) + line(x - s, y + s, x + s, y - s, RICH, 4); }
  function tick(x, y) { return '<path d="M' + (x - 10) + ',' + y + ' L' + (x - 3) + ',' + (y + 8) + ' L' + (x + 11) + ',' + (y - 9) + '" stroke="' + GREEN + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  /* a small heart icon (classic shape) centred on (cx, cy), width about 100*s */
  function heartIcon(cx, cy, s) {
    s = s || 1;
    var p = function (x, y) { return (cx + x * s).toFixed(1) + ',' + (cy + y * s).toFixed(1); };
    return '<path class="heart-icon" d="M' + p(0, 40) + ' C' + p(-40, 10) + ' ' + p(-60, -20) + ' ' + p(-40, -40) + ' C' + p(-22, -58) + ' ' + p(-4, -48) + ' ' + p(0, -34) +
      ' C' + p(4, -48) + ' ' + p(22, -58) + ' ' + p(40, -40) + ' C' + p(60, -20) + ' ' + p(40, 10) + ' ' + p(0, 40) + ' Z" fill="' + HEART + '" stroke="' + HEART_EDGE + '" stroke-width="3"/>';
  }
  function runner(x, y, shirt) {   // a child running to the right; (x, y) = top of the head
    return '<circle cx="' + x + '" cy="' + (y + 13) + '" r="13" fill="#fcd9b6" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + x + ',' + (y + 27) + ' L' + (x - 6) + ',' + (y + 72) + '" stroke="' + (shirt || '#2563eb') + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M' + (x - 2) + ',' + (y + 40) + ' L' + (x + 22) + ',' + (y + 52) + ' M' + (x - 2) + ',' + (y + 40) + ' L' + (x - 24) + ',' + (y + 50) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<path d="M' + (x - 6) + ',' + (y + 72) + ' L' + (x + 16) + ',' + (y + 96) + ' L' + (x + 12) + ',' + (y + 120) + ' M' + (x - 6) + ',' + (y + 72) + ' L' + (x - 24) + ',' + (y + 100) + ' L' + (x - 42) + ',' + (y + 104) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
  }

  /* ---------------- hook: from the legs back to the heart, then where? ---------------- */
  var picHook = pic(
    runner(66, 40, '#16a34a') +
    arrow(96, 150, 146, 124, POOR, 5) + lab(92, 196, 'máu nghèo O₂', 'O₂-poor blood', POOR, 18) +
    heartIcon(196, 112, 0.85) +
    box(298, 16, 92, 46, '#cbd5e1') + box(298, 88, 92, 46, '#cbd5e1') + box(298, 160, 92, 46, '#cbd5e1') +
    lab(344, 38, 'não', 'brain', INK, 18) + lab(344, 110, 'phổi', 'lungs', INK, 18) + lab(344, 182, 'chân', 'legs', INK, 18) +
    line(240, 96, 292, 46, MUTED, 3, ' stroke-dasharray="6 5"') + line(246, 112, 292, 112, MUTED, 3, ' stroke-dasharray="6 5"') + line(240, 128, 292, 180, MUTED, 3, ' stroke-dasharray="6 5"') +
    T(262, 62, '?', '?', { size: 22, weight: 800, fill: PURPLE }) + T(268, 104, '?', '?', { size: 22, weight: 800, fill: PURPLE }) + T(262, 172, '?', '?', { size: 22, weight: 800, fill: PURPLE }), 222);

  /* ---------------- why: chain 1, the heart ---------------- */
  var picHeart = pic(heartBig({ colour: 'plain' }), 344);
  var picHalves = pic(heartBig({ colour: 'o2' }) +
    lab(124, 252, 'máu nghèo O₂', 'O₂-poor blood', POOR, 18) + lab(276, 252, 'máu giàu O₂', 'O₂-rich blood', RICH, 18) +
    arrow(200, 340, 200, 290, HEART_EDGE, 4) + lab(200, 360, 'vách ngăn', 'the septum (dividing wall)', HEART_EDGE, 18), 386);

  function valvePanel(cx, phase) {
    var s = '<rect x="' + (cx - 62) + '" y="30" width="82" height="54" rx="12" fill="#fff1f2" stroke="' + HEART_EDGE + '" stroke-width="3"/>' +   // atrium
      '<rect x="' + (cx - 62) + '" y="96" width="124" height="82" rx="14" fill="#fff1f2" stroke="' + HEART_EDGE + '" stroke-width="' + (phase === 'ventricle' ? 6 : 3) + '"/>' +   // ventricle
      '<rect x="' + (cx + 30) + '" y="20" width="26" height="78" fill="#fff1f2" stroke="' + HEART_EDGE + '" stroke-width="3"/>';   // artery leaving the ventricle
    if (phase === 'atrium') {
      s += line(cx - 42, 90, cx - 34, 120, INK, 4) + line(cx - 2, 90, cx - 10, 120, INK, 4) +   // valve between atrium and ventricle: open
        line(cx + 31, 96, cx + 55, 96, INK, 4) +                                            // valve into the artery: shut
        arrow(cx - 22, 46, cx - 22, 150, RICH, 5);
    } else {
      s += line(cx - 42, 90, cx - 2, 90, INK, 5) +                                          // valve between atrium and ventricle: shut
        line(cx + 31, 96, cx + 33, 72, INK, 4) + line(cx + 55, 96, cx + 53, 72, INK, 4) +  // valve into the artery: open
        arrow(cx + 43, 160, cx + 43, 28, RICH, 5) +
        line(cx - 22, 140, cx - 22, 56, '#cbd5e1', 4, ' stroke-dasharray="5 5"') + cross(cx - 22, 62, 8) +
        arrow(cx - 76, 136, cx - 66, 136, MUTED, 3) + arrow(cx + 76, 150, cx + 66, 150, MUTED, 3);
    }
    return s;
  }
  var picValves = pic(valvePanel(100, 'atrium') + valvePanel(300, 'ventricle') +
    '<line x1="200" y1="14" x2="200" y2="278" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5"/>' +
    lab(100, 206, 'Tâm nhĩ co: van mở', ['Atrium squeezes:', 'valve open'], INK, 18) + lab(300, 206, 'Tâm thất co: van đóng', ['Ventricle squeezes:', 'valve shut'], INK, 18) +
    lab(100, 272, 'máu xuống tâm thất', 'blood goes down', RICH, 18) + lab(300, 272, 'máu ra động mạch', 'blood goes out', RICH, 18), 298);

  function ring(cx, cy, R, r, lumen) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#fb7185" stroke="' + HEART_EDGE + '" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + lumen + '" stroke="' + HEART_EDGE + '" stroke-width="2"/>';
  }
  var picWalls = pic(ring(110, 84, 58, 48, C.POOR_SOFT) + ring(290, 84, 62, 30, C.RICH_SOFT) +
    lab(110, 170, 'tâm thất phải', 'right ventricle', POOR, 18) + lab(290, 170, 'tâm thất trái', 'left ventricle', RICH, 18) +
    lab(110, 208, 'thành mỏng', 'thin wall', POOR, 18) + lab(290, 208, 'thành dày', 'thick wall', RICH, 18) +
    lab(110, 246, 'bơm lên phổi, gần', 'pumps to the lungs, near', INK, 18) + lab(290, 246, 'bơm khắp cơ thể, xa', 'pumps round the body, far', INK, 18), 276);

  /* ---------------- why: chain 2, the two circulations ---------------- */
  var picPul = pic(circuit({ sys: 0.15, gas: 'lungs', key: true }), 492);
  var picSys = pic(circuit({ pul: 0.15, gas: 'organs', key: true }), 492);
  var picEight = pic(circuit({ key: true }), 492);

  /* ---------------- why: chain 3, blood vessels ---------------- */
  var picSections = pic(
    '<circle cx="70" cy="76" r="46" fill="#fb7185" stroke="' + HEART_EDGE + '" stroke-width="2"/><circle cx="70" cy="76" r="34" fill="#fda4af"/><circle cx="70" cy="76" r="22" fill="#fff1f2" stroke="' + HEART_EDGE + '" stroke-width="2"/>' +
    '<ellipse cx="200" cy="76" rx="50" ry="36" fill="#fb7185" stroke="' + HEART_EDGE + '" stroke-width="2"/><ellipse cx="200" cy="76" rx="43" ry="29" fill="#fff1f2" stroke="' + HEART_EDGE + '" stroke-width="2"/>' +
    '<circle cx="330" cy="76" r="13" fill="#fff1f2" stroke="#fb7185" stroke-width="2"/>' + rbc(330, 76, 8) +
    lab(70, 156, 'động mạch', 'artery', INK, 18) + lab(200, 156, 'tĩnh mạch', 'vein', INK, 18) + lab(330, 156, 'mao mạch', 'capillary', INK, 18) +
    lab(70, 198, 'thành dày', 'thick wall', MUTED, 18) + lab(200, 198, 'thành mỏng hơn', 'thinner wall', MUTED, 18) + lab(330, 198, 'một lớp tế bào', 'one cell thick', MUTED, 18), 228);

  var picDirection = pic(heartIcon(200, 100, 0.9) +
    arrow(250, 100, 352, 100, INK, 6) + arrow(48, 100, 150, 100, INK, 6) +
    lab(300, 78, 'động mạch', 'artery', INK, 18) + lab(300, 134, 'đi khỏi tim', 'away from the heart', INK, 18) +
    lab(100, 78, 'tĩnh mạch', 'vein', INK, 18) + lab(100, 134, 'về tim', 'back to the heart', INK, 18) +
    lab(200, 196, 'Gọi tên theo chiều máu chảy', 'Named by the direction of flow', TEAL, 18), 230);

  var picCapillary = (function () {
    var s = line(8, 112, 84, 112, RICH, 18) + line(316, 112, 392, 112, POOR, 18) +
      line(80, 112, 160, 112, RICH, 12) + line(160, 112, 240, 112, MIX, 12) + line(240, 112, 320, 112, POOR, 12);
    [100, 128, 156, 184, 212, 240, 268, 296].forEach(function (x, i) {
      s += '<ellipse class="cell cell-rbc" cx="' + x + '" cy="112" rx="7" ry="5" fill="' + (i < 3 ? C.CELL_RICH : (i < 5 ? '#b91c1c' : C.CELL_POOR)) + '" stroke="#fff" stroke-width="1"/>';
    });
    [[84, 34], [164, 34], [244, 34], [84, 146], [164, 146], [244, 146]].forEach(function (p) {
      s += '<rect class="body-cell" x="' + p[0] + '" y="' + p[1] + '" width="72" height="44" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><circle cx="' + (p[0] + 36) + '" cy="' + (p[1] + 22) + '" r="7" fill="#ca8a04"/>';
    });
    s += arrow(110, 102, 110, 80, TEAL, 4) + arrow(190, 122, 190, 144, TEAL, 4) + arrow(280, 80, 280, 102, MUTED, 4) + arrow(280, 144, 280, 122, MUTED, 4) +
      T(124, 96, 'O₂', 'O₂', { size: 18, weight: 800, fill: TEAL, anchor: 'start' }) + T(204, 140, 'O₂', 'O₂', { size: 18, weight: 800, fill: TEAL, anchor: 'start' }) +
      T(294, 96, 'CO₂', 'CO₂', { size: 18, weight: 800, fill: MUTED, anchor: 'start' }) + T(294, 140, 'CO₂', 'CO₂', { size: 18, weight: 800, fill: MUTED, anchor: 'start' }) +
      lab(200, 218, 'Mao mạch trao đổi chất với tế bào', 'Capillaries swap substances with body cells', INK, 18);
    return pic(s, 246);
  })();

  var picVeinValve = pic(
    '<ellipse cx="144" cy="116" rx="36" ry="56" fill="#fca5a5" stroke="' + HEART_EDGE + '" stroke-width="2.5"/><ellipse cx="256" cy="116" rx="36" ry="56" fill="#fca5a5" stroke="' + HEART_EDGE + '" stroke-width="2.5"/>' +
    '<rect x="178" y="16" width="44" height="196" fill="' + C.POOR_SOFT + '" stroke="' + POOR + '" stroke-width="4"/>' +
    arrow(86, 116, 104, 116, INK, 4) + arrow(314, 116, 296, 116, INK, 4) +
    line(180, 60, 188, 36, INK, 4) + line(220, 60, 212, 36, INK, 4) +       // upper valve: open (flaps pushed up against the walls)
    line(180, 192, 200, 178, INK, 4) + line(220, 192, 200, 178, INK, 4) +    // lower valve: shut (flaps meet in the middle)
    arrow(200, 160, 200, 24, POOR, 5) + cross(200, 202, 6) +
    line(226, 46, 300, 46, MUTED, 2) + line(226, 186, 300, 186, MUTED, 2) +
    lab(346, 44, 'van mở', 'valve open', INK, 18) + lab(346, 184, 'van đóng', 'valve shut', INK, 18) +
    arrow(52, 86, 52, 24, POOR, 3) + lab(52, 110, 'về tim', 'to the heart', POOR, 18) +
    lab(200, 240, 'Cơ chân co, ép máu đi lên', 'Leg muscles squeeze blood upwards', INK, 18), 266);

  /* ---------------- why: chain 4, blood ---------------- */
  /* the blood sample: liquid from y = 40 to y = 200 (160 units): plasma 88 (55%), cells 72 (45%) */
  var picTube = pic(
    '<rect x="160" y="18" width="56" height="190" rx="8" fill="#fff" stroke="' + MUTED + '" stroke-width="3"/>' +
    '<rect class="layer layer-plasma" x="164" y="40" width="48" height="88" fill="#fde68a"/>' +
    '<rect class="layer layer-cells" x="164" y="128" width="48" height="72" fill="#b91c1c"/>' +
    '<rect x="164" y="128" width="48" height="3" fill="#f8fafc"/>' +
    '<path d="M226,42 L234,42 L234,126 L226,126 M226,132 L234,132 L234,198 L226,198" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
    lab(312, 82, 'huyết tương', 'plasma', '#a16207', 18) + lab(312, 118, '55%', '55%', '#a16207', 18) +
    lab(312, 160, 'tế bào máu', 'blood cells', '#b91c1c', 18) + lab(312, 196, '45%', '45%', '#b91c1c', 18) +
    lab(78, 62, 'lớp mỏng:', 'thin layer:', MUTED, 18) + lab(78, 108, 'bạch cầu,', 'white cells,', MUTED, 18) + lab(78, 150, 'tiểu cầu', 'platelets', MUTED, 18) +
    arrow(126, 130, 162, 130, MUTED, 2.5) +
    lab(78, 204, 'hồng cầu', 'red cells', '#b91c1c', 18) + arrow(124, 196, 162, 180, '#b91c1c', 2.5), 240);

  var picRbc = (function () {
    var s = rbc(100, 96, 24);
    for (var k = 0; k < 6; k++) { var p = KL.svg.onCircle(100, 96, 50, k * 60); s += rbc(p.x, p.y, 24); }
    s += rbcSide(298, 78, 150) +
      lab(100, 190, 'hồng cầu', 'red blood cells', '#b91c1c', 18) + lab(298, 138, 'nhìn nghiêng', 'seen from the side', MUTED, 18) +
      lab(298, 190, 'lõm hai mặt, không nhân', 'dented both sides, no nucleus', INK, 18);
    return pic(s, 222);
  })();

  var picWbc = (function () {
    var s = wbc(126, 100, 58) + germ(150, 130, 20) + germ(212, 70, -30) + germ(222, 128, 15);
    function antibody(x, y, deg) {
      return '<path class="antibody" d="M0,0 L0,12 M0,0 L-6,-8 M0,0 L6,-8" stroke="' + PURPLE + '" stroke-width="3" stroke-linecap="round" fill="none" transform="translate(' + x + ' ' + y + ') rotate(' + deg + ')"/>';
    }
    s += germ(310, 78, 0) + antibody(310, 60, 180) + antibody(330, 78, -90) + antibody(290, 78, 90) +
      germ(330, 140, 30) + antibody(318, 122, 150) + antibody(346, 156, -30);
    s += lab(126, 196, 'nuốt vi khuẩn', 'eats germs', PURPLE, 18) + lab(316, 196, 'tạo kháng thể', 'makes antibodies', PURPLE, 18);
    return pic(s, 226);
  })();

  var picClot = (function () {
    var s = '<rect x="10" y="62" width="380" height="104" fill="#fff1f2"/>' +
      line(10, 62, 178, 62, '#fb7185', 8) + line(222, 62, 390, 62, '#fb7185', 8) + line(10, 166, 390, 166, '#fb7185', 8);
    [[60, 120], [104, 140], [300, 128], [346, 110]].forEach(function (p) { s += rbc(p[0], p[1], 12); });
    s += line(162, 50, 236, 96, '#a8a29e', 2) + line(160, 92, 240, 52, '#a8a29e', 2) + line(170, 70, 232, 74, '#a8a29e', 2) + line(184, 46, 196, 98, '#a8a29e', 2) + line(214, 46, 206, 98, '#a8a29e', 2);
    s += rbc(184, 82, 10) + rbc(216, 84, 10) + rbc(200, 96, 9);
    [[178, 58], [192, 66], [206, 56], [220, 66], [198, 48], [186, 76]].forEach(function (p) { s += platelet(p[0], p[1], 1.3); });
    s += lab(200, 24, 'tiểu cầu và tơ máu bịt chỗ đứt', 'platelets and threads plug the cut', PURPLE, 18) +
      lab(200, 200, 'Máu đông lại, không chảy ra nữa', 'The blood clots and stops leaking out', INK, 18);
    return pic(s, 230);
  })();

  /* ---------------- why: chain 5, a healthy heart ---------------- */
  var picRun = pic(runner(80, 30, '#16a34a') + runner(170, 40, '#f97316') +
    heartIcon(310, 90, 0.9) + arrow(310, 168, 310, 136, GREEN, 4) + lab(310, 194, 'tim khoẻ hơn', 'a stronger heart', GREEN, 18) +
    lab(118, 194, 'vận động đều mỗi ngày', 'move every day', INK, 18), 222);

  var picFood = (function () {
    var s = '<path d="M60,70 Q60,46 84,46 Q108,46 108,70 L108,150 L60,150 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="76" cy="58" r="2.5" fill="' + INK + '"/><circle cx="86" cy="54" r="2.5" fill="' + INK + '"/><circle cx="94" cy="62" r="2.5" fill="' + INK + '"/>' +
      '<ellipse cx="146" cy="120" rx="30" ry="22" fill="#b45309" stroke="#78350f" stroke-width="2.5"/><path d="M166,104 L186,82" stroke="#fef3c7" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="188" cy="80" r="7" fill="#fef3c7"/>' +
      lab(116, 194, 'ít muối, ít mỡ', 'less salt, less fat', ORANGE, 18);
    s += '<path d="M248,150 Q236,104 262,78 Q290,104 276,150 Z" fill="#4ade80" stroke="' + GREEN + '" stroke-width="2.5"/><path d="M262,84 L262,148" stroke="' + GREEN + '" stroke-width="2"/>' +
      '<circle cx="318" cy="120" r="26" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/><path d="M318,94 Q322,84 330,82" stroke="' + GREEN + '" stroke-width="3" fill="none"/>' +
      '<ellipse cx="360" cy="130" rx="18" ry="22" fill="#f87171" stroke="#b91c1c" stroke-width="2.5"/>' + tick(300, 52) +
      lab(306, 194, 'nhiều rau, quả', 'plenty of vegetables, fruit', GREEN, 18);
    return pic(s, 222);
  })();

  var picPlaque = pic(
    '<rect x="30" y="52" width="340" height="42" fill="#fee2e2"/>' + line(30, 52, 370, 52, '#fb7185', 7) + line(30, 94, 370, 94, '#fb7185', 7) + arrow(150, 73, 250, 73, RICH, 6) +
    '<rect x="30" y="144" width="340" height="42" fill="#fee2e2"/>' + line(30, 144, 370, 144, '#fb7185', 7) + line(30, 186, 370, 186, '#fb7185', 7) +
    '<path d="M120,147 Q200,178 280,147 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2"/><path d="M140,183 Q200,160 260,183 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>' +
    arrow(176, 165, 224, 165, RICH, 3) +
    lab(200, 24, 'động mạch khoẻ', 'a healthy artery', GREEN, 18) + lab(200, 117, 'mỡ bám thành mạch', 'fat stuck to the wall', ORANGE, 18) +
    lab(200, 214, 'Lòng mạch hẹp, máu khó chảy qua', 'Narrow space: blood flows poorly', ORANGE, 18), 244);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 622" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="622" rx="16" fill="#f8fafc"/>' +
      '<g stroke="#94a3b8" stroke-width="4"><path d="M140,62 L102,80 M260,62 L298,80 M200,62 L200,296"/></g>' +
      '<rect x="90" y="10" width="220" height="54" rx="20" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="4"/>' +
      T(200, 34, 'HỆ TUẦN HOÀN', 'CIRCULATORY SYSTEM', { size: 20, weight: 800, fill: '#14532d' });
    /* blood */
    s += box(8, 80, 188, 204, '#b91c1c') + lab(102, 104, 'Máu', 'Blood', '#b91c1c', 18) +
      '<path d="M102,128 Q140,176 136,204 Q132,236 102,238 Q72,236 68,204 Q64,176 102,128 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="2"/>' +
      rbc(88, 184, 9) + rbc(114, 180, 9) + rbc(84, 210, 9) + rbc(112, 222, 9) + wbc(104, 202, 10) + platelet(96, 164, 1) + platelet(122, 204, 1) +
      lab(102, 258, '3 loại tế bào', '3 kinds of cells', INK, 18);
    /* heart */
    s += box(204, 80, 188, 204, HEART_EDGE) + lab(298, 104, 'Tim 4 ngăn', '4-chamber heart', HEART_EDGE, 18) +
      '<g transform="translate(226 118) scale(0.36)">' + heartBig({ colour: 'o2', labels: false, sides: false }) + '</g>' +
      lab(298, 258, 'van một chiều', 'one-way valves', INK, 18);
    /* two circulations */
    s += box(8, 296, 384, 318, TEAL) + lab(200, 320, 'Hai vòng tuần hoàn', 'Two circulations', TEAL, 18) +
      '<g transform="translate(90 352) scale(0.55)">' + circuit({ labels: false }) + '</g>' +
      lab(350, 388, 'vòng nhỏ', 'pulmonary', TEAL, 18) + lab(350, 562, 'vòng lớn', 'systemic', TEAL, 18) +
      lab(350, 478, 'giàu O₂', 'rich in O₂', RICH, 18) + lab(50, 478, 'nghèo O₂', 'poor in O₂', POOR, 18);
    return s + '</svg>';
  })();

  /* ---------------- apply: taking a pulse ---------------- */
  var picPulse = pic(
    '<rect x="20" y="96" width="250" height="56" rx="26" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5"/>' +
    '<ellipse cx="300" cy="74" rx="11" ry="24" transform="rotate(35 300 74)" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5"/>' +
    '<path d="M262,92 Q330,80 360,104 Q376,124 360,146 Q330,164 262,156 Z" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5"/>' +
    lab(340, 44, 'ngón cái', 'thumb', MUTED, 18) +
    '<rect x="196" y="40" width="20" height="66" rx="10" fill="#f5c9a0" stroke="#b45309" stroke-width="2.5"/><rect x="222" y="44" width="20" height="62" rx="10" fill="#f5c9a0" stroke="#b45309" stroke-width="2.5"/>' +
    '<path d="M60,40 L84,40 L92,22 L102,60 L112,30 L120,40 L150,40" stroke="' + RICH + '" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>' +
    lab(200, 190, 'Hai ngón tay đặt ở cổ tay, phía ngón cái', 'Two fingers on the wrist, thumb side', INK, 18), 222);

  var picCircBreath = pic(
    box(14, 16, 114, 128, TEAL, '#f0fdfa') +
    lab(71, 56, 'Phổi', 'Lungs', TEAL, 19) +
    lab(71, 96, 'nhận O₂', 'take O₂', RICH, 18) +
    lab(71, 126, 'thải CO₂', 'drop CO₂', POOR, 18) +
    box(272, 16, 114, 128, ORANGE, '#fffbeb') +
    lab(329, 56, 'Tế bào', 'Cells', ORANGE, 19) +
    lab(329, 96, 'dùng O₂', 'use O₂', RICH, 18) +
    lab(329, 126, 'tạo CO₂', 'make CO₂', POOR, 18) +
    heartIcon(200, 82, 0.56) +
    arrow(132, 46, 266, 46, RICH, 5) + lab(200, 32, 'O₂ qua tim', 'O₂ via heart', RICH, 18) +
    arrow(266, 120, 132, 120, POOR, 5) + lab(200, 146, 'CO₂ về phổi', 'CO₂ to lungs', POOR, 18) +
    lab(200, 200, 'Hô hấp ↔ Tuần hoàn: chở khí hai chiều', 'Breathing ↔ Circulation: two-way gas flow', INK, 18), 228);

  /* ---- open-source idea batch 2 (OpenSciEd 7.3 Metabolic Reactions, idea only; drawings and wording our own) ---- */
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  /* Mục 1: digestion (nutrients) and breathing (oxygen) both feed the blood, which carries them to the cells */
  var picThreeSystems = pic(
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG) +
    box(14, 44, 122, 60, '#b45309', '#fef3c7') + lab(75, 72, 'Tiêu hoá', 'Digestion', '#b45309', 18) +
    box(14, 172, 122, 60, '#2563eb', '#dbeafe') + lab(75, 200, 'Hô hấp', 'Breathing', '#2563eb', 18) +
    box(148, 108, 110, 60, RICH, '#fee2e2') + lab(203, 136, 'Tuần hoàn', 'Blood', RICH, 18) +
    box(282, 108, 104, 60, GREEN, '#dcfce7') + lab(334, 136, 'Tế bào', 'Cells', GREEN, 18) +
    arrow(108, 106, 168, 106, '#b45309', 4) + '<polygon points="' + [[0, -7], [6, -3.5], [6, 3.5], [0, 7], [-6, 3.5], [-6, -3.5]].map(function (p) { return (124 + p[0]) + ',' + (92 + p[1]); }).join(' ') + '" fill="#fde047" stroke="#a16207" stroke-width="2"/>' +
    arrow(108, 170, 168, 170, '#2563eb', 4) + '<circle cx="124" cy="184" r="6" fill="#2563eb" stroke="#fff" stroke-width="1.5"/>' +
    arrow(258, 138, 282, 138, RICH, 6), 244);

  /* Mục 2: evidence on the stairs (illustrative numbers) leads to the corrected model */
  var picPulseModel = pic(
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG) +
    box(18, 54, 172, 80, RICH, '#fef2f2') + lab(104, 92, 'Tim: 75 → 120', 'Heart: 75 → 120', RICH, 18) +
    box(210, 54, 172, 80, '#2563eb', '#eff6ff') + lab(296, 92, 'Thở: tăng gấp đôi', 'Breathing: ×2', '#2563eb', 18) +
    arrow(200, 138, 200, 160, GREEN, 5) +
    box(24, 164, 352, 66, GREEN, '#dcfce7') + lab(200, 194, 'Chở O₂ + chất tới cơ', 'Rush O₂ + fuel to muscle', GREEN, 18), 244);

  /* Mục 3: a clear artery (3 long flow arrows) vs a section narrowed inside (1 thin arrow) */
  var WALL = '#fca5a5', WALL_EDGE = '#b91c1c';
  var picNarrow = pic(
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG) +
    lab(30, 40, 'Mạch thông thoáng', 'Clear artery', INK, 18, 'start') +
    '<rect x="24" y="68" width="352" height="48" fill="' + RICH + '" stroke="' + WALL_EDGE + '" stroke-width="2"/>' +
    '<rect x="24" y="68" width="352" height="8" fill="' + WALL + '"/><rect x="24" y="108" width="352" height="8" fill="' + WALL + '"/>' +
    [[44, 124], [154, 234], [264, 344]].map(function (a) { return '<g class="flow">' + arrow(a[0], 92, a[1], 92, '#fff', 5) + '</g>'; }).join('') +
    lab(30, 150, 'Đoạn mạch bị hẹp', 'Narrowed artery', INK, 18, 'start') +
    '<rect x="24" y="178" width="352" height="48" fill="' + RICH + '" stroke="' + WALL_EDGE + '" stroke-width="2"/>' +
    '<path d="M24,178 L376,178 L376,186 L250,186 Q220,186 210,198 L190,198 Q180,186 150,186 L24,186 Z" fill="' + WALL + '" stroke="' + WALL_EDGE + '" stroke-width="1.5"/>' +
    '<path d="M24,226 L376,226 L376,218 L250,218 Q220,218 210,206 L190,206 Q180,218 150,218 L24,218 Z" fill="' + WALL + '" stroke="' + WALL_EDGE + '" stroke-width="1.5"/>' +
    '<g class="flow">' + arrow(60, 202, 340, 202, '#fff', 2) + '</g>', 240);

  KL.registerLesson({
    id: 'b8-circulation',
    version: 7,
    minutes: 35,
    summary: { vi: 'Máu nghèo oxygen từ chân chảy về tim. Từ tim, máu đi thẳng lên não hay phải đi đâu đó trước đã?', en: 'O₂-poor blood flows from your legs back to the heart. Does it then go straight to the brain, or somewhere else first?' },

    terms: [
      { vi: 'huyết tương', en: 'plasma', note: { vi: 'phần lỏng, màu vàng nhạt của máu', en: 'the pale yellow liquid part of blood' } },
      { vi: 'hồng cầu', en: 'red blood cell' },
      { vi: 'bạch cầu', en: 'white blood cell' },
      { vi: 'tiểu cầu', en: 'platelet' },
      { vi: 'tâm nhĩ', en: 'atrium', note: { vi: 'ngăn trên của tim, nhận máu về', en: 'upper chamber of the heart, takes blood in' } },
      { vi: 'tâm thất', en: 'ventricle', note: { vi: 'ngăn dưới của tim, bơm máu đi', en: 'lower chamber of the heart, pumps blood out' } },
      { vi: 'van tim', en: 'heart valve' },
      { vi: 'động mạch', en: 'artery', note: { vi: 'mạch đưa máu đi khỏi tim', en: 'carries blood away from the heart' } },
      { vi: 'tĩnh mạch', en: 'vein', note: { vi: 'mạch đưa máu về tim', en: 'carries blood back to the heart' } },
      { vi: 'mao mạch', en: 'capillary' },
      { vi: 'vòng tuần hoàn nhỏ', en: 'pulmonary circulation' },
      { vi: 'vòng tuần hoàn lớn', en: 'systemic circulation' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thực hành sơ cứu chảy máu, đột quỵ và đo huyết áp', en: 'First aid for bleeding, stroke, and blood pressure' },
        url: 'https://www.youtube.com/watch?v=iui-pCUTvuc' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Thành phần của máu, miễn dịch, vaccine và truyền máu', en: 'Blood components, immunity, vaccines, and transfusion' },
        url: 'https://www.youtube.com/watch?v=Ji39Qx23Yr8' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo hệ tuần hoàn và một số bệnh tim mạch', en: 'Circulatory system structure and heart diseases' },
        url: 'https://www.youtube.com/watch?v=Pn8yhh9_Pk4' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: { vi: 'Tim bơm máu thế nào (tiếng Anh)', en: 'How the heart pumps blood: double circulation' },
        url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent('how the heart pumps blood double circulation for students') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: { vi: 'Con chạy bộ quanh sân. Cơ chân dùng nhiều oxygen, nên máu rời chân đã nghèo oxygen. Máu ấy theo tĩnh mạch chảy ngược lên, về tới tim.', en: 'You run round the yard. Your leg muscles use a lot of oxygen, so the blood leaving your legs is poor in oxygen. It flows up through the veins back to the heart.' },
        figure: { svg: picHook, alt: { vi: 'Một bạn đang chạy. Mũi tên xanh tím từ chân về tim. Từ tim có ba mũi tên nét đứt có dấu hỏi chỉ tới não, phổi và chân.', en: 'A child running. A blue-violet arrow goes from the legs to the heart. From the heart three dashed arrows with question marks point to the brain, the lungs and the legs.' } },
        prompt: { vi: 'Từ tim, máu nghèo oxygen này đi đâu tiếp?', en: 'From the heart, where does this O₂-poor blood go next?' },
        options: [
          { text: { vi: 'Đi thẳng lên não, vì não cần oxygen nhất', en: 'Straight to the brain, which needs oxygen most' } },
          { text: { vi: 'Lên phổi lấy oxygen, về tim, rồi mới đi khắp người', en: 'To the lungs for oxygen, back to the heart, then all over the body' } },
          { text: { vi: 'Quay xuống chân, vì chân đang thiếu oxygen', en: 'Back down to the legs, which are short of oxygen' } },
          { text: { vi: 'Ở lại trong tim cho tới khi tim lọc sạch', en: 'It stays in the heart until the heart cleans it' } }
        ],
        answer: 1,
        reveal: { vi: 'Máu nghèo oxygen không đi thẳng tới cơ quan nào cả. Trước hết, tim bơm máu lên **phổi** để nhận oxygen và thải carbon dioxide. Sau đó máu quay về tim lần nữa, rồi tim mới bơm máu đi khắp cơ thể. Máu chạy theo **hai vòng** nối nhau ở tim.', en: 'O₂-poor blood does not go straight to any organ. First the heart pumps it to the **lungs** to take in oxygen and give off carbon dioxide. Then it comes back to the heart once more, and only then is it pumped all over the body. Blood runs round **two loops** that meet at the heart.' }
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: { vi: 'Con đi cùng một hồng cầu, bấm **Bước tiếp** để qua từng chặng. Hồng cầu đỏ tươi khi máu giàu oxygen và đỏ sẫm khi máu nghèo oxygen. Trên sơ đồ, mạch đỏ chở máu giàu O₂, mạch xanh tím chở máu nghèo O₂.', en: 'Travel with one red blood cell: press **Next step** to go stage by stage. The cell is bright red when its blood is rich in oxygen and dark red when it is poor. On the diagram, red vessels carry O₂-rich blood and blue-violet vessels carry O₂-poor blood.' },
        widget: 'b8-circulation/red-cell-trip',
        tasks: [
          { id: 'lungs', auto: true, text: { vi: 'Bấm tới khi hồng cầu chuyển sang đỏ tươi. Lúc này hồng cầu đang ở chặng nào?', en: 'Keep pressing until the red cell turns bright red. Which stage is it in?' } },
          { id: 'organs', auto: true, text: { vi: 'Đi tiếp tới chỗ hồng cầu nhường oxygen và chuyển sang đỏ sẫm.', en: 'Go on to where the red cell gives away its oxygen and turns dark red.' } },
          { id: 'lap', auto: true, text: { vi: 'Đi trọn một vòng về lại tâm thất phải. Trong một vòng, hồng cầu vào tim mấy lần?', en: 'Finish a whole lap back to the right ventricle. How many times does the cell enter the heart in one lap?' } },
          { id: 'guess', auto: true, text: { vi: 'Chọn chế độ **Đoán trước màu** và đoán đúng 5 chặng liền nhau. Nhớ để ý động mạch phổi và tĩnh mạch phổi.', en: 'Switch to **Guess the colour first** and get 5 stages right in a row. Watch out for the pulmonary artery and veins.' } }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: { vi: 'Trong máy thí nghiệm, hồng cầu đổi màu ở phổi và các cơ quan, mỗi vòng vào tim hai lần. Muốn hiểu vì sao, ta xem tim có cấu tạo thế nào.', en: 'In the lab, the red cell changed colour in the lungs and in the organs, and it entered the heart twice per lap. To see why, look at how the heart is built.' } },
          { type: 'chain', title: { vi: 'Tim là chiếc bơm bốn ngăn', en: 'The heart: a four-chamber pump' }, items: [
            { svg: picHeart, alt: { vi: 'Tim nhìn từ phía trước, có 4 ngăn. Bên trái hình là tâm nhĩ phải ở trên và tâm thất phải ở dưới. Bên phải hình là tâm nhĩ trái và tâm thất trái. Dòng chữ phía trên ghi: bên trái hình là bên phải của người.', en: 'The heart seen from the front, with 4 chambers. On the left of the picture: the right atrium on top and the right ventricle below. On the right of the picture: the left atrium and the left ventricle. Labels on top: the left of the picture is the person\'s right.' },
              text: { vi: 'Tim có 4 ngăn: 2 tâm nhĩ nhận máu về, 2 tâm thất bơm máu đi. Bên trái hình là bên phải người.', en: 'The heart has 4 chambers: 2 atria take blood in, 2 ventricles pump it out. The picture\'s left is the person\'s right.' } },
            { svg: picHalves, alt: { vi: 'Tim nhìn từ phía trước. Nửa bên phải của người (bên trái hình) tô xanh tím, chứa máu nghèo O₂. Nửa bên trái của người (bên phải hình) tô đỏ, chứa máu giàu O₂. Mũi tên chỉ vách ngăn ở giữa.', en: 'The heart from the front. The person\'s right half (left of the picture) is blue-violet, with O₂-poor blood. The person\'s left half (right of the picture) is red, with O₂-rich blood. An arrow points to the wall in the middle.' },
              text: { vi: 'Vách ngăn chia tim thành hai nửa không thông nhau. Nửa phải chứa máu nghèo O₂, nửa trái chứa máu giàu O₂.', en: 'A wall, the septum, splits the heart into two halves that do not mix. The right half holds O₂-poor blood, the left half O₂-rich blood.' } },
            { svg: picValves, alt: { vi: 'Hai hình. Hình trái, tâm nhĩ co làm van nhĩ thất mở để máu chảy xuống tâm thất, còn van vào động mạch đóng. Hình phải, tâm thất co làm van nhĩ thất đóng để máu không chảy ngược, còn van vào động mạch mở cho máu ra động mạch.', en: 'Two pictures. Left: the atrium squeezes, the valve between atrium and ventricle is open, blood flows down; the valve into the artery is shut. Right: the ventricle squeezes, the atrium valve is shut so no blood flows back up; the artery valve opens and blood goes out.' },
              text: { vi: '**Van tim** chỉ mở theo một chiều. Máu đi từ tâm nhĩ xuống tâm thất, rồi ra động mạch, không chảy ngược lại.', en: '**Heart valves** only open one way. Blood goes from atrium to ventricle, then out into the artery, and never back.' } },
            { svg: picWalls, alt: { vi: 'Mặt cắt hai tâm thất. Tâm thất phải có thành cơ mỏng, bơm máu lên phổi ở gần. Tâm thất trái có thành cơ dày hơn nhiều, bơm máu đi khắp cơ thể ở xa.', en: 'Cross-section of the two ventricles. The right ventricle has a thin muscle wall and pumps to the nearby lungs. The left ventricle has a much thicker wall and pumps all over the body.' },
              text: { vi: 'Thành tâm thất trái dày nhất, vì phải bơm máu đi khắp cơ thể. Tâm thất phải chỉ bơm lên phổi ngay cạnh.', en: 'The left ventricle has the thickest wall, because it pumps blood round the whole body. The right ventricle only pumps to the lungs next door.' } }
          ] },
          { type: 'chain', title: { vi: 'Hai vòng tuần hoàn', en: 'Two circulations' }, items: [
            { svg: picPul, alt: { vi: 'Sơ đồ vòng tuần hoàn nhỏ vẽ động mạch phổi màu xanh tím từ tâm thất phải đi lên phổi. Ở phổi, mũi tên chỉ O₂ vào máu và CO₂ đi ra. Tĩnh mạch phổi màu đỏ đưa máu về tâm nhĩ trái. Vòng lớn ở dưới tô mờ.', en: 'Diagram of the pulmonary circulation: from the right ventricle, the blue-violet pulmonary artery goes up to the lungs. In the lungs, O₂ goes into the blood and CO₂ comes out. The red pulmonary veins bring blood to the left atrium. The systemic loop below is faded.' },
              text: { vi: '**Vòng tuần hoàn nhỏ**: tâm thất phải bơm máu lên phổi. Máu nhận O₂, thải CO₂, rồi về tâm nhĩ trái.', en: '**Pulmonary circulation**: the right ventricle pumps blood to the lungs. It takes in O₂, gives off CO₂, then returns to the left atrium.' } },
            { svg: picSys, alt: { vi: 'Sơ đồ vòng tuần hoàn lớn vẽ động mạch chủ màu đỏ từ tâm thất trái đi xuống các cơ quan. Ở đó O₂ rời máu vào tế bào, còn CO₂ đi vào máu. Tĩnh mạch chủ màu xanh tím đưa máu về tâm nhĩ phải. Vòng nhỏ ở trên tô mờ.', en: 'Diagram of the systemic circulation: from the left ventricle, the red aorta goes down to the organs. There O₂ leaves the blood for the cells and CO₂ enters the blood. The blue-violet vena cava brings blood back to the right atrium. The pulmonary loop above is faded.' },
              text: { vi: '**Vòng tuần hoàn lớn**: tâm thất trái bơm máu đi khắp cơ thể. Máu nhường O₂, nhận CO₂, rồi về tâm nhĩ phải.', en: '**Systemic circulation**: the left ventricle pumps blood all over the body. It gives O₂ to the cells, takes CO₂, then returns to the right atrium.' } },
            { svg: picEight, alt: { vi: 'Sơ đồ đủ hai vòng nối nhau ở tim như hình số 8: phổi ở trên, các cơ quan ở dưới. Mạch đỏ là động mạch chủ và tĩnh mạch phổi, mạch xanh tím là động mạch phổi và tĩnh mạch chủ.', en: 'The full diagram: two loops joined at the heart like a figure 8, lungs on top, organs below. Red vessels: the aorta and the pulmonary veins. Blue-violet vessels: the pulmonary artery and the vena cava.' },
              text: { vi: 'Hai vòng nối nhau ở tim như số 8. Đi hết một vòng lớn và một vòng nhỏ, máu qua tim hai lần.', en: 'The two loops meet at the heart like a figure 8. In one full trip round both loops, blood passes through the heart twice.' } }
          ] },
          { type: 'figure', id: 'three-systems', svg: picThreeSystems,
            alt: { vi: 'Sơ đồ nối ba hệ: hệ tiêu hoá đưa chất dinh dưỡng và hệ hô hấp đưa oxygen vào máu, hệ tuần hoàn chở cả hai tới tế bào.', en: 'Diagram linking three systems: digestion supplies nutrients and breathing supplies oxygen to blood, which circulation carries to cells.' },
            caption: { vi: 'Tiêu hoá nạp chất dinh dưỡng, hô hấp nạp oxygen, còn tuần hoàn chở cả hai theo máu tới từng tế bào.', en: 'Digestion adds nutrients, breathing adds oxygen, and circulation delivers both through blood to every cell.' } },
          { type: 'check', question: { id: 'c-revise-model', type: 'mcq', kind: 'explain',
            figure: { svg: picPulseModel, alt: { vi: 'Hình minh hoạ bằng chứng khi leo cầu thang: nhịp tim tăng từ 75 lên 120 và nhịp thở tăng gấp đôi, dẫn tới kết luận tim chở nhanh O₂ và chất dinh dưỡng tới cơ.', en: 'Diagram showing stair-climbing evidence: heart rate rises from 75 to 120 while breathing doubles, leading to the model of rushing O₂ and nutrients to muscles.' } },
            prompt: { vi: 'An đoán "tim đập nhanh chỉ để làm nóng chân". Bằng chứng khi leo cầu thang: nhịp tim lên 120 lần/phút (minh hoạ) và nhịp thở tăng gấp đôi. Điều này chỉ ra gì?', en: 'An guesses "a fast heart on stairs just warms the legs". Evidence: heart rate jumps from 75 to 120 beats/min (illustrative) while breathing rate doubles. What does this show?' },
            options: [
              { text: { vi: 'Tim bơm nhanh hơn để kịp chở thêm oxygen và chất dinh dưỡng tới cơ', en: 'The heart pumps faster to rush extra oxygen and nutrients to muscles' }, correct: true,
                feedback: { vi: 'Nhịp thở tăng để lấy thêm O₂, nhịp tim tăng đồng thời để bơm máu chở nhanh cả O₂ và glucose tới tế bào cơ tạo năng lượng.', en: 'Faster breathing brings in more O₂, and a faster heart pumps that O₂ plus glucose quickly to muscle cells for energy.' } },
              { text: { vi: 'Tim và phổi hoạt động riêng lẻ, tăng cùng lúc chỉ là ngẫu nhiên', en: 'Heart and lungs act separately; both rising together is just luck' },
                feedback: { vi: 'Phổi lấy O₂ vào máu nhưng phải nhờ tim bơm máu đi. Hai hệ luôn phối hợp nhịp nhàng khi tế bào cơ cần thêm năng lượng.', en: 'Lungs load O₂ into blood, yet the heart must pump it onward. Both systems coordinate whenever muscles need more energy.' } },
              { text: { vi: 'Tim đập nhanh là để đẩy bớt nước trong máu ra khỏi cơ thể', en: 'The heart beats faster to push extra water out of the body' },
                feedback: { vi: 'Máu luân chuyển trong hệ mạch kín để vận chuyển khí và chất dinh dưỡng, không phải để đẩy nước ra ngoài qua nhịp tim.', en: 'Blood circulates in closed vessels to transport gases and nutrients, not to push water out by beating faster.' } }
            ],
            explain: { vi: 'Nhịp thở và nhịp tim luôn tăng đồng bộ khi vận động, chứng minh tuần hoàn phối hợp với hô hấp và tiêu hoá để cấp đủ O₂ và glucose cho tế bào cơ.', en: 'Heart and breathing rates rise together during effort, proving circulation works with breathing and digestion to deliver O₂ and glucose to muscles.' } } },
          { type: 'callout', kind: 'myth', text: { vi: '**"Động mạch luôn chứa máu giàu oxygen."** Không đúng. Động mạch là mạch đưa máu **đi khỏi tim**. Động mạch phổi chở máu nghèo O₂ lên phổi, còn tĩnh mạch phổi lại chở máu giàu O₂ về tim.', en: '**"Arteries always carry O₂-rich blood."** Not true. An artery is a vessel that carries blood **away from the heart**. The pulmonary artery takes O₂-poor blood to the lungs, while the pulmonary veins bring O₂-rich blood back.' } },
          { type: 'check', question: { id: 'c-pa', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Máu trong động mạch phổi giàu hay nghèo oxygen?', en: 'Is the blood in the pulmonary artery rich or poor in oxygen?' },
            options: [
              { text: { vi: 'Nghèo, vì máu chưa lên tới phổi', en: 'Poor, because it has not reached the lungs yet' }, correct: true, feedback: { vi: 'Động mạch phổi đưa máu từ tâm thất phải lên phổi. Máu ấy vừa đi khắp cơ thể về nên chưa nhận O₂.', en: 'The pulmonary artery takes blood from the right ventricle to the lungs. That blood has just come back from the body and has not picked up O₂ yet.' } },
              { text: { vi: 'Giàu, vì động mạch nào cũng chở máu giàu O₂', en: 'Rich, because every artery carries O₂-rich blood' }, feedback: { vi: 'Người ta gọi tên động mạch theo chiều máu (đi khỏi tim), không theo lượng O₂. Máu trong động mạch phổi chưa qua phổi nên còn nghèo O₂.', en: 'Arteries are named by direction (away from the heart), not by oxygen. The blood in the pulmonary artery has not passed the lungs, so it is still poor.' } },
              { text: { vi: 'Giàu, vì mạch này nằm ngay cạnh phổi', en: 'Rich, because this vessel lies right next to the lungs' }, feedback: { vi: 'Máu chỉ nhận O₂ khi đi qua mao mạch phổi. Lúc còn trong động mạch phổi, máu chưa tới đó.', en: 'Blood only takes in O₂ while passing through the lung capillaries. In the pulmonary artery it has not got there yet.' } }
            ],
            explain: { vi: 'Muốn biết máu giàu hay nghèo O₂, con hỏi xem máu vừa đi qua phổi hay vừa đi qua các cơ quan. Đừng dựa vào tên động mạch hay tĩnh mạch.', en: 'To tell whether blood is rich or poor in O₂, ask where it has just been: the lungs or the organs. Do not go by the words artery or vein.' } } },
          { type: 'chain', title: { vi: 'Ba loại mạch máu', en: 'Three kinds of blood vessel' }, items: [
            { svg: picDirection, alt: { vi: 'Trái tim ở giữa. Mũi tên bên phải đi khỏi tim, ghi động mạch. Mũi tên bên trái đi vào tim, ghi tĩnh mạch. Dòng chữ: gọi tên theo chiều máu chảy.', en: 'A heart in the middle. The arrow on the right leaves the heart, labelled artery. The arrow on the left comes into the heart, labelled vein. Caption: named by the direction of flow.' },
              text: { vi: '**Động mạch** đưa máu đi khỏi tim, **tĩnh mạch** đưa máu về tim. Tên mạch đặt theo chiều máu chảy.', en: '**Arteries** carry blood away from the heart; **veins** carry it back. Vessels are named by the direction of flow.' } },
            { svg: picSections, alt: { vi: 'Mặt cắt ba mạch máu: động mạch thành dày nhiều lớp, lòng hẹp; tĩnh mạch thành mỏng hơn, lòng rộng; mao mạch rất nhỏ, thành chỉ một lớp tế bào, vừa một hồng cầu.', en: 'Cross-sections of three vessels: an artery with a thick, layered wall and a narrow space; a vein with a thinner wall and a wide space; a tiny capillary whose wall is one cell thick, just wide enough for one red cell.' },
              text: { vi: 'Động mạch thành dày, đàn hồi, chịu được sức đẩy mạnh của tim. Tĩnh mạch thành mỏng hơn. Mao mạch thành rất mỏng.', en: 'Arteries have thick, stretchy walls that take the strong push of the heart. Veins have thinner walls. Capillary walls are very thin.' } },
            { svg: picCapillary, alt: { vi: 'Mao mạch nối động mạch nhỏ (đỏ) với tĩnh mạch nhỏ (xanh tím). Hồng cầu đi hàng một, đổi từ đỏ tươi sang đỏ sẫm. Hai bên là tế bào cơ thể: mũi tên O₂ đi từ máu vào tế bào, CO₂ đi từ tế bào vào máu.', en: 'A capillary joins a small artery (red) to a small vein (blue-violet). Red cells pass in single file, going from bright red to dark red. Body cells on both sides: O₂ arrows go from the blood into the cells, CO₂ arrows go from the cells into the blood.' },
              text: { vi: 'Mao mạch nhỏ hơn sợi tóc, hồng cầu đi hàng một. Qua thành mao mạch, máu nhường O₂ cho tế bào và nhận CO₂.', en: 'Capillaries are thinner than a hair; red cells pass in single file. Through the capillary wall, blood gives O₂ to the cells and takes CO₂.' } },
            { svg: picVeinValve, alt: { vi: 'Tĩnh mạch ở chân nằm giữa hai bắp cơ. Cơ co, ép vào tĩnh mạch. Van phía trên mở, máu đi lên về tim. Van phía dưới đóng, máu không chảy ngược xuống.', en: 'A leg vein between two muscles. The muscles squeeze the vein. The upper valve opens and blood moves up towards the heart. The lower valve shuts, so blood cannot fall back.' },
              text: { vi: 'Tĩnh mạch ở chân có van. Khi cơ chân co, máu bị ép đi lên; van đóng lại, không cho máu chảy ngược xuống.', en: 'Leg veins have valves. When leg muscles squeeze, blood is pushed up; the valves shut so it cannot flow back down.' } }
          ] },
          { type: 'chain', title: { vi: 'Trong máu có gì?', en: 'What is in blood?' }, items: [
            { svg: picTube, alt: { vi: 'Ống máu để lắng: phần trên màu vàng nhạt là huyết tương, chiếm 55%. Phần dưới màu đỏ là các tế bào máu, chiếm 45%. Giữa hai phần có một lớp trắng mỏng gồm bạch cầu và tiểu cầu.', en: 'A tube of settled blood: the pale yellow top part is plasma, 55%. The red bottom part is blood cells, 45%. Between them is a thin white layer of white cells and platelets.' },
              text: { vi: 'Máu có chất chống đông để lắng sẽ tách hai lớp: **huyết tương** vàng nhạt ở trên (55%), **tế bào máu** ở dưới (45%).', en: 'Blood with an anti-clotting agent, left to settle, splits in two: pale yellow **plasma** on top (55%), **blood cells** below (45%).' } },
            { svg: picRbc, alt: { vi: 'Bảy hồng cầu hình đĩa màu đỏ, giữa nhạt màu. Bên cạnh, một hồng cầu nhìn nghiêng: dày ở mép, mỏng ở giữa, lõm cả hai mặt.', en: 'Seven red, disc-shaped red cells, paler in the middle. Next to them, one red cell seen from the side: thick at the rim, thin in the middle, dented on both faces.' },
              text: { vi: '**Hồng cầu** nhiều nhất, hình đĩa lõm hai mặt, không có nhân. Chất huyết sắc tố trong hồng cầu chở O₂ và CO₂.', en: '**Red blood cells** are the most numerous: dented discs with no nucleus. Their haemoglobin carries O₂ and CO₂.' } },
            { svg: picWbc, alt: { vi: 'Một bạch cầu to, nhân màu tím, đang nuốt một vi khuẩn hình que. Bên phải, các kháng thể hình chữ Y bám quanh vi khuẩn.', en: 'A large white cell with a purple nucleus swallowing a rod-shaped germ. On the right, Y-shaped antibodies stick around germs.' },
              text: { vi: '**Bạch cầu** to hơn và có nhân, giúp bảo vệ cơ thể bằng cách nuốt vi khuẩn và tạo kháng thể.', en: '**White blood cells** are bigger and have a nucleus. They defend the body: they swallow germs and make antibodies against them.' } },
            { svg: picClot, alt: { vi: 'Thành mạch máu bị đứt một đoạn. Các tiểu cầu tụ lại ở chỗ đứt, tơ máu đan thành lưới giữ hồng cầu lại, bịt kín chỗ đứt.', en: 'A blood vessel wall with a cut. Platelets gather at the cut and threads form a net that traps red cells and plugs the gap.' },
              text: { vi: '**Tiểu cầu** là mảnh tế bào nhỏ. Khi mạch máu đứt, tiểu cầu cùng tơ máu làm máu đông lại, bịt vết thương.', en: '**Platelets** are small cell fragments. When a vessel is cut, they and fibre threads make the blood clot and seal the wound.' } }
          ] },
          { type: 'callout', kind: 'myth', text: { vi: '**"Máu trong tĩnh mạch màu xanh."** Máu luôn màu đỏ, đỏ tươi khi giàu O₂ và đỏ sẫm khi nghèo O₂. Gân ở cổ tay trông xanh vì ta nhìn qua lớp da. Màu xanh trên sơ đồ chỉ là quy ước.', en: '**"Blood in veins is blue."** Blood is always red: bright red when rich in O₂, dark red when poor. Wrist veins look blue because we see them through skin. Blue on diagrams is only a code.' } },
          { type: 'check', question: { id: 'c-clot', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Con bị đứt tay nhẹ, vài phút sau máu tự ngừng chảy. Thành phần nào của máu giúp việc này?', en: 'You get a small cut on your finger and a few minutes later the bleeding stops by itself. Which part of the blood does this?' },
            options: [
              { text: { vi: 'Tiểu cầu, giúp máu đông lại', en: 'Platelets, which make blood clot' }, correct: true, feedback: { vi: 'Tiểu cầu tụ lại ở chỗ đứt, cùng tơ máu tạo cục máu đông bịt vết thương.', en: 'Platelets gather at the cut and, with fibre threads, form a clot that seals the wound.' } },
              { text: { vi: 'Hồng cầu, vì chúng nhiều nhất', en: 'Red cells, because there are the most of them' }, feedback: { vi: 'Hồng cầu nhiều nhất nhưng việc của hồng cầu là chở khí. Hồng cầu chỉ kẹt lại trong cục máu đông chứ không tạo ra cục máu đông.', en: 'Red cells are the most numerous, but their job is carrying gases. They get trapped in a clot; they do not make it.' } },
              { text: { vi: 'Bạch cầu, vì chúng bảo vệ cơ thể', en: 'White cells, because they defend the body' }, feedback: { vi: 'Bạch cầu chống vi khuẩn lọt vào vết thương, nhưng không làm máu đông. Việc đó là của tiểu cầu.', en: 'White cells fight germs that get into the wound, but they do not make blood clot. That is the platelets\' job.' } }
            ],
            explain: { vi: 'Mỗi loại tế bào máu làm một việc riêng, hồng cầu chở khí, bạch cầu bảo vệ cơ thể, còn tiểu cầu giúp máu đông.', en: 'Each kind of blood cell has its own job: red cells carry gases, white cells defend the body, platelets help blood clot.' } } },
          { type: 'callout', kind: 'model', text: { vi: 'Sơ đồ số 8 là **mô hình** đơn giản. Thật ra tim nằm giữa lồng ngực, hơi lệch trái; có hai lá phổi; động mạch chủ uốn cong rồi chia nhánh đi khắp người; tĩnh mạch chủ có hai nhánh trên và dưới.', en: 'The figure-8 diagram is a simple **model**. In reality the heart sits in the middle of the chest, tilted to the left; there are two lungs; the aorta curves and branches all over the body; the vena cava has an upper and a lower branch.' } },
          { type: 'chain', title: { vi: 'Giữ cho tim mạch khoẻ', en: 'Keeping heart and vessels healthy' }, items: [
            { svg: picRun, alt: { vi: 'Hai bạn đang chạy. Bên cạnh là trái tim với mũi tên xanh lá chỉ lên: tim khoẻ hơn.', en: 'Two children running. Next to them, a heart with a green arrow pointing up: a stronger heart.' },
              text: { vi: 'Vận động đều đặn làm cơ tim khoẻ hơn, mỗi nhịp bơm được nhiều máu hơn.', en: 'Regular exercise makes the heart muscle stronger, so each beat pumps more blood.' } },
            { svg: picFood, alt: { vi: 'Bên trái: lọ muối và đùi gà rán, ghi ít muối, ít mỡ. Bên phải: rau, cam, táo có dấu tích xanh, ghi nhiều rau, quả.', en: 'Left: a salt shaker and a fried drumstick, labelled less salt, less fat. Right: a vegetable, an orange and an apple with a green tick, labelled plenty of vegetables and fruit.' },
              text: { vi: 'Ăn ít muối, ít mỡ động vật, nhiều rau và quả. Ăn mặn lâu ngày dễ làm tăng huyết áp.', en: 'Eat less salt and animal fat, plenty of vegetables and fruit. A salty diet over years can raise blood pressure.' } },
            { svg: picPlaque, alt: { vi: 'Trên: động mạch khoẻ, lòng mạch rộng, mũi tên máu to. Dưới: động mạch có mảng mỡ vàng bám thành, lòng mạch hẹp, mũi tên máu nhỏ.', en: 'Top: a healthy artery with a wide space and a big flow arrow. Bottom: an artery with yellow fatty patches on the wall, a narrow space and a small flow arrow.' },
              text: { vi: 'Mỡ bám lâu ngày làm lòng động mạch hẹp lại, gọi là xơ vữa động mạch. Khói thuốc lá cũng làm hại mạch máu.', en: 'Fat building up over years narrows arteries: this is called atherosclerosis. Tobacco smoke also harms blood vessels.' } }
          ] },
          { type: 'check', question: { id: 'c-one-loop', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Hà vẽ đường đi của máu: tâm thất trái → phổi → các cơ quan → tâm nhĩ phải. Hình của Hà thiếu điều gì?', en: 'Ha draws the path of blood: left ventricle → lungs → organs → right atrium. What is missing from her drawing?' },
            options: [
              { text: { vi: 'Thiếu chặng máu từ phổi quay về tim', en: 'The return from the lungs to the heart' }, correct: true, feedback: { vi: 'Máu từ phổi theo tĩnh mạch phổi về tâm nhĩ trái, rồi tâm thất trái mới bơm đi các cơ quan. Hà đã gộp hai vòng thành một vòng.', en: 'Blood from the lungs goes back through the pulmonary veins to the left atrium, and only then does the left ventricle pump it to the organs. Ha merged two loops into one.' } },
              { text: { vi: 'Không thiếu gì, máu chỉ đi một vòng', en: 'Nothing: blood only goes round one loop' }, feedback: { vi: 'Ở máy thí nghiệm, hồng cầu vào tim hai lần mỗi vòng. Nếu chỉ có một vòng thì hồng cầu chỉ vào tim một lần.', en: 'In the lab the red cell entered the heart twice per lap. With only one loop it would enter once.' } },
              { text: { vi: 'Thiếu chặng máu đi qua gan trước phổi', en: 'A stop at the liver before the lungs' }, feedback: { vi: 'Gan cũng nhận máu, nhưng gan nằm trong vòng lớn. Lỗi của Hà là bỏ mất chặng máu quay về tim sau phổi.', en: 'The liver gets blood too, but it is in the systemic loop. Ha\'s mistake is leaving out the return to the heart after the lungs.' } }
            ],
            explain: { vi: 'Tim người là bơm kép. Nửa phải bơm máu lên phổi, nửa trái bơm máu đi khắp cơ thể, và hai vòng nối với nhau ở tim.', en: 'The human heart is a double pump: the right half pumps to the lungs, the left half to the body, and the two loops meet at the heart.' } } }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: { vi: 'Bản đồ: ở giữa là hệ tuần hoàn. Trái: máu gồm huyết tương và ba loại tế bào (hồng cầu, bạch cầu, tiểu cầu). Phải: tim 4 ngăn, van một chiều. Dưới: hai vòng tuần hoàn hình số 8, vòng nhỏ lên phổi, vòng lớn đi các cơ quan; mạch đỏ giàu O₂, mạch xanh tím nghèo O₂.', en: 'Map: the circulatory system in the centre. Left: blood is plasma plus three kinds of cells (red cells, white cells, platelets). Right: a 4-chamber heart with one-way valves. Below: the two circulations as a figure 8, the pulmonary loop to the lungs and the systemic loop to the organs; red vessels rich in O₂, blue-violet poor in O₂.' },
          caption: { vi: 'Cả bài trong một hình.', en: 'The whole lesson in one picture.' } },
        keyPoints: [
          { svg: picTube, alt: { vi: 'Ống máu: huyết tương 55%, tế bào máu 45%.', en: 'Blood tube: plasma 55%, blood cells 45%.' },
            text: { vi: 'Máu gồm huyết tương và hồng cầu, bạch cầu, tiểu cầu.', en: 'Blood is plasma plus red cells, white cells and platelets.' } },
          { svg: picHalves, alt: { vi: 'Tim 4 ngăn, nửa phải nghèo O₂, nửa trái giàu O₂.', en: 'A 4-chamber heart, right half O₂-poor, left half O₂-rich.' },
            text: { vi: 'Tim 4 ngăn, van tim cho máu đi một chiều.', en: 'The heart has 4 chambers; valves keep blood moving one way.' } },
          { svg: picPul, alt: { vi: 'Vòng tuần hoàn nhỏ: tim, phổi, tim.', en: 'Pulmonary circulation: heart, lungs, heart.' },
            text: { vi: 'Vòng nhỏ: tâm thất phải → phổi → tâm nhĩ trái; máu nhận O₂.', en: 'Pulmonary loop: right ventricle → lungs → left atrium; blood gains O₂.' } },
          { svg: picSys, alt: { vi: 'Vòng tuần hoàn lớn: tim, các cơ quan, tim.', en: 'Systemic circulation: heart, organs, heart.' },
            text: { vi: 'Vòng lớn: tâm thất trái → cơ quan → tâm nhĩ phải, nhường O₂.', en: 'Systemic loop: left ventricle → organs → right atrium; blood gives up O₂.' } },
          { svg: picDirection, alt: { vi: 'Động mạch đi khỏi tim, tĩnh mạch về tim.', en: 'Arteries leave the heart, veins return to it.' },
            text: { vi: 'Động mạch đưa máu đi khỏi tim, tĩnh mạch đưa máu về tim.', en: 'Arteries carry blood away from the heart; veins carry it back.' } },
          { svg: picPlaque, alt: { vi: 'Động mạch khoẻ và động mạch bị mỡ bám.', en: 'A healthy artery and an artery narrowed by fat.' },
            text: { vi: 'Vận động, ăn ít muối và mỡ, tránh khói thuốc lá.', en: 'Exercise, eat less salt and fat, avoid tobacco smoke.' } }
        ],
        links: [
          { lesson: 'b8-digestion', note: { vi: 'Mao mạch ở lông ruột non hấp thụ glucose và amino acid, rồi máu chở chất dinh dưỡng đi nuôi tế bào.', en: 'Capillaries in the small intestine villi absorb glucose and amino acids, and blood carries them to body cells.' } },
          { lesson: 'b8-breathing', note: { vi: 'Vòng tuần hoàn nhỏ đưa máu tới phổi nhận O₂, thải CO₂; vòng tuần hoàn lớn chở O₂ tới tế bào và mang CO₂ trở về.', en: 'Pulmonary circulation takes blood to the lungs for O₂ and CO₂ exchange; systemic circulation delivers O₂ to cells.' } },
          { lesson: 'p8-pressure', note: { vi: 'Huyết áp là áp suất của máu ép lên thành mạch. Tâm thất co đẩy máu với áp suất lớn, nên thành động mạch phải dày và đàn hồi.', en: 'Blood pressure is the pressure of blood pushing on vessel walls. The ventricles squeeze blood out at high pressure, so artery walls must be thick and stretchy.' } }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-systemic-order', type: 'order', kind: 'explain',
            prompt: { vi: 'Xếp đường đi của máu trong vòng tuần hoàn lớn theo đúng thứ tự.', en: 'Put the path of blood in the systemic circulation in the right order.' },
            items: [
              { text: { vi: 'Tâm thất trái', en: 'Left ventricle' } },
              { text: { vi: 'Động mạch chủ', en: 'Aorta' } },
              { text: { vi: 'Mao mạch ở các cơ quan', en: 'Capillaries in the organs' } },
              { text: { vi: 'Tĩnh mạch chủ', en: 'Vena cava' } },
              { text: { vi: 'Tâm nhĩ phải', en: 'Right atrium' } }
            ],
            wrongFeedback: { vi: 'Vòng lớn bắt đầu ở ngăn có thành dày nhất. Máu đi ra theo động mạch, qua mao mạch, rồi theo tĩnh mạch về tim.', en: 'The systemic loop starts in the chamber with the thickest wall. Blood leaves in an artery, passes the capillaries, then returns in a vein.' },
            explain: { vi: 'Mỗi vòng đều theo cùng một kiểu: tâm thất → động mạch → mao mạch → tĩnh mạch → tâm nhĩ.', en: 'Both loops follow the same pattern: ventricle → artery → capillaries → vein → atrium.' } },

          { id: 'p-oxygen-sort', type: 'classify', kind: 'explain',
            prompt: { vi: 'Xếp mỗi chỗ vào nhóm máu giàu hay nghèo oxygen.', en: 'Sort each place by whether its blood is rich or poor in oxygen.' },
            buckets: [ { id: 'rich', label: { vi: 'Máu giàu O₂', en: 'O₂-rich blood' } }, { id: 'poor', label: { vi: 'Máu nghèo O₂', en: 'O₂-poor blood' } } ],
            items: [
              { text: { vi: 'Động mạch chủ', en: 'Aorta' }, bucket: 'rich', feedback: { vi: 'Máu trong động mạch chủ vừa từ phổi về tim rồi tâm thất trái bơm đi, nên giàu O₂.', en: 'Aorta blood has just come from the lungs through the heart, so it is rich in O₂.' } },
              { text: { vi: 'Động mạch phổi', en: 'Pulmonary artery' }, bucket: 'poor', feedback: { vi: 'Đây là động mạch nhưng máu chưa lên phổi, nên còn nghèo O₂.', en: 'It is an artery, but its blood has not reached the lungs yet, so it is poor in O₂.' } },
              { text: { vi: 'Tĩnh mạch phổi', en: 'Pulmonary veins' }, bucket: 'rich', feedback: { vi: 'Đây là tĩnh mạch nhưng máu vừa nhận O₂ ở phổi, nên giàu O₂.', en: 'They are veins, but their blood has just taken O₂ in the lungs, so it is rich.' } },
              { text: { vi: 'Tĩnh mạch chủ', en: 'Vena cava' }, bucket: 'poor', feedback: { vi: 'Máu vừa nhường O₂ cho các cơ quan, nên nghèo O₂.', en: 'This blood has just given its O₂ to the organs, so it is poor.' } },
              { text: { vi: 'Tâm thất trái', en: 'Left ventricle' }, bucket: 'rich', feedback: { vi: 'Nửa trái của tim chứa máu từ phổi về, giàu O₂.', en: 'The left half of the heart holds blood from the lungs: rich in O₂.' } },
              { text: { vi: 'Tâm nhĩ phải', en: 'Right atrium' }, bucket: 'poor', feedback: { vi: 'Nửa phải của tim nhận máu từ các cơ quan về, nghèo O₂.', en: 'The right half of the heart takes blood from the organs: poor in O₂.' } }
            ],
            explain: { vi: 'Máu vừa qua phổi thì giàu O₂, vừa qua các cơ quan thì nghèo O₂. Nửa trái tim chứa máu giàu O₂, còn nửa phải chứa máu nghèo O₂.', en: 'Blood just out of the lungs is rich in O₂; blood just out of the organs is poor. The left half of the heart holds rich blood, the right half poor blood.' } },

          { id: 'p-artery-error', type: 'mcq', kind: 'find-error',
            prompt: { vi: 'Lan nói: "Động mạch là mạch chở máu giàu oxygen, tĩnh mạch là mạch chở máu nghèo oxygen." Lan sai ở đâu?', en: 'Lan says: "Arteries are the vessels that carry O₂-rich blood; veins are the ones that carry O₂-poor blood." Where is she wrong?' },
            options: [
              { text: { vi: 'Tên mạch theo chiều máu, không theo lượng O₂', en: 'Vessels are named by direction, not by oxygen' }, correct: true, feedback: { vi: 'Động mạch đi khỏi tim, tĩnh mạch về tim. Động mạch phổi và tĩnh mạch phổi cho thấy câu của Lan không đúng.', en: 'Arteries leave the heart, veins return to it. The pulmonary artery and veins show that Lan\'s rule fails.' } },
              { text: { vi: 'Lan nói đúng với mọi mạch trong cơ thể', en: 'Lan is right for every vessel in the body' }, feedback: { vi: 'Động mạch phổi chở máu nghèo O₂, nên câu của Lan sai ít nhất ở mạch này.', en: 'The pulmonary artery carries O₂-poor blood, so Lan\'s rule fails at least there.' } },
              { text: { vi: 'Lan nói ngược, động mạch mới chở máu nghèo O₂', en: 'She has it backwards: arteries carry O₂-poor blood' }, feedback: { vi: 'Động mạch chủ chở máu giàu O₂, nên đảo ngược câu của Lan cũng sai. Lượng O₂ không quyết định tên mạch.', en: 'The aorta carries O₂-rich blood, so the reverse rule fails too. Oxygen does not decide the name.' } },
              { text: { vi: 'Lan sai vì máu trong tĩnh mạch màu xanh', en: 'She is wrong because blood in veins is blue' }, feedback: { vi: 'Máu trong tĩnh mạch vẫn màu đỏ, chỉ sẫm hơn. Màu xanh trên sơ đồ chỉ là quy ước.', en: 'Blood in veins is still red, only darker. Blue on diagrams is only a code.' } }
            ],
            explain: { vi: 'Tên động mạch và tĩnh mạch đặt theo chiều máu so với tim. Muốn biết máu giàu hay nghèo O₂, con xem máu vừa đi qua đâu.', en: 'Arteries and veins are named by the direction of flow relative to the heart. To know whether blood is rich or poor in O₂, check where it has just been.' } },

          { id: 'p-cell-jobs', type: 'classify', kind: 'explain',
            prompt: { vi: 'Mỗi việc dưới đây do loại tế bào máu nào làm?', en: 'Which kind of blood cell does each job below?' },
            buckets: [ { id: 'red', label: { vi: 'Hồng cầu', en: 'Red cells' } }, { id: 'white', label: { vi: 'Bạch cầu', en: 'White cells' } }, { id: 'plt', label: { vi: 'Tiểu cầu', en: 'Platelets' } } ],
            items: [
              { text: { vi: 'Chở oxygen từ phổi tới các cơ quan', en: 'Carry oxygen from the lungs to the organs' }, bucket: 'red', feedback: { vi: 'Huyết sắc tố trong hồng cầu gắn với O₂ ở phổi và nhả O₂ ở các cơ quan.', en: 'Haemoglobin in red cells picks up O₂ in the lungs and lets it go in the organs.' } },
              { text: { vi: 'Nuốt vi khuẩn lọt vào vết xước', en: 'Swallow germs that get into a scratch' }, bucket: 'white', feedback: { vi: 'Bạch cầu bảo vệ cơ thể, có loại nuốt và tiêu diệt vi khuẩn.', en: 'White cells defend the body; some kinds swallow and destroy germs.' } },
              { text: { vi: 'Tạo kháng thể chống mầm bệnh', en: 'Make antibodies against germs' }, bucket: 'white', feedback: { vi: 'Có loại bạch cầu tạo kháng thể bám vào mầm bệnh.', en: 'Some white cells make antibodies that stick to germs.' } },
              { text: { vi: 'Giúp máu đông, bịt chỗ đứt tay', en: 'Help blood clot and seal a cut' }, bucket: 'plt', feedback: { vi: 'Tiểu cầu tụ lại ở vết thương, cùng tơ máu tạo cục máu đông.', en: 'Platelets gather at the wound and, with fibre threads, form a clot.' } },
              { text: { vi: 'Hình đĩa lõm hai mặt, không có nhân', en: 'A disc dented on both sides, with no nucleus' }, bucket: 'red', feedback: { vi: 'Hình đĩa lõm giúp hồng cầu có nhiều bề mặt để nhận và nhả khí.', en: 'The dented disc gives a red cell plenty of surface to take in and give off gases.' } }
            ],
            explain: { vi: 'Hồng cầu chở khí, bạch cầu bảo vệ cơ thể, còn tiểu cầu giúp máu đông.', en: 'Red cells carry gases, white cells defend the body, and platelets help blood clot.' } },

          { id: 'p-leaky-valve', type: 'mcq', kind: 'what-if',
            prompt: { vi: 'Nếu van giữa tâm nhĩ trái và tâm thất trái đóng không kín thì khi tâm thất trái co, điều gì xảy ra?', en: 'If the valve between the left atrium and the left ventricle does not shut properly, what happens when the left ventricle squeezes?' },
            options: [
              { text: { vi: 'Một phần máu chảy ngược lên tâm nhĩ trái', en: 'Some blood flows back up into the left atrium' }, correct: true, feedback: { vi: 'Van không kín thì máu đi theo hai lối, vừa ra động mạch chủ vừa chảy ngược lên tâm nhĩ. Tim phải làm việc vất vả hơn để đưa đủ máu đi.', en: 'With a leaky valve, blood has two ways out: into the aorta and back into the atrium. The heart must work harder to send out enough blood.' } },
              { text: { vi: 'Máu trộn với máu nửa phải của tim', en: 'Blood mixes with blood in the right half' }, feedback: { vi: 'Van này nằm giữa hai ngăn của nửa trái. Nửa phải ngăn cách bởi vách ngăn, không liên quan tới van này.', en: 'This valve sits between two chambers of the left half. The right half is behind the septum and not affected by it.' } },
              { text: { vi: 'Không sao cả, vì máu vẫn đi khắp người', en: 'Nothing, since blood still gets round the body' }, feedback: { vi: 'Van tim giữ máu đi một chiều. Van hở thì một phần máu đi sai chiều, mỗi nhịp tim bơm đi ít máu hơn.', en: 'Valves keep blood moving one way. A leaky valve lets some go the wrong way, so each beat sends out less.' } },
              { text: { vi: 'Máu chảy thẳng xuống động mạch phổi', en: 'Blood flows straight into the pulmonary artery' }, feedback: { vi: 'Động mạch phổi nối với tâm thất phải, không nối với tâm thất trái. Máu chỉ có thể chảy ngược lên tâm nhĩ trái.', en: 'The pulmonary artery leaves the right ventricle, not the left. The only wrong way here is back into the left atrium.' } }
            ],
            explain: { vi: 'Van tim là cửa một chiều, mở khi máu đi đúng chiều và đóng lại khi máu chảy ngược.', en: 'Heart valves are one-way doors: open for blood going the right way, shut against blood going back.' } },

          { id: 'p-narrow', type: 'mcq', kind: 'what-if',
            figure: { svg: picNarrow, alt: { vi: 'Hình minh hoạ hai đoạn động mạch: phía trên thông thoáng máu chảy đều; phía dưới bị hẹp lòng nên dòng máu qua rất ít.', en: 'Diagram of two artery sections: top is clear with steady blood flow; bottom is narrowed inside, restricting flow.' } },
            prompt: { vi: 'Nếu một đoạn động mạch bị hẹp lòng đi nhiều, dòng máu chảy qua chỗ đó và hoạt động của tim thay đổi thế nào?', en: 'If a section of an artery becomes much narrower inside, how do blood flow through it and heart workload change?' },
            options: [
              { text: { vi: 'Máu chảy qua ít hơn, tim phải bóp mạnh hơn và dễ thiếu oxygen', en: 'Less blood gets through, the heart pumps harder and tissues risk low oxygen' }, correct: true,
                feedback: { vi: 'Lòng mạch hẹp cản dòng máu nên lượng máu chở O₂ tới tế bào phía sau giảm, đồng thời tim phải tăng lực đẩy để máu qua chỗ hẹp.', en: 'A narrow vessel resists flow, cutting oxygen delivery to cells beyond it while forcing the heart to pump harder.' } },
              { text: { vi: 'Máu chảy qua nhiều hơn và tim được nghỉ ngơi nhẹ nhàng hơn', en: 'More blood flows through and the heart gets to rest more easily' },
                feedback: { vi: 'Lòng mạch hẹp giống ống nước bị bóp nhỏ: lưu lượng giảm đi và chiếc bơm (tim) phải làm việc vất vả hơn chứ không nhẹ hơn.', en: 'A narrow vessel acts like a pinched pipe: flow drops and the pump (heart) must work harder, not easier.' } },
              { text: { vi: 'Không ảnh hưởng gì vì tế bào lấy oxygen thẳng từ phổi, không cần máu', en: 'No effect, because cells absorb oxygen straight from lungs without blood' },
                feedback: { vi: 'Tế bào trong cơ thể không nhận khí trực tiếp từ phổi mà luôn cần máu giàu O₂ chảy qua hệ động mạch đưa tới.', en: 'Body cells cannot take air directly from lungs; they rely on oxygen-rich blood flowing through arteries.' } }
            ],
            explain: { vi: 'Khi một đoạn động mạch bị hẹp lòng, máu qua khó hơn, tim phải bóp mạnh hơn và các tế bào phía sau dễ thiếu O₂.', en: 'When an artery narrows inside, blood passes with greater resistance, the heart pumps harder, and cells downstream risk low O₂.' } },

          { id: 'p-thick-wall', type: 'mcq', kind: 'explain',
            prompt: { vi: 'Vì sao thành tâm thất trái dày hơn hẳn thành tâm thất phải?', en: 'Why is the wall of the left ventricle much thicker than that of the right ventricle?' },
            options: [
              { text: { vi: 'Vì phải bơm máu đi khắp cơ thể', en: 'It must pump blood round the whole body' }, correct: true, feedback: { vi: 'Đường đi khắp cơ thể dài hơn nhiều so với đường lên phổi, nên tâm thất trái cần cơ khoẻ hơn để đẩy máu.', en: 'The route round the body is far longer than the trip to the lungs, so the left ventricle needs stronger muscle.' } },
              { text: { vi: 'Vì tâm thất trái chứa máu giàu oxygen, nặng hơn', en: 'It holds O₂-rich blood, which is heavier' }, feedback: { vi: 'Thành tim dày hay mỏng không phụ thuộc lượng O₂ trong máu, mà tuỳ xem tâm thất phải đẩy máu đi xa hay gần.', en: 'Wall thickness has nothing to do with oxygen in the blood. It depends on how far the ventricle must push the blood.' } },
              { text: { vi: 'Vì tâm thất trái nhận máu từ các cơ quan về', en: 'It takes in blood coming back from the organs' }, feedback: { vi: 'Máu từ các cơ quan về tâm nhĩ phải, không về tâm thất trái. Tâm thất trái là nơi bắt đầu vòng lớn.', en: 'Blood from the organs returns to the right atrium, not the left ventricle, which starts the systemic loop.' } }
            ],
            explain: { vi: 'Ngăn nào phải đẩy máu đi xa hơn thì cần thành cơ dày hơn. Tâm nhĩ chỉ đẩy máu xuống tâm thất ngay dưới nên thành mỏng nhất.', en: 'A chamber that pushes blood further needs a thicker wall. Atria only push blood into the ventricle just below, so their walls are thinnest.' } },

          { id: 'p-heart-passes', type: 'numeric', kind: 'compute',
            prompt: { vi: 'Một hồng cầu đi hết vòng tuần hoàn nhỏ rồi hết vòng tuần hoàn lớn, về lại chỗ cũ. Hồng cầu ấy đã vào tim mấy lần?', en: 'A red cell goes round the pulmonary loop and then the systemic loop, back to where it started. How many times did it enter the heart?' },
            answer: 2, tolerance: 0, unit: { vi: 'lần', en: 'times' },
            commonErrors: [
              { value: 1, feedback: { vi: 'Con mới đếm một lần. Sau phổi, máu về tâm nhĩ trái; sau các cơ quan, máu lại về tâm nhĩ phải.', en: 'You counted only one. After the lungs blood returns to the left atrium; after the organs, to the right atrium.' } },
              { value: 4, feedback: { vi: 'Con đang đếm số ngăn tim. Mỗi lần vào tim, máu đi qua một tâm nhĩ và một tâm thất cùng bên.', en: 'You counted chambers. Each time it enters the heart, blood passes one atrium and one ventricle on the same side.' } }
            ],
            wrongFeedback: { vi: 'Con đếm những chỗ máu quay về tim: sau phổi một lần, sau các cơ quan một lần nữa.', en: 'Count the times blood returns to the heart: once after the lungs, once after the organs.' },
            explain: { vi: 'Hai vòng nối nhau ở tim, nên mỗi lượt đầy đủ máu qua tim 2 lần: một lần ở nửa trái, một lần ở nửa phải.', en: 'The two loops meet at the heart, so in each full trip blood passes the heart twice: once in the left half, once in the right.' } }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: { vi: 'Hệ tuần hoàn làm việc mọi lúc, kể cả khi con ngủ. Con có thể cảm nhận nhịp đập ấy ngay ở cổ tay mình.', en: 'Your circulation works all the time, even while you sleep. You can feel it right at your wrist.' },
        figure: { svg: picPulse, alt: { vi: 'Hai ngón tay đặt nhẹ lên cổ tay, phía ngón cái, để bắt mạch. Bên trên là đường nhịp đập.', en: 'Two fingers resting lightly on the wrist, on the thumb side, to feel the pulse. Above, a pulse line.' } },
        questions: [
          { id: 'a-run-pulse', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Chạy xong một vòng sân, con thấy tim đập nhanh hơn hẳn. Vì sao?', en: 'After running round the yard, your heart beats much faster. Why?' },
            options: [
              { text: { vi: 'Cơ cần nhiều O₂ hơn nên máu phải chảy nhanh hơn', en: 'Muscles need more O₂, so blood must flow faster' }, correct: true, feedback: { vi: 'Cơ làm việc nhiều thì dùng nhiều O₂ và thải nhiều CO₂. Tim đập nhanh để đưa máu giàu O₂ tới cơ và mang CO₂ đi nhanh hơn.', en: 'Hard-working muscles use more O₂ and make more CO₂. The heart speeds up to bring O₂-rich blood faster and carry CO₂ away.' } },
              { text: { vi: 'Tim bị mệt nên đập loạn, chưa ổn định', en: 'The heart is tired, so it beats wildly' }, feedback: { vi: 'Tim đập nhanh khi chạy là đáp ứng bình thường, có lợi cho cơ. Nghỉ một lúc thì nhịp tim chậm dần lại.', en: 'A faster beat when running is a normal, useful response. After a rest it slows down again.' } },
              { text: { vi: 'Chạy làm máu nóng lên nên chảy nhanh', en: 'Running heats the blood, so it flows faster' }, feedback: { vi: 'Máu chảy nhanh hơn là do tim co nhanh và mạnh hơn, chứ không phải do máu nóng. Tim làm vậy vì cơ đang cần nhiều O₂.', en: 'Blood moves faster because the heart beats faster and harder, not because it is warm. The heart does it because the muscles need O₂.' } },
              { text: { vi: 'Phổi cần thêm máu nên tim bơm hết lên phổi', en: 'The lungs need extra blood, so it all goes there' }, feedback: { vi: 'Máu vẫn đi đủ hai vòng như cũ, chỉ nhanh hơn thôi. Nơi cần thêm O₂ là cơ chân đang chạy.', en: 'Blood still goes round both loops, only faster. What needs extra O₂ is the running leg muscles.' } }
            ],
            explain: { vi: 'Nhịp tim tăng hay giảm theo nhu cầu O₂ của cơ thể. Vận động thì nhịp tim tăng, còn nghỉ ngơi thì nhịp tim giảm.', en: 'The heart rate rises and falls with the body\'s need for O₂: up during exercise, down at rest.' } },

          { id: 'a-artery-wall', type: 'mcq', kind: 'connect',
            prompt: { vi: 'Ở bài áp suất, con đã học áp suất là độ lớn của lực ép trên một đơn vị diện tích. Huyết áp là áp suất máu ép lên thành mạch. Vì sao thành động mạch dày hơn thành tĩnh mạch?', en: 'In the pressure lesson you learned that pressure is the force pressing on each unit of area. Blood pressure is blood pressing on vessel walls. Why are artery walls thicker than vein walls?' },
            options: [
              { text: { vi: 'Máu trong động mạch có áp suất cao hơn', en: 'Blood in arteries is at higher pressure' }, correct: true, feedback: { vi: 'Tâm thất co đẩy máu vào động mạch với áp suất lớn. Thành dày, đàn hồi giúp động mạch chịu được và không bị phình ra.', en: 'The ventricles push blood into arteries at high pressure. Thick, stretchy walls let arteries bear it without bulging.' } },
              { text: { vi: 'Máu trong động mạch nặng hơn máu tĩnh mạch', en: 'Artery blood weighs more than vein blood' }, feedback: { vi: 'Máu ở hai loại mạch nặng gần như nhau. Điều khác nhau là áp suất do tim tạo ra.', en: 'Blood in both weighs about the same. What differs is the pressure the heart creates.' } },
              { text: { vi: 'Động mạch nằm sâu nên cần lớp vỏ cứng', en: 'Arteries lie deep, so they need a hard shell' }, feedback: { vi: 'Nằm sâu hay nông không quyết định độ dày thành mạch. Thành động mạch dày để chịu áp suất máu.', en: 'Depth does not decide wall thickness. Artery walls are thick to stand up to blood pressure.' } }
            ],
            explain: { vi: 'Càng xa tim, áp suất máu càng giảm: cao nhất ở động mạch, thấp hơn ở mao mạch, thấp nhất ở tĩnh mạch. Vì thế tĩnh mạch cần van và sức ép của cơ để đưa máu về tim.', en: 'Blood pressure falls with distance from the heart: highest in arteries, lower in capillaries, lowest in veins. That is why veins need valves and muscle squeezes to get blood home.' } },

          { id: 'a-pus', type: 'mcq', kind: 'real-world',
            prompt: { vi: 'Đầu gối bị xước, vài hôm sau chỗ đó hơi sưng và có chút mủ trắng. Mủ trắng ấy chủ yếu là gì?', en: 'You scrape your knee, and a few days later it is a little swollen with some white pus. What is that pus mainly made of?' },
            options: [
              { text: { vi: 'Xác bạch cầu đã chết khi chống vi khuẩn', en: 'Dead white cells that fought the germs' }, correct: true, feedback: { vi: 'Bạch cầu kéo tới vết xước để tiêu diệt vi khuẩn. Nhiều bạch cầu chết lại cùng vi khuẩn, tạo thành mủ.', en: 'White cells rush to the scrape to destroy germs. Many die along with the germs, and together they make pus.' } },
              { text: { vi: 'Tiểu cầu đang làm máu đông lại', en: 'Platelets making the blood clot' }, feedback: { vi: 'Tiểu cầu làm máu đông ngay lúc mới bị xước. Mủ xuất hiện sau vài ngày, khi có cuộc chiến với vi khuẩn.', en: 'Platelets clot blood right after the scrape. Pus appears days later, from the fight with germs.' } },
              { text: { vi: 'Hồng cầu đã mất hết màu đỏ', en: 'Red cells that have lost their colour' }, feedback: { vi: 'Hồng cầu không biến thành mủ trắng. Việc của hồng cầu là chở khí, không phải chống vi khuẩn.', en: 'Red cells do not turn into white pus. Their job is carrying gases, not fighting germs.' } }
            ],
            explain: { vi: 'Sưng nhẹ và có mủ cho thấy bạch cầu đang bảo vệ cơ thể. Con nhớ rửa sạch vết xước. Nếu sưng to, rất đau hoặc bị sốt, con báo bố mẹ để đi khám.', en: 'Slight swelling and pus show white cells defending the body. Keep the scrape clean. If it gets very swollen, very painful or you get a fever, tell a parent so you can see a doctor.' } },

          { id: 'a-heart-habits', type: 'multi', kind: 'real-world',
            prompt: { vi: 'Những thói quen nào giúp tim và mạch máu khoẻ?', en: 'Which habits help keep the heart and blood vessels healthy?' },
            options: [
              { text: { vi: 'Chạy, nhảy dây, đạp xe đều đặn', en: 'Running, skipping or cycling regularly' }, correct: true, feedback: { vi: 'Vận động đều làm cơ tim khoẻ, mỗi nhịp bơm được nhiều máu hơn.', en: 'Regular exercise strengthens the heart muscle so each beat pumps more.' } },
              { text: { vi: 'Ăn nhạt, ít đồ chiên rán nhiều mỡ', en: 'Eating less salt and fewer greasy fried foods' }, correct: true, feedback: { vi: 'Ít muối giúp tránh tăng huyết áp, ít mỡ giúp tránh mỡ bám thành động mạch.', en: 'Less salt helps avoid high blood pressure; less fat helps stop fat building up in arteries.' } },
              { text: { vi: 'Tránh xa khói thuốc lá', en: 'Staying away from tobacco smoke' }, correct: true, feedback: { vi: 'Khói thuốc lá làm hại thành mạch máu và tim.', en: 'Tobacco smoke damages blood vessel walls and the heart.' } },
              { text: { vi: 'Ngồi xem điện thoại cả ngày cho tim được nghỉ', en: 'Sitting with a phone all day to rest the heart' }, feedback: { vi: 'Tim không cần "nghỉ" kiểu đó. Ít vận động lâu ngày lại làm tim yếu đi.', en: 'The heart does not need that kind of rest. Too little movement over time makes it weaker.' } },
              { text: { vi: 'Uống nhiều nước ngọt có ga thay nước lọc', en: 'Drinking lots of fizzy sweet drinks instead of water' }, feedback: { vi: 'Nước ngọt nhiều đường dễ gây béo phì, không tốt cho tim mạch. Nước lọc tốt hơn.', en: 'Sugary drinks make weight gain easy, which is bad for the heart. Water is better.' } }
            ],
            explain: { vi: 'Tim khoẻ nhờ vận động đều, ăn nhạt, ít mỡ, nhiều rau quả, và tránh khói thuốc lá.', en: 'A healthy heart comes from regular exercise, less salt and fat, plenty of vegetables and fruit, and no tobacco smoke.' } },

          { id: 'a-breath-link', type: 'mcq', kind: 'connect',
            figure: { svg: picCircBreath, alt: { vi: 'Sơ đồ nối hai chiều giữa phổi, tim và tế bào: mũi tên đỏ đưa O₂ từ phổi qua tim tới tế bào; mũi tên xanh tím đưa CO₂ từ tế bào qua tim về phổi.', en: 'Two-way bridge between lungs, heart and cells: a red arrow carries O₂ from lungs through the heart to cells; a blue-violet arrow carries CO₂ from cells through the heart back to lungs.' } },
            prompt: { vi: 'Nhìn sơ đồ hai chiều nối hô hấp và tuần hoàn. Vì sao tế bào cần cả phổi lẫn tim để nhận O₂ và thải CO₂?', en: 'Look at the two-way diagram linking breathing and circulation. Why do cells need both lungs and heart for O₂ and CO₂?' },
            options: [
              { text: { vi: 'Phổi trao đổi khí, còn tim bơm máu chở khí hai chiều', en: 'Lungs swap gases; the heart pumps blood both ways' }, correct: true, feedback: { vi: 'Phổi nạp O₂ và thải CO₂ cho máu; tim bơm máu chở O₂ tới tế bào và mang CO₂ từ tế bào trở về phổi.', en: 'The lungs load O₂ and clear CO₂; the heart pumps blood carrying O₂ to cells and CO₂ back to the lungs.' } },
              { text: { vi: 'Tim tạo ra khí O₂ mới rồi gửi lên phổi để tích trữ', en: 'The heart makes fresh O₂ and stores it in the lungs' }, feedback: { vi: 'Tim chỉ là máy bơm đẩy máu, không tạo O₂. O₂ được lấy từ không khí ở phổi.', en: 'The heart only pumps blood and makes no O₂. O₂ enters from the air in the lungs.' } },
              { text: { vi: 'Phổi tự bơm không khí thẳng theo mạch máu tới tế bào', en: 'The lungs pump air straight through blood vessels to cells' }, feedback: { vi: 'Không khí chỉ vào tới phế nang. Từ đó O₂ vào máu và nhờ tim bơm đi mới tới được tế bào.', en: 'Air stops at the alveoli. From there O₂ enters the blood and is pumped by the heart to the cells.' } }
            ],
            explain: { vi: 'Hệ hô hấp và hệ tuần hoàn nối chặt với nhau: phổi trao đổi khí với không khí, còn máu tuần hoàn vận chuyển O₂ và CO₂ hai chiều.', en: 'Breathing and circulation work together: lungs exchange gases with air, and circulating blood transports O₂ and CO₂ both ways.' } }
        ],
        mission: { vi: 'Con ngồi yên 2 phút, rồi đặt hai ngón tay (không dùng ngón cái) lên cổ tay phía ngón cái để bắt mạch. Nhờ bố mẹ bấm giờ, đếm số nhịp trong 1 phút. Sau đó nhảy tại chỗ 1 phút và đếm lại ngay. Con ghi hai số, so sánh và giải thích vì sao khác nhau.', en: 'Sit still for 2 minutes, then put two fingers (not your thumb) on your wrist, on the thumb side, to feel your pulse. Ask a parent to time 1 minute while you count the beats. Then jump on the spot for 1 minute and count again straight away. Write both numbers, compare them and explain the difference.' }
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'circ-blood-parts', front: { vi: 'Máu gồm những thành phần nào?', en: 'What is blood made of?' },
            back: { vi: 'Huyết tương (khoảng 55%) và các tế bào máu (khoảng 45%): hồng cầu, bạch cầu, tiểu cầu.', en: 'Plasma (about 55%) and blood cells (about 45%): red cells, white cells and platelets.' },
            figure: { svg: picTube, alt: { vi: 'Ống máu: huyết tương ở trên, tế bào máu ở dưới.', en: 'Blood tube: plasma on top, blood cells below.' } } },
          { id: 'circ-cell-jobs', front: { vi: 'Hồng cầu, bạch cầu, tiểu cầu mỗi loại làm việc gì?', en: 'What job does each of red cells, white cells and platelets do?' },
            back: { vi: 'Hồng cầu chở O₂ và CO₂. Bạch cầu bảo vệ cơ thể. Tiểu cầu giúp máu đông.', en: 'Red cells carry O₂ and CO₂. White cells defend the body. Platelets help blood clot.' } },
          { id: 'circ-heart-sides', front: { vi: 'Nhìn hình tim từ phía trước, bên trái hình là nửa nào của tim? Nửa đó chứa máu gì?', en: 'Looking at a heart from the front, which half is on the left of the picture? What blood does it hold?' },
            back: { vi: 'Đó là nửa phải của tim (tâm nhĩ phải, tâm thất phải), chứa máu nghèo O₂.', en: 'It is the right half (right atrium, right ventricle), which holds O₂-poor blood.' },
            figure: { svg: picHalves, alt: { vi: 'Tim nhìn từ phía trước: nửa phải xanh tím, nửa trái đỏ.', en: 'Heart from the front: right half blue-violet, left half red.' } } },
          { id: 'circ-valves', front: { vi: 'Van tim có tác dụng gì?', en: 'What do heart valves do?' },
            back: { vi: 'Van tim chỉ mở một chiều, giữ cho máu đi từ tâm nhĩ xuống tâm thất rồi ra động mạch, không chảy ngược.', en: 'Valves open one way only, so blood goes atrium → ventricle → artery and never flows back.' } },
          { id: 'circ-two-loops', front: { vi: 'Kể đường đi của máu trong vòng tuần hoàn nhỏ và vòng tuần hoàn lớn.', en: 'Give the path of blood in the pulmonary and the systemic circulation.' },
            back: { vi: 'Vòng nhỏ: tâm thất phải → động mạch phổi → phổi → tĩnh mạch phổi → tâm nhĩ trái. Vòng lớn: tâm thất trái → động mạch chủ → các cơ quan → tĩnh mạch chủ → tâm nhĩ phải.', en: 'Pulmonary: right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium. Systemic: left ventricle → aorta → organs → vena cava → right atrium.' },
            figure: { svg: picEight, alt: { vi: 'Sơ đồ hai vòng tuần hoàn hình số 8.', en: 'Figure-8 diagram of the two circulations.' } } },
          { id: 'circ-pa-myth', front: { vi: 'Có phải động mạch nào cũng chứa máu giàu oxygen không? Vì sao?', en: 'Does every artery carry O₂-rich blood? Why?' },
            back: { vi: 'Không. Động mạch phổi chở máu nghèo O₂ lên phổi. Động mạch là mạch đi khỏi tim, không phải mạch giàu O₂.', en: 'No. The pulmonary artery carries O₂-poor blood to the lungs. An artery leaves the heart; it is not defined by oxygen.' } },
          { id: 'circ-vein-colour', front: { vi: 'Gân xanh ở cổ tay có nghĩa là máu trong đó màu xanh không?', en: 'Do the blue veins on your wrist mean the blood in them is blue?' },
            back: { vi: 'Không. Máu luôn màu đỏ, trong tĩnh mạch chỉ đỏ sẫm hơn. Gân trông xanh vì ta nhìn qua da.', en: 'No. Blood is always red; in veins it is just darker. Veins look blue because we see them through skin.' } },
          { id: 'circ-capillary', front: { vi: 'Vì sao trao đổi khí và chất dinh dưỡng xảy ra ở mao mạch, không ở động mạch?', en: 'Why does exchange of gases and nutrients happen in capillaries, not arteries?' },
            back: { vi: 'Thành mao mạch chỉ một lớp tế bào, rất mỏng, và nằm sát từng tế bào cơ thể. Thành động mạch quá dày.', en: 'A capillary wall is one cell thick and lies right next to the body cells. Artery walls are far too thick.' } },
          { id: 'circ-blood-groups', front: { vi: 'Vì sao trước khi truyền máu phải xét nghiệm nhóm máu?', en: 'Why must blood groups be tested before a transfusion?' },
            back: { vi: 'Truyền sai nhóm máu, hồng cầu của người cho có thể bị kết dính trong máu người nhận, rất nguy hiểm. Hệ nhóm máu ABO có bốn nhóm: A, B, AB, O.', en: 'With the wrong group, the donor\'s red cells can clump together in the patient\'s blood, which is very dangerous. The ABO system has four groups: A, B, AB and O.' } },
          { id: 'circ-pressure-link', front: { vi: 'Bài áp suất giúp con hiểu gì về động mạch?', en: 'What does the pressure lesson tell you about arteries?' },
            back: { vi: 'Tim đẩy máu vào động mạch với áp suất lớn, nên thành động mạch dày và đàn hồi. Càng xa tim, huyết áp càng giảm.', en: 'The heart pushes blood into arteries at high pressure, so their walls are thick and stretchy. Blood pressure falls further from the heart.' } }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-circulation", [
 {
  "q": "a-run-pulse",
  "img": "student-jogging-schoolyard",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam đang chạy bộ quanh sân trường rộng có nhiều cây xanh trong giờ thể dục.",
   "en": "A smiling Vietnamese middle school student jogging around a wide sunny schoolyard lined with green trees during gym class."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
