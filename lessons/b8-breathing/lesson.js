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
 * Version 7 (26/12/2026): the lab became five guessing games; "why" went from 19 lines to 11; a-circulation asks a new situation because
 *   its old answer was printed in the lesson; p-exhaled asks about air under a blanket; new figure for p-hole.
 * Sources opened 26/12/2026:
 *   OpenStax, Anatomy and Physiology 2e, 22.3 The Process of Breathing (chest grows first, then air flows in; the lungs do not make the movement;
 *     quiet expiration is passive; air stays after the deepest breath out and keeps the alveoli open; 500 mL a breath, 12-18 breaths a minute)
 *     https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing
 *   OpenStax, same book, 22.4 Gas Exchange (directions of diffusion, make-up of air) https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange
 *   NHLBI, The Lungs: Respiratory System (about 150 million alveoli) https://www.nhlbi.nih.gov/health/lungs/respiratory-system
 *   NHS, Pulmonary embolism (a clot blocks a lung vessel; sudden shortness of breath, chest pain: call an ambulance) https://www.nhs.uk/conditions/pulmonary-embolism/
 * Classes for tests (besides those listed in widgets.js): <g class="organ" data-organ="..." data-y> in the airway picture (top to bottom order).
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
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 22, weight: 700, fill: color || INK, anchor: anchor }); }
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
    s += '<path d="M-30,404 L-30,226 Q-30,186 80,182 L320,182 Q430,186 430,226 L430,404 Z" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="3"/>';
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
      s += lab(118, 56, 'mũi', 'nose', PINK_EDGE, 22, 'end') + lead(130, 54, 184, 70) +
        lab(146, 150, 'thanh quản', 'larynx', TUBE_EDGE, 22, 'end') + lead(156, 148, 186, 162) +
        lab(117, 216, 'phế quản', 'bronchi', TUBE_EDGE, 22, 'end') + lead(126, 214, 176, 262) +
        lab(278, 120, 'họng', 'pharynx', PINK_EDGE, 22, 'start') + lead(270, 120, 210, 122) +
        lab(283, 214, 'khí quản', 'trachea', TUBE_EDGE, 22, 'start') + lead(272, 216, 209, 204) +
        lab(308, 294, 'phổi', 'lungs', LUNG_EDGE, 22, 'start');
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
    T(270, 92, 'O₂ ?', 'O₂ ?', { size: 30, weight: 800, fill: O2C }) + T(306, 142, 'CO₂ ?', 'CO₂ ?', { size: 30, weight: 800, fill: CO2C }) +
    lab(200, 204, 'Hơi thở ra có khí gì?', 'Gases in a breath out?', INK, 22), 240);

  /* ---------------- why: chain 1, the path of the air ---------------- */
  var picNose = (function () {
    var s = '<rect x="20" y="60" width="360" height="26" fill="' + PINK + '"/><rect x="20" y="150" width="360" height="26" fill="' + PINK + '"/>' +
      '<rect x="20" y="86" width="360" height="9" fill="' + MUCUS + '" stroke="' + MUCUS_EDGE + '" stroke-width="1.5"/>' +
      '<rect x="20" y="141" width="360" height="9" fill="' + MUCUS + '" stroke="' + MUCUS_EDGE + '" stroke-width="1.5"/>';
    var wave = function (y) { var d = 'M110,' + y; for (var x = 110; x < 360; x += 22) d += ' q5.5,-6 11,0 q5.5,6 11,0'; return ln(d, RED, 2.5); };
    s += wave(73) + wave(163);
    for (var x = 26; x <= 96; x += 14) s += ln('M' + x + ',95 L' + (x + 8) + ',114', '#57534e', 2.5) + ln('M' + x + ',141 L' + (x + 8) + ',122', '#57534e', 2.5);
    s += arrow(24, 118, 372, 118, AIR, 6);
    [[44, 108], [70, 104], [58, 130], [88, 128], [132, 93], [176, 144], [222, 92], [262, 145], [304, 94]].forEach(function (p) { s += dust(p[0], p[1]); });
    s += lab(12, 26, 'bụi, lạnh, khô', 'dusty, cold, dry', MUTED, 22, 'start') + lab(388, 26, 'sạch, ấm, ẩm', 'clean, warm, wet', AIR, 22, 'end');
    s += ln('M62,180 L62,190', '#94a3b8', 2) + ln('M200,154 L200,190', '#94a3b8', 2) + ln('M330,170 L330,190', '#94a3b8', 2);
    s += lab(10, 212, 'lông mũi', 'nose hairs', '#57534e', 22, 'start') + lab(200, 212, 'chất nhầy', 'mucus', MUCUS_EDGE, 22) + lab(390, 212, 'mao mạch', 'capillaries', RED, 22, 'end');
    return pic(s, 250);
  })();

  var picThroat = pic('<g transform="translate(-100 0)">' +
    '<rect x="150" y="8" width="90" height="102" fill="' + PINK + '"/>' + ln('M150,8 L150,110 M240,8 L240,110', PINK_EDGE, 2.5) +
    '<rect x="150" y="110" width="36" height="150" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>' + rings(150, 186, 130, 252, 12) +
    '<rect x="186" y="110" width="18" height="150" fill="' + SKIN + '"/>' +
    '<rect x="204" y="110" width="36" height="150" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>' +
    ln('M150,112 Q150,86 162,66', '#be123c', 4, ' stroke-dasharray="5 6" opacity="0.5"') + arrow(168, 74, 182, 96, '#be123c', 3) +
    ln('M148,112 Q168,96 190,104', '#be123c', 7) +
    arrow(208, 20, 218, 112, '#a16207', 4) + '<circle cx="222" cy="140" r="12" fill="#a16207"/>' + arrow(222, 162, 222, 220, '#a16207', 5) +
    '</g>' + lab(320, 32, 'Khi nuốt', 'Swallowing', INK, 22) +
    lab(170, 62, 'họng', 'pharynx', PINK_EDGE, 22, 'start') + lead(158, 56, 140, 56) +
    lab(170, 122, 'nắp thanh quản', 'epiglottis', '#be123c', 22, 'start') + ln('M158,114 L92,104', '#be123c', 2) +
    lab(170, 170, 'thức ăn', 'food', '#a16207', 22, 'start') + lead(158, 162, 134, 144) +
    lab(170, 230, 'thực quản', 'oesophagus', '#b45309', 22, 'start') + lead(158, 224, 140, 224) +
    lab(66, 284, 'khí quản', 'trachea', TUBE_EDGE, 22), 318);

  var picTrachea = (function () {
    var s = '<rect x="56" y="10" width="40" height="140" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/>';
    for (var y = 18; y <= 140; y += 14) s += '<rect x="56" y="' + y + '" width="40" height="7" fill="#bae6fd" stroke="' + TUBE_EDGE + '" stroke-width="1.5"/>';
    s += tube2('M76,150 L44,192 M76,150 L108,192', 12);
    s += ln('M96,60 L164,14 M96,100 L164,212', '#94a3b8', 2, ' stroke-dasharray="5 5"');
    s += box(160, 10, 234, 204, '#94a3b8');
    s += '<rect x="308" y="18" width="28" height="188" fill="' + MUCUS + '" stroke="' + MUCUS_EDGE + '" stroke-width="2"/>';
    for (var c = 0; c < 5; c++) s += '<rect x="350" y="' + (22 + c * 37) + '" width="36" height="35" rx="6" fill="' + PINK + '" stroke="' + PINK_EDGE + '" stroke-width="2"/><circle cx="370" cy="' + (40 + c * 37) + '" r="5" fill="#be123c"/>';
    for (var k = 26; k <= 200; k += 8) s += ln('M350,' + k + ' L339,' + (k - 4), PINK_EDGE, 2);
    [[316, 62], [327, 112], [317, 152], [326, 194]].forEach(function (p) { s += dust(p[0], p[1]); });
    s += arrow(322, 190, 322, 30, MUCUS_EDGE, 5);
    s += lab(174, 40, 'chất nhầy', 'mucus', MUCUS_EDGE, 22, 'start') + lab(174, 108, 'lên họng', 'to throat', MUCUS_EDGE, 22, 'start') +
      lab(174, 174, 'lông rung', 'cilia', PINK_EDGE, 22, 'start');
    s += lab(10, 222, 'vòng sụn', 'cartilage rings', TUBE_EDGE, 22, 'start');
    return pic(s, 256);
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
    s += lab(8, 22, 'phổi', 'lung', LUNG_EDGE, 22, 'start') + lab(140, 238, 'phế nang', 'alveoli', TUBE_EDGE, 22, 'start') + lab(390, 238, 'mao mạch', 'capillaries', RED, 22, 'end');
    return pic(s, 274);
  })();

  /* ---------------- why: chain 2, breathing in and out ---------------- */
  var picInhale = pic(D.chest(3, { air: 'in', muscle: 'contract', labels: true }), 340);
  var picExhale = pic(D.chest(0, { air: 'out', muscle: 'relax', labels: true }), 340);
  var picChests = pic(
    at(0, 0, 0.5, D.chest(0, { air: 'out', muscle: 'relax' })) + at(200, 0, 0.5, D.chest(3, { air: 'in', muscle: 'contract' })) +
    ln('M200,10 L200,224', '#cbd5e1', 2, ' stroke-dasharray="6 6"') +
    lab(100, 198, 'thở ra', 'breathing out', AIR, 22) + lab(300, 198, 'hít vào', 'breathing in', AIR, 22), 236);
  /* ---------------- why: chain 3, gas exchange ---------------- */
  var picLungSite = pic(D.site('lung', { labels: true }), 276);
  var picTissueSite = pic(D.site('tissue', { labels: true }), 278);
  var picAir = pic(D.air({}), 250);
  function stages() {
    var s = '';
    [[8, D.chest(3, { air: 'in', muscle: 'contract' }), 0.27, 2], [116, D.site('lung', { gasLabels: false }), 0.27, 12], [224, D.site('tissue', { gasLabels: false }), 0.27, 12]].forEach(function (r) {
      s += box(8, r[0], 116, 100, '#cbd5e1') + at(12, r[0] + r[3], r[2], r[1]);
    });
    s += arrow(66, 108, 66, 116, MUTED, 4) + arrow(66, 216, 66, 224, MUTED, 4);
    s += lab(132, 48, '1. Thông khí phổi', 'Breathing in and out', INK, 22, 'start') +
      lab(132, 148, '2. Đổi khí ở phổi', 'Gas exchange: lungs', INK, 22, 'start') +
      lab(132, 200, 'máu chở khí đi', 'blood carries gases', RED, 22, 'start') +
      lab(132, 268, '3. Đổi khí tế bào', 'Gas exchange: cells', INK, 22, 'start');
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
  var picSmoke = pic(smoke() + lab(200, 214, 'Tránh xa khói thuốc lá', 'Avoid tobacco smoke', RED, 22), 252);
  var picMask = pic(mask() + lab(200, 206, 'Đeo khẩu trang nơi bụi', 'Wear a mask in dust', TUBE_EDGE, 22), 244);
  var picProtect = pic(at(0, 4, 0.33, smoke()) + at(133, 4, 0.33, mask()) + at(266, 4, 0.33, tree(true)) +
    lab(200, 102, 'Giữ cho đường thở sạch', 'Keep the airways clean', GREEN, 22), 136);

  /* ---------------- summary map ---------------- */
  var mapPic = (function () {
    var s = '<svg viewBox="0 0 400 620" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="620" rx="16" fill="#f8fafc"/>' +
      ln('M102,238 L140,262 M298,238 L260,262 M140,306 L102,326 M260,306 L298,326 M200,306 L200,504', '#94a3b8', 4);
    s += box(4, 8, 192, 230, TUBE_EDGE) + at(22, 18, 0.39, airway({ labels: false })) + lab(100, 204, 'Đường dẫn khí', 'Airways', TUBE_EDGE, 22);
    s += box(204, 8, 188, 230, DIA) + at(218, 18, 0.4, D.chest(3, { air: 'in', muscle: 'contract' })) + lab(298, 204, 'Cơ hoành co', 'Diaphragm down', DIA, 22);
    s += '<rect x="60" y="256" width="280" height="54" rx="18" fill="#e0f2fe" stroke="' + TUBE_EDGE + '" stroke-width="4"/>' +
      T(200, 280, 'HỆ HÔ HẤP', 'RESPIRATORY SYSTEM', { size: 22, weight: 800, fill: '#0c4a6e' });
    s += box(8, 326, 188, 170, O2C) + at(14, 334, 0.44, D.site('lung', { gasLabels: false })) + lab(102, 464, 'O₂ vào máu', 'O₂ into blood', O2C, 22);
    s += box(200, 326, 196, 170, CO2C) + at(210, 334, 0.44, D.site('tissue', { gasLabels: false })) + lab(298, 464, 'Tế bào', 'Body cells', CO2C, 22);
    s += box(8, 504, 384, 110, GREEN) + at(16, 506, 0.3, smoke()) + at(140, 506, 0.3, mask()) + at(264, 506, 0.3, tree(true)) +
      lab(200, 582, 'Bảo vệ đường hô hấp', 'Protect your airways', GREEN, 22);
    return s + '</svg>';
  })();

  /* a clot stops the blood before it reaches the alveolus; what that means for O2 is left as "?" */
  var picBreathCirc = pic(
    '<rect x="188" y="6" width="24" height="24" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="2.5"/><circle cx="200" cy="84" r="62" fill="' + TUBE + '" stroke="' + TUBE_EDGE + '" stroke-width="3"/><rect x="190" y="20" width="20" height="10" fill="' + TUBE + '"/>' +
    arrow(200, 6, 200, 40, AIR, 5) + [[166, 70], [186, 92], [214, 70], [234, 92], [168, 110], [204, 118], [228, 116]].map(function (p) { return D.gas('O2', 'alveolus', p[0], p[1]); }).join('') +
    '<rect x="8" y="152" width="96" height="44" fill="' + POOR + '"/><rect x="132" y="152" width="260" height="44" fill="#e2e8f0"/><path class="clot" d="M100,153 Q86,174 100,195 L136,195 Q146,174 136,153 Z" fill="#7f1d1d"/>' +
    ln('M8,152 L392,152 M8,196 L392,196', '#7f1d1d', 2.5) + arrow(22, 174, 78, 174, '#fff', 5) + T(200, 184, '?', '?', { size: 30, weight: 800, fill: INK }) +
    lab(12, 36, 'khí mới', 'fresh air', AIR, 22, 'start') + lead(120, 32, 182, 22) + lab(388, 70, 'phế nang', 'alveolus', TUBE_EDGE, 22, 'end') +
    lab(118, 226, 'chỗ tắc', 'blockage', '#7f1d1d', 22) + lab(388, 226, 'mạch máu', 'vessel', INK, 22, 'end'), 262);
  /* the jar before the pull, with a hole in its wall */
  var picHole = pic(D.jar(0, {}) + '<circle class="hole" cx="282" cy="150" r="9" fill="#fff" stroke="' + RED + '" stroke-width="3"/>' +
    lab(388, 156, 'lỗ', 'hole', RED, 22, 'end') + lab(100, 256, 'màng', 'sheet', DIA, 22, 'end'), 320);

  /* ---- open-source idea batch 2 (OpenSciEd 7.3 Metabolic Reactions, idea only; drawings and wording our own) ---- */
  var DIAG = { size: 22, weight: 800, fill: MUTED, anchor: 'end' };
  function o2dot(x, y) { return '<circle class="o2-dot" cx="' + x + '" cy="' + y + '" r="6" fill="' + O2C + '" stroke="#fff" stroke-width="1.5"/>'; }

  /* Mục 1: only the two measurements; the conclusion is the child's job */
  var picReviseModel = pic(
    lab(200, 32, 'Số đo giả sử', 'Made-up reading', MUTED, 22) +
    box(10, 72, 184, 162, '#2563eb', '#eff6ff') + lab(102, 102, 'Hít vào', 'Breathed in', '#2563eb', 22) + lab(102, 152, 'nhiều O₂', 'more O₂', O2C, 22) + lab(102, 200, 'ít CO₂', 'little CO₂', CO2C, 22) +
    box(206, 72, 184, 162, '#ea580c', '#fff7ed') + lab(298, 102, 'Thở ra', 'Breathed out', '#ea580c', 22) + lab(298, 152, 'ít O₂ hơn', 'less O₂', O2C, 22) + lab(298, 200, 'nhiều CO₂', 'more CO₂', CO2C, 22), 246);

  /* Mục 2: three students exercising in a shut room; no gas is written on it */
  var picStuffy = pic(
    '<rect x="14" y="14" width="372" height="164" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="5"/>' +
    '<rect x="32" y="36" width="44" height="52" rx="3" fill="#e0f2fe" stroke="#64748b" stroke-width="3"/>' + ln('M54,36 L54,88', '#64748b', 2) +
    '<rect class="door" x="322" y="86" width="46" height="90" rx="3" fill="#cbd5e1" stroke="#64748b" stroke-width="3"/><circle cx="332" cy="132" r="4" fill="#64748b"/>' +
    [118, 194, 270].map(function (x) {
      return '<circle class="student" cx="' + x + '" cy="70" r="14" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="2.5"/>' +
        ln('M' + x + ',86 L' + x + ',126 M' + x + ',98 L' + (x - 24) + ',80 M' + x + ',98 L' + (x + 24) + ',80 M' + x + ',126 L' + (x - 16) + ',164 M' + x + ',126 L' + (x + 16) + ',164', '#2563eb', 7);
    }).join('') +
    lab(200, 206, 'Phòng đóng kín, 40 phút', 'Shut room, 40 minutes', INK, 22), 244);

  /* Mục 3: lowland air (18 O2 dots) vs thin mountain air (6 O2 dots) */
  var picAltitude = (function () {
    var s = '<rect x="14" y="48" width="174" height="196" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="2"/>' +
      '<rect x="198" y="48" width="188" height="196" rx="12" fill="#f0f9ff" stroke="#bae6fd" stroke-width="2"/>' +
      ln('M28,170 L174,170', '#65a30d', 4) +
      '<path d="M214,170 L292,76 L368,170 Z" fill="#d6d3d1" stroke="#78716c" stroke-width="2.5"/>' +
      '<path d="M276,95 L292,76 L308,95 L300,100 L292,92 L284,100 Z" fill="#fff"/>';
    [[38, 66], [68, 62], [98, 68], [128, 62], [158, 66], [52, 92], [82, 88], [112, 94], [142, 90], [168, 96],
      [38, 118], [68, 114], [98, 120], [128, 116], [158, 122], [52, 146], [96, 144], [140, 148]].forEach(function (p) { s += o2dot(p[0], p[1]); });
    [[222, 68], [352, 64], [236, 114], [350, 116], [318, 80], [252, 144]].forEach(function (p) { s += o2dot(p[0], p[1]); });
    /* a small climber on the slope */
    s += '<circle cx="322" cy="108" r="6" fill="' + SKIN + '" stroke="' + SKIN_EDGE + '" stroke-width="2"/>' +
      ln('M322,114 L326,132 M323,120 L314,124 M323,120 L332,116 M326,132 L320,144 M326,132 L334,142', '#2563eb', 3);
    s += lab(101, 200, 'Đồng bằng', 'Lowland', O2C, 22) + lab(292, 200, 'Núi cao', 'High mountain', O2C, 22);
    return pic('<g transform="translate(0 -36)">' + s + '</g>', 222);
  })();

  KL.registerLesson({
    id: 'b8-breathing',
    version: 7,
    minutes: 35,
    summary: q('Hơi thở ra của con đã đi qua phổi. Trong đó còn oxygen không, và không khí vào phổi bằng cách nào khi phổi không tự phồng lên được?',
      'Your breath out has been through your lungs. Is there still oxygen in it, and how does air get into lungs that cannot swell by themselves?'),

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
          { text: q('Không còn, hơi thở ra chỉ toàn khí carbon dioxide', 'None left, a breath out is only carbon dioxide gas') },
          { text: q('Còn khá nhiều, chỉ ít hơn khí hít vào một phần', 'Quite a lot, just less than in the air breathed in') },
          { text: q('Còn nguyên hết, phổi không lấy oxygen khỏi khí', 'All of it stays, as the lungs take no oxygen at all') },
          { text: q('Nhiều hơn khí hít vào vì phổi tự tạo thêm oxygen', 'More than breathed in, because lungs make oxygen') }
        ],
        answer: 1,
        reveal: q('Phổi chỉ lấy một phần oxygen trong mỗi hơi thở, nên hơi thở của người cứu hộ vẫn mang được oxygen sang. Thổi ngạt chỉ dành cho người đã học sơ cứu. Thấy người đuối nước, con gọi người lớn và gọi 115, không tự nhảy xuống.',
          'The lungs take only part of the oxygen in each breath, so the lifeguard\'s breath can still carry oxygen across. Rescue breaths are only for people trained in first aid. If you see someone drowning, call an adult and 115; never jump in yourself.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Máy có năm trò, mỗi trò bốn câu. Con đoán trước, rồi hình mới thay đổi cho con xem. Câu nào sai thì để đó, đoán đúng một câu mới là được thử lại.',
          'The lab has five games of four questions each. Guess first, and only then will the picture change. If you miss one, leave it; get a new one right and you can try it again.'),
        widget: 'b8-breathing/chest-lab',
        tasks: [
          { id: 'inhale', auto: true, text: q('Mở “Hít vào”: xem lồng ngực làm gì để khí vào. Đoán đúng ngay lần đầu 3 câu.', 'Open “Breathe in”: see what the chest does to let air in. Get 3 questions right on the first guess.') },
          { id: 'exhale', auto: true, text: q('Mở “Thở ra”: xem khí ra ngoài bằng cách nào. Đoán đúng ngay lần đầu 3 câu.', 'Open “Breathe out”: see how the air gets out. Get 3 questions right on the first guess.') },
          { id: 'jar', auto: true, text: q('Mở “Bình chuông”: so mô hình với lồng ngực của con. Đoán đúng ngay lần đầu 3 câu.', 'Open “Bell jar”: compare the model with your own chest. Get 3 questions right on the first guess.') },
          { id: 'exchange', auto: true, text: q('Mở “Trao đổi khí”: đếm chấm rồi đoán khí đi về phía nào. Đoán đúng ngay lần đầu 3 câu.', 'Open “Gas exchange”: count the dots, then guess which way the gas goes. Get 3 questions right on the first guess.') },
          { id: 'air', auto: true, text: q('Mở “Hai loại khí”: so khí hít vào với khí thở ra. Đoán đúng ngay lần đầu 3 câu.', 'Open “Two kinds of air”: compare inhaled and exhaled air. Get 3 questions right on the first guess.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Đường đi của không khí', 'The path of the air'), items: [
            { svg: picAirway, alt: q('Hình người nhìn từ phía trước vẽ mũi, họng, thanh quản, khí quản, hai phế quản và hai lá phổi, cùng mũi tên xanh chỉ đường không khí đi từ trên xuống.', 'A person seen from the front: nose, pharynx, larynx, trachea, two bronchi and two lungs, with blue arrows showing the air going from top to bottom.'),
              text: q('Con dò mũi tên xanh từ mũi xuống phổi. Cả đoạn ống ấy là **đường dẫn khí**, oxygen chưa vào máu ở đây.',
                'Follow the blue arrows from the nose down to the lungs. These tubes are the **airways**; no oxygen enters the blood here yet.') },
            { svg: picNose, alt: q('Lát cắt khoang mũi cho thấy lông mũi ở cửa mũi giữ bụi, lớp chất nhầy dính bụi và mao mạch đỏ trong thành mũi. Khí vào bụi, lạnh, khô, còn khí ra sạch, ấm, ẩm.', 'A cut through the nose: hairs at the entrance catch dust, a mucus layer traps dust, red capillaries run in the wall. Air goes in dusty, cold and dry and comes out clean, warm and moist.'),
              text: q('**Mũi** có lông và chất nhầy giữ bụi, làm ẩm khí, mao mạch sưởi ấm khí. Qua đường bụi, con thở bằng mũi.',
                'In the **nose**, hairs and mucus trap dust, mucus moistens the air and capillaries warm it. On a dusty road, breathe through your nose.') },
            { svg: picThroat, alt: q('Họng chia hai đường, phía trước là thanh quản và khí quản, phía sau là thực quản. Khi nuốt, nắp thanh quản gập xuống đậy lối vào khí quản để thức ăn đi xuống thực quản.', 'The pharynx splits in two: in front the larynx and trachea, behind the oesophagus. When you swallow, the epiglottis folds down over the way into the trachea and the food goes down the oesophagus.'),
              text: q('Khi nuốt, **nắp thanh quản** đậy lối vào khí quản, thức ăn xuống thực quản. Vừa nhai vừa nói, nắp dễ đậy không kịp.',
                'When you swallow, the **epiglottis** covers the windpipe and food slides down the oesophagus. Talk while eating, and it may close too late.') },
            { svg: picTrachea, alt: q('Khí quản có các vòng sụn và chia thành hai phế quản. Hình phóng to thành khí quản cho thấy tế bào có lông rung đẩy lớp chất nhầy dính bụi ngược lên họng.', 'The trachea has rings of cartilage and splits into two bronchi. Close-up of its wall: cells with cilia, under a layer of dusty mucus that is pushed up to the throat.'),
              text: q('**Khí quản** có nhiều vòng sụn cứng. Bên trong, chất nhầy dính bụi, **lông rung** quét chất nhầy lên họng.',
                'The **trachea** has many stiff rings of cartilage. Inside, mucus traps dust and **cilia** sweep the mucus up to the throat.') }
          ] },
          { type: 'check', question: { id: 'c-nose', type: 'mcq', kind: 'explain',
            prompt: q('Sáng lạnh, An vừa đi nhanh vừa thở bằng miệng. Một lúc sau An thấy họng khô và rát. Vì sao?', 'On a cold morning, An walks fast while breathing through the mouth. Soon An\'s throat feels dry and sore. Why?'),
            options: [
              { text: q('Khí tới họng còn lạnh và khô', 'The air reaching the throat is still cold and dry'), correct: true, feedback: q('Khí đi qua miệng ít được sưởi ấm, làm ẩm hơn khí đi qua mũi.', 'Air through the mouth is warmed and moistened less than air through the nose.') },
              { text: q('Khí tới họng có quá ít oxygen', 'The air reaching the throat has too little oxygen'), feedback: q('Khí vào bằng miệng hay bằng mũi đều có lượng oxygen như nhau.', 'Air holds the same share of oxygen whether it comes in by mouth or nose.') },
              { text: q('Khí tới họng đã thành CO₂', 'The air reaching the throat has turned into CO₂'), feedback: q('Khí không biến thành chất khác trên đường đi. CO₂ từ máu ra phế nang.', 'Air does not turn into something else on the way. CO₂ comes from the blood into the alveoli.') }
            ],
            explain: q('Mũi vừa lọc bụi vừa làm ấm, làm ẩm khí. Nếu họng đau nhiều ngày, con nói với bố mẹ.', 'The nose filters dust and also warms and moistens the air. If your throat stays sore for days, tell a parent.') } },
          { type: 'chain', title: q('Vì sao không khí vào được phổi?', 'How does air get into the lungs?'), items: [
            { svg: picInhale, alt: q('Lồng ngực khi hít vào có cơ hoành hạ thấp và dẹt, xương sườn nâng lên, phổi to ra, mũi tên xanh chỉ không khí đi xuống khí quản.', 'The chest when breathing in: the diaphragm is low and flat, the ribs are lifted, the lungs are big, and blue arrows show air going down the windpipe.'),
              text: q('**Hít vào**: **cơ hoành** co, hạ xuống; **cơ liên sườn** co, nâng xương sườn. Lồng ngực rộng ra, phổi nở theo, khí tràn vào.',
                '**Breathing in**: the **diaphragm** contracts and drops; the **intercostal muscles** lift the ribs. The chest widens, the lungs follow, and air rushes in.') },
            { svg: picExhale, alt: q('Lồng ngực khi thở ra có cơ hoành nhô cao như cái vòm, xương sườn hạ xuống, phổi nhỏ lại, mũi tên xanh chỉ không khí đi ra.', 'The chest when breathing out: the diaphragm is domed and high, the ribs are lower, the lungs are smaller, and blue arrows show air going out.'),
              text: q('**Thở ra** nhẹ thì các cơ ấy chỉ cần dãn ra. Lồng ngực nhỏ lại, đẩy khí ra mà gần như không tốn sức.',
                'In a gentle **breath out**, those muscles simply relax. The chest gets smaller and pushes the air out with almost no effort.') }
          ] },
          { type: 'callout', kind: 'model', text: q('Bình chuông chỉ là **mô hình**: màng cao su thay cơ hoành, bóng thay phổi. Thành bình cứng, còn xương sườn thật thì nâng lên được.',
            'The bell jar is only a **model**: the sheet stands for the diaphragm, the balloons for the lungs. Its wall is stiff, while real ribs can lift.') },
          { type: 'callout', kind: 'myth', text: q('**“Phổi tự phồng lên như bắp cơ.”** Không. Cơ hoành và cơ liên sườn kéo lồng ngực rộng ra, phổi chỉ nở theo.',
            '**“The lungs swell by themselves, like muscles.”** No. The diaphragm and the intercostal muscles widen the chest, and the lungs just follow.') },
          { type: 'check', question: { id: 'c-diaphragm', type: 'mcq', kind: 'explain',
            prompt: q('Con ngồi yên, đặt tay lên bụng và hít vào như thường. Bụng hơi nhô ra. Vì sao?', 'You sit still, rest a hand on your belly and breathe in as usual. Your belly moves out a little. Why?'),
            options: [
              { text: q('Cơ hoành hạ xuống, ép vào các cơ quan trong bụng', 'The diaphragm moves down and presses on the belly organs'), correct: true, feedback: q('Khoang ngực rộng thêm về phía dưới, nên các cơ quan trong bụng bị đẩy ra trước.', 'The chest gains room downwards, so the organs in the belly are pushed forward.') },
              { text: q('Không khí đi xuống bụng và làm bụng căng lên', 'Air goes down into the belly and makes it swell'), feedback: q('Khí chỉ vào tới phế nang trong phổi, không xuống bụng.', 'Air goes only as far as the alveoli in the lungs, not into the belly.') },
              { text: q('Phổi tự phồng to rồi đẩy cơ hoành xuống theo', 'The lungs swell by themselves and push it down'), feedback: q('Phổi không tự phồng được, nó chỉ nở theo lồng ngực. Con nghĩ xem cơ nào làm việc trước.', 'The lungs cannot swell by themselves; they only follow the chest. Think which muscle works first.') }
            ],
            explain: q('Hít vào: cơ hoành co, hạ xuống, lồng ngực rộng ra và khí vào phổi. Thở ra thì ngược lại, bụng xẹp về.', 'Breathing in: the diaphragm contracts and moves down, the chest gets bigger and air enters the lungs. Breathing out is the reverse, and the belly goes back.') } },
          { type: 'chain', title: q('Oxygen vào máu ở đâu?', 'Where does oxygen enter the blood?'), items: [
            { svg: picAlveoli, alt: q('Một lá phổi với cây phế quản chia nhánh nhỏ dần. Hình phóng to đầu một nhánh là chùm phế nang giống chùm nho, có mao mạch quấn quanh.', 'A lung with the bronchi branching smaller and smaller. Close-up of one tip: a bunch of alveoli like grapes, wrapped in capillaries.'),
              text: q('Hai **phế quản** chia nhánh nhỏ dần, tận cùng là hàng trăm triệu **phế nang**. Nhiều túi nhỏ thì chỗ trao đổi rất rộng.',
                'Two **bronchi** branch smaller and smaller, ending in more than a hundred million **alveoli**. So many tiny sacs give a huge surface.') },
            { svg: picLungSite, alt: q('Một phế nang chứa không khí, bên dưới là mao mạch. Máu bên trái màu tím (màu quy ước cho máu nghèo O₂), bên phải màu đỏ (giàu O₂). Mũi tên xanh lá: O₂ từ phế nang vào máu. Mũi tên cam: CO₂ từ máu ra phế nang.', 'An alveolus full of air with a capillary below. The blood is purple on the left (diagram code for low O₂) and red on the right (rich in O₂). Green arrow: O₂ from the alveolus into the blood. Orange arrow: CO₂ from the blood into the alveolus.'),
              text: q('Khí **khuếch tán** từ nơi nhiều sang nơi ít, như mùi cơm lan khắp nhà. Ở phế nang, O₂ vào **mao mạch**, CO₂ ra.',
                'Gases **diffuse** from more to less, as the smell of cooking fills a house. In the alveoli, O₂ enters the **capillaries** and CO₂ leaves.') }
          ] },
          { type: 'check', question: { id: 'c-revise-model', type: 'mcq', kind: 'explain',
            figure: { svg: picReviseModel, alt: q('Hai ô số đo đặt cạnh nhau. Khí hít vào: nhiều O₂, ít CO₂. Khí thở ra: nhiều CO₂, ít O₂ hơn.', 'Two measurement boxes side by side. Air breathed in: more O₂, little CO₂. Air breathed out: more CO₂, less O₂.') },
            prompt: q('Sau khi chạy, Minh đoán thở gấp chỉ để làm mát phổi. Kết quả đo: khí thở ra ít oxygen và nhiều carbon dioxide hơn khí hít vào. Kết luận nào hợp lí?', 'After running, Minh guesses that heavy breathing only cools the lungs. Measured: exhaled air has less oxygen and more carbon dioxide than inhaled air. What follows?'),
            options: [
              { text: q('Cơ thể đã lấy bớt oxygen và thải carbon dioxide', 'The body took some oxygen and gave off carbon dioxide'), correct: true,
                feedback: q('Hai lượng khí đều đổi, nên thở không chỉ để làm mát.', 'Both amounts changed, so breathing does more than cool.') },
              { text: q('Không khí vào phổi rồi ra y nguyên như cũ', 'Air goes into the lungs and comes out just the same'),
                feedback: q('Nếu y nguyên thì hai lượng khí đã không đổi.', 'If it were the same, the two amounts would not have changed.') },
              { text: q('Cơ thể đã dùng hết sạch oxygen trong khí hít vào', 'The body used up all the oxygen in the inhaled air'),
                feedback: q('Kết quả đo chỉ nói ít hơn, không nói là hết.', 'The measurement says less oxygen, not none.') }
            ],
            explain: q('Số liệu buộc Minh sửa mô hình: thở để lấy oxygen và thải carbon dioxide. Oxygen được dùng ở tế bào, con xem lại ở ba khâu của hô hấp.', 'The data make Minh change the model: breathing takes in oxygen and gets rid of carbon dioxide. The oxygen is used in the cells, as the three stages of respiration show.') } },
          { type: 'check', question: { id: 'c-tissue', type: 'mcq', kind: 'explain',
            prompt: q('Ở mao mạch quanh một tế bào cơ đang làm việc, khí O₂ và CO₂ đi theo chiều nào?', 'In the capillaries around a working muscle cell, which way do O₂ and CO₂ go?'),
            options: [
              { text: q('O₂ từ máu vào tế bào, CO₂ từ tế bào vào máu', 'O₂ from blood to cell, CO₂ from cell to blood'), correct: true, feedback: q('Tế bào cơ dùng O₂ liên tục nên có ít O₂, lại tạo ra nhiều CO₂. Mỗi khí đi từ nơi nhiều sang nơi ít.', 'The muscle cell keeps using O₂, so it has little, and it makes plenty of CO₂. Each gas moves from more to less.') },
              { text: q('O₂ từ tế bào vào máu, CO₂ từ máu vào tế bào', 'O₂ from cell to blood, CO₂ from blood to cell'), feedback: q('Tế bào cơ dùng O₂ liên tục. Con xem lúc ấy bên nào nhiều O₂ hơn.', 'A muscle cell keeps using O₂. Think which side then has more of it.') },
              { text: q('Cả O₂ và CO₂ đều đi từ máu vào trong tế bào', 'Both O₂ and CO₂ go from the blood into the cell'), feedback: q('Với CO₂, con nghĩ xem nó được sinh ra ở đâu, rồi so hai bên.', 'For CO₂, think where it is made, then compare the two sides.') }
            ],
            explain: q('Ở phổi và ở tế bào, khí đều đi theo một quy tắc là từ nơi nhiều sang nơi ít. Chỉ khác là hai nơi đó "nhiều, ít" ngược nhau.', 'In the lungs and at the cells, gases follow the same rule: from where there is more to where there is less. Only which side has more is reversed.') } },
          { type: 'chain', title: q('Tế bào cần oxygen, phổi cần khí sạch', 'Cells need oxygen, lungs need clean air'), items: [
            { svg: picTissueSite, alt: q('Mao mạch ở trên, máu bên trái màu đỏ (giàu O₂), bên phải màu tím (màu quy ước cho máu nghèo O₂). Bên dưới là một tế bào có ti thể. Mũi tên xanh lá: O₂ từ máu vào tế bào. Mũi tên cam: CO₂ từ tế bào vào máu.', 'A capillary at the top, red on the left (rich in O₂) and purple on the right (diagram code for low O₂). Below it, a body cell with mitochondria. Green arrow: O₂ from the blood into the cell. Orange arrow: CO₂ from the cell into the blood.'),
              text: q('Trong tế bào, **ti thể** dùng O₂ phân giải glucose, lấy năng lượng cho con chạy, thải CO₂. Đó là **hô hấp tế bào**.',
                'In cells, **mitochondria** use O₂ to break down glucose. This releases energy to run, think and keep warm, plus CO₂. It is **cellular respiration**.') },
            { svg: picSmoke, alt: q('Điếu thuốc lá đang bốc khói, có vòng tròn đỏ gạch chéo cấm hút thuốc.', 'A smoking cigarette inside a red no-smoking sign.'),
              text: q('Khói thuốc lá có nicotine, carbon monoxide và nhiều chất độc hại phổi. Con không hút và tránh xa chỗ có khói.',
                'Tobacco smoke holds nicotine, carbon monoxide and many other poisons that harm the lungs. Do not smoke, and keep away from smoke.') },
            { svg: picMask, alt: q('Một bạn đeo khẩu trang, xung quanh có nhiều hạt bụi.', 'A child wearing a mask, with dust all around.'),
              text: q('Bụi, khói xe, vi khuẩn dễ gây viêm đường hô hấp. Con đeo khẩu trang nơi bụi, trồng cây cho lá giữ bớt bụi.',
                'Dust, traffic fumes and germs can inflame the airways. Wear a mask in dusty places, and plant trees: their leaves catch some dust.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Hô hấp chỉ là hít vào, thở ra.”** Chưa đủ. Có ba khâu: thông khí ở phổi, trao đổi khí ở phổi, trao đổi khí ở tế bào.',
            '**“Respiration just means breathing in and out.”** Not only. It has three stages: ventilation of the lungs, gas exchange in the lungs, gas exchange in the cells.') },
          { type: 'callout', kind: 'warning', text: q('Ăn chậm, không vừa ăn vừa đùa kẻo sặc. Không thi nín thở, không nín thở dưới nước.',
            'Eat slowly and do not joke while eating: you may choke. No breath-holding contests, and never hold your breath underwater.') },
          { type: 'callout', kind: 'warning', text: q('Không đốt than, chạy máy nổ trong phòng kín vì có khí độc CO. Ai khó thở, tím môi: báo ngay người lớn, gọi 115.',
            'No charcoal fires or engines in closed rooms: they give off poisonous CO. Trouble breathing or blue lips: tell an adult at once, call 115.') }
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
            text: q('Đường dẫn khí lọc bụi, làm ấm, làm ẩm khí trên đường vào phổi.', 'The airways clean, warm and moisten air on its way in.') },
          { svg: picChests, alt: q('Lồng ngực khi thở ra (cơ hoành cao) và khi hít vào (cơ hoành thấp).', 'The chest breathing out (diaphragm high) and breathing in (diaphragm low).'),
            text: q('Cơ hoành co thì hít vào, dãn thì thở ra.', 'Diaphragm contracts: breathe in. Relaxes: breathe out.') },
          { svg: picLungSite, alt: q('Phế nang và mao mạch: O₂ vào máu, CO₂ ra phế nang.', 'Alveolus and capillary: O₂ into the blood, CO₂ into the alveolus.'),
            text: q('Ở phế nang, O₂ vào máu, CO₂ ra phế nang.', 'In the alveoli, O₂ enters the blood and CO₂ leaves it.') },
          { svg: picAir, alt: q('Khí thở ra ít O₂ hơn, nhiều CO₂ và hơi nước hơn khí hít vào.', 'Exhaled air has less O₂ and more CO₂ and water vapour than inhaled air.'),
            text: q('Khí thở ra vẫn còn khá nhiều oxygen.', 'Exhaled air still holds quite a lot of oxygen.') },
          { svg: picStages, alt: q('Ba khâu của hô hấp.', 'The three stages of respiration.'),
            text: q('Hô hấp gồm thông khí, trao đổi khí ở phổi và tế bào.', 'Respiration: ventilation, gas exchange in the lungs and in the cells.') },
          { svg: picProtect, alt: q('Không khói thuốc, đeo khẩu trang, trồng cây xanh.', 'No smoke, wear a mask, plant trees.'),
            text: q('Tránh khói thuốc, đeo khẩu trang nơi bụi, trồng cây, tập thể dục.', 'Avoid smoke, wear a mask in dust, plant trees, exercise.') }
        ],
        links: [
          { lesson: 'b8-circulation', note: q('Vòng tuần hoàn nhỏ đưa máu nghèo O₂ tới mao mạch quanh phế nang để nhận O₂, thải CO₂. Vòng tuần hoàn lớn chở O₂ đó tới từng tế bào.',
            'The pulmonary circulation brings blood low in O₂ to the capillaries around the alveoli to pick up O₂ and drop CO₂. The systemic circulation carries that O₂ to every cell.') },
          { lesson: 'b7-respiration', note: q('Ở lớp 7 con học hô hấp tế bào dùng glucose và oxygen tạo năng lượng và thải CO₂. Phổi lấy oxygen cho quá trình ấy và thải CO₂ sinh ra.',
            'In grade 7 you learned cellular respiration uses glucose and oxygen to release energy and CO₂. The lungs supply that oxygen and get rid of the CO₂.') }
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
            prompt: q('Nam nói: "Khí quản mềm hẳn như ống ni lông thì khí dễ qua hơn, vòng sụn chỉ làm vướng." Nam sai ở đâu?', 'Nam says: "Air would pass more easily if the trachea were as soft as a plastic sleeve; the cartilage rings only get in the way." Where is Nam wrong?'),
            options: [
              { text: q('Không có vòng sụn, ống mềm dễ bị xẹp lại', 'Without the rings, a soft tube could collapse'), correct: true, feedback: q('Nếu không có các vòng sụn cứng nâng đỡ, thành khí quản dễ xẹp lại khi hít vào, làm cản trở luồng không khí xuống phổi.', 'Without cartilage rings supporting it, the trachea could collapse as you breathe in, blocking air from reaching the lungs.') },
              { text: q('Không có vòng sụn, bụi không bị giữ', 'Without the rings, dust would not be trapped'), feedback: q('Giữ bụi là việc của chất nhầy, quét bụi lên là việc của lông rung.', 'Trapping dust is the job of mucus, and cilia sweep it up.') },
              { text: q('Không có vòng sụn, thức ăn không xuống được', 'Without the rings, food could not go down'), feedback: q('Thức ăn đi theo thực quản ở phía sau khí quản; khí quản chỉ dẫn không khí tới hai phế quản.', 'Food travels down the oesophagus behind the trachea; the trachea only carries air to the two bronchi.') },
              { text: q('Không có vòng sụn, khí không được đẩy xuống phổi', 'Without the rings, air would not be pushed down'), feedback: q('Vòng sụn không co bóp. Khí vào phổi là do lồng ngực rộng ra.', 'The rings do not squeeze. Air enters the lungs because the chest gets bigger.') }
            ],
            explain: q('Các vòng sụn ở khí quản giúp đường thở luôn mở rộng, không bị xẹp khi không khí đi qua liên tục.', 'Cartilage rings in the trachea keep the airway wide open so it does not collapse as air flows through.') },

          { id: 'p-hole', type: 'mcq', kind: 'what-if',
            figure: { svg: picHole, alt: q('Bình chuông có một lỗ thủng ở thành bình. Màng cao su chưa kéo, hai quả bóng còn nhỏ.', 'A bell jar with a hole in its wall. The rubber sheet is not pulled yet and the two balloons are small.') },
            prompt: q('Nếu thành bình chuông bị thủng một lỗ, kéo màng cao su xuống thì quả bóng thế nào?', 'If the wall of the bell jar has a hole, what happens to the balloons when you pull the sheet down?'),
            options: [
              { text: q('Bóng phồng rất ít vì khí lọt qua lỗ vào bình', 'They hardly swell as air leaks in through the hole'), correct: true, feedback: q('Khi bình rộng ra, khí bên ngoài tràn vào bình qua lỗ, nên không cần vào bóng. Lồng ngực thật cũng phải kín thì phổi mới nở được.', 'As the jar gets bigger, outside air flows in through the hole and does not need to go into the balloons. A real chest must be sealed too, or the lungs cannot swell.') },
              { text: q('Bóng vẫn phồng như cũ vì lỗ nhỏ', 'They swell normally despite the small hole'), feedback: q('Lỗ nhỏ khí vẫn qua được. Con nghĩ xem khi bình rộng ra, khí bên ngoài có mấy lối để vào.', 'Air can pass through even a small hole. When the jar gets bigger, how many ways in does outside air have?') },
              { text: q('Bóng phồng to gấp đôi vì khí vào từ cả hai lối', 'They swell twice as much with air entering two ways'), feedback: q('Lỗ ở thành bình không nối với bóng. Con dò xem khí qua lỗ thì đến chỗ nào.', 'The hole in the wall does not lead to the balloons. Trace where air coming through it ends up.') }
            ],
            explain: q('Phổi nở được là nhờ lồng ngực kín. Lồng ngực rộng ra thì khí chỉ có một đường đi vào là qua đường dẫn khí.', 'The lungs can swell because the chest is sealed. When it gets bigger, the only way for air to come in is through the airways.') },

          { id: 'p-exhaled', type: 'multi', kind: 'explain',
            prompt: q('Trời lạnh, Na trùm chăn kín cả đầu một lúc. So với khí ngoài phòng, khí dưới chăn thế nào? Chọn mọi ý đúng.', 'It is cold and Na pulls the blanket right over the head for a while. Compared with the air in the room, what is the air under the blanket like? Choose every true statement.'),
            options: [
              { text: q('Ít oxygen hơn', 'Less oxygen'), correct: true, feedback: q('Một phần oxygen đã vào máu ở phế nang.', 'Some of the oxygen entered the blood in the alveoli.') },
              { text: q('Nhiều carbon dioxide hơn', 'More carbon dioxide'), correct: true, feedback: q('CO₂ từ máu ra phế nang rồi theo khí thở ra ngoài.', 'CO₂ left the blood in the alveoli and goes out with the breath.') },
              { text: q('Nhiều hơi nước hơn', 'More water vapour'), correct: true, feedback: q('Khí đi qua đường thở ẩm nên mang theo nhiều hơi nước. Hà hơi vào gương lạnh, con thấy gương mờ.', 'The air picks up water in the moist airways. Breathe on a cold mirror and it mists up.') },
              { text: q('Không còn chút oxygen nào', 'No oxygen at all'), feedback: q('Phổi chỉ lấy một phần oxygen. Khí thở ra vẫn còn khá nhiều oxygen.', 'The lungs take only part of the oxygen. Exhaled air still has quite a lot.') },
              { text: q('Không còn khí nitrogen', 'No nitrogen left'), feedback: q('Cơ thể không dùng khí nitrogen trong không khí, nên nitrogen vào bao nhiêu thì ra gần như bấy nhiêu.', 'The body does not use the nitrogen in air, so about as much goes out as came in.') }
            ],
            explain: q('Dưới chăn dồn lại nhiều khí thở ra: ít O₂, nhiều CO₂ và hơi nước hơn, còn nitrogen gần như không đổi. Khi ngủ, con để hở mặt cho có khí mới.', 'Exhaled air collects under the blanket: less O₂, more CO₂ and water vapour, with nitrogen hardly changed. When you sleep, keep your face uncovered for fresh air.') },

          { id: 'p-hold', type: 'mcq', kind: 'predict',
            prompt: q('Khi thông khí ở phổi tạm dừng trong giây lát, lượng O₂ và CO₂ trong phế nang đổi thế nào?', 'When lung ventilation pauses briefly, how do the amounts of O₂ and CO₂ in the alveoli change?'),
            options: [
              { text: q('O₂ giảm dần, CO₂ tăng dần', 'O₂ goes down, CO₂ goes up'), correct: true, feedback: q('Máu vẫn lấy O₂ và thải CO₂ vào phế nang, mà không có khí mới vào thay. Vì thế ta sớm thấy khó chịu và cần thở ngay.', 'The blood keeps taking O₂ and adding CO₂, and no fresh air comes in. That is why you soon feel you must breathe.') },
              { text: q('O₂ tăng dần, CO₂ giảm dần', 'O₂ goes up, CO₂ goes down'), feedback: q('O₂ trong phế nang đến từ khí hít vào. Con nghĩ xem lúc không thở thì lấy O₂ mới ở đâu.', 'The O₂ in the alveoli comes from air breathed in. With no breathing, where would new O₂ come from?') },
              { text: q('Cả O₂ và CO₂ giữ nguyên', 'Both O₂ and CO₂ stay the same'), feedback: q('Thông khí dừng nhưng trao đổi khí ở phế nang vẫn tiếp tục, vì máu vẫn chảy qua mao mạch.', 'Breathing stops, but gas exchange in the alveoli goes on, because blood keeps flowing through the capillaries.') }
            ],
            explain: q('Thông khí làm mới khí trong phế nang để O₂ luôn cao và CO₂ luôn thấp. Lưu ý: không thi nín thở và tuyệt đối không nín thở dưới nước.', 'Ventilation refreshes alveolar air to keep O₂ high and CO₂ low. Safety note: never compete at holding your breath and never hold your breath underwater.') },

          { id: 'p-stuffy', type: 'mcq', kind: 'what-if',
            figure: { svg: picStuffy, alt: q('Ba bạn tập thể dục trong phòng đóng kín cửa ra vào và cửa sổ.', 'Three students exercising in a room with the door and the window shut.') },
            prompt: q('Nhiều bạn tập thể dục 40 phút trong phòng đóng kín, ai cũng thấy ngột ngạt. Cách nào thật sự thay được không khí trong phòng?', 'Many students exercise for 40 minutes in a shut room, and everyone finds it stuffy. Which action really renews the air in the room?'),
            options: [
              { text: q('Mở cửa ở hai phía cho gió lùa qua phòng', 'Open doors and windows on two sides'), correct: true,
                feedback: q('Khí mới vào một phía, khí cũ trong phòng ra phía kia.', 'Fresh air comes in on one side and the old air leaves on the other.') },
              { text: q('Vẫn đóng kín cửa và bật thêm một chiếc quạt', 'Keep everything shut and turn on another fan'),
                feedback: q('Quạt làm mát da, nhưng chỉ thổi đi thổi lại chính khí cũ trong phòng.', 'A fan cools the skin, but it only moves the same old air around the room.') },
              { text: q('Xịt nước hoa cho căn phòng thơm trở lại', 'Spray perfume so that the room smells nice'),
                feedback: q('Nước hoa chỉ che mùi. Khí cũ vẫn ở nguyên trong phòng.', 'Perfume only covers the smell. The old air is still in the room.') }
            ],
            explain: q('Người tập liên tục lấy O₂, thải CO₂, hơi nóng và hơi ẩm, nên phòng cần khí mới. Ai choáng hay khó thở: ra chỗ thoáng, báo ngay người lớn, gọi 115.', 'People exercising keep taking in O₂ and giving off CO₂, heat and moisture, so the room needs fresh air. Anyone who feels faint or struggles to breathe: go to fresh air, tell an adult at once, call 115.') },

          { id: 'p-volume', type: 'numeric', kind: 'compute',
            prompt: q('Ở người trưởng thành nghỉ ngơi, mỗi lần thở bình thường đưa vào phổi khoảng 500 mL không khí, với nhịp khoảng 16 lần mỗi phút. Mỗi phút có khoảng bao nhiêu mL không khí vào phổi?', 'In a resting adult, each normal breath takes about 500 mL of air into the lungs at about 16 breaths a minute. About how many mL of air enter the lungs each minute?'),
            answer: 8000, tolerance: 0, unit: q('mL', 'mL'),
            commonErrors: [
              { value: 516, feedback: q('Con đã cộng 500 với 16. Mỗi lần thở có khoảng 500 mL, thở 16 lần thì phải nhân.', 'You added 500 and 16. Each breath is about 500 mL and there are 16 breaths, so multiply.') },
              { value: 800, feedback: q('Con thiếu một chữ số 0. Thử tính 500 × 10 trước rồi cộng thêm 500 × 6.', 'A zero is missing. Try 500 × 10 first, then add 500 × 6.') }
            ],
            wrongFeedback: q('Con lấy lượng khí của một lần thở nhân với số lần thở trong một phút.', 'Multiply the air in one breath by the number of breaths in a minute.'),
            explain: q('500 × 16 = 8 000 mL, tức là khoảng 8 lít không khí mỗi phút ở người trưởng thành nghỉ ngơi. Khi vận động mạnh, con số này tăng lên nhiều lần.', '500 × 16 = 8,000 mL, about 8 litres of air a minute in a resting adult. During heavy exercise, this number grows several times.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Hệ hô hấp làm việc cả ngày lẫn đêm, lúc con ngủ cũng như lúc con chạy. Con thử dùng điều vừa học cho những chuyện quanh mình.', 'Your respiratory system works day and night, while you sleep and while you run. Use what you have learned on things around you.'),
        figure: { svg: picStages, alt: q('Ba khâu của hô hấp: thông khí ở phổi, trao đổi khí ở phổi, trao đổi khí ở tế bào.', 'The three stages of respiration: ventilation, gas exchange in the lungs, gas exchange in the cells.') },
        questions: [
          { id: 'a-circulation', type: 'mcq', kind: 'connect',
            figure: { svg: picBreathCirc, alt: q('Phế nang có khí mới đi vào. Mạch máu bên dưới có một chỗ bị tắc, phần mạch sau chỗ tắc là dấu hỏi.', 'Fresh air enters an alveolus. The vessel below it is blocked at one point, with a question mark after the blockage.') },
            prompt: q('Nối với bài tuần hoàn: một cục máu đông làm tắc mạch đưa máu tới một vùng phổi. Vùng ấy vẫn nhận khí mới. O₂ ở đó sẽ thế nào?', 'Link to the circulation lesson: a clot blocks the vessel that brings blood to one part of the lung. That part still gets fresh air. What happens to the O₂ there?'),
            options: [
              { text: q('Khó vào cơ thể, vì thiếu máu tới nhận', 'It can hardly enter, as little blood comes for it'), correct: true, feedback: q('Có khí mới vẫn chưa đủ. O₂ phải sang được máu rồi nhờ máu chở đi.', 'Fresh air is not enough. O₂ has to pass into blood and be carried away by it.') },
              { text: q('Vẫn vào đủ, vì phế nang đầy khí mới', 'It enters as usual, as the alveoli have fresh air'), feedback: q('Con nhìn phía dưới phế nang trong hình. Ra khỏi phế nang, O₂ cần thứ gì chở đi?', 'Look below the alveolus in the picture. Once O₂ leaves the alveolus, what has to carry it?') },
              { text: q('Vào nhiều hơn, vì O₂ dồn lại trong phổi', 'More of it enters, as O₂ piles up in the lung'), feedback: q('Dồn lại trong phổi thì vẫn chưa tới tế bào. Con nghĩ xem bước tiếp theo của O₂ là gì.', 'O₂ piled up in the lung has not reached any cell. Think what its next step should be.') },
              { text: q('Vẫn tới tế bào, vì O₂ tự lan khắp người', 'It still reaches cells, spreading by itself'), feedback: q('Khí khuếch tán chỉ kịp qua quãng rất ngắn như thành phế nang. Từ phổi tới chân thì quá xa.', 'Diffusion is quick enough only over tiny distances, like the alveolus wall. From lung to leg is far too long.') }
            ],
            explain: q('Phổi và mạch máu phải cùng làm việc thì oxygen mới tới tế bào. Ai bỗng nhiên khó thở hay đau ngực thì báo ngay người lớn, gọi 115.', 'Lungs and blood vessels must work together to bring oxygen to the cells. If someone is suddenly short of breath or has chest pain, tell an adult at once and call 115.') },

          { id: 'a-glucose', type: 'mcq', kind: 'connect',
            prompt: q('Để tế bào phân giải đường glucose tạo năng lượng cho cơ thể hoạt động, tế bào cần thêm khí oxygen. Khí oxygen đó đi theo con đường nào tới tế bào?', 'To break down glucose for energy, body cells also need oxygen. Which route brings that oxygen to the cells?'),
            options: [
              { text: q('Từ không khí, qua phổi rồi theo máu tới tế bào', 'From air, through the lungs and blood to the cells'), correct: true, feedback: q('Phổi lấy O₂ từ không khí vào máu, máu chở O₂ tới từng tế bào cho ti thể dùng.', 'The lungs take O₂ from the air into the blood, and the blood carries it to every cell for the mitochondria to use.') },
              { text: q('Do tế bào tự tạo ra ngay khi phân giải glucose', 'The body cell produces it directly from glucose'), feedback: q('Tế bào động vật không tạo ra oxygen. Khi phân giải glucose, tế bào còn dùng hết oxygen đi.', 'Animal cells do not make oxygen. Breaking down glucose uses oxygen up.') },
              { text: q('Từ thức ăn, ruột non hấp thụ rồi đưa vào máu', 'From food, absorbed into blood in the small intestine'), feedback: q('Ruột non hấp thụ chất dinh dưỡng như glucose. Oxygen là chất khí, con nghĩ xem cơ quan nào lo việc ấy.', 'The small intestine absorbs nutrients such as glucose. Oxygen is a gas; think which organs handle it.') }
            ],
            explain: q('Hệ tiêu hoá đưa glucose, hệ hô hấp đưa oxygen vào máu, rồi máu chở cả hai tới tế bào để ti thể giải phóng năng lượng.', 'Digestion supplies the glucose and breathing supplies the oxygen; the blood takes both to the cells, where mitochondria use them to release energy.') },

          { id: 'a-run', type: 'mcq', kind: 'real-world',
            prompt: q('Đang chạy bứt tốc trên đường chạy sân trường, bạn học sinh thấy lồng ngực phồng xẹp nhanh và sâu hơn hẳn. Điều đó giúp ích gì cho hô hấp?', 'During a fast sprint on the school track, a student notices their chest rising and falling faster and deeper. How does this help breathing?'),
            options: [
              { text: q('Đưa nhiều khí mới vào phế nang để nạp O₂, thải CO₂ kịp', 'Refreshes alveolar air faster to load O₂ and clear CO₂'), correct: true, feedback: q('Cơ hoành và cơ liên sườn làm việc mạnh hơn giúp thông khí ở phổi tăng nhanh, giữ chênh lệch nồng độ để nạp đủ O₂ và thải kịp CO₂.', 'The diaphragm and intercostal muscles work harder to increase lung ventilation, keeping alveoli refreshed to load O₂ and clear CO₂.') },
              { text: q('Giúp phổi tự co bóp mạnh hơn để bơm thẳng khí xuống chân', 'Makes the lungs pump air straight down to the legs'), feedback: q('Phổi không có cơ tự co bóp và không bơm khí thẳng tới chân; phổi chỉ trao đổi khí với máu ở phế nang.', 'The lungs have no muscles and do not pump air to the legs; they exchange gases with blood in the alveoli.') },
              { text: q('Bù lại vì không khí ngoài sân chạy đột ngột ít O₂ hơn hẳn', 'Makes up for outdoor track air suddenly having less O₂'), feedback: q('Không khí ngoài sân vẫn có tỉ lệ O₂ như trước lúc chạy. Con tìm xem thứ gì trong cơ thể đã thay đổi.', 'The air on the track has the same share of O₂ as before the run. Look for what has changed inside the body.') }
            ],
            explain: q('Khi chạy nhanh, cơ hoành và cơ liên sườn hoạt động mạnh hơn giúp tăng thông khí ở phổi, nhờ đó phế nang luôn đủ O₂ và thải kịp CO₂.', 'During a sprint, the diaphragm and intercostal muscles work harder to boost ventilation so alveoli stay rich in O₂ and clear CO₂ quickly.') },

          { id: 'a-altitude', type: 'mcq', kind: 'real-world',
            figure: { svg: picAltitude, alt: q('Hình minh hoạ so sánh mật độ hạt O₂ ở đồng bằng (dày) và trên đỉnh núi cao (thưa hơn hẳn).', 'Diagram comparing O₂ density at lowland (denser) versus a high mountain peak (sparser).') },
            prompt: q('Khi leo lên đỉnh núi cao nơi không khí loãng hơn (mỗi hơi hít vào chứa ít oxygen hơn đồng bằng), vì sao người mới lên thường thở nhanh hơn dù đi chậm?',
              'On a high mountain where air is thinner (each breath holds less oxygen than at sea level), why do newcomers breathe faster even while walking slowly?'),
            options: [
              { text: q('Tăng số hơi thở mỗi phút để nạp đủ oxygen cho tế bào', 'Take more breaths a minute so cells get enough oxygen'), correct: true,
                feedback: q('Mỗi hơi hít vào lấy được ít O₂ hơn, nên cơ thể tự tăng nhịp thở để tổng lượng oxygen đưa vào máu vẫn đáp ứng nhu cầu tế bào.', 'Since each breath brings in less O₂, the body raises breathing rate so total oxygen reaching cells stays sufficient.') },
              { text: q('Trên núi cao lạnh nên phổi co bóp tạo nhiệt', 'Mountain air is cold, so lungs pump for heat'),
                feedback: q('Phổi không tự co bóp để tạo nhiệt. Trời lạnh ở đồng bằng, ngồi yên con đâu có thở gấp.', 'Lungs do not pump to make heat. On a cold day at sea level, sitting still does not make you breathe fast.') },
              { text: q('Vì trên núi cao có quá nhiều oxygen làm cơ hoành co liên tục', 'Because high mountains have too much oxygen, forcing rapid breaths'),
                feedback: q('Càng lên cao không khí càng loãng nên lượng oxygen trong mỗi lít không khí ít đi, không phải nhiều lên.', 'Higher altitude has thinner air with less oxygen per litre, not more.') }
            ],
            explain: q('Không khí trên núi cao loãng nên mỗi hơi chứa ít O₂ hơn; thở nhanh hơn giúp cơ thể vẫn lấy đủ O₂ cho hô hấp tế bào.',
              'Thinner mountain air holds less O₂ per breath, so faster breathing helps supply enough O₂ for cellular respiration.') },

          { id: 'a-smoke', type: 'mcq', kind: 'real-world',
            prompt: q('Vì sao người hút thuốc lá lâu năm hay ho và có nhiều đờm?', 'Why do long-time smokers often cough and bring up a lot of phlegm?'),
            options: [
              { text: q('Khói thuốc làm hỏng lông rung, chất nhầy đọng lại', 'Smoke damages the cilia, so mucus builds up'), correct: true, feedback: q('Lông rung hỏng thì không quét được chất nhầy dính bụi lên họng. Chất nhầy đọng lại, cơ thể phải ho để tống ra.', 'With damaged cilia, the dusty mucus is not swept up to the throat. It builds up, and the body has to cough it out.') },
              { text: q('Khói thuốc chỉ đọng ở miệng, không xuống tới phổi', 'Smoke stays in the mouth, away from lungs'), feedback: q('Khói thuốc theo đường dẫn khí xuống tận phế nang, nên hại cả khí quản, phế quản và phổi.', 'Smoke travels down the airways all the way to the alveoli, harming the trachea, bronchi and lungs.') },
              { text: q('Khói thuốc làm cơ hoành yếu đi nên người hút phải ho', 'Smoke weakens the diaphragm, so smokers cough'), feedback: q('Ho không phải là cách thở. Ho là phản xạ tống chất nhầy và bụi ra khỏi đường dẫn khí.', 'Coughing is not a way of breathing. It is a reflex that clears mucus and dust from the airways.') }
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
            back: q('Không, phổi không có cơ để tự phồng lên. Phổi nở hay co là nhờ lồng ngực to ra hay nhỏ lại.', 'No, they have no muscle to swell themselves. They get bigger or smaller because the chest does.') },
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
   "vi": "Một bạn học sinh mặc áo ấm, quàng khăn, đeo ba lô đứng giữa hai hàng cây mờ sương.",
   "en": "A student in a warm jacket and scarf, with a backpack, standing between two rows of misty trees."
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
