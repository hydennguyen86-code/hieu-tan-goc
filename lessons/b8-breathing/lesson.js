/* [Opus] b8-breathing - The human respiratory system (Science 8, Chapter VII). Original text and figures.
 * The chest, bell jar, gas-exchange and inhaled/exhaled-air drawings come from the lab's own model
 * (lessons/b8-breathing/widgets.js, model.draw), so pictures and lab match.
 * Science kept in the pictures:
 *   - air path top to bottom: nose -> pharynx -> larynx -> trachea -> two bronchi -> alveoli in the two lungs;
 *   - breathing in: the diaphragm contracts and moves DOWN, the ribs lift, the chest and lungs get bigger, air flows IN;
 *     breathing out: the muscles relax, the diaphragm rises, air flows OUT; the lungs have no muscle of their own;
 *   - in the alveolus O2 goes alveolus -> blood and CO2 blood -> alveolus; at the cells O2 goes blood -> cell and CO2 cell -> blood,
 *     always from the side with more dots to the side with fewer (dot counts in model.SITES);
 *   - exhaled air has less O2 (but still a lot), more CO2 and more water vapour (bar lengths in model.AIR_MIX, no number shown);
 *   - blood colours as in b8-circulation: red = rich in O2, purple = low in O2.
 * Classes for tests (besides those listed in widgets.js): <circle class="gas gas-O2" data-where="left|right"> in the diffusion
 *   picture (8 left, 3 right), <g class="organ" data-organ="..." data-y> in the airway picture (top to bottom order).
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-breathing/chest-lab'].model, D = M.draw, C = M.colors;
  var INK = '#1e293b', MUTED = '#64748b', AIR = C.air, O2C = C.o2, CO2C = C.co2, RICH = C.rich, POOR = C.poor,
    LUNG = C.lung, LUNG_EDGE = C.lungEdge, DIA = C.diaphragm, SKIN = C.skin, SKIN_EDGE = C.skinEdge, TUBE = C.tube, TUBE_EDGE = C.tubeEdge,
    GREEN = '#15803d', RED = '#dc2626', PINK = '#fecdd3', PINK_EDGE = '#e11d48', MUCUS = '#d9f99d', MUCUS_EDGE = '#65a30d', DUST = '#92400e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 220;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 18, weight: 700, fill: color || INK, anchor: anchor }); }
  function halo(s) { return '<g stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">' + s + '</g>'; }
  function at(x, y, k, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + inner + '</g>'; }
  function ln(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function lead(x1, y1, x2, y2) { return ln('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, '#94a3b8', 2); }
  function dust(x, y) { return '<circle class="dust" cx="' + x + '" cy="' + y + '" r="4" fill="' + DUST + '"/>'; }
  function box(x, y, w, h, stroke, fill) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="' + (fill || '#fff') + '" stroke="' + stroke + '" stroke-width="2.5"/>'; }
  function tube2(d, w) { return ln(d, TUBE_EDGE, w + 6) + ln(d, TUBE, w); }
  function rings(x1, x2, y1, y2, step) { var s = ''; for (var y = y1; y <= y2; y += step) s += ln('M' + x1 + ',' + y + ' L' + x2 + ',' + y, TUBE_EDGE, 2); return s; }

  /* ---------------- the whole airway, front view (frame 400 x 400) ---------------- */
  function airway(o) {
    o = o || {};
    var s = '';
    s += '<path d="M40,404 L40,228 Q40,186 100,182 L300,182 Q360,186 360,228 L360,404 Z" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
    s += '<rect x="176" y="100" width="48" height="86" fill="' + SKIN + '"/>' + ln('M176,104 L176,183 M224,104 L224,183', SKIN_EDGE, 3);
    s += '<circle cx="200" cy="64" r="50" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>' +
      '<circle cx="182" cy="48" r="4" fill="' + INK + '"/><circle cx="218" cy="48" r="4" fill="' + INK + '"/>';
    /* the two lungs and the diaphragm under them */
    s += '<path class="lung" d="M158,218 C120,222 104,280 106,356 Q146,344 186,338 L186,262 Q184,226 158,218 Z" fill="' + LUNG + '" stroke="' + LUNG_EDGE + '" stroke-width="3"/>' +
      '<path class="lung" d="M242,218 C280,222 296,280 294,356 Q254,344 214,338 L214,262 Q216,226 242,218 Z" fill="' + LUNG + '" stroke="' + LUNG_EDGE + '" stroke-width="3"/>';
    s += ln('M92,368 Q200,320 308,368', DIA, 7);
    /* nasal cavity and pharynx (pink: air and food share them) */
    s += '<g class="organ" data-organ="pharynx" data-y="120"><rect x="191" y="84" width="18" height="70" fill="' + PINK + '" stroke="' + PINK_EDGE + '" stroke-width="2"/></g>';
    s += '<g class="organ" data-organ="nose" data-y="72"><ellipse cx="200" cy="72" rx="15" ry="16" fill="' + PINK + '" stroke="' + PINK_EDGE + '" stroke-width="2"/>' +
      ln('M200,56 L190,84 Q200,90 210,84 Z', SKIN_EDGE, 3) + '</g>';
    s += ln('M184,102 Q200,110 216,102', '#be123c', 3);
    /* larynx, trachea with rings, bronchi into the lungs */
    s += '<g class="organ" data-organ="larynx" data-y="164"><path d="M186,152 L214,152 L210,176 L190,176 Z" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/></g>';
    s += '<g class="organ" data-organ="trachea" data-y="209"><rect x="192" y="176" width="16" height="66" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>' + rings(192, 208, 186, 236, 9) + '</g>';
    s += '<g class="organ" data-organ="bronchi" data-y="262">' + tube2('M200,242 L170,272 M200,242 L230,272', 8) + '</g>';
    s += '<g class="organ" data-organ="alveoli" data-y="320">' + ln('M170,272 L150,304 M170,272 L172,326 M150,304 L128,326 M150,304 L148,336 M230,272 L250,304 M230,272 L228,326 M250,304 L272,326 M250,304 L252,336', TUBE_EDGE, 3, ' opacity="0.7"');
    [[128, 326], [148, 336], [172, 326], [272, 326], [252, 336], [228, 326]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2"/>';
    });
    s += '</g>';
    if (o.air !== false) {
      s += arrow(140, 112, 188, 92, AIR, 4) + arrow(200, 108, 200, 146, AIR, 4) + arrow(200, 186, 200, 232, AIR, 4) +
        arrow(194, 252, 178, 268, AIR, 4) + arrow(206, 252, 222, 268, AIR, 4);
    }
    if (o.labels !== false) {
      s += lab(126, 64, 'mũi', 'nose', PINK_EDGE, 18, 'end') + lead(130, 60, 184, 70) +
        lab(126, 160, 'thanh quản', 'larynx', TUBE_EDGE, 18, 'end') + lead(130, 156, 186, 162) +
        lab(100, 204, 'phế quản', 'bronchi', TUBE_EDGE, 18, 'end') + lead(104, 200, 176, 262) +
        lab(274, 124, 'họng', 'pharynx', PINK_EDGE, 18, 'start') + lead(270, 120, 210, 122) +
        lab(274, 196, 'khí quản', 'trachea', TUBE_EDGE, 18, 'start') + lead(270, 192, 209, 206) +
        lab(304, 296, 'phổi', 'lungs', LUNG_EDGE, 18, 'start');
    }
    return s;
  }
  var picAirway = pic(airway(), 400);

  /* ---------------- hook ---------------- */
  var picHook = pic(
    '<circle cx="78" cy="104" r="46" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/><circle cx="94" cy="90" r="4.5" fill="' + INK + '"/>' +
    '<ellipse cx="122" cy="114" rx="6" ry="5" fill="#be123c"/>' +
    arrow(134, 108, 188, 102, AIR, 4) + arrow(134, 122, 184, 128, AIR, 4) +
    '<ellipse cx="292" cy="104" rx="88" ry="74" fill="' + TUBE + '" stroke="' + AIR + '" stroke-width="3"/><path d="M206,104 L194,94 L194,114 Z" fill="' + AIR + '"/>' +
    T(262, 92, 'O₂ ?', 'O₂ ?', { size: 30, weight: 800, fill: O2C }) + T(320, 140, 'CO₂ ?', 'CO₂ ?', { size: 30, weight: 800, fill: CO2C }) +
    lab(200, 204, 'Hơi thở ra có những khí gì?', 'Which gases are in a breath out?', INK, 18), 230);

  /* ---------------- why: chain 1, the path of the air ---------------- */
  var picNose = (function () {
    var s = '<rect x="20" y="56" width="360" height="26" fill="' + PINK + '"/><rect x="20" y="146" width="360" height="26" fill="' + PINK + '"/>' +
      '<rect x="20" y="82" width="360" height="9" fill="' + MUCUS + '" stroke="' + MUCUS_EDGE + '" stroke-width="1.5"/>' +
      '<rect x="20" y="137" width="360" height="9" fill="' + MUCUS + '" stroke="' + MUCUS_EDGE + '" stroke-width="1.5"/>';
    var wave = function (y) { var d = 'M110,' + y; for (var x = 110; x < 360; x += 22) d += ' q5.5,-6 11,0 t11,0'; return ln(d, RED, 2.5); };
    s += wave(69) + wave(159);
    for (var x = 26; x <= 96; x += 14) s += ln('M' + x + ',91 L' + (x + 8) + ',110', '#57534e', 2.5) + ln('M' + x + ',137 L' + (x + 8) + ',118', '#57534e', 2.5);
    s += arrow(24, 114, 372, 114, AIR, 6);
    [[44, 104], [70, 100], [58, 126], [88, 124], [132, 89], [176, 140], [222, 88], [262, 141], [304, 90]].forEach(function (p) { s += dust(p[0], p[1]); });
    s += lab(84, 28, 'bụi, lạnh, khô', 'dusty, cold, dry', MUTED, 18) + lab(318, 28, 'sạch, ấm, ẩm', 'clean, warm, moist', AIR, 18);
    s += ln('M62,176 L62,186', '#94a3b8', 2) + ln('M200,150 L200,186', '#94a3b8', 2) + ln('M330,166 L330,186', '#94a3b8', 2);
    s += lab(62, 204, 'lông mũi', 'nose hairs', '#57534e', 18) + lab(200, 204, 'chất nhầy', 'mucus', MUCUS_EDGE, 18) + lab(330, 204, 'mao mạch', 'capillaries', RED, 18);
    return pic(s, 236);
  })();

  var picThroat = pic(
    '<rect x="150" y="8" width="100" height="102" fill="' + PINK + '"/>' + ln('M150,8 L150,110 M250,8 L250,110', PINK_EDGE, 2.5) +
    '<rect x="150" y="110" width="40" height="134" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>' + rings(150, 190, 130, 236, 12) +
    '<rect x="190" y="110" width="20" height="134" fill="' + SKIN + '"/>' +
    '<rect x="210" y="110" width="40" height="134" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    ln('M150,112 Q150,86 162,66', '#be123c', 4, ' stroke-dasharray="5 6" opacity="0.5"') + arrow(170, 74, 186, 96, '#be123c', 3) +
    ln('M148,112 Q170,96 194,104', '#be123c', 7) +
    arrow(212, 22, 224, 116, '#a16207', 4) + '<circle cx="230" cy="140" r="13" fill="#a16207"/>' + arrow(230, 160, 230, 214, '#a16207', 5) +
    lab(76, 30, 'Khi nuốt', 'When you swallow', INK, 18) +
    lab(76, 92, 'nắp thanh quản', 'epiglottis', '#be123c', 18) + lead(130, 106, 160, 104) +
    lab(76, 186, 'khí quản', 'trachea', TUBE_EDGE, 18) + lead(118, 182, 150, 182) +
    lab(330, 52, 'họng', 'pharynx', PINK_EDGE, 18) + lead(304, 48, 250, 48) +
    lab(330, 132, 'thức ăn', 'food', '#a16207', 18) + lead(288, 128, 244, 136) +
    lab(330, 206, 'thực quản', 'oesophagus', '#b45309', 18) + lead(282, 202, 250, 202), 256);

  var picTrachea = (function () {
    var s = '<rect x="56" y="10" width="40" height="140" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>';
    for (var y = 18; y <= 140; y += 14) s += '<rect x="56" y="' + y + '" width="40" height="7" fill="#bae6fd" stroke="' + TUBE_EDGE + '" stroke-width="1.5"/>';
    s += tube2('M76,150 L44,192 M76,150 L108,192', 12);
    s += ln('M96,60 L180,14 M96,100 L180,214', '#94a3b8', 2, ' stroke-dasharray="5 5"');
    s += box(180, 10, 212, 204, '#94a3b8');
    s += '<rect x="290" y="18" width="36" height="188" fill="' + MUCUS + '" stroke="' + MUCUS_EDGE + '" stroke-width="2"/>';
    for (var c = 0; c < 5; c++) s += '<rect x="340" y="' + (22 + c * 37) + '" width="44" height="35" rx="6" fill="' + PINK + '" stroke="' + PINK_EDGE + '" stroke-width="2"/><circle cx="364" cy="' + (40 + c * 37) + '" r="5" fill="#be123c"/>';
    for (var k = 26; k <= 200; k += 8) s += ln('M340,' + k + ' L328,' + (k - 4), PINK_EDGE, 2);
    [[302, 62], [316, 112], [304, 158], [314, 190]].forEach(function (p) { s += dust(p[0], p[1]); });
    s += arrow(280, 196, 280, 32, MUCUS_EDGE, 5);
    s += lab(226, 46, 'chất nhầy', 'mucus', MUCUS_EDGE, 18) + lab(226, 116, 'lên họng', 'to the throat', MUCUS_EDGE, 18) +
      lab(226, 178, 'lông rung', 'cilia', PINK_EDGE, 18) + lead(264, 174, 330, 180);
    s += lab(76, 214, 'vòng sụn', 'cartilage rings', TUBE_EDGE, 18);
    return pic(s, 240);
  })();

  var picAlveoli = (function () {
    var s = '<path d="M100,24 C52,30 30,110 34,214 Q90,228 160,212 L160,90 Q156,30 100,24 Z" fill="' + LUNG + '" stroke="' + LUNG_EDGE + '" stroke-width="3"/>';
    s += tube2('M150,4 L150,60', 8) + tube2('M150,60 L118,104 M150,60 L146,130', 6) +
      ln('M118,104 L88,150 M118,104 L128,160 M88,150 L66,190 M88,150 L100,196 M128,160 L118,200 M128,160 L146,194 M146,130 L150,170', TUBE_EDGE, 3);
    [[66, 190], [100, 196], [118, 200], [146, 194], [150, 170]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2"/>';
    });
    s += '<circle cx="146" cy="194" r="13" fill="none" stroke="' + MUTED + '" stroke-width="2" stroke-dasharray="4 4"/>' +
      ln('M156,186 L214,60 M158,200 L226,180', '#94a3b8', 2, ' stroke-dasharray="5 5"');
    s += '<circle cx="292" cy="112" r="92" fill="#fff" stroke="#94a3b8" stroke-width="3"/>';
    s += tube2('M226,48 L272,92', 12);
    [[282, 98], [320, 92], [262, 132], [300, 130], [340, 126], [282, 164], [322, 162]].forEach(function (p) {
      s += '<circle class="alveolus" cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>';
    });
    s += ln('M240,112 C270,84 300,150 356,102', POOR, 3) + ln('M244,150 C282,122 312,188 356,140', D.mix(POOR, RICH, 0.5), 3) + ln('M262,186 C292,160 318,200 344,170', RICH, 3);
    s += halo(lab(70, 84, 'phổi', 'lung', LUNG_EDGE, 18)) + lab(250, 230, 'phế nang', 'alveoli', TUBE_EDGE, 18) + lab(344, 230, 'mao mạch', 'capillaries', RED, 18);
    return pic(s, 258);
  })();

  /* ---------------- why: chain 2, breathing in and out ---------------- */
  var picMuscle = (function () {
    var s = '<path d="M40,60 Q60,22 110,26 Q166,30 164,84 Q170,140 112,150 Q46,156 36,108 Q28,80 40,60 Z" fill="' + LUNG + '" stroke="' + LUNG_EDGE + '" stroke-width="3"/>';
    [[62, 60], [88, 48], [116, 50], [142, 64], [58, 92], [86, 82], [114, 82], [142, 96], [70, 122], [98, 114], [126, 124]].forEach(function (p) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="12" fill="#fff1f2" stroke="' + LUNG_EDGE + '" stroke-width="1.5"/>';
    });
    s += ln('M200,16 L200,152', '#cbd5e1', 2, ' stroke-dasharray="6 6"');
    s += '<rect x="246" y="58" width="112" height="56" rx="20" fill="#fdba74" stroke="' + DIA + '" stroke-width="3"/>';
    for (var y = 68; y <= 104; y += 9) s += ln('M258,' + y + ' L346,' + y, DIA, 2);
    s += arrow(222, 86, 244, 86, DIA, 5) + arrow(382, 86, 360, 86, DIA, 5);
    s += lab(100, 184, 'phổi: không có cơ', 'lungs: no muscle', LUNG_EDGE, 18) + lab(302, 184, 'cơ hoành: co được', 'diaphragm: can contract', DIA, 18);
    return pic(s, 216);
  })();

  var picInhale = pic(D.chest(3, { air: 'in', muscle: 'contract', labels: true }), 340);
  var picExhale = pic(D.chest(0, { air: 'out', muscle: 'relax', labels: true }), 340);
  var picChests = pic(
    at(0, 0, 0.5, D.chest(0, { air: 'out', muscle: 'relax' })) + at(200, 0, 0.5, D.chest(3, { air: 'in', muscle: 'contract' })) +
    ln('M200,10 L200,214', '#cbd5e1', 2, ' stroke-dasharray="6 6"') +
    lab(100, 196, 'thở ra', 'breathing out', AIR, 18) + lab(300, 196, 'hít vào', 'breathing in', AIR, 18), 226);
  var picJars = pic(
    at(0, 0, 0.5, D.jar(0, {})) + at(200, 0, 0.5, D.jar(3, { air: 'in', muscle: 'contract' })) +
    ln('M200,10 L200,214', '#cbd5e1', 2, ' stroke-dasharray="6 6"') +
    lab(100, 196, 'thả màng: bóng nhỏ', 'sheet up: small balloons', MUTED, 18) + lab(300, 196, 'kéo màng: bóng phồng', 'sheet pulled: balloons swell', DIA, 18), 226);

  /* ---------------- why: chain 3, gas exchange ---------------- */
  var picLungSite = pic(D.site('lung', { labels: true }), 270);
  var picTissueSite = pic(D.site('tissue', { labels: true }), 270);
  var picAir = pic(D.air({}), 250);
  var picDiffuse = (function () {
    var s = box(36, 26, 158, 124, '#94a3b8') + box(206, 26, 158, 124, '#94a3b8') +
      '<rect x="194" y="26" width="12" height="124" fill="#f8fafc"/>' + ln('M200,26 L200,150', '#94a3b8', 3, ' stroke-dasharray="4 6"');
    [[64, 52], [98, 46], [132, 56], [166, 48], [74, 92], [112, 84], [70, 126], [150, 122]].forEach(function (p) { s += D.gas('O2', 'left', p[0], p[1]); });
    [[248, 58], [320, 96], [270, 128]].forEach(function (p) { s += D.gas('O2', 'right', p[0], p[1]); });
    s += arrow(140, 96, 262, 96, O2C, 6);
    s += lab(96, 182, 'nhiều O₂', 'more O₂', O2C, 18) + lab(304, 182, 'ít O₂', 'less O₂', O2C, 18) +
      lab(200, 182, 'thành mỏng', 'thin wall', MUTED, 18);
    return pic(s, 212);
  })();
  var picCellResp = (function () {
    var s = '<rect x="12" y="12" width="376" height="212" rx="30" fill="#fef9c3" stroke="#ca8a04" stroke-width="3"/>';
    s += '<ellipse cx="190" cy="100" rx="64" ry="34" fill="#fdba74" stroke="#c2410c" stroke-width="3"/>' +
      ln('M138,100 q6,-14 12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0 t12,0', '#c2410c', 2.5);
    s += '<path d="M62,38 L78,47 L78,65 L62,74 L46,65 L46,47 Z" fill="#fde68a" stroke="#a16207" stroke-width="2.5"/>' + lab(62, 98, 'glucose', 'glucose', '#a16207', 18);
    s += D.gas('O2', 'in', 50, 142) + D.gas('O2', 'in', 70, 142) + lab(60, 172, 'O₂', 'O₂', O2C, 18);
    s += arrow(90, 62, 128, 86, INK, 4) + arrow(90, 136, 128, 114, INK, 4);
    s += D.gas('CO2', 'out', 306, 32) + D.gas('CO2', 'out', 326, 32) + lab(316, 58, 'CO₂', 'CO₂', CO2C, 18);
    s += '<path d="M316,72 q10,13 0,20 q-10,-7 0,-20 z" fill="' + AIR + '"/>' + lab(316, 112, 'nước', 'water', AIR, 18);
    s += '<path d="M322,138 L308,158 L318,158 L310,178 L330,152 L320,152 L328,138 Z" fill="#facc15" stroke="#a16207" stroke-width="1.5"/>' + lab(318, 196, 'năng lượng', 'energy', '#a16207', 18);
    s += arrow(244, 84, 290, 42, INK, 4) + arrow(256, 100, 298, 86, INK, 4) + arrow(244, 118, 298, 152, INK, 4);
    s += lab(190, 160, 'ti thể', 'mitochondrion', '#c2410c', 18);
    s += lab(200, 252, 'Hô hấp tế bào (lớp 7)', 'Cellular respiration (grade 7)', INK, 18);
    return pic(s, 276);
  })();
  function stages() {
    var s = '';
    [[8, D.chest(3, { air: 'in', muscle: 'contract' }), 0.27, 2], [116, D.site('lung', { gasLabels: false }), 0.27, 12], [224, D.site('tissue', { gasLabels: false }), 0.27, 12]].forEach(function (r) {
      s += box(8, r[0], 116, 100, '#cbd5e1') + at(12, r[0] + r[3], r[2], r[1]);
    });
    s += arrow(66, 108, 66, 116, MUTED, 4) + arrow(66, 216, 66, 224, MUTED, 4);
    s += lab(138, 52, '1. Thông khí ở phổi', 'Breathing air in and out', INK, 18, 'start') +
      lab(138, 158, '2. Trao đổi khí ở phổi', 'Gas exchange in the lungs', INK, 18, 'start') +
      lab(138, 202, 'máu chở khí đi', 'blood carries the gases', RED, 18, 'start') +
      lab(138, 268, '3. Trao đổi khí ở tế bào', 'Gas exchange in the cells', INK, 18, 'start');
    return s;
  }
  var picStages = pic(stages(), 332);

  /* ---------------- why: chain 4, keeping the airways healthy ---------------- */
  function smoke() {
    return '<rect x="120" y="112" width="160" height="20" fill="#fff" stroke="#94a3b8" stroke-width="2"/><rect x="250" y="112" width="30" height="20" fill="#fb923c"/>' +
      '<rect x="114" y="112" width="8" height="20" fill="#ef4444"/>' + ln('M118,108 C100,90 136,74 116,54 C100,38 130,26 118,12', '#94a3b8', 5) +
      '<circle cx="200" cy="104" r="86" fill="none" stroke="' + RED + '" stroke-width="10"/>' + ln('M139.2,43.2 L260.8,164.8', RED, 10);
  }
  function mask() {
    var s = '<circle cx="128" cy="100" r="11" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="2.5"/><circle cx="272" cy="100" r="11" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="2.5"/>' +
      '<circle cx="200" cy="100" r="72" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/><circle cx="176" cy="80" r="5" fill="' + INK + '"/><circle cx="224" cy="80" r="5" fill="' + INK + '"/>' +
      '<rect x="150" y="102" width="100" height="52" rx="14" fill="#bae6fd" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>' +
      ln('M158,116 L242,116 M158,128 L242,128 M158,140 L242,140', TUBE_EDGE, 1.5) +
      ln('M150,108 L134,100 M150,148 L134,104 M250,108 L266,100 M250,148 L266,104', TUBE_EDGE, 2);
    [[60, 70], [80, 120], [52, 150], [96, 36], [330, 64], [352, 120], [322, 160], [304, 28]].forEach(function (p) { s += dust(p[0], p[1]); });
    return s;
  }
  function tree(small) {
    return '<rect x="190" y="120" width="20" height="72" fill="#92400e"/>' + ln('M110,192 L290,192', '#a3a3a3', 3) +
      '<circle cx="160" cy="100" r="38" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/><circle cx="240" cy="100" r="38" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/>' +
      '<circle cx="200" cy="74" r="50" fill="#4ade80" stroke="' + GREEN + '" stroke-width="3"/>' +
      arrow(36, 84, 116, 96, CO2C, 5) + arrow(284, 96, 364, 84, O2C, 5) +
      (small ? '' : T(56, 66, 'CO₂', 'CO₂', { size: 22, weight: 800, fill: CO2C }) + T(344, 66, 'O₂', 'O₂', { size: 22, weight: 800, fill: O2C }));
  }
  function runner() {
    return '<circle cx="214" cy="48" r="18" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>' +
      ln('M208,66 L192,128 M204,84 L232,108 L252,92 M204,84 L172,100 L160,124 M192,128 L222,160 L214,196 M192,128 L160,158 L130,164', '#2563eb', 8) +
      ln('M100,200 L300,200', '#a3a3a3', 3) + arrow(268, 50, 236, 50, AIR, 4) + arrow(268, 64, 238, 60, AIR, 4);
  }
  var picSmoke = pic(smoke() + lab(200, 214, 'Không hút thuốc, tránh khói thuốc', 'No smoking, keep away from smoke', RED, 18), 242);
  var picMask = pic(mask() + lab(200, 206, 'Đeo khẩu trang nơi nhiều bụi', 'Wear a mask where it is dusty', TUBE_EDGE, 18), 236);
  var picTree = pic(tree() + lab(200, 218, 'Trồng nhiều cây xanh', 'Plant more trees', GREEN, 18), 244);
  var picRun = pic(runner() + lab(200, 226, 'Tập thể dục, hít thở sâu', 'Exercise and breathe deeply', '#2563eb', 18), 252);
  var picProtect = pic(at(0, 4, 0.33, smoke()) + at(133, 4, 0.33, mask()) + at(266, 4, 0.33, tree(true)) +
    lab(200, 104, 'Giữ cho đường thở sạch', 'Keep the airways clean', GREEN, 18), 136);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="620" rx="16" fill="#f8fafc"/>' +
      ln('M102,238 L140,262 M298,238 L260,262 M140,306 L102,326 M260,306 L298,326 M200,306 L200,504', '#94a3b8', 4);
    s += box(8, 8, 188, 230, TUBE_EDGE) + at(10, 14, 0.46, airway({ labels: false })) + lab(102, 212, 'Đường dẫn khí', 'Airways', TUBE_EDGE, 18);
    s += box(204, 8, 188, 230, DIA) + at(218, 18, 0.4, D.chest(3, { air: 'in', muscle: 'contract' })) + lab(298, 212, 'Cơ hoành co: hít vào', 'Diaphragm contracts: in', DIA, 18);
    s += '<rect x="60" y="262" width="280" height="44" rx="18" fill="#e0f2fe" stroke="' + TUBE_EDGE + '" stroke-width="4"/>' +
      T(200, 279, 'HỆ HÔ HẤP', 'RESPIRATORY SYSTEM', { size: 20, weight: 800, fill: '#0c4a6e' });
    s += box(8, 326, 188, 170, O2C) + at(14, 334, 0.44, D.site('lung', { gasLabels: false })) + lab(102, 470, 'Ở phổi: O₂ vào máu', 'Lungs: O₂ into blood', O2C, 18);
    s += box(204, 326, 188, 170, CO2C) + at(210, 334, 0.44, D.site('tissue', { gasLabels: false })) + lab(298, 470, 'Ở tế bào: O₂ vào tế bào', 'Cells: O₂ into cells', CO2C, 18);
    s += box(8, 504, 384, 108, GREEN) + at(16, 506, 0.3, smoke()) + at(140, 506, 0.3, mask()) + at(264, 506, 0.3, tree(true)) +
      lab(200, 590, 'Bảo vệ đường hô hấp', 'Protect your airways', GREEN, 18);
    return s + '</svg>';
  })();

  var picBreathCirc = pic(
    box(12, 18, 114, 130, TUBE_EDGE, '#e0f2fe') +
    lab(69, 54, 'Phế nang', 'Alveoli', TUBE_EDGE, 18) +
    lab(69, 92, 'nhận O₂', 'O₂ in', O2C, 18) +
    lab(69, 126, 'thải CO₂', 'CO₂ out', CO2C, 18) +
    box(274, 18, 114, 130, '#ca8a04', '#fef9c3') +
    lab(331, 54, 'Tế bào', 'Cells', '#a16207', 18) +
    lab(331, 92, 'dùng O₂', 'use O₂', O2C, 18) +
    lab(331, 126, 'tạo CO₂', 'make CO₂', CO2C, 18) +
    arrow(130, 56, 268, 56, RICH, 6) + lab(200, 42, 'Máu giàu O₂', 'O₂-rich blood', RICH, 18) +
    arrow(268, 116, 130, 116, POOR, 6) + lab(200, 142, 'Máu mang CO₂', 'CO₂-rich blood', POOR, 18) +
    lab(200, 198, 'Phổi nạp O₂, máu chở hai chiều tới tế bào', 'Lungs load O₂; blood carries gases both ways', INK, 18), 226);

  /* ---- open-source idea batch 2 (OpenSciEd 7.3 Metabolic Reactions, idea only; drawings and wording our own) ---- */
  var DIAG = { size: 18, weight: 800, fill: MUTED, anchor: 'end' };
  function o2dot(x, y) { return '<circle class="o2-dot" cx="' + x + '" cy="' + y + '" r="6" fill="' + O2C + '" stroke="#fff" stroke-width="1.5"/>'; }

  /* Mục 1: evidence (inhaled vs exhaled air) leads to the corrected model */
  var picReviseModel = pic(
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG) +
    box(14, 50, 178, 96, '#2563eb', '#eff6ff') + lab(103, 80, 'Hít vào: nhiều O₂', 'Inhale: more O₂', '#2563eb', 18) + lab(103, 120, 'ít CO₂', 'little CO₂', INK, 18) +
    box(208, 50, 178, 96, '#ea580c', '#fff7ed') + lab(297, 80, 'Thở ra: nhiều CO₂', 'Exhale: more CO₂', '#ea580c', 18) + lab(297, 120, 'ít O₂ hơn', 'less O₂', INK, 18) +
    arrow(200, 150, 200, 174, GREEN, 5) +
    box(20, 178, 360, 64, GREEN, '#dcfce7') + lab(200, 206, 'Lấy O₂, thải CO₂', 'Take O₂, expel CO₂', GREEN, 18), 254);

  /* Mục 2: a crowded closed room, O2 going down and CO2 going up */
  var picStuffy = pic(
    T(386, 24, 'Minh hoạ', 'Diagram', DIAG) + lab(30, 30, 'Phòng kín', 'Closed room', MUTED, 18, 'start') +
    '<rect x="30" y="56" width="340" height="146" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="4"/>' +
    '<rect x="338" y="118" width="26" height="80" fill="#cbd5e1" stroke="#64748b" stroke-width="2.5"/><circle cx="344" cy="160" r="3" fill="#64748b"/>' +
    '<rect x="38" y="80" width="22" height="44" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>' + ln('M49,80 L49,124', '#64748b', 2) +
    at(28, 104, 0.4, runner()) + at(118, 104, 0.4, runner()) + at(208, 104, 0.4, runner()) +
    [96, 186, 276].map(function (x) { return arrow(x, 108, x + 18, 74, CO2C, 4); }).join('') +
    lab(200, 232, 'O₂ giảm · CO₂ tăng', 'O₂ down · CO₂ up', CO2C, 18), 260);

  /* Mục 3: lowland air (18 O2 dots) vs thin mountain air (6 O2 dots) */
  var picAltitude = (function () {
    var s = T(386, 24, 'Minh hoạ', 'Diagram', DIAG) +
      '<rect x="18" y="44" width="166" height="186" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>' +
      '<rect x="200" y="44" width="182" height="186" rx="12" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>' +
      ln('M28,166 L174,166', '#65a30d', 4) +
      '<path d="M214,166 L292,72 L368,166 Z" fill="#d6d3d1" stroke="#78716c" stroke-width="2.5"/>' +
      '<path d="M276,91 L292,72 L308,91 L300,96 L292,88 L284,96 Z" fill="#fff"/>';
    [[38, 62], [68, 58], [98, 64], [128, 58], [158, 62], [52, 88], [82, 84], [112, 90], [142, 86], [168, 92],
      [38, 114], [68, 110], [98, 116], [128, 112], [158, 118], [52, 142], [96, 140], [140, 144]].forEach(function (p) { s += o2dot(p[0], p[1]); });
    [[222, 64], [352, 60], [236, 110], [350, 112], [318, 76], [252, 140]].forEach(function (p) { s += o2dot(p[0], p[1]); });
    /* a small climber on the slope */
    s += '<circle cx="322" cy="104" r="6" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="2"/>' +
      ln('M322,110 L326,128 M323,116 L314,120 M323,116 L332,112 M326,128 L320,140 M326,128 L334,138', '#2563eb', 3);
    s += lab(101, 190, 'Đồng bằng: nhiều O₂', 'Lowland: more O₂', O2C, 18) + lab(291, 190, 'Núi cao: ít O₂ hơn', 'High peak: less O₂', O2C, 18);
    return pic(s, 240);
  })();

  KL.registerLesson({
    id: 'b8-breathing',
    version: 5,
    minutes: 35,
    summary: q('Hơi thở ra của con đã đi qua phổi. Trong đó còn oxygen không, và không khí vào phổi bằng cách nào khi phổi chẳng có cơ?',
      'Your breath out has been through your lungs. Is there still oxygen in it, and how does air get into lungs that have no muscle?'),

    terms: [
      { vi: 'hệ hô hấp', en: 'respiratory system' },
      { vi: 'đường dẫn khí', en: 'airways', note: q('mũi, họng, thanh quản, khí quản, phế quản', 'nose, pharynx, larynx, trachea, bronchi') },
      { vi: 'nắp thanh quản', en: 'epiglottis', note: q('nắp đậy lối vào khí quản khi nuốt', 'the flap that closes the way into the windpipe when you swallow') },
      { vi: 'khí quản', en: 'trachea (windpipe)' },
      { vi: 'phế quản', en: 'bronchus (plural: bronchi)' },
      { vi: 'phế nang', en: 'alveolus (plural: alveoli)', note: q('túi khí rất nhỏ ở cuối phế quản, có mao mạch bao quanh', 'a tiny air sac at the end of the airways, wrapped in capillaries') },
      { vi: 'cơ hoành', en: 'diaphragm', note: q('cơ ngăn giữa khoang ngực và khoang bụng', 'the muscle between the chest and the belly') },
      { vi: 'cơ liên sườn', en: 'intercostal muscles', note: q('các cơ nằm giữa các xương sườn', 'the muscles between the ribs') },
      { vi: 'thông khí ở phổi', en: 'ventilation of the lungs', note: q('hít vào và thở ra', 'breathing in and out') },
      { vi: 'trao đổi khí', en: 'gas exchange' },
      { vi: 'khuếch tán', en: 'diffusion', note: q('chất đi từ nơi có nồng độ cao sang nơi có nồng độ thấp', 'a substance moving from where it is more concentrated to where it is less') },
      { vi: 'mao mạch', en: 'capillary' }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BÀI HỌC THÚ VỊ', verified: '2026-12-16',
        title: { vi: 'Hành trình khí thở, trao đổi khí và phòng bệnh phổi', en: 'Airway journey, gas exchange, and lung disease safety' },
        url: 'https://www.youtube.com/watch?v=wV5C9zlVeUs' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo các cơ quan và chức năng của hệ hô hấp', en: 'Organs, structure, and functions of human breathing' },
        url: 'https://www.youtube.com/watch?v=YEASC27dLp4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Các bệnh đường hô hấp và tác hại của khói thuốc lá', en: 'Respiratory diseases and harms of tobacco smoke' },
        url: 'https://www.youtube.com/watch?v=-GFkIAxwcQ4' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Phổi làm việc thế nào (tiếng Anh)', 'How do the lungs work?'), url: search('how do lungs work diaphragm alveoli gas exchange') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Trong phim, người cứu hộ thổi hơi thở của mình vào miệng người vừa rơi xuống nước mới vớt lên. Hơi thở ấy đã đi qua phổi của người cứu hộ rồi.',
          'In a film, a lifeguard blows their own breath into the mouth of someone just pulled out of the water. That breath has already been through the lifeguard\'s lungs.'),
        figure: { svg: picHook, alt: q('Một bạn thổi hơi thở ra vào quả bóng. Trong bóng có dấu hỏi bên cạnh O₂ và CO₂.', 'A child blows a breath into a balloon. Inside the balloon are question marks next to O₂ and CO₂.') },
        prompt: q('Hơi thở ra của con còn khí oxygen không?', 'Is there still oxygen in the air you breathe out?'),
        options: [
          { text: q('Không còn, hơi thở ra chỉ toàn khí carbon dioxide', 'None: a breath out is only carbon dioxide') },
          { text: q('Còn khá nhiều, chỉ ít hơn khí hít vào một phần', 'Quite a lot: only a bit less than in the air breathed in') },
          { text: q('Còn nguyên, phổi không lấy oxygen ra khỏi khí', 'All of it: the lungs take no oxygen out of the air') },
          { text: q('Nhiều hơn khí hít vào, vì phổi tạo thêm oxygen', 'More than breathed in, because the lungs make oxygen') }
        ],
        answer: 1,
        reveal: q('Mỗi hơi thở, phổi chỉ lấy một phần oxygen. Khí thở ra có ít oxygen hơn, nhiều carbon dioxide và hơi nước hơn khí hít vào, nhưng oxygen vẫn còn khá nhiều. Vì thế hơi thở của người cứu hộ vẫn đưa được oxygen vào phổi người bị nạn.',
          'With each breath the lungs take only part of the oxygen. Exhaled air has less oxygen and more carbon dioxide and water vapour than inhaled air, but there is still quite a lot of oxygen. That is why the lifeguard\'s breath can still bring oxygen into the other person\'s lungs.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy thí nghiệm có bốn phần. Ở **Lồng ngực** và **Bình chuông**, con bấm nút cho cơ hoành (hoặc màng cao su) đi xuống, đi lên và xem phổi thay đổi. Ở **Trao đổi khí**, con đếm chấm O₂, CO₂ ở hai bên. Ở **Khí hít vào, thở ra**, con so sánh hai loại khí.',
          'The lab has four parts. In **Chest** and **Bell jar**, press the buttons to move the diaphragm (or the rubber sheet) down and up and watch the lungs. In **Gas exchange**, count the O₂ and CO₂ dots on each side. In **Air in, air out**, compare the two kinds of air.'),
        widget: 'b8-breathing/chest-lab',
        tasks: [
          { id: 'inhale', auto: true, text: q('Ở **Lồng ngực**, con cho cơ hoành hạ xuống thấp nhất. Phổi to lên hay nhỏ đi? Không khí đi vào hay đi ra?', 'In **Chest**, move the diaphragm down as far as it goes. Do the lungs get bigger or smaller? Does air go in or out?') },
          { id: 'exhale', auto: true, text: q('Bây giờ con cho cơ hoành nâng lên. Lồng ngực và phổi thay đổi thế nào?', 'Now let the diaphragm move up. How do the chest and lungs change?') },
          { id: 'jar', auto: true, text: q('Ở **Bình chuông**, con kéo màng cao su xuống. Quả bóng giống bộ phận nào trong cơ thể?', 'In **Bell jar**, pull the rubber sheet down. Which part of the body are the balloons like?') },
          { id: 'exchange', auto: true, text: q('Ở **Trao đổi khí**, con xem cả phổi lẫn tế bào. Khí có luôn đi từ bên nhiều chấm sang bên ít chấm không?', 'In **Gas exchange**, look at both the lungs and the cells. Does each gas always move from the side with more dots to the side with fewer?') },
          { id: 'air', auto: true, text: q('Ở **Khí hít vào, thở ra**, con xem cả hai loại khí. Khí thở ra có còn O₂ không?', 'In **Air in, air out**, look at both kinds of air. Is there still O₂ in exhaled air?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Mỗi phút con thở nhiều lần mà không cần nghĩ. Ta theo một luồng không khí đi từ mũi xuống phổi, xem luồng khí ấy vào phổi bằng cách nào, rồi oxygen đi tiếp đến đâu.',
            'You breathe many times a minute without thinking. Let us follow some air from the nose down to the lungs, see how it gets in, and then where the oxygen goes next.') },
          { type: 'chain', title: q('Đường đi của không khí', 'The path of the air'), items: [
            { svg: picNose, alt: q('Lát cắt khoang mũi cho thấy lông mũi ở cửa mũi giữ bụi, lớp chất nhầy dính bụi và mao mạch đỏ trong thành mũi. Khí vào bụi, lạnh, khô, còn khí ra sạch, ấm, ẩm.', 'A cut through the nose: hairs at the entrance catch dust, a mucus layer traps dust, red capillaries run in the wall. Air goes in dusty, cold and dry and comes out clean, warm and moist.'),
              text: q('Không khí vào **mũi** trước. Lông mũi giữ bụi, chất nhầy làm ẩm và dính bụi, mao mạch dày đặc sưởi ấm không khí.', 'Air enters the **nose** first. Nose hairs catch dust, mucus moistens the air and traps dust, and many capillaries warm it.') },
            { svg: picThroat, alt: q('Họng chia hai đường, phía trước là thanh quản và khí quản, phía sau là thực quản. Khi nuốt, nắp thanh quản gập xuống đậy lối vào khí quản để thức ăn đi xuống thực quản.', 'The pharynx splits in two: in front the larynx and trachea, behind the oesophagus. When you swallow, the epiglottis folds down over the way into the trachea and the food goes down the oesophagus.'),
              text: q('Qua **họng** là **thanh quản**. Khi nuốt, **nắp thanh quản** đậy kín lối vào khí quản, nên thức ăn đi xuống thực quản.', 'After the **pharynx** comes the **larynx**. When you swallow, the **epiglottis** closes the way into the windpipe, so food goes down the oesophagus.') },
            { svg: picTrachea, alt: q('Khí quản có các vòng sụn và chia thành hai phế quản. Hình phóng to thành khí quản cho thấy tế bào có lông rung đẩy lớp chất nhầy dính bụi ngược lên họng.', 'The trachea has rings of cartilage and splits into two bronchi. Close-up of its wall: cells with cilia, under a layer of dusty mucus that is pushed up to the throat.'),
              text: q('**Khí quản** có các vòng sụn giữ ống luôn mở. Lớp lông rung quét chất nhầy dính bụi ngược lên họng.', 'The **trachea** has rings of cartilage that keep it open. Cilia sweep the dusty mucus back up to the throat.') },
            { svg: picAlveoli, alt: q('Một lá phổi với cây phế quản chia nhánh nhỏ dần. Hình phóng to đầu một nhánh là chùm phế nang giống chùm nho, có mao mạch quấn quanh.', 'A lung with the bronchi branching smaller and smaller. Close-up of one tip: a bunch of alveoli like grapes, wrapped in capillaries.'),
              text: q('Hai **phế quản** vào hai lá phổi, chia nhánh nhỏ dần. Cuối mỗi nhánh là chùm **phế nang**, quanh đó là mao mạch.', 'Two **bronchi** enter the two lungs and branch smaller and smaller. Each tip ends in a bunch of **alveoli**, wrapped in capillaries.') },
            { svg: picAirway, alt: q('Hình người nhìn từ phía trước vẽ mũi, họng, thanh quản, khí quản, hai phế quản và hai lá phổi, cùng mũi tên xanh chỉ đường không khí đi từ trên xuống.', 'A person seen from the front: nose, pharynx, larynx, trachea, two bronchi and two lungs, with blue arrows showing the air going from top to bottom.'),
              text: q('Đường dẫn khí gồm mũi → họng → thanh quản → khí quản → phế quản, dẫn khí tới phế nang trong lá phổi.', 'The airways are nose → pharynx → larynx → trachea → bronchi. They carry the air to the alveoli in the lungs.') }
          ] },
          { type: 'check', question: { id: 'c-nose', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao thở bằng mũi tốt hơn thở bằng miệng, nhất là khi trời lạnh và nhiều bụi?', 'Why is breathing through the nose better than through the mouth, especially when it is cold and dusty?'),
            options: [
              { text: q('Mũi lọc bụi, làm ẩm và làm ấm không khí', 'The nose filters, moistens and warms the air'), correct: true, feedback: q('Lông mũi và chất nhầy giữ bụi, mao mạch sưởi ấm khí. Thở bằng miệng thì khí bụi, lạnh, khô đi thẳng xuống họng.', 'Hairs and mucus trap the dust and capillaries warm the air. Through the mouth, dusty, cold, dry air goes straight to the throat.') },
              { text: q('Mũi hút được nhiều oxygen hơn hẳn so với miệng', 'The nose takes in far more oxygen than the mouth'), feedback: q('Mũi không lấy oxygen ra khỏi khí. Oxygen chỉ vào máu ở phế nang, sâu trong phổi.', 'The nose takes no oxygen out of the air. Oxygen enters the blood only in the alveoli, deep in the lungs.') },
              { text: q('Mũi biến không khí thành oxygen', 'Air passing the nose is turned into oxygen'), feedback: q('Không khí qua mũi không biến thành chất khác. Mũi chỉ làm sạch, làm ấm và làm ẩm khí.', 'The air does not become a different substance in the nose. The nose only cleans, warms and moistens it.') }
            ],
            explain: q('Đường dẫn khí không trao đổi khí, mà chỉ dẫn khí và làm sạch, làm ấm, làm ẩm khí trước khi xuống phổi.', 'The airways do not exchange gases. Their job is to carry the air and to clean, warm and moisten it before it reaches the lungs.') } },
          { type: 'chain', title: q('Vì sao không khí vào được phổi?', 'How does air get into the lungs?'), items: [
            { svg: picMuscle, alt: q('Bên trái là một mẩu phổi xốp như bọt biển, không có cơ. Bên phải là dải cơ hoành có thớ cơ, hai mũi tên chỉ cơ co lại.', 'Left: a piece of lung, spongy, with no muscle. Right: a strip of diaphragm muscle with fibres, and two arrows showing it contracting.'),
              text: q('**Phổi không có cơ** nên không tự phồng lên được. Phổi nằm sát thành lồng ngực, lồng ngực to ra thì phổi nở theo.', 'The **lungs have no muscle**, so they cannot swell by themselves. They lie tight against the chest wall: when the chest gets bigger, they follow.') },
            { svg: picInhale, alt: q('Lồng ngực khi hít vào có cơ hoành hạ thấp và dẹt, xương sườn nâng lên, phổi to ra, mũi tên xanh chỉ không khí đi xuống khí quản.', 'The chest when breathing in: the diaphragm is low and flat, the ribs are lifted, the lungs are big, and blue arrows show air going down the windpipe.'),
              text: q('Khi **hít vào**, cơ hoành co, hạ xuống; cơ liên sườn nâng xương sườn. Lồng ngực rộng ra, phổi nở, khí tràn vào.', 'When you **breathe in**, the diaphragm contracts and moves down, and the intercostal muscles lift the ribs. The chest widens, the lungs swell and air rushes in.') },
            { svg: picExhale, alt: q('Lồng ngực khi thở ra có cơ hoành nhô cao như cái vòm, xương sườn hạ xuống, phổi nhỏ lại, mũi tên xanh chỉ không khí đi ra.', 'The chest when breathing out: the diaphragm is domed and high, the ribs are lower, the lungs are smaller, and blue arrows show air going out.'),
              text: q('Khi **thở ra**, các cơ này dãn. Cơ hoành nâng lên, xương sườn hạ xuống, lồng ngực nhỏ lại, đẩy khí ra ngoài.', 'When you **breathe out**, these muscles relax. The diaphragm rises, the ribs drop and the chest gets smaller, pushing the air out.') },
            { svg: picJars, alt: q('Hai mô hình bình chuông. Bên trái màng cao su phẳng, hai quả bóng nhỏ. Bên phải màng cao su bị kéo xuống, hai quả bóng phồng to.', 'Two bell-jar models. Left: the rubber sheet is flat and the two balloons are small. Right: the sheet is pulled down and the balloons are swollen.'),
              text: q('Trong mô hình bình chuông, kéo màng cao su (như cơ hoành) xuống thì bình rộng ra, quả bóng (như phổi) phồng lên.', 'In the bell-jar model, pulling the rubber sheet (like the diaphragm) down makes the jar bigger inside, and the balloons (like the lungs) swell.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bình chuông chỉ là **mô hình** đơn giản. Thành bình cứng, không cử động như xương sườn. Phổi thật có rất nhiều phế nang chứ không phải một quả bóng, và khe giữa phổi với lồng ngực rất hẹp, chứa một ít dịch.',
            'The bell jar is only a simple **model**. Its wall is rigid and does not move like the ribs. A real lung is made of a huge number of alveoli, not one balloon, and the gap between the lungs and the chest wall is very thin, with a little fluid in it.') },
          { type: 'callout', kind: 'myth', text: q('**"Phổi tự co giãn được như cơ."** Phổi không có cơ nên không tự phồng lên được. Phổi nở ra hay co lại là do lồng ngực to ra hay nhỏ lại, nhờ cơ hoành và cơ liên sườn.',
            '**"The lungs stretch and squeeze by themselves, like muscles."** They have no muscle, so they cannot. They get bigger or smaller because the chest does, thanks to the diaphragm and the intercostal muscles.') },
          { type: 'check', question: { id: 'c-diaphragm', type: 'mcq', kind: 'explain',
            prompt: q('Khi cơ hoành co và hạ xuống, điều gì xảy ra?', 'When the diaphragm contracts and moves down, what happens?'),
            options: [
              { text: q('Lồng ngực rộng ra, không khí đi vào phổi', 'The chest gets bigger and air flows into the lungs'), correct: true, feedback: q('Cơ hoành hạ xuống làm khoang ngực cao thêm, phổi nở theo và không khí bên ngoài tràn vào. Đó là lúc hít vào.', 'The diaphragm moving down makes the chest taller inside, the lungs follow and outside air rushes in. That is breathing in.') },
              { text: q('Lồng ngực nhỏ lại, không khí bị đẩy ra ngoài', 'The chest gets smaller and air is pushed out'), feedback: q('Con nhầm ngược rồi. Lồng ngực nhỏ lại là khi cơ hoành dãn và nâng lên, tức là lúc thở ra.', 'That is the other way round. The chest gets smaller when the diaphragm relaxes and rises, which is breathing out.') },
              { text: q('Phổi tự co lại, kéo cơ hoành xuống theo', 'The lungs squeeze and pull the diaphragm down'), feedback: q('Phổi không có cơ nên không kéo được gì. Cơ hoành mới là cơ, cơ hoành co trước rồi phổi mới nở theo.', 'The lungs have no muscle and cannot pull anything. The diaphragm is the muscle: it contracts first and the lungs follow.') }
            ],
            explain: q('Cơ co thì lồng ngực rộng ra và ta hít vào. Cơ dãn thì lồng ngực nhỏ lại và ta thở ra.', 'Muscles contract: the chest widens and you breathe in. Muscles relax: the chest shrinks and you breathe out.') } },
          { type: 'chain', title: q('Trao đổi khí ở phổi và ở tế bào', 'Gas exchange in the lungs and in the cells'), items: [
            { svg: picLungSite, alt: q('Một phế nang chứa không khí, bên dưới là mao mạch. Máu bên trái màu tím (nghèo O₂), bên phải màu đỏ (giàu O₂). Mũi tên xanh lá: O₂ từ phế nang vào máu. Mũi tên cam: CO₂ từ máu ra phế nang.', 'An alveolus full of air with a capillary below. The blood is purple on the left (low in O₂) and red on the right (rich in O₂). Green arrow: O₂ from the alveolus into the blood. Orange arrow: CO₂ from the blood into the alveolus.'),
              text: q('Phế nang nhiều O₂, máu tới phổi ít O₂. Vì vậy O₂ từ phế nang vào máu, còn CO₂ từ máu ra phế nang.', 'The alveolus has plenty of O₂ and the blood arriving has little. So O₂ moves from the alveolus into the blood, and CO₂ from the blood into the alveolus.') },
            { svg: picAir, alt: q('Cột so sánh khí hít vào (nhạt) và khí thở ra (đậm). Cột O₂ của khí thở ra ngắn hơn nhưng vẫn dài. Cột CO₂ của khí thở ra dài hơn hẳn. Khí thở ra có nhiều giọt hơi nước hơn.', 'Bars comparing inhaled air (light) and exhaled air (dark). The exhaled O₂ bar is shorter but still long. The exhaled CO₂ bar is much longer. Exhaled air has more water droplets.'),
              text: q('So với khí hít vào, khí thở ra ít O₂ hơn, nhiều CO₂ và hơi nước hơn. Nhưng O₂ vẫn còn khá nhiều.', 'Compared with inhaled air, exhaled air has less O₂ and more CO₂ and water vapour. But there is still quite a lot of O₂.') },
            { svg: picDiffuse, alt: q('Hai ngăn cách nhau bởi thành mỏng. Ngăn trái có 8 chấm O₂, ngăn phải có 3 chấm. Mũi tên chỉ O₂ đi từ ngăn trái sang ngăn phải.', 'Two compartments separated by a thin wall. The left one has 8 O₂ dots, the right one 3. An arrow shows O₂ moving from left to right.'),
              text: q('Khí luôn **khuếch tán** từ nơi có nhiều sang nơi có ít. Không cần bơm, chỉ cần thành phế nang và mao mạch mỏng.', 'A gas always **diffuses** from where there is more to where there is less. No pump is needed, only the thin walls of the alveoli and capillaries.') },
            { svg: picTissueSite, alt: q('Mao mạch ở trên, máu bên trái màu đỏ (giàu O₂), bên phải màu tím. Bên dưới là một tế bào có ti thể. Mũi tên xanh lá: O₂ từ máu vào tế bào. Mũi tên cam: CO₂ từ tế bào vào máu.', 'A capillary at the top, red on the left (rich in O₂) and purple on the right. Below it, a body cell with mitochondria. Green arrow: O₂ from the blood into the cell. Orange arrow: CO₂ from the cell into the blood.'),
              text: q('Máu giàu O₂ đi tới các cơ quan. Ở **tế bào**, O₂ từ máu vào tế bào, CO₂ từ tế bào vào máu.', 'Blood rich in O₂ travels to the organs. At the **cells**, O₂ moves from the blood into the cell, and CO₂ from the cell into the blood.') },
            { svg: picCellResp, alt: q('Trong tế bào, glucose và O₂ đi vào ti thể; CO₂, nước và năng lượng đi ra.', 'Inside a cell, glucose and O₂ go into a mitochondrion; CO₂, water and energy come out.'),
              text: q('Trong tế bào, ti thể dùng O₂ phân giải glucose, lấy năng lượng và thải CO₂. Đó là **hô hấp tế bào**.', 'Inside the cell, mitochondria use O₂ to break down glucose, releasing energy and giving off CO₂. That is **cellular respiration**.') },
            { svg: picStages, alt: q('Ba khâu xếp từ trên xuống: 1. thông khí ở phổi (lồng ngực), 2. trao đổi khí ở phổi (phế nang), máu chở khí đi, 3. trao đổi khí ở tế bào.', 'Three stages from top to bottom: 1. breathing air in and out (the chest), 2. gas exchange in the lungs (an alveolus), the blood carries the gases, 3. gas exchange in the cells.'),
              text: q('Vậy **hô hấp** gồm ba khâu: thông khí ở phổi, trao đổi khí ở phổi, trao đổi khí ở tế bào.', 'So **respiration** has three stages: ventilation of the lungs, gas exchange in the lungs and gas exchange in the cells.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**"Khí thở ra chỉ có carbon dioxide."** Phổi chỉ lấy một phần oxygen trong mỗi hơi thở. Khí thở ra vẫn còn khá nhiều oxygen, chỉ ít hơn khí hít vào, và có nhiều carbon dioxide, hơi nước hơn.',
            '**"A breath out is only carbon dioxide."** The lungs take only part of the oxygen in each breath. Exhaled air still has quite a lot of oxygen, just less than inhaled air, plus more carbon dioxide and water vapour.') },
          { type: 'callout', kind: 'myth', text: q('**"Hô hấp chỉ là hít vào, thở ra."** Hít thở mới là khâu đầu. Oxygen còn phải vào máu ở phế nang, theo máu tới tế bào để ti thể dùng trong hô hấp tế bào.',
            '**"Respiration just means breathing in and out."** Breathing is only the first stage. The oxygen must then enter the blood in the alveoli, travel to the cells and be used by the mitochondria in cellular respiration.') },
          { type: 'check', question: { id: 'c-revise-model', type: 'mcq', kind: 'explain',
            figure: { svg: picReviseModel, alt: q('Hình minh hoạ bằng chứng trao đổi khí: khí hít vào nhiều O₂, khí thở ra nhiều CO₂ hơn, dẫn tới kết luận hô hấp lấy O₂ cho tế bào và thải CO₂.',
              'Diagram showing evidence of gas exchange: inhaled air has more O₂ and exhaled air has more CO₂, leading to the model of taking in O₂ and removing CO₂.') },
            prompt: q('Minh đoán "thở gấp chỉ để lấy gió làm mát phổi". Bằng chứng: khí thở ra nhiều carbon dioxide và ít oxygen hơn khí hít vào. Điều này chỉ ra gì?',
              'After running, Minh guesses "heavy breathing just cools the lungs with air". Evidence: exhaled air has more carbon dioxide and less oxygen than inhaled air. What does this show?'),
            options: [
              { text: q('Thở để đưa oxygen tới tế bào và thải carbon dioxide ra ngoài', 'Breathing supplies oxygen to cells and removes carbon dioxide'), correct: true,
                feedback: q('Khí thở ra giảm oxygen và tăng carbon dioxide chứng tỏ cơ thể đã dùng oxygen ở tế bào rồi thải carbon dioxide qua phổi.', 'Less oxygen and more carbon dioxide in exhaled air show cells used oxygen and released carbon dioxide via the lungs.') },
              { text: q('Phổi chỉ giữ lại không khí rồi thổi ra y nguyên như ban đầu', 'The lungs just hold air and blow it back out unchanged'),
                feedback: q('Nếu không khí đi ra y nguyên thì tỉ lệ oxygen và carbon dioxide không đổi. Thực tế thành phần hai khí này đã thay đổi rõ.', 'If air came out unchanged, oxygen and carbon dioxide levels would stay the same, which contradicts the evidence.') },
              { text: q('Không khí hít vào đã biến hoàn toàn thành carbon dioxide trong mũi', 'Inhaled air turned completely into carbon dioxide inside the nose'),
                feedback: q('Trao đổi khí diễn ra ở phế nang và tế bào, không phải ở mũi; hơn nữa khí thở ra vẫn còn khá nhiều oxygen.', 'Gas exchange happens in alveoli and cells, not the nose; besides, exhaled air still contains plenty of oxygen.') }
            ],
            explain: q('Bằng chứng thành phần khí đổi bác bỏ ý "thở chỉ lấy gió": mô hình đúng là hô hấp lấy oxygen cho tế bào và thải carbon dioxide.',
              'Changed gas levels rule out "just taking in air": the right model is taking in oxygen for cells and removing carbon dioxide.') } },
          { type: 'check', question: { id: 'c-tissue', type: 'mcq', kind: 'explain',
            prompt: q('Ở mao mạch quanh một tế bào cơ đang làm việc, khí O₂ và CO₂ đi theo chiều nào?', 'In the capillaries around a working muscle cell, which way do O₂ and CO₂ go?'),
            options: [
              { text: q('O₂ từ máu vào tế bào, CO₂ từ tế bào vào máu', 'O₂ from blood to cell, CO₂ from cell to blood'), correct: true, feedback: q('Tế bào cơ dùng O₂ liên tục nên có ít O₂, lại tạo ra nhiều CO₂. Mỗi khí đi từ nơi nhiều sang nơi ít.', 'The muscle cell keeps using O₂, so it has little, and it makes plenty of CO₂. Each gas moves from more to less.') },
              { text: q('O₂ từ tế bào vào máu, CO₂ từ máu vào tế bào', 'O₂ from cell to blood, CO₂ from blood to cell'), feedback: q('Chiều này ngược rồi. Tế bào dùng O₂ nên ít O₂ hơn máu, O₂ không thể đi từ tế bào ra máu.', 'This is backwards. The cell uses up O₂, so it has less than the blood; O₂ cannot move out of it into the blood.') },
              { text: q('Cả O₂ và CO₂ cùng đi từ máu vào tế bào', 'Both O₂ and CO₂ go from the blood into the cell'), feedback: q('CO₂ sinh ra ngay trong tế bào nên tế bào có nhiều CO₂ hơn máu. Vì vậy CO₂ phải đi từ tế bào ra máu.', 'CO₂ is made inside the cell, so the cell has more CO₂ than the blood. So CO₂ goes from the cell into the blood.') }
            ],
            explain: q('Ở phổi và ở tế bào, khí đều đi theo một quy tắc là từ nơi nhiều sang nơi ít. Chỉ khác là hai nơi đó "nhiều, ít" ngược nhau.', 'In the lungs and at the cells, gases follow the same rule: from where there is more to where there is less. Only which side has more is reversed.') } },
          { type: 'chain', title: q('Giữ cho hệ hô hấp khoẻ', 'Keeping your respiratory system healthy'), items: [
            { svg: picSmoke, alt: q('Điếu thuốc lá đang bốc khói, có vòng tròn đỏ gạch chéo cấm hút thuốc.', 'A smoking cigarette inside a red no-smoking sign.'),
              text: q('Khói thuốc lá chứa nicotine, carbon monoxide và nhiều chất độc, làm hỏng lông rung và hại phổi. Không hút, tránh hít khói thuốc.', 'Tobacco smoke holds nicotine, carbon monoxide and many poisons that damage the cilia and harm the lungs. Do not smoke, and avoid breathing smoke.') },
            { svg: picMask, alt: q('Một bạn đeo khẩu trang, xung quanh có nhiều hạt bụi.', 'A child wearing a mask, with dust all around.'),
              text: q('Bụi, khói xe, vi khuẩn dễ gây viêm đường hô hấp. Ở nơi nhiều bụi, con nên đeo khẩu trang và thở bằng mũi.', 'Dust, traffic fumes and germs can inflame the airways. In dusty places, wear a mask and breathe through your nose.') },
            { svg: picTree, alt: q('Hình cái cây có mũi tên cam CO₂ đi vào tán lá và mũi tên xanh lá O₂ đi ra.', 'A tree: an orange CO₂ arrow goes into the leaves and a green O₂ arrow comes out.'),
              text: q('Cây xanh quang hợp, lấy CO₂ và thải O₂, lá cây còn giữ bớt bụi. Trồng nhiều cây giúp không khí trong lành hơn.', 'Green plants photosynthesise, taking in CO₂ and giving off O₂, and their leaves catch some dust. More trees mean fresher air.') },
            { svg: picRun, alt: q('Một bạn đang chạy, mũi tên xanh chỉ không khí đi vào.', 'A child running, with blue arrows showing air going in.'),
              text: q('Tập thể dục đều và tập hít thở sâu giúp phổi trao đổi được nhiều khí hơn mỗi lần thở.', 'Regular exercise and deep-breathing practice help the lungs exchange more air with each breath.') }
          ] },
          { type: 'callout', kind: 'warning', text: q('Không vừa ăn vừa cười đùa, nói chuyện, vì nắp thanh quản có thể không kịp đậy và thức ăn lọt vào khí quản gây sặc. Khi cắt chai nhựa làm mô hình ở phần Vận dụng, con nhờ bố mẹ cắt giúp.',
            'Do not laugh or chat while eating: the epiglottis may not close in time and food can slip into the windpipe and make you choke. When cutting a plastic bottle for the model in the Apply step, ask a parent to do the cutting.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic,
          alt: q('Bản đồ: giữa là hệ hô hấp. Trên trái: đường dẫn khí từ mũi tới phổi. Trên phải: cơ hoành co thì hít vào, dãn thì thở ra. Giữa trái: ở phổi O₂ từ phế nang vào máu. Giữa phải: ở tế bào O₂ từ máu vào tế bào, CO₂ ra máu. Dưới: bảo vệ bằng cách tránh khói thuốc, đeo khẩu trang, trồng cây.',
            'Map: the respiratory system in the centre. Top left: the airways from nose to lungs. Top right: the diaphragm contracts to breathe in and relaxes to breathe out. Middle left: in the lungs O₂ goes from the alveolus into the blood. Middle right: at the cells O₂ goes from the blood into the cell and CO₂ into the blood. Bottom: protect it by avoiding smoke, wearing a mask and planting trees.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picAirway, alt: q('Đường dẫn khí từ mũi xuống hai lá phổi.', 'The airways from the nose down to the two lungs.'),
            text: q('Đường dẫn khí: mũi, họng, thanh quản, khí quản, phế quản.', 'Airways: nose, pharynx, larynx, trachea, bronchi.') },
          { svg: picChests, alt: q('Lồng ngực khi thở ra (cơ hoành cao) và khi hít vào (cơ hoành thấp).', 'The chest breathing out (diaphragm high) and breathing in (diaphragm low).'),
            text: q('Cơ hoành co thì hít vào, dãn thì thở ra.', 'Diaphragm contracts: breathe in. Relaxes: breathe out.') },
          { svg: picLungSite, alt: q('Phế nang và mao mạch: O₂ vào máu, CO₂ ra phế nang.', 'Alveolus and capillary: O₂ into the blood, CO₂ into the alveolus.'),
            text: q('Ở phế nang, O₂ vào máu, CO₂ ra phế nang.', 'In the alveoli, O₂ enters the blood and CO₂ leaves it.') },
          { svg: picAir, alt: q('Khí thở ra ít O₂ hơn, nhiều CO₂ và hơi nước hơn khí hít vào.', 'Exhaled air has less O₂ and more CO₂ and water vapour than inhaled air.'),
            text: q('Khí thở ra vẫn còn khá nhiều oxygen.', 'Exhaled air still holds quite a lot of oxygen.') },
          { svg: picStages, alt: q('Ba khâu của hô hấp.', 'The three stages of respiration.'),
            text: q('Hô hấp gồm thông khí, trao đổi khí ở phổi và tế bào.', 'Respiration: ventilation, gas exchange in the lungs and in the cells.') },
          { svg: picProtect, alt: q('Không khói thuốc, đeo khẩu trang, trồng cây xanh.', 'No smoke, wear a mask, plant trees.'),
            text: q('Không hút thuốc, đeo khẩu trang, trồng cây, tập thở.', 'No smoking, masks, trees, breathing exercise.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Vòng tuần hoàn nhỏ đưa máu nghèo O₂ tới mao mạch quanh phế nang để nhận O₂, thải CO₂. Vòng tuần hoàn lớn chở O₂ đó tới từng tế bào.',
            'The pulmonary circulation brings blood low in O₂ to the capillaries around the alveoli to pick up O₂ and drop CO₂. The systemic circulation carries that O₂ to every cell.') },
          { lesson: 'b7-respiration', note: q('Ở lớp 7 con học hô hấp tế bào: glucose + oxygen → carbon dioxide + nước + năng lượng. Phổi lấy oxygen cho quá trình ấy và thải CO₂ sinh ra.',
            'In grade 7 you learned cellular respiration: glucose + oxygen → carbon dioxide + water + energy. The lungs supply that oxygen and get rid of the CO₂ it makes.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-path', type: 'order', kind: 'explain',
            prompt: q('Xếp các bộ phận theo thứ tự không khí đi qua khi con hít vào.', 'Put the parts in the order the air passes through when you breathe in.'),
            items: [
              { text: q('Mũi', 'Nose') },
              { text: q('Họng', 'Pharynx') },
              { text: q('Thanh quản', 'Larynx') },
              { text: q('Khí quản', 'Trachea') },
              { text: q('Phế quản', 'Bronchi') },
              { text: q('Phế nang', 'Alveoli') }
            ],
            wrongFeedback: q('Con nhìn lại hình đường dẫn khí từ trên xuống sẽ thấy khí quản là một ống, tới ngực mới chia thành hai phế quản, còn phế nang ở tận cùng.', 'Look again at the airway picture from top to bottom: the trachea is one tube that splits into two bronchi in the chest, and the alveoli are at the very end.'),
            explain: q('Không khí đi theo đường dẫn khí từ trên xuống: mũi → họng → thanh quản → khí quản → phế quản, rồi tới phế nang là nơi trao đổi khí.', 'Air follows the airways from top to bottom: nose → pharynx → larynx → trachea → bronchi, and then the alveoli, where gas exchange happens.') },

          { id: 'p-sort', type: 'classify', kind: 'explain',
            prompt: q('Mỗi điều sau xảy ra khi hít vào hay khi thở ra?', 'Does each of these happen when breathing in or breathing out?'),
            buckets: [ { id: 'in', label: q('Hít vào', 'Breathing in') }, { id: 'out', label: q('Thở ra', 'Breathing out') } ],
            items: [
              { text: q('Cơ hoành co, hạ xuống', 'The diaphragm contracts and moves down'), bucket: 'in', feedback: q('Cơ hoành hạ xuống làm lồng ngực rộng ra, nên khí đi vào.', 'The diaphragm moving down makes the chest bigger, so air comes in.') },
              { text: q('Cơ hoành dãn, nâng lên', 'The diaphragm relaxes and rises'), bucket: 'out', feedback: q('Cơ hoành nhô lên như vòm, lồng ngực nhỏ lại và đẩy khí ra.', 'The diaphragm domes up, the chest shrinks and air is pushed out.') },
              { text: q('Xương sườn nâng lên', 'The ribs are lifted'), bucket: 'in', feedback: q('Cơ liên sườn co nâng xương sườn, lồng ngực mở rộng ra phía trước và hai bên.', 'The intercostal muscles lift the ribs, widening the chest to the front and sides.') },
              { text: q('Lồng ngực nhỏ lại', 'The chest gets smaller'), bucket: 'out', feedback: q('Lồng ngực nhỏ lại ép phổi, khí trong phổi bị đẩy ra ngoài.', 'A smaller chest squeezes the lungs and the air is pushed out.') },
              { text: q('Phổi nở ra', 'The lungs get bigger'), bucket: 'in', feedback: q('Phổi nở theo lồng ngực, khoảng trống trong phổi tăng nên khí tràn vào.', 'The lungs follow the chest; there is more room inside, so air rushes in.') },
              { text: q('Không khí bị đẩy ra ngoài', 'Air is pushed out'), bucket: 'out', feedback: q('Khi lồng ngực và phổi nhỏ lại, không khí bị đẩy ra.', 'That is what happens when the chest and lungs get smaller.') }
            ],
            explain: q('Mọi thứ đi theo cặp. Khi cơ co, lồng ngực và phổi to ra nên khí vào. Khi cơ dãn, lồng ngực và phổi nhỏ lại nên khí ra.', 'It all goes in pairs: muscles contract, chest and lungs grow, air in. Muscles relax, chest and lungs shrink, air out.') },

          { id: 'p-lung-error', type: 'mcq', kind: 'find-error',
            prompt: q('Nam giải thích: "Khi hít vào, phổi tự phồng lên và kéo cơ hoành xuống theo." Nam sai ở đâu?', 'Nam explains: "When we breathe in, the lungs swell by themselves and pull the diaphragm down." Where is Nam wrong?'),
            options: [
              { text: q('Ngược thứ tự, cơ hoành co trước rồi phổi mới nở theo', 'Wrong order: the diaphragm contracts first, the lungs follow'), correct: true, feedback: q('Phổi không có cơ nên không tự phồng được. Cơ hoành co, lồng ngực rộng ra rồi phổi mới nở theo.', 'The lungs have no muscle, so they cannot swell by themselves. The diaphragm contracts, the chest widens, and only then do the lungs follow.') },
              { text: q('Nam đúng, phổi là khối cơ khoẻ nhất trong ngực', 'Nam is right: the lungs are the strongest muscle in the chest'), feedback: q('Phổi xốp, gồm các phế nang và mạch máu, không có cơ. Cơ hô hấp là cơ hoành và cơ liên sườn.', 'The lungs are spongy, made of alveoli and blood vessels, with no muscle. The breathing muscles are the diaphragm and the intercostal muscles.') },
              { text: q('Nam sai vì khi hít vào cơ hoành nâng lên', 'Nam is wrong because the diaphragm rises when we breathe in'), feedback: q('Cơ hoành nâng lên là lúc thở ra. Khi hít vào, cơ hoành co và hạ xuống.', 'The diaphragm rises when we breathe out. When we breathe in it contracts and moves down.') },
              { text: q('Nam sai vì phổi không đổi thể tích khi thở', 'Nam is wrong because the lungs keep the same size'), feedback: q('Phổi có to ra, nhỏ lại theo lồng ngực, như hai quả bóng trong bình chuông.', 'The lungs do get bigger and smaller with the chest, like the balloons in the bell jar.') }
            ],
            explain: q('Trong lời giải thích về hít thở, con hãy tìm xem đâu là cơ. Chỉ cơ mới co được, phổi chỉ nở ra hay co lại theo lồng ngực.', 'In any explanation of breathing, look for the muscle. Only muscles contract; the lungs just follow the chest.') },

          { id: 'p-hole', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu thành bình chuông bị thủng một lỗ, kéo màng cao su xuống thì quả bóng thế nào?', 'If the wall of the bell jar has a hole, what happens to the balloons when you pull the sheet down?'),
            options: [
              { text: q('Bóng phồng rất ít, vì khí lọt qua lỗ vào bình', 'They hardly swell, because air leaks into the jar through the hole'), correct: true, feedback: q('Khi bình rộng ra, khí bên ngoài tràn vào bình qua lỗ, nên không cần vào bóng. Lồng ngực thật cũng phải kín thì phổi mới nở được.', 'As the jar gets bigger, outside air flows in through the hole and does not need to go into the balloons. A real chest must be sealed too, or the lungs cannot swell.') },
              { text: q('Bóng vẫn phồng như cũ, lỗ nhỏ chẳng ảnh hưởng gì', 'They swell as before; a small hole changes nothing'), feedback: q('Quả bóng phồng chỉ vì bình kín, khoảng trống tăng mà không có khí bù vào. Có lỗ thì khí lọt vào bình bù chỗ trống.', 'The balloons swell only because the jar is sealed, so the extra space has no other way to fill. With a hole, air leaks in to fill it.') },
              { text: q('Bóng nổ tung vì khí vào bình bằng hai đường', 'They burst, because air gets into the jar two ways'), feedback: q('Khí vào bình qua lỗ chứ không vào bóng, nên bóng còn phồng ít hơn, không thể nổ.', 'The air going through the hole fills the jar, not the balloons, so they swell less, not more.') }
            ],
            explain: q('Phổi nở được là nhờ lồng ngực kín. Lồng ngực rộng ra thì khí chỉ có một đường đi vào là qua đường dẫn khí.', 'The lungs can swell because the chest is sealed. When it gets bigger, the only way for air to come in is through the airways.') },

          { id: 'p-exhaled', type: 'multi', kind: 'explain',
            prompt: q('So với khí hít vào, khí thở ra thế nào? Chọn mọi ý đúng.', 'Compared with inhaled air, what is exhaled air like? Choose every true statement.'),
            options: [
              { text: q('Ít oxygen hơn', 'Less oxygen'), correct: true, feedback: q('Một phần oxygen đã vào máu ở phế nang.', 'Some of the oxygen entered the blood in the alveoli.') },
              { text: q('Nhiều carbon dioxide hơn', 'More carbon dioxide'), correct: true, feedback: q('CO₂ từ máu ra phế nang rồi theo khí thở ra ngoài.', 'CO₂ left the blood in the alveoli and goes out with the breath.') },
              { text: q('Nhiều hơi nước hơn', 'More water vapour'), correct: true, feedback: q('Khí đi qua đường thở ẩm nên mang theo nhiều hơi nước. Hà hơi vào gương lạnh, con thấy gương mờ.', 'The air picks up water in the moist airways. Breathe on a cold mirror and it mists up.') },
              { text: q('Không còn chút oxygen nào', 'No oxygen at all'), feedback: q('Phổi chỉ lấy một phần oxygen. Khí thở ra vẫn còn khá nhiều oxygen.', 'The lungs take only part of the oxygen. Exhaled air still has quite a lot.') },
              { text: q('Không còn khí nitrogen', 'No nitrogen left'), feedback: q('Cơ thể không dùng khí nitrogen trong không khí, nên nitrogen vào bao nhiêu thì ra gần như bấy nhiêu.', 'The body does not use the nitrogen in air, so about as much goes out as came in.') }
            ],
            explain: q('Khí thở ra ít O₂ hơn, nhiều CO₂ và hơi nước hơn. Nhưng O₂ vẫn còn khá nhiều, còn nitrogen gần như không đổi.', 'Exhaled air has less O₂ and more CO₂ and water vapour. Still, there is plenty of O₂ left, and the nitrogen hardly changes.') },

          { id: 'p-hold', type: 'mcq', kind: 'predict',
            prompt: q('Một bạn nín thở một lúc. Trong phế nang, lượng O₂ và CO₂ thay đổi thế nào?', 'Someone holds their breath for a while. How do the amounts of O₂ and CO₂ in the alveoli change?'),
            options: [
              { text: q('O₂ giảm dần, CO₂ tăng dần', 'O₂ goes down, CO₂ goes up'), correct: true, feedback: q('Máu vẫn lấy O₂ và thải CO₂ vào phế nang, mà không có khí mới vào thay. Vì thế ta thấy khó chịu và phải thở.', 'The blood keeps taking O₂ and adding CO₂, and no fresh air comes in. That is why you soon feel you must breathe.') },
              { text: q('O₂ tăng dần, CO₂ giảm dần', 'O₂ goes up, CO₂ goes down'), feedback: q('Không có khí mới vào thì O₂ không thể tăng. Máu còn lấy bớt O₂ đi.', 'With no fresh air, O₂ cannot rise. The blood keeps taking some away.') },
              { text: q('Không đổi, vì không có khí ra vào', 'No change, because no air goes in or out'), feedback: q('Thông khí dừng nhưng trao đổi khí ở phế nang vẫn tiếp tục, vì máu vẫn chảy qua mao mạch.', 'Breathing stops, but gas exchange in the alveoli goes on, because blood keeps flowing through the capillaries.') }
            ],
            explain: q('Thông khí làm mới khí trong phế nang, giữ cho phế nang nhiều O₂, ít CO₂. Nhờ vậy O₂ luôn đi vào máu và CO₂ luôn đi ra được.', 'Breathing refreshes the air in the alveoli, keeping O₂ high and CO₂ low there, so O₂ can keep entering the blood and CO₂ can keep leaving.') },

          { id: 'p-stuffy', type: 'mcq', kind: 'what-if',
            figure: { svg: picStuffy, alt: q('Hình minh hoạ phòng tập đóng kín cửa đông người: lượng O₂ giảm dần và CO₂ tăng dần trong không khí.', 'Diagram of a crowded closed gym room: O₂ levels drop while CO₂ levels rise in the air.') },
            prompt: q('Đổi bối cảnh: nhiều bạn tập thể dục trong phòng đóng kín cửa suốt 40 phút. Không khí trong phòng đổi thế nào và các bạn cảm thấy ra sao?',
              'Change the setting: many students exercise in a closed room for 40 minutes. How does the room air change, and how do they feel?'),
            options: [
              { text: q('Oxygen giảm dần, carbon dioxide tăng dần nên thấy ngột ngạt, thở gấp', 'Oxygen drops and carbon dioxide rises, causing stuffiness and fast breathing'), correct: true,
                feedback: q('Mỗi người liên tục lấy oxygen và thải carbon dioxide. Phòng kín không đổi khí mới nên CO₂ tích tụ, O₂ giảm, gây mệt và thở nhanh.', 'Everyone keeps using oxygen and exhaling carbon dioxide. With no fresh air entering, CO₂ builds up and O₂ falls, causing fatigue and rapid breathing.') },
              { text: q('Oxygen tăng mạnh vì nhiều người cùng thở ra thêm khí mới', 'Oxygen rises sharply because many people breathe out fresh gas'),
                feedback: q('Khí thở ra có ít oxygen hơn và nhiều carbon dioxide hơn khí hít vào, nên phòng đông kín cửa sẽ thiếu O₂ chứ không tăng O₂.', 'Exhaled air has less oxygen and more carbon dioxide than inhaled air, so a crowded closed room loses O₂ instead of gaining it.') },
              { text: q('Thành phần khí không đổi vì phổi tự tạo lại oxygen trong phòng', 'Air stays unchanged because lungs recreate oxygen inside the room'),
                feedback: q('Phổi không tạo ra oxygen; chỉ cây xanh quang hợp mới tạo O₂. Cần mở cửa thông gió để đổi khí sạch vào phòng.', 'Lungs do not produce oxygen; plants do via photosynthesis. Opening windows lets fresh air replace stale air.') }
            ],
            explain: q('Trong phòng kín đông người, hô hấp làm giảm O₂ và tăng CO₂ dần, nên cần mở cửa thoáng khi học và tập thể dục.',
              'In a crowded closed room, breathing lowers O₂ and raises CO₂, so windows should stay open for fresh air.') },

          { id: 'p-volume', type: 'numeric', kind: 'compute',
            prompt: q('Mỗi lần thở bình thường, một bạn đưa vào phổi khoảng 500 mL không khí. Bạn ấy thở 16 lần mỗi phút. Mỗi phút có khoảng bao nhiêu mL không khí vào phổi?', 'In each normal breath, a student takes about 500 mL of air into the lungs. They breathe 16 times a minute. About how many mL of air enter the lungs each minute?'),
            answer: 8000, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 516, feedback: q('Con đã cộng 500 với 16. Mỗi lần thở có 500 mL, thở 16 lần thì phải nhân.', 'You added 500 and 16. Each breath is 500 mL and there are 16 breaths, so multiply.') },
              { value: 800, feedback: q('Con thiếu một chữ số 0 rồi. 500 × 16 = 8000.', 'A zero is missing. 500 × 16 = 8000.') }
            ],
            wrongFeedback: q('Con lấy lượng khí của một lần thở nhân với số lần thở trong một phút.', 'Multiply the air in one breath by the number of breaths in a minute.'),
            explain: q('500 × 16 = 8000 mL, tức là khoảng 8 lít không khí mỗi phút, lúc ngồi yên. Khi chạy, con thở nhanh và sâu hơn nên con số này tăng nhiều lần.', '500 × 16 = 8000 mL, about 8 litres of air a minute while sitting still. When you run you breathe faster and deeper, so this number grows several times.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hệ hô hấp làm việc cả ngày lẫn đêm, lúc con ngủ cũng như lúc con chạy. Con thử dùng điều vừa học cho những chuyện quanh mình.', 'Your respiratory system works day and night, while you sleep and while you run. Use what you have learned on things around you.'),
        figure: { svg: picStages, alt: q('Ba khâu của hô hấp: thông khí ở phổi, trao đổi khí ở phổi, trao đổi khí ở tế bào.', 'The three stages of respiration: ventilation, gas exchange in the lungs, gas exchange in the cells.') },
        questions: [
          { id: 'a-circulation', type: 'mcq', kind: 'connect',
            figure: { svg: picBreathCirc, alt: q('Sơ đồ nối hai chiều giữa phế nang ở phổi và tế bào cơ thể: mũi tên đỏ đưa máu giàu O₂ từ phổi tới tế bào, mũi tên tím đưa máu mang CO₂ từ tế bào về phế nang.', 'Two-way diagram between lung alveoli and body cells: a red arrow carries O₂-rich blood to cells, a purple arrow returns CO₂-rich blood to the alveoli.') },
            prompt: q('Nhìn sơ đồ nối hô hấp và tuần hoàn. Máu theo động mạch phổi tới phổi thế nào, và khi rời phổi thì ra sao?', 'Look at the diagram linking breathing and circulation. What is the blood arriving in the pulmonary artery like, and what is it like when it leaves?'),
            options: [
              { text: q('Nghèo O₂; nhận O₂ ở phế nang, rời phổi giàu O₂', 'Low in O₂; it picks up O₂ in the alveoli and leaves rich in O₂'), correct: true, feedback: q('Động mạch phổi chở máu nghèo O₂ từ tim tới phổi. Qua mao mạch phế nang, máu nhận O₂, thải CO₂, rồi theo tĩnh mạch phổi về tim.', 'The pulmonary artery carries blood low in O₂ from the heart to the lungs. In the capillaries round the alveoli it picks up O₂ and drops CO₂, then returns to the heart in the pulmonary veins.') },
              { text: q('Giàu O₂, vì máu trong mọi động mạch đều giàu O₂', 'Rich in O₂, because blood in arteries is always rich in O₂'), feedback: q('Động mạch phổi là ngoại lệ, chở máu nghèo O₂. Động mạch là mạch đưa máu đi khỏi tim, không phải mạch chở máu giàu O₂.', 'The pulmonary artery is the exception: it carries blood low in O₂. An artery is a vessel taking blood away from the heart, not one that always carries O₂-rich blood.') },
              { text: q('Nghèo O₂, và rời phổi vẫn nghèo O₂ như cũ', 'Low in O₂, and still low in O₂ when it leaves'), feedback: q('Trong phế nang có nhiều O₂ hơn máu, nên O₂ khuếch tán vào máu. Máu rời phổi đã giàu O₂.', 'The alveoli have more O₂ than the blood, so O₂ diffuses in. The blood leaving the lungs is rich in O₂.') },
              { text: q('Giàu O₂, rồi nhả bớt O₂ vào phế nang', 'Rich in O₂, and it gives some O₂ to the alveoli'), feedback: q('Chiều này ngược. Ở phổi, O₂ đi từ phế nang vào máu, còn CO₂ mới đi từ máu ra phế nang.', 'That is backwards. In the lungs O₂ goes from the alveoli into the blood; it is CO₂ that leaves the blood.') }
            ],
            explain: q('Hệ hô hấp và hệ tuần hoàn phối hợp với nhau. Phổi nạp O₂ vào máu ở vòng tuần hoàn nhỏ, còn vòng tuần hoàn lớn chở O₂ tới các tế bào.', 'The respiratory and circulatory systems work as a team. The lungs load O₂ into the blood in the pulmonary circulation, and the systemic circulation takes it to the cells.') },

          { id: 'a-glucose', type: 'mcq', kind: 'connect',
            prompt: q('Ở lớp 7, con học hô hấp tế bào: glucose + oxygen → carbon dioxide + nước + năng lượng. Oxygen dùng trong phản ứng này lấy từ đâu?', 'In grade 7 you learned cellular respiration: glucose + oxygen → carbon dioxide + water + energy. Where does the oxygen for it come from?'),
            options: [
              { text: q('Từ không khí, qua phổi rồi theo máu tới tế bào', 'From the air, through the lungs and in the blood to the cell'), correct: true, feedback: q('Phổi lấy O₂ từ không khí vào máu, máu chở O₂ tới từng tế bào cho ti thể dùng.', 'The lungs take O₂ from the air into the blood, and the blood carries it to every cell for the mitochondria to use.') },
              { text: q('Do tế bào tự tạo ra từ glucose', 'The cell makes it from glucose'), feedback: q('Tế bào động vật không tạo ra oxygen. Tế bào phân giải glucose, còn máu phải mang oxygen tới.', 'Animal cells do not make oxygen. Glucose is what gets broken down; oxygen has to be brought in.') },
              { text: q('Từ thức ăn, ruột non hấp thụ rồi đưa vào máu', 'From food, absorbed into the blood in the small intestine'), feedback: q('Ruột non hấp thụ chất dinh dưỡng như glucose. Oxygen thì vào máu ở phế nang.', 'The small intestine absorbs nutrients such as glucose. Oxygen enters the blood in the alveoli.') }
            ],
            explain: q('Hệ tiêu hoá đưa glucose, hệ hô hấp đưa oxygen vào máu, rồi máu chở cả hai tới tế bào để ti thể giải phóng năng lượng.', 'Digestion supplies the glucose and breathing supplies the oxygen; the blood takes both to the cells, where mitochondria use them to release energy.') },

          { id: 'a-run', type: 'mcq', kind: 'real-world',
            prompt: q('Khi chạy nhanh, con thở nhanh và sâu hơn. Vì sao?', 'When you run fast, you breathe faster and deeper. Why?'),
            options: [
              { text: q('Tế bào cơ cần nhiều O₂ và thải nhiều CO₂ hơn', 'Muscle cells need more O₂ and make more CO₂'), correct: true, feedback: q('Cơ làm việc nhiều thì hô hấp tế bào mạnh hơn, dùng nhiều O₂, tạo nhiều CO₂. Thở nhanh, sâu giúp lấy đủ O₂ và thải kịp CO₂.', 'Hard-working muscles respire more, using more O₂ and making more CO₂. Faster, deeper breathing brings in enough O₂ and clears the CO₂.') },
              { text: q('Phổi cần nhiều O₂ hơn để tự co bóp mạnh hơn', 'The lungs need more O₂ to squeeze harder'), feedback: q('Phổi không có cơ nên không tự co bóp. Thở mạnh hơn là nhờ cơ hoành và cơ liên sườn làm việc nhiều hơn.', 'The lungs have no muscle and do not squeeze themselves. Stronger breathing comes from the diaphragm and intercostal muscles working harder.') },
              { text: q('Khi chạy, không khí quanh ta có ít O₂ hơn', 'When you run, the air around you has less O₂'), feedback: q('Không khí quanh con vẫn như lúc đứng yên. Điều thay đổi là cơ thể con cần nhiều O₂ hơn.', 'The air around you is the same as when you stand still. What changes is how much O₂ your body needs.') }
            ],
            explain: q('Nhịp thở thay đổi theo nhu cầu của tế bào. Tế bào dùng càng nhiều O₂, tạo càng nhiều CO₂ thì ta thở càng nhanh và sâu.', 'Breathing follows what the cells need: the more O₂ they use and CO₂ they make, the faster and deeper we breathe.') },

          { id: 'a-altitude', type: 'mcq', kind: 'real-world',
            figure: { svg: picAltitude, alt: q('Hình minh hoạ so sánh mật độ hạt O₂ ở đồng bằng (dày) và trên đỉnh núi cao (thưa hơn hẳn).', 'Diagram comparing O₂ density at lowland (denser) versus a high mountain peak (sparser).') },
            prompt: q('Khi leo lên đỉnh núi cao nơi không khí loãng hơn (mỗi hơi hít vào chứa ít oxygen hơn đồng bằng), vì sao người mới lên thường thở nhanh hơn dù đi chậm?',
              'On a high mountain where air is thinner (each breath holds less oxygen than at sea level), why do newcomers breathe faster even while walking slowly?'),
            options: [
              { text: q('Để tăng số hơi thở mỗi phút, bù đủ lượng oxygen cho tế bào', 'To take more breaths per minute so cells still get enough oxygen'), correct: true,
                feedback: q('Mỗi hơi hít vào lấy được ít O₂ hơn, nên cơ thể tự tăng nhịp thở để tổng lượng oxygen đưa vào máu vẫn đáp ứng nhu cầu tế bào.', 'Since each breath brings in less O₂, the body raises breathing rate so total oxygen reaching cells stays sufficient.') },
              { text: q('Vì trên núi cao lạnh nên phổi tự co bóp mạnh để tạo nhiệt', 'Because mountain air is cold, so lungs pump hard to make heat'),
                feedback: q('Phổi không có cơ tự co bóp và không phải cơ quan chính tạo nhiệt; nguyên nhân chính là không khí loãng ít oxygen hơn.', 'Lungs have no muscles to pump on their own; the real reason for faster breathing is thinner air with less oxygen.') },
              { text: q('Vì trên núi cao có quá nhiều oxygen làm cơ hoành co liên tục', 'Because high mountains have too much oxygen, forcing rapid breaths'),
                feedback: q('Càng lên cao không khí càng loãng nên lượng oxygen trong mỗi lít không khí ít đi, không phải nhiều lên.', 'Higher altitude has thinner air with less oxygen per litre, not more.') }
            ],
            explain: q('Không khí trên núi cao loãng nên mỗi hơi chứa ít O₂ hơn; thở nhanh hơn giúp cơ thể vẫn lấy đủ O₂ cho hô hấp tế bào.',
              'Thinner mountain air holds less O₂ per breath, so faster breathing helps supply enough O₂ for cellular respiration.') },

          { id: 'a-smoke', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao người hút thuốc lá lâu năm hay ho và có nhiều đờm?', 'Why do long-time smokers often cough and bring up a lot of phlegm?'),
            options: [
              { text: q('Khói thuốc làm hỏng lông rung, chất nhầy đọng lại', 'Smoke damages the cilia, so mucus builds up'), correct: true, feedback: q('Lông rung hỏng thì không quét được chất nhầy dính bụi lên họng. Chất nhầy đọng lại, cơ thể phải ho để tống ra.', 'With damaged cilia, the dusty mucus is not swept up to the throat. It builds up, and the body has to cough it out.') },
              { text: q('Khói thuốc chỉ đọng ở miệng, không xuống phổi', 'Smoke stays in the mouth and never reaches the lungs'), feedback: q('Khói thuốc theo đường dẫn khí xuống tận phế nang, nên hại cả khí quản, phế quản và phổi.', 'Smoke travels down the airways all the way to the alveoli, harming the trachea, bronchi and lungs.') },
              { text: q('Hút thuốc làm cơ hoành yếu nên phải ho để thở', 'Smoking weakens the diaphragm, so smokers cough to breathe'), feedback: q('Ho không phải là cách thở. Ho là phản xạ tống chất nhầy và bụi ra khỏi đường dẫn khí.', 'Coughing is not a way of breathing. It is a reflex that clears mucus and dust from the airways.') }
            ],
            explain: q('Lông rung và chất nhầy là "chổi" làm sạch đường thở. Khói thuốc làm hỏng chổi ấy, nên bụi và vi khuẩn dễ đọng lại gây bệnh.', 'Cilia and mucus are the brush that cleans the airways. Smoke ruins the brush, so dust and germs stay behind and cause disease.') }
        ],
        mission: q('Cùng bố mẹ làm mô hình phổi: nhờ bố mẹ cắt bỏ đáy một chai nhựa. Thả một quả bóng bay vào trong chai, lộn miệng bóng ra ngoài miệng chai. Bọc kín đáy chai bằng một quả bóng khác đã cắt bỏ phần cổ và buộc nút. Kéo nút xuống rồi thả ra. Quả bóng trong chai thay đổi thế nào? Màng nào giống cơ hoành?',
          'Make a lung model with a parent: ask them to cut the bottom off a plastic bottle. Put a balloon inside the bottle and stretch its mouth over the bottle neck. Cover the cut end tightly with another balloon whose neck is cut off and tied in a knot. Pull the knot down, then let go. What happens to the balloon inside? Which part is like the diaphragm?')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'path', front: q('Kể đường đi của không khí từ mũi tới phế nang.', 'Trace the path of air from the nose to the alveoli.'),
            back: q('Mũi → họng → thanh quản → khí quản → phế quản → phế nang trong phổi.', 'Nose → pharynx → larynx → trachea → bronchi → alveoli in the lungs.'),
            figure: { svg: picAirway, alt: q('Đường dẫn khí từ mũi xuống hai lá phổi.', 'The airways from the nose down to the two lungs.') } },
          { id: 'nose', front: q('Mũi làm gì với không khí trước khi đưa xuống phổi?', 'What does the nose do to the air before it goes to the lungs?'),
            back: q('Lông mũi và chất nhầy giữ bụi, chất nhầy làm ẩm, mao mạch làm ấm không khí.', 'Hairs and mucus trap dust, the mucus moistens the air and capillaries warm it.') },
          { id: 'epiglottis', front: q('Vì sao khi nuốt, thức ăn không rơi vào khí quản?', 'Why does food not fall into the windpipe when you swallow?'),
            back: q('Nắp thanh quản đậy kín lối vào khí quản, thức ăn trượt xuống thực quản.', 'The epiglottis closes the way into the windpipe and the food slides down the oesophagus.') },
          { id: 'inhale', front: q('Cơ hoành làm gì khi con hít vào?', 'What does the diaphragm do when you breathe in?'),
            back: q('Cơ hoành co và hạ xuống. Lồng ngực rộng ra, phổi nở và không khí tràn vào.', 'It contracts and moves down. The chest widens, the lungs swell and air rushes in.') },
          { id: 'lung-myth', front: q('Phổi có tự co giãn được không? Vì sao?', 'Can the lungs stretch and squeeze by themselves? Why?'),
            back: q('Không, vì phổi không có cơ. Phổi nở hay co là nhờ lồng ngực to ra hay nhỏ lại.', 'No, because they have no muscle. They get bigger or smaller because the chest does.') },
          { id: 'exchange', front: q('Ở phế nang, O₂ và CO₂ đi theo chiều nào? Vì sao?', 'In the alveoli, which way do O₂ and CO₂ go? Why?'),
            back: q('O₂ từ phế nang vào máu, CO₂ từ máu ra phế nang, vì mỗi khí đi từ nơi nhiều sang nơi ít.', 'O₂ from the alveoli into the blood, CO₂ from the blood into the alveoli: each gas moves from more to less.'),
            figure: { svg: picLungSite, alt: q('Phế nang và mao mạch: O₂ vào máu, CO₂ ra phế nang.', 'Alveolus and capillary: O₂ into the blood, CO₂ into the alveolus.') } },
          { id: 'exhaled-myth', front: q('Khí thở ra có còn oxygen không?', 'Is there any oxygen in exhaled air?'),
            back: q('Còn khá nhiều, chỉ ít hơn khí hít vào. Khí thở ra có nhiều CO₂ và hơi nước hơn.', 'Yes, quite a lot, just less than in inhaled air. Exhaled air has more CO₂ and water vapour.') },
          { id: 'stages', front: q('Hô hấp gồm những khâu nào?', 'What are the stages of respiration?'),
            back: q('Thông khí ở phổi, trao đổi khí ở phổi và trao đổi khí ở tế bào.', 'Ventilation of the lungs, gas exchange in the lungs and gas exchange in the cells.') },
          { id: 'to-circulation', front: q('Hệ hô hấp và hệ tuần hoàn phối hợp với nhau thế nào?', 'How do the respiratory and circulatory systems work together?'),
            back: q('Phổi đưa O₂ vào máu. Máu chở O₂ tới tế bào và chở CO₂ từ tế bào về phổi để thải ra.', 'The lungs put O₂ into the blood. The blood carries it to the cells and brings CO₂ back to the lungs to be breathed out.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-breathing", [
 {
  "q": "c-nose",
  "img": "student-cool-morning",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam mặc áo ấm và quàng khăn đi bộ tới trường trên con phố sáng sớm se lạnh có sương nhẹ.",
   "en": "A Vietnamese middle school student in a warm jacket and scarf walking to school on a cool misty morning street."
  }
 },
 {
  "q": "a-run",
  "img": "student-running-track",
  "h": 225,
  "alt": {
   "vi": "Một học sinh THCS Việt Nam mặc đồng phục thể dục đang chạy nhanh trên đường chạy của sân trường dưới nắng sáng.",
   "en": "A Vietnamese middle school student in a sports uniform running briskly along a school athletic track in morning sunlight."
  }
 },
 {
  "q": "a-smoke",
  "img": "cigarette-prohibition",
  "h": 225,
  "alt": {
   "vi": "Một điếu thuốc lá trắng đặt trong chiếc gạt tàn thuỷ tinh nhỏ cạnh biểu tượng vòng tròn đỏ gạch chéo cấm hút thuốc trên bàn gỗ.",
   "en": "A single white cigarette in a small glass ashtray beside a red prohibition sign symbol on a wooden table."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
