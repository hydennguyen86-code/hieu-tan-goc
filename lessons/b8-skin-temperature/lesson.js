/* b8-skin-temperature - Skin and thermoregulation (Science 8, Chapter VII, Lesson 39, SGK KHTN 8 KNTT pp. 160-164).
 * Reuses drawing helpers from lessons/b8-skin-temperature/widgets.js so pictures and lab stay consistent.
 * Nguồn bản 6 (đọc 26/12/2026; chỉ lấy ý):
 *   thân nhiệt 36,5–37,5 °C, mồ hôi bay hơi lấy nhiệt: OpenStax, Anatomy and Physiology 2e, 24.6, https://openstax.org/books/anatomy-and-physiology-2e/pages/24-6-energy-and-heat-balance
 *   lớp tế bào chết chặn vi khuẩn và giữ nước, lớp bì có mạch máu, dây thần kinh, mỡ cất năng lượng và giữ ấm: OpenStax 5.1, .../pages/5-1-layers-of-the-skin
 *   mạch dãn, mạch co (nhất là đầu ngón và chóp mũi), thụ quan: OpenStax 5.3, .../pages/5-3-functions-of-the-integumentary-system
 *   da ấm lên thì mạch dãn, lạnh đi thì mạch co tại chỗ: Charkoudian 2003, Mayo Clin Proc (PubMed 12744548, tóm tắt), https://doi.org/10.4065/78.5.603
 *   gió lấy nhiệt: https://www.weather.gov/safety/cold-wind-chill-chart ; áo ướt khi trời gió: https://medlineplus.gov/ency/article/000038.htm
 *   mũi tiêm dưới da vào lớp mỡ (MMR): https://www.cdc.gov/vaccines/hcp/imz-best-practices/vaccine-administration.html ; chai tay: https://www.nhs.uk/conditions/corns-and-calluses/
 *   bọng nước: https://www.nhs.uk/conditions/blisters/ ; nấm chân: https://www.nhs.uk/conditions/athletes-foot/ ; vết trầy còn đất: https://www.nhs.uk/conditions/cuts-and-grazes/
 *   da nứt, da nóng sưng đau: https://www.nhs.uk/conditions/cellulitis/ ; kem dưỡng: https://www.aad.org/public/everyday-care/skin-care-basics/dry/dermatologists-tips-relieve-dry-skin
 *   ô tô đỗ: https://www.cdc.gov/heat-health/risk-factors/infants-and-children.html ; khí CO: https://www.cdc.gov/carbon-monoxide/about/index.html
 * Nguồn y khoa (đọc 24/12/2026; chỉ lấy ý, lời tự viết):
 *   say nắng: https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/ , https://medlineplus.gov/ency/article/000056.htm
 *   bỏng: https://www.nhs.uk/conditions/burns-and-scalds/ , https://www.nhs.uk/conditions/burns-and-scalds/treatment/ , https://www.mayoclinic.org/first-aid/first-aidburns/basics/art-20056649
 *   quạt khi quá nóng: https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health ; mụn: https://www.nhs.uk/conditions/acne/causes/
 */
(function (root) {
  'use strict';
  var KL = root.KL, T = KL.svg.t, arrow = KL.svg.arrow;
  var M = KL.widgets['b8-skin-temperature/thermo-lab'].model, D = M.draw;
  var INK = '#1e293b', MUTED = '#475569', HEAT = '#c2410c', COLD = '#1d4ed8', GREEN = '#15803d', TEAL = '#0f766e';

  function q(vi, en) { return { vi: vi, en: en }; }
  function search(text) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(text); }
  function pic(inner, h) {
    h = h || 260;
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>';
  }
  function lab(x, y, vi, en, color, size, anchor) { return T(x, y, vi, en, { size: size || 23, weight: 700, fill: color || INK, anchor: anchor || 'middle' }); }

  /* ---------------- figures (>=23px VI/shared, real anatomical/physical drawings) ---------------- */
  var picHot = pic(D.thermoSvg('hot'), 296);
  var picCold = pic(D.thermoSvg('cold'), 296);
  var picLayers = pic(D.layersSvg(), 304);   // used by the review card
  var picFat = pic(D.layersSvg({ active: 'fat' }), 304);
  var picClean = pic(D.careSvg('clean'), 290);

  /* ---- open-source idea batch 1 (OpenSciEd 6.2 / 6.3, idea only; drawings and wording our own) ---- */
  var BLOOD = '#dc2626', SWEAT = '#0284c7', EPI = '#fed7aa', EPI_EDGE = '#c2410c', DERM = '#fecdd3', DERM_EDGE = '#e11d48', HAIR = '#78350f', MUSCLE = '#be123c';
  function path(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function dot(cx, cy, r, fill, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>'; }
  function num(x, y, s, color, size) { return T(x, y, s, s, { size: size || 23, weight: 700, fill: color, anchor: 'middle' }); }
  function rect(x, y, w, h, fill, stroke, r, k) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (k || 2) + '"/>'; }
  function ring(x, y, r, fill, stroke, w, cls) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + w + '"/>'; }
  function wet(x, y, r) { return ring(x, y, r || 5, '#38bdf8', '#0284c7', 1.5, 'sweat-drop'); }
  function thermometer(x, h, color) { return rect(x - 9, 34, 18, 104, '#fff', INK, 9, 2.5) + '<rect x="' + (x - 4) + '" y="' + (138 - h) + '" width="8" height="' + h + '" rx="3" fill="' + color + '"/>' + ring(x, 146, 15, color, INK, 2.5); }

  /* Hook: a cold morning, cold hands, a question mark on the belly; the number inside is only asked */
  var picHook = pic(thermometer(48, 26, COLD) + num(48, 196, '9 °C', COLD) +
    path('M176,150 Q138,152 116,124', '#0f766e', 24) + ring(110, 114, 13, '#dbeafe', COLD, 3) + path('M224,150 Q256,176 252,206', '#0f766e', 24) + ring(252, 214, 13, '#dbeafe', COLD, 3) +
    rect(162, 118, 76, 108, '#0f766e', '#134e4a', 24, 3) + ring(200, 72, 38, '#fde8d0', '#d6a77a', 3) + dot(187, 66, 4, INK) + dot(213, 66, 4, INK) + path('M188,86 Q200,94 212,86', INK, 3) +
    ring(200, 182, 25, '#ffffff', '#7c3aed', 3) + num(200, 192, '?', '#7c3aed', 30) +
    lab(322, 176, 'tay lạnh', 'cold hands', COLD) + lab(200, 262, 'Trong bụng An bao nhiêu độ?', 'How warm is it inside An?', INK), 300);

  /* The four jobs of skin: shield, heat, touch, sweat */
  var picRoles = pic([[8, 8], [204, 8], [8, 150], [204, 150]].map(function (p) { return rect(p[0], p[1], 188, 134, '#ffffff', '#cbd5e1', 14, 2); }).join('') +
    '<path d="M102,20 L132,30 Q132,66 102,82 Q72,66 72,30 Z" fill="#bbf7d0" stroke="' + GREEN + '" stroke-width="3"/>' + lab(102, 107, 'bảo vệ', 'protects', GREEN) +
    rect(291, 18, 14, 44, '#ffffff', INK, 7, 2.5) + ring(298, 70, 11, HEAT, INK, 2.5) + path('M298,66 L298,36', HEAT, 5) + lab(298, 107, 'thân nhiệt', 'temperature', HEAT) +
    path('M62,176 L104,196', '#b98a5a', 20) + path('M62,176 L104,196', '#fde8d0', 14) + path('M97,188 L105,192', '#f9a8a8', 6) + path('M122,180 Q132,196 122,212 M138,174 Q152,196 138,218', '#7c3aed', 4) + lab(102, 250, 'cảm nhận', 'senses', '#6d28d9') +
    '<path d="M298,156 Q276,188 280,200 Q286,216 298,216 Q310,216 316,200 Q320,188 298,156 Z" fill="#7dd3fc" stroke="' + SWEAT + '" stroke-width="3"/>' + lab(298, 250, 'bài tiết', 'excretes', '#0369a1'), 292);
  var picEpi = pic(D.layersSvg({ active: 'epidermis' }), 304), picDerm = pic(D.layersSvg({ active: 'dermis' }), 304);
  var picWide = pic(D.flowSvg('wide', q('Mạch dãn', 'Wide vessel')), 300), picNarrow = pic(D.flowSvg('narrow', q('Mạch co', 'Narrow vessel')), 300);

  /* A drop on the skin takes heat from below and leaves as vapour */
  var picSweat = pic(rect(20, 150, 360, 22, EPI, EPI_EDGE, 4) + rect(20, 172, 360, 74, DERM, DERM_EDGE, 4) +
    '<path class="drop" d="M150,150 Q152,116 200,114 Q248,116 250,150 Z" fill="#7dd3fc" stroke="' + SWEAT + '" stroke-width="3"/>' +
    [[164, 92], [188, 74], [212, 90], [234, 72], [176, 48], [220, 46]].map(function (p) { return dot(p[0], p[1], 6, '#60a5fa', 'vapour'); }).join('') +
    [170, 200, 230].map(function (x) { return '<g class="heat-in">' + arrow(x, 224, x, 160, HEAT, 5) + '</g>'; }).join('') +
    lab(262, 56, 'hơi nước', 'vapour', '#0369a1', 23, 'start') + lab(262, 206, 'nhiệt', 'heat', HEAT, 23, 'start'), 262);

  /* A closed car in the sun: crossed out */
  var picCar = pic(ring(58, 50, 24, '#fbbf24', '#d97706', 3) + path('M92,64 L128,80 M76,84 L100,112', '#d97706', 5) +
    '<path d="M96,160 L128,108 Q132,102 140,102 L252,102 Q260,102 264,108 L296,160 Z" fill="#fecaca" stroke="' + INK + '" stroke-width="4"/>' + path('M196,102 L196,160', INK, 4) +
    rect(64, 158, 272, 48, '#475569', INK, 14, 3) + ring(122, 206, 21, INK, '#cbd5e1', 5) + ring(278, 206, 21, INK, '#cbd5e1', 5) +
    path('M314,38 L362,86 M362,38 L314,86', '#b91c1c', 10) + lab(200, 258, 'Xe phơi nắng, đóng kín', 'A closed car in the sun', '#b91c1c'), 296);

  /* A closed room with a charcoal stove and CO spreading */
  var picCoal = pic(rect(24, 16, 352, 186, '#fffbeb', '#92400e', 8, 4) + rect(44, 40, 66, 70, '#bae6fd', '#475569', 4, 3) + path('M77,40 L77,110 M44,75 L110,75', '#475569', 3) +
    '<path d="M160,150 L240,150 L230,196 L170,196 Z" fill="#a8a29e" stroke="' + INK + '" stroke-width="3"/>' + [176, 200, 224].map(function (x) { return ring(x, 144, 11, '#dc2626', INK, 3); }).join('') +
    [[150, 100], [200, 84], [250, 104], [300, 70], [330, 130], [286, 156], [96, 150]].map(function (p) { return ring(p[0], p[1], 9, '#cbd5e1', '#475569', 2, 'co'); }).join('') +
    lab(200, 240, 'CO không màu, không mùi', 'CO: no colour, no smell', '#b91c1c'), 278);

  /* Mục 1: hot | cold skin cross-sections side by side (>=23px VI, >=18px EN, exact test labels & heights) */
  function skinColumn(hot) {
    var x0 = hot ? 6 : 210, cx = x0 + 92, c = hot ? HEAT : COLD, s = '';
    s += '<g class="col" data-env="' + (hot ? 'hot' : 'cold') + '">';
    s += '<rect x="' + x0 + '" y="6" width="184" height="338" rx="12" fill="#fff" stroke="' + c + '" stroke-width="2.5"/>';
    s += '<path d="M' + (x0 + 1.25) + ',70 L' + (x0 + 1.25) + ',18 Q' + (x0 + 1.25) + ',7.25 ' + (x0 + 12) + ',7.25 L' + (x0 + 172) + ',7.25 Q' + (x0 + 182.75) + ',7.25 ' + (x0 + 182.75) + ',18 L' + (x0 + 182.75) + ',70 Z" fill="' + (hot ? '#ffedd5' : '#dbeafe') + '"/>';
    s += lab(cx, 34, hot ? 'Nóng 38 °C' : 'Lạnh 10 °C', hot ? 'Hot, 38 °C' : 'Cold, 10 °C', c, 23);
    /* skin: epidermis 114..124, dermis 124..172 */
    s += '<rect x="' + (x0 + 8) + '" y="114" width="168" height="10" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>';
    s += '<rect x="' + (x0 + 8) + '" y="124" width="168" height="48" fill="' + DERM + '" stroke="' + DERM_EDGE + '" stroke-width="1.5"/>';
    /* capillary loop (y ~ 156): thick = dilated, thin = constricted */
    s += path('M' + (x0 + 22) + ',170 L' + (x0 + 22) + ',150 Q' + (x0 + 22) + ',134 ' + (x0 + 42) + ',134 Q' + (x0 + 62) + ',134 ' + (x0 + 62) + ',150 L' + (x0 + 62) + ',170', BLOOD, hot ? 9 : 3.5, ' class="capillary" data-state="' + (hot ? 'dilated' : 'constricted') + '"');
    /* hair follicle + shaft */
    s += '<ellipse cx="' + (x0 + 102) + '" cy="162" rx="6" ry="9" fill="#fde68a" stroke="' + HAIR + '" stroke-width="1.5"/>';
    if (hot) s += path('M' + (x0 + 102) + ',162 Q' + (x0 + 106) + ',120 ' + (x0 + 132) + ',86', HAIR, 4, ' class="hair" data-state="relaxed"') + path('M' + (x0 + 105) + ',152 Q' + (x0 + 118) + ',144 ' + (x0 + 128) + ',126', MUSCLE, 3, ' class="hair-muscle"');
    else {
      s += '<path class="goosebump" d="M' + (x0 + 86) + ',114 Q' + (x0 + 102) + ',100 ' + (x0 + 118) + ',114 Z" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>';
      s += path('M' + (x0 + 102) + ',162 L' + (x0 + 102) + ',82', HAIR, 4, ' class="hair" data-state="upright"') + path('M' + (x0 + 104) + ',150 Q' + (x0 + 114) + ',140 ' + (x0 + 120) + ',126', MUSCLE, 5, ' class="hair-muscle"');
    }
    /* sweat gland and duct */
    var gland = hot ? SWEAT : '#94a3b8';
    s += path('M' + (x0 + 150) + ',150 L' + (x0 + 150) + ',114', gland, 3);
    s += '<circle class="gland" cx="' + (x0 + 150) + '" cy="158" r="9" fill="' + (hot ? '#dbeafe' : '#f1f5f9') + '" stroke="' + gland + '" stroke-width="2.5"/>';
    if (hot) [[144, 106], [156, 100], [150, 90]].forEach(function (p) { s += dot(x0 + p[0], p[1], 4.5, SWEAT, 'sweat-drop'); });
    /* heat leaving the skin */
    if (hot) [22, 42, 62].forEach(function (dx) { s += '<g class="heat-out">' + arrow(x0 + dx, 110, x0 + dx, 80, HEAT, 4) + '</g>'; });
    else s += '<g class="heat-out">' + arrow(x0 + 42, 110, x0 + 42, 92, COLD, 2.5) + '</g>';
    var v = hot ? ['Mạch dãn,', 'đổ mồ hôi'] : ['Mạch co,', 'nổi da gà'];
    s += '<g class="bi-svg"><text class="vi" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="200" font-size="23">' + v[0] + '</text>' +
      '<text class="vi" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="226" font-size="23">' + v[1] + '</text>' +
      '<text class="en" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="250" font-size="18">' + (hot ? 'Wide vessels,' : 'Narrow vessels,') + '</text>' +
      '<text class="en" x="' + cx + '" text-anchor="middle" fill="' + INK + '" font-weight="700" y="270" font-size="18">' + (hot ? 'sweating' : 'goosebumps') + '</text></g>';
    s += lab(cx, 304, hot ? 'Toả nhiệt' : 'Giữ nhiệt', hot ? 'More heat out' : 'Save heat', c, 23);
    return s + '</g>';
  }
  var picHotCold = pic(skinColumn(true) + skinColumn(false), 350);

  /* Mục 2: two days at 33 °C; only the vapour in the air differs, the same sweat on the skin. What happens to the sweat is asked, not shown */
  function dayPanel(damp) {
    var x = damp ? 298 : 102, s = '<g class="day" data-air="' + (damp ? 'damp' : 'dry') + '">', i, n = damp ? 21 : 3;
    s += rect(x - 88, 12, 176, 190, damp ? '#eff6ff' : '#fffbeb', damp ? '#2563eb' : '#d97706', 14, 3) + num(x, 44, '33 °C', HEAT, 26);
    for (i = 0; i < n; i++) s += dot(damp ? x - 72 + (i % 7) * 24 : x - 50 + i * 50, damp ? 66 + Math.floor(i / 7) * 24 : 88, 4.5, '#60a5fa', 'vapour');
    s += rect(x - 78, 164, 156, 22, EPI, EPI_EDGE, 5) + [-48, -16, 16, 48].map(function (d) { return wet(x + d, 157, 6.5); }).join('');
    return s + lab(x, 230, damp ? 'Nồm ẩm' : 'Hanh khô', damp ? 'Damp air' : 'Dry air', damp ? COLD : '#b45309') + '</g>';
  }
  var picHumid = pic(dayPanel(false) + dayPanel(true) + dot(130, 284, 5, '#60a5fa') + lab(146, 292, 'hơi nước', 'water vapour', COLD, 23, 'start'), 326);

  /* Mục 3: an empty room with a fan running; the thermometer reading is only asked */
  var picFan = (function () {
    var blades = [-90, 30, 150].map(function (deg) {
      var a = deg * Math.PI / 180, p = function (r, off) { return (110 + r * Math.cos(a) - off * Math.sin(a)).toFixed(1) + ',' + (84 + r * Math.sin(a) + off * Math.cos(a)).toFixed(1); };
      return '<path class="blade" d="M' + p(6, 0) + ' C' + p(14, 18) + ' ' + p(40, 14) + ' ' + p(38, 0) + ' C' + p(40, -14) + ' ' + p(14, -18) + ' ' + p(6, 0) + ' Z" fill="#7dd3fc" stroke="' + SWEAT + '" stroke-width="2"/>';
    }).join('');
    return pic(rect(14, 14, 372, 176, '#fffbeb', '#d6a77a', 8, 3) + path('M14,168 L386,168', '#d6a77a', 3) + path('M110,128 L110,160 M84,164 L136,164', SWEAT, 7) +
      ring(110, 84, 44, '#e0f2fe', SWEAT, 3) + blades + ring(110, 84, 7, SWEAT, SWEAT, 1) +
      [58, 84, 110].map(function (y) { return path('M168,' + y + ' Q182,' + (y - 10) + ' 196,' + y + ' Q210,' + (y + 10) + ' 224,' + y + ' Q238,' + (y - 10) + ' 252,' + y, '#94a3b8', 4, ' class="wind"'); }).join('') +
      thermometer(328, 64, HEAT) + num(290, 150, '?', '#7c3aed', 36) + lab(200, 222, 'Phòng trống, quạt đang chạy', 'Empty room, fan running', INK), 260);
  })();

  /* Mục 4: two hands wet with the same warm water, one open, one wrapped; the result is in the text, the reason is asked */
  function hand(x, wrap) {
    var s = rect(x - 34, 64, 68, 62, '#fde8d0', '#d6a77a', 18, 2.5);
    [-25, -8, 9, 26].forEach(function (d) { var top = Math.abs(d) > 20 ? 38 : 28; s += path('M' + (x + d) + ',70 L' + (x + d) + ',' + top, '#d6a77a', 16) + path('M' + (x + d) + ',72 L' + (x + d) + ',' + top, '#fde8d0', 11); });
    s += path('M' + (x + 28) + ',108 L' + (x + 43) + ',82', '#d6a77a', 16) + path('M' + (x + 26) + ',110 L' + (x + 43) + ',82', '#fde8d0', 11);
    [[-18, 84], [2, 96], [18, 82], [-6, 112], [16, 110]].forEach(function (p) { s += wet(x + p[0], p[1]); });
    if (wrap) s += '<rect class="wrap" x="' + (x - 46) + '" y="12" width="104" height="124" rx="16" fill="#bae6fd" fill-opacity="0.35" stroke="#0284c7" stroke-width="3"/>';
    return '<g class="hand" data-hand="' + (wrap ? 'wrapped' : 'open') + '">' + s + lab(x, 164, wrap ? 'Tay 2: bọc kín' : 'Tay 1: để hở', wrap ? 'Hand 2: wrapped' : 'Hand 1: open', wrap ? '#0369a1' : INK) + num(x, 218, '37 °C', HEAT) + '</g>';
  }
  var picWrap = pic(hand(96, false) + hand(290, true) + lab(200, 254, 'Cùng thấm nước ấm', 'Both wet with warm water', INK), 290);

  /* a2: sun, skin and three sweat glands; who tells them is only asked */
  var picSweatAsk = pic(ring(56, 50, 22, '#fbbf24', '#d97706', 2.5) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) {
    var c = Math.cos(k * Math.PI / 4), n = Math.sin(k * Math.PI / 4);
    return path('M' + (56 + 29 * c).toFixed(1) + ',' + (50 + 29 * n).toFixed(1) + ' L' + (56 + 38 * c).toFixed(1) + ',' + (50 + 38 * n).toFixed(1), '#d97706', 4);
  }).join('') + rect(20, 112, 360, 22, EPI, EPI_EDGE, 4) + rect(20, 134, 360, 80, DERM, DERM_EDGE, 4) +
    [110, 200, 290].map(function (x) { return ring(x, 184, 16, '#fef3c7', '#b45309', 2.5, 'gland') + path('M' + x + ',168 L' + x + ',112', '#b45309', 4) + wet(x, 102, 6.5); }).join('') +
    num(245, 74, '?', '#7c3aed', 40) + lab(200, 242, 'Ai báo cho tuyến mồ hôi?', 'Who tells the sweat glands?', INK), 276);

  /* key point 4: a phone calling 115 */
  var pic115 = pic(rect(150, 24, 100, 156, '#1e293b', '#0f172a', 16, 3) + rect(160, 42, 80, 112, '#fff', '#94a3b8', 6, 2) + num(200, 108, '115', '#b91c1c', 34) + dot(200, 168, 6, '#94a3b8') +
    lab(200, 212, 'Gọi người lớn và 115', 'Get an adult, call 115', '#b91c1c'), 246);

  /* Summary visual map (mini icons, >=23px) */
  var mapPic = pic(
    '<rect x="28" y="34" width="44" height="10" rx="2" fill="' + EPI + '" stroke="' + EPI_EDGE + '" stroke-width="1.5"/>' +
    '<rect x="28" y="44" width="44" height="18" rx="2" fill="' + DERM + '" stroke="' + DERM_EDGE + '" stroke-width="1.5"/>' +
    '<rect x="28" y="62" width="44" height="12" rx="2" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>' +
    lab(90, 58, 'Da có 3 lớp', 'Skin has 3 layers', TEAL, 23, 'start') +
    '<rect x="44" y="104" width="12" height="36" rx="6" fill="#fff" stroke="' + HEAT + '" stroke-width="2"/><circle cx="50" cy="144" r="9" fill="' + BLOOD + '"/>' +
    lab(90, 130, 'Thân nhiệt: ~37 °C', 'Body: about 37 °C', COLD, 23, 'start') +
    path('M50,178 Q34,200 38,210 Q50,226 62,210 Q66,200 50,178 Z', SWEAT, 3) +
    lab(84, 202, 'Nóng: dãn mạch, mồ hôi', 'Hot: wide vessels, sweat', HEAT, 22, 'start') +
    path('M32,280 Q50,260 68,280 M50,270 L50,248', HAIR, 4) +
    lab(90, 274, 'Lạnh: co mạch, da gà', 'Cold: narrow, goosebumps', COLD, 23, 'start'), 314);

  KL.registerLesson({
    id: 'b8-skin-temperature',
    version: 6,
    minutes: 30,
    summary: q('Nhận biết cấu tạo 3 lớp và vai trò của da; giải thích cơ chế đổ mồ hôi, co dãn mạch máu và run cơ khi nóng hoặc lạnh.',
      'Learn the 3 skin layers and their roles, and explain sweating, vessel responses and shivering in hot or cold weather.'),

    terms: [
      { vi: 'lớp biểu bì', en: 'epidermis', note: q('lớp ngoài cùng gồm tầng sừng chắn vi khuẩn và tầng tế bào sống tái tạo da', 'outer layer with protective horny layer and living renewing cells') },
      { vi: 'lớp bì', en: 'dermis', note: q('lớp giữa chứa mạch máu, tuyến mồ hôi, tuyến nhờn, cơ chân lông và thụ quan', 'middle layer holding vessels, sweat/oil glands, hair muscles and receptors') },
      { vi: 'lớp mỡ dưới da', en: 'subcutaneous fat', note: q('lớp có nhiều tế bào mỡ, giúp giữ ấm và cất năng lượng', 'layer with many fat cells that keeps us warm and stores energy') },
      { vi: 'thân nhiệt', en: 'body temperature', note: q('nhiệt độ bên trong cơ thể, người khoẻ thường quanh 37 °C, mỗi người và mỗi lúc hơi khác', 'the temperature inside the body, usually around 37 °C in a healthy person, a little different by person and time') },
      { vi: 'điều hoà thân nhiệt', en: 'thermoregulation', note: q('cách cơ thể giữ thân nhiệt ổn định, da làm phần lớn việc này', 'how the body keeps its temperature steady, with skin doing much of the work') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'BV Hoan My Saigon', verified: '2026-12-16',
        title: { vi: 'Hướng dẫn sơ cấp cứu khi bị say nóng, say nắng', en: 'First aid steps for heatstroke and sunstroke' },
        url: 'https://www.youtube.com/watch?v=blu2Ho5ociQ' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cấu tạo ba lớp của da và cách vệ sinh bảo vệ da', en: 'Three layers of skin and daily skin protection' },
        url: 'https://www.youtube.com/watch?v=1UlQlWaDJF4' },
      { kind: 'video', lang: 'vi', source: 'Học trực tuyến OLM', verified: '2026-12-16',
        title: { vi: 'Cơ chế điều hòa thân nhiệt qua da và hệ thần kinh', en: 'Body temperature regulation via skin and nerves' },
        url: 'https://www.youtube.com/watch?v=UeJhvX7Evpw' },
      { kind: 'search', lang: 'en', source: 'YouTube', title: q('Da giúp làm mát và giữ ấm thế nào (tiếng Anh)', 'How does skin regulate body temperature?'), url: search('how does skin regulate body temperature sweating shivering') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Sáng nay trời 9 °C. An đứng ngoài sân nửa giờ, mặc áo ấm nhưng quên găng tay. Tay An lạnh ngắt, hai tai cũng lạnh. An vẫn khoẻ, nói cười như mọi ngày.',
          'It is 9 °C this morning. An has been in the yard for half an hour in a warm coat but without gloves. An’s hands are icy and both ears are cold. An is fine, chatting and laughing as usual.'),
        figure: { svg: picHook, alt: q('Trời 9 °C. An mặc áo ấm, hai bàn tay lạnh. Trên bụng An có một dấu hỏi.', 'It is 9 °C. An wears a warm coat and has cold hands. There is a question mark on the belly.') },
        prompt: q('Lúc ấy, sâu trong bụng An nóng khoảng bao nhiêu độ?', 'At that moment, about how warm is it deep inside An’s belly?'),
        options: [
          { text: q('Gần 37 °C, vẫn như lúc ở trong nhà', 'Near 37 °C, the same as indoors') },
          { text: q('Khoảng 31 °C, lạnh đi một ít', 'About 31 °C, a little cooler') },
          { text: q('Khoảng 24 °C, lạnh gần như bàn tay', 'About 24 °C, nearly as cold as the hands') },
          { text: q('Khoảng 9 °C, bằng không khí ngoài sân', 'About 9 °C, like the air in the yard') }
        ],
        answer: 0,
        reveal: q('Bên trong vẫn gần 37 °C. Chỉ phần ngoài như bàn tay, vành tai lạnh đi nhiều. Trưa hè nóng bức, bên trong cũng vẫn quanh mức ấy. Làn da góp phần lớn vào chuyện này. Nó làm thế nào?',
          'Inside it is still near 37 °C. Only outer parts such as hands and ears get much colder. On a hot summer noon the inside also stays around that level. Skin does much of this work. How?')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Con chọn một câu, đoán trước, rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Pick a case, guess first, and only then see the result. Only your first guess on each case counts.'),
        widget: 'b8-skin-temperature/thermo-lab',
        tasks: [
          { id: 'predict', auto: true, text: q('Mở **1. Mạch máu làm gì?** Đoán đúng ngay lần đầu 4 câu.', 'Open **1. What do vessels do?** Get 4 cases right on the first guess.') },
          { id: 'thermo', auto: true, text: q('Mở **2. Nhiệt đi đâu?** Đoán đúng ngay lần đầu 4 câu.', 'Open **2. Where does heat go?** Get 4 cases right on the first guess.') },
          { id: 'layers', auto: true, text: q('Mở **3. Lớp da nào?** Đoán đúng ngay lần đầu 4 câu.', 'Open **3. Which layer?** Get 4 cases right on the first guess.') },
          { id: 'care', auto: true, text: q('Mở **4. Tốt cho da không?** Đoán đúng ngay lần đầu 4 câu.', 'Open **4. Good for the skin?** Get 4 cases right on the first guess.') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'chain', title: q('Việc của từng lớp da', 'What each skin layer does'), items: [
            { svg: picRoles, alt: q('Bốn việc của da: bảo vệ, điều hoà nhiệt, cảm nhận, bài tiết.', 'Four jobs of skin: it protects, controls heat, senses and excretes.'),
              text: q('Da lo bốn việc: **bảo vệ** cơ thể, **điều hoà thân nhiệt**, **nhận biết kích thích** và **bài tiết** mồ hôi.', 'Skin has four jobs: **protecting** the body, **thermoregulation**, **sensing** and **excreting** sweat.') },
            { svg: picEpi, alt: q('Mặt cắt da, lớp biểu bì mỏng được tô viền.', 'A cut through skin with the thin epidermis outlined.'),
              text: q('**Biểu bì** ở ngoài cùng. Tế bào chết xếp sít nhau, chặn vi khuẩn và giữ nước trong người.', 'The **epidermis** is outermost. Its tightly packed dead cells block bacteria and keep water in the body.') },
            { svg: picDerm, alt: q('Mặt cắt da, lớp bì được tô viền.', 'A cut through skin with the dermis outlined.'),
              text: q('**Lớp bì** ở dưới có tuyến mồ hôi, cơ chân lông và **thụ quan** để con thấy nóng, lạnh, đau.', 'The **dermis** below holds sweat glands, hair muscles and **receptors** that let you feel heat, cold and pain.') },
            { svg: picFat, alt: q('Mặt cắt da, lớp mỡ có các tế bào tròn được tô viền.', 'A cut through skin with the fat layer of round cells outlined.'),
              text: q('**Lớp mỡ dưới da** cản bớt nhiệt thoát ra nên giúp giữ ấm. Nó còn cất năng lượng để dùng dần.', 'The **fat layer under the skin** slows heat getting out, so it helps keep us warm. It also stores energy for later.') }
          ] },
          { type: 'check', question: { id: 'b8-st-c1', type: 'mcq', kind: 'explain',
            prompt: q('Biểu bì không có mạch máu. Con bị xước nhẹ ở đầu gối và thấy rớm máu. Vết xước đã chạm tới ít nhất lớp nào?', 'The epidermis has no blood vessels. You graze your knee and see a little blood. Which layer has the graze reached, at the very least?'),
            options: [
              { text: q('Chỉ lớp biểu bì bên ngoài', 'Only the outer epidermis'), feedback: q('Biểu bì không có mạch máu, nên xước ở đó thôi thì không chảy máu.', 'The epidermis has no blood vessels, so a graze there alone does not bleed.') },
              { text: q('Lớp bì, nơi có mạch máu', 'The dermis, with its vessels'), correct: true, feedback: q('Có máu nghĩa là đã chạm tới mạch máu nhỏ trong lớp bì.', 'Blood means the graze reached the small vessels in the dermis.') },
              { text: q('Lớp mỡ nằm ở sâu nhất', 'The deepest layer, the fat'), feedback: q('Chưa cần sâu tới lớp mỡ đã có máu, vì lớp bì ở phía trên có mạch máu.', 'It need not go as deep as the fat: the dermis above it already has vessels.') }
            ],
            explain: q('Rửa vết xước bằng nước sạch rồi che lại, và cho người lớn xem. Vết sâu hoặc máu chảy không ngừng thì ấn chặt bằng vải sạch và gọi người lớn ngay.', 'Rinse a graze with clean water, cover it and show an adult. If it is deep or keeps bleeding, press firmly with a clean cloth and call an adult at once.') } },
          { type: 'chain', title: q('Cơ chế điều hoà thân nhiệt khi nóng và khi lạnh', 'Thermoregulation in hot and cold weather'), items: [
            { svg: picWide, alt: q('Mạch máu dưới da rộng ra, nhiều mũi tên nhiệt đi ra khỏi da.', 'A widened vessel under the skin, with many heat arrows leaving the skin.'),
              text: q('**Trời nóng**, mạch máu dưới da **dãn ra**. Nhiều máu ấm đi qua da nên nhiệt toả ra ngoài nhanh hơn.', '**In heat**, vessels under the skin **widen**. More warm blood passes through the skin, so heat gets out faster.') },
            { svg: picSweat, alt: q('Giọt mồ hôi trên da nhận nhiệt từ da rồi bay lên thành hơi nước.', 'A drop of sweat on the skin takes heat from the skin and rises as vapour.'),
              text: q('Da còn **đổ mồ hôi**. Nước cần nhiệt để bay hơi. Nó lấy nhiệt ấy từ da nên người mát đi.', 'We also **sweat**. Water needs heat to evaporate. It takes that heat from the skin, so the body cools.') },
            { svg: picNarrow, alt: q('Mạch máu dưới da hẹp lại, chỉ còn một mũi tên nhiệt đi ra.', 'A narrowed vessel under the skin, with a single heat arrow leaving.'),
              text: q('**Trời lạnh**, mạch máu dưới da **co lại**. Ít máu ấm ra gần mặt da nên nhiệt ở lại bên trong nhiều hơn.', '**In the cold**, vessels under the skin **narrow**. Less warm blood comes near the surface, so more heat stays inside.') },
            { svg: picCold, alt: q('Trời lạnh 10 °C: cơ chân lông co, sợi lông dựng lên, da nổi một nốt sần.', 'Cold, 10 °C: the hair muscle tightens, the hair stands up and the skin forms a bump.'),
              text: q('Cơ chân lông co, kéo lông dựng lên, da **nổi da gà**. Lạnh nữa thì các bắp thịt làm con **run** lên.', 'Hair muscles tighten and pull hairs upright, giving **goosebumps**. If it gets colder still, your muscles make you **shiver**.') }
          ] },
          { type: 'figure', id: 'b8-st-hot-cold-compare', svg: picHotCold,
            alt: q('Mặt cắt da đặt cạnh nhau: bên trái trời nóng 38 °C mạch dãn, đổ mồ hôi, toả nhiều nhiệt; bên phải trời lạnh 10 °C mạch co, nổi da gà, giữ nhiệt.',
              'Side-by-side skin cross-sections: left hot 38 °C with wide vessels, sweat and high heat loss; right cold 10 °C with narrow vessels, goosebumps and heat saved.'),
            caption: q('Trời nóng: mạch dãn và đổ mồ hôi để toả nhiệt. Trời lạnh: mạch co và nổi da gà để giữ nhiệt.',
              'In heat, vessels widen and we sweat to lose heat. In cold, vessels narrow and goosebumps form to save heat.') },
          { type: 'callout', kind: 'myth', text: q('**"Đổ mồ hôi mát vì mồ hôi lạnh như nước đá."** Không đúng. Mồ hôi mới tiết ra ấm gần bằng thân nhiệt. Con dùng ý này cho hai câu dưới.', '**"Sweat cools because it comes out ice-cold."** Not true. Fresh sweat is close to body temperature. Use this idea in the next two questions.') },
          { type: 'check', question: { id: 'b8-st-c2', type: 'mcq', kind: 'explain',
            prompt: q('Chạy nhanh, mồ hôi chảy thành giọt rồi rơi xuống đất. Những giọt đã rơi có làm mát da nhiều không?', 'You run hard and sweat drips off you onto the ground. Do the drops that fell cool your skin much?'),
            options: [
              { text: q('Có, vì mỗi giọt mang hết nhiệt của người đi', 'Yes, because every drop carries off all your heat'), feedback: q('Giọt mồ hôi chỉ ấm bằng da. Con nghĩ xem nước phải biến đổi thế nào thì mới lấy nhiều nhiệt của da.', 'A drop of sweat is only as warm as your skin. What must happen to water before it takes a lot of heat from skin?') },
              { text: q('Hầu như không, vì chưa kịp bay hơi trên da', 'Hardly, as they did not evaporate on the skin'), correct: true, feedback: q('Chỉ khi nước trên da chuyển thành hơi thì nó mới lấy đi nhiều nhiệt.', 'Only when water on the skin turns into vapour does it take away a lot of heat.') },
              { text: q('Có, vì mồ hôi vốn lạnh hơn da rất nhiều', 'Yes, because sweat is much colder than skin'), feedback: q('Mồ hôi mới tiết ra ấm gần bằng thân nhiệt.', 'Fresh sweat is close to body temperature.') }
            ],
            explain: q('Vì vậy áo thoáng và có gió thì mát hơn: mồ hôi kịp bay hơi ngay trên da.', 'That is why airy clothes and a breeze feel cooler: sweat has time to evaporate on the skin.') } },
          { type: 'check', question: { id: 'b8-st-c3-model', type: 'mcq', kind: 'explain',
            figure: { svg: picWrap, alt: q('Hai bàn tay cùng thấm nước 37 °C: tay 1 để hở, tay 2 bọc kín.', 'Two hands wet with 37 °C water: hand 1 open, hand 2 wrapped.') },
            prompt: q('Thấm nước ấm 37 °C lên hai mu bàn tay. Tay 1 để hở, dần thấy mát. Tay 2 bọc kín bằng nilông, vẫn thấy ấm. Thí nghiệm này cho thấy điều gì?', 'Wet the backs of both hands with warm 37 °C water. Hand 1, left open, starts to feel cool. Hand 2, wrapped in plastic, stays warm. What does this show?'),
            options: [
              { text: q('Nước ấm vẫn làm mát da khi nó bay hơi được', 'Even warm water cools skin when it can evaporate'), correct: true,
                feedback: q('Hai tay cùng thấm nước 37 °C, chỉ khác chỗ nước có bay hơi được hay không.', 'Both hands had 37 °C water. The only difference was whether it could evaporate.') },
              { text: q('Nước chỉ làm mát da khi nó lạnh sẵn', 'Water cools skin only when it is already cold'),
                feedback: q('Nước ở tay 1 ấm 37 °C mà tay vẫn mát đi.', 'The water on hand 1 was warm, 37 °C, and the hand still cooled.') },
              { text: q('Nilông tự toả nhiệt làm tay 2 nóng lên', 'The plastic gives off heat and warms hand 2'),
                feedback: q('Nilông không tự sinh nhiệt. Nó chỉ giữ hơi nước lại.', 'Plastic does not make heat. It only traps the vapour.') }
            ],
            explain: q('Mồ hôi cũng ấm khoảng 37 °C. Nó làm mát nhờ bay hơi, giống nước ở tay 1.', 'Sweat is also about 37 °C. It cools by evaporating, like the water on hand 1.') } },
          { type: 'chain', title: q('Giữ da sạch và phòng chống nóng, lạnh an toàn', 'Keeping skin clean and staying safe in heat or cold'), items: [
            { svg: picClean, alt: q('Hình minh hoạ: trên da sạch, phần lớn vi khuẩn đã bị diệt.', 'Illustration: on clean skin most bacteria have been killed.'),
              text: q('Rửa da nhẹ nhàng mỗi ngày giúp bớt bụi, mồ hôi và vi khuẩn. **Không tự nặn mụn**.', 'Gentle daily washing removes dust, sweat and microbes. **Do not squeeze pimples**.') },
            { svg: picCar, alt: q('Ô tô đóng kín đỗ dưới nắng, có dấu gạch chéo đỏ.', 'A closed car parked in the sun, with a red cross.'),
              text: q('Nắng gắt thì đội mũ, nghỉ trong bóng râm. Không ở lại trong ô tô đóng kín, xe phơi nắng nóng lên rất nhanh.', 'In strong sun, wear a hat and rest in the shade. Never stay in a closed car: parked in the sun, it heats up very fast.') },
            { svg: picCoal, alt: q('Phòng đóng kín có bếp than đang cháy, khí CO lan khắp phòng.', 'A closed room with burning charcoal and CO gas spreading through it.'),
              text: q('**Không đốt than trong phòng kín.** Than cháy sinh ra khí CO không màu, không mùi, hít nhiều có thể chết người.', '**Never burn charcoal in a closed room.** It gives off CO, a gas with no colour or smell, and breathing a lot can kill.') }
          ] },
          { type: 'callout', kind: 'tip', text: q('**Say nắng**: người rất nóng kèm nói lẫn, co giật hoặc ngất. Gọi ngay người lớn và **115**, đưa vào chỗ mát, làm mát người. Không cho người lơ mơ uống nước.',
            '**Heatstroke**: very hot plus confusion, a fit or fainting. Get an adult and call **115** at once, move them somewhere cool and cool them down. No drinks for a drowsy person.') },
          { type: 'callout', kind: 'tip', text: q('**Bỏng**: gọi người lớn, xả nước mát sạch 20 phút. Không chườm đá, không bôi kem đánh răng. Bỏng sâu, rộng hoặc ở mặt: gọi **115**.',
            '**Burns**: call an adult and cool under clean running water for 20 minutes. No ice, no toothpaste. Deep, large or facial burns: call **115**.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: mapPic, alt: q('Bốn ý: da có 3 lớp; thân nhiệt khoảng 37 °C; nóng thì dãn mạch, đổ mồ hôi; lạnh thì co mạch, nổi da gà.', 'Four ideas: skin has 3 layers; the body stays about 37 °C; heat widens vessels and brings sweat; cold narrows vessels and brings goosebumps.'), caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picClean, alt: q('Vi khuẩn trên mặt da sạch, phần lớn đã bị diệt.', 'Bacteria on clean skin, most of them killed.'), text: q('Da có 3 lớp; lớp ngoài cùng ngăn vi khuẩn.', 'Skin has 3 layers; the outer one keeps microbes out.') },
          { svg: picHot, alt: q('Da khi trời nóng.', 'Skin in hot weather.'), text: q('Khi nóng: dãn mạch, đổ mồ hôi để tăng toả nhiệt.', 'When hot: vessels widen and sweat cools skin.') },
          { svg: picCold, alt: q('Da khi trời lạnh.', 'Skin in cold weather.'), text: q('Khi lạnh: co mạch, cơ chân lông co, run cơ.', 'When cold: vessels narrow, hair muscles tighten, we shiver.') },
          { svg: pic115, alt: q('Điện thoại đang gọi 115.', 'A phone calling 115.'), text: q('Say nắng, bỏng nặng: gọi người lớn và 115 ngay.', 'Heatstroke or a bad burn: get an adult, call 115.') }
        ],
        links: [
          { lesson: 'b8-nerves-senses', note: q('Đổ mồ hôi, co mạch hay run vì lạnh là những phản xạ. Bài ấy cho con biết phản xạ diễn ra thế nào.', 'Sweating, narrowing vessels and shivering are reflexes. That lesson shows how a reflex works.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'b8-st-p1', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 3 lớp cấu tạo của da người theo thứ tự từ bề mặt tiếp xúc không khí đi sâu vào bên trong.', 'Order the 3 layers of human skin from the surface touching air inward.'),
            items: [
              { text: q('Lớp biểu bì', 'Epidermis') },
              { text: q('Lớp bì', 'Dermis') },
              { text: q('Lớp mỡ dưới da', 'Subcutaneous fat') }
            ],
            wrongFeedback: q('Con bắt đầu từ lớp mình sờ thấy được. Rồi nhớ lại mũi tiêm sởi: kim dừng lại ở lớp nào?', 'Start with the layer you can touch. Then think of the measles jab: in which layer did the needle stop?'),
            explain: q('Thứ tự ba tầng của da từ ngoài vào trong là biểu bì → bì → mỡ dưới da.', 'From outside in, the three skin layers are epidermis → dermis → subcutaneous fat.') },

          { id: 'b8-st-p2', type: 'mcq', kind: 'explain',
            prompt: q('Vì sao sau khi chạy bộ ngoài sân trường nắng ấm, hai má và vành tai của con thường ửng đỏ lên?', 'Why do your cheeks and ears often look flushed after jogging on a sunny schoolyard?'),
            options: [
              { text: q('Mao mạch dưới da dãn rộng đưa thêm máu ấm ra gần bề mặt', 'Skin capillaries widen to bring more warm blood near the surface'), correct: true, feedback: q('Nhiều máu chảy sát mặt da hơn nên da trông đỏ lên, và nhiệt cũng toả ra nhanh hơn.', 'More blood flows close to the surface, so the skin looks red and heat gets out faster.') },
              { text: q('Mao mạch dưới da co lại nên máu ngừng chảy qua vùng mặt', 'Skin capillaries narrow, so blood stops flowing through the face'), feedback: q('Khi mạch co, máu qua da ít đi nên da tái nhợt chứ không ửng đỏ.', 'When vessels narrow, less blood flows near the skin so it looks pale, not red.') },
              { text: q('Lớp mỡ dưới da dâng lên sát bề mặt để chắn nắng', 'Fat under the skin rises to the surface to block the sunlight'), feedback: q('Lớp mỡ nằm cố định dưới lớp bì, không di chuyển lên bề mặt.', 'Subcutaneous fat stays beneath the dermis and does not move upward.') }
            ],
            explain: q('Khi vận động dưới nắng, mao mạch dưới da dãn rộng mang nhiều máu ấm tới sát bề mặt da để tăng toả nhiệt.', 'During exercise in heat, skin capillaries dilate to carry warm blood near the surface for faster heat loss.') },

          { id: 'b8-st-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Đi trong gió rét, da con tái đi, nổi da gà rồi người run lên. Phản ứng nào làm cơ thể sinh thêm nhiệt?', 'In a freezing wind your skin turns pale, you get goosebumps and then you shiver. Which of these makes extra heat?'),
            options: [
              { text: q('Da tái đi', 'The pale skin'), feedback: q('Da tái vì mạch máu dưới da co lại. Việc này giúp mất ít nhiệt hơn, không tạo thêm nhiệt.', 'Skin pales because its vessels narrow. That saves heat but makes no new heat.') },
              { text: q('Run lên', 'The shivering'), correct: true, feedback: q('Run là cơ co dãn liên tục, và cơ hoạt động thì sinh nhiệt, giống lúc con chạy.', 'Shivering is muscles tightening and loosening again and again, and working muscles give off heat, as when you run.') },
              { text: q('Nổi da gà', 'The goosebumps'), feedback: q('Da gà là do cơ nhỏ ở chân lông kéo lông dựng lên. Ở người, việc này giữ nhiệt rất ít và gần như không sinh nhiệt.', 'Goosebumps come from tiny muscles pulling hairs upright. In people this saves very little heat and makes almost none.') }
            ],
            explain: q('Khi lạnh, cơ thể vừa giảm mất nhiệt (co mạch) vừa sinh thêm nhiệt (run cơ). Run mãi không hết, nói líu lưỡi hoặc lơ mơ thì gọi người lớn và 115.', 'In the cold, the body both loses less heat (narrowed vessels) and makes more (shivering). If shivering will not stop, speech slurs or someone grows drowsy, get an adult and call 115.') },

          { id: 'b8-st-p7-humid', type: 'mcq', kind: 'what-if',
            figure: { svg: picHumid, alt: q('Hai ngày cùng 33 °C: ngày hanh khô ít hơi nước, ngày nồm ẩm nhiều hơi nước.', 'Two days at 33 °C: dry air with little vapour, damp air with a lot.') },
            prompt: q('Hai ngày đều nóng 33 °C, nhưng một ngày hanh khô, một ngày nồm nhiều hơi nước. Ngày nào con thấy oi bức hơn và vì sao?',
              'Two days are both 33 °C: one is dry and one is very damp with water vapour. Which day feels more stuffy, and why?'),
            options: [
              { text: q('Ngày nồm ẩm, vì mồ hôi khó bay hơi nên ít mang nhiệt đi', 'The damp day, because sweat evaporates slowly and carries less heat'), correct: true,
                feedback: q('Không khí đã nhiều hơi nước nên mồ hôi đọng lại trên da và lấy đi ít nhiệt hơn.', 'The air already holds a lot of water vapour, so sweat stays on the skin and takes away less heat.') },
              { text: q('Ngày hanh khô, vì gió khô làm các tuyến ngừng tiết mồ hôi', 'The dry day, because dry wind stops skin from sweating'),
                feedback: q('Trời 33 °C thì gió khô không làm tuyến mồ hôi ngừng lại. Con nghĩ tới quần áo phơi: ngày nào lâu khô hơn?', 'At 33 °C dry wind does not stop the sweat glands. Think of washing on the line: on which day does it dry more slowly?') },
              { text: q('Như nhau, vì nhiệt kế cả hai ngày đều chỉ 33 °C', 'Both the same, since the thermometer reads 33 °C each day'),
                feedback: q('Nhiệt kế đo không khí, không đo da con. Con xem hai hình khác nhau ở điểm nào.', 'The thermometer measures the air, not your skin. Look at what differs between the two pictures.') }
            ],
            explain: q('Khi không khí đã nhiều hơi nước, mồ hôi bay hơi chậm hơn hẳn nên nhiệt khó thoát ra và ta thấy oi bức.',
              'When air already holds lots of water vapour, sweat evaporates much more slowly, trapping heat and feeling stuffy.') },

          { id: 'b8-st-p4', type: 'mcq', kind: 'explain',
            prompt: q('Mỗi bước đi, gót chân chịu gần cả sức nặng cơ thể, còn mi mắt thì không. Lớp mỡ dưới da ở đâu dày hơn, và để làm gì?', 'With each step the heel takes nearly the whole body weight, while the eyelid takes none. Where is the fat under the skin thicker, and what for?'),
            options: [
              { text: q('Ở gót chân, để đệm lực khi bước đi', 'At the heel, to cushion each step'), correct: true, feedback: q('Nơi chịu lực nhiều cần lớp đệm dày. Mi mắt cần mỏng và nhẹ để chớp nhanh.', 'Places that take force need a thick cushion. Eyelids must be thin and light to blink fast.') },
              { text: q('Ở mi mắt, để che chở cho cầu mắt', 'At the eyelid, to protect the eyeball'), feedback: q('Mi mắt mỏng, gần như không có lớp mỡ, nhờ vậy mới chớp được nhanh.', 'The eyelid is thin with almost no fat, which lets it blink quickly.') },
              { text: q('Bằng nhau, vì da chỗ nào cũng như nhau', 'The same, as skin is alike all over'), feedback: q('Độ dày của da và lớp mỡ khác nhau tuỳ chỗ, hợp với việc của từng chỗ.', 'Skin and its fat layer differ from place to place, to suit each job.') }
            ],
            explain: q('Lớp mỡ vừa làm đệm vừa giữ ấm. Ai cũng có và cần lớp mỡ này.', 'The fat layer cushions and also keeps us warm. Everyone has it and needs it.') },

          { id: 'b8-st-p5', type: 'mcq', kind: 'find-error',
            prompt: q('Tú nói: “Mặt nổi mụn là do ở bẩn, phải chà xà phòng thật mạnh nhiều lần một ngày.” Tú sai ở đâu?', 'Tu says: "Pimples come from being dirty, so scrub hard with soap many times a day." Where is Tu wrong?'),
            options: [
              { text: q('Mụn không do ở bẩn; chà mạnh còn làm da rát hơn', 'Dirt is not the cause, and scrubbing irritates skin more'), correct: true, feedback: q('Tuổi dậy thì da tiết nhiều dầu hơn, dầu và tế bào chết làm bít nang lông. Chà mạnh làm da kích ứng.', 'In puberty skin makes more oil, and oil with dead cells blocks the pores. Hard scrubbing irritates the skin.') },
              { text: q('Mụn chỉ do ăn đồ cay; bỏ hẳn đồ cay là hết', 'Spicy food is the only cause, and quitting it is the cure'), feedback: q('Không có một món nào là nguyên nhân duy nhất. Hormone tuổi dậy thì mới là lí do chính.', 'No single food is the only cause. Puberty hormones are the main reason.') },
              { text: q('Mụn hết nhanh nhất khi con tự nặn cho sạch', 'Squeezing pimples yourself is what clears them fastest'), feedback: q('Tự nặn dễ làm viêm nặng hơn và để lại sẹo.', 'Squeezing can worsen the inflammation and leave scars.') }
            ],
            explain: q('Rửa mặt nhẹ nhàng ngày hai lần là đủ. Mụn rất thường gặp ở tuổi này; nếu nhiều, đau hoặc làm con buồn thì hỏi bác sĩ.', 'Gently washing your face twice a day is enough. Pimples are very common at this age; if there are many, or they hurt or upset you, ask a doctor.') },

          { id: 'b8-st-p6', type: 'mcq', kind: 'real-world',
            prompt: q('Vết bỏng nhẹ thường tự lành. Vết bỏng rất sâu và rộng thì bác sĩ có thể phải ghép da. Vì sao vết sâu khó tự lành?', 'A minor burn usually heals by itself. For a very deep, wide burn, doctors may need a skin graft. Why is a deep burn hard to heal alone?'),
            options: [
              { text: q('Vì các tế bào tạo da mới ở đó đã bị hỏng', 'Because the cells that make new skin there are destroyed'), correct: true, feedback: q('Da mới mọc từ tế bào sống trong da. Bỏng sâu làm hỏng cả những tế bào đó nên phải đưa da từ chỗ khác tới.', 'New skin grows from living cells in the skin. A deep burn destroys them too, so skin is brought from elsewhere.') },
              { text: q('Vì da ở vết bỏng đã dày lên quá nhiều', 'Because skin at the burn has grown far too thick'), feedback: q('Bỏng sâu làm mất da, không làm da dày lên.', 'A deep burn removes skin. It does not thicken it.') },
              { text: q('Vì da người chỉ mọc lại được một lần thôi', 'Because human skin can grow back only once in a lifetime'), feedback: q('Da thay tế bào mới liên tục suốt đời, miễn là còn tế bào tạo da.', 'Skin keeps renewing itself all through life, as long as the cells that make it are alive.') }
            ],
            explain: q('Bị bỏng: xả nước mát sạch 20 phút và gọi người lớn ngay. Không chườm đá, không bôi kem đánh răng. Bỏng sâu, rộng, ở mặt hoặc do điện, hoá chất: gọi 115.', 'For any burn: cool clean running water for 20 minutes and call an adult at once. No ice, no toothpaste. Deep, large or facial burns, or burns from electricity or chemicals: call 115.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Con vận dụng cơ chế điều hoà thân nhiệt để xử lí các tình huống nóng, lạnh an toàn trong đời sống.',
          'Apply thermoregulation to handle everyday hot and cold situations safely.'),
        figure: { svg: picCold, alt: q('Mặt cắt da khi trời lạnh 10 °C.', 'Skin cross-section in cold 10 °C air.') },
        questions: [
          { id: 'b8-st-a1', type: 'mcq', kind: 'what-if',
            prompt: q('Đi trại hè giữa trưa nắng, Bình mệt, khát nhưng nói chuyện tỉnh táo. Chi người nóng ran, nói lẫn, đi loạng choạng. Việc đầu tiên cần làm là gì?', 'At summer camp in the midday heat, Binh is tired and thirsty but talks clearly. Chi is burning hot, talks nonsense and staggers. What must be done first?'),
            options: [
              { text: q('Cho cả hai bạn uống nước rồi ngồi chờ xem có đỡ không', 'Give both of them some water, then sit and wait to see'), feedback: q('Chi đang lú lẫn nên uống nước dễ sặc, và chờ đợi có thể nguy hiểm tính mạng.', 'Chi is confused, so drinking could make her choke, and waiting could cost her life.') },
              { text: q('Gọi ngay người lớn và 115 cho Chi, làm mát trong lúc chờ', 'Get an adult and call 115 for Chi at once, cooling her meanwhile'), correct: true, feedback: q('Nóng ran kèm nói lẫn, loạng choạng là dấu hiệu say nắng nặng. Vừa chờ vừa đưa vào bóng mát, nới áo, lau nước mát và quạt.', 'Very hot with confusion and staggering are signs of heatstroke. While waiting, move her to shade, loosen her clothes, sponge with cool water and fan her.') },
              { text: q('Lo cho Bình trước, vì Bình kêu mệt và khát nhiều hơn Chi', 'Help Binh first, since he says he is more tired and thirsty'), feedback: q('Bình nói chuyện vẫn tỉnh táo. Con so lại cách nói và dáng đi của hai bạn.', 'Binh still talks clearly. Compare how the two of them speak and walk.') }
            ],
            explain: q('Người rất nóng kèm lú lẫn, co giật hoặc ngất: gọi người lớn và 115 ngay. Không cho người lơ mơ hay bất tỉnh uống nước. Bình nghỉ mát 30 phút vẫn chưa đỡ thì cũng phải gọi giúp.', 'Very hot plus confusion, a fit or fainting: get an adult and call 115 at once. Never give drinks to someone drowsy or unconscious. If Binh is no better after 30 minutes of cool rest, get help for him too.') },

          { id: 'b8-st-a2', type: 'mcq', kind: 'connect',
            figure: { svg: picSweatAsk, alt: q('Nắng chiếu lên da, ba tuyến mồ hôi và một dấu hỏi.', 'Sun on skin, three sweat glands and a question mark.') },
            prompt: q('Bước từ phòng mát ra sân nắng, vài phút sau con đổ mồ hôi. Tuyến mồ hôi biết lúc nào phải làm việc nhờ đâu?', 'You step from a cool room into a sunny yard, and a few minutes later you sweat. How do sweat glands know when to work?'),
            options: [
              { text: q('Nhờ lệnh từ não, sau khi não nhận tin từ da và máu', 'From the brain, after news from the skin and the blood'), correct: true, feedback: q('Da báo nóng, não còn theo dõi nhiệt độ của máu, rồi gửi lệnh theo dây thần kinh tới tuyến mồ hôi.', 'Skin reports the heat and the brain also tracks blood temperature, then sends orders along nerves to the sweat glands.') },
              { text: q('Mỗi tuyến tự đo nhiệt độ rồi tự tiết mồ hôi', 'Each gland measures the heat itself and starts by itself'), feedback: q('Nếu vậy chỉ chỗ da bị nắng chiếu mới đổ mồ hôi. Con nhớ lại xem lưng ở trong áo có ướt không.', 'Then only sunlit skin would sweat. Remember: does your back get wet under your shirt?') },
              { text: q('Nắng làm chảy lớp mỡ dưới da thành mồ hôi', 'Sunshine melts the fat under the skin and turns it to sweat'), feedback: q('Mồ hôi là nước và muối từ tuyến mồ hôi, không phải mỡ chảy ra.', 'Sweat is water and salt from sweat glands, not melted fat.') }
            ],
            explain: q('Da, máu, não, dây thần kinh và tuyến mồ hôi làm thành một vòng phản xạ. Co dãn mạch máu và run cơ cũng theo lệnh như vậy.', 'Skin, blood, brain, nerves and sweat glands form one reflex loop. Vessels changing width and shivering follow orders in the same way.') },

          { id: 'b8-st-a3', type: 'mcq', kind: 'real-world',
            prompt: q('Đá bóng xong, người con đầm đìa mồ hôi. Cách nào hợp lí và dễ chịu nhất?', 'After a football match you are drenched in sweat. What is the most sensible and comfortable thing to do?'),
            options: [
              { text: q('Dội ngay nước thật lạnh khi cả người đang còn đẫm mồ hôi', 'Pour icy water over yourself while still dripping'), feedback: q('Khi đang nhiều mồ hôi và mạch máu đang dãn, gặp lạnh đột ngột dễ khiến cơ thể bị lạnh run khó chịu.', 'Sudden cold while you are sweating hard with wide vessels can leave you chilled and shivering.') },
              { text: q('Nghỉ nơi thoáng mát, lau ráo mồ hôi rồi mới đi tắm', 'Rest somewhere cool, dry off the sweat, then bathe'), correct: true, feedback: q('Người nguội dần, không bị lạnh đột ngột. Con uống thêm từng ngụm nước nhé.', 'The body cools gradually, with no sudden chill. Sip some water too.') },
              { text: q('Mặc thêm áo khoác dày để mồ hôi khỏi bay đi', 'Put on a thick coat so the sweat stays in'), feedback: q('Mặc áo dày ngăn mồ hôi bay hơi sẽ làm cơ thể tích nhiệt, dễ bị mệt hoặc say nóng.', 'Trapping sweat with a thick coat prevents cooling and risks overheating.') }
            ],
            explain: q('Sau khi vận động nhiều mồ hôi, nên nghỉ nơi thoáng mát, lau cho ráo mồ hôi và uống từng ngụm nước rồi mới tắm.', 'After heavy sweating, rest in a cool breezy spot, dry off and sip water before bathing.') },

          { id: 'b8-st-a5-fan', type: 'mcq', kind: 'real-world',
            figure: { svg: picFan, alt: q('Phòng trống có quạt đang chạy và một nhiệt kế có dấu hỏi.', 'An empty room with a fan running and a thermometer marked with a question mark.') },
            prompt: q('Phòng nóng 32 °C, chưa có ai. Em trai con bật quạt trước nửa giờ “cho phòng mát sẵn”. Khi bước vào, không khí trong phòng thế nào?', 'An empty room is at 32 °C. Your brother turns the fan on half an hour early "to cool it down". What is the air like when you walk in?'),
            options: [
              { text: q('Vẫn khoảng 32 °C, bật sớm chỉ tốn điện', 'Still about 32 °C, so it only wasted power'), correct: true,
                feedback: q('Quạt chỉ đẩy không khí chuyển động. Nó làm người mát vì mồ hôi trên da bay hơi nhanh hơn.', 'A fan only moves air. It cools people because the sweat on their skin evaporates faster.') },
              { text: q('Mát hơn nhiều, vì quạt thổi hơi lạnh ra', 'Much cooler, because a fan blows out cold air'),
                feedback: q('Quạt không có bộ phận làm lạnh như điều hoà. Gió thổi ra vẫn là không khí trong phòng.', 'A fan has no cooling unit like an air conditioner. The breeze is the same room air.') },
              { text: q('Mát hơn một nửa, còn khoảng 16 °C thôi', 'Half as hot as before, down to about 16 °C'),
                feedback: q('16 °C là lạnh như một ngày mùa đông. Cánh quạt quay thì lấy đâu ra cái lạnh ấy?', '16 °C is as cold as a winter day. Where would turning blades get that cold from?') }
            ],
            explain: q('Ra khỏi phòng thì tắt quạt. Khi trời nóng tới khoảng 40 °C, quạt có thể làm người nóng thêm: hãy tìm chỗ mát và lau người bằng nước mát.', 'Switch the fan off when you leave. When the air reaches about 40 °C, a fan can heat you up: find a cool place and sponge yourself with cool water.') },

          { id: 'b8-st-a4', type: 'mcq', kind: 'real-world',
            prompt: q('Vào ngày mùa đông gió lạnh, để giữ ấm an toàn cho cơ thể và cả gia đình con nên ưu tiên cách nào?', 'On a cold windy winter day, how should you and your family stay warm safely?'),
            options: [
              { text: q('Mặc đủ ấm vùng ngực, cổ, tay, chân và tránh sưởi than phòng kín', 'Dress warmly over chest, neck, hands, feet; no indoor charcoal'), correct: true, feedback: q('Áo ấm giữ lại nhiệt của chính cơ thể. Than hay củi cháy trong phòng kín thì sinh khí CO gây ngộ độc.', 'Warm clothes hold in the body’s own heat. Charcoal or wood burning in a closed room gives off poisonous CO.') },
              { text: q('Đốt than tổ ong trong phòng ngủ rồi đóng kín các cửa cho ấm lâu', 'Burn charcoal in the bedroom with all the windows shut'), feedback: q('Than cháy trong phòng kín sinh khí CO. Khí này không mùi, cả nhà đang ngủ không ai biết và có thể chết.', 'Burning charcoal in a closed room gives off CO. It has no smell, so a sleeping family would not notice and could die.') },
              { text: q('Mặc một áo thật bó sát, vì áo càng chật thì càng ấm', 'Wear one very tight top, since tighter clothes are warmer'), feedback: q('Nhiều lớp áo vừa người giữ ấm tốt hơn, vì lớp không khí ở giữa cách nhiệt.', 'Several loose layers are warmer, because the air between them insulates.') }
            ],
            explain: q('Khi trời lạnh cần giữ ấm ngực, cổ, tay, chân và tuyệt đối không sưởi than trong phòng kín (cũng không ở lại trong ô tô đóng kín khi trời nóng).', 'In cold weather, keep chest, neck, hands and feet warm and never burn charcoal in a closed room (nor stay in a closed parked car in hot weather).') }
        ],
        mission: q('Con cùng người lớn đo thân nhiệt lúc khoẻ và ghi lại. Mỗi người hơi khác nhau, thường quanh 37 °C. Thấy mệt, nóng thì nói với người lớn.', 'With an adult, take your temperature while you feel well and write it down. People differ a little, usually around 37 °C. If you feel hot or unwell, tell an adult.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'skin-layers', front: q('Da người gồm 3 lớp nào từ ngoài vào trong?', 'What are the 3 skin layers from outside in?'),
            back: q('Lớp biểu bì (bảo vệ), lớp bì (mạch máu, tuyến mồ hôi, cơ chân lông, thụ quan) và lớp mỡ dưới da (cách nhiệt, đệm).', 'Epidermis (protection), dermis (vessels, sweat glands, hair muscles, receptors) and subcutaneous fat (insulation, cushioning).'),
            figure: { svg: picLayers, alt: q('Ba lớp của da.', 'Three layers of skin.') } },
          { id: 'normal-temp', front: q('Thân nhiệt bình thường là bao nhiêu và sơ cứu say nắng ra sao?', 'What is normal body temperature and how do you give first aid for heatstroke?'),
            back: q('Khoảng 37 °C, mỗi người và mỗi lúc hơi khác. Say nắng là người rất nóng kèm lú lẫn, co giật hoặc ngất: gọi người lớn và 115 ngay, vừa chờ vừa làm mát, không cho người lơ mơ uống nước.', 'About 37 °C, slightly different by person and time. Heatstroke means very hot plus confusion, a fit or fainting: get an adult and call 115 at once, cool them while waiting, no drinks if drowsy.') },
          { id: 'hot-response', front: q('Da phản ứng thế nào khi trời nóng?', 'How does skin respond when it is hot?'),
            back: q('Mao mạch dưới da dãn, cơ chân lông dãn, tuyến mồ hôi tăng tiết mồ hôi bay hơi mang nhiệt ra ngoài.', 'Skin capillaries widen, hair relaxes and evaporating sweat carries heat away.'),
            figure: { svg: picHot, alt: q('Da khi trời nóng.', 'Skin in hot weather.') } },
          { id: 'cold-response', front: q('Da và cơ phản ứng thế nào khi trời lạnh?', 'How do skin and muscles respond when it is cold?'),
            back: q('Mao mạch co, cơ chân lông co làm nổi da gà, không tiết mồ hôi; lạnh quá thì run cơ sinh nhiệt. Tuyệt đối không sưởi than phòng kín.', 'Capillaries narrow, hair muscles cause goosebumps, no sweat; shivering makes heat. Never burn charcoal in a closed room.'),
            figure: { svg: picCold, alt: q('Da khi trời lạnh.', 'Skin in cold weather.') } },
          { id: 'clean-skin', front: q('Cách chăm sóc da mụn và sơ cứu bỏng nhẹ an toàn?', 'How should you care for acne-prone skin and minor burns safely?'),
            back: q('Rửa mặt nhẹ nhàng, không tự nặn; mụn nhiều hoặc đau thì hỏi bác sĩ. Bỏng: gọi người lớn, xả nước mát sạch 20 phút, không đá, không kem đánh răng.', 'Wash gently and do not squeeze; ask a doctor if there are many pimples or they hurt. Burns: call an adult, cool running water for 20 minutes, no ice, no toothpaste.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("b8-skin-temperature", [
 {
  "q": "b8-st-c2",
  "img": "jogging-sunny-morning",
  "h": 225,
  "alt": {
   "vi": "Một bạn mặc áo trắng đang chạy, trên mặt có giọt mồ hôi.",
   "en": "A child in a white T-shirt running, with a drop of sweat on the face."
  }
 },
 {
  "q": "b8-st-p2",
  "img": "rosy-cheeks-after-run",
  "h": 225,
  "alt": {
   "vi": "Một bạn ngồi nghỉ trên ghế gỗ, hai má ửng đỏ.",
   "en": "A child resting on a wooden bench with rosy cheeks."
  }
 },
 {
  "q": "b8-st-p3",
  "img": "cold-winter-walk",
  "h": 225,
  "alt": {
   "vi": "Một bạn đeo ba lô, mặc áo len cam, đi bộ giữa những chiếc lá rụng trên nền trời xám.",
   "en": "A child with a backpack and an orange jumper walking among fallen leaves under a grey sky."
  }
 },
 {
  "q": "b8-st-a3",
  "img": "after-soccer-match",
  "h": 225,
  "alt": {
   "vi": "Một bạn mặc đồ thể thao, tay ôm quả bóng, đi trên bãi cỏ xanh.",
   "en": "A child in sports clothes walking on green grass with a football under one arm."
  }
 },
 {
  "q": "b8-st-a4",
  "img": "windy-winter-street",
  "h": 225,
  "alt": {
   "vi": "Một con phố vắng giữa những ngôi nhà nhỏ, cây trụi lá dưới bầu trời xám.",
   "en": "An empty street between small houses, with bare trees under a grey sky."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */
